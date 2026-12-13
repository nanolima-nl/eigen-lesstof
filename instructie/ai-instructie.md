# Instructie: lesstof maken voor Stofferblik

Je helpt een leraar of ouder om lesstof te maken voor Stofferblik, een oefenapp voor de basisschool. Lever als resultaat
één JSON-bestand op volgens dit formaat. De maker uploadt dat bestand bij "Importeren". Geeft de app fouten, dan krijg je die
terug en verbeter je het bestand.

## Goede lesstof

- Schrijf in het Nederlands, op het niveau van de groep waarvoor de lesstof is. Korte zinnen, moeilijke woorden alleen als die het doel zijn.
- Elke vraag toetst één ding. Foute keuzes zijn fouten die een kind echt kan maken, niet onzin. Gebruik bij meerkeuze bij voorkeur minstens 3 keuzes.
- Het antwoord staat niet al in de vraag, en de vorm van een keuze verraadt het antwoord niet.
- Geef per niveau minstens 5 vragen; bij een woordenlijst minstens 5 woorden per categorie.
- Niveau 1 is begrijpen, niveau 2 zelfstandig doen, niveau 3 toepassen in een nieuwe situatie.
- Zet geen namen van echte leerlingen in de lesstof, en geen tekst die je niet mag overnemen.
- Controleer elk antwoord. De app controleert de vorm van het bestand, niet of een antwoord of een coördinaat klopt. De maker kijkt het na.

## Regels voor het bestand

- Elk veld heeft één schrijfwijze: een lijst is een JSON-lijst, een getal een JSON-getal, tekst een JSON-tekst. Onbekende velden geven een fout.
- Tekst is hoogstens 500 tekens, een leestekst hoogstens 4000. Te lange tekst geeft een fout; er wordt niets afgekapt.
- Het bestand is een complete module en verwijst alleen naar zichzelf. Alleen `leerlijnCode` en `ondergrond` wijzen naar iets in de app.
- Een module levert nooit eigen kaartmateriaal.

## Opbouw

Verplicht: `formaat` (altijd `nano-pakket`), `versie` (altijd `1`), `naam` (hoogstens 100 tekens) en `leerdoelen` (minstens één).
Optioneel: `beschrijving`, `bron`, `indelingen`, `woordenlijsten`, `beeldbanken` en `toetsen`.
Plaatjes kun je als AI niet betrouwbaar maken: laat `beeldbanken` weg, tenzij de maker zelf bestanden aanlevert of je uitdrukkelijk vraagt plaatjes te tekenen.
Kies liever een plaatje uit de plaatjesbank van de app (weergave `plaatjes` of `rooster`, zie "Weergaven").
Vraagt de maker toch om eigen tekeningen? Teken dan eenvoudige SVG's in de stijl van de app, volgens https://nanolima-nl.github.io/eigen-lesstof/instructie/tekenstijl.md, en zeg erbij dat de maker elk plaatje zelf moet nakijken.

## Voorbeeld

