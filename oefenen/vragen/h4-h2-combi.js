/* Individueel oefenen – Combineren HAVO 4 · H2 Elektriciteit, sinds 17 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §2.1 + §2.2' … '§2.1 t/m §2.5' van; de engine verdeelt de paragrafen evenredig.
   HAVO-niveau (lichter dan v4-h2-combi.js): hoogstens drie korte stappen, ρ en e staan in de vraag (zoals in h4-h2-*.js),
   doorsnede in mm² gegeven, energie met ΔE = UIt (geen vermogen in H2). Geen opgaven uit h4-h2-toets.js hergebruikt
   (gloeidraad, verlengkabel, bliksem, achterruitverwarming, gemengde schakeling, sensorspanning).
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const STOF = { koper: [17e-9, '17·10⁻⁹'], aluminium: [27e-9, '27·10⁻⁹'], constantaan: [0.45e-6, '0,45·10⁻⁶'], nichroom: [1.1e-6, '1,1·10⁻⁶'] };
const RHO = n => `(ρ<sub>${n}</sub> = ${STOF[n][1]} Ω m)`;
const kom = x => String(x).replace('.', ',');
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §2.1 + §2.2 ═══════════ */
add([1, 2], { id: 'k-lading-ohm', titel: 'Lading door een weerstand', gen(H) {
    const R = H.n(10, 90, 2), U = H.n(3.0, 12, 2), t = H.int(2, 10), I = U.v / R.v, Q = I * t * 60;
    return { tekst: `Een weerstand van ${R.t} Ω is ${t} minuten aangesloten op ${U.t} V.<br>Bereken hoeveel lading er in die tijd door de weerstand gaat.`, antw: Q, dim: 'Q', sig: 2, eenheid: 'C',
      valk: [[I * t, 'Reken de tijd om naar seconden.'], [U.v * R.v * t * 60, 'Gebruik <i>I</i> = <i>U</i>/<i>R</i>, niet <i>U</i>·<i>R</i>.']],
      uitleg: H.uitw([`<i>R</i> = ${R.t} Ω, <i>U</i> = ${U.t} V`, `<i>t</i> = ${t} min = ${t * 60} s`], '<i>Q</i>', [`<i>I</i> = <i>U</i>/<i>R</i> = ${U.t} / ${R.t} = ${H.f(I, 3)} A`, `<i>Q</i> = <i>I</i>·<i>t</i> = ${H.f(I, 3)} × ${t * 60} = ${H.f(Q, 3)} C`]) }; } });

add([1, 2], { id: 'k-batterij-weerstand', titel: 'Hoe lang houdt de batterij het vol?', gen(H) {
    const C = H.kies([600, 800, 1200, 2000, 2500]), U = H.kies([1.5, 3.0, 4.5, 9.0]), R = H.n(20, 200, 2), I = U / R.v, t = C / 1000 / I;
    return { tekst: `Een batterij van ${kom(U)} V heeft een capaciteit van ${C} mAh. Er is een weerstand van ${R.t} Ω op aangesloten. De spanning blijft gelijk.<br>Bereken hoeveel uur de batterij stroom kan leveren.`, antw: t * 3600, dim: 't', sig: 2, eenheid: 'h',
      valk: [[C / I * 3600, 'Reken mAh om naar Ah, of de stroom naar mA.']],
      uitleg: H.uitw([`<i>U</i> = ${kom(U)} V, <i>R</i> = ${R.t} Ω`, `capaciteit = ${C} mAh = ${kom(C / 1000)} Ah`], '<i>t</i>', [`<i>I</i> = <i>U</i>/<i>R</i> = ${kom(U)} / ${R.t} = ${H.f(I, 3)} A`, `<i>t</i> = capaciteit / <i>I</i> = ${kom(C / 1000)} / ${H.f(I, 3)} = ${H.f(t, 3)} h`]) }; } });

