/* Things and rooms for the pictures of the guides.
   Small things that go in a hand are centred on (0, 0); furniture stands on y = 0. */
const word = (x, y, text, size = 14, colour = '#fff', more = '') =>
  `<text class="word" x="${x}" y="${y}" font-size="${size}" fill="${colour}" ${more}>${text}</text>`;
const heart = (x, y, scale = 1, colour = '#ff7fa8') =>
  at(x, y, `<path fill="${colour}" d="${HEART_PATH}"/>`, scale);
const tick = (x, y, colour = '#3fae86') =>
  `<path fill="none" stroke="${colour}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M${x - 5} ${y}L${x - 1} ${y + 4} ${x + 6} ${y - 5}"/>`;
const crossMark = (x, y, r = 5, colour = '#e8566f') =>
  `<path stroke="${colour}" stroke-width="3" stroke-linecap="round" d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}"/>`;
const star = (x, y, r = 10, colour = '#ffd166') =>
  at(
    x,
    y,
    `<path fill="${colour}" d="M0 -10L3 -3 10 -3 4.500 2 6.500 9 0 5 -6.500 9 -4.500 2 -10 -3 -3 -3Z"/>`,
    r / 10,
  );
const lines = (x, y, w, n, gap = 9, colour = '#b9a7c9') =>
  `<path stroke="${colour}" stroke-width="2.200" stroke-linecap="round" d="${Array.from({ length: n }, (_, i) => `M${x} ${y + i * gap}H${x + w - (i % 2) * w * 0.3}`).join('')}"/>`;

/** A speech bubble with its middle at (x, y). The tail points to (tx, ty). */
const speech = (x, y, w, h, inside, tx, ty, colour = '#fff') =>
  `<path fill="${colour}" d="M${x - 8} ${y}L${tx} ${ty} ${x + 8} ${y}Z"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${Math.min(16, h / 2)}" fill="${colour}"/>${at(x, y, inside)}`;
const says = (x, y, text, tx, ty, size = 15, colour = '#3a2350') => {
  const rows = text.split('|');
  const w = Math.max(...rows.map((row) => row.length)) * size * 0.52 + 26;
  return speech(
    x,
    y,
    w,
    rows.length * size * 1.15 + 14,
    rows
      .map((row, i) => word(0, size * 0.35 + (i - (rows.length - 1) / 2) * size * 1.15, row, size, colour))
      .join(''),
    tx,
    ty,
  );
};
const thinks = (x, y, inside, tx, ty, colour = '#fff', scale = 1) =>
  `<g fill="${colour}"><circle cx="${tx}" cy="${ty}" r="4"/><circle cx="${(tx * 2 + x) / 3}" cy="${(ty * 2 + y + 20) / 3}" r="6.500"/></g>${at(x, y, `<g fill="${colour}"><circle cx="-26" cy="4" r="20"/><circle cx="-8" cy="-12" r="22"/><circle cx="18" cy="-8" r="21"/><circle cx="32" cy="8" r="17"/><rect x="-32" y="-4" width="66" height="28" rx="14"/></g>${inside}`, scale)}`;
const badge = (x, y, text, colour = '#5b3fa8', size = 14) => {
  const w = text.length * size * 0.56 + 22;
  return `<rect x="${x - w / 2}" y="${y - size}" width="${w}" height="${size * 1.75}" rx="${size * 0.85}" fill="${colour}"/>${word(x, y + size * 0.27, text, size)}`;
};

