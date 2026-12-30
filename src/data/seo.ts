// SEO quality heuristics for document records.

import type { DeclassifiedDocument } from './types';
import type { CultureRecord } from './culture';
import { getExtractedText } from './extractedTexts';

/**
 * A "thin" record is a page whose only unique content is template text with
 * swapped-in identifiers:
 *   - raw DOD/DVIDS asset-number titles (bulk video pages),
 *   - Release 01 placeholder records with no hand-written key findings AND no
 *     substantive extracted OCR / audio transcript text,
 *   - boilerplate summaries of the "This page indexes the public …" kind when
 *     not backed by substantive primary document text,
 *   - summaries too short to add anything beyond the generated answer block
 *     when no primary OCR or audio transcript exists.
 *
 * Records backed by substantive primary-source OCR text or timestamped audio
 * transcripts (>= 80 extracted words) and human-readable titles carry genuine
 * archival content and are eligible for search indexing.
 *
 * NOTE: the sitemap filter in astro.config.mjs builds its exclusion set from
 * this exact function — the two cannot drift apart.
 */
const MIN_SUMMARY_WORDS = 40;
const MIN_EXTRACTED_PRIMARY_WORDS = 80;

/**
 * Records whose official source text is byte-identical to a sibling record
 * (e.g. "rendering 2 of 2" pages sharing one witness account). The sibling
 * with the primary rendering stays indexed; these stay browsable but are
 * noindexed so the cluster does not read as programmatic duplication.
 */
const NEAR_DUPLICATE_SLUGS = new Set([
  // Release 05: second FBI rendering of the same FD-302 witness account.
  // Indexed representatives: ...d038... (for D037) and ...d041... (for D040).
  'release-05-file-007-fbi-uap-d039-digital-rendering-2-multiple-red-lights-2026',
  'release-05-file-009-fbi-uap-d042-digital-rendering-2-multiple-red-lights-2026',
]);

export function isThinDocument(doc: DeclassifiedDocument): boolean {
  if (NEAR_DUPLICATE_SLUGS.has(doc.slug)) return true;
  if (/^DOD_\d{6,}/.test(doc.title)) return true;

  const extracted = getExtractedText(doc.slug);
  const hasPrimaryText = Boolean(extracted && extracted.totalWords >= MIN_EXTRACTED_PRIMARY_WORDS);
  const summaryWords = (doc.summary || '').trim().split(/\s+/).filter(Boolean).length;
  const hasBoilerplateSummary = !doc.summary || doc.summary.includes('This page indexes');

  // If the page carries >= 80 words of verbatim extracted PDF/image OCR or
  // timestamped audio speech transcript plus a non-empty descriptive summary,
  // it provides unique primary-source content rather than an empty shell.
  if (hasPrimaryText && !hasBoilerplateSummary && summaryWords >= 18) {
    return false;
  }

  if (doc.keyFindings.length === 0) return true;
  if (hasBoilerplateSummary) return true;
  if (summaryWords < MIN_SUMMARY_WORDS) return true;
  return false;
}

/**
 * Film / TV / documentary culture pages are encyclopedia-style entries whose
 * primary sources are third-party references (mostly Wikipedia). They are
 * useful on-site context but should not compete for search indexing against
 * the archive's own records and analysis — to search engines they read as
 * derivative coverage of topics owned by other sites.
 *
 * Report / hearing / journalism / case-file entries stay indexed: they are
 * directly tied to the government record and cross-linked with archive pages.
 *
 * NOTE: the sitemap filter in astro.config.mjs uses this function too.
 */
const THIN_CULTURE_CATEGORIES = new Set(['film', 'series', 'documentary']);

export function isThinCulture(record: Pick<CultureRecord, 'category'>): boolean {
  return THIN_CULTURE_CATEGORIES.has(record.category);
}

/**
 * Release 01 catalog entries defaulted unknown record dates to 2026-01-01
 * (the release year), which made historical files render as "dated 2026".
 * Those records should present as undated instead.
 */
export function isUndatedRecord(doc: DeclassifiedDocument): boolean {
  return (doc.releaseLabel || 'Release 01') === 'Release 01' && doc.date === '2026-01-01';
}
