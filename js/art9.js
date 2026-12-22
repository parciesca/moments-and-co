/* Art for Chapter 9: a Roman forum, 150 BCE (temples with columns, a statue, umbrella pines, chariots and ox carts),
   wide traveler's hats and laurel wreaths, and the memory picture of Alexandria's harbor under the lighthouse. */
(function () {
const MC = window.MC = window.MC || {};
const A = MC.Art = MC.Art || {};
for (const k of ['scenes', 'vehicles', 'hats', 'memories']) A[k] = A[k] || {};
const L = () => A.lib;
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- the street ---------- */
const cols = (x0, n, gap, y0, y1) => Array.from({length:n}, (_, i) => `<rect class="col" x="${x0 + i * gap}" y="${y0}" width="${gap * 0.5}" height="${y1 - y0}"/>`).join('');
const pine = (x, w) => `<path d="M${x} 128 V${102 - w * 0.2}" stroke="#6b5440" stroke-width="2"/><path class="tr" d="M${x - w} ${100 - w * 0.2} Q${x - w * 0.6} ${88 - w * 0.4} ${x} ${88 - w * 0.4} Q${x + w * 0.6} ${88 - w * 0.4} ${x + w} ${100 - w * 0.2}Z"/>`;
const cypress = (x, h) => `<path class="tr" d="M${x} ${128 - h} Q${x + 5} ${128 - h * 0.5} ${x + 3} 128 H${x - 3} Q${x - 5} ${128 - h * 0.5} ${x} ${128 - h}Z"/>`;
A.scenes.forum = {base:'#e2cfae', road:'#b2a48e', curb:'#c9bba2', walk:'#ddd0b6', vehicles:['chariot', 'oxcart', 'chariot'],
  street() {
    return `${pine(34, 18)}${cypress(52, 44)}${pine(190, 16)}
    <rect class="b" x="60" y="70" width="48" height="58"/><path class="bd" d="M56 70 L84 52 L112 70Z"/><path class="col" d="M64 68 L84 56 L104 68Z" opacity=".7"/>
    <rect class="col" x="58" y="70" width="52" height="4"/>${cols(62, 6, 8, 74, 120)}<rect class="col" x="58" y="120" width="52" height="4"/><rect x="56" y="124" width="56" height="4" fill="#d9ccb4"/>
    <rect class="b" x="116" y="80" width="64" height="48"/><path class="bd" d="M114 80 H182 V76 H114Z"/><path class="roof" d="M114 76 L148 64 L182 76Z"/>
    ${cols(119, 8, 8, 84, 124)}<rect x="116" y="124" width="64" height="4" fill="#d9ccb4"/>
    <rect class="b" x="22" y="90" width="34" height="38"/><path class="roof" d="M20 90 L39 80 L58 90Z"/><rect x="28" y="98" width="6" height="9" rx="3" fill="#3a2a24"/><rect x="42" y="98" width="6" height="9" rx="3" fill="#3a2a24"/><rect x="34" y="114" width="8" height="14" rx="4" fill="#3a2a24"/>
    <rect class="b" x="184" y="86" width="20" height="42"/><path class="roof" d="M182 86 L194 78 L206 86Z"/>
    <rect class="col" x="109" y="84" width="6" height="40"/><path d="M107 84 h10 v-2 h-10z" fill="#d9ccb4"/><circle cx="112" cy="74" r="3.4" fill="#b89a5a"/><path d="M108 82 Q112 76 116 82Z" fill="#b89a5a"/>
    <g class="lit" fill="#ffb347">${[[66,96],[90,96],[124,100],[156,100],[172,100]].map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="16" rx="2" opacity=".85"/>`).join('')}</g>
    ${L().winLights([[28,98,6,9],[42,98,6,9],[187,94,5,8]])}`;
  },
  front() {
    return `<path d="M30 150 C26 146 24 138 28 130 L28 126 H34 L34 130 C38 138 36 146 32 150Z" fill="#b8693e"/><path d="M26 128 q-3 4 1 7 M36 128 q3 4 -1 7" stroke="#b8693e" stroke-width="1.4" fill="none"/>
    <rect x="170" y="142" width="26" height="8" fill="#d9ccb4"/><rect x="172" y="136" width="22" height="6" fill="#e6dccb"/><path d="M184 136 V120" stroke="#6b5440" stroke-width="1"/><circle class="lit" cx="184" cy="118" r="8" fill="url(#glowG)"/><path class="glow" d="M181 120 Q184 112 187 120Z" fill="#ffb347"/>`;
  },
  tint(svg, t) {
    const l = L(), col = l.mix('#f3ede0', '#4f4a63', t);
    svg.querySelectorAll('#bld .col').forEach(r => r.setAttribute('fill', col));
    svg.querySelectorAll('#bld .roof').forEach(r => r.setAttribute('fill', l.mix('#b85f3f', '#3a2a40', t)));
    svg.querySelectorAll('#bld .tr').forEach(g => g.setAttribute('fill', l.mix('#5f7a4a', '#26323a', t)));
  },
  flyer:{svg:() => `<path d="M-6 0 Q-3 -3 0 0 Q3 -3 6 0" stroke="#5e5a60" stroke-width="1.3" fill="none" stroke-linecap="round"/>`,
    every:[12, 22], ms:[9000, 12000], y:[32, 58], rise:6, scale:[0.9, 1.2], flap:3.5, both:true}
};

/* ---------- traffic: chariots and ox carts ---------- */
const horse = c => `<ellipse cx="0" cy="-14" rx="12" ry="6" fill="${c}"/><path d="M8 -17 L15 -27 L22 -25 L20 -21 L13 -15Z" fill="${c}"/><path d="M-8 -9 V0 M-3 -9 V0 M4 -9 V0 M8 -9 V0" stroke="${L().shade(c, -0.25)}" stroke-width="2"/><path d="M15 -27 l2 -4 l2 3" fill="${L().shade(c, -0.3)}"/><circle cx="18" cy="-24.5" r=".8" fill="#2a1c14"/>`;
A.vehicles.chariot = {ms:[4200, 5600], y:138, bob:(x) => Math.abs(Math.sin(x * 0.45)) * -1.4, svg:() => {
  const tunic = pick(['#c0504a', '#2f5d62', '#e7a33e', '#efe6d6']);
  return `<g transform="translate(16 0)">${horse(pick(['#7a5236', '#d9d2c5', '#5a3a26']))}</g><g transform="translate(10 1)">${horse(pick(['#7a5236', '#9b7b5a', '#3a2a24']))}</g>
  <path d="M-10 -13 H10" stroke="#6b4428" stroke-width="1.4"/><path d="M-22 -4 Q-24 -20 -14 -20 H-10 V-4Z" fill="#b07a22"/><circle cx="-16" cy="-4" r="5.5" fill="none" stroke="#5a3a26" stroke-width="1.8"/><path d="M-16 -9.5 V1.5 M-21.5 -4 H-10.5" stroke="#5a3a26" stroke-width=".7"/>
  <path d="M-19 -20 Q-19 -32 -14 -32 Q-9 -32 -9 -20Z" fill="${tunic}"/><circle cx="-14" cy="-35" r="3.6" fill="${pick(['#e0b48f', '#c58d63', '#9a6644'])}"/><path d="M-10 -26 L0 -18" stroke="#6b4428" stroke-width=".8"/>`; }};
A.vehicles.oxcart = {ms:[11000, 14000], y:138, bob:(x) => Math.abs(Math.sin(x * 0.3)) * -0.8, svg:() =>
  `<ellipse cx="2" cy="-12" rx="13" ry="7" fill="#e3d6c0"/><path d="M12 -15 L19 -20 L22 -15 L18 -10Z" fill="#e3d6c0"/><path d="M17 -20 q-2 -5 -6 -5 M20 -20 q3 -4 6 -3" stroke="#a89278" stroke-width="1.3" fill="none"/>
  <path d="M-6 -6 V0 M-1 -6 V0 M7 -6 V0 M11 -6 V0" stroke="#a89278" stroke-width="2.2"/><path d="M-11 -12 H-28" stroke="#6b4428" stroke-width="1.4"/>
  <rect x="-46" y="-20" width="24" height="10" rx="1.5" fill="#9b6842"/><g fill="#b8693e"><path d="M-42 -20 q-2 -6 2 -9 q4 3 2 9z"/><path d="M-34 -20 q-2 -6 2 -9 q4 3 2 9z"/><path d="M-26 -20 q-2 -6 2 -9 q4 3 2 9z"/></g>
  <circle cx="-34" cy="-5" r="6.5" fill="#7a4e2e"/><circle cx="-34" cy="-5" r="2" fill="#5a3a26"/>`};

/* ---------- hats ---------- */
A.hats.petasos = (P, hc) => `<ellipse cx="0" cy="-93" rx="31" ry="5.5" fill="${hc}"/><path d="M-12 -93 C-12 -106 12 -106 12 -93Z" fill="${L().shade(hc, -0.12)}"/><path d="M-18 -90 Q-20 -74 -18 -66" stroke="${L().shade(hc, -0.3)}" stroke-width=".9" fill="none"/>`;
A.hats.wreath = () => { let s = ''; for (let i = 0; i < 9; i++) { const a = Math.PI * (0.08 + i * 0.105), x = -Math.cos(a) * 20, y = -88 - Math.sin(a) * 10;
  s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="4" ry="1.8" fill="${i % 2 ? '#6f9a5b' : '#5f8a4a'}" transform="rotate(${(-a * 180 / Math.PI + 90 + (i % 2 ? 25 : -25)).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return s; };


})();
