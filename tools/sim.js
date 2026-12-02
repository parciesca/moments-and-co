const fs = require('fs'), vm = require('vm');
globalThis.window = globalThis;
globalThis.localStorage = {getItem(){return null}, setItem(){}};
const CH_FILES = require('fs').readdirSync(require('path').join(__dirname, '..', 'js')).filter(f => /^chapter\d+\.js$/.test(f) && f !== 'chapter1.js').sort((a, b) => parseInt(a.slice(7)) - parseInt(b.slice(7))).map(f => f.slice(0, -3));
for (const f of ['cards','chapter1','chapters23',...CH_FILES,'rules']) vm.runInThisContext(fs.readFileSync(require('path').join(__dirname, '..', 'js', f + '.js'),'utf8'), {filename:f});
const R = MC.rules;
const st = {}; const add = (ch, k, v) => { st[ch] = st[ch] || {}; (st[ch][k] = st[ch][k] || []).push(v); };
let errors = 0;
for (let g = 0; g < 200; g++) {
  R.S = R.newGame(); R.startPrep(); let chDays = 0;
  for (let day = 1; day <= 120 && R.S.chapter <= R.ERAS.length; day++) {
    const S = R.S, ch = S.chapter; chDays++;
    // a player who knows their keepsakes: the Quill and the Wax Seal help with the owl, so they stay on the counter
    if (R.choosing()) { const want = ['quill', 'seal', 'spyglass', 'lamp'].filter(p => S.perks.includes(p)); S.equipped = [...want, ...S.equipped.filter(p => !want.includes(p))].slice(0, R.perkSlots()); }
    // smart-ish: put 1 slot on the window display when the street pool allows
    S.alloc.X = Math.min(S.day === S.chapterStart ? 3 : 1, S.drawOrder.X.length);
    while (R.allocSum() > S.slots) { const d = Object.keys(S.alloc).filter(k=>k!=='X').sort((a,b)=>S.alloc[b]-S.alloc[a])[0]; S.alloc[d]--; }
    while (R.allocSum() < S.slots) { const d = R.unlocked().map(x=>x.id).find(k => (S.alloc[k]||0) < S.owned[k].length && (S.alloc[k]||0) < 3); if (!d) break; S.alloc[d] = (S.alloc[d]||0)+1; }
    // the Quill: put one of the Archivist's period on the stall
    if (R.has && R.has('quill') && !S.arch.done) { const f = R.ownedAll().map(id => R.FX[id]).find(f => R.goalTest(f) && !S.arch.given.includes(f.id)); if (f) S.quill = f.id; }
    R.openShop(); let asked = 0, ans = 0;
    // the Wax Seal: keep an echo for the owl back from browsers
    if (R.has('seal') && !S.arch.done) { const w = R.avail().find(x => R.goalTest(R.FX[x.id]) && !S.arch.given.includes(x.id)); if (w) R.act('seal', w.i); }
    for (let guard = 0; guard < 60 && S.phase === 'shop'; guard++) {
      const c = S.shop.cur;
      try {
        if (!c.done) {
          if (c.type === 'browser') R.act('ring');
          else if (c.type === 'trader') R.act('decline');
          else if (c.type === 'back') R.act('hearback');
          else { asked++; const req = R.buildReq(c.spec), w = R.avail().find(x => req.test(R.FX[x.id]));
            if (w) { R.act('sel', w.i); const o = R.act('offer'); if (o.kind === 'sold') ans++; else errors++; } else R.act('decline'); }
        }
      } catch (e) { errors++; console.log(e.stack); break; }
      R.act('next');
    }
    add(ch, 'answer', asked ? ans / asked : 1); add(ch, 'hours', S.shop.earned);
    R.genMarket();
    // a real player grows the stall when they can (it tops out at 8)
    const sp = R.SLOT_PRICES[S.slotsBought]; if (sp !== undefined && S.hours >= sp + 10) R.buy('slot');
    for (const id of S.market.singles) R.buy('single', id);
    if (S.chapter >= 4 && S.hours > 30) R.buy('era', S.chapter);
    if (S.arch.done) { add(ch, 'days', chDays); add(ch, 'regsDone', Object.values(S.regs).reduce((a,b)=>a+b,0) + '/' + Object.keys(S.regs).length*2); chDays = 0; }
    S.day++;
    if (S.arch.done && R.ERAS[S.chapter]) R.advanceChapter();
    else if (S.arch.done) break;
    R.startPrep();
  }
}
const avg = a => a.length ? (a.reduce((x,y)=>x+y,0)/a.length) : NaN;
for (const ch of Object.keys(st)) {
  const s = st[ch];
  const regs = {}; (s.regsDone||[]).forEach(x => regs[x] = (regs[x]||0)+1);
  console.log(`ch${ch}: answerable ${(avg(s.answer)*100).toFixed(0)}%  hours/day ${avg(s.hours).toFixed(1)}  days to memory ${avg(s.days||[]).toFixed(1)} (n=${(s.days||[]).length})  regular steps done at memory: ${JSON.stringify(regs)}`);
}
console.log('errors', errors);
