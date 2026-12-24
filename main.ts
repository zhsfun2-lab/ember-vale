// Ember Vale — Lantern Courier
// Entry point: copies the static game and screenshots into the output
// directory, then writes a dossier describing the submission bundle.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

mkdirSync(out, { recursive: true });

for (const dir of ['game', 'screenshots']) {
  const src = join(root, dir);
  if (existsSync(src)) {
    cpSync(src, join(out, dir), { recursive: true });
  }
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const dossier = buildDossier(out, caps);
writeFileSync(join(out, 'dossier.json'), dossier, 'utf8');

console.log(`Ember Vale bundle written to ${out}`);
