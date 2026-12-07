// Vykreslí zoznam oviečok (zoznam-oviec.html).
const POPIS = {
  koruna: 'zlatá koruna na hlave', klobuk: 'čierny klobúk s červenou stuhou', prilba: 'žltá banícka prilba s lampou',
  ciapka: 'zimná čiapka s brmbolcom', turban: 'kúpeľný uterák na hlave', pilot: 'pilotská čiapka s okuliarmi',
  baret: 'červený umelecký baret', rusnovodic: 'modrá čiapka rušňovodiča', 'venček': 'folklórny venček s kvetmi',
  hrad: 'hradná veža na chrbte', kostol: 'kostolná veža na chrbte', hrozno: 'strapec hrozna na chrbte',
  kniha: 'modrá kniha na chrbte', nota: 'hudobná nota nad chrbtom', lopta: 'futbalová lopta pri nohách',
  strom: 'stromček na chrbte', kruh: 'plavecký kruh okolo brucha', kristal: 'kryštál soli či skla nad chrbtom',
  trdelnik: 'trdelník na chrbte', atom: 'symbol atómu nad chrbtom', vlajka: 'slovenská vlajka na žrdi',
  koleso: 'ozubené koleso nad chrbtom', tehla: 'tehla na chrbte', klapka: 'filmová klapka na chrbte', helma: 'motorkárska prilba', minca: 'zlatá minca nad chrbtom', topanka: 'topánka pri nohách',
};
const OVERENE = window.OVERENE_FAKTY || [];
const kraje = [...new Set(OKRESY.map(o => o.k))];
let n = 0, html = '';
for (const k of kraje) {
  html += `<h2>${k} kraj</h2><div class="zoznam">`;
  for (const o of OKRESY.filter(x => x.k === k)) {
    n++;
    const [doplnok, meno] = OVCE[o.n];
    const ok = OVERENE.includes(o.n);
    html += `<div class="riadok"><div class="obr">${ovecka(o.n)}</div><div>
      <span class="cislo">#${n}</span> <span class="meno">${meno}</span> <span class="okres">· okres ${o.n}</span>
      <div class="dizajn"><b>Dizajn:</b> ${POPIS[doplnok]}</div>
      <div class="fakt">${FAKTY[o.n]}</div>
      <span class="stav ${ok ? 'ok' : 'over'}">${ok ? 'OVERENÉ' : 'NA OVERENIE'}</span>
    </div></div>`;
  }
  html += '</div>';
}
document.getElementById('zoznam').innerHTML = html;
