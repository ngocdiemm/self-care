/* Holidays in the town square. */
const squareHtml = () =>
  `${many(
    [
      [120, 60, 44],
      [330, 90, 60],
      [480, 50, 36],
    ],
    ([x, y, r]) => firework(x, y, r),
  )}${street()}`;

const squareCast = () => [
  firework(700, 44, 34),
  firework(1090, 60, 38),
  many([590, 660, 1010, 1080], (x, i) =>
    at(x, 128 + (i % 2) * 14, lantern(i % 2 ? '#ffb84d' : '#e8485f'), 0.9),
  ),
  lightString(540, 88, 1130, 88, 12),
  at(608, BASE, christmasTree, 0.88),
  at(660, BASE + 4, gift('#8fd0c0', '#ff7fa8'), 0.9),
  at(1078, BASE, blossomTree('#ffd166'), 0.95),
  stand(740, {
    who: 'sherry',
    face: 'happy',
    top: ['qipao', '#f0568f'],
    bottom: ['qipao', '#f0568f'],
    shoes: '#ffd166',
    isShort: true,
    l: ['up'],
    r: ['down'],
  }),
  stand(850, {
    face: 'happy',
    top: ['knit', '#e8485f'],
    bottom: ['aodai', '#e8485f'],
    shoes: '#ffd166',
    l: ['heart'],
    r: ['down'],
  }),
  stand(962, {
    who: 'vilect',
    face: 'happy',
    top: ['knit', '#2f8f7c'],
    bottom: ['trousers', '#4a4560'],
    l: ['down'],
    r: ['up'],
  }),
];