/* ---- In the hand ---- */
const phone = `<rect x="-9" y="-17" width="18" height="32" rx="4" fill="#2f2a48"/><rect x="-7" y="-14" width="14" height="25" rx="1.500" fill="#a9e4ff"/>${heart(0, -2, 0.6)}`;
const paper = `<path fill="#fff" d="M-15 -20H15V20H-15Z"/>${lines(-10, -12, 20, 4, 8)}`;
const pen = '<path stroke="#5f86d8" stroke-width="4" stroke-linecap="round" d="M-3 6L8 -14"/>';
const openBook =
  '<path fill="#d9405c" d="M-30 14V-18H30V14Z"/><path fill="#fff" d="M-27 10V-20Q-12 -24 0 -17 12 -24 27 -20V10Q12 6 0 12 -12 6 -27 10Z"/><path stroke="#d9c6d8" stroke-width="1.600" d="M0 -16V11M-22 -13H-6M-22 -7H-6M-22 -1H-8M6 -13H22M6 -7H22M6 -1H20"/>';
const mug = `<path fill="#ff8f9f" d="M-10 -12H10V6Q10 12 4 12H-4Q-10 12 -10 6Z"/><path fill="none" stroke="#ff8f9f" stroke-width="3.500" d="M10 -7q8 0 6 7 -2 4 -6 4"/>${steam(-4, -16)}`;
const bottle =
  '<rect x="-8" y="-20" width="16" height="36" rx="5" fill="#bfeaff"/><rect x="-8" y="-4" width="16" height="20" rx="5" fill="#5fb8f0"/><rect x="-5" y="-27" width="10" height="8" rx="2" fill="#ff7f9d"/>';
const posy = `<path fill="none" stroke="#3f9f7c" stroke-width="3" d="M0 14L-9 -8M0 14V-12M0 14L10 -8"/><circle cx="-11" cy="-12" r="9" fill="#ff8fbd"/><circle cx="1" cy="-18" r="10" fill="#ffd166"/><circle cx="13" cy="-11" r="9" fill="#fff"/><path fill="#c9a7ff" d="M-11 2H12L3 20H-3Z"/>`;
const tube = (label, colour) =>
  `<path fill="${colour}" d="M-12 -24H12L10 14H-10Z"/><rect x="-7" y="14" width="14" height="9" rx="2" fill="#fff"/>${word(0, 0, label, label.length > 3 ? 7.5 : 10)}`;
const creamJar =
  '<path fill="#ff9fc6" d="M-14 -6H14V8Q14 12 10 12H-10Q-14 12 -14 8Z"/><rect x="-16" y="-14" width="32" height="9" rx="3" fill="#fff"/>';
const dumbbell =
  '<path stroke="#5b4a72" stroke-width="5" d="M-20 0H20"/><rect x="-28" y="-12" width="11" height="24" rx="4" fill="#ff7f9d"/><rect x="17" y="-12" width="11" height="24" rx="4" fill="#ff7f9d"/>';
const shoppingBag = (colour = '#ff9fc6') =>
  `<path fill="none" stroke="#5b4a72" stroke-width="2.500" d="M-8 6Q-8 -6 0 -6 8 -6 8 6"/><path fill="${colour}" d="M-17 6H17L20 46H-20Z"/>${heart(0, 28, 1.1, '#fff')}`;
const perfume =
  '<rect x="-10" y="-10" width="20" height="24" rx="5" fill="#ffc3da"/><rect x="-4" y="-19" width="8" height="9" fill="#ffd166"/><g fill="#fff" opacity=".9"><circle cx="-16" cy="-20" r="2"/><circle cx="-23" cy="-26" r="2.500"/><circle cx="-24" cy="-16" r="2"/><circle cx="-31" cy="-21" r="2.500"/></g>';
const hairbrush =
  '<path stroke="#b0764f" stroke-width="6" stroke-linecap="round" d="M0 6L0 -8"/><rect x="-8" y="-34" width="16" height="28" rx="8" fill="#ff9fc6"/><path stroke="#fff" stroke-width="2" d="M-4 -28V-12M0 -30V-10M4 -28V-12"/>';
