// Príbeh: bačovi sa rozutekali ovce. V každom z 79 okresov sa schovala jedna ovečka
// s doplnkom podľa toho, čím je okres známy. Uhádnutím okresu ju vrátiš do ohrady.

// Doplnky: x, y = poloha v mriežke 20 x 18 (ovca sama začína na x 2, y 6)
const DOPLNKY = {
  koruna:     { x: 13, y: 6, r: ['A.A.A', 'AYAYA', 'AAAAA'] },
  klobuk:     { x: 13, y: 6, r: ['.KKKK.', '.RRRR.', 'KKKKKK'] },
  prilba:     { x: 13, y: 6, r: ['..YA..', '.YYYY.', 'YYYYYY'] },
  ciapka:     { x: 13, y: 5, r: ['..W..', '.RRR.', 'RRWRR', 'WWWWW'] },
  turban:     { x: 13, y: 6, r: ['.WWWW.', 'WVWWVW', 'WWWWWW'] },
  pilot:      { x: 13, y: 6, r: ['.LLLL.', 'LLLLLL', '.D..D.'] },
  baret:      { x: 13, y: 6, r: ['..RRR.', '.RRRRR', 'RRRRRR'] },
  rusnovodic: { x: 13, y: 6, r: ['.NNNN.', 'NNNNNN', 'KKKKKK'] },
  venček:     { x: 13, y: 7, r: ['R.Y.R.', 'ZZZZZZ'] },
  hrad:       { x: 5, y: 0, r: ['R.R.R', 'RRRRR', 'WWWWW', 'WKWKW', 'WWWWW', 'WWKWW'] },
  kostol:     { x: 6, y: 0, r: ['.A.', 'PPP', 'PAP', 'PPP', 'PPP', 'PPP'] },
  hrozno:     { x: 6, y: 2, r: ['.Z.', 'UUU', 'UUU', '.U.'] },
  kniha:      { x: 5, y: 3, r: ['NNNNN', 'NWWWN', 'NNNNN'] },
  nota:       { x: 5, y: 0, r: ['..KKK', '..K.K', '..K..', 'KKK..', 'KK...'] },
  lopta:      { x: 17, y: 15, r: ['.KW', 'KWK', 'WKW'] },
  strom:      { x: 6, y: 1, r: ['..Z..', '.ZZZ.', 'ZZZZZ', '..T..'] },
  kruh:       { x: 3, y: 12, r: ['RRWWRRWWRRW', 'RRWWRRWWRRW'] },
  kristal:    { x: 6, y: 1, r: ['..D..', '.DWD.', 'DWWWD', '.DWD.', '..D..'] },
  trdelnik:   { x: 5, y: 3, r: ['HHHHHH', 'HAHAHH', 'HHHHHH'] },
  atom:       { x: 4, y: 0, r: ['D...D', '.DAD.', '..A..', '.DAD.', 'D...D'] },
  vlajka:     { x: 4, y: 0, r: ['TWWW', 'TBBB', 'TRRR', 'T...', 'T...', 'T...'] },
  koleso:     { x: 5, y: 1, r: ['.G.G.', 'GGGGG', 'GG.GG', 'GGGGG', '.G.G.'] },
  minca:      { x: 5, y: 1, r: ['.AAA.', 'AYYYA', 'AYAYA', 'AYYYA', '.AAA.'] },
  topanka:    { x: 16, y: 16, r: ['KK..', 'KKKK'] },
  tehla:      { x: 5, y: 3, r: ['RRWRR', 'WWWWW', 'RWRRR'] },
  klapka:     { x: 5, y: 1, r: ['KWKWK', 'KKKKK', 'KWWWK', 'KKKKK'] },
  helma:      { x: 13, y: 6, r: ['..RRR.', '.RRRRR', 'RRRRDD'] },
};

