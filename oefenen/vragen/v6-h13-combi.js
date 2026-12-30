/* Individueel oefenen – Combineren VWO 6 · H13 Gravitatie, sinds 17 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §13.1 + §13.2', '§13.1 t/m §13.3' en '§13.1 t/m §13.4' van; de engine verdeelt de paragrafen evenredig.
   Niveau zoals Rekenen – gevorderd. Zoals in H13: BiNaS-waarden (7e editie) zoekt de leerling op (5, 7A, 31, 32C); de derde wet
   van Kepler staat in de vraag. Gravitatie-energie is negatief (mogNeg). Gebruikt window.V6H13 uit v6-h13-1.js.
   Geen opgaven uit v6-h13-toets.js hergebruikt (ISS, supermaan, planetoïde, exoplaneet, Sagittarius A*, Andromeda, donkere
   materie, vanuit een baan ontsnappen). LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const V = window.V6H13, G = 6.674e-11, AE = 1.496e11, C = 2.998e8, MZ = 1.9884e30, MA = 5.972e24, RA = 6.371e6, D = 86400, JR = 3.156e7;
const LET = t => `<span class="let">${t}</span>`;
const kom = x => String(x).replace('.', ',');
const BG = 'Zoek <i>G</i> op in BiNaS tabel 7A';
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §13.1 + §13.2 ═══════════ */
add([1, 2], { id: 'k-zon-AE', titel: 'Kracht van de zon op een planetoïde op n AE', gen(H) {
    const n = H.n(1.5, 5.0, 2), m = H.n(1.0, 9.0, 2), mac = H.kies([14, 15, 16]), M = m.v * 10 ** mac, r = n.v * AE, F = G * MZ * M / r ** 2;
    return { tekst: `Een planetoïde met een massa van ${m.t}·10${String(mac).replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])} kg staat op ${n.t} AE van de zon. ${BG}, de AE in tabel 5 en de massa van de zon in tabel 32C.<br>Bereken de gravitatiekracht van de zon op de planetoïde.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
      valk: [[G * MZ * M / r, 'Kwadrateer de afstand: <i>F</i> = <i>GMm</i>/<i>r</i>².'], [G * MZ * M / n.v ** 2, 'Reken AE om naar meter.']],
      uitleg: H.uitw([`<i>r</i> = ${n.t} × 1,496·10¹¹ = ${H.f(r, 3)} m`, `<i>M</i><sub>zon</sub> = 1,9884·10³⁰ kg, <i>m</i> = ${H.f(M, 2)} kg`], '<i>F</i><sub>g</sub>', [`<i>F</i><sub>g</sub> = <i>GMm</i>/<i>r</i>² = 6,674·10⁻¹¹ × 1,9884·10³⁰ × ${H.f(M, 2)} / (${H.f(r, 3)})² = ${H.f(F, 3)} N`]) }; } });

add([1, 2], { id: 'k-radar-maan', titel: 'Afstand met een radarpuls, dan de gravitatieversnelling', gen(H) {
    const t = H.n(2.40, 2.70, 3), r = C * t.v / 2, a = G * MA / r ** 2;
    return { tekst: `Een radarpuls naar de maan is ${t.t} s onderweg, heen en terug. Neem aan dat dit de afstand tussen de middelpunten is. Zoek <i>c</i> en <i>G</i> op in BiNaS tabel 7A en de massa van de aarde in tabel 31.<br>Bereken de gravitatieversnelling door de aarde op die afstand.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
      valk: [[G * MA / (C * t.v) ** 2, 'De puls gaat heen én terug: de afstand is <i>c</i>·<i>t</i>/2.']],
      uitleg: H.uitw([`<i>t</i> = ${t.t} s (heen en terug), <i>c</i> = 2,998·10⁸ m s⁻¹`, '<i>M</i><sub>aarde</sub> = 5,972·10²⁴ kg'], '<i>a</i><sub>g</sub>', [`<i>r</i> = <i>c</i>·<i>t</i>/2 = ${H.f(r, 4)} m`, `<i>a</i><sub>g</sub> = <i>GM</i>/<i>r</i>² = 6,674·10⁻¹¹ × 5,972·10²⁴ / (${H.f(r, 4)})² = ${H.f(a, 3)} m s⁻²`]) }; } });

