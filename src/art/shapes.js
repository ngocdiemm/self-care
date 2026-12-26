/* Things you meet in the city: lights, trees, vehicles, a cat and the girl who takes it slow.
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

/** Sitting cross-legged with headphones and a warm cup. 160 wide, 200 tall. */
const chillGirl = `
  <path class="hair" d="M50 -150Q44 -184 80 -186 118 -186 112 -148 112 -128 124 -112 132 -92 118 -74L44 -74Q28 -90 38 -110 50 -126 50 -150Z"/>
  <path fill="#f6c6a6" d="M71 -128H89V-104H71Z"/>
  <path fill="#5f7fd6" d="M16 -10Q8 -36 46 -44H114Q152 -36 144 -10 112 4 80 -8 48 4 16 -10Z"/>
  <path fill="none" stroke="#4560b4" stroke-width="3" stroke-linecap="round" d="M38 -26Q72 -18 104 -6M122 -26Q104 -18 92 -13"/>
  <path fill="#fff" d="M22 -12Q38 -16 52 -6 50 2 26 0 18 -2 22 -12ZM138 -12Q122 -16 108 -6 110 2 134 0 142 -2 138 -12Z"/>
  <path fill="#ff8fbd" d="M48 -38L46 -88Q48 -110 70 -112 80 -104 90 -112 112 -110 114 -88L112 -38Q80 -28 48 -38Z"/>
  <path fill="none" stroke="#f571a8" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" d="M54 -94Q38 -58 68 -60M106 -94Q122 -58 92 -60"/>
  <path fill="#fff6ee" d="M70 -78H90V-60Q90 -54 84 -54H76Q70 -54 70 -60Z"/><path fill="#ff8fbd" d="M80 -64Q73 -70 77 -72 79 -73 80 -71 81 -73 83 -72 87 -70 80 -64Z"/>
  <circle cx="69" cy="-62" r="6.500" fill="#f6c6a6"/><circle cx="91" cy="-62" r="6.500" fill="#f6c6a6"/>
  <path class="steam" d="M76 -84Q72 -90 76 -96M84 -84Q80 -90 84 -96"/>
  <ellipse cx="80" cy="-144" rx="23" ry="26" fill="#f9cfb1"/>
  <path class="hair" d="M55 -138Q50 -174 82 -174 110 -174 105 -138 102 -156 86 -162 70 -154 58 -150Z"/>
  <path fill="none" stroke="#3a2350" stroke-width="2.200" stroke-linecap="round" d="M65 -142Q70 -137 75 -142M85 -142Q90 -137 95 -142M75 -129Q80 -124 85 -129"/>
  <circle cx="65" cy="-133" r="4.500" fill="#ff9f9f" opacity=".6"/><circle cx="95" cy="-133" r="4.500" fill="#ff9f9f" opacity=".6"/>
  <path fill="none" stroke="#fff6ee" stroke-width="6" d="M54 -146Q50 -184 80 -184 110 -184 106 -146"/>
  <rect x="47" y="-156" width="12" height="24" rx="6" fill="#8feae2"/><rect x="101" y="-156" width="12" height="24" rx="6" fill="#8feae2"/>`;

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
