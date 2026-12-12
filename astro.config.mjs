import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import icon from "astro-icon";

export default defineConfig({
  site: "https://willuhmjs.com",
  integrations: [
    mdx(),
    // /plain/ mirrors the whole site; keep it out of the sitemap (the pages
    // carry canonical links back to their pretty counterparts).
    sitemap({ filter: page => !new URL(page).pathname.startsWith("/plain") }),
    // applyBaseStyles: false — the pretty pages import global.css (with the
    // Tailwind directives) via Head; injecting base styles into every page
    // would also attach ~25KB of Tailwind to /plain/, defeating its purpose.
    tailwind({ applyBaseStyles: false }),
    icon(),
  ],
});
