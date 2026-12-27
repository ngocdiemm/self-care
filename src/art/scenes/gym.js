/* A bright gym: everybody does the same exercise, the friends in front show it. */
const dumbbellRack = `<path stroke="#5b4a72" stroke-width="8" stroke-linecap="round" d="M0 0V-110M170 0V-110M-8 -96H178M-8 -44H178"/>${many([36, 88, 140], (x) => `${at(x, -110, dumbbell, 0.85)}${at(x, -58, dumbbell, 0.85)}`)}`;
const gymBall =
  '<circle cy="-34" r="34" fill="#8fd0c0"/><path fill="none" stroke="#fff" stroke-width="3" opacity=".6" d="M-30 -48Q0 -34 30 -48M-34 -30Q0 -16 34 -30"/>';

/** A mat in perspective, for somebody who lies or stands at (x, y). */
const gymMat = (x, y, colour = '#7a6be0', w = 330) =>
  `<path fill="${colour}" d="M${x - w / 2 - 14} ${y + 14}L${x - w / 2 + 12} ${y - 14}H${x + w / 2 - 12}L${x + w / 2 + 14} ${y + 14}Z"/><path fill="none" stroke="#fff" stroke-width="2" opacity=".5" d="M${x - w / 2 + 2} ${y + 9}L${x - w / 2 + 20} ${y - 9}H${x + w / 2 - 20}L${x + w / 2 - 2} ${y + 9}Z"/>`;

/** Somebody at the back of the gym. */
const gymGuest = (i, exercise, more = {}) => {
  const { top, bottom, ...look } = someone(i);
  return athlete(
    EXERCISES[exercise],
    { ...look, top: top[1], bottom: bottom[1], ...more },
    { delay: i * 0.7 },
  );
};

const gymRoom = (behindFriends, floor = '#d9a07a') =>
  indoors({
    window: dayWindow,
    floor,
    rug: '',
    garland: false,
    behind: behindFriends,
    visitor: stand(0, someone(4, { r: ['hold', bottle] }), 1, 0).html,
    sides: [
      [500, 246, gymBall, 0.9],
      [1176, 250, pottedPlant, 1.25],
    ],
  });

/** One of the friends doing an exercise in front. top is the highest point of the head. */
const trainer = (exercise, x, look, top = 246, scale = 1) => ({
  html: at(x, BASE, athlete(EXERCISES[exercise], look), scale),
  who: look.who || 'natalie',
  spot: [x, BASE - top * scale],
});

const NATALIE_SPORT = { hair: 'pony', extra: sweatband('#8feae2') };
const SHERRY_SPORT = { who: 'sherry', extra: sweatband('#ff9fc6'), top: '#ffd166', bottom: '#3b9a92' };
const CHERYL_SPORT = { who: 'cheryl', top: '#c9a7ff', bottom: '#4a4580' };

const gymHtml = () =>
  gymRoom([
    [230, 262, gymGuest(1, 'jack'), 0.9],
    [350, 256, gymGuest(5, 'jack'), 0.9],
    [600, 252, dumbbellRack, 0.95],
    [1090, 258, gymGuest(2, 'squat'), 0.9],
  ]);

const gymCast = () => [
  gymMat(730, BASE, '#7a6be0', 170),
  gymMat(940, BASE, '#5fd0c0', 170),
  trainer('squat', 730, NATALIE_SPORT),
  trainer('squat', 940, SHERRY_SPORT),
];
