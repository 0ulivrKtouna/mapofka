// ===== MAPOFKA – obchod u baču (len kozmetika) =====
// Mince = body, ktoré hráč získal v dennej hre (stat.body). Míňaním sa "Body spolu" NEZNIŽUJÚ:
// minuté mince si pamätáme zvlášť, zostatok = stat.body - minute.
// Nič z obchodu nemení hru: žiadne nápovedy, žiadna záchrana série. Mince sa nedajú kúpiť za peniaze.

const KLUC_OBCHOD = 'mapofka-obchod';

// ---------- katalóg ----------
// Ovečky: farba vlny (W) a fliačikov (V). Bielka je zadarmo a má ju každý.
// Väčšia ovečka pre obchod a spoločníčku baču (24 x 18): vlna W/V, hlava H, ucho I, oko J/E.
// Prvé dva riadky sú voľné pre čiapky a korunky.
const OVCA_OBCHOD = [
  '........................',
  '........................',
  '.....WWW..WWW...........',
  '...WWWWWWWWWWWW.........',
  '..WWWVWWWWWWVWWW.WWW....',
  '.WWWWWWWWWWWWWWWWWWWW...',
  'WWVWWWWWWVWWWWWWWHHHHH..',
  'WWWWWWWWWWWWWWWIHHHHHHH.',
  'WWWWWWVWWWWWWVWIHHJEHHH.',
  'WWWWWWWWWWWWWWW.HHHHHHHH',
  '.WWWVWWWWWWVWWWW.HHHHHHH',
  '.WWWWWWWWWWWWWWW..HHHHH.',
  '..WWWWWVWWWWWWW....HHH..',
  '...WWWWWWWWWWW..........',
  '....HH.HH..HH.HH........',
  '....HH.HH..HH.HH........',
  '....HH.HH..HH.HH........',
  '....EE.EE..EE.EE........',
];
// d = doplnok: [x, y, riadok] sa nakreslí cez ovečku (bodka = nechať pôvodné)
const OBCHOD_OVCE = [
  { id: 'bielka',     meno: 'Bielka',     cena: 0,   popis: 'Bačova verná ovečka.', W: '#f4ead2', V: '#d9cdf2' },
  { id: 'uhlienka',   meno: 'Uhlienka',   cena: 30,  popis: 'Čierna ovca so zvončekom.', W: '#6a5f84', V: '#8f84ad',
    d: [[15, 11, 'RR'], [15, 12, 'AA'], [15, 13, 'YA']] },
  { id: 'ruzenka',    meno: 'Ruženka',    cena: 50,  popis: 'Ružová, s mašľou na hlave.', W: '#ffc2dc', V: '#f08cb8',
    d: [[15, 2, 'RR.RR'], [15, 3, 'RRQRR'], [15, 4, 'RR.RR']], p: { Q: '#9a2c26' } },
  { id: 'levandulka', meno: 'Levandulka', cena: 50,  popis: 'Nosí venček z lúky.', W: '#cdb8f5', V: '#a58ae3',
    d: [[16, 3, 'Y..R.Y'], [15, 4, 'RZYZRZY'], [16, 5, 'ZZZZZ']] },
  { id: 'mrazienka',  meno: 'Mrazienka',  cena: 90,  popis: 'Čiapka a šál, prišla z Tatier.', W: '#c4ecff', V: '#86c8ec',
    d: [[19, 0, 'WW'], [19, 1, 'WW'], [17, 2, 'BBBBB'], [16, 3, 'BRBRBRB'], [16, 4, 'BBBBBBB'], [16, 5, 'WWWWWWW'],
        [14, 8, 'RR'], [14, 9, 'WW'], [14, 10, 'RR'], [14, 11, 'RR'], [14, 12, 'R.'], [14, 13, 'W.']] },
  { id: 'vysivanka',  meno: 'Vyšívanka',  cena: 140, popis: 'Ľudový pás ako z Čičmian.', W: '#f4ead2', V: '#f4ead2',
    d: [[0, 8, 'RRRRRRRRRRRRRRR'], [0, 9, 'KWRWKWRWKWRWKWR'], [1, 10, 'RRRRRRRRRRRRRRR'], [17, 6, 'RWRWR']] },
  { id: 'duhovka',    meno: 'Dúhovka',    cena: 250, popis: 'Pásikavá od hlavy po chvost.', W: '#f4ead2', V: '#f4ead2', vzor: 'duha' },
  { id: 'zlatka',     meno: 'Zlatka',     cena: 400, popis: 'Zlaté rúno a korunka.', W: '#ffcf3a', V: '#fff3b0',
    d: [[16, 2, 'A.AA.A'], [16, 3, 'AYAAYA'], [16, 4, 'AAAAAA'], [16, 5, 'RARARA']] },
];
// Rámiky okolo obrysu okresu v hre (trieda na .obrys-panel)
const OBCHOD_RAMIKY = [
  { id: 'zakladny',  meno: 'Základný',      cena: 0,   popis: 'Fialový rám bez ozdôb.' },
  { id: 'dreveny',   meno: 'Drevený plot',  cena: 40,  popis: 'Ako ohrada na salaši.' },
  { id: 'kamenny',   meno: 'Tatranský kameň', cena: 70, popis: 'Pevný ako štít.' },
  { id: 'ludovy',    meno: 'Ľudový vzor',   cena: 120, popis: 'Červeno-biela výšivka.' },
  { id: 'zlaty',     meno: 'Zlatý rám',     cena: 300, popis: 'Pre majstrov mapy.' },
];
// Pozadia pohľadníc: pásy farieb odhora nadol [farba, odkiaľ 0-1], niektoré majú hviezdy alebo bodky.
const OBCHOD_POZADIA = [
  { id: 'sumrak',   meno: 'Súmrak',        cena: 0,   popis: 'Pôvodné pozadie.', pasy: [['#3d2a70', 0], ['#6a4aa8', .3], ['#e89a8a', .55], ['#2f6a3a', .7]] },
  { id: 'luka',     meno: 'Letná lúka',    cena: 40,  popis: 'Modré nebo, zelená tráva.', pasy: [['#7cc4ef', 0], ['#a8dcf5', .35], ['#7cc46a', .62], ['#4a8f4f', .8]] },
  { id: 'noc',      meno: 'Hviezdna noc',  cena: 40,  popis: 'Nad salašom svietia hviezdy.', pasy: [['#0d0820', 0], ['#1a1033', .4], ['#221544', .65], ['#1d3578', .8]], hviezdy: true },
  { id: 'zima',     meno: 'Zimné Tatry',   cena: 80,  popis: 'Sneh až po kolená.', pasy: [['#9fc3e8', 0], ['#d9e8f5', .45], ['#f4f8fc', .7], ['#c9d8ea', .85]] },
  { id: 'dunaj',    meno: 'Západ nad Dunajom', cena: 80, popis: 'Oranžové nebo nad riekou.', pasy: [['#e0483e', 0], ['#ff8a3d', .3], ['#ffb84d', .5], ['#2c4fa3', .68]] },
  { id: 'modrotlac', meno: 'Modrotlač',    cena: 150, popis: 'Biele bodky na modrej látke.', pasy: [['#1d3578', 0]], bodky: true },
];
const OBCHOD_DRUHY = {
  ovca:   { nazov: 'OVEČKY',     zoznam: OBCHOD_OVCE },
  ramik:  { nazov: 'RÁMIKY',     zoznam: OBCHOD_RAMIKY },
  pozadie:{ nazov: 'POHĽADNICE', zoznam: OBCHOD_POZADIA },
};

