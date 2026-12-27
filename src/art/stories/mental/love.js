/* Love. */
story(
  'build-dating-standards',
  'cinema',
  () => indoors({ floor: '#9c4f6f', rug: '', behind: cafeGuests(), sides: [[1176, 250, pottedPlant, 1.25]] }),
  () => [
    behind(730, { face: 'happy', extra: earrings, top: ['tee', '#e8566f'], l: ['face'], r: ['hold'] }),
    behind(950, { who: 'vilect', face: 'happy', top: ['shirt', '#a9d8ff'], l: ['hold'], r: ['down'] }),
    at(660, BASE, table(360, '#ffc3da')),
    at(840, BASE - 92, `${at(0, -18, posy, 1.1)}`),
    at(764, BASE - 92, at(0, -12, mug)),
    at(916, BASE - 92, at(0, -12, mug)),
    at(
      566,
      40,
      board(
        108,
        122,
        `${many(['kind', 'honest', 'respect', 'on time'], (text, i) => `${tick(22, 28 + i * 23)}${word(36, 33 + i * 23, text, 15, DARK, FROM_LEFT)}`)}`,
        '#fff',
        '#ff9fc6',
      ),
    ),
    heart(842, 86, 1.5),
    heart(866, 58, 0.9),
  ],
);

story(
  'love-yourself-too',
  'sea',
  () => indoors({ window: dayWindow, floor: '#6f8fb8', rug: '#fff0d9' }),
  () => [
    stand(730, {
      face: 'happy',
      hair: 'bun',
      top: ['tee', '#ffd166'],
      isShort: true,
      bottom: ['jeans', '#6f8fe0'],
      l: ['hip'],
      r: [
        'out',
        '<path stroke="#a8643f" stroke-width="4" stroke-linecap="round" d="M0 0L16 -12"/><circle cx="18" cy="-14" r="4" fill="#ff5f8a"/>',
      ],
    }),
    at(
      870,
      BASE,
      `<path fill="none" stroke="#a8643f" stroke-width="6" stroke-linecap="round" d="M-34 0L0 -190 34 0M0 -190V-10"/>${at(-52, -182, board(104, 104, `<path fill="#8fd6ff" d="M6 6H98V98H6Z"/><circle cx="70" cy="34" r="12" fill="#ffe08a"/><path fill="#ff8fbd" d="M6 98V70Q30 46 52 70 76 52 98 74V98Z"/>`, '#fff', '#fff6ee'))}`,
    ),
    stand(1026, {
      who: 'vilect',
      face: 'happy',
      top: ['knit', '#3f7f6f'],
      bottom: ['trousers', '#4a4560'],
      l: ['give', mug],
      r: ['down'],
    }),
    at(
      600,
      84,
      `<circle cx="-16" r="28" fill="#ff7fa8" opacity=".85"/><circle cx="20" r="28" fill="#8f7ff0" opacity=".8"/>${word(-26, 5, 'me', 14)}${word(30, 5, 'you', 14)}${word(2, 5, 'us', 13)}`,
    ),
    heart(950, 90, 1.4),
  ],
);

story(
  'love-argue',
  'cinema',
  () => indoors({ floor: '#8a4f74', rug: '' }),
  () => [
    at(838, BASE, sofa3('#5fa8b8')),
    at(838, 46, stormCloud('#b8a8cc'), 0.6),
    heart(838, 104, 1.7),
    sit(
      760,
      { face: 'soft', top: ['knit', '#ff9fc6'], bottom: '#8f9cf0', arms: onHeart, tilt: 6 },
      1,
      BASE - 46,
    ),
    sit(
      916,
      {
        who: 'vilect',
        face: 'soft',
        top: ['knit', '#ffd166'],
        bottom: '#5b5478',
        arms: holding(mug),
        tilt: -6,
      },
      1,
      BASE - 46,
    ),
    says(630, 128, 'I felt|alone.', 712, 138, 17),
    says(1050, 128, 'I hear you.', 966, 140, 16),
    pet(1076),
  ],
);

story(
  'deal-rejection',
  'ride',
  () => park({ path: '#f4cba8', life: ['swing'] }),
  () => [
    at(
      590,
      BASE - 4,
      door(
        '#8f86a8',
        `<rect x="22" y="-184" width="66" height="36" rx="6" fill="#fff"/>${word(55, -158, 'NO', 24, '#e8566f')}`,
      ),
    ),
    `<ellipse cx="985" cy="220" rx="140" ry="120" fill="url(#warm-glow)"/>`,
    at(
      930,
      BASE - 4,
      `<path fill="#fff0e4" d="M-8 0V-222H118V0Z"/><path fill="#fff1b8" d="M0 0V-214H110V0Z"/>${rainbow(55, -60, 50)}<path fill="#8fe0b8" d="M0 0V-46Q50 -76 110 -44V0Z"/><path fill="#ff9fc6" d="M110 0V-214L150 -196V14Z"/><circle cx="118" cy="-100" r="5" fill="#ffd166"/>`,
    ),
    stand(812, {
      face: 'happy',
      top: ['blazer', '#ffb84d'],
      bottom: ['jeans', '#7f8fe0'],
      l: ['down', at(0, 4, shoppingBag('#8f6fe0'), 0.7)],
      r: ['out'],
    }),
    badge(985, 88, 'another door', '#d9508a', 15),
  ],
);

story(
  'deal-heartbreak',
  'cinema',
  () => indoors({ floor: '#8a4f74', rug: '' }),
  () => [
    at(
      838,
      BASE,
      '<path fill="#8f6fd0" d="M-190 -6V-96Q-190 -112 -172 -112H-160V-150Q-158 -166 -140 -166H140Q158 -166 160 -150V-112H172Q190 -112 190 -96V-6Z"/><path fill="#a98ae8" d="M-156 -60H156V-20H-156Z"/><path stroke="#7a5cc0" stroke-width="3" d="M0 -60V-20"/>',
    ),
    sit(
      770,
      { face: 'sad', top: ['hoodie', '#ffb8d2'], bottom: '#ffd9b8', arms: holding(iceCream), tilt: 6 },
      1,
      BASE - 46,
    ),
    sit(
      906,
      { who: 'sherry', face: 'soft', top: ['knit', '#8fe0c8'], bottom: '#7f8fe0', arms: hugging, tilt: -8 },
      1,
      BASE - 46,
    ),
    at(838, 58, brokenHeart, 2.6),
    at(1056, BASE, `<path fill="#fff" d="M-20 0V-22H20V0Z"/>${lines(-14, -14, 28, 2, 7)}`),
    pet(640, BASE, 1),
  ],
);
