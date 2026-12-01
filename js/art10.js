/* Art for Chapter 10: a riverside bazaar on the Euphrates, 560 BCE (mud brick, palms, a stepped tower far off,
   reed boats and round coracles on the river), the memory of Babylon's blue gate, the first market at Uruk
   (the finale, in four parts), and the heirlooms on the counter at the very end. */
(function () {
const MC = window.MC = window.MC || {};
const A = MC.Art = MC.Art || {};
for (const k of ['scenes', 'vehicles', 'hats', 'memories']) A[k] = A[k] || {};
const L = () => A.lib;
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- the street: the far bank of the river ---------- */
const palm = (x, h) => `<path d="M${x} 126 Q${x - 3} ${126 - h / 2} ${x + 1} ${126 - h}" stroke="#7a5a3c" stroke-width="2.4" fill="none"/>
  <g class="tr">${[-70, -35, 0, 35, 70, 110, -110].map(a => `<path d="M${x + 1} ${126 - h} q${(Math.sin(a * Math.PI / 180) * 15).toFixed(1)} ${(-Math.cos(a * Math.PI / 180) * 8 - 2).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * 19).toFixed(1)} ${(6 - Math.cos(a * Math.PI / 180) * 6).toFixed(1)}" stroke-width="3.2" stroke-linecap="round" fill="none"/>`).join('')}</g>`;
A.scenes.euphrates = {base:'#d4a877', road:'#6f9a9a', curb:'#b89a70', walk:'#d8c09a', vehicles:['reedboat', 'quffa', 'reedboat'],
  street() {
    return `<path class="zig" d="M132 70 V62 H138 V54 H144 V46 H150 V40 H166 V46 H172 V54 H178 V62 H184 V70Z"/><path d="M155 70 V46" stroke="#a87e56" stroke-width="2" opacity=".5"/>
    ${palm(28, 58)}${palm(120, 52)}${palm(200, 60)}
    <rect class="b" x="22" y="88" width="40" height="38"/><rect class="b" x="66" y="80" width="36" height="46"/><rect class="b" x="130" y="84" width="44" height="42"/><rect class="b" x="178" y="92" width="26" height="34"/>
    <g class="bd"><rect x="21" y="86" width="42" height="3"/><rect x="65" y="78" width="38" height="3"/><rect x="129" y="82" width="46" height="3"/><rect x="177" y="90" width="28" height="3"/></g>
    <g fill="#3a2a24"><rect x="38" y="110" width="8" height="16" rx="4"/><rect x="80" y="106" width="8" height="20" rx="4"/><rect x="146" y="108" width="10" height="18" rx="5"/><rect x="186" y="112" width="7" height="14" rx="3.5"/></g>
    <path d="M104 126 Q110 108 116 126Z M122 126 Q127 112 132 126Z" fill="#c9a15a"/><path d="M104 126 Q110 108 116 126 M122 126 Q127 112 132 126" stroke="#a87e56" stroke-width=".6" fill="none"/>
    ${L().winLights([[28,94,5,6],[52,94,5,6],[72,88,5,6],[92,88,5,6],[136,92,5,6],[162,92,5,6],[184,98,5,6]])}`;
  },
  roadDeco() {
    return `<g class="rip" stroke="#d6eeee" stroke-width=".9" stroke-linecap="round" opacity=".6"><path d="M30 132 h8 M62 136 h6 M98 131.5 h9 M130 135 h7 M166 132 h8 M190 136 h6"/></g>
    <g class="lit" fill="#ffd27a" opacity="0"><rect x="29" y="131" width="4" height="1.1" rx=".5"/><rect x="73" y="133" width="4" height="1.1" rx=".5"/><rect x="137" y="131" width="4" height="1.1" rx=".5"/><rect x="185" y="133" width="4" height="1.1" rx=".5"/></g>`;
  },
  front() {
    return `<path d="M150 150 L152 141 H166 L168 150Z" fill="#9b7b4a"/><g fill="#7a4e2e"><circle cx="155" cy="140" r="2.2"/><circle cx="159" cy="139" r="2.2"/><circle cx="163" cy="140" r="2.2"/><circle cx="157" cy="137" r="2.2"/><circle cx="161" cy="137" r="2.2"/></g>
    <path d="M176 150 C170 150 170 136 176 133 V129 H184 V133 C190 136 190 150 184 150Z" fill="#b8693e"/><path d="M174 140 H186" stroke="#8a4a2a" stroke-width="1"/>
    <path d="M30 150 V132 M24 150 V136 M36 150 V134" stroke="#9bb06a" stroke-width="1.6"/><path d="M30 132 l-2 -4 l4 0z M24 136 l-2 -4 l4 0z M36 134 l-2 -4 l4 0z" fill="#c9a15a"/>`;
  },
  tint(svg, t) {
    const l = L();
    svg.querySelectorAll('#bld .zig').forEach(g => g.setAttribute('fill', l.mix('#c79a6a', '#3a3048', t)));
    svg.querySelectorAll('#bld .tr').forEach(g => g.setAttribute('stroke', l.mix('#6f8f4a', '#28343a', t)));
    svg.querySelectorAll('#roadDeco .rip').forEach(g => g.setAttribute('stroke', l.mix('#d6eeee', '#8a8aa8', t)));
  },
  flyer:{svg:() => `<path d="M-8 0 Q-4 -3.4 0 0 Q4 -3.4 8 0" stroke="#f3ede0" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M0 0 l5 1.5" stroke="#f3ede0" stroke-width="1"/>`,
    every:[14, 24], ms:[10000, 14000], y:[34, 60], rise:4, scale:[0.9, 1.2], flap:2.5, both:true}
};

/* ---------- traffic on the river ---------- */
const bob = (x, t) => Math.sin(t * 1.7 + x * 0.04) * 0.9;
A.vehicles.reedboat = {ms:[11000, 15000], y:139, bob, svg:() =>
  `<path d="M-30 -14 Q-30 -4 -20 -3 H18 Q28 -4 30 -14 Q26 -8 18 -8 H-20 Q-26 -8 -30 -14Z" fill="#c9a15a"/><path d="M-26 -8 Q0 -5 26 -8 M-22 -5 Q0 -3 22 -5" stroke="#a87e56" stroke-width=".7" fill="none"/>
  <path d="M-28 -14 l-2 -3 M28 -14 l2 -3" stroke="#a87e56" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M2 -8 Q2 -20 7 -20 Q12 -20 12 -8Z" fill="${pick(['#efe6d6', '#c0504a', '#2f5d62'])}"/><circle cx="7" cy="-23" r="3.4" fill="${pick(['#c58d63', '#9a6644', '#6e4630'])}"/><path d="M-4 1 L16 -30" stroke="#7a4e2e" stroke-width="1.1"/>
  <g fill="#7a4e2e"><ellipse cx="-14" cy="-10" rx="5" ry="3"/><ellipse cx="-6" cy="-11" rx="4" ry="3"/></g>`};
A.vehicles.quffa = {ms:[13000, 17000], y:139, bob, svg:() =>
  `<ellipse cx="0" cy="-6" rx="13" ry="6" fill="#8a6a3c"/><ellipse cx="0" cy="-9" rx="12" ry="3" fill="#5a4026"/><path d="M-12 -6 Q0 -2 12 -6" stroke="#6b4428" stroke-width=".8" fill="none"/>
  <path d="M-4 -9 Q-4 -19 1 -19 Q6 -19 6 -9Z" fill="${pick(['#e3cfa9', '#7a3e48', '#3d6b4f'])}"/><circle cx="1" cy="-22" r="3.2" fill="${pick(['#c58d63', '#9a6644', '#e0b48f'])}"/><path d="M4 -15 L14 -2" stroke="#7a4e2e" stroke-width="1"/><ellipse cx="15" cy="-1" rx="3" ry="1.2" fill="#7a4e2e"/>`};

/* ---------- the memory: the market below Babylon's blue gate, the 570s BCE ---------- */
const beast = (x, y, c) => `<g transform="translate(${x} ${y})" fill="${c}"><ellipse cx="0" cy="0" rx="5" ry="2.4"/><path d="M4 -1 L7 -4 L8 -2Z"/><path d="M-3 2 V4.5 M-1 2 V4.5 M2 2 V4.5 M4 2 V4.5" stroke="${c}" stroke-width=".9"/><path d="M-5 -0.5 q-2 -1 -2 -3" stroke="${c}" stroke-width=".8" fill="none"/></g>`;
A.memories[10] = (lit, cls) => {
  const p = i => L().part(cls, i, lit), crowd = L().crowdRow;
  let merl = ''; for (let x = 18; x < 102; x += 6) merl += `<path d="M${x} 18 v-4 l2 -2 l2 2 v4z" fill="#2c5f9e"/>`;
  return `<rect width="120" height="100" fill="#f2dcb2"/><rect x="0" y="74" width="120" height="26" fill="#dcc49e"/>
   <g class="${p(1)}"><rect x="18" y="18" width="84" height="56" fill="#2f6aae"/>${merl}<rect x="8" y="30" width="12" height="44" fill="#2a5f9e"/><rect x="100" y="30" width="12" height="44" fill="#2a5f9e"/>
    <path d="M46 74 V48 Q46 36 60 34 Q74 36 74 48 V74Z" fill="#3a2a24"/><path d="M46 48 Q46 36 60 34 Q74 36 74 48" stroke="#e8c25a" stroke-width="1.4" fill="none"/>
    ${[[28,28],[92,28],[28,44],[92,44],[28,60],[92,60]].map(([x, y], i) => beast(x, y, i % 2 ? '#e8c25a' : '#f3ead8')).join('')}
    <path d="M18 24 H102 M18 40 H46 M74 40 H102 M18 56 H46 M74 56 H102" stroke="#e8c25a" stroke-width=".6" opacity=".7"/></g>
   <g class="${p(2)}">${crowd([[44,86,5],[60,84,5.5],[76,86,5]], '#5a4a6a', '#fff3c4', '')}<g transform="translate(60 72)"><rect x="-6" y="-2" width="7" height="5" rx="1" fill="#c99a6e"/><path d="M2 -6 L-1 0" stroke="#c9a15a" stroke-width="1.2"/></g></g>
   <g class="${p(3)}"><path d="M2 86 H38 L34 80 H6Z" fill="#2f5d62"/><rect x="6" y="89" width="28" height="11" fill="#9b6842"/><rect x="6" y="89" width="28" height="2.4" fill="#c98f5c"/>
    <circle cx="20" cy="84" r="4.5" fill="#4a3a63"/><path d="M12 95 Q12 88 20 88 Q28 88 28 95Z" fill="#4a3a63"/><path d="M16 82 Q20 78.5 24 82" stroke="#ffd27a" stroke-width="1" fill="none"/>
    <path d="M82 86 H118 L114 80 H86Z" fill="#7a3e48"/><rect x="86" y="89" width="28" height="11" fill="#9b6842"/><rect x="86" y="89" width="28" height="2.4" fill="#c98f5c"/>
    <circle cx="100" cy="84" r="4.5" fill="#3d3550"/><path d="M92 95 Q92 88 100 88 Q108 88 108 95Z" fill="#3d3550"/><path d="M95 81.5 C94 75 106 75 105 81.5 C102 80 98 80 95 81.5Z" fill="#7a3e48"/><path d="M95 82.6 Q100 79.6 105 82.6" stroke="#9cc4ee" stroke-width="1" fill="none"/>
    <g transform="translate(60 70) rotate(-6)"><rect x="-9" y="-6" width="18" height="12" rx="3" fill="#c99a6e"/><path d="M-3 0 l3 -3.5 h-6z M-3 0 l3 3.5 h-6z" fill="#8a5a3a"/><path d="M4 -3 v6 M4 -3 l3 3 l-3 3" stroke="#8a5a3a" stroke-width="1" fill="none"/><path d="M-8 -5 L-2 2" stroke="#a87e56" stroke-width=".5"/></g></g>`;
};

/* ---------- the finale: the first market, Uruk, around 3200 BCE (four parts) ---------- */
A.memories[11] = (lit, cls) => {
  const p = i => L().part(cls, i, lit);
  const hut = (x, c) => `<path d="M${x} 74 V60 Q${x} 50 ${x + 8} 48 Q${x + 16} 50 ${x + 16} 60 V74Z" fill="${c}"/><path d="M${x + 4} 74 V64 h8 V74" fill="#5a4026"/>`;
  return `<rect width="120" height="100" fill="#f3d9a8"/><circle cx="96" cy="16" r="8" fill="#fff3c4" opacity=".9"/><rect x="0" y="54" width="120" height="12" fill="#6f9a9a"/><path d="M10 59 h8 M40 61 h10 M80 58 h9" stroke="#d6eeee" stroke-width=".8"/><rect x="0" y="66" width="120" height="34" fill="#dcc49e"/>
   <g class="${p(1)}"><path d="M18 54 V40 H30 V34 H62 V40 H74 V54Z" fill="#c79a6a"/><rect x="36" y="22" width="20" height="12" fill="#f3ede0"/><path d="M38 22 h16 v-2 h-16z" fill="#e6dccb"/>
    <path d="M84 57 Q83 61 88 61.5 H102 Q107 61 106 57 Q103 59.5 99 59.5 H91 Q87 59.5 84 57Z" fill="#c9a15a"/><path d="M84 57 l-1 -2 M106 57 l1 -2" stroke="#a87e56" stroke-width="1" stroke-linecap="round"/><circle cx="96" cy="56.5" r="1.6" fill="#5a4026"/><path d="M94.6 58 V54.5" stroke="#5a4026" stroke-width="1.6"/>
    ${hut(2, '#c9a15a')}${hut(100, '#bf9a5a')}<path d="M0 66 H120" stroke="#b89a70" stroke-width="1"/></g>
   <g class="${p(2)}"><g transform="translate(44 76) scale(-1 1)"><circle cx="0" cy="-6" r="3.6" fill="#4a5a3a"/><path d="M-5 8 Q-5 -2 0 -2 Q5 -2 5 8Z" fill="#4a5a3a"/><path d="M-3.5 -7.2 Q0 -9.6 3.5 -7.2" stroke="#2a3a2a" stroke-width="1" fill="none"/>
    <path d="M4 1 Q9 0 10 5 L5 6Z" fill="#7a5236"/><g fill="#2f5fb0"><circle cx="7" cy="2.4" r="1.2"/><circle cx="9" cy="3.6" r="1"/><circle cx="6.6" cy="4.4" r="1"/></g></g></g>
   <g class="${p(3)}"><path d="M2 86 H38 L34 80 H6Z" fill="#c9a15a"/><rect x="6" y="89" width="28" height="11" fill="#9b6842"/><rect x="6" y="89" width="28" height="2.4" fill="#c98f5c"/>
    <circle cx="20" cy="84" r="4.5" fill="#4a3a63"/><path d="M12 95 Q12 88 20 88 Q28 88 28 95Z" fill="#4a3a63"/><path d="M16 82 Q20 78.5 24 82" stroke="#ffd27a" stroke-width="1" fill="none"/>
    <path d="M82 86 H118 L114 80 H86Z" fill="#bf9a5a"/><rect x="86" y="89" width="28" height="11" fill="#9b6842"/><rect x="86" y="89" width="28" height="2.4" fill="#c98f5c"/>
    <circle cx="100" cy="84" r="4.5" fill="#3d3550"/><path d="M92 95 Q92 88 100 88 Q108 88 108 95Z" fill="#3d3550"/><path d="M95.5 82.6 Q100 79.6 104.5 82.6" stroke="#9cc4ee" stroke-width="1" fill="none"/>
    <path d="M28 90 Q40 86 50 88" stroke="#4a3a63" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M92 90 Q80 86 70 88" stroke="#3d3550" stroke-width="2.4" stroke-linecap="round" fill="none"/><circle cx="60" cy="88" r="3" fill="#ffd27a" opacity=".55"/></g>
   <g class="${p(4)}"><path d="M68 80 h16 M70 80 v6 M82 80 v6" stroke="#8a6a3c" stroke-width="1.2"/><g transform="translate(76 74)"><rect x="-8" y="-5" width="16" height="11" rx="3" fill="#c99a6e"/><path d="M-5 -1 l2.5 -2.6 h-5z M-5 -1 l2.5 2.6 h-5z" fill="#8a5a3a" transform="translate(2 0)"/><path d="M3 -3 v5 M3 -3 l2.5 2.5 l-2.5 2.5" stroke="#8a5a3a" stroke-width=".9" fill="none"/><path d="M-6 4 h12" stroke="#8a5a3a" stroke-width=".5" stroke-dasharray="1 1"/></g>
    <circle cx="76" cy="74" r="12" fill="url(#glowG)" opacity=".7"/></g>`;
};

/* ---------- the last scene: the families' heirlooms on the counter ---------- */
A.memories.heirlooms = (lit, cls) => {
  const p = i => L().part(cls, i, lit);
  return `<rect width="120" height="100" fill="#f4e4c9"/><g opacity=".5">${Array.from({length:9}, (_, i) => `<rect x="${i * 14}" y="0" width="7" height="64" fill="#efdcbc"/>`).join('')}</g>
   <rect x="0" y="62" width="120" height="6" fill="#d39a63"/><rect x="0" y="68" width="120" height="32" fill="#b37a4e"/><circle cx="60" cy="30" r="40" fill="url(#glowG)" opacity=".45"/>
   <g class="${p(1)}"><rect x="8" y="30" width="18" height="24" rx="1.5" fill="#8a5a3a"/><rect x="11" y="33" width="12" height="18" fill="#e8dcc0"/><circle cx="17" cy="40" r="3" fill="#c9a37e"/><path d="M12.5 51 Q17 44 21.5 51Z" fill="#6d2f3a"/><path d="M14 38 q3 -4 6 0" fill="#8a5a2b"/><rect x="14" y="54" width="6" height="8" fill="#8a5a3a"/>
    <ellipse cx="36" cy="60" rx="6" ry="3.4" fill="#8d8a84"/><ellipse cx="34.6" cy="58.8" rx="2.4" ry="1.1" fill="#b8b4ac"/>
    <rect x="44" y="50" width="14" height="12" rx="1" fill="#3d6b4f" transform="rotate(-6 51 56)"/><path d="M46 53 h10 M46 56 h9" stroke="#e8dcc0" stroke-width=".6" transform="rotate(-6 51 56)"/></g>
   <g class="${p(2)}"><path d="M62 61 Q62 54 68 54 L70 56 L78 56 Q82 57 82 61Z" fill="#c0504a"/><path d="M62 61 H82" stroke="#f3ead8" stroke-width="1.6"/><path d="M68 56 l3 3 M71 56 l3 3" stroke="#f3ead8" stroke-width=".6"/>
    <rect x="86" y="46" width="14" height="16" fill="#fffaf0" transform="rotate(8 93 54)"/><g transform="rotate(8 93 54)"><path d="M87 50 h12 M87 53 h12 M87 56 h12 M87 59 h12" stroke="#c9b08a" stroke-width=".4"/><circle cx="90" cy="52.5" r="1" fill="#3a2e22"/><circle cx="93" cy="51" r="1" fill="#3a2e22"/><circle cx="96" cy="54" r="1" fill="#3a2e22"/><circle cx="98" cy="55.5" r="1" fill="#3a2e22"/></g></g>
   <g class="${p(3)}"><rect x="102" y="50" width="16" height="12" rx="1" fill="#f3e4c8" stroke="#b9a37f" stroke-width=".5"/><path d="M104 56 q3 -3 6 0 t6 0" stroke="#7a6450" stroke-width=".6" fill="none"/><circle cx="110" cy="56" r="1.2" fill="#c0504a"/>
    <path d="M44 72 L52 70 L60 72 L60 82 L52 80 L44 82Z" fill="#7a3e48"/><path d="M45.5 72.5 L52 71 L52 80 L45.5 81.5Z M58.5 72.5 L52 71 L52 80 L58.5 81.5Z" fill="#fbf3e2"/><text x="48.6" y="78" font-family="Fredoka, Nunito, sans-serif" font-weight="600" font-size="5" fill="#7a6450">?</text>
    <rect x="66" y="72" width="14" height="10" rx="2.5" fill="#c99a6e"/><path d="M69 77 l2 -2.2 h-4z M69 77 l2 2.2 h-4z" fill="#8a5a3a" transform="translate(1 0)"/><path d="M74.5 74.8 v4.4 M74.5 74.8 l2.2 2.2 l-2.2 2.2" stroke="#8a5a3a" stroke-width=".8" fill="none"/></g>`;
};
})();
