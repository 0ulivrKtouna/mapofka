// Sprievodca "Ako hrať": 6 posúvacích krokov, rozpráva bača s animáciami a minimom textu.
// Otvorí sa pri prvej návšteve a po kliku na tlačidlo "?".

const VLK = [
  '..X.X...............',
  '..XXX...............',
  '.XXRXX..............',
  'XXXXXXXXXXXXXXXX..XX',
  'WWXXXXXXXXXXXXXXXXX.',
  '.WWXXXXXXXXXXXXXXX..',
  '...XXXXXXXXXXXXXX...',
  '...XXDDDDDDDDDXXX...',
  '...XX.X.....XX.X....',
  '...X..X.....X..X....',
  '..XX.XX....XX.XX....',
];
const VLK_FARBY = { X: '#7d7a92', D: '#b8b4c8', W: '#f4ead2', R: '#e0483e' };
const PLOT = [
  '.T....T....T....T.',
  'TTTTTTTTTTTTTTTTTT',
  '.T....T....T....T.',
  '.T....T....T....T.',
  'TTTTTTTTTTTTTTTTTT',
  '.T....T....T....T.',
  '.T....T....T....T.',
];

const SALAS = [
  '..............KK......',
  '..............KK......',
  '.........LLLLLKKL.....',
  '........LLLLLLLLLL....',
  '.......LLLLLLLLLLLL...',
  '......LLLLLLLLLLLLLL..',
  '.....LLLLLLLLLLLLLLLL.',
  '....LLLLLLLLLLLLLLLLLL',
  '.....TTTTTTTTTTTTTTTT.',
  '.....TCTTTTTTTTTTTCTT.',
  '.....TTTTTKKKKTTTTTTT.',
  '.....TCTTTKKKKTTTCTTT.',
  '.....TTTTTKKKKTTTTTTT.',
  '.....TCTTTKKKKTTTTCTT.',
  '.....TTTTTKKKKTTTTTTT.',
];
const SLNKO = [
  '..A..A..',
  '...YY...',
  'A.YYYY.A',
  '.YYYYYY.',
  '.YYYYYY.',
  'A.YYYY.A',
  '...YY...',
  '..A..A..',
];

// Bača, ktorý rozpráva: k obrázku pridá ústa, ktoré sa pri reči otvárajú.
function bacaHovori() {
  return baca().replace('</svg>', '<rect class="sp-usta" x="8" y="10" width="2" height="2" fill="#0d0820"/></svg>');
}

const SPRIEVODCA_OKRES = 'Žilina';           // ukážkový obrys v 2. kroku
const SPRIEVODCA_SVIETIA = ['Poprad', 'Nitra', 'Košice I', 'Žilina', 'Trnava', 'Banská Bystrica', 'Michalovce', 'Trenčín', 'Detva', 'Bardejov', 'Komárno', 'Martin'];

