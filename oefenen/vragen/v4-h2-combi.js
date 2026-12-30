/* Individueel oefenen – Combineren VWO 4 · H2 Elektriciteit, sinds 16 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §2.1 + §2.2', '§2.1 t/m §2.3' en '§2.1 t/m §2.4' van; de engine verdeelt de paragrafen evenredig.
   Niveau zoals Rekenen – gevorderd. Zoals in de paragrafen: e (BiNaS 7A) en ρ (BiNaS 8 metalen, 9 legeringen) zoekt de leerling
   zelf op; capaciteit krijgt een korte uitleg in de vraag; P = I²R staat in de vraag. Geen opgaven uit v4-h2-toets.js hergebruikt.
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const E = 1.602e-19;
/* [naam, ρ (Ω m), tekst, BiNaS-tabel] zoals in v4-h2-2.js */
const STOF = { koper: [17e-9, '17·10⁻⁹', 8], aluminium: [27e-9, '27·10⁻⁹', 8], constantaan: [0.45e-6, '0,45·10⁻⁶', 9], nichroom: [1.1e-6, '1,1·10⁻⁶', 9], wolfraam: [55e-9, '55·10⁻⁹', 8] };
const RHO = n => `Zoek de soortelijke weerstand van ${n} op in BiNaS tabel ${STOF[n][2]}.`;
const ET = 'Zoek de elementaire lading op in BiNaS tabel 7A.';
const PI2 = 'Voor het vermogen in een weerstand geldt ook <i>P</i> = <i>I</i>²<i>R</i>.';
const LET = t => `<span class="let">${t}</span>`;
const opp = d => Math.PI * (d / 2 * 1e-3) ** 2;   // doorsnede in m² uit diameter in mm
const kom = x => String(x).replace('.', ',');

const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §2.1 + §2.2: spanning, stroom en soortelijke weerstand ═══════════ */
add([1, 2], { id: 'k-draad-elektronen', titel: 'Elektronen door een koperdraad', gen(H) {
    const l = H.n(2.0, 20, 2), d = H.kies([0.10, 0.15, 0.20, 0.25, 0.30]), U = H.n(0.10, 2.0, 2), A = opp(d), R = STOF.koper[0] * l.v / A, I = U.v / R, N = I / E, sig = 2;
    return { tekst: `Een koperdraad is ${l.t} m lang en heeft een diameter van ${kom(d.toFixed(2))} mm. Over de draad staat een spanning van ${U.t} V. ${RHO('koper')} ${ET}<br>Bereken hoeveel elektronen er per seconde door een doorsnede van de draad gaan.`, antw: N, dim: '-', sig,
      uitleg: H.uitw([`<i>l</i> = ${l.t} m, <i>d</i> = ${kom(d.toFixed(2))} mm, ρ = 17·10⁻⁹ Ω m`, `<i>U</i> = ${U.t} V`], 'aantal elektronen per seconde', [`<i>A</i> = π<i>r</i>² = π × (${H.f(d / 2 * 1e-3, 3)})² = ${H.f(A, 3)} m²`, `<i>R</i> = ρ<i>l</i>/<i>A</i> = 17·10⁻⁹ × ${l.t} / ${H.f(A, 3)} = ${H.f(R, 3)} Ω`, `<i>I</i> = <i>U</i>/<i>R</i> = ${U.t} / ${H.f(R, 3)} = ${H.f(I, 3)} A, dus ${H.f(I, 3)} C per seconde`, `<i>n</i> = <i>Q</i>/<i>e</i> = ${H.f(I, 3)} / 1,602·10⁻¹⁹ = ${H.f(N, 3)}`]) }; } });

