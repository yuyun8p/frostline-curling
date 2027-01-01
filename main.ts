// Frostline Curling — make.fun entry point.
// Copies the static game and its screenshots into the output directory the
// harness hands us, then asks the vendored helper to describe them in a
// dossier.json. Node stdlib only; no network, no build step.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// Caps mirror the bounty rules: text files, up to four screenshots of at
// most 256 KiB each, and generous ceilings for the game bundle itself.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function main(): void {
  mkdirSync(out, { recursive: true });
  for (const part of ['game', 'screenshots']) {
    const src = join(here, part);
    if (!existsSync(src)) {
      throw new Error(`missing ${part}/ next to main.ts (looked in ${src})`);
    }
    cpSync(src, join(out, part), { recursive: true });
  }
  const dossier: unknown = buildDossier(out, caps);
  // The helper hands back ready-to-write JSON (text or bytes); only
  // serialise here if it ever returns a plain object instead.
  const text = typeof dossier === 'string'
    ? dossier
    : dossier instanceof Uint8Array
      ? new TextDecoder().decode(dossier)
      : JSON.stringify(dossier, null, 2);
  JSON.parse(text); // fail loudly rather than ship a broken dossier
  writeFileSync(join(out, 'dossier.json'), text.endsWith('\n') ? text : text + '\n');
  console.log(`Frostline Curling: game + screenshots copied to ${out}, dossier.json written.`);
}

try {
  main();
} catch (err) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`Frostline Curling: failed to build output in ${out}: ${message}`);
  process.exitCode = 1;
}
