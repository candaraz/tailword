// TAILWORD's hand-in program (Node 22+, standard library only).
//
// game/ is the whole game: static HTML, CSS and ES modules a desktop browser opens offline, with
// no install and no network request. screenshots/ holds real captures of its screens. This program
// copies both beside the output directory and writes dossier.json — the source summary the judge
// reads — with the vendored make.fun library.
//
//   node main.ts                          writes /output (the grader's directory)
//   MAKEFUN_OUTPUT_DIR=out node main.ts   writes ./out instead, for a local run
//
// Play it locally first with `node serve.ts`, then open http://localhost:8080.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own gate caps. text_max_bytes shapes the dossier; the rest only refuse an entry the
// scorer would refuse, so handing in with them here fails locally instead of at grading time.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`wrote ${join(out, 'dossier.json')}`);
} catch (error) {
  if (!(error instanceof DossierError)) throw error;
  // buildDossier refuses at the first problem; name it plainly and leave a failing exit status so
  // a local run stops here rather than looking like a hand-in.
  console.error(`main.ts: no dossier.json written: ${error.message}`);
  if (error.limit) console.error(`main.ts: the cap that refused it: ${error.limit}`);
  process.exitCode = 1;
}
