/* Family. */
story(
  'family-talk',
  'family',
  () => indoors({ floor: '#b0705f', rug: '' }),
  () => [
    at(838, BASE, sofa3('#e08f6f')),
    sit(
      764,
      {
        ...mum,
        face: 'happy',
        top: ['knit', '#8fd0c0'],
        bottom: '#a8708c',
        arms: holding(at(2, 0, openBook, 1.1)),
        tilt: 6,
      },
      1,
      BASE - 46,
    ),
    sit(
      910,
      { face: 'happy', top: ['knit', '#ffd166'], bottom: '#7f9fe0', arms: holding(mug), tilt: -6 },
      1,
      BASE - 46,
    ),
    says(630, 112, 'We met|in 1985...', 714, 132, 16),
    heart(838, 80, 1.4),
    at(1060, BASE, teaTable(posy)),
  ],
);

story(
  'build-boundaries',
  'park',
  () => park({ path: '#f4cba8', life: ['taiChi'] }),
  () => [
    stand(690, {
      who: 'man',
      face: 'happy',
      top: ['tee', '#ffb84d'],
      bottom: ['jeans', '#5f7fc0'],
      isShort: true,
      r: ['up'],
    }),
    stand(930, {
      face: 'happy',
      hair: 'pony',
      top: ['tee', '#ff9fc6'],
      bottom: ['jeans', '#8fb4ec'],
      isShort: true,
      l: ['out'],
      r: ['hold', wateringCan],
    }),
    at(560, BASE + 6, fence(9)),
    at(
      782,
      BASE + 6,
      `<path fill="#ffb84d" d="M0 0V-84H58V0Z"/><path fill="#ffd9a0" d="M6 -78H26V-6H6ZM32 -78H52V-6H32Z"/><circle cx="50" cy="-42" r="4" fill="#8a5a3a"/>`,
    ),
    at(846, BASE + 6, fence(13)),
    says(812, 98, 'Please knock|first.', 892, 116, 15),
    at(1040, BASE - 4, potOf('#ffd166', 50)),
    at(1085, BASE - 4, potOf('#ff8fbd', 40)),
  ],
);

story(
  'deal-family-pressure',
  'room',
  () => indoors({ floor: '#a8627a' }),
  () => [
    behind(690, { ...mum, face: 'worry', top: ['knit', '#ffd166'], l: ['heart'], r: ['down'] }),
    behind(840, { face: 'soft', top: ['shirt', '#8fd0c0'], l: ['heart'], r: ['heart'] }),
    behind(990, { ...dad, face: 'soft', top: ['shirt', '#a9b8ff'], l: ['down'], r: ['face'] }),
    at(620, BASE, table(440)),
    at(680, BASE - 92, noodles),
    at(780, BASE - 92, at(0, -12, mug)),
    at(900, BASE - 92, noodles),
    at(1010, BASE - 92, at(0, -12, mug)),
    thinks(610, 74, ring, 662, 112, '#fff', 0.85),
    thinks(1078, 74, littleHouse, 1018, 112, '#fff', 0.85),
    badge(840, 276, 'I love you. I will choose.', '#a8506f', 16),
  ],
);

story(
  'family-ageing',
  'picnic',
  () => park({ path: '#f4cba8', life: ['badminton'] }),
  () => [
    stand(740, {
      ...dad,
      face: 'happy',
      top: ['knit', '#a9b8ff'],
      bottom: ['trousers', '#6b5f7a'],
      l: [
        'down',
        '<path fill="none" stroke="#a8643f" stroke-width="6" stroke-linecap="round" d="M0 96V-4Q0 -14 -12 -12"/>',
      ],
      r: ['down'],
    }),
    stand(838, {
      face: 'happy',
      hair: 'pony',
      top: ['knit', '#ff9fc6'],
      bottom: ['jeans', '#7f9fe0'],
      l: ['down'],
      r: ['down'],
    }),
    stand(936, {
      ...grandma,
      face: 'happy',
      top: ['knit', '#c9a7ff'],
      bottom: ['skirt', '#7f74b0'],
      l: ['down'],
      r: ['down', at(0, 2, shoppingBag('#8fe0b8'), 0.8)],
    }),
    at(
      1000,
      60,
      board(
        112,
        104,
        `${word(56, 30, 'MEDICINE', 14, '#c9407f')}${many([0, 1, 2], (i) => `${tick(22, 46 + i * 20)}<rect x="36" y="${40 + i * 20}" width="24" height="11" rx="5.500" fill="${['#ff8f9f', '#8fd6ff', '#ffd166'][i]}"/>${lines(68, 46 + i * 20, 28, 1)}`)}`,
        '#fff',
        '#8fd0c0',
      ),
    ),
    heart(790, 110, 1.3),
    heart(886, 110, 1.3),
    pet(620),
  ],
);

story(
  'family-live',
  'kitchen',
  () => indoors({ window: dayWindow, floor: '#c98a7a' }),
  () => [
    at(
      556,
      40,
      board(
        120,
        126,
        `${word(60, 30, 'OUR HOME', 15, '#c9407f')}${many(['cooking', 'bills', 'quiet time'], (text, i) => `${tick(22, 52 + i * 25)}${word(35, 57 + i * 25, text, 14, DARK, FROM_LEFT)}`)}`,
        '#fff',
        '#8fd0c0',
      ),
    ),
    behind(750, {
      face: 'happy',
      hair: 'bun',
      top: ['tee', '#ffd166'],
      isShort: true,
      l: ['hold'],
      r: ['hold', '<path stroke="#a8643f" stroke-width="5" stroke-linecap="round" d="M0 26V-14"/>'],
    }),
    behind(880, {
      ...dad,
      face: 'happy',
      top: ['shirt', '#a9b8ff'],
      l: ['hold'],
      r: ['hold', '<circle cy="-6" r="19" fill="#fff"/><circle cy="-6" r="12" fill="#dfe6ff"/>'],
    }),
    behind(1010, { ...mum, face: 'happy', top: ['knit', '#ff9a76'], l: ['hold', mug], r: ['up'] }),
    at(660, BASE, table(440, '#ffd3c0')),
    at(
      750,
      BASE - 92,
      '<path fill="#e8566f" d="M-36 -34H36V-6Q36 0 28 0H-28Q-36 0 -36 -6Z"/><path stroke="#e8566f" stroke-width="7" stroke-linecap="round" d="M-46 -24H46"/>',
    ),
    at(940, BASE - 92, plateOf(['#3fae86', '#ff7f5f', '#ffd166', '#8fe0b8'])),
    pet(620),
  ],
);
