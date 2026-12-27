/* People who exercise. An exercise is a function: pose(u) gives the joints for a moment of the movement,
   steps say how u changes, how long that takes and what to say. The browser draws the moments in between. */
const LIMBS = { thigh: 54, shin: 52, upperArm: 33, forearm: 33, torso: 58 };

const mix = (from, to, t) => from + (to - from) * t;
const mixPoint = ([x1, y1], [x2, y2], t) => [mix(x1, x2, t), mix(y1, y2, t)];
/** The point at a distance from another one. 0 degrees is to the right, 90 degrees is up. */
const polar = ([x, y], length, degrees) => {
  const angle = (degrees * Math.PI) / 180;
  return [x + length * Math.cos(angle), y - length * Math.sin(angle)];
};

/** Knee or elbow between two points. side (1 or -1) is the way it bends. Returns [joint, end]. */
const bend = (start, end, first, second, side) => {
  const [dx, dy] = [end[0] - start[0], end[1] - start[1]];
  const full = Math.hypot(dx, dy) || 0.01;
  const reach = Math.min(full, first + second - 0.05);
  const [ux, uy] = [dx / full, dy / full];
  const along = (first ** 2 - second ** 2 + reach ** 2) / (2 * reach);
  const out = Math.sqrt(Math.max(0, first ** 2 - along ** 2)) * side;
  return [
    [start[0] + ux * along + uy * out, start[1] + uy * along - ux * out],
    [start[0] + ux * reach, start[1] + uy * reach],
  ];
};

/** All lines of a body in one pose. near is the arm and the leg on our side. */
const bodyLines = ({
  hip,
  chest,
  feet,
  hands,
  knees = 1,
  elbows = -1,
  toes = [0, 0],
  head,
  turn = 0,
  gap = 0,
}) => {
  const lines = {
    head: [head[0], head[1], turn],
    neck: [chest, mixPoint(chest, head, 0.6)],
    torso: [chest, hip],
  };
  ['near', 'far'].forEach((side, i) => {
    const way = i ? 1 : -1;
    const from = [hip[0] + way * gap * 0.55, hip[1]];
    const shoulder = [chest[0] + way * gap, chest[1] + (gap ? 4 : 0)];
    const [knee, ankle] = bend(from, feet[i], LIMBS.thigh, LIMBS.shin, gap ? -way * 0.01 : knees);
    const [elbow, hand] = bend(
      shoulder,
      hands[i],
      LIMBS.upperArm,
      LIMBS.forearm,
      gap ? -way * elbows : elbows,
    );
    lines[`${side}Thigh`] = [from, knee];
    lines[`${side}Shin`] = [from, knee, ankle];
    lines[`${side}Shoe`] = [ankle, polar(ankle, 15, -(gap ? (i ? 0 : 180) : toes[i]))];
    lines[`${side}Arm`] = [shoulder, elbow, hand];
    lines[`${side}Sleeve`] = [shoulder, mixPoint(shoulder, elbow, 0.45)];
    lines[`${side}Hand`] = [hand, [hand[0] + 0.1, hand[1]]];
  });
  return lines;
};

const pathOf = (points) => `M${points.map((point) => point.map((n) => n.toFixed(1)).join(' ')).join('L')}`;
const smooth = (t) => t * t * (3 - 2 * t);

/** The moments of one round: [{ time from 0 to 1, u }]. */
const momentsOf = (steps) => {
  const total = steps.reduce((sum, { seconds }) => sum + seconds, 0);
  let u = steps.at(-1).to;
  let time = 0;
  const moments = [{ time: 0, u }];
  for (const { to, seconds } of steps) {
    const count = to === u ? 1 : Math.max(4, Math.round(seconds * 7));
    for (let i = 1; i <= count; i++)
      moments.push({ time: (time + (seconds * i) / count) / total, u: mix(u, to, smooth(i / count)) });
    time += seconds;
    u = to;
  }
  return { moments, total };
};

const isCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Somebody who does an exercise. look: who, face, hair, top and bottom colours, thing (in both hands).
    at: a number stops the movement at that moment, for the small pictures on the board. */
