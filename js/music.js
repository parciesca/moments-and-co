/* Quiet background music for each era, made in code like the sound effects: no files, nothing to license (D-73).
   - It's composed as it plays, a bar at a time, so it never loops exactly and never runs out.
   - Every note is in the same scale as the sound effects (C major pentatonic: C D E G A), so nothing clashes.
   - The melody underneath is the Bell family's tune. It grows through history just as it does in their stories: one
     note in the oldest chapters (none at all until the lyre finds it), then two, three, four, five, half a tune, and the whole of it by the time you're home.
   - The menu's Music setting (Off, Soft, Normal) is separate from Sound, and Sound: Off silences both.
   - It follows the same phone rules as sound.js: it starts only after a tap, and pauses when the page is hidden. */
(function () {
const MC = window.MC = window.MC || {};
const S = MC.Sound;
const mf = m => 440 * 2 ** ((m - 69) / 12);

/* ---------- instruments ---------- */
/* A real plucked string, worked out sample by sample (Karplus-Strong): a burst of noise circling a short loop and
   softening as it goes. Made once per note and kept. o: bright 0-1, decay seconds, pos (where it's plucked). */
const strings = new WeakMap();
function stringBuf(c, m, o) {
  let mem = strings.get(c); if (!mem) strings.set(c, mem = new Map());
  const id = m + '|' + o.name; if (mem.has(id)) return mem.get(id);
  const soft = Math.min(.86, o.soft + Math.max(0, m - 52) * .011);  /* high strings lose their brightness more slowly, or they'd die at once */
  const rate = c.sampleRate, f = mf(m), n = Math.max(2, Math.ceil(rate / f + .5)), len = Math.floor(rate * o.len), b = c.createBuffer(1, len, rate), d = b.getChannelData(0), loop = new Float32Array(n);
  let lp = 0; for (let i = 0; i < n; i++) { lp += (Math.random() * 2 - 1 - lp) * o.bright; loop[i] = lp; }
  const k = Math.max(1, Math.floor(n * o.pos)), src = loop.slice(); let mean = 0;
  for (let i = 0; i < n; i++) { loop[i] = src[i] - src[(i + n - k) % n]; mean += loop[i]; } mean /= n;
  for (let i = 0; i < n; i++) loop[i] -= mean;
  const fall = 10 ** (-3 / (f * o.len * .92)); let p = 0, peak = 0;
  for (let i = 0; i < len; i++) { const q = (p + 1) % n, v = loop[p]; d[i] = v; loop[p] = (loop[p] * soft + loop[q] * (1 - soft)) * fall; p = q; if (Math.abs(v) > peak) peak = Math.abs(v); }
  /* Even loudness from note to note: matched on the first tenth of a second, not the loudest single sample. */
  let sum = 0; const head = Math.floor(rate * .1); for (let i = 0; i < head; i++) sum += d[i] * d[i];
  const gain = Math.min(.24 / (Math.sqrt(sum / head) || 1), .95 / (peak || 1));
  const tail = Math.floor(rate * .08); for (let i = 0; i < len; i++) d[i] = d[i] * gain * (i < 60 ? i / 60 : 1) * (i > len - tail ? (len - i) / tail : 1);
  const r = {b, rate: f * (n - 1 + soft) / rate};  /* the loop is a little shorter than n samples; this puts the note exactly in tune */ mem.set(id, r); return r;
}
const STRING = {
  lute: {name: 'lute', bright: .45, len: 2.8, pos: .22, soft: .5}, oud: {name: 'oud', bright: .3, len: 2.3, pos: .16, soft: .5}, lyre: {name: 'lyre', bright: .5, len: 3.4, pos: .4, soft: .55},
  harpsichord: {name: 'hpsi', bright: .95, len: 2.4, pos: .09, soft: .62}, bass: {name: 'bass', bright: .16, len: 2, pos: .3, soft: .5}, guitar: {name: 'gtr', bright: .36, len: 3, pos: .25, soft: .5},
};
const string = kind => (c, out, t, m, dur, v) => { const s = stringBuf(c, m, STRING[kind]), n = c.createBufferSource(), g = c.createGain(); n.buffer = s.b; n.playbackRate.value = s.rate; g.gain.setValueAtTime(v, t); n.connect(g); g.connect(out); n.start(t); };
/* A held note: o.wave, o.a (attack), o.r (release), o.lp (brightness, times the note), o.vib (vibrato), o.breath. */
const held = o => (c, out, t, m, dur, v) => {
  const f = mf(m), osc = c.createOscillator(), lp = c.createBiquadFilter(), g = c.createGain(), end = t + Math.max(dur, o.a + .05);
  osc.type = o.wave; osc.frequency.value = f; lp.type = 'lowpass'; lp.frequency.value = Math.min(9000, f * o.lp); lp.Q.value = .3;
  g.gain.value = 0; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + o.a); g.gain.setValueAtTime(v * .92, Math.max(t + o.a, end - .02)); g.gain.setTargetAtTime(0, end, o.r / 3);
  osc.connect(lp); lp.connect(g); g.connect(out); osc.start(t); osc.stop(end + o.r * 2);
  if (o.vib) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 4.8; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * o.vib, t + Math.min(.9, dur * .7)); l.connect(lg); lg.connect(osc.frequency); l.start(t); l.stop(end + o.r * 2); }
  if (o.breath) { const n = c.createBufferSource(), bp = c.createBiquadFilter(), ng = c.createGain(); n.buffer = S.noise(c); n.loop = true; bp.type = 'bandpass'; bp.frequency.value = f * 2; bp.Q.value = 2.5; ng.gain.value = 0; ng.gain.setValueAtTime(0, t); ng.gain.linearRampToValueAtTime(v * o.breath, t + .05); ng.gain.setTargetAtTime(v * o.breath * .3, t + .08, .12); ng.gain.setTargetAtTime(0, end, .06); n.connect(bp); bp.connect(ng); ng.connect(out); n.start(t); n.stop(end + .4); }
};
/* A struck note that rings and fades: partials as [ratio, level, how much faster it fades]. */
const struck = (parts, ring, a = .003) => (c, out, t, m, dur, v) => { const f = mf(m); for (const [r, k, q] of parts) { const osc = c.createOscillator(), g = c.createGain(), d = ring * (60 / m) / q; osc.frequency.value = f * r; g.gain.value = 0; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * k, t + a); g.gain.exponentialRampToValueAtTime(.00005, t + a + d); osc.connect(g); g.connect(out); osc.start(t); osc.stop(t + a + d + .02); } };
const PLAY = {
  lute: string('lute'), oud: string('oud'), lyre: string('lyre'), harpsichord: string('harpsichord'), bass: string('bass'), guitar: string('guitar'),
  epiano: struck([[1, 1, 1], [2, .22, 1.6], [3, .06, 2.4], [7, .05, 9]], 2.4), piano: struck([[1, 1, 1], [2, .42, 1.5], [3, .2, 2.1], [4, .1, 2.8], [5, .05, 3.6]], 2.1), box: struck([[1, 1, 1], [4, .16, 4], [6.3, .05, 7]], 1.9, .001),
  bell: struck([[1, 1, 1], [2, .5, 1.2], [2.76, .3, 1.6], [5.4, .1, 3]], 4.5, .004),
  fiddle: held({wave: 'sawtooth', a: .11, r: .22, lp: 3.4, vib: .006}), clarinet: held({wave: 'triangle', a: .05, r: .12, lp: 5, vib: .004, breath: .06}), recorder: held({wave: 'triangle', a: .04, r: .1, lp: 3, vib: .004, breath: .16}),
  ney: held({wave: 'sine', a: .09, r: .25, lp: 6, vib: .009, breath: .5}), aulos: held({wave: 'sawtooth', a: .07, r: .18, lp: 2.6, vib: .005}),
  pad: held({wave: 'triangle', a: 1.3, r: 1.6, lp: 2.4}), organ: held({wave: 'sawtooth', a: .5, r: .7, lp: 1.7}),
  drum: (c, out, t, m, dur, v) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(128, t); o.frequency.exponentialRampToValueAtTime(74, t + .16); g.gain.value = 0; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .005); g.gain.exponentialRampToValueAtTime(.00005, t + .42); o.connect(g); g.connect(out); o.start(t); o.stop(t + .45); },
  tek: (c, out, t, m, dur, v) => noise(c, out, t, 2100, 1.4, .05, v), brush: (c, out, t, m, dur, v) => noise(c, out, t, 5200, .6, .17, v), jingle: (c, out, t, m, dur, v) => noise(c, out, t, 8200, 3, .09, v),
};
function noise(c, out, t, f, q, d, v) { const n = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); n.buffer = S.noise(c); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.00005, t + .008 + d); n.connect(b); b.connect(g); g.connect(out); n.start(t, Math.random()); n.stop(t + d + .05); }

