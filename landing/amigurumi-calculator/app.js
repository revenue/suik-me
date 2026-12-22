import { LIMITS, makePattern, patternRows, lengthToCm, lengthFromCm, gaugeToPer10cm, gaugeFromPer10cm } from './engine.js';

const $ = (id) => document.getElementById(id);
const form = $('form');
const NAME = { ball: 'Ball', circle: 'Flat circle', tube: 'Tube' };
const NOTES = {
  ball: ['Stuff firmly before the last rounds.', 'Fasten off, weave the tail through the remaining 6 stitches and pull closed.'],
  circle: ['Fasten off and weave in the end.'],
  tube: ['The top is open. To close it, sew on a flat circle with the same number of stitches in its last round.'],
};
const COLOR = { ring: 'var(--inc)', inc: 'var(--inc)', even: 'var(--even)', dec: 'var(--dec)' };
const fmt = (v, d = 2) => String(+v.toFixed(d));
const track = (name, extra) => { if (window.gtag) window.gtag('event', name, { shape: form.shape.value, unit: form.unit.value, ...extra }); };

let unit = form.unit.value;
let copyText = '';

const read = (id) => { const t = $(id).value.trim().replace(',', '.'); return /^\d*\.?\d+$|^\d+\.$/.test(t) ? Number(t) : NaN; };

function showUnits() {
  document.querySelectorAll('[data-u]').forEach((e) => { e.textContent = unit; });
  document.querySelectorAll('[data-g]').forEach((e) => { e.textContent = unit === 'cm' ? '10 cm' : '4 in'; });
}

function switchUnit(next) {
  const conv = (id, to, from) => { const v = read(id); if (v > 0) $(id).value = fmt(from(to(v, unit), next)); };
  conv('diameter', lengthToCm, lengthFromCm);
  conv('height', lengthToCm, lengthFromCm);
  conv('stitches', gaugeToPer10cm, gaugeFromPer10cm);
  conv('rows', gaugeToPer10cm, gaugeFromPer10cm);
  unit = next;
  showUnits();
}

/** Things the shared 6-per-round formula cannot fix; say so instead of hiding it. */
function warnings(shape, g, rounds) {
  const out = [];
  const max = Math.max(...rounds.map((r) => r.count));
  if (shape !== 'circle' && max < 12) out.push('This is too small for your gauge to shape properly. Try a larger size or a finer yarn and hook.');
  if (shape === 'ball' && max >= 12) {
    const wanted = Math.round((Math.PI * lengthToCm(read('diameter'), unit) / 2) * (g.rows / 10));
    if (rounds.length > wanted) out.push(`With rounds this tall, the ball needs ${rounds.length} rounds to increase and decrease, but the size calls for ${wanted}. It will come out taller than it is wide.`);
  }
  if (shape !== 'ball' && rounds.length > 3) {
    const flat = (2 * Math.PI * g.stitches) / g.rows; // increases per round that would lie flat at this gauge
    const part = shape === 'tube' ? 'base' : 'circle';
    if (flat > 7.3) out.push(`At this gauge the ${part} may cup, because 6 increases per round are fewer than it needs to lie flat.`);
    if (flat < 5.2) out.push(`At this gauge the ${part} may ruffle, because 6 increases per round are more than it needs to lie flat.`);
  }
  return out;
}

function draw(shape, rounds) {
  const max = Math.max(...rounds.map((r) => r.count));
  if (shape === 'circle') {
    const step = 48 / rounds.length;
    return rounds.map((r, i) => `<circle cx="50" cy="50" r="${((i + 1) * step).toFixed(2)}" fill="${i % 2 ? 'var(--even)' : 'var(--inc)'}"/>`).reverse().join('');
  }
  const h = 96 / rounds.length;
  return rounds.map((r, i) => {
    const w = (96 * r.count) / max;
    return `<rect x="${(50 - w / 2).toFixed(2)}" y="${(98 - (i + 1) * h).toFixed(2)}" width="${w.toFixed(2)}" height="${(h * 0.84).toFixed(2)}" rx="${Math.min(1.5, h / 3).toFixed(2)}" fill="${COLOR[r.kind]}"/>`;
  }).join('');
}

function fail(message, ids) {
  $('err').textContent = message;
  $('err').hidden = false;
  $('sheet').hidden = true;
  ids.forEach((id) => $(id).setAttribute('aria-invalid', 'true'));
}

