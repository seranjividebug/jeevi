import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// Injects the canonical site URL into index.html when SITE_URL is set at build time.
function siteUrl(): Plugin {
  return {
    name: "site-url",
    transformIndexHtml: { order: "pre", handler(html) {
      const url = (process.env.SITE_URL || "").replace(/\/$/, "");
      if (!url) {
        return html
          .replace(/^.*__SITE_URL__.*\n/gm, "")
          .replace(/__SITE_URL__/g, "");
      }
      return html.replace(/__SITE_URL__/g, url);
    } },
  };
}

export default defineConfig({
  // BASE_PATH is set only for sub-path hosts such as GitHub Pages project sites (for example /seranjivi/).
  base: process.env.BASE_PATH || "/",
  plugins: [react(), siteUrl()],
  build: { target: "es2020", cssCodeSplit: true, sourcemap: false },
});
