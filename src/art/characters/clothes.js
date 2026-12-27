/* Tops, bottoms and shoes. */
/* bare neckline with a fine gold chain; the neck is at (0, 0) */
const neckline = (skin) =>
  `<path fill="${skin}" d="M-9 -3H9Q8 7 0 15 -8 7 -9 -3Z"/><path fill="none" stroke="#ffd166" stroke-width="1.400" d="M-8 0Q0 14 8 0"/><circle cy="8" r="1.800" fill="#ffd166"/>`;

/* a hood lying on the shoulders; the neck is at (0, 0) */
const hood = (color, shade) =>
  `<path fill="${shade}" d="M-26 6Q-24 -14 0 -12 24 -14 26 6 12 18 0 16 -12 18 -26 6Z"/><path fill="${color}" d="M-20 4Q-10 14 0 14 10 14 20 4 12 24 0 24 -12 24 -20 4Z"/>`;

/* a thick knitted scarf; the neck is at (0, 0) */
const scarf =
  '<path fill="#d9405c" d="M4 6L12 40H28L20 2Z"/><path fill="#f0607a" d="M-22 -8Q0 4 22 -8 28 6 18 14 0 22 -18 14 -28 6 -22 -8Z"/><path fill="none" stroke="#fff" stroke-width="2.500" opacity=".7" d="M-12 -2L-15 14M0 1V18M12 -2L15 14M10 32H26"/>';

/** Pancakes for two: she whisks, he flips, the cat supervises. 470 wide, 250 tall. */
const apron = (color, line) =>
  `<path fill="none" stroke="${color}" stroke-width="5" d="M114 -84L120 -102M146 -84L140 -102"/><path fill="${color}" d="M112 -86H148Q150 -66 164 -60L166 -40H94L96 -60Q110 -66 112 -86Z"/><path fill="none" stroke="${line}" stroke-width="2" d="M114 -81H146"/>${at(130, -66, `<path fill="${line}" d="${HEART_PATH}"/>`)}`;

/* Standing people are 230 tall, with the shoulders at y = -160 and the hips at y = -112 */
const torso = (color) =>
  `<path fill="${color}" d="M36 -112L36 -136 29 -158Q32 -168 44 -169H56Q68 -168 71 -158L64 -136 64 -112Z"/>`;

const mirrored = (html) => `${html}<g transform="translate(100 0) scale(-1 1)">${html}</g>`;

const TOPS = {
  tee: (colour, skin) => at(50, -168, neckline(skin)),
  knit: (colour) =>
    `<path fill="${darker(colour)}" d="M40 -173Q50 -168 60 -173L62 -162Q50 -156 38 -162Z"/><path stroke="${darker(colour)}" stroke-width="4" d="M36 -114H64"/>`,
  /* a stand-up collar, a slanted opening with gold piping and knotted buttons */
  qipao: (colour) =>
    `<path fill="${colour}" d="M41 -176Q50 -171 59 -176L62 -163Q50 -156 38 -163Z"/><path fill="none" stroke="#ffd166" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" d="M41 -176Q50 -171 59 -176M50 -173V-161Q53 -151 68 -147"/><g fill="#ffd166"><circle cx="50" cy="-161" r="2.600"/><circle cx="58" cy="-150.500" r="2.600"/><circle cx="66" cy="-147" r="2.600"/></g>`,
  hoodie: (colour) => at(50, -168, hood(colour, darker(colour)), 0.85),
  shirt: (colour) =>
    `<path fill="#fff" stroke="${darker(colour)}" stroke-width="1" d="M42 -171L50 -156 38 -152 33 -166ZM58 -171L50 -156 62 -152 67 -166Z"/><path stroke="${darker(colour)}" stroke-width="1.600" d="M50 -156V-113"/>`,
  blazer: (colour, skin) =>
    `<path fill="#fff" d="M42 -169L50 -122 58 -169Z"/>${at(50, -168, neckline(skin))}${mirrored(`<path fill="${colour}" d="M43 -169Q31 -168 28 -158L34 -136 30 -100H46L49 -136Z"/><path fill="${darker(colour)}" d="M42 -169L49 -136 36 -151Z"/>`)}`,
  coat: (colour) =>
    `<path fill="#bfe8e2" d="M42 -169L50 -122 58 -169Z"/>${mirrored('<path fill="#fff" d="M43 -169Q31 -168 28 -158L34 -136 25 -66H48L49 -136Z"/><path fill="#e6e0f0" d="M42 -169L49 -136 36 -151Z"/><path stroke="#d9d0e8" stroke-width="2" d="M32 -104H42"/>')}`,
  /* two sides that cross at the waist */
  wrap: (colour, skin) =>
    `<path fill="${skin}" d="M41 -170H59L51 -146Z"/>${at(50, -168, neckline(skin))}<path fill="${darker(colour, 0.93)}" d="M59 -170L66 -166 62 -134 42 -118 40 -126Z"/><path fill="${colour}" d="M41 -170L34 -166 37 -134 60 -116 62 -124Z"/>`,
  robe: (colour) =>
    `<path fill="${colour}" d="M34 -120L22 -62H78L66 -120Z"/><path fill="none" stroke="#fff" stroke-width="5" d="M40 -169L56 -124M60 -169L47 -140"/><path stroke="${darker(colour, 0.78)}" stroke-width="6" d="M35 -122H65"/>`,
};

