/* Colleagues around one table. */
const officeHtml = () =>
  indoors({
    window: cityWindow,
    at: [170],
    floor: '#8f8ab8',
    rug: '#dfe6ff',
    garland: false,
    behind: officeLife(),
    visitor: officeVisitor(),
    sides: [[1176, 250, pottedPlant, 1.25]],
  });

const officeCast = () => [
  at(
    962,
    8,
    board(
      150,
      72,
      `<path fill="none" stroke="#3fae86" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M20 52L52 38 80 44 128 18"/>`,
      '#fff',
      '#5b6fc0',
    ),
  ),
  behind(652, { who: 'man', top: ['shirt', '#ffd166'], l: ['up'], r: ['hold'] }),
  behind(776, { face: 'happy', hair: 'pony', top: ['blazer', '#ff7fa8'], l: ['hold'], r: ['hold'] }),
  behind(900, {
    who: 'woman',
    skin: '#8a5a3c',
    tone: '#1f1518',
    hair: 'curls',
    top: ['shirt', '#8fd0c0'],
    l: ['hold'],
    r: ['out'],
  }),
  behind(1030, {
    who: 'man',
    skin: '#f0c9a8',
    tone: '#8a4a2a',
    face: 'soft',
    extra: roundGlasses,
    top: ['knit', '#8fa8ff'],
    l: ['hold'],
    r: ['hold'],
  }),
  at(590, BASE, table(500, '#c9d3f5')),
  at(744, BASE - 92, laptop, 1.15),
  at(1000, BASE - 92, laptop, 1.1),
  at(660, BASE - 92, at(0, -12, mug)),
  at(850, BASE - 92, papers),
  at(930, BASE - 92, at(0, -12, mug)),
];
