/* Special days: one picture for every guide. */
story(
  'day-lunar-new-year',
  'square',
  () => indoors({ floor: '#b05a5a', rug: '#ffd9a0' }),
  () => [
    many([570, 640, 1056, 1116], (x, i) => at(x, 62, lantern(i % 2 ? '#ffb84d' : '#e8485f'), 0.8)),
    at(600, BASE, blossomTree('#ffd166'), 1.05),
    at(1086, BASE, blossomTree('#ff8fbd'), 0.95),
    stand(720, {
      face: 'happy',
      hair: 'bun',
      top: ['knit', '#e8384f'],
      bottom: ['aodai', '#e8384f'],
      shoes: '#ffd166',
      l: ['heart'],
      r: ['give', envelope],
    }),
    child(818, {
      top: ['knit', '#ffd166'],
      bottom: ['aodai', '#ffd166'],
      isShort: false,
      l: ['up'],
      r: ['up'],
    }),
    stand(1000, {
      ...grandma,
      face: 'happy',
      top: ['knit', '#8f6fd0'],
      bottom: ['aodai', '#8f6fd0'],
      l: ['heart'],
      r: ['down'],
    }),
    at(864, BASE, table(76, '#c9603f', 64)),
    at(888, BASE - 64, stickyCake),
    at(922, BASE - 64, stickyCake, 0.8),
    says(866, 52, 'Chúc mừng|năm mới!', 768, 96, 18),
  ],
);

story(
  'day-christmas',
  'winter',
  () => indoors({ window: snowyWindow, floor: '#8a5f7a', rug: '#ffe3e3', at: [190] }),
  () => [
    at(620, BASE, christmasTree, 1.1),
    at(690, BASE + 4, gift('#ff7fa8'), 1),
    at(560, BASE + 6, gift('#8f7ff0', '#fff'), 0.8),
    stand(800, {
      face: 'happy',
      extra: santaHat,
      top: ['knit', '#e8485f'],
      bottom: ['skirt', '#fff0e4'],
      l: ['heart'],
      r: ['give', at(-4, 16, gift('#3fae86'), 0.8)],
    }),
    stand(950, {
      who: 'vilect',
      face: 'happy',
      extra: santaHat,
      top: ['knit', '#2f8f6c'],
      bottom: ['trousers', '#4a4560'],
      l: ['give'],
      r: ['hold', mug],
    }),
    pet(1060, BASE, 1.2),
    at(1036, 60, board(86, 74, heart(43, 38, 2), '#fff0f0', '#e8485f')),
  ],
);

story(
  'day-new-year-eve',
  'square',
  () =>
    `${night()}${many(
      [
        [120, 80, 50],
        [420, 60, 44],
      ],
      ([x, y, r]) => firework(x, y, r),
    )}${street()}`,
  () => [
    firework(600, 60, 44),
    firework(780, 40, 22),
    firework(1080, 70, 48),
    stand(714, {
      who: 'sherry',
      face: 'happy',
      extra: '',
      top: ['tee', '#ffd166'],
      bottom: ['skirt', '#8f7ff0'],
      isShort: true,
      l: ['up'],
      r: ['hold', glass],
    }),
    stand(844, {
      face: 'happy',
      top: ['tee', '#ff7fa8'],
      bottom: ['dress', '#ff7fa8'],
      isShort: true,
      shoes: '#ffd166',
      l: ['hold', glass],
      r: ['up'],
    }),
    stand(974, {
      who: 'vilect',
      face: 'happy',
      extra: partyHat,
      top: ['shirt', '#a9d8ff'],
      bottom: ['trousers', '#3f3566'],
      l: ['hold', glass],
      r: ['up'],
    }),
    badge(600, 170, '3, 2, 1...', '#a8356f', 20),
    at(1086, BASE, balloons),
  ],
);

story(
  'day-valentine',
  'cinema',
  () => indoors({ floor: '#a84a68', rug: '' }),
  () => [
    heart(838, 118, 7, '#ff5f8a'),
    heart(838, 116, 5, '#ff8fb0'),
    heart(610, 90, 1.6),
    heart(1070, 84, 1.9),
    behind(724, {
      face: 'happy',
      extra: earrings,
      hair: 'bun',
      top: ['tee', '#e8384f'],
      l: ['heart'],
      r: ['down'],
    }),
    behind(952, {
      who: 'vilect',
      face: 'happy',
      top: ['blazer', '#3f3566'],
      l: ['give', at(0, -6, posy, 1.2)],
      r: ['down'],
    }),
    at(640, BASE, table(396, '#ffc3da')),
    at(760, BASE - 92, at(0, -8, glass)),
    at(838, BASE - 92, candles),
    at(918, BASE - 92, at(0, -8, glass)),
    at(
      690,
      BASE - 92,
      `<rect x="-20" y="-28" width="40" height="28" rx="3" fill="#fff"/>${heart(0, -14, 1)}`,
    ),
    pet(1086),
  ],
);