add([1, 2], { id: 'k-zon-maan', type: 'twee', v: 'De maan draait om de aarde. Toch is de gravitatiekracht van de zon op de maan ruim twee keer zo groot als die van de aarde.<br><b>Hoe kan de zon zo hard trekken, terwijl hij 390 keer zo ver weg staat?</b>',
  o1: ['De zon heeft een veel grotere massa', 'De zon trekt alleen overdag', 'De afstand speelt geen rol bij gravitatie'], a1: 0,
  o2: ['De massa is 3,3·10⁵ keer zo groot, de afstand maakt het maar 390² ≈ 1,5·10⁵ keer kleiner', 'Het licht van de zon duwt de maan ook nog weg, en die kracht telt op bij de gravitatiekracht', 'De maan staat bij nieuwe maan dichter bij de zon dan bij de aarde, dus de afstand telt niet'], a2: 0,
  fb1: [null, 'Gravitatie werkt altijd, dag en nacht.', '<i>F</i> = <i>GMm</i>/<i>r</i>²: de afstand speelt juist een grote rol.'],
  uitleg: '<i>F</i> = <i>GMm</i>/<i>r</i>². De zon is 3,3·10⁵ keer zo zwaar als de aarde; de afstand is 390 keer zo groot, wat de kracht 390² ≈ 1,5·10⁵ keer kleiner maakt. Netto ruim 2 keer zo groot. De maan draait toch om de aarde, omdat de zon aarde en maan bijna even hard aantrekt.' });

/* ═══════════ … + §13.3 ═══════════ */
add([1, 3], { id: 'k-baansnelheid-AE', titel: 'Baansnelheid van een planeet uit AE en jaren', gen(H) {
    const k = H.kies(['Mars', 'Jupiter', 'Saturnus', 'Venus', 'Mercurius']), p = V.P[k], nAE = p.r / AE, Tj = p.T / JR, v = 2 * Math.PI * p.r / p.T;
    return { tekst: `${k} staat gemiddeld ${H.f(nAE, 3)} AE van de zon en heeft een omlooptijd van ${H.f(Tj, 3)} jaar. Zoek de AE en de lengte van een jaar (in s) op in BiNaS tabel 5.<br>Bereken de baansnelheid van ${k} in km s⁻¹.`, antw: v, dim: 'v', sig: 2, eenheid: 'km s⁻¹',
      valk: [[Math.PI * p.r / p.T, 'De omtrek van de baan is 2π<i>r</i>.']],
      uitleg: H.uitw([`<i>r</i> = ${H.f(nAE, 3)} × 1,496·10¹¹ = ${H.f(p.r, 3)} m`, `<i>T</i> = ${H.f(Tj, 3)} × 3,156·10⁷ = ${H.f(p.T, 3)} s`], '<i>v</i>', [`<i>v</i> = 2π<i>r</i>/<i>T</i> = 2π × ${H.f(p.r, 3)} / ${H.f(p.T, 3)} = ${H.f(v, 3)} m s⁻¹ = ${H.f(v / 1000, 3)} km s⁻¹`]) }; } });

add([1, 3], { id: 'k-binnen-sneller', type: 'twee', v: 'Mercurius staat dichter bij de zon dan de aarde.<br><b>Hoe is de baansnelheid van Mercurius vergeleken met die van de aarde?</b>',
  o1: ['Groter', 'Kleiner', 'Even groot'], a1: 0,
  o2: ['<i>v</i> = √(<i>GM</i>/<i>r</i>): een kleinere <i>r</i> geeft een grotere <i>v</i>', 'Mercurius heeft een kleinere baan, dus een kleinere snelheid', 'Alle planeten draaien even snel'], a2: 0,
  fb1: [null, 'De omlooptijd is kleiner, maar de snelheid juist groter.', 'Kijk naar <i>v</i> = √(<i>GM</i>/<i>r</i>).'],
  uitleg: 'Dichter bij de zon is de gravitatiekracht groter, dus is een grotere snelheid nodig voor de cirkelbaan: <i>v</i> = √(<i>GM</i>/<i>r</i>). Mercurius gaat ongeveer 48 km s⁻¹, de aarde 30 km s⁻¹.' });

