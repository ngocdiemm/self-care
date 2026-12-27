/* Cars, a bus and a scooter. */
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
