/* Writing, saving, editing and deleting. */
const JOURNAL_STEPS = {
  another: () => {
    journal.prompt = (journal.prompt + 1) % JOURNAL.prompts.length;
    drawForm();
    $('[data-journal="another"]').focus();
  },
  cancel: () => {
    journal.clearDraft();
    journal.message = null;
    drawForm();
  },
  retry: () => journal.load(),
  more: () => {
    journal.shown += PAGES_SHOWN;
    drawPages();
  },
  move: () => journal.moveToAccount(),
  edit: (button) => journal.edit(button.closest('[data-note]').dataset.note),
  /* the first tap asks, the second one deletes */
  remove: (button) => {
    if (button.dataset.sure) return journal.remove(button.closest('[data-note]').dataset.note);
    button.dataset.sure = 'yes';
    button.textContent = say(JOURNAL.sure);
    return undefined;
  },
};

document.addEventListener('click', ({ target }) => {
  const step = target.closest('[data-journal]');
  const mood = target.closest('[data-mood]');
  if (step) JOURNAL_STEPS[step.dataset.journal](step);
  if (!mood) return;
  const index = Number(mood.dataset.mood);
  journal.draft.mood = journal.draft.mood === index ? null : index;
  journal.keepDraft();
  drawForm();
  $(`[data-mood="${index}"]`).focus();
});

document.addEventListener('input', ({ target }) => {
  if (!target.matches('.write-page textarea')) return;
  journal.draft.text = target.value;
  journal.keepDraft();
  $('.write-page .save').disabled = journal.isSaving || !target.value.trim();
});

document.addEventListener('submit', (event) => {
  if (!event.target.matches('.write-page')) return;
  event.preventDefault();
  journal.save();
});
