// ===== MAPOFKA – logika hry =====
// Denné hádanie okresu podľa obrysu: 6 pokusov, vzdialenosť, smer, percento,
// nápovedy po zlých tipoch, séria, štatistiky, zdieľanie.

const MAX_POKUSOV = 6;
const START = new Date(2026, 0, 1);           // deň #1
const KLUC_STAV = 'mapofka-stav';
const KLUC_STAT = 'mapofka-stat';
const KLUC_VITANIE = 'mapofka-videl-navod';
// 2. pád kraja: Nitriansky → Nitrianskeho, Žilinský → Žilinského
const krajGen = k => k.endsWith('ý') ? k.slice(0, -1) + 'ého' : k.slice(0, -1) + 'eho';
const NAPOVEDY = [
  { po: 2, typ: 'kraj',    nazov: 'Kraj' },
  { po: 3, typ: 'hadanka', nazov: 'Hádanka' },
  { po: 4, typ: 'lenKraj', nazov: 'Len okresy kraja' },
];
// Úrovne: vyberajú sa klikom na ovečku pred hrou, body = (7 - pokusy) x násobok.
const UROVNE = {
  1: { meno: 'Trávka',     nazov: 'ľahká',   velke: 'ĽAHKÁ',   farba: '#7cc46a', tien: '#3f7d3a' },
  2: { meno: 'Medulienka', nazov: 'stredná', velke: 'STREDNÁ', farba: '#ffb84d', tien: '#c9772a' },
  3: { meno: 'Ohnivka',    nazov: 'ťažká',   velke: 'ŤAŽKÁ',   farba: '#e0483e', tien: '#9a2c26' },
};
const KLUC_UROVEN = 'mapofka-uroven';
const KLUC_UROVEN_TRENING = 'mapofka-uroven-trening';   // tréning má vlastnú úroveň, dennú hru neovplyvní
const TEMY = ['Týždeň hradov', 'Týždeň hôr', 'Týždeň riek', 'Týždeň jaskýň', 'Týždeň kúpeľov', 'Týždeň salašov'];
const SMERY = ['sever', 'severovýchod', 'východ', 'juhovýchod', 'juh', 'juhozápad', 'západ', 'severozápad'];
const SMERY_SKRATKY = ['S', 'SV', 'V', 'JV', 'J', 'JZ', 'Z', 'SZ'];

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// ---------- pomocné výpočty ----------
const K = Math.cos(48.7 * Math.PI / 180);
const projekcia = (lat, lon) => [(lon - 16.8) * K * 100, (49.65 - lat) * 100];

function bezDiakritiky(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
}
function vzdialenostKm(a, b) {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function smerIndex(a, b) {
  const r = Math.PI / 180;
  const y = Math.sin((b.lon - a.lon) * r) * Math.cos(b.lat * r);
  const x = Math.cos(a.lat * r) * Math.sin(b.lat * r) - Math.sin(a.lat * r) * Math.cos(b.lat * r) * Math.cos((b.lon - a.lon) * r);
  const uhol = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  return Math.round(uhol / 45) % 8;
}
let MAX_KM = 0;
for (const a of OKRESY) for (const b of OKRESY) MAX_KM = Math.max(MAX_KM, vzdialenostKm(a, b));
const percento = km => Math.max(0, Math.round((1 - km / MAX_KM) * 100));

// náhodné čísla so semienkom (rovnaké pre všetkých hráčov v daný deň)
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
// Poradie okresov: každých 79 dní (jeden "cyklus") sa okresy zamiešajú nanovo,
// takže každý okres príde raz za cyklus, ale v inom poradí. Zamiešanie má pevné
// semienko (číslo cyklu), preto majú všetci hráči v ten istý deň ten istý okres.
// Cykly 0 až 4 (do 30.1.2027) používajú pôvodné poradie, aby sa nezmenil okres
// v deň, keď sa nová verzia nahrá.
const POVODNE_CYKLY = 4;
function zamiesaj(semienko) {
  const r = mulberry32(semienko), p = OKRESY.map((_, i) => i);
  for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  return p;
}
const PORADIA = new Map();
function poradieCyklu(c) {
  if (c <= POVODNE_CYKLY) return zamiesaj(79079);
  if (!PORADIA.has(c)) {
    const p = zamiesaj(79079 + c * 7919);
    // aby na seba nenadväzoval ten istý okres (koniec cyklu → začiatok ďalšieho)
    const pred = poradieCyklu(c - 1);
    if (p[0] === pred[pred.length - 1]) [p[0], p[1]] = [p[1], p[0]];
    PORADIA.set(c, p);
  }
  return PORADIA.get(c);
}
function okresDna(den) {
  const n = OKRESY.length, c = Math.floor((den - 1) / n);
  return OKRESY[poradieCyklu(c)[(den - 1) - c * n]];
}

function cisloDna(d = new Date()) {
  const dnes = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((dnes - START) / 86400000) + 1;
}
const DEN = cisloDna();
const CIEL_DNA = okresDna(DEN);
let CIEL = CIEL_DNA;
let rezim = 'den';        // 'den' = denná hra, 'trening' = neobmedzená
let semienkoTrening = 1;
const najdiOkres = meno => OKRESY.find(o => o.n === meno);

// ---------- uložené dáta ----------
function nacitaj(kluc, predvolene) {
  try {
    const h = JSON.parse(lsGet(kluc));
    return h && typeof h === 'object' && !Array.isArray(h) ? Object.assign(predvolene, h) : predvolene;
  } catch { return predvolene; }
}
const lsGet = k => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch { /* nedostupné */ } };
const uloz = (kluc, h) => { try { localStorage.setItem(kluc, JSON.stringify(h)); } catch { /* úložisko nedostupné */ } };

// Uložené dáta môže ktokoľvek zmeniť v prehliadači, preto ich pred použitím prečistíme.
const MENA_OKRESOV = new Set(OKRESY.map(o => o.n));
const cislo = (v, min, max, pred = 0) => Number.isInteger(v) && v >= min && v <= max ? v : pred;
const zoznamOkresov = (v, max = 79) => Array.isArray(v) ? [...new Set(v.filter(n => typeof n === 'string' && MENA_OKRESOV.has(n)))].slice(0, max) : [];
function ocistiStav(h) {
  const tipy = zoznamOkresov(h.tipy, MAX_POKUSOV);
  return { den: cislo(h.den, -100000, 100000), tipy, koniec: h.koniec === true, vyhra: h.vyhra === true && tipy.length > 0, uroven: cislo(h.uroven, 1, 3, 2) };
}
function ocistiStat(h) {
  const rozdelenie = Array.from({ length: MAX_POKUSOV }, (_, i) => cislo(Array.isArray(h.rozdelenie) ? h.rozdelenie[i] : 0, 0, 1e6));
  const pohladnice = (Array.isArray(h.pohladnice) ? h.pohladnice : [])
    .filter(x => x && MENA_OKRESOV.has(x.okres) && Number.isInteger(x.den) && Number.isInteger(x.pokusy) && x.pokusy >= 1 && x.pokusy <= MAX_POKUSOV)
    .slice(-5000).map(x => ({ den: x.den, okres: x.okres, pokusy: x.pokusy }));
  return {
    body: cislo(h.body, 0, 1e7), hrane: cislo(h.hrane, 0, 1e6), vyhry: cislo(h.vyhry, 0, 1e6), seria: cislo(h.seria, 0, 1e6), maxSeria: cislo(h.maxSeria, 0, 1e6),
    poslednaVyhra: Number.isInteger(h.poslednaVyhra) ? h.poslednaVyhra : null,
    rozdelenie, najdene: zoznamOkresov(h.najdene), pohladnice,
  };
}
let zvolenaUroven = cislo(Number(lsGet(KLUC_UROVEN)), 1, 3, 2);   // posledná voľba hráča
let urovenTrening = cislo(Number(lsGet(KLUC_UROVEN_TRENING)), 1, 3, 2);   // voľba v tréningu (samostatná)
let stav = ocistiStav(nacitaj(KLUC_STAV, { den: DEN, tipy: [], koniec: false, vyhra: false }));
if (stav.den !== DEN) stav = { den: DEN, tipy: [], koniec: false, vyhra: false, uroven: zvolenaUroven };
let stavDna = stav;
let stat = ocistiStat(nacitaj(KLUC_STAT, {}));

// úroveň aktuálnej hry: po 1. tipe je zamknutá (uložená v stave), dovtedy platí voľba hráča
const zamknutaUroven = (s = stav) => s.tipy.length > 0;
const urovenHry = (s = stav) => s.trening ? urovenTrening : zamknutaUroven(s) ? s.uroven : zvolenaUroven;
const bodyZaHru = (s = stav) => s.vyhra && !s.trening ? (MAX_POKUSOV + 1 - s.tipy.length) * urovenHry(s) : 0;
function ovcaUrovne(u, trieda = '') {
  const x = UROVNE[u];
  return pixelSvg(OVCA, 'ovca-uroven ' + trieda, Object.assign({}, FARBY, { W: x.farba, V: x.tien }));
}

function aktualnaSeria() {
  // séria platí, ak posledná výhra bola dnes alebo včera
  return stat.poslednaVyhra !== null && stat.poslednaVyhra >= DEN - 1 ? stat.seria : 0;
}

