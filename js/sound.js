/* Sound for Moments & Co., made in code with Web Audio: no sound files, nothing to license.
   Every moment that should make a sound calls MC.Sound.cue(name). Round 1 (Dec 1) gives every cue
   a short sound effect; the quiet era music (ERA.mood) is in music.js (round 2, D-73).
   - Phones only allow sound after a tap, so the audio starts on the player's first tap.
   - The menu sets the level: off, soft (the default) or normal. It's remembered on the device.
   - On an iPhone, the ring/silent switch also silences web sound.
   - Nothing in the game is signalled by sound alone.
   All tuned sounds sit in C major pentatonic (C D E G A), so they never clash. */
(function () {
const MC = window.MC = window.MC || {};
const CUES = {
  bell: 'the shop door bell as a customer comes in',
  talk: 'a soft murmur as a speech bubble pops',
  select: 'a light tap as a ware is picked up',
  sold: 'a warm chime as the echo floats up',
  tip: 'a little sparkle on top of a sale',
  miss: 'a gentle "hmm", never a buzzer',
  declined: 'a soft shrug',
  swapped: 'a page turn as Marlowe trades',
  owlHop: 'a flutter as the owl hops down',
  motes: 'a rising shimmer as an echo flies into the memory picture',
  memory: "a memory comes back (a short music-box tune)",
  calendar: 'a page tearing off the calendar in the morning',
  open: 'the sign turning to Open',
  close: 'the sign turning to Closed, the street going quiet',
  coin: 'buying at the market',
  pack: 'a pack being opened',
  lamp: 'the gas lamp lighting',
  watch: 'the pocket watch being wound',
  quill: 'a quill scratching',
  spyglass: 'a brass spyglass sliding open',
  seal: 'warm wax pressed under a seal',
  haggle: 'a bronze coin spinning on the counter',
  astrolabe: 'the brass rings of an astrolabe turning',
  finale: 'the first market: the oldest, simplest version of the tune, on a plucked string',
  ledger: 'a ledger closing, or left open',
  credits: 'the end credits (the music-box tune in full; with Music on, the whole song plays instead)',
  landmark: 'a bright flourish as a landmark comes out of a pack',
  equip: 'a keepsake set on the counter',
  window: 'the window opening onto a new era',
};

/* ---------- notes and instruments ---------- */
const NOTE = {C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11};
const hz = n => { const m = /^([A-G])(\d)$/.exec(n); return 440 * 2 ** ((NOTE[m[1]] + (+m[2] + 1) * 12 - 69) / 12); };
const noiseCache = new WeakMap();
function noiseBuf(c) {
  let b = noiseCache.get(c);
  if (!b) { b = c.createBuffer(1, Math.floor(c.sampleRate * 2), c.sampleRate); const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; noiseCache.set(c, b); }
  return b;
}
/* A gain envelope: silent, quick rise to `peak`, then a smooth fall over `dur`. */
function env(c, t, a, peak, dur) {
  const g = c.createGain();
  g.gain.value = 0;  /* silent before the sound starts, so no sample slips out at full volume */
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + dur);
  return g;
}
/* A plain tone. o: type, v (peak), a (attack), to (glide target), glide, lp (low-pass cutoff). */
function tone(c, out, t, f, dur, o = {}) {
  const osc = c.createOscillator(), a = o.a || 0.004, g = env(c, t, a, o.v || 0.1, dur);
  osc.type = o.type || 'sine';
  osc.frequency.setValueAtTime(f, t);
  if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide || dur));
  let node = osc;
  if (o.lp) { const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = o.lp; osc.connect(lp); node = lp; }
  node.connect(g); g.connect(out);
  osc.start(t); osc.stop(t + a + dur + 0.05);
}
/* A small brass bell: a few inharmonic partials, the higher ones dying away first. */
function bell(c, out, t, f, dur = 1.1, v = 0.08) {
  [[1, 1], [2, 0.45], [2.76, 0.3], [5.4, 0.12], [8.93, 0.05]].forEach(([r, k], i) => tone(c, out, t, f * r, dur / (1 + i * 0.7), {v: v * k, a: 0.002}));
}
/* A music-box tine: a pure note with a quick, bright overtone. */
function tine(c, out, t, f, dur = 1.3, v = 0.09) {
  tone(c, out, t, f, dur, {v, a: 0.002});
  tone(c, out, t, f * 4, dur * 0.25, {v: v * 0.18, a: 0.001});
}
/* A soft plucked string: a triangle wave whose brightness falls as it rings. */
function pluck(c, out, t, f, dur = 1.4, v = 0.12) {
  const osc = c.createOscillator(), lp = c.createBiquadFilter(), g = env(c, t, 0.003, v, dur);
  osc.type = 'triangle'; osc.frequency.value = f;
  lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 8, t); lp.frequency.exponentialRampToValueAtTime(f * 1.5, t + dur * 0.5);
  osc.connect(lp); lp.connect(g); g.connect(out);
  osc.start(t); osc.stop(t + dur + 0.05);
}
/* Filtered noise: paper, wings, quills, wax. o: type, f, to, q, v, a. */
function hiss(c, out, t, dur, o = {}) {
  const src = c.createBufferSource(), flt = c.createBiquadFilter(), a = o.a || 0.004, g = env(c, t, a, o.v || 0.08, dur);
  src.buffer = noiseBuf(c);
  flt.type = o.type || 'bandpass'; flt.Q.value = o.q || 1;
  flt.frequency.setValueAtTime(o.f || 2000, t);
  if (o.to) flt.frequency.exponentialRampToValueAtTime(o.to, t + a + dur);
  src.connect(flt); flt.connect(g); g.connect(out);
  src.start(t, Math.random() * 1.2, a + dur + 0.1);
}
const click = (c, out, t, f = 1800, v = 0.12) => { hiss(c, out, t, 0.025, {f, q: 4, v}); tone(c, out, t, f / 2.6, 0.04, {v: v * 0.35}); };
const thump = (c, out, t, f = 110, v = 0.25, dur = 0.16) => tone(c, out, t, f, dur, {v, to: f * 0.55, glide: dur});
const run = (notes, gap, fn) => (c, out, t) => notes.forEach((n, i) => fn(c, out, t + i * gap, hz(n), i));

