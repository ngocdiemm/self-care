/* The girl of Bling City, her friend and her boyfriend, each in a pose and clothes of their own.
   Poses stand on y = 0 at their left edge. */
const FAIR = '#f6c6a6';

/* bare neckline with a fine gold chain; the neck is at (0, 0) */
const neckline = (skin) =>
  `<path fill="${skin}" d="M-9 -3H9Q8 7 0 15 -8 7 -9 -3Z"/><path fill="none" stroke="#ffd166" stroke-width="1.400" d="M-8 0Q0 14 8 0"/><circle cy="8" r="1.800" fill="#ffd166"/>`;

const steam = (x, y) => `<path class="steam" d="M${x} ${y}q-4 -6 0 -12M${x + 8} ${y}q-4 -6 0 -12"/>`;

/* a hood lying on the shoulders; the neck is at (0, 0) */
const hood = (color, shade) =>
  `<path fill="${shade}" d="M-26 6Q-24 -14 0 -12 24 -14 26 6 12 18 0 16 -12 18 -26 6Z"/><path fill="${color}" d="M-20 4Q-10 14 0 14 10 14 20 4 12 24 0 24 -12 24 -20 4Z"/>`;

/* ---- Sitting cross-legged. 160 wide, 200 tall ---- */
const hugging = (color, skin) =>
  `<path fill="none" stroke="${color}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" d="M54 -94Q38 -58 68 -60M106 -94Q122 -58 92 -60"/>
  <path fill="#fff" d="M70 -78H90V-60Q90 -54 84 -54H76Q70 -54 70 -60Z"/>${at(80, -68, `<path fill="${LIPS}" d="${HEART_PATH}"/>`, 0.6)}<circle cx="69" cy="-62" r="6.500" fill="${skin}"/><circle cx="91" cy="-62" r="6.500" fill="${skin}"/>${steam(76, -84)}`;
const resting = (color, skin) =>
  `<path fill="none" stroke="${color}" stroke-width="15" stroke-linecap="round" d="M54 -94Q38 -72 32 -46M106 -94Q122 -72 128 -46"/><circle cx="29" cy="-35" r="7" fill="${skin}"/><circle cx="131" cy="-35" r="7" fill="${skin}"/>`;
const sitting = ({
  hair = '',
  head,
  size = HEAD,
  skin = FAIR,
  top,
  shade,
  legs,
  crease,
  detail = '',
  arms = hugging,
}) =>
  `<g class="breathe">${at(80, -146, hair, HEAD)}<path fill="${skin}" d="M71 -128H89V-100H71Z"/></g>
  <path fill="${legs}" d="M16 -10Q8 -36 46 -44H114Q152 -36 144 -10 112 4 80 -8 48 4 16 -10Z"/><path fill="none" stroke="${crease}" stroke-width="3" stroke-linecap="round" d="M38 -26Q72 -18 104 -6M122 -26Q104 -18 92 -13"/>
  <path fill="#fff" d="M22 -12Q38 -16 52 -6 50 2 26 0 18 -2 22 -12ZM138 -12Q122 -16 108 -6 110 2 134 0 142 -2 138 -12Z"/>
  <g class="breathe"><path fill="${top}" d="M48 -38L46 -88Q48 -108 68 -111L80 -104 92 -111Q112 -108 114 -88L112 -38Q80 -28 48 -38Z"/>${detail}${arms(shade, skin)}${at(80, -146, head, size)}</g>`;

/** Film night in a lilac hoodie, with the cat. */
const filmGirl =
  at(-52, 0, cat) +
  sitting({
    hair: looseHair,
    head: `<g transform="rotate(5)">${girlHead(watchFace, hairClips)}</g>`,
    top: '#cdb4ff',
    shade: '#b597f5',
    legs: '#f3e9e4',
    crease: '#d5c3c0',
    detail: at(80, -110, hood('#cdb4ff', '#a98aec')),
  });

/** Breathing out on a yoga mat. */
const yogaGirl = sitting({
  hair: ponytail,
  head: girlHead(calmFace),
  top: '#ff9a8a',
  shade: '#f58573',
  legs: '#4d4a7c',
  crease: '#35325e',
  detail: at(80, -108, neckline(SKIN)),
  arms: resting,
});

