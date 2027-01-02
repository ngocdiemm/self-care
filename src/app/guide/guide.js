/* One guide on one screen: a few steps in order, a sentence to keep, one small action and a picture. */
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5L4 12 11 19"/></svg>';
const nextArrow = () => `<svg viewBox="0 0 24 24" role="img" aria-label="${say(UI.next)}"><path d="M4 12H19.5M13 5L20 12 13 19"/></svg>`;

const tipHtml = ([name, text], i) =>
  `<li><i class="number" aria-hidden="true">${i + 1}</i><div><h2>${name}</h2><p>${text}</p></div></li>`;

const showGuide = (guide) => {
  const { id, district, group, part, index } = guide;
  const { title, why, tips, say: sentence, tonight, care } = textOf(guide);
  /* an exercise is shown first, so that you can move along while you read */
  const demo = group.isExercise ? `<div class="demo">${storyHtml(id)}</div>` : '';
  const step = part
    ? `<p class="step">${group.isExercise ? `<i>${part.index + 1}</i>` : ''}${say(part.title)}<small>${part.guides.indexOf(guide) + 1}/${part.guides.length}</small></p>`
    : '';
  const next = GUIDES[(index + 1) % GUIDES.length];
  const { place } = STORIES[id];
  const back = fill(UI.back, { place: `${say(district.title)}, ${say((group.isExercise ? group : part || group).title)}` });
  document.title = `${title} | Bling City`;
  $('#page').className = `reading ${district.id} at-${place}`;
  $('#page').innerHTML =
    `${bokehHtml(18)}${skyHtml(24)}${driftHtml(place, 10)}<main class="wrap guide" data-guide="${id}">
    <a class="back" href="#${district.id}" aria-label="${back}">${ARROW}</a>${step}
    <h1 tabindex="-1">${title}</h1><p class="why">${why}</p>${demo}
    <div class="columns"><ol class="tips">${tips.map(tipHtml).join('')}</ol>
      <aside><div class="say">${sparkle()}<small>${say(UI.sayIt)}</small><q>${sentence}</q></div>
        <div class="tonight"><small>${say(district.action || UI.tonight)}</small><p>${tonight}</p></div></aside></div>
    ${care ? `<p class="care"><b>${say(UI.help)}</b> <span>${care}</span></p>` : ''}
    <div class="actions">${MARKS.lit(guide)}${MARKS.saved(guide)}<a class="button next" href="#${next.id}">${textOf(next).title}${nextArrow()}</a></div></main>${demo ? '' : storyHtml(id)}`;
};
