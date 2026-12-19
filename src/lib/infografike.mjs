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

// Prizori za crtež gnojiva od koprive (isti crteži idu u animaciju i u statičnu mrežu).
const TAM = '#3a2a1d';
const VODA = '#4a90c2';
function gnPrizori() {
  const bacva = (x, y, f = '#e9f0ec') =>
    `<rect x="${x}" y="${y}" width="120" height="110" rx="10" fill="${f}" stroke="${Z}" stroke-width="4"/><path d="M${x} ${y + 30}h120M${x} ${y + 80}h120" stroke="${Z}" stroke-width="3" opacity=".5"/>`;
  const list = (x, y, r, f = ZS) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="11" transform="rotate(${r} ${x} ${y})" fill="${f}"/>`;
  const hrpa = list(176, 98, -12) + list(210, 92, 8, '#8cc7a8') + list(246, 98, 14) + list(196, 104, 4, Z) + list(232, 104, -6, Z);
  const cip = (x, y, w, tekst) => `<rect x="${x}" y="${y}" width="${w}" height="30" rx="15" fill="#fff" stroke="${Z}" stroke-width="2.5"/><text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" font-size="13" font-weight="800" fill="${Z}">${tekst}</text>`;
  const poklopac = (anim) => `<g${anim ? ' class="gn-m gn-lid"' : ''}><rect x="140" y="88" width="140" height="14" rx="7" fill="${Z}"/><rect x="200" y="76" width="20" height="12" rx="3" fill="${Z}"/></g>`;
  const kapi = (x) => [0, 0.35, 0.7].map((d, i) => `<circle class="gn-m gn-drop" style="animation-delay:${d}s" cx="${x + i * 6}" cy="190" r="3.2" fill="${VODA}"/>`).join('');
  const s1 =
    bacva(150, 100) + `<rect x="156" y="132" width="108" height="72" rx="6" fill="${ZS}"/>` +
    `<g class="gn-m gn-fall">${list(176, 98, -12)}${list(210, 92, 8, '#8cc7a8')}${list(246, 98, 14)}${list(196, 104, 4, Z)}${list(232, 104, -6, Z)}</g>`;
  const s2 =
    bacva(150, 100) + `<rect x="156" y="112" width="108" height="88" rx="6" fill="${ZS}"/>` +
    `<rect class="gn-m gn-vod" x="156" y="112" width="108" height="88" rx="6" fill="${VODA}" opacity=".45"/>` + hrpa +
    `<rect x="52" y="58" width="58" height="50" rx="9" fill="${VODA}"/><path d="M110 76l50 14" stroke="${VODA}" stroke-width="9" stroke-linecap="round"/><path d="M56 66c-20 0-20 32 0 32" stroke="${VODA}" stroke-width="6" fill="none"/>` +
    `<path class="gn-m gn-str" d="M164 96V150" stroke="${VODA}" stroke-width="5" stroke-dasharray="6 6"/>` +
    cip(278, 116, 134, 'A: bez vode') + cip(278, 154, 134, 'B: do prekrivanja');
  const s3 =
    bacva(150, 100, '#d9e3dc') + poklopac(true) +
    [[176, 66, 5], [212, 56, 7], [246, 68, 5]].map(([x, y, r], i) => `<circle class="gn-m gn-bub" style="animation-delay:${i * 0.4}s" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${ZS}" stroke-width="3"/>`).join('') +
    `<path d="M30 200l30-26 30 26v28H30z" fill="#e9e2d6" stroke="#8a7b66" stroke-width="3"/><path d="M100 214h40" stroke="${Z}" stroke-width="2.5" stroke-dasharray="5 5"/>` +
    `<rect x="304" y="112" width="84" height="76" rx="8" fill="#fff" stroke="${Z}" stroke-width="3"/><rect x="304" y="112" width="84" height="22" rx="8" fill="${Z}"/><text x="346" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">tjedan</text><text x="346" y="170" text-anchor="middle" font-size="30" font-weight="900" fill="${Z}">1×</text>`;
  const s4 =
    bacva(30, 100, '#d9e3dc') + `<rect x="150" y="170" width="26" height="12" rx="3" fill="${Z}"/>` +
    `<path class="gn-m gn-str" d="M176 182V198" stroke="${TAM}" stroke-width="6" stroke-dasharray="6 6"/>` +
    `<rect x="170" y="200" width="120" height="48" rx="6" fill="#f4f6f5" stroke="${Z}" stroke-width="3"/><rect class="gn-m gn-lvl" x="173" y="204" width="114" height="41" rx="3" fill="${TAM}"/>` +
    `<rect x="170" y="192" width="120" height="8" rx="3" fill="#b9c4be" stroke="${Z}" stroke-width="2"/>` +
    `<ellipse cx="350" cy="236" rx="40" ry="14" fill="#7a5a3a"/><ellipse cx="350" cy="226" rx="28" ry="12" fill="#8a6a46"/><path d="M335 222q6-8 12 0M352 218q6-8 12 0" stroke="${ZS}" stroke-width="4" fill="none" stroke-linecap="round"/><text x="350" y="206" text-anchor="middle" font-size="14" font-weight="700" fill="#56615a">kompost</text>`;
  const s5 =
    `<path d="M200 206h60l-8 44h-44z" fill="#c9764a"/><ellipse cx="230" cy="206" rx="30" ry="7" fill="#7a5a3a"/><path d="M230 204V132" stroke="${Z}" stroke-width="5"/>` +
    list(208, 150, -32) + list(252, 140, 30) + list(210, 118, -28, '#8cc7a8') + list(250, 112, 26, '#8cc7a8') + `<circle cx="244" cy="172" r="9" fill="#d9442f"/>` +
    `<g><rect x="70" y="124" width="72" height="52" rx="9" fill="${Z}"/><path d="M142 146L186 176" stroke="${Z}" stroke-width="9" stroke-linecap="round"/><path d="M80 124c0-34 52-34 52 0" stroke="${Z}" stroke-width="6" fill="none"/><rect x="180" y="172" width="22" height="8" rx="3" transform="rotate(35 191 176)" fill="${ZS}"/></g>` +
    kapi(196) +
    `<text x="344" y="132" text-anchor="middle" font-size="20" font-weight="900" fill="${TAM}">1 dl tekućine</text><text x="344" y="156" text-anchor="middle" font-size="20" font-weight="900" fill="#2f78a8">+ 2 l vode</text><text x="344" y="180" text-anchor="middle" font-size="13" font-weight="600" fill="#56615a">(način B: 2 dl)</text>`;
  return { s1, s2, s3, s4, s5 };
}

