# Oglasni banner

Banner se pokaže pri svakom prikazu stranice i sam nestane nakon 3 sekunde. Posjetitelj ga može i zatvoriti (×).
Postavke su u `src/data/oglas.json`.

| Polje | Što je |
|---|---|
| `aktivan` | `false` gasi banner na cijeloj stranici |
| `trajanjeSekundi` | koliko je banner vidljiv |
| `id`, `klijent` | oznaka kampanje i ime klijenta (idu u `dataLayer`) |
| `slikaRacunalo` | slika 728×90 (predati 1456×180), put npr. `/images/oglasi/klijent-racunalo.webp` |
| `slikaMobitel` | slika 320×100 (predati 640×200) |
| `opisSlike` | kratak opis slike (alt) |
| `poveznica` | adresa na koju vodi klik; dobiva `rel="sponsored"` |

Slike klijenta stavljaju se u `public/images/oglasi/`. Bez slika banner pokazuje logo i ime iz polja `klijent`.
Oznaka „Oglas” mora ostati.