add([1, 2], { id: 'k-draad-energie', titel: 'Energie in een verwarmingsdraad', gen(H) {
    const l = H.n(0.50, 3.0, 2), A = H.kies([0.10, 0.20, 0.25, 0.50]), U = H.kies([6.0, 12, 24]), t = H.int(2, 15), R = STOF.nichroom[0] * l.v / (A * 1e-6), I = U / R, Q = I * t * 60, En = U * Q, sig = 2;
    return { tekst: `Een verwarmingsdraad van nichroom is ${l.t} m lang en heeft een doorsnede van ${kom(A)} mm². De draad wordt ${t} minuten aangesloten op ${kom(U)} V. ${RHO('nichroom')}<br>Bereken hoeveel elektrische energie de draad in die tijd omzet.`, antw: En, dim: 'E', sig, eenheid: H.kies(['J', 'kJ']),
      uitleg: H.uitw([`<i>l</i> = ${l.t} m, <i>A</i> = ${kom(A)} mm² = ${H.f(A * 1e-6, 2)} m², ρ = 1,1·10⁻⁶ Ω m`, `<i>U</i> = ${kom(U)} V, <i>t</i> = ${t} min = ${t * 60} s`], 'Δ<i>E</i>', [`<i>R</i> = ρ<i>l</i>/<i>A</i> = 1,1·10⁻⁶ × ${l.t} / ${H.f(A * 1e-6, 2)} = ${H.f(R, 3)} Ω`, `<i>I</i> = <i>U</i>/<i>R</i> = ${H.f(I, 3)} A → <i>Q</i> = <i>It</i> = ${H.f(I, 3)} × ${t * 60} = ${H.f(Q, 3)} C`, `Δ<i>E</i> = <i>UQ</i> = ${kom(U)} × ${H.f(Q, 3)} = ${H.f(En, 3)} J`]) }; } });

add([1, 2], { id: 'k-draad-meting', titel: 'Lengte van een draad uit een meting', gen(H) {
    const st = H.kies(['constantaan', 'nichroom']), d = H.kies([0.20, 0.30, 0.40, 0.50]), U = H.n(2.0, 9.0, 2), I = H.n(0.050, 0.50, 2), R = U.v / I.v, A = opp(d), l = R * A / STOF[st][0], sig = 2;
    return { tekst: `Over een rol ${st}draad met een diameter van ${kom(d.toFixed(2))} mm meet je een spanning van ${U.t} V en een stroomsterkte van ${I.t} A. ${RHO(st)}<br>Bereken de lengte van de draad.`, antw: l, dim: 'L', sig, eenheid: H.kies(['m', 'cm']),
      uitleg: H.uitw([`<i>U</i> = ${U.t} V, <i>I</i> = ${I.t} A`, `<i>d</i> = ${kom(d.toFixed(2))} mm, ρ = ${STOF[st][1]} Ω m`], '<i>l</i>', [`<i>R</i> = <i>U</i>/<i>I</i> = ${U.t} / ${I.t} = ${H.f(R, 3)} Ω`, `<i>A</i> = π × (${H.f(d / 2 * 1e-3, 3)})² = ${H.f(A, 3)} m²`, `<i>l</i> = <i>RA</i>/ρ = ${H.f(R, 3)} × ${H.f(A, 3)} / ${STOF[st][1]} = ${H.f(l, 3)} m`]) }; } });

