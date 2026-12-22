/* Art for Chapters 1 to 4 (D-69): Main Street today, a jazz street in 1927, a gaslit street in 1872 and a
   printers' row in 1789, drawn to the same standard as the later chapters. Scenes and traffic register on
   MC.Art like every other art file. The window shows x 24 to 200, y 24 to 150, with its middle bar at x 110 to 114:
   keep lettering clear of it. */
(function () {
const MC = window.MC = window.MC || {};
const A = MC.Art = MC.Art || {};
for (const k of ['scenes', 'vehicles', 'hats', 'memories']) A[k] = A[k] || {};
const L = () => A.lib;
const F = 'font-family="Fredoka, Nunito, sans-serif" font-weight="600"';

/* ---------- small building parts ---------- */
const pane = (x, y, w = 5, h = 7, bar = true) => `<rect class="win" x="${x}" y="${y}" width="${w}" height="${h}" rx=".5"/>${bar ? `<path class="ln" d="M${x + w / 2} ${y} V${y + h}" stroke-width=".5"/>` : ''}`;
const panes = (xs, ys, w, h, bar) => xs.flatMap(x => ys.map(y => pane(x, y, w, h, bar))).join('');
const lit = pts => `<g class="lit" fill="#ffd27a" opacity="0">${pts.map(([x, y, w = 5, h = 7]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".5"/>`).join('')}</g>`;
/* A striped awning with a scalloped edge. */
const awning = (x, y, w, c1, c2, h = 6) => { const n = Math.round(w / 4), s = w / n; let o = '';
  for (let i = 0; i < n; i++) { const a = x + 1.6 + i * (w - 3.2) / n, b = x + 1.6 + (i + 1) * (w - 3.2) / n; o += `<path d="M${a.toFixed(1)} ${y} H${b.toFixed(1)} L${(x + (i + 1) * s).toFixed(1)} ${y + h} a${(s / 2).toFixed(2)} 1.6 0 0 1 -${s.toFixed(2)} 0Z" fill="${i % 2 ? c2 : c1}"/>`; }
  return o; };
const tree = (x, y, s = 1) => `<path d="M${x} ${y} V${y - 14 * s}" stroke="#6b4a34" stroke-width="${(1.9 * s).toFixed(1)}"/>
  <g class="tr"><circle cx="${x}" cy="${y - 21 * s}" r="${8.6 * s}"/><circle cx="${x - 6 * s}" cy="${y - 15.5 * s}" r="${6.6 * s}"/><circle cx="${x + 6 * s}" cy="${y - 15 * s}" r="${6.6 * s}"/></g><circle class="tr2" cx="${x - 2.4 * s}" cy="${y - 23.4 * s}" r="${3.6 * s}"/>`;
const smoke = (x, y, d = 0) => `<g class="smoke" style="animation-delay:${d}s"><circle cx="${x}" cy="${y - 3}" r="2.2"/><circle cx="${x + 2}" cy="${y - 7}" r="3"/><circle cx="${x + 5}" cy="${y - 12}" r="3.8"/></g>`;
const chimney = (x, y, n = 3, d) => `<rect class="bd" x="${x}" y="${y}" width="${n * 3}" height="9"/>${Array.from({length: n}, (_, i) => `<rect x="${x + .4 + i * 3}" y="${y - 3}" width="2" height="3.4" fill="#a5573a"/>`).join('')}${d == null ? '' : smoke(x + 2, y - 3, d)}`;

/* Paint each building its own colour by day and let dusk settle over it. */
function paint(svg, t, walls, far = '#c9b8b4') {
  const l = L(), dusk = (c, k = 1) => l.mix(c, '#2f2740', t * k);
  svg.querySelectorAll('#bld .b').forEach((r, i) => r.setAttribute('fill', dusk(walls[i % walls.length], .92)));
  svg.querySelectorAll('#bld .bd').forEach((r, i) => r.setAttribute('fill', l.shade(dusk(walls[(r.dataset.w != null ? +r.dataset.w : i) % walls.length], .92), -0.24)));
  svg.querySelectorAll('#bld .far').forEach((r, i) => r.setAttribute('fill', l.shade(l.mix(far, '#4b4268', t), i % 2 ? .06 : 0)));
  svg.querySelectorAll('#bld .win').forEach(r => r.setAttribute('fill', l.mix('#dbe9ee', '#4d4a63', t)));
  svg.querySelectorAll('#bld .ln').forEach(r => r.setAttribute('stroke', l.mix('#7a6a5a', '#2c2638', t)));
  const leaf = l.mix('#6f9a5b', '#2c3a3c', t);
  svg.querySelectorAll('#bld .tr, #front .tr').forEach(g => g.setAttribute('fill', leaf));
  svg.querySelectorAll('#bld .tr2, #front .tr2').forEach(g => g.setAttribute('fill', l.shade(leaf, .14)));
  svg.querySelectorAll('#bld .smoke').forEach(g => g.setAttribute('fill', l.mix('#f3ece2', '#8a86a0', t)));
  svg.querySelectorAll('#bld .trim').forEach(r => r.setAttribute('fill', l.mix('#f6ead2', '#7a6f86', t * .9)));
  svg.querySelectorAll('#bld .shade').forEach(r => r.setAttribute('opacity', (.12 + t * .12).toFixed(2)));
}

/* ---------- Chapter 1: Main Street ---------- */
A.scenes.main = {base: '#c9a58f', road: '#8f8a86', curb: '#d3c5ac', walk: '#e2cfae', vehicles: ['car', 'car', 'pickup', 'bus', 'cyclist'],
  street() {
    return `<g><path class="far" d="M22 128 V96 H30 V88 H40 V97 H52 V78 H62 V97 H74 V86 H82 V128Z"/><path class="far" d="M118 128 V90 H126 V80 H134 V92 H146 V128Z"/><path class="far" d="M140 128 Q170 74 206 92 V128Z"/></g>
    <g><path class="far" d="M171 85 a8.6 8.6 0 0 1 17.2 0Z"/><rect class="far" x="170" y="85" width="19.4" height="6"/><path d="M181 78 l4.4 -6" stroke="#6a6078" stroke-width="1.6"/></g>
    <path d="M95 74 L91.4 92 M101 74 L104.6 92 M93.4 82 H102.6 M94 86 L102 80 M102 86 L94 80" stroke="#7a5a44" stroke-width=".9" fill="none"/><rect x="92" y="62" width="12" height="12" rx="1.6" fill="#b4694a"/><path d="M91 62 L98 56 L105 62Z" fill="#8a4a34"/><path d="M92 66 h12 M92 70 h12" stroke="#8a4a34" stroke-width=".6"/>
    <rect class="b" x="22" y="78" width="30" height="50"/><rect class="bd" data-w="0" x="21" y="75.4" width="32" height="3.6"/><rect class="bd" data-w="0" x="24" y="73" width="26" height="2.6"/>
    <rect class="b" x="54" y="103" width="48" height="25" rx="6"/>
    <rect class="b" x="103" y="70" width="29" height="58"/><rect class="bd" data-w="2" x="102" y="67" width="31" height="3.6"/>
    <rect class="b" x="134" y="96" width="32" height="32"/>
    <rect class="b" x="168" y="82" width="36" height="46"/><rect class="bd" data-w="4" x="167" y="79" width="38" height="3.8"/>
    ${panes([26, 35, 44], [84, 94], 5, 7)}
    <rect x="24" y="110" width="26" height="15" rx="1" fill="#4a3a34"/><rect class="win" x="26" y="112" width="14" height="11"/><path d="M28 123 v-6 h3 v6 M32 123 v-8 h2 v8 M35 123 v-5 h3 v5" fill="#c8553d" opacity=".85"/><rect x="42.6" y="112" width="5.4" height="14" fill="#2f5d62"/><circle cx="47" cy="119" r=".6" fill="#ffd27a"/>
    ${awning(22.5, 104.5, 29, '#c8553d', '#fff3dc')}
    <rect x="54" y="108" width="48" height="11" fill="#cfe0e4"/><rect class="win" x="57" y="109.2" width="42" height="8.6" rx="1"/><path d="M67 109 v9 M77 109 v9 M88 109 v9" stroke="#b9c6ca" stroke-width="1.2"/><path d="M60 118 v-3 h4 v3 M70 118 v-3 h4 v3 M80.6 118 v-3 h4 v3 M91 118 v-3 h4 v3" fill="#c8553d"/>
    <path d="M54.5 121.4 H101.5 M54.6 124.4 H101.4" stroke="#c8553d" stroke-width="1.5"/><path d="M57 104.6 H99" stroke="#f6ead2" stroke-width="1.2" stroke-linecap="round"/>
    <g><path d="M66 103 V97 M90 103 V97" stroke="#5a5a62" stroke-width="1.2"/><rect x="60" y="87" width="36" height="11" rx="5.5" fill="#2f5d62"/><rect class="glow" x="61.4" y="88.4" width="33.2" height="8.2" rx="4.1" fill="none" stroke="#ff9ec4" stroke-width=".9"/><text class="glow" x="78" y="95.6" text-anchor="middle" ${F} font-size="7.4" fill="#ffd1e6" letter-spacing=".6">DINER</text></g>
    ${panes([118, 125], [75, 85, 95, 105], 4.6, 6.4)}${panes([105.4], [75, 85, 95, 105], 4, 6.4, false)}
    <rect x="131" y="74" width="7" height="33" rx="1.4" fill="#7a3e48"/><g ${F} font-size="5.4" text-anchor="middle" class="glow" fill="#ffe7a8"><text x="134.5" y="80.4">H</text><text x="134.5" y="86.4">O</text><text x="134.5" y="92.4">T</text><text x="134.5" y="98.4">E</text><text x="134.5" y="104.4">L</text></g>
    <path d="M115 113 H131 V116 H115Z" fill="#7a3e48"/><rect x="119" y="116" width="8" height="12" fill="#4a3a34"/><path d="M123 116 V128" stroke="#8a6a5a" stroke-width=".6"/>
    <path class="trim" d="M136 96 L151 87.6 L166 96Z"/><path class="trim" d="M141 98 h3.4 v22 h-3.4z M147.4 98 h3.4 v22 h-3.4z M153.8 98 h3.4 v22 h-3.4z M160.2 98 h3.4 v22 h-3.4z"/><path class="trim" d="M137 120 H167 V123 H137Z M135 123 H168 V128 H135Z"/><rect x="151" y="103" width="2.4" height="17" fill="#5a4038"/><text x="151" y="95" text-anchor="middle" ${F} font-size="3.4" fill="#7a5a44">LIBRARY</text>
    ${panes([172, 182, 192], [86, 96], 5.4, 7)}
    <rect x="171" y="111" width="19" height="13" rx="1" fill="#3d5a4a"/><rect class="win" x="172.6" y="112.6" width="15.8" height="10"/><path d="M175 122.6 q2 -6 4 0 M181 122.6 v-5 h4 v5" fill="#e7a33e"/><rect x="193" y="111" width="7" height="16" fill="#3d5a4a"/>
    <g><rect x="167.6" y="112" width="2.6" height="10" rx="1.2" fill="#fff"/><path d="M167.6 115 l2.6 -2 M167.6 118.4 l2.6 -2 M167.6 121.6 l2.6 -2" stroke="#c8553d" stroke-width="1"/></g>
    ${awning(170, 105.4, 32, '#3f9482', '#fff3dc')}
    ${lit([[26, 84], [44, 94], [35, 84], [118, 75, 4.6, 6.4], [125, 95, 4.6, 6.4], [105.4, 85, 4, 6.4], [118, 105, 4.6, 6.4], [182, 86, 5.4], [192, 96, 5.4], [57, 109.2, 42, 8.6], [26, 112, 14, 11], [172.6, 112.6, 15.8, 10]])}
    ${tree(53, 128, .72)}${tree(167, 128, .62)}`;
  },
  roadDeco: () => `<path d="M22 134 H204" stroke="#f3e6c4" stroke-width="1" stroke-dasharray="7 6" opacity=".6"/>`,
  front() {
    return `<path d="M191 150 V112 Q191 107 186 107 H183" stroke="#3f4a4c" stroke-width="1.8" fill="none"/><path d="M179 107 h7 l-1.4 3.4 h-4.2z" fill="#3f4a4c"/><circle class="lit" cx="182.4" cy="112" r="10" fill="url(#glowG)"/><path class="glow" d="M180.4 110.4 h4.2 a2.1 2 0 0 1 -4.2 0z" fill="#ffe7a8"/>
    <path d="M27 150 V139 Q27 136 30 136 Q33 136 33 139 V150Z" fill="#2e4a6b"/><path d="M28.4 140.6 h3.2" stroke="#fff3dc" stroke-width=".9"/><path d="M27 150 v2 M33 150 v2" stroke="#2e4a6b" stroke-width="1.2"/>`;
  },
  tint(svg, t) { paint(svg, t, ['#c98468', '#e6dccb', '#b98a72', '#d9c3a0', '#a9b0a0'], '#d9c2b8'); },
  flyer: {svg: () => `<path d="M-6 0 Q-3 -3.2 0 0 Q3 -3.2 6 0" stroke="#6a6078" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M6 5 Q8.4 2.4 11 5 Q13.4 2.4 16 5" stroke="#6a6078" stroke-width="1" fill="none" stroke-linecap="round"/>`,
    every: [16, 28], ms: [9000, 13000], y: [52, 68], rise: 10, scale: [0.7, 1], flap: 3, both: true}
};
const pickC = a => a[Math.floor(Math.random() * a.length)];
A.vehicles.pickup = {ms: [3400, 4800], y: 138, svg: () => { const c = pickC(['#5fa8a0', '#c8553d', '#8fb3d9']); return `<path d="M-23 -1 V-8 H-3 V-16 Q-3 -17 -1 -17 H7 L12 -9 H20 Q23 -8 23 -4 V-1Z" fill="${c}"/><path d="M0 -14.6 H6 L9.6 -9 H0Z" fill="#dff1f7"/><path d="M-22 -9 q3 -4 6 -1 q3 -5 6 0 q3 -3 5 1z" fill="#6f9a5b"/><path d="M-23 -5 H-3" stroke="#fff3dc" stroke-width="1"/><circle cx="21.6" cy="-5" r="1.2" fill="#ffe7a8"/><circle cx="-13" cy="0" r="3.6" fill="#3a2e2a"/><circle cx="13" cy="0" r="3.6" fill="#3a2e2a"/><circle cx="-13" cy="0" r="1.3" fill="#cfd6de"/><circle cx="13" cy="0" r="1.3" fill="#cfd6de"/>`; }};
A.vehicles.bus = {ms: [5000, 6500], y: 138, svg: () => `<rect x="-34" y="-25" width="68" height="23" rx="5" fill="#e7a33e"/><rect x="-34" y="-9" width="68" height="3" fill="#fff3dc"/>${Array.from({length: 6}, (_, i) => `<rect x="${-30 + i * 9.4}" y="-21" width="7.4" height="8" rx="1.2" fill="#dff1f7"/>`).join('')}<rect x="27" y="-21" width="5.4" height="10" rx="1" fill="#dff1f7"/><circle cx="33" cy="-5" r="1.2" fill="#fff"/><circle cx="-21" cy="-1" r="4" fill="#3a2e2a"/><circle cx="20" cy="-1" r="4" fill="#3a2e2a"/><circle cx="-21" cy="-1" r="1.5" fill="#cfd6de"/><circle cx="20" cy="-1" r="1.5" fill="#cfd6de"/>${[-26, -7, 12].map(x => `<circle cx="${x}" cy="-15.6" r="2" fill="#7a5a4a"/>`).join('')}`};
A.vehicles.cyclist = {ms: [6500, 8500], y: 138, svg: () => { const c = pickC(['#7a3e48', '#3d6b4f', '#5b5f97']); return `<g fill="none" stroke="#3a2e2a" stroke-width="1.3"><circle cx="-7" cy="-1.4" r="4.8"/><circle cx="7.6" cy="-1.4" r="4.8"/></g><path d="M-7 -1.4 L-2.4 -9 H5.6 L7.6 -1.4 M-2.4 -9 L1 -1.4 L5.6 -9 M5 -12 h3" fill="none" stroke="#c8553d" stroke-width="1.3"/><path d="M-3 -10 Q-3.4 -18 2 -19 L6 -13 L4.6 -12 L1 -15 L.4 -9.4 L2 -4 L.4 -2" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="3" cy="-23" r="3.2" fill="#c58d63"/><path d="M-.6 -23.6 a3.7 3.7 0 0 1 7.4 0z" fill="#e7a33e"/>`; }};

