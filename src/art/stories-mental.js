/* Mental care: one picture for every guide. The middle is x = 838, the ground y = 318 (BASE). */

/* ---- How to be ---- */
const crown =
  '<path fill="#ffd166" d="M-18 0L-22 -22 -10 -12 0 -28 10 -12 22 -22 18 0Z"/><circle cy="-6" r="3" fill="#ff7fa8"/>';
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

story(
  'be-assertive',
  'room',
  () => indoors({ window: dayWindow, floor: '#a97a9c' }),
  () => [
    stand(720, { top: ['blazer', '#7f8cff'], bottom: ['trousers', '#3f3f7a'], face: 'soft', r: ['up'] }),
    stand(960, {
      who: 'man',
      face: 'soft',
      top: ['shirt', '#a9d8ff'],
      bottom: ['trousers', '#5b4a72'],
      shoes: '#4a3a55',
      l: ['give', at(-6, -14, papers, 1.1)],
    }),
    says(850, 84, 'No, thank you.', 758, 122, 17),
    says(1050, 64, 'One more?', 988, 100, 14),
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

const noodles = `<path fill="#ff8f7a" d="M-30 -20H30Q28 0 12 2H-12Q-28 0 -30 -20Z"/><path fill="none" stroke="#ffe08a" stroke-width="4" stroke-linecap="round" d="M-22 -22q6 -8 12 0t12 0 12 0"/><circle cx="12" cy="-24" r="6" fill="#fff"/><circle cx="12" cy="-24" r="3" fill="#ffb84d"/>${steam(-6, -34)}`;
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

const picture = (x, inside, colour) =>
  at(
    x,
    66,
    board(
      116,
      92,
      `<svg x="6" y="6" width="104" height="80" viewBox="0 0 104 80"><rect width="104" height="80" fill="${colour}"/>${inside}</svg>`,
      '#fff',
      '#e0b050',
    ),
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
      sides: [
        [70, plant(1.2)],
        [480, plant(1.2)],
        [1170, plant(1.1)],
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

const baby =
  '<path fill="#fff0b8" d="M-22 -8Q-24 16 0 18 26 16 22 -4 8 -16 -22 -8Z"/><circle cx="-12" cy="-10" r="12" fill="#e9b08a"/><path fill="none" stroke="#3a2350" stroke-width="2" stroke-linecap="round" d="M-18 -9q2 3 4 0M-10 -9q2 3 4 0"/>';
const hardHat =
  '<path fill="#ffc93c" d="M-30 -14Q-28 -46 0 -46 28 -46 30 -14L38 -10H-38Z"/><path fill="#ffdf7a" d="M-6 -46H6V-14H-6Z"/>';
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

/* ---- How to deal with ---- */
story(
  'deal-anxiety',
  'studio',
  () => park({ ground: '#5fc9a8', path: '' }),
  () => [
    at(724, 82, scribble('#6b5f9c'), 1.1),
    at(778, 40, scribble('#8f86b8'), 0.6),
    at(910, 40, scribble('#bdb6da'), 0.5),
    sit(838, { face: 'calm', top: ['tee', '#c9a7ff'], bottom: '#7f8fe0', arms: onHeart }, 1.08),
    says(1010, 130, 'In... 4', 900, 160, 18),
    says(1030, 184, 'Out... 6', 910, 176, 18),
    at(640, BASE, potOf('#ff8fbd', 30)),
    at(684, BASE, potOf('#ffd166', 18)),
  ],
);

story(
  'deal-overthinking',
  'roof',
  () => indoors({ floor: '#4f4480', rug: '#7f6fb8' }),
  () => [
    lie(680, 'worry', '#8f9cf0'),
    thinks(660, 80, word(0, 8, 'What if?', 14, DARK), 728, 158, '#fff', 0.95),
    thinks(800, 62, word(0, 8, 'Why me?', 14, DARK), 770, 150, '#e9e0ff', 0.95),
    thinks(938, 84, word(0, 10, '???', 24, '#8f5fd0'), 800, 170, '#ffe0ee', 0.95),
    at(1058, BASE, table(52, '#a8708c', 70)),
    at(1084, BASE - 70, at(-4, -13, openBook, 0.65)),
    badge(1072, 208, '3:00 AM', '#2f2a6b', 15),
  ],
);

const brokenHeart = `<path fill="#ff5f7f" d="${HEART_PATH}"/><path fill="none" stroke="#4a2a6a" stroke-width="2" d="M0 -9L-3 -3 3 1 -2 6 0 11"/>`;
const iceCream =
  '<path fill="#fff" d="M-14 -4H14L11 18H-11Z"/><path fill="#ff9fc6" d="M-14 4H14L13 10H-13Z"/><circle cx="-6" cy="-8" r="8" fill="#ffc3da"/><circle cx="7" cy="-8" r="8" fill="#fff0c9"/><path stroke="#c9c2d8" stroke-width="3" stroke-linecap="round" d="M6 -10L16 -30"/>';
story(
  'deal-heartbreak',
  'cinema',
  () => indoors({ floor: '#8a4f74', rug: '' }),
  () => [
    at(
      838,
      BASE,
      '<path fill="#8f6fd0" d="M-190 -6V-96Q-190 -112 -172 -112H-160V-150Q-158 -166 -140 -166H140Q158 -166 160 -150V-112H172Q190 -112 190 -96V-6Z"/><path fill="#a98ae8" d="M-156 -60H156V-20H-156Z"/><path stroke="#7a5cc0" stroke-width="3" d="M0 -60V-20"/>',
    ),
    sit(
      770,
      { face: 'sad', top: ['hoodie', '#ffb8d2'], bottom: '#ffd9b8', arms: holding(iceCream), tilt: 6 },
      1,
      BASE - 46,
    ),
    sit(
      906,
      { who: 'sherry', face: 'soft', top: ['knit', '#8fe0c8'], bottom: '#7f8fe0', arms: hugging, tilt: -8 },
      1,
      BASE - 46,
    ),
    at(838, 58, brokenHeart, 2.6),
    at(1056, BASE, `<path fill="#fff" d="M-20 0V-22H20V0Z"/>${lines(-14, -14, 28, 2, 7)}`),
    pet(640, BASE, 1),
  ],
);

story(
  'deal-criticism',
  'room',
  () => indoors({ window: dayWindow, floor: '#a98a9c' }),
  () => [
    stand(700, {
      who: 'man',
      face: 'cross',
      skin: '#eab792',
      tone: '#6b5f6a',
      top: ['blazer', '#5b5f8f'],
      bottom: ['trousers', '#3f3f5a'],
      shoes: '#2f2a48',
      r: ['give', paper],
    }),
    stand(856, {
      hair: 'bob',
      face: 'study',
      top: ['shirt', '#ffd9e8'],
      bottom: ['trousers', '#7f6fb8'],
      l: ['give'],
      r: ['face'],
    }),
    at(966, BASE, bin('KEEP', '#3fae86')),
    at(1056, BASE, bin('LET GO', '#ff7f7f')),
    at(966, BASE - 74, `${star(0, -6, 14)}`),
    at(1056, BASE - 78, stormCloud('#8f86b8'), 0.4),
    says(610, 84, 'Blah|blah!', 672, 108, 16),
    thinks(962, 80, word(0, 8, 'Is it true?', 12, DARK), 896, 100),
  ],
);

story(
  'deal-comparison',
  'vanity',
  () => park({ ground: '#7fd0a8', path: '' }),
  () => [
    at(
      600,
      BASE,
      bigPhone(
        `${word(60, -172, 'perfect_life', 13, DARK)}<rect x="16" y="-162" width="88" height="80" rx="6" fill="#8fd6ff"/><circle cx="82" cy="-142" r="10" fill="#ffe08a"/>${at(50, -84, palm, 0.4)}${heart(28, -66, 1)}${word(68, -60, '99,999', 14, '#d9508a')}<rect x="16" y="-48" width="88" height="24" rx="6" fill="#ffc3da"/>`,
      ),
    ),
    crossMark(660, 210, 46, '#ff5f7f'),
    stand(846, {
      face: 'happy',
      hair: 'pony',
      top: ['tee', '#ffb08a'],
      isShort: true,
      bottom: ['jeans', '#7f9fe0'],
      r: ['give', wateringCan],
    }),
    at(960, BASE, potOf('#ff8fbd', 66, '#7f8cff'), 1.2),
    at(1040, BASE, potOf('#ffd166', 24, '#ff9a76'), 0.9),
    badge(1000, 170, 'my own pace', '#2f8f77', 15),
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

story(
  'deal-burnout',
  'room',
  () => indoors({ floor: '#5f4a80' }),
  () => [
    at(
      900,
      BASE,
      stand(
        0,
        {
          who: 'vilect',
          face: 'soft',
          top: ['knit', '#3f7f6f'],
          bottom: ['trousers', '#4a4560'],
          l: ['give'],
          r: ['hold'],
        },
        1,
        0,
      ).html,
    ),
    at(664, BASE, table(260, '#a8708c')),
    at(676, BASE - 92, `${papers}${at(2, -23, papers)}${at(-2, -46, papers)}`),
    at(
      800,
      BASE - 92,
      `<g transform="translate(-16 -28) rotate(-68)">${at(0, 0, HAIRDOS.loose, 0.8)}</g><path fill="#ffb8d2" d="M-6 0Q0 -48 48 -46 84 -40 88 0Z"/><path fill="#8fb8ff" d="M20 0Q22 -54 56 -54 92 -48 96 26H70Q60 -10 20 0Z"/><g transform="translate(-16 -28) rotate(-68) scale(.84)">${girlHead(calmFace, hairClips)}</g><path fill="none" stroke="#f5a5c4" stroke-width="14" stroke-linecap="round" d="M44 -8H-34"/>`,
    ),
    word(768, 150, 'z', 18),
    word(752, 128, 'z', 24),
    word(772, 100, 'Z', 32),
    at(
      1050,
      90,
      `<rect x="-34" y="-18" width="62" height="34" rx="7" fill="#fff"/><rect x="30" y="-8" width="6" height="14" fill="#fff"/><rect x="-29" y="-13" width="12" height="24" rx="3" fill="#ff5f7f"/>`,
    ),
    word(1050, 128, 'recharge', 15),
    { html: '', who: 'vilect', spot: [900, 74] },
  ],
);

const pizza =
  '<path fill="#fff0d9" d="M-36 -4H36V8H-36Z"/><path fill="#ffb84d" d="M-30 -4Q0 -22 30 -4Z"/><circle cx="-10" cy="-9" r="4" fill="#e8566f"/><circle cx="8" cy="-10" r="4" fill="#e8566f"/>';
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
  'deal-rejection',
  'ride',
  () => park({ path: '#f4cba8' }),
  () => [
    at(
      590,
      BASE - 4,
      door(
        '#8f86a8',
        `<rect x="22" y="-184" width="66" height="36" rx="6" fill="#fff"/>${word(55, -158, 'NO', 24, '#e8566f')}`,
      ),
    ),
    `<ellipse cx="985" cy="220" rx="140" ry="120" fill="url(#warm-glow)"/>`,
    at(
      930,
      BASE - 4,
      `<path fill="#fff0e4" d="M-8 0V-222H118V0Z"/><path fill="#fff1b8" d="M0 0V-214H110V0Z"/>${rainbow(55, -60, 50)}<path fill="#8fe0b8" d="M0 0V-46Q50 -76 110 -44V0Z"/><path fill="#ff9fc6" d="M110 0V-214L150 -196V14Z"/><circle cx="118" cy="-100" r="5" fill="#ffd166"/>`,
    ),
    stand(812, {
      face: 'happy',
      top: ['blazer', '#ffb84d'],
      bottom: ['jeans', '#7f8fe0'],
      l: ['down', at(0, 4, shoppingBag('#8f6fe0'), 0.7)],
      r: ['out'],
    }),
    badge(985, 88, 'another door', '#d9508a', 15),
  ],
);

const ring =
  '<circle cy="6" r="10" fill="none" stroke="#e0b050" stroke-width="4"/><path fill="#8fd6ff" d="M-8 -10L0 -4 8 -10 4 -16H-4Z"/>';
const littleHouse =
  '<path fill="#ff9a76" d="M-20 2L0 -16 20 2Z"/><path fill="#ffd9a0" d="M-14 2H14V18H-14Z"/><path fill="#a8643f" d="M-4 6H4V18H-4Z"/>';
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

/* ---- How to build ---- */
const fence = (n) =>
  many(
    Array.from({ length: n }, (_, i) => i * 24),
    (x) => `<path fill="#fff6ee" d="M${x} 0V-56L${x + 8} -66 ${x + 16} -56V0Z"/>`,
  ) + `<path fill="#ffe3d6" d="M-4 -44H${n * 24 - 4}V-37H-4ZM-4 -18H${n * 24 - 4}V-11H-4Z"/>`;
story(
  'build-boundaries',
  'park',
  () => park({ path: '#f4cba8' }),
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
  'build-morning',
  'ride',
  () =>
    indoors({
      window: null,
      floor: '#e0a07f',
      at: [],
      sides: [
        [70, plant(1.1)],
        [470, plant(1.2)],
        [1165, plant(1.2)],
      ],
      wall: at(180, 40, dayWindow),
    }),
  () => [
    at(830, 30, sunriseWindow, 0.9),
    stand(800, {
      face: 'happy',
      extra: '',
      top: ['tee', '#fff0c9'],
      bottom: ['trousers', '#ffb8d2'],
      shoes: '#c9a7ff',
      l: ['up'],
      r: ['up'],
    }),
    at(560, BASE, bed('#ffd9a0'), 0.5),
    at(964, BASE, teaTable(at(0, -14, mug))),
    at(1050, BASE, teaTable(at(0, -18, bottle))),
    at(660, 92, clock('7:00')),
  ],
);

const medal =
  '<path fill="#ff7f9d" d="M-10 -30H-2L4 -8H-4ZM10 -30H2L-4 -8H4Z"/><circle r="11" fill="#ffd166"/><path fill="#fff" d="M0 -7L2 -2 7 -2 3 1.500 4.500 6 0 3 -4.500 6 -3 1.500 -7 -2 -2 -2Z"/>';
story(
  'build-self-worth',
  'roof',
  () => `${night()}${street()}`,
  () => [
    `<path fill="#fff6c9" opacity=".22" d="M800 0H876L960 ${BASE - 40}H720Z"/>`,
    at(
      750,
      BASE,
      `<path fill="#ff7fa8" d="M0 0V-50H176V0Z"/><path fill="#ffa8c6" d="M-6 -50H182V-60H-6Z"/>${word(88, -18, 'ENOUGH', 25)}`,
    ),
    stand(
      838,
      {
        face: 'happy',
        top: ['tee', '#8f7ff0'],
        bottom: ['skirt', '#ffd166'],
        l: ['hip'],
        r: ['up'],
        over: at(50, -136, medal, 0.95),
      },
      0.94,
      BASE - 60,
    ),
    stand(1030, {
      who: 'sherry',
      face: 'happy',
      top: ['tee', '#8fe0c8'],
      bottom: ['jeans', '#6f8fe0'],
      isShort: true,
      l: ['up', posy],
      r: ['up'],
    }),
    stand(640, {
      who: 'vilect',
      face: 'happy',
      top: ['shirt', '#a9d8ff'],
      bottom: ['trousers', '#4a4560'],
      l: ['up'],
      r: ['up', heart(0, -10, 1.4)],
    }),
  ],
);

const coin = (x, y) =>
  `<circle cx="${x}" cy="${y}" r="9" fill="#ffd166" stroke="#e0a840" stroke-width="2"/>${word(x, y + 5, '$', 13, '#a8743a')}`;
const moneyJar = (label, colour, n) =>
  `<rect x="-26" y="-64" width="52" height="64" rx="10" fill="#eaf6ff" fill-opacity=".75"/>${many(
    Array.from({ length: n }, (_, i) => i),
    (i) => coin(-14 + (i % 3) * 14, -11 - Math.floor(i / 3) * 15),
  )}<rect x="-28" y="-74" width="56" height="13" rx="4" fill="${colour}"/><rect x="-24" y="-46" width="48" height="19" rx="4" fill="#fff"/>${word(0, -32, label, 13, DARK)}`;
const piggy =
  '<path fill="#ff9fc6" d="M-34 -10H-22V0H-34ZM18 -10H30V0H18Z"/><ellipse cy="-28" rx="44" ry="27" fill="#ffb8d2"/><path fill="#ff9fc6" d="M22 -52L38 -62 38 -42Z"/><rect x="38" y="-36" width="13" height="18" rx="6" fill="#ff8fb8"/><circle cx="26" cy="-34" r="3" fill="#3a2350"/><path stroke="#c9507f" stroke-width="4" stroke-linecap="round" d="M-10 -53H8"/>';
story(
  'build-money-calm',
  'kitchen',
  () => indoors({ floor: '#c98a7a' }),
  () => [
    behind(742, {
      face: 'happy',
      hair: 'bun',
      top: ['knit', '#8fd0c0'],
      l: ['hold'],
      r: ['give', coin(0, -6)],
    }),
    at(610, BASE, table(460, '#ffc7a8')),
    at(850, BASE - 92, piggy, 1.15),
    at(950, BASE - 92, moneyJar('RENT', '#ff7f9d', 6)),
    at(1016, BASE - 92, moneyJar('FUN', '#ffb84d', 3)),
    at(658, BASE - 92, at(0, -14, openBook)),
    coin(846, 128),
    coin(858, 100),
    badge(985, 118, 'pay yourself first', '#a8508a', 15),
  ],
);

story(
  'build-dating-standards',
  'cinema',
  () => indoors({ floor: '#9c4f6f', rug: '' }),
  () => [
    behind(730, { face: 'happy', extra: earrings, top: ['tee', '#e8566f'], l: ['face'], r: ['hold'] }),
    behind(950, { who: 'vilect', face: 'happy', top: ['shirt', '#a9d8ff'], l: ['hold'], r: ['down'] }),
    at(660, BASE, table(360, '#ffc3da')),
    at(840, BASE - 92, `${at(0, -18, posy, 1.1)}`),
    at(764, BASE - 92, at(0, -12, mug)),
    at(916, BASE - 92, at(0, -12, mug)),
    at(
      566,
      40,
      board(
        108,
        122,
        `${many(['kind', 'honest', 'respect', 'on time'], (text, i) => `${tick(22, 28 + i * 23)}<text class="word" style="text-anchor:start" x="36" y="${33 + i * 23}" font-size="15" fill="${DARK}">${text}</text>`)}`,
        '#fff',
        '#ff9fc6',
      ),
    ),
    heart(842, 86, 1.5),
    heart(866, 58, 0.9),
  ],
);

story(
  'build-emotional-strength',
  'winter',
  () => `${rainbow(950, 262, 230)}${park({ trees: ['violet', 'pink'], path: '#c9b8e8' })}`,
  () => [
    at(660, 66, stormCloud(), 1.3),
    at(760, 40, stormCloud('#7a72a0'), 1),
    many(
      Array.from({ length: 26 }, (_, i) => i),
      (i) =>
        `<path stroke="#a9d8ff" stroke-width="3" stroke-linecap="round" d="M${590 + ((i * 47) % 215)} ${110 + ((i * 61) % 180)}l-5 16"/>`,
    ),
    {
      ...stand(
        850,
        {
          face: 'happy',
          top: ['blazer', '#ffd166'],
          bottom: ['jeans', '#6f8fe0'],
          shoes: '#ff7fa8',
          l: ['up', umbrella()],
          r: ['hip'],
        },
        0.82,
      ),
      spot: [850, 56],
    },
    at(990, BASE, potOf('#ff8fbd', 48)),
    at(1040, BASE, potOf('#fff', 30)),
    `<circle cx="1080" cy="66" r="26" fill="#ffe08a"/>`,
  ],
);

story(
  'build-career-voice',
  'room',
  () => indoors({ window: null, floor: '#7a6a9c', rug: '' }),
  () => [
    at(
      850,
      40,
      board(
        220,
        140,
        `<path stroke="#c9b8e8" stroke-width="3" d="M28 112H196"/>${many(
          [
            [36, 30, '#8fd0c0'],
            [76, 46, '#ffd166'],
            [116, 60, '#ff9fc6'],
            [156, 78, '#8f7ff0'],
          ],
          ([x, h, colour]) =>
            `<rect x="${x}" y="${112 - h}" width="26" height="${h}" rx="3" fill="${colour}"/>`,
        )}<path fill="none" stroke="#e8566f" stroke-width="4" stroke-linecap="round" d="M44 66L90 48 130 38 172 20"/>`,
        '#fff',
        '#5b4a8f',
      ),
    ),
    stand(770, {
      hair: 'bob',
      extra: earrings,
      face: 'happy',
      top: ['blazer', '#e8566f'],
      bottom: ['trousers', '#3f3566'],
      l: ['hold', microphone],
      r: ['out'],
    }),
    says(660, 84, 'My idea is...', 728, 108, 16),
    many(
      [
        [640, '#3a2a30'],
        [740, '#7a4030'],
        [850, '#2a2230'],
        [960, '#8a5a3a'],
        [1060, '#3a2a30'],
      ],
      ([x, colour], i) =>
        `<circle cx="${x}" cy="${BASE - 8}" r="21" fill="${colour}"/><path fill="${['#8fb8ff', '#8fd0c0', '#ffd166', '#c9a7ff', '#ffb08a'][i]}" d="M${x - 34} 342Q${x - 32} ${BASE + 8} ${x} ${BASE + 8} ${x + 32} ${BASE + 8} ${x + 34} 342Z"/>`,
    ),
  ],
);

story(
  'build-phone-peace',
  'roof',
  () => `${indoors({ floor: '#5f4f8f', rug: '#ffc9b8' })}`,
  () => [
    sit(780, { face: 'happy', top: ['knit', '#ffd166'], bottom: '#ff9fc6', arms: holding(openBook) }, 1.05),
    at(
      930,
      BASE,
      `${at(0, 0, '<path fill="#a8708c" d="M0 0V-66H8V0ZM122 0V-42H130V0ZM6 -8V-24H124V-8Z"/><path fill="#fff" d="M10 -40H44V-24H10Z"/><g transform="translate(30 -34) rotate(-90)"><rect x="-10" y="-18" width="20" height="38" rx="4" fill="#2f2a48"/><rect x="-7" y="-14" width="14" height="29" rx="2" fill="#6b5f9c"/></g><path fill="#8fb8ff" d="M44 -46Q86 -56 122 -40V-14H44Z"/>')}`,
    ),
    word(972, 246, 'z', 16),
    word(986, 226, 'z', 22),
    word(1006, 198, 'Z', 30),
    badge(1000, 162, 'phone is sleeping', '#4a3f9c', 14),
    pet(660),
    at(880, BASE, candles, 0.9),
  ],
);

story(
  'build-journal',
  'sea',
  () => indoors({ floor: '#4f5a94', rug: '#d9e8ff' }),
  () => [
    behind(810, { face: 'study', hair: 'bun', top: ['knit', '#ffc3da'], l: ['hold'], r: ['hold'] }),
    at(660, BASE, table(360, '#c98d5e')),
    at(815, BASE - 92, `${at(0, -10, openBook, 1.5)}${at(24, -26, pen, 1.2)}`),
    at(916, BASE - 92, candles),
    at(960, BASE - 92, at(0, -12, mug)),
    at(690, BASE - 92, potOf('#c9a7ff', 14), 0.9),
    thinks(980, 88, `${heart(-8, 2, 1.3)}${word(20, 9, '3', 20, DARK)}`, 868, 118),
    badge(655, 100, 'Dear me,', '#3a5fae', 17),
  ],
);

story(
  'build-new-beginning',
  'ride',
  () => `${street()}`,
  () => [
    at(
      545,
      BASE - 6,
      `<path fill="#ff8fbd" d="M-160 0V-176Q-160 -200 -136 -200H70Q124 -196 140 -120V0Z"/><path fill="#fff" d="M-160 -76H140V-64H-160Z"/><path fill="#cfe8ff" d="M-140 -174H-90V-104H-140ZM-70 -174H-20V-104H-70Z"/><path fill="#cfe8ff" d="M70 -174Q106 -168 120 -112H70Z"/><path fill="#ffd9e8" d="M0 -180H52V-6H0Z"/><path fill="#cfe8ff" d="M8 -172H44V-104H8Z"/><circle cx="-110" cy="0" r="14" fill="#3a2350"/><circle cx="100" cy="0" r="14" fill="#3a2350"/>`,
    ),
    stand(790, {
      face: 'happy',
      hair: 'pony',
      top: ['blazer', '#8fd0c0'],
      bottom: ['jeans', '#6f8fe0'],
      l: ['up'],
      r: ['down'],
    }),
    at(846, BASE, suitcase),
    stand(950, {
      who: 'sherry',
      face: 'happy',
      top: ['tee', '#ffd166'],
      bottom: ['skirt', '#ff9fc6'],
      isShort: true,
      l: ['up'],
      r: ['down'],
    }),
    stand(1062, {
      who: 'vilect',
      face: 'happy',
      top: ['knit', '#3f7f6f'],
      bottom: ['trousers', '#4a4560'],
      l: ['down'],
      r: ['up'],
    }),
    badge(655, 60, 'Next stop: me', '#d9508a', 16),
  ],
);

/* ---- With other people ---- */
story(
  'friend-make',
  'picnic',
  () => indoors({ window: dayWindow, floor: '#c98d6e' }),
  () => [
    at(776, 28, board(170, 62, word(85, 40, 'BOOK CLUB', 25, '#c9407f'), '#fff', '#c98d5e')),
    stand(690, {
      face: 'happy',
      top: ['knit', '#ffd166'],
      bottom: ['jeans', '#6f8fe0'],
      l: ['down', at(0, -4, openBook, 0.6)],
      r: ['up'],
    }),
    stand(880, {
      who: 'woman',
      skin: '#c98d62',
      tone: '#2a1c22',
      hair: 'curls',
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
  () => park({ path: '' }),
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
  'love-yourself-too',
  'sea',
  () => indoors({ window: dayWindow, floor: '#6f8fb8', rug: '#fff0d9' }),
  () => [
    stand(730, {
      face: 'happy',
      hair: 'bun',
      top: ['tee', '#ffd166'],
      isShort: true,
      bottom: ['jeans', '#6f8fe0'],
      l: ['hip'],
      r: [
        'out',
        '<path stroke="#a8643f" stroke-width="4" stroke-linecap="round" d="M0 0L16 -12"/><circle cx="18" cy="-14" r="4" fill="#ff5f8a"/>',
      ],
    }),
    at(
      870,
      BASE,
      `<path fill="none" stroke="#a8643f" stroke-width="6" stroke-linecap="round" d="M-34 0L0 -190 34 0M0 -190V-10"/>${at(-52, -182, board(104, 104, `<path fill="#8fd6ff" d="M6 6H98V98H6Z"/><circle cx="70" cy="34" r="12" fill="#ffe08a"/><path fill="#ff8fbd" d="M6 98V70Q30 46 52 70 76 52 98 74V98Z"/>`, '#fff', '#fff6ee'))}`,
    ),
    stand(1026, {
      who: 'vilect',
      face: 'happy',
      top: ['knit', '#3f7f6f'],
      bottom: ['trousers', '#4a4560'],
      l: ['give', mug],
      r: ['down'],
    }),
    at(
      600,
      84,
      `<circle cx="-16" r="28" fill="#ff7fa8" opacity=".85"/><circle cx="20" r="28" fill="#8f7ff0" opacity=".8"/>${word(-26, 5, 'me', 14)}${word(30, 5, 'you', 14)}${word(2, 5, 'us', 13)}`,
    ),
    heart(950, 90, 1.4),
  ],
);

story(
  'love-argue',
  'cinema',
  () => indoors({ floor: '#8a4f74', rug: '' }),
  () => [
    at(838, BASE, sofa3('#5fa8b8')),
    at(838, 46, stormCloud('#b8a8cc'), 0.6),
    heart(838, 104, 1.7),
    sit(
      760,
      { face: 'soft', top: ['knit', '#ff9fc6'], bottom: '#8f9cf0', arms: onHeart, tilt: 6 },
      1,
      BASE - 46,
    ),
    sit(
      916,
      {
        who: 'vilect',
        face: 'soft',
        top: ['knit', '#ffd166'],
        bottom: '#5b5478',
        arms: holding(mug),
        tilt: -6,
      },
      1,
      BASE - 46,
    ),
    says(630, 128, 'I felt|alone.', 712, 138, 17),
    says(1050, 128, 'I hear you.', 966, 140, 16),
    pet(1076),
  ],
);

story(
  'work-colleagues',
  'office',
  () => indoors({ window: cityWindow, at: [170], floor: '#8f8ab8', rug: '#dfe6ff', garland: false }),
  () => [
    at(560, BASE, table(110, '#8fa8e0')),
    at(
      615,
      BASE - 92,
      `<rect x="-34" y="-66" width="68" height="66" rx="8" fill="#5b4a72"/><rect x="-24" y="-56" width="48" height="14" rx="3" fill="#8fe0d0"/><path fill="#d9d3ea" d="M-20 -34H20V-28H-20Z"/>${at(0, -10, mug, 0.8)}`,
    ),
    stand(748, {
      face: 'happy',
      hair: 'pony',
      top: ['blazer', '#ff7fa8'],
      bottom: ['trousers', '#4a3f8a'],
      l: ['down'],
      r: ['give', mug],
    }),
    stand(900, {
      who: 'woman',
      skin: '#8a5a3c',
      tone: '#1f1518',
      hair: 'curls',
      face: 'happy',
      top: ['shirt', '#ffd166'],
      bottom: ['skirt', '#5b6fc0'],
      l: ['give'],
      r: ['down'],
    }),
    stand(1030, {
      who: 'man',
      face: 'happy',
      top: ['shirt', '#8fd0c0'],
      bottom: ['trousers', '#4a4560'],
      l: ['hold', mug],
      r: ['up'],
    }),
    says(912, 40, 'Thank you for your help!', 792, 98, 16),
  ],
);

story(
  'work-gossip',
  'office',
  () => indoors({ window: cityWindow, at: [170], floor: '#7f7aa8', rug: '#dfe6ff', garland: false }),
  () => [
    stand(626, {
      who: 'man',
      skin: '#f0c9a8',
      tone: '#8a4a2a',
      face: 'soft',
      top: ['shirt', '#c9a7ff'],
      bottom: ['trousers', '#4a4560'],
      l: ['hip'],
      r: ['face'],
    }),
    stand(740, {
      who: 'woman',
      skin: '#e9b08a',
      tone: '#7a4030',
      face: 'wow',
      top: ['blazer', '#8fa8e0'],
      bottom: ['skirt', '#5b4a72'],
      l: ['heart'],
      r: ['face'],
    }),
    at(684, 52, speech(0, 0, 96, 34, word(0, 6, 'psst psst', 16, DARK), -20, 40)),
    stand(916, {
      face: 'calm',
      hair: 'bob',
      top: ['blazer', '#ff7fa8'],
      bottom: ['trousers', '#4a3f8a'],
      l: ['out'],
      r: ['hold', mug],
    }),
    says(1030, 104, 'She has always|been kind to me.', 954, 128, 14),
    at(1080, BASE, potOf('#ffd166', 40)),
  ],
);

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
  'family-ageing',
  'picnic',
  () => park({ path: '#f4cba8' }),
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
        `${word(60, 30, 'OUR HOME', 15, '#c9407f')}${many(['cooking', 'bills', 'quiet time'], (text, i) => `${tick(22, 52 + i * 25)}<text class="word" style="text-anchor:start" x="35" y="${57 + i * 25}" font-size="14" fill="${DARK}">${text}</text>`)}`,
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
