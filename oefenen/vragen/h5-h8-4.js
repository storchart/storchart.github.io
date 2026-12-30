/* Individueel oefenen – HAVO 5 · H8 Energie · §8.4 Rendement en chemische energie
   Bron: Polaris natuurkunde havo 5, blz. 82–87 (theorie blz. 82–83, opgaven 36–51).
   HAVO-niveau: η = E_nuttig/E_in = P_nuttig/P_in, E_ch = r_V·V en E_ch = r_m·m. Passende vragen en sjablonen komen uit v5-h8-5.js
   (vwo §8.5 Rendement en chemische energie) via H5H8.neem. Stookwaarden: in Rekenen – basis in de vraag, in Rekenen – gevorderd
   en de toets zoekt de leerling ze zelf op in BiNaS tabel 28B (7e editie, waarden in H5H8.STOOK).
   Q = cmΔT (voorkennis havo 4 H6) alleen in gevorderd, met c van water in de vraag.
   Eigen havo-sommen: sporten op glucose (voorbeeld 7), elektrische auto (voorbeeld 6), zonnepaneel, auto op benzine,
   douche op aardgas, scooter op benzine, centrale op steenkool. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H5H8, G = K.G, S = K.STOOK;
const eta = 'η', En = '<i>E</i><sub>nuttig</sub>', Ein = '<i>E</i><sub>in</sub>', Ech = '<i>E</i><sub>ch</sub>', rV = '<i>r</i><sub>V</sub>', rm = '<i>r</i><sub>m</sub>';
const B28 = 'Zoek de stookwaarde op in BiNaS tabel 28B.';

window.OEFENSETS['h5h8-4'] = K.schoon({
  titel: '§8.4 Rendement en chemische energie',
  boek: 'Polaris havo 5, §8.4 (blz. 82–83)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', type: 'mc', info: 'Rendement, stookwaarde en chemische energie.',
    items: K.neem('v5h8-5', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't06', 't07', 't08', 't09', 't10', 't11']).concat([
    { id: 'h01', v: 'Welke formule voor de chemische energie gebruik je voor een <b>vloeibare</b> brandstof zoals benzine?', o: ['<i>E</i><sub>ch</sub> = <i>r</i><sub>V</sub><i>V</i>', '<i>E</i><sub>ch</sub> = <i>r</i><sub>m</sub><i>m</i>', '<i>E</i><sub>ch</sub> = <i>r</i><sub>V</sub>/<i>V</i>', '<i>E</i><sub>ch</sub> = <i>Pt</i>'], a: 0,
      uitleg: 'Voor gassen en vloeistoffen gebruik je de stookwaarde per m³: <i>E</i><sub>ch</sub> = <i>r</i><sub>V</sub><i>V</i>. Voor vaste brandstoffen <i>E</i><sub>ch</sub> = <i>r</i><sub>m</sub><i>m</i>.' },
    { id: 'h02', v: 'Waar vind je de stookwaarden van brandstoffen?', o: ['In het tabellenboek (BiNaS)', 'Alleen op de verpakking', 'Je berekent ze met η', 'Ze zijn voor alle brandstoffen gelijk'], a: 0,
      uitleg: 'De stookwaarde is een stofeigenschap; je vindt hem in het tabellenboek (BiNaS tabel 28B).' },
    { id: 'h03', v: 'Bij het opladen van de accu van een elektrische auto wordt elektrische energie omgezet in…', o: ['chemische energie', 'kinetische energie', 'stralingsenergie', 'zwaarte-energie'], a: 0,
      uitleg: 'In de accu wordt de energie opgeslagen als chemische energie; bij het rijden wordt die weer elektrische energie en daarna kinetische energie.' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eén stap: rendement, toegevoerde of nuttige energie, en <i>E</i><sub>ch</sub> = <i>r</i><sub>V</sub><i>V</i> of <i>r</i><sub>m</sub><i>m</i> (stookwaarde in de vraag).',
    templates: K.neem('v5h8-5', 'basis', ['b-eta', 'b-ein', 'b-rv', 'b-rm', 'b-pn', 'b-keten']).concat([
    { id: 'b-en', titel: '<i>E</i><sub>nuttig</sub> uit η', gen(H) {
        const P = H.int(5, 25) * 100, t = H.n(3, 20, 2), e = H.int(60, 95); const Ei = P * t.v, E = Ei * e / 100;
        return { tekst: `Een elektromotor neemt ${t.t} s lang een vermogen van ${P} W op. Het rendement is ${e}%.<br>Bereken de nuttige energie die de motor levert.`, antw: E, dim: 'E', sig: 2, eenheid: H.kies(['J', 'kJ']),
          valk: [[Ei, 'Dat is de toegevoerde energie. Vermenigvuldig nog met het rendement.'], [Ei / (e / 100), 'De nuttige energie is kleiner dan de toegevoerde energie.']],
          uitleg: H.uitw([`<i>P</i><sub>in</sub> = ${P} W, <i>t</i> = ${t.t} s`, `η = ${e}% = ${H.f(e / 100, 2)}`], En, [`${Ein} = <i>Pt</i> = ${P} × ${t.t} = ${H.f(Ei, 3)} J`, `${En} = η·${Ein} = ${H.f(e / 100, 2)} × ${H.f(Ei, 3)} = ${H.f(E, 3)} J`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', type: 'mc', info: 'Nuttige en toegevoerde energie, rendement en stookwaarde.',
    items: K.neem('v5h8-5', 'uitleg', ['u01', 'u02', 'u03', 'u04', 'u05', 'u06', 'u07', 'u09']).concat([
    { id: 'h-lamp', type: 'twee', v: 'Een gloeilamp en een ledlamp geven evenveel licht. De gloeilamp gebruikt 40 W, de ledlamp 4,0 W.<br><b>Welke lamp heeft het grootste rendement?</b>', o1: ['De ledlamp', 'De gloeilamp'], a1: 0,
      o2: ['Ze leveren hetzelfde nuttige vermogen (licht) met minder toegevoerd vermogen', 'Ze zetten een groter deel van de energie om in warmte, en daardoor geven ze licht', 'Een groter toegevoerd vermogen betekent altijd een groter rendement', 'Het rendement van lampen is altijd 100%'], a2: 0,
      fb1: [null, 'Vergelijk <i>P</i><sub>nuttig</sub>/<i>P</i><sub>in</sub> voor beide lampen.'], fb2: [null, 'Juist de gloeilamp zet veel energie om in warmte.', 'Een groot toegevoerd vermogen maakt het rendement juist kleiner.', 'Bij elke omzetting ontstaat warmte.'],
      uitleg: 'η = <i>P</i><sub>nuttig</sub>/<i>P</i><sub>in</sub>. Hetzelfde licht met 10× zo weinig vermogen: de ledlamp heeft een veel groter rendement.' },
    { id: 'h-zweten', type: 'twee', v: 'Je spieren hebben een rendement van ongeveer 20%.<br><b>Waarom ga je zweten als je hard fietst?</b>', o1: ['Er ontstaat veel warmte', 'Je spieren worden koud'], a1: 0,
      o2: ['Ongeveer 80% van de chemische energie wordt warmte; die moet je lichaam kwijt', 'Ongeveer 20% van de chemische energie wordt zweet; dat levert extra kracht op', 'Bij het fietsen wordt je zwaarte-energie omgezet in warmte en in zweet', 'Het rendement van zweten is 100%'], a2: 0,
      fb1: [null, 'Denk aan wat er met de niet-nuttige energie gebeurt.'], fb2: [null, 'Zweten koelt je af; het levert geen energie.', 'Het gaat om de chemische energie in je lichaam.', 'Dat zegt niets over de warmte die je kwijt moet.'],
      uitleg: 'Van de chemische energie wordt maar ongeveer 20% arbeid; de rest wordt warmte. Door te zweten raakt je lichaam die warmte kwijt.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🚀', info: 'Meerdere stappen met rendement en chemische energie; stookwaarden zoek je op in BiNaS 28B.',
    templates: K.neem('v5h8-5', 'gevorderd', ['g-eauto', 'g-waterkracht', 'g-ebike']).concat([
    { id: 'g-glucose', titel: 'Sporten: hoeveel glucose?', steun: ['b-ein', 'b-rm'], gen(H) {
        const P = H.int(10, 25) * 10, t = H.int(10, 60), e = H.int(18, 25); const En_ = P * t * 60, Ei = En_ / (e / 100), m = Ei / 1.56e7;
        return { tekst: `Tijdens het sporten verbrand je glucose met een stookwaarde van 1,56·10⁷ J kg⁻¹. Je levert ${t} minuten lang een nuttig vermogen van ${P} W. Het rendement van je spieren is ${e}%.<br>Bereken hoeveel gram glucose je verbrandt.`, antw: m, dim: 'm', sig: 2, eenheid: 'g',
          valk: [[En_ / 1.56e7, 'Je spieren hebben een rendement: er is meer chemische energie nodig dan de nuttige energie.'], [P * t / (e / 100) / 1.56e7, 'Reken de tijd om naar seconden.']],
          uitleg: H.uitw([`<i>P</i> = ${P} W, <i>t</i> = ${t} min = ${t * 60} s`, `η = ${e}% = ${H.f(e / 100, 2)}`, `${rm} = 1,56·10⁷ J kg⁻¹`], '<i>m</i>', [`${En} = <i>Pt</i> = ${P} × ${t * 60} = ${H.f(En_, 3)} J`, `${Ein} = ${En}/η = ${H.f(En_, 3)} / ${H.f(e / 100, 2)} = ${H.f(Ei, 3)} J`, `<i>m</i> = ${Ech}/${rm} = ${H.f(Ei, 3)} / 1,56·10⁷ = ${H.f(m, 3)} kg = ${H.f(m * 1000, 3)} g`]) }; } },
    { id: 'g-accu-rest', titel: 'Elektrische auto: energie die over is', steun: ['b-ein'], gen(H) {
        const Ea = H.int(40, 80), per = H.int(14, 20), s = H.int(8, 25) * 10, e = H.int(80, 92); const En_ = per * s / 100, Ei = En_ / (e / 100), R = Ea - Ei;
        if (R < 3) return this.gen(H);
        return { tekst: `De volle accu van een elektrische auto bevat ${Ea} kWh chemische energie. Het rendement van de elektromotor is ${e}%. De motor levert ${per} kWh nuttige energie per 100 km.<br>Bereken hoeveel energie er na een rit van ${s} km nog in de accu zit.`, antw: R * 3.6e6, dim: 'E', sig: 2, eenheid: 'kWh',
          valk: [[(Ea - En_) * 3.6e6, 'De accu levert meer dan de nuttige energie: deel door het rendement.'], [Ei * 3.6e6, 'Dat is wat er gebruikt is. Gevraagd is wat er over is.']],
          uitleg: H.uitw([`<i>E</i><sub>accu</sub> = ${Ea} kWh`, `η = ${e}% = ${H.f(e / 100, 2)}`, `${per} kWh nuttig per 100 km, <i>s</i> = ${s} km`], 'energie in de accu na de rit', [`${En} = ${s}/100 × ${per} = ${H.f(En_, 3)} kWh`, `${Ein} = ${En}/η = ${H.f(En_, 3)} / ${H.f(e / 100, 2)} = ${H.f(Ei, 3)} kWh`, `over: ${Ea} − ${H.f(Ei, 3)} = ${H.f(R, 3)} kWh`]) }; } },
    { id: 'g-zonnepaneel', titel: 'Zonnepaneel: rendement', steun: ['b-eta'], gen(H) {
        const l = H.n(1.40, 1.80, 3), b = H.n(0.95, 1.15, 3), P = H.int(18, 30) * 10; const A = l.v * b.v, Pi = 1000 * A, e = P / Pi * 100;
        return { tekst: `Op een zonnige dag valt er 1000 W zonlicht per m² op een zonnepaneel van ${l.t} m bij ${b.t} m. Het paneel levert dan een elektrisch vermogen van ${P} W.<br>Bereken het rendement van het zonnepaneel in procent.`, antw: e, dim: 'pct', sig: 2,
          valk: [[P / 1000 * 100, 'Het paneel is groter dan 1 m²: bereken eerst de oppervlakte.']],
          uitleg: H.uitw([`<i>A</i> = ${l.t} × ${b.t} m²`, `${P} W elektrisch`], 'η', [`<i>A</i> = ${H.f(A, 3)} m² → <i>P</i><sub>in</sub> = 1000 × ${H.f(A, 3)} = ${H.f(Pi, 3)} W`, `η = <i>P</i><sub>nuttig</sub>/<i>P</i><sub>in</sub> = ${P} / ${H.f(Pi, 3)} × 100% = ${H.f(e, 3)}%`]) }; } },
    { id: 'g-benzine-f', titel: 'Auto op benzine: motorkracht (BiNaS)', steun: ['b-rv', 'b-ein'], gen(H) {
        const L = H.n(4.0, 8.0, 2), e = H.int(25, 35); const E = S.vloeibaar.benzine * L.v / 1000, En_ = E * e / 100, F = En_ / 1e5;
        return { tekst: `Een auto op benzine verbruikt ${L.t} L per 100 km bij constante snelheid. Het rendement van de motor is ${e}%. ${B28}<br>Bereken de gemiddelde motorkracht.`, antw: F, dim: 'F', sig: 2,
          valk: [[E / 1e5, 'Gebruik alleen de nuttige energie: vermenigvuldig met het rendement.'], [En_ / 100, 'Reken 100 km om naar meter.'], [En_ / 1e5 * 1000, '1 L = 10⁻³ m³.']],
          uitleg: H.uitw([`<i>V</i> = ${L.t} L = ${H.f(L.v / 1000, 3)} m³ per 100 km`, `${rV} = 33·10⁹ J m⁻³ (BiNaS 28B)`, `η = ${e}%`], '<i>F</i><sub>motor</sub>', [`${Ech} = ${rV}<i>V</i> = 33·10⁹ × ${H.f(L.v / 1000, 3)} = ${H.f(E, 3)} J`, `${En} = ${H.f(e / 100, 2)} × ${H.f(E, 3)} = ${H.f(En_, 3)} J`, `<i>W</i> = <i>Fs</i> → <i>F</i> = ${H.f(En_, 3)} / 1,00·10⁵ = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-douche', titel: 'Douche op aardgas (BiNaS)', steun: ['b-ein', 'b-rv'], gen(H) {
        const m = H.int(20, 60), T1 = H.int(10, 15), T2 = H.int(36, 42), e = H.int(85, 97); const Q = 4.18e3 * m * (T2 - T1), Ei = Q / (e / 100), V = Ei / S.gas['Gronings aardgas'];
        return { tekst: `Een cv-ketel (rendement ${e}%) verwarmt ${m} L douchewater van ${T1} °C tot ${T2} °C. Voor water geldt <i>Q</i> = <i>cm</i>Δ<i>T</i> met <i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹; 1 L water heeft een massa van 1,0 kg. ${B28} (Gronings aardgas)<br>Bereken hoeveel liter aardgas je gebruikt.`, antw: V, dim: 'V', sig: 2, eenheid: 'L',
          valk: [[Q / S.gas['Gronings aardgas'], 'De ketel heeft een rendement: er is meer aardgas nodig.'], [Q * (e / 100) / S.gas['Gronings aardgas'], 'Deel door het rendement, niet vermenigvuldigen.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, Δ<i>T</i> = ${T2 - T1} K`, `η = ${e}%`, `${rV} = 32·10⁶ J m⁻³ (BiNaS 28B)`], '<i>V</i>', [`<i>Q</i> = <i>cm</i>Δ<i>T</i> = 4,18·10³ × ${m} × ${T2 - T1} = ${H.f(Q, 3)} J (nuttig)`, `${Ein} = <i>Q</i>/η = ${H.f(Ei, 3)} J`, `<i>V</i> = ${Ein}/${rV} = ${H.f(Ei, 3)} / 32·10⁶ = ${H.f(V, 3)} m³ = ${H.f(V * 1000, 3)} L`]) }; } },
    { id: 'g-centrale', titel: 'Centrale: steenkool per uur (BiNaS)', steun: ['b-ein', 'b-rm'], gen(H) {
        const P = H.int(4, 12) * 100, e = H.int(36, 46); const Pi = P * 1e6 / (e / 100), m = Pi * 3600 / S.vast.steenkool;
        return { tekst: `Een kolencentrale levert een elektrisch vermogen van ${P} MW. Het rendement is ${e}%. ${B28}<br>Bereken hoeveel steenkool de centrale per uur verbrandt.`, antw: m, dim: 'm', sig: 2, eenheid: 'kg',
          valk: [[P * 1e6 * 3600 / S.vast.steenkool, 'Er is meer chemische energie nodig dan de elektrische energie: deel door het rendement.'], [Pi / S.vast.steenkool, 'Dat is per seconde. Vermenigvuldig met 3600 s.']],
          uitleg: H.uitw([`<i>P</i><sub>nuttig</sub> = ${P} MW, η = ${e}%`, `${rm} = 29·10⁶ J kg⁻¹ (BiNaS 28B)`, '<i>t</i> = 1 h = 3600 s'], '<i>m</i>', [`<i>P</i><sub>in</sub> = <i>P</i><sub>nuttig</sub>/η = ${H.f(P * 1e6, 3)} / ${H.f(e / 100, 2)} = ${H.f(Pi, 3)} W`, `${Ech} = ${H.f(Pi, 3)} × 3600 = ${H.f(Pi * 3600, 3)} J`, `<i>m</i> = ${Ech}/${rm} = ${H.f(m, 3)} kg (= ${H.f(m / 1000, 3)} ton)`]) }; } },
    { id: 'g-scooter-benzine', titel: 'Scooter: hoe ver op een tank? (BiNaS)', steun: ['b-rv'], gen(H) {
        const L = H.n(4.0, 9.0, 2), e = H.int(18, 28), F = H.int(5, 12) * 10; const E = S.vloeibaar.benzine * L.v / 1000, s = E * e / 100 / F;
        return { tekst: `De tank van een scooter bevat ${L.t} L benzine. Het rendement van de motor is ${e}%. Bij constante snelheid is de motorkracht ${F} N. ${B28}<br>Bereken hoeveel kilometer de scooter op een volle tank kan rijden.`, antw: s, dim: 'L', sig: 2, eenheid: 'km',
          valk: [[E / F, 'Gebruik alleen de nuttige energie: vermenigvuldig met het rendement.'], [s * 1000, '1 L = 10⁻³ m³.']],
          uitleg: H.uitw([`<i>V</i> = ${L.t} L = ${H.f(L.v / 1000, 3)} m³`, `${rV} = 33·10⁹ J m⁻³ (BiNaS 28B)`, `η = ${e}%, <i>F</i> = ${F} N`], '<i>s</i>', [`${Ech} = 33·10⁹ × ${H.f(L.v / 1000, 3)} = ${H.f(E, 3)} J`, `${En} = ${H.f(e / 100, 2)} × ${H.f(E, 3)} = ${H.f(E * e / 100, 3)} J`, `<i>W</i> = <i>Fs</i> → <i>s</i> = ${H.f(E * e / 100, 3)} / ${F} = ${H.f(s, 3)} m = ${H.f(s / 1000, 3)} km`]) }; } }
  ])}
  ]
});
})();