add([1, 2], { id: 'k-dubbele-spanning', type: 'twee', v: 'Over een ohmse weerstand wordt de spanning twee keer zo groot gemaakt.<br><b>Hoeveel keer zo veel energie zet de weerstand per seconde om?</b>',
  o1: ['4 keer zo veel', '2 keer zo veel', 'Evenveel', '8 keer zo veel'], a1: 0,
  o2: ['Δ<i>E</i> = <i>U</i>·<i>I</i>·<i>t</i>: <i>U</i> wordt 2 keer zo groot en bij een ohmse weerstand <i>I</i> ook', 'Δ<i>E</i> = <i>U</i>·<i>I</i>·<i>t</i>: alleen <i>U</i> verandert, <i>I</i> blijft bij een ohmse weerstand gelijk', 'De weerstand wordt ook 2 keer zo groot, dus de energie per seconde blijft gelijk'], a2: 0,
  fb1: [null, 'Let op: ook de stroomsterkte verandert.', 'Een grotere spanning geeft meer energie per coulomb.', 'Alleen <i>U</i> en <i>I</i> veranderen, elk met een factor 2.'],
  uitleg: 'Bij een ohmse weerstand is <i>I</i> recht evenredig met <i>U</i>. Twee keer zo veel spanning geeft twee keer zo veel stroom. Δ<i>E</i> = <i>U</i>·<i>I</i>·<i>t</i> wordt dan 2 × 2 = 4 keer zo groot.' });

/* ═══════════ … + §2.3 ═══════════ */
add([1, 2, 3], { id: 'k-draad-energie', titel: 'Energie in een verwarmingsdraad', gen(H) {
    const l = H.n(0.50, 3.0, 2), A = H.kies([0.10, 0.20, 0.25, 0.50]), U = H.kies([6.0, 12, 24]), t = H.kies([10, 30, 60]), R = STOF.nichroom[0] * l.v / (A * 1e-6), I = U / R, En = U * I * t;
    return { tekst: `Een verwarmingsdraad van nichroom is ${l.t} m lang en heeft een doorsnede van ${kom(A)} mm². De draad is aangesloten op ${kom(U)} V. ${RHO('nichroom')}<br>Bereken hoeveel elektrische energie de draad in ${t} s omzet.`, antw: En, dim: 'E', sig: 2, eenheid: 'J',
      valk: [[U * U / (STOF.nichroom[0] * l.v / A) * t, 'Reken de doorsnede om van mm² naar m².']],
      uitleg: H.uitw([`<i>l</i> = ${l.t} m, <i>A</i> = ${kom(A)} mm² = ${H.f(A * 1e-6, 2)} m²`, `<i>U</i> = ${kom(U)} V, <i>t</i> = ${t} s`], 'Δ<i>E</i>', [`<i>R</i> = ρ·<i>l</i>/<i>A</i> = 1,1·10⁻⁶ × ${l.t} / ${H.f(A * 1e-6, 2)} = ${H.f(R, 3)} Ω`, `<i>I</i> = <i>U</i>/<i>R</i> = ${H.f(I, 3)} A`, `Δ<i>E</i> = <i>U</i>·<i>I</i>·<i>t</i> = ${kom(U)} × ${H.f(I, 3)} × ${t} = ${H.f(En, 3)} J`]) }; } });

