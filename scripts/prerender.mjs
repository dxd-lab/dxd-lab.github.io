/**
 * Runs after `vite build`. Writes one HTML file per page in src/routes.jsx,
 * containing the page's real content and search metadata, plus sitemap.xml and
 * 404.html. Nothing here needs editing when pages or publications are added.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const OUT_DIR = "build";
const SSR_DIR = "node_modules/.cache/prerender";
const HEAD_SLOT = /<!-- seo -->[\s\S]*?<!-- \/seo -->/;
const ROOT_SLOT = '<div id="root"></div>';

await build({
  logLevel: "warn",
  build: {
    ssr: "src/prerender.jsx",
    outDir: SSR_DIR,
    emptyOutDir: true,
    copyPublicDir: false,
  },
});
const { pages, renderHead, renderPage, renderSitemap } = await import(
  pathToFileURL(resolve(SSR_DIR, "prerender.js")).href
);

const template = readFileSync(join(OUT_DIR, "index.html"), "utf8");
if (!HEAD_SLOT.test(template) || !template.includes(ROOT_SLOT)) {
  throw new Error("index.html must keep the seo comments and an empty #root");
}

// Fail the build rather than publish a page that search engines can't use.
const seen = new Set();
for (const page of pages) {
  if (!page.title || !page.description || page.path.includes(":")) {
    throw new Error(`${page.path}: needs a title and description in routes.jsx`);
  }
  for (const key of [`path ${page.path}`, `title ${page.title}`]) {
    if (seen.has(key)) throw new Error(`Duplicate page ${key}`);
    seen.add(key);
  }
}

for (const page of pages) {
  const content = renderPage(page);
  if (content.includes("not-found-container")) {
    throw new Error(`${page.path}: rendered the 404 page`);
  }
  const html = template
    .replace(HEAD_SLOT, () => renderHead(page))
    .replace(ROOT_SLOT, () => `<div id="root">${content}</div>`);
  const file = join(OUT_DIR, page.path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// GitHub Pages serves 404.html for unknown URLs; the app renders it in-browser.
writeFileSync(join(OUT_DIR, "404.html"), template);
writeFileSync(join(OUT_DIR, "sitemap.xml"), renderSitemap(pages));

console.log(`✓ prerendered ${pages.length} pages and sitemap.xml`);
