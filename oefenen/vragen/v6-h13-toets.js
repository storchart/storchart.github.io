/* Individueel oefenen – VWO 6 · H13 Gravitatie · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder), naar de Toetsvoorbereiding en de Examentraining van Polaris H13.
   Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V6H13, { G, P, sci, k } = V;
const GG = '<i>G</i> = 6,674·10⁻¹¹ N m² kg⁻²';
const ME = P.Aarde.M, RA = P.Aarde.R;

window.OEFENSETS['v6h13-toets'] = V.schoon({
  type: 'toets',
  titel: 'Toets hoofdstuk 13 – Gravitatie',
  boek: 'Polaris vwo 6, hoofdstuk 13',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en BiNaS bij de hand.',
  delen: [
    { par: 'v6h13-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v6h13-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v6h13-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v6h13-4', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-iss', titel: 'Het ISS', gen(H) {
        const h = H.n(380, 430, 3), r = RA + h.v * 1e3, v = Math.sqrt(G * ME / r), T = 2 * Math.PI * r / v, sig = 3;
        return { tekst: `Het internationale ruimtestation ISS draait op ${h.t} km hoogte in een (bijna) cirkelvormige baan om de aarde.<br>Bereken de omlooptijd van het ISS. Gebruik BiNaS tabel 31.`, antw: T, dim: 't', sig, eenheid: 'min',
          uitleg: H.uitw([`<i>r</i> = 6,371·10⁶ + ${sci(h.v * 1e3, 3)} = ${sci(r, 4)} m`, '<i>M</i> = 5,972·10²⁴ kg', GG], '<i>T</i>', ['<i>F</i><sub>g</sub> = <i>F</i><sub>mpz</sub> → <i>v</i> = √(<i>GM</i>/<i>r</i>)', `<i>v</i> = √(6,674·10⁻¹¹ × 5,972·10²⁴ / ${sci(r, 4)}) = ${sci(v, 4)} m s⁻¹`, `<i>T</i> = 2π<i>r</i>/<i>v</i> = ${sci(T, 4)} s = ${H.f(T / 60, 3)} min`]),
          valk: [[2 * Math.PI * h.v * 1e3 / Math.sqrt(G * ME / (h.v * 1e3)), 'Tel de straal van de aarde bij de hoogte op.']] }; } },
    { id: 'c-supermaan', titel: 'Supermaan', gen(H) {
        const rp = H.n(356, 360, 3), ra = H.n(404, 407, 3), Fp = G * P.Maan.M * ME / (rp.v * 1e6) ** 2, Fa = G * P.Maan.M * ME / (ra.v * 1e6) ** 2, pct = (Fp - Fa) / Fa * 100, sig = 2;
        return { tekst: `De baan van de maan is een ellips. De afstand tussen de middelpunten van aarde en maan varieert van ${rp.t}·10³ km tot ${ra.t}·10³ km. Bij de kleinste afstand spreekt men van een ‘supermaan’.<br>Bereken hoeveel procent de gravitatiekracht tussen aarde en maan bij de kleinste afstand groter is dan bij de grootste afstand.`, antw: pct, dim: 'pct', sig, eenheid: '%', marge: 0.03,
          uitleg: H.uitw([`<i>r</i><sub>min</sub> = ${sci(rp.v * 1e6, 3)} m, <i>r</i><sub>max</sub> = ${sci(ra.v * 1e6, 3)} m`], 'verschil in %', [`<i>F</i><sub>g</sub> ∝ 1/<i>r</i>²: <i>F</i><sub>min afstand</sub>/<i>F</i><sub>max afstand</sub> = (${ra.t}/${rp.t})² = ${k(Fp / Fa, 3)}`, `(Of reken beide krachten uit: ${sci(Fp, 3)} N en ${sci(Fa, 3)} N.)`, `verschil: (${k(Fp / Fa, 3)} − 1) × 100% = ${k(pct, 1)}%`]),
          valk: [[(ra.v / rp.v - 1) * 100, 'De kracht is omgekeerd evenredig met het kwadraat van de afstand.'], [(Fp - Fa) / Fp * 100, 'Vergelijk met de kracht bij de grootste afstand.']] }; } },
    { id: 'c-planetoide', titel: 'Een maantje om een planetoïde', gen(H) {
        const r = H.n(15, 40, 2), Th = H.n(8.0, 20, 2), R = H.n(2.0, 5.0, 2), m = 60, v = 2 * Math.PI * r.v * 1e3 / (Th.v * 3600), M = v * v * r.v * 1e3 / G, g = G * M / (R.v * 1e3) ** 2, F = m * g, sig = 2;
        return { tekst: `Rond een bolvormige planetoïde met een straal van ${R.t} km draait een klein maantje in een cirkelbaan met een straal van ${r.t} km en een omlooptijd van ${Th.t} uur.<br>Bereken de gravitatiekracht die een astronaut van ${m} kg (inclusief pak) op het oppervlak van de planetoïde ondervindt.`, antw: F, dim: 'F', sig, eenheid: H.kies(['N', 'mN']),
          uitleg: H.uitw([`<i>r</i> = ${sci(r.v * 1e3, 2)} m, <i>T</i> = ${Th.t} h = ${sci(Th.v * 3600, 2)} s`, `<i>R</i> = ${sci(R.v * 1e3, 2)} m, <i>m</i> = ${m} kg`, GG], '<i>F</i><sub>g</sub> op de astronaut', [`<i>v</i> = 2π<i>r</i>/<i>T</i> = ${H.f(v, 3)} m s⁻¹`, `<i>F</i><sub>g</sub> = <i>F</i><sub>mpz</sub> → <i>M</i> = <i>v</i>²<i>r</i>/<i>G</i> = ${sci(M, 3)} kg`, `<i>F</i><sub>g</sub> = <i>GmM</i>/<i>R</i>² = 6,674·10⁻¹¹ × ${m} × ${sci(M, 3)} / (${sci(R.v * 1e3, 2)})² = ${H.f(F, 3)} N`]),
          valk: [[m * G * M / (r.v * 1e3) ** 2, 'Op het oppervlak is de afstand de straal van de planetoïde, niet de baanstraal van het maantje.'], [m * 9.81, 'Op de planetoïde is de valversnelling geen 9,81 m s⁻².']] }; } },
    { id: 'c-exoplaneet', titel: 'Exoplaneet bij een rode dwerg', gen(H) {
        const f = H.n(0.10, 0.50, 3), Td = H.n(5.0, 25, 3), M = f.v * V.MZON, T = Td.v * 86400, r = Math.cbrt(G * M * T * T / (4 * Math.PI ** 2)), v = 2 * Math.PI * r / T, sig = 2;
        return { tekst: `Een exoplaneet draait in ${Td.t} dagen om een rode dwerg met een massa van ${f.t} keer de massa van de zon.<br>Bereken de baansnelheid van de exoplaneet. Gebruik de derde wet van Kepler: <i>r</i>³/<i>T</i>² = <i>GM</i>/(4π²). Zoek de massa van de zon op in BiNaS tabel 32C.`, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
          uitleg: H.uitw([`<i>M</i> = ${f.t} × 1,9884·10³⁰ = ${sci(M, 3)} kg`, `<i>T</i> = ${sci(T, 3)} s`, GG], '<i>v</i>', [`<i>r</i> = ∛(<i>GMT</i>²/(4π²)) = ${sci(r, 3)} m`, `<i>v</i> = 2π<i>r</i>/<i>T</i> = 2π × ${sci(r, 3)} / ${sci(T, 3)} = ${sci(v, 3)} m s⁻¹`]),
          valk: [[2 * Math.PI * Math.sqrt(G * M * T * T / (4 * Math.PI ** 2)) / T, 'Neem de derdemachtswortel voor <i>r</i>.']] }; } },
    { id: 'c-zwartgat', titel: 'Het zwarte gat Sagittarius A*', gen(H) {
        const ld = H.n(4.5, 6.0, 2), Tj = H.n(14, 17, 3), r = ld.v * 86400 * V.C, T = Tj.v * V.JR, v = 2 * Math.PI * r / T, M = v * v * r / G, R = 2 * G * M / V.C ** 2, sig = 2;
        return { tekst: `De ster S2 draait om het zwarte gat in het centrum van de Melkweg. Neem aan dat de baan een cirkel is met een straal van ${ld.t} lichtdag; de omlooptijd is ${Tj.t} jaar (1 jaar = 3,156·10⁷ s).<br>Bereken de grootste straal die dit zwarte gat kan hebben. Licht kan niet ontsnappen als de ontsnappingssnelheid √(2<i>GM</i>/<i>R</i>) groter is dan <i>c</i>.`, antw: R, dim: 'L', sig, eenheid: H.kies(['m', 'km']),
          uitleg: H.uitw([`<i>r</i> = ${ld.t} × 2,998·10⁸ × 86 400 = ${sci(r, 3)} m`, `<i>T</i> = ${sci(T, 3)} s`], '<i>R</i><sub>max</sub>', [`<i>v</i> = 2π<i>r</i>/<i>T</i> = ${sci(v, 3)} m s⁻¹`, `<i>M</i> = <i>v</i>²<i>r</i>/<i>G</i> = ${sci(M, 3)} kg`, `<i>R</i> = 2<i>GM</i>/<i>c</i>² = 2 × 6,674·10⁻¹¹ × ${sci(M, 3)} / (2,998·10⁸)² = ${sci(R, 3)} m`]),
          valk: [[G * M / V.C ** 2, 'Uit √(2<i>GM</i>/<i>R</i>) = <i>c</i> volgt <i>R</i> = 2<i>GM</i>/<i>c</i>².']] }; } },
    { id: 'c-andromeda', titel: 'Melkweg en Andromeda', gen(H) {
        const wat = H.kies(['F', 't']), Mm = 7.5e11 * V.MZON, Ma = 3e11 * V.MZON, d = 25e21, F = G * Mm * Ma / d ** 2, vr = 275e3, t = d / vr / V.JR, sig = wat === 'F' ? 2 : 2;
        return wat === 'F' ? { tekst: 'De Melkweg heeft een massa van 7,5·10¹¹ zonmassa’s (BiNaS tabel 32D), de Andromedanevel 3·10¹¹ zonmassa’s; hun onderlinge afstand is 25·10²¹ m (BiNaS tabel 32E). Neem aan dat je beide stelsels als puntmassa’s mag behandelen.<br>Bereken de gravitatiekracht tussen beide sterrenstelsels.', antw: F, dim: 'F', sig: 1, eenheid: 'N', marge: 0.06,
          uitleg: H.uitw(['<i>m</i> = 7,5·10¹¹ × 1,9884·10³⁰ = 1,5·10⁴² kg', '<i>M</i> = 3·10¹¹ × 1,9884·10³⁰ = 6·10⁴¹ kg', '<i>r</i> = 25·10²¹ m'], '<i>F</i><sub>g</sub>', [`<i>F</i><sub>g</sub> = <i>GmM</i>/<i>r</i>² = 6,674·10⁻¹¹ × 1,5·10⁴² × 6·10⁴¹ / (25·10²¹)² = ${sci(F, 2)} N`]),
          valk: [[G * Mm * Ma / d, 'Vergeet het kwadraat van <i>r</i> niet.']] }
          : { tekst: 'De Andromedanevel staat op 25·10²¹ m van de Melkweg en komt met 275 km s⁻¹ op ons af (BiNaS tabel 32E). Neem aan dat die snelheid constant blijft.<br>Bereken over hoeveel jaar de twee sterrenstelsels botsen (1 jaar = 3,156·10⁷ s).', antw: t * V.JR, dim: 't', sig: 2, eenheid: 'jaar',
          uitleg: H.uitw(['<i>s</i> = 25·10²¹ m', '<i>v</i> = 275 km s⁻¹ = 2,75·10⁵ m s⁻¹'], '<i>t</i>', [`<i>t</i> = <i>s</i>/<i>v</i> = 25·10²¹ / 2,75·10⁵ = ${sci(t * V.JR, 3)} s`, `<i>t</i> = ${sci(t * V.JR, 3)} / 3,156·10⁷ = ${sci(t, 2)} jaar`]),
          valk: [[t * V.JR * 1000, 'Reken km s⁻¹ om naar m s⁻¹.']] }; } },
    { id: 'c-donker', titel: 'Donkere materie', gen(H) {
        const v = H.n(180, 260, 3), Rk = H.n(15, 25, 2), zicht = H.n(1.0, 4.0, 2), R = Rk.v * 1e3 * V.PC, M = v.v ** 2 * 1e6 * R / G, Mz = zicht.v * 1e10 * V.MZON, pct = (M - Mz) / M * 100, sig = 2;
        if (pct < 50) return this.gen(H);
        return { tekst: `Aan de rand van een sterrenstelsel, op ${Rk.t} kpc (1 pc = 3,086·10¹⁶ m) van het centrum, draaien sterren met ${v.t} km s⁻¹ in cirkelbanen om het centrum. Neem aan dat alle massa binnen die afstand als één puntmassa in het centrum werkt. De zichtbare materie (sterren en gas) heeft een massa van ${zicht.t}·10¹⁰ zonmassa’s.<br>Bereken hoeveel procent van de massa van het stelsel uit (onzichtbare) donkere materie bestaat.`, antw: pct, dim: 'pct', sig, eenheid: '%', marge: 0.03,
          uitleg: H.uitw([`<i>r</i> = ${Rk.t}·10³ × 3,086·10¹⁶ = ${sci(R, 3)} m`, `<i>v</i> = ${sci(v.v * 1e3, 3)} m s⁻¹`, `zichtbaar: ${zicht.t}·10¹⁰ × 1,9884·10³⁰ = ${sci(Mz, 3)} kg`], 'percentage donkere materie', ['<i>F</i><sub>g</sub> = <i>F</i><sub>mpz</sub> → <i>M</i> = <i>v</i>²<i>r</i>/<i>G</i>', `<i>M</i> = (${sci(v.v * 1e3, 3)})² × ${sci(R, 3)} / 6,674·10⁻¹¹ = ${sci(M, 3)} kg`, `donker: (${sci(M, 3)} − ${sci(Mz, 3)}) / ${sci(M, 3)} × 100% = ${k(pct, 1)}%`]),
          valk: [[100 - pct, 'Dat is het percentage zichtbare materie.']] }; } },
    { id: 'c-ontsnap', titel: 'Vanuit een baan ontsnappen', gen(H) {
        const h = H.n(300, 2000, 2), r = RA + h.v * 1e3, vb = Math.sqrt(G * ME / r), vo = Math.sqrt(2 * G * ME / r), dv = vo - vb, sig = 2;
        return { tekst: `Een ruimtesonde draait in een cirkelbaan op ${h.t} km hoogte om de aarde. Met een korte stoot van de motor (in de bewegingsrichting) wil men de sonde laten ontsnappen aan de aarde.<br>Bereken hoeveel de snelheid van de sonde daarvoor minstens moet toenemen. Gebruik BiNaS tabel 31.`, antw: dv, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']), marge: 0.03,
          uitleg: H.uitw([`<i>r</i> = ${sci(r, 4)} m`, '<i>M</i> = 5,972·10²⁴ kg', GG], 'Δ<i>v</i>', [`baansnelheid: <i>v</i> = √(<i>GM</i>/<i>r</i>) = ${sci(vb, 4)} m s⁻¹`, `ontsnappen op afstand <i>r</i>: ½<i>mv</i>² − <i>GmM</i>/<i>r</i> = 0 → <i>v</i> = √(2<i>GM</i>/<i>r</i>) = ${sci(vo, 4)} m s⁻¹`, `Δ<i>v</i> = ${sci(vo, 4)} − ${sci(vb, 4)} = ${sci(dv, 3)} m s⁻¹`]),
          valk: [[vo, 'Gevraagd is de toename van de snelheid; de sonde heeft al de baansnelheid.'], [Math.sqrt(2 * G * ME / RA) - vb, 'Op deze hoogte is de ontsnappingssnelheid kleiner dan aan het oppervlak: gebruik <i>r</i>.']] }; } }
  ]
});
})();
