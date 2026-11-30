// Where the store buttons go. Fill the Apphud Deeplinks when they exist: one per landing variant (A, B) and per OS,
// so Apphud reports them apart. Empty = go straight to the store (no attribution).
// The ad's query params (fbclid, campaign_name, adset_name, ad_name, network, utm_*) are passed on to the Apphud link.
export const APP_STORE = 'https://apps.apple.com/app/id6741683137';
export const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.sarafan.pokemon';
export const APPHUD_LINKS = {
  a: { ios: '', android: '' }, // e.g. https://monprice.aphd.cc/xxxx
  b: { ios: '', android: '' },
};
// Meta web dataset "MonPrice" (Events Manager). Apphud sends StartTrial/Subscribe to the same dataset via Conversions API.
export const META_PIXEL_ID = '812267907852932';
// Apphud Pixel ID (Apphud → Deeplinks → "Get pixel code"; issued by Apphud support). Loaded after the Meta Pixel.
export const APPHUD_PIXEL_ID = '';
// Languages whose visitors must opt in before any tracking pixel loads (GDPR).
export const CONSENT_LANGS = ['de'];
export const PRIVACY_URL = 'https://monprice.app/privacy';
// Real App Store rating (US store lookup 2026-11-30): 4.77 from 823 ratings. Used by variant A.
export const RATING = { value: 4.8, count: 800 };
