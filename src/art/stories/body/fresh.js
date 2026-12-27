/* Fresh and soft. */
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
  () => park({ ground: '#7fd0a8', path: '', life: ['swing', 'dog'] }),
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

story(
  'body-hands-feet',
  'vanity',
  () =>
    indoors({
      floor: '#c07fb0',
      window: dayWindow,
      behind: [[290, 262, tableForTwo(4, 0, '#ffd3e4'), 0.92]],
      visitor: stand(0, someone(5), 1, 0).html,
    }),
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
