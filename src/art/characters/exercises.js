/* The exercises. The ground is y = 0, people look to the right. u runs from 0 (start) to 1 (end of the movement);
   exercises with two sides use -1 for the other side. */
const both = (point) => [point, point];
const leaning = (hip, degrees) => polar(hip, LIMBS.torso, 90 - degrees);
const headOver = (chest, degrees, length = 35) => polar(chest, length, 90 - degrees);

const EXERCISES = {
  march: {
    pose: (u) => {
      const [near, far] = [Math.max(0, u), Math.max(0, -u)];
      const hip = [0, -113.5];
      const chest = leaning(hip, 3);
      const foot = (t, x) => mixPoint([x, -8], [28, -58], t);
      const hand = (t) => mixPoint([chest[0] - 16, chest[1] + 56], [chest[0] + 40, chest[1] + 14], t);
      return {
        hip,
        chest,
        feet: [foot(near, 2), foot(far, -4)],
        hands: [hand(0.3 + far * 0.7 - near * 0.3), hand(0.3 + near * 0.7 - far * 0.3)],
        head: headOver(chest, 3),
        turn: 2,
        toes: [near * 20, far * 20],
      };
    },
    steps: [
      { to: 1, seconds: 0.7, cue: 'lift one knee' },
      { to: -1, seconds: 0.9, cue: 'and the other' },
      { to: 0, seconds: 0.5, cue: 'swing your arms' },
    ],
  },
  squat: {
    pose: (u) => {
      const hip = [-36 * u, -113.5 + 49 * u];
      const chest = leaning(hip, 3 + 35 * u);
      return {
        hip,
        chest,
        feet: [
          [6, -8],
          [-6, -8],
        ],
        hands: both([chest[0] + mix(12, 62, u), chest[1] + mix(60, 8, u)]),
        head: headOver(chest, 3 + 16 * u),
        turn: 10 * u,
      };
    },
    steps: [
      { to: 1, seconds: 2.4, cue: 'sit back, breathe in' },
      { to: 1, seconds: 0.7, cue: 'hold' },
      { to: 0, seconds: 1.4, cue: 'push the floor, breathe out' },
      { to: 0, seconds: 0.6, cue: 'stand tall' },
    ],
  },
  lunge: {
    pose: (u) => {
      const t = Math.abs(u);
      const hip = [4 - 14 * t, -113.5 + 47 * t];
      const chest = leaning(hip, 3 + 5 * t);
      const front = [mix(4, 24, t), -8];
      const back = [mix(4, -66, t), mix(-8, -15, t)];
      return {
        hip,
        chest,
        feet: u >= 0 ? [front, back] : [back, front],
        toes: u >= 0 ? [0, 50 * t] : [50 * t, 0],
        hands: both([hip[0] + 13, hip[1] - 12]),
        head: headOver(chest, 4),
        turn: 2,
      };
    },
    steps: [
      { to: 1, seconds: 1.9, cue: 'step back, go down' },
      { to: 0, seconds: 1.4, cue: 'push through the front heel' },
      { to: -1, seconds: 1.9, cue: 'other leg' },
      { to: 0, seconds: 1.4, cue: 'stand tall' },
    ],
  },
  bridge: {
    pose: (u) => {
      const chest = [-52, -17];
      const hip = polar(chest, LIMBS.torso, 34 * u);
      return {
        hip,
        chest,
        feet: [
          [44, -8],
          [38, -8],
        ],
        knees: 1,
        hands: both([12, -7]),
        elbows: 1,
        head: [-88, -25],
        turn: -82,
      };
    },
    steps: [
      { to: 1, seconds: 1.6, cue: 'lift your hips, breathe out' },
      { to: 1, seconds: 1.4, cue: 'squeeze and hold' },
      { to: 0, seconds: 2, cue: 'lower slowly' },
      { to: 0, seconds: 0.5, cue: 'rest' },
    ],
  },
  hinge: {
    pose: (u) => {
      const hip = [-28 * u, -113.5 + 10 * u];
      const lean = 3 + 65 * u;
      const chest = leaning(hip, lean);
      return {
        hip,
        chest,
        feet: [
          [6, -8],
          [-6, -8],
        ],
        hands: both([chest[0] + mix(12, 0, u), chest[1] + 65]),
        head: headOver(chest, lean - 8 * u),
        turn: 46 * u,
      };
    },
    steps: [
      { to: 1, seconds: 2.4, cue: 'hips back, back flat' },
      { to: 1, seconds: 0.5, cue: 'feel the stretch' },
      { to: 0, seconds: 1.5, cue: 'stand up, squeeze' },
      { to: 0, seconds: 0.5, cue: 'breathe' },
    ],
  },
  pushup: {
    pose: (u) => {
      const knee = [-62, -14];
      const slope = mix(33, 10, u);
      const chest = polar(knee, LIMBS.thigh + LIMBS.torso, slope);
      return {
        hip: polar(knee, LIMBS.thigh, slope),
        chest,
        feet: [
          [-106, -40],
          [-102, -34],
        ],
        toes: [200, 200],
        hands: both([44, -7]),
        head: polar(chest, 36, slope - 4),
        turn: 58,
      };
    },
    steps: [
      { to: 1, seconds: 2.2, cue: 'lower slowly, breathe in' },
      { to: 1, seconds: 0.4, cue: 'hold' },
      { to: 0, seconds: 1.3, cue: 'push up, breathe out' },
      { to: 0, seconds: 0.5, cue: 'body in one line' },
    ],
  },
  row: {
    pose: (u) => {
      const hip = [-26, -104];
      const chest = leaning(hip, 60);
      return {
        hip,
        chest,
        feet: [
          [6, -8],
          [-6, -8],
        ],
        hands: both(mixPoint([chest[0] + 2, chest[1] + 63], [chest[0] - 24, chest[1] + 32], u)),
        head: headOver(chest, 54),
        turn: 42,
      };
    },
    steps: [
      { to: 1, seconds: 1.3, cue: 'elbows back, breathe out' },
      { to: 1, seconds: 0.8, cue: 'squeeze your back' },
      { to: 0, seconds: 2, cue: 'lower slowly' },
    ],
  },
  birddog: {
    pose: (u) => {
      const t = Math.abs(u);
      const [hip, chest] = [
        [-30, -63],
        [28, -65],
      ];
      const [footIn, footOut] = [[-82, -9], mixPoint([-82, -9], [-134, -70], t)];
      const [handIn, handOut] = [[32, -7], mixPoint([32, -7], [84, -98], t)];
      return {
        hip,
        chest,
        feet: u >= 0 ? [footIn, footOut] : [footOut, footIn],
        hands: u >= 0 ? [handOut, handIn] : [handIn, handOut],
        toes: [180, 180],
        head: [62, -70],
        turn: 50,
      };
    },
    steps: [
      { to: 1, seconds: 1.6, cue: 'reach long' },
      { to: 1, seconds: 1.2, cue: 'hold, hips level' },
      { to: 0, seconds: 1.4, cue: 'come back slowly' },
      { to: -1, seconds: 1.6, cue: 'other side' },
      { to: -1, seconds: 1.2, cue: 'hold, breathe' },
      { to: 0, seconds: 1.4, cue: 'and back' },
    ],
  },
  deadbug: {
    pose: (u) => {
      const t = Math.abs(u);
      const [hip, chest] = [
        [18, -18],
        [-40, -18],
      ];
      const [footIn, footOut] = [[74, -70], mixPoint([74, -70], [120, -24], t)];
      const [handIn, handOut] = [[-34, -82], polar(chest, 65, mix(85, 142, t))];
      return {
        hip,
        chest,
        feet: u >= 0 ? [footIn, footOut] : [footOut, footIn],
        hands: u >= 0 ? [handOut, handIn] : [handIn, handOut],
        toes: [-60, -60],
        head: [-76, -25],
        turn: -82,
      };
    },
    steps: [
      { to: 1, seconds: 2, cue: 'opposite arm and leg out' },
      { to: 0, seconds: 1.6, cue: 'back to the middle' },
      { to: -1, seconds: 2, cue: 'other side' },
      { to: 0, seconds: 1.6, cue: 'lower back stays down' },
    ],
  },
  plank: {
    pose: (u) => {
      const chest = [46, -44 - u];
      const ankle = [-119.5, -17];
      const hip = mixPoint(chest, ankle, LIMBS.torso / 164);
      return {
        hip: [hip[0], hip[1] - 2 * u],
        chest,
        feet: [ankle, [-114, -17]],
        toes: [70, 70],
        hands: both([77, -7]),
        elbows: -1,
        head: [81, -53 - u],
        turn: 56,
      };
    },
    steps: [
      { to: 1, seconds: 2, cue: 'belly tight, breathe in' },
      { to: 0, seconds: 2, cue: 'breathe out, stay long' },
    ],
  },
  jack: {
    pose: (u) => {
      const jump = Math.sin(Math.PI * Math.min(1, Math.max(0, u))) * 9;
      const wide = mix(9, 46, u);
      const hip = [0, mix(-113.5, -105, u) - jump];
      const chest = [0, hip[1] - LIMBS.torso + 2];
      const arm = (way) =>
        polar([way * 17, chest[1] + 4], 65.9, way > 0 ? mix(-76, 60, u) : 180 - mix(-76, 60, u));
      return {
        hip,
        chest,
        feet: [
          [-wide, -8 - jump],
          [wide, -8 - jump],
        ],
        hands: [arm(-1), arm(1)],
        head: [0, chest[1] - 35],
        gap: 17,
      };
    },
    steps: [
      { to: 1, seconds: 0.6, cue: 'jump out' },
      { to: 0, seconds: 0.6, cue: 'jump in' },
    ],
  },
  child: {
    pose: (u) => {
      const knee = [-34, -10];
      const hip = polar(knee, LIMBS.thigh, mix(88, 152, u));
      const chest = polar(hip, LIMBS.torso, mix(3, -1, u));
      return {
        hip,
        chest,
        feet: both([-85, -10]),
        toes: [180, 180],
        hands: both([36, -7]),
        head: [chest[0] + mix(34, 35, u), chest[1] + mix(-12, -2, u)],
        turn: mix(50, 72, u),
      };
    },
    steps: [
      { to: 1, seconds: 3, cue: 'hips to your heels, breathe out' },
      { to: 1, seconds: 4, cue: 'stay and breathe slowly' },
      { to: 0, seconds: 2.5, cue: 'come back up' },
    ],
  },
};
