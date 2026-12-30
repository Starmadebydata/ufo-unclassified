// Compact document summaries shared by the /tools pages.
// Built at compile time from the full catalog; only ships the fields the tools need.

import { documents } from './documents';
import { GEO_OVERLAY, UNMAPPABLE_LOCATIONS } from './geo';
import type { GeoPrecision } from './geo';
import { fileUrl, fileThumbnailUrl } from '../config';
import { getRecordEvidence } from './evidence';
import type { EvidenceLabel } from './evidence';

export interface ToolDoc {
  slug: string;
  title: string;
  agency: string;
  year: number;
  release: string;
  location?: string;
  fileTypes: string[];
  evidenceLabels: EvidenceLabel[];
}

export interface MapLocation {
  name: string;
  lat: number;
  lng: number;
  precision: GeoPrecision;
  note?: string;
  docs: ToolDoc[];
}

export function getToolDocs(): ToolDoc[] {
  return documents.map(d => ({
    slug: d.slug,
    title: d.title,
    agency: d.agency,
    year: d.year,
    release: d.releaseLabel || 'Release 01',
    location: d.location?.name,
    fileTypes: [...new Set(d.files.map(f => f.type))],
    evidenceLabels: getRecordEvidence(d).labels,
  }));
}

export function getMapLocations(): { locations: MapLocation[]; unmappableCount: number; unlocatedCount: number } {
  const docs = getToolDocs();
  const byName = new Map<string, ToolDoc[]>();
  let unmappableCount = 0;
  let unlocatedCount = 0;

  for (const doc of docs) {
    if (!doc.location) {
      unlocatedCount++;
      continue;
    }
    if (UNMAPPABLE_LOCATIONS.has(doc.location)) {
      unmappableCount++;
      continue;
    }
    const list = byName.get(doc.location) || [];
    list.push(doc);
    byName.set(doc.location, list);
  }

  const locations: MapLocation[] = [];
  for (const [name, locDocs] of byName) {
    const geo = GEO_OVERLAY[name];
    if (!geo) {
      // No coordinates yet — count as unlocated rather than silently dropping.
      unlocatedCount += locDocs.length;
      continue;
    }
    locations.push({ name, ...geo, docs: locDocs });
  }
  locations.sort((a, b) => b.docs.length - a.docs.length);

  return { locations, unmappableCount, unlocatedCount };
}

export interface VideoEntry {
  docSlug: string;
  docTitle: string;
  agency: string;
  release: string;
  year: number;
  location?: string;
  videoUrl: string;
  thumb?: string;
  sourceUrl?: string;
}

/** One entry per video file across the archive, for the video browser. */
export function getVideoEntries(): VideoEntry[] {
  const entries: VideoEntry[] = [];
  for (const d of documents) {
    for (const f of d.files) {
      if (f.type !== 'video') continue;
      entries.push({
        docSlug: d.slug,
        docTitle: d.title,
        agency: d.agency,
        release: d.releaseLabel || 'Release 01',
        year: d.year,
        location: d.location?.name,
        videoUrl: fileUrl(f),
        thumb: fileThumbnailUrl(f),
        sourceUrl: f.sourceUrl || d.sourceUrl,
      });
    }
  }
  // Newest events first, then by title for stability.
  entries.sort((a, b) => b.year - a.year || a.docTitle.localeCompare(b.docTitle));
  return entries;
}

export type ImageKind = 'Digital Rendering' | 'NASA Space Photo' | 'Archival Imagery';

export interface ImageEntry {
  docSlug: string;
  docTitle: string;
  agency: string;
  release: string;
  year: number;
  location?: string;
  imageUrl: string;
  filename: string;
  description?: string;
  kind: ImageKind;
  sourceUrl?: string;
}

function classifyImageKind(docTitle: string, agency: string, desc?: string): ImageKind {
  const hay = `${docTitle} ${desc || ''}`.toLowerCase();
  if (hay.includes('rendering') || hay.includes('sketch') || hay.includes('illustration')) {
    return 'Digital Rendering';
  }
  if (agency === 'NASA' || hay.includes('apollo') || hay.includes('sts-80') || hay.includes('lunar')) {
    return 'NASA Space Photo';
  }
  return 'Archival Imagery';
}

/** One entry per image file across the archive, for the /tools/images/ browser. */
export function getImageEntries(): ImageEntry[] {
  const entries: ImageEntry[] = [];
  for (const d of documents) {
    for (const f of d.files) {
      if (f.type !== 'image') continue;
      entries.push({
        docSlug: d.slug,
        docTitle: d.title,
        agency: d.agency,
        release: d.releaseLabel || 'Release 01',
        year: d.year,
        location: d.location?.name,
        imageUrl: fileUrl(f),
        filename: f.filename,
        description: f.description,
        kind: classifyImageKind(d.title, d.agency, f.description),
        sourceUrl: f.sourceUrl || d.sourceUrl,
      });
    }
  }
  entries.sort((a, b) => b.year - a.year || a.docTitle.localeCompare(b.docTitle));
  return entries;
}

export const RELEASES = ['Release 01', 'Release 02', 'Release 03', 'Release 04', 'Release 05', 'Release 06', 'Release 07', 'Release 08', 'Release 09'];

// Derived so citation text and descriptions on /tools pages stay correct without
// a manual find-and-replace every time a new release is added to RELEASES above.
export const RELEASE_RANGE_LABEL = `Releases ${RELEASES[0].replace('Release ', '')}-${RELEASES[RELEASES.length - 1].replace('Release ', '')}`;

export const RELEASE_COLORS: Record<string, string> = {
  'Release 01': '#22d3ee', // cyan-bright
  'Release 02': '#fbbf24', // amber-bright
  'Release 03': '#00ff88', // neon-green
  'Release 04': '#a855f7', // purple
  'Release 05': '#f43f5e', // rose
  'Release 06': '#f97316', // orange
  'Release 07': '#38bdf8', // sky
  'Release 08': '#34d399', // emerald
  'Release 09': '#facc15', // gold
};