story(
  'day-mid-autumn',
  'roof',
  () => `${skyStars()}${park({ ground: '#3f8f8a', path: '#c9a8c8', trees: ['violet', 'pink'] })}`,
  () => [
    moon(860, 74, 50),
    many([600, 1060], (x, i) => at(x, 70, lantern(i ? '#ffb84d' : '#e8485f'))),
    stand(720, {
      face: 'happy',
      top: ['knit', '#ffb84d'],
      bottom: ['skirt', '#8f3f6f'],
      l: ['down'],
      r: ['up', starLantern],
    }),
    child(842, {
      top: ['tee', '#ff7fa8'],
      bottom: ['skirt', '#ffd166'],
      l: ['down'],
      r: ['up', at(0, 0, starLantern, 1.1)],
    }),
    at(920, BASE, table(150, '#a8508a', 66)),
    at(956, BASE - 66, mooncake),
    at(996, BASE - 66, mooncake),
    at(976, BASE - 82, mooncake),
    at(1040, BASE - 66, at(0, -12, mug)),
    pet(620),
    badge(985, 288, 'same moon', '#5b3fa8', 15),
  ],
);

story(
  'day-birthday',
  'vanity',
  () => indoors({ floor: '#b86f9c' }),
  () => [
    at(580, BASE - 40, balloons, 1.15),
    at(1100, BASE - 40, balloons, 1.15),
    behind(690, {
      who: 'sherry',
      face: 'happy',
      top: ['tee', '#8fe0c8'],
      isShort: true,
      l: ['up'],
      r: ['up'],
    }),
    behind(838, {
      face: 'happy',
      extra: partyHat,
      top: ['tee', '#ff7fa8'],
      isShort: true,
      l: ['heart'],
      r: ['heart'],
    }),
    behind(986, {
      who: 'vilect',
      face: 'happy',
      extra: partyHat,
      top: ['shirt', '#a9d8ff'],
      l: ['up'],
      r: ['up'],
    }),
    at(640, BASE, table(396, '#ffd3e4')),
    at(838, BASE - 92, birthdayCake),
    at(720, BASE - 92, gift('#8f7ff0')),
    at(960, BASE - 92, gift('#ffb84d', '#ff7fa8')),
    badge(838, 290, 'Happy birthday!', '#c9407f', 20),
  ],
);

story(
  'day-womens-day',
  'picnic',
  () => park(),
  () => [
    stand(618, {
      ...grandma,
      face: 'happy',
      top: ['knit', '#c9a7ff'],
      bottom: ['skirt', '#7f6fd0'],
      l: ['down'],
      r: ['hold', posy],
    }),
    stand(728, {
      ...mum,
      face: 'happy',
      top: ['knit', '#ff9a76'],
      bottom: ['skirt', '#fff0e4'],
      l: ['hold', posy],
      r: ['down'],
    }),
    stand(838, {
      face: 'happy',
      top: ['tee', '#ff7fa8'],
      bottom: ['dress', '#ff7fa8'],
      isShort: true,
      l: ['heart'],
      r: ['up', posy],
    }),
    stand(958, {
      who: 'sherry',
      face: 'happy',
      top: ['tee', '#ffd166'],
      bottom: ['jeans', '#6f8fe0'],
      isShort: true,
      l: ['hold', posy],
      r: ['down'],
    }),
    stand(1070, { ...doctor, face: 'happy', l: ['down'], r: ['hold', posy] }),
    badge(670, 44, '8 March', '#c9407f', 17),
    badge(1062, 44, '20 October', '#c9407f', 17),
  ],
);

const sheetMask =
  '<path fill="#fff" fill-opacity=".85" fill-rule="evenodd" d="M-22 -14Q0 -22 22 -14 25 12 12 25 0 31 -12 25 -25 12 -22 -14ZM-17 3a6 5 0 1 0 12 0a6 5 0 1 0 -12 0ZM5 3a6 5 0 1 0 12 0a6 5 0 1 0 -12 0ZM-8 17a8 4 0 1 0 16 0a8 4 0 1 0 -16 0Z"/>';
