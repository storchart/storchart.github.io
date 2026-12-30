/* Individueel oefenen – HAVO 5 · H11 Zonnestelsel en heelal · §11.4 Structuur van het heelal
   Bron: Polaris natuurkunde havo 5, blz. 178–183 (theorie blz. 178–179, opgaven 43–52).
   De theorie heeft geen formules. Lichtjaar en v = 2πr/T komen uit §11.2/§11.3. Alleen in Rekenen – gevorderd, met de formule in
   de vraag: wet van Hubble v = H₀·s en t = 1/H₀ (opgave 48) en de dopplerformule Δλ/λ = v/c (Toets A). Gegevens van de Melkweg en
   Andromeda (BiNaS 32D/E) staan in de vraag. Eruit: fusievergelijkingen (opgave 50), dichtheid van een stofwolk (opgave 49d).
   Vragen uit v6-h14-2.js via H5H11.neem ('radiale snelheid' heet hier 'snelheid'). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H5H11, { sci, k, LJ, C, JR, LJT } = K;
const HUB = 'Volgens de wet van Hubble is de snelheid waarmee een sterrenstelsel van ons af beweegt recht evenredig met de afstand <i>s</i>: <i>v</i> = <i>H</i><sub>0</sub>·<i>s</i>.';
const SUP = n => String(n).replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).replace('-', '⁻');

window.OEFENSETS['h5h11-4'] = K.schoon({
  titel: '§11.4 Structuur van het heelal',
  boek: 'Polaris havo 5, §11.4 (blz. 178–179)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Melkweg, sterrenstelsels en clusters, exoplaneten, roodverschuiving, uitdijend heelal en oerknal.',
    items: [
    { id: 'h01', v: 'Wat is de Melkweg?', o: ['Het sterrenstelsel waar onze zon bij hoort', 'Een wolk van stof tussen de planeten', 'Een ander woord voor het heelal', 'Het sterrenbeeld rond de Poolster'], a: 0, uitleg: 'De Melkweg is ons sterrenstelsel: miljarden sterren en stofwolken. Alle sterren die je los aan de hemel ziet, horen erbij.' },
    { id: 'h02', v: 'Wat is een sterrenstelsel?', o: ['Een verzameling van miljarden sterren, zoals de Melkweg', 'Een ster met planeten eromheen', 'Een groepje sterren dat aan de hemel een figuur vormt', 'Een cluster van planeten'], a: 0, fb: [null, 'Dat is een planetenstelsel.', 'Dat is een sterrenbeeld.', 'Planeten vormen geen clusters.'], uitleg: 'Een sterrenstelsel is een verzameling van (honderden) miljarden sterren, zoals de Melkweg en de Andromedanevel.' },
    { id: 'h03', v: 'Hoeveel sterren telt de Melkweg ongeveer?', o: ['200 tot 400 miljard', '8', 'Ongeveer 6000', '100 sterrenstelsels'], a: 0, uitleg: 'De Melkweg bestaat uit 200 tot 400 miljard sterren.' },
    { id: 'h04', v: 'Welk ander sterrenstelsel kun je met het blote oog aan de hemel zien?', o: ['De Andromedanevel', 'Betelgeuze', 'De Poolster', 'Jupiter'], a: 0, fb: [null, 'Betelgeuze is een ster in de Melkweg.', 'De Poolster is een ster in de Melkweg.', 'Jupiter is een planeet.'], uitleg: 'Met het blote oog kun je behalve losse sterren van de Melkweg ook de Andromedanevel zien: een ander sterrenstelsel.' },
    { id: 'h05', v: 'Wat is een cluster?', o: ['Een groep sterrenstelsels, zoals de Lokale Groep', 'Een groep planeten om een ster, zoals het zonnestelsel', 'Een groep sterren in een sterrenbeeld, zoals Orion', 'Een wolk van stof en gas'], a: 0, uitleg: 'Een cluster is een groep sterrenstelsels. De Melkweg en de Andromedanevel vormen met zo’n veertig kleinere stelsels de Lokale Groep.' },
    { id: 'h06', v: 'Hoe heet het cluster waar de Melkweg bij hoort?', o: ['De Lokale Groep', 'De Andromedanevel', 'Het zonnestelsel', 'Orion'], a: 0, uitleg: 'De Melkweg, de Andromedanevel en ongeveer veertig kleinere stelsels vormen de Lokale Groep.' },
    { id: 'h07', v: 'Uit hoeveel sterrenstelsels bestaat het heelal ongeveer?', o: ['100 miljard', '40', '8', '13,7 miljard'], a: 0, fb: [null, 'Dat is ongeveer het aantal stelsels in de Lokale Groep.', 'Dat is het aantal planeten in ons zonnestelsel.', 'Dat is de ouderdom van het heelal in jaren.'], uitleg: 'Er wordt geschat dat het heelal uit 100 miljard sterrenstelsels bestaat, elk met enkele honderden miljarden sterren.' },
    { id: 'h08', v: 'Wat is een exoplaneet?', o: ['Een planeet die om een andere ster dan de zon draait', 'Een planeet aan de buitenrand van ons zonnestelsel', 'Een planeet zonder maan', 'Een ster die om een planeet draait'], a: 0, uitleg: 'De meeste sterren hebben planeten: een planetenstelsel. De planeten bij andere sterren heten exoplaneten.' },
    { id: 'h09', v: 'Hoe heet een ster met de planeten die eromheen draaien?', o: ['Een planetenstelsel', 'Een sterrenstelsel', 'Een cluster', 'Een sterrenbeeld'], a: 0, uitleg: 'Een ster met planeten eromheen is een planetenstelsel. Ons zonnestelsel is daar een voorbeeld van.' },
    { id: 'h10', v: 'Een grote exoplaneet draait op kleine afstand om een ster. Waardoor kun je de planeet ontdekken?', o: ['De ster beweegt ook een beetje om de planeet; dat beïnvloedt het licht van de ster', 'De planeet zendt op die kleine afstand zelf zichtbaar licht uit, dat je los van de ster ziet', 'De planeet trekt het licht van de ster naar zich toe, waardoor de ster verkleurt', 'De ster wordt groter'], a: 0, uitleg: 'Als de planeet groot is en dichtbij de ster staat, beweegt de ster ook om de planeet. Dat zie je terug in het licht dat de ster uitzendt.' },
    { id: 'h11', v: 'Een exoplaneet beweegt precies tussen de ster en de aarde door. Wat meet je dan?', o: ['Het licht van de ster is korte tijd iets zwakker', 'Het licht van de ster is korte tijd iets feller', 'Het licht van de ster is korte tijd iets blauwer', 'Je ziet de planeet als een felle stip'], a: 0, uitleg: 'Als de planeet voor de ster langs beweegt, blokkeert hij een klein deel van het licht. Deze korte dipjes herhalen zich in een regelmatig tempo.' },
    { id: 'h12', v: 'Wanneer lukt het om een exoplaneet direct waar te nemen?', o: ['Als de planeet op grote afstand van zijn ster staat en genoeg infrarode straling uitzendt', 'Als de planeet heel dicht bij zijn ster staat en daardoor genoeg zichtbaar licht weerkaatst', 'Als je een gewone telescoop gebruikt en de planeet precies achter zijn ster langs beweegt', 'Nooit'], a: 0, uitleg: 'Directe waarneming lukt alleen als de exoplaneet ver van zijn ster staat en voldoende infrarode straling uitzendt. Met een infraroodcamera zie je hem dan als een stip.' },
    { id: 'h13', v: 'Welke methode gebruiken astronomen meestal om exoplaneten te ontdekken?', o: ['Indirecte waarneming: aan het licht van de ster', 'Directe waarneming: een foto van de planeet zelf', 'Radiosignalen die door de planeet worden uitgezonden', 'Een ruimtesonde naar de ster sturen'], a: 0, uitleg: 'Meestal worden exoplaneten indirect ontdekt: aan de beweging van de ster of aan het zwakker worden van het sterlicht.' },
    { id: 'h14', v: 'Wat staat er op de spectraalplaat in je tabellenboek?', o: ['De spectra van de straling die sterk verhitte stoffen uitzenden', 'Foto’s van sterrenstelsels, gerangschikt naar hun afstand', 'De baanstralen van de planeten', 'De temperaturen van sterren met de kleuren die daarbij horen'], a: 0, uitleg: 'De spectraalplaat (BiNaS 20) laat de spectra zien van de straling die sterk verhitte stoffen uitzenden. Elke stof heeft eigen lijnen.' },
    { id: 'h15', v: 'Waaraan zie je dat sterrenstelsels van ons af bewegen?', o: ['De lijnen in hun spectrum zijn naar de rode kant verschoven', 'Ze worden in de loop van de jaren steeds kleiner aan de hemel', 'De lijnen in hun spectrum zijn naar de blauwe kant verschoven', 'Ze zenden alleen rood licht uit'], a: 0, uitleg: 'De spectra van verre sterrenstelsels hebben dezelfde lijnen als op aarde, maar verschoven naar de rode kant: roodverschuiving.' },
    { id: 'h16', v: 'Een ster beweegt van je af. Wat gebeurt er met de frequentie van het licht dat je waarneemt?', o: ['Die wordt kleiner: het licht lijkt roder', 'Die wordt groter: het licht lijkt blauwer', 'Die verandert niet', 'Die wordt nul'], a: 0, uitleg: 'De lichtgolven worden uitgerekt: de frequentie die je waarneemt is kleiner, het licht lijkt roder (figuur 11.13 in het boek).' },
    { id: 'h17', v: 'Wat betekent ‘uitdijend heelal’?', o: ['De sterrenstelsels komen steeds verder uit elkaar te staan: het heelal wordt groter', 'De temperatuur van het heelal daalt steeds verder: het heelal wordt kouder', 'De sterren in alle sterrenstelsels worden steeds groter: ze zetten uit', 'Alle sterrenstelsels bewegen naar ons toe'], a: 0, uitleg: 'Alle verre sterrenstelsels bewegen van ons af, en hoe verder weg, hoe sneller. De stelsels komen dus steeds verder uit elkaar: het heelal dijt uit.' },
    { id: 'h18', v: 'Hoe ziet de temperatuur van het heelal kort na de oerknal eruit (figuur 11.15 in het boek)?', o: ['Bijna overal gelijk, met heel kleine verschillen', 'Heel grote verschillen: hete en koude gebieden', 'Overal precies 0 K', 'Alleen in het midden heet'], a: 0, uitleg: 'De metingen laten zien dat de temperatuur kort na de oerknal bijna overal hetzelfde was; de kleuren laten heel kleine verschillen zien.' }
    ].concat(K.neem('v6h14-2', 'theorie', ['t02', 't03', 't04', 't12', 't13', 't14', 't15', 't16', 't17']))
  },

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Lichtjaar omrekenen, hoe lang het licht onderweg is, aantal sterren, botsende stelsels, de zon in de Melkweg.',
    templates: [
    { id: 'b-lj-km', titel: 'Afstand in lichtjaar naar kilometer', gen(H) {
        const g = H.kies([[2.5, 4.7, 'miljoen'], [1.0, 9.9, 'miljard'], [100, 900, '']]), d = g[2] ? H.n(g[0], g[1], 2) : H.n(g[0], g[1], 3);
        const f = g[2] === 'miljoen' ? 1e6 : g[2] === 'miljard' ? 1e9 : 1, x = d.v * f * LJ, sig = d.s;
        const u = H.kies(['m', 'km']);
        return { tekst: `Een ${g[2] ? 'sterrenstelsel' : 'ster'} staat op ${d.t}${g[2] ? ' ' + g[2] : ''} lichtjaar van de aarde. Zoek de waarde van een lichtjaar op in BiNaS tabel 5.<br>Bereken deze afstand in ${u === 'm' ? 'meter' : 'kilometer'}.`, antw: x, dim: 'L', sig, eenheid: u,
          uitleg: H.uitw([`<i>d</i> = ${d.t}${g[2] ? '·10' + SUP(Math.log10(f)) : ''} lichtjaar`, '1 lichtjaar = 9,461·10¹⁵ m (BiNaS 5)'], '<i>d</i>', [`<i>d</i> = ${d.t}${g[2] ? '·10' + SUP(Math.log10(f)) : ''} × 9,461·10¹⁵ = ${sci(x, d.s + 1)} m = ${sci(x / 1000, d.s + 1)} km`]) }; } },
    { id: 'b-m-lj', titel: 'Afstand in meter naar lichtjaar', gen(H) {
        const a = H.n(1.0, 9.9, 2), e = H.int(17, 25), x = a.v * 10 ** e, n = x / LJ, sig = 2;
        return { tekst: `Een hemellichaam staat op ${a.t}·10${SUP(e)} m van de aarde. Zoek de waarde van een lichtjaar op in BiNaS tabel 5.<br>Bereken deze afstand in lichtjaar.`, antw: n, dim: '-', sig,
          valk: [[x * LJ, 'Deel door de waarde van een lichtjaar, niet vermenigvuldigen.']],
          uitleg: H.uitw([`<i>d</i> = ${a.t}·10${SUP(e)} m`, '1 lichtjaar = 9,461·10¹⁵ m'], '<i>d</i> in lichtjaar', [`<i>d</i> = ${a.t}·10${SUP(e)} / 9,461·10¹⁵ = ${sci(n, 3)} lichtjaar`]) }; } },
    { id: 'b-terug', titel: 'Hoe lang was het licht onderweg?', gen(H) {
        const a = H.n(1.0, 9.9, 2), e = H.int(19, 25), x = a.v * 10 ** e, t = x / C, sig = 2;
        return { tekst: `Een sterrenstelsel staat op ${a.t}·10${SUP(e)} m van de aarde. Je kijkt dus terug in de tijd. Zoek de lichtsnelheid op in BiNaS tabel 7A.<br>Bereken hoeveel jaar het licht van dit sterrenstelsel onderweg is geweest.`, antw: t, dim: 't', sig, eenheid: 'jaar',
          valk: [[x / C / 86400, 'Je hebt dagen uitgerekend; reken om naar jaren.']],
          uitleg: H.uitw([`<i>d</i> = ${a.t}·10${SUP(e)} m`, '<i>c</i> = 2,998·10⁸ m s⁻¹', '1 jaar = 365,25 × 24 × 3600 = 3,156·10⁷ s'], '<i>t</i> in jaar', [`<i>t</i> = <i>d</i>/<i>c</i> = ${a.t}·10${SUP(e)} / 2,998·10⁸ = ${sci(t, 3)} s`, `= ${sci(t, 3)} / 3,156·10⁷ = ${sci(t / JR, 3)} jaar`]) }; } },
    { id: 'b-aantal', titel: 'Hoeveel sterren in het heelal?', gen(H) {
        const ns = H.kies([200, 250, 300, 400]), nst = H.kies([50, 100, 200]), x = ns * 1e9 * nst * 1e9, sig = 1;
        return { tekst: `Neem aan dat het heelal uit ${nst} miljard sterrenstelsels bestaat en dat elk sterrenstelsel gemiddeld ${ns} miljard sterren telt.<br>Bereken hoeveel sterren er dan in het heelal zijn.`, antw: x, dim: '-', sig, marge: 0.01,
          valk: [[ns * nst * 1e9, '1 miljard = 10⁹: beide getallen bevatten een factor 10⁹.']],
          uitleg: H.uitw([`${nst} miljard = ${nst}·10⁹ stelsels`, `${ns} miljard = ${ns}·10⁹ sterren per stelsel`], 'aantal sterren', [`${nst}·10⁹ × ${ns}·10⁹ = ${sci(x, 2)} sterren`]) }; } },
    { id: 'b-botsing', titel: 'Wanneer botsen twee sterrenstelsels?', gen(H) {
        const d = H.n(2.0, 3.0, 2), v = H.int(100, 300), t = d.v * 1e6 * LJ / (v * 1e3) / JR, sig = 2;
        return { tekst: `Een sterrenstelsel staat op ${d.t} miljoen lichtjaar van de Melkweg en beweegt met ${v} km s⁻¹ naar ons toe. Neem aan dat die snelheid constant blijft (1 lichtjaar = 9,461·10¹⁵ m, 1 jaar = 3,156·10⁷ s).<br>Bereken na hoeveel jaar de stelsels botsen.`, antw: t * JR, dim: 't', sig, eenheid: 'jaar',
          valk: [[d.v * 1e6 * LJ / v, 'Reken km s⁻¹ om naar m s⁻¹.']],
          uitleg: H.uitw([`<i>d</i> = ${d.t}·10⁶ lichtjaar = ${sci(d.v * 1e6 * LJ, 3)} m`, `<i>v</i> = ${v} km s⁻¹ = ${v}·10³ m s⁻¹`], '<i>t</i>', [`<i>t</i> = <i>d</i>/<i>v</i> = ${sci(d.v * 1e6 * LJ, 3)} / ${v}·10³ = ${sci(t * JR, 3)} s`, `= ${sci(t * JR, 3)} / 3,156·10⁷ = ${sci(t, 3)} jaar`]) }; } },
    { id: 'b-zon-v', titel: 'Snelheid van de zon in de Melkweg', gen(H) {
        const r = H.n(2.4, 2.6, 2), T = H.n(2.2, 2.5, 2), v = 2 * Math.PI * r.v * 1e20 / (T.v * 1e8 * JR), sig = 2;
        return { tekst: `De zon draait in een (bijna) cirkelbaan om het centrum van de Melkweg. De baanstraal is ${r.t}·10²⁰ m en de omlooptijd ${T.t}·10⁸ jaar (1 jaar = 3,156·10⁷ s).<br>Bereken de snelheid van de zon in de Melkweg.`, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
          valk: [[2 * Math.PI * r.v * 1e20 / (T.v * 1e8), 'Reken de omlooptijd om naar seconden.'], [Math.PI * r.v * 1e20 / (T.v * 1e8 * JR), 'De omtrek is 2π<i>r</i>.']],
          uitleg: H.uitw([`<i>r</i> = ${r.t}·10²⁰ m`, `<i>T</i> = ${T.t}·10⁸ jaar = ${sci(T.v * 1e8 * JR, 3)} s`], '<i>v</i>', [`<i>v</i> = 2π<i>r</i>/<i>T</i> = 2π × ${r.t}·10²⁰ / ${sci(T.v * 1e8 * JR, 3)} = ${sci(v, 3)} m s⁻¹`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Roodverschuiving en afstand, geen middelpunt, wat we wel en niet zien, de oerknal, exoplaneten en de leefbare zone.',
    items: K.neem('v6h14-2', 'uitleg', [['u07', { uitleg: 'Hoe verder een sterrenstelsel weg staat, hoe sneller het van ons af beweegt. Een grotere snelheid geeft een grotere roodverschuiving.' }], 'u08', 'u10', 'u11', 'u12']).concat([
    { id: 'h-ver', type: 'twee', v: 'Een sterrenstelsel staat op 4,7 miljard lichtjaar afstand.<br><b>Kun je op die afstand losse sterren zien?</b>', o1: ['Nee, alleen hele sterrenstelsels', 'Ja, net zo goed als in de Melkweg'], a1: 0,
      o2: ['Op zo’n afstand is het licht van één ster te zwak; je ziet alleen het licht van miljarden sterren samen', 'Sterren bestonden 4,7 miljard jaar geleden nog niet; je ziet dus alleen het gas waaruit ze later ontstaan', 'Losse sterren zenden geen licht uit', 'Het licht van losse sterren is op die afstand altijd roodverschoven; je ziet dus alleen infrarode straling'], a2: 0,
      fb2: [null, 'De zon is zelf al 4,6 miljard jaar oud; er waren toen wel sterren.', 'Elke ster zendt licht uit.', 'Ook roodverschoven licht kun je zien.'],
      uitleg: 'Hoe verder weg, hoe zwakker het licht. Het licht van één ster op 4,7 miljard lichtjaar is te zwak; het licht van een heel sterrenstelsel samen nog net niet.' },
    { id: 'h-20mld', type: 'twee', v: 'Astronomen zien geen sterrenstelsels op een afstand van 20 miljard lichtjaar.<br><b>Wat is de beste verklaring?</b>', o1: ['Het licht zou langer onderweg zijn dan het heelal oud is', 'Op die afstand is het heelal leeg: daar zijn geen stelsels', 'De telescopen op aarde zijn daarvoor niet groot genoeg'], a1: 0,
      o2: ['Het heelal is 13,7 miljard jaar oud; licht van 20 miljard lichtjaar ver is 20 miljard jaar onderweg', 'Licht wordt onderweg zwakker en kan daardoor maar 13,7 miljard lichtjaar ver komen; daarna is het op', 'Verder dan 13,7 miljard lichtjaar staan alleen sterren', 'De oerknal vond 20 miljard jaar geleden plaats; het licht van toen is precies nu bij ons aangekomen'], a2: 0,
      fb2: [null, 'Zwakker worden is een andere reden; het gaat hier om de tijd.', 'Ook daar zouden dan stelsels moeten staan.', 'De oerknal was 13,7 miljard jaar geleden.'],
      uitleg: 'Licht van 20 miljard lichtjaar ver moet 20 miljard jaar onderweg zijn. Het heelal is pas 13,7 miljard jaar oud, dus dat licht kan ons (nog) niet bereikt hebben.' },
    { id: 'h-voor', type: 'twee', v: 'Iemand vraagt: “Wat was er vóór de oerknal?”<br><b>Heeft die vraag volgens de oerknaltheorie zin?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Bij de oerknal zijn niet alleen de ruimte, maar ook de tijd ontstaan; een ‘ervoor’ bestaat dan niet', 'Vóór de oerknal was er een ander heelal, en daarvan kunnen we de straling nog altijd meten', 'De oerknal duurt nog steeds', 'Vóór de oerknal bestond alleen de Melkweg; de andere sterrenstelsels zijn pas daarna ontstaan'], a2: 0,
      fb2: [null, 'Daar is niets over te meten.', 'De oerknal was een moment, 13,7 miljard jaar geleden.', 'De Melkweg is na de oerknal ontstaan.'],
      uitleg: 'Volgens de theorie zijn bij de oerknal ruimte én tijd ontstaan. Over het precieze begin is nog veel onduidelijk.' },
    { id: 'h-ballon', type: 'twee', v: 'Je blaast een ballon op met stippen erop.<br><b>Hoe bewegen de andere stippen gezien vanaf één stip?</b>', o1: ['Allemaal van die stip af, en verre stippen het snelst', 'Allemaal naar die stip toe, en dichtbije stippen het snelst', 'Alleen de verre stippen bewegen, de dichtbije staan stil'], a1: 0,
      o2: ['De hele ballon zet uit: alle afstanden nemen toe, en een grote afstand neemt het snelst toe', 'De stip staat in het middelpunt van de ballon: alle andere stippen bewegen van dat midden weg', 'De lucht in de ballon duwt tegen de stippen: hoe groter een stip, hoe sneller hij beweegt', 'Dichtbije stippen worden aangetrokken'], a2: 0,
      fb2: [null, 'Vanaf elke stip zie je hetzelfde; er is geen middelpunt op de ballon.', 'De stippen zitten op het oppervlak; de ballon zelf zet uit.', 'Er werkt geen aantrekking tussen de stippen.'],
      uitleg: 'Zo werkt het uitdijend heelal: vanuit elk sterrenstelsel bewegen alle andere stelsels van je af, en hoe verder weg, hoe sneller.' },
    { id: 'h-methode', type: 'twee', v: 'Een astronoom zoekt een exoplaneet die heel dicht bij zijn ster staat.<br><b>Welke methode is het meest geschikt?</b>', o1: ['Indirect: aan het licht van de ster', 'Direct: met een infraroodcamera'], a1: 0,
      o2: ['Een planeet dicht bij zijn ster valt weg in het felle sterlicht; direct waarnemen lukt alleen bij een grote afstand', 'Een planeet dicht bij zijn ster is zo heet dat hij zelf zichtbaar licht uitzendt; daardoor kun je hem goed fotograferen', 'Een planeet dicht bij zijn ster zendt geen infrarode straling uit; infraroodcamera’s werken alleen in ons zonnestelsel', 'Dichtbij de ster blokkeert de planeet nooit licht'], a2: 0,
      fb2: [null, 'Ook een hete planeet geeft veel minder licht dan de ster.', 'Met infraroodcamera’s worden juist exoplaneten ver van hun ster gevonden.', 'Juist een planeet dicht bij de ster kan vaak voor de ster langs schuiven.'],
      uitleg: 'Planeten dicht bij hun ster ontdek je indirect: aan de beweging van de ster of aan het zwakker worden van het licht. Directe waarneming met infrarood lukt alleen als de planeet ver van zijn ster staat.' },
    { id: 'h-zone', type: 'twee', v: 'Een leefbare planeet moet een temperatuur hebben waarbij er vloeibaar water kan zijn. Vergelijk een blauwe ster met een even grote rode ster.<br><b>Bij welke ster ligt de leefbare zone het verst van de ster af?</b>', o1: ['Bij de blauwe ster', 'Bij de rode ster', 'Bij beide even ver'], a1: 0,
      o2: ['Een blauwe ster is heter en zendt meer straling uit; een planeet moet dan verder weg staan', 'Een rode ster is heter en zendt meer straling uit; een planeet moet dan verder weg staan', 'De afstand hangt alleen af van de grootte van de ster, en die is voor beide sterren gelijk', 'Blauw licht verwarmt niet'], a2: 0,
      fb2: [null, 'Rood betekent juist koeler (wet van Wien).', 'Bij gelijke grootte bepaalt de temperatuur hoeveel straling de ster uitzendt.', 'Alle straling die een planeet absorbeert, verwarmt hem.'],
      uitleg: 'De kleur zegt iets over de temperatuur: blauw is heet, rood koel. Een even grote blauwe ster zendt veel meer straling uit, dus de leefbare zone ligt verder weg.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Wet van Hubble en ouderdom van het heelal (formule in de vraag), hubblediagram, roodverschuiving, de zon in de Melkweg.',
    templates: K.neem('v6h14-2', 'gevorderd', [['g-H0-diagram', { steun: ['b-m-lj'], voor: HUB }], ['g-ouderdom-diagram', { steun: ['b-terug'] }], ['g-H0-eenheid', { steun: ['b-m-lj'] }]])
    .concat(K.neem('v6h14-2', 'basis', [['b-hubble', { id: 'g-hubble', steun: ['b-m-lj'] }], ['b-leeftijd', { id: 'g-leeftijd', steun: ['b-terug'] }]]))
    .concat([
    { id: 'g-doppler', titel: 'Snelheid uit de roodverschuiving', steun: ['b-botsing'], gen(H) {
        const L = H.kies([['waterstof', 656.28], ['waterstof', 486.13], ['helium', 667.82], ['natrium', 589.00], ['calcium', 393.37]]), dl = H.int(15, 400) / 100, lm = L[1] + dl, v = dl / L[1] * C, sig = 2;
        return { tekst: `Een lijn van ${L[0]} ligt op aarde bij ${k(L[1], 2)} nm. In het spectrum van een sterrenstelsel meet je deze lijn bij ${k(lm, 2)} nm. Voor de snelheid <i>v</i> waarmee het stelsel van ons af beweegt geldt: Δλ/λ = <i>v</i>/<i>c</i>. Hierin is Δλ de verschuiving en λ de golflengte op aarde (<i>c</i> = 3,00·10⁸ m s⁻¹).<br>Bereken de snelheid van het sterrenstelsel.`, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
          valk: [[dl / lm * C, 'Deel door de golflengte op aarde (λ zonder verschuiving).'], [lm / L[1] * C, 'Δλ is het verschil tussen beide golflengtes.']],
          uitleg: H.uitw([`λ = ${k(L[1], 2)} nm`, `λ<sub>gemeten</sub> = ${k(lm, 2)} nm`, '<i>c</i> = 3,00·10⁸ m s⁻¹'], '<i>v</i>', [`Δλ = ${k(lm, 2)} − ${k(L[1], 2)} = ${k(dl, 2)} nm`, `<i>v</i> = <i>c</i>·Δλ/λ = 3,00·10⁸ × ${k(dl, 2)} / ${k(L[1], 2)} = ${sci(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-rondjes', titel: 'Rondjes van de zon om het centrum van de Melkweg', steun: ['b-zon-v'], gen(H) {
        const v = H.n(2.1, 2.4, 2), r = 2.5e20, T = 2 * Math.PI * r / (v.v * 1e5), n = 4.6e9 * JR / T, sig = 2;
        return { tekst: `De zon beweegt met ${v.t}·10² km s⁻¹ in een (bijna) cirkelbaan om het centrum van de Melkweg. De baanstraal is 2,5·10²⁰ m. De zon bestaat 4,6 miljard jaar (1 jaar = 3,156·10⁷ s).<br>Bereken hoeveel rondjes de zon in die tijd om het centrum heeft gemaakt. Bereken eerst de omlooptijd.`, antw: n, dim: '-', sig,
          valk: [[4.6e9 * JR / (2 * Math.PI * r / (v.v * 1e2)), 'Reken km s⁻¹ om naar m s⁻¹.']],
          uitleg: H.uitw([`<i>v</i> = ${v.t}·10² km s⁻¹ = ${v.t}·10⁵ m s⁻¹`, '<i>r</i> = 2,5·10²⁰ m', 'leeftijd 4,6·10⁹ jaar'], 'aantal rondjes', [`<i>T</i> = 2π<i>r</i>/<i>v</i> = 2π × 2,5·10²⁰ / ${v.t}·10⁵ = ${sci(T, 3)} s = ${sci(T / JR, 3)} jaar`, `aantal = 4,6·10⁹ / ${sci(T / JR, 3)} = ${H.f(n, 3)}`]) }; } }
  ])}
  ]
});
})();
