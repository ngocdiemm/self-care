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

/* The cafe is the stage of this picture: 580 wide, with its left corner on the ground at 0, 0.
   Everything behind the guest is plain and warm, so that she stands out. */
const AWNING = { left: -26, right: 606, top: -250, edge: -222, hem: -205 };
const awningHtml = () => {
  const { left, right, top, edge, hem } = AWNING;
  const stripes = 14;
  const wide = (right - left) / stripes;
  return many(
    Array.from({ length: stripes }, (_, i) => i),
    (i) => {
      const x = left + i * wide;
      const wallX = (at) => 10 + ((at - left) / (right - left)) * 560;
      return `<path fill="${i % 2 ? '#fff6ee' : '#ff7fb2'}" d="M${wallX(x).toFixed(1)} ${top}H${wallX(x + wide).toFixed(1)}L${(x + wide).toFixed(1)} ${edge}V${hem}Q${(x + wide / 2).toFixed(1)} ${hem + 15} ${x.toFixed(1)} ${hem}V${edge}Z"/>`;
    },
  );
};
const hangingLamp = (x) =>
  `<path stroke="#7a3a6b" stroke-width="2.500" d="M${x} -190V-160"/><circle cx="${x}" cy="-148" r="26" fill="#fff" opacity=".35"/><path fill="#7a3a6b" d="M${x - 15} -148Q${x - 13} -164 ${x} -164 ${x + 13} -164 ${x + 15} -148Z"/><circle cx="${x}" cy="-147" r="7" fill="#fffbe0"/>`;

const winterCafe = () =>
  `<path class="steam" stroke-width="6" d="M508 -318q-8 -7 0 -14"/><path fill="#8a3f6d" d="M492 -276V-308H524V-276Z"/><path fill="#fff" d="M487 -304Q508 -320 529 -304V-299H487Z"/>
  <path fill="url(#wall-skin)" d="M0 0V-280H580V0Z"/>
  <rect x="30" y="-196" width="366" height="158" rx="10" fill="#7a3a6b"/><rect x="38" y="-188" width="350" height="142" rx="6" fill="#ffe3a3"/>
  <path fill="#fff" opacity=".28" d="M60 -46L128 -188H164L96 -46ZM318 -46L386 -188V-122L350 -46Z"/><path fill="#fff" d="M24 -38H402V-28H24Z"/>
  <rect x="424" y="-184" width="116" height="184" rx="10" fill="#7a3a6b"/><rect x="433" y="-175" width="98" height="175" rx="6" fill="#ffd07f"/><rect x="446" y="-160" width="72" height="84" rx="6" fill="#fff0c9"/><circle cx="518" cy="-62" r="5" fill="#7a3a6b"/>
  ${hangingLamp(76)}${hangingLamp(350)}
  <path fill="#1c1240" opacity=".16" d="M0 -222H580V-190H0Z"/>${awningHtml()}
  <path fill="#fff" d="M-14 -276Q-10 -296 26 -292 90 -306 160 -294 250 -308 340 -294 430 -306 500 -294 560 -302 588 -290 600 -276 586 -268 566 -260 548 -270 500 -260 452 -270 400 -262 350 -271 290 -262 240 -271 180 -260 128 -270 80 -262 44 -270 20 -258 2 -268 -12 -266 -14 -276Z"/>
  <rect x="176" y="-300" width="228" height="42" rx="14" fill="#7a3a6b"/><rect x="180" y="-296" width="220" height="34" rx="11" fill="none" stroke="#ffd07f" stroke-width="2"/><text class="sign gold-sign" transform="translate(290 -270) scale(1.15)">SLOW CAFE</text>`;

/** The wooden floor of the terrace and the two posts that carry the awning, nearer to us than the wall. */
const terrace = `<path fill="#c98a5e" d="M0 -4H580L622 30H-42Z"/><path fill="none" stroke="#b0744b" stroke-width="2" d="M-14 7H594M-28 18H608"/><path fill="#a8643f" d="M-42 30H622V40H-42Z"/><path fill="#fff" d="M-46 30Q-20 22 20 30 -10 36 -46 36ZM626 30Q590 22 556 30 590 36 626 36Z"/>
  <path fill="#7a3a6b" d="M-24 -208H-15V26H-24ZM595 -208H604V26H595Z"/>`;

/* A frozen pond far away, with two people on it */
const icePond =
  '<ellipse cx="250" cy="216" rx="150" ry="16" fill="#fff"/><ellipse cx="250" cy="216" rx="141" ry="13" fill="#a9d4f7"/><path fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9" d="M160 214Q200 208 240 215M260 221Q300 216 350 219"/>';
const iceSkater = (i, side) =>
  `<g class="slow-sway">${stand(0, someone(i, { tilt: side === 'l' ? 6 : -6, l: ['out'], r: ['out'], over: at(50, -166, scarf, 1) }), 1, 0).html}</g>`;

/** A bare branch that reaches into the picture from the left, with two robins on it. */
const robinBranch = `<path fill="none" stroke="#7a5068" stroke-linecap="round" stroke-width="11" d="M-60 92Q60 96 150 72"/><path fill="none" stroke="#7a5068" stroke-linecap="round" stroke-width="6" d="M60 91Q120 104 176 98M130 78Q170 60 206 62"/><path fill="none" stroke="#fff" stroke-linecap="round" stroke-width="5" d="M-60 86Q50 90 126 72M96 93Q130 97 170 94M150 65Q176 56 202 58"/>
  ${at(84, 85, `<g class="hop">${robin}</g>`, 0.85)}${at(168, 59, `<g class="hop" style="animation-delay:-.9s">${robin}</g>`, 0.75)}`;

const winterHtml = () =>
  `${farBuildings(53, 172, 24, 90, 'far-2')}${hill('#a9b8ee', 158, 34)}${hill('#cbd6fa', 170, 14)}${lawn('#dfe8ff')}${icePond}
  ${byDepth([
    ...[-380, -240, -110, 20, 130, 400, 480, 1180, 1290, 1410].map((x, i) => [
      x,
      180 + (i % 3) * 5,
      i % 2 ? pine : snowTree,
      2.7,
    ]),
    ...[-160, 40, 1230, 1400].map((x, i) => [x, 222 + (i % 2) * 6, i % 2 ? snowTree : pine, 2.4]),
    [206, 215, iceSkater(0, 'l'), 1.2],
    [292, 218, iceSkater(1, 'r'), 1.2],
    [410, 240, snowman, 1.8],
  ])}
  ${robinBranch}${lightString(196, 66, 540, 96, 46)}
  ${at(560, 294, winterCafe() + terrace, 0.9)}
  ${at(1330, 366, pine, 2.3)}${many([60, 330, 1200, -260], (x, i) => at(x, 334 + (i % 2) * 5, camellias, 0.95))}
  ${many(
    [
      [300, 30, 0.8],
      [350, 14, 0.6],
      [440, 44, 0.7],
      [1180, 34, 0.7],
    ],
    ([x, y, size]) => at(x, y, flyingBird, size),
  )}`;
