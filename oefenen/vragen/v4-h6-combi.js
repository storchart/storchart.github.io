/* Individueel oefenen – Combineren VWO 4 · H6 Stoffen en materialen, sinds 17 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §6.1 + §6.2' en '§6.1 t/m §6.3' van; de engine verdeelt de paragrafen evenredig.
   §6.4 en §6.5 doen (keuze Sjoerd 15 dec 2026) niet mee in Gemengd oefenen/toets; gemengd.js geeft ze daarom ook geen combi-set.
   Combi-sets dus alleen in §6.2 en §6.3. (Opgaven met §6.4/§6.5 bewaard in /mnt/project-files/v4h6combi/, voor als Sjoerd dat later wil.)
   Niveau zoals Rekenen – gevorderd. Zoals in H6: stofwaarden zoekt de leerling op in BiNaS 8, 9, 10A en 11 (7e editie);
   treksterkte = F/A wordt in de vraag uitgelegd; P = λAΔT/d. Geen opgaven uit v4-h6-toets.js hergebruikt (wijnkoelstaaf,
   wijnfles, nanolaagje, koelbox, pan met koperen bodem, muur met twee lagen).
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const U = 1.66054e-27;
/* BiNaS 7e: [ρ, α, c, λ, ρ_el, tekst ρ, tekst α, tekst c, tekst λ, tekst ρ_el] */
const M = {
  aluminium: [2.70e3, 23.2e-6, 880, 237, 27e-9, '2,70·10³', '23,2·10⁻⁶', '0,88·10³', '237', '27·10⁻⁹'],
  koper: [8.96e3, 16.8e-6, 387, 390, 17e-9, '8,96·10³', '16,8·10⁻⁶', '0,387·10³', '390', '17·10⁻⁹'],
  ijzer: [7.87e3, 11.7e-6, 460, 80.4, 105e-9, '7,87·10³', '11,7·10⁻⁶', '0,46·10³', '80,4', '105·10⁻⁹'],
  zilver: [10.50e3, 19.2e-6, 240, 429, 16e-9, '10,50·10³', '19,2·10⁻⁶', '0,24·10³', '429', '16·10⁻⁹']
};
const T8 = 'BiNaS tabel 8';
const LET = t => `<span class="let">${t}</span>`;
const kom = x => String(x).replace('.', ',');
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §6.1 + §6.2 ═══════════ */
add([1, 2], { id: 'k-blok-Q', titel: 'Warmte voor een metalen blok met een bekend volume', gen(H) {
    const n = H.kies(Object.keys(M)), s = M[n], V = H.n(50, 900, 2), T1 = H.int(15, 22), T2 = H.int(60, 250), m = s[0] * V.v * 1e-6, Q = m * s[2] * (T2 - T1);
    return { tekst: `Een blok ${n} heeft een volume van ${V.t} cm³. Het wordt verwarmd van ${T1} °C tot ${T2} °C. Zoek de dichtheid en de soortelijke warmte op in ${T8}.<br>Bereken hoeveel warmte het blok opneemt.`, antw: Q, dim: 'E', sig: 2, eenheid: H.kies(['J', 'kJ']),
      valk: [[s[0] * V.v * s[2] * (T2 - T1), 'Reken cm³ om naar m³: 1 cm³ = 10⁻⁶ m³.'], [m * s[2] * (T2 + 273), 'Gebruik het temperatuurverschil, niet de eindtemperatuur.']],
      uitleg: H.uitw([`<i>V</i> = ${V.t} cm³ = ${H.f(V.v * 1e-6, 2)} m³, ρ = ${s[5]} kg m⁻³`, `<i>c</i> = ${s[7]} J kg⁻¹ K⁻¹, Δ<i>T</i> = ${T2 - T1} K`], '<i>Q</i>', [`<i>m</i> = ρ<i>V</i> = ${s[5]} × ${H.f(V.v * 1e-6, 2)} = ${H.f(m, 3)} kg`, `<i>Q</i> = <i>mc</i>Δ<i>T</i> = ${H.f(m, 3)} × ${H.f(s[2], 3)} × ${T2 - T1} = ${H.f(Q, 3)} J`]) }; } });

