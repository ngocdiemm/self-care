/* What everybody else does in the park: badminton, tai chi, yoga, a picnic, a swing, a kite, a juice cart. */
const ferrisWheel = (() => {
  const cabins = [0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
    const [x, y] = [Math.cos, Math.sin].map((f) => (f((angle * Math.PI) / 180) * 84).toFixed(1));
    return `<g transform="translate(${x} ${y})"><g class="wheel-turn back"><path class="g${i % 5}" d="M-12 4H12V13Q12 20 5 20H-5Q-12 20 -12 13Z"/><path fill="#fff6ee" d="M-13 4Q-12 -4 0 -5 12 -4 13 4Z"/></g></g>`;
  });
  return `<path fill="none" stroke="#6a4fb8" stroke-width="8" stroke-linecap="round" d="M0 0L-46 122M0 0L46 122"/><g class="wheel-turn"><g fill="none" stroke="#ffe3f0"><circle r="84" stroke-width="5"/><circle r="66" stroke-width="2"/><path stroke-width="2.500" d="M-84 0H84M0 -84V84M-59.400 -59.400L59.400 59.400M59.400 -59.400L-59.400 59.400"/></g><g class="marquee-dots"><circle r="84" fill="none" stroke="#ffd166" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 22"/></g>${cabins.join('')}</g>${at(0, 0, `<circle r="13" fill="#ffd166"/>${heart(0, 0, 0.8)}`)}`;
})();

const hotAirBalloon = `<g class="float">${balloon(0, 0, 0.9)}</g>`;

const racket =
  '<path stroke="#7a4a5e" stroke-width="4" stroke-linecap="round" d="M0 4V-18"/><ellipse cy="-34" rx="13" ry="17" fill="#fff" fill-opacity=".5" stroke="#ff7fa8" stroke-width="4"/>';

/** Two friends, a net and a shuttlecock that flies from one to the other. 230 wide. */
const badminton = () => {
  const player = (x, look, side) =>
    stand(
      x,
      { isShort: true, face: 'happy', shoes: '#fff', [side]: ['up', racket, 'swat'], ...look },
      0.52,
      0,
    ).html;
  return `<path fill="#fff" fill-opacity=".28" d="M92 -70L138 -58V-24L92 -36Z"/><path fill="none" stroke="#fff" stroke-width="1.200" opacity=".8" d="M92 -53L138 -41M104 -67V-33M115 -64V-30M126 -61V-27"/><path fill="none" stroke="#fff" stroke-width="3.500" d="M92 -70L138 -58"/><path stroke="#fff6ee" stroke-width="4" stroke-linecap="round" d="M92 -4V-72M138 8V-60"/>
  ${player(20, { who: 'man', skin: '#e9b48c', top: ['tee', '#5fb8f0'], bottom: ['shorts', '#fff'] }, 'r')}${player(210, { who: 'woman', hair: 'pony', tone: '#6b4030', top: ['tee', '#ffd166'], bottom: ['shorts', '#ff7fa8'] }, 'l')}
  <g class="shuttle-across"><g class="shuttle-up"><path fill="#fff" d="M-6 -9H6L2.500 2H-2.500Z"/><circle cy="3" r="3.500" fill="#ff7fa8"/></g></g>`;
};

/** Slow arms in the morning light: grandma and grandpa. */
const taiChi = () =>
  [
    [0, { ...grandma, top: ['knit', '#c9a7ff'], bottom: ['trousers', '#6f5fc0'], l: ['out'], r: ['up'] }],
    [
      78,
      {
        who: 'man',
        skin: '#eab792',
        tone: '#d5cfe0',
        extra: moustache,
        top: ['knit', '#8fd0c0'],
        bottom: ['trousers', '#4a6f8f'],
        l: ['out'],
        r: ['up'],
      },
    ],
  ]
    .map(([x, look]) => `<g class="slow-sway">${stand(x, { face: 'happy', ...look }, 0.5, 0).html}</g>`)
    .join('');

/** Three mats, three stretches, all at the same time. */
const yogaClass = () =>
  many(
    [
      [0, '#ff9fc6', '#5b4a8f', { skin: '#8a5a3c', tone: '#1f1518', hair: 'bun' }],
      [62, '#ffd166', '#3b9a92', { skin: '#f3c3a0', tone: '#a5633f', hair: 'pony' }],
      [124, '#8fe0c8', '#c9407f', { skin: '#c98d62', tone: '#2a1c22', hair: 'bun' }],
    ],
    ([x, top, bottom, look]) =>
      `<path fill="${top}" opacity=".85" d="M${x - 30} 4L${x - 22} -6H${x + 30}L${x + 24} 4Z"/><g class="slow-sway">${
        stand(
          x,
          {
            who: 'woman',
            face: 'calm',
            isShort: true,
            top: ['tee', top],
            bottom: ['trousers', bottom],
            l: ['up'],
            r: ['up'],
            ...look,
          },
          0.45,
          0,
        ).html
      }</g>`,
  );

