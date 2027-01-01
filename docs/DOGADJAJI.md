# Događaji za mjerenje angažmana (Cultivias)

Stranica šalje ove događaje u `dataLayer`. Događaji se u Google Tag Manageru (GTM) i Google Analyticsu (GA4) vide preko okidača (trigger) i oznake (tag) opisanih niže (postavljeno u GTM-u, radni prostor 6).
Slanje poštuje postojeći pristanak za kolačiće (Consent Mode), pa se bez privole ništa ne mjeri.

Svaki događaj ima i parametar `page_path` (adresa članka, npr. `/voce/berba-crnog-ribiza-kako-i-kada/`).

| Događaj (`event`) | Kad se šalje | Dodatni parametri |
|---|---|---|
| `article_read_50` | pročitano pola stranice (stari; od 5. 12. 2026. GTM oznaka je pauzirana, GA4 ga više ne prima) | |
| `article_read_75` | pročitano 75 % članka (i dalje ide u dataLayer; od 5. 12. 2026. nije u GTM okidaču, GA4 ga ne prima) | |
| `article_read_end` | stigao do kraja članka (i dalje ide u dataLayer; od 5. 12. 2026. nije u GTM okidaču, GA4 ga ne prima) | |
| `article_read_engaged_50` | pravo čitanje na pola: 50 % teksta + aktivno vrijeme ≥ četvrtina procijenjene duljine čitanja (min 15 s, max 2 min) | |
| `article_read_engaged` | pravo čitanje: 75 % teksta + aktivno vrijeme na stranici ≥ pola procijenjene duljine čitanja (min 30 s, max 4 min); kartica mora biti vidljiva i korisnik aktivan | |
| `share_menu_open` | netko je kliknuo „Podijeli” | `content_type`, `item_id`, `share_title` |
| `share` | netko je stvarno podijelio (ili kopirao, ispisao, spremio sliku) | `method`, `content_type`, `item_id`, `share_title` |
| `podijelite_s_nekim_klik` | klik na mrežu u kutiji ispod članka | `method` |
| `calculator_use` | prvi put kad netko promijeni nešto u kalkulatoru | `calculator_type`, `calculator_title` |
| `feedback_clanak` | klik na „Da” ili „Ne” („Je li vam članak bio koristan?”) | `feedback_value` (`da` / `ne`) |
| `anketa_odgovor` | odgovor na „Koji vam je dio najkorisniji?” | `poll_answer` (naslov odjeljka) |
| `toc_klik` | klik na naslov u sadržaju članka | `toc_heading` |
| `nastavi_citati_klik` | klik na karticu u „Nastavi čitati” | `link_url` |
| `sljedece_citati_klik` | klik na „Pročitajte sljedeće” | `link_url` |
| `link_interni_klik` | klik na poveznicu na drugi članak unutar teksta | `link_url`, `link_text` |
| `video_start` | posjetitelj je pokrenuo YouTube video u članku | `video_provider`, `video_title`, `video_url`, `video_percent` (0) |
| `video_progress` | odgledano 25, 50 i 75 % videa | isto, `video_percent` = 25 / 50 / 75 |
| `video_complete` | video odgledan do kraja | isto, `video_percent` = 100 |

Video događaji koriste standardne GA4 nazive, pa GA4 naslov i adresu videa prikazuje bez dodatnih dimenzija. Svaki se šalje
najviše jednom po otvaranju stranice. U GTM-u: okidač `CE - video`, oznaka `GA4 - video`.

Vrijednosti `content_type`: `clanak`, `infografika`, `kalkulator`, `ukratko`, `kalendar`, `tablica`, `odjeljak`.
Vrijednosti `method`: `facebook`, `whatsapp`, `viber`, `x`, `linkedin`, `pinterest`, `telegram`, `email`,
`kopiraj`, `spremi_sliku`, `ispis`, `nativno` (izbornik za dijeljenje na mobitelu).

`share` je standardni GA4 događaj, pa se u GA4 prikazuje i u izvješćima o događajima bez dodatnog posla.

## Što se ne dijeli
Crveni okvir „Oprez”, nuspojave, kalorije i zdravstveni dijelovi nemaju gumb za dijeljenje; zdravstveni članci
nemaju gumb za cijeli članak. Pravila su u `src/lib/dijeljenje.mjs`. U frontmatteru članka može se dodati
`dijeljenje: ne` (nigdje gumba) ili `dijeljenje: bez-clanka` (gumbi samo na elementima).

## Oznake u poveznicama koje se dijele
Svaka podijeljena poveznica nosi oznake `utm_source` (mreža), `utm_medium=social`, `utm_campaign=podijeli` i
`utm_content` (što je podijeljeno). Tako u GA4 u izvješću o prometu vidiš koliko posjeta dolazi od dijeljenja, s koje mreže i
kojeg elementa. Google ih ignorira pri indeksiranju jer je `canonical` uvijek čista adresa članka.

## Kako je postavljeno u GTM-u i GA4
Nazivi: varijable `DLV - <naziv parametra>`, okidač `CE - angazman (dijeljenje, kalkulator, anketa, klikovi)`, oznaka `GA4 - angazman (dijeljenje, kalkulator, anketa, klikovi)`. Oznaka `GA4 - article_read_50` je od 5. 12. 2026. pauzirana (GTM verzija 9).
Svaki događaj iz koda (`src/scripts/dl.ts`) postavlja nekorištene parametre na `undefined` (GTM tako briše staru vrijednost; `null` ne radi), da GTM ne prenese stare vrijednosti iz prethodnog događaja.

Koraci (ako treba ponoviti):
1. GTM → Variables → New → **Data Layer Variable**. Napravi po jednu za: `method`, `content_type`, `item_id`,
   `share_title`, `calculator_type`, `calculator_title`, `feedback_value`, `poll_answer`, `toc_heading`, `link_url`, `link_text`.
2. GTM → Triggers → New → **Custom Event**, „Use regex matching” uključeno, naziv događaja:
   `^(article_read_engaged|article_read_engaged_50|share_menu_open|share|podijelite_s_nekim_klik|calculator_use|feedback_clanak|anketa_odgovor|toc_klik|nastavi_citati_klik|sljedece_citati_klik|link_interni_klik)$`
3. GTM → Tags → New → **Google Analytics: GA4 Event**; „Event Name” = `{{Event}}`, a u „Event Parameters” dodaj gornje varijable.
4. Pregledaj u Preview modu, pa objavi (Submit).
5. GA4 → Admin → Custom definitions → napravi **event-scoped** dimenzije za `content_type`, `method`, `poll_answer`,
   `toc_heading` i `calculator_type` da ih možeš birati u izvješćima.

Pokazatelji koje možeš pratiti nakon 2–4 tjedna: udio sesija s `article_read_engaged` (pravo čitanje) u odnosu na `article_read_75` (samo scroll), broj `share` po članku i mreži,
koji `content_type` se najviše dijeli, `calculator_use` po kalkulatoru, odgovori ankete, klikovi na „Nastavi čitati”.