const clipboard = `<rect x="-17" y="-24" width="34" height="44" rx="4" fill="#c98d5e"/><rect x="-13" y="-19" width="26" height="35" fill="#fff"/><rect x="-7" y="-28" width="14" height="8" rx="3" fill="#8a8592"/>${tick(-6, -10)}${tick(-6, 2)}<path stroke="#b9a7c9" stroke-width="2" d="M3 -9H10M3 3H10"/>`;
const magnifier =
  '<path stroke="#5b4a72" stroke-width="6" stroke-linecap="round" d="M0 4V-10"/><circle cy="-26" r="17" fill="#dff4ff" fill-opacity=".6" stroke="#ffd166" stroke-width="5"/>';
const wateringCan =
  '<path fill="#8feae2" d="M-14 -10H14L11 16H-11Z"/><path fill="none" stroke="#8feae2" stroke-width="5" d="M12 6L32 -10M-12 -8Q-28 -2 -12 12"/><path stroke="#5fb8f0" stroke-width="2.500" stroke-linecap="round" d="M34 -4V4M40 0V9M34 12V20"/>';
const umbrella = (colour = '#ff7fa8') =>
  `<path stroke="#5b4a72" stroke-width="4" stroke-linecap="round" d="M0 6V-66"/><path fill="${colour}" d="M-86 -52Q-76 -104 0 -108 76 -104 86 -52 72 -62 58 -52 44 -62 29 -52 14 -62 0 -52 -14 -62 -29 -52 -44 -62 -58 -52 -72 -62 -86 -52Z"/><path fill="none" stroke="#fff" stroke-width="2" opacity=".6" d="M0 -108Q-28 -84 -29 -54M0 -108Q28 -84 29 -54"/>`;
const hammer =
  '<path stroke="#b0764f" stroke-width="5" stroke-linecap="round" d="M0 8V-24"/><path fill="#8a8592" d="M-13 -34H9L15 -27 9 -22H-13Z"/>';
const microphone =
  '<path stroke="#2f2a48" stroke-width="6" stroke-linecap="round" d="M0 8V-8"/><circle cy="-15" r="8" fill="#8a8592"/>';
const suitcase =
  '<path fill="none" stroke="#5b4a72" stroke-width="4" d="M-10 -58V-78H10V-58"/><rect x="-26" y="-60" width="52" height="56" rx="8" fill="#ff8f7a"/><path stroke="#fff" stroke-width="3" opacity=".6" d="M-12 -56V-8M12 -56V-8"/><circle cx="-15" cy="-2" r="4" fill="#2f2a48"/><circle cx="15" cy="-2" r="4" fill="#2f2a48"/>';

/* ---- Furniture and big things, standing on y = 0 ---- */
const plant = (scale = 1) => at(0, 0, pottedPlant, scale);
const table = (w, colour = '#ffd3c0', h = 92) =>
  `<path fill="#fff6ee" d="M-6 ${-h}H${w + 6}V${-h + 10}H-6Z"/><path fill="${colour}" d="M4 ${-h + 10}H${w - 4}V0H4Z"/><path fill="${darker(colour, 0.94)}" d="M4 ${-h + 10}H${w - 4}V${-h + 18}H4Z"/>`;
const standingMirror = (inside = '') =>
  `<path stroke="#e0b050" stroke-width="6" stroke-linecap="round" d="M16 0L30 -40M104 0L90 -40"/><rect x="0" y="-240" width="120" height="226" rx="60" fill="#e0b050"/><svg x="8" y="-232" width="104" height="210" viewBox="0 0 104 210"><rect width="104" height="210" rx="52" fill="#d3e8ff"/>${inside}<path stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6" d="M22 60L52 22M22 84L34 68"/></svg>`;
const board = (w, h, inside, colour = '#fffaf2', frame = '#c98d5e') =>
  `<rect x="0" y="0" width="${w}" height="${h}" rx="7" fill="${frame}"/><rect x="6" y="6" width="${w - 12}" height="${h - 12}" rx="3" fill="${colour}"/>${inside}`;
