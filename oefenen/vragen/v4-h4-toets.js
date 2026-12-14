/* Individueel oefenen – VWO 4 · H4 Trillingen en golven · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder, naar Polaris Toets A en B en de toetsvoorbereiding).
   Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const W = window.V4H4, V = W.V, PI2 = W.TWEEPI, G = W.G;
const rad = '<span class="let">Zet je rekenmachine op radialen (rad).</span>';
const gered = x => x - Math.floor(x + 1e-9);

window.OEFENSETS['v4h4-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 4 – Trillingen en golven',
  boek: 'Polaris vwo 4, hoofdstuk 4',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en BiNaS bij de hand.',
  delen: [
    { par: 'v4h4-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h4-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h4-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h4-4', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h4-5', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-veerproef', titel: 'Veerproef: snelheid door de evenwichtsstand', gen(H) {
        const T = H.kies([0.50, 0.55, 0.60]), A = H.kies([4.0, 5.0]), h0 = 6.5, n = 10; const tmax = n * T, v = PI2 * A / 100 / T;
        const fig = V.diagram({ x: { min: 0, max: Math.ceil(tmax), stap: 0.1, elke: 5, lab: 't (s)' }, y: { min: 0, max: 13, stap: 0.5, elke: 2, lab: 'h (cm)' }, lijnen: [V.kromme(t => h0 - A * Math.cos(PI2 * t / T), 0, Math.ceil(tmax), 600)] });
        return { tekst: `Patty laat een massa aan een veer harmonisch trillen. Hiernaast staat het (<i>h</i>,<i>t</i>)-diagram van de hoogte van de massa.<br>Bepaal de snelheid waarmee de massa door de evenwichtsstand gaat. Bepaal de trillingstijd nauwkeurig over meerdere trillingen.`, fig, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.05, punten: 3,
          valk: [[PI2 * 2 * A / 100 / T, 'De amplitude is de helft van het verschil tussen de hoogste en de laagste stand.'], [PI2 * A / T, 'Reken de amplitude om naar m.']],
          uitleg: H.uitw(['(<i>h</i>,<i>t</i>)-diagram'], '<i>v</i><sub>max</sub>', [`Uiterste standen: ${H.f(h0 - A, 2)} cm en ${H.f(h0 + A, 2)} cm → <i>A</i> = ${H.f(A, 2)} cm`, `${n} trillingen in ${H.f(tmax, 2)} s → <i>T</i> = ${H.f(T, 2)} s`, `<i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i> = 2π × ${H.f(A / 100, 2)} / ${H.f(T, 2)} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'c-veerC', titel: 'Eigenfrequentie met de veerconstante in N/cm', gen(H) {
        const m = H.int(120, 250), C = H.kies([0.150, 0.200, 0.250, 0.300]); const Cm = C * 100, f = 1 / (PI2 * Math.sqrt(m / 1000 / Cm));
        return { tekst: `Aan een veer met een veerconstante van ${H.f(C, 3)} N/cm hangt een massa van ${m} g.<br>Bereken de eigenfrequentie van dit massa-veersysteem.`, antw: f, dim: 'f', sig: 3, eenheid: 'Hz', punten: 3,
          valk: [[1 / (PI2 * Math.sqrt(m / 1000 / C)), 'Reken de veerconstante om naar N m⁻¹: 1 N/cm = 100 N m⁻¹.'], [PI2 * Math.sqrt(m / 1000 / Cm), 'Dat is de trillingstijd.']],
          uitleg: H.uitw([`<i>m</i> = ${m} g = ${H.f(m / 1000, 3)} kg`, `<i>C</i> = ${H.f(C, 3)} N/cm = ${H.f(Cm, 3)} N m⁻¹`], '<i>f</i>', [`<i>T</i> = 2π√(${H.f(m / 1000, 3)} / ${H.f(Cm, 3)}) = ${H.f(1 / f, 3)} s`, `<i>f</i> = 1/<i>T</i> = ${H.f(f, 3)} Hz`]) }; } },
    { id: 'c-golfenergie', titel: 'Golfenergie: waterdiepte', gen(H) {
        const d = H.kies([3.0, 3.5, 4.0]), k = H.kies([2, 3]), tv = H.n(4.0, 9.0, 2), vert = H.kies([4, 6, 8]); const v = k * d / (tv.v / vert), D = v * v / G;
        return { tekst: `Drijvende cilinders aan palen bewegen mee met zeegolven. De palen staan ${H.f(d, 2)} m uit elkaar. In een voorlichtingsvideo, die ${vert}× vertraagd is, verplaatst een golftop zich in ${tv.t} s over ${k} palenafstanden.<br>Voor de golfsnelheid in ondiep water geldt <i>v</i> = √(<i>gD</i>), met <i>D</i> de waterdiepte. Bereken de waterdiepte die in de video is gebruikt.`, antw: D, dim: 'L', sig: 2, eenheid: 'm', punten: 4,
          valk: [[(k * d / tv.v) ** 2 / G, 'De video is vertraagd: in werkelijkheid duurt het ' + vert + ' keer zo kort.'], [v / G, 'Kwadrateer de snelheid: <i>D</i> = <i>v</i>²/<i>g</i>.']],
          uitleg: H.uitw([`afstand: ${k} × ${H.f(d, 2)} = ${H.f(k * d, 2)} m`, `tijd in de video: ${tv.t} s, ${vert}× vertraagd`], '<i>D</i>', [`Werkelijke tijd: ${tv.t} / ${vert} = ${H.f(tv.v / vert, 3)} s`, `<i>v</i> = ${H.f(k * d, 2)} / ${H.f(tv.v / vert, 3)} = ${H.f(v, 3)} m s⁻¹`, `<i>D</i> = <i>v</i>²/<i>g</i> = ${H.f(v, 3)}² / 9,81 = ${H.f(D, 3)} m`]) }; } },
    { id: 'c-koordfase', titel: 'Golf in een koord: faseverschil', gen(H) {
        const lam = H.kies([4, 6, 8]), v = 0.40, dx = H.kies([3.0, 5.0, 7.0]); const dp = dx / lam;
        const fig = W.ux({ A: 2, T: lam / 100 / v, lam, t: 2.25 * lam / 100 / v, xmax: Math.ceil(2.25 * lam + 2), xstap: 0.5, xelke: 4, ystap: 0.5, yelke: 2, ymax: 3 });
        return { tekst: `Een transversale golf verplaatst zich met 0,40 m s⁻¹ naar rechts door een koord. Hiernaast zie je de stand van het koord op een bepaald moment.<br>Bereken het faseverschil tussen twee punten die ${H.f(dx, 2)} cm uit elkaar liggen.`, fig, antw: dp, dim: '-', sig: 2, marge: 0.04, punten: 3,
          valk: [[lam / dx, 'Δφ = Δ<i>x</i>/λ.']],
          uitleg: H.uitw([`Δ<i>x</i> = ${H.f(dx, 2)} cm`, '(<i>u</i>,<i>x</i>)-diagram'], 'Δφ', [`Aflezen: λ = ${lam},0 cm`, `Δφ = Δ<i>x</i>/λ = ${H.f(dx, 2)} / ${lam},0 = ${H.f(dp, 3)}`]) }; } },
    { id: 'c-koordu', titel: 'Golf in een koord: uitwijking van de bron', mogNeg: true, gen(H) {
        const lam = H.kies([4, 6, 8]), v = 0.40, A = H.kies([1.5, 2.0, 2.5]), t = H.kies([0.32, 0.45, 0.58, 0.66, 0.84]); const T = lam / 100 / v, u = A * Math.sin(PI2 * t / T);
        if (Math.abs(u) < 0.2 * A) return this.gen(H);
        return { tekst: `Een golf met een golflengte van ${lam},0 cm loopt met 0,40 m s⁻¹ door een koord. De bron trilt harmonisch met een amplitude van ${H.f(A, 2)} cm en begon op <i>t</i> = 0 s vanuit de evenwichtsstand omhoog.<br>Bereken de uitwijking van de bron op <i>t</i> = ${H.f(t, 2)} s. ${rad}`, antw: u / 100, dim: 'L', sig: 2, eenheid: 'cm', punten: 3,
          valk: [[A * Math.sin(PI2 * t / T * Math.PI / 180) / 100, 'Je rekenmachine stond op graden.']],
          uitleg: H.uitw([`λ = ${lam},0 cm, <i>v</i> = 0,40 m s⁻¹, <i>A</i> = ${H.f(A, 2)} cm`], `<i>u</i>(${H.f(t, 2)} s)`, [`<i>T</i> = λ/<i>v</i> = ${H.f(lam / 100, 2)} / 0,40 = ${H.f(T, 3)} s`, `<i>u</i> = ${H.f(A, 2)} × sin(2π × ${H.f(t, 2)} / ${H.f(T, 3)}) = ${H.f(u, 3)} cm`]) }; } },
    { id: 'c-resonantie', titel: 'Eigenfrequentie uit een resonantietabel', gen(H) {
        const m = H.kies([0.150, 0.200, 0.250]), f0 = H.kies([2.8, 3.1, 3.2, 3.5]); const fs = [1.5, 2.0, 2.5, 2.8, 3.1, 3.2, 3.3, 3.6, 4.0, 4.5].filter((x, i, a) => a.indexOf(x) === i);
        const amp = fs.map(f => 0.6 / Math.sqrt((1 - (f / f0) ** 2) ** 2 + (0.18 * f / f0) ** 2));
        const tab = `<table class="tab"><tr><th><i>f</i> (Hz)</th>${fs.map(f => `<td>${H.f(f, 2)}</td>`).join('')}</tr><tr><th><i>A</i> (cm)</th>${amp.map(a => `<td>${H.f(a, 2)}</td>`).join('')}</tr></table>`;
        const fe = fs[amp.indexOf(Math.max(...amp))], C = m * (PI2 * fe) ** 2;
        return { tekst: `Een massa van ${H.f(m * 1000, 3)} g hangt aan een veer. Een motortje laat de veer met verschillende frequenties op en neer gaan. Bij elke frequentie meet je de amplitude van de massa (tabel).<br>Bepaal met de tabel de veerconstante van de veer.`, fig: tab, antw: C, dim: 'C', sig: 2, eenheid: 'N m⁻¹', marge: 0.04, punten: 4,
          valk: [[m * PI2 * fe, 'Kwadrateer: <i>C</i> = <i>m</i>(2π<i>f</i>)².']],
          uitleg: H.uitw([`<i>m</i> = ${H.f(m, 3)} kg`, 'tabel amplitude tegen frequentie'], '<i>C</i>', [`De amplitude is het grootst bij ${H.f(fe, 2)} Hz: daar is resonantie, dus de eigenfrequentie is ${H.f(fe, 2)} Hz`, `<i>T</i> = 1/<i>f</i> = ${H.f(1 / fe, 3)} s`, `<i>C</i> = <i>m</i>(2π/<i>T</i>)² = ${H.f(m, 3)} × (2π × ${H.f(fe, 2)})² = ${H.f(C, 3)} N m⁻¹`]) }; } },
    { id: 'c-bekken', titel: 'Bekken: snelheid van de rand', gen(H) {
        const f = H.kies([310, 410, 520]), d = H.n(1.5, 3.5, 2); const v = PI2 * d.v / 2000 * f;
        return { tekst: `Een bekken van een drumstel trilt vooral met een frequentie van ${f} Hz. Met een videometing vind je een afstand van ${d.t} mm tussen de twee uiterste standen van de rand.<br>Bereken de snelheid waarmee de rand door de evenwichtsstand gaat.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', punten: 3,
          valk: [[PI2 * d.v / 1000 * f, 'De amplitude is de helft van de afstand tussen de uiterste standen.'], [PI2 * d.v / 2 * f, 'Reken de amplitude om naar m.']],
          uitleg: H.uitw([`<i>f</i> = ${f} Hz`, `uiterste standen ${d.t} mm uit elkaar`], '<i>v</i><sub>max</sub>', [`<i>A</i> = ${d.t} / 2 = ${H.f(d.v / 2, 2)} mm = ${H.f(d.v / 2000, 2)} m`, `<i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i> = 2π × ${H.f(d.v / 2000, 2)} × ${f} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'c-mier', titel: 'Robotmier: pootje als kwart golflengte', gen(H) {
        const l = H.n(0.20, 0.50, 2), f = H.int(50, 90) * 100; const v = f * 4 * l.v / 1000;
        return { tekst: `De pootjes van een robotmier zitten vast aan het lichaam en kunnen aan het andere uiteinde vrij bewegen. Het vrije deel van een pootje is ${l.t} mm lang. Het pootje gaat het sterkst trillen bij een geluid van ${f} Hz; dan staat er een staande golf in het pootje (de grondtoon).<br>Bereken de golfsnelheid in het pootje.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', punten: 3,
          valk: [[f * 2 * l.v / 1000, 'Vast aan het lichaam is een knoop, het vrije uiteinde een buik: <i>l</i> = ¼λ.'], [343, 'Gevraagd is de golfsnelheid in het pootje, niet in lucht.']],
          uitleg: H.uitw([`<i>l</i> = ${l.t} mm, <i>f</i> = ${f} Hz`], '<i>v</i>', ['Bij het lichaam een knoop, aan het uiteinde een buik: <i>l</i> = ¼λ', `λ = 4 × ${l.t} = ${H.f(4 * l.v, 2)} mm = ${H.f(4 * l.v / 1000, 2)} m`, `<i>v</i> = λ<i>f</i> = ${H.f(4 * l.v / 1000, 2)} × ${f} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'c-hoorn', titel: 'Lengte van een hoorn', gen(H) {
        const k = H.kies(['c', 'd', 'e', 'f', 'g']), n = H.kies([2, 3]), T = H.kies(['0', '20']); const f = W.TOON[k], v = W.VLUCHT[T], l = (2 * n - 1) * v / f / 4;
        return { tekst: `Op een hoorn (één open uiteinde) wordt een ${W.toonNaam(k)} geblazen. Dit is de ${n - 1}e boventoon. De temperatuur is ${W.graden(+T)}.<br>Bereken de lengte van de buis. Zoek de gegevens op in ${W.T15C} en ${W.T15A}.`, antw: l, dim: 'L', sig: 3, eenheid: 'm', punten: 3,
          valk: [[n * v / f / 2, 'Bij één open uiteinde: <i>l</i> = (2<i>n</i> − 1) · ¼λ.'], [(2 * n - 3) * v / f / 4, 'De ' + (n - 1) + 'e boventoon heeft <i>n</i> = ' + n + '.']],
          uitleg: H.uitw([`${W.toonNaam(k)}: ${H.f(f, 5)} Hz`, `<i>v</i> = ${v} m s⁻¹`, `<i>n</i> = ${n}`], '<i>l</i>', [`λ = ${v} / ${H.f(f, 5)} = ${H.f(v / f, 3)} m`, `<i>l</i> = (2 × ${n} − 1) × ¼ × ${H.f(v / f, 3)} = ${H.f(l, 3)} m`]) }; } }
  ]
};
W.schoon(window.OEFENSETS['v4h4-toets']);
})();
