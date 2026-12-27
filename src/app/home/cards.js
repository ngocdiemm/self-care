/* The guides of one group, and the guides that were saved. */
const HEART =
  '<svg class="heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.5 3 12 3 8.8A4.8 4.8 0 0 1 12 6.5 4.8 4.8 0 0 1 21 8.8C21 12 19 15.5 12 20.5Z"/></svg>';

const cardHtml = (guide, i) =>
  `<li><a class="card g${i % 5}${isLit(guide) ? ' lit' : ''}" href="#${guide.id}"><b>${textOf(guide).title}</b>
    <span class="marks">${isSaved(guide) ? HEART : ''}<span class="pane" role="img" aria-label="${say(isLit(guide) ? UI.windowLit : UI.windowDark)}"></span></span></a></li>`;

const cardsHtml = (guides) => `<ul class="cards">${guides.map(cardHtml).join('')}</ul>`;

const headHtml = (title, blurb, tabs = '') =>
  `<div class="panel-head"><div><h2>${say(title)}</h2><p>${say(blurb)}</p></div>${tabs}</div>`;

const districtHtml = (district) => {
  const open = district.groups[home.groups[district.id] || 0];
  return headHtml(district.title, district.blurb, groupTabsHtml(district, open)) + cardsHtml(open.guides);
};

const savedHtml = () => {
  const guides = GUIDES.filter(isSaved);
  return (
    headHtml(UI.saved, UI.savedBlurb) +
    (guides.length ? cardsHtml(guides) : `<p class="empty">${say(UI.savedEmpty)}</p>`)
  );
};