add([1, 2], { id: 'k-staaf-Q', titel: 'Warmte uit de lengtetoename van een staaf', gen(H) {
    const n = H.kies(['aluminium', 'koper', 'ijzer']), s = M[n], l = H.n(0.50, 3.0, 2), dl = H.n(0.50, 3.0, 2), m = H.n(0.50, 5.0, 2), dT = dl.v * 1e-3 / (s[1] * l.v), Q = m.v * s[2] * dT;
    if (dT > 400) return this.gen(H);
    return { tekst: `Een staaf ${n} van ${l.t} m lang en ${m.t} kg wordt verwarmd. Hij wordt daarbij ${dl.t} mm langer. Zoek de lineaire uitzettingscoëfficiënt en de soortelijke warmte op in ${T8}.<br>Bereken hoeveel warmte de staaf heeft opgenomen.`, antw: Q, dim: 'E', sig: 2, eenheid: 'kJ',
      valk: [[m.v * s[2] * dl.v / (s[1] * l.v), 'Reken de lengtetoename om naar m.']],
      uitleg: H.uitw([`<i>l</i>₀ = ${l.t} m, Δ<i>l</i> = ${dl.t} mm = ${H.f(dl.v * 1e-3, 2)} m`, `α = ${s[6]} K⁻¹, <i>c</i> = ${s[7]} J kg⁻¹ K⁻¹, <i>m</i> = ${m.t} kg`], '<i>Q</i>', [`Δ<i>T</i> = Δ<i>l</i>/(α<i>l</i>₀) = ${H.f(dl.v * 1e-3, 2)} / (${s[6]} × ${l.t}) = ${H.f(dT, 3)} K`, `<i>Q</i> = <i>mc</i>Δ<i>T</i> = ${m.t} × ${H.f(s[2], 3)} × ${H.f(dT, 3)} = ${H.f(Q, 3)} J`]) }; } });

add([1, 2], { id: 'k-water-dV', titel: 'Hoeveel zet het water uit bij verwarmen?', gen(H) {
    const V = H.n(1.0, 10, 2), Q = H.n(0.20, 1.5, 2), m = V.v * 0.9982, dT = Q.v * 1e6 / (m * 4180), dV = 0.21e-3 * V.v * dT;
    if (dT > 70) return this.gen(H);
    return { tekst: `Een pan bevat ${V.t} L water. Het water neemt ${Q.t} MJ warmte op (verwaarloos de pan en verdamping). Zoek de dichtheid, de kubieke uitzettingscoëfficiënt en de soortelijke warmte van water op in BiNaS tabel 11.<br>Bereken hoeveel het volume van het water toeneemt.`, antw: dV * 1e-3, dim: 'V', sig: 2, eenheid: 'mL',
      valk: [[0.21e-3 * V.v * (dT + 273) * 1e-3, 'Gebruik het temperatuurverschil.'], [dV, 'Let op de eenheden: 1 L = 10⁻³ m³ = 1000 mL.']],
      uitleg: H.uitw([`<i>V</i> = ${V.t} L, ρ = 0,9982·10³ kg m⁻³ → <i>m</i> = ${H.f(m, 3)} kg`, '<i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹, γ = 0,21·10⁻³ K⁻¹', `<i>Q</i> = ${Q.t} MJ`], 'Δ<i>V</i>', [`Δ<i>T</i> = <i>Q</i>/(<i>mc</i>) = ${H.f(Q.v * 1e6, 3)} / (${H.f(m, 3)} × 4180) = ${H.f(dT, 3)} K`, `Δ<i>V</i> = γ<i>V</i>₀Δ<i>T</i> = 0,21·10⁻³ × ${V.t} × ${H.f(dT, 3)} = ${H.f(dV, 3)} L = ${H.f(dV * 1000, 3)} mL`]) }; } });

