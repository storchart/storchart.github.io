/* Individueel oefenen – Combineren HAVO 4 · H6 Stoffen en materialen, sinds 17 dec 2026 (HAVO-niveau: lichter dan v4-h6-combi.js)
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen; pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets 'Combineren §6.1 + §6.2' en
   '§6.1 t/m §6.3' van. §6.4 doet niet mee (staat in zonder van h4-h6-toets.js; keuze Sjoerd).
   Havo: hooguit twee rekenstappen; de tussenstap staat in de vraag ('Bereken eerst …'). Stofwaarden staan in de vraag of de leerling
   zoekt ze op in BiNaS (tabel 8–11). Elk paar paragrafen heeft minstens 2 opgaven.
   Geen opgaven uit h4-h6-toets.js hergebruikt (wijnkoelstaaf, waterkoker, bloedtransfusie, pan in koud water, cola, muur met twee lagen).
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const W = window.V4H6, fu = W.fu, CW = W.CW, PI = Math.PI;
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §6.1 + §6.2 ═══════════ */
add([1, 2], { id: 'k-thermos', titel: 'Hoe snel koelt de thee af?', gen(H) {
    const m = H.kies([0.30, 0.40, 0.50]), P = H.n(2.0, 8.0, 2), dT = H.kies([1.0, 2.0, 5.0]), Q = CW * m * dT, t = Q / P.v;
    return { tekst: `In een thermosfles zit ${fu(m, 2)} kg thee (<i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹). Door de wand van de fles stroomt een warmtestroom van ${P.t} W naar buiten.<br>Bereken na hoeveel minuten de thee ${fu(dT, 1)} °C is afgekoeld. Bereken eerst hoeveel warmte de thee daarvoor afstaat.`, antw: t, dim: 't', sig: 2, eenheid: 'min',
      valk: [[Q * P.v, 'Δ<i>t</i> = <i>Q</i>/<i>P</i>: delen door de warmtestroom.']],
      uitleg: H.uitw([`<i>m</i> = ${fu(m, 2)} kg, Δ<i>T</i> = ${fu(dT, 1)} K`, `<i>P</i> = ${P.t} W`], 'Δ<i>t</i>', [`<i>Q</i> = <i>cm</i>Δ<i>T</i> = 4,18·10³ × ${fu(m, 2)} × ${fu(dT, 1)} = ${H.f(Q, 3)} J`, `<i>P</i> = <i>Q</i>/Δ<i>t</i> → Δ<i>t</i> = ${H.f(Q, 3)} / ${P.t} = ${H.f(t, 3)} s = ${H.f(t / 60, 3)} min`]) }; } });
