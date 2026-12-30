#!/usr/bin/env python3
"""
Offline archive text & audio transcript extraction pipeline for UFO Declassified.
- Extracts embedded digital text or runs macOS Apple Vision OCR (.cache/apple_ocr)
  across all 300 PDFs and Release 01 scanned text-document images.
- Extracts timestamped speech transcripts across all 11 archival audio files using
  FFmpeg + faster-whisper (base.en, int8, VAD-filtered).
- Outputs compact, deterministic, build-ready JSON at src/data/extracted-texts.json.
"""

import concurrent.futures
import json
import os
import re
import subprocess
import sys
import time
from pathlib import Path
from curl_cffi import requests as cf_requests

ROOT = Path(__file__).resolve().parent.parent
CACHE_DIR = ROOT / ".cache"
MEDIA_CACHE = CACHE_DIR / "media"
AUDIO_CACHE = CACHE_DIR / "audio_wav"
APPLE_OCR_BIN = CACHE_DIR / "apple_ocr"
MANIFEST_PATH = CACHE_DIR / "docs-manifest.json"
OUT_JSON = ROOT / "src" / "data" / "extracted-texts.json"

R2_BASE = "https://media.ufo-declassified.com"
MAX_OCR_PAGES = 16
MAX_BODY_WORDS = 3800
EXCERPT_WORDS = 260

TEXT_IMAGE_CATEGORIES = {
    "transcript",
    "cable",
    "mission-report",
    "range-fouler",
    "email",
    "case-file",
    "archival",
    "launch-summary",
    "crew-debriefing",
    "presentation",
}


def ensure_dirs():
    MEDIA_CACHE.mkdir(parents=True, exist_ok=True)
    AUDIO_CACHE.mkdir(parents=True, exist_ok=True)


def build_manifest():
    js = """
    import fs from "node:fs";
    import { build } from "esbuild";
    const res = await build({
      entryPoints: ["./src/data/documents.ts"],
      bundle: true,
      format: "esm",
      platform: "node",
      write: false,
    });
    const mod = await import("data:text/javascript;base64," + Buffer.from(res.outputFiles[0].text).toString("base64"));
    fs.writeFileSync("./.cache/docs-manifest.json", JSON.stringify(mod.documents, null, 2));
    """
    subprocess.run(["node", "--input-type=module", "-e", js], cwd=ROOT, check=True)
    return json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))


def index_local_files():
    local_map = {}
    for base_dir in [ROOT / "source-files", MEDIA_CACHE]:
        if not base_dir.exists():
            continue
        for dp, _, filenames in os.walk(base_dir):
            for fn in filenames:
                local_map[fn.lower()] = Path(dp) / fn
    return local_map


def normalize_whitespace(text: str) -> str:
    # Keep page markers and paragraphs clean while collapsing OCR noise lines
    text = text.replace("\r\n", "\n").replace("\r", "\n").replace("\u0000", "")
    lines = []
    for raw in text.split("\n"):
        line = re.sub(r"[ \t]+", " ", raw).strip()
        lines.append(line)
    cleaned = "\n".join(lines)
    cleaned = re.sub(r"\n{3,}", "\n\n", cleaned)
    return cleaned.strip()


def split_excerpt_and_body(full_text: str):
    words = full_text.split()
    total_words = len(words)
    truncated = total_words > MAX_BODY_WORDS
    kept_text = full_text
    if truncated:
        # Truncate cleanly on a line/paragraph boundary near MAX_BODY_WORDS
        kept_words = words[:MAX_BODY_WORDS]
        approx_chars = sum(len(w) + 1 for w in kept_words)
        cut = full_text[:approx_chars]
        last_nl = cut.rfind("\n")
        if last_nl > approx_chars * 0.8:
            cut = cut[:last_nl]
        kept_text = cut.strip()

    displayed_words = len(kept_text.split())
    if displayed_words <= EXCERPT_WORDS + 60:
        return kept_text, "", total_words, displayed_words, truncated

    # Split excerpt cleanly near EXCERPT_WORDS on newline or sentence boundary
    ex_chars = sum(len(w) + 1 for w in words[:EXCERPT_WORDS])
    split_pos = kept_text.find("\n", ex_chars)
    if split_pos == -1 or split_pos > ex_chars + 450:
        split_pos = kept_text.find(". ", ex_chars)
        if split_pos != -1:
            split_pos += 1
    if split_pos == -1 or split_pos > len(kept_text) - 100:
        split_pos = ex_chars

    excerpt = kept_text[:split_pos].strip()
    remainder = kept_text[split_pos:].strip()
    return excerpt, remainder, total_words, displayed_words, truncated


