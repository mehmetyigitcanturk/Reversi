/* Motoru index.html içinden alıp sınar. Çalıştırma: node test/engine.test.js */
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const cut = (from, to) => { const a = html.indexOf(from), b = html.indexOf(to, a); assert(a >= 0 && b > a, from); return html.slice(a, b); };
const { R, LESSONS } = new Function(cut('/* ---- hızlı çekirdek', '/* Oynatarak öğreten dersler') + cut('const LESSONS', 'const STR') + 'return { R, LESSONS };')();

let seed = 5; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
/* bütün olasılıkları deneyen başvuru: yalnız tahtadaki taşlar sayılır */
function brute(b, p, passed) {
  const ms = R.moves(b, p);
  if (!ms.length) { if (passed) { const c = R.count(b); return p === 1 ? c.d - c.l : c.l - c.d; } return -brute(b, 3 - p, true); }
  let best = -99; for (const m of ms) best = Math.max(best, -brute(R.apply(b, m, p), 3 - p, false));
  return best;
}
let checked = 0;
for (let g = 0; g < 200; g++) {
  let b = R.start(), p = 1;
  while (!R.isOver(b)) {
    const ms = R.moves(b, p);
    if (!ms.length) { p = 3 - p; continue; }
    if (R.count(b).empty === 7) {
      const an = R.analyze(b, p); assert(an.exact);
      for (const x of an.list) { assert.strictEqual(x.score, 0 - brute(R.apply(b, x.m, p), 3 - p, false)); checked++; }
      break;
    }
    b = R.apply(b, ms[rnd() * ms.length | 0], p); p = 3 - p;
  }
}
console.log(`tam hesap: ${checked} hamle başvuruyla aynı`);

for (const l of LESSONS) {
  const b = R.parse(l.rows);
  for (const sq of l.accept) assert(R.can(b, R.idx(sq), 1), `${l.id}: ${sq} kurallı değil`);
}
console.log(`dersler: ${LESSONS.length} derste kabul edilen hamleler kurallı`);