/** Tea for two under the stars. 270 wide. */
const starryDate = `${at(118, 0, sitting({ head: boyHead, size: 0.9, skin: '#f5c49f', top: '#2f6b52', shade: '#285c47', legs: '#4a5a8c', crease: '#35426e', detail: at(80, -110, hood('#2f6b52', '#1f4c3a')) }))}
  <g transform="rotate(4 80 0)">${sitting({ hair: looseHair, head: `<g transform="rotate(7)">${girlHead(happyFace, hairClips)}</g>`, top: '#fff0d9', shade: '#f2d9b4', legs: '#8fb4ec', crease: '#6a90cf', detail: '<path fill="#ff9fc6" d="M64 -118Q80 -110 96 -118L99 -102Q80 -92 61 -102ZM62 -104L56 -70H70L74 -100Z"/>' })}</g>
  <path fill="#ff8fa8" d="M4 6Q0 -26 34 -28 130 -16 236 -28 274 -26 272 6Z"/><path fill="none" stroke="#fff" stroke-width="3" opacity=".6" d="M4 -4Q130 6 272 -4M60 -26L56 6M130 -22V6M206 -25L212 6"/>`;

/* ---- Behind a table: the upper body, centred on x = 130 ---- */
const atTable = ({
  hair = '',
  head,
  top,
  shade,
  detail,
  arms = 'M96 -84Q74 -62 90 -52M164 -84Q186 -62 170 -52',
}) =>
  `<g class="breathe">${at(130, -134, hair, HEAD)}<path fill="${FAIR}" d="M121 -116H139V-90H121Z"/><path fill="${top}" d="M90 -40L90 -78Q94 -98 118 -100L130 -94 142 -100Q166 -98 170 -78L170 -40Z"/>${detail}
  <path fill="none" stroke="${shade}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" d="${arms}"/>${at(130, -134, head, HEAD)}</g>`;