/* ═══════════ … + §6.3 ═══════════ */
add([1, 3], { id: 'k-staaf-geleiding', titel: 'Warmtestroom door een staaf (kelvin en °C)', gen(H) {
    const n = H.kies(['aluminium', 'koper', 'ijzer', 'zilver']), s = M[n], d = H.n(5.0, 20, 2), l = H.n(0.20, 1.0, 2), Tk = H.int(330, 420), Tc = H.int(10, 25), dT = Tk - 273 - Tc, A = Math.PI * (d.v / 2 * 1e-3) ** 2, P = s[3] * A * dT / l.v;
    return { tekst: `Een ronde staaf ${n} (diameter ${d.t} mm, lengte ${l.t} m) zit met één uiteinde in een bak van ${Tk} K; het andere uiteinde is ${Tc} °C. De zijkant is goed geïsoleerd. Zoek de warmtegeleidingscoëfficiënt op in ${T8}.<br>Bereken de warmtestroom door de staaf.`, antw: P, dim: 'P', sig: 2, eenheid: 'W',
      valk: [[s[3] * A * (Tk - Tc) / l.v, 'Zet eerst beide temperaturen in dezelfde eenheid: ' + Tk + ' K = ' + (Tk - 273) + ' °C.'], [s[3] * Math.PI * (d.v * 1e-3) ** 2 * dT / l.v, 'Gebruik de straal, de helft van de diameter.']],
      uitleg: H.uitw([`<i>d</i> = ${d.t} mm → <i>A</i> = π<i>r</i>² = ${H.f(A, 3)} m², <i>l</i> = ${l.t} m`, `λ = ${s[8]} W m⁻¹ K⁻¹`, `${Tk} K = ${Tk - 273} °C → Δ<i>T</i> = ${dT} K`], '<i>P</i>', [`<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = ${s[8]} × ${H.f(A, 3)} × ${dT} / ${l.t} = ${H.f(P, 3)} W`]) }; } });

add([1, 3], { id: 'k-isolatie-massa', titel: 'Hoeveel kilo isolatieplaat is nodig?', gen(H) {
    const A = H.n(20, 80, 2), P = H.n(100, 600, 2), dT = H.int(10, 20), lam = 0.035, rho = H.kies([15, 20, 25, 30]), d = lam * A.v * dT / P.v, m = rho * A.v * d;
    if (d < 0.02 || d > 0.30) return this.gen(H);
    return { tekst: `Een zolder van ${A.t} m² wordt geïsoleerd met platen geëxpandeerd polystyreen (λ = 0,035 W m⁻¹ K⁻¹, dichtheid ${rho} kg m⁻³). Bij een temperatuurverschil van ${dT} K mag er hoogstens ${P.t} W door de isolatie verloren gaan.<br>Bereken de massa van de isolatie die je minstens nodig hebt.`, antw: m, dim: 'm', sig: 2, eenheid: 'kg',
      valk: [[rho * A.v * lam * dT / P.v * 100, 'Werk in m, niet in cm.']],
      uitleg: H.uitw([`<i>A</i> = ${A.t} m², Δ<i>T</i> = ${dT} K, <i>P</i> = ${P.t} W`, `λ = 0,035 W m⁻¹ K⁻¹, ρ = ${rho} kg m⁻³`], '<i>m</i>', [`<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> → <i>d</i> = λ<i>A</i>Δ<i>T</i>/<i>P</i> = ${H.f(d, 3)} m`, `<i>V</i> = <i>A</i>·<i>d</i> = ${H.f(A.v * d, 3)} m³`, `<i>m</i> = ρ<i>V</i> = ${rho} × ${H.f(A.v * d, 3)} = ${H.f(m, 3)} kg`]) }; } });

