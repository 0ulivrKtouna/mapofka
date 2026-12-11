// ===== MAPOFKA – obchod u baču (len kozmetika) =====
// Mince = body, ktoré hráč získal v dennej hre (stat.body). Míňaním sa "Body spolu" NEZNIŽUJÚ:
// minuté mince si pamätáme zvlášť, zostatok = stat.body - minute.
// Nič z obchodu nemení hru: žiadne nápovedy, žiadna záchrana série. Mince sa nedajú kúpiť za peniaze.

const KLUC_OBCHOD = 'mapofka-obchod';

// ---------- katalóg ----------
// Ovečky: farba vlny (W) a fliačikov (V). Bielka je zadarmo a má ju každý.
// Ovečka z ikonky.js s dvoma voľnými riadkami navrchu pre čiapky a korunky.
const OVCA_OBCHOD = ['........................', '........................', ...OVCA];
// d = doplnok: [x, y, riadok] sa nakreslí cez ovečku (bodka = nechať pôvodné)
const OBCHOD_OVCE = [
  { id: 'bielka',     meno: 'Bielka',     cena: 0,   popis: 'Bačova verná ovečka.', W: '#f4ead2', V: '#d9cdf2' },
  { id: 'uhlienka',   meno: 'Uhlienka',   cena: 30,  popis: 'Čierna ovca so zvončekom.', W: '#6a5f84', V: '#8f84ad',
    d: [[15, 11, 'RR'], [15, 12, 'AA'], [15, 13, 'YA']] },
  { id: 'bryndzovka', meno: 'Bryndzovka', cena: 40,  popis: 'Nesie hrudku syra zo salaša.', W: '#fff8e6', V: '#e9dcb4',
    d: [[5, 0, '.AAAAA.'], [5, 1, 'AYjYYYA'], [5, 2, 'AYYYjYA'], [5, 3, 'AAAAAAA']] },
  { id: 'janosicka',  meno: 'Jánošíčka',  cena: 60,  popis: 'Klobúk s pierkom a valaška.', W: '#f4ead2', V: '#d9cdf2',
    d: [[15, 0, 'j'], [15, 1, 'jj'], [16, 2, 'j'], [17, 2, 'TTTTT'], [17, 3, 'TTTTT'], [17, 4, 'RRRRR'], [15, 5, 'LLLLLLLL'],
        [5, 0, 'GGG'], [5, 1, 'GGGT'], [6, 2, 'G.T'], [9, 3, 'T'], [10, 4, 'T'], [11, 5, 'T']] },
  { id: 'turistka',   meno: 'Turistka',   cena: 70,  popis: 'Ruksak a palica, ide na Rysy.', W: '#f4ead2', V: '#d9cdf2',
    d: [[6, 0, '.RRRR.'], [6, 1, 'RRRRRR'], [6, 2, 'ROOOOR'], [6, 3, 'RRRRRR'], [6, 4, '.MMMM.'],
        [22, 9, 'K'], [22, 10, 'G'], [22, 11, 'G'], [22, 12, 'G'], [22, 13, 'G'], [22, 14, 'G'], [22, 15, 'G'], [22, 16, 'G'], [22, 17, 'K']] },
  { id: 'kupelnicka', meno: 'Kúpeľníčka', cena: 80,  popis: 'Uterák na hlave ako v Piešťanoch.', W: '#f4ead2', V: '#d9cdf2', p: { D: '#7fd4ff', Q: '#2c8fb0' },
    d: [[18, 2, 'DD'], [17, 3, 'DDDD'], [16, 4, 'DDDDDD'], [16, 5, 'QDQDQDQ']] },
  { id: 'mrazienka',  meno: 'Mrazienka',  cena: 90,  popis: 'Čiapka a šál, prišla z Tatier.', W: '#c4ecff', V: '#86c8ec',
    d: [[19, 0, 'WW'], [19, 1, 'WW'], [17, 2, 'BBBBB'], [16, 3, 'BRBRBRB'], [16, 4, 'BBBBBBB'], [16, 5, 'WWWWWWW'],
        [14, 8, 'RR'], [14, 9, 'WW'], [14, 10, 'RR'], [14, 11, 'RR'], [14, 12, 'R.'], [14, 13, 'W.']] },
  { id: 'hokejistka', meno: 'Hokejistka', cena: 100, popis: 'Prilba, hokejka a národný dres.', W: '#f4ead2', V: '#f4ead2',
    d: [[17, 3, 'BBBB'], [16, 4, 'BBBBBB'], [16, 5, 'BjjjjBB'], [0, 8, 'BBBBBBBBBBBBBBB'], [1, 9, 'RRRRRRRRRRRRRRR'],
        [21, 11, 'T'], [21, 12, 'T'], [20, 13, 'T'], [20, 14, 'T'], [19, 15, 'K'], [19, 16, 'K'], [16, 17, 'KKKK']] },
  { id: 'piratka',    meno: 'Pirátka',    cena: 110, popis: 'Šatka, páska cez oko a náušnica.', W: '#f4ead2', V: '#d9cdf2',
    d: [[16, 4, 'RRRRRR'], [16, 5, 'RjRRjRR'], [18, 7, 'G'], [17, 8, 'GEE'], [18, 9, 'EE'], [15, 9, 'A'], [0, 9, 'RjRjRjRjRjRjRjR'], [1, 10, 'jRjRjRjRjRjRjRj']] },
  { id: 'vysivanka',  meno: 'Vyšívanka',  cena: 140, popis: 'Ľudový pás ako z Čičmian.', W: '#f4ead2', V: '#f4ead2',
    d: [[0, 8, 'RRRRRRRRRRRRRRR'], [0, 9, 'KWRWKWRWKWRWKWR'], [1, 10, 'RRRRRRRRRRRRRRR'], [17, 6, 'RWRWR']] },
  { id: 'rockerka',   meno: 'Rockerka',   cena: 160, popis: 'Číro, okuliare a gitara.', W: '#5a5070', V: '#7d7299',
    d: [[18, 1, 'R.R'], [17, 2, 'RRRR'], [17, 3, 'RRRR'], [17, 4, 'RRRR'], [17, 7, 'YYYYYY'], [17, 8, 'YKKYKK'],
        [7, 5, 'K'], [6, 6, 'T'], [5, 7, 'T'], [4, 8, 'T'], [1, 9, '.RRR'], [0, 10, 'RRKRR'], [0, 11, 'RRRRR'], [1, 12, 'RRR']] },
  { id: 'kozmonautka', meno: 'Kozmonautka', cena: 200, popis: 'Prilba s anténkou, letí ku hviezdam.', W: '#e8edf5', V: '#c9c9d6', p: { D: '#7fd4ff' },
    d: [[19, 0, 'R'], [19, 1, 'G'], [19, 2, 'G'], [17, 3, 'GGGGG'], [16, 4, 'GGGGGGG'], [16, 5, 'GDDDDDG'], [17, 7, 'DDDDD'], [17, 8, 'DDjeDD'],
        [3, 5, 'jjjj'], [3, 6, 'BBBB'], [3, 7, 'RRRR']] },
  { id: 'duhovka',    meno: 'Dúhovka',    cena: 250, popis: 'Pásikavá od hlavy po chvost.', W: '#f4ead2', V: '#f4ead2', vzor: 'duha' },
  { id: 'zlatka',     meno: 'Zlatka',     cena: 400, popis: 'Zlaté rúno a korunka.', W: '#ffcf3a', V: '#fff3b0',
    d: [[16, 2, 'A.AA.A'], [16, 3, 'AYAAYA'], [16, 4, 'AAAAAA'], [16, 5, 'RARARA']] },
  { id: 'diamantova', meno: 'Diamantová', cena: 800, popis: 'Trblieta sa. Najvzácnejšia zo všetkých.', W: '#bdf3ff', V: '#ffffff', p: { D: '#7fd4ff', Q: '#2c8fb0' },
    d: [[18, 1, '.D.'], [17, 2, 'DjD'], [17, 3, 'QDQ'], [18, 4, 'Q'], [1, 0, 'Y'], [0, 1, 'YjY'], [1, 2, 'Y'], [13, 0, 'j'], [22, 4, 'Y'], [21, 5, 'YjY'], [22, 6, 'Y']] },
];
// Rámiky okolo obrysu okresu v hre (trieda na .obrys-panel)
const OBCHOD_RAMIKY = [
  { id: 'zakladny',  meno: 'Základný',      cena: 0,   popis: 'Fialový rám bez ozdôb.' },
  { id: 'dreveny',   meno: 'Drevený plot',  cena: 40,  popis: 'Ako ohrada na salaši.' },
  { id: 'kamenny',   meno: 'Tatranský kameň', cena: 70, popis: 'Pevný ako štít.' },
  { id: 'ludovy',    meno: 'Ľudový vzor',   cena: 120, popis: 'Červeno-biela výšivka.' },
  { id: 'zlaty',     meno: 'Zlatý rám',     cena: 300, popis: 'Pre majstrov mapy.' },
];
// Pozadia pohľadníc. Súmrak sú pôvodné pásy farieb. Ostatné sú pixelové krajinky (mriežka 96 x 48),
// alebo obrázky z pozadia hry. Rovnaké dáta kreslí album (SVG) aj uložená pohľadnica (canvas).
const OBCHOD_POZADIA = [
  { id: 'sumrak',    meno: 'Súmrak',            cena: 0,   popis: 'Pôvodné pozadie.', pasy: [['#3d2a70', 0], ['#6a4aa8', .3], ['#e89a8a', .55], ['#2f6a3a', .7]] },
  { id: 'luka',      meno: 'Letná lúka',        cena: 40,  popis: 'Slnko, oblaky a kvety na lúke.', scena: 'luka' },
  { id: 'noc',       meno: 'Hviezdna noc',      cena: 40,  popis: 'Na salaši sa ešte svieti.', scena: 'noc' },
  { id: 'zima',      meno: 'Zimné Tatry',       cena: 80,  popis: 'Zasnežené štíty a smreky.', scena: 'zima' },
  { id: 'dunaj',     meno: 'Západ nad Dunajom', cena: 80,  popis: 'Slnko zapadá za Devín.', scena: 'dunaj' },
  { id: 'hrad',      meno: 'Bratislavský hrad', cena: 100, popis: 'Ako na úvode hry.', obraz: 'mapofka-pozadie-bratislava-pc.png', stred: [.5, .6] },
  { id: 'tatry',     meno: 'Tatry v noci',      cena: 100, popis: 'Ako počas hádania.', obraz: 'mapofka-pozadie-tatry-pc.png', stred: [.5, .5] },
  { id: 'modrotlac', meno: 'Modrotlač',         cena: 150, popis: 'Ľudový kvetinový vzor.', scena: 'modrotlac' },
];

