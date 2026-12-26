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
  hair,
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

/** She plays, he counts the beat beside her. 300 wide, 200 tall. */
const pianoLesson = `<path fill="#4b2478" d="M0 0V-122Q0 -130 8 -130H52V-82H112V-68H60V0Z"/><path fill="#ffd166" d="M0 -118H52V-113H0ZM60 -68H112V-64H60Z"/><path fill="#fff" d="M56 -88H112V-82H56Z"/>
  <path stroke="${DARK}" stroke-width="4" stroke-dasharray="4 5" d="M60 -90H108"/><path fill="#6b3aa0" d="M100 -64H108V0H100Z"/>
  <path fill="#fff6ee" d="M54 -134L84 -138 88 -98 58 -96Z"/><path stroke="#a78bd0" stroke-width="2" d="M60 -126L82 -129M61 -118L83 -121M62 -110L84 -113"/>
  <path fill="#ffd9a0" d="M12 -130V-146H20V-130Z"/><path class="flame" fill="#ffef9f" d="M16 -164Q24 -152 16 -147 8 -152 16 -164Z"/>
  <g class="sway">${at(178, -138, looseHair, HEAD)}<path fill="#f6c6a6" d="M169 -120H187V-98H169Z"/></g>
  <g class="beat"><path fill="none" stroke="#6f86b8" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" d="M242 -48H226V-14M264 -48H280V-14"/><path fill="#fff" d="M210 -8H236V2H210ZM270 -8H296V2H270Z"/>
  <path fill="#23202b" d="M222 -44L220 -92Q222 -114 244 -116 252 -110 260 -116 282 -114 284 -92L282 -44Z"/><path fill="#7dbb86" d="M221 -96Q223 -113 243 -116H261Q281 -113 283 -96L262 -108H242Z"/><path fill="#f5c49f" d="M243 -120H261L252 -98Z"/><path fill="#93cf9b" stroke="#5f9c69" stroke-width="1" d="M242 -119L252 -98 240 -88 232 -112ZM262 -119L252 -98 264 -88 272 -112Z"/><path stroke="#4a4558" stroke-width="1.600" d="M252 -96V-46"/>
  <path fill="none" stroke="#34303f" stroke-width="17" stroke-linecap="round" d="M278 -98Q292 -74 276 -56"/><circle cx="274" cy="-53" r="7" fill="#f5c49f"/>
  <g class="tap"><path fill="none" stroke="#34303f" stroke-width="16" stroke-linecap="round" d="M226 -98Q214 -84 212 -98"/><circle cx="211" cy="-110" r="7.500" fill="#f5c49f"/></g>
  <g transform="rotate(-7 252 -146)">${at(252, -146, boyHead, 0.88)}</g></g>
  <path fill="#ff9fc6" d="M136 -44H296V-34H136Z"/><path fill="#8d4f9e" d="M146 -34H154V0H146ZM278 -34H286V0H278Z"/>
  <g class="sway"><path fill="#ffb8d2" d="M162 -56L157 -86Q160 -104 178 -104 196 -104 200 -86L198 -56Z"/>
  <path stroke="${SKIN}" stroke-width="9" d="M139 -22L136 -4"/><path fill="#fff0dd" d="M160 -60H200L205 -36H154L149 -14H128L133 -48Q136 -58 160 -60Z"/><path fill="#fff" d="M122 -9H144V2H118Q115 -6 122 -9Z"/><path fill="none" stroke="#ff9fc6" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M176 -92L158 -72 122 -88"/><g class="type-1"><circle cx="113" cy="-92" r="7" fill="${SKIN}"/></g>
  ${at(178, -103, neckline(SKIN))}<g transform="rotate(-6 178 -138)">${at(178, -138, girlHead(calmFace, hairClips), HEAD)}</g></g>`;

/* Standing poses are 230 tall, with the shoulders at y = -160 and the hips at y = -112 */
const mirror = (html) => `<g transform="translate(100 0) scale(-1 1)">${html}</g>`;
const standing = ({ hair, head, skin, leg, arms, clothes }) => `${at(50, -200, hair, HEAD)}
  <g class="kick-1">${leg}</g><g class="kick-2">${mirror(leg)}</g>
  <path fill="${skin}" d="M43 -186H57V-160H43Z"/>${arms}${clothes}${at(50, -200, head, HEAD)}`;

const arm = (color, skin, path, hand) =>
  `<path fill="none" stroke="${color}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" d="${path}"/><circle cx="${hand[0]}" cy="${hand[1]}" r="6" fill="${skin}"/>`;
const armUp = (color, skin) => arm(color, skin, 'M34 -160Q15 -166 5 -196', [3, -206]);
const armOut = (color, skin) => arm(color, skin, 'M66 -160Q86 -166 101 -185', [106, -192]);

