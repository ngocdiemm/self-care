/* Friends on a picnic blanket. */
const picnicHtml = () =>
  park({ path: '', life: ['badminton', 'dog', 'skates'], extra: at(340, 318, picnic, 1.1) });

const picnicCast = () => [
  '<path fill="#ff8fb8" d="M560 334L610 286H1066L1116 334Z"/><path fill="#fff" opacity=".4" d="M640 334L676 286H724L700 334ZM790 334L800 286H848L850 334ZM940 334L926 286H974L1000 334Z"/>',
  sit(690, { who: 'sherry', top: ['tee', '#8fe0c8'], bottom: '#6f8fe0', arms: holding(mug), tilt: 5 }, 1),
  sit(838, { face: 'happy', top: ['knit', '#ffd166'], bottom: '#ff9fc6', tilt: -4 }, 1),
  sit(
    986,
    {
      who: 'cheryl',
      top: ['hoodie', '#c9a7ff'],
      bottom: '#5b6fc0',
      arms: holding(openBook),
      tilt: -6,
    },
    1,
  ),
  at(764, 326, plateOf(['#e8566f', '#ffd166', '#8fe0b8', '#ff9a4d']), 0.9),
  at(912, 328, birthdayCake, 0.5),
  at(656, 314, `<g transform="rotate(-72)">${tulipBouquet('#ffe6b8')}</g>`, 0.68),
  pet(1082, 326),
  heart(764, 100, 1.5),
  heart(912, 90, 1.1, '#ffd166'),
];
