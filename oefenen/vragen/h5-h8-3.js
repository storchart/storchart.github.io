/* Individueel oefenen – HAVO 5 · H8 Energie · §8.3 Vermogen
   Bron: Polaris natuurkunde havo 5, blz. 76–81 (theorie blz. 76–77, opgaven 25–35).
   HAVO-niveau: P = W/t = E/t, kWh ↔ J, P = Fv bij constante snelheid. Passende vragen en sjablonen komen uit v5-h8-4.js
   (vwo §8.4 Vermogen) via H5H8.neem. Lichter dan vwo: geen stijgingshoeken (hoogteverschil gegeven of als percentage),
   geen oppervlakte onder een (P,t)-diagram, geen luchtweerstand ∝ v².
   Eigen havo-sommen: wielrenner in de sprint (voorbeeld 4), container hijsen, auto optrekken, kWh per km → motorkracht,
   fietser op een helling in procenten, e-bike met motor en trapkracht. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H5H8, G = K.G;
const Ek = '<i>E</i><sub>k</sub>', Ww = '<i>W</i><sub>w</sub>';

window.OEFENSETS['h5h8-3'] = K.schoon({
  titel: '§8.3 Vermogen',
  boek: 'Polaris havo 5, §8.3 (blz. 76–77)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', type: 'mc', info: 'Vermogen, de eenheden watt en kilowattuur en de formule <i>P</i> = <i>Fv</i>.',
    items: K.neem('v5h8-4', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't06', 't07', 't08', 't09', 't10', 't11', 't12']).concat([
    { id: 'h01', v: 'Hoe krijg je de energie in kWh met <i>E</i> = <i>Pt</i>?', o: ['Vermogen in kW en tijd in uur invullen', 'Vermogen in W en tijd in s invullen', 'Vermogen in kW en tijd in s invullen', 'Vermogen in W en tijd in min invullen'], a: 0,
      fb: [null, 'Dan krijg je joule.', 'Dan krijg je kilojoule.', 'Dat geeft geen gangbare eenheid.'],
      uitleg: 'kW × h = kWh. Zo is 2,0 kW × 3,0 h = 6,0 kWh.' },
    { id: 'h02', v: 'Uit welke twee formules volgt <i>P</i> = <i>Fv</i>?', o: ['<i>P</i> = <i>W</i>/<i>t</i> met <i>W</i> = <i>Fs</i>, en <i>v</i> = <i>s</i>/<i>t</i>', '<i>P</i> = <i>E</i>/<i>t</i> en <i>E</i><sub>k</sub> = ½<i>mv</i>²', '<i>F</i> = <i>ma</i> en <i>v</i> = <i>at</i>', '<i>W</i> = <i>Fs</i> en <i>E</i><sub>z</sub> = <i>mgh</i>'], a: 0,
      uitleg: '<i>P</i> = <i>W</i>/<i>t</i> = <i>Fs</i>/<i>t</i>, en bij constante snelheid is <i>s</i>/<i>t</i> = <i>v</i>: <i>P</i> = <i>Fv</i>.' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eén stap: <i>P</i> = <i>E</i>/<i>t</i>, <i>E</i> = <i>Pt</i> (ook in kWh) en <i>P</i> = <i>Fv</i>.',
    templates: K.neem('v5h8-4', 'basis', ['b-pet', 'b-ept', 'b-t', 'b-pfv', 'b-f', 'b-v']).concat([
    { id: 'b-kwh-j', titel: 'kWh omrekenen naar J', gen(H) {
        const e = H.n(0.2, 60, 2); const E = e.v * 3.6e6;
        return { tekst: `Een volle accu bevat ${e.t} kWh energie.<br>Reken dit om naar joule.`, antw: E, dim: 'E', sig: 2, eenheid: H.kies(['J', 'MJ']),
          valk: [[e.v * 3600, 'Reken ook kW om naar W: 1 kWh = 1000 W × 3600 s.'], [e.v * 1000, 'Je moet ook de uren omrekenen naar seconden.']],
          uitleg: H.uitw([`<i>E</i> = ${e.t} kWh`], '<i>E</i> in J', ['1 kWh = 1000 W × 3600 s = 3,6·10⁶ J', `<i>E</i> = ${e.t} × 3,6·10⁶ = ${H.f(E, 3)} J`]) }; } },
    { id: 'b-pw', titel: '<i>P</i> = <i>W</i>/<i>t</i>', gen(H) {
        const W = H.n(1.0, 9.0, 2), t = H.n(2.0, 30, 2); const P = W.v * 1000 / t.v;
        return { tekst: `Een hijskraan verricht ${W.t} kJ arbeid in ${t.t} s.<br>Bereken het vermogen van de kraan.`, antw: P, dim: 'P', sig: 2, eenheid: H.kies(['W', 'kW']),
          valk: [[W.v / t.v, 'Reken kJ om naar J.'], [W.v * 1000 * t.v, 'Vermogen is arbeid gedeeld door tijd.']],
          uitleg: H.uitw([`<i>W</i> = ${W.t} kJ = ${H.f(W.v * 1000, 3)} J`, `<i>t</i> = ${t.t} s`], '<i>P</i>', [`<i>P</i> = <i>W</i>/<i>t</i> = ${H.f(W.v * 1000, 3)} / ${t.t} = ${H.f(P, 3)} W`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', type: 'mc', info: 'Arbeid en vermogen vergelijken, kWh, en kracht en snelheid bij een constant vermogen.',
    items: K.neem('v5h8-4', 'uitleg', ['u01', 'u02', 'u03', 'u05', 'u06', 'u07', 'u08', 'u09']).concat([
    { id: 'h-optrekken', type: 'twee', v: 'Een auto trekt op met een constant motorvermogen.<br><b>Wordt de motorkracht groter of kleiner naarmate de auto sneller gaat?</b>', o1: ['Kleiner', 'Groter'], a1: 0,
      o2: ['<i>P</i> = <i>Fv</i> is constant: als <i>v</i> groter wordt, wordt <i>F</i> kleiner', '<i>P</i> = <i>Fv</i>: als <i>v</i> groter wordt, wordt <i>F</i> ook groter', 'De luchtweerstand wordt bij een hoge snelheid steeds kleiner', 'De massa van de auto neemt af'], a2: 0,
      fb1: [null, 'Kijk naar <i>P</i> = <i>Fv</i> met <i>P</i> constant.'], fb2: [null, 'Bij hetzelfde vermogen kan dat niet: het product <i>Fv</i> ligt vast.', 'De luchtweerstand wordt juist groter.', 'De massa verandert niet.'],
      uitleg: 'Bij een constant vermogen is <i>F</i>·<i>v</i> constant. Hoe sneller de auto, hoe kleiner de motorkracht, en dus ook de versnelling.' },
    { id: 'h-warmte', type: 'twee', v: 'Een auto trekt in 10 s op van 0 naar 100 km h⁻¹. Je berekent het vermogen met <i>P</i> = Δ<i>E</i><sub>k</sub>/<i>t</i>.<br><b>Is het echte motorvermogen groter of kleiner dan je uitkomst?</b>', o1: ['Groter', 'Kleiner'], a1: 0,
      o2: ['De motor moet ook de arbeid van de weerstandskrachten leveren (warmte)', 'De motor hoeft minder te leveren, want de lucht duwt de auto een stukje mee', 'De auto wordt tijdens het optrekken lichter', 'De arbeid van de motor is altijd precies gelijk aan Δ<i>E</i><sub>k</sub>'], a2: 0,
      fb1: [null, 'Denk aan de warmte die door de weerstandskrachten ontstaat.'], fb2: [null, 'Dat zou het vermogen juist kleiner maken, en het klopt niet.', 'De massa blijft gelijk.', 'Dat geldt alleen zonder weerstandskrachten.'],
      uitleg: 'De motor levert de toename van de kinetische energie én de warmte door de weerstandskrachten. Het echte vermogen is dus groter.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🚀', info: 'Meerdere stappen: vermogen bij optrekken met wrijving, hijsen, klimmen en <i>P</i> = <i>Fv</i>.',
    templates: K.neem('v5h8-4', 'gevorderd', ['g-trap', 'g-snelweg', 'g-waterpomp', 'g-et']).concat([
    { id: 'g-sprint', titel: 'Sprint: vermogen van de wielrenner', steun: ['b-pet'], gen(H) {
        const v1 = H.kies([50, 55, 60]), v2 = v1 + H.kies([10, 15, 20]), t = H.n(3.0, 6.0, 2), m = H.int(68, 85), Ww = H.int(6, 15) * 100; const a = v1 / 3.6, b = v2 / 3.6, dE = 0.5 * m * (b * b - a * a), W = dE + Ww, P = W / t.v;
        return { tekst: `Een wielrenner versnelt in ${t.t} s van ${v1} km h⁻¹ naar ${v2} km h⁻¹. De massa van wielrenner en fiets samen is ${m} kg. De wrijvingsarbeid bij deze sprint is −${Ww} J.<br>Bereken het vermogen dat de wielrenner levert.`, antw: P, dim: 'P', sig: 2, eenheid: H.kies(['W', 'kW']),
          valk: [[dE / t.v, 'De wielrenner moet ook de wrijvingsarbeid leveren.'], [(dE - Ww) / t.v, 'De wrijvingsarbeid is negatief: <i>W</i> + <i>W</i><sub>w</sub> = Δ<i>E</i><sub>k</sub>.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>t</i> = ${t.t} s`, `<i>v</i><sub>begin</sub> = ${H.f(a, 3)} m s⁻¹, <i>v</i><sub>eind</sub> = ${H.f(b, 3)} m s⁻¹`, `${Ww} = −${Ww} J`], '<i>P</i>', [`<i>W</i> + ${Ww} = Δ${Ek} → <i>W</i> − ${Ww} = ½ × ${m} × (${H.f(b, 3)}² − ${H.f(a, 3)}²) = ${H.f(dE, 3)} J`, `<i>W</i> = ${H.f(W, 3)} J`, `<i>P</i> = <i>W</i>/<i>t</i> = ${H.f(W, 3)} / ${t.t} = ${H.f(P, 3)} W`]) }; } },
    { id: 'g-container', titel: 'Container hijsen: vermogen', steun: ['b-v', 'b-pfv'], gen(H) {
        const m = H.int(10, 40), h = H.n(2.0, 8.0, 2), t = H.int(5, 25); const F = m * 1000 * G, v = h.v / t, P = F * v;
        return { tekst: `Een kraan hijst een container van ${m} ton met constante snelheid ${h.t} m omhoog in ${t} s.<br>Bereken het vermogen van de motor van de kraan. Verwaarloos wrijving.`, antw: P, dim: 'P', sig: 2, eenheid: H.kies(['W', 'kW']),
          valk: [[m * G * v, '1 ton = 1000 kg.'], [m * 1000 * v, 'De kracht is de zwaartekracht <i>mg</i>, niet de massa.']],
          uitleg: H.uitw([`<i>m</i> = ${m} ton = ${m}·10³ kg`, `<i>h</i> = ${h.t} m, <i>t</i> = ${t} s`], '<i>P</i>', ['constante snelheid → <i>F</i><sub>motor</sub> = <i>F</i><sub>z</sub>', `<i>F</i> = ${m}·10³ × 9,81 = ${H.f(F, 3)} N`, `<i>v</i> = <i>h</i>/<i>t</i> = ${h.t} / ${t} = ${H.f(v, 3)} m s⁻¹`, `<i>P</i> = <i>Fv</i> = ${H.f(F, 3)} × ${H.f(v, 3)} = ${H.f(P, 3)} W`, `(of <i>P</i> = <i>mgh</i>/<i>t</i>)`]) }; } },
    { id: 'g-optrek', titel: 'Auto trekt op: gemiddeld vermogen', steun: ['b-pet'], gen(H) {
        const m = H.int(10, 18) * 100, v = H.kies([80, 90, 100]), t = H.n(6.0, 14, 3); const vs = v / 3.6, E = 0.5 * m * vs * vs, P = E / t.v;
        return { tekst: `Een auto (${m} kg) trekt in ${t.t} s op van 0 naar ${v} km h⁻¹. Verwaarloos de weerstandskrachten.<br>Bereken het gemiddelde vermogen van de motor.`, antw: P, dim: 'P', sig: 3, eenheid: H.kies(['W', 'kW']),
          valk: [[0.5 * m * v * v / t.v, 'Reken de snelheid om naar m s⁻¹.'], [E, 'Dat is de energie. Deel nog door de tijd.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>t</i> = ${t.t} s`, `<i>v</i> = ${v} km h⁻¹ = ${H.f(vs, 3)} m s⁻¹`], '<i>P</i>', [`<i>W</i> = Δ${Ek} = ½ × ${m} × ${H.f(vs, 3)}² = ${H.f(E, 3)} J`, `<i>P</i> = <i>W</i>/<i>t</i> = ${H.f(E, 3)} / ${t.t} = ${H.f(P, 3)} W`]) }; } },
    { id: 'g-kwhkm', titel: 'Verbruik per km: motorkracht en vermogen', steun: ['b-kwh-j', 'b-pfv'], gen(H) {
        const e = H.n(0.12, 0.25, 2), v = H.kies([80, 100, 120, 130]), welk = H.int(0, 1); const F = e.v * 3.6e6 / 1000, P = F * v / 3.6;
        return { tekst: `Een elektrische auto rijdt met een constante snelheid van ${v} km h⁻¹. De motor levert dan ${e.t} kWh arbeid per kilometer.<br>Bereken ${welk ? 'het vermogen van de motor. Bereken eerst de motorkracht.' : 'de motorkracht.'}`, antw: welk ? P : F, dim: welk ? 'P' : 'F', sig: 2, eenheid: welk ? H.kies(['W', 'kW']) : 'N',
          valk: welk ? [[F * v, 'Reken de snelheid om naar m s⁻¹.'], [F, 'Dat is de kracht; gebruik nog <i>P</i> = <i>Fv</i>.']] : [[e.v * 3600, 'Reken kWh om naar J: 1 kWh = 3,6·10⁶ J.'], [e.v * 3.6e6, 'Deel de arbeid nog door de afstand: 1000 m.']],
          uitleg: H.uitw([`<i>W</i> = ${e.t} kWh = ${H.f(e.v * 3.6e6, 3)} J per 1000 m`].concat(welk ? [`<i>v</i> = ${v} km h⁻¹ = ${H.f(v / 3.6, 3)} m s⁻¹`] : []), welk ? '<i>P</i>' : '<i>F</i><sub>motor</sub>', [`<i>W</i> = <i>Fs</i> → <i>F</i> = ${H.f(e.v * 3.6e6, 3)} / 1000 = ${H.f(F, 3)} N`].concat(welk ? [`<i>P</i> = <i>Fv</i> = ${H.f(F, 3)} × ${H.f(v / 3.6, 3)} = ${H.f(P, 3)} W`] : [])) }; } },
    { id: 'g-col', titel: 'Fietser beklimt een col: vermogen', steun: ['b-pet'], gen(H) {
        const p = H.n(5.0, 9.0, 2), s = H.n(8, 20, 2), m = H.int(62, 80), t = H.int(45, 90); const h = p.v / 100 * s.v * 1000, E = m * G * h, P = E / (t * 60);
        return { tekst: `Een fietser (samen met de fiets ${m} kg) beklimt een col van ${s.t} km. Bij elke 100 m langs de weg stijgt de weg ${p.t} m. Hij doet er ${t} minuten over.<br>Bereken het vermogen dat hij minimaal levert. Bereken eerst het hoogteverschil.`, antw: P, dim: 'P', sig: 2,
          valk: [[m * G * s.v * 1000 / (t * 60), 'Gebruik het hoogteverschil, niet de lengte van de weg.'], [E / t, 'Reken de tijd om naar seconden.']],
          uitleg: H.uitw([`<i>s</i> = ${s.t} km, helling ${p.t} m per 100 m`, `<i>m</i> = ${m} kg, <i>t</i> = ${t} min = ${t * 60} s`], '<i>P</i>', [`<i>h</i> = ${p.t}/100 × ${H.f(s.v * 1000, 3)} = ${H.f(h, 3)} m`, `<i>E</i><sub>z</sub> = <i>mgh</i> = ${m} × 9,81 × ${H.f(h, 3)} = ${H.f(E, 3)} J`, `<i>P</i> = <i>E</i>/<i>t</i> = ${H.f(E, 3)} / ${t * 60} = ${H.f(P, 3)} W`, '(minimaal: zonder wrijving)']) }; } },
    { id: 'g-ebike', titel: 'E-bike: vermogen van de fietser', steun: ['b-f', 'b-pfv'], gen(H) {
        const v = H.n(4.0, 7.0, 2), Fw = H.int(20, 40), Pm = H.int(5, 15) * 10; const Fm = Pm / v.v, Ft = Fw - Fm, P = Ft * v.v;
        if (Ft < 4) return this.gen(H);
        return { tekst: `Je fietst met een constante snelheid van ${v.t} m s⁻¹ op een e-bike. De totale weerstandskracht is ${Fw} N. De motor levert een vermogen van ${Pm} W.<br>Bereken het vermogen waarmee jij trapt.`, antw: P, dim: 'P', sig: 2,
          valk: [[Fw * v.v, 'Dat is het totale vermogen. Een deel daarvan levert de motor.'], [Fw * v.v + Pm, 'Het vermogen van de motor moet je ervan aftrekken.']],
          uitleg: H.uitw([`<i>v</i> = ${v.t} m s⁻¹`, `<i>F</i><sub>w</sub> = ${Fw} N`, `<i>P</i><sub>motor</sub> = ${Pm} W`], '<i>P</i><sub>trap</sub>', [`<i>F</i><sub>motor</sub> = <i>P</i>/<i>v</i> = ${Pm} / ${v.t} = ${H.f(Fm, 3)} N`, `constante snelheid: <i>F</i><sub>trap</sub> = ${Fw} − ${H.f(Fm, 3)} = ${H.f(Ft, 3)} N`, `<i>P</i><sub>trap</sub> = <i>F</i><sub>trap</sub>·<i>v</i> = ${H.f(Ft, 3)} × ${v.t} = ${H.f(P, 3)} W`]) }; } }
  ])}
  ]
});
})();