// ---------- texty bača ----------
const BACA_UVOD = [
  'Rozutekali sa mi ovce po celom Slovensku. V každom okrese jedna. Pomôžeš mi ich nájsť?',
  'Ohrada je poloprázdna a ja nemám pokoja. Poďme hľadať ďalšiu ovečku.',
  'Dnes ideme na hrad. Len sa mi nestrať, lebo ťa pôjdem hľadať aj s ovcami.',
  'Ovce sú na salaši, bryndza v sude. Môžeme ísť hádať.',
  'Kto pozná Slovensko, ten nezablúdi. A kto nepozná, ten aspoň pekne pochodí.',
  'Zober si krpce, dnes to bude dlhá cesta.',
];
const nahodne = zoznam => zoznam[Math.floor(Math.random() * zoznam.length)];
function hlaskaBaca(o, predosly) {
  const km = Math.round(vzdialenostKm(o, CIEL)), smer = SMERY[smerIndex(o, CIEL)], pct = percento(km);
  const casti = [];
  if (CIEL.s.includes(o.n)) casti.push(nahodne([`${o.n} je hneď vedľa! Ešte kúsok na ${smer}.`, `Tesne! Cieľ susedí s okresom ${o.n}. Choď na ${smer}.`]));
  else if (o.k === CIEL.k) casti.push(nahodne([`Si v správnom kraji. Teraz ešte ${km} km na ${smer}.`, `${o.k} kraj sedí! Len pohni na ${smer}, asi ${km} km.`]));
  else if (pct >= 85) casti.push(nahodne([`Teplo, teplo! Ešte kúsok na ${smer}.`, `Už to cítim v kostiach. Skús to na ${smer}.`]));
  else if (pct >= 65) casti.push(nahodne([`Prihrieva sa. Choď na ${smer}, ešte ${km} km.`, `Nie je to zlé. Zaveď ma ${km} km na ${smer}.`]));
  else if (pct >= 40) casti.push(nahodne([`Ešte ${km} km. Musíme na ${smer}.`, `Ovce by to došli za týždeň. ${km} km na ${smer}.`]));
  else casti.push(nahodne([`Zima, zima, až mi fúzy mrznú. Skús to ďaleko na ${smer}.`, `To je na druhom konci Slovenska. Celých ${km} km na ${smer}.`]));
  if (predosly) {
    const kmPred = vzdialenostKm(predosly, CIEL);
    if (km < kmPred - 5) casti.push(nahodne(['Lepšie ako predtým.', 'Ideme správnym smerom.']));
    else if (km > kmPred + 5) casti.push(nahodne(['Predtým si bol bližšie.', 'Hm, trochu sme sa vzdialili.']));
  }
  return casti.join(' ');
}
function hlaskaVyhra(pokusy) {
  return hlaskaVyhraZaklad(pokusy) + (rezim === 'den' ? ` A našla sa ovečka ${menoOvecky(CIEL.n)}!` : '');
}
function hlaskaVyhraZaklad(pokusy) {
  if (pokusy === 1) return nahodne([`Na prvý raz! ${CIEL.n} je ono. Klobúk dole!`, `Hneď prvý tip! Taký pastier sa len tak nevidí.`]);
  if (pokusy <= 3) return nahodne([`Výborne! ${CIEL.n} je ono. Trafil si ako valaška do pňa.`, `Presne tak, ${CIEL.n}! Ovce ti tlieskajú kopytami.`]);
  return nahodne([`Je to ${CIEL.n}! Dalo to robotu, ale zvládol si to.`, `Na poslednú chvíľu, ale trafil si. ${CIEL.n} je ono!`]);
}
function hlaskaNeznamy(text) {
  const t = bezDiakritiky(text);
  if (!t) return 'Najprv napíš názov okresu, kamarát.';
  const kraj = [...new Set(OKRESY.map(o => o.k))].find(k => t.startsWith(bezDiakritiky(k).slice(0, 6)) && t.includes('kraj') || bezDiakritiky(k) === t);
  if (kraj) return `${kraj} je kraj, ja potrebujem okres. Skús niektorý okres v ňom.`;
  if (t === 'bratislava' || t === 'kosice') return 'Bratislava aj Košice majú viac okresov. Vyber zo zoznamu, napríklad Bratislava I alebo Košice II.';
  const kratky = text.trim().slice(0, 25);
  return `„${kratky}“ medzi okresmi nepoznám. Začni písať a vyber si okres zo zoznamu.`;
}
function bublina(text) { $('#bublinaHra').textContent = text; bacaPovie($('#hra .baca')); }
// Len vzhľad: bača chvíľu hýbe ústami, keď povie novú vetu.
function bacaPovie(b, ms = 1400) {
  if (!b) return;
  b.classList.add('hovori'); clearTimeout(b._hovori);
  b._hovori = setTimeout(() => b.classList.remove('hovori'), ms);
}
// ---------- vykreslenie obrysov ----------
function rozsah(cesta) {
  const c = cesta.match(/-?\d+(\.\d+)?/g).map(Number);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i < c.length; i += 2) {
    x0 = Math.min(x0, c[i]); x1 = Math.max(x1, c[i]);
    y0 = Math.min(y0, c[i + 1]); y1 = Math.max(y1, c[i + 1]);
  }
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 };
}