/* ═══════════ … + §13.4 ═══════════ */
add([1, 4], { id: 'k-sonde-ontsnap-zon', titel: 'Energie om aan de zon te ontsnappen vanaf n AE', gen(H) {
    const n = H.n(1.0, 10, 2), m = H.n(500, 3000, 2), r = n.v * AE, E = G * MZ * m.v / r;
    return { tekst: `Een ruimtesonde van ${m.t} kg staat (in rust ten opzichte van de zon) op ${n.t} AE van de zon. ${BG}, de AE in tabel 5 en de massa van de zon in tabel 32C. Verwaarloos de invloed van planeten.<br>Bereken hoeveel energie de sonde minstens moet krijgen om aan de zon te ontsnappen.`, antw: E, dim: 'E', sig: 2, eenheid: H.kies(['J', 'GJ']),
      valk: [[G * MZ * m.v / r ** 2, 'Dat is de kracht. De energie is <i>GMm</i>/<i>r</i> (zonder kwadraat).']],
      uitleg: H.uitw([`<i>r</i> = ${n.t} AE = ${H.f(r, 3)} m, <i>m</i> = ${m.t} kg`, '<i>M</i><sub>zon</sub> = 1,9884·10³⁰ kg'], 'Δ<i>E</i>', [`<i>E</i><sub>g</sub> = −<i>GMm</i>/<i>r</i> = −6,674·10⁻¹¹ × 1,9884·10³⁰ × ${m.t} / ${H.f(r, 3)} = −${H.f(E, 3)} J`, 'Ontsnappen: van <i>E</i><sub>g</sub> naar 0 (oneindig ver weg)', `Δ<i>E</i> = ${H.f(E, 3)} J`]) }; } });

add([1, 4], { id: 'k-eg-verder', type: 'twee', v: 'Een komeet beweegt van 1 AE naar 5 AE van de zon.<br><b>Wat gebeurt er met de gravitatie-energie van de komeet?</b>',
  o1: ['Die neemt toe (wordt minder negatief)', 'Die neemt af (wordt meer negatief)', 'Die blijft gelijk'], a1: 0,
  o2: ['<i>E</i><sub>g</sub> = −<i>GMm</i>/<i>r</i>: bij grotere <i>r</i> ligt <i>E</i><sub>g</sub> dichter bij 0', 'De gravitatiekracht is kleiner, dus ook de energie', 'Energie is behouden'], a2: 0,
  fb1: [null, 'Let op het minteken: −1/5 is groter dan −1.', 'De komeet verliest juist kinetische energie.'],
  fb2: [null, 'De energie is negatief: kleiner in grootte betekent groter.', 'De totale energie is behouden; <i>E</i><sub>g</sub> zelf verandert.'],
  uitleg: '<i>E</i><sub>g</sub> = −<i>GMm</i>/<i>r</i>. Van 1 naar 5 AE wordt de grootte 5 keer zo klein, dus <i>E</i><sub>g</sub> gaat van −<i>X</i> naar −<i>X</i>/5: hij neemt toe. Dat gaat ten koste van de kinetische energie: de komeet wordt langzamer.' });

/* ═══════════ §13.2 + … ═══════════ */
add([2, 3], { id: 'k-scheervlucht', titel: 'Omlooptijd vlak boven het oppervlak uit g en R', gen(H) {
    const k = H.kies(['Mars', 'Mercurius', 'Venus', 'Maan', 'Aarde']), p = V.P[k], T = 2 * Math.PI * Math.sqrt(p.R / p.g);
    return { tekst: `Een satelliet draait vlak boven het oppervlak van ${V.naamVan(k)} (verwaarloos de hoogte en een eventuele atmosfeer). Zoek de straal en de valversnelling van ${V.naamVan(k)} op in BiNaS tabel 31.<br>Bereken de omlooptijd van de satelliet.`, antw: T, dim: 't', sig: 2, eenheid: 'min',
      valk: [[Math.PI * Math.sqrt(p.R / p.g), 'De omtrek is 2π<i>R</i>.'], [2 * Math.PI * p.R / Math.sqrt(p.g), 'Gebruik <i>g</i> = <i>v</i>²/<i>R</i> → <i>v</i> = √(<i>gR</i>).']],
      uitleg: H.uitw([`<i>R</i> = ${H.f(p.R, 4)} m, <i>g</i> = ${kom(p.g)} m s⁻² (BiNaS 31)`], '<i>T</i>', ['De gravitatiekracht <i>mg</i> levert de middelpuntzoekende kracht: <i>mg</i> = <i>mv</i>²/<i>R</i>', `<i>v</i> = √(<i>gR</i>) = ${H.f(Math.sqrt(p.g * p.R), 3)} m s⁻¹`, `<i>T</i> = 2π<i>R</i>/<i>v</i> = ${H.f(T, 3)} s = ${H.f(T / 60, 3)} min`]) }; } });

