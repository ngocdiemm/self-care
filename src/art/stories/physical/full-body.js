/* Full body: the friends show every exercise, and two small pictures on the wall show the start and the end. */
const stepsBoard = (x, y, exercise, end = 1, look = NATALIE_SPORT, start = 0) =>
  at(
    x,
    y,
    board(
      196,
      104,
      `<path stroke="#e3d7ee" stroke-width="2" d="M98 12V92"/>${[start, end]
        .map(
          (u, i) =>
            `${at(50 + i * 98, 90, athlete(EXERCISES[exercise], look, { still: u }), 0.35)}<circle cx="${16 + i * 98}" cy="16" r="9" fill="#ff7fa8"/>${word(16 + i * 98, 20.5, String(i + 1), 12)}`,
        )
        .join('')}`,
    ),
  );

/** One exercise: [id, exercise, who shows it, height of the head, sky, what the others do, end pose, mat width]. */
const exerciseStory = (
  id,
  exercise,
  {
    look = NATALIE_SPORT,
    top = 236,
    scale = 1.05,
    end = 1,
    start = 0,
    mat = 190,
    place = 'gym',
    x = 760,
    friends = [],
    floor,
  } = {},
) =>
  story(
    id,
    place,
    () =>
      gymRoom(
        [
          [240, 262, gymGuest(1, exercise, { thing: look.thing || '' }), 0.88],
          [410, 256, gymGuest(5, exercise, { thing: look.thing || '' }), 0.88],
          ...friends,
        ],
        floor,
      ),
    () => [
      stepsBoard(918, 62, exercise, end, look, start),
      gymMat(x, BASE, '#7a6be0', mat),
      trainer(exercise, x, look, top, scale),
      coachWords(EXERCISES[exercise], 984, 32),
    ],
  );

story(
  'fb-routine',
  'gym',
  () =>
    gymRoom([
      [230, 262, gymGuest(1, 'jack'), 0.88],
      [380, 256, gymGuest(4, 'march'), 0.88],
      [1150, 256, gymGuest(2, 'jack'), 0.88],
    ]),
  () => [
    gymMat(640, BASE, '#7a6be0', 150),
    gymMat(838, BASE, '#5fd0c0', 150),
    gymMat(1030, BASE, '#ff9fc6', 180),
    trainer('squat', 648, NATALIE_SPORT, 246, 0.96),
    trainer('row', 838, { ...SHERRY_SPORT, thing: WEIGHTS }, 226, 0.96),
    trainer('lunge', 1034, CHERYL_SPORT, 246, 0.96),
  ],
);
exerciseStory('fb-warm-up', 'march', { mat: 170 });
exerciseStory('fb-squat', 'squat', { top: 244 });
exerciseStory('fb-hinge', 'hinge', { look: { ...NATALIE_SPORT, thing: WEIGHTS }, floor: '#c98a94' });
exerciseStory('fb-push-up', 'pushup', { top: 150, mat: 330, x: 735, floor: '#b88ac0' });
exerciseStory('fb-row', 'row', { look: { ...SHERRY_SPORT, thing: WEIGHTS }, top: 216, floor: '#8fa8d0' });
exerciseStory('fb-lunge', 'lunge', { look: CHERYL_SPORT, mat: 230 });
exerciseStory('fb-bridge', 'bridge', { top: 120, mat: 330, x: 745, floor: '#d9907a' });
exerciseStory('fb-bird-dog', 'birddog', {
  look: NATALIE_SPORT,
  top: 160,
  mat: 330,
  x: 740,
  floor: '#7fb8a8',
});
exerciseStory('fb-dead-bug', 'deadbug', { top: 120, mat: 330, x: 735, floor: '#a08ad0' });
exerciseStory('fb-plank', 'plank', { look: SHERRY_SPORT, top: 130, mat: 360, x: 735, floor: '#c98a6e' });
exerciseStory('fb-jumping-jack', 'jack', { mat: 170, floor: '#e0a0a8' });
exerciseStory('fb-cool-down', 'child', { top: 150, mat: 330, x: 750, place: 'studio', floor: '#8fb0a0' });
exerciseStory('fb-wall-sit', 'wallsit', {
  look: { ...NATALIE_SPORT, hair: 'bun' },
  mat: 150,
  x: 790,
  floor: '#a9b6d8',
});
exerciseStory('fb-calf-raise', 'calf', { look: SHERRY_SPORT, top: 242, mat: 170, floor: '#d8b08a' });
exerciseStory('fb-donkey-kick', 'donkey', {
  look: CHERYL_SPORT,
  top: 160,
  mat: 330,
  x: 750,
  floor: '#c79ab8',
});
exerciseStory('fb-curl', 'curl', {
  look: { ...CHERYL_SPORT, thing: WEIGHTS },
  mat: 170,
  floor: '#9cc0b0',
});
exerciseStory('fb-press', 'press', {
  look: { ...NATALIE_SPORT, thing: WEIGHTS },
  top: 250,
  scale: 0.98,
  mat: 170,
  floor: '#c9a0c8',
});
exerciseStory('fb-kickback', 'kickback', {
  look: { ...SHERRY_SPORT, thing: WEIGHTS },
  top: 216,
  floor: '#d99a90',
});
exerciseStory('fb-crunch', 'crunch', { look: SHERRY_SPORT, top: 140, mat: 330, x: 745, floor: '#8fa8c8' });
exerciseStory('fb-leg-raise', 'legraise', {
  look: CHERYL_SPORT,
  top: 120,
  mat: 350,
  x: 740,
  floor: '#c9a27a',
});
