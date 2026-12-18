/* Individueel oefenen – HAVO 5 · H8 Energie · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde opgaven over het hele
   hoofdstuk (hieronder, naar Polaris havo Toets A: NederDrone (snelheid, val zonder afremmen, propellerstraal met gegeven formule,
   batterij opladen, waterstof per uur) en wielrennen met een motor (tijdwinst op de Cauberg, accu met energiedichtheid);
   en de toetsvoorbereiding: auto botst tegen een muur, pen met een veer).
   Stookwaarden en de formule voor het motorvermogen van de drone staan (zoals in de toets) in de vraag.
   Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H5H8, G = K.G;
const Ek = '<i>E</i><sub>k</sub>', Ez = '<i>E</i><sub>z</sub>';

window.OEFENSETS['h5h8-toets'] = K.schoon({
  type: 'toets',
  titel: 'Toets hoofdstuk 8 – Energie',
  boek: 'Polaris havo 5, hoofdstuk 8',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en BiNaS bij de hand.',
  delen: [
    { par: 'h5h8-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h5h8-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h5h8-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h5h8-4', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h5h8-5', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 3,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-drone-v', titel: 'Drone: snelheid uit de kinetische energie', punten: 3, gen(H) {
        const m = H.n(10, 16, 3), E = H.n(1.2, 2.4, 3); const v = Math.sqrt(2 * E.v * 1000 / m.v);
        return { tekst: `Een drone met een massa van ${m.t} kg vliegt op constante hoogte met een kinetische energie van ${E.t} kJ.<br>Bereken de snelheid van de drone.`, antw: v, dim: 'v', sig: 3,
          valk: [[Math.sqrt(2 * E.v / m.v), 'Reken kJ om naar J.'], [Math.sqrt(E.v * 1000 / m.v), 'Vergeet de ½ niet: <i>v</i> = √(2' + Ek + '/<i>m</i>).']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `${Ek} = ${E.t} kJ = ${H.f(E.v * 1000, 3)} J`], '<i>v</i>', [`${Ek} = ½<i>mv</i>² → <i>v</i> = √(2${Ek}/<i>m</i>) = √(2 × ${H.f(E.v * 1000, 3)} / ${m.t}) = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'c-drone-val', titel: 'Drone valt: kinetische energie op de grond', punten: 3, gen(H) {
        const m = H.n(10, 16, 3), E = H.n(1.2, 2.4, 3), h = H.int(30, 70); const Ezv = m.v * G * h, Et = E.v * 1000 + Ezv;
        return { tekst: `Een drone (${m.t} kg) vliegt op ${h} m hoogte met een kinetische energie van ${E.t} kJ. De drone valt zonder af te remmen naar de grond. Verwaarloos de luchtweerstand.<br>Bereken de kinetische energie waarmee de drone de grond raakt.`, antw: Et, dim: 'E', sig: 2, eenheid: 'kJ',
          valk: [[Ezv, 'De drone had al kinetische energie; tel die erbij op.'], [E.v * 1000, 'Ook de zwaarte-energie wordt kinetische energie.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>h</i> = ${h} m`, `${Ek},begin = ${E.t} kJ`], `${Ek},grond`, [`${Ez} = <i>mgh</i> = ${m.t} × 9,81 × ${h} = ${H.f(Ezv, 3)} J`, `wet van behoud van energie: ${Ek},grond = ${Ek},begin + ${Ez} = ${H.f(E.v * 1000, 3)} + ${H.f(Ezv, 3)} = ${H.f(Et, 3)} J`]) }; } },
    { id: 'c-drone-r', titel: 'Drone: straal van de propeller (formule gegeven)', punten: 3, gen(H) {
        const n = H.kies([8, 12, 16]), mt = H.n(10, 16, 3), Pt = H.n(0.8, 1.6, 2); const m = mt.v / n, P = Pt.v * 1000 / n, r = 22.2 * m * Math.sqrt(m) / P;
        return { tekst: `Een drone (${mt.t} kg) heeft ${n} motoren. Het vermogen dat één motor nodig heeft om te zweven is <i>P</i> = <i>K</i>·<i>m</i>√<i>m</i>/<i>r</i>. Hierin is <i>m</i> de massa die één motor draagt, <i>r</i> de straal van de propeller en <i>K</i> = 22,2. Het totale vermogen om te zweven is ${Pt.t} kW.<br>Bereken de straal van de propeller.`, antw: r, dim: 'L', sig: 2, eenheid: H.kies(['m', 'cm']),
          valk: [[22.2 * mt.v * Math.sqrt(mt.v) / P, 'Elke motor draagt maar een deel van de massa: deel door ' + n + '.'], [22.2 * m * Math.sqrt(m) / (Pt.v * 1000), 'Gebruik het vermogen van één motor.']],
          uitleg: H.uitw([`${n} motoren, <i>m</i><sub>totaal</sub> = ${mt.t} kg`, `<i>P</i><sub>totaal</sub> = ${Pt.t} kW`], '<i>r</i>', [`<i>P</i> per motor = ${H.f(Pt.v * 1000, 3)} / ${n} = ${H.f(P, 3)} W`, `<i>m</i> per motor = ${mt.t} / ${n} = ${H.f(m, 3)} kg`, `<i>r</i> = <i>K</i>·<i>m</i>√<i>m</i>/<i>P</i> = 22,2 × ${H.f(m, 3)} × √${H.f(m, 3)} / ${H.f(P, 3)} = ${H.f(r, 3)} m`]) }; } },
    { id: 'c-drone-laden', titel: 'Drone: batterij opladen tijdens het vliegen', punten: 4, gen(H) {
        const Pn = H.int(7, 10) * 100, Pv = H.int(40, 60) * 10, E = H.n(0.25, 0.60, 2); const Pl = Pn - Pv, t = E.v * 3.6e6 / Pl;
        if (Pl < 100) return this.gen(H);
        return { tekst: `De brandstofcel van een drone levert een nuttig vermogen van ${Pn} W. Voor het vliegen is ${Pv} W nodig; de rest wordt gebruikt om een batterij op te laden. Een volle batterij bevat ${E.t} kWh.<br>Bereken hoeveel minuten het duurt om een lege batterij volledig op te laden.`, antw: t, dim: 't', sig: 2, eenheid: 'min',
          valk: [[E.v * 3.6e6 / Pn, 'Alleen het vermogen dat over is na het vliegen gaat naar de batterij.'], [E.v * 3600 / Pl, 'Reken kWh om naar J: 1 kWh = 3,6·10⁶ J.']],
          uitleg: H.uitw([`<i>P</i><sub>nuttig</sub> = ${Pn} W, <i>P</i><sub>vliegen</sub> = ${Pv} W`, `<i>E</i> = ${E.t} kWh = ${H.f(E.v * 3.6e6, 3)} J`], '<i>t</i>', [`<i>P</i><sub>opladen</sub> = ${Pn} − ${Pv} = ${Pl} W`, `<i>t</i> = <i>E</i>/<i>P</i> = ${H.f(E.v * 3.6e6, 3)} / ${Pl} = ${H.f(t, 3)} s = ${H.f(t / 60, 3)} min`]) }; } },
    { id: 'c-drone-h2', titel: 'Drone: waterstof per uur', punten: 4, gen(H) {
        const Pn = H.int(6, 10) * 100, e = H.int(45, 60), u = H.kies([1, 2, 3]); const Pi = Pn / (e / 100), m = Pi * 3600 * u / 120e6;
        return { tekst: `De brandstofcel van een drone levert een nuttig vermogen van ${Pn} W met een rendement van ${e}%. De waterstof heeft een stookwaarde van 120 MJ kg⁻¹.<br>Bereken hoeveel gram waterstof er nodig is om ${u === 1 ? 'een uur' : u + ' uur'} te vliegen.`, antw: m, dim: 'm', sig: 2, eenheid: 'g',
          valk: [[Pn * 3600 * u / 120e6, 'Er is meer chemische energie nodig: deel door het rendement.'], [Pi * u / 120e6, 'Reken de tijd om naar seconden.']],
          uitleg: H.uitw([`<i>P</i><sub>nuttig</sub> = ${Pn} W, η = ${e}%`, `<i>r</i><sub>m</sub> = 120·10⁶ J kg⁻¹`, `<i>t</i> = ${u * 3600} s`], '<i>m</i>', [`<i>P</i><sub>in</sub> = <i>P</i><sub>nuttig</sub>/η = ${Pn} / ${H.f(e / 100, 2)} = ${H.f(Pi, 3)} W`, `<i>E</i><sub>ch</sub> = ${H.f(Pi, 3)} × ${u * 3600} = ${H.f(Pi * 3600 * u, 3)} J`, `<i>m</i> = <i>E</i><sub>ch</sub>/<i>r</i><sub>m</sub> = ${H.f(m, 3)} kg = ${H.f(m * 1000, 3)} g`]) }; } },
    { id: 'c-cauberg', titel: 'Wielrennen met een motor: tijdwinst', punten: 4, gen(H) {
        const h = H.int(50, 90), m = H.int(70, 90), Pr = H.int(30, 45) * 10, Pm = H.int(10, 18) * 10; const E = m * G * h, t1 = E / Pr, t2 = E / (Pr + Pm), dt = t1 - t2;
        return { tekst: `Een heuvel heeft een hoogteverschil van ${h} m. Een wielrenner (samen met fiets ${m} kg) levert zelf een vermogen van ${Pr} W. In zijn fiets zit een verboden motor die nog eens ${Pm} W mechanisch vermogen levert. Verwaarloos alle wrijving.<br>Bereken de tijdwinst die de motor op deze klim oplevert.`, antw: dt, dim: 't', sig: 2,
          valk: [[t1, 'Dat is de tijd zonder motor. Gevraagd is het verschil.'], [E / Pm, 'De renner en de motor leveren samen vermogen.']],
          uitleg: H.uitw([`<i>h</i> = ${h} m, <i>m</i> = ${m} kg`, `<i>P</i><sub>renner</sub> = ${Pr} W, <i>P</i><sub>motor</sub> = ${Pm} W`], 'Δ<i>t</i>', [`<i>W</i> = ${Ez} = ${m} × 9,81 × ${h} = ${H.f(E, 3)} J`, `zonder motor: <i>t</i> = ${H.f(E, 3)} / ${Pr} = ${H.f(t1, 3)} s`, `met motor: <i>t</i> = ${H.f(E, 3)} / ${Pr + Pm} = ${H.f(t2, 3)} s`, `Δ<i>t</i> = ${H.f(t1, 3)} − ${H.f(t2, 3)} = ${H.f(dt, 3)} s`]) }; } },
    { id: 'c-accu-tijd', titel: 'Verborgen accu: hoe lang kan de motor draaien?', punten: 3, gen(H) {
        const d = H.int(15, 25) * 10, m = H.n(0.5, 1.0, 2), P = H.int(15, 30) * 10; const E = d * m.v, t = E / P;
        return { tekst: `In het frame van een racefiets zit een Li-ion-accu van ${m.t} kg met een energiedichtheid van ${d} Wh kg⁻¹. De motor heeft een elektrisch vermogen van ${P} W.<br>Bereken hoe lang de accu de motor van energie kan voorzien.`, antw: t * 3600, dim: 't', sig: 2, eenheid: H.kies(['h', 'min']),
          valk: [[d / P * 3600, 'Vermenigvuldig de energiedichtheid eerst met de massa.'], [E * P * 3600, 'Gebruik <i>t</i> = <i>E</i>/<i>P</i>.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, ${d} Wh kg⁻¹`, `<i>P</i> = ${P} W`], '<i>t</i>', [`<i>E</i> = ${d} × ${m.t} = ${H.f(E, 3)} Wh`, `<i>t</i> = <i>E</i>/<i>P</i> = ${H.f(E, 3)} / ${P} = ${H.f(t, 3)} h = ${H.f(t * 60, 3)} min`]) }; } },
    { id: 'c-botsing', titel: 'Auto botst tegen een muur: remkracht', punten: 3, gen(H) {
        const m = H.int(9, 16) * 100, v = H.kies([30, 40, 50, 60]), s = H.int(30, 70); const vs = v / 3.6, E = 0.5 * m * vs * vs, F = E / (s / 100);
        return { tekst: `Bij een botsproef rijdt een auto (${m} kg) met ${v} km h⁻¹ tegen een muur. De kreukelzone wordt ${s} cm ingedrukt tot de auto stilstaat.<br>Bereken de gemiddelde kracht op de auto tijdens de botsing.`, antw: F, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
          valk: [[0.5 * m * v * v / (s / 100), 'Reken de snelheid om naar m s⁻¹.'], [E / s, 'Reken de afstand om naar meter.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>v</i> = ${v} km h⁻¹ = ${H.f(vs, 3)} m s⁻¹`, `<i>s</i> = ${s} cm = ${H.f(s / 100, 3)} m`], '<i>F</i>', [`${Ek} = ½ × ${m} × ${H.f(vs, 3)}² = ${H.f(E, 3)} J`, `<i>W</i> = Δ${Ek} → <i>F</i>·<i>s</i> = ${H.f(E, 3)} J (de kracht is tegengesteld aan de beweging)`, `<i>F</i> = ${H.f(E, 3)} / ${H.f(s / 100, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'c-pen', titel: 'Pen met een veer: snelheid', punten: 3, gen(H) {
        const F = H.n(2.0, 6.0, 2), s = H.int(15, 30), m = H.int(30, 80); const W = F.v * s / 100, v = Math.sqrt(2 * W / (m / 1000));
        return { tekst: `Je duwt met een gemiddelde kracht van ${F.t} N de veer van een speelgoedkanon ${s} cm in. Daarmee schiet je een balletje van ${m} g weg. Alle arbeid wordt kinetische energie van het balletje.<br>Bereken de snelheid van het balletje.`, antw: v, dim: 'v', sig: 2,
          valk: [[Math.sqrt(2 * W / m), 'Reken de massa om naar kg.'], [Math.sqrt(2 * F.v * s / (m / 1000)), 'Reken de afstand om naar meter.']],
          uitleg: H.uitw([`<i>F</i> = ${F.t} N, <i>s</i> = ${s} cm = ${H.f(s / 100, 3)} m`, `<i>m</i> = ${m} g = ${H.f(m / 1000, 3)} kg`], '<i>v</i>', [`<i>W</i> = <i>Fs</i> = ${F.t} × ${H.f(s / 100, 3)} = ${H.f(W, 3)} J`, `<i>W</i> = Δ${Ek} = ½<i>mv</i>² → <i>v</i> = √(2 × ${H.f(W, 3)} / ${H.f(m / 1000, 3)}) = ${H.f(v, 3)} m s⁻¹`]) }; } }
  ]
});
})();
