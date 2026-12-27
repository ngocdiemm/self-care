/* Arms of people who stand or sit. */
const hugging = (color, skin) =>
  `<path fill="none" stroke="${color}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" d="M54 -94Q38 -58 68 -60M106 -94Q122 -58 92 -60"/>
  <path fill="#fff" d="M70 -78H90V-60Q90 -54 84 -54H76Q70 -54 70 -60Z"/>${at(80, -68, `<path fill="${LIPS}" d="${HEART_PATH}"/>`, 0.6)}<circle cx="69" cy="-62" r="6.500" fill="${skin}"/><circle cx="91" cy="-62" r="6.500" fill="${skin}"/>${steam(76, -84)}`;

const resting = (color, skin) =>
  `<path fill="none" stroke="${color}" stroke-width="15" stroke-linecap="round" d="M54 -94Q38 -72 32 -46M106 -94Q122 -72 128 -46"/><circle cx="29" cy="-35" r="7" fill="${skin}"/><circle cx="131" cy="-35" r="7" fill="${skin}"/>`;

const ARMS = {
  down: ['M33 -158Q19 -134 21 -108', 21, -101],
  hip: ['M33 -158L8 -134 30 -116', 34, -114],
  up: ['M33 -158Q12 -170 6 -200', 5, -208],
  hold: ['M33 -158Q10 -128 36 -126', 42, -127],
  heart: ['M33 -158Q8 -132 40 -143', 46, -145],
  out: ['M33 -158Q12 -150 -10 -149', -17, -149],
  give: ['M33 -158Q17 -130 -8 -130', -15, -131],
  face: ['M33 -158Q2 -146 20 -178', 24, -184],
  crossed: ['M33 -158Q12 -126 60 -133', 62, -133],
  back: ['M33 -158Q20 -136 34 -122'],
};

const armHtml = ([pose, thing = '', className = ''], isRight, { colour, skin, isShort }) => {
  const [path, x, y] = ARMS[pose];
  const flip = isRight ? 'translate(100 0) scale(-1 1)' : '';
  const hand = x === undefined ? '' : `<circle cx="${x}" cy="${y}" r="6" fill="${skin}"/>`;
  const sleeve = isShort ? `<circle cx="33" cy="-155" r="8.500" fill="${colour}"/>` : '';
  const held = thing && at(isRight ? 100 - x : x, y, thing);
  return `<g class="${className}"${className ? ` style="transform-origin:${isRight ? 67 : 33}px -158px"` : ''}>${held}<g transform="${flip}"><path fill="none" stroke="${isShort ? skin : colour}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" d="${path}"/>${sleeve}${hand}</g></g>`;
};

/** Sitting cross-legged. x is the middle, y the seat. */
const holding = (thing) => (colour, skin) =>
  `<path fill="none" stroke="${colour}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" d="M54 -94Q38 -56 62 -56M106 -94Q122 -56 98 -56"/>${at(80, -58, thing)}<circle cx="64" cy="-56" r="6.500" fill="${skin}"/><circle cx="96" cy="-56" r="6.500" fill="${skin}"/>`;

const onHeart = (colour, skin) =>
  `<path fill="none" stroke="${colour}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" d="M54 -94Q38 -60 74 -58M106 -94Q122 -66 90 -82"/><circle cx="78" cy="-58" r="6.500" fill="${skin}"/><circle cx="85" cy="-84" r="6.500" fill="${skin}"/>`;
