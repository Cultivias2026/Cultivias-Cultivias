// Dijeljenje članka i njegovih dijelova (gumbi .cv-dij, izbornik, mobilno dijeljenje, ispis).
// Gumbe stavlja build (src/lib/dijeljenje.mjs). Bez vanjskih skripti; klikovi se bilježe u dataLayer
// (događaji "share_menu_open" i "share", vidi docs/DOGADJAJI.md), a GTM ostaje nepromijenjen.
import { MREZE, MARKA, tekstZaDijeljenje, urlSOznakama } from '../lib/mreze.mjs';

type Podaci = { tip: string; naslov: string; sidro: string; slika: string; ispis: boolean };

const w = window as any;
const dl = (o: Record<string, unknown>) => {
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ page_path: location.pathname, ...o });
};

const canonical = () =>
  (document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null)?.href || location.origin + location.pathname;
const ogSlika = () =>
  (document.querySelector('meta[property="og:image"]') as HTMLMetaElement | null)?.content || '';
const naslovClanka = () => document.querySelector('h1')?.textContent?.trim() || document.title;

function podaci(b: HTMLElement): Podaci {
  const tip = b.dataset.dij || 'clanak';
  let naslov = b.dataset.dijNaslov || '';
  let sidro = b.dataset.dijSidro || '';
  if (tip === 'clanak') naslov = naslovClanka();
  if (tip === 'odjeljak') {
    const h = b.closest('h2');
    sidro = h?.id || '';
    naslov = naslov || h?.textContent?.trim() || '';
  }
  return { tip, naslov: naslov || naslovClanka(), sidro, slika: b.dataset.dijSlika || '', ispis: b.dataset.dijIspis === 'da' };
}

const apsolutno = (put: string) => (put ? new URL(put, canonical()).href : '');
const tekstZa = (d: Podaci) => tekstZaDijeljenje(d.tip === 'clanak' ? d.naslov : `${d.naslov} (${naslovClanka()})`);
const itemId = (d: Podaci) => location.pathname + (d.sidro ? `#${d.sidro}` : '');

function bilj(metoda: string, d: Podaci) {
  dl({ event: 'share', method: metoda, content_type: d.tip, item_id: itemId(d), share_title: d.naslov });
}

// ---------- izbornik ----------
let izbornik: HTMLDivElement | null = null;
let pozadina: HTMLDivElement | null = null;
let zadnjiGumb: HTMLElement | null = null;

function zatvori() {
  if (!izbornik) return;
  izbornik.hidden = true;
  if (pozadina) pozadina.hidden = true;
  document.body.classList.remove('cv-dij-otvoreno');
  zadnjiGumb?.setAttribute('aria-expanded', 'false');
  zadnjiGumb?.focus({ preventScroll: true });
  zadnjiGumb = null;
}

function osiguraj() {
  if (izbornik) return;
  pozadina = document.createElement('div');
  pozadina.className = 'cv-dij-pozadina';
  pozadina.hidden = true;
  pozadina.addEventListener('click', zatvori);
  izbornik = document.createElement('div');
  izbornik.className = 'cv-dij-izbornik';
  izbornik.setAttribute('role', 'dialog');
  izbornik.setAttribute('aria-label', 'Podijeli');
  izbornik.hidden = true;
  document.body.append(pozadina, izbornik);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && izbornik && !izbornik.hidden) zatvori();
  });
}

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', tekst = '') => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (tekst) e.textContent = tekst;
  return e;
};

async function kopiraj(tekst: string) {
  try {
    await navigator.clipboard.writeText(tekst);
    return true;
  } catch {
    const t = document.createElement('textarea');
    t.value = tekst;
    t.style.position = 'fixed';
    t.style.opacity = '0';
    document.body.append(t);
    t.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    t.remove();
    return ok;
  }
}