def download_file(url: str, dest: Path) -> bool:
    if dest.exists() and dest.stat().st_size > 200:
        return True
    tmp = dest.with_suffix(dest.suffix + ".part")
    for attempt in range(3):
        try:
            resp = cf_requests.get(url, impersonate="chrome", timeout=75)
            if resp.status_code == 200 and len(resp.content) > 200:
                tmp.write_bytes(resp.content)
                tmp.replace(dest)
                return True
        except Exception as exc:
            if attempt == 2:
                print(f"  [WARN] Download failed {url}: {exc}", flush=True)
            time.sleep(1.2 * (attempt + 1))
    return False


def run_apple_ocr(file_path: Path, max_pages: int = MAX_OCR_PAGES):
    proc = subprocess.run(
        [str(APPLE_OCR_BIN), str(file_path), str(max_pages)],
        capture_output=True,
        text=True,
        timeout=180,
    )
    if proc.returncode != 0 or not proc.stdout.strip():
        return None
    return json.loads(proc.stdout)


def process_visual_doc(task):
    slug = task["slug"]
    kind = task["kind"]
    files = task["files"]

    combined_texts = []
    total_pages = 0
    processed_pages = 0
    redactions = 0
    methods = set()

    for f in files:
        local_path = f["local_path"]
        if not local_path or not local_path.exists():
            if not download_file(f["url"], f["cache_dest"]):
                continue
            local_path = f["cache_dest"]

        try:
            res = run_apple_ocr(local_path, MAX_OCR_PAGES)
        except Exception as exc:
            print(f"  [WARN] OCR failed for {slug} ({local_path.name}): {exc}", flush=True)
            continue

        if not res:
            continue
        txt = normalize_whitespace(res.get("text", ""))
        total_pages += int(res.get("pages", 1))
        processed_pages += int(res.get("processedPages", 1))
        redactions += int(res.get("redactionHits", 0))
        methods.add(res.get("method", "vision-ocr"))
        if txt:
            if len(files) > 1:
                combined_texts.append(f"--- File: {f['filename']} ---\n{txt}")
            else:
                combined_texts.append(txt)

    merged = "\n\n".join(combined_texts).strip()
    if len(merged.split()) < 12:
        return slug, None

    excerpt, remainder, total_words, displayed_words, truncated = split_excerpt_and_body(merged)
    method = "hybrid-pdf-ocr" if len(methods) > 1 else (next(iter(methods)) if methods else "vision-ocr")

    return slug, {
        "kind": kind,
        "method": method,
        "pages": max(total_pages, 1),
        "processedPages": max(processed_pages, 1),
        "totalWords": total_words,
        "displayedWords": displayed_words,
        "truncated": truncated,
        "redactionHits": redactions,
        "durationSec": None,
        "excerpt": excerpt,
        "remainder": remainder,
    }


def format_mmss(seconds: float) -> str:
    s = max(0, int(round(seconds)))
    hrs = s // 3600
    mins = (s % 3600) // 60
    secs = s % 60
    if hrs > 0:
        return f"{hrs:02d}:{mins:02d}:{secs:02d}"
    return f"{mins:02d}:{secs:02d}"


def extract_one_wav(task):
    slug = task["slug"]
    url = task["url"]
    wav_path = AUDIO_CACHE / f"{slug}.wav"
    if wav_path.exists() and wav_path.stat().st_size > 100_000:
        return slug, wav_path
    tmp_wav = AUDIO_CACHE / f"{slug}.part.wav"
    if tmp_wav.exists():
        tmp_wav.unlink()
    print(f"  [FFmpeg] Streaming 16kHz mono WAV for {slug}...", flush=True)
    cmd = [
        "ffmpeg", "-y", "-loglevel", "error",
        "-reconnect", "1", "-reconnect_streamed", "1", "-reconnect_delay_max", "5",
        "-i", url,
        "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le",
        str(tmp_wav),
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True, timeout=600)
    if proc.returncode != 0 or not tmp_wav.exists() or tmp_wav.stat().st_size < 10_000:
        print(f"  [WARN] ffmpeg failed for {slug}: {proc.stderr[:200]}", flush=True)
        return slug, None
    tmp_wav.replace(wav_path)
    return slug, wav_path