// Obrys okresu ako "normálna mapa": papierová výplň, vrstevnice, mriežka a jantárový okraj.
function kresliObrys() {
  const r = rozsah(CIEL.d);
  const u = urovenHry();
  // stredná a ľahká: väčší výrez, aby bolo vidno kúsok susedov
  const okraj = Math.max(r.w, r.h) * (u === 3 ? 0.08 : 0.32);
  const svg = $('#obrys');
  svg.setAttribute('viewBox', `${r.x0 - okraj} ${r.y0 - okraj} ${r.w + 2 * okraj} ${r.h + 2 * okraj}`);
  const krok = Math.max(r.w, r.h) / 7;
  let mriezka = '';
  for (let x = Math.floor(r.x0 / krok) * krok; x < r.x1; x += krok) mriezka += `M${x},${r.y0 - 5}V${r.y1 + 5}`;
  for (let y = Math.floor(r.y0 / krok) * krok; y < r.y1; y += krok) mriezka += `M${r.x0 - 5},${y}H${r.x1 + 5}`;
  // vrstevnice: zmenšené kópie obrysu okolo ťažiska
  const [cx, cy] = projekcia(CIEL.lat, CIEL.lon);
  let vrstevnice = '';
  [0.78, 0.56, 0.34].forEach(m => {
    vrstevnice += `<path d="${CIEL.d}" transform="translate(${cx} ${cy}) scale(${m}) translate(${-cx} ${-cy})" />`;
  });
  svg.innerHTML = `
    <defs>
      <clipPath id="vnutro"><path d="${CIEL.d}"/></clipPath>
      <radialGradient id="teren" cx="50%" cy="45%" r="70%">
        <stop offset="0" stop-color="#cfe0a8"/><stop offset=".55" stop-color="#b8d08f"/><stop offset="1" stop-color="#e9dcb4"/>
      </radialGradient>
    </defs>
    ${u < 3 ? okolieObrysu(r, okraj, u) : ''}
    <path d="${CIEL.d}" fill="#0d0820" transform="translate(${okraj * (u === 3 ? 0.12 : 0.03)} ${okraj * (u === 3 ? 0.18 : 0.045)})"/>
    <path d="${CIEL.d}" fill="url(#teren)"/>
    <g clip-path="url(#vnutro)">
      <g fill="none" stroke="#8fae6a" stroke-width="1.2" vector-effect="non-scaling-stroke" opacity=".8">${vrstevnice}</g>
      <path d="${mriezka}" stroke="#7d6a9e" stroke-width="1" vector-effect="non-scaling-stroke" opacity=".35" fill="none"/>
    </g>
    <path d="${CIEL.d}" fill="none" stroke="#ffb84d" stroke-width="3.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
    ${u === 1 ? menaSusedov(r, okraj) : ''}`;
}
// Susedné okresy okolo obrysu (stredná: slabo, ľahká: okresy z rovnakého kraja svetlejšie)
function okolieObrysu(r, okraj, u) {
  let h = '';
  for (const o of OKRESY) {
    if (o === CIEL) continue;
    const q = rozsah(o.m);
    const v = okraj * 3; // širšie, aby bol okolo obrysu súvislý pás aj na širokom paneli
    if (q.x1 < r.x0 - v || q.x0 > r.x1 + v || q.y1 < r.y0 - v || q.y0 > r.y1 + v) continue;
    const kraj = u === 1 && o.k === CIEL.k;
    h += `<path d="${o.d}" fill="${kraj ? '#3a2c66' : '#1a1033'}" stroke="${kraj ? '#7d6aae' : '#3d2a70'}" stroke-width="1.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
  }
  return `<g opacity="${u === 1 ? 1 : .8}">${h}</g>`;
}
// Ľahká úroveň: mená susedov (popis sa drží vo výreze, aj keď je stred suseda mimo)
function menaSusedov(r, okraj) {
  const vel = Math.max(r.w, r.h) * 0.055;
  return CIEL.s.map(meno => {
    const o = najdiOkres(meno);
    let [x, y] = projekcia(o.lat, o.lon);
    const sirka = meno.length * vel * 0.3;
    x = Math.min(Math.max(x, r.x0 - okraj + sirka + vel * .3), r.x1 + okraj - sirka - vel * .3);
    y = Math.min(Math.max(y, r.y0 - okraj + vel * 1.1), r.y1 + okraj - vel * .5);
    return `<text x="${x}" y="${y}" class="obrys-sused" font-size="${vel}" text-anchor="middle">${meno}</text>`;
  }).join('');
}

// Mapa celého Slovenska (pre nápovedu a "Moju mapu").
function mapaSlovenska(svg, { zvyraznene = [], kruh = null, svieti = null } = {}) {
  svg.setAttribute('viewBox', kruh ? '-40 -40 470 280' : '-4 -4 390 200');
  let h = '';
  for (const o of OKRESY) {
    const nasiel = zvyraznene.includes(o.n);
    if (o.n === svieti) continue;
    h += `<path d="${o.m}" fill="${nasiel ? '#ffb84d' : '#221544'}" stroke="${nasiel ? '#a8571a' : '#3d2a70'}" stroke-width="1" vector-effect="non-scaling-stroke" stroke-linejoin="round"><title>${o.n}</title></path>`;
  }
  if (svieti) {
    const o = najdiOkres(svieti);
    h += `<path class="svieti" d="${o.m}" stroke="#0d0820" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`;
  }
  if (kruh) {
    h += `<circle cx="${kruh.x}" cy="${kruh.y}" r="${kruh.r}" fill="rgba(224,72,62,.25)" stroke="#e0483e" stroke-width="3" stroke-dasharray="6 4" vector-effect="non-scaling-stroke"/>`;
  }
  svg.innerHTML = h;
}

function kruhNapovedy() {
  // kruh s polomerom ~50 km, stred mierne posunutý (rovnako pre všetkých v daný deň)
  const r = mulberry32(rezim === 'den' ? DEN * 31 : semienkoTrening), [x, y] = projekcia(CIEL.lat, CIEL.lon);
  const uhol = r() * Math.PI * 2, posun = 10 + r() * 22;
  return { x: x + Math.cos(uhol) * posun, y: y + Math.sin(uhol) * posun, r: 45 };
}

// ---------- vykreslenie hry ----------
function riadokTipu(meno, novy) {
  const o = najdiOkres(meno);
  const spravny = meno === CIEL.n;
  const km = vzdialenostKm(o, CIEL), smer = smerIndex(o, CIEL), pct = spravny ? 100 : percento(km);
  const li = document.createElement('li');
  li.className = 'tip' + (spravny ? ' spravny' : '') + (novy ? ' novy' : '');
  const sipka = spravny ? ikonka('ciel') : ikonka(smer % 2 ? 'sipkaSikma' : 'sipkaRovna');
  const otocenie = spravny ? 0 : (smer % 2 ? (smer - 1) / 2 : smer / 2) * 90;
  // farba percenta: od fialovej (ďaleko) po jantárovú (blízko)
  const t = pct / 100;
  const mix = (a, b) => Math.round(a + (b - a) * t * t);
  const farba = spravny ? '#4a8f4f' : `rgb(${mix(0x3d, 0xff)},${mix(0x2a, 0xb8)},${mix(0x70, 0x4d)})`;
  li.innerHTML = `
    <span class="tip-meno">${o.n}</span>
    <span class="tip-km">${Math.round(km)} km</span>
    <span class="tip-smer" title="${spravny ? 'Cieľ' : SMERY[smer]}" style="transform:rotate(${otocenie}deg)">${sipka}</span>
    <span class="tip-pct" style="background:${farba};color:${pct > 45 ? '#0d0820' : '#f4ead2'}">${pct}%</span>`;
  return li;
}

function vykresliHru(novyTip = false) {
  $('#pokusy').textContent = stav.koniec ? `${stav.tipy.length}/${MAX_POKUSOV}` : `Pokus ${stav.tipy.length + 1}/${MAX_POKUSOV}`;
  const u = urovenHry();
  $('#urovenZnak').innerHTML = `${ovcaUrovne(u)}<b>x${u}</b>`;
  $('#urovenZnak').title = `${UROVNE[u].meno}, ${UROVNE[u].nazov} úroveň`;
  $('#btnMapaNazvov').hidden = rezim !== 'trening';
  vykresliUrovenTrening();
  const ol = $('#tipy');
  ol.innerHTML = '';
  stav.tipy.forEach((m, i) => ol.appendChild(riadokTipu(m, novyTip && i === stav.tipy.length - 1)));
  // prázdne riadky sa nekreslia, počet pokusov ukazuje štítok na mape
  $('.tipy-panel').hidden = !stav.tipy.length;
  vykresliNapovedy();
  $('#tipForma').hidden = stav.koniec;
  $('#koniec').hidden = !stav.koniec;
  $('#hra').classList.toggle('hotovo', stav.koniec);
  $('#obrysMeno').hidden = !(stav.koniec && stav.vyhra);
  $('#obrysMeno').textContent = CIEL.n;
  $('#hraCislo').textContent = rezim === 'den' ? '#' + DEN : 'TRÉNING';
  if (stav.koniec) {
    $('#koniecNadpis').textContent = stav.vyhra ? 'Trafil si!' : 'Tentoraz nie';
    $('#koniecText').textContent = stav.vyhra
      ? `${CIEL.n} na ${stav.tipy.length}. pokus.`
      : `Bol to okres ${CIEL.n}.`;
    const b = bodyZaHru();
    $('#koniecBody').innerHTML = rezim === 'den'
      ? `<b>+${b} b</b><span>${stav.vyhra ? `${MAX_POKUSOV + 1 - stav.tipy.length} × ${u}` : 'bez bodov'}</span>`
      : `<span>tréning,<br>bez bodov</span>`;
    mapaSlovenska($('#mapaVysledku'), { svieti: CIEL.n });
    $('#najdenaOvca').innerHTML = stav.vyhra
      ? `${ovecka(CIEL.n, { trieda: 'velka' })}<div><small>${rezim === 'den' ? 'Je doma!' : 'Z tréningu'}</small><b>${menoOvecky(CIEL.n)}</b></div>`
      : `${ovecka(CIEL.n, { silueta: true, trieda: 'velka' })}<div><small>Ušla</small><b>Schováva sa</b></div>`;
    const z = zaujimavost(CIEL);
    $('#faktText').textContent = z.fakt;
    $('#faktCisla').textContent = z.cisla;
    $('#odpocet').hidden = rezim !== 'den';
    $('#btnZdielat').hidden = $('#btnStat').hidden = rezim !== 'den';
    $('#btnDalsi').hidden = rezim === 'den';
    $('#btnPohladnica').hidden = !(rezim === 'den' && stav.vyhra);
    aktualizujOdpocet();
  }
  $$('.seria-cislo').forEach(e => e.textContent = aktualnaSeria());
}

// Všetky bačove rady v jednom paneli pod obrysom: odomknuté riadky + jeden riadok so zámkom (ďalšia rada)
function vykresliNapovedy() {
  const zle = stav.tipy.filter(t => t !== CIEL.n).length;
  const riadok = (stitok, text) => `<div class="rada"><span class="rada-stitok">${stitok}</span><p>${text}</p></div>`;
  let h = riadok('V OKRESE', uvodnaNapoveda(CIEL.n));
  let dalsia = null;
  for (const n of NAPOVEDY) {
    if (!(zle >= n.po || stav.koniec)) { dalsia = dalsia || n; continue; }
    // po 4. zlom tipe sa riadok KRAJ len doplní (netreba ďalší riadok)
    if (n.typ === 'kraj') h += riadok('KRAJ', `${CIEL.k} kraj${lenKraj() && !stav.koniec ? '. <b>Tipuj už len tu.</b>' : ''}`);
    else if (n.typ === 'hadanka') h += riadok('HÁDANKA', HADANKY[CIEL.n] || '');
  }
  if (dalsia) h += `<div class="rada rada-zamknuta">${ikonka('zamok')}<p>Ďalšia rada po ${dalsia.po}. zlom tipe</p></div>`;
  $('#rady').innerHTML = h;
  $('#napovedy').innerHTML = '';
  $('#miniMapaPanel').hidden = true;
}

// ---------- tipovanie ----------
function tipni(meno) {
  if (stav.koniec) return;
  const o = OKRESY.find(x => bezDiakritiky(x.n) === bezDiakritiky(meno));
  if (!o) { zvuk('zle'); ovcaReaguj('zle'); return bublina(hlaskaNeznamy(meno)); }
  if (stav.tipy.includes(o.n)) { zvuk('zle'); ovcaReaguj('zle'); return bublina(`${o.n} si už skúšal. Skús iný okres.`); }
  if (lenKraj() && o.k !== CIEL.k) { zvuk('zle'); ovcaReaguj('zle'); return bublina(`${o.n} je mimo. Ovečka je určite v ${CIEL.k.slice(0, -1)}om kraji, tipuj len tam.`); }
  if (!stav.tipy.length && rezim === 'den') { stav.uroven = zvolenaUroven; }
  const predosly = stav.tipy.length ? najdiOkres(stav.tipy[stav.tipy.length - 1]) : null;
  stav.tipy.push(o.n);
  const spravny = o.n === CIEL.n;
  if (spravny || stav.tipy.length >= MAX_POKUSOV) ukonciHru(spravny);
  if (rezim === 'den') uloz(KLUC_STAV, stav);

  const pct = percento(vzdialenostKm(o, CIEL));
  if (spravny) { zvuk('vyhra'); oslava(); }
  else if (stav.koniec) { zvuk('prehra'); ovcaReaguj('zle'); }
  else { zvuk('tip', pct); ovcaReaguj(pct >= 85 || CIEL.s.includes(o.n) ? 'blizko' : 'zle'); }

  if (spravny) bublina(hlaskaVyhra(stav.tipy.length));
  else if (stav.koniec) bublina(rezim === 'den' ? `Ach jaj, bol to ${CIEL.n}. Nevadí, zajtra pôjdeme znova.` : `Ach jaj, bol to ${CIEL.n}. Poď, skúsime ďalší okres.`);
  else bublina(hlaskaBaca(o, predosly));

  $('#tipPole').value = '';
  zatvorNavrhy();
  vykresliHru(true);
  vykresliUvod();
  if (stav.koniec) setTimeout(() => $('#koniec').scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
  if (stav.koniec && rezim === 'den') setTimeout(() => otvorStatistiky(), 3200);
}
// po 4. zlom tipe sa dá tipovať už len v kraji cieľa
const lenKraj = () => stav.tipy.filter(t => t !== CIEL.n).length >= NAPOVEDY[2].po;
function ukonciHru(vyhra) {
  stav.koniec = true; stav.vyhra = vyhra;
  if (rezim !== 'den') return;   // tréning sa do štatistík nepočíta
  udalost(vyhra ? 'vyhra' : 'prehra', vyhra ? `Výhra na ${stav.tipy.length}. pokus` : 'Prehra');
  stat.hrane++;
  if (vyhra) {
    stat.vyhry++;
    stat.body += bodyZaHru();
    stat.seria = stat.poslednaVyhra === DEN - 1 ? stat.seria + 1 : 1;
    stat.maxSeria = Math.max(stat.maxSeria, stat.seria);
    stat.poslednaVyhra = DEN;
    stat.rozdelenie[stav.tipy.length - 1]++;
    if (!stat.najdene.includes(CIEL.n)) stat.najdene.push(CIEL.n);
    stat.pohladnice.push({ den: DEN, okres: CIEL.n, pokusy: stav.tipy.length });
  } else {
    stat.seria = 0;
  }
  uloz(KLUC_STAT, stat);
}

// ---------- našepkávač ----------
let vybranyNavrh = -1;
function zatvorNavrhy() { $('#navrhy').hidden = true; vybranyNavrh = -1; }
function ukazNavrhy() {
  const q = bezDiakritiky($('#tipPole').value);
  const ul = $('#navrhy');
  if (!q) return zatvorNavrhy();
  const zoznam = OKRESY.filter(o => bezDiakritiky(o.n).includes(q) && !stav.tipy.includes(o.n) && (!lenKraj() || o.k === CIEL.k))
    .sort((a, b) => bezDiakritiky(a.n).indexOf(q) - bezDiakritiky(b.n).indexOf(q)).slice(0, 6);
  if (!zoznam.length) return zatvorNavrhy();
  ul.innerHTML = zoznam.map((o, i) => `<li data-meno="${o.n}" class="${i === vybranyNavrh ? 'vybrany' : ''}">${o.n}</li>`).join('');
  ul.hidden = false;
}

// ---------- okná ----------
function otvorOkno(nadpis, html) {
  $('#oknoNadpis').textContent = nadpis;
  $('#oknoObsah').innerHTML = html;
  $('#okno').hidden = false;
  vlozIkonky($('#oknoObsah'));
}
function zatvorOkno() { $('#okno').hidden = true; }

function otvorStatistiky() {
  const max = Math.max(1, ...stat.rozdelenie);
  const dnes = stavDna.vyhra ? stavDna.tipy.length - 1 : -1;
  otvorOkno('Štatistiky', `
    <div class="stat-mriezka">
      <div><b>${stat.hrane}</b><span>hrané</span></div>
      <div><b>${stat.hrane ? Math.round(stat.vyhry / stat.hrane * 100) : 0}%</b><span>výhry</span></div>
      <div><b>${aktualnaSeria()}</b><span>séria</span></div>
      <div><b>${stat.maxSeria}</b><span>najdlhšia</span></div>
    </div>
    <div class="stat-body"><span>Body spolu</span><b>${stat.body} b</b></div>
    <h3>Na koľký pokus</h3>
    <div class="rozdelenie">
      ${stat.rozdelenie.map((v, i) => `<div>${i + 1}<i class="${i === dnes ? 'dnes' : ''}" style="width:${8 + v / max * 80}%">${v}</i></div>`).join('')}
    </div>
    ${stavDna.koniec ? `<p style="margin-top:14px"></p><button class="btn btn-velke" style="font-size:22px" data-akcia="zdielaj"><span data-ikonka="zdielat"></span>ZDIEĽAŤ</button>` : ''}`);
}

function otvorPomoc() { otvorSprievodcu(); }

// Ukážkové dáta: ako bude vyzerať mapa a pohľadnice po čase hrania (nič sa neukladá).
function ukazkoveData() {
  const r = mulberry32(2026), vyber = [...OKRESY].sort(() => r() - .5);
  const ba = OKRESY.filter(o => o.k === 'Bratislavský').map(o => o.n);
  const najdene = [...new Set([...ba, ...vyber.map(o => o.n)])].slice(0, 40);
  const pohladnice = najdene.slice(0, 16).map((n, i) => ({ den: DEN - 16 + i, okres: n, pokusy: 1 + Math.floor(r() * 6) }));
  return { najdene, pohladnice };
}
let vUkazke = false; // počas ukážky sa nedá klikať na ovečky ani ukladať pohľadnice
const UKAZKA_PRUH = (co) => `<div class="ukazka-pruh"><span class="stitok-ukazka">UKÁŽKA</span><p>Takto bude vyzerať ${co}, keď budeš hrať niekoľko týždňov. Nie sú to tvoje dáta, mená okresov sú skryté a nič sa tu nedá uložiť ani poslať.</p></div>`;
const odkazUkazky = (fn, ukazka) => `<button class="odkaz-ukazka" data-akcia="${fn}" data-ukazka="${!ukazka}">${ukazka ? 'Späť na moje dáta' : 'Pozrieť ukážku, ako to bude vyzerať'}</button>`;

let ohradaNajdene = [];
// Bača stojí nad ohradou a hovorí podľa počtu nájdených oviec
function vetaOhrady(n) {
  if (n === 0) return 'Prázdna ohrada. Aspoň sa tu dobre zametá.';
  if (n <= 9) return 'Jedna je doma! Ostatné sú ešte na výlete.';
  if (n <= 39) return 'Už je tu živo. Len kto to bude všetko kŕmiť?';
  if (n <= 78) return 'Ohrada je plná po okraj. Budem musieť nadstaviť plot.';
  return 'Celý kŕdeľ spolu. Idem si ľahnúť, zobuďte ma o rok.';
}
const VETA_NOVA_OVCA = 'Vitaj doma! Rozprávať budeš potom, najprv sa najedz.';
const VETA_KLIK_OVCA = 'Táto prišla s pohľadnicou. Mne nikdy žiadnu nenapísala.';
// dnes našiel novú ovečku? (len denná hra, nie ukážka)
const novaOvcaDnes = () => stavDna.den === DEN && stavDna.vyhra && !vUkazke;
const bacaOhradaHtml = n => `<span class="ohrada-baca">${baca()}</span><div class="bublina ohrada-bublina" id="bublinaOhrada">${novaOvcaDnes() ? VETA_NOVA_OVCA : vetaOhrady(n)}</div>`;
function otvorMojuMapu(ukazka = false) {
  const najdene = ukazka ? ukazkoveData().najdene : stat.najdene;
  vUkazke = ukazka;
  ohradaNajdene = najdene;
  const pocty = {};
  for (const o of OKRESY) { pocty[o.k] = pocty[o.k] || [0, 0]; pocty[o.k][1]++; if (najdene.includes(o.n)) pocty[o.k][0]++; }
  const poradie = [...OKRESY].sort((a, b) => a.k.localeCompare(b.k, 'sk') || a.n.localeCompare(b.n, 'sk'));
  otvorOkno(`Ohrada ${najdene.length}/79`, `
    ${ukazka ? UKAZKA_PRUH('tvoja ohrada') : ''}
    <p>Bačovi sa rozutekali ovce. V každom okrese sa schovala jedna. Každá ovečka, ktorú nájdeš, sa vráti sem do ohrady.${ukazka ? '' : ' Ťukni na ňu a dozvieš sa, odkiaľ je.'}</p>
    <div class="ohrada-vstup">${bacaOhradaHtml(najdene.length)}</div>
    <div class="ohrada">
      ${poradie.map(o => najdene.includes(o.n)
        ? (ukazka ? `<span class="ohrada-ovca">${ovecka(o.n)}</span>` : `<button class="ohrada-ovca" data-akcia="ovecka" data-okres="${o.n}" title="${menoOvecky(o.n)} (${o.n})">${ovecka(o.n)}</button>`)
        : `<span class="ohrada-ovca chyba" title="Ešte sa schováva">${ovecka(o.n, { silueta: true })}</span>`).join('')}
    </div>
    <div class="ovecka-detail" id="oveckaDetail" hidden></div>
    <h3>Moja mapa</h3>
    <div class="postup"><i style="width:${najdene.length / 79 * 100}%"></i><span>${Math.round(najdene.length / 79 * 100)}% Slovenska</span></div>
    <svg class="velka-mapa" id="velkaMapa"></svg>
    <h3>Podľa krajov</h3>
    <div class="kraje">${Object.entries(pocty).map(([k, [a, b]]) =>
      `<div class="${a === b ? 'hotovy' : ''}"><span>${k}</span><b>${a}/${b}</b></div>`).join('')}</div>
    <p style="margin-top:12px"></p>
    <button class="btn btn-fialove" style="width:100%" data-akcia="statistiky"><span data-ikonka="statistiky"></span>ŠTATISTIKY</button>
    ${odkazUkazky('otvorMojuMapu', ukazka)}`);
  mapaSlovenska($('#velkaMapa'), { zvyraznene: najdene });
}
function ukazOvecku(okres) {
  const d = $('#oveckaDetail');
  d.innerHTML = `${ovecka(okres, { trieda: 'velka' })}<div><b>${menoOvecky(okres)}</b><small>z okresu ${okres}</small><p>${FAKTY[okres] || ''}</p></div>`;
  d.hidden = false;
  const bo = $('#bublinaOhrada'); if (bo) { bo.textContent = VETA_KLIK_OVCA; bacaPovie($('.ohrada-baca .baca')); }
  d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  zvuk('klik');
}
const MEDAILY = { 1: ['zlata', 'ZLATÁ'], 2: ['strieborna', 'STRIEBORNÁ'], 3: ['bronzova', 'BRONZOVÁ'] };
let zobrazenePohladnice = [];
function pohladnicaHtml(x, i) {
  if (vUkazke) return pohladnicaUkazkaHtml(x, i);
  const o = najdiOkres(x.okres), r = rozsah(o.d), m = Math.max(r.w, r.h) * .12;
  const [trieda, medaila] = MEDAILY[x.pokusy] || ['', ''];
  return `<button class="pohladnica ${trieda}" style="transform:rotate(${i % 2 ? 1.5 : -1.5}deg)" data-akcia="pohladnica" data-index="${zobrazenePohladnice.indexOf(x)}" title="Klikni a ulož si ju ako obrázok">
    <div class="pohladnica-obraz" style="background:${pozadieCss(vybavenaPolozka('pozadie'))}">
      <svg viewBox="${r.x0 - m} ${r.y0 - m} ${r.w + 2 * m} ${r.h + 2 * m}" preserveAspectRatio="xMidYMid meet">
        <path d="${o.d}" fill="#0d0820" transform="translate(${m * .15} ${m * .2})"/>
        <path d="${o.d}" fill="#b8d08f" stroke="#ffb84d" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
      </svg>
      <span class="znamka">${logo()}</span>
      <span class="pohladnica-ovca">${ovecka(o.n)}</span>
      ${medaila ? `<span class="medaila">${medaila}</span>` : ''}
    </div>
    <small>Pozdrav z okresu</small>
    <b>${o.n}</b>
    <em>${FAKTY[o.n] || ''}</em>
    <span>#${x.den} · ${x.pokusy}. pokus</span>
  </button>`;
}
// Pohľadnica v ukážke: bez mena okresu a bez zaujímavosti, nedá sa na ňu kliknúť ani ju uložiť.
function pohladnicaUkazkaHtml(x, i) {
  const o = najdiOkres(x.okres), r = rozsah(o.d), m = Math.max(r.w, r.h) * .12;
  const [trieda, medaila] = MEDAILY[x.pokusy] || ['', ''];
  return `<div class="pohladnica ukazkova ${trieda}" style="transform:rotate(${i % 2 ? 1.5 : -1.5}deg)" title="Len ukážka">
    <div class="pohladnica-obraz" style="background:${pozadieCss(vybavenaPolozka('pozadie'))}">
      <svg viewBox="${r.x0 - m} ${r.y0 - m} ${r.w + 2 * m} ${r.h + 2 * m}" preserveAspectRatio="xMidYMid meet">
        <path d="${o.d}" fill="#0d0820" transform="translate(${m * .15} ${m * .2})"/>
        <path d="${o.d}" fill="#b8d08f" stroke="#ffb84d" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
      </svg>
      <span class="znamka">${logo()}</span>
      <span class="pohladnica-ovca">${ovecka(o.n)}</span>
      ${medaila ? `<span class="medaila">${medaila}</span>` : ''}
      <span class="ukazka-peciatka">UKÁŽKA</span>
    </div>
    <small>Pozdrav z okresu</small>
    <b>? ? ?</b>
    <em>Tu bude zaujímavosť o okrese, ktorý uhádneš.</em>
    <span>${x.pokusy}. pokus</span>
  </div>`;
}
function krajovaPohladnica(kraj, hotovo, spolu) {
  const okresy = OKRESY.filter(o => o.k === kraj);
  const vsetky = okresy.map(o => o.m).join(' ');
  const r = rozsah(vsetky), m = Math.max(r.w, r.h) * .08;
  if (hotovo < spolu) {
    return `<div class="krajova zamknuta">${ikonka('zamok')}<span>Špeciálna pohľadnica ${krajGen(kraj)} kraja.<br>Chýba ti ešte ${spolu - hotovo} z ${spolu} okresov.</span></div>`;
  }
  return `<div class="krajova">
    <svg viewBox="${r.x0 - m} ${r.y0 - m} ${r.w + 2 * m} ${r.h + 2 * m}">${okresy.map(o => `<path d="${o.m}" fill="#ffb84d" stroke="#a8571a" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`).join('')}</svg>
    <div><small>Špeciálna pohľadnica</small><b>${kraj} kraj</b><span>Zbierka kompletná!</span></div>
  </div>`;
}
function otvorPohladnice(ukazka = false) {
  const vsetky = ukazka ? ukazkoveData().pohladnice : stat.pohladnice;
  vUkazke = ukazka;
  zobrazenePohladnice = ukazka ? [] : vsetky;
  // pre každý okres najlepšia pohľadnica (najmenej pokusov)
  const najlepsie = {};
  for (const x of vsetky) if (!najlepsie[x.okres] || x.pokusy < najlepsie[x.okres].pokusy) najlepsie[x.okres] = x;
  const pocetV = k => Object.values(najlepsie).filter(x => najdiOkres(x.okres).k === k).length;
  const celkom = k => OKRESY.filter(o => o.k === k).length;
  const kraje = [...new Set(OKRESY.map(o => o.k))].sort((a, b) => (pocetV(b) === celkom(b)) - (pocetV(a) === celkom(a)) || pocetV(b) - pocetV(a));
  const album = kraje.map(k => {
    const spolu = OKRESY.filter(o => o.k === k).length;
    const karty = Object.values(najlepsie).filter(x => najdiOkres(x.okres).k === k).sort((a, b) => b.den - a.den);
    return `<section class="album-kraj">
      <h3>${k} kraj <span>${karty.length}/${spolu}</span></h3>
      ${krajovaPohladnica(k, karty.length, spolu)}
      ${karty.length ? `<div class="pohladnice">${karty.map(pohladnicaHtml).join('')}</div>` : ''}
    </section>`;
  }).join('');
  otvorOkno(`Album pohľadníc ${Object.keys(najlepsie).length}/79`, `
    ${ukazka ? UKAZKA_PRUH('tvoj album') : ''}
    <p>Za každý uhádnutý okres dostaneš pohľadnicu. Na 1. pokus je zlatá, na 2. strieborná, na 3. bronzová. Keď zozbieraš celý kraj, dostaneš špeciálnu pohľadnicu.${ukazka ? '' : ' Klikni na pohľadnicu a ulož si ju ako obrázok.'}</p>
    ${vsetky.length ? album : `<p class="prazdne">Zatiaľ žiadne. Uhádni dnešný okres a dostaneš prvú pohľadnicu.</p>`}
    ${odkazUkazky('otvorPohladnice', ukazka)}`);
}
// ---------- zdieľanie ----------
function textNaZdielanie() {
  const stav = stavDna, CIEL = CIEL_DNA;
  const vysledok = stav.vyhra ? `${stav.tipy.length}/${MAX_POKUSOV}` : `X/${MAX_POKUSOV}`;
  const riadky = stav.tipy.map(m => {
    const o = najdiOkres(m);
    if (m === CIEL.n) return 'CIEĽ 100%';
    const km = vzdialenostKm(o, CIEL);
    return `${Math.round(km)} km ${SMERY_SKRATKY[smerIndex(o, CIEL)]} ${percento(km)}%`;
  });
  const u = urovenHry(stav);
  return `MAPOFKA #${DEN} ${UROVNE[u].velke} ${vysledok} +${bodyZaHru(stav)} b\n${riadky.join('\n')}\n${location.href.split('#')[0]}`;
}
async function zdielaj() {
  const text = textNaZdielanie();
  try {
    if (navigator.share) { await navigator.share({ text }); return; }
  } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(text); ukazHlasku('Skopírované do schránky'); }
  catch { ukazHlasku('Zdieľanie sa nepodarilo'); }
}