// Animirana uputa (petlja od 20 s, 5 prizora po 4 s). Animacije su u infografike.css (.gn-*);
// uz "smanji pokrete" crtež se skriva, a ostaje statična mreža koraka.
function crtezGnojivo(mod) {
  const { s1, s2, s3, s4, s5 } = gnPrizori();
  const odred = (n, tekst, tijelo) =>
    `<g class="gn-s gn-s${n}"><circle cx="28" cy="28" r="16" fill="${Z}"/><text x="28" y="34" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${n}</text>` +
    `<g transform="translate(0 -16)">${tijelo}</g><text x="210" y="263" text-anchor="middle" font-size="17" font-weight="700" fill="#121815">${tekst}</text></g>`;
  if (mod === 'koraci') {
    const kor = [
      [s1, 'Nabijte', 'svježu koprivu čvrsto u kantu s poklopcem'],
      [s2, 'Voda', 'način A: bez vode; način B: samo do prekrivanja'],
      [s3, 'Poklopite i čekajte', 'podalje od kuće, provjera jednom tjedno'],
      [s4, 'Procijedite', 'kad je tekućina tamna i mutna; ostatak na kompost'],
      [s5, 'Razrijedite', 'uvijek vodom, nikad čisto: način A 1 dl tekućine na 2 l vode, način B 2 dl'],
    ];
    return `<ol class="ig-gnk ig-stat">${kor
      .map(([sc, n, tekst], i) => `<li>${svg('20 50 400 215', sc)}<p class="ig-naziv"><b>${i + 1}. ${t(n)}</b><span>${t(tekst)}</span></p></li>`)
      .join('')}<li class="ig-gnk-broj"><p class="ig-oznaka">Čuvanje</p><p class="ig-v">3 mj.</p><p class="ig-mali">ili do godinu dana u posudi s poklopcem, na hladnom i tamnom</p></li></ol>`;
  }
  const b =
    odred(1, 'Nabijte svježu koprivu u posudu', s1) +
    odred(2, 'Voda: nijedna ili samo do prekrivanja', s2) +
    odred(3, 'Poklopite i čekajte, provjera jednom tjedno', s3) +
    odred(4, 'Procijedite, ostatak ide na kompost', s4) +
    odred(5, 'Razrijedite vodom i zalijte uz korijen', s5) +
    `<rect x="0" y="272" width="420" height="4" fill="#e3ece7"/><rect class="gn-prog" x="0" y="272" width="420" height="4" fill="${Z}"/>`;
  return `<div class="ig-crtez ig-anim">${svg('0 0 420 280', b, '', 'Animirana uputa u pet koraka: nabijte svježu koprivu u posudu, vode ili ne dodajte ili je dolijte samo do prekrivanja, poklopite i čekajte uz tjednu provjeru, procijedite tekućinu, razrijedite je vodom i zalijte uz korijen')}</div>`;
}

