/* Places outside, behind the people. The middle of a picture is x = 838. */
/* What happens on the lawn of a park, one thing for every picture */
const ON_THE_LAWN = {
  kite: () => [[330, 250, kiteBoy(), 1.75]],
  badminton: () => [[230, 256, badminton(), 1.92]],
  swing: () => [[250, 246, swingFamily(), 1.85]],
  taiChi: () => [[300, 256, taiChi(), 2]],
  yoga: () => [[260, 248, yogaClass(), 2.2]],
  picnic: () => [[330, 256, picnicPair(), 1.8]],
  juice: () => [[260, 250, juiceCart(), 1.75]],
  dog: () => [[0, 232, dogRunner()]],
  skates: () => [[0, 226, skater()]],
};

const park = ({
  trees = ['pink', 'gold', 'violet'],
  ground = '#57c9a0',
  path = '#f9d8b8',
  life = ['kite'],
  extra = '',
} = {}) =>
  `${farBuildings(23, 172, 24, 104, 'far-2')}${hill('#6b6fd6', 156, 26)}${hill('#3fa8a6', 168, 12)}${lawn(ground)}${path ? windingPath(path) : ''}
  ${byDepth([
    ...[-380, -250, -90, 30, 130, 400, 470, 620, 700, 860, 930, 1130, 1210, 1330, 1450].map((x, i) => [
      x,
      178 + (i % 3) * 4,
      parkTree(trees[i % trees.length]),
      2.6,
    ]),
    ...[-170, 60, 470, 1160, 1350].map((x, i) => [
      x,
      214 + (i % 2) * 8,
      parkTree(trees[(i + 1) % trees.length]),
      2.6,
    ]),
    ...strollers.filter(([x]) => x > 500).map(([x, y, look]) => [x, y, stroller(look)]),
    [506, 212, lamp(170), 2],
    [628, 206, lamp(170), 2],
    [1080, 226, lamp(170), 2],
    ...life.flatMap((name) => ON_THE_LAWN[name]()),
  ])}
  ${at(-70, 376, parkTree(trees[0]), 3)}${at(1330, 378, parkTree(trees[1]), 3.1)}${many([80, 230, 400, 1110, 1230], (x, i) => at(x, 330 + (i % 2) * 5, flowers, 1.25))}${extra}`;

/** A shop at the side of a square. It stands at depth d; its side wall runs away from us. */
const shop = (d, edge, colour, stripe) => {
  const place = (size) => [770 + edge * size, HORIZON + 162 * size];
  const [x, y] = place(d);
  const [x2, y2] = place(d * 0.72);
  const out = edge < 0 ? -1 : 1;
  const tall = 220;
  return `<path fill="${darker(colour, 0.78)}" d="M${x} ${y}V${y - tall * d}L${x2} ${y2 - tall * d * 0.72}V${y2}Z"/><path fill="#ffdf9e" opacity=".75" d="M${x + (x2 - x) * 0.25} ${y - 40 * d}V${y - 112 * d}L${x + (x2 - x) * 0.75} ${y2 + (y - y2) * 0.25 - 92 * d}V${y2 + (y - y2) * 0.25 - 36 * d}Z"/>
  ${at(
    x,
    y,
    `<g transform="scale(${out} 1)"><rect y="${-tall}" width="460" height="${tall}" fill="${colour}"/><rect y="${-tall}" width="460" height="14" fill="#fff6ee"/><rect x="28" y="-108" width="150" height="80" rx="6" fill="#ffe3a3"/><rect x="204" y="-116" width="66" height="116" rx="6" fill="#ffd07f"/><rect x="298" y="-108" width="140" height="80" rx="6" fill="#ffe3a3"/><g fill="#ffdf9e" opacity=".8"><rect x="40" y="-190" width="34" height="34" rx="4"/><rect x="120" y="-190" width="34" height="34" rx="4"/><rect x="300" y="-190" width="34" height="34" rx="4"/><rect x="380" y="-190" width="34" height="34" rx="4"/></g>${many(
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      (i) =>
        `<path fill="${i % 2 ? '#fff6ee' : stripe}" d="M${i * 46} -142H${i * 46 + 46}V-118Q${i * 46 + 23} -102 ${i * 46} -118Z"/>`,
    )}</g>`,
    d,
  )}`;
};

/* People on the square: far away, and a few a little closer */
const onTheSquare = () => [
  ...[
    [704, 184],
    [716, 184],
    [800, 190],
    [646, 198],
    [842, 204],
    [856, 204],
    [590, 212],
    [926, 218],
  ].map(([x, y], i) => [x, y, stroller(strollers[i][2])]),
  [452, 252, chatting(0, 1)],
  [1130, 246, stand(0, someone(4, { r: ['hold', mug] }), 1, 0).html],
  [70, 268, chatting(5, 3)],
];

