/* Studying together in a library full of books. */
const libraryHtml = () =>
  indoors({
    window: dayWindow,
    at: [170],
    floor: '#a8785e',
    rug: '#ffe3c4',
    behind: [
      [430, 248, bookcase, 0.86],
      [640, 248, bookcase, 0.86],
      [850, 248, bookcase, 0.86],
      [1060, 248, bookcase, 0.86],
      [280, 264, deskWorker(1), 0.92],
      [420, 262, stand(0, someone(5, { r: ['hold', openBook] }), 1, 0).html, 0.92],
    ],
    visitor: stand(0, someone(3, { r: ['hold', openBook] }), 1, 0).html,
    sides: [[1190, 252, pottedPlant, 1.25]],
  });

const libraryCast = () => [
  behind(700, { face: 'study', hair: 'pony', top: ['blazer', '#ff7fa8'], l: ['hold'], r: ['hold'], tilt: 4 }),
  behind(846, { who: 'cheryl', face: 'happy', top: ['knit', '#c9a7ff'], l: ['hold'], r: ['up'] }),
  behind(990, {
    who: 'sherry',
    face: 'happy',
    top: ['hoodie', '#8fe0c8'],
    l: ['hold'],
    r: ['hold', mug],
    tilt: -5,
  }),
  at(590, BASE, table(510, '#d9a066')),
  at(700, BASE - 92, at(0, -14, openBook), 1.2),
  at(800, BASE - 92, laptop, 1.1),
  at(944, BASE - 92, papers),
  at(616, BASE - 92, at(0, -12, mug)),
  at(1062, BASE - 92, potOf('#ffd166', 16), 0.7),
];
