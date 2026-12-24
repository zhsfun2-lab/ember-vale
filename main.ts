// Ember Vale — Lantern Courier: make.fun entrypoint.
//
// Copies the static game and its screenshots into /output and writes the
// dossier produced by the competition kit's buildDossier helper.
// Runs under Node 22 with the standard library only and no network access;
// two runs over the same repository produce byte-identical output.

import { cp, mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const gameDir = join(root, "game");
const screenshotsDir = join(root, "screenshots");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The scorer's caps, as in the kit starter: buildDossier(dir, caps) reads
// game/ and screenshots/ under the output dir and returns the dossier bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

async function copyTree(from: string, to: string): Promise<void> {
  await mkdir(to, { recursive: true });
  await cp(from, to, { recursive: true, force: true });
}

async function writeDossier(): Promise<void> {
  // The kit helper reads the copied game/ and screenshots/ under the output
  // dir and returns the dossier bytes exactly as the judges' gate recomputes.
  const bytes = buildDossier(outputDir, caps);
  await writeFile(join(outputDir, "dossier.json"), bytes);
}

async function main(): Promise<void> {
  await mkdir(outputDir, { recursive: true });
  await copyTree(gameDir, join(outputDir, "game"));
  await copyTree(screenshotsDir, join(outputDir, "screenshots"));
  await writeDossier();
}

await main();