/** Awake and studying: books, a notebook, a laptop and hot coffee under the lamp. 340 wide, 210 tall. */
const studyGirl = `${at(40, -16, atTable({ hair: looseHair, head: `<g transform="rotate(5)">${girlHead(studyFace)}</g>`, top: '#e3c9a4', shade: '#d0b188', detail: at(130, -99, hood('#e3c9a4', '#c4a276')), arms: 'M96 -84Q80 -66 84 -44M164 -84Q180 -66 176 -44' }))}
  <path fill="#6b3f35" d="M14 -26H34V2H20ZM306 -26H326L320 2H306Z"/><path fill="#c98d5e" d="M30 -66H310L340 -30H0Z"/><path fill="#a56c45" d="M0 -30H340V-19H0Z"/>
  <ellipse cx="96" cy="-46" rx="92" ry="17" fill="#ffe3a3" opacity=".35"/><path fill="#fff6ee" d="M124 -36L136 -58H168V-36ZM168 -58H202L214 -36H168Z"/><path fill="none" stroke="#b9a7c9" stroke-width="1.400" d="M140 -53H164M137 -48H164M134 -43H164M172 -53H184M172 -48H180"/><path stroke="#d9c6b8" stroke-width="1.600" d="M168 -58V-36"/>
  <path fill="#ffd166" d="M96 -36L100 -46H114L112 -36Z"/><path fill="#fff" d="M60 -34L66 -46H92L88 -34Z"/><path stroke="#b9a7c9" stroke-width="1.200" d="M69 -42H88M67 -38H86"/>
  <path fill="none" stroke="#d0b188" stroke-width="15" stroke-linecap="round" d="M124 -62L142 -52M216 -62L200 -53"/><circle cx="148" cy="-50" r="6.500" fill="${SKIN}"/><g class="write"><path stroke="#5f86d8" stroke-width="3.500" stroke-linecap="round" d="M184 -44L198 -68"/><circle cx="193" cy="-52" r="6.500" fill="${SKIN}"/></g>
  <rect x="34" y="-61" width="62" height="15" rx="2" fill="#6f86c9"/><path fill="#fff6ee" d="M91 -58.5H96V-48.5H91Z"/><text class="spine" x="62.5" y="-50">PHYSICS</text><rect x="38" y="-76" width="58" height="15" rx="2" fill="#d9805f"/><path fill="#fff6ee" d="M91 -73.5H96V-63.5H91Z"/><text class="spine" x="64.5" y="-65">LITERATURE</text><rect x="36" y="-91" width="56" height="15" rx="2" fill="#7fae7f"/><path fill="#fff6ee" d="M87 -88.5H92V-78.5H87Z"/><text class="spine" x="61.5" y="-80">NOTES</text>
  <path fill="#ffe9ae" opacity=".28" d="M34 -128L70 -140 176 -40H20Z"/><path fill="none" stroke="#7a4a3e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M22 -58V-122L44 -148"/><path fill="#7a4a3e" d="M8 -56H36V-50H8Z"/><path fill="#ffb84d" d="M28 -130Q28 -154 48 -156 68 -156 74 -142Z"/><ellipse cx="51" cy="-136" rx="23" ry="5" fill="#fff3c4" transform="rotate(-14 51 -136)"/>
  <path fill="#d9d3ea" d="M262 -44H320L314 -54H264Z"/><path fill="#f3effb" d="M264 -54L270 -98Q271 -102 275 -102H322Q326 -102 325 -98L316 -54Z"/>${at(295, -78, `<path fill="#ff9fc6" d="${HEART_PATH}"/>`, 1.1)}
  <ellipse cx="240" cy="-33" rx="22" ry="4" fill="#7a4a3e" opacity=".45"/><path fill="none" stroke="#fff6ee" stroke-width="5" d="M255 -60Q270 -60 267 -48 264 -40 253 -41"/><path fill="#fff6ee" d="M222 -68H257V-40Q257 -32 249 -32H230Q222 -32 222 -40Z"/><ellipse cx="239.500" cy="-68" rx="17.500" ry="4.500" fill="#fff6ee"/><ellipse cx="239.500" cy="-68" rx="14.500" ry="3" fill="#6b3a2a"/><text class="spine mug" x="239.500" y="-51">STUDY</text><text class="spine mug" x="239.500" y="-42">HARD</text>
  <path class="steam rising" d="M232 -76q-6 -9 0 -18t0 -18M241 -78q-6 -9 0 -18t0 -18M250 -76q-6 -9 0 -18t0 -18"/>`;

/* a thick knitted scarf; the neck is at (0, 0) */
const scarf =
  '<path fill="#d9405c" d="M4 6L12 40H28L20 2Z"/><path fill="#f0607a" d="M-22 -8Q0 4 22 -8 28 6 18 14 0 22 -18 14 -28 6 -22 -8Z"/><path fill="none" stroke="#fff" stroke-width="2.500" opacity=".7" d="M-12 -2L-15 14M0 1V18M12 -2L15 14M10 32H26"/>';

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

/** Evening skin care at her mirror, in mint pyjamas. 260 wide. */
const mirrorGirl = `${atTable({
  hair: bun,
  head: `${girlHead(calmFace, spaBand)}<g fill="#fff"><circle cx="-15" cy="11" r="4"/><circle cx="15" cy="11" r="4"/><circle cy="-15" r="3.500"/><circle cy="7" r="2.500"/></g>`,
  top: '#a8ecd8',
  shade: '#8bdcc5',
  arms: 'M96 -84Q74 -62 90 -52M164 -84Q194 -84 160 -112',
  detail: `${at(130, -99, neckline(SKIN))}<path fill="#fff" d="M117 -101L130 -80 118 -72 106 -92ZM143 -101L130 -80 142 -72 154 -92Z"/><g fill="#fff"><circle cx="130" cy="-68" r="2.500"/><circle cx="130" cy="-56" r="2.500"/></g>`,
})}<circle class="type-1" cx="155" cy="-119" r="7" fill="${SKIN}"/>
  <path fill="#ff9fc6" d="M84 -60H108V-46H84Z"/><path fill="#fff" d="M82 -66H110V-59H82Z"/><circle cx="82" cy="-54" r="7" fill="${SKIN}"/>
  <path stroke="#ffd166" stroke-width="6" d="M220 -46V-70"/><circle cx="220" cy="-102" r="36" fill="#ffd166"/><circle cx="220" cy="-102" r="29" fill="#e4f4ff"/><path stroke="#fff" stroke-width="5" stroke-linecap="round" d="M206 -96L226 -118M214 -88L234 -110"/>
  <path fill="#cdb4ff" d="M18 -46V-76H34V-46Z"/><path fill="#fff" d="M21 -84H31V-76H21Z"/><path fill="#ffd9a0" d="M40 -46V-66H56V-46Z"/><path fill="#8d4f9e" d="M44 -76H52V-66H44Z"/><path fill="#ff8fbd" d="M60 -46V-58H76V-46Z"/>
  <rect x="0" y="-46" width="260" height="9" rx="4" fill="#fff6ee"/><path fill="#ffc3da" d="M8 -37H252V-8H8Z"/><path fill="#fff6ee" d="M14 -8H26L22 2H16ZM234 -8H246L244 2H238Z"/><path fill="none" stroke="#fff" stroke-width="2.500" d="M90 -37V-8M170 -37V-8"/><g fill="#ffd166"><circle cx="49" cy="-22" r="4"/><circle cx="130" cy="-22" r="4"/><circle cx="211" cy="-22" r="4"/></g>`;