/* ---------- the tune, and what each era plays ---------- */
const TUNE = [76, 79, 81, 79, 76, 74, 72], BRIDGE = [74, 76, 79, 76, 74, 72];
const CH = {C: [48, 55, 60, 64, 67], A: [45, 52, 57, 60, 64], G: [43, 50, 55, 62, 67], D: [50, 57, 62, 67, 69], E: [52, 57, 64, 69, 72], Ad: [45, 52, 57, 64, 69]};
/* gain: evens the eras out, so no chapter is louder than another; bpm; beats in a bar; chords, one a bar; comp: the accompaniment's bars as [beat, chord note, loudness];
   lead: who plays the family's tune, an octave shift, and how loud; tune: how many notes the family knows before
   and after the musician adds to it, and on which visit (the second, unless it says); hits: soft percussion; pad: a held chord underneath. */
const MOODS = {
  'main-street': {bpm: 78, beats: 4, chords: 'C A D G C A D C', comp: ['epiano', .05, [[[0, 0, 1], [1, 2, .6], [1.5, 3, .7], [2.5, 4, .6]], [[0, 0, 1], [1.5, 2, .6], [2, 3, .7], [3, 2, .5]], [[0, 1, .9], [.5, 2, .5], [2, 4, .7], [3.5, 3, .5]]]], bass: ['bass', .075, [[0, 0, 1], [2.5, 1, .55]]], pad: ['pad', .011], lead: ['guitar', 0, .075], answer: ['epiano', .04], tune: [13, 13]},
  'jazz-age': {gain: 0.9, bpm: 92, beats: 4, swing: .16, chords: 'C A D G C A D C', comp: ['piano', .03, [[[1.5, 2, .8], [1.5, 3, .8], [1.5, 4, .7]], [[1, 2, .7], [1, 3, .7], [2.5, 3, .8], [2.5, 4, .7]], [[3.5, 2, .7], [3.5, 4, .7]], []]], bass: ['bass', .1, [[0, 0, 1], [1, 1, .6], [2, 2, .75], [3, 1, .6]]], hits: [['brush', .014, [1, 3]], ['brush', .006, [0, 1.5, 2, 3.5]]], lead: ['clarinet', -12, .036], answer: ['piano', .036], tune: [7, 13, 1]},
  gaslight: {bpm: 100, beats: 3, chords: 'C C A A D D G C', comp: ['piano', .024, [[[1, 2, .8], [1, 3, .8], [2, 2, .6], [2, 3, .6]], [[1, 2, .8], [1, 4, .7], [2, 3, .6]], [[1, 3, .7], [2, 2, .5]]]], bass: ['piano', .04, [[0, 0, 1]]], pad: ['organ', .006], lead: ['box', 0, .05], answer: ['piano', .034], tune: [7, 7]},
  'printers-row': {gain: 1.7, bpm: 84, beats: 4, chords: 'C A G C D A G C', comp: ['harpsichord', .042, [[[0, 0, 1], [.5, 2, .6], [1, 3, .7], [1.5, 4, .6], [2, 3, .7], [3, 2, .6]], [[0, 0, 1], [1, 2, .7], [2, 3, .7], [2.5, 4, .6], [3, 3, .6]], [[0, 1, .9], [1, 3, .6], [2, 2, .7]]]], bass: ['bass', .05, [[0, 0, 1], [2, 1, .5]]], lead: ['fiddle', -12, .021], answer: ['harpsichord', .04], tune: [4, 5, 1]},
  'canal-market': {gain: 1.4, bpm: 92, beats: 3, chords: 'A A C G A D G A', comp: ['lute', .066, [[[0, 0, 1], [.5, 2, .6], [1, 3, .7], [2, 4, .6]], [[0, 0, 1], [1, 2, .6], [1.5, 3, .6], [2, 2, .5]], [[0, 1, .9], [2, 3, .6]]]], pad: ['organ', .005], lead: ['recorder', 0, .024], answer: ['lute', .07], tune: [3, 4]},
  'workshop-street': {gain: 1.55, bpm: 88, beats: 4, chords: 'D A C G D A G D', comp: ['lute', .064, [[[0, 0, 1], [1, 2, .7], [1.5, 3, .6], [2, 1, .7], [3, 4, .6]], [[0, 0, 1], [.5, 2, .5], [1, 3, .7], [2.5, 2, .6]], [[0, 0, .9], [2, 3, .7]]]], hits: [['drum', .035, [0]], ['jingle', .006, [1, 2.5]]], lead: ['recorder', 0, .021], answer: ['lute', .068], tune: [2, 3]},
  caravanserai: {bpm: 138, beats: 6, chords: 'Ad Ad D Ad G Ad D Ad', comp: ['oud', .08, [[[0, 0, 1], [2, 2, .6], [3, 1, .8], [5, 3, .5]], [[0, 0, 1], [1, 2, .5], [2, 3, .6], [3, 2, .7]], [[0, 0, .9], [3, 1, .6], [4, 2, .5]]]], hits: [['drum', .06, [0, 3.98]], ['tek', .014, [2, 5]]], lead: ['ney', -12, .034], answer: ['oud', .08], tune: [1, 2]},
  'paper-market': {gain: 1.2, bpm: 72, beats: 4, chords: 'Ad Ad G Ad Ad D G Ad', comp: ['oud', .078, [[[0, 0, 1], [1.5, 2, .6], [2, 3, .7]], [[0, 0, 1], [1, 1, .6], [2.5, 2, .6], [3, 4, .5]], [[0, 0, .9]]]], pad: ['pad', .008], hits: [['drum', .03, [0]]], lead: ['ney', 0, .026], answer: ['oud', .08], tune: [1, 1]},
  forum: {gain: 1.6, bpm: 76, beats: 4, chords: 'Ad E Ad D Ad E G Ad', comp: ['lyre', .06, [[[0, 0, 1], [.5, 1, .7], [1, 2, .7], [1.5, 3, .6]], [[0, 0, 1], [1, 2, .6], [2, 3, .6], [3, 2, .5]], [[0, 1, .8], [2, 4, .5]]]], pad: ['pad', .007], lead: ['aulos', -12, .017], answer: ['lyre', .062], tune: [1, 1]},
  euphrates: {gain: 1.5, bpm: 63, beats: 4, chords: 'Ad Ad Ad D Ad Ad G Ad', comp: ['lyre', .06, [[[0, 0, 1], [2, 2, .6]], [[0, 0, 1], [1.5, 1, .5], [2, 2, .6]], [[0, 0, .9]]]], pad: ['pad', .009], hits: [['drum', .045, [0]]], lead: ['lyre', 0, .085], answer: ['lyre', .055], tune: [0, 1]},
};
const LABELS = {'main-street': '1945 to today', 'jazz-age': 'Jazz age', gaslight: 'Gaslight', 'printers-row': "Printers’ Row", 'canal-market': 'Canal market', 'workshop-street': 'Florence', caravanserai: 'Caravanserai', 'paper-market': 'Baghdad', forum: 'The forum', euphrates: 'By the river'};
const PENTA = [57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84];