/* ---------- Chapter 2: a jazz street, 1927 ---------- */
const escape_ = (x, y, w, n, step) => { let o = `<g fill="none" stroke="#3a2e2a" stroke-width=".8">`; for (let i = 0; i < n; i++) { const a = y + i * step; o += `<path d="M${x} ${a} H${x + w} M${x} ${a - 3.4} H${x + w} M${x} ${a - 3.4} V${a} M${x + w} ${a - 3.4} V${a} M${x + w / 3} ${a - 3.4} V${a} M${x + 2 * w / 3} ${a - 3.4} V${a}"/>${i < n - 1 ? `<path d="${i % 2 ? `M${x + 2} ${a} L${x + w - 4} ${a + step - 3}` : `M${x + w - 2} ${a} L${x + 4} ${a + step - 3}`}" stroke-width="1.1"/>` : ''}`; } return o + '</g>'; };
A.scenes.jazz = {base: '#b9826a', road: '#857b72', curb: '#c4b49a', walk: '#dccaa8', vehicles: ['oldcar', 'oldcar', 'taxi', 'tram'],
  street() {
    return `<path class="far" d="M22 128 V84 H30 V70 H33 V60 H36 V52 H38 V60 H41 V70 H44 V84 H56 V92 H70 V128Z"/><path class="far" d="M112 128 V76 H122 V62 H126 V54 H134 V62 H138 V76 H146 V128Z"/><path class="far" d="M168 128 V80 H180 V66 H184 V58 L187 48 L190 58 V66 H194 V80 H206 V128Z"/>
    <path d="M20 44 L204 53 M20 47 L204 56" stroke="#3a2e2a" stroke-width=".6" opacity=".7"/>
    <path d="M61.6 66 V54 M74.4 66 V54 M61.6 60 L74.4 55 M61.6 55 L74.4 60" stroke="#4a3a30" stroke-width="1"/><rect x="60" y="42" width="16" height="13" rx="2" fill="#8a5f46"/><path d="M58.6 42 L68 34 L77.4 42Z" fill="#5a4030"/><path d="M60 46 h16 M60 50.6 h16" stroke="#5a4030" stroke-width=".7"/>
    <rect class="b" x="22" y="76" width="33" height="52"/><path class="bd" data-w="0" d="M20.6 72 H56.4 V75 H54.6 V77 H22.4 V75 H20.6Z"/>
    <rect class="b" x="57" y="66" width="36" height="62"/><path class="bd" data-w="1" d="M55.6 62 H94.4 V65 H92.6 V67.4 H57.4 V65 H55.6Z"/>
    <rect class="b" x="95" y="84" width="56" height="44"/><path class="bd" data-w="2" d="M95 84 V78 H105 V74 H115 V70 H131 V74 H141 V78 H151 V84Z"/>
    <rect class="b" x="153" y="70" width="51" height="58"/><path class="bd" data-w="3" d="M151.6 66 H205 V69 H203 V71.4 H153.4 V69 H151.6Z"/>
    ${panes([26, 35.5, 45], [81, 92], 5.4, 7.6)}<path class="trim" d="M25 89 h7.4 v1.2 h-7.4z M34.5 89 h7.4 v1.2 h-7.4z M44 89 h7.4 v1.2 h-7.4z M25 100 h7.4 v1.2 h-7.4z M34.5 100 h7.4 v1.2 h-7.4z M44 100 h7.4 v1.2 h-7.4z"/>
    <rect x="24" y="110" width="19" height="14" rx="1" fill="#3a2e3a"/><rect class="win" x="25.6" y="111.6" width="15.8" height="10.6"/><path d="M28 122 v-4 M34 122 v-5 M39 122 v-4" stroke="#8a6a4a" stroke-width=".8"/><path d="M25.6 118 q2.4 -4 4.8 0z" fill="#7a4a8a"/><path d="M31 117 h6 l-1 -3 h-4z" fill="#c8553d"/><path d="M36.8 118 q2.2 -3.6 4.4 0z" fill="#3f9482"/><rect x="45.6" y="110.6" width="7" height="17" fill="#5a3a4a"/><rect class="win" x="47" y="112.4" width="4.2" height="6"/>
    ${awning(22.6, 104, 32, '#7a4a8a', '#f6ead2')}
    ${panes([61, 71.6, 82.4], [73, 85, 97], 5.6, 8)}${escape_(59.6, 82.4, 19, 3, 12)}
    <path d="M60 128 V112 H90 V128Z" fill="#3a2833"/><path d="M63 128 V115 H72 V128Z" fill="#6a2f3a"/><circle cx="70.4" cy="122" r=".7" fill="#ffd27a"/><g class="glow"><rect x="75" y="114" width="13" height="8.6" rx="1.2" fill="#f2c14e" opacity=".55"/><path d="M77 122 q1 -5 3 -5 q2 0 2 5 M83 122 v-4 h3 v4" fill="#3a2833"/></g>
    <g><path d="M93 88 h3" stroke="#3a2e2a" stroke-width="1.2"/><rect x="95.6" y="84" width="8.4" height="33" rx="2" fill="#2f2740"/><rect class="glow" x="96.7" y="85.1" width="6.2" height="30.8" rx="1.5" fill="none" stroke="#7fd6d0" stroke-width=".7"/><g ${F} font-size="6.4" text-anchor="middle" class="glow" fill="#ffd1e6"><text x="99.8" y="92.4">J</text><text x="99.8" y="99.4">A</text><text x="99.8" y="106.4">Z</text><text x="99.8" y="113.4">Z</text></g></g>
    <path class="trim" d="M118 74 h3 v9 h-3z M125 74 h3 v9 h-3z" opacity=".85"/><path d="M123 62 l1.5 3 3.4 .4 -2.5 2.3 .7 3.3 -3.1 -1.6 -3.1 1.6 .7 -3.3 -2.5 -2.3 3.4 -.4z" class="glow" fill="#ffd27a"/>
    <rect x="106" y="110" width="42" height="18" fill="#4a2f38"/><rect x="108" y="113" width="7" height="11" fill="#e7a33e"/><path d="M109.4 121 q2 -6 4.2 0z" fill="#7a3e48"/><rect x="138.6" y="113" width="7" height="11" fill="#7fb3c4"/><path d="M140 121 h4.2 l-2 -6z" fill="#33405e"/><rect x="118" y="113" width="8.6" height="15" fill="#2a1c24"/><rect x="128" y="113" width="8.6" height="15" fill="#2a1c24"/><path d="M125 121 h1 M129 121 h1" stroke="#ffd27a" stroke-width="1"/>
    <path d="M104 98 H150 L153 110 H101Z" fill="#8a2f3a"/><rect x="118" y="99.4" width="31" height="8" rx="1" fill="#fff3dc"/><text x="133.5" y="105.7" text-anchor="middle" ${F} font-size="6" fill="#7a3e48" letter-spacing=".3">PICTURES</text>
    <g class="glow" fill="#fff1b8">${[0, 1, 2].map(k => `<g class="bulb" style="animation-delay:${k * -.4}s">${Array.from({length: 13}, (_, i) => i % 3 === k ? `<circle cx="${103.4 + i * 3.95}" cy="109.8" r="1.05"/>` : '').join('')}${Array.from({length: 11}, (_, i) => i % 3 === k ? `<circle cx="${106 + i * 4.2}" cy="97.4" r=".9"/>` : '').join('')}</g>`).join('')}</g>
    ${panes([157, 166, 175, 184, 193], [77, 88, 99], 5.4, 7.6)}${escape_(171.6, 86, 20, 3, 11)}
    <rect x="156" y="112" width="20" height="13" rx="1" fill="#2f4a44"/><rect class="win" x="157.6" y="113.6" width="16.8" height="9.6"/><path d="M161 122.6 v-5 a3 3 0 0 1 6 0 v5z M169 122.6 h4 v-4 h-4z" fill="#d9a441"/><rect x="179" y="112" width="7.4" height="16" fill="#2f4a44"/><path d="M189 128 V119 H201 V128Z" fill="#7a5a44"/><path d="M190.4 120.6 h9 M190.4 123 h9 M190.4 125.4 h9" stroke="#f6ead2" stroke-width="1"/>
    ${lit([[26, 81, 5.4, 7.6], [45, 92, 5.4, 7.6], [61, 73, 5.6, 8], [82.4, 85, 5.6, 8], [71.6, 97, 5.6, 8], [157, 77, 5.4, 7.6], [184, 88, 5.4, 7.6], [175, 99, 5.4, 7.6], [193, 77, 5.4, 7.6], [166, 88, 5.4, 7.6], [25.6, 111.6, 15.8, 10.6], [157.6, 113.6, 16.8, 9.6]])}`;
  },
  roadDeco: () => `<path d="M20 132.4 H204 M20 136 H204" stroke="#c9c2b6" stroke-width=".9" opacity=".7"/>`,
  front() {
    return `<path d="M36 150 V110" stroke="#2f3a34" stroke-width="2"/><path d="M33.4 150 h5.2 M34 146 h4" stroke="#2f3a34" stroke-width="2"/><path d="M29 113 Q36 107 43 113" fill="none" stroke="#2f3a34" stroke-width="1.4"/><circle class="lit" cx="36" cy="110" r="13" fill="url(#glowG)"/><g class="glow" fill="#fff1c9"><circle cx="29" cy="110.4" r="3"/><circle cx="43" cy="110.4" r="3"/><circle cx="36" cy="105.6" r="3.4"/></g>`;
  },
  tint(svg, t) { paint(svg, t, ['#a9614c', '#b87a5c', '#d9b98e', '#8f6a62'], '#d3b3ac');
    const lib = L(); svg.querySelectorAll('#bld .trim').forEach(r => r.setAttribute('fill', lib.mix('#e6d3b0', '#7a6f86', t * .9))); },
  flyer: {svg: () => `<path d="M-13 1 Q-8 -3 6 -2.4 Q10 -2 10 0 Q10 2.4 5 2.4 Q-6 3 -13 1Z" fill="#c8553d"/><path d="M-13 1 L-15 -4 L-11 -3.4Z" fill="#8a3a2a"/><path d="M-4 -6.4 H7 M-3 3.4 H8" stroke="#f2d7a7" stroke-width="1.7" stroke-linecap="round"/><path d="M-1 -6 V3 M5 -6 V3" stroke="#5a4030" stroke-width=".6"/><path d="M11 -4 V4" stroke="#5a4030" stroke-width=".9"/>`,
    every: [26, 44], ms: [11000, 15000], y: [58, 66], rise: 14, scale: [0.8, 1], both: true, one: true}
};
A.vehicles.taxi = {ms: [3600, 5000], y: 138, svg: () => `<path d="M-21 -3 V-10 H-14 L-12 -20 H8 L10 -10 H21 V-3Z" fill="#e7a33e"/><path d="M-21 -7 H21" stroke="#3a2e2a" stroke-width="1.8" stroke-dasharray="2 2"/><rect x="-10" y="-18" width="8" height="7" fill="#dff1f7"/><rect x="0" y="-18" width="6.6" height="7" fill="#dff1f7"/><circle cx="21" cy="-9" r="1.5" fill="#fff3c4"/><circle cx="-13" cy="0" r="4.2" fill="none" stroke="#2a2622" stroke-width="1.8"/><circle cx="13" cy="0" r="4.2" fill="none" stroke="#2a2622" stroke-width="1.8"/><path d="M-13 -4 V4 M-17 0 H-9 M13 -4 V4 M9 0 H17" stroke="#2a2622" stroke-width=".7"/>`};