add([1, 2], { id: 'k-dikke-draad', type: 'twee', v: 'Je vervangt een draad door een draad van hetzelfde materiaal die <b>twee keer zo lang</b> is en een <b>twee keer zo grote diameter</b> heeft. De spanning blijft gelijk.<br><b>Wat gebeurt er met de stroomsterkte?</b>',
  o1: ['Die wordt 2 keer zo groot', 'Die blijft gelijk', 'Die wordt 2 keer zo klein', 'Die wordt 4 keer zo groot'], a1: 0,
  fb1: [null, 'Lengte en diameter heffen elkaar niet precies op.', 'Kijk naar het effect van de diameter op de doorsnede.', 'Vergeet het effect van de lengte niet.'],
  o2: ['De doorsnede wordt 4 keer zo groot en de lengte 2 keer: <i>R</i> = ρ<i>l</i>/<i>A</i> wordt 2 keer zo klein, en <i>I</i> = <i>U</i>/<i>R</i>', 'De doorsnede wordt 2 keer zo groot en de lengte ook: <i>R</i> = ρ<i>l</i>/<i>A</i> blijft gelijk, en <i>I</i> = <i>U</i>/<i>R</i> dus ook', 'Een langere draad heeft altijd een grotere weerstand: <i>R</i> wordt 2 keer zo groot, en <i>I</i> = <i>U</i>/<i>R</i>', 'De weerstand hangt alleen van het materiaal af'], a2: 0,
  fb2: [null, '<i>A</i> = π<i>r</i>²: twee keer de diameter is vier keer de doorsnede.', 'Ook de doorsnede verandert.', 'Ook lengte en doorsnede tellen mee.'],
  uitleg: '<i>R</i> = ρ<i>l</i>/<i>A</i> (§2.2): <i>l</i> × 2 en <i>A</i> × 4, dus <i>R</i> wordt 2 keer zo klein. Bij dezelfde spanning is <i>I</i> = <i>U</i>/<i>R</i> (§2.1) 2 keer zo groot.' });

/* ═══════════ §2.3 erbij: schakelingen ═══════════ */
add([1, 3], { id: 'k-serie-elektronen', titel: 'Elektronen in een serieschakeling', gen(H) {
    const R1 = H.kies([10, 15, 22, 33, 47, 68]), R2 = H.kies([12, 18, 27, 39, 56, 82]), U = H.kies([4.5, 6.0, 9.0, 12]), t = H.int(2, 30), I = U / (R1 + R2), N = I * t * 60 / E, sig = 2;
    return { tekst: `Twee weerstanden van ${R1} Ω en ${R2} Ω staan in serie op een spanningsbron van ${kom(U.toFixed(1))} V. ${ET}<br>Bereken hoeveel elektronen er in ${t} minuten door de weerstand van ${R1} Ω gaan.`, antw: N, dim: '-', sig,
      uitleg: H.uitw([`<i>R</i><sub>1</sub> = ${R1} Ω, <i>R</i><sub>2</sub> = ${R2} Ω, <i>U</i> = ${kom(U.toFixed(1))} V`, `<i>t</i> = ${t} min = ${t * 60} s`], 'aantal elektronen', [`Serie: <i>R</i><sub>tot</sub> = ${R1} + ${R2} = ${R1 + R2} Ω`, `<i>I</i> = <i>U</i>/<i>R</i><sub>tot</sub> = ${kom(U.toFixed(1))} / ${R1 + R2} = ${H.f(I, 3)} A (overal even groot)`, `<i>Q</i> = <i>It</i> = ${H.f(I, 3)} × ${t * 60} = ${H.f(I * t * 60, 3)} C`, `<i>n</i> = <i>Q</i>/<i>e</i> = ${H.f(N, 3)}`]) }; } });

add([1, 3], { id: 'k-serie-energie', titel: 'Energie in één weerstand van een serieschakeling', gen(H) {
    const R1 = H.kies([10, 15, 22, 33, 47]), R2 = H.kies([56, 68, 82, 100, 120]), U = H.kies([6.0, 9.0, 12, 24]), Q = H.int(2, 20) * 10, U2 = U * R2 / (R1 + R2), En = U2 * Q, sig = 2;
    return { tekst: `Een weerstand van ${R1} Ω en een weerstand van ${R2} Ω staan in serie op ${kom(U.toFixed(1))} V. In een bepaalde tijd gaat er ${Q} C lading door de schakeling.<br>Bereken hoeveel elektrische energie de weerstand van ${R2} Ω in die tijd omzet.`, antw: En, dim: 'E', sig, eenheid: 'J',
      uitleg: H.uitw([`<i>R</i><sub>1</sub> = ${R1} Ω, <i>R</i><sub>2</sub> = ${R2} Ω, <i>U</i> = ${kom(U.toFixed(1))} V`, `<i>Q</i> = ${Q} C`], 'Δ<i>E</i> in <i>R</i><sub>2</sub>', [`<i>I</i> = ${kom(U.toFixed(1))} / (${R1} + ${R2}) = ${H.f(U / (R1 + R2), 3)} A`, `<i>U</i><sub>2</sub> = <i>IR</i><sub>2</sub> = ${H.f(U / (R1 + R2), 3)} × ${R2} = ${H.f(U2, 3)} V`, `Δ<i>E</i> = <i>U</i><sub>2</sub>·<i>Q</i> = ${H.f(U2, 3)} × ${Q} = ${H.f(En, 3)} J`, LET('Door elke weerstand in serie gaat dezelfde lading, maar de spanning verschilt.')]) }; } });

