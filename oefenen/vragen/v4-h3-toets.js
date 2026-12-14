/* Individueel oefenen – VWO 4 · H3 Kracht en beweging · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder). Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const G = 9.81;
window.OEFENSETS['v4h3-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 3 – Kracht en beweging',
  boek: 'Polaris vwo 4, hoofdstuk 3',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en Binas bij de hand.',
  delen: [
    { par: 'v4h3-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h3-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h3-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h3-4', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h3-5', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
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
    { id: 'c-schakelen', titel: 'Testrit: weerstand tijdens het schakelen', gen(H) {
        const m = H.int(10, 18) * 100, v1 = H.n(13.5, 15.0, 3), dv = H.kies([0.20, 0.25, 0.30, 0.40]), t = H.kies([0.40, 0.50, 0.60]); const a = dv / t, Fw = m * a;
        return { tekst: `Een auto van ${m} kg maakt een testrit op een horizontale weg. Tijdens het schakelen is de motor ontkoppeld en werken alleen de weerstandskrachten. In die tijd neemt de snelheid in ${H.f(t, 2)} s af van ${v1.t} m s⁻¹ tot ${H.f(v1.v - dv, 3)} m s⁻¹.<br>Bereken de grootte van de weerstandskrachten tijdens het schakelen.`, antw: Fw, dim: 'F', sig: 2, eenheid: 'N',
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `Δ<i>v</i> = ${H.f(v1.v - dv, 3)} − ${v1.t} = −${H.f(dv, 2)} m s⁻¹`, `Δ<i>t</i> = ${H.f(t, 2)} s`], '<i>F</i><sub>w</sub>', [`<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = −${H.f(dv, 2)} / ${H.f(t, 2)} = −${H.f(a, 3)} m s⁻²`, 'Alleen weerstand: <i>F</i><sub>res</sub> = <i>F</i><sub>w</sub>', `<i>F</i><sub>w</sub> = <i>m</i>·|<i>a</i>| = ${m} × ${H.f(a, 3)} = ${H.f(Fw, 3)} N`]) }; } },
    { id: 'c-veerlift', titel: 'Veer in een versnellende lift', gen(H) {
        const m = H.n(0.20, 1.5, 2), C = H.kies([25, 40, 50, 80, 100]), a = H.n(0.50, 2.5, 2), op = H.kies([true, false]); const u = m.v * (G + (op ? a.v : -a.v)) / C;
        return { tekst: `In een lift hangt een blokje van ${m.t} kg aan een veer met een veerconstante van ${C} N m⁻¹. De lift heeft een versnelling van ${a.t} m s⁻² <b>${op ? 'omhoog' : 'omlaag'}</b>. Het blokje beweegt mee met de lift.<br>Bereken de uitrekking van de veer.`, antw: u, dim: 'L', sig: 2, eenheid: 'cm',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>C</i> = ${C} N m⁻¹`, `<i>a</i> = ${a.t} m s⁻² ${op ? 'omhoog' : 'omlaag'}`], '<i>u</i>', [`<i>F</i><sub>z</sub> = ${m.t} × 9,81 = ${H.f(m.v * G, 3)} N`, `<i>F</i><sub>res</sub> = <i>ma</i> = ${H.f(m.v * a.v, 3)} N ${op ? 'omhoog' : 'omlaag'}`, `<i>F</i><sub>v</sub> = <i>F</i><sub>z</sub> ${op ? '+' : '−'} <i>F</i><sub>res</sub> = ${H.f(m.v * (G + (op ? a.v : -a.v)), 3)} N`, `<i>u</i> = <i>F</i><sub>v</sub>/<i>C</i> = ${H.f(u, 3)} m`]) }; } },
    { id: 'c-parachute', titel: 'Parachutist: van vrije val naar open parachute', gen(H) {
        const m = H.int(75, 100), v1 = H.kies([170, 180, 190, 200]), f = H.kies([16, 25, 36, 49]); const v2 = v1 / 3.6 / Math.sqrt(f);
        return { tekst: `Een parachutist (${m} kg inclusief uitrusting) valt eerst met een constante snelheid van ${v1} km h⁻¹. Voor de luchtweerstand geldt <i>F</i><sub>w,l</sub> = ½<i>ρC</i><sub>w</sub><i>Av</i>². Door het openen van de parachute wordt <i>C</i><sub>w</sub>·<i>A</i> ${f} keer zo groot.<br>Bereken de nieuwe constante valsnelheid.`, antw: v2, dim: 'v', sig: 2, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>v</i><sub>1</sub> = ${v1} km h⁻¹ = ${H.f(v1 / 3.6, 3)} m s⁻¹`, `(<i>C</i><sub>w</sub><i>A</i>)<sub>2</sub> = ${f} × (<i>C</i><sub>w</sub><i>A</i>)<sub>1</sub>`], '<i>v</i><sub>2</sub>', ['Bij constante snelheid: ½<i>ρC</i><sub>w</sub><i>Av</i>² = <i>mg</i>, en <i>mg</i> blijft gelijk', `Dus <i>C</i><sub>w</sub><i>A</i>·<i>v</i>² blijft gelijk: <i>v</i>² wordt ${f} keer zo klein`, `<i>v</i> wordt √${f} = ${Math.sqrt(f)} keer zo klein`, `<i>v</i><sub>2</sub> = ${H.f(v1 / 3.6, 3)} / ${Math.sqrt(f)} = ${H.f(v2, 3)} m s⁻¹`]) }; } },
    { id: 'c-bloempot', titel: 'Bloempot verschuiven met een krachtmeter', gen(H) {
        const m = H.n(10, 25, 3), f = H.kies([0.45, 0.50, 0.58, 0.62]), u = H.n(8.0, 18, 2); const Fmax = f * m.v * G, C = Fmax / (u.v / 100);
        return { tekst: `Stefan trekt via een krachtmeter met een veer horizontaal aan een stalen bloempot van ${m.t} kg op een houten vloer. Hij trekt steeds harder, totdat de pot net gaat schuiven. Op dat moment is de veer van de krachtmeter ${u.t} cm uitgerekt. De schuifwrijvingscoëfficiënt is ${H.f(f, 2)}.<br>Bereken de veerconstante van de krachtmeter.`, antw: C, dim: 'C', sig: 2, eenheid: 'N m⁻¹',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>f</i> = ${H.f(f, 2)}`, `<i>u</i> = ${u.t} cm = ${H.f(u.v / 100, 2)} m`], '<i>C</i>', [`<i>F</i><sub>N</sub> = <i>F</i><sub>z</sub> = ${m.t} × 9,81 = ${H.f(m.v * G, 4)} N`, `<i>F</i><sub>w,s,max</sub> = <i>f</i>·<i>F</i><sub>N</sub> = ${H.f(Fmax, 4)} N`, 'Net gaan schuiven: <i>F</i><sub>v</sub> = <i>F</i><sub>w,s,max</sub>', `<i>C</i> = <i>F</i><sub>v</sub>/<i>u</i> = ${H.f(Fmax, 4)} / ${H.f(u.v / 100, 2)} = ${H.f(C, 3)} N m⁻¹`]) }; } },
    { id: 'c-hagel', titel: 'Vallende hagelsteen: eindsnelheid', gen(H) {
        const m = H.n(5.0, 20, 2), k = H.n(1.5, 3.5, 2); const v = Math.sqrt(m.v / 1000 * G / (k.v * 1e-4));
        return { tekst: `Een hagelsteen van ${m.t} g valt uit een wolk. Voor de luchtweerstandskracht geldt in een model <i>F</i><sub>w,l</sub> = <i>kv</i>², met <i>k</i> = ${k.t}·10⁻⁴ kg m⁻¹. De opwaartse kracht van de lucht is verwaarloosbaar.<br>Bereken de constante eindsnelheid van de hagelsteen.`, antw: v, dim: 'v', sig: 2, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, 2)} kg`, `<i>k</i> = ${k.t}·10⁻⁴ kg m⁻¹`], '<i>v</i><sub>eind</sub>', [`<i>F</i><sub>z</sub> = ${H.f(m.v / 1000, 2)} × 9,81 = ${H.f(m.v / 1000 * G, 3)} N`, 'Eindsnelheid: <i>kv</i>² = <i>F</i><sub>z</sub>', `<i>v</i> = √(${H.f(m.v / 1000 * G, 3)} / ${k.t}·10⁻⁴) = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'c-onderwater', titel: 'Astronaut zweeft onder water', gen(H) {
        const ma = H.int(60, 90), mp = H.int(18, 25), V = H.n(0.105, 0.125, 3); const mt = 998 * V.v, extra = mt - ma - mp;
        if (extra < 2) return this.gen(H);
        return { tekst: `Astronauten trainen onder water. Een astronaute van ${ma} kg zit in een ruimtepak van ${mp} kg. Samen verplaatsen ze ${V.t} m³ water. Voor de opwaartse kracht geldt <i>F</i><sub>op</sub> = <i>ρ</i><sub>water</sub><i>Vg</i>, met <i>ρ</i><sub>water</sub> = 0,998·10³ kg m⁻³. Om te zweven krijgt ze extra massa mee (verwaarloos het volume daarvan).<br>Bereken hoeveel extra massa ze mee moet nemen.`, antw: extra, dim: 'm', sig: 2, eenheid: 'kg', marge: 0.05,
          uitleg: H.uitw([`<i>m</i> = ${ma} + ${mp} = ${ma + mp} kg`, `<i>V</i> = ${V.t} m³, <i>ρ</i> = 998 kg m⁻³`], '<i>m</i><sub>extra</sub>', ['Zweven: <i>F</i><sub>z</sub> = <i>F</i><sub>op</sub> → <i>m</i><sub>totaal</sub><i>g</i> = <i>ρVg</i> → <i>m</i><sub>totaal</sub> = <i>ρV</i>', `<i>m</i><sub>totaal</sub> = 998 × ${V.t} = ${H.f(mt, 4)} kg`, `<i>m</i><sub>extra</sub> = ${H.f(mt, 4)} − ${ma + mp} = ${H.f(extra, 3)} kg`]) }; } },
    { id: 'c-trailer', titel: 'Auto met trailer optrekken', gen(H) {
        const Fm = H.n(1.5, 3.5, 2), ma = H.int(10, 16) * 100, mt = H.int(4, 10) * 100, Fw = H.int(2, 6) * 100, v = H.kies([50, 60, 80]); const a = (Fm.v * 1000 - Fw) / (ma + mt), t = v / 3.6 / a;
        return { tekst: `Een auto (${ma} kg) trekt een beladen trailer (${mt} kg). De motorkracht is ${Fm.t} kN en de weerstandskrachten op auto en trailer zijn samen ${Fw} N. Neem aan dat deze krachten constant zijn.<br>Bereken hoelang het duurt om vanuit stilstand ${v} km h⁻¹ te bereiken.`, antw: t, dim: 't', sig: 2, eenheid: 's',
          uitleg: H.uitw([`<i>F</i><sub>motor</sub> = ${H.f(Fm.v * 1000, 2)} N, <i>F</i><sub>w</sub> = ${Fw} N`, `<i>m</i> = ${ma} + ${mt} = ${ma + mt} kg`, `Δ<i>v</i> = ${v} km h⁻¹ = ${H.f(v / 3.6, 3)} m s⁻¹`], 'Δ<i>t</i>', [`<i>F</i><sub>res</sub> = ${H.f(Fm.v * 1000, 2)} − ${Fw} = ${H.f(Fm.v * 1000 - Fw, 3)} N`, `<i>a</i> = ${H.f(Fm.v * 1000 - Fw, 3)} / ${ma + mt} = ${H.f(a, 3)} m s⁻²`, `Δ<i>t</i> = ${H.f(v / 3.6, 3)} / ${H.f(a, 3)} = ${H.f(t, 3)} s`, '<span class="let">De trailer moet ook versneld worden: tel de massa’s op.</span>']) }; } }
  ]
};
})();
