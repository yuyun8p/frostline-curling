// Frostline Curling — make.fun entry program (Node 22, standard library only).
// Copies game/ and screenshots/ from beside this file into the output
// directory (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere) and writes
// dossier.json with the vendored make.fun library.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

for (const dir of ["game", "screenshots"]) {
  if (!existsSync(join(here, dir))) {
    console.error(`missing ${dir}/ beside main.ts`);
    process.exit(1);
  }
}

mkdirSync(out, { recursive: true });
// Copy fresh each run so a stale file from an earlier hand-in cannot linger.
cpSync(join(here, "game"), join(out, "game"), { recursive: true, force: true });
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  const bytes = typeof dossier === "string" ? dossier
    : dossier instanceof Uint8Array ? new TextDecoder().decode(dossier)
    : JSON.stringify(dossier);
  JSON.parse(bytes); // refuse to hand in a dossier that is not valid JSON
  writeFileSync(join(out, "dossier.json"), bytes);
  console.log(`Frostline Curling: game + screenshots copied to ${out}, dossier.json written.`);
} catch (err) {
  console.error("dossier refused:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
}
