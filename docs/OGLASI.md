# Oglas preko stranice

Veliki oglas (oko tri četvrtine zaslona) posjetitelj vidi **samo jednom, pri prvom dolasku na web**, i sam nestane nakon 3 sekunde.
Posjetitelj ga može zatvoriti i ranije (mali ×, dodir pokraj oglasa ili tipka Escape).
Postavke su u `src/data/oglas.json`.

Da je oglas već viđen pamti se u pregledniku (`localStorage`, ključ `cv_oglas_vidjen`). Zato ga isti
posjetitelj ne vidi ponovno ni kad se promijeni klijent. Ponovno će ga vidjeti samo ako obriše podatke
preglednika, dođe s drugog uređaja ili preglednika, ili otvori privatni prozor.

**Pregled:** dodaj `?oglas=pregled` na kraj adrese i oglas se pokaže uvijek, bez brojanja prikaza.

| Polje | Što je |
|---|---|
| `aktivan` | `false` gasi banner na cijeloj stranici |
| `trajanjeSekundi` | koliko je banner vidljiv |
| `id`, `klijent` | oznaka kampanje i ime klijenta (idu u `dataLayer`) |
| `slikaRacunalo` | vodoravna slika 1920×1080, put npr. `/images/oglasi/klijent-racunalo.webp` |
| `slikaMobitel` | uspravna slika 1080×1920 |
| `opisSlike` | kratak opis slike (alt) |
| `poruka` | tekst ispod oglasa, uz odbrojavanje |
| `poveznica` | adresa na koju vodi klik; dobiva `rel="sponsored"` |

Slike klijenta stavljaju se u `public/images/oglasi/`. Bez slika banner pokazuje logo i ime iz polja `klijent`.
Oznaka „Oglas” mora ostati.

## Rizik koji treba znati
Veliki oglas koji se otvara pri učitavanju i sam zatvara spada u oblike koje Better Ads Standards ne dopušta.
Zbog toga Google Ads može odbiti oglase koji vode na stranicu, a Google pretraga je na mobitelu može lošije rangirati.
