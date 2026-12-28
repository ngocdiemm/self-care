/* The city page: skyline, tabs, guides, and the picture of the open topic. */
const showHome = () => {
  const district = DISTRICTS.find(({ id }) => id === home.tab);
  const part = district && openPart(openGroup(district));
  const place = placeOf(home.tab, home.groups[home.tab], part?.id);
  document.title = say(UI.siteTitle);
  $('#page').className = `${home.tab} at-${place}`;
  $('#page').innerHTML =
    `${heroHtml(place)}${navHtml()}<div class="evening">${bokehHtml(26)}${skyHtml(22)}${driftHtml(place, 12)}<main class="wrap panel">${district ? districtHtml(district) : savedHtml()}</main>${placeHtml(place, part?.id)}</div>`;
};