add([1, 3], { id: 'k-dikke-draad-lading', type: 'twee', v: 'Twee draden van hetzelfde materiaal zijn even lang. Draad B heeft een <b>twee keer zo grote diameter</b> als draad A. Over beide draden staat dezelfde spanning.<br><b>Hoeveel lading gaat er per seconde door draad B, vergeleken met draad A?</b>',
  o1: ['4 keer zo veel', '2 keer zo veel', 'Evenveel', 'De helft'], a1: 0,
  o2: ['De doorsnede is 4 keer zo groot, dus de weerstand 4 keer zo klein en de stroom 4 keer zo groot', 'De diameter is 2 keer zo groot, dus de weerstand 2 keer zo klein en de stroom 2 keer zo groot', 'Bij dezelfde spanning gaat er per seconde altijd evenveel lading door, hoe dik de draad ook is'], a2: 0,
  fb1: [null, 'De doorsnede hangt af van de diameter in het kwadraat.', 'De weerstand hangt af van de doorsnede.', 'Een dikkere draad heeft juist minder weerstand.'],
  uitleg: '<i>A</i> = ¼π<i>d</i>²: twee keer zo grote diameter geeft een 4 keer zo grote doorsnede. <i>R</i> = ρ<i>l</i>/<i>A</i> wordt 4 keer zo klein, dus <i>I</i> = <i>Q</i>/<i>t</i> wordt 4 keer zo groot.' });

add([2, 3], { id: 'k-draad-stroom', titel: 'Stroom door een draad', gen(H) {
    const st = H.kies(['constantaan', 'nichroom']), l = H.n(1.0, 10, 2), A = H.kies([0.10, 0.20, 0.25, 0.50]), U = H.n(1.5, 12, 2), R = STOF[st][0] * l.v / (A * 1e-6), I = U.v / R;
    return { tekst: `Een ${st}draad is ${l.t} m lang en heeft een doorsnede van ${kom(A)} mm². Over de draad staat ${U.t} V. ${RHO(st)}<br>Bereken de stroomsterkte door de draad.`, antw: I, dim: 'Ia', sig: 2, eenheid: H.kies(['A', 'mA']),
      valk: [[U.v / (STOF[st][0] * l.v / A), 'Reken de doorsnede om naar m²: 1 mm² = 1·10⁻⁶ m².'], [U.v * R, 'Gebruik <i>I</i> = <i>U</i>/<i>R</i>.']],
      uitleg: H.uitw([`<i>l</i> = ${l.t} m, <i>A</i> = ${kom(A)} mm² = ${H.f(A * 1e-6, 2)} m², ρ = ${STOF[st][1]} Ω m`, `<i>U</i> = ${U.t} V`], '<i>I</i>', [`<i>R</i> = ρ·<i>l</i>/<i>A</i> = ${STOF[st][1]} × ${l.t} / ${H.f(A * 1e-6, 2)} = ${H.f(R, 3)} Ω`, `<i>I</i> = <i>U</i>/<i>R</i> = ${U.t} / ${H.f(R, 3)} = ${H.f(I, 3)} A`]) }; } });

add([2, 3], { id: 'k-draad-meting', titel: 'Lengte van een draad uit een meting', gen(H) {
    const st = H.kies(['constantaan', 'nichroom']), A = H.kies([0.10, 0.20, 0.25, 0.50]), U = H.n(2.0, 9.0, 2), I = H.n(0.10, 0.90, 2), R = U.v / I.v, l = R * A * 1e-6 / STOF[st][0];
    return { tekst: `Over een stuk ${st}draad met een doorsnede van ${kom(A)} mm² meet je een spanning van ${U.t} V en een stroomsterkte van ${I.t} A. ${RHO(st)}<br>Bereken de lengte van de draad.`, antw: l, dim: 'L', sig: 2, eenheid: 'm',
      valk: [[R * A / STOF[st][0], 'Reken de doorsnede om naar m².']],
      uitleg: H.uitw([`<i>U</i> = ${U.t} V, <i>I</i> = ${I.t} A`, `<i>A</i> = ${kom(A)} mm² = ${H.f(A * 1e-6, 2)} m²`], '<i>l</i>', [`<i>R</i> = <i>U</i>/<i>I</i> = ${U.t} / ${I.t} = ${H.f(R, 3)} Ω`, `<i>R</i> = ρ·<i>l</i>/<i>A</i> → <i>l</i> = <i>R</i>·<i>A</i>/ρ = ${H.f(R, 3)} × ${H.f(A * 1e-6, 2)} / ${STOF[st][1]} = ${H.f(l, 3)} m`]) }; } });