/* How much of the tune the family has by now. */
function notesKnown(mood) {
  const d = MOODS[mood], s = MC.rules && MC.rules.S;
  if (!s) return d.tune[0];
  if (s.finale === 'done') return 13;
  const ch = Object.keys(MOODS).indexOf(mood) + 1;
  return s.chapter === ch && ((s.regs || {}).art || 0) < (d.tune[2] || 2) ? d.tune[0] : d.tune[1];
}
/* One bar, as a list of [seconds from the bar line, instrument, note, seconds long, loudness, left-right]. */
function bar(d, i, known, night) {
  const beat = 60 / d.bpm, ch = CH[d.chords.split(' ')[i % 8]], sec = Math.floor(i / 8), at = i % 8, out = [], R = Math.random;
  const w = b => (b + (d.swing && b % 1 === .5 ? d.swing : 0)) * beat + (R() - .5) * .012, vel = () => .88 + R() * .24, pick = a => a[Math.floor(R() * a.length)];
  const thin = night ? .55 : 1;
  const [ci, cv, pats] = d.comp; for (const [b, n, k] of pick(pats)) if (R() < (b ? .55 + .45 * thin : 1)) out.push([w(b), ci, ch[n], beat, cv * k * vel(), -.25]);
  if (d.bass) for (const [b, n, k] of d.bass[2]) if (b === 0 || R() < thin) out.push([w(b), d.bass[0], ch[n] - (ch[n] > 50 ? 12 : 0), beat, d.bass[1] * k * vel(), 0]);
  if (d.pad && i % 2 === 0) for (const n of [1, 3]) out.push([0, d.pad[0], ch[n], beat * d.beats * 2 - .5, d.pad[1], n === 1 ? -.4 : .4]);
  if (d.hits && !night) for (const [h, v, bs] of d.hits) for (const b of bs) if (R() < .86) out.push([w(b), h, 0, 0, v * vel(), .15]);
  /* The tune, in two sections out of three, from the first bar; then a short answer. */
  if (at === 0 && sec % 3 !== 2) {
    const [who, up, v] = d.lead, step = d.beats === 6 ? 2 : 1, line = known > 7 ? [...TUNE, null, ...BRIDGE] : TUNE.slice(0, known);
    let b = 0; line.forEach((m, k) => { const last = k === line.length - 1 || line[k + 1] === null, len = m === null ? 1 : last ? 3 : 1; if (m !== null) out.push([w(b * step) + .02, who, m + up, len * step * beat * .92, v * vel(), .2]); b += len; });
    if (known <= 2) line.forEach((m, k) => out.push([w((d.beats === 6 ? 12 : 8) + k * step) + .02, who, m + up, (k === line.length - 1 ? 4 : 1) * step * beat * .92, v * .7 * vel(), .2]));
  } else if ((at === 5 || (at === 2 && known < 5)) && R() < (night ? .4 : .75)) {
    const [who, v] = d.answer; let k = PENTA.indexOf(pick([69, 72, 74, 76])), b = pick([0, .5, 1]);
    for (let n = 3 + Math.floor(R() * 3); n > 0; n--) { out.push([w(b), who, PENTA[k], beat, v * (.7 + R() * .3), .3]); b += pick([.5, .5, 1, 1.5]) * (d.beats === 6 ? 2 : 1); k = Math.max(4, Math.min(10, k + pick([-2, -1, -1, 1, 1]))); if (b > d.beats * 1.6) break; }
  }
  return out;
}
/* The end credits: the tune's whole journey in under a minute. One note on a lyre by the river, then each family
   member's instrument with the notes they added, until the shop's music box and everyone else play it through. */
