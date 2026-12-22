/* What people wear (D-70). Everyone keeps the same round body; their clothes say when and where they're from.
   `MC.Wear.pick(who)` chooses an outfit: regulars from the list below, travelers and neighbors from the year they
   come from. `MC.Wear.draw(kind, look)` draws it over the coat colour. Only the top of the body shows above the
   counter (y -66 to -22), so that's where the detail is. The stage clips it to the body's outline. */
(function () {
const MC = window.MC = window.MC || {};
const ART = () => MC.Art.lib;
const sh = (c, k) => ART().shade(c, k);
const line = (d, c, w = 1.6, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const dots = (pts, r, c) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
const col = ys => ys.map(y => [0, y]);
const CREAM = '#f7efe2', GOLD = '#e8b84a', INK = '#3a2e3a';
/* A second colour that goes with the coat, always the same for the same person. */
const PAIR = ['#e7a33e', '#c8553d', '#3f9482', '#4d7fa3', '#9b6bb5', '#e3cfa9'];
const second = L => L.trim || PAIR[(parseInt(L.coat.slice(1), 16) + parseInt(L.hair.slice(1), 16)) % PAIR.length];
const lapels = (c, inner) => `<path d="M-13 -67 L-2 -40 L-19 -56 L-14 -61Z M13 -67 L2 -40 L19 -56 L14 -61Z" fill="${sh(c, -.2)}"/><path d="M-11 -68 L0 -42 L11 -68Z" fill="${inner}"/>`;

const W = {
  /* ---------- 1945 to today, and after ---------- */
  blazer: L => `${lapels(L.coat, CREAM)}${line('M0 -42 V0', sh(L.coat, -.18), 1.2)}${dots([[3.4, -34], [3.4, -25]], 1.7, sh(L.coat, -.34))}<path d="M-22 -44 h9 v3 h-9z" fill="${sh(L.coat, -.2)}"/><path d="M-20.6 -44 l2 -4.6 l2.4 2.4 l2.2 -3 l.6 5.2z" fill="${second(L)}"/>`,
  sweater: L => { const s = second(L); return `<path d="M-40 -42 H40 V-36 H-40Z" fill="${CREAM}"/><path d="M-40 -34.4 H40 V-31 H-40Z" fill="${s}"/><path d="M-13 -67 Q0 -53 13 -67 L15 -63 Q0 -47 -15 -63Z" fill="${sh(L.coat, -.18)}"/>${line('M-10 -61 l1 -3 M-5 -57 l.6 -3.4 M0 -55.6 v-3.4 M5 -57 l-.6 -3.4 M10 -61 l-1 -3', sh(L.coat, .12), 1)}`; },
  cardigan: L => `<path d="M-11 -68 L0 -36 L11 -68Z" fill="${CREAM}"/>${line('M-13 -67 L0 -35 V0 M13 -67 L0 -35', sh(L.coat, -.2), 3.4)}${dots(col([-30, -23]), 1.8, second(L))}<path d="M12 -38 h11 v9 h-11z" fill="${sh(L.coat, -.12)}"/>${line('M12 -38 h11', sh(L.coat, -.28), 1.6)}${line('M-8 -63 L0 -54 L8 -63', sh(CREAM, -.1), 1.4)}`,
  track: L => `<path d="M-12 -68 L-10 -59 Q0 -53 10 -59 L12 -68Z" fill="${sh(L.coat, -.2)}"/>${line('M0 -56 V0', CREAM, 1.8)}<path d="M-2 -51 h4 v5 h-4z" fill="${CREAM}"/>${line('M-16 -64 Q-27 -50 -30 -22 M-12 -62 Q-22 -48 -25 -20', CREAM, 1.9)}${line('M16 -64 Q27 -50 30 -22 M12 -62 Q22 -48 25 -20', CREAM, 1.9)}`,
  overalls: L => `<path d="M-40 -70 H40 V0 H-40Z" fill="${CREAM}"/>${line('M-40 -56 H40 M-40 -48 H40 M-40 -40 H40 M-40 -32 H40', '#d8b59a', 1.6)}<path d="M-14 -44 H14 V-26 H40 V0 H-40 V-26 H-14Z" fill="${L.coat}"/>${line('M-12 -42 L-15 -68 M12 -42 L15 -68', L.coat, 5)}${dots([[-11, -41], [11, -41]], 2.2, GOLD)}<path d="M-7 -37 h14 v9 h-14z" fill="${sh(L.coat, -.16)}"/>${line('M-3 -37 v-5 M1 -37 v-4', '#e7a33e', 1.6)}<path d="M-8 -67 L0 -58 L8 -67 L11 -63 L3 -55 H-3 L-11 -63Z" fill="${sh(CREAM, -.08)}"/>`,
  future: L => `<path d="M-13 -68 L-11 -58 Q0 -52 11 -58 L13 -68Z" fill="${sh(L.coat, .3)}"/><path d="M11 -60 L40 -50 V0 H-4Z" fill="${sh(L.coat, -.16)}"/>${line('M10 -58 L-4 0', '#8fe3dc', 2)}${line('M-24 -48 h9', '#8fe3dc', 1.8)}${dots([[-24, -42]], 1.6, '#ffd27a')}`,
  /* ---------- 1900 to 1944 ---------- */
  suit: L => { const s = second(L); return `<path d="M-15 -68 L0 -24 L15 -68Z" fill="${sh(L.coat, -.34)}"/><path d="M-10 -68 L0 -44 L10 -68Z" fill="${CREAM}"/><path d="M-2.6 -60 H2.6 L3.6 -46 L0 -40 L-3.6 -46Z" fill="${s}"/><path d="M-3.4 -63 h6.8 l-1.4 4 h-4z" fill="${sh(s, -.2)}"/>${line('M-9 -66 L-2.6 -59 M9 -66 L2.6 -59', CREAM, 2.8)}<path d="M-15 -68 L-1 -26 L-22 -52 L-16 -57Z M15 -68 L1 -26 L22 -52 L16 -57Z" fill="${sh(L.coat, -.16)}"/>${line('M3 -32 Q8 -26 13 -31', GOLD, 1.1)}<path d="M-24 -45 h9 v2.6 h-9z" fill="${sh(L.coat, -.24)}"/><path d="M-22.6 -45 l2.4 -4 l2.2 1.4 l1.4 2.6z" fill="${CREAM}"/>`; },
  beads: L => `<path d="M-13 -68 L0 -44 L13 -68Z" fill="${sh(L.coat, .34)}"/>${line('M-14 -67 L0 -42 L14 -67', GOLD, 1.8)}<g fill="none" stroke="${CREAM}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray=".1 4"><path d="M-12 -66 Q-13 -42 0 -32 Q13 -42 12 -66"/><path d="M-9 -66 Q-9 -50 0 -44 Q9 -50 9 -66"/></g><path d="M-40 -26 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 l5 -4 l5 4 V-22 H-40Z" fill="${GOLD}" opacity=".85"/>`,
  sash: L => `${lapels(L.coat, '#fffaf0')}${dots(col([-34, -26]), 1.7, sh(L.coat, -.3))}<path d="M-26 -62 L-16 -67 L31 -18 L24 -10Z" fill="#6d4c7d"/><path d="M-23.4 -63.4 L-19 -65.4 L28.8 -15.6 L26 -12.4Z" fill="#fffaf0"/>${line('M-21.4 -64 L27.6 -14', GOLD, 1.3)}`,
  uniform: L => { const d = sh(L.coat, -.2); return `<path d="M-12 -68 L-11 -58 Q0 -53 11 -58 L12 -68Z" fill="${d}"/>${line('M0 -55 V0', d, 1.3)}${dots(col([-49, -41, -33, -25]), 1.7, GOLD)}<path d="M-23 -47 h13 v11 h-13z M10 -47 h13 v11 h-13z" fill="${sh(L.coat, -.1)}"/>${line('M-23 -44 l6.5 3 l6.5 -3 M10 -44 l6.5 3 l6.5 -3', d, 1.4)}${line('M-26 -58 l9 -5 M26 -58 l-9 -5', d, 3.4)}`; },
  jersey: L => { const s = second(L); return `<path d="M-13 -68 Q0 -48 13 -68 L16 -65 Q0 -43 -16 -65Z" fill="${CREAM}"/><path d="M-40 -46 H40 V-37 H-40Z" fill="${CREAM}"/><path d="M-40 -43.6 H40 V-39.4 H-40Z" fill="${s}"/><circle cx="0" cy="-41.5" r="8.4" fill="${CREAM}"/><path d="M-3 -44.6 L.6 -46.4 V-36.6" fill="none" stroke="${s}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`; },
  /* ---------- 1815 to 1899 ---------- */
  frock: L => { const s = second(L), d = sh(L.coat, -.24); return `<path d="M-14 -68 L0 -30 L14 -68Z" fill="${s}"/><path d="M-10 -68 L-8 -57 L0 -50 L8 -57 L10 -68Z" fill="${CREAM}"/><path d="M-8 -60 L0 -55 L8 -60 L5 -50 L0 -53 L-5 -50Z" fill="${d}"/><path d="M-16 -67 L-1 -30 L-23 -47 L-15 -56Z M16 -67 L1 -30 L23 -47 L15 -56Z" fill="${d}"/>${dots([[-7, -27], [7, -27], [0, -38], [0, -44]], 1.6, GOLD)}`; },
  bustle: L => { const d = sh(L.coat, -.18), l = sh(L.coat, .22); return `<path d="M-11 -68 L-10 -57 Q0 -52 10 -57 L11 -68Z" fill="${CREAM}"/>${line('M-10 -57.6 q2 3 4 .8 q2 2.6 4 1.4 q2 2.4 4 0 q2 1.2 4 -1.4 q2 2 4 -.8', sh(CREAM, -.12), 1.2)}<path d="M-17 -62 Q-8 -40 -7 0 H7 Q8 -40 17 -62 Q0 -46 -17 -62Z" fill="${l}"/>${line('M-7 0 Q-8 -40 -17 -62 M7 0 Q8 -40 17 -62', d, 1.6)}${dots(col([-46, -39.6, -33.2, -26.8]), 1.5, d)}${line('M-26 -56 q3 3 6 1 M26 -56 q-3 3 -6 1', d, 1.6)}`; },
  bandh: L => { const d = sh(L.coat, -.22); return `<path d="M-12 -68 L-11 -58 Q0 -53 11 -58 L12 -68Z" fill="${d}"/>${line('M0 -56 V-20', d, 1.4)}${dots(col([-50, -43, -36, -29]), 1.6, GOLD)}<path d="M-32 -66 Q-14 -62 -15 -30 L-17 0 H-40 V-50Z" fill="${CREAM}"/>${line('M-15 -48 Q-14.4 -38 -15.4 -20 M-18.6 -50 Q-18 -38 -19 -20', '#c8553d', 1.4)}${line('M-24 -54 Q-23 -40 -25 -20', sh(CREAM, -.12), 1.2)}`; },
  /* ---------- 1750 to 1814 ---------- */
  georgian: L => { const s = second(L), d = sh(L.coat, -.2); return `<path d="M-15 -68 L-8 0 H8 L15 -68Z" fill="${sh(s, .35)}"/><path d="M-10 -68 L-9 -58 Q0 -53 9 -58 L10 -68Z" fill="${CREAM}"/><path d="M-5 -58 Q-8 -50 -5 -46 Q-8 -40 -3 -36 Q0 -34 3 -36 Q8 -40 5 -46 Q8 -50 5 -58Z" fill="${CREAM}"/>${line('M-5 -52 q5 3 10 0 M-4.6 -45 q4.6 3 9.2 0 M-3 -39 q3 2 6 0', sh(CREAM, -.14), 1.1)}${line('M-15 -67 Q-10 -34 -9 0 M15 -67 Q10 -34 9 0', GOLD, 1.6)}${dots([[-15, -46], [-13.4, -37], [-12.4, -28], [15, -46], [13.4, -37], [12.4, -28]], 1.7, GOLD)}${line('M-20 -62 Q-16 -40 -14 -20 M20 -62 Q16 -40 14 -20', d, 1.4)}`; },
  fichu: L => { const d = sh(L.coat, -.22); return `${line('M-7 -36 L7 -30 M7 -36 L-7 -30 M-6 -28 L6 -22 M6 -28 L-6 -22', CREAM, 1.6)}<path d="M-26 -60 Q-12 -70 0 -58 Q12 -70 26 -60 L4 -34 Q0 -31 -4 -34Z" fill="${CREAM}"/>${line('M-22 -58 L1 -36 M22 -58 L-1 -36 M-15 -61 L0 -46 L15 -61', sh(CREAM, -.12), 1.2)}<circle cy="-35" r="2.6" fill="${second(L)}"/>${line('M-10 -30 Q-10 -14 -8 0 M10 -30 Q10 -14 8 0', d, 1.4)}`; },
  serape: L => { const s = second(L); return `<path d="M-40 -70 H40 V-20 L0 -14 L-40 -20Z" fill="${L.coat}"/><path d="M-34 -58 L0 -40 L34 -58 V-51 L0 -33 L-34 -51Z" fill="${CREAM}"/><path d="M-34 -48.6 L0 -30.6 L34 -48.6 V-44.6 L0 -26.6 L-34 -44.6Z" fill="${s}"/><path d="M-11 -68 L0 -50 L11 -68Z" fill="${CREAM}"/>${line('M-12 -67 L0 -48 L12 -67', s, 2)}`; },
  /* ---------- 1600 to 1749 ---------- */
  falling: L => { const d = sh(L.coat, -.2); return `${line('M0 -50 V0', d, 1.4)}${dots(col([-40, -34, -28, -22]), 1.5, GOLD)}<path d="M-30 -52 Q-26 -64 -10 -66 L0 -56 L10 -66 Q26 -64 30 -52 Q22 -46 14 -48 L1 -52 H-1 L-14 -48 Q-22 -46 -30 -52Z" fill="${CREAM}"/>${line('M-29 -52 q2.4 3 4.8 .6 q2.4 3 4.8 .8 q2.4 2.4 4.8 .2 M29 -52 q-2.4 3 -4.8 .6 q-2.4 3 -4.8 .8 q-2.4 2.4 -4.8 .2', sh(CREAM, -.16), 1.3)}${line('M0 -56 V-49 M-1.6 -49 l-1.6 6 M1.6 -49 l1.6 6', sh(CREAM, -.2), 1.2)}`; },
  soldier: L => `<path d="M-30 -52 Q-26 -64 -10 -66 L0 -56 L10 -66 Q26 -64 30 -52 Q22 -47 14 -49 L0 -53 L-14 -49 Q-22 -47 -30 -52Z" fill="${CREAM}"/>${line('M0 -52 V0', sh(L.coat, -.24), 1.4)}${dots(col([-46, -40, -34]), 1.5, '#d8d2c6')}<path d="M-24 -60 L-15 -64 L32 -20 L27 -10Z" fill="#8a5a3c"/>${line('M-21 -61.6 L29 -13', '#6b4428', 1.1)}<rect x="1" y="-43" width="9" height="8" rx="1.4" fill="none" stroke="${GOLD}" stroke-width="1.8" transform="rotate(44 5 -39)"/>`,
  shirtsash: L => `<path d="M-10 -68 L0 -46 L10 -68Z" fill="${L.skin}"/>${line('M-11 -67 L0 -45 L11 -67', sh(L.coat, -.14), 2)}${line('M-3 -54 h6 M-2 -49 h4', sh(L.coat, -.28), 1.2)}<path d="M-40 -32 Q0 -25 40 -32 V-20 Q0 -14 -40 -20Z" fill="${L.scarf || '#c0504a'}"/>${line('M-28 -27 Q0 -20.6 28 -27', sh(L.scarf || '#c0504a', -.2), 1.3)}`,
  /* ---------- 1450 to 1599 ---------- */
  doublet: L => { const d = sh(L.coat, -.18), s = second(L); return `<path d="M-13 -68 L-12 -59 Q0 -53 12 -59 L13 -68Z" fill="${CREAM}"/>${line('M-12 -59.4 q2 2.6 4 .6 q2 2.6 4 1.2 q2 2.2 4 .4 q2 1.8 4 -.4 q2 1.4 4 -1.2 q2 2 4 -.6', sh(CREAM, -.16), 1.1)}${line('M-9 -52 L-12 0 M9 -52 L12 0 M0 -53 V0', d, 1.5)}${dots(col([-46, -39, -32, -25]), 1.6, GOLD)}<path d="M-34 -50 Q-30 -62 -19 -63 L-22 -46 Q-28 -44 -34 -50Z M34 -50 Q30 -62 19 -63 L22 -46 Q28 -44 34 -50Z" fill="${d}"/>${line('M-29 -56 L-27 -47 M-24 -60 L-24.4 -46 M29 -56 L27 -47 M24 -60 L24.4 -46', s, 2)}`; },
  gamurra: L => { const s = second(L); return `<path d="M-17 -68 V-52 H17 V-68Z" fill="${CREAM}"/>${line('M-9 -66 V-53 M-3 -64 V-53 M3 -64 V-53 M9 -66 V-53', sh(CREAM, -.12), 1)}${line('M-18 -66 V-51 H18 V-66', GOLD, 2.4)}${line('M-6 -48 L6 -42 M6 -48 L-6 -42 M-6 -40 L6 -34 M6 -40 L-6 -34 M-6 -32 L6 -26 M6 -32 L-6 -26', s, 1.5)}${line('M-7 -50 V0 M7 -50 V0', sh(L.coat, -.2), 1.5)}`; },
  /* ---------- 1000 to 1449, and the long robes of the Silk Road ---------- */
  kaftan: L => { const s = second(L), d = sh(L.coat, -.2); return `<path d="M-11 -68 L-2 -50 L9 -68Z" fill="${CREAM}"/><path d="M-15 -68 L-9 -68 L10 -34 H40 V-27 H-40 V-34 H4Z" fill="${s}"/>${line('M12 -67 L-3 -46', s, 5)}<path d="M-40 -33 Q0 -27 40 -33 V-24 Q0 -18 -40 -24Z" fill="${sh(s, -.24)}"/>${dots([[4, -26]], 2.6, GOLD)}${line('M-18 -58 L-15 -36 M20 -58 L17 -36', d, 1.3)}`; },
  mantle: L => { const s = second(L); return `<path d="M-13 -68 Q0 -54 13 -68 L16 -64 Q0 -47 -16 -64Z" fill="${GOLD}"/>${line('M-11 -62.6 l2 -1.4 M-5 -58.4 l1.4 -2 M0 -57 v-2.4 M5 -58.4 l-1.4 -2 M11 -62.6 l-2 -1.4', '#a0333b', 1.3)}<path d="M-36 -40 Q-26 -64 -14 -66 Q-18 -30 -22 0 H-40Z M36 -40 Q26 -64 14 -66 Q18 -30 22 0 H40Z" fill="${sh(L.coat, -.2)}"/>${line('M-14 -66 Q-18 -30 -22 0 M14 -66 Q18 -30 22 0', s, 2)}${line('M-13 -56 Q0 -49 13 -56', GOLD, 1.6)}${dots([[-13.6, -56], [13.6, -56]], 2.6, GOLD)}<path d="M-20 -28 H20 V-23 H-20Z" fill="#7a4e2e"/>${dots([[0, -25.5]], 2.6, GOLD)}`; },
  /* ---------- 500 to 999 ---------- */
  tiraz: L => { const s = second(L); return `<path d="M-13 -68 Q0 -53 13 -68 L16 -64 Q0 -46 -16 -64Z" fill="${GOLD}"/><path d="M-4 -53 H4 V-33 L0 -28 L-4 -33Z" fill="${GOLD}"/>${line('M0 -52 V-32 M-2 -47 h4 M-2 -42 h4 M-2 -37 h4', sh(GOLD, -.35), 1)}<path d="M-40 -46 L-23 -50 L-22 -43 L-40 -39Z M40 -46 L23 -50 L22 -43 L40 -39Z" fill="${s}"/>${line('M-38 -43 l3 -2 l3 1 l3 -2 l3 1 l2 -1.4 M38 -43 l-3 -2 l-3 1 l-3 -2 l-3 1 l-2 -1.4', CREAM, 1.2)}`; },
  /* ---------- 500 BCE to 499 CE ---------- */
  chiton: L => { const d = sh(L.coat, -.14); return `<path d="M-15 -68 Q0 -48 15 -68Z" fill="${L.skin}"/>${line('M-16 -66 Q0 -45 16 -66', sh(L.coat, -.06), 3)}${line('M-20 -60 Q-17 -44 -18 -28 M-11 -54 Q-9 -42 -10 -28 M-3 -50 Q-2 -40 -3 -28 M5 -50 Q4 -40 5 -28 M12 -54 Q10 -42 11 -28 M20 -60 Q17 -44 18 -28', d, 1.5)}${dots([[-17, -63], [17, -63]], 2.8, GOLD)}<path d="M-40 -30 Q0 -24 40 -30 V-25 Q0 -19 -40 -25Z" fill="${second(L)}"/>`; },
  toga: L => { const d = sh(L.coat, -.15), s = L.trim || '#8a2f4a'; return `<path d="M-13 -68 Q0 -52 13 -68Z" fill="${L.skin}"/><path d="M12 -70 L40 -60 V0 H-40 V-22 Q-10 -24 4 -44 Q12 -56 12 -70Z" fill="${sh(L.coat, .22)}"/>${line('M12 -68 Q12 -54 3 -43 Q-10 -25 -36 -21', s, 3)}${line('M20 -66 Q20 -48 8 -34 Q-2 -22 -16 -14 M28 -62 Q27 -42 15 -26 M34 -54 Q32 -36 23 -20', d, 1.6)}`; },
  /* ---------- before 500 BCE ---------- */
  fringe: L => { const s = second(L), fr = (y0, y1, n) => { let o = ''; for (let i = 0; i <= n; i++) { const u = i / n, x = -34 + 68 * u, y = y0 + (y1 - y0) * u; o += `M${x.toFixed(1)} ${y.toFixed(1)} l-.6 5.6 `; } return o; }; return `<path d="M-15 -68 Q0 -50 15 -68Z" fill="${L.skin}"/><path d="M-40 -34 L18 -68 L40 -58 V-50 L-40 -26Z" fill="${sh(L.coat, .2)}"/>${line('M-38 -31 L24 -66', s, 2.4)}${line(fr(-28, -58, 15), CREAM, 1.7)}${line('M-36 -20 H36', s, 2)}<g fill="none" stroke-width="3.4" stroke-linecap="round" stroke-dasharray=".1 4.6"><path d="M-14 -65 Q0 -47 14 -65" stroke="#2f5fa8"/><path d="M-11 -66 Q0 -53 11 -66" stroke="#c8553d"/></g>`; },
  /* ---------- family lines that dress their own way ---------- */
  wrapper: L => { const s = L.scarf || GOLD; return `<path d="M-40 -70 H8 Q-10 -56 -34 -40 L-40 -36Z" fill="${L.skin}"/><path d="M8 -70 Q-10 -56 -40 -36 V-28 Q-6 -46 16 -68Z" fill="${s}"/>${line('M9 -65.6 Q-10 -50 -38 -33.4', sh(s, -.35), 1.4, ' stroke-dasharray="2.4 2.6"')}${line('M-28 -20 l6 -7 l6 7 l6 -7 l6 7 l6 -7 l6 7 l6 -7 l6 7 l6 -7 l6 7', s, 1.7)}<g fill="none" stroke="#d9532f" stroke-width="3.6" stroke-linecap="round" stroke-dasharray=".1 4.8"><path d="M-14 -64 Q-1 -48 14 -64"/><path d="M-11 -66 Q0 -54 11 -66"/></g>`; },
  sari: L => { const s = L.trim || (L.coat === '#c8553d' ? '#3f9482' : '#c8553d'); return `<path d="M-40 -70 H40 V0 H-40Z" fill="${sh(L.coat, -.3)}"/><path d="M-13 -68 Q0 -50 13 -68Z" fill="${L.skin}"/><path d="M14 -70 L40 -62 V0 H-40 V-14 Q-14 -28 0 -46 Q10 -58 14 -70Z" fill="${L.coat}"/>${line('M13 -68 Q9 -56 -1 -45 Q-14 -27 -38 -14', GOLD, 4)}${line('M13 -68 Q9 -56 -1 -45 Q-14 -27 -38 -14', s, 1.5)}${line('M21 -66 Q18 -48 6 -34 M29 -62 Q26 -42 14 -24', sh(L.coat, -.16), 1.4)}${line('M-10 -64 Q0 -53 10 -64', GOLD, 1.7)}${dots([[0, -57]], 2.2, s)}`; },
  dhoti: L => `<path d="M-40 -70 H40 V0 H-40Z" fill="${L.skin}"/><path d="M-32 -68 L-17 -66 Q-8 -40 6 0 H-40 V-50Z" fill="${L.coat}"/>${line('M-17 -66 Q-8 -40 6 0', GOLD, 3)}${line('M-24 -64 Q-16 -40 -6 -14 M-30 -58 Q-24 -36 -16 -14', sh(L.coat, -.14), 1.4)}<path d="M-40 -25 Q0 -19 40 -25 V0 H-40Z" fill="${sh(L.coat, -.06)}"/>${line('M-38 -23.6 Q0 -17.6 38 -23.6', GOLD, 1.8)}${line('M-10 -64 Q0 -52 11 -64', GOLD, 1.9)}`,
  boubou: L => { const g = L.trim || '#f2d7a7'; return `<path d="M-14 -68 Q0 -51 14 -68 L18 -63 Q12 -42 0 -34 Q-12 -42 -18 -63Z" fill="${sh(L.coat, -.18)}"/>${line('M-15 -66 Q0 -48 15 -66', g, 2)}${line('M-17 -62 Q-11 -43 0 -35.6 Q11 -43 17 -62', g, 1.6)}${line('M0 -50 v6 M-5 -50 q-4 4 0 7 q3 -1 2 -4 M5 -50 q4 4 0 7 q-3 -1 -2 -4', g, 1.4)}${line('M-26 -56 Q-22 -34 -26 0 M26 -56 Q22 -34 26 0', sh(L.coat, .16), 2)}`; },
  tilma: L => { const s = second(L); return `<path d="M-40 -70 H40 V0 H-40Z" fill="${L.skin}"/><path d="M-26 -64 L-14 -66 Q8 -44 40 -34 V0 H-40 V-50Z" fill="${L.coat}"/>${line('M-14 -65 Q8 -43 40 -33', CREAM, 4)}${line('M-10 -61 l3 -.6 l1 4 l4 -.6 l1.4 4 l4 -.6 l2 3.8 l4.4 -.8 l2 3.4 l5 -.8 l2 3 l5 -.6', s, 1.5)}<circle cx="-19" cy="-64" r="4" fill="${sh(L.coat, -.2)}"/>${line('M-19 -60 l-3 9 M-17 -60 l2 8', sh(L.coat, -.1), 2.6)}<path d="M2 -68 q8 4 11 0" fill="none" stroke="#3f9482" stroke-width="3" stroke-linecap="round" stroke-dasharray=".1 4.2"/>`; },
  unku: L => { let q = ''; const C2 = ['#f7efe2', '#e8b84a', '#2f6f8f', '#5a2f3a']; for (let i = 0; i < 11; i++) for (let j = 0; j < 2; j++) q += `<rect x="${-36 + i * 6.6}" y="${-37 + j * 6.6}" width="6.6" height="6.6" fill="${C2[(i * 3 + j * 2) % 4]}"/><rect x="${-34.2 + i * 6.6}" y="${-35.2 + j * 6.6}" width="3" height="3" fill="${C2[(i + j + 1) % 4]}"/>`; return `${q}<path d="M-9 -68 L0 -48 L9 -68Z" fill="${L.skin}"/>${line('M-10 -67 L0 -46 L10 -67', GOLD, 2.4)}`; },
  jade: L => `<path d="M-40 -70 H40 V0 H-40Z" fill="${L.skin}"/><path d="M-40 -31 H40 V0 H-40Z" fill="${L.coat}"/>${line('M-38 -30 H38', GOLD, 2.4)}<path d="M-27 -62 Q0 -28 27 -62 L15 -67 Q0 -50 -15 -67Z" fill="#3f9482"/><g fill="none" stroke-linecap="round"><path d="M-20 -63 Q0 -39 20 -63" stroke="#8fd3b0" stroke-width="3" stroke-dasharray=".1 4.6"/><path d="M-26 -60 Q0 -29 26 -60" stroke="${GOLD}" stroke-width="3" stroke-dasharray=".1 5.2"/></g>`,
  usekh: L => `<path d="M-29 -58 Q0 -26 29 -58 L16 -67 Q0 -50 -16 -67Z" fill="${GOLD}"/><g fill="none" stroke-width="2.6"><path d="M-24.4 -60 Q0 -32 24.4 -60" stroke="#c8553d"/><path d="M-20 -63 Q0 -39 20 -63" stroke="#2f5fa8"/><path d="M-16.6 -65.4 Q0 -46 16.6 -65.4" stroke="#3f9482"/></g>${line('M-22 -36 Q-20 -18 -21 0 M-10 -33 Q-9 -16 -10 0 M10 -33 Q9 -16 10 0 M22 -36 Q20 -18 21 0', sh(L.coat, -.12), 1.4)}`,
  merchant: L => `<path d="M-15 -68 L0 -28 L15 -68Z" fill="#7a3e48"/><path d="M-10 -68 L0 -48 L10 -68Z" fill="${CREAM}"/><path d="M-7 -58 L0 -54 L7 -58 L6 -49 L0 -52 L-6 -49Z" fill="${GOLD}"/><path d="M-17 -67 L-1 -28 L-25 -48 L-16 -56Z M17 -67 L1 -28 L25 -48 L16 -56Z" fill="${sh(L.coat, -.22)}"/>${line('M-16.6 -66 L-1 -28 M16.6 -66 L1 -28', GOLD, 1.3)}${dots(col([-40, -33]), 1.6, GOLD)}`
};

/* Regulars, chapter by chapter. */
const REG = {
  1: {inv: 'overalls', ath: 'track', sol: 'cardigan', pol: 'blazer'},
  2: {inv: 'sari', ath: 'jersey', sol: 'uniform', pol: 'sash', art: 'beads'},
  3: {pol: 'bustle', sol: 'wrapper', inv: 'bandh', ath: 'jersey', art: 'bustle', exp: 'bustle'},
  4: {pol: 'fichu', sol: 'wrapper', inv: 'bandh', ath: 'serape', art: 'fichu', exp: 'georgian'},
  5: {sch: 'falling', pol: 'soldier', sol: 'wrapper', inv: 'sari', ath: 'shirtsash', art: 'boubou', exp: 'falling'},
  6: {sch: 'doublet', pol: 'doublet', sol: 'wrapper', inv: 'dhoti', ath: 'tilma', art: 'boubou', exp: 'gamurra'},
  7: {pol: 'mantle', sol: 'wrapper', inv: 'sari', ath: 'unku', art: 'boubou', exp: 'gamurra', sch: 'kaftan'},
  8: {pol: 'mantle', sol: 'wrapper', inv: 'sari', ath: 'jade', art: 'tiraz', exp: 'tiraz', sch: 'kaftan'},
  9: {pol: 'chiton', sol: 'wrapper', inv: 'sari', ath: 'chiton', art: 'toga', exp: 'chiton', sch: 'toga'},
  10: {pol: 'fringe', sol: 'usekh', inv: 'sari', ath: 'fringe', art: 'fringe', exp: 'fringe', sch: 'fringe'}
};
/* Everyone else: from the year they come from. Two or three choices an era, picked by the person's own colours. */
const BY_YEAR = [[2030, ['future']], [1945, ['blazer', 'sweater', 'cardigan', 'track', 'overalls']], [1900, ['suit', 'suit', 'beads']], [1815, ['frock', 'frock', 'bustle']],
  [1750, ['georgian', 'georgian', 'fichu']], [1600, ['falling']], [1450, ['doublet', 'doublet', 'gamurra']], [1000, ['kaftan', 'mantle']], [500, ['tiraz', 'kaftan']], [-500, ['chiton', 'toga']], [-1e9, ['fringe']]];
/* A few travelers whose home has its own dress. */
const PLACES = [[/Kyoto|Canton|Seoul/, y => y > 2030 ? null : 'kaftan'], [/Cairo|Zanzibar/, () => 'tiraz'], [/Lagos/, () => 'boubou'], [/California/, () => 'overalls']];
const softer = L => ['bun', 'bob', 'long', 'pony'].includes(L.hairStyle) || ['bonnet', 'cloche', 'mobcap', 'sunhat', 'coif', 'veil'].includes(L.hat);
const SOFT = {suit: 'beads', beads: 'suit', frock: 'bustle', bustle: 'frock', georgian: 'fichu', fichu: 'georgian', doublet: 'gamurra', gamurra: 'doublet'};
function byYear(y, L) {
  const list = (BY_YEAR.find(([from]) => y >= from) || BY_YEAR[1])[1];
  const k = list[(parseInt(L.coat.slice(1), 16) + parseInt(L.skin.slice(1), 16)) % list.length], s = softer(L);
  if (SOFT[k] && s !== ['beads', 'bustle', 'fichu', 'gamurra'].includes(k)) return SOFT[k];
  return k;
}
/* The year in "a baker from 1920s Paris", "a potter from 300s BCE Athens" or "...just down the street, 1686". */
function yearOf(from) { const m = /(\d+)(?:s)?( BCE)?/.exec(from || ''); return m ? (m[2] ? -m[1] : +m[1]) : null; }
MC.Wear = {
  kinds: Object.keys(W), REG,
  pick({rid, ch, from, look, merchant, year}) {
    if (merchant) return 'merchant';
    if (rid && REG[ch] && REG[ch][rid]) return REG[ch][rid];
    const y = year != null ? year : yearOf(from);
    if (from) for (const [re, f] of PLACES) if (re.test(from)) { const k = f(y); if (k) return k; }
    return byYear(y == null ? 1990 : y, look);
  },
  draw: (kind, L) => (W[kind] || W.blazer)(L)
};
})();
