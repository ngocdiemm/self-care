/* Talking with the people in the pictures: one line and a few answers at a time, in English or Vietnamese. */
const LANGUAGE_KEY = 'bling-city-language';
const talk = { who: 'natalie', language: 0, step: null, pets: 0, timer: 0 };

const say = (pair) => pair[talk.language];

const loadLanguage = () => {
  let stored = null;
  try {
    stored = localStorage.getItem(LANGUAGE_KEY);
  } catch (error) {
    /* storage blocked: use the language of the browser */
  }
  talk.language = (stored || navigator.language).startsWith('vi') ? 1 : 0;
};

const switchLanguage = () => {
  talk.language = 1 - talk.language;
  try {
    localStorage.setItem(LANGUAGE_KEY, ['en', 'vi'][talk.language]);
  } catch (error) {
    /* private mode: the choice lasts until the page is closed */
  }
};

/* Every step returns what the friend says, and optionally: the visitor's last words, a face,
   a guide, something extra, and the answers as [text, next step]. */
const steps = {
  start: () => ({
    text: FRIENDS[talk.who].hello,
    face: 'happy',
    note: TALK.honest,
    answers:
      talk.who === 'meow'
        ? [
            [TALK.pet, ['pet']],
            [TALK.tell, ['tell']],
            [TALK.stay, ['stay']],
            [TALK.breathe, ['breathe']],
            [TALK.heavy, ['care']],
          ]
        : [
            ...MOODS.map(({ label }, mood) => [label, ['mood', mood]]),
            [TALK.heavy, ['care']],
            [TALK.breathe, ['breathe']],
          ],
  }),

  mood: (mood) => ({
    you: MOODS[mood].label,
    text: MOODS[mood][talk.who],
    face: MOODS[mood].label === MOODS.at(-1).label ? 'happy' : 'soft',
    answers: [
      ...MOODS[mood].options.map(([words], option) => [words, ['answer', mood, option]]),
      [TALK.stay, ['stay']],
    ],
  }),

  answer: (mood, option) => {
    const [you, text, guide] = MOODS[mood].options[option];
    return {
      you,
      text,
      guide,
      face: 'soft',
      answers: [
        [TALK.helps, ['glad']],
        [TALK.again, ['start']],
        [TALK.heavy, ['care']],
      ],
    };
  },

  glad: () => ({ you: TALK.helps, text: FRIENDS[talk.who].glad, face: 'happy', answers: ENDINGS }),
  stay: () => ({ you: TALK.stay, text: FRIENDS[talk.who].stay, face: 'soft', answers: ENDINGS }),
  rested: () => ({ text: TALK.breatheDone, face: 'happy', answers: ENDINGS }),
  pet: () => ({ text: PETS[talk.pets++ % PETS.length], answers: [[TALK.pet, ['pet']], ...ENDINGS.slice(1)] }),
  told: () => ({ text: TALK.told, answers: ENDINGS }),

  care: () => ({
    you: TALK.heavy,
    text: TALK.care,
    face: 'soft',
    extra: `<a class="help" href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">${say(TALK.helpline)}</a>`,
    answers: ENDINGS,
  }),

  tell: () => ({
    text: TALK.tellIntro,
    extra: `<form class="secret"><textarea rows="4" aria-label="${say(TALK.tellLabel)}"></textarea><button class="answer">${say(TALK.tellGive)}</button></form>`,
    answers: [[TALK.again, ['start']]],
  }),

  breathe: () => ({
    text: TALK.breatheIntro,
    face: 'soft',
    extra: '<div class="breath"><i></i><b></b></div>',
    answers: [[TALK.again, ['start']]],
    run: breatheTogether,
  }),
};
const ENDINGS = [
  [TALK.breathe, ['breathe']],
  [TALK.again, ['start']],
  [TALK.bye, ['bye']],
];

/** Five breaths: in for four counts, out for six. */
const breatheTogether = () => {
  const circle = $('.breath');
  let turn = 0;
  const next = () => {
    if (turn === 10) return showStep('rested');
    const isIn = turn % 2 === 0;
    circle.className = `breath ${isIn ? 'in' : 'out'}`;
    $('b', circle).textContent = say(isIn ? TALK.breatheIn : TALK.breatheOut);
    turn++;
    talk.timer = setTimeout(next, isIn ? 4000 : 6000);
  };
  talk.timer = setTimeout(next, 1200);
};

const PORTRAIT_COLOURS = { natalie: '#ffc3da', vilect: '#bfe3c8', sherry: '#c9e6ff', meow: '#c9b3f2' };
const portraitHtml = (who, face = 'happy') => {
  const isHappy = face === 'happy';
  const heads = {
    natalie: () => looseHair + girlHead(isHappy ? happyFace : softFace, hairClips),
    vilect: () => boyFace(isHappy ? grin : softSmile),
    sherry: () => friendHair + friendFace(isHappy ? happyFace : softFace),
    meow: () => at(-32, 36, cat, 1.45),
  };
  return `<svg viewBox="-48 -56 96 96" aria-hidden="true"><circle cy="-8" r="48" fill="${PORTRAIT_COLOURS[who]}"/>${heads[who]()}</svg>`;
};

const guideLinkHtml = (id) => {
  const { title } = GUIDES.find((guide) => guide.id === id);
  return `<a class="read" href="#${id}"><small>${say(TALK.read)}</small><b lang="en">${title}</b></a>`;
};

const renderTalk = () => {
  const [name, ...details] = talk.step;
  const { you, text, face, note, guide, extra = '', answers, run } = steps[name](...details);
  const friend = FRIENDS[talk.who];
  clearTimeout(talk.timer);
  const box = $('#talk');
  box.lang = ['en', 'vi'][talk.language];
  box.setAttribute('aria-label', `${say(TALK.invite)} ${friend.name}`);
  box.innerHTML = `<div class="talk-top"><div class="friends">${Object.keys(FRIENDS)
    .map(
      (who) =>
        `<button data-friend="${who}" aria-pressed="${who === talk.who}">${portraitHtml(who)}<span>${FRIENDS[who].name}</span></button>`,
    )
    .join('')}</div>
      <button class="language" data-language>${say(TALK.language)}</button>
      <button class="close" data-close aria-label="${say(TALK.close)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18"/></svg></button></div>
    <div class="talk-body">${you ? `<p class="you"><span class="unseen">${say(TALK.you)}: </span>${say(you)}</p>` : ''}
      <div class="friend">${portraitHtml(talk.who, face)}<div class="line" tabindex="-1"><small><b>${friend.name}</b>, ${say(friend.role)}</small><p>${say(text)}</p></div></div>
      ${guide ? guideLinkHtml(guide) : ''}${extra}
      <div class="answers">${answers.map(([words, step]) => `<button class="answer" data-step='${JSON.stringify(step)}'>${say(words)}</button>`).join('')}</div>
      ${note ? `<p class="honest">${say(note)}</p>` : ''}</div>`;
  $('.line', box).focus({ preventScroll: true });
  box.scrollTop = 0;
  if (run) run();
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

document.addEventListener('click', ({ target }) => {
  const hit = (name) => target.closest(`[data-${name}]`);
  if (hit('talk')) openTalk(hit('talk').dataset.talk);
  else if (hit('friend')) openTalk(hit('friend').dataset.friend);
  else if (hit('step')) {
    const step = JSON.parse(hit('step').dataset.step);
    showStep(...step);
    if (step[0] === 'pet' || step[0] === 'glad') burst($('.friend svg'));
  } else if (hit('language')) {
    switchLanguage();
    if (talk.step[0] === 'pet') talk.pets--;
    renderTalk();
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
loadLanguage();
