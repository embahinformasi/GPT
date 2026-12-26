#!/usr/bin/env node
// Run from the lemo-opuscar repository root:
// node ../../render/lemo-opuscar/paper-popup-ciby/apply-ciby-patch.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const demo = path.resolve(process.argv[2] || 'styles/paper-popup/demo');
const read = p => fs.readFileSync(path.join(demo, p), 'utf8');
const replaceOnce = (src, from, to, label) => {
  const count = src.split(from).length - 1;
  if (count !== 1) throw new Error(`${label}: expected exactly one match, found ${count}`);
  return src.replace(from, to);
};

if (!fs.existsSync(path.join(demo, 'actors.js'))) {
  throw new Error(`Demo folder not found: ${demo}. Pass the path to styles/paper-popup/demo.`);
}
const ciby = fs.readFileSync(path.join(here, 'ciby-character.js'), 'utf8');

// Stage every edit in memory first. If an upstream source file has changed,
// fail before writing anything so the demo is never left half-patched.
let actors = read('actors.js');
actors = replaceOnce(actors,
  "import * as A from './art.js';",
  "import * as A from './art.js';\nimport * as C from './ciby-character.js';",
  'actors import');
{
  const from = 'cv(A.PIP_W, A.PIP_H)';
  const count = actors.split(from).length - 1;
  if (count !== 2) throw new Error(`character canvas size: expected 2 matches (front and back), found ${count}`);
  actors = actors.split(from).join('cv(C.CIBY_W, C.CIBY_H)');
}
actors = replaceOnce(actors, '1050 / A.PIP_H', '1050 / C.CIBY_H', 'character anchor height');
actors = replaceOnce(actors, "A.drawPip(cF.getContext('2d'), {}); A.drawPipBack(cB.getContext('2d'), {});",
  "C.drawCiby(cF.getContext('2d'), {}); C.drawCibyBack(cB.getContext('2d'), {});", 'front/back character render');
actors = replaceOnce(actors, "A.drawPip(cF.getContext('2d'), p); A.drawPipBack(cB.getContext('2d'), p);",
  "C.drawCiby(cF.getContext('2d'), p); C.drawCibyBack(cB.getContext('2d'), p);", 'pose redraw');

let main = read('main.js');
main = replaceOnce(main,
  "import * as A from './art.js';",
  "import * as A from './art.js';\nimport * as C from './ciby-character.js';",
  'main import');
main = replaceOnce(main,
  "const c = cv(A.PIP_W, A.PIP_H); A.drawPip(c.getContext('2d'), { eyes: 'happy', mouth: 'open', armL: 1.9, armR: 1.9, flap: .8 });",
  "const c = cv(C.CIBY_W, C.CIBY_H); C.drawCiby(c.getContext('2d'), { eyes: 'happy', mouth: 'open', armL: 1.9, armR: 1.9 });",
  'book cover portrait');

let story = read('story.js');
story = story.replace(/\\bPip\\b/gi, 'Ciby').replace(/皮普/g, '西比');

let credits = read('CREDITS');
if (!credits.includes('Ciby — original replacement character')) {
  credits += "\n\nAdaptation note: Ciby is the original replacement character created for this adaptation. Crumple and Fold, the sets, props, story, animation, music and third-party assets remain subject to their original authorship and licenses. Retain this file and all upstream attributions.\n";
}

// Commit staged files only after all expected source anchors have passed.
fs.writeFileSync(path.join(demo, 'ciby-character.js'), ciby, 'utf8');
fs.writeFileSync(path.join(demo, 'actors.js'), actors, 'utf8');
fs.writeFileSync(path.join(demo, 'main.js'), main, 'utf8');
fs.writeFileSync(path.join(demo, 'story.js'), story, 'utf8');
fs.writeFileSync(path.join(demo, 'CREDITS'), credits, 'utf8');

console.log('Ciby patch applied. Pip choreography and Crumple/Fold implementations are unchanged.');
console.log('Reminder: original pre-rendered narration audio still says “Pip”; regenerate voice files if the spoken name must also become “Ciby”.');
