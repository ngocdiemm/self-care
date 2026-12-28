/* What happens when somebody taps a friend, an answer or the cross. */
document.addEventListener('click', ({ target }) => {
  const hit = (name) => target.closest(`[data-${name}]`);
  if (hit('talk')) openTalk(hit('talk').dataset.talk);
  else if (hit('friend')) openTalk(hit('friend').dataset.friend);
  else if (hit('step')) {
    const step = JSON.parse(hit('step').dataset.step);
    showStep(...step);
    if (['pet', 'glad', 'thanks'].includes(step[0])) burst($('.friend svg'));
  } else if (hit('close') || target.id === 'talk' || target.closest('.read')) $('#talk').close();
});

document.addEventListener('submit', (event) => {
  if (!event.target.matches('.secret')) return;
  event.preventDefault();
  if (!$('textarea', event.target).value.trim()) return;
  showStep('told');
  burst($('.friend svg'));
});

$('#talk').addEventListener('close', () => clearTimeout(talk.timer));
