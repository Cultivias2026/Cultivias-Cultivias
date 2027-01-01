// Video s YouTubea u članku (okvir .cv-video, src/lib/blokovi.mjs).
//
// Pri učitavanju stranice s YouTubea se ne dohvaća ništa: vidi se samo naša sličica.
// Player se dodaje tek na zahtjev i uvijek BEZ autoplaya. YouTube pregled broji samo kad
// posjetitelj sam pritisne gumb za reprodukciju u playeru, pa autoplay ili pokretanje
// iz koda ne bi ušli u broj pregleda.
//   - klik na sličicu: player se učita, a posjetitelj zatim pritisne ▶ u playeru
//   - uz marketinšku privolu player se učita unaprijed (miš iznad sličice, fokus tipkovnicom
//     ili zadržavanje kod videa), pa je dovoljan jedan klik

import { dlPush } from './dl';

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

// YouTube IFrame API: dohvaća se tek zajedno s playerom (ne pri učitavanju stranice).
// Služi samo za mjerenje gledanja; reprodukciju uvijek pokreće posjetitelj u playeru.
let api: Promise<any> | null = null;
function ucitajApi(): Promise<any> {
  api ??= new Promise((ok, greska) => {
    const w = window as any;
    if (w.YT?.Player) return ok(w.YT);
    const prije = w.onYouTubeIframeAPIReady;
    w.onYouTubeIframeAPIReady = () => { prije?.(); ok(w.YT); };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => greska(new Error('YouTube API'));
    document.head.append(s);
    setTimeout(() => greska(new Error('YouTube API: istek vremena')), 4000);
  });
  return api;
}

// Događaji gledanja (docs/DOGADJAJI.md): video_start, video_progress (25, 50, 75), video_complete.
// Svaki se šalje najviše jednom po otvaranju stranice.
function mjeri(fig: HTMLElement) {
  const poslano = new Set<string>();
  let sat = 0;
  const posalji = (event: string, postotak: number) => {
    const k = `${event}${postotak}`;
    if (poslano.has(k)) return;
    poslano.add(k);
    dlPush({
      event,
      video_provider: 'youtube',
      video_title: fig.dataset.naslov || '',
      video_url: `https://www.youtube.com/watch?v=${fig.dataset.video}`,
      video_percent: postotak,
    });
  };
  return (e: any) => {
    window.clearInterval(sat);
    if (e.data === 1) {
      posalji('video_start', 0);
      sat = window.setInterval(() => {
        const ukupno = e.target.getDuration();
        const p = ukupno ? (e.target.getCurrentTime() / ukupno) * 100 : 0;
        for (const prag of [25, 50, 75]) if (p >= prag) posalji('video_progress', prag);
      }, 1000);
    } else if (e.data === 0) {
      posalji('video_complete', 100);
    }
  };
}

function ucitaj(fig: HTMLElement, naKlik: boolean) {
  if (naKlik) fig.dataset.klik = '1';
  if (fig.dataset.stanje) return;
  fig.dataset.stanje = 'ucitavanje';

  const poster = fig.querySelector<HTMLElement>('.cv-video__poster');
  const nap = fig.querySelector<HTMLElement>('.cv-video__nap');
  const okvir = fig.querySelector<HTMLElement>('.cv-video__okvir');
  // Tekst napomene se kasnije mijenja; visina ostaje ista da se stranica ne pomakne.
  if (nap) nap.style.minHeight = `${nap.offsetHeight}px`;

  const spremno = () => {
    if (fig.dataset.stanje === 'spreman') return;
    const kliknuto = fig.dataset.klik === '1';
    const uFokusu = !!poster && poster === document.activeElement;
    fig.dataset.stanje = 'spreman';
    if (nap) {
      nap.textContent = kliknuto
        ? 'Player je učitan. Pritisnite ▶ za početak videa.'
        : 'Video se prikazuje putem YouTubea.';
    }
    if (kliknuto || uFokusu) okvir?.querySelector('iframe')?.focus({ preventScroll: true });
    setTimeout(() => poster?.remove(), 300);
  };

  ucitajApi()
    .then((YT) => {
      const mjesto = document.createElement('div');
      okvir?.append(mjesto);
      new YT.Player(mjesto, {
        videoId: fig.dataset.video,
        width: '100%',
        height: '100%',
        playerVars: { rel: 0, origin: location.origin },
        events: { onReady: spremno, onStateChange: mjeri(fig) },
      });
      okvir?.querySelector('iframe')?.addEventListener('load', () => setTimeout(spremno, 1500), { once: true });
    })
    .catch(() => {
      // API nije dostupan (npr. blokiran): običan player, bez mjerenja
      const f = document.createElement('iframe');
      f.src = `https://www.youtube.com/embed/${fig.dataset.video}?rel=0`;
      f.title = fig.dataset.naslov || 'Video';
      f.allow = 'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.addEventListener('load', spremno, { once: true });
      okvir?.append(f);
    });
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
