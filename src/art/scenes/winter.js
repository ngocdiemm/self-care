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

const winterHtml =
  () => `${farBuildings(53, 200, 24, 90, 'far-2')}${hill('#a9b8ee', 206, 60)}${hill('#cbd6fa', 232, 44)}${many([-380, -210, -60, 170, 330, 500, 700, 850, 1190, 1340, 1500], (x, i) => at(x, 236, i % 2 ? pine : snowTree, 0.72))}
  ${hill('#eaf0ff', 262, 26)}<path fill="#fff" d="M${-EDGE} 340V292Q0 272 420 288T1200 284 1700 288V340Z"/>
  ${at(884, 274, snowyCafe)}${many(
    [
      [100, pine, 1.15],
      [290, snowTree, 1.2],
      [560, pine, 1.1],
      [1190, snowTree, 1.25],
      [-120, snowTree, 1.2],
      [-310, pine, 1.2],
      [1400, pine, 1.2],
      [1580, snowTree, 1.1],
    ],
    ([x, tree, size]) => at(x, 284, tree, size),
  )}
  ${lightString(100, 128, 560, 134, 70)}${lightString(560, 134, 886, 130, 46)}${lightString(-310, 124, 100, 128, 60)}${lightString(1112, 130, 1400, 124, 44)}${lightString(1400, 124, 1700, 130, 50)}
  <ellipse cx="736" cy="320" rx="150" ry="13" fill="#b79be8"/><ellipse cx="736" cy="320" rx="126" ry="9" fill="#d6c2f7"/>
  ${at(420, 310, snowman)}${many([210, 530, 880, 1150, -40, 1330, 1500, -260], (x, i) => at(x, 312 + (i % 2) * 8, camellias, 0.85))}
  ${many(
    [
      [330, 322],
      [452, 330],
      [950, 322],
      [1010, 330],
    ],
    ([x, y], i) =>
      at(x, y, `<g class="hop" style="animation-delay:-${i * 0.7}s">${robin}</g>`, i % 2 ? 1 : 1.2),
  )}${at(960, 112, robin)}
  ${many(
    [
      [640, 56],
      [690, 36],
      [736, 62],
      [300, 60],
      [350, 42],
      [1230, 50],
    ],
    ([x, y]) => at(x, y, flyingBird),
  )}`;
