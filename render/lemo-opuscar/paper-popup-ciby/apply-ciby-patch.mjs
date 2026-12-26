#!/usr/bin/env node
// Run from the lemo-opuscar repository root:
// node ../../render/lemo-opuscar/paper-popup-ciby/apply-ciby-patch.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const demo = path.resolve(process.argv[2] || 'styles/paper-popup/demo');
const read = p => fs.readFileSync(path.join(demo, p), 'utf8');
const write = (p, s) => fs.writeFileSync(path.join(demo, p), s, 'utf8');
const replaceOnce = (src, from, to, label) => {
  const count = src.split(from).length - 1;
  if (count !== 1) throw new Error(`${label}: expected exactly one match, found ${count}`);
  return src.replace(from, to);
};

if (!fs.existsSync(path.join(demo, 'actors.js'))) {
  throw new Error(`Demo folder not found: ${demo}. Pass the path to styles/paper-popup/demo.`);
}
const ciby = fs.readFileSync(path.join(here, 'ciby-character.js'), 'utf8');
fs.writeFileSync(path.join(demo, 'ciby-character.js'), ciby, 'utf8');

let actors = read('actors.js');
actors = replaceOnce(actors,
  "import * as A from './art.js';",
  "import * as A from './art.js';\nimport * as C from './ciby-character.js';",
  'actors import');
actors = replaceOnce(actors, 'cv(A.PIP_W, A.PIP_H)', 'cv(C.CIBY_W, C.CIBY_H)', 'character canvas size');
actors = replaceOnce(actors, '1050 / A.PIP_H', '1050 / C.CIBY_H', 'character anchor height');
actors = replaceOnce(actors, 'A.drawPip(cF.getContext(\'2d\'), {}); A.drawPipBack(cB.getContext(\'2d\'), {});',
  'C.drawCiby(cF.getContext(\'2d\'), {}); C.drawCibyBack(cB.getContext(\'2d\'), {});', 'front/back character render');
actors = replaceOnce(actors, 'A.drawPip(cF.getContext(\'2d\'), p); A.drawPipBack(cB.getContext(\'2d\'), p);',
  'C.drawCiby(cF.getContext(\'2d\'), p); C.drawCibyBack(cB.getContext(\'2d\'), p);', 'pose redraw');
write('actors.js', actors);

let main = read('main.js');
main = replaceOnce(main,
  "import * as A from './art.js';",
  "import * as A from './art.js';\nimport * as C from './ciby-character.js';",
  'main import');
main = replaceOnce(main,
  "const c = cv(A.PIP_W, A.PIP_H); A.drawPip(c.getContext('2d'), { eyes: 'happy', mouth: 'open', armL: 1.9, armR: 1.9, flap: .8 });",
  "const c = cv(C.CIBY_W, C.CIBY_H); C.drawCiby(c.getContext('2d'), { eyes: 'happy', mouth: 'open', armL: 1.9, armR: 1.9 });",
  'book cover portrait');
write('main.js', main);

let story = read('story.js');
story = story.replace(/Pip/g, 'Ciby').replace(/pip's/gi, 'Ciby\'s');
write('story.js', story);

const creditsPath = path.join(demo, 'CREDITS');
let credits = fs.readFileSync(creditsPath, 'utf8');
if (!credits.includes('Ciby — original character')) {
  credits = credits.replace(
    'All characters, pop-up sets, page art, the book cover and the story are original and drawn in code',
    'Ciby — original replacement character designed for this adaptation; Crumple, Fold, pop-up sets, page art, the book cover and the story remain from the reference demo.\n\nAll characters, pop-up sets, page art, the book cover and the story are original and drawn in code'
  );
  fs.writeFileSync(creditsPath, credits, 'utf8');
}
console.log('Ciby patch applied. Pip choreography and Crumple/Fold implementations are unchanged.');
console.log('Reminder: original pre-rendered narration audio still says “Pip”; regenerate voice files if the spoken name must also become “Ciby”.');
