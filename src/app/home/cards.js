/* The guides of one group, and the guides that were saved. */
const HEART =
  '<svg class="heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.5 3 12 3 8.8A4.8 4.8 0 0 1 12 6.5 4.8 4.8 0 0 1 21 8.8C21 12 19 15.5 12 20.5Z"/></svg>';

const cardHtml = (guide, i, isNumbered) =>
  `<li><a class="card g${i % 5}${isLit(guide) ? ' lit' : ''}" href="#${guide.id}"><b>${isNumbered ? `<i class="number">${i + 1}</i>` : ''}${textOf(guide).title}</b>
    <span class="marks">${isSaved(guide) ? HEART : ''}<span class="pane" role="img" aria-label="${say(isLit(guide) ? UI.windowLit : UI.windowDark)}"></span></span></a></li>`;

const cardsHtml = (guides, isNumbered = false) =>
  `<ul class="cards">${guides.map((guide, i) => cardHtml(guide, i, isNumbered)).join('')}</ul>`;

const headHtml = (title, blurb, tabs = '') =>
  `<div class="panel-head"><div><h2>${say(title)}</h2><p>${say(blurb)}</p></div>${tabs}</div>`;

const districtHtml = (district) => {
  const group = openGroup(district);
  const part = openPart(group);
  const head = headHtml(district.title, district.blurb, groupTabsHtml(district, group));
  const cards = part
    ? partTabsHtml(group, part) + cardsHtml(part.guides, group.isExercise)
    : cardsHtml(group.guides);
  return head + cards + circleHtml(topicOf(group, part));
};

const savedHtml = () => {
  const guides = GUIDES.filter(isSaved);
  return (
    headHtml(UI.saved, UI.savedBlurb) +
    (guides.length ? cardsHtml(guides) : `<p class="empty">${say(UI.savedEmpty)}</p>`)
  );
};
