/* The whole family on the sofa. */
const familyHtml = () =>
  indoors({
    floor: '#b0705f',
    rug: '#ffe3c4',
    visitor: stand(0, someone(3, { r: ['hold', mug] }), 1, 0).html,
  });

const familyCast = () => [
  many(
    [
      [756, 14],
      [900, 14],
    ],
    ([x, y], i) =>
      at(
        x,
        y,
        board(
          58,
          50,
          [
            heart(29, 26, 1.5),
            at(29, 32, bun + girlHead(happyFace, ''), 0.38),
            at(29, 44, potOf('#ff8fbd', 4), 0.55),
          ][i],
          '#fff0e4',
          '#e0b050',
        ),
      ),
  ),
  at(850, BASE, sofa3('#d9708a', 210)),
  sit(
    716,
    { ...grandma, face: 'happy', top: ['knit', '#c9a7ff'], bottom: '#7f74b0', arms: holding(mug) },
    0.98,
    BASE - 46,
  ),
  sit(
    850,
    { face: 'happy', top: ['knit', '#ffd166'], bottom: '#7f9fe0', arms: holding(openBook) },
    0.98,
    BASE - 46,
  ),
  sit(984, { ...mum, face: 'happy', top: ['knit', '#8fd0c0'], bottom: '#a8708c', tilt: -5 }, 0.98, BASE - 46),
  child(1088, { top: ['tee', '#ffb84d'], bottom: ['skirt', '#ff7fa8'], l: ['up'], r: ['hold', at(2, 20, tulipBouquet(), 0.8)] }, 0.66),
  stand(604, {
    ...dad,
    face: 'happy',
    top: ['shirt', '#a9b8ff'],
    bottom: ['trousers', '#5b5478'],
    l: ['hip'],
    r: ['hold', mug],
  }),
  pet(784, 326, 0.95),
];