// Sažetak u tri faze (uvijek vidljiv): kopriva u posudi, čekanje, zalijevanje.
function crtezFaze() {
  const { s1, s3, s5 } = gnPrizori();
  const stavka = ([tip, tekst]) => `<li class="ig-fz-${tip}">${t(tekst)}</li>`;
  const faze = [
    [s1, 'Kopriva u posudi', [
      ['t', 'Svježu koprivu čvrsto nabijte u kantu s poklopcem.'],
      ['c', 'Način A: bez dodane vode'],
      ['c', 'Način B: dolijte vode samo da prekrije koprivu'],
    ]],
    [s3, 'Čekanje', [
      ['t', 'Poklopite i držite podalje od kuće. Jednom tjedno provjerite.'],
      ['t', 'Traje od nekoliko dana do nekoliko tjedana.'],
      ['c', 'Gotovo: lišće je raspadnuto, a tekućina tamna i mutna'],
      ['t', 'Procijedite tekućinu, ostatak ide na kompost.'],
    ]],
    [s5, 'Zalijevanje', [
      ['n', 'Nikad ne lijevajte čistu tekućinu. Uvijek je pomiješajte s vodom:'],
      ['c', 'Način A: 1 dl tekućine + 2 l vode'],
      ['c', 'Način B: 2 dl tekućine + 2 l vode'],
      ['t', 'Smjesa treba biti boje slabog čaja. Zalijte uz korijen.'],
    ]],
  ];
  return `<ol class="ig-faze">${faze
    .map(([sc, n, st], i) => `<li>${svg('20 50 400 215', sc)}<p class="ig-naziv-v"><span class="ig-faza-br">${i + 1}</span>${t(n)}</p><ul>${st.map(stavka).join('')}</ul></li>`)
    .join('')}</ol>`;
}

