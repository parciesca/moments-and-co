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
function hairBack(L) {
  const hair = L.hair;
  if (L.hairStyle === 'long') return `<path d="M-23 -84 C-29 -60 -27 -48 -20 -44 L20 -44 C27 -48 29 -60 23 -84Z" fill="${hair}"/>`;
  if (L.hairStyle === 'pony') return `<path d="M14 -92 C36 -88 36 -60 27 -48 C22 -56 22 -74 12 -82Z" fill="${hair}"/>`;
  return '';
}
function hairFront(L) {
  const hair = L.hair;
  let s = L.hairStyle === 'bob' ? `<path d="M-21 -64 C-25 -98 25 -98 21 -64 L16 -64 C16 -82 8 -89 -4 -89 C-12 -87 -16 -80 -16 -64Z" fill="${hair}"/>`
    : `<path d="M-19 -80 C-19 -101 19 -101 19 -80 C12 -91 -6 -93 -19 -80Z" fill="${hair}"/>`;
  if (L.hairStyle === 'bun' && !(ART.hats[L.hat] && ART.hats[L.hat].covers)) s += `<circle cx="0" cy="-100" r="8" fill="${hair}"/>`;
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
    case 'mobcap': return `<path d="M-23 -82 C-26 -108 26 -108 23 -82 C14 -88 -14 -88 -23 -82Z" fill="${hc}"/><path d="M-24 -82 Q-18 -78 -12 -82 Q-6 -78 0 -82 Q6 -78 12 -82 Q18 -78 24 -82" stroke="${shade(hc, -0.12)}" stroke-width="2" fill="none"/><rect x="-20" y="-89" width="40" height="3" rx="1.5" fill="${L.band || '#c0504a'}"/>`;
    default: { const h = ART.hats[L.hat]; if (h) return h(L, hc); }
  }
  return '';
}
function headSVG(L) {
  let s = hairBack(L) + `<circle cx="0" cy="-78" r="19" fill="${L.skin}"/>` + hairFront(L);
  s += `<g class="pEyes"><ellipse cx="-7" cy="-78" rx="2.5" ry="3.3" fill="#2a1c24"/><ellipse cx="7" cy="-78" rx="2.5" ry="3.3" fill="#2a1c24"/><circle cx="-6.1" cy="-79.5" r=".9" fill="#fff"/><circle cx="7.9" cy="-79.5" r=".9" fill="#fff"/></g>`;
  s += `<g class="pHappy" opacity="0" fill="none" stroke="#2a1c24" stroke-width="1.8" stroke-linecap="round"><path d="M-10 -77 Q-7 -81.5 -4 -77"/><path d="M4 -77 Q7 -81.5 10 -77"/></g>`;
  s += `<circle cx="-12" cy="-71" r="3.6" fill="#e07a7a" opacity=".38"/><circle cx="12" cy="-71" r="3.6" fill="#e07a7a" opacity=".38"/>`;
  s += `<path class="pMouthC" d="M-4 -70 Q0 -66.5 4 -70" stroke="#2a1c24" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse class="pMouthO" cx="0" cy="-69" rx="2.6" ry="2.3" fill="#7a3b3b" opacity="0"/>`;
  if (L.acc === 'glasses') s += `<g class="pGlasses" fill="none" stroke="#2a1c24" stroke-width="1.3"><circle cx="-7" cy="-78" r="5"/><circle cx="7" cy="-78" r="5"/><path d="M-2 -78h4"/></g>`;
  if (L.acc === 'goggles') s += `<g class="pGog"><rect x="-19" y="-93" width="38" height="4" fill="#5b4a3a"/><circle cx="-7" cy="-92" r="5.5" fill="#9fd3ea" stroke="#5b4a3a" stroke-width="2"/><circle cx="7" cy="-92" r="5.5" fill="#9fd3ea" stroke="#5b4a3a" stroke-width="2"/><circle cx="-8.5" cy="-93.5" r="1.4" fill="#fff" opacity=".8"/></g>`;
  s += `<g class="pHat">${hatSVG(L)}</g>`;
  return s;
}
const SPARK = 'M0 -5 L1.3 -1.3 L5 0 L1.3 1.3 L0 5 L-1.3 1.3 L-5 0 L-1.3 -1.3Z';
function puppetSVG(L) {
  const coat = L.coat, mitt = shade(coat, -0.14);
  let s = `<g class="pRoot"><g class="pBody">`;
  s += `<path d="M-31 0 C-35 -42 -24 -68 0 -68 C24 -68 35 -42 31 0 Z" fill="${coat}"/>`;
  s += `<path d="M-12 -66 L-3 -46 L-17 -60Z M12 -66 L3 -46 L17 -60Z" fill="${shade(coat, -0.2)}"/><path d="M-9 -67 L0 -53 L9 -67Z" fill="#f7efe2"/>`;
  s += `<circle cx="0" cy="-36" r="2" fill="${shade(coat, -0.3)}"/><circle cx="0" cy="-24" r="2" fill="${shade(coat, -0.3)}"/>`;
  if (L.acc === 'satchel') s += `<path d="M-24 -60 L24 -14" stroke="#6b4428" stroke-width="5"/><rect x="12" y="-22" width="24" height="18" rx="3" fill="#7a4e2e"/><rect x="12" y="-22" width="24" height="7" rx="3" fill="#8c5c36"/>`;
  if (L.acc === 'scarf') s += `<path d="M-16 -66 Q0 -56 16 -66 L16 -57 Q0 -47 -16 -57Z" fill="${L.scarf}"/><path d="M5 -56 L11 -36 L1 -38Z" fill="${L.scarf}"/>`;
  if (L.prop === 'dogtag') s += `<path d="M-9 -66 Q0 -47 9 -66" stroke="#cfd5dd" stroke-width="1.4" fill="none"/><rect x="-4.5" y="-51" width="9" height="12" rx="2.2" fill="#dfe4ea" stroke="#9aa4b0" stroke-width=".8"/><path class="pGlint" d="${SPARK}" transform="translate(3 -48)" fill="#fff" opacity="0"/>`;
  if (L.prop === 'disc') s += `<path d="M-9 -66 Q0 -47 9 -66" stroke="#8a6a4a" stroke-width="1.4" fill="none"/><circle cx="0" cy="-45" r="5.5" fill="#c9a77e" stroke="#8a6a4a" stroke-width=".8"/><path class="pGlint" d="${SPARK}" transform="translate(3 -48)" fill="#fff" opacity="0"/>`;
  if (L.prop === 'token') s += `<path d="M-9 -66 Q0 -47 9 -66" stroke="#6b4428" stroke-width="1.4" fill="none"/><circle cx="0" cy="-45" r="6" fill="#e8a93c" stroke="#b07a22" stroke-width="1"/><circle cx="0" cy="-45" r="2.4" fill="none" stroke="#b07a22" stroke-width=".9"/><path class="pGlint" d="${SPARK}" transform="translate(3 -48)" fill="#fff" opacity="0"/>`;
  if (L.prop === 'map') s += `<g class="pMap" opacity="0"><rect x="-18" y="-44" width="36" height="22" rx="2" fill="#f3e4c8" stroke="#b9a37f"/><path d="M-12 -36 q6 -4 10 1 t9 3 M-10 -28 q8 2 16 -2" stroke="#7a6450" stroke-width="1" fill="none"/><circle cx="8" cy="-31" r="1.6" fill="#c0504a"/></g>`;
  if (L.prop === 'book') s += `<g class="pBook" opacity="0"><path d="M-17 -42 L0 -38.5 L17 -42 L17 -22 L0 -18.5 L-17 -22Z" fill="#7a3e48"/><path d="M-15 -40 L0 -37 L0 -21 L-15 -24Z M15 -40 L0 -37 L0 -21 L15 -24Z" fill="#fbf3e2"/><path d="M-12 -35 l9 1.8 M-12 -31 l9 1.8 M-12 -27 l7 1.4 M3 -33.2 l9 -1.8 M3 -29.2 l9 -1.8" stroke="#b9a37f" stroke-width=".8"/><path class="pPage" d="M0 -37 L14.5 -40 L14.5 -24 L0 -21Z" fill="#fffaf0" stroke="#d9c3a0" stroke-width=".6"/></g>`;
  if (L.prop === 'scroll') s += `<g class="pBook" opacity="0"><rect x="-15" y="-40" width="30" height="17" fill="#f3e4c8"/><path d="M-11 -35 h22 M-11 -31 h22 M-11 -27 h15" stroke="#b9a37f" stroke-width=".8"/><rect x="-19" y="-42" width="5" height="21" rx="2.5" fill="#9b6842"/><rect x="14" y="-42" width="5" height="21" rx="2.5" fill="#9b6842"/></g>`;
  if (L.prop === 'tablet') s += `<g class="pBook" opacity="0"><rect x="-13" y="-42" width="24" height="19" rx="4" fill="#c99a6e"/><path d="M-9 -37 l2 1 l-2 1 M-4 -37 l2 1 l-2 1 M1 -37 l2 1 l-2 1 M-9 -31 l2 1 l-2 1 M-4 -31 l2 1 l-2 1 M3 -31 l2 1" stroke="#8a5a3a" stroke-width=".9" fill="none"/><path class="pPage" d="M8 -46 L16 -30" stroke="#c9b08a" stroke-width="2" stroke-linecap="round"/></g>`;
  if (L.acc === 'brooch') s += `<circle cx="-18" cy="-50" r="3.8" fill="#e8a93c"/><circle cx="-18" cy="-50" r="1.6" fill="#fff3c4"/><path class="pGlint" d="${SPARK}" transform="translate(-15 -53)" fill="#fff" opacity="0"/>`;
  s += `<g class="pHandL"><circle cx="-31" cy="-24" r="8.5" fill="${mitt}"/></g>`;
  s += `<g class="pHead"><g transform="translate(0 -90) scale(1.32) translate(0 78)">${headSVG(L)}</g></g>`;
  s += `<g class="pHandR"><circle cx="31" cy="-24" r="8.5" fill="${mitt}"/>${L.prop === 'lens' ? `<g class="pLens" opacity="0"><path d="M31 -31 L31 -21" stroke="#7a4e2e" stroke-width="2.6" stroke-linecap="round"/><circle cx="31" cy="-37" r="6.2" fill="#dff1f7" fill-opacity=".55" stroke="#b07a22" stroke-width="1.8"/><path d="M28 -40 q2 -2 4 -1.6" stroke="#fff" stroke-width="1" fill="none"/></g>` : ''}${L.prop === 'stone' ? `<g class="pStone" opacity="0"><ellipse cx="29" cy="-31" rx="5" ry="3.6" fill="#8d8a84"/><ellipse cx="28" cy="-32.2" rx="2" ry="1.1" fill="#b8b4ac"/></g>` : ''}${L.watch ? `<g class="pWatch" opacity="0"><path d="M31 -32 q6 -6 10 2" stroke="#c99a3a" stroke-width="1.2" fill="none"/><circle cx="31" cy="-36" r="5" fill="#e8a93c"/><circle cx="31" cy="-36" r="3.4" fill="#fff8e1"/><path d="M31 -36 v-2.4 M31 -36 h2" stroke="#3a2a1e" stroke-width=".8"/></g>` : ''}</g>`;
  s += `<g class="pPuff" opacity="0"><circle cx="30" cy="-128" r="10" fill="#fffdf6" stroke="#e0cda8"/><text x="30" y="-123.5" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="14" fill="#7a6450">?</text></g>`;
  s += `</g></g>`;
  return s;
}
function owlSVG() {
  return `<g class="oRoot">
  <g class="oWingL"><ellipse cx="-31" cy="-38" rx="10" ry="24" fill="#7a5a3c"/></g><g class="oWingR"><ellipse cx="31" cy="-38" rx="10" ry="24" fill="#7a5a3c"/></g>
  <path d="M-12 2 l-4 8 h8z M12 2 l-4 8 h8z" fill="#e09a3a"/>
  <ellipse cx="0" cy="-44" rx="34" ry="46" fill="#8a6a4a"/><ellipse cx="0" cy="-34" rx="22" ry="26" fill="#ecd7b0"/>
  <path d="M-31 -24 C-28 -46 -12 -40 -8 -38 L0 -14 L8 -38 C12 -40 28 -46 31 -24 L28 4 Q0 14 -28 4Z" fill="#2f7f6e"/>
  <circle cx="0" cy="-8" r="2.4" fill="#e8a93c"/><circle cx="0" cy="0" r="2.4" fill="#e8a93c"/>
  <g class="oHead">
   <path d="M-30 -80 L-24 -104 L-12 -84Z M30 -80 L24 -104 L12 -84Z" fill="#7a5a3c"/>
   <circle cx="-12" cy="-66" r="12" fill="#fbf3e2"/><circle cx="12" cy="-66" r="12" fill="#fbf3e2"/>
   <g class="oEyes"><circle cx="-11" cy="-65" r="5.5" fill="#2a1c24"/><circle cx="13" cy="-65" r="5.5" fill="#2a1c24"/><circle cx="-9" cy="-67" r="1.7" fill="#fff"/><circle cx="15" cy="-67" r="1.7" fill="#fff"/></g>
   <g class="oShut" opacity="0" fill="none" stroke="#5a3f28" stroke-width="2" stroke-linecap="round"><path d="M-19 -65 Q-12 -60 -5 -65"/><path d="M5 -65 Q12 -60 19 -65"/></g>
   <g fill="none" stroke="#e8a93c" stroke-width="2"><circle cx="-12" cy="-66" r="14"/><circle cx="12" cy="-66" r="14"/><path d="M-26 -68 L-32 -72M26 -68 L32 -72"/></g>
   <path class="oBeak" d="M-4 -54 L0 -45 L4 -54Z" fill="#e8a93c"/>
  </g>
  <g class="oZz" opacity="0" font-family="Fredoka, Nunito, sans-serif" font-weight="600" fill="#7a6450"><text class="z1" x="26" y="-96" font-size="13">z</text><text class="z2" x="36" y="-110" font-size="17">z</text></g>
  </g>`;
}