const calendar = (marks, title = 'THIS MONTH') =>
  board(
    170,
    130,
    `<path fill="#ff7f9d" d="M6 6H164V32H6Z"/>${word(85, 25, title, 15)}${Array.from({ length: 21 }, (_, i) => `<rect x="${14 + (i % 7) * 20.5}" y="${40 + Math.floor(i / 7) * 27}" width="17" height="22" rx="3" fill="#ffe9f0"/>${marks(i, 22.5 + (i % 7) * 20.5, 51 + Math.floor(i / 7) * 27) || ''}`).join('')}`,
  );
const clock = (text) =>
  `<circle r="30" fill="#fff6ee" stroke="#ff9fc6" stroke-width="6"/><path stroke="${DARK}" stroke-width="3.500" stroke-linecap="round" d="M0 0V-17M0 0L12 7"/>${text ? badge(0, 48, text) : ''}`;
const poster = (inside, colour = '#fff') => board(84, 104, inside, colour, '#fff6ee');
const door = (colour = '#c98a7a', label = '') =>
  `<path fill="#fff0e4" d="M-8 0V-222H118V0Z"/><path fill="${colour}" d="M0 0V-214H110V0Z"/><path fill="${darker(colour, 0.92)}" d="M14 -198H96V-120H14ZM14 -104H96V-18H14Z"/><circle cx="98" cy="-108" r="5.500" fill="#ffd166"/>${label}`;
const signpost = (rows) =>
  `<path stroke="#a8643f" stroke-width="9" stroke-linecap="round" d="M0 0V-196"/>${rows
    .map(([text, side, colour], i) => {
      const w = text.length * 8.6 + 26;
      const y = -188 + i * 38;
      return `<path fill="${colour}" d="${side > 0 ? `M-10 ${y}H${w}l13 14 -13 14H-10Z` : `M10 ${y}H${-w}l-13 14 13 14H10Z`}"/>${word(side > 0 ? w / 2 - 2 : -w / 2 + 2, y + 19, text, 15)}`;
    })
    .join('')}`;
const stormCloud = (colour = '#5b5480') =>
  `<g fill="${colour}"><circle cx="-34" cy="4" r="22"/><circle cx="-8" cy="-12" r="28"/><circle cx="24" cy="-6" r="24"/><circle cx="44" cy="8" r="17"/><rect x="-44" y="2" width="94" height="24" rx="12"/></g>`;
const scribble = (colour = '#5b5480') =>
  `<path class="purr" fill="none" stroke="${colour}" stroke-width="4" stroke-linecap="round" d="M-34 6Q-44 -26 -8 -28 34 -30 34 0 32 26 -4 22 -30 16 -22 -8 -8 -20 10 -12 26 0 8 10 -10 10 -8 -2 4 -8 18 2"/>`;
const bin = (label, colour) =>
  `<path fill="${colour}" d="M-30 -56H30L24 0H-24Z"/><path fill="${darker(colour)}" d="M-34 -64H34V-54H-34Z"/>${word(0, -24, label, 13)}`;
const box = (label, colour = '#d9a066') =>
  `<path fill="${colour}" d="M0 0V-48H72V0Z"/><path fill="${darker(colour)}" d="M0 -48L-12 -60H26L36 -48ZM72 -48L84 -60H46L36 -48Z"/>${word(36, -18, label, 14, '#5b3a26')}`;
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
const desk = (items = '') => `${table(210, '#c98d5e')}${at(0, -92, items)}`;
const laptop =
  '<path fill="#d9d3ea" d="M-4 0H58L52 -7H2Z"/><path fill="#8b84b0" d="M4 -7L0 -46H54L50 -7Z"/><path fill="#cfe8ff" d="M7 -11L4 -42H50L47 -11Z"/>';
const papers =
  '<path fill="#fff" d="M0 0V-5H44V0ZM4 -6V-11H48V-6ZM-2 -12V-17H42V-12ZM3 -18V-23H46V-18Z"/><path stroke="#d9d0e8" stroke-width="1" d="M0 -5.500H46M0 -11.500H46M0 -17.500H46"/>';