// ---------- drobnosti ----------
let casHlasky;
function ukazHlasku(t) {
  const h = $('#hlaska');
  h.textContent = t; h.hidden = false;
  clearTimeout(casHlasky);
  casHlasky = setTimeout(() => h.hidden = true, 1800);
}
function vlozIkonky(koren = document) {
  koren.querySelectorAll('[data-ikonka]').forEach(e => { if (!e.firstChild) e.innerHTML = ikonka(e.dataset.ikonka); });
}

function vykresliUvod() {
  const s = aktualnaSeria();
  $$('.seria-cislo').forEach(e => e.textContent = s);
  $$('.seria-slovo').forEach(e => e.textContent = s === 1 ? 'deň' : (s >= 2 && s <= 4 ? 'dni' : 'dní'));
  $$('.cislo-dna').forEach(e => e.textContent = '#' + DEN);
  $('#mapaPocet').textContent = `${stat.najdene.length}/79`;
  $('#bodyLista').textContent = zostatokMinci();   // mince na míňanie v obchode
  $('#pohladnicePocet').textContent = stat.pohladnice.length;
  $('#dnesnaStav').textContent = stavDna.koniec
    ? (stavDna.vyhra ? `Hotovo na ${stavDna.tipy.length}. pokus. Zajtra nová cesta.` : 'Dnes to nevyšlo. Zajtra nová cesta.')
    : stavDna.tipy.length ? `Rozohraté s ovečkou ${UROVNE[urovenHry(stavDna)].meno}: pokus ${stavDna.tipy.length + 1}/${MAX_POKUSOV}.` : '';
  vykresliVyberUrovne();
  $('#btnHrat').firstChild.textContent = stavDna.koniec ? 'VÝSLEDOK ' : stavDna.tipy.length ? 'POKRAČOVAŤ ' : 'HRAŤ ';
  $('#bublinaUvod').textContent = naladaBaca(s); bacaPovie($('#uvod .baca'));
  $$('#uvod [data-baca] .baca').forEach(b => { b.classList.remove('nalada-0', 'nalada-1', 'nalada-2', 'nalada-3'); b.classList.add('nalada-' + (s >= 7 ? 3 : s >= 3 ? 2 : s >= 1 ? 1 : 0)); });
  if (typeof aktualizujOdpocet === 'function' && stavDna.koniec) aktualizujOdpocet();
}