add([2, 3], { id: 'k-dubbelster', titel: 'Omlooptijd van een dubbelster', gen(H) {
    const m = H.n(0.50, 3.0, 2), d = H.n(0.20, 2.0, 2), M = m.v * MZ, dd = d.v * AE, v = Math.sqrt(G * M / (2 * dd)), T = Math.PI * dd / v;
    return { tekst: `Twee even zware sterren (elk ${m.t} keer de massa van de zon) draaien in een cirkelbaan om hun gezamenlijke middelpunt, dat precies tussen hen in ligt. Hun onderlinge afstand is ${d.t} AE. ${BG} en de zonsmassa in tabel 32C.<br>Bereken de omlooptijd in dagen.`, antw: T, dim: 't', sig: 2, eenheid: 'dag',
      valk: [[2 * Math.PI * dd / Math.sqrt(G * M / dd), 'De baanstraal is de halve afstand, maar in de gravitatiekracht staat de hele afstand.']],
      uitleg: H.uitw([`<i>M</i> = ${m.t} × 1,9884·10³⁰ = ${H.f(M, 3)} kg per ster`, `<i>d</i> = ${d.t} AE = ${H.f(dd, 3)} m, baanstraal <i>r</i> = <i>d</i>/2`], '<i>T</i>', ['<i>F</i><sub>g</sub> = <i>GM</i>²/<i>d</i>² = <i>F</i><sub>mpz</sub> = <i>Mv</i>²/(<i>d</i>/2) → <i>v</i>² = <i>GM</i>/(2<i>d</i>)', `<i>v</i> = ${H.f(v, 3)} m s⁻¹`, `<i>T</i> = 2π(<i>d</i>/2)/<i>v</i> = ${H.f(T, 3)} s = ${H.f(T / D, 3)} dagen`]) }; } });

add([2, 3], { id: 'k-gewichtloos', type: 'twee', v: 'Astronauten in het ISS (400 km hoogte) zweven. Op die hoogte is de gravitatieversnelling nog ongeveer 8,7 m s⁻².<br><b>Waarom zweven ze dan toch?</b>',
  o1: ['Ze vallen samen met het ISS voortdurend om de aarde heen', 'Op die hoogte is de zwaartekracht te klein om ze te laten vallen', 'De luchtdruk in het ISS houdt ze omhoog'], a1: 0,
  o2: ['De gravitatiekracht wordt helemaal gebruikt als middelpuntzoekende kracht; er is geen normaalkracht', 'Boven de atmosfeer is <i>g</i> = 0; er is geen gravitatiekracht en dus ook geen middelpuntzoekende kracht', 'Het ISS beweegt zo snel dat de middelpuntvliedende kracht groter wordt dan de gravitatiekracht'], a2: 0,
  fb1: [null, '<i>g</i> is daar nog ongeveer 89% van die op aarde.', 'Luchtdruk werkt in alle richtingen.'],
  fb2: [null, 'Dat klopt niet: <i>g</i> = <i>GM</i>/<i>r</i>² is daar nog 8,7 m s⁻².', 'De zwaartekracht valt niet weg; hij houdt het ISS juist in de baan.'],
  uitleg: 'Het ISS en de astronauten zijn in vrije val: de gravitatiekracht zorgt precies voor de middelpuntzoekende kracht. Omdat alles even snel valt, duwt de vloer niet tegen je voeten: je voelt je gewichtloos.' });

