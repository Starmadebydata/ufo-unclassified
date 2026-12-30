import fs from 'node:fs';

export interface ExtractedRecordText {
  kind: 'pdf' | 'image-ocr' | 'audio-transcript';
  method: 'pdf-text' | 'vision-ocr' | 'hybrid-pdf-ocr' | 'whisper-transcript';
  pages: number;
  processedPages: number;
  totalWords: number;
  displayedWords: number;
  truncated: boolean;
  redactionHits: number;
  durationSec: number | null;
  excerpt: string;
  remainder: string;
}

let cachedCorpus: Record<string, ExtractedRecordText> | null = null;

function loadCorpus(): Record<string, ExtractedRecordText> {
  if (cachedCorpus) return cachedCorpus;
  try {
    const jsonUrl = new URL('./extracted-texts.json', import.meta.url);
    if (!fs.existsSync(jsonUrl)) {
      cachedCorpus = {};
      return cachedCorpus;
    }
    const raw = fs.readFileSync(jsonUrl, 'utf8');
    cachedCorpus = JSON.parse(raw) as Record<string, ExtractedRecordText>;
    return cachedCorpus;
  } catch {
    cachedCorpus = {};
    return cachedCorpus;
  }
}

export function getExtractedText(slug: string): ExtractedRecordText | undefined {
  return loadCorpus()[slug];
}

export function getExtractionMethodLabel(method: ExtractedRecordText['method']): string {
  switch (method) {
    case 'pdf-text':
      return 'Embedded PDF Digital Text';
    case 'vision-ocr':
      return 'Optical Character Recognition (OCR)';
    case 'hybrid-pdf-ocr':
      return 'Hybrid Digital Text + OCR';
    case 'whisper-transcript':
      return 'Timestamped Audio Speech Transcript';
  }
}

export function formatAudioDuration(seconds: number | null): string {
  if (!seconds || seconds <= 0) return 'Archival audio';
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hrs > 0) {
    return `${hrs}h ${mins}m ${secs}s`;
  }
  return `${mins}m ${secs}s`;
}

export function getArchiveExtractionStats() {
  const entries = Object.values(loadCorpus());
  let pdfOrImageCount = 0;
  let audioCount = 0;
  let totalWords = 0;
  let totalPages = 0;

  for (const item of entries) {
    totalWords += item.totalWords || 0;
    if (item.kind === 'audio-transcript') {
      audioCount += 1;
    } else {
      pdfOrImageCount += 1;
      totalPages += item.pages || 0;
    }
  }

  return {
    totalRecordsWithText: entries.length,
    pdfOrImageCount,
    audioCount,
    totalWords,
    totalPages,
  };
}
