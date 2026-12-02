// Pravila dijeljenja i HTML gumba "Podijeli" u tekstu članka.
//
// Što se smije dijeliti (odluka uredništva):
//  - dijele se cijeli članci te savjeti o uzgoju i pripremi: infografike, kalkulatori, okvir Ukratko,
//    kalendar radova, tablice i pojedini odlomci;
//  - NE dijele se zdravstveni i medicinski dijelovi: crveni okvir Oprez, nuspojave, kalorije,
//    djelovanje na zdravlje, kome je potreban oprez. Zdravstveni članci ne daju gumb za cijeli članak.
//
// Članak se smatra zdravstvenim ako među oznakama (tags) ima "zdravlje", "kalorije" ili "cajevi".
// U frontmatteru se može dodati `dijeljenje: ne` (nigdje gumba) ili `dijeljenje: bez-clanka`
// (gumbi na elementima, ali ne i na cijelom članku).
//
// Sam gumb samo nosi podatke (data-dij-*), a izbornik i dijeljenje radi src/scripts/dijeljenje.ts.

export const ZDRAVSTVENE_OZNAKE = new Set(['zdravlje', 'kalorije', 'cajevi', 'plave-zone']);
// Članci o kalorijama i prehrani: ni cijeli članak ni dijelovi se ne dijele.
export const BEZ_DIJELJENJA_OZNAKE = new Set(['kalorije']);

// Naziv elementa/odlomka s ovim riječima nikad se ne dijeli.
const ZABRANJENO = /zdravl|nuspoj|kontraindik|oprez|kalori|nutritiv|prehrambe|ljekovit|trudno|dojenj|alergij|interakcij|lijek|tko ne smije|otrov|toksi|trovanj|vitamin|željez|zeljez|antioks|upal|dozir|istraživanj|istrazivanj|sastav|djelovanj|simptom|dijabet|krvn|kolesterol|probav|imunit|terapij|liječ|lijec|probiotik|mineral|\bcaj|\bčaj|oblog|pripravc|amla|sigurna|izvori|literatura|često|cesto|pitanja/i;

// U zdravstveno označenim člancima dijele se samo odlomci/slike koji očito govore o uzgoju i pripremi.
const UZGOJNO = /(?<![a-zčćšđž])(?:sadnj|sadi|uzgoj|rezidb|orezivanj|zalijevanj|gnojid|berb|branje|razmnožav|razmnozav|reznic|sort[aeiu]|tlo|položaj|polozaj|prostor|štetnic|stetnic|tegl|susjed|kalendar|razmak|presađiv|presadjiv|sjetv|sušenj|susenj|bodlj|trulež|trulez|determinant|vrste)/i;

export const jeInfografika = (alt = '', src = '') => /infografika/i.test(src) || /^\s*infografika/i.test(alt);

export function politika(fm = {}) {
  const tags = Array.isArray(fm.tags) ? fm.tags : [];
  const zdravstveni = tags.some((t) => ZDRAVSTVENE_OZNAKE.has(t));
  const ne = fm.dijeljenje === 'ne' || tags.some((t) => BEZ_DIJELJENJA_OZNAKE.has(t));
  return {
    zdravstveni,
    clanak: !zdravstveni && !ne && fm.dijeljenje !== 'bez-clanka',
    elementi: !ne,
  };
}

export const dozvoljenaInfografika = (pol, src = '', alt = '') => {
  if (!pol.elementi) return false;
  const ime = `${src} ${alt}`;
  if (ZABRANJENO.test(src)) return false;
  return pol.zdravstveni ? UZGOJNO.test(ime) : true;
};

export const dozvoljenaSekcija = (pol, naslov = '') => {
  if (!pol.elementi || !naslov.trim()) return false;
  if (ZABRANJENO.test(naslov)) return false;
  return pol.zdravstveni ? UZGOJNO.test(naslov) : true;
};

export const dozvoljenUkratko = (pol) => pol.elementi && !pol.zdravstveni;
export const dozvoljenKalendar = (pol) => pol.elementi;
export const dozvoljenKalkulator = (pol, tip) => pol.elementi && tip !== 'kalorije' && !pol.zdravstveni;

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

export const IKONA_DIJELI =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>';

/** Kratak naslov iz alt teksta slike: bez "Infografika:" i najviše ~100 znakova. */
export function naslovIzAlta(alt = '') {
  let t = alt.replace(/^\s*infografika\s*[:\-–]\s*/i, '').trim();
  if (t.length > 100) {
    t = t.slice(0, 100);
    t = t.slice(0, t.lastIndexOf(' ')).replace(/[,;:\s]+$/, '') + '…';
  }
  return t.charAt(0).toUpperCase() + t.slice(1);
}

