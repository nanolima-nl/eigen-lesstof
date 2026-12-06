# Eigen lesstof maken voor Stofferblik

Handleiding, voorbeelden en JSON Schema voor **eigen lesstof** in [Stofferblik](https://www.stofferblik.nl/), de oefenapp voor
groep 3 tot en met 8. Ouders en leraren maken daarmee hun eigen oefeningen: leerdoelen met vragen, woordenlijsten voor spelling,
uitleg vooraf en toetsen.

**Lees de handleiding: https://nanolima-nl.github.io/eigen-lesstof/**

## Wat staat hier

| Map | Inhoud |
|---|---|
| [`voorbeelden/`](voorbeelden/) | Kant-en-klare modules om te importeren: tafels, spelling, Engels, topografie, en een bestand met alle oefenvormen |
| [`schema/`](schema/) | `nano-pakket.schema.json`, het JSON Schema van het pakketformaat (draft 2020-12) |
| [`instructie/`](instructie/) | De instructie voor je eigen AI-hulp en de lijst met leerlijncodes |
| [`site/`](site/) | De bron van de handleiding (Astro Starlight) |

## Snel beginnen

1. Download een bestand uit [`voorbeelden/`](voorbeelden/).
2. Log in op [app.stofferblik.nl](https://app.stofferblik.nl/login) en ga naar **Lesstof** (ouder) of **Eigen lesstof** (leraar).
3. Kies **Importeren**.

Zet bovenaan je eigen pakket `"$schema": "https://nanolima-nl.github.io/eigen-lesstof/schema/nano-pakket.schema.json"`, dan
controleert je editor het terwijl je typt.

## Hoe deze repository wordt bijgewerkt

`schema/`, `instructie/` en `voorbeelden/` worden gemaakt uit de code van de app, met dezelfde regels als de import. De
voorbeelden gaan daar bij elke wijziging door de echte import. Pas deze mappen dus niet met de hand aan. De handleiding in `site/`
is handwerk; bij elke push controleert een workflow alle voorbeelden en JSON-fragmenten tegen het schema en zoekt dode links.

Lokaal bekijken:

```bash
cd site
npm install
npm run dev
```

## Licentie

De tekst van de handleiding valt onder [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.nl): overnemen mag, met een
vermelding van de bron en een link naar deze handleiding. De voorbeelden, het schema en de instructie vallen onder
[CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.nl). Zie [LICENSE](LICENSE).

Stofferblik is een product van Nanolima.
