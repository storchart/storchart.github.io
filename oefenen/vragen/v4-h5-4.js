/* Individueel oefenen – VWO 4 · H5 Radioactiviteit · §5.4 Activiteit
   Bron: Polaris natuurkunde vwo 4, blz. 156–161 (theorie blz. 156–157). Gebruikt window.H4H5 en window.V4H5.
   Vwo: A = A₀·(½)^(t/t½), A = −(ΔN/Δt)raaklijn en A = (ln2/t½)·N staan in de theorie, dus ook in Theorie en basis
   (havo alleen in gevorderd). Gemiddelde activiteit (havo) staat niet in het vwo-boek en is weggelaten.
   In gevorderd zoekt de leerling halveringstijd en atoommassa zelf op in BiNaS tabel 25A. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, V = window.V4H5, BIN = V.BIN, TS = V.TS, EW = V.EW, BQ = V.BQ, fu = V.fu, U = V.U;
const ew = e => EW[e];
const TH = [['I-131', 8.0, 'dag', 2], ['Tc-99m', 6.0, 'h', 2], ['Na-24', 15.0, 'h', 3], ['Ra-223', 11.2, 'dag', 3], ['K-42', 12.4, 'h', 3], ['Co-60', 5.27, 'jaar', 3], ['P-32', 14.3, 'dag', 3], ['Ir-192', 74, 'dag', 2], ['Rn-222', 3.8, 'dag', 2], ['Po-210', 138, 'dag', 3], ['Mo-99', 66, 'h', 2], ['I-123', 13.2, 'h', 3]];
function tijdNiet(H, th) {
  for (let k = 0; k < 50; k++) { const t = +Number(H.r(0.3, 4.5) * th).toPrecision(2), n = t / th; if (Math.abs(n - Math.round(n)) > 0.12) return t; }
  return +Number(1.5 * th).toPrecision(2);
}
const ehM = kg => kg >= 1e-3 ? 'g' : kg >= 1e-6 ? 'mg' : kg >= 1e-9 ? 'µg' : kg >= 1e-12 ? 'ng' : 'g';
const FM = { g: 1e-3, mg: 1e-6, 'µg': 1e-9, ng: 1e-12 };
const LN2 = '<i>A</i> = (ln 2/<i>t</i>½)·<i>N</i>';

window.OEFENSETS['v4h5-4'] = {
  titel: '§5.4 Activiteit',
  boek: 'Polaris vwo 4, §5.4 (blz. 156–157)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Activiteit en becquerel, A = A₀·(½)^(t/t½), de activiteit uit de raaklijn en A = (ln 2/t½)·N.',
    items: V.neem('h4h5-4', 'theorie', ['t01', 't02', 't03', 't04',
      ['t05', { v: 'Welke formule geeft de activiteit op tijdstip <i>t</i>?', o: ['<i>A</i> = <i>A</i>₀·(½)<sup><i>t</i>/<i>t</i>½</sup>', '<i>A</i> = <i>A</i>₀ − ½·<i>t</i>/<i>t</i>½', '<i>A</i> = <i>A</i>₀·<i>t</i>½/<i>t</i>', '<i>A</i> = <i>A</i>₀·(½)<sup><i>t</i>½/<i>t</i></sup>'], fb: [null, 'Het is geen rechte lijn.', 'Nee.', 'De exponent is andersom.'], uitleg: '<i>A</i> = <i>A</i>₀·(½)<sup><i>t</i>/<i>t</i>½</sup>: dezelfde vorm als voor het aantal kernen.' }],
      't06', 't07',
      ['t08', { v: 'Hoe hangt de activiteit samen met het aantal kernen <i>N</i>?', o: ['<i>A</i> = −<i>dN</i>/<i>dt</i>: de snelheid waarmee <i>N</i> afneemt', '<i>A</i> = <i>N</i>/<i>t</i>', '<i>A</i> = <i>N</i>·<i>t</i>', '<i>A</i> = <i>N</i>₀/2'], fb: [null, 'Dat is niet de afname op één moment.', 'Nee.', 'Nee.'], uitleg: '<i>A</i> = −<i>dN</i>/<i>dt</i> = −(Δ<i>N</i>/Δ<i>t</i>)<sub>raaklijn</sub>.' }],
      ['t09', { v: 'Waarom staat er een minteken in <i>A</i> = −(Δ<i>N</i>/Δ<i>t</i>)<sub>raaklijn</sub>?' }],
      ['t10', { v: 'In welke eenheid neem je Δ<i>t</i> bij <i>A</i> = −(Δ<i>N</i>/Δ<i>t</i>)<sub>raaklijn</sub> om de activiteit in Bq te krijgen?' }],
      't11', 't12',
      ['t13', { uitleg: 'Het aantal kernen en de activiteit halveren in dezelfde tijd: na 16 s zijn bij technetium-100 <i>N</i> én <i>A</i> gehalveerd.' }],
      ['t14', { v: 'Wat betekent <i>A</i>₀ in <i>A</i> = <i>A</i>₀·(½)<sup><i>t</i>/<i>t</i>½</sup>?' }], 't15'], { beta: true }).concat([
    { id: 't16', v: 'Welke formule geeft het verband tussen activiteit, aantal kernen en halveringstijd?', o: [LN2, '<i>A</i> = ln 2·<i>t</i>½·<i>N</i>', '<i>A</i> = <i>N</i>/(ln 2·<i>t</i>½)', '<i>A</i> = (<i>t</i>½/ln 2)·<i>N</i>'], a: 0, fb: [null, 'Bij een grotere halveringstijd is de activiteit juist kleiner.', 'ln 2 staat in de teller.', 'Dan wordt <i>A</i> groter bij een grotere halveringstijd.'], uitleg: LN2 + ', met ln 2 = 0,693.' },
    { id: 't17', v: 'Hoe groot is ln 2?', o: ['0,693', '0,301', '0,500', '1,44'], a: 0, fb: [null, 'Dat is log 2.', 'Nee.', 'Dat is 1/ln 2.'], uitleg: 'ln 2 is de natuurlijke logaritme van 2: 0,693.' },
    { id: 't18', v: 'In welke eenheid moet <i>t</i>½ in ' + LN2 + ' om <i>A</i> in Bq te krijgen?', o: ['In seconden', 'In de eenheid uit BiNaS', 'In jaren', 'Dat maakt niet uit'], a: 0, uitleg: 'Bq = vervallen kernen per seconde: reken <i>t</i>½ om naar seconden.' },
    { id: 't19', v: 'Stof A heeft twee keer zoveel kernen als stof B en ook een twee keer zo grote halveringstijd. <b>Hoe verhouden de activiteiten zich?</b>', o: ['Ze zijn gelijk', 'A heeft een twee keer zo grote activiteit', 'A heeft een vier keer zo grote activiteit', 'B heeft een vier keer zo grote activiteit'], a: 0, uitleg: '<i>A</i> is recht evenredig met <i>N</i> en omgekeerd evenredig met <i>t</i>½: 2/2 = 1.' }
  ])},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'A = A₀·(½)^(t/t½), A = (ln 2/t½)·N en de halveringstijd uit een (A,t)-diagram.',
    templates: V.neem('h4h5-4', 'basis', ['b-A', 'b-tA', 'b-aflezen'], { beta: true }).concat([
    { id: 'b-A2', titel: 'Activiteit op een tijdstip (formule invullen)', gen(H) {
        const [nm, th, e, s] = H.kies(TH), t = tijdNiet(H, th), A0 = H.kies([[H.int(2, 16) * 10, 'kBq'], [H.int(2, 16) * 5, 'MBq'], [H.int(4, 20) * 100, 'Bq']]);
        const A = A0[0] * BQ[A0[1]] * Math.pow(0.5, t / th);
        return { tekst: `Een bron met ${nm} heeft een activiteit van ${A0[0]} ${A0[1]}. De halveringstijd van ${nm} is ${H.f(th, s)} ${ew(e)}.<br>Bereken de activiteit na ${K.g(t)} ${ew(e)}.`, antw: A, dim: 'Act', sig: 2, eenheid: A0[1],
          valk: [[A0[0] * BQ[A0[1]] - A, 'Dat is hoeveel de activiteit is afgenomen.'], [A0[0] * BQ[A0[1]] * (1 - 0.5 * t / th), 'Je hebt gerekend alsof de kromme een rechte lijn is.']],
          uitleg: H.uitw([`<i>A</i>₀ = ${A0[0]} ${A0[1]}`, `<i>t</i>½ = ${H.f(th, s)} ${ew(e)}, <i>t</i> = ${K.g(t)} ${ew(e)}`], '<i>A</i>', [`<i>A</i> = <i>A</i>₀·(½)<sup><i>t</i>/<i>t</i>½</sup> = ${A0[0]} × ${V.macht(K.g(t), H.f(th, s))} = ${H.f(A / BQ[A0[1]], 3)} ${A0[1]}`]) }; } },
    { id: 'b-ln2', titel: 'Activiteit uit het aantal kernen', gen(H) {
        const [nm, th, e, s] = H.kies(TH), N = H.n(1.0, 9.9, 2), ex = H.int(8, 15), Nv = N.v * 10 ** ex, ths = th * TS[e], A = Math.LN2 * Nv / ths;
        return { tekst: `Een bron bevat ${N.t}·10${K.sup(ex)} kernen ${nm}. De halveringstijd van ${nm} is ${H.f(th, s)} ${ew(e)}.<br>Bereken de activiteit van de bron.`, antw: A, dim: 'Act', sig: 2, eenheid: H.kies(['Bq', V.aEh(A)]),
          valk: [[Math.LN2 * Nv / th, 'Reken de halveringstijd eerst om naar seconden.'], [Nv * ths / Math.LN2, 'Je hebt de formule omgedraaid.'], [0.301 * Nv / ths, 'Gebruik ln 2 = 0,693, niet log 2.']],
          uitleg: H.uitw([`<i>N</i> = ${N.t}·10${K.sup(ex)}`, `<i>t</i>½ = ${H.f(th, s)} ${ew(e)} = ${H.f(ths, 3)} s`], '<i>A</i>', [`${LN2} = 0,693 × ${N.t}·10${K.sup(ex)} / ${H.f(ths, 3)} = ${H.f(A, 3)} Bq`]) }; } },
    { id: 'b-N', titel: 'Aantal kernen uit de activiteit', gen(H) {
        const [nm, th, e, s] = H.kies(TH), A = H.kies([[H.int(2, 90), 'kBq'], [H.int(2, 50), 'MBq'], [H.int(20, 900), 'Bq']]), Ab = A[0] * BQ[A[1]], ths = th * TS[e], N = Ab * ths / Math.LN2;
        return { tekst: `Een bron met ${nm} heeft een activiteit van ${A[0]} ${A[1]}. De halveringstijd van ${nm} is ${H.f(th, s)} ${ew(e)}.<br>Bereken hoeveel kernen ${nm} de bron bevat.`, antw: N, dim: '-', sig: 2,
          valk: [[Ab * th / Math.LN2, 'Reken de halveringstijd eerst om naar seconden.'], [A[0] * ths / Math.LN2, 'Reken de activiteit eerst om naar Bq.'], [Math.LN2 * Ab / ths, 'Je hebt de formule niet goed omgeschreven.']],
          uitleg: H.uitw([`<i>A</i> = ${A[0]} ${A[1]} = ${H.f(Ab, 2)} Bq`, `<i>t</i>½ = ${H.f(th, s)} ${ew(e)} = ${H.f(ths, 3)} s`], '<i>N</i>', [`${LN2} → <i>N</i> = <i>A</i>·<i>t</i>½ / ln 2`, `<i>N</i> = ${H.f(Ab, 2)} × ${H.f(ths, 3)} / 0,693 = ${H.f(N, 3)}`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Activiteit, halveringstijd en aantal kernen; de raaklijn; evenwicht in een vervalreeks.',
    items: V.neem('h4h5-4', 'uitleg', ['u01', 'u02', 'u03', ['u05', { fb1: [null, 'Halveert het aantal kernen, dan halveert ook de activiteit.'] }],
      ['u06', { uitleg: 'Er moeten evenveel kernen vervallen. Na één halveringstijd is de activiteit gehalveerd, dus duurt het twee keer zo lang.' }], 'u07',
      ['u08', { uitleg: 'Bij een gelijk aantal kernen geeft afval met een korte halveringstijd de meeste straling: <i>A</i> = (ln 2/<i>t</i>½)·<i>N</i>.' }], 'u09', 'u10'], { beta: true }).concat([
    /* VWO-EXTRA */
    { id: 'u11', type: 'twee', v: 'In een kelder ontsnapt per seconde steeds evenveel radon-222 uit de bodem. Er wordt niet geventileerd.<br><b>Blijft de activiteit van het radon in de kelder steeds toenemen?</b>', o1: ['Nee, die wordt constant', 'Ja, steeds sneller', 'Ja, met een constante snelheid'], a1: 0,
      o2: ['Hoe meer radon, hoe meer er vervalt; dat groeit tot er per seconde evenveel vervalt als er bijkomt', 'Radon is een gas en ontsnapt', 'Hoe meer radon, hoe groter de halveringstijd; daardoor vervalt er per seconde steeds minder radon', 'Er komt per seconde evenveel radon bij, dus het aantal kernen en de activiteit groeien steeds even snel door'], a2: 0,
      fb1: [null, 'Kijk naar ' + LN2 + '.', 'Er vervalt ook steeds meer.'], fb2: [null, 'Er wordt niet geventileerd.', 'De halveringstijd is een stofeigenschap.', 'Maar het verval neemt ook toe.'], uitleg: '<i>A</i> = (ln 2/<i>t</i>½)·<i>N</i> stijgt mee met <i>N</i>. Als <i>A</i> gelijk is aan de toevoer per seconde, verandert <i>N</i> niet meer: evenwicht.' },
    { id: 'u12', type: 'twee', v: 'Pb-214 (<i>t</i>½ = 26,8 min) en Bi-214 (<i>t</i>½ = 19,9 min). Op een bepaald moment zijn er van beide evenveel kernen.<br><b>Welke heeft dan de grootste activiteit?</b>', o1: ['Bi-214', 'Pb-214', 'Even groot'], a1: 0,
      o2: ['Bij gelijk <i>N</i> is <i>A</i> omgekeerd evenredig met <i>t</i>½', 'Pb-214 heeft de grootste halveringstijd, dus de grootste activiteit', 'Evenveel kernen geeft evenveel straling', 'Bi-214 is zwaarder'], a2: 0,
      fb1: [null, 'Kijk naar ' + LN2 + '.', 'De halveringstijden verschillen.'], fb2: [null, 'Andersom.', 'Niet bij verschillende halveringstijden.', 'Ze hebben hetzelfde massagetal.'], uitleg: LN2 + ': de kleinste halveringstijd geeft bij gelijk <i>N</i> de grootste activiteit.' },
    { id: 'u13', v: 'Van alle astaatisotopen heeft At-219 de langste halveringstijd: 56 s. Toch zit er altijd wat astaat in de aardkorst. <b>Hoe kan dat?</b>', o: ['Astaat ontstaat steeds opnieuw in de vervalreeks van uraan', 'Astaat vervalt niet in gesteente', 'Astaat is bij het ontstaan van de aarde in grote hoeveelheden gemaakt', 'In de natuur is de halveringstijd groter'], a: 0, fb: [null, 'Verval gebeurt overal.', 'Dat zou al lang vervallen zijn.', 'De halveringstijd is een stofeigenschap.'], uitleg: 'Zolang er uraan is, ontstaat er in de vervalreeks steeds nieuw astaat.' }
    /* /VWO-EXTRA */
  ])},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Activiteit met een raaklijn, massa uit de activiteit en andersom, toedienen van tracers; halveringstijden en atoommassa\'s zelf opzoeken.',
    templates: V.neem('h4h5-4', 'gevorderd', [['g-raak', { steun: ['b-aflezen'] }], 'g-nodig'], { beta: true }).concat([
    { id: 'g-massa', titel: 'Massa uit de activiteit', steun: ['b-N'], gen(H) {
        const P = H.kies([
          { nm: 'Th-232', t: a => `Een ouderwets gloeikousje bevat thorium-232 met een activiteit van ${a} kBq.`, A: () => H.n(1.0, 3.0, 2) },
          { nm: 'Am-241', t: a => `Een rookmelder bevat americium-241 met een activiteit van ${a} kBq.`, A: () => H.n(30, 45, 2) },
          { nm: 'Ra-226', t: a => `Een oude lichtgevende wijzerplaat bevat radium-226 met een activiteit van ${a} kBq.`, A: () => H.n(10, 90, 2) },
          { nm: 'Cs-137', t: a => `Een ijkbron bevat cesium-137 met een activiteit van ${a} kBq.`, A: () => H.n(100, 400, 2) },
          { nm: 'Sr-90', t: a => `Een bron voor een practicum bevat strontium-90 met een activiteit van ${a} kBq.`, A: () => H.n(50, 400, 2) },
          { nm: 'Fr-223', t: a => `Een monster bevat francium-223 met een activiteit van ${a} kBq.`, A: () => H.n(10, 90, 2) }]);
        const a = P.A(), [m, th, e, tht] = BIN[P.nm], ths = th * TS[e], N = a.v * 1e3 * ths / Math.LN2, ma = m * U, kg = N * ma, eh = ehM(kg);
        return { tekst: `${P.t(a.t)}<br>Bereken de massa van het ${P.nm}. Zoek de halveringstijd en de atoommassa op in BiNaS tabel 25A.`, antw: kg, dim: 'm', sig: 2, eenheid: eh,
          valk: [[a.v * 1e3 * th / Math.LN2 * ma, 'Reken de halveringstijd eerst om naar seconden.'], [kg * 1000, 'Let op het omrekenen van kg naar ' + eh + '.'], [Math.LN2 * a.v * 1e3 / ths * ma, 'Je hebt <i>N</i> niet goed uit de formule gehaald.']],
          uitleg: H.uitw([`<i>A</i> = ${a.t} kBq = ${H.f(a.v * 1e3, 2)} Bq`, `<i>t</i>½ = ${tht} = ${H.f(ths, 3)} s, atoommassa ${fu(m, 3)} u (BiNaS 25A)`], '<i>m</i>', [`<i>N</i> = <i>A</i>·<i>t</i>½ / ln 2 = ${H.f(a.v * 1e3, 2)} × ${H.f(ths, 3)} / 0,693 = ${H.f(N, 3)}`, `<i>m</i><sub>atoom</sub> = ${fu(m, 3)} × 1,66054·10⁻²⁷ = ${H.f(ma, 3)} kg`, `<i>m</i> = ${H.f(N, 3)} × ${H.f(ma, 3)} = ${H.f(kg, 3)} kg = ${H.f(kg / FM[eh], 3)} ${eh}`]) }; } },
    { id: 'g-act', titel: 'Activiteit uit de massa', steun: ['b-ln2'], gen(H) {
        const P = H.kies([
          () => { const g = H.n(300, 400, 3), z = H.int(80, 95); return { nm: 'Pu-239', t: `Een hoeveelheid van ${g.t} g plutonium bestaat voor ${z}% uit Pu-239.`, kg: g.v * 1e-3 * z / 100, st: `${z}% van ${g.t} g = ${H.f(g.v * z / 100, 3)} g` }; },
          () => { const M = H.int(2, 8) * 1000; return { nm: 'C-14', t: `Een levende boom van ${M} kg bevat 1,0·10⁻¹⁰% C-14 (massapercentage).`, kg: M * 1e-12, st: `1,0·10⁻¹⁰% van ${M} kg = ${H.f(M * 1e-12, 2)} kg` }; },
          () => { const u = H.n(0.10, 0.40, 2); return { nm: 'Am-241', t: `Een rookmelder bevat ${u.t} µg Am-241.`, kg: u.v * 1e-9, st: `${u.t} µg = ${H.f(u.v * 1e-9, 2)} kg` }; },
          () => { const u = H.n(1.0, 9.0, 2); return { nm: 'Ra-226', t: `Een oude wijzerplaat bevat ${u.t} µg Ra-226.`, kg: u.v * 1e-9, st: `${u.t} µg = ${H.f(u.v * 1e-9, 2)} kg` }; },
          () => { const u = H.n(1.0, 9.0, 2); return { nm: 'Co-60', t: `Een bestralingsbron bevat ${u.t} mg Co-60.`, kg: u.v * 1e-6, st: `${u.t} mg = ${H.f(u.v * 1e-6, 2)} kg` }; },
          () => { const k = H.n(0.30, 0.50, 2); return { nm: 'K-40', t: `Een banaan bevat ${k.t} g kalium. Daarvan is 0,0117% (massapercentage) K-40.`, kg: k.v * 1e-3 * 1.17e-4, st: `0,0117% van ${k.t} g = ${H.f(k.v * 1e-3 * 1.17e-4, 3)} kg` }; }])();
        const [m, th, e, tht] = BIN[P.nm], ma = m * U, N = P.kg / ma, ths = th * TS[e], A = Math.LN2 * N / ths;
        return { tekst: `${P.t}<br>Bereken de activiteit van het ${P.nm}. Zoek de halveringstijd en de atoommassa op in BiNaS tabel 25A.`, antw: A, dim: 'Act', sig: 2, eenheid: H.kies(['Bq', V.aEh(A)]),
          valk: [[Math.LN2 * N / th, 'Reken de halveringstijd om naar seconden.'], [N * ths / Math.LN2, 'Je hebt de formule omgedraaid.']],
          uitleg: H.uitw([P.st, `atoommassa ${fu(m, 3)} u, <i>t</i>½ = ${tht} = ${H.f(ths, 3)} s (BiNaS 25A)`], '<i>A</i>', [`<i>m</i><sub>atoom</sub> = ${fu(m, 3)} × 1,66054·10⁻²⁷ = ${H.f(ma, 3)} kg`, `<i>N</i> = ${H.f(P.kg, 3)} / ${H.f(ma, 3)} = ${H.f(N, 3)}`, `<i>A</i> = 0,693 × ${H.f(N, 3)} / ${H.f(ths, 3)} = ${H.f(A, 3)} Bq`]) }; } },
    /* VWO-EXTRA */
    { id: 'g-jodium', titel: 'Genoeg jodium voor alle patiënten?', steun: ['b-A2'], gen(H) {
        const n = H.int(3, 6), Ad = H.kies([5.0, 6.0, 7.0, 8.0]), dt = H.kies([0.5, 1.0]);
        let som = 0; const reg = [];
        for (let k = 0; k < n; k++) { const t = k * dt, a = Ad / Math.pow(0.5, t / 13.2); som += a; reg.push(`patiënt ${k + 1} (<i>t</i> = ${K.g(t)} h): ${H.f(Ad, 2)} / (½)<sup>${K.g(t)}/13,2</sup> = ${fu(a, 2)} MBq`); }
        return { tekst: `Patiënten krijgen voor een scan jodium-123 ingespoten met een activiteit van ${H.f(Ad, 2)} MBq op het moment van inspuiten. De eerste patiënt is om 9.00 uur aan de beurt, daarna elk${dt === 1 ? ' uur' : ' half uur'} de volgende. Alle doses komen uit één voorraad.<br>Bereken welke activiteit de voorraad om 9.00 uur minstens moet hebben voor ${n} patiënten. Zoek de halveringstijd van I-123 op in BiNaS tabel 25A.`, antw: som * 1e6, dim: 'Act', sig: 2, eenheid: 'MBq',
          valk: [[n * Ad * 1e6, 'De jodium vervalt al terwijl de patiënten wachten: voor latere patiënten moet je om 9.00 uur meer klaarzetten.']],
          uitleg: H.uitw([`elke dosis ${H.f(Ad, 2)} MBq bij inspuiten, ${n} patiënten, om de ${dt === 1 ? '1,0' : '0,5'} h`, '<i>t</i>½ = 13,2 h (BiNaS 25A)'], '<i>A</i> van de voorraad om 9.00 uur', ['Wat je om 9.00 uur nodig hebt voor een dosis op tijdstip <i>t</i>: <i>A</i>₀ = <i>A</i> / (½)<sup><i>t</i>/<i>t</i>½</sup>'].concat(reg, [`totaal: ${fu(som, 2)} MBq`])) }; } },
    { id: 'g-co60', titel: 'Kobalt-60 in de lucht', steun: ['b-N', 'b-A2'], gen(H) {
        const A = H.n(0.30, 0.90, 2), jaar = H.int(2019, 2024), [, th, , tht] = BIN['Co-60'], ths = th * TS.jaar, wat = H.kies(['N', 'A']);
        if (wat === 'N') { const N = A.v * 1e-6 * ths / Math.LN2;
          return { tekst: `Door de kernproeven van vroeger zit er kobalt-60 in de lucht. In ${jaar} was de activiteit door Co-60 gemiddeld ${A.t} µBq per m³ lucht.<br>Bereken het gemiddelde aantal Co-60-kernen per m³ lucht. Zoek de halveringstijd op in BiNaS tabel 25A.`, antw: N, dim: '-', sig: 2,
            valk: [[A.v * 1e-6 * th / Math.LN2, 'Reken de halveringstijd om naar seconden.'], [A.v * ths / Math.LN2, 'µ = 10⁻⁶.']],
            uitleg: H.uitw([`<i>A</i> = ${A.t} µBq = ${H.f(A.v * 1e-6, 2)} Bq (per m³)`, `<i>t</i>½ = ${tht} = ${H.f(ths, 3)} s (BiNaS 25A)`], '<i>N</i> per m³', [`<i>N</i> = <i>A</i>·<i>t</i>½ / ln 2 = ${H.f(A.v * 1e-6, 2)} × ${H.f(ths, 3)} / 0,693 = ${H.f(N, 3)}`]) }; }
        const terug = jaar - 1964, A0 = A.v * 1e-6 / Math.pow(0.5, terug / th);
        return { tekst: `Door de kernproeven van vroeger zit er kobalt-60 in de lucht. In ${jaar} was de activiteit door Co-60 gemiddeld ${A.t} µBq per m³ lucht. Neem aan dat er sinds 1964 geen Co-60 meer bij is gekomen.<br>Bereken de activiteit per m³ in 1964 in mBq. Zoek de halveringstijd op in BiNaS tabel 25A.`, antw: A0, dim: 'Act', sig: 2, eenheid: 'mBq',
          valk: [[A.v * 1e-6 * Math.pow(0.5, terug / th), 'Terug in de tijd was de activiteit juist groter.']],
          uitleg: H.uitw([`<i>A</i> = ${A.t} µBq in ${jaar}`, `<i>t</i> = ${jaar} − 1964 = ${terug} jaar, <i>t</i>½ = ${tht} (BiNaS 25A)`], '<i>A</i>₀ in 1964', [`<i>A</i> = <i>A</i>₀·(½)<sup><i>t</i>/<i>t</i>½</sup> → <i>A</i>₀ = ${A.t} / (½)<sup>${terug}/5,27</sup>`, `<i>A</i>₀ = ${H.f(A0 * 1e6, 3)} µBq = ${H.f(A0 * 1e3, 3)} mBq`]) }; } },
    { id: 'g-later', titel: 'Activiteit van een bron na een tijd', steun: ['b-ln2', 'b-A2'], gen(H) {
        const nm = H.kies(['I-131', 'P-32', 'Ir-192', 'Po-210', 'Rn-222', 'Na-24', 'Mo-99', 'Tc-99m']), [, th, e, tht] = BIN[nm], N = H.n(1.0, 9.9, 2), ex = H.int(10, 14), t = tijdNiet(H, th);
        const ths = th * TS[e], A0 = Math.LN2 * N.v * 10 ** ex / ths, A = A0 * Math.pow(0.5, t / th);
        return { tekst: `Een preparaat bevat op <i>t</i> = 0 ${N.t}·10${K.sup(ex)} kernen ${nm}.<br>Bereken de activiteit van het preparaat ${K.g(t)} ${ew(e)} later. Zoek de halveringstijd op in BiNaS tabel 25A.`, antw: A, dim: 'Act', sig: 2, eenheid: H.kies(['Bq', V.aEh(A)]),
          valk: [[A0, 'Dat is de activiteit op <i>t</i> = 0.'], [Math.LN2 * N.v * 10 ** ex / th * Math.pow(0.5, t / th), 'Reken de halveringstijd om naar seconden.']],
          uitleg: H.uitw([`<i>N</i>₀ = ${N.t}·10${K.sup(ex)}`, `<i>t</i> = ${K.g(t)} ${ew(e)}, <i>t</i>½ = ${tht} = ${H.f(ths, 3)} s (BiNaS 25A)`], '<i>A</i>', [`<i>A</i>₀ = 0,693 × ${N.t}·10${K.sup(ex)} / ${H.f(ths, 3)} = ${H.f(A0, 3)} Bq`, `<i>A</i> = ${H.f(A0, 3)} × ${V.macht(K.g(t), tht.replace(/ \w+$/, ''))} = ${H.f(A, 3)} Bq`]) }; } }
    /* /VWO-EXTRA */
  ])}
  ]
};
})();