const street = (extra = '') => {
  const lamps = [
    [-1, 1],
    [-1, 0.56],
    [-1, 0.32],
    [1, 0.32],
    [1, 0.56],
    [1, 1],
  ].map(([side, d]) => [770 + side * 440 * d, HORIZON + 162 * d, lamp(170), 1.3]);
  return `${farBuildings(53, 178, 60, 150, 'far-2')}${farBuildings(91, 178, 24, 90, 'far-1')}<rect class="pavement" ${FULL} y="174" height="180"/><path fill="none" stroke="#e39cc0" stroke-width="2" opacity=".8" d="${raysTo(770, HORIZON, 176, everyFrom(266, 1274, 28))}${many([0.17, 0.25, 0.37, 0.55, 0.8], (d) => `M${-EDGE} ${(HORIZON + 162 * d).toFixed()}H${1200 + EDGE}`)}"/>
  ${shop(0.2, -700, '#9a7fe0', '#ff9fc6')}${shop(0.2, 640, '#ff9fb0', '#8fa8ff')}${shop(0.35, -700, '#ff9fb8', '#ffb84d')}${shop(0.35, 640, '#8fa8e8', '#ff7fb2')}${shop(0.62, -700, '#8f8ff0', '#ff7fb2')}${shop(0.62, 640, '#f0a0c8', '#5fd0c0')}
  ${byDepth([
    ...lamps,
    [262, 292, parkTree('violet'), 2.1],
    [502, 230, parkTree('pink'), 2.4],
    [1052, 230, parkTree('gold'), 2.4],
    [1340, 292, parkTree('pink'), 2.1],
    ...onTheSquare(),
  ])}${extra}`;
};

/* A family by the water, far from us */
const sandCastle =
  '<path fill="#e8b47c" d="M-46 0L-38 -40H-22L-20 -52H20L22 -40H38L46 0Z"/><path stroke="#fff6ee" stroke-width="4" d="M0 -52V-92"/><path fill="#ff7fa8" d="M0 -92L30 -82 0 -72Z"/>';
const beachGuest = (i, colour) =>
  `<path fill="${colour}" d="M-110 6L-86 -14H96L112 6Z"/>${sit(0, { ...someone(i), arms: resting, bottom: colour }, 1, 0).html}${at(96, 4, parasol, 1)}`;

const beach = (extra = '') =>
  `<path fill="#6fa8d8" d="M${-EDGE} 162Q-300 128 -120 146T160 162ZM980 162Q1080 134 1200 146T1500 162Z"/><rect ${FULL} y="${HORIZON}" height="180" fill="#3f8fd6"/><rect ${FULL} y="${HORIZON}" height="10" fill="#8fd0f0" opacity=".5"/>
  <path stroke="#bfe6ff" stroke-width="1.500" stroke-linecap="round" opacity=".7" d="M60 172H96M300 176H330M560 170H590M700 174H724M880 171H910M1010 175H1040M-120 174H-80M1240 173H1276"/><path stroke="#bfe6ff" stroke-width="3" stroke-linecap="round" opacity=".6" d="M20 196H90M250 204H320M480 192H550M640 206H710M930 198H1010M1120 206H1190M-180 200H-90M1330 198H1420"/>
  ${at(470, 168, boat, 0.3)}${at(690, 166, boat, 0.22)}${at(960, 170, boat, 0.34)}${at(330, 192, boat, 0.8)}
  ${many(
    [
      [600, 200, '#ffb84d'],
      [628, 196, '#ff7fa8'],
      [1080, 196, '#8fe0c8'],
      [180, 206, '#ffd166'],
    ],
    ([x, y, colour]) =>
      `<g class="hop"><circle cx="${x}" cy="${y - 6}" r="5" fill="#e9b08a"/><path fill="#4a2f2a" d="M${x - 5.5} ${y - 6}a5.500 5.500 0 0 1 11 0Z"/><ellipse cx="${x}" cy="${y}" rx="10" ry="3" fill="none" stroke="${colour}" stroke-width="3"/></g>`,
  )}
  <path fill="#e8c08f" d="M${-EDGE} 346V222Q100 200 500 216T1200 210 1700 214V346Z"/><path fill="#ffdcae" d="M${-EDGE} 346V230Q100 206 500 224T1200 217 1700 222V346Z"/><path fill="none" stroke="#fff" stroke-width="4" opacity=".85" d="M${-EDGE} 221Q100 199 500 215T1200 209 1700 213"/>
  <path fill="none" stroke="#f0c493" stroke-width="3" stroke-linecap="round" opacity=".8" d="M560 262Q700 252 840 262M900 284Q1040 272 1180 286M200 300Q340 288 460 302M-200 286Q-60 274 60 288M1240 266Q1360 256 1480 268"/>
  ${byDepth([
    [556, 230, chatting(3, 0)],
    [1096, 232, stand(0, someone(2, { l: ['up'] }), 1, 0).html],
    [700, 226, stand(0, someone(1, { r: ['up'] }), 1, 0).html],
    [420, 246, beachGuest(4, '#ff9fc6'), 0.95],
    [170, 262, beachGuest(3, '#8fd0f0'), 0.95],
    [1190, 248, beachGuest(5, '#ffd166'), 0.95],
    [640, 244, sandCastle],
    [600, 246, stand(0, someone(5, { isShort: true, l: ['out'], r: ['out'] }), 0.62, 0).html],
    [320, 236, palm, 2.1],
    [1010, 226, palm, 1.9],
  ])}${at(10, 338, palm, 1.75)}${at(1290, 340, palm, 1.8)}${extra}`;

const night = () => `${skyStars()}${moon(330, 60, 26)}`;
