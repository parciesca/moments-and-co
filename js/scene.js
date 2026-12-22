/* The shop stage: an SVG scene that stays on screen and animates.
   Round, bouncy characters (walk in, idle, react, family habits), the Archivist owl,
   life passing the window, glowing echoes, and the memory picture that fills in. */
(function () {
const MC = window.MC;
const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const cue = n => MC.Sound && MC.Sound.cue(n);
/* Art for Chapters 5 and on lives in js/artN.js, loaded before this file. Each registers here:
   scenes (the street through the window), vehicles (traffic), hats, memories (the picture in three parts). */
const ART = MC.Art = MC.Art || {};
for (const k of ['scenes', 'vehicles', 'hats', 'memories']) ART[k] = ART[k] || {};

/* ---------- colour helpers ---------- */
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
  const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
  return '#' + ((1 << 24) | (f(r) << 16) | (f(g) << 8) | f(b)).toString(16).slice(1);
}
function mix(a, b, t) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = s => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t);
  return '#' + ((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1);
}
const SKY = [[0,'#f6b98c','#fde6c4'],[0.45,'#8cc8e6','#e6f4f7'],[0.8,'#ec8f6e','#f8cca2'],[1,'#3d3768','#b97a8e']];
function sky(t) {
  for (let i = 1; i < SKY.length; i++) if (t <= SKY[i][0]) { const [t0, a0, b0] = SKY[i - 1], [t1, a1, b1] = SKY[i], u = (t - t0) / (t1 - t0); return [mix(a0, a1, u), mix(b0, b1, u)]; }
  return [SKY[3][1], SKY[3][2]];
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, u) => a + (b - a) * u;
const rand = (a, b) => a + Math.random() * (b - a);
const pickR = a => a[Math.floor(Math.random() * a.length)];

/* ---------- tiny animation engine ---------- */
const EASE = {lin:u => u, out:u => 1 - (1 - u) * (1 - u), in:u => u * u, io:u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2,
  back:u => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); }};
const tweens = [];
let now = 0;
function tw(obj, to, ms, ease = 'io') {
  return new Promise(res => tweens.push({obj, to, from:null, t0:null, dur:Math.max(1, RM ? ms * 0.5 : ms) / 1000, ease:EASE[ease], res}));
}
const wait = ms => new Promise(r => setTimeout(r, RM ? ms * 0.5 : ms));
function stepTweens() {
  for (let i = tweens.length - 1; i >= 0; i--) {
    const T = tweens[i];
    if (T.t0 === null) { T.t0 = now; T.from = {}; for (const k in T.to) T.from[k] = T.obj[k]; }
    const u = clamp((now - T.t0) / T.dur, 0, 1), e = T.ease(u);
    for (const k in T.to) T.obj[k] = T.from[k] + (T.to[k] - T.from[k]) * e;
    if (u >= 1) { tweens.splice(i, 1); T.res(); }
  }
}

