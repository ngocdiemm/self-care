/* The two switches of a guide: read (a lit window) and saved (a heart). */
const toggleHtml = (field, isOn, on, off, icon = '') =>
  `<button class="button ${field}" data-toggle="${field}" aria-pressed="${isOn}">${icon}<span>${say(isOn ? on : off)}</span></button>`;

const MARKS = {
  lit: (guide) => toggleHtml('lit', isLit(guide), UI.windowLit, UI.lightWindow),
  saved: (guide) => toggleHtml('saved', isSaved(guide), UI.saved, UI.save, HEART),
};

const toggleMark = (button) => {
  const guide = GUIDES.find(({ id }) => id === button.closest('[data-guide]').dataset.guide);
  const { toggle: field } = button.dataset;
  const isOn = memory.toggle(field, guide.id);
  button.outerHTML = MARKS[field](guide);
  const fresh = $(`[data-toggle="${field}"]`);
  fresh.focus();
  if (isOn) burst(fresh);
};
