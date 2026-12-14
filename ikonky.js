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

// Z mriežky urobí obdĺžniky (spája vodorovné rady rovnakej farby, aby bolo menej obdĺžnikov).
function pixelRects(riadky, paleta = FARBY) {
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
  return rects;
}

// Z mriežky urobí SVG.
function pixelSvg(riadky, trieda = '', paleta = FARBY) {
  const w = Math.max(...riadky.map(r => r.length));
  const h = riadky.length;
  return `<svg class="px ${trieda}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${pixelRects(riadky, paleta)}</svg>`;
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

// Bača (návrh A – tradičný): čierny klobúk s mušličkami, pierkom a kvietkom, stáčané fúzy,
// biela košeľa s vyšívaným golierom, modrá vesta s kvietkami, široký opasok s mosadznými cvočkami,
// biele gate, krpce s remienkami, palica s valaškou. Postavička má vlastný tmavý obrys.
// Snímky pohybu: CSS ukazuje vždy len jednu (stojí/žmurká, kráča, hovorí).
const BACA_FARBY = { 'K': '#1b1420', 'k': '#3a2e48', 'R': '#e0483e', 'r': '#a82f2a', 'A': '#ffb84d', 'a': '#a8571a', 'Y': '#ffe08a', 'W': '#f4ead2', 'w': '#c9bda4', 'S': '#e8b48a', 's': '#c08560', 'Q': '#e8857a', 'M': '#4a2c1a', 'm': '#6b4226', 'B': '#2c4fa3', 'N': '#1d3578', 'b': '#5b7fd0', 'L': '#7a4a24', 'l': '#4f2f16', 'C': '#5a3a1e', 'c': '#38220f', 'T': '#9a6532', 't': '#5e3b1a', 'G': '#d8d8e4', 'g': '#8a8a9e', 'E': '#0d0820', 'F': '#f2e9d4', 'f': '#cdbb92', 'H': '#a06a36', 'h': '#6e4524', 'D': '#cfc8c0', 'd': '#8f877f', 'Z': '#4a8f4f', 'z': '#2f6a3a', 'P': '#3d2a70', 'V': '#d9cdf2', 'O': '#ff8a3d' };
const BACA_SNIMKY = {
  // stojí
  stoji: [
    '....................EWwEEGGGGE....',
    '............EEEEEEEEZWE.EGGGGGE...',
    '...........EKKKKKKKZzE..EgTtGgE...',
    '..........EKkkKKKKKKE....ETtgE....',
    '..........EKkkKKKKKKEE...ETtE.....',
    '..........EKkkKKKKKKERE..EAAE.....',
    '..........EKKKKKKKKKRYRE.ETtE.....',
    '......EEEEERWRWRWRWREREEEETtE.....',
    '.....EKKKKKKKKKKKKKKKKKKKETtE.....',
    '.....EKkkkkkkkkkkkkkkkkkKEaaE.....',
    '......EEEEmmmmmmmmmmmEEEEETtE.....',
    '.........EmSMMSSSMMSmE...ETtE.....',
    '........ESmSWESSSEWSmSE..ETtE.....',
    '........EsmSWESsSEWSmsE..ETtE.....',
    '........ESSSSSSsSSSSSSE..ETtE.....',
    '.........ESQSSssSSSQSE...ETtE.....',
    '.........ESMMMMMMMMMSE...ETtE.....',
    '........EMMMMmsssmMMMME..ETtE.....',
    '........EMSsssssssssSME..ETtE.....',
    '.........EEEEsssssEEEE...ETtE.....',
    '.....EEEEEEEEsssssEEEEEEEETtE.....',
    '....EwWWWNBBBRWRWBBBBNWWWwTtE.....',
    '....EwWWWNBBBWRWWBBBBNWWWwTtE.....',
    '....EwWWWNBBBBWwWBBBBNWWWwTtE.....',
    '....EwWWWNBRBbWwWbBRBNWWWwTtE.....',
    '....EwWWWNAYAbawabAYANWWWwTtE.....',
    '....EwWWWNBRBbWwWbBRBNWWWwTtE.....',
    '....EwWWWNBBBbWwWbBBBNRARATtE.....',
    '....EwWWWNBBBbawabBBBNWWWwTtE.....',
    '....EwWWWNBRBbWwWbBRBNEESSSSSE....',
    '....ERARANAYAbWwWbAYANEESSsSSE....',
    '....EwWWWNBRBbawabBRBNEESSSSSE....',
    '....ESSSSNBBBbWwWbBBBNEEsssssE....',
    '....ESSSlllllllllllllllEEETtE.....',
    '....EsssLALALaAAAALALALE.ETtE.....',
    '.....EEELLLLLalalALLLLLE.ETtE.....',
    '.......ELLALAaAAAAALALAE.ETtE.....',
    '.......ElllllllllllllllE.ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........ECWCWCWECWCWCWE..ETtE.....',
    '........EWCWCWCEWCWCWCE..ETtE.....',
    '........ECWCWCWECWCWCWE..ETtE.....',
    '.......ECCCCCCCECCCCCCCE.ETtE.....',
    '.......EcccccccEcccccccE.ETtE.....',
    '........EEEEEEE.EEEEEEE..ETtE.....',
    '..........................EE......',
    '..................................',
  ],
  // žmurkne
  zmurka: [
    '....................EWwEEGGGGE....',
    '............EEEEEEEEZWE.EGGGGGE...',
    '...........EKKKKKKKZzE..EgTtGgE...',
    '..........EKkkKKKKKKE....ETtgE....',
    '..........EKkkKKKKKKEE...ETtE.....',
    '..........EKkkKKKKKKERE..EAAE.....',
    '..........EKKKKKKKKKRYRE.ETtE.....',
    '......EEEEERWRWRWRWREREEEETtE.....',
    '.....EKKKKKKKKKKKKKKKKKKKETtE.....',
    '.....EKkkkkkkkkkkkkkkkkkKEaaE.....',
    '......EEEEmmmmmmmmmmmEEEEETtE.....',
    '.........EmSMMSSSMMSmE...ETtE.....',
    '........ESmSSSSSSSSSmSE..ETtE.....',
    '........EsmSEESsSEESmsE..ETtE.....',
    '........ESSSSSSsSSSSSSE..ETtE.....',
    '.........ESQSSssSSSQSE...ETtE.....',
    '.........ESMMMMMMMMMSE...ETtE.....',
    '........EMMMMmsssmMMMME..ETtE.....',
    '........EMSsssssssssSME..ETtE.....',
    '.........EEEEsssssEEEE...ETtE.....',
    '.....EEEEEEEEsssssEEEEEEEETtE.....',
    '....EwWWWNBBBRWRWBBBBNWWWwTtE.....',
    '....EwWWWNBBBWRWWBBBBNWWWwTtE.....',
    '....EwWWWNBBBBWwWBBBBNWWWwTtE.....',
    '....EwWWWNBRBbWwWbBRBNWWWwTtE.....',
    '....EwWWWNAYAbawabAYANWWWwTtE.....',
    '....EwWWWNBRBbWwWbBRBNWWWwTtE.....',
    '....EwWWWNBBBbWwWbBBBNRARATtE.....',
    '....EwWWWNBBBbawabBBBNWWWwTtE.....',
    '....EwWWWNBRBbWwWbBRBNEESSSSSE....',
    '....ERARANAYAbWwWbAYANEESSsSSE....',
    '....EwWWWNBRBbawabBRBNEESSSSSE....',
    '....ESSSSNBBBbWwWbBBBNEEsssssE....',
    '....ESSSlllllllllllllllEEETtE.....',
    '....EsssLALALaAAAALALALE.ETtE.....',
    '.....EEELLLLLalalALLLLLE.ETtE.....',
    '.......ELLALAaAAAAALALAE.ETtE.....',
    '.......ElllllllllllllllE.ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........ECWCWCWECWCWCWE..ETtE.....',
    '........EWCWCWCEWCWCWCE..ETtE.....',
    '........ECWCWCWECWCWCWE..ETtE.....',
    '.......ECCCCCCCECCCCCCCE.ETtE.....',
    '.......EcccccccEcccccccE.ETtE.....',
    '........EEEEEEE.EEEEEEE..ETtE.....',
    '..........................EE......',
    '..................................',
  ],
  // krok – ľavá noha hore
  krok1: [
    '.....................EE..EEEE.....',
    '....................EWwEEGGGGE....',
    '............EEEEEEEEZWE.EGGGGGE...',
    '...........EKKKKKKKZzE..EgTtGgE...',
    '..........EKkkKKKKKKE....ETtgE....',
    '..........EKkkKKKKKKEE...ETtE.....',
    '..........EKkkKKKKKKERE..EAAE.....',
    '..........EKKKKKKKKKRYRE.ETtE.....',
    '......EEEEERWRWRWRWREREEEETtE.....',
    '.....EKKKKKKKKKKKKKKKKKKKETtE.....',
    '.....EKkkkkkkkkkkkkkkkkkKEaaE.....',
    '......EEEEmmmmmmmmmmmEEEEETtE.....',
    '.........EmSMMSSSMMSmE...ETtE.....',
    '........ESmSWESSSEWSmSE..ETtE.....',
    '........EsmSWESsSEWSmsE..ETtE.....',
    '........ESSSSSSsSSSSSSE..ETtE.....',
    '.........ESQSSssSSSQSE...ETtE.....',
    '.........ESMMMMMMMMMSE...ETtE.....',
    '........EMMMMmsssmMMMME..ETtE.....',
    '........EMSsssssssssSME..ETtE.....',
    '.........EEEEsssssEEEE...ETtE.....',
    '.....EEEEEEEEsssssEEEEEEEETtE.....',
    '....EwWWWNBBBRWRWBBBBNWWWwTtE.....',
    '....EwWWWNBBBWRWWBBBBNWWWwTtE.....',
    '....EwWWWNBBBBWwWBBBBNWWWwTtE.....',
    '....EwWWWNBRBbWwWbBRBNWWWwTtE.....',
    '....EwWWWNAYAbawabAYANWWWwTtE.....',
    '....EwWWWNBRBbWwWbBRBNWWWwTtE.....',
    '....EwWWWNBBBbWwWbBBBNRARATtE.....',
    '....EwWWWNBBBbawabBBBNWWWwTtE.....',
    '....EwWWWNBRBbWwWbBRBNEESSSSSE....',
    '....EwWWWNAYAbWwWbAYANEESSsSSE....',
    '....ERARANBRBbawabBRBNEESSSSSE....',
    '....EwWWWNBBBbWwWbBBBNEEsssssE....',
    '....ESSSlllllllllllllllEEETtE.....',
    '....ESSSLALALaAAAALALALE.ETtE.....',
    '....EsssLLLLLalalALLLLLE.ETtE.....',
    '.....EEELLALAaAAAAALALAE.ETtE.....',
    '.......ElllllllllllllllE.ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........ECWCWCWEwWWWWWE..ETtE.....',
    '........EWCWCWCEwWWWWWE..ETtE.....',
    '........ECWCWCWECWCWCWE..ETtE.....',
    '.......ECCCCCCCEWCWCWCE..ETtE.....',
    '.......EcccccccECWCWCWE..ETtE.....',
    '........EEEEEEEECCCCCCCE.ETtE.....',
    '...............EcccccccE..EE......',
    '................EEEEEEE...........',
  ],
  // krok – pravá noha hore
  krok2: [
    '.....................EE..EEEE.....',
    '....................EWwEEGGGGE....',
    '............EEEEEEEEZWE.EGGGGGE...',
    '...........EKKKKKKKZzE..EgTtGgE...',
    '..........EKkkKKKKKKE....ETtgE....',
    '..........EKkkKKKKKKEE...ETtE.....',
    '..........EKkkKKKKKKERE..EAAE.....',
    '..........EKKKKKKKKKRYRE.ETtE.....',
    '......EEEEERWRWRWRWREREEEETtE.....',
    '.....EKKKKKKKKKKKKKKKKKKKETtE.....',
    '.....EKkkkkkkkkkkkkkkkkkKEaaE.....',
    '......EEEEmmmmmmmmmmmEEEEETtE.....',
    '.........EmSMMSSSMMSmE...ETtE.....',
    '........ESmSWESSSEWSmSE..ETtE.....',
    '........EsmSWESsSEWSmsE..ETtE.....',
    '........ESSSSSSsSSSSSSE..ETtE.....',
    '.........ESQSSssSSSQSE...ETtE.....',
    '.........ESMMMMMMMMMSE...ETtE.....',
    '........EMMMMmsssmMMMME..ETtE.....',
    '........EMSsssssssssSME..ETtE.....',
    '.........EEEEsssssEEEE...ETtE.....',
    '.....EEEEEEEEsssssEEEEEEEETtE.....',
    '....EwWWWNBBBRWRWBBBBNWWWwTtE.....',
    '....EwWWWNBBBWRWWBBBBNWWWwTtE.....',
    '....EwWWWNBBBBWwWBBBBNWWWwTtE.....',
    '....EwWWWNBRBbWwWbBRBNWWWwTtE.....',
    '....EwWWWNAYAbawabAYANWWWwTtE.....',
    '....EwWWWNBRBbWwWbBRBNWWWwTtE.....',
    '....EwWWWNBBBbWwWbBBBNRARATtE.....',
    '....EwWWWNBBBbawabBBBNWWWwTtE.....',
    '....ERARANBRBbWwWbBRBNEESSSSSE....',
    '....EwWWWNAYAbWwWbAYANEESSsSSE....',
    '....ESSSSNBRBbawabBRBNEESSSSSE....',
    '....ESSSSNBBBbWwWbBBBNEEsssssE....',
    '....EssslllllllllllllllEEETtE.....',
    '.....EEELALALaAAAALALALE.ETtE.....',
    '.......ELLLLLalalALLLLLE.ETtE.....',
    '.......ELLALAaAAAAALALAE.ETtE.....',
    '.......ElllllllllllllllE.ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwECWCWCWE..ETtE.....',
    '........EWWWWWwEWCWCWCE..ETtE.....',
    '........ECWCWCWECWCWCWE..ETtE.....',
    '........EWCWCWCECCCCCCCE.ETtE.....',
    '........ECWCWCWEcccccccE.ETtE.....',
    '.......ECCCCCCCEEEEEEEE..ETtE.....',
    '.......EcccccccE..........EE......',
    '........EEEEEEE...................',
  ],
  // hovorí – ústa otvorené, ruka hore
  hovori1: [
    '....................EWwEEGGGGE....',
    '............EEEEEEEEZWE.EGGGGGE...',
    '...........EKKKKKKKZzE..EgTtGgE...',
    '..........EKkkKKKKKKE....ETtgE....',
    '..........EKkkKKKKKKEE...ETtE.....',
    '..........EKkkKKKKKKERE..EAAE.....',
    '..........EKKKKKKKKKRYRE.ETtE.....',
    '......EEEEERWRWRWRWREREEEETtE.....',
    '.....EKKKKKKKKKKKKKKKKKKKETtE.....',
    '.....EKkkkkkkkkkkkkkkkkkKEaaE.....',
    '..E.E.EEEEmmmmmmmmmmmEEEEETtE.....',
    '.ESESE...EmSMMSSSMMSmE...ETtE.....',
    '.ESSSSE.ESmSWESSSEWSmSE..ETtE.....',
    '.ESSSSE.EsmSWESsSEWSmsE..ETtE.....',
    '.ESSSSE.ESSSSSSsSSSSSSE..ETtE.....',
    '.EssssE..ESQSSssSSSQSE...ETtE.....',
    '..EwWWWE.ESMMMMMMMMMSE...ETtE.....',
    '..EwWWWEEMMMMmEEEmMMMME..ETtE.....',
    '..EwWWWEEMSsssErEsssSME..ETtE.....',
    '..EwWWWE.EEEEsssssEEEE...ETtE.....',
    '..ERARWEEEEEEsssssEEEEEEEETtE.....',
    '..EwWWWWWNBBBRWRWBBBBNWWWwTtE.....',
    '..EwWWWWWNBBBWRWWBBBBNWWWwTtE.....',
    '..EwWWWWWNBBBBWwWBBBBNWWWwTtE.....',
    '..EwWWWWWNBRBbWwWbBRBNWWWwTtE.....',
    '...EEWWWWNAYAbawabAYANWWWwTtE.....',
    '.....EEEENBRBbWwWbBRBNWWWwTtE.....',
    '........ENBBBbWwWbBBBNRARATtE.....',
    '........ENBBBbawabBBBNWWWwTtE.....',
    '........ENBRBbWwWbBRBNEESSSSSE....',
    '........ENAYAbWwWbAYANEESSsSSE....',
    '........ENBRBbawabBRBNEESSSSSE....',
    '........ENBBBbWwWbBBBNEEsssssE....',
    '.......ElllllllllllllllEEETtE.....',
    '.......ELALALaAAAALALALE.ETtE.....',
    '.......ELLLLLalalALLLLLE.ETtE.....',
    '.......ELLALAaAAAAALALAE.ETtE.....',
    '.......ElllllllllllllllE.ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........ECWCWCWECWCWCWE..ETtE.....',
    '........EWCWCWCEWCWCWCE..ETtE.....',
    '........ECWCWCWECWCWCWE..ETtE.....',
    '.......ECCCCCCCECCCCCCCE.ETtE.....',
    '.......EcccccccEcccccccE.ETtE.....',
    '........EEEEEEE.EEEEEEE..ETtE.....',
    '..........................EE......',
    '..................................',
  ],
  // hovorí – ústa privreté, ruka vyššie
  hovori2: [
    '....................EWwEEGGGGE....',
    '............EEEEEEEEZWE.EGGGGGE...',
    '...........EKKKKKKKZzE..EgTtGgE...',
    '..........EKkkKKKKKKE....ETtgE....',
    '..........EKkkKKKKKKEE...ETtE.....',
    '..........EKkkKKKKKKERE..EAAE.....',
    '..........EKKKKKKKKKRYRE.ETtE.....',
    '......EEEEERWRWRWRWREREEEETtE.....',
    '..E.EEKKKKKKKKKKKKKKKKKKKETtE.....',
    '.ESESEKkkkkkkkkkkkkkkkkkKEaaE.....',
    '.ESSSSEEEEmmMMmmmMMmmEEEEETtE.....',
    '.ESSSSE..EmSSSSSSSSSmE...ETtE.....',
    '.ESSSSE.ESmSWESSSEWSmSE..ETtE.....',
    '.EssssE.EsmSWESsSEWSmsE..ETtE.....',
    '..EwWWWEESSSSSSsSSSSSSE..ETtE.....',
    '..EwWWWE.ESQSSssSSSQSE...ETtE.....',
    '..EwWWWE.ESMMMMMMMMMSE...ETtE.....',
    '..EwWWWEEMMMMmEEEmMMMME..ETtE.....',
    '..ERARWEEMSsssssssssSME..ETtE.....',
    '..EwWWWE.EEEEsssssEEEE...ETtE.....',
    '..EwWWWEEEEEEsssssEEEEEEEETtE.....',
    '..EwWWWWWNBBBRWRWBBBBNWWWwTtE.....',
    '..EwWWWWWNBBBWRWWBBBBNWWWwTtE.....',
    '..EwWWWWWNBBBBWwWBBBBNWWWwTtE.....',
    '..EwWWWWWNBRBbWwWbBRBNWWWwTtE.....',
    '...EEWWWWNAYAbawabAYANWWWwTtE.....',
    '.....EEEENBRBbWwWbBRBNWWWwTtE.....',
    '........ENBBBbWwWbBBBNRARATtE.....',
    '........ENBBBbawabBBBNWWWwTtE.....',
    '........ENBRBbWwWbBRBNEESSSSSE....',
    '........ENAYAbWwWbAYANEESSsSSE....',
    '........ENBRBbawabBRBNEESSSSSE....',
    '........ENBBBbWwWbBBBNEEsssssE....',
    '.......ElllllllllllllllEEETtE.....',
    '.......ELALALaAAAALALALE.ETtE.....',
    '.......ELLLLLalalALLLLLE.ETtE.....',
    '.......ELLALAaAAAAALALAE.ETtE.....',
    '.......ElllllllllllllllE.ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........EWWWWWwEwWWWWWE..ETtE.....',
    '........ECWCWCWECWCWCWE..ETtE.....',
    '........EWCWCWCEWCWCWCE..ETtE.....',
    '........ECWCWCWECWCWCWE..ETtE.....',
    '.......ECCCCCCCECCCCCCCE.ETtE.....',
    '.......EcccccccEcccccccE.ETtE.....',
    '........EEEEEEE.EEEEEEE..ETtE.....',
    '..........................EE......',
    '..................................',
  ],
};
const BACA = BACA_SNIMKY.stoji;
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
// Každá snímka baču sa raz nakreslí do malého obrázka (8x zväčšený, ostré pixely) a potom sa len prepína.
// Je to oveľa ľahšie pre prehliadač, než tisíce štvorčekov v každom bačovi.
let bacaObrazky = null;
function bacaSnimkaObrazok(riadky, m = 8) {
  const w = Math.max(...riadky.map(r => r.length)), h = riadky.length;
  const c = document.createElement('canvas'); c.width = w * m; c.height = h * m;
  const g = c.getContext('2d');
  riadky.forEach((riadok, y) => {
    for (let x = 0; x < riadok.length; x++) {
      const ch = riadok[x];
      if (ch === '.' || ch === ' ') continue;
      g.fillStyle = BACA_FARBY[ch] || '#f0f'; g.fillRect(x * m, y * m, m, m);
    }
  });
  return c.toDataURL('image/png');
}
function baca() {
  const w = Math.max(...BACA.map(r => r.length)), h = BACA.length;
  let snimky;
  try {
    if (!bacaObrazky) bacaObrazky = Object.fromEntries(Object.keys(BACA_SNIMKY).map(k => [k, bacaSnimkaObrazok(BACA_SNIMKY[k])]));
    snimky = Object.keys(bacaObrazky).map(k => `<image class="bs bs-${k}" href="${bacaObrazky[k]}" x="0" y="0" width="${w}" height="${h}"/>`).join('');
  } catch {
    snimky = `<g class="bs bs-stoji">${pixelRects(BACA, BACA_FARBY)}</g>`;  // záloha bez obrázkov
  }
  return `<svg class="px baca" viewBox="0 0 ${w} ${h}" aria-hidden="true">${snimky}</svg>`;
}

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
