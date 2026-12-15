/* Individueel oefenen – VWO 4 · H5 Radioactiviteit · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde opgaven
   naar Polaris Toets A (astaat, hafnium, stralingsvrij staal) en Toets B (schildklier, naaldbeschermer).
   Gebruikt window.H4H5 en window.V4H5. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, V = window.V4H5, BIN = V.BIN, TS = V.TS, fu = V.fu, LOG = V.LOG, nuc = K.nuc;
window.OEFENSETS['v4h5-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 5 – Radioactiviteit',
  boek: 'Polaris vwo 4, hoofdstuk 5',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en BiNaS bij de hand.',
  delen: [
    { par: 'v4h5-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h5-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h5-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h5-4', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h5-5', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-astaat', titel: 'Het zeldzaamste atoom', gen(H) {
        const g = H.n(20, 40, 2), N = g.v * 1e-3 / (219.0115 * V.U);
        return { tekst: `Alle astaat in de natuur weegt samen maar ongeveer ${g.t} gram. Neem aan dat dit allemaal At-219 is (atoommassa 219,011 u).<br>Bereken hoeveel astaatatomen er dan in de natuur voorkomen.`, antw: N, dim: '-', sig: 2,
          valk: [[g.v / (219.0115 * V.U), 'Reken gram om naar kg.'], [g.v * 1e-3 / (85 * V.U), 'Gebruik de atoommassa, niet het atoomnummer.']],
          uitleg: H.uitw([`<i>m</i> = ${g.t} g = ${H.f(g.v * 1e-3, 2)} kg`, 'atoommassa 219,011 u, 1 u = 1,66054·10⁻²⁷ kg'], '<i>N</i>', [`<i>m</i><sub>atoom</sub> = 219,011 × 1,66054·10⁻²⁷ = ${H.f(219.0115 * V.U, 4)} kg`, `<i>N</i> = ${H.f(g.v * 1e-3, 2)} / ${H.f(219.0115 * V.U, 4)} = ${H.f(N, 3)}`]) }; } },
    { id: 'c-hafnium', titel: 'Hafnium uit renium', punten: 3, gen(H) {
        const goed = `${nuc(184, 75, 'Re')} → ${K.ELEK} + ${nuc(184, 76, 'Os')}  en  ${nuc(184, 76, 'Os')} → ${K.ALFAD} + ${nuc(180, 74, 'W')}`;
        const echt = `${nuc(184, 75, 'Re')} → ${nuc(0, 1, 'e')} + ${nuc(184, 74, 'W')}  en  ${nuc(184, 74, 'W')} → ${K.ALFAD} + ${nuc(180, 72, 'Hf')}`;
        const o = [echt, goed, `${nuc(184, 75, 'Re')} → ${K.ELEK} + ${nuc(184, 76, 'Os')}  en  ${nuc(184, 76, 'Os')} → ${K.ALFAD} + ${nuc(180, 74, 'Hf')}`, `${nuc(184, 75, 'Re')} → ${nuc(0, 1, 'e')} + ${nuc(184, 74, 'W')}  en  ${nuc(184, 74, 'W')} → ${K.ALFAD} + ${nuc(182, 70, 'Yb')}`];
        return { mc: true, v: 'Renium-184 vervalt naar een radioactieve isotoop, die zelf door het uitzenden van een α-deeltje vervalt tot een stabiele isotoop van hafnium (<i>Z</i> = 72). Renium heeft <i>Z</i> = 75.<br><b>Welke twee vergelijkingen zijn goed?</b>', o,
          uitleg: 'Om van <i>Z</i> = 75 bij <i>Z</i> = 72 uit te komen met één α-verval (−2) moet de eerste stap <i>Z</i> met 1 verlagen: β⁺-verval (of K-vangst).<br>' + echt }; } },
    { id: 'c-staal', titel: 'Stralingsvrij staal', gen(H) {
        const A = H.n(0.30, 0.90, 2), jaar = H.int(2019, 2024), terug = jaar - 1964, A0 = A.v * 1e-6 / Math.pow(0.5, terug / 5.27);
        return { tekst: `Staal dat na de kernproeven is gemaakt, bevat kobalt-60 uit de lucht. In ${jaar} was de activiteit door Co-60 gemiddeld ${A.t} µBq per m³ lucht. Neem aan dat er na 1964 geen Co-60 meer in de lucht is gekomen.<br>Bereken de activiteit per m³ lucht in 1964 in mBq. Zoek de halveringstijd van Co-60 op in BiNaS tabel 25A.`, antw: A0, dim: 'Act', sig: 2, eenheid: 'mBq',
          valk: [[A.v * 1e-6 * Math.pow(0.5, terug / 5.27), 'Terug in de tijd was de activiteit groter.']],
          uitleg: H.uitw([`<i>A</i> = ${A.t} µBq (${jaar}), <i>t</i> = ${terug} jaar`, '<i>t</i>½ = 5,27 y (BiNaS 25A)'], '<i>A</i>₀ in 1964', [`<i>A</i>₀ = <i>A</i> / (½)<sup><i>t</i>/<i>t</i>½</sup> = ${A.t} / (½)<sup>${terug}/5,27</sup> = ${H.f(A0 * 1e6, 3)} µBq`, `= ${H.f(A0 * 1e3, 3)} mBq`]) }; } },
    { id: 'c-schildklier', titel: 'Jodium-123 voor de schildklier', gen(H) {
        const Ad = H.kies([6.0, 7.0, 8.0]), N = Ad * 1e6 * 13.2 * 3600 / Math.LN2;
        return { tekst: `Een patiënt krijgt jodium-123 ingespoten met een activiteit van ${H.f(Ad, 2)} MBq. Zoek de halveringstijd van I-123 op in BiNaS tabel 25A.<br>Bereken hoeveel radioactieve kernen de patiënt krijgt toegediend.`, antw: N, dim: '-', sig: 2,
          valk: [[Ad * 1e6 * 13.2 / Math.LN2, 'Reken de halveringstijd om naar seconden.'], [Math.LN2 * Ad * 1e6 / (13.2 * 3600), 'Je hebt de formule niet goed omgeschreven.']],
          uitleg: H.uitw([`<i>A</i> = ${H.f(Ad, 2)} MBq = ${H.f(Ad * 1e6, 2)} Bq`, '<i>t</i>½ = 13,2 h = 4,75·10⁴ s (BiNaS 25A)'], '<i>N</i>', [`<i>A</i> = (ln 2/<i>t</i>½)·<i>N</i> → <i>N</i> = <i>A</i>·<i>t</i>½ / ln 2`, `<i>N</i> = ${H.f(Ad * 1e6, 2)} × 4,752·10⁴ / 0,693 = ${H.f(N, 3)}`]) }; } },
    { id: 'c-naald', titel: 'Loden naaldbeschermer', gen(H) {
        const tegen = H.kies([99.0, 99.5, 99.8, 98.0]), dh = H.kies([0.30, 0.40]), door = 100 - tegen, x = LOG(door / 100) / LOG(0.5), d = x * dh;
        return { tekst: `Een verpleegkundige spuit technetium-99m in met een naald in een loden beschermer. De halveringsdikte van lood voor de γ-straling van Tc-99m is ${H.f(dh, 2)} mm.<br>Bereken hoe dik het lood moet zijn om ${fu(tegen, 1)}% van de γ-straling tegen te houden.`, antw: d * 1e-3, dim: 'L', sig: 2, eenheid: 'mm',
          valk: [[LOG(tegen / 100) / LOG(0.5) * dh * 1e-3, 'Vul voor <i>I</i> het doorgelaten percentage in.']],
          uitleg: H.uitw([`${fu(tegen, 1)}% tegengehouden → <i>I</i> = ${fu(door, 1)}%`, `<i>d</i>½ = ${H.f(dh, 2)} mm`], '<i>d</i>', [`${fu(door, 1)}/100 = (½)<sup><i>d</i>/<i>d</i>½</sup> → <i>d</i>/<i>d</i>½ = log ${fu(door / 100, 3)} / log 0,5 = ${fu(x, 3)}`, `<i>d</i> = ${fu(x, 3)} × ${H.f(dh, 2)} = ${H.f(d, 3)} mm`]) }; } },
    { id: 'c-voorraad', titel: 'Genoeg jodium voor vier patiënten?', gen(H) {
        const Ad = 7.0, n = 4; let som = 0; const reg = [];
        for (let k = 0; k < n; k++) { const t = 4 + k * 0.5, a = Ad / Math.pow(0.5, t / 13.2); som += a; reg.push(`patiënt ${k + 1}: ${fu(Ad, 1)} / (½)<sup>${fu(t, 1)}/13,2</sup> = ${fu(a, 2)} MBq`); }
        return { tekst: `Vier patiënten krijgen jodium-123 (<i>t</i>½ = 13,2 h). Elke patiënt moet op het moment van de scan nog 7,0 MBq hebben. De scans zijn om 13.00, 13.30, 14.00 en 14.30 uur. Alle doses komen uit één voorraad die om 9.00 uur wordt klaargezet.<br>Bereken welke activiteit de voorraad om 9.00 uur minstens moet hebben.`, antw: som * 1e6, dim: 'Act', sig: 2, eenheid: 'MBq',
          valk: [[n * Ad * 1e6, 'De jodium vervalt tussen 9.00 uur en de scan.']],
          uitleg: H.uitw(['4 patiënten, elk 7,0 MBq bij de scan', 'scans 4,0 h; 4,5 h; 5,0 h en 5,5 h na 9.00 uur'], '<i>A</i> van de voorraad om 9.00 uur', ['Nodig om 9.00 uur per patiënt: <i>A</i>₀ = <i>A</i> / (½)<sup><i>t</i>/<i>t</i>½</sup>'].concat(reg, [`totaal: ${fu(som, 1)} MBq`])) }; } }
  ]
};
})();