def transcribe_all_audio(audio_tasks, existing):
    if not audio_tasks:
        return

    # Companion official verbatim transcript for 802MB Ruppelt presentation (PR160 -> D154)
    ruppelt_audio = "release-06-file-008-dow-uap-pr160-presentation-by-captain-edward-j-ruppelt-1952"
    ruppelt_doc = "release-06-file-006-dow-uap-d154-transcript-of-a-presentation-by-captain-edward-j-ruppelt-1952"
    if ruppelt_audio not in existing and ruppelt_doc in existing:
        src = existing[ruppelt_doc]
        existing[ruppelt_audio] = {
            "kind": "audio-transcript",
            "method": "pdf-text",
            "pages": src["pages"],
            "processedPages": src["processedPages"],
            "totalWords": src["totalWords"],
            "displayedWords": src["displayedWords"],
            "truncated": src["truncated"],
            "redactionHits": src["redactionHits"],
            "durationSec": 3913,
            "excerpt": "[Official PURSUE Release 06 Transcript — Companion Record DOW-UAP-D154]\n\n" + src["excerpt"],
            "remainder": src["remainder"],
        }
        save_sorted(existing)
        print("  Linked official 11,666-word companion transcript DOW-UAP-D154 to Ruppelt audio PR160.", flush=True)

    to_run = [t for t in audio_tasks if t["slug"] not in existing]
    if not to_run:
        print("All audio transcripts already cached in extracted-texts.json.", flush=True)
        return

    # Clear socks5 all_proxy if http_proxy/https_proxy is set so httpx doesn't require socksio
    os.environ.pop("all_proxy", None)
    os.environ.pop("ALL_PROXY", None)

    print(f"Parallel-extracting 16kHz WAV streams for {len(to_run)} audio records (6 workers)...", flush=True)
    wav_map = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        futs = [pool.submit(extract_one_wav, t) for t in to_run]
        for f in concurrent.futures.as_completed(futs):
            slug, wp = f.result()
            if wp:
                wav_map[slug] = wp
                print(f"    [WAV ready] {slug} ({wp.stat().st_size // 1024} KB)", flush=True)

    print(f"Loading faster-whisper (base.en, int8) for {len(wav_map)} extracted WAVs...", flush=True)
    from faster_whisper import WhisperModel
    model = WhisperModel("base.en", device="cpu", compute_type="int8", cpu_threads=8)

    for idx, task in enumerate(to_run, 1):
        slug = task["slug"]
        wav_path = wav_map.get(slug)
        if not wav_path:
            continue

        # Get duration
        dur_proc = subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(wav_path)],
            capture_output=True, text=True
        )
        duration_sec = int(round(float(dur_proc.stdout.strip()))) if dur_proc.stdout.strip() else None

        t0 = time.time()
        segments, _ = model.transcribe(
            str(wav_path),
            language="en",
            beam_size=1,
            vad_filter=True,
            vad_parameters={"min_silence_duration_ms": 600},
        )

        blocks = []
        cur_start = None
        cur_texts = []
        for seg in segments:
            piece = seg.text.strip()
            if not piece:
                continue
            if cur_start is None:
                cur_start = seg.start
            cur_texts.append(piece)
            # Group into readable ~25s paragraphs
            if seg.end - cur_start >= 25.0 or len(" ".join(cur_texts)) >= 280:
                blocks.append(f"[{format_mmss(cur_start)}] {' '.join(cur_texts)}")
                cur_start = None
                cur_texts = []
        if cur_texts and cur_start is not None:
            blocks.append(f"[{format_mmss(cur_start)}] {' '.join(cur_texts)}")

        merged = "\n\n".join(blocks).strip()
        elapsed = time.time() - t0
        print(f"    -> Transcribed {len(merged.split())} words ({duration_sec}s audio) in {elapsed:.1f}s", flush=True)

        if len(merged.split()) >= 8:
            excerpt, remainder, total_words, displayed_words, truncated = split_excerpt_and_body(merged)
            existing[slug] = {
                "kind": "audio-transcript",
                "method": "whisper-transcript",
                "pages": 1,
                "processedPages": 1,
                "totalWords": total_words,
                "displayedWords": displayed_words,
                "truncated": truncated,
                "redactionHits": 0,
                "durationSec": duration_sec,
                "excerpt": excerpt,
                "remainder": remainder,
            }
            save_sorted(existing)


