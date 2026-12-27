/* Everyday skin. */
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
      sides: [],
      visitor: stand(0, someone(5), 1, 0).html,
      wall: many([190, 380], (x) =>
        at(
          x,
          BASE - 60,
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
