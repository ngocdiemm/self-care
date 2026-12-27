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
  wallsit: {
    /* the wall behind the back */
    prop: '<path fill="#fff4e6" d="M-92 2V-226H-63V2Z"/><path fill="#e3cdbb" d="M-63 2V-226H-57V2Z"/>',
    pose: (u) => {
      const hip = [-44, mix(-97, -62, u)];
      const chest = [-44, hip[1] - LIMBS.torso];
      return {
        hip,
        chest,
        feet: [
          [10, -8],
          [2, -8],
        ],
        hands: both(mixPoint([-24, -100], [-4, -78], u)),
        head: [-41, chest[1] - 35],
        turn: 2,
      };
    },
    steps: [
      { to: 1, seconds: 1.8, cue: 'slide down the wall' },
      { to: 1, seconds: 4, cue: 'hold, breathe' },
      { to: 0, seconds: 1.8, cue: 'push up slowly' },
    ],
  },
  calf: {
    /* a chair to hold */
    prop: '<path fill="none" stroke="#b07a4e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M40 0V-126M40 -58H84V0"/>',
    pose: (u) => {
      const lift = 12 * u;
      const hip = [0, -113.5 - lift];
      const chest = leaning(hip, 2);
      const foot = (x) => [x + 6 * u, -8 - lift];
      return {
        hip,
        chest,
        feet: [foot(2), foot(-6)],
        toes: both(50 * u),
        hands: both([37, -131]),
        head: headOver(chest, 2),
        turn: 2,
      };
    },
    steps: [
      { to: 1, seconds: 1.2, cue: 'heels up' },
      { to: 1, seconds: 1, cue: 'hold' },
      { to: 0, seconds: 2, cue: 'lower slowly' },
    ],
  },
  donkey: {
    pose: (u) => {
      const t = Math.abs(u);
      const hip = [-30, -63];
      const footIn = [-82, -9];
      const knee = polar(hip, LIMBS.thigh, mix(266, 176, t));
      const footOut = polar(knee, LIMBS.shin, mix(180, 96, t));
      return {
        hip,
        chest: [28, -65],
        feet: u >= 0 ? [t ? footOut : footIn, footIn] : [footIn, footOut],
        hands: both([32, -7]),
        toes: [180, 180],
        head: [62, -70],
        turn: 50,
      };
    },
    steps: [
      { to: 1, seconds: 1.4, cue: 'push your foot up' },
      { to: 1, seconds: 0.8, cue: 'squeeze and hold' },
      { to: 0, seconds: 1.6, cue: 'come back slowly' },
      { to: -1, seconds: 1.4, cue: 'other leg' },
      { to: -1, seconds: 0.8, cue: 'squeeze and hold' },
      { to: 0, seconds: 1.6, cue: 'come back slowly' },
    ],
  },
  curl: {
    pose: (u) => {
      const hip = [0, -113.5];
      const chest = leaning(hip, 3);
      const elbow = [chest[0] + 1, chest[1] + LIMBS.upperArm];
      return {
        hip,
        chest,
        feet: [
          [6, -8],
          [-6, -8],
        ],
        hands: both(polar(elbow, LIMBS.forearm, mix(-78, 62, u))),
        head: headOver(chest, 3),
        turn: 2,
      };
    },
    steps: [
      { to: 1, seconds: 1.4, cue: 'curl up, breathe out' },
      { to: 1, seconds: 0.6, cue: 'elbows stay still' },
      { to: 0, seconds: 2.2, cue: 'lower slowly' },
    ],
  },
  press: {
    pose: (u) => {
      const hip = [0, -113.5];
      const chest = [0, hip[1] - LIMBS.torso + 2];
      const hand = (way) => mixPoint([way * 46, chest[1] - 18], [way * 41, chest[1] - 56], u);
      return {
        hip,
        chest,
        feet: [
          [-14, -8],
          [14, -8],
        ],
        hands: [hand(-1), hand(1)],
        elbows: 1,
        head: [0, chest[1] - 35],
        gap: 17,
      };
    },
    steps: [
      { to: 1, seconds: 1.4, cue: 'press up, breathe out' },
      { to: 1, seconds: 0.5, cue: 'arms long' },
      { to: 0, seconds: 2.2, cue: 'lower slowly' },
    ],
  },
  kickback: {
    pose: (u) => {
      const hip = [-26, -104];
      const chest = leaning(hip, 60);
      const elbow = polar(chest, LIMBS.upperArm, 206);
      return {
        hip,
        chest,
        feet: [
          [6, -8],
          [-6, -8],
        ],
        hands: both(polar(elbow, LIMBS.forearm, mix(-80, -156, u))),
        head: headOver(chest, 54),
        turn: 42,
      };
    },
    steps: [
      { to: 1, seconds: 1.4, cue: 'push your hands back' },
      { to: 1, seconds: 0.8, cue: 'elbows stay still' },
      { to: 0, seconds: 1.8, cue: 'come back slowly' },
    ],
  },
  crunch: {
    pose: (u) => {
      const hip = [6, -17];
      const chest = polar(hip, LIMBS.torso, 180 - 30 * u);
      const [x, y] = polar(chest, 36, 167 - 26 * u);
      return {
        hip,
        chest,
        feet: [
          [50, -8],
          [44, -8],
        ],
        hands: both([chest[0] + 62, chest[1] - mix(4, 12, u)]),
        elbows: 1,
        head: [x, y],
        turn: mix(-82, -48, u),
      };
    },
    steps: [
      { to: 1, seconds: 1.5, cue: 'shoulders up, breathe out' },
      { to: 1, seconds: 0.8, cue: 'hold' },
      { to: 0, seconds: 2, cue: 'lower slowly' },
    ],
  },
  legraise: {
    pose: (u) => {
      const hip = [-8, -17];
      const angle = mix(82, 14, u);
      return {
        hip,
        chest: [-66, -17],
        feet: [polar(hip, 104, angle), polar(hip, 104, angle + 3)],
        toes: both(-(angle + 60)),
        hands: both([-2, -7]),
        elbows: 1,
        head: [-102, -25],
        turn: -82,
      };
    },
    steps: [
      { to: 1, seconds: 2.4, cue: 'lower your legs slowly' },
      { to: 1, seconds: 0.5, cue: 'lower back stays down' },
      { to: 0, seconds: 1.8, cue: 'legs up, breathe out' },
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