// ---------- pixelové krajinky: zoznam obdĺžnikov [x, y, šírka, výška, farba] ----------
const SCENA_W = 96, SCENA_H = 48;
function nahodaScena(sem) { let a = sem; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; }
function scenaObdlzniky(druh) {
  const r = [], R = (x, y, w, h, f) => r.push([x, y, w, h, f]);
  const pas = (y0, y1, f) => R(0, y0, SCENA_W, y1 - y0, f);
  const prechod = (y, f) => { for (let x = 0; x < SCENA_W; x += 2) R(x + (y % 2), y, 1, 1, f); };   // pixelové prelínanie
  const kopec = (fn, f) => { for (let x = 0; x < SCENA_W; x++) { const y = Math.round(fn(x)); R(x, y, 1, SCENA_H - y, f); } };
  const kruh = (cx, cy, rr, f) => { for (let y = -rr; y <= rr; y++) { const w = Math.round(Math.sqrt(rr * rr - y * y)); R(cx - w, cy + y, 2 * w + 1, 1, f); } };
  const nah = nahodaScena(druh.length * 977 + 13);
  if (druh === 'luka') {
    pas(0, 12, '#6cb6e8'); pas(12, 24, '#93cdf0'); pas(24, 48, '#b8e2f7'); prechod(12, '#6cb6e8'); prechod(24, '#93cdf0');
    kruh(80, 9, 6, '#ffb84d'); kruh(80, 9, 5, '#ffe08a');
    for (const [cx, cy] of [[14, 8], [44, 13]]) { R(cx, cy, 14, 3, '#ffffff'); R(cx + 3, cy - 2, 7, 2, '#ffffff'); R(cx + 1, cy + 3, 12, 1, '#d9ecf8'); }
    kopec(x => 27 + 4 * Math.sin(x / 9), '#7cc46a');
    kopec(x => 35 + 3 * Math.sin(x / 7 + 1), '#4a8f4f');
    for (let i = 0; i < 26; i++) { const x = Math.floor(nah() * SCENA_W), y = 39 + Math.floor(nah() * 8); R(x, y, 1, 1, ['#e0483e', '#ffe08a', '#f4ead2', '#e86aa0'][i % 4]); }
    for (let x = 2; x < 34; x += 6) R(x, 34 + Math.round(3 * Math.sin(x / 7 + 1)) - 5, 1, 6, '#8a5a2b');
    R(2, 31, 32, 1, '#a8713a'); R(2, 33, 32, 1, '#a8713a');
  }
  if (druh === 'noc') {
    pas(0, 14, '#0d0820'); pas(14, 26, '#1a1033'); pas(26, 48, '#2a1d50'); prechod(14, '#0d0820'); prechod(26, '#1a1033');
    for (let i = 0; i < 46; i++) R(Math.floor(nah() * SCENA_W), Math.floor(nah() * 30), 1, 1, i % 5 ? '#f4ead2' : '#ffe08a');
    kruh(78, 9, 5, '#f4ead2'); kruh(80, 8, 4, '#0d0820');
    kopec(x => 32 + 3 * Math.sin(x / 10), '#1d1440');
    kopec(x => 38 + 2 * Math.sin(x / 6 + 2), '#120c26');
    // salaš so svetlom v okne
    for (let i = 0; i < 6; i++) R(18 + i, 30 - i, 14 - 2 * i, 1, '#3d2a70');
    R(19, 31, 12, 7, '#2a1d50'); R(23, 33, 3, 3, '#ffb84d'); R(28, 34, 2, 4, '#0d0820'); R(29, 23, 2, 4, '#2a1d50');
  }
  if (druh === 'zima') {
    pas(0, 14, '#8fb6e0'); pas(14, 28, '#b4d0ee'); pas(28, 48, '#d6e6f7'); prechod(14, '#8fb6e0'); prechod(28, '#b4d0ee');
    const hrebene = [30, 24, 18, 22, 12, 17, 9, 15, 20, 14, 19, 26, 22, 28];
    const vyska = x => { const t = x / (SCENA_W / (hrebene.length - 1)), i = Math.floor(t), f = t - i; return hrebene[i] + (hrebene[Math.min(i + 1, hrebene.length - 1)] - hrebene[i]) * f; };
    kopec(vyska, '#7d8fb8');
    for (let x = 0; x < SCENA_W; x++) { const y = Math.round(vyska(x)); if (y < 22) R(x, y, 1, Math.max(1, Math.round((22 - y) / 2)), '#f4f8fc'); }
    for (let x = 0; x < SCENA_W; x += 2) R(x, Math.round(vyska(x)) + 6, 1, 1, '#6a7aa3');
    kopec(x => 38 + 2 * Math.sin(x / 8), '#f4f8fc');
    for (const sx of [6, 15, 70, 82, 90]) { for (let i = 0; i < 7; i++) R(sx - Math.floor(i / 2), 30 + i, 1 + 2 * Math.floor(i / 2), 1, '#2f6a3a'); R(sx, 37, 1, 2, '#5a3a1e'); R(sx - 1, 32, 1, 1, '#f4f8fc'); R(sx + 1, 34, 1, 1, '#f4f8fc'); }
  }
  if (druh === 'dunaj') {
    pas(0, 8, '#9a2c4a'); pas(8, 15, '#e0483e'); pas(15, 21, '#ff8a3d'); pas(21, 28, '#ffb84d');
    prechod(8, '#9a2c4a'); prechod(15, '#e0483e'); prechod(21, '#ff8a3d');
    kruh(54, 27, 9, '#ffe08a'); kruh(54, 27, 7, '#fff3b0');
    kopec(x => 27 - Math.max(0, 6 - Math.abs(x - 16) / 2), '#5a2240');
    R(12, 15, 3, 6, '#3a1430'); R(15, 17, 5, 4, '#3a1430'); R(12, 14, 1, 1, '#3a1430'); R(14, 14, 1, 1, '#3a1430');   // zrúcanina Devína
    pas(28, 48, '#1d3578'); pas(28, 30, '#3a1430');
    for (let i = 0; i < 30; i++) R(Math.floor(nah() * SCENA_W), 31 + Math.floor(nah() * 17), 2 + Math.floor(nah() * 4), 1, '#2c4fa3');
    for (let y = 31, w = 12; y < 47; y += 2, w = Math.max(2, w - 1)) R(54 - Math.floor(w / 2), y, w, 1, y % 4 ? '#ffb84d' : '#ffe08a');
  }
  if (druh === 'modrotlac') {
    pas(0, 0 + SCENA_H, '#1d3578');
    for (let y = 0; y < SCENA_H; y += 12) for (let x = ((y / 12) % 2) * 6; x < SCENA_W; x += 12) {
      R(x + 2, y + 1, 1, 1, '#f4ead2'); R(x + 1, y + 2, 3, 1, '#f4ead2'); R(x + 2, y + 3, 1, 1, '#f4ead2'); R(x + 2, y + 2, 1, 1, '#ffb84d');
      R(x + 0, y + 2, 1, 1, '#9fc3e8'); R(x + 4, y + 2, 1, 1, '#9fc3e8'); R(x + 2, y + 5, 1, 2, '#9fc3e8'); R(x + 1, y + 6, 1, 1, '#9fc3e8'); R(x + 3, y + 6, 1, 1, '#9fc3e8');
      R(x + 8, y + 8, 1, 1, '#f4ead2');
    }
  }
  return r;
}
const SCENY_SVG = {};
function scenaUrl(druh) {
  if (!SCENY_SVG[druh]) {
    const rects = scenaObdlzniky(druh).map(([x, y, w, h, f]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`).join('');
    SCENY_SVG[druh] = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${SCENA_W * 4}" height="${SCENA_H * 4}" viewBox="0 0 ${SCENA_W} ${SCENA_H}" shape-rendering="crispEdges">${rects}</svg>`);
  }
  return SCENY_SVG[druh];
}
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
  const paleta = Object.assign({}, FARBY, { W: skin.W, V: skin.V }, skin.p || {});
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
  if (p.scena) return `url('${scenaUrl(p.scena)}') 50% 60% / cover`;
  if (p.obraz) return `url('${p.obraz}') ${p.stred[0] * 100}% ${p.stred[1] * 100}% / cover`;
  const pasy = p.pasy.map(([f, od], i, a) => `${f} ${od * 100}% ${(a[i + 1] ? a[i + 1][1] : 1) * 100}%`).join(', ');
  return `linear-gradient(180deg, ${pasy})`;
}
// pre pohľadnicu ako obrázok (canvas): rovnaké pozadie, orezané ako "cover"
const nacitaneObrazky = {};
function nacitajObrazok(src) {
  return nacitaneObrazky[src] = nacitaneObrazky[src] || new Promise(ok => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null); im.src = src; });
}
async function kresliPozadiePohladnice(g, ox, oy, ow, oh) {
  const p = vybavenaPolozka('pozadie');
  g.save(); g.beginPath(); g.rect(ox, oy, ow, oh); g.clip(); g.imageSmoothingEnabled = false;
  if (p.pasy) p.pasy.forEach(([f, y], i, a) => { g.fillStyle = f; g.fillRect(ox, oy + oh * y, ow, oh * ((a[i + 1] ? a[i + 1][1] : 1) - y)); });
  else if (p.scena) {
    const k = Math.max(ow / SCENA_W, oh / SCENA_H), dx = ox + (ow - SCENA_W * k) / 2, dy = oy + (oh - SCENA_H * k) * .6;
    for (const [x, y, w, h, f] of scenaObdlzniky(p.scena)) { g.fillStyle = f; g.fillRect(Math.floor(dx + x * k), Math.floor(dy + y * k), Math.ceil(w * k), Math.ceil(h * k)); }
  } else if (p.obraz) {
    const im = await nacitajObrazok(p.obraz);
    if (im) {
      const k = Math.max(ow / im.width, oh / im.height);
      g.drawImage(im, ox + (ow - im.width * k) * p.stred[0], oy + (oh - im.height * k) * p.stred[1], im.width * k, im.height * k);
    } else { g.fillStyle = '#1a1033'; g.fillRect(ox, oy, ow, oh); }
  }
  g.restore();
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
