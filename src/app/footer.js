/* The foot of every page: who made the city, a welcome for its guests, and a disclaimer. */
const renderFooter = () => {
  $('#footer').innerHTML =
    `<div class="wrap">${portraitHtml('natalie')}<div><h2>${say(UI.hello)}</h2><p>${say(UI.guests)}</p><p class="disclaimer">${say(UI.disclaimer)}</p></div></div>`;
};
