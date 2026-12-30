import { useState, useMemo, useCallback, useRef } from 'react';

interface SearchDoc {
  slug: string;
  title: string;
  agency: string;
  category: string;
  year: number;
  location?: string;
  summary: string;
  release?: string;
}

interface UnifiedHit {
  url: string;
  title: string;
  badge: string;
  badgeColor: string;
  meta: string;
  excerptHtml?: string;
}

interface Props {
  documents?: SearchDoc[];
  indexUrl?: string;
  suggestedQueries?: string[];
}

const AGENCY_COLORS: Record<string, string> = {
  DOW: '#d0ae6d',
  FBI: '#b3d2c7',
  NASA: '#9fc4b8',
  DOS: '#c8cec2',
  NARA: '#b3d2c7',
  CIA: '#e2a08e',
  ODNI: '#9fc4b8',
  DOE: '#d0ae6d',
  FAA: '#9fc4b8',
  LLE: '#c8cec2',
  OTHER: '#a7b0a6',
};

let cachedDocs: SearchDoc[] | null = null;
let inflightFetch: Promise<SearchDoc[]> | null = null;
let pagefindApi: any | null = null;
let pagefindFailed = false;
let pagefindPromise: Promise<any | null> | null = null;

async function loadPagefind(): Promise<any | null> {
  if (pagefindApi) return pagefindApi;
  if (pagefindFailed || typeof window === 'undefined') return null;
  if (!pagefindPromise) {
    pagefindPromise = (async () => {
      try {
        // Dynamic runtime import so Vite/Astro dev server never fails before dist/pagefind exists
        const importer = new Function('return import("/pagefind/pagefind.js")');
        const pf = await importer();
        if (pf && typeof pf.init === 'function') {
          await pf.init();
        }
        pagefindApi = pf;
        return pf;
      } catch {
        pagefindFailed = true;
        return null;
      }
    })();
  }
  return pagefindPromise;
}