/* The shop's little tune: the memory phrase, and its longer form for the credits. */
const TUNE = ['E5', 'G5', 'A5', 'G5', 'E5', 'D5', 'C5'];
const TUNE_LONG = [...TUNE, 'D5', 'E5', 'G5', 'E5', 'D5', 'C5'];

/* ---------- the cues ---------- */
const SFX = {
  bell(c, out, t) { ['E6', 'C6', 'E6', 'C6'].forEach((n, i) => bell(c, out, t + i * 0.085, hz(n), 0.9, 0.058 * (1 - i * 0.2))); },
  talk(c, out, t) { tone(c, out, t, 392, 0.07, {v: 0.045, to: 440, lp: 1400}); tone(c, out, t + 0.09, 330, 0.08, {v: 0.035, to: 392, lp: 1400}); },
  select(c, out, t) { click(c, out, t, 1900, 0.22); },
  sold: run(['C6', 'E6', 'G6'], 0.075, (c, out, t, f) => bell(c, out, t, f, 1.1, 0.06)),
  tip: run(['G6', 'C7', 'E7', 'G7'], 0.045, (c, out, t, f) => bell(c, out, t, f, 0.5, 0.025)),
  miss(c, out, t) { tone(c, out, t, 247, 0.3, {type: 'triangle', v: 0.09, a: 0.03, to: 220, lp: 900}); tone(c, out, t + 0.2, 220, 0.3, {type: 'triangle', v: 0.06, a: 0.03, to: 208, lp: 800}); },
  declined(c, out, t) { tone(c, out, t, 392, 0.12, {v: 0.06, lp: 1500}); tone(c, out, t + 0.13, 330, 0.18, {v: 0.05, lp: 1500}); },
  swapped(c, out, t) { hiss(c, out, t, 0.26, {f: 1200, to: 3500, q: 0.8, a: 0.04, v: 0.14}); hiss(c, out, t + 0.24, 0.07, {f: 900, q: 1, v: 0.08}); },
  owlHop(c, out, t) { for (let i = 0; i < 4; i++) hiss(c, out, t + i * 0.055, 0.05, {f: 480 + i * 70, q: 1.5, v: 0.22 - i * 0.03}); },
  motes(c, out, t) {
    ['C6', 'D6', 'E6', 'G6', 'A6', 'C7'].forEach((n, i) => bell(c, out, t + i * 0.07, hz(n), 0.8, 0.026));
    hiss(c, out, t, 0.6, {type: 'bandpass', f: 4500, to: 8000, q: 2, a: 0.3, v: 0.025});
  },
  memory(c, out, t) { TUNE.forEach((n, i) => tine(c, out, t + i * 0.3 + (i === TUNE.length - 1 ? 0.12 : 0), hz(n), i === TUNE.length - 1 ? 1.8 : 1.2, 0.08)); },
  calendar(c, out, t) { hiss(c, out, t, 0.05, {type: 'highpass', f: 2500, q: 0.7, a: 0.002, v: 0.1}); hiss(c, out, t + 0.06, 0.13, {type: 'highpass', f: 2200, to: 4000, q: 0.7, a: 0.004, v: 0.08}); },
  open(c, out, t) { click(c, out, t, 1500, 0.1); bell(c, out, t + 0.05, hz('E6'), 0.7, 0.05); },
  close(c, out, t) { click(c, out, t, 1200, 0.1); tone(c, out, t + 0.08, hz('G4'), 0.4, {v: 0.05, lp: 1200}); tone(c, out, t + 0.28, hz('E4'), 0.6, {v: 0.045, lp: 1000}); },
  coin(c, out, t) { bell(c, out, t, 2349, 0.28, 0.04); bell(c, out, t + 0.06, 2794, 0.32, 0.032); },
  pack(c, out, t) { hiss(c, out, t, 0.3, {f: 2500, q: 0.6, a: 0.05, v: 0.07}); tone(c, out, t + 0.28, 620, 0.07, {v: 0.07, to: 300}); },
  lamp(c, out, t) { hiss(c, out, t, 0.45, {type: 'lowpass', f: 200, to: 1400, a: 0.15, v: 0.12}); tone(c, out, t, 165, 0.8, {v: 0.05, a: 0.2}); },
  watch(c, out, t) { for (let i = 0; i < 6; i++) hiss(c, out, t + i * 0.07, 0.015, {type: 'highpass', f: 3500 + i * 200, q: 2, v: 0.1}); },
  quill(c, out, t) { hiss(c, out, t, 0.17, {f: 4500, q: 3, a: 0.02, v: 0.1}); hiss(c, out, t + 0.22, 0.13, {f: 5000, q: 3, a: 0.02, v: 0.08}); },
  spyglass(c, out, t) { hiss(c, out, t, 0.33, {f: 700, to: 2600, q: 2, a: 0.05, v: 0.07}); bell(c, out, t + 0.36, 2093, 0.2, 0.03); },
  seal(c, out, t) { thump(c, out, t, 120, 0.2, 0.18); hiss(c, out, t + 0.03, 0.14, {type: 'lowpass', f: 700, v: 0.05}); },
  haggle(c, out, t) {
    let at = 0, gap = 0.13;
    for (let i = 0; i < 9; i++) { bell(c, out, t + at, 2500 + (i % 2) * 120, 0.16, 0.022 + i * 0.002); at += gap; gap *= 0.8; }
    thump(c, out, t + at + 0.02, 300, 0.05, 0.06);
  },
  astrolabe(c, out, t) {
    bell(c, out, t, hz('C5'), 1.6, 0.05); bell(c, out, t + 0.12, hz('G5'), 1.4, 0.04);
    for (let i = 0; i < 3; i++) hiss(c, out, t + 0.3 + i * 0.05, 0.012, {type: 'highpass', f: 4000, q: 2, v: 0.06});
  },
  finale: run(['C4', 'E4', 'G4', 'A4', 'G4', 'E4', 'C4'], 0.45, (c, out, t, f, i) => pluck(c, out, t, f, i === 6 ? 2.2 : 1.3, 0.11)),
  ledger(c, out, t) { thump(c, out, t, 100, 0.22, 0.2); hiss(c, out, t, 0.1, {type: 'lowpass', f: 900, v: 0.07}); },
  credits(c, out, t) { TUNE_LONG.forEach((n, i) => tine(c, out, t + i * 0.34 + (i === TUNE_LONG.length - 1 ? 0.15 : 0), hz(n), i === TUNE_LONG.length - 1 ? 2.2 : 1.2, 0.08)); },
  landmark(c, out, t) { ['C5', 'E5', 'G5', 'C6', 'E6'].forEach((n, i) => bell(c, out, t + i * 0.06, hz(n), 1, 0.045)); SFX.tip(c, out, t + 0.3); },
  equip(c, out, t) { click(c, out, t, 1600, 0.08); bell(c, out, t + 0.03, hz('A5'), 0.5, 0.04); },
  window(c, out, t) {
    hiss(c, out, t, 0.9, {type: 'lowpass', f: 300, to: 3500, a: 0.4, v: 0.09});
    ['C5', 'E5', 'G5'].forEach((n, i) => bell(c, out, t + 0.6 + i * 0.05, hz(n), 1.6, 0.04));
  },
};

