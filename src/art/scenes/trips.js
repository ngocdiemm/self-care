/* Far away places: Guangzhou by the Pearl River and in its old streets, Japan with its shrines, trains and hot springs. */

/** The Canton Tower: a net of steel with a narrow waist, 215 tall. */
const cantonTower = (() => {
  const wide = (y) => 9 + 24 * ((y + 128) / 128) ** 2 * (y > -128 ? 1 : 0.62);
  const rows = Array.from({ length: 11 }, (_, i) => -i * 18);
  const colours = ['#ff9fc6', '#ffd166', '#8feae2', '#a8cfff', '#d3bcff'];
  const net = many(rows.slice(0, -1), (y, i) => {
    const [a, b] = [wide(y).toFixed(1), wide(y - 18).toFixed(1)];
    return `<path fill="${colours[i % 5]}" fill-opacity=".3" stroke="${colours[i % 5]}" stroke-width="2" d="M-${a} ${y}L${b} ${y - 18}H-${b}L${a} ${y}Z"/>`;
  });
  return `<path stroke="#fff" stroke-width="2.500" d="M0 -180V-215"/>${net}<circle class="b0" cy="-215" r="4" fill="#ff7fa8"/>`;
})();

const riverBoat = `<path fill="#fff6ee" d="M-70 -14H76L60 6H-54Z"/><path fill="#ff7f8f" d="M-66 -4H70L66 0H-62Z"/><path fill="#ffe3a3" d="M-46 -34H46V-14H-46ZM-32 -50H28V-34H-32Z"/><path stroke="#c9407f" stroke-width="4" d="M-52 -34H52M-38 -50H34"/><path stroke="#c98a5e" stroke-width="3" d="M-28 -34V-14M-8 -34V-14M12 -34V-14M32 -34V-14"/>`;

const pearlRiver = () =>
  `${skyStars()}${farBuildings(71, 204, 40, 128, 'far-2')}${farBuildings(29, 206, 20, 74, 'far-1')}${at(1064, 206, cantonTower)}
  <rect ${FULL} y="204" height="70" fill="#2f3f9c"/><path stroke-width="3" stroke-linecap="round" opacity=".7" stroke="#ff9fc6" d="M80 220H150M420 232H500M1000 222H1090M-200 226H-120M1300 230H1380"/><path stroke-width="3" stroke-linecap="round" opacity=".7" stroke="#ffd166" d="M220 240H290M600 220H660M1036 238H1120M-80 244H-20"/>
  ${at(330, 236, riverBoat, 1.1)}${at(590, 218, riverBoat, 0.5)}
  <rect class="pavement" ${FULL} y="262" height="90"/><path class="rail" d="M${-EDGE} 232H${1200 + EDGE}M${-EDGE} 248H${1200 + EDGE}${many(everyFrom(-480, 1680, 48), (x) => `M${x} 232V266`)}"/>
  ${lampRow([-300, 0, 300, 600, 1130, 1420], 270, 150)}${at(120, 330, parkTree('pink'), 2)}${at(1290, 334, parkTree('gold'), 2)}`;

/** A house with an arcade over the pavement, as in the old streets of Guangzhou. 150 wide, 220 tall. */
const arcadeHouse = (colour, sign) =>
  `<path fill="${colour}" d="M0 -84V-206H36Q75 -236 114 -206H150V-84Z"/><path fill="#fff6ee" d="M-3 -210H36Q75 -242 114 -210H153V-202H114Q75 -232 36 -202H-3ZM-3 -92H153V-82H-3Z"/><path fill="${darker(colour, 0.6)}" d="M14 0V-60Q14 -80 34 -82H116Q136 -80 136 -60V0Z"/><path fill="#ffdf9e" opacity=".85" d="M34 0V-52H70V0ZM80 -18V-56H122V-18Z"/><path fill="${darker(colour, 0.9)}" d="M0 0V-84H14V0ZM136 0V-84H150V0Z"/>
  ${many([22, 62, 102], (x) => `<path fill="#ffe9b8" d="M${x} -112V-164Q${x + 13} -178 ${x + 26} -164V-112Z"/><path stroke="#5f9f92" stroke-width="3" d="M${x + 13} -170V-112M${x} -140H${x + 26}"/>`)}${sign ? `<rect x="40" y="-108" width="70" height="20" rx="4" fill="#b8323f"/>${word(75, -93, sign, 13, '#ffe9b8')}` : ''}`;