/* ---- On the move ---- */
const wheel = (x) =>
  `<circle cx="${x}" cy="-31" r="29" fill="none" stroke="${DARK}" stroke-width="5"/><path class="spin" stroke="#fff" stroke-width="1.600" opacity=".8" d="M${x - 26} -31H${x + 26}M${x} -57V-5M${x - 18} -49L${x + 18} -13M${x + 18} -49L${x - 18} -13"/>`;
/** Riding home with flowers in the basket. 200 wide, 230 tall. */
const bikeGirl = `<ellipse cx="96" cy="2" rx="100" ry="6" fill="${DARK}" opacity=".25"/>${wheel(36)}${wheel(158)}<g class="ride-bob">
  <path fill="none" stroke="#6a90cf" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" d="M70 -98L104 -70 100 -24"/><path fill="#fff" d="M92 -26H112Q120 -22 118 -14H92Z"/>
  <path fill="none" stroke="#5fd0c0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="M36 -31L64 -80 88 -31H36M64 -80H138L88 -31M134 -96L158 -31"/><path fill="none" stroke="#fff6ee" stroke-width="5" stroke-linecap="round" d="M124 -100H138L134 -92"/><path stroke="${DARK}" stroke-width="8" stroke-linecap="round" d="M52 -90H76"/><circle cx="88" cy="-31" r="7" fill="#ffd166"/>
  <path fill="#e0a468" d="M146 -100H184L178 -72H152Z"/><path stroke="#b97d45" stroke-width="2" d="M150 -91H182M151 -82H180"/><g fill="#57c9a0"><circle cx="156" cy="-103" r="7"/><circle cx="174" cy="-103" r="7"/></g><circle cx="152" cy="-110" r="7" fill="#ff8fbd"/><circle cx="166" cy="-114" r="8" fill="#ffd166"/><circle cx="179" cy="-109" r="7" fill="#fff"/>
  <path class="hair" d="M106 -214Q70 -222 66 -184 60 -160 34 -156 22 -154 12 -160 20 -134 48 -136 78 -138 92 -164Z"/>
  <path fill="${FAIR}" d="M88 -166H104V-142H88Z"/><path fill="#ffe08a" d="M56 -94L70 -134Q76 -152 92 -152 110 -152 110 -134L96 -90Q74 -84 56 -94Z"/>
  <path fill="none" stroke="#8fb4ec" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" d="M70 -94L112 -84 92 -36"/><path fill="#fff" d="M82 -34H104Q113 -30 110 -21H82Z"/>
  <path fill="none" stroke="#f7c95c" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M92 -138Q98 -108 124 -104"/><circle cx="130" cy="-103" r="6.500" fill="${SKIN}"/>
  <path fill="#fff" d="M46 -112Q44 -88 62 -88 78 -90 74 -112Z"/><path fill="none" stroke="#fff" stroke-width="2.500" d="M48 -112L98 -148"/><path fill="${LIPS}" d="M60 -96Q54 -101 57 -104 59 -105 60 -103 61 -105 63 -104 66 -101 60 -96Z"/>
  ${at(100, -184, `<g transform="rotate(4)">${girlHead(happyFace, hairClips)}</g>`, HEAD)}</g>`;

