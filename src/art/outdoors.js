/* Scenes outside: the Slow Cafe in a winter park, the beach, the park, a roof under the stars and the river road. */
const flowers = [0, 14, 28, 42, 56]
  .map(
    (x, i) =>
      `<path stroke="#57c9a0" stroke-width="3" d="M${x} 0V-14"/><circle class="g${i % 5}" cx="${x}" cy="-18" r="6"/>`,
  )
  .join('');

const cafe = `<path fill="url(#wall-skin)" d="M0 0V-150H230V0Z"/><path class="marquee b0" d="M0 0V-150H230V0"/><path class="marquee b1" stroke-dashoffset="6" d="M0 0V-150H230V0"/>
  <rect x="18" y="-92" width="120" height="66" rx="6" fill="#ffe3a3"/><rect x="156" y="-96" width="54" height="96" rx="6" fill="#ffd07f"/>
  <path fill="#7a3a6b" d="M34 -26V-50H48V-26ZM104 -26V-58Q112 -66 120 -58V-26ZM18 -30H138V-24H18Z"/><circle cx="76" cy="-78" r="9" fill="#fff"/><path stroke="#7a3a6b" stroke-width="2" d="M76 -92V-86"/>
  ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path fill="${i % 2 ? '#fff6ee' : '#ff7fb2'}" d="M${i * 34 - 4} -112H${i * 34 + 30}V-96Q${i * 34 + 13} -84 ${i * 34 - 4} -96Z"/>`).join('')}
  <text class="sign gold-sign" x="115" y="-124">SLOW CAFE</text>`;

const palm = `<path fill="none" stroke="#7a4a7e" stroke-width="13" stroke-linecap="round" d="M0 0Q18 -70 4 -150"/><g fill="none" stroke="#2fa59a" stroke-width="13" stroke-linecap="round"><path d="M4 -152Q-34 -186 -66 -150M4 -152Q-30 -150 -48 -112M4 -152Q44 -190 78 -150M4 -152Q38 -148 54 -108M4 -152Q4 -186 30 -200"/></g>`;
const boat = `<path fill="#fff6ee" d="M0 -10H70L58 6H12Z"/><path fill="#ff9fc6" d="M34 -14V-70L64 -14Z"/><path fill="#ffdf9e" d="M30 -14V-60L6 -14Z"/>`;
const hill = (color, y, wave) => {
  let d = `M${-EDGE} 340V${y}`;
  for (let x = -EDGE; x < 1200 + EDGE; x += 340) d += `q170 ${-wave} 340 0`;
  return `<path fill="${color}" d="${d}V340Z"/>`;
};
const picnic = `<path fill="#ff7fb2" d="M0 0L22 -20H132L154 0Z"/><path fill="#fff" opacity=".45" d="M36 0L52 -20H66L54 0ZM88 0L90 -20H104L106 0Z"/><path fill="#d98a4e" d="M50 -10V-34H92V-10Z"/><path fill="none" stroke="#d98a4e" stroke-width="4" d="M56 -34Q71 -58 86 -34"/><circle cx="112" cy="-16" r="8" fill="#ff6f6f"/>`;
/* A small concert by the sea: candles and roses around a wooden stage */
const beachCandle =
  '<path fill="#fff6ee" d="M-5 0V-18H5V0Z"/><path class="fire" fill="#ffd166" d="M0 -32Q7 -23 0 -19 -7 -23 0 -32Z"/><circle cy="-24" r="15" fill="#ffd166" opacity=".18"/>';
const roses = `<path fill="#2f8f76" d="M-44 0Q-52 -26 -28 -30 -18 -48 4 -40 28 -48 32 -28 52 -24 44 0Z"/>${many(
  [
    [-28, -14],
    [-10, -28],
    [10, -14],
    [28, -20],
    [-8, -8],
    [10, -34],
  ],
  ([x, y], i) =>
    `<circle cx="${x}" cy="${y}" r="8" fill="${i % 2 ? '#ff8a98' : '#d92b47'}"/><path fill="none" stroke="#fff" stroke-width="1.400" opacity=".6" d="M${x - 3} ${y}q3 -5 6 0 -2 5 -5 2"/>`,
)}`;
const seaHtml = () => {
  const random = seededRandom(31);
  const waves = Array.from({ length: 70 }, (_, i) => {
    const y = 168 + random() * 84;
    return `<rect class="ripple g${i % 5}" x="${(random() * 2100 - 450).toFixed()}" y="${y.toFixed()}" width="${(12 + (y - 160) * random()).toFixed()}" height="2.5" rx="1"/>`;
  });
  return `${farBuildings(17, 166, 14, 62, 'far-1')}<rect ${FULL} y="164" height="180" fill="#2a56a8"/><circle cx="905" cy="66" r="30" fill="#fff1b8"/><circle cx="905" cy="66" r="54" fill="#fff1b8" opacity=".18"/><path fill="#fff3da" opacity=".35" d="M885 164H925L985 262H825Z"/>${waves.join('')}
  ${at(420, 200, boat, 0.8)}${at(170, 190, boat, 0.6)}
  <path fill="#ffc9a3" d="M${-EDGE} 340V262Q100 226 500 250T1200 246 1700 250V340Z"/><path fill="none" stroke="#fff" stroke-width="5" opacity=".7" d="M${-EDGE} 260Q100 224 500 248T1200 244 1700 248"/>
  ${at(300, 290, palm, 1.1)}${at(1130, 292, palm, 1.15)}${at(-120, 290, palm, 1.2)}${at(1420, 290, palm)}
  ${lightString(312, 128, 570, 160, 40)}${lightString(570, 160, 1134, 124, 60)}${at(570, 296, lamp(140))}
  <path fill="#d9976a" d="M606 284H1062L1096 328H572Z"/><path stroke="#c07f55" stroke-width="2" d="M599 293H1069M592 302H1076M584 312H1084"/><path fill="#a8643f" d="M572 328H1096V336H572Z"/><path class="marquee b1" d="M578 332H1092"/>
  ${many([590, 612, 1044, 1066, 1086], (x, i) => at(x, 316 + (i % 2) * 6, beachCandle, 1 + (i % 2) * 0.3))}${at(500, 318, roses)}${at(1140, 320, roses)}${at(220, 316, roses)}`;
};

const kite = `<path fill="#ff7fb2" d="M0 -30L22 0 0 34 -22 0Z"/><path fill="#ffdf9e" d="M0 -30L22 0H0ZM0 34L-22 0H0Z"/><path fill="none" stroke="#fff" stroke-width="2" d="M0 34Q-16 70 10 100T0 160"/>`;
const swing = `<path fill="none" stroke="#fff6ee" stroke-width="7" stroke-linecap="round" d="M0 0L22 -130H130L152 0"/><path fill="none" stroke="#fff6ee" stroke-width="2.5" d="M56 -130V-34M96 -130V-34"/><rect x="48" y="-36" width="56" height="7" rx="3" fill="#ffd166"/>`;
const parkHtml =
  () => `${farBuildings(23, 200, 30, 120, 'far-2')}${hill('#6b6fd6', 210, 70)}${hill('#3fa8a6', 244, 46)}${hill('#57c9a0', 276, 26)}
  ${many(
    [
      [90, 'pink'],
      [300, 'gold'],
      [560, 'violet'],
      [1130, 'pink'],
      [1330, 'gold'],
      [-130, 'violet'],
      [1530, 'pink'],
      [-330, 'gold'],
    ],
    ([x, tone]) => at(x, 268, tree(tone), 1.3),
  )}
  <path fill="#f4cba8" d="M${-EDGE} 304Q300 292 760 304T1650 300V332Q1200 340 760 334T${-EDGE} 334Z"/><path fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="26 22" opacity=".8" d="M${-EDGE} 319Q300 308 760 319T1650 316"/>
  ${at(960, 284, swing)}${at(380, 292, picnic, 0.8)}${many([600, 900, 1040, 220, 40, 1220], (x, i) => at(x, 292 + (i % 2) * 6, flowers, 0.85))}
  ${lightString(560, 170, 1130, 166, 60)}${lightString(90, 166, 560, 170, 60)}${at(620, 70, kite, 0.8)}${at(1050, 60, kite, 0.7)}`;

/* A park in winter: snow on everything, camellias in bloom, and the cafe between the trees */
const pine = `<path fill="#7a4a5e" d="M-7 0V-26H7V0Z"/>${many([0, 1, 2], (i) => `<g transform="translate(0 ${-20 - i * 36}) scale(${1 - i * 0.22})"><path fill="#2f8f86" d="M-56 0Q-20 -20 0 -66 20 -20 56 0 28 10 0 4 -28 10 -56 0Z"/><path fill="#fff" d="M0 -66Q-12 -36 -32 -18 -18 -24 -10 -16 0 -26 10 -16 18 -24 32 -18 12 -36 0 -66Z"/></g>`)}
  ${many(
    [
      [-24, -26],
      [8, -22],
      [30, -28],
      [-12, -62],
      [16, -58],
      [0, -92],
    ],
    ([x, y], i) => `<circle class="g${i % 5}" cx="${x}" cy="${y}" r="4"/>`,
  )}<path fill="#ffd166" d="M0 -152L4 -142 14 -141 6 -134 9 -124 0 -130 -9 -124 -6 -134 -14 -141 -4 -142Z"/>`;
const snowTree = `<path fill="none" stroke="#7a5470" stroke-linecap="round" stroke-width="13" d="M0 0V-70"/><path fill="none" stroke="#7a5470" stroke-width="7" stroke-linecap="round" d="M0 -60Q-6 -90 -40 -108M0 -64Q8 -96 38 -112M0 -60V-124M-20 -96L-28 -128M20 -98L20 -134"/>
  <g fill="#fff"><circle cx="-40" cy="-112" r="22"/><circle cx="-18" cy="-136" r="25"/><circle cx="16" cy="-140" r="26"/><circle cx="42" cy="-114" r="22"/><circle cx="2" cy="-110" r="22"/></g><g fill="#d5e0ff"><circle cx="-34" cy="-102" r="12"/><circle cx="8" cy="-104" r="13"/><circle cx="38" cy="-102" r="11"/></g>`;
const camellias = `<path fill="#2f8f86" d="M-52 0Q-60 -30 -32 -34 -22 -54 2 -46 26 -56 36 -34 60 -30 52 0Z"/><path fill="#fff" d="M-42 -30Q-30 -36 -28 -36 -18 -54 2 -46 26 -56 34 -36 14 -42 2 -34 -16 -42 -42 -30Z"/>${many(
  [
    [-34, -14],
    [-12, -24],
    [10, -12],
    [32, -20],
    [-14, -5],
    [40, -5],
  ],
  ([x, y], i) =>
    `<circle cx="${x}" cy="${y}" r="8" fill="${i % 2 ? '#ff8fbd' : '#f0506e'}"/><circle cx="${x}" cy="${y}" r="3" fill="#ffe08a"/>`,
)}`;
const robin = `<path stroke="#7a4a3e" stroke-width="1.800" d="M-2 0V-7M4 0V-7"/><path fill="#8a6a86" d="M-24 -12L-10 -16Q-8 -28 4 -28 16 -28 15 -17 13 -5 1 -5 -9 -5 -13 -11Z"/><path fill="#ff7a5c" d="M15 -19Q14 -6 2 -6 -2 -14 6 -20Z"/><path fill="#ffc34d" d="M14 -23L22 -20 14 -18Z"/><circle cx="8" cy="-22" r="1.800" fill="#2a1a38"/><path fill="#6d4f6c" d="M-11 -14Q-2 -20 3 -13 -2 -7 -11 -14Z"/>`;
const flyingBird = `<g class="flap"><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M-15 -7Q-6 -12 0 0 6 -12 15 -7"/></g>`;
const snowman = `<circle cy="-24" r="25" fill="#fff"/><circle cy="-62" r="17" fill="#fff"/><path fill="none" stroke="#7a4a5e" stroke-width="4" stroke-linecap="round" d="M-22 -32L-42 -46M22 -32L42 -48"/><path fill="none" stroke="#ff7fb2" stroke-width="8" stroke-linecap="round" d="M-14 -48Q0 -40 14 -48M8 -45L12 -28"/><path fill="#ff9a4d" d="M0 -62L17 -58 0 -56Z"/><g fill="#3a2350"><circle cx="-6" cy="-66" r="2.200"/><circle cx="6" cy="-66" r="2.200"/><circle cy="-28" r="2.500"/><circle cy="-17" r="2.500"/></g><path fill="#5c78c4" d="M-20 -76H20V-71H-20ZM-12 -76V-94H12V-76Z"/>`;
const snowyCafe = `<path class="steam" stroke-width="6" d="M196 -186q-12 -14 0 -28t0 -28"/><path fill="#8a3f6d" d="M184 -148V-182H208V-148Z"/><path fill="#fff" d="M180 -178Q196 -192 212 -178V-174H180Z"/>${cafe}
  <path fill="#fff" d="M-12 -146Q-8 -164 20 -160 60 -172 110 -162 170 -172 208 -160 240 -164 242 -146 234 -134 222 -146 208 -132 194 -146 150 -140 110 -146 60 -138 34 -146 20 -132 8 -146 -4 -136 -12 -146Z"/><path fill="#fff" d="M-10 0Q40 -14 100 -3 180 -14 240 0V6H-10Z"/>`;

