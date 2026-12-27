/* Jogging in the park, on a day when everybody is out. */
const jogger = `<ellipse class="shadow" cx="60" cy="2" rx="48" ry="6" fill="${DARK}" opacity=".28"/><g class="jog">${at(62, -200, ponytail, HEAD)}
  ${at(66, -156, runningArm('second', '#efbd9d'))}${at(60, -110, runningLeg('second', '#efbd9d', '#2f3f8f', '#ff9a4d'))}${at(56, -110, runningLeg('first', SKIN, '#4557b8', '#ff7f9d'))}
  <path fill="${FAIR}" d="M54 -186H69V-158H54Z"/><path fill="#ff7f9d" d="M42 -112L41 -140 37 -156Q42 -167 53 -168 61 -160 70 -168 80 -166 84 -156L78 -138 77 -112Z"/><path stroke="#fff" stroke-width="4" d="M42 -128H78"/><path fill="#4557b8" d="M41 -118H78L80 -100H38Z"/><path stroke="#fff" stroke-width="2.500" d="M41 -114H78"/>
  ${at(48, -154, runningArm('first', SKIN))}<g transform="rotate(4 62 -180)">${at(62, -200, girlHead(happyFace, sweatband('#8feae2')), HEAD)}</g>${sweat(30, -204)}${sweat(24, -190)}</g>`;

/* she drinks, and dabs her forehead with one end of the towel round her neck */
const drinker = `<ellipse cx="50" cy="2" rx="42" ry="6" fill="${DARK}" opacity=".28"/>${at(50, -200, friendHair, HEAD)}
  <path fill="none" stroke="${FRIEND_SKIN}" stroke-width="14" stroke-linecap="round" d="M41 -100L36 -14M59 -100L66 -14"/><path stroke="#fff" stroke-width="15" d="M37 -30L36 -10M64.500 -30L66 -10"/><path fill="#8d6bdc" d="M16 -11H43V-1H14Q12 -8 16 -11ZM59 -11H86Q90 -8 88 -1H59Z"/><path fill="#fff" d="M13 -2H43V3H13ZM59 -2H89V3H59Z"/>
  <path fill="#3b9a92" d="M34 -120H66L75 -78H53L50 -92 47 -78H25Z"/><path stroke="#fff" stroke-width="2.500" d="M34 -116H66M30 -98L27 -80M70 -98L73 -80"/><path fill="${FRIEND_SKIN}" d="M43 -186H57V-160H43Z"/>
  <path fill="#ffd166" d="M35 -116L35 -138 29 -158Q32 -168 44 -169 50 -160 56 -169 68 -168 71 -158L65 -138 65 -116Z"/><path stroke="#fff" stroke-width="4" d="M35 -132H65"/>
  ${at(50, -200, friendFace(calmFace, sweatband('#ff9fc6')), HEAD)}
  <path fill="#fff" d="M30 -170Q50 -150 70 -170L76 -160 72 -116H58L62 -156Q50 -146 38 -156Z"/><path stroke="#ff9fc6" stroke-width="3" d="M59 -124H73M59 -130H73"/>
  <g class="sip"><g transform="rotate(38 58 -186)"><rect x="50" y="-222" width="17" height="33" rx="5" fill="#bfeaff"/><rect x="50" y="-222" width="17" height="19" rx="5" fill="#5fb8f0"/><rect x="54" y="-190" width="9" height="7" rx="2" fill="#ff7f9d"/></g><path fill="none" stroke="${FRIEND_SKIN}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" d="M68 -157L96 -160 80 -200"/><circle cx="79" cy="-203" r="6.500" fill="${FRIEND_SKIN}"/></g>
  <g class="dab"><path fill="#fff" d="M30 -170L40 -160 24 -178 34 -206 22 -214 8 -204 14 -178Z"/><path stroke="#ff9fc6" stroke-width="3" d="M13 -200L30 -204"/><path fill="none" stroke="${FRIEND_SKIN}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" d="M32 -157L4 -154 17 -192"/><circle cx="18" cy="-195" r="6.500" fill="${FRIEND_SKIN}"/></g>${sweat(90, -226)}`;

/** Jogging in the park: one runs, one has a water break. 270 wide, 250 tall. */
const runners = jogger + at(150, 0, drinker);

/* A wide lawn in perspective. Everything gets smaller towards the horizon, where all lines meet. */
const HORIZON = 160;
/** How large a person is whose feet are at y: 1 next to the runners, almost nothing at the horizon. */
const depth = (y) => (y - HORIZON) / 162;
/** Things of the park as [x, y, drawing, its size when a person is drawn at 1]: the far ones are drawn first. */
const byDepth = (things) =>
  many(
    [...things].sort((a, b) => a[1] - b[1]),
    ([x, y, thing, size = 1]) => at(x, y, thing, +(depth(y) * size).toFixed(3)),
  );