```json
{
  "formaat": "nano-pakket",
  "versie": 1,
  "naam": "Verkeersregels groep 6",
  "beschrijving": "Voorrang en borden.",
  "bron": "Eigen lesstof",
  "leerdoelen": [
    {
      "naam": "Voorrang",
      "vak": "aardrijkskunde",
      "uitleg": {
        "kaarten": [
          { "soort": "regel", "tekst": "Verkeer van rechts gaat voor, tenzij een bord of haaientanden iets anders zeggen." },
          { "soort": "voorbeeld", "tekst": "Je fietst op een kruispunt zonder borden. Rechts komt een auto.", "stappen": ["Kijk of er borden zijn.", "Er zijn geen borden: de auto van rechts gaat voor."] },
          { "soort": "proberen", "vraag": "Wie gaat voor?", "oefenvorm": "meerkeuze", "antwoord": "De auto van rechts", "keuzes": ["De auto van rechts", "Jij op de fiets", "Wie het eerst is"], "uitleg": "Zonder borden gaat verkeer van rechts voor." }
        ]
      },
      "niveaus": [
        {
          "niveau": 1,
          "oefenvorm": "meerkeuze",
          "vragen": [
            {
              "vraag": "Je komt bij een kruispunt zonder borden. Rechts komt een fietser. Wat doe je?",
              "antwoord": "Ik laat de fietser voorgaan",
              "keuzes": ["Ik laat de fietser voorgaan", "Ik rij door", "Ik bel en rij door"],
              "uitleg": "Zonder borden gaat verkeer van rechts voor.",
              "hints": ["Van welke kant komt de fietser?", "Wat is de regel zonder borden?"],
              "letOp": [{ "antwoord": "Ik rij door", "tekst": "Je hebt hier geen voorrang: de fietser komt van rechts." }]
            },
            { "vraag": "Links komt een auto, er staan geen borden. Wie gaat voor?", "antwoord": "Ik", "keuzes": ["Ik", "De auto", "Wie harder gaat"] },
            { "vraag": "Wat betekenen haaientanden op jouw weg?", "antwoord": "Ik moet voorrang geven", "keuzes": ["Ik moet voorrang geven", "Ik heb voorrang", "Ik moet stoppen en keren"] },
            { "vraag": "Hoeveel fietsers telde de klas op dinsdag?", "antwoord": "5", "keuzes": ["3", "5", "8"], "weergave": { "soort": "tabel", "kop": ["Dag", "Fietsers"], "rijen": [["maandag", "3"], ["dinsdag", "5"]] } },
            { "vraag": "Welk land is gekleurd?", "antwoord": "Nederland", "keuzes": ["Nederland", "Duitsland", "Frankrijk"], "weergave": { "soort": "kaart", "ondergrond": "europa", "markeer": [{ "soort": "land", "lat": 52.2, "lon": 5.3 }] } }
          ]
        },
        {
          "niveau": 2,
          "oefenvorm": "getal",
          "vragen": [
            { "vraag": "Hoeveel wielen hebben 2 fietsen samen?", "antwoord": 4 },
            { "vraag": "Hoeveel wielen hebben 3 fietsen samen?", "antwoord": 6 },
            { "vraag": "Hoeveel wielen hebben 4 fietsen samen?", "antwoord": 8 },
            { "vraag": "Hoeveel wielen hebben 5 fietsen samen?", "antwoord": 10 },
            { "vraag": "Hoeveel wielen hebben 6 fietsen samen?", "antwoord": 12 }
          ]
        }
      ]
    }
  ],
  "toetsen": [
    { "naam": "Toets voorrang", "soort": "leerdoelen", "onderdelen": [{ "leerdoel": "Voorrang", "naam": "Voorrang", "aantal": 5 }] }
  ]
}
```

## Leerdoel

`naam` (uniek in de module, hoogstens 200 tekens), `vak`, `niveaus` (verplicht); `beschrijving`, `leerlijnCode`, `uitleg` en `allesOefenen` (optioneel; standaard aan: kinderen kunnen alle woorden of vragen blijven oefenen, `false` zet het uit).

Toegestane waarden voor `vak`:

- `aardrijkskunde`: Aardrijkskunde
- `engels`: Engels
- `geschiedenis`: Geschiedenis
- `natuur_en_techniek`: Natuur en techniek
- `nederlands`: Nederlands
- `rekenen_wiskunde`: Rekenen wiskunde
- `verkeer`: Verkeer

`leerlijnCode` is het leerdoel uit de leerlijn waar dit bij past. Het veld is optioneel; gebruik het alleen met een code uit het aparte
bestand met leerlijncodes, als de maker je dat geeft.

## Niveau

`niveau` (1, 2 of 3; elk hoogstens één keer) en `oefenvorm` zijn verplicht.
Optioneel: `beschrijving`, `volledigKennen` (het kind moet elke vraag kennen; niet op een woordenlijst), `hoofdlettergevoelig` (alleen bij `invullen`),
`voorlezen` en `tweedePoging` (standaard aan), `goedTekst` en `foutTekst` (niet op een woordenlijst).
Daarnaast `vragen` (hoogstens 500), `leesteksten` (alleen bij `meerkeuze`), of bij een woordenlijst `woordenlijst`, `categoriecodes` en `kentTotEnMet`.

## Oefenvormen

Toegestane waarden voor `oefenvorm`, met de velden van een vraag naast `vraag`:

