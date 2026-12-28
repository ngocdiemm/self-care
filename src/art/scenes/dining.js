/* A sunny dining room: everybody eats in their own way, at the same table. */
const fishPlate = `<ellipse rx="46" ry="9" fill="#fff"/><path fill="#8fb4d8" d="M-34 -8Q-12 -24 16 -9L32 -18 29 -6 32 4 16 -4Q-12 6 -34 -8Z"/><path fill="none" stroke="#fff" stroke-width="2" opacity=".7" d="M-8 -14Q-4 -8 -8 -3M2 -13Q6 -8 2 -3"/><circle cx="-24" cy="-9" r="2" fill="${DARK}"/>`;
const avocado = '<path fill="#5f8f4a" d="M0 -30C9 -30 17 -13 15 -6 13 2 -13 2 -15 -6 -17 -13 -9 -30 0 -30Z"/><path fill="#e4efa0" d="M0 -25C6 -25 12 -12 11 -7 9 -2 -9 -2 -11 -7 -12 -12 -6 -25 0 -25Z"/><circle cy="-10" r="5.500" fill="#a8643f"/>';
const saladBowl = `<g fill="#5fbf7f"><circle cx="-20" cy="-26" r="11"/><circle cx="0" cy="-31" r="13"/><circle cx="20" cy="-26" r="11"/></g><circle cx="-9" cy="-26" r="6" fill="#ff7f6b"/><circle cx="11" cy="-29" r="6" fill="#ffd166"/><circle cx="24" cy="-22" r="5" fill="#ff7f6b"/><path fill="#fff" d="M-36 -22H36Q33 0 14 2H-14Q-33 0 -36 -22Z"/><path fill="#ffc4d6" d="M-35 -16H35L33 -10H-33Z"/>`;
const riceBowl = (rice = '#fffaf0', bowl = '#7f9fe0') =>
  `<path fill="${rice}" d="M-25 -20Q-20 -38 0 -38 20 -38 25 -20Z"/><path fill="${bowl}" d="M-28 -21H28Q26 0 10 2H-10Q-26 0 -28 -21Z"/>`;
const tofuPlate = `<ellipse rx="40" ry="8" fill="#fff"/>${many([-20, 0, 20], (x) => `<rect x="${x - 9}" y="-19" width="18" height="15" rx="3" fill="#fff0c9"/><path fill="#d9a066" d="M${x - 9} -19H${x + 9}V-15H${x - 9}Z"/>`)}<path fill="#5fbf7f" d="M-8 -19q8 -10 16 0Z"/>`;
const eggsPlate =
  '<ellipse rx="40" ry="8" fill="#fff"/><path fill="#fffaf0" stroke="#efe2d2" stroke-width="1.500" d="M-32 -6Q-30 -16 -16 -14 -2 -17 0 -7 2 -17 18 -14 32 -15 32 -6 20 1 0 -2 -20 1 -32 -6Z"/><circle cx="-16" cy="-9" r="6" fill="#ffb84d"/><circle cx="17" cy="-9" r="6" fill="#ffb84d"/>';
const oilBottle =
  '<path fill="#c9b84a" d="M-10 0V-34L-4 -44V-56H4V-44L10 -34V0Z"/><path fill="#7a5a3a" d="M-5 -62H5V-54H-5Z"/><rect x="-10" y="-28" width="20" height="17" fill="#fff6ee"/><circle cy="-19" r="4.500" fill="#7f9f4a"/>';
const breadLoaf =
  '<path fill="#d9954f" d="M-34 0Q-42 -22 -16 -24H18Q42 -22 34 0Z"/><path fill="none" stroke="#fff0d0" stroke-width="3" stroke-linecap="round" d="M-16 -18L-8 -7M0 -19L8 -8M16 -18L24 -8"/>';
const milkTea =
  '<path fill="#e8c09a" d="M-13 -40H13L9 0H-9Z"/><path fill="#fff" opacity=".5" d="M-13 -40H13L12 -32H-12Z"/><g fill="#5b3a2f"><circle cx="-5" cy="-5" r="3"/><circle cx="2" cy="-4" r="3"/><circle cx="6" cy="-10" r="3"/><circle cx="-2" cy="-11" r="3"/></g><path stroke="#ff7fa8" stroke-width="4" d="M2 -40L7 -62"/><path fill="#fff" d="M-16 -44H16V-38H-16Z"/>';

const diningRoom = (more = {}) =>
  indoors({ window: dayWindow, floor: '#d9a27a', rug: '#fff0dc', garland: false, ...more });

const diningHtml = () =>
  diningRoom({
    behind: [
      [270, 264, tableForTwo(0, 1), 0.92],
      [430, 250, tableForTwo(5, 3, '#ffd3e4'), 0.88],
    ],
    visitor: stand(0, someone(2, { r: ['hold', mug] }), 1, 0).html,
    sides: [[1180, 250, pottedPlant, 1.25]],
  });

const onTable = (x, thing, scale = 1) => at(x, BASE - 92, thing, scale);

const diningCast = () => [
  behind(690, { who: 'sherry', face: 'happy', top: ['tee', '#ffd166'], l: ['up'], r: ['hold'] }),
  behind(838, { face: 'happy', top: ['knit', '#ff9fc6'], l: ['hold'], r: ['hold'] }),
  behind(986, { who: 'vilect', face: 'happy', top: ['shirt', '#8fd0c0'], l: ['hold'], r: ['hold'] }),
  at(590, BASE, table(510, '#e8a878')),
  onTable(690, noodles),
  onTable(764, tulipVase('#fff'), 0.72),
  onTable(838, saladBowl, 0.95),
  onTable(912, avocado, 0.9),
  onTable(986, fishPlate),
  onTable(1062, oilBottle, 0.85),
  pet(618),
];
