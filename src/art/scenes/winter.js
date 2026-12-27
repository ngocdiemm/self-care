/* A cafe in the winter park. */
/** Hot chocolate and cake in the snow, in a coat, a scarf and earmuffs, with the cat. 250 wide. */
const cafeGirl = `<path fill="#d98f5c" d="M98 -40H162V-32H98ZM102 -32H110V0H102ZM150 -32H158V0H150Z"/><path fill="none" stroke="#8fb4ec" stroke-width="23" d="M116 -44V-8M145 -44V-8"/><path fill="#a8643f" d="M104 -20H128V2H98Q96 -6 104 -10ZM133 -20H157V-10Q165 -6 163 2H133Z"/>
  ${atTable({
    hair: looseHair,
    head: girlHead(happyFace, earmuffs),
    top: '#ffb8d2',
    shade: '#ff9fc6',
    arms: 'M96 -84Q78 -54 112 -56M164 -84Q182 -54 148 -56',
    detail: `<path fill="#ffb8d2" d="M118 -100Q94 -98 90 -78V-40H112L116 -84ZM142 -100Q166 -98 170 -78V-40H148L144 -84Z"/>${at(130, -104, scarf)}`,
  })}
  <path fill="#ff7f8f" d="M117 -70H143V-54Q143 -46 135 -46H125Q117 -46 117 -54Z"/><path fill="#a8643f" d="M119 -70H141V-66H119Z"/><circle cx="115" cy="-57" r="6.500" fill="${SKIN}"/><circle cx="145" cy="-57" r="6.500" fill="${SKIN}"/>${steam(126, -74)}
  <path fill="#fff6ee" d="M56 -46H204V-37H56Z"/><path fill="#ffdfe9" d="M62 -37H198L192 -22Q181 -14 170 -22 159 -14 148 -22 137 -14 126 -22 115 -14 104 -22 93 -14 82 -22 75 -17 68 -22Z"/><path fill="#d98f5c" d="M126 -20H134V-2H150V3H110V-2H126Z"/>
  <path fill="#fff3da" d="M170 -48V-66L196 -60V-48Z"/><path stroke="#ff7fb2" stroke-width="4" d="M170 -57L196 -53"/><circle cx="178" cy="-69" r="5" fill="#e8566f"/><path fill="#ffd166" d="M70 -46L74 -62H86L90 -46Z"/><path fill="none" stroke="#57c9a0" stroke-width="2.500" d="M80 -62V-76"/><circle cx="80" cy="-80" r="7" fill="#ff8fbd"/><circle cx="80" cy="-80" r="2.500" fill="#ffef9f"/>
  ${at(0, 0, `${cat}<path fill="none" stroke="#e8566f" stroke-width="6" stroke-linecap="round" d="M10 -17Q22 -10 35 -17M30 -14L33 -4"/>`, 1.1)}`;