/* ---------- the player's setting and the audio graph ---------- */
const PREF_KEY = 'moments-and-co-sound';
const LEVELS = {off: 0, soft: 0.5, normal: 1};
let level = 'soft';
try { const v = localStorage.getItem(PREF_KEY); if (v in LEVELS) level = v; } catch (e) {}
let ctx = null, fx = null, mix = null;
const lastAt = {}, recent = [];
/* The music steps back for these, for this many seconds. */
const DUCK = {memory: 3.6, finale: 4.6, credits: 5.6, landmark: 1.2, window: 1.4};

/* A gentle compressor keeps several sounds at once from getting harsh. */
function chain(c, dest) {
  const comp = c.createDynamicsCompressor();
  comp.threshold.value = -16; comp.knee.value = 10; comp.ratio.value = 4; comp.attack.value = 0.003; comp.release.value = 0.25;
  comp.connect(dest);
  return comp;
}
function ensure() {
  if (ctx && ctx.state !== 'closed') return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try { ctx = new AC(); } catch (e) { ctx = null; return null; }
  mix = chain(ctx, ctx.destination); fx = ctx.createGain(); fx.gain.value = LEVELS[level]; fx.connect(mix);
  return ctx;
}
/* Phones only let a page make sound from inside a tap. So the audio is set up on the first tap (never at
   page load), and every tap wakes it from any paused state: iPhones use "interrupted" as well as "suspended",
   for example after the phone locks or a call comes in. A one-sample silent sound inside the tap finishes
   unlocking audio on iPhones. */
