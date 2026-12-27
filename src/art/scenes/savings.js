/* Planning the month at the kitchen table, with jars and a piggy bank. */
const savingsHtml = () =>
  indoors({
    window: dayWindow,
    at: [190],
    floor: '#d0906a',
    rug: '#fff0d6',
    garland: false,
    behind: [
      [300, 262, armchair, 1],
      [430, 250, bookcase, 0.86],
      [1030, 248, wardrobe, 0.8],
    ],
    visitor: null,
    sides: [[1190, 252, pottedPlant, 1.25]],
  });

const savingsCast = () => [
  behind(700, {
    face: 'happy',
    hair: 'bun',
    top: ['knit', '#ffd166'],
    l: ['hold'],
    r: ['give', coin(0, -6)],
  }),
  behind(990, { who: 'vilect', face: 'happy', top: ['shirt', '#a9d8ff'], l: ['hold', mug], r: ['hold'] }),
  at(590, BASE, table(510, '#ffc7a8')),
  at(806, BASE - 92, piggy, 1.2),
  at(886, BASE - 92, moneyJar('HOME', '#5fae9a', 6)),
  at(1060, BASE - 92, moneyJar('TRIP', '#8f7ff0', 3)),
  at(640, BASE - 92, at(0, -14, openBook)),
  coin(800, 128),
  coin(818, 100),
  pet(618),
];
