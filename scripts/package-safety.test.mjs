import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const packageManifestUrl = new URL("../package.json", import.meta.url);
const playwrightConfigUrl = new URL("../playwright.config.ts", import.meta.url);

async function readPlaywrightConfig() {
  // The URL is a module-local constant, not caller-controlled input.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  return readFile(playwrightConfigUrl, "utf8");
}

async function readPackageManifest() {
  // The URL is a module-local constant, not caller-controlled input.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  return JSON.parse(await readFile(packageManifestUrl, "utf8"));
}

test("package manifest prevents npm publication", async () => {
  const manifest = await readPackageManifest();

  assert.equal(
    manifest.private,
    true,
    "The public landing package must remain private to prevent npm publication.",
  );
});

test("package manifest pins pnpm to an exact version", async () => {
  const manifest = await readPackageManifest();

  assert.match(
    manifest.packageManager,
    /^pnpm@\d+\.\d+\.\d+$/,
    "The package manager must be a pnpm exact version for reproducible local checks.",
  );
});

test("production builds run the package-safety contract", async () => {
  const manifest = await readPackageManifest();

  assert.ok(
    manifest.scripts.build.startsWith("pnpm test:package-safety &&"),
    "The production build must run package-safety before compiling the landing site.",
  );
});

test("browser audits fail when their dedicated Vite port is occupied", async () => {
  const playwrightConfig = await readPlaywrightConfig();

  assert.match(
    playwrightConfig,
    /command: "pnpm dev --host 127\.0\.0\.1 --port 4173 --strictPort"/,
    "Browser audits must fail instead of silently using another checkout's server.",
  );
});
