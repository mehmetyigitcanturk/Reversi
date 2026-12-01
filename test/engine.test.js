// Motor testi: node test/engine.test.js
// index.html içindeki motor kısmını ("const STR = {" satırına kadar) çıkarıp çalıştırır.
const fs = require('fs'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const a = html.indexOf('<script>') + 8, e = html.indexOf('const STR = {');
assert(a > 8 && e > a, 'motor bölümü bulunamadı');
const { R } = new Function(html.slice(a, e) + '; return { R };')();

// Bilinen Othello perft sayıları (pas yok sayılmadan, ilk 6 derinlik)
const EXPECT = [4, 12, 56, 244, 1396, 8200];
function perft(b, p, d) {
  if (d === 0) return 1;
  const ms = R.moves(b, p);
  if (!ms.length) return perft(b, 3 - p, d - 1) * 0 + (R.moves(b, 3 - p).length ? perft(b, 3 - p, d) : 1);
  let n = 0; for (const m of ms) n += perft(R.apply(b, m, p), 3 - p, d - 1); return n;
}
EXPECT.forEach((n, i) => assert.strictEqual(perft(R.start(), 1, i + 1), n, 'perft ' + (i + 1)));
console.log('perft 1-6 tamam');

// Koç ilk konumda dört yasal hamle görmeli
const an = R.analyze(R.start(), 1);
assert.strictEqual(an.list.length, 4);
console.log('koç analizi tamam');