// Výber úrovne na úvode: tri ovečky. Po 1. tipe dňa sa výber zamkne až do zajtra.
// Výber úrovne: bača stojí na lúke a vedľa neho jedna ovečka. Ťuknutím na ňu sa mení úroveň
// (Trávka → Medulienka → Ohnivka → Trávka). Po 1. tipe dňa je zamknutá až do zajtra.
const VETY_UROVNE = {
  1: 'Trávka! Uvidíš susedov aj s menami. Pekne zľahka, body x1.',
  2: 'Medulienka! Uvidíš obrysy susedov. Zlatá stredná cesta, body x2.',
  3: 'Ohnivka! Len holý obrys, nič viac. Zato body x3!',
};
function vykresliVyberUrovne() {
  const zamk = zamknutaUroven(stavDna), dnes = urovenHry(stavDna), x = UROVNE[dnes];
  $('#vyberUrovne').innerHTML = `
    <button class="ovca-vyber" ${zamk ? 'disabled' : ''} title="${zamk ? 'Úroveň je na dnes zamknutá' : 'Ťukni a zmeň úroveň'}">
      ${ovcaUrovne(dnes)}
      <span class="ovca-vyber-text">
        <span class="ovca-vyber-meno"><b>${x.meno}</b><i class="nasobok" style="background:${x.farba}">x${dnes}</i></span>
        ${zamk ? `<span class="ovca-vyber-zmen zamknute">${ikonka('zamok')}DNES ZAMKNUTÉ</span>`
               : `<span class="ovca-vyber-zmen"><span class="sip-l">${ikonka('sipkaRovna')}</span>ZMEŇ ÚROVEŇ<span class="sip-p">${ikonka('sipkaRovna')}</span></span>`}
      </span>
    </button>`;
  $('#dnesnaStav').hidden = !zamk;
}
// Výber úrovne v tréningu: tri malé ovečky pod obrysom. Ukladá sa zvlášť (KLUC_UROVEN_TRENING),
// dennú úroveň, jej zámok, body ani sériu nemení. Dá sa meniť kedykoľvek, obrys sa hneď prekreslí.
const VETY_TRENING = {
  1: 'Trávka! Susedia aj s menami. Tu sa body nerátajú, tak len zľahka.',
  2: 'Medulienka! Uvidíš obrysy susedov. Na tréning akurát.',
  3: 'Ohnivka! Len holý obrys. Dobrý tréning na ťažké dni.',
};
function vykresliUrovenTrening() {
  const el = $('#treningUroven');
  el.hidden = rezim !== 'trening';
  if (el.hidden) return;
  el.innerHTML = [1, 2, 3].map(u => `
    <button type="button" class="tu-ovca${u === urovenTrening ? ' zvolena' : ''}" data-u="${u}" aria-pressed="${u === urovenTrening}" title="${UROVNE[u].meno}, ${UROVNE[u].nazov} úroveň">
      ${ovcaUrovne(u)}<span>${UROVNE[u].meno}</span>
    </button>`).join('');
}
// Tréning: mapa Slovenska s farebnými krajmi, ťuknutím na okres sa ukáže jeho meno
const FARBY_KRAJOV = {
  'Bratislavský': '#e0483e', 'Trnavský': '#ff8a3d', 'Trenčiansky': '#e86aa0', 'Nitriansky': '#f2d24a',
  'Žilinský': '#6fbf5a', 'Banskobystrický': '#4aa3a0', 'Prešovský': '#5b7fd6', 'Košický': '#a77bd6',
};
function otvorMapuNazvov() {
  otvorOkno('Mapa s názvami', `
    <p>Ťukni na okres a ukáže sa jeho meno.</p>
    <div class="mapa-nazov" id="mapaNazov">Ťukni na mapu</div>
    <svg class="velka-mapa mapa-nazvov" viewBox="-4 -4 390 200">${OKRESY.map(o =>
      `<path d="${o.m}" fill="${FARBY_KRAJOV[o.k]}" data-akcia="nazovOkresu" data-okres="${o.n}"/>`).join('')}</svg>
    <div class="kraje-legenda">${Object.entries(FARBY_KRAJOV).map(([k, f]) => `<span><i style="background:${f}"></i>${k}</span>`).join('')}</div>`);
}
function ukazNazovOkresu(el) {
  const o = najdiOkres(el.dataset.okres); if (!o) return;
  $$('.mapa-nazvov .zvoleny').forEach(p => p.classList.remove('zvoleny'));
  el.classList.add('zvoleny'); el.parentNode.appendChild(el);
  $('#mapaNazov').textContent = `${o.n} · ${o.k} kraj`;
  zvuk('klik');
}

