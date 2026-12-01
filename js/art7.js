/* Art for Chapter 7: a caravanserai on the Silk Road, 1272 (mud-brick walls, a tiled gateway, domes,
   poplars and far mountains, camels and donkeys), headwear of the road, and the memory picture of the caravanserai. */
(function () {
const MC = window.MC = window.MC || {};
const A = MC.Art = MC.Art || {};
for (const k of ['scenes', 'vehicles', 'hats', 'memories']) A[k] = A[k] || {};
const L = () => A.lib;
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- the street: the caravanserai's outer wall and gateway ---------- */
const poplar = (x, h) => `<path d="M${x} 128 V${128 - h * 0.3}" stroke="#6b5440" stroke-width="1.6"/><ellipse class="tr" cx="${x}" cy="${128 - h * 0.6}" rx="${h * 0.14}" ry="${h * 0.42}"/>`;
const merlons = (x0, x1, y) => { let s = ''; for (let x = x0; x < x1 - 2; x += 7) s += `<rect class="b2" x="${x}" y="${y - 4}" width="4.5" height="4.5" rx="1"/>`; return s; };
A.scenes.caravanserai = {base:'#cf9f6e', road:'#c4a57c', curb:'#b99a70', walk:'#ddc49a', vehicles:['camel', 'camel', 'donkey'],
  street() {
    return `<path class="mtn" d="M20 84 L46 58 L62 70 L86 46 L108 66 L126 52 L150 72 L176 50 L204 74 V100 H20Z"/>
    <path d="M86 46 L80 52 L84 52 L88 48Z M176 50 L170 56 L175 55Z" fill="#f3ece2" opacity=".8"/>
    ${poplar(30, 50)}${poplar(38, 40)}${poplar(196, 52)}${poplar(188, 42)}
    <rect class="b" x="22" y="84" width="88" height="44"/>${merlons(22, 110, 84)}
    <rect class="b" x="116" y="84" width="88" height="44"/>${merlons(116, 204, 84)}
    <path class="b" d="M44 84 V76 Q44 66 54 64 Q64 66 64 76 V84Z"/><path class="b" d="M180 84 V78 Q180 70 188 68 Q196 70 196 78 V84Z"/>
    <rect class="b" x="128" y="58" width="52" height="70"/>${merlons(128, 180, 58)}
    <rect x="135" y="66" width="38" height="62" fill="#2f6f8f"/><rect x="137.5" y="68.5" width="33" height="59.5" fill="#e8dcc0"/>
    <path d="M141 128 V88 Q141 72 154 70 Q167 72 167 88 V128Z" fill="#3a2a24"/><path d="M141 88 Q141 72 154 70 Q167 72 167 88" stroke="#2f6f8f" stroke-width="2.2" fill="none"/>
    <g fill="#2f6f8f">${[0,1,2,3,4].map(i => `<path d="M${139 + i * 7} 77 l2.2 -2.2 l2.2 2.2 l-2.2 2.2z"/>`).join('')}</g>
    <path d="M145 116 h18" stroke="#c9a15a" stroke-width=".8"/><circle cx="154" cy="110" r="5" class="lit" fill="url(#glowG)"/>
    <rect class="b2" x="66" y="96" width="12" height="16" rx="6"/><rect class="b2" x="90" y="96" width="12" height="16" rx="6"/><rect class="b2" x="190" y="96" width="9" height="14" rx="4.5"/>
    <g fill="#3a2a24"><rect x="68" y="99" width="8" height="10" rx="4"/><rect x="92" y="99" width="8" height="10" rx="4"/></g>
    ${L().winLights([[68,99,8,10],[92,99,8,10],[191.5,98,6,10],[49,72,6,7]])}
    <path d="M22 116 H110 M116 116 H128 M180 116 H204" stroke="#a87e56" stroke-width=".6" opacity=".6"/>`;
  },
  front() {
    return `<g><path d="M162 150 L164 140 H178 L180 150Z" fill="#9b6842"/><ellipse cx="171" cy="140" rx="8" ry="3.2" fill="#c0504a"/>
    <path d="M182 150 L184 141 H196 L198 150Z" fill="#8c6a2f"/><ellipse cx="190" cy="141" rx="7" ry="3" fill="#e7a33e"/>
    <path d="M148 150 L150 142 H160 L162 150Z" fill="#7a4e2e"/><ellipse cx="155" cy="142" rx="6" ry="2.6" fill="#7a5236"/></g>
    <path d="M30 150 C24 150 22 136 30 132 L30 128 H38 L38 132 C46 136 44 150 38 150Z" fill="#b8693e"/><path d="M27 140 H41" stroke="#2f6f8f" stroke-width="1.4"/>`;
  },
  tint(svg, t) {
    const l = L();
    svg.querySelectorAll('#bld .mtn').forEach(g => g.setAttribute('fill', l.mix('#b8a3b8', '#3a3050', t)));
    svg.querySelectorAll('#bld .tr').forEach(g => g.setAttribute('fill', l.mix('#7d9a5b', '#2c3a3c', t)));
    svg.querySelectorAll('#bld .b2').forEach(g => g.setAttribute('fill', l.mix('#b98a5c', '#2a2238', t)));
  },
  flyer:{svg:() => `<path d="M-7 0 Q-4 -2 -1 0.5 L0 1 L1 0.5 Q4 -2 7 0" stroke="#5a4a40" stroke-width="1.3" fill="none" stroke-linecap="round"/>`,
    every:[18, 30], ms:[12000, 16000], y:[30, 50], rise:-4, scale:[0.9, 1.2], flap:1.5, both:true}
};

/* ---------- traffic on the road: camels and donkeys ---------- */
const camel = (c, load) => `<path d="M-16 -16 Q-18 -30 -8 -30 Q-3 -38 3 -30 Q8 -26 12 -22 L20 -34 Q23 -38 27 -35 L28 -32 L23 -30 L18 -16Z" fill="${c}"/>
  <path d="M-12 -16 V0 M-6 -16 V0 M8 -16 V0 M14 -16 V0" stroke="${L().shade(c, -0.25)}" stroke-width="2.6" stroke-linecap="round"/><circle cx="24.5" cy="-33" r=".9" fill="#2a1c14"/>${load}`;
A.vehicles.camel = {ms:[10000, 14000], y:138, bob:(x) => Math.abs(Math.sin(x * 0.25)) * -1.6, svg:() => {
  const c = pick(['#c29a62', '#b0864e', '#d4b07a']), cloth = pick(['#c0504a', '#2f6f8f', '#7a3e48', '#e7a33e']);
  const load = Math.random() < 0.5
    ? `<path d="M-12 -30 H6 V-22 H-12Z" fill="${cloth}"/><rect x="-14" y="-38" width="9" height="9" rx="2" fill="#e3cfa9"/><rect x="-4" y="-38" width="9" height="9" rx="2" fill="#a5573a"/>`
    : `<path d="M-12 -31 H6 V-23 H-12Z" fill="${cloth}"/><path d="M-8 -31 Q-8 -44 -3 -44 Q2 -44 2 -31Z" fill="#3d5a4a"/><circle cx="-3" cy="-47" r="3.4" fill="#c58d63"/><path d="M-7 -48 Q-3 -53 1 -48Z" fill="#efe6d6"/>`;
  return camel(c, load); }};
A.vehicles.donkey = {ms:[8500, 11500], y:138, bob:(x) => Math.abs(Math.sin(x * 0.45)) * -1, svg:() =>
  `<ellipse cx="0" cy="-11" rx="10" ry="5" fill="#8a8178"/><path d="M7 -13 L13 -21 L18 -19 L16 -16 L11 -11Z" fill="#8a8178"/><path d="M13 -21 l-1 -6 l2 4z M15 -20 l1 -6 l1 5z" fill="#8a8178"/>
  <path d="M-6 -7 V0 M-2 -7 V0 M4 -7 V0 M7 -7 V0" stroke="#6a625a" stroke-width="1.8"/><rect x="-9" y="-21" width="7" height="8" rx="2" fill="${pick(['#c0504a', '#e7a33e', '#2f6f8f'])}"/><rect x="-1" y="-21" width="7" height="8" rx="2" fill="#e3cfa9"/>
  <path d="M-28 0 Q-28 -13 -22 -13 Q-16 -13 -16 0Z" fill="${pick(['#6d4c7d', '#3d6b4f', '#a5573a'])}"/><circle cx="-22" cy="-16.5" r="3.5" fill="${pick(['#c58d63', '#9a6644', '#e0b48f'])}"/><path d="M-25.5 -17 Q-22 -22.5 -18.5 -17Z" fill="#efe6d6"/><path d="M-17 -8 L-5 -14" stroke="#7a4e2e" stroke-width=".8"/>`};

/* ---------- headwear of the road ---------- */
A.hats.turban = (P, hc) => `<path d="M-21 -86 C-25 -113 25 -113 21 -86 C10 -91 -10 -91 -21 -86Z" fill="${hc}"/><path d="M-19 -95 Q0 -88 19 -100 M-20 -102 Q0 -95 16 -108" stroke="${L().shade(hc, -0.25)}" stroke-width="1.4" fill="none"/>${P.jewel ? `<circle cx="0" cy="-99" r="2.4" fill="${P.jewel}"/>` : ''}`;
A.hats.felt = (P, hc) => `<path d="M-17 -90 L-3 -128 Q1 -131 4 -127 L17 -90Z" fill="${hc}"/><path d="M-21 -88 Q0 -95 21 -88 L20 -96 Q0 -102 -20 -96Z" fill="${L().shade(hc, 0.35)}"/>`;
A.hats.headwrap = (P, hc) => `<path d="M-21 -78 C-25 -106 25 -106 21 -78 C15 -86 -15 -86 -21 -78Z" fill="${hc}"/><path d="M-20 -90 Q0 -98 20 -90" stroke="${L().shade(hc, -0.22)}" stroke-width="1.6" fill="none"/><path d="M12 -101 q8 -6 11 2 q-6 -1 -9 3z" fill="${L().shade(hc, -0.1)}"/>`;

A.hats.turban.covers = true; A.hats.headwrap.covers = true;

/* ---------- the memory: a caravanserai on Marco Polo's road, 1272 ---------- */
A.memories[7] = (lit, cls) => {
  const p = i => L().part(cls, i, lit);
  const kneel = (x, c) => `<ellipse cx="${x}" cy="74" rx="12" ry="5" fill="${c}"/><path d="M${x - 8} 72 Q${x - 3} 60 ${x + 3} 72Z" fill="${c}"/><path d="M${x + 8} 73 Q${x + 12} 70 ${x + 14} 63" stroke="${c}" stroke-width="3.6" stroke-linecap="round" fill="none"/>
    <ellipse cx="${x + 16.5}" cy="62.5" rx="4.2" ry="2.5" fill="${c}"/><path d="M${x + 14} 60.5 l-1 -2.4 l2 1.6z" fill="${c}"/><circle cx="${x + 17}" cy="61.8" r=".6" fill="#2a1c14"/><path d="M${x - 9} 78.5 h7 M${x + 2} 78.5 h7" stroke="#6b4428" stroke-width="1.4" stroke-linecap="round"/>`;
  return `<rect width="120" height="100" fill="#f0d9b5"/><path d="M0 40 L18 26 L32 34 L50 20 L70 34 L88 24 L120 38 V48 H0Z" fill="#c9b3c0"/><rect x="0" y="66" width="120" height="34" fill="#e2c69a"/>
   <g class="${p(1)}"><rect x="0" y="40" width="120" height="28" fill="#c9965f"/>${Array.from({length:17}, (_, i) => `<rect x="${i * 7 + 1}" y="36.5" width="4.5" height="4.5" rx="1" fill="#c9965f"/>`).join('')}
    <rect x="40" y="30" width="40" height="38" fill="#c9965f"/><rect x="44" y="34" width="32" height="34" fill="#2f6f8f"/><rect x="46" y="36" width="28" height="32" fill="#e8dcc0"/><path d="M50 68 V50 Q50 40 60 39 Q70 40 70 50 V68Z" fill="#5a4030"/>
    <path d="M10 40 Q10 32 18 31 Q26 32 26 40Z M94 40 Q94 32 102 31 Q110 32 110 40Z" fill="#b8854e"/>${kneel(16, '#9c6e40')}${kneel(92, '#a87a48')}<rect x="86" y="66" width="9" height="4" rx="1" fill="#c0504a"/></g>
   <g class="${p(2)}"><ellipse cx="60" cy="75" rx="9" ry="3" fill="#8a7a6a"/><rect x="52" y="72" width="16" height="4" fill="#a89278"/>
    <circle cx="47" cy="68" r="3.4" fill="#5a3a3a"/><path d="M42 80 Q42 72 47 72 Q52 72 52 80Z" fill="#5a3a3a"/><circle cx="73" cy="68" r="3.4" fill="#3d4a6a"/><path d="M68 80 Q68 72 73 72 Q78 72 78 80Z" fill="#3d4a6a"/>
    <circle cx="60" cy="65.5" r="3" fill="#7a3e48"/><path d="M56 76 Q56 69 60 69 Q64 69 64 76Z" fill="#7a3e48"/><path d="M57.4 64.6 Q60 61.5 62.6 64.6" stroke="#ffd27a" stroke-width=".8" fill="none"/></g>
   <g class="${p(3)}"><path d="M2 86 H40 L36 80 H6Z" fill="#2f5d62"/><rect x="6" y="89" width="30" height="11" fill="#9b6842"/><rect x="6" y="89" width="30" height="2.4" fill="#c98f5c"/>
    <circle cx="21" cy="84" r="4.5" fill="#4a3a63"/><path d="M13 95 Q13 88 21 88 Q29 88 29 95Z" fill="#4a3a63"/><path d="M17 82 Q21 78.5 25 82" stroke="#ffd27a" stroke-width="1" fill="none"/>
    <rect x="27" y="85.5" width="9" height="6" rx=".6" fill="#fffaf0" stroke="#c9b08a" stroke-width=".4"/><circle cx="33" cy="90" r="2.4" fill="#b8323a"/><path d="M32.2 88.8 h1.6 l-1.6 2.4 h1.6z" stroke="#fff3c4" stroke-width=".4" fill="none"/>
    <path d="M80 86 H118 L114 80 H84Z" fill="#7a3e48"/><rect x="84" y="89" width="30" height="11" fill="#9b6842"/><rect x="84" y="89" width="30" height="2.4" fill="#c98f5c"/>
    <circle cx="99" cy="84" r="4.5" fill="#3d3550"/><path d="M91 95 Q91 88 99 88 Q107 88 107 95Z" fill="#3d3550"/><path d="M94 82.5 C93 76 105 76 104 82.5 C101 81 97 81 94 82.5Z" fill="#2a1c24"/>
    <path d="M94 83.6 Q99 80.6 104 83.6" stroke="#9cc4ee" stroke-width="1" fill="none"/><rect x="84" y="85.5" width="9" height="6" rx=".6" fill="#fffaf0" stroke="#c9b08a" stroke-width=".4"/><circle cx="87" cy="90" r="2.4" fill="#b8323a"/><path d="M86.2 88.8 h1.6 l-1.6 2.4 h1.6z" stroke="#fff3c4" stroke-width=".4" fill="none"/></g>`;
};
})();
