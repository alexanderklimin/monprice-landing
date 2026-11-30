// 1) A/B split for ad traffic: /es/ /pt/ /de/ /en/ serve variant A (/<lang>/) or B (/<lang>/b/) 50/50 without a redirect.
//    ?v=a|b forces a variant (previews). Choice kept in a 30-day cookie, except /de/ (no cookie, GDPR).
// 2) Own analytics (Workers Analytics Engine, binding LP, no cookies): page views logged here, store clicks posted to /t.
//    blobs: event, lang, variant, os (from ?os= or device), campaign, adset, ad, network, country, device
const LANG = /^\/(es|pt|de|en)\/(b\/)?$/;

function osOf(ua) {
  return /iPhone|iPad|iPod/i.test(ua) ? 'ios' : /Android/i.test(ua) ? 'android' : 'other';
}

function log(env, request, event, lang, variant, qs, osParam) {
  try {
    if (!env.LP) return;
    const q = new URLSearchParams(qs || '');
    const dev = osOf(request.headers.get('User-Agent') || '');
    const os = osParam === 'ios' || osParam === 'android' ? osParam : q.get('os') === 'ios' || q.get('os') === 'android' ? q.get('os') : dev;
    const pick = (...k) => { for (const x of k) if (q.get(x)) return q.get(x).slice(0, 120); return ''; };
    env.LP.writeDataPoint({
      blobs: [event, lang, variant, os,
        pick('campaign_name', 'utm_campaign', 'c'), pick('adset_name', 'utm_content', 'adset'), pick('ad_name', 'utm_term', 'ad'),
        pick('network', 'utm_source'), (request.cf && request.cf.country) || '', dev],
      doubles: [1],
      indexes: [lang],
    });
  } catch (_) {}
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/t' && request.method === 'POST') {
      try {
        const d = JSON.parse(await request.text());
        if (d && d.e === 'click' && /^(es|pt|de|en)$/.test(d.lang) && /^(a|b)$/.test(d.v)) log(env, request, 'click', d.lang, d.v, d.qs, d.os);
      } catch (_) {}
      return new Response(null, { status: 204 });
    }

    const m = url.pathname.match(LANG);
    if (!m) return env.ASSETS.fetch(request);
    const lang = m[1];

    if (m[2]) { // direct /<lang>/b/
      log(env, request, 'view', lang, 'b', url.search);
      return env.ASSETS.fetch(request);
    }

    const forced = url.searchParams.get('v');
    const cookie = (request.headers.get('Cookie') || '').match(/(?:^|;\s*)lpv=(a|b)/);
    const v = forced === 'a' || forced === 'b' ? forced : cookie ? cookie[1] : Math.random() < 0.5 ? 'a' : 'b';
    const res = await env.ASSETS.fetch(new Request(new URL(v === 'b' ? `/${lang}/b/` : `/${lang}/`, url), request));
    const out = new Response(res.body, res);
    out.headers.set('Cache-Control', 'private, no-store');
    out.headers.set('X-LP-Variant', v);
    if (lang !== 'de' && !cookie && !forced) out.headers.append('Set-Cookie', `lpv=${v}; Max-Age=2592000; Path=/; Secure; SameSite=Lax`);
    if (!forced) log(env, request, 'view', lang, v, url.search); // previews (?v=) are not counted
    return out;
  },
};
