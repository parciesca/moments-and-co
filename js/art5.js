/* Art for Chapter 5: an Amsterdam canal in 1686 (gabled houses, trees, barges and sailboats, gulls),
   the era's hats, and the memory picture of the Thames Frost Fair, winter 1683-84. */
(function () {
const MC = window.MC = window.MC || {};
const A = MC.Art = MC.Art || {};
for (const k of ['scenes', 'vehicles', 'hats', 'memories']) A[k] = A[k] || {};
const L = () => A.lib;

/* ---------- the street: houses across the canal ---------- */
const win = (x, y, w = 5, h = 8) => `<rect class="win" x="${x}" y="${y}" width="${w}" height="${h}" rx=".6" fill="#e8eef0"/><path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}" stroke="#7a6a5a" stroke-width=".5"/>`;
const wins = (cols, rows, w, h) => cols.flatMap(x => rows.map(y => win(x, y, w, h))).join('');
const tree = (x, s = 1) => `<path d="M${x} 126 V${126 - 16 * s}" stroke="#5a4030" stroke-width="2"/>
  <g class="tr"><circle cx="${x}" cy="${126 - 24 * s}" r="${10 * s}"/><circle cx="${x - 7 * s}" cy="${126 - 18 * s}" r="${8 * s}"/><circle cx="${x + 7 * s}" cy="${126 - 17 * s}" r="${8 * s}"/><circle cx="${x + 2 * s}" cy="${126 - 31 * s}" r="${7 * s}"/></g>`;
const hoist = (x, y) => `<path d="M${x} ${y} h6" stroke="#3a2e2a" stroke-width="1.6"/><path d="M${x + 5.5} ${y} v4" stroke="#3a2e2a" stroke-width=".6"/>`;
A.scenes.canal = {base:'#b9785e', road:'#5f8f99', curb:'#b7a78e', walk:'#d4c3a3', vehicles:['barge', 'barge', 'sailboat', 'rowboat'],
  street() {
    return `<path class="b" d="M22 128 V78 H25 V72 H28.5 V66 H32 V60 H40 V66 H43.5 V72 H47 V78 H50 V128Z"/>
    <path class="b" d="M52 128 V74 C52 66 58 64 58 58 C58 50 62 46 66 46 C70 46 74 50 74 58 C74 64 80 66 80 74 V128Z"/>
    <path class="b" d="M82 128 V72 H87 V64 C87 60 90 60 90 56 V45 Q95 39 100 45 V56 C100 60 103 60 103 64 V72 H108 V128Z"/>
    <path class="b" d="M116 128 V74 H119.5 V67 H123 V60 H126.5 V53 H129.5 V48 H132.5 V53 H135.5 V60 H139 V67 H142.5 V74 H146 V128Z"/>
    <path class="b" d="M148 128 V80 L161 57 L174 80 V128Z"/>
    <path class="b" d="M176 128 V72 C176 64 182 62 182 56 C182 49 186 45 190 45 C194 45 198 49 198 56 C198 62 204 64 204 72 V128Z"/>
    <g class="bd"><rect x="21" y="76" width="30" height="2.4"/><rect x="51" y="72" width="30" height="2.4"/><rect x="81" y="70" width="28" height="2.4"/><rect x="115" y="72" width="32" height="2.4"/><rect x="147" y="78" width="28" height="2.4"/><rect x="175" y="70" width="30" height="2.4"/></g>
    ${hoist(63, 49)}${hoist(92, 45)}${hoist(128, 51)}${hoist(187, 48)}
    ${wins([26.5, 40.5], [84, 96, 108], 5, 7.5)}${win(34, 64, 4, 6)}
    ${wins([57, 70], [80, 93, 106], 5, 8)}${win(63.5, 56, 5, 7)}
    ${wins([86.5, 98.5], [78, 91, 104], 5, 8)}${win(93, 48, 4, 7)}
    ${wins([121, 136], [80, 93, 106], 5, 8)}${win(128.5, 58, 4, 6.5)}
    ${wins([152.5, 165.5], [86, 98, 110], 5, 7.5)}${win(159, 68, 4, 6)}
    ${wins([181, 194], [78, 91, 104], 5, 8)}${win(187.5, 55, 5, 7)}
    <g fill="#3a2a24"><rect x="33" y="117" width="6" height="10" rx="2.5"/><rect x="63.5" y="117" width="6" height="10" rx="2.5"/><rect x="92" y="117" width="6" height="10" rx="2.5"/><rect x="128" y="117" width="6" height="10" rx="2.5"/><rect x="158" y="118" width="6" height="9" rx="2.5"/><rect x="187" y="117" width="6" height="10" rx="2.5"/></g>
    ${L().winLights([[26.5,84,5,7.5],[40.5,96,5,7.5],[57,80,5,8],[70,93,5,8],[63.5,56,5,7],[98.5,78,5,8],[86.5,104,5,8],[121,93,5,8],[136,80,5,8],[165.5,86,5,7.5],[152.5,110,5,7.5],[181,91,5,8],[194,78,5,8]])}
    ${tree(51, 0.95)}${tree(112, 1.05)}${tree(175, 0.9)}`;
  },
  /* ripples on the canal, and lit windows shimmering in it after dark */
  roadDeco() {
    return `<g class="rip" stroke="#e3f1f2" stroke-width=".9" stroke-linecap="round" opacity=".6"><path d="M28 132 h8 M58 135.5 h6 M92 131.5 h9 M126 134.5 h7 M160 131.5 h8 M186 135 h6 M44 137.5 h5 M142 137.8 h6"/></g>
    <g class="lit" fill="#ffd27a" opacity="0"><rect x="27" y="130.5" width="5" height="1.2" rx=".6"/><rect x="57.5" y="133" width="4" height="1.1" rx=".5"/><rect x="70" y="131" width="5" height="1.2" rx=".6"/><rect x="99" y="134" width="4" height="1.1" rx=".5"/><rect x="136" y="131" width="5" height="1.2" rx=".6"/><rect x="166" y="133.5" width="4" height="1.1" rx=".5"/><rect x="194" y="131" width="5" height="1.2" rx=".6"/></g>`;
  },
  /* our side of the canal: a lantern, a cheese stall and a bucket of tulips */
  front() {
    return `<rect x="34" y="116" width="2" height="36" fill="#3a2e2a"/><path d="M31 116 h8 l-1 -8 h-6z" fill="#3a2e2a"/><path d="M30 108 h10 l-5 -4z" fill="#3a2e2a"/><circle class="lit" cx="35" cy="112" r="8" fill="url(#glowG)"/><rect class="glow" x="33.2" y="109" width="3.6" height="6" fill="#ffd27a"/>
    <rect x="172" y="140" width="28" height="9" rx="1.5" fill="#9b6842"/><rect x="172" y="140" width="28" height="2.2" fill="#c98f5c"/>
    <g fill="#e8b84a" stroke="#c99a2e" stroke-width=".7"><ellipse cx="179" cy="137" rx="5.5" ry="3.4"/><ellipse cx="191" cy="137" rx="5.5" ry="3.4"/><ellipse cx="185" cy="132.6" rx="5.5" ry="3.4"/></g>
    <path d="M152 149 L154 141 H162 L164 149Z" fill="#7a5a3c"/><g stroke="#5f8f4a" stroke-width=".9"><path d="M155 141 L153 133 M158 141 V131 M161 141 L163 134"/></g>
    <g><circle cx="153" cy="132.5" r="2" fill="#d9483b"/><circle cx="158" cy="130.5" r="2" fill="#f2c14e"/><circle cx="163" cy="133.5" r="2" fill="#e07aa8"/></g>`;
  },
  tint(svg, t) {
    /* brick, soot-dark and painted fronts, as along a real canal */
    const HOUSE = ['#b9785e', '#7f5548', '#c79a72', '#a35f4c', '#8e6a5a', '#b88468'];
    svg.querySelectorAll('#bld .b').forEach((r, i) => r.setAttribute('fill', L().mix(HOUSE[i % HOUSE.length], '#2f2740', t)));
    const l = L(), leaf = l.mix('#6f9a5b', '#2c3a3c', t), win = l.mix('#e8eef0', '#4d4a63', t), rip = l.mix('#e3f1f2', '#8a8aa8', t);
    svg.querySelectorAll('#bld .tr').forEach((g, i) => g.setAttribute('fill', i % 2 ? leaf : l.shade(leaf, -0.08)));
    svg.querySelectorAll('#bld .win').forEach(r => r.setAttribute('fill', win));
    svg.querySelectorAll('#roadDeco .rip').forEach(g => g.setAttribute('stroke', rip));
  },
  flyer:{svg:() => `<path d="M-6 0 Q-3 -3.6 0 0 Q3 -3.6 6 0" stroke="#5e6470" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M5 -6 Q7.5 -8.8 10 -6 Q12.5 -8.8 15 -6" stroke="#5e6470" stroke-width="1.1" fill="none" stroke-linecap="round"/>`,
    every:[12, 22], ms:[9000, 13000], y:[34, 62], rise:8, scale:[0.8, 1.15], flap:3, both:true}
};

/* ---------- traffic on the canal ---------- */
const bob = (x, t) => Math.sin(t * 1.8 + x * 0.04) * 0.8;
A.vehicles.barge = {ms:[11000, 15000], y:139, bob, svg:() => {
  const cargo = Math.random() < 0.5
    ? `<g fill="#e8b84a" stroke="#c99a2e" stroke-width=".6"><ellipse cx="-22" cy="-11" rx="5" ry="3"/><ellipse cx="-12" cy="-11" rx="5" ry="3"/><ellipse cx="-2" cy="-11" rx="5" ry="3"/><ellipse cx="-17" cy="-15" rx="5" ry="3"/><ellipse cx="-7" cy="-15" rx="5" ry="3"/></g>`
    : `<g fill="#9b6842" stroke="#6b4428" stroke-width=".6"><rect x="-27" y="-17" width="8" height="9" rx="2"/><rect x="-18" y="-17" width="8" height="9" rx="2"/><rect x="-9" y="-17" width="8" height="9" rx="2"/></g><path d="M-27 -13 h26" stroke="#6b4428" stroke-width=".5"/>`;
  return `<path d="M-34 -8 H30 Q37 -8 34 -3 L30 0 H-30 L-34 -3Z" fill="#6b4428"/><path d="M-34 -8 H31" stroke="#8c5c36" stroke-width="1.6"/>${cargo}
  <path d="M12 -8 V-15 H24 V-8Z" fill="#7a4e2e"/><path d="M11 -15 H25" stroke="#5a3a26" stroke-width="1.4"/>
  <circle cx="28" cy="-23" r="2.8" fill="#3a2e2a"/><path d="M25 -9 Q28 -21 31 -9Z" fill="#3a2e2a"/><path d="M18 1 L34 -31" stroke="#7a4e2e" stroke-width="1.1"/>`; }};
A.vehicles.sailboat = {ms:[9000, 12500], y:139, bob, svg:() => {
  const sail = ['#efe2c4', '#e3c79a', '#d98f6a'][Math.floor(Math.random() * 3)];
  return `<path d="M0 -10 V-48" stroke="#5a3a26" stroke-width="1.4"/><path d="M1 -46 L17 -42 L21 -12 L1 -11Z" fill="${sail}"/><path d="M-1 -44 L-17 -12 L-1 -12Z" fill="#f3ead4"/>
  <path d="M0 -48 l7 2 l-7 2z" fill="#c0504a"/><path d="M-23 -10 Q-25 -2 -18 0 H18 Q24 -2 27 -11Z" fill="#3d5a4a"/><path d="M-23 -10 H27" stroke="#c9a15a" stroke-width="1.2"/><ellipse cx="-7" cy="-4" rx="6" ry="3" fill="#2a3e34"/>`; }};
A.vehicles.rowboat = {ms:[8000, 11000], y:139, bob, svg:() =>
  `<path d="M-15 -6 Q-16 -1 -11 0 H11 Q16 -1 16 -6Z" fill="#8c5c36"/><path d="M-15 -6 H16" stroke="#a5703f" stroke-width="1.2"/>
  <circle cx="0" cy="-15" r="2.7" fill="#3a2e2a"/><path d="M-3.5 -6 Q0 -13 3.5 -6Z" fill="#3a2e2a"/><path d="M-12 1 L4 -9 M12 1 L-4 -9" stroke="#7a4e2e" stroke-width="1"/>`};

/* ---------- hats of the 1600s ---------- */
const sh = (c, k) => L().shade(c, k);
A.hats.capotain = (P, hc) => `<path d="M-14 -97 L-11 -125 Q0 -128 11 -125 L14 -97Z" fill="${hc}"/><rect x="-13.5" y="-104" width="27" height="4" fill="${P.band || sh(hc, -0.35)}"/><ellipse cx="0" cy="-97" rx="26" ry="4.6" fill="${hc}"/>`;
A.hats.plumed = (P, hc) => `<g transform="rotate(-6 0 -94)"><path d="M-15 -94 C-15 -113 15 -113 15 -94Z" fill="${hc}"/><ellipse cx="0" cy="-94" rx="33" ry="6" fill="${hc}"/><rect x="-15" y="-100" width="30" height="3.5" fill="${sh(hc, -0.3)}"/>
  <path d="M5 -103 C16 -121 34 -117 40 -100 C32 -109 20 -110 9 -99Z" fill="${P.plume || '#f3ead4'}"/><path d="M9 -101 C20 -112 31 -111 37 -102" stroke="${sh(P.plume || '#f3ead4', -0.2)}" stroke-width=".8" fill="none"/></g>`;
A.hats.coif = () => `<path d="M-22 -74 C-24 -105 24 -105 22 -74 C18 -84 -18 -84 -22 -74Z" fill="#f7f1e6"/><path d="M-22 -78 L-23 -62 L-17 -64 L-17 -80Z M22 -78 L23 -62 L17 -64 L17 -80Z" fill="#f7f1e6"/><path d="M-20 -84 Q0 -92 20 -84" stroke="#e0d6c4" stroke-width="1.4" fill="none"/>`;
A.hats.kufi = (P, hc) => `<path d="M-18 -89 C-18 -106 18 -106 18 -89Z" fill="${hc}"/><path d="M-18 -91 H18" stroke="${sh(hc, -0.3)}" stroke-width="2.2"/><path d="M-12 -97 l3 -2 l3 2 l3 -2 l3 2 l3 -2 l3 2 l3 -2" stroke="${sh(hc, -0.3)}" stroke-width=".9" fill="none"/>`;

A.hats.coif.covers = true; A.hats.kufi.covers = true;


})();
