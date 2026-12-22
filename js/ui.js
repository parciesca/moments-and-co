/* Screens, cards and buttons. Renders from the game state and tells the stage what happened. */
(function () {
const MC = window.MC, R = MC.rules, Scene = MC.Scene, {DECKS, HINTS, MERCHANT} = MC, DK = R.DK, FX = R.FX;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = id => document.getElementById(id);
/* Curly quotes and apostrophes for everything on screen. Works on the finished HTML, touching only the words
   between tags; save codes (in a textarea) are left alone. */
const curl = t => t.replace(/&#39;/g, "'").replace(/&quot;/g, '"')
  .replace(/^'(?=(s|t|d|m|re|ll|ve)\b)/, '’').replace(/^"(?=[\s.,!?;:)]|$)/, '”')
  .replace(/(^|[\s(\[“‘—–])"/g, '$1“').replace(/"/g, '”').replace(/(^|[\s(\[“—–])'/g, '$1‘').replace(/'/g, '’');
const smart = html => html.split(/(<textarea[\s\S]*?<\/textarea>)/).map((part, i) => i % 2 ? part : part.replace(/(^|>)([^<]+)/g, (m, a, t) => a + curl(t))).join('');
const Pics = MC.Pics, pic = (f, cls = '') => `<span class="picw ${cls}">${Pics.svg(f)}</span>`;
const pennant = '<svg class="pen" viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0H10L5 12Z"/></svg>';
const glass = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1h8M3 13h8M4 1c0 4 6 4 6 6s-6 2-6 6M10 1c0 4-6 4-6 6s6 2 6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
let moodKey = [null, 0, false];
let S, talkKey = null, holdMemory = false, confirmReset = false, confirmJump = null;
/* Test tools (jump to any chapter) are hidden from players. Tap the menu's title five times to show
   or hide them on this device, or open the game with ?test in its address. */
/* A shelf's colour, darkened only as far as needed for text to reach 4.5:1 contrast on the paper colour. */
const inkCache = {};
function ink(hex) {
  if (inkCache[hex]) return inkCache[hex];
  const lum = c => { const v = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255).map(x => x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
  const paper = lum('#fff8ec'), ok = c => (paper + 0.05) / (lum(c) + 0.05) >= 4.6;
  let rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)), out = hex;
  for (let k = 0; k < 40 && !ok(out); k++) { rgb = rgb.map(x => Math.round(x * 0.94)); out = '#' + rgb.map(x => x.toString(16).padStart(2, '0')).join(''); }
  return (inkCache[hex] = out);
}
/* Larger text: text grows by 15%, the layout and the shop picture stay put. Remembered on the device. */
const TEXT_KEY = 'moments-and-co-text';
let bigText = false;
try { bigText = localStorage.getItem(TEXT_KEY) === 'larger'; } catch (e) {}
function setBigText(on) { bigText = on; document.documentElement.classList.toggle('bigtext', on); try { on ? localStorage.setItem(TEXT_KEY, 'larger') : localStorage.removeItem(TEXT_KEY); } catch (e) {} }
document.documentElement.classList.toggle('bigtext', bigText);
const TEST_KEY = 'moments-and-co-testmode';
let testMode = false, titleTaps = 0, titleTapAt = 0;
try { if (/[?&]test\b/.test(location.search)) localStorage.setItem(TEST_KEY, '1'); testMode = localStorage.getItem(TEST_KEY) === '1'; } catch (e) {}
function setTestMode(on) { testMode = on; try { on ? localStorage.setItem(TEST_KEY, '1') : localStorage.removeItem(TEST_KEY); } catch (e) {} }
let codeText = '', codeMsg = '', codeDraft = '', codeCheck = null, collOpen = null, archAsk = null, lastModal = null, albumCh = 1, famRid = null;
const canShare = typeof navigator.share === 'function';

/* The view follows the story on small screens: the stage when something happens,
   the request and the wares when it's time to choose. Any scroll by the player stops it. */
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
let glideId = 0, userAt = 0, revealTimer = null;
function glide(y) {
  const max = document.documentElement.scrollHeight - innerHeight;
  y = Math.max(0, Math.min(Math.round(y), max));
  const from = scrollY, dist = y - from, id = ++glideId;
  if (Math.abs(dist) < 4) return;
  if (RM) { scrollTo(0, y); return; }
  const ms = Math.min(950, 420 + Math.abs(dist) * 1.4), t0 = performance.now();
  const ease = t => t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
  (function step(now) {
    if (id !== glideId) return;
    const t = Math.min(1, (now - t0) / ms);
    scrollTo(0, from + dist * ease(t));
    if (t < 1) requestAnimationFrame(step);
  })(t0);
}
function playerScrolled() { glideId++; userAt = performance.now(); }
/* Where an element sits on the page, ignoring the little pops and lifts of animation. */
function box(el) { let t = 0, e = el; while (e) { t += e.offsetTop; e = e.offsetParent; } return [t, t + el.offsetHeight]; }
const viewBottom = () => $('bar').getBoundingClientRect().top;
/* The least scrolling that shows `last` in full, without hiding the top of `first`. */
function frame(first, last, {up = true, down = true} = {}) {
  if (!first || !last) return;
  let y = Math.min(box(last)[1] - viewBottom() + 10, box(first)[0] - 8);
  y = Math.max(0, y);
  if ((y < scrollY && !up) || (y > scrollY && !down)) return;
  glide(y);
}
function showWhole(el) {
  if (!el) return;
  const [t, b] = box(el);
  if (t < scrollY + 8) glide(t - 8); else if (b > scrollY + viewBottom() - 10) glide(b - viewBottom() + 10);
}
/* A new customer: let them walk in, then bring their request and the wares into view as they speak. */
function revealRequest(c) {
  clearTimeout(revealTimer);
  const asked = performance.now();
  setTimeout(() => MC.Sound.cue('talk'), c.type === 'archivist' ? 1450 : 1100);
  revealTimer = setTimeout(() => {
    const S = R.S;
    if (userAt > asked || S.modal || S.phase !== 'shop' || !S.shop || S.shop.cur.key !== c.key || S.shop.cur.done) return;
    const cards = document.querySelectorAll('.stall .card');
    const last = c.type === 'browser' && c.bought != null ? cards[c.bought] : cards[cards.length - 1], talk = document.querySelector('.talk');
    frame(talk, c.type === 'back' ? talk : last);
  }, c.type === 'archivist' ? 1500 : 1150);
}

/* A year for display: BCE years get a small "BCE" so they fit on a card. */
const yrHTML = y => y < 0 ? `${-y}<small class="bce"> BCE</small>` : `${y}`;
function card(id, o = {}) {
  const f = FX[id], d = DK[f.deck], b = R.shine(id);
  const street = o.street && R.fitsStreet(f), cls = `card${o.sel ? ' sel' : ''}${o.sold ? ' sold' : ''}${o.lit ? ' lit' : ''}${o.cls ? ' ' + o.cls : ''}`;
  const fit = street ? `<i class="fit" style="--ev:${S.event.color}" title="Fits today's street">${pennant}</i>` : '';
  const tags = f.tags.length ? `<span class="tg">${f.tags.map(esc).join(' · ')}</span>` : '';
  const inner = `<span class="yr${f.year <= -1000 ? ' long' : f.year <= -100 ? ' mid' : ''}">${yrHTML(f.year)}</span>${pic(f)}${o.landmark ? '<span class="landmark">Landmark</span>' : ''}<span class="nm">${esc(f.name)}</span>${tags}<span class="meta">${esc(d.short)} · ${esc(f.region)}</span>${fit}
    ${o.sold ? '<span class="stamp">Sold</span>' : b ? `<span class="bright" title="This echo has grown brighter">+${b}</span>` : ''}${o.sealed ? '<span class="wax" title="Under the Wax Seal"></span>' : ''}`;
  if (o.action) return `<button type="button" class="${cls}" style="--dc:${d.color}" data-a="${o.action}" data-v="${esc(o.arg)}" aria-pressed="${!!o.sel}" aria-label="${esc(`${f.name}, ${R.yr(f.year)}, ${f.region}, ${d.short}${o.sold ? ', sold' : ''}`)}">${inner}</button>`;
  return `<div class="${cls}" style="--dc:${d.color}${o.delay != null ? `;animation-delay:${o.delay}s` : ''}">${inner}</div>`;
}
/* The hours count up (or down) to their new total instead of jumping. */
let shownHours = null, hoursRun = 0;
function countHours() {
  const to = S.hours, id = ++hoursRun, el = () => $('hrs');
  if (shownHours === null || RM || shownHours === to) { shownHours = to; if (el()) el().textContent = to; return; }
  const from = shownHours, up = to > from, t0 = performance.now() + (S.phase === 'shop' && up ? 650 : 60), ms = Math.min(900, 320 + Math.abs(to - from) * 22);
  if (el()) el().textContent = from;
  (function step(now) {
    if (id !== hoursRun) return;
    const u = Math.max(0, Math.min(1, (now - t0) / ms)); shownHours = Math.round(from + (to - from) * (1 - (1 - u) ** 2));
    const e = el(); if (e) { e.textContent = shownHours; if (u > 0 && u < 1) e.closest('.pill').classList.add(up ? 'gain' : 'spend'); }
    if (u < 1) requestAnimationFrame(step); else if (e) setTimeout(() => { const q = el(); if (q && id === hoursRun) q.closest('.pill').classList.remove('gain', 'spend'); }, 260);
  })(performance.now());
}
let dotsOn = null;
function renderTop() {
  const g = R.ERA().goal, dots = Array.from({length:g.n}, (_, i) => `<i class="${i < S.arch.given.length ? 'on' : ''}${dotsOn !== null && i >= dotsOn && i < S.arch.given.length ? ' new' : ''}"></i>`).join('');
  dotsOn = S.arch.given.length;
  const endless = R.endlessOn();
  $('top').innerHTML = `<div class="brand"><span class="title">Moments &amp; Co.</span><span class="sub">${endless ? 'Every era' : `Chapter ${S.chapter}`} · Day ${S.day}</span></div>
   <div class="stats"><span class="pill" title="Hours">${glass}<b id="hrs">${shownHours === null ? S.hours : shownHours}</b></span>
   ${endless ? '' : `<span class="pill" title="Memory: echoes from ${esc(R.goalLabel())} given to the Archivist"><span class="dots">${dots}</span></span>`}
   <button type="button" class="pill btnpill" data-a="menu" aria-label="Menu">Menu</button></div>`;
  countHours();
}
function renderPrep() {
  const ev = S.event, xn = S.alloc.X || 0, xpool = S.drawOrder.X.length, peek = R.has('peek') && !S.peekUsed;
  const row = (k, name, sub, n, max, color) => `<div class="deckrow" style="--dc:${color}">${k === 'X' ? `<span class="picw shelf">${pennant}</span>` : `<span class="picw shelf">${Pics.svg(Pics.shelf(k))}</span>`}
     <div><div class="dn">${esc(name)}</div><div class="dc">${sub}${peek && max ? ` · <button type="button" class="linkbtn" data-a="peek" data-v="${k}">Peek</button>` : ''}</div></div>
     <div class="stepper"><button type="button" class="round" data-a="dec" data-v="${k}" ${n ? '' : 'disabled'} aria-label="One fewer from ${esc(name)}">−</button><b aria-live="polite">${n}</b><button type="button" class="round" data-a="inc" data-v="${k}" ${R.allocSum() < S.slots && n < max ? '' : 'disabled'} aria-label="One more from ${esc(name)}">+</button></div></div>`;
  const rows = row('X', 'Window display', `Only wares that fit today's street · ${xpool} fit`, xn, xpool, ev.color) +
    R.unlocked().map(d => row(d.id, d.name, `${S.owned[d.id].length} on the shelf · ${S.owned[d.id].filter(id => R.fitsStreet(FX[id])).length} fit today`, S.alloc[d.id] || 0, S.owned[d.id].length, d.color)).join('');
  const slots = []; for (let i = 0; i < xn; i++) slots.push(`<span class="f" style="--dc:${ev.color}"></span>`);
  R.unlocked().forEach(d => { for (let i = 0; i < (S.alloc[d.id] || 0); i++) slots.push(`<span class="f" style="--dc:${d.color}"></span>`); });
  while (slots.length < S.slots) slots.push('<span></span>');
  const expect = R.upcomingRegulars().map(rid => { const Rg = R.REGS()[rid]; return `<li><b>${esc(Rg.name)}</b> hopes for ${esc(R.buildReq(Rg.steps[S.regs[rid]].spec).text)}.</li>`; });
  if (!S.arch.done) expect.push(`<li><b>The Archivist</b> wants an echo from ${esc(R.goalLabel())} (${S.arch.given.length} of ${R.ERA().goal.n}).</li>`);
  const peeked = S.peek ? `<div class="peekcard">${card(S.peek.id)}<p class="dc">Next out of ${S.peek.deck === 'X' ? 'the window display' : `the ${esc(DK[S.peek.deck].short)} shelf`}.</p></div>` : '';
  const next = R.ERAS[S.chapter], g = R.ERA().goal;
  const onward = S.arch.done && next ? `<div class="onward"><b>Your window is ready to open onto ${esc(next.label)}.</b><p>Stay as long as you like: your regulars still have stories to finish here.</p><button type="button" class="btn pri" data-a="onward">Open the window</button></div>` : '';
  const tip = !S.arch.done && JSON.stringify(ev.spec) === JSON.stringify(R.goalSpec()) && xpool ? `<p class="tip">Today's street fits the Archivist's echoes from ${esc(R.goalLabel())}. Fill the window display to put more of them on your stall.</p>` : '';
  const nudge = !S.arch.done && S.perks.includes('quill') && !R.has('quill') && S.chapter >= 5 ? `<p class="tip">The Quill on your counter would let you put one of the Archivist's echoes from ${esc(R.goalLabel())} on the stall yourself.</p>` : '';
  const quill = R.has('quill') ? `<div class="perkline"><b>The Quill.</b> ${S.quill ? `${card(S.quill)}<button type="button" class="linkbtn" data-a="quillpick">Choose another</button>` : `Choose one fragment to put on your stall today. <button type="button" class="linkbtn" data-a="quillpick">Choose</button>`}</div>` : '';
  const ledger = S.finale === 'seen' && !S.ending ? `<div class="onward"><b>The ledger is still open.</b><p>Buy your history back for ${S.historyPrice} hours, or keep the shop open for whoever comes next.</p><button type="button" class="btn pri" data-a="choice">Open the ledger</button></div>` : '';
  const through = R.endlessOn() ? `<p class="also">Through the window today: ${esc(R.ERA().label)}.</p>` : '';
  return `<section class="sheet">${onward}${ledger}<h2>Good morning</h2>${counter()}${spyglass()}
   <div class="street" style="--ev:${ev.color}"><b>On the street: ${esc(ev.name)}</b>${through}<p>${esc(ev.desc)} Wares that fit fly this flag ${pennant} and earn 2 extra hours.</p>${expect.length ? `<p class="also">Expected today</p><ul>${expect.join('')}</ul>` : ''}</div>
   ${tip}${nudge}<h3>Fill your stall</h3><p class="lead">Choose how many of your ${S.slots} slots come from each shelf. You'll see what you drew when you open.</p>${quill}
   <div class="panel">${rows}<div class="slots" aria-label="${R.allocSum()} of ${S.slots} slots set">${slots.join('')}<em>${R.allocSum()} of ${S.slots}</em></div></div>${peeked}</section>`;
}
function renderShop() {
  const sh = S.shop, c = sh.cur, needs = !c.done && c.type !== 'browser' && c.type !== 'back';
  const badge = c.type === 'regular' ? `<span class="badge">${esc(R.REGS()[c.rid].role.replace(/^The /, ''))} · ${S.regs[c.rid]}/${R.REGS()[c.rid].steps.length}</span>`
    : c.type === 'trader' ? `<span class="badge">${MERCHANT.role}</span>` : c.type === 'back' ? '<span class="badge">Back to say thanks</span>' : c.type === 'archivist' ? `<span class="badge glow">Memory ${S.arch.given.length}/${R.ERA().goal.n}</span>` : '';
  const fresh = talkKey !== c.key; talkKey = c.key;
  /* The small portrait nods when a sale lands and shakes its head at a near miss. */
  const mood = c.key !== moodKey[0] || c.tries === moodKey[1] && c.done === moodKey[2] ? '' : c.done && (c.pay || c.sold != null) ? ' yes' : c.tries > moodKey[1] ? ' no' : '';
  moodKey = [c.key, c.tries, c.done];
  const mem = c.memLine ? `<div class="memline"><span>A memory stirs</span>${esc(c.memLine)}</div>` : '';
  const talk = `<section class="talk${fresh ? ` fresh${c.type === 'archivist' ? ' owlturn' : ''}` : ''}" aria-live="polite"><div class="who"><span class="face${mood}" aria-hidden="true">${c.type === 'archivist' ? Scene.owlFace() : Scene.portrait(c.look, {rid:c.rid, ch:R.ERA().ch, from:c.from, merchant:c.type === 'trader'})}</span><span class="wn"><b>${esc(c.name)}</b>${badge}</span><span class="wf">${esc(c.from)}</span></div>
    <p class="say">${esc(c.line || R.speech(c))}</p>
    ${c.type === 'trader' && !c.done ? (c.offers ? `<div class="offer two">${c.offers.map(id => card(id, {action:'pickoffer', arg:id, sel:c.offer === id})).join('')}</div>` : `<div class="offer">${card(c.offer)}</div>`) : ''}
    ${c.type === 'back' ? `<div class="offer">${card(c.echo)}</div>` : ''}
    ${c.msg ? `<p class="reply">${esc(c.msg)}</p>` : ''}${mem}${c.pay ? `<span class="pay">${esc(c.pay)}</span>` : ''}${c.gift ? `<p class="note"><span class="pay gift">Gift</span> ${esc(c.gift)}</p>` : ''}
    ${c.note ? `<p class="note">${esc(c.note)}</p>` : ''}</section>`;
  const d = S.detail && FX[S.detail];
  const di = S.detailIdx, canSeal = R.has('seal') && di != null && sh.stall[di] && !sh.stall[di].sold && sh.stall[di].id === S.detail;
  const canWatch = R.has('watch') && !S.watchUsed && S.detailIdx != null && sh.stall[S.detailIdx] && !sh.stall[S.detailIdx].sold && sh.stall[S.detailIdx].id === S.detail;
  const detail = d ? `<div class="detail" style="--dc:${DK[d.deck].color}">${pic(d, 'big')}<div><b>${esc(d.name)}, ${R.yr(d.year)}.</b> ${esc(d.blurb)}${d.src ? ` <a class="more" href="https://en.wikipedia.org/wiki/${encodeURIComponent(d.src.replace(/ /g, '_'))}" target="_blank" rel="noopener">Read more</a>` : ''}${canWatch ? `<div><button type="button" class="linkbtn" data-a="redraw" data-v="${S.detailIdx}">Wind the Pocket Watch: swap this ware for another</button></div>` : ''}${canSeal ? `<div><button type="button" class="linkbtn" data-a="seal" data-v="${di}">${sh.sealed === di ? 'Break the Wax Seal' : 'Press the Wax Seal: browsers will leave this one'}</button></div>` : ''}</div></div>` : '';
  const glow = S.lampFor === sh.ci && !c.done && c.spec ? R.buildReq(c.spec) : null;
  const grid = sh.stall.map((w, i) => card(w.id, {action:'sel', arg:i, sel:c.sel === i, sold:w.sold, sealed:R.has('seal') && sh.sealed === i && !w.sold, lit:c.bought === i || c.sold === i || (glow && !w.sold && glow.test(FX[w.id])), street:true})).join('');
  const lamp = (R.has('lamp') && !S.lampUsed && !c.done && c.spec ? ' <button type="button" class="linkbtn" data-a="lamp">Light the gas lamp</button>' : '')
    + (R.has('bronze') && !S.coinUsed && !c.done && c.type !== 'trader' && c.type !== 'back' ? ' <button type="button" class="linkbtn" data-a="haggle">Flip the Bronze Coin</button>' : '')
    + (R.has('bronze') && S.coinFor === sh.ci && !c.done ? ' <b class="coinon">The Bronze Coin is spinning: this sale pays double.</b>' : '');
  const sealTip = R.has('seal') && sh.sealed == null && !S.detail;
  return `${talk}<section class="sheet"><p class="lead">${needs ? (c.type === 'trader' ? (c.offers ? 'Tap the fragment you want, then a ware to give for it.' : 'Tap a ware to offer in trade.') : `Tap a ware, then Offer${sealTip ? ', or press the Wax Seal on it' : ''}.`) : `Tap any ware to read about it${sealTip ? ', or to press the Wax Seal on it' : ''}.`}${lamp}</p>${detail}<div class="stall">${grid}</div></section>`;
}
/* The Spyglass: the day's first two shoppers, seen while the stall is still being set. */
function spyglass() {
  if (!R.has('spyglass')) return '';
  if (!S.spyLooked) return `<div class="perkline"><b>The Spyglass.</b> See what the day's first two shoppers will ask for. <button type="button" class="linkbtn" data-a="spy">Look through it</button></div>`;
  const say = sp => sp.k === 'life' ? `something from their own lifetime, ${R.yr(sp.b)} to ${R.yr(sp.v)}` : sp.k === 'future' ? `something from their future, after ${R.yr(sp.v)}` : R.buildReq(sp).text;
  const v = R.spyglassView();
  return `<div class="perkline"><b>The Spyglass.</b> ${v.length ? `Through the glass:<ul class="spy">${v.map(q => `<li>Customer ${q.at}, <b>${esc(q.name)}</b> (${esc(q.from)}), wants ${esc(say(q.spec))}.</li>`).join('')}</ul>` : 'No shoppers with requests in sight today.'}</div>`;
}
/* Keepsakes: one from each memory. The counter holds 2 a day through Chapter 5, then 3. */
const SHORT = {peek:'See what comes next off a shelf', watch:'Swap one unsold ware for another', lamp:'Light up every ware that fits a request', quill:'Choose one ware for the stall yourself'};
function counter() {
  if (!S.perks.length) return '';
  const P = R.PERKS(), pick = R.choosing(), n = R.perkSlots(), full = S.equipped.length >= n;
  const chips = S.perks.map(p => { const k = P[p], on = R.has(p), short = (k && (k.short || SHORT[p])) || '';
    const body = `${MC.Room.keepIcon(p)}<b>${esc(k ? k.name : p)}</b><span>${esc(short)}</span>`;
    return pick ? `<button type="button" class="keep${on ? ' on' : ''}" data-a="equip" data-v="${p}" aria-pressed="${on}" ${!on && full ? 'disabled' : ''}>${body}</button>` : `<div class="keep on">${body}</div>`; }).join('');
  const lead = pick ? (full ? `Your counter holds ${n} keepsakes. Tap one to put it away, then choose another.` : `Choose ${n - S.equipped.length} more to bring today.`) : 'Your keepsakes are all on the counter today.';
  return `<div class="counter"><h3>On the counter</h3><p class="dc">${lead}</p><div class="keeps">${chips}</div></div>`;
}
function renderMarket() {
  const singles = S.market.singles.map(id => `<div class="mk">${S.market.hint === id ? '<span class="owlpick">The Archivist&#39;s pick</span>' : ''}${card(id)}<button type="button" class="btn sm" data-a="buy1" data-v="${id}" ${S.hours < R.price(FX[id].value) ? 'disabled' : ''}>${glass}${R.price(FX[id].value)} hours</button></div>`).join('');
  const packs = R.unlocked().map(d => { const left = R.unowned().filter(f => f.deck === d.id).length;
    return `<div class="packrow" style="--dc:${d.color}"><span class="picw shelf">${Pics.svg(Pics.shelf(d.id))}</span><div><b>${esc(d.short)} pack</b><span>${left} left to find</span></div><button type="button" class="btn sm" data-a="pack" data-v="${d.id}" ${S.hours < R.packPrice() || !left ? 'disabled' : ''}>${glass}${R.packPrice()} hours</button></div>`; }).join('');
  const eras = S.chapter >= 4 ? Array.from({length:S.chapter}, (_, k) => S.chapter - k).map(n => { const left = R.eraPackPool(n).length;
    return `<div class="packrow" style="--dc:var(--plum)"><span class="picw shelf">${Pics.svg('hourglass')}</span><div><b>${esc(R.eraLabel(n))} pack</b><span>${left} left to find</span></div><button type="button" class="btn sm" data-a="era" data-v="${n}" ${S.hours < R.packPrice() || !left ? 'disabled' : ''}>${glass}${R.packPrice()} hours</button></div>`; }).join('') : '';
  const sp = R.SLOT_PRICES[S.slotsBought];
  const nudge = S.codeNudge ? `<div class="onward"><b>A memory came back today.</b><p>A good moment to keep a save code somewhere safe, like Notes or an email to yourself.</p><button type="button" class="btn pri" data-a="code">Get my save code</button></div>` : '';
  return `<section class="sheet">${nudge}<h2>The evening market</h2><p class="lead">Spend your hours on new fragments. They join your shelves for tomorrow.</p>
   <div class="mkgrid">${singles || '<p class="lead">You have collected every fragment in this era!</p>'}</div>${R.has('astrolabe') && !S.astroUsed && R.unowned().length > S.market.singles.length ? '<p class="lead"><button type="button" class="linkbtn" data-a="astro">Turn the Astrolabe: a fresh set of fragments, free</button></p>' : ''}
   <h3>Sealed packs</h3><p class="lead">Three random fragments from one shelf${R.since('landmarkPacks') ? ', one of them a landmark' : ''}.</p><div class="packs">${packs}</div>${eras ? `<h3>Era packs</h3><p class="lead">Three random fragments from one era.</p><div class="packs">${eras}</div>` : ''}
   <h3>A bigger stall</h3><div class="packrow" style="--dc:var(--brass)"><span class="picw shelf">${Pics.svg('crate')}</span><div><b>${S.slots} slots</b><span>${sp !== undefined ? 'Add one more slot' : 'Your stall is as big as it gets'}</span></div>${sp !== undefined ? `<button type="button" class="btn sm" data-a="slot" ${S.hours < sp ? 'disabled' : ''}>${glass}${sp} hours</button>` : ''}</div></section>`;
}
function renderBar() {
  let h = '';
  if (S.phase === 'prep') h = `<span class="msg">${R.allocSum() < S.slots ? `Set ${S.slots - R.allocSum()} more slot${S.slots - R.allocSum() > 1 ? 's' : ''}` : 'Ready when you are'}</span><button type="button" class="btn" data-a="coll">Collection</button><button type="button" class="btn pri" data-a="open" ${R.allocSum() === S.slots ? '' : 'disabled'}>Open shop</button>`;
  else if (S.phase === 'shop') {
    const c = S.shop.cur, last = S.shop.ci >= S.shop.queue.length - 1 || R.avail().length === 0, left = S.shop.queue.length - S.shop.ci - 1;
    const msg = `<span class="msg">${esc(S.event.name)} · ${left ? `${left} more today` : 'Last customer'}</span>`;
    if (c.done) h = `${msg}<button type="button" class="btn pri" data-a="next">${last ? 'Close up' : 'Next customer'}</button>`;
    else if (c.type === 'browser') h = `${msg}<button type="button" class="btn pri" data-a="ring">Ring it up</button>`;
    else if (c.type === 'back') h = `${msg}<button type="button" class="btn pri" data-a="hearback">Lovely to hear</button>`;
    else if (c.type === 'trader') h = `${msg}<button type="button" class="btn" data-a="decline">No thanks</button><button type="button" class="btn pri" data-a="swap" ${c.sel === null ? 'disabled' : ''}>Swap</button>`;
    else h = `${msg}<button type="button" class="btn" data-a="decline">Nothing today</button><button type="button" class="btn pri" data-a="offer" ${c.sel === null ? 'disabled' : ''}>Offer</button>`;
  } else if (S.phase === 'market') h = `<span class="msg">${S.hours} hours to spend</span><button type="button" class="btn" data-a="coll">Collection</button><button type="button" class="btn pri" data-a="morning">Open tomorrow</button>`;
  $('bar').innerHTML = smart(`${S.phase === 'shop' && S.shop ? `<i class="daybar" style="--p:${Math.min(98, Math.round(100 * (S.shop.ci + (S.shop.cur.done ? 1 : 0.4)) / S.shop.queue.length))}%"></i>` : ''}<div class="in">${h}</div>`);
}
const letter = (title, body, buttons, cls = '') => `<div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="letter ${cls}" tabindex="-1">${/\bfromowl\b/.test(cls) ? `<span class="owlface">${Scene.owlFace()}</span>` : ''}<h3>${esc(title)}</h3>${body}<div class="row">${buttons}</div></div></div>`;
const how = (k, t) => `<li>${Pics.svg(k)}<span>${t}</span></li>`;
const HOWTO = `<ul class="how">${how('crate', '<b>Each morning,</b> choose how many wares come from each shelf.')}
 ${how('hands', '<b>Customers</b> browse, trade, or ask for something. Every ware shows its year, region and theme, so you never need to know the history. It just helps.')}
 ${how('flag', '<b>Check the street.</b> A parade or a science fair tilts what people ask for, and wares that fit sell for 2 extra hours.')}
 ${how('spark', '<b>A sale only sells the echo.</b> The fragment is back on its shelf by morning.')}
 ${how('hourglass', '<b>In the evening market,</b> spend your hours on new fragments.')}</ul>`;
function renderModal() {
  let h = '';
  const m = R.ERA().memory;
  if (S.modal === 'intro') h = letter("Hoo. You're awake.", `<p>You don't remember me. You don't remember much of anything, I expect. I'm the Archivist, and this is your shop: Moments &amp; Co.</p>
    <p>It sits outside of time. Travelers from every century stop in for echoes of history, and every so often one of those echoes turns out to be yours.</p>${HOWTO}
    <p>I'll come down from my shelf each day for an echo from ${esc(R.goalLabel())}. Bring me ${R.ERA().goal.n}, and we'll wake your first memory.</p>`, '<button type="button" class="btn pri" data-a="close">Open the shutters</button>', 'fromowl');
  if (S.modal === 'memory') h = letter(m.title, `<div class="memart"><svg viewBox="0 0 120 100" role="img" aria-label="${esc(m.title)}, ${esc(m.date)}">${Scene.memoryArt(S.chapter, 3, 'mm')}</svg></div>
    <p class="memdate">${esc(m.date)}</p>${m.lines.map((l, i) => `<p class="memory" style="animation-delay:${0.4 + i * 1.1}s">${esc(l)}</p>`).join('')}
    ${m.perk ? `<div class="perkbox" style="animation-delay:${0.4 + m.lines.length * 1.1}s">${MC.Room.keepIcon(m.perk)}<b>Keepsake found: ${esc(m.perkName)}.</b> ${esc(m.perkText)}${R.choosing() ? ' It goes on your counter tomorrow morning.' : ''}</div>` : ''}${m.souvenir ? `<p class="souvnote" style="animation-delay:${0.9 + m.lines.length * 1.1}s">It left something in your shop: ${esc(m.souvenir)}.</p>` : ''}<p class="dc">${esc(R.ERAS[S.chapter] || R.ERA().finale ? m.next : `That's as far back as the window goes for now. Keep trading in Chapter ${S.chapter} as long as you like.`)}</p>`, S.finale === 'ask' ? '<button type="button" class="btn pri" data-a="finale">Hoo?</button>' : '<button type="button" class="btn pri" data-a="close">Back to the counter</button>', 'memletter');
  /* The finale: the owl's last ask, the first market, the choice, the counter, the credits. */
  const F = R.ERAS[R.ERAS.length - 1].finaleMemory;
  if (S.modal === 'finale') h = letter('Hoo.', `<p>That was the last of my echoes. But you saw it too, on that old tablet: there is one more memory, older than Babylon, older than anything I could fetch for you.</p><p>I can't bring this one to you. Close your eyes, and go and look.</p>`, '<button type="button" class="btn pri" data-a="uruk">Close your eyes</button>', 'fromowl');
  if (S.modal === 'uruk' && F) h = letter(F.title, `<div class="memart"><svg viewBox="0 0 120 100" role="img" aria-label="${esc(F.title)}, ${esc(F.date)}">${Scene.memoryArt(11, 4, 'mm')}</svg></div>
    <p class="memdate">${esc(F.date)}</p>${F.lines.map((l, i) => `<p class="memory" style="animation-delay:${0.4 + i * 1.4}s">${esc(l)}</p>`).join('')}
    <div class="perkbox" style="animation-delay:${0.4 + F.lines.length * 1.4}s"><b>The Clay Tablet.</b> Your first ledger. You've been keeping it ever since.</div>`, `<button type="button" class="btn pri" data-a="${S.finale === 'done' ? 'close' : 'choice'}">Open your eyes</button>`, 'memletter');
  if (S.modal === 'choice') { const p = S.historyPrice, short = S.hours < p;
    h = letter('The ledger', `<p>Hoo. Now you know what the shop cost: your own history, every year of it.</p>
    <p>A ledger can be settled. You can buy your history back for <b>${p} hours</b>${short ? ` (you have ${S.hours}; a few more days of trading will do it)` : ''}, and if you do, Marlowe gets his back too. Or you can keep the shop open for whoever comes next, with Marlowe at the next stall, same as always.</p>
    <p>Either way, the door stays open, and I'll be on my shelf.</p>`,
    `<button type="button" class="btn" data-a="later">Decide later</button><button type="button" class="btn" data-a="keepopen">Keep the shop open</button><button type="button" class="btn pri" data-a="buyback" ${short ? 'disabled' : ''}>Buy it back</button>`); }
  if (S.modal === 'lastscene') { const bought = S.ending === 'bought';
    h = letter('The counter', `<div class="memart"><svg viewBox="0 0 120 100" role="img" aria-label="The heirlooms on the counter">${Scene.memoryArt('heirlooms', 3, 'mm')}</svg></div>
    <p class="memory" style="animation-delay:.4s">${bought ? 'The ledger closes. Your history comes back all at once: a name, a house by a river, a face you loved. At the next stall Marlowe laughs out loud. He remembers too.' : 'You leave the ledger open. Somewhere, someone has lost something, and the bell will ring soon. Marlowe tips his hat. "Same as always, then," he says. "See you tomorrow."'}</p>
    <p class="memory" style="animation-delay:1.8s">That evening your regulars come in, one family after another, and leave something on the counter: a portrait, a river stone, a notebook, a pair of shoes, a melody, a map with a market at its middle, and a little book with a question written in it in many hands.</p>
    <p class="memory" style="animation-delay:3.2s">You were never without a history. You have been keeping theirs. And you know now where a moment goes when it's over, though it would take a whole shop to say it.</p>`, '<button type="button" class="btn pri" data-a="credits">Roll the credits</button>', 'memletter'); }
  if (S.modal === 'credits') h = letter('Moments & Co.', `<div class="credits"><p class="ded">For Kirsten.</p><p>Made with Claude.</p><p>Every fragment was checked against Wikipedia.</p><p class="dc">The shop stays open in every era. Thank you for keeping it.</p></div>`, '<button type="button" class="btn pri" data-a="close">Back to the shop</button>', 'memletter credletter');
  if (S.modal === 'summary') { const sh = S.shop;
    const br = sh.brightened.length ? `<p>Glowing brighter: ${sh.brightened.map(id => `<b>${esc(FX[id].name)}</b> (+${R.shine(id)})`).join(', ')}.</p>` : '';
    const soldNow = sh.stall.filter(w => w.sold);
    h = letter(`Day ${S.day} is done`, `${soldNow.length ? `<div class="soldrow" aria-hidden="true">${soldNow.map((w, i) => `<span style="--dc:${DK[FX[w.id].deck].color};animation-delay:${0.15 + i * 0.09}s">${Pics.svg(FX[w.id])}</span>`).join('')}</div>` : ''}<p>${sh.soldOut ? 'You sold out before the last customers arrived. ' : ''}You sold ${sh.sales} ${sh.sales === 1 ? 'echo' : 'echoes'} and earned <b>${R.hrs(sh.earned)}</b>${sh.tips ? `, including ${R.hrs(sh.tips)} in tips` : ''}.${sh.street ? ` The ${esc(S.event.name)} added ${R.hrs(sh.street)}.` : ''}</p>${br}<p>Overnight, every echo drifts back to its shelf.</p>`, '<button type="button" class="btn pri" data-a="market">To the evening market</button>'); }
  if (S.modal === 'chapter') { const e = R.ERA();
    h = letter('The window has changed', `${e.arrive.map(t => `<p>${esc(t)}</p>`).join('')}
    <h4>New in Chapter ${S.chapter}</h4><ul>${DECKS.filter(d => d.ch === S.chapter).map(d => `<li>A new shelf: ${esc(d.name)}.</li>`).join('')}
    <li>Fragments from ${esc(e.label)} join the market.</li>${e.eraPacks ? '<li>Era packs join the evening market: three fragments from any one era.</li>' : ''}<li>Your regulars' families have been coming here longer than you'd think.</li>${(e.news || []).map(t => `<li>${esc(t)}</li>`).join('')}
    ${e.local ? `<li>Locals from ${R.yr(e.local.year)} ask for things relative to their own time.</li>` : ''}<li>${e.customers} customers a day.</li></ul>
    <h4>A welcome crate for your shelves</h4><div class="mkgrid">${(S.crate || []).map(id => card(id)).join('')}</div>`, '<button type="button" class="btn pri" data-a="close">Open the shutters</button>'); }
  if (S.modal === 'quill') h = letter('The Quill', `<p>Choose one fragment to put on today's stall. It takes one of your slots.</p>` +
    R.unlocked().map(d => `<h4 style="color:${ink(d.color)}">${esc(d.name)}</h4>` + S.owned[d.id].map(id => FX[id]).sort((a, b) => a.year - b.year).map(f =>
      `<div class="crow" style="--dc:${d.color}">${pic(f)}<span><span class="y">${yrHTML(f.year)}</span> ${esc(f.name)}<small>${esc(f.region)}${f.tags.length ? ' · ' + esc(f.tags.join(', ')) : ''}</small></span><button type="button" class="btn sm" data-a="quill" data-v="${f.id}">Choose</button></div>`).join('')).join(''),
    '<button type="button" class="btn pri" data-a="close">Close</button>');
  if (S.modal === 'pack') h = letter('You opened a pack', `<div class="mkgrid reveal">${S.packReveal.map((id, i) => card(id, {landmark:id === S.packLandmark, cls:id === S.packLandmark ? 'star' : '', delay:0.12 + i * 0.3})).join('')}</div>`, '<button type="button" class="btn pri" data-a="close">Shelve them</button>');
  if (S.modal === 'coll') h = letter('Your collection', `<p>${R.ownedAll().length} of ${R.LIVE().length} fragments. Tap one to read its story.${S.phase === 'shop' ? '' : ' You can also archive a fragment there, to take it off its shelf and keep your draws focused.'}</p>` +
    R.unlocked().map(d => `<h4 style="color:${ink(d.color)}">${esc(d.name)} · ${S.owned[d.id].length}</h4>` + S.owned[d.id].map(id => FX[id]).sort((a, b) => a.year - b.year).map(f =>
      `<div class="crow${collOpen === f.id ? ' open' : ''}" style="--dc:${d.color}">${pic(f)}<button type="button" class="cname" data-a="cstory" data-v="${f.id}" aria-expanded="${collOpen === f.id}"><span class="cn"><span class="y">${yrHTML(f.year)}</span> ${esc(f.name)}</span><small>${esc(f.region)}${f.tags.length ? ' · ' + esc(f.tags.join(', ')) : ''}</small></button>${R.shine(f.id) ? `<span class="glows" title="Its echo has grown brighter">+${R.shine(f.id)}</span>` : ''}</div>` +
      (collOpen === f.id ? `<div class="cstory"><p>${esc(f.blurb)}</p>${S.soldCount[f.id] ? `<p class="dc">Its echo has sold ${S.soldCount[f.id] === 1 ? 'once' : `${S.soldCount[f.id]} times`}.</p>` : ''}${(hb => hb ? `<p class="heard"><q>${esc(hb.line)}</q> <span>${esc(hb.who)}, came back to tell you.</span></p>` : '')(R.heardOf(f.id))}${f.src ? `<a class="more" href="https://en.wikipedia.org/wiki/${encodeURIComponent(f.src.replace(/ /g, '_'))}" target="_blank" rel="noopener">Read more</a>` : ''}${S.phase === 'shop' ? '' : S.owned[d.id].length > 3 ? `<p class="archline"><button type="button" class="btn sm" data-a="arch" data-v="${f.id}">${archAsk === f.id ? 'Yes, archive it' : 'Archive'}</button>${archAsk === f.id ? '<span class="dc">It leaves this shelf. The market may bring it back.</span>' : ''}</p>` : '<p class="dc archline">A shelf keeps at least 3 fragments, so this one stays.</p>'}</div>` : '')).join('')).join(''),
    '<button type="button" class="btn pri" data-a="close">Close</button>');
  if (S.modal === 'welcome') {
    const e = R.ERA(), g = e.goal, P = R.PERKS(), endless = R.endlessOn();
    const now = {prep:"It's morning, and the stall is waiting to be set.", shop:'A customer is waiting at the counter.', closed:'The shop has just closed for the day.', market:'The evening market is open.'}[S.phase] || '';
    const where = endless ? "Every era's window is open now, and the shop is yours to keep." : `We're in Chapter ${S.chapter}, with the window open onto ${esc(e.label)}. ${now}`;
    const want = endless ? '' : S.arch.done ? 'Your memory from this chapter has come back. The window is ready for the next era whenever you are.'
      : `I'm still hoping for echoes from ${esc(R.goalLabel())}: ${S.arch.given.length} of ${g.n} so far.`;
    const keeps = S.perks.filter(p => R.has(p)).map(p => P[p] ? P[p].name : p);
    const counter = keeps.length ? ` On the counter: ${esc(keeps.length > 1 ? keeps.slice(0, -1).join(', ') + ' and ' + keeps[keeps.length - 1] : keeps[0])}.` : '';
    h = letter('Welcome back', `<p>Hoo, there you are. ${where}</p><p>${want}${counter}</p>`, '<button type="button" class="btn pri" data-a="close">Back to the shop</button>', 'fromowl');
  }
  /* The memory album: every memory found so far, the one coming back now, and empty frames for the rest. */
  if (S.modal === 'album') {
    const found = c => c < S.chapter || (c === S.chapter && S.arch.done);
    const n = R.ERAS.filter(e => found(e.ch)).length;
    const pages = R.ERAS.map(e => { const m = e.memory;
      if (found(e.ch)) return `<button type="button" class="apage" data-a="albummem" data-v="${e.ch}"><svg viewBox="0 0 120 100" aria-hidden="true">${Scene.memoryArt(e.ch, 3, 'ma')}</svg><b>${esc(m.title)}</b><small>${esc(m.date)}</small></button>`;
      if (e.ch === S.chapter) return `<div class="apage now"><svg viewBox="0 0 120 100" aria-hidden="true">${Scene.memoryArt(e.ch, S.arch.given.length, 'ma')}</svg><b>Coming back</b><small>${S.arch.given.length} of ${e.goal.n} echoes</small></div>`;
      return `<div class="apage empty"><div class="frame">?</div><b>Not yet</b><small>Chapter ${e.ch}</small></div>`; }).join('');
    const first = S.finale === 'done' && MC.ERA10.finaleMemory ? `<button type="button" class="apage" data-a="uruk"><svg viewBox="0 0 120 100" aria-hidden="true">${Scene.memoryArt(11, 4, 'ma')}</svg><b>${esc(MC.ERA10.finaleMemory.title)}</b><small>${esc(MC.ERA10.finaleMemory.date)}</small></button>` : '';
    h = letter('Your memories', `<p>${n} of ${R.ERAS.length} memories found. Tap one to remember it again.</p><div class="album">${pages}${first}</div>`, '<button type="button" class="btn pri" data-a="close">Close</button>');
  }
  /* The family album: each family met so far, then a page per family, generation by generation. */
  const plural = n => /(ch|sh|s|x|z)$/.test(n) ? n + 'es' : n + 's';
  if (S.modal === 'families') {
    const F = R.families();
    const rows = F.map(f => { const last = f.people[f.people.length - 1];
      return `<button type="button" class="famrow" data-a="family" data-v="${f.rid}"><span class="fp">${Scene.portrait(last.look, {rid:f.rid, ch:last.ch})}</span><span><b>The ${esc(plural(f.surname))}</b><small>${esc(plural(f.role.replace(/^The /, '')))} · ${f.people.length} of ${f.total} met</small></span></button>`; }).join('');
    h = letter('The families', `<p>Each regular comes from a family you meet again and again, one generation further back each chapter.</p>${rows || '<p class="dc">The families you meet will gather here.</p>'}`, '<button type="button" class="btn pri" data-a="close">Close</button>');
  }
  if (S.modal === 'family') {
    const f = R.families().find(x => x.rid === famRid);
    if (!f) S.modal = 'families';
    else h = letter(`The ${plural(f.surname)}`, `<p class="dc">${esc(plural(f.role.replace(/^The /, '')))}, from today back through time.</p>` +
      f.people.map(p => `<div class="anc"><span class="fp">${Scene.portrait(p.look, {rid:f.rid, ch:p.ch})}</span><div><b>${esc(p.name)}</b><small>${esc(p.from)}</small>` +
        p.thanks.map(t => `<q>${esc(t)}</q>`).join('') + (p.hoping ? `<p class="hope">Still hoping: <q>${esc(p.hoping)}</q></p>` : '') +
        (!p.known ? `<p class="dc">You met in Chapter ${p.ch}.</p>` : '') + `</div></div>`).join('') +
      (f.people.length < f.total ? '<div class="anc yet">More of the family to meet, further back in time.</div>' : ''),
      '<button type="button" class="btn" data-a="families">Back to the families</button><button type="button" class="btn pri" data-a="close">Close</button>');
  }
  if (S.modal === 'albummem') {
    const e = R.ERAS[albumCh - 1], m = e.memory;
    h = letter(m.title, `<div class="memart"><svg viewBox="0 0 120 100" role="img" aria-label="${esc(m.title)}, ${esc(m.date)}">${Scene.memoryArt(albumCh, 3, 'mm')}</svg></div>
      <p class="memdate">${esc(m.date)}</p>${m.lines.map((l, i) => `<p class="memory" style="animation-delay:${0.4 + i * 0.9}s">${esc(l)}</p>`).join('')}
      ${m.perk ? `<p class="dc">This memory gave you ${esc(m.perkName)}.</p>` : ''}${m.souvenir && (albumCh < S.chapter || S.arch.done || R.endlessOn()) ? `<p class="dc">It left something in your shop: ${esc(m.souvenir)}.</p>` : ''}`,
      '<button type="button" class="btn" data-a="albumopen">Back to the album</button><button type="button" class="btn pri" data-a="close">Close</button>', 'memletter');
  }
  if (S.modal === 'code') h = letter('Your save code', `<p>Copy this somewhere safe, like Notes or an email to yourself. Paste it into <b>Menu → Load a save code</b> on any phone or browser to pick up ${S.phase === 'market' ? "from tonight's market" : 'from this morning'}.</p>
    <textarea class="code" id="codeout" readonly rows="6" aria-label="Your save code">${esc(codeText || 'Writing it out…')}</textarea>${codeMsg ? `<p class="dc">${esc(codeMsg)}</p>` : ''}`,
    `<button type="button" class="btn" data-a="close">Close</button>${canShare ? '<button type="button" class="btn" data-a="sharecode">Share…</button>' : ''}<button type="button" class="btn pri" data-a="copycode" ${codeText ? '' : 'disabled'}>Copy</button>`);
  if (S.modal === 'codein') h = letter('Load a save code', `<p>Paste a save code below. It replaces the shop on this device.</p>
    <textarea class="code" id="codein" rows="6" aria-label="Paste a save code" placeholder="MC1.…">${esc(codeDraft)}</textarea>${codeCheck && codeCheck.why ? `<p class="err">${esc(codeCheck.why)}</p>` : ''}
    ${codeCheck && codeCheck.ok ? `<p class="okline">Found <b>Chapter ${codeCheck.state.chapter}, Day ${codeCheck.state.day}</b>: ${codeCheck.state.hours} hours and ${Object.values(codeCheck.state.owned).reduce((a, b) => a + b.length, 0)} fragments. Load it in place of this shop?</p>` : ''}`,
    `<button type="button" class="btn" data-a="close">Cancel</button>${codeCheck && codeCheck.ok ? '<button type="button" class="btn pri" data-a="usecode">Yes, load it</button>' : '<button type="button" class="btn pri" data-a="readcode">Check the code</button>'}`);
  const snd = MC.Sound, SL = {off:'Off', soft:'Soft', normal:'Normal'};
  if (S.modal === 'menu') h = letter('Moments & Co.', `<p>Welcome to your shop. Your progress is saved in this browser; keep a save code somewhere safe too.</p>
    <div class="jump two"><button type="button" class="btn sm" data-a="albumopen">Your memories</button><button type="button" class="btn sm" data-a="families">The families</button></div>
    <h4>Sound</h4><div class="jump seg" role="group" aria-label="Sound">${snd.LEVELS.map(l => `<button type="button" class="btn sm${snd.level === l ? ' on' : ''}" data-a="sound" data-v="${l}" aria-pressed="${snd.level === l}">${SL[l]}</button>`).join('')}</div>
    <h4>Music</h4><div class="jump seg" role="group" aria-label="Music">${MC.Music.LEVELS.map(l => `<button type="button" class="btn sm${MC.Music.level === l ? ' on' : ''}" data-a="music" data-v="${l}" aria-pressed="${MC.Music.level === l}">${SL[l]}</button>`).join('')}</div>
    <p class="dc">${snd.level === 'off' ? 'Turn Sound on to hear the music.' : 'On an iPhone, the ring/silent switch mutes the game too.'}</p>
    <h4>Text</h4><div class="jump two seg" role="group" aria-label="Text size"><button type="button" class="btn sm${bigText ? '' : ' on'}" data-a="text" data-v="standard" aria-pressed="${!bigText}">Standard</button><button type="button" class="btn sm${bigText ? ' on' : ''}" data-a="text" data-v="larger" aria-pressed="${bigText}">Larger</button></div>
    <h4>Save codes</h4><p class="dc">${R.canCode() ? 'Keep a copy of your shop as a block of text, and paste it back on any device.' : 'Save codes are ready each morning and at the evening market.'}</p>
    <div class="jump two"><button type="button" class="btn sm" data-a="code" ${R.canCode() ? '' : 'disabled'}>Get my save code</button><button type="button" class="btn sm" data-a="codein">Load a save code</button></div><h4>How to play</h4>${HOWTO}
    ${testMode ? `<div class="testtools"><h4>Test tools</h4><p class="dc">Start a new shop at the beginning of a chapter. This replaces your current progress.</p><div class="jump">${R.ERAS.map(e => e.ch).map(n => `<button type="button" class="btn sm" data-a="jump" data-v="${n}">${confirmJump === n ? 'Yes, start' : `Chapter ${n}`}</button>`).join('')}</div><h4>Sound sampler</h4><p class="dc">Tap to hear each sound.</p><div class="sampler">${Object.keys(snd.CUES).map(k => `<button type="button" class="btn sm" data-a="hear" data-v="${k}" title="${esc(snd.CUES[k])}">${esc(snd.LABELS[k] || k)}</button>`).join('')}</div><h4>Music sampler</h4><p class="dc">Tap one to start it, and again to stop. The Bell family’s tune grows from one note to the whole of it.</p><div class="sampler">${[...Object.keys(MC.Music.MOODS), 'credits'].map(k => `<button type="button" class="btn sm${MC.Music.sampling === k ? ' on' : ''}" data-a="hearmusic" data-v="${k}">${MC.Music.LABELS[k] || 'Credits song'}</button>`).join('')}</div><div class="jump"><button type="button" class="btn sm" data-a="testoff">Hide test tools</button></div></div>` : ''}`,
    `${S.finale === 'done' ? '<button type="button" class="btn" data-a="uruk">The first market</button><button type="button" class="btn" data-a="credits">Credits</button>' : ''}<button type="button" class="btn" data-a="reset">${confirmReset ? 'Yes, start over' : 'Start over'}</button><button type="button" class="btn" data-a="coll">Collection</button><button type="button" class="btn pri" data-a="close">Back</button>`);
  /* Redrawing the same letter keeps its scroll position and skips its opening animation. */
  const prev = document.querySelector('#modal .letter'), same = h && S.modal === lastModal, keep = same && prev ? prev.scrollTop : 0;
  $('modal').innerHTML = smart(h);
  if (same) { const m = document.querySelector('#modal .modal'); if (m) m.classList.add('still'); const l = document.querySelector('#modal .letter'); if (l) l.scrollTop = keep; }
  lastModal = h ? S.modal : null;
  document.body.classList.toggle('locked', !!h);
  if (h && !same) { const l = document.querySelector('#modal .letter'); if (l) l.focus({preventScroll:true}); }
}
function render() {
  if (R.S.modal !== 'credits') MC.Music.credits(false);
  if (R.S.modal !== 'menu') MC.Music.endSample();
  S = R.S;
  const before = talkKey;
  renderTop();
  $('main').innerHTML = smart(S.phase === 'prep' ? renderPrep() : S.phase === 'market' ? renderMarket() : S.phase === 'shop' || S.phase === 'closed' ? renderShop() : '');
  renderBar(); renderModal(); R.save();
  Scene.sync(S);
  if (S.phase === 'shop' && S.shop && S.shop.cur && talkKey !== before) revealRequest(S.shop.cur);
}
function follow(out) {
  const talk = document.querySelector('.talk');
  if (out.memory) glide(0);
  else if (out.kind === 'miss') showWhole(talk && (talk.querySelector('.note') || talk.querySelector('.reply')));
  else if (['sold', 'swapped', 'gaveup', 'declined', 'heard'].includes(out.kind)) frame(talk, talk);
}
const CUE_FOR = {heard:'tip', miss:'miss', gaveup:'declined', declined:'declined', swapped:'swapped', lamp:'lamp', redraw:'watch', select:'select', sealed:'seal', unsealed:'select', haggle:'haggle'};
function react(out) {
  if (!out) return;
  if (MC.Sound) { if (CUE_FOR[out.kind]) MC.Sound.cue(CUE_FOR[out.kind]); if (out.memoryDone) MC.Sound.cue('memory'); }
  if (out.memoryDone) { holdMemory = true; R.S.modal = null; }
  Scene.react(out, R.S.shop && R.S.shop.cur).then(async () => {
    if (holdMemory) { holdMemory = false; await new Promise(r => setTimeout(r, 400)); R.S.modal = 'memory'; render(); }
  });
}
function onClick(e) {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
  const a = b.dataset.a, v = b.dataset.v, S = R.S;
  const STORY = ['open', 'next', 'offer', 'swap', 'decline', 'ring', 'hearback', 'market', 'morning', 'onward', 'jump'];
  const anchor = b.closest('main') && !STORY.includes(a) ? {a, v, at:box(b)[0] - scrollY} : null;
  const stall = document.querySelector('.stall'), stallAt = stall ? box(stall)[0] - scrollY : null;
  let out = null;
  if (a !== 'reset') confirmReset = false;
  if (a !== 'jump') confirmJump = null;
  if (a !== 'arch') archAsk = null;
  switch (a) {
    case 'close': S.modal = null; S.packReveal = null; break;
    case 'albumopen': if (!holdMemory) S.modal = 'album'; break;
    case 'albummem': albumCh = +v; S.modal = 'albummem'; break;
    case 'families': if (!holdMemory) S.modal = 'families'; break;
    case 'family': famRid = v; S.modal = 'family'; break;
    case 'menu': S.modal = 'menu'; break;
    case 'coll': S.modal = 'coll'; collOpen = null; break;
    case 'cstory': collOpen = collOpen === v ? null : v; break;
    case 'reset': if (confirmReset) { R.S = R.newGame(); R.startPrep(); confirmReset = false; talkKey = null; } else confirmReset = true; break;
    case 'inc': if (R.allocSum() < S.slots && (S.alloc[v] || 0) < (v === 'X' ? S.drawOrder.X.length : S.owned[v].length)) S.alloc[v] = (S.alloc[v] || 0) + 1; break;
    case 'dec': if (S.alloc[v] > 0) S.alloc[v]--; break;
    case 'peek': if (!S.peekUsed) { S.peekUsed = true; S.peek = {deck:v, id:S.drawOrder[v][0]}; } break;
    case 'open': R.openShop(); glide(0); break;
    case 'market': S.modal = null; S.phase = 'market'; R.genMarket(); window.scrollTo({top:0}); break;
    case 'morning': S.day++; R.startPrep(); window.scrollTo({top:0}); break;
    case 'onward': MC.Sound.cue('window'); R.advanceChapter(); R.startPrep(); window.scrollTo({top:0}); break;
    case 'testoff': setTestMode(false); break;
    case 'sound': MC.Sound.setLevel(v); MC.Sound.hear('equip'); break;
    case 'music': MC.Music.setLevel(v); break;
    case 'hearmusic': MC.Music.hear(v); break;
    case 'text': setBigText(v === 'larger'); break;
    case 'hear': MC.Sound.hear(v); break;
    case 'jump': if (!testMode) break; if (confirmJump === +v) { R.jumpTo(+v); confirmJump = null; talkKey = null; window.scrollTo({top:0}); } else confirmJump = +v; break;
    case 'quillpick': S.modal = 'quill'; break;
    case 'astro': if (R.turnAstrolabe()) MC.Sound.cue('astrolabe'); break;
    case 'finale': S.modal = 'finale'; MC.Sound.cue('owlHop'); break;
    case 'uruk': S.modal = 'uruk'; R.seeFinale(); MC.Sound.cue('finale'); break;
    case 'choice': S.modal = 'choice'; break;
    case 'later': S.modal = null; break;
    case 'keepopen': if (R.choose('keep')) { S.modal = 'lastscene'; MC.Sound.cue('ledger'); } break;
    case 'buyback': if (R.choose('buy')) { S.modal = 'lastscene'; MC.Sound.cue('ledger'); } break;
    case 'credits': S.modal = 'credits'; if (!MC.Music.credits(true)) MC.Sound.cue('credits'); break;
    case 'spy': if (R.has('spyglass')) { S.spyLooked = true; MC.Sound.cue('spyglass'); } break;
    case 'equip': R.equip(v); MC.Sound.cue('equip'); break;
    case 'code':
      if (!R.canCode()) break;
      S.modal = 'code'; S.codeNudge = false; codeText = ''; codeMsg = '';
      R.makeCode().then(t => { codeText = t; render(); }, () => { codeMsg = "Sorry, the code couldn't be written out on this browser."; render(); });
      break;
    case 'copycode': copyCode(); break;
    case 'sharecode': navigator.share({title:'Moments & Co. save code', text:codeText}).catch(() => {}); break;
    case 'codein': S.modal = 'codein'; codeCheck = null; break;
    case 'readcode': {
      const t = codeDraft;
      R.readCode(t).then(r => { if (t === codeDraft) { codeCheck = r; render(); } });
      break; }
    case 'usecode':
      if (codeCheck && codeCheck.ok) { R.restore(codeCheck.state); codeCheck = null; codeDraft = ''; talkKey = null; Scene.reset && Scene.reset(); window.scrollTo({top:0}); }
      break;
    case 'quill': S.quill = v; S.modal = null; MC.Sound.cue('quill'); break;
    case 'era': R.buy('era', v); MC.Sound.cue('pack'); break;
    case 'buy1': R.buy('single', v); MC.Sound.cue('coin'); break;
    case 'pack': R.buy('pack', v); MC.Sound.cue('pack'); if (R.S.packLandmark) MC.Sound.cue('landmark'); break;
    case 'slot': R.buy('slot'); MC.Sound.cue('coin'); break;
    case 'arch': if (archAsk === v) { R.archive(v); archAsk = null; collOpen = null; } else archAsk = v; break;
    case 'next': R.act('next'); glide(0); break;
    default: out = R.act(a, v); react(out);
  }
  render();
  if (anchor) {
    const el = document.querySelector(`main [data-a="${anchor.a}"]${anchor.v != null ? `[data-v="${CSS.escape(anchor.v)}"]` : ''}`);
    if (el) { const d = box(el)[0] - scrollY - anchor.at; if (Math.abs(d) > 1) { glideId++; scrollBy(0, d); } }
  }
  /* A wrong offer: the customer stays, so keep the wares where the player's eyes are. */
  if (out && out.kind === 'miss' && stallAt != null) {
    const st = document.querySelector('.stall');
    if (st) { const d = box(st)[0] - scrollY - stallAt; if (Math.abs(d) > 1) { glideId++; scrollBy(0, d); } }
  }
  if (out) follow(out);
}
/* Copy the save code: the clipboard if the browser allows it here, otherwise select the text so a long press copies it. */
function copyCode() {
  const done = () => { codeMsg = 'Copied. Paste it somewhere safe.'; render(); };
  const fallback = () => { const ta = $('codeout'); if (ta) { ta.focus(); ta.select(); ta.setSelectionRange(0, ta.value.length); }
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    codeMsg = ok ? 'Copied. Paste it somewhere safe.' : 'Your browser blocked copying here. Press and hold the code, then choose Copy.'; render(); if (!ok) { const t = $('codeout'); if (t) t.select(); } };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(codeText).then(done, fallback); else fallback();
}
function boot() {
  R.S = R.load() || R.newGame();
  if (!R.S.drawOrder) R.startPrep();
  if (R.S.modal === 'memory' && !R.S.arch.done) R.S.modal = null;
  /* Back after two days or more: the owl says where things stand. No counting of days, no penalty. */
  if (R.S.lastPlayed && Date.now() - R.S.lastPlayed >= 2 * 864e5 && !R.S.modal) R.S.modal = 'welcome';
  Scene.mount($('stage'));
  document.addEventListener('click', onClick);
  document.addEventListener('click', e => {
    if (!e.target.closest('#modal .letter h3') || R.S.modal !== 'menu') return;
    const now = performance.now(); titleTaps = now - titleTapAt < 1500 ? titleTaps + 1 : 1; titleTapAt = now;
    if (titleTaps >= 5) { titleTaps = 0; setTestMode(!testMode); render(); }
  });
  document.addEventListener('input', e => { if (e.target.id === 'codein') { codeDraft = e.target.value; if (codeCheck) { codeCheck = null; render(); const t = $('codein'); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } } } });
  addEventListener('touchmove', playerScrolled, {passive:true});
  addEventListener('wheel', playerScrolled, {passive:true});
  addEventListener('keydown', e => { if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].includes(e.key)) playerScrolled(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && R.S.modal && !['summary', 'memory', 'finale', 'uruk', 'choice', 'lastscene'].includes(R.S.modal)) { R.S.modal = null; render(); } });
  render();
  MC.UI = {render};
}
boot();
})();
