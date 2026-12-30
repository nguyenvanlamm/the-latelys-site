// One geometry for every ghost: box 100 x 180, seat edge at y=132, tail hanging below it.
// Shapes: [style, path] or [style, cx, cy, rx, ry]. Styles: body, shade, line, ink, tint, tint2, flame, cheek.
const body = (o = {}) => {
  const { cx = 50, sh = 20, hip = 30, top = 62, tail = 14, len = 176, seat = 128 } = o;
  const l = cx - hip, r = cx + hip;
  return `M ${cx - sh} ${top + 12} C ${cx - sh - 6} ${top + 34} ${l} ${seat - 26} ${l} ${seat} ` +
    `C ${l} ${seat + 16} ${cx - 14 + tail / 2} ${seat + 18} ${cx - 8 + tail / 2} ${len - 14} ` +
    `C ${cx - 5 + tail / 2} ${len - 4} ${cx + tail} ${len} ${cx + tail + 9} ${len - 7} ` +
    `C ${cx + tail + 4} ${len - 5} ${cx + tail + 1} ${len - 10} ${cx + tail + 3} ${len - 18} ` +
    `C ${cx + tail + 6} ${seat + 18} ${r} ${seat + 14} ${r} ${seat} ` +
    `C ${r} ${seat - 26} ${cx + sh + 6} ${top + 34} ${cx + sh} ${top + 12} ` +
    `C ${cx + sh - 4} ${top + 2} ${cx - sh + 4} ${top + 2} ${cx - sh} ${top + 12} Z`;
};
const GHOSTS = {
  wick: { face: [50, 52, 0.95], tint: '#F2B441', shapes: [
    ['body', body({ sh: 14, hip: 21, top: 60 })], ['body', 50, 50, 15, 18],
    ['tint', 'M 36 34 C 40 28 60 28 64 34 L 62 39 C 56 35 44 35 38 39 Z'],
    ['body', 'M 46 31 L 46 18 L 54 18 L 54 31 Z'],
    ['flame', 'M 50 0 C 57 8 56 16 50 17 C 44 16 43 8 50 0 Z'],
    ['line', 'M 37 84 C 42 96 58 96 63 84'], ['tint', 50, 93, 3, 3] ] },
  maud: { face: [50, 50, 1.05], tint: '#B98BC9', shapes: [
    ['tint', 'M 46 74 C 20 58 4 74 8 98 C 12 116 34 112 44 96 Z'], ['tint', 'M 54 74 C 80 58 96 74 92 98 C 88 116 66 112 56 96 Z'],
    ['body', body({ sh: 16, hip: 25 })], ['body', 50, 48, 19, 18],
    ['line', 'M 42 32 C 38 20 30 16 22 16'], ['line', 'M 58 32 C 62 20 70 16 78 16'],
    ['tint', 21, 16, 5, 4], ['tint', 79, 16, 5, 4], ['tint2', 20, 90, 6, 7], ['tint2', 80, 90, 6, 7],
    ['line', 'M 34 72 C 42 80 58 80 66 72'] ] },
  pip: { face: [50, 92, 0.9], tint: '#8FC6E8', shapes: [
    ['body', body({ sh: 13, hip: 21, top: 96, len: 168, tail: 8 })], ['body', 50, 90, 19, 18],
    ['tint', 'M 28 94 C 24 66 38 60 50 60 C 62 60 76 66 72 94 C 70 78 62 73 50 73 C 38 73 30 78 28 94 Z'],
    ['line', 'M 29 90 C 25 86 27 82 31 82 C 27 78 31 73 36 75 C 35 70 43 68 46 72 C 48 67 56 67 57 72 C 61 68 67 71 65 75 C 71 74 74 79 70 82 C 74 84 74 88 71 90'],
    ['line', 'M 70 122 L 80 108'], ['tint', 83, 104, 6, 6], ['tint', 'M 44 111 L 50 115 L 56 111 L 56 119 L 50 115 L 44 119 Z'] ] },
  ambrose: { face: [48, 54, 1.15], tint: '#5E7FB8', shapes: [
    ['body', body({ sh: 27, hip: 42, top: 62, tail: 18 })], ['body', 48, 52, 25, 23],
    ['tint', 'M 22 44 C 22 20 44 14 58 18 C 76 22 90 38 88 60 C 84 48 78 42 73 42 C 58 34 36 34 22 44 Z'],
    ['body', 88, 63, 6, 6], ['line', 'M 23 43 C 38 34 60 34 73 42'],
    ['shade', 'M 48 64 C 40 60 28 62 24 72 C 32 74 42 74 48 68 C 54 74 64 74 72 72 C 68 62 56 60 48 64 Z'],
    ['line', 'M 22 104 C 34 116 66 116 78 104'], ['line', 'M 50 82 L 50 88 M 50 94 L 50 100'] ] },
  elbow: { face: [50, 44, 0.95], tint: '#3F8F7B', shapes: [
    ['body', body({ sh: 17, hip: 20, top: 56 })], ['body', 50, 42, 16, 19],
    ['limb', 'M 35 72 C 22 74 10 84 6 92 C 16 98 26 100 34 104'], ['limb', 'M 65 72 C 78 74 90 84 94 92 C 84 98 74 100 66 104'],
    ['tint', 'M 38 26 L 39 6 L 61 6 L 62 26 Z'], ['tint', 50, 26, 20, 4], ['ink', 'M 38.4 19 L 61.6 19 L 62 24 L 38 24 Z'],
    ['tint', 'M 50 66 L 40 61 L 40 72 Z M 50 66 L 60 61 L 60 72 Z'] ] },
  crumb: { face: [50, 58, 1], tint: '#E58E73', shapes: [
    ['body', body({ sh: 23, hip: 36, top: 68 })], ['body', 50, 56, 20, 19],
    ['light', 'M 28 48 C 20 34 32 22 44 26 C 50 18 64 20 68 28 C 80 30 80 42 72 48 C 60 42 40 42 28 48 Z'],
    ['line', 'M 28 48 C 40 42 60 42 72 48'], ['light', 'M 32 88 L 68 88 C 72 104 74 116 73 126 L 27 126 C 26 116 28 104 32 88 Z'],
    ['line', 'M 32 88 L 68 88'], ['line', 'M 40 106 L 60 106 L 60 116 C 56 120 44 120 40 116 Z'] ] },
  bartleby: { face: [50, 52, 1.1], tint: '#7A5AA6', shapes: [
    ['body', body({ sh: 26, hip: 40, top: 62 })], ['body', 50, 50, 21, 20],
    ['tint', 'M 30 34 C 30 14 70 14 70 34 Z'], ['tint', 50, 34, 27, 4.5],
    ['light', 'M 36 72 C 44 78 56 78 64 72 L 68 98 L 50 110 L 32 98 Z'], ['line', 'M 36 72 L 32 98 L 50 110 L 68 98 L 64 72'],
    ['line', 'M 64 52 C 68 58 66 66 62 70'], ['ring', 58.5, 51, 7, 7] ] },
  viola: { face: [46, 52, 0.95], tint: '#B5532E', shapes: [
    ['body', body({ cx: 48, sh: 17, hip: 26, top: 62 })], ['body', 46, 50, 17, 18],
    ['shade', 46, 25, 11, 10], ['shade', 'M 29 48 C 28 32 38 28 46 28 C 56 28 64 34 63 48 C 58 38 52 36 46 37 C 40 36 33 40 29 48 Z'],
    ['tint', 'M 58 78 C 64 70 74 74 72 82 C 80 80 86 88 80 96 C 72 104 62 98 62 91 C 54 92 52 84 58 78 Z'],
    ['ink', 'M 56 75 L 60 72 L 74 86 L 71 89 Z'], ['line', 'M 84 66 L 58 104'], ['limb', 'M 34 82 C 36 96 48 104 58 102'] ] },
  twirl: { face: [50, 48, 0.95], tint: '#F07FA0', shapes: [
    ['body', body({ sh: 13, hip: 20, top: 58, len: 178 })], ['body', 50, 46, 16, 17],
    ['tint', 'M 38 94 C 14 96 2 110 6 120 C 14 114 18 122 26 118 C 32 126 40 120 50 124 C 60 120 68 126 74 118 C 82 122 86 114 94 120 C 98 110 86 96 62 94 Z'],
    ['shade', 'M 33 46 C 32 28 44 25 50 25 C 58 25 68 28 67 46 C 60 36 40 36 33 46 Z'], ['shade', 50, 20, 8, 7],
    ['tint', 'M 50 26 L 38 20 L 38 31 Z M 50 26 L 62 20 L 62 31 Z'],
    ['limb', 'M 38 72 C 24 62 22 40 34 24'], ['limb', 'M 62 72 C 74 76 82 84 88 82'] ] },
  prudence: { face: [50, 48, 0.95], tint: '#56704E', shapes: [
    ['body', body({ sh: 17, hip: 27, top: 60 })], ['body', 50, 46, 16, 19],
    ['tint', 'M 34 128 C 30 100 32 84 37 72 C 44 68 56 68 63 72 C 68 84 70 100 66 128 C 56 132 44 132 34 128 Z'],
    ['light', 'M 40 64 C 46 68 54 68 60 64 L 62 74 C 54 79 46 79 38 74 Z'],
    ['shade', 'M 33 46 C 30 26 42 22 50 22 C 58 22 70 26 67 46 C 64 34 58 33 50 33 C 42 33 36 34 33 46 Z'], ['shade', 50, 16, 10, 8],
    ['line', 'M 36 10 L 64 22'], ['limb', 'M 66 88 C 74 82 68 70 56 62'], ['tint', 50, 80, 2.6, 2.6] ] },
  vesper: { face: [50, 48, 1], tint: '#3C2E57', shapes: [
    ['tint', 'M 50 78 L 18 44 C 12 70 12 104 18 132 C 34 138 66 138 82 132 C 88 104 88 70 82 44 Z'],
    ['body', body({ sh: 13, hip: 20, top: 60 })], ['body', 50, 46, 16, 19],
    ['tint', 'M 34 46 C 31 26 42 22 50 22 C 58 22 69 26 66 46 C 64 36 58 32 50 40 C 42 32 36 36 34 46 Z'],
    ['tint2', 'M 50 80 L 42 74 L 42 86 Z M 50 80 L 58 74 L 58 86 Z'] ] },
  rufus: { face: [48, 84, 1], tint: '#A9713F', dog: true, shapes: [
    ['limb', 'M 74 124 C 88 120 92 108 86 100'], ['body', body({ sh: 17, hip: 27, top: 98, len: 170, tail: 10 })], ['body', 48, 82, 20, 18],
    ['tint', 'M 30 72 C 16 66 10 82 14 100 C 24 102 30 92 32 82 Z'], ['tint', 'M 66 72 C 80 66 86 82 82 100 C 72 102 66 92 64 82 Z'],
    ['body', 48, 93, 11, 8], ['ink', 48, 88, 4, 3], ['tint', 'M 34 108 C 42 114 56 114 64 108 L 63 114 C 56 119 42 119 35 114 Z'], ['flame', 49, 119, 3.4, 3.4] ] },
  tabitha: { face: [50, 84, 1], tint: '#6B6F86', cat: true, shapes: [
    ['limb', 'M 72 126 C 92 124 94 100 82 92'], ['body', body({ sh: 14, hip: 24, top: 98, len: 170, tail: 8 })],
    ['body', 'M 32 78 L 30 54 L 44 66 Z'], ['body', 'M 68 78 L 70 54 L 56 66 Z'], ['body', 50, 83, 21, 17],
    ['tint', 'M 45 67 L 47 75 L 50 68 L 53 75 L 55 67 Z'], ['line', 'M 28 88 L 14 85 M 28 92 L 15 95 M 72 88 L 86 85 M 72 92 L 85 95'] ] },
  lorne: { face: [50, 64, 0.95], tint: '#4B4A5E', shapes: [
    ['body', body({ sh: 15, hip: 24, top: 74 })], ['body', 50, 62, 16, 17],
    ['tint', 'M 22 48 C 34 40 66 40 78 48 C 66 54 34 54 22 48 Z'], ['tint', 'M 36 45 C 36 28 64 28 64 45 Z'],
    ['veil', 'M 28 49 C 24 70 26 88 32 100 L 68 100 C 74 88 76 70 72 49 C 60 54 40 54 28 49 Z'],
    ['limb', 'M 36 92 C 42 104 50 106 56 104'], ['line', 'M 56 112 C 58 100 62 90 66 84'], ['light', 'M 66 86 C 58 78 62 70 68 66 C 74 72 76 80 66 86 Z'] ] },
  tattle: { face: [50, 56, 1.05], tint: '#D24F5B', shapes: [
    ['body', body({ sh: 20, hip: 33, top: 66 })], ['body', 50, 54, 18, 18],
    ['tint', 'M 12 40 C 30 24 70 24 90 40 C 70 48 32 48 12 40 Z'], ['tint', 'M 32 34 C 34 16 66 16 68 34 Z'],
    ['light', 'M 64 28 C 70 6 90 2 96 14 C 88 12 86 18 90 22 C 82 20 76 24 72 32 Z'],
    ['limb', 'M 34 88 C 26 98 22 100 20 94'], ['tint2', 'M 20 98 L 2 78 C 10 66 28 64 36 74 Z'], ['line', 'M 20 98 L 10 71 M 20 98 L 19 67 M 20 98 L 28 69'],
    ['tint2', 40, 78, 3, 3], ['tint2', 50, 81, 3, 3], ['tint2', 60, 78, 3, 3] ] },
};
function faceShapes(g, mood) {
  const [x, y, s] = g.face; const e = 7.2 * s; const p = (dx, dy) => `${(x + dx * s).toFixed(1)} ${(y + dy * s).toFixed(1)}`;
  const out = [];
  if (mood === 'shown') out.push(['cheek', x - 11 * s, y + 5 * s, 3.6 * s, 2.4 * s], ['cheek', x + 11 * s, y + 5 * s, 3.6 * s, 2.4 * s]);
  const arc = (dx, up) => ['face', `M ${p(dx - 3, up ? 1 : -1)} Q ${p(dx, up ? -3.4 : 3)} ${p(dx + 3, up ? 1 : -1)}`];
  if (mood === 'asleep') out.push(arc(-7.2, false), arc(7.2, false));
  else if (mood === 'shown') out.push(arc(-7.2, true), arc(7.2, true));
  else if (mood === 'afraid') out.push(['ink', x - e, y, 2.6 * s, 3.2 * s], ['ink', x + e, y, 2.6 * s, 3.2 * s]);
  else out.push(['ink', x - e, y, 1.9 * s, 2.3 * s], ['ink', x + e, y, 1.9 * s, 2.3 * s]);
  if (g.dog) { out.push(['face', `M ${p(-4, 11)} Q ${p(0, mood === 'shown' ? 16 : 12)} ${p(4, 11)}`]); return out; }
  if (g.cat) { out.push(['ink', x, y + 4.5 * s, 1.8 * s, 1.3 * s]); if (mood === 'shown') out.push(['face', `M ${p(-4, 7)} Q ${p(-2, 10)} ${p(0, 7)} Q ${p(2, 10)} ${p(4, 7)}`]); return out; }
  if (mood === 'shown') out.push(['face', `M ${p(-4.5, 8)} Q ${p(0, 13)} ${p(4.5, 8)}`]);
  else if (mood === 'afraid') out.push(['ink', x, y + 9.5 * s, 2 * s, 2.6 * s]);
  else out.push(['face', `M ${p(-2.6, 9)} L ${p(2.6, 9)}`]);
  return out;
}
const SKIN = { fill: '#FBF7EC', line: '#4A2340', shade: '#D9CBD6', light: '#FFFFFF', cheek: '#F2919B', flame: '#FFD25E', w: 2.2 };
function ghostSvg(name, { mood = 'awake', skin = {}, w = 60, attrs = '' } = {}) {
  const g = GHOSTS[name], k = { ...SKIN, ...skin }; const tint = k.tintOf ? k.tintOf(g.tint) : g.tint;
  const geo = ([, a, b, rx, ry]) => typeof a === 'string' ? `path d="${a}"` : `ellipse cx="${a}" cy="${b}" rx="${rx}" ry="${ry}"`;
  const out = []; const bodies = g.shapes.filter((s) => s[0] === 'body');
  const paint = (s) => ({
    shade: `fill="${k.shade}" stroke="${k.line}" stroke-width="${k.w * 0.7}"`, light: `fill="${k.light}" stroke="${k.line}" stroke-width="${k.w * 0.7}"`,
    tint: `fill="${tint}" stroke="${k.line}" stroke-width="${k.w * 0.8}"`, tint2: `fill="${k.light}" fill-opacity=".75" stroke="${k.line}" stroke-width="${k.w * 0.7}"`,
    line: `fill="none" stroke="${k.line}" stroke-width="${k.w * 0.8}"`, face: `fill="none" stroke="${k.line}" stroke-width="${k.w}"`, ring: `fill="${k.light}" fill-opacity=".35" stroke="${k.line}" stroke-width="${k.w * 0.8}"`,
    ink: `fill="${k.line}"`, cheek: `fill="${k.cheek}" fill-opacity=".8"`, flame: `fill="${k.flame}" stroke="${k.line}" stroke-width="${k.w * 0.7}"`, veil: `fill="${tint}" fill-opacity=".28" stroke="${k.line}" stroke-width="${k.w * 0.4}"`,
  })[s];
  // The limbs and bodies share one outline: stroked first, filled after.
  let started = false;
  for (const s of g.shapes) {
    if (s[0] === 'body') { if (!started) { started = true; for (const b of bodies) out.push(`<${geo(b)} fill="${k.line}" stroke="${k.line}" stroke-width="${k.w * 2}"/>`); for (const b of bodies) out.push(`<${geo(b)} fill="${k.fill}"/>`); } continue; }
    if (s[0] === 'limb') { out.push(`<${geo(s)} fill="none" stroke="${k.line}" stroke-width="${7 + k.w * 2}"/><${geo(s)} fill="none" stroke="${k.fill}" stroke-width="7"/>`); continue; }
    out.push(`<${geo(s)} ${paint(s[0])}/>`);
  }
  const face = faceShapes(g, mood).map((s) => `<${geo(s)} ${paint(s[0])}/>`);
  // A veil hangs over the face.
  const veil = out.findIndex((x) => x.includes('.28"')); if (veil >= 0) out.splice(veil, 0, ...face); else out.push(...face);
  return `<svg viewBox="-4 -4 108 188" width="${w}" stroke-linecap="round" stroke-linejoin="round" ${attrs}>${out.join('')}</svg>`;
}
if (typeof module !== 'undefined') module.exports = { GHOSTS, faceShapes };
