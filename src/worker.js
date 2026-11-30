// A/B split for ad traffic: one URL per language (/es/, /pt/, /de/, /en/) serves variant A (/<lang>/) or B (/<lang>/b/) 50/50
// without a redirect. ?v=a|b forces a variant (for previews). The choice is kept in a 30-day cookie, except /de/ (no cookie, GDPR).
// Each variant's button goes to its own Apphud Deeplink, so Apphud reports A and B separately.
const LANG = /^\/(es|pt|de|en)\/$/;
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const m = url.pathname.match(LANG);
    if (!m) return env.ASSETS.fetch(request);
    const lang = m[1];
    const forced = url.searchParams.get('v');
    const cookie = (request.headers.get('Cookie') || '').match(/(?:^|;\s*)lpv=(a|b)/);
    let v = forced === 'a' || forced === 'b' ? forced : cookie ? cookie[1] : Math.random() < 0.5 ? 'a' : 'b';
    const assetUrl = new URL(v === 'b' ? `/${lang}/b/` : `/${lang}/`, url);
    const res = await env.ASSETS.fetch(new Request(assetUrl, request));
    const out = new Response(res.body, res);
    out.headers.set('Cache-Control', 'private, no-store');
    out.headers.set('X-LP-Variant', v);
    if (lang !== 'de' && !cookie) out.headers.append('Set-Cookie', `lpv=${v}; Max-Age=2592000; Path=/; Secure; SameSite=Lax`);
    return out;
  },
};
