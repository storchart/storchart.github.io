/* Individueel oefenen – Combineren HAVO 5 · H11 Zonnestelsel en heelal, sinds 17 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §11.1 + §11.2' … '§11.1 t/m §11.4' van; de engine verdeelt de paragrafen evenredig.
   HAVO-niveau (keuze Sjoerd 17 dec 2026: havo lichter dan vwo): hoogstens twee rekenstappen met de tussenstap in de vraag,
   geen Kepler, geen getijden, geen Stefan-Boltzmann. BiNaS zelf opzoeken (5, 7A, 31, 32C); Melkweggegevens en de
   wet van Hubble staan in de vraag. Gebruikt window.H5H11.
   Geen opgaven uit h5-h11-toets.js hergebruikt (Bellatrix, superaarde, planetoïde, S2, Andromeda).
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const K = window.H5H11, { P, G, sci, k, KW, LJ, C, JR } = K;
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };
const naam = n => K.V.naamVan(n);

/* ═══════════ §11.1 + §11.2 ═══════════ */
add([1, 2], { id: 'k-zonlicht', titel: 'Hoe lang doet het zonlicht over de reis naar een planeet?', gen(H) {
    const n = H.kies(['Mercurius', 'Venus', 'Mars', 'Jupiter', 'Saturnus', 'Uranus', 'Neptunus']), t = P[n].r / C;
    return { tekst: `Licht heeft tijd nodig om van de zon naar een planeet te reizen. Zoek de baanstraal van ${n} op in BiNaS tabel 31 en de lichtsnelheid in tabel 7A.<br>Bereken hoeveel minuten het zonlicht onderweg is naar ${n}.`, antw: t, dim: 't', sig: 3, eenheid: 'min',
      valk: [[t * 60, 'Deel het aantal seconden door 60.'], [P[n].r / (C * 1000), 'De baanstraal staat in meter.']],
      uitleg: H.uitw([`<i>r</i> = ${sci(P[n].r, 4)} m`, '<i>c</i> = 2,998·10⁸ m s⁻¹'], '<i>t</i> in minuten', [`<i>t</i> = <i>r</i>/<i>c</i> = ${sci(P[n].r, 4)} / 2,998·10⁸ = ${H.f(t, 3)} s`, `= ${H.f(t, 3)} / 60 = ${H.f(t / 60, 3)} min`]) }; } });

add([1, 2], { id: 'k-schaal-ster', titel: 'Een ster in het schaalmodel van het zonnestelsel', gen(H) {
    const Lm = H.kies([1000, 2000, 3000]), d = H.n(4.2, 12, 2), f = P.Neptunus.r / Lm, x = d.v * LJ / f;
    return { tekst: `In een schaalmodel van het zonnestelsel staat Neptunus op ${Lm / 1000} km van de zon. Zoek de baanstraal van Neptunus op in BiNaS tabel 31 en de waarde van een lichtjaar in tabel 5.<br>Een ster staat op ${d.t} lichtjaar. Bereken op welke afstand van de zon die ster in hetzelfde model zou staan. Bereken eerst de afstand in meter.`, antw: x, dim: 'L', sig: 2, eenheid: 'km',
      valk: [[d.v * LJ / P.Neptunus.r, 'Vermenigvuldig met de modelafstand van Neptunus.']],
      uitleg: H.uitw(['<i>r</i><sub>Neptunus</sub> = 4,498·10¹² m', `model: ${Lm} m`, `<i>d</i> = ${d.t} lichtjaar`], 'afstand in het model', [`<i>d</i> = ${d.t} × 9,461·10¹⁵ = ${sci(d.v * LJ, 3)} m`, `schaal: 4,498·10¹² / ${Lm} = ${sci(f, 3)}`, `in het model: ${sci(d.v * LJ, 3)} / ${sci(f, 3)} = ${sci(x, 3)} m = ${sci(x / 1000, 3)} km`]) }; } });

