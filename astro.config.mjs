// @ts-check
import { defineConfig } from "astro/config";

// Static output, no adapter, no integration. The site is eleven kilobytes of
// HTML and one stylesheet: anything else here would be a dependency to keep
// alive for no gain. `site` feeds the canonical tags and the sitemap the day
// one is needed, so set it to the real domain before the first deploy.
// Served at the root of booklibre.app by a Cloudflare Worker that only serves
// static assets (`wrangler.jsonc`, `npm run deploy`). The old GitHub Pages
// address answers from the separate `alexis-morain/colophon-site` repo.
export default defineConfig({
  // Les liens marqués `data-astro-prefetch` (la documentation) se chargent au survol.
  prefetch: true,
  site: "https://booklibre.app",
  base: "/",
  trailingSlash: "always",
  output: "static",
  build: { inlineStylesheets: "always" },
  compressHTML: true,
  // Pas de coloration : les blocs de code gardent l'encre de la page, en clair
  // comme en sombre, et la page ne porte pas un style par mot.
  markdown: { syntaxHighlight: false },
});