function otvori(b: HTMLElement) {
  osiguraj();
  const d = podaci(b);
  const m = izbornik!;
  m.replaceChildren();
  zadnjiGumb = b;
  b.setAttribute('aria-expanded', 'true');

  const glava = el('div', 'cv-dij-izbornik__glava');
  glava.append(el('strong', '', 'Podijeli'));
  const x = el('button', 'cv-dij-izbornik__zatvori', '×');
  x.type = 'button';
  x.setAttribute('aria-label', 'Zatvori');
  x.addEventListener('click', zatvori);
  glava.append(x);
  m.append(glava, el('p', 'cv-dij-izbornik__naslov', d.naslov));

  const lista = el('ul', 'cv-dij-izbornik__lista');
  const tekst = tekstZa(d);
  const baza = canonical();
  const slika = d.slika ? apsolutno(d.slika) : d.tip === 'clanak' ? ogSlika() : '';

  for (const mreza of MREZE) {
    if (mreza.slika && !slika) continue;
    const url = urlSOznakama(baza, { mreza: mreza.k, tip: d.tip, sidro: d.sidro });
    const li = el('li');
    const a = el('a', `cv-dij-izbornik__stavka cv-mreza cv-mreza--${mreza.k}`, mreza.n);
    a.href = mreza.url({ u: url, t: tekst, naslov: d.naslov, slika });
    if (/^https?:/.test(a.href)) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    a.addEventListener('click', () => {
      bilj(mreza.k, d);
      zatvori();
    });
    li.append(a);
    lista.append(li);
  }

  // Kopiraj poveznicu (tekst završava imenom brenda)
  {
    const li = el('li');
    const k = el('button', 'cv-dij-izbornik__stavka cv-mreza cv-mreza--kopiraj', 'Kopiraj poveznicu');
    k.type = 'button';
    k.addEventListener('click', async () => {
      const url = urlSOznakama(baza, { mreza: 'link', tip: d.tip, sidro: d.sidro });
      const ok = await kopiraj(`${tekst}\n${url}`);
      k.textContent = ok ? 'Kopirano ✓' : 'Kopiranje nije uspjelo';
      bilj('kopiraj', d);
      setTimeout(zatvori, 900);
    });
    li.append(k);
    lista.append(li);
  }

  if (d.slika) {
    const li = el('li');
    const a = el('a', 'cv-dij-izbornik__stavka cv-mreza cv-mreza--slika', 'Spremi sliku');
    a.href = d.slika;
    a.download = `cultivias-${d.slika.split('/').pop()}`;
    a.addEventListener('click', () => {
      bilj('spremi_sliku', d);
      zatvori();
    });
    li.append(a);
    lista.append(li);
  }

  if (d.ispis && d.sidro) {
    const li = el('li');
    const k = el('button', 'cv-dij-izbornik__stavka cv-mreza cv-mreza--ispis', 'Ispiši ili spremi kao PDF');
    k.type = 'button';
    k.addEventListener('click', () => {
      bilj('ispis', d);
      zatvori();
      setTimeout(() => ispisi(d), 50);
    });
    li.append(k);
    lista.append(li);
  }

  if (typeof navigator.share === 'function') {
    const li = el('li');
    const k = el('button', 'cv-dij-izbornik__stavka cv-mreza cv-mreza--vise', 'Više opcija …');
    k.type = 'button';
    k.addEventListener('click', () => {
      zatvori();
      nativno(d, false);
    });
    li.append(k);
    lista.append(li);
  }

  m.append(lista, el('p', 'cv-dij-izbornik__marka', MARKA));
  m.hidden = false;
  if (pozadina) pozadina.hidden = false;
  document.body.classList.add('cv-dij-otvoreno');

  // položaj: na računalu uz gumb, na mobitelu CSS ga postavlja na dno ekrana
  if (window.matchMedia('(min-width: 641px)').matches) {
    const r = b.getBoundingClientRect();
    const sirina = m.offsetWidth || 280;
    const lijevo = Math.min(Math.max(8, r.right - sirina), window.innerWidth - sirina - 8);
    let vrh = r.bottom + 6;
    if (vrh + m.offsetHeight > window.innerHeight - 8) vrh = Math.max(8, r.top - m.offsetHeight - 6);
    m.style.left = `${lijevo}px`;
    m.style.top = `${vrh}px`;
  } else {
    m.style.left = '';
    m.style.top = '';
  }
  (m.querySelector('a, button.cv-dij-izbornik__stavka') as HTMLElement | null)?.focus({ preventScroll: true });
}

