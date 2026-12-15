import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const page = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: page("./index.html"),
        privacy: page("./privacy/index.html"),
        terms: page("./terms/index.html"),
      },
    },
  },
});