add([1, 2], { id: 'k-plaat', titel: 'Isolatieplaat: dikte uit de massa', gen(H) {
    const A = H.kies([1.0, 1.2, 2.0]), d = H.kies([2.0, 3.0, 4.0, 5.0]), rho = 30, m = H.n(rho * A * d * 1e-2, rho * A * d * 1e-2, 2), dd = m.v / (rho * A), dT = H.kies([10, 15, 20]), P = 0.035 * A * dT / dd;
    return { tekst: `Een isolatieplaat van piepschuim heeft een oppervlakte van ${fu(A, 1)} m² en een massa van ${m.t} kg. De dichtheid van dit piepschuim is 30 kg m⁻³ en λ = 0,035 W m⁻¹ K⁻¹. Het temperatuurverschil over de plaat is ${dT} °C.<br>Bereken de warmtestroom door de plaat. Bereken eerst de dikte van de plaat.`, antw: P, dim: 'P', sig: 2, eenheid: 'W',
      valk: [[0.035 * A * dT * dd, 'Deel door de dikte: <i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i>.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, ρ = 30 kg m⁻³, <i>A</i> = ${fu(A, 1)} m²`, `λ = 0,035 W m⁻¹ K⁻¹, Δ<i>T</i> = ${dT} K`], '<i>P</i>', [`<i>V</i> = <i>m</i>/ρ = ${H.f(m.v / rho, 3)} m³ → <i>d</i> = <i>V</i>/<i>A</i> = ${H.f(dd, 3)} m`, `<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = 0,035 × ${fu(A, 1)} × ${dT} / ${H.f(dd, 3)} = ${H.f(P, 3)} W`]) }; } });
add([1, 2], { id: 'k-bodem', titel: 'Warmte door een panbodem', gen(H) {
    const P = H.kies([600, 800, 1000, 1200]), t = H.kies([2.0, 3.0, 4.0]), m = H.kies([1.0, 1.5, 2.0]), dT = P * t * 60 / (CW * m);
    return { tekst: `Door de bodem van een pan gaat een warmtestroom van ${P} W naar ${fu(m, 1)} kg water (<i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹). Alle warmte gaat naar het water.<br>Bereken hoeveel graden het water in ${fu(t, 1)} minuten warmer wordt. Bereken eerst hoeveel warmte er in die tijd door de bodem gaat.`, antw: dT, dim: 'temp', sig: 2, eenheid: 'K',
      valk: [[P * t / (CW * m), 'Reken de minuten om naar seconden.']],
      uitleg: H.uitw([`<i>P</i> = ${P} W, <i>t</i> = ${fu(t, 1)} min = ${t * 60} s`, `<i>m</i> = ${fu(m, 1)} kg`], 'Δ<i>T</i>', [`<i>Q</i> = <i>Pt</i> = ${P} × ${t * 60} = ${H.f(P * t * 60, 3)} J`, `Δ<i>T</i> = <i>Q</i>/(<i>cm</i>) = ${H.f(P * t * 60, 3)} / (4,18·10³ × ${fu(m, 1)}) = ${H.f(dT, 3)} K`]) }; } });
add([1, 2], { id: 'k-aquarium', titel: 'Verwarming in een aquarium', gen(H) {
    const A = H.kies([0.50, 0.60, 0.80]), d = H.kies([6.0, 8.0, 10]), dT = H.kies([4, 5, 6]), P = 0.93 * A * dT / (d * 1e-3), V = H.kies([60, 80, 100]), t = CW * V * 1 / P;
    return { tekst: `De verwarming van een aquarium valt uit. Door het glas (${fu(A, 2)} m², ${fu(d, 0)} mm dik, λ = 0,93 W m⁻¹ K⁻¹) stroomt warmte naar buiten; het water is ${dT} °C warmer dan de kamer. In het aquarium zit ${V} L water (1 L = 1 kg, <i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹).<br>Bereken hoeveel minuten het duurt voordat het water 1,0 °C is afgekoeld. Neem aan dat de warmtestroom gelijk blijft. Bereken eerst de warmtestroom.`, antw: t / 60 * 60, dim: 't', sig: 2, eenheid: 'min',
      valk: [[CW * V / (0.93 * A * dT / d), 'Reken mm om naar m.']],
      uitleg: H.uitw([`<i>A</i> = ${fu(A, 2)} m², <i>d</i> = ${H.f(d * 1e-3, 2)} m, Δ<i>T</i> = ${dT} K`, `<i>m</i> = ${V} kg, afkoeling 1,0 K`], 'Δ<i>t</i>', [`<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = 0,93 × ${fu(A, 2)} × ${dT} / ${H.f(d * 1e-3, 2)} = ${H.f(P, 3)} W`, `<i>Q</i> = <i>cm</i>Δ<i>T</i> = 4,18·10³ × ${V} × 1,0 = ${H.f(CW * V, 3)} J`, `Δ<i>t</i> = <i>Q</i>/<i>P</i> = ${H.f(t, 3)} s = ${H.f(t / 60, 3)} min`]) }; } });

/* ═══════════ §6.1 + §6.3 ═══════════ */
add([1, 3], { id: 'k-douche', titel: 'Vermogen van de cv-ketel bij het douchen', gen(H) {
    const Q = H.kies([6.0, 7.5, 8.0, 9.0, 10]), Tb = H.kies([10, 12]), Te = H.kies([38, 40]), m = Q / 60, P = CW * m * (Te - Tb);
    return { tekst: `Een douche levert ${fu(Q, 1)} L water per minuut. De cv-ketel verwarmt het water van ${Tb} °C naar ${Te} °C (1 L water = 1 kg, <i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹).<br>Bereken het vermogen dat de ketel aan het water levert, in kW. Bereken eerst hoeveel kg water er per seconde doorheen stroomt.`, antw: P, dim: 'P', sig: 2, eenheid: 'kW',
      valk: [[CW * Q * (Te - Tb), 'Reken liter per minuut om naar kg per seconde (÷ 60).']],
      uitleg: H.uitw([`<i>Q</i> = ${fu(Q, 1)} L min⁻¹ → ${H.f(m, 3)} kg per seconde`, `Δ<i>T</i> = ${Te} − ${Tb} = ${Te - Tb} K`], '<i>P</i>', [`per seconde: <i>Q</i><sub>warmte</sub> = <i>cm</i>Δ<i>T</i> = 4,18·10³ × ${H.f(m, 3)} × ${Te - Tb} = ${H.f(P, 3)} J`, `<i>P</i> = ${H.f(P, 3)} W = ${H.f(P / 1e3, 3)} kW`]) }; } });
add([1, 3], { id: 'k-pijpmassa', titel: 'Massa van het gas in een pijpleiding', gen(H) {
    const d = H.kies([0.80, 1.0, 1.2]), l = H.kies([50, 100, 200]), rho = H.kies([50, 80, 120]), A = PI * (d / 2) ** 2, V = A * l * 1e3, m = rho * V;
    return { tekst: `Een gasleiding heeft een diameter van ${fu(d, 2)} m en is ${l} km lang. Het samengeperste gas in de leiding heeft een dichtheid van ${rho} kg m⁻³.<br>Bereken de massa van het gas in de leiding. Bereken eerst het volume van de leiding (<i>V</i> = <i>A</i>·<i>l</i>).`, antw: m, dim: 'm', sig: 2, eenheid: 'kg',
      valk: [[rho * PI * d * d * l * 1e3, 'Gebruik de straal: <i>r</i> = ½<i>d</i>.'], [m / 1e3, 'Reken km om naar m.']],
      uitleg: H.uitw([`<i>r</i> = ${H.f(d / 2, 2)} m, <i>l</i> = ${l} km = ${H.f(l * 1e3, 2)} m`, `ρ = ${rho} kg m⁻³`], '<i>m</i>', [`<i>A</i> = π<i>r</i>² = ${H.f(A, 3)} m² → <i>V</i> = <i>A</i>·<i>l</i> = ${H.f(V, 3)} m³`, `<i>m</i> = ρ<i>V</i> = ${rho} × ${H.f(V, 3)} = ${H.f(m, 3)} kg`]) }; } });
add([1, 3], { id: 'k-massastroom', titel: 'Hoeveel kg vloeistof per minuut?', gen(H) {
    const s = W.stof(H, 'VLOEI', 'rho', ['olijfolie', 'petroleum', 'glycerol', 'alcohol']), d = H.kies([2.0, 3.0, 4.0]), v = H.n(0.50, 2.0, 2), A = PI * (d * 1e-2 / 2) ** 2, Q = A * v.v, mps = s.w.v * Q;
    return { tekst: `Door een buis met een diameter van ${fu(d, 1)} cm stroomt ${s.naam} met een snelheid van ${v.t} m s⁻¹.<br>Bereken hoeveel kg ${s.naam} er in één minuut door de buis stroomt. Bereken eerst het debiet. Zoek de dichtheid op in ${s.tab}.`, antw: mps * 60, dim: 'm', sig: 2, eenheid: 'kg',
      valk: [[s.w.v * PI * (d * 1e-2) ** 2 * v.v * 60, 'Gebruik de straal: <i>r</i> = ½<i>d</i>.'], [mps, 'Dat is de massa per seconde; een minuut is 60 s.']],
      uitleg: H.uitw([`<i>r</i> = ${H.f(d * 1e-2 / 2, 2)} m, <i>v</i> = ${v.t} m s⁻¹`, `ρ = ${s.tekst} (${s.tab})`], '<i>m</i> per minuut', [`<i>Q</i> = <i>Av</i> = π × (${H.f(d * 1e-2 / 2, 2)})² × ${v.t} = ${H.f(Q, 3)} m³ s⁻¹`, `per seconde: <i>m</i> = ρ<i>V</i> = ${s.w.t} × ${H.f(Q, 3)} = ${H.f(mps, 3)} kg`, `per minuut: ${H.f(mps, 3)} × 60 = ${H.f(mps * 60, 3)} kg`]) }; } });

/* ═══════════ §6.2 + §6.3 (en §6.1 t/m §6.3) ═══════════ */
add([2, 3], { id: 'k-leiding', titel: 'Warmteverlies per liter in een leiding', gen(H) {
    const P = H.n(20, 90, 2), Q = H.kies([2.0, 3.0, 5.0, 6.0]), E = P.v / (Q / 60);
    return { tekst: `Een warmwaterleiding verliest door de isolatie een warmtestroom van ${P.t} W. Door de leiding stroomt ${fu(Q, 1)} L water per minuut.<br>Bereken hoeveel warmte elke liter water verliest op weg door de leiding. Bereken eerst het debiet in L s⁻¹.`, antw: E, dim: 'E', sig: 2, eenheid: 'J',
      valk: [[P.v / Q, 'Reken liter per minuut om naar liter per seconde.'], [P.v * Q / 60, 'Deel de warmtestroom door het debiet.']],
      uitleg: H.uitw([`<i>P</i> = ${P.t} W (J per seconde)`, `<i>Q</i> = ${fu(Q, 1)} L min⁻¹`], 'warmte per liter', [`<i>Q</i> = ${fu(Q, 1)} / 60 = ${H.f(Q / 60, 3)} L s⁻¹`, `per liter: ${P.t} / ${H.f(Q / 60, 3)} = ${H.f(E, 3)} J`]) }; } });
add([2, 3], { id: 'k-ventraam', titel: 'Ventilatie of raam?', gen(H) {
    const A = H.kies([1.5, 2.0, 2.5]), d = H.kies([4.0, 5.0]), dT = H.kies([10, 12, 15]), P = 0.93 * A * dT / (d * 1e-3), Qv = H.kies([0.010, 0.015, 0.020]), Ev = 1.3e3 * dT, Pv = Qv * Ev;
    return { tekst: `Door een raam van enkel glas (${fu(A, 1)} m², ${fu(d, 1)} mm, λ = 0,93 W m⁻¹ K⁻¹) gaat warmte naar buiten bij een temperatuurverschil van ${dT} °C. De ventilatie blaast ${H.f(Qv, 2)} m³ binnenlucht per seconde naar buiten; elke m³ lucht neemt daarbij ${H.f(Ev, 2)} J warmte mee.<br>Bereken hoeveel keer zo groot het warmteverlies door het raam is als het verlies door de ventilatie. Bereken eerst beide vermogens.`, antw: P / Pv, dim: '-', sig: 2,
      valk: [[Pv / P, 'Deel het verlies door het raam door het verlies door de ventilatie.'], [0.93 * A * dT / d / Pv, 'Reken mm om naar m.']],
      uitleg: H.uitw([`raam: <i>A</i> = ${fu(A, 1)} m², <i>d</i> = ${H.f(d * 1e-3, 2)} m, Δ<i>T</i> = ${dT} K`, `ventilatie: ${H.f(Qv, 2)} m³ s⁻¹ × ${H.f(Ev, 2)} J per m³`], 'verhouding', [`<i>P</i><sub>raam</sub> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = ${H.f(P, 3)} W`, `<i>P</i><sub>ventilatie</sub> = ${H.f(Qv, 2)} × ${H.f(Ev, 2)} = ${H.f(Pv, 3)} W`, `verhouding = ${H.f(P / Pv, 3)}`]) }; } });
add([1, 2, 3], { id: 'k-vloer', titel: 'Vloerverwarming', gen(H) {
    const Q = H.kies([1.5, 2.0, 2.5, 3.0]), dTw = H.kies([4, 5, 6]), A = H.kies([15, 20, 25]), d = H.kies([1.0, 1.5, 2.0]), lam = 1.3;
    const P = CW * (Q / 60) * dTw, dT = P * d * 1e-2 / (lam * A);
    return { tekst: `Door de buizen van een vloerverwarming stroomt ${fu(Q, 1)} L water per minuut (1 L = 1 kg, <i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹). Het water koelt in de vloer ${dTw} °C af. Al die warmte gaat door een tegelvloer van ${A} m² en ${fu(d, 1)} cm dik met λ = 1,3 W m⁻¹ K⁻¹.<br>Bereken het temperatuurverschil tussen de onder- en bovenkant van de tegels. Bereken eerst het vermogen dat het water afgeeft.`, antw: dT, dim: 'temp', sig: 2, eenheid: 'K',
      valk: [[CW * Q * dTw * d * 1e-2 / (lam * A), 'Reken liter per minuut om naar kg per seconde.'], [P * d / (lam * A), 'Reken cm om naar m.']],
      uitleg: H.uitw([`${H.f(Q / 60, 3)} kg water per seconde koelt ${dTw} K af`, `<i>A</i> = ${A} m², <i>d</i> = ${H.f(d * 1e-2, 2)} m, λ = 1,3 W m⁻¹ K⁻¹`], 'Δ<i>T</i>', [`<i>P</i> = <i>cm</i>Δ<i>T</i> per seconde = 4,18·10³ × ${H.f(Q / 60, 3)} × ${dTw} = ${H.f(P, 3)} W`, `<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> → Δ<i>T</i> = <i>Pd</i>/(λ<i>A</i>) = ${H.f(dT, 3)} K`]) }; } });
add([1, 3], { id: 'k-boiler', titel: 'Boiler vullen en opwarmen', gen(H) {
    const V = H.kies([80, 100, 120, 150]), Q = H.kies([8.0, 10, 12]), P = H.kies([2000, 2500, 3000]), Tb = 12, Te = 60, tv = V / Q * 60, tw = CW * V * (Te - Tb) / P, t = tv + tw;
    return { tekst: `Een lege boiler van ${V} L wordt gevuld met water van ${Tb} °C via een kraan die ${fu(Q, 0)} L per minuut levert. Als de boiler vol is, verwarmt een element van ${fu(P / 1000, 1)} kW het water tot ${Te} °C (1 L = 1 kg, <i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹, geen verlies).<br>Bereken hoeveel minuten het in totaal duurt, van het begin van het vullen tot het water ${Te} °C is. Bereken eerst de tijd voor het vullen en de tijd voor het opwarmen.`, antw: t, dim: 't', sig: 2, eenheid: 'min',
      valk: [[tv, 'Dat is alleen de tijd om te vullen; tel de tijd voor het opwarmen erbij op.'], [tw, 'Dat is alleen de tijd om op te warmen; tel de tijd voor het vullen erbij op.']],
      uitleg: H.uitw([`<i>V</i> = ${V} L → <i>m</i> = ${V} kg, debiet ${fu(Q, 0)} L min⁻¹`, `Δ<i>T</i> = ${Te} − ${Tb} = ${Te - Tb} K, <i>P</i> = ${P} W`], 'Δ<i>t</i><sub>totaal</sub>', [`vullen: Δ<i>t</i> = <i>V</i>/<i>Q</i> = ${V} / ${fu(Q, 0)} = ${H.f(tv / 60, 3)} min`, `opwarmen: <i>Q</i> = <i>cm</i>Δ<i>T</i> = ${H.f(CW * V * (Te - Tb), 3)} J → Δ<i>t</i> = <i>Q</i>/<i>P</i> = ${H.f(tw, 3)} s = ${H.f(tw / 60, 3)} min`, `totaal = ${H.f(t / 60, 3)} min`]) }; } });

window.COMBI.h4h6 = L;
W.schoon({ combi: L });
})();
