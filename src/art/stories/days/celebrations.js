/* Little celebrations. */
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
        who: 'cheryl',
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