add([1, 3], { id: 'k-lading-serie', type: 'twee', v: 'Een groot en een klein lampje staan in serie op een batterij. Het grote lampje brandt feller.<br><b>Door welk lampje gaat per seconde de meeste lading?</b>',
  o1: ['Door beide evenveel', 'Door het lampje dat het felst brandt', 'Door het lampje dat het dichtst bij de pluspool zit'], a1: 0,
  fb1: [null, 'Fel branden heeft met de spanning te maken, niet met meer lading.', 'De lading wordt onderweg niet verbruikt.'],
  o2: ['In een serieschakeling is de stroomsterkte overal gelijk, en <i>I</i> = <i>Q</i>/<i>t</i>', 'Lading wordt in het eerste lampje verbruikt', 'Het felste lampje heeft de kleinste weerstand, dus de meeste stroom', 'De spanning bepaalt hoeveel lading er stroomt'], a2: 0,
  fb2: [null, 'Lading gaat niet verloren; energie wordt omgezet.', 'In serie gaat door beide dezelfde stroom.', 'Over beide lampjes staat een andere spanning, toch is de stroom gelijk.'],
  uitleg: 'In serie is er maar één weg: <i>I</i> is overal gelijk (§2.3). <i>I</i> = <i>Q</i>/<i>t</i> (§2.1): per seconde gaat door beide evenveel lading. Het felste lampje heeft de grootste spanning, dus per coulomb wordt daar meer energie omgezet.' });

add([2, 3], { id: 'k-voorschakel-draad', titel: 'Voorschakelweerstand van constantaandraad', gen(H) {
    const Ub = H.kies([6.0, 9.0, 12]), Ul = H.kies([1.8, 2.0, 2.2, 3.0]), I = H.int(10, 30), d = H.kies([0.10, 0.15, 0.20]), R = (Ub - Ul) / (I / 1000), A = opp(d), l = R * A / STOF.constantaan[0], sig = 2;
    return { tekst: `Een led moet ${I} mA krijgen bij een spanning van ${kom(Ul.toFixed(1))} V. De bron levert ${kom(Ub.toFixed(1))} V. Je maakt de voorschakelweerstand zelf van constantaandraad met een diameter van ${kom(d.toFixed(2))} mm. ${RHO('constantaan')}<br>Bereken hoeveel draad je nodig hebt.`, antw: l, dim: 'L', sig, eenheid: H.kies(['m', 'cm']),
      uitleg: H.uitw([`<i>U</i><sub>bron</sub> = ${kom(Ub.toFixed(1))} V, <i>U</i><sub>led</sub> = ${kom(Ul.toFixed(1))} V, <i>I</i> = ${I} mA`, `<i>d</i> = ${kom(d.toFixed(2))} mm, ρ = 0,45·10⁻⁶ Ω m`], '<i>l</i>', [`Serie: <i>U</i><sub>R</sub> = ${kom(Ub.toFixed(1))} − ${kom(Ul.toFixed(1))} = ${H.f(Ub - Ul, 3)} V`, `<i>R</i> = ${H.f(Ub - Ul, 3)} / ${H.f(I / 1000, 2)} = ${H.f(R, 3)} Ω`, `<i>A</i> = π × (${H.f(d / 2 * 1e-3, 3)})² = ${H.f(A, 3)} m²`, `<i>l</i> = <i>RA</i>/ρ = ${H.f(R, 3)} × ${H.f(A, 3)} / 0,45·10⁻⁶ = ${H.f(l, 3)} m`]) }; } });

