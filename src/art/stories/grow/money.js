/* Money. */
story(
  'build-money-calm',
  'kitchen',
  () => indoors({ floor: '#c98a7a' }),
  () => [
    behind(742, {
      face: 'happy',
      hair: 'bun',
      top: ['knit', '#8fd0c0'],
      l: ['hold'],
      r: ['give', coin(0, -6)],
    }),
    at(610, BASE, table(460, '#ffc7a8')),
    at(850, BASE - 92, piggy, 1.15),
    at(950, BASE - 92, moneyJar('RENT', '#ff7f9d', 6)),
    at(1016, BASE - 92, moneyJar('FUN', '#ffb84d', 3)),
    at(658, BASE - 92, at(0, -14, openBook)),
    coin(846, 128),
    coin(858, 100),
    badge(985, 118, 'pay yourself first', '#a8508a', 15),
  ],
);

story(
  'money-monthly',
  'savings',
  () =>
    indoors({
      window: dayWindow,
      floor: '#c9a27a',
      garland: false,
      behind: [[330, 250, bookcase, 0.86]],
      sides: [[1176, 250, pottedPlant, 1.25]],
    }),
  () => [
    behind(680, {
      face: 'happy',
      hair: 'pony',
      top: ['shirt', '#8fd0c0'],
      l: ['hold'],
      r: ['give', coin(0, -6)],
    }),
    at(590, BASE, table(500, '#ffc7a8')),
    at(800, BASE - 92, moneyJar('NEEDS', '#5fae9a', 9), 1.25),
    at(896, BASE - 92, moneyJar('FUN', '#ff7f9d', 6), 1.25),
    at(992, BASE - 92, moneyJar('LATER', '#8f7ff0', 4), 1.25),
    many(
      [
        [800, '50%', '#2f7a68'],
        [896, '30%', '#c9407f'],
        [992, '20%', '#5b3fa8'],
      ],
      ([x, text, colour]) => badge(x, 104, text, colour, 16),
    ),
    at(624, BASE - 92, at(0, -12, mug)),
    pet(1066),
  ],
);

story(
  'money-fund',
  'savings',
  () =>
    indoors({
      window: rainyWindow,
      floor: '#7a78a8',
      rug: '#dfe6ff',
      behind: [[330, 252, armchair, 1]],
      sides: [[1176, 250, pottedPlant, 1.25]],
    }),
  () => [
    stand(710, {
      hair: 'loose',
      face: 'happy',
      top: ['hoodie', '#ffd166'],
      bottom: ['jeans', '#6f8fd8'],
      l: ['hold'],
      r: ['give', coin(0, -6)],
    }),
    at(800, BASE, table(250, '#c98d5e', 70)),
    at(918, BASE - 70, piggy, 1.3),
    at(
      918,
      BASE - 108,
      `<path stroke="#7a4a3e" stroke-width="5" stroke-linecap="round" d="M0 0V-96"/><path fill="#ff7fa8" d="M-86 -84Q-76 -146 0 -150 76 -146 86 -84 64 -96 44 -84 22 -96 0 -84 -22 -96 -44 -84 -64 -96 -86 -84Z"/><path fill="#ffb8d2" d="M-44 -84Q-34 -140 0 -150 34 -140 44 -84 22 -96 0 -84 -22 -96 -44 -84Z"/>`,
    ),
    many(
      [
        [780, 60],
        [816, 96],
        [1024, 60],
        [1050, 110],
        [1000, 34],
        [842, 40],
      ],
      ([x, y]) => `<path stroke="#a9d0ff" stroke-width="4" stroke-linecap="round" d="M${x} ${y}l-5 14"/>`,
    ),
    badge(925, 340 - 36, 'just in case', '#5b3fa8', 15),
  ],
);

story(
  'money-shopping',
  'savings',
  () =>
    indoors({
      window: cityWindow,
      at: [170],
      floor: '#d09aa8',
      garland: true,
      behind: [[430, 258, wardrobe, 0.9]],
      visitor: stand(0, someone(0, { r: ['hold', shoppingBag('#8fa8ff')] }), 1, 0).html,
      sides: [[1176, 250, pottedPlant, 1.25]],
    }),
  () => [
    stand(700, {
      hair: 'pony',
      face: 'soft',
      top: ['shirt', '#ffb8d2'],
      bottom: ['wide', '#4a4580'],
      l: ['down'],
      r: ['face'],
    }),
    stand(1040, {
      who: 'sherry',
      face: 'happy',
      top: ['knit', '#ffd166'],
      bottom: ['jeans', '#6f8fd8'],
      l: ['out'],
      r: ['hold', shoppingBag('#8fd0c0')],
    }),
    at(
      812,
      BASE,
      `<rect x="0" y="-86" width="120" height="86" rx="6" fill="#fff0e4"/><rect x="-6" y="-94" width="132" height="12" rx="4" fill="#ff9fc6"/><path fill="#e8485f" d="M22 -96Q26 -118 44 -116L62 -102 92 -100Q102 -98 102 -94H22Z"/>${word(60, -40, 'SALE', 24, '#e8566f')}`,
    ),
    thinks(606, 58, word(0, 6, 'Need or mood?', 12, DARK), 676, 100),
    says(930, 58, 'Sleep on it!', 1004, 104, 15),
    badge(872, 190, 'wait 1 day', '#5b3fa8', 14),
  ],
);
