/* How to deal with ... */
story(
  'deal-anxiety',
  'studio',
  () => park({ ground: '#5fc9a8', path: '', life: ['picnic', 'skates'] }),
  () => [
    at(724, 82, scribble('#6b5f9c'), 1.1),
    at(778, 40, scribble('#8f86b8'), 0.6),
    at(910, 40, scribble('#bdb6da'), 0.5),
    sit(838, { face: 'calm', top: ['tee', '#c9a7ff'], bottom: '#7f8fe0', arms: onHeart }, 1.08),
    says(1010, 130, 'In... 4', 900, 160, 18),
    says(1030, 184, 'Out... 6', 910, 176, 18),
    at(640, BASE, potOf('#ff8fbd', 30)),
    at(684, BASE, potOf('#ffd166', 18)),
  ],
);

story(
  'deal-overthinking',
  'roof',
  () => indoors({ floor: '#4f4480', rug: '#7f6fb8' }),
  () => [
    lie(680, 'worry', '#8f9cf0'),
    thinks(660, 80, word(0, 8, 'What if?', 14, DARK), 728, 158, '#fff', 0.95),
    thinks(800, 62, word(0, 8, 'Why me?', 14, DARK), 770, 150, '#e9e0ff', 0.95),
    thinks(938, 84, word(0, 10, '???', 24, '#8f5fd0'), 800, 170, '#ffe0ee', 0.95),
    at(1058, BASE, table(52, '#a8708c', 70)),
    at(1084, BASE - 70, at(-4, -13, openBook, 0.65)),
    badge(1072, 208, '3:00 AM', '#2f2a6b', 15),
  ],
);

story(
  'deal-comparison',
  'vanity',
  () => park({ ground: '#7fd0a8', path: '', life: ['badminton', 'dog'] }),
  () => [
    at(
      600,
      BASE,
      bigPhone(
        `${word(60, -172, 'perfect_life', 13, DARK)}<rect x="16" y="-162" width="88" height="80" rx="6" fill="#8fd6ff"/><circle cx="82" cy="-142" r="10" fill="#ffe08a"/>${at(50, -84, palm, 0.4)}${heart(28, -66, 1)}${word(68, -60, '99,999', 14, '#d9508a')}<rect x="16" y="-48" width="88" height="24" rx="6" fill="#ffc3da"/>`,
      ),
    ),
    crossMark(660, 210, 46, '#ff5f7f'),
    stand(846, {
      face: 'happy',
      hair: 'pony',
      top: ['tee', '#ffb08a'],
      isShort: true,
      bottom: ['jeans', '#7f9fe0'],
      r: ['give', wateringCan],
    }),
    at(960, BASE, potOf('#ff8fbd', 66, '#7f8cff'), 1.2),
    at(1040, BASE, potOf('#ffd166', 24, '#ff9a76'), 0.9),
    badge(1000, 170, 'my own pace', '#2f8f77', 15),
  ],
);