// ---------- Gnojivo od koprive: "recept" (veliki ilustrirani koraci) ----------
const GR = { zel: '#216b4d', zel2: '#2e8b63', svj: '#e8f3ed', voda: '#3f86bd', cr: '#b3261e', tamna: '#4a2f1b', cajna: '#d9a653', tekst: '#121815', sivo: '#56615a' };
function listPut(L = 30, W = 11) {
  // nazubljen list koprive, vrh gore; zubi su naizmjenično dulji i kraći
  const n = 12, d = [];
  const pt = (k, strana) => {
    const sk = k / n, y = -L + sk * L * 1.75;
    const w = W * Math.pow(Math.sin(Math.PI * Math.pow(sk, 0.82)), 0.9) * (k % 2 ? 1 : 0.78);
    return `${(strana * w).toFixed(1)} ${y.toFixed(1)}`;
  };
  for (let k = 0; k <= n; k++) d.push((k === 0 ? 'M' : 'L') + pt(k, 1));
  for (let k = n; k >= 0; k--) d.push('L' + pt(k, -1));
  return d.join('') + 'Z';
}
const LIST_D = listPut();
const grList = (x, y, rot, sc, boja = 'url(#gr-list)') =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})"><path d="${LIST_D}" fill="${boja}" stroke="#1d5c42" stroke-width="1.2" stroke-linejoin="round"/><path d="M0 -26V22M0 -8L-7 -14M0 -8L7 -14M0 4L-8 -2M0 4L8 -2" stroke="#bfe3cf" stroke-width="1.4" stroke-linecap="round" fill="none"/></g>`;
const grKanta = (cx, vrh, sirina, visina, poklopac = false) => {
  const sg = sirina / 2, dn = sirina * 0.43, dno = vrh + visina;
  return (
    `<ellipse cx="${cx}" cy="${dno}" rx="${dn}" ry="9" fill="#000" opacity=".12"/>` +
    `<path d="M${cx - sg} ${vrh}L${cx - dn} ${dno}Q${cx} ${dno + 12} ${cx + dn} ${dno}L${cx + sg} ${vrh}Z" fill="url(#gr-kanta)" stroke="#8da398" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M${cx - sg + 6} ${vrh + 32}Q${cx} ${vrh + 40} ${cx + sg - 6} ${vrh + 32}" stroke="#fff" stroke-width="3" opacity=".55" fill="none"/>` +
    (poklopac
      ? `<ellipse cx="${cx}" cy="${vrh}" rx="${sg + 8}" ry="12" fill="${GR.zel}"/><ellipse cx="${cx}" cy="${vrh - 4}" rx="${sg + 8}" ry="12" fill="${GR.zel2}"/><rect x="${cx - 14}" y="${vrh - 20}" width="28" height="12" rx="6" fill="${GR.zel}"/>`
      : `<ellipse cx="${cx}" cy="${vrh}" rx="${sg}" ry="12" fill="#d6e0da" stroke="#8da398" stroke-width="2.5"/>`)
  );
};
const grPilula = (x, y, w, tekst, boja, ispuna = '#fff') =>
  `<rect x="${x}" y="${y}" width="${w}" height="32" rx="16" fill="${ispuna}" stroke="${boja}" stroke-width="2.5"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-size="16.5" font-weight="800" fill="${boja}">${tekst}</text>`;
const grZaglavlje = (x, y, w, br, naslov) =>
  `<path d="M${x} ${y + 52}V${y + 16}a16 16 0 0 1 16-16h${w - 32}a16 16 0 0 1 16 16v36z" fill="${GR.zel}"/>` +
  `<circle cx="${x + 34}" cy="${y + 26}" r="18" fill="#fff"/><text x="${x + 34}" y="${y + 33}" text-anchor="middle" font-size="22" font-weight="900" fill="${GR.zel}">${br}</text>` +
  `<text x="${x + 64}" y="${y + 34}" font-size="23" font-weight="800" fill="#fff">${naslov}</text>`;
const grTekst = (x, y, redovi) => redovi.map((r, i) => `<text x="${x}" y="${y + i * 26}" font-size="18" font-weight="600" fill="${GR.tekst}">${r}</text>`).join('');
const grKartica = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="#fff" stroke="#cfdcd5" stroke-width="2"/>`;
const grStrijela = (x, y) => `<circle cx="${x}" cy="${y}" r="20" fill="${GR.zel}" stroke="#fff" stroke-width="4"/><path d="M${x - 5} ${y - 9}l10 9-10 9" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

