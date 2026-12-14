# storchart.github.io

Lesmateriaal natuurkunde (Walburg College): escape rooms, De Beklimming en Individueel oefenen.

| Onderdeel | Map |
|---|---|
| Startpagina | `index.html` |
| Gedeelde code (onderdelenlijst, Firebase, docentmodus) | `gedeeld/` |
| Escape rooms | `escaperooms/` |
| De Beklimming | `beklimming/` |
| Individueel oefenen | `oefenen/` |
| Docentendashboard en netwerktest | `docent/` |
| Sjabloon voor een nieuw onderdeel | `_sjabloon/` |
| Firebase-regels | `firebase-regels.json` |

Iets toevoegen of verbergen op de startpagina: pas alleen `gedeeld/onderdelen.js` aan.
Alle afspraken en stappenplannen: zie [`STRUCTUUR.md`](STRUCTUUR.md).

Scores en voortgang staan in Firebase (project `storchart-escaperoom`, Europa). Er worden alleen bijnamen, teamnamen en leerlingcodes opgeslagen; leerlingnamen staan niet in Firebase (de docent koppelt codes aan namen met een eigen lijst die alleen in de browser wordt ingelezen).