| Oefenvorm | Wat het kind doet | Velden |
|---|---|---|
| `meerkeuze` | Eén antwoord kiezen | `antwoord`, `keuzes` (minstens 2, zonder dubbele, met het antwoord erin) |
| `meerdere-goed` | Alle goede antwoorden kiezen | `antwoorden`, `keuzes` (minstens 2, met de antwoorden erin) |
| `juist-onjuist` | Een bewering beoordelen | `antwoord`: `Juist` of `Onjuist` |
| `invullen` | Tekst typen | `antwoord`, optioneel `ookGoed` (lijst) |
| `getal` | Een getal invullen | `antwoord` (getal) |
| `koppelen` | Links aan rechts koppelen | `paren` (minstens 2): `[{ "links": "hond", "rechts": "dog" }]` |
| `volgorde` | In de goede volgorde zetten | `volgorde` (lijst in de goede volgorde, minstens 2) |
| `woorden-aanwijzen` | Woorden in een zin aantikken | `tekst`, met de goede woorden tussen haken: `[Morgen] gaat opa weg.` |
| `getallenlijn` | Een punt op de lijn kiezen | `van`, `tot`, `stap`, `antwoord` (op een stap, hoogstens 1000 stappen), optioneel `getalElke` |
| `klok-zetten` | De wijzers zetten | `antwoord` (`3:30`, uren 1 tot en met 12), optioneel `begintijd` en `minutenstap` |
| `kaart-aanwijzen` | Een stip op de kaart aantikken | `ondergrond`, `stippen`, `antwoord` |
| `woordenlijst-herkennen` | Kiezen welk woord goed is geschreven (categorieën nodig) | geen vragen, zie Woordenlijsten |
| `woordenlijst-categorie` | De categorie van een woord kiezen (categorieën nodig) | geen vragen, zie Woordenlijsten |
| `woordenlijst-dictee` | Het woord horen en schrijven | geen vragen, zie Woordenlijsten |
| `woordenlijst-dictee-categorieen` | Het woord schrijven en de categorieën kiezen (categorieën nodig) | geen vragen, zie Woordenlijsten |
| `woordenlijst-zinnen` | Een zin horen en schrijven | geen vragen, zie Woordenlijsten |
| `woordenlijst-werkwoorden` | Een werkwoordsvorm schrijven | geen vragen, zie Woordenlijsten |

Bij elke vraag mag ook: `uitleg` (tekst na een fout antwoord), `hints` (lijst, hoogstens 3; het kind krijgt ze een voor een), en behalve bij `kaart-aanwijzen` `weergave`.
Bij `meerkeuze`, `getal` en `invullen` ook `letOp`: `[{ "antwoord": "15", "tekst": "..." }]`, een eigen tekst bij een fout antwoord. Bij `meerkeuze` ook `vasteVolgorde` (true).

**Leesblokken**: meerdere vragen bij één tekst. Gebruik bij `meerkeuze` in plaats van `vragen`: `"leesteksten": [{ "tekst": "...", "vragen": [ ... ] }]`.

## Weergaven

Een vraag heeft hoogstens één `weergave`, met `soort`:

