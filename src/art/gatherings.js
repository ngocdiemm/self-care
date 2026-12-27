/* Things for parties and holidays, and the four places where many people meet. */

/* ---- Party things, standing on y = 0 unless they hang or are held ---- */
const lantern = (colour = '#e8485f') =>
  `<path stroke="#ffd166" stroke-width="2.500" d="M0 -40V-24M0 20V38"/><ellipse rx="22" ry="22" fill="${colour}"/><path fill="none" stroke="#fff" stroke-width="2" opacity=".4" d="M-9 -20Q-16 0 -9 20M9 -20Q16 0 9 20"/><path fill="#ffd166" d="M-11 -25H11V-19H-11ZM-11 19H11V25H-11Z"/>`;
const starLantern = `<path stroke="#a8643f" stroke-width="3" stroke-linecap="round" d="M0 0V-34"/><circle cy="-56" r="30" fill="#ffd166" opacity=".3"/>${star(0, -56, 25, '#ff6f6f')}${star(0, -56, 12, '#ffef9f')}`;
const envelope =
  '<rect x="-9" y="-15" width="18" height="28" rx="3" fill="#e8384f"/><circle cy="-2" r="5" fill="#ffd166"/>';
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
const gift = (colour, bow = '#ffd166') =>
  `<rect x="-22" y="-36" width="44" height="36" rx="3" fill="${colour}"/><path fill="${bow}" d="M-4 -36H4V0H-4ZM0 -36Q-20 -54 -18 -40 -14 -34 0 -36 20 -54 18 -40 14 -34 0 -36Z"/>`;
const santaHat =
  '<path fill="#e8384f" d="M-28 -18Q-24 -56 12 -58 34 -54 40 -30 26 -42 20 -36L27 -18Z"/><rect x="-32" y="-24" width="64" height="12" rx="6" fill="#fff"/><circle cx="40" cy="-26" r="8" fill="#fff"/>';
const partyHat =
  '<path fill="#8f7ff0" d="M-16 -30L0 -68 16 -30Q0 -22 -16 -30Z"/><path stroke="#ffd166" stroke-width="4" d="M-10 -43L11 -38M-5 -55L6 -52"/><circle cy="-69" r="6" fill="#ff7fa8"/>';
