/* The foot of every page: who made the city, a welcome for its guests, and a field of tulips. */
const FIELD_WIDTH = 2600; // wide enough for large screens, the edges are cut off

const renderFooter = () => {
  $('#footer').innerHTML =
    `<div class="wrap">${portraitHtml('natalie')}<div><h2>${say(UI.madeBy)}</h2><p>${say(UI.guests)}</p></div></div>
    <svg class="field" width="${FIELD_WIDTH}" height="112" aria-hidden="true">${tulipField(FIELD_WIDTH)}</svg>`;
};
