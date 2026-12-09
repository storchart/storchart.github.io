/* Individueel oefenen – VWO 5 · H10 Magnetische velden · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder, naar Polaris Toets A en de toetsvoorbereiding).
   Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. Gebruikt window.V5H10. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const D = window.V5H10, MU0 = D.MU0, EL = D.EL, ME = D.ME, G = D.G;
window.OEFENSETS['v5h10-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 10 – Magnetische velden',
  boek: 'Polaris vwo 5, hoofdstuk 10',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en BiNaS bij de hand.',
  delen: [
    { par: 'v5h10-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h10-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h10-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h10-4', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-zeekabel-kracht', titel: 'Twee zeekabels', gen(H) {
        const I = H.n(800, 2000, 2), d = H.n(0.50, 3.0, 2), B = MU0 * I.v / (2 * Math.PI * d.v), F = B * I.v * 1.0;
        return { tekst: `Twee lange evenwijdige stroomkabels liggen ${d.t} m uit elkaar. Door elke kabel loopt ${I.t} A. Voor het veld rond een kabel geldt <i>B</i> = μ₀<i>I</i>/(2π<i>r</i>); zoek μ₀ op in BiNaS tabel 7A.<br>Bereken de kracht die de ene kabel per meter lengte op de andere uitoefent.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          uitleg: H.uitw([`<i>I</i> = ${I.t} A, <i>r</i> = ${d.t} m`, '<i>l</i> = 1,0 m'], '<i>F</i><sub>L</sub>', [`<i>B</i> van kabel 1 bij kabel 2: μ₀<i>I</i>/(2π<i>r</i>) = ${H.f(B, 3)} T`, `<i>F</i><sub>L</sub> = <i>BIl</i> = ${H.f(B, 3)} × ${I.t} × 1,0 = ${H.f(F, 3)} N`]) }; } },
    { id: 'c-veer', titel: 'Veldsterkte controleren met een veer', gen(H) {
        const m = H.n(50, 100, 2), u = H.n(5.0, 8.0, 2), I = H.n(2.0, 5.0, 2), l = H.n(5.0, 9.0, 2), du = H.n(0.040, 0.15, 2);
        const C = m.v * 1e-3 * G / (u.v * 1e-2), F = C * du.v * 1e-3, B = F / (I.v * l.v * 1e-2);
        return { tekst: `Een blokje met een geleider (massa ${m.t} g) hangt aan een veer en rekt die ${u.t} cm uit. Een horizontaal stuk geleider van ${l.t} cm ligt loodrecht op een homogeen magnetisch veld. Bij een stroom van ${I.t} A rekt de veer ${du.t} mm extra uit.<br>Bereken de magnetische inductie.`, antw: B, dim: 'Bm', sig: 2, eenheid: 'mT',
          uitleg: H.uitw([`<i>m</i> = ${H.f(m.v * 1e-3, 2)} kg, <i>u</i> = ${H.f(u.v * 1e-2, 2)} m, Δ<i>u</i> = ${H.f(du.v * 1e-3, 2)} m`, `<i>I</i> = ${I.t} A, <i>l</i> = ${H.f(l.v * 1e-2, 2)} m`], '<i>B</i>', [`<i>C</i> = <i>mg</i>/<i>u</i> = ${H.f(C, 3)} N m⁻¹`, `<i>F</i><sub>L</sub> = <i>C</i>·Δ<i>u</i> = ${H.f(F, 3)} N`, `<i>B</i> = <i>F</i><sub>L</sub>/(<i>Il</i>) = ${H.f(B, 3)} T`]) }; } },
    { id: 'c-elektron-spoel', titel: 'Elektron in het veld van een spoel', gen(H) {
        const N = H.kies([200, 300, 400, 500]), l = H.n(20, 40, 2), I = H.n(0.50, 2.0, 2), v = H.n(1.0, 8.0, 2), B = MU0 * N * I.v / (l.v * 1e-2), r = ME * v.v * 1e6 / (B * EL);
        return { tekst: `In een lange spoel (${N} windingen, ${l.t} cm lang, stroom ${I.t} A) beweegt een elektron met ${v.t}·10⁶ m s⁻¹ loodrecht op de veldlijnen. Er geldt <i>B</i> = μ₀<i>NI</i>/<i>l</i> en de lorentzkracht levert de middelpuntzoekende kracht <i>mv</i>²/<i>r</i>. Zoek de constanten op in BiNaS tabel 7A en 7B.<br>Bereken de straal van de cirkelbaan.`, antw: r, dim: 'L', sig: 2, eenheid: 'mm',
          uitleg: H.uitw([`<i>N</i> = ${N}, <i>l</i> = ${H.f(l.v * 1e-2, 2)} m, <i>I</i> = ${I.t} A`, `<i>v</i> = ${v.t}·10⁶ m s⁻¹`], '<i>r</i>', [`<i>B</i> = μ₀<i>NI</i>/<i>l</i> = ${H.f(B, 3)} T`, '<i>Bqv</i> = <i>mv</i>²/<i>r</i> → <i>r</i> = <i>mv</i>/(<i>Bq</i>)', `<i>r</i> = 9,109·10⁻³¹ × ${v.t}·10⁶ / (${H.f(B, 3)} × 1,602·10⁻¹⁹) = ${H.f(r, 3)} m`]) }; } },
    { id: 'c-uitschakelen', titel: 'Spoel in een spoel: stroom uitschakelen', gen(H) {
        const N1 = H.kies([400, 500, 800, 1000]), l = H.n(20, 40, 2), I = H.n(1.0, 4.0, 2), N2 = H.kies([50, 100, 200]), d = H.n(2.0, 4.0, 2), dt = H.n(5.0, 50, 2);
        const B = MU0 * N1 * I.v / (l.v * 1e-2), A = Math.PI * (d.v * 1e-2 / 2) ** 2, U = N2 * B * A / (dt.v * 1e-3);
        return { tekst: `In een lange spoel (${N1} windingen, ${l.t} cm lang) loopt ${I.t} A. Midden in die spoel zit een klein spoeltje van ${N2} windingen met een diameter van ${d.t} cm, met de windingen loodrecht op de veldlijnen. De stroom in de grote spoel wordt in ${dt.t} ms gelijkmatig uitgeschakeld. Gebruik <i>B</i> = μ₀<i>NI</i>/<i>l</i> en <i>U</i><sub>ind</sub> = <i>N</i>·ΔΦ/Δ<i>t</i>.<br>Bereken de gemiddelde inductiespanning over het kleine spoeltje.`, antw: U, dim: 'U', sig: 2, eenheid: 'mV',
          uitleg: H.uitw([`<i>N</i>₁ = ${N1}, <i>l</i> = ${H.f(l.v * 1e-2, 2)} m, <i>I</i> = ${I.t} A`, `<i>N</i>₂ = ${N2}, <i>r</i> = ${H.f(d.v * 1e-2 / 2, 2)} m, Δ<i>t</i> = ${H.f(dt.v * 1e-3, 2)} s`], '<i>U</i><sub>ind</sub>', [`<i>B</i> = μ₀<i>N</i>₁<i>I</i>/<i>l</i> = ${H.f(B, 3)} T`, `Φ = <i>B</i>·π<i>r</i>² = ${H.f(B * A, 3)} Wb → ΔΦ = ${H.f(B * A, 3)} Wb`, `<i>U</i> = <i>N</i>₂·ΔΦ/Δ<i>t</i> = ${H.f(U, 3)} V`]) }; } },
    { id: 'c-motor', titel: 'Elektromotor (toetsvoorbereiding 3)', gen(H) {
        const a = H.n(3.0, 6.0, 2), I = H.n(1.0, 4.0, 2), B = H.n(0.050, 0.15, 3), N = H.kies([20, 50, 100]), F = N * B.v * I.v * a.v * 1e-2;
        return { tekst: `Een elektromotor heeft een vierkante spoel van ${N} windingen met zijden van ${a.t} cm in een homogeen magnetisch veld van ${B.t} T. Er loopt ${I.t} A door de spoel. Zijde AB staat loodrecht op het veld.<br>Bereken de lorentzkracht op zijde AB.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          uitleg: H.uitw([`<i>N</i> = ${N}, <i>l</i> = ${H.f(a.v * 1e-2, 2)} m`, `<i>B</i> = ${B.t} T, <i>I</i> = ${I.t} A`], '<i>F</i><sub>L</sub>', [`één winding: <i>BIl</i> = ${H.f(B.v * I.v * a.v * 1e-2, 3)} N`, `<i>F</i><sub>L</sub> = ${N} × ${H.f(B.v * I.v * a.v * 1e-2, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'c-aardveld', titel: 'Aardveld meten met kompas en spoel', gen(H) {
        const N = H.kies([40, 60, 80]), l = H.n(20, 30, 2), I = H.n(0.040, 0.090, 2), Bs = MU0 * N * I.v / (l.v * 1e-2), Bh = H.n(1.6, 2.2, 2), a = Math.atan(Bs / (Bh.v * 1e-5)) * 180 / Math.PI;
        return { tekst: `Een kompas ligt in een horizontale spoel die loodrecht op de kompasnaald staat (${N} windingen, ${l.t} cm lang). De horizontale component van het aardveld is ${Bh.t}·10⁻⁵ T. Er loopt ${I.t} A door de spoel. Gebruik <i>B</i> = μ₀<i>NI</i>/<i>l</i>.<br>Bereken over hoeveel graden de kompasnaald draait.`, antw: a, dim: 'hoek', sig: 2, eenheid: '°',
          uitleg: H.uitw([`<i>N</i> = ${N}, <i>l</i> = ${H.f(l.v * 1e-2, 2)} m, <i>I</i> = ${I.t} A`, `<i>B</i><sub>aarde</sub> = ${Bh.t}·10⁻⁵ T`], 'α', [`<i>B</i><sub>spoel</sub> = μ₀<i>NI</i>/<i>l</i> = ${H.f(Bs, 3)} T`, `tan α = <i>B</i><sub>spoel</sub>/<i>B</i><sub>aarde</sub> = ${H.f(Bs / (Bh.v * 1e-5), 3)} → α = ${H.f(a, 3)}°`]) }; } }
  ]
};
})();