/** Lunch on the grass for two. */
const picnicPair = () =>
  `${at(-92, 14, picnic, 1.15)}${sit(-44, { who: 'man', skin: '#8a5a3c', tone: '#1f1518', face: 'happy', top: ['hoodie', '#ffb84d'], bottom: '#4a6fb0', tilt: 5 }, 0.5, 2).html}${sit(42, { who: 'woman', skin: '#e9b08a', tone: '#5a2f28', hair: 'bob', face: 'happy', top: ['knit', '#ff8fb0'], bottom: '#fff0e4', tilt: -5 }, 0.5, 2).html}`;

/** A girl on the swing and her dad, who counts. */
const swingFamily = () => {
  const [skin, back, head] = WHO.woman({ face: 'happy', skin: '#f3c3a0', tone: '#4a2f2a', hair: 'pony' });
  const girl = `${at(0, 46, back, 0.42)}<path stroke="${skin}" stroke-width="6" stroke-linecap="round" d="M-6 94L-8 116M6 94L8 116"/><path fill="#fff" d="M-15 114H-4V120H-15ZM4 114H15V120H4Z"/><path fill="#ff7fa8" d="M-9 60H9L15 99H-15Z"/><path fill="none" stroke="${skin}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M-8 64L-15 76 -20 60M8 64L15 76 20 60"/>${at(0, 46, head, 0.42)}`;
  return `<path fill="none" stroke="#fff6ee" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M0 0L22 -138H130L152 0"/>
  <g transform="translate(76 -136)"><g class="swinging"><path fill="none" stroke="#fff6ee" stroke-width="2.500" d="M-20 0V98M20 0V98"/>${girl}<rect x="-25" y="96" width="50" height="6" rx="3" fill="#ffd166"/></g></g>
  ${stand(176, { ...dad, tone: '#4a2f2a', extra: '', face: 'happy', top: ['shirt', '#8fa8ff'], bottom: ['jeans', '#4a5a9f'], l: ['out'], r: ['up'] }, 0.55, 2).html}`;
};

/** A boy holds the string; the kite dances at the other end. */
const kiteBoy = () =>
  `${stand(0, { who: 'man', skin: '#dba47c', tone: '#2a1c22', face: 'happy', isShort: true, top: ['tee', '#8fe0c8'], bottom: ['shorts', '#5b6fc0'], l: ['down'], r: ['up'] }, 0.38, 0).html}<g class="kite-dance"><path fill="none" stroke="#fff" stroke-width="1.500" d="M17 -79Q60 -110 74 -196"/>${at(74, -224, '<path fill="#ff7fb2" d="M0 -30L22 0 0 34 -22 0Z"/><path fill="#ffdf9e" d="M0 -30L22 0H0ZM0 34L-22 0H0Z"/><path fill="none" stroke="#8feae2" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9" d="M0 36Q-16 56 -4 76T-14 108"/>')}</g>`;

/** Fresh juice under a striped roof. */
const juiceCart = () =>
  `${behind(52, { who: 'woman', skin: '#c98d62', tone: '#2a1c22', hair: 'bun', face: 'happy', top: ['shirt', '#fff0a8'], l: ['up'], r: ['hold', glass] }, 34).html.replace('scale(1)', 'scale(.62)')}
  <path stroke="#fff6ee" stroke-width="5" d="M4 -50V-128M116 -50V-128"/><path fill="#ff9a4d" d="M-4 -56H124V-14Q124 -8 118 -8H2Q-4 -8 -4 -14Z"/><path fill="#fff6ee" d="M-8 -62H128V-52H-8Z"/>${word(60, -24, 'FRESH JUICE', 15, '#fff')}
  <circle cx="24" cy="0" r="12" fill="#fff6ee" stroke="${DARK}" stroke-width="4"/><circle cx="96" cy="0" r="12" fill="#fff6ee" stroke="${DARK}" stroke-width="4"/>
  ${many([0, 1, 2, 3, 4], (i) => `<path fill="${i % 2 ? '#fff' : '#ff7fa8'}" d="M${-14 + i * 29.6} -126L${-4 + i * 25.6} -154H${21.6 + i * 25.6}L${15.6 + i * 29.6} -126Q${0.8 + i * 29.6} -112 ${-14 + i * 29.6} -126Z"/>`)}
  <circle cx="98" cy="-70" r="8" fill="#ffb84d"/><circle cx="112" cy="-70" r="8" fill="#ff9a4d"/><circle cx="105" cy="-82" r="8" fill="#ffd166"/>`;

