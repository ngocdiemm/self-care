/* One guide on one screen: four tips, a sentence to keep and one small action. */
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5L4 12 11 19"/></svg>';
const toggleHtml = (field, isOn, on, off, icon = '') =>
  `<button class="button ${field}" data-toggle="${field}" aria-pressed="${isOn}">${icon}<span>${isOn ? on : off}</span></button>`;

const litButton = (guide) => toggleHtml('lit', isLit(guide), 'Window lit', 'Light this window');
const savedButton = (guide) => toggleHtml('saved', isSaved(guide), 'Saved', 'Save', HEART);

const showGuide = (guide) => {
  const { id, title, why, tips, say, tonight, care, district, index } = guide;
  const next = GUIDES[(index + 1) % GUIDES.length];
  const { place } = STORIES[id];
  document.title = `${title} | Bling City`;
  $('#page').className = `reading ${district.id} at-${place}`;
  $('#page').innerHTML =
    `${bokehHtml(18)}${skyHtml(24)}${driftHtml(place, 10)}<main class="wrap guide" data-guide="${id}">
    <a class="back" href="#${district.id}" aria-label="Back to ${district.title}, ${guide.group.title}">${ARROW}</a>
    <h1 tabindex="-1">${title}</h1><p class="why">${why}</p>
    <div class="columns"><ul class="tips">${tips.map(([name, text]) => `<li><h2>${name}</h2><p>${text}</p></li>`).join('')}</ul>
      <aside><div class="say">${sparkle()}<small>Say it to yourself</small><q>${say}</q></div>
        <div class="tonight"><small>${district.action || 'Try it tonight'}</small><p>${tonight}</p></div></aside></div>
    ${care ? `<p class="care"><b>Get help when you need it.</b> ${care}</p>` : ''}
    <div class="actions">${litButton(guide)}${savedButton(guide)}<a class="button next" href="#${next.id}"><small>Next</small>${next.title}</a></div></main>${storyHtml(id)}`;
  scrollTo(0, 0);
  $('h1').focus({ preventScroll: true });
};

const toggleMark = (button) => {
  const guide = GUIDES.find(({ id }) => id === button.closest('[data-guide]').dataset.guide);
  const { toggle: field } = button.dataset;
  const isOn = memory.toggle(field, guide.id);
  button.outerHTML = field === 'lit' ? litButton(guide) : savedButton(guide);
  const fresh = $(`[data-toggle="${field}"]`);
  fresh.focus();
  if (isOn) burst(fresh);
};