function render() {
  const shape = form.shape.value;
  const ids = shape === 'tube' ? ['diameter', 'height', 'stitches', 'rows'] : ['diameter', 'stitches', 'rows'];
  $('heightBox').hidden = shape !== 'tube';
  $('said').textContent = '';
  ['diameter', 'height', 'stitches', 'rows'].forEach((id) => $(id).removeAttribute('aria-invalid'));
  const bad = ids.filter((id) => !(read(id) > 0));
  if (bad.length) return fail('Enter a number above 0 in every box.', bad);
  const size = { diameter: lengthToCm(read('diameter'), unit), height: lengthToCm(read('height'), unit) };
  const g = { stitches: gaugeToPer10cm(read('stitches'), unit), rows: gaugeToPer10cm(read('rows'), unit) };
  const big = ids.filter((id) => (id in size ? size[id] > LIMITS.sizeCm : g[id] > LIMITS.gauge));
  if (big.length) return fail(unit === 'cm' ? 'Use sizes up to 100 cm and a gauge up to 100 per 10 cm.' : 'Use sizes up to 39.37 in and a gauge up to 101.6 per 4 in.', big);
  $('err').hidden = true;
  $('sheet').hidden = false;

  const pattern = makePattern(shape, size, g);
  const { rounds } = pattern;
  const rows = patternRows(pattern);
  const max = Math.max(...rounds.map((r) => r.count));
  const per = unit === 'cm' ? '10 cm' : '4 in';
  const title = `${NAME[shape]}, ${fmt(read('diameter'))} ${unit} across${shape === 'tube' ? `, ${fmt(read('height'))} ${unit} high` : ''}`;
  const gauge = `Gauge: ${fmt(read('stitches'))} stitches and ${fmt(read('rows'))} rounds per ${per}`;
  // width that the whole number of stitches (or rounds, for a circle) really gives at this gauge
  const real = shape === 'circle' ? (2 * rounds.length) / (g.rows / 10) : max / (Math.PI * (g.stitches / 10));
  const width = `After rounding: about ${fmt(lengthFromCm(real, unit), 1)} ${unit} across`;
  $('title').textContent = title;
  $('sub').textContent = `${gauge}. ${width}.`;
  $('fMax').textContent = `${max} sts`;
  $('fRounds').textContent = rounds.length;
  $('fTotal').textContent = rounds.reduce((a, r) => a + r.count, 0).toLocaleString('en-US');
  const warn = warnings(shape, g, rounds);
  $('warn').textContent = warn.join(' ');
  $('warn').hidden = !warn.length;
  $('rounds').innerHTML = rows.map((r) => `<li><b>${r.label}</b> <span>${r.body}</span></li>`).join('');
  $('notes').innerHTML = NOTES[shape].map((n) => `<li>${n}</li>`).join('');
  $('blo').hidden = shape !== 'tube';
  $('pic').innerHTML = draw(shape, rounds);
  copyText = [title, gauge, width, ...warn, '', ...rows.map((r) => `${r.label}: ${r.body}`), '', ...NOTES[shape], '', 'https://suik.me/amigurumi-calculator/'].join('\n');
}

let counted = '';
function count() { // one event per shape and visit, sent only after the visitor changes something
  const key = form.shape.value;
  if ($('sheet').hidden || counted.includes(key)) return;
  counted += `${key} `;
  track('amigurumi_make');
}
let timer;
form.addEventListener('input', (e) => {
  if (e.target.name === 'unit') switchUnit(e.target.value);
  render();
  clearTimeout(timer);
  timer = setTimeout(count, 1200);
});
form.addEventListener('submit', (e) => { e.preventDefault(); document.activeElement.blur(); if (!$('sheet').hidden) $('sheet').scrollIntoView(); });

$('copy').addEventListener('click', async () => {
  let ok = false;
  try { await navigator.clipboard.writeText(copyText); ok = true; } catch {
    const t = Object.assign(document.createElement('textarea'), { value: copyText });
    document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove();
  }
  $('said').textContent = ok ? 'Copied' : 'Copying was blocked. Select the text instead.';
  if (ok) track('amigurumi_copy');
});
$('print').addEventListener('click', () => { track('amigurumi_print'); window.print(); });

showUnits();
render();
