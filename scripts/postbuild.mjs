// Post-build: SPA fallback for GitHub Pages (404.html), sitemap.xml and robots.txt.
import { copyFileSync, readFileSync, writeFileSync, existsSync } from "node:fs";

const dist = new URL("../dist/", import.meta.url);
copyFileSync(new URL("index.html", dist), new URL("404.html", dist));

const site = (process.env.SITE_URL || "").replace(/\/$/, "");
const slugs = [...readFileSync(new URL("../src/data/projects.ts", import.meta.url), "utf8").matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);

if (site) {
  const urls = ["/", ...slugs.map((s) => `/work/${s}`)];
  const today = new Date().toISOString().slice(0, 10);
  writeFileSync(
    new URL("sitemap.xml", dist),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${site}${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`,
  );
  writeFileSync(new URL("robots.txt", dist), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
  console.log(`postbuild: sitemap + robots for ${site}`);
} else {
  writeFileSync(new URL("robots.txt", dist), `User-agent: *\nAllow: /\n`);
  console.log("postbuild: SITE_URL not set, wrote a basic robots.txt and skipped the sitemap");
}
if (!existsSync(new URL("404.html", dist))) process.exit(1);
