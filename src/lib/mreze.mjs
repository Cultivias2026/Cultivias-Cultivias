// Društvene mreže i poveznice za dijeljenje. Koristi se pri buildu (Astro) i u pregledniku (src/scripts/dijeljenje.ts).
// Samo obični linkovi na mreže: bez vanjskih skripti i bez praćenja posjetitelja na njihovoj strani.

export const MARKA = 'Cultivias.com';

const enc = encodeURIComponent;

/** Redoslijed u izborniku. `slika: true` = mreža traži sliku (Pinterest). */
export const MREZE = [
  { k: 'facebook', n: 'Facebook', url: ({ u, t }) => `https://www.facebook.com/sharer/sharer.php?u=${enc(u)}&quote=${enc(t)}` },
  { k: 'whatsapp', n: 'WhatsApp', url: ({ u, t }) => `https://wa.me/?text=${enc(`${t}\n${u}`)}` },
  { k: 'viber', n: 'Viber', url: ({ u, t }) => `viber://forward?text=${enc(`${t} ${u}`)}` },
  { k: 'x', n: 'X', url: ({ u, t }) => `https://twitter.com/intent/tweet?text=${enc(t)}&url=${enc(u)}` },
  { k: 'linkedin', n: 'LinkedIn', url: ({ u }) => `https://www.linkedin.com/sharing/share-offsite/?url=${enc(u)}` },
  { k: 'pinterest', n: 'Pinterest', slika: true, url: ({ u, t, slika }) => `https://www.pinterest.com/pin/create/button/?url=${enc(u)}&media=${enc(slika)}&description=${enc(t)}` },
  { k: 'telegram', n: 'Telegram', url: ({ u, t }) => `https://t.me/share/url?url=${enc(u)}&text=${enc(t)}` },
  { k: 'email', n: 'E-pošta', url: ({ u, t, naslov }) => `mailto:?subject=${enc(naslov)}&body=${enc(`${t}\n\n${u}`)}` },
];

/** Tekst koji se dijeli: uvijek završava imenom brenda. */
export const tekstZaDijeljenje = (naslov) => `${naslov} | ${MARKA}`;

/** Poveznica s oznakama izvora (utm) da u Google Analyticsu vidiš što se dijeli i odakle dolaze posjetitelji. */
export function urlSOznakama(baza, { mreza, tip, sidro }) {
  const u = new URL(baza);
  u.searchParams.set('utm_source', mreza);
  u.searchParams.set('utm_medium', mreza === 'email' ? 'email' : mreza === 'link' ? 'referral' : 'social');
  u.searchParams.set('utm_campaign', 'podijeli');
  u.searchParams.set('utm_content', tip);
  u.hash = sidro ? `#${sidro}` : '';
  return u.toString();
}
