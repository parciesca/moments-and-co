const fs = require('fs'), vm = require('vm');
globalThis.window = globalThis;
globalThis.localStorage = {getItem(){return null}, setItem(){}};
const CH_FILES = require('fs').readdirSync(require('path').join(__dirname, '..', 'js')).filter(f => /^chapter\d+\.js$/.test(f) && f !== 'chapter1.js').sort((a, b) => parseInt(a.slice(7)) - parseInt(b.slice(7))).map(f => f.slice(0, -3));
for (const f of ['cards','chapter1','chapters23',...CH_FILES,'rules']) vm.runInThisContext(fs.readFileSync(require('path').join(__dirname, '..', 'js', f + '.js'),'utf8'), {filename:f});
const R = MC.rules, out = {}, seen = new Set();
let wishes = 0, seekers = 0, tipsPossible = 0;
for (let ch = 1; ch <= R.ERAS.length; ch++) {
  out[ch] = [];
  for (let g = 0; g < 30; g++) {
    R.S = R.newGame(); R.jumpTo(ch); R.S.modal = null; R.startPrep();
    R.S.alloc.X = Math.min(1, R.S.drawOrder.X.length);
    while (R.allocSum() > R.S.slots) { const d = Object.keys(R.S.alloc).filter(k=>k!=='X').sort((a,b)=>R.S.alloc[b]-R.S.alloc[a])[0]; R.S.alloc[d]--; }
    R.openShop();
    for (let guard = 0; guard < 30 && R.S.phase === 'shop'; guard++) {
      const c = R.S.shop.cur;
      if (c.type === 'seeker') {
        seekers++; if (c.hint >= 0) { wishes++; const req = R.buildReq(c.spec);
          if (R.avail().some(w => req.test(R.FX[w.id]) && (MC.HINTS[c.hint].deck ? R.FX[w.id].deck === MC.HINTS[c.hint].deck : R.FX[w.id].tags.includes(MC.HINTS[c.hint].tag)))) tipsPossible++; }
        const t = (R.S.shop.ci / R.S.shop.queue.length).toFixed(2);
        const line = `[${t}] ${c.name}, ${c.from}: ${c.line}`;
        if (!seen.has(c.line)) { seen.add(c.line); out[ch].push(line); }
      }
      if (!c.done) R.act(c.type === 'browser' ? 'ring' : 'decline');
      R.act('next');
    }
  }
}
for (let ch = +(process.argv[2] || 1); ch <= R.ERAS.length; ch++) { console.log(`\n=== Chapter ${ch} (${out[ch].length} distinct) ===`); out[ch].slice(0, 22).forEach(l => console.log(l)); }
console.log(`\nseekers ${seekers}, with a wish ${wishes} (${(100*wishes/seekers).toFixed(0)}%), wish payable with today's wares ${tipsPossible} (${(100*tipsPossible/Math.max(1,wishes)).toFixed(0)}% of wishes)`);