function sprievodcaHtml() {
  const o = najdiOkres(SPRIEVODCA_OKRES);
  const r = rozsah(o.d), m = Math.max(r.w, r.h) * 0.1;
  const ovce = [0, 1, 2, 3].map(i => `<span class="sp-ovca sp-ovca-${i}">${pixelSvg(OVCA)}</span>`).join('');
  const mapa = OKRESY.map(x => {
    const i = SPRIEVODCA_SVIETIA.indexOf(x.n);
    return `<path d="${x.m}" class="${i >= 0 ? 'sp-svieti' : ''}" style="${i >= 0 ? `animation-delay:${1.6 + i * 0.12}s` : ''}"/>`;
  }).join('');
  const slajdy = [
    {
      nadpis: 'Pochválen, ľudkovia!',
      pod: 'Vitajte na salaši, bača vás už čaká.',
      scena: `<div class="sp-scena sp-pribeh sp-salas">
          <span class="sp-slnko">${pixelSvg(SLNKO)}</span>
          <span class="sp-dym"></span>
          <span class="sp-chata">${pixelSvg(SALAS)}</span>
          <span class="sp-pase sp-pase-0">${pixelSvg(OVCA)}</span>
          <span class="sp-pase sp-pase-1">${pixelSvg(OVCA)}</span>
          <span class="sp-pase sp-pase-2">${pixelSvg(OVCA)}</span>
        </div>`,
    },
    {
      nadpis: 'Vlk na salaši!',
      pod: 'Ovce mi zdupkali do 79 okresov.',
      scena: `<div class="sp-scena sp-pribeh">
          ${ovce}
          <span class="sp-vlk">${pixelSvg(VLK, '', VLK_FARBY)}</span>
        </div>
        <svg class="sp-mapa" viewBox="-4 -4 390 200">${mapa}</svg>`,
    },
    {
      nadpis: 'Pozri sa na obrys',
      pod: 'Každý deň jeden tajný okres, gazda.',
      scena: `<div class="sp-scena sp-obrys-obal">
          <svg class="sp-obrys" viewBox="${r.x0 - m} ${r.y0 - m} ${r.w + 2 * m} ${r.h + 2 * m}">
            <path d="${o.d}" class="sp-obrys-vypln"/>
            <path d="${o.d}" class="sp-obrys-ciara" pathLength="100"/>
          </svg>
          <span class="sp-otaznik">?</span>
        </div>`,
    },
    {
      nadpis: 'Tipni, kde je',
      pod: 'Máš 6 pokusov, šípka ti ukáže smer.',
      scena: `<div class="sp-scena sp-tip">
          <div class="sp-pole"><span class="sp-pisanie">Trnava</span><span class="sp-kurzor"></span></div>
          <ol class="tipy sp-tipy">
            <li class="tip sp-riadok sp-riadok-1"><span class="tip-meno">Trnava</span><span class="tip-km">122 km</span><span class="tip-smer" style="transform:rotate(0deg)">${ikonka('sipkaSikma')}</span><span class="tip-pct" style="background:rgb(153,110,95);color:#0d0820">69%</span></li>
            <li class="tip sp-riadok sp-riadok-2"><span class="tip-meno">Púchov</span><span class="tip-km">37 km</span><span class="tip-smer" style="transform:rotate(90deg)">${ikonka('sipkaRovna')}</span><span class="tip-pct" style="background:rgb(222,160,83);color:#0d0820">91%</span></li>
            <li class="tip spravny sp-riadok sp-riadok-3"><span class="tip-meno">Žilina</span><span class="tip-km">0 km</span><span class="tip-smer">${ikonka('ciel')}</span><span class="tip-pct" style="background:#4a8f4f;color:#f4ead2">100%</span></li>
          </ol>
          <div class="sp-legenda"><span class="sp-studene">ďaleko</span><span class="sp-prechod"></span><span class="sp-teple">blízko</span></div>
        </div>`,
    },
    {
      nadpis: 'Bača ti poradí',
      pod: 'Prvú radu máš hneď, ďalšie po chybách.',
      scena: `<div class="sp-scena sp-napovedy">
          <div class="panel napoveda-start sp-nap-0"><span class="napoveda-start-stitok">V DNEŠNOM OKRESE</span><p>${NAPOVEDY_START[SPRIEVODCA_OKRES]}</p></div>
          <div class="sp-zamky">
            <span class="napoveda sp-nap-1"><span class="sp-zamok">${ikonka('zamok')}</span><span class="sp-otvor">${ikonka('odomknute')}</span>Kraj <small>2. tip</small></span>
            <span class="napoveda sp-nap-2"><span class="sp-zamok">${ikonka('zamok')}</span><span class="sp-otvor">${ikonka('odomknute')}</span>Hádanka <small>3. tip</small></span>
            <span class="napoveda sp-nap-2"><span class="sp-zamok">${ikonka('zamok')}</span><span class="sp-otvor">${ikonka('odomknute')}</span>Výber z kraja <small>4. tip</small></span>
          </div>
        </div>`,
    },
    {
      nadpis: 'Ovečku do ohrady!',
      pod: 'Zbieraj ovečky, pohľadnice aj sériu! S Pánom Bohom!',
      scena: `<div class="sp-scena sp-domov">
          <span class="sp-ovca-skok">${pixelSvg(OVCA)}</span>
          <span class="sp-plot">${pixelSvg(PLOT, '', FARBY)}</span>
          <div class="sp-odmeny">
            <span class="panel-maly sp-odmena sp-odmena-1">${ikonka('pohladnica')}<b>+1</b></span>
            <span class="panel-maly sp-odmena sp-odmena-2">${ikonka('ohen')}<b class="sp-seria"></b></span>
          </div>
        </div>`,
    },
  ];
  return `
    <div class="sp-okno panel" role="dialog" aria-modal="true" aria-label="Ako hrať">
      <button class="btn-maly btn-stvorec sp-zavri" data-sp="zavri" title="Preskočiť">${ikonka('zatvor')}</button>
      <div class="sp-pas">
        ${slajdy.map((s, i) => `<section class="sp-slajd" data-i="${i}">
          <span class="sp-krok">${i + 1}/${slajdy.length}</span>
          <h2 class="sp-nadpis">${s.nadpis}</h2>
          ${s.scena}
          <div class="sp-rec">
            <span class="sp-rozpravac">${bacaHovori()}</span>
            <p class="sp-bublina" data-text="${s.pod}">${s.pod}</p>
          </div>
        </section>`).join('')}
      </div>
      <div class="sp-bodky">${slajdy.map((_, i) => `<button class="sp-bodka" data-sp="${i}" aria-label="Krok ${i + 1}"></button>`).join('')}</div>
      <button class="btn btn-velke sp-dalej" data-sp="dalej">ĎALEJ</button>
    </div>`;
}