/* ---------- character drawing (head in the old 19px-radius coordinates, scaled up) ---------- */
/* Hair that falls behind the shoulders is drawn before the body, and turns with the head. */
function hairBack(L) {
  const hair = L.hair;
  if (L.hairStyle === 'long') return `<path d="M-21 -84 C-30 -62 -29 -46 -23 -36 Q0 -28 23 -36 C29 -46 30 -62 21 -84Z" fill="${shade(hair, -0.1)}"/>`;
  if (L.hairStyle === 'pony') return `<path d="M12 -92 C37 -90 38 -60 28 -42 C21 -52 23 -72 10 -82Z" fill="${shade(hair, -0.06)}"/><circle cx="16.6" cy="-88" r="2.6" fill="${MC.Wear ? '#c8553d' : hair}"/>`;
  return '';
}
function hairFront(L) {
  const hair = L.hair, under = !!(ART.hats[L.hat] && ART.hats[L.hat].covers);
  let s = L.hairStyle === 'bob' ? `<path d="M-22 -61 C-29 -112 29 -112 22 -61 Q19 -59 16 -62 C17 -79 10 -86 -3 -87 C-11 -85 -17 -79 -16 -62 Q-19 -59 -22 -61Z" fill="${hair}"/>`
    : `<path d="M-19.4 -79 C-20 ${under ? -101 : -105.4} 20 ${under ? -101 : -105.4} 19.4 -79 C12 -90.6 -6 -92.6 -19.4 -79Z" fill="${hair}"/>`;
  if (L.hairStyle === 'long') s += `<path d="M-19.6 -86 C-25 -72 -25 -58 -21.4 -49 C-16.8 -53 -15.6 -64 -17 -78Z M19.6 -86 C25 -72 25 -58 21.4 -49 C16.8 -53 15.6 -64 17 -78Z" fill="${hair}"/>`;
  if (L.hairStyle === 'bun' && (!L.hat || L.hat === 'none' || L.hat === 'headband')) s += `<circle cx="0" cy="-100" r="8" fill="${hair}"/>`;
  return s;
}
function hatSVG(L) {
  const hc = L.hatColor || '#3b2a2a';
  switch (L.hat) {
    case 'top': return `<rect x="-15" y="-127" width="30" height="31" rx="3" fill="${hc}"/><rect x="-15" y="-104" width="30" height="5" fill="${L.band || '#a0333b'}"/><rect x="-24" y="-99" width="48" height="5" rx="2.5" fill="${hc}"/>`;
    case 'bowler': return `<path d="M-16 -94 C-16 -117 16 -117 16 -94Z" fill="${hc}"/><rect x="-23" y="-97" width="46" height="5" rx="2.5" fill="${hc}"/>`;
    case 'cap': return `<path d="M-20 -88 C-19 -105 19 -105 20 -90Z" fill="${hc}"/><path d="M6 -92 Q24 -95 29 -88 L12 -86Z" fill="${shade(hc, -0.25)}"/>`;
    case 'beret': return `<ellipse cx="-3" cy="-96" rx="21" ry="8" fill="${hc}" transform="rotate(-10 -3 -96)"/><circle cx="-4" cy="-104" r="2.2" fill="${hc}"/>`;
    case 'sunhat': return `<ellipse cx="0" cy="-92" rx="34" ry="7" fill="${hc}"/><path d="M-16 -92 C-16 -113 16 -113 16 -92Z" fill="${hc}"/><rect x="-16" y="-97" width="32" height="4" fill="#c0504a"/>`;
    case 'headband': return `<rect x="-19" y="-92" width="38" height="6" rx="3" fill="${hc}"/>`;
    case 'cloche': return `<path d="M-22 -80 C-24 -108 24 -108 22 -80 C14 -85 -14 -85 -22 -80Z" fill="${hc}"/><path d="M-22 -86 C-10 -90 10 -90 22 -86" stroke="${shade(hc, 0.3)}" stroke-width="2.5" fill="none"/>`;
    case 'fedora': return `<ellipse cx="0" cy="-94" rx="28" ry="5" fill="${hc}"/><path d="M-15 -94 L-13 -112 Q0 -105 13 -112 L15 -94Z" fill="${hc}"/><rect x="-15" y="-100" width="30" height="4" fill="${L.band || shade(hc, -0.35)}"/>`;
    case 'boater': return `<ellipse cx="0" cy="-94" rx="27" ry="5" fill="#e3cfa9"/><rect x="-16" y="-107" width="32" height="13" rx="2" fill="#e3cfa9"/><rect x="-16" y="-100" width="32" height="4" fill="${hc}"/>`;
    case 'bonnet': return `<path d="M-24 -68 C-28 -106 28 -106 24 -68 L18 -68 C18 -92 -18 -92 -18 -68Z" fill="${hc}"/><path d="M-17 -66 L-21 -54 M17 -66 L21 -54" stroke="${shade(hc, 0.35)}" stroke-width="3" stroke-linecap="round"/>`;
    case 'tricorne': return `<path d="M-28 -92 Q-20 -100 -14 -110 Q0 -104 14 -110 Q20 -100 28 -92 Q0 -84 -28 -92Z" fill="${hc}"/><path d="M-26 -92 Q0 -86 26 -92" stroke="${L.band || '#c9a15a'}" stroke-width="1.6" fill="none"/>`;
    case 'mobcap': return `<g transform="translate(0 -5.4)"><path d="M-23 -82 C-26 -108 26 -108 23 -82 C14 -88 -14 -88 -23 -82Z" fill="${hc}"/><path d="M-24 -82 Q-18 -78 -12 -82 Q-6 -78 0 -82 Q6 -78 12 -82 Q18 -78 24 -82" stroke="${shade(hc, -0.12)}" stroke-width="2" fill="none"/><rect x="-20" y="-89" width="40" height="3" rx="1.5" fill="${L.band || '#c0504a'}"/></g>`;
    default: { const h = ART.hats[L.hat]; if (h) return h(L, hc); }
  }
  return '';
}
function headSVG(L) {
  const covered = L.hat && L.hat !== 'none' && L.hat !== 'headband', brow = shade(L.hair, L.hair === '#d9d2c5' ? -0.3 : -0.12);
  const ears = !['long', 'bob'].includes(L.hairStyle) && !['bonnet', 'veil', 'coif', 'headwrap'].includes(L.hat);
  let s = (ears ? `<circle cx="-18.6" cy="-76.4" r="3.6" fill="${shade(L.skin, -0.08)}"/><circle cx="18.6" cy="-76.4" r="3.6" fill="${shade(L.skin, -0.08)}"/>` : '') + `<circle cx="0" cy="-78" r="19" fill="${L.skin}"/><circle cx="0" cy="-78" r="19" fill="url(#headG)"/>` + hairFront(L);
  if (!covered && L.hairStyle !== 'bob') s += `<path d="M-11 -90.4 Q-4 -95.4 5 -94" stroke="${shade(L.hair, 0.28)}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".75"/>`;
  s += `<g class="pBrow" stroke="${brow}" stroke-width="1.5" fill="none" stroke-linecap="round"><path class="pBrowL" d="M-10 -84 Q-7.2 -85.8 -4.4 -84.6"/><path class="pBrowR" d="M10 -84 Q7.2 -85.8 4.4 -84.6"/></g>`;
  s += `<g class="pEyes"><ellipse cx="-7" cy="-78" rx="2.5" ry="3.3" fill="#2a1c24"/><ellipse cx="7" cy="-78" rx="2.5" ry="3.3" fill="#2a1c24"/><circle cx="-6.1" cy="-79.5" r=".9" fill="#fff"/><circle cx="7.9" cy="-79.5" r=".9" fill="#fff"/></g>`;
  s += `<g class="pHappy" opacity="0" fill="none" stroke="#2a1c24" stroke-width="1.8" stroke-linecap="round"><path d="M-10 -77 Q-7 -81.5 -4 -77"/><path d="M4 -77 Q7 -81.5 10 -77"/></g>`;
  s += `<circle class="pBlush" cx="-12" cy="-71" r="3.6" fill="#e07a7a" opacity=".38"/><circle class="pBlush" cx="12" cy="-71" r="3.6" fill="#e07a7a" opacity=".38"/><path d="M-1.3 -73.6 Q0 -72.4 1.3 -73.6" stroke="${shade(L.skin, -0.28)}" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
  s += `<path class="pMouthC" d="M-4 -70 Q0 -66.5 4 -70" stroke="#2a1c24" stroke-width="1.5" fill="none" stroke-linecap="round"/><path class="pMouthS" d="M-5 -70.6 Q0 -63 5 -70.6 Q0 -69.2 -5 -70.6Z" fill="#7a3b3b" opacity="0"/><ellipse class="pMouthO" cx="0" cy="-69" rx="2.6" ry="2.3" fill="#7a3b3b" opacity="0"/>`;
  if (L.acc === 'glasses') s += `<g class="pGlasses" fill="none" stroke="#2a1c24" stroke-width="1.3"><circle cx="-7" cy="-78" r="5"/><circle cx="7" cy="-78" r="5"/><path d="M-2 -78h4"/><path d="M-9.6 -80.4 q1 -1.6 2.6 -1.8 M4.4 -80.4 q1 -1.6 2.6 -1.8" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity=".8"/></g>`;
  if (L.acc === 'goggles') s += `<g class="pGog"><rect x="-19" y="-93" width="38" height="4" fill="#5b4a3a"/><circle cx="-7" cy="-92" r="5.5" fill="#9fd3ea" stroke="#5b4a3a" stroke-width="2"/><circle cx="7" cy="-92" r="5.5" fill="#9fd3ea" stroke="#5b4a3a" stroke-width="2"/><circle cx="-8.5" cy="-93.5" r="1.4" fill="#fff" opacity=".8"/></g>`;
  s += `<g class="pHat">${hatSVG(L)}</g>`;
  return s;
}
const SPARK = 'M0 -5 L1.3 -1.3 L5 0 L1.3 1.3 L0 5 L-1.3 1.3 L-5 0 L-1.3 -1.3Z';
/* Some outfits already use the scarf's colour in their own way, so the scarf isn't drawn twice. */
const OWN_SCARF = ['wrapper', 'shirtsash', 'sash', 'usekh', 'sari'];
function puppetSVG(L, wear = 'blazer') {
  const coat = L.coat, bare = ['dhoti', 'tilma', 'jade', 'unku', 'chiton', 'wrapper', 'usekh'].includes(wear);
  const hand = side => { const x = 31 * side; return `<circle cx="${x}" cy="-24" r="7.8" fill="${L.skin}"/><circle cx="${x}" cy="-24" r="7.8" fill="url(#handG)"/>${bare ? '' : `<path d="M${x - 8.2} -21 Q${x} -13.6 ${x + 8.2} -21 L${x + 7.4} -11.6 Q${x} -6.6 ${x - 7.4} -11.6Z" fill="${shade(coat, -0.14)}"/>`}`; };
  let s = `<g class="pRoot"><g class="pBody"><g class="pHeadB"><g transform="translate(0 -90) scale(1.32) translate(0 78)">${hairBack(L)}</g></g>`;
  s += `<path d="M-31 0 C-35 -42 -24 -68 0 -68 C24 -68 35 -42 31 0 Z" fill="${coat}"/>`;
  s += `<g clip-path="url(#bodyClip)">${MC.Wear ? MC.Wear.draw(wear, L) : ''}<path d="M-40 -70 H40 V2 H-40Z" fill="url(#bodyG)"/></g>`;
  if (L.acc === 'satchel') s += `<path d="M-24 -60 L24 -14" stroke="#6b4428" stroke-width="5"/><rect x="12" y="-22" width="24" height="18" rx="3" fill="#7a4e2e"/><rect x="12" y="-22" width="24" height="7" rx="3" fill="#8c5c36"/>`;
  if (L.acc === 'scarf' && !OWN_SCARF.includes(wear)) s += `<path d="M-16 -66 Q0 -56 16 -66 L16 -57 Q0 -47 -16 -57Z" fill="${L.scarf}"/><path d="M5 -56 L11 -36 L1 -38Z" fill="${L.scarf}"/>`;
  if (L.prop === 'dogtag') s += `<path d="M-9 -66 Q0 -47 9 -66" stroke="#cfd5dd" stroke-width="1.4" fill="none"/><rect x="-4.5" y="-51" width="9" height="12" rx="2.2" fill="#dfe4ea" stroke="#9aa4b0" stroke-width=".8"/><path class="pGlint" d="${SPARK}" transform="translate(3 -48)" fill="#fff" opacity="0"/>`;
  if (L.prop === 'disc') s += `<path d="M-9 -66 Q0 -47 9 -66" stroke="#8a6a4a" stroke-width="1.4" fill="none"/><circle cx="0" cy="-45" r="5.5" fill="#c9a77e" stroke="#8a6a4a" stroke-width=".8"/><path class="pGlint" d="${SPARK}" transform="translate(3 -48)" fill="#fff" opacity="0"/>`;
  if (L.prop === 'token') s += `<path d="M-9 -66 Q0 -47 9 -66" stroke="#6b4428" stroke-width="1.4" fill="none"/><circle cx="0" cy="-45" r="6" fill="#e8a93c" stroke="#b07a22" stroke-width="1"/><circle cx="0" cy="-45" r="2.4" fill="none" stroke="#b07a22" stroke-width=".9"/><path class="pGlint" d="${SPARK}" transform="translate(3 -48)" fill="#fff" opacity="0"/>`;
  if (L.prop === 'map') s += `<g class="pMap" opacity="0"><rect x="-18" y="-44" width="36" height="22" rx="2" fill="#f3e4c8" stroke="#b9a37f"/><path d="M-12 -36 q6 -4 10 1 t9 3 M-10 -28 q8 2 16 -2" stroke="#7a6450" stroke-width="1" fill="none"/><circle cx="8" cy="-31" r="1.6" fill="#c0504a"/></g>`;
  if (L.prop === 'book') s += `<g class="pBook" opacity="0"><path d="M-17 -42 L0 -38.5 L17 -42 L17 -22 L0 -18.5 L-17 -22Z" fill="#7a3e48"/><path d="M-15 -40 L0 -37 L0 -21 L-15 -24Z M15 -40 L0 -37 L0 -21 L15 -24Z" fill="#fbf3e2"/><path d="M-12 -35 l9 1.8 M-12 -31 l9 1.8 M-12 -27 l7 1.4 M3 -33.2 l9 -1.8 M3 -29.2 l9 -1.8" stroke="#b9a37f" stroke-width=".8"/><path class="pPage" d="M0 -37 L14.5 -40 L14.5 -24 L0 -21Z" fill="#fffaf0" stroke="#d9c3a0" stroke-width=".6"/></g>`;
  if (L.prop === 'scroll') s += `<g class="pBook" opacity="0"><rect x="-15" y="-40" width="30" height="17" fill="#f3e4c8"/><path d="M-11 -35 h22 M-11 -31 h22 M-11 -27 h15" stroke="#b9a37f" stroke-width=".8"/><rect x="-19" y="-42" width="5" height="21" rx="2.5" fill="#9b6842"/><rect x="14" y="-42" width="5" height="21" rx="2.5" fill="#9b6842"/></g>`;
  if (L.prop === 'tablet') s += `<g class="pBook" opacity="0"><rect x="-13" y="-42" width="24" height="19" rx="4" fill="#c99a6e"/><path d="M-9 -37 l2 1 l-2 1 M-4 -37 l2 1 l-2 1 M1 -37 l2 1 l-2 1 M-9 -31 l2 1 l-2 1 M-4 -31 l2 1 l-2 1 M3 -31 l2 1" stroke="#8a5a3a" stroke-width=".9" fill="none"/><path class="pPage" d="M8 -46 L16 -30" stroke="#c9b08a" stroke-width="2" stroke-linecap="round"/></g>`;
  if (L.acc === 'brooch') s += `<circle cx="-18" cy="-50" r="3.8" fill="#e8a93c"/><circle cx="-18" cy="-50" r="1.6" fill="#fff3c4"/><path class="pGlint" d="${SPARK}" transform="translate(-15 -53)" fill="#fff" opacity="0"/>`;
  s += `<g class="pHandL">${hand(-1)}</g>`;
  s += `<g class="pHead"><g transform="translate(0 -90) scale(1.32) translate(0 78)">${headSVG(L)}</g></g>`;
  s += `<g class="pHandR">${hand(1)}${L.prop === 'lens' ? `<g class="pLens" opacity="0"><path d="M31 -31 L31 -21" stroke="#7a4e2e" stroke-width="2.6" stroke-linecap="round"/><circle cx="31" cy="-37" r="6.2" fill="#dff1f7" fill-opacity=".55" stroke="#b07a22" stroke-width="1.8"/><path d="M28 -40 q2 -2 4 -1.6" stroke="#fff" stroke-width="1" fill="none"/></g>` : ''}${L.prop === 'stone' ? `<g class="pStone" opacity="0"><ellipse cx="29" cy="-31" rx="5" ry="3.6" fill="#8d8a84"/><ellipse cx="28" cy="-32.2" rx="2" ry="1.1" fill="#b8b4ac"/></g>` : ''}${L.watch ? `<g class="pWatch" opacity="0"><path d="M31 -32 q6 -6 10 2" stroke="#c99a3a" stroke-width="1.2" fill="none"/><circle cx="31" cy="-36" r="5" fill="#e8a93c"/><circle cx="31" cy="-36" r="3.4" fill="#fff8e1"/><path d="M31 -36 v-2.4 M31 -36 h2" stroke="#3a2a1e" stroke-width=".8"/></g>` : ''}</g>`;
  s += `<g class="pPuff" opacity="0"><circle cx="30" cy="-128" r="10" fill="#fffdf6" stroke="#e0cda8"/><text x="30" y="-123.5" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="14" fill="#7a6450">?</text></g>`;
  s += `</g></g>`;
  return s;
}
function owlSVG() {
  return `<g class="oRoot">
  <g class="oWingL"><ellipse cx="-31" cy="-38" rx="10" ry="24" fill="#7a5a3c"/><path d="M-37 -30 q3 4 6 0 q3 4 6 0 M-36 -22 q3 4 5 0 q3 4 5 0" fill="none" stroke="#6a4c32" stroke-width="1.6" stroke-linecap="round"/></g><g class="oWingR"><ellipse cx="31" cy="-38" rx="10" ry="24" fill="#7a5a3c"/><path d="M25 -30 q3 4 6 0 q3 4 6 0 M26 -22 q3 4 5 0 q3 4 5 0" fill="none" stroke="#6a4c32" stroke-width="1.6" stroke-linecap="round"/></g>
  <path d="M-12 2 l-4 8 h8z M12 2 l-4 8 h8z" fill="#e09a3a"/>
  <ellipse cx="0" cy="-44" rx="34" ry="46" fill="#8a6a4a"/><ellipse cx="0" cy="-34" rx="22" ry="26" fill="#ecd7b0"/>
  <path d="M-14 -46 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0 q3.5 4 7 0 M-9 -39 q3 3.6 6 0 q3 3.6 6 0 q3 3.6 6 0" fill="none" stroke="#d3b583" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M-31 -24 C-28 -46 -12 -40 -8 -38 L0 -14 L8 -38 C12 -40 28 -46 31 -24 L28 4 Q0 14 -28 4Z" fill="#2f7f6e"/><path d="M-8 -38 L0 -14 L8 -38" fill="none" stroke="#25685a" stroke-width="2.4"/><path d="M2 -8 Q12 -1 20 -10" fill="none" stroke="#e8a93c" stroke-width="1.3"/><path d="M15 -14 h9 v2 h-9z" fill="#25685a"/>
  <circle cx="0" cy="-8" r="2.4" fill="#e8a93c"/><circle cx="0" cy="0" r="2.4" fill="#e8a93c"/>
  <g class="oHead">
   <path d="M-30 -80 L-24 -104 L-12 -84Z M30 -80 L24 -104 L12 -84Z" fill="#7a5a3c"/><path d="M-25.4 -84 L-23 -96 L-17 -86Z M25.4 -84 L23 -96 L17 -86Z" fill="#a98660"/>
   <circle cx="-12" cy="-66" r="12" fill="#fbf3e2"/><circle cx="12" cy="-66" r="12" fill="#fbf3e2"/>
   <g class="oEyes"><circle cx="-11" cy="-65" r="5.5" fill="#2a1c24"/><circle cx="13" cy="-65" r="5.5" fill="#2a1c24"/><circle cx="-9" cy="-67" r="1.7" fill="#fff"/><circle cx="15" cy="-67" r="1.7" fill="#fff"/></g>
   <g class="oShut" opacity="0" fill="none" stroke="#5a3f28" stroke-width="2" stroke-linecap="round"><path d="M-19 -65 Q-12 -60 -5 -65"/><path d="M5 -65 Q12 -60 19 -65"/></g>
   <g fill="none" stroke="#e8a93c" stroke-width="2"><circle cx="-12" cy="-66" r="14"/><circle cx="12" cy="-66" r="14"/><path d="M-26 -68 L-32 -72M26 -68 L32 -72"/></g><path d="M-21 -72 q2.4 -4 6 -5 M3 -72 q2.4 -4 6 -5" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
   <path class="oBeak" d="M-4 -54 L0 -45 L4 -54Z" fill="#e8a93c"/>
  </g>
  <g class="oZz" opacity="0" font-family="Fredoka, Nunito, sans-serif" font-weight="600" fill="#7a6450"><text class="z1" x="26" y="-96" font-size="13">z</text><text class="z2" x="36" y="-110" font-size="17">z</text></g>
  </g>`;
}

/* ---------- the street through the window, one per era ---------- */
/* Every street lives in an art file: art1.js (Chapters 1 to 4) and art5.js to art10.js. */
const sceneDef = n => ART.scenes[n] || ART.scenes.main;
const winLights = pts => `<g class="lit" fill="#ffd27a">${pts.map(([x, y, w = 6, h = 7]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1"/>`).join('')}</g>`;
const streetSVG = sc => sceneDef(sc).street();
const frontSVG = sc => sceneDef(sc).front ? sceneDef(sc).front() : '';
const HORSE = `<ellipse cx="0" cy="-14" rx="13" ry="6.5" fill="#7a5236"/><path d="M9 -17 L17 -28 L24 -26 L22 -22 L15 -15Z" fill="#7a5236"/><path d="M-12 -17 q-6 3 -4 9" stroke="#4a3022" stroke-width="2" fill="none"/>
  <path d="M-8 -9 V0 M-3 -9 V0 M5 -9 V0 M9 -9 V0" stroke="#5a3a26" stroke-width="2"/><circle cx="19" cy="-25.5" r=".9" fill="#2a1c14"/>`;
function vehicleSVG(kind) {
  if (ART.vehicles[kind]) return ART.vehicles[kind].svg();
  const col = pickR(['#5fa8a0','#e7a33e','#c8553d','#8fb3d9','#f0d9a0']);
  switch (kind) {
    case 'oldcar': { const c = pickR(['#2a2622','#3d5a4a','#5a2f3a']); return `<path d="M-20 -3 V-10 H-12 L-10 -19 H8 L10 -10 H20 V-3Z" fill="${c}"/><rect x="-8" y="-17" width="8" height="6" fill="#dff1f7"/><rect x="2" y="-17" width="6" height="6" fill="#dff1f7"/><circle cx="-12" cy="0" r="4.2" fill="none" stroke="#2a2622" stroke-width="1.8"/><circle cx="12" cy="0" r="4.2" fill="none" stroke="#2a2622" stroke-width="1.8"/><path d="M-12 -4 V4 M-16 0 H-8 M12 -4 V4 M8 0 H16" stroke="#2a2622" stroke-width=".7"/>`; }
    case 'tram': return `<path d="M0 -24 L-14 -96" stroke="#2a2622" stroke-width=".9"/><rect x="-36" y="-24" width="72" height="20" rx="4" fill="#e6d5ae"/><rect x="-36" y="-12" width="72" height="8" fill="#3d6b4f"/>${Array.from({length:6}, (_, i) => `<rect x="${-31 + i * 11}" y="-21" width="7" height="7" rx="1" fill="#dff1f7"/>`).join('')}<circle cx="-22" cy="-2" r="3" fill="#2a2622"/><circle cx="22" cy="-2" r="3" fill="#2a2622"/>`;
    case 'cab': return `${HORSE}<path d="M-22 -14 H4" stroke="#3a2e2a" stroke-width="1.2"/><rect x="-46" y="-28" width="24" height="18" rx="3" fill="#2a2622"/><rect x="-43" y="-25" width="9" height="8" rx="1" fill="#e6d5ae" opacity=".5"/><circle cx="-34" cy="-6" r="7" fill="none" stroke="#2a2622" stroke-width="1.8"/><path d="M-34 -13 V1 M-41 -6 H-27" stroke="#2a2622" stroke-width=".7"/>`;
    case 'cart': return `${HORSE}<path d="M-20 -13 H4" stroke="#5a3a26" stroke-width="1.4"/><rect x="-46" y="-20" width="27" height="10" rx="1.5" fill="#9b6842"/><ellipse cx="-38" cy="-23" rx="5" ry="4" fill="#7a4e2e"/><ellipse cx="-27" cy="-23" rx="5" ry="4" fill="#8a5c36"/><circle cx="-33" cy="-6" r="6" fill="none" stroke="#5a3a26" stroke-width="1.8"/><path d="M-33 -12 V0 M-39 -6 H-27" stroke="#5a3a26" stroke-width=".7"/>`;
  }
  return `<path d="M-22 0 V-6 Q-20 -10 -12 -10 L-8 -16 Q0 -18 10 -16 L16 -10 Q22 -9 22 -4 V0Z" fill="${col}"/><path d="M-6 -11 L-3 -15 H8 L12 -11Z" fill="#dff1f7"/><circle cx="-12" cy="0" r="3.4" fill="#3a2e2a"/><circle cx="12" cy="0" r="3.4" fill="#3a2e2a"/>`;
}


const crowdRow = (pts, fill, rim, hat) => pts.map(([x, y, r]) => `<path d="M${x - r * 1.8} 100 Q${x - r * 1.8} ${y + r * 0.9} ${x} ${y + r * 0.9} Q${x + r * 1.8} ${y + r * 0.9} ${x + r * 1.8} 100Z" fill="${fill}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>${hat === 'tricorne' ? `<path d="M${x - r * 1.3} ${y - r * 0.5} L${x} ${y - r * 1.5} L${x + r * 1.3} ${y - r * 0.5}Z" fill="${fill}"/>` : hat === 'top' ? `<rect x="${x - r * 0.6}" y="${y - r * 2}" width="${r * 1.2}" height="${r * 1.2}" fill="${fill}"/>` : hat === 'cap' ? `<path d="M${x - r} ${y - r * 0.4} Q${x} ${y - r * 1.5} ${x + r * 1.5} ${y - r * 0.5}" fill="${fill}"/>` : ''}<path d="M${x - r * 0.8} ${y - r * 0.55} Q${x} ${y - r * 1.15} ${x + r * 0.8} ${y - r * 0.55}" stroke="${rim}" stroke-width="1.1" fill="none"/>`).join('');
/* Each memory's picture lives in memories.js or its chapter's art file. A little warm light and a soft edge go over
   all of them, so they look remembered. */
function memoryArt(ch, lit, cls = 'mp') { const f = ART.memories[ch]; return f ? f(lit, cls) + '<rect width="120" height="100" fill="url(#memVig)" pointer-events="none"/>' : ''; }

/* ---------- the stage ---------- */
let root, svgEl, els = {}, lastT = null;
const X0 = 160, Y0 = 248;
const PERCH = {x:332, y:104, sc:0.5}, COUNTER = {x:160, y:232, sc:0.78};

/* The window's own outline, used to clip the street and to leave a hole in the night shade. */
const ARCH = 'M24 150 V58 Q24 24 58 24 H166 Q200 24 200 58 V150 Z';
const FF = 'font-family="Fredoka, Nunito, sans-serif" font-weight="600"';
/* A string of small warm lights along the ceiling. */
function fairySVG() {
  /* The bulbs breathe in four groups, not one by one: seventy separate animations made slow phones work for nothing. */
  let wire = ''; const sets = ['', '', '', ''];
  for (let k = -5; k < 9; k++) { const x0 = k * 90; wire += `M${x0} 3 Q${x0 + 45} 19 ${x0 + 90} 3 `;
    [0.12, 0.31, 0.5, 0.69, 0.88].forEach((u, i) => { const x = x0 + 90 * u, y = 3 + 32 * u * (1 - u) + 2.6; sets[(k * 5 + i * 3 + 40) % 4] += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="url(#glowG)"/><ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="1.7" ry="2.3" fill="${['#ffe7a8', '#ffd27a', '#ffdf9a'][(k + i + 15) % 3]}"/>`; }); }
  return `<path d="${wire}" fill="none" stroke="#7a6a52" stroke-width=".8"/>${sets.map((b, i) => `<g class="fb" style="animation-delay:${i * -1.4}s">${b}</g>`).join('')}`;
}
function stageSVG() {
  let planks = '', panels = '';
  for (let x = -390; x < 760; x += 62) planks += `<path d="M${x} 238 V300" stroke="#9b6842" stroke-width="1.2" opacity=".7"/>`;
  for (let x = -384; x < 760; x += 48) panels += `<rect class="pnl" x="${x + 5}" y="190" width="38" height="40" rx="2" fill="none" stroke-width="1.6"/>`;
  const star = [[34, 66], [46, 50], [62, 60], [80, 48], [94, 62], [126, 46], [140, 60], [152, 44], [168, 56], [184, 48], [190, 70], [72, 74], [132, 76], [160, 78]];
  const cloud = (x, y, k, d) => `<g class="cloud" style="animation-duration:${d}s;animation-delay:${-d * k}s"><path d="M${x} ${y} q-9 0 -9 -5 q0 -5 6 -5 q2 -6 9 -6 q7 0 9 5 q8 -2 9 4 q1 7 -8 7Z"/></g>`;
  const dust = [[60, 90], [84, 130], [110, 160], [132, 120], [150, 175], [96, 196], [70, 170], [172, 200]].map(([x, y], i) => `<circle class="dust" style="animation-delay:${i * -1.7}s" cx="${x}" cy="${y}" r="${i % 3 ? 0.8 : 1.2}"/>`).join('');
  return `<svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMax meet" role="img" aria-label="The shop" xmlns="http://www.w3.org/2000/svg">
  <defs>
   <g id="paperDefs">${MC.Room.paper(1)}</g>
   <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop id="skyTop" offset="0" stop-color="#f6b98c"/><stop id="skyBot" offset="1" stop-color="#fde6c4"/></linearGradient>
   <radialGradient id="glowG"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></radialGradient>
   <linearGradient id="fogG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4eee6" stop-opacity="0"/><stop offset="1" stop-color="#f4eee6" stop-opacity=".9"/></linearGradient>
   <radialGradient id="moteG"><stop offset="0" stop-color="#fff8dc" stop-opacity="1"/><stop offset=".35" stop-color="#ffe7a8" stop-opacity=".7"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
   <linearGradient id="beamG" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="226"><stop class="beamC" offset="0" stop-color="#fff3cf" stop-opacity=".5"/><stop class="beamC" offset="1" stop-color="#fff3cf" stop-opacity="0"/></linearGradient>
   <linearGradient id="coneG" gradientUnits="userSpaceOnUse" x1="0" y1="26" x2="0" y2="232"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".5"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></linearGradient>
   <radialGradient id="nightG" gradientUnits="userSpaceOnUse" cx="178" cy="96" r="250"><stop offset="0" stop-color="#4a2f52" stop-opacity=".1"/><stop offset=".45" stop-color="#3a2a55" stop-opacity=".34"/><stop offset="1" stop-color="#241d44" stop-opacity=".66"/></radialGradient>
   <linearGradient id="bodyG" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a1c34" stop-opacity=".2"/></linearGradient>
   <radialGradient id="headG" cx=".38" cy=".34" r=".72"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#5a2a2a" stop-opacity=".16"/></radialGradient>
   <radialGradient id="handG" cx=".4" cy=".3" r=".8"><stop offset=".4" stop-color="#5a2a2a" stop-opacity="0"/><stop offset="1" stop-color="#5a2a2a" stop-opacity=".2"/></radialGradient>
   <linearGradient id="topG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0ab74"/><stop offset="1" stop-color="#cb9059"/></linearGradient>
   <linearGradient id="frontG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a56d43"/><stop offset=".25" stop-color="#b37a4e"/><stop offset="1" stop-color="#a87048"/></linearGradient>
   <linearGradient id="caseG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2f2a"/><stop offset="1" stop-color="#6b4634"/></linearGradient>
   <radialGradient id="memVig" cx=".5" cy=".46" r=".74"><stop offset=".5" stop-color="#fff0c8" stop-opacity=".07"/><stop offset=".74" stop-color="#3a2440" stop-opacity=".04"/><stop offset="1" stop-color="#2a1838" stop-opacity=".42"/></radialGradient>
   <clipPath id="winClip"><path d="${ARCH}"/></clipPath>
   <clipPath id="bodyClip"><path d="M-31 0 C-35 -42 -24 -68 0 -68 C24 -68 35 -42 31 0 Z"/></clipPath>
  </defs>
  <rect id="wallR" x="-400" y="0" width="1160" height="300" fill="url(#paperP)"/>
  <rect id="wains" x="-400" y="184" width="1160" height="60" fill="#c9d0b4"/><g id="pnls">${panels}</g>
  <rect x="-400" y="180" width="1160" height="5" fill="#b98a5e"/><rect x="-400" y="180" width="1160" height="1.4" fill="#d3a878"/><rect x="-400" y="185" width="1160" height="2.4" fill="#5a3a26" opacity=".14"/>
  <path d="M18 152 V58 Q18 18 58 18 H166 Q206 18 206 58 V152 Z" fill="#6b4428" opacity=".16" transform="translate(3 5)"/>
  <g clip-path="url(#winClip)">
   <rect x="20" y="20" width="184" height="134" fill="url(#skyG)"/>
   <g id="stars" fill="#fff6d8" opacity="0">${[0, 1, 2].map(k => `<g class="tw" style="animation-delay:${k * -1.2}s">${star.map(([x, y], i) => i % 3 === k ? `<circle cx="${x}" cy="${y}" r="${(i * 7) % 3 ? 0.7 : 1.05}"/>` : '').join('')}</g>`).join('')}</g>
   <circle id="sunGlow" cx="60" cy="60" r="26" fill="url(#glowG)" opacity=".8"/><circle id="sun" cx="60" cy="60" r="10" fill="#fff3c4" opacity=".95"/>
   <g id="moon" opacity="0"><circle cx="162" cy="52" r="20" fill="url(#glowG)" opacity=".6"/><circle cx="162" cy="52" r="8.6" fill="#fbf3d6"/><circle cx="159.4" cy="50" r="1.7" fill="#e6dcb8"/><circle cx="165" cy="54.6" r="1.3" fill="#e6dcb8"/><circle cx="163" cy="48" r=".9" fill="#e6dcb8"/></g>
   <g id="clouds" fill="#fffaf0" opacity=".75">${cloud(20, 58, 0.15, 95)}${cloud(20, 74, 0.6, 130)}${cloud(20, 46, 0.85, 110)}</g>
   <g id="balloons"></g>
   <g id="bld"></g>
   <rect id="road" x="20" y="128" width="184" height="12" fill="#9a9084"/><rect id="curb" x="20" y="126" width="184" height="3" fill="#cdbca2"/><g id="roadDeco"></g>
   <g id="cars"></g>
   <rect id="walk" x="20" y="140" width="184" height="14" fill="#e2cfae"/><g id="front"></g>
   <g id="walkers"></g>
   <g id="rain"></g>
   <path d="M34 150 L78 24 H92 L48 150Z M126 150 L166 34 H172 L132 150Z" fill="#fff" opacity=".07"/>
   <path d="M24 150 V58 Q24 24 58 24 H166 Q200 24 200 58 V150" fill="none" stroke="#3a2418" stroke-width="12" opacity=".14"/>
   <g id="bunting"></g>
   <g id="sign" transform="translate(67 26)"><path d="M-14 0 L-10 9 M14 0 L10 9" stroke="#8a6a4a" stroke-width="1"/><g class="signFace"><rect x="-22" y="9" width="44" height="16" rx="4" fill="#fff8ec" stroke="#b07a4a" stroke-width="1.5"/><text id="signTxt" x="0" y="21" text-anchor="middle" ${FF} font-size="10" fill="#a0333b">Closed</text></g></g>
  </g>
  <path d="${ARCH}" fill="none" stroke="#a86b45" stroke-width="7"/><path d="M21.6 150 V58 Q21.6 21.6 58 21.6 H166 Q202.4 21.6 202.4 58 V150" fill="none" stroke="#c98f5c" stroke-width="1.6"/>
  <rect x="110" y="24" width="4" height="126" fill="#a86b45"/><rect x="110" y="24" width="1.2" height="126" fill="#c98f5c"/>
  <rect x="16" y="148" width="192" height="8" rx="2" fill="#c98f5c"/><rect x="16" y="148" width="192" height="2" rx="1" fill="#e0ab78"/><rect x="20" y="156" width="184" height="3" fill="#5a3a26" opacity=".16"/>
  <g id="beams"><path fill="url(#beamG)" d=""/><path fill="url(#beamG)" d=""/><g fill="#fffbe8">${dust}</g></g>
  <g id="memFrame"><path d="M237 21 L216 32 M237 21 L258 32" stroke="#8a6a4a" stroke-width="1"/><circle cx="237" cy="21" r="1.6" fill="#8a6a4a"/><rect x="213" y="31" width="52" height="45" rx="3" fill="#5a3a26" opacity=".16"/>
   <g class="wallframe" data-a="albumopen" role="button" aria-label="Your memories"><rect x="211" y="28" width="52" height="45" rx="3" fill="#b07a4a"/><path d="M212.4 71.6 V29.4 H261.6" fill="none" stroke="#cf9c68" stroke-width="1.4"/><rect x="214.6" y="31.6" width="44.8" height="37.8" rx="1" fill="#e8b84a" opacity=".6"/><svg id="memArt" x="216" y="33" width="42" height="35" viewBox="0 0 120 100">${memoryArt(1, 0)}</svg></g>
   <rect id="memFlash" x="211" y="28" width="52" height="45" rx="3" fill="#fff3c4" opacity="0"/></g>
  <g id="cal"><rect x="272" y="34" width="32" height="39" rx="2" fill="#5a3a26" opacity=".14"/><circle cx="277" cy="29" r="1.8" fill="#8a7a6a"/><circle cx="295" cy="29" r="1.8" fill="#8a7a6a"/>
   <rect x="270" y="30" width="32" height="10" rx="2" fill="#c8553d"/><text x="286" y="37.6" text-anchor="middle" ${FF} font-size="7" fill="#fff" id="calMon">JUNE</text>
   <g id="calPage"><rect x="270" y="40" width="32" height="30" rx="2" fill="#fff8ec" stroke="#e0cda8"/><text x="286" y="62" text-anchor="middle" ${FF} font-size="18" fill="#3a2e22" id="calDay">12</text></g>
   <g id="calFall"></g></g>
  <g fill="#8a5636"><path d="M224 110 V118 Q224 110 232 110Z M344 110 V118 Q344 110 336 110Z M224 166 V174 Q224 166 232 166Z M344 166 V174 Q344 166 336 166Z"/></g>
  <rect x="214" y="110" width="140" height="3.4" fill="#5a3a26" opacity=".13"/><rect x="214" y="166" width="140" height="3.4" fill="#5a3a26" opacity=".13"/>
  <rect x="212" y="104" width="144" height="6" rx="2" fill="#a86b45"/><rect x="212" y="104" width="144" height="1.6" rx=".8" fill="#c98f5c"/><rect x="212" y="160" width="144" height="6" rx="2" fill="#a86b45"/><rect x="212" y="160" width="144" height="1.6" rx=".8" fill="#c98f5c"/>
  <g transform="translate(220 104)"><rect x="0" y="-16" width="8" height="16" rx=".8" fill="#5a7fb5"/><path d="M0 -12.6 h8 M0 -3.4 h8" stroke="#8fb0dc" stroke-width="1"/><rect x="9" y="-20" width="7" height="20" rx=".8" fill="#c0504a"/><path d="M9 -16 h7 M9 -14.4 h7" stroke="#f2d7a7" stroke-width=".9"/><rect x="17" y="-14" width="9" height="14" rx=".8" fill="#e7a33e"/><path d="M19 -10 h5 M19 -7.6 h5" stroke="#8a5a22" stroke-width=".9"/><rect x="27" y="-18" width="6" height="18" rx=".8" fill="#3f9482" transform="rotate(10 30 0)"/></g>
  <g transform="translate(284 104)"><g class="plant"><path d="M0 -10 C-10 -16 -9 -26 -2 -24 C-4 -18 -1 -13 0 -10 C1 -14 6 -22 10 -20 C8 -14 3 -11 0 -10Z" fill="#5f9a5b"/><path d="M0 -10 C-3 -15 -4 -19 -3 -22 M0 -10 C2 -14 5 -17 8 -18.6" stroke="#86bd7c" stroke-width=".8" fill="none"/></g><path d="M-7 0 L-6 -10 H6 L7 0Z" fill="#c8553d"/><path d="M-7 -11.4 h14 v3 h-14z" fill="#d96f55"/></g>
  <g id="souv" pointer-events="none"></g>
  <g id="owl">${owlSVG()}</g>
  <path id="nightWall" d="M-400 0 H760 V300 H-400Z ${ARCH.replace('M24', 'M20.6').replace('V58 Q24 24 58 24', 'V58 Q20.6 20.6 58 20.6').replace('Q200 24 200 58', 'Q203.4 20.6 203.4 58')}" fill="url(#nightG)" fill-rule="evenodd" opacity="0" pointer-events="none"/>
  <g id="jars"></g>
  <g id="fairy" opacity=".4" pointer-events="none">${fairySVG()}</g>
  <path id="cone" d="M165 28 H191 L262 232 H94Z" fill="url(#coneG)" opacity="0" pointer-events="none"/>
  <path d="M178 0 V14" stroke="#4a3a2e" stroke-width="1.5"/><circle id="lampGlow" cx="178" cy="30" r="56" fill="url(#glowG)" opacity=".35"/><path d="M175 12 h6 v3 h-6z" fill="#c9912c"/><path d="M162 28 Q165 13 178 13 Q191 13 194 28Z" fill="#2f7f6e"/><path d="M166 25 Q168.6 16.6 175 15.4" stroke="#5fae9c" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M162 28 H194" stroke="#e8b84a" stroke-width="1.6" stroke-linecap="round"/><path d="M173.6 28.8 a4.4 4.4 0 0 0 8.8 0z" fill="#fff3c4"/>
  <g id="cust"></g>
  <rect x="-400" y="226" width="1160" height="12" fill="url(#topG)"/><path d="M-400 226.7 H760" stroke="#f0c492" stroke-width="1.4"/><path d="M20 230.4 q40 -1.4 70 .4 M118 233 q50 1.6 96 -.4 M236 230 q44 1.8 90 0 M-60 232 q30 1 50 0 M380 232 q30 -1 60 0" stroke="#b98050" stroke-width=".8" fill="none" opacity=".6"/>
  <rect x="-400" y="237" width="1160" height="63" fill="url(#frontG)"/><rect x="-400" y="237" width="1160" height="3" fill="#5a3422" opacity=".3"/>${planks}
  <g id="caseBox"><rect x="10" y="241.6" width="340" height="31" rx="6" fill="#8a5636"/><rect x="13" y="244" width="334" height="26" rx="4.4" fill="url(#caseG)"/><path d="M17 245.4 H343" stroke="#ffd890" stroke-width="1.2" stroke-linecap="round" opacity=".75"/><path d="M13 266 h334 v-.4 q0 4.4 -4.4 4.4 h-325.2 q-4.4 0 -4.4 -4.4z" fill="#8a5a3c"/></g>
  <rect id="nightFront" x="-400" y="226" width="1160" height="74" fill="#2a1f48" opacity="0" pointer-events="none"/>
  <g id="wares" pointer-events="none"></g><path d="M22 247 L16 262 M30 247 L22 266" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".22"/>
  <g id="keeps" pointer-events="none"></g>
  <g id="bell" transform="translate(300 227)"><ellipse cx="1" cy="2.4" rx="13" ry="1.6" fill="#5a3422" opacity=".22"/><g class="bellIn"><path d="M-10 0 C-10 -13 10 -13 10 0Z" fill="#e8a93c"/><path d="M-6.6 -4 Q-5 -8.4 -1.6 -9.2" stroke="#fbe3a4" stroke-width="1.5" fill="none" stroke-linecap="round"/><rect x="-12" y="-1" width="24" height="3" rx="1.5" fill="#b07a22"/><circle cx="0" cy="-13" r="2.4" fill="#e8a93c"/></g></g>
  <g transform="translate(28 226)"><path d="M-1 2.6 L22 -2 L45 2.6 L45 4 H-1Z" fill="#7a3e48"/><path d="M0 0 L22 -5 L44 0 L44 2 L22 -3 L0 2Z" fill="#f8efdd" stroke="#c9b08a" stroke-width=".8"/><path d="M22 -5 V-3" stroke="#c9b08a"/><path d="M5 -1.5 H17 M27 -1.5 H39" stroke="#b9a37f" stroke-width=".7"/><path d="M31 -3 L33 5.6 L34.6 4 L36 5.6 L34 -2.4Z" fill="#c0504a"/></g>
  <g id="treat" transform="translate(92 226)" pointer-events="none"></g>
  <g id="owlCounter"></g>
  <g id="motes"></g>
 </svg>`;
}

/* ---------- actors ---------- */
function makePuppet(L, host, scale = 1, wear) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.innerHTML = puppetSVG(L, wear); host.appendChild(g);
  const q = c => g.querySelector(c);
  return {g, el:{root:q('.pRoot'), head:q('.pHead'), headB:q('.pHeadB'), eyes:q('.pEyes'), happy:q('.pHappy'), mc:q('.pMouthC'), mo:q('.pMouthO'), ms:q('.pMouthS'), brow:q('.pBrow'), bl:q('.pBrowL'), br:q('.pBrowR'), hr:q('.pHandR'), hl:q('.pHandL'), hat:q('.pHat'), gog:q('.pGog'), glint:q('.pGlint'), watch:q('.pWatch'), puff:q('.pPuff'), glasses:q('.pGlasses'), stone:q('.pStone'), map:q('.pMap'), book:q('.pBook'), page:q('.pPage'), lens:q('.pLens')},
    prop:L.prop || null, gogs:L.acc === 'goggles', specs:L.acc === 'glasses',
    x:0, y:0, sc:scale, sx:1, sy:1, rot:0, oy:0, head:0, lx:0, ly:0, blink:1, happy:0, talk:0, hx:0, hy:0, lhx:0, lhy:0, hatY:0, hatRot:0, gog:0, glint:0, watch:0, puff:0, op:1, glassY:0, stone:0, map:0, book:0, page:0, lens:0, brow:0, quirk:0,
    walking:false, phase:Math.random() * 6, nextBlink:now + rand(1, 3), busy:0, habit:null, nextHabit:0, kind:'person'};
}
function renderPuppet(p) {
  const e = p.el, br = Math.sin(now * 2.3 + p.phase) * 0.012;
  p.g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${(p.y + p.oy).toFixed(1)})`);
  p.g.setAttribute('opacity', p.op.toFixed(2));
  e.root.setAttribute('transform', `rotate(${p.rot.toFixed(2)}) scale(${(p.sc * p.sx * (1 - br * 0.6)).toFixed(3)} ${(p.sc * p.sy * (1 + br)).toFixed(3)})`);
  e.head.setAttribute('transform', `rotate(${p.head.toFixed(2)} 0 -64)`); e.headB.setAttribute('transform', `rotate(${(p.head * 0.6).toFixed(2)} 0 -64)`);
  e.eyes.setAttribute('transform', `translate(${p.lx.toFixed(2)} ${p.ly.toFixed(2)}) translate(0 -78) scale(1 ${p.blink.toFixed(2)}) translate(0 78)`);
  e.eyes.setAttribute('opacity', (1 - p.happy).toFixed(2)); e.happy.setAttribute('opacity', p.happy.toFixed(2));
  const open = p.talk > 0 && Math.sin(now * 17) > -0.1;
  const grin = p.happy > 0.6 && !open;
  e.mo.setAttribute('opacity', open ? 1 : 0); e.mc.setAttribute('opacity', open || grin ? 0 : 1); e.ms.setAttribute('opacity', grin ? 1 : 0);
  e.brow.setAttribute('transform', `translate(${(p.lx * 0.4).toFixed(2)} ${(p.brow - p.happy * 1.6 + p.ly * 0.4).toFixed(2)})`);
  e.br.setAttribute('transform', `translate(0 ${(-1.8 * p.quirk).toFixed(2)}) rotate(${(-9 * p.quirk).toFixed(1)} 7 -85)`); e.bl.setAttribute('transform', `rotate(${(-7 * p.quirk).toFixed(1)} -7 -85)`);
  e.hr.setAttribute('transform', `translate(${p.hx.toFixed(1)} ${p.hy.toFixed(1)})`);
  e.hl.setAttribute('transform', `translate(${p.lhx.toFixed(1)} ${p.lhy.toFixed(1)})`);
  if (e.hat) e.hat.setAttribute('transform', `translate(0 ${p.hatY.toFixed(1)}) rotate(${p.hatRot.toFixed(1)} 0 -98)`);
  if (e.gog) e.gog.setAttribute('transform', `translate(0 ${p.gog.toFixed(1)})`);
  if (e.glint) e.glint.setAttribute('opacity', p.glint.toFixed(2));
  if (e.watch) e.watch.setAttribute('opacity', p.watch.toFixed(2));
  e.puff.setAttribute('opacity', p.puff.toFixed(2));
  if (e.glasses) e.glasses.setAttribute('transform', `translate(0 ${p.glassY.toFixed(2)})`);
  if (e.stone) e.stone.setAttribute('opacity', p.stone.toFixed(2));
  if (e.book) { e.book.setAttribute('opacity', p.book.toFixed(2)); if (e.page) e.page.setAttribute('transform', p.prop === 'tablet' ? `rotate(${(-20 * Math.sin(p.page * Math.PI)).toFixed(1)} 16 -30)` : `scale(${(1 - 2 * p.page).toFixed(3)} 1)`); }
  if (e.lens) e.lens.setAttribute('opacity', p.lens.toFixed(2));
  if (e.map) { e.map.setAttribute('opacity', p.map.toFixed(2)); e.map.setAttribute('transform', `translate(0 -33) scale(${(0.4 + 0.6 * p.map).toFixed(2)} 1) translate(0 33)`); }
}
function updatePuppet(p, dt) {
  if (now > p.nextBlink && p.blink === 1) { p.blink = 0.99; tw(p, {blink:0.08}, 70, 'lin').then(() => tw(p, {blink:1}, 90, 'lin')).then(() => { p.blink = 1; }); p.nextBlink = now + rand(2.2, 5); }
  if (p.talk > 0) p.talk -= dt;
  if (p.walking) { p.phase += dt * 11; const s = Math.abs(Math.sin(p.phase)); p.oy = RM ? 0 : -s * 7; p.sy = 1 - (1 - s) * 0.05; p.sx = 1 + (1 - s) * 0.04; }
  if (!p.walking && !p.busy && p.habit && now > p.nextHabit) { p.nextHabit = now + rand(5.5, 8.5); runHabit(p); }
  if (!p.walking && !p.busy && !p.habit && now > p.nextHabit) { p.nextHabit = now + rand(3, 6); glance(p); }
}
async function glance(p) { const t = rand(-2, 2), b = Math.random() < 0.35 ? -1.4 : 0; await tw(p, {lx:t, brow:b}, 220); await wait(rand(600, 1200)); await tw(p, {lx:0, brow:0}, 260); }

async function runHabit(p) {
  p.busy++;
  try {
    switch (p.habit) {
      case 'polish': // every Okafor: polishes the family token (a river stone, before there was a token)
        if (p.prop === 'stone') { await tw(p, {hx:-6, hy:-6, stone:1, ly:1.2}, 320); for (let i = 0; i < 3; i++) { await tw(p, {hx:-3, hy:-3}, 150); await tw(p, {hx:-8, hy:-7}, 150); } await tw(p, {hx:0, hy:0, stone:0, ly:0}, 360); break; }
        await tw(p, {hx:-25, hy:-14, ly:1.2}, 380);
        for (let i = 0; i < 3; i++) { await tw(p, {hx:-22, hy:-11}, 140); await tw(p, {hx:-27, hy:-15}, 140); }
        p.glint = 0; tw(p, {glint:1}, 160).then(() => wait(260)).then(() => tw(p, {glint:0}, 300));
        await tw(p, {hx:0, hy:0, ly:0}, 360); break;
      case 'eyewear': case 'goggles': // every Raman: fusses with their eyewear before looking closely (a hand lens, before spectacles)
        if (p.prop === 'lens') { await tw(p, {hx:-22, hy:-53, lens:1}, 360); await tw(p, {head:-5, ly:1}, 240); await wait(900); await tw(p, {head:4, lx:1.2}, 300); await wait(500); await tw(p, {hx:0, hy:0, lens:0, head:0, ly:0, lx:0}, 380); break; }
        if (!p.gogs) { await tw(p, {hx:-24, hy:-58}, 320); await tw(p, {glassY:-1.6}, 140); await tw(p, {glassY:0}, 160); await tw(p, {hx:0, hy:0}, 300);
          await tw(p, {head:-6, ly:1}, 240); await wait(700); await tw(p, {head:0, ly:0}, 260); break; }
        await tw(p, {hx:-14, hy:-58}, 300); await tw(p, {gog:13}, 220, 'out'); await tw(p, {hx:0, hy:0}, 300);
        await tw(p, {head:-7}, 260); await wait(700); await tw(p, {head:5}, 300); await wait(400);
        await tw(p, {hx:-14, hy:-58, head:0}, 300); await tw(p, {gog:0}, 220, 'out'); await tw(p, {hx:0, hy:0}, 300); break;
      case 'stretch': // Dash: a side stretch and a bounce on the toes
        await tw(p, {rot:-9, hy:-42, hx:-6}, 380); await wait(350); await tw(p, {rot:9, hy:0, hx:0, lhy:-42, lhx:6}, 520); await wait(350); await tw(p, {rot:0, lhy:0, lhx:0}, 380);
        for (let i = 0; i < 2; i++) { await tw(p, {oy:-5, sy:1.05}, 140, 'out'); await tw(p, {oy:0, sy:0.95}, 130, 'in'); await tw(p, {sy:1}, 90); } break;
      case 'lapels': // Ruth: straightens the jacket, then a little nod
        await tw(p, {hx:-18, hy:-22, lhx:18, lhy:-22}, 320); await tw(p, {hy:-14, lhy:-14}, 200); await tw(p, {hx:0, hy:0, lhx:0, lhy:0}, 320);
        p.glint = 0; tw(p, {glint:1}, 160).then(() => wait(240)).then(() => tw(p, {glint:0}, 300));
        await tw(p, {head:6}, 200); await tw(p, {head:0}, 260); break;
      case 'drum': // every Bell: taps out a rhythm on the counter
        for (let i = 0; i < 6; i++) { await tw(p, i % 2 ? {hy:6, lhy:-3} : {hy:-3, lhy:6}, 120, 'out'); }
        await tw(p, {hy:0, lhy:0, head:5}, 160); await tw(p, {head:-4}, 200); await tw(p, {head:0}, 200); break;
      case 'pages': // every Reed: opens the family's little book and turns a page or two
        await tw(p, {hx:-14, hy:-4, lhx:14, lhy:-4, book:1, ly:1.6, head:-4}, 340, 'out');
        for (let i = 0; i < 2; i++) { await wait(700); await tw(p, {page:1}, 420); p.page = 0; }
        await wait(600); await tw(p, {book:0, hx:0, hy:0, lhx:0, lhy:0, ly:0, head:0}, 320); break;
      case 'map': // every Finch: unrolls the family map for a look
        await tw(p, {hx:-12, hy:-8, lhx:12, lhy:-8}, 280); await tw(p, {map:1, ly:1.6}, 320, 'out'); await wait(1100);
        await tw(p, {head:6}, 220); await tw(p, {head:0}, 220); await tw(p, {map:0, ly:0}, 260); await tw(p, {hx:0, hy:0, lhx:0, lhy:0}, 280); break;
      case 'hat': // Marlowe: tips his hat, or checks his pocket watch
        if (Math.random() < 0.5) { await tw(p, {hx:-14, hy:-86}, 320); await tw(p, {hatY:-7, hatRot:-14}, 220, 'out'); await wait(300); await tw(p, {hatY:0, hatRot:0}, 220); await tw(p, {hx:0, hy:0}, 300); }
        else { await tw(p, {hx:-16, hy:-16, watch:1, ly:1.5}, 320); await wait(900); await tw(p, {hx:0, hy:0, watch:0, ly:0}, 320); }
        break;
    }
  } finally { p.busy--; }
}

/* the owl */
const owl = {g:null, el:{}, x:PERCH.x, y:PERCH.y, sc:PERCH.sc, sx:1, sy:1, rot:0, oy:0, head:0, lx:0, blink:1, wing:0, zz:0, talk:0, at:'perch', mode:'awake', busy:0, nextBlink:0, nextIdle:0, flapping:false};
function renderOwl() {
  const o = owl, e = o.el, br = Math.sin(now * 1.9) * 0.012;
  e.root.setAttribute('transform', `translate(${o.x.toFixed(1)} ${(o.y + o.oy).toFixed(1)}) rotate(${o.rot.toFixed(2)}) scale(${(o.sc * o.sx * (1 - br * 0.5)).toFixed(3)} ${(o.sc * o.sy * (1 + br)).toFixed(3)})`);
  e.head.setAttribute('transform', `rotate(${o.head.toFixed(2)} 0 -58)`);
  const shut = o.mode === 'doze';
  e.eyes.setAttribute('transform', `translate(${o.lx.toFixed(2)} 0) translate(0 -66) scale(1 ${shut ? 0.05 : o.blink.toFixed(2)}) translate(0 66)`);
  e.shut.setAttribute('opacity', shut ? 1 : 0);
  const w = o.flapping ? Math.sin(now * 30) * 38 + 30 : o.wing;
  e.wl.setAttribute('transform', `rotate(${(w).toFixed(1)} -26 -60)`); e.wr.setAttribute('transform', `rotate(${(-w).toFixed(1)} 26 -60)`);
  e.zz.setAttribute('opacity', shut && o.at === 'perch' ? 1 : 0);
  e.beak.setAttribute('transform', o.talk > 0 && Math.sin(now * 16) > 0 ? 'translate(0 1.2)' : '');
}
function updateOwl(dt) {
  const o = owl;
  if (o.talk > 0) o.talk -= dt;
  if (o.mode !== 'doze' && now > o.nextBlink && o.blink === 1) { o.blink = 0.99; tw(o, {blink:0.08}, 80, 'lin').then(() => tw(o, {blink:1}, 100, 'lin')).then(() => { o.blink = 1; }); o.nextBlink = now + rand(1.6, 4); }
  if (cur && cur.kind === 'person' && o.mode !== 'doze' && !o.busy) o.lx = lerp(o.lx, clamp((cur.x - o.x) / 70, -2.2, 2.2), 0.08);
  if (!o.busy && now > o.nextIdle) { o.nextIdle = now + rand(4, 8); if (o.mode !== 'doze') owlIdle(); }
}
async function owlIdle() {
  owl.busy++;
  try {
    const r = Math.random();
    if (r < 0.4) { await tw(owl, {head:14}, 240); await wait(300); await tw(owl, {head:-10}, 300); await tw(owl, {head:0}, 260); }
    else if (r < 0.7) { await tw(owl, {wing:-22, head:8}, 200); await tw(owl, {wing:0}, 160); await tw(owl, {wing:-18}, 140); await tw(owl, {wing:0, head:0}, 200); }
    else { await tw(owl, {sy:1.06, sx:0.96}, 220); await tw(owl, {sy:0.96, sx:1.04}, 200); await tw(owl, {sy:1, sx:1}, 200); }
  } finally { owl.busy--; }
}
async function owlHop(to) {
  const host = to === 'counter' ? els.owlCounter : els.owl;
  cue('owlHop');
  owl.busy++; owl.flapping = true;
  const from = {x:owl.x, y:owl.y, sc:owl.sc}, dest = to === 'counter' ? COUNTER : PERCH, s = {u:0};
  if (to === 'counter') els.owlCounter.appendChild(owl.el.root);
  const run = tw(s, {u:1}, 820, 'io');
  const follow = () => { owl.x = lerp(from.x, dest.x, s.u); owl.y = lerp(from.y, dest.y, s.u) - Math.sin(Math.PI * s.u) * 46; owl.sc = lerp(from.sc, dest.sc, s.u); if (s.u < 1) requestAnimationFrame(follow); };
  follow(); await run; owl.x = dest.x; owl.y = dest.y; owl.sc = dest.sc;
  if (to === 'perch') host.appendChild(owl.el.root);
  owl.flapping = false; owl.wing = 0; owl.at = to;
  await tw(owl, {sy:0.86, sx:1.1}, 110, 'out'); await tw(owl, {sy:1.04, sx:0.97}, 140); await tw(owl, {sy:1, sx:1}, 120);
  owl.busy--;
}

/* motes: echoes glowing as they sell (Ori-style light) */
const motes = [];
function addMote(x, y) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.innerHTML = '<circle r="10" fill="url(#moteG)"/><circle r="2.3" fill="#fffbe8"/>'; els.motes.appendChild(g);
  const m = {g, x, y, o:0, s:rand(0.6, 1.2)}; motes.push(m); return m;
}
function renderMotes() { for (const m of motes) { m.g.setAttribute('transform', `translate(${m.x.toFixed(1)} ${m.y.toFixed(1)}) scale(${m.s.toFixed(2)})`); m.g.setAttribute('opacity', m.o.toFixed(2)); } }
function dropMote(m) { const i = motes.indexOf(m); if (i >= 0) motes.splice(i, 1); m.g.remove(); }
function burst(x, y, n = 10) {
  for (let i = 0; i < (RM ? 3 : n); i++) {
    const m = addMote(x + rand(-14, 14), y + rand(-4, 4));
    (async () => { await wait(i * 60); await tw(m, {o:1}, 160); await tw(m, {y:m.y - rand(70, 120), x:m.x + rand(-26, 26), o:0, s:m.s * 0.6}, rand(1200, 1900), 'out'); dropMote(m); })();
  }
}
async function toFrame(x, y, part) {
  cue('motes');
  const n = RM ? 2 : 7, cx = 237, cy = 50, jobs = [];
  for (let i = 0; i < n; i++) {
    const m = addMote(x + rand(-10, 10), y), s = {u:0}, c = {x:x + rand(20, 70), y:y - rand(110, 150)}, a = {x:m.x, y:m.y};
    jobs.push((async () => { await wait(i * 90); await tw(m, {o:1}, 140);
      const run = tw(s, {u:1}, 1000, 'io');
      const follow = () => { const u = s.u, v = 1 - u; m.x = v * v * a.x + 2 * v * u * c.x + u * u * cx; m.y = v * v * a.y + 2 * v * u * c.y + u * u * cy; if (u < 1) requestAnimationFrame(follow); };
      follow(); await run; await tw(m, {o:0, s:1.6}, 220); dropMote(m); })());
  }
  await Promise.all(jobs);
  const f = {o:0}; const fl = els.memFlash;
  const tick = () => { fl.setAttribute('opacity', f.o.toFixed(2)); if (f.o > 0.001 || f.run) requestAnimationFrame(tick); };
  f.run = true; tick(); await tw(f, {o:0.85}, 180); lightMemory(part); await tw(f, {o:0}, 700); f.run = false;
}
function lightMemory(n) { for (let i = 1; i <= 4; i++) svgEl.querySelectorAll(`#memFrame .mp${i}`).forEach(g => g.classList.toggle('on', n >= i)); }

/* life passing the window */
const walkers = [];
function spawnWalker() {
  const L = {skin:pickR(MC.SKIN), coat:pickR(MC.COATS), hair:pickR(MC.HAIR), hairStyle:pickR(['short','bun','bob','pony','long']), hat:pickR(sceneHats), hatColor:pickR(MC.HATCOL), acc:'none'};
  const E = MC.rules.ERA(), p = makePuppet(L, els.walkers, 0.27, MC.Wear.pick({look:L, year:E.local ? E.local.year : 1990})), dir = Math.random() < 0.5 ? 1 : -1;
  p.x = dir > 0 ? 8 : 216; p.y = 151; p.walking = true; walkers.push(p);
  tw(p, {x:dir > 0 ? 216 : 8}, rand(6500, 9500), 'lin').then(() => { walkers.splice(walkers.indexOf(p), 1); p.g.remove(); });
}
function spawnCar() {
  const kind = pickR(sceneDef(sceneName).vehicles), g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), dir = Math.random() < 0.5 ? 1 : -1;
  g.innerHTML = `<g transform="scale(${dir} 1)">${vehicleSVG(kind)}</g>`;
  els.cars.appendChild(g);
  const V = ART.vehicles[kind], horse = kind === 'cab' || kind === 'cart', c = {x:dir > 0 ? -50 : 270};
  const tick = () => { const bob = V && V.bob ? V.bob(c.x, now) : horse ? Math.abs(Math.sin(c.x * 0.35)) * -1.2 : 0; g.setAttribute('transform', `translate(${c.x.toFixed(1)} ${((V && V.y || 138) + bob).toFixed(1)})`); if (g.isConnected) requestAnimationFrame(tick); };
  tick(); tw(c, {x:dir > 0 ? 270 : -50}, V ? rand(V.ms[0], V.ms[1]) : horse ? rand(7000, 9000) : kind === 'tram' ? rand(6000, 7500) : rand(3200, 4600), 'lin').then(() => g.remove());
}
/* Something drifting across the sky: a balloon over Paris, gulls over a canal. Scenes name theirs as `flyer`. */
function spawnFlyer(F) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), dir = F.both && Math.random() < 0.5 ? -1 : 1;
  g.innerHTML = `<g transform="scale(${dir} 1)">${F.svg()}</g>`;
  els.balloons.appendChild(g);
  const c = {x:dir > 0 ? -10 : 234, y:rand(F.y[0], F.y[1]), t:0}, s0 = rand(F.scale[0], F.scale[1]);
  const tick = () => { const fy = F.flap ? Math.sin(now * F.flap + c.y) * 1.5 : 0; g.setAttribute('transform', `translate(${c.x.toFixed(1)} ${(c.y + fy).toFixed(1)}) scale(${s0})`); if (g.isConnected) requestAnimationFrame(tick); };
  tick(); tw(c, {x:dir > 0 ? 234 : -10, y:c.y - (F.rise || 0)}, rand(F.ms[0], F.ms[1]), 'lin').then(() => g.remove());
}
let nextWalker = 0, nextCar = 0, nextBalloon = 0, streetBusy = 1;

/* ---------- the customer at the counter ---------- */
let cur = null, curKey = null, queue = Promise.resolve();
const people = [];
function bellRing() {
  cue('bell');
  if (RM) return; const b = els.bell.querySelector('.bellIn'), s = {a:0}; let k = 0;
  const run = async () => { for (const a of [16, -13, 9, -6, 3, 0]) await tw(s, {a}, 90); };
  const tick = () => { b.setAttribute('transform', `rotate(${s.a.toFixed(1)} 0 -13)`); if (k++ < 80) requestAnimationFrame(tick); };
  tick(); run();
}
async function enter(c) {
  if (c.look.owl) {
    cur = {kind:'owl', key:c.key}; owl.mode = 'awake';
    await owlHop('counter'); owl.talk = 2.2; return;
  }
  const p = makePuppet(c.look, els.cust, 1, MC.Wear.pick({rid:c.rid, ch:MC.rules.ERA().ch, from:c.from, look:c.look, merchant:c.type === 'trader'})); p.habit = c.habit || null; p.key = c.key;
  p.x = -70; p.y = Y0; cur = p; people.push(p);
  bellRing();
  if (RM) { p.x = X0; p.op = 0; await tw(p, {op:1}, 300); }
  else { p.walking = true; await tw(p, {x:X0}, 1150, 'out'); p.walking = false; p.oy = 0; await tw(p, {sy:0.9, sx:1.07}, 110, 'out'); await tw(p, {sy:1.03, sx:0.98}, 130); await tw(p, {sy:1, sx:1}, 110); }
  p.talk = 2.0; p.nextHabit = now + (p.habit ? 2.2 : rand(2, 4));
}
async function leave() {
  const p = cur; cur = null;
  if (!p) return;
  if (p.kind === 'owl') { await owlHop('perch'); return; }
  p.habit = null; p.busy++;
  if (RM) { await tw(p, {op:0}, 250); }
  else { p.walking = true; await tw(p, {x:440}, 1050, 'in'); }
  p.g.remove(); people.splice(people.indexOf(p), 1);
}
function setCustomer(c) {
  const key = c ? c.key : null;
  if (key === curKey) return;
  curKey = key;
  const leaving = cur;
  queue = queue.then(async () => {
    if (leaving) { const l = leave(); if (c) await wait(260); else await l; }
    if (c && curKey === key) await enter(c);
  });
}

/* ---------- reactions ---------- */
async function hop(p) {
  await tw(p, {sy:0.86, sx:1.1}, 100, 'out');
  await tw(p, {oy:-16, sy:1.1, sx:0.93}, 170, 'out');
  await tw(p, {oy:0, sy:1, sx:1}, 160, 'in');
  await tw(p, {sy:0.9, sx:1.07}, 90, 'out'); await tw(p, {sy:1, sx:1}, 120);
}
async function react(out, c) {
  if (!out) return;
  await queue;
  const p = cur;
  const cx = X0, cy = 222;
  if (out.kind === 'sold') {
    if (out.memory) {
      if (p && p.kind === 'owl') { owl.busy++; (async () => { await tw(owl, {sy:0.86, sx:1.1}, 100); await tw(owl, {oy:-12, sy:1.08, sx:0.94}, 160, 'out'); await tw(owl, {oy:0, sy:1, sx:1}, 160, 'in'); owl.talk = 1.4; owl.busy--; })(); }
      { const e = await present(out.slot); if (e) { tw(e, {y:200, s:0.5, o:0}, 380, 'in').then(() => { e.on = false; }); await wait(160); } }
      await toFrame(cx, cy, out.memory); return;
    }
    const e = await present(out.slot);
    cue('sold'); if (out.tip) cue('tip');
    burst(cx, cy - 6, out.tip ? 16 : 10); gain(out.gain);
    if (e) tw(e, {y:186, s:0.4, o:0}, 460, 'in').then(() => { e.on = false; });
    if (p && p.kind === 'person') { p.busy++; p.talk = 1.3; p.happy = 1; if (!RM) await hop(p); await wait(900); await tw(p, {happy:0}, 200); p.busy--; }
  } else if (out.kind === 'heard') {
    /* A shopper back to say what their echo meant: a happy little hop, nothing changes hands. */
    if (p && p.kind === 'person') { p.busy++; p.talk = 1.2; p.happy = 1; if (!RM) await hop(p); await wait(800); await tw(p, {happy:0}, 220); p.busy--; }
  } else if (out.kind === 'swapped') {
    burst(cx, cy, 6);
    if (p && p.kind === 'person') { p.busy++; p.talk = 1.2; await tw(p, {hx:-14, hy:-86}, 280); await tw(p, {hatY:-7, hatRot:-14}, 200, 'out'); await wait(260); await tw(p, {hatY:0, hatRot:0}, 200); await tw(p, {hx:0, hy:0}, 260); p.busy--; }
  } else if (out.kind === 'miss') {
    const e = await present(out.slot, false);
    if (e) (async () => { for (const d of [5, -5, 3, 0]) await tw(e, {x:X0 + d}, 90); const a = {x:slotX(out.slot, MC.rules.S.shop ? MC.rules.S.shop.stall.length : 5)}; await wait(260); await tw(e, {x:a.x, y:257, s:1}, 420); e.on = false; })();
    if (p && p.kind === 'person') { p.busy++; p.talk = 1.3; await tw(p, {head:11, ly:1.4, puff:1, quirk:1}, 260); await wait(900); await tw(p, {head:0, ly:0, puff:0, quirk:0}, 280); p.busy--; }
    else if (p) { owl.busy++; owl.talk = 1.3; await tw(owl, {head:16}, 260); await wait(700); await tw(owl, {head:0}, 260); owl.busy--; }
  } else if (out.kind === 'gaveup' || out.kind === 'declined') {
    if (p && p.kind === 'person') { p.busy++; p.talk = 1.2; await tw(p, {hx:-6, hy:-16, lhx:6, lhy:-16, head:-6, brow:-1.6}, 260); await wait(500); await tw(p, {hx:0, hy:0, lhx:0, lhy:0, head:0, brow:0}, 300); p.busy--; }
    else if (p) { owl.talk = 1.2; }
  } else if (out.kind === 'redraw') {
    burst(cx, cy, 5);
  } else if (out.kind === 'lamp') {
    const f = {o:0.35}, tick = () => { els.lampGlow.setAttribute('opacity', f.o.toFixed(2)); if (f.run) requestAnimationFrame(tick); };
    f.run = true; tick(); await tw(f, {o:1}, 250); await wait(600); await tw(f, {o:0.4}, 500); f.run = false; lastT = null;
  } else if (out.kind === 'select') {
    if (p && p.kind === 'person' && !p.busy) { p.busy++; await tw(p, {ly:1.5}, 160); await wait(500); await tw(p, {ly:0}, 220); p.busy--; }
  }
}

/* ---------- main loop ---------- */
let prev = null;
function frame(ts) {
  const t = ts / 1000, dt = prev === null ? 0 : Math.min(0.05, t - prev); prev = t; now = t;
  stepTweens();
  for (const p of people) updatePuppet(p, dt);
  for (const w of walkers) updatePuppet(w, dt);
  updateOwl(dt);
  if (streetBusy > 0 && !document.hidden) {
    if (now > nextWalker) { nextWalker = now + rand(2.5, 6) / streetBusy; if (walkers.length < 3) spawnWalker(); }
    if (now > nextCar) { nextCar = now + rand(9, 16) / streetBusy; spawnCar(); }
    const F = sceneDef(sceneName).flyer;
    if (F && now > nextBalloon) { nextBalloon = now + rand(F.every[0], F.every[1]); if (!F.one || !els.balloons.children.length) spawnFlyer(F); }
  }
  for (const p of people) renderPuppet(p);
  for (const w of walkers) renderPuppet(w);
  renderOwl(); renderMotes();
  requestAnimationFrame(frame);
}

/* ---------- public API ---------- */
let sceneName = 'main', sceneHats = ['none'];
function setScene(name, hats, ch) {
  if (MC.Sound) MC.Sound.setMood((MC.rules.ERAS.find(e => e.scene === name) || {}).mood || name);
  sceneName = ART.scenes[name] ? name : 'main'; sceneHats = hats || ['none'];
  els.bld.innerHTML = streetSVG(sceneName); els.front.innerHTML = frontSVG(sceneName);
  els.roadDeco.innerHTML = ART.scenes[sceneName] && ART.scenes[sceneName].roadDeco ? ART.scenes[sceneName].roadDeco() : '';
  els.cars.innerHTML = ''; els.balloons.innerHTML = '';
  els.memArt.innerHTML = memoryArt(ch, 0);
  /* The room is dressed for the era in the window: its wallpaper and the paint on the panelling. */
  const E = MC.rules.ERA().ch, [pn, fr] = MC.Room.PANEL[E] || MC.Room.PANEL[1];
  els.paperDefs.innerHTML = MC.Room.paper(E); els.wains.setAttribute('fill', pn); els.pnls.setAttribute('stroke', fr);
  lastT = null;
}
function setTime(t, open) {
  if (lastT !== null && Math.abs(lastT - t) < 0.001 && els.open === open) return;
  lastT = t; els.open = open;
  const [top, bot] = sky(t), lit = clamp((t - 0.62) * 3, 0, 1);
  els.skyTop.setAttribute('stop-color', top); els.skyBot.setAttribute('stop-color', bot);
  const sx = (40 + t * 140).toFixed(1), sy = (50 + Math.abs(t - 0.45) * 70).toFixed(1), night = clamp((t - 0.9) * 10, 0, 1), dusk = clamp((t - 0.55) * 2.2, 0, 1);
  for (const o of [els.sun, els.sunGlow]) { o.setAttribute('cx', sx); o.setAttribute('cy', sy); }
  els.sun.setAttribute('fill', mix('#fff3c4', '#ffd9a0', clamp((t - 0.6) * 3, 0, 1))); els.sun.setAttribute('opacity', (0.95 * (1 - night)).toFixed(2)); els.sunGlow.setAttribute('opacity', (0.8 * (1 - night)).toFixed(2));
  root.classList.toggle('dusk', dusk > 0.25);  /* stars, fairy lights and marquees only move once they can be seen */
  els.moon.setAttribute('opacity', night.toFixed(2)); els.stars.setAttribute('opacity', clamp((t - 0.82) * 6, 0, 1).toFixed(2));
  els.clouds.setAttribute('fill', mix(mix('#fffaf0', '#ffd9bd', clamp((t - 0.5) * 2.4, 0, 1)), '#6a5f8a', night)); els.clouds.setAttribute('opacity', (0.78 - night * 0.4).toFixed(2));
  /* Daylight falls through the two panes and swings across the shop as the sun moves; the lamp takes over at dusk. */
  const lean = lerp(74, -46, clamp(t / 0.9, 0, 1)), glow = clamp(1 - Math.max(0, t - 0.5) * 2.1, 0, 1) * (wet ? 0.25 : 1);
  [[30, 108], [116, 194]].forEach(([a, b], i) => els.beams.children[i].setAttribute('d', `M${a} 36 H${b} L${(b + lean + 14).toFixed(1)} 226 H${(a + lean - 4).toFixed(1)}Z`));
  els.beams.setAttribute('opacity', (glow * 0.62).toFixed(2));
  svgEl.querySelectorAll('.beamC').forEach(q => q.setAttribute('stop-color', mix('#fff3cf', '#ffbd85', clamp((t - 0.3) * 2, 0, 1))));
  els.nightWall.setAttribute('opacity', dusk.toFixed(2)); els.nightFront.setAttribute('opacity', (dusk * 0.4).toFixed(2));
  els.cone.setAttribute('opacity', (dusk * 0.62).toFixed(2)); els.fairy.setAttribute('opacity', (0.42 + dusk * 0.58).toFixed(2));
  const SC = sceneDef(sceneName), b = mix(SC.base, '#2f2740', t);
  svgEl.querySelectorAll('#bld .b').forEach((r, i) => r.setAttribute('fill', shade(b, i % 2 ? -0.08 : 0.04)));
  svgEl.querySelectorAll('#bld .bd').forEach(r => r.setAttribute('fill', shade(b, -0.22)));
  svgEl.querySelectorAll('#bld .lit, #front .lit, #roadDeco .lit').forEach(r => r.setAttribute('opacity', lit.toFixed(2)));
  svgEl.querySelectorAll('#bld .glow, #front .glow, #roadDeco .glow').forEach(r => r.setAttribute('opacity', (0.35 + lit * 0.65).toFixed(2)));
  if (SC.tint) SC.tint(svgEl, t, lit);
  els.road.setAttribute('fill', mix(SC.road, '#4a4558', t)); els.curb.setAttribute('fill', mix(SC.curb, '#5a5468', t)); els.walk.setAttribute('fill', mix(SC.walk, '#6a6070', t * 0.8));
  els.lampGlow.setAttribute('opacity', (0.3 + lit * 0.6).toFixed(2));
  if (els.shown !== open) turnSign(open);
  streetBusy = open ? 1.3 : t >= 0.9 ? 0.35 : 0.8;
}
/* The sign swings round on its cord. */
async function turnSign(open) {
  const first = els.shown === undefined; els.shown = open;
  const face = els.sign.querySelector('.signFace'), put = () => { els.signTxt.textContent = els.shown ? 'Open' : 'Closed'; els.signTxt.setAttribute('fill', els.shown ? '#2f7f6e' : '#a0333b'); };
  if (first || RM) { put(); if (!first) cue(open ? 'open' : 'close'); return; }
  cue(open ? 'open' : 'close');
  const f = {k:1, r:0}; let on = true;
  const tick = () => { face.setAttribute('transform', `rotate(${f.r.toFixed(1)} 0 0) scale(${f.k.toFixed(3)} 1)`); if (on) requestAnimationFrame(tick); };
  tick(); await tw(f, {k:0.02}, 170, 'in'); put(); await tw(f, {k:1, r:7}, 190, 'out'); await tw(f, {r:-5}, 200); await tw(f, {r:2.5}, 200); await tw(f, {r:0}, 200); on = false; face.removeAttribute('transform');
}
/* Bunting for the day's street event, pinned along the top of the window. */
function setEvent(ev) {
  const key = ev ? ev.color : ''; if (els.evKey === key) return; els.evKey = key;
  if (!ev) { els.bunting.innerHTML = ''; return; }
  let s = '', i = 0;
  for (let x = 32; x <= 192.5; x += 10.7, i++) { const e = x < 58 ? 58 - x : x > 166 ? x - 166 : 0, y = 58 - Math.sqrt(Math.max(0, 30.5 * 30.5 - e * e)), a = x < 58 ? -e * 1.5 : x > 166 ? e * 1.5 : 0;
    s += `<path d="M-4.6 0 H4.6 L0 10.4Z" fill="${i % 2 ? '#fff8ec' : ev.color}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a * 0.5).toFixed(0)})"/>`; }
  els.bunting.innerHTML = `<path d="M29 66 Q29 28 58 28 H166 Q195 28 195 66" fill="none" stroke="#fff8ec" stroke-width="1.1"/>${s}`;
}
/* ---------- the display case and the counter ---------- */
/* The day's stall as echoes in the case under the counter: a glow in each shelf's colour while the morning's
   choices are made, then the fragments themselves. A sold echo leaves its place empty. */
let caseKeys = [];
const slotX = (i, n) => 180 + (i - (n - 1) / 2) * Math.min(42, 324 / n);
function drawCase(S) {
  const DK = MC.rules.DK, FX = MC.rules.FX, list = [];
  if (S.phase === 'prep') {
    if (S.quill && MC.rules.has('quill')) list.push({k:'q' + S.quill, c:DK[FX[S.quill].deck].color, f:FX[S.quill]});
    for (let i = 0; i < (S.alloc.X || 0); i++) list.push({k:'X' + S.event.color, c:S.event.color});
    for (const d of MC.rules.unlocked()) for (let i = 0; i < (S.alloc[d.id] || 0); i++) list.push({k:d.id, c:d.color});
    list.length = Math.min(list.length, S.slots);
    while (list.length < S.slots) list.push({k:'-'});
  } else if (S.phase === 'shop' && S.shop) {
    const c = S.shop.cur, req = c && S.lampFor === S.shop.ci && !c.done && c.spec ? MC.rules.buildReq(c.spec) : null;
    for (const w of S.shop.stall) { const f = FX[w.id]; list.push(w.sold ? {k:'-'} : {k:w.id + (req && req.test(f) ? '*' : ''), c:DK[f.deck].color, f, lit:!!(req && req.test(f))}); }
  }
  const keys = list.map(o => o.k); if (keys.join() === caseKeys.join()) return;
  const n = list.length, same = n === caseKeys.length, r = n > 7 ? 9 : 9.6;
  els.wares.innerHTML = list.map((o, i) => `<g transform="translate(${slotX(i, n).toFixed(1)} 257)"><g class="echo${same && caseKeys[i] !== o.k && o.k !== '-' ? ' new' : ''}">${o.k === '-' ? '<circle r="8" fill="#2f1d22" opacity=".45"/><circle r="8" fill="none" stroke="#a07a5c" stroke-width="1" stroke-dasharray="2.2 2.6" opacity=".7"/>' : (o.lit ? '<circle r="17" fill="url(#moteG)"/>' : '') + MC.Room.orb(o.c, o.f, r)}</g></g>`).join('');
  caseKeys = keys;
}
/* The keepsakes brought for the day sit on the counter, each with a soft shine until it has been used. */
let keepKey = '';
function drawKeeps(S) {
  const on = S.phase === 'closed' ? [] : (S.perks || []).filter(p => MC.rules.has(p) && MC.Room.KEEP[p]).slice(0, 3), key = on.map(p => p + (MC.Room.SPENT[p](S) ? '-' : '+')).join();
  if (key === keepKey) return;
  const was = keepKey.replace(/[+-]/g, '').split(',');
  els.keeps.innerHTML = on.map((p, i) => { const spent = MC.Room.SPENT[p](S);
    return `<g transform="translate(${[236, 266, 335][i]} 227.4)"><ellipse cx="1" cy=".6" rx="9" ry="1.4" fill="#5a3422" opacity=".22"/><g class="keepo${was.includes(p) ? '' : ' new'}">${spent ? '' : '<circle class="kshine" cy="-9" r="15" fill="url(#glowG)"/>'}${MC.Room.KEEP[p]}</g></g>`; }).join('');
  keepKey = key;
}
/* An echo rises out of its place in the case and settles in front of the customer. */
async function present(slot, look = true) {
  /* The view may still be gliding back to the stage: wait for it, a moment at most. */
  if (look && !RM) for (let k = 0; k < 9; k++) { const b = root.getBoundingClientRect(); if (b.top > -b.height * 0.45) break; await wait(70); }
  const S = MC.rules.S, w = S.shop && S.shop.stall[slot]; if (!w) return null;
  const f = MC.rules.FX[w.id], g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), n = S.shop.stall.length;
  g.innerHTML = `<circle r="22" fill="url(#moteG)" opacity=".8"/>${MC.Room.orb(MC.rules.DK[f.deck].color, f, 9.6)}`; els.motes.appendChild(g);
  const e = {g, x:slotX(slot, n), y:257, s:1, o:1, on:true}, a = {x:e.x, y:e.y}, u = {t:0};
  const tick = () => { g.setAttribute('transform', `translate(${e.x.toFixed(1)} ${e.y.toFixed(1)}) scale(${e.s.toFixed(3)})`); g.setAttribute('opacity', e.o.toFixed(2)); if (e.on) requestAnimationFrame(tick); else g.remove(); };
  tick();
  const run = tw(u, {t:1}, 420, 'io'), follow = () => { e.x = lerp(a.x, X0, u.t); e.y = lerp(a.y, 212, u.t) - Math.sin(Math.PI * u.t) * 26; e.s = 1 + 0.45 * u.t; if (u.t < 1 && e.on) requestAnimationFrame(follow); };
  follow(); await run; e.x = X0; e.y = 212; e.s = 1.45;
  return e;
}
/* "+5" drifts up beside the customer. */
function gain(n) {
  if (!n) return;
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'), m = {y:196, o:0};
  g.innerHTML = `<text text-anchor="middle" ${FF} font-size="19" fill="#2f7f6e" stroke="#fff8ec" stroke-width="4" stroke-linejoin="round" paint-order="stroke">+${n}</text>`; els.motes.appendChild(g);
  const tick = () => { g.setAttribute('transform', `translate(212 ${m.y.toFixed(1)})`); g.setAttribute('opacity', m.o.toFixed(2)); if (g.isConnected) requestAnimationFrame(tick); };
  tick(); (async () => { await tw(m, {o:1, y:186}, 220, 'out'); await tw(m, {y:166}, 900, 'out'); await tw(m, {o:0, y:158}, 380, 'in'); g.remove(); })();
}
/* Now and then it rains on the street outside (D-71): about one day in seven, never on a chapter's first morning. Only for looks. */
let wet = false;
function setWeather(S) {
  const E = MC.rules.ERA(), roll = Math.abs(Math.sin((S.day + 1) * 12.9898 + E.ch * 78.233) * 43758.5453) % 1;
  const on = roll < 0.15 && S.day !== (S.chapterStart || 1) && S.day > 2 && !(S.event && ['stars', 'balloon', 'airshow'].includes(S.event.id));
  if (on === wet && els.wetSet) return; wet = on; els.wetSet = true; lastT = null;
  let s = '';
  if (on) { for (let i = 0; i < 26; i++) { const x = 18 + (i * 37) % 196, y = (i * 53) % 130; s += `<path class="drop" style="animation-delay:${(-(i * 0.137) % 1).toFixed(2)}s;animation-duration:${(0.75 + (i % 5) * 0.09).toFixed(2)}s" d="M${x} ${y} l-3 11"/>`; }
    s = `<rect x="20" y="20" width="184" height="134" fill="#5f6b86" opacity=".3"/><g stroke="#e8f0f6" stroke-width=".8" stroke-linecap="round" opacity=".62">${s}</g><g fill="#fff" opacity=".45">${[[40, 70], [58, 110], [84, 84], [96, 128], [130, 66], [150, 104], [176, 78], [188, 122], [70, 48], [142, 136]].map(([x, y], i) => `<path class="bead" style="animation-delay:${i * -1.3}s" d="M${x} ${y} q1.5 2.6 0 3.8 q-1.5 -1.2 0 -3.8z"/>`).join('')}</g>`; }
  els.rain.innerHTML = s; els.clouds.style.display = on ? 'none' : '';
}
async function tearCalendar() {
  cue('calendar');
  if (RM) return;
  const page = els.calPage.cloneNode(true); els.calFall.appendChild(page);
  const s = {y:0, r:0, o:1};
  const tick = () => { page.setAttribute('transform', `translate(0 ${s.y.toFixed(1)}) rotate(${s.r.toFixed(1)} 270 40)`); page.setAttribute('opacity', s.o.toFixed(2)); if (page.isConnected) requestAnimationFrame(tick); };
  tick(); await wait(500); await tw(s, {r:-8}, 160); await tw(s, {y:70, r:28, o:0}, 900, 'in'); page.remove();
}
/* ---------- souvenirs ----------
   One small object from each memory, for looks only (D-66). Standing ones are drawn from the middle of
   their base; hanging ones from the point they hang from, and sway a little. */
const SOUV = {
 1:{at:[264, 104], svg:`<rect x="-9" y="-15" width="18" height="13.5" rx="2.6" fill="#8a5a3c"/><rect x="-7.2" y="-13.2" width="11" height="9.6" rx="1.6" fill="#33405e"/>
   <path d="M-7.2 -6.2 Q-1.7 -9 3.8 -6.2 V-3.6 H-7.2Z" fill="#c9cdd6"/><rect x="-2.6" y="-10.4" width="1.5" height="3" rx=".7" fill="#fff"/><circle cx="1.8" cy="-11" r=".5" fill="#fff" opacity=".8"/>
   <circle cx="6" cy="-11" r="1" fill="#e8a93c"/><circle cx="6" cy="-7.4" r="1" fill="#e8a93c"/><path d="M-6 -1.6 V0 M6 -1.6 V0" stroke="#5a3a26" stroke-width="1.4"/>
   <path d="M-1 -15 L-5 -22 M1 -15 L4.5 -21.5" stroke="#6a6a6a" stroke-width=".8" stroke-linecap="round"/>`},
 2:{at:[92, 0], hang:true, svg:`<path d="M0 0 V6" stroke="#8a7a6a" stroke-width=".6"/><g transform="translate(0 11)">
   <path d="M-13 -0.6 L-14.4 -6.4 L-11.2 -6.4 L-8.4 -1.6Z" fill="#c3c9d2"/><path d="M-13 -1 Q-6 -3.2 8 -3 Q12.6 -2.6 12.6 0 Q12.6 2.4 8 2.4 Q-4 2.2 -13 0.6Z" fill="#e3e7ed"/>
   <rect x="-5" y="-5.2" width="14" height="2.2" rx="1.1" fill="#b8bfc9"/><path d="M13.4 -3.6 V3.6" stroke="#6a6a6a" stroke-width="1.1" stroke-linecap="round"/>
   <path d="M2 2.4 L0.6 5 M5 2.4 L6.4 5" stroke="#8a8f98" stroke-width=".7"/><circle cx="0.6" cy="5.4" r="1.1" fill="#4a4a4a"/><circle cx="6.4" cy="5.4" r="1.1" fill="#4a4a4a"/><circle cx="9.6" cy="-0.6" r=".8" fill="#9aa3b0"/></g>`},
 3:{at:[36, 148], svg:`<rect x="-8.5" y="-2.6" width="17" height="2.6" rx="1" fill="#8a5a3c"/>
   <path d="M-6 -2.6 V-7 H-3 V-9.4 Q0 -12.6 3 -9.4 V-7 H6 V-2.6Z" fill="#d6ecef" stroke="#9cc3cb" stroke-width=".6"/><path d="M-4.5 -2.6 V-6.4 M-1.5 -2.6 V-8.6 M1.5 -2.6 V-8.6 M4.5 -2.6 V-6.4" stroke="#9cc3cb" stroke-width=".5"/>
   <path d="M-7.2 -2.6 V-10 Q-7.2 -17.4 0 -17.4 Q7.2 -17.4 7.2 -10 V-2.6" fill="#ffffff" fill-opacity=".28" stroke="#bcd9e0" stroke-width=".8"/>
   <path d="M-4.6 -12.6 Q-3.6 -15.4 -1 -15.8" stroke="#fff" stroke-width="1" fill="none" stroke-linecap="round"/><circle cx="0" cy="-18.2" r="1.1" fill="#8a5a3c"/>`},
 4:{at:[344, 0], hang:true, svg:`<path d="M0 0 V8" stroke="#8a7a6a" stroke-width=".6"/><g transform="translate(0 8)">
   <path d="M0 0 C-11 0 -12 12 -5 19 L-3 23 H3 L5 19 C12 12 11 0 0 0Z" fill="#3e63a8"/><path d="M-3 1.2 C-7 3 -7.6 9 -5.6 12" stroke="#6d8cc9" stroke-width="1.2" fill="none" stroke-linecap="round"/>
   <path d="M-10.6 8 Q0 11 10.6 8" stroke="#e8b84a" stroke-width="1.4" fill="none"/><path d="M-7 15.4 Q0 17.6 7 15.4" stroke="#e8b84a" stroke-width="1" fill="none"/><circle cx="0" cy="4.2" r="1.5" fill="#e8b84a"/>
   <rect x="-3.8" y="22.6" width="7.6" height="2.4" rx=".7" fill="#e8b84a"/></g>`},
 5:{at:[257, 64], svg:`<g transform="rotate(-14)"><rect x="-8" y="-6" width="16" height="12" rx="1" fill="#fbf6ea" stroke="#c9b08a" stroke-width=".6"/>
   <rect x="-6.4" y="-4.4" width="12.8" height="8.8" fill="none" stroke="#a0333b" stroke-width=".5"/><path d="M-4.4 -1.4 H4.4" stroke="#3a2e22" stroke-width="1.2"/><path d="M-3.4 1.3 H3.4 M-2.2 3 H2.2" stroke="#8a7a6a" stroke-width=".5"/></g>`},
 6:{at:[60, 148], svg:`<path d="M-5.4 0 L-1.6 -17 M5.4 0 L1.6 -17" stroke="#8a5a3c" stroke-width="1.1" stroke-linecap="round"/><path d="M0 -15 V0" stroke="#6e4630" stroke-width=".9"/>
   <path d="M-5.6 -4.2 V-12.8 Q-5.6 -17.6 0 -17.6 Q5.6 -17.6 5.6 -12.8 V-4.2Z" fill="#c9912c"/><path d="M-4.2 -5.4 V-12.6 Q-4.2 -16.2 0 -16.2 Q4.2 -16.2 4.2 -12.6 V-5.4Z" fill="#ecc85e"/>
   <circle cx="0" cy="-12.4" r="1.7" fill="#f2d7b6"/><path d="M-2.9 -5.4 Q-2.7 -10.6 0 -10.6 Q2.7 -10.6 2.9 -5.4Z" fill="#3e63a8"/><path d="M-1.7 -13.4 Q0 -15 1.7 -13.4" stroke="#6e4630" stroke-width=".8" fill="none"/>
   <path d="M-6.6 -3.8 H6.6" stroke="#8a5a3c" stroke-width="1.3" stroke-linecap="round"/>`},
 7:{at:[349, 110], hang:true, svg:`<path d="M0 0 V5" stroke="#7a4e2e" stroke-width="1"/><circle cx="0" cy="5.8" r="1.3" fill="none" stroke="#b07a22" stroke-width=".7"/>
   <path d="M-3 7.2 H3 L4 15 L6 17.6 H-6 L-4 15Z" fill="#d79b34"/><path d="M-4.6 16.2 H4.6" stroke="#b07a22" stroke-width=".7"/><path d="M-1.4 9 V14" stroke="#f3cf7a" stroke-width=".9" stroke-linecap="round"/>
   <circle cx="0" cy="18.9" r="1.3" fill="#8a5a22"/><path d="M1.4 5 Q3.4 7 3.2 10.4" stroke="#c0504a" stroke-width="1" fill="none" stroke-linecap="round"/>`},
 8:{at:[85, 148], svg:`<rect x="-8" y="-2.4" width="16" height="2.4" rx=".5" fill="#ece0c4"/><rect x="-7.6" y="-4.7" width="15.4" height="2.4" rx=".5" fill="#f7eedb"/><rect x="-8.3" y="-7" width="16" height="2.4" rx=".5" fill="#ece0c4"/>
   <path d="M-7.6 -4.7 H7.8 M-8 -2.4 H8" stroke="#d6c39c" stroke-width=".45"/><path d="M2.2 -7.2 V0" stroke="#c0504a" stroke-width="1"/>
   <path d="M2.2 -7.4 q-2.4 -2.2 -3.4 -.3 M2.2 -7.4 q2.4 -2.2 3.4 -.3" stroke="#c0504a" stroke-width=".8" fill="none"/><path d="M-7.4 -7.6 L-1 -9.6" stroke="#a8844a" stroke-width="1" stroke-linecap="round"/>`},
 9:{at:[301, 104], svg:`<rect x="-6" y="-2" width="12" height="2" rx=".5" fill="#8a5a3c"/><path d="M-5 -2 L-4.2 -11 H4.2 L5 -2Z" fill="#efe2c4"/>
   <path d="M-3.2 -11 L-2.7 -17 H2.7 L3.2 -11Z" fill="#e3d2ae"/><rect x="-1.8" y="-21" width="3.6" height="4" fill="#efe2c4"/><path d="M-4.6 -11 H4.6 M-3 -17 H3" stroke="#cdb994" stroke-width=".8"/>
   <rect x="-1" y="-8" width="2" height="2.6" rx=".4" fill="#b99a6e"/><path d="M0 -25.6 C-2.1 -23.4 -1.6 -21.5 0 -21 C1.6 -21.5 2.1 -23.4 0 -25.6Z" fill="#f2a83a"/>`},
 10:{at:[108, 148], svg:`<g transform="rotate(-6)"><rect x="-7" y="-14" width="14" height="14" rx="1" fill="#2f5fa8"/><path d="M-5.6 -11.8 H5.6" stroke="#e9e3d0" stroke-width=".7" stroke-dasharray="1 1.3"/>
   <ellipse cx="-0.6" cy="-6.6" rx="3.8" ry="1.9" fill="#f0c75a"/><circle cx="3.4" cy="-7.6" r="1.5" fill="#f0c75a"/><path d="M3.6 -8.9 Q5.4 -10.4 4.8 -11.2" stroke="#f0c75a" stroke-width=".7" fill="none"/>
   <path d="M-3.4 -5.2 V-2.6 M-1.6 -5.2 V-2.6 M0.8 -5.2 V-2.6 M2.6 -5.2 V-2.6" stroke="#f0c75a" stroke-width=".8"/><path d="M-4.3 -7 Q-5.8 -6.4 -5.6 -4.6" stroke="#f0c75a" stroke-width=".5" fill="none"/></g>`}
};
/* Two quiet days (D-67): the calendar shows the real date, with something small on the counter. */
const TREAT = {
 cake:`<ellipse cx="0" cy="0" rx="11.5" ry="2" fill="#f8efdd" stroke="#e0cda8" stroke-width=".6"/><rect x="-8" y="-9.5" width="16" height="9.5" rx="2" fill="#f3c6cf"/>
   <path d="M-8 -7 Q-6 -4.6 -4 -7 Q-2 -4.6 0 -7 Q2 -4.6 4 -7 Q6 -4.6 8 -7 V-8.4 Q8 -9.5 6.8 -9.5 H-6.8 Q-8 -9.5 -8 -8.4Z" fill="#fff8ec"/>
   <circle cx="-4.6" cy="-3.4" r=".7" fill="#e8a93c"/><circle cx="-1" cy="-2.4" r=".7" fill="#7fb3d5"/><circle cx="3" cy="-3.6" r=".7" fill="#c0504a"/><circle cx="5.6" cy="-2.2" r=".7" fill="#5f8f4e"/>
   <rect x="-0.8" y="-15.4" width="1.6" height="6" rx=".6" fill="#7fb3d5"/><path d="M0 -20 C-1.7 -18 -1.3 -16 0 -15.6 C1.3 -16 1.7 -18 0 -20Z" fill="#f2a83a"/>`,
 flowers:`<path d="M-1.4 -9 Q-3 -14.6 -5 -17.6 M0 -9 V-19.6 M1.4 -9 Q3.2 -14 5.2 -17" stroke="#5f8f4e" stroke-width="1" fill="none" stroke-linecap="round"/>
   <path d="M-4.2 0 H4.2 L4.8 -9.6 H-4.8Z" fill="#d6ecef" stroke="#bcd9e0" stroke-width=".6" opacity=".95"/><path d="M-2.6 -7.6 V-2.4" stroke="#fff" stroke-width=".8" stroke-linecap="round"/>
   <circle cx="-5" cy="-18.2" r="2.5" fill="#e98aa0"/><circle cx="0" cy="-20.4" r="2.7" fill="#f4d35e"/><circle cx="5.4" cy="-17.4" r="2.4" fill="#c9a0dc"/>
   <circle cx="-5" cy="-18.2" r=".9" fill="#fff3c4"/><circle cx="0" cy="-20.4" r="1" fill="#e8a93c"/><circle cx="5.4" cy="-17.4" r=".9" fill="#fff3c4"/>`};
let lastDayMark = null;
let lastSouv = null;
function drawSouvenirs(chs) {
  const before = lastSouv === null ? null : lastSouv ? lastSouv.split(',') : [];
  els.souv.innerHTML = chs.map(ch => { const o = SOUV[ch]; if (!o) return '';
    const fresh = before && !before.includes(String(ch));
    return `<g transform="translate(${o.at[0]} ${o.at[1]})"><g class="sv${fresh ? ' new' : ''}"><g${o.hang ? ' class="sway"' : ''}>${o.svg}</g></g></g>`; }).join('');
  lastSouv = chs.join(',');
}
/* One glowing jar on the lower shelf for each open shelf of fragments (four at first, up to seven). */
let lastJars = '';
function drawJars(decks) {
  const n = decks.length, gap = n <= 4 ? 28 : 19.5, sc = n <= 4 ? 1 : 0.74;
  els.jars.innerHTML = decks.map((d, i) => { const x = 284 + (i - (n - 1) / 2) * gap;
    return `<g transform="translate(${x.toFixed(1)} 160) scale(${sc})"><rect x="-9" y="-24" width="18" height="24" rx="5" fill="#fff8ec" opacity=".45" stroke="#d9c3a0"/><rect x="-6" y="-28" width="12" height="5" rx="1.5" fill="#9b6842"/><circle class="orb" style="animation-delay:${i * -1.1}s" cx="0" cy="-11" r="9" fill="${d.color}" opacity=".28"/><circle cx="0" cy="-11" r="4.6" fill="${d.color}"/></g>`; }).join('');
}
let lastDay = null, lastPhase = null, lastChapter = null;
/* A still, neutral portrait of a regular (head and shoulders) for the family album. */
function portrait(L, who = {}) {
  const host = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const p = makePuppet(L, host, 1, MC.Wear.pick({...who, look:L}));
  p.blink = 1; p.happy = 0; p.talk = 0; renderPuppet(p);
  /* Leave room for a tall hat or a bun, and come in closer when there's neither. */
  const top = ['top', 'capotain', 'felt'].includes(L.hat) ? -164 : L.hat && L.hat !== 'none' && L.hat !== 'headband' || L.hairStyle === 'bun' ? -138 : -124, h = -36 - top, w = h * 0.86;
  return `<svg viewBox="${(-w / 2).toFixed(1)} ${top} ${w.toFixed(1)} ${h}" aria-hidden="true">${p.g.innerHTML}</svg>`;
}
const Scene = {
  mount(host) {
    root = host; host.innerHTML = stageSVG(); svgEl = host.querySelector('svg');
    for (const id of ['paperDefs','wains','pnls','stars','sunGlow','moon','clouds','rain','sign','beams','nightWall','nightFront','cone','fairy','wares','keeps','jars','souv','calMon','calDay','treat','skyTop','skyBot','sun','bld','front','roadDeco','balloons','road','curb','walk','lampGlow','signTxt','bunting','walkers','cars','cust','owl','owlCounter','motes','bell','memFrame','memArt','memFlash','calPage','calFall']) els[id] = svgEl.querySelector('#' + id);
    const q = c => els.owl.querySelector(c);
    owl.el = {root:q('.oRoot'), head:q('.oHead'), eyes:q('.oEyes'), shut:q('.oShut'), wl:q('.oWingL'), wr:q('.oWingR'), zz:q('.oZz'), beak:q('.oBeak')};
    requestAnimationFrame(frame);
  },
  /* Called after every render with the game state. */
  sync(S) {
    { const open = MC.DECKS.filter(d => d.ch <= S.chapter), jk = open.map(d => d.id).join('');
      if (jk !== lastJars) { lastJars = jk; drawJars(open); } }
    /* A memory's souvenir appears once its letter has been read (not while the echoes fly to the frame). */
    { const done = MC.rules.endlessOn(), now = S.arch && S.arch.done && S.modal !== 'memory' && !Scene.pendingMemory, got = [];
      for (let ch = 1; ch <= 10; ch++) if (ch < S.chapter || (ch === S.chapter && (now || done))) got.push(ch);
      if (got.join(',') !== lastSouv) drawSouvenirs(got); }
    { const sd = MC.rules.specialDay(), k = sd ? sd.month + sd.day : '';
      if (k !== lastDayMark) { lastDayMark = k; els.calMon.textContent = sd ? sd.month : 'JUNE'; els.calDay.textContent = sd ? sd.day : '12'; els.treat.innerHTML = sd ? TREAT[sd.thing] || '' : ''; } }
    { const E = MC.rules.ERA(), endless = MC.rules.endlessOn(), key = E.ch + (endless ? 'e' : '');
      if (key !== lastChapter) { lastChapter = key; setScene(E.scene, E.hats, endless ? 11 : E.ch); } }
    setWeather(S);
    let t = 0.04, open = false, c = null;
    if (S.phase === 'shop') { t = 0.05 + 0.85 * S.shop.ci / S.shop.queue.length; open = true; c = S.shop.cur; }
    if (S.phase === 'closed') t = 0.92;
    if (S.phase === 'market') t = 1;
    setTime(t, open); drawCase(S); drawKeeps(S);
    if (MC.Music) MC.Music.setNight(S.phase === 'closed' || S.phase === 'market');
    setEvent(S.phase === 'prep' || S.phase === 'shop' ? S.event : null);
    owl.mode = S.phase === 'closed' || S.phase === 'market' || MC.rules.endlessOn() ? 'doze' : 'awake';
    if (S.arch) lightMemory(MC.rules.endlessOn() ? 4 : S.arch.given.length - (Scene.pendingMemory ? 1 : 0));
    if (S.phase === 'prep' && lastDay !== null && S.day !== lastDay) tearCalendar();
    lastDay = S.day; lastPhase = S.phase;
    setCustomer(c);
  },
  react(out, c) { if (out && out.memory) Scene.pendingMemory = true; return react(out, c).finally(() => { Scene.pendingMemory = false; }); },
  talk(sec) { if (cur && cur.kind === 'person') cur.talk = sec; else if (cur) owl.talk = sec; },
  memoryArt,
  ready() { return queue; }
};
Scene.portrait = portrait;
/* The Archivist's face, for letters and beside her words. */
Scene.owlFace = () => `<svg viewBox="-38 -110 76 88" aria-hidden="true">${owlSVG().replace(/<g class="oZz"[\s\S]*?<\/g>/, '')}</svg>`;
MC.Scene = Scene;
/* Shared drawing helpers for the art files (used when they draw, after this file has loaded). */
ART.lib = {shade, mix, crowdRow, winLights, HORSE, SPARK, part:(cls, i, lit) => `${cls} ${cls}${i}${lit >= i ? ' on' : ''}`};
})();
