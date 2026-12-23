# Oglas preko stranice

Veliki oglas (više od 2/3 zaslona) pokaže se pri svakom prikazu stranice i sam nestane nakon 3 sekunde.
Posjetitelj ga može zatvoriti i ranije (gumb „Zatvori”, dodir pokraj oglasa ili tipka Escape).
Postavke su u `src/data/oglas.json`.

| Polje | Što je |
|---|---|
| `aktivan` | `false` gasi banner na cijeloj stranici |
| `trajanjeSekundi` | koliko je banner vidljiv |
| `id`, `klijent` | oznaka kampanje i ime klijenta (idu u `dataLayer`) |
| `slikaRacunalo` | vodoravna slika 1920×1080, put npr. `/images/oglasi/klijent-racunalo.webp` |
| `slikaMobitel` | uspravna slika 1080×1920 |
| `opisSlike` | kratak opis slike (alt) |
| `poveznica` | adresa na koju vodi klik; dobiva `rel="sponsored"` |

Slike klijenta stavljaju se u `public/images/oglasi/`. Bez slika banner pokazuje logo i ime iz polja `klijent`.
Oznaka „Oglas” mora ostati.

## Rizik koji treba znati
Veliki oglas koji se otvara pri učitavanju i sam zatvara spada u oblike koje Better Ads Standards ne dopušta.
Zbog toga Google Ads može odbiti oglase koji vode na stranicu, a Google pretraga je na mobitelu može lošije rangirati.
