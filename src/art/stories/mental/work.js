/* Work. */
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
  'work-colleagues',
  'office',
  () =>
    indoors({
      window: cityWindow,
      at: [170],
      floor: '#8f8ab8',
      rug: '#dfe6ff',
      garland: false,
      behind: officeLife(),
      visitor: officeVisitor(),
      sides: [[1176, 250, pottedPlant, 1.25]],
    }),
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
  'be-assertive',
  'room',
  () =>
    indoors({
      window: dayWindow,
      floor: '#a97a9c',
      garland: false,
      behind: officeLife(),
      visitor: officeVisitor(),
      sides: [[1176, 250, pottedPlant, 1.25]],
    }),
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
  'build-career-voice',
  'room',
  () =>
    indoors({
      window: null,
      floor: '#7a6a9c',
      rug: '',
      behind: [
        [300, 262, chatting(4, 1), 1],
        [470, 256, stand(0, someone(3, { r: ['hold', mug] }), 1, 0).html, 1],
      ],
      sides: [[1176, 250, pottedPlant, 1.25]],
    }),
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
  'deal-criticism',
  'room',
  () =>
    indoors({
      window: dayWindow,
      floor: '#a98a9c',
      garland: false,
      behind: officeLife(),
      visitor: officeVisitor(),
      sides: [[1176, 250, pottedPlant, 1.25]],
    }),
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
  'work-gossip',
  'office',
  () =>
    indoors({
      window: cityWindow,
      at: [170],
      floor: '#7f7aa8',
      rug: '#dfe6ff',
      garland: false,
      behind: officeLife(),
      visitor: officeVisitor(),
      sides: [[1176, 250, pottedPlant, 1.25]],
    }),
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
