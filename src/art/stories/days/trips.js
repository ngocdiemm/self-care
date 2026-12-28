/* Trips: Guangzhou and Japan. */
story('trip-gz-plan', 'guangzhou', oldGuangzhou, () => [
  at(960, BASE + 4, bigPhone(`${tick(60, -150)}${lines(34, -128, 52, 2)}<rect x="30" y="-96" width="60" height="26" rx="8" fill="#5b8fe8"/>${word(60, -78, 'PAY', 14)}${coin(60, -46)}`), 0.92),
  stand(800, { face: 'happy', top: ['knit', '#ff9a76'], bottom: ['wide', '#fff0e4'], l: ['down'], r: ['out'] }),
  at(690, BASE, suitcase, 1.15),
  says(716, 84, 'passport, phone,|power bank', 772, 122),
]);

story('trip-gz-days', 'guangzhou', oldGuangzhou, () => [
  stand(730, { who: 'cheryl', face: 'happy', top: ['knit', '#c9a7ff'], bottom: ['skirt', '#7f6fd0'], l: ['down'], r: ['hold', openBook] }),
  stand(850, { face: 'happy', extra: sunHat, top: ['tee', '#ff7fa8'], bottom: ['dress', '#ff7fa8'], isShort: true, l: ['down'], r: ['up'] }),
  at(1000, BASE, signpost([
    ['old streets', 1, '#e8707f'],
    ['tea', -1, '#3f9f8f'],
    ['river', 1, '#5b6fc0'],
  ])),
]);

story(
  'trip-gz-eat',
  'guangzhou',
  () => indoors({ window: cityWindow, at: [170], floor: '#a8584f', rug: '#ffd9a8', behind: cafeGuests() }),
  () => [
    many([640, 838, 1036], (x, i) => at(x, 56, lantern(i % 2 ? '#ffb84d' : '#e8485f'), 1)),
    behind(700, { who: 'sherry', face: 'happy', top: ['tee', '#8fe0c8'], isShort: true, l: ['up'], r: ['hold'] }),
    behind(838, { face: 'happy', top: ['qipao', '#e8485f'], isShort: true, l: ['hold'], r: ['hold'] }),
    behind(976, { who: 'vilect', face: 'happy', top: ['shirt', '#a9d8ff'], l: ['hold'], r: ['hold', mug] }),
    at(610, BASE, table(456, '#e8a070')),
    at(676, BASE - 92, dimSum(2)),
    at(764, BASE - 92, dimSum(1)),
    at(850, BASE - 92, teaPot, 0.95),
    at(934, BASE - 92, dimSum(3)),
    at(1020, BASE - 92, at(0, -12, mug)),
  ],
);

story('trip-gz-old', 'guangzhou', oldGuangzhou, () => [
  stand(760, { face: 'happy', top: ['qipao', '#8fc8b8'], bottom: ['qipao', '#4f9f8f'], shoes: '#ffd166', isShort: true, l: ['heart'], r: ['down'] }),
  stand(920, { who: 'sherry', face: 'happy', top: ['tee', '#ffd166'], bottom: ['shorts', '#6f8fe0'], isShort: true, l: ['hold', phone], r: ['up'] }),
  pet(1030),
  says(1046, 74, 'one more photo!', 962, 108),
]);

story('trip-gz-river', 'guangzhou', pearlRiver, () => [
  stand(730, { who: 'vilect', face: 'happy', top: ['shirt', '#8fe0c8'], bottom: ['trousers', '#3f3566'], l: ['down'], r: ['out'] }),
  stand(850, { face: 'happy', top: ['tee', '#ffd166'], bottom: ['dress', '#ffd166'], isShort: true, l: ['down'], r: ['up'] }),
  pet(950),
]);

story('trip-jp-plan', 'japan', shrine, () => [
  stand(780, { face: 'happy', top: ['blazer', '#ff9a76'], bottom: ['jeans', '#6f8fd8'], l: ['down'], r: ['hold', openBook] }),
  at(690, BASE, suitcase, 1.15),
  at(880, 128, `<path stroke="#a8643f" stroke-width="8" d="M30 90V190M150 90V190"/>${board(180, 112, many(['1 book rooms', '2 train card', '3 some cash'], (text, i) => word(90, 34 + i * 30, text, 17, DARK)), '#fff', '#c9705f')}`),
]);

story('trip-jp-route', 'japan', trainStation, () => [
  stand(720, { who: 'vilect', face: 'happy', top: ['hoodie', '#8fa8ff'], bottom: ['trousers', '#4a4560'], l: ['down'], r: ['out'] }),
  stand(840, { face: 'happy', top: ['knit', '#ffd166'], bottom: ['wide', '#c9407f'], l: ['down'], r: ['up'] }),
  at(620, BASE, suitcase, 1.1),
  at(1010, BASE + 4, signpost([
    ['TOKYO', 1, '#e8707f'],
    ['KYOTO', -1, '#3f9f8f'],
    ['OSAKA', 1, '#5b6fc0'],
  ])),
]);

story('trip-jp-eat', 'japan', kyotoStreet, () => [
  behind(710, { face: 'happy', top: ['knit', '#ff9fc6'], l: ['hold'], r: ['hold'] }),
  behind(846, { who: 'sherry', face: 'happy', top: ['hoodie', '#ffd166'], l: ['up'], r: ['hold'] }),
  behind(982, { who: 'cheryl', face: 'happy', top: ['knit', '#8fe0c8'], l: ['hold'], r: ['hold', mug] }),
  at(610, BASE, table(456, '#d9a066')),
  at(700, BASE - 92, noodles),
  at(836, BASE - 92, noodles),
  at(960, BASE - 92, noodles),
]);

story('trip-jp-manners', 'japan', kyotoStreet, () => [
  stand(740, { who: 'cheryl', face: 'soft', ...yukata('#8fa8ff'), isShort: true, l: ['down'], r: ['down'] }),
  stand(870, { face: 'happy', top: ['knit', '#ff8fb0'], bottom: ['wide', '#4a5a9f'], l: ['down'], r: ['down'] }),
  says(990, 80, 'quiet voices,|kind steps', 906, 112),
]);

story('trip-jp-onsen', 'japan', hotSpring, () => [
  stand(760, { face: 'happy', ...yukata('#ff8fb0'), isShort: true, l: ['down'], r: ['hold', mug] }, 0.98, BASE + 6),
  stand(884, { who: 'sherry', face: 'happy', ...yukata('#8fd0c0'), isShort: true, l: ['up'], r: ['down'] }, 0.98, BASE + 6),
  pet(990, BASE + 6),
  badge(1040, 60, 'wash first', '#4a5fae', 17),
]);

story('trip-jp-seasons', 'japan', shrine, () => [
  stand(760, { face: 'happy', ...yukata('#c9a7ff'), isShort: true, l: ['heart'], r: ['down'] }),
  stand(884, { who: 'vilect', face: 'happy', top: ['knit', '#8fd0c0'], bottom: ['trousers', '#5b4a72'], l: ['down'], r: ['up'] }),
  badge(990, 60, 'spring', '#c9407f', 17),
]);