function grMjerica(x, y, w, h, razina, boja, oznaka) {
  // kuhinjska mjerica s podjelom i ručkom
  const dno = y + h, vis = h * razina;
  return (
    `<path d="M${x} ${y}L${x + 6} ${dno}h${w - 12}L${x + w} ${y}" fill="#f4f9f7" stroke="#8da398" stroke-width="3" stroke-linejoin="round"/>` +
    `<clipPath id="gr-cl-${oznaka}"><path d="M${x + 1.5} ${y}L${x + 7} ${dno - 1.5}h${w - 14}L${x + w - 1.5} ${y}z"/></clipPath>` +
    `<g clip-path="url(#gr-cl-${oznaka})"><rect x="${x}" y="${dno - vis}" width="${w}" height="${vis}" fill="${boja}"/><rect x="${x}" y="${dno - vis}" width="${w}" height="5" fill="#fff" opacity=".35"/></g>` +
    [0.25, 0.5, 0.75].map((r) => `<path d="M${x + w - 14} ${dno - h * r}h12" stroke="#8da398" stroke-width="2"/>`).join('') +
    `<path d="M${x + w} ${y + 8}q22 0 20 24t-17 26" stroke="#8da398" stroke-width="5" fill="none" stroke-linecap="round"/>`
  );
}