/** Pancakes for two: she whisks, he flips, the cat supervises. 470 wide, 250 tall. */
const apron = (color, line) =>
  `<path fill="none" stroke="${color}" stroke-width="5" d="M114 -84L120 -102M146 -84L140 -102"/><path fill="${color}" d="M112 -86H148Q150 -66 164 -60L166 -40H94L96 -60Q110 -66 112 -86Z"/><path fill="none" stroke="${line}" stroke-width="2" d="M114 -81H146"/>${at(130, -66, `<path fill="${line}" d="${HEART_PATH}"/>`)}`;
const cooking = `<path fill="#b0764f" d="M-62 -66H-8V-58H-62ZM-56 -58H-50L-54 0H-60ZM-20 -58H-14L-10 0H-16Z"/><path stroke="#b0764f" stroke-width="4" d="M-56 -28H-13"/>
  ${at(-58, -66, `${cat}<path fill="#fff" d="M11 -37Q4 -52 14 -53 21 -62 29 -53 39 -52 32 -37Z"/><path stroke="#e3d7ee" stroke-width="2" d="M12 -40H31"/><path fill="none" stroke="#7dbb86" stroke-width="5" stroke-linecap="round" d="M10 -17Q22 -10 35 -17"/>`)}
  ${at(
    -40,
    -48,
    atTable({
      hair: ponytail,
      head: `<g transform="rotate(5)">${girlHead(happyFace)}<ellipse cx="17" cy="13" rx="5" ry="3" fill="#fff"/></g>`,
      top: '#fff3c9',
      shade: '#ffe3a0',
      arms: 'M96 -84Q72 -60 100 -62M164 -84Q186 -64 150 -80',
      detail: `${at(130, -99, neckline(SKIN))}${apron('#ff9fc6', '#fff')}`,
    }),
  )}
  ${at(
    96,
    -54,
    atTable({
      head: `<g transform="rotate(-5)">${boyHead}</g>`,
      top: '#f7f4fd',
      shade: '#dfd8ef',
      arms: 'M96 -84Q76 -58 96 -56M164 -84Q184 -58 194 -64',
      detail: `<path fill="#f5c49f" d="M121 -104H139L130 -90Z"/><path fill="#fff" stroke="#cfc6e2" stroke-width="1" d="M120 -103L130 -90 118 -84 110 -98ZM140 -103L130 -90 142 -84 150 -98Z"/>${apron('#6cae78', '#fff')}`,
    }),
  )}
  <path fill="#fff6ee" d="M-4 -96H394V-86H-4Z"/><path fill="#ff9a8a" d="M6 -86H384V0H6Z"/><g fill="none" stroke="#ffc3b4" stroke-width="3"><rect x="18" y="-76" width="110" height="64" rx="5"/><rect x="140" y="-76" width="110" height="64" rx="5"/><rect x="262" y="-76" width="110" height="64" rx="5"/></g><path stroke="#fff6ee" stroke-width="4" stroke-linecap="round" d="M62 -66H84M184 -66H206M306 -66H328"/>
  <circle cx="60" cy="-110" r="6.500" fill="${SKIN}"/><path fill="#8feae2" d="M58 -124H122Q120 -96 102 -96H78Q60 -96 58 -124Z"/><path fill="#fff3c9" d="M62 -124H118L116 -119H64Z"/><g class="write"><path fill="none" stroke="#d9d3ea" stroke-width="2.500" d="M108 -132L98 -120M108 -132Q92 -126 94 -118M108 -132Q108 -120 100 -117"/><path stroke="#8d4f9e" stroke-width="5" stroke-linecap="round" d="M108 -132L117 -146"/><circle cx="112" cy="-138" r="6.500" fill="${SKIN}"/></g>
  <path fill="#fff" d="M140 -96V-126L144 -132V-140H156V-132L160 -126V-96Z"/><path fill="#8fb4ec" d="M140 -120H160V-106H140ZM143 -143H157V-138H143Z"/><ellipse cx="172" cy="-102" rx="6" ry="7" fill="#ffdcbc"/><ellipse cx="184" cy="-101" rx="6" ry="6" fill="#fff0e0"/>
  <circle cx="192" cy="-110" r="6.500" fill="#f5c49f"/><path stroke="#b0764f" stroke-width="4" stroke-linecap="round" d="M190 -108L212 -132"/><path fill="#b0764f" d="M208 -130L220 -146 226 -140 214 -126Z"/>
  <path fill="#5b4a72" d="M318 -108H374V-96H318Z"/><g fill="#ffb84d"><path d="M328 -108l4 -7 4 7ZM342 -108l4 -8 4 8ZM356 -108l4 -7 4 7Z"/></g><path fill="#2f2a48" d="M310 -128H380L372 -115H318Z"/><path stroke="#2f2a48" stroke-width="6" stroke-linecap="round" d="M314 -125L286 -119"/><circle cx="290" cy="-119" r="6.500" fill="#f5c49f"/>
  <g class="flip"><ellipse cx="345" cy="-131" rx="24" ry="5.500" fill="#e8a552"/><ellipse cx="345" cy="-133" rx="22" ry="4" fill="#ffd894"/></g>
  <path fill="#fff" d="M226 -96H278L272 -101H232Z"/><g fill="#e8a552" stroke="#ffd894" stroke-width="2"><rect x="234" y="-108" width="36" height="7" rx="3.500"/><rect x="236" y="-115" width="33" height="7" rx="3.500"/></g><circle cx="252" cy="-119" r="4.500" fill="#e8566f"/>
  <g class="rising" fill="#ff7fa8">${at(156, -196, `<path d="${HEART_PATH}"/>`, 1.3)}${at(174, -216, `<path d="${HEART_PATH}"/>`, 0.8)}</g>`;