const legs = (colour, wide, shoes) =>
  mirrored(
    `<path fill="${shoes}" d="M20 -11H43V-1H14Q12 -8 20 -11Z"/><path fill="#fff" d="M14 -2H43V3H14Z"/><path fill="${colour}" d="M33 -116H52L47 -6H${wide ? 16 : 26}Z"/>`,
  );

const bareLegs = (skin, shoes) =>
  mirrored(
    `<path stroke="${skin}" stroke-width="10" d="M41 -90L36 -8"/><path fill="${shoes}" d="M20 -11H43V-1H14Q12 -8 20 -11Z"/><path fill="#fff" d="M14 -2H43V3H14Z"/>`,
  );

const BOTTOMS = {
  /* a high waist with a belt, room for the thighs, and legs that fall straight down */
  wide: (colour, skin, shoes) =>
    `${mirrored(`<path fill="${shoes}" d="M18 -11H44V-1H12Q10 -8 18 -11Z"/><path fill="#fff" d="M12 -2H44V3H12Z"/><path fill="${colour}" d="M50 -126H36Q34 -116 27 -104 20 -92 19 -76L11 -5H46L50 -84Z"/><path fill="none" stroke="${darker(colour, 0.88)}" stroke-width="1.600" d="M33 -100L28 -8"/>`)}<path fill="${darker(colour, 0.8)}" d="M35.500 -127H64.500V-120H35.500Z"/><rect x="46" y="-128" width="8" height="9" rx="2" fill="#ffd166"/>`,
  jeans: (colour, skin, shoes) => legs(colour, true, shoes),
  trousers: (colour, skin, shoes) => legs(colour, false, shoes),
  skirt: (colour, skin, shoes) =>
    `${bareLegs(skin, shoes)}<path fill="${colour}" d="M34 -122H66Q74 -98 78 -46 50 -38 22 -46 26 -98 34 -122Z"/>`,
  dress: (colour, skin, shoes) =>
    `${bareLegs(skin, shoes)}<path fill="${colour}" d="M35 -124H65Q78 -92 86 -34 50 -24 14 -34 22 -92 35 -124Z"/><path fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".5" d="M40 -108Q30 -72 28 -42M58 -104Q64 -72 66 -46"/>`,
  aodai: (colour, skin, shoes) =>
    `${legs('#fff', true, shoes)}<path fill="${colour}" d="M34 -122H66Q71 -70 78 -20 50 -12 22 -20 29 -70 34 -122Z"/><g fill="#ffd166"><circle cx="42" cy="-44" r="4"/><circle cx="54" cy="-34" r="5"/><circle cx="62" cy="-50" r="3.500"/><circle cx="50" cy="-58" r="3"/></g>`,
  /* a slim dress below the knee, with a small slit, gold edges and plum blossoms */
  qipao: (colour, skin, shoes) =>
    `${bareLegs(skin, shoes)}<path fill="${colour}" d="M36 -124H64Q75 -104 74 -84L70 -36Q50 -30 30 -36L26 -84Q25 -104 36 -124Z"/><path fill="none" stroke="#ffd166" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" d="M72 -66L70 -36Q50 -30 30 -36"/><path fill="none" stroke="#8a5a3f" stroke-width="1.800" stroke-linecap="round" d="M33 -44Q44 -62 40 -80 42 -92 52 -98M41 -72Q50 -74 55 -82"/>${[
      [40, -80],
      [53, -99],
      [56, -83],
      [37, -56],
    ]
      .map(
        ([x, y]) =>
          `<g fill="#fff">${[0, 72, 144, 216, 288].map((turn) => `<circle cx="${x}" cy="${y - 3}" r="2.400" transform="rotate(${turn} ${x} ${y})"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="1.600" fill="#ffd166"/>`,
      )
      .join('')}`,
  shorts: (colour, skin, shoes) =>
    `${bareLegs(skin, shoes)}<path fill="${colour}" d="M34 -120H66L75 -78H53L50 -92 47 -78H25Z"/>`,
};
