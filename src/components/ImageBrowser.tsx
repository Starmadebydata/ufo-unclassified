import { useEffect, useMemo, useState } from 'react';
import type { ImageEntry, ImageKind } from '../data/toolData';

interface Props {
  images: ImageEntry[];
  releases: string[];
  releaseColors: Record<string, string>;
}

const IMAGE_KINDS: ImageKind[] = ['Archival Imagery', 'NASA Space Photo', 'Digital Rendering'];

export default function ImageBrowser({ images, releases, releaseColors }: Props) {
  const [release, setRelease] = useState<string>('all');
  const [agency, setAgency] = useState<string>('all');
  const [kind, setKind] = useState<string>('all');
  const [active, setActive] = useState<ImageEntry | null>(null);

  const agencies = useMemo(
    () => [...new Set(images.map(img => img.agency))].sort(),
    [images]
  );

  const availableReleases = useMemo(
    () => releases.filter(r => images.some(img => img.release === r)),
    [images, releases]
  );

  const filtered = useMemo(
    () =>
      images.filter(
        img =>
          (release === 'all' || img.release === release) &&
          (agency === 'all' || img.agency === agency) &&
          (kind === 'all' || img.kind === kind)
      ),
    [images, release, agency, kind]
  );

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  const chip = (selected: boolean) =>
    `px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider rounded border transition-all cursor-pointer ${
      selected ? 'text-white' : 'text-space-400 border-space-700 hover:text-white'
    }`;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-[9px] font-mono text-space-500 uppercase tracking-widest w-16">Type</span>
        <button
          className={chip(kind === 'all')}
          style={kind === 'all' ? { borderColor: '#22d3ee88', background: '#22d3ee18' } : {}}
          onClick={() => setKind('all')}
        >
          All Types
        </button>
        {IMAGE_KINDS.map(k => (
          <button
            key={k}
            className={chip(kind === k)}
            style={kind === k ? { borderColor: '#22d3ee88', background: '#22d3ee18' } : {}}
            onClick={() => setKind(k)}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-[9px] font-mono text-space-500 uppercase tracking-widest w-16">Release</span>
        <button
          className={chip(release === 'all')}
          style={release === 'all' ? { borderColor: '#22d3ee88', background: '#22d3ee18' } : {}}
          onClick={() => setRelease('all')}
        >
          All
        </button>
        {availableReleases.map(r => (
          <button
            key={r}
            className={chip(release === r)}
            style={
              release === r
                ? { borderColor: releaseColors[r] + '88', background: releaseColors[r] + '18', color: releaseColors[r] }
                : {}
            }
            onClick={() => setRelease(r)}
          >
            {r.replace('Release ', 'R')}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-5">
        <span className="text-[9px] font-mono text-space-500 uppercase tracking-widest w-16">Agency</span>
        <button
          className={chip(agency === 'all')}
          style={agency === 'all' ? { borderColor: '#22d3ee88', background: '#22d3ee18' } : {}}
          onClick={() => setAgency('all')}
        >
          All
        </button>
        {agencies.map(a => (
          <button
            key={a}
            className={chip(agency === a)}
            style={agency === a ? { borderColor: '#22d3ee88', background: '#22d3ee18' } : {}}
            onClick={() => setAgency(a)}
          >
            {a}
          </button>
        ))}
        <span className="ml-auto text-[10px] font-mono text-space-400 tracking-wider">
          {filtered.length} of {images.length} images
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {filtered.map(img => (
          <button
            key={`${img.docSlug}-${img.imageUrl}`}
            onClick={() => setActive(img)}
            className="doc-card p-0 overflow-hidden text-left group cursor-pointer"
          >
            <div className="relative aspect-[4/3] bg-space-900">
              <img
                src={img.imageUrl}
                alt={`${img.docTitle} (${img.kind})`}
                width="640" height="480"
                loading="lazy"
                className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
              />
              <span
                className="absolute top-1.5 left-1.5 px-1.5 py-0.5 text-[8px] font-mono uppercase tracking-wider rounded bg-space-950/85"
                style={{ color: releaseColors[img.release] || '#22d3ee', border: `1px solid ${(releaseColors[img.release] || '#22d3ee')}44` }}
              >
                {img.release.replace('Release ', 'R')}
              </span>
              {img.kind === 'Digital Rendering' && (
                <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 text-[8px] font-mono uppercase tracking-wider rounded bg-amber-950/90 text-amber-bright border border-amber-500/40">
                  Rendering
                </span>
              )}
            </div>
            <div className="p-2.5">
              <div className="text-[11px] text-white leading-snug line-clamp-2 group-hover:text-cyan-bright transition-colors">
                {img.docTitle}
              </div>
              <div className="text-[9px] font-mono text-space-500 mt-1 tracking-wider">
                {img.agency} · {img.year}
              </div>
            </div>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[90] bg-space-950/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Image: ${active.docTitle}`}
        >
          <div className="w-full max-w-4xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-2 gap-3">
              <div className="text-xs font-mono text-space-200 truncate">
                {active.docTitle} <span className="text-cyan-bright">[{active.kind}]</span>
              </div>
              <button
                onClick={() => setActive(null)}
                className="text-space-400 hover:text-white font-mono text-xs px-2 py-1 border border-space-700 rounded cursor-pointer shrink-0"
              >
                ESC / Close ✕
              </button>
            </div>
            <div className="rounded-lg border border-cyan-glow/30 bg-black overflow-hidden flex items-center justify-center max-h-[75vh]">
              <img
                src={active.imageUrl}
                alt={active.docTitle}
                width="1200" height="900"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            {active.description && (
              <p className="mt-2.5 text-xs text-space-300 leading-relaxed">{active.description}</p>
            )}
            <div className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-[11px] font-mono">
              <a href={`/documents/${active.docSlug}/`} className="text-cyan-bright hover:underline">
                Open record page →
              </a>
              {active.sourceUrl && (
                <a href={active.sourceUrl} target="_blank" rel="noopener" className="text-amber-bright hover:underline">
                  Official source ↗
                </a>
              )}
              <a href={active.imageUrl} target="_blank" rel="noopener" className="text-space-300 hover:text-white hover:underline">
                Full-res image ↗
              </a>
              <span className="text-space-500">
                {active.agency} · {active.release} · {active.year}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