/* Standing people are 230 tall, with the shoulders at y = -160 and the hips at y = -112 */
const torso = (color) =>
  `<path fill="${color}" d="M36 -112L36 -136 29 -158Q32 -168 44 -169H56Q68 -168 71 -158L64 -136 64 -112Z"/>`;

/* A leg that runs: the knee bends inside the swing of the hip. Hip at (0, 0), facing right. */
const runningLeg = (order, skin, shorts, shoe) =>
  `<g class="thigh ${order}"><path stroke="${skin}" stroke-width="15" stroke-linecap="round" d="M0 0V48"/><g transform="translate(0 48)"><g class="shin ${order}"><path stroke="${skin}" stroke-width="12" stroke-linecap="round" d="M0 0V44"/><path stroke="#fff" stroke-width="13" d="M0 32V46"/><path fill="${shoe}" d="M-9 43H8Q12 50 23 52V57H-9Z"/><path fill="#fff" d="M-10 56H24V60H-10Z"/></g></g><path stroke="${shorts}" stroke-width="23" stroke-linecap="round" d="M0 0V17"/></g>`;
const runningArm = (order, skin) =>
  `<g class="swing ${order}"><path fill="none" stroke="${skin}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" d="M0 0L-7 28 17 36"/><circle cx="19" cy="36" r="6.500" fill="${skin}"/></g>`;
const sweat = (x, y) => `<path class="sweat" fill="#a9e4ff" d="M${x} ${y}q5 7 0 9 -5 -2 0 -9Z"/>`;
const sweatband = (color) =>
  `<path fill="${color}" d="M-26 -17Q0 -28 26 -17L27 -10Q0 -21 -27 -10Z"/>${earrings}`;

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

