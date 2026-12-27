/* Street lamps, cables of bulbs, lanterns and fireworks. */
/** A cable of bulbs hanging from one point to another. */
const lightString = (x1, y1, x2, y2, sag = 26) => {
  const count = Math.round(Math.hypot(x2 - x1, y2 - y1) / 17);
  const bulbs = Array.from({ length: count - 1 }, (_, i) => {
    const t = (i + 1) / count;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t + sag * 4 * t * (1 - t) * 0.5;
    return `<circle class="bulb g${i % 5} b${i % 3}" cx="${x.toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="3.4"/>`;
  }).join('');
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2 + sag;
  return `<path class="cable" d="M${x1} ${y1}Q${midX} ${midY} ${x2} ${y2}"/>${bulbs}`;
};

const lamp = (height = 120) =>
  `<circle class="halo" cx="0" cy="${-height}" r="34"/><path class="pole" d="M0 0V${-height + 8}M-7 0H7"/><circle class="globe" cx="0" cy="${-height}" r="9"/>`;

const lampRow = (xs, y, height) =>
  many(
    xs,
    (x, i) =>
      (xs[i + 1] ? lightString(x, y - height + 6, xs[i + 1], y - height + 6, 30) : '') +
      at(x, y, lamp(height)),
  );

const lantern = (colour = '#e8485f') =>
  `<path stroke="#ffd166" stroke-width="2.500" d="M0 -40V-24M0 20V38"/><ellipse rx="22" ry="22" fill="${colour}"/><path fill="none" stroke="#fff" stroke-width="2" opacity=".4" d="M-9 -20Q-16 0 -9 20M9 -20Q16 0 9 20"/><path fill="#ffd166" d="M-11 -25H11V-19H-11ZM-11 19H11V25H-11Z"/>`;

const starLantern = `<path stroke="#a8643f" stroke-width="3" stroke-linecap="round" d="M0 0V-34"/><circle cy="-56" r="30" fill="#ffd166" opacity=".3"/>${star(0, -56, 25, '#ff6f6f')}${star(0, -56, 12, '#ffef9f')}`;

const firework = (x, y, r) =>
  at(
    x,
    y,
    `<g class="b${Math.round(x) % 3}">${Array.from({ length: 12 }, (_, i) => {
      const [dx, dy] = [Math.cos((i * Math.PI) / 6), Math.sin((i * Math.PI) / 6)];
      const colour = ['#ffdf9e', '#ff9fc6', '#8feae2'][i % 3];
      return `<path stroke="${colour}" stroke-width="4" stroke-linecap="round" d="M${(dx * r * 0.4).toFixed(1)} ${(dy * r * 0.4).toFixed(1)}L${(dx * r * 0.8).toFixed(1)} ${(dy * r * 0.8).toFixed(1)}"/><circle cx="${(dx * r).toFixed(1)}" cy="${(dy * r).toFixed(1)}" r="3.500" fill="${colour}"/>`;
    }).join('')}</g>`,
  );