let primed = false;
function wake() {
  if (level === 'off') return;
  const c = ensure();
  if (!c) return;
  if (c.state !== 'running') c.resume().catch(() => {});
  if (!primed) {
    try { const src = c.createBufferSource(); src.buffer = c.createBuffer(1, 1, c.sampleRate); src.connect(c.destination); src.start(0); primed = true; } catch (e) {}
  }
}
['pointerup', 'touchend', 'click', 'keydown'].forEach(ev => addEventListener(ev, wake, {passive: true}));
document.addEventListener('visibilitychange', () => {
  if (!ctx) return;
  if (document.hidden) ctx.suspend().catch(() => {});
  /* Coming back to the page: try to resume; if the phone refuses without a tap, the next tap does it. */
  else if (level !== 'off') ctx.resume().catch(() => {});
});

function play(name, force) {
  const fn = SFX[name];
  if (!fn || level === 'off') return;
  /* Ordinary cues never set up the audio themselves: before the first tap they are simply silent. */
  const c = force ? ensure() : (ctx && ctx.state !== 'closed' ? ctx : null);
  if (!c) return;
  const go = () => {
    const now = c.currentTime;
    if (!force && lastAt[name] && now - lastAt[name] < 0.06) return;
    lastAt[name] = now;
    if (DUCK[name] && MC.Music) MC.Music.duck(DUCK[name]);
    try { fn(c, fx, now + 0.01); } catch (e) {}
  };
  if (c.state === 'running') go();
  /* Only a tap may wake the audio, so only the sampler and the menu's setting wait for it. */
  else if (force) c.resume().then(go).catch(() => {});
}

