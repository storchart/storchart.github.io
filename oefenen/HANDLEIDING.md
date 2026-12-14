# Handleiding: nieuw hoofdstuk toevoegen aan Individueel oefenen

Lees dit bij de start van een nieuwe thread over Individueel oefenen. Keuzes en het waarom: zie `../KEUZES.md`. Mappen en algemene techniek: zie `../STRUCTUUR.md`.
*(Bijgewerkt 6 dec 2026 voor de nieuwe mappenstructuur: `oefenen.html` → `oefenen/index.html`, `oefenen-docent.html` → `oefenen/docent.html`, `oefenen-vragen/` → `oefenen/vragen/`.)*

Volledig afgewerkte voorbeelden: VWO 5 H8 (Energie), VWO 5 H9 (Elektrische velden), VWO 6 H14 (Astrofysica), HAVO 4 H2 (Elektriciteit), HAVO 4 H3 (Kracht en beweging), HAVO 4 H5 (Radioactiviteit), HAVO 4 H9 (Elektriciteit 2), HAVO 5 H10 (Straling en het menselijk lichaam), VWO 5 H10 (Magnetische velden), VWO 5 H11 (Atoomfysica), VWO 4 H2 (Elektriciteit), VWO 4 H1 (Beweging), VWO 4 H3 (Kracht en beweging), VWO 5 H12 (Medische beeldvorming) en HAVO 4 H1 (Beweging).

## 1. Wat het is

Leerlingen loggen in op `storchart.github.io/oefenen/` met een persoonlijke code van 6 tekens (bijv. K7Q-3MX) en oefenen in hun eigen tempo. De voortgang staat in Firebase, zodat ze later (ook op een ander apparaat) verder kunnen.
Menu na inloggen: niveau (HAVO / VWO) → hoofdstuk of Algemene vaardigheden → paragraaf → set.
De docent volgt alles in `oefenen/docent.html` (eigen wachtwoord): per klas, per leerling, per set, over dagen en weken. De keuzelijst "Paragraaf" groepeert zichzelf per niveau/hoofdstuk (afgeleid uit de sleutel).
De site kijkt alles zelf na: meerkeuze, tweetrapsvragen (antwoord + reden) en rekenvragen (getal + eenheid uit 4 + significante cijfers).

## 2. Bestanden en bronnen

| Wat | Waar (GitHub-map) |
|---|---|
| Leerlingpagina met de engine | `oefenen/index.html` |
| Docentendashboard | `oefenen/docent.html` |
| Vragenbestanden | `oefenen/vragen/*.js` |
| Firebase-instellingen | `gedeeld/firebase-config.js` (niet kopiëren) |

`beklimming/vragen/` hoort bij De Beklimming (ander spel), niet bij Individueel oefenen.

Bronnen voor de inhoud (OneDrive `Claude/Boeken/Documenten Polaris/`):
- vwo 4: `V4/PDF - Boek/V4 - Polaris Hfdst X ….pdf` (scan), uitwerkingen in `V4/Antwoorden/` (tekst), toetsen in `V4/Toetsen/Hfdst. X/`
- vwo 5: `V5/PDF - Boek/Hfdst 0X - ….pdf`, uitwerkingen in `V5/Antwoorden/`
- vwo 6: `V6/PDF - Boek/Hfdst 1X - ….pdf`, uitwerkingen in `V6/Uitwerkingen/`, werkbladen in `V6/Werkbladen/`
- havo: `H4/PDF - Boek/H4 - Polaris Hfdst X - ….pdf`, uitwerkingen in `H4/Uitwerkingen/`, toetsen in `H4/Toetsen/Hfdst. X/`
- havo H7–H11 staan in de map `H5/` (het H4-boek heeft alleen H1–H6): `H5/PDF - Boek/H5 - Polaris Hfdst 9 - Elektriciteit 2.pdf`, uitwerkingen `H5/Uitwerkingen/H5N Uitwerkingen H9 Elektriciteit.pdf`. Op de site staat H9 bij HAVO 4 (sleutel `h4h9`, gekozen door Sjoerd 8 dec 2026). H10 staat bij HAVO 5 (sleutel `h5h10`, boek `H5 - Polaris Hfdst 10`, toets met correctievoorschrift in `H5/Toetsen/`).
- **BiNaS:** `Bibliotheek/BiNaS/Binas-7e-editie.pdf` (gescand, 80 MB, alleen in de cloud). Inhoud op pdf-pagina 8. Gebruikt bij H10: 15A geluidssnelheid (p. 29), 19B uv-gebieden (p. 38–39), 25A medische isotopen (p. 47–53), 27D-3 weegfactoren w<sub>R</sub>/w<sub>T</sub> en dosislimieten, 28F halveringsdiktes.

De boek-pdf's zijn gescande pagina's: render als afbeelding (pdftoppm, ±100–110 dpi). De uitwerkingen-pdf heeft wel tekst. Een recursieve lijst van de hele Polaris-map is te groot: filter (bijv. op V6).

Firebase-paden: `oefenen/codes/<CODE>`, `oefenen/voortgang/<CODE>`, `oefenen/docent/<sha256-sleutel>`. **Een nieuw hoofdstuk vraagt geen wijziging van de Firebase-regels.**

## 3. Didactische opzet per paragraaf (vastgesteld met Sjoerd)

Vier sets, in deze volgorde:

1. **Theorie** (`id: 'theorie'`): 12–24 meerkeuzevragen die letterlijk uit de tekst te halen zijn (formules, eenheden, begrippen, symbolen). 3 fout binnen de laatste 5 → 4 minuten pauze met verwijzing naar de boekpagina's (staat in Firebase; herladen helpt niet).
2. **Rekenen – basis** (`id: 'basis'`): 5–10 sjablonen met willekeurige waarden: één formule invullen of omschrijven, zonder extra denkstap, wel omrekenen (g→kg, km/h→m/s, cm→m …).
3. **Leg uit** (`id: 'uitleg'`): 9–20 vragen: mix van tweetrapsvragen (alleen goed als antwoord én reden kloppen) en "wat gebeurt er als…"-vragen. Foute opties zijn echte misconcepties, met feedback per optie.
4. **Rekenen – gevorderd** (`id: 'gevorderd'`): 5–12 sjablonen met meerdere denkstappen, diagrammen (SVG) en tabellen.

Stof die alleen in de opgaven staat en niet in de theorietekst: **kort aan Sjoerd voorleggen.**

