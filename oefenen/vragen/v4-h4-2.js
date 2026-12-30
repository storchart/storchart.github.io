/* Individueel oefenen – VWO 4 · H4 Trillingen en golven · §4.2 Massa-veersysteem
   Bron: Polaris natuurkunde vwo 4, blz. 110–115 (opgaven 10–20). Gebruikt window.V4H4 uit v4-h4-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const W = window.V4H4, V = W.V, PI2 = W.TWEEPI, G = W.G;
const Tms = (m, C) => PI2 * Math.sqrt(m / C);

window.OEFENSETS['v4h4-2'] = {
  titel: '§4.2 Massa-veersysteem',
  boek: 'Polaris vwo 4, §4.2 (blz. 110–111)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Krachten op een trillende massa, F_res = −Cu, eigenfrequentie, resonantie en T = 2π√(m/C).',
    items: [
    { id: 't01', v: 'Welke twee krachten werken op een massa die aan een veer trilt (zonder wrijving)?', o: ['De zwaartekracht en de veerkracht', 'De zwaartekracht en de normaalkracht', 'De veerkracht en de spankracht', 'De wrijvingskracht en de zwaartekracht'], a: 0, uitleg: 'Op de massa werken <i>F</i><sub>z</sub> (omlaag) en <i>F</i><sub>v</sub> (omhoog). <i>F</i><sub>res</sub> = <i>F</i><sub>v</sub> − <i>F</i><sub>z</sub>.' },
    { id: 't02', v: 'De massa bevindt zich <b>boven</b> de evenwichtsstand. Welke kant op wijst de resulterende kracht?', o: ['Omlaag', 'Omhoog', 'Hij is nul', 'Dat hangt af van de snelheid'], a: 0, fb: [null, 'Boven de evenwichtsstand is de veerkracht kleiner dan de zwaartekracht.', 'Alleen in de evenwichtsstand is <i>F</i><sub>res</sub> = 0.', 'De resulterende kracht hangt alleen af van de uitwijking.'], uitleg: 'Boven de evenwichtsstand: <i>F</i><sub>v</sub> < <i>F</i><sub>z</sub>, dus <i>F</i><sub>res</sub> omlaag, naar de evenwichtsstand toe.' },
    { id: 't03', v: 'Hoe groot is de resulterende kracht op de massa in de evenwichtsstand?', o: ['Nul', 'Maximaal', 'Gelijk aan de zwaartekracht', 'Gelijk aan de veerkracht'], a: 0, uitleg: 'In de evenwichtsstand is <i>F</i><sub>v</sub> = <i>F</i><sub>z</sub>, dus <i>F</i><sub>res</sub> = 0.' },
    { id: 't04', v: 'Welke formule geldt voor de resulterende kracht op een harmonisch trillende massa?', o: ['<i>F</i><sub>res</sub> = −<i>Cu</i>', '<i>F</i><sub>res</sub> = <i>Cu</i>²', '<i>F</i><sub>res</sub> = <i>mg</i>', '<i>F</i><sub>res</sub> = <i>C</i>/<i>u</i>'], a: 0, uitleg: '<i>F</i><sub>res</sub> = −<i>Cu</i>: recht evenredig met de uitwijking en tegengesteld gericht.' },
    { id: 't05', v: 'Wat betekent het minteken in <i>F</i><sub>res</sub> = −<i>Cu</i>?', o: ['De resulterende kracht is tegengesteld gericht aan de uitwijking', 'De kracht op het voorwerp is altijd omlaag gericht', 'De veerconstante is negatief', 'De resulterende kracht wordt tijdens de trilling steeds kleiner'], a: 0, uitleg: 'De resulterende kracht wijst steeds naar de evenwichtsstand, dus tegengesteld aan de uitwijking.' },
    { id: 't06', v: 'De uitwijking wordt twee keer zo groot. Wat gebeurt er met de resulterende kracht?', o: ['Die wordt twee keer zo groot', 'Die wordt vier keer zo groot', 'Die blijft gelijk', 'Die wordt half zo groot'], a: 0, uitleg: '<i>F</i><sub>res</sub> is recht evenredig met <i>u</i>.' },
    { id: 't07', v: 'Wat is de eenheid van de veerconstante <i>C</i>?', o: ['N m⁻¹', 'N', 'N m', 'kg m⁻¹'], a: 0, uitleg: '<i>C</i> = <i>F</i>/<i>u</i> in N m⁻¹.' },
    { id: 't08', v: 'Waarom is de trilling van een massa-veersysteem harmonisch?', o: ['Omdat de resulterende kracht recht evenredig is met de uitwijking en er tegengesteld aan is', 'Omdat de resulterende kracht op de massa constant is, net als de zwaartekracht', 'Omdat de massa tijdens de trilling steeds even hard gaat, zodat de grafiek een sinus is', 'Omdat een veer altijd even lang blijft'], a: 0, uitleg: 'Een kracht <i>F</i><sub>res</sub> = −<i>Cu</i> geeft een sinusvormig (<i>u</i>,<i>t</i>)-diagram.' },
    { id: 't09', v: 'Wat is de eigenfrequentie van een voorwerp?', o: ['De frequentie waarmee het vanzelf trilt als je het aanstoot', 'De hoogste frequentie waarmee het nog zonder schade kan trillen', 'De frequentie van de kracht die het voorwerp aandrijft', 'De frequentie waarbij het niet meer trilt'], a: 0, uitleg: 'Een stemvork die je aanslaat trilt met één frequentie: zijn eigenfrequentie.' },
    { id: 't10', v: 'Wat is resonantie?', o: ['Een voorwerp gaat in zijn eigenfrequentie trillen door een externe kracht met die frequentie', 'Een voorwerp gaat vanzelf trillen en dooft daarna uit doordat er een externe kracht op werkt', 'Een voorwerp trilt door een externe kracht met precies de helft van zijn eigenfrequentie', 'De terugkaatsing van een golf'], a: 0, uitleg: 'Duwt een externe kracht in het ritme van de eigenfrequentie, dan wordt de amplitude groot: resonantie.' },
    { id: 't11', v: 'Welke formule geeft de trillingstijd van een massa-veersysteem?', o: ['<i>T</i> = 2π√(<i>m</i>/<i>C</i>)', '<i>T</i> = 2π√(<i>C</i>/<i>m</i>)', '<i>T</i> = 2π<i>m</i>/<i>C</i>', '<i>T</i> = √(<i>m</i>/<i>C</i>)'], a: 0, uitleg: '<i>T</i> = 2π√(<i>m</i>/<i>C</i>), met <i>m</i> in kg en <i>C</i> in N m⁻¹.' },
    { id: 't12', v: 'Waar hangt de eigenfrequentie van een massa-veersysteem van af?', o: ['Alleen van de massa en de veerconstante', 'Van de massa, de veerconstante en de amplitude', 'Ook van de zwaartekracht', 'Alleen van de amplitude en de massa'], a: 0, fb: [null, 'In <i>T</i> = 2π√(<i>m</i>/<i>C</i>) staat geen <i>A</i>.', 'In <i>T</i> = 2π√(<i>m</i>/<i>C</i>) staat geen <i>g</i>.', 'De amplitude doet er niet toe.'], uitleg: 'Alleen <i>m</i> en <i>C</i>: een grotere uitwijking geeft geen andere trillingstijd.' },
    { id: 't13', v: 'Je hangt een grotere massa aan dezelfde veer. Wat gebeurt er met de trillingstijd?', o: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk', 'Die wordt nul'], a: 0, uitleg: '<i>T</i> = 2π√(<i>m</i>/<i>C</i>): grotere <i>m</i> → grotere <i>T</i> (lagere frequentie).' },
    { id: 't14', v: 'Je gebruikt een stuggere veer (grotere <i>C</i>) met dezelfde massa. Wat gebeurt er met de frequentie?', o: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk', 'Die hangt alleen van de massa af'], a: 0, uitleg: 'Grotere <i>C</i> → kleinere <i>T</i> → grotere <i>f</i>.' },
    { id: 't15', v: 'Wat is het verschil tussen een vector en een scalair?', o: ['Een vector heeft een grootte en een richting, een scalair alleen een grootte', 'Een vector heeft alleen een grootte, een scalair ook een richting', 'Een vector is altijd groter', 'Er is geen verschil'], a: 0, uitleg: 'Kracht, uitwijking, snelheid en versnelling zijn vectoren; massa, tijd en temperatuur zijn scalairen.' },
    { id: 't16', v: 'Waarom staan <i>F</i><sub>res</sub> en <i>u</i> in de formule met een pijltje erboven?', o: ['Het zijn vectoren: ze hebben een richting', 'Het zijn grootheden die altijd positief zijn', 'Het zijn constanten', 'Ze horen bij elkaar: beide in dezelfde eenheid'], a: 0, uitleg: '<i>F⃗</i><sub>res</sub> = −<i>Cu⃗</i>: kracht en uitwijking hebben een richting.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Rekenen met T = 2π√(m/C), f = 1/T en F_res = −Cu; veerconstante uit de uitrekking.',
    templates: [
    { id: 'b-T', titel: 'Trillingstijd van een massa-veersysteem', gen(H) {
        const g = H.kies([true, false]); const m = g ? H.n(50, 500, 2) : H.n(0.50, 5.0, 2), C = H.n(10, 90, 2); const mk = g ? m.v / 1000 : m.v, T = Tms(mk, C.v);
        return { tekst: `Aan een veer met een veerconstante van ${C.t} N m⁻¹ hangt een massa van ${m.t} ${g ? 'g' : 'kg'}.<br>Bereken de trillingstijd.`, antw: T, dim: 't', sig: Math.min(m.s, C.s), eenheid: 's',
          valk: [[PI2 * Math.sqrt(C.v / mk), 'Je hebt <i>m</i> en <i>C</i> omgedraaid: <i>T</i> = 2π√(<i>m</i>/<i>C</i>).'], [Math.sqrt(mk / C.v), 'Vergeet de factor 2π niet.'], ...(g ? [[Tms(m.v, C.v), 'Reken de massa om naar kg.']] : [])],
          uitleg: H.uitw([`<i>m</i> = ${m.t} ${g ? 'g = ' + H.f(mk, m.s) + ' kg' : 'kg'}`, `<i>C</i> = ${C.t} N m⁻¹`], '<i>T</i>', [`<i>T</i> = 2π√(<i>m</i>/<i>C</i>) = 2π × √(${H.f(mk, m.s)} / ${C.t}) = ${H.f(T, 3)} s`]) }; } },
    { id: 'b-m', titel: 'Massa uit de eigenfrequentie', gen(H) {
        const C = H.n(1.0, 40, 2), f = H.n(1.0, 6.0, 2); const T = 1 / f.v, m = C.v * (T / PI2) ** 2;
        return { tekst: `Een poppetje hangt aan een veer met een veerconstante van ${C.t} N m⁻¹. Het trilt met een eigenfrequentie van ${f.t} Hz.<br>Bereken de massa van het poppetje.`, antw: m, dim: 'm', sig: Math.min(C.s, f.s), eenheid: m < 1 ? 'g' : 'kg',
          valk: [[C.v * (f.v / PI2) ** 2, 'Reken eerst <i>T</i> = 1/<i>f</i> uit; vul de frequentie niet in als trillingstijd.'], [C.v * T / PI2, 'Vergeet niet te kwadrateren.']],
          uitleg: H.uitw([`<i>C</i> = ${C.t} N m⁻¹`, `<i>f</i> = ${f.t} Hz`], '<i>m</i>', [`<i>T</i> = 1/<i>f</i> = ${H.f(T, 3)} s`, `<i>T</i> = 2π√(<i>m</i>/<i>C</i>) → <i>m</i> = (<i>T</i>/2π)² × <i>C</i>`, `<i>m</i> = (${H.f(T, 3)} / 2π)² × ${C.t} = ${H.f(m, 3)} kg`]) }; } },
    { id: 'b-C', titel: 'Veerconstante uit de frequentie', gen(H) {
        const m = H.n(20, 400, 2), f = H.n(1.0, 5.0, 2); const mk = m.v / 1000, T = 1 / f.v, C = mk * (PI2 / T) ** 2;
        return { tekst: `Een massa van ${m.t} g trilt aan een veer met een frequentie van ${f.t} Hz.<br>Bereken de veerconstante van de veer.`, antw: C, dim: 'C', sig: Math.min(m.s, f.s), eenheid: 'N m⁻¹',
          valk: [[m.v * (PI2 / T) ** 2, 'Reken de massa om naar kg.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(mk, m.s)} kg`, `<i>f</i> = ${f.t} Hz`], '<i>C</i>', [`<i>T</i> = 1/<i>f</i> = ${H.f(T, 3)} s`, `<i>T</i> = 2π√(<i>m</i>/<i>C</i>) → <i>C</i> = <i>m</i>(2π/<i>T</i>)²`, `<i>C</i> = ${H.f(mk, m.s)} × (2π / ${H.f(T, 3)})² = ${H.f(C, 3)} N m⁻¹`]) }; } },
    { id: 'b-f', titel: 'Frequentie van een massa-veersysteem', gen(H) {
        const m = H.n(0.10, 3.0, 2), C = H.n(5.0, 80, 2); const T = Tms(m.v, C.v), f = 1 / T;
        return { tekst: `Een blok van ${m.t} kg hangt aan een veer met een veerconstante van ${C.t} N m⁻¹.<br>Bereken de frequentie waarmee het blok gaat trillen.`, antw: f, dim: 'f', sig: Math.min(m.s, C.s), eenheid: 'Hz',
          valk: [[T, 'Dat is de trillingstijd; <i>f</i> = 1/<i>T</i>.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>C</i> = ${C.t} N m⁻¹`], '<i>f</i>', [`<i>T</i> = 2π√(${m.t} / ${C.t}) = ${H.f(T, 3)} s`, `<i>f</i> = 1/<i>T</i> = ${H.f(f, 3)} Hz`]) }; } },
    { id: 'b-Fres', titel: 'Resulterende kracht uit de uitwijking', gen(H) {
        const C = H.n(10, 90, 2), u = H.n(1.0, 9.0, 2); const F = C.v * u.v / 100;
        return { tekst: `Een massa trilt aan een veer met een veerconstante van ${C.t} N m⁻¹. Op een bepaald moment is de uitwijking ${u.t} cm.<br>Bereken de grootte van de resulterende kracht op de massa.`, antw: F, dim: 'F', sig: Math.min(C.s, u.s), eenheid: 'N',
          valk: [[C.v * u.v, 'Reken de uitwijking om naar m.']],
          uitleg: H.uitw([`<i>C</i> = ${C.t} N m⁻¹`, `<i>u</i> = ${u.t} cm = ${H.f(u.v / 100, u.s)} m`], '<i>F</i><sub>res</sub>', [`|<i>F</i><sub>res</sub>| = <i>Cu</i> = ${C.t} × ${H.f(u.v / 100, u.s)} = ${H.f(F, 3)} N`, '<span class="let">De richting is tegengesteld aan de uitwijking (naar de evenwichtsstand).</span>']) }; } },
    { id: 'b-Cuitrek', titel: 'Veerconstante uit de uitrekking', gen(H) {
        const m = H.n(50, 500, 2), x = H.n(2.0, 15, 2); const C = m.v / 1000 * G / (x.v / 100);
        return { tekst: `Je hangt een massa van ${m.t} g aan een veer. De veer rekt ${x.t} cm uit.<br>Bereken de veerconstante. Gebruik <i>g</i> = 9,81 m s⁻².`, antw: C, dim: 'C', sig: Math.min(m.s, x.s), eenheid: 'N m⁻¹',
          valk: [[m.v / 1000 / (x.v / 100), 'Je hebt de massa gebruikt in plaats van de zwaartekracht.'], [m.v * G / x.v / 1000, 'Reken de uitrekking om naar m.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, m.s)} kg`, `<i>u</i> = ${x.t} cm = ${H.f(x.v / 100, x.s)} m`], '<i>C</i>', [`In evenwicht: <i>F</i><sub>v</sub> = <i>F</i><sub>z</sub> = <i>mg</i> = ${H.f(m.v / 1000, m.s)} × 9,81 = ${H.f(m.v / 1000 * G, 3)} N`, `<i>C</i> = <i>F</i>/<i>u</i> = ${H.f(m.v / 1000 * G, 3)} / ${H.f(x.v / 100, x.s)} = ${H.f(C, 3)} N m⁻¹`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Krachten tijdens de trilling, invloed van massa, veerconstante en amplitude, resonantie en demping.',
    items: [
    { id: 'u01', type: 'twee', v: 'Je hangt aan een veer een vier keer zo grote massa.<br><b>Wat gebeurt er met de trillingstijd?</b>', o1: ['Die wordt 2 keer zo groot', 'Die wordt 4 keer zo groot', 'Die wordt 16 keer zo groot', 'Die blijft gelijk'], a1: 0,
      o2: ['<i>T</i> is evenredig met √<i>m</i>, en √4 = 2', '<i>T</i> is recht evenredig met <i>m</i>', '<i>T</i> is evenredig met <i>m</i>²', 'De trillingstijd hangt alleen van de veer af'], a2: 0, uitleg: '<i>T</i> = 2π√(<i>m</i>/<i>C</i>): 4 × zo grote massa → √4 = 2 × zo grote trillingstijd.' },
    { id: 'u02', type: 'twee', v: 'Je trekt een massa aan een veer de ene keer 2 cm omlaag en de andere keer 4 cm.<br><b>Wat is het verschil in trillingstijd?</b>', o1: ['Er is geen verschil', 'Bij 4 cm is de trillingstijd groter', 'Bij 4 cm is de trillingstijd kleiner'], a1: 0,
      o2: ['<i>T</i> = 2π√(<i>m</i>/<i>C</i>) hangt niet van <i>A</i> af: de massa legt een grotere afstand af, maar gaat ook harder', 'Een grotere afstand kost meer tijd: de massa legt bij 4 cm een twee keer zo grote weg af met dezelfde snelheid', 'Een grotere uitrekking geeft een grotere kracht en dus een snellere trilling met een kleinere trillingstijd'], a2: 0, uitleg: 'De amplitude zit niet in de formule: de trillingstijd blijft gelijk.' },
    { id: 'u03', type: 'twee', v: 'Een massa trilt aan een veer en bevindt zich op een moment <b>onder</b> de evenwichtsstand.<br><b>Hoe verhouden de veerkracht en de zwaartekracht zich?</b>', o1: ['<i>F</i><sub>v</sub> > <i>F</i><sub>z</sub>', '<i>F</i><sub>v</sub> < <i>F</i><sub>z</sub>', '<i>F</i><sub>v</sub> = <i>F</i><sub>z</sub>'], a1: 0,
      o2: ['De veer is extra uitgerekt; de resulterende kracht wijst omhoog, naar de evenwichtsstand', 'De massa hangt onder de evenwichtsstand, dus moet de zwaartekracht groter zijn dan de veerkracht', 'De veer houdt de massa vast, dus in elke stand zijn de veerkracht en de zwaartekracht even groot'], a2: 0,
      fb2: [null, 'De richting van de kracht hangt af van de plaats, niet van de bewegingsrichting.', 'Alleen in de evenwichtsstand.'], uitleg: 'Onder de evenwichtsstand: <i>F</i><sub>v</sub> > <i>F</i><sub>z</sub>, <i>F</i><sub>res</sub> omhoog (figuur 4.6, stand 3).' },
    { id: 'u04', type: 'twee', v: 'Een massa-veersysteem trilt op aarde met een trillingstijd van 0,80 s. Je neemt het mee naar de maan.<br><b>Wat is de trillingstijd op de maan?</b>', o1: ['0,80 s', 'Groter dan 0,80 s', 'Kleiner dan 0,80 s'], a1: 0,
      o2: ['<i>T</i> = 2π√(<i>m</i>/<i>C</i>): massa en veerconstante veranderen niet', 'De zwaartekracht is kleiner, dus de massa valt langzamer', 'Op de maan is de massa kleiner'], a2: 0,
      fb2: [null, 'De evenwichtsstand verschuift, maar de trillingstijd hangt niet af van <i>g</i>.', 'De massa verandert niet, alleen het gewicht.'], uitleg: 'Alleen <i>m</i> en <i>C</i> bepalen <i>T</i>; <i>g</i> verschuift alleen de evenwichtsstand.' },
    { id: 'u05', type: 'twee', v: 'Een bal aan een veer trilt. De luchtweerstand is niet te verwaarlozen.<br><b>In welke stand is de wrijvingskracht het grootst?</b>', o1: ['In de evenwichtsstand', 'In de hoogste stand', 'In de laagste stand'], a1: 0,
      o2: ['Daar is de snelheid het grootst en de luchtweerstand hangt af van de snelheid', 'Daar is de uitwijking het grootst en de luchtweerstand hangt af van de uitwijking', 'Daar is de resulterende kracht het grootst en dus ook de tegenwerkende kracht'], a2: 0,
      fb1: [null, 'In de uiterste standen is de snelheid nul, dus ook de luchtweerstand.', 'In de uiterste standen is de snelheid nul, dus ook de luchtweerstand.'], uitleg: 'Luchtweerstand ↔ snelheid: maximaal in de evenwichtsstand, nul in de uiterste standen.' },
    { id: 'u06', type: 'twee', v: 'Bij een bal aan een veer speelt de wrijvingskracht een rol.<br><b>Is de trilling nog harmonisch?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De resulterende kracht is dan niet meer alleen −<i>Cu</i>: de amplitude neemt af', 'De amplitude blijft gelijk, maar door de wrijving wordt <i>T</i> steeds groter', 'Een bal kan niet harmonisch trillen, dat kan alleen een puntmassa'], a2: 0, uitleg: 'Met wrijving geldt <i>F</i><sub>res</sub> = −<i>Cu</i> niet meer: de trilling is gedempt, het (<i>u</i>,<i>t</i>)-diagram is geen zuivere sinus.' },
    { id: 'u07', type: 'twee', v: 'Een auto met versleten schokdempers rijdt over een weg met hobbels op gelijke afstanden. Bij één bepaalde snelheid gaat de auto heel hard op en neer trillen.<br><b>Hoe heet dit verschijnsel?</b>', o1: ['Resonantie', 'Demping', 'Interferentie', 'Dopplereffect'], a1: 0,
      o2: ['De hobbels duwen de auto in het ritme van zijn eigenfrequentie', 'De schokdempers trillen met een hogere frequentie dan de auto', 'De veren worden steeds stugger'], a2: 0, uitleg: 'De tijd tussen twee hobbels is dan gelijk aan de trillingstijd van de auto: resonantie.' },
    { id: 'u08', type: 'twee', v: 'Je meet de trillingstijd van een massa aan een veer.<br><b>Waarom meet je beter de tijd van 10 trillingen dan van 1 trilling?</b>', o1: ['De meetfout (reactietijd) wordt dan over 10 trillingen verdeeld', 'De trilling is pas na een paar keer heen en weer gaan harmonisch', 'De eerste trilling duurt altijd korter dan de trillingen erna'], a1: 0,
      o2: ['De fout bij starten en stoppen is even groot, maar de gemeten tijd is 10 × zo groot', 'Na 10 trillingen trilt de massa sneller, dus dan is de gemeten tijd nauwkeuriger', 'Na 10 trillingen is de amplitude kleiner, en dan is het makkelijker om te stoppen'], a2: 0, uitleg: 'Je deelt de tijd door 10: de onnauwkeurigheid van je reactietijd wordt ook 10 × kleiner.' },
    { id: 'u09', type: 'twee', v: 'Je zet bij verschillende massa’s aan een veer het kwadraat van de trillingstijd uit tegen de massa.<br><b>Waarom krijg je een rechte lijn?</b>', o1: ['<i>T</i>² is recht evenredig met <i>m</i>', '<i>T</i> is recht evenredig met <i>m</i>', 'De meetpunten liggen toevallig op een lijn'], a1: 0,
      o2: ['Uit <i>T</i> = 2π√(<i>m</i>/<i>C</i>) volgt <i>T</i>² = (4π²/<i>C</i>) · <i>m</i>', 'Hoe meer massa, hoe langer de veer', 'De veerkracht is evenredig met de uitrekking'], a2: 0, uitleg: '<i>T</i>² = 4π²<i>m</i>/<i>C</i>: een rechte lijn door de oorsprong met helling 4π²/<i>C</i>.' },
    { id: 'u10', type: 'twee', v: 'Een trampolinespringer gaat op en neer. Een deel van de beweging is harmonisch.<br><b>Welk deel?</b>', o1: ['Het deel waarin hij het doek raakt', 'Het deel waarin hij in de lucht is', 'De hele sprong'], a1: 0,
      o2: ['Dan werkt de veerkracht van het doek en is <i>F</i><sub>res</sub> evenredig met de uitwijking; in de lucht is <i>F</i><sub>res</sub> constant', 'In de lucht heeft het (<i>u</i>,<i>t</i>)-diagram de vorm van een sinus; op het doek werkt een veerkracht en dat verstoort de sinus', 'In de lucht werkt alleen de zwaartekracht en die is evenredig met de hoogte; op het doek werken er twee krachten'], a2: 0, uitleg: 'In de lucht is <i>F</i><sub>res</sub> = <i>F</i><sub>z</sub>, constant en niet evenredig met <i>u</i>: niet harmonisch.' },
    { id: 'u11', type: 'twee', v: 'Een trilmachine voor het aanstampen van zand heeft een sterke veer tussen motor en stamper.<br><b>Wat is het voordeel van de veer?</b>', o1: ['De stamper gaat met grote amplitude trillen als de motor in de eigenfrequentie trilt', 'De machine wordt lichter, zodat de motor minder energie nodig heeft om te trillen', 'De stamper gaat trillen met een veel lagere frequentie dan die van de motor'], a1: 0,
      o2: ['Er ontstaat resonantie: met een kleine aandrijving een grote trilling', 'Een veer vangt de klappen op en maakt de trilling van de motor minder sterk', 'Een veer dempt de trilling, waardoor de frequentie steeds lager wordt'], a2: 0, uitleg: 'Motorfrequentie = eigenfrequentie van massa + veer → resonantie, grote amplitude.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Auto op veren en resonantie, veerconstante uit een (T²,m)-grafiek of een (u,t)-diagram, extra massa, maximale kracht en versnelling.',
    templates: [
    { id: 'g-auto', titel: 'Auto op veren', steun: ['b-Cuitrek', 'b-f'], gen(H) {
        const m = H.int(80, 140) * 10, mp = H.int(65, 95), dx = H.n(3.0, 6.0, 2); const C4 = mp * G / (dx.v / 1000), C1 = C4 / 4, mt = m + mp, f = 1 / Tms(mt / 4, C1);
        return { tekst: `Een auto met een massa van ${m} kg zakt ${dx.t} mm als er een persoon van ${mp} kg instapt. De auto staat op vier veren; de massa is gelijkmatig over de vier wielen verdeeld.<br>Bereken de frequentie waarmee de auto met deze persoon erin kan trillen.`, antw: f, dim: 'f', sig: 2, eenheid: 'Hz',
          valk: [[1 / Tms(mt, C1), 'Per veer hoort een kwart van de massa, of reken met de totale massa én de totale veerconstante.'], [1 / Tms(m / 4, C1), 'Tel de massa van de persoon ook mee.']],
          uitleg: H.uitw([`<i>m</i><sub>auto</sub> = ${m} kg, <i>m</i><sub>persoon</sub> = ${mp} kg`, `inzakken: ${dx.t} mm`], '<i>f</i>', [`Extra kracht: <i>F</i> = ${mp} × 9,81 = ${H.f(mp * G, 3)} N`, `Vier veren samen: <i>C</i> = ${H.f(mp * G, 3)} / ${H.f(dx.v / 1000, dx.s)} = ${H.f(C4, 3)} N m⁻¹; per veer ${H.f(C1, 3)} N m⁻¹`, `Per veer: <i>m</i> = ${mt} / 4 = ${H.f(mt / 4, 3)} kg`, `<i>T</i> = 2π√(${H.f(mt / 4, 3)} / ${H.f(C1, 3)}) = ${H.f(1 / f, 3)} s → <i>f</i> = ${H.f(f, 3)} Hz`]) }; } },
    { id: 'g-hobbels', titel: 'Bij welke snelheid treedt resonantie op?', steun: ['b-f'], gen(H) {
        const f = H.n(1.0, 2.0, 2), d = H.int(8, 20); const v = d * f.v;
        return { tekst: `Een auto heeft een eigenfrequentie van ${f.t} Hz. Hij rijdt over een weg met kuilen op onderlinge afstanden van ${d} m.<br>Bereken bij welke snelheid de auto in resonantie komt. Geef je antwoord in km h⁻¹.`, antw: v, dim: 'v', sig: 2, eenheid: 'km h⁻¹',
          valk: [[d / f.v, 'De tijd tussen twee kuilen moet gelijk zijn aan <i>T</i> = 1/<i>f</i>: <i>v</i> = <i>d</i>/<i>T</i>.']],
          uitleg: H.uitw([`<i>f</i> = ${f.t} Hz`, `afstand tussen de kuilen: ${d} m`], '<i>v</i>', [`Resonantie: tijd tussen twee kuilen = <i>T</i> = 1/<i>f</i> = ${H.f(1 / f.v, 3)} s`, `<i>v</i> = <i>d</i>/<i>T</i> = ${d} / ${H.f(1 / f.v, 3)} = ${H.f(v, 3)} m s⁻¹ = ${H.f(v * 3.6, 3)} km h⁻¹`]) }; } },
    { id: 'g-T2m', titel: 'Veerconstante uit een (T², m)-grafiek', steun: ['b-C'], gen(H) {
        const C = H.int(15, 60) * 10; const ms = [25, 50, 75, 100, 125];
        const rij = ms.map(m => [m, Math.round(Tms(m, C) * (1 + H.r(-0.02, 0.02)) * 100) / 100]);
        const tab = `<table class="tab"><tr><th><i>m</i> (kg)</th>${rij.map(r => `<td>${r[0]}</td>`).join('')}</tr><tr><th><i>T</i> (s)</th>${rij.map(r => `<td>${H.f(r[1], 2)}</td>`).join('')}</tr></table>`;
        const sxy = rij.reduce((s, r) => s + r[0] * r[1] * r[1], 0), sxx = rij.reduce((s, r) => s + r[0] * r[0], 0), helling = sxy / sxx, Cb = 4 * Math.PI * Math.PI / helling;
        return { tekst: `Je hangt blokken met verschillende massa aan dezelfde veer en meet steeds de trillingstijd.<br>Zet <i>T</i>² uit tegen <i>m</i> (in gedachten of op papier) en bepaal met de helling van de lijn de veerconstante.`, fig: tab, antw: Cb, dim: 'C', sig: 2, eenheid: 'N m⁻¹', marge: 0.06,
          valk: [[1 / helling, 'De helling van de (<i>T</i>², <i>m</i>)-lijn is 4π²/<i>C</i>, niet 1/<i>C</i>.'], [helling, 'De helling is 4π²/<i>C</i>: <i>C</i> = 4π²/helling.']],
          uitleg: H.uitw(['tabel met <i>m</i> en <i>T</i>'], '<i>C</i>', [`<i>T</i>² = (4π²/<i>C</i>) · <i>m</i>: een rechte lijn door de oorsprong`, `Bijvoorbeeld bij <i>m</i> = 100 kg: <i>T</i>² ≈ ${H.f(helling * 100, 3)} s² → helling ≈ ${H.f(helling, 3)} s² kg⁻¹`, `<i>C</i> = 4π² / ${H.f(helling, 3)} = ${H.f(Cb, 3)} N m⁻¹`, '<span class="let">Met een lijn door alle meetpunten is je antwoord nauwkeuriger dan met één meting. Je antwoord mag 6% afwijken.</span>']) }; } },
    { id: 'g-diagramC', titel: 'Veerconstante uit een (u,t)-diagram', steun: ['b-C'], gen(H) {
        const [T, tmax, st, el] = H.kies([[0.4, 2.0, 0.1, 5], [0.5, 3.0, 0.1, 5], [0.8, 4.0, 0.2, 5], [1.0, 5.0, 0.2, 5]]), m = H.kies([50, 75, 100, 150, 200, 250]); const n = Math.round(tmax / T), C = m / 1000 * (PI2 / T) ** 2;
        const fig = W.ut({ A: H.kies([2, 3, 4]), T, tmax, tstap: st, telke: el, ystap: 0.5, yelke: 2, ymax: 5, ylab: 'u (cm)' });
        return { tekst: `Een massa van ${m} g trilt aan een veer. Hiernaast staat het (<i>u</i>,<i>t</i>)-diagram.<br>Bepaal de veerconstante van de veer.`, fig, antw: C, dim: 'C', sig: 2, eenheid: 'N m⁻¹', marge: 0.05,
          valk: [[m / 1000 * (PI2 / (T / 2)) ** 2, 'Een hele trilling is van top tot top.']],
          uitleg: H.uitw([`<i>m</i> = ${m} g = ${H.f(m / 1000, 2)} kg`, '(<i>u</i>,<i>t</i>)-diagram'], '<i>C</i>', [`Aflezen: ${n} trillingen in ${H.f(tmax, 2)} s → <i>T</i> = ${H.f(T, 2)} s`, `<i>C</i> = <i>m</i>(2π/<i>T</i>)² = ${H.f(m / 1000, 2)} × (2π / ${H.f(T, 2)})² = ${H.f(C, 3)} N m⁻¹`]) }; } },
    { id: 'g-extra', titel: 'Extra massa: nieuwe frequentie', steun: ['b-f'], gen(H) {
        const m = H.kies([25, 40, 50, 75, 100]), dm = H.kies([25, 50, 75, 100]), f = H.n(1.5, 4.0, 2); const f2 = f.v * Math.sqrt(m / (m + dm));
        return { tekst: `Een massa van ${m} g trilt aan een veer met een frequentie van ${f.t} Hz. Je hangt er een extra blokje van ${dm} g bij.<br>Bereken de nieuwe frequentie.`, antw: f2, dim: 'f', sig: 2, eenheid: 'Hz',
          valk: [[f.v * m / (m + dm), 'De frequentie is omgekeerd evenredig met √<i>m</i>, niet met <i>m</i>.'], [f.v * Math.sqrt((m + dm) / m), 'Met meer massa wordt de frequentie kleiner.']],
          uitleg: H.uitw([`<i>m</i>₁ = ${m} g, <i>f</i>₁ = ${f.t} Hz`, `<i>m</i>₂ = ${m + dm} g`], '<i>f</i>₂', [`<i>C</i> = <i>m</i>(2π<i>f</i>)² = ${H.f(m / 1000, 2)} × (2π × ${f.t})² = ${H.f(m / 1000 * (PI2 * f.v) ** 2, 3)} N m⁻¹`, `<i>T</i>₂ = 2π√(${H.f((m + dm) / 1000, 3)} / ${H.f(m / 1000 * (PI2 * f.v) ** 2, 3)}) = ${H.f(1 / f2, 3)} s`, `<i>f</i>₂ = 1/<i>T</i>₂ = ${H.f(f2, 3)} Hz`, '<span class="let">Sneller: <i>f</i>₂ = <i>f</i>₁ × √(<i>m</i>₁/<i>m</i>₂).</span>']) }; } },
    { id: 'g-bungee', titel: 'Bungeetrampoline', steun: ['b-Cuitrek', 'b-T'], gen(H) {
        const m = H.int(40, 70), u = H.n(1.8, 3.0, 2); const C = m * G / u.v, T = Tms(m, C);
        return { tekst: `Bij een bungeetrampoline hang je aan twee elastieken. Als je stil hangt, zijn de elastieken zo ver uitgerekt dat je ${u.t} m lager hangt. Je massa is met tuigje ${m} kg.<br>Bereken de trillingstijd waarmee je aan de elastieken op en neer kunt trillen.`, antw: T, dim: 't', sig: 2, eenheid: 's',
          valk: [[Tms(m, C / 2), 'De ' + H.f(u.v, 2) + ' m geldt voor de combinatie van beide elastieken: reken met die veerconstante.'], [Tms(m, m / u.v), 'Gebruik de zwaartekracht <i>mg</i>, niet de massa.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>u</i> = ${u.t} m`], '<i>T</i>', [`<i>C</i> = <i>mg</i>/<i>u</i> = ${m} × 9,81 / ${u.t} = ${H.f(C, 3)} N m⁻¹`, `<i>T</i> = 2π√(${m} / ${H.f(C, 3)}) = ${H.f(T, 3)} s`, '<span class="let">Handig: <i>m</i>/<i>C</i> = <i>u</i>/<i>g</i>, dus <i>T</i> = 2π√(<i>u</i>/<i>g</i>).</span>']) }; } },
    { id: 'g-amax', titel: 'Maximale kracht en versnelling', steun: ['b-Fres'], gen(H) {
        const m = H.n(0.10, 2.0, 2), C = H.n(10, 80, 2), A = H.n(2.0, 8.0, 2); const a = C.v * A.v / 100 / m.v;
        return { tekst: `Een blok van ${m.t} kg trilt aan een veer met een veerconstante van ${C.t} N m⁻¹. De amplitude is ${A.t} cm.<br>Bereken de maximale versnelling van het blok.`, antw: a, dim: 'a', sig: Math.min(m.s, C.s, A.s), eenheid: 'm s⁻²',
          valk: [[C.v * A.v / 100, 'Dat is de maximale kracht. Deel nog door de massa.'], [C.v * A.v / m.v, 'Reken de amplitude om naar m.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>C</i> = ${C.t} N m⁻¹, <i>A</i> = ${A.t} cm`], '<i>a</i><sub>max</sub>', ['De kracht is maximaal in de uiterste stand: <i>u</i> = <i>A</i>', `<i>F</i><sub>res,max</sub> = <i>CA</i> = ${C.t} × ${H.f(A.v / 100, A.s)} = ${H.f(C.v * A.v / 100, 3)} N`, `<i>a</i><sub>max</sub> = <i>F</i>/<i>m</i> = ${H.f(C.v * A.v / 100, 3)} / ${m.t} = ${H.f(a, 3)} m s⁻²`]) }; } },
    /* VWO-EXTRA */
    { id: 'g-slinger', titel: 'Slinger met dezelfde trillingstijd', steun: ['b-T'], gen(H) {
        const m = H.kies([50, 75, 100, 150]), C = H.n(5.0, 30, 2), k = H.kies([1, 2]); const T = Tms(m / 1000, C.v), Ts = k * T, l = G * (Ts / PI2) ** 2;
        return { tekst: `Een massa van ${m} g hangt aan een veer met een veerconstante van ${C.t} N m⁻¹. Je hangt dezelfde massa ook aan een touwtje en laat hem slingeren. Voor de slingertijd geldt: <i>T</i> = 2π√(<i>l</i>/<i>g</i>), met <i>l</i> de lengte van de slinger.<br>Bereken de lengte van een slinger met een trillingstijd die ${k === 1 ? 'gelijk is aan' : 'twee keer zo groot is als'} de trillingstijd van de trillende veer.`, antw: l, dim: 'L', sig: 2, eenheid: l < 1 ? 'cm' : 'm',
          valk: k === 2 ? [[G * (T / PI2) ** 2, 'De slingertijd moet twee keer zo groot zijn.'], [2 * G * (T / PI2) ** 2, '<i>l</i> is evenredig met <i>T</i>²: twee keer zo grote <i>T</i> → vier keer zo lang.']] : [],
          uitleg: H.uitw([`<i>m</i> = ${m} g, <i>C</i> = ${C.t} N m⁻¹`, '<i>T</i><sub>slinger</sub> = 2π√(<i>l</i>/<i>g</i>)'], '<i>l</i>', [`<i>T</i><sub>veer</sub> = 2π√(${H.f(m / 1000, 2)} / ${C.t}) = ${H.f(T, 3)} s`, `<i>T</i><sub>slinger</sub> = ${k === 1 ? '' : '2 × '}${H.f(T, 3)}${k === 1 ? '' : ' = ' + H.f(Ts, 3)} s`, `<i>l</i> = <i>g</i>(<i>T</i>/2π)² = 9,81 × (${H.f(Ts, 3)} / 2π)² = ${H.f(l, 3)} m`]) }; } },
    { id: 'g-trilmachine', titel: 'Trilmachine in resonantie', steun: ['b-C'], gen(H) {
        const f = H.int(60, 110), m = H.int(50, 95); const C = m * (PI2 * f) ** 2;
        return { tekst: `De motor van een trilmachine trilt met een frequentie van ${f} Hz. Het trillende gedeelte heeft een massa van ${m} kg en hangt aan een sterke veer. De machine werkt het best als het systeem in resonantie is.<br>Bereken de veerconstante van de veer.`, antw: C, dim: 'C', sig: 2, eenheid: 'kN m⁻¹',
          valk: [[m * PI2 * f, 'Vergeet niet te kwadrateren: <i>C</i> = <i>m</i>(2π<i>f</i>)².']],
          uitleg: H.uitw([`<i>f</i> = ${f} Hz, <i>m</i> = ${m} kg`], '<i>C</i>', ['Resonantie: eigenfrequentie = motorfrequentie', `<i>T</i> = 1/<i>f</i> = ${H.f(1 / f, 3)} s`, `<i>C</i> = <i>m</i>(2π/<i>T</i>)² = ${m} × (2π × ${f})² = ${H.f(C, 3)} N m⁻¹ = ${H.f(C / 1000, 3)} kN m⁻¹`]) }; } }
    /* /VWO-EXTRA */
  ]}
  ]
};
W.schoon(window.OEFENSETS['v4h4-2']);
})();
