/* The dressing room: one rack of clothes and a tall mirror. */
/** Natalie's reflection in the standing mirror. */
const reflection = (look) => standingMirror(at(8, 222, stand(50, look, 0.82, 0).html));

const shoeShelf = `<path fill="#c98d5e" d="M0 -92H150V-86H0ZM0 -48H150V-42H0ZM0 -6H150V0H0ZM0 -92H6V0H0ZM144 -92H150V0H144Z"/>${many(
  [
    [14, -92, '#ff7fa8'],
    [62, -92, '#fff'],
    [108, -92, '#4a4560'],
    [14, -48, '#ffd166'],
    [62, -48, '#8fa8ff'],
    [108, -48, '#c98d5e'],
    [14, -6, '#fff'],
    [62, -6, '#e8566f'],
    [108, -6, '#8fd0c0'],
  ],
  ([x, y, colour]) =>
    `<path fill="${colour}" d="M${x} ${y}V${y - 15}H${x + 10}Q${x + 14} ${y - 8} ${x + 28} ${y - 6}V${y}Z"/>`,
)}`;

const closetHtml = () =>
  indoors({
    window: dayWindow,
    floor: '#c98a8f',
    rug: '#fff0e4',
    behind: [
      [236, 258, shoeShelf, 1],
      [390, 256, shoeShelf, 1],
    ],
    visitor: stand(
      0,
      { who: 'cheryl', top: ['knit', '#c9a7ff'], bottom: ['jeans', '#5b6fc0'], r: ['up'] },
      1,
      0,
    ).html,
    sides: [
      [168, 250, pottedPlant, 1.2],
      [1186, 250, pottedPlant, 1.25],
    ],
  });

const closetLook = {
  face: 'happy',
  top: ['wrap', '#ff8fb0'],
  bottom: ['wide', '#fff0dc'],
  l: ['hip'],
  r: ['up'],
};
const closetCast = () => [
  at(545, BASE, wardrobe),
  at(950, BASE, reflection(closetLook)),
  stand(866, closetLook),
  pet(1112, BASE + 6),
  star(930, 74, 9),
  star(1108, 96, 11),
];