function ukazObrazovku(id) {
  $('#uvod').hidden = id !== 'uvod';
  $('#hra').hidden = id !== 'hra';
  window.scrollTo(0, 0);
}

// ---------- zaujímavosť o okrese ----------
const PORADIE_ROZLOHY = [...OKRESY].sort((a, b) => b.a - a.a).map(o => o.n);
function zaujimavost(o) {
  const p = PORADIE_ROZLOHY.indexOf(o.n) + 1;
  const velkost = p === 1 ? 'je to najväčší okres Slovenska'
    : p === 79 ? 'je to najmenší okres Slovenska'
    : p <= 40 ? `je to ${p}. najväčší okres z 79` : `je to ${80 - p}. najmenší okres z 79`;
  const kraj = o.k.slice(0, -1) + 'om';
  const susedia = o.s.length === 1 ? `Susedí len s okresom ${o.s[0]}` : `Susedí s okresmi ${o.s.slice(0, -1).join(', ')} a ${o.s[o.s.length - 1]}`;
  return { fakt: FAKTY[o.n] || '', cisla: `Okres ${o.n} leží v ${kraj} kraji, má ${o.a.toLocaleString('sk-SK')} km² a ${velkost}. ${susedia}.` };
}
// ---------- odpočet do ďalšej hry ----------
function aktualizujOdpocet() {
  const t = new Date(), zajtra = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1);
  const s = Math.max(0, Math.floor((zajtra - t) / 1000));
  if (cisloDna(t) !== DEN) return location.reload();
  const cas = [s / 3600 | 0, (s % 3600) / 60 | 0, s % 60].map(n => String(n).padStart(2, '0')).join(':');
  $('#odpocet').innerHTML = `Ďalšia cesta o <b>${cas}</b>`;
  if (stavDna.koniec) $('#dnesnaStav').innerHTML = (stavDna.vyhra ? `Hotovo na ${stavDna.tipy.length}. pokus.` : 'Dnes to nevyšlo.') + ` Ďalšia cesta o <b>${cas}</b>`;
}
setInterval(aktualizujOdpocet, 1000);

// ---------- 8-bit zvuky ----------
const KLUC_ZVUK = 'mapofka-zvuk';
let zvukZap = lsGet(KLUC_ZVUK) !== '0';
let audio;
function ton(f, t, d, typ = 'square', v = 0.06) {
  const o = audio.createOscillator(), g = audio.createGain();
  o.type = typ; o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + d + 0.02);
}
function zvuk(druh, pct = 0) {
  if (!zvukZap) return;
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  const t = audio.currentTime;
  if (druh === 'tip') { ton(200 + pct * 5, t, 0.08); ton(260 + pct * 7, t + 0.09, 0.12); }
  if (druh === 'zle') { ton(140, t, 0.1); ton(110, t + 0.1, 0.18); }
  if (druh === 'vyhra') { [523, 659, 784, 1047].forEach((f, i) => ton(f, t + i * 0.1, 0.13)); ton(784, t + 0.45, 0.1); ton(1047, t + 0.56, 0.45); }
  if (druh === 'prehra') { [392, 330, 262, 196].forEach((f, i) => ton(f, t + i * 0.18, 0.22, 'triangle', 0.1)); }
  if (druh === 'klik') ton(880, t, 0.04, 'square', 0.03);
}
function vykresliZvuk() {
  $$('.btn-zvuk').forEach(b => { b.innerHTML = ikonka(zvukZap ? 'zvuk' : 'zvukVyp'); b.classList.toggle('vypnuty', !zvukZap); });
}

