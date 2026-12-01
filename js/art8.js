/* Art for Chapter 8: the booksellers' market of Baghdad, 830 (arcades of paper sellers, a green dome, date palms,
   donkeys and porters), and the memory picture of the paper sellers. */
(function () {
const MC = window.MC = window.MC || {};
const A = MC.Art = MC.Art || {};
for (const k of ['scenes', 'vehicles', 'hats', 'memories']) A[k] = A[k] || {};
const L = () => A.lib;
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- the street ---------- */
const palm = (x, h) => `<path d="M${x} 128 Q${x - 3} ${128 - h / 2} ${x + 1} ${128 - h}" stroke="#7a5a3c" stroke-width="2.6" fill="none"/>
  <g class="tr">${[-70, -35, 0, 35, 70, 110, -110].map(a => `<path d="M${x + 1} ${128 - h} q${(Math.sin(a * Math.PI / 180) * 16).toFixed(1)} ${(-Math.cos(a * Math.PI / 180) * 8 - 2).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * 20).toFixed(1)} ${(6 - Math.cos(a * Math.PI / 180) * 6).toFixed(1)}" stroke-width="3.4" stroke-linecap="round" fill="none"/>`).join('')}</g>`;
const parch = (x, w) => { let s = ''; for (let i = 0; i < Math.floor(w / 14); i++) { const ax = x + 2 + i * 14;
  s += `<path d="M${ax} 128 V112 Q${ax} 104 ${ax + 6} 102 Q${ax + 12} 104 ${ax + 12} 112 V128Z" fill="#3a2a24"/><path d="M${ax + 2} 128 V116 h8 V128" fill="#c98f5c" opacity=".55"/>`; } return s; };
const lattice = (x, y, w, h) => `<rect class="win" x="${x}" y="${y}" width="${w}" height="${h}" rx="1"/><path d="M${x} ${y + h / 3} H${x + w} M${x} ${y + 2 * h / 3} H${x + w} M${x + w / 3} ${y} V${y + h} M${x + 2 * w / 3} ${y} V${y + h}" stroke="#7a5a3c" stroke-width=".7"/>`;
A.scenes.baghdad = {base:'#d6b48a', road:'#bfa47e', curb:'#b09372', walk:'#dcc49e', vehicles:['donkey', 'porter', 'porter', 'donkey'],
  street() {
    return `<g class="dome"><path d="M128 66 Q128 40 150 34 Q172 40 172 66Z"/></g><path d="M150 34 V24" stroke="#c9a15a" stroke-width="1.6"/><circle cx="150" cy="22" r="2.4" fill="#e8a93c"/><rect class="b" x="124" y="64" width="52" height="10"/>
    ${palm(30, 64)}${palm(118, 58)}${palm(196, 66)}
    <rect class="b" x="22" y="82" width="88" height="46"/><rect class="bd" x="20" y="79" width="92" height="4"/>${parch(22, 88)}
    <rect class="b" x="116" y="74" width="88" height="54"/><rect class="bd" x="114" y="71" width="92" height="4"/>${parch(118, 88)}
    ${lattice(30, 87, 10, 8)}${lattice(56, 87, 10, 8)}${lattice(84, 87, 10, 8)}${lattice(126, 80, 10, 10)}${lattice(152, 80, 10, 10)}${lattice(180, 80, 10, 10)}
    <g fill="#f3ead8"><rect x="26" y="117" width="6" height="2"/><rect x="41" y="118" width="5" height="3"/><rect x="69" y="116" width="6" height="2"/><rect x="123" y="117" width="6" height="2"/><rect x="152" y="118" width="5" height="3"/><rect x="179" y="116" width="6" height="2"/></g>
    <g fill="#c0504a"><rect x="54" y="117" width="4" height="4"/><rect x="166" y="117" width="4" height="4"/></g><g fill="#2f6f8f"><rect x="97" y="117" width="4" height="4"/><rect x="194" y="117" width="4" height="4"/></g>
    ${L().winLights([[30,87,10,8],[84,87,10,8],[126,80,10,10],[180,80,10,10],[24,108,10,8],[66,108,10,8],[136,108,10,8],[178,108,10,8]])}`;
  },
  front() {
    return `<rect x="166" y="140" width="34" height="10" rx="1.5" fill="#9b6842"/><rect x="166" y="140" width="34" height="2.4" fill="#c98f5c"/>
    <g><rect x="170" y="132" width="11" height="8" fill="#f3ead8" stroke="#c9b08a" stroke-width=".5"/><rect x="171" y="128" width="10" height="4" fill="#7a3e48"/><rect x="183" y="134" width="12" height="6" fill="#2f5d62"/><rect x="184" y="130" width="10" height="4" fill="#e8dcc0"/></g>
    <path d="M28 150 C22 150 22 138 28 136 V132 H36 V136 C42 138 42 150 36 150Z" fill="#2f6f8f"/><path d="M27 142 H37" stroke="#e8dcc0" stroke-width="1.2"/>
    <rect x="44" y="120" width="2" height="32" fill="#3a2e2a"/><path d="M40 120 h10 l-2 -6 h-6z" fill="#3a2e2a"/><circle class="lit" cx="45" cy="116" r="8" fill="url(#glowG)"/><rect class="glow" x="43.2" y="114" width="3.6" height="5" fill="#ffd27a"/>`;
  },
  tint(svg, t) {
    const l = L();
    svg.querySelectorAll('#bld .dome').forEach(g => g.setAttribute('fill', l.mix('#4f9a7e', '#2a3448', t)));
    svg.querySelectorAll('#bld .tr').forEach(g => g.setAttribute('stroke', l.mix('#5f8f4a', '#28343a', t)));
    svg.querySelectorAll('#bld .win').forEach(r => r.setAttribute('fill', l.mix('#e8dcc0', '#4d4a63', t)));
  },
  flyer:{svg:() => `<path d="M-6 0 Q-3 -3 0 0 Q3 -3 6 0" stroke="#7a7068" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M6 -5 Q8.5 -7.5 11 -5 Q13.5 -7.5 16 -5" stroke="#7a7068" stroke-width="1.2" fill="none" stroke-linecap="round"/>`,
    every:[12, 22], ms:[8000, 11000], y:[32, 56], rise:6, scale:[0.8, 1.1], flap:4, both:true}
};

/* a porter with a bundle of books or paper on their back */
A.vehicles.porter = {ms:[7500, 10000], y:138, bob:(x) => Math.abs(Math.sin(x * 0.5)) * -1.2, svg:() => {
  const coat = pick(['#7a3e48', '#3d6b4f', '#5b5f97', '#a5573a', '#efe6d6']), skin = pick(['#c58d63', '#9a6644', '#e0b48f', '#6e4630']);
  return `<path d="M-6 0 Q-6 -16 0 -16 Q6 -16 6 0Z" fill="${coat}"/><circle cx="1" cy="-19.5" r="4" fill="${skin}"/><path d="M-3 -21 Q1 -26 5 -21Z" fill="#efe6d6"/>
  <rect x="-15" y="-26" width="11" height="15" rx="2" fill="${pick(['#c9a15a', '#e8dcc0', '#9b6842'])}"/><path d="M-15 -21 h11 M-15 -16 h11" stroke="#7a5a3c" stroke-width=".7"/><path d="M-5 -24 L2 -14" stroke="#6b4428" stroke-width=".9"/>`; }};

/* ---------- the memory: the paper sellers of Baghdad, around 830 ---------- */
A.memories[8] = (lit, cls) => {
  const p = i => L().part(cls, i, lit), crowd = L().crowdRow;
  const arc = (x, f) => `<path d="M${x} 70 V52 Q${x} 44 ${x + 8} 42 Q${x + 16} 44 ${x + 16} 52 V70Z" fill="${f}"/>`;
  return `<rect width="120" height="100" fill="#f1d9b0"/><path d="M78 26 Q78 8 96 4 Q114 8 114 26Z" fill="#4f9a7e"/><rect x="0" y="72" width="120" height="28" fill="#dcc49e"/>
   <g class="${p(1)}"><rect x="0" y="30" width="120" height="42" fill="#cfa77a"/><rect x="-2" y="27" width="124" height="4" fill="#8a6a4a"/>
    ${[2, 22, 42, 62, 82, 102].map(x => arc(x, '#5a4030')).join('')}
    ${[4, 24, 44, 64, 84, 104].map((x, i) => `<rect x="${x + 2}" y="60" width="9" height="6" fill="${['#f3ead8', '#e8dcc0', '#fffaf0'][i % 3]}" stroke="#c9b08a" stroke-width=".4"/><rect x="${x + 3}" y="56" width="7" height="4" fill="${['#7a3e48', '#2f5d62', '#c9a15a'][i % 3]}"/>`).join('')}
    <path d="M0 34 Q30 38 60 34 Q90 38 120 34" stroke="#7a6450" stroke-width=".5" fill="none"/>${[8, 24, 40, 76, 92, 108].map(x => `<rect x="${x}" y="35" width="6" height="8" fill="#fffaf0" stroke="#c9b08a" stroke-width=".4"/>`).join('')}</g>
   <g class="${p(2)}">${crowd([[46,84,5],[58,82,5.5],[72,85,5]], '#5a4a6a', '#fff3c4', '')}<g fill="#efe6d6"><path d="M42 79.5 Q46 75 50 79.5Z"/><path d="M53 77.5 Q58 72.5 63 77.5Z"/><path d="M67 80.5 Q72 75.5 77 80.5Z"/></g>
    <rect x="62" y="86" width="9" height="6" fill="#7a3e48" transform="rotate(-8 66 89)"/><rect x="40" y="88" width="9" height="6" fill="#2f5d62" transform="rotate(6 44 91)"/></g>
   <g class="${p(3)}"><path d="M2 84 H38 L34 78 H6Z" fill="#2f5d62"/><rect x="6" y="88" width="28" height="11" fill="#9b6842"/><rect x="6" y="88" width="28" height="2.4" fill="#c98f5c"/>
    <circle cx="20" cy="83" r="4.5" fill="#4a3a63"/><path d="M12 94 Q12 87 20 87 Q28 87 28 94Z" fill="#4a3a63"/><path d="M16 81 Q20 77.5 24 81" stroke="#ffd27a" stroke-width="1" fill="none"/>
    <g fill="#fffaf0" stroke="#c9b08a" stroke-width=".4"><rect x="26" y="83" width="8" height="2"/><rect x="26.5" y="85" width="8" height="2"/><rect x="26" y="87" width="8" height="2"/></g>
    <path d="M82 84 H118 L114 78 H86Z" fill="#7a3e48"/><rect x="86" y="88" width="28" height="11" fill="#9b6842"/><rect x="86" y="88" width="28" height="2.4" fill="#c98f5c"/>
    <circle cx="100" cy="83" r="4.5" fill="#3d3550"/><path d="M92 94 Q92 87 100 87 Q108 87 108 94Z" fill="#3d3550"/><path d="M95 81.5 C94 75 106 75 105 81.5 C102 80 98 80 95 81.5Z" fill="#3d6b4f"/>
    <path d="M95 82.6 Q100 79.6 105 82.6" stroke="#9cc4ee" stroke-width="1" fill="none"/><rect x="85" y="84" width="7" height="6" rx="1.5" fill="#c99a6e"/><path d="M86.5 86 l1.5 .8 l-1.5 .8 M89 86 l1.5 .8 l-1.5 .8" stroke="#8a5a3a" stroke-width=".6" fill="none"/></g>`;
};
})();