const oldGuangzhou = () =>
  `${farBuildings(47, 200, 40, 110, 'far-2')}<rect class="pavement" ${FULL} y="258" height="92"/><path fill="none" stroke="#e39cc0" stroke-width="2" opacity=".7" d="${raysTo(838, HORIZON, 260, everyFrom(-400, 2000, 70))}"/>
  ${many(
    [
      ['#f0a8a0', ''],
      ['#8fc8b8', ''],
      ['#f5cf8f', 'TEA'],
      ['#e89aa8', ''],
      ['#9fb8e8', 'SWEETS'],
      ['#f5cf8f', ''],
      ['#8fc8b8', 'NOODLES'],
      ['#f0a8a0', ''],
      ['#c9a7e8', 'BOOKS'],
      ['#f5cf8f', ''],
      ['#8fc8b8', ''],
    ],
    ([colour, sign], i) => at(-320 + i * 154, 264, arcadeHouse(colour, sign)),
  )}
  ${lightString(-100, 60, 540, 60, 40)}${lightString(540, 60, 1140, 60, 40)}
  ${byDepth([
    [380, 276, chatting(0, 3), 0.85],
    [220, 270, stand(0, someone(4, { r: ['hold', mug] }), 1, 0).html, 0.85],
    [1190, 274, stand(0, someone(1, { l: ['out'] }), 1, 0).html, 0.85],
  ])}
  ${at(60, 344, parkTree('pink'), 2.2)}${at(1330, 344, parkTree('gold'), 2.2)}`;

/** Bamboo baskets with little dumplings. */
const dimSum = (n = 1) =>
  `${many(
    Array.from({ length: n }, (_, i) => -i * 17),
    (y) =>
      `<path fill="#d9a066" d="M-34 ${y - 16}H34V${y}H-34Z"/><path stroke="#b5793f" stroke-width="2.500" d="M-34 ${y - 5}H34M-34 ${y - 12}H34"/>`,
  )}<ellipse cy="${-n * 17}" rx="34" ry="8" fill="#f0c48a"/><g fill="#fff"><circle cx="-16" cy="${-n * 17 - 4}" r="9"/><circle cx="2" cy="${-n * 17 - 1}" r="9"/><circle cx="18" cy="${-n * 17 - 5}" r="9"/></g><g fill="#ffb08a"><circle cx="-16" cy="${-n * 17 - 8}" r="2.500"/><circle cx="2" cy="${-n * 17 - 5}" r="2.500"/><circle cx="18" cy="${-n * 17 - 9}" r="2.500"/></g>${steam(-6, -n * 17 - 18)}`;

const teaPot =
  '<path fill="none" stroke="#b8505f" stroke-width="5" d="M24 -26Q42 -26 38 -8L24 -6"/><path fill="#e8707f" d="M-24 -4Q-30 -34 0 -36 30 -34 24 -4Q0 2 -24 -4ZM-24 -20L-42 -34 -38 -38 -20 -28Z"/><path fill="#b8505f" d="M-12 -34Q0 -44 12 -34Z"/><circle cy="-43" r="4" fill="#b8505f"/>';

/** Mount Fuji, 460 wide, its foot at y = 0. */
const fuji =
  '<path fill="#6f86d6" d="M-230 0Q-90 -40 -34 -150H34Q90 -40 230 0Z"/><path fill="#fff" d="M-34 -150H34Q46 -122 60 -100L40 -112 26 -92 8 -110 -8 -90 -24 -110 -40 -94 -60 -100Q-46 -122 -34 -150Z"/>';

