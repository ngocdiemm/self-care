/* How to build ... */
story(
  'build-self-worth',
  'roof',
  () => `${night()}${street()}`,
  () => [
    `<path fill="#fff6c9" opacity=".22" d="M800 0H876L960 ${BASE - 40}H720Z"/>`,
    at(
      750,
      BASE,
      `<path fill="#ff7fa8" d="M0 0V-50H176V0Z"/><path fill="#ffa8c6" d="M-6 -50H182V-60H-6Z"/>${word(88, -18, 'ENOUGH', 25)}`,
    ),
    stand(
      838,
      {
        face: 'happy',
        top: ['tee', '#8f7ff0'],
        bottom: ['skirt', '#ffd166'],
        l: ['hip'],
        r: ['up'],
        over: at(50, -136, medal, 0.95),
      },
      0.94,
      BASE - 60,
    ),
    stand(1030, {
      who: 'sherry',
      face: 'happy',
      top: ['tee', '#8fe0c8'],
      bottom: ['jeans', '#6f8fe0'],
      isShort: true,
      l: ['up', posy],
      r: ['up'],
    }),
    stand(640, {
      who: 'vilect',
      face: 'happy',
      top: ['shirt', '#a9d8ff'],
      bottom: ['trousers', '#4a4560'],
      l: ['up'],
      r: ['up', heart(0, -10, 1.4)],
    }),
  ],
);

story(
  'build-emotional-strength',
  'winter',
  () => `${rainbow(950, 262, 230)}${park({ trees: ['violet', 'pink'], path: '#c9b8e8' })}`,
  () => [
    at(660, 66, stormCloud(), 1.3),
    at(760, 40, stormCloud('#7a72a0'), 1),
    many(
      Array.from({ length: 26 }, (_, i) => i),
      (i) =>
        `<path stroke="#a9d8ff" stroke-width="3" stroke-linecap="round" d="M${590 + ((i * 47) % 215)} ${110 + ((i * 61) % 180)}l-5 16"/>`,
    ),
    {
      ...stand(
        850,
        {
          face: 'happy',
          top: ['blazer', '#ffd166'],
          bottom: ['jeans', '#6f8fe0'],
          shoes: '#ff7fa8',
          l: ['up', umbrella()],
          r: ['hip'],
        },
        0.82,
      ),
      spot: [850, 56],
    },
    at(990, BASE, potOf('#ff8fbd', 48)),
    at(1040, BASE, potOf('#fff', 30)),
    `<circle cx="1080" cy="66" r="26" fill="#ffe08a"/>`,
  ],
);

story(
  'build-morning',
  'ride',
  () =>
    indoors({
      window: null,
      floor: '#e0a07f',
      at: [],
      sides: [
        [70, plant(1.1)],
        [470, plant(1.2)],
        [1165, plant(1.2)],
      ],
      wall: at(180, 40, dayWindow),
    }),
  () => [
    at(830, 30, sunriseWindow, 0.9),
    stand(800, {
      face: 'happy',
      extra: '',
      top: ['tee', '#fff0c9'],
      bottom: ['trousers', '#ffb8d2'],
      shoes: '#c9a7ff',
      l: ['up'],
      r: ['up'],
    }),
    at(560, BASE, bed('#ffd9a0'), 0.5),
    at(964, BASE, teaTable(at(0, -14, mug))),
    at(1050, BASE, teaTable(at(0, -18, bottle))),
    at(660, 92, clock('7:00')),
  ],
);

story(
  'build-phone-peace',
  'roof',
  () => `${indoors({ floor: '#5f4f8f', rug: '#ffc9b8' })}`,
  () => [
    sit(780, { face: 'happy', top: ['knit', '#ffd166'], bottom: '#ff9fc6', arms: holding(openBook) }, 1.05),
    at(
      930,
      BASE,
      `${at(0, 0, '<path fill="#a8708c" d="M0 0V-66H8V0ZM122 0V-42H130V0ZM6 -8V-24H124V-8Z"/><path fill="#fff" d="M10 -40H44V-24H10Z"/><g transform="translate(30 -34) rotate(-90)"><rect x="-10" y="-18" width="20" height="38" rx="4" fill="#2f2a48"/><rect x="-7" y="-14" width="14" height="29" rx="2" fill="#6b5f9c"/></g><path fill="#8fb8ff" d="M44 -46Q86 -56 122 -40V-14H44Z"/>')}`,
    ),
    word(972, 246, 'z', 16),
    word(986, 226, 'z', 22),
    word(1006, 198, 'Z', 30),
    badge(1000, 162, 'phone is sleeping', '#4a3f9c', 14),
    pet(660),
    at(880, BASE, candles, 0.9),
  ],
);

story(
  'build-journal',
  'sea',
  () => indoors({ floor: '#4f5a94', rug: '#d9e8ff' }),
  () => [
    behind(810, { face: 'study', hair: 'bun', top: ['knit', '#ffc3da'], l: ['hold'], r: ['hold'] }),
    at(660, BASE, table(360, '#c98d5e')),
    at(815, BASE - 92, `${at(0, -10, openBook, 1.5)}${at(24, -26, pen, 1.2)}`),
    at(916, BASE - 92, candles),
    at(960, BASE - 92, at(0, -12, mug)),
    at(690, BASE - 92, potOf('#c9a7ff', 14), 0.9),
    thinks(980, 88, `${heart(-8, 2, 1.3)}${word(20, 9, '3', 20, DARK)}`, 868, 118),
    badge(655, 100, 'Dear me,', '#3a5fae', 17),
  ],
);

story(
  'build-new-beginning',
  'ride',
  () => `${street()}`,
  () => [
    at(
      545,
      BASE - 6,
      `<path fill="#ff8fbd" d="M-160 0V-176Q-160 -200 -136 -200H70Q124 -196 140 -120V0Z"/><path fill="#fff" d="M-160 -76H140V-64H-160Z"/><path fill="#cfe8ff" d="M-140 -174H-90V-104H-140ZM-70 -174H-20V-104H-70Z"/><path fill="#cfe8ff" d="M70 -174Q106 -168 120 -112H70Z"/><path fill="#ffd9e8" d="M0 -180H52V-6H0Z"/><path fill="#cfe8ff" d="M8 -172H44V-104H8Z"/><circle cx="-110" cy="0" r="14" fill="#3a2350"/><circle cx="100" cy="0" r="14" fill="#3a2350"/>`,
    ),
    stand(790, {
      face: 'happy',
      hair: 'pony',
      top: ['blazer', '#8fd0c0'],
      bottom: ['jeans', '#6f8fe0'],
      l: ['up'],
      r: ['down'],
    }),
    at(846, BASE, suitcase),
    stand(950, {
      who: 'sherry',
      face: 'happy',
      top: ['tee', '#ffd166'],
      bottom: ['skirt', '#ff9fc6'],
      isShort: true,
      l: ['up'],
      r: ['down'],
    }),
    stand(1062, {
      who: 'vilect',
      face: 'happy',
      top: ['knit', '#3f7f6f'],
      bottom: ['trousers', '#4a4560'],
      l: ['down'],
      r: ['up'],
    }),
    badge(655, 60, 'Next stop: me', '#d9508a', 16),
  ],
);
