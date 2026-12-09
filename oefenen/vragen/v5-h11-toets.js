/* Individueel oefenen – VWO 5 · H11 Atoomfysica · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder, naar Polaris Toets A en de toetsvoorbereiding).
   Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. Gebruikt window.V5H11. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const D = window.V5H11, C = D.C, HP = D.HP, EL = D.EL, KW = D.KW, T7A = D.T7A;
const ZOEK = `Zoek de constanten op in ${T7A}.`;
window.OEFENSETS['v5h11-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 11 – Atoomfysica',
  boek: 'Polaris vwo 5, hoofdstuk 11',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en BiNaS bij de hand.',
  delen: [
    { par: 'v5h11-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h11-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h11-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h11-4', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-ster', titel: 'Oppervlaktetemperatuur van een ster (toets A, Kelt-9)', gen(H) {
        const l = H.n(250, 420, 3), T = KW / (l.v * 1e-9);
        return { tekst: `De planckkromme van de straling van een ster heeft een piek bij ${l.t} nm. ${ZOEK}<br>Bereken de oppervlaktetemperatuur van de ster.`, antw: T, dim: 'temp', sig: 3, eenheid: 'K',
          uitleg: H.uitw([`λ<sub>max</sub> = ${l.t} nm = ${H.f(l.v * 1e-9, 3)} m`, '<i>k</i><sub>W</sub> = 2,898·10⁻³ m K'], '<i>T</i>', [`λ<sub>max</sub>·<i>T</i> = <i>k</i><sub>W</sub> → <i>T</i> = <i>k</i><sub>W</sub>/λ<sub>max</sub>`, `<i>T</i> = 2,898·10⁻³ / ${H.f(l.v * 1e-9, 3)} = ${H.f(T, 4)} K`]) }; } },
    { id: 'c-pizza', titel: 'Infraroodthermometer (toetsvoorbereiding 1)', gen(H) {
        const tc = H.kies([250, 300, 350, 400, 450]), T = tc + 273, l = KW / T, f = C / l;
        return { tekst: `Een pizzasteen moet ongeveer ${tc} °C zijn. Met een infraroodthermometer controleer je de temperatuur. ${ZOEK}<br>Bereken de frequentie van de straling met de hoogste intensiteit die de steen uitzendt.`, antw: f, dim: 'f', sig: 3, eenheid: 'Hz',
          uitleg: H.uitw([`<i>T</i> = ${tc} + 273 = ${T} K`], '<i>f</i><sub>max</sub>', [`λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i> = 2,898·10⁻³ / ${T} = ${H.f(l, 4)} m`, `<i>f</i> = <i>c</i>/λ<sub>max</sub> = 2,998·10⁸ / ${H.f(l, 4)} = ${H.f(f, 4)} Hz`]) }; } },
    { id: 'c-n2', titel: 'Ionisatie van N₂ (toets A)', gen(H) {
        const l = H.n(70.00, 90.00, 4), E = HP * C / (l.v * 1e-9) / EL;
        return { tekst: `Een N₂-molecuul kan ioniseren door uv-licht van ${l.t} nm te absorberen. ${ZOEK}<br>Bereken de energie van zo'n foton in eV.`, antw: E * EL, dim: 'E', sig: 4, eenheid: 'eV',
          uitleg: H.uitw([`λ = ${l.t} nm = ${H.f(l.v * 1e-9, 4)} m`], '<i>E</i><sub>f</sub> in eV', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = 6,62607·10⁻³⁴ × 2,99792·10⁸ / ${H.f(l.v * 1e-9, 4)} = ${H.f(E * EL, 5)} J`, `${H.f(E * EL, 5)} / 1,60218·10⁻¹⁹ = ${H.f(E, 5)} eV`]) }; } },
    { id: 'c-natrium-ir', titel: 'Overgang in natrium (toets A, natrium)', gen(H) {
        const o = H.kies([{ a: -3.036, b: -1.947 }, { a: -3.036, b: -1.523 }, { a: -3.036, b: -1.386 }, { a: -1.947, b: -1.386 }]), dE = o.b - o.a, l = HP * C / (dE * EL);
        const s = x => String(x).replace('.', ',').replace('-', '−');
        return { tekst: `In een vereenvoudigd energieniveauschema van natrium (zie hieronder) heeft de grondtoestand een energie van −5,139 eV. Een elektron maakt door absorptie van een foton de overgang van het niveau ${s(o.a)} eV naar het niveau ${s(o.b)} eV. ${ZOEK}<br>Bereken de golflengte van het foton.`,
          fig: D.svgNiveaus([{ E: -5.139 }, { E: o.a }, { E: o.b }, { E: 0, t: '0' }], [{ van: o.a, naar: o.b, x: 0.5 }], { hoog: 240 }),
          antw: l, dim: 'L', sig: 3, eenheid: 'nm',
          uitleg: H.uitw([`<i>E</i><sub>1</sub> = ${s(o.a)} eV, <i>E</i><sub>2</sub> = ${s(o.b)} eV`], 'λ', [`<i>E</i><sub>f</sub> = |${s(o.b)} − (${s(o.a)})| = ${H.f(dE, 4)} eV = ${H.f(dE * EL, 4)} J`, `λ = <i>hc</i>/<i>E</i><sub>f</sub> = ${H.f(l, 4)} m (infrarood)`]) }; } },
    { id: 'c-fotonen', titel: 'Even veel fotonen? (toets A, Kelt-9b)', gen(H) {
        const l1 = H.n(500, 650, 3), l2 = H.n(700, 950, 3), I1 = H.n(20, 30, 2), I2 = I1.v * l1.v / l2.v, r = 1;
        const vraagI = H.r(0, 1) < 0.5;
        if (vraagI) return { tekst: `In de planckkromme van een planeet is <i>I</i>/Δλ bij ${l1.t} nm gelijk aan ${I1.t} kW m⁻² nm⁻¹. Bij ${l2.t} nm worden per seconde (in een even breed golflengtegebied) evenveel fotonen uitgezonden.<br>Bereken <i>I</i>/Δλ bij ${l2.t} nm in kW m⁻² nm⁻¹.`, antw: I2, dim: '-', sig: 2, marge: 0.02,
          uitleg: H.uitw([`λ₁ = ${l1.t} nm, <i>I</i>₁/Δλ = ${I1.t} kW m⁻² nm⁻¹`, `λ₂ = ${l2.t} nm`], '<i>I</i>₂/Δλ', ['aantal fotonen ∝ <i>I</i>/<i>E</i><sub>f</sub> = <i>I</i>λ/(<i>hc</i>), dus gelijk aantal ↔ <i>I</i>₁λ₁ = <i>I</i>₂λ₂', `<i>I</i>₂ = ${I1.t} × ${l1.t} / ${l2.t} = ${H.f(I2, 3)} kW m⁻² nm⁻¹`]) };
        const I2b = H.n(I1.v * 0.6, I1.v * 1.2, 2), q = (I2b.v * l2.v) / (I1.v * l1.v);
        return { tekst: `In de planckkromme van een planeet is <i>I</i>/Δλ bij ${l1.t} nm gelijk aan ${I1.t} kW m⁻² nm⁻¹ en bij ${l2.t} nm ${I2b.t} kW m⁻² nm⁻¹.<br>Bereken hoeveel keer zo veel fotonen er per seconde (per nm golflengte) bij ${l2.t} nm worden uitgezonden als bij ${l1.t} nm.`, antw: q, dim: '-', sig: 2, marge: 0.02,
          uitleg: H.uitw([`λ₁ = ${l1.t} nm, <i>I</i>₁ = ${I1.t}`, `λ₂ = ${l2.t} nm, <i>I</i>₂ = ${I2b.t}`], '<i>N</i>₂/<i>N</i>₁', ['<i>N</i> = <i>P</i>/<i>E</i><sub>f</sub> = <i>P</i>λ/(<i>hc</i>), dus <i>N</i> ∝ <i>I</i>·λ', `<i>N</i>₂/<i>N</i>₁ = (${I2b.t} × ${l2.t}) / (${I1.t} × ${l1.t}) = ${H.f(q, 3)}`]) }; } },
    { id: 'c-laser-co2', titel: 'CO₂-laser (toetsvoorbereiding 3)', gen(H) {
        const l = H.n(9.0, 11, 2), P = H.n(1.0, 20, 2), E = HP * C / (l.v * 1e-6), N = P.v * 1e3 / E;
        return { tekst: `Een CO₂-laser zendt infrarode straling uit met een golflengte van ${l.t} µm en heeft een vermogen van ${P.t} kW. ${ZOEK}<br>Bereken hoeveel fotonen de laser per seconde uitzendt.`, antw: N, dim: 'H', sig: 2, eenheid: 's⁻¹',
          uitleg: H.uitw([`λ = ${l.t} µm = ${H.f(l.v * 1e-6, 2)} m`, `<i>P</i> = ${H.f(P.v * 1e3, 2)} W`], '<i>N</i> per seconde', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${H.f(E, 3)} J`, `<i>N</i> = <i>P</i>/<i>E</i><sub>f</sub> = ${H.f(P.v * 1e3, 2)} / ${H.f(E, 3)} = ${H.f(N, 3)} per seconde`]) }; } },
    { id: 'c-balmer', titel: 'Waterstoflijn en soort straling', punten: 3, gen(H) {
        const m = H.int(3, 6), n = H.kies([1, 2, 3].filter(x => x < m)), E = D.HBOEK[m - 1] - D.HBOEK[n - 1], l = HP * C / (E * EL);
        return { mc: true, v: `Een waterstofatoom valt terug van <i>n</i> = ${m} naar <i>n</i> = ${n} (gebruik het energieniveauschema; zoek de constanten op in ${T7A} en zo nodig BiNaS 19B).<br><b>Tot welke soort straling behoort het uitgezonden foton?</b>`, fig: D.svgWaterstof([], false, 6), o: D.soortOpties(D.soortVan(l)),
          uitleg: `<i>E</i><sub>f</sub> = ${D.g4(D.HBOEK[m - 1])} − ${D.g4(D.HBOEK[n - 1])} = ${D.g4(E)} eV = ${H.f(E * EL, 4)} J. λ = <i>hc</i>/<i>E</i><sub>f</sub> = ${H.f(l * 1e9, 4)} nm: <b>${D.soortVan(l)}</b>.` }; } }
  ]
};
})();