/* ---------- Chapter 3: gaslight, 1872 ---------- */
const sash = (x, y, w = 5, h = 9) => `<rect class="win" x="${x}" y="${y}" width="${w}" height="${h}" rx=".5"/><path class="ln" d="M${x} ${y + h / 2} H${x + w} M${x + w / 2} ${y} V${y + h}" stroke-width=".5" fill="none"/><path class="trim" d="M${x - .8} ${y + h} h${w + 1.6} v1.3 h-${w + 1.6}z M${x - .6} ${y - 1.4} h${w + 1.2} v1.4 h-${w + 1.2}z"/>`;
const sashes = (xs, ys, w, h) => xs.flatMap(x => ys.map(y => sash(x, y, w, h))).join('');
A.scenes.gaslight = {base: '#a99a94', road: '#857d76', curb: '#b9ad9c', walk: '#d0c2ab', vehicles: ['cab', 'cab', 'omnibus', 'pennyfarthing'],
  street() {
    return `<path class="far" d="M22 128 V92 H34 L40 84 L46 92 H60 V86 H66 V92 H86 V128Z"/><path class="far" d="M136 128 V88 H146 L151 72 L156 88 H172 V82 H177 V88 H206 V128Z"/><circle class="far" cx="182" cy="86" r="9"/><path class="far" d="M180.6 78 h2.8 v-7 h-2.8z"/>
    <g><path class="b" d="M112 128 V58 H136 V128Z"/><path class="bd" data-w="0" d="M110.6 57 H137.4 V60 H110.6Z M110.6 76 H137.4 V78.4 H110.6Z"/><path class="bd" data-w="0" d="M112 57 L114 50 L124 30 L134 50 L136 57Z"/><path d="M124 30 V24" stroke="#c9a15a" stroke-width="1.2"/><path class="bd" data-w="0" d="M112 57 v-5 l1.6 -3 1.6 3 v5z M132.8 57 v-5 l1.6 -3 1.6 3 v5z"/>
     <circle cx="124" cy="67.6" r="7.6" fill="#5a4a48"/><circle class="glow" cx="124" cy="67.6" r="6.5" fill="#fbefcf"/><path d="M124 62 v1.2 M124 73.2 v-1.2 M118.4 67.6 h1.2 M129.6 67.6 h-1.2" stroke="#5a4a48" stroke-width=".8"/><path d="M124 67.6 V63.4 M124 67.6 L127 69.4" stroke="#3a2a2a" stroke-width="1.1" stroke-linecap="round"/>
     ${sash(117, 83, 4, 10)}${sash(127, 83, 4, 10)}${sash(117, 100, 4, 10)}${sash(127, 100, 4, 10)}</g>
    <rect class="b" x="22" y="82" width="34" height="46"/><path class="bd" data-w="1" d="M20.4 82 L26 73 H52 L57.6 82Z"/>${chimney(26, 66, 3, 0)}${chimney(43, 68, 2)}<path class="trim" d="M35.6 82 V77 L39 73.6 L42.4 77 V82Z"/><rect class="win" x="37.2" y="77" width="3.6" height="4.4"/>
    <rect class="b" x="58" y="74" width="50" height="54"/><path class="bd" data-w="2" d="M56.4 74 L62 64 H104 L109.6 74Z"/>${chimney(64, 57, 3)}${chimney(92, 57, 3, -2.4)}<path class="trim" d="M70.6 74 V68.6 L74 65 L77.4 68.6 V74Z M86.6 74 V68.6 L90 65 L93.4 68.6 V74Z"/><rect class="win" x="72.2" y="68.6" width="3.6" height="4.8"/><rect class="win" x="88.2" y="68.6" width="3.6" height="4.8"/>
    <rect class="b" x="138" y="80" width="33" height="48"/><path class="bd" data-w="3" d="M136.4 80 L142 71 H167 L172.6 80Z"/>${chimney(143, 64, 3, -4.6)}
    <rect class="b" x="173" y="76" width="31" height="52"/><path class="bd" data-w="4" d="M171.4 76 L177 67 H206 V76Z"/>${chimney(190, 60, 3, -1.2)}
    ${sashes([26, 36.5, 47], [87], 5, 9)}${sashes([62, 73, 84, 95], [79], 5.4, 9.6)}${sashes([62, 73, 84, 95], [94], 5.4, 9)}${sashes([142, 152, 162], [85], 5, 9)}${sashes([177, 187, 197], [81, 95], 5, 8.6)}
    <path d="M24 128 V105 H54 V128Z" fill="#2f4a44"/><path d="M26 124 V109 Q33 106 40 109 V124Z" class="win"/><path class="ln" d="M29.6 108 V124 M33 107.6 V124 M36.6 108 V124 M26 115 H40" stroke-width=".7" fill="none"/><rect x="43.4" y="109" width="7.4" height="19" fill="#1f332f"/><rect class="win" x="45" y="111" width="4.2" height="6"/><rect x="23.4" y="101.6" width="31.2" height="4.6" fill="#1f332f"/><text x="39" y="105.4" text-anchor="middle" ${F} font-size="4" fill="#f2d7a7" letter-spacing=".5">TEA ROOMS</text>
    <path d="M60 128 V108 H106 V128Z" fill="#5a2f3a"/><rect x="59.4" y="105" width="47.2" height="4" fill="#3f2029"/><path class="win" d="M63 124 V112 H78 V124Z M88 124 V112 H103 V124Z"/><path class="ln" d="M66.8 112 V124 M70.5 112 V124 M74.2 112 V124 M63 116 H78 M63 120 H78 M91.8 112 V124 M95.5 112 V124 M99.2 112 V124 M88 116 H103 M88 120 H103" stroke-width=".6" fill="none"/><rect x="80.4" y="111" width="5.6" height="17" fill="#3f2029"/>
    <g><path d="M138.6 128 V104 H170.4 V128Z" fill="#33405e"/><path class="win" d="M141 124 V108 H157 V124Z"/><path d="M143 124 v-5 h4 v5 M149 124 v-7 h3 v7 M153 124 v-4 h3 v4" fill="#c98f5c"/><rect x="160" y="108" width="8" height="20" fill="#232c45"/><rect x="138" y="100.6" width="33" height="4.4" fill="#232c45"/></g>
    <path d="M176 128 V108 H202 V128Z" fill="#6b4428"/><rect x="175.4" y="105" width="27.2" height="3.6" fill="#4a2e1c"/><path class="win" d="M179 122 V111 H189 V122Z"/><rect x="192.6" y="111" width="6.8" height="17" fill="#4a2e1c"/>
    ${lit([[26, 87, 5, 9], [47, 87, 5, 9], [73, 79, 5.4, 9.6], [95, 79, 5.4, 9.6], [62, 94, 5.4, 9], [84, 94, 5.4, 9], [152, 85, 5, 9], [187, 81, 5, 8.6], [177, 95, 5, 8.6], [197, 95, 5, 8.6], [117, 83, 4, 10], [127, 100, 4, 10], [26, 109, 14, 15], [63, 112, 15, 12], [88, 112, 15, 12], [141, 108, 16, 16], [179, 111, 10, 11]])}
    <rect class="fog" x="20" y="98" width="184" height="30" fill="url(#fogG)" opacity=".55"/>`;
  },
  roadDeco: () => `<g stroke="#6f6862" stroke-width=".7" opacity=".5"><path d="M24 131 h5 M34 131 h5 M44 131 h5 M54 131 h5 M64 131 h5 M74 131 h5 M84 131 h5 M94 131 h5 M118 131 h5 M128 131 h5 M138 131 h5 M148 131 h5 M158 131 h5 M168 131 h5 M178 131 h5 M188 131 h5 M29 134.4 h5 M39 134.4 h5 M49 134.4 h5 M59 134.4 h5 M69 134.4 h5 M79 134.4 h5 M89 134.4 h5 M99 134.4 h5 M123 134.4 h5 M133 134.4 h5 M143 134.4 h5 M153 134.4 h5 M163 134.4 h5 M173 134.4 h5 M183 134.4 h5"/></g>`,
  front() {
    const gas = (x, s = 1) => `<g transform="translate(${x} 151) scale(${s})"><path d="M0 0 V-34" stroke="#2a2622" stroke-width="2"/><path d="M-3 0 H3 L1.6 -5 H-1.6Z" fill="#2a2622"/><path d="M-4 -31 H4" stroke="#2a2622" stroke-width="1.4"/><circle class="lit" cx="0" cy="-39" r="14" fill="url(#glowG)"/><path d="M-3.4 -34 L-4.8 -43 H4.8 L3.4 -34Z" fill="#4a443e"/><path class="glow" d="M-2.5 -35 L-3.6 -42 H3.6 L2.5 -35Z" fill="#ffe7a8"/><path d="M-5.6 -43 H5.6 L0 -48Z" fill="#2a2622"/><circle cy="-49" r="1.1" fill="#2a2622"/></g>`;
    return gas(187) + gas(33, .92) + `<g><path d="M48 150 L49.6 141.6 H60.4 L62 150Z" fill="#8a5a3c"/><path d="M49 145 H61" stroke="#6b4428" stroke-width=".8"/><g fill="none" stroke="#5f8f4a" stroke-width=".9"><path d="M52 142 l-1.4 -5 M55 142 v-6.6 M58 142 l1.4 -5.4"/></g><circle cx="50.4" cy="136" r="2" fill="#e98aa0"/><circle cx="55" cy="134.4" r="2.1" fill="#f6ead2"/><circle cx="59.6" cy="135.8" r="2" fill="#c0504a"/><circle cx="53" cy="138.4" r="1.6" fill="#9b6bb5"/><circle cx="57.4" cy="138.2" r="1.6" fill="#f2c14e"/></g>`;
  },
  tint(svg, t) { paint(svg, t, ['#b7a288', '#a87864', '#9c8a84', '#b39678', '#8f7a78'], '#c3b6b8');
    svg.querySelectorAll('#bld .fog').forEach(r => r.setAttribute('opacity', (.5 - t * .28).toFixed(2))); },
  flyer: {svg: () => `<path d="M-6 0 Q-3 -3.4 0 0 Q3 -3.4 6 0" stroke="#5e5866" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M-14 -5 Q-11.6 -7.6 -9 -5 Q-6.6 -7.6 -4 -5 M4 -7 Q6.4 -9.6 9 -7 Q11.4 -9.6 14 -7" stroke="#5e5866" stroke-width="1.1" fill="none" stroke-linecap="round"/>`,
    every: [14, 24], ms: [9000, 12000], y: [36, 52], rise: 6, scale: [0.7, 1], flap: 4, both: true}
};
A.vehicles.omnibus = {ms: [9000, 11500], y: 139, bob: x => Math.abs(Math.sin(x * .32)) * -1, svg: () => `<g transform="translate(8 0)">${L().HORSE}</g><path d="M-20 -13 H12" stroke="#3a2e2a" stroke-width="1.2"/><rect x="-62" y="-30" width="42" height="21" rx="3" fill="#a0333b"/><rect x="-62" y="-14" width="42" height="3" fill="#e7a33e"/>${[0, 1, 2, 3].map(i => `<rect x="${-59 + i * 9.6}" y="-27" width="7" height="8" rx="1" fill="#f2e6c8"/>`).join('')}<path d="M-61 -32 H-21 M-58 -36 H-24" stroke="#5a2f3a" stroke-width="1.4"/>${[-52, -42, -32].map((x, i) => `<path d="M${x - 3.4} -32 Q${x} -41 ${x + 3.4} -32Z" fill="${['#33405e', '#3d6b4f', '#6d4c7d'][i]}"/><circle cx="${x}" cy="-41" r="2.6" fill="#c58d63"/><rect x="${x - 2.2}" y="-47" width="4.4" height="4" fill="#2a2622"/><path d="M${x - 3.6} -43 h7.2" stroke="#2a2622" stroke-width="1"/>`).join('')}<circle cx="-52" cy="-5" r="6" fill="none" stroke="#2a2622" stroke-width="1.9"/><circle cx="-29" cy="-5" r="6" fill="none" stroke="#2a2622" stroke-width="1.9"/><path d="M-52 -11 V1 M-58 -5 H-46 M-29 -11 V1 M-35 -5 H-23" stroke="#2a2622" stroke-width=".7"/>`};
A.vehicles.pennyfarthing = {ms: [7500, 9500], y: 139, svg: () => `<g fill="none" stroke="#2a2622"><circle cx="5" cy="-9" r="9.4" stroke-width="1.4"/><path d="M5 -18.4 V.4 M-4.4 -9 H14.4 M-1.6 -15.6 L11.6 -2.4 M11.6 -15.6 L-1.6 -2.4" stroke-width=".4"/><circle cx="-10" cy="-2.6" r="3" stroke-width="1.2"/><path d="M-10 -2.6 Q-8 -17 3.6 -19.4 L5 -9 M3 -21 h5" stroke-width="1.3"/></g><path d="M0 -20 Q-1 -29 4 -30 L8 -23 M1 -20 L5 -14 L4 -9" fill="none" stroke="#33405e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="4.6" cy="-34" r="3.1" fill="#e0b48f"/><path d="M1.2 -35 a3.5 3.5 0 0 1 7 0z M0 -34.8 h9.4" fill="#2a2622" stroke="#2a2622" stroke-width=".9"/>`};