def save_sorted(data: dict):
    ordered = {k: data[k] for k in sorted(data.keys())}
    OUT_JSON.write_text(json.dumps(ordered, ensure_ascii=False, indent=2), encoding="utf-8")


def main():
    ensure_dirs()
    if not APPLE_OCR_BIN.exists():
        print("ERROR: .cache/apple_ocr binary missing. Compile it with swiftc first.", file=sys.stderr)
        sys.exit(1)

    existing = {}
    if OUT_JSON.exists():
        try:
            existing = json.loads(OUT_JSON.read_text(encoding="utf-8"))
            print(f"Loaded {len(existing)} existing extracted records.", flush=True)
        except Exception:
            existing = {}

    docs = build_manifest()
    local_map = index_local_files()

    visual_tasks = []
    audio_tasks = []

    for d in docs:
        slug = d["slug"]
        files = d.get("files", [])
        pdfs = [f for f in files if f["type"] == "pdf"]
        audios = [f for f in files if f["type"] == "audio"]
        images = [f for f in files if f["type"] == "image"]
        videos = [f for f in files if f["type"] == "video"]

        if audios:
            f0 = audios[0]
            url = f0.get("url") or f"{R2_BASE}/audio/{f0['filename']}"
            audio_tasks.append({"slug": slug, "filename": f0["filename"], "url": url})
        elif pdfs:
            if slug in existing:
                continue
            prepared = []
            for f in pdfs:
                fname = os.path.basename(f["filename"])
                loc = local_map.get(fname.lower())
                url = f.get("url") or f"{R2_BASE}/pdf/{f['filename']}"
                prepared.append({
                    "filename": fname,
                    "url": url,
                    "local_path": loc,
                    "cache_dest": MEDIA_CACHE / fname,
                })
            visual_tasks.append({"slug": slug, "kind": "pdf", "files": prepared})
        elif images and not videos and d.get("category") in TEXT_IMAGE_CATEGORIES and len(images) <= 4:
            if slug in existing:
                continue
            prepared = []
            for f in images:
                fname = os.path.basename(f["filename"])
                loc = local_map.get(fname.lower())
                url = f.get("url") or f"{R2_BASE}/image/{f['filename']}"
                prepared.append({
                    "filename": fname,
                    "url": url,
                    "local_path": loc,
                    "cache_dest": MEDIA_CACHE / fname,
                })
            visual_tasks.append({"slug": slug, "kind": "image-ocr", "files": prepared})

    print(f"Queued {len(visual_tasks)} new PDF/scanned-image records and {len(audio_tasks)} audio records.", flush=True)

    done_count = 0
    t_start = time.time()
    if visual_tasks:
        with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
            futures = [pool.submit(process_visual_doc, t) for t in visual_tasks]
            for fut in concurrent.futures.as_completed(futures):
                slug, payload = fut.result()
                done_count += 1
                if payload:
                    existing[slug] = payload
                if done_count % 20 == 0 or done_count == len(visual_tasks):
                    save_sorted(existing)
                    elapsed = time.time() - t_start
                    print(f"  [OCR/PDF {done_count}/{len(visual_tasks)}] saved ({len(existing)} total extracted, {elapsed:.1f}s)", flush=True)

    transcribe_all_audio(audio_tasks, existing)
    save_sorted(existing)
    print(f"COMPLETE: {len(existing)} records extracted into {OUT_JSON}", flush=True)


if __name__ == "__main__":
    main()
