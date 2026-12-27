/* What to wear, one picture for every occasion. Trousers only. */
const shapeLook = {
  face: 'happy',
  top: ['tee', '#ff8fb0'],
  isShort: true,
  bottom: ['wide', '#4a5a9f'],
  l: ['hip'],
  r: ['hip'],
};

story(
  'wear-shape',
  'closet',
  () => indoors({ floor: '#b8788f', rug: '#ffe9d6', window: dayWindow }),
  () => [
    at(900, BASE, reflection(shapeLook)),
    stand(780, shapeLook),
    says(650, 96, 'Hello, waist!', 738, 116, 16),
    badge(644, 226, 'high waist, wide leg', '#a13a6e', 13),
    star(884, 70, 9),
    star(1070, 150, 10),
  ],
);

story(
  'wear-rack',
  'closet',
  () => indoors({ floor: '#a8607f', window: dayWindow, sides: [[500, 246, shoeShelf, 0.9]] }),
  () => [
    at(575, BASE, wardrobe),
    stand(870, {
      hair: 'pony',
      face: 'happy',
      top: ['knit', '#8fe0c8'],
      bottom: ['wide', '#fff0dc'],
      l: [
        'give',
        '<path fill="none" stroke="#8a8592" stroke-width="2.500" d="M0 0V8"/><path fill="#ffd166" d="M-18 20L0 7 18 20 14 27V84H-14V27Z"/>',
      ],
      r: ['hip'],
    }),
    stand(1010, {
      who: 'sherry',
      face: 'happy',
      top: ['tee', '#ff9fc6'],
      bottom: ['wide', '#6f7fd0'],
      l: ['heart'],
      r: ['hold', phone],
    }),
    badge(690, 84, '9 pieces, 20 outfits', '#a13a6e', 14),
  ],
);

story(
  'wear-class',
  'office',
  () =>
    indoors({
      window: dayWindow,
      floor: '#b88a6a',
      rug: '',
      garland: false,
      behind: [
        [240, 264, deskWorker(5), 0.92],
        [400, 254, deskWorker(3), 0.92],
        [1130, 256, chatting(0, 1), 0.9],
      ],
      visitor: stand(0, someone(2, { r: ['hold', openBook] }), 1, 0).html,
      sides: [],
    }),
  () => [
    at(
      850,
      40,
      board(
        200,
        112,
        `${word(100, 34, 'MONDAY', 18, '#ffd166')}<path stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7" d="M28 58H150M28 74H172M28 90H120"/>`,
        '#2f7a68',
        '#c98d5e',
      ),
    ),
    stand(764, {
      hair: 'pony',
      face: 'happy',
      top: ['blazer', '#a9c8ff'],
      bottom: ['wide', '#3f5690'],
      l: ['hold', openBook],
      r: ['up'],
    }),
    at(930, BASE, table(190, '#d9a066', 80)),
    at(1010, BASE - 80, papers),
    at(1084, BASE - 80, at(0, -12, mug)),
  ],
);

story(
  'wear-present',
  'room',
  () =>
    indoors({
      window: cityWindow,
      at: [170],
      floor: '#7a6a9c',
      rug: '#ffe3ee',
      garland: false,
      behind: [[320, 262, chatting(4, 3), 0.92]],
      visitor: officeVisitor(),
      sides: [[500, 246, pottedPlant, 1.2]],
    }),
  () => [
    at(
      560,
      50,
      board(
        150,
        108,
        `<path fill="none" stroke="#ff7fa8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M22 84L54 62 88 68 128 26"/><path stroke="#c9b8e8" stroke-width="3" d="M18 94H132"/>`,
        '#fff',
        '#5b4a8f',
      ),
    ),
    stand(800, {
      hair: 'pony',
      face: 'happy',
      top: ['blazer', '#f2d9b4'],
      bottom: ['wide', '#2f2a48'],
      shoes: '#4a3a55',
      l: ['out'],
      r: ['hold', paper],
    }),
    behind(1010, { ...professor, l: ['hold'], r: ['face'] }),
    at(906, BASE, table(210, '#c98d5e')),
    at(932, BASE - 92, papers),
    says(906, 62, 'Interesting!|Go on.', 984, 112, 15),
  ],
);