// ---------- oslava výhry ----------
function oslava() {
  const b = $('#hra .baca');
  b.classList.remove('tancuje'); void b.offsetWidth; b.classList.add('tancuje');
  b.onanimationend = () => b.classList.remove('tancuje');
  const box = $('#konfety'), farby = ['#ffb84d', '#e0483e', '#f4ead2', '#4a8f4f', '#2c4fa3'];
  box.innerHTML = '';
  for (let i = 0; i < 40; i++) {
    const k = document.createElement('i');
    k.style.left = Math.random() * 100 + '%';
    k.style.background = farby[i % farby.length];
    k.style.animationDelay = Math.random() * 0.8 + 's';
    k.style.animationDuration = 1.6 + Math.random() * 1.2 + 's';
    box.appendChild(k);
  }
  setTimeout(() => box.innerHTML = '', 3500);
  ovcaReaguj('vyhra');
}

// ---------- nálada baču podľa série ----------
function naladaBaca(s) {
  if (stavDna.koniec) return stavDna.vyhra
    ? (s >= 7 ? `Už ${s} dní v rade! Takého pastiera by som bral na salaš hneď.` : 'Dnes máš hotovo. Príď zajtra, ovce budú čakať.')
    : 'Dnes to nevyšlo, ale nevešaj hlavu. Zajtra pôjdeme znova.';
  if (s === 0) return BACA_UVOD[DEN % BACA_UVOD.length];
  if (s <= 2) return `Pekne si začal, séria ${s} ${s === 1 ? 'deň' : 'dni'}. Nepokaz to!`;
  if (s <= 6) return `Séria ${s} dní! Ovce sú na teba hrdé.`;
  if (s <= 29) return `${s} dní v rade! Už ťa poznajú aj v susednej dedine.`;
  return `${s} dní! Si legenda salaša. Pripravil som ti bryndzu.`;
}

// ---------- ovca ----------
function ovcaReaguj(typ) {
  const o = $('#hra .ovca'), bub = $('#hra .ovca-bublina');
  if (!o) return;
  o.classList.remove('ovca-zle', 'ovca-skace'); void o.offsetWidth;
  o.classList.add(typ === 'zle' ? 'ovca-zle' : 'ovca-skace');
  bub.textContent = typ === 'zle' ? nahodne(['Bééé!', 'Mééé...', 'Béé?']) : typ === 'vyhra' ? 'Hurá-bé!' : 'Mé-mé!';
  bub.hidden = false;
  clearTimeout(ovcaReaguj.t);
  ovcaReaguj.t = setTimeout(() => { bub.hidden = true; if (typ !== 'vyhra') o.classList.remove('ovca-zle', 'ovca-skace'); }, typ === 'vyhra' ? 3000 : 1400);
}

// ---------- ročné obdobia ----------
function rocneObdobie() {
  const m = new Date().getMonth();
  const obd = m === 11 || m <= 1 ? 'zima' : m <= 4 ? 'jar' : m <= 7 ? 'leto' : 'jesen';
  document.body.classList.add(obd);
  const farby = { zima: ['#f4ead2', '#d9cdf2'], jar: ['#f7b6c8', '#f4ead2'], leto: ['#ffe08a', '#ffb84d'], jesen: ['#e0483e', '#ffb84d', '#a8571a'] }[obd];
  const box = $('#obdobie'), pocet = obd === 'zima' ? 45 : 18;
  for (let i = 0; i < pocet; i++) {
    const v = document.createElement('i');
    const velkost = obd === 'zima' ? (i % 3 ? 4 : 6) : 6;
    v.style.cssText = `left:${Math.random() * 100}%;width:${velkost}px;height:${velkost}px;background:${farby[i % farby.length]};animation-duration:${(obd === 'leto' ? 6 : 7) + Math.random() * 8}s;animation-delay:${-Math.random() * 14}s`;
    box.appendChild(v);
  }
}

// ---------- pohľadnica ako obrázok ----------
async function kresliPohladnicu(x, skryt) {
  await document.fonts.ready;
  const W = 900, H = 600, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d'), o = najdiOkres(x.okres);
  const [trieda, medaila] = MEDAILY[x.pokusy] || ['', ''];
  const pozadie = { zlata: '#ffd77a', strieborna: '#dfe3ee', bronzova: '#e8ac7a' }[trieda] || '#f4ead2';
  g.fillStyle = '#0d0820'; g.fillRect(0, 0, W, H);
  g.fillStyle = pozadie; g.fillRect(12, 12, W - 24, H - 24);
  // obrázok
  const ox = 40, oy = 40, ow = W - 80, oh = 300;
  await kresliPozadiePohladnice(g, ox, oy, ow, oh);   // obchod.js: vybrané pozadie
  g.strokeStyle = '#0d0820'; g.lineWidth = 6; g.strokeRect(ox, oy, ow, oh);
  if (skryt) {
    g.fillStyle = '#ffb84d'; g.font = '700 150px "Pixelify Sans"'; g.textAlign = 'center';
    g.fillText('?', W / 2, oy + oh / 2 + 52);
  } else {
    const r = rozsah(o.d), sc = Math.min((ow - 80) / r.w, (oh - 60) / r.h);
    g.save();
    g.translate(ox + ow / 2 - (r.x0 + r.w / 2) * sc, oy + oh / 2 - (r.y0 + r.h / 2) * sc);
    g.scale(sc, sc);
    const cesta = new Path2D(o.d);
    g.save(); g.translate(6 / sc, 8 / sc); g.fillStyle = '#0d0820'; g.fill(cesta); g.restore();
    g.fillStyle = '#b8d08f'; g.fill(cesta);
    g.lineWidth = 5 / sc; g.strokeStyle = '#ffb84d'; g.lineJoin = 'round'; g.stroke(cesta);
    g.restore();
  }
  // ovečka vľavo dole v obrázku
  {
    const riadky = mriezkaOvecky(o.n), px = 6, sx = ox + 20, sy = oy + oh - 22 * px - 6;
    const paleta = Object.assign({}, FARBY, { U: '#8a4ac0', H: '#b0702e', D: '#7fd4ff', W: VLNA_KRAJA[o.k] || '#f4ead2' });
    // tmavý obrys
    riadky.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') { g.fillStyle = '#0d0820'; g.fillRect(sx + x * px - 3, sy + y * px - 3, px + 6, px + 6); } }));
    riadky.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') { g.fillStyle = paleta[ch]; g.fillRect(sx + x * px, sy + y * px, px, px); } }));
  }
  // známka
  // známka s logom MAPOFKA (zúbkovaný okraj)
  {
    const v = 3, lx = W - 150, ly = 54, z = 8;
    g.fillStyle = '#f4ead2'; g.fillRect(lx - z, ly - z, 32 * v + 2 * z, 32 * v + 2 * z);
    g.fillStyle = '#3d2a70';
    for (let i = 0; i <= 32 * v + 2 * z; i += 12) {
      g.fillRect(lx - z + i, ly - z - 3, 6, 6); g.fillRect(lx - z + i, ly + 32 * v + z - 3, 6, 6);
      g.fillRect(lx - z - 3, ly - z + i, 6, 6); g.fillRect(lx + 32 * v + z - 3, ly - z + i, 6, 6);
    }
    LOGO.forEach((r, y) => [...r].forEach((ch, x) => { g.fillStyle = LOGO_FARBY[ch]; g.fillRect(lx + x * v, ly + y * v, v, v); }));
  }
  if (medaila) {
    g.font = '700 28px "Pixelify Sans"'; const tw = g.measureText(medaila).width;
    g.fillStyle = '#0d0820'; g.fillRect(56, 56, tw + 28, 44);
    g.fillStyle = pozadie; g.textAlign = 'left'; g.fillText(medaila, 70, 88);
  }
  // texty
  g.textAlign = 'left'; g.fillStyle = '#5a4a7a'; g.font = '500 24px Rubik';
  g.fillText(skryt ? 'Pozdrav z dnešnej cesty' : `Pozdrav z okresu · ovečka ${menoOvecky(o.n)}`, 40, 380);
  g.fillStyle = '#0d0820'; g.font = '700 46px "Pixelify Sans"';
  g.fillText(skryt ? `Uhádol som na ${x.pokusy}. pokus!` : o.n, 40, 428);
  g.font = '400 23px Rubik'; g.fillStyle = '#1a1033';
  const text = skryt ? `Našiel som ďalšiu bačovu ovečku. Ktorý okres to bol? Skús to aj ty, nič neprezradím.` : (FAKTY[o.n] || '');
  let riadok = '', y = 470;
  for (const slovo of text.split(' ')) {
    if (g.measureText(riadok + slovo).width > W - 90) { g.fillText(riadok, 40, y); riadok = ''; y += 30; }
    riadok += slovo + ' ';
  }
  g.fillText(riadok, 40, y);
  g.textAlign = 'right'; g.font = '700 26px "Pixelify Sans"'; g.fillStyle = '#a8571a';
  g.fillText(`MAPOFKA #${x.den}`, W - 40, H - 34);
  return c;
}
async function zdielajPohladnicu(index, skryt = false) {
  const x = typeof index === 'number' ? zobrazenePohladnice[index] : index;
  if (!x) return;
  const c = await kresliPohladnicu(x, skryt);
  const blob = await new Promise(r => c.toBlob(r, 'image/png'));
  const nazov = `mapofka-${x.den}${skryt ? '' : '-' + bezDiakritiky(x.okres)}.png`;
  const subor = new File([blob], nazov, { type: 'image/png' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [subor] })) { await navigator.share({ files: [subor], text: `MAPOFKA #${x.den}` }); return; }
  } catch (e) { if (e.name === 'AbortError') return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = nazov; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  ukazHlasku('Pohľadnica uložená do Stiahnutých súborov');
}