const winterHtml =
  () => `${farBuildings(53, 200, 24, 90, 'far-2')}${hill('#a9b8ee', 206, 60)}${hill('#cbd6fa', 232, 44)}${many([-380, -210, -60, 170, 330, 500, 700, 850, 1190, 1340, 1500], (x, i) => at(x, 236, i % 2 ? pine : snowTree, 0.72))}
  ${hill('#eaf0ff', 262, 26)}<path fill="#fff" d="M${-EDGE} 340V292Q0 272 420 288T1200 284 1700 288V340Z"/>
  ${at(884, 274, snowyCafe)}${many(
    [
      [100, pine, 1.15],
      [290, snowTree, 1.2],
      [560, pine, 1.1],
      [1190, snowTree, 1.25],
      [-120, snowTree, 1.2],
      [-310, pine, 1.2],
      [1400, pine, 1.2],
      [1580, snowTree, 1.1],
    ],
    ([x, tree, size]) => at(x, 284, tree, size),
  )}
  ${lightString(100, 128, 560, 134, 70)}${lightString(560, 134, 886, 130, 46)}${lightString(-310, 124, 100, 128, 60)}${lightString(1112, 130, 1400, 124, 44)}${lightString(1400, 124, 1700, 130, 50)}
  <ellipse cx="736" cy="320" rx="150" ry="13" fill="#b79be8"/><ellipse cx="736" cy="320" rx="126" ry="9" fill="#d6c2f7"/>
  ${at(420, 310, snowman)}${many([210, 530, 880, 1150, -40, 1330, 1500, -260], (x, i) => at(x, 312 + (i % 2) * 8, camellias, 0.85))}
  ${many(
    [
      [330, 322],
      [452, 330],
      [950, 322],
      [1010, 330],
    ],
    ([x, y], i) =>
      at(x, y, `<g class="hop" style="animation-delay:-${i * 0.7}s">${robin}</g>`, i % 2 ? 1 : 1.2),
  )}${at(960, 112, robin)}
  ${many(
    [
      [640, 56],
      [690, 36],
      [736, 62],
      [300, 60],
      [350, 42],
      [1230, 50],
    ],
    ([x, y]) => at(x, y, flyingBird),
  )}`;

