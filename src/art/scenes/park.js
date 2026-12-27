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

/* The people around them are in park-life.js. */
const parkHtml =
  () => `${farBuildings(23, 200, 30, 120, 'far-2')}${at(1020, 128, ferrisWheel, 0.98)}${at(400, 110, hotAirBalloon)}${many(
    [
      [250, 60],
      [286, 76],
      [900, 40],
      [930, 30],
    ],
    ([x, y]) => at(x, y, flyingBird, 0.6),
  )}${hill('#6b6fd6', 210, 70)}${hill('#3fa8a6', 244, 46)}${hill('#57c9a0', 276, 26)}
  ${many(
    [
      [90, 'pink'],
      [300, 'gold'],
      [560, 'violet'],
      [1130, 'pink'],
      [1330, 'gold'],
      [-130, 'violet'],
      [1530, 'pink'],
      [-330, 'gold'],
    ],
    ([x, tone]) => at(x, 268, tree(tone), 1.3),
  )}
  <path fill="#f4cba8" d="M${-EDGE} 304Q300 292 760 304T1650 300V332Q1200 340 760 334T${-EDGE} 334Z"/><path fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="26 22" opacity=".8" d="M${-EDGE} 319Q300 308 760 319T1650 316"/>
  ${lightString(560, 170, 1130, 166, 60)}${lightString(90, 166, 560, 170, 60)}
  ${at(470, 296, kiteBoy())}${at(30, 288, juiceCart(), 0.8)}${at(182, 298, badminton())}${at(-190, 296, yogaClass())}${at(-420, 296, taiChi())}
  ${at(588, 300, picnicPair())}${at(946, 296, swingFamily(), 0.86)}${at(1180, 298, taiChi())}${at(0, 312, dogRunner(), 0.6)}${at(0, 318, skater(), 0.56)}
  ${many([440, 900, 1140, -60, 1300], (x, i) => at(x, 300 + (i % 2) * 6, flowers, 0.7))}`;