// ---------- štatistika návštev (GoatCounter) ----------
// Posiela len názov udalosti, žiadne osobné údaje. Ak GoatCounter nie je načítaný, nič sa nestane.
function udalost(nazov, popis) {
  try {
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      window.goatcounter.count({ path: nazov, title: popis, event: true });
    }
  } catch { /* štatistika nesmie pokaziť hru */ }
}

// ---------- režimy ----------
function zacniDen() {
  rezim = 'den'; CIEL = CIEL_DNA; stav = stavDna; mapaOtvorena = false;
  if (!stav.koniec && !stav.tipy.length) udalost('hra-zaciatok', 'Začatá denná hra');
  kresliObrys(); vykresliHru();
  $('#bublinaHra').textContent = stav.koniec ? 'Dnešnú cestu máš za sebou. Skús tréning, kým čakáš na zajtra.' : 'Tak čo, kamarát? Pozri na ten obrys a tipni si.';
  ukazObrazovku('hra');
}
function zacniTrening() {
  rezim = 'trening';
  udalost('trening', 'Tréning');
  let o; do { o = OKRESY[Math.floor(Math.random() * OKRESY.length)]; } while (o === CIEL);
  CIEL = o; semienkoTrening = Math.floor(Math.random() * 1e9);
  stav = { tipy: [], koniec: false, vyhra: false, trening: true }; mapaOtvorena = false;
  kresliObrys(); vykresliHru();
  $('#bublinaHra').textContent = 'Tréning! Tu sa nič nepočíta, tak sa nehanbi a tipuj.';
  ukazObrazovku('hra');
}

// ---------- štart ----------
document.querySelectorAll('[data-baca]').forEach(e => e.innerHTML = baca());
document.querySelectorAll('[data-ovca-ikona]').forEach(e => e.innerHTML = pixelSvg(OVCA, 'ikonka-ovca'));
rocneObdobie();
vlozIkonky();
vykresliUvod();
kresliObrys();
vykresliHru();
spustiObchod();   // obchod.js: vybavená ovečka, rámik, tlačidlo obchodu

// Prechod z úvodu do hry: bača s ovečkou odkráča, obrazovka sa prekryje a v hre bača prikráča.
// Len vizuálny efekt, hra sa spustí rovnako. Pri "obmedziť pohyb" v systéme sa preskočí.
let prechodBezi = false;
function prechodDoHry(spusti) {
  const bezPohybu = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (bezPohybu || prechodBezi) { if (!prechodBezi) spusti(); return; }
  prechodBezi = true;
  const uvod = $('#uvod .baca-obal'), opona = document.createElement('div');
  opona.className = 'prechod-opona';
  opona.classList.add('pozadie-slovensko');
  opona.innerHTML = '<svg class="prechod-mapa"></svg>' + `<div class="prechod-chodec baca-obal">${uvod.innerHTML.replace(/<span class="ovca-bublina"[^>]*>[^<]*<\/span>/, '')}</div>`;
  mapaSlovenska(opona.querySelector('.prechod-mapa'), { zvyraznene: stat.najdene });
  uvod.classList.add('odchadza');
  setTimeout(() => { document.body.appendChild(opona); opona.classList.add('zakry'); }, 300);
  setTimeout(() => {
    spusti();
    const hra = $('#hra .baca-obal');
    hra.classList.remove('prichadza'); void hra.offsetWidth; hra.classList.add('prichadza');
    opona.classList.replace('zakry', 'odkry');
  }, 900);
  setTimeout(() => {
    opona.remove(); uvod.classList.remove('odchadza');
    $('#hra .baca-obal').classList.remove('prichadza'); prechodBezi = false;
  }, 1500);
}
$('#btnHrat').onclick = () => { zvuk('klik'); prechodDoHry(zacniDen); };
$('#vyberUrovne').onclick = e => {
  const b = e.target.closest('.ovca-vyber');
  if (!b || b.disabled || zamknutaUroven(stavDna)) return;
  zvolenaUroven = zvolenaUroven % 3 + 1;
  $('#bublinaUvod').textContent = VETY_UROVNE[zvolenaUroven]; bacaPovie($('#uvod .baca'));
  lsSet(KLUC_UROVEN, String(zvolenaUroven));
  if (!stavDna.tipy.length) stavDna.uroven = zvolenaUroven;
  zvuk('klik'); vykresliVyberUrovne();
  $('.ovca-vyber .ovca-uroven').classList.add('skok');
};
$('#btnMapaNazvov').onclick = otvorMapuNazvov;
$('#treningUroven').onclick = e => {
  const b = e.target.closest('.tu-ovca');
  if (!b || rezim !== 'trening') return;
  const u = Number(b.dataset.u);
  if (u === urovenTrening) return;
  urovenTrening = u;
  lsSet(KLUC_UROVEN_TRENING, String(u));
  zvuk('klik');
  kresliObrys(); vykresliHru();
  $('#bublinaHra').textContent = VETY_TRENING[u];
  const o = $(`#treningUroven .tu-ovca[data-u="${u}"] .ovca-uroven`); if (o) o.classList.add('skok');
};
$('#btnTrening').onclick = () => { zvuk('klik'); zacniTrening(); };
$('#btnPohladnica').onclick = () => zdielajPohladnicu({ den: DEN, okres: CIEL_DNA.n, pokusy: stavDna.tipy.length }, true);
$('#btnDalsi').onclick = () => { zvuk('klik'); zacniTrening(); };
$$('.btn-zvuk').forEach(b => b.onclick = () => { zvukZap = !zvukZap; lsSet(KLUC_ZVUK, zvukZap ? '1' : '0'); vykresliZvuk(); zvuk('klik'); });
vykresliZvuk();
$('#btnSpat').onclick = () => { vykresliUvod(); ukazObrazovku('uvod'); };
$('#btnPomoc').onclick = otvorPomoc;
$('#btnMapa').onclick = () => otvorMojuMapu();
$('#btnPohladnice').onclick = () => otvorPohladnice();
$('#btnStat').onclick = otvorStatistiky;
$('#btnZdielat').onclick = zdielaj;
$('#oknoZatvor').onclick = zatvorOkno;
// kliky v okne (namiesto onclick v HTML, kvôli bezpečnostnej politike CSP)
$('#oknoObsah').addEventListener('click', e => {
  const b = e.target.closest('[data-akcia]');
  if (!b) return;
  const ukazka = b.dataset.ukazka === 'true';
  switch (b.dataset.akcia) {
    case 'zdielaj': zdielaj(); break;
    case 'zatvor': zatvorOkno(); break;
    case 'statistiky': otvorStatistiky(); break;
    case 'otvorMojuMapu': otvorMojuMapu(ukazka); break;
    case 'otvorPohladnice': otvorPohladnice(ukazka); break;
    case 'ovecka': if (!vUkazke && najdiOkres(b.dataset.okres)) ukazOvecku(b.dataset.okres); break;
    case 'pohladnica': if (!vUkazke) zdielajPohladnicu(Number(b.dataset.index)); break;
    case 'nazovOkresu': ukazNazovOkresu(b); break;
  }
});
$('#okno').onclick = e => { if (e.target.id === 'okno') zatvorOkno(); };

$('#tipForma').onsubmit = e => {
  e.preventDefault();
  const navrhy = $$('#navrhy li');
  if (!$('#navrhy').hidden && navrhy.length) {
    tipni(navrhy[Math.max(0, vybranyNavrh)].dataset.meno);
  } else {
    tipni($('#tipPole').value.trim());
  }
};
$('#tipPole').oninput = () => { vybranyNavrh = -1; ukazNavrhy(); };
$('#tipPole').onkeydown = e => {
  const pocet = $$('#navrhy li').length;
  if (!pocet) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); vybranyNavrh = (vybranyNavrh + 1) % pocet; ukazNavrhy(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); vybranyNavrh = (vybranyNavrh - 1 + pocet) % pocet; ukazNavrhy(); }
  if (e.key === 'Escape') zatvorNavrhy();
};
$('#navrhy').onclick = e => { const li = e.target.closest('li'); if (li) tipni(li.dataset.meno); };
document.addEventListener('click', e => { if (!e.target.closest('.tip-pole-obal')) zatvorNavrhy(); });

if (!lsGet(KLUC_VITANIE)) otvorPomoc();
