/* The girl of Bling City, her friend and her boyfriend. Drawn once in parts, then posed.
   Faces are centred on (0, 0); poses stand on y = 0 at their left edge. */
const SKIN = '#f9cfb1';
const DARK = '#3a2350';

const HEART_PATH = 'M0 6Q-9 -1 -5 -5 -2 -7 0 -3 2 -7 5 -5 9 -1 0 6Z';
const calmFace = `<path fill="none" stroke="${DARK}" stroke-width="2.2" stroke-linecap="round" d="M-15 2Q-10 7 -5 2M5 2Q10 7 15 2M-5 15Q0 20 5 15"/>`;
const happyFace = `<path fill="none" stroke="${DARK}" stroke-width="2.4" stroke-linecap="round" d="M-15 2Q-10 -5 -5 2M5 2Q10 -5 15 2"/><path fill="#fff" stroke="${DARK}" stroke-width="1.6" d="M-8 10H8Q6 20 0 20 -6 20 -8 10Z"/>`;
const blush =
  '<circle cx="-15" cy="11" r="4.500" fill="#ff8f9f" opacity=".6"/><circle cx="15" cy="11" r="4.500" fill="#ff8f9f" opacity=".6"/>';

const girlHair =
  '<path class="hair" d="M-30 -6Q-34 -42 0 -42 36 -42 32 -4 32 16 44 32 52 52 38 70L-36 70Q-52 54 -42 34 -30 18 -30 -6Z"/>';
const girlHead = (face, headphones = true) => `<ellipse rx="23" ry="26" fill="${SKIN}"/>
  <path class="hair" d="M-25 6Q-30 -30 2 -30 30 -30 25 6 22 -12 6 -18 -10 -10 -22 -6Z"/>${face}${blush}
  ${
    headphones
      ? '<path fill="none" stroke="#fff6ee" stroke-width="6" d="M-26 -2Q-30 -40 0 -40 30 -40 26 -2"/><rect x="-33" y="-12" width="12" height="24" rx="6" fill="#8feae2"/><rect x="21" y="-12" width="12" height="24" rx="6" fill="#8feae2"/>'
      : '<path fill="#ffdf9e" d="M14 -30L26 -38V-24ZM14 -30L4 -40 6 -25Z"/>'
  }`;

const friendHead = `<circle cy="-38" r="13" fill="#2b1b2e"/><path fill="#2b1b2e" d="M-29 18Q-36 -34 0 -34 36 -34 29 18Q0 30 -29 18Z"/>
  <ellipse rx="22" ry="25" fill="#c98d62"/><path fill="#2b1b2e" d="M-24 2Q-26 -28 0 -28 26 -28 24 2 14 -14 -2 -16 -16 -14 -24 2Z"/>${happyFace}
  <circle cx="-25" cy="16" r="5" fill="none" stroke="#ffd166" stroke-width="2.4"/><circle cx="25" cy="16" r="5" fill="none" stroke="#ffd166" stroke-width="2.4"/>`;

/* curly hair and rectangular glasses */
const CURLS = [
  [-26, -4, 8],
  [-28, -16, 9],
  [-22, -28, 10],
  [-9, -35, 11],
  [6, -36, 11],
  [20, -29, 10],
  [28, -17, 9],
  [26, -4, 8],
  [-13, -23, 9],
  [1, -25, 9],
  [14, -22, 9],
];
const boyHead = `<circle cx="-24" cy="4" r="5" fill="#eeb68f"/><circle cx="24" cy="4" r="5" fill="#eeb68f"/><path fill="#f5c49f" d="M-23 -10Q-24 26 0 27 24 26 23 -10 18 -28 0 -28 -18 -28 -23 -10Z"/>
  <g fill="#4a2c22">${CURLS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
  <g fill="none" stroke="#7a4d38" stroke-width="2" stroke-linecap="round"><path d="M-22 -30q6 -5 9 1M-6 -37q6 -5 9 1M12 -31q6 -4 8 2M-14 -22q5 -4 8 1M6 -23q5 -4 8 1"/></g>
  <circle cx="-11" cy="2" r="2.400" fill="${DARK}"/><circle cx="11" cy="2" r="2.400" fill="${DARK}"/>
  <g fill="#fff" fill-opacity=".28" stroke="#1f1830" stroke-width="2.800"><rect x="-21" y="-5" width="18" height="12" rx="1.500"/><rect x="3" y="-5" width="18" height="12" rx="1.500"/></g><path stroke="#1f1830" stroke-width="2.800" d="M-3 -1H3M-21 -2H-25M21 -2H25"/>
  <path fill="none" stroke="${DARK}" stroke-width="2.200" stroke-linecap="round" d="M-7 15Q0 21 7 15"/>`;