/** Putanja JPG kopije infografike za dijeljenje (stvara je scripts/dijeli-slike.mjs). */
export const slikaZaDijeljenje = (src) => {
  const ime = src.split('/').pop().replace(/\.[a-z0-9]+$/i, '');
  return `/images/dijeli/${ime}.jpg`;
};

/**
 * HTML gumba. tip: clanak | infografika | kalkulator | ukratko | kalendar | tablica | odjeljak
 * ikona: true = samo ikona (npr. u naslovu odjeljka, bez teksta koji bi ušao u naslov).
 */
export function gumb({ tip, naslov = '', sidro = '', slika = '', tekst = 'Podijeli', ikona = false, ispis = false }) {
  const oznaka = ikona ? '' : `<span>${esc(tekst)}</span>`;
  return (
    `<button type="button" class="cv-dij${ikona ? ' cv-dij--ikona' : ''}" data-dij="${tip}"` +
    (naslov ? ` data-dij-naslov="${esc(naslov)}"` : '') +
    (sidro ? ` data-dij-sidro="${esc(sidro)}"` : '') +
    (slika ? ` data-dij-slika="${esc(slika)}"` : '') +
    (ispis ? ' data-dij-ispis="da"' : '') +
    ` data-pagefind-ignore aria-haspopup="dialog" aria-label="${esc(ikona ? 'Podijeli odjeljak: ' + naslov : tekst + (naslov ? ': ' + naslov : ''))}">` +
    IKONA_DIJELI +
    oznaka +
    '</button>'
  );
}

/** Tekst svih čvorova unutar elementa (za naslove odjeljaka). */
export function tekstCvora(n) {
  if (!n) return '';
  if (n.type === 'text') return n.value;
  if (n.type === 'raw') return /^\n?<.*>\n?$/.test(n.value) ? '' : n.value;
  return (n.children || []).map(tekstCvora).join('');
}

/**
 * Prolaz kroz tekst članka (hast): gumbi uz infografike i tablice te ikona uz naslove odjeljaka (H2).
 * Poziva se nakon što su umetnuti blokovi (Ukratko, kalkulatori), koji svoje gumbe nose sami.
 */
export function dodajDijeljenje(djeca, fm) {
  const pol = politika(fm);
  if (!pol.elementi) return;

  let brInfo = 0;
  let brTablica = 0;
  let sekcijaOk = !pol.zdravstveni;
  let naslovSekcije = '';
  const novi = [];

  for (const n of djeca) {
    novi.push(n);
    if (n.type !== 'element') continue;

    if (n.tagName === 'h2') {
      naslovSekcije = tekstCvora(n).trim();
      sekcijaOk = dozvoljenaSekcija(pol, naslovSekcije);
      if (sekcijaOk) {
        n.children.push({
          type: 'raw',
          value: gumb({ tip: 'odjeljak', naslov: naslovSekcije, ikona: true }),
        });
      }
      continue;
    }

    if (n.tagName === 'p') {
      const slike = (n.children || []).filter((c) => c.type === 'element' && c.tagName === 'img');
      const bezTeksta = (n.children || []).every(
        (c) => (c.type === 'element' && c.tagName === 'img') || (c.type === 'text' && !c.value.trim()),
      );
      if (slike.length === 1 && bezTeksta) {
        const { src = '', alt = '' } = slike[0].properties || {};
        if (jeInfografika(alt, src) && dozvoljenaInfografika(pol, src, alt)) {
          brInfo += 1;
          const id = `infografika-${brInfo}`;
          n.properties = { ...(n.properties || {}), id, className: [...(n.properties?.className || []), 'cv-info'] };
          novi.push({
            type: 'raw',
            value:
              '<div class="cv-dij-traka not-prose">' +
              gumb({ tip: 'infografika', naslov: naslovIzAlta(alt), sidro: id, slika: slikaZaDijeljenje(src), tekst: 'Podijeli infografiku', ispis: true }) +
              '</div>',
          });
        }
      }
      continue;
    }

    if (n.tagName === 'table' && sekcijaOk && naslovSekcije) {
      brTablica += 1;
      const id = `tablica-${brTablica}`;
      n.properties = { ...(n.properties || {}), id };
      novi.push({
        type: 'raw',
        value:
          '<div class="cv-dij-traka not-prose">' +
          gumb({ tip: 'tablica', naslov: `Tablica: ${naslovSekcije}`, sidro: id, tekst: 'Podijeli tablicu', ispis: true }) +
          '</div>',
      });
    }
  }

  djeca.splice(0, djeca.length, ...novi);
}
