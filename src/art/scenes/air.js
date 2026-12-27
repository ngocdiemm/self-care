/* Stars, soft lights and small things floating in the air. */
const skyHtml = (count) => {
  const random = seededRandom(5);
  return Array.from({ length: count }, () => {
    const size = 3 + random() * 9;
    return sparkle(
      `left:${(random() * 100).toFixed(1)}%;top:${(random() * 46).toFixed(1)}%;width:${size.toFixed(1)}px;animation-delay:-${(random() * 5).toFixed(1)}s`,
    );
  }).join('');
};

const DRIFT = {
  glow: '<circle cx="10" cy="10" r="4"/><circle cx="10" cy="10" r="9" opacity=".3"/>',
  petal: '<path d="M10 1Q19 8 10 19 1 8 10 1Z"/>',
  snow: '<circle cx="10" cy="10" r="5"/><circle cx="3" cy="3" r="2"/>',
  bubble:
    '<circle cx="10" cy="10" r="8" fill-opacity=".25" stroke="#fff" stroke-width="1.4"/><path fill="none" stroke="#fff" stroke-width="1.6" d="M6 8Q7 5 10 5"/>',
  balloon:
    '<path d="M10 1Q17 1 17 7 17 12 10 15 3 12 3 7 3 1 10 1Z"/><path fill="none" stroke="#fff" stroke-width=".7" d="M10 15Q8 17 10 20"/>',
  love: '<path d="M10 17Q1 10 4 5 7 2 10 6 13 2 16 5 19 10 10 17Z"/>',
  note: '<path d="M7 3L17 1V14A3.2 2.6 0 1 1 15 12V5L9 6.2V16A3.2 2.6 0 1 1 7 14Z"/>',
};

/** Small things floating through the air of a place. */
const driftHtml = (place, count) => {
  const { drift } = PLACES[place];
  const random = seededRandom(41);
  return `<div class="drift ${drift}" aria-hidden="true">${Array.from(
    { length: drift === 'snow' ? count * 3 : count },
    (_, i) => {
      const seconds = 11 + random() * 10;
      return `<i style="left:${(random() * 98).toFixed(1)}%;animation-duration:${seconds.toFixed(1)}s;animation-delay:-${(random() * seconds).toFixed(1)}s"><svg class="g${i % 5}" viewBox="0 0 20 20" width="${(16 + random() * 16).toFixed()}">${DRIFT[drift]}</svg></i>`;
    },
  ).join('')}</div>`;
};

/** Soft out-of-focus lights behind the text. */
const bokehHtml = (count) => {
  const random = seededRandom(19);
  return `<div class="bokeh" aria-hidden="true">${Array.from({ length: count }, (_, i) => {
    const size = 24 + random() * 90;
    return `<i class="g${i % 5}" style="left:${(random() * 100).toFixed(1)}%;top:${(random() * 90).toFixed(1)}%;width:${size.toFixed()}px"></i>`;
  }).join('')}</div>`;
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
