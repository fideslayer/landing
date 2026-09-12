import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const packageManifestUrl = new URL("../package.json", import.meta.url);
const playwrightConfigUrl = new URL("../playwright.config.ts", import.meta.url);
const prePushHookUrl = new URL("../.husky/pre-push", import.meta.url);

async function readPlaywrightConfig() {
  // The URL is a module-local constant, not caller-controlled input.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  return readFile(playwrightConfigUrl, "utf8");
}

async function readPrePushHook() {
  // The URL is a module-local constant, not caller-controlled input.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  return readFile(prePushHookUrl, "utf8");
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

test("package manifest requires the documented Node.js baseline", async () => {
  const manifest = await readPackageManifest();

  assert.equal(
    manifest.engines?.node,
    ">=20",
    "The package manifest must reject Node.js versions older than the documented and CI-supported baseline.",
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

test("format check covers the accessibility ESLint configuration", async () => {
  const manifest = await readPackageManifest();

  assert.match(
    manifest.scripts["format:check"],
    /\beslint\.a11y\.config\.js\b/,
    "The format check must include the accessibility ESLint configuration.",
  );
});

test("format check covers the package manifest", async () => {
  const manifest = await readPackageManifest();

  assert.match(
    manifest.scripts["format:check"],
    /\bpackage\.json\b/,
    "The format check must include package.json so the tooling manifest cannot drift from the repository's formatting standard.",
  );
});

test("pre-push hook aborts on the first failed validation", async () => {
  const hook = await readPrePushHook();

  assert.match(
    hook,
    /^set -[a-z]*e/m,
    "The pre-push hook must enable errexit so a failed check blocks the push instead of running later steps.",
  );
});

test("pre-push hook runs the fast checks before the build and screenshots", async () => {
  const hook = await readPrePushHook();
  const order = ["pnpm format:check", "pnpm validate", "pnpm screenshots:test"];
  const positions = order.map((step) => {
    const index = hook.indexOf(step);
    assert.ok(index !== -1, `The pre-push hook must run "${step}".`);
    return index;
  });

  assert.deepEqual(
    positions.toSorted((a, b) => a - b),
    positions,
    "The pre-push hook must fail fast: formatting before the build, and the build before screenshot verification.",
  );
});

test("pre-push hook runs accessibility lint before formatting and validation", async () => {
  const hook = await readPrePushHook();
  const order = ["pnpm lint:a11y", "pnpm format:check", "pnpm validate"];
  const positions = order.map((step) => {
    const index = hook.indexOf(step);
    assert.ok(index !== -1, `The pre-push hook must run "${step}".`);
    return index;
  });

  assert.deepEqual(
    positions.toSorted((a, b) => a - b),
    positions,
    "The pre-push hook must catch accessibility regressions before formatting and build validation run.",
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