add([2, 4], { id: 'k-ontsnap-gR', titel: 'Ontsnappingssnelheid uit g en straal', gen(H) {
    const k = H.kies(['Mars', 'Mercurius', 'Venus', 'Maan', 'Jupiter']), p = V.P[k], v = Math.sqrt(2 * p.g * p.R);
    return { tekst: `Zoek de valversnelling aan het oppervlak en de straal van ${V.naamVan(k)} op in BiNaS tabel 31 (gebruik niet de massa en niet de ontsnappingssnelheid uit de tabel).<br>Bereken de ontsnappingssnelheid van ${V.naamVan(k)}.`, antw: v, dim: 'v', sig: 2, eenheid: 'km s⁻¹',
      valk: [[Math.sqrt(p.g * p.R), 'Dat is de baansnelheid vlak boven het oppervlak. Voor ontsnappen geldt ½<i>mv</i>² = <i>GMm</i>/<i>R</i>.']],
      uitleg: H.uitw([`<i>g</i> = ${kom(p.g)} m s⁻², <i>R</i> = ${H.f(p.R, 4)} m`], '<i>v</i><sub>o</sub>', ['<i>g</i> = <i>GM</i>/<i>R</i>² → <i>GM</i> = <i>gR</i>²', 'Ontsnappen: ½<i>mv</i>² = <i>GMm</i>/<i>R</i> → <i>v</i> = √(2<i>GM</i>/<i>R</i>) = √(2<i>gR</i>)', `<i>v</i> = √(2 × ${kom(p.g)} × ${H.f(p.R, 4)}) = ${H.f(v, 3)} m s⁻¹`, LET(`Vergelijk met BiNaS 31: ${H.f(p.vo / 1000, 3)} km s⁻¹.`)]) }; } });