function song() {
  const out = [], q = .5, add = (b, who, m, len, v, pan = 0) => out.push([b * q, who, m, len * q, v, pan]);
  const pads = (b, n, len) => CH[n].slice(1, 4).forEach((m, i) => add(b, 'pad', m, len, .011, (i - 1) * .4));
  const line = (b, notes, who, up, v, pan) => notes.forEach((m, i) => add(b + i, who, m + up, i === notes.length - 1 ? 2.6 : .95, v, pan));
  add(0, 'lyre', 76, 4, .11); add(0, 'lyre', 52, 4, .06); add(4, 'lyre', 76, 4, .09); add(4, 'lyre', 57, 4, .05);
  line(8, TUNE.slice(0, 2), 'ney', 0, .034, .2); add(8, 'oud', 45, 2, .08, -.2); add(10, 'oud', 57, 2, .05, -.2);
  line(13, TUNE.slice(0, 3), 'recorder', 0, .028, -.2); add(13, 'lute', 48, 2, .07, .2); add(14, 'lute', 60, 2, .05, .2); add(15, 'lute', 64, 2, .05, .2);
  line(19, TUNE.slice(0, 4), 'lute', 0, .085, .2); add(19, 'lute', 45, 2, .06, -.2); add(21, 'lute', 57, 2, .05, -.2);
  line(26, TUNE.slice(0, 5), 'fiddle', -12, .026, -.2); ['harpsichord'].forEach(h => [48, 60, 64, 67, 64].forEach((m, i) => add(26 + i, h, m, 1, .035, .25)));
  line(34, TUNE, 'piano', 0, .055, .1); [48, 45, 50, 43].forEach((m, i) => add(34 + i * 2, 'piano', m, 2, .04, -.1));
  const full = [...TUNE], at = 45, ch = ['C', 'A', 'D', 'G', 'C', 'A', 'D', 'G', 'C', 'A', 'D', 'C'];
  ch.forEach((n, i) => { const b = at + i * 4; if (i % 2 === 0) pads(b, n, 8); add(b, 'bass', CH[n][0] - (CH[n][0] > 48 ? 12 : 0), 2, .08); add(b + 2.5, 'bass', CH[n][1] - 12, 1, .045); [[0, 2], [1, 3], [1.5, 4], [2.5, 3], [3, 2]].forEach(([k, j]) => add(b + k, 'guitar', CH[n][j], 1, .042, -.3)); });
  line(at, full, 'box', 0, .055, .2); line(at + 10, BRIDGE, 'clarinet', -12, .034, .1);
  line(at + 20, full, 'box', 0, .055, .2); line(at + 20, full, 'fiddle', -12, .018, -.25); line(at + 30, BRIDGE, 'box', 0, .05, .2); line(at + 30, BRIDGE, 'clarinet', -12, .026, -.1);
  line(at + 40, [76, 79, 81, 79], 'box', 0, .045, .2); add(at + 44, 'box', 76, 1, .04, .2); add(at + 45.2, 'box', 74, 1, .036, .2); add(at + 46.8, 'box', 72, 5, .05, .2); pads(at + 47, 'C', 7); add(at + 47, 'bass', 36, 4, .08); add(at + 47, 'lyre', 64, 5, .05, -.2); add(at + 49, 'lyre', 76, 5, .07, 0);
  return out.sort((a, b) => a[0] - b[0]);
}

