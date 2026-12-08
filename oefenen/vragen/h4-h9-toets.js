/* Individueel oefenen – HAVO · H9 Elektriciteit 2 · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder). Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const euro = x => '€ ' + x.toFixed(2).replace('.', ',');
window.OEFENSETS['h4h9-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 9 – Elektriciteit 2',
  boek: 'Polaris havo 5, hoofdstuk 9',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en Binas bij de hand.',
  delen: [
    { par: 'h4h9-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h9-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h9-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h9-4', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-koker', titel: 'Waterkoker: kosten per jaar', gen(H) {
        const P = H.kies([2000, 2200, 2400]), t = H.kies([3, 4, 5]), n = H.kies([3, 4, 5, 6]), prijs = H.kies([0.25, 0.28, 0.30]); const E = P / 1000 * t / 60 * n * 365, k = E * prijs;
        return { tekst: `Een waterkoker van ${P} W staat elke keer ${t} minuten aan en wordt ${n} keer per dag gebruikt. Eén kWh kost ${euro(prijs)}.<br>Bereken de kosten per jaar (365 dagen) in euro.`, antw: k, dim: '-', sig: 2,
          valk: [[P * t / 60 * n * 365 * prijs, 'Reken het vermogen om naar kW.'], [P / 1000 * t * n * 365 * prijs, 'Reken de minuten om naar uren.']],
          uitleg: H.uitw([`<i>P</i> = ${P} W = ${H.f(P / 1000, 3)} kW`, `<i>t</i> = ${n} × ${t} min × 365 = ${H.f(n * t * 365 / 60, 3)} h`, `${euro(prijs)} per kWh`], 'kosten', [`<i>E</i> = <i>Pt</i> = ${H.f(P / 1000, 3)} × ${H.f(n * t * 365 / 60, 3)} = ${H.f(E, 3)} kWh`, `kosten = ${H.f(E, 3)} × ${H.f(prijs, 2)} = € ${H.f(k, 3)}`]) }; } },
    { id: 'c-laden', titel: 'Elektrische auto thuis opladen', gen(H) {
        const I = H.kies([10, 16]), C = H.kies([40, 50, 60, 75]), pct = H.kies([0.2, 0.3, 0.4]); const P = 230 * I, E = C * (1 - pct), t = E * 1000 / P;
        return { tekst: `Een elektrische auto wordt thuis opgeladen op een eigen groep van 230 V met een zekering van ${I} A. De laadstroom is zo groot als de zekering toelaat. De accu kan ${C} kWh bevatten en is nog voor ${H.f(pct * 100, 1)} % vol.<br>Bereken hoe lang het duurt om de accu helemaal vol te laden. Verwaarloos verliezen.`, antw: t * 3600, dim: 't', sig: 2, eenheid: 'h',
          valk: [[C * 1000 / P * 3600, 'De accu is al voor ' + H.f(pct * 100, 1) + ' % vol: je hoeft maar ' + H.f((1 - pct) * 100, 1) + ' % bij te laden.']],
          uitleg: H.uitw([`<i>U</i> = 230 V, <i>I</i> = ${I} A`, `<i>E</i> = ${H.f((1 - pct) * 100, 2)} % van ${C} kWh`], '<i>t</i>', [`<i>P</i> = <i>UI</i> = 230 × ${I} = ${P} W = ${H.f(P / 1000, 3)} kW`, `<i>E</i> = ${H.f(1 - pct, 2)} × ${C} = ${H.f(E, 3)} kWh`, `<i>t</i> = <i>E</i>/<i>P</i> = ${H.f(E, 3)} / ${H.f(P / 1000, 3)} = ${H.f(t, 3)} h`]) }; } },
    { id: 'c-dak', titel: 'Zonnepanelen voor de elektrische auto', gen(H) {
        const n = H.kies([8, 10, 12]), A = 1.7, eta = H.kies([0.18, 0.20]), verbr = H.kies([15, 17, 20]); const En = n * A * 1000 * eta, km = En / verbr * 100;
        return { tekst: `Op een dak liggen ${n} zonnepanelen van elk 1,7 m² met een rendement van ${H.f(eta * 100, 2)} %. Per jaar valt er 1000 kWh zonne-energie op elke m². Een elektrische auto gebruikt ${verbr} kWh per 100 km.<br>Bereken hoeveel kilometer de auto per jaar kan rijden op de energie van de panelen.`, antw: km * 1000, dim: 'L', sig: 2, eenheid: 'km',
          valk: [[n * A * 1000 / verbr * 100 * 1000, 'Je vergat het rendement van de panelen.']],
          uitleg: H.uitw([`${n} × 1,7 m², η = ${H.f(eta * 100, 2)} %`, `1000 kWh per m² per jaar, ${verbr} kWh per 100 km`], 'afstand', [`<i>E</i><sub>in</sub> = ${H.f(n * A, 3)} × 1000 = ${H.f(n * A * 1000, 3)} kWh`, `<i>E</i><sub>nuttig</sub> = ${H.f(eta, 2)} × ${H.f(n * A * 1000, 3)} = ${H.f(En, 3)} kWh`, `afstand = ${H.f(En, 3)} / ${verbr} × 100 = ${H.f(km, 3)} km`]) }; } },
    { id: 'c-transport', titel: 'Hoogspanningskabel: weerstand en verlies', gen(H) {
        const l = H.kies([50, 80, 120]), A = H.kies([500, 760, 1000]), P = H.kies([300, 500, 700]), U = 380; const R = 27e-9 * 2 * l * 1000 / (A * 1e-6), I = P * 1e6 / (U * 1e3), Pv = I * I * R, f = Pv / (P * 1e6);
        return { tekst: `Een centrale levert ${P} MW bij ${U} kV aan een kabel met twee aders van aluminium (ρ = 27·10⁻⁹ Ω m). De kabel is ${l} km lang; elke ader heeft een doorsnede van ${A} mm².<br>Bereken welk percentage van het vermogen in de kabel verloren gaat.`, antw: f * 100, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[f * 50, 'De stroom gaat heen én terug: de totale lengte is 2 × ' + l + ' km.']],
          uitleg: H.uitw([`<i>l</i> = 2 × ${l} km, <i>A</i> = ${A} mm², ρ = 27·10⁻⁹ Ω m`, `<i>P</i> = ${P} MW, <i>U</i> = ${U} kV`], 'percentage verlies', [`<i>R</i> = ρ<i>l</i>/<i>A</i> = 27·10⁻⁹ × ${2 * l * 1000} / ${A}·10⁻⁶ = ${H.f(R, 3)} Ω`, `<i>I</i> = <i>P</i>/<i>U</i> = ${P}·10⁶ / ${U}·10³ = ${H.f(I, 3)} A`, `<i>P</i><sub>verlies</sub> = <i>I</i>²<i>R</i> = ${H.f(Pv, 3)} W`, `${H.f(Pv, 3)} / ${P}·10⁶ × 100 % = ${H.f(f * 100, 3)} %`]) }; } },
    { id: 'c-kolenjaar', titel: 'Steenkool per jaar voor een stad', gen(H) {
        const N = H.kies([20000, 50000, 100000]), Eh = H.kies([2500, 3000]), eta = H.kies([0.38, 0.40, 0.42]); const E = N * Eh * 3.6e6, m = E / eta / 26.6e6;
        return { tekst: `Een stad heeft ${N} huishoudens die elk ${Eh} kWh per jaar gebruiken. De elektrische energie komt uit een kolencentrale met een rendement van ${H.f(eta * 100, 2)} %. De energiedichtheid van steenkool is 26,6 MJ kg⁻¹.<br>Bereken hoeveel steenkool er per jaar nodig is.`, antw: m, dim: 'm', sig: 2, eenheid: 'kg',
          valk: [[E / 26.6e6, 'Je vergat het rendement: er is meer energie uit de kolen nodig.'], [E * eta / 26.6e6, 'Delen door het rendement, niet vermenigvuldigen.']],
          uitleg: H.uitw([`${N} × ${Eh} kWh`, `η = ${H.f(eta * 100, 2)} %, 26,6 MJ kg⁻¹`], '<i>m</i>', [`<i>E</i><sub>nuttig</sub> = ${N} × ${Eh} = ${H.f(N * Eh, 3)} kWh = ${H.f(E, 3)} J`, `<i>E</i><sub>in</sub> = <i>E</i><sub>nuttig</sub>/η = ${H.f(E / eta, 3)} J`, `<i>m</i> = ${H.f(E / eta, 3)} / 26,6·10⁶ = ${H.f(m, 3)} kg`]) }; } }
  ]
};
})();
