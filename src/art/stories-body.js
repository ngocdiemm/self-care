/* Body care: one picture for every guide. Everybody is dressed or behind a curtain. */
story(
  'body-shower',
  'sea',
  () => bathroom(dayWindow, '#8fd0e8'),
  () => [
    at(
      740,
      60,
      `${at(70, 58, `${HAIRDOS.bun}${girlHead(happyFace, '')}<g fill="#fff"><circle cx="-18" cy="-30" r="12"/><circle cx="0" cy="-38" r="15"/><circle cx="18" cy="-30" r="12"/><circle cx="6" cy="-52" r="9"/></g>`)}<path fill="none" stroke="#e0e6f5" stroke-width="6" d="M150 -20V-34H96"/><path fill="#e0e6f5" d="M78 -28H114L108 -38H84Z"/><path stroke="#fff" stroke-width="2.500" stroke-linecap="round" stroke-dasharray="7 9" d="M84 -20L78 18M96 -20V16M108 -20L114 18"/>
    <path fill="#ff9fc6" d="M-20 94H164V250H-20Z"/><path fill="#ff8fb8" d="M4 94H22V250H4ZM50 94H66V250H50ZM96 94H112V250H96ZM140 94H154V250H140Z"/><path stroke="#fff6ee" stroke-width="7" stroke-linecap="round" d="M-34 92H178"/>`,
    ),
    many(
      [
        [720, 60],
        [930, 80],
        [944, 120],
        [700, 104],
        [916, 40],
      ],
      ([x, y], i) =>
        `<circle cx="${x}" cy="${y}" r="${7 + (i % 3) * 4}" fill="#fff" fill-opacity=".45" stroke="#fff" stroke-width="2"/>`,
    ),
    pet(1010, BASE, 1.5, '<path fill="#8fe0d0" d="M-2 -24Q22 -36 48 -24L46 -8Q22 -18 0 -8Z"/>'),
    at(640, BASE, table(66, '#8fd0c0', 60)),
    at(652, BASE - 60, counterBottles, 0.8),
    badge(1010, 160, 'warm, not hot', '#2f6fae', 15),
  ],
);

story(
  'body-smell',
  'vanity',
  () => park({ ground: '#7fd0a8', path: '' }),
  () => [
    stand(810, {
      face: 'calm',
      extra: hairClips,
      top: ['tee', '#fff'],
      bottom: ['dress', '#ffb8d2'],
      isShort: true,
      l: ['hold', posy],
      r: [
        'give',
        at(
          8,
          -6,
          '<g transform="scale(-1 1)"><rect x="-10" y="-10" width="20" height="24" rx="5" fill="#c9a7ff"/></g>',
        ) + perfume,
      ],
    }),
    many(
      [
        [610, 24],
        [660, 46],
        [700, 20],
        [950, 40],
        [1000, 24],
        [1050, 52],
        [1096, 30],
      ],
      ([x, h], i) =>
        at(
          x,
          BASE,
          potOf(['#ff8fbd', '#fff', '#c9a7ff', '#ffd166'][i % 4], h, ['#ff9a76', '#7f8cff'][i % 2]),
        ),
    ),
    many(
      [
        [700, 120],
        [940, 110],
        [980, 160],
      ],
      ([x, y], i) =>
        at(
          x,
          y,
          `<g class="purr"><ellipse cx="-7" cy="-4" rx="8" ry="10" fill="${['#ffd166', '#8fd6ff', '#ff9fc6'][i]}"/><ellipse cx="7" cy="-4" rx="8" ry="10" fill="${['#ffd166', '#8fd6ff', '#ff9fc6'][i]}"/><path stroke="#3a2350" stroke-width="3" stroke-linecap="round" d="M0 -10V6"/></g>`,
        ),
    ),
  ],
);

