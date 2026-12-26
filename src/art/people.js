/* The girl of Bling City, her friend and her boyfriend. Drawn once in parts, then posed.
   Faces are centred on (0, 0); poses stand on y = 0 at their left edge. */
const SKIN = '#f9cfb1';
const DARK = '#3a2350';
const FRIEND_SKIN = '#e8b48c';
const KNIT = '#fff0d9';
const KNIT_SHADE = '#ecd3b0';

const HEART_PATH = 'M0 6Q-9 -1 -5 -5 -2 -7 0 -3 2 -7 5 -5 9 -1 0 6Z';
const calmFace = `<path fill="none" stroke="${DARK}" stroke-width="2.2" stroke-linecap="round" d="M-15 2Q-10 7 -5 2M5 2Q10 7 15 2M-5 15Q0 20 5 15"/>`;
const happyFace = `<path fill="none" stroke="${DARK}" stroke-width="2.4" stroke-linecap="round" d="M-15 2Q-10 -5 -5 2M5 2Q10 -5 15 2"/><path fill="#fff" stroke="${DARK}" stroke-width="1.6" d="M-8 10H8Q6 20 0 20 -6 20 -8 10Z"/>`;
const blush =
  '<circle cx="-15" cy="11" r="4.500" fill="#ff8f9f" opacity=".6"/><circle cx="15" cy="11" r="4.500" fill="#ff8f9f" opacity=".6"/>';

const girlHair =
  '<path class="hair" d="M-30 -6Q-34 -42 0 -42 36 -42 32 -4 32 16 44 32 52 52 38 70L-36 70Q-52 54 -42 34 -30 18 -30 -6Z"/>';
/* see-through fringe: soft locks, with thin slits of skin between them */
const fringe =
  'M-20 -19Q-21 -6 -18 -2 -14 -7 -11 -5 -7 -8 -3 -4 1 -8 5 -5 9 -8 12 -4 15 -7 18 -2 21 -6 20 -19Z';
const slits = `<path fill="none" stroke="${SKIN}" stroke-width="1.500" stroke-linecap="round" d="M-11 -6Q-12 -11 -10 -15M-3 -5Q-4 -10 -2 -14M5 -6Q6 -11 4 -15M12 -5Q13 -10 11 -14"/>`;
const girlHead = (face, headphones = true) => `<ellipse rx="23" ry="26" fill="${SKIN}"/>
  <path class="hair" d="M-25 8Q-32 -31 0 -32 32 -31 25 8 24 -10 17 -18H-17Q-24 -10 -25 8Z${fringe}"/>${slits}
  <path class="hair" d="M-24 -12Q-32 10 -25 34 -17 24 -20 2ZM24 -12Q32 10 25 34 17 24 20 2Z"/>${face}${blush}
  ${
    headphones
      ? '<path fill="none" stroke="#fff6ee" stroke-width="6" d="M-26 -2Q-30 -40 0 -40 30 -40 26 -2"/><rect x="-33" y="-12" width="12" height="24" rx="6" fill="#8feae2"/><rect x="21" y="-12" width="12" height="24" rx="6" fill="#8feae2"/>'
      : '<path fill="#ff9fc6" d="M20 -24L34 -34V-16ZM20 -24L8 -35 7 -18ZM18 -22L12 -6 20 -10ZM22 -22L30 -5 21 -10Z"/><circle cx="20" cy="-24" r="3.500" fill="#f571a8"/>'
  }`;

/* a short bob with a full fringe, and a beret */
const friendHead = `<path fill="#4a2a2a" d="M-30 24Q-38 -34 0 -35 38 -34 30 24 24 32 14 26L-14 26Q-24 32 -30 24Z"/>
  <ellipse rx="22" ry="25" fill="${FRIEND_SKIN}"/><path fill="#4a2a2a" d="M-25 10Q-30 -30 0 -31 30 -30 25 10L20 -6Q0 -11 -20 -6Z"/>
  <path fill="none" stroke="#6d4240" stroke-width="1.600" stroke-linecap="round" d="M-11 -20L-12 -10M-2 -21V-11M8 -20L9 -10"/>${happyFace}${blush}
  <path fill="#e8566f" d="M-31 -20Q-36 -46 0 -47 38 -46 29 -22 0 -32 -31 -20Z"/><path stroke="#e8566f" stroke-width="4" stroke-linecap="round" d="M2 -46L5 -53"/>`;

