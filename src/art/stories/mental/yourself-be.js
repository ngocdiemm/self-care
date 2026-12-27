/* How to be ... */
story(
  'be-confident',
  'vanity',
  () => indoors({ window: dayWindow, floor: '#b86f9c' }),
  () => [
    at(
      900,
      BASE,
      standingMirror(
        at(
          8,
          222,
          `${stand(50, { top: ['blazer', '#ff7fa8'], bottom: ['trousers', '#5b4a8f'], l: ['hip'], r: ['hip'] }, 0.82, 0).html}${at(50, -199, crown, 0.8)}`,
        ),
      ),
    ),
    stand(770, { top: ['blazer', '#ff7fa8'], bottom: ['trousers', '#5b4a8f'], l: ['hip'], r: ['hip'] }),
    says(660, 110, 'I can|do this!', 728, 122, 19),
    star(1050, 90, 12),
    star(880, 66, 9),
    star(1064, 170, 8),
  ],
);

/* a teacher who has read every book on the shelf, and listens */
const professor = {
  who: 'woman',
  skin: '#f0c9a8',
  tone: '#b9b3c9',
  hair: 'bun',
  face: 'happy',
  extra: roundGlasses,
  top: ['blazer', '#5b6fc0'],
};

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

story(
  'build-trust-in-ability',
  'room',
  () => indoors({ floor: '#7f5a94', rug: '#ffe0ee' }),
  () => [
    at(
      884,
      46,
      board(
        220,
        136,
        `${word(110, 28, 'I DID THIS', 17, '#c9407f')}${many(['hard exam', 'first report', 'helped a friend'], (text, i) => `${tick(30, 56 + i * 28)}${word(50, 61 + i * 28, text, 15, '#3a2350', FROM_LEFT)}`)}`,
        '#fff',
        '#ffb84d',
      ),
    ),
    stand(760, {
      face: 'happy',
      top: ['knit', '#8fe0c8'],
      bottom: ['skirt', '#8f7ff0'],
      l: ['hip'],
      r: ['out'],
    }),
    thinks(640, 84, word(0, 4, 'Only luck?', 13, '#8a7a9c'), 716, 116),
    pet(980, BASE + 4),
    star(866, 60, 9),
    star(1112, 196, 10),
  ],
);

story(
  'deal-hard-question',
  'office',
  () =>
    indoors({
      window: cityWindow,
      at: [170],
      floor: '#6f86b8',
      rug: '#fff0d9',
      garland: false,
      behind: [
        [250, 262, deskWorker(0, { l: ['up'] }), 0.92],
        [400, 252, deskWorker(3), 0.92],
      ],
      visitor: officeVisitor(),
      sides: [[1176, 250, pottedPlant, 1.25]],
    }),
  () => [
    at(590, 60, board(150, 104, word(75, 78, '?', 76, '#ff7fa8'), '#fff', '#5b6fc0')),
    stand(800, {
      face: 'soft',
      hair: 'pony',
      top: ['blazer', '#ff9a8a'],
      bottom: ['trousers', '#4a4580'],
      l: ['down'],
      r: ['face'],
    }),
    stand(1040, { ...professor, bottom: ['skirt', '#3f3f7a'], l: ['out'], r: ['hold', mug] }),
    says(920, 58, 'Good question.|Let me check.', 830, 108, 15),
    badge(666, 200, 'I do not know... yet', '#c9407f', 13),
  ],
);

story(
  'be-kind-to-yourself',
  'vanity',
  () => indoors({ floor: '#c98aa8', rug: '#fff0c9' }),
  () => [
    stand(790, { face: 'soft', top: ['knit', '#ffb8d2'], bottom: ['skirt', '#fff0e4'], r: ['out'] }),
    stand(
      872,
      {
        face: 'happy',
        hair: 'pony',
        top: ['tee', '#ffe08a'],
        isShort: true,
        bottom: ['skirt', '#8fb8ff'],
        l: ['down'],
        r: ['up', heart(0, -8, 1.4)],
      },
      0.62,
    ),
    says(960, 82, 'You are doing|your best.', 830, 118, 16),
    badge(958, 290, 'little me', '#d9508a', 13),
    heart(690, 110, 1.2),
    heart(716, 76, 0.8),
    heart(1060, 170, 1),
  ],
);

story(
  'be-independent',
  'kitchen',
  () => indoors({ floor: '#c98d6e', at: [190] }),
  () => [
    at(
      900,
      96,
      `<path fill="#b0764f" d="M0 48H190V58H0Z"/><path fill="#8a5a3a" d="M20 58H28V72ZM162 58H170V72Z"/>${at(40, 48, potOf('#ff8fbd', 6), 0.8)}${at(82, 48, '<path fill="#ff7f9d" d="M0 0V-34H9V0Z"/><path fill="#8fd0c0" d="M10 0V-40H20V0Z"/><path fill="#ffd166" d="M21 0V-30H30V0Z"/>')}`,
    ),
    stand(850, {
      hair: 'pony',
      top: ['tee', '#ffd166'],
      isShort: true,
      bottom: ['jeans', '#7f9fe0'],
      r: ['up', at(4, 0, hammer)],
      l: ['hip'],
    }),
    at(620, BASE, box('KITCHEN')),
    at(634, BASE - 48, box('BOOKS', '#e0b07a'), 0.8),
    at(1000, BASE, box('MY HOME')),
    pet(1036, BASE - 46, 1),
  ],
);

