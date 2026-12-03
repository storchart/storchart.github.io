/* Individueel oefenen – VWO 5 · H8 Energie · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder). Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const rad = d => d * Math.PI / 180;
window.OEFENSETS['v5h8-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 8 – Energie',
  boek: 'Polaris vwo 5, hoofdstuk 8',
  intro: 'Je krijgt <b>14 vragen</b>: van elke paragraaf een leg-uitvraag en een lastige rekenvraag, en daarna 4 gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en Binas bij de hand.',
  delen: [
    { par: 'v5h8-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h8-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h8-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h8-4', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h8-5', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-kraan-diesel', titel: 'Kraan op diesel', gen(H) {
        const m = H.n(800, 2500, 2), h = H.n(10, 40, 2), e = H.kies([30, 35, 40]); const E = m.v * 9.81 * h.v, V = E / (e / 100) / 36e9 * 1e6, sig = 2;
        return { tekst: `Een mobiele kraan met een dieselmotor hijst een betonblok van ${m.t} kg met constante snelheid ${h.t} m omhoog. Het rendement van de kraan (van chemische energie tot zwaarte-energie) is ${e}%. Stookwaarde dieselolie: 36·10⁹ J m⁻³.<br>Bereken het volume dieselolie dat hiervoor verbrandt.`, antw: V / 1e6, dim: 'V', sig, eenheid: 'L',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>h</i> = ${h.t} m`, `η = ${H.f(e / 100, 2)}, <i>r</i><sub>V</sub> = 36·10⁹ J m⁻³`], '<i>V</i>', [`E<sub>nuttig</sub> = <i>mgh</i> = ${H.f(E, 3)} J`, `E<sub>ch</sub> = E<sub>n</sub>/η = ${H.f(E / (e / 100), 3)} J`, `<i>V</i> = E<sub>ch</sub>/<i>r</i><sub>V</sub> = ${H.f(E / (e / 100) / 36e9, 3)} m³ = ${H.f(V, 3)} mL = ${H.f(V / 1000, 3)} L`]) }; } },
    { id: 'c-fiets-bergaf', titel: 'Fietser bergaf met weerstand', gen(H) {
        const m = H.n(70, 95, 2), b = H.kies([4, 5, 6, 7]), s = H.n(200, 600, 2), Fw = H.n(20, 45, 2), vb = H.n(10, 20, 2);
        const vbs = vb.v / 3.6; const SW = m.v * 9.81 * s.v * Math.sin(rad(b)) - Fw.v * s.v; const ve2 = vbs * vbs + 2 * SW / m.v; if (ve2 <= 0) return this.gen(H); const ve = Math.sqrt(ve2), sig = 2;
        return { tekst: `Een fietser (samen met fiets ${m.t} kg) rolt zonder te trappen ${s.t} m een helling af die ${b}° met de horizontaal maakt. De gemiddelde weerstandskracht is ${Fw.t} N. Bovenaan rijdt hij ${vb.t} km h⁻¹.<br>Bereken zijn snelheid onderaan.`, antw: ve, dim: 'v', sig, eenheid: 'km h⁻¹',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, helling ${b}°, <i>s</i> = ${s.t} m`, `<i>F</i><sub>w</sub> = ${Fw.t} N, <i>v</i><sub>b</sub> = ${H.f(vbs, 3)} m s⁻¹`], '<i>v</i><sub>e</sub>', [`<i>W</i><sub>z</sub> = <i>mgs</i> sin ${b}° = ${H.f(m.v * 9.81 * s.v * Math.sin(rad(b)), 3)} J`, `<i>W</i><sub>w</sub> = −${Fw.t} × ${s.t} = ${H.f(-Fw.v * s.v, 3)} J`, `Σ<i>W</i> = ΔE<sub>k</sub> → <i>v</i><sub>e</sub> = √(${H.f(vbs, 3)}² + 2 × ${H.f(SW, 3)} / ${m.t}) = ${H.f(ve, 3)} m s⁻¹ = ${H.f(ve * 3.6, 3)} km h⁻¹`]) }; } },
    { id: 'c-lancering', titel: 'Lanceerachtbaan', gen(H) {
        const m = H.n(4000, 9000, 2), P = H.n(1.5, 4.0, 2), t = H.n(2.0, 4.0, 2), e = H.kies([60, 70, 80]); const Ek = P.v * 1e6 * t.v * e / 100, h = Ek / (m.v * 9.81), sig = 2;
        return { tekst: `Een lanceerachtbaan (trein ${m.t} kg) wordt vanuit stilstand op een horizontale baan gelanceerd door lineaire motoren met een elektrisch vermogen van ${P.t} MW, gedurende ${t.t} s. ${e}% van de elektrische energie wordt kinetische energie van de trein. Daarna rijdt de trein zonder aandrijving een toren in. Verwaarloos de wrijving na de lancering.<br>Bereken hoe hoog de trein maximaal komt.`, antw: h, dim: 'L', sig, eenheid: 'm',
          uitleg: H.uitw([`<i>P</i> = ${P.t} MW, <i>t</i> = ${t.t} s, η = ${H.f(e / 100, 2)}`, `<i>m</i> = ${m.t} kg`], '<i>h</i>', [`E<sub>el</sub> = <i>Pt</i> = ${H.f(P.v * 1e6 * t.v, 3)} J`, `E<sub>k</sub> = η·E<sub>el</sub> = ${H.f(Ek, 3)} J`, `E<sub>k</sub> = <i>mgh</i> → <i>h</i> = ${H.f(Ek, 3)} / (${m.t} × 9,81) = ${H.f(h, 3)} m`]) }; } },
    { id: 'c-trein-rem', titel: 'Trein remt: vermogen', gen(H) {
        const m = H.n(2.0e5, 5.0e5, 2), v = H.n(100, 160, 2), t = H.n(40, 90, 2); const vs = v.v / 3.6, Ek = 0.5 * m.v * vs * vs, P = Ek / t.v, sig = 2;
        return { tekst: `Een trein (${m.t} kg) rijdt ${v.t} km h⁻¹ en remt in ${t.t} s af tot stilstand. Alle kinetische energie wordt in de remmen omgezet in warmte.<br>Bereken het gemiddelde vermogen waarmee de remmen warmte produceren.`, antw: P, dim: 'P', sig, eenheid: H.kies(['kW', 'MW']),
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>v</i> = ${H.f(vs, 3)} m s⁻¹`, `<i>t</i> = ${t.t} s`], '<i>P</i>', [`Q = E<sub>k</sub> = ½<i>mv</i>² = ${H.f(Ek, 3)} J`, `<i>P</i> = Q/<i>t</i> = ${H.f(P, 3)} W`]) }; } },
    { id: 'c-waterpomp-rendement', titel: 'Pomp met rendement en kWh', gen(H) {
        const V = H.n(5, 30, 2), h = H.n(10, 40, 2), e = H.kies([55, 60, 65, 70]); const Ez = V.v * 1000 * 9.81 * h.v, E = Ez / (e / 100) / 3.6e6, sig = 2;
        return { tekst: `Een pomp brengt ${V.t} m³ water naar een waterreservoir dat ${h.t} m hoger ligt. Het rendement van de pomp is ${e}%. 1 m³ water heeft een massa van 1,0·10³ kg.<br>Bereken hoeveel kWh elektrische energie de pomp gebruikt.`, antw: E * 3.6e6, dim: 'E', sig, eenheid: 'kWh',
          uitleg: H.uitw([`<i>m</i> = ${H.f(V.v * 1000, 2)} kg, <i>h</i> = ${h.t} m`, `η = ${H.f(e / 100, 2)}`], '<i>E</i><sub>el</sub>', [`E<sub>z</sub> = <i>mgh</i> = ${H.f(Ez, 3)} J`, `E<sub>el</sub> = E<sub>z</sub>/η = ${H.f(Ez / (e / 100), 3)} J`, `In kWh: ÷ 3,6·10⁶ = ${H.f(E, 3)} kWh`]) }; } },
    { id: 'c-veer-wrijving', titel: 'Veer, helling en wrijving', gen(H) {
        const C = H.n(300, 900, 2), u = H.n(8, 15, 2), m = H.n(0.20, 0.60, 2), Fw = H.n(0.50, 1.5, 2); const um = u.v / 100, Ev = 0.5 * C.v * um * um;
        const s = Ev / Fw.v, sig = 2;
        return { tekst: `Een blokje van ${m.t} kg wordt door een ingedrukte veer (<i>C</i> = ${C.t} N m⁻¹, ${u.t} cm ingedrukt) over een horizontale tafel weggeschoten. Op het blokje werkt een constante wrijvingskracht van ${Fw.t} N, ook tijdens het uitduwen.<br>Bereken hoe ver het blokje schuift vanaf de plek waar het werd losgelaten (dus inclusief de ${u.t} cm).`, antw: s, dim: 'L', sig, eenheid: H.kies(['m', 'cm']),
          uitleg: H.uitw([`<i>C</i> = ${C.t} N m⁻¹, <i>u</i> = ${H.f(um, 2)} m`, `<i>F</i><sub>w</sub> = ${Fw.t} N`], '<i>s</i>', [`E<sub>v</sub> = ½<i>Cu</i>² = ${H.f(Ev, 3)} J`, 'Aan het eind staat het blokje stil: alle E<sub>v</sub> is warmte geworden: E<sub>v</sub> = <i>F</i><sub>w</sub><i>s</i>', `<i>s</i> = ${H.f(Ev, 3)} / ${Fw.t} = ${H.f(s, 3)} m`, '<span class="let">De massa heb je hier niet nodig.</span>']) }; } }
  ]
};
})();