function otvorSprievodcu() {
  let obal = $('#sprievodca');
  if (!obal) {
    obal = document.createElement('div');
    obal.id = 'sprievodca';
    obal.className = 'sp-pozadie';
    document.querySelector('.app').appendChild(obal);
  }
  obal.innerHTML = sprievodcaHtml();
  obal.hidden = false;
  const pocet = obal.querySelectorAll('.sp-slajd').length;
  const tichy = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pisanie = null;
  // bača povie vetu: text sa píše písmeno po písmene a hýbu sa mu ústa
  const povedz = slajd => {
    clearInterval(pisanie);
    obal.querySelectorAll('.sp-rec').forEach(r => r.classList.remove('hovori'));
    const b = slajd.querySelector('.sp-bublina'), rec = slajd.querySelector('.sp-rec');
    const text = b.dataset.text;
    if (tichy) { b.textContent = text; return; }
    let n = 0;
    b.textContent = '';
    rec.classList.add('hovori');
    pisanie = setInterval(() => {
      n++;
      b.textContent = text.slice(0, n);
      if (n >= text.length) { clearInterval(pisanie); rec.classList.remove('hovori'); }
    }, 45);
  };
  let krok = 0;
  const ukaz = i => {
    krok = Math.max(0, Math.min(pocet - 1, i));
    obal.querySelector('.sp-pas').style.transform = `translateX(${-krok * 100}%)`;
    obal.querySelectorAll('.sp-slajd').forEach((s, j) => {
      // znovu spustí animácie kroku
      s.classList.remove('aktivny');
      if (j === krok) { void s.offsetWidth; s.classList.add('aktivny'); povedz(s); }
    });
    obal.querySelectorAll('.sp-bodka').forEach((b, j) => b.classList.toggle('aktivna', j === krok));
    obal.querySelector('.sp-dalej').textContent = krok === pocet - 1 ? 'IDEM NA TO' : 'ĎALEJ';
  };
  const zavri = () => { clearInterval(pisanie); obal.hidden = true; obal.innerHTML = ''; lsSet(KLUC_VITANIE, '1'); };
  obal.onclick = e => {
    const b = e.target.closest('[data-sp]');
    if (!b) return;
    zvuk('klik');
    const a = b.dataset.sp;
    if (a === 'zavri') zavri();
    else if (a === 'dalej') krok === pocet - 1 ? zavri() : ukaz(krok + 1);
    else ukaz(Number(a));
  };
  // posúvanie prstom
  let startX = null;
  obal.ontouchstart = e => { startX = e.touches[0].clientX; };
  obal.ontouchend = e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) ukaz(krok + (dx < 0 ? 1 : -1));
    startX = null;
  };
  ukaz(0);
  return ukaz;
}