const parkTree = (tone) =>
  `<ellipse cx="6" cy="1" rx="44" ry="7" fill="#1f5f5a" opacity=".22"/>${tree(tone)}`;

/* stripes of cut grass that run to one point far away */
const lawn = () =>
  `<rect ${FULL} y="${HORIZON + 6}" height="190" fill="#57c9a0"/><g fill="#7be0b4" opacity=".42">${many(
    [-1900, -1420, -980, -600, -280, 20, 320, 620, 920, 1220, 1540, 1920, 2360, 2840],
    (x) => `<path d="M770 ${HORIZON + 6}L${x} 346H${x + 150}Z"/>`,
  )}</g><path fill="#a8d8e8" opacity=".34" d="M${-EDGE} 166H1700V178H${-EDGE}Z"/><path fill="#a8d8e8" opacity=".2" d="M${-EDGE} 178H1700V194H${-EDGE}Z"/>`;

/* the path starts wide at our feet and winds away */
const windingPath =
  '<path fill="#e3b08c" d="M330 346C470 300 620 292 640 262 654 236 500 226 520 206 540 190 700 190 752 167L764 167C740 194 604 196 606 210 612 228 850 232 880 262 912 296 960 310 1090 346Z"/><path fill="#f9d8b8" d="M352 346C500 300 634 290 654 262 666 236 514 224 530 206 548 191 700 190 754 167L762 167C738 192 594 196 596 210 602 230 834 234 862 262 892 296 940 312 1062 346Z"/>';

const pond =
  '<ellipse cx="250" cy="196" rx="112" ry="11" fill="#fff6ee" opacity=".7"/><ellipse cx="250" cy="196" rx="107" ry="9" fill="#5fb8e8"/><path stroke="#dff4ff" stroke-width="1.500" stroke-linecap="round" d="M180 194H214M236 200H284M300 193H330"/><g fill="#fff"><path d="M206 197q9 5 18 0l3 -5 -6 2q-6 -3 -8 0l-2 -7 -5 2 3 1Z"/><path d="M276 195q8 4 15 0l3 -4 -5 1q-6 -2 -7 0l-2 -6 -4 2 2 1Z"/></g>';

const court =
  '<path fill="#ff9a8a" stroke="#fff" stroke-width="2.500" stroke-linejoin="round" d="M276 232H508L544 274H238Z"/><path fill="none" stroke="#fff" stroke-width="1.800" d="M263 246H520M250 260H532M330 232L306 274M452 232L474 274"/>';

const parkHtml =
  () => `${farBuildings(23, 172, 24, 96, 'far-2')}${at(1012, 84, ferrisWheel, 0.74)}${at(410, 92, hotAirBalloon, 0.8)}
  ${many(
    [
      [250, 60],
      [286, 76],
      [900, 40],
      [930, 30],
    ],
    ([x, y]) => at(x, y, flyingBird, 0.6),
  )}
  ${hill('#6b6fd6', 156, 26)}${hill('#3fa8a6', 168, 12)}${lawn()}${pond}${windingPath}${sandPit}${court}
  ${byDepth([
    ...[-380, -250, -90, 30, 110, 380, 440, 620, 690, 850, 900, 1130, 1190, 1330, 1450].map((x, i) => [
      x,
      178 + (i % 3) * 4,
      parkTree(['pink', 'violet', 'gold'][i % 3]),
      2.6,
    ]),
    ...[
      [-160, 'pink'],
      [20, 'gold'],
      [1190, 'violet'],
      [1360, 'pink'],
    ].map(([x, tone]) => [x, 212, parkTree(tone), 2.6]),
    ...strollers.map(([x, y, look]) => [x, y, stroller(look)]),
    ...[
      [506, 212],
      [628, 206],
      [662, 238],
    ].map(([x, y]) => [x, y, lamp(170), 2]),
    [404, 215, yogaClass(), 2.2],
    [172, 230, juiceCart(), 1.65],
    [266, 252, badminton(), 1.92],
    [586, 258, kiteBoy(), 1.7],
    [936, 228, slide],
    [980, 238, swingFamily(), 1.8],
    [0, 236, skater()],
    [1168, 276, taiChi(), 2],
    [0, 266, dogRunner()],
    [84, 318, picnicPair(), 1.75],
  ])}
  ${at(-150, 372, parkTree('violet'), 3)}${at(1440, 376, parkTree('pink'), 3.1)}
  ${many([-60, 250, 420, 960, 1130, 1260], (x, i) => at(x, 332 + (i % 2) * 5, flowers, 1.35))}`;
