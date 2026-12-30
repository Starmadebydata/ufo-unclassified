import { GONE_DOCUMENT_SLUGS } from './data/goneDocumentSlugs';

/**
 * www.ufo-declassified.com currently serves this same static site with 200s.
 * Send those requests to the apex with a 301, keeping path and query.
 * Permanently retired placeholder document URLs return HTTP 410 Gone so search
 * engines drop them cleanly without triggering soft-404 redirects.
 * All other requests fall through to the static asset pipeline, which applies
 * `_redirects` and trailing-slash handling.
 */
const WWW_HOST = 'www.ufo-declassified.com';
const APEX_ORIGIN = 'https://ufo-declassified.com';

const GONE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, follow" />
  <title>410 Record Retired | UFO Declassified</title>
  <style>
    body { margin: 0; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; background: #0f1311; color: #e8e6df; display: grid; place-items: center; min-height: 100vh; padding: 2rem; }
    main { max-width: 36rem; border: 1px solid #354139; background: #161c18; padding: 2rem; border-radius: 4px; }
    h1 { margin: 0 0 .75rem; font-size: 1.25rem; color: #e2a08e; letter-spacing: .04em; text-transform: uppercase; }
    p { margin: 0 0 1rem; line-height: 1.6; color: #c5cbc6; font-size: .9rem; }
    a { color: #78a69d; text-decoration: none; margin-right: 1.25rem; }
    a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <main>
    <h1>410 Gone — Placeholder Record Retired</h1>
    <p>This early auto-generated placeholder page was permanently removed from UFO Declassified. You can browse all curated declassified records in the archive or inspect raw source files on the official U.S. government portal.</p>
    <p>
      <a href="/documents/">Browse Document Database →</a>
      <a href="https://www.war.gov/UFO/" rel="noopener">Official war.gov/UFO Portal ↗</a>
    </p>
  </main>
</body>
</html>`;

interface Env {
  ASSETS: {
    fetch(input: Request | string): Promise<Response>;
  };
}

function isGoneDocumentPath(pathname: string): boolean {
  if (!pathname.startsWith('/documents/')) return false;
  const rest = pathname.slice('/documents/'.length).replace(/\/+$/, '');
  if (!rest || rest.includes('/')) return false;
  return GONE_DOCUMENT_SLUGS.has(rest.toLowerCase());
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.hostname.toLowerCase() === WWW_HOST) {
      const target = new URL(`${url.pathname}${url.search}`, APEX_ORIGIN);
      return Response.redirect(target.toString(), 301);
    }

    if (isGoneDocumentPath(url.pathname)) {
      return new Response(request.method === 'HEAD' ? null : GONE_HTML, {
        status: 410,
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'x-robots-tag': 'noindex, follow',
          'cache-control': 'public, max-age=86400',
        },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