add([2, 3], { id: 'k-twee-draden-parallel', titel: 'Twee draden parallel', gen(H) {
    const l = H.n(1.0, 10, 2), d = H.kies([0.20, 0.30, 0.50]), A = opp(d), Rk = STOF.koper[0] * l.v / A, Rc = STOF.constantaan[0] * l.v / A, par = H.kies([true, false]), Rt = par ? 1 / (1 / Rk + 1 / Rc) : Rk + Rc, sig = 2;
    return { tekst: `Een koperdraad en een constantaandraad zijn allebei ${l.t} m lang en hebben allebei een diameter van ${kom(d.toFixed(2))} mm. Je zet ze ${par ? 'parallel' : 'in serie'}. Zoek de soortelijke weerstanden op in BiNaS tabel 8 en 9.<br>Bereken de vervangingsweerstand.`, antw: Rt, dim: 'R', sig, eenheid: 'Ω',
      uitleg: H.uitw([`<i>l</i> = ${l.t} m, <i>d</i> = ${kom(d.toFixed(2))} mm → <i>A</i> = ${H.f(A, 3)} m²`, `ρ<sub>koper</sub> = 17·10⁻⁹ Ω m, ρ<sub>constantaan</sub> = 0,45·10⁻⁶ Ω m`], '<i>R</i><sub>v</sub>', [`<i>R</i><sub>koper</sub> = ρ<i>l</i>/<i>A</i> = ${H.f(Rk, 3)} Ω`, `<i>R</i><sub>constantaan</sub> = ${H.f(Rc, 3)} Ω`, par ? `1/<i>R</i><sub>v</sub> = 1/${H.f(Rk, 3)} + 1/${H.f(Rc, 3)} → <i>R</i><sub>v</sub> = ${H.f(Rt, 3)} Ω` : `<i>R</i><sub>v</sub> = ${H.f(Rk, 3)} + ${H.f(Rc, 3)} = ${H.f(Rt, 3)} Ω`].concat(par ? [LET('Parallel is de vervangingsweerstand kleiner dan de kleinste: bijna alle stroom gaat door het koper.')] : [])) }; } });

add([2, 3], { id: 'k-dikke-aders', type: 'twee', v: 'Een apparaat zit met een lange kabel aan het stopcontact. Je vervangt de kabel door een even lange kabel met <b>dikkere</b> koperen aders.<br><b>Wat gebeurt er met de spanning over het apparaat?</b>',
  o1: ['Die wordt iets groter', 'Die blijft gelijk', 'Die wordt iets kleiner'], a1: 0,
  fb1: [null, 'Ook de kabel heeft een (kleine) weerstand.', 'Een dikkere draad heeft juist minder weerstand.'],
  o2: ['Dikkere aders hebben minder weerstand; de kabel staat in serie met het apparaat en krijgt dus minder spanning', 'Dikkere aders laten meer elektronen tegelijk door; daardoor levert het stopcontact een hogere spanning dan eerst', 'De spanning van het stopcontact verandert', 'De weerstand van een kabel is altijd te verwaarlozen; over het apparaat staat dus bij elke kabel precies 230 V'], a2: 0,
  fb2: [null, 'Spanning "gaat" niet door een draad; het gaat om de verdeling over kabel en apparaat.', 'Het stopcontact blijft 230 V.', 'Een lange kabel heeft wel degelijk weerstand.'],
  uitleg: '<i>R</i> = ρ<i>l</i>/<i>A</i> (§2.2): dikkere aders → kleinere kabelweerstand. Kabel en apparaat staan in serie (§2.3): de spanning verdeelt zich naar verhouding van de weerstanden, dus over het apparaat komt iets meer spanning.' });

