/* Trees, flowers, hills and the sky. */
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

const palm = `<path fill="none" stroke="#7a4a7e" stroke-width="13" stroke-linecap="round" d="M0 0Q18 -70 4 -150"/><g fill="none" stroke="#2fa59a" stroke-width="13" stroke-linecap="round"><path d="M4 -152Q-34 -186 -66 -150M4 -152Q-30 -150 -48 -112M4 -152Q44 -190 78 -150M4 -152Q38 -148 54 -108M4 -152Q4 -186 30 -200"/></g>`;

const hill = (color, y, wave) => {
  let d = `M${-EDGE} 340V${y}`;
  for (let x = -EDGE; x < 1200 + EDGE; x += 340) d += `q170 ${-wave} 340 0`;
  return `<path fill="${color}" d="${d}V340Z"/>`;
};

/* A park in winter: snow on everything, camellias in bloom, and the cafe between the trees */
const pine = `<path fill="#7a4a5e" d="M-7 0V-26H7V0Z"/>${many([0, 1, 2], (i) => `<g transform="translate(0 ${-20 - i * 36}) scale(${1 - i * 0.22})"><path fill="#2f8f86" d="M-56 0Q-20 -20 0 -66 20 -20 56 0 28 10 0 4 -28 10 -56 0Z"/><path fill="#fff" d="M0 -66Q-12 -36 -32 -18 -18 -24 -10 -16 0 -26 10 -16 18 -24 32 -18 12 -36 0 -66Z"/></g>`)}
  ${many(
    [
      [-24, -26],
      [8, -22],
      [30, -28],
      [-12, -62],
      [16, -58],
      [0, -92],
    ],
    ([x, y], i) => `<circle class="g${i % 5}" cx="${x}" cy="${y}" r="4"/>`,
  )}<path fill="#ffd166" d="M0 -152L4 -142 14 -141 6 -134 9 -124 0 -130 -9 -124 -6 -134 -14 -141 -4 -142Z"/>`;

const snowTree = `<path fill="none" stroke="#7a5470" stroke-linecap="round" stroke-width="13" d="M0 0V-70"/><path fill="none" stroke="#7a5470" stroke-width="7" stroke-linecap="round" d="M0 -60Q-6 -90 -40 -108M0 -64Q8 -96 38 -112M0 -60V-124M-20 -96L-28 -128M20 -98L20 -134"/>
  <g fill="#fff"><circle cx="-40" cy="-112" r="22"/><circle cx="-18" cy="-136" r="25"/><circle cx="16" cy="-140" r="26"/><circle cx="42" cy="-114" r="22"/><circle cx="2" cy="-110" r="22"/></g><g fill="#d5e0ff"><circle cx="-34" cy="-102" r="12"/><circle cx="8" cy="-104" r="13"/><circle cx="38" cy="-102" r="11"/></g>`;

const camellias = `<path fill="#2f8f86" d="M-52 0Q-60 -30 -32 -34 -22 -54 2 -46 26 -56 36 -34 60 -30 52 0Z"/><path fill="#fff" d="M-42 -30Q-30 -36 -28 -36 -18 -54 2 -46 26 -56 34 -36 14 -42 2 -34 -16 -42 -42 -30Z"/>${many(
  [
    [-34, -14],
    [-12, -24],
    [10, -12],
    [32, -20],
    [-14, -5],
    [40, -5],
  ],
  ([x, y], i) =>
    `<circle cx="${x}" cy="${y}" r="8" fill="${i % 2 ? '#ff8fbd' : '#f0506e'}"/><circle cx="${x}" cy="${y}" r="3" fill="#ffe08a"/>`,
)}`;

/* Tulips: they stand at 0 0, and the petals open 34 above it. */
const TULIP_COLOURS = ['#ff7fae', '#ffd166', '#ff6b6b', '#c9a7ff', '#fff3ea'];

const tulip = (colour) =>
  `<path fill="none" stroke="#4fae84" stroke-width="2.6" stroke-linecap="round" d="M0 0V-26"/><path fill="#4fae84" d="M0 0Q-11 -7 -9 -22 -1 -13 0 0ZM0 0Q10 -5 10 -17 2 -11 0 0Z"/><path fill="${darker(colour, 0.84)}" d="M-5 -28Q-5 -40 0 -45 5 -40 5 -28Z"/><path fill="${colour}" d="M0 -24C-9 -24 -11 -33 -8 -43 -3 -40 0 -35 0 -30 0 -35 3 -40 8 -43 11 -33 9 -24 0 -24Z"/>`;

const flowers = many([0, 15, 30, 45, 60], (x) => {
  const i = x / 15;
  return at(x, 0, tulip(TULIP_COLOURS[i]), i % 2 ? 0.74 : 0.86);
});

