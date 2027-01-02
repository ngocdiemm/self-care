/* Rows of tabs: the districts, the groups of the open district, and the parts of a group: steps in order, or places. */
const SAVED = 'saved';
const home = { tab: 'mental', groups: {}, parts: {}, pages: {} };
const openGroup = (district) => district.groups[home.groups[district.id] || 0];
const openPart = (group) => group.parts?.[home.parts[group.id] || 0];

const tabHtml = (row, id, selected, label) =>
  `<button role="tab" data-group="${row}" data-tab="${id}" aria-selected="${selected}" tabindex="${selected ? 0 : -1}">${label}</button>`;

const navHtml = () => {
  const tabs = DISTRICTS.map((district) => {
    const guides = guidesOf(district);
    const count = fill(UI.lit, { lit: countLit(guides), all: guides.length });
    return tabHtml(
      'district',
      district.id,
      home.tab === district.id,
      `<b>${say(district.title)}</b><small>${count}</small>`,
    );
  });
  const kept = fill(UI.kept, { all: GUIDES.filter(isSaved).length });
  const saved = tabHtml(SAVED, SAVED, home.tab === SAVED, `<b>${say(UI.saved)}</b><small>${kept}</small>`);
  return `<nav class="districts"><div class="wrap" role="tablist" aria-label="${say(UI.districts)}">${tabs.join('')}${saved}</div></nav>`;
};

/** A district with one group needs no second row of tabs. */
const groupTabsHtml = (district, open) =>
  district.groups.length < 2 ? '' : `<div class="groups" role="tablist" aria-label="${say(UI.topics)}">${district.groups.map((group) => tabHtml('group', group.index, group === open, say(group.title))).join('')}</div>`;

const partTabsHtml = (group, open) =>
  `<div class="parts" role="tablist" aria-label="${say(group.title)}">${group.parts.map((part) => tabHtml('part', part.index, part === open, `${group.isExercise ? `<i>${part.index + 1}</i>` : ''}<span>${say(part.title)}</span>`)).join('')}</div>
  <p class="part-hint">${say(open.hint)}</p>`;