/* short black hair brushed up to one side, rectangular glasses, a big smile */
const boyHead = `<circle cx="-24" cy="3" r="5.500" fill="#e9b48c"/><circle cx="24" cy="3" r="5.500" fill="#e9b48c"/><path fill="#f5c49f" d="M-23 -12Q-24 10 -15 21 -7 29 0 29 7 29 15 21 24 10 23 -12 18 -30 0 -30 -18 -30 -23 -12Z"/>
  <path fill="#1d1a24" d="M-25 0Q-30 -18 -26 -29 -20 -45 0 -47 25 -47 29 -27 30 -12 25 0L22 -13Q20 -19 13 -20 0 -19 -9 -25 -18 -22 -21 -13Z"/>
  <path fill="none" stroke="#4a4558" stroke-width="1.800" stroke-linecap="round" d="M-18 -31Q-10 -41 4 -41M-8 -30Q2 -38 15 -36M6 -27Q15 -31 22 -27"/>
  <path fill="none" stroke="#1d1a24" stroke-width="3" stroke-linecap="round" d="M-18 -9Q-12 -12 -6 -9M6 -9Q12 -12 18 -9"/>
  <path fill="none" stroke="${DARK}" stroke-width="2.200" stroke-linecap="round" d="M-15 3Q-11 -1 -7 3M7 3Q11 -1 15 3"/>
  <g fill="#fff" fill-opacity=".22" stroke="#15121c" stroke-width="2.800"><rect x="-21" y="-5" width="18" height="12" rx="2.500"/><rect x="3" y="-5" width="18" height="12" rx="2.500"/></g><path stroke="#15121c" stroke-width="2.800" d="M-3 -1H3M-21 -2H-25M21 -2H25"/>
  <path fill="none" stroke="#dc9f78" stroke-width="1.800" stroke-linecap="round" d="M-3 9Q0 11 3 9"/>
  <path fill="#fff" stroke="#b5574f" stroke-width="1.800" stroke-linejoin="round" d="M-10 14Q0 17 10 14 7 23 0 23 -7 23 -10 14Z"/>`;

/* two round halves of a white blouse collar, and a small ribbon under it; the neck is at (0, 0) */
const collar =
  '<path fill="#fff" stroke="#e6d6e8" stroke-width="1" d="M0 2Q-6 -8 -16 -6 -20 6 -9 9 -2 9 0 2ZM0 2Q6 -8 16 -6 20 6 9 9 2 9 0 2Z"/>';
const ribbon = (color) =>
  `<path fill="${color}" d="M0 5L-10 0V11ZM0 5L10 0V11ZM-1 5L-7 20 -2 18 0 7 2 18 7 20 1 5Z"/>`;

const steam = (x, y) => `<path class="steam" d="M${x} ${y}q-4 -6 0 -12M${x + 8} ${y}q-4 -6 0 -12"/>`;

/** Sitting cross-legged with headphones and a warm cup. 160 wide, 200 tall. */
const chillGirl = `<g class="breathe">${at(80, -144, girlHair)}
  <path fill="#f6c6a6" d="M71 -128H89V-104H71Z"/></g>
  <path fill="#8fb4ec" d="M16 -10Q8 -36 46 -44H114Q152 -36 144 -10 112 4 80 -8 48 4 16 -10Z"/>
  <path fill="none" stroke="#6a90cf" stroke-width="3" stroke-linecap="round" d="M38 -26Q72 -18 104 -6M122 -26Q104 -18 92 -13"/>
  <path fill="#fff" d="M22 -12Q38 -16 52 -6 50 2 26 0 18 -2 22 -12ZM138 -12Q122 -16 108 -6 110 2 134 0 142 -2 138 -12Z"/>
  <g class="breathe"><path fill="${KNIT}" d="M48 -38L46 -88Q48 -110 70 -112 80 -104 90 -112 112 -110 114 -88L112 -38Q80 -28 48 -38Z"/>
  <path fill="none" stroke="${KNIT_SHADE}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" d="M54 -94Q38 -58 68 -60M106 -94Q122 -58 92 -60"/>
  ${at(80, -108, collar + ribbon('#e8566f'))}<path stroke="${KNIT_SHADE}" stroke-width="2" d="M80 -58V-36"/><path fill="#ff9fc6" d="M70 -78H90V-60Q90 -54 84 -54H76Q70 -54 70 -60Z"/>${at(80, -68, `<path fill="#fff" d="${HEART_PATH}"/>`, 0.8)}
  <circle cx="69" cy="-62" r="6.500" fill="#f6c6a6"/><circle cx="91" cy="-62" r="6.500" fill="#f6c6a6"/>${steam(76, -84)}
  ${at(80, -144, girlHead(calmFace))}</g>`;

