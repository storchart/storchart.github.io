/* Individueel oefenen – HAVO 4 · H4 Trillingen en golven · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder, naar Polaris havo Toets A en B: veerproef, mondharp en mondholte,
   golf in een touw, massa-veersysteem met resonantietabel, train whistle). Havo-niveau: geen sinus, geen fase.
   Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const W = window.V4H4, V = W.V, PI2 = W.TWEEPI, G = W.G;

window.OEFENSETS['h4h4-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 4 – Trillingen en golven',
  boek: 'Polaris havo 4, hoofdstuk 4',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en BiNaS bij de hand.',
  delen: [
    { par: 'h4h4-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h4-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h4-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h4-4', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h4-5', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-uitrek', titel: 'Veerproef: uitrekking in de evenwichtsstand', punten: 3, gen(H) {
        const m = H.int(120, 250), C = H.kies([0.150, 0.200, 0.250, 0.300]); const Cm = C * 100, u = m / 1000 * G / Cm;
        return { tekst: `Patty hangt een massa van ${m} g aan een veer met een veerconstante van ${H.f(C, 3)} N/cm. De massa hangt stil in de evenwichtsstand.<br>Bereken hoeveel centimeter de veer is uitgerekt. Gebruik <i>g</i> = 9,81 m s⁻².`, antw: u, dim: 'L', sig: 3, eenheid: 'cm',
          valk: [[m / 1000 * G / C, 'Reken N/cm om naar N m⁻¹ (× 100), of reken de kracht direct in N en de veerconstante in N/cm.'], [m / 1000 / Cm, 'Gebruik de zwaartekracht <i>F</i><sub>z</sub> = <i>mg</i>, niet de massa.']],
          uitleg: H.uitw([`<i>m</i> = ${m} g = ${H.f(m / 1000, 3)} kg`, `<i>C</i> = ${H.f(C, 3)} N/cm = ${H.f(Cm, 3)} N m⁻¹`], '<i>u</i>', [`<i>F</i><sub>z</sub> = <i>mg</i> = ${H.f(m / 1000, 3)} × 9,81 = ${H.f(m / 1000 * G, 3)} N`, `In evenwicht: <i>F</i><sub>v</sub> = <i>F</i><sub>z</sub> → <i>u</i> = <i>F</i>/<i>C</i> = ${H.f(m / 1000 * G, 3)} / ${H.f(Cm, 3)} = ${H.f(u, 3)} m = ${H.f(u * 100, 3)} cm`]) }; } },
    { id: 'c-veerT', titel: 'Veerproef: trillingstijd', punten: 3, gen(H) {
        const m = H.int(120, 250), C = H.kies([0.150, 0.200, 0.250, 0.300]); const Cm = C * 100, T = PI2 * Math.sqrt(m / 1000 / Cm);
        return { tekst: `Aan een veer met een veerconstante van ${H.f(C, 3)} N/cm hangt een massa van ${m} g. De massa voert een harmonische trilling uit.<br>Bereken de trillingstijd.`, antw: T, dim: 't', sig: 3, eenheid: 's',
          valk: [[PI2 * Math.sqrt(m / 1000 / C), 'Reken de veerconstante om naar N m⁻¹: 1 N/cm = 100 N m⁻¹.'], [PI2 * Math.sqrt(m / Cm), 'Reken de massa om naar kg.']],
          uitleg: H.uitw([`<i>m</i> = ${m} g = ${H.f(m / 1000, 3)} kg`, `<i>C</i> = ${H.f(C, 3)} N/cm = ${H.f(Cm, 3)} N m⁻¹`], '<i>T</i>', [`<i>T</i> = 2π√(<i>m</i>/<i>C</i>) = 2π × √(${H.f(m / 1000, 3)} / ${H.f(Cm, 3)}) = ${H.f(T, 3)} s`]) }; } },
    { id: 'c-mondharp', titel: 'Mondharp: frequentie uit een (u,t)-diagram', punten: 3, gen(H) {
        const [T, n] = H.kies([[2.5, 4], [4, 2.5], [5, 2], [2, 5]]), tmax = 10, sch = H.kies([0.5, 1, 2]);
        const fig = W.ut({ A: 2.5, T: T * sch, tmax: tmax * sch, tstap: sch * 0.5, telke: 4, ystap: 0.5, yelke: 2, ymax: 3.5, ylab: 'u (mm)', xlab: 't (ms)' });
        const Ts = T * sch / 1000, f = 1 / Ts;
        return { tekst: `Met een computermeting is het (<i>u</i>,<i>t</i>)-diagram van het trillende plaatje van een mondharp gemaakt (hiernaast).<br>Bepaal de frequentie van de grondtoon van deze mondharp. Lees af over meerdere trillingen.`, fig, antw: f, dim: 'f', sig: 2, eenheid: 'Hz', marge: 0.04,
          valk: [[1 / (T * sch), 'De tijd staat in ms: reken om naar s.'], [1 / (2 * Ts), 'Een hele trilling is van top tot top.']],
          uitleg: H.uitw(['(<i>u</i>,<i>t</i>)-diagram'], '<i>f</i>', [`Aflezen: ${String(n).replace('.', ',')} trillingen in ${H.f(tmax * sch, 2)} ms → <i>T</i> = ${H.f(T * sch, 2)} ms = ${H.f(Ts, 2)} s`, `<i>f</i> = 1/<i>T</i> = ${H.f(f, 3)} Hz`]) }; } },
    { id: 'c-mondholte', titel: 'Mondholte als luchtkolom', punten: 3, gen(H) {
        const l = H.int(15, 19), T = H.kies(['20', '40']); const v = W.VLUCHT[T], f = v / (4 * l / 100);
        return { tekst: `Een mondharp gebruikt de mond- en keelholte als klankkast: een luchtkolom met één open en één gesloten uiteinde. De lengte tot aan de stembanden is ${l} cm; dat is een kwart golflengte. De temperatuur in de mond is ${W.KELVIN(+T)} K.<br>Bereken de frequentie van de laagste toon die wordt versterkt. Zoek de geluidssnelheid op in ${W.T15A}.`, antw: f, dim: 'f', sig: 2, eenheid: 'Hz',
          valk: [[343 / (4 * l / 100), 'Gebruik de geluidssnelheid bij ' + W.KELVIN(+T) + ' K.'], [v / (2 * l / 100), 'De lengte is een kwart golflengte, geen halve.']],
          uitleg: H.uitw([`<i>l</i> = ${l} cm = ¼λ`, `${W.T15A}: <i>v</i> = ${v} m s⁻¹ bij ${W.KELVIN(+T)} K`], '<i>f</i>', [`λ = 4 × ${H.f(l / 100, 2)} = ${H.f(4 * l / 100, 2)} m`, `<i>f</i> = <i>v</i>/λ = ${v} / ${H.f(4 * l / 100, 2)} = ${H.f(f, 3)} Hz`]) }; } },
    { id: 'c-touw', titel: 'Golf in een touw: trillingstijd van de hand', punten: 3, gen(H) {
        const lam = H.kies([0.80, 1.0, 1.2, 1.6]), n = H.kies([1.5, 1.75, 2.25, 2.5]), t = H.kies([0.60, 0.75, 0.90, 1.2]); const T = t / n, xk = n * lam;
        const fig = W.ux({ A: 0.10, T, lam, t, xmax: Math.ceil(xk + 0.5), xstap: 0.1, xelke: 5, ystap: 0.02, yelke: 5, ymax: 0.15, xlab: 'x (m)', ylab: 'u (m)' });
        return { tekst: `Jasper beweegt op <i>t</i> = 0 s het uiteinde van een touw (bij <i>x</i> = 0) op en neer. Hiernaast zie je de stand van het touw op <i>t</i> = ${H.f(t, 2)} s.<br>Bepaal de trillingstijd van Jaspers hand.`, fig, antw: T, dim: 't', sig: 2, eenheid: 's', marge: 0.04,
          valk: [[t, 'Dat is de tijd sinds de start. Deel door het aantal trillingen.'], [t / (xk), 'Tel het aantal golflengtes tussen de hand en de kop, niet het aantal meter.']],
          uitleg: H.uitw([`<i>t</i> = ${H.f(t, 2)} s`, 'momentopname'], '<i>T</i>', [`Aflezen: λ = ${H.f(lam, 2)} m, de kop zit bij <i>x</i> = ${H.f(xk, 3)} m`, `Aantal golflengtes = ${H.f(xk, 3)} / ${H.f(lam, 2)} = ${H.f(n, 3)} → de hand heeft ${H.f(n, 3)} trillingen gemaakt`, `<i>T</i> = ${H.f(t, 2)} / ${H.f(n, 3)} = ${H.f(T, 3)} s`]) }; } },
    { id: 'c-resonantie', titel: 'Veerconstante uit een resonantietabel', punten: 4, gen(H) {
        const m = H.kies([0.150, 0.200, 0.250]), f0 = H.kies([2.8, 3.1, 3.2, 3.5]); const fs = [1.5, 2.0, 2.5, 2.8, 3.1, 3.2, 3.3, 3.6, 4.0, 4.5];
        const amp = fs.map(f => 0.6 / Math.sqrt((1 - (f / f0) ** 2) ** 2 + (0.18 * f / f0) ** 2));
        const tab = `<table class="tab"><tr><th><i>f</i> (Hz)</th>${fs.map(f => `<td>${H.f(f, 2)}</td>`).join('')}</tr><tr><th><i>A</i> (cm)</th>${amp.map(a => `<td>${H.f(a, 2)}</td>`).join('')}</tr></table>`;
        const fe = fs[amp.indexOf(Math.max(...amp))], T = 1 / fe, C = m * (PI2 / T) ** 2;
        return { tekst: `Een massa van ${H.f(m * 1000, 3)} g hangt aan een veer. Een motortje laat de veer met verschillende frequenties op en neer gaan. Bij elke frequentie meet Patricia de amplitude van de massa (tabel).<br>Bepaal met de tabel de veerconstante van de veer.`, fig: tab, antw: C, dim: 'C', sig: 2, eenheid: 'N m⁻¹', marge: 0.04,
          valk: [[m * (PI2 * T) ** 2, 'Reken eerst <i>T</i> = 1/<i>f</i> uit.']],
          uitleg: H.uitw([`<i>m</i> = ${H.f(m, 3)} kg`, 'tabel amplitude tegen frequentie'], '<i>C</i>', [`De amplitude is het grootst bij ${H.f(fe, 2)} Hz: resonantie, dus de eigenfrequentie is ${H.f(fe, 2)} Hz`, `<i>T</i> = 1/<i>f</i> = ${H.f(T, 3)} s`, `<i>T</i> = 2π√(<i>m</i>/<i>C</i>) → <i>C</i> = <i>m</i>(2π/<i>T</i>)² = ${H.f(m, 3)} × (2π / ${H.f(T, 3)})² = ${H.f(C, 3)} N m⁻¹`]) }; } },
    { id: 'c-whistle', titel: 'Train whistle: geluidssnelheid uit een grafiek', punten: 4, gen(H) {
        const v = H.kies([340, 343, 346, 350]), ls = [10, 15, 20, 25, 30];
        const Tf = l => 4 * l / 100 / v * 1000;
        const fig = V.diagram({ x: { min: 0, max: 35, stap: 1, elke: 5, lab: 'l (cm)' }, y: { min: 0, max: 4, stap: 0.1, elke: 5, lab: 'T (ms)' }, lijnen: [V.kromme(l => Tf(l), 0, 35, 50)], punten: ls.map(l => [l, Tf(l)]) });
        return { tekst: `Een houten fluitje heeft vier klankkasten met een open en een gesloten uiteinde. Van elke klankkast is de trillingstijd <i>T</i> van de grondtoon uitgezet tegen de lengte <i>l</i> van de klankkast (hiernaast).<br>Bepaal met de helling van de grafiek de geluidssnelheid in lucht.`, fig, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.05,
          valk: [[v / 2, 'Bij de grondtoon met één open uiteinde is <i>l</i> = ¼λ, niet ½λ.'], [v / 4, 'Gebruik λ = 4<i>l</i>.']],
          uitleg: H.uitw(['(<i>T</i>,<i>l</i>)-grafiek', 'grondtoon, één open uiteinde: <i>l</i> = ¼λ'], '<i>v</i>', [`λ = 4<i>l</i> en λ = <i>vT</i> → <i>T</i> = 4<i>l</i>/<i>v</i>: de helling is 4/<i>v</i>`, `Aflezen: bij <i>l</i> = 30 cm is <i>T</i> = ${H.f(Tf(30), 3)} ms → helling = ${H.f(Tf(30) / 1000, 3)} / 0,30 = ${H.f(Tf(30) / 1000 / 0.30, 3)} s m⁻¹`, `<i>v</i> = 4 / ${H.f(Tf(30) / 1000 / 0.30, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } }
  ]
};
W.schoon(window.OEFENSETS['h4h4-toets']);
})();