**Stofkeuzes van Sjoerd per hoofdstuk:**
- V6 H14: magnitudes weglaten; levensloop van sterren alleen in Leg uit en Rekenen – gevorderd (niet in de theorieset).
- H4 H2: energie per seconde (ΔE = UIt, geen vermogen), regelbare weerstand als spanningsdeler en weerstand bij 0 V via raaklijn erin; geleidbaarheid eruit; capaciteit in Ah/mAh én coulomb.
- H4 H3: havo-niveau zonder goniometrie; krachten samenstellen/ontbinden via constructie of Pythagoras bij loodrechte krachten.
- H4 H9 (Elektriciteit 2, 8 dec 2026): R<sub>tot</sub>-basissommen niet opnieuw (staan in H2 §2.4). §9.3 heeft geen formules in de theorie; rendement, R = ρl/A, kabelverlies (P = I²R) en energiedichtheid (tabel 9.17, waarden in de vraag) zitten wél in het rekenwerk; de windformule ½ρAv³ niet.
- H5 H10 (Straling en het menselijk lichaam, 9 dec 2026): **leerling zoekt BiNaS-waarden zelf op** (7e editie); de vraag noemt alleen de tabel (bijv. weegfactor w<sub>T</sub> in 27D-3, halveringsdikte in 28F, geluidssnelheid in 15A, halveringstijd in 25A). Halveringen: basis alleen hele aantallen, gevorderd ook (½)<sup>n</sup> met niet-gehele n. Stof die alleen in de opgaven staat zit wél in het rekenwerk: halveringsdikte/contrast, echo s = vt heen en terug, kwadratenwet, N = A·t. Het mAs-getal eruit.
- V5 H10 (Magnetische velden, 9 dec 2026): vier paragrafen (§10.1 Magneten, §10.2 Elektromagneten, §10.3 De lorentzkracht, §10.4 Inductie). BiNaS-waarden zoekt de leerling zelf op (7A μ₀ en <i>e</i>, 7B deeltjesmassa's, 8 dichtheid en soortelijke weerstand). Formules die alleen in de opgaven staan, zitten alleen in het rekenwerk en staan dan in de vraag: <i>B</i> = μ₀<i>I</i>/(2π<i>r</i>) en <i>B</i> = μ₀<i>NI</i>/<i>l</i> (§10.2), cirkelbaan <i>r</i> = <i>mv</i>/(<i>Bq</i>) en Hall-spanning <i>U</i> = <i>Bbv</i> (gevorderd §10.3), <i>U</i><sub>ind</sub> = <i>N</i>·ΔΦ/Δ<i>t</i> (gevorderd §10.4; theorie en Leg uit alleen 'evenredig met'). Bevestigd door Sjoerd (9 dec 2026).
- V5 H11 (Atoomfysica, 9 dec 2026): vier paragrafen (§11.1 Elektromagnetisch spectrum, §11.2 Wet van Wien, §11.3 Emissie- en absorptiespectra, §11.4 Atoommodel van Bohr). BiNaS-waarden zoekt de leerling zelf op (7A <i>c</i>, <i>h</i>, <i>e</i>, <i>k</i><sub>W</sub>, σ, <i>N</i><sub>A</sub>; 7B <i>m</i><sub>e</sub>; 19B spectrum; 21A waterstof; 21C ionisatie-energieën). Alleen in Rekenen – gevorderd, met de formule in de vraag: <i>I</i> = σ<i>T</i>⁴ (opg. 21) en <i>E</i><sub>n</sub> = −13,6/<i>n</i>² (opg. 43). De tralieformule sin α = λ/<i>d</i> (opg. 33) eruit. Energieniveauschema's zowel zoals in het boek (grondtoestand 0 eV) als zoals in BiNaS 21A (geïoniseerd 0 eV). Zichtbaar licht: 400–760 nm. Bevestigd door Sjoerd (9 dec 2026).
- V4 H2 (Elektriciteit, 9 dec 2026): vier paragrafen (§2.1 Spanning en stroomsterkte, incl. weerstand en wet van Ohm; §2.2 Weerstand, soorten + ρ; §2.3 Serie- en parallelschakelingen, incl. gemengd en sensorschakeling; §2.4 Elektriciteit in huis, incl. vermogen <i>P</i> = <i>E</i>/<i>t</i> = <i>UI</i>). Gebouwd uit de havo-bestanden H2 en H9 (`/mnt/project-files/v4h2/`), maar BiNaS-waarden zoekt de leerling zelf op (<i>e</i> in 7A, ρ in 8 metalen / 9 legeringen). Capaciteit (mAh/Ah) en energie in kWh alleen in het rekenwerk, met een korte uitleg in de vraag. <i>P</i> = <i>I</i>²<i>R</i> (kabelhaspel, opg. 40) alleen in gevorderd met de formule in de vraag. Raaklijn bij 0 V in gevorderd §2.1. Geleidbaarheid (opg. 18) en driftsnelheid (opg. 9) eruit; kosten in euro (havo H9) niet. Voorgesteld aan Sjoerd op 9 dec 2026.
- V4 H1 (Beweging, 9 dec 2026): vijf paragrafen (§1.1 Plaats en snelheid, §1.2 Rekenen aan snelheid, §1.3 Plaats-tijddiagram, §1.4 Versnelling, §1.5 Snelheid-tijddiagram). Standaardroute zoals boek en toetsen: <i>v</i><sub>gem</sub> = (<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2 en <i>s</i> = <i>v</i><sub>gem</sub>·<i>t</i>. <i>s</i> = ½<i>at</i>² (opg. 34, 42) alleen in Rekenen – gevorderd met de formule in de vraag; <i>v</i> = √(2<i>as</i>) (opg. 41) alleen als Leg uit. Raaklijnen staan getekend in de figuur (leerling kan op het scherm niet tekenen), marge 6–10 %. Stroomsnelheid, tegemoetkomen en inhalen (opg. 19, 28, toetsvoorbereiding 6 en 8) in gevorderd §1.2. Snelheden samenstellen met Pythagoras (Toets B) eruit. Algemene achtergrond tot Sjoerd een schilderij stuurt. Bevestigd door Sjoerd (9 dec 2026). **Rekenen – gevorderd net wat lastiger dan havo (14 dec 2026, op verzoek van Sjoerd):** per paragraaf extra meerstapssommen tussen `/* VWO-EXTRA */` en `/* /VWO-EXTRA */` (hond heen en terug met stilstand, tegenkomen met later vertrek, politieauto haalt in, treinrit met optrekken en remmen, gemiddelde versnelling uit twee raaklijnen, laatste stuk van een val en bal vanaf een balkon met <i>s</i> = ½<i>at</i>² gegeven, stopafstand met reactietijd, lifthoogte midden in het remmen). Het havo-bouwscript laat die blokken weg. Script: `/mnt/project-files/v4h1/lastiger/extra.py`.
- V4 H3 (Kracht en beweging, 14 dec 2026): vijf paragrafen (§3.1 Eigenschappen van krachten, §3.2 De eerste wet van Newton, §3.3 De tweede wet van Newton, §3.4 De derde wet van Newton, §3.5 Weerstandskrachten; boek blz. 70–99 = pdf-blz + 68). De vwo-theorie is vrijwel gelijk aan havo H3, dus gebouwd uit `h4-h3-*.js` met een bouwscript (`/mnt/project-files/v4h3/bouw/`, niet in de repo). Verschil: luchtweerstand met <i>F</i><sub>w,l</sub> = ½<i>ρC</i><sub>w</sub><i>Av</i>² (geen <i>kv</i>²; <i>C</i><sub>w</sub> zonder eenheid); <i>kv</i>² alleen in de toets met de formule in de vraag (hagelsteen, Toets B). <i>ρ</i><sub>lucht</sub> staat in de basis in de vraag (1,3 kg m⁻³, zoals het boek); in Rekenen – gevorderd zoekt de leerling hem op in BiNaS tabel 12 (1,293). <i>g</i> op de maan zelf opzoeken in BiNaS tabel 31. Opwaartse kracht <i>F</i> = <i>ρVg</i> alleen in de toets met de formule in de vraag. Geen hellingen/goniometrie. **Rekenen – gevorderd is op verzoek van Sjoerd net wat lastiger dan havo**: extra meerstapssommen per paragraaf (veren in een auto, veer op een andere planeet, ballast uit een luchtballon, slee met twee trekkers, vallen en afremmen, katapult, noodrem lift, kinderwagen duwen, weegschaal in een lift, <i>C</i><sub>w</sub>/frontaal oppervlak/massa uit de eindsnelheid, windtunnel). Toets: extra bloempot (schuifwrijving + veer, Toets A), hagelsteen en astronaut onder water. Achtergrond `oefenen-kracht` (zelfde schilderij als havo H3). Bevestigd door Sjoerd (14 dec 2026).
- V5 H12 (Medische beeldvorming, 14 dec 2026): vier paragrafen (§12.1 Röntgendiagnostiek en echografie, §12.2 MRI, §12.3 Nucleaire geneeskunde, §12.4 Effecten van bestraling en besmetting; boek blz. 188–213 = pdf-blz + 186). De theorie lijkt sterk op havo 5 H10; gelijke vragen en sjablonen worden uit `h5-h10-3/4/5.js` overgenomen. BiNaS-waarden zoekt de leerling zelf op (7A, 7B, 15A, 19B, 25A, 27D-3, 28F). Halveringstijd/-dikte met (½)ⁿ (ook met log) is voorkennis uit vwo 4 H5: basis alleen hele aantallen, gevorderd ook niet-gehele. **Formules die het boek bij de opgave geeft, staan ook hier in de vraag** (keuze Sjoerd): <i>f</i> = γ<i>B</i> en Δ<i>E</i> = γ<i>hB</i> met γ = 42,57 MHz T⁻¹ (opg. 20, toets), <i>A</i> = ln2·<i>N</i>/<i>t</i>½ (opg. 39), <i>V</i> = ⁴⁄₃π<i>r</i>³ en 4π<i>r</i>². De spoelformule (opg. 21) en het mAs-getal eruit. Nieuw t.o.v. havo: CT-pixels terugrekenen (opg. 4), relaxatietijd bij 63% aflezen (ook uit een overschotdiagram: 37% over), plaats/dikte van het plakje in een gradiëntveld, PET (β⁺-verval, annihilatie, tijdverschil en plaats), activiteit uit de massa. Rekenen – gevorderd net wat lastiger dan havo (dikte van één laagje met log, verhouding van intensiteiten, elektron na een foton, tumorbestraling, fotonen per seconde, werkuren binnen de dosislimiet). Toets naar Toets A (MRI, neutronendetector) en de toetsvoorbereiding. Achtergrond `oefenen-straling` (zelfde schilderij als havo H10, met het donkere waas). Voorgesteld en akkoord Sjoerd (14 dec 2026).
- H4 H1 (Beweging, 14 dec 2026): het havo-boek H1 is gelijk aan vwo 4 H1 (zelfde theorie, blz. 8–33 = pdf-blz + 6). Daarom gebouwd uit `v4-h1-*.js` met een bouwscript (`/mnt/project-files/h4h1/bouw/`, niet in de repo). Verschillen: <i>s</i> = ½<i>at</i>² en <i>v</i> = √(2<i>gh</i>) staan niet in het havo-boek, ook niet in de opgaven: sjabloon `g-half` en de √-zin in §1.4 Leg uit eruit; verwijzingen naar vwo-opgavenummers eruit. Toets: extra `c-slang` (versnelling uit afstand en tijd) en `c-sluis` (stroomsnelheid uit heen- en terugreis), naar havo Toets A. Algemene achtergrond. Wijzig je vwo 4 H1, bouw dan opnieuw (de lastigere vwo-sommen tussen `/* VWO-EXTRA */` gaan niet mee).
- H4 H5: altijd een geheel aantal halveringstijden/-diktes; A = 0,693·N/t½ alleen in gevorderd §5.4 (formule in de vraag); kernreacties (neutronvangst, splijting, fusie) alleen in Leg uit/gevorderd §5.2; dracht wel, geigerteller niet.

**Regels die de engine al afhandelt:**
- 5 op rij goed → set beheerst, volgende set gaat open (binnen een paragraaf). Alle paragrafen zelf zijn meteen open.
- Rekenvraag fout → uitwerking (Gegeven/Gevraagd/Berekening/Antwoord) + een vergelijkbare vraag met andere getallen.
- Gevorderde vraag 2× achter elkaar fout → eerst een tussenstap (basissjabloon uit `steun`), daarna weer een vergelijkbare lastige vraag.
- Foute vragen komen na 3 andere vragen terug.
- **Herhalen (sinds 8 dec 2026):** een beheerste set komt op een latere dag terug met 2 herhaalvragen (`REGELS.HERHAAL_NA = [1, 7, 21]` dagen, `HERHAAL_PER_SET`, `HERHAAL_MAX_SETS`). Beide goed → `niv`+1 (`niv ≥ 1` = "stevig beheerst"), één fout → morgen opnieuw, beide fout → `herh` (3 op rij). Velden per set in `voortgang/<code>/par/<paragraaf>/sets/<set>`: `niv`, `kd` (dag beheerst/bevestigd), `hd` (herhaaldatum, `''` = klaar). Geen `hd` = van vóór deze versie → komt één keer terug. Knop "Herhaal vandaag" in het menu (alle paragrafen) en herhaalvragen bij het openen van een paragraaf. Geen leespauze tijdens herhaalvragen.
- **Voorbeeldsom (sinds 8 dec 2026):** bij `basis` en `gevorderd` maakt de engine zelf een voorbeeldsom met hetzelfde sjabloon (`gen(H)` opnieuw); de uitwerking komt uit `uitleg` (`{{ANTW}}`). Niets extra's nodig in de vragenbestanden; zorg wel dat de uitwerking netjes is. Telling: `vb` per set, `dagen[d].vb`, sessie `vb` (staat in het dashboard bij de sessie).
- **Gemengd oefenen (sinds 8 dec 2026):** `vragen/gemengd.js` maakt voor elk hoofdstuk met een toetsbestand automatisch `'<hoofdstuk>-gemengd'` (bijv. `h4h3-gemengd`) met Theorie, Leg uit en Rekenen – gevorderd uit alle paragrafen; vraag-id `'<paragraaf>:<id>'`, `it.bron` wijst naar het origineel. Afwisselend theorie → uitleg → gevorderd en zo mogelijk niet twee keer na elkaar dezelfde paragraaf; 10 op rij (`OP_RIJ_GEMENGD`) → felicitatie. Een vraag die in de paragraaf is uitgezet, komt ook hier niet.
- Nakijken: aantal significante cijfers wordt gegeven, marge 2 % (per sjabloon aan te passen met `marge`, bijv. 0,05–0,12 bij aflezen/hokjes tellen), eenheid kiezen uit 4 (precies één met de juiste dimensie).
- **Afronden (sinds 14 dec 2026):** ligt het modelantwoord binnen 0,5 % van een afrondgrens (`REGELS.AFROND`), dan keurt de engine beide afrondingen goed. Zo is 28 C / e met *e* = 1,6 én 1,602·10⁻¹⁹ goed (1,7 of 1,8·10²⁰); hetzelfde voor *g* = 9,8 of 9,81. In sjablonen hoeft hiervoor niets.

**Heel hoofdstuk = toets** (`type: 'toets'`, sinds 8 dec 2026 in punten): kandidaten zijn per paragraaf 1 leg-uitvraag + 1 gevorderde vraag (`delen`) en de gecombineerde opgaven (`combi`). De engine (`toetsSamenstellen`) kiest tot **± `REGELS.TOETS_PUNTEN` = 25 punten** (± 1): eerst één vraag per paragraaf, dan één gecombineerde, dan de tweede vraag per paragraaf, dan de overige gecombineerde. `nCombi` wordt niet meer gebruikt. Geen feedback tijdens de toets; aan het eind punten per paragraaf, de gebruikte tijd en alle uitwerkingen.
- **Punten per vraag** (`toetsPunten`, zoals in de Polaris-correctievoorschriften): meerkeuze 1, tweetraps/leg uit 2, gegenereerde meerkeuze 2, rekenvraag = aantal regels onder *Berekening* in `H.uitw` + 1 (afronden), minimaal 2 en maximaal 5. Wijkt dat af van een echte toets, geef het sjabloon of de vraag dan zelf `punten: n` mee. Punten alleen bij een helemaal goed antwoord.
- **Klok:** `REGELS.PUNTEN_PER_UUR = 25`; geplande tijd = punten × 60 / 25. Start bij *Start de toets*, alleen indicatie (bij 0 oranje + melding, doorwerken mag). Niet in de docent-bekijkmodus.
- **Opslag:** `toetsen/<toets>[]` = `{t, g, n, per:{<par>:{g,n,p,pm}}, p, pm, sec, min}` (oude pogingen hebben alleen `g/n`; het dashboard toont dan percentages goed).
- Intro in het toetsbestand: noem géén vast aantal vragen; de engine voegt de regel over punten en tijd zelf toe.

**Algemene vaardigheden** (`alleOpen: true`) zijn hoofdstuk-onafhankelijk en hoeven niet opnieuw:
- vwo: `vaardigheden.js` (sleutel `vaardigheden`), 8 sets incl. rechte lijn maken en goniometrie (sos-cas-toa).
- havo: `vaardigheden-havo.js` (sleutel `vaardigheden-havo`), 7 sets: formules omschrijven en eenheden bepalen, eenheden omrekenen, oppervlakte en raaklijn, verbanden herkennen, vectoren en krachten tekenen (krachtenschaal, kop-staart, parallellogram, ontbinden op rooster; **géén sos-cas-toa**), significantie. **Geen "rechte lijn maken".**

## 4. Formaat van een vragenbestand

Eén bestand per paragraaf: `oefenen/vragen/v5-h9-1.js` (sleutel `'v5h9-1'`), `oefenen/vragen/v6-h14-1.js` (`'v6h14-1'`), `oefenen/vragen/h4-h3-1.js` (`'h4h3-1'`). De sleutel bepaalt ook de groep in het dashboard (`h4h3…` → "HAVO 4 · H3"). Kopieer een bestaand bestand als voorbeeld.

```js
window.OEFENSETS = window.OEFENSETS || {};
(function () {
window.OEFENSETS['h4h3-1'] = {           // sleutel: zonder punten
  titel: '§3.1 Eigenschappen van krachten',
  boek: 'Polaris havo 4, §3.1 (blz. 76–77)',   // komt in de pauzemelding
  sets: [
    { id: 'theorie', naam: 'Theorie', ic: '📖', info: '…', items: [
      { id: 't01', v: 'Vraag?', o: ['goed', 'fout1', 'fout2', 'fout3'], a: 0,
        fb: [null, 'waarom fout1 niet', …], uitleg: '…' } ]},
    { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: '…', templates: [ … ]},
    { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: '…', items: [
      { id: 'u01', type: 'twee', v: 'Situatie.<br><b>Vraag?</b>',
        o1: ['Ja', 'Nee'], a1: 0, o2: ['goede reden', 'misconceptie', …], a2: 0,
        fb1: [...], fb2: [null, 'waarom deze reden niet', …], uitleg: '…' } ]},
    { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: '…', templates: [ … ]}
  ]
};
})();
```

Het goede antwoord staat altijd op index 0 (`a: 0`); de engine schudt de opties. HTML mag (`<i>m</i>`, `E<sub>k</sub>`, `m s⁻¹`, `10⁶`). Ids uniek binnen een paragraaf.

**Rekensjabloon**
```js
{ id: 'b-ek', titel: 'E<sub>k</sub> berekenen', steun: ['b-…'],   // steun alleen bij gevorderd
  gen(H) {
    const m = H.n(50, 90, 2), v = H.n(3.0, 8.0, 2);   // {v: waarde, s: sign. cijfers, t: tekst "3,4"}
    const E = 0.5 * m.v * v.v * v.v, sig = Math.min(m.s, v.s);
    return {
      tekst: `… ${m.t} kg … ${v.t} m s⁻¹.<br>Bereken …`,
      fig: H.svgGrafiek({...}),          // optioneel
      antw: E,                           // ALTIJD in SI-grondeenheid
      dim: 'E',                          // E m L v C F P t V a Q pct hoek rho temp I H, of '-'
      sig,                               // gevraagd aantal significante cijfers
      eenheid: 'kJ',                     // juiste eenheid in het menu (mag niet-SI: leerling rekent om)
      marge: 0.02,                       // optioneel
      uitleg: H.uitw(['gegeven 1', 'gegeven 2'], 'gevraagd', ['stap 1', 'stap 2'])
    }; } }
```

**Tips uit H4 H3:** bij optellen/aftrekken van hele newtons: sig = aantal cijfers van het gehele getal (`sigInt` in `h4-h3-2.js`) en `marge: 0.01`. Een sjabloon mag zichzelf opnieuw aanroepen bij ongelukkige getallen (`if (R < 5) return this.gen(H);`). Coëfficiënten zoals f = 0,40 tonen met `H.f(f, 2)`.

**Tips uit H4 H2 (elektriciteit):** `h4-h2-1.js` definieert `window.H4H2` (laad als eerste van H2): `schema(net, {bron, onder})` tekent een kring; `net = {t:'ser'|'par', e:[…]}` met componenten `{t:'R', l:'25 Ω', n:'R₁'}`, ntc, ldr, reg, L, A, V, draad. Verder `sym(…)`, `ser(...)`, `par(...)`, `labels(svg, o, [[x, y, 'P', kleur]])`. Elektrische dimensies: Ia, R, rhoE, A2, U, lading ook in Ah/mAh, tC, lux. Let op: `I` is al intensiteit (W m⁻²). Onbekende weerstand terugrekenen uit een afgeronde stroom: rond de gegeven stroom af (`H.n(I, I, 2)`), reken daarmee het modelantwoord uit en kies alleen gevallen waarin de onbekende tak ≥ 25 % van het totaal is. Veelvoorkomende valkuilen (1/R<sub>tot</sub> niet omkeren, serie- i.p.v. parallelformule, kabel met twee aders, voorschakelweerstand met bronspanning) staan als `valk` in de sjablonen.

**Tips uit H4 H5 (radioactiviteit):** `h4-h5-1.js` definieert `window.H4H5` (laad als eerste van H5): `nuc(A, Z, X)`, `iso('U-238')`, `dochter`, `vgl`/`vglFout`, `opties`/`getalOpties`, `kromme(H, {y0, xh, x, y, raak})`, `TS`, `g(x)`. Aantallen als `dim: '-'`; samenstelling en vervalvergelijkingen als gegenereerde meerkeuzevraag (`mc: true`). Bij 2 significante cijfers kan het afgeronde antwoord > 2 % afwijken (1,05 → 1,1): de engine keurt ook het afgeronde modelantwoord goed, dus de test moet dat ook doen.

**Tips uit H4 H9 (elektriciteit 2):** gebruikt `window.H4H2.schema` (laad H2 vóór H9). Nieuwe eenheden: `Wh`, `mW` en dimensie `ed` (energiedichtheid: `MJ kg⁻¹`, `kJ kg⁻¹`, `kWh kg⁻¹`). Kosten in euro en aantallen als `dim: '-'`. Een gegenereerde meerkeuzevraag (`mc: true`) met eigen uitkomst in de uitwerking: vervang `{{ANTW}}` zelf (zie `g-zekering` in `h4-h9-2.js`).

**Tips uit H5 H10 (straling en het menselijk lichaam):** `h5-h10-1.js` definieert `window.H5H10` (laad na `h4-h5-1.js` en als eerste van H10): constanten `HP`, `C`, `EV`, `ME`, tabellen `MED` (25A), `WR`/`WT` (27D-3), `DH`/`DH_E` (28F), `VGEL` (15A) en helpers `sigV`, `pot`, `tijdTxt`. Gebruikt ook `window.H4H5` (`kromme`, `nuc`, `opties`). Nieuwe dimensies `Dg` (Gy, mGy, µGy) en `Dsv` (Sv, mSv, µSv); nieuwe eenheden `mL`, `kHz`, `GHz`, `µW m⁻²`. Echodiagram: `echoFig` in `h5-h10-3.js`. Achtergrond `oefenen-straling` heeft een extra donker waas (`body.met-achtergrond[data-hk="h5h10"]::after`) omdat de plaat druk is.

**Tips uit V5 H10 (magnetische velden):** `v5-h10-1.js` definieert `window.V5H10` (laad als eerste van V5 H10): constanten `MU0`, `EL`, `ME`, `MP`, `METAAL` (BiNaS 8), richtingen `RICHT` (r/l/o/n en u = het papier uit, i = het papier in), `lorentz(I, B, teken)`, `draadVeld(I, P)`, `richtOpties(goed, geenTekst)` en tekeningen `svgRicht` (vectoren; een veld loodrecht op het papier als raster van ⊙/⊗ met `veld: true` of bij een deeltje), `svgDraad`, `svgSpoel({voor, magneet})`. Richtingvragen (rechterhand-, linkerhandregel, inductiestroom) zijn gegenereerde meerkeuzevragen (`mc: true`) in Rekenen – basis. Nieuwe dimensies `Bm` (T, mT, µT), `Phi` (Wb, mWb, µWb), `dPhi` (Wb s⁻¹) en eenheid `µV`. (Φ,t)-diagram: `fluxFig` in `v5-h10-4.js`. Achtergrond `oefenen-magnetisme` (schilderij van Sjoerd).

**Tips uit V5 H11 (atoomfysica):** `v5-h11-1.js` definieert `window.V5H11` (laad als eerste van V5 H11): constanten `C`, `HP`, `EL`, `KW`, `SIG`, `ME`, `NA`, soorten straling (`SOORTEN`, `soortVan(λ)`, `MIDDEN` = golflengtes ver van de grenzen, `soortOpties`), `planck(λnm, T)` in W m⁻² nm⁻¹ en `planckOpp(T, a, b)` (integraal, voor hokjes tellen), `svgSpectrum(soort, lijnen)` (continu/emissie/absorptie), `svgNiveaus(niveaus, pijlen, {hoog, breuk})` (energieniveauschema; `breuk` laat een stuk van de as weg, labels schuiven vanzelf uit elkaar) en `svgWaterstof(pijlen, binas, tot)` met `HBOEK`/`HBINAS`. `v5-h11-2.js` voegt `planckFig(H, T, {vul, factor, xmax, ylab})` toe (rooster 40 nm, met `hokje` = oppervlakte van één hokje). Nieuwe eenheid `MW m⁻²`. Achtergrond `oefenen-atoomfysica` (schilderij van Sjoerd). Antwoorden in eV: `antw` altijd in J (× `EL`).

**Tips uit V4 H2 (elektriciteit vwo):** gebruikt `window.H4H2.schema` (laad `h4-h2-1.js` vóór `v4-h2-*.js`; de scripts staan daarom vlak boven `gemengd.js`). Sjablonen zijn overgenomen uit `h4-h2-*.js` en `h4-h9-1/2.js` met het bouwscript in `/mnt/project-files/v4h2/` (niet in de repo). Nieuw: `g-haspel` (kachel aan kabelhaspel, <i>P</i> = <i>I</i>²<i>R</i>), `g-dag` ((<i>P</i>,<i>t</i>)-diagram → kWh of gemiddeld vermogen), toets `c-bakoven` (NTC + vermogen, naar Toets A) en `c-taser`. Achtergrond `oefenen-schakelingen` (schilderij van Sjoerd).

**Tips uit V4 H1 (beweging):** `v4-h1-1.js` definieert `window.V4H1` (laad als eerste van V4 H1): `diagram(o)` (zoals `H.svgGrafiek`, maar met negatieve <i>y</i>-waarden, meerdere lijnen met legenda, `vul` = oppervlakte tot de <i>t</i>-as, `raak` = één of meer raaklijnen, `punten` met letters), `raak(f, t0, kader)` (raaklijn zo lang mogelijk binnen het kader; geeft helling en eindpunten voor de uitwerking), `kromme`, `lin` (stuksgewijs lineair), `schets` (klein diagram zonder getallen), `panelen` (vier diagrammen A–D) en `VORM` (stilstaan, eenparig, versneld, vertraagd, terug). Diagramvragen zonder getal zijn gegenereerde meerkeuzevragen (`mc: true`). Negatieve antwoorden (verplaatsing, snelheid, versnelling) werken; geef dan een valkuil met het omgekeerde teken.

**Tips uit H4 H1 (beweging havo):** gebruikt `window.V4H1` uit `v4-h1-1.js` (de havo-scripts staan daarom vlak boven `gemengd.js`). Testscripts `nodetest.js` (filter via `F='^h4h1'`) en `pw.js` in `/mnt/project-files/h4h1/bouw/`.

**Tips uit V4 H3 (kracht en beweging vwo):** de bestanden komen uit `h4-h3-*.js` via `bouw.py` + `nieuw35.py` in `/mnt/project-files/v4h3/bouw/` (vervangingen per id; `EXTRA` = de lastigere vwo-sjablonen per paragraaf). Wijzig je havo H3, bouw dan opnieuw of pas beide aan. `v4-h3-5.js` heeft `RHO = 1.293` (BiNaS 12). <i>C</i><sub>w</sub> en <i>f</i> als `dim: '-'`, frontaal oppervlak als `dim: 'A2'` (m²). Testscripts: `nodetest.js` en `pw.js` in dezelfde map.

**Tips uit V5 H12 (medische beeldvorming):** `v5-h12-1.js` definieert `window.V5H12` (laad als eerste van V5 H12, ná `h4-h5-1.js`, `h5-h10-*.js` en `v4-h1-1.js`; de scripts staan daarom vlak boven `gemengd.js`): constanten `HP`, `C`, `EL`, `ME`, `MN`, `U`, `GAM` (42,57·10⁶ Hz T⁻¹), `neem(par, set, ['id', ['id', {overschrijf}]])` (items of sjablonen uit een andere set overnemen, bijv. havo H10, met eigen titel/uitleg), `echoFig` en `ctFig(cellen, sommen)` (2 × 2 CT-raster zoals figuur 12.4). Relaxatiediagrammen met `window.V4H1.diagram`. Nieuwe eenheid `ns`. Bestanden en test-/koppelscripts: `/mnt/project-files/v5h12/`. Wijzig je havo H10 (`h5-h10-3/4/5.js`), dan verandert V5 H12 mee: test beide.

**Tips uit V6 H14:** `H.f` toont pas vanaf 10⁵ als a·10ⁿ; voor temperaturen staat lokaal `sci(x, s)`. Logaritmes (HR-diagram) als `dim: '-'` met marge 0,003–0,004. Lokale diagramfuncties: `planck(T, lmax)`, `hr(ster)` in `v6-h14-4.js`. Kernreacties met atoommassa's: elektronencorrectie in het sjabloon zelf (`REACTIES` in `v6-h14-1.js`).

**Hulpfuncties H** (in `oefenen/index.html`): `H.n(min,max,sig)`, `H.r`, `H.int`, `H.kies`, `H.f(x,sig)` (Nederlandse notatie), `H.uitw(...)`, en diagrammen: `H.svgGrafiek({x, y, lijnen, vul, raak, punten})` (y-as begint altijd bij 0; kies roosterstappen zo dat af te lezen waarden op een lijn vallen), `H.svgStaaf`, `H.svgStuiter`, `H.svgHelling`, `H.svgBungee` (H8). Havo-bestanden: lokale `rooster(nx, ny, pijlen, schaaltekst)`. Tabellen: `<table class="tab">` in `fig`.

**Valkuilen:** een sjabloon kan `valk: [[waarde in SI, 'tekst'], …]` teruggeven; komt een fout antwoord binnen 2 % daarvan, dan krijgt de leerling die tekst. Algemene valkuilen (machten van 10, factor 2/4/3,6/π, tijd, kelvin) herkent de engine zelf. De 💡-hint bij gevorderd komt uit `H.uitw(...)`: houd gegeven/gevraagd/eerste stap netjes.
**Teken (sinds 14 dec 2026):** klopt alleen het teken niet, dan is het antwoord fout met de melding *"De getalwaarde klopt, maar het teken niet"*; `tekenUitleg: '…'` voegt daar een zin aan toe. `teken: 'beide'` keurt positief én negatief goed (gebruikt bij radiale snelheid in V6 H14 en de aantrekkende kracht in `v5h9-2/b-atoom`). Vraagt een sjabloon naar *de lading* bij een elektronenoverschot, geef dan een negatief `antw` (zie `v5h9-1/b-q`); vraag je alleen de grootte, zeg dat dan in de vraag.
Extra: `sigZelf: true` (leerling bepaalt zelf de significante cijfers, met `sigUitleg`); een sjabloon kan ook `{ mc: true, v, fig, o: ['goed', …], uitleg }` teruggeven.

**Eenheden** (object `EH` in `oefenen/index.html`): J kJ MJ mJ kWh eV keV MeV · kg g mg u · m cm mm km nm pm µm AE lichtjaar pc Mpc R☉ · m s⁻¹ km h⁻¹ km s⁻¹ · N m⁻¹ kN m⁻¹ · % · N kN mN · W kW MW · s min h ms dag jaar · L m³ · ° · m s⁻² · kg m⁻³ · C mC µC · V kV · N C⁻¹ · K · W m⁻² kW m⁻² · s⁻¹ km s⁻¹ Mpc⁻¹ · Bq kBq MBq GBq · µg ng … Nieuwe eenheid nodig? Toevoegen aan `EH` (dimensie + factor naar SI), aan `STANDAARD` en eventueel `AFLEID`.

**Toetsbestand:** kopieer `v5-h8-toets.js`, `v6-h14-toets.js` of `h4-h3-toets.js`: `type: 'toets'`, `delen: [{ par: 'h4h3-1', uit: { uitleg: 1, gevorderd: 1 } }, …]`, `nCombi: 4`, `combi: [ …sjablonen over meerdere paragrafen… ]`.

## 5. Stappenplan nieuw hoofdstuk

1. **Mappen koppelen:** de GitHub-map (werkversie) en voor de bronnen OneDrive `Claude/Boeken/Documenten Polaris/`.
2. **Stof lezen:** theoriepagina's per paragraaf (render als afbeelding), voorbeelden, "Heb je het leerdoel bereikt?" (begrippenlijst), opgaven en uitwerkingen. Onduidelijkheden over de stof kort aan Sjoerd voorleggen.
3. **Vragenbestanden schrijven** in `oefenen/vragen/` (per paragraaf + toetsbestand). Constanten/stookwaarden e.d. in de vraag zelf vermelden (Binas-edities verschillen).
4. **Engine koppelen in `oefenen/index.html`:**
   - `<script src="vragen/….js"></script>` toevoegen;
   - in `NIVEAUS` bij het juiste niveau een item toevoegen aan `hoofdstukken`: `{id:'h4h4', titel:'HAVO 4 · Hoofdstuk 4', naam:'…', ic:'…', k:'#kleur', blokken:[{sleutel:'h4h4-1', titel:'§4.1', sub:'…', ic:'…', k:'#kleur'}, …, {sleutel:'h4h4-gemengd', titel:'Gemengd oefenen', …}, {sleutel:'h4h4-toets', titel:'Heel hoofdstuk 4', …}]}` (het blok Gemengd oefenen werkt alleen als er een toetsbestand is);
   - optioneel een **achtergrondschilderij** voor het hoofdstuk: `afbeeldingen/oefenen-<onderwerp>-1600.webp` en `-900.webp` (webp, kwaliteit ~80) en een regel in `ACHTERGRONDEN` (direct onder `function toon`), bijv. `h4h9:{menu:'elektriciteit',rest:'elektriciteit'}` (menu = hoofdstukpagina, rest = paragrafen/sets/vragen). Knoppen worden dan doorschijnende matglazen kaarten met witte tekst. Illustratie op een paragraafknop: `afbeeldingen/blok-<sleutel>.webp` + sleutel in `BLOKPLAATJES`. De opmaak van de H2-hoofdstukpagina (titel, raster van 3, toets over de hele breedte) hangt aan `body[data-hk=h4h2]` in de CSS;
   - `vragen/gemengd.js` blijft het **laatste** `<script>` (in `index.html` én `docent.html`): nieuwe `<script>`-regels dus daarboven zetten.
5. **Dashboard:** dezelfde `<script src="vragen/….js">`-regels toevoegen in `oefenen/docent.html` (de keuzelijst "Paragraaf" vult zichzelf, pas na inloggen).
6. **Testen** (in de cloudomgeving, zonder echte Firebase):
   - **Node-test:** elk sjabloon ~400× genereren; controleren dat het antwoord eindig is, de juiste eenheid precies één keer in het menu staat, `{{ANTW}}` in de uitleg staat, geen undefined/NaN, het goed afgeronde antwoord wordt goedgekeurd (ook significante cijfers) en 10 % ernaast wordt afgekeurd (behalve bij bewust ruime marges). Hulpfuncties uit `oefenen/index.html` (van `const esc=` tot `function toast()`) draaien met een indirecte `(0,eval)(…)`.
   - **Playwright** met nagebootste Firebase (nep `firebase-app.js`, `firebase-auth.js`, `firebase-database.js` op localStorage via een route op www.gstatic.com; pagina's via `python3 -m http.server` vanuit de **hoofdmap** van de site, zodat `../gedeeld/` werkt): code in de nep-db, inloggen, niveau kiezen, alle sets van alle paragrafen maken (antwoorden via `window.__oefenen.q`), fout-pad (vergelijkbare vraag, tussenstap), pauze, toets, vaardigheden; geen pageerrors; screenshots van diagrammen bekijken.
   - Testhaak: `window.__oefenen` geeft `H, fmt, EH, S, q`. Het script is een module: zet in een **testkopie** vóór `window.__oefenen=` een extra haak, bijv. `window.__t={openPar,toonPar,toonMenu,start:(k,st)=>{PK=k;M={set:st,gezien:[]};volgende()}};`. Sluit vóór elke nieuwe set een openstaande melding (`#melding.aan`). Gebruik per testrun een nieuwe poort.
7. **Opleveren:** bestanden in de GitHub-map; zeg welke bestanden veranderd zijn. Sjoerd doet zelf Commit + Push in GitHub Desktop; daarna in de browser Cmd+Shift+R.

## 5b. Leerlinghulp en dashboard (sinds 4 dec 2026)

Doel van de site: vooral leerlingen met een achterstand of die moeite hebben met natuurkunde. Daarom: Stoppen-overzicht en "Vorige keer", "Ga verder", Mijn overzicht, leespauze (geen slot), hints, valkuil-feedback, snel-klik-melding, foute vraag melden, misvattingen per klas, bijspijkerplan per leerling.
**Bijspijkerplan (sinds 8 dec 2026):** geleid menu in `docent.html` (`planDialoog`): niveau → hoofdstuk (uit `GROEPEN`) → paragrafen/sets, Gemengd oefenen, oefentoets → voor wie (meerdere leerlingen tegelijk; knop *📌 Bijspijkerplan* in de balk of bij een leerling). Opslag `voortgang/<code>/opdracht = {pars:[…], sets:{<par>:[set-ids]} (alleen bij een deel van de sets), gemengd:[…], toets:[…], tot, tekst, t}`; oude plannen (alleen `pars`) werken nog. De leerlingpagina zet gekozen sets meteen open (`planSets` in `parStaat`) en toont het plan per hoofdstuk (`planItems`). Toets telt als gedaan als hij ná het opslaan van het plan gemaakt is. Nieuw hoofdstuk: niets extra's nodig. (Meer details in LEESMIJ op OneDrive, `Website/Dashboard docent/`.)
**Foute vraag melden (uitgebreid 14 dec 2026):** een melding in `voortgang/<code>/meldingen/<tijd>` bevat naast `k, set, id, tekst, antw, goed, opm, t` nu de hele som: `soort`, `html` (vraag met de gegenereerde getallen), `fig`, `opties`/`opties2`, `titel`, `bron` (bij Gemengd oefenen), `reken: {antwSI, eh, dim, sig, marge, teken, invoer}`, `uitw` (feedback + uitwerking zoals de leerling die zag) en `ctx`. Gemaakt door `somDetails()` in `index.html`. In het dashboard: knop **🔍 Bekijk de som** → venster met de som in een iframe met `sandbox` (de HTML komt van een leerlingapparaat, dus nooit zonder sandbox tonen) en **📋 Kopieer voor correctie**: tekst zonder naam of code (sleutel, bestand, set, sjabloon-id, vraag, verwacht antwoord, antwoord leerling, uitwerking) om in een gesprek met Claude te plakken. Oude meldingen tonen alleen de bewaarde vraagtekst. Geen wijziging van de Firebase-regels.
Data die de docent schrijft (opdracht, uit) en meldingen staan in `voortgang/<code>` maar **niet** in `S`; `bewaar()` gebruikt daarom `update()`.
**Voortgang wissen (per leerling, 6 dec 2026):** het dashboard doet géén `remove()`, maar overschrijft `voortgang/<code>` met `{gewist: tijdstempel}` plus de bestaande `opdracht`, `meldingen` en `uit`. De leerlingpagina gooit bij inloggen een lokale kopie weg als `gewist` afwijkt, en luistert live naar `gewist` (pagina open → alles leeg, melding "Je begint opnieuw"). Zonder dat tijdstempel zou de lokale kopie op de laptop van de leerling de oude voortgang terugzetten. Wissen per klas (codes behouden) bestaat bewust niet.

**Namenlijst, geen namen in Firebase (14 dec 2026, AVG):** `docent.html` schrijft nooit meer een naam naar Firebase (`versleutel()` is weg). `NAMEN` (code → naam) komt uit `localStorage`/`sessionStorage` (`oefenen-docent:namen`; localStorage alleen als het wachtwoord onthouden wordt, uitloggen wist beide). Knop **👤 Namenlijst**: openen (`.xlsx`, alle tabbladen, of `.csv/.txt` met `;`, tab of `,`; per regel een bekende code, met of zonder streepje, en een naam; kop `naam` of `roepnaam/tussenvoegsel/achternaam` wordt herkend, anders worden de overige cellen behalve de klas de naam), downloaden (`namenlijst-oefenen-<datum>.xlsx`, kolommen klas/code/naam, ook codes zonder naam) en wissen van dit apparaat. Leerlingen toevoegen met namen → namen alleen lokaal, daarna vraagt het dashboard de lijst te downloaden. **Oude namen:** staan er nog versleutelde `codes/<code>/n` in Firebase, dan ontsleutelt het dashboard ze naar de lokale lijst en toont een balk: 1. namenlijst downloaden, 2. namen uit Firebase verwijderen (zet alleen `n` op null; codes, `t` en voortgang blijven). `firebase-regels.json` weigert sindsdien nieuwe `n` (`.validate: false`).

## 6. Werkafspraken met Sjoerd

- Nederlands, kort en zakelijk. **"MAAK AF"** = direct uitvoeren zonder verdere vragen.
- Sjoerd beslist over didactische keuzes; vormgeving en techniek mag Claude zelf invullen.
- Vóór het bouwen onduidelijkheden kort voorleggen; daarna in één keer bouwen, testen en in de map zetten.
- **"Vergelijkbare vraag"**, nooit "dezelfde vraag".
- **Nooit "examenniveau" of "examen"** in teksten voor leerlingen of het dashboard (bloktitels, toetsinleiding, combiNaam, sjabloontitels). Voor de toets: sub *Toets: gemengde vragen over het hele hoofdstuk*, combiNaam *'Gecombineerde opgaven'*.
- Mappen duidelijk benoemen naar wat erin zit.
