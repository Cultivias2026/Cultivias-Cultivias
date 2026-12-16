// Infografike od pravog teksta: sadržaj je u src/data/infografike.mjs, izgled u src/styles/infografike.css.
// U markdownu ostaje slika infografike; rehype dodatak je pri buildu zamijeni ovim HTML-om.
// Namjerno bez h2/h3, da infografika ne mijenja strukturu naslova članka.
import { INFOGRAFIKE } from '../data/infografike.mjs';
import { jeInfografika } from './dijeljenje.mjs';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// **podebljano**, *kurziv*; broj i jedinica ostaju u istom retku
const t = (s) =>
  esc(s)
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\*([^*]+)\*/g, '<i>$1</i>')
    .replace(/(\d) (cm|mm|m|g|kg|ml|l|dl|mg|°C|min|kcal|h|%)(?![\p{L}\d])/gu, '$1&nbsp;$2');
const ul = (l) => `<ul>${l.map((x) => `<li>${t(x)}</li>`).join('')}</ul>`;
const p = (cls, s) => (s ? `<p class="${cls}">${t(s)}</p>` : '');
const pct = (v, m) => `${((v / m) * 100).toFixed(2)}%`;

// ---------- crteži ----------
const N = '#e0701b';
const NS = '#f4a14a';
const Z = '#216b4d';
const ZS = '#5cab88';
const kolut = (x, y, r) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${N}"/><circle cx="${x}" cy="${y}" r="${r * 0.56}" fill="${NS}"/><circle cx="${x}" cy="${y}" r="${r * 0.14}" fill="${N}"/>`;
const svg = (vb, body, cls = '', label = '') =>
  `<svg class="${cls}" viewBox="${vb}" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true" focusable="false"'}>${body}</svg>`;