/* ═══════════ §2.4 erbij: vermogen en energie in huis ═══════════ */
add([1, 4], { id: 'k-apparaat-elektronen', titel: 'Elektronen door een apparaat', gen(H) {
    const o = H.kies([['een waterkoker', 1800, 2400], ['een stofzuiger', 700, 1200], ['een tv', 60, 150], ['een föhn', 1000, 2000]]), P = H.int(o[1] / 10, o[2] / 10) * 10, t = H.int(1, 10), I = P / 230, N = I * t * 60 / E, sig = 2;
    return { tekst: `${o[0].charAt(0).toUpperCase() + o[0].slice(1)} heeft een vermogen van ${P} W en staat ${t} minuten aan op 230 V. ${ET}<br>Bereken hoeveel elektronen er in die tijd door het apparaat gaan.`, antw: N, dim: '-', sig,
      uitleg: H.uitw([`<i>P</i> = ${P} W, <i>U</i> = 230 V`, `<i>t</i> = ${t} min = ${t * 60} s`], 'aantal elektronen', [`<i>I</i> = <i>P</i>/<i>U</i> = ${P} / 230 = ${H.f(I, 3)} A`, `<i>Q</i> = <i>It</i> = ${H.f(I, 3)} × ${t * 60} = ${H.f(I * t * 60, 3)} C`, `<i>n</i> = <i>Q</i>/<i>e</i> = ${H.f(I * t * 60, 3)} / 1,602·10⁻¹⁹ = ${H.f(N, 3)}`]) }; } });

add([1, 4], { id: 'k-accu-koelbox', titel: 'Hoelang kan een accu een koelbox voeden?', gen(H) {
    const C = H.kies([40, 45, 60, 70, 80, 100]), P = H.int(30, 70), U = 12, Q = C * 3600, En = U * Q, t = En / P, vraag = H.kies(['t', 't', 'E']), sig = 2;
    return { tekst: `Een volle accu van ${U} V heeft een capaciteit van ${C} Ah: hij kan ${C} uur lang 1 A leveren (1 Ah = 3600 C). ${vraag === 't' ? `Je sluit er een koelbox van ${P} W op aan.<br>Bereken hoelang de koelbox op de accu kan werken.` : '<br>Bereken hoeveel energie er in de volle accu zit, in kWh.'}`, antw: vraag === 't' ? t : En, dim: vraag === 't' ? 't' : 'E', sig, eenheid: vraag === 't' ? 'h' : 'kWh',
      uitleg: H.uitw([`<i>U</i> = ${U} V, capaciteit ${C} Ah`].concat(vraag === 't' ? [`<i>P</i> = ${P} W`] : []), vraag === 't' ? '<i>t</i>' : '<i>E</i>', [`<i>Q</i> = ${C} × 3600 = ${H.f(Q, 3)} C`, `<i>E</i> = <i>UQ</i> = ${U} × ${H.f(Q, 3)} = ${H.f(En, 3)} J`].concat(vraag === 't' ? [`<i>t</i> = <i>E</i>/<i>P</i> = ${H.f(En, 3)} / ${P} = ${H.f(t, 3)} s = ${H.f(t / 3600, 3)} h`] : [`<i>E</i> = ${H.f(En, 3)} / 3,6·10⁶ = ${H.f(En / 3.6e6, 3)} kWh`])) }; } });