/* ═══════════ … + §2.4 ═══════════ */
add([1, 4], { id: 'k-lampjes-capaciteit', titel: 'Parallelle lampjes op een batterij', gen(H) {
    const n = H.int(2, 4), I = H.n(0.10, 0.40, 2), C = H.kies([1.2, 2.0, 2.5, 3.0]), t = C / (n * I.v);
    return { tekst: `${n} gelijke lampjes zijn parallel aangesloten op een batterij met een capaciteit van ${kom(C)} Ah. Door elk lampje loopt ${I.t} A.<br>Bereken hoeveel uur de batterij de lampjes kan laten branden.`, antw: t * 3600, dim: 't', sig: 2, eenheid: 'h',
      valk: [[C / I.v * 3600, `De batterij levert de totale stroom: ${n} × ${I.t} A.`]],
      uitleg: H.uitw([`${n} lampjes parallel, elk ${I.t} A`, `capaciteit = ${kom(C)} Ah`], '<i>t</i>', [`Parallel: <i>I</i><sub>tot</sub> = ${n} × ${I.t} = ${H.f(n * I.v, 3)} A`, `<i>t</i> = ${kom(C)} / ${H.f(n * I.v, 3)} = ${H.f(t, 3)} h`]) }; } });

add([1, 4], { id: 'k-serie-lading', type: 'twee', v: 'Een groot en een klein lampje staan in serie op een batterij. Het grote lampje brandt feller.<br><b>Door welk lampje gaat per seconde de meeste lading?</b>',
  o1: ['Door beide evenveel', 'Door het grote lampje', 'Door het kleine lampje'], a1: 0,
  o2: ['In een serieschakeling is de stroomsterkte overal gelijk, en <i>I</i> = <i>Q</i>/<i>t</i>', 'Het fellere lampje krijgt meer stroom, en meer stroom is meer lading', 'De lading raakt voor een deel op in het lampje dat het eerst komt'], a2: 0,
  fb1: [null, 'Feller branden komt door een grotere spanning over het lampje, niet door meer stroom.', 'In serie is de stroom overal even groot.'],
  uitleg: 'In een serieschakeling is er maar één stroomkring: de stroomsterkte is overal gelijk. Er gaat dus per seconde evenveel lading door beide lampjes. Het grote lampje heeft wel een grotere spanning en zet zo meer energie om.' });

add([2, 4], { id: 'k-lampje-serie', titel: 'Weerstand van een lampje in serie', gen(H) {
    const U = H.kies([6.0, 9.0, 12]), R = H.kies([10, 15, 22, 33]), I = H.n(0.10, 0.30, 2), UR = I.v * R, UL = U - UR;
    if (UL < 0.8) return this.gen(H);
    const RL = UL / I.v;
    return { tekst: `Een lampje staat in serie met een weerstand van ${R} Ω op een spanningsbron van ${kom(U)} V. De stroomsterkte is ${I.t} A.<br>Bereken de weerstand van het lampje.`, antw: RL, dim: 'R', sig: 2, eenheid: 'Ω',
      valk: [[U / I.v, `Dat is de totale weerstand; trek de weerstand van ${R} Ω er nog van af.`]],
      uitleg: H.uitw([`<i>U</i><sub>bron</sub> = ${kom(U)} V, <i>R</i> = ${R} Ω`, `<i>I</i> = ${I.t} A`], '<i>R</i><sub>lampje</sub>', [`<i>U</i><sub>R</sub> = <i>I</i>·<i>R</i> = ${I.t} × ${R} = ${H.f(UR, 3)} V`, `<i>U</i><sub>lampje</sub> = ${kom(U)} − ${H.f(UR, 3)} = ${H.f(UL, 3)} V`, `<i>R</i><sub>lampje</sub> = ${H.f(UL, 3)} / ${I.t} = ${H.f(RL, 3)} Ω`]) }; } });