/** Runs through the picture with his dog, again and again. */
const dogRunner = () => {
  const [skin, , head] = WHO.man({ face: 'happy', skin: '#c98d62', tone: '#2a1c22' });
  return `<g class="passing"><g class="jog">${at(60, -110, runningLeg('second', darker(skin), '#2f6f6a', '#fff'))}${at(56, -110, runningLeg('first', skin, '#3b9a92', '#fff'))}<path fill="${skin}" d="M54 -186H69V-158H54Z"/><path fill="#ffd166" d="M42 -106L41 -140 37 -156Q42 -169 60 -169 80 -168 84 -156L78 -138 77 -106Z"/>${at(48, -154, runningArm('first', skin))}${at(62, -200, head, HEAD)}</g>
  <path fill="none" stroke="#fff6ee" stroke-width="2.500" d="M70 -118Q130 -110 178 -50"/><g transform="translate(124 0)"><g class="jog">${dog}</g></g></g>`;
};

/** Rolls the other way on skates, arms wide open. */
const skater = () =>
  `<g class="passing back">${stand(0, { who: 'woman', skin: '#e9b08a', tone: '#c9407f', hair: 'bob', face: 'happy', tilt: -5, isShort: true, top: ['tee', '#c9a7ff'], bottom: ['shorts', '#4a4560'], l: ['out'], r: ['out'] }, 1, -7).html}<g fill="#ffd166">${many([-33, -22, -11, 11, 22, 33], (x) => `<circle cx="${x}" cy="-3" r="4.500"/>`)}</g></g>`;

/** Somebody far away: a few simple shapes. */
const stroller = ({ hair, skin = '#f0c09a', top, bottom, isSkirt, extra = '' }) =>
  `<g class="hop"><path fill="${bottom}" d="${isSkirt ? 'M-18 -124H18L34 -50H-34Z' : 'M-18 -120H18L16 -4H4L0 -84 -4 -4H-16Z'}"/>${isSkirt ? `<path stroke="${skin}" stroke-width="9" d="M-9 -52V-4M9 -52V-4"/>` : ''}<path stroke="${top}" stroke-width="13" stroke-linecap="round" d="M-20 -158L-28 -112M20 -158L28 -112"/><rect x="-22" y="-172" width="44" height="60" rx="14" fill="${top}"/><circle cy="-202" r="27" fill="${hair}"/><ellipse cy="-196" rx="20" ry="21" fill="${skin}"/><path fill="${hair}" d="M-22 -198Q-16 -226 0 -226 16 -226 22 -198 8 -212 -22 -198Z"/>${extra}</g>`;

/* [x, y of the feet, look] */
const strollers = [
  [560, 193, { hair: '#5a3540', top: '#ff8fb0', bottom: '#fff0e4', isSkirt: true }],
  [570, 193, { hair: '#2a1c22', top: '#5fb8f0', bottom: '#4a4560', skin: '#c98d62' }],
  [664, 186, { hair: '#a5633f', top: '#ffd166', bottom: '#5b6fc0' }],
  [716, 179, { hair: '#2a1c22', top: '#fff', bottom: '#e8566f', isSkirt: true }],
  [722, 179, { hair: '#5a3540', top: '#8fe0c8', bottom: '#4a4560' }],
  [150, 206, { hair: '#d5cfe0', top: '#c9a7ff', bottom: '#4a6f8f' }],
  [350, 201, { hair: '#5a3540', top: '#ff9a4d', bottom: '#fff', isSkirt: true }],
  [860, 200, { hair: '#1f1518', top: '#ff8fb0', bottom: '#5b4a8f', skin: '#8a5a3c' }],
  [1102, 202, { hair: '#a5633f', top: '#ffd166', bottom: '#c9407f', isSkirt: true }],
  [1118, 202, { hair: '#2a1c22', top: '#8fa8ff', bottom: '#4a4560' }],
  [780, 214, { hair: '#5a3540', top: '#8fd0f0', bottom: '#fff0e4', isSkirt: true }],
  [800, 214, { hair: '#2a1c22', top: '#ffb84d', bottom: '#4a5a9f' }],
];

/* the playground: sand, a slide and the swing */
const sandPit =
  '<ellipse cx="1010" cy="232" rx="118" ry="17" fill="#e0a878"/><ellipse cx="1010" cy="231" rx="114" ry="14" fill="#ffdcae"/>';
const slide =
  '<path stroke="#fff6ee" stroke-width="10" stroke-linecap="round" d="M-8 0V-190M34 0V-190"/><path stroke="#fff6ee" stroke-width="6" d="M-8 -40H34M-8 -80H34M-8 -120H34"/><path fill="#ff7fa8" d="M-20 -190L13 -236 46 -190Z"/><path fill="none" stroke="#ffd166" stroke-width="26" stroke-linecap="round" d="M28 -146Q-60 -120 -84 -20"/><path fill="none" stroke="#ff9a4d" stroke-width="5" stroke-linecap="round" d="M20 -160Q-72 -132 -99 -24"/>';