story(
  'day-girls-night',
  'vanity',
  () => indoors({ floor: '#a8609c' }),
  () => [
    at(838, BASE, sofa3('#8f7ff0', 230)),
    sit(
      700,
      {
        who: 'sherry',
        face: 'happy',
        extra: sheetMask,
        top: ['hoodie', '#ffd166'],
        bottom: '#ff9fc6',
        arms: holding(popcorn),
      },
      1,
      BASE - 46,
    ),
    sit(
      838,
      {
        face: 'happy',
        hair: 'bun',
        extra: spaBand + sheetMask,
        top: ['hoodie', '#ff9fc6'],
        bottom: '#8fd0f0',
      },
      1,
      BASE - 46,
    ),
    sit(
      976,
      {
        who: 'woman',
        skin: '#c98d62',
        tone: '#2a1c22',
        hair: 'curls',
        face: 'happy',
        top: ['hoodie', '#8fe0c8'],
        bottom: '#c9a7ff',
        arms: holding(polish('#e8566f')),
      },
      1,
      BASE - 46,
    ),
    many(
      [
        [900, 60],
        [950, 40],
        [760, 50],
      ],
      ([x, y]) => star(x, y, 9),
    ),
    pet(1086),
    at(590, 60, `<path fill="#fff" d="M8 -30L34 -38V6A9 7 0 1 1 27 0V-20L15 -16V14A9 7 0 1 1 8 8Z"/>`),
  ],
);

const rainyWindow = `<rect width="230" height="170" rx="6" fill="#6f86c0"/><g fill="#8f9fd0"><path d="M0 170V110H50V170ZM60 170V80H104V170ZM140 170V96H190V170Z"/></g>${many(
  Array.from({ length: 28 }, (_, i) => i),
  (i) =>
    `<path stroke="#dcecff" stroke-width="2.500" stroke-linecap="round" d="M${12 + ((i * 83) % 208)} ${10 + ((i * 47) % 136)}l-4 14"/>`,
)}<path fill="none" stroke="#fff6ee" stroke-width="8" d="M0 0H230V170H0ZM115 0V170"/>`;
story(
  'day-rainy',
  'office',
  () => indoors({ window: rainyWindow, floor: '#7a7ab0', rug: '#ffe0d0', at: [190] }),
  () => [
    at(860, 34, rainyWindow, 0.95),
    sit(780, { face: 'happy', top: ['knit', '#ffb08a'], bottom: '#8f9cf0', arms: holding(openBook) }, 1.08),
    at(960, BASE, teaTable(at(0, -14, mug))),
    at(1040, BASE, `<path fill="#ffd166" d="M-34 0Q-40 -30 0 -32 40 -30 34 0Z"/>`),
    pet(1040, BASE - 28, 1.05),
    at(620, BASE, `<path fill="#ff8fa8" d="M-40 0V-10H40V0ZM-34 -11V-21H38V-11ZM-38 -22V-32H32V-22Z"/>`),
    badge(640, 120, 'no plans today', '#4a5fae', 16),
  ],
);

const hammock =
  '<path stroke="#a8643f" stroke-width="9" stroke-linecap="round" d="M0 0V-140M210 0V-140"/><path fill="#ffb84d" d="M0 -120Q30 -30 105 -30T210 -120Q170 -70 105 -66T0 -120Z"/>';
story(
  'day-summer',
  'sea',
  () => beach(),
  () => [
    '<circle cx="610" cy="60" r="32" fill="#ffe08a"/><circle cx="610" cy="60" r="52" fill="#ffe08a" opacity=".25"/>',
    at(900, BASE - 6, hammock),
    pet(1005, BASE - 38, 1.05),
    stand(706, {
      who: 'vilect',
      face: 'happy',
      top: ['tee', '#ffd166'],
      isShort: true,
      bottom: ['shorts', '#3f7fc0'],
      l: ['up'],
      r: ['down'],
    }),
    stand(820, {
      face: 'happy',
      extra: sunHat,
      top: ['tee', '#ff7fa8'],
      bottom: ['dress', '#ff7fa8'],
      isShort: true,
      shoes: '#ffd166',
      l: ['down'],
      r: [
        'hold',
        '<path fill="#e8485f" d="M-18 -8Q0 26 18 -8Z"/><path fill="none" stroke="#3fae86" stroke-width="5" d="M-18 -8Q0 26 18 -8"/>',
      ],
    }),
    at(620, BASE, suitcase, 0.9),
  ],
);