add([2, 4], { id: 'k-serie-parallel-stroom', type: 'twee', v: 'Twee gelijke ohmse weerstanden staan eerst in serie en daarna parallel op dezelfde spanningsbron.<br><b>Hoe verandert de stroomsterkte door de bron?</b>',
  o1: ['Die wordt 4 keer zo groot', 'Die wordt 2 keer zo groot', 'Die blijft gelijk', 'Die wordt 2 keer zo klein'], a1: 0,
  o2: ['In serie is <i>R</i><sub>tot</sub> = 2<i>R</i>, parallel ½<i>R</i>: de totale weerstand wordt 4 keer zo klein', 'Parallel kan de stroom door twee takken in plaats van één, dus 2 keer zo veel stroom', 'De bron levert altijd dezelfde stroom, hoe je de weerstanden ook schakelt'], a2: 0,
  fb1: [null, 'Reken de totale weerstand in beide gevallen uit.', 'De totale weerstand verandert.', 'Parallel is de totale weerstand juist kleiner.'],
  uitleg: 'Serie: <i>R</i><sub>tot</sub> = <i>R</i> + <i>R</i> = 2<i>R</i>. Parallel: 1/<i>R</i><sub>tot</sub> = 2/<i>R</i>, dus <i>R</i><sub>tot</sub> = ½<i>R</i>. Dat is 4 keer zo klein, dus bij dezelfde spanning is <i>I</i> = <i>U</i>/<i>R</i><sub>tot</sub> 4 keer zo groot.' });

add([3, 4], { id: 'k-draden-serie', titel: 'Twee draden achter elkaar', gen(H) {
    const l1 = H.n(1.0, 5.0, 2), l2 = H.n(1.0, 5.0, 2), A = H.kies([0.10, 0.20, 0.50]), R1 = STOF.constantaan[0] * l1.v / (A * 1e-6), R2 = STOF.nichroom[0] * l2.v / (A * 1e-6);
    return { tekst: `Een constantaandraad van ${l1.t} m en een nichroomdraad van ${l2.t} m worden achter elkaar (in serie) geschakeld. Beide draden hebben een doorsnede van ${kom(A)} mm². ${RHO('constantaan')} ${RHO('nichroom')}<br>Bereken de totale weerstand.`, antw: R1 + R2, dim: 'R', sig: 2, eenheid: 'Ω',
      valk: [[R1 * R2 / (R1 + R2), 'In serie tel je de weerstanden op.'], [(R1 + R2) * 1e-6, 'Reken de doorsnede om naar m².']],
      uitleg: H.uitw([`<i>A</i> = ${kom(A)} mm² = ${H.f(A * 1e-6, 2)} m²`], '<i>R</i><sub>tot</sub>', [`<i>R</i><sub>constantaan</sub> = 0,45·10⁻⁶ × ${l1.t} / ${H.f(A * 1e-6, 2)} = ${H.f(R1, 3)} Ω`, `<i>R</i><sub>nichroom</sub> = 1,1·10⁻⁶ × ${l2.t} / ${H.f(A * 1e-6, 2)} = ${H.f(R2, 3)} Ω`, `Serie: <i>R</i><sub>tot</sub> = ${H.f(R1, 3)} + ${H.f(R2, 3)} = ${H.f(R1 + R2, 3)} Ω`]) }; } });

