/* At home in your body. */
story(
  'body-love',
  'ride',
  () => park({ life: ['yoga'] }),
  () => [
    stand(
      604,
      {
        ...grandma,
        face: 'happy',
        top: ['knit', '#8f7ff0'],
        bottom: ['skirt', '#ffd9e8'],
        l: ['hip'],
        r: ['out'],
      },
      0.92,
    ),
    stand(
      724,
      {
        who: 'woman',
        skin: '#8a5a3c',
        tone: '#1f1518',
        hair: 'curls',
        face: 'happy',
        top: ['tee', '#ffd166'],
        isShort: true,
        bottom: ['skirt', '#ff7fa8'],
        l: ['up'],
        r: ['out'],
      },
      1.03,
    ),
    stand(848, {
      face: 'happy',
      top: ['tee', '#ff9fc6'],
      isShort: true,
      bottom: ['jeans', '#7f9fe0'],
      l: ['heart'],
      r: ['heart'],
    }),
    at(
      970,
      BASE,
      stand(
        0,
        {
          who: 'woman',
          skin: '#f0c9a8',
          tone: '#b0603a',
          hair: 'loose',
          face: 'happy',
          top: ['tee', '#8fd0c0'],
          isShort: true,
          bottom: ['dress', '#8fd0c0'],
          l: ['out'],
          r: ['hip'],
        },
        1,
        0,
      ).html,
    ).replace('scale(1)', 'scale(1.2 1)'),
    stand(
      1084,
      {
        who: 'sherry',
        face: 'happy',
        top: ['tee', '#ffb08a'],
        isShort: true,
        bottom: ['shorts', '#6f6fd0'],
        l: ['out'],
        r: ['up'],
      },
      0.94,
    ),
    many(
      [
        [664, 60],
        [790, 40],
        [910, 56],
        [1030, 50],
      ],
      ([x, y], i) => heart(x, y, 1.2 + (i % 2) * 0.5, ['#ff7fa8', '#ffd166'][i % 2]),
    ),
  ],
);

story(
  'body-period',
  'cinema',
  () => indoors({ floor: '#9c5a7a', rug: '#ffd9e0' }),
  () => [
    at(
      784,
      BASE,
      '<path fill="#e87f9c" d="M-120 -6V-90Q-120 -106 -104 -106H-94V-150Q-92 -166 -76 -166H76Q92 -166 94 -150V-106H104Q120 -106 120 -90V-6Z"/><path fill="#f5a0b8" d="M-90 -58H90V-20H-90Z"/>',
    ),
    sit(
      784,
      { face: 'soft', top: ['hoodie', '#ffc3da'], bottom: '#8f9cf0', arms: holding(waterBag) },
      1.02,
      BASE - 44,
    ),
    stand(980, {
      who: 'vilect',
      face: 'happy',
      top: ['knit', '#3f7f6f'],
      bottom: ['trousers', '#4a4560'],
      l: ['give', at(-14, 6, noodles)],
      r: ['down'],
    }),
    at(
      590,
      44,
      board(
        88,
        88,
        `<path fill="#e8566f" d="M6 6H82V24H6Z"/>${many(
          Array.from({ length: 12 }, (_, i) => i),
          (i) =>
            `<circle cx="${18 + (i % 4) * 17}" cy="${38 + Math.floor(i / 4) * 16}" r="5" fill="${i > 4 && i < 9 ? '#e8566f' : '#ffd9e0'}"/>`,
        )}`,
      ),
    ),
    pet(640),
  ],
);

story('body-intimate', 'studio', clinic, () => [
  womanDoctor(960, ['hip'], { l: ['hold', clipboard] }),
  stand(780, {
    face: 'soft',
    top: ['knit', '#ffb8d2'],
    bottom: ['skirt', '#8f7ff0'],
    l: ['heart'],
    r: ['down'],
  }),
  says(1002, 36, 'You can ask me anything.', 972, 76, 16),
  at(600, 60, poster(`${at(42, 62, posy, 1.3)}${word(42, 94, 'no shame', 13, '#2f8f97')}`, '#fff0f6')),
  at(1040, BASE, table(66, '#7fc7bd', 78)),
  at(1072, BASE - 78, at(0, -18, posy)),
  at(640, BASE, '<path fill="#5fb0a8" d="M-40 -52H40V-40H-40ZM-34 -40H-26V0H-34ZM26 -40H34V0H26Z"/>'),
]);

story('body-breasts', 'vanity', clinic, () => [
  womanDoctor(730, ['give', at(2, 0, clipboard)], { hair: 'curls', bottom: ['trousers', '#ff9fc6'] }),
  stand(890, {
    face: 'happy',
    hair: 'bob',
    top: ['knit', '#ff9fc6'],
    bottom: ['jeans', '#8f9cf0'],
    l: ['down'],
    r: ['heart'],
    over: at(38, -148, ribbon, 0.3),
  }),
  at(
    948,
    60,
    calendar(
      (i, x, y) => (i === 9 ? `<circle cx="${x}" cy="${y}" r="9" fill="#ff5f9d"/>` : ''),
      'ONCE A MONTH',
    ),
  ),
  at(626, 84, `<circle r="44" fill="#fff0f6"/>${at(0, 0, ribbon, 1.1)}`),
  badge(626, 154, 'know your normal', '#c9407f', 13),
]);

story(
  'body-style',
  'cinema',
  () => indoors({ floor: '#a8607f', window: dayWindow }),
  () => [
    at(900, BASE, wardrobe),
    stand(780, {
      face: 'happy',
      extra: hairClips,
      top: ['blazer', '#8fd0c0'],
      bottom: ['jeans', '#6f8fe0'],
      shoes: '#ff7fa8',
      l: ['hip'],
      r: [
        'give',
        '<path fill="none" stroke="#8a8592" stroke-width="2.500" d="M0 0V8"/><path fill="#ffd166" d="M-18 20L0 7 18 20 14 27V84H-14V27Z"/>',
      ],
    }),
    at(
      640,
      BASE,
      `<path fill="#c9a7ff" d="M-40 -34H40V0H-40Z"/>${at(-16, -34, '<path fill="#ff7fa8" d="M0 0V-22H9V-8L26 -4V0Z"/>')}${at(6, -34, '<path fill="#ff7fa8" d="M0 0V-22H9V-8L26 -4V0Z"/>')}`,
    ),
    thinks(676, 84, word(0, 8, 'So me!', 16, DARK), 742, 110),
    badge(985, 108, 'love it? keep it', '#a13a6e', 14),
  ],
);
