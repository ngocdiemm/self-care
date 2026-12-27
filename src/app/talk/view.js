/* The box where you talk: friends, one line, a few answers. */
const PORTRAIT_COLOURS = {
  natalie: '#ffc3da',
  vilect: '#bfe3c8',
  sherry: '#c9e6ff',
  cheryl: '#ffe3a8',
  meow: '#c9b3f2',
};
const portraitHtml = (who, face = 'happy') => {
  const [, hair, head] = who === 'meow' ? [null, '', at(-32, 36, cat, 1.45)] : WHO[who]({ face });
  return `<svg viewBox="-48 -56 96 96" aria-hidden="true"><circle cy="-8" r="48" fill="${PORTRAIT_COLOURS[who]}"/>${hair}${head}</svg>`;
};

const guideLinkHtml = (id) => {
  const { title } = textOf(GUIDES.find((guide) => guide.id === id));
  return `<a class="read" href="#${id}"><small>${say(TALK.read)}</small><b>${title}</b></a>`;
};

const renderTalk = () => {
  const [name, ...details] = talk.step;
  const { you, text, face, note, guide, extra = '', answers, run } = steps[name](...details);
  const friend = FRIENDS[talk.who];
  clearTimeout(talk.timer);
  const box = $('#talk');
  box.setAttribute('aria-label', `${say(TALK.invite)} ${friend.name}`);
  box.innerHTML = `<div class="talk-top"><div class="friends">${Object.keys(FRIENDS)
    .map(
      (who) =>
        `<button data-friend="${who}" aria-pressed="${who === talk.who}">${portraitHtml(who)}<span>${FRIENDS[who].name}</span></button>`,
    )
    .join('')}</div>
      <div class="talk-flags">${languageButtonsHtml(false)}</div>
      <button class="close" data-close aria-label="${say(TALK.close)}">${CROSS}</button></div>
    <div class="talk-body">${you ? `<p class="you"><span class="unseen">${say(TALK.you)}: </span>${say(you)}</p>` : ''}
      <div class="friend">${portraitHtml(talk.who, face)}<div class="line" tabindex="-1"><small><b>${friend.name}</b>, ${say(friend.role)}</small><p>${say(text)}</p></div></div>
      ${guide ? guideLinkHtml(guide) : ''}${extra}
      <div class="answers">${answers.map(([words, step]) => `<button class="answer" data-step='${JSON.stringify(step)}'>${say(words)}</button>`).join('')}</div>
      ${note ? `<p class="honest">${say(note)}</p>` : ''}</div>`;
  $('.line', box).focus({ preventScroll: true });
  box.scrollTop = 0;
  if (run) run();
};

/** The same step again, in the language that was just chosen. */
const redrawTalk = () => {
  if (talk.step[0] === 'pet') talk.pets--; // the same purr, not the next one
  renderTalk();
};

const showStep = (...step) => {
  if (step[0] === 'bye') {
    $('#talk').close();
    return;
  }
  talk.step = step;
  renderTalk();
};

const openTalk = (who) => {
  talk.who = who;
  if (!$('#talk').open) $('#talk').showModal();
  showStep('start');
};

/** The small speech bubble above somebody in a picture. x and y are percentages of the picture. */
const talkBubbleHtml = (who, x, y) =>
  `<button class="bubble" data-talk="${who}" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%" aria-label="${say(TALK.invite)} ${FRIENDS[who].name}"><i></i><i></i><i></i></button>`;
