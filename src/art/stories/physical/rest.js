/* Eat, sleep, rest. */
story(
  'rest-sleep',
  'roof',
  () => `${night()}${indoors({ floor: '#3f3a78', rug: '#6f64b0' })}`,
  () => [
    lie(680, 'calm', '#8f9cf0'),
    pet(930, BASE - 92, 1.05),
    word(810, 158, 'z', 18),
    word(828, 134, 'z', 25),
    word(852, 102, 'Z', 34),
    at(1040, BASE, table(56, '#7a5a98', 72)),
    at(1068, BASE - 72, `${at(-12, 0, beachCandle)}`),
    moon(620, 72, 28),
    badge(1060, 150, '11 PM', '#2f2a6b', 17),
    star(740, 60, 7),
    star(930, 50, 8),
  ],
);

story(
  'rest-eat',
  'kitchen',
  () => indoors({ floor: '#c98a6a', window: dayWindow }),
  () => [
    behind(690, { who: 'sherry', face: 'happy', top: ['tee', '#8fb8ff'], l: ['up'], r: ['hold'] }),
    behind(838, { face: 'happy', top: ['knit', '#ff9fc6'], l: ['hold'], r: ['hold'] }),
    behind(986, { who: 'vilect', face: 'happy', top: ['shirt', '#8fd0c0'], l: ['hold'], r: ['up'] }),
    at(600, BASE, table(476, '#ffd3a8')),
    at(690, BASE - 98, plateOf(['#3fae86', '#ff7f5f', '#ffd166', '#8fe0b8'])),
    at(838, BASE - 98, plateOf(['#ffd166', '#e8566f', '#3fae86', '#ffb08a'])),
    at(986, BASE - 98, plateOf(['#ff9a4d', '#3fae86', '#fff0c9', '#c9507f'])),
    at(764, BASE - 92, at(0, -14, bottle, 0.9)),
    at(
      912,
      BASE - 92,
      '<path fill="#8fd6ff" d="M-30 -18H30Q28 0 10 0H-10Q-28 0 -30 -18Z"/><circle cx="-14" cy="-22" r="9" fill="#e8566f"/><circle cx="4" cy="-25" r="10" fill="#ffd166"/><circle cx="18" cy="-20" r="8" fill="#3fae86"/>',
    ),
  ],
);

story(
  'rest-water',
  'sea',
  () => indoors({ floor: '#5a86b8', rug: '#d9f0ff', window: dayWindow }),
  () => [
    at(
      960,
      BASE,
      `<rect x="-46" y="-206" width="92" height="206" rx="20" fill="#e0f4ff" fill-opacity=".8"/><path fill="#5fb8f0" d="M-40 -128Q-20 -138 0 -128T40 -128V-20Q40 -6 26 -6H-26Q-40 -6 -40 -20Z"/><rect x="-26" y="-230" width="52" height="26" rx="6" fill="#ff7f9d"/>${many(
        [
          ['9 AM', -178],
          ['12 PM', -132],
          ['3 PM', -86],
          ['6 PM', -40],
        ],
        ([text, y]) =>
          `<path stroke="#2f5f97" stroke-width="3" d="M-40 ${y}H-26"/>${word(8, y + 5, text, 15, '#1f4a7a')}`,
      )}`,
    ),
    stand(800, {
      face: 'happy',
      hair: 'pony',
      top: ['tee', '#8fe0d0'],
      bottom: ['skirt', '#ffd166'],
      isShort: true,
      l: ['hip'],
      r: ['hold', at(4, -6, bottle)],
    }),
    thinks(
      690,
      88,
      '<path fill="#5fb8f0" d="M0 -26Q20 4 0 14 -20 4 0 -26Z"/><path stroke="#fff" stroke-width="3" stroke-linecap="round" d="M-6 0q0 6 5 8"/>',
      756,
      112,
    ),
    at(1070, BASE, potOf('#ff8fbd', 40)),
    pet(640),
  ],
);

story(
  'rest-energy',
  'room',
  () => indoors({ floor: '#7a5a90' }),
  () => [
    at(
      800,
      BASE,
      '<path fill="#5fa8b8" d="M-150 -6V-90Q-150 -106 -132 -106H-122V-150Q-120 -166 -102 -166H102Q120 -166 122 -150V-106H132Q150 -106 150 -90V-6Z"/><path fill="#7fc4d0" d="M-118 -58H118V-20H-118Z"/>',
    ),
    sit(800, { face: 'calm', top: ['hoodie', '#ffd166'], bottom: '#ff9fc6' }, 1.02, BASE - 44),
    pet(890, BASE - 58, 0.95),
    at(
      690,
      78,
      `<rect x="-40" y="-22" width="74" height="42" rx="8" fill="#fff"/><rect x="36" y="-9" width="7" height="16" rx="2" fill="#fff"/><g fill="#3fae86"><rect x="-34" y="-16" width="18" height="30" rx="3"/><rect x="-13" y="-16" width="18" height="30" rx="3"/><rect class="breathe" x="8" y="-16" width="18" height="30" rx="3" opacity=".5"/></g>`,
    ),
    at(
      990,
      BASE - 4,
      door(
        '#a8708c',
        `${at(55, -164, `<path fill="none" stroke="#fff" stroke-width="2" d="M-20 -4L0 -22 20 -4"/><rect x="-42" y="-6" width="84" height="30" rx="6" fill="#fff"/>${word(0, 15, 'RESTING', 15, '#a13a7e')}`)}`,
      ),
    ),
  ],
);

story('rest-checkups', 'sea', clinic, () => [
  womanDoctor(730, ['give', at(0, -4, clipboard)], {
    over: '<path fill="none" stroke="#5b4a72" stroke-width="3.500" d="M41 -168Q38 -140 50 -134 62 -140 59 -168M50 -134V-122"/><circle cx="50" cy="-118" r="5" fill="#8a8592"/>',
  }),
  stand(880, {
    face: 'happy',
    top: ['knit', '#ffd166'],
    bottom: ['jeans', '#7f9fe0'],
    l: ['heart'],
    r: ['down'],
  }),
  stand(1000, {
    who: 'vilect',
    face: 'happy',
    top: ['hoodie', '#ff9f8f'],
    bottom: ['trousers', '#4a4560'],
    l: ['down'],
    r: ['up'],
  }),
  at(568, 60, eyeChart),
  at(1064, 160, greenCross, 1.1),
  says(782, 40, 'All good!', 748, 84, 16),
]);