const steam = (x, y) => `<path class="steam" d="M${x} ${y}q-4 -6 0 -12M${x + 8} ${y}q-4 -6 0 -12"/>`;

/** Sitting cross-legged with headphones and a warm cup. 160 wide, 200 tall. */
const chillGirl = `<g class="breathe">${at(80, -144, girlHair)}
  <path fill="#f6c6a6" d="M71 -128H89V-104H71Z"/></g>
  <path fill="#5f7fd6" d="M16 -10Q8 -36 46 -44H114Q152 -36 144 -10 112 4 80 -8 48 4 16 -10Z"/>
  <path fill="none" stroke="#4560b4" stroke-width="3" stroke-linecap="round" d="M38 -26Q72 -18 104 -6M122 -26Q104 -18 92 -13"/>
  <path fill="#fff" d="M22 -12Q38 -16 52 -6 50 2 26 0 18 -2 22 -12ZM138 -12Q122 -16 108 -6 110 2 134 0 142 -2 138 -12Z"/>
  <g class="breathe"><path fill="#ff8fbd" d="M48 -38L46 -88Q48 -110 70 -112 80 -104 90 -112 112 -110 114 -88L112 -38Q80 -28 48 -38Z"/>
  <path fill="none" stroke="#f571a8" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" d="M54 -94Q38 -58 68 -60M106 -94Q122 -58 92 -60"/>
  <path fill="#fff6ee" d="M70 -78H90V-60Q90 -54 84 -54H76Q70 -54 70 -60Z"/>${at(80, -68, `<path fill="#ff8fbd" d="${HEART_PATH}"/>`, 0.8)}
  <circle cx="69" cy="-62" r="6.500" fill="#f6c6a6"/><circle cx="91" cy="-62" r="6.500" fill="#f6c6a6"/>${steam(76, -84)}
  ${at(80, -144, girlHead(calmFace))}</g>`;