story(
  'be-disciplined',
  'park',
  () => indoors({ window: dayWindow, floor: '#d9a07a' }),
  () => [
    at(
      850,
      62,
      calendar((i, x, y) => (i < 16 ? tick(x, y) : i === 16 ? star(x, y, 7) : ''), 'A LITTLE EVERY DAY'),
    ),
    stand(780, {
      hair: 'pony',
      top: ['tee', '#8fe0d0'],
      isShort: true,
      bottom: ['jeans', '#6f8fe0'],
      r: ['up', pen],
    }),
    at(628, BASE, table(80, '#ffc7a8', 74)),
    at(668, BASE - 74, `${at(-20, -20, bottle)}${at(14, -13, openBook, 0.75)}`),
  ],
);

story(
  'be-present',
  'kitchen',
  () => indoors({ floor: '#b8706a' }),
  () => [
    behind(810, {
      face: 'calm',
      top: ['knit', '#8fd0c0'],
      l: ['hold'],
      r: [
        'hold',
        '<path stroke="#a8643f" stroke-width="3" stroke-linecap="round" d="M0 0L-14 -44M4 0L-8 -46"/>',
      ],
    }),
    at(680, BASE, table(320)),
    at(806, BASE - 92, noodles, 1.25),
    at(
      920,
      BASE - 92,
      `<path fill="#c9a7ff" d="M0 0V-34H62V0Z"/><path fill="#a884e8" d="M-3 -34H65V-26H-3Z"/><rect x="22" y="-62" width="20" height="30" rx="4" fill="#2f2a48"/><path fill="#c9a7ff" d="M0 -26H62V0H0Z"/>${word(31, -8, 'LATER', 14)}`,
    ),
    thinks(980, 90, word(0, 6, 'Mmm!', 19, DARK), 868, 116),
    pet(1060),
  ],
);

story(
  'be-elegant',
  'cinema',
  () => indoors({ floor: '#a8607f', rug: '#ffe9d6', window: nightWindow }),
  () => [
    at(900, BASE, `${wardrobe}`),
    stand(790, {
      hair: 'bun',
      extra: earrings,
      face: 'soft',
      top: ['tee', '#fff0d9'],
      bottom: ['dress', '#fff0d9'],
      shoes: '#e0b050',
      l: ['hip'],
      r: ['down', at(0, 2, shoppingBag('#d9508a'), 0.75)],
    }),
    at(620, BASE, `${teaTable(at(0, 0, posy, 1.3))}`),
    star(720, 84, 9),
    star(868, 110, 7),
    badge(985, 112, 'simple & well made', '#a13a6e', 14),
  ],
);

story(
  'be-alone',
  'studio',
  () =>
    indoors({
      window: null,
      floor: '#d9b08a',
      rug: '',
      garland: false,
      sides: [[1176, 250, pottedPlant, 1.2]],
      visitor: stand(0, someone(3), 1, 0).html,
      behind: [
        [250, 262, chatting(0, 1), 1],
        [520, 256, stand(0, someone(4, { r: ['hip'] }), 1, 0).html, 1],
      ],
      wall:
        picture(
          130,
          '<path fill="#5fb8f0" d="M0 40H104V80H0Z"/><circle cx="70" cy="24" r="12" fill="#fff"/>',
          '#ffb08a',
        ) + picture(320, '<path fill="#8f6fe0" d="M0 70L36 20 60 60 78 36 104 70V80H0Z"/>', '#ffe08a'),
    }),
  () => [
    picture(580, `${at(52, 74, potOf('#ff8fbd', 18))}`, '#cfe8ff'),
    picture(
      890,
      `<circle cx="34" cy="34" r="22" fill="#ffd166"/><circle cx="66" cy="46" r="24" fill="#ff7fa8" opacity=".85"/><path fill="#5fb8f0" d="M50 0H76L62 34Z"/>`,
      '#fff6ee',
    ),
    stand(800, {
      face: 'happy',
      extra: hairClips,
      top: ['knit', '#ffd166'],
      bottom: ['skirt', '#7f6fd0'],
      l: ['down', at(0, 0, shoppingBag('#fff0c9'), 0.8)],
      r: ['hold', mug],
    }),
    badge(638, 184, 'ticket for one', '#2f8f97', 14),
    at(930, BASE, '<path fill="#c98d5e" d="M0 -40H140V-28H0ZM12 -28H22V0H12ZM118 -28H128V0H118Z"/>'),
    pet(1000, BASE - 40, 1),
  ],
);

story(
  'be-modern',
  'ride',
  () => street(),
  () => [
    at(
      838,
      BASE - 8,
      signpost([
        ['HER WAY', -1, '#5fb8f0'],
        ['MY WAY', 1, '#ff7fa8'],
      ]),
      0.95,
    ),
    stand(596, {
      who: 'woman',
      skin: '#c98d62',
      tone: '#2a1c22',
      hair: 'pony',
      extra: hardHat,
      top: ['tee', '#ff9a4d'],
      bottom: ['jeans', '#5f7fc0'],
      shoes: '#8a5a3a',
      l: ['hip'],
      r: ['hold', clipboard],
    }),
    stand(702, { top: ['blazer', '#ff7fa8'], bottom: ['trousers', '#4a3f8a'], l: ['hip'], r: ['hip'] }),
    stand(966, {
      who: 'woman',
      skin: '#e9b08a',
      tone: '#7a4030',
      hair: 'curls',
      top: ['knit', '#8fd0c0'],
      bottom: ['skirt', '#fff0e4'],
      l: ['hold'],
      r: ['hold', at(8, -8, baby)],
    }),
    stand(1080, { ...doctor, l: ['down'], r: ['hip'] }),
  ],
);
