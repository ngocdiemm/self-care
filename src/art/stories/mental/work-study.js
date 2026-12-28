/* Study and research. */
story(
  'be-focused',
  'room',
  () => indoors({ floor: '#6f5a94' }),
  () => [
    at(
      556,
      54,
      board(
        124,
        92,
        `${word(62, 32, 'TODAY', 15, '#d9508a')}${tick(24, 58)}${word(74, 64, 'one task', 17, DARK)}<path stroke="#ffd166" stroke-width="4" stroke-linecap="round" d="M42 74H106"/>`,
        '#fff',
        '#ff9fc6',
      ),
    ),
    behind(800, {
      face: 'study',
      hair: 'bun',
      extra: earmuffs,
      top: ['hoodie', '#ffc3da'],
      l: ['hold'],
      r: ['hold'],
    }),
    at(640, BASE, table(330, '#c98d5e')),
    at(762, BASE - 92, laptop, 1.4),
    at(690, BASE - 92, at(0, -12, mug)),
    at(
      890,
      BASE - 92,
      `<path fill="#ffe08a" d="M0 0L4 -34H46L42 0Z"/>${lines(10, -26, 26, 3, 8, '#a8743a')}`,
    ),
    pet(650),
    at(
      912,
      92,
      `<circle r="36" fill="#fff"/><path fill="#ff7fa8" d="M0 0V-29A29 29 0 1 1 -26 13Z"/><circle r="4" fill="${DARK}"/>${badge(0, 52, '25:00', '#d9508a', 16)}`,
    ),
    at(
      1010,
      BASE - 4,
      door(
        '#8f7ac0',
        `<rect x="12" y="-190" width="86" height="60" rx="8" fill="#fff"/>${at(32, -158, phone, 0.9)}${word(68, -162, 'phone', 14, DARK)}${word(68, -146, 'out', 14, DARK)}`,
      ),
    ),
  ],
);

story(
  'be-heard-by-experts',
  'office',
  () =>
    indoors({
      window: dayWindow,
      floor: '#a8708c',
      rug: '#ffe9d6',
      garland: false,
      behind: [
        [470, 250, bookcase, 0.86],
        [1010, 250, bookcase, 0.86],
        [290, 262, chatting(1, 5), 0.9],
      ],
      visitor: stand(0, someone(3, { r: ['hold', openBook] }), 1, 0).html,
      sides: [],
    }),
  () => [
    stand(700, {
      face: 'happy',
      hair: 'pony',
      top: ['shirt', '#ffd166'],
      bottom: ['jeans', '#7f9fe0'],
      l: ['hold', openBook],
      r: ['out'],
    }),
    behind(980, { ...professor, l: ['hold'], r: ['hold', mug] }),
    at(870, BASE, table(230, '#c98d5e')),
    at(892, BASE - 92, papers),
    at(1056, BASE - 92, potOf('#c9a7ff', 14), 0.7),
    says(806, 62, 'I think...|because...', 728, 112, 16),
    says(1046, 66, 'Interesting!|Go on.', 1006, 112, 15),
  ],
);

const studyRoom = (floor, behindFriends = []) =>
  indoors({
    window: dayWindow,
    floor,
    garland: false,
    behind: [[330, 250, bookcase, 0.86], ...behindFriends],
    visitor: officeVisitor(),
    sides: [[1176, 250, pottedPlant, 1.25]],
  });

story(
  'study-read-paper',
  'library',
  () => studyRoom('#8f7ab0', [[470, 260, deskWorker(5), 0.9]]),
  () => [
    at(
      944,
      34,
      board(
        168,
        128,
        `${many(
          [
            [34, 'pictures first', 1],
            [66, 'then the story', 2],
            [98, 'maths last', 3],
          ],
          ([y, text, n]) =>
            `<circle cx="22" cy="${y - 5}" r="10" fill="${['#ff7fa8', '#5fae9a', '#8f7ff0'][n - 1]}"/>${word(22, y, String(n), 13)}${word(40, y, text, 15, DARK, FROM_LEFT)}`,
        )}`,
      ),
    ),
    behind(780, {
      face: 'study',
      hair: 'bun',
      top: ['hoodie', '#8fd0c0'],
      l: ['hold'],
      r: ['give', magnifier],
    }),
    at(620, BASE, table(400, '#c98d5e')),
    at(664, BASE - 92, `${papers}${at(2, -23, papers)}`),
    at(790, BASE - 92, at(0, -14, openBook), 1.2),
    at(900, BASE - 92, at(0, -12, mug)),
    pet(966),
  ],
);

story(
  'study-meet-professor',
  'library',
  () => studyRoom('#b08a78'),
  () => [
    at(
      980,
      30,
      board(
        150,
        118,
        `${word(75, 26, 'MY PLAN', 15, '#d9508a')}${many(
          [
            [50, 'goal'],
            [74, 'one page'],
            [98, '3 questions'],
          ],
          ([y, text]) => `${tick(22, y - 4)}${word(40, y, text, 15, DARK, FROM_LEFT)}`,
        )}`,
      ),
    ),
    stand(720, {
      hair: 'pony',
      face: 'happy',
      top: ['blazer', '#a9c8ff'],
      bottom: ['wide', '#3f5690'],
      l: ['hold', clipboard],
      r: ['heart'],
    }),
    at(
      900,
      BASE,
      stand(
        0,
        {
          who: 'cheryl',
          face: 'happy',
          top: ['knit', '#c9a7ff'],
          bottom: ['jeans', '#6f8fd8'],
          l: ['up'],
          r: ['hold', mug],
        },
        1,
        0,
      ).html,
    ),
    { html: '', who: 'cheryl', spot: [900, 74] },
    at(
      1040,
      BASE,
      door(
        '#8f7ac0',
        `<rect x="14" y="-178" width="82" height="34" rx="6" fill="#fff"/>${word(55, -156, 'PROFESSOR', 12, DARK)}`,
      ),
      0.72,
    ),
    says(820, 40, 'You are ready!', 878, 96, 15),
  ],
);

