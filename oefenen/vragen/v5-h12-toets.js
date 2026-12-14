/* Individueel oefenen – VWO 5 · H12 Medische beeldvorming · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder, naar Polaris Toets A (MRI, neutronendetector) en de toetsvoorbereiding).
   Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. Gebruikt window.V5H12 en window.H4H5. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, D = window.H5H10, V = window.V5H12, HP = V.HP, C = V.C, EL = V.EL, MN = V.MN, GAM = V.GAM;
const MEV = 1.602e-13, lg = Math.log10;
window.OEFENSETS['v5h12-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 12 – Medische beeldvorming',
  boek: 'Polaris vwo 5, hoofdstuk 12',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en BiNaS bij de hand.',
  delen: [
    { par: 'v5h12-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h12-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h12-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h12-4', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-mri', titel: 'MRI: frequentie van de RF-puls (toets A)', punten: 3, gen(H) {
        const B = H.kies([1.5, 3.0, 7.0]), E = GAM * HP * B, f = E / HP, lam = C / f;
        return { tekst: `Het energieverschil tussen de parallelle en de antiparallelle toestand van een waterstofkern is Δ<i>E</i> = γ·<i>h</i>·<i>B</i> met γ = 42,57 MHz T⁻¹. Het hoofdveld van een MRI-scanner is ${H.f(B, 2)} T. Een foton van de RF-puls heeft precies de energie Δ<i>E</i>.<br>Bereken de golflengte van de RF-puls. Zoek de constanten op in BiNaS tabel 7A.`, antw: lam, dim: 'L', sig: 2, eenheid: 'm',
          valk: [[C / (f / 1e6), 'γ = 42,57·10⁶ Hz T⁻¹.']],
          uitleg: H.uitw([`<i>B</i> = ${H.f(B, 2)} T, γ = 42,57·10⁶ Hz T⁻¹`, '<i>h</i> en <i>c</i> uit BiNaS 7A'], 'λ', [`Δ<i>E</i> = γ<i>hB</i> = ${H.f(E, 3)} J`, `<i>f</i> = Δ<i>E</i>/<i>h</i> = ${H.f(f, 3)} Hz`, `λ = <i>c</i>/<i>f</i> = ${H.f(lam, 3)} m: radiogolven`]) }; } },
    { id: 'c-neutron', titel: 'Snelheid van een neutron (toets A, neutronendetector)', punten: 3, gen(H) {
        const E = H.n(20, 150, 2), v = Math.sqrt(2 * E.v * 1e-3 * EL / MN);
        return { tekst: `In een neutronendetector worden neutronen met een energie van ${E.t} milli-elektronvolt (meV) ingevangen. Deze energie is kinetische energie.<br>Bereken de snelheid van de neutronen in km s⁻¹. Zoek de benodigde gegevens op in BiNaS tabel 7A en 7B.`, antw: v, dim: 'v', sig: 2, eenheid: 'km s⁻¹',
          valk: [[Math.sqrt(2 * E.v * EL / MN), 'milli-elektronvolt: vermenigvuldig ook met 10⁻³.'], [Math.sqrt(E.v * 1e-3 * EL / MN), '<i>E</i><sub>k</sub> = ½<i>mv</i>², dus <i>v</i> = √(2<i>E</i>/<i>m</i>).']],
          uitleg: H.uitw([`<i>E</i> = ${E.t} meV = ${E.t}·10⁻³ × 1,602·10⁻¹⁹ = ${H.f(E.v * 1e-3 * EL, 3)} J`, '<i>m</i><sub>n</sub> = 1,675·10⁻²⁷ kg (BiNaS 7B)'], '<i>v</i> in km s⁻¹', [`<i>v</i> = √(2<i>E</i>/<i>m</i>) = √(2 × ${H.f(E.v * 1e-3 * EL, 3)} / 1,675·10⁻²⁷) = ${H.f(v, 3)} m s⁻¹`, `= ${H.f(v / 1e3, 3)} km s⁻¹`]) }; } },
    { id: 'c-boor', titel: 'Boor-10 vangt een neutron in (toets A)', punten: 3, gen(H) {
        const k = H.kies([['B', 10, 5], ['Li', 6, 3], ['N', 14, 7]]), [X, A, Z] = k, A2 = A + 1 - 4, Z2 = Z - 2, goed = `${K.nuc(A, Z, X)} + ${K.NEUT} → ${K.ALFAD} + ${K.nuc(A2, Z2, K.SYM[Z2])}`;
        const fout = [`${K.nuc(A, Z, X)} + ${K.NEUT} → ${K.ALFAD} + ${K.nuc(A - 4, Z2, K.SYM[Z2])}`, `${K.nuc(A, Z, X)} + ${K.NEUT} → ${K.ALFAD} + ${K.nuc(A2, Z2 + 1, K.SYM[Z2 + 1])}`, `${K.nuc(A, Z, X)} + ${K.NEUT} → ${K.ALFAD} + ${K.nuc(A2 + 2, Z2 + 2, K.SYM[Z2 + 2])}`];
        return { mc: true, v: `Een ${K.NAAM[Z]}-${A}-kern vangt een neutron in. De kern die ontstaat, valt uiteen in een α-deeltje en een tweede kern.<br><b>Welke reactievergelijking is goed?</b>`, o: K.opties(goed, fout), punten: 3,
          uitleg: `Behoud van massagetal: ${A} + 1 = 4 + <i>A</i> → <i>A</i> = ${A2}. Behoud van lading: ${Z} + 0 = 2 + <i>Z</i> → <i>Z</i> = ${Z2}: ${K.NAAM[Z2]}.<br>${goed}` }; } },
    { id: 'c-radium', titel: 'Hoeveel behandelingen per jaar? (toetsvoorbereiding 3)', punten: 4, gen(H) {
        const A = H.n(1.0, 3.0, 2), Ea = H.kies([4.8, 5.3, 5.5]), m = H.n(60, 90, 2), tm = H.kies([20, 30, 45]);
        const E = A.v * 1e5 * Ea * MEV * tm * 60, Dv = E / m.v, Hv = 20 * Dv, n = Math.floor(1e-3 / Hv);
        if (n < 2 || n > 200) return this.gen(H);
        return { tekst: `Bij een kuur in een radonbad absorbeert het lichaam van een patiënt (${m.t} kg) per behandeling van ${tm} minuten de α-straling van een bron met een activiteit van ${A.t}·10⁵ Bq. Elk α-deeltje heeft een energie van ${fw(Ea)} MeV. Zoek de stralingsweegfactor op in BiNaS tabel 27D-3. Neem voor de patiënt de dosislimiet van 1 mSv per jaar.<br>Bereken hoeveel behandelingen de patiënt per jaar maximaal mag krijgen.`, antw: n, dim: '-', sig: String(n).length, marge: 0.0001,
          uitleg: H.uitw([`<i>A</i> = ${A.t}·10⁵ Bq, <i>t</i> = ${tm} min = ${tm * 60} s`, `<i>E</i><sub>α</sub> = ${fw(Ea)} MeV = ${H.f(Ea * MEV, 3)} J; <i>m</i> = ${m.t} kg; <i>w</i><sub>R</sub> = 20`], 'aantal behandelingen', [`<i>E</i> = <i>A</i>·<i>t</i>·<i>E</i><sub>α</sub> = ${H.f(E, 3)} J`, `<i>D</i> = <i>E</i>/<i>m</i> = ${H.f(Dv, 3)} Gy → <i>H</i> = 20 × <i>D</i> = ${H.f(Hv, 3)} Sv`, `1·10⁻³ / ${H.f(Hv, 3)} = ${H.f(1e-3 / Hv, 4)} → naar beneden afronden: ${n}`]) }; } },
    { id: 'c-badge', titel: 'Hoeveel houdt het schort tegen? (toetsvoorbereiding 5)', punten: 3, gen(H) {
        const k = H.kies([[0, '0,05'], [1, '0,1']]), dh = D.DH.lood[k[0]] * 10, d = H.n(0.20, 0.60, 2), door = 0.5 ** (d.v / dh), tegen = 100 * (1 - door);
        return { tekst: `Een loodschort bevat een laag lood van ${d.t} mm. De röntgenstraling heeft een fotonenergie van ${k[1]} MeV.<br>Bereken hoeveel procent van de straling het schort tegenhoudt. Zoek de halveringsdikte op in BiNaS tabel 28F.`, antw: tegen, dim: 'pct', sig: 2, eenheid: '%', marge: 0.01,
          valk: [[100 * door, 'Dat is het percentage dat wordt <b>doorgelaten</b>.']],
          uitleg: H.uitw([`<i>d</i> = ${d.t} mm`, `<i>d</i>½ = ${fw(dh / 10)} cm = ${fw(dh)} mm (lood, ${k[1]} MeV, BiNaS 28F)`], 'percentage tegengehouden', [`<i>n</i> = ${d.t} / ${fw(dh)} = ${H.f(d.v / dh, 3)}`, `doorgelaten: (½)<sup>${H.f(d.v / dh, 3)}</sup> = ${H.f(100 * door, 3)}%`, `tegengehouden: 100 − ${H.f(100 * door, 3)} = ${H.f(tegen, 3)}%`]) }; } },
    { id: 'c-samarium', titel: 'Hoeveel deeltjes absorbeert de tumor? (toetsvoorbereiding 4)', punten: 3, gen(H) {
        const Eb = H.kies([233, 270, 350, 500]), m = H.n(5.0, 30, 2), Dv = H.n(20, 90, 2), N = Dv.v * m.v * 1e-3 / (Eb * 1e-3 * MEV);
        return { tekst: `Een bottumor van ${m.t} g wordt behandeld met een β-straler. De gemiddelde energie van een β-deeltje is ${Eb} keV. De tumor krijgt een dosis van ${Dv.t} Gy.<br>Bereken hoeveel β-deeltjes de tumor heeft geabsorbeerd.`, antw: N, dim: '-', sig: 2, marge: 0.02,
          valk: [[N * 1e3, 'Reken de massa om naar kg.'], [N / 1e3, 'Reken keV om naar J: 1 keV = 1,602·10⁻¹⁶ J.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v * 1e-3, 2)} kg; <i>D</i> = ${Dv.t} Gy`, `<i>E</i><sub>β</sub> = ${Eb} keV = ${H.f(Eb * 1e-3 * MEV, 3)} J`], 'aantal deeltjes', [`<i>E</i> = <i>D</i>·<i>m</i> = ${Dv.t} × ${H.f(m.v * 1e-3, 2)} = ${H.f(Dv.v * m.v * 1e-3, 3)} J`, `<i>N</i> = ${H.f(Dv.v * m.v * 1e-3, 3)} / ${H.f(Eb * 1e-3 * MEV, 3)} = ${H.f(N, 3)}`]) }; } },
    { id: 'c-laag', titel: 'Hoeveel laagjes zijn nodig? (toets A)', punten: 4, gen(H) {
        const dh = H.kies([0.29, 0.35, 0.50]), d1 = H.kies([0.020, 0.025, 0.030, 0.040]), p = H.kies([50, 60, 75, 80]), n = lg(1 - p / 100) / lg(0.5), N = Math.ceil(n * dh / d1);
        return { tekst: `Een materiaal heeft voor röntgenstraling een halveringsdikte van ${H.f(dh, 2)} cm. Het wordt geleverd in laagjes van ${H.f(d1 * 10, 2)} mm dik.<br>Bereken hoeveel laagjes je minstens op elkaar moet leggen om ${p}% van de straling te absorberen.`, antw: N, dim: '-', sig: String(N).length, marge: 0.0001,
          uitleg: H.uitw([`geabsorbeerd ${p}% → doorgelaten ${100 - p}%`, `<i>d</i>½ = ${H.f(dh, 2)} cm; één laagje ${H.f(d1, 2)} cm`], 'aantal laagjes', [`(½)ⁿ = ${H.f(1 - p / 100, 2)} → <i>n</i> = ${H.f(n, 3)}`, `<i>d</i> = ${H.f(n, 3)} × ${H.f(dh, 2)} = ${H.f(n * dh, 3)} cm`, `${H.f(n * dh, 3)} / ${H.f(d1, 2)} = ${H.f(n * dh / d1, 3)} → naar boven afronden: ${N} laagjes`]) }; } }
  ]
};
function fw(x) { return K.g(x); }
})();
