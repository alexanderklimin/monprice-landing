// Store links. When the Apphud Deeplink is ready, put it in APPHUD_LINK: every button then goes there
// (Apphud picks the store and attributes the install). Query params from the ad (fbclid, utm_*, campaign_name…) are passed on.
export const APP_STORE = 'https://apps.apple.com/app/id6741683137';
export const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.sarafan.pokemon';
export const APPHUD_LINK = ''; // variant A, e.g. https://monprice.aphd.cc/xxxx
export const APPHUD_LINK_B = ''; // variant B (/<lang>/b/) — separate Deeplink so Apphud reports A and B apart
// Apphud Pixel ("Get pixel code" in Apphud → Deeplinks). Paste the snippet's script src / id here when available.
export const APPHUD_PIXEL_HTML = '';
// Real App Store rating (US store lookup 2026-11-30): 4.77 from 823 ratings.
export const RATING = { value: 4.8, count: 800 };