story(
  'wear-interview',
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
    stand(730, {
      face: 'happy',
      top: ['blazer', '#3f4f8f'],
      bottom: ['wide', '#3f4f8f'],
      shoes: '#2f2a48',
      l: ['down'],
      r: ['hold', clipboard],
    }),
    behind(910, { ...someone(4), top: ['blazer', '#e8788a'], l: ['hold'], r: ['hold', pen] }),
    behind(1030, { ...someone(1), extra: roundGlasses, l: ['hold'], r: ['hold'] }),
    at(836, BASE, table(270, '#fff0e4')),
    at(930, BASE - 92, papers),
    says(970, 50, 'Tell us|about you.', 926, 92, 15),
  ],
);

story(
  'wear-weekend',
  'picnic',
  () => street(),
  () => [
    stand(760, {
      face: 'happy',
      top: ['knit', '#ffb84d'],
      bottom: ['wide', '#fff0dc'],
      l: ['hold', mug],
      r: ['down', shoppingBag('#ff9fc6')],
    }),
    stand(910, {
      who: 'sherry',
      face: 'happy',
      top: ['hoodie', '#8fe0c8'],
      bottom: ['wide', '#6f8fd8'],
      l: ['heart'],
      r: ['up'],
    }),
    says(1050, 84, 'You look|great!', 950, 112, 16),
    pet(1050, BASE + 4),
  ],
);

story(
  'wear-date',
  'square',
  () => `${night()}${street()}`,
  () => [
    lightString(560, 60, 1120, 60, 26),
    stand(770, {
      face: 'happy',
      top: ['wrap', '#e8485f'],
      bottom: ['wide', '#3a2a5a'],
      shoes: '#ffd166',
      l: ['hip'],
      r: ['hold', posy],
    }),
    stand(904, {
      who: 'vilect',
      face: 'happy',
      top: ['shirt', '#a9c8ff'],
      bottom: ['trousers', '#4a4560'],
      l: ['heart'],
      r: ['down'],
    }),
    heart(838, 84, 1.5),
    badge(1040, 176, 'no dress needed', '#c9407f', 14),
  ],
);

story(
  'wear-party',
  'family',
  () =>
    indoors({
      floor: '#8a4f94',
      rug: '#ffe0ee',
      behind: [
        [270, 262, chatting(2, 1), 0.92],
        [430, 252, chatting(4, 3), 0.92],
      ],
      sides: [[1176, 250, pottedPlant, 1.25]],
    }),
  () => [
    at(600, BASE, balloons),
    stand(790, {
      face: 'happy',
      top: ['wrap', '#1f9f80'],
      bottom: ['wide', '#1f9f80'],
      shoes: '#ffd166',
      l: ['up'],
      r: ['hold', glass],
    }),
    stand(930, {
      who: 'cheryl',
      face: 'happy',
      top: ['shirt', '#8f3f6f'],
      bottom: ['wide', '#8f3f6f'],
      shoes: '#ffd166',
      l: ['hold', glass],
      r: ['up'],
    }),
    at(1070, BASE, balloons),
    star(700, 90, 9),
    star(1010, 70, 11),
  ],
);

story(
  'wear-weather',
  'park',
  () => park({ life: ['juice'] }),
  () => [
    '<circle cx="590" cy="74" r="26" fill="#ffdf7a"/><circle cx="590" cy="74" r="44" fill="#ffdf7a" opacity=".25"/>',
    stand(730, {
      hair: 'pony',
      face: 'happy',
      isShort: true,
      top: ['tee', '#8fd0f0'],
      bottom: ['wide', '#fff3dc'],
      l: ['hip'],
      r: ['hold', glass],
    }),
    stand(930, {
      who: 'sherry',
      face: 'happy',
      top: ['blazer', '#c98d5e'],
      bottom: ['wide', '#5b4a72'],
      shoes: '#7a4a3e',
      over: at(50, -166, scarf),
      l: ['hold', mug],
      r: ['down'],
    }),
    at(
      1060,
      40,
      '<path fill="#fff" d="M0 22Q-16 22 -16 8 -14 -4 0 -4 6 -20 24 -18 42 -16 44 0 58 0 58 12 56 22 44 22Z"/>',
    ),
    many([1052, 1076, 1100], (x, i) => `<circle cx="${x}" cy="${80 + (i % 2) * 14}" r="4" fill="#fff"/>`),
    badge(590, 146, '33°C', '#d9603f', 15),
    badge(1080, 134, '5°C', '#3f6fb8', 15),
  ],
);