// ---------- uložené dáta obchodu ----------
function nacitajObchod() {
  let h = {};
  try { h = JSON.parse(localStorage.getItem(KLUC_OBCHOD)) || {}; } catch { h = {}; }
  const vsetkyId = new Set(Object.values(OBCHOD_DRUHY).flatMap(d => d.zoznam.map(x => x.id)));
  const kupene = (Array.isArray(h.kupene) ? h.kupene : []).filter(id => vsetkyId.has(id));
  const vyb = h.vybavene && typeof h.vybavene === 'object' ? h.vybavene : {};
  const vybavene = {};
  for (const [druh, d] of Object.entries(OBCHOD_DRUHY)) {
    const x = d.zoznam.find(p => p.id === vyb[druh]);
    vybavene[druh] = x && (x.cena === 0 || kupene.includes(x.id)) ? x.id : d.zoznam[0].id;
  }
  return { minute: Number.isInteger(h.minute) && h.minute >= 0 ? h.minute : 0, kupene, vybavene };
}
let obchod = nacitajObchod();
const ulozObchod = () => { try { localStorage.setItem(KLUC_OBCHOD, JSON.stringify(obchod)); } catch { /* nedostupné */ } };
const zostatokMinci = () => Math.max(0, stat.body - obchod.minute);
const mamPolozku = x => x.cena === 0 || obchod.kupene.includes(x.id);
const vybavenaPolozka = druh => OBCHOD_DRUHY[druh].zoznam.find(x => x.id === obchod.vybavene[druh]);

