/* The girl of Bling City, her friend and her boyfriend. Drawn once in parts, then posed.
   Faces are centred on (0, 0); poses stand on y = 0 at their left edge. */
const SKIN = '#f9cfb1';
const DARK = '#3a2350';
const FRIEND_SKIN = '#e8b48c';
const KNIT = '#efe2d0';
const KNIT_SHADE = '#d8c4aa';
const CAMEL = '#d3a878';
const CAMEL_SHADE = '#b98b5c';
const INK = '#2b2636';
const LIPS = '#d4526a';
/* small heads on long bodies: grown women */
const HEAD = 0.82;

const HEART_PATH = 'M0 6Q-9 -1 -5 -5 -2 -7 0 -3 2 -7 5 -5 9 -1 0 6Z';
const brows =
  '<path fill="none" stroke="#6b4450" stroke-width="1.800" stroke-linecap="round" d="M-17 -5Q-11 -9 -5 -6M5 -6Q11 -9 17 -5"/>';
const calmFace = `${brows}<path fill="none" stroke="${DARK}" stroke-width="2.200" stroke-linecap="round" d="M-18 1Q-11 7 -5 3M5 3Q11 7 18 1"/><path fill="${LIPS}" d="M-6 15Q-2 12.500 0 14 2 12.500 6 15 0 20 -6 15Z"/>`;
/* eyes open, looking at the film on her right */
const watchFace = `${brows}<path fill="#fff" d="M-17 3Q-11 -4 -5 3 -11 8 -17 3ZM5 3Q11 -4 17 3 11 8 5 3Z"/><circle cx="-9" cy="2.500" r="3.200" fill="${DARK}"/><circle cx="13" cy="2.500" r="3.200" fill="${DARK}"/><path fill="none" stroke="${DARK}" stroke-width="2.200" stroke-linecap="round" d="M-19 2Q-11 -5 -5 2M5 2Q11 -5 19 2"/><path fill="${LIPS}" d="M-7 13Q0 16 7 13 4 20 0 20 -4 20 -7 13Z"/>`;
const happyFace = `${brows}<path fill="none" stroke="${DARK}" stroke-width="2.200" stroke-linecap="round" d="M-18 4Q-11 -3 -5 3M5 3Q11 -3 18 4"/><path fill="#fff" stroke="${LIPS}" stroke-width="2.200" stroke-linejoin="round" d="M-8 12Q0 15 8 12 6 20 0 20 -6 20 -8 12Z"/>`;
const blush =
  '<ellipse cx="-15" cy="10" rx="4.500" ry="3" fill="#ff8f9f" opacity=".35"/><ellipse cx="15" cy="10" rx="4.500" ry="3" fill="#ff8f9f" opacity=".35"/>';
const earrings =
  '<circle cx="-22" cy="13" r="2.600" fill="#ffd166"/><circle cx="22" cy="13" r="2.600" fill="#ffd166"/>';
const oval = (skin) =>
  `<path fill="${skin}" d="M-22 -8Q-23 8 -13 19 -6 26 0 26 6 26 13 19 23 8 22 -8 18 -28 0 -28 -18 -28 -22 -8Z"/>`;

/* long loose waves, parted in the middle */
const girlHair =
  '<path class="hair" d="M-28 -8Q-32 -38 0 -39 32 -38 28 -8 29 10 37 24 45 40 36 54 46 68 33 82 22 88 14 78L-14 78Q-22 88 -33 82 -46 68 -36 54 -45 40 -37 24 -29 10 -28 -8Z"/>';
