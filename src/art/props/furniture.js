/* Furniture, standing on y = 0. */
const plant = (scale = 1) => at(0, 0, pottedPlant, scale);

const table = (w, colour = '#ffd3c0', h = 92) =>
  `<path fill="#fff6ee" d="M-6 ${-h}H${w + 6}V${-h + 10}H-6Z"/><path fill="${colour}" d="M4 ${-h + 10}H${w - 4}V0H4Z"/><path fill="${darker(colour, 0.94)}" d="M4 ${-h + 10}H${w - 4}V${-h + 18}H4Z"/>`;

const desk = (items = '') => `${table(210, '#c98d5e')}${at(0, -92, items)}`;

const teaTable = (items) =>
  `<ellipse cy="-52" rx="52" ry="8" fill="#fff6ee"/><path fill="#c98d5e" d="M-6 -46H6V-4H24V2H-24V-4H-6Z"/>${at(0, -54, items)}`;

const sofa3 = (colour, w = 190) =>
  `<path fill="${colour}" d="M${-w} -6V-96Q${-w} -112 ${18 - w} -112H${30 - w}V-150Q${32 - w} -166 ${50 - w} -166H${w - 50}Q${w - 32} -166 ${w - 30} -150V-112H${w - 18}Q${w} -112 ${w} -96V-6Z"/><path fill="${darker(colour, 1.12)}" d="M${34 - w} -60H${w - 34}V-20H${34 - w}Z"/>`;

const sofa = `<ellipse cx="160" cy="66" rx="190" ry="11" fill="#2a1440" opacity=".35"/><path fill="#7a4636" d="M26 50H38V66H28ZM282 50H294L292 66H282Z"/>
  <path fill="#c98f86" d="M18 24V-62Q18 -88 46 -88H274Q302 -88 302 -62V24Z"/><path stroke="#b0756f" stroke-width="3" d="M160 -86V4"/><path fill="#e0aaa0" d="M20 2H300V28H20Z"/><path fill="#c98f86" d="M20 26H300V54H20Z"/><path stroke="#b0756f" stroke-width="3" d="M160 4V28"/>
  <path fill="#d79d94" d="M-4 54V-20Q-4 -36 13 -36 30 -36 30 -20V54ZM290 54V-20Q290 -36 307 -36 324 -36 324 -20V54Z"/>
  <rect x="236" y="-46" width="50" height="46" rx="9" fill="#fff0d9" transform="rotate(12 260 -22)"/><path fill="#f4e3d2" d="M284 -38H316Q326 -38 326 -28V34L318 40 310 34 302 40 294 34 284 40Z"/><path stroke="#d3a878" stroke-width="3" d="M284 14H326M284 22H326"/>`;

const armchair = `<path fill="#5a3636" d="M8 0V-14H20V0ZM118 0V-14H130V0Z"/><path fill="#a8707a" d="M14 -20V-104Q14 -126 40 -126H98Q124 -126 124 -104V-20Z"/><path fill="#c58a90" d="M22 -56H116V-26H22Z"/><path fill="#8f5c66" d="M-2 -10V-62Q-2 -74 10 -74 22 -74 22 -62V-10ZM116 -10V-62Q116 -74 128 -74 140 -74 140 -62V-10ZM10 -28H128V-10H10Z"/>
  <rect x="28" y="-96" width="42" height="40" rx="8" fill="#f0dcc8" transform="rotate(-10 49 -76)"/><path fill="#7fa3c9" d="M82 -127H118L128 -70 122 -30 112 -38 102 -28 92 -38 84 -30Z"/><path fill="none" stroke="#f0e6da" stroke-width="3" d="M83 -104H122M84 -84H125M85 -62H127"/>${at(36, -54, cat, 0.9)}`;

const standingMirror = (inside = '') =>
  `<path stroke="#e0b050" stroke-width="6" stroke-linecap="round" d="M16 0L30 -40M104 0L90 -40"/><rect x="0" y="-240" width="120" height="226" rx="60" fill="#e0b050"/><svg x="8" y="-232" width="104" height="210" viewBox="0 0 104 210"><rect width="104" height="210" rx="52" fill="#d3e8ff"/>${inside}<path stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6" d="M22 60L52 22M22 84L34 68"/></svg>`;

