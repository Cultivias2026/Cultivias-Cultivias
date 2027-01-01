// Video s YouTubea u članku (okvir .cv-video, src/lib/blokovi.mjs).
//
// Pri učitavanju stranice s YouTubea se ne dohvaća ništa: vidi se samo naša sličica.
// Player se dodaje tek na zahtjev i uvijek BEZ autoplaya. YouTube pregled broji samo kad
// posjetitelj sam pritisne gumb za reprodukciju u playeru, pa autoplay ili pokretanje
// iz koda ne bi ušli u broj pregleda.
//   - klik na sličicu: player se učita, a posjetitelj zatim pritisne ▶ u playeru
//   - uz marketinšku privolu player se učita unaprijed (miš iznad sličice, fokus tipkovnicom
//     ili zadržavanje kod videa), pa je dovoljan jedan klik

const videi = document.querySelectorAll<HTMLElement>('#article-body .cv-video[data-video]');

function privola(): boolean {
  try {
    return !!JSON.parse(localStorage.getItem('cookie_consent') || 'null')?.marketing;
  } catch {
    return false;
  }
}

const veza = (navigator as any).connection;
const stedi = !!veza && (veza.saveData || /2g/.test(veza.effectiveType || ''));

// Učitavanje unaprijed: tek kad je stranica do kraja učitana, uz privolu i ako posjetitelj ne štedi promet.
const smijeUnaprijed = () => !stedi && document.readyState === 'complete' && privola();

const uMiru = (fn: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 2000 }) : setTimeout(fn, 200);

function ucitaj(fig: HTMLElement, naKlik: boolean) {
  if (naKlik) fig.dataset.klik = '1';
  if (fig.dataset.stanje) return;
  fig.dataset.stanje = 'ucitavanje';

  const poster = fig.querySelector<HTMLElement>('.cv-video__poster');
  const nap = fig.querySelector<HTMLElement>('.cv-video__nap');
  // Tekst napomene se kasnije mijenja; visina ostaje ista da se stranica ne pomakne.
  if (nap) nap.style.minHeight = `${nap.offsetHeight}px`;

  const f = document.createElement('iframe');
  f.src = `https://www.youtube.com/embed/${fig.dataset.video}?rel=0`;
  f.title = fig.dataset.naslov || 'Video';
  f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.addEventListener(
    'load',
    () => {
      const kliknuto = fig.dataset.klik === '1';
      const uFokusu = !!poster && poster === document.activeElement;
      fig.dataset.stanje = 'spreman';
      if (nap) {
        nap.textContent = kliknuto
          ? 'Player je učitan. Pritisnite ▶ za početak videa.'
          : 'Video se prikazuje putem YouTubea.';
      }
      if (kliknuto || uFokusu) f.focus({ preventScroll: true });
      setTimeout(() => poster?.remove(), 300);
    },
    { once: true },
  );
  fig.querySelector('.cv-video__okvir')?.append(f);
}

videi.forEach((fig) => {
  const poster = fig.querySelector<HTMLAnchorElement>('.cv-video__poster');
  if (!poster) return;
  poster.addEventListener('click', (e) => {
    // Ctrl/Cmd/Shift + klik: poveznica se otvara na YouTubeu kao i inače
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    ucitaj(fig, true);
  });
  poster.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse' && smijeUnaprijed()) ucitaj(fig, false);
  });
  poster.addEventListener('focus', () => {
    if (smijeUnaprijed()) ucitaj(fig, false);
  });
});

// Zadržavanje kod videa: okvir je barem sekundu većim dijelom na zaslonu, a posjetitelj je
// već nešto napravio na stranici (skrolao, dodirnuo, tipkao).
if (videi.length && 'IntersectionObserver' in window) {
  let gesta = false;
  const zreli = new Set<HTMLElement>();
  const timeri = new Map<HTMLElement, number>();

  const probaj = () => {
    if (!gesta || !zreli.size || !smijeUnaprijed()) return;
    zreli.forEach((fig) => uMiru(() => ucitaj(fig, false)));
    zreli.clear();
  };

  const io = new IntersectionObserver(
    (unosi) => {
      for (const u of unosi) {
        const fig = (u.target as HTMLElement).closest<HTMLElement>('.cv-video');
        if (!fig) continue;
        window.clearTimeout(timeri.get(fig));
        zreli.delete(fig);
        if (fig.dataset.stanje) {
          io.unobserve(u.target);
        } else if (u.intersectionRatio >= 0.6) {
          timeri.set(fig, window.setTimeout(() => { zreli.add(fig); probaj(); }, 1000));
        }
      }
    },
    { threshold: 0.6 },
  );
  videi.forEach((fig) => io.observe(fig.querySelector('.cv-video__okvir') || fig));

  const oznaciGestu = () => { gesta = true; probaj(); };
  ['scroll', 'pointerdown', 'keydown', 'touchstart'].forEach((t) =>
    window.addEventListener(t, oznaciGestu, { once: true, passive: true }),
  );
  if (document.readyState !== 'complete') window.addEventListener('load', probaj, { once: true });
}
