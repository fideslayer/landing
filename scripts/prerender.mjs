// Writes one static HTML file per route into dist/, plus sitemap.xml and the 404 page.
// Run after `vite build` and `vite build --ssr src/entry/prerender.tsx --outDir dist-ssr`.
import { access, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const ssrDir = new URL("../dist-ssr/", import.meta.url);

// Vite copies public/llms.txt into dist/. Fail the build if that copy is missing.
await access(join(dist, "llms.txt")).catch(() => {
  throw new Error(
    "dist/llms.txt is missing. Vite should copy public/llms.txt into dist/.",
  );
});
const { ROUTES, renderDocument, renderNotFound, sitemapXml } = await import(
  new URL("prerender.js", ssrDir).href
);

// The built landing page names the hashed CSS. Its app script must not run on static pages.
const template = (await readFile(join(dist, "index.html"), "utf8"))
  .replace(/<script type="module"[^>]*><\/script>/g, "")
  .replace(/<link rel="modulepreload"[^>]*>/g, "");

for (const route of ROUTES) {
  const html = renderDocument(template, route.path);
  if (html === undefined) throw new Error(`No page for ${route.path}`);
  const dir = join(dist, route.path);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "index.html"), html);
}
await writeFile(join(dist, "sitemap.xml"), sitemapXml());
await writeFile(join(dist, "404.html"), renderNotFound(template));
await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${ROUTES.length} pages and the 404 page.`);
