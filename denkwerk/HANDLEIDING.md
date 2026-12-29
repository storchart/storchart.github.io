# Denkwerk – handleiding

Uitdaging voor sterke leerlingen: met wiskunde ontdekken waar natuurkundeformules vandaan komen. Ingedeeld per **wiskundig gereedschap** (thema), niet per hoofdstuk.

## Bestanden

- `index.html`: de pagina (inloggen, thema's, opgaven, opslag, grafieken en tekeningen)
- `formule.js`: leest formules die de leerling typt, toont ze netjes en vergelijkt ze (24 willekeurige punten)
- `opgaven/<thema>.js`: één bestand per thema (nu `afgeleide.js` en `integraal.js`, elk 6 opgaven)

## Nieuwe opgave

Voeg een blok toe aan `opgaven` in het themabestand. **Id's nooit hernoemen en geen stappen tussenvoegen of weghalen** bij bestaande opgaven: daar hangt de voortgang aan.

| Veld | Betekenis |
|---|---|
| `id`, `titel` | id begint met `afg-` of `int-` |
| `wis`, `nat` | welke wiskunde nodig is, en bij welk hoofdstuk het hoort |
| `intro`, `vraag` | de situatie (HTML) en de hoofdvraag |
| `fig` | grafiek: `x`, `y` (bereik), `xl`, `yl`, `f`, eventueel `vlak`, `lijn`, `punt`, `kaal` (geen getallen) |
| `vars` | variabelen die in een formule mogen: `{ Ri: { b: [1, 9], s: ['R', 'i'], ook: ['ri'] } }`; `b` = bereik voor het vergelijken, `s` = letter + index, `ook` = andere schrijfwijzen |
| `stappen` | 4 of 5 stappen, zie hieronder |

Stap: `soort` (`formule`, `getal` of `keuze`), `vraag`, `links` (wat vóór het invoervak staat), `antw`, `eh` (eenheid), `hints`, `uitw`, en `fout`: een lijst `[fout antwoord, uitleg]` voor veelgemaakte fouten. Bij `keuze` staat het **goede antwoord altijd als eerste** in `opties` (de site schudt). `fn` = extra knoppen (`sin`, `ln`, `√`, `e^`), `vars` = andere variabelen voor deze stap, `na` = grafiek na het antwoord, `tol` = ruimere marge bij een formule. Getallen: marge 2%.

In teksten: `$2*pi*A/T$` wordt een nette formule, `{{0|∞}}` een integraalteken met grenzen.

## Nieuw thema

Nieuw bestand in `opgaven/`, met een `<script src>` in `denkwerk/index.html` én in `oefenen/docent.html` (voor het dashboard). `proef` = proefje bij de inleiding (`raaklijn` of `strookjes`, zie `PROEF` in `index.html`).

## Voortgang

- Zelfde persoonlijke code als Oefenen; opslag in `oefenen/voortgang/<code>/denkwerk` (valt onder de bestaande Firebase-regels). `oefenen/index.html` laat die sleutel met rust (`EXTERN`).
- `{ laatst, opg: { <id>: { s0: { f: fout, h: hints, k: 1 zelf | 2 uitwerking bekeken }, …, klaar, t } } }`
- Zonder code: alleen op het apparaat (`localStorage`), niet zichtbaar in het dashboard.
- Docent: `oefenen/docent.html` › leerling › tabblad *Voortgang* › *Denkwerk*. *Voortgang wissen* wist ook Denkwerk.
- Actieve minuten van Denkwerk tellen niet mee in het weekoverzicht.
