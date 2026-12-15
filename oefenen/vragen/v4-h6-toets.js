/* Individueel oefenen – VWO 4 · H6 Stoffen en materialen · Toets heel hoofdstuk
   Keuze Sjoerd (15 dec 2026): §6.4 Halfgeleiders en §6.5 Functionele materialen komen niet in de toets en niet in Gemengd oefenen
   (wel per paragraaf te oefenen). Daarom alleen delen uit §6.1–6.3 en zonder: [...] (gebruikt door vragen/gemengd.js).
   Gecombineerde opgaven naar Polaris Toets A (wijnkoelstaaf, nanolaagje), Toets B (koelbox) en de toetsvoorbereiding (pan, twee lagen).
   Gebruikt window.V4H6. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const W = window.V4H6, fu = W.fu, CW = W.CW;
const RVS = W.ALL['roestvrij staal'];

window.OEFENSETS['v4h6-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 6 – Stoffen en materialen',
  boek: 'Polaris vwo 4, hoofdstuk 6 (§6.1–6.3)',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit §6.1 tot en met §6.3, en daarna gecombineerde opgaven. §6.4 en §6.5 zitten niet in deze toets. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en BiNaS bij de hand.',
  zonder: ['v4h6-4', 'v4h6-5'],
  delen: [
    { par: 'v4h6-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h6-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h6-3', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-staaf', titel: 'Wijnkoelstaaf: diameter', gen(H) {
        const m = H.n(250, 350, 2), h = H.n(17.0, 21.0, 3), V = m.v * 1e-3 / RVS.rho.v, D = Math.sqrt(4 * V / (Math.PI * h.v * 1e-2));
        return { tekst: `Een wijnkoelstaaf is een massieve cilinder van roestvrij staal met een hoogte van ${h.t} cm en een massa van ${m.t} g.<br>Bereken de diameter van de staaf in cm. Zoek de dichtheid op in BiNaS tabel 9.`, antw: D, dim: 'L', sig: 2, eenheid: 'cm',
          valk: [[Math.sqrt(V / (Math.PI * h.v * 1e-2)), 'Dat is de straal; de diameter is twee keer zo groot.'], [4 * V / (Math.PI * h.v * 1e-2), 'Vergeet de wortel niet.']],
          uitleg: H.uitw([`<i>m</i> = ${H.f(m.v * 1e-3, m.s)} kg, <i>h</i> = ${H.f(h.v * 1e-2, h.s)} m`, 'ρ = 7,8·10³ kg m⁻³ (BiNaS 9)'], '<i>D</i>', [`<i>V</i> = <i>m</i>/ρ = ${H.f(m.v * 1e-3, m.s)} / 7,8·10³ = ${H.f(V, 3)} m³`, '<i>V</i> = π(<i>D</i>/2)²<i>h</i> → <i>D</i> = √(4<i>V</i>/(π<i>h</i>))', `<i>D</i> = √(4 × ${H.f(V, 3)} / (π × ${H.f(h.v * 1e-2, h.s)})) = ${H.f(D, 3)} m = ${H.f(D * 100, 3)} cm`]) }; } },
    { id: 'c-staafQ', titel: 'Wijnkoelstaaf: opgenomen warmte', gen(H) {
        const m = H.n(250, 350, 3), Tv = H.kies([-18.0, -17.0, -20.0]), Te = H.kies([10.0, 12.0, 14.0]), Q = RVS.c.v * m.v * 1e-3 * (Te - Tv);
        return { tekst: `Een roestvrijstalen koelstaaf van ${m.t} g komt uit de vriezer (${W.graden(Tv)}) en wordt in een fles wijn gezet. Na een tijdje is de staaf ${fu(Te, 1)} °C.<br>Bereken hoeveel warmte de staaf heeft opgenomen. Zoek de soortelijke warmte op in BiNaS tabel 9.`, antw: Q, dim: 'E', sig: 2, eenheid: 'kJ',
          valk: [[RVS.c.v * m.v * 1e-3 * (Te + Tv), 'Δ<i>T</i> = ' + fu(Te, 1) + ' − (' + fu(Tv, 1) + ') = ' + fu(Te - Tv, 1) + ' K.'], [RVS.c.v * m.v * (Te - Tv), 'Reken de massa om naar kg.']],
          uitleg: H.uitw([`<i>m</i> = ${H.f(m.v * 1e-3, m.s)} kg`, `Δ<i>T</i> = ${fu(Te, 1)} − (${fu(Tv, 1)}) = ${fu(Te - Tv, 1)} K`, '<i>c</i> = 0,46·10³ J kg⁻¹ K⁻¹ (BiNaS 9)'], '<i>Q</i>', [`<i>Q</i> = <i>cm</i>Δ<i>T</i> = 460 × ${H.f(m.v * 1e-3, m.s)} × ${fu(Te - Tv, 1)} = ${H.f(Q, 3)} J`]) }; } },
    { id: 'c-wijn', titel: 'Wijnkoelstaaf: begintemperatuur van de wijn', gen(H) {
        const Q = H.n(3.5, 4.5, 3), mw = H.kies([700, 730, 750]), Te = H.kies([10.0, 12.0]), dT = Q.v * 1e3 / (4000 * mw * 1e-3), Tb = Te + dT;
        return { tekst: `Een koelstaaf neemt ${Q.t} kJ warmte op uit ${mw} g wijn (<i>c</i><sub>wijn</sub> = 4000 J kg⁻¹ K⁻¹). Daarna is de wijn ${fu(Te, 1)} °C. Er is alleen warmte uitgewisseld tussen de staaf en de wijn.<br>Bereken de temperatuur van de wijn vóórdat de staaf erin ging.`, antw: Tb, dim: 'tC', sig: 3, eenheid: '°C', marge: 0.01,
          valk: [[Te - dT, 'De wijn is kouder geworden: hij was eerst warmer.'], [dT, 'Dat is de temperatuurdaling; tel die op bij de eindtemperatuur.']],
          uitleg: H.uitw([`<i>Q</i> = ${H.f(Q.v * 1e3, 3)} J, <i>m</i> = ${H.f(mw * 1e-3, 3)} kg`, '<i>c</i> = 4000 J kg⁻¹ K⁻¹'], '<i>T</i><sub>begin</sub>', ['<i>Q</i><sub>af,wijn</sub> = <i>Q</i><sub>op,staaf</sub>', `Δ<i>T</i> = <i>Q</i>/(<i>cm</i>) = ${H.f(Q.v * 1e3, 3)} / (4000 × ${H.f(mw * 1e-3, 3)}) = ${H.f(dT, 3)} K`, `<i>T</i><sub>begin</sub> = ${fu(Te, 1)} + ${H.f(dT, 3)} = ${H.f(Tb, 3)} °C`]) }; } },
    { id: 'c-fles', titel: 'Warmtestroom door een wijnfles', gen(H) {
        const a = H.kies([20, 22, 24]), b = H.kies([20, 21, 22]), d = H.kies([1.2, 1.3, 1.5]), Tb = H.kies([20, 22, 24]), Tw = H.kies([10, 12]), A = a * b * 1e-4, P = 0.93 * A * (Tb - Tw) / (d * 1e-3);
        return { tekst: `Vat het glas van een wijnfles op als een vlakke plaat van ${a} cm × ${b} cm en ${fu(d, 1)} mm dik. Binnen is de wijn ${Tw} °C, buiten is de lucht ${Tb} °C.<br>Bereken de warmtestroom door het glas. Zoek λ van glas op in BiNaS tabel 10A.`, antw: P, dim: 'P', sig: 2, eenheid: 'W',
          valk: [[0.93 * a * b * (Tb - Tw) / (d * 1e-3), 'Reken cm² om naar m².'], [0.93 * A * (Tb - Tw) / d, 'Reken mm om naar m.']],
          uitleg: H.uitw([`<i>A</i> = ${a} × ${b} = ${a * b} cm² = ${H.f(A, 3)} m²`, `<i>d</i> = ${H.f(d * 1e-3, 2)} m, Δ<i>T</i> = ${Tb - Tw} K`, 'λ = 0,93 W m⁻¹ K⁻¹ (BiNaS 10A)'], '<i>P</i>', [`<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = 0,93 × ${H.f(A, 3)} × ${Tb - Tw} / ${H.f(d * 1e-3, 2)} = ${H.f(P, 3)} W`]) }; } },
    { id: 'c-film', titel: 'Dichtheid van een nanolaagje', gen(H) {
        const z = H.kies([30, 36, 40]), h = H.kies([4, 5, 6]), V = z * z * h * 1e-27, m = H.n(9.7e3 * V, 9.7e3 * V, 2), r = m.v / V;
        return { tekst: `Een vierkant laagje hafniumdioxide is ${z} nm lang en breed en ${h} nm dik. De massa is ${m.t} kg.<br>Bereken de dichtheid van hafniumdioxide.`, antw: r, dim: 'rho', sig: 2, eenheid: 'kg m⁻³',
          valk: [[m.v / (z * z * h), 'Reken nm³ om naar m³ (1 nm³ = 10⁻²⁷ m³).'], [m.v / (z * z * h * 1e-9), '1 nm³ = (10⁻⁹)³ m³ = 10⁻²⁷ m³.']],
          uitleg: H.uitw([`<i>V</i> = ${z} × ${z} × ${h} = ${z * z * h} nm³ = ${H.f(V, 4)} m³`, `<i>m</i> = ${m.t} kg`], 'ρ', [`ρ = <i>m</i>/<i>V</i> = ${m.t} / ${H.f(V, 4)} = ${H.f(r, 3)} kg m⁻³`]) }; } },
    { id: 'c-boxC', titel: 'Warmtecapaciteit van een koelbox', gen(H) {
        const m = H.kies([4.0, 5.0, 6.0]), k = H.kies([15, 20, 25]), C = m * CW / (k - 1);
        return { tekst: `Een koelbox koelt even snel af (zelfde koelvermogen), leeg of gevuld met ${fu(m, 1)} kg water (<i>c</i><sub>water</sub> = 4,18·10³ J kg⁻¹ K⁻¹). Met het water duurt het ${k} keer zo lang om 1,0 °C af te koelen als leeg. Verwaarloos de warmte die van buiten binnenkomt.<br>Bereken de warmtecapaciteit van de lege koelbox.`, antw: C, dim: 'Cw', sig: 2, eenheid: 'J K⁻¹',
          valk: [[m * CW / k, 'Met water erin moet de box ook nog zichzelf afkoelen: <i>C</i><sub>box</sub> + <i>C</i><sub>water</sub> = ' + k + '<i>C</i><sub>box</sub>.']],
          uitleg: H.uitw([`<i>C</i><sub>water</sub> = <i>mc</i> = ${fu(m, 1)} × 4,18·10³ = ${H.f(m * CW, 3)} J K⁻¹`, `${k} keer zo lang → ${k} keer zoveel warmte per graad`], '<i>C</i><sub>box</sub>', [`<i>C</i><sub>box</sub> + <i>C</i><sub>water</sub> = ${k}<i>C</i><sub>box</sub> → <i>C</i><sub>box</sub> = <i>C</i><sub>water</sub>/${k - 1}`, `<i>C</i><sub>box</sub> = ${H.f(m * CW, 3)} / ${k - 1} = ${H.f(C, 3)} J K⁻¹`]) }; } },
    { id: 'c-boxP', titel: 'Koelvermogen van een koelbox', gen(H) {
        const A = H.n(0.35, 0.60, 2), d = H.n(3.0, 5.0, 2), Tb = H.kies([25, 28, 30]), Ti = H.kies([4.0, 5.0]), lam = 0.0385, P = lam * A.v * (Tb - Ti) / (d.v * 1e-2);
        return { tekst: `Een koelbox heeft isolatieplaten van polyurethaan (λ = 0,0385 W m⁻¹ K⁻¹) met een totale oppervlakte van ${A.t} m² en een dikte van ${d.t} cm. In de auto is het ${Tb} °C; in de box moet het ${fu(Ti, 1)} °C blijven.<br>Bereken het vermogen waarmee de koelbox warmte moet afvoeren.`, antw: P, dim: 'P', sig: 2, eenheid: 'W',
          valk: [[lam * A.v * (Tb - Ti) / d.v, 'Reken cm om naar m.']],
          uitleg: H.uitw([`<i>A</i> = ${A.t} m², <i>d</i> = ${H.f(d.v * 1e-2, d.s)} m`, `Δ<i>T</i> = ${Tb} − ${fu(Ti, 1)} = ${fu(Tb - Ti, 1)} K, λ = 0,0385 W m⁻¹ K⁻¹`], '<i>P</i>', ['Constante temperatuur: koelvermogen = warmtestroom naar binnen', `<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = 0,0385 × ${A.t} × ${fu(Tb - Ti, 1)} / ${H.f(d.v * 1e-2, d.s)} = ${H.f(P, 3)} W`]) }; } },
    { id: 'c-pan', titel: 'Pan met koperen bodem', gen(H) {
        const C = H.n(75, 95, 3), mc = H.kies([100, 120, 140]), cu = W.MET.koper.c.v, ms = (C.v - cu * mc * 1e-3) / RVS.c.v;
        if (ms <= 0.02) return this.gen(H);
        return { tekst: `Een pan heeft een warmtecapaciteit van ${C.t} J K⁻¹. De pan bestaat uit een koperen bodem van ${mc} g en verder uit roestvrij staal.<br>Bereken de massa van het roestvrij staal in g. Zoek de soortelijke warmtes op in BiNaS tabel 8 en 9.`, antw: ms, dim: 'm', sig: 2, eenheid: 'g',
          valk: [[C.v / RVS.c.v, 'Trek eerst de warmtecapaciteit van de koperen bodem eraf.']],
          uitleg: H.uitw([`<i>C</i> = ${C.t} J K⁻¹, <i>m</i><sub>koper</sub> = ${H.f(mc * 1e-3, 3)} kg`, '<i>c</i><sub>koper</sub> = 0,387·10³, <i>c</i><sub>rvs</sub> = 0,46·10³ J kg⁻¹ K⁻¹'], '<i>m</i><sub>rvs</sub>', ['<i>C</i> = <i>c</i><sub>koper</sub><i>m</i><sub>koper</sub> + <i>c</i><sub>rvs</sub><i>m</i><sub>rvs</sub>', `<i>c</i><sub>rvs</sub><i>m</i><sub>rvs</sub> = ${C.t} − 387 × ${H.f(mc * 1e-3, 3)} = ${H.f(C.v - cu * mc * 1e-3, 3)} J K⁻¹`, `<i>m</i><sub>rvs</sub> = ${H.f(C.v - cu * mc * 1e-3, 3)} / 460 = ${H.f(ms, 3)} kg = ${H.f(ms * 1e3, 3)} g`]) }; } },
    { id: 'c-muur', titel: 'Muur met twee lagen', gen(H) {
        const lp = 0.035, Ti = 25, Tm = 18, Tb = 4, dtot = H.kies([10, 12, 14]), d = dtot / 2 * 1e-2, A = H.kies([1.0, 2.0, 5.0]), P = lp * A * (Ti - Tm) / d;
        return { tekst: `Een muur van ${dtot} cm bestaat uit twee even dikke lagen: binnen een laag met λ = 0,035 W m⁻¹ K⁻¹ en buiten een laag van een andere stof. Binnen is het ${Ti} °C, tussen de lagen ${Tm} °C en buiten ${Tb} °C.<br>Bereken de warmtestroom door ${fu(A, 1)} m² van de muur.`, antw: P, dim: 'P', sig: 2, eenheid: 'W',
          valk: [[lp * A * (Ti - Tb) / d, 'Over de binnenste laag staat alleen ' + Ti + ' − ' + Tm + ' = ' + (Ti - Tm) + ' K.'], [lp * A * (Ti - Tm) / (dtot * 1e-2), 'Elke laag is de helft van de muur.']],
          uitleg: H.uitw([`binnenste laag: λ = 0,035 W m⁻¹ K⁻¹, <i>d</i> = ${H.f(d, 2)} m`, `Δ<i>T</i> = ${Ti} − ${Tm} = ${Ti - Tm} K, <i>A</i> = ${fu(A, 1)} m²`], '<i>P</i>', ['De warmtestroom door de binnenste laag is gelijk aan die door de hele muur.', `<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = 0,035 × ${fu(A, 1)} × ${Ti - Tm} / ${H.f(d, 2)} = ${H.f(P, 3)} W`]) }; } }
  ]
};
W.schoon(window.OEFENSETS['v4h6-toets']);
})();