/* A roof high above the city, with a telescope */
const telescope = `<path fill="none" stroke="#fff6ee" stroke-width="5" stroke-linecap="round" d="M0 -60L-24 0M0 -60V0M0 -60L24 0"/><g transform="rotate(-32 0 -64)"><rect x="-34" y="-74" width="62" height="19" rx="5" fill="#ff9fc6"/><rect x="26" y="-78" width="22" height="27" rx="5" fill="#ffd166"/><rect x="-46" y="-70" width="14" height="11" rx="3" fill="#8feae2"/></g>`;
const skyStars = () => {
  const random = seededRandom(77);
  return Array.from(
    { length: 60 },
    () =>
      `<circle cx="${(random() * 2100 - 450).toFixed()}" cy="${(random() * 130).toFixed()}" r="${(0.8 + random() * 1.8).toFixed(1)}" fill="#fff"/>`,
  ).join('');
};
const roofHtml =
  () => `${skyStars()}<path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" d="M930 30L1000 8"/><circle cx="930" cy="30" r="4" fill="#fff"/><circle cx="600" cy="54" r="26" fill="#fff1b8"/><circle cx="600" cy="54" r="46" fill="#fff1b8" opacity=".18"/>
  ${farBuildings(61, FLOOR, 30, 110, 'far-2')}${farBuildings(13, FLOOR, 14, 66, 'far-1')}
  <path class="rail" d="M${-EDGE} 212H${1200 + EDGE}M${-EDGE} 236H${1200 + EDGE}${many(
    Array.from({ length: 36 }, (_, i) => i * 60 - 450),
    (x) => `M${x} 212V${FLOOR}`,
  )}"/>
  <rect ${FULL} y="${FLOOR}" height="90" fill="#4a3a8c"/><path stroke="#5d4ca6" stroke-width="3" d="M${-EDGE} 286H${1200 + EDGE}M${-EDGE} 314H${1200 + EDGE}"/>
  ${lampRow([-260, 40, 540, 1060, 1420], FLOOR + 6, 170)}<ellipse cx="790" cy="312" rx="230" ry="20" fill="#ffb8a0"/><ellipse cx="790" cy="312" rx="196" ry="14" fill="#ffd9c6"/>
  ${at(1000, 306, telescope)}${at(320, 300, telescope)}${many([590, 180, 1180], (x) => at(x, 318, flowers))}${at(100, 304, cat)}`;