const counterBottles = many(
  [
    ['#ff9fc6', 38],
    ['#8fd0c0', 28],
    ['#ffd9a0', 44],
    ['#cdb4ff', 32],
  ],
  ([colour, h], i) =>
    `<rect x="${i * 24}" y="${-h}" width="18" height="${h}" rx="4" fill="${colour}"/><rect x="${i * 24 + 5}" y="${-h - 8}" width="8" height="9" rx="2" fill="#fff"/>`,
);
const basin = `<path fill="#fff" d="M0 -100H190V-88Q184 -58 150 -56H40Q6 -58 0 -88Z"/><path fill="#8fd0c0" d="M10 -56H180V0H10Z"/><path stroke="#7ab9aa" stroke-width="3" d="M95 -56V0"/><path fill="none" stroke="#c9c2d8" stroke-width="7" stroke-linecap="round" d="M150 -100V-128Q150 -138 138 -138H130"/>`;
const bigPhone = (inside, w = 120, h = 206) =>
  `<rect x="0" y="${-h}" width="${w}" height="${h}" rx="18" fill="#2f2a48"/><rect x="8" y="${-h + 14}" width="${w - 16}" height="${h - 30}" rx="6" fill="#fff6fb"/>${inside}`;
const potOf = (flower, h = 40, colour = '#ff9a76') =>
  `<path fill="none" stroke="#3f9f7c" stroke-width="4" d="M0 -22V${-22 - h}M0 ${-24 - h * 0.4}Q-14 ${-34 - h * 0.4} -16 ${-24 - h * 0.4}M0 ${-28 - h * 0.6}Q14 ${-40 - h * 0.6} 17 ${-28 - h * 0.6}"/>${at(0, -26 - h, `<g fill="${flower}">${[0, 72, 144, 216, 288].map((a) => `<circle cx="${(9 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" cy="${(-9 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" r="7.500"/>`).join('')}</g><circle r="5.500" fill="#ffef9f"/>`)}<path fill="${colour}" d="M-18 -26H18L13 0H-13Z"/>`;
const dog = `<path fill="#d9a066" d="M4 -4V-26Q4 -34 14 -34H50Q58 -34 58 -26V-4H50V-16H14V-4Z"/><path fill="none" stroke="#d9a066" stroke-width="6" stroke-linecap="round" d="M5 -30Q-6 -38 -4 -48"/><path fill="#e8b47c" d="M48 -52Q48 -62 60 -62 76 -62 78 -48L84 -44Q84 -36 74 -36H56Q48 -40 48 -52Z"/><path fill="#a8703c" d="M50 -58Q42 -50 48 -38 56 -42 56 -56Z"/><circle cx="66" cy="-50" r="2.300" fill="#2a1a38"/><circle cx="83" cy="-44" r="3" fill="#2a1a38"/><path stroke="#e8566f" stroke-width="4" d="M50 -36L62 -33"/>`;
const candles = `${at(0, 0, beachCandle)}${at(16, 0, beachCandle, 0.75)}`;
const teaTable = (items) =>
  `<ellipse cy="-52" rx="52" ry="8" fill="#fff6ee"/><path fill="#c98d5e" d="M-6 -46H6V-4H24V2H-24V-4H-6Z"/>${at(0, -54, items)}`;
const moon = (x, y, r = 24) =>
  `<circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="#fff1b8" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff1b8"/>`;
const rainbow = (x, y, r) =>
  ['#ff8f9f', '#ffc36e', '#ffef9f', '#8fe0b8', '#8fb8ff', '#cdb4ff']
    .map(
      (colour, i) =>
        `<path fill="none" stroke="${colour}" stroke-width="9" opacity=".85" d="M${x - r + i * 9} ${y}A${r - i * 9} ${r - i * 9} 0 0 1 ${x + r - i * 9} ${y}"/>`,
    )
    .join('');
const greenCross =
  '<rect x="-20" y="-20" width="40" height="40" rx="9" fill="#fff"/><path fill="#3fae86" d="M-5 -14H5V-5H14V5H5V14H-5V5H-14V-5H-5Z"/>';

