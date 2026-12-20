/**
 * Cloudflare Pages Advanced Mode Worker (`public/_worker.js`)
 *
 * Intercepts EVERY request at the Cloudflare edge BEFORE static assets:
 * 1. Permanent 301 redirect: sidqly.com (http or https) -> https://www.sidqly.com
 *    preserving full pathname and query string.
 * 2. Legacy 301 redirects (exact + language prefix cleanup).
 * 3. Serves static assets from env.ASSETS with security headers.
 * 4. SPA fallback to /index.html for non-asset routes.
 */

const EXACT_REDIRECTS = new Map([
  ['/demo', '/book-demo'],
  ['/how-sidqly-works', '/how-it-works'],
  ['/trust', '/trust-center'],
  ['/locations/north-america', '/regions/north-america'],
  ['/locations/europe', '/regions/europe'],
  ['/locations/middle-east', '/regions/gulf-mena'],
  ['/locations/south-asia', '/regions/south-asia'],
  ['/locations/asia-pacific', '/regions/asia-pacific'],
  ['/locations/africa', '/regions/africa'],
  ['/regions/united-kingdom', '/locations/united-kingdom'],
  ['/regions/united-states', '/locations/united-states'],
  ['/regions/canada', '/locations/canada'],
  ['/trust-and-dignity', '/modules/privacy-dignity-controls'],
  ['/proof-trust-engine', '/modules/trust-and-dignity-engine'],
  ['/verified-giving', '/modules/verified-giving'],
  ['/manual-payment-review', '/modules/manual-payment-review'],
  ['/donor-safe-impact', '/modules/donor-safe-updates'],
  ['/corporate-reporting', '/modules/corporate-csr-zakat'],
  ['/zakat-fund-separation', '/modules/zakat-fund-separation'],
  ['/qurbani-management-software', '/solutions/qurbani-organizers'],
  ['/ramadan-donation-management', '/solutions/ramadan-campaigns'],
  ['/charity-request-management', '/modules/charity-request-intake'],
  ['/vendor-fulfillment-platform', '/modules/vendor-management'],
  ['/mosque-donation-management', '/use-cases/mosques'],
  ['/alternatives/launchgood', '/alternatives/launchgood-alternatives'],
  ['/alternatives/donorbox', '/alternatives/donorbox-alternatives'],
  ['/alternatives/qurbanapp', '/alternatives/qurbanapp-alternatives'],
  ['/alternatives/zakat-management-software', '/alternatives/zakat-management-software-alternatives'],
  ['/compare/atiyat-box', '/compare/sidqly-vs-atiyat-box'],
  ['/ar', '/'],
  ['/ur', '/'],
  ['/fr', '/'],
  ['/de', '/'],
]);

const STRIP_LANG_PREFIX = /^\/(?:ar|ur|fr|de)(\/.*)$/;

function withSecurityHeaders(response) {
  const headers = new Headers(response.headers);
  headers.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'DENY');
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. Canonical apex -> www permanent 301 redirect (HTTP or HTTPS)
    if (url.hostname === 'sidqly.com') {
      url.protocol = 'https:';
      url.hostname = 'www.sidqly.com';
      return Response.redirect(url.toString(), 301);
    }

    // Normalize path (strip single trailing slash except root)
    const rawPath = url.pathname;
    const normalizedPath =
      rawPath.length > 1 && rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;

    // 2. Exact legacy 301 redirects
    const exactTarget = EXACT_REDIRECTS.get(normalizedPath);
    if (exactTarget) {
      const targetUrl = new URL(exactTarget, url.origin);
      targetUrl.search = url.search;
      return Response.redirect(targetUrl.toString(), 301);
    }

    // 3. Language prefix 301 redirects (/ar/*, /ur/*, /fr/*, /de/* -> /*)
    const langMatch = normalizedPath.match(STRIP_LANG_PREFIX);
    if (langMatch) {
      const targetPath = langMatch[1] || '/';
      const targetUrl = new URL(targetPath, url.origin);
      targetUrl.search = url.search;
      return Response.redirect(targetUrl.toString(), 301);
    }

    // 4. Serve static asset (with SPA fallback for navigation routes)
    let response = await env.ASSETS.fetch(request);
    if (response.status === 404 && !normalizedPath.includes('.')) {
      const indexUrl = new URL('/index.html', url.origin);
      response = await env.ASSETS.fetch(new Request(indexUrl.toString(), request));
    }

    return withSecurityHeaders(response);
  },
};
