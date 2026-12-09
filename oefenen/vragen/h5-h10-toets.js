/* Individueel oefenen – HAVO 5 · H10 Straling en het menselijk lichaam · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder, naar Polaris Toets A: bij de tandarts, koper-67). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, D = window.H5H10;
const { HP, C, EV } = D;
window.OEFENSETS['h5h10-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 10 – Straling en het menselijk lichaam',
  boek: 'Polaris havo 5, hoofdstuk 10',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en BiNaS bij de hand.',
  delen: [
    { par: 'h5h10-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h5h10-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h5h10-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h5h10-4', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h5h10-5', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-tand-lam', titel: 'Bij de tandarts: golflengte van röntgenstraling', punten: 3, gen(H) {
        const f = H.n(0.50, 3.0, 2), lam = C / (f.v * 1e19);
        return { tekst: `Een tandarts maakt een röntgenfoto met straling met een frequentie van ${f.t}·10¹⁹ Hz.<br>Bereken de golflengte van deze straling in picometer.`, antw: lam, dim: 'L', sig: 2, eenheid: 'pm',
          uitleg: H.uitw([`<i>f</i> = ${f.t}·10¹⁹ Hz`, '<i>c</i> = 2,998·10⁸ m s⁻¹ (BiNaS 7A)'], 'λ in pm', [`λ = <i>c</i>/<i>f</i> = 2,998·10⁸ / ${f.t}·10¹⁹ = ${H.f(lam, 3)} m`, `= ${H.f(lam * 1e12, 3)} pm`]) }; } },
    { id: 'c-tand-E', titel: 'Bij de tandarts: fotonenergie in keV', punten: 3, gen(H) {
        const f = H.n(0.50, 3.0, 2), E = HP * f.v * 1e19;
        return { tekst: `Röntgenstraling voor een foto van het gebit heeft een frequentie van ${f.t}·10¹⁹ Hz.<br>Bereken de energie van de fotonen in keV.`, antw: E, dim: 'E', sig: 2, eenheid: 'keV',
          valk: [[E / 1000, 'Reken J eerst om naar eV en dan naar keV.']],
          uitleg: H.uitw([`<i>f</i> = ${f.t}·10¹⁹ Hz`, '<i>h</i> en 1 eV uit BiNaS 7A'], '<i>E</i><sub>f</sub> in keV', [`<i>E</i><sub>f</sub> = <i>hf</i> = 6,626·10⁻³⁴ × ${f.t}·10¹⁹ = ${H.f(E, 3)} J`, `= ${H.f(E, 3)} / 1,602·10⁻¹⁹ = ${H.f(E / EV, 3)} eV = ${H.f(E / EV / 1000, 3)} keV`]) }; } },
    { id: 'c-tand-contrast', titel: 'Bij de tandarts: verschil in absorptie', punten: 4, gen(H) {
        const p = H.kies([[0.24, 0.16, 1.92], [0.30, 0.20, 1.80], [0.25, 0.20, 2.00]]), nA = p[2] / p[0], nB = p[2] / p[1], IA = 100 * 0.5 ** nA, IB = 100 * 0.5 ** nB, ver = IA - IB;
        return { tekst: `De halveringsdikte voor de gebruikte röntgenstraling is ${H.f(p[0], 2)} mm voor glazuur en ${H.f(p[1], 2)} mm voor tandbeen. Een tand is ${H.f(p[2], 3)} mm dik.<br>Bereken hoeveel procent van de röntgenstraling het ene weefsel méér absorbeert dan het andere (bij dezelfde dikte).`, antw: ver, dim: 'pct', sig: 2, eenheid: '%',
          uitleg: H.uitw([`<i>d</i> = ${H.f(p[2], 3)} mm`, `<i>d</i>½: glazuur ${H.f(p[0], 2)} mm, tandbeen ${H.f(p[1], 2)} mm`], 'verschil in absorptie', [`glazuur: <i>n</i> = ${K.g(nA)} → doorgelaten 100 × (½)<sup>${K.g(nA)}</sup> = ${H.f(IA, 3)}%`, `tandbeen: <i>n</i> = ${K.g(nB)} → doorgelaten ${H.f(IB, 3)}%`, `tandbeen absorbeert ${H.f(IA, 3)} − ${H.f(IB, 3)} = ${H.f(ver, 3)}% meer`]) }; } },
    { id: 'c-opnames', titel: 'Hoeveel opnames binnen de dosislimiet?', punten: 2, gen(H) {
        const d = H.kies([0.010, 0.012, 0.016, 0.020, 0.025, 0.040]), n = Math.floor(1 / d + 1e-9);
        return { tekst: `Bij één röntgenopname in je mond ontvang je gemiddeld een dosis van ${H.f(d, 2)} mSv.<br>Bereken hoeveel van deze opnames je per jaar maximaal mag krijgen zonder de dosislimiet voor leden van de bevolking te overschrijden.`, antw: n, dim: '-', sig: String(n).length, marge: 0.0001,
          uitleg: H.uitw([`per opname ${H.f(d, 2)} mSv`, 'dosislimiet: 1 mSv per jaar'], 'aantal', [`1 / ${H.f(d, 2)} = ${H.f(1 / d, 4)} → maximaal ${n} opnames`]) }; } },
    { id: 'c-cu-protonen', titel: 'Koper-67 maken: protonen per kern', punten: 3, gen(H) {
        const I = H.n(20, 60, 2), uur = H.kies([50, 60, 70, 80]), N = H.n(2.0, 5.0, 2), np = I.v * 1e-6 / 1.602e-19 * uur * 3600, r = np / (N.v * 1e15);
        return { tekst: `Cu-67 wordt gemaakt door zink te beschieten met protonen. Een versneller levert een protonenstroom van ${I.t} µA. In ${uur} uur ontstaan ${N.t}·10¹⁵ kernen Cu-67 (verval verwaarloosd).<br>Bereken hoeveel protonen er gemiddeld nodig zijn voor één kern Cu-67. Zoek de lading van een proton op in BiNaS tabel 7A.`, antw: r, dim: '-', sig: 2,
          valk: [[r / 3600, 'Reken de tijd om naar seconden.']],
          uitleg: H.uitw([`<i>I</i> = ${I.t} µA = ${I.t}·10⁻⁶ A; <i>t</i> = ${uur} h = ${uur * 3600} s`, `<i>e</i> = 1,602·10⁻¹⁹ C; ${N.t}·10¹⁵ kernen Cu-67`], 'protonen per kern', [`protonen per seconde: <i>I</i>/<i>e</i> = ${I.t}·10⁻⁶ / 1,602·10⁻¹⁹ = ${H.f(I.v * 1e-6 / 1.602e-19, 3)}`, `in ${uur} h: ${H.f(np, 3)} protonen`, `per kern: ${H.f(np, 3)} / ${N.t}·10¹⁵ = ${H.f(r, 3)}`]) }; } },
    { id: 'c-tracer', titel: 'Tracer: activiteit en afstand houden', punten: 3, gen(H) {
        const n = H.int(2, 4), t = n * 6.0, A0 = H.kies([400, 600, 800]), A = A0 / 2 ** n;
        return { tekst: `Een patiënt krijgt technetium-99m (Tc-99m) met een activiteit van ${A0} MBq als tracer.<br>Bereken de activiteit ${K.g(t)} uur later, als er niets is uitgeplast. Zoek de halveringstijd op in BiNaS tabel 25A.`, antw: A * 1e6, dim: 'Act', sig: 2, eenheid: 'MBq',
          uitleg: H.uitw([`<i>A</i>₀ = ${A0} MBq, <i>t</i> = ${K.g(t)} h`, '<i>t</i>½ = 6,0 h (Tc-99m, BiNaS 25A)'], '<i>A</i>', [`<i>n</i> = ${K.g(t)} / 6,0 = ${n}`, `<i>A</i> = ${A0} × (½)${K.sup(n)} = ${K.g(A)} MBq`]) }; } },
    { id: 'c-dosis', titel: 'Bestraling met een α-straler', punten: 4, gen(H) {
        const m = H.n(150, 400, 2), E = H.n(10, 60, 2), o = H.kies(['longen', 'maag', 'lever', 'schildklier']), wt = D.WT[o], Hv = 20 * E.v * 1e-3 / (m.v * 1e-3), Ef = wt * Hv;
        return { tekst: `Bij een behandeling absorbeert ${m.t} g weefsel (${o}) ${E.t} mJ energie van α-straling.<br>Bereken de effectieve totale lichaamsdosis. Zoek de weegfactoren op in BiNaS tabel 27D-3.`, antw: Ef, dim: 'Dsv', sig: 2, eenheid: Ef >= 0.1 ? 'Sv' : 'mSv',
          valk: [[Hv, 'Dat is de equivalente dosis. Vermenigvuldig nog met <i>w</i><sub>T</sub>.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} g, <i>E</i> = ${E.t} mJ`, `<i>w</i><sub>R</sub> = 20 (α); <i>w</i><sub>T</sub> = ${K.g(wt)} (${o})`], 'effectieve totale lichaamsdosis', [`<i>D</i> = <i>E</i>/<i>m</i> = ${H.f(E.v * 1e-3, 2)} / ${H.f(m.v * 1e-3, 2)} = ${H.f(Hv / 20, 3)} Gy`, `<i>H</i> = 20 × ${H.f(Hv / 20, 3)} = ${H.f(Hv, 3)} Sv`, `effectief: ${K.g(wt)} × ${H.f(Hv, 3)} = ${H.f(Ef, 3)} Sv`]) }; } }
  ]
};
})();
