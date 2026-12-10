// Sprievodca "Ako hrať": 6 posúvacích krokov (uvítanie je spojené s vlkom, pribudli úrovne a body), rozpráva bača s animáciami a minimom textu.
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

// červené pixelové krížiky = počet zlých tipov
const krizik = n => Array.from({ length: n }, () => pixelSvg(IKONKY.zatvor, 'sp-x', Object.assign({}, FARBY, { E: '#e0483e' }))).join('');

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
      nadpis: 'Vlk na salaši!',
      pod: 'Pochválen! Vlk mi rozohnal ovce do 79 okresov. Pomôž mi ich nájsť!',
      scena: `<div class="sp-scena sp-pribeh">
          ${ovce}
          <span class="sp-vlk">${pixelSvg(VLK, '', VLK_FARBY)}</span>
        </div>
        <svg class="sp-mapa" viewBox="-4 -4 390 200">${mapa}</svg>`,
    },
    {
      nadpis: 'Ktorý je to okres?',
      pod: 'Pozri na obrys a tipni. Máš 6 pokusov, šípka ti ukáže smer.',
      scena: `<div class="sp-scena sp-tip sp-tip-spolu">
          <div class="sp-obrys-obal"><svg class="sp-obrys" viewBox="${r.x0 - m} ${r.y0 - m} ${r.w + 2 * m} ${r.h + 2 * m}">
            <path d="${o.d}" class="sp-obrys-vypln"/>
            <path d="${o.d}" class="sp-obrys-ciara" pathLength="100"/>
          </svg>
          <span class="sp-otaznik">?</span></div>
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
      pod: 'Čím viac zlých tipov, tým viac ti poradím.',
      scena: `<div class="sp-scena sp-rady">
          <div class="sp-rebricek">
            <div class="sp-stupen sp-rada sp-rada-0"><span class="sp-kedy sp-kedy-hned">HNEĎ</span><span class="sp-co"><b>Zaujímavosť</b><small>o dnešnom okrese</small></span></div>
            <div class="sp-stupen sp-rada sp-rada-1"><span class="sp-kedy">${krizik(2)}</span><span class="sp-co"><b>Kraj</b><small>napr. Žilinský kraj</small></span></div>
            <div class="sp-stupen sp-rada sp-rada-2"><span class="sp-kedy">${krizik(3)}</span><span class="sp-co"><b>Hádanka</b><small>slovná hračka na meno okresu</small></span></div>
            <div class="sp-stupen sp-rada sp-rada-3"><span class="sp-kedy">${krizik(4)}</span><span class="sp-co"><b>Len okresy z kraja</b><small>ostatné ti bača nepustí</small></span></div>
          </div>
          <p class="sp-legenda-x"><span class="sp-kedy">${krizik(1)}</span> = jeden zlý tip</p>
        </div>`,
    },
    {
      nadpis: 'Ovečky a body',
      pod: 'Skôr uhádneš, viac mincí. Zbieraj ovečky, body, pohľadnice aj sériu! S Pánom Bohom!',
      scena: `<div class="sp-scena sp-urovne">
          <div class="sp-urovne-rad">${[1, 2, 3].map(u => `<div class="sp-uroven sp-uroven-${u}">
            ${ovcaUrovne(u)}<b>${UROVNE[u].meno}</b><i class="nasobok" style="background:${UROVNE[u].farba}">x${u}</i></div>`).join('')}</div>
          <div class="sp-stlpce">${[6, 5, 4, 3, 2, 1].map((b, i) => `<div class="sp-stlpec sp-stlpec-${i + 1}${i === 1 ? ' sp-stlpec-hit' : ''}">
            <b>${b}</b><span class="sp-mince">${'<i></i>'.repeat(b)}</span><small>${i + 1}. tip</small></div>`).join('')}</div>
          <div class="sp-rovnica">
            <span class="sp-r-cislo"><i class="sp-r-minca"></i>5</span><span class="sp-r-znak">×</span>
            <span class="sp-r-ovca">${ovcaUrovne(2)}<i class="nasobok" style="background:${UROVNE[2].farba}">x2</i></span><span class="sp-r-znak">=</span>
            <span class="sp-r-vysledok">10 b</span>
          </div>
          <div class="sp-odmeny sp-odmeny-koniec">
            <span class="panel-maly sp-odmena sp-odmena-1">${ikonka('pohladnica')}<b>+1</b></span>
            <span class="panel-maly sp-odmena sp-odmena-2">${ikonka('ohen')}<b class="sp-seria"></b></span>
            <span class="panel-maly sp-odmena sp-odmena-3">${ikonka('minca')}<b>+10 b</b></span>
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
          <div class="sp-stred">${s.scena}</div>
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
    }, 70);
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
