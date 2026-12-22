/* Game rules and state for every chapter. No drawing here: ui.js renders, scene.js animates. */
(function () {
const MC = window.MC;
const {DECKS, START, REGION_Q, REGION_NAME, TAG_NOUN, DECK_NOUN, HINTS, MERCHANT} = MC;
const DK = Object.fromEntries(DECKS.map(d => [d.id, d]));
const LIB = MC.CARDS.map(c => ({...c, tags: Array.isArray(c.tags) ? c.tags : (c.tags ? c.tags.split(' ') : [])}));
const FX = Object.fromEntries(LIB.map(f => [f.id, f]));
/* Every chapter file adds an MC.ERAn; the game runs as far back as the chapters that exist. */
const ERAS = Array.from({length:10}, (_, i) => MC['ERA' + (i + 1)]).filter(Boolean);
/* Years by era. BCE years are negative, so "older" always means a smaller number. */
const ERA_SPANS = [[1945, 2100], [1900, 1944], [1815, 1899], [1750, 1814], [1600, 1749], [1450, 1599], [1000, 1449], [500, 999], [-500, 499], [-3000, -501]];
const PRICE_BASE = {3:8, 5:11, 8:18}, PACK_BASE = 19, SLOT_PRICES = [30, 60, 100];

let rng = Math.random;
let S = null;
const pick = a => a[Math.floor(rng() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hrs = n => `${n} ${n === 1 ? 'hour' : 'hours'}`;
const inflate = n => Math.round(n * (1 + 0.15 * ((S && S.chapter || 1) - 1)));
const price = v => inflate(PRICE_BASE[v]);
const packPrice = () => inflate(PACK_BASE);
const shineCap = () => since('brightPlus') ? 4 : 3;
const shine = id => Math.min(shineCap(), Math.floor((S.soldCount[id] || 0) / 3));
const worth = f => f.value + shine(f.id);
const ownedAll = () => DECKS.flatMap(d => S.owned[d.id]);
const eraOf = f => { const i = ERA_SPANS.findIndex(([a]) => f.year >= a); return i < 0 ? ERA_SPANS.length : i + 1; };
const an = w => /^[aeiou]/i.test(w) ? 'an' : 'a';
/* Years as people read them: BCE years are stored as negative numbers and shown as "270 BCE". */
const yr = y => y < 0 ? `${-y} BCE` : `${y}`;
/* Periods for requests and the owl: decades through Chapter 7, centuries after, millennia for the oldest.
   A period is named by its first year: the 1680s = 1680, the 800s = 800, the 200s BCE = -200 (299 to 200 BCE),
   the first century BCE = -1 (99 to 1 BCE), the third millennium BCE = -2000. */
const SPAN = {decade:10, century:100, millennium:1000};
const periodOf = (y, u) => { const n = SPAN[u]; return y >= 0 ? Math.floor(y / n) * n : -Math.max(1, Math.floor(-y / n) * n); };
const ORD = ['first', 'second', 'third', 'fourth', 'fifth'];
function periodLabel(u, v) {
  if (u === 'decade') return v >= 0 ? (v % 100 === 0 ? `${v} to ${v + 9}` : `the ${v}s`) : `the ${-v}s BCE`;
  if (u === 'century') return v === 0 ? 'the first century' : v === -1 ? 'the first century BCE' : v > 0 ? `the ${v}s` : `the ${-v}s BCE`;
  return v >= 0 ? `the ${ORD[v / 1000]} millennium` : `the ${ORD[v === -1 ? 0 : -v / 1000]} millennium BCE`;
}
/* The owl's goal: {decade:1680} in the older chapter files, or {unit:'century', v:800}. */
const goalSpec = (e = ERA()) => e.goal.decade != null ? {k:'decade', v:e.goal.decade} : {k:e.goal.unit, v:e.goal.v};
const goalLabel = (e = ERA()) => periodLabel(goalSpec(e).k, goalSpec(e).v);
const goalTest = (f, e = ERA()) => periodOf(f.year, goalSpec(e).k) === goalSpec(e).v;
/* Endless mode starts the morning after the finale: the window then shows a different era's street each day. */
const endlessOn = () => !!(S && S.endless && S.endlessFrom != null && S.day >= S.endlessFrom);
const ERA = () => endlessOn() ? ERAS[(S.day - S.endlessFrom) % ERAS.length] : ERAS[S.chapter - 1];
/* In endless mode the regulars drop in with short asks that can repeat forever. */
const regStep = rid => endlessOn() ? MC.ENDLESS[rid] : REGS()[rid].steps[S.regs[rid] || 0];
const unlocked = () => DECKS.filter(d => d.ch <= S.chapter);
const inPlay = f => DK[f.deck].ch <= S.chapter && eraOf(f) <= S.chapter;
const LIVE = () => LIB.filter(inPlay);
const REGS = () => ERA().regulars;
const regOrder = () => Object.keys(REGS());
const unowned = () => { const o = new Set(ownedAll()); return LIVE().filter(f => !o.has(f.id)); };
const hintTest = (h, f) => h.ids ? h.ids.includes(f.id) : h.deck ? f.deck === h.deck : f.tags.includes(h.tag);
const fitsStreet = f => !!(S.event && buildReq(S.event.spec).test(f));
const eraLabel = n => ERAS[n - 1].label;

/* ---------- requests ---------- */
const where = r => r === 'Global' ? "that one's a whole-world story" : r === 'Space' ? 'that one happened in space' : `that happened in ${REGION_NAME[r]}`;
function buildReq(s) {
  switch (s.k) {
    case 'decade': case 'century': case 'millennium': { const d = periodLabel(s.k, s.v); return {qual:`from ${d}`, text:`something from ${d}`, test:f => periodOf(f.year, s.k) === s.v, miss:f => `it's from ${yr(f.year)}, and I'm after ${d}`}; }
    case 'before': return {qual:`from before ${yr(s.v)}`, text:`anything from before ${yr(s.v)}`, test:f => f.year < s.v, miss:f => `${yr(f.year)} is a bit late for me. I need something before ${yr(s.v)}`};
    case 'after': return {qual:`from ${yr(s.v)} or later`, text:`something from ${yr(s.v)} or later`, test:f => f.year >= s.v, miss:f => `${yr(f.year)} is a little early. I need ${yr(s.v)} or later`};
    case 'region': return {qual:REGION_Q[s.v], text:`something ${REGION_Q[s.v]}`, test:f => f.region === s.v, miss:f => `${where(f.region)}, and I'm hoping for something ${REGION_Q[s.v]}`};
    case 'deck': return {noun:DECK_NOUN[s.v], text:DECK_NOUN[s.v], test:f => f.deck === s.v, miss:f => `that's more of ${an(DK[f.deck].short)} ${DK[f.deck].short} piece, and I'm after ${DECK_NOUN[s.v]}`};
    case 'tag': return {noun:TAG_NOUN[s.v], text:TAG_NOUN[s.v], test:f => f.tags.includes(s.v), miss:() => `it isn't quite ${TAG_NOUN[s.v]}`};
    case 'future': return {qual:'from my future', text:'something from my future', test:f => f.year > s.v, miss:f => f.year === s.v ? "that's happening this very year. I'm after my future" : `that's from ${yr(f.year)}, which is already my past`};
    case 'life': return {qual:'from my lifetime', pre:`I was born in ${yr(s.b)}.`, text:'something from my own lifetime', test:f => f.year >= s.b && f.year <= s.v, miss:f => f.year > s.v ? `that's from ${yr(f.year)}, which hasn't happened yet for me` : `that's from ${yr(f.year)}, before I was born`};
    case 'and': { const A = buildReq(s.a), B = buildReq(s.b), C = s.c ? buildReq(s.c) : null;
      return {text:C ? `${A.noun} ${B.qual}, ${C.qual}` : `${A.noun} ${B.qual}`, test:f => A.test(f) && B.test(f) && (!C || C.test(f)), miss:f => !A.test(f) ? A.miss(f) : !B.test(f) ? B.miss(f) : C.miss(f)}; }
    case 'fresh': { const A = buildReq(s.a); return {text:A.text, test:f => A.test(f) && !s.ids.includes(f.id), miss:f => s.ids.includes(f.id) ? "you've already given me that one" : A.miss(f)}; }
  }
}
const CUTS = [1600, 1620, 1640, 1660, 1680, 1700, 1720, 1740, 1760, 1780, 1800, 1820, 1850, 1880, 1900, 1920, 1940, 1960, 1980, 2000];
function eraSpec(f) {
  const r = rng(), e = eraOf(f);
  if (e <= 7) {
    if (r < 0.2) { const c = CUTS.filter(x => x > f.year && x - f.year <= 25); if (c.length) return {k:'before', v:c[0]}; }
    if (r > 0.8) { const c = CUTS.filter(x => x <= f.year && f.year - x <= 40); if (c.length) return {k:'after', v:c[c.length - 1]}; }
    return {k:'decade', v:periodOf(f.year, 'decade')};
  }
  /* Older fragments are asked for by century (and the oldest sometimes by millennium); cut points are round hundreds, never year 0. */
  if (r < 0.2) { const c = Math.ceil((f.year + 1) / 100) * 100; if (c !== 0) return {k:'before', v:c}; }
  if (r > 0.8) { const c = Math.floor(f.year / 100) * 100; if (c !== 0) return {k:'after', v:c}; }
  const u = e >= 10 && rng() < 0.25 ? 'millennium' : 'century';
  return {k:u, v:periodOf(f.year, u)};
}
const nounsOf = f => [{k:'deck', v:f.deck}, ...f.tags.filter(t => TAG_NOUN[t]).map(t => ({k:'tag', v:t}))];
/* Rules that switch on in one chapter and stay on after it. */
const since = flag => ERAS.slice(0, S.chapter).some(e => e[flag]);
function genSpec(f, compound) {
  const quals = [eraSpec(f), {k:'region', v:f.region}];
  if (compound) { const a = pick(nounsOf(f));
    /* From Chapter 7, some shoppers want three things at once: a theme, a place and a time. */
    if (since('threeProps') && rng() < 0.45 && !(a.v === 'space' && f.region === 'Space')) return {k:'and', a, b:{k:'region', v:f.region}, c:eraSpec(f)};
    return {k:'and', a, b:pick(quals.filter(q => !(a.v === 'space' && q.v === 'Space')))}; }
  return rng() < 0.5 ? pick(quals) : pick(nounsOf(f));
}
function themedSpec(ev, f) {
  if (rng() < 0.4) return ev;
  if (ev.k === 'deck' || ev.k === 'tag') return {k:'and', a:ev, b:pick([eraSpec(f), {k:'region', v:f.region}].filter(q => !(ev.v === 'space' && q.v === 'Space')))};
  return {k:'and', a:pick(nounsOf(f)), b:ev};
}

/* ---------- state ---------- */
const KEY = 'moments-and-co-anim-v1';
function newGame() {
  return {v:5, chapter:1, chapterStart:1, day:1, hours:0, slots:5, slotsBought:0, owned:JSON.parse(JSON.stringify(START)), alloc:{L:2, W:1, S:1, P:1, A:0, E:0, I:0, X:0},
    phase:'prep', modal:'intro', regs:Object.fromEntries(Object.keys(MC.ERA1.regulars).map(k => [k, 0])), metNow:[], regLog:{}, backlog:[], heard:{}, heardN:0, guests:[], regTurn:0, merchant:0, merchantCh:0,
    arch:{given:[], done:false}, perks:[], equipped:[], soldCount:{}, drawOrder:null, peek:null, peekUsed:false, watchUsed:false, lampUsed:false, lampFor:null, quill:null, quillUsed:false, crate:[],
    dayQueue:null, spyLooked:false, coinUsed:false, coinFor:null, astroUsed:false, finale:null, ending:null, historyPrice:null, endless:false, endlessFrom:null, shop:null, market:null, packReveal:null, detail:null, detailIdx:null, event:null};
}
function migrate(s) {
  if (s.v === 1) Object.assign(s, {v:2, watchUsed:false, lampUsed:false, lampFor:null, quill:null, quillUsed:false, crate:[]});
  /* v3: the stall grows only from the market (5 + up to 3 bought), and powers are chosen each morning. */
  if (s.v === 2) Object.assign(s, {v:3, slots:Math.min(s.slots, 5 + (s.slotsBought || 0)), equipped:[]});
  /* v4: the Ideas & Beliefs shelf (Chapter 5) and the Spyglass's look ahead at the day. */
  if (s.v === 3) Object.assign(s, {v:4, dayQueue:null, spyLooked:false});
  /* v5: the finale, the choice and endless mode. */
  if (s.v === 4) Object.assign(s, {v:5, finale:null, ending:null, historyPrice:null, endless:false, endlessFrom:null});
  /* Every shelf exists in every save, even ones that open later. */
  s.owned = s.owned || {}; s.alloc = s.alloc || {};
  for (const d of DECKS) { if (!Array.isArray(s.owned[d.id])) s.owned[d.id] = []; if (s.alloc[d.id] == null) s.alloc[d.id] = 0; }
  if (!Array.isArray(s.perks)) s.perks = [];
  if (!Array.isArray(s.equipped)) s.equipped = [];
  /* The family album: who has visited this chapter, and a note of each finished chapter's visits.
     Older saves only know this chapter's finished requests; earlier chapters have no note. */
  if (!Array.isArray(s.metNow)) s.metNow = Object.keys(s.regs || {}).filter(k => (s.regs[k] || 0) > 0);
  if (!s.regLog || typeof s.regLog !== 'object') s.regLog = {};
  /* Shoppers who come back: recent sales they may return about, and what they said, by fragment. */
  if (!Array.isArray(s.backlog)) s.backlog = [];
  if (!s.heard || typeof s.heard !== 'object') s.heard = {};
  if (typeof s.heardN !== 'number') s.heardN = 0;
  if (!Array.isArray(s.guests)) s.guests = [];
  return s;
}
/* lastPlayed is stamped on every save, so the next visit can tell whether the player has been away. */
function save() { try { S.lastPlayed = Date.now(); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v >= 1 && s.v <= 5 && s.owned) return migrate(s); } catch (e) {} return null; }

/* ---------- powers: every memory unlocks one; the counter holds 2 a day through Chapter 5, then 3 ---------- */
const PERKS = () => Object.fromEntries(ERAS.filter(e => e.memory.perk).map(e => [e.memory.perk, {id:e.memory.perk, name:e.memory.perkName, text:e.memory.perkText, short:e.memory.perkShort, ch:e.ch}]));
const perkSlots = () => S.chapter <= 5 ? 2 : 3;
const choosing = () => S.perks.length > perkSlots();
/* Is this power on the counter today? */
const has = p => S.perks.includes(p) && (!choosing() || S.equipped.includes(p));
function fillCounter() {
  /* A power just unlocked goes on the counter the next morning, so the player gets to try it. */
  if (S.newPerk) { S.equipped = [S.newPerk, ...(S.equipped || []).filter(p => p !== S.newPerk)]; S.newPerk = null; }
  S.equipped = (S.equipped || []).filter(p => S.perks.includes(p)).slice(0, perkSlots());
  for (const p of [...S.perks].reverse()) if (S.equipped.length < perkSlots() && !S.equipped.includes(p)) S.equipped.push(p);
}
function equip(p) {
  if (S.phase !== 'prep' || !S.perks.includes(p)) return;
  if (S.equipped.includes(p)) S.equipped = S.equipped.filter(x => x !== p);
  else if (S.equipped.length < perkSlots()) S.equipped.push(p);
  if (!has('quill')) S.quill = null;
  if (!has('peek')) S.peek = null;
  if (has('spyglass') && !S.dayQueue) prepSpyglass();
}

/* ---------- save codes: the whole shop as text to copy somewhere safe and paste back later ---------- */
const CODE_SKIP = ['drawOrder', 'shop', 'market', 'packReveal', 'packLandmark', 'coinFor', 'detail', 'detailIdx', 'peek', 'quill', 'event', 'modal', 'crate', 'dayQueue', 'spyLooked'];
function checksum(t) { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); }
function toB64(bytes) { let b = ''; for (let i = 0; i < bytes.length; i += 4096) b += String.fromCharCode.apply(null, bytes.subarray(i, i + 4096)); return btoa(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function fromB64(t) { const b = atob(t.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((t.length + 3) % 4)); return Uint8Array.from(b, c => c.charCodeAt(0)); }
const through = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
/* Save codes work in the morning and at the evening market; in the shop the day is still being written. */
const canCode = () => S.phase === 'prep' || S.phase === 'market';
async function makeCode() {
  const keep = {}; for (const k in S) if (!CODE_SKIP.includes(k)) keep[k] = S[k];
  const json = new TextEncoder().encode(JSON.stringify(keep));
  const zip = typeof CompressionStream === 'function', head = zip ? 'MC1' : 'MC0';
  const body = toB64(zip ? await through(json, new CompressionStream('deflate-raw')) : json);
  return `${head}.${body}.${checksum(head + body)}`;
}
async function readCode(text) {
  const t = String(text || '').replace(/\s+/g, ''), m = /^(MC[01])\.([A-Za-z0-9_-]+)\.([0-9a-z]+)$/.exec(t);
  if (!m) return {why:"That doesn't look like a Moments & Co. save code. It starts with MC1."};
  if (checksum(m[1] + m[2]) !== m[3]) return {why:'Part of the code seems to be missing or changed. Copy the whole block and try again.'};
  try {
    let bytes = fromB64(m[2]);
    if (m[1] === 'MC1') {
      if (typeof DecompressionStream !== 'function') return {why:"This browser is too old to open save codes. Try the latest Safari or Chrome."};
      bytes = await through(bytes, new DecompressionStream('deflate-raw'));
    }
    const s = JSON.parse(new TextDecoder().decode(bytes));
    if (!s || !s.owned || !Number.isInteger(s.chapter) || !(s.v >= 1)) return {why:"That code didn't open properly. Copy the whole block and try again."};
    if (s.v > 5 || s.chapter > ERAS.length) return {why:'That code comes from a newer version of the game. Reload the page and try again.'};
    return {ok:true, state:migrate(s)};
  } catch (e) { return {why:"That code didn't open properly. Copy the whole block and try again."}; }
}
/* Put a saved shop back: the morning of its day, or the evening market if that's where it was saved. */
function restore(state) {
  const at = state.phase;
  S = Object.assign(newGame(), state, {modal:null});
  if (at === 'market') { S.phase = 'market'; S.shop = null; genMarket(); }
  else startPrep();
  save();
}

/* ---------- chapters ---------- */
/* The family album: for each family, every ancestor met so far (oldest chapter last), with the thank-you
   lines the player earned. A chapter that ended before the album existed has no note: its ancestors count
   as met (they came through the shop) but their lines are left out rather than guessed. */
const FAMILY_ORDER = ['pol', 'sol', 'inv', 'ath', 'art', 'exp', 'sch'];
function families() {
  return FAMILY_ORDER.map(rid => {
    const people = [];
    let total = 0, surname = '', role = '';
    for (const e of ERAS) {
      const r = e.regulars[rid]; if (!r) continue;
      total++; surname = surname || r.name.split(' ').pop(); role = role || r.role;
      const past = e.ch < S.chapter || (e.ch === S.chapter && endlessOn()), now = e.ch === S.chapter && !endlessOn();
      let met = false, done = 0, known = true;
      if (past) { const log = S.regLog[e.ch]; if (log) { done = log.done[rid] || 0; met = done > 0 || log.met.includes(rid); } else { met = true; known = false; } }
      else if (now) { done = S.regs[rid] || 0; met = done > 0 || S.metNow.includes(rid); }
      if (!met) continue;
      people.push({ch:e.ch, name:r.name, from:r.from, look:r.look, known,
        thanks:known ? r.steps.slice(0, done).map(st => st.thanks) : [],
        hoping:now && done < r.steps.length ? r.steps[done].ask : null});
    }
    return {rid, surname, role, total, people};
  }).filter(f => f.people.length);
}
function logChapter() { if (!S.regLog[S.chapter]) S.regLog[S.chapter] = {done:{...S.regs}, met:[...(S.metNow || [])]}; }
function advanceChapter() {
  logChapter(); S.metNow = [];
  S.chapter++; S.chapterStart = S.day;
  const era = ERA(), crate = [], dec = f => goalTest(f, era);
  S.arch = {given:[], done:false}; S.regs = Object.fromEntries(regOrder().map(k => [k, 0])); S.regTurn = 0; S.merchantCh = 0;
  /* era.crateGoal caps how many of the Archivist's echoes come in the crate, so later chapters still take some finding. */
  let goalLeft = era.crateGoal == null ? Infinity : era.crateGoal;
  for (const d of unlocked()) {
    const pool = unowned().filter(f => f.deck === d.id);
    const fresh = shuffle(pool.filter(f => eraOf(f) === S.chapter)).sort((a, b) => dec(b) - dec(a)).filter(f => !dec(f) || goalLeft-- > 0);
    const older = shuffle(pool.filter(f => eraOf(f) < S.chapter));
    const take = d.ch === S.chapter ? [...fresh.slice(0, 3), ...older.slice(0, 3)] : fresh.slice(0, 2);
    take.forEach(f => { S.owned[f.deck].push(f.id); crate.push(f.id); });
  }
  const freshDeck = DECKS.find(d => d.ch === S.chapter);
  if (freshDeck) {
    { const big = unlocked().filter(d => d !== freshDeck).sort((x, y) => (S.alloc[y.id] || 0) - (S.alloc[x.id] || 0))[0]; if (big && S.alloc[big.id] > 0) S.alloc[big.id]--; }
    S.alloc[freshDeck.id] = (S.alloc[freshDeck.id] || 0) + 1;
  }
  S.crate = crate; S.modal = 'chapter';
}
/* Test shortcut: start fresh at the beginning of any chapter. */
function jumpTo(ch) {
  S = newGame(); S.modal = null;
  for (let k = 1; k < ch; k++) {
    S.day += 5; S.arch.done = true; S.perks.push(ERAS[k - 1].memory.perk);
    for (const f of shuffle(unowned()).slice(0, 8)) S.owned[f.deck].push(f.id);
    advanceChapter();
  }
  S.hours = 30 * (ch - 1); startPrep();
}

/* ---------- day flow ---------- */
function pickEvent() {
  const owned = ownedAll().map(id => FX[id]);
  const all = ERA().events.flatMap(e => e.regions ? e.regions.map(r => ({id:`food-${r}`, name:e.name.replace('{R}', r), color:e.color, desc:e.desc.split('{R}').join(REGION_NAME[r]), spec:{k:'region', v:r}})) : [e]);
  if (S.day === (S.chapterStart || 1)) return all[0];
  const ok = all.filter(e => e.id !== (S.event && S.event.id) && owned.filter(f => buildReq(e.spec).test(f)).length >= 3);
  const e = pick(ok.length ? ok : all);
  return {id:e.id, name:e.name, color:e.color, desc:e.desc, spec:e.spec};
}
const allocSum = () => DECKS.reduce((n, d) => n + (S.alloc[d.id] || 0), 0) + (S.alloc.X || 0);
const streetPool = () => ownedAll().filter(id => fitsStreet(FX[id]));
function startPrep() {
  fillCounter();
  S.phase = 'prep'; S.peek = null; S.peekUsed = false; S.watchUsed = false; S.lampUsed = false; S.lampFor = null; S.quill = null; S.quillUsed = false;
  S.detail = null; S.detailIdx = null; S.shop = null; S.dayQueue = null; S.spyLooked = false; S.coinUsed = false; S.coinFor = null; S.astroUsed = false;
  S.event = pickEvent();
  if (has('spyglass')) prepSpyglass();
  S.drawOrder = Object.fromEntries(DECKS.map(d => [d.id, shuffle(S.owned[d.id])]));
  S.drawOrder.X = shuffle(streetPool());
  for (const d of DECKS) S.alloc[d.id] = Math.min(S.alloc[d.id] || 0, S.owned[d.id].length);
  S.alloc.X = Math.min(S.alloc.X || 0, S.drawOrder.X.length);
  let over = allocSum() - S.slots;
  for (const k of ['X', ...DECKS.map(d => d.id).reverse()]) while (over > 0 && S.alloc[k] > 0) { S.alloc[k]--; over--; }
}
function upcomingRegulars() {
  const order = regOrder(), out = [];
  for (let i = 0; i < order.length && out.length < 2; i++) { const rid = order[(S.regTurn + i) % order.length]; if (endlessOn() ? MC.ENDLESS && MC.ENDLESS[rid] : (S.regs[rid] || 0) < REGS()[rid].steps.length) out.push(rid); }
  return out;
}
/* The day's line of customers. The regulars' turn moves on only when the shop opens,
   so the Spyglass can build the day early without skipping anyone. */
function buildQueue() {
  const order = regOrder(), ups = upcomingRegulars(), rid = ups[0] || null, rid2 = ups[1] || null;
  const last = rid2 || rid, turn = last ? (order.indexOf(last) + 1) % order.length : S.regTurn;
  if (S.day === 1 && S.chapter === 1) return {turn, queue:[{type:'seeker'}, {type:'browser'}, {type:'regular', rid}, {type:'seeker'}, {type:'archivist'}, {type:'regular', rid:rid2}, {type:'browser'}, {type:'seeker'}]};
  const q = [];
  if (rid) q.push({type:'regular', rid});
  if (rid2) q.push({type:'regular', rid:rid2});
  if (!S.arch.done) q.push({type:'archivist'});
  if (rng() < 0.75) q.push({type:'trader'});
  const specials = shuffle(q), fill = [], per = ERA().customers;
  while (specials.length + fill.length < per) fill.push({type: rng() < 0.4 ? 'browser' : 'seeker'});
  const spots = shuffle([1, 2, 3, 4, 5, 6]).slice(0, specials.length).sort((a, b) => a - b), out = [fill.shift()];
  for (let pos = 1; out.length < per; pos++) out.push(spots.includes(pos) ? specials.shift() : fill.shift() || specials.shift());
  const gk = nextGuest();
  if (gk) { const at = [2, 3, 1, 4, 5].find(i => out[i] && (out[i].type === 'seeker' || out[i].type === 'browser') && !out[i].pre); if (at != null) out[at] = {type:'seeker', guest:gk}; }
  const r = returner(); if (r) out.unshift({type:'back', r:{...r}});
  return {queue:out, turn};
}
/* Shoppers who come back (D-65): a day to three days after a sale, now and then, someone pops in first thing
   to say what the echo meant. A bonus visit on top of the day's customers: no sale, no hours.
   The very first one comes as soon as there's someone to come back; after that, about two days in five.
   Neighbors from down the street only come back while the window still shows their street. */
function returner() {
  const ok = (S.backlog || []).filter(r => S.day - r.d >= 1 && S.day - r.d <= 3 && (!r.loc || r.ch === S.chapter));
  const guest = ok.find(r => r.s); if (guest) return guest;
  if (!ok.length || (S.heardN > 0 && rng() >= 0.4)) return null;
  const warm = ok.filter(r => r.h >= 0);
  return pick(warm.length ? warm : ok);
}
/* A few quiet extras (D-67). Two neighbors visit once each, a couple of days apart, from day 3 on, in Chapters 1 to 5;
   on two days of the real year the calendar shows that date. */
function nextGuest() {
  const G = MC.SECRETS && MC.SECRETS.guests; if (!G || S.chapter > 5 || endlessOn() || S.day < 3 || S.day === S.chapterStart) return null;
  const seen = S.guests || [], last = seen[seen.length - 1];
  if (last && S.day - last.d < 2) return null;
  return Object.keys(G).find(k => !seen.some(g => g.k === k)) || null;
}
function specialDay() {
  const d = MC.now ? MC.now() : new Date(), D = MC.SECRETS && MC.SECRETS.days;
  return D ? D[`${d.getMonth() + 1}-${d.getDate()}`] || null : null;
}
function noteSale(c, f, wish) {
  S.backlog.push({d:S.day, ch:S.chapter, n:c.name, f:c.from, l:c.look, id:f.id, h:wish ? c.hint : -1, loc:!!c.local, ...(c.guest ? {s:c.guest} : {})});
  if (S.backlog.length > 8) S.backlog = S.backlog.slice(-8);
}
const backBody = r => r.s && MC.SECRETS.guests[r.s] ? MC.SECRETS.guests[r.s].back : r.h >= 0 && HINTS[r.h] && HINTS[r.h].back ? HINTS[r.h].back : MC.BACK.any[r.g] || MC.BACK.any[0];
/* What a shopper said when they came back about this fragment, for the collection. */
function heardOf(id) {
  const r = S.heard && S.heard[id];
  return r ? {who:`${r.n}, ${r.f}`, line:backBody(r)} : null;
}
/* The Spyglass: the day is set early, and the first two shoppers' requests are written in advance,
   leaning on the whole collection (the stall isn't drawn yet). */
function prepSpyglass() {
  const dq = buildQueue(), wares = ownedAll().map(id => FX[id]);
  let n = 0;
  for (const q of dq.queue) if (q.type === 'seeker' && !q.guest && n < 2) { q.pre = seekerSpec(wares); n++; }
  S.dayQueue = dq;
}
/* Shoppers are numbered as customers: someone coming back to say thanks doesn't count. */
const spyglassView = () => S.dayQueue && has('spyglass') ? S.dayQueue.queue.filter(q => q.type !== 'back').map((q, i) => q.pre ? {...q.pre, at:i + 1} : null).filter(Boolean) : [];
function openShop() {
  const stall = [], used = new Set(), put = id => { used.add(id); stall.push({id, sold:false}); };
  const alloc = {...S.alloc};
  if (S.quill && has('quill') && ownedAll().includes(S.quill)) {
    put(S.quill);
    const d = FX[S.quill].deck, k = alloc[d] > 0 ? d : ['X', ...DECKS.map(x => x.id)].sort((a, b) => (alloc[b] || 0) - (alloc[a] || 0))[0];
    alloc[k]--;
  }
  (S.drawOrder.X || []).filter(id => !used.has(id)).slice(0, alloc.X || 0).forEach(put);
  for (const d of DECKS) {
    const pool = S.drawOrder[d.id].filter(id => !used.has(id));
    for (let i = 0; i < (alloc[d.id] || 0); i++) { const id = pool[i] || shuffle(ownedAll()).find(x => !used.has(x)); if (id) put(id); }
  }
  const dq = S.dayQueue || buildQueue();
  if (!has('spyglass')) dq.queue.forEach(q => { delete q.pre; });
  S.regTurn = dq.turn; S.dayQueue = null;
  S.backlog = (S.backlog || []).filter(r => S.day - r.d <= 3);
  S.shop = {stall, queue:dq.queue, ci:0, cur:null, earned:0, tips:0, street:0, sales:0, brightened:[], gifts:[], soldOut:false, sealed:null};
  S.phase = 'shop'; S.detail = null;
  arrive();
}
const avail = () => S.shop.stall.map((w, i) => ({...w, i})).filter(w => !w.sold);
const hatsOf = y => { const i = y == null ? -1 : ERA_SPANS.findIndex(([a]) => y >= a); return (y > 2030 ? ['none', 'none', 'headband', 'beret'] : (ERAS[i] || ERA()).hats); };
function randomPerson() {
  /* Travelers dress for their own time, neighbors for the street outside (seekerSpec swaps the hat for them). */
  const from = pick(MC.FROMS);
  return {name:pick(MC.NAMES), from, look:{skin:pick(MC.SKIN), coat:pick(MC.COATS), hair:pick(MC.HAIR), hairStyle:pick(['short','short','long','bun','bob','pony']), hat:pick(hatsOf(personYear({from}))), hatColor:pick(MC.HATCOL), acc:pick(['none','none','none','glasses','glasses','scarf']), scarf:pick(MC.COATS)}};
}
/* The year a shopper comes from, read from "a baker from 1920s Paris" or "300s BCE"; locals give theirs. */
function personYear(c) {
  if (c.local) return ERA().local.year;
  const m = /(\d+)s( BCE)?/.exec(c.from || '');
  return m ? (m[2] ? -m[1] : +m[1]) : null;
}
const hintFitsTime = (h, y) => y == null || !h.since || y >= h.since || (h.orBefore != null && y < h.orBefore);
function chooseHint(spec, year) {
  const req = buildReq(spec), wares = avail().map(w => FX[w.id]), m = LIVE().filter(req.test);
  /* Only wishes that could come true, that add something the request doesn't already say, and that fit the shopper's time. */
  const allowed = HINTS.map((h, i) => i).filter(i => hintFitsTime(HINTS[i], year) && m.some(f => hintTest(HINTS[i], f)) && !m.every(f => hintTest(HINTS[i], f)));
  const good = allowed.filter(i => wares.some(f => req.test(f) && hintTest(HINTS[i], f)));
  /* The two planted wishes (D-67) fit only a few echoes, so when one fits, it usually comes up,
     most of all when an echo on the stall could make it come true. */
  const keen = allowed.filter(i => HINTS[i].ids), keenGood = keen.filter(i => good.includes(i));
  if (keenGood.length && rng() < 0.8) return pick(keenGood);
  if (keen.length && rng() < 0.3) return pick(keen);
  if (rng() > 0.4 || !allowed.length) return -1;
  return good.length && rng() < 0.75 ? pick(good) : pick(allowed);
}
function greeting() {
  const G = MC.GREET, t = S.shop.ci / S.shop.queue.length;
  return pick(rng() < 0.45 ? G.any : t < 0.34 ? G.morning : t < 0.72 ? G.afternoon : G.evening);
}
function arrive() {
  const sh = S.shop, q = sh.queue[sh.ci];
  const c = {type:q.type, tries:0, done:false, msg:'', note:'', pay:'', sel:null, key:`c${S.chapter}d${S.day}c${sh.ci}`};
  if (q.type === 'trader') {
    const pool = unowned();
    if (!pool.length) q.type = c.type = 'browser';
    else {
      /* The Compass: Marlowe brings two fragments, and you choose. */
      const two = has('compass') && pool.length > 1 ? shuffle(pool).slice(0, 2).map(f => f.id) : null;
      Object.assign(c, {name:MERCHANT.name, from:MERCHANT.from, look:{...MERCHANT.look, ...(ERA().merchantLook || {})}, habit:MERCHANT.habit, offer:two ? two[0] : pick(pool).id, offers:two});
    }
  }
  if (q.type === 'regular' && (!q.rid || !REGS()[q.rid] || !regStep(q.rid))) q.type = c.type = 'seeker';
  if (q.type === 'archivist' && S.arch.done) q.type = c.type = 'seeker';
  if (q.type === 'back' && !q.r) q.type = c.type = 'browser';
  if (c.type === 'back') {
    const r = q.r, i = S.backlog.findIndex(x => x.d === r.d && x.id === r.id && x.n === r.n);
    if (i >= 0) S.backlog.splice(i, 1);
    const g = r.h >= 0 || r.s ? -1 : Math.floor(rng() * MC.BACK.any.length);
    Object.assign(c, {name:r.n, from:r.f, look:r.l, echo:r.id, ago:Math.max(1, S.day - r.d), bh:r.h, bg:g, bs:r.s});
    S.heard[r.id] = {n:r.n, f:r.f, h:r.h, g, ...(r.s ? {s:r.s} : {})}; S.heardN = (S.heardN || 0) + 1;
  }
  if (c.type === 'browser') {
    const p = randomPerson(), y = personYear(p), rare = (MC.BROWSE_RARE || []).filter(l => !l.since || y == null || y >= l.since);
    Object.assign(c, p, {say:rare.length && rng() < 0.15 ? pick(rare).say : pick(MC.BROWSE)});
  } else if (c.type === 'seeker') {
    Object.assign(c, q.pre || seekerSpec(avail().map(x => FX[x.id])), {greet:greeting()});
    c.hint = c.spec.k === 'future' || c.spec.k === 'life' ? -1 : chooseHint(c.spec, personYear(c));
    const G = q.guest && MC.SECRETS.guests[q.guest];
    if (G) {
      /* A planted neighbor: their name and trade, from a time when their wish makes sense. */
      /* A neighbor from down the street when the street is recent enough; otherwise a traveler from 1850 on. */
      const loc = ERA().local, near = loc && loc.year >= 1850, ok = () => near ? c.local : !c.local && (personYear(c) ?? 2000) >= 1850;
      if (!q.pre) for (let k = 0; k < 30 && !ok(); k++) Object.assign(c, {local:false}, seekerSpec(avail().map(x => FX[x.id])));
      Object.assign(c, {name:G.name, guest:q.guest, hint:-1});
      if (c.local && loc) c.from = `${an(G.job)} ${G.job} from just down the street, ${yr(loc.year)}`;
      if (!S.guests.some(g => g.k === q.guest)) S.guests.push({k:q.guest, d:S.day});
    }

  } else if (c.type === 'regular') {
    const R = REGS()[q.rid];
    Object.assign(c, {rid:q.rid, name:R.name, from:R.from, look:R.look, habit:MC.HABITS[q.rid], step:S.regs[q.rid] || 0, spec:regStep(q.rid).spec, endless:endlessOn()});
    if (!endlessOn() && !S.metNow.includes(q.rid)) S.metNow.push(q.rid);
  } else if (c.type === 'archivist') {
    Object.assign(c, {name:'The Archivist', from:'an owl of no particular century', look:{owl:true}, spec:{k:'fresh', a:goalSpec(), ids:S.arch.given.slice()}});
  }
  /* On one day of the year (D-67) the day's first visitor says something first; never the owl, who told them. */
  const sd = specialDay();
  if (sd && sd.hello && !sh.hello && c.type !== 'archivist') { sh.hello = true; if (c.type === 'seeker') c.greet = sd.hello; else c.bday = sd.hello; }
  sh.cur = c; S.detail = null; S.detailIdx = null;
  c.line = speech(c);
}
/* A shopper and what they'll ask for, leaning on the given wares (the stall, or for the Spyglass the whole collection). */
function seekerSpec(w) {
  const o = randomPerson();
  const evReq = S.event && buildReq(S.event.spec), m = evReq ? w.filter(evReq.test) : [];
  if (S.event && rng() < 0.4 && (m.length || rng() < 0.5)) {
    const f = m.length ? pick(m) : pick(LIVE().filter(evReq.test));
    o.spec = themedSpec(S.event.spec, f); o.themed = true;
  } else {
    const f = w.length && rng() < 0.8 ? pick(w) : pick(LIVE());
    const d = S.day - (S.chapterStart || 1) + 1 + (S.chapter - 1) * 2;
    o.spec = genSpec(f, d >= 3 && rng() < (d >= 5 ? 0.4 : 0.25));
  }
  const loc = ERA().local;
  if (loc && rng() < 0.35) {
    const job = pick(loc.jobs);
    o.from = `${an(job)} ${job} from just down the street, ${yr(loc.year)}`; o.local = true; o.look.hat = pick(ERA().hats);
    const born = loc.year - 20 - Math.floor(rng() * 30);
    const rel = shuffle([{k:'future', v:loc.year}, {k:'life', v:loc.year, b:born}]).find(sp => w.some(buildReq(sp).test));
    if (rel && rng() < 0.6) { o.spec = rel; o.themed = false; }
    /* Neighbors only know their own past: anything they name by year or theme has to have happened by their time. */
    else for (let k = 0; k < 6 && !knownBy(o.spec, loc.year); k++) {
      const past = w.filter(f => f.year <= loc.year), f = past.length && rng() < 0.8 ? pick(past) : pick(LIVE().filter(f => f.year <= loc.year));
      o.spec = genSpec(f, false); o.themed = false;
    }
    if (!knownBy(o.spec, loc.year)) { o.spec = {k:'future', v:loc.year}; o.themed = false; }
  }
  return o;
}
const laterThan = (sp, y) => sp.k === 'and' ? laterThan(sp.a, y) || laterThan(sp.b, y) || (!!sp.c && laterThan(sp.c, y)) : ['decade', 'century', 'millennium', 'before', 'after'].includes(sp.k) && sp.v > y;
const knownBy = (sp, y) => sp.k === 'future' || sp.k === 'life' || (!laterThan(sp, y) && LIVE().some(f => f.year <= y && buildReq(sp).test(f)));
function speech(c) { const s = speechBody(c); return c.bday ? `${c.bday} ${s}` : s; }
function speechBody(c) {
  if (c.type === 'browser') return c.say;
  if (c.type === 'back') return `${c.ago > 1 ? MC.BACK.hello.n : MC.BACK.hello[1]} ${backBody({h:c.bh, g:c.bg, s:c.bs})}`;
  if (c.type === 'seeker') { const q = buildReq(c.spec); return `${c.greet}${q.pre ? ' ' + q.pre : ''} Have you got ${q.text}?${c.hint >= 0 ? ' ' + HINTS[c.hint].wish : c.guest ? ' ' + MC.SECRETS.guests[c.guest].wish : ''}`; }
  if (c.type === 'regular') return c.endless ? MC.ENDLESS[c.rid].ask : REGS()[c.rid].steps[c.step].ask;
  if (c.type === 'trader') { const nm = id => `${FX[id].name.replace(/^The /, '')} (${yr(FX[id].year)})`, L = endlessOn() && S.ending && MC.ENDLESS_MERCHANT ? MC.ENDLESS_MERCHANT[S.ending] : ERA().merchant, line = endlessOn() ? pick(L) : L[Math.min(S.merchantCh || 0, L.length - 1)];
    return c.offers ? line.replace(/\{o\},?/, `${nm(c.offers[0])}, or my ${nm(c.offers[1])},`) : line.replace('{o}', nm(c.offer)); }
  if (c.type === 'archivist') { const g = ERA().goal; return S.arch.given.length === 0 ? ERA().archivist
    : `Hoo, hello again. Another echo from ${goalLabel()}, if you have one? A different one, please. That will make ${S.arch.given.length + 1} of ${g.n}.`; }
  return '';
}
function findFit(req) { const w = avail().find(w => req.test(FX[w.id])); return w ? FX[w.id] : null; }
function sell(w) {
  const f = FX[w.id], bonus = fitsStreet(f) ? 2 : 0, coin = has('bronze') && S.coinFor === S.shop.ci ? 2 : 1, pay = (worth(f) + bonus) * coin;
  S.shop.lastCoin = coin > 1; if (coin > 1) S.coinFor = null;
  S.shop.street += bonus; S.shop.lastBonus = bonus;
  w.sold = true; S.soldCount[f.id] = (S.soldCount[f.id] || 0) + 1;
  if (S.soldCount[f.id] % 3 === 0 && S.soldCount[f.id] <= 3 * shineCap()) S.shop.brightened.push(f.id);
  S.shop.sales++; S.shop.earned += pay; S.hours += pay;
  return pay;
}
function giveGift(deck) {
  const pool = unowned().filter(f => f.deck === deck).sort((a, b) => b.value - a.value);
  if (!pool.length) return null;
  const g = pick(pool.filter(f => f.value === pool[0].value));
  S.owned[g.deck].push(g.id); S.shop.gifts.push(g.id); return g;
}
/* Every action returns what happened, so the scene can react. */
function act(a, arg) {
  const sh = S.shop, c = sh && sh.cur;
  switch (a) {
    case 'sel': {
      const i = +arg; S.detail = sh.stall[i].id; S.detailIdx = i;
      if (!c.done && c.type !== 'browser' && c.type !== 'back' && !sh.stall[i].sold) c.sel = c.sel === i ? null : i;
      return {kind:'select'}; }
    case 'ring': {
      /* Browsers leave the ware under the Wax Seal alone. */
      const av = avail().filter(x => !(has('seal') && x.i === sh.sealed)), lean = av.filter(x => fitsStreet(FX[x.id]));
      if (!av.length) { c.done = true; c.msg = 'Nothing quite for me today. Lovely shop, though.'; return {kind:'declined'}; }
      const w = lean.length && rng() < 0.5 ? pick(lean) : pick(av), ware = sh.stall[w.i], pay = sell(ware);
      c.done = true; c.bought = w.i; S.detail = ware.id; S.detailIdx = w.i;
      c.msg = `They picked ${FX[ware.id].name} (${yr(FX[ware.id].year)}).`; c.pay = `+${hrs(pay)}` + (sh.lastBonus ? ' incl. street bonus' : '') + (sh.lastCoin ? ', doubled by the Bronze Coin' : '');
      return {kind:'sold', slot:w.i, gain:pay}; }
    case 'offer': {
      if (c.sel === null) return null;
      const slot = c.sel, ware = sh.stall[slot], f = FX[ware.id], req = buildReq(c.spec);
      c.sel = null;
      if (!req.test(f)) {
        c.tries++; c.msg = `Oh, it's lovely, but ${req.miss(f)}.`;
        if (c.tries >= 2) {
          c.done = true; c.msg += ' ' + (c.type === 'seeker' ? pick(MC.LEAVE) : "No rush. I'll come back another day.");
          const fit = findFit(req); if (fit) c.note = `Your ${fit.name} (${yr(fit.year)}) would have fit.`;
          return {kind:'gaveup', slot};
        }
        return {kind:'miss', slot};
      }
      const pay = sell(ware); let tip = 0;
      if (c.type === 'seeker' && (c.guest || c.hint >= 0 && hintTest(HINTS[c.hint], f))) { tip = 2; S.hours += 2; sh.earned += 2; sh.tips += 2; }
      c.done = true; c.sold = slot; c.pay = `+${hrs(pay)}` + (sh.lastBonus ? ' incl. street bonus' : '') + (sh.lastCoin ? ', doubled by the Bronze Coin' : '') + (tip ? ` · +${hrs(tip)} tip` : '');
      const out = {kind:'sold', slot, tip:!!tip, gain:pay + tip};
      if (c.type === 'seeker' && c.guest) { c.msg = `${MC.SECRETS.guests[c.guest].thanks} Here's a little extra.`; noteSale(c, f, false); }
      else if (c.type === 'seeker') {
        const y = personYear(c), puns = (MC.PUNS || []).filter(j => !j.since || y == null || y >= j.since);
        c.msg = pick(MC.THANKS) + (tip ? ` ${HINTS[c.hint].tip} Here's a little extra.` : '') + (puns.length && rng() < 0.12 ? ' ' + pick(puns).say : '');
        noteSale(c, f, !!tip); }
      if (c.type === 'regular' && c.endless) c.msg = MC.ENDLESS[c.rid].thanks;
      else if (c.type === 'regular') {
        const R = REGS()[c.rid], st = R.steps[c.step];
        S.regs[c.rid]++; c.msg = st.thanks;
        if (st.gift) { const g = giveGift(R.deck); if (g) c.gift = `A gift from ${R.name.split(' ')[0]}: ${g.name} (${yr(g.year)}) joins your ${DK[g.deck].short} shelf.`; }
      }
      if (c.type === 'archivist') {
        S.arch.given.push(f.id);
        const g = ERA().goal, n = S.arch.given.length, m = ERA().memory;
        c.memLine = m.lines[Math.min(n, m.lines.length) - 1];
        c.msg = n >= g.n ? 'Hoo. That is the last one. Close your eyes a moment...' : `Hoo. Splendid. ${n} of ${g.n}. Something stirs...`;
        out.memory = n;
        if (n >= g.n) { S.arch.done = true; if (m.perk && !S.perks.includes(m.perk)) { S.perks.push(m.perk); S.newPerk = m.perk; } S.codeNudge = true; S.modal = 'memory'; out.memoryDone = true;
          /* The last chapter's memory leads to the finale. */
          if (ERA().finale && !S.finale) S.finale = 'ask'; }
      }
      return out; }
    case 'hearback': {
      if (!c || c.type !== 'back' || c.done) return null;
      c.done = true; c.msg = pick(MC.BACK.bye);
      return {kind:'heard'}; }
    case 'decline': {
      if (c && c.type === 'back') return act('hearback');
      c.done = true; c.sel = null;
      if (c.type === 'trader') { c.msg = 'Suit yourself. Another time.'; return {kind:'declined'}; }
      c.msg = c.type === 'seeker' ? pick(MC.DECLINE) : "No rush. I'll come back another day.";
      const fit = findFit(buildReq(c.spec)); if (fit) c.note = `Your ${fit.name} (${yr(fit.year)}) would have fit.`;
      return {kind:'declined'}; }
    case 'swap': {
      if (c.sel === null) return null;
      const slot = c.sel, gave = FX[sh.stall[slot].id], got = FX[c.offer];
      S.owned[gave.deck] = S.owned[gave.deck].filter(id => id !== gave.id);
      S.owned[got.deck].push(got.id);
      sh.stall[slot] = {id:got.id, sold:false}; if (sh.sealed === slot) sh.sealed = null;
      S.merchant++; S.merchantCh = (S.merchantCh || 0) + 1; c.done = true; c.sel = null; S.detail = got.id; S.detailIdx = slot;
      c.msg = `A pleasure. ${gave.name} goes with me, and ${got.name} is on your stall now.`;
      return {kind:'swapped', slot}; }
    case 'haggle':
      if (has('bronze') && !S.coinUsed && c && !c.done && c.type !== 'trader' && c.type !== 'back') { S.coinUsed = true; S.coinFor = sh.ci; return {kind:'haggle'}; }
      return null;
    case 'pickoffer':
      if (c && c.offers && !c.done && c.offers.includes(arg)) { c.offer = arg; return {kind:'select'}; }
      return null;
    case 'seal': {
      const i = +arg, w = sh.stall[i]; if (!has('seal') || !w || w.sold) return null;
      sh.sealed = sh.sealed === i ? null : i; S.detail = w.id; S.detailIdx = i; if (c && c.sel === i && c.type === 'browser') c.sel = null;
      return {kind:sh.sealed === i ? 'sealed' : 'unsealed', slot:i}; }
    case 'lamp':
      if (has('lamp') && !S.lampUsed && c && !c.done && c.spec) { S.lampUsed = true; S.lampFor = sh.ci; return {kind:'lamp'}; }
      return null;
    case 'redraw': {
      const i = +arg, old = sh.stall[i]; if (!has('watch') || !old || old.sold || S.watchUsed) return null;
      const inStall = new Set(sh.stall.map(w => w.id));
      let pool = S.owned[FX[old.id].deck].filter(id => !inStall.has(id)); if (!pool.length) pool = ownedAll().filter(id => !inStall.has(id));
      if (!pool.length) return null;
      sh.stall[i] = {id:pick(pool), sold:false}; S.watchUsed = true; S.detail = sh.stall[i].id; if (c.sel === i) c.sel = null;
      return {kind:'redraw', slot:i}; }
    case 'next': {
      sh.ci++;
      if (sh.ci >= sh.queue.length) { S.modal = 'summary'; S.phase = 'closed'; return {kind:'closed'}; }
      if (!avail().length) { sh.soldOut = true; S.modal = 'summary'; S.phase = 'closed'; return {kind:'closed'}; }
      arrive(); return {kind:'next'}; }
  }
  return null;
}
function genMarket() {
  const pool = shuffle(unowned()), n = has('astrolabe') ? 5 : 4;
  const hint = !S.arch.done && pool.find(f => goalTest(f));
  S.market = {singles:(hint ? [hint, ...pool.filter(f => f !== hint)] : pool).slice(0, n).map(f => f.id), hint:hint ? hint.id : null};
}
/* ---------- the finale: the first market, the choice, and the shop that stays open ---------- */
/* Seeing the first market starts endless mode the next morning. The price of your history is set once, a few days' trading away. */
function seeFinale() {
  if (!S.endless) logChapter();
  if (!S.historyPrice) S.historyPrice = Math.ceil((Math.max(0, S.hours) + 150) / 10) * 10;
  if (!S.endless) { S.endless = true; S.endlessFrom = S.day + 1; }
  if (S.finale === 'ask') S.finale = 'seen';
}
function choose(kind) {
  if (S.ending) return false;
  if (kind === 'buy') { if (S.hours < S.historyPrice) return false; S.hours -= S.historyPrice; S.ending = 'bought'; }
  else if (kind === 'keep') S.ending = 'kept';
  else return false;
  S.finale = 'done'; return true;
}
/* The Astrolabe: once a day, turn it for a fresh set of singles at the market. */
function turnAstrolabe() { if (S.phase !== 'market' || !has('astrolabe') || S.astroUsed) return false; S.astroUsed = true; genMarket(); return true; }
const eraPackPool = n => unowned().filter(f => eraOf(f) === n);
function buy(kind, arg) {
  if (kind === 'single') {
    const f = FX[arg], p = price(f.value); if (S.hours < p) return;
    S.hours -= p; S.owned[f.deck].push(f.id); S.market.singles = S.market.singles.filter(id => id !== arg);
  } else if (kind === 'pack' || kind === 'era') {
    const pool = kind === 'pack' ? unowned().filter(f => f.deck === arg) : eraPackPool(+arg);
    if (S.hours < packPrice() || !pool.length) return;
    S.hours -= packPrice(); let got = shuffle(pool).slice(0, 3); S.packLandmark = null;
    /* From Chapter 6, a sealed pack always holds a landmark: one of the most famous fragments. */
    if (kind === 'pack' && since('landmarkPacks')) { const lm = got.find(f => f.value >= 8) || shuffle(pool.filter(f => f.value >= 8))[0]; if (lm) { got = [lm, ...got.filter(f => f !== lm)].slice(0, 3); S.packLandmark = lm.id; } }
    got.forEach(f => S.owned[f.deck].push(f.id));
    S.market.singles = S.market.singles.filter(id => !got.some(f => f.id === id));
    S.packReveal = got.map(f => f.id); S.modal = 'pack';
  } else if (kind === 'slot') {
    const p = SLOT_PRICES[S.slotsBought]; if (p === undefined || S.hours < p) return;
    S.hours -= p; S.slots++; S.slotsBought++;
  }
}
function archive(id) { const d = FX[id].deck; if (S.owned[d].length > 3) S.owned[d] = S.owned[d].filter(x => x !== id); }

MC.rules = {DK, LIB, FX, ERAS, ERA_SPANS, ERA, REGS, SLOT_PRICES, price, packPrice, hrs, shine, worth, ownedAll, unlocked, LIVE, unowned, fitsStreet, buildReq, eraOf, eraLabel, eraPackPool,
  newGame, save, load, startPrep, allocSum, upcomingRegulars, openShop, avail, speech, act, genMarket, buy, archive, pickEvent, streetPool, shuffle, advanceChapter, jumpTo,
  PERKS, perkSlots, choosing, has, equip, canCode, makeCode, readCode, restore, spyglassView, migrate, since, families, heardOf, buildQueue, specialDay,
  yr, periodOf, periodLabel, goalSpec, goalLabel, goalTest, turnAstrolabe, endlessOn, seeFinale, choose,
  get S() { return S; }, set S(v) { S = v; }, setRng(f) { rng = f; }};
})();