add([3, 4], { id: 'k-draad-knippen', type: 'twee', v: 'Een draad heeft een weerstand van 20 Ω. Je knipt de draad doormidden en schakelt de twee helften parallel.<br><b>Hoe groot is de totale weerstand nu?</b>',
  o1: ['5 Ω', '10 Ω', '20 Ω', '40 Ω'], a1: 0,
  o2: ['Elke helft is half zo lang en heeft 10 Ω; twee keer 10 Ω parallel geeft 5 Ω', 'Elke helft houdt een weerstand van 20 Ω; twee keer 20 Ω parallel geeft 10 Ω', 'Het is nog steeds dezelfde hoeveelheid draad, dus de weerstand blijft 20 Ω'], a2: 0,
  fb1: [null, 'Dat is de weerstand van één helft.', 'De lengte en de schakeling veranderen.', 'Parallel wordt de weerstand juist kleiner.'],
  uitleg: '<i>R</i> is recht evenredig met de lengte: elke helft heeft 10 Ω. Twee gelijke weerstanden parallel: <i>R</i><sub>tot</sub> = ½ × 10 = 5 Ω.' });

/* ═══════════ … + §2.5 ═══════════ */
add([1, 5], { id: 'k-ntc-energie', titel: 'Energie in een NTC', gen(H) {
    const U = H.kies([5.0, 6.0, 9.0, 12]), R = H.kies([100, 220, 330, 470]), Rn = H.n(100, 900, 2), I = U / (R + Rn.v), Un = I * Rn.v, t = H.kies([10, 30, 60]), En = Un * I * t;
    return { tekst: `Een NTC staat in serie met een vaste weerstand van ${R} Ω op ${kom(U)} V. Bij de temperatuur in de kamer is de weerstand van de NTC ${Rn.t} Ω.<br>Bereken hoeveel elektrische energie de NTC in ${t} s omzet.`, antw: En, dim: 'E', sig: 2, eenheid: H.kies(['J', 'mJ']),
      valk: [[U * U / Rn.v * t, 'De NTC staat in serie met de vaste weerstand: gebruik de totale weerstand voor de stroom.'], [U * I * t, 'Gebruik de spanning over de NTC, niet de bronspanning.']],
      uitleg: H.uitw([`<i>U</i> = ${kom(U)} V, <i>R</i> = ${R} Ω, <i>R</i><sub>NTC</sub> = ${Rn.t} Ω`, `<i>t</i> = ${t} s`], 'Δ<i>E</i>', [`<i>I</i> = <i>U</i>/<i>R</i><sub>tot</sub> = ${kom(U)} / ${H.f(R + Rn.v, 3)} = ${H.f(I, 3)} A`, `<i>U</i><sub>NTC</sub> = <i>I</i>·<i>R</i><sub>NTC</sub> = ${H.f(Un, 3)} V`, `Δ<i>E</i> = <i>U</i>·<i>I</i>·<i>t</i> = ${H.f(Un, 3)} × ${H.f(I, 3)} × ${t} = ${H.f(En, 3)} J`]) }; } });

add([3, 5], { id: 'k-ntc-draad', titel: 'Sensorspanning met een draad als vaste weerstand', gen(H) {
    const l = H.n(0.50, 2.0, 2), A = H.kies([0.010, 0.020, 0.050]), R = STOF.constantaan[0] * l.v / (A * 1e-6), Rn = H.n(20, 90, 2), U = H.kies([5.0, 6.0, 9.0]), Un = U * Rn.v / (R + Rn.v);
    return { tekst: `In een sensorschakeling staat een NTC in serie met een constantaandraad van ${l.t} m lang en ${kom(A)} mm² doorsnede, op ${kom(U)} V. De NTC heeft nu een weerstand van ${Rn.t} Ω. ${RHO('constantaan')}<br>Bereken de sensorspanning over de NTC.`, antw: Un, dim: 'U', sig: 2, eenheid: 'V',
      valk: [[U - Un, 'Dat is de spanning over de draad.'], [U * Rn.v / (R * 1e-6 + Rn.v), 'Reken de doorsnede om naar m².']],
      uitleg: H.uitw([`<i>l</i> = ${l.t} m, <i>A</i> = ${kom(A)} mm² = ${H.f(A * 1e-6, 2)} m²`, `<i>R</i><sub>NTC</sub> = ${Rn.t} Ω, <i>U</i> = ${kom(U)} V`], '<i>U</i><sub>NTC</sub>', [`<i>R</i><sub>draad</sub> = 0,45·10⁻⁶ × ${l.t} / ${H.f(A * 1e-6, 2)} = ${H.f(R, 3)} Ω`, `<i>I</i> = ${kom(U)} / (${H.f(R, 3)} + ${Rn.t}) = ${H.f(U / (R + Rn.v), 3)} A`, `<i>U</i><sub>NTC</sub> = <i>I</i>·<i>R</i><sub>NTC</sub> = ${H.f(Un, 3)} V`]) }; } });

