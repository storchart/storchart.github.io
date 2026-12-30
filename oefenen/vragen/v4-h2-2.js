/* Individueel oefenen – VWO 4 · H2 Elektriciteit · §2.2 Weerstand
   Bron: Polaris natuurkunde vwo 4, blz. 48–53. Opbouw: zie oefenen/HANDLEIDING.md.
   Gebaseerd op de HAVO 4 H2/H9-bestanden, aangepast aan het vwo-boek: BiNaS-waarden (e, ρ) zoekt de leerling zelf op.
   Gebruikt window.H4H2 uit h4-h2-1.js (schakelschema's): laad die vóór dit bestand. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const S = window.H4H2;
/* soortelijke weerstand (Ω m) zoals in BiNaS (7e editie): metalen in tabel 8, legeringen in tabel 9.
   De vraag noemt alleen de tabel; de waarde staat in de uitwerking. */
const STOF = [['koper', 17e-9, '17·10⁻⁹', 8], ['aluminium', 27e-9, '27·10⁻⁹', 8], ['constantaan', 0.45e-6, '0,45·10⁻⁶', 9], ['nichroom', 1.1e-6, '1,1·10⁻⁶', 9], ['wolfraam', 55e-9, '55·10⁻⁹', 8]];
const rhoTekst = s => `ρ<sub>${s[0]}</sub> = ${s[2]} Ω m (BiNaS tabel ${s[3]})`;
const rhoOp = s => `zoek ρ<sub>${s[0]}</sub> op in BiNaS tabel ${s[3]}`;
/* (R,T)-diagram van een NTC: R = R0·e^(−bT) */
const ntcR = (R0, b, T) => R0 * Math.exp(-b * T);