add([2, 4], { id: 'k-kabel-verlies', titel: 'Vermogensverlies in een lange kabel', gen(H) {
    const l = H.int(10, 50), d = H.kies([1.13, 1.38, 1.78]), P = H.int(10, 30) * 100, A = opp(d), R = STOF.koper[0] * 2 * l / A, I = P / 230, Pv = I * I * R, sig = 2;
    return { tekst: `Een kachel van ${P} W (bij 230 V) staat aan het eind van een verlengkabel van ${l} m. De koperen aders hebben elk een diameter van ${kom(d.toFixed(2))} mm. De stroom gaat door de ene ader heen en door de andere terug. ${RHO('koper')} ${PI2}<br>Bereken het vermogen dat in de kabel verloren gaat.`, antw: Pv, dim: 'P', sig, eenheid: 'W',
      uitleg: H.uitw([`<i>l</i> = 2 × ${l} = ${2 * l} m, <i>d</i> = ${kom(d.toFixed(2))} mm, ρ = 17·10⁻⁹ Ω m`, `<i>I</i> = ${P} / 230 = ${H.f(I, 3)} A`], '<i>P</i><sub>verlies</sub>', [`<i>A</i> = π × (${H.f(d / 2 * 1e-3, 3)})² = ${H.f(A, 3)} m²`, `<i>R</i><sub>kabel</sub> = 17·10⁻⁹ × ${2 * l} / ${H.f(A, 3)} = ${H.f(R, 3)} Ω`, `<i>P</i> = <i>I</i>²<i>R</i> = (${H.f(I, 3)})² × ${H.f(R, 3)} = ${H.f(Pv, 3)} W`, LET('Tel beide aders mee: de stroom gaat heen én terug.')]) }; } });

add([2, 4], { id: 'k-element-lengte', titel: 'Draadlengte van een verwarmingselement', gen(H) {
    const P = H.int(5, 25) * 100, d = H.kies([0.40, 0.50, 0.60, 0.80]), R = 230 * 230 / P, A = opp(d), l = R * A / STOF.nichroom[0], sig = 2;
    return { tekst: `Je wilt een verwarmingselement van ${P} W maken voor 230 V. Je gebruikt nichroomdraad met een diameter van ${kom(d.toFixed(2))} mm. ${RHO('nichroom')}<br>Bereken hoe lang de draad moet zijn.`, antw: l, dim: 'L', sig, eenheid: 'm',
      uitleg: H.uitw([`<i>P</i> = ${P} W, <i>U</i> = 230 V`, `<i>d</i> = ${kom(d.toFixed(2))} mm, ρ = 1,1·10⁻⁶ Ω m`], '<i>l</i>', [`<i>I</i> = <i>P</i>/<i>U</i> = ${P} / 230 = ${H.f(P / 230, 3)} A`, `<i>R</i> = <i>U</i>/<i>I</i> = 230 / ${H.f(P / 230, 3)} = ${H.f(R, 3)} Ω`, `<i>A</i> = π × (${H.f(d / 2 * 1e-3, 3)})² = ${H.f(A, 3)} m²`, `<i>l</i> = <i>RA</i>/ρ = ${H.f(R, 3)} × ${H.f(A, 3)} / 1,1·10⁻⁶ = ${H.f(l, 3)} m`]) }; } });

add([3, 4], { id: 'k-kerstverlichting', titel: 'Kerstverlichting in serie', gen(H) {
    const n = H.kies([20, 25, 40, 50]), p = H.kies([0.5, 1.0, 1.5, 2.0, 3.0]), vraag = H.kies(['R', 'I']), Ul = 230 / n, I = p / Ul, R = Ul / I, sig = 2;
    return { tekst: `Een snoer kerstverlichting bestaat uit ${n} gelijke lampjes in serie en zit in het stopcontact (230 V). Elk lampje heeft een vermogen van ${kom(p.toFixed(1))} W.<br>Bereken ${vraag === 'R' ? 'de weerstand van één lampje' : 'de stroomsterkte door het snoer'}.`, antw: vraag === 'R' ? R : I, dim: vraag === 'R' ? 'R' : 'Ia', sig, eenheid: vraag === 'R' ? 'Ω' : 'mA',
      uitleg: H.uitw([`${n} lampjes in serie, <i>U</i> = 230 V`, `<i>P</i><sub>lampje</sub> = ${kom(p.toFixed(1))} W`], vraag === 'R' ? '<i>R</i><sub>lampje</sub>' : '<i>I</i>', [`Gelijke lampjes in serie: <i>U</i><sub>lampje</sub> = 230 / ${n} = ${H.f(Ul, 3)} V`, `<i>I</i> = <i>P</i>/<i>U</i> = ${kom(p.toFixed(1))} / ${H.f(Ul, 3)} = ${H.f(I, 3)} A`].concat(vraag === 'R' ? [`<i>R</i> = <i>U</i>/<i>I</i> = ${H.f(Ul, 3)} / ${H.f(I, 3)} = ${H.f(R, 3)} Ω`] : [])) }; } });