const cafe = `<path fill="url(#wall-skin)" d="M0 0V-150H230V0Z"/><path class="marquee b0" d="M0 0V-150H230V0"/><path class="marquee b1" stroke-dashoffset="6" d="M0 0V-150H230V0"/>
  <rect x="18" y="-92" width="120" height="66" rx="6" fill="#ffe3a3"/><rect x="156" y="-96" width="54" height="96" rx="6" fill="#ffd07f"/>
  <path fill="#7a3a6b" d="M34 -26V-50H48V-26ZM104 -26V-58Q112 -66 120 -58V-26ZM18 -30H138V-24H18Z"/><circle cx="76" cy="-78" r="9" fill="#fff"/><path stroke="#7a3a6b" stroke-width="2" d="M76 -92V-86"/>
  ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path fill="${i % 2 ? '#fff6ee' : '#ff7fb2'}" d="M${i * 34 - 4} -112H${i * 34 + 30}V-96Q${i * 34 + 13} -84 ${i * 34 - 4} -96Z"/>`).join('')}
  <text class="sign gold-sign" x="115" y="-124">SLOW CAFE</text>`;

const snowyCafe = `<path class="steam" stroke-width="6" d="M196 -186q-12 -14 0 -28t0 -28"/><path fill="#8a3f6d" d="M184 -148V-182H208V-148Z"/><path fill="#fff" d="M180 -178Q196 -192 212 -178V-174H180Z"/>${cafe}
  <path fill="#fff" d="M-12 -146Q-8 -164 20 -160 60 -172 110 -162 170 -172 208 -160 240 -164 242 -146 234 -134 222 -146 208 -132 194 -146 150 -140 110 -146 60 -138 34 -146 20 -132 8 -146 -4 -136 -12 -146Z"/><path fill="#fff" d="M-10 0Q40 -14 100 -3 180 -14 240 0V6H-10Z"/>`;

/* A frozen pond, and everybody who dares to skate on it */
const icePond =
  '<ellipse cx="300" cy="236" rx="196" ry="25" fill="#fff"/><ellipse cx="300" cy="236" rx="186" ry="21" fill="#a9d4f7"/><path fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9" d="M170 232Q220 224 268 234M300 246Q360 236 420 242M330 224Q370 220 402 226"/>';
const iceSkater = (i, side = 'l') =>
  `<g class="slow-sway">${stand(0, someone(i, { tilt: side === 'l' ? 6 : -6, l: ['out'], r: ['out'], top: ['knit', ['#ff7f9d', '#ffd166', '#8fe0c8', '#c9a7ff'][i % 4]], over: at(50, -166, scarf, 1) }), 1, 0).html}</g>`;
const childInSnow = (i, more) => stand(0, someone(i, { top: ['hoodie', '#ff9a4d'], ...more }), 0.6, 0).html;

const winterHtml = () =>
  `${farBuildings(53, 172, 24, 90, 'far-2')}${hill('#a9b8ee', 158, 34)}${hill('#cbd6fa', 170, 14)}${lawn('#dfe8ff')}${windingPath('#c3b4ee')}${icePond}
  ${byDepth([
    ...[-380, -240, -110, 20, 130, 470, 690, 850, 1150, 1250, 1370, 1490].map((x, i) => [
      x,
      180 + (i % 3) * 5,
      i % 2 ? pine : snowTree,
      2.7,
    ]),
    ...[-160, 60, 540, 1180, 1390].map((x, i) => [x, 222 + (i % 2) * 6, i % 2 ? snowTree : pine, 2.4]),
    ...[
      [664, 188, 3],
      [676, 188, 0],
      [724, 180, 6],
      [600, 206, 4],
      [812, 216, 10],
      [828, 216, 11],
    ].map(([x, y, i]) => [x, y, stroller(strollers[i][2])]),
    [212, 234, iceSkater(0)],
    [300, 228, iceSkater(1, 'r')],
    [388, 240, iceSkater(5)],
    [320, 250, iceSkater(4, 'r')],
    [896, 256, snowyCafe, 1.4],
    [1150, 266, tableForTwo(1, 2, '#d98f5c'), 0.92],
    [470, 272, snowman, 1.7],
    [420, 276, childInSnow(5, { r: ['out'] })],
    [526, 274, childInSnow(3, { l: ['up'] })],
  ])}
  ${lightString(-160, 60, 60, 76, 40)}${lightString(60, 76, 540, 92, 70)}${lightString(540, 92, 896, 146, 30)}${lightString(1110, 146, 1390, 80, 44)}
  ${at(0, 352, snowTree, 2.1)}${at(1300, 366, pine, 2.3)}
  ${rugAt(736, 320, 160, '#d6c2f7')}${many([250, 540, 940, 1150, 1330, -260], (x, i) => at(x, 334 + (i % 2) * 5, camellias, 0.95))}
  ${many(
    [
      [330, 318, 1.2],
      [452, 326, 1.2],
      [980, 316, 1],
      [420, 296, 0.8],
    ],
    ([x, y, size], i) => at(x, y, `<g class="hop" style="animation-delay:-${i * 0.7}s">${robin}</g>`, size),
  )}
  ${many(
    [
      [640, 56, 0.9],
      [690, 36, 0.7],
      [736, 62, 0.5],
      [300, 60, 0.8],
      [350, 42, 0.6],
      [1230, 50, 0.7],
    ],
    ([x, y, size]) => at(x, y, flyingBird, size),
  )}`;