add([1, 2], { id: 'k-mars-kracht', titel: 'Gravitatiekracht tussen aarde en Mars', gen(H) {
    const d = P.Mars.r - P.Aarde.r, F = G * P.Mars.M * P.Aarde.M / d ** 2;
    return { tekst: `Aarde en Mars staan zo dicht mogelijk bij elkaar (neem cirkelbanen aan). Zoek de gegevens op in BiNaS tabel 7A en 31.<br>Bereken de gravitatiekracht tussen de aarde en Mars. Bereken eerst de kleinste afstand tussen beide planeten.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
      valk: [[G * P.Mars.M * P.Aarde.M / P.Mars.r ** 2, 'De afstand is die tussen de aarde en Mars, niet tussen Mars en de zon.'], [G * P.Mars.M * P.Aarde.M / (P.Mars.r + P.Aarde.r) ** 2, 'Zo dicht mogelijk: trek de baanstralen van elkaar af.']],
      uitleg: H.uitw(['<i>r</i><sub>Mars</sub> = 0,228·10¹² m, <i>r</i><sub>aarde</sub> = 0,1496·10¹² m', '<i>M</i><sub>Mars</sub> = 0,642·10²⁴ kg, <i>M</i><sub>aarde</sub> = 5,972·10²⁴ kg'], '<i>F</i><sub>g</sub>', [`<i>d</i> = 0,228·10¹² − 0,1496·10¹² = ${sci(d, 3)} m`, `<i>F</i><sub>g</sub> = <i>G</i>·<i>mM</i>/<i>d</i>² = 6,674·10⁻¹¹ × 0,642·10²⁴ × 5,972·10²⁴ / (${sci(d, 3)})² = ${sci(F, 3)} N`]) }; } });

/* ═══════════ §11.1 + §11.3 ═══════════ */
add([1, 3], { id: 'k-maan-halve', titel: 'Van nieuwe maan tot volle maan', gen(H) {
    const r = 384.4e6, T = 27.32 * 86400, v = 2 * Math.PI * r / T, wat = H.kies(['s', 'v']);
    if (wat === 's') return { tekst: `De maan beweegt in een cirkelbaan met een straal van 384,4·10⁶ m om de aarde.<br>Bereken de afstand die de maan aflegt van nieuwe maan tot volle maan. Bedenk eerst welk deel van de baan dat is.`, antw: Math.PI * r, dim: 'L', sig: 3, eenheid: 'km',
      valk: [[2 * Math.PI * r, 'Van nieuwe maan tot volle maan is een halve ronde.'], [Math.PI * r / 2, 'Van nieuwe maan tot volle maan is een halve ronde, geen kwart.']],
      uitleg: H.uitw(['<i>r</i> = 384,4·10⁶ m'], 'afgelegde weg', ['Bij nieuwe maan staat de maan tussen zon en aarde, bij volle maan aan de andere kant: een halve ronde.', `<i>s</i> = ½ × 2π<i>r</i> = π × 384,4·10⁶ = ${sci(Math.PI * r, 4)} m = ${sci(Math.PI * r / 1000, 3)} km`]) };
    return { tekst: `De maan beweegt in 27,32 dagen in een cirkelbaan met een straal van 384,4·10⁶ m om de aarde. Daardoor schuift de maan elke dag een stukje naar het oosten.<br>Bereken de baansnelheid van de maan.`, antw: v, dim: 'v', sig: 3, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
      valk: [[2 * Math.PI * r / 27.32, 'Reken dagen om naar seconden.'], [2 * Math.PI * r / (29.5 * 86400), 'Gebruik de omlooptijd (27,32 d), niet de tijd tussen twee nieuwe manen.']],
      uitleg: H.uitw(['<i>r</i> = 384,4·10⁶ m', '<i>T</i> = 27,32 d = 2,360·10⁶ s'], '<i>v</i>', [`<i>v</i> = 2π<i>r</i>/<i>T</i> = 2π × 384,4·10⁶ / 2,360·10⁶ = ${H.f(v, 3)} m s⁻¹`]) }; } });

add([1, 3], { id: 'k-mars-sneller', type: 'twee', v: 'De aarde haalt Mars af en toe in. Mars lijkt dan aan de hemel even terug te bewegen.<br><b>Welke planeet heeft de grootste baansnelheid?</b>', o1: ['De aarde', 'Mars', 'Ze zijn even snel'], a1: 0,
  o2: ['Uit <i>F</i><sub>g</sub> = <i>F</i><sub>mpz</sub> volgt <i>v</i> = √(<i>GM</i>/<i>r</i>): een kleinere baanstraal geeft een grotere snelheid', 'Mars heeft een kleinere massa dan de aarde; uit <i>F</i> = <i>ma</i> volgt dat Mars daardoor sneller beweegt', 'Mars heeft een grotere baan; een grotere baanstraal geeft altijd een grotere baansnelheid', 'De snelheid hangt alleen van de omlooptijd af'], a2: 0,
  fb1: [null, 'Dan zou Mars de aarde inhalen.', 'Dan zou de aarde Mars nooit inhalen.'], fb2: [null, 'De massa van de planeet valt weg in <i>GmM</i>/<i>r</i>² = <i>mv</i>²/<i>r</i>.', 'Dichter bij de zon is de gravitatiekracht groter: de snelheid ook.', 'Ook de baanstraal telt mee in <i>v</i> = 2π<i>r</i>/<i>T</i>.'],
  uitleg: 'De aarde staat dichter bij de zon en heeft dus een grotere baansnelheid (<i>v</i> = √(<i>GM</i>/<i>r</i>)) en een kortere omlooptijd. Daardoor haalt de aarde Mars in en lijkt Mars terug te bewegen (retrograde beweging).' });

add([1, 3], { id: 'k-komeet', type: 'twee', v: 'Een komeet beweegt in een langgerekte baan om de zon.<br><b>Waar is de snelheid van de komeet het grootst?</b>', o1: ['Dicht bij de zon', 'Ver van de zon', 'Overal even groot'], a1: 0,
  o2: ['Op weg naar de zon trekt de gravitatiekracht de komeet in de bewegingsrichting: hij versnelt', 'Ver van de zon is er geen gravitatiekracht meer die de komeet afremt, dus daar gaat hij het snelst', 'Dicht bij de zon smelt het ijs; de komeet wordt lichter en gaat daardoor vanzelf steeds sneller', 'De zonnewind duwt de komeet vooruit'], a2: 0,
  fb2: [null, 'De gravitatiekracht wordt kleiner, maar is nooit nul.', 'De massa van de komeet bepaalt zijn baan niet.', 'De zonnewind blaast alleen de staart weg.'],
  uitleg: 'In een langgerekte (ellipsvormige) baan staat de gravitatiekracht niet loodrecht op de snelheid. Op weg naar de zon versnelt de komeet, op weg terug remt hij af. Dicht bij de zon is hij het snelst; daar is ook de staart het grootst.' });

/* ═══════════ §11.2 + §11.3 ═══════════ */
add([2, 3], { id: 'k-sat-kracht', titel: 'Van gravitatiekracht naar baansnelheid', gen(H) {
    const m = H.int(5, 30) * 100, h = H.int(30, 120) * 10, r = P.Aarde.R + h * 1e3, F = G * m * P.Aarde.M / r ** 2, v = Math.sqrt(F * r / m), wat = H.kies(['F', 'v']);
    if (wat === 'F') return { tekst: `Een satelliet van ${m} kg draait op ${h} km hoogte in een cirkelbaan om de aarde. Zoek de gegevens op in BiNaS tabel 7A en 31.<br>Bereken de gravitatiekracht van de aarde op de satelliet.`, antw: F, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
      valk: [[G * m * P.Aarde.M / (h * 1e3) ** 2, 'De afstand is tot het middelpunt van de aarde: tel de straal van de aarde op.']],
      uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>h</i> = ${h} km`, '<i>M</i> = 5,972·10²⁴ kg, <i>R</i> = 6,371·10⁶ m'], '<i>F</i><sub>g</sub>', [`<i>r</i> = 6,371·10⁶ + ${h}·10³ = ${sci(r, 4)} m`, `<i>F</i><sub>g</sub> = <i>G</i>·<i>mM</i>/<i>r</i>² = ${sci(F, 3)} N`]) };
    const Fr = H.n(F, F, 3);
    return { tekst: `Een satelliet van ${m} kg draait op ${h} km hoogte in een cirkelbaan om de aarde. De gravitatiekracht van de aarde op de satelliet is ${Fr.t} N; die kracht levert de middelpuntzoekende kracht. Zoek de straal van de aarde op in BiNaS tabel 31.<br>Bereken de baansnelheid van de satelliet.`, antw: Math.sqrt(Fr.v * r / m), dim: 'v', sig: 3, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
      valk: [[Math.sqrt(Fr.v * h * 1e3 / m), 'De straal van de cirkelbaan is de afstand tot het middelpunt van de aarde.']],
      uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>F</i> = ${Fr.t} N`, `<i>r</i> = 6,371·10⁶ + ${h}·10³ = ${sci(r, 4)} m`], '<i>v</i>', [`<i>F</i><sub>mpz</sub> = <i>mv</i>²/<i>r</i> → <i>v</i> = √(<i>Fr</i>/<i>m</i>)`, `<i>v</i> = √(${Fr.t} × ${sci(r, 4)} / ${m}) = ${sci(Math.sqrt(Fr.v * r / m), 3)} m s⁻¹`]) }; } });

add([2, 3], { id: 'k-europa', titel: 'Baansnelheid van een maan van Jupiter', gen(H) {
    const n = H.kies(['Io', 'Europa', 'Ganymedes', 'Callisto']), r = P[n].r, M = P.Jupiter.M, v = Math.sqrt(G * M / r);
    return { tekst: `${n} draait in een cirkelbaan om Jupiter. De gravitatiekracht van Jupiter levert de middelpuntzoekende kracht. Zoek de massa van Jupiter en de baanstraal van ${n} op in BiNaS tabel 31 en <i>G</i> in tabel 7A.<br>Bereken de baansnelheid van ${n}.`, antw: v, dim: 'v', sig: 3, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
      valk: [[Math.sqrt(G * K.MZON / r), 'Gebruik de massa van Jupiter, niet die van de zon.'], [G * M / r, 'Neem nog de wortel.']],
      uitleg: H.uitw([`<i>M</i><sub>Jupiter</sub> = 1,90·10²⁷ kg`, `<i>r</i> = ${sci(r, 4)} m`], '<i>v</i>', ['<i>G</i>·<i>mM</i>/<i>r</i>² = <i>mv</i>²/<i>r</i> → <i>v</i> = √(<i>GM</i>/<i>r</i>)', `<i>v</i> = √(6,674·10⁻¹¹ × 1,90·10²⁷ / ${sci(r, 4)}) = ${sci(v, 3)} m s⁻¹`]) }; } });

add([2, 3], { id: 'k-zweven', type: 'twee', v: 'Astronauten zweven door het ISS, dat op 400 km hoogte om de aarde draait.<br><b>Wat doet de gravitatiekracht van de aarde op de astronauten?</b>', o1: ['Die levert de middelpuntzoekende kracht voor hun cirkelbaan', 'Niets: die is daar nul', 'Die wordt opgeheven door de middelpuntzoekende kracht'], a1: 0,
  o2: ['De gravitatiekracht is daar nog bijna even groot; het ISS en de astronauten vallen samen rond de aarde', 'In de ruimte is geen gravitatie; de astronauten zweven omdat er helemaal geen kracht meer op ze werkt', 'De middelpuntzoekende kracht is een extra kracht naar buiten; die heft de gravitatiekracht precies op', 'Het ISS schermt de gravitatiekracht af'], a2: 0,
  fb1: [null, '<i>F</i><sub>g</sub> = <i>GmM</i>/<i>r</i>² is op 400 km hoogte nog ongeveer 89 % van die op aarde.', 'Er werkt maar één kracht: de gravitatiekracht ís de middelpuntzoekende kracht.'], fb2: [null, 'Gravitatie werkt tussen alle massa’s, ook in de ruimte.', 'Er is geen kracht naar buiten.', 'Gravitatie kun je niet afschermen.'],
  uitleg: 'De gravitatiekracht is op 400 km hoogte nog ongeveer 89 % van die aan het aardoppervlak. Die kracht houdt ISS en astronauten in hun cirkelbaan: ze vallen samen steeds om de aarde heen en zweven daardoor ten opzichte van elkaar.' });

/* ═══════════ §11.1 + §11.4 ═══════════ */
add([1, 4], { id: 'k-schaal-melkweg', titel: 'Het centrum van de Melkweg in het schaalmodel', gen(H) {
    const Lm = H.kies([500, 1000, 2000]), d = 2.5e20, f = P.Neptunus.r / Lm, x = d / f;
    return { tekst: `In een schaalmodel van het zonnestelsel staat Neptunus op ${Lm} m van de zon. Zoek de baanstraal van Neptunus op in BiNaS tabel 31. Het centrum van de Melkweg staat op 2,5·10²⁰ m van de zon.<br>Bereken op welke afstand het centrum van de Melkweg in dit model zou staan. Bereken eerst de schaal van het model.`, antw: x, dim: 'L', sig: 2, eenheid: 'km',
      valk: [[d * Lm, 'Deel de echte afstand door de schaal.']],
      uitleg: H.uitw(['<i>r</i><sub>Neptunus</sub> = 4,498·10¹² m', `model: ${Lm} m`, '<i>d</i> = 2,5·10²⁰ m'], 'afstand in het model', [`schaal: 4,498·10¹² / ${Lm} = ${sci(f, 3)}`, `2,5·10²⁰ / ${sci(f, 3)} = ${sci(x, 3)} m = ${sci(x / 1000, 3)} km`]) }; } });

add([1, 4], { id: 'k-middelpunt', type: 'twee', v: 'In de oudheid dacht men dat de aarde in het middelpunt van alles stond (geocentrisch wereldbeeld). Nu zien we dat alle verre sterrenstelsels van ons af bewegen.<br><b>Bewijst dat dat de Melkweg in het middelpunt van het heelal staat?</b>', o1: ['Nee', 'Ja'], a1: 0,
  o2: ['In een uitdijend heelal zie je vanuit elk sterrenstelsel alle andere stelsels van je af bewegen', 'Alle stelsels bewegen van ons af, en dat kan alleen als wij precies in het midden van het heelal staan', 'De zon staat in het middelpunt van het heelal, en de Melkweg ligt daar net een stukje naast', 'De Melkweg staat stil'], a2: 0,
  fb2: [null, 'Denk aan het ballonmodel: elke stip ziet hetzelfde.', 'De zon staat niet eens in het midden van de Melkweg.', 'Ook de Melkweg beweegt.'],
  uitleg: 'Net zoals de aarde niet het middelpunt van het zonnestelsel is, is de Melkweg niet het middelpunt van het heelal. Het heelal dijt overal uit: vanuit elk stelsel bewegen alle andere stelsels van je af.' });

add([1, 4], { id: 'k-sterren', type: 'twee', v: 'Een ‘vallende ster’ en een ster in een ander sterrenstelsel heten allebei ster.<br><b>Zijn het hetzelfde soort hemellichaam?</b>', o1: ['Nee', 'Ja'], a1: 0,
  o2: ['Een vallende ster is een meteoor die in de dampkring verbrandt; een ster is een gloeiende gasbol', 'Beide zijn stukken steen die in een dampkring verbranden; alleen de afstand tot de aarde is anders', 'Beide zijn gloeiende gasbollen zoals de zon; een vallende ster beweegt alleen veel sneller langs de hemel', 'Een vallende ster is een planeet'], a2: 0,
  fb2: [null, 'Sterren zijn veel groter en heter dan een steentje.', 'Een meteoor is een klein stukje steen.', 'Planeten vallen niet.'],
  uitleg: 'Een vallende ster is een meteoor: een stukje steen dat in de dampkring verbrandt. Een echte ster is een enorme gloeiende gasbol, zoals de zon; sterrenstelsels bevatten er honderden miljarden.' });

/* ═══════════ §11.2 + §11.4 ═══════════ */
add([2, 4], { id: 'k-hubble-lj', titel: 'Snelheid van een sterrenstelsel uit de afstand in lichtjaar', gen(H) {
    const d = H.n(1.0, 9.0, 2), H0 = 2.3e-18, s = d.v * 1e8 * LJ, v = H0 * s;
    return { tekst: `Volgens de wet van Hubble is de snelheid waarmee een sterrenstelsel van ons af beweegt recht evenredig met de afstand <i>s</i>: <i>v</i> = <i>H</i><sub>0</sub>·<i>s</i>, met <i>H</i><sub>0</sub> = 2,3·10⁻¹⁸ s⁻¹. Een sterrenstelsel staat op ${d.t}·10⁸ lichtjaar. Zoek de waarde van een lichtjaar op in BiNaS tabel 5.<br>Bereken de snelheid van het sterrenstelsel. Reken eerst de afstand om naar meter.`, antw: v, dim: 'v', sig: 2, eenheid: 'km s⁻¹',
      valk: [[H0 * d.v * 1e8, 'Reken de afstand eerst om naar meter.']],
      uitleg: H.uitw([`<i>s</i> = ${d.t}·10⁸ lichtjaar`, '<i>H</i><sub>0</sub> = 2,3·10⁻¹⁸ s⁻¹'], '<i>v</i>', [`<i>s</i> = ${d.t}·10⁸ × 9,461·10¹⁵ = ${sci(s, 3)} m`, `<i>v</i> = 2,3·10⁻¹⁸ × ${sci(s, 3)} = ${sci(v, 3)} m s⁻¹ = ${sci(v / 1000, 3)} km s⁻¹`]) }; } });

add([2, 4], { id: 'k-rood', type: 'twee', v: 'Een verre sterrenstelsel vertoont een sterke roodverschuiving.<br><b>Betekent dit dat de sterren in dat stelsel koel zijn?</b>', o1: ['Nee', 'Ja'], a1: 0,
  o2: ['Roodverschuiving gaat over de snelheid van het stelsel; de temperatuur volgt uit de piek in het spectrum', 'Roodverschuiving betekent dat het licht roder is; rood licht hoort volgens de wet van Wien bij koele sterren', 'Roodverschuiving hoort bij een grote afstand; sterren die ver weg staan zijn daardoor altijd koeler', 'Roodverschuiving betekent dat het stelsel naar ons toe komt'], a2: 0,
  fb2: [null, 'Het hele spectrum is verschoven doordat het stelsel van ons af beweegt; dat zegt niets over de temperatuur.', 'De afstand bepaalt de temperatuur van een ster niet.', 'Roodverschuiving betekent juist van ons af.'],
  uitleg: 'Bij roodverschuiving zijn de lijnen in het spectrum naar grotere golflengtes verschoven, doordat het stelsel van ons af beweegt. De temperatuur van een ster bepaal je met de wet van Wien uit de piek in het spectrum (eventueel na correctie voor de verschuiving).' });

add([2, 4], { id: 'k-exo-ir', titel: 'Een exoplaneet direct waarnemen in het infrarood', gen(H) {
    const T = H.int(200, 900), l = KW / T;
    return { tekst: `Een exoplaneet die ver van zijn ster staat, kun je soms direct waarnemen met een infraroodcamera. De temperatuur aan het oppervlak van de planeet is ${T} K. ${K.KWT}<br>Bereken de golflengte waarbij de planeet de meeste straling uitzendt.`, antw: l, dim: 'L', sig: 2, eenheid: 'µm',
      valk: [[KW / (T + 273), 'De temperatuur staat al in kelvin.']],
      uitleg: H.uitw([`<i>T</i> = ${T} K`, '<i>k</i><sub>W</sub> = 2,90·10⁻³ m K'], 'λ<sub>max</sub>', [`λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i> = 2,90·10⁻³ / ${T} = ${sci(l, 3)} m = ${H.f(l * 1e6, 3)} µm (infrarood)`]) }; } });

/* ═══════════ §11.3 + §11.4 ═══════════ */
add([3, 4], { id: 'k-exo-T', titel: 'Exoplaneet: snelheid uit de bedekkingen', gen(H) {
    const T = H.n(3.0, 40, 2), r = H.n(0.5, 9.0, 2), v = 2 * Math.PI * r.v * 1e10 / (T.v * 86400);
    return { tekst: `Het licht van een ster wordt elke ${T.t} dagen even een beetje zwakker, doordat een exoplaneet voor de ster langs beweegt. De exoplaneet beweegt in een cirkelbaan met een straal van ${r.t}·10¹⁰ m.<br>Bereken de baansnelheid van de exoplaneet. Bedenk eerst wat de tijd tussen twee bedekkingen is.`, antw: v, dim: 'v', sig: 2, eenheid: 'km s⁻¹',
      valk: [[2 * Math.PI * r.v * 1e10 / T.v, 'Reken dagen om naar seconden.'], [Math.PI * r.v * 1e10 / (T.v * 86400), 'Tussen twee bedekkingen zit één hele omloop.']],
      uitleg: H.uitw([`<i>T</i> = ${T.t} d = ${sci(T.v * 86400, 3)} s`, `<i>r</i> = ${r.t}·10¹⁰ m`], '<i>v</i>', ['Tussen twee bedekkingen maakt de planeet één omloop: dat is de omlooptijd.', `<i>v</i> = 2π<i>r</i>/<i>T</i> = 2π × ${r.t}·10¹⁰ / ${sci(T.v * 86400, 3)} = ${sci(v, 3)} m s⁻¹`]) }; } });

add([3, 4], { id: 'k-zon-melkweg', titel: 'Omlooptijd van de zon in de Melkweg', gen(H) {
    const v = H.n(2.1, 2.4, 2), r = 2.5e20, T = 2 * Math.PI * r / (v.v * 1e5);
    return { tekst: `De zon beweegt met ${v.t}·10² km s⁻¹ in een (bijna) cirkelbaan om het centrum van de Melkweg, op 2,5·10²⁰ m afstand (1 jaar = 3,156·10⁷ s).<br>Bereken de omlooptijd van de zon in jaar.`, antw: T, dim: 't', sig: 2, eenheid: 'jaar',
      valk: [[2 * Math.PI * r / (v.v * 1e2), 'Reken km s⁻¹ om naar m s⁻¹.'], [r / (v.v * 1e5), 'De omtrek van de cirkel is 2π<i>r</i>.']],
      uitleg: H.uitw([`<i>v</i> = ${v.t}·10⁵ m s⁻¹`, '<i>r</i> = 2,5·10²⁰ m'], '<i>T</i> in jaar', [`<i>T</i> = 2π<i>r</i>/<i>v</i> = 2π × 2,5·10²⁰ / ${v.t}·10⁵ = ${sci(T, 3)} s`, `= ${sci(T, 3)} / 3,156·10⁷ = ${sci(T / JR, 3)} jaar`]) }; } });

add([3, 4], { id: 'k-schommel', type: 'twee', v: 'Een zware exoplaneet draait dicht om zijn ster. Astronomen zien de ster daardoor een beetje heen en weer bewegen.<br><b>Waarom beweegt de ster?</b>', o1: ['De planeet trekt ook aan de ster', 'De ster draait om haar eigen as', 'De zonnewind duwt de ster'], a1: 0,
  o2: ['De planeet oefent een even grote kracht uit op de ster (derde wet); ze draaien om een gemeenschappelijk punt', 'De ster is lichter dan de zware planeet, dus draait in dit geval de ster in een kleine baan om de planeet heen', 'De planeet duwt de ster steeds een stukje weg; aan de andere kant van de baan duwt hij de ster weer terug', 'Alleen de ster oefent een kracht uit'], a2: 0,
  fb2: [null, 'De ster is veel zwaarder; daardoor beweegt ze maar een klein beetje.', 'Gravitatie trekt altijd aan.', 'Krachten komen altijd in paren (derde wet van Newton).'],
  uitleg: 'De ster trekt aan de planeet, en de planeet even hard aan de ster. Beide draaien om een gemeenschappelijk middelpunt. Bij een zware planeet dicht bij de ster is de beweging van de ster te meten.' });

window.COMBI.h5h11 = L;
})();
