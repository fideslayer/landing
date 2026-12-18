import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";
import ts from "typescript";

function transpile(relativePath) {
  const sourcePath = fileURLToPath(new URL(relativePath, import.meta.url));
  // The path is a module-local constant, not caller-controlled input.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  const source = readFileSync(sourcePath, "utf8");
  return ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: sourcePath,
  }).outputText;
}

const resolveAppUrlModuleUrl = `data:text/javascript,${encodeURIComponent(
  transpile("../../src/url/resolve-app-url.ts"),
)}`;
const { default: defaultAppUrl } = await import(resolveAppUrlModuleUrl);

const appUrlSource = transpile("../../src/url/app-url.ts")
  .replace("./resolve-app-url", resolveAppUrlModuleUrl)
  .replace("import.meta.env.VITE_APP_URL", "globalThis.__TEST_VITE_APP_URL__");

let importCaseCounter = 0;

async function importAppUrlWithEnvironment(value) {
  globalThis.__TEST_VITE_APP_URL__ = value;
  try {
    // A unique trailing comment keeps each import isolated despite the shared
    // source, since Node caches modules by their full data URL text.
    const isolatedSource = `${appUrlSource}\n// case:${importCaseCounter++}`;
    const moduleUrl = `data:text/javascript,${encodeURIComponent(isolatedSource)}`;
    return await import(moduleUrl);
  } finally {
    delete globalThis.__TEST_VITE_APP_URL__;
  }
}

test("APP_URL falls back to the default when VITE_APP_URL is unset", async () => {
  const { APP_URL } = await importAppUrlWithEnvironment();

  assert.equal(APP_URL, defaultAppUrl);
});

test("APP_URL falls back to the default when VITE_APP_URL is not a string", async () => {
  const { APP_URL } = await importAppUrlWithEnvironment(1234);

  assert.equal(APP_URL, defaultAppUrl);
});

test("APP_URL uses a configured string VITE_APP_URL", async () => {
  const configuredAppUrl = defaultAppUrl.replace("app", "staging");
  const { APP_URL } = await importAppUrlWithEnvironment(configuredAppUrl);

  assert.equal(APP_URL, configuredAppUrl);
});