/** He plays the grand piano in a suit; she stands beside him in red silk, clapping. 350 wide, 240 tall. */
const redSilk = `${at(50, -200, looseHair, HEAD)}<path fill="#c9223f" d="M34 -6H46V2H43L41 -2 26 2Q24 -2 34 -6ZM54 -6H66Q76 -2 74 2L59 -2 57 2H54Z"/><path fill="${SKIN}" d="M43 -186H57V-160H43Z"/>${torso(SKIN)}
  <path fill="#d92b47" d="M34 -152Q42 -138 50 -141 58 -138 66 -152L65 -122Q78 -76 86 -10 68 -2 52 -7 34 -1 16 -10 24 -76 35 -122Z"/><path fill="none" stroke="#d92b47" stroke-width="2.600" d="M35 -151L39 -168M65 -151L61 -168"/>
  <path fill="#b01d3a" opacity=".55" d="M58 -118Q72 -70 74 -8 66 -4 58 -6 62 -66 58 -118Z"/><path fill="none" stroke="#ff8a98" stroke-width="3" stroke-linecap="round" opacity=".85" d="M42 -116Q30 -70 28 -20M50 -100Q44 -60 45 -22M38 -146Q50 -130 62 -146"/>
  <path fill="none" stroke="#ffd166" stroke-width="1.600" d="M42 -168Q50 -152 58 -168"/><circle cx="50" cy="-159" r="2.200" fill="#ffd166"/>
  <g class="clap"><path fill="none" stroke="#f3bd9c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" d="M32 -157Q14 -124 46 -132"/><ellipse cx="50" cy="-137" rx="5" ry="9" fill="${SKIN}" transform="rotate(12 50 -137)"/></g>
  <g class="clap other"><path fill="none" stroke="#f3bd9c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" d="M68 -157Q88 -124 62 -132"/><ellipse cx="59" cy="-137" rx="5" ry="9" fill="${SKIN}" transform="rotate(-12 59 -137)"/></g>
  <g transform="rotate(5 50 -180)">${at(50, -200, girlHead(happyFace, hairClips), HEAD)}</g>`;
const grandPiano = `<path fill="#e8c27a" d="M212 -100L330 -186Q346 -178 342 -160L340 -98Z"/><path fill="#fffaf2" d="M206 -102L330 -192Q350 -186 348 -164L342 -162Q344 -178 330 -184L214 -100Z"/><path stroke="#c99a50" stroke-width="1.400" d="M236 -102L326 -170M256 -102L332 -158M278 -102L336 -144M300 -102L338 -130"/><path stroke="#5b4a72" stroke-width="3" d="M304 -98L316 -174"/>
  <path fill="#fffaf2" d="M176 -70V-78H204V-104H330Q350 -104 350 -86V-62H176Z"/><path fill="#e2d4e6" d="M176 -66H350V-60H176Z"/><path fill="none" stroke="#ffd166" stroke-width="2.500" d="M206 -96H344"/><path fill="#fff" stroke="#c9b9d6" stroke-width="1" d="M174 -84H204V-77H174Z"/><path stroke="${DARK}" stroke-width="3" stroke-dasharray="3 3" d="M178 -85H204"/>
  <path fill="#fff" d="M208 -106L214 -136 240 -138 238 -106Z"/><path stroke="#a78bd0" stroke-width="1.600" d="M217 -128L236 -130M216 -121L236 -122M215 -114L235 -114"/>
  <path fill="#f3e8ee" d="M198 -60H212L208 -4H202ZM326 -60H340L336 -4H330ZM262 -60H274L271 -4H265Z"/><g fill="#ffd166"><circle cx="205" cy="-1" r="4"/><circle cx="268" cy="-1" r="4"/><circle cx="333" cy="-1" r="4"/></g><path stroke="#ffd166" stroke-width="3" d="M234 -60V-8M228 -7H240"/>
  <path fill="#d92b47" d="M296 -108Q288 -118 296 -124 304 -130 310 -122 318 -118 312 -110Z"/><path fill="#ff8a98" d="M301 -114Q300 -121 306 -120 309 -116 304 -112Z"/><path fill="none" stroke="#3f9f7c" stroke-width="3" stroke-linecap="round" d="M298 -110Q280 -108 268 -106"/>`;