add([2, 4], { id: 'k-hoogte-mgh', titel: 'Energie om een sonde 1000 km op te tillen: mgh of ΔEg?', gen(H) {
    const h = H.kies([500, 1000, 2000, 5000]), m = H.n(100, 900, 2), dE = G * MA * m.v * (1 / RA - 1 / (RA + h * 1e3)), mgh = m.v * 9.81 * h * 1e3, p = (mgh - dE) / dE * 100;
    return { tekst: `Een meetinstrument van ${m.t} kg wordt vanaf het aardoppervlak recht omhoog gebracht tot ${h} km hoogte (en staat daar even stil). Zoek <i>G</i> op in BiNaS tabel 7A en massa en straal van de aarde in tabel 31.<br>Bereken met de gravitatie-energie hoeveel energie daarvoor nodig is.`, antw: dE, dim: 'E', sig: 2, eenheid: H.kies(['J', 'GJ']),
      valk: [[mgh, 'Dat is <i>mgh</i> met <i>g</i> = 9,81: op deze hoogte is <i>g</i> merkbaar kleiner. Gebruik Δ<i>E</i><sub>g</sub>.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>h</i> = ${h} km`, '<i>M</i> = 5,972·10²⁴ kg, <i>R</i> = 6,371·10⁶ m'], 'Δ<i>E</i><sub>g</sub>', [`<i>E</i><sub>g</sub> = −<i>GMm</i>/<i>r</i> met <i>r</i>₁ = ${H.f(RA, 4)} m en <i>r</i>₂ = ${H.f(RA + h * 1e3, 4)} m`, `Δ<i>E</i><sub>g</sub> = <i>GMm</i>(1/<i>r</i>₁ − 1/<i>r</i>₂) = ${H.f(dE, 3)} J`, LET(`Met <i>mgh</i> zou je ${H.f(p, 2)}% te veel krijgen.`)]) }; } });

/* ═══════════ §13.3 + §13.4 ═══════════ */
add([3, 4], { id: 'k-baan-Etot', titel: 'Totale energie van een satelliet in een cirkelbaan', gen(H) {
    const h = H.kies([400, 800, 1500, 5000, 20000]), m = H.n(200, 2000, 2), r = RA + h * 1e3, v2 = G * MA / r, Ek = 0.5 * m.v * v2, Eg = -G * MA * m.v / r, E = Ek + Eg;
    return { tekst: `Een satelliet van ${m.t} kg draait in een cirkelbaan ${h} km boven het aardoppervlak. Zoek <i>G</i> op in BiNaS tabel 7A en massa en straal van de aarde in tabel 31.<br>Bereken de totale energie <i>E</i><sub>k</sub> + <i>E</i><sub>g</sub> van de satelliet (let op het teken).`, antw: E, dim: 'E', sig: 2, eenheid: H.kies(['J', 'GJ']), mogNeg: true,
      valk: [[Ek - Eg, 'Gravitatie-energie is negatief: <i>E</i><sub>g</sub> = −<i>GMm</i>/<i>r</i>.'], [-E, 'Let op het teken: de totale energie in een baan is negatief.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>r</i> = <i>R</i> + <i>h</i> = ${H.f(r, 4)} m`], '<i>E</i><sub>tot</sub>', [`Cirkelbaan: <i>v</i>² = <i>GM</i>/<i>r</i> = ${H.f(v2, 3)} m² s⁻² → <i>E</i><sub>k</sub> = ½<i>mv</i>² = ${H.f(Ek, 3)} J`, `<i>E</i><sub>g</sub> = −<i>GMm</i>/<i>r</i> = ${H.f(Eg, 3)} J`, `<i>E</i><sub>tot</sub> = ${H.f(Ek, 3)} + (${H.f(Eg, 3)}) = ${H.f(E, 3)} J`, LET('In een cirkelbaan is <i>E</i><sub>tot</sub> = ½<i>E</i><sub>g</sub> = −<i>E</i><sub>k</sub>.')]) }; } });

add([3, 4], { id: 'k-geo-Eg', titel: 'Gravitatie-energie van een geostationaire satelliet', gen(H) {
    const m = H.n(1000, 5000, 2), T = 86164, r = Math.cbrt(G * MA * T * T / (4 * Math.PI ** 2)), Eg = -G * MA * m.v / r;
    return { tekst: `Een geostationaire satelliet (${m.t} kg) draait in precies één sterrendag (86 164 s) om de aarde. Voor een cirkelbaan geldt de derde wet van Kepler: <i>r</i>³/<i>T</i>² = <i>GM</i>/(4π²). Zoek <i>G</i> op in BiNaS tabel 7A en de massa van de aarde in tabel 31.<br>Bereken de gravitatie-energie van de satelliet (let op het teken).`, antw: Eg, dim: 'E', sig: 2, eenheid: H.kies(['J', 'GJ']), mogNeg: true,
      valk: [[-Eg, 'Gravitatie-energie is negatief.'], [-G * MA * m.v / (r - RA), '<i>r</i> is de afstand tot het middelpunt van de aarde, niet de hoogte.']],
      uitleg: H.uitw([`<i>T</i> = 86 164 s, <i>m</i> = ${m.t} kg`, '<i>M</i> = 5,972·10²⁴ kg'], '<i>E</i><sub>g</sub>', [`<i>r</i> = ∛(<i>GMT</i>²/(4π²)) = ${H.f(r, 4)} m`, `<i>E</i><sub>g</sub> = −<i>GMm</i>/<i>r</i> = ${H.f(Eg, 3)} J`]) }; } });

add([3, 4], { id: 'k-wortel2', type: 'twee', v: 'Een satelliet draait in een cirkelbaan met baansnelheid <i>v</i>.<br><b>Welke snelheid heeft hij op die plek nodig om te ontsnappen?</b>',
  o1: ['√2 · <i>v</i>', '2<i>v</i>', '<i>v</i>'], a1: 0,
  o2: ['Baan: <i>v</i>² = <i>GM</i>/<i>r</i>; ontsnappen: <i>v</i><sub>o</sub>² = 2<i>GM</i>/<i>r</i>', 'Je moet de kinetische energie verdubbelen, dus de snelheid ook', 'Een satelliet in een baan is al ontsnapt'], a2: 0,
  fb1: [null, 'Dan wordt <i>E</i><sub>k</sub> 4 keer zo groot; 2 keer is genoeg.', 'Dan blijft hij in dezelfde baan.'],
  fb2: [null, '<i>E</i><sub>k</sub> ∝ <i>v</i>²: dubbele <i>E</i><sub>k</sub> = √2 keer de snelheid.', 'Hij zit nog vast in het gravitatieveld.'],
  uitleg: 'In de baan: ½<i>mv</i>² = <i>GMm</i>/(2<i>r</i>). Ontsnappen: ½<i>mv</i><sub>o</sub>² = <i>GMm</i>/<i>r</i>, twee keer zoveel kinetische energie. Dus <i>v</i><sub>o</sub> = √2·<i>v</i>.' });

window.COMBI.v6h13 = L;
})();