const girlHead = (face, headphones = true) => `${oval(SKIN)}${face}${blush}
  <path class="hair" d="M2 -28Q-6 -15 -20 -9 -25 4 -26 22 -34 4 -29 -16 -22 -38 2 -38 24 -38 29 -16 34 4 26 22 25 4 20 -9 8 -15 2 -28Z"/>
  <path fill="none" stroke="#7a4c58" stroke-width="1.500" stroke-linecap="round" d="M-3 -32Q-20 -27 -25 -8M7 -32Q21 -27 25 -8"/>
  ${
    headphones
      ? '<path fill="none" stroke="#fff6ee" stroke-width="4.500" d="M-28 -4Q-31 -41 0 -41 31 -41 28 -4"/><rect x="-34" y="-10" width="11" height="22" rx="5.500" fill="#e6c9a8"/><rect x="23" y="-10" width="11" height="22" rx="5.500" fill="#e6c9a8"/>'
      : earrings
  }`;

/* a sleek black bob with a side parting */
const friendHair =
  '<path fill="#231d28" d="M-28 -6Q-32 -37 0 -38 32 -37 28 -6L32 30Q24 37 12 33L-12 33Q-24 37 -32 30Z"/>';
const friendHead = `${oval(FRIEND_SKIN)}${happyFace}${blush}
  <path fill="#231d28" d="M-9 -29Q-14 -15 -21 -8L-25 16Q-32 -4 -28 -20 -20 -38 2 -37 25 -36 29 -14 31 2 25 16L21 -6Q2 -11 -9 -29Z"/>
  <path fill="none" stroke="#574c62" stroke-width="1.500" stroke-linecap="round" d="M-3 -31Q14 -28 24 -12M4 -33Q20 -30 26 -18"/>${earrings}`;

/* short black hair brushed up to one side, rectangular glasses, a big smile */
const boyHead = `<circle cx="-24" cy="3" r="5.500" fill="#e9b48c"/><circle cx="24" cy="3" r="5.500" fill="#e9b48c"/><path fill="#f5c49f" d="M-23 -12Q-24 10 -15 21 -7 29 0 29 7 29 15 21 24 10 23 -12 18 -30 0 -30 -18 -30 -23 -12Z"/>
  <path fill="#1d1a24" d="M-25 0Q-30 -18 -26 -29 -20 -45 0 -47 25 -47 29 -27 30 -12 25 0L22 -13Q20 -19 13 -20 0 -19 -9 -25 -18 -22 -21 -13Z"/>
  <path fill="none" stroke="#4a4558" stroke-width="1.800" stroke-linecap="round" d="M-18 -31Q-10 -41 4 -41M-8 -30Q2 -38 15 -36M6 -27Q15 -31 22 -27"/>
  <path fill="none" stroke="#1d1a24" stroke-width="3" stroke-linecap="round" d="M-18 -9Q-12 -12 -6 -9M6 -9Q12 -12 18 -9"/>
  <path fill="none" stroke="${DARK}" stroke-width="2.200" stroke-linecap="round" d="M-15 3Q-11 -1 -7 3M7 3Q11 -1 15 3"/>
  <g fill="#fff" fill-opacity=".22" stroke="#15121c" stroke-width="2.800"><rect x="-21" y="-5" width="18" height="12" rx="2.500"/><rect x="3" y="-5" width="18" height="12" rx="2.500"/></g><path stroke="#15121c" stroke-width="2.800" d="M-3 -1H3M-21 -2H-25M21 -2H25"/>
  <path fill="none" stroke="#dc9f78" stroke-width="1.800" stroke-linecap="round" d="M-3 9Q0 11 3 9"/>
  <path fill="#fff" stroke="#b5574f" stroke-width="1.800" stroke-linejoin="round" d="M-10 14Q0 17 10 14 7 23 0 23 -7 23 -10 14Z"/>`;

/* bare neckline with a fine gold chain; the neck is at (0, 0) */
const neckline = (skin) =>
  `<path fill="${skin}" d="M-9 -3H9Q8 7 0 15 -8 7 -9 -3Z"/><path fill="none" stroke="#ffd166" stroke-width="1.400" d="M-8 0Q0 14 8 0"/><circle cy="8" r="1.800" fill="#ffd166"/>`;

const steam = (x, y) => `<path class="steam" d="M${x} ${y}q-4 -6 0 -12M${x + 8} ${y}q-4 -6 0 -12"/>`;