/* ---------- the memory pictures, each in three parts that light up ---------- */
function memory1(lit, cls) {
  const on = i => lit >= i ? ' on' : '';
  let tv = '';
  for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { const x = 25 + i * 18.5, y = 30 + j * 15;
    tv += `<rect x="${x}" y="${y}" width="15" height="11" rx="2" fill="#2b2433"/><rect x="${x + 1.5}" y="${y + 1.5}" width="12" height="8" rx="1.5" fill="#cfe7ff"/><circle cx="${x + 10}" cy="${y + 4}" r="1.6" fill="#f6f2e2"/><circle cx="${x + 5.5}" cy="${y + 6.5}" r="1.1" fill="#ffffff"/>`; }
  let aw = ''; for (let i = 0; i < 9; i++) aw += `<rect x="${16 + i * 10}" y="17" width="10" height="7" fill="${i % 2 ? '#f2d7a7' : '#c8553d'}"/>`;
  let crowd = '';
  [[10,82,8],[24,78,9],[40,84,8],[86,80,9],[101,84,8],[114,79,9],[54,90,7],[74,91,7]].forEach(([x, y, r]) => {
    crowd += `<path d="M${x - r * 1.8} 100 Q${x - r * 1.8} ${y + r * 0.9} ${x} ${y + r * 0.9} Q${x + r * 1.8} ${y + r * 0.9} ${x + r * 1.8} 100Z" fill="#2a2238"/><circle cx="${x}" cy="${y}" r="${r}" fill="#2a2238"/><path d="M${x - r * 0.8} ${y - r * 0.55} Q${x} ${y - r * 1.15} ${x + r * 0.8} ${y - r * 0.55}" stroke="#9cc4ee" stroke-width="1.1" fill="none"/>`; });
  const you = `<path d="M42 100 Q42 79 64 78 Q86 79 86 100Z" fill="#3d2f52"/><circle cx="64" cy="69" r="9.5" fill="#3d2f52"/>
    <path d="M57 63 q-3 7 -1 13 M71 63 q3 7 1 13" stroke="#4a3a63" stroke-width="4" stroke-linecap="round" fill="none"/>
    <ellipse cx="64" cy="57" rx="7" ry="8" fill="#4a3a63"/><circle cx="64" cy="44" r="6.5" fill="#4a3a63"/>
    <circle cx="57.5" cy="42" r="2.6" fill="#4a3a63"/><circle cx="70.5" cy="42" r="2.6" fill="#4a3a63"/>
    <path d="M59 53 L45 41" stroke="#4a3a63" stroke-width="3.2" stroke-linecap="round"/><path d="M69 54 Q72 60 70 64" stroke="#4a3a63" stroke-width="3" stroke-linecap="round" fill="none"/>
    <rect x="81" y="80" width="5" height="7" rx="1" fill="#f8f1e4"/>
    <path d="M55 66 Q64 58 73 66" stroke="#ffd27a" stroke-width="1.2" fill="none"/><path d="M58.5 41 Q64 36.5 69.5 41" stroke="#ffd27a" stroke-width="1.1" fill="none"/><path d="M58 52 Q64 48 70 52" stroke="#ffd27a" stroke-width="1" fill="none"/>`;
  return `<rect width="120" height="100" fill="#232647"/><circle cx="12" cy="8" r=".9" fill="#f6e7b0"/><circle cx="104" cy="11" r=".9" fill="#f6e7b0"/><circle cx="62" cy="6" r=".7" fill="#f6e7b0"/>
   <rect x="0" y="66" width="120" height="34" fill="#2e2c48"/>
   <g class="${cls} ${cls}1${on(1)}"><rect x="16" y="22" width="88" height="44" rx="2" fill="#3a2f45"/>${aw}<rect x="20" y="26" width="80" height="36" fill="#cfe7ff" opacity=".18"/>${tv}</g>
   <g class="${cls} ${cls}2${on(2)}">${crowd}</g>
   <g class="${cls} ${cls}3${on(3)}">${you}</g>`;
}


