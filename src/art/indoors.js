/* Scenes inside: her study, a film night, her mirror, a yoga studio and the kitchen. */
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

const bayWindow = () => {
  const random = seededRandom(64);
  const lights = Array.from({ length: 130 }, () => {
    const x = 250 + random() * 370;
    const y = Math.max(158 + random() * 84, 250 - (x - 232) * 0.9);
    return `<circle class="g${Math.floor(random() * 5)}" cx="${x.toFixed()}" cy="${y.toFixed()}" r="${(0.9 + random() * 1.5).toFixed(1)}"/>`;
  });
  return `<rect width="620" height="248" fill="url(#dusk)"/><circle cx="150" cy="142" r="22" fill="#fff1b8"/><circle cx="150" cy="142" r="44" fill="#ffd08a" opacity=".35"/>
  <g fill="#7a5cae" opacity=".75"><path d="M20 52Q60 34 110 48 160 34 220 54 160 64 110 60 60 66 20 52ZM330 34Q380 16 440 30 500 18 580 38 500 50 440 44 380 52 330 34ZM250 88Q310 74 370 86 430 78 480 92 400 100 350 97 300 100 250 88Z"/></g><path fill="#ff9fb0" opacity=".7" d="M60 100Q130 88 220 102 130 112 60 100ZM380 114Q450 104 540 116 450 124 380 114Z"/>
  <rect y="142" width="620" height="106" fill="#5a5fb5"/><path fill="#ffc98a" opacity=".6" d="M118 142H182L210 248H86Z"/>${many(
    [
      [96, 156, 50],
      [150, 168, 60],
      [40, 180, 44],
      [120, 196, 80],
      [190, 184, 34],
      [60, 216, 70],
    ],
    ([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="2.500" rx="1" fill="#ffe3c0" opacity=".7"/>`,
  )}
  <path fill="#4b3f8f" d="M300 146Q360 116 420 126 480 104 540 118 590 110 620 116V160H300Z"/><path fill="#2f2a6b" d="M232 248Q240 176 330 158 460 146 620 152V248Z"/>
  ${many(
    [
      [330, 190, 34, 58],
      [380, 206, 44, 42],
      [440, 180, 38, 68],
      [494, 200, 46, 48],
      [556, 184, 44, 64],
    ],
    ([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#3d3784"/>`,
  )}${lights.join('')}
  <path fill="none" stroke="#4a2f3e" stroke-width="10" d="M0 0H620V248H0ZM310 0V248"/><path fill="#4a2f3e" d="M-12 244H632V256H-12Z"/>`;
};
const armchair = `<path fill="#5a3636" d="M8 0V-14H20V0ZM118 0V-14H130V0Z"/><path fill="#a8707a" d="M14 -20V-104Q14 -126 40 -126H98Q124 -126 124 -104V-20Z"/><path fill="#c58a90" d="M22 -56H116V-26H22Z"/><path fill="#8f5c66" d="M-2 -10V-62Q-2 -74 10 -74 22 -74 22 -62V-10ZM116 -10V-62Q116 -74 128 -74 140 -74 140 -62V-10ZM10 -28H128V-10H10Z"/>
  <rect x="28" y="-96" width="42" height="40" rx="8" fill="#f0dcc8" transform="rotate(-10 49 -76)"/><path fill="#7fa3c9" d="M82 -127H118L128 -70 122 -30 112 -38 102 -28 92 -38 84 -30Z"/><path fill="none" stroke="#f0e6da" stroke-width="3" d="M83 -104H122M84 -84H125M85 -62H127"/>${at(36, -54, cat, 0.9)}`;

const roomHtml =
  () => `<rect ${FULL} y="${FLOOR}" height="90" fill="#573543"/><path stroke="#482a38" stroke-width="3" d="M${-EDGE} 284H${1200 + EDGE}M${-EDGE} 312H${1200 + EDGE}"/>
  ${at(530, 6, bayWindow())}${at(-160, 6, bayWindow())}${at(1330, 6, bayWindow())}<path fill="#8a5a78" d="M508 0H556Q560 130 540 262H504ZM1130 0H1176L1184 262H1146Q1124 130 1130 0Z"/>
  ${at(282, FLOOR + 6, bookcase)}${at(-400, FLOOR + 6, bookcase)}
  <g class="fairy">${lightString(546, 12, 840, 12, 20)}${lightString(840, 12, 1140, 12, 20)}${lightString(290, 12, 546, 12, 26)}${lightString(552, 14, 540, 250, 0)}${lightString(1134, 14, 1146, 250, 0)}${lightString(540, 254, 1146, 254, 8)}</g>
  <ellipse cx="800" cy="318" rx="330" ry="22" fill="#8a5560"/><ellipse cx="800" cy="318" rx="296" ry="16" fill="#a56c72"/>
  ${at(990, 296, armchair)}${at(516, 300, pottedPlant)}`;

/* A film night at home: the film above the fire, the sofa in front of them */
const film = `<rect x="-6" y="-8" width="232" height="134" rx="5" fill="#fff6ee"/><svg width="220" height="118" viewBox="0 0 220 118">
  <rect width="220" height="118" fill="#2b2f7a"/><rect y="50" width="220" height="68" fill="#e8788a"/><rect y="34" width="220" height="26" fill="#7d4a9c"/><circle cx="158" cy="54" r="20" fill="#ffe3a3"/>
  <g class="pan"><path fill="#4b3a8c" d="M0 84Q55 50 110 84T220 84 330 84 440 84V118H0Z"/></g><path fill="#231c4a" d="M0 98H220V118H0Z"/>
  <g fill="#231c4a"><circle cx="93" cy="62" r="7"/><path d="M83 100L85 76Q93 68 101 76L103 100Z"/><circle cx="112" cy="58" r="7"/><path d="M103 100L104 72Q112 64 121 72L122 100Z"/></g></svg>`;
const fire = `<g class="fire"><path fill="#ff7a3d" d="M-34 0Q-46 -26 -26 -44 -24 -30 -16 -30 -18 -54 2 -68 2 -46 14 -38 20 -44 20 -52 42 -28 32 0Z"/></g>
  <g class="fire late"><path fill="#ffc34d" d="M-20 0Q-28 -18 -12 -30 -8 -18 -2 -22 -2 -36 6 -44 8 -28 18 -20 24 -10 18 0Z"/></g><path fill="#fff1b8" d="M-9 0Q-12 -10 0 -20 12 -10 9 0Z"/>`;
const fireplace = `<ellipse class="warmth" cy="-30" rx="230" ry="150" fill="url(#warm-glow)"/><path fill="#fff0e4" d="M-96 0V-104H96V0Z"/><path fill="#f0d3c4" d="M-96 -92H96V-86H-96Z"/><path fill="#fffaf4" d="M-108 -116H108V-102H-108Z"/>
  <path fill="#3a1f3c" d="M-60 0V-58Q-60 -80 -36 -80H36Q60 -80 60 -58V0Z"/>${at(0, -8, fire)}<path stroke="#7a4636" stroke-width="10" stroke-linecap="round" d="M-34 -7L30 -4M-28 -3L36 -9"/><path fill="#d9b6a8" d="M-112 -2H112V8H-112Z"/>`;
const sofa = `<ellipse cx="160" cy="66" rx="190" ry="11" fill="#2a1440" opacity=".35"/><path fill="#7a4636" d="M26 50H38V66H28ZM282 50H294L292 66H282Z"/>
  <path fill="#c98f86" d="M18 24V-62Q18 -88 46 -88H274Q302 -88 302 -62V24Z"/><path stroke="#b0756f" stroke-width="3" d="M160 -86V4"/><path fill="#e0aaa0" d="M20 2H300V28H20Z"/><path fill="#c98f86" d="M20 26H300V54H20Z"/><path stroke="#b0756f" stroke-width="3" d="M160 4V28"/>
  <path fill="#d79d94" d="M-4 54V-20Q-4 -36 13 -36 30 -36 30 -20V54ZM290 54V-20Q290 -36 307 -36 324 -36 324 -20V54Z"/>
  <rect x="236" y="-46" width="50" height="46" rx="9" fill="#fff0d9" transform="rotate(12 260 -22)"/><path fill="#f4e3d2" d="M284 -38H316Q326 -38 326 -28V34L318 40 310 34 302 40 294 34 284 40Z"/><path stroke="#d3a878" stroke-width="3" d="M284 14H326M284 22H326"/>`;
const popcorn = `<g fill="#fff3c9"><circle cx="-10" cy="-20" r="6"/><circle cy="-24" r="7"/><circle cx="10" cy="-20" r="6"/></g><path fill="#d4526a" d="M-19 -19H19Q17 0 8 0H-8Q-17 0 -19 -19Z"/>`;
const nightWindow = `<rect width="230" height="170" rx="6" fill="#2a2360"/>${many([0, 1, 2, 3, 4, 5], (i) => `<rect x="${i * 38 + 2}" y="${92 - ((i * 37) % 50)}" width="36" height="${78 + ((i * 37) % 50)}" fill="#4a3a92"/><rect class="g${i % 5}" x="${i * 38 + 10}" y="${108 - ((i * 37) % 50)}" width="7" height="9"/><rect class="g${(i + 2) % 5}" x="${i * 38 + 22}" y="${130 - ((i * 37) % 50)}" width="7" height="9"/>`)}
  <circle cx="176" cy="34" r="13" fill="#fff1b8"/><path fill="none" stroke="#fff0e4" stroke-width="8" d="M0 0H230V170H0ZM115 0V170"/><path fill="#d98a9c" d="M-34 -14H30Q28 90 6 186H-34ZM264 -14H200Q202 90 224 186H264Z"/><path stroke="#ffd166" stroke-width="5" stroke-linecap="round" d="M-46 -14H276"/>`;

const cinemaHtml =
  () => `<rect ${FULL} y="${FLOOR}" height="90" fill="#6b3b56"/><path stroke="#5a2f4a" stroke-width="3" d="M${-EDGE} 284H${1200 + EDGE}M${-EDGE} 312H${1200 + EDGE}"/><rect ${FULL} y="${FLOOR - 8}" height="8" fill="#fff0e4" opacity=".55"/>
  ${at(180, 46, nightWindow)}${at(-230, 46, nightWindow)}${at(1290, 46, nightWindow)}${lightString(-440, 22, 160, 22, 26)}${lightString(160, 22, 560, 22, 30)}${lightString(1160, 22, 1700, 22, 34)}
  <ellipse cx="800" cy="312" rx="330" ry="20" fill="#f3d9c6"/><ellipse cx="800" cy="312" rx="290" ry="14" fill="#fff0e4"/>
  ${at(1010, FLOOR + 8, fireplace)}${at(900, 14, film)}
  <path fill="#fff6d8" opacity=".13" d="M508 152L900 14V132Z"/><path fill="#7a4636" d="M452 184H516V192H452ZM460 192H468V${FLOOR + 22}H460ZM500 192H508V${FLOOR + 22}H500Z"/><rect x="458" y="140" width="50" height="44" rx="8" fill="#fff6ee"/><circle cx="502" cy="154" r="8" fill="#ffe3a3"/>
  ${at(556, 236, sofa)}${at(822, 240, popcorn)}`;

/* Her mirror: shelves of bottles, a neon heart and soft curtains */
const bottles = many(
  [0, 1, 2, 3, 4, 5],
  (i) =>
    `<rect class="g${i % 5}" x="${8 + i * 23}" y="${-20 - ((i * 11) % 17)}" width="15" height="${20 + ((i * 11) % 17)}" rx="4"/><rect x="${12 + i * 23}" y="${-27 - ((i * 11) % 17)}" width="7" height="8" rx="2" fill="#fff6ee"/>`,
);
const shelf = `${bottles}<path fill="#fff6ee" d="M0 0H150V8H0Z"/>`;
const neonHeart = `<path fill="none" stroke="#ff4f98" stroke-width="13" opacity=".3" d="M0 44Q-62 4 -40 -26 -18 -46 0 -14 18 -46 40 -26 62 4 0 44Z"/><path fill="none" stroke="#ffe3ef" stroke-width="5" stroke-linejoin="round" d="M0 44Q-62 4 -40 -26 -18 -46 0 -14 18 -46 40 -26 62 4 0 44Z"/>`;
const vanityHtml =
  () => `<rect ${FULL} y="${FLOOR}" height="90" fill="#c77bb0"/><path stroke="#b2669c" stroke-width="3" d="M${-EDGE} 284H${1200 + EDGE}M${-EDGE} 312H${1200 + EDGE}"/><rect ${FULL} y="${FLOOR - 8}" height="8" fill="#fff" opacity=".6"/>
  <ellipse cx="775" cy="308" rx="240" ry="21" fill="#fff0f6"/><ellipse cx="775" cy="308" rx="204" ry="14" fill="#ffd3e4"/>
  ${at(200, 46, nightWindow)}${at(1290, 46, nightWindow)}${at(-250, 46, nightWindow)}${many([84, 156], (y) => at(960, y, shelf) + at(500, y, shelf))}${at(775, 60, neonHeart, 0.85)}
  ${lightString(-420, 20, 200, 20, 40)}${lightString(200, 20, 775, 20, 46)}${lightString(775, 20, 1250, 20, 46)}${lightString(1250, 20, 1700, 20, 40)}
  ${at(560, FLOOR + 34, pottedPlant)}${at(1060, FLOOR + 20, pottedPlant, 1.15)}`;

/* The yoga studio at sunrise */
const pottedPlant = `<g fill="none" stroke="#2fa58c" stroke-width="13" stroke-linecap="round"><path d="M0 -36Q-8 -80 -34 -92M0 -36Q0 -90 4 -118M0 -36Q10 -78 36 -96"/></g><g fill="none" stroke="#57c9a0" stroke-width="10" stroke-linecap="round"><path d="M0 -36Q-20 -56 -40 -56M0 -36Q20 -56 42 -58"/></g><path fill="#fff0e4" d="M-22 -40H22L16 0H-16Z"/><path fill="#ffb8a0" d="M-20 -26H20L19 -18H-19Z"/>`;
const sunriseWindow = `<path fill="#ffe0b8" d="M0 200V90Q0 0 90 0 180 0 180 90V200Z"/><circle cx="112" cy="112" r="28" fill="#ff9a76"/><path fill="#a58be0" d="M0 150Q50 104 100 146 140 116 180 140V200H0Z"/><path fill="#5cbfae" d="M0 176Q60 146 180 172V200H0Z"/><path fill="none" stroke="#fff6ee" stroke-width="9" d="M0 200V90Q0 0 90 0 180 0 180 90V200ZM90 0V200M0 98H180"/>`;
const studioHtml =
  () => `<rect ${FULL} y="${FLOOR}" height="90" fill="#e9b288"/><path stroke="#d59a70" stroke-width="3" d="M${-EDGE} 284H${1200 + EDGE}M${-EDGE} 312H${1200 + EDGE}"/>
  ${many([-340, -110, 120, 350, 580, 810, 1040, 1270, 1500], (x) => at(x, 40, sunriseWindow))}<rect ${FULL} y="${FLOOR - 8}" height="8" fill="#fff6ee"/>
  ${many([-130, 330, 560, 1016, 1480], (x, i) => at(x, FLOOR + 18, pottedPlant, 1.1 + (i % 2) * 0.2))}
  <path fill="#7a6be0" d="M626 316L668 276H900L942 316Z"/><path fill="none" stroke="#fff" stroke-width="2.500" opacity=".6" d="M642 310L676 281H892L926 310Z"/>
  <path fill="#5fd0c0" d="M960 316V296Q960 288 968 288H1010V316Z"/><circle cx="1010" cy="302" r="14" fill="#8feae2"/><circle cx="1010" cy="302" r="7" fill="#5fd0c0"/>${many([598, 612], (x, i) => `<path fill="#fff6ee" d="M${x - 5} 314V${298 + i * 5}H${x + 5}V314Z"/>` + at(x, 297 + i * 5, '<path class="fire" fill="#ffd166" d="M0 -13Q6 -5 0 -1 -6 -5 0 -13Z"/>'))}`;

/* The kitchen in the evening: shelves, warm lamps, something good on the stove */
const pendantLamp = (length) =>
  `<path stroke="#5b3a56" stroke-width="3" d="M0 -20V${length}"/><ellipse cy="${length + 20}" rx="70" ry="42" fill="url(#warm-glow)" opacity=".7"/><path fill="#ffd166" d="M-24 ${length + 20}Q-22 ${length - 4} 0 ${length - 4} 22 ${length - 4} 24 ${length + 20}Z"/><ellipse cy="${length + 20}" rx="24" ry="4" fill="#fff3c4"/>`;
const plates = `${many([0, 26, 52], (x) => `<circle cx="${x + 14}" cy="-17" r="17" fill="#fff"/><circle cx="${x + 14}" cy="-17" r="10" fill="${x === 26 ? '#ffc3da' : '#bfeee4'}"/>`)}<path fill="#ff8fbd" d="M92 -22H114V-4Q114 0 110 0H96Q92 0 92 -4Z"/><path fill="none" stroke="#ff8fbd" stroke-width="4" d="M114 -17q9 0 7 7 -2 4 -7 4"/><path fill="#ffd166" d="M124 -20H144V-3Q144 0 140 0H128Q124 0 124 -3Z"/>`;
const jars = many(
  [0, 1, 2, 3, 4],
  (i) =>
    `<rect x="${4 + i * 29}" y="${-28 - (i % 2) * 8}" width="22" height="${28 + (i % 2) * 8}" rx="4" fill="#fff" opacity=".85"/><rect class="g${i}" x="${6 + i * 29}" y="${-17 - (i % 2) * 6}" width="18" height="${15 + (i % 2) * 6}" rx="2"/><rect x="${3 + i * 29}" y="${-34 - (i % 2) * 8}" width="24" height="7" rx="2" fill="#b0764f"/>`,
);
const kitchenShelf = (things) =>
  `${things}<path fill="#b0764f" d="M-6 0H156V8H-6ZM8 8H14V20H8ZM136 8H142V20H136Z"/>`;
const fridge = `<rect x="0" y="-216" width="104" height="216" rx="14" fill="#a8ecd8"/><path stroke="#7fd0ba" stroke-width="4" d="M0 -140H104"/><path stroke="#fff" stroke-width="6" stroke-linecap="round" d="M14 -186V-158M14 -124V-86"/><path fill="#fff" d="M46 -122H80V-88H46Z"/>${at(63, -104, `<path fill="#ff7fa8" d="${HEART_PATH}"/>`, 1.3)}<circle cx="63" cy="-122" r="3.500" fill="#e8566f"/><path fill="#ffe08a" d="M40 -196H62V-174H40Z"/>`;
const soupPot = `<path class="steam rising" stroke-width="3" d="M22 -52q-7 -9 0 -18t0 -18M40 -52q-7 -9 0 -18t0 -18"/><path fill="#e8566f" d="M2 -34H60V-8Q60 0 52 0H10Q2 0 2 -8Z"/><path fill="#ff8a98" d="M-2 -42H64V-34H-2Z"/><circle cx="31" cy="-45" r="4" fill="#ffd166"/><path stroke="#c23a56" stroke-width="5" stroke-linecap="round" d="M-6 -24H2M60 -24H68"/>`;

const kitchenHtml =
  () => `<rect ${FULL} y="112" height="80" fill="#fff0e4"/><path stroke="#f3d3c4" stroke-width="2" d="M${-EDGE} 138H${1200 + EDGE}M${-EDGE} 164H${1200 + EDGE}${many(
    Array.from({ length: 53 }, (_, i) => i * 40 - 450),
    (x) => `M${x} 112V192`,
  )}"/>
  <rect ${FULL} y="198" height="66" fill="#7cc7b8"/>${many(
    Array.from({ length: 24 }, (_, i) => i * 88 - 450),
    (x) =>
      `<rect x="${x + 5}" y="205" width="78" height="52" rx="4" fill="#94d8ca"/><path stroke="#fff6ee" stroke-width="4" stroke-linecap="round" d="M${x + 36} 214H${x + 52}"/>`,
  )}<rect ${FULL} y="190" height="10" fill="#c98d5e"/>
  <rect ${FULL} y="${FLOOR}" height="90" fill="#d98f7a"/><path stroke="#c67a66" stroke-width="3" d="M${-EDGE} 286H${1200 + EDGE}M${-EDGE} 314H${1200 + EDGE}"/>
  ${at(742, 8, nightWindow, 0.86)}${at(-220, 8, nightWindow, 0.86)}${many(
    [
      [548, jars],
      [352, plates],
      [80, jars],
      [1300, plates],
      [-420, plates],
    ],
    ([x, things]) => at(x, 88, kitchenShelf(things)),
  )}
  ${at(200, 190, soupPot, 0.9)}${at(580, 190, soupPot, 0.9)}${at(420, 190, smallPlant, 1.2)}${at(1010, 190, smallPlant, 1.2)}${at(1250, 190, soupPot, 0.9)}${at(1062, FLOOR + 14, fridge)}${at(-20, FLOOR + 14, fridge)}
  <ellipse cx="826" cy="322" rx="262" ry="15" fill="#fff0e4"/><ellipse cx="826" cy="322" rx="232" ry="10" fill="#ffd3c0"/>
  ${lightString(-420, 14, 160, 14, 26)}${lightString(160, 14, 700, 14, 26)}${lightString(980, 14, 1560, 14, 26)}${many([300, 668, 1006, 1400, -120], (x) => at(x, 0, pendantLamp(30)))}`;
