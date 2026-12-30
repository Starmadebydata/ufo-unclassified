import { GONE_DOCUMENT_SLUGS } from '../../src/data/goneDocumentSlugs';

function goneResponse(slug: string): Response {
  const safeSlug = slug.replace(/[<>&"']/g, '');
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, follow" />
  <title>410 Gone — Record Retired | UFO Declassified</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #0d1311; color: #e8ece9; margin: 0; padding: 3rem 1.5rem; line-height: 1.6; }
    main { max-width: 40rem; margin: 0 auto; border: 1px solid #2b3832; padding: 2rem; background: #121a17; }
    h1 { font-size: 1.5rem; margin: 0 0 1rem; color: #fff; }
    p { color: #b8c4bc; margin: 0 0 1rem; }
    a { color: #5eead4; }
    code { color: #fbbf24; font-size: .9em; }
  </style>
</head>
<body>
  <main>
    <h1>410 Gone — Retired Archive Placeholder</h1>
    <p>The document URL <code>/documents/${safeSlug}</code> belonged to an early placeholder catalog entry that was permanently removed when UFO Declassified audited and rebuilt its index directly from official War.gov PURSUE releases.</p>
    <p>Browse all verified declassified records in the <a href="/documents/">Document Database</a> or explore <a href="/topics/">Research Topics</a>.</p>
  </main>
</body>
</html>`;

  return new Response(html, {
    status: 410,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, follow',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}

export async function onRequest(context: { request: Request; next: () => Promise<Response> }): Promise<Response> {
  const url = new URL(context.request.url);
  const match = url.pathname.match(/^\/documents\/([^/]+)\/?$/);
  if (match && GONE_DOCUMENT_SLUGS.has(match[1].toLowerCase())) {
    return goneResponse(match[1]);
  }
  return context.next();
}
