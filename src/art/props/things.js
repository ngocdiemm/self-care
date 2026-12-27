/* Bigger things that stand on the ground. */
const laptop =
  '<path fill="#d9d3ea" d="M-4 0H58L52 -7H2Z"/><path fill="#8b84b0" d="M4 -7L0 -46H54L50 -7Z"/><path fill="#cfe8ff" d="M7 -11L4 -42H50L47 -11Z"/>';

const papers =
  '<path fill="#fff" d="M0 0V-5H44V0ZM4 -6V-11H48V-6ZM-2 -12V-17H42V-12ZM3 -18V-23H46V-18Z"/><path stroke="#d9d0e8" stroke-width="1" d="M0 -5.500H46M0 -11.500H46M0 -17.500H46"/>';

const bin = (label, colour) =>
  `<path fill="${colour}" d="M-30 -56H30L24 0H-24Z"/><path fill="${darker(colour)}" d="M-34 -64H34V-54H-34Z"/>${word(0, -24, label, 13)}`;

const box = (label, colour = '#d9a066') =>
  `<path fill="${colour}" d="M0 0V-48H72V0Z"/><path fill="${darker(colour)}" d="M0 -48L-12 -60H26L36 -48ZM72 -48L84 -60H46L36 -48Z"/>${word(36, -18, label, 14, '#5b3a26')}`;

const bigPhone = (inside, w = 120, h = 206) =>
  `<rect x="0" y="${-h}" width="${w}" height="${h}" rx="18" fill="#2f2a48"/><rect x="8" y="${-h + 14}" width="${w - 16}" height="${h - 30}" rx="6" fill="#fff6fb"/>${inside}`;

const suitcase =
  '<path fill="none" stroke="#5b4a72" stroke-width="4" d="M-10 -58V-78H10V-58"/><rect x="-26" y="-60" width="52" height="56" rx="8" fill="#ff8f7a"/><path stroke="#fff" stroke-width="3" opacity=".6" d="M-12 -56V-8M12 -56V-8"/><circle cx="-15" cy="-2" r="4" fill="#2f2a48"/><circle cx="15" cy="-2" r="4" fill="#2f2a48"/>';