export default function SearchBar({ documents, indexUrl = '/search-index.json', suggestedQueries = [] }: Props) {
  const [loadedDocs, setLoadedDocs] = useState<SearchDoc[]>(() => documents ?? cachedDocs ?? []);
  const [pfHits, setPfHits] = useState<UnifiedHit[] | null>(null);
  const [usingPagefind, setUsingPagefind] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const hasRequestedRef = useRef(false);
  const searchSeqRef = useRef(0);
  const lastCompositionEndRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const ensureFallbackLoaded = useCallback(() => {
    if (documents || cachedDocs || hasRequestedRef.current) return;
    hasRequestedRef.current = true;
    setIsLoading(true);
    if (!inflightFetch) {
      inflightFetch = fetch(indexUrl)
        .then(res => (res.ok ? res.json() : []))
        .then((data: SearchDoc[]) => {
          cachedDocs = data;
          return data;
        })
        .catch(() => {
          inflightFetch = null;
          hasRequestedRef.current = false;
          return [];
        });
    }
    inflightFetch.then(data => {
      setLoadedDocs(data);
      setIsLoading(false);
    });
  }, [documents, indexUrl]);

  const runSearch = useCallback(
    async (rawQuery: string) => {
      const trimmed = rawQuery.trim();
      if (trimmed.length < 2) {
        setPfHits(null);
        return;
      }
      const seq = ++searchSeqRef.current;
      setIsLoading(true);

      const pf = await loadPagefind();
      if (pf && typeof pf.search === 'function') {
        try {
          const response = await pf.search(trimmed);
          if (seq !== searchSeqRef.current) return;
          setUsingPagefind(true);
          const topSlice = (response?.results || []).slice(0, 8);
          const hydrated = await Promise.all(topSlice.map((r: any) => r.data()));
          if (seq !== searchSeqRef.current) return;

          const mapped: UnifiedHit[] = hydrated.map((item: any) => {
            const agency = item.meta?.agency || item.filters?.agency?.[0] || '';
            const typeLabel = item.filters?.type?.[0] || 'Record';
            const release = item.meta?.release || item.filters?.release?.[0] || '';
            const year = item.meta?.year || '';
            const badge =
              agency ||
              (typeLabel === 'Analysis'
                ? 'BLOG'
                : typeLabel === 'Research Tool'
                  ? 'TOOL'
                  : typeLabel === 'Case File'
                    ? 'CASE'
                    : typeLabel === 'Glossary'
                      ? 'TERM'
                      : 'DOC');
            const badgeColor = AGENCY_COLORS[badge] || '#9fc4b8';
            const metaParts = [typeLabel, release, year].filter(Boolean);

            return {
              url: item.url,
              title: (item.meta?.title || 'Archive Entry').replace(/\s*\|\s*UFO Declassified\s*$/i, ''),
              badge,
              badgeColor,
              meta: metaParts.join(' · '),
              excerptHtml: item.excerpt || '',
            };
          });
          setPfHits(mapped);
          setIsLoading(false);
          return;
        } catch {
          // Fall back cleanly to metadata index
        }
      }

      ensureFallbackLoaded();
      setIsLoading(false);
    },
    [ensureFallbackLoaded]
  );

  const activeDocs = documents ?? loadedDocs;
  const fallbackHits = useMemo<UnifiedHit[]>(() => {
    if (!query || query.trim().length < 2) return [];
    const q = query.trim().toLowerCase();
    return activeDocs
      .filter(
        d =>
          d.title.toLowerCase().includes(q) ||
          d.agency.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.summary.toLowerCase().includes(q) ||
          (d.release && d.release.toLowerCase().includes(q)) ||
          (d.location && d.location.toLowerCase().includes(q)) ||
          String(d.year).includes(q)
      )
      .slice(0, 8)
      .map(doc => ({
        url: `/documents/${doc.slug}/`,
        title: doc.title,
        badge: doc.agency,
        badgeColor: AGENCY_COLORS[doc.agency] || '#a7b0a6',
        meta: [doc.release, doc.category.replace(/-/g, ' '), doc.location, String(doc.year)].filter(Boolean).join(' · '),
      }));
  }, [query, activeDocs]);

  const results = pfHits ?? fallbackHits;

  const handleFocus = useCallback(() => {
    loadPagefind().then(pf => {
      if (pf) setUsingPagefind(true);
      else ensureFallbackLoaded();
    });
    setIsOpen(true);
  }, [ensureFallbackLoaded]);

  const handleBlur = useCallback(() => setTimeout(() => setIsOpen(false), 200), []);

  const handleSuggestion = useCallback(
    (term: string) => {
      setQuery(term);
      setActiveIndex(-1);
      setIsOpen(true);
      runSearch(term);
      inputRef.current?.focus();
    },
    [runSearch]
  );

  const handleKeys = (event: React.KeyboardEvent<HTMLInputElement>) => {
    // IME-safe guard (Modern Web Guidance: ime-safe-enter-submit, including Safari timing & keyCode 229 fallback)
    if (
      event.nativeEvent.isComposing ||
      (event as any).keyCode === 229 ||
      (lastCompositionEndRef.current !== null && Math.abs(event.timeStamp - lastCompositionEndRef.current) < 50)
    ) {
      return;
    }
    if (event.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }
    if (!isOpen || results.length === 0) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      setActiveIndex(current => (current + direction + results.length) % results.length);
    }
    if (event.key === 'Enter' && activeIndex >= 0 && results[activeIndex]) {
      event.preventDefault();
      window.location.assign(results[activeIndex].url);
    }
  };

  return (
    <search className="archive-search relative w-full" id="search-component">
      <form action="/documents/" method="get">
        <label htmlFor="search-input" className="archive-search__label">
          Search full-text PDFs, audio transcripts &amp; archive records
        </label>
        <div className="archive-search__row">
          <div className="relative min-w-0">
            <input
              ref={inputRef}
              type="search"
              name="q"
              value={query}
              onCompositionEnd={e => {
                lastCompositionEndRef.current = e.timeStamp;
              }}
              onChange={e => {
                const val = e.target.value;
                setQuery(val);
                setActiveIndex(-1);
                setIsOpen(true);
                runSearch(val);
              }}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onKeyDown={handleKeys}
              placeholder="Search inside 300 PDFs, audio transcripts, IDs, agencies, or cases…"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              className="archive-search__input"
              id="search-input"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={isOpen && results.length > 0}
              aria-controls="archive-search-results"
              aria-activedescendant={activeIndex >= 0 ? `search-result-${activeIndex}` : undefined}
              aria-describedby="archive-search-hint"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setPfHits(null);
                  setActiveIndex(-1);
                  inputRef.current?.focus();
                }}
                className="archive-search__clear"
                aria-label="Clear search"
              >
                Clear
              </button>
            )}
          </div>
          <button type="submit" className="archive-search__submit">
            Search archive
          </button>
        </div>
      </form>

      {suggestedQueries.length > 0 && (!query || query.length < 2) && (
        <div className="archive-search__suggestions" id="archive-search-hint">
          <span>Try full-text</span>
          {suggestedQueries.map(term => (
            <button
              type="button"
              key={term}
              onMouseDown={event => event.preventDefault()}
              onClick={() => handleSuggestion(term)}
            >
              {term}
            </button>
          ))}
        </div>
      )}

      <div id="archive-search-results" role="listbox" aria-label="Matching archive entries" className="archive-search__results">
        {isOpen &&
          results.map((hit, i) => (
            <a
              key={hit.url}
              href={hit.url}
              role="option"
              aria-selected={activeIndex === i}
              className="archive-search__result"
              id={`search-result-${i}`}
              data-active={activeIndex === i || undefined}
              onMouseEnter={() => setActiveIndex(i)}
            >
              <span
                className="archive-search__agency"
                style={{
                  color: hit.badgeColor,
                  borderColor: `${hit.badgeColor}70`,
                }}
              >
                {hit.badge}
              </span>
              <span className="min-w-0 flex-1">
                <span className="archive-search__result-title">{hit.title}</span>
                <span className="archive-search__result-meta">{hit.meta}</span>
                {hit.excerptHtml && (
                  <span
                    className="block text-xs text-space-300 mt-1 line-clamp-2 leading-snug [&_mark]:bg-amber-glow/25 [&_mark]:text-amber-bright [&_mark]:px-0.5 [&_mark]:rounded-xs"
                    dangerouslySetInnerHTML={{ __html: hit.excerptHtml }}
                  />
                )}
              </span>
            </a>
          ))}
      </div>

      <div className="archive-search__status" role="status" aria-live="polite">
        {isOpen && query.trim().length >= 2 && isLoading && results.length === 0 && 'Searching full-text OCR & transcript index…'}
        {isOpen &&
          query.trim().length >= 2 &&
          !isLoading &&
          results.length === 0 &&
          `No ${usingPagefind ? 'full-text or metadata' : 'metadata'} entries match “${query}”.`}
      </div>
    </search>
  );
}