/* ---------- the street through the window, one per era ---------- */
const SCENES = {
  main:{base:'#c9a58f', road:'#9a9084', curb:'#cdbca2', walk:'#e2cfae', vehicles:['car']},
  jazz:{base:'#b9826a', road:'#8e8478', curb:'#c4b49a', walk:'#dccaa8', vehicles:['oldcar','oldcar','tram']},
  gaslight:{base:'#a99a94', road:'#8a8178', curb:'#b9ad9c', walk:'#d6c7ae', vehicles:['cab']},
  printers:{base:'#cdb08a', road:'#9b8f7c', curb:'#b8a88e', walk:'#d9c7a5', vehicles:['cart','cab']}
};
const sceneDef = n => SCENES[n] || ART.scenes[n] || SCENES.main;
const winLights = pts => `<g class="lit" fill="#ffd27a">${pts.map(([x, y, w = 6, h = 7]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1"/>`).join('')}</g>`;
function streetSVG(sc) {
  if (ART.scenes[sc]) return ART.scenes[sc].street();
  if (sc === 'jazz') return `<path d="M20 46 L204 54" stroke="#3a2e2a" stroke-width=".8"/>
    <rect class="b" x="22" y="74" width="34" height="56"/><rect class="bd" x="21" y="71" width="36" height="4"/>
    <path d="M66 58 V46 M78 58 V46" stroke="#3a2e2a" stroke-width="1.2"/><rect x="64" y="36" width="16" height="12" rx="3" fill="#7a5a44"/><path d="M63 37 L72 30 L81 37Z" fill="#5a4030"/>
    <rect class="b" x="58" y="58" width="36" height="72"/><rect class="bd" x="57" y="55" width="38" height="4"/>
    <rect class="b" x="98" y="80" width="48" height="50"/><rect class="bd" x="97" y="77" width="50" height="4"/>
    <rect x="100" y="97" width="44" height="10" rx="1" fill="#f2d7a7"/><text x="122" y="104.4" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="6.5" fill="#7a3e48">PICTURES</text>
    <g class="glow" fill="#fff1b8">${Array.from({length:9}, (_, i) => `<circle cx="${102 + i * 5}" cy="95.5" r="1.2"/><circle cx="${102 + i * 5}" cy="108.5" r="1.2"/>`).join('')}</g>
    <rect class="b" x="150" y="68" width="30" height="62"/><rect class="bd" x="149" y="65" width="32" height="4"/>
    <path d="M152 80 H178 L152 92 H178 L152 104 H178" stroke="#3a2e2a" stroke-width=".9" fill="none"/>
    <rect class="b" x="182" y="86" width="22" height="44"/>
    ${winLights([[28,82],[42,82],[28,96],[64,66],[80,66],[64,80],[80,94],[106,86],[132,86],[158,74],[170,74],[188,94]])}`;
  if (sc === 'gaslight') return `<rect class="b" x="22" y="78" width="44" height="52"/><rect class="bd" x="28" y="70" width="5" height="9"/><rect class="bd" x="54" y="72" width="5" height="7"/>
    <rect class="b" x="68" y="70" width="38" height="60"/><rect class="bd" x="74" y="62" width="5" height="9"/><rect class="bd" x="94" y="63" width="5" height="8"/>
    <rect class="b" x="112" y="40" width="22" height="90"/><path class="bd" d="M110 41 L123 20 L136 41Z"/>
    <circle class="glow" cx="123" cy="56" r="6" fill="#f3e7c0"/><path d="M123 56 V52 M123 56 L126 57.5" stroke="#3a2a2a" stroke-width="1"/>
    <rect class="b" x="138" y="80" width="36" height="50"/><rect class="bd" x="144" y="72" width="5" height="9"/><rect class="bd" x="164" y="73" width="5" height="8"/>
    <rect class="b" x="176" y="74" width="28" height="56"/>
    ${winLights([[28,86,5,8],[40,86,5,8],[52,86,5,8],[74,78,5,8],[86,78,5,8],[74,94,5,8],[98,94,5,8],[118,72,4,7],[118,90,4,7],[144,88,5,8],[160,88,5,8],[182,82,5,8],[194,96,5,8]])}
    <rect x="20" y="104" width="184" height="24" fill="#f4eee6" opacity=".16"/>`;
  if (sc === 'printers') return `<rect class="b" x="22" y="76" width="30" height="54"/><path class="bd" d="M20 77 L37 56 L54 77Z"/>
    <rect class="b" x="54" y="66" width="34" height="64"/><path class="bd" d="M52 67 L71 44 L90 67Z"/><rect class="bd" x="66" y="54" width="10" height="9"/>
    <rect class="b" x="92" y="80" width="40" height="50"/><path class="bd" d="M90 81 L112 62 L134 81Z"/>
    <path d="M112 87 H130 M128 87 V90" stroke="#3a2e2a" stroke-width="1"/><rect x="116" y="90" width="22" height="10" rx="1" fill="#f2d7a7" stroke="#8a6a4a" stroke-width=".6"/><text x="127" y="97.2" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="5.6" fill="#5b3f6b">PRESS</text>
    <g fill="#f8f1e4" opacity=".9"><rect x="95" y="104" width="6" height="8"/><rect x="103" y="108" width="5" height="7"/><rect x="61" y="100" width="5" height="7"/><rect x="26" y="106" width="6" height="7"/></g>
    <rect class="b" x="134" y="70" width="32" height="60"/><path class="bd" d="M132 71 L150 50 L168 71Z"/>
    <rect class="b" x="168" y="82" width="36" height="48"/><path class="bd" d="M166 83 L186 64 L206 83Z"/>
    <g stroke="#5a4636" stroke-width=".9" opacity=".55"><path d="M22 92 H52 M22 110 H52 M54 86 H88 M54 106 H88 M134 90 H166 M168 100 H204"/></g>
    <path d="M58 92 H64 M146 88 H152" stroke="#3a2e2a" stroke-width="1"/><path class="glow" d="M64 90 l3 3 l-3 4 l-3 -4z M152 86 l3 3 l-3 4 l-3 -4z" fill="#ffd27a"/>
    ${winLights([[28,84,4,6],[40,84,4,6],[28,98,4,6],[60,74,5,7],[76,74,5,7],[60,92,5,7],[98,88,5,7],[140,78,4,6],[154,78,4,6],[140,96,4,6],[174,90,5,7],[190,90,5,7]])}`;
  return `<rect class="b" x="24" y="84" width="30" height="46"/><rect class="b" x="56" y="66" width="38" height="64"/><rect class="b" x="98" y="90" width="26" height="40"/><rect class="b" x="126" y="72" width="40" height="58"/><rect class="b" x="170" y="88" width="32" height="42"/>
    <rect x="60" y="102" width="30" height="5" rx="1" fill="#e07aa8"/><text class="glow" x="75" y="98" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="8" fill="#ffd1e6">DINER</text>
    ${winLights([[30,92],[42,92],[30,106],[64,76],[80,76],[64,88],[104,98],[132,80],[148,80],[132,94],[156,94],[176,96],[190,96],[176,110]])}`;
}
function frontSVG(sc) {
  if (ART.scenes[sc]) return ART.scenes[sc].front ? ART.scenes[sc].front() : '';
  if (sc === 'gaslight') return `<rect x="187" y="112" width="2.4" height="40" fill="#2a2622"/><path d="M184 112 L192.4 112 L190.8 104 L185.6 104Z" fill="#2a2622"/><circle class="lit" cx="188.2" cy="108" r="9" fill="url(#glowG)"/><rect class="glow" x="186" y="105" width="4.4" height="6" fill="#ffe7a8"/>`;
  if (sc === 'printers') return `<rect x="30" y="118" width="2" height="34" fill="#3a2e2a"/><path d="M27 118 h8 l-1 -7 h-6z" fill="#3a2e2a"/><circle class="lit" cx="31" cy="115" r="8" fill="url(#glowG)"/><rect class="glow" x="29.2" y="112" width="3.6" height="5" fill="#ffd27a"/>`;
  return '';
}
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
function memory2(lit, cls) { const on = i => lit >= i ? ' on' : '';
  return `<rect width="120" height="100" fill="#1b1d3a"/><circle cx="14" cy="10" r=".8" fill="#f6e7b0"/><circle cx="98" cy="6" r=".8" fill="#f6e7b0"/><circle cx="40" cy="14" r=".6" fill="#f6e7b0"/>
   <rect x="0" y="66" width="120" height="34" fill="#24223a"/><rect x="6" y="58" width="26" height="9" fill="#2a2840"/><rect x="88" y="56" width="28" height="11" fill="#2a2840"/>
   <g class="${cls} ${cls}1${on(1)}"><path d="M20 68 L48 4 L56 6Z" fill="#e8eefc" opacity=".22"/><path d="M102 68 L70 2 L78 1Z" fill="#e8eefc" opacity=".22"/>
    <g transform="translate(64 24)"><ellipse cx="0" cy="0" rx="10" ry="2.2" fill="#cfd6de"/><rect x="-8" y="-1.6" width="17" height="2" rx="1" fill="#e6eaef"/><path d="M-9 0 L-12 -3 V1Z" fill="#cfd6de"/><circle cx="10" cy="0" r="1.6" fill="#fff3c4"/><circle cx="-8" cy="-1" r=".8" fill="#ffd27a"/><circle cx="8.5" cy="-1" r=".8" fill="#ffd27a"/></g></g>
   <g class="${cls} ${cls}2${on(2)}">${crowdRow([[8,80,7],[22,84,8],[36,78,7],[86,80,8],[100,85,7],[114,79,8],[48,90,6],[78,91,6]], '#2a2238', '#9cc4ee', 'cap')}</g>
   <g class="${cls} ${cls}3${on(3)}"><path d="M44 100 Q44 80 64 79 Q84 80 84 100Z" fill="#3d2f52"/><circle cx="64" cy="71" r="9" fill="#3d2f52"/>
    <path d="M54 84 L50 66 M74 84 L78 66" stroke="#3d2f52" stroke-width="4" stroke-linecap="round"/><ellipse cx="64" cy="60" rx="6" ry="7" fill="#5a4878"/><circle cx="64" cy="48" r="5.5" fill="#5a4878"/>
    <path d="M58.5 46 Q64 41.5 69.5 46" stroke="#ffd27a" stroke-width="1.1" fill="none"/><path d="M58 56 Q64 52 70 56" stroke="#ffd27a" stroke-width="1" fill="none"/><path d="M56 68 Q64 61 72 68" stroke="#9cc4ee" stroke-width="1" fill="none"/></g>`; }
function memory3(lit, cls) { const on = i => lit >= i ? ' on' : '';
  let grid = ''; for (let x = 14; x <= 106; x += 8) grid += `<path d="M${x} 70 V${(16 + Math.abs(60 - x) * 0.85).toFixed(1)}" stroke="#ffffff" stroke-width=".7"/>`;
  return `<rect width="120" height="100" fill="#efe6d6"/><rect x="0" y="76" width="120" height="24" fill="#d9cdb8"/>
   <g class="${cls} ${cls}1${on(1)}"><path d="M6 72 Q60 4 114 72Z" fill="#d6e6ef"/>${grid}<path d="M6 72 Q60 4 114 72" stroke="#ffffff" stroke-width="2" fill="none"/><path d="M20 72 Q60 28 100 72" stroke="#ffffff" stroke-width="1" fill="none"/>
    <path d="M60 12 L44 76 L54 76Z M70 16 L66 76 L76 76Z" fill="#fff8dc" opacity=".45"/></g>
   <g class="${cls} ${cls}2${on(2)}"><ellipse cx="62" cy="70" rx="14" ry="3" fill="#bcd9e6"/><rect x="60.5" y="56" width="3" height="14" fill="#cfe1ea"/><ellipse cx="62" cy="58" rx="7" ry="2" fill="#bcd9e6"/><path d="M62 52 q-6 2 -7 6 M62 52 q6 2 7 6" stroke="#ffffff" stroke-width="1" fill="none"/>
    ${crowdRow([[78,86,6],[92,82,7],[106,88,6],[66,92,5]], '#7a6a8a', '#fff8dc', 'top')}${crowdRow([[100,94,5]], '#8a6a5a', '#fff8dc', '')}</g>
   <g class="${cls} ${cls}3${on(3)}"><rect x="10" y="61" width="38" height="9" rx="1" fill="#f3e4c8" stroke="#8a6a4a" stroke-width=".6"/><text x="29" y="67.4" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="5" fill="#5b3f6b">Moments &amp; Co.</text>
    <circle cx="29" cy="76" r="5" fill="#4a3a63"/><path d="M19 90 Q19 81 29 81 Q39 81 39 90Z" fill="#4a3a63"/><path d="M24.5 74 Q29 70 33.5 74" stroke="#ffd27a" stroke-width="1" fill="none"/>
    <rect x="12" y="84" width="34" height="14" fill="#9b6842"/><rect x="12" y="84" width="34" height="2.5" fill="#c98f5c"/>
    <circle cx="54" cy="88" r="3.4" fill="#e3c1a0"/><path d="M50 88 Q50 82 54 82 Q58 82 58 88 L56.5 88 Q56.5 84.5 54 84.5 Q51.5 84.5 51.5 88Z" fill="#c8553d"/><path d="M50.5 100 Q50.5 92 54 92 Q57.5 92 57.5 100Z" fill="#c8553d"/></g>`; }
function memory4(lit, cls) { const on = i => lit >= i ? ' on' : '';
  return `<rect width="120" height="100" fill="#d8e6ee"/><rect x="0" y="48" width="120" height="26" fill="#f2dcb8" opacity=".7"/>
   <path d="M0 70 V60 H10 V54 L16 50 L22 54 V58 H34 V52 H38 V58 H52 L58 52 L64 58 H80 V50 H84 V58 H98 L104 53 L110 58 H120 V70Z" fill="#8a7a8a"/>
   <g class="${cls} ${cls}1${on(1)}"><circle cx="58" cy="64" r="5" fill="#d9d2c5" opacity=".7"/><circle cx="64" cy="60" r="4" fill="#d9d2c5" opacity=".6"/><circle cx="60" cy="56" r="3" fill="#d9d2c5" opacity=".5"/>
    <path d="M60 46 C44 44 42 22 52 14 C58 9 62 9 68 14 C78 22 76 44 60 46Z" fill="#3f5fa0"/><path d="M46 24 Q60 28 74 24 M44 33 Q60 37 76 33" stroke="#e7a33e" stroke-width="1.6" fill="none"/><circle cx="60" cy="19" r="2.2" fill="#e7a33e"/>
    <rect x="56" y="46" width="8" height="3" fill="#7a4e2e"/><circle cx="60" cy="50" r="1.4" fill="#ffb347"/></g>
   <g class="${cls} ${cls}2${on(2)}"><circle cx="8" cy="66" r="9" fill="#6f9a5b"/><circle cx="112" cy="64" r="10" fill="#6f9a5b"/><rect x="0" y="72" width="120" height="28" fill="#a9b98e"/>
    ${crowdRow([[46,80,5],[58,78,5.5],[70,81,5],[82,79,5.5],[52,88,5],[66,89,5]], '#3d3550', '#fff8dc', 'tricorne')}</g>
   <g class="${cls} ${cls}3${on(3)}"><path d="M8 78 H44 L40 72 H12Z" fill="#c8553d"/><rect x="12" y="86" width="30" height="12" fill="#9b6842"/><circle cx="27" cy="80" r="4.5" fill="#4a3a63"/><path d="M19 92 Q19 85 27 85 Q35 85 35 92Z" fill="#4a3a63"/>
    <path d="M23 78 Q27 74.5 31 78" stroke="#ffd27a" stroke-width="1" fill="none"/><rect x="20" y="86" width="9" height="4" fill="#f8f1e4"/><path d="M33 86 L38 79" stroke="#f8f1e4" stroke-width="1.2"/>
    <path d="M76 78 H112 L108 72 H80Z" fill="#2f5d62"/><rect x="80" y="86" width="30" height="12" fill="#9b6842"/><circle cx="95" cy="80" r="4.5" fill="#3d3550"/><path d="M87 92 Q87 85 95 85 Q103 85 103 92Z" fill="#3d3550"/>
    <path d="M89 74 L95 69 L101 74Z" fill="#2a1c24" transform="rotate(-18 95 72) translate(1 -3)"/><path d="M102 86 L104 77" stroke="#3d3550" stroke-width="2.4" stroke-linecap="round"/><path d="M91 78 Q95 74.5 99 78" stroke="#9cc4ee" stroke-width="1" fill="none"/></g>`; }
function memoryArt(ch, lit, cls = 'mp') { const f = (typeof ch === 'number' && [memory1, memory2, memory3, memory4][(ch || 1) - 1]) || ART.memories[ch]; return f ? f(lit, cls) : ''; }

/* ---------- the stage ---------- */
let root, svgEl, els = {}, lastT = null;
const X0 = 160, Y0 = 248;
const PERCH = {x:332, y:104, sc:0.5}, COUNTER = {x:160, y:232, sc:0.78};

function stageSVG() {
  let stripes = ''; for (let x = -400; x < 760; x += 28) stripes += `<rect x="${x}" y="0" width="14" height="300" fill="#efdcbc"/>`;
  let planks = ''; for (let x = -390; x < 760; x += 62) planks += `<path d="M${x} 238 V300" stroke="#9b6842" stroke-width="1.4"/>`;

  return `<svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMax meet" role="img" aria-label="The shop" xmlns="http://www.w3.org/2000/svg">
  <defs>
   <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop id="skyTop" offset="0" stop-color="#f6b98c"/><stop id="skyBot" offset="1" stop-color="#fde6c4"/></linearGradient>
   <radialGradient id="glowG"><stop offset="0" stop-color="#ffe7a8" stop-opacity=".8"/><stop offset="1" stop-color="#ffe7a8" stop-opacity="0"/></radialGradient>
   <radialGradient id="moteG"><stop offset="0" stop-color="#fff8dc" stop-opacity="1"/><stop offset=".35" stop-color="#ffe7a8" stop-opacity=".7"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
   <clipPath id="winClip"><path d="M24 150 V58 Q24 24 58 24 H166 Q200 24 200 58 V150 Z"/></clipPath>
  </defs>
  <rect x="-400" y="0" width="1160" height="300" fill="#f4e4c9"/>${stripes}
  <g clip-path="url(#winClip)">
   <rect x="20" y="20" width="184" height="134" fill="url(#skyG)"/>
   <circle id="sun" cx="60" cy="60" r="10" fill="#fff3c4" opacity=".95"/>
   <g id="balloons"></g>
   <g id="bld"></g>
   <rect id="road" x="20" y="128" width="184" height="12" fill="#9a9084"/><rect id="curb" x="20" y="126" width="184" height="3" fill="#cdbca2"/><g id="roadDeco"></g>
   <g id="cars"></g>
   <rect id="walk" x="20" y="140" width="184" height="14" fill="#e2cfae"/><g id="front"></g>
   <g id="walkers"></g>
   <g id="bunting"></g>
   <g transform="translate(30 24)"><path d="M6 0 L10 8 M38 0 L34 8" stroke="#8a6a4a" stroke-width="1"/><rect x="0" y="8" width="44" height="16" rx="4" fill="#fff8ec" stroke="#b07a4a" stroke-width="1.5"/><text id="signTxt" x="22" y="20" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="10" fill="#a0333b">Closed</text></g>
  </g>
  <path d="M24 150 V58 Q24 24 58 24 H166 Q200 24 200 58 V150 Z" fill="none" stroke="#a86b45" stroke-width="7"/>
  <rect x="110" y="24" width="4" height="126" fill="#a86b45"/>
  <rect x="16" y="148" width="192" height="8" rx="2" fill="#c98f5c"/>
  <g id="memFrame"><path d="M237 18 L216 30 M237 18 L258 30" stroke="#8a6a4a" stroke-width="1"/><circle cx="237" cy="18" r="1.6" fill="#8a6a4a"/>
   <g class="wallframe" data-a="albumopen" role="button" aria-label="Your memories"><rect x="211" y="28" width="52" height="45" rx="3" fill="#b07a4a"/><svg id="memArt" x="216" y="33" width="42" height="35" viewBox="0 0 120 100">${memoryArt(1, 0)}</svg></g>
   <rect id="memFlash" x="211" y="28" width="52" height="45" rx="3" fill="#fff3c4" opacity="0"/></g>
  <g id="cal"><circle cx="277" cy="29" r="1.8" fill="#8a7a6a"/><circle cx="295" cy="29" r="1.8" fill="#8a7a6a"/>
   <rect x="270" y="30" width="32" height="10" rx="2" fill="#c8553d"/><text x="286" y="37.6" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="7" fill="#fff" id="calMon">JUNE</text>
   <g id="calPage"><rect x="270" y="40" width="32" height="30" rx="2" fill="#fff8ec" stroke="#e0cda8"/><text x="286" y="62" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="18" fill="#3a2e22" id="calDay">12</text></g>
   <g id="calFall"></g></g>
  <rect x="212" y="104" width="144" height="6" rx="2" fill="#a86b45"/><rect x="212" y="160" width="144" height="6" rx="2" fill="#a86b45"/>
  <g transform="translate(220 104)"><rect x="0" y="-16" width="8" height="16" fill="#5a7fb5"/><rect x="9" y="-20" width="7" height="20" fill="#c0504a"/><rect x="17" y="-14" width="9" height="14" fill="#e7a33e"/><rect x="27" y="-18" width="6" height="18" fill="#3f9482" transform="rotate(10 30 0)"/></g>
  <g transform="translate(284 104)"><path d="M-7 0 L-6 -10 H6 L7 0Z" fill="#c8553d"/><path d="M0 -10 C-10 -16 -9 -26 -2 -24 C-4 -18 -1 -13 0 -10 C1 -14 6 -22 10 -20 C8 -14 3 -11 0 -10Z" fill="#5f9a5b"/></g>
  <g id="jars"></g>
  <g id="souv" pointer-events="none"></g>
  <path d="M178 0 V14" stroke="#4a3a2e" stroke-width="1.5"/><circle id="lampGlow" cx="178" cy="30" r="56" fill="url(#glowG)" opacity=".35"/><path d="M163 27 Q178 8 193 27Z" fill="#2f7f6e"/><circle cx="178" cy="28" r="4" fill="#fff3c4"/>
  <g id="owl">${owlSVG()}</g>
  <g id="cust"></g>
  <rect x="-400" y="226" width="1160" height="12" fill="#d39a63"/><rect x="-400" y="237" width="1160" height="63" fill="#b37a4e"/>${planks}
  <g id="bell" transform="translate(300 227)"><g class="bellIn"><path d="M-10 0 C-10 -13 10 -13 10 0Z" fill="#e8a93c"/><rect x="-12" y="-1" width="24" height="3" rx="1.5" fill="#b07a22"/><circle cx="0" cy="-13" r="2.4" fill="#e8a93c"/></g></g>
  <g transform="translate(28 226)"><path d="M0 0 L22 -5 L44 0 L44 2 L22 -3 L0 2Z" fill="#f8efdd" stroke="#c9b08a" stroke-width=".8"/><path d="M22 -5 V-3" stroke="#c9b08a"/><path d="M5 -1.5 H17 M27 -1.5 H39" stroke="#b9a37f" stroke-width=".7"/></g>
  <g id="treat" transform="translate(92 226)" pointer-events="none"></g>
  <g id="owlCounter"></g>
  <g id="motes"></g>
 </svg>`;
}

/* ---------- actors ---------- */
function makePuppet(L, host, scale = 1) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.innerHTML = puppetSVG(L); host.appendChild(g);
  const q = c => g.querySelector(c);
  return {g, el:{root:q('.pRoot'), head:q('.pHead'), eyes:q('.pEyes'), happy:q('.pHappy'), mc:q('.pMouthC'), mo:q('.pMouthO'), hr:q('.pHandR'), hl:q('.pHandL'), hat:q('.pHat'), gog:q('.pGog'), glint:q('.pGlint'), watch:q('.pWatch'), puff:q('.pPuff'), glasses:q('.pGlasses'), stone:q('.pStone'), map:q('.pMap'), book:q('.pBook'), page:q('.pPage'), lens:q('.pLens')},
    prop:L.prop || null, gogs:L.acc === 'goggles', specs:L.acc === 'glasses',
    x:0, y:0, sc:scale, sx:1, sy:1, rot:0, oy:0, head:0, lx:0, ly:0, blink:1, happy:0, talk:0, hx:0, hy:0, lhx:0, lhy:0, hatY:0, hatRot:0, gog:0, glint:0, watch:0, puff:0, op:1, glassY:0, stone:0, map:0, book:0, page:0, lens:0,
    walking:false, phase:Math.random() * 6, nextBlink:now + rand(1, 3), busy:0, habit:null, nextHabit:0, kind:'person'};
}
function renderPuppet(p) {
  const e = p.el, br = Math.sin(now * 2.3 + p.phase) * 0.012;
  p.g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${(p.y + p.oy).toFixed(1)})`);
  p.g.setAttribute('opacity', p.op.toFixed(2));
  e.root.setAttribute('transform', `rotate(${p.rot.toFixed(2)}) scale(${(p.sc * p.sx * (1 - br * 0.6)).toFixed(3)} ${(p.sc * p.sy * (1 + br)).toFixed(3)})`);
  e.head.setAttribute('transform', `rotate(${p.head.toFixed(2)} 0 -64)`);
  e.eyes.setAttribute('transform', `translate(${p.lx.toFixed(2)} ${p.ly.toFixed(2)}) translate(0 -78) scale(1 ${p.blink.toFixed(2)}) translate(0 78)`);
  e.eyes.setAttribute('opacity', (1 - p.happy).toFixed(2)); e.happy.setAttribute('opacity', p.happy.toFixed(2));
  const open = p.talk > 0 && Math.sin(now * 17) > -0.1;
  e.mo.setAttribute('opacity', open ? 1 : 0); e.mc.setAttribute('opacity', open ? 0 : 1);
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
async function glance(p) { const t = rand(-2, 2); await tw(p, {lx:t}, 220); await wait(rand(600, 1200)); await tw(p, {lx:0}, 260); }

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
function lightMemory(n) { for (let i = 1; i <= 4; i++) { const g = svgEl.querySelector(`#memFrame .mp${i}`); if (g) g.classList.toggle('on', n >= i); } }