const athlete = ({ pose, steps, prop = '' }, look = {}, { still = null, delay = 0 } = {}) => {
  const {
    who = 'natalie',
    top = '#ff7f9d',
    bottom = '#4557b8',
    shoes = '#fff',
    thing = '',
    sleeves = true,
  } = look;
  const isLying = pose(0).turn < -45;
  const [skin, back, face] = WHO[who]({
    face: 'happy',
    ...look,
    ...(isLying && look.hair ? { hair: 'bun' } : {}),
  });
  /* seen from the side, the face looks to the right and the ponytail hangs behind */
  const isSideways = !pose(0).gap;
  const frozen = still ?? (isCalm() ? steps[0].to : null);
  const { moments, total } =
    frozen === null ? momentsOf(steps) : { moments: [{ time: 0, u: frozen }], total: 0 };
  const frames = moments.map(({ u }) => bodyLines(pose(u)));
  const timing = `dur="${total}s" begin="-${delay}s" repeatCount="indefinite" keyTimes="${moments.map(({ time }) => time.toFixed(4)).join(';')}"`;
  const line = (name, colour, width) => {
    const values = frames.map((frame) => pathOf(frame[name]));
    const isMoving = values.some((value) => value !== values[0]);
    return `<path fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" d="${values[0]}">${isMoving ? `<animate attributeName="d" ${timing} values="${values.join(';')}"/>` : ''}</path>`;
  };
  const carried = (points, turns, html) => {
    const place = points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`);
    const moves = place.some((value) => value !== place[0]);
    const isTurning = turns.some((value) => value !== turns[0]);
    return `<g transform="translate(${place[0]})">${moves ? `<animateTransform attributeName="transform" type="translate" ${timing} values="${place.join(';')}"/>` : ''}<g transform="rotate(${turns[0].toFixed(1)})">${isTurning ? `<animateTransform attributeName="transform" type="rotate" ${timing} values="${turns.map((n) => n.toFixed(1)).join(';')}"/>` : ''}${html}</g></g>`;
  };
  const headGroup = (html) =>
    carried(
      frames.map(({ head }) => head),
      frames.map(({ head }) => head[2]),
      `<g transform="scale(${isSideways ? -0.78 : 0.78} .78)">${html}</g>`,
    );
  const inHand = (side) =>
    thing
      ? carried(
          frames.map((frame) => frame[`${side}Hand`][0]),
          [0],
          thing,
        )
      : '';
  const arm = (side, tone) =>
    `${line(`${side}Arm`, tone(skin), 12)}${sleeves ? line(`${side}Sleeve`, tone(top), 17) : ''}${inHand(side)}${line(`${side}Hand`, tone(skin), 14)}`;
  const leg = (side, tone) =>
    `${line(`${side}Shoe`, shoes, 13)}${line(`${side}Shin`, tone(bottom), 18)}${line(`${side}Thigh`, tone(bottom), 26)}`;
  const shade = (colour) => (isSideways ? darker(colour, 0.86) : colour);
  const same = (colour) => colour;
  /* from the front the shirt covers both legs, from the side our leg is in front of it */
  const trunk = isSideways
    ? `${line('torso', top, 34)}${leg('near', same)}`
    : `${leg('near', same)}${line('torso', top, 34)}`;
  return `${prop}${headGroup(back)}${arm('far', shade)}${leg('far', shade)}${line('neck', skin, 13)}${trunk}${headGroup(face)}${arm('near', same)}`;
};

/** What to do now, in time with the movement. x is the middle; long words move left, to stay on a phone. */
const coachWords = ({ steps }, x, y) => {
  const say = (cue, colour) => {
    const half = (textUnits(sceneWords(cue)) * 17 * 0.56 + 22) / 2;
    return badge(Math.min(x, 1116 - half), y, cue, colour, 17);
  };
  const total = steps.reduce((sum, { seconds }) => sum + seconds, 0);
  if (isCalm()) return say(steps[0].cue, '#5b3fa8');
  let time = 0;
  const starts = steps.map(({ seconds }) => {
    const start = time / total;
    time += seconds;
    return start;
  });
  return steps
    .map(({ cue }, i) => {
      const times = [...new Set([0, ...starts])];
      const values = times.map((start) => (start === starts[i] ? 1 : 0));
      return `<g opacity="${i ? 0 : 1}"><animate attributeName="opacity" calcMode="discrete" dur="${total}s" repeatCount="indefinite" keyTimes="${times.map((n) => n.toFixed(4)).join(';')}" values="${values.join(';')}"/>${say(cue, ['#5b3fa8', '#c9407f', '#2f7a8f', '#b0603a'][i % 4])}</g>`;
    })
    .join('');
};