const birthdayCake = `<rect x="-46" y="-34" width="92" height="34" rx="6" fill="#ffc3da"/><rect x="-32" y="-60" width="64" height="28" rx="6" fill="#fff6ee"/><path fill="#ff7fa8" d="M-32 -54Q-24 -40 -16 -50 -8 -38 0 -50 8 -38 16 -50 24 -40 32 -54V-56Q32 -60 26 -60H-26Q-32 -60 -32 -56Z"/>${many([-16, 0, 16], (x) => `<rect x="${x - 2}" y="-78" width="4" height="18" fill="#8fd6ff"/><ellipse class="purr" cx="${x}" cy="-83" rx="3.500" ry="6" fill="#ffb84d"/>`)}`;
const balloons = `${many(
  [
    [-20, -120, '#ff7fa8'],
    [18, -134, '#8f7ff0'],
    [2, -96, '#ffd166'],
  ],
  ([x, y, colour]) =>
    `<path fill="none" stroke="#fff" stroke-width="1.800" opacity=".8" d="M${x} ${y + 22}Q${x / 3} -50 0 0"/><path fill="${colour}" d="M${x} ${y - 24}Q${x + 21} ${y - 22} ${x + 19} ${y} ${x + 12} ${y + 20} ${x} ${y + 23} ${x - 12} ${y + 20} ${x - 19} ${y} ${x - 21} ${y - 22} ${x} ${y - 24}Z"/><path stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6" d="M${x - 9} ${y - 8}Q${x - 8} ${y - 15} ${x - 2} ${y - 17}"/>`,
)}`;
const stickyCake =
  '<rect x="-22" y="-30" width="44" height="30" rx="4" fill="#3f9f5c"/><path stroke="#e8f0c0" stroke-width="3" d="M-7 -30V0M7 -30V0M-22 -15H22"/>';
const mooncake =
  '<path fill="#d98a3e" d="M-18 0V-10Q-18 -16 0 -16 18 -16 18 -10V0Z"/><ellipse cy="-13" rx="14" ry="4" fill="#f0b060"/>';
const glass =
  '<path fill="#ffe9a8" d="M-8 -26H8L4 -8H-4Z"/><path stroke="#fff" stroke-width="2.500" d="M0 -8V8M-7 8H7"/>';
const sofa3 = (colour, w = 190) =>
  `<path fill="${colour}" d="M${-w} -6V-96Q${-w} -112 ${18 - w} -112H${30 - w}V-150Q${32 - w} -166 ${50 - w} -166H${w - 50}Q${w - 32} -166 ${w - 30} -150V-112H${w - 18}Q${w} -112 ${w} -96V-6Z"/><path fill="${darker(colour, 1.12)}" d="M${34 - w} -60H${w - 34}V-20H${34 - w}Z"/>`;
const child = (x, look, scale = 0.62) =>
  stand(x, { who: 'woman', skin: '#f3c3a0', tone: '#4a2f2a', hair: 'pony', isShort: true, ...look }, scale);

/* ---- The places of a whole topic ---- */
const picnicHtml = () => park({ path: '', extra: at(340, 318, picnic, 1.1) });
const picnicCast = () => [
  '<path fill="#ff8fb8" d="M560 334L610 286H1066L1116 334Z"/><path fill="#fff" opacity=".4" d="M640 334L676 286H724L700 334ZM790 334L800 286H848L850 334ZM940 334L926 286H974L1000 334Z"/>',
  sit(690, { who: 'sherry', top: ['tee', '#8fe0c8'], bottom: '#6f8fe0', arms: holding(mug), tilt: 5 }, 1),
  sit(838, { face: 'happy', top: ['knit', '#ffd166'], bottom: '#ff9fc6', tilt: -4 }, 1),
  sit(
    986,
    {
      who: 'woman',
      skin: '#c98d62',
      tone: '#2a1c22',
      hair: 'curls',
      top: ['hoodie', '#c9a7ff'],
      bottom: '#5b6fc0',
      arms: holding(openBook),
      tilt: -6,
    },
    1,
  ),
  at(764, 326, plateOf(['#e8566f', '#ffd166', '#8fe0b8', '#ff9a4d']), 0.9),
  at(912, 328, birthdayCake, 0.5),
  pet(1082, 326),
  heart(764, 100, 1.5),
  heart(912, 90, 1.1, '#ffd166'),
];

const cityWindow = `<rect width="250" height="180" rx="6" fill="#bfe0ff"/><g fill="#8fa8e0"><path d="M10 180V90H54V180ZM64 180V50H104V180ZM150 180V74H190V180ZM200 180V110H240V180Z"/></g><g fill="#fff" opacity=".8">${many(
  [
    [20, 104],
    [36, 104],
    [20, 124],
    [74, 66],
    [88, 66],
    [74, 86],
    [88, 106],
    [160, 90],
    [174, 90],
    [160, 112],
    [210, 124],
    [224, 140],
  ],
  ([x, y]) => `<rect x="${x}" y="${y}" width="8" height="10"/>`,
)}</g><path fill="none" stroke="#fff6ee" stroke-width="8" d="M0 0H250V180H0ZM125 0V180"/>`;
const officeHtml = () =>
  indoors({ window: cityWindow, at: [170], floor: '#8f8ab8', rug: '#dfe6ff', garland: false });
const officeCast = () => [
  at(
    962, 8, board(
      150,
      72,
      `<path fill="none" stroke="#3fae86" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M20 52L52 38 80 44 128 18"/>`,
      '#fff',
      '#5b6fc0',
    ),
  ),
  behind(652, { who: 'man', top: ['shirt', '#ffd166'], l: ['up'], r: ['hold'] }),
  behind(776, { face: 'happy', hair: 'pony', top: ['blazer', '#ff7fa8'], l: ['hold'], r: ['hold'] }),
  behind(900, {
    who: 'woman',
    skin: '#8a5a3c',
    tone: '#1f1518',
    hair: 'curls',
    top: ['shirt', '#8fd0c0'],
    l: ['hold'],
    r: ['out'],
  }),
  behind(1030, {
    who: 'man',
    skin: '#f0c9a8',
    tone: '#8a4a2a',
    face: 'soft',
    extra: roundGlasses,
    top: ['knit', '#8fa8ff'],
    l: ['hold'],
    r: ['hold'],
  }),
  at(590, BASE, table(500, '#c9d3f5')),
  at(744, BASE - 92, laptop, 1.15),
  at(1000, BASE - 92, laptop, 1.1),
  at(660, BASE - 92, at(0, -12, mug)),
  at(850, BASE - 92, papers),
  at(930, BASE - 92, at(0, -12, mug)),
];

const familyHtml = () => indoors({ floor: '#b0705f', rug: '#ffe3c4' });
const familyCast = () => [
  many(
    [
      [756, 14], [900, 14]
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
  child(1088, { top: ['tee', '#ffb84d'], bottom: ['skirt', '#ff7fa8'], l: ['up'], r: ['hip'] }, 0.66),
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
    top: ['knit', '#ff9fc6'],
    bottom: ['jeans', '#6f8fe0'],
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
