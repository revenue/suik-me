// Amigurumi shape math: ball, flat circle, tube. Port of the Kotlin engine used in the Android app.
// Must stay identical to it: node --test tests/amigurumi/engine.test.mjs compares against its output.
const PI = Math.PI;
const round = Math.round; // same as Kotlin roundToInt for positive numbers

export const LIMITS = { sizeCm: 100, gauge: 100 };
export const CM_PER_INCH = 2.54;
export const lengthToCm = (v, unit) => (unit === 'cm' ? v : v * CM_PER_INCH);
export const lengthFromCm = (v, unit) => (unit === 'cm' ? v : v / CM_PER_INCH);
/** gauge typed per 10 cm or per 4 in -> per 10 cm */
export const gaugeToPer10cm = (v, unit) => (unit === 'cm' ? v : (v * 10.0) / (4 * CM_PER_INCH));
export const gaugeFromPer10cm = (v, unit) => (unit === 'cm' ? v : (v * (4 * CM_PER_INCH)) / 10.0);

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));

function spread(tokens, changes, change) {
  return seq(tokens, (i) => (Math.floor(((i + 1) * changes) / tokens) > Math.floor((i * changes) / tokens) ? change : 'sc'));
}

function staggered(unit, on) {
  if (!on) return unit;
  const lead = unit.findIndex((s) => s !== 'sc');
  if (lead <= 0) return unit;
  const shift = Math.floor((lead + 1) / 2);
  return [...unit.slice(shift), ...unit.slice(0, shift)];
}

function renderUnit(unit) {
  const parts = [];
  for (let i = 0; i < unit.length;) {
    if (unit[i] !== 'sc') { parts.push(unit[i++]); continue; }
    let n = 0;
    while (i < unit.length && unit[i] === 'sc') { n++; i++; }
    parts.push(n === 1 ? 'sc' : `${n} sc`);
  }
  return parts.join(', ');
}

function makeRound(number, prev, count, stagger, blo) {
  let core, kind;
  if (prev === 0) { kind = 'ring'; core = `${count} sc in MR`; }
  else if (prev === count) { kind = 'even'; core = `${count} sc`; }
  else {
    const up = count > prev;
    kind = up ? 'inc' : 'dec';
    const n = Math.abs(count - prev);
    const repeats = gcd(prev, n);
    const m = n / repeats;
    const unit = staggered(spread(up ? prev / repeats : prev / repeats - m, m, kind), stagger);
    core = new Set(unit).size === 1 ? `${unit[0]} x${unit.length * repeats}` : `(${renderUnit(unit)}) x${repeats}`;
  }
  return { number, kind, count, body: `${blo ? 'BLO ' : ''}${core} [${count}]` };
}

function plan(counts, bloAt = 0) {
  let changes = 0;
  return counts.map((count, i) => {
    const prev = i === 0 ? 0 : counts[i - 1];
    let stagger = false;
    if (prev !== 0 && prev !== count) { stagger = changes > 0 && changes % 2 === 0; changes++; }
    return makeRound(i + 1, prev, count, stagger, i + 1 === bloAt);
  });
}

export function maxStitches(diameterCm, st10) {
  return Math.max(6, round((PI * diameterCm * (st10 / 10.0)) / 6.0) * 6);
}

/** shape: 'ball' | 'circle' | 'tube'. Sizes in cm, gauge per 10 cm. */
export function makePattern(shape, { diameter, height }, { stitches, rows }) {
  const used = shape === 'tube' ? [diameter, height, stitches, rows] : [diameter, stitches, rows];
  if (used.some((v) => !(v > 0) || !Number.isFinite(v))) throw new RangeError('sizes and gauge must be positive');
  const rowsPerCm = rows / 10.0;
  if (shape === 'circle') {
    const n = Math.max(1, round((diameter / 2.0) * rowsPerCm));
    return { shape, rounds: plan(seq(n, (i) => 6 * (i + 1))) };
  }
  const k = maxStitches(diameter, stitches) / 6;
  const up = seq(k, (i) => 6 * (i + 1));
  if (shape === 'tube') {
    const wall = Math.max(1, round(height * rowsPerCm));
    return { shape, rounds: plan([...up, ...seq(wall, () => 6 * k)], k + 1) };
  }
  if (shape !== 'ball') throw new RangeError(`unknown shape: ${shape}`);
  const total = round(((PI * diameter) / 2.0) * rowsPerCm);
  const even = Math.max(1, total - (2 * k - 1));
  return { shape, rounds: plan([...up, ...seq(even, () => 6 * k), ...up.slice(0, -1).reverse()]) };
}

/** Pattern rows, with identical plain rounds merged: [{ label: 'Rnd 7-13', body: '36 sc [36]' }] */
export function patternRows({ rounds }) {
  const out = [];
  for (let i = 0; i < rounds.length;) {
    let j = i;
    if (rounds[i].kind === 'even') while (j + 1 < rounds.length && rounds[j + 1].body === rounds[i].body) j++;
    out.push({ label: i === j ? `Rnd ${i + 1}` : `Rnd ${i + 1}-${j + 1}`, body: rounds[i].body });
    i = j + 1;
  }
  return out;
}
export const patternLines = (p) => patternRows(p).map((r) => `${r.label}: ${r.body}`);
