// Ciby — original paper-cut protagonist for the Lemo Opuscar Paper Pop-up demo.
// Same canvas dimensions and pose contract as Pip so the original choreography remains intact.
import { TAU } from './lib.js';
import { cv, finishCut, sh, crescent, INK } from './paper.js';

export const CIBY_W = 900, CIBY_H = 1120;
const FACE = '#ffe7cf', FACE_SHADE = '#e9bda0';
const HOOD = '#e66f54', HOOD_SHADE = '#b94d3e', HOOD_DARK = '#873b36';
const COAT = '#4d9c91', COAT_SHADE = '#2e716d';
const SCARF = '#f2c65d', SCARF_SHADE = '#c18c36';
const BOOT = '#76513e';

function limbLeg(x, hx, ang, lift) {
  x.save(); x.translate(hx, 955); x.rotate(ang);
  x.beginPath(); x.roundRect(-22, -8, 44, 78 - lift, 18); sh(x, FACE, 6);
  x.beginPath(); x.ellipse(18, 78 - lift, 48, 28, .04, 0, TAU); sh(x, BOOT, 7);
  x.beginPath(); x.ellipse(24, 66 - lift, 17, 7, -.2, 0, TAU); x.fillStyle = 'rgba(255,255,255,.3)'; x.fill();
  x.restore();
}
function limbArm(x, sx, ang, side) {
  x.save(); x.translate(sx, 838); x.rotate(ang * side);
  x.beginPath(); x.roundRect(-18, -8, 36, 120, 17); sh(x, COAT, 6);
  x.beginPath(); x.arc(0, 122, 29, 0, TAU); sh(x, FACE, 6);
  x.restore();
}
function eye(x, ex, ey, p) {
  const { blink = 0, eyes = 'open', look = [0, 0] } = p;
  if (eyes === 'happy') {
    x.beginPath(); x.moveTo(ex - 29, ey + 7); x.quadraticCurveTo(ex, ey - 38, ex + 29, ey + 7);
    x.lineWidth = 11; x.strokeStyle = INK; x.lineCap = 'round'; x.stroke(); return;
  }
  if (eyes === 'closed' || blink > .85) {
    x.beginPath(); x.moveTo(ex - 27, ey + 4); x.quadraticCurveTo(ex, ey + 17, ex + 27, ey + 4);
    x.lineWidth = 10; x.strokeStyle = INK; x.lineCap = 'round'; x.stroke(); return;
  }
  if (eyes === 'dizzy') {
    x.beginPath(); for (let i = 0; i < 38; i++) { const a = i * .48, r = i * .9; x.lineTo(ex + Math.cos(a) * r, ey + Math.sin(a) * r); }
    x.lineWidth = 7; x.strokeStyle = INK; x.stroke(); return;
  }
  const scale = eyes === 'wide' ? 1.16 : 1, ry = 53 * scale * (1 - blink * .9);
  x.beginPath(); x.ellipse(ex + look[0] * 9, ey + look[1] * 11, 28 * scale, ry, 0, 0, TAU); x.fillStyle = INK; x.fill();
  if (ry > 19) {
    x.beginPath(); x.ellipse(ex + look[0] * 9 - 8, ey + look[1] * 11 - ry * .4, 9, 14, -.2, 0, TAU); x.fillStyle = '#fff'; x.fill();
    x.beginPath(); x.ellipse(ex + look[0] * 9 + 7, ey + look[1] * 11 + ry * .4, 4, 6, 0, 0, TAU); x.fill();
  }
}
function drawBackpack(x) {
  x.beginPath(); x.roundRect(330, 805, 240, 150, 42); crescent(x, () => {}, COAT_SHADE, 0, 0, COAT); sh(x, COAT_SHADE, 7);
  x.beginPath(); x.moveTo(450, 825); x.lineTo(450, 940); x.lineWidth = 6; x.strokeStyle = '#d7eee5'; x.stroke();
}
function drawHood(x, back = false) {
  const hood = () => {
    x.beginPath(); x.moveTo(206, 585);
    x.bezierCurveTo(130, 520, 116, 420, 172, 333);
    x.bezierCurveTo(228, 245, 344, 218, 450, 226);
    x.bezierCurveTo(586, 218, 702, 288, 726, 414);
    x.bezierCurveTo(744, 500, 702, 572, 666, 590);
    x.bezierCurveTo(560, 526, 350, 520, 206, 585); x.closePath();
  };
  crescent(x, hood, HOOD_SHADE, back ? -24 : 24, 28, HOOD); hood(); sh(x, null, 16);
  x.beginPath(); x.moveTo(182, 432); x.quadraticCurveTo(438, 300, 720, 440);
  x.lineWidth = 8; x.strokeStyle = HOOD_DARK; x.stroke();
  // folded paper peak / hood seam
  x.beginPath(); x.moveTo(452, 235); x.quadraticCurveTo(480, 170, 542, 174);
  x.quadraticCurveTo(514, 230, 452, 235); x.closePath(); sh(x, HOOD_SHADE, 6);
  x.beginPath(); x.moveTo(465, 220); x.quadraticCurveTo(495, 192, 526, 184);
  x.lineWidth = 5; x.strokeStyle = '#f7a18a'; x.stroke();
}
function drawBody(x, p, back = false) {
  const { walk = 0, stride = 0, armL = .25, armR = .25 } = p;
  const step = Math.sin(walk) * stride;
  limbLeg(x, 410, step * .5, Math.max(0, -Math.sin(walk)) * stride * 16);
  limbLeg(x, 490, -step * .5, Math.max(0, Math.sin(walk)) * stride * 16);
  limbArm(x, 370, armL, 1); limbArm(x, 530, -armR, 1);
  const coat = () => {
    x.beginPath(); x.moveTo(382, 792); x.bezierCurveTo(354, 866, 330, 924, 326, 978);
    x.quadraticCurveTo(390, 1008, 450, 978); x.quadraticCurveTo(510, 1008, 574, 978);
    x.bezierCurveTo(568, 922, 544, 862, 518, 792); x.closePath();
  };
  crescent(x, coat, COAT_SHADE, back ? -18 : 18, 0, COAT); coat(); sh(x, null, 9);
  x.beginPath(); x.moveTo(450, 824); x.lineTo(450, 986); x.lineWidth = 6; x.strokeStyle = COAT_SHADE; x.stroke();
  // small stitched patch, visible from either side
  x.beginPath(); x.roundRect(420, 888, 60, 42, 10); sh(x, SCARF, 5);
  if (back) drawBackpack(x);
  else {
    // scarf knot and two paper tails
    x.beginPath(); x.moveTo(388, 765); x.quadraticCurveTo(450, 805, 512, 765);
    x.quadraticCurveTo(500, 815, 450, 824); x.quadraticCurveTo(400, 815, 388, 765); x.closePath(); sh(x, SCARF, 6);
    x.beginPath(); x.moveTo(480, 806); x.lineTo(528, 872); x.lineTo(490, 858); x.closePath(); sh(x, SCARF_SHADE, 5);
  }
}
export function drawCiby(ctx, p = {}) {
  const { mouth = 'smile', lean = 0 } = p;
  ctx.clearRect(0, 0, CIBY_W, CIBY_H);
  const canvas = cv(CIBY_W, CIBY_H), x = canvas.getContext('2d');
  x.save(); x.translate(450, 1050); x.rotate(lean); x.translate(-450, -1050);
  drawBody(x, p, false);
  const head = () => { x.beginPath(); x.ellipse(450, 570, 238, 225, 0, 0, TAU); };
  crescent(x, head, FACE_SHADE, 30, 24, FACE); head(); sh(x, null, 10);
  // Face is slightly off-centre to give Ciby a recognisable expression.
  x.beginPath(); x.ellipse(450 - 130, 652, 39, 23, 0, 0, TAU); x.fillStyle = 'rgba(236,112,105,.42)'; x.fill();
  x.beginPath(); x.ellipse(450 + 132, 652, 39, 23, 0, 0, TAU); x.fill();
  eye(x, 450 - 69, 578, p); eye(x, 450 + 76, 578, p);
  const mx = 456, my = 680; x.lineCap = 'round'; x.strokeStyle = INK;
  if (mouth === 'smile') { x.beginPath(); x.moveTo(mx - 32, my - 5); x.quadraticCurveTo(mx, my + 27, mx + 32, my - 5); x.lineWidth = 9; x.stroke(); }
  else if (mouth === 'open' || mouth === 'grin') {
    const h = mouth === 'grin' ? 35 : 48; x.beginPath(); x.moveTo(mx - 38, my - 8); x.quadraticCurveTo(mx, my + h * 1.4, mx + 38, my - 8); x.closePath(); sh(x, '#852d35', 7);
    x.save(); x.clip(); x.beginPath(); x.ellipse(mx, my + h * .75, 23, 16, 0, 0, TAU); x.fillStyle = '#ef7775'; x.fill(); x.restore();
  } else if (mouth === 'o') { x.beginPath(); x.ellipse(mx, my + 7, 15, 20, 0, 0, TAU); sh(x, '#852d35', 7); }
  else if (mouth === 'worried') { x.beginPath(); x.moveTo(mx - 31, my + 10); x.quadraticCurveTo(mx, my - 8, mx + 31, my + 10); x.lineWidth = 8; x.stroke(); }
  else if (mouth === 'determined') { x.beginPath(); x.moveTo(mx - 29, my + 2); x.lineTo(mx + 30, my - 3); x.lineWidth = 9; x.stroke(); }
  drawHood(x, false);
  x.restore(); ctx.drawImage(finishCut(canvas, 16, { grainA: .72 }), 0, 0);
}
export function drawCibyBack(ctx, p = {}) {
  ctx.clearRect(0, 0, CIBY_W, CIBY_H);
  const canvas = cv(CIBY_W, CIBY_H), x = canvas.getContext('2d');
  drawBody(x, p, true);
  const head = () => { x.beginPath(); x.ellipse(450, 570, 238, 225, 0, 0, TAU); };
  crescent(x, head, FACE_SHADE, -28, 24, FACE); head(); sh(x, null, 10);
  // Hood wraps around the back of the head; no facial features on this side.
  drawHood(x, true);
  x.drawImage(finishCut(canvas, 16, { grainA: .72 }), 0, 0);
}