/** At her desk with a laptop, a plant and a cup of tea. 260 wide, 200 tall. */
const workingGirl = `<g class="breathe">${at(130, -132, girlHair)}<path fill="#f6c6a6" d="M121 -114H139V-92H121Z"/>
  <path fill="#a9d3f5" d="M88 -44L90 -78Q94 -100 120 -100 130 -94 140 -100 166 -100 170 -78L172 -44Z"/>
  <path fill="none" stroke="#8bbde8" stroke-width="17" stroke-linecap="round" d="M96 -84Q74 -62 90 -52M164 -84Q186 -62 170 -52"/>${at(130, -98, collar)}${at(130, -132, girlHead(calmFace))}</g>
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
  <g class="sway">${at(178, -138, girlHair)}<path fill="#f6c6a6" d="M169 -120H187V-98H169Z"/></g>
  <g class="beat"><path fill="none" stroke="#6f86b8" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" d="M242 -48H226V-14M264 -48H280V-14"/><path fill="#fff" d="M210 -8H236V2H210ZM270 -8H296V2H270Z"/>
  <path fill="#23202b" d="M222 -44L220 -92Q222 -114 244 -116 252 -110 260 -116 282 -114 284 -92L282 -44Z"/><path fill="#7dbb86" d="M221 -96Q223 -113 243 -116H261Q281 -113 283 -96L262 -108H242Z"/><path fill="#f5c49f" d="M243 -120H261L252 -98Z"/><path fill="#93cf9b" stroke="#5f9c69" stroke-width="1" d="M242 -119L252 -98 240 -88 232 -112ZM262 -119L252 -98 264 -88 272 -112Z"/><path stroke="#4a4558" stroke-width="1.600" d="M252 -96V-46"/>
  <path fill="none" stroke="#34303f" stroke-width="17" stroke-linecap="round" d="M278 -98Q292 -74 276 -56"/><circle cx="274" cy="-53" r="7" fill="#f5c49f"/>
  <g class="tap"><path fill="none" stroke="#34303f" stroke-width="16" stroke-linecap="round" d="M226 -98Q214 -84 212 -98"/><circle cx="211" cy="-110" r="7.500" fill="#f5c49f"/></g>
  <g transform="rotate(-7 252 -146)">${at(252, -146, boyHead)}</g></g>
  <path fill="#ff9fc6" d="M136 -44H296V-34H136Z"/><path fill="#8d4f9e" d="M146 -34H154V0H146ZM278 -34H286V0H278Z"/>
  <g class="sway"><path fill="${KNIT}" d="M156 -42L158 -86Q160 -104 178 -104 196 -104 200 -86L202 -42Z"/>
  <path fill="none" stroke="${SKIN}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" d="M176 -48H142L138 -12"/><path stroke="#fff" stroke-width="16" d="M140 -26L138 -8"/><path fill="#c9a7ff" d="M156 -60H201L204 -38H140Q138 -56 156 -60Z"/><path stroke="#a983ea" stroke-width="2" d="M152 -57L150 -39M164 -59L163 -39M176 -59V-39M188 -59L190 -39"/><path fill="${DARK}" d="M122 -8H148V2H118Q116 -6 122 -8Z"/>
  <path fill="none" stroke="${KNIT_SHADE}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" d="M176 -92L158 -72 122 -88"/><g class="type-1"><circle cx="113" cy="-92" r="7" fill="${SKIN}"/></g>
  ${at(178, -104, collar + ribbon(DARK))}<g transform="rotate(-6 178 -138)">${at(178, -138, girlHead(calmFace, false))}</g></g>`;