/* ---------- Chapter 4: printers' row, 1789 ---------- */
/* Half-timbering across a wall: a mesh of posts, rails and braces. */
const beams = (x, y, w, h, n) => { let o = `M${x} ${y} H${x + w} M${x} ${y + h} H${x + w}`; const s = w / n; for (let i = 0; i <= n; i++) o += ` M${(x + i * s).toFixed(1)} ${y} V${y + h}`; o += ` M${x} ${y + h} L${(x + s).toFixed(1)} ${y} M${x + w} ${y + h} L${(x + w - s).toFixed(1)} ${y}`; return `<path class="beam" d="${o}" stroke-width="1.3" fill="none"/>`; };
const lattice = (x, y, w = 6, h = 8) => `<rect class="win" x="${x}" y="${y}" width="${w}" height="${h}" rx=".5"/><path class="ln" d="M${x} ${y + h / 3} L${x + w * .66} ${y + h} M${x} ${y + h * .66} L${x + w / 3} ${y + h} M${x + w / 3} ${y} L${x + w} ${y + h * .66} M${x + w * .66} ${y} L${x + w} ${y + h / 3} M${x + w} ${y + h / 3} L${x + w / 3} ${y + h} M${x + w} ${y + h * .66} L${x + w * .66} ${y + h} M${x + w * .66} ${y} L${x} ${y + h * .66} M${x + w / 3} ${y} L${x} ${y + h / 3}" stroke-width=".35" fill="none"/>`;
A.scenes.printers = {base: '#cdb08a', road: '#978a77', curb: '#b8a88e', walk: '#d6c4a2', vehicles: ['cart', 'cart', 'cab', 'sedan'],
  street() {
    return `<path class="far" d="M22 128 V94 L30 84 L38 94 H48 L54 82 L60 94 H78 V128Z"/><path class="far" d="M98 128 V70 H101 L106 44 L111 70 H114 V128Z M160 128 V90 L170 78 L180 90 H206 V128Z"/><path d="M106 44 V38 M104.4 40 h3.2" stroke="#8a7a6a" stroke-width=".9"/>
    <path class="b" d="M22 128 V80 L38 57 L54 80 V128Z"/><path class="bd" data-w="0" d="M19.6 82 L38 55 L56.4 82 L53.6 82 L38 59.6 L22.4 82Z"/>${chimney(26, 60, 2, -1)}
    <path class="b" d="M56 128 V72 L75 46 L94 72 V128Z"/><path class="bd" data-w="1" d="M53.4 74 L75 43.6 L96.6 74 H93.4 L75 48.6 L56.6 74Z"/>
    <rect class="b" x="96" y="80" width="42" height="48"/><path class="bd" data-w="2" d="M94 80 L101 66 H133 L140 80Z"/>${chimney(103, 60, 2)}<path class="trim" d="M121 80 V73 L125.4 69 L129.8 73 V80Z"/>
    <path class="b" d="M140 128 V74 L156 52 L172 74 V128Z"/><path class="bd" data-w="3" d="M137.6 76 L156 49.8 L174.4 76 H171.4 L156 54.6 L140.6 76Z"/>
    <rect class="b" x="174" y="84" width="30" height="44"/><path class="bd" data-w="4" d="M172 84 L178 70 H206 V84Z"/>${chimney(182, 64, 3, -3.4)}
    ${beams(22.7, 80, 30.6, 19, 4)}${beams(22.7, 99, 30.6, 8, 4)}
    <path class="beam" d="M66 72 L75 59.6 L84 72 M75 59.6 V72" stroke-width="1.2" fill="none"/>${beams(56.7, 72, 36.6, 16, 4)}${beams(56.7, 88, 36.6, 14, 4)}
    <g class="ln" stroke-width=".5" opacity=".45"><path d="M97 86 H137 M97 92 H137 M97 98 H137 M175 90 H203 M175 96 H203 M175 102 H203" fill="none"/></g>
    <path class="beam" d="M148.6 74 L156 64 L163.4 74" stroke-width="1.2" fill="none"/>${beams(140.7, 74, 30.6, 17, 3)}${beams(140.7, 91, 30.6, 11, 3)}
    ${lattice(35, 68, 6, 7)}${[25, 35.2, 45.4].map(x => lattice(x, 85, 6, 9)).join('')}${lattice(72, 62.6, 6, 7)}${[60, 72, 84].map(x => lattice(x, 76, 6, 8.6)).join('')}${[60, 72, 84].map(x => lattice(x, 91, 6, 8)).join('')}
    ${sashes([99.6, 120, 130], [84], 4.8, 9)}${pane(123.4, 73.6, 4, 5.6)}${lattice(153, 62.6, 6, 6.6)}${[144, 153, 162].map(x => lattice(x, 79, 6, 8.6)).join('')}${sashes([178, 187.6, 197], [88], 4.8, 9)}
    <rect x="24" y="109" width="16" height="13" rx="1" fill="#5a3a26"/><rect class="win" x="25.6" y="110.6" width="12.8" height="9.6"/><path d="M27 120 q3 -5 6 0z M33 120 q2.4 -4 5 0z" fill="#d9a05a"/><path d="M44 128 V113 Q48 109 52 113 V128Z" fill="#5a3a26"/><circle cx="50.4" cy="120" r=".6" fill="#ffd27a"/>
    <path d="M58 128 V105 H92 V128Z" fill="#6b4428"/><rect class="win" x="60" y="108" width="17" height="14"/><g fill="#fbf3e2" stroke="#c9b08a" stroke-width=".4"><rect x="61.4" y="109.6" width="4.4" height="5.4"/><rect x="66.8" y="109.6" width="4.4" height="5.4"/><rect x="72" y="109.6" width="4" height="5.4"/></g><path d="M62 122 v-3.6 h12 v3.6z" fill="#3a2e2a"/><path d="M81 128 V110 H89.6 V128Z" fill="#4a2e1c"/><circle cx="82.6" cy="119" r=".7" fill="#ffd27a"/>
    <g><path d="M93 102 h13" stroke="#3a2e2a" stroke-width="1.1"/><path d="M95 102 v3 M104 102 v3" stroke="#3a2e2a" stroke-width=".7"/><rect x="92.6" y="105" width="14" height="9.6" rx="1" fill="#f2d7a7" stroke="#8a6a4a" stroke-width=".8"/><text x="99.6" y="111.8" text-anchor="middle" ${F} font-size="4.6" fill="#5b3f6b">PRESS</text></g>
    <g fill="#fbf3e2" stroke="#d6c39c" stroke-width=".4"><rect x="116" y="102" width="6" height="8" transform="rotate(-3 119 106)"/><rect x="123.4" y="101.4" width="6" height="8" transform="rotate(2 126 105)"/><rect x="130.6" y="102.4" width="5.4" height="7.4" transform="rotate(-2 133 106)"/><rect x="118.6" y="111" width="6.6" height="8" transform="rotate(3 122 115)"/><rect x="127" y="111" width="6.4" height="8" transform="rotate(-3 130 115)"/></g><path d="M117.4 104 h3.4 M117.4 105.8 h3.4 M124.8 103.6 h3.4 M124.8 105.4 h3.4 M131.8 104.6 h3 M120 113.4 h4 M120 115.2 h4 M128.4 113.4 h3.8 M128.4 115.2 h3.8" stroke="#8a7a6a" stroke-width=".5"/>
    <path d="M142 128 V107 H170 V128Z" fill="#33524e"/><rect class="win" x="144.4" y="110" width="14" height="12"/><g><rect x="146" y="113" width="2.6" height="9" fill="#a0333b"/><rect x="149" y="112" width="2.2" height="10" fill="#4d7fa3"/><rect x="151.6" y="114" width="3" height="8" fill="#e7a33e"/><rect x="155" y="112.6" width="2" height="9.4" fill="#7a4a8a"/></g><path d="M161 128 V111 H168 V128Z" fill="#22403c"/>
    <path d="M177 128 V107 H201 V128Z" fill="#7a3e48"/><path class="win" d="M179.4 122 V111 Q184 108 188.6 111 V122Z"/><path d="M191.6 128 V111 H198 V128Z" fill="#5a2a34"/>
    <g><path d="M172 98 h-7" stroke="#3a2e2a" stroke-width="1.1"/><path d="M167 98 v3" stroke="#3a2e2a" stroke-width=".7"/><path d="M163.6 101 h6.8 v3.4 q0 4 -3.4 5.4 q-3.4 -1.4 -3.4 -5.4z" fill="#e7a33e" stroke="#8a6a4a" stroke-width=".6"/></g>
    <g><path d="M55 77 Q75 86 96 79" fill="none" stroke="#7a6a5a" stroke-width=".6"/><g class="sway2" fill="#fdf7ea" stroke="#d6c39c" stroke-width=".4"><rect x="60" y="79.4" width="5" height="6.4"/><rect x="68" y="81.4" width="5" height="6.4"/><rect x="77" y="81.6" width="5" height="6.4"/><rect x="86" y="80.4" width="5" height="6.4"/></g></g>
    ${lit([[25, 85, 6, 9], [45.4, 85, 6, 9], [35, 68, 6, 7], [72, 76, 6, 8.6], [84, 91, 6, 8], [60, 91, 6, 8], [99.6, 84, 4.8, 9], [130, 84, 4.8, 9], [144, 79, 6, 8.6], [162, 79, 6, 8.6], [178, 88, 4.8, 9], [197, 88, 4.8, 9], [25.6, 110.6, 12.8, 9.6], [60, 108, 17, 14], [144.4, 110, 14, 12], [179.4, 110, 9.2, 12]])}`;
  },
  roadDeco: () => `<g fill="#7f7362" opacity=".35">${Array.from({length: 30}, (_, i) => `<ellipse cx="${25 + (i % 15) * 12.4 + (i > 14 ? 6 : 0)}" cy="${i > 14 ? 135.6 : 131.6}" rx="3.6" ry="1.2"/>`).join('')}</g>`,
  front() {
    return `<path d="M27 151 V112" stroke="#3a2e2a" stroke-width="2.2"/><path d="M27 115 H37" stroke="#3a2e2a" stroke-width="1.3"/><path d="M27 121 L34 115" stroke="#3a2e2a" stroke-width=".9"/><path d="M36 115 v2" stroke="#3a2e2a" stroke-width=".8"/><circle class="lit" cx="36" cy="121" r="12" fill="url(#glowG)"/><path d="M32.8 117 h6.4 l-.8 8.4 h-4.8z" fill="#4a3a30"/><path class="glow" d="M34 118.4 h4 l-.5 5.8 h-3z" fill="#ffd27a"/>
    <g><ellipse cx="192" cy="147" rx="6.6" ry="2" fill="#6b4428"/><path d="M185.4 136 Q183.6 141.6 185.4 147 H198.6 Q200.4 141.6 198.6 136Z" fill="#9b6842"/><path d="M184.6 139 H199.4 M184.6 144 H199.4" stroke="#5a3a26" stroke-width="1"/><ellipse cx="192" cy="136" rx="6.6" ry="2" fill="#c98f5c"/><path d="M187 135.6 l2 -7 h6 l2 7z" fill="#fbf3e2" stroke="#c9b08a" stroke-width=".5"/><path d="M190 131 h4.4 M189.6 133 h5" stroke="#8a7a6a" stroke-width=".5"/></g>`;
  },
  tint(svg, t) { paint(svg, t, ['#ecd9b4', '#e6c99a', '#b4705a', '#efe0c2', '#a9634e'], '#d6c3a6');
    const c = L().mix('#6b4a34', '#2a2234', t); svg.querySelectorAll('#bld .beam').forEach(r => r.setAttribute('stroke', c)); },
  flyer: {svg: () => `<path d="M0 14 C-9 13 -11 -2 -6 -7 C-3 -10 3 -10 6 -7 C11 -2 9 13 0 14Z" fill="#3f5fa0"/><path d="M0 14 C-4 10 -4 -6 0 -9.4 C4 -6 4 10 0 14Z" fill="#5a7cc0"/><path d="M-8.6 0 Q0 3 8.6 0 M-8 7 Q0 10 8 7" stroke="#e7a33e" stroke-width="1.4" fill="none"/><circle cy="-4" r="1.4" fill="#e7a33e"/><path d="M-3 14 L-2.6 18 M3 14 L2.6 18" stroke="#7a4e2e" stroke-width=".7"/><rect x="-3.4" y="18" width="6.8" height="3.6" rx=".6" fill="#7a4e2e"/>`,
    every: [24, 40], ms: [22000, 30000], y: [58, 70], rise: 30, scale: [0.65, 0.95], one: true}
};
A.vehicles.sedan = {ms: [10000, 13000], y: 139, bob: x => Math.abs(Math.sin(x * .3)) * -1, svg: () => {
  const man = x => `<path d="M${x - 1.6} 0 L${x - .6} -7 L${x + 2} 0" fill="none" stroke="#f6ead2" stroke-width="1.7"/><path d="M${x - 3.4} -6 Q${x - 3} -16 ${x} -16.6 Q${x + 3} -16 ${x + 3.4} -6Z" fill="#6d2f3a"/><circle cx="${x}" cy="-19.6" r="2.8" fill="#c58d63"/><path d="M${x - 4.4} -21 L${x} -25 L${x + 4.4} -21Z" fill="#2a1c24"/>`;
  return `<path d="M-23 -10 H23" stroke="#7a4e2e" stroke-width="1.4"/>${man(-19)}${man(19)}<path d="M-9 -3 V-23 Q0 -30 9 -23 V-3Z" fill="#2f5d62"/><path d="M-10.4 -22.6 Q0 -31 10.4 -22.6" fill="none" stroke="#e7a33e" stroke-width="1.4"/><path d="M-5.6 -13 V-20 Q0 -24 5.6 -20 V-13Z" fill="#f2e6c8"/><circle cy="-16.6" r="2.4" fill="#e0b48f"/><path d="M-3 -17.6 q3 -5 6 0z" fill="#f7efe2"/><path d="M-9 -9 H9" stroke="#e7a33e" stroke-width=".9"/>`; }};
})();
