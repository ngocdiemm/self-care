/* Perspective: things get smaller towards the horizon, where all lines meet. */
/** Outside, the horizon is far away; inside, the eyes look at the wall from the height of a face. */
const HORIZON = 160;
const EYE_LEVEL = 110;
/** The line where the floor of a room meets its back wall. */
const BACK_WALL = 238;

/** How large a person is whose feet are at y: 1 next to the friends in front, almost nothing at the horizon. */
const depth = (y) => (y - HORIZON) / 162;
const roomDepth = (y) => (y - EYE_LEVEL) / 208;

/** Things as [x, y, drawing, its size when a person is drawn at 1]: the far ones are drawn first. */
const byDepth = (things, sizeAt = depth) =>
  many(
    [...things].sort((a, b) => a[1] - b[1]),
    ([x, y, thing, size = 1]) => at(x, y, thing, +(sizeAt(y) * size).toFixed(3)),
  );
const byRoomDepth = (things) => byDepth(things, roomDepth);

/** Lines on the ground that all run to the point (x, y), from the line "from" down to our feet. */
const raysTo = (x, y, from, starts) => {
  const grow = (350 - y) / (from - y);
  return many(starts, (start) => `M${start} ${from}L${(x + (start - x) * grow).toFixed()} 350`);
};
const everyFrom = (first, last, by) =>
  Array.from({ length: Math.floor((last - first) / by) + 1 }, (_, i) => first + i * by);

/** A floor of boards (or tiles) that runs away from us, a little darker near the wall. */
const floorBoards = (colour, { top = BACK_WALL, x = 838, isTiled = false, gap = 46 } = {}) =>
  `<rect ${FULL} y="${top}" height="${360 - top}" fill="${colour}"/><path stroke="${darker(colour, 0.9)}" stroke-width="2" d="${raysTo(x, EYE_LEVEL, top, everyFrom(x - gap * 18, x + gap * 18, gap))}${
    isTiled
      ? many([0.7, 0.8, 0.94], (d) => `M${-EDGE} ${(EYE_LEVEL + 208 * d).toFixed()}H${1200 + EDGE}`)
      : ''
  }"/><rect ${FULL} y="${top}" height="8" fill="#1c1240" opacity=".16"/><rect ${FULL} y="${top + 8}" height="12" fill="#1c1240" opacity=".08"/>`;

/** A round rug on that floor. */
const rugAt = (x, y, w, colour) =>
  `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${(w * 0.092).toFixed()}" fill="${colour}"/><ellipse cx="${x}" cy="${y}" rx="${(w * 0.88).toFixed()}" ry="${(w * 0.072).toFixed()}" fill="${darker(colour, 0.95)}"/>`;

/** A wall that comes towards us from the corner at x = corner. slope() gives the height of a line on it. */
const sideWall = (corner, eyeX = 838, floorLine = BACK_WALL) => {
  const isLeft = corner < eyeX;
  const end = isLeft ? -EDGE : 1200 + EDGE;
  const slope = (x, y) => +(EYE_LEVEL + ((y - EYE_LEVEL) * (x - eyeX)) / (corner - eyeX)).toFixed(1);
  const quad = (x1, x2, top, bottom, look) =>
    `<path ${look} d="M${x1} ${slope(x1, top)}L${x2} ${slope(x2, top)}V${slope(x2, bottom)}L${x1} ${slope(x1, bottom)}Z"/>`;
  const html = `<path fill="url(#wall-shade)" opacity="${isLeft ? 0.2 : 0.13}" d="M${corner} 0V${floorLine}L${end} ${slope(end, floorLine)}V0Z"/>${quad(corner, end, floorLine - 9, floorLine, 'fill="#fff" opacity=".5"')}`;
  return { html, quad, slope };
};

/* Outside */
const parkTree = (tone) =>
  `<ellipse cx="6" cy="1" rx="44" ry="7" fill="#1f5f5a" opacity=".22"/>${tree(tone)}`;

/** A wide lawn: stripes of cut grass that run to one point far away. */
const lawn = (colour = '#57c9a0') =>
  `<rect ${FULL} y="${HORIZON + 6}" height="190" fill="${colour}"/><g fill="${darker(colour, 1.22)}" opacity=".5">${many(
    [-1900, -1420, -980, -600, -280, 20, 320, 620, 920, 1220, 1540, 1920, 2360, 2840],
    (x) => `<path d="M770 ${HORIZON + 6}L${x} 346H${x + 150}Z"/>`,
  )}</g><path fill="#a8d8e8" opacity=".34" d="M${-EDGE} 166H1700V178H${-EDGE}Z"/><path fill="#a8d8e8" opacity=".2" d="M${-EDGE} 178H1700V194H${-EDGE}Z"/>`;

/** The path starts wide at our feet and winds away. */
const windingPath = (colour = '#f9d8b8') =>
  `<path fill="${darker(colour, 0.9)}" d="M330 346C470 300 620 292 640 262 654 236 500 226 520 206 540 190 700 190 752 167L764 167C740 194 604 196 606 210 612 228 850 232 880 262 912 296 960 310 1090 346Z"/><path fill="${colour}" d="M352 346C500 300 634 290 654 262 666 236 514 224 530 206 548 191 700 190 754 167L762 167C738 192 594 196 596 210 602 230 834 234 862 262 892 296 940 312 1062 346Z"/>`;
