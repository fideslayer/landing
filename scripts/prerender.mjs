// Writes one static HTML file per route into dist/, plus sitemap.xml and the 404 page.
// Run after `vite build` and `vite build --ssr src/entry/prerender.tsx --outDir dist-ssr`.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const ssrDir = new URL("../dist-ssr/", import.meta.url);
const { ROUTES, renderDocument, renderHome, renderNotFound, sitemapXml } =
  await import(new URL("prerender.js", ssrDir).href);

const home = await readFile(join(dist, "index.html"), "utf8");
// The built landing page names the hashed CSS. Its app script must not run on static pages.
const template = home
  .replace(/<script type="module"[^>]*><\/script>/g, "")
  .replace(/<link rel="modulepreload"[^>]*>/g, "");

for (const route of ROUTES) {
  const html = renderDocument(template, route.path);
  if (html === undefined) throw new Error(`No page for ${route.path}`);
  const dir = join(dist, route.path);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "index.html"), html);
}
await writeFile(join(dist, "index.html"), renderHome(home));
await writeFile(join(dist, "sitemap.xml"), sitemapXml());
await writeFile(join(dist, "404.html"), renderNotFound(template));
await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${ROUTES.length + 1} pages and the 404 page.`);
