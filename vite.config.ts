import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { HOME_DESCRIPTION, HOME_TITLE } from "./src/home/home-copy";

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url));

// Dev only: serve the comparison and pricing routes as pre-rendered HTML. The
// build writes the same pages with scripts/prerender.mjs.
function comparePagesDev(): Plugin {
  return {
    name: "compare-pages-dev",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const path = (request.url ?? "").split("?")[0] ?? "";
        if (!path.startsWith("/compare") && !path.startsWith("/pricing")) {
          return next();
        }
        try {
          const { renderDocument } = await server.ssrLoadModule(
            "/src/entry/prerender.tsx",
          );
          const raw = (await readFile(page("./index.html"), "utf8")).replace(
            "/src/entry/main.tsx",
            "/src/entry/styles-entry.ts",
          );
          const template = await server.transformIndexHtml(path, raw);
          const route = path.endsWith("/") ? path : path + "/";
          const html = renderDocument(template, route);
          if (html === undefined) return next();
          response.setHeader("Content-Type", "text/html");
          response.end(html);
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

// Fills the home page's title and description placeholders from one source.
function homeCopyIntoIndex(): Plugin {
  return {
    name: "home-copy-into-index",
    transformIndexHtml: {
      order: "pre",
      handler: (html) =>
        html
          .replaceAll("%HOME_TITLE%", HOME_TITLE)
          .replaceAll("%HOME_DESCRIPTION%", HOME_DESCRIPTION),
    },
  };
}

export default defineConfig({
  plugins: [react(), homeCopyIntoIndex(), comparePagesDev()],
  build: {
    rollupOptions: {
      input: {
        main: page("./index.html"),
        privacy: page("./privacy/index.html"),
        security: page("./security/index.html"),
        // terms/ is not built until the legal facts exist (src/legal/ is kept).
      },
    },
  },
});