/** Sitting cross-legged with a warm cup. 160 wide, 200 tall. */
const sitting = (head) => `<g class="breathe">${at(80, -144, girlHair, HEAD)}
  <path fill="#f6c6a6" d="M71 -128H89V-104H71Z"/></g>
  <path fill="#8a86a8" d="M16 -10Q8 -36 46 -44H114Q152 -36 144 -10 112 4 80 -8 48 4 16 -10Z"/>
  <path fill="none" stroke="#6d6890" stroke-width="3" stroke-linecap="round" d="M38 -26Q72 -18 104 -6M122 -26Q104 -18 92 -13"/>
  <path fill="#fff" d="M22 -12Q38 -16 52 -6 50 2 26 0 18 -2 22 -12ZM138 -12Q122 -16 108 -6 110 2 134 0 142 -2 138 -12Z"/>
  <g class="breathe"><path fill="${KNIT}" d="M48 -38L46 -88Q48 -110 70 -112 80 -104 90 -112 112 -110 114 -88L112 -38Q80 -28 48 -38Z"/>
  <path fill="none" stroke="${KNIT_SHADE}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" d="M54 -94Q38 -58 68 -60M106 -94Q122 -58 92 -60"/>
  <path fill="${KNIT_SHADE}" d="M69 -119Q80 -115 91 -119L93 -105Q80 -100 67 -105Z"/><path stroke="${KNIT_SHADE}" stroke-width="2" d="M80 -58V-36"/><path fill="#fff" d="M70 -78H90V-60Q90 -54 84 -54H76Q70 -54 70 -60Z"/>${at(80, -68, `<path fill="${LIPS}" d="${HEART_PATH}"/>`, 0.6)}
  <circle cx="69" cy="-62" r="6.500" fill="#f6c6a6"/><circle cx="91" cy="-62" r="6.500" fill="#f6c6a6"/>${steam(76, -84)}
  ${at(80, -144, head, HEAD)}</g>`;
const chillGirl = sitting(girlHead(calmFace));
const movieGirl = sitting(`<g transform="rotate(5)">${girlHead(watchFace, false)}</g>`);

/** At her desk with a laptop, a plant and a cup of tea. 260 wide, 200 tall. */
const workingGirl = `<g class="breathe">${at(130, -132, girlHair, HEAD)}<path fill="#f6c6a6" d="M121 -114H139V-92H121Z"/>
  <path fill="${CAMEL}" d="M88 -44L90 -78Q94 -100 120 -100 130 -94 140 -100 166 -100 170 -78L172 -44Z"/>
  <path fill="none" stroke="${CAMEL_SHADE}" stroke-width="17" stroke-linecap="round" d="M96 -84Q74 -62 90 -52M164 -84Q186 -62 170 -52"/><path fill="#fff" d="M114 -101L130 -70 146 -101Z"/>${at(130, -101, neckline(SKIN))}<path fill="${CAMEL_SHADE}" d="M117 -102L128 -74 108 -88ZM143 -102L132 -74 152 -88Z"/>${at(130, -132, girlHead(calmFace), HEAD)}</g>
  <rect x="92" y="-92" width="76" height="46" rx="6" fill="#fff6ee"/><rect x="92" y="-92" width="76" height="46" rx="6" fill="none" stroke="#e3d3ff" stroke-width="2"/>${at(130, -69, `<path fill="#ff8fbd" d="${HEART_PATH}"/>`, 1.3)}
  <circle class="type-1" cx="88" cy="-50" r="7" fill="${SKIN}"/><circle class="type-2" cx="172" cy="-50" r="7" fill="${SKIN}"/>
  <rect x="0" y="-46" width="260" height="10" rx="4" fill="#ffc98f"/><path fill="#8d4f9e" d="M10 -36H250V0H234V-20H26V0H10Z"/>
  <path fill="#ff9a76" d="M22 -46V-62H46V-46Z"/><path fill="none" stroke="#57c9a0" stroke-width="7" stroke-linecap="round" d="M34 -64Q30 -84 18 -88M34 -64V-94M34 -64Q38 -84 50 -88"/>
  <path fill="#8feae2" d="M196 -62H216V-46H196Z"/><path fill="none" stroke="#8feae2" stroke-width="4" d="M216 -59q8 0 6 6 -2 3 -6 3"/>${steam(202, -66)}
  <path fill="none" stroke="#ffdf9e" stroke-width="4" d="M246 -46V-88L228 -100"/><path fill="#ffdf9e" d="M214 -92L232 -112 240 -100Z"/><path fill="#fff1b8" opacity=".35" d="M214 -92L240 -100 232 -46H180Z"/>`;

