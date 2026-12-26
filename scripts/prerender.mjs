// Writes one static HTML file per route into dist/, plus sitemap.xml and the 404 page.
// Run after `vite build` and `vite build --ssr src/entry/prerender.tsx --outDir dist-ssr`.
import { access, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const ssrDir = new URL("../dist-ssr/", import.meta.url);

const {
  HOME_TITLE,
  MissingRouteError,
  PrerenderError,
  ROUTES,
  renderDocument,
  renderHome,
  renderNotFound,
  sitemapXml,
} = await import(new URL("prerender.js", ssrDir).href);

// Vite copies public/llms.txt into dist/. Fail the build if that copy is missing.
await access(join(dist, "llms.txt")).catch(() => {
  throw new PrerenderError(
    `dist/llms.txt is missing. Vite should copy public/llms.txt into dist/. run ${process.env.GITHUB_RUN_ID ?? "local"} attempt ${process.env.GITHUB_RUN_ATTEMPT ?? "0"}`,
  );
});

const home = await readFile(join(dist, "index.html"), "utf8");
// The built landing page names the hashed CSS. Its app script must not run on static pages.
const template = home
  .replace(/<script type="module"[^>]*><\/script>/g, "")
  .replace(/<link rel="modulepreload"[^>]*>/g, "");
// renderDocument and renderNotFound throw on a template without </head>; this fails the build first with a clear message.
if (!template.includes("</head>"))
  throw new PrerenderError("Landing template has no </head>.");

for (const route of ROUTES) {
  const html = renderDocument(template, route.path);
  if (html === undefined) throw new MissingRouteError(route.path);
  const dir = join(dist, route.path);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "index.html"), html);
}
const homeHtml = renderHome(home);
// The home page must keep one h1 and its title, since no browser test checks them here.
if ((homeHtml.match(/<h1[\s>]/g) ?? []).length !== 1) {
  throw new PrerenderError("Home page must have exactly one h1.");
}
if (!homeHtml.includes(`<title>${HOME_TITLE}</title>`)) {
  throw new PrerenderError("Home page title is missing from the built HTML.");
}
await writeFile(join(dist, "index.html"), homeHtml);
await writeFile(join(dist, "sitemap.xml"), sitemapXml());
await writeFile(join(dist, "404.html"), renderNotFound(template));
await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${ROUTES.length + 1} pages and the 404 page.`);
