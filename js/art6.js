/* Art for Chapter 6: a workshop street in Florence, 1495 (stone palazzi with open workshops, the great dome,
   riders and laden mules), Renaissance hats, and the memory picture of the workshop street in spring 1492. */
(function () {
const MC = window.MC = window.MC || {};
const A = MC.Art = MC.Art || {};
for (const k of ['scenes', 'vehicles', 'hats', 'memories']) A[k] = A[k] || {};
const L = () => A.lib;

/* ---------- the street ---------- */
const arch = (x, y, w, h, fill = '#3a2a24') => `<path d="M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h}Z" fill="${fill}"/>`;
const bifora = (x, y) => `<path class="win" d="M${x} ${y + 9} V${y + 3} A2.5 2.5 0 0 1 ${x + 5} ${y + 3} V${y + 9}Z M${x + 6} ${y + 9} V${y + 3} A2.5 2.5 0 0 1 ${x + 11} ${y + 3} V${y + 9}Z" fill="#e8e2d6"/>`;
const eave = (x, y, w) => `<rect class="bd" x="${x - 3}" y="${y}" width="${w + 6}" height="3.4"/><g fill="#5a4030">${Array.from({length:Math.floor(w / 6)}, (_, i) => `<rect x="${x + 2 + i * 6}" y="${y + 3.4}" width="1.6" height="2.4"/>`).join('')}</g>`;
A.scenes.florence = {base:'#d2b98c', road:'#9a8f80', curb:'#c2b294', walk:'#d8c8a8', vehicles:['rider', 'mule', 'cart', 'rider'],
  street() {
    return `<g class="dome"><path d="M118 70 V58 Q118 34 142 26 Q166 34 166 58 V70Z"/><path d="M142 26 V12 M136 30 Q133 44 132 62 M148 30 Q151 44 152 62" class="rib" stroke-width="1.4" fill="none"/></g>
    <rect x="138" y="12" width="8" height="10" rx="1" fill="#efe6d6"/><path d="M137 12 L142 5 L147 12Z" fill="#c9b08a"/><rect x="116" y="68" width="52" height="6" fill="#efe6d6"/>
    <rect class="b" x="40" y="22" width="12" height="54"/><path class="bd" d="M38 22 h16 v-6 h-3 v3 h-2.5 v-3 h-3 v3 h-2.5 v-3 h-2 v3 h-3Z"/><rect x="43.5" y="30" width="5" height="7" rx="2.5" fill="#3a2a24"/>
    <rect class="b" x="22" y="74" width="36" height="54"/>${eave(22, 71, 36)}${arch(26, 108, 12, 20)}${arch(42, 108, 12, 20)}${bifora(26, 80)}${bifora(42, 80)}${bifora(26, 94)}${bifora(42, 94)}
    <rect class="b" x="60" y="64" width="48" height="64"/>${eave(60, 61, 48)}${arch(64, 104, 18, 24)}${arch(86, 104, 18, 24)}<path d="M60 102 H108" stroke="#a8916e" stroke-width="1.2"/>
    ${bifora(64, 70)}${bifora(82, 70)}${bifora(64, 86)}${bifora(82, 86)}<rect x="99" y="72" width="6" height="6" rx="3" fill="#c0504a"/><circle cx="102" cy="75" r="1.4" fill="#e8a93c"/>
    <rect class="b" x="116" y="74" width="40" height="54"/>${eave(116, 71, 40)}${arch(120, 106, 14, 22)}${arch(138, 106, 14, 22)}${bifora(120, 80)}${bifora(139, 80)}${bifora(120, 93)}${bifora(139, 93)}
    <rect class="b" x="158" y="70" width="46" height="58"/>${eave(158, 67, 46)}${arch(162, 104, 16, 24)}${arch(182, 104, 16, 24)}${bifora(162, 76)}${bifora(180, 76)}${bifora(162, 89)}${bifora(180, 89)}
    <g stroke="#a8916e" stroke-width=".6" opacity=".7"><path d="M22 114 H58 M22 120 H58 M60 112 H108 M60 120 H108 M116 114 H156 M116 121 H156 M158 112 H204 M158 120 H204"/></g>
    <g fill="#f2d7a7"><rect x="66" y="117" width="5" height="4" rx="1"/><rect x="74" y="118" width="3" height="3" rx="1"/><circle cx="93" cy="118" r="2"/><circle cx="98" cy="119" r="1.6"/><rect x="165" y="116" width="10" height="2" fill="#c9a15a"/><rect x="185" y="118" width="8" height="5" fill="#9b6bb5"/></g>
    <path d="M65 101 L71 96 L77 101" stroke="#3a2e2a" stroke-width=".8" fill="none"/><path d="M124 103 h8" stroke="#3a2e2a" stroke-width=".8"/><path d="M127 103 v-3 l1 -1 l1 1 v3" fill="#e7a33e"/>
    ${L().winLights([[26,83,5,6],[42,97,5,6],[64,73,5,6],[87,89,5,6],[120,83,5,6],[145,96,5,6],[162,79,5,6],[185,92,5,6],[29,112,6,8],[69,110,8,10],[124,111,6,8],[187,110,8,10]])}`;
  },
  front() {
    return `<rect x="30" y="118" width="2.2" height="34" fill="#3a2e2a"/><path d="M27 118 h8 l-1 -7 h-6z" fill="#3a2e2a"/><circle class="lit" cx="31" cy="114" r="8" fill="url(#glowG)"/><rect class="glow" x="29.2" y="111" width="3.6" height="5" fill="#ffd27a"/>
    <path d="M170 150 V140 H198 V150Z" fill="#b9ad9c"/><rect x="168" y="137" width="32" height="4" rx="1.5" fill="#a89a86"/><path d="M178 137 V126 M190 137 V126 M176 126 H192" stroke="#5a4636" stroke-width="1.6" fill="none"/><path d="M184 126 V132" stroke="#5a4636" stroke-width=".7"/><rect x="182" y="132" width="4" height="4" rx="1" fill="#7a5a3c"/>`;
  },
  tint(svg, t) {
    const l = L();
    svg.querySelectorAll('#bld .dome').forEach(g => g.setAttribute('fill', l.mix('#c8643f', '#4a3040', t)));
    svg.querySelectorAll('#bld .rib').forEach(g => g.setAttribute('stroke', l.mix('#f3ead8', '#6a6078', t)));
    svg.querySelectorAll('#bld .win').forEach(r => r.setAttribute('fill', l.mix('#e8e2d6', '#4d4a63', t)));
  },
  flyer:{svg:() => `<path d="M-5 0 Q-2.5 -3 0 0 Q2.5 -3 5 0" stroke="#4a4048" stroke-width="1.2" fill="none" stroke-linecap="round"/>`,
    every:[14, 26], ms:[8000, 11000], y:[30, 56], rise:6, scale:[0.8, 1.1], flap:4, both:true}
};

/* ---------- traffic: riders, laden mules, carts ---------- */
const horse = (c = '#7a5236') => `<ellipse cx="0" cy="-14" rx="13" ry="6.5" fill="${c}"/><path d="M9 -17 L17 -28 L24 -26 L22 -22 L15 -15Z" fill="${c}"/><path d="M-12 -17 q-6 3 -4 9" stroke="${L().shade(c, -0.35)}" stroke-width="2" fill="none"/>
  <path d="M-8 -9 V0 M-3 -9 V0 M5 -9 V0 M9 -9 V0" stroke="${L().shade(c, -0.25)}" stroke-width="2"/><circle cx="19" cy="-25.5" r=".9" fill="#2a1c14"/>`;
const rider = (coat, hat) => `<path d="M-6 -18 Q-6 -32 1 -32 Q8 -32 8 -18Z" fill="${coat}"/><circle cx="1" cy="-36" r="4.4" fill="#e0b48f"/>${hat}<path d="M1 -20 L3 -10" stroke="${coat}" stroke-width="2.4" stroke-linecap="round"/>`;
const pick = a => a[Math.floor(Math.random() * a.length)];
A.vehicles.rider = {ms:[5500, 7500], y:138, bob:(x) => Math.abs(Math.sin(x * 0.35)) * -1.4, svg:() => {
  const coat = pick(['#7a3e48', '#2e4a6b', '#3d6b4f', '#6d4c7d']), hc = pick(['#7a3e48', '#2a1c24', '#c0504a']);
  return `${horse(pick(['#7a5236', '#5a3a26', '#9b7b5a', '#d9d2c5']))}<path d="M-6 -20 H8 V-17 H-6Z" fill="#c0504a"/>${rider(coat, `<ellipse cx="1" cy="-39.5" rx="6" ry="2.2" fill="${hc}"/><path d="M-3 -40 C-3 -45 5 -45 5 -40Z" fill="${hc}"/>`)}`; }};
A.vehicles.mule = {ms:[8500, 11000], y:138, bob:(x) => Math.abs(Math.sin(x * 0.4)) * -1, svg:() =>
  `<g transform="scale(.82)">${horse('#6b5a4a')}<path d="M17 -28 l-1 -6 l3 4z M20 -27 l1 -6 l1 5z" fill="#6b5a4a"/></g>
  <rect x="-10" y="-25" width="9" height="9" rx="2" fill="#c9a15a"/><rect x="0" y="-25" width="9" height="9" rx="2" fill="#a5573a"/><path d="M-10 -21 H9" stroke="#6b4428" stroke-width=".8"/>
  <path d="M-30 0 Q-30 -14 -24 -14 Q-18 -14 -18 0Z" fill="#5b5f97"/><circle cx="-24" cy="-17.5" r="3.6" fill="#c58d63"/><path d="M-19 -9 L-6 -15" stroke="#7a4e2e" stroke-width=".8"/>`};

/* ---------- Renaissance hats ---------- */
A.hats.chaperon = (P, hc) => { const d = L().shade(hc, -0.22);
  return `<path d="M13 -95 C27 -93 30 -78 26 -64 L20 -64 C23 -77 21 -87 11 -91Z" fill="${d}"/><path d="M-16 -96 C-17 -113 17 -113 16 -96Z" fill="${d}"/><ellipse cx="0" cy="-95" rx="23" ry="7" fill="${hc}"/><path d="M-20 -97 Q0 -103 20 -97" stroke="${L().shade(hc, 0.2)}" stroke-width="1.2" fill="none"/>`; };
/* A veil that frames the face: over the hair, open from the forehead down, hanging to the shoulders. */
A.hats.veil = () => `<path d="M-24 -60 C-30 -116 30 -116 24 -60 L29 -44 L18 -48 L17 -60 C18 -95 -18 -95 -17 -60 L-18 -48 L-29 -44Z" fill="#f7f1e6" opacity=".97"/><path d="M-19 -92 Q0 -99 19 -92" stroke="#e0d6c4" stroke-width="1.3" fill="none"/>`;

A.hats.veil.covers = true; A.hats.chaperon.covers = true;

/* ---------- the memory: a workshop street in Florence, spring 1492 ---------- */
A.memories[6] = (lit, cls) => {
  const p = i => L().part(cls, i, lit), crowd = L().crowdRow;
  const arc = (x, y, w, h, f) => `<path d="M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h}Z" fill="${f}"/>`;
  return `<rect width="120" height="100" fill="#f3dcb0"/><path d="M58 36 V28 Q58 12 74 8 Q90 12 90 28 V36Z" fill="#c8643f"/><path d="M74 8 V2" stroke="#efe6d6" stroke-width="2"/><rect x="0" y="80" width="120" height="20" fill="#cdbb98"/>
   <g class="${p(1)}"><rect x="0" y="30" width="54" height="52" fill="#d9c49c"/><rect x="-2" y="27" width="58" height="4" fill="#6b4428"/><rect x="66" y="34" width="56" height="48" fill="#e0cca4"/><rect x="64" y="31" width="58" height="4" fill="#6b4428"/>
    ${arc(4, 52, 20, 28, '#5a4030')}${arc(28, 52, 20, 28, '#5a4030')}${arc(70, 54, 20, 26, '#5a4030')}${arc(94, 54, 20, 26, '#5a4030')}
    <circle cx="14" cy="68" r="3" fill="#f2c14e"/><path d="M10 74 h8" stroke="#c9a15a" stroke-width="2"/><rect x="33" y="62" width="10" height="13" fill="#f3ead8"/><path d="M35 66 q3 -3 6 0 q-3 3 -6 0" fill="#3f6f8f"/>
    <path d="M70 44 Q92 50 114 44" stroke="#7a6450" stroke-width=".6" fill="none"/>${[74, 82, 90, 98, 106].map((x, i) => `<rect x="${x}" y="${45 + Math.sin(i) * 1.2}" width="5" height="7" fill="#fffaf0" stroke="#c9b08a" stroke-width=".4"/>`).join('')}</g>
   <g class="${p(2)}">${crowd([[44,86,4.5],[56,84,5],[68,87,4.5]], '#6a5a4a', '#fff3c4', 'cap')}<circle cx="60" cy="72" r="3.6" fill="#3d5a4a"/><path d="M54 84 Q54 76 60 76 Q66 76 66 84Z" fill="#3d5a4a"/><path d="M57 70 Q60 66 63 70" fill="#c0504a"/>
    <path d="M66 78 L72 72" stroke="#3d5a4a" stroke-width="2" stroke-linecap="round"/><path d="M73 66 l8 0 l-2 4 h-5z" fill="#7a4e2e"/><path d="M77 66 V58 M77 59 L82 63 L77 64Z" stroke="#7a4e2e" stroke-width=".6" fill="#f3ead4"/></g>
   <g class="${p(3)}"><path d="M2 84 H40 L36 78 H6Z" fill="#2f5d62"/><rect x="6" y="88" width="30" height="11" fill="#9b6842"/><rect x="6" y="88" width="30" height="2.4" fill="#c98f5c"/>
    <circle cx="21" cy="83" r="4.5" fill="#4a3a63"/><path d="M13 94 Q13 87 21 87 Q29 87 29 94Z" fill="#4a3a63"/><path d="M17 81 Q21 77.5 25 81" stroke="#ffd27a" stroke-width="1" fill="none"/>
    <path d="M28 90 L34 86" stroke="#4a3a63" stroke-width="2.4" stroke-linecap="round"/><circle cx="36.5" cy="84.5" r="3.2" fill="#e8a93c" stroke="#b07a22" stroke-width=".8"/><path d="M36.5 82.2 V86.8 M35.2 84.5 L36.5 82.2 L37.8 84.5" stroke="#7a3e48" stroke-width=".7" fill="none"/>
    <path d="M80 84 H118 L114 78 H84Z" fill="#7a3e48"/><rect x="84" y="88" width="30" height="11" fill="#9b6842"/><rect x="84" y="88" width="30" height="2.4" fill="#c98f5c"/>
    <circle cx="99" cy="83" r="4.5" fill="#3d3550"/><path d="M91 94 Q91 87 99 87 Q107 87 107 94Z" fill="#3d3550"/><ellipse cx="99" cy="78.6" rx="6.5" ry="2.4" fill="#7a3e48"/><path d="M104 78.6 C108 80 109 85 107 88 L105.5 88 C106.5 85 106 81.5 103 80Z" fill="#5a2a34"/>
    <path d="M94 82 Q99 79 104 82" stroke="#9cc4ee" stroke-width="1" fill="none"/></g>`;
};
})();
