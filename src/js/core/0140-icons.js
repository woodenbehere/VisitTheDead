/* Prayer icons (candle, lily, dove, headstone, …) drawn as SVG */
/* ---------- icons, drawn like the Rose Garden prayer icons ---------- */
function roseIcon() {
  let o = '',
    n = '';
  for (let k = 0; k < 5; k++)
    o += `<ellipse class="hp-o" cx="0" cy="-11" rx="11" ry="13" transform="rotate(${k * 72})"/>`;
  for (let k = 0; k < 5; k++)
    n += `<ellipse class="hp-i" cx="0" cy="-6" rx="6.5" ry="8.5" transform="rotate(${k * 72 + 36})"/>`;
  return o + n + `<path class="hp-c" d="M0,-3 C4,-3 4,3 0,3 C-5,3 -5,-5 1,-6 C7,-6 8,4 1,7"/>`;
}
const HEART = 'M0,20 C-21,5 -21,-12 -9,-12 C-4,-12 -1,-9 0,-6 C1,-9 4,-12 9,-12 C21,-12 21,5 0,20Z';
const GRAVE_ICON = `<path class="hp-o" d="M-15,21 V-6 C-15,-17 -8,-22 0,-22 C8,-22 15,-17 15,-6 V21Z"/><path class="hp-i" d="M-2.5,-15 h5 v6 h6 v5 h-6 v13 h-5 v-13 h-6 v-5 h6z"/><path class="hp-c" d="M-23,22 H23"/>`;
const ALL_ICON = `<g transform="translate(-9,2) scale(.62)">${GRAVE_ICON}</g><g transform="translate(9,2) scale(.62)">${GRAVE_ICON}</g><g transform="translate(0,-4) scale(.72)">${GRAVE_ICON}</g>`;
const DOVE = `<path class="hp-i" d="M-4,-1 C-9,-11 -6,-20 4,-25 C3,-16 6,-8 3,-1Z"/><path class="hp-o" d="M-23,4 C-15,-2 -7,-3 -1,0 C4,-1 7,-6 10,-11 C13,-14 18,-14 20,-11 L25,-10 L20,-7 C19,0 14,8 4,10 C-4,12 -10,10 -14,9 L-22,15 L-19,7Z"/>`;
const CANDLE = `<rect class="hp-o" x="-7" y="-4" width="14" height="26" rx="2"/><path class="hp-c" d="M0,-4 V-8"/><path class="hp-i" d="M0,-25 C-6,-17 -5,-10 0,-9 C5,-10 6,-17 0,-25Z"/>`;
const DEC_ICON = {
  sc: `<circle class="hp-i" r="23"/><path class="hp-o" d="M-3.5,-17 h7 v10 h10 v7 h-10 v18 h-7 v-18 h-10 v-7 h10z"/>`,
  er: CANDLE,
  rq: CANDLE,
  cl: `<path class="hp-c" d="M0,25 V0"/><path class="hp-i" d="M0,16 C-8,13 -13,7 -15,0 C-7,2 -2,8 0,16Z"/><path class="hp-i" d="M0,11 C8,8 13,2 15,-5 C7,-3 2,3 0,11Z"/><path class="hp-o" d="M0,0 C-6,-6 -6,-17 0,-25 C6,-17 6,-6 0,0Z"/><path class="hp-o" d="M0,0 C-7,-2 -15,-7 -18,-16 C-10,-16 -4,-11 0,0Z"/><path class="hp-o" d="M0,0 C7,-2 15,-7 18,-16 C10,-16 4,-11 0,0Z"/>`,
  dp: `<path class="hp-o" d="M-12,19 C-23,8 -21,-13 -11,-21 C-13,-11 -11,-1 -6,8 H6 C11,-1 13,-11 11,-21 C21,-13 23,8 12,19Z"/><path class="hp-c" d="M-12,-13 H12 M-4,-13 V8 M0,-13 V8 M4,-13 V8"/>`,
  sr: `<path class="hp-o" d="M0,-12 C-6,-17 -16,-18 -23,-15 V15 C-16,12 -6,13 0,18Z"/><path class="hp-o" d="M0,-12 C6,-17 16,-18 23,-15 V15 C16,12 6,13 0,18Z"/><path class="hp-c" d="M-17,-6 C-12,-8 -7,-8 -4,-6 M-17,1 C-12,-1 -7,-1 -4,1 M4,-6 C7,-8 12,-8 17,-6 M4,1 C7,-1 12,-1 17,1"/>`,
  of: `<circle class="hp-i" r="24"/><g transform="scale(.7) translate(0,2)"><path class="hp-o" d="M1,-24 C5,-23 7,-18 8,-11 L10.5,3 C11.2,7 12.5,9.5 15,11.5 L9.5,18.5 L1,12 Z"/><path class="hp-o" d="M-1,-24 C-5,-23 -7,-18 -8,-11 L-10.5,3 C-11.2,7 -12.5,9.5 -15,11.5 L-9.5,18.5 L-1,12 Z"/><path class="hp-i" d="M9.5,18.5 L15,11.5 L21,16 L15.5,23 Z"/><path class="hp-i" d="M-9.5,18.5 L-15,11.5 L-21,16 L-15.5,23 Z"/></g>`,
  sg: `<path class="hp-o" d="M-13,-19 H13 C13,-5 7,1 3,2 V13 C3,16 9,17 11,21 H-11 C-9,17 -3,16 -3,13 V2 C-7,1 -13,-5 -13,-19Z"/><path class="hp-i" d="M0,-24 C-5,-17 -5,-12 0,-11 C5,-12 5,-17 0,-24Z" transform="translate(0,10) scale(.8)"/>`,
  pa: `<path class="hp-o" transform="translate(-7,-3) scale(.62)" d="${HEART}"/><path class="hp-i" transform="translate(7,3) scale(.62)" d="${HEART}"/>`,
  fd: GRAVE_ICON,
  hq: `<path class="hp-o" d="M-20,10 L-23,-13 L-11,-2 L0,-19 L11,-2 L23,-13 L20,10Z"/><path class="hp-i" d="M-20,10 h40 v8 h-40z"/>`,
  rp: DOVE,
  sx: `<circle class="hp-i" r="23"/><path class="hp-o" d="M-3.5,-17 h7 v10 h10 v7 h-10 v18 h-7 v-18 h-10 v-7 h10z"/>`,
  jm: [
    [0, -11],
    [-12, 9],
    [12, 9],
  ]
    .map(
      ([x, y]) =>
        `<path class="hp-o" vector-effect="non-scaling-stroke" transform="translate(${x},${y}) scale(.6)" d="${HEART}"/>`
    )
    .join(''),
};
DEC_ICON.hm = roseIcon();
const decIcon = kind => DEC_ICON[kind];
const STAR_PTS =
  '0.00,-7.50 1.88,-2.59 7.13,-2.32 3.04,0.99 4.41,6.07 0.00,3.20 -4.41,6.07 -3.04,0.99 -7.13,-2.32 -1.88,-2.59';
const starSvg = cls =>
  `<svg class="${cls}" viewBox="-8 -8 16 16" aria-hidden="true"><polygon class="refl-star" points="${STAR_PTS}"/></svg>`;
const icoSvg = (inner, cls) =>
  `<svg class="ico ${cls || ''}" viewBox="-26 -26 52 52" aria-hidden="true">${inner}</svg>`;
