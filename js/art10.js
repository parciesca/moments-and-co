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



/* The first market and the heirlooms on the counter are drawn in memories.js. */
})();
