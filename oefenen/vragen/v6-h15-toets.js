/* Individueel oefenen – VWO 6 · H15 Golven en deeltjes · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder), naar de Toetsvoorbereiding en de Examentraining van Polaris H15.
   Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V6H15, { HP, C, EL, ME, MP, A0, UIT, sci, k } = V;
const rad = x => x * Math.PI / 180, deg = x => x * 180 / Math.PI;
const HEIS = 'Volgens de onbepaaldheidsrelatie van Heisenberg geldt: Δ<i>x</i> · <i>m</i>Δ<i>v</i> ≥ <i>h</i>/(4π).';

window.OEFENSETS['v6h15-toets'] = V.schoon({
  type: 'toets',
  titel: 'Toets hoofdstuk 15 – Golven en deeltjes',
  boek: 'Polaris vwo 6, hoofdstuk 15',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en BiNaS bij de hand.',
  delen: [
    { par: 'v6h15-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v6h15-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v6h15-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v6h15-4', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-liniaal', titel: 'Tralie en liniaal', gen(H) {
        const l = 650, N = H.int(7, 12) * 10, d = 1e-3 / N, n = 5, L = 10;
        const s = n * l * 1e-9 / d; if (s > 0.5) return this.gen(H);
        const p0 = 43.2, x = Math.round(L * Math.tan(Math.asin(s)) * 10) / 10, a = Math.atan(x / L), dd = n * l * 1e-9 / Math.sin(a), Nn = 1e-3 / dd, sig = 2;
        return { tekst: `Een laser met een golflengte van ${l} nm schijnt loodrecht op een tralie. De loodrechte afstand tussen tralie en liniaal is ${L} cm. Het maximum van de nulde orde ligt bij ${k(p0, 1)} cm op de liniaal, het maximum van de vijfde orde bij ${k(p0 + x, 1)} cm.<br>Bereken het aantal lijnen per mm van de tralie.`, antw: Nn, dim: '-', sig, marge: 0.04,
          uitleg: H.uitw([`<i>x</i> = ${k(p0 + x, 1)} − ${k(p0, 1)} = ${k(x, 1)} cm, <i>ℓ</i> = ${L} cm`, `<i>n</i> = 5, λ = 650·10⁻⁹ m`], 'lijnen per mm', [`tan α = ${k(x, 1)}/${L} → α = ${k(deg(a), 1)}°`, `<i>d</i> = <i>n</i>λ/sin α = 5 × 650·10⁻⁹ / sin ${k(deg(a), 1)}° = ${sci(dd, 3)} m`, `aantal per mm = 1/<i>d</i> = ${H.f(Nn, 2)}`]),
          valk: [[Nn * 5, 'Gebruik de vijfde orde: <i>n</i> = 5.'], [1 / dd, 'Reken om naar lijnen per mm.']] }; } },
    { id: 'c-fotocel', titel: 'Fotocel met natriumlicht', gen(H) {
        const l = H.kies([570, 580, 589, 590]), m = 'cesium', Eu = UIT[m][1], Ef = HP * C / (l * 1e-9), Ek = Ef - Eu * EL, v = Math.sqrt(2 * Ek / ME), sig = 2;
        return { tekst: `Geel licht met een golflengte van ${l} nm valt op de kathode van een fotocel met een laagje ${m}. Zoek de uittree-energie op in BiNaS tabel 24. Er geldt <i>E</i><sub>k,max</sub> = <i>E</i><sub>f</sub> − <i>E</i><sub>u</sub>.<br>Bereken de maximale snelheid waarmee de elektronen de kathode verlaten.`, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
          uitleg: H.uitw([`λ = ${l}·10⁻⁹ m`, `<i>E</i><sub>u</sub> = ${k(Eu, 2)} eV (BiNaS 24)`, '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg'], '<i>v</i><sub>max</sub>', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${sci(Ef, 3)} J = ${k(Ef / EL, 2)} eV`, `<i>E</i><sub>k</sub> = ${k(Ef / EL, 2)} − ${k(Eu, 2)} = ${k(Ek / EL, 3)} eV = ${sci(Ek, 3)} J`, `<i>v</i> = √(2<i>E</i><sub>k</sub>/<i>m</i>) = ${sci(v, 3)} m s⁻¹`]),
          valk: [[Math.sqrt(2 * Ef / ME), 'Trek de uittree-energie af.']] }; } },
    { id: 'c-nikkel', titel: 'Diffractie aan nikkel', gen(H) {
        const U = H.n(50, 60, 3), a = H.n(45, 55, 2), l = HP / Math.sqrt(2 * ME * EL * U.v), d = l / Math.sin(rad(a.v)), sig = 3;
        return { tekst: `Bij een diffractie-experiment wordt een elektronenbundel versneld met een spanning van ${U.t} V en loodrecht op een plaatje nikkel geschoten. Voor de debrogliegolflengte geldt λ = <i>h</i>/√(2<i>meU</i>). Er treedt constructieve interferentie op als <i>d</i> sin α = <i>n</i>λ. Het eerste orde maximum ligt bij α = ${a.t}°.<br>Bereken de afstand <i>d</i> tussen de nikkelatomen.`, antw: d, dim: 'L', sig, eenheid: H.kies(['m', 'nm']),
          uitleg: H.uitw([`<i>U</i> = ${U.t} V, α = ${a.t}°, <i>n</i> = 1`, '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg, <i>e</i> = 1,602·10⁻¹⁹ C'], '<i>d</i>', [`λ = 6,626·10⁻³⁴ / √(2 × 9,109·10⁻³¹ × 1,602·10⁻¹⁹ × ${U.t}) = ${sci(l, 3)} m`, `<i>d</i> = λ/sin α = ${sci(l, 3)} / sin ${a.t}° = ${sci(d, 3)} m`]),
          valk: [[l * Math.sin(rad(a.v)), 'Deel λ door sin α.']] }; } },
    { id: 'c-atoom', titel: 'Atoomstructuur zichtbaar maken', gen(H) {
        const g = H.n(1.5, 4.0, 2), l = g.v * 1e-10, v = HP / (ME * l), U = 0.5 * ME * v * v / EL, sig = 2;
        return { tekst: `Een atoom heeft een diameter van ongeveer ${g.t}·10⁻¹⁰ m. Met een elektronenmicroscoop wil je de atoomstructuur zichtbaar maken. De golflengte van de elektronen mag daarvoor hoogstens de grootte van het atoom zijn.<br>Bereken de spanning waarmee de elektronen minimaal versneld moeten worden.`, antw: U, dim: 'U', sig, eenheid: 'V',
          uitleg: H.uitw([`λ = ${sci(l, 2)} m`, '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg'], '<i>U</i>', [`<i>v</i> = <i>h</i>/(<i>m</i>λ) = ${sci(v, 3)} m s⁻¹`, `<i>eU</i> = ½<i>mv</i>² → <i>U</i> = <i>mv</i>²/(2<i>e</i>) = ${sci(U, 3)} V`]),
          valk: [[ME * v * v / EL, 'Vergeet de ½ niet.']] }; } },
    { id: 'c-waterstof', titel: 'Onbepaaldheid in het waterstofatoom', gen(H) {
        const dx = 2 * A0, dv = HP / (4 * Math.PI * ME * dx), sig = 3;
        return { tekst: `Een elektron bevindt zich in de grondtoestand van het waterstofatoom. Neem aan dat de onbepaaldheid van de plaats gelijk is aan de diameter van het atoom; de straal (volgens Bohr) staat in BiNaS tabel 7A. ${HEIS}<br>Bereken de onbepaaldheid van de snelheid van het elektron.`, antw: dv, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
          uitleg: H.uitw(['<i>a</i>₀ = 5,292·10⁻¹¹ m → Δ<i>x</i> = 1,058·10⁻¹⁰ m', '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg'], 'Δ<i>v</i>', [`Δ<i>v</i> ≥ <i>h</i>/(4π<i>m</i>Δ<i>x</i>) = 6,626·10⁻³⁴ / (4π × 9,109·10⁻³¹ × 1,058·10⁻¹⁰) = ${sci(dv, 3)} m s⁻¹`]),
          valk: [[HP / (4 * Math.PI * ME * A0), 'De diameter is twee keer de straal.'], [HP / (ME * dx), 'Vergeet de 4π niet.']] }; } },
    { id: 'c-led', titel: 'Wit licht op een tralie', gen(H) {
        const N = H.kies([300, 400, 500, 600]), r = 1e-3 / N / 750e-9, n = Math.floor(r);
        if (r - n < 0.05 || n < 1) return this.gen(H);
        return { mc: true, v: `Wit licht (380–750 nm) valt loodrecht op een tralie met ${N} krassen per mm. Achter de tralie staat een heel breed scherm.<br><b>Tot en met welke orde is het spectrum nog volledig op het scherm te zien?</b>`,
          o: [...new Set([n, n + 1, n - 1 > 0 ? n - 1 : n + 2, Math.floor(1e-3 / N / 380e-9)])].map(x => 'Tot en met orde ' + x).slice(0, 4).concat(['Tot en met orde ' + (n + 3)]).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4),
          uitleg: `Het spectrum is volledig te zien als ook rood (750 nm) nog een maximum heeft: sin α = <i>n</i>λ/<i>d</i> ≤ 1. <i>d</i> = 1/${N} mm = ${sci(1e-3 / N, 3)} m, dus <i>n</i> ≤ <i>d</i>/λ = ${sci(1e-3 / N, 3)} / 750·10⁻⁹ = ${k(r, 2)}. Het spectrum van orde ${n} is nog volledig te zien.` }; } }
  ]
});
})();
