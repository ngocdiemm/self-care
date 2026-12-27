/* Everybody else: small people further back, so that the friends in front stay the main characters. */
/** Somebody far away: a few simple shapes. */
const stroller = ({ hair, skin = '#f0c09a', top, bottom, isSkirt, extra = '' }) =>
  `<g class="hop"><path fill="${bottom}" d="${isSkirt ? 'M-18 -124H18L34 -50H-34Z' : 'M-18 -120H18L16 -4H4L0 -84 -4 -4H-16Z'}"/>${isSkirt ? `<path stroke="${skin}" stroke-width="9" d="M-9 -52V-4M9 -52V-4"/>` : ''}<path stroke="${top}" stroke-width="13" stroke-linecap="round" d="M-20 -158L-28 -112M20 -158L28 -112"/><rect x="-22" y="-172" width="44" height="60" rx="14" fill="${top}"/><circle cy="-202" r="27" fill="${hair}"/><ellipse cy="-196" rx="20" ry="21" fill="${skin}"/><path fill="${hair}" d="M-22 -198Q-16 -226 0 -226 16 -226 22 -198 8 -212 -22 -198Z"/>${extra}</g>`;

/* A few looks for people in the background */
const CROWD = [
  {
    who: 'woman',
    skin: '#f3c3a0',
    tone: '#5a3540',
    hair: 'bob',
    top: ['knit', '#ffd166'],
    bottom: ['jeans', '#6f8fd8'],
  },
  {
    who: 'man',
    skin: '#c98d62',
    tone: '#2a1c22',
    top: ['shirt', '#8fe0c8'],
    bottom: ['trousers', '#4a4560'],
  },
  {
    who: 'woman',
    skin: '#8a5a3c',
    tone: '#1f1518',
    hair: 'curls',
    top: ['tee', '#ff9fc6'],
    bottom: ['trousers', '#5b4a8f'],
  },
  { who: 'man', skin: '#f0c9a8', tone: '#8a4a2a', top: ['hoodie', '#8fa8ff'], bottom: ['jeans', '#5b6fc0'] },
  {
    who: 'woman',
    skin: '#e9b08a',
    tone: '#2a1c22',
    hair: 'bun',
    top: ['shirt', '#fff0e4'],
    bottom: ['trousers', '#c9407f'],
  },
  {
    who: 'woman',
    skin: '#c98d62',
    tone: '#4a2f2a',
    hair: 'pony',
    top: ['knit', '#c9a7ff'],
    bottom: ['jeans', '#4a5a9f'],
  },
];

/** Somebody from the crowd. more changes the look, for example { l: ['up'] }. */
const someone = (i, more = {}) => ({ face: 'happy', ...CROWD[i % CROWD.length], ...more });

/** Two people who talk to each other, 110 wide when a person is 230 tall. */
const chatting = (first, second, more = {}) =>
  stand(-52, someone(first, { l: ['down'], r: ['out'], tilt: 5, ...more }), 1, 0).html +
  stand(58, someone(second, { l: ['hold', mug], r: ['down'], tilt: -5 }), 1, 0).html;

/** A small table with two people behind it. */
const tableForTwo = (first, second, colour = '#fff0e4') =>
  stand(-58, someone(first, { bust: true, l: ['hold'], r: ['hold', mug], tilt: 5 }), 1, 6).html +
  stand(58, someone(second, { bust: true, l: ['up'], r: ['hold'], tilt: -5 }), 1, 6).html +
  at(-120, 0, table(240, colour));

/** Somebody at a desk with a laptop. */
const deskWorker = (i, more = {}) =>
  stand(0, someone(i, { bust: true, l: ['hold'], r: ['hold'], ...more }), 1, 6).html +
  at(-90, 0, table(180, '#dfe3fb')) +
  at(-34, -92, laptop, 1.1);
