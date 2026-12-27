/* Two rows of tabs: the districts, and the groups of the open district. */
const SAVED = 'saved';
const home = { tab: 'mental', groups: {} };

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

const groupTabsHtml = (district, open) =>
  `<div class="groups" role="tablist" aria-label="${say(UI.topics)}">${district.groups.map((group) => tabHtml('group', group.index, group === open, say(group.title))).join('')}</div>`;