const wardrobe = `<path fill="none" stroke="#8a8592" stroke-width="6" stroke-linecap="round" d="M0 0V-176H170V0M-14 0H14M156 0H184"/>${[
  ['#ff9fc6', 14],
  ['#8fd0c0', 42],
  ['#fff3c9', 70],
  ['#a9b8ff', 98],
  ['#ffb08a', 126],
]
  .map(
    ([colour, x], i) =>
      `<path fill="none" stroke="#8a8592" stroke-width="2.500" d="M${x + 15} -176V-166"/><path fill="${colour}" d="M${x} -152L${x + 15} -167 ${x + 30} -152 ${x + 26} -146V${i % 2 ? -76 : -96}H${x + 4}V-146Z"/>`,
  )
  .join('')}`;

const door = (colour = '#c98a7a', label = '') =>
  `<path fill="#fff0e4" d="M-8 0V-222H118V0Z"/><path fill="${colour}" d="M0 0V-214H110V0Z"/><path fill="${darker(colour, 0.92)}" d="M14 -198H96V-120H14ZM14 -104H96V-18H14Z"/><circle cx="98" cy="-108" r="5.500" fill="#ffd166"/>${label}`;

const shelf = `${bottles}<path fill="#fff6ee" d="M0 0H150V8H0Z"/>`;

const officeChair =
  '<path fill="#8f7fd0" d="M-32 -128Q-32 -142 -18 -142H18Q32 -142 32 -128V-78H-32Z"/><path fill="#7a6abf" d="M-38 -70H38V-56H-38Z"/><path stroke="#5b4a72" stroke-width="7" stroke-linecap="round" d="M0 -78V-14M0 -14L-28 -5M0 -14L28 -5"/><circle cx="-28" cy="-3" r="5" fill="#3a2350"/><circle cx="28" cy="-3" r="5" fill="#3a2350"/>';

const hammock =
  '<path stroke="#a8643f" stroke-width="9" stroke-linecap="round" d="M0 0V-140M210 0V-140"/><path fill="#ffb84d" d="M0 -120Q30 -30 105 -30T210 -120Q170 -70 105 -66T0 -120Z"/>';

/* Her study at dusk: a wall of books, an armchair, and a wide window over the bay */
const bookRow = (seed, width) => {
  const random = seededRandom(seed);
  const tones = ['#c98a7a', '#8a9bc9', '#e0c08a', '#7fae9f', '#b58ac0', '#e8dccb'];
  let row = '';
  for (let x = 0; x < width;) {
    const w = 8 + Math.floor(random() * 8);
    const h = 28 + Math.floor(random() * 16);
    row += `<rect x="${x}" y="${-h}" width="${w - 1}" height="${h}" rx="1.500" fill="${tones[Math.floor(random() * 6)]}"/>`;
    x += w;
  }
  return row;
};

const photo = `<rect x="0" y="-36" width="30" height="36" rx="2" fill="#d3a878"/><rect x="4" y="-32" width="22" height="28" fill="#8fb4ec"/><path fill="#ffe3a3" d="M4 -12L12 -20 18 -14 26 -22V-4H4Z"/>`;

const smallPlant = `<path fill="none" stroke="#57b08c" stroke-width="6" stroke-linecap="round" d="M12 -14Q8 -30 -2 -34M12 -14V-40M12 -14Q18 -30 28 -32"/><path fill="#f0dcc8" d="M2 -16H22L19 0H5Z"/>`;

const bookcase = `<rect x="0" y="-262" width="230" height="262" rx="5" fill="#6b4148"/>${many([0, 1, 2, 3], (i) => `<rect x="9" y="${-253 + i * 63}" width="212" height="55" fill="#40262f"/>`)}
  ${at(14, -198, bookRow(5, 96))}${at(124, -198, photo)}${at(170, -198, bookRow(8, 40))}${at(14, -135, smallPlant)}${at(54, -135, bookRow(12, 90))}${at(168, -135, photo)}
  ${at(14, -72, bookRow(21, 60))}${at(92, -72, photo)}${at(134, -72, bookRow(3, 78))}${at(14, -9, bookRow(17, 110))}${at(140, -9, smallPlant)}${at(178, -9, bookRow(30, 34))}`;

/* The yoga studio at sunrise */
const pottedPlant = `<g fill="none" stroke="#2fa58c" stroke-width="13" stroke-linecap="round"><path d="M0 -36Q-8 -80 -34 -92M0 -36Q0 -90 4 -118M0 -36Q10 -78 36 -96"/></g><g fill="none" stroke="#57c9a0" stroke-width="10" stroke-linecap="round"><path d="M0 -36Q-20 -56 -40 -56M0 -36Q20 -56 42 -58"/></g><path fill="#fff0e4" d="M-22 -40H22L16 0H-16Z"/><path fill="#ffb8a0" d="M-20 -26H20L19 -18H-19Z"/>`;
