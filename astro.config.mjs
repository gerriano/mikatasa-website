import { defineConfig } from "astro/config";

// Static output. The site is noindex unless PUBLIC_INDEXABLE=true at build time,
// so staging and preview builds never reach search results.
export default defineConfig({
  site: "https://mikatasa.com",
  trailingSlash: "ignore",
  build: { format: "directory", inlineStylesheets: "never" },
  i18n: { defaultLocale: "id", locales: ["id", "en"], routing: { prefixDefaultLocale: false } },
});
