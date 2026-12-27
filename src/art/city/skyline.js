/* The whole city at the top of the page. */
const cityHtml = (place) => `<div class="city"><div class="beam one"></div><div class="beam two"></div>
  <svg viewBox="0 0 1200 600" role="group" aria-label="Bling City skyline">
  <g class="heaven">${HEAVENS[place]}</g>
  <g class="clouds">${cloud(330, 250, 1)}${cloud(980, 150, 0.9)}${cloud(-180, 170, 1.2)}${cloud(1240, 230, 1.3)}${cloud(560, 190, 0.6)}</g>
  ${farBuildings(11, GROUND, 90, 230, 'far-2')}${farBuildings(29, GROUND, 50, 150, 'far-1')}
  <g id="towers">${DISTRICTS.map(towerHtml).join('')}</g>
  <svg ${FULL} y="${GROUND}" height="66" viewBox="${-EDGE} ${GROUND} ${1200 + 2 * EDGE} 66" aria-hidden="true">${river()}</svg>
  ${bridge()}${road(STREET)}${promenade()}</svg>${trafficHtml()}</div>`;