window.OEFENSETS['v4h2-2'] = {
  titel: '§2.2 Weerstand',
  boek: 'Polaris vwo 4, §2.2 (blz. 48–49)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Soorten weerstanden (regelbaar, NTC, PTC, LDR, diode, led) en hun symbolen; soortelijke weerstand, R = ρl/A.',
    items: [
    { id: 't01', v: 'Wat doet de weerstand van een NTC als de temperatuur stijgt?', o: ['Die neemt af', 'Die neemt toe', 'Die blijft gelijk', 'Die wordt nul'], a: 0, fb: [null, 'Dat doet een PTC.', 'Een NTC is juist temperatuurgevoelig.', 'Hij wordt kleiner, maar niet nul.'], uitleg: 'NTC = negatieve temperatuurcoëfficiënt: hogere temperatuur → kleinere weerstand.' },
    { id: 't02', v: 'Wat doet de weerstand van een PTC als de temperatuur stijgt?', o: ['Die neemt toe', 'Die neemt af', 'Die blijft gelijk', 'Die hangt af van het licht'], a: 0, uitleg: 'PTC = positieve temperatuurcoëfficiënt: hogere temperatuur → grotere weerstand.' },
    { id: 't03', v: 'Wat doet de weerstand van een LDR als er meer licht op valt?', o: ['Die neemt af', 'Die neemt toe', 'Die blijft gelijk', 'Een LDR geeft dan licht'], a: 0, fb: [null, 'Andersom: in het donker is de weerstand groot.', 'Een LDR is lichtgevoelig.', 'Dat doet een led.'], uitleg: 'LDR = light dependent resistor: meer licht → kleinere weerstand.' },
    { id: 't04', v: 'Wat doet een diode?', o: ['Hij laat de stroom maar in één richting door', 'Hij geeft licht als er stroom door gaat', 'Zijn weerstand hangt af van de temperatuur', 'Hij laat de stroom in beide richtingen even goed door'], a: 0, fb: [null, 'Dat doet een led (een speciale diode).', 'Dat is een NTC of PTC.', 'Juist niet.'], uitleg: 'Een diode geleidt alleen in de doorlaatrichting (de richting waarin de driehoek wijst).' },
    { id: 't05', v: 'Hoe heet de richting waarin een diode <b>geen</b> stroom doorlaat?', o: ['De sperrichting', 'De doorlaatrichting', 'De stroomrichting', 'De drempelrichting'], a: 0, uitleg: 'Doorlaatrichting: wel stroom; sperrichting: geen stroom.' },
    { id: 't06', v: 'Wat is de drempelspanning van een diode?', o: ['De minimale spanning die nodig is voordat de diode stroom doorlaat', 'De maximale spanning die een diode aankan voordat hij doorbrandt', 'De spanning waarbij de diode doorbrandt', 'De spanning die over de diode staat als hij in de sperrichting zit'], a: 0, uitleg: 'Pas boven de drempelspanning laat een diode stroom door. Voor een gewone diode is die ongeveer 0,7 V.' },
    { id: 't07', v: 'Hoe groot is de drempelspanning van een gewone diode ongeveer?', o: ['0,7 V', '7 V', '1,5–2,2 V', '230 V'], a: 0, fb: [null, 'Veel kleiner.', 'Dat is de drempelspanning van een led.', 'Veel kleiner.'], uitleg: 'Gewone diode: ongeveer 0,7 V. Led: tussen 1,5 en 2,2 V, afhankelijk van de kleur.' },
    { id: 't08', v: 'Waar hangt de drempelspanning van een led van af?', o: ['Van de kleur licht van de led', 'Van de lengte van de pootjes', 'Van de temperatuur van de kamer', 'Van de stroomrichting'], a: 0, uitleg: 'De drempelspanning van een led ligt tussen 1,5 en 2,2 V, afhankelijk van de kleur.' },
    { id: 't09', v: 'Waar wordt een regelbare weerstand bijvoorbeeld voor gebruikt?', o: ['Een volumeknop op een mengpaneel', 'Een thermometer', 'Een automatische buitenlamp', 'Een gelijkrichter'], a: 0, fb: [null, 'Daar gebruik je een NTC of PTC.', 'Daar gebruik je een LDR.', 'Daar gebruik je diodes.'], uitleg: 'Een regelbare weerstand stel je zelf in met een knop of schuif.' },
    { id: 't10', v: 'Welk symbool hoort bij een NTC?', o: [S.sym('ntc'), S.sym('reg'), S.sym('ldr'), S.sym('R')], a: 0, fb: [null, 'Dat is een regelbare weerstand (pijl erdoor).', 'Dat is een LDR (pijlen = licht).', 'Dat is een gewone weerstand.'], uitleg: 'NTC: rechthoek met een schuine lijn met een knik en −t°.' },
    { id: 't11', v: 'Welk symbool hoort bij een LDR?', o: [S.sym('ldr'), S.sym('ntc'), S.sym('led'), S.sym('reg')], a: 0, fb: [null, 'Dat is een NTC.', 'Dat is een led: die <i>geeft</i> licht (pijlen naar buiten).', 'Dat is een regelbare weerstand.'], uitleg: 'LDR: weerstand met twee pijlen die <b>naar</b> de weerstand wijzen (licht valt erop).' },
    { id: 't12', v: 'Welk symbool hoort bij een led?', o: [S.sym('led'), S.sym('diode'), S.sym('ldr'), S.sym('L')], a: 0, fb: [null, 'Dat is een gewone diode (zonder pijlen).', 'Dat is een LDR.', 'Dat is een gloeilampje.'], uitleg: 'Led: diodesymbool met twee pijlen naar buiten (de led geeft licht).' },
    { id: 't13', v: 'Welk symbool hoort bij een diode?', o: [S.sym('diode'), S.sym('led'), S.sym('R'), S.sym('reg')], a: 0, uitleg: 'Diode: driehoek met een streep; de driehoek wijst in de doorlaatrichting.' },
    { id: 't14', v: 'Wat is de soortelijke weerstand?', o: ['Een stofeigenschap die aangeeft hoe goed een stof stroom geleidt', 'De weerstand die een draad van precies 1 m lang bij 1 V heeft', 'De weerstand die een component heeft als er geen spanning op staat', 'De weerstand per volt'], a: 0, fb: [null, 'Die hangt ook van de dikte af.', 'Nee.', 'Nee.'], uitleg: 'De soortelijke weerstand ρ is een stofeigenschap: hoe lager ρ, hoe beter de stof geleidt.' },
    { id: 't15', v: 'Welke formule geeft de weerstand van een draad?', o: ['<i>R</i> = ρ<i>l</i>/<i>A</i>', '<i>R</i> = ρ<i>A</i>/<i>l</i>', '<i>R</i> = <i>l</i>/(ρ<i>A</i>)', '<i>R</i> = ρ<i>lA</i>'], a: 0, fb: [null, 'Een langere draad heeft juist een grotere weerstand.', 'Een stof met grote ρ geeft juist een grote weerstand.', 'Een dikkere draad heeft juist een kleinere weerstand.'], uitleg: '<i>R</i> = ρ·<i>l</i>/<i>A</i>: recht evenredig met de lengte, omgekeerd evenredig met de doorsnede.' },
    { id: 't16', v: 'In welke eenheid druk je de soortelijke weerstand uit?', o: ['Ω m', 'Ω', 'Ω m⁻¹', 'Ω m²'], a: 0, uitleg: 'ρ = <i>RA</i>/<i>l</i>: Ω × m² / m = Ω m.' },
    { id: 't17', v: 'Welke eenheid moet de doorsnede <i>A</i> hebben in <i>R</i> = ρ<i>l</i>/<i>A</i>?', o: ['m²', 'mm²', 'm', 'mm'], a: 0, fb: [null, 'mm² moet je eerst omrekenen: 1 mm² = 10⁻⁶ m².', 'Het is een oppervlakte.', 'Het is een oppervlakte, in SI-eenheden.'], uitleg: '<i>A</i> in m². Let op: 1 mm² = 10⁻⁶ m².' },
    { id: 't18', v: 'Hoe bereken je de doorsnede <i>A</i> van een ronde draad met diameter <i>d</i>?', o: ['<i>A</i> = π<i>r</i>² met <i>r</i> = ½<i>d</i>', '<i>A</i> = π<i>d</i>²', '<i>A</i> = 2π<i>r</i>', '<i>A</i> = <i>d</i>²'], a: 0, fb: [null, 'Je moet de straal gebruiken, niet de diameter.', 'Dat is de omtrek.', 'Een draad is rond, niet vierkant.'], uitleg: '<i>A</i> = π<i>r</i>², met de straal <i>r</i> = ½<i>d</i>.' },
    { id: 't19', v: 'Waarom zijn stroomdraden van metaal (bijvoorbeeld koper)?', o: ['Metalen hebben een lage soortelijke weerstand en geleiden goed', 'Metalen hebben een hoge soortelijke weerstand en geleiden goed', 'Metalen worden niet warm', 'Koper is een ohmse weerstand met een weerstand van precies 0 Ω'], a: 0, uitleg: 'Metalen geleiden goed (lage ρ): er gaat weinig energie verloren in de draden.' },
    { id: 't20', v: 'Waarom worden koolweerstanden veel in schakelingen gebruikt?', o: ['Het zijn ohmse weerstanden', 'Hun weerstand hangt af van de temperatuur', 'Ze geven licht', 'Ze laten maar in één richting stroom door'], a: 0, uitleg: 'Koolweerstanden hebben een vaste (constante) weerstand: ohms.' },
    { id: 't21', v: 'Hoe ziet het (<i>I</i>,<i>U</i>)-diagram van een NTC eruit (de NTC warmt op bij grotere stroom)?', o: ['Een lijn die steeds steiler wordt', 'Een lijn die steeds vlakker wordt', 'Een rechte lijn door de oorsprong', 'Een horizontale lijn'], a: 0, fb: [null, 'Dat hoort bij een PTC (of een lampje).', 'Dat hoort bij een ohmse weerstand.', 'Nee.'], uitleg: 'NTC wordt warmer → weerstand neemt af → de stroom neemt steeds sterker toe (figuur 2.5).' }
  ]},
  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'R = ρl/A invullen of omschrijven; doorsnede uit de diameter; mm² → m². ρ zoek je op in BiNaS.',
    templates: [
    { id: 'b-R', titel: '<i>R</i> van een draad (doorsnede in mm²)', gen(H) {
        const s = H.kies(STOF.slice(0, 2)), l = H.n(2.0, 50, 2), A = H.kies([0.75, 1.5, 2.5, 4.0, 6.0]); const R = s[1] * l.v / (A * 1e-6);
        return { tekst: `Een ${s[0]}draad heeft een lengte van ${l.t} m en een doorsnede van ${H.f(A, 2)} mm².<br>Bereken de weerstand van de draad. (${rhoOp(s)})`, antw: R, dim: 'R', sig: 2, eenheid: R < 0.1 ? H.kies(['Ω', 'mΩ']) : 'Ω',
          uitleg: H.uitw([`<i>l</i> = ${l.t} m`, `<i>A</i> = ${H.f(A, 2)} mm² = ${H.f(A * 1e-6, 2)} m²`, rhoTekst(s)], '<i>R</i>', [`<i>R</i> = ρ<i>l</i>/<i>A</i> = ${H.f(s[1], 2)} × ${l.t} / ${H.f(A * 1e-6, 2)} = ${H.f(R, 3)} Ω`, '<span class="let">Let op: 1 mm² = 10⁻⁶ m².</span>']) }; } },
    { id: 'b-A', titel: 'Doorsnede uit de diameter', gen(H) {
        const d = H.n(0.20, 2.5, 2); const A = Math.PI * (d.v / 2) ** 2;
        return { tekst: `Een ronde draad heeft een diameter van ${d.t} mm.<br>Bereken de doorsnede <i>A</i> van de draad.`, antw: A * 1e-6, dim: 'A2', sig: d.s, eenheid: H.kies(['mm²', 'm²']),
          uitleg: H.uitw([`<i>d</i> = ${d.t} mm → <i>r</i> = ${H.f(d.v / 2, 3)} mm = ${H.f(d.v / 2 * 1e-3, 3)} m`], '<i>A</i>', [`<i>A</i> = π<i>r</i>² = π × (${H.f(d.v / 2 * 1e-3, 3)})² = ${H.f(A * 1e-6, 3)} m²`, `= ${H.f(A, 3)} mm²`, '<span class="let">Gebruik de straal, niet de diameter.</span>']) }; } },
    { id: 'b-l', titel: 'Lengte van een draad uit <i>R</i>', gen(H) {
        const s = H.kies(STOF), R = H.n(0.50, 40, 2), A = H.kies([0.10, 0.20, 0.25, 0.50, 1.0, 1.5]); const l = R.v * A * 1e-6 / s[1];
        if (l < 0.05 || l > 5000) return this.gen(H);
        return { tekst: `Een ${s[0]}draad met een doorsnede van ${H.f(A, 2)} mm² heeft een weerstand van ${R.t} Ω.<br>Bereken de lengte van de draad. (${rhoOp(s)})`, antw: l, dim: 'L', sig: 2, eenheid: l < 1 ? H.kies(['m', 'cm']) : l > 2000 ? H.kies(['m', 'km']) : 'm',
          uitleg: H.uitw([`<i>R</i> = ${R.t} Ω`, `<i>A</i> = ${H.f(A, 2)} mm² = ${H.f(A * 1e-6, 2)} m²`, rhoTekst(s)], '<i>l</i>', ['<i>R</i> = ρ<i>l</i>/<i>A</i> → <i>l</i> = <i>RA</i>/ρ', `<i>l</i> = ${R.t} × ${H.f(A * 1e-6, 2)} / ${H.f(s[1], 2)} = ${H.f(l, 3)} m`]) }; } },
    { id: 'b-Ad', titel: 'Doorsnede uit <i>R</i>, <i>l</i> en ρ', gen(H) {
        const s = H.kies(STOF.slice(0, 2)), l = H.int(10, 80), R = H.n(0.20, 2.0, 2); const A = s[1] * l / R.v;
        return { tekst: `Een ${s[0]}draad van ${l} m heeft een weerstand van ${R.t} Ω.<br>Bereken de doorsnede van de draad. (${rhoOp(s)})`, antw: A, dim: 'A2', sig: 2, eenheid: 'mm²',
          uitleg: H.uitw([`<i>l</i> = ${l} m`, `<i>R</i> = ${R.t} Ω`, rhoTekst(s)], '<i>A</i>', ['<i>R</i> = ρ<i>l</i>/<i>A</i> → <i>A</i> = ρ<i>l</i>/<i>R</i>', `<i>A</i> = ${H.f(s[1], 2)} × ${l} / ${R.t} = ${H.f(A, 3)} m² = ${H.f(A * 1e6, 3)} mm²`]) }; } },
    { id: 'b-rho', titel: 'Soortelijke weerstand bepalen', gen(H) {
        const s = H.kies(STOF), A = H.kies([0.10, 0.20, 0.50, 1.0]), l = H.n(1.0, 20, 2); const R = s[1] * l.v / (A * 1e-6), Rr = H.n(R * 0.99, R * 1.01, 2); const rho = Rr.v * A * 1e-6 / l.v;
        return { tekst: `Een draad met een lengte van ${l.t} m en een doorsnede van ${H.f(A, 2)} mm² heeft een weerstand van ${Rr.t} Ω.<br>Bereken de soortelijke weerstand van de stof.`, antw: rho, dim: 'rhoE', sig: 2, eenheid: 'Ω m',
          uitleg: H.uitw([`<i>l</i> = ${l.t} m`, `<i>A</i> = ${H.f(A, 2)} mm² = ${H.f(A * 1e-6, 2)} m²`, `<i>R</i> = ${Rr.t} Ω`], 'ρ', ['<i>R</i> = ρ<i>l</i>/<i>A</i> → ρ = <i>RA</i>/<i>l</i>', `ρ = ${Rr.t} × ${H.f(A * 1e-6, 2)} / ${l.t} = ${H.f(rho, 3)} Ω m`, `(Dat past bij ${s[0]}.)`]) }; } },
    { id: 'b-lang', titel: 'Langere of kortere draad', gen(H) {
        const R = H.n(2.0, 30, 2), k = H.kies([2, 3, 4, 5, 0.5]); const R2 = R.v * k;
        const wat = k === 0.5 ? 'half zo lang' : k + ' keer zo lang';
        return { tekst: `Een draad heeft een weerstand van ${R.t} Ω. Je neemt een draad van dezelfde stof en dezelfde dikte die ${wat} is.<br>Bereken de weerstand van die draad.`, antw: R2, dim: 'R', sig: R.s, eenheid: 'Ω',
          uitleg: H.uitw([`<i>R</i> = ${R.t} Ω`, `lengte × ${String(k).replace('.', ',')}`], '<i>R</i><sub>nieuw</sub>', ['<i>R</i> = ρ<i>l</i>/<i>A</i>: <i>R</i> is recht evenredig met <i>l</i>', `<i>R</i><sub>nieuw</sub> = ${String(k).replace('.', ',')} × ${R.t} = ${H.f(R2, 3)} Ω`]) }; } }
  ]},
  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Sensoren kiezen, NTC/PTC/LDR/diode redeneren, lengte en dikte van een draad.',
    items: [
    { id: 'u01', type: 'twee', v: 'Je maakt een draad van dezelfde stof en lengte <b>twee keer zo dik</b> (diameter × 2).<br><b>Wat gebeurt er met de weerstand?</b>', o1: ['Die wordt 4 keer zo klein', 'Die wordt 2 keer zo klein', 'Die wordt 2 keer zo groot', 'Die wordt 4 keer zo groot'], a1: 0,
      o2: ['De doorsnede <i>A</i> = π<i>r</i>² wordt 4 keer zo groot', 'De doorsnede wordt 2 keer zo groot', 'Een dikkere draad heeft meer weerstand', 'De weerstand hangt alleen van de lengte af'], a2: 0,
      fb1: [null, 'De diameter staat in het kwadraat in <i>A</i>.', 'Dikker geeft juist minder weerstand.', 'Dikker geeft juist minder weerstand.'], fb2: [null, '<i>r</i> × 2 → <i>r</i>² × 4.', 'Juist minder: er is meer ruimte voor de stroom.', 'Ook van de doorsnede.'], uitleg: '<i>d</i> × 2 → <i>A</i> × 4 → <i>R</i> = ρ<i>l</i>/<i>A</i> wordt 4 keer zo klein.' },
    { id: 'u02', type: 'twee', v: 'Je maakt een draad drie keer zo lang (zelfde stof en dikte).<br><b>Wat gebeurt er met de weerstand?</b>', o1: ['Die wordt 3 keer zo groot', 'Die wordt 3 keer zo klein', 'Die wordt 9 keer zo groot', 'Die blijft gelijk'], a1: 0,
      o2: ['<i>R</i> is recht evenredig met <i>l</i>', '<i>R</i> is omgekeerd evenredig met <i>l</i>', '<i>l</i> staat in het kwadraat in de formule', 'ρ verandert niet, dus <i>R</i> ook niet'], a2: 0,
      fb1: [null, 'Langer geeft juist meer weerstand.', 'Er staat geen kwadraat bij <i>l</i>.', 'De lengte staat in de formule.'], fb2: [null, 'Andersom.', 'Nee.', 'ρ blijft gelijk, maar <i>l</i> verandert.'], uitleg: '<i>R</i> = ρ<i>l</i>/<i>A</i>: <i>l</i> × 3 → <i>R</i> × 3.' },
    { id: 'u03', type: 'twee', v: 'Je draait twee gelijke draden van 50 cm in elkaar tot één dikke draad van 50 cm.<br><b>Wat gebeurt er met de weerstand vergeleken met één draad?</b>', o1: ['Die halveert', 'Die verdubbelt', 'Die blijft gelijk', 'Die wordt 4 keer zo klein'], a1: 0,
      o2: ['De doorsnede wordt twee keer zo groot', 'De lengte wordt twee keer zo groot', 'De stof blijft hetzelfde', 'De diameter wordt twee keer zo groot'], a2: 0,
      fb1: [null, 'De draad wordt dikker, niet langer.', 'De dikte verandert wel.', 'De oppervlakte verdubbelt; de diameter niet.'], fb2: [null, 'De lengte blijft 50 cm.', 'De dikte verandert wel.', 'Twee draden naast elkaar: twee keer zoveel oppervlakte, niet twee keer de diameter.'], uitleg: 'Twee draden naast elkaar: <i>A</i> × 2 → <i>R</i> ÷ 2.' },
    { id: 'u04', type: 'twee', v: 'Je bouwt een digitale thermometer.<br><b>Welke component gebruik je als sensor?</b>', o1: ['Een NTC (of PTC)', 'Een LDR', 'Een regelbare weerstand', 'Een diode'], a1: 0,
      o2: ['De weerstand hangt af van de temperatuur', 'De weerstand hangt af van het licht', 'Je kunt de weerstand zelf instellen', 'Hij laat stroom in één richting door'], a2: 0,
      fb1: [null, 'Een LDR reageert op licht.', 'Die stel je met de hand in.', 'Een diode reageert niet op temperatuur.'], fb2: [null, 'Dat is een LDR.', 'Dat is een regelbare weerstand.', 'Dat is een diode.'], uitleg: 'Temperatuursensor: NTC of PTC, want hun weerstand hangt van de temperatuur af.' },
    { id: 'u05', type: 'twee', v: 'Een zonnescherm moet automatisch sluiten als er te veel licht is.<br><b>Welke component gebruik je als sensor?</b>', o1: ['Een LDR', 'Een NTC', 'Een led', 'Een koolweerstand'], a1: 0,
      o2: ['De weerstand verandert met de hoeveelheid licht', 'Hij geeft licht als het donker wordt', 'De weerstand hangt van de temperatuur af', 'Hij heeft een constante weerstand'], a2: 0,
      fb1: [null, 'Die reageert op temperatuur, niet op licht.', 'Een led geeft licht, maar meet het niet.', 'Die verandert niet.'], fb2: [null, 'Dat doet een led niet.', 'Dat is een NTC.', 'Dan meet je niets.'], uitleg: 'LDR: meer licht → kleinere weerstand. Daarmee kun je licht meten.' },
    { id: 'u06', type: 'twee', v: 'Een gelijkrichter maakt van wisselstroom (die steeds van richting verandert) een gelijkstroom.<br><b>Welke component gebruik je daarvoor?</b>', o1: ['Diodes', 'LDR’s', 'NTC’s', 'Regelbare weerstanden'], a1: 0,
      o2: ['Een diode laat de stroom maar in één richting door', 'Een diode heeft een constante weerstand', 'Een diode geeft licht', 'De weerstand van een diode hangt van het licht af'], a2: 0,
      fb1: [null, 'Die reageren op licht.', 'Die reageren op temperatuur.', 'Die regel je met de hand.'], fb2: [null, 'Nee.', 'Dat doet alleen een led.', 'Nee.'], uitleg: 'Een diode blokkeert de stroom in de sperrichting: zo houd je maar één richting over.' },
    { id: 'u07', type: 'twee', v: 'De (<i>I</i>,<i>U</i>)-grafiek van een NTC wordt bij hogere spanning steeds steiler.<br><b>Waardoor komt dat?</b>', o1: ['De NTC wordt warmer, waardoor zijn weerstand afneemt', 'De NTC wordt kouder, waardoor zijn weerstand afneemt', 'De weerstand van de NTC neemt toe'], a1: 0,
      o2: ['Bij een grotere stroom wordt er meer energie omgezet in warmte', 'Bij een hogere spanning gaat er minder stroom door de NTC heen', 'Een NTC is een ohmse weerstand, dus <i>I</i> neemt evenredig toe met <i>U</i>', 'Een NTC reageert op licht'], a2: 0,
      fb1: [null, 'Hij warmt juist op door de stroom.', 'Steiler betekent juist minder weerstand.'], fb2: [null, 'Juist meer stroom.', 'Dan was de grafiek recht.', 'Dat is een LDR.'], uitleg: 'Meer stroom → NTC warmer → kleinere weerstand → nog meer stroom: de grafiek buigt omhoog.' },
    { id: 'u08', type: 'twee', v: 'Er loopt stroom door een NTC, waardoor hij warm wordt.<br><b>Waarom kan de NTC na een tijdje doorbranden?</b>', o1: ['Zijn weerstand neemt af, waardoor de stroom (en de opwarming) steeds groter wordt', 'Zijn weerstand neemt toe, waardoor er steeds meer warmte in de NTC achterblijft', 'De spanning van de bron over de NTC neemt door de warmte steeds verder toe'], a1: 0,
      o2: ['Warmer → kleinere weerstand → meer stroom → nog warmer', 'Warmer → grotere weerstand → minder stroom → nog warmer', 'Een NTC heeft een constante weerstand, dus blijft hij opwarmen', 'De NTC zet licht om in warmte'], a2: 0,
      fb1: [null, 'Bij een NTC is het andersom.', 'Het gaat om de stroom.'], fb2: [null, 'Juist meer.', 'Nee, hij is temperatuurgevoelig.', 'Nee.'], uitleg: 'Een NTC ‘versterkt zichzelf’: de weerstand daalt met de temperatuur, de stroom stijgt, hij wordt nog warmer.' },
    { id: 'u09', type: 'twee', v: 'Een led is aangesloten op 1,0 V. Zijn drempelspanning is 1,8 V.<br><b>Gaat de led branden?</b>', o1: ['Nee', 'Ja, maar zwak', 'Ja, fel'], a1: 0,
      o2: ['De spanning is lager dan de drempelspanning, dus er loopt (bijna) geen stroom', 'Elke spanning geeft een beetje stroom, dus de led brandt ook bij 1,0 V al zwak', 'Een led geeft altijd licht', 'Een lagere spanning dan de drempelspanning maakt de weerstand van de led klein'], a2: 0,
      fb1: [null, 'Onder de drempelspanning loopt er vrijwel geen stroom.', 'Nee.'], fb2: [null, 'Niet bij een led onder de drempelspanning.', 'Nee.', 'Nee.'], uitleg: 'Onder de drempelspanning is de weerstand van de led heel groot: geen stroom, geen licht.' },
    { id: 'u10', type: 'twee', v: 'Een led is in de <b>sperrichting</b> aangesloten op 3,0 V.<br><b>Gaat de led branden?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['In de sperrichting laat een diode (ook een led) geen stroom door', '3,0 V is meer dan de drempelspanning, dus de led laat stroom door', 'Een led brandt in beide richtingen, alleen een gewone diode niet', 'De led brandt, maar met een andere kleur'], a2: 0,
      fb1: [null, 'De richting is fout.'], fb2: [null, 'De drempelspanning geldt alleen in de doorlaatrichting.', 'Nee.', 'Nee.'], uitleg: 'Sperrichting: geen stroom, dus geen licht, ook bij een hoge spanning.' },
    { id: 'u11', type: 'twee', v: 'Het wordt donker. Een LDR zit in een schakeling.<br><b>Wat gebeurt er met de weerstand van de LDR?</b>', o1: ['Die neemt toe', 'Die neemt af', 'Die blijft gelijk'], a1: 0,
      o2: ['Minder licht geeft een grotere weerstand', 'Minder licht geeft een kleinere weerstand', 'Een LDR reageert op temperatuur', 'Een LDR heeft een vaste weerstand'], a2: 0,
      fb1: [null, 'Bij meer licht neemt hij af; nu is het donkerder.', 'De lichtsterkte verandert.'], fb2: [null, 'Andersom.', 'Dat is een NTC/PTC.', 'Nee.'], uitleg: 'Meer licht → kleinere weerstand. Donker → grotere weerstand.' },
    { id: 'u12', type: 'twee', v: 'Een lange verlengkabel wordt warm als er een grote stroom door loopt.<br><b>Welke kabel wordt het minst warm bij dezelfde stroom?</b>', o1: ['Een korte, dikke koperen kabel', 'Een lange, dunne koperen kabel', 'Een korte, dunne nichroomkabel'], a1: 0,
      o2: ['Kort, dik en een stof met kleine ρ geven de kleinste weerstand', 'Een dunne kabel heeft minder weerstand, want er past minder in', 'Nichroom geleidt beter dan koper', 'De lengte maakt niet uit, want de stroom is overal gelijk'], a2: 0,
      fb1: [null, 'Lang en dun: grote weerstand.', 'Nichroom heeft een grote ρ.'], fb2: [null, 'Andersom.', 'Nee, ρ van nichroom is veel groter.', 'Juist wel: <i>R</i> ~ <i>l</i>.'], uitleg: '<i>R</i> = ρ<i>l</i>/<i>A</i>: kleine ρ (koper), korte <i>l</i> en grote <i>A</i> → kleine weerstand → minder energie omgezet in warmte.' },
    { id: 'u13', type: 'twee', v: 'Een gloeidraad wordt door gebruik op één plek dunner.<br><b>Waarom brandt hij juist op die plek door?</b>', o1: ['Daar is de weerstand groter, dus wordt daar meer energie omgezet in warmte', 'Daar is de weerstand kleiner, dus loopt er meer stroom en wordt hij heter', 'Daar is de stroom groter dan in de dikkere delen van dezelfde gloeidraad'], a1: 0,
      o2: ['Een dunnere draad heeft een kleinere doorsnede en dus een grotere <i>R</i>', 'Een dunnere draad heeft minder metaal en dus een kleinere weerstand', 'In een dunne draad gaat de stroom sneller, dus de stroomsterkte is groter', 'De spanning over de dunne plek is kleiner'], a2: 0,
      fb1: [null, 'Dunner is juist meer weerstand.', 'In serie is de stroom overal gelijk.'], fb2: [null, 'Andersom.', 'Het gaat om de weerstand.', 'Juist groter: <i>U</i> = <i>IR</i>.'], uitleg: 'Dunner → <i>A</i> kleiner → <i>R</i> groter. Bij dezelfde stroom staat daar meer spanning over en wordt daar meer warmte ontwikkeld.' }
  ]},
  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Diameter → doorsnede → weerstand, kabels met twee aders, (R,T)- en (I,U)-diagrammen.',
    templates: [
    { id: 'g-vb5', titel: 'Weerstand van een draad met de diameter', steun: ['b-A', 'b-R'], gen(H) {
        const s = H.kies(STOF), d = H.kies([0.20, 0.25, 0.30, 0.50, 0.80, 1.0, 1.5]), l = H.kies([[50, 'cm', 0.5], [80, 'cm', 0.8], [2.0, 'm', 2], [5.0, 'm', 5], [25, 'm', 25]]); const A = Math.PI * (d / 2 * 1e-3) ** 2, R = s[1] * l[2] / A;
        return { tekst: `Een ${s[0]}draad heeft een diameter van ${H.f(d, 2)} mm en een lengte van ${H.f(l[0], 2)} ${l[1]}.<br>Bereken de weerstand van de draad. (${rhoOp(s)})`, antw: R, dim: 'R', sig: 2, eenheid: R < 0.1 ? 'mΩ' : 'Ω',
          uitleg: H.uitw([`<i>d</i> = ${H.f(d, 2)} mm → <i>r</i> = ${H.f(d / 2 * 1e-3, 3)} m`, `<i>l</i> = ${H.f(l[2], 2)} m`, rhoTekst(s)], '<i>R</i>', [`<i>A</i> = π<i>r</i>² = π × (${H.f(d / 2 * 1e-3, 3)})² = ${H.f(A, 3)} m²`, `<i>R</i> = ρ<i>l</i>/<i>A</i> = ${H.f(s[1], 2)} × ${H.f(l[2], 2)} / ${H.f(A, 3)} = ${H.f(R, 3)} Ω`]) }; } },
    { id: 'g-diam', titel: 'Diameter van een draad uit <i>R</i>', steun: ['b-Ad'], gen(H) {
        const s = H.kies(STOF.slice(0, 2)), l = H.kies([20, 25, 40, 50, 80, 100]), d = H.kies([1.0, 1.2, 1.5, 1.8, 2.0, 2.5]); const A = Math.PI * (d / 2 * 1e-3) ** 2, R = s[1] * l / A, Rr = H.n(R, R, 2);
        const Aw = s[1] * l / Rr.v, dw = 2 * Math.sqrt(Aw / Math.PI);
        return { tekst: `Een ${s[0]}draad met een lengte van ${l} m heeft een weerstand van ${Rr.t} Ω.<br>Bereken de diameter van de draad. (${rhoOp(s)})`, antw: dw, dim: 'L', sig: 2, eenheid: 'mm',
          uitleg: H.uitw([`<i>l</i> = ${l} m`, `<i>R</i> = ${Rr.t} Ω`, rhoTekst(s)], '<i>d</i>', [`<i>A</i> = ρ<i>l</i>/<i>R</i> = ${H.f(s[1], 2)} × ${l} / ${Rr.t} = ${H.f(Aw, 3)} m²`, `<i>A</i> = π<i>r</i>² → <i>r</i> = √(<i>A</i>/π) = ${H.f(dw / 2, 3)} m`, `<i>d</i> = 2<i>r</i> = ${H.f(dw, 3)} m = ${H.f(dw * 1000, 3)} mm`]) }; } },
    { id: 'g-kabel', titel: 'Kabel met twee aders', steun: ['b-A', 'b-R'], gen(H) {
        const l = H.kies([10, 20, 25, 40, 50]), d = H.kies([0.80, 1.0, 1.2, 1.5]); const A = Math.PI * (d / 2 * 1e-3) ** 2, R = 17e-9 * 2 * l / A;
        return { tekst: `Op een kabelhaspel zit ${l} m kabel. In de kabel lopen twee koperen aders (heen en terug), elk met een diameter van ${H.f(d, 2)} mm.<br>Bereken de totale weerstand van de aders in de kabel. (Zoek ρ<sub>koper</sub> op in BiNaS tabel 8.)`, antw: R, dim: 'R', sig: 2, eenheid: 'Ω',
          valk: [[R / 2, 'Je rekende met één ader. De stroom gaat heen én terug: de totale draadlengte is 2 × ' + l + ' m.']],
          uitleg: H.uitw([`<i>l</i> = 2 × ${l} = ${2 * l} m (twee aders)`, `<i>d</i> = ${H.f(d, 2)} mm → <i>r</i> = ${H.f(d / 2 * 1e-3, 2)} m`, 'ρ<sub>koper</sub> = 17·10⁻⁹ Ω m'], '<i>R</i>', [`<i>A</i> = π<i>r</i>² = ${H.f(A, 3)} m²`, `<i>R</i> = ρ<i>l</i>/<i>A</i> = 17·10⁻⁹ × ${2 * l} / ${H.f(A, 3)} = ${H.f(R, 3)} Ω`]) }; } },
    { id: 'g-gedraaid', titel: 'Draden in elkaar draaien', steun: ['b-lang'], gen(H) {
        const l1 = H.kies([40, 50, 60, 80]), R1 = H.n(8.0, 24, 3), l2 = H.kies([20, 25, 30]), n = H.kies([2, 3]); const R2 = R1.v * l2 / l1 / n;
        return { tekst: `Een stuk constantaandraad van ${l1} cm heeft een weerstand van ${R1.t} Ω. Van dezelfde draad knip je ${n} stukken van ${l2} cm en die draai je in elkaar tot één dikkere draad van ${l2} cm.<br>Bereken de weerstand van de gedraaide draad.`, antw: R2, dim: 'R', sig: 3, eenheid: 'Ω',
          valk: [[R1.v * l2 / l1, 'Dat is de weerstand van één stuk. Door ' + n + ' stukken in elkaar te draaien wordt de doorsnede ' + n + ' keer zo groot.']],
          uitleg: H.uitw([`<i>R</i> = ${R1.t} Ω bij ${l1} cm`, `${n} stukken van ${l2} cm in elkaar`], '<i>R</i><sub>gedraaid</sub>', [`Eén stuk van ${l2} cm: <i>R</i> = ${R1.t} × ${l2}/${l1} = ${H.f(R1.v * l2 / l1, 3)} Ω (recht evenredig met <i>l</i>)`, `${n} stukken in elkaar: <i>A</i> × ${n} → <i>R</i> ÷ ${n}`, `<i>R</i><sub>gedraaid</sub> = ${H.f(R1.v * l2 / l1, 3)} / ${n} = ${H.f(R2, 3)} Ω`]) }; } },
    { id: 'g-edison', titel: 'Soortelijke weerstand van een gloeidraad', steun: ['b-rho'], gen(H) {
        const l = H.n(4.0, 8.0, 2), A = H.kies([1.5, 2.0, 2.5, 3.0]), R = H.n(0.80, 2.0, 2); const rho = R.v * 1000 * A * 1e-3 * 1e-6 / (l.v / 100);
        return { tekst: `De gloeidraad van een oude gloeilamp heeft een lengte van ${l.t} cm en een doorsnede van ${H.f(A, 2)}·10⁻³ mm². De weerstand van de draad is ${R.t} kΩ.<br>Bereken de soortelijke weerstand van het materiaal van de gloeidraad.`, antw: rho, dim: 'rhoE', sig: 2, eenheid: 'Ω m',
          uitleg: H.uitw([`<i>l</i> = ${l.t} cm = ${H.f(l.v / 100, 2)} m`, `<i>A</i> = ${H.f(A, 2)}·10⁻³ mm² = ${H.f(A * 1e-9, 2)} m²`, `<i>R</i> = ${R.t} kΩ = ${H.f(R.v * 1000, 2)} Ω`], 'ρ', [`ρ = <i>RA</i>/<i>l</i> = ${H.f(R.v * 1000, 2)} × ${H.f(A * 1e-9, 2)} / ${H.f(l.v / 100, 2)} = ${H.f(rho, 3)} Ω m`, '<span class="let">Drie omrekeningen: cm → m, mm² → m² en kΩ → Ω.</span>']) }; } },
    { id: 'g-ntc', titel: 'Temperatuur uit een (<i>R</i>,<i>T</i>)-diagram van een NTC', gen(H) {
        const R0 = H.kies([240, 260, 280]), b = 0.032; const T = H.int(5, 14) * 5, R = ntcR(R0, b, T); const I = H.kies([20, 25, 30]); const U = R * I / 1000, Ur = H.n(U, U, 2), Rw = Ur.v / (I / 1000);
        const Tw = Math.log(R0 / Rw) / b; if (Tw < 20 || Tw > 80) return this.gen(H);
        const pts = []; for (let t = 10; t <= 85; t += 1) pts.push([t, ntcR(R0, b, t)]);
        const fig = H.svgGrafiek({ x: { max: 90, stap: 5, lab: 'T (°C)', elke: 2 }, y: { max: 200, stap: 10, lab: 'R (Ω)', elke: 2 }, lijnen: [pts.filter(p => p[1] <= 200)] });
        return { tekst: `Het diagram geeft de weerstand van een NTC als functie van de temperatuur. Door de NTC loopt een stroom van ${I} mA; de spanning over de NTC is ${Ur.t} V.<br>Bepaal de temperatuur van de NTC.`, fig, antw: Tw, dim: 'tC', sig: 2, eenheid: '°C', marge: 0.06,
          uitleg: H.uitw([`<i>I</i> = ${I} mA = ${H.f(I / 1000, 2)} A`, `<i>U</i> = ${Ur.t} V`, '(<i>R</i>,<i>T</i>)-diagram'], '<i>T</i>', [`<i>R</i> = <i>U</i>/<i>I</i> = ${Ur.t} / ${H.f(I / 1000, 2)} = ${H.f(Rw, 3)} Ω`, `Aflezen bij ${H.f(Rw, 2)} Ω: <i>T</i> ≈ ${H.f(Tw, 2)} °C`, '<span class="let">Aflezen: je antwoord mag 6% afwijken.</span>']) }; } },
    { id: 'g-ptc', titel: 'Weerstand van een PTC uit een (<i>I</i>,<i>U</i>)-diagram', gen(H) {
        const Im = H.kies([36, 40, 44]), U0 = H.kies([1.2, 1.5]); const f = U => Im * Math.tanh(Math.pow(U / U0, 0.7)); const pts = []; for (let i = 0; i <= 60; i++) { const U = 6 * i / 60; pts.push([U, f(U)]); }
        const U = H.kies([1, 2, 3, 4, 5, 6]), I = f(U), R = U / (I / 1000);
        const fig = H.svgGrafiek({ x: { max: 6, stap: 0.25, lab: 'U (V)', elke: 4 }, y: { max: 45, stap: 1, lab: 'I (mA)', elke: 5 }, lijnen: [pts] });
        return { tekst: `Het diagram is het (<i>I</i>,<i>U</i>)-diagram van een PTC-weerstand.<br>Bepaal de weerstand van de PTC bij een spanning van ${U},0 V.`, fig, antw: R, dim: 'R', sig: 2, eenheid: 'Ω', marge: 0.05,
          uitleg: H.uitw(['(<i>I</i>,<i>U</i>)-diagram', `<i>U</i> = ${U},0 V`], '<i>R</i>', [`Aflezen: <i>I</i> ≈ ${H.f(I, 2)} mA = ${H.f(I / 1000, 2)} A`, `<i>R</i> = <i>U</i>/<i>I</i> = ${U},0 / ${H.f(I / 1000, 2)} = ${H.f(R, 3)} Ω`, '<span class="let">Aflezen: je antwoord mag 5% afwijken.</span>']) }; } },
    { id: 'g-alu', titel: 'Lengte van een aluminium draad met de diameter', steun: ['b-A', 'b-l'], gen(H) {
        const R = H.n(0.50, 5.0, 2), d = H.kies([0.50, 0.80, 1.0, 1.5]); const A = Math.PI * (d / 2 * 1e-3) ** 2, l = R.v * A / 27e-9;
        return { tekst: `Een aluminium draad met een diameter van ${H.f(d, 2)} mm heeft een weerstand van ${R.t} Ω.<br>Bereken de lengte van de draad. (Zoek ρ<sub>aluminium</sub> op in BiNaS tabel 8.)`, antw: l, dim: 'L', sig: 2, eenheid: 'm',
          uitleg: H.uitw([`<i>R</i> = ${R.t} Ω`, `<i>d</i> = ${H.f(d, 2)} mm → <i>r</i> = ${H.f(d / 2 * 1e-3, 2)} m`, 'ρ = 27·10⁻⁹ Ω m'], '<i>l</i>', [`<i>A</i> = π<i>r</i>² = ${H.f(A, 3)} m²`, `<i>l</i> = <i>RA</i>/ρ = ${R.t} × ${H.f(A, 3)} / 27·10⁻⁹ = ${H.f(l, 3)} m`]) }; } }
  ]}
  ]
};
})();