/** Rows of tulips on a green hill, for the foot of the page. The back row is smaller. */
const tulipField = (width) => {
  const random = seededRandom(41);
  const row = (y, gap, scale) => {
    let html = '';
    for (let x = 0, i = 0; x < width; x += gap * (0.8 + random() * 0.4), i++)
      html += at(
        x.toFixed(),
        (y + random() * 6).toFixed(),
        `<g${i % 3 ? '' : ' class="slow-sway"'}>${tulip(TULIP_COLOURS[Math.floor(random() * 5)])}</g>`,
        (scale * (0.88 + random() * 0.24)).toFixed(2),
      );
    return html;
  };
  return `<path fill="#256b66" d="M0 58H${width}V120H0Z"/>${row(62, 26, 0.85)}<path fill="#2f8f76" d="M0 88H${width}V120H0Z"/>${row(94, 38, 1.35)}`;
};

const roses = `<path fill="#2f8f76" d="M-44 0Q-52 -26 -28 -30 -18 -48 4 -40 28 -48 32 -28 52 -24 44 0Z"/>${many(
  [
    [-28, -14],
    [-10, -28],
    [10, -14],
    [28, -20],
    [-8, -8],
    [10, -34],
  ],
  ([x, y], i) =>
    `<circle cx="${x}" cy="${y}" r="8" fill="${i % 2 ? '#ff8a98' : '#d92b47'}"/><path fill="none" stroke="#fff" stroke-width="1.400" opacity=".6" d="M${x - 3} ${y}q3 -5 6 0 -2 5 -5 2"/>`,
)}`;

const blossomTree = (colour = '#ffd166') =>
  `<path fill="none" stroke="#7a4a3e" stroke-width="8" stroke-linecap="round" d="M0 -30Q-8 -80 6 -120"/><path fill="none" stroke="#7a4a3e" stroke-width="5" stroke-linecap="round" d="M0 -70Q-30 -90 -40 -130M2 -90Q30 -104 42 -146M6 -120Q0 -150 -10 -168M4 -112Q22 -140 18 -176"/>${many(
    [
      [-40, -130],
      [-30, -108],
      [-46, -112],
      [42, -146],
      [30, -122],
      [50, -126],
      [-10, -168],
      [-22, -150],
      [18, -176],
      [28, -160],
      [4, -140],
      [-12, -100],
      [16, -98],
      [-2, -186],
      [38, -170],
    ],
    ([x, y]) =>
      at(
        x,
        y,
        `<g fill="${colour}"><circle cx="-5" r="6"/><circle cx="5" r="6"/><circle cy="-5" r="6"/><circle cy="5" r="6"/></g><circle r="3" fill="#fff"/>`,
      ),
  )}${at(-24, -96, envelope, 0.55)}${at(30, -96, envelope, 0.55)}<path fill="#e8485f" d="M-26 -36H26L18 0H-18Z"/><path fill="#ffd166" d="M-28 -40H28V-32H-28Z"/>`;

const christmasTree = `<path fill="#8a5a3a" d="M-9 0V-26H9V0Z"/><path fill="#2f9f7c" d="M0 -190L38 -130H22L54 -76H34L68 -20H-68L-34 -76H-54L-22 -130H-38Z"/>${many(
  [
    [-10, -140, '#ff7fa8'],
    [14, -120, '#ffd166'],
    [-24, -92, '#8fd6ff'],
    [20, -80, '#ff7fa8'],
    [-38, -40, '#ffd166'],
    [2, -52, '#fff'],
    [38, -36, '#8fd6ff'],
    [-6, -100, '#ffd166'],
  ],
  ([x, y, colour], i) => `<circle class="b${i % 3}" cx="${x}" cy="${y}" r="6" fill="${colour}"/>`,
)}${star(0, -194, 18)}`;

const moon = (x, y, r = 24) =>
  `<circle cx="${x}" cy="${y}" r="${r * 1.7}" fill="#fff1b8" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff1b8"/>`;

const skyStars = () => {
  const random = seededRandom(77);
  return Array.from(
    { length: 60 },
    () =>
      `<circle cx="${(random() * 2100 - 450).toFixed()}" cy="${(random() * 130).toFixed()}" r="${(0.8 + random() * 1.8).toFixed(1)}" fill="#fff"/>`,
  ).join('');
};

const rainbow = (x, y, r) =>
  ['#ff8f9f', '#ffc36e', '#ffef9f', '#8fe0b8', '#8fb8ff', '#cdb4ff']
    .map(
      (colour, i) =>
        `<path fill="none" stroke="${colour}" stroke-width="9" opacity=".85" d="M${x - r + i * 9} ${y}A${r - i * 9} ${r - i * 9} 0 0 1 ${x + r - i * 9} ${y}"/>`,
    )
    .join('');

const stormCloud = (colour = '#5b5480') =>
  `<g fill="${colour}"><circle cx="-34" cy="4" r="22"/><circle cx="-8" cy="-12" r="28"/><circle cx="24" cy="-6" r="24"/><circle cx="44" cy="8" r="17"/><rect x="-44" y="2" width="94" height="24" rx="12"/></g>`;

const cloud = (x, y, scale) =>
  at(x, y, '<path d="M0 0Q2 -20 24 -18 32 -40 58 -34 78 -44 90 -22 116 -24 118 0Z"/>', scale);

const steam = (x, y) => `<path class="steam" d="M${x} ${y}q-4 -6 0 -12M${x + 8} ${y}q-4 -6 0 -12"/>`;
