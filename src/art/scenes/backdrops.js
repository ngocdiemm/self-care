/* Rooms and places behind the people. The middle of a picture is x = 838. */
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