add([3, 4], { id: 'k-lampen-serie', type: 'twee', v: 'Een lamp van 60 W en een lamp van 100 W (beide voor 230 V) zet je <b>in serie</b> op 230 V.<br><b>Welke lamp brandt het felst?</b>',
  o1: ['De lamp van 60 W', 'De lamp van 100 W', 'Ze branden even fel'], a1: 0,
  fb1: [null, 'Het vermogen op de lamp geldt alleen als hij zelf op 230 V staat.', 'De lampen hebben een verschillende weerstand.'],
  o2: ['De 60 W-lamp heeft de grootste weerstand; bij gelijke stroom is daar <i>P</i> = <i>I</i>²<i>R</i> het grootst', 'De 100 W-lamp heeft het grootste vermogen; dat staat op de lamp en geldt dus ook in een serieschakeling', 'In serie krijgen beide lampen de helft van de spanning; bij gelijke spanning en stroom is <i>P</i> = <i>UI</i> gelijk', 'De lamp die het eerst in de kring zit, krijgt de meeste energie'], a2: 0,
  fb2: [null, 'Dat geldt alleen als hij op 230 V aangesloten is.', 'De spanning verdeelt zich naar verhouding van de weerstanden.', 'De volgorde in een serieschakeling maakt niets uit.'],
  uitleg: '<i>R</i> = <i>U</i>²/<i>P</i>: de 60 W-lamp heeft de grootste weerstand (§2.4). In serie (§2.3) is <i>I</i> gelijk, dus de spanning over de 60 W-lamp is het grootst en ook <i>P</i> = <i>UI</i>: die lamp brandt het felst.' });

add([2, 3, 4], { id: 'k-draad-doorknippen', titel: 'Verwarmingsdraad doorknippen en parallel zetten', gen(H) {
    const U = H.kies([12, 24, 230]), P = U === 230 ? H.int(8, 20) * 50 : H.int(2, 12) * 5, sig = 2;
    return { tekst: `Een verwarmingsdraad heeft een vermogen van ${P} W op ${U} V. Je knipt de draad precies in het midden door en zet de twee helften parallel op dezelfde spanning van ${U} V.<br>Bereken het vermogen van de nieuwe schakeling.`, antw: 4 * P, dim: 'P', sig, eenheid: H.kies(['W', 'kW']),
      uitleg: H.uitw([`<i>P</i> = ${P} W bij <i>U</i> = ${U} V`], '<i>P</i><sub>nieuw</sub>', [`<i>R</i> = <i>U</i>/<i>I</i> met <i>I</i> = ${P} / ${U} = ${H.f(P / U, 3)} A → <i>R</i> = ${H.f(U * U / P, 3)} Ω`, `Halve lengte: <i>R</i> = ρ<i>l</i>/<i>A</i> wordt de helft, ${H.f(U * U / P / 2, 3)} Ω per stuk`, `Twee gelijke helften parallel: <i>R</i><sub>v</sub> = ${H.f(U * U / P / 4, 3)} Ω (een kwart van eerst)`, `<i>I</i> = ${U} / ${H.f(U * U / P / 4, 3)} = ${H.f(4 * P / U, 3)} A → <i>P</i> = <i>UI</i> = ${H.f(4 * P, 3)} W`, LET('Bij dezelfde spanning en een 4 keer zo kleine weerstand wordt het vermogen 4 keer zo groot.')]) }; } });

window.COMBI.v4h2 = L;
})();