/* life passing the window */
const walkers = [];
function spawnWalker() {
  const L = {skin:pickR(MC.SKIN), coat:pickR(MC.COATS), hair:pickR(MC.HAIR), hairStyle:pickR(['short','bun','bob','pony','long']), hat:pickR(sceneHats), hatColor:pickR(MC.HATCOL), acc:'none'};
  const p = makePuppet(L, els.walkers, 0.27), dir = Math.random() < 0.5 ? 1 : -1;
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
const BALLOON = {svg:() => `<path d="M0 14 C-9 13 -11 -2 -6 -7 C-3 -10 3 -10 6 -7 C11 -2 9 13 0 14Z" fill="#3f5fa0"/><path d="M-8 0 Q0 2 8 0 M-9 6 Q0 8 9 6" stroke="#e7a33e" stroke-width="1.2" fill="none"/><path d="M-2 14 L-2 18 M2 14 L2 18" stroke="#7a4e2e" stroke-width=".6"/><rect x="-3" y="18" width="6" height="3" fill="#7a4e2e"/>`,
  every:[30, 50], ms:[22000, 30000], y:[50, 70], rise:30, scale:[0.6, 0.9], one:true};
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
  const p = makePuppet(c.look, els.cust, 1); p.habit = c.habit || null; p.key = c.key;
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
      await toFrame(cx, cy, out.memory); return;
    }
    burst(cx, cy, out.tip ? 14 : 10);
    if (p && p.kind === 'person') { p.busy++; p.talk = 1.3; p.happy = 1; if (!RM) await hop(p); await wait(900); await tw(p, {happy:0}, 200); p.busy--; }
  } else if (out.kind === 'heard') {
    /* A shopper back to say what their echo meant: a happy little hop, nothing changes hands. */
    if (p && p.kind === 'person') { p.busy++; p.talk = 1.2; p.happy = 1; if (!RM) await hop(p); await wait(800); await tw(p, {happy:0}, 220); p.busy--; }
  } else if (out.kind === 'swapped') {
    burst(cx, cy, 6);
    if (p && p.kind === 'person') { p.busy++; p.talk = 1.2; await tw(p, {hx:-14, hy:-86}, 280); await tw(p, {hatY:-7, hatRot:-14}, 200, 'out'); await wait(260); await tw(p, {hatY:0, hatRot:0}, 200); await tw(p, {hx:0, hy:0}, 260); p.busy--; }
  } else if (out.kind === 'miss') {
    if (p && p.kind === 'person') { p.busy++; p.talk = 1.3; await tw(p, {head:11, ly:1.4, puff:1}, 260); await wait(900); await tw(p, {head:0, ly:0, puff:0}, 280); p.busy--; }
    else if (p) { owl.busy++; owl.talk = 1.3; await tw(owl, {head:16}, 260); await wait(700); await tw(owl, {head:0}, 260); owl.busy--; }
  } else if (out.kind === 'gaveup' || out.kind === 'declined') {
    if (p && p.kind === 'person') { p.busy++; p.talk = 1.2; await tw(p, {hx:-6, hy:-16, lhx:6, lhy:-16, head:-6}, 260); await wait(500); await tw(p, {hx:0, hy:0, lhx:0, lhy:0, head:0}, 300); p.busy--; }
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
    const F = sceneName === 'printers' ? BALLOON : sceneDef(sceneName).flyer;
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
  if (MC.Sound) MC.Sound.setMood((MC.rules.ERAS[(ch || 1) - 1] || {}).mood || name);
  sceneName = SCENES[name] || ART.scenes[name] ? name : 'main'; sceneHats = hats || ['none'];
  els.bld.innerHTML = streetSVG(sceneName); els.front.innerHTML = frontSVG(sceneName);
  els.roadDeco.innerHTML = ART.scenes[sceneName] && ART.scenes[sceneName].roadDeco ? ART.scenes[sceneName].roadDeco() : '';
  els.cars.innerHTML = ''; els.balloons.innerHTML = '';
  els.memArt.innerHTML = memoryArt(ch, 0);
  lastT = null;
}
function setTime(t, open) {
  if (lastT !== null && Math.abs(lastT - t) < 0.001 && els.open === open) return;
  lastT = t; els.open = open;
  const [top, bot] = sky(t), lit = clamp((t - 0.62) * 3, 0, 1);
  els.skyTop.setAttribute('stop-color', top); els.skyBot.setAttribute('stop-color', bot);
  els.sun.setAttribute('cx', (40 + t * 140).toFixed(1)); els.sun.setAttribute('cy', (50 + Math.abs(t - 0.45) * 70).toFixed(1));
  els.sun.setAttribute('fill', t > 0.9 ? '#f3ecd2' : '#fff3c4');
  const SC = sceneDef(sceneName), b = mix(SC.base, '#2f2740', t);
  svgEl.querySelectorAll('#bld .b').forEach((r, i) => r.setAttribute('fill', shade(b, i % 2 ? -0.08 : 0.04)));
  svgEl.querySelectorAll('#bld .bd').forEach(r => r.setAttribute('fill', shade(b, -0.22)));
  svgEl.querySelectorAll('#bld .lit, #front .lit, #roadDeco .lit').forEach(r => r.setAttribute('opacity', lit.toFixed(2)));
  svgEl.querySelectorAll('#bld .glow, #front .glow, #roadDeco .glow').forEach(r => r.setAttribute('opacity', (0.35 + lit * 0.65).toFixed(2)));
  if (SC.tint) SC.tint(svgEl, t, lit);
  els.road.setAttribute('fill', mix(SC.road, '#4a4558', t)); els.curb.setAttribute('fill', mix(SC.curb, '#5a5468', t)); els.walk.setAttribute('fill', mix(SC.walk, '#6a6070', t * 0.8));
  els.lampGlow.setAttribute('opacity', (0.3 + lit * 0.6).toFixed(2));
  if (els.open !== undefined && els.signTxt.textContent !== (open ? 'Open' : 'Closed')) cue(open ? 'open' : 'close');
  els.signTxt.textContent = open ? 'Open' : 'Closed'; els.signTxt.setAttribute('fill', open ? '#2f7f6e' : '#a0333b');
  streetBusy = open ? 1.3 : t >= 0.9 ? 0.35 : 0.8;
}
function setEvent(ev) {
  if (!ev) { els.bunting.innerHTML = ''; return; }
  let s = '<path d="M26 34 Q112 58 198 34" fill="none" stroke="#fff8ec" stroke-width="1.2"/>';
  for (let i = 0; i < 13; i++) { const x = 32 + i * 13.5, u = (x - 26) / 172, y = 34 + 48 * u * (1 - u);
    s += `<path d="M${(x - 5).toFixed(1)} ${y.toFixed(1)} L${(x + 5).toFixed(1)} ${y.toFixed(1)} L${x.toFixed(1)} ${(y + 11).toFixed(1)}Z" fill="${i % 2 ? '#fff8ec' : ev.color}"/>`; }
  els.bunting.innerHTML = s;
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
function portrait(L) {
  const host = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const p = makePuppet(L, host, 1);
  p.blink = 1; p.happy = 0.35; p.talk = 0; renderPuppet(p);
  return `<svg viewBox="-36 -128 72 84" aria-hidden="true">${p.g.innerHTML}</svg>`;
}
const Scene = {
  mount(host) {
    root = host; host.innerHTML = stageSVG(); svgEl = host.querySelector('svg');
    for (const id of ['jars','souv','calMon','calDay','treat','skyTop','skyBot','sun','bld','front','roadDeco','balloons','road','curb','walk','lampGlow','signTxt','bunting','walkers','cars','cust','owl','owlCounter','motes','bell','memFrame','memArt','memFlash','calPage','calFall']) els[id] = svgEl.querySelector('#' + id);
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
    let t = 0.04, open = false, c = null;
    if (S.phase === 'shop') { t = 0.05 + 0.85 * S.shop.ci / S.shop.queue.length; open = true; c = S.shop.cur; }
    if (S.phase === 'closed') t = 0.92;
    if (S.phase === 'market') t = 1;
    setTime(t, open);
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
MC.Scene = Scene;
/* Shared drawing helpers for the art files (used when they draw, after this file has loaded). */
ART.lib = {shade, mix, crowdRow, winLights, HORSE, SPARK, part:(cls, i, lit) => `${cls} ${cls}${i}${lit >= i ? ' on' : ''}`};
})();
