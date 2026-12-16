import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";

const SITE_URL = "https://dxd-lab.github.io";
const OUT_DIR = "build";

// Routes that exist in src/App.jsx (keep in sync when adding pages).
const STATIC_ROUTES = [
  "/",
  "/people",
  "/news",
  "/project",
  "/publication",
  "/chi26",
  "/course",
  "/project/health-ai",
  "/project/collectives",
  "/project/accessibility",
  "/project/alignment",
];

// Publication detail pages: every bib entry that has its own WEB page.
function publicationRoutes() {
  const bib = JSON.parse(readFileSync("src/Data/bib.json", "utf8"));
  return bib
    .filter((pub) => pub.web === true && pub.pdf)
    .map((pub) => `/publication/${pub.pdf}`);
}

/**
 * GitHub Pages has no SPA fallback, so a direct visit to "/people" would 404.
 * After the build, copy index.html to "<route>/index.html" for every route
 * (served with HTTP 200, so Google can index it), copy it to 404.html for
 * unknown paths, and write sitemap.xml listing every route.
 */
function githubPagesSpa() {
  return {
    name: "github-pages-spa",
    apply: "build",
    closeBundle() {
      const indexHtml = join(OUT_DIR, "index.html");
      const routes = [...STATIC_ROUTES, ...publicationRoutes()];

      for (const route of routes) {
        if (route === "/") continue;
        const target = join(OUT_DIR, route, "index.html");
        mkdirSync(dirname(target), { recursive: true });
        copyFileSync(indexHtml, target);
      }
      copyFileSync(indexHtml, join(OUT_DIR, "404.html"));

      // GitHub Pages redirects "/people" to "/people/", so list the final URLs.
      const urls = routes
        .map((route) => (route === "/" ? "/" : `${route}/`))
        .map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`)
        .join("\n");
      writeFileSync(
        join(OUT_DIR, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), githubPagesSpa()],
  server: { port: 3000, open: true },
  // Keep CRA's output folder so `npm run deploy` (gh-pages -d build) is unchanged.
  build: { outDir: OUT_DIR },
});
