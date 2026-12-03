/**
 * Vercel post-build runtime fix.
 *
 * @astrojs/vercel 7.8.1 only recognises Node 18 and 20. Vercel's build image
 * runs Node 26, which falls through to the retired `nodejs18.x` runtime and
 * deploys are rejected with `invalid_function_runtime`.
 *
 * This rewrites the emitted .vc-config.json files to a runtime Vercel accepts.
 * Remove once the project is on Astro 5 + @astrojs/vercel 9, which handle
 * newer Node versions natively.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const RUNTIME = "nodejs22.x";
const FUNCTIONS_DIR = ".vercel/output/functions";

async function patchConfigFile(path) {
  const raw = await readFile(path, "utf8");
  const config = JSON.parse(raw);
  if (config.runtime === RUNTIME) return false;
  config.runtime = RUNTIME;
  await writeFile(path, JSON.stringify(config, null, "\t"));
  console.log(`[vercel-runtime] ${path} -> ${RUNTIME}`);
  return true;
}

async function main() {
  let entries;
  try {
    entries = await readdir(FUNCTIONS_DIR, { withFileTypes: true });
  } catch {
    console.log("[vercel-runtime] no functions output, nothing to patch");
    return;
  }

  let patched = 0;
  for (const entry of entries) {
    if (!entry.isDirectory() || !entry.name.endsWith(".func")) continue;
    const configPath = join(FUNCTIONS_DIR, entry.name, ".vc-config.json");
    try {
      if (await patchConfigFile(configPath)) patched += 1;
    } catch {
      // No .vc-config.json for this function; skip.
    }
  }
  console.log(`[vercel-runtime] patched ${patched} function config(s)`);
}

await main();