| Soort | Velden |
|---|---|
| `tekst` | `tekst` |
| `afbeelding` | `afbeelding`: `"Beeldbank/naam"`, uit een beeldbank in het bestand |
| `tabel` | `kop` (optioneel), `rijen`; elke rij even lang, geen ; of \| in een cel |
| `staafdiagram` | `staven`: `[{ "naam": "ma", "waarde": 3 }]` (hoogstens 12), optioneel `asBegin` |
| `lijngrafiek` | Eén lijn: `punten`: `[{ "naam": "jan", "waarde": 3 }]`. Meerdere: `lijnen` (namen) en `punten`: `[{ "naam": "jan", "waarden": [3, 5] }]`. Optioneel `asBegin` |
| `cirkeldiagram` | `delen`: `[{ "naam": "rood", "waarde": 3 }]`, waarden boven 0 |
| `vormen` | `vormen`: `driehoek`, `vierkant`, `rechthoek`, `cirkel`, `vijfhoek`, `zeshoek`, `ster`, `ruit` |
| `tienveld` | `aantal` (0 tot en met 100) |
| `turven` | `aantal` (1 tot en met 60) |
| `klok` | `tijd`: `"3:30"` |
| `hoek` | `graden`, optioneel `gradenboog` (true), `vanaf` (`rechts` of `links`, bij een gradenboog) of `draaiing` (zonder gradenboog) |
| `kaart` | `ondergrond` en `markeer`, optioneel `uitsnede`, zie hieronder |
| `geld` | `stukken`: `["€20", "€2", "50 cent"]`; munten 1 cent tot en met €2, biljetten €5 tot en met €100 |
| `liniaal` | `tot` (cm, 1 tot en met 30), `lengte` van het potlood (ook 7.5), optioneel `begin` |
| `maatbeker` | `max`, `stap`, `inhoud` (ml); hoogstens 20 stappen |
| `weegschaal` | `max`, `stap`, `gewicht` (gram); hoogstens 20 stappen |
| `thermometer` | `min`, `max` (hoogstens 60 uit elkaar), `temperatuur` |
| `kalender` | `jaar`, `maand`, optioneel `dagen` (geel) |
| `rekenrek` | `boven`, `onder`: kralen links, 0 tot en met 10 |
| `getallenlijn` | `van`, `tot`, `stap`, optioneel `tussen` (korte streepjes) en `pijl`; of een lege lijn: `sprongen` (`[27, 30, 40, 45]`) met optioneel `vraag` |
| `blokken` | `honderdtallen`, `tientallen`, `eenheden` |
| `breuk` | `vorm` `cirkel` of `strook` met `delen` en `gekleurd`; of `reep` met `rijen`, `kolommen` en `opgegeten` |
| `rooster` | `kolommen` (tot 10), `rijen` (tot 8), optioneel `assen` (`letters` of `geen`) en `plaatjes`: `[{ "plaatje": "boom", "vak": "B2" }]` |
| `bouwsel` | `hoogtes`: rijen van achter naar voor, `[[1, 2], [0, 3]]` |
| `aanzicht` | `hoogtes`: `[1, 2, 3]` |
| `figuur` | `vorm`: `kubus`, `balk`, `cilinder`, `piramide`, `bol`, `kegel` |
| `uitslag` | `vlakken`: `[[1, 0], [0, 1], [1, 1]]` (kolom, rij), optioneel `getallen` (één per vlak) |
| `beeldgrafiek` | `rijen`: `[{ "naam": "ma", "waarde": 6 }]`, `per` (één appel), optioneel `wat` |
| `plaatjes` | `plaatjes`: `["appel", "peer"]` (een rij), met `aantal` één plaatje zo vaak (`["appel"]`, `7`); of `groepjes`: `[{ "plaatje": "appel", "aantal": 4 }]`. Hoogstens 30 |

Een plaatje (`plaatjes`, `rooster`) kies je uit de plaatjesbank van de app: aap, aardappel, aardbei, ananas, appel, auto, baby, bad, badpak, bal, ballon, banaan, bank, bankgebouw, bed, beek, beer, bel, berg, bezem, bij, blad, bliksem, bloem, boek, boeket, boom, boot, bord, boterham, bouwkraan, brand, brandweerauto, brief, brievenbus, bril, broek, brood, brug, bureau, bus, bushalte, cactus, cadeau, camera, cavia, chocola, circustent, citroen, cocon, cola, computer, computermuis, cowboy, deur, dinosaurus, draak, drank, druif, duikbril, duim, eend, eenhoorn, ei, emmer, envelop, fiets, fles, fontein, geit, gieter, giraf, gitaar, gracht, gras, hamer, hand, handdoek, handschoen, hart, heks, helikopter, herfst, hert, hond, horloge, houtblok, huis, hut, ijs, ijsbeer, ijsblokje, jas, kaars, kaartje, kaas, kangoeroe, kast, kasteel, kat, kerk, kers, kerstboom, kiemplantje, kikker, kind, kip, klok, klokhuis, knie, knuffelbeer, koe, koekenpan, koekje, koffer, kok, kom, konijn, koning, kopje, kortebroek, kraan, krab, krant, kreeft, krokodil, kroon, kuiken, kwast, laars, ladder, lamp, leeuw, lepel, liniaal, maan, medaille, melk, mes, microfoon, moersleutel, muis, munt, muur, muzieknoot, neus, noot, onweer, oog, oor, paard, palet, palmboom, pannenkoek, papier, paraplu, parkbank, pauw, peer, pen, pet, piano, pinda, pizza, plank, plant, plas, pleister, politie, pompoen, pop, potlood, prins, pyjama, raam, raket, regen, regenboog, reus, reuzenrad, ring, robot, roos, rugzak, rups, schaap, schaar, schelp, schilderij, schip, schoen, school, schrift, schroef, sinaasappel, sjaal, slak, slang, sleutel, slinger, slot, slurf, sneeuw, sneeuwbal, sneeuwpop, snoep, sok, speeltuin, spelcomputer, spiegel, spin, spons, station, stekker, ster, stift, stoel, storm, straat, strand, strik, taart, tand, tandenborstel, tas, taxi, telefoon, televisie, tent, theater, thee, thermometer, tijger, tomaat, tong, touw, tram, trein, trom, tulp, ui, uil, vaas, varken, verkeerslicht, vijver, vink, vis, vlag, vlieger, vliegtuig, vlinder, voet, voetbalschoen, vork, vos, vuur, watermeloen, wiel, winkel, wolf, wolk, worm, worst, wortel, zaadje, zaklamp, zebra, zebrapad, zee, zeehond, ziekenhuis, zon, zonnebloem, zonnebril, zonsopgang, zwaan, zwembad. Een ander plaatje kan alleen via een eigen beeldbank (`afbeelding`).