/* ---------- playing it ---------- */
const PREF = 'moments-and-co-music', LEVELS = {off: 0, soft: .55, normal: 1};
let level = 'soft'; try { const v = localStorage.getItem(PREF); if (v in LEVELS) level = v; } catch (e) {}
let vol = null, volCtx = null, cur = null, want = null, preview = null, night = false;
/* A small room for the music to sit in. */
function room(c, dest) {
  const len = Math.floor(c.sampleRate * 1.7), b = c.createBuffer(2, len, c.sampleRate), v = c.createConvolver(), wet = c.createGain(), dry = c.createGain(), into = c.createGain();
  for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let lp = 0; for (let i = 0; i < len; i++) { const k = i / len; lp += (Math.random() * 2 - 1 - lp) * (.5 - .4 * k); d[i] = lp * (1 - k) ** 3.2; } }
  v.buffer = b; wet.gain.value = .3; dry.gain.value = .9; into.connect(dry); into.connect(v); v.connect(wet); dry.connect(dest); wet.connect(dest); return into;
}
function voice(c, dest, dark) { const g = c.createGain(), lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = dark ? 2400 : 7500; lp.Q.value = .2; g.connect(lp); lp.connect(dest); return {g, lp, pans: new Map()}; }
function put(c, vo, t0, ev) { const [at, who, m, len, v, pan] = ev, t = Math.max(t0 + at, c.currentTime + .005); let p = vo.pans.get(pan); if (!p) { if (c.createStereoPanner) { p = c.createStereoPanner(); p.pan.value = pan; p.connect(vo.g); } else p = vo.g; vo.pans.set(pan, p); } PLAY[who](c, p, t, m, len, v); }
function start(c, mood) { const vo = voice(c, vol, night); vo.g.gain.value = 0; vo.g.gain.setValueAtTime(0, c.currentTime); vo.g.gain.linearRampToValueAtTime((MOODS[mood] && MOODS[mood].gain) || 1, c.currentTime + 2.2); cur = {mood, vo, next: c.currentTime + .3, i: 0, song: mood === 'credits' ? song() : null}; }
function stop(c, secs = 1.6) { if (!cur) return; const {vo} = cur, t = c.currentTime; vo.g.gain.cancelScheduledValues(t); vo.g.gain.setValueAtTime(vo.g.gain.value, t); vo.g.gain.linearRampToValueAtTime(0, t + secs); setTimeout(() => { try { vo.g.disconnect(); vo.lp.disconnect(); } catch (e) {} }, (secs + .3) * 1000); cur = null; }
/* Looks a second or so ahead and writes in the next bars. */
function tick() {
  const G = S.graph && S.graph(); if (!G) return; const c = G.ctx;
  if (volCtx !== c) { volCtx = c; cur = null; vol = c.createGain(); vol.gain.value = LEVELS[level]; const r = room(c, G.out); vol.connect(r); }
  const mood = level === 'off' || S.level === 'off' ? null : preview || want;
  if (cur && cur.mood !== mood) stop(c, cur.mood === 'credits' ? .8 : 1.6);
  if (!cur && mood && (MOODS[mood] || mood === 'credits')) start(c, mood);
  if (!cur) return;
  /* After a pause, pick up from now instead of rushing through what was missed. */
  if (cur.next < c.currentTime - .5) { if (cur.song) { const gap = c.currentTime - cur.next; if (gap > 90) { cur = null; return; } } else cur.next = c.currentTime + .1; }
  if (cur.song) { while (cur.i < cur.song.length && cur.next + cur.song[cur.i][0] < c.currentTime + 1.4) put(c, cur.vo, cur.next, cur.song[cur.i++]); if (cur.i >= cur.song.length && c.currentTime > cur.next + cur.song[cur.song.length - 1][0] + 6) { if (preview === 'credits') preview = null; else if (want === 'credits') want = back; cur = null; } return; }
  while (cur.next < c.currentTime + 1.4) { const d = MOODS[mood]; for (const ev of bar(d, cur.i, notesKnown(mood), night)) put(c, cur.vo, cur.next, ev); cur.i++; cur.next += d.beats * 60 / d.bpm; }
}
let back = null;
setInterval(tick, 250);

