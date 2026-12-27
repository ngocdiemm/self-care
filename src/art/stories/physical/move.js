/* Move. */
story(
  'move-start',
  'park',
  () => park({ life: ['kite'] }),
  () => [
    at(660, BASE + 6, '<path fill="#c9a7ff" d="M0 0L20 -14H200L180 0Z"/>'),
    stand(770, {
      ...SPORTY,
      face: 'happy',
      top: ['tee', '#ff9fc6'],
      bottom: ['shorts', '#6f6fd0'],
      l: ['up'],
      r: ['up'],
    }),
    stand(940, {
      who: 'sherry',
      face: 'happy',
      isShort: true,
      top: ['tee', '#8fe0c8'],
      bottom: ['shorts', '#ff8f7a'],
      l: ['up'],
      r: [
        'hold',
        '<circle r="12" fill="#ffd166"/><circle r="8" fill="#fff"/><path stroke="#3a2350" stroke-width="2" d="M0 0V-5M0 0L4 2"/>',
      ],
    }),
    says(1050, 80, 'Just|5 minutes!', 980, 108, 17),
    at(640, BASE, at(0, -16, bottle, 1.1)),
    pet(1070),
  ],
);

story(
  'move-walk',
  'ride',
  () => park({ path: '#ffdcae', life: ['yoga', 'skates'] }),
  () => [
    stand(740, {
      face: 'happy',
      top: ['knit', '#ffd166'],
      bottom: ['jeans', '#6f8fe0'],
      shoes: '#ff7fa8',
      l: ['down'],
      r: ['down'],
    }),
    stand(840, {
      who: 'vilect',
      face: 'happy',
      top: ['hoodie', '#8fb8ff'],
      bottom: ['trousers', '#4a4560'],
      l: ['down'],
      r: ['give'],
    }),
    `<path fill="none" stroke="#e8566f" stroke-width="3" d="M905 188Q940 250 992 ${BASE - 38}"/>`,
    at(936, BASE, `<g class="breathe">${dog}</g>`, 1.1),
    many([0, 1, 2, 3, 4], (i) =>
      at(560 + i * 26, BASE + (i % 2) * 7, '<ellipse rx="8" ry="3.500" fill="#d9a066" opacity=".7"/>'),
    ),
    badge(1040, 130, '10 minutes', '#a8508a', 17),
  ],
);

story(
  'move-strength',
  'studio',
  () =>
    indoors({
      window: dayWindow,
      floor: '#7f86b0',
      rug: '#c9e8e0',
      garland: false,
      behind: [
        [230, 264, yogaFriend(1, '#8fd0f0'), 0.92],
        [400, 258, yogaFriend(5, '#ffc3da'), 0.92],
      ],
      visitor: stand(0, someone(3), 1, 0).html,
      sides: [[1176, 250, pottedPlant, 1.25]],
    }),
  () => [
    at(
      900,
      BASE,
      `<path stroke="#5b4a72" stroke-width="8" stroke-linecap="round" d="M0 0V-110M170 0V-110M-8 -96H178M-8 -44H178"/>${many([36, 88, 140], (x) => `${at(x, -110, dumbbell, 0.85)}${at(x, -58, dumbbell, 0.85)}`)}`,
    ),
    stand(780, {
      ...SPORTY,
      face: 'happy',
      top: ['tee', '#e8566f'],
      bottom: ['shorts', '#3f3566'],
      l: ['up', at(-12, 0, dumbbell, 0.8)],
      r: ['up', at(12, 0, dumbbell, 0.8)],
    }),
    at(
      640,
      BASE,
      `<circle cy="-34" r="34" fill="#8fd0c0"/><path fill="none" stroke="#fff" stroke-width="3" opacity=".6" d="M-30 -48Q0 -34 30 -48M-34 -30Q0 -16 34 -30"/>`,
    ),
    badge(985, 170, 'light first', '#2f6f97', 16),
    says(930, 60, 'Strong!', 836, 86, 17),
  ],
);

story(
  'move-stretch',
  'room',
  () => indoors({ floor: '#8a6aa0', window: dayWindow }),
  () => [
    at(
      890,
      BASE,
      desk(`${at(20, 0, laptop, 1.2)}${at(110, -12, mug)}${at(166, 0, potOf('#ff8fbd', 10), 0.9)}`),
    ),
    at(690, BASE, officeChair),
    pet(690, BASE - 70, 1),
    stand(810, {
      face: 'calm',
      hair: 'bun',
      top: ['shirt', '#a9d8ff'],
      bottom: ['trousers', '#5b4a8f'],
      l: ['up'],
      r: ['up'],
      tilt: -8,
    }),
    at(1000, 84, clock('2:30')),
    badge(640, 100, 'stand up & stretch', '#5b3fa8', 15),
  ],
);

story(
  'move-stay',
  'winter',
  () => street(),
  () => [
    at(
      850,
      BASE + 4,
      many(
        [0, 1, 2, 3, 4],
        (i) => `<path fill="${i % 2 ? '#ffd9c9' : '#ffe9dc'}" d="M${i * 48} 0V${-(i + 1) * 26}H240V0Z"/>`,
      ),
    ),
    at(
      1000,
      48,
      calendar((i, x, y) => (i < 18 ? tick(x, y) : ''), 'MOVED TODAY'),
      0.72,
    ),
    stand(790, {
      ...SPORTY,
      extra: hairClips,
      face: 'happy',
      top: ['tee', '#ffb84d'],
      bottom: ['jeans', '#6f8fe0'],
      l: ['down', shoppingBag('#8fe0b8')],
      r: ['down', shoppingBag('#ff9fc6')],
    }),
    at(
      620,
      BASE - 2,
      `<rect x="-36" y="-170" width="72" height="164" rx="6" fill="#8a8fb8"/><path stroke="#6a6f98" stroke-width="3" d="M0 -166V-10"/><rect x="-28" y="-128" width="56" height="42" rx="4" fill="#fff"/>${word(0, -110, 'LIFT', 14, DARK)}${word(0, -93, 'later', 13, '#e8566f')}`,
    ),
    says(912, 96, 'Stairs count!', 834, 118, 15),
  ],
);
