/* Holidays. */
story(
  'day-lunar-new-year',
  'square',
  () => indoors({ floor: '#b05a5a', rug: '#ffd9a0' }),
  () => [
    many([530, 730, 1040, 1110], (x, i) => at(x, 62, lantern(i % 2 ? '#ffb84d' : '#e8485f'), 0.8)),
    at(590, BASE, blossomTree('#ffd166'), 1),
    at(1120, BASE, blossomTree('#ff8fbd'), 0.95),
    stand(680, {
      face: 'happy',
      hair: 'bun',
      top: ['knit', '#e8384f'],
      bottom: ['aodai', '#e8384f'],
      shoes: '#ffd166',
      l: ['heart'],
      r: ['give', envelope],
    }),
    stand(794, {
      who: 'sherry',
      face: 'happy',
      top: ['qipao', '#f0568f'],
      bottom: ['qipao', '#f0568f'],
      shoes: '#ffd166',
      isShort: true,
      l: ['heart'],
      r: ['give', envelope],
    }),
    child(878, {
      top: ['knit', '#ffd166'],
      bottom: ['aodai', '#ffd166'],
      isShort: false,
      l: ['up'],
      r: ['up'],
    }),
    stand(964, {
      ...grandma,
      face: 'happy',
      top: ['knit', '#8f6fd0'],
      bottom: ['aodai', '#8f6fd0'],
      l: ['heart'],
      r: ['down'],
    }),
    at(1012, BASE, table(76, '#c9603f', 64)),
    at(1036, BASE - 64, stickyCake),
    at(1070, BASE - 64, stickyCake, 0.8),
    /* Natalie wishes in Vietnamese and Sherry in Chinese, whatever language is open */
    says(592, 72, 'Chúc mừng|năm mới!', 654, 104, 17),
    says(872, 62, '新年|快乐！', 822, 102, 17),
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
  () => indoors({ floor: '#a84a68', rug: '', behind: cafeGuests(), sides: [[1176, 250, pottedPlant, 1.25]] }),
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
  () =>
    `${skyStars()}${park({ ground: '#3f8f8a', path: '#c9a8c8', trees: ['violet', 'pink'], life: ['juice', 'skates'] })}`,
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