/* ---- Rooms and places behind the people. The middle of the picture is x = 838 ---- */
const dayWindow = `<rect width="230" height="170" rx="6" fill="#bfe6ff"/><circle cx="176" cy="42" r="19" fill="#ffe08a"/><g fill="#fff"><circle cx="48" cy="52" r="15"/><circle cx="68" cy="44" r="19"/><circle cx="90" cy="54" r="14"/></g><path fill="#8fd6a8" d="M0 134Q60 104 120 130 176 104 230 126V170H0Z"/><path fill="none" stroke="#fff6ee" stroke-width="8" d="M0 0H230V170H0ZM115 0V170"/><path fill="#ffd9a0" d="M-34 -14H26Q24 90 4 186H-34ZM264 -14H204Q206 90 226 186H264Z"/><path stroke="#d9a066" stroke-width="5" stroke-linecap="round" d="M-46 -14H276"/>`;
const snowyWindow = `<rect width="230" height="170" rx="6" fill="#7f9ce0"/><g fill="#fff">${many(
  Array.from({ length: 24 }, (_, i) => i),
  (i) => `<circle cx="${10 + ((i * 97) % 212)}" cy="${10 + ((i * 37) % 130)}" r="${2 + (i % 3)}"/>`,
)}<path d="M0 170V146Q60 122 120 142 180 124 230 142V170Z"/></g><path fill="none" stroke="#fff6ee" stroke-width="8" d="M0 0H230V170H0ZM115 0V170"/>`;
const tilesHtml = (colour) =>
  `<rect ${FULL} y="60" height="202" fill="${colour}"/><path stroke="#fff" stroke-width="2" opacity=".55" d="${many([60, 100, 140, 180, 220], (y) => `M${-EDGE} ${y}H${1200 + EDGE}`)}${many(
    Array.from({ length: 53 }, (_, i) => i * 40 - 450),
    (x) => `M${x} 60V262`,
  )}"/>`;

/** An indoor room. window: night, day or none; at: where the windows hang. */
const indoors = ({
  floor = '#c98a94',
  window = nightWindow,
  at: xs = [200],
  rug = '#ffe3ee',
  wall = '',
  garland = true,
  sides = [
    [70, plant(1.1)],
    [470, plant(1.2)],
    [1165, plant(1.2)],
  ],
} = {}) =>
  `${wall}<rect ${FULL} y="${FLOOR}" height="90" fill="${floor}"/><path stroke="${darker(floor, 0.92)}" stroke-width="3" d="M${-EDGE} 284H${1200 + EDGE}M${-EDGE} 312H${1200 + EDGE}"/><rect ${FULL} y="${FLOOR - 8}" height="8" fill="#fff" opacity=".6"/>
  ${window ? many([-250, ...xs, 1310], (x) => at(x, 40, window)) : ''}${garland ? lightString(-420, 16, 160, 16, 34) + lightString(160, 16, 560, 16, 34) + lightString(560, 16, 1130, 16, 30) + lightString(1130, 16, 1650, 16, 34) : ''}
  ${rug ? `<ellipse cx="838" cy="320" rx="290" ry="17" fill="${rug}"/><ellipse cx="838" cy="320" rx="256" ry="12" fill="${darker(rug, 0.95)}"/>` : ''}${many(sides, ([x, thing]) => at(x, FLOOR + 24, thing))}`;
const bathroom = (window = nightWindow, colour = '#a9dcd8') =>
  indoors({
    wall: tilesHtml(colour),
    window,
    floor: '#8fb8d0',
    rug: '#fff0f6',
    garland: false,
    sides: [
      [60, plant(1)],
      [500, plant(1)],
      [1170, plant(1.1)],
      [330, at(0, -6, counterBottles, 1.2)],
    ],
  });
