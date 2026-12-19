// Sadržaj infografika. Ključ = ime slike bez "infografika-" i nastavka.
// U članku ostaje obična slika (![opis](/images/articles/infografika-KLJUC.webp)); pri buildu se
// umjesto nje ispiše infografika od pravog teksta (src/lib/infografike.mjs).
// Sliku za dijeljenje nakon izmjene podataka obnovi: python3 scripts/infografike-slike.py KLJUC
//
// t = naslov, s = podnaslov, izvori, napomena, boja: 'mrkva' (narančasta; inače zelena)
// b = blokovi redom:
//   ['brojke', [[oznaka, velika vrijednost, tekst, 'ne'?], …]]
//   ['koraci', [[naziv, vrijednost, tekst], …]]           (samo kad je redoslijed bitan)
//   ['popisi', [[naslov, 'da' | 'ne', [stavke]], …]]
//   ['kartice', [{ n, latin?, vrijednost?, tekst?, stavke?, oznaka?, ton? }, …]]
//   ['stupci', 'jedinica', [[naziv, porcija, kcal porcije, broj za stupac, natpis], …]]
//   ['poruka', 'istaknuto', 'ostatak', 'ne'?]
//   ['usporedba', [stupac, opis], [stupac, opis], [[svojstvo, a, b], …]]
//   ['tok', [[naziv, tekst], …]]  ['cipovi', naslov, [..]]  ['crtez', ime, podaci?]

const K = 'Primjeri porcija, ne iste mase';