const IKONE = {
  koluti: kolut(34, 58, 22) + kolut(62, 44, 22) + kolut(80, 66, 22),
  kriske: [[14, 46], [50, 30]]
    .map(([x, y]) => `<path d="M${x} ${y + 14}v18a22 14 0 0 0 44 0v-18z" fill="#c25d10"/><ellipse cx="${x + 22}" cy="${y + 14}" rx="22" ry="14" fill="${N}"/><ellipse cx="${x + 22}" cy="${y + 14}" rx="12" ry="7.5" fill="${NS}"/>`)
    .join(''),
  cijela:
    [-22, -2, 18].map((d) => `<path d="M34 36q-22 ${d} -34 ${d - 6}" stroke="${ZS}" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('') +
    `<path d="M30 30C46 16 66 30 76 46L96 86c2 5-3 7-7 4L48 66C32 56 20 42 30 30z" fill="${N}"/><path d="M46 40l12-6M58 56l13-6M70 70l9-4" stroke="#c25d10" stroke-width="3" stroke-linecap="round"/>`,
  para:
    [32, 52, 72].map((x) => `<path d="M${x} 40c-8-8 8-12 0-22" stroke="${ZS}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('') +
    kolut(38, 56, 12) + kolut(56, 52, 12) + kolut(70, 58, 12) +
    `<path d="M14 62h76l-9 24H23z" fill="${Z}"/>` + [34, 46, 58, 70].map((x) => `<circle cx="${x}" cy="74" r="3" fill="#fff"/>`).join(''),
};

function crtezVrijeme(redovi) {
  const MAX = 20;
  const red = redovi
    .map(([ikona, n, kako, lo, hi]) => {
      const pol = hi >= 15 ? `right:${pct(MAX - lo, MAX)}` : `left:${pct(hi, MAX)}`;
      return `<li>${svg('-6 0 110 104', IKONE[ikona], 'ig-ikona')}<p class="ig-naziv"><b>${t(n)}</b><span>${t(kako)}</span></p>` +
        `<p class="ig-os"><i style="left:${pct(lo, MAX)};width:${pct(hi - lo, MAX)}"></i><em style="${pol}">${lo}–${hi}&nbsp;min</em></p></li>`;
    })
    .join('');
  const os = [0, 5, 10, 15, 20].map((v) => `<span style="left:${pct(v, MAX)}">${v}</span>`).join('');
  return `<ul class="ig-vrijeme">${red}</ul><div class="ig-mjerilo" aria-hidden="true"><p>${os}</p></div><p class="ig-jedinica" aria-hidden="true">minute kuhanja</p>`;
}

function crtezPrst() {
  const zrna = [[24, 22], [52, 50], [30, 74], [70, 30], [92, 82], [118, 58], [140, 40], [160, 76], [178, 20], [186, 62], [64, 86], [110, 16]];
  const polje = (vlazno) =>
    `<rect x="10" y="44" width="200" height="120" rx="6" fill="${vlazno ? Z : '#e9e2d6'}"/>` +
    zrna.map(([x, y]) => `<circle cx="${x + 12}" cy="${y + 54}" r="2.6" fill="${vlazno ? '#cfe6da' : '#b9ab93'}"/>`).join('') +
    `<path d="M132 4a18 18 0 0 1 36 0v92a18 18 0 0 1-36 0z" fill="#f3d2bd" stroke="#c99a7e" stroke-width="2"/><path d="M141 92a9 11 0 0 0 18 0v-6a9 6 0 0 0-18 0z" fill="#fbe9de"/>` +
    `<path d="M232 48v62M227 55l5-8 5 8M227 103l5 8 5-8" stroke="#121815" stroke-width="2" fill="none"/><text x="244" y="84" font-size="15" font-weight="700" fill="#121815">5 cm</text>`;
  const strana = (vlazno, naslov, radnja, opis) =>
    `<div>${p('ig-naziv-v', naslov)}${svg('0 -20 290 190', polje(vlazno))}<p class="ig-radnja">${radnja}</p>${p('ig-mali', opis)}</div>`;
  return `<div class="ig-dvoje">${strana(false, 'Suho do 5 cm', 'Zalijte', 'polako, uz stabljiku, dok se zemlja ne navlaži')}${strana(true, 'Vlažno na 5 cm', 'Pričekajte', 'i provjerite ponovno sutra')}</div>`;
}

function crtezRazmak() {
  const biljka = (x, y) => `<circle cx="${x}" cy="${y}" r="30" fill="#eef4f1"/><circle cx="${x}" cy="${y}" r="19" fill="${ZS}"/><circle cx="${x}" cy="${y}" r="5" fill="${Z}"/>`;
  let b = '';
  for (const y of [86, 226]) for (let i = 0; i < 4; i++) b += biljka(50 + i * 90, y);
  b += `<path d="M50 34h90M59 29l-9 5 9 5M131 29l9 5-9 5" stroke="${Z}" stroke-width="2.5" fill="none"/><text x="95" y="20" text-anchor="middle" font-size="16" font-weight="700" fill="${Z}">45–60 cm</text>`;
  b += `<path d="M372 86v140M367 95l5-9 5 9M367 217l5 9 5-9" stroke="${Z}" stroke-width="2.5" fill="none"/><text transform="translate(398 156) rotate(-90)" text-anchor="middle" font-size="16" font-weight="700" fill="${Z}">90–120 cm</text>`;
  return `<div class="ig-crtez">${p('ig-naziv-v', 'Pogled odozgo na gredicu')}${svg('0 0 420 262', b, '', 'Niske sorte: 45–60 cm između biljaka u redu i 90–120 cm između redova')}${p('ig-mali', 'Svaki krug je jedna biljka; mjere su razmaci između sadnica.')}</div>`;
}

function crtezTegla() {
  const list = (x, y, r, f) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="14" transform="rotate(${r} ${x} ${y})" fill="${f}"/>`;
  const b =
    `<circle cx="305" cy="46" r="22" fill="none" stroke="${Z}" stroke-width="4"/>` +
    [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M305 8V-2" transform="rotate(${a} 305 46)" stroke="${Z}" stroke-width="4" stroke-linecap="round"/>`).join('') +
    `<text x="305" y="110" text-anchor="middle" font-size="16" font-weight="700" fill="${Z}">6+ sati sunca</text>` +
    `<path d="M214 40v196" stroke="${Z}" stroke-width="6"/><path d="M176 232c0-90 6-130 24-150" stroke="${ZS}" stroke-width="9" fill="none"/>` +
    list(166, 90, -24, ZS) + list(228, 114, 20, ZS) + list(148, 150, -12, '#9fd0b7') + list(222, 170, 14, '#9fd0b7') +
    `<rect x="96" y="222" width="176" height="24" rx="6" fill="${Z}"/><path d="M106 246h156l-18 128H124z" fill="#f4f6f5" stroke="${Z}" stroke-width="4"/>` +
    [156, 186, 216].map((x) => `<circle cx="${x}" cy="374" r="6" fill="${Z}"/>`).join('') +
    `<path d="M70 226v148M64 236l6-10 6 10M64 364l6 10 6-10" stroke="${Z}" stroke-width="2.5" fill="none"/><text transform="translate(52 300) rotate(-90)" text-anchor="middle" font-size="16" font-weight="700" fill="${Z}">oko 30 cm</text>` +
    `<text x="184" y="404" text-anchor="middle" font-size="15" fill="#56615a">rupe za odvod vode</text>`;
  return `<div class="ig-crtez ig-crtez--uzak">${svg('30 -6 340 420', b, '', 'Tegla duboka oko 30 cm s rupama na dnu, štap uz biljku, najmanje 6 sati sunca')}</div>`;
}