function crtezRecept() {
  const gl = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const defs =
    gl('gr-list', '#7fc79c', '#3f8c63') + gl('gr-kanta', '#eef3f0', '#c3d0c8') + gl('gr-tam', '#6b4426', '#3a2314') + gl('gr-vod', '#9bd0f0', '#4a90c2') + gl('gr-caj', '#efd29b', '#d3a04f');
  // ---- 1. kopriva u posudi
  const k1 = 0, k2 = 495, KY = 0, KW = 465, KH = 350, IY = 52, IH = 150;
  const s1 =
    `<rect x="${k1 + 1}" y="${IY}" width="${KW - 2}" height="${IH}" fill="${GR.svj}"/>` +
    grKanta(232, 118, 150, 78) +
    [[190, 104, -28], [214, 92, 6], [244, 98, 24], [272, 106, 44], [200, 118, 70], [236, 112, -50], [262, 120, -18]].map(([x, y, r], i) => grList(x, y, r, 1.05 - (i % 3) * 0.07)).join('') +
    `<path d="M120 76v26" stroke="${GR.zel}" stroke-width="6" stroke-linecap="round"/><path d="M108 94l12 14 12-14" stroke="${GR.zel}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<text x="120" y="68" text-anchor="middle" font-size="16" font-weight="800" fill="${GR.zel}">pritisnite</text>`;
  // ---- 2. čekanje
  const x2 = k2;
  const s2 =
    `<rect x="${x2 + 1}" y="${IY}" width="${KW - 2}" height="${IH}" fill="${GR.svj}"/>` +
    `<path d="M${x2 + 24} 150l30-26 30 26v26H${x2 + 24}z" fill="#efe7da" stroke="#9a8a72" stroke-width="3" stroke-linejoin="round"/><rect x="${x2 + 46}" y="154" width="16" height="22" rx="2" fill="#9a8a72"/>` +
    `<path d="M${x2 + 94} 166h42" stroke="${GR.zel}" stroke-width="3" stroke-dasharray="6 6"/>` +
    grKanta(x2 + 232, 120, 150, 74, true) +
    `<clipPath id="gr-okno"><circle cx="${x2 + 232}" cy="164" r="26"/></clipPath><circle cx="${x2 + 232}" cy="164" r="29" fill="#fff" stroke="#8da398" stroke-width="3"/><g clip-path="url(#gr-okno)"><rect x="${x2 + 200}" y="136" width="64" height="60" fill="url(#gr-tam)"/>${[[-10, 156], [8, 170], [-2, 182]].map(([dx, y]) => `<ellipse cx="${x2 + 232 + dx}" cy="${y}" rx="9" ry="4" fill="#5d7a3a" opacity=".85"/>`).join('')}</g>` +
    [[216, 88, 5], [240, 78, 7], [258, 92, 4]].map(([dx, y, r]) => `<circle cx="${x2 + dx}" cy="${y}" r="${r}" fill="none" stroke="${GR.zel2}" stroke-width="3"/>`).join('') +
    `<rect x="${x2 + 330}" y="104" width="92" height="84" rx="10" fill="#fff" stroke="${GR.zel}" stroke-width="3"/><path d="M${x2 + 330} 114a10 10 0 0 1 10-10h72a10 10 0 0 1 10 10v16h-92z" fill="${GR.zel}"/><text x="${x2 + 376}" y="124" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">tjedan</text><text x="${x2 + 376}" y="170" text-anchor="middle" font-size="40" font-weight="900" fill="${GR.zel}">1×</text>` +
    `<text x="${x2 + 54}" y="196" text-anchor="middle" font-size="14" font-weight="800" fill="${GR.sivo}">podalje od kuće</text>`;
  // ---- 3. miješanje s vodom
  const Y3 = 380, W3 = 960, H3 = 360, I3 = Y3 + 52;
  const biljka = (cx, by) =>
    `<path d="M${cx - 34} ${by}h68l-9 50h-50z" fill="#c9764a"/><ellipse cx="${cx}" cy="${by}" rx="34" ry="8" fill="#7a5a3a"/><path d="M${cx} ${by - 2}V${by - 62}" stroke="${GR.zel}" stroke-width="5" stroke-linecap="round"/>` +
    grList(cx - 24, by - 38, -58, 0.8) + grList(cx + 24, by - 48, 58, 0.8) + grList(cx - 14, by - 64, -28, 0.7, '#8cc7a8') + grList(cx + 16, by - 72, 30, 0.7, '#8cc7a8');
  const s3 =
    `<rect x="1" y="${I3}" width="${W3 - 2}" height="196" fill="${GR.svj}"/>` +
    // ne: čista tekućina
    `<rect x="26" y="${I3 + 14}" width="212" height="168" rx="14" fill="#fdf1f0" stroke="${GR.cr}" stroke-width="2.5" stroke-dasharray="7 6"/>` +
    `<path d="M114 ${I3 + 36}h36v20l10 12v60a10 10 0 0 1-10 10h-36a10 10 0 0 1-10-10v-60l10-12z" fill="url(#gr-tam)" stroke="#2c1a0e" stroke-width="3"/><rect x="117" y="${I3 + 22}" width="30" height="16" rx="4" fill="#7a5a3a"/>` +
    `<circle cx="132" cy="${I3 + 84}" r="58" fill="none" stroke="${GR.cr}" stroke-width="9" opacity=".9"/><path d="M91 ${I3 + 43}l82 82" stroke="${GR.cr}" stroke-width="9" opacity=".9" stroke-linecap="round"/>` +
    `<text x="132" y="${I3 + 168}" text-anchor="middle" font-size="20" font-weight="900" fill="${GR.cr}">NIKAD ČISTO</text>` +
    // da: jednadžba
    grMjerica(266, I3 + 62, 74, 92, 0.62, 'url(#gr-tam)', 'a') +
    `<text x="303" y="${I3 + 176}" text-anchor="middle" font-size="22" font-weight="900" fill="${GR.tamna}">1 dl</text><text x="303" y="${I3 + 196}" text-anchor="middle" font-size="13.5" font-weight="700" fill="${GR.sivo}">tekućine</text>` +
    `<text x="388" y="${I3 + 118}" text-anchor="middle" font-size="46" font-weight="900" fill="${GR.zel}">+</text>` +
    grMjerica(430, I3 + 34, 118, 120, 0.85, 'url(#gr-vod)', 'b') +
    `<text x="489" y="${I3 + 176}" text-anchor="middle" font-size="22" font-weight="900" fill="#2f78a8">2 l</text><text x="489" y="${I3 + 196}" text-anchor="middle" font-size="13.5" font-weight="700" fill="${GR.sivo}">vode</text>` +
    `<text x="612" y="${I3 + 118}" text-anchor="middle" font-size="46" font-weight="900" fill="${GR.zel}">=</text>` +
    grMjerica(654, I3 + 34, 118, 120, 0.85, 'url(#gr-caj)', 'c') +
    `<text x="713" y="${I3 + 176}" text-anchor="middle" font-size="19" font-weight="900" fill="#8a5d18">boje slabog čaja</text>` +
    // zalijevanje
    `<g transform="translate(884 ${I3 + 4})">${grKantaZaljev()}</g>`;
  const pil3 = Y3 + 52 + 196 + 24;
  const tekst3 =
    grPilula(24, pil3, 440, 'Način A (u pripremi bez vode): 1 dl + 2 l vode', GR.zel) +
    grPilula(486, pil3, 450, 'Način B (u pripremi s vodom): 2 dl + 2 l vode', GR.voda) +
    `<text x="480" y="${pil3 + 72}" text-anchor="middle" font-size="19" font-weight="700" fill="${GR.tekst}">Zalijte <tspan font-weight="900">uz korijen</tspan>, ne prskajte po listu. Smjesu iskoristite kad je zamiješate.</text>`;
  const kartice =
    grKartica(k1, KY, KW, KH) + grZaglavlje(k1, KY, KW, 1, 'Kopriva u posudi') + s1 +
    grTekst(24, 228, ['Svježu koprivu narežite i čvrsto nabijte', 'u kantu s poklopcem. Ne punite do vrha.', 'Vodu birate ovako:']) +
    grPilula(24, 304, 176, 'A: bez vode', GR.zel) + grPilula(212, 304, 232, 'B: voda tek do prekrivanja', GR.voda) +
    grKartica(k2, KY, KW, KH) + grZaglavlje(k2, KY, KW, 2, 'Čekanje i procjeđivanje') + s2 +
    grTekst(k2 + 24, 228, ['Poklopite i držite podalje od kuće.', 'Jednom tjedno provjerite: traje od nekoliko', 'dana do nekoliko tjedana.']) +
    grPilula(k2 + 24, 304, 417, 'Gotovo: tekućina tamna i mutna, procijedite', GR.zel) +
    grStrijela(480, 176) +
    grKartica(0, Y3, W3, H3) + grZaglavlje(0, Y3, W3, 3, 'Miješanje s vodom i zalijevanje') + s3 + tekst3;
  return `<div class="ig-crtez ig-recept">${svg('-2 -2 964 ' + (Y3 + H3 + 8), '<defs>' + defs + '</defs>' + kartice, '', 'Gnojivo od koprive u tri koraka: kopriva čvrsto nabijena u posudu s poklopcem, čekanje uz tjednu provjeru dok tekućina ne postane tamna i mutna, te miješanje 1 dl tekućine s 2 l vode i zalijevanje uz korijen. Čistu tekućinu nikad ne lijevati.')}</div>`;
}
function grKantaZaljev() {
  return (
    `<path d="M-6 118h60l-6 30h-48z" fill="${GR.zel}" opacity=".0"/>` +
    `<path d="M-62 98h56l-6 52h-44z" fill="${GR.zel}"/><path d="M-6 112l44-34" stroke="${GR.zel}" stroke-width="8" stroke-linecap="round"/><path d="M-62 98q4-26 28-26" stroke="${GR.zel}" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="46" cy="72" rx="11" ry="5" transform="rotate(-36 46 72)" fill="${GR.zel2}"/>` +
    [0, 1, 2].map((i) => `<circle cx="${48 + i * 5}" cy="${96 + i * 14}" r="3.4" fill="${GR.voda}"/>`).join('') +
    `<path d="M26 150h26" stroke="${GR.tamna}" stroke-width="10" stroke-linecap="round" opacity=".5"/><text x="-14" y="180" text-anchor="middle" font-size="14" font-weight="800" fill="${GR.zel}">uz korijen</text>`
  );
}

const CRTEZI = { vrijeme: crtezVrijeme, prst: crtezPrst, razmak: crtezRazmak, tegla: crtezTegla, trulez: crtezTrulez, gnojivo: crtezGnojivo, 'gnojivo-koraci': () => crtezGnojivo('koraci'), 'gnojivo-faze': crtezFaze, 'gnojivo-recept': crtezRecept };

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
