/* Individueel oefenen – VWO 6 · H14 Astrofysica · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder). Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const SB = 5.670e-8, KW = 2.90e-3, PZON = 3.83e26, RZON = 6.96e8, MZON = 1.989e30, AE = 1.496e11, LJ = 9.461e15, PC = 3.086e16, JR = 3.156e7, C = 3.00e8, U = 1.66054e-27;
const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
function sci(x, s) {
  if (x === 0) return '0';
  let e = Math.floor(Math.log10(Math.abs(x))); let m = Number((x / 10 ** e).toPrecision(s));
  if (Math.abs(m) >= 10) { m /= 10; e += 1 }
  if (e >= 3 || e <= -3) return m.toFixed(s - 1).replace('.', ',') + '·10' + String(e).split('').map(c => SUP[c]).join('');
  const d = Math.max(0, s - 1 - e); return (x).toFixed(d).replace('.', ',');
}
const k = (x, d) => x.toFixed(d).replace('.', ',');
window.OEFENSETS['v6h14-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 14 – Astrofysica',
  boek: 'Polaris vwo 6, hoofdstuk 14',
  intro: 'Je krijgt <b>12 vragen</b>: van elke paragraaf een leg-uitvraag en een lastige rekenvraag, en daarna 4 gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en Binas bij de hand.',
  delen: [
    { par: 'v6h14-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v6h14-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v6h14-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v6h14-4', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-ster-aarde', titel: 'Van planckkromme naar intensiteit op aarde', gen(H) {
        const l = H.n(250, 900, 3), f = H.n(1.2, 40, 2), d = H.n(8.0, 600, 2), T = KW / (l.v * 1e-9), R = f.v * RZON, P = SB * 4 * Math.PI * R * R * T ** 4, r = d.v * LJ, I = P / (4 * Math.PI * r * r), sig = 2;
        return { tekst: `De planckkromme van een ster heeft zijn top bij ${l.t} nm. De straal van de ster is ${f.t} <i>R</i><sub>zon</sub> en de afstand tot de aarde is ${d.t} lichtjaar. (<i>k</i><sub>W</sub> = 2,90·10⁻³ m K, σ = 5,670·10⁻⁸ W m⁻² K⁻⁴, <i>R</i><sub>zon</sub> = 6,96·10⁸ m, 1 lichtjaar = 9,461·10¹⁵ m)<br>Bereken de intensiteit van de straling van deze ster aan de rand van de dampkring.`, antw: I, dim: 'I', sig, eenheid: 'W m⁻²',
          uitleg: H.uitw([`λ<sub>max</sub> = ${H.f(l.v * 1e-9, 3)} m`, `<i>R</i> = ${H.f(R, 3)} m, <i>r</i> = ${H.f(r, 3)} m`], '<i>I</i>', [`Wien: <i>T</i> = 2,90·10⁻³ / ${H.f(l.v * 1e-9, 3)} = ${sci(T, 3)} K`, `<i>P</i> = σ·4π<i>R</i>²·<i>T</i>⁴ = ${H.f(P, 3)} W`, `<i>I</i> = <i>P</i>/(4π<i>r</i>²) = ${H.f(I, 3)} W m⁻²`]) }; } },
    { id: 'c-hubble', titel: 'Afstand van een sterrenstelsel', gen(H) {
        const h = H.n(67, 74, 2), v = H.n(2000, 15000, 2).v, dl = Number((656.28 * v * 1e3 / C).toFixed(1)), vv = dl / 656.28 * C, H0 = h.v * 1e3 / (1e6 * PC), s = vv / H0, sig = 2;
        return { tekst: `In het spectrum van een sterrenstelsel meet je de Hα-lijn van waterstof bij ${k(656.28 + dl, 2)} nm; in rust is dat 656,28 nm. De hubbleconstante is ${h.t} km s⁻¹ Mpc⁻¹. (<i>c</i> = 3,00·10⁸ m s⁻¹, 1 pc = 3,086·10¹⁶ m, 1 lichtjaar = 9,461·10¹⁵ m)<br>Bereken de afstand tot het sterrenstelsel.`, antw: s, dim: 'L', sig, eenheid: 'lichtjaar',
          uitleg: H.uitw([`Δλ = ${k(dl, 2)} nm`, `<i>H</i><sub>0</sub> = ${h.t} km s⁻¹ Mpc⁻¹`], '<i>s</i> in lichtjaar', [`<i>v</i> = (Δλ/λ)·<i>c</i> = ${k(dl, 2)} / 656,28 × 3,00·10⁸ = ${H.f(vv, 3)} m s⁻¹`, `<i>H</i><sub>0</sub> = ${H.f(h.v * 1e3, 2)} / 3,086·10²² = ${H.f(H0, 3)} s⁻¹`, `<i>s</i> = <i>v</i>/<i>H</i><sub>0</sub> = ${H.f(s, 3)} m = ${H.f(s / LJ, 3)} lichtjaar`]) }; } },
    { id: 'c-levensduur', titel: 'Levensduur van een hoofdreeksster', gen(H) {
        const p = H.n(2.0, 50, 2), m = H.n(1.2, 4.0, 2), dm = 0.026501, mr = 4 * 1.007825;
        const mH = 0.10 * 0.70 * m.v * MZON, Ekg = dm / mr * C * C, E = mH * Ekg, t = E / (p.v * PZON), sig = 2;
        return { tekst: `Een hoofdreeksster heeft een massa van ${m.t} <i>M</i><sub>zon</sub> en een vermogen van ${p.t} <i>P</i><sub>zon</sub>. De ster bestaat voor 70% uit waterstof, waarvan 10% in de kern fuseert volgens 4 ¹H → ⁴He + 2 e⁺. Bij één reactie is het massadefect 0,026501 u; de massa van vier waterstofatomen is 4,031300 u. (<i>M</i><sub>zon</sub> = 1,989·10³⁰ kg, <i>P</i><sub>zon</sub> = 3,83·10²⁶ W, <i>c</i> = 3,00·10⁸ m s⁻¹, 1 jaar = 3,156·10⁷ s)<br>Bereken hoe lang de ster op de hoofdreeks blijft.`, antw: t, dim: 't', sig, eenheid: 'jaar',
          uitleg: H.uitw([`<i>m</i><sub>H, fusie</sub> = 0,10 × 0,70 × ${m.t} × 1,989·10³⁰ = ${H.f(mH, 3)} kg`, `<i>P</i> = ${H.f(p.v * PZON, 3)} W`], '<i>t</i> in jaar', [`Per kg waterstof wordt een fractie 0,026501/4,031300 = ${H.f(dm / mr, 3)} van de massa omgezet`, `<i>E</i> = Δ<i>m</i>·<i>c</i>² = ${H.f(dm / mr, 3)} × ${H.f(mH, 3)} × (3,00·10⁸)² = ${H.f(E, 3)} J`, `<i>t</i> = <i>E</i>/<i>P</i> = ${H.f(E / (p.v * PZON), 3)} s = ${H.f(t / JR, 3)} jaar`]) }; } },
    { id: 'c-straal', titel: 'Straal van een ster uit metingen op aarde', gen(H) {
        const T = H.n(3.5, 30, 2), I = H.n(1.0, 9.9, 2), ie = H.int(-11, -8), d = H.n(5.0, 500, 2), Iv = I.v * 10 ** ie, r = d.v * PC, P = Iv * 4 * Math.PI * r * r, R = Math.sqrt(P / (SB * 4 * Math.PI * (T.v * 1e3) ** 4)), sig = 2;
        return { tekst: `Van een ster meet je op aarde een intensiteit van ${I.t}·10${String(ie).split('').map(c => SUP[c]).join('')} W m⁻². De ster staat op ${d.t} pc en heeft een effectieve temperatuur van ${T.t}·10³ K. (1 pc = 3,086·10¹⁶ m, σ = 5,670·10⁻⁸ W m⁻² K⁻⁴, <i>R</i><sub>zon</sub> = 6,96·10⁸ m)<br>Bereken de straal van de ster in <i>R</i><sub>zon</sub>.`, antw: R, dim: 'L', sig, eenheid: 'R☉',
          uitleg: H.uitw([`<i>I</i> = ${sci(Iv, 2)} W m⁻²`, `<i>r</i> = ${H.f(r, 3)} m`, `<i>T</i> = ${H.f(T.v * 1e3, 2)} K`], '<i>R</i>/<i>R</i><sub>zon</sub>', [`<i>P</i> = <i>I</i>·4π<i>r</i>² = ${H.f(P, 3)} W`, `<i>R</i> = √(<i>P</i>/(4πσ<i>T</i>⁴)) = ${H.f(R, 3)} m`, `<i>R</i>/<i>R</i><sub>zon</sub> = ${H.f(R / RZON, 3)}`]) }; } },
    { id: 'c-exoplaneet', titel: 'Temperatuur van een exoplaneet', gen(H) {
        const T = H.n(3.0, 9.0, 2), f = H.n(0.15, 2.0, 2), d = H.n(0.03, 1.5, 2), R = f.v * RZON, P = SB * 4 * Math.PI * R * R * (T.v * 1e3) ** 4, I = P / (4 * Math.PI * (d.v * AE) ** 2), Tp = (I / (4 * SB)) ** 0.25, sig = 2;
        return { tekst: `Een exoplaneet draait op ${d.t} AE om een ster met een effectieve temperatuur van ${T.t}·10³ K en een straal van ${f.t} <i>R</i><sub>zon</sub>. De planeet absorbeert alle opvallende straling en straalt die vanuit haar hele oppervlak weer uit als zwarte straler. (σ = 5,670·10⁻⁸ W m⁻² K⁻⁴, <i>R</i><sub>zon</sub> = 6,96·10⁸ m, 1 AE = 1,496·10¹¹ m)<br>Bereken de temperatuur van de planeet.`, antw: Tp, dim: 'temp', sig, eenheid: 'K',
          uitleg: H.uitw([`<i>T</i><sub>ster</sub> = ${H.f(T.v * 1e3, 2)} K, <i>R</i> = ${H.f(R, 3)} m`, `<i>r</i> = ${H.f(d.v * AE, 3)} m`], '<i>T</i><sub>planeet</sub>', [`<i>P</i><sub>ster</sub> = σ·4π<i>R</i>²·<i>T</i>⁴ = ${H.f(P, 3)} W`, `<i>I</i> = <i>P</i>/(4π<i>r</i>²) = ${H.f(I, 3)} W m⁻²`, 'Opgevangen <i>I</i>·π<i>R</i><sub>p</sub>² = uitgestraald σ·4π<i>R</i><sub>p</sub>²·<i>T</i>⁴', `<i>T</i> = ⁴√(<i>I</i>/(4σ)) = ${H.f(Tp, 3)} K`]) }; } },
    { id: 'c-centrale-ster', titel: 'Centrale ster van een planetaire nevel', gen(H) {
        const l = H.n(20, 60, 2), p = H.n(50, 900, 2), T = KW / (l.v * 1e-9), P = p.v * PZON, R = Math.sqrt(P / (SB * 4 * Math.PI * T ** 4)), sig = 2;
        return { tekst: `De centrale ster van een planetaire nevel heeft de top van zijn planckkromme bij ${l.t} nm en een vermogen van ${p.t} <i>P</i><sub>zon</sub>. (<i>k</i><sub>W</sub> = 2,90·10⁻³ m K, σ = 5,670·10⁻⁸ W m⁻² K⁻⁴, <i>P</i><sub>zon</sub> = 3,83·10²⁶ W, <i>R</i><sub>zon</sub> = 6,96·10⁸ m)<br>Bereken de straal van de ster in <i>R</i><sub>zon</sub>.`, antw: R, dim: 'L', sig, eenheid: 'R☉',
          uitleg: H.uitw([`λ<sub>max</sub> = ${H.f(l.v * 1e-9, 2)} m`, `<i>P</i> = ${H.f(P, 3)} W`], '<i>R</i>/<i>R</i><sub>zon</sub>', [`<i>T</i> = 2,90·10⁻³ / ${H.f(l.v * 1e-9, 2)} = ${sci(T, 3)} K`, `<i>R</i> = √(<i>P</i>/(4πσ<i>T</i>⁴)) = ${H.f(R, 3)} m`, `<i>R</i>/<i>R</i><sub>zon</sub> = ${H.f(R / RZON, 3)}`]) }; } }
  ]
};
})();