const standing = ({
  hair = '',
  head,
  top,
  bottom,
  pleat,
  detail,
  skin,
  shoes,
  wave,
}) => `${at(50, -166, hair)}
  <g class="kick-1"><path fill="none" stroke="${skin}" stroke-width="13" stroke-linecap="round" d="M40 -66L34 -10"/><path stroke="#fff" stroke-width="14" d="M36.500 -30L34 -8"/><path fill="${shoes}" d="M20 -10H42V2H16Q14 -6 20 -10Z"/></g>
  <g class="kick-2"><path fill="none" stroke="${skin}" stroke-width="13" stroke-linecap="round" d="M60 -66L66 -10"/><path stroke="#fff" stroke-width="14" d="M63.500 -30L66 -8"/><path fill="${shoes}" d="M58 -10H80Q86 -6 84 2H58Z"/></g>
  <path fill="${skin}" d="M42 -148H58V-124H42Z"/>${wave}<path fill="${bottom}" d="M28 -88H72L84 -48Q50 -38 16 -48Z"/><path stroke="${pleat}" stroke-width="2" d="M36 -84L28 -47M45 -84L42 -45M55 -84L58 -45M64 -84L72 -47"/><path fill="${top}" d="M26 -84L24 -114Q28 -132 46 -132H54Q72 -132 76 -114L74 -84Z"/>${detail}${at(50, -166, head)}`;

const arm = (color, skin, path, hand) =>
  `<path fill="none" stroke="${color}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" d="${path}"/><circle cx="${hand[0]}" cy="${hand[1]}" r="7.500" fill="${skin}"/>`;

const buttons =
  '<g fill="#d99a6c"><circle cx="50" cy="-107" r="2"/><circle cx="50" cy="-98" r="2"/><circle cx="50" cy="-89" r="2"/></g>';
const girlDetail = `<path stroke="${KNIT_SHADE}" stroke-width="2" d="M50 -128V-84"/>${buttons}${at(50, -131, collar)}`;
/* knitted vest with a white line, over a white shirt */
const friendDetail = `<path fill="none" stroke="#fff" stroke-width="3" d="M26 -90H74"/>${at(50, -131, collar + ribbon('#e8566f'))}`;

/** Two friends jumping hand in hand. 250 wide, 250 tall. */
const twoFriends = `<ellipse class="shadow" cx="125" cy="2" rx="100" ry="7" fill="${DARK}" opacity=".3"/><g class="jump">
  ${at(20, 0, `<g class="lean-1">${standing({ hair: girlHair, head: girlHead(happyFace, false), top: KNIT, bottom: '#ff9fc6', pleat: '#ef78a9', detail: girlDetail, skin: SKIN, shoes: '#5b3140', wave: `<g class="wave-1">${arm(KNIT_SHADE, SKIN, 'M32 -120Q10 -132 2 -160', [0, -172])}</g>${arm(KNIT_SHADE, SKIN, 'M68 -120Q86 -128 100 -150', [105, -158])}` })}</g>`)}
  ${at(130, 0, `<g class="lean-2">${standing({ head: friendHead, top: '#5f86d8', bottom: '#fff0d9', pleat: '#dcbf98', detail: friendDetail, skin: FRIEND_SKIN, shoes: '#2f2740', wave: `<g class="wave-2">${arm('#fff', FRIEND_SKIN, 'M68 -120Q90 -132 98 -160', [100, -172])}</g>${arm('#fff', FRIEND_SKIN, 'M32 -120Q14 -128 0 -150', [-5, -158])}` })}</g>`)}</g>`;

/* Who is in the picture: drawing, size of its frame and how tall it is */
const PEOPLE = {
  chill: { html: chillGirl + at(-52, 0, cat), box: '-60 -200 230 210', width: 230 },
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
