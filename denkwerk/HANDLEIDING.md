# Denkwerk – handleiding

Uitdaging voor sterke leerlingen: met wiskunde ontdekken waar natuurkundeformules vandaan komen. Ingedeeld per **wiskundig gereedschap** (thema), niet per hoofdstuk.

## Bestanden

- `index.html`: de pagina (inloggen, thema's, opgaven, opslag, grafieken en tekeningen)
- `formule.js`: leest formules die de leerling typt, toont ze netjes en vergelijkt ze (24 willekeurige punten)
- `uitleg.js`: de wiskundige uitleg, één blok per vaardigheid (machten, sinus en cosinus, kettingregel, …)
- `tekeningen.js`: tekeningen en verstelbare grafieken bij de uitleg (ringen, bad, productregel, …)
- `lessen/gereedschap.js`: hulpfuncties voor de lessen (`tabel`, `keuze`, `getal`, `formule`, `deel`, `koppel`)
- `lessen/<thema>.js`: de leerroute per thema (introductie, instaptest, lessen, naslag)
- `oefenen/<thema>.js`: extra oefenen aan het einde van een les, met `oefenen/gereedschap.js`
- `opgaven/<thema>.js`: één bestand per thema (`afgeleide.js`, `integraal.js`, `logaritme.js`, `differentiaalvergelijking.js`, `complex.js` en `fourier.js`, elk 6 opgaven)

**Na elke wijziging in `index.html`, `formule.js`, `uitleg.js`, `tekeningen.js`, `opgaven/`, `lessen/` of `oefenen/`:** hoog in `index.html` het nummer achter `?v=` op (bij alle scripts hetzelfde). Anders combineert de browser tot 10 minuten de nieuwe pagina met oude bestanden en werkt er iets niet (29 dec 2026: de uitlegknop deed niets). De pagina vergelijkt dit nummer bij het openen met de server en laadt één keer opnieuw als de browser een oude versie toonde (gebeurt bijvoorbeeld na een herstart van Chrome). Is de leerling dan al bezig, dan gebeurt dat pas de volgende keer.

## Leerroute (zelfstandig doorwerken)

Alle zes de thema's hebben dezelfde indeling (akkoord Sjoerd, 30 dec 2026). Uitgangspunt: de leerling heeft de stof nog **niet** gehad en kan nog niet differentiëren. Aanbevolen volgorde: Afgeleide, Logaritmes, Integraal, Differentiaalvergelijkingen, Complexe getallen, Fourier; Logaritmes kan ook los. Fourier: les 1 t/m 4 kunnen zonder voorkennis van andere thema's, les 5 gebruikt Integraal en les 6 en 7 Complexe getallen. Complexe getallen bouwt op `dvl-3` (e-macht) en `dvl-7` (trilling).

Laadvolgorde in `denkwerk/index.html` én `oefenen/docent.html`: alle opgavenbestanden (bepalen de volgorde van de thema's), `lessen/gereedschap.js`, `lessen/differentiaalvergelijking.js` (bevat gedeelde lessen), daarna afgeleide, logaritme, integraal, complex en fourier. Elk lesbestand sluit af met `LES.koppel(th, hulp)`; `hulp` zet de extra velden op bestaande opgaven.

**Gedeelde lessen:** `LES.deel('dvl-1')` zet een les uit een ander thema in de lijst. De voortgang hangt aan het les-id, dus één keer doen telt overal. `van` = het thema waar de les vandaan komt; in een ander thema is het adres `#<thema>/<les-id>`. Nu gedeeld: `dvl-1` (afgeleide), `dvl-3` (e-macht) en `afl-exp` (halveren en verdubbelen). Verwijs in een gedeelde les nooit naar een lesnummer: dat verschilt per thema.

- `th.start`: zin over de benodigde voorkennis

- `th.inleiding`, `th.voorbeeld`, `th.proeftekst`: introductie, uitgewerkt voorbeeld en tekst bij het proefje
- `th.test`: instaptest, één meerkeuzevraag per les (`les` = id), één poging; `k` 1 = goed, 3 = fout of weet ik niet
- `th.lessen`: `id`, `titel`, `sub`, `doel`, `kort` (samenvatting), `stappen` = vragen zoals bij een opgave, met `voor` (uitleg erboven) en `vfig` (grafiek daarbij). Alles is meteen leesbaar; vragen staan los van elkaar. Gebruik per les één situatie voor de uitleg en maak die af; stel daarna de vragen over een andere situatie, met `oefen` (inleiding in een eigen vak vlak voor de vraag). Lastige uitleg in kleine stappen: `delen` naast `voor` (zie `dvl-5`), een lijst die met *Volgende stap* één voor één verschijnt. Een deel is HTML of `{ tekst, vfig, proef, vraag, opties, hint, uitw }`; `proef` is een naam uit `PROEF` (bijv. `grondtal`), `vraag` een tussenvraag die niet meetelt (goede optie eerst). Een deel kan ook alle velden van een gewone vraag hebben (`soort`, `antw`, `fout`, `hints`, …) en `kop`. Het volgende deel komt pas na een antwoord of de bekeken uitwerking. Waar de leerling gebleven is, staat alleen op het apparaat (`denkwerk-delen:<code>` in `localStorage`)
- `th.naslag`: `plan` (stappenplan), `kaart` (formulekaart), `onderwerpen` (id's uit `uitleg.js`); opent met de knop *Naslag* rechtsonder
- extra bij een opgave: `lessen` (nodig vooraf), `natkort` (benodigde natuurkunde); per stap `klein` (tussenstappen; `kleinOpen` = meteen open), `nog` (controlevraag na een bekeken uitwerking), `zie` (onderwerp bij *Lees terug*)

Een bestaande opgave krijgt dus kleinere stappen via `klein`, nooit door stappen tussen te voegen. Opslag: `s1.c0`, `s1.c1` (tussenstappen) en `s1.n` (controlevraag), binnen de bestaande stap. Les-id's (`afl-`, `lgl-`, `itl-`, `dvl-`, `cpl-`) en `afg-test`, `log-test`, `int-test`, `dv-test`, `cp-test` nooit hernoemen.

## Extra oefenen
Aan het einde van een les staat het blok "Extra oefenen": steeds een nieuwe opgave met andere getallen. Drie niveaus: Basis (één stap), Toepassen (hele opgave), Uitdaging (terugredeneren, fout zoeken). Na 3 keer achter elkaar meteen goed volgt het advies om door te gaan. Elke 5e opgave is een herhaling uit een eerdere les van het thema. Het telt niet mee voor de les. Lessen zonder voorraad tonen het blok niet.

De sjablonen staan in `denkwerk/oefenen/`, één bestand per thema. Een gedeelde les heeft één voorraad, in het thema dat voorop staat. Opbouw: `les('<les-id>', { 1: [sjabloon, …], 2: […], 3: […] })`. Een sjabloon is een functie die een vraag teruggeeft:
- `getal(vraag, links, antw, eenheid, hints, uitw, fout, extra)`, `formule(vraag, links, antw, vars, hints, uitw, fout, extra)` of `keuze(vraag, opties, hints, uitw)` (goede optie vooraan).
- Trek getallen met `van(a, b, stap)` en `kies(…)`. Zet ze in de tekst met `n(x)` (komma, 3 cijfers) of `pm(x)` (+ 3 of − 3).
- Opmaak: `_x_` schuin, `^{…}` boven, `~{…}` onder, `**…**` vet. Het antwoord staat vet in de uitwerking.
- `fout: [[antwoord, melding], …]`: valt een fout antwoord bij toeval samen met het goede, dan wordt het vanzelf weggelaten.
- `ok`: het antwoord op een andere manier uitgerekend. Alleen voor de test, die elk sjabloon honderden keren narekent. Bij een complex antwoord een paar: `[re, im]`.

Geef per niveau minstens 2 echt verschillende vraagtypes, met een andere context dan in de les. Verwijs niet naar lesnummers.

## Nieuwe opgave

Voeg een blok toe aan `opgaven` in het themabestand. **Id's nooit hernoemen en geen stappen tussenvoegen of weghalen** bij bestaande opgaven: daar hangt de voortgang aan.

| Veld | Betekenis |
|---|---|
| `id`, `titel` | id begint met `afg-`, `int-`, `log-`, `dv-` of `cp-` |
| `wis`, `nat` | welke wiskunde nodig is, en bij welk hoofdstuk het hoort |
| `uitleg` | lijst vaardigheden uit `uitleg.js` voor de knop *Wiskundige uitleg*, in volgorde van gebruik |
| `intro`, `vraag` | de situatie (HTML) en de hoofdvraag |
| `fig` | grafiek: `x`, `y` (bereik), `xl`, `yl`, `f`, eventueel `vlak`, `lijn`, `punt`, `punten` (meetpunten), `kaal` (geen getallen), `vanaf` en `tot` (lijn loopt alleen hiertussen) |
| `vars` | variabelen die in een formule mogen: `{ Ri: { b: [1, 9], s: ['R', 'i'], ook: ['ri'] } }`; `b` = bereik voor het vergelijken, `s` = letter + index, `ook` = andere schrijfwijzen |
| `extra` | variabelen die alleen in de tekst staan (geen invoerknop), bijv. `{ v: {} }` |
| `stappen` | 4 of 5 stappen, zie hieronder |

Stap: `soort` (`formule`, `getal` of `keuze`), `vraag`, `links` (wat vóór het invoervak staat), `antw`, `eh` (eenheid), `hints`, `uitw`, en `fout`: een lijst `[fout antwoord, uitleg]` voor veelgemaakte fouten. Bij `keuze` staat het **goede antwoord altijd als eerste** in `opties` (de site schudt). `fn` = extra knoppen (`sin`, `ln`, `√`, `e^`), `vars` = andere variabelen voor deze stap, `na` = grafiek na het antwoord, `tol` = ruimere marge bij een formule. Getallen: marge 2%. Maak de foute opties ongeveer even lang als de goede (zie `oefenen/HANDLEIDING.md`).

**Complexe getallen:** zet `vars: { i: { im: true } }`; dan rekent `formule.js` complex en is `i` de imaginaire eenheid. Met `abi: true` bij de stap moet het antwoord uitgewerkt zijn tot a + bi; een goed maar niet uitgewerkt antwoord krijgt een melding en telt niet als fout. Een `vfig` met `pijlen: [{ z: [re, im], naam }]` en `r` (bereik) tekent het complexe vlak; ook `cirkel`, `boog`, `pad` en per pijl `van` (beginpunt), `hulp` en `streep`.

**Tekeningen** (30 dec 2026): elke tekening in `tekeningen.js` heeft een naam: `ringen`, `laagjes`, `rechthoek`, `snijlijn`, `logas`, `stapjes`, `bad`, `platslaan`, `spiraal`, `hr`, `hrstraal`, `rente`, `lnaf`, en voor Fourier `klank`, `klankspectrum`, `fase`, `blokgolf`, `product`, `truc`, `wikkel`, `pauze`, `piep`. Stilstaand in een lestekst: `<div data-fig="ringen"></div>`. Verstelbaar: `proef: 'snijlijn'` in een deel van `delen`, altijd met een korte kijkvraag (`vraag`, telt niet mee). Bij een vaardigheid in `uitleg.js`: `teken: 'snijlijn'` (stilstaand). Hooguit één of twee per les, direct bij de stap waar ze over gaan. Geen tekening bij puur rekenwerk.

**Geluid** (31 dec 2026, alleen bij Fourier): `speel(amplitudes, f0, duur)` in `tekeningen.js`. Klinkt alleen na een klik op een knop, zacht en hooguit 1,5 s. Nooit vanzelf laten afspelen.

**Losse verdieping:** `th.verdieping = { titel, tekst }` in een lesbestand geeft een dichtgeklapt vak onder de opgaven. Telt niet mee voor de voortgang. Nu alleen bij Fourier (Laplace); weghalen = dat blok schrappen.

Id's bij Fourier: lessen `frl-…`, opgaven `fr-…`, instaptest `fr-test`.

In teksten: `$2*pi*A/T$` wordt een nette formule, `{{0|∞}}` een integraalteken met grenzen.

## Wiskundige uitleg

Elke vaardigheid staat één keer in `uitleg.js` en wordt door meer opgaven gebruikt: `titel`, `kern` (de regel), `waarom` (waar de regel vandaan komt), `voorbeeld`, `let` (valkuil) en `zelf` (oefenvraag + antwoord). **Gebruik nooit een voorbeeld dat lijkt op een stap uit een opgave**, anders geeft de uitleg het antwoord weg. In formules mogen de letters uit `UV` (in `index.html`). Bij een nieuwe opgave: vul altijd `uitleg` in en controleer of elke gebruikte regel erbij staat.

## Nieuw thema

Nieuw bestand in `opgaven/`, met een `<script src>` in `denkwerk/index.html` én in `oefenen/docent.html` (voor het dashboard). Daarna een leerroute in `lessen/`, zie hierboven. `proef` = proefje bij de inleiding (`raaklijn`, `grondtal`, `strookjes`, `machtenvantien`, `richtingsveld` of `draaipijl`; in de lessen over complexe getallen ook `pijl`, `keer`, `euler`, `fasen` en `demping`, zie `PROEF` in `index.html`).

## Voortgang

- Zelfde persoonlijke code als Oefenen; opslag in `oefenen/voortgang/<code>/denkwerk` (valt onder de bestaande Firebase-regels). `oefenen/index.html` laat die sleutel met rust (`EXTERN`).
- `{ laatst, opg: { <id>: { s0: { f: fout, h: hints, k: 1 zelf | 2 uitwerking bekeken }, …, klaar, t } } }`
- Zonder code: alleen op het apparaat (`localStorage`), niet zichtbaar in het dashboard.
- Docent: `oefenen/docent.html` › leerling › tabblad *Voortgang* › *Denkwerk*. *Voortgang wissen* wist ook Denkwerk.
- Actieve minuten van Denkwerk tellen niet mee in het weekoverzicht.

Extra oefenen: `denkwerk/oef/<les-id> = { n1|n2|n3: {n, g, u}, t }`: per niveau het aantal gemaakt, meteen goed (één keer, zonder hint) en uitwerking bekeken. Het dashboard toont dit bij de leerling onder Voortgang.