const torso = (color) =>
  `<path fill="${color}" d="M36 -112L36 -136 29 -158Q32 -168 44 -169H56Q68 -168 71 -158L64 -136 64 -112Z"/>`;
const sneaker =
  '<path fill="#fff" d="M20 -12H42V0H14Q12 -8 20 -12Z"/><path fill="#ff9fc6" d="M14 -1H42V3H14Z"/>';

/* a short varsity jacket over a white tee, wide jeans */
const jacketSide =
  '<path fill="#ff9fc6" d="M43 -169Q31 -168 27 -158L32 -136 31 -114H45L47 -138Z"/><path stroke="#fff" stroke-width="3" d="M31 -117H45"/>';
const girlLook = {
  hair: looseHair,
  head: girlHead(happyFace, hairClips),
  skin: SKIN,
  leg: `${sneaker}<path fill="#8fb4ec" d="M33 -116H53L47 -7H15Z"/><path stroke="#6a90cf" stroke-width="2" d="M36 -104L25 -10M16 -14H46"/>`,
  arms: `<g class="wave-1">${armUp('#fff0f6', SKIN)}</g>${armOut('#fff0f6', SKIN)}`,
  clothes: `${torso('#fff')}<path fill="#8fb4ec" d="M36 -120H64L67 -100H33Z"/><path stroke="#6a90cf" stroke-width="2" d="M35 -112H65"/>${at(50, -167, neckline(SKIN))}${jacketSide}${mirror(jacketSide)}`,
};

/* a mint sweatshirt and a long denim skirt */
const friendLook = {
  hair: friendHair,
  head: friendHead,
  skin: FRIEND_SKIN,
  leg: `<path stroke="${FRIEND_SKIN}" stroke-width="9" d="M41 -60L35 -5"/><path stroke="#fff" stroke-width="10" d="M37 -22L35 -8"/>${sneaker}`,
  arms: `<g class="wave-2">${mirror(armUp('#7fdcc4', FRIEND_SKIN))}</g>${mirror(armOut('#7fdcc4', FRIEND_SKIN))}`,
  clothes: `<path fill="#5c78c4" d="M34 -122H66Q74 -104 77 -44 50 -36 23 -44 26 -104 34 -122Z"/><path stroke="#fff" stroke-width="1.600" stroke-dasharray="4 3" opacity=".7" d="M50 -112V-42"/><path fill="#9aeed8" d="M33 -110L33 -136 28 -158Q31 -168 44 -169H56Q69 -168 72 -158L67 -136 67 -110Z"/><path stroke="#7fdcc4" stroke-width="5" d="M33 -112H67"/><path fill="none" stroke="#7fdcc4" stroke-width="4" d="M41 -169Q50 -158 59 -169"/>${at(50, -138, `<path fill="#fff" d="${HEART_PATH}"/>`, 1.3)}`,
};

/** Two friends dancing hand in hand. 250 wide, 250 tall. */
const twoFriends = `<ellipse class="shadow" cx="125" cy="2" rx="100" ry="7" fill="${DARK}" opacity=".3"/><g class="jump">
  ${at(20, 0, `<g class="lean-1">${standing(girlLook)}</g>`)}
  ${at(130, 0, `<g class="lean-2">${standing(friendLook)}</g>`)}</g>`;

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

/* Who is in the picture: the drawing and the frame around it */
const PEOPLE = {
  film: { html: filmGirl, box: '-60 -200 230 210' },
  recital: { html: recital, box: '-6 -246 362 254' },
  yoga: { html: yogaGirl, box: '-10 -204 180 214' },
  date: { html: starryDate, box: '-10 -204 300 214' },
  study: { html: studyGirl, box: '-4 -210 350 216' },
  cafe: { html: cafeGirl, box: '-4 -190 268 196' },
  mirror: { html: mirrorGirl, box: '-4 -196 268 202' },
  bike: { html: bikeGirl, box: '-8 -230 206 240' },
  piano: { html: pianoLesson, box: '-6 -196 310 204' },
  friends: { html: twoFriends, box: '-10 -260 270 274' },
};

/** People live in their own small picture, so that their movement stays cheap.
    x and y are the ground point in a scene of the given height, 1200 wide. */
const actorHtml = (name, x, y, scale, height) => {
  const { html, box } = PEOPLE[name];
  const [, top, width, tall] = box.split(' ').map(Number);
  const below = (tall + top) * scale;
  return `<div class="actor ${name}" style="left:${(x / 12).toFixed(2)}%;bottom:${(((height - y - below) / height) * 100).toFixed(2)}%;width:${((width * scale) / 12).toFixed(2)}%"><svg viewBox="${box}">${html}</svg></div>`;
};