/* The river road at sunset, under the blossom trees */
const rideHtml = () => {
  const random = seededRandom(37);
  const glints = Array.from(
    { length: 40 },
    (_, i) =>
      `<rect class="ripple g${i % 5}" x="${(random() * 2100 - 450).toFixed()}" y="${(186 + random() * 46).toFixed()}" width="${(14 + random() * 44).toFixed()}" height="2.5" rx="1"/>`,
  );
  return `${farBuildings(71, 180, 24, 110, 'far-2')}${farBuildings(5, 180, 12, 60, 'far-1')}<rect ${FULL} y="178" height="70" fill="#5a63c8"/>${glints.join('')}
  <path fill="none" stroke="#fff0f6" stroke-width="6" d="M${-EDGE} 178H${1200 + EDGE}M160 178Q340 40 520 178M520 178Q700 40 880 178M880 178Q1060 40 1240 178"/>
  <rect ${FULL} y="240" height="110" fill="#57c9a0"/>${many([-330, -90, 150, 390, 610, 1030, 1270, 1510], (x, i) => at(x, 262, tree(i % 3 ? 'pink' : 'violet'), 1.35))}
  <rect class="pavement" ${FULL} y="272" height="70"/><path class="lane-marks moving" d="M${-EDGE} 322H${1200 + EDGE}"/>${many([40, 260, 500, 1080, 1290], (x) => at(x, 270, flowers))}`;
};