const clinic = () =>
  indoors({
    wall: tilesHtml('#bfe8e2'),
    window: dayWindow,
    at: [180],
    floor: '#9ccfcb',
    rug: '',
    garland: false,
    sides: [
      [70, plant(1.1)],
      [480, plant(1.1)],
      [1170, plant(1.1)],
    ],
  });

const park = ({
  trees = ['pink', 'gold', 'violet'],
  ground = '#57c9a0',
  path = '#f4cba8',
  extra = '',
} = {}) =>
  `${farBuildings(23, 200, 30, 110, 'far-2')}${hill('#6b6fd6', 210, 60)}${hill('#3fa8a6', 244, 42)}${hill(ground, 272, 24)}${many([-330, -120, 90, 290, 470, 1160, 1340, 1530], (x, i) => at(x, 270, tree(trees[i % trees.length]), 1.3))}
  ${path ? `<path fill="${path}" d="M${-EDGE} 304Q300 292 760 304T1650 300V332Q1200 340 760 334T${-EDGE} 334Z"/>` : ''}${many([30, 200, 390, 1090, 1260], (x, i) => at(x, 294 + (i % 2) * 6, flowers, 0.85))}${extra}`;
const street = (extra = '') =>
  `${farBuildings(53, FLOOR, 60, 190, 'far-2')}${farBuildings(91, FLOOR, 24, 110, 'far-1')}<rect class="pavement" ${FULL} y="${FLOOR}" height="90"/><path stroke="#e39cc0" stroke-width="3" d="M${-EDGE} 288H${1200 + EDGE}"/>${lampRow([-300, 0, 260, 520, 1160, 1420], FLOOR + 8, 150)}${many([130, 400, 1290], (x, i) => at(x, FLOOR + 6, tree(i % 2 ? 'violet' : 'pink'), 1.2))}${extra}`;
const beach = (extra = '') =>
  `<rect ${FULL} y="160" height="180" fill="#3f8fd6"/><path stroke="#bfe6ff" stroke-width="3" stroke-linecap="round" opacity=".6" d="M60 190H130M300 210H350M420 182H500M980 188H1050M1120 214H1180M640 206H690M-120 200H-60"/>${at(330, 196, boat, 0.8)}<path fill="#ffdcae" d="M${-EDGE} 340V262Q100 226 500 250T1200 246 1700 250V340Z"/><path fill="none" stroke="#fff" stroke-width="5" opacity=".8" d="M${-EDGE} 260Q100 224 500 248T1200 244 1700 248"/>${at(180, 292, palm, 1.1)}${at(1150, 292, palm, 1.15)}${at(-160, 292, palm)}${at(1420, 292, palm)}${extra}`;
const night = () => `${skyStars()}${moon(330, 60, 26)}`;

/* ---- Pictures made of a background and a cast ---- */
/** back: () => string, cast: () => (string | {html, who, spot})[]. Friends get a speech bubble you can tap. */
const pictureHtml = (back, cast) => {
  const seen = new Set();
  const people = cast();
  const bubbles = people
    .filter(({ who }) => FRIENDS[who] && !seen.has(who) && seen.add(who))
    .map(({ who, spot: [x, y] }) => talkBubbleHtml(who, x / 12, (Math.max(y, 42) / PLACE_HEIGHT) * 100));
  return `<div class="street"><svg aria-hidden="true" viewBox="0 0 1200 ${PLACE_HEIGHT}">${back()}</svg><div class="actor story"><svg aria-hidden="true" viewBox="0 0 1200 ${PLACE_HEIGHT}">${people.map((one) => one.html || one).join('')}</svg>${bubbles.join('')}</div></div>`;
};

/* The picture of every guide, by guide id */
const STORIES = {};
/** @param {{place: string, back: () => string, cast: () => (string | {html, who, spot})[]}} picture
    place gives the colours of the sky (theme.css) and what floats in it (places.js). */
const story = (id, place, back, cast) => (STORIES[id] = { place, back, cast });
const storyHtml = (id) => pictureHtml(STORIES[id].back, STORIES[id].cast);
