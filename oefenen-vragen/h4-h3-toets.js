/* Individueel oefenen – HAVO 4 · H3 Kracht en beweging · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven op examenniveau (hieronder). Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const G = 9.81;
window.OEFENSETS['h4h3-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 3 – Kracht en beweging',
  boek: 'Polaris havo 4, hoofdstuk 3',
  intro: 'Je krijgt <b>14 vragen</b>: van elke paragraaf een leg-uitvraag en een lastige rekenvraag, en daarna 4 gecombineerde opgaven op examenniveau. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en Binas bij de hand.',
  delen: [
    { par: 'h4h3-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h3-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h3-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h3-4', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h3-5', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerd (examenniveau)',
  combi: [
    { id: 'c-liftkabels', titel: 'Liftkooi aan kabels', gen(H) {
        const m = H.int(8, 16) * 100, n = H.kies([4, 6, 8, 12, 16]), v = H.n(1.5, 4.0, 2), t = H.n(3.0, 6.0, 2); const a = v.v / t.v, Fs = m * (G + a) / n;
        return { tekst: `Een liftkooi met een massa van ${m} kg hangt aan ${n} kabels. Vanuit stilstand versnelt de lift eenparig omhoog en bereikt na ${t.t} s een snelheid van ${v.t} m s⁻¹. Verwaarloos de weerstand.<br>Bereken de spankracht in elke kabel tijdens het versnellen.`, antw: Fs, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
          uitleg: H.uitw([`<i>m</i> = ${m} kg, ${n} kabels`, `Δ<i>v</i> = ${v.t} m s⁻¹, Δ<i>t</i> = ${t.t} s`], '<i>F</i><sub>s</sub> per kabel', [`<i>a</i> = ${v.t} / ${t.t} = ${H.f(a, 3)} m s⁻²`, `<i>F</i><sub>res</sub> = <i>ma</i> = ${m} × ${H.f(a, 3)} = ${H.f(m * a, 3)} N (omhoog)`, `<i>F</i><sub>z</sub> = ${m} × 9,81 = ${H.f(m * G, 4)} N`, `Totale spankracht = <i>F</i><sub>z</sub> + <i>F</i><sub>res</sub> = ${H.f(m * (G + a), 4)} N`, `Per kabel: ${H.f(m * (G + a), 4)} / ${n} = ${H.f(Fs, 3)} N`]) }; } },
    { id: 'c-fietser', titel: 'Fietser: luchtweerstand en versnelling', gen(H) {
        const c = H.kies([0.025, 0.03, 0.035]), Fr = H.kies([6, 8, 10]), m = H.int(70, 95), v = H.kies([15, 20, 25]), Ft = H.int(5, 9) * 10; const Fl = c * v * v, a = (Ft - Fr - Fl) / m;
        if (a <= 0.05) return this.gen(H);
        const pts = []; for (let x = 0; x <= 50; x += 1) pts.push([x, c * x * x]);
        const fig = H.svgGrafiek({ x: { max: 50, stap: 2.5, lab: 'v (km/h)', elke: 4 }, y: { max: 90, stap: 2.5, lab: 'Fw,l (N)', elke: 4 }, lijnen: [pts] });
        return { tekst: `Het diagram geeft de luchtweerstandskracht op een fietser als functie van de snelheid. De rolweerstandskracht is ${Fr},0 N. De massa van fietser en fiets samen is ${m} kg. Bij een snelheid van ${v} km h⁻¹ trapt de fietser met een kracht van ${Ft} N.<br>Bepaal de versnelling van de fietser op dat moment.`, fig, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²', marge: 0.08,
          uitleg: H.uitw([`<i>F</i><sub>trap</sub> = ${Ft} N, <i>F</i><sub>w,r</sub> = ${Fr},0 N, <i>m</i> = ${m} kg`], '<i>a</i>', [`Aflezen bij ${v} km h⁻¹: <i>F</i><sub>w,l</sub> ≈ ${H.f(Fl, 2)} N`, `<i>F</i><sub>res</sub> = ${Ft} − ${Fr},0 − ${H.f(Fl, 2)} = ${H.f(Ft - Fr - Fl, 3)} N`, `<i>a</i> = ${H.f(Ft - Fr - Fl, 3)} / ${m} = ${H.f(a, 3)} m s⁻²`, '<span class="let">Aflezen: je antwoord mag 8% afwijken.</span>']) }; } },
    { id: 'c-schakelen', titel: 'Testrit: weerstand tijdens het schakelen (examen 2007)', gen(H) {
        const m = H.int(10, 18) * 100, v1 = H.n(13.5, 15.0, 3), dv = H.kies([0.20, 0.25, 0.30, 0.40]), t = H.kies([0.40, 0.50, 0.60]); const a = dv / t, Fw = m * a;
        return { tekst: `Een auto van ${m} kg maakt een testrit op een horizontale weg. Tijdens het schakelen is de motor ontkoppeld en werken alleen de weerstandskrachten. In die tijd neemt de snelheid in ${H.f(t, 2)} s af van ${v1.t} m s⁻¹ tot ${H.f(v1.v - dv, 3)} m s⁻¹.<br>Bereken de grootte van de weerstandskrachten tijdens het schakelen.`, antw: Fw, dim: 'F', sig: 2, eenheid: 'N',
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `Δ<i>v</i> = ${H.f(v1.v - dv, 3)} − ${v1.t} = −${H.f(dv, 2)} m s⁻¹`, `Δ<i>t</i> = ${H.f(t, 2)} s`], '<i>F</i><sub>w</sub>', [`<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = −${H.f(dv, 2)} / ${H.f(t, 2)} = −${H.f(a, 3)} m s⁻²`, 'Alleen weerstand: <i>F</i><sub>res</sub> = <i>F</i><sub>w</sub>', `<i>F</i><sub>w</sub> = <i>m</i>·|<i>a</i>| = ${m} × ${H.f(a, 3)} = ${H.f(Fw, 3)} N`]) }; } },
    { id: 'c-veerlift', titel: 'Veer in een versnellende lift', gen(H) {
        const m = H.n(0.20, 1.5, 2), C = H.kies([25, 40, 50, 80, 100]), a = H.n(0.50, 2.5, 2), op = H.kies([true, false]); const u = m.v * (G + (op ? a.v : -a.v)) / C;
        return { tekst: `In een lift hangt een blokje van ${m.t} kg aan een veer met een veerconstante van ${C} N m⁻¹. De lift heeft een versnelling van ${a.t} m s⁻² <b>${op ? 'omhoog' : 'omlaag'}</b>. Het blokje beweegt mee met de lift.<br>Bereken de uitrekking van de veer.`, antw: u, dim: 'L', sig: 2, eenheid: 'cm',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>C</i> = ${C} N m⁻¹`, `<i>a</i> = ${a.t} m s⁻² ${op ? 'omhoog' : 'omlaag'}`], '<i>u</i>', [`<i>F</i><sub>z</sub> = ${m.t} × 9,81 = ${H.f(m.v * G, 3)} N`, `<i>F</i><sub>res</sub> = <i>ma</i> = ${H.f(m.v * a.v, 3)} N ${op ? 'omhoog' : 'omlaag'}`, `<i>F</i><sub>v</sub> = <i>F</i><sub>z</sub> ${op ? '+' : '−'} <i>F</i><sub>res</sub> = ${H.f(m.v * (G + (op ? a.v : -a.v)), 3)} N`, `<i>u</i> = <i>F</i><sub>v</sub>/<i>C</i> = ${H.f(u, 3)} m`]) }; } },
    { id: 'c-parachute', titel: 'Parachutist: van vrije val naar open parachute', gen(H) {
        const m = H.int(75, 100), v1 = H.kies([170, 180, 190, 200]), f = H.kies([16, 25, 36, 49]); const k1 = m * G / (v1 / 3.6) ** 2, v2 = v1 / 3.6 / Math.sqrt(f);
        return { tekst: `Een parachutist (${m} kg inclusief uitrusting) valt eerst met een constante snelheid van ${v1} km h⁻¹. Voor de luchtweerstand geldt <i>F</i><sub>w,l</sub> = <i>kv</i>². Als de parachute open is, is <i>k</i> ${f} keer zo groot geworden.<br>Bereken de nieuwe constante valsnelheid.`, antw: v2, dim: 'v', sig: 2, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>v</i><sub>1</sub> = ${v1} km h⁻¹ = ${H.f(v1 / 3.6, 3)} m s⁻¹`, `<i>k</i><sub>2</sub> = ${f}·<i>k</i><sub>1</sub>`], '<i>v</i><sub>2</sub>', [`Constante snelheid: <i>kv</i>² = <i>mg</i> → <i>k</i><sub>1</sub> = ${m} × 9,81 / ${H.f(v1 / 3.6, 3)}² = ${H.f(k1, 3)} kg m⁻¹`, `<i>k</i><sub>2</sub> = ${f} × ${H.f(k1, 3)} = ${H.f(k1 * f, 3)} kg m⁻¹`, `<i>v</i><sub>2</sub> = √(<i>mg</i>/<i>k</i><sub>2</sub>) = ${H.f(v2, 3)} m s⁻¹`, `(of korter: <i>v</i> wordt √${f} = ${Math.sqrt(f)} keer zo klein)`]) }; } },
    { id: 'c-trailer', titel: 'Auto met trailer optrekken', gen(H) {
        const Fm = H.n(1.5, 3.5, 2), ma = H.int(10, 16) * 100, mt = H.int(4, 10) * 100, Fw = H.int(2, 6) * 100, v = H.kies([50, 60, 80]); const a = (Fm.v * 1000 - Fw) / (ma + mt), t = v / 3.6 / a;
        return { tekst: `Een auto (${ma} kg) trekt een beladen trailer (${mt} kg). De motorkracht is ${Fm.t} kN en de weerstandskrachten op auto en trailer zijn samen ${Fw} N. Neem aan dat deze krachten constant zijn.<br>Bereken hoelang het duurt om vanuit stilstand ${v} km h⁻¹ te bereiken.`, antw: t, dim: 't', sig: 2, eenheid: 's',
          uitleg: H.uitw([`<i>F</i><sub>motor</sub> = ${H.f(Fm.v * 1000, 2)} N, <i>F</i><sub>w</sub> = ${Fw} N`, `<i>m</i> = ${ma} + ${mt} = ${ma + mt} kg`, `Δ<i>v</i> = ${v} km h⁻¹ = ${H.f(v / 3.6, 3)} m s⁻¹`], 'Δ<i>t</i>', [`<i>F</i><sub>res</sub> = ${H.f(Fm.v * 1000, 2)} − ${Fw} = ${H.f(Fm.v * 1000 - Fw, 3)} N`, `<i>a</i> = ${H.f(Fm.v * 1000 - Fw, 3)} / ${ma + mt} = ${H.f(a, 3)} m s⁻²`, `Δ<i>t</i> = ${H.f(v / 3.6, 3)} / ${H.f(a, 3)} = ${H.f(t, 3)} s`, '<span class="let">De trailer moet ook versneld worden: tel de massa’s op.</span>']) }; } }
  ]
};
})();
