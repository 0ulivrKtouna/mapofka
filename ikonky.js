// Pixelové SVG ikonky a postavička bača.
// Každá ikonka je mriežka znakov: bodka = prázdne, písmeno = farba z palety.

const FARBY = {
  K: '#1b1420', // čierna
  R: '#e0483e', // červená
  O: '#ff8a3d', // oranžová
  A: '#ffb84d', // jantárová
  Y: '#ffe08a', // svetložltá
  W: '#f4ead2', // svetlá
  V: '#d9cdf2', // tlmená
  S: '#e8b48a', // pokožka
  M: '#4a2c1a', // fúzy
  B: '#2c4fa3', // modrá vesta
  N: '#1d3578', // tmavomodrá
  L: '#7a4a24', // opasok
  C: '#5a3a1e', // krpce
  T: '#8a5a2b', // palica
  G: '#c9c9d6', // oceľ valašky
  E: '#0d0820', // oči, obrys
  P: '#3d2a70', // fialová
  Z: '#4a8f4f', // zelená
  h: '#2b2238', // hlava a nohy ovečky
  i: '#e86aa0', // ucho ovečky
  j: '#f4ead2', // oko ovečky
  e: '#0d0820', // zrenička, kopýtka
};

// Z mriežky urobí SVG (spája vodorovné rady rovnakej farby, aby bolo menej obdĺžnikov).
function pixelSvg(riadky, trieda = '', paleta = FARBY) {
  const w = Math.max(...riadky.map(r => r.length));
  const h = riadky.length;
  let rects = '';
  riadky.forEach((riadok, y) => {
    let x = 0;
    while (x < riadok.length) {
      const ch = riadok[x];
      if (ch === '.' || ch === ' ') { x++; continue; }
      let dlzka = 1;
      while (riadok[x + dlzka] === ch) dlzka++;
      rects += `<rect x="${x}" y="${y}" width="${dlzka}" height="1" fill="${paleta[ch] || '#f0f'}"/>`;
      x += dlzka;
    }
  });
  return `<svg class="px ${trieda}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}

const IKONKY = {
  minca: [
    '..AAAA..',
    '.AYYYYA.',
    'AYYAAYYA',
    'AYAYYAYA',
    'AYAYYAYA',
    'AYYAAYYA',
    '.AYYYYA.',
    '..AAAA..',
  ],
  instagram: [
    '.EEEEEEEEEE.',
    'EE........EE',
    'E.......EE.E',
    'E...EEEE.EEE',
    'E..EE..EE..E',
    'E..E....E..E',
    'E..E....E..E',
    'E..EE..EE..E',
    'E...EEEE...E',
    'EE........EE',
    '.EEEEEEEEEE.',
  ],
  ohen: [
    '....R.....',
    '...RR..R..',
    '...RRR.RR.',
    '..RRORRRR.',
    '.RRROORRR.',
    '.RROOAORR.',
    'RROOAAAORR',
    'RROAAYAORR',
    'RROAYYAORR',
    '.RROAAORR.',
    '..RRRRRR..',
  ],
  mapa: [
    'EEEEEEEEEEE',
    'EAAAEWWWEAE',
    'EAZAEWWWEAE',
    'EAZZEWRWEAE',
    'EAAZEWWWEZE',
    'EAAAEWWWZZE',
    'EAAAEWWZZAE',
    'EAAAEWWWEAE',
    'EEEEEEEEEEE',
  ],
  pohladnica: [
    'EEEEEEEEEEEE',
    'EWWWWWEWWRRE',
    'EWPPPWEWWRRE',
    'EWPPPWEWWWWE',
    'EWZZZWEWVVVE',
    'EWWWWWEWWWWE',
    'EWWWWWEWVVVE',
    'EEEEEEEEEEEE',
  ],
  spat: [
    '...E....',
    '..EE....',
    '.EEEEEEE',
    'EEEEEEEE',
    '.EEEEEEE',
    '..EE....',
    '...E....',
  ],
  otaznik: [
    '.EEEE.',
    'EE..EE',
    '....EE',
    '...EE.',
    '..EE..',
    '......',
    '..EE..',
  ],
  zatvor: [
    'EE...EE',
    '.EE.EE.',
    '..EEE..',
    '.EE.EE.',
    'EE...EE',
  ],
  statistiky: [
    '.......EE',
    '.......EE',
    '....EE.EE',
    '....EE.EE',
    '.EE.EE.EE',
    '.EE.EE.EE',
    'EEEEEEEEE',
  ],
  zdielat: [
    '......EE',
    '....EEEE',
    'EEEEEEEE',
    'EE..EEEE',
    'EE....EE',
    'EE......',
    'EEEEEEE.',
  ],
  // stánok na salaši (obchod): pásikavá strieška, tovar, pult
  obchod: [
    '.KKKKKKKKKK.',
    'KRRWWRRWWRRK',
    'KRRWWRRWWRRK',
    'KKRKKWKKRKKK',
    '.T........T.',
    '.T.WW..ZZ.T.',
    '.T.WWW.ZZ.T.',
    'KKKKKKKKKKKK',
    'KLLLLLLLLLLK',
    'KLLLLLLLLLLK',
    'KKKKKKKKKKKK',
  ],
  zamok: [
    '..WWW..',
    '.W...W.',
    '.W...W.',
    'WWWWWWW',
    'WWWKWWW',
    'WWWKWWW',
    'WWWWWWW',
  ],
  odomknute: [
    '..AAA..',
    '.A...A.',
    '.....A.',
    'AAAAAAA',
    'AAAEAAA',
    'AAAEAAA',
    'AAAAAAA',
  ],
  // šípka hore (rovná) a šípka šikmo (vpravo hore); ostatné smery sa otočia o 90°
  sipkaRovna: [
    '...E...',
    '..EEE..',
    '.EEEEE.',
    'EEEEEEE',
    '..EEE..',
    '..EEE..',
    '..EEE..',
  ],
  sipkaSikma: [
    '.EEEEEE',
    '..EEEEE',
    '...EEEE',
    '..EEEEE',
    '.EEE.EE',
    'EEE...E',
    'EE.....',
  ],
  znamka: [
    'W.W.W.W.W.W',
    'WRRRRRRRRRW',
    '.RAAAAAAARR',
    'WRAAAWAAARW',
    '.RAAWWWAARR',
    'WRAWWWWWARW',
    '.RZZZZZZZRR',
    'WRZZZZZZZRW',
    '.RRRRRRRRRR',
    'W.W.W.W.W.W',
  ],
  zvuk: [
    '....E....',
    '...EE..E.',
    'EEEEE...E',
    'EEEEE.E.E',
    'EEEEE.E.E',
    'EEEEE...E',
    '...EE..E.',
    '....E....',
  ],
  zvukVyp: [
    '....E....',
    '...EE....',
    'EEEEE....',
    'EEEEE.E.E',
    'EEEEE..E.',
    'EEEEE.E.E',
    '...EE....',
    '....E....',
  ],
  ciel: [
    '..EEE..',
    '.E...E.',
    'E..E..E',
    'E.EEE.E',
    'E..E..E',
    '.E...E.',
    '..EEE..',
  ],
};

function ikonka(meno, trieda = '') { return pixelSvg(IKONKY[meno], trieda); }

// Bača: čierny klobúk s červeným pásikom, fúzy, biela košeľa, modrá vesta,
// široký hnedý opasok, krpce, palica s valaškou.
const BACA = [
  '................GG..',
  '......KKKKKK...GGTG.',
  '......KKKKKK...GGT..',
  '......RRRRRR.....T..',
  '...KKKKKKKKKKKK..T..',
  '....KKKKKKKKKK...T..',
  '......SSSSSS.....T..',
  '......SESSES.....T..',
  '......SSSSSS.....T..',
  '.....MMMMMMMM....T..',
  '.....MSSSSSSM....T..',
  '.......SSSS......T..',
  '....WWBWWWWBWW...T..',
  '...WWBBWWWWBBWW..T..',
  '...WBBBWWWWBBBW..T..',
  '...WBBBBWWBBBBWWSST.',
  '...WBBBBWWBBBBW.SST.',
  '...WNBBBWWBBBNW..T..',
  '...SLLLLLLLLLLS..T..',
  '....LLLLAALLLL...T..',
  '....LLLLAALLLL...T..',
  '....WWWWWWWWWW...T..',
  '....WWWWWWWWWW...T..',
  '....WWWW..WWWW...T..',
  '....VWWW..WWWV...T..',
  '....CWCW..WCWC...T..',
  '....WCWC..CWCW...T..',
  '....CWCW..WCWC...T..',
  '...CCCCC..CCCCC..T..',
  '..CCCCCC..CCCCCC.T..',
];
// Ovečka (24 x 16): vlna W/V, hlava h, ucho i, oko j/e. Hlava je vpravo (stĺpce 16-23, riadky 3-10).
const OVCA = [
  '.....WWW..WWW...........',
  '...WWWWWWWWWWWW.........',
  '..WWWVWWWWWWVWWW.WWW....',
  '.WWWWWWWWWWWWWWWWWWWW...',
  'WWVWWWWWWVWWWWWWWhhhhh..',
  'WWWWWWWWWWWWWWWihhhhhhh.',
  'WWWWWWVWWWWWWVWihhjehhh.',
  'WWWWWWWWWWWWWWW.hhhhhhhh',
  '.WWWVWWWWWWVWWWW.hhhhhhh',
  '.WWWWWWWWWWWWWWW..hhhhh.',
  '..WWWWWVWWWWWWW....hhh..',
  '...WWWWWWWWWWW..........',
  '....hh.hh..hh.hh........',
  '....hh.hh..hh.hh........',
  '....hh.hh..hh.hh........',
  '....ee.ee..ee.ee........',
];
function ovca() { return pixelSvg(OVCA, 'ovca'); }
function baca() { return pixelSvg(BACA, 'baca'); }

// Logo MAPOFKA: Slovensko a bačova ovečka (32 x 32 pixelov)
const LOGO = [
  "EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE",
  "EPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPE",
  "EPBBBBBBBBBBBBBBBBBBBBBBBBBBBBPE",
  "EPBBBBBBBBBBBBBBBBBBBBBBBBBBBBPE",
  "EPBBBBBBBBBBBBBBBBBBBBBBBBBBBBPE",
  "EPBBBBBBBBBBBBBBBBBBBBBBBBBBBBPE",
  "EPBBBBBBBBEEEEEEBBBBBBBBBBBBBBPE",
  "EPBBBBBBBEEWWWWEEEEEBBBBBBBBBBPE",
  "EPBBBBBBEEWWWWWWWKKEEBBBBBBBBBPE",
  "EPBBBBBBEWWWWWWWWKWKEBBBBBBBBBPE",
  "EPBBBBBBEWWWWWWWWKKKEBBBBBBBBBPE",
  "EPBBBBBBEEWWWWWWWEKEEBBBBBBBBBPE",
  "EPBBBBBBBEEKEKEKEKEEBBBBBBBBBBPE",
  "EPBBBBBBBEEKEKEKEKEBBBEEEEBBBBPE",
  "EPBBBBBBEEEEEEEEEEEEEEEAAEEBBBPE",
  "EPBBBBBBEAAAAAAAEEAAAAAAAAEEEBPE",
  "EPBBBBBEEAAAAAAAAAAAAAAAAAAAEEPE",
  "EPBBBBEEAAAAAAAAAAAAAAAAAAAAOEPE",
  "EPBEEEEAAAAAAAAAAAAAAAAAAAAAEEPE",
  "EPBEAAAAAAAAAAAAAAAAAAAAAAAOEBPE",
  "EPEEAAAAAAAAAAAAAAAOOOOOAAAEEBPE",
  "EPEAAAAAAAAAAAAAAAAEEEEEOOOEBBPE",
  "EPEOAAAAAAAAAAAOAAOEBBBEEEEEBBPE",
  "EPEEAAAAAAAAAOOEOOEEBBBBBBBBBBPE",
  "EPBEOOAAAAAAOEEEEEEBBBBBBBBBBBPE",
  "EPBEEEOAAAAOEEBBBBBBBBBBBBBBBBPE",
  "EPBBBEEOOOOEEBBBBBBBBBBBBBBBBBPE",
  "EPBBBBEEEEEEBBBBBBBBBBBBBBBBBBPE",
  "EPBBBBBBBBBBBBBBBBBBBBBBBBBBBBPE",
  "EPBBBBBBBBBBBBBBBBBBBBBBBBBBBBPE",
  "EPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPE",
  "EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE"
  ];
const LOGO_FARBY = { B: '#1a1033', E: '#0d0820', P: '#3d2a70', A: '#ffb84d', O: '#a8571a', W: '#f4ead2', K: '#1b1420' };
function logo(trieda = '') { return pixelSvg(LOGO, 'logo ' + trieda, LOGO_FARBY); }
