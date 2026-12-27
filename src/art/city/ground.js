/* Where the city stands, and the buildings far away. */
const GROUND = 432;

const STREET = 494;

const farBuildings = (seed, ground, minHeight, maxHeight, className) => {
  const random = seededRandom(seed);
  let html = '';
  for (let x = -EDGE; x < 1200 + EDGE;) {
    const width = 38 + random() * 52;
    const height = minHeight + random() * (maxHeight - minHeight);
    const top = ground - height;
    html += `<rect class="tone${Math.floor(random() * 4)}" x="${x.toFixed()}" y="${top.toFixed()}" width="${width.toFixed()}" height="${height.toFixed()}" rx="3"/>`;
    if (random() > 0.7)
      html += `<path class="antenna" d="M${(x + width / 2).toFixed()} ${top.toFixed()}v-22"/>`;
    for (let wx = x + 8; wx < x + width - 9; wx += 11)
      for (let wy = top + 10; wy < ground - 14; wy += 15)
        if (random() > 0.55)
          html += `<rect class="dot g${Math.floor(random() * 5)}" x="${wx.toFixed()}" y="${wy.toFixed()}" width="5" height="7"/>`;
    x += width + random() * 8;
  }
  return `<g class="${className}">${html}</g>`;
};