/** She plays, he counts the beat beside her. 300 wide, 200 tall. */
const pianoLesson = `<path fill="#4b2478" d="M0 0V-122Q0 -130 8 -130H52V-82H112V-68H60V0Z"/><path fill="#ffd166" d="M0 -118H52V-113H0ZM60 -68H112V-64H60Z"/><path fill="#fff" d="M56 -88H112V-82H56Z"/>
  <path stroke="${DARK}" stroke-width="4" stroke-dasharray="4 5" d="M60 -90H108"/><path fill="#6b3aa0" d="M100 -64H108V0H100Z"/>
  <path fill="#fff6ee" d="M54 -134L84 -138 88 -98 58 -96Z"/><path stroke="#a78bd0" stroke-width="2" d="M60 -126L82 -129M61 -118L83 -121M62 -110L84 -113"/>
  <path fill="#ffd9a0" d="M12 -130V-146H20V-130Z"/><path class="flame" fill="#ffef9f" d="M16 -164Q24 -152 16 -147 8 -152 16 -164Z"/>
  <g class="sway">${at(178, -138, girlHair, HEAD)}<path fill="#f6c6a6" d="M169 -120H187V-98H169Z"/></g>
  <g class="beat"><path fill="none" stroke="#6f86b8" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" d="M242 -48H226V-14M264 -48H280V-14"/><path fill="#fff" d="M210 -8H236V2H210ZM270 -8H296V2H270Z"/>
  <path fill="#23202b" d="M222 -44L220 -92Q222 -114 244 -116 252 -110 260 -116 282 -114 284 -92L282 -44Z"/><path fill="#7dbb86" d="M221 -96Q223 -113 243 -116H261Q281 -113 283 -96L262 -108H242Z"/><path fill="#f5c49f" d="M243 -120H261L252 -98Z"/><path fill="#93cf9b" stroke="#5f9c69" stroke-width="1" d="M242 -119L252 -98 240 -88 232 -112ZM262 -119L252 -98 264 -88 272 -112Z"/><path stroke="#4a4558" stroke-width="1.600" d="M252 -96V-46"/>
  <path fill="none" stroke="#34303f" stroke-width="17" stroke-linecap="round" d="M278 -98Q292 -74 276 -56"/><circle cx="274" cy="-53" r="7" fill="#f5c49f"/>
  <g class="tap"><path fill="none" stroke="#34303f" stroke-width="16" stroke-linecap="round" d="M226 -98Q214 -84 212 -98"/><circle cx="211" cy="-110" r="7.500" fill="#f5c49f"/></g>
  <g transform="rotate(-7 252 -146)">${at(252, -146, boyHead, 0.88)}</g></g>
  <path fill="#ff9fc6" d="M136 -44H296V-34H136Z"/><path fill="#8d4f9e" d="M146 -34H154V0H146ZM278 -34H286V0H278Z"/>
  <g class="sway"><path fill="#fff6ee" d="M162 -56L157 -86Q160 -104 178 -104 196 -104 200 -86L198 -56Z"/>
  <path stroke="${SKIN}" stroke-width="9" d="M139 -22L136 -4"/><path fill="${INK}" d="M160 -60H200L205 -36H154L149 -14H128L133 -48Q136 -58 160 -60Z"/><path fill="${LIPS}" d="M131 -9H142V2H139L137 -3 120 2Q118 -3 131 -9Z"/><path fill="none" stroke="#f0dfd6" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M176 -92L158 -72 122 -88"/><g class="type-1"><circle cx="113" cy="-92" r="7" fill="${SKIN}"/></g>
  ${at(178, -103, neckline(SKIN))}<g transform="rotate(-6 178 -138)">${at(178, -138, girlHead(calmFace, false), HEAD)}</g></g>`;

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
const heel = (color) => `<path fill="${color}" d="M30 -9H40V2H37L35 -3 18 2Q16 -3 30 -9Z"/>`;