story(
  'body-hair',
  'cinema',
  () => indoors({ floor: '#b0608a' }),
  () => [
    sit(790, { face: 'calm', extra: '', top: ['hoodie', '#ffc3da'], bottom: '#8f9cf0' }, 1.05),
    stand(896, {
      who: 'sherry',
      face: 'happy',
      top: ['tee', '#8fe0c8'],
      bottom: ['jeans', '#6f8fe0'],
      isShort: true,
      l: ['give', at(-8, 6, `<g transform="rotate(-60)">${hairbrush}</g>`)],
      r: ['hip'],
    }),
    at(960, BASE, table(130, '#ff9fc6', 76)),
    at(976, BASE - 76, counterBottles),
    pet(660),
    star(730, 90, 9),
    star(850, 96, 7),
    badge(676, 120, 'shiny!', '#a13a7e', 17),
  ],
);

const polish = (colour) =>
  `<rect x="-9" y="-20" width="18" height="20" rx="4" fill="${colour}"/><rect x="-5" y="-38" width="10" height="19" rx="2" fill="#3a2350"/>`;
story(
  'body-hands-feet',
  'vanity',
  () => indoors({ floor: '#c07fb0', window: dayWindow }),
  () => [
    behind(740, { face: 'happy', hair: 'bun', top: ['knit', '#8fe0d0'], l: ['hold'], r: ['give'] }),
    behind(946, {
      who: 'sherry',
      face: 'study',
      top: ['tee', '#c9a7ff'],
      l: ['give', '<path stroke="#3a2350" stroke-width="4" stroke-linecap="round" d="M0 0L-12 -8"/>'],
      r: ['hold'],
    }),
    at(640, BASE, table(410, '#ffc3da')),
    many(['#e8566f', '#ff9fc6', '#8f7ff0', '#8fd0c0'], (colour, i) =>
      at(680 + i * 26, BASE - 92, polish(colour)),
    ),
    at(1000, BASE - 92, at(0, -12, creamJar)),
    at(
      1026,
      100,
      `<path fill="${SKIN}" d="M-22 34Q-28 6 -22 -4L-16 -36Q-10 -42 -6 -36L-5 -10 -3 -44Q3 -50 8 -44L8 -10 13 -38Q19 -42 23 -36L20 -4 30 -16Q38 -18 36 -8L22 34Z"/><g fill="#e8566f"><ellipse cx="-11" cy="-35" rx="4" ry="6"/><ellipse cx="3" cy="-43" rx="4" ry="6"/><ellipse cx="18" cy="-34" rx="4" ry="6"/><ellipse cx="33" cy="-12" rx="4" ry="5"/></g>${star(48, -30, 8)}`,
    ),
  ],
);

story(
  'body-hair-removal',
  'studio',
  () => bathroom(dayWindow, '#b8e0c8'),
  () => [
    at(
      960,
      BASE,
      signpost([
        ['SHAVE', 1, '#5fb8f0'],
        ['WAX', -1, '#ff9a76'],
        ['KEEP IT', 1, '#3fae86'],
      ]),
    ),
    stand(790, {
      face: 'happy',
      hair: 'pony',
      top: ['tee', '#ffd166'],
      bottom: ['shorts', '#ff8fbd'],
      isShort: true,
      l: ['hip'],
      r: ['up'],
    }),
    says(660, 90, 'My body,|my choice.', 744, 116, 17),
    at(600, BASE, table(90, '#8fd0c0', 72)),
    at(624, BASE - 72, at(0, -12, creamJar)),
    at(
      662,
      BASE - 72,
      '<path stroke="#ff7fa8" stroke-width="6" stroke-linecap="round" d="M0 -2L14 -30"/><path fill="#8a8592" d="M4 -34L24 -26 21 -20 2 -28Z"/>',
    ),
  ],
);

story(
  'body-love',
  'ride',
  () => park(),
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

const waterBag = `<rect x="-16" y="-14" width="32" height="34" rx="9" fill="#ff7f9d"/><rect x="-6" y="-23" width="12" height="10" rx="2" fill="#e8566f"/>${heart(0, 4, 0.9, '#fff')}`;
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

const ribbon =
  '<path fill="none" stroke="#ff5f9d" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="M-14 24L8 -14Q0 -30 -8 -14L14 24"/>';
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
