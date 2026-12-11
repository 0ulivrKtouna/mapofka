// ===== Vianočné svetielka nad nápisom MAPOFKA =====
// Svietia od 1. decembra do 6. januára (Traja králi). Len ozdoba, hru nemenia.
(function () {
  const d = new Date(), m = d.getMonth(), den = d.getDate();
  if (!(m === 11 || (m === 0 && den <= 6))) return;
  const titul = document.querySelector('.titul');
  if (!titul) return;
  const W = 360, krok = 30, farby = ['#e0483e', '#ffb84d', '#6fbf5a', '#7fd4ff', '#e86aa0'];
  let drot = `M0,4`, ziarovky = '';
  for (let x = 0, i = 0; x < W; x += krok, i++) {
    drot += ` Q${x + krok / 2},22 ${x + krok},4`;
    // žiarovka v najnižšom bode oblúka: objímka + pixelová banka
    const cx = Math.round(x + krok / 2), cy = 13;
    ziarovky += `<g class="ziarovka z${i % 3}"><rect x="${cx - 2}" y="${cy}" width="4" height="3" fill="#1b1420"/>
      <rect x="${cx - 3}" y="${cy + 3}" width="6" height="6" fill="${farby[i % farby.length]}"/>
      <rect x="${cx - 2}" y="${cy + 9}" width="4" height="2" fill="${farby[i % farby.length]}"/>
      <rect x="${cx - 2}" y="${cy + 4}" width="2" height="2" fill="#fff" opacity=".7"/></g>`;
  }
  const el = document.createElement('div');
  el.className = 'svetielka';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<svg viewBox="0 0 ${W} 28" preserveAspectRatio="none" shape-rendering="crispEdges">
    <path d="${drot}" fill="none" stroke="#1b1420" stroke-width="2"/>${ziarovky}</svg>`;
  titul.prepend(el);
})();
