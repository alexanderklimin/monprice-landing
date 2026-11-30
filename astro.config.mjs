import { defineConfig } from 'astro/config';
// Ad landing for Meta web-to-app (Apphud Deeplinks). Not for search: every page is noindex.
export default defineConfig({
  site: 'https://go.monprice.app',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
});
