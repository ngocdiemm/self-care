/* Under the guides of a topic the friends talk to each other about it. The visitor listens, then takes a side. */
const circle = { topic: null, stage: 0, side: null };
const FIRST_LINES = 3;

const circleLineHtml = ([who, text], i) =>
  `<li class="${i % 2 ? 'right' : ''}"><button data-talk="${who}" aria-label="${say(TALK.invite)} ${FRIENDS[who].name}">${portraitHtml(who)}</button><div><b>${FRIENDS[who].name}</b><p>${say(text)}</p></div></li>`;

const circleBodyHtml = () => {
  const { about, lines, sides, guides } = CIRCLES[circle.topic];
  const isOpen = circle.stage > 0;
  const side = circle.side === null ? null : sides[circle.side];
  const heard = isOpen ? lines : lines.slice(0, FIRST_LINES);
  const answer = side
    ? `<li class="mine"><p><span class="unseen">${say(TALK.you)}: </span>${say(side[0])}</p></li>${circleLineHtml([side[1], side[2]], 0)}`
    : '';
  const choices = isOpen
    ? side
      ? ''
      : `<p class="ask">${say(TALK.side)}</p>${sides.map(([words], i) => `<button data-side="${i}">${say(words)}</button>`).join('')}`
    : `<button data-listen>${say(TALK.listen)}</button>`;
  return `<h3><small>${say(TALK.circle)}</small>${say(about)}</h3><ol aria-live="polite">${heard.map(circleLineHtml).join('')}${answer}</ol>
    <div class="choices">${choices}</div>${isOpen ? `<div class="circle-guides">${guides.map(guideLinkHtml).join('')}</div>` : ''}`;
};

const circleHtml = (topic) => {
  if (!CIRCLES[topic]) return '';
  if (circle.topic !== topic) Object.assign(circle, { topic, stage: 0, side: null });
  return `<section class="circle">${circleBodyHtml()}</section>`;
};

document.addEventListener('click', ({ target }) => {
  const side = target.closest('[data-side]');
  if (!side && !target.closest('[data-listen]')) return;
  if (side) circle.side = Number(side.dataset.side);
  else circle.stage = 1;
  const box = $('.circle');
  box.innerHTML = circleBodyHtml();
  const next = $('.choices button', box) || $('.circle-guides a', box);
  next.focus({ preventScroll: true });
});