// okres: [doplnok, prezývka ovečky]
const OVCE = {
  'Banská Bystrica': ['vlajka', 'Povstalkyňa'],
  'Banská Štiavnica': ['prilba', 'Baníčka'],
  'Bardejov': ['kostol', 'Mešťanka'],
  'Bratislava I': ['koruna', 'Kráľovná'],
  'Bratislava II': ['pilot', 'Letkyňa'],
  'Bratislava III': ['lopta', 'Futbalistka'],
  'Bratislava IV': ['hrad', 'Devínska'],
  'Bratislava V': ['kruh', 'Vodáčka'],
  'Brezno': ['rusnovodic', 'Rušňovodička'],
  'Bytča': ['venček', 'Nevesta'],
  'Bánovce nad Bebravou': ['kniha', 'Štúrovka'],
  'Detva': ['venček', 'Folkloristka'],
  'Dolný Kubín': ['hrad', 'Oravská'],
  'Dunajská Streda': ['kruh', 'Dunajka'],
  'Galanta': ['nota', 'Muzikantka'],
  'Gelnica': ['prilba', 'Banícka'],
  'Hlohovec': ['hrad', 'Pevnostná'],
  'Humenné': ['hrad', 'Zemianka'],
  'Ilava': ['hrad', 'Strážkyňa'],
  'Kežmarok': ['kostol', 'Spišiačka'],
  'Komárno': ['nota', 'Operetka'],
  'Košice-okolie': ['prilba', 'Jaskyniarka'],
  'Košice I': ['kostol', 'Dómová'],
  'Košice II': ['koleso', 'Oceliarka'],
  'Košice III': ['kniha', 'Malá Košičanka'],
  'Košice IV': ['pilot', 'Pilotka'],
  'Krupina': ['kniha', 'Básnička'],
  'Kysucké Nové Mesto': ['strom', 'Kysučanka'],
  'Levice': ['atom', 'Atómka'],
  'Levoča': ['kostol', 'Oltárnička'],
  'Liptovský Mikuláš': ['klobuk', 'Jánošíčka'],
  'Lučenec': ['hrad', 'Fiľakovská'],
  'Malacky': ['strom', 'Záhoráčka'],
  'Martin': ['kniha', 'Matičiarka'],
  'Medzilaborce': ['baret', 'Umelkyňa'],
  'Michalovce': ['kruh', 'Morská'],
  'Myjava': ['vlajka', 'Národovkyňa'],
  'Nitra': ['kostol', 'Pribinova'],
  'Nové Mesto nad Váhom': ['hrad', 'Grófka'],
  'Nové Zámky': ['hrad', 'Zámocká'],
  'Námestovo': ['kruh', 'Priehradná'],
  'Partizánske': ['topanka', 'Obuvníčka'],
  'Pezinok': ['hrozno', 'Vinárka'],
  'Piešťany': ['turban', 'Kúpeľná'],
  'Poltár': ['tehla', 'Tehliarka'],
  'Poprad': ['ciapka', 'Tatranka'],
  'Považská Bystrica': ['ciapka', 'Horolezkyňa'],
  'Prešov': ['kristal', 'Soľná'],
  'Prievidza': ['strom', 'Zoologička'],
  'Púchov': ['kniha', 'Keltka'],
  'Revúca': ['kniha', 'Gymnazistka'],
  'Rimavská Sobota': ['koruna', 'Županka'],
  'Rožňava': ['ciapka', 'Ľadová'],
  'Ružomberok': ['venček', 'Vlkolínka'],
  'Sabinov': ['klapka', 'Filmárka'],
  'Senec': ['kruh', 'Plavkyňa'],
  'Senica': ['kostol', 'Pútnička'],
  'Skalica': ['trdelnik', 'Trdelníčka'],
  'Snina': ['strom', 'Pralesná'],
  'Sobrance': ['vlajka', 'Hraničiarka'],
  'Spišská Nová Ves': ['kostol', 'Rajská'],
  'Stará Ľubovňa': ['koruna', 'Klenotníčka'],
  'Stropkov': ['kruh', 'Domašanka'],
  'Svidník': ['vlajka', 'Duklianka'],
  'Topoľčany': ['hrad', 'Topoľčianka'],
  'Trebišov': ['hrozno', 'Tokajka'],
  'Trenčín': ['hrad', 'Rimanka'],
  'Trnava': ['kostol', 'Trnavčanka'],
  'Turčianske Teplice': ['turban', 'Kúpeľníčka'],
  'Tvrdošín': ['kostol', 'Drevenka'],
  'Veľký Krtíš': ['baret', 'Bábkarka'],
  'Vranov nad Topľou': ['kruh', 'Rekreantka'],
  'Zlaté Moravce': ['kniha', 'Básnikova'],
  'Zvolen': ['hrad', 'Zvolenská'],
  'Čadca': ['rusnovodic', 'Vychylovská'],
  'Šaľa': ['koleso', 'Chemička'],
  'Žarnovica': ['helma', 'Motorkárka'],
  'Žiar nad Hronom': ['minca', 'Mincovníčka'],
  'Žilina': ['klobuk', 'Drotárka'],
};

// jemne iná farba vlny podľa kraja
const VLNA_KRAJA = {
  'Bratislavský': '#f4ead2', 'Trnavský': '#f8e4c6', 'Trenčiansky': '#eee6f8', 'Nitriansky': '#f7efcd',
  'Žilinský': '#e6f1e2', 'Banskobystrický': '#f5e0d6', 'Prešovský': '#e3ebf8', 'Košický': '#f7dfe7',
};

// Polohy doplnkov sú pre pôvodnú menšiu ovečku. Nová je väčšia, tak ich posunieme:
// čiapky na hlavu, veci pri nohách k nohám, pás na telo, ostatné nad chrbát.
function posunDoplnku(d) {
  if (d.x >= 12 && d.y >= 4 && d.y <= 8) return [d.x + 6, d.y + 1];   // na hlave
  if (d.y >= 14) return [d.x + 3, d.y + 4];                           // pri nohách
  if (d.y >= 10) return [d.x + 2, d.y + 3];                           // pás cez telo
  return [d.x + 3, d.y];                                              // nad chrbtom
}
// zloží ovečku do mriežky znakov
function mriezkaOvecky(okres) {
  const W = 28, H = 22;
  const m = Array.from({ length: H }, () => Array(W).fill('.'));
  OVCA.forEach((riadok, y) => [...riadok].forEach((ch, x) => { if (ch !== '.') m[y + 6][x + 2] = ch; }));
  const [doplnok] = OVCE[okres] || [];
  const d = DOPLNKY[doplnok];
  if (d) {
    const [dx, dy] = posunDoplnku(d);
    d.r.forEach((riadok, y) => [...riadok].forEach((ch, x) => {
      if (ch !== '.' && m[dy + y] && dx + x < W) m[dy + y][dx + x] = ch;
    }));
  }
  return m.map(r => r.join(''));
}

function ovecka(okres, { silueta = false, trieda = '' } = {}) {
  const o = OKRESY.find(x => x.n === okres);
  let riadky = mriezkaOvecky(okres);
  const paleta = Object.assign({}, FARBY, { U: '#8a4ac0', H: '#b0702e', D: '#7fd4ff', W: (o && VLNA_KRAJA[o.k]) || '#f4ead2' });
  if (silueta) riadky = riadky.map(r => r.replace(/[^.]/g, 'P'));
  return pixelSvg(riadky, 'ovecka ' + trieda, paleta);
}

function menoOvecky(okres) { return (OVCE[okres] || [, 'Ovečka'])[1]; }
