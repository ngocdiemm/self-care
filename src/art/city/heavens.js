/* What hangs in the sky of each place. */
/* What hangs in the sky of each place */
const balloon = (x, y, scale) =>
  at(
    x,
    y,
    '<path fill="#ff7fb2" d="M0 0Q-42 -34 -42 -62A42 42 0 0 1 42 -62Q42 -34 0 0Z"/><path fill="#ffdf9e" d="M0 0Q-18 -34 -18 -62A18 42 0 0 1 18 -62Q18 -34 0 0Z"/><path fill="none" stroke="#fff6ee" stroke-width="2" d="M-8 -6L-7 14M8 -6L7 14"/><path fill="#a8643f" d="M-10 14H10L8 28H-8Z"/>',
    scale,
  );

const disc = (className, y, r) =>
  `<circle class="${className}-glow" cx="506" cy="${y}" r="${r * 2}"/><circle class="${className}" cx="506" cy="${y}" r="${r}"/>`;

const HEAVENS = {
  library: disc('sun', 120, 34) + balloon(590, 130, 0.55),
  savings: disc('sun', 96, 30),
  closet: disc('sun', 110, 32),
  gym: disc('sun', 110, 34),
  room: disc('moon', 84, 27),
  cinema: disc('sun', 150, 40),
  vanity: disc('moon', 70, 32),
  winter: disc('moon', 84, 32),
  studio: disc('sun', 120, 36),
  roof: disc('moon', 70, 36),
  ride: disc('sun', 170, 44),
  sea: '<circle class="moon-glow" cx="506" cy="84" r="52"/><path class="moon" d="M514 54A31 31 0 1 0 536 98 27 27 0 0 1 514 54Z"/>',
  park: disc('sun', 96, 30) + balloon(590, 130, 0.55) + balloon(1150, 120, 0.7),
  kitchen: disc('moon', 84, 27),
  picnic: disc('sun', 110, 34) + balloon(590, 130, 0.55),
  office: disc('sun', 150, 34),
  family: disc('moon', 84, 30),
  square: disc('moon', 80, 30) + firework(420, 130, 46) + firework(612, 70, 34) + firework(1090, 110, 50),
};
