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
