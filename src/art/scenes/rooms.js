/* Rooms behind the people. The middle of a picture is x = 838. */
/** An open door in the left wall with light behind it, and somebody who walks by there. */
const openDoor = (wall, visitor = null) =>
  `${wall.quad(-2, 112, 62, BACK_WALL, 'fill="#fff6ee"')}${wall.quad(6, 104, 70, BACK_WALL, 'fill="#ffdf9e"')}${wall.quad(6, 104, 200, BACK_WALL, 'fill="#e8b47c"')}${wall.quad(62, 96, 92, 150, 'fill="#fff6ee"')}${wall.quad(66, 92, 98, 144, 'fill="#ff9fc6"')}${visitor ? at(36, 241, visitor, 0.56) : at(30, 240, pottedPlant, 0.75)}
  <path fill="#ffe3a3" opacity=".2" d="M6 ${wall.slope(6, BACK_WALL)}L104 ${wall.slope(104, BACK_WALL)}L330 292L250 346H40Z"/>`;

/** A wide opening in the back wall: the next room, further away, with its own floor and light.
    things are placed in that room as [x, y, drawing, size], x from 0 to w and y from 226 to 250. */
const nextRoom = (x, w, { wall = '#f7b08f', floor = '#b0705f', things = [], base = BACK_WALL } = {}) =>
  `<svg x="${x}" y="40" width="${w}" height="${base - 40}" viewBox="0 40 ${w} ${base - 40}"><rect y="40" width="${w}" height="220" fill="${wall}"/>${at(w / 2 - 52, 70, nightWindow, 0.45)}<rect y="206" width="${w}" height="70" fill="${floor}"/><path stroke="${darker(floor, 0.9)}" stroke-width="1.500" d="${raysTo(w / 2, 150, 206, everyFrom(-w, 2 * w, 18))}"/><rect y="202" width="${w}" height="4" fill="#fff" opacity=".6"/>${at(w / 2, 40, pendantLamp(14), 0.8)}${byDepth(things, () => 0.46)}</svg><path fill="none" stroke="#fff6ee" stroke-width="9" d="M${x} ${base}V40H${x + w}V${base}"/><path fill="#ffe3a3" opacity=".16" d="M${x} ${base}H${x + w}L${x + w - 60} 330H${x - 130}Z"/>`;

/** An indoor room. window: night, day or none; at: where the windows hang;
    behind: people and furniture further back, as [x, y, drawing, size]; visitor: somebody at the door. */
const indoors = ({
  floor = '#c98a94',
  window = nightWindow,
  at: xs = [200],
  rug = '#ffe3ee',
  wall = '',
  garland = true,
  isTiled = false,
  behind: far = [],
  visitor = null,
  sides = [
    [168, 250, pottedPlant, 1.25],
    [500, 246, pottedPlant, 1.2],
    [1176, 250, pottedPlant, 1.25],
  ],
} = {}) => {
  const left = sideWall(150);
  const right = sideWall(1238);
  const isDay = window === dayWindow || window === cityWindow;
  return `${wall}${window ? many(xs, (x) => at(x, 34, window)) : ''}<rect ${FULL} y="${BACK_WALL - 9}" height="9" fill="#fff" opacity=".6"/>${floorBoards(floor, { isTiled })}
  ${window ? many(xs, (x) => `<path fill="${isDay ? '#fff3c4' : '#c9d3ff'}" opacity="${isDay ? 0.26 : 0.12}" d="M${x + 10} ${BACK_WALL}H${x + 220}L${x + 110} 312H${x - 190}Z"/>`) : ''}
  ${left.html}${right.html}${openDoor(left, visitor)}${right.quad(1290, 1420, 60, 170, 'fill="#fff6ee"')}${right.quad(1300, 1408, 68, 162, 'fill="#ffb8d2"')}
  ${garland ? lightString(-420, -14, 150, 22, 30) + lightString(150, 22, 560, 20, 30) + lightString(560, 20, 1238, 22, 22) + lightString(1238, 22, 1650, -14, 30) : ''}
  ${rug ? rugAt(838, 316, 300, rug) : ''}${byRoomDepth([...sides, ...far])}${at(-150, 372, pottedPlant, 2.3)}${at(1290, 372, pottedPlant, 2.4)}`;
};

const bathroom = (window = nightWindow, colour = '#a9dcd8') =>
  indoors({
    wall: tilesHtml(colour),
    window,
    floor: '#8fb8d0',
    rug: '#fff0f6',
    garland: false,
    isTiled: true,
    sides: [
      [500, 246, pottedPlant, 1.1],
      [1176, 250, pottedPlant, 1.2],
      [290, 250, `${table(170, '#fff0f6', 70)}${at(16, -70, counterBottles, 1.1)}`, 1.1],
    ],
  });

const clinic = () =>
  indoors({
    wall: tilesHtml('#bfe8e2'),
    window: dayWindow,
    at: [180],
    floor: '#9ccfcb',
    rug: '',
    garland: false,
    isTiled: true,
    visitor: stand(0, someone(4), 1, 0).html,
    behind: [
      [250, 256, sit(0, { ...someone(5), top: ['knit', '#c9a7ff'], bottom: '#4a5a9f' }, 1, -34).html, 1],
      [355, 256, sit(0, { ...someone(1), top: ['knit', '#ffd166'], bottom: '#4a4560' }, 1, -34).html, 1],
      [
        170,
        258,
        '<path fill="#fff6ee" d="M0 -44H400V-30H0Z"/><path fill="#7fb8b4" d="M24 -30H38V0H24ZM362 -30H376V0H362Z"/>',
        1,
      ],
    ],
    sides: [
      [500, 246, pottedPlant, 1.2],
      [1176, 250, pottedPlant, 1.2],
    ],
  });

/* Colleagues at work, further back in the office */
const officeLife = () => [
  [250, 262, deskWorker(1), 0.92],
  [395, 252, deskWorker(4), 0.92],
];
const officeVisitor = () => stand(0, someone(2, { r: ['hold', mug] }), 1, 0).html;

/* Other guests in a cafe or a restaurant */
const cafeGuests = () => [
  [270, 264, tableForTwo(0, 1), 0.92],
  [430, 250, tableForTwo(5, 3, '#ffd3e4'), 0.88],
];