## Kaarten

Kies een `ondergrond` uit de lijst en wijs met coördinaten aan: `"markeer": [{ "soort": "land", "lat": 46.8, "lon": 8.2 }]`.
`soort` is `plaats` (een stip op de coördinaat), `land`, `provincie` (alleen op de kaart van één land), `gebied` (alleen op `NL`), `rivier`, `meer` of `zee`.
Bij een land, provincie, gebied, meer of zee kies je een punt midden in het gebied, niet bij de rand of de kust. Bij een rivier een punt op de rivier, niet bij een samenvloeiing.
Op de kaart staan alleen de grotere rivieren en meren; een kleinere rivier kan alleen als `plaats`.
De kaart `NL` is gedetailleerd: met het Markermeer, de Waal, de Nederrijn, de grote kanalen en de gebieden Twente, Achterhoek, Veluwe, Biesbosch, Zuid-Limburg, Zeeuws-Vlaanderen en Kop van Noord-Holland. Een streek zonder vaste grens (zoals de Randstad) vraag je als `plaats`.
Inzoomen doe je met `uitsnede`: `[zuid, west, noord, oost]` in graden, bijvoorbeeld `[51.7, 4.95, 52.85, 7.1]` voor Oost-Nederland. Op `NL` kan dat tot ongeveer één provincie, op de andere ondergronden tot een derde van de breedte. Alles wat je aanwijst, ligt in de uitsnede. Een te smalle of platte uitsnede vult de app aan tot hij op een telefoon past.
Bij `kaart-aanwijzen` geef je `ondergrond`, `stippen` (`[{ "naam": "Parijs", "lat": 48.86, "lon": 2.35 }]`, minstens 2), `antwoord` (de naam van de goede stip) en eventueel `uitsnede`. Stippen die op een telefoon te dicht bij elkaar liggen, worden geweigerd: kies dan een kleinere uitsnede of minder stippen die dicht bij elkaar liggen.
Controleer elke coördinaat. Een coördinaat die in het verkeerde land ligt, valt de app niet op.

Toegestane waarden voor `ondergrond`:

