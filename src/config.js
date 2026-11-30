// Where the store buttons go. Fill the Apphud Deeplinks when they exist: one per landing variant (A, B) and per OS,
// so Apphud reports them apart. Empty = go straight to the store (no attribution).
// The ad's query params (fbclid, campaign_name, adset_name, ad_name, network, utm_*) are passed on to the Apphud link.
export const APP_STORE = 'https://apps.apple.com/app/id6741683137';
export const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.sarafan.pokemon';
// Apphud "Landing Auto-redirect" deeplink (Meta Ads): browser page that passes Meta fbc/fbp (aph fb), tries to open the app,
// handles Instagram/FB in-app browsers, then goes to the store. Chosen over server-redirect (302) for better matching. Fallback:
// https://monprice.aphd.cc/server-redirect (pixel 6d39f0bf-b580-4c6f-af00-6edd19b1db67).
// One link for now; the variant goes along as lp=a|b (and os=) in the query. Separate deeplinks per variant/OS can replace these later.
const SR = 'https://monprice.aphd.cc/auto-redirect';
export const APPHUD_LINKS = {
  a: { ios: SR, android: SR },
  b: { ios: SR, android: SR },
};
// Meta web dataset "MonPrice" (Events Manager). Apphud sends StartTrial/Subscribe to the same dataset via Conversions API.
export const META_PIXEL_ID = '812267907852932';
// Apphud Pixel ID (Apphud → Deeplinks → "Get pixel code"; issued by Apphud support). Loaded after the Meta Pixel.
export const APPHUD_PIXEL_ID = '2d8d91e4-59a6-4268-b666-1e9f64a8c7ac'; // pixel of the Auto-redirect deeplink
// Languages whose visitors must opt in before any tracking pixel loads (GDPR).
export const CONSENT_LANGS = ['de'];
export const PRIVACY_URL = 'https://monprice.app/privacy';
// Real App Store rating (US store lookup 2026-11-30): 4.77 from 823 ratings. Used by variant A.
export const RATING = { value: 4.8, count: 800 };
