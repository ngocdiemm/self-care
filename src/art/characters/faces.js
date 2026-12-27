/* Faces, about 50 wide and centred on (0, 0). */
const brows =
  '<path fill="none" stroke="#6b4450" stroke-width="1.800" stroke-linecap="round" d="M-17 -5Q-11 -9 -5 -6M5 -6Q11 -9 17 -5"/>';

const calmFace = `${brows}<path fill="none" stroke="${DARK}" stroke-width="2.200" stroke-linecap="round" d="M-18 1Q-11 7 -5 3M5 3Q11 7 18 1"/><path fill="${LIPS}" d="M-6 15Q-2 12.500 0 14 2 12.500 6 15 0 20 -6 15Z"/>`;

/* eyes open, looking to her right */
const watchFace = `${brows}<path fill="#fff" d="M-17 3Q-11 -4 -5 3 -11 8 -17 3ZM5 3Q11 -4 17 3 11 8 5 3Z"/><circle cx="-9" cy="2.500" r="3.200" fill="${DARK}"/><circle cx="13" cy="2.500" r="3.200" fill="${DARK}"/><path fill="none" stroke="${DARK}" stroke-width="2.200" stroke-linecap="round" d="M-19 2Q-11 -5 -5 2M5 2Q11 -5 19 2"/><path fill="${LIPS}" d="M-7 13Q0 16 7 13 4 20 0 20 -4 20 -7 13Z"/>`;

/* awake, looking down at what she writes */
const studyFace = `${brows}<path fill="#fff" d="M-17 4Q-11 -1 -5 4 -6 9 -11 9.500 -16 9 -17 4ZM5 4Q11 -1 17 4 16 9 11 9.500 6 9 5 4Z"/><circle cx="-10.500" cy="6" r="3.300" fill="${DARK}"/><circle cx="11.500" cy="6" r="3.300" fill="${DARK}"/><path fill="none" stroke="${DARK}" stroke-width="2.600" stroke-linecap="round" d="M-19 5Q-11 -2 -4 4M4 4Q11 -2 19 5"/><path fill="none" stroke="${LIPS}" stroke-width="2.400" stroke-linecap="round" d="M-5 16Q0 20 5 16"/>`;

/* awake and listening, with a small smile */
const softFace = `${brows}<g fill="${DARK}"><ellipse cx="-11" cy="3" rx="3.400" ry="4.400"/><ellipse cx="11" cy="3" rx="3.400" ry="4.400"/></g><g fill="#fff"><circle cx="-10" cy="1.500" r="1.300"/><circle cx="12" cy="1.500" r="1.300"/></g><path fill="none" stroke="${DARK}" stroke-width="2.200" stroke-linecap="round" d="M-18 0Q-11 -5 -5 0M5 0Q11 -5 18 0"/><path fill="none" stroke="${LIPS}" stroke-width="2.400" stroke-linecap="round" d="M-6 14Q0 19 6 14"/>`;

const happyFace = `${brows}<path fill="none" stroke="${DARK}" stroke-width="2.200" stroke-linecap="round" d="M-18 4Q-11 -3 -5 3M5 3Q11 -3 18 4"/><path fill="#fff" stroke="${LIPS}" stroke-width="2.200" stroke-linejoin="round" d="M-8 12Q0 15 8 12 6 20 0 20 -6 20 -8 12Z"/>`;

const blush =
  '<ellipse cx="-15" cy="10" rx="5" ry="3.500" fill="#ff8f9f" opacity=".5"/><ellipse cx="15" cy="10" rx="5" ry="3.500" fill="#ff8f9f" opacity=".5"/>';

const oval = (skin) =>
  `<path fill="${skin}" d="M-22 -8Q-23 8 -13 19 -6 26 0 26 6 26 13 19 23 8 22 -8 18 -28 0 -28 -18 -28 -22 -8Z"/>`;

/* short black hair brushed up to one side, rectangular glasses, a big smile */
const grin =
  '<path fill="#fff" stroke="#b5574f" stroke-width="1.800" stroke-linejoin="round" d="M-10 14Q0 17 10 14 7 23 0 23 -7 23 -10 14Z"/>';

const softSmile =
  '<path fill="none" stroke="#b5574f" stroke-width="2.400" stroke-linecap="round" d="M-8 16Q0 21 8 16"/>';

const eyes = (y = 3) =>
  `<g fill="${DARK}"><ellipse cx="-11" cy="${y}" rx="3.400" ry="4.200"/><ellipse cx="11" cy="${y}" rx="3.400" ry="4.200"/></g><g fill="#fff"><circle cx="-10" cy="${y - 1.5}" r="1.300"/><circle cx="12" cy="${y - 1.5}" r="1.300"/></g>`;

const FACES = {
  happy: happyFace,
  calm: calmFace,
  soft: softFace,
  study: studyFace,
  watch: watchFace,
  sad: `${line('M-18 -5Q-11 -10 -5 -10M5 -10Q11 -10 18 -5', '#6b4450')}${eyes(4)}${line('M-6 18Q0 13 6 18', LIPS, 2.4)}<path fill="#a9e4ff" d="M-14 10q5 7 0 9 -5 -2 0 -9Z"/>`,
  worry: `${line('M-18 -5Q-11 -10 -5 -10M5 -10Q11 -10 18 -5', '#6b4450')}${eyes()}${line('M-7 16q3.500 -4 7 0t7 0', LIPS, 2.4)}`,
  cross: `${line('M-18 -10L-5 -5M5 -5L18 -10', '#6b4450', 2.6)}${eyes()}<path fill="#7a2f45" d="M-8 19Q-6 11 0 11 6 11 8 19 0 16 -8 19Z"/>`,
  wow: `${line('M-18 -9Q-11 -14 -5 -10M5 -10Q11 -14 18 -9', '#6b4450')}${eyes()}<ellipse cy="16" rx="4.500" ry="5.500" fill="#b8435c"/>`,
};
