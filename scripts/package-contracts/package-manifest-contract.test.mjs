import assert from "node:assert/strict";
import test from "node:test";
import {
  packageManifestUrl,
  readJson,
  readText,
  readmeUrl,
} from "../shared/contract-fixtures.mjs";

async function readPackageManifest() {
  return readJson(packageManifestUrl);
}

test("package manifest prevents npm publication", async () => {
  const manifest = await readPackageManifest();

  assert.equal(manifest.private, true);
});

test("package manifest requires the documented Node.js baseline", async () => {
  const manifest = await readPackageManifest();

  assert.equal(manifest.engines?.node, ">=20");
});

test("package manifest pins pnpm to an exact version", async () => {
  const manifest = await readPackageManifest();

  assert.match(manifest.packageManager, /^pnpm@\d+\.\d+\.\d+$/);
});

test("README documents the pinned pnpm version", async () => {
  const [manifest, readme] = await Promise.all([
    readPackageManifest(),
    readText(readmeUrl),
  ]);

  const pnpmVersion = manifest.packageManager.replace("pnpm@", "");

  assert.ok(readme.includes(`pnpm ${pnpmVersion}`));
});

test("production builds run the package-safety contract", async () => {
  const manifest = await readPackageManifest();

  assert.ok(manifest.scripts.build.startsWith("pnpm test:package-safety &&"));
});

test("format check covers the accessibility ESLint configuration", async () => {
  const manifest = await readPackageManifest();

  assert.match(
    manifest.scripts["format:check"],
    /\beslint\.a11y\.config\.js\b/,
  );
});

test("format check covers the package manifest", async () => {
  const manifest = await readPackageManifest();

  assert.match(manifest.scripts["format:check"], /\bpackage\.json\b/);
});

test("format check covers the checked-in agent safety configuration", async () => {
  const manifest = await readPackageManifest();

  assert.match(manifest.scripts["format:check"], /\.claude\/settings\.json/);
});

test("README useful checks are declared package scripts", async () => {
  const [manifest, readme] = await Promise.all([
    readPackageManifest(),
    readText(readmeUrl),
  ]);
  const usefulChecks = readme.match(
    /^Useful checks:\n\n```bash\n(?<commands>[\s\S]+?)\n```/m,
  );

  assert.ok(usefulChecks, "README must include a useful checks command block.");

  const commands = usefulChecks.groups.commands
    .trim()
    .split("\n")
    .map((command) => command.trim());

  assert.ok(
    commands.length > 0,
    "README must document at least one useful check.",
  );
  for (const command of commands) {
    const script = command.match(/^pnpm (?<script>[\w:-]+)$/)?.groups?.script;

    assert.ok(script, `README command must invoke a pnpm script: ${command}`);
    assert.ok(Object.hasOwn(manifest.scripts, script));
  }
});