const LABELS = {bell: 'Door bell', talk: 'Speech', select: 'Pick a ware', sold: 'Sale', tip: 'Tip', miss: 'Not quite', declined: 'No thanks',
  swapped: 'Trade', owlHop: 'Owl hops', motes: 'Echo to memory', memory: 'Memory tune', calendar: 'Calendar', open: 'Open sign',
  close: 'Closed sign', coin: 'Market buy', pack: 'Pack', landmark: 'Landmark', equip: 'Keepsake', window: 'New era', lamp: 'Gas Lamp',
  watch: 'Pocket Watch', quill: 'Quill', spyglass: 'Spyglass', seal: 'Wax Seal', haggle: 'Bronze Coin', astrolabe: 'Astrolabe',
  finale: 'First market', ledger: 'Ledger', credits: 'Credits'};
MC.Sound = {
  CUES, LABELS, mood: null,
  get level() { return level; },
  LEVELS: Object.keys(LEVELS),
  setLevel(l) {
    if (!(l in LEVELS)) return;
    level = l;
    try { localStorage.setItem(PREF_KEY, l); } catch (e) {}
    if (fx) fx.gain.value = LEVELS[l];
    if (ctx) { if (l === 'off') ctx.suspend().catch(() => {}); else ctx.resume().catch(() => {}); }
  },
  cue(name) {
    if (!CUES[name]) return;
    recent.push(name); if (recent.length > 60) recent.shift();
    play(name, false);
  },
  /* The sampler: play one cue on demand. */
  hear(name) { wake(); play(name, true); },
  setMood(name) {
    if (name === this.mood) return;
    this.mood = name;
    if (MC.Music) MC.Music.setMood(name);
  },
  recent: () => recent.slice(),
  /* For music.js: the running audio, where to plug in, and the shared noise. Null until a tap has started it. */
  graph: () => ctx && ctx.state === 'running' && mix ? {ctx, out: mix} : null,
  noise: noiseBuf,
  /* For tools/test_sound.py: render one cue offline and measure it. */
  async measure(name, seconds = 4) {
    const rate = 44100, OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const c = new OAC(1, rate * seconds, rate);
    SFX[name](c, chain(c, c.destination), 0.01);
    const d = (await c.startRendering()).getChannelData(0);
    let peak = 0, at = 0, sum = 0, last = 0, bad = 0;
    for (let i = 0; i < d.length; i++) { const x = d[i]; if (!Number.isFinite(x)) bad++; const ax = Math.abs(x); if (ax > peak) { peak = ax; at = i; } sum += x * x; if (ax > 0.001) last = i; }
    return {peak: +peak.toFixed(3), at: +(at / rate).toFixed(3), rms: +Math.sqrt(sum / Math.max(1, last)).toFixed(4), length: +(last / rate).toFixed(2), bad};
  },
};
})();