MC.Music = {
  MOODS, LABELS, LEVELS: Object.keys(LEVELS), notesKnown, song,
  get level() { return level; }, get playing() { return cur ? cur.mood : null; }, get sampling() { return preview; },
  setLevel(l) { if (!(l in LEVELS)) return; level = l; try { localStorage.setItem(PREF, l); } catch (e) {} if (vol) vol.gain.setTargetAtTime(LEVELS[l], volCtx.currentTime, .15); if (l === 'off') preview = null; tick(); },
  setMood(m) { back = m; if (want !== 'credits') want = m; },
  /* The evening market: the same music, darker and sparser. */
  setNight(n) { night = !!n; if (cur && volCtx) cur.vo.lp.frequency.setTargetAtTime(night ? 2400 : 7500, volCtx.currentTime, 1.2); },
  /* Step back while a memory's own tune plays. */
  duck(secs) { if (!vol || !volCtx) return; const t = volCtx.currentTime, v = LEVELS[level]; vol.gain.cancelScheduledValues(t); vol.gain.setTargetAtTime(v * .12, t, .12); vol.gain.setTargetAtTime(v, t + secs, .7); },
  /* The credits song plays while the credits are open. Returns false if music is off, so the short tune can play instead. */
  credits(on) { if (on && (level === 'off' || S.level === 'off' || !(S.graph && S.graph()))) return false; if (on) { want = 'credits'; tick(); } else if (want === 'credits') { want = back; tick(); } return true; },
  endSample() { if (preview) { preview = null; tick(); } },
  /* The hidden sampler. */
  hear(m) { preview = preview === m ? null : m; if (level === 'off' && preview) this.setLevel('soft'); preview = preview || null; tick(); return preview; },
  /* For tools/test_music.py: write out some bars without playing them, and render a stretch of music to measure it. */
  bars(mood, n, known, dark) { return Array.from({length: n}, (_, i) => bar(MOODS[mood], i, known, dark)); },
  test: (c, out, who, m, dur, v) => PLAY[who](c, out, .01, m, dur, v),
  async render(mood, secs = 24, known) {
    const rate = 44100, OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext, c = new OAC(2, rate * secs, rate), vo = voice(c, room(c, c.destination), false);
    vo.g.gain.value = (MOODS[mood] && MOODS[mood].gain) || 1;
    if (mood === 'credits') { for (const ev of song()) if (ev[0] < secs - .2) put(c, vo, .05, ev); }
    else { const d = MOODS[mood]; let t = .05, i = 0; while (t < secs - 1) { for (const ev of bar(d, i++, known ?? d.tune[1], false)) put(c, vo, t, ev); t += d.beats * 60 / d.bpm; } }
    return c.startRendering();
  },
};
})();
