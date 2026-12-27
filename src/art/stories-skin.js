/* Skin care: one picture for every guide. */
const spots = (points, colour = '#e8566f', r = 2.6) =>
  many(points, ([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>`);
const starPatch = (x, y, colour = '#ffd166') => star(x, y, 5, colour);

const FOUR_SKINS = [
  [
    'DRY',
    '#8fd6ff',
    'calm',
    '<path stroke="#d98a7a" stroke-width="1.800" stroke-linecap="round" d="M-19 10l5 3M-20 14l5 3M15 13l5 -3M15 17l5 -3"/>',
  ],
  [
    'OILY',
    '#ffe08a',
    'happy',
    '<g fill="#fff"><path d="M0 -18l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2ZM17 8l1.500 3 3 1.500 -3 1.500 -1.500 3 -1.500 -3 -3 -1.500 3 -1.500Z"/></g>',
  ],
  ['MIXED', '#c9a7ff', 'soft', '<path fill="#ffe08a" opacity=".55" d="M-16 -17H16V-9H4V10H-4V-9H-16Z"/>'],
  [
    'SENSITIVE',
    '#ffb8d2',
    'worry',
    '<g fill="#ff6f7f" opacity=".5"><ellipse cx="-15" cy="11" rx="7" ry="5"/><ellipse cx="15" cy="11" rx="7" ry="5"/></g>',
  ],
];
story(
  'skin-type',
  'vanity',
  () => bathroom(dayWindow, '#e9b8d8'),
  () => [
    many(FOUR_SKINS, ([name, colour, face, marks], i) =>
      at(
        890 + (i % 2) * 130,
        i > 1 ? 222 : 88,
        `<circle r="50" fill="${colour}"/>${at(0, 4, bun + girlHead(FACES[face], '') + marks, 0.92)}${badge(0, 54, name, '#a13a7e', 13)}`,
      ),
    ),
    stand(700, {
      face: 'study',
      hair: 'bun',
      extra: spaBand,
      top: ['robe', '#8fe0d0'],
      bottom: ['trousers', '#fff0f6'],
      l: ['hip'],
      r: ['face'],
    }),
    says(604, 88, 'Which one|am I?', 664, 114, 16),
  ],
);

const foam =
  '<g fill="#fff"><circle cx="-16" cy="12" r="8"/><circle cx="-7" cy="19" r="8"/><circle cx="5" cy="20" r="8"/><circle cx="15" cy="13" r="8"/><circle cx="-20" cy="3" r="5"/><circle cx="20" cy="4" r="5"/></g>';
const row3 = (names) =>
  many(
    names,
    ([label, colour], i) =>
      `${at(i * 62, 0, tube(label, colour), 1.25)}${badge(i * 62, 46, `${i + 1}`, '#a13a7e', 13)}`,
  );
story(
  'skin-morning',
  'ride',
  () => bathroom(dayWindow, '#ffc9b8'),
  () => [
    behind(740, {
      face: 'calm',
      hair: 'bun',
      extra: spaBand + foam,
      top: ['robe', '#ff9fc6'],
      l: ['face'],
      r: ['face'],
    }),
    at(650, BASE, basin),
    at(
      910,
      40,
      board(
        200,
        130,
        at(
          38,
          56,
          row3([
            ['WASH', '#8fd6ff'],
            ['CREAM', '#ff9fc6'],
            ['SPF', '#ffb84d'],
          ]),
        ),
        '#fffaf2',
        '#ff9fc6',
      ),
    ),
    at(870, BASE, table(190, '#ff9fc6')),
    at(892, BASE - 92, counterBottles),
    pet(596),
  ],
);

const cottonPad = '<circle r="11" fill="#fff"/><circle r="5" fill="#ffb8a8"/>';
story(
  'skin-evening',
  'roof',
  () => bathroom(nightWindow, '#6a5fb0'),
  () => [
    behind(740, {
      face: 'soft',
      hair: 'pony',
      extra: spaBand,
      top: ['robe', '#c9a7ff'],
      l: ['hold'],
      r: ['face', cottonPad],
    }),
    at(650, BASE, basin),
    at(
      910,
      40,
      board(
        200,
        130,
        at(
          38,
          56,
          row3([
            ['OIL', '#ffd9a0'],
            ['WASH', '#8fd6ff'],
            ['CREAM', '#c9a7ff'],
          ]),
        ),
        '#fffaf2',
        '#8f7ff0',
      ),
    ),
    at(870, BASE, table(190, '#8f7fd0')),
    at(892, BASE - 92, counterBottles),
    at(1010, BASE - 92, candles),
    moon(600, 66, 20),
    thinks(850, 60, word(0, 8, 'Bye, day!', 14, DARK), 786, 104),
  ],
);

const sunHat =
  '<path fill="#ffe3a0" d="M-54 -14Q-30 -26 -26 -28 -24 -54 0 -54 24 -54 26 -28 30 -26 54 -14 0 0 -54 -14Z"/><path fill="#ff7fa8" d="M-27 -26Q0 -16 27 -26V-33Q0 -24 -27 -33Z"/>';
const parasol = `<g transform="rotate(8)"><path stroke="#fff6ee" stroke-width="6" d="M0 0V-250"/><path fill="#ff7fa8" d="M-120 -190Q-104 -262 0 -266 104 -262 120 -190Z"/><path fill="#fff" d="M-62 -190Q-52 -256 0 -266 52 -256 62 -190Z"/><path fill="#ff7fa8" d="M-20 -190Q-16 -256 0 -266 16 -256 20 -190Z"/></g>`;
story(
  'skin-sunscreen',
  'sea',
  () => beach(),
  () => [
    `<circle cx="640" cy="56" r="34" fill="#ffe08a"/><circle cx="640" cy="56" r="54" fill="#ffe08a" opacity=".25"/>`,
    at(980, BASE, parasol),
    at(930, BASE + 4, '<path fill="#8fd0c0" d="M0 0L16 -14H140L126 0Z"/>'),
    stand(790, {
      face: 'happy',
      extra: sunHat,
      top: ['shirt', '#fff'],
      bottom: ['skirt', '#ff9fc6'],
      shoes: '#ffd166',
      l: ['hip'],
      r: ['hold', at(2, -8, tube('SPF', '#ffb84d'), 1.2)],
    }),
    at(930, BASE - 36, tube('50+', '#ff9a4d'), 1.5),
    at(
      1050,
      BASE - 6,
      '<circle cy="-20" r="20" fill="#fff"/><path fill="#5fb8f0" d="M0 -40Q14 -20 0 0 -14 -20 0 -40Z"/><path fill="#ff7f9d" d="M-20 -20Q-14 -38 0 -40 -10 -20 0 0 -14 -2 -20 -20Z"/>',
    ),
    says(660, 150, 'Every 2 hours!', 752, 134, 14),
  ],
);

story(
  'skin-shop',
  'cinema',
  () =>
    indoors({
      window: null,
      floor: '#c98aa8',
      rug: '',
      sides: [[70, plant(1.1)]],
      wall: many([140, 330], (x) =>
        at(
          x,
          BASE - 20,
          many(
            [-190, -130, -70],
            (y) =>
              `${at(4, y, counterBottles, 0.95)}${at(98, y, counterBottles, 0.7)}<path fill="#fff6ee" d="M-10 ${y}H176V${y + 8}H-10Z"/>`,
          ),
        ),
      ),
    }),
  () => [
    at(
      870,
      BASE,
      many(
        [-206, -144, -82, -20],
        (y, i) =>
          `${many([0, 58, 116, 174], (x, j) => at(x + 14, y - 23, tube(['GEL', 'SPF', 'WASH', 'OIL'][(i + j) % 4], ['#8fd6ff', '#ffb84d', '#ff9fc6', '#8fe0b8'][(i + j) % 4])))}<path fill="#fff6ee" d="M-10 ${y}H206V${y + 9}H-10Z"/>`,
      ),
    ),
    stand(780, {
      face: 'study',
      top: ['knit', '#ffd166'],
      bottom: ['jeans', '#7f9fe0'],
      l: ['down', at(0, 2, shoppingBag('#ff9fc6'), 0.8)],
      r: ['hold', at(0, -6, tube('WASH', '#ff9fc6'))],
    }),
    thinks(690, 84, word(0, 8, 'Need it?', 14, DARK), 742, 112),
    badge(642, 290, '3 things are enough', '#a13a6e', 14),
  ],
);

story(
  'skin-acne',
  'vanity',
  () => bathroom(dayWindow, '#d8b8f0'),
  () => [
    at(
      890,
      BASE,
      standingMirror(
        at(
          52,
          118,
          `${looseHair}${girlHead(happyFace, hairClips)}${starPatch(-17, 12)}${starPatch(14, 15, '#8fe0d0')}${starPatch(9, -16, '#ff9fc6')}<path fill="#c9a7ff" d="M-46 100Q-44 44 0 40 44 44 46 100Z"/>`,
          1.1,
        ),
      ),
    ),
    stand(770, {
      face: 'happy',
      extra: hairClips + starPatch(-17, 12) + starPatch(14, 15, '#8fe0d0') + starPatch(9, -16, '#ff9fc6'),
      top: ['hoodie', '#c9a7ff'],
      bottom: ['jeans', '#7f9fe0'],
      l: ['hip'],
      r: ['face'],
    }),
    says(660, 92, 'Hands off,|be patient!', 728, 114, 16),
    star(1050, 100, 10),
    star(1066, 160, 7, '#ff9fc6'),
    at(620, BASE, teaTable(at(0, -14, creamJar, 1.2))),
  ],
);

const womanDoctor = (x, r, extra = {}) => stand(x, { ...doctor, face: 'happy', l: ['down'], r, ...extra });
story('skin-dark-spots', 'studio', clinic, () => [
  womanDoctor(736, ['give', at(2, 0, magnifier)], { face: 'study' }),
  stand(880, {
    face: 'soft',
    hair: 'pony',
    extra: spots(
      [
        [-17, 9],
        [-12, 14],
        [15, 10],
        [11, 15],
      ],
      '#c98a6a',
      2.4,
    ),
    top: ['tee', '#ffb84d'],
    isShort: true,
    bottom: ['skirt', '#8f9cf0'],
    l: ['down'],
    r: ['heart'],
  }),
  at(
    975,
    56,
    board(
      130,
      118,
      `${word(65, 32, 'SLOW & STEADY', 13, '#2f8f97')}${many(
        [
          [30, 5],
          [65, 3],
          [100, 1],
        ],
        ([x, n], i) =>
          `<circle cx="${x}" cy="64" r="15" fill="${SKIN}"/>${spots(
            [
              [x - 5, 60],
              [x + 5, 66],
              [x, 70],
              [x + 4, 57],
              [x - 6, 67],
            ].slice(0, n),
            '#c98a6a',
            2.4,
          )}${word(x, 98, `${i * 6 || 1} wk`, 12, DARK)}`,
      )}`,
      '#fff',
      '#7fc7bd',
    ),
  ),
  at(1040, BASE, table(56, '#7fc7bd', 80)),
  at(1068, BASE - 80 - 26, tube('SPF', '#ffb84d')),
]);

const humidifier = `<path fill="#fff" d="M-22 0Q-26 -46 0 -48 26 -46 22 0Z"/><circle cy="-18" r="5" fill="#8fd6ff"/>${at(0, -54, steam(0, 0), 1.6)}`;
story(
  'skin-dry',
  'winter',
  () =>
    indoors({
      floor: '#8a86c0',
      rug: '#e0ecff',
      window: at(
        0,
        0,
        `<rect width="230" height="170" rx="6" fill="#7f9ce0"/><g fill="#fff">${many(
          Array.from({ length: 24 }, (_, i) => i),
          (i) => `<circle cx="${10 + ((i * 97) % 212)}" cy="${10 + ((i * 37) % 130)}" r="${2 + (i % 3)}"/>`,
        )}<path d="M0 170V146Q60 122 120 142 180 124 230 142V170Z"/></g><path fill="none" stroke="#fff6ee" stroke-width="8" d="M0 0H230V170H0ZM115 0V170"/>`,
      ),
      at: [190, 850],
    }),
  () => [
    sit(
      810,
      { face: 'calm', top: ['knit', '#ff9fc6'], bottom: '#7f8fe0', arms: holding(at(0, 0, creamJar, 1.15)) },
      1.08,
    ),
    at(970, BASE, table(110, '#a98ad0', 64)),
    at(1000, BASE - 64, humidifier),
    at(1052, BASE - 64, at(0, -16, bottle, 0.9)),
    pet(670),
    at(
      700,
      130,
      '<path fill="#8fd6ff" d="M0 -22Q18 4 0 12 -18 4 0 -22Z"/><path fill="#8fd6ff" opacity=".8" d="M34 -2Q46 16 34 22 22 16 34 -2Z"/>',
    ),
  ],
);

story(
  'skin-retinoid',
  'roof',
  () => bathroom(nightWindow, '#7a6fc0'),
  () => [
    at(
      870,
      44,
      calendar(
        (i, x, y) =>
          [1, 4, 8, 11, 15, 18].includes(i)
            ? `<path fill="#8f7ff0" d="M${x + 3} ${y - 7}a7.500 7.500 0 1 0 4 11 6 6 0 0 1 -4 -11Z"/>`
            : '',
        '2 NIGHTS A WEEK',
      ),
    ),
    stand(790, {
      face: 'soft',
      hair: 'bun',
      extra: spaBand,
      top: ['robe', '#ffc3da'],
      bottom: ['trousers', '#fff0f6'],
      l: ['down'],
      r: ['hold', at(0, -4, tube('A', '#ffd166'))],
    }),
    at(910, BASE, table(150, '#8f7fd0', 80)),
    at(1016, BASE - 80, `<circle cx="0" cy="-7" r="6" fill="#ffd166"/>${word(-46, -14, 'pea size', 15)}`),
    moon(610, 70, 24),
    badge(640, 136, 'start slowly', '#5b3fa8', 16),
  ],
);

story(
  'skin-aging',
  'kitchen',
  () => indoors({ floor: '#b87a6a', rug: '#ffe9c9' }),
  () => [
    at(
      838,
      BASE,
      '<path fill="#e88f7a" d="M-180 -6V-96Q-180 -112 -162 -112H-150V-150Q-148 -166 -130 -166H130Q148 -166 150 -150V-112H162Q180 -112 180 -96V-6Z"/><path fill="#f5a98f" d="M-146 -60H146V-20H-146Z"/>',
    ),
    sit(
      774,
      {
        ...grandma,
        face: 'happy',
        top: ['knit', '#c9a7ff'],
        bottom: '#8f7fb8',
        arms: holding(at(4, 0, openBook, 1.2)),
        tilt: 5,
      },
      1,
      BASE - 46,
    ),
    sit(906, { face: 'happy', top: ['knit', '#ffd166'], bottom: '#7f9fe0', tilt: -8 }, 1, BASE - 46),
    says(660, 76, 'Every line|is a laugh.', 738, 112, 16),
    many(
      [
        [930, 26],
        [1010, 40],
      ],
      ([x, y], i) =>
        at(
          x,
          y,
          board(
            64,
            56,
            i ? heart(32, 28, 1.6) : at(32, 34, HAIRDOS.bun + girlHead(happyFace, ''), 0.42),
            '#ffe9f0',
            '#e0b050',
          ),
        ),
    ),
    pet(1056),
  ],
);
