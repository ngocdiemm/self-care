/* Ways of eating. */
story('eat-choose', 'dining', diningRoom, () => [
  stand(730, {
    face: 'watch',
    top: ['knit', '#ffd166'],
    bottom: ['jeans', '#7f9fe0'],
    l: ['hip'],
    r: ['face'],
  }),
  at(
    930,
    BASE,
    signpost([
      ['fasting', 1, '#ff8fa8'],
      ['keto', -1, '#5fae9a'],
      ['more plants', 1, '#6f86d9'],
    ]),
  ),
  says(858, 44, 'What fits my life?', 762, 84),
  pet(1070),
]);

story('eat-fasting', 'dining', diningRoom, () => [
  at(546, 36, board(150, 86, `${word(75, 36, '12 hours: eat', 16, DARK)}${word(75, 62, '12 hours: rest', 16, '#a13a7e')}`)),
  at(1062, 82, clock('8 PM')),
  behind(770, { face: 'happy', hair: 'bun', top: ['hoodie', '#c9a7ff'], l: ['hold'], r: ['hold', mug] }),
  behind(930, { who: 'vilect', face: 'happy', top: ['knit', '#ffb08a'], l: ['hold'], r: ['up'] }),
  at(600, BASE, table(490, '#e8a878')),
  onTable(668, soupPot, 0.9),
  onTable(770, riceBowl('#fffaf0', '#ff9fc6')),
  onTable(850, saladBowl, 0.85),
  onTable(930, riceBowl()),
  onTable(1020, fishPlate, 0.95),
]);

story('eat-keto', 'dining', diningRoom, () => [
  behind(700, { who: 'sherry', face: 'wow', top: ['tee', '#ff9fc6'], l: ['up'], r: ['hold'] }),
  behind(930, { who: 'vilect', face: 'happy', top: ['shirt', '#8fb8ff'], l: ['hold'], r: ['hold', openBook] }),
  at(590, BASE, table(510, '#e8a878')),
  onTable(650, eggsPlate),
  onTable(746, avocado),
  onTable(780, avocado, 0.85),
  onTable(860, fishPlate),
  onTable(1000, saladBowl, 0.9),
  onTable(1064, oilBottle, 0.9),
  says(816, 44, 'Where is the rice?', 734, 84),
]);

story('eat-carbs', 'dining', diningRoom, () => [
  behind(720, { who: 'sherry', face: 'happy', top: ['knit', '#8fd0c0'], l: ['hold'], r: ['hold'] }),
  behind(970, { face: 'happy', top: ['tee', '#ffb8d2'], l: ['hold'], r: ['up'] }),
  at(590, BASE, table(510, '#e8a878')),
  onTable(642, milkTea),
  onTable(720, riceBowl('#d9b48a', '#ff8fa8')),
  onTable(830, saladBowl, 0.9),
  onTable(970, tofuPlate),
  onTable(1054, breadLoaf, 0.9),
  says(842, 44, 'Half sugar, please!', 752, 84),
]);

story('eat-mediterranean', 'dining', diningRoom, () => [
  behind(690, { who: 'cheryl', face: 'happy', top: ['knit', '#c9a7ff'], l: ['up'], r: ['hold'] }),
  behind(838, { face: 'happy', top: ['tee', '#ffd166'], l: ['hold'], r: ['hold'] }),
  behind(986, { who: 'vilect', face: 'happy', top: ['shirt', '#a9d8ff'], l: ['hold'], r: ['up'] }),
  at(590, BASE, table(510, '#7fb8d8')),
  onTable(640, breadLoaf, 0.95),
  onTable(730, saladBowl, 0.9),
  onTable(838, fishPlate, 1.15),
  onTable(918, oilBottle),
  onTable(1000, tofuPlate),
  onTable(1066, tulipVase('#fff'), 0.62),
]);

story('eat-plants', 'dining', diningRoom, () => [
  behind(740, { who: 'cheryl', face: 'happy', top: ['tee', '#8fd0a0'], l: ['hold'], r: ['up'] }),
  behind(920, { face: 'happy', hair: 'pony', top: ['knit', '#ffb08a'], l: ['hold'], r: ['hold'] }),
  at(590, BASE, table(510, '#e8a878')),
  onTable(660, tofuPlate),
  onTable(740, saladBowl),
  onTable(830, riceBowl('#d9b48a', '#8f9cf0')),
  onTable(920, saladBowl, 0.9),
  onTable(1004, avocado),
  onTable(1056, potOf('#ffd166', 14), 0.7),
  badge(1040, 74, 'Meatless Monday', '#3f9f7c', 16),
]);

story('eat-stop', 'dining', diningRoom, () => [
  at(838, BASE, sofa3('#d98aa0', 170)),
  sit(760, { who: 'cheryl', face: 'sad', top: ['hoodie', '#b7a7e8'], bottom: '#6f6a98', tilt: 6 }, 0.98, BASE - 46),
  sit(916, { face: 'calm', top: ['knit', '#ffd166'], bottom: '#7f9fe0', arms: holding(noodles), tilt: -6 }, 0.98, BASE - 46),
  says(1034, 60, 'We eat together.|No counting.', 944, 104),
  heart(838, 78, 1.3),
  pet(640),
]);
