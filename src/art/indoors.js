/* Scenes inside: her study, a film night, her mirror, a yoga studio and the little stage. */
const bookshelf = `<rect x="0" y="-190" width="130" height="190" rx="6" fill="#6d3f96"/>${many([-134, -78, -22], (y) => `<rect x="8" y="${y - 48}" width="114" height="48" fill="#4c2a78"/>${many([0, 1, 2, 3, 4, 5, 6], (i) => `<rect class="g${(i - y) % 5}" x="${14 + i * 14}" y="${y - 28 - ((i * 7) % 14)}" width="10" height="${28 + ((i * 7) % 14)}" rx="2"/>`)}`)}`;
const hangingPlant = `<path stroke="#fff6ee" stroke-width="2" d="M0 0V54"/><path fill="#ff9a76" d="M-16 54H16L10 76H-10Z"/><path fill="none" stroke="#57c9a0" stroke-width="6" stroke-linecap="round" d="M-10 56Q-28 70 -24 100M0 56Q-4 84 2 112M10 56Q28 70 22 94"/>`;

const curtain = (flip) =>
  `<g transform="scale(${flip} 1)"><path fill="#d6407f" d="M0 0H120Q100 120 40 160 60 200 50 262H0Z"/><path fill="none" stroke="#a82a66" stroke-width="5" d="M24 0Q24 100 14 160V262M56 0Q52 100 28 158 38 200 34 262M90 0Q78 100 38 156"/><path fill="#ffd166" d="M0 152H48V164H0Z"/></g>`;

const roomHtml =
  () => `${farBuildings(53, FLOOR, 60, 190, 'far-2')}${farBuildings(91, FLOOR, 24, 110, 'far-1')}
  <g class="frame"><path d="M${-EDGE} 40H${1200 + EDGE}M${-EDGE} 120H${1200 + EDGE}${many([-440, -240, -40, 160, 360, 560, 760, 960, 1160, 1360, 1560], (x) => `M${x} 40V${FLOOR}`)}"/></g>
  ${many([-440, -40, 360, 760, 1160], (x, i, all) => (all[i + 1] ? lightString(x, 44, all[i + 1], 44, 44) : ''))}
  <rect ${FULL} y="${FLOOR}" height="90" fill="#7d4a94"/><path stroke="#6a3b83" stroke-width="3" d="M${-EDGE} 282H${1200 + EDGE}M${-EDGE} 308H${1200 + EDGE}"/>
  <ellipse cx="780" cy="306" rx="230" ry="20" fill="#ff9fc6"/><ellipse cx="780" cy="306" rx="190" ry="14" fill="#ffc3da"/>
  ${at(200, FLOOR + 8, bookshelf)}${at(985, FLOOR + 8, bookshelf)}${at(-240, FLOOR + 8, bookshelf)}${at(1400, FLOOR + 8, bookshelf)}${many([460, 900, 60, 1260], (x) => at(x, 40, hangingPlant))}
  ${at(560, FLOOR + 40, lamp(170))}${at(500, FLOOR + 34, cat, 1.1)}`;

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

const stageHtml =
  () => `${farBuildings(53, FLOOR, 60, 170, 'far-2')}${farBuildings(91, FLOOR, 24, 100, 'far-1')}
  ${many(
    [
      [60, 'violet'],
      [260, 'pink'],
      [1340, 'pink'],
      [-150, 'gold'],
      [1500, 'violet'],
    ],
    ([x, tone]) => at(x, FLOOR + 4, tree(tone), 1.25),
  )}
  ${lampRow([-320, -40, 160, 400], FLOOR + 4, 134)}${lampRow([1290, 1440, 1660], FLOOR + 4, 134)}
  <rect class="pavement" ${FULL} y="${FLOOR}" height="90"/><path fill="#5a2a80" d="M480 0H1190V${FLOOR}H480Z"/>
  <path fill="#fff1b8" opacity=".2" d="M760 0H860L980 ${FLOOR}H640Z"/>${many([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], (i) => `<path fill="${i % 2 ? '#d6407f' : '#ff6fa8'}" d="M${480 + i * 71} 0h71v30q-35 26 -71 0Z"/>`)}
  ${at(480, 0, curtain(1))}${at(1190, 0, curtain(-1))}${lightString(500, 40, 835, 40, 60)}${lightString(835, 40, 1170, 40, 60)}
  <path fill="#ffb27a" d="M450 ${FLOOR}H1220V${FLOOR + 40}H450Z"/><path fill="#e08a5c" d="M450 ${FLOOR + 40}H1220V${FLOOR + 62}H450Z"/><path class="marquee b1" d="M460 ${FLOOR + 51}H1212"/><path class="marquee b0" stroke-dashoffset="6" d="M460 ${FLOOR + 51}H1212"/>
  ${at(610, FLOOR + 30, flowers)}${at(1010, FLOOR + 30, flowers)}`;
