/* Stars and rhinestones. */
const STAR_PATH = 'M10 0Q11 9 20 10 11 11 10 20 9 11 0 10 9 9 10 0Z';

const sparkle = (style = '') =>
  `<svg class="sparkle" viewBox="0 0 20 20" style="${style}" aria-hidden="true"><path d="${STAR_PATH}"/></svg>`;

const skyHtml = (count) => {
  const random = seededRandom(5);
  return Array.from({ length: count }, () => {
    const size = 3 + random() * 9;
    return sparkle(
      `left:${(random() * 100).toFixed(1)}%;top:${(random() * 46).toFixed(1)}%;width:${size.toFixed(1)}px;animation-delay:-${(random() * 5).toFixed(1)}s`,
    );
  }).join('');
};

/** A short burst of rhinestones around an element. */
const burst = (element) => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const { left, top, width, height } = element.getBoundingClientRect();
  for (let i = 0; i < 18; i++) {
    const holder = document.createElement('div');
    holder.innerHTML = sparkle(
      `left:${left + width / 2}px;top:${top + height / 2}px;width:${8 + (i % 4) * 5}px`,
    );
    const star = holder.firstChild;
    star.classList.add('flying', `g${i % 5}`);
    document.body.append(star);
    const angle = (i / 18) * Math.PI * 2;
    const distance = 70 + (i % 3) * 45;
    star
      .animate(
        [
          { transform: 'translate(-50%, -50%) scale(.2)', opacity: 1 },
          {
            transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(1) rotate(90deg)`,
            opacity: 0,
          },
        ],
        { duration: 900, easing: 'cubic-bezier(.1,.7,.3,1)' },
      )
      .finished.then(() => star.remove());
  }
};