/** A red gate, 130 wide and 140 tall. */
const torii =
  '<path fill="#d9402f" d="M-50 0L-44 -122H-30L-34 0ZM50 0L44 -122H30L34 0ZM-58 -96H58V-84H-58Z"/><path fill="#2f2540" d="M-54 -8H-30V0H-54ZM54 -8H30V0H54ZM-74 -142Q0 -126 74 -142L70 -128Q0 -114 -70 -128Z"/><path fill="#d9402f" d="M-66 -128Q0 -114 66 -128L64 -118Q0 -106 -64 -118Z"/><path fill="#2f2540" d="M-8 -118H8V-94H-8Z"/>';

/** An old wooden house with paper windows. 170 wide, 150 tall. */
const woodenHouse = (cloth = '#5b6fc0') =>
  `<path fill="#8a5a48" d="M0 0V-100H170V0Z"/><path fill="#4a4568" d="M-16 -96L10 -150H160L186 -96ZM-12 -70L4 -84H166L182 -70Z"/><path fill="#ffe9b8" d="M12 -14V-62H70V-14Z"/><path stroke="#6b4236" stroke-width="3" d="M26 -62V-14M41 -62V-14M56 -62V-14M12 -38H70"/><path fill="#5f3a30" d="M90 0V-66H152V0Z"/><path fill="${cloth}" d="M88 -68H108V-36H88ZM111 -68H131V-36H111ZM134 -68H154V-36H134Z"/>${at(78, -40, lantern('#ffb08a'), 0.45)}`;

const japanLand = () =>
  `${at(960, 190, fuji, 1.05)}${hill('#8fa8e0', 172, 20)}${hill('#7fc0a8', 186, 14)}${lawn('#8fd0a8')}${windingPath('#f3e0cc')}`;
const cherryTrees = (spots) => byDepth(spots.map(([x, y, size]) => [x, y, parkTree('pink'), size]));

const shrine = () =>
  `${japanLand()}${cherryTrees([
    [-260, 196, 2.8],
    [60, 200, 2.7],
    [440, 194, 2.7],
    [1140, 198, 2.7],
    [1330, 206, 2.7],
  ])}
  ${at(600, 206, torii, 0.42)}${at(590, 226, torii, 0.62)}${at(560, 256, torii, 0.95)}
  ${at(120, 268, woodenHouse(), 1.05)}${at(-120, 262, woodenHouse('#c9407f'))}
  ${byDepth([[400, 262, chatting(4, 1), 0.85]])}${at(30, 350, parkTree('pink'), 2.6)}${at(1290, 352, parkTree('pink'), 2.6)}`;

const kyotoStreet = () =>
  `${hill('#8f9fe0', 168, 26)}${hill('#a88fd0', 184, 14)}<rect ${FULL} y="256" height="94" fill="#d9c0b8"/><path stroke="#c0a49c" stroke-width="2" d="${raysTo(838, HORIZON, 258, everyFrom(-400, 2000, 60))}"/>
  ${many([-240, -40, 160, 360, 560, 760, 960, 1160, 1360], (x, i) => at(x, 264, woodenHouse(['#5b6fc0', '#c9407f', '#3f8f7c'][i % 3]), 1.12))}
  ${byDepth([
    [300, 280, chatting(2, 0), 0.8],
    [90, 276, stand(0, someone(3, { r: ['hold', mug] }), 1, 0).html, 0.8],
  ])}${at(500, 300, lamp(150))}${at(1140, 300, lamp(150))}${at(-10, 350, parkTree('pink'), 2.4)}${at(1320, 350, parkTree('pink'), 2.4)}`;