story(
  'study-present-nervous',
  'library',
  () =>
    indoors({
      window: null,
      floor: '#6f6aa8',
      rug: '',
      garland: true,
      sides: [[1176, 250, pottedPlant, 1.25]],
      behind: [[300, 262, chatting(3, 4), 0.95]],
    }),
  () => [
    at(
      812,
      30,
      board(
        240,
        136,
        `${word(120, 38, 'One idea', 22, '#5b3fa8')}<path fill="none" stroke="#ff7fa8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="M34 106L84 84 124 92 204 52"/><path stroke="#c9b8e8" stroke-width="3" d="M28 116H212"/>`,
        '#fff',
        '#5b4a8f',
      ),
    ),
    at(738, 252, `<path class="beat" fill="#ff5f7f" d="${HEART_PATH}"/>`, 0.1),
    stand(724, {
      face: 'soft',
      hair: 'bob',
      extra: earrings,
      top: ['blazer', '#8f7ff0'],
      bottom: ['trousers', '#3f3566'],
      l: ['heart'],
      r: ['hold', microphone],
    }),
    says(624, 60, 'in... 4|out... 6', 690, 104, 15),
    at(
      880,
      BASE + 8,
      stand(
        0,
        { who: 'sherry', face: 'happy', bust: true, top: ['knit', '#8fe0c8'], l: ['up'], r: ['hold'] },
        0.62,
        0,
      ).html,
    ),
    at(
      1000,
      BASE + 8,
      stand(
        0,
        { who: 'cheryl', face: 'happy', bust: true, top: ['tee', '#ffd166'], l: ['hold'], r: ['up'] },
        0.62,
        0,
      ).html,
    ),
    { html: '', who: 'sherry', spot: [880, 190] },
    { html: '', who: 'cheryl', spot: [1000, 190] },
  ],
);

story(
  'study-not-enough',
  'library',
  () => studyRoom('#7f78b0', [[470, 258, deskWorker(1), 0.9]]),
  () => [
    stand(700, {
      hair: 'loose',
      face: 'soft',
      top: ['knit', '#ffc3da'],
      bottom: ['jeans', '#6f8fd8'],
      l: ['down'],
      r: ['heart'],
    }),
    thinks(618, 62, word(0, 6, 'Am I enough?', 13, DARK), 672, 100),
    at(
      820,
      BASE,
      standingMirror(
        stand(
          52,
          {
            hair: 'loose',
            face: 'happy',
            top: ['knit', '#ffc3da'],
            bottom: ['jeans', '#6f8fd8'],
            l: ['up'],
            r: ['heart'],
          },
          0.8,
          206,
        ).html,
      ),
    ),
    at(
      972,
      40,
      board(
        156,
        140,
        `${word(78, 28, 'DONE', 17, '#3fae86')}${many(
          [
            [56, 'asked for help'],
            [84, 'read one paper'],
            [112, 'kept going'],
          ],
          ([y, text]) => `${tick(20, y - 4)}${word(36, y, text, 14, DARK, FROM_LEFT)}`,
        )}`,
      ),
    ),
    star(806, 92, 12),
    star(954, 214, 9),
    pet(1010),
  ],
);

story(
  'study-after-fail',
  'library',
  () =>
    indoors({
      window: rainyWindow,
      floor: '#6a6f9c',
      rug: '#ffe3ee',
      behind: [[330, 250, bookcase, 0.86]],
      sides: [[1176, 250, pottedPlant, 1.25]],
    }),
  () => [
    behind(752, { face: 'study', hair: 'pony', top: ['hoodie', '#ffd166'], l: ['hold'], r: ['hold'] }),
    stand(1010, {
      who: 'sherry',
      face: 'happy',
      top: ['knit', '#c9a7ff'],
      bottom: ['jeans', '#6f8fd8'],
      l: ['give', mug],
      r: ['down'],
    }),
    at(610, BASE, table(310, '#c98d5e')),
    at(
      660,
      BASE - 92,
      `<g transform="rotate(-6)"><path fill="#fff" d="M-26 0V-56H26V0Z"/>${lines(-16, -14, 32, 1, 8)}${word(0, -28, '42', 24, '#e8566f')}</g>`,
    ),
    at(752, BASE - 92, at(0, -14, openBook), 1.1),
    at(
      846,
      BASE - 92,
      `<path fill="#ffe08a" d="M0 0L4 -36H60L56 0Z"/>${word(30, -14, 'try again', 11, DARK)}`,
    ),
    at(574, BASE, `<circle cx="0" cy="-8" r="9" fill="#fff"/><circle cx="18" cy="-7" r="7" fill="#efe6f5"/>`),
    says(900, 50, 'One small step.', 976, 100, 15),
  ],
);
