/* The guides of one group, and the guides that were saved. */
const HEART =
  '<svg class="heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.5 3 12 3 8.8A4.8 4.8 0 0 1 12 6.5 4.8 4.8 0 0 1 21 8.8C21 12 19 15.5 12 20.5Z"/></svg>';

const CHEVRON = {
  left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5L8 12 15 19"/></svg>',
  right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5L16 12 9 19"/></svg>',
};

const cardHtml = (guide, i, isNumbered) =>
  `<li><a class="card g${i % 5}${isLit(guide) ? ' lit' : ''}" href="#${guide.id}"><b>${isNumbered ? `<i class="number">${i + 1}</i>` : ''}${textOf(guide).title}</b>
    <span class="marks">${isSaved(guide) ? HEART : ''}<span class="pane" role="img" aria-label="${say(isLit(guide) ? UI.windowLit : UI.windowDark)}"></span></span></a></li>`;

/** Two rows of five on a wide screen, so that the picture below stays in sight. */
const PAGE_SIZE = 10;
const pageOf = (guides, guide) => Math.floor(guides.indexOf(guide) / PAGE_SIZE);

const pagerHtml = (key, page, count) => {
  const button = (to, label, name, state = '') =>
    `<button data-list="${key}" data-page="${to}" aria-label="${name}"${state}>${label}</button>`;
  const numbers = Array.from({ length: count }, (_, i) =>
    button(i, i + 1, fill(UI.page, { page: i + 1, all: count }), i === page ? ' aria-current="page"' : ''),
  );
  return `<nav class="pager" aria-label="${say(UI.pages)}">${button(page - 1, CHEVRON.left, say(UI.pageBefore), page ? '' : ' disabled')}${numbers.join('')}${button(page + 1, CHEVRON.right, say(UI.pageAfter), page < count - 1 ? '' : ' disabled')}</nav>`;
};

/** One page of a list. The key says which list it is, so that each one remembers its own page. */
const cardsHtml = (key, guides, isNumbered = false) => {
  const count = Math.ceil(guides.length / PAGE_SIZE);
  const page = Math.min(home.pages[key] || 0, count - 1);
  const first = page * PAGE_SIZE;
  const cards = guides
    .slice(first, first + PAGE_SIZE)
    .map((guide, i) => cardHtml(guide, first + i, isNumbered));
  const isPaged = count > 1;
  return `<ul class="cards${isPaged ? ' paged' : ''}">${cards.join('')}</ul>${isPaged ? pagerHtml(key, page, count) : ''}`;
};

const headHtml = (title, blurb, tabs = '') =>
  `<div class="panel-head"><div><h2>${say(title)}</h2><p>${say(blurb)}</p></div>${tabs}</div>`;

const districtHtml = (district) => {
  const group = openGroup(district);
  const part = openPart(group);
  const head = headHtml(district.title, district.blurb, groupTabsHtml(district, group));
  const cards = part
    ? partTabsHtml(group, part) + cardsHtml(part.id, part.guides, group.isExercise)
    : cardsHtml(group.id, group.guides);
  return head + cards;
};

const savedHtml = () => {
  const guides = GUIDES.filter(isSaved);
  return (
    headHtml(UI.saved, UI.savedBlurb) +
    (guides.length ? cardsHtml(SAVED, guides) : `<p class="empty">${say(UI.savedEmpty)}</p>`)
  );
};