add([1, 3], { id: 'k-plaat-massa-P', titel: 'Warmtestroom door een plaat met bekende massa', gen(H) {
    const n = H.kies(['aluminium', 'koper', 'ijzer']), s = M[n], m = H.n(1.0, 8.0, 2), A = H.kies([0.10, 0.20, 0.25, 0.50]), dT = H.n(0.50, 5.0, 2), d = m.v / (s[0] * A), P = s[3] * A * dT.v / d;
    return { tekst: `Een vierkante plaat ${n} heeft een oppervlakte van ${kom(A.toFixed(2))} m² en een massa van ${m.t} kg. Tussen de twee kanten van de plaat is een temperatuurverschil van ${dT.t} K. Zoek de dichtheid en de warmtegeleidingscoëfficiënt op in ${T8}.<br>Bereken de warmtestroom door de plaat.`, antw: P, dim: 'P', sig: 2, eenheid: 'kW',
      valk: [[s[3] * A * dT.v * d, 'De dikte staat in de noemer: <i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i>.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>A</i> = ${kom(A.toFixed(2))} m², Δ<i>T</i> = ${dT.t} K`, `ρ = ${s[5]} kg m⁻³, λ = ${s[8]} W m⁻¹ K⁻¹`], '<i>P</i>', [`<i>V</i> = <i>m</i>/ρ = ${H.f(m.v / s[0], 3)} m³ → <i>d</i> = <i>V</i>/<i>A</i> = ${H.f(d, 3)} m`, `<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = ${s[8]} × ${kom(A.toFixed(2))} × ${dT.t} / ${H.f(d, 3)} = ${H.f(P, 3)} W`]) }; } });

add([1, 3], { id: 'k-lucht-isoleert', type: 'twee', v: 'Stilstaande lucht (λ ≈ 0,025 W m⁻¹ K⁻¹) isoleert veel beter dan water (λ = 0,60 W m⁻¹ K⁻¹).<br><b>Hoe verklaar je dat met het molecuulmodel?</b>',
  o1: ['In een gas zitten de moleculen ver uit elkaar en botsen ze minder vaak', 'In lucht bewegen de moleculen veel langzamer dan in water van dezelfde temperatuur', 'Lucht heeft een kleinere dichtheid en is daardoor altijd kouder dan water'], a1: 0,
  o2: ['Warmtegeleiding gaat via botsingen tussen moleculen; minder moleculen per m³ geeft minder doorgifte', 'Warmtegeleiding gaat via bewegende moleculen; in stilstaande lucht kunnen de moleculen niet bewegen', 'Warmtegeleiding hangt af van de temperatuur; lucht heeft een lagere temperatuur dan stilstaand water'], a2: 0,
  fb1: [null, 'Bij dezelfde temperatuur bewegen ze niet langzamer.', 'De temperatuur doet hier niet ter zake.'],
  uitleg: 'Bij geleiding geven moleculen hun bewegingsenergie door aan buren. In een gas zitten veel minder moleculen per m³ dan in een vloeistof, dus gaat dat veel langzamer: lucht isoleert goed zolang ze stilstaat.' });

add([2, 3], { id: 'k-thermosfles', titel: 'Hoe snel koelt de koffie af?', gen(H) {
    const m = H.n(0.50, 1.5, 2), A = H.n(0.040, 0.10, 2), d = H.n(1.0, 3.0, 2), lam = 0.035, dT = H.int(50, 70), dTk = H.int(3, 10), P = lam * A.v * dT / (d.v * 1e-2), t = m.v * 4180 * dTk / P;
    return { tekst: `In een geïsoleerde kan zit ${m.t} kg koffie (neem <i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹). De wand is ${d.t} cm dik, heeft een oppervlakte van ${A.t} m² en λ = 0,035 W m⁻¹ K⁻¹. De koffie is ${dT} K warmer dan de omgeving; neem aan dat dat verschil ongeveer gelijk blijft.<br>Bereken hoe lang het duurt voordat de koffie ${dTk} K is afgekoeld.`, antw: t, dim: 't', sig: 2, eenheid: H.kies(['min', 'h']),
      valk: [[t / 100, 'Reken de wanddikte om naar m.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, Δ<i>T</i><sub>koffie</sub> = ${dTk} K`, `<i>A</i> = ${A.t} m², <i>d</i> = ${d.t} cm, Δ<i>T</i> = ${dT} K`], '<i>t</i>', [`<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = 0,035 × ${A.t} × ${dT} / ${H.f(d.v * 1e-2, 2)} = ${H.f(P, 3)} W`, `<i>Q</i> = <i>mc</i>Δ<i>T</i> = ${m.t} × 4180 × ${dTk} = ${H.f(m.v * 4180 * dTk, 3)} J`, `<i>t</i> = <i>Q</i>/<i>P</i> = ${H.f(t, 3)} s`]) }; } });

add([2, 3], { id: 'k-pan-bodem', titel: 'Water verwarmen door een stalen pannenbodem', gen(H) {
    const dmm = H.n(2.0, 5.0, 2), D = H.kies([16, 18, 20, 24]), dT = H.n(5.0, 20, 2), m = H.n(1.0, 3.0, 2), T1 = H.int(12, 20), A = Math.PI * (D / 200) ** 2, P = 50 * A * dT.v / (dmm.v * 1e-3), t = m.v * 4180 * (100 - T1) / P;
    return { tekst: `Een stalen pan heeft een ronde bodem met een diameter van ${D} cm en een dikte van ${dmm.t} mm (λ = 50 W m⁻¹ K⁻¹). Het temperatuurverschil tussen de onder- en bovenkant van de bodem is ${dT.t} K. In de pan zit ${m.t} kg water van ${T1} °C. Verwaarloos warmteverlies.<br>Bereken hoe lang het duurt voordat het water kookt.`, antw: t, dim: 't', sig: 2, eenheid: H.kies(['s', 'min']),
      valk: [[m.v * 4180 * (100 - T1) / (50 * Math.PI * (D / 100) ** 2 * dT.v / (dmm.v * 1e-3)), 'Gebruik de straal, de helft van de diameter.']],
      uitleg: H.uitw([`<i>A</i> = π × (${H.f(D / 200, 2)})² = ${H.f(A, 3)} m², <i>d</i> = ${dmm.t} mm`, `Δ<i>T</i><sub>bodem</sub> = ${dT.t} K; <i>m</i> = ${m.t} kg, ${T1} → 100 °C`], '<i>t</i>', [`<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = 50 × ${H.f(A, 3)} × ${dT.t} / ${H.f(dmm.v * 1e-3, 2)} = ${H.f(P, 3)} W`, `<i>Q</i> = <i>mc</i>Δ<i>T</i> = ${m.t} × 4180 × ${100 - T1} = ${H.f(m.v * 4180 * (100 - T1), 3)} J`, `<i>t</i> = <i>Q</i>/<i>P</i> = ${H.f(t, 3)} s`]) }; } });

add([2, 3], { id: 'k-metaal-koud', type: 'twee', v: 'Een metalen leuning en een houten leuning staan allebei al uren buiten bij 5 °C. Je pakt ze beet.<br><b>Waarom voelt de metalen leuning kouder?</b>',
  o1: ['Metaal voert de warmte sneller af uit je hand', 'Het metaal is kouder dan het hout', 'Metaal heeft een grotere soortelijke warmte'], a1: 0,
  o2: ['Metaal heeft een veel grotere warmtegeleidingscoëfficiënt λ, dus de warmtestroom uit je hand is groter', 'Metaal neemt de buitentemperatuur sneller aan dan hout, dus na een paar uur is de metalen leuning kouder', 'Hout maakt zelf een klein beetje warmte, waardoor de houten leuning altijd warmer blijft dan de lucht'], a2: 0,
  fb1: [null, 'Na uren hebben ze allebei de buitentemperatuur.', 'Juist andersom: de meeste metalen hebben een kleine soortelijke warmte.'],
  uitleg: 'Beide hebben dezelfde temperatuur. Wat je voelt is hoe snel je hand warmte kwijtraakt: <i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> is bij metaal veel groter doordat λ groot is.' });

window.COMBI.v4h6 = L;
})();