function crtezTrulez() {
  const plod = (rx, ry) =>
    `<circle cx="60" cy="66" r="52" fill="#f7e3df" stroke="#b9483a" stroke-width="3"/><path d="M46 17c6-6 9-4 14 0 5-4 8-6 14 0M60 16V4" stroke="${Z}" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `<ellipse cx="60" cy="${116 - ry - 3}" rx="${rx + 5}" ry="${ry + 4}" fill="#a98f7c"/><ellipse cx="60" cy="${116 - ry - 3}" rx="${rx}" ry="${ry}" fill="#2a1a12"/>`;
  const faze = [[10, 5, 'Mala smeđa ili vodenasta mrlja'], [20, 11, 'Mrlja se širi i udubljuje'], [32, 17, 'Tamna, suha i kožasta mrlja']]
    .map(([rx, ry, s]) => `<li>${svg('0 0 120 124', plod(rx, ry))}<p>${t(s)}</p></li>`)
    .join('');
  return `${p('ig-naziv-v', 'Kako se razvija')}<ol class="ig-faze">${faze}</ol>${p('ig-mali ig-sredina', 'Mrlja je na donjem kraju ploda, nasuprot peteljci, gdje je bio cvijet. Može zahvatiti trećinu do pola ploda.')}`;
}

const CRTEZI = { vrijeme: crtezVrijeme, prst: crtezPrst, razmak: crtezRazmak, tegla: crtezTegla, trulez: crtezTrulez };

// ---------- blokovi ----------
const BLOKOVI = {
  brojke: (l) =>
    `<ul class="ig-brojke ig-n${l.length}">${l
      .map(([oznaka, v, tekst, ton]) => `<li${ton ? ' class="ig-ne"' : ''}>${p('ig-oznaka', oznaka)}<p class="ig-v${v.length > 11 ? ' ig-v--dug' : ''}">${t(v)}</p>${p('ig-mali', tekst)}</li>`)
      .join('')}</ul>`,
  koraci: (l) =>
    `<ol class="ig-koraci">${l
      .map(([n, v, tekst]) => `<li><p class="ig-naziv"><b>${t(n)}</b><span>${t(tekst)}</span></p>${p('ig-v', v)}</li>`)
      .join('')}</ol>`,
  popisi: (l) =>
    `<div class="ig-popisi${l.length === 1 ? ' ig-popisi--jedan' : ''}">${l
      .map(([n, ton, s]) => `<div class="ig-popis${ton === 'ne' ? ' ig-ne' : ''}">${p('ig-naslov-popisa', n)}${ul(s)}</div>`)
      .join('')}</div>`,
  kartice: (l) => {
    const n = l.length === 4 ? 2 : l.length === 5 ? 1 : l.length;
    return `<ul class="ig-kartice ig-k${n}">${l
      .map((k) =>
        `<li${k.ton ? ' class="ig-ne"' : ''}>${p('ig-oznaka', k.oznaka)}${k.n ? `<p class="ig-naziv-v">${t(k.n)}</p>` : ''}${k.latin ? `<p class="ig-latin"><i>${esc(k.latin)}</i></p>` : ''}` +
        `${p('ig-v ig-v--dug', k.vrijednost)}${p('ig-mali', k.tekst)}${k.stavke ? ul(k.stavke) : ''}</li>`,
      )
      .join('')}</ul>`;
  },
  stupci: (jedinica, l) => {
    const vr = (v) => (Array.isArray(v) ? v : [v, v]);
    const max = Math.max(...l.map((r) => vr(r[3])[1]));
    const red = l
      .map(([n, porcija, kcal, v, natpis]) => {
        const [lo, hi] = vr(v);
        const [broj, ...ostalo] = natpis.split(' na ');
        const raspon = hi > lo ? `<u style="left:${pct(lo, max)};width:${pct(hi - lo, max)}"></u>` : '';
        return `<li><p class="ig-naziv"><b>${t(n)}</b><span>${t(porcija)}: <strong>${t(kcal)}</strong></span></p>` +
          `<p class="ig-traka"><i style="width:${pct(lo, max)}"></i>${raspon}<em style="left:${pct(hi, max)}">${t(broj)}${ostalo.length ? `<small> na ${t(ostalo.join(' na '))}</small>` : ''}</em></p></li>`;
      })
      .join('');
    return `<p class="ig-jedinica ig-jedinica--gore">Stupci: ${t(jedinica)}</p><ul class="ig-stupci">${red}</ul>`;
  },
  poruka: (jako, ostalo, ton) => `<p class="ig-poruka${ton === 'ne' ? ' ig-ne' : ''}"><b>${t(jako)}</b> ${t(ostalo)}</p>`,
  usporedba: (a, b, redovi) =>
    `<table class="ig-usporedba"><thead><tr><td></td>${[a, b].map(([n, o]) => `<th scope="col">${t(n)}<span>${t(o)}</span></th>`).join('')}</tr></thead>` +
    `<tbody>${redovi.map(([s, x, y]) => `<tr><th scope="row">${t(s)}</th><td data-stupac="${esc(a[0])}">${t(x)}</td><td data-stupac="${esc(b[0])}">${t(y)}</td></tr>`).join('')}</tbody></table>`,
  tok: (l) => `<ol class="ig-tok">${l.map(([n, s]) => `<li><p class="ig-naziv"><b>${t(n)}</b><span>${t(s)}</span></p></li>`).join('')}</ol>`,
  cipovi: (naslov, l) => `${p('ig-naslov-popisa', naslov)}<ul class="ig-cipovi">${l.map((x) => `<li>${t(x)}</li>`).join('')}</ul>`,
  crtez: (ime, podaci) => CRTEZI[ime](podaci),
};

export const kljucInfografike = (src = '') => src.split('/').pop().replace(/\.[a-z0-9]+$/i, '').replace(/^infografika-/, '');

/** Unutarnji HTML infografike (sadržaj <figure class="ig">). */
export function renderInfografika(kljuc) {
  const d = INFOGRAFIKE[kljuc];
  const izvori = d.izvori ? `${d.izvori.includes(',') ? 'Izvori' : 'Izvor'}: ${t(d.izvori)}` : '';
  const dno = [d.napomena && t(d.napomena), izvori].filter(Boolean).join(' ');
  const blokovi = d.b.map(([vrsta, ...arg]) => BLOKOVI[vrsta](...arg)).join('');
  return (
    `<figcaption class="ig-glava"><p class="ig-naslov">${t(d.t)}</p>${p('ig-podnaslov', d.s)}</figcaption>` +
    blokovi +
    `<div class="ig-podnozje">${dno ? `<p>${dno}</p>` : ''}<p class="ig-marka">cultivias.com</p></div>`
  );
}

export const klaseInfografike = (kljuc) => ['ig', 'not-prose', ...(INFOGRAFIKE[kljuc].boja ? [`ig--${INFOGRAFIKE[kljuc].boja}`] : [])];

/** Rehype: odlomak s jednom slikom infografike postaje <figure> s tekstom. Ide nakon rehypeBlokovi. */
export function rehypeInfografike() {
  return (tree) => {
    for (const n of tree.children) {
      if (n.type !== 'element' || n.tagName !== 'p') continue;
      const djeca = (n.children || []).filter((c) => !(c.type === 'text' && !c.value.trim()));
      if (djeca.length !== 1 || djeca[0].tagName !== 'img') continue;
      const { src = '', alt = '' } = djeca[0].properties || {};
      const kljuc = kljucInfografike(src);
      if (!jeInfografika(alt, src) || !INFOGRAFIKE[kljuc]) continue; // bez podataka ostaje slika
      n.tagName = 'figure';
      n.properties = { ...(n.properties || {}), dataIg: kljuc, className: [...(n.properties?.className || []), ...klaseInfografike(kljuc)] };
      n.children = [{ type: 'raw', value: renderInfografika(kljuc) }];
    }
  };
}