// ---------- izvorno dijeljenje na mobitelu ----------
async function nativno(d: Podaci, saSlikom = true) {
  const url = urlSOznakama(canonical(), { mreza: 'nativno', tip: d.tip, sidro: d.sidro });
  const tekst = tekstZa(d);
  try {
    if (saSlikom && d.slika && (navigator as any).canShare) {
      const odg = await fetch(d.slika);
      const blob = await odg.blob();
      const datoteka = new File([blob], `cultivias-${d.slika.split('/').pop()}`, { type: blob.type || 'image/jpeg' });
      if ((navigator as any).canShare({ files: [datoteka] })) {
        await navigator.share({ files: [datoteka], title: d.naslov, text: `${tekst}\n${url}` });
        bilj('nativno', d);
        return true;
      }
    }
    await navigator.share({ title: d.naslov, text: tekst, url });
    bilj('nativno', d);
    return true;
  } catch (e: any) {
    if (e?.name === 'AbortError') return true; // korisnik je odustao
    return false;
  }
}

// ---------- ispis / spremanje kao PDF ----------
function ispisi(d: Podaci) {
  const cilj = document.getElementById(d.sidro);
  if (!cilj) return;
  const kopija = cilj.cloneNode(true) as HTMLElement;
  kopija.querySelectorAll('.cv-dij, [data-pagefind-ignore]').forEach((n) => n.remove());
  kopija.removeAttribute('id');
  const okvir = el('div', 'cv-ispis');
  okvir.id = 'cv-ispis-sadrzaj';
  okvir.append(el('p', 'cv-ispis__glava', `${MARKA} – ${naslovClanka()}`), kopija);
  okvir.append(el('p', 'cv-ispis__podnozje', `${MARKA} · ${canonical()}`));
  document.body.append(okvir);
  document.documentElement.classList.add('cv-ispisuje');
  const gotovo = () => {
    okvir.remove();
    document.documentElement.classList.remove('cv-ispisuje');
    window.removeEventListener('afterprint', gotovo);
  };
  window.addEventListener('afterprint', gotovo);
  window.print();
}

// ---------- klikovi ----------
document.addEventListener('click', (e) => {
  const meta = e.target as HTMLElement | null;
  const b = meta?.closest?.('.cv-dij') as HTMLElement | null;
  if (b) {
    e.preventDefault();
    const d = podaci(b);
    dl({ event: 'share_menu_open', content_type: d.tip, item_id: itemId(d), share_title: d.naslov });
    const mobitel = window.matchMedia('(pointer: coarse)').matches && typeof navigator.share === 'function';
    if (mobitel) {
      nativno(d).then((ok) => {
        if (!ok) otvori(b);
      });
    } else {
      otvori(b);
    }
    return;
  }
  // Statične mreže ispod članka ("Podijelite s nekim"): samo bilježimo klik
  const a = meta?.closest?.('[data-dij-mreza]') as HTMLElement | null;
  if (a) {
    const d: Podaci = { tip: 'clanak', naslov: naslovClanka(), sidro: '', slika: '', ispis: false };
    const metoda = a.dataset.dijMreza || 'nepoznato';
    if (metoda === 'kopiraj') {
      e.preventDefault();
      const url = urlSOznakama(canonical(), { mreza: 'link', tip: 'clanak', sidro: '' });
      kopiraj(`${tekstZaDijeljenje(d.naslov)}\n${url}`).then((ok) => {
        a.textContent = ok ? 'Kopirano ✓' : 'Kopiranje nije uspjelo';
      });
    } else if (metoda === 'nativno' && typeof navigator.share === 'function') {
      e.preventDefault();
      nativno(d);
      return;
    }
    bilj(metoda, d);
    dl({ event: 'podijelite_s_nekim_klik', method: metoda });
  }
});

// Gumb "Više opcija" ispod članka vidi se samo ako preglednik zna izvorno dijeljenje
document.querySelectorAll<HTMLElement>('[data-dij-mreza="nativno"]').forEach((n) => {
  if (typeof navigator.share !== 'function') n.hidden = true;
});