- wereld: `wereld` (De hele wereld)
- werelddeel: `afrika` (Afrika), `azie` (Azië), `europa` (Europa), `noord-amerika` (Noord-Amerika), `oceanie` (Oceanië), `zuid-amerika` (Zuid-Amerika)
- groep: `benelux` (Benelux), `britse-eilanden` (Britse Eilanden), `middellandse-zee` (Landen rond de Middellandse Zee), `midden-amerika-caribisch` (Midden-Amerika en het Caribisch gebied), `midden-oosten` (Midden-Oosten), `scandinavie` (Scandinavië)
- land: `AF` (Afghanistan), `AL` (Albanië), `DZ` (Algerije), `AS` (Amerikaans-Samoa), `VI` (Amerikaanse Maagdeneilanden), `AD` (Andorra), `AO` (Angola), `AI` (Anguilla), `AQ` (Antarctica), `AG` (Antigua en Barbuda), `AR` (Argentinië), `AM` (Armenië), `AW` (Aruba), `AU` (Australië), `AZ` (Azerbeidzjan), `BS` (Bahama's), `BH` (Bahrein), `BD` (Bangladesh), `BB` (Barbados), `BE` (België), `BZ` (Belize), `BJ` (Benin), `BM` (Bermuda), `BT` (Bhutan), `BO` (Bolivia), `BA` (Bosnië en Herzegovina), `BW` (Botswana), `BR` (Brazilië), `IO` (Brits Indische Oceaanterritorium), `VG` (Britse Maagdeneilanden), `BN` (Brunei), `BG` (Bulgarije), `BF` (Burkina Faso), `BI` (Burundi), `KH` (Cambodja), `CA` (Canada), `CF` (Centraal-Afrikaanse Republiek), `CL` (Chili), `CO` (Colombia), `KM` (Comoren), `CG` (Congo-Brazzaville), `CD` (Congo-Kinshasa), `CK` (Cookeilanden), `CR` (Costa Rica), `CU` (Cuba), `CW` (Curaçao), `CY` (Cyprus), `DK` (Denemarken), `DJ` (Djibouti), `DM` (Dominica), `DO` (Dominicaanse Republiek), `DE` (Duitsland), `EC` (Ecuador), `EG` (Egypte), `SV` (El Salvador), `GQ` (Equatoriaal-Guinea), `ER` (Eritrea), `EE` (Estland), `ET` (Ethiopië), `FO` (Faeröer), `FK` (Falklandeilanden), `FJ` (Fiji), `PH` (Filipijnen), `FI` (Finland), `FR` (Frankrijk), `PF` (Frans-Polynesië), `TF` (Franse Zuidelijke Gebieden), `GA` (Gabon), `GM` (Gambia), `GE` (Georgië), `GH` (Ghana), `GI` (Gibraltar), `GD` (Grenada), `GR` (Griekenland), `GL` (Groenland), `GU` (Guam), `GT` (Guatemala), `GG` (Guernsey), `GN` (Guinee), `GW` (Guinee-Bissau), `GY` (Guyana), `HT` (Haïti), `HM` (Heard en McDonaldeilanden), `HN` (Honduras), `HU` (Hongarije), `HK` (Hongkong), `IS` (IJsland), `IE` (Ierland), `IN` (India), `ID` (Indonesië), `IQ` (Irak), `IR` (Iran), `IL` (Israël), `IT` (Italië), `CI` (Ivoorkust), `JM` (Jamaica), `JP` (Japan), `YE` (Jemen), `JE` (Jersey), `JO` (Jordanië), `KY` (Kaaimaneilanden), `CV` (Kaapverdië), `CM` (Kameroen), `KZ` (Kazachstan), `KE` (Kenia), `KG` (Kirgizië), `KI` (Kiribati), `UM` (Kleine afgelegen eilanden van de Verenigde Staten), `KW` (Koeweit), `XK` (Kosovo), `HR` (Kroatië), `LA` (Laos), `LS` (Lesotho), `LV` (Letland), `LB` (Libanon), `LR` (Liberia), `LY` (Libië), `LI` (Liechtenstein), `LT` (Litouwen), `LU` (Luxemburg), `MO` (Macau), `MG` (Madagaskar), `MW` (Malawi), `MV` (Maldiven), `MY` (Maleisië), `ML` (Mali), `MT` (Malta), `IM` (Man), `MA` (Marokko), `MH` (Marshalleilanden), `MR` (Mauritanië), `MU` (Mauritius), `MX` (Mexico), `FM` (Micronesia), `MD` (Moldavië), `MC` (Monaco), `MN` (Mongolië), `ME` (Montenegro), `MS` (Montserrat), `MZ` (Mozambique), `MM` (Myanmar), `NA` (Namibië), `NR` (Nauru), `NL` (Nederland), `NP` (Nepal), `NI` (Nicaragua), `NC` (Nieuw-Caledonië), `NZ` (Nieuw-Zeeland), `NE` (Niger), `NG` (Nigeria), `NU` (Niue), `KP` (Noord-Korea), `MK` (Noord-Macedonië), `MP` (Noordelijke Marianen), `NO` (Noorwegen), `NF` (Norfolk), `UG` (Oeganda), `UA` (Oekraïne), `UZ` (Oezbekistan), `OM` (Oman), `TL` (Oost-Timor), `AT` (Oostenrijk), `PK` (Pakistan), `PW` (Palau), `PS` (Palestina), `PA` (Panama), `PG` (Papoea-Nieuw-Guinea), `PY` (Paraguay), `PE` (Peru), `PN` (Pitcairneilanden), `PL` (Polen), `PT` (Portugal), `PR` (Puerto Rico), `QA` (Qatar), `RO` (Roemenië), `RU` (Rusland), `RW` (Rwanda), `KN` (Saint Kitts en Nevis), `LC` (Saint Lucia), `VC` (Saint Vincent en de Grenadines), `BL` (Saint-Barthélemy), `PM` (Saint-Pierre en Miquelon), `SB` (Salomonseilanden), `WS` (Samoa), `SM` (San Marino), `ST` (Sao Tomé en Principe), `SA` (Saoedi-Arabië), `SN` (Senegal), `RS` (Servië), `SC` (Seychellen), `SL` (Sierra Leone), `SG` (Singapore), `SX` (Sint Maarten), `SH` (Sint-Helena), `MF` (Sint-Maarten), `SI` (Slovenië), `SK` (Slowakije), `SD` (Soedan), `SO` (Somalië), `ES` (Spanje), `LK` (Sri Lanka), `SR` (Suriname), `SZ` (Swaziland), `SY` (Syrië), `TJ` (Tadzjikistan), `TW` (Taiwan), `TZ` (Tanzania), `TH` (Thailand), `TG` (Togo), `TO` (Tonga), `TT` (Trinidad en Tobago), `TD` (Tsjaad), `CZ` (Tsjechië), `TN` (Tunesië), `TR` (Turkije), `TM` (Turkmenistan), `TC` (Turks- en Caicoseilanden), `TV` (Tuvalu), `UY` (Uruguay), `VU` (Vanuatu), `VA` (Vaticaanstad), `VE` (Venezuela), `GB` (Verenigd Koninkrijk), `AE` (Verenigde Arabische Emiraten), `US` (Verenigde Staten van Amerika), `VN` (Vietnam), `CN` (Volksrepubliek China), `WF` (Wallis en Futuna), `BY` (Wit-Rusland), `ZM` (Zambia), `ZW` (Zimbabwe), `ZA` (Zuid-Afrika), `GS` (Zuid-Georgia en de Zuidelijke Sandwicheilanden), `KR` (Zuid-Korea), `SS` (Zuid-Soedan), `SE` (Zweden), `CH` (Zwitserland), `AX` (Åland)

## Uitleg

`"uitleg": { "kaarten": [ ... ] }`, hoogstens 8 kaarten die het kind ziet voordat het begint. `soort` is `regel` (`tekst`), `voorbeeld` (`tekst`, `stappen`) of `proberen`
(`vraag`, `oefenvorm`: `meerkeuze`, `getal` of `invullen`, `antwoord`, bij meerkeuze `keuzes`, optioneel `uitleg` en `weergave`, geen plaatje).

## Woordenlijsten

Een `indeling` heeft `naam` en `categorieen`: `[{ "code": "1", "naam": "...", "regel": "...", "nummer": 1, "hoortBij": "...", "groep": 4, "maand": 1 }]`; alleen `code` en `naam` zijn verplicht.
Een `woordenlijst` heeft `naam`, `indeling` (de naam van een indeling uit het bestand), optioneel `groep`, en `woorden`, `werkwoorden` en `zinnen`.
Een woord: `woord`, optioneel `categoriecodes`, `dictee` (true), `zin`, `delen` en `klankgroepen` (met streepjes, bijvoorbeeld `zak-lamp`). Een woord staat maar één keer in de lijst.
Een werkwoord: `vormen` (`["vinden", "vond", "gevonden"]`, of alleen het hele werkwoord; de app vult de vormen dan aan). Een zin is tekst.
Op een niveau met een woordenlijst noem je `woordenlijst`, `categoriecodes` (leeg: alle woorden) en `kentTotEnMet` (de laatste categorie die het kind al kent).

## Toetsen

`naam` en `soort` zijn verplicht; optioneel `vak`, `tijdMinuten` (5 tot en met 120) en `voldoendePercentage` (1 tot en met 100).
Soort `leerdoelen`: `onderdelen`: `[{ "leerdoel": "naam uit het bestand", "naam": "...", "niveau": 1, "aantal": 10 }]` (of `leerlijnCode` in plaats van `leerdoel`), optioneel `doorElkaar` en `maaktBeheerst`.
Soort `woordenlijst`: `woordenlijst`, `categoriecodes`, optioneel `nieuweCategoriecodes`, `dicteeVragen` en `categorieVragen`.
