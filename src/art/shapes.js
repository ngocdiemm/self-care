/* Things you meet in the city: lights, trees, vehicles and a cat.
   Every shape stands on y = 0 at its own left edge, so a place is just a translate(). */

/** Same "random" city on every visit. */
const seededRandom = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const at = (x, y, html, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${html}</g>`;

/** A cable of bulbs hanging from one point to another. */
const lightString = (x1, y1, x2, y2, sag = 26) => {
  const count = Math.round(Math.hypot(x2 - x1, y2 - y1) / 17);
  const bulbs = Array.from({ length: count - 1 }, (_, i) => {
    const t = (i + 1) / count;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t + sag * 4 * t * (1 - t) * 0.5;
    return `<circle class="bulb g${i % 5} b${i % 3}" cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="3.4"/>`;
  }).join('');
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2 + sag;
  return `<path class="cable" d="M${x1} ${y1}Q${midX} ${midY} ${x2} ${y2}"/>${bulbs}`;
};

const lamp = (height = 120) =>
  `<circle class="halo" cx="0" cy="${-height}" r="34"/><path class="pole" d="M0 0V${-height + 8}M-7 0H7"/><circle class="globe" cx="0" cy="${-height}" r="9"/>`;

const tree = (tone, bulbs = true) => {
  const leaves = [
    [-22, -74, 26],
    [20, -78, 28],
    [0, -100, 30],
    [-4, -66, 24],
  ];
  const lights = [
    [-30, -76],
    [-12, -98],
    [12, -112],
    [26, -84],
    [4, -72],
    [-16, -60],
    [34, -66],
  ];
  return `<path class="trunk" d="M-5 0L-3 -56H4L6 0Z"/><g class="leaves ${tone}">${leaves
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`)
    .join('')}</g>${
    bulbs
      ? lights
          .map(([x, y], i) => `<circle class="bulb g${i % 5} b${i % 3}" cx="${x}" cy="${y}" r="2.8"/>`)
          .join('')
      : ''
  }`;
};

const cat = `<path fill="#fff3ea" d="M4 0Q0 -20 12 -26L10 -40 18 -34H26L34 -40 32 -26Q44 -18 40 0Z"/>
  <path fill="none" stroke="#fff3ea" stroke-width="5" stroke-linecap="round" d="M39 -4Q58 -4 52 -22"/>
  <path fill="#ffab85" d="M10 -40L18 -34 11 -29ZM30 -12Q42 -14 40 0H28Z"/>
  <path fill="none" stroke="#3a2350" stroke-width="1.8" stroke-linecap="round" d="M14 -26Q16 -23 18 -26M25 -26Q27 -23 29 -26M20 -22L21.500 -20.500 23 -22"/>`;

/** A wooden terrace, 256 wide, with a flower hedge between the people and the road. */
const terraceBack = `<path class="rail" d="M4 0V-34M52 0V-34M100 0V-34M148 0V-34M196 0V-34M252 0V-34M0 -34H256M0 -18H256"/>
  <path fill="#ffc98f" d="M-6 14L6 -6H250L262 14Z"/><path fill="#d98f5c" d="M-6 14H262V24H-6Z"/><ellipse cx="128" cy="4" rx="104" ry="8" fill="#fff0f6" opacity=".8"/>`;
const terraceFront = `<g fill="#2f9f8f">${Array.from({ length: 14 }, (_, i) => `<circle cx="${i * 20 - 2}" cy="24" r="12"/>`).join('')}<rect x="-12" y="24" width="282" height="12"/></g>${Array.from(
  { length: 18 },
  (_, i) => `<circle class="g${i % 5}" cx="${i * 15.5 - 4}" cy="${20 + (i % 3) * 5}" r="3.6"/>`,
).join('')}`;
const terrace = terraceBack + terraceFront;

/* Vehicles face right. Each one is its own small picture, so the browser can move it cheaply. */
const wheels = (...xs) =>
  xs
    .map(
      (x) =>
        `<circle cx="${x}" cy="-9" r="9" fill="#1b1638"/><circle cx="${x}" cy="-9" r="4" fill="#d9d3f2"/>`,
    )
    .join('');

const VEHICLES = {
  car: (
    color,
  ) => `<path fill="${color}" d="M4 -10Q0 -30 16 -32L30 -50Q34 -54 42 -54H70Q78 -54 83 -48L94 -34 112 -30Q120 -28 118 -10Z"/>
    <path fill="#fff" opacity=".78" d="M27 -34L38 -47H52V-34ZM57 -47H70Q75 -47 78 -43L85 -34H57Z"/>${wheels(28, 94)}`,
  convertible: (color) => `<path fill="none" stroke="#fff" stroke-width="3" d="M76 -32L66 -48"/>
    <path fill="#3a2350" d="M40 -56Q30 -52 14 -58 24 -46 38 -44Z"/><circle cx="48" cy="-50" r="10" fill="#f9cfb1"/><path fill="#3a2350" d="M37 -48Q36 -63 49 -62 58 -61 58 -54 48 -57 44 -46Z"/>
    <path fill="#2a1f4a" d="M49 -53H59V-49H51Z"/><path fill="#fff" d="M38 -40H60V-30H38Z"/>
    <path fill="${color}" d="M2 -10Q0 -34 14 -34H84L112 -29Q120 -27 118 -10Z"/><path fill="#fff" opacity=".5" d="M10 -24H108V-21H10Z"/>${wheels(26, 94)}`,
  bus: (
    color,
  ) => `<rect x="0" y="-66" width="150" height="58" rx="11" fill="${color}"/><path fill="#fff" opacity=".55" d="M0 -24H150V-19H0Z"/>
    ${[10, 36, 62, 88].map((x) => `<rect x="${x}" y="-56" width="21" height="22" rx="4" fill="#ffe9b0"/>`).join('')}<rect x="116" y="-56" width="28" height="26" rx="5" fill="#ffe9b0"/>${wheels(32, 118)}`,
  scooter: (
    color,
  ) => `<path fill="#3a2350" d="M26 -66Q12 -60 4 -66 10 -54 24 -52Z"/><path fill="#8feae2" d="M22 -28L24 -48Q30 -56 38 -48L44 -30Z"/>
    <path fill="none" stroke="#8feae2" stroke-width="7" stroke-linecap="round" d="M32 -44L52 -38"/><path fill="none" stroke="#5f7fd6" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="M32 -27H46L48 -12"/>
    <circle cx="33" cy="-62" r="9" fill="#f9cfb1"/><path fill="#ffdf9e" d="M21 -62Q21 -75 33 -75 45 -75 45 -64L30 -63Z"/>
    <path fill="${color}" d="M4 -12Q4 -27 20 -27H36Q42 -13 52 -13L54 -40H61L64 -10H30Z"/>${wheels(16, 62)}`,
};
const VEHICLE_WIDTH = { car: 120, convertible: 120, bus: 150, scooter: 74 };

const vehicleSvg = (type, color) => {
  const width = VEHICLE_WIDTH[type];
  return `<svg viewBox="0 -80 ${width + 76} 92" style="width:${((width + 76) / 12).toFixed(2)}%"><ellipse cx="${width / 2}" cy="3" rx="${width / 2}" ry="5" fill="${color}" opacity=".4"/>
    <path fill="url(#beam)" d="M${width - 6} -26L${width + 76} -34V2L${width - 6} -16Z"/>${VEHICLES[type](color)}
    <circle cx="${width - 5}" cy="-21" r="4" fill="#fffbe0"/><circle cx="4" cy="-20" r="3" fill="#ff5d7a"/></svg>`;
};

/** @param {[type, color, seconds, delay][]} list vehicles of one lane; `direction` is "right" or "left" */
const laneHtml = (direction, list, shift) =>
  `<div class="lane ${direction}">${list
    .map(
      ([type, color, seconds, delay]) =>
        `<div class="ride" style="animation-duration:${seconds}s;animation-delay:-${delay + shift}s">${vehicleSvg(type, color)}</div>`,
    )
    .join('')}</div>`;

/** `shift` seconds, so that two streets on one page do not move alike */
const trafficHtml = (shift = 0) =>
  `<div class="traffic" aria-hidden="true">${laneHtml(
    'left',
    [
      ['car', '#8feae2', 27, 3],
      ['bus', '#ff9a76', 27, 12],
      ['car', '#d3bcff', 27, 20.5],
    ],
    shift,
  )}${laneHtml(
    'right',
    [
      ['convertible', '#ff7fb2', 22, 8.5],
      ['scooter', '#ffd166', 22, 14],
      ['car', '#6ea8ff', 22, 19.5],
      ['scooter', '#ff8f8f', 22, 2.5],
    ],
    shift,
  )}</div>`;

/* Helpers for the scenes under the guides: 340 tall, with an indoor floor at 262 */
const PLACE_HEIGHT = 340;
const FLOOR = 262;
const many = (list, draw) => list.map(draw).join('');
const lampRow = (xs, y, height) =>
  many(
    xs,
    (x, i) =>
      (xs[i + 1] ? lightString(x, y - height + 6, xs[i + 1], y - height + 6, 30) : '') +
      at(x, y, lamp(height)),
  );
