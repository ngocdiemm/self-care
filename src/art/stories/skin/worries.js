/* Skin worries. */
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

story(
  'skin-dry',
  'winter',
  () =>
    indoors({
      floor: '#8a86c0',
      rug: '#e0ecff',
      window: snowyWindow,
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