const pianist = `<path fill="#5b3a56" d="M84 -46H164V-36H84ZM92 -36H100V0H92ZM148 -36H156V0H148Z"/>
  <path fill="none" stroke="#1c1a2c" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" d="M116 -50H158L166 -14M112 -52H146L150 -14"/><path fill="#0f0d1a" d="M140 -9H160Q170 -6 168 2H140ZM156 -9H178Q188 -6 186 2H156Z"/><path stroke="#fff" stroke-width="1.600" opacity=".5" d="M164 -5H176"/>
  <g class="lean-in"><path fill="none" stroke="#1a1828" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" d="M104 -98Q120 -64 160 -80"/><g class="type-2"><circle cx="176" cy="-88" r="6.500" fill="#f5c49f"/></g>
  <path fill="#26243a" d="M90 -44L89 -92Q91 -114 112 -117L121 -110 130 -117Q151 -114 153 -92L152 -44Z"/><path fill="#fff" d="M111 -118L121 -66 131 -118Z"/><path fill="#3a3756" d="M110 -118L121 -64 102 -92 108 -98 101 -104ZM132 -118L121 -64 140 -92 134 -98 141 -104Z"/><path fill="#f5c49f" d="M112 -124H130L121 -108Z"/>
  <path fill="#d92b47" d="M121 -106L109 -113V-99ZM121 -106L133 -113V-99Z"/><circle cx="121" cy="-106" r="3" fill="#b01d3a"/><path fill="#d92b47" d="M137 -84L140 -91 143 -86 147 -90 148 -83Z"/><circle cx="121" cy="-58" r="2" fill="#6a6790"/>
  <path fill="none" stroke="#2f2c47" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" d="M144 -98Q142 -62 172 -78"/><path stroke="#fff" stroke-width="13" d="M172 -78L177 -81"/><g class="type-1"><circle cx="186" cy="-86" r="6.500" fill="#f5c49f"/></g>
  <g transform="rotate(4 121 -140)">${at(121, -148, boyHead, 0.88)}</g></g>`;
const recital = `<ellipse cx="50" cy="0" rx="44" ry="5" fill="${DARK}" opacity=".25"/><ellipse cx="230" cy="0" rx="130" ry="6" fill="${DARK}" opacity=".25"/>${redSilk}${grandPiano}${pianist}`;

/* Who is in the picture: the drawing, the frame around it, and where
   the speech bubble of each person points */
const PEOPLE = {
  film: { html: filmGirl, box: '-60 -200 230 210', talk: { natalie: [80, -186], meow: [-28, -44] } },
  recital: { html: recital, box: '-6 -246 362 254', talk: { natalie: [50, -238], vilect: [125, -190] } },
  yoga: { html: yogaGirl, box: '-10 -204 180 214', talk: { natalie: [80, -188] } },
  date: { html: starryDate, box: '-10 -204 300 214', talk: { natalie: [76, -186], vilect: [200, -190] } },
  study: { html: studyGirl, box: '-4 -210 350 216', talk: { natalie: [170, -202] } },
  cafe: { html: cafeGirl, box: '-4 -190 268 196', talk: { natalie: [130, -174], meow: [24, -46] } },
  mirror: { html: mirrorGirl, box: '-4 -196 268 202', talk: { natalie: [130, -196] } },
  bike: { html: bikeGirl, box: '-8 -230 206 240', talk: { natalie: [104, -220] } },
  cooking: {
    html: cooking,
    box: '-70 -250 470 256',
    talk: { natalie: [84, -220], vilect: [226, -228], meow: [-36, -126] },
  },
  runners: { html: runners, box: '-20 -260 280 270', talk: { natalie: [62, -240], sherry: [200, -244] } },
};

/** People live in their own small picture, so that their movement stays cheap.
    x and y are the ground point in a scene of the given height, 1200 wide. */
const actorHtml = (name, x, y, scale, height) => {
  const { html, box, talk: heads } = PEOPLE[name];
  const [left, top, width, tall] = box.split(' ').map(Number);
  const below = (tall + top) * scale;
  const bubbles = Object.entries(heads).map(([who, [headX, headY]]) =>
    talkBubbleHtml(who, ((headX - left) / width) * 100, ((headY - top) / tall) * 100),
  );
  return `<div class="actor ${name}" style="left:${(x / 12).toFixed(2)}%;bottom:${(((height - y - below) / height) * 100).toFixed(2)}%;width:${((width * scale) / 12).toFixed(2)}%"><svg viewBox="${box}" aria-hidden="true">${html}</svg>${bubbles.join('')}</div>`;
};