export const INFOGRAFIKE = {
  'aronija-kalorije': {
    t: 'Aronija: kalorije prema obliku', s: K,
    napomena: 'Sok, sušene bobice i prah: primjeri proizvoda Aronia ORIGINAL.',
    b: [
      ['stupci', 'kcal na 100 g', [
        ['Svježe bobice', '50 g', '25 kcal', 50, '50'],
        ['Kućno smrznute bobice', '50 g, bez dodataka', 'oko 25 kcal', 50, '≈ 50'],
        ['Matični sok, razrijeđen', 'čaša 2 dl: 50 ml soka i voda', '23 kcal', 46, '46 na 100 ml soka'],
        ['Sušene bobice', '20 g', 'oko 54 kcal', 271, '271'],
        ['Prah iz komine', '10 g', 'oko 27 kcal', 269, '269'],
      ]],
      ['poruka', '20 g sušenih bobica ima više kalorija od 50 g svježih.', 'Ako 50 ml soka dopunite vodom do 200 ml, čaša ima 23 kcal.'],
    ],
  },
  'aronija-pekmez': {
    t: 'Pekmez od aronije s jabukom', s: 'Mala kućna tura za hladnjak ili zamrzivač', izvori: 'NCHFP, FSIS',
    b: [
      ['popisi', [
        ['Sastojci', 'da', ['**250 g** očišćene aronije', '**250 g** jabuke, oguljene i bez sjemene kućice', '**200 g** bijelog šećera', '**50 ml** vode', '**15 ml** limunova soka']],
        ['Test hladnog tanjurića', 'da', ['žličicu namaza stavite na hladan tanjurić', 'pustite da se uzorak ohladi', 'razlijeva se poput soka: kuhajte još kratko', 'polako se pomiče i može se razmazati: gotovo je']],
      ]],
      ['brojke', [
        ['Hlađenje', 'do 2 sata', 'od kuhanja u hladnjak, u malim plitkim posudama'],
        ['Hladnjak', '3–4 dana', 'na najviše 4 °C, uzimajte čistom žlicom'],
        ['Zamrzivač', 'po 100 g', 'višak u malim pakiranjima, s datumom'],
      ]],
      ['popisi', [
        ['Posluživanje', 'da', ['ogledno 20 g na krišku kruha ili u 150 g jogurta', 'uz palačinke ili kao nadjev za kolač', 'prejak okus ublažite kašom od jabuke ili jogurtom']],
        ['Ne', 'ne', ['ovo nije zimnica: vruće punjenje i okretanje staklenki nisu konzerviranje', 'med ne zamjenjuje šećer u omjeru 1 : 1', 'predugo kuhanje ne uklanja trpkost, a namaz može zagorjeti']],
      ]],
    ],
  },
  'aronija-smrznuta': {
    t: 'Kako zamrznuti aroniju', s: 'Bez šećera, u jednom sloju, u praktičnim paketima', izvori: 'NCHFP, FSIS, FSAI',
    b: [
      ['koraci', [
        ['Operite', '', 'pod hladnom tekućom vodom, bez namakanja'],
        ['Osušite', '', 'na čistoj krpi ili papirnatim ručnicima'],
        ['Jedan sloj', '', 'na pladnju, da se bobice ne slijepe'],
        ['Zamrznite', '', 'dok bobice ne budu potpuno čvrste'],
        ['Zapakirajte', '', 'istisnite zrak, napišite datum i masu'],
      ]],
      ['brojke', [
        ['Temperatura', '−18 °C', 'ili niže, u dobro zatvorenoj ambalaži'],
        ['Kvaliteta', '8–12 mj.', 'okus i tekstura, a ne rok sigurnosti'],
        ['Paketi', '10 × 100 g', 'od 1 kg bobica, za lakše odmrzavanje'],
      ]],
      ['popisi', [
        ['Odmrzavanje', 'da', ['u pokrivenoj posudi u hladnjaku', 'izvadite samo koliko trebate', 'odmrznute bobice mekše su i puštaju sok']],
        ['Ne', 'ne', ['ne pakirajte mokre bobice', 'ne odmrzavajte ih na kuhinjskom pultu', 'kupljene smrznute bobice obradite kako piše na deklaraciji, jer virusi prežive zamrzavanje', 'ne zamrzavajte ponovno voće koje je stajalo na toplom']],
      ]],
    ],
  },
  'aronija-sok': {
    t: 'Sok od aronije kod kuće', s: 'Količine, ogledna porcija i čuvanje domaćeg soka', izvori: 'FDA, NHS, Oregon State University',
    b: [
      ['brojke', [
        ['Sokovnik', '500 g', 'očišćenih bobica za prvu turu, bez vode, šećera i kuhanja'],
        ['Čaša od 2 dl', '50 + 150 ml', 'soka i vode; za kušanje je dovoljno 30–50 ml soka'],
        ['Bez sokovnika', '300 g + 750 ml', 'aronije i vode za kuhani napitak, koji nije isto što i čisti sok'],
      ]],
      ['popisi', [
        ['Čuvanje', 'da', ['pokriven u hladnjaku, za isti dan', 'višak zamrznite u porcijama po 50 ml, s datumom', 'odmrzavajte u hladnjaku', 'svi voćni sokovi zajedno: najviše 150 ml dnevno, uz obrok']],
        ['Ne', 'ne', ['neprokuhani sok ne dajte djeci, trudnicama, starijima ni osobama slabijeg imuniteta', 'ne gurajte bobice prstima u uključen sokovnik', 'sok nije zimnica za smočnicu', 'ne kušajte sok s plijesni, čudnim mirisom ili pjenom']],
      ]],
    ],
  },
  'bazga-sigurna-upotreba': {
    t: 'Bazga: što je sigurno, a što nije', s: 'Bobice, cvjetovi i ostali dijelovi biljke',
    napomena: 'Trudnice, dojilje i osobe koje uzimaju lijekove neka se prije upotrebe pripravaka od bazge posavjetuju s liječnikom.',
    b: [
      ['popisi', [
        ['Možete', 'da', ['brati samo potpuno zrele, tamnoljubičaste do crne bobice', 'bobice prije jela kuhati, za sok, sirup, džem ili čaj', 'cvjetove brati u punom cvatu, po suhom i sunčanom danu', 'bobice odvajati od peteljki prije kuhanja, najlakše vilicom']],
        ['Nemojte', 'ne', ['jesti sirove ni nezrele, zelene bobice', 'koristiti listove, koru, grane ni peteljke', 'brati abdovinu ili crvenu bazgu umjesto crne', 'davati pripravke od cvijeta djeci mlađoj od 12 godina']],
      ]],
    ],
  },
  'bazgine-bobice-kalorije': {
    t: 'Bazgine bobice: kalorije', s: 'Sirovina za kuhanje i gotov sok',
    napomena: 'Sok: primjer proizvoda Rabenhorst.',
    b: [
      ['stupci', 'kcal na 100 g', [
        ['Svježe bobice', '50 g sirovine prije kuhanja', 'oko 37 kcal', 73, '73'],
        ['Smrznute bobice', '50 g, bez dodataka', 'oko 37 kcal', 73, '≈ 73'],
        ['Toplinski obrađen sok', 'čaša od 2 dl', '60 kcal', 30, '30 na 100 ml'],
      ]],
      ['poruka', 'Šećer se računa posebno.', '20 g šećera dodaje oko 80 kcal.'],
      ['poruka', 'Nemojte:', 'Ne jedite sirove ni nezrele bobice. Zamrzavanje i sušenje ne zamjenjuju kuhanje.', 'ne'],
    ],
  },
  'bosiljak-uzgoj': {
    t: 'Bosiljak: uzgoj i zalijevanje', s: 'Toplina, dovoljno velika posuda i zalijevanje ujutro', izvori: 'RHS, Sveučilište Maryland, UF/IFAS',
    b: [
      ['brojke', [
        ['Toplina', 'iznad 10 °C', 'noću; ispod toga lišće tamni i vene'],
        ['Posuda', '20 cm', 'najmanje široka i duboka, biljke 10 cm razmaka'],
        ['Zalijevanje', 'ujutro', 'uz zemlju, bez kvašenja listova'],
      ]],
      ['popisi', [
        ['Njega', 'da', ['štipati vršne izdanke da biljka bude gusta', 'cvjetne stabljike ukloniti čim se pojave', 'zemlju držati ravnomjerno vlažnom', 'supermarketski bosiljak razdvojiti i presaditi']],
        ['Ne', 'ne', ['ne držati ga na hladnom i propuhu', 'ne ostavljati mokar korijen preko noći', 'ne gnojiti gnojivom za rajčice, potiče cvatnju', 'oboljele biljke ne ostavljati u zemlji']],
      ]],
    ],
  },
  'caj-od-koprive-susenje': {
    t: 'Sušenje koprive za čaj', s: 'Tanak sloj, niska temperatura, krhko lišće', izvori: 'Oregon State University, PFAF (Plants For A Future)',
    b: [
      ['koraci', [
        ['Berite', '', 'u rukavicama, mlado lišće, prije cvatnje'],
        ['Operite', '', 'isperite lišće i ocijedite ga'],
        ['Rasporedite', '', 'u jednom sloju na rešetku'],
        ['Sušite', '35–46 °C', 'dok lišće ne postane krhko'],
        ['Spremite', '', 'zdrobljeno u hermetički zatvorenu staklenku'],
      ]],
      ['brojke', [
        ['Staklenka', 'do 6 mj.', 'u hermetički zatvorenoj posudi'],
        ['Zamrzivač', 'do 1 god.', 'suho lišće u zatvorenoj posudi'],
      ]],
      ['popisi', [
        ['Radite', 'da', ['berite listove široke do oko 7,6 cm', 'režite škarama malo iznad čvora', 'uzmite samo koliko trebate']],
        ['Nemojte', 'ne', ['ne čupajte biljku iz korijena', 'ne berite u plastičnu vrećicu', 'ne dirajte svježu koprivu golim rukama']],
      ]],
    ],
  },
  'gnojivo-od-koprive': {
    t: 'Gnojivo od koprive: od posude do zalijevanja', s: 'Kopriva i voda, oko 2 tjedna čekanja, pa uvijek razrijedite 1 : 10', izvori: 'Kraljevsko hortikulturno društvo (RHS), Moulton College, Grow Veg, NAS',
    b: [['crtez', 'gnojivo-recept']],
  },
  'crni-ribiz-kalorije': {
    t: 'Crni ribiz: kalorije prema obliku', s: K,
    napomena: 'Sok: Oleofarm. Džem: Bonne Maman.',
    b: [
      ['stupci', 'kcal na 100 g', [
        ['Svježe bobice', '50 g', 'oko 32 kcal', 63, '63'],
        ['Kućno smrznute bobice', '100 g, bez dodataka', 'oko 63 kcal', 63, '≈ 63'],
        ['100 % sok', 'čaša od 2 dl', '74 kcal', 37, '37 na 100 ml'],
        ['Džem', '20 g namaza', 'oko 47 kcal', 236, '236'],
      ]],
      ['poruka', 'Sok razrijeđen vodom', '50 ml soka dopunjenog vodom do 2 dl ima oko 19 kcal.'],
    ],
  },
  'crni-ribiz-reznice': {
    t: 'Reznice crnog ribiza', s: 'Jesenski postupak, nakon otpadanja lišća', izvori: 'RHS, Gardeners’ World',
    b: [
      ['brojke', [
        ['Duljina', 'oko 20 cm', 'jednogodišnji odrvenjeli izboj, debljine približno kao olovka'],
        ['Pod zemljom', '2/3 duljine', 'nekoliko gornjih pupova ostaje iznad tla'],
        ['Razmak', '10–15 cm', 'između reznica na privremenoj gredici; 40 cm između jaraka'],
      ]],
      ['popisi', [
        ['Radite', 'da', ['ravni donji rez ispod pupa', 'kosi gornji rez iznad pupa', 'sadite ravnim krajem prema dolje', 'ostavite ih do sljedeće jeseni']],
        ['Nemojte', 'ne', ['uzimati reznice sa sumnjivog grma', 'zamijeniti smjer reznice', 'presaditi čim se pojave listovi', 'ostaviti reznicu samo površinski utaknutu']],
      ]],
    ],
  },
  'crni-ribiz-sadnja-rezidba': {
    t: 'Crni ribiz: sadnja i rezidba', s: 'Grm koji rađa na mladim granama',
    b: [
      ['brojke', [
        ['Sadnja', '5 cm dublje', 'nego što je sadnica rasla u lončiću, da iz tla izbiju novi izdanci'],
        ['Razmak', '1,2–1,5 m', 'između grmova, da zrak struji i da se lako bere'],
        ['Rezidba zimi', 'do ¼ grana', 'najstarije grane odrežite pri tlu, a mlade ostavite'],
      ]],
      ['popisi', [
        ['Berba', 'da', ['sredinom ljeta, kad su bobice tamne i sjajne', 'po suhom vremenu, cijele grozdove', 'u plitke posude, da se ne zgnječe']],
        ['Nemojte', 'ne', ['uklanjati sve mlade izdanke, jer na njima rađa', 'saditi u tlo u kojem stoji voda', 'brati mokre bobice nakon kiše']],
      ]],
    ],
  },
  'crni-ribiz-sorte': {
    t: 'Sorte crnog ribiza', s: 'Četiri sorte za okućnicu', izvori: 'RHS, Ashridge Trees',
    b: [
      ['kartice', [
        { n: 'Ben Sarek', vrijednost: 'sredina sezone', tekst: 'kompaktan grm; svježi plodovi i prerada' },
        { n: 'Ben Connan', vrijednost: 'rana', tekst: 'kompaktan grm; plodovi za kuhanje' },
        { n: 'Big Ben', vrijednost: 'rana', tekst: 'krupne, slatke bobice za jelo i preradu' },
        { n: 'Ben Hope', vrijednost: 'kasna', tekst: 'dobar okus; za jelo i preradu' },
      ]],
      ['popisi', [
        ['Provjerite', 'da', ['puni naziv sorte na etiketi', 'prostor za odrasli grm i berbu', 'vlažno, ali propusno tlo', 'zdravstveni status sadnice']],
        ['Nemojte', 'ne', ['kupiti samo prema natpisu „crni ribiz”', 'ugurati grm među veće biljke', 'saditi na mjesto gdje voda stoji', 'misliti da samooplodnost jamči urod']],
      ]],
    ],
  },
  'crni-ribiz-zastita': {
    t: 'Crni ribiz: prepoznajte problem na vrijeme', s: 'Što vidite na grmu i što učiniti',
    b: [
      ['kartice', [
        { oznaka: 'Zimi', n: 'Okrugli, nabubreni pupovi', tekst: 'Ribizova grinja pupova. Pupove otkinite i uništite, a jako zaražen grm izvadite nakon berbe.' },
        { oznaka: 'Proljeće', n: 'Mjehuri na listovima', tekst: 'Lisne uši. Urod obično ne trpi, a prskanje najčešće nije potrebno.' },
        { oznaka: 'Ljeto', n: 'Bijela prevlaka ili smeđe pjege', tekst: 'Pepelnica ili antraknoza. Prozračite grm rezidbom i uklonite opalo lišće.' },
      ]],
      ['popisi', [
        ['Prevencija', 'da', ['certificirane, provjereno zdrave sadnice', 'zimska rezidba najstarijih grana', 'malč odmaknut od samih grana']],
        ['Nemojte', 'ne', ['uzimati reznice s grma s nabubrenim pupovima', 'prskati sredstvima koja nisu registrirana za ribiz', 'brati prije isteka karence']],
      ]],
    ],
  },
  'crni-ribiz-zeljezo': {
    t: 'Crni ribiz i željezo iz biljne hrane', s: 'Vitamin C iz bobica pomaže da tijelo upije više željeza',
    b: [
      ['brojke', [
        ['', '181 mg', 'vitamina C u 100 g crnog ribiza, 226 % dnevnog unosa'],
        ['', '1,54 mg', 'željeza u 100 g, 11 % dnevnog unosa'],
        ['', '15 %', 'prag da bi namirnica bila izvor željeza; crni ribiz ga ne doseže'],
      ]],
      ['popisi', [
        ['Pomaže', 'da', ['crni ribiz uz mahunarke, žitarice ili zeleno povrće', 'svježe bobice, jer toplina razgrađuje vitamin C', 'i drugo voće i povrće s vitaminom C uz obrok']],
        ['Nemojte', 'ne', ['piti čaj ili kavu uz obrok bogat željezom', 'sami liječiti slabokrvnost voćem ili dodacima', 'uzimati željezo u trudnoći bez savjeta liječnika']],
      ]],
    ],
  },
  'determinantne-indeterminantne-rajcice': {
    t: 'Determinantne ili indeterminantne rajčice?', s: 'Po čemu se razlikuju niske i visoke sorte',
    b: [
      ['usporedba', ['Determinantne', 'niske, grmolike'], ['Indeterminantne', 'visoke, rastu cijelu sezonu'], [
        ['Visina', '60 cm do 1,5 m, zatim prestaju rasti', 'do 3 m i više'],
        ['Berba', 'prvi plodovi za 50 do 70 dana od sadnje, većina sazrije u kratkom razdoblju', 'plodovi dozrijevaju postupno, od ljeta do prvog mraza'],
        ['Potpora', 'često bez potpore ili uz kavez', 'čvrst kolac ili rešetka, redovito vezanje'],
        ['Zakidanje', 'ne treba, uklonite tek poneki donji list', 'redovito, biljka se vodi na 1 do 2 stabljike'],
        ['Najbolje za', 'balkon, mali vrt, umake i zimnicu', 'dugu berbu i svježu potrošnju'],
      ]],
      ['poruka', 'Determinantnim sortama ne zakidajte bočne izdanke.', 'Na njima se razvija velik dio uroda, pa bi biljka dala manje plodova.', 'ne'],
    ],
  },
  'eukaliptus-tegla': {
    t: 'Eukaliptus u tegli', s: 'Osnovna pravila njege kroz godinu', izvori: 'Hardy Eucalyptus, RHS, ASPCA',
    b: [
      ['brojke', [
        ['Sunce', '6–8 sati', 'izravnog sunca dnevno; u stanu samo uz prozor prema jugu ili jugozapadu'],
        ['Zalijevanje ljeti', 'svaki dan', 'provjerite od travnja do sredine listopada; zalijevajte dok voda ne iscuri kroz rupe'],
        ['Zima', '5–10 °C', 'kod jačeg mraza (oko −5 °C) teglu omotajte ili biljku unesite u hladnu prostoriju'],
      ]],
      ['popisi', [
        ['Njega', 'da', ['tegla s rupama, supstrat: 2 dijela zemlje i 1 dio perlita', 'gnojivo bogato kalijem od travnja do rujna, svakih 10 do 14 dana', 'rezidba krajem zime ili početkom proljeća, najviše trećina biljke', 'zimi zalijevanje oko dva puta tjedno, uz provjeru zemlje']],
        ['Ne', 'ne', ['ne stavljajte šljunak na dno tegle, voda se tada zadržava u zemlji', 'ne zimujte ga u toploj, grijanoj sobi', 'ne režite od sredine srpnja do zime', 'listovi su otrovni za mačke, pse i konje, biljku držite izvan dohvata']],
      ]],
    ],
  },
  'eukaliptus-trovanje': {
    t: 'Ako dijete proguta eukaliptusovo ulje', s: 'Prva pomoć i brojke koje treba znati',
    b: [
      ['brojke', [
        ['Odmah nazovite', '112 ili 194', 'ili Centar za kontrolu otrovanja: 01 2348 342 (0–24 h)', 'ne'],
        ['Količina', '2–3 ml', 'čistog ulja kod djeteta izaziva pospanost i nesiguran hod; 5 ml i više može izazvati komu'],
        ['Simptomi', 'do 30 min', 'najčešće, ali ponekad tek nakon 4 sata'],
      ]],
      ['popisi', [
        ['Učinite', 'da', ['ponesite bočicu ili ambalažu liječniku', 'osobu bez svijesti stavite u bočni položaj', 'eterična ulja ubuduće čuvajte zaključana']],
        ['Ne', 'ne', ['ne izazivajte povraćanje', 'ne dajte ništa na usta bez upute liječnika', 'ne čekajte da se jave simptomi']],
      ]],
    ],
  },
  'ginko-oprez': {
    t: 'Ginko: što je sigurno, a što nije', s: 'Prema Europskoj agenciji za lijekove i američkom NCCIH-u',
    b: [
      ['brojke', [
        ['Ekstrakt lista', '240 mg', 'dnevno u ispitivanjima kod blage demencije; samo za odrasle'],
        ['Pamćenje', 'nije dokazano', 'da sprječava demenciju ili pomaže zdravim ljudima'],
        ['Sjemenke', 'otrovne', 'sirove i pečene; djeci ih ne dajte', 'ne'],
      ]],
      ['popisi', [
        ['Dobro je znati', 'da', ['iz ekstrakta se uklanjaju ginkgolne kiseline, koje ostaju u lišću', 'mesnati omotač sjemenki skupljajte u rukavicama', 'za vrt birajte muška stabla']],
        ['Oprez', 'ne', ['ne u trudnoći', 'ne mlađima od 18 godina', 'uz lijekove protiv zgrušavanja samo uz liječnika', 'prije operacije prekinuti uz dogovor s liječnikom']],
      ]],
    ],
  },
  'kadulja-caj': {
    t: 'Čaj od kadulje', s: 'Količine prema Europskoj agenciji za lijekove (list ljekovite kadulje)',
    b: [
      ['brojke', [
        ['Za piće', '1–2 g', 'osušenog lista (1–2 čajne žličice) na 150 ml kipuće vode, poklopljeno 3–5 minuta'],
        ['Za grgljanje', '10–15 min', 'namakanja za jači čaj za grgljanje i ispiranje usta (ne guta se)'],
        ['Trajanje', 'do 2 tjedna', 'ako tegobe ne prođu ili se pogoršaju, javite se liječniku'],
      ]],
      ['popisi', [
        ['Dobro je znati', 'da', ['kao začin u jelima kadulja je vjerojatno sigurna', 'kraće namakanje daje manje gorak čaj', 'uz visoku temperaturu ili gnoj na krajnicima javite se liječniku']],
        ['Oprez', 'ne', ['mlađima od 18 godina ne kao lijek', 'ne u trudnoći i tijekom dojenja', 'ne kod epilepsije', 'eterično ulje ne pijte i čuvajte ga od djece', 'inhalacija parom: opasnost od opeklina']],
      ]],
    ],
  },
  'kamilica-hladni-oblog': {
    t: 'Hladni oblog od kamilice', s: 'Kada se koristi, a kada ne',
    b: [
      ['koraci', [
        ['Skuhajte čaj', '', '2–3 žlice cvjetova na 500 ml kipuće vode, poklopljeno 10–15 min'],
        ['Ohladite ga', '', 'procijedite, ostavite na sobnoj temperaturi pa u hladnjak'],
        ['Stavite oblog', '', 'čista gaza ili krpa, 10–15 minuta'],
      ]],
      ['popisi', [
        ['EMA, tradicionalno', 'da', ['blago nadražena, crvena koža', 'blage opekline od sunca', 'ocjena se temelji na dugoj upotrebi, ne na kliničkim ispitivanjima']],
        ['Nemojte', 'ne', ['stavljati na oči ako imate peludnu alergiju', 'koristiti kod alergije na glavočike, npr. ambroziju', 'stavljati na duboke ili zagnojene rane', 'koristiti čaj stariji od jednog dana']],
      ]],
    ],
  },
  'kamilica-pripravci': {
    t: 'Kako pripremiti kamilicu', s: 'Čaj, inhalacija i hladni oblog: količine i vrijeme',
    b: [
      ['kartice', [
        { oznaka: 'Čaj', vrijednost: '1–2 žličice', tekst: 'osušenih cvjetova na 250 ml vruće vode', stavke: ['poklopljeno 5–10 minuta', '1–3 šalice dnevno'] },
        { oznaka: 'Inhalacija', vrijednost: '3–5 žlica', tekst: 'osušenih cvjetova u oko 1 l vrele vode', stavke: ['glava pod ručnikom', 'udisati 10–15 minuta'] },
        { oznaka: 'Hladni oblog', vrijednost: '2–3 žlice', tekst: 'osušenih cvjetova na 500 ml kipuće vode', stavke: ['ohladiti, pa 30 minuta u hladnjak', 'oblog držati 10–15 minuta'] },
      ]],
      ['popisi', [['Nemojte', 'ne', ['davati čaj bebama bez savjeta pedijatra, a mlađima od 6 mjeseci nikako', 'koristiti kamilicu ako ste alergični na glavočike, npr. ambroziju', 'nanositi eterično ulje nerazrijeđeno', 'pripremati inhalaciju s vrelom vodom za djecu']]]],
    ],
  },
  'kamilica-probava': {
    t: 'Kamilica i probava: što pokazuju istraživanja', s: 'Za koga postoje dokazi i kada treba liječnik',
    b: [
      ['kartice', [
        { oznaka: 'Odrasli', n: 'Nadutost i grčevi', tekst: 'tradicionalna upotreba koju priznaje Europska agencija za lijekove' },
        { oznaka: 'Nakon operacije', n: 'Manje nadutosti', tekst: 'kapi kamilice u istraživanju s 64 bolesnika' },
        { oznaka: 'Djeca s proljevom', n: 'Kraći proljev', tekst: 'gotov pripravak s pektinom, uz otopinu za nadoknadu tekućine' },
      ]],
      ['popisi', [['Nemojte', 'ne', ['davati čaj bebama bez savjeta pedijatra, a mlađima od 6 mjeseci nikako', 'liječiti čir ili gastritis samo kamilicom', 'čekati kod krvi u stolici, jakih bolova ili djeteta koje ne pije – javite se liječniku', 'piti je kod tegoba koje traju dulje od tjedan dana bez savjeta liječnika']]]],
    ],
  },
  'kandirana-korica-narance': {
    t: 'Kandirana korica naranče', s: 'Pet koraka do slatkih trakica s manje gorčine', izvori: 'academia.tv, USDA FSIS, bavarski VIS',
    b: [
      ['koraci', [
        ['Narežite', '300 g', 'korice s bijelim slojem, trakice od 5 mm'],
        ['Blanširajte', '4 puta', 'do vrenja, ocijediti, ohladiti u vodi s ledom'],
        ['Sirup', '400 + 400', 'g šećera i ml vode, do vrenja'],
        ['Krčkajte', '30+ min', 'na laganoj vatri, dok ne postane prozirnija'],
        ['Čuvajte', '3–4 dana', 'u sirupu, u hladnjaku na 4 °C ili niže'],
      ]],
      ['popisi', [
        ['Prije nego što počnete', 'da', ['uzmite koru označenu kao prikladnu za jelo', 'naranče operite pod mlakom vodom', 'pripremite uzak lončić da sirup prekrije trakice', 'pripremite rešetku za prosušivanje']],
        ['Nemojte', 'ne', ['koristiti koru neprikladnu za konzumaciju', 'koricu kuhati u vodi za blanširanje', 'kuhati na jakoj vatri do suhog sirupa', 'čuvati je na polici kao zimnicu']],
      ]],
    ],
  },
  'koliko-se-kuha-mrkva': {
    t: 'Koliko se kuha mrkva?', s: 'Okvirna vremena prema obliku i načinu kuhanja', izvori: 'Evolving Table, A Couple Cooks, USDA FSIS', boja: 'mrkva',
    b: [
      ['crtez', 'vrijeme', [
        ['koluti', 'Kolutići od 6 mm', 'u kipućoj vodi', 4, 6],
        ['kriske', 'Kriške od 13 mm', 'u vodi koja lagano vrije', 10, 20],
        ['cijela', 'Cijela srednja mrkva', 'oko 150 g, u kipućoj vodi', 10, 15],
        ['para', 'Na pari', 'kriške od 6 mm, poklopljeno', 4, 5],
      ]],
      ['popisi', [
        ['Kako', 'da', ['vrijeme brojite kad voda ponovno zakipi', 'voda 2,5 cm iznad mrkve', 'provjerite vilicom u najdebljem komadu', 'ostatke u hladnjak, potrošite za 3–4 dana']],
        ['Nemojte', 'ne', ['kuhati prema satu bez provjere mekoće', 'puniti lonac za paru do košare', 'ostaviti gotovu mrkvu u vrućoj vodi', 'držati ostatke na pultu dulje od 2 sata']],
      ]],
    ],
  },
  'kupina-pekmez': {
    t: 'Pekmez od kupina bez koštica', s: 'Mala tura za hladnjak ili zamrzivač', izvori: 'Oregon State University, NCHFP',
    b: [
      ['popisi', [
        ['Sastojci', 'da', ['**500 g** pasirane pulpe kupina, bez sjemenki', '**300 g** šećera', '**15 ml** limunova soka', 'za pulpu pripremite oko **1 kg** očišćenih kupina']],
        ['Pasiranje', 'da', ['kupine zgnječite i zagrijte dok ne omekšaju', 'toplo voće potiskujte kroz gusto sito, malo po malo', 'prvo provjerite prolaze li sjemenke kroz sito', 'izvažite 500 g pulpe, pa dodajte šećer i limun']],
      ]],
      ['brojke', [
        ['Gustoća', 'hladan tanjurić', 'hladan pekmez gušći je od vrućeg'],
        ['Hladnjak', '4 °C', 'ili niže, uzimajte čistom žlicom'],
        ['Posluživanje', '20 g', 'ogledno na kruh ili palačinke'],
      ]],
      ['popisi', [
        ['Čuvanje', 'da', ['višak zamrznite u manjim posudama', 'odmrzavajte u hladnjaku', 'na posudu napišite naziv i datum']],
        ['Ne', 'ne', ['blender ne uklanja sjemenke, nego ih usitni', 'ovo nije zimnica za policu', 'pekmez s plijesni ne spašavajte, bacite cijelu posudu']],
      ]],
    ],
  },
  'kupina-reznice': {
    t: 'Kupina iz korijenskih reznica', s: 'Za poznate uspravne sorte, u rano proljeće', izvori: 'Sveučilište Georgia (UGA), Oregon State University',
    b: [
      ['koraci', [
        ['Reznica', '10–15 cm', 'čvrst komad korijena, otprilike debljine olovke'],
        ['Sadnja', 'oko 5 cm', 'duboko, vodoravno, u rahlo tlo bez korova'],
        ['Prvi izboji', '4–8 tjedana', 'u hladnom tlu i kasnije'],
      ]],
      ['popisi', [
        ['Postupak', 'da', ['oprezno otkrijte korijen uz rub grma', 'izrežite reznice čistim rezom i ne ostavljajte ih na suncu', 'položite ih vodoravno i prekrijte rahlim tlom', 'zalijte bez stvaranja lokve i označite sortu']],
        ['Nemojte', 'ne', ['zabadati korijen okomito, kao reznicu stabljike', 'saditi u stalno raskvašeno tlo', 'očekivati da ostatak nakon rezidbe postane sadnica', 'otkopavati reznice da provjerite jesu li krenule']],
      ]],
    ],
  },
  'kupina-sirup': {
    t: 'Sirup od kupina za čuvanje na polici', s: 'Prema provjerenom postupku Sveučilišta Oregon State', izvori: 'Oregon State University (SP 50-632), NCHFP',
    b: [
      ['popisi', [
        ['Omjer', 'da', ['**1,2 kg** šećera na **1 l** procijeđenog soka', 'za 1 l soka oko **1 kg** kupina', 'šećera nikad manje nego u ovom omjeru', 'manjak soka ne nadomještajte vodom']],
        ['Obrada u kipućoj vodi', 'da', ['**10 min** do 300 m nadmorske visine', '**15 min** od 300 do 1800 m', '**20 min** iznad 1800 m', 'vrijeme mjerite kad voda ponovno zakipi']],
      ]],
      ['brojke', [
        ['Kuhanje', '3 min', 'nakon vrenja, uz miješanje'],
        ['Prostor do ruba', '6 mm', 'u staklenkama od 2,5 do 4,7 dl'],
        ['Čaša od 2 dl', '20 + 180 ml', 'sirupa i vode, po okusu'],
      ]],
      ['popisi', [
        ['Nakon obrade', 'da', ['staklenke 12–24 sata hladite bez pomicanja', 'provjerite jesu li se poklopci zatvorili', 'nakon otvaranja sirup držite u hladnjaku']],
        ['Ne', 'ne', ['obična boca od soka nije staklenka za konzerviranje', 'vruće punjenje i okretanje boce nisu obrada', 'ne mijenjajte omjer ako sirup želite čuvati na polici']],
      ]],
    ],
  },
  'kupina-sorte': {
    t: 'Kupine bez trnja: četiri sorte', s: 'Sve rode na prezimjelim izbojima, ali ne rastu jednako',
    izvori: 'Oregon State University, Pomona Fruits, Marshalls Garden', napomena: 'Termini berbe su orijentacijski.',
    b: [
      ['kartice', [
        { n: 'Loch Ness', stavke: ['relativno kompaktna, izboji uz potporu', 'krupni plodovi dobrog okusa', 'berba od ljeta prema jeseni', 'za manju okućnicu i ogradu'] },
        { n: 'Navaho', stavke: ['uspravna, izboji iz korijena šire red', 'čvrsti plodovi dobrog okusa', 'srednji dio sezone', 'za uspravniji rast i svježe plodove'] },
        { n: 'Thornfree', stavke: ['izboji se vode uz žice ili rešetku', 'krupni i sočni plodovi', 'kasno ljeto i početak jeseni', 'za vrt s potporom i kasniju berbu'] },
        { n: 'Triple Crown', stavke: ['poluuspravna, bujna, traži oslonac', 'cijenjeni zbog okusa', 'kasniji dio ljetne sezone', 'za prostraniji vrt i dulju berbu'] },
      ]],
      ['popisi', [
        ['Dobro je znati', 'da', ['jedna sorta je dovoljna za plodove', 'sorte različitog dozrijevanja produljuju berbu', 'bez trnja ne znači bez rezidbe i potpore']],
        ['Nemojte', 'ne', ['kupiti sadnicu označenu samo kao „kupina bez trnja”', 'vrtnu sortu smatrati sortom za balkon', 'grm stisnuti uz zid bez pristupa za berbu']],
      ]],
    ],
  },
  'kupine-kalorije': {
    t: 'Kupine: kalorije prema obliku', s: K, napomena: 'Liofilizirane: Nuts.com. Džem: Smucker’s.',
    b: [
      ['stupci', 'kcal na 100 g', [
        ['Svježe kupine', '150 g', 'oko 65 kcal', 43, '43'],
        ['Kućno zamrznute kupine', '150 g, bez dodataka', 'oko 65 kcal', 43, '≈ 43'],
        ['Liofilizirane kupine', '10 g, sušene zamrzavanjem', '33 kcal', 330, '≈ 330'],
        ['Džem od kupina', '20 g namaza', '50 kcal', 250, '≈ 250'],
      ]],
      ['poruka', '10 g liofiliziranih kupina ima polovicu kalorija 150 g svježih.', 'Džem i liofilizirane kupine: primjeri proizvoda, ne svako pakiranje.'],
    ],
  },
  'lavanda-sadnja': {
    t: 'Lavanda: sadnja i njega', s: 'Sunce, propusno tlo i orezivanje jednom godišnje', izvori: 'RHS, Gardens Illustrated, ASPCA',
    b: [
      ['brojke', [
        ['Sadnja', 'travanj–svibanj', 'nikad zimi; na teškoj zemlji humak visok 20 do 30 cm'],
        ['Razmak', '30–90 cm', '90 cm u skupini, 30 do 45 cm kao živica'],
        ['Tegla', '30–40 cm', 'promjera, s velikim otvorima na dnu'],
      ]],
      ['popisi', [
        ['Njega', 'da', ['puno sunca i propusno, siromašno tlo', 'prve sezone redovito zalijevati, uz podnožje', 'orezati jednom godišnje u kasno ljeto, odmah nakon cvatnje', 'tegle zimi zaštititi od kiše']],
        ['Ne', 'ne', ['ne saditi zimi', 'ne gnojiti i ne držati mokar korijen', 'ne rezati u staro drvo bez listova', 'ne dopustiti ljubimcima da je jedu, otrovna je za pse i mačke']],
      ]],
    ],
  },
  'majcina-dusica-caj': {
    t: 'Čaj od majčine dušice', s: 'Priprema za odrasle i važna upozorenja',
    b: [
      ['brojke', [
        ['Priprema', '1–2 žličice', 'sušene biljke na 2 dl kipuće vode; čaj se ne kuha'],
        ['Namakanje', '10–15 min', 'odmah poklopite, pa procijedite'],
        ['Odrasli', '2–3 šalice', 'dnevno; kašalj dulji od tjedan dana treba pregledati liječnik'],
      ]],
      ['popisi', [
        ['Dobro je znati', 'da', ['kao začin u hrani majčina dušica smatra se sigurnom', 'rinfuza ima više eteričnog ulja od filter vrećica', 'uz otežano disanje ili visoku temperaturu javite se liječniku']],
        ['Oprez', 'ne', ['djeci mlađoj od 4 godine ne kao lijek bez savjeta pedijatra', 'med ne dajte djeci mlađoj od godine dana', 'u trudnoći i tijekom dojenja ne kao lijek', 'ne pijte ga ako ste alergični na usnače']],
      ]],
    ],
  },
  'menta-caj': {
    t: 'Čaj od mente', s: 'Količine prema Europskoj agenciji za lijekove (list paprene metvice)',
    b: [
      ['brojke', [
        ['Odrasli', '1,5–3 g', 'suhog lista na šalicu od 100 do 150 ml, do 3 puta dnevno'],
        ['Djeca od 4 do 11 godina', '1–2 g', 'suhog lista na šalicu, do 3 puta dnevno'],
        ['Priprema', '5–10 min', 'prelijte kipućom vodom, poklopite i procijedite'],
      ]],
      ['popisi', [
        ['Dobro je znati', 'da', ['prirodno je bez kofeina', 'pije se topao ili ohlađen', 'ako tegobe traju dulje od 2 tjedna, javite se liječniku']],
        ['Oprez', 'ne', ['ne preporučuje se djeci mlađoj od 4 godine', 'kod žgaravice i refluksa može pogoršati tegobe', 'ne pijte čaj od metvice *Mentha pulegium*, otrovna je']],
      ]],
    ],
  },
  'mrkva-kalorije': {
    t: 'Mrkva: sirova, kuhana i pečena', s: K, boja: 'mrkva', napomena: 'Pečena mrkva je procjena.', izvori: 'USDA FoodData Central',
    b: [
      ['stupci', 'kcal na 100 g', [
        ['Sirova mrkva', 'jedna srednja, 61 g', '25 kcal', 41, '41'],
        ['Kuhana mrkva', '150 g, bez soli', 'oko 53 kcal', 35, '35'],
        ['Smrznuta mrkva', '150 g, kupovna', '54 kcal', 36, '36'],
        ['Pečena mrkva s uljem', '150 g mrkve + 1 žličica ulja', 'oko 100 kcal', [65, 85], '65–85'],
      ]],
      ['poruka', 'Kalorije dodaje ulje, a ne kuhanje.', 'Žlica maslinova ulja (oko 13 g) ima oko 120 kcal. Malo masnoće ipak pomaže upijanju beta-karotena.'],
    ],
  },
  'mrkva-uzgoj': {
    t: 'Mrkva od sjetve do berbe', s: 'Sije se izravno na gredicu, jer ne podnosi presađivanje', boja: 'mrkva',
    b: [
      ['koraci', [
        ['Sjetva', 'ožujak–lipanj', '1–2 cm duboko, redovi 20–30 cm'],
        ['Nicanje', '1–3 tjedna', 'tlo držite vlažnim do nicanja'],
        ['Prorjeđivanje', '3–5 cm', 'kad biljke imaju 2–3 prava lista'],
        ['Berba', '60–80 dana', 'kad je vrh korijena širok 1,5–2,5 cm'],
      ]],
      ['popisi', [
        ['Mrkvina muha', 'da', ['gredicu prekrijte sitnom mrežom od sjetve do berbe', 'prorjeđujte navečer i maknite iščupane biljke', 'svake godine sijte na drugo mjesto']],
        ['Nemojte', 'ne', ['gnojiti svježim stajskim gnojem prije sjetve, jer se korijen grana', 'sijati iza mrkve, peršina, pastrnjaka ili celera', 'sijati u zbijeno i kamenito tlo']],
      ]],
    ],
  },
  'naranca-kalorije': {
    t: 'Naranča i sok: kalorije', s: K, napomena: 'Sokovi: primjeri proizvoda Rauch Happy Day.',
    b: [
      ['stupci', 'kcal na 100 g ili 100 ml', [
        ['Svježa naranča', 'srednji plod, 131 g bez kore', 'oko 62 kcal', 47, '47'],
        ['Kućno smrznuti komadi', '100 g, bez dodataka', 'oko 47 kcal', 47, '≈ 47'],
        ['Sok 100 % s pulpom', 'čaša 2 dl', '90 kcal', 45, '45'],
        ['Isti sok 100 %', 'veća čaša, 250 ml', 'oko 113 kcal', 45, '45'],
        ['Napitak s 25 % soka', 'čaša 250 ml, uz dodani šećer', '110 kcal', 44, '44'],
      ]],
      ['poruka', 'Čaša soka od 250 ml ima više kalorija od jedne naranče.', 'Sok ima malo vlakana, pa manje zasiti od cijelog ploda.'],
    ],
  },
  'ogrozd-amla': {
    t: 'Ogrozd, indijski i kineski ogrozd', s: 'Slično ime, tri različite biljke',
    b: [
      ['kartice', [
        { oznaka: 'Naš ogrozd', n: 'Ogrozd', latin: 'Ribes uva-crispa', tekst: 'Trnoviti grm iz Europe i zapadne Azije, srodnik ribiza. Uzgaja se i u našim vrtovima.' },
        { oznaka: 'Druga biljka', n: 'Indijski ogrozd (amla)', latin: 'Phyllanthus emblica', tekst: 'Stablo iz južne i jugoistočne Azije, iz druge porodice. Nije srodnik ogrozda.' },
        { oznaka: 'Druga biljka', n: 'Kineski ogrozd', latin: 'Actinidia deliciosa', tekst: 'Penjačica podrijetlom iz Kine. Danas je poznajemo kao kivi.' },
      ]],
      ['popisi', [
        ['Što znamo', 'da', ['ogrozd je izvor vitamina C i vlakana', 'istraživanja o samom ogrozdu uglavnom su laboratorijska']],
        ['Nemojte', 'ne', ['prenositi rezultate istraživanja o amli na ogrozd', 'kupovati dodatke s amlom misleći da je to ogrozd']],
      ]],
    ],
  },
  'ogrozd-berba': {
    t: 'Kada brati ogrozd', s: 'Zrelost birajte prema namjeni', izvori: 'RHS, Sveučilište Iowa State, NCHFP',
    b: [
      ['brojke', [
        ['Džem i nadjevi', 'pune veličine', 'a još ne potpuno zreli'],
        ['Kompot', 'zreli i slatki', 'bobice ujednačene boje'],
        ['Slađi okus', 'potpuno zreli', 'mekši i slađi, ali osjetljiviji na pritisak'],
      ]],
      ['popisi', [
        ['Berba', 'da', ['berite pojedinačno, s peteljkom', 'pridržite grančicu', 'plodove slažite bez nabijanja', 'probrane sklonite sa sunca']],
        ['Nemojte', 'ne', ['stiskati bobice prstima', 'povlačiti cijeli izbojak', 'miješati zgnječene sa zdravima', 'brati tretirani grm prije isteka karence']],
      ]],
    ],
  },
  'ogrozd-bodlje': {
    t: 'Ogrozd i bodlje', s: 'Usporedba četiri sorte', izvori: 'RHS, rasadnik Frank P Matthews',
    b: [
      ['kartice', [
        { n: 'Captivator', vrijednost: 'gotovo bez', tekst: 'nekoliko bodlji na novom rastu; za jelo i kuhanje' },
        { n: 'Xenia', vrijednost: 'gotovo bez', tekst: 'slatki plodovi za jelo i kuhanje' },
        { n: 'Pax', vrijednost: 'malo bodlji', tekst: 'desertni plodovi, bujan grm' },
        { n: 'Invicta', vrijednost: 'velike bodlje', tekst: 'za kuhanje i preradu' },
      ]],
      ['popisi', [
        ['Prije kupnje', 'da', ['provjerite naziv sorte na etiketi', 'pregledajte nove i starije izboje', 'ostavite slobodan prilaz grmu', 'za berbu pripremite rukavice']],
        ['Nemojte', 'ne', ['kupiti samo prema natpisu „bez trnja”', 'očekivati da „gotovo bez” znači bez bodlji', 'zaključivati po boji ploda kakve su grane', 'saditi bujan grm tik uz prolaz']],
      ]],
    ],
  },
  'ogrozd-kalorije': {
    t: 'Ogrozd: kalorije prema obliku', s: K, napomena: 'Džem: Tiptree Green Gooseberry Conserve.',
    b: [
      ['stupci', 'kcal na 100 g', [
        ['Svježi ogrozd', '150 g', '66 kcal', 44, '44'],
        ['Kućno smrznuti ogrozd', '150 g, bez dodataka', 'oko 66 kcal', 44, '≈ 44'],
        ['Džem od ogrozda', '20 g namaza', 'oko 55 kcal', 274, '274'],
      ]],
      ['poruka', 'Kompot: voda ne dodaje kalorije, a šećerni sirup dodaje.', 'Oznaka „bez dodanog šećera” ne znači „bez kalorija”.'],
    ],
  },
  'ogrozd-rezidba': {
    t: 'Rezidba ogrozda u grmu', s: 'Glavna rezidba krajem zime, dok biljka miruje',
    b: [
      ['brojke', [
        ['Najstarije grane', '> 3 godine', 'izrežite pri tlu, jer starije drvo slabo rađa'],
        ['Sredina grma', 'otvorena', 'uklonite grane koje rastu prema sredini, da zrak struji'],
        ['Odrastao grm', '9–12 grana', 'po 3–4 grane stare jednu, dvije i tri godine'],
      ]],
      ['popisi', [
        ['Ljeti, lipanj–srpanj', 'da', ['ovogodišnje bočne izboje skratite na 5 listova', 'uklonite grane koje leže na tlu', 'ostavite mlade izboje za zamjenu starih grana']],
        ['Nemojte', 'ne', ['ostavljati grane starije od tri godine', 'odjednom uklanjati više od trećine grma', 'orezivati po kišnom vremenu']],
      ]],
    ],
  },
  'ogrozd-tegla': {
    t: 'Ogrozd u tegli', s: 'Jedna sadnica na balkonu ili terasi', izvori: 'RHS (Kraljevsko hortikulturno društvo)',
    b: [
      ['brojke', [
        ['Posuda', '40 × 40 cm', 'najmanje toliko široka i duboka, s otvorima na dnu'],
        ['Do ruba', 'oko 5 cm', 'prazan prostor zadržava vodu dok se upija'],
        ['Sadnja', 'ista dubina', 'kao u loncu iz rasadnika'],
      ]],
      ['popisi', [
        ['Njega', 'da', ['provjeravajte vlagu ispod površine', 'zalijevajte polako, uz supstrat', 'prihranjujte prema deklaraciji', 'zimi zaštitite stranice posude']],
        ['Nemojte', 'ne', ['računati da kamenčići zamjenjuju otvore', 'ostaviti teglu u punoj podlošci', 'prihranjivati zimi', 'zatvoriti otvore izolacijom']],
      ]],
    ],
  },
  'rajcica-kalorije': {
    t: 'Rajčica: od ploda do umaka', s: K, napomena: 'Passata, koncentrat i umak: primjeri proizvoda Mutti.',
    b: [
      ['stupci', 'kcal na 100 g', [
        ['Svježa rajčica', 'jedan plod, 123 g', 'oko 22 kcal', 18, '18'],
        ['Kućno smrznuta rajčica', '150 g, bez dodataka', 'oko 27 kcal', 18, '≈ 18'],
        ['Passata', '150 g', '54 kcal', 36, '36'],
        ['Dvostruki koncentrat', '15 g', 'oko 14 kcal', 96, '96'],
        ['Umak s genovskim bosiljkom', '125 g', '70 kcal', 56, '56'],
      ]],
      ['poruka', 'Salata: 250 g same rajčice ima 45 kcal.', '10 g maslinova ulja dodaje još oko 88 kcal.'],
    ],
  },
  'razmak-sadnje-rajcica': {
    t: 'Koliko mjesta treba rajčicama?', s: 'Razmaci sadnje u centimetrima',
    b: [
      ['crtez', 'razmak'],
      ['brojke', [
        ['Niske (grmolike) sorte', '45–60 cm', 'u redu; 90–120 cm između redova'],
        ['Visoke sorte', '45–90 cm', 'u redu; 120–150 cm između redova'],
        ['Visoke u kavezu', 'oko 120 cm', 'ili više između kaveza'],
      ]],
      ['poruka', 'Bujne sorte traže više mjesta.', 'Ako na vrećici sjemena ili sadnice piše drugačije, slijedite tu uputu.'],
    ],
  },
  'ruzmarin-uzgoj': {
    t: 'Ružmarin u vrtu i tegli', s: 'Osnovna pravila uzgoja, orezivanja i razmnožavanja',
    b: [
      ['brojke', [
        ['Sunce', '6–8 sati', 'izravnog sunca dnevno, u propusnom i rahlom tlu'],
        ['Zalijevanje', 'rijetko', 'tek kad se zemlja potpuno osuši; tegla mora imati rupe'],
        ['Orezivanje', 'do 1/3', 'grma odjednom, nakon cvatnje, samo zeleni dio grana'],
      ]],
      ['popisi', [
        ['Razmnožavanje', 'da', ['reznice od 10 do 15 cm u kasno proljeće ili rano ljeto', 'poludrvenaste reznice u kasno ljeto', 'korijen se razvije za nekoliko tjedana']],
        ['Ne', 'ne', ['ne sadite ga u tlo koje zadržava vodu', 'ne režite u staro drvo bez listova', 'jače orezivanje ne radite 6 do 8 tjedana prije mraza']],
      ]],
    ],
  },
  'sok-i-smoothie-od-mrkve': {
    t: 'Sok i smoothie od mrkve', s: 'Tri soka iz sokovnika i dva smoothieja iz blendera', izvori: 'FDA, Spectrum News, Dherbs', boja: 'mrkva',
    b: [
      ['kartice', [
        { oznaka: 'Sok', n: 'Mrkva i jabuka', tekst: '250 g mrkve, 200 g jabuke, bez vode' },
        { oznaka: 'Sok', n: 'S narančom', tekst: '200 g mrkve, 150 g jabuke, 200 g naranče' },
        { oznaka: 'Sok', n: 'S ciklom', tekst: '200 g mrkve, 100 g cikle, 200 g jabuke' },
        { oznaka: 'Smoothie', n: 'Mrkva i jabuka', tekst: '80 g naribane mrkve, 160 g jabuke, 150 ml vode' },
        { oznaka: 'Smoothie', n: 'S narančom', tekst: '80 g mrkve, 100 g jabuke, 150 g naranče, 100 ml vode' },
      ]],
      ['popisi', [
        ['Priprema', 'da', ['mase su za očišćene sastojke', 'plodove operite pod tekućom vodom', 'u blender prvo voda, pa voće i mrkva', 'čaša od 200 ml, popijte isti dan']],
        ['Nemojte', 'ne', ['dodavati vodu u sok iz sokovnika', 'gurati komade prstima umjesto potiskivačem', 'cijediti mrkvu na preši za citruse', 'prati plodove sapunom ili deterdžentom']],
      ]],
    ],
  },
  'sorte-naranci': {
    t: 'Sorte naranči: za jelo ili za sok', s: 'Usporedba pet sorti slatke naranče', izvori: 'UF/IFAS, UC Riverside, Sveučilište u Arizoni',
    b: [
      ['kartice', [
        { n: 'Washington Navel', vrijednost: 'za jelo', tekst: 'bez koštica, lako se guli' },
        { n: 'Valencia', vrijednost: 'za sok', tekst: 'sladak sok bogatog okusa' },
        { n: 'Moro', vrijednost: 'sok i jelo', tekst: 'krvava, kiselkasta' },
        { n: 'Tarocco', vrijednost: 'jelo i sok', tekst: 'krvava, mirisna, slatko-kiselkasta' },
        { n: 'Sanguinello', vrijednost: 'jelo i sok', tekst: 'krvava, slatka s blagom kiselinom' },
      ]],
      ['popisi', [
        ['Pri kupnji', 'da', ['na mrežici potražite naziv sorte', '„crvena naranča” pitajte koja je sorta', 'kod sadnice tražite punu sortnu oznaku', 'pitajte za cijepljenje i podlogu']],
        ['Nemojte', 'ne', ['brkati zemlju podrijetla sa sortom', 'očekivati da je „crvena naranča” jedna sorta', 'suditi o boji pulpe po slici u katalogu', 'ostaviti sok od navela da dugo stoji']],
      ]],
    ],
  },
  'tegla-za-rajcicu': {
    t: 'Kakva tegla treba rajčici?', s: 'Orijentiri za uzgoj na balkonu',
    b: [
      ['crtez', 'tegla'],
      ['brojke', [
        ['Zapremina', '15 l ili više', 'za bujniju biljku radije 20 litara'],
        ['Dubina', 'oko 30 cm', 'i rupe na dnu za odvod vode'],
      ]],
      ['kartice', [
        { n: 'Zemlja za povrće', tekst: 'mješavina za posude, propusna i rahla' },
        { n: 'Štap ili kavez', tekst: 'postavite odmah pri sadnji' },
      ]],
      ['popisi', [['Nemojte', 'ne', ['stavljati zemlju iz vrta, jer se u tegli zbija', 'saditi dvije rajčice u istu teglu']]]],
    ],
  },
  'test-prsta-zalijevanje': {
    t: 'Treba li rajčici voda? Test prsta', s: 'Provjerite zemlju prije svakog zalijevanja',
    b: [
      ['crtez', 'prst'],
      ['kartice', [
        { n: 'Rano ujutro', tekst: 'manje vode ispari' },
        { n: 'U posudi', tekst: 'provjera svaki dan' },
        { n: 'Ne po lišću', tekst: 'osobito ne navečer', ton: 'ne' },
      ]],
    ],
  },
  'ukiseljena-mrkva': {
    t: 'Ukiseljena mrkva za hladnjak', s: 'Jedna tura za četiri do pet staklenki od 500 ml', izvori: 'Sveučilište u Kaliforniji (UC ANR), FDA', boja: 'mrkva',
    b: [
      ['koraci', [
        ['Mrkva', '1,4 kg', 'oguljena, sirovi kolutići od 1,3 cm'],
        ['Preljev', '3 min', '1320 ml octa 5 %, 240 ml vode, 400 g šećera, 10 ml soli'],
        ['Za jelo', '24 h', 'uz ohlađen preljev, u hladnjaku'],
        ['Čuvanje', '3 tjedna', 'u hladnjaku na 4 °C ili niže'],
      ]],
      ['popisi', [
        ['Prije punjenja', 'da', ['na deklaraciji provjerite ocat od 5 %', 'preljev ohladite na sobnu temperaturu', 'operite staklenke, poklopce i ruke', 'na staklenku napišite datum']],
        ['Nemojte', 'ne', ['koristiti domaći ocat nepoznate kiselosti', 'dolijevati vodu kad nestane preljeva', 'kiseliti mrkvu na kuhinjskom pultu', 'čuvati staklenke u smočnici']],
      ]],
    ],
  },
  'vrsna-trulez-izgled': {
    t: 'Vršna trulež: kako je prepoznati', s: 'Rajčica s tamnom mrljom na donjem kraju',
    b: [
      ['crtez', 'trulez'],
      ['popisi', [
        ['Vjerojatno je vršna trulež ako:', 'da', ['mrlja je samo na donjem kraju ploda', 'mrlja je suha, tamna i kožasta', 'ne širi se na druge biljke']],
        ['Možda je nešto drugo ako:', 'da', ['mrlje su i na listovima ili stabljici', 'plod je mekan i vlažan', 'problem se ponavlja na cijeloj gredici', '**Tada potražite lokalni stručni savjet**']],
      ]],
    ],
  },
  'vrsna-trulez-uzrok': {
    t: 'Zašto nastaje vršna trulež?', s: 'Najčešće zbog neujednačene vlage, a ne zbog bolesti',
    b: [
      ['tok', [
        ['Voda do korijena', 'stiže u naletima, a ne ravnomjerno'],
        ['Kalcij putuje s vodom', 'pa ga do ploda stigne premalo'],
        ['Donji kraj ploda', 'ostane bez kalcija i počne propadati'],
      ]],
      ['cipovi', 'Što remeti dotok vode?', ['Suho tlo', 'Nagli obilan zalijev nakon suše', 'Dugo natopljena zemlja', 'Oštećen korijen', 'Ljetna vrućina', 'Mala posuda koja se brzo suši', 'Previše gnojiva']],
      ['popisi', [
        ['Pomaže', 'da', ['ravnomjerno zalijevanje', 'sloj malča oko biljke', 'zemlja iz koje voda otječe', 'umjereno gnojenje']],
        ['Nemojte', 'ne', ['dodavati kalcij naslijepo, bez analize tla', 'prskati listove kalcijem da spasite plod', 'kopati duboko tik uz biljku']],
      ]],
    ],
  },
  'vrste-bazge': {
    t: 'Kako razlikovati crnu bazgu od otrovnih srodnica', s: 'Jestive su samo kuhane bobice crne bazge',
    b: [
      ['kartice', [
        { oznaka: 'Jestiva kuhana', n: 'Crna bazga', latin: 'Sambucus nigra', stavke: ['drvenasti grm ili stablo', 'cvatovi su plosnati', 'zrele bobice su crne ili tamnoljubičaste i vise prema dolje', 'bobice su jestive tek nakon kuhanja'] },
        { oznaka: 'Otrovna', n: 'Abdovina', latin: 'Sambucus ebulus', ton: 'ne', stavke: ['zeljasta trajnica, naraste do 2 metra', 'cvatovi su uspravni', 'bobice su crne, ali grozdovi stoje uspravno', 'cijela biljka je otrovna'] },
        { oznaka: 'Sirove otrovne', n: 'Crvena bazga', latin: 'Sambucus racemosa', ton: 'ne', stavke: ['drvenasti grm', 'cvatovi su grozdasti, a ne plosnati', 'bobice su jarko crvene', 'sirove bobice su otrovne'] },
      ]],
      ['poruka', 'Lako uočljiva razlika:', 'grozdovi crne bazge s bobicama vise prema dolje, a abdovinini stoje uspravno.'],
    ],
  },
};
