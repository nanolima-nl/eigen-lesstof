# Tekenstijl van Stofferblik (optioneel)

Gebruik deze stijl alleen als je eigen plaatjes maakt voor een beeldbank in een pakket. Staat het plaatje al in de plaatjesbank
van de app (weergave `plaatjes` of `rooster`), kies dat dan: dat past altijd en hoeft niet in het bestand.

Zo past een eigen plaatje naast de tekeningen van de app. Kijk elk plaatje zelf na: een AI-hulp tekent niet altijd goed.

## In één zin

Vlakke, ronde vormen in heldere kleuren, zonder omlijning. Diepte komt van één donkerdere tint, en een lichte vlek linksboven
geeft glans.

## Vorm

- **Vlak.** Geen verlopen, geen vage schaduw, geen textuur en geen 3D-belichting.
- **Geen omlijning.** Vormen grenzen met kleur aan elkaar. Alleen een wit voorwerp krijgt een rand van 1,5 in `#e2e8f0`, anders
  verdwijnt het op een witte achtergrond.
- **Rond.** Rechthoeken hebben afgeronde hoeken. Lijnen eindigen rond (`stroke-linecap="round"`, `stroke-linejoin="round"`).
  Een scherpe punt alleen waar het voorwerp er een heeft: een oor, een potloodpunt, een dak.
- **Eenvoudig.** Hoogstens 5 kleuren en hoogstens 25 vormen per plaatje. Wat op 48 pixels niet meer te zien is, gaat eruit.
- **Drie tinten.** Elk vlak heeft een basiskleur, een donkerdere tint voor de onder- of achterkant en een lichte ovale vlek
  linksboven als glans. Het licht komt altijd van linksboven.
- **Lijnen alleen voor details**, zoals een mond of een naad, in `#1c1a2e` of in de donkerste tint, 2 tot 2,6 dik.

## Kader

- `viewBox="0 0 120 120"`. Rondom blijft 8 leeg; de langste kant van het voorwerp is 104 en het staat in het midden.
- Van voren of van opzij, zoals je het voorwerp het snelst herkent. Geen perspectief.
- Eén voorwerp per plaatje, zonder achtergrond. Een plek (een strand, een straat) mag een klein tafereel zijn in een afgeronde
  rechthoek.
- Een voorwerp dat staat, krijgt een ovale schaduw eronder: `fill="#1c1a2e" opacity="0.16"`, half zo breed als het voorwerp.
  Iets wat plat ligt of zweeft (een munt, een ster) niet.

## Dieren en mensen

- Een dier is een echt dier in zijn eigen vorm, met echte verhoudingen: geen grote babyogen. Ogen zijn ovaal in `#1c1a2e` met
  een wit puntje rechtsboven.
- Voorwerpen hebben geen gezicht.
- Mensen alleen als het woord om een mens vraagt. Rond hoofd, eenvoudig haar in één vorm, en wisselende huidskleuren.

## Kleuren

Gebruik alleen deze kleuren. Een reeks gaat van licht (glans) naar donker (schaduw).

| Reeks | Licht | Basis | Donker | Donkerst |
|---|---|---|---|---|
| Oranje | `#ffa564` | `#ff8a3d` | `#e8712a` | `#7c2d12` |
| Geel | `#ffe486` | `#ffc93c` | `#e0a800` | `#8a5a00` |
| Koraal | `#ffb4a3` | `#ff6b4a` | `#e0482b` | `#8a2412` |
| Roze | `#ffc2d9` | `#ff9ac1` | `#e88aac` | `#a3456b` |
| Paars | `#d4bffb` | `#8b7be8` | `#6f5fd6` | `#3d2f8a` |
| Blauw | `#93c5fd` | `#4c8dff` | `#2b56a3` | `#1e3a8a` |
| Turkoois | `#d7f3f7` | `#3fb6c8` | `#2f8fb3` | `#1d5f78` |
| Groen | `#9be0a6` | `#4cc46b` | `#2f9a52` | `#1f6b45` |
| Bruin | `#d9a877` | `#a0673a` | `#8a5a2b` | `#6b4422` |
| Zand | `#fff1d6` | `#ffe2a8` | `#e9c46a` | `#b8892f` |
| Grijs | `#f1f5f9` | `#c9ced6` | `#9aa3af` | `#4b5263` |
| Leisteen | `#4b5263` | `#2f3542` | `#263043` | `#1c1a2e` |

| Wat | Kleur |
|---|---|
| Inkt (ogen, mond, lijnen) | `#1c1a2e` |
| Wit en crème | `#ffffff`, `#fff4e8` |
| Rand op wit | `#e2e8f0` |
| Wangen (alleen bij vriendelijke dieren) | `#ff5a3c` met `opacity` 0,28 |
| Grondschaduw | `#1c1a2e` met `opacity` 0,16 |
| Huid (wisselen) | `#f6d2b8`, `#e0a882`, `#b97a52`, `#7a4a2e` |

Een voorwerp krijgt zijn echte kleur: een banaan is geel, een tomaat koraal. Is de kleur vrij (een bal, een auto), kies dan een
basiskleur uit de tabel.

## Geen tekst en niets van buiten

- Geen tekst in het plaatje: dat geeft bij een vraag vaak het antwoord weg.
- Geen `<text>`, `<image>`, scripts, verlopen (`linearGradient`, `radialGradient`), `filter` of verwijzingen naar buiten.
- Een plaatje is hoogstens een paar KB. In het pakket staat het als data-URI (`data:image/svg+xml;base64,...`) met een
  `altTekst`.

## Nakijken

Leg je plaatjes naast elkaar op 48 en op 96 pixels:

- Herken je het in een halve seconde?
- Laat het maar één ding zien?
- Valt het niet op als vreemde eend tussen de andere?
