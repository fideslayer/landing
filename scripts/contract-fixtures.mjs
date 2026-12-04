import { readFile } from "node:fs/promises";

export const packageManifestUrl = new URL("../package.json", import.meta.url);
export const readmeUrl = new URL("../README.md", import.meta.url);
export const playwrightConfigUrl = new URL(
  "../playwright.config.ts",
  import.meta.url,
);
export const prePushHookUrl = new URL("../.husky/pre-push", import.meta.url);

export async function readText(url) {
  // The URLs are module-local constants, not caller-controlled input.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  return readFile(url, "utf8");
}

export async function readJson(url) {
  return JSON.parse(await readText(url));
}