add([4, 5], { id: 'k-gemengd-U', titel: 'Spanning over de serieweerstand', gen(H) {
    const R1 = H.kies([10, 20, 30, 60]), R2 = H.kies([10, 20, 30, 60]), R3 = H.kies([5, 10, 15, 22]), U = H.kies([6.0, 9.0, 12]), Rp = R1 * R2 / (R1 + R2), I = U / (Rp + R3), U3 = I * R3;
    return { tekst: `<i>R</i>₁ = ${R1} Ω en <i>R</i>₂ = ${R2} Ω staan parallel. Daarmee in serie staat <i>R</i>₃ = ${R3} Ω. De schakeling is aangesloten op ${kom(U)} V.<br>Bereken de spanning over <i>R</i>₃.`, antw: U3, dim: 'U', sig: 2, eenheid: 'V',
      valk: [[U * R3 / (R1 + R2 + R3), '<i>R</i>₁ en <i>R</i>₂ staan parallel: bereken eerst hun vervangingsweerstand.'], [U - U3, 'Dat is de spanning over het parallelle deel.']],
      uitleg: H.uitw([`<i>R</i>₁ = ${R1} Ω ∥ <i>R</i>₂ = ${R2} Ω, in serie met <i>R</i>₃ = ${R3} Ω`, `<i>U</i> = ${kom(U)} V`], '<i>U</i>₃', [`1/<i>R</i><sub>p</sub> = 1/${R1} + 1/${R2} → <i>R</i><sub>p</sub> = ${H.f(Rp, 3)} Ω`, `<i>R</i><sub>tot</sub> = ${H.f(Rp, 3)} + ${R3} = ${H.f(Rp + R3, 3)} Ω → <i>I</i> = ${kom(U)} / ${H.f(Rp + R3, 3)} = ${H.f(I, 3)} A`, `<i>U</i>₃ = <i>I</i>·<i>R</i>₃ = ${H.f(I, 3)} × ${R3} = ${H.f(U3, 3)} V`]) }; } });

add([2, 5], { id: 'k-ldr-licht', type: 'twee', v: 'Een LDR staat in serie met een vaste (ohmse) weerstand op een batterij. Het wordt donkerder.<br><b>Wat gebeurt er met de spanning over de vaste weerstand?</b>',
  o1: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk'], a1: 0,
  o2: ['<i>R</i><sub>LDR</sub> wordt groter, dus de stroom kleiner; <i>U</i> = <i>I</i>·<i>R</i> over de vaste weerstand wordt kleiner', '<i>R</i><sub>LDR</sub> wordt kleiner, dus de stroom groter; <i>U</i> = <i>I</i>·<i>R</i> over de vaste weerstand wordt groter', 'De weerstand van een vaste weerstand verandert niet, dus blijft de spanning erover ook gelijk'], a2: 0,
  fb1: [null, 'Bij minder licht wordt de LDR-weerstand groter.', 'De totale weerstand verandert, dus de stroom ook.'],
  uitleg: 'In het donker is de weerstand van een LDR groot. De totale weerstand wordt groter, dus de stroom kleiner. Over de vaste weerstand geldt <i>U</i> = <i>I</i>·<i>R</i>: die spanning wordt kleiner (en de spanning over de LDR groter).' });

window.COMBI.h4h2 = L;
})();