/** A fast train that comes from the right; its nose is at x = 0. */
const fastTrain = `<path fill="#fff" d="M0 -22Q50 -74 150 -92H1100V0H24Q-4 -4 0 -22Z"/><path fill="#4f7fd6" d="M4 -28L30 -44H1100V-34H20Z"/><path fill="#3a4a7f" d="M88 -66L130 -84H176V-62H96Z"/>${many(
  Array.from({ length: 11 }, (_, i) => 230 + i * 76),
  (x) => `<rect x="${x}" y="-78" width="46" height="26" rx="6" fill="#8fb8e8"/>`,
)}<path fill="#d9d9ea" d="M24 0H1100V-10H8Z"/>`;

const trainStation = () =>
  `${at(560, 180, fuji)}${hill('#8fa8e0', 170, 18)}${hill('#7fc0a8', 184, 12)}<rect ${FULL} y="196" height="80" fill="#9a94b8"/>${at(330, 262, fastTrain, 1.12)}<rect ${FULL} y="262" height="90" fill="#cfc8e0"/><path fill="#ffd166" d="M${-EDGE} 272H${1200 + EDGE}V280H${-EDGE}Z"/>
  ${byDepth([
    [180, 280, stand(0, someone(1, { l: ['down'], r: ['down'] }), 1, 0).html, 0.8],
    [250, 280, stand(0, someone(4, { r: ['hold', openBook] }), 1, 0).html, 0.8],
    [60, 280, suitcase, 0.9],
  ])}`;

const hotSpring = () =>
  `${hill('#8f9fe0', 150, 60)}${hill('#e0906a', 178, 34)}${hill('#c9705f', 200, 16)}<rect ${FULL} y="214" height="140" fill="#c9a78a"/>
  ${at(20, 262, woodenHouse('#3f8f7c'), 1.25)}${byDepth([
    [-200, 214, parkTree('gold'), 2.8],
    [330, 206, parkTree('pink'), 2.9],
    [470, 200, parkTree('gold'), 2.9],
    [1130, 206, parkTree('gold'), 2.8],
    [1300, 218, parkTree('pink'), 2.8],
  ])}
  <ellipse cx="838" cy="286" rx="300" ry="42" fill="#8a7f9a"/><ellipse cx="838" cy="284" rx="276" ry="33" fill="#8fd6e0"/><path stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".8" d="M640 280H700M960 276H1030M780 304H850"/>
  ${many([570, 640, 1040, 1104], (x, i) => `<ellipse cx="${x}" cy="${i % 3 ? 262 : 282}" rx="34" ry="20" fill="${i % 2 ? '#a79cb8' : '#756b88'}"/>`)}${many([680, 780, 900, 1000], (x) => `<path class="steam" stroke-width="7" d="M${x} 262q-14 -16 0 -32t0 -32"/>`)}`;

/** Clothes for a hot spring town: a light cotton robe. */
const yukata = (colour) => ({ top: ['wrap', colour], bottom: ['dress', colour], shoes: '#a8643f' });

const guangzhouCast = () => [
  at(596, BASE, suitcase, 1),
  stand(704, {
    who: 'sherry',
    face: 'happy',
    top: ['tee', '#ffd166'],
    bottom: ['jeans', '#6f8fe0'],
    isShort: true,
    l: ['up'],
    r: ['down'],
  }),
  stand(824, {
    face: 'happy',
    top: ['qipao', '#f0568f'],
    bottom: ['qipao', '#f0568f'],
    shoes: '#ffd166',
    isShort: true,
    l: ['down'],
    r: ['hold', phone],
  }),
  stand(944, {
    who: 'vilect',
    face: 'happy',
    top: ['shirt', '#a9d8ff'],
    bottom: ['trousers', '#4a4560'],
    l: ['hold', mug],
    r: ['down'],
  }),
];

const japanCast = () => [
  stand(756, {
    face: 'happy',
    ...yukata('#ff8fb0'),
    isShort: true,
    l: ['heart'],
    r: ['down'],
  }),
  stand(890, { who: 'cheryl', face: 'happy', ...yukata('#8fa8ff'), isShort: true, l: ['down'], r: ['hold', openBook] }),
  pet(1010, BASE),
];