/* a camel blazer over a white top, wide dark trousers */
const blazerSide = `<path fill="${CAMEL}" d="M43 -169Q31 -168 27 -158L33 -136 28 -98H45L48 -138Z"/><path fill="${CAMEL_SHADE}" d="M42 -169L48 -138 36 -152Z"/>`;
const girlLook = {
  hair: girlHair,
  head: girlHead(happyFace, false),
  skin: SKIN,
  leg: `${heel('#fff')}<path fill="${INK}" d="M34 -116H53L45 -5H17Z"/>`,
  arms: `<g class="wave-1">${armUp(CAMEL_SHADE, SKIN)}</g>${armOut(CAMEL_SHADE, SKIN)}`,
  clothes: `${torso('#fff')}<path fill="${INK}" d="M36 -122H64L68 -100H32Z"/><path fill="#ffd166" d="M46 -121H54V-116H46Z"/>${at(50, -167, neckline(SKIN))}${blazerSide}${mirror(blazerSide)}`,
};

/* a fitted black knit and a long satin skirt */
const friendLook = {
  hair: friendHair,
  head: friendHead,
  skin: FRIEND_SKIN,
  leg: `<path stroke="${FRIEND_SKIN}" stroke-width="9" d="M41 -60L35 -5"/>${heel(INK)}`,
  arms: `<g class="wave-2">${mirror(armUp(INK, FRIEND_SKIN))}</g>${mirror(armOut(INK, FRIEND_SKIN))}`,
  clothes: `${torso(INK)}${at(50, -167, neckline(FRIEND_SKIN))}<path fill="#f0cfc4" d="M36 -122H64Q72 -104 75 -36 50 -28 25 -36 28 -104 36 -122Z"/><path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55" d="M41 -106Q36 -78 36 -46M57 -100Q62 -76 61 -54"/>`,
};

/** Two friends dancing hand in hand. 250 wide, 250 tall. */
const twoFriends = `<ellipse class="shadow" cx="125" cy="2" rx="100" ry="7" fill="${DARK}" opacity=".3"/><g class="jump">
  ${at(20, 0, `<g class="lean-1">${standing(girlLook)}</g>`)}
  ${at(130, 0, `<g class="lean-2">${standing(friendLook)}</g>`)}</g>`;

/* Who is in the picture: drawing, size of its frame and how tall it is */
const PEOPLE = {
  chill: { html: chillGirl + at(-52, 0, cat), box: '-60 -200 230 210', width: 230 },
  movie: { html: movieGirl + at(-52, 0, cat), box: '-60 -200 230 210', width: 230 },
  working: { html: workingGirl, box: '-4 -190 268 196', width: 268 },
  piano: { html: pianoLesson, box: '-6 -196 310 204', width: 310 },
  friends: { html: twoFriends, box: '-10 -260 270 274', width: 270 },
};

/** People live in their own small picture, so that their movement stays cheap.
    x and y are the ground point in a scene of the given height, 1200 wide. */
const actorHtml = (name, x, y, scale, height) => {
  const { html, box, width } = PEOPLE[name];
  const [, top, , tall] = box.split(' ').map(Number);
  const below = (tall + top) * scale;
  return `<div class="actor ${name}" style="left:${(x / 12).toFixed(2)}%;bottom:${(((height - y - below) / height) * 100).toFixed(2)}%;width:${((width * scale) / 12).toFixed(2)}%"><svg viewBox="${box}">${html}</svg></div>`;
};