const potOf = (flower, h = 40, colour = '#ff9a76') =>
  `<path fill="none" stroke="#3f9f7c" stroke-width="4" d="M0 -22V${-22 - h}M0 ${-24 - h * 0.4}Q-14 ${-34 - h * 0.4} -16 ${-24 - h * 0.4}M0 ${-28 - h * 0.6}Q14 ${-40 - h * 0.6} 17 ${-28 - h * 0.6}"/>${at(0, -26 - h, `<g fill="${flower}">${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(9 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" cy="${(-9 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" r="7.500"/>`).join('')}</g><circle r="5.500" fill="#ffef9f"/>`)}<path fill="${colour}" d="M-18 -26H18L13 0H-13Z"/>`;

const fence = (n) =>
  many(
    Array.from({ length: n }, (_, i) => i * 24),
    (x) => `<path fill="#fff6ee" d="M${x} 0V-56L${x + 8} -66 ${x + 16} -56V0Z"/>`,
  ) + `<path fill="#ffe3d6" d="M-4 -44H${n * 24 - 4}V-37H-4ZM-4 -18H${n * 24 - 4}V-11H-4Z"/>`;

const littleHouse =
  '<path fill="#ff9a76" d="M-20 2L0 -16 20 2Z"/><path fill="#ffd9a0" d="M-14 2H14V18H-14Z"/><path fill="#a8643f" d="M-4 6H4V18H-4Z"/>';

const ring =
  '<circle cy="6" r="10" fill="none" stroke="#e0b050" stroke-width="4"/><path fill="#8fd6ff" d="M-8 -10L0 -4 8 -10 4 -16H-4Z"/>';

const coin = (x, y) =>
  `<circle cx="${x}" cy="${y}" r="9" fill="#ffd166" stroke="#e0a840" stroke-width="2"/>${word(x, y + 5, '$', 13, '#a8743a')}`;

const moneyJar = (label, colour, n) =>
  `<rect x="-26" y="-64" width="52" height="64" rx="10" fill="#eaf6ff" fill-opacity=".75"/>${many(
    Array.from({ length: n }, (_, i) => i),
    (i) => coin(-14 + (i % 3) * 14, -11 - Math.floor(i / 3) * 15),
  )}<rect x="-28" y="-74" width="56" height="13" rx="4" fill="${colour}"/><rect x="-24" y="-46" width="48" height="19" rx="4" fill="#fff"/>${word(0, -32, label, 13, DARK)}`;

const piggy =
  '<path fill="#ff9fc6" d="M-34 -10H-22V0H-34ZM18 -10H30V0H18Z"/><ellipse cy="-28" rx="44" ry="27" fill="#ffb8d2"/><path fill="#ff9fc6" d="M22 -52L38 -62 38 -42Z"/><rect x="38" y="-36" width="13" height="18" rx="6" fill="#ff8fb8"/><circle cx="26" cy="-34" r="3" fill="#3a2350"/><path stroke="#c9507f" stroke-width="4" stroke-linecap="round" d="M-10 -53H8"/>';

const scribble = (colour = '#5b5480') =>
  `<path class="purr" fill="none" stroke="${colour}" stroke-width="4" stroke-linecap="round" d="M-34 6Q-44 -26 -8 -28 34 -30 34 0 32 26 -4 22 -30 16 -22 -8 -8 -20 10 -12 26 0 8 10 -10 10 -8 -2 4 -8 18 2"/>`;

const brokenHeart = `<path fill="#ff5f7f" d="${HEART_PATH}"/><path fill="none" stroke="#4a2a6a" stroke-width="2" d="M0 -9L-3 -3 3 1 -2 6 0 11"/>`;

const gift = (colour, bow = '#ffd166') =>
  `<rect x="-22" y="-36" width="44" height="36" rx="3" fill="${colour}"/><path fill="${bow}" d="M-4 -36H4V0H-4ZM0 -36Q-20 -54 -18 -40 -14 -34 0 -36 20 -54 18 -40 14 -34 0 -36Z"/>`;

const balloons = `${many(
  [
    [-20, -120, '#ff7fa8'],
    [18, -134, '#8f7ff0'],
    [2, -96, '#ffd166'],
  ],
  ([x, y, colour]) =>
    `<path fill="none" stroke="#fff" stroke-width="1.800" opacity=".8" d="M${x} ${y + 22}Q${x / 3} -50 0 0"/><path fill="${colour}" d="M${x} ${y - 24}Q${x + 21} ${y - 22} ${x + 19} ${y} ${x + 12} ${y + 20} ${x} ${y + 23} ${x - 12} ${y + 20} ${x - 19} ${y} ${x - 21} ${y - 22} ${x} ${y - 24}Z"/><path stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6" d="M${x - 9} ${y - 8}Q${x - 8} ${y - 15} ${x - 2} ${y - 17}"/>`,
)}`;

const baby =
  '<path fill="#fff0b8" d="M-22 -8Q-24 16 0 18 26 16 22 -4 8 -16 -22 -8Z"/><circle cx="-12" cy="-10" r="12" fill="#e9b08a"/><path fill="none" stroke="#3a2350" stroke-width="2" stroke-linecap="round" d="M-18 -9q2 3 4 0M-10 -9q2 3 4 0"/>';

const parasol = `<g transform="rotate(8)"><path stroke="#fff6ee" stroke-width="6" d="M0 0V-250"/><path fill="#ff7fa8" d="M-120 -190Q-104 -262 0 -266 104 -262 120 -190Z"/><path fill="#fff" d="M-62 -190Q-52 -256 0 -266 52 -256 62 -190Z"/><path fill="#ff7fa8" d="M-20 -190Q-16 -256 0 -266 16 -256 20 -190Z"/></g>`;

/* A small concert by the sea: candles and roses around a wooden stage */
const beachCandle =
  '<path fill="#fff6ee" d="M-5 0V-18H5V0Z"/><path class="fire" fill="#ffd166" d="M0 -32Q7 -23 0 -19 -7 -23 0 -32Z"/><circle cy="-24" r="15" fill="#ffd166" opacity=".18"/>';

const candles = `${at(0, 0, beachCandle)}${at(16, 0, beachCandle, 0.75)}`;

const picnic = `<path fill="#ff7fb2" d="M0 0L22 -20H132L154 0Z"/><path fill="#fff" opacity=".45" d="M36 0L52 -20H66L54 0ZM88 0L90 -20H104L106 0Z"/><path fill="#d98a4e" d="M50 -10V-34H92V-10Z"/><path fill="none" stroke="#d98a4e" stroke-width="4" d="M56 -34Q71 -58 86 -34"/><circle cx="112" cy="-16" r="8" fill="#ff6f6f"/>`;

const boat = `<path fill="#fff6ee" d="M0 -10H70L58 6H12Z"/><path fill="#ff9fc6" d="M34 -14V-70L64 -14Z"/><path fill="#ffdf9e" d="M30 -14V-60L6 -14Z"/>`;

const kite = `<path fill="#ff7fb2" d="M0 -30L22 0 0 34 -22 0Z"/><path fill="#ffdf9e" d="M0 -30L22 0H0ZM0 34L-22 0H0Z"/><path fill="none" stroke="#fff" stroke-width="2" d="M0 34Q-16 70 10 100T0 160"/>`;

const swing = `<path fill="none" stroke="#fff6ee" stroke-width="7" stroke-linecap="round" d="M0 0L22 -130H130L152 0"/><path fill="none" stroke="#fff6ee" stroke-width="2.5" d="M56 -130V-34M96 -130V-34"/><rect x="48" y="-36" width="56" height="7" rx="3" fill="#ffd166"/>`;

const snowman = `<circle cy="-24" r="25" fill="#fff"/><circle cy="-62" r="17" fill="#fff"/><path fill="none" stroke="#7a4a5e" stroke-width="4" stroke-linecap="round" d="M-22 -32L-42 -46M22 -32L42 -48"/><path fill="none" stroke="#ff7fb2" stroke-width="8" stroke-linecap="round" d="M-14 -48Q0 -40 14 -48M8 -45L12 -28"/><path fill="#ff9a4d" d="M0 -62L17 -58 0 -56Z"/><g fill="#3a2350"><circle cx="-6" cy="-66" r="2.200"/><circle cx="6" cy="-66" r="2.200"/><circle cy="-28" r="2.500"/><circle cy="-17" r="2.500"/></g><path fill="#5c78c4" d="M-20 -76H20V-71H-20ZM-12 -76V-94H12V-76Z"/>`;

/* A roof high above the city, with a telescope */
const telescope = `<path fill="none" stroke="#fff6ee" stroke-width="5" stroke-linecap="round" d="M0 -60L-24 0M0 -60V0M0 -60L24 0"/><g transform="rotate(-32 0 -64)"><rect x="-34" y="-74" width="62" height="19" rx="5" fill="#ff9fc6"/><rect x="26" y="-78" width="22" height="27" rx="5" fill="#ffd166"/><rect x="-46" y="-70" width="14" height="11" rx="3" fill="#8feae2"/></g>`;
