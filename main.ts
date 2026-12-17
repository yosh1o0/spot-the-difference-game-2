// Second Look — make.fun entry program (Node 22+, standard library only).
//
// The game itself is the static site in game/: one self-contained
// index.html that draws four spot-the-difference scenes in code, with no
// network requests and no external assets. This program packages the entry
// for judging: it copies game/ and screenshots/ into the output directory
// and writes dossier.json there using the vendored make.fun library.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier
//   node serve.ts                                         # play locally

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// This competition's dossier caps: at most four screenshots of 256 KiB
// each, plus the text and game-size budgets the builder enforces.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
for (const name of ["game", "screenshots"]) {
  const src = join(here, name);
  if (!existsSync(src)) {
    console.error(`main.ts: expected ${name}/ beside main.ts, but it is missing`);
    process.exit(1);
  }
  cpSync(src, join(out, name), { recursive: true });
}

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log(`main.ts: wrote dossier.json, game/ and screenshots/ to ${out}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