/** At her desk with a laptop, a plant and a cup of tea. 260 wide, 200 tall. */
const workingGirl = `<g class="breathe">${at(130, -132, girlHair)}<path fill="#f6c6a6" d="M121 -114H139V-92H121Z"/>
  <path fill="#c9a7ff" d="M88 -44L90 -78Q94 -100 120 -100 130 -94 140 -100 166 -100 170 -78L172 -44Z"/>
  <path fill="none" stroke="#b48cf5" stroke-width="17" stroke-linecap="round" d="M96 -84Q74 -62 90 -52M164 -84Q186 -62 170 -52"/>${at(130, -132, girlHead(calmFace))}</g>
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
  <g class="beat"><path fill="none" stroke="#5f7fd6" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" d="M242 -48H226V-14M264 -48H280V-14"/><path fill="#fff" d="M210 -8H236V2H210ZM270 -8H296V2H270Z"/>
  <path fill="#57b8a6" d="M222 -44L220 -92Q222 -114 244 -116 252 -110 260 -116 282 -114 284 -92L282 -44Z"/><path fill="#fff6ee" d="M242 -118H262L252 -104Z"/>
  <path fill="none" stroke="#469f8f" stroke-width="17" stroke-linecap="round" d="M278 -98Q292 -74 276 -56"/><circle cx="274" cy="-53" r="7" fill="#f5c49f"/>
  <g class="tap"><path fill="none" stroke="#469f8f" stroke-width="16" stroke-linecap="round" d="M226 -98Q214 -84 212 -98"/><circle cx="211" cy="-110" r="7.500" fill="#f5c49f"/></g>
  <g transform="rotate(-7 252 -146)">${at(252, -146, boyHead)}</g></g>
  <path fill="#ff9fc6" d="M136 -44H296V-34H136Z"/><path fill="#8d4f9e" d="M146 -34H154V0H146ZM278 -34H286V0H278Z"/>
  <g class="sway"><path fill="#ff7fb2" d="M156 -42L158 -86Q160 -104 178 -104 196 -104 200 -86L202 -42Z"/>
  <path fill="none" stroke="#fff6ee" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" d="M186 -50H142L138 -14"/><path fill="#ff7fb2" d="M122 -8H148V2H118Q116 -6 122 -8Z"/>
  <path fill="none" stroke="#f0609c" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" d="M176 -92L158 -72 122 -88"/><g class="type-1"><circle cx="113" cy="-92" r="7" fill="${SKIN}"/></g>
  <g transform="rotate(-6 178 -138)">${at(178, -138, girlHead(calmFace, false))}</g></g>`;

const standing = ({ hair = '', head, top, bottom, skin, shoes, wave }) => `${at(50, -166, hair)}
  <g class="kick-1"><path fill="none" stroke="${skin}" stroke-width="13" stroke-linecap="round" d="M40 -66L34 -10"/><path fill="${shoes}" d="M20 -10H42V2H16Q14 -6 20 -10Z"/></g>
  <g class="kick-2"><path fill="none" stroke="${skin}" stroke-width="13" stroke-linecap="round" d="M60 -66L66 -10"/><path fill="${shoes}" d="M58 -10H80Q86 -6 84 2H58Z"/></g>
  <path fill="${skin}" d="M42 -148H58V-124H42Z"/>${wave}<path fill="${bottom}" d="M28 -88H72L84 -48Q50 -38 16 -48Z"/><path fill="${top}" d="M26 -84L24 -114Q28 -132 46 -132H54Q72 -132 76 -114L74 -84Z"/>${at(50, -166, head)}`;

const arm = (color, skin, path, hand) =>
  `<path fill="none" stroke="${color}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" d="${path}"/><circle cx="${hand[0]}" cy="${hand[1]}" r="7.500" fill="${skin}"/>`;

/** Two friends jumping hand in hand. 250 wide, 250 tall. */
const twoFriends = `<ellipse class="shadow" cx="125" cy="2" rx="100" ry="7" fill="${DARK}" opacity=".3"/><g class="jump">
  ${at(20, 0, `<g class="lean-1">${standing({ hair: girlHair, head: girlHead(happyFace, false), top: '#ff8fbd', bottom: '#5f7fd6', skin: SKIN, shoes: '#fff', wave: `<g class="wave-1">${arm('#ff8fbd', SKIN, 'M32 -120Q10 -132 2 -160', [0, -172])}</g>${arm('#ff8fbd', SKIN, 'M68 -120Q86 -128 100 -150', [105, -158])}` })}</g>`)}
  ${at(130, 0, `<g class="lean-2">${standing({ head: friendHead, top: '#ffd166', bottom: '#ff8a6b', skin: '#c98d62', shoes: '#8feae2', wave: `<g class="wave-2">${arm('#ffd166', '#c98d62', 'M68 -120Q90 -132 98 -160', [100, -172])}</g>${arm('#ffd166', '#c98d62', 'M32 -120Q14 -128 0 -150', [-5, -158])}` })}</g>`)}</g>`;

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