// ---------- ako vyzerá kozmetika ----------
const DUHA = ['#e0483e', '#ff8a3d', '#ffe08a', '#7cc46a', '#7fd4ff', '#8f70d2'];
function ovcaSkin(skin, trieda = 'ovca') {
  const paleta = Object.assign({}, FARBY, { W: skin.W, V: skin.V, H: '#2b2238', I: '#e86aa0', J: '#f4ead2', E: '#0d0820' }, skin.p || {});
  let m = OVCA_OBCHOD.map(r => [...r]);
  if (skin.vzor === 'duha') {
    // vodorovné pásy dúhy cez celú vlnu
    m = m.map((r, y) => r.map(ch => (ch === 'W' || ch === 'V') ? String(Math.min(5, Math.max(0, Math.floor((y - 2) * 6 / 12)))) : ch));
    DUHA.forEach((f, i) => paleta[i] = f);
  }
  for (const [x, y, riadok] of skin.d || []) [...riadok].forEach((ch, i) => { if (ch !== '.' && m[y] && x + i < m[y].length) m[y][x + i] = ch; });
  return pixelSvg(m.map(r => r.join('')), trieda, paleta);
}
function pozadieCss(p) {
  const pasy = p.pasy.map(([f, od], i, a) => `${f} ${od * 100}% ${(a[i + 1] ? a[i + 1][1] : 1) * 100}%`).join(', ');
  let vrstvy = `linear-gradient(180deg, ${pasy})`;
  if (p.hviezdy) vrstvy = `radial-gradient(#ffe08a 1px, transparent 1.5px) 0 0 / 17px 13px, radial-gradient(#f4ead2 1px, transparent 1.5px) 8px 6px / 23px 19px, ${vrstvy}`;
  if (p.bodky) vrstvy = `radial-gradient(#f4ead2 2px, transparent 2.5px) 0 0 / 12px 12px, radial-gradient(#9fc3e8 1.5px, transparent 2px) 6px 6px / 12px 12px, ${vrstvy}`;
  return vrstvy;
}
// pre pohľadnicu ako obrázok (canvas)
function kresliPozadiePohladnice(g, ox, oy, ow, oh) {
  const p = vybavenaPolozka('pozadie');
  p.pasy.forEach(([f, y], i, a) => { g.fillStyle = f; g.fillRect(ox, oy + oh * y, ow, oh * ((a[i + 1] ? a[i + 1][1] : 1) - y)); });
  if (p.hviezdy || p.bodky) {
    const krok = p.bodky ? 24 : 34;
    for (let y = oy + 8; y < oy + oh; y += krok) for (let x = ox + 8 + ((y / krok) % 2) * krok / 2; x < ox + ow; x += krok) {
      if (p.hviezdy && y > oy + oh * .65) continue;
      g.fillStyle = p.bodky ? '#f4ead2' : ((x + y) % 3 ? '#f4ead2' : '#ffe08a');
      const v = p.bodky ? 6 : 4; g.fillRect(x, y, v, v);
    }
  }
}

// nasadí vybavenú kozmetiku do hry
function pouziKozmetiku() {
  const skin = vybavenaPolozka('ovca');
  $$('[data-ovca]').forEach(e => e.innerHTML = ovcaSkin(skin));
  const panel = $('.obrys-panel');
  OBCHOD_RAMIKY.forEach(r => panel.classList.toggle('ramik-' + r.id, r.id === obchod.vybavene.ramik));
  const b = $('#obchodZostatok'); if (b) b.textContent = zostatokMinci();
}

