/* Friendship. */
story(
  'be-a-good-friend',
  'roof',
  () => indoors({ floor: '#8a5f9c', rug: '#ffe0c9' }),
  () => [
    sit(
      752,
      {
        who: 'sherry',
        face: 'sad',
        top: ['hoodie', '#8fb8ff'],
        bottom: '#5b5f9c',
        arms: holding(mug),
        tilt: 5,
      },
      1,
    ),
    sit(900, { face: 'soft', top: ['knit', '#ffb08a'], bottom: '#8fd0c0', arms: onHeart, tilt: -8 }, 1),
    says(1010, 122, 'I am here.|Tell me.', 936, 160, 17),
    at(
      1060,
      BASE,
      '<path fill="#fff" d="M-22 0V-24H22V0Z"/><path fill="#ffc3da" d="M-22 -12H22V0H-22Z"/><path fill="#fff" d="M-12 -24Q-4 -44 2 -30 10 -42 12 -24Z"/>',
    ),
    heart(826, 96, 1.6),
    heart(850, 70, 0.9),
  ],
);

story(
  'friend-make',
  'picnic',
  () =>
    indoors({
      window: dayWindow,
      floor: '#c98d6e',
      behind: [
        [260, 262, tableForTwo(0, 3), 0.92],
        [430, 252, chatting(5, 1), 0.92],
      ],
      visitor: stand(0, someone(2, { r: ['hold', openBook] }), 1, 0).html,
      sides: [[1176, 250, pottedPlant, 1.25]],
    }),
  () => [
    at(938, 4, board(170, 62, word(85, 40, 'BOOK CLUB', 25, '#c9407f'), '#fff', '#c98d5e')),
    stand(690, {
      face: 'happy',
      top: ['knit', '#ffd166'],
      bottom: ['jeans', '#6f8fe0'],
      l: ['down', at(0, -4, openBook, 0.6)],
      r: ['up'],
    }),
    stand(880, {
      who: 'cheryl',
      face: 'happy',
      top: ['tee', '#8fd0c0'],
      bottom: ['skirt', '#ff9fc6'],
      l: ['up'],
      r: ['hold', openBook],
    }),
    stand(1020, {
      who: 'man',
      face: 'happy',
      extra: roundGlasses,
      top: ['hoodie', '#8fa8ff'],
      bottom: ['trousers', '#4a4560'],
      l: ['hold', mug],
      r: ['down'],
    }),
    says(600, 110, 'Hi! Is this|seat free?', 660, 128, 15),
  ],
);

story(
  'friend-drift',
  'ride',
  () => park({ path: '', life: ['kite', 'dog'] }),
  () => [
    '<path fill="#8fe0b8" d="M560 340Q570 296 660 296T770 340ZM930 340Q940 296 1020 296T1130 340Z"/><path fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round" d="M700 180Q850 80 985 180"/>',
    stand(
      664,
      {
        face: 'soft',
        top: ['knit', '#ff9fc6'],
        bottom: ['jeans', '#7f9fe0'],
        l: ['down'],
        r: ['hold', phone],
      },
      0.92,
      312,
    ),
    stand(
      1022,
      {
        who: 'sherry',
        face: 'happy',
        top: ['hoodie', '#ffb84d'],
        bottom: ['jeans', '#5f7fc0'],
        l: ['hold', phone],
        r: ['up'],
      },
      0.92,
      312,
    ),
    heart(842, 130, 2.2),
    says(842, 190, 'This made me|think of you.', 720, 176, 16),
    at(1090, 316, suitcase, 0.85),
  ],
);

story(
  'deal-loneliness',
  'roof',
  () => indoors({ floor: '#6a5494', rug: '#ffd9c9' }),
  () => [
    at(
      930,
      BASE - 6,
      `<path fill="#fff0e4" d="M-10 0V-228H136V0Z"/><path fill="#ffd9a0" d="M0 0V-218H126V0Z"/><path fill="#c98a7a" d="M126 0V-218L164 -200V14Z"/>`,
    ),
    stand(990, {
      who: 'sherry',
      face: 'happy',
      top: ['hoodie', '#ff9fc6'],
      bottom: ['jeans', '#6f8fe0'],
      l: ['give', at(-14, 0, pizza)],
      r: ['up'],
    }),
    stand(800, {
      face: 'happy',
      hair: 'pony',
      top: ['knit', '#a9b8ff'],
      bottom: ['trousers', '#7a6fb8'],
      l: ['heart'],
      r: ['out'],
    }),
    says(894, 124, 'Surprise!', 952, 122, 15),
    pet(660),
    heart(690, 230, 0.9),
    heart(720, 110, 1.2),
  ],
);

story(
  'deal-toxic-people',
  'winter',
  () => street(),
  () => [
    stand(650, {
      who: 'man',
      face: 'cross',
      skin: '#e3a981',
      tone: '#2f2430',
      top: ['hoodie', '#7a6f8f'],
      bottom: ['jeans', '#4a4f7a'],
      shoes: '#fff',
      l: ['hip'],
      r: ['out'],
    }),
    at(700, 70, scribble('#e8566f'), 0.8),
    many(
      [
        [730, 128],
        [748, 160],
        [736, 194],
      ],
      ([x, y]) =>
        `<path fill="none" stroke="#e8566f" stroke-width="4" stroke-linecap="round" d="M${x} ${y}l16 -7 6 12 16 -7"/>`,
    ),
    `<circle class="breathe" cx="920" cy="208" r="128" fill="#bfeaff" fill-opacity=".28" stroke="#fff" stroke-width="4"/><path fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" d="M832 150Q850 112 888 98"/>`,
    stand(920, {
      face: 'calm',
      top: ['knit', '#ffd166'],
      bottom: ['skirt', '#ff8fbd'],
      l: ['heart'],
      r: ['down'],
    }),
    badge(1064, 92, 'my peace', '#2f6fae', 14),
  ],
);
