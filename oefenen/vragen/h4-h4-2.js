/* Individueel oefenen – HAVO 4 · H4 Trillingen en golven · §4.2 Massa-veersysteem
   Bron: Polaris natuurkunde havo 4, blz. 116–121 (opgaven 13–25). Gebruikt window.H4H4 en window.V4H4 (laad h4-h4-1.js eerder).
   HAVO-niveau: F_v = Cu (wet van Hooke) en T = 2π√(m/C); geen F_res = −Cu, geen vectoren, geen maximale versnelling.
   Eigenfrequentie en resonantie staan bij havo in §4.3. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H4, W = K.W, PI2 = W.TWEEPI, G = W.G;
const Tms = (m, C) => PI2 * Math.sqrt(m / C);

window.OEFENSETS['h4h4-2'] = {
  titel: '§4.2 Massa-veersysteem',
  boek: 'Polaris havo 4, §4.2 (blz. 116–117)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Massa-veersysteem, veerconstante, T = 2π√(m/C), wet van Hooke en harmonische trilling.',
    items: [
    { id: 'h01', v: 'Wat is een massa-veersysteem?', o: ['Een massa die aan een veer hangt en op en neer kan trillen', 'Een veer zonder massa die je uitrekt en daarna weer loslaat', 'Een massa die vrij valt', 'Een massa die aan een touw heen en weer slingert'], a: 0, uitleg: 'Trek je een massa aan een veer een stukje omlaag en laat je los, dan gaat hij trillen: een massa-veersysteem.' },
    { id: 'h02', v: 'Waar hangt de trillingstijd van een massa-veersysteem van af?', o: ['Van de massa en de veerconstante', 'Van de massa en de amplitude', 'Alleen van de massa', 'Van de zwaartekracht en de amplitude'], a: 0, fb: [null, 'De trillingstijd hangt niet af van de amplitude.', 'Ook de sterkte van de veer telt mee.', 'In <i>T</i> = 2π√(<i>m</i>/<i>C</i>) staat geen <i>g</i>.'], uitleg: '<i>T</i> = 2π√(<i>m</i>/<i>C</i>): alleen massa en veerconstante.' }
    ].concat(K.neem('v4h4-2', 'theorie', ['t07', 't11', 't13', 't14'])).concat([
    { id: 'h03', v: 'Wat geeft de veerconstante <i>C</i> aan?', o: ['De sterkte (stugheid) van de veer', 'De lengte van de veer', 'De massa van de veer', 'De trillingstijd van de veer'], a: 0, uitleg: 'Hoe groter <i>C</i>, hoe stugger de veer: er is meer kracht nodig voor dezelfde uitrekking.' },
    { id: 'h04', v: 'Je trekt een massa aan een veer verder uit voordat je hem loslaat. Wat gebeurt er met de trillingstijd?', o: ['Die blijft gelijk', 'Die wordt groter', 'Die wordt kleiner', 'Die wordt nul'], a: 0, uitleg: 'De trillingstijd hangt niet af van de amplitude.' },
    { id: 'h05', v: 'Welke formule geeft de veerkracht (wet van Hooke)?', o: ['<i>F</i><sub>v</sub> = <i>Cu</i>', '<i>F</i><sub>v</sub> = <i>C</i>/<i>u</i>', '<i>F</i><sub>v</sub> = <i>mu</i>', '<i>F</i><sub>v</sub> = <i>mg</i>/<i>C</i>'], a: 0, uitleg: '<i>F</i><sub>v</sub> = <i>Cu</i>, met <i>u</i> de uitrekking of indrukking van de veer in m.' },
    { id: 'h06', v: 'Een karretje aan een horizontale veer trilt. Waar is de snelheid van het karretje het grootst?', o: ['In de evenwichtsstand', 'In de linker uiterste stand', 'In de rechter uiterste stand', 'Overal even groot'], a: 0, fb: [null, 'In een uiterste stand keert het karretje om: de snelheid is daar nul.', 'In een uiterste stand keert het karretje om: de snelheid is daar nul.', 'De snelheid verandert steeds.'], uitleg: 'In de evenwichtsstand is de snelheid maximaal; in de uiterste standen is hij nul.' },
    { id: 'h07', v: 'Een karretje aan een horizontale veer gaat door de evenwichtsstand. Hoe groot is de veerkracht dan?', o: ['Nul', 'Maximaal', 'Gelijk aan de zwaartekracht', 'Gelijk aan <i>C</i>'], a: 0, uitleg: 'In de evenwichtsstand is de veer niet uitgerekt en niet ingedrukt: <i>F</i><sub>v</sub> = 0.' },
    { id: 'h08', v: 'Wanneer noem je een trilling harmonisch?', o: ['Als er steeds een kracht naar de evenwichtsstand werkt die recht evenredig is met de uitwijking', 'Als er steeds een kracht van de evenwichtsstand af werkt die recht evenredig is met de uitwijking', 'Als de trilling een mooie toon geeft', 'Als de massa steeds met dezelfde snelheid tussen de twee uiterste standen heen en weer gaat'], a: 0, uitleg: 'Kracht naar de evenwichtsstand, evenredig met de uitwijking → harmonische trilling. Het (<i>u</i>,<i>t</i>)-diagram is dan sinusvormig.' },
    { id: 'h09', v: 'Welke vorm heeft het (<i>u</i>,<i>t</i>)-diagram van een harmonische trilling?', o: ['Een sinusvorm', 'Een rechte lijn', 'Een zaagtand', 'Scherpe pieken zoals een ECG'], a: 0, uitleg: 'Een harmonische trilling geeft een regelmatige sinusvormige grafiek.' },
    { id: 'h10', v: 'Waarom is de trilling van een massa-veersysteem harmonisch (zonder wrijving)?', o: ['Omdat de veerkracht recht evenredig is met de uitrekking (wet van Hooke)', 'Omdat de zwaartekracht op de massa tijdens de hele trilling constant is', 'Omdat de massa tijdens de hele trilling met dezelfde snelheid beweegt', 'Omdat een veer altijd even lang blijft'], a: 0, uitleg: 'Volgens de wet van Hooke is de kracht naar de evenwichtsstand evenredig met de uitwijking.' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Rekenen met T = 2π√(m/C) en f = 1/T, veerconstante uit de veerkracht of de uitrekking.',
    templates: K.neem('v4h4-2', 'basis', ['b-T', 'b-m', 'b-C', 'b-Cuitrek']).concat([
    { id: 'b-Fv', titel: 'Veerconstante uit de veerkracht', gen(H) {
        const u = H.n(2.0, 9.0, 2), F = H.n(0.50, 8.0, 2); const C = F.v / (u.v / 100);
        return { tekst: `Je duwt een karretje dat aan een veer vastzit ${u.t} cm opzij. De veerkracht is dan ${F.t} N.<br>Bereken de veerconstante van de veer.`, antw: C, dim: 'C', sig: Math.min(u.s, F.s), eenheid: 'N m⁻¹',
          valk: [[F.v / u.v, 'Reken de uitwijking om naar m.'], [F.v * u.v / 100, 'Omgekeerd: <i>C</i> = <i>F</i><sub>v</sub>/<i>u</i>.']],
          uitleg: H.uitw([`<i>u</i> = ${u.t} cm = ${H.f(u.v / 100, u.s)} m`, `<i>F</i><sub>v</sub> = ${F.t} N`], '<i>C</i>', [`<i>F</i><sub>v</sub> = <i>Cu</i> → <i>C</i> = <i>F</i><sub>v</sub>/<i>u</i> = ${F.t} / ${H.f(u.v / 100, u.s)} = ${H.f(C, 3)} N m⁻¹`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Invloed van massa, veerconstante en amplitude, uitwijking en uitrekking, meten van de trillingstijd.',
    items: K.neem('v4h4-2', 'uitleg', ['u01', 'u02', ['u03', { uitleg: 'Onder de evenwichtsstand is de veer extra uitgerekt: <i>F</i><sub>v</sub> > <i>F</i><sub>z</sub>. De kracht wijst dan naar de evenwichtsstand (omhoog).' }], 'u04', 'u08', 'u09']).concat([
    { id: 'h-karretje', type: 'twee', v: 'Een karretje trilt aan een horizontale veer zonder wrijving en gaat door de evenwichtsstand.<br><b>Hoe groot is de versnelling van het karretje op dat moment?</b>', o1: ['Nul', 'Maximaal', 'Gelijk aan <i>g</i>'], a1: 0,
      o2: ['De veer is daar niet uitgerekt: er werkt geen horizontale kracht', 'De snelheid is daar maximaal, en bij een grote snelheid hoort een grote versnelling', 'Het karretje valt daar even, dus de versnelling is 9,81 m s⁻²'], a2: 0,
      fb2: [null, 'Grote snelheid betekent niet grote versnelling: de snelheid verandert daar even niet.', 'Het karretje beweegt horizontaal.'], uitleg: 'In de evenwichtsstand is <i>F</i><sub>v</sub> = 0, dus <i>F</i><sub>res</sub> = 0 en <i>a</i> = 0. De snelheid is daar juist maximaal.' },
    { id: 'h-uitrek', type: 'twee', v: 'Een massa hangt aan een veer en trilt op en neer. In de formule <i>F</i><sub>v</sub> = <i>Cu</i> is <i>u</i> de uitrekking van de veer.<br><b>Is de uitrekking van de veer in de evenwichtsstand nul?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['In de evenwichtsstand draagt de veer de massa: de veer is al uitgerekt', 'In de evenwichtsstand werkt er geen kracht op de massa, dus <i>u</i> = 0', 'De veer is daar juist ingedrukt, doordat de massa omhoog duwt'], a2: 0,
      fb2: [null, 'Bij een hangende massa werkt de veerkracht omhoog, even groot als de zwaartekracht.', 'De veer wordt door de massa uitgerekt.'], uitleg: 'Bij een hangende massa is de uitrekking in de evenwichtsstand <i>mg</i>/<i>C</i>. De uitwijking <i>u</i> van de trilling meet je vanaf die evenwichtsstand.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Veerconstante uit een tabel of een (u,t)-diagram, extra massa, bungeetrampoline, lengte van een veer in rust en de massa van een stoel.',
    templates: K.neem('v4h4-2', 'gevorderd', [['g-T2m', { steun: ['b-C'] }], 'g-diagramC', ['g-extra', { steun: ['b-C'] }], 'g-bungee']).concat([
    { id: 'g-rust', titel: 'Lengte van een veer in rust', steun: ['b-C', 'b-Cuitrek'], gen(H) {
        const m = H.kies([50, 80, 100, 120, 150, 200]), T = H.n(0.35, 0.70, 3), l = H.n(15, 30, 3); const C = m / 1000 * (PI2 / T.v) ** 2, u = m / 1000 * G / C, l0 = l.v / 100 - u;
        if (l0 < 0.05) return this.gen(H);
        return { tekst: `Aan een veer hangt een massa van ${m} g. De veer is dan ${l.t} cm lang. Je laat de massa trillen en meet een trillingstijd van ${T.t} s.<br>Bereken de lengte van de veer zonder massa. Bereken eerst de veerconstante. Gebruik <i>g</i> = 9,81 m s⁻².`, antw: l0, dim: 'L', sig: 3, eenheid: 'cm', marge: 0.02,
          valk: [[l.v / 100 + u, 'Zonder massa is de veer korter, niet langer.'], [u, 'Dat is de uitrekking. Gevraagd is de lengte zonder massa.']],
          uitleg: H.uitw([`<i>m</i> = ${m} g = ${H.f(m / 1000, 3)} kg`, `<i>l</i> = ${l.t} cm, <i>T</i> = ${T.t} s`], '<i>l</i><sub>0</sub>', [`<i>T</i> = 2π√(<i>m</i>/<i>C</i>) → <i>C</i> = <i>m</i>(2π/<i>T</i>)² = ${H.f(m / 1000, 3)} × (2π / ${T.t})² = ${H.f(C, 3)} N m⁻¹`, `In evenwicht: <i>Cu</i> = <i>mg</i> → <i>u</i> = ${H.f(m / 1000, 3)} × 9,81 / ${H.f(C, 3)} = ${H.f(u, 3)} m`, `<i>l</i><sub>0</sub> = ${H.f(l.v / 100, 3)} − ${H.f(u, 3)} = ${H.f(l0, 3)} m = ${H.f(l0 * 100, 3)} cm`]) }; } },
    { id: 'g-stoel', titel: 'Massa van een geveerde stoel', steun: ['b-m'], gen(H) {
        const mc = H.int(65, 95), C = H.n(1.0, 3.0, 2), T = H.n(1.6, 2.4, 2); const m = C.v * 1000 * (T.v / PI2) ** 2, ms = m - mc;
        if (ms < 20) return this.gen(H);
        return { tekst: `Een vrachtwagenchauffeur van ${mc} kg zit op een geveerde stoel. De veer van de stoel heeft een veerconstante van ${C.t} kN m⁻¹. Stoel en chauffeur trillen samen met een trillingstijd van ${T.t} s.<br>Bereken de massa van de stoel.`, antw: ms, dim: 'm', sig: 2, eenheid: 'kg', marge: 0.03,
          valk: [[m, 'Dat is de massa van stoel en chauffeur samen. Trek de massa van de chauffeur eraf.'], [C.v * (T.v / PI2) ** 2 - mc, 'Reken kN m⁻¹ om naar N m⁻¹.']],
          uitleg: H.uitw([`<i>C</i> = ${C.t} kN m⁻¹ = ${H.f(C.v * 1000, 2)} N m⁻¹`, `<i>T</i> = ${T.t} s`, `<i>m</i><sub>chauffeur</sub> = ${mc} kg`], '<i>m</i><sub>stoel</sub>', [`<i>T</i> = 2π√(<i>m</i>/<i>C</i>) → <i>m</i> = (<i>T</i>/2π)² × <i>C</i> = (${T.t} / 2π)² × ${H.f(C.v * 1000, 2)} = ${H.f(m, 3)} kg`, `Stoel + chauffeur = ${H.f(m, 3)} kg → <i>m</i><sub>stoel</sub> = ${H.f(m, 3)} − ${mc} = ${H.f(ms, 3)} kg`]) }; } }
  ])}
  ]
};
W.schoon(window.OEFENSETS['h4h4-2']);
})();