// ---------- okno obchodu ----------
let obchodDruh = 'ovca', obchodNahlad = null;
function nahladHtml(druh, x) {
  if (druh === 'ovca') return `<div class="nahlad-ovca"><span class="nahlad-baca">${baca()}</span>${ovcaSkin(x, 'ovca nahlad-ovca-svg')}</div>`;
  if (druh === 'ramik') {
    const o = najdiOkres('Poprad') || OKRESY[0], r = rozsah(o.d), m = Math.max(r.w, r.h) * .12;
    return `<div class="nahlad-ramik obrys-panel ramik-${x.id}"><svg viewBox="${r.x0 - m} ${r.y0 - m} ${r.w + 2 * m} ${r.h + 2 * m}">
      <path d="${o.d}" fill="#b8d08f" stroke="#ffb84d" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg></div>`;
  }
  const o = najdiOkres('Poprad') || OKRESY[0], r = rozsah(o.d), m = Math.max(r.w, r.h) * .12;
  return `<div class="pohladnica nahlad-pohladnica"><div class="pohladnica-obraz" style="background:${pozadieCss(x)}">
      <svg viewBox="${r.x0 - m} ${r.y0 - m} ${r.w + 2 * m} ${r.h + 2 * m}" preserveAspectRatio="xMidYMid meet">
        <path d="${o.d}" fill="#0d0820" transform="translate(${m * .15} ${m * .2})"/>
        <path d="${o.d}" fill="#b8d08f" stroke="#ffb84d" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
      </svg><span class="znamka">${logo()}</span><span class="pohladnica-ovca">${ovecka(o.n)}</span></div>
    <small>Pozdrav z okresu</small><b>Poprad</b></div>`;
}
function polozkaHtml(druh, x) {
  const ma = mamPolozku(x), vybavena = obchod.vybavene[druh] === x.id, chyba = x.cena - zostatokMinci();
  const obrazok = druh === 'ovca' ? ovcaSkin(x, 'obchod-ovca')
    : druh === 'ramik' ? `<span class="obchod-ramik obrys-panel ramik-${x.id}"></span>`
    : `<span class="obchod-pozadie" style="background:${pozadieCss(x)}"></span>`;
  let tlacidlo;
  if (vybavena) tlacidlo = `<span class="obchod-stav vybavene">VYBAVENÉ</span>`;
  else if (ma) tlacidlo = `<button class="btn obchod-btn btn-fialove" data-obchod="vybav" data-druh="${druh}" data-id="${x.id}">VYBAVIŤ</button>`;
  else if (chyba <= 0) tlacidlo = `<button class="btn obchod-btn" data-obchod="kup" data-druh="${druh}" data-id="${x.id}">${ikonka('minca')}${x.cena}</button>`;
  else tlacidlo = `<span class="obchod-stav zamknute">${ikonka('zamok')}${x.cena}</span>`;
  return `<div class="obchod-polozka${vybavena ? ' je-vybavena' : ''}${!ma && chyba > 0 ? ' je-zamknuta' : ''}${obchodNahlad === x.id ? ' je-nahlad' : ''}">
    <button class="obchod-obrazok" data-obchod="nahlad" data-druh="${druh}" data-id="${x.id}" title="Náhľad">${obrazok}</button>
    <b>${x.meno}</b>
    <small>${!ma && chyba > 0 ? `Chýba ${chyba} ${chyba === 1 ? 'minca' : chyba < 5 ? 'mince' : 'mincí'}` : x.popis}</small>
    ${tlacidlo}
  </div>`;
}
function otvorObchod(druh = obchodDruh) {
  obchodDruh = druh;
  const d = OBCHOD_DRUHY[druh];
  const nahlad = d.zoznam.find(x => x.id === obchodNahlad) || vybavenaPolozka(druh);
  otvorOkno('Obchod na salaši', `
    <div class="obchod-penazenka"><span>Tvoje mince</span><b>${ikonka('minca')}${zostatokMinci()}</b></div>
    <p class="obchod-uvod">Za mince z dennej hry si kúp ozdoby. Hru nemenia, len krajšie vyzerajú. Mince sa nedajú kúpiť za peniaze, iba vyhrať.</p>
    <div class="obchod-karty">${Object.entries(OBCHOD_DRUHY).map(([k, v]) =>
      `<button class="obchod-karta${k === druh ? ' aktivna' : ''}" data-obchod="karta" data-druh="${k}">${v.nazov}</button>`).join('')}</div>
    <div class="obchod-nahlad"><span class="obchod-nahlad-stitok">${mamPolozku(nahlad) ? 'NÁHĽAD' : 'SKÚŠKA'}</span>${nahladHtml(druh, nahlad)}<b>${nahlad.meno}</b></div>
    <div class="obchod-mriezka">${d.zoznam.map(x => polozkaHtml(druh, x)).join('')}</div>`);
}
function obchodKlik(e) {
  const b = e.target.closest('[data-obchod]');
  if (!b) return;
  const druh = b.dataset.druh, d = OBCHOD_DRUHY[druh];
  if (!d) return;
  const x = d.zoznam.find(p => p.id === b.dataset.id);
  const scroll = $('.okno-panel').scrollTop;
  switch (b.dataset.obchod) {
    case 'karta': obchodNahlad = null; zvuk('klik'); otvorObchod(druh); return;
    case 'nahlad': if (!x) return; obchodNahlad = x.id; zvuk('klik'); break;
    case 'kup':
      if (!x || mamPolozku(x) || zostatokMinci() < x.cena) return;
      obchod.minute += x.cena; obchod.kupene.push(x.id); obchod.vybavene[druh] = x.id; obchodNahlad = x.id;
      ulozObchod(); pouziKozmetiku(); vykresliUvod(); zvuk('vyhra');
      ukazHlasku(`${x.meno} je tvoja!`);
      break;
    case 'vybav':
      if (!x || !mamPolozku(x)) return;
      obchod.vybavene[druh] = x.id; obchodNahlad = x.id; ulozObchod(); pouziKozmetiku(); zvuk('klik');
      break;
  }
  otvorObchod(druh);
  $('.okno-panel').scrollTop = scroll;
}
function spustiObchod() {
  $('#btnObchod').onclick = () => { obchodNahlad = null; zvuk('klik'); otvorObchod(); };
  $('#oknoObsah').addEventListener('click', obchodKlik);
  pouziKozmetiku();
}
