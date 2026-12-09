/* Individueel oefenen – VWO 4 · H2 Elektriciteit · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder). Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf.
   Gebaseerd op h4-h2-toets.js; BiNaS-waarden zoekt de leerling zelf op. Gebruikt window.H4H2 uit h4-h2-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const S = window.H4H2;
window.OEFENSETS['v4h2-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 2 – Elektriciteit',
  boek: 'Polaris vwo 4, hoofdstuk 2',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en Binas bij de hand.',
  delen: [
    { par: 'v4h2-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h2-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h2-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h2-4', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-gloeidraad', titel: 'Temperatuur van een koolstof gloeidraad', gen(H) {
        const rho = T => (35 - 0.016 * T + 2.5e-6 * T * T) * 1e-6; /* ρ in Ω m, zoals de toetsvoorbereiding */
        const T = H.int(10, 32) * 50, l = H.kies([10, 12, 14]), d = H.kies([2.5, 3.0, 3.1]); const A = Math.PI * (d / 2 * 1e-5) ** 2, R = rho(T) * l / 100 / A, U = H.kies([110, 120, 230]); const I = U / R, Ir = H.n(I * 1000, I * 1000, 3);
        const Rw = U / (Ir.v / 1000), rw = Rw * A / (l / 100);
        const p = []; for (let x = 0; x <= 2000; x += 50) p.push([x, rho(x) * 1e6]);
        const fig = H.svgGrafiek({ x: { max: 2000, stap: 100, lab: 'T (°C)', elke: 5 }, y: { max: 40, stap: 1, lab: 'ρ (10⁻⁶ Ω m)', elke: 5 }, lijnen: [p] });
        const a = 2.5e-6, b = -0.016, c = 35 - rw * 1e6, Tw = (-b - Math.sqrt(b * b - 4 * a * c)) / (2 * a);
        return { tekst: `Een gloeilamp met een gloeidraad van koolstof brandt op ${U} V; de stroomsterkte is ${Ir.t} mA. De gloeidraad is ${l} cm lang en heeft een diameter van ${H.f(d, 2)}·10⁻⁵ m. Het diagram geeft de soortelijke weerstand van koolstof als functie van de temperatuur.<br>Bepaal de temperatuur van de brandende gloeidraad.`, fig, antw: Tw, dim: 'tC', sig: 2, eenheid: '°C', marge: 0.1,
          uitleg: H.uitw([`<i>U</i> = ${U} V, <i>I</i> = ${Ir.t} mA`, `<i>l</i> = ${l} cm = ${H.f(l / 100, 2)} m, <i>d</i> = ${H.f(d, 2)}·10⁻⁵ m`], '<i>T</i>', [`<i>R</i> = <i>U</i>/<i>I</i> = ${U} / ${H.f(Ir.v / 1000, 3)} = ${H.f(Rw, 3)} Ω`, `<i>A</i> = π<i>r</i>² = π × (${H.f(d / 2 * 1e-5, 3)})² = ${H.f(A, 3)} m²`, `ρ = <i>RA</i>/<i>l</i> = ${H.f(Rw, 3)} × ${H.f(A, 3)} / ${H.f(l / 100, 2)} = ${H.f(rw, 3)} Ω m`, `Aflezen bij ρ = ${H.f(rw * 1e6, 3)}·10⁻⁶ Ω m: <i>T</i> ≈ ${H.f(Tw, 2)} °C`, '<span class="let">Aflezen: je antwoord mag 10% afwijken.</span>']) }; } },
    { id: 'c-kabel', titel: 'Spanningsverlies in een verlengkabel', gen(H) {
        const l = H.kies([30, 40, 50, 60]), A = H.kies([1.5, 2.5]), Rp = H.kies([20, 25, 30, 40]); const Rk = 17e-9 * 2 * l / (A * 1e-6), I = 230 / (Rp + Rk), Uk = I * Rk;
        return { tekst: `Een frituurpan (weerstand ${Rp} Ω) wordt in de schuur aangesloten via een kabel van ${l} m lang. In de kabel lopen twee koperen aders (heen en terug), elk met een doorsnede van ${H.f(A, 2)} mm². De netspanning is 230 V.<br>Bereken de spanning die er over de twee aders samen ‘verloren’ gaat. (Zoek ρ<sub>koper</sub> op in BiNaS tabel 8.)`, antw: Uk, dim: 'U', sig: 2, eenheid: 'V',
          uitleg: H.uitw([`<i>l</i> = 2 × ${l} = ${2 * l} m, <i>A</i> = ${H.f(A, 2)} mm² = ${H.f(A * 1e-6, 2)} m²`, `<i>R</i><sub>pan</sub> = ${Rp} Ω, <i>U</i> = 230 V`], '<i>U</i><sub>kabel</sub>', [`<i>R</i><sub>kabel</sub> = ρ<i>l</i>/<i>A</i> = 17·10⁻⁹ × ${2 * l} / ${H.f(A * 1e-6, 2)} = ${H.f(Rk, 3)} Ω`, `Serie: <i>R</i><sub>tot</sub> = ${Rp} + ${H.f(Rk, 3)} = ${H.f(Rp + Rk, 4)} Ω`, `<i>I</i> = 230 / ${H.f(Rp + Rk, 4)} = ${H.f(I, 3)} A`, `<i>U</i><sub>kabel</sub> = <i>I</i>·<i>R</i><sub>kabel</sub> = ${H.f(I, 3)} × ${H.f(Rk, 3)} = ${H.f(Uk, 3)} V`, '<span class="let">Daardoor staat er over de pan iets minder dan 230 V.</span>']) }; } },
    { id: 'c-bliksem', titel: 'Spanning bij een blikseminslag', gen(H) {
        const I = H.kies([20, 25, 30, 40]), t = H.kies([40, 50, 60]), E = H.n(5.0, 12, 2); const Q = I * 1000 * t * 1e-6, U = E.v * 1e6 / Q;
        return { tekst: `Bij een blikseminslag loopt er gedurende ${t} µs een stroom van ${I} kA tussen de wolk en de aarde. Daarbij wordt ${E.t} MJ energie naar de aarde getransporteerd.<br>Bereken de spanning tussen de wolk en de aarde.`, antw: U, dim: 'U', sig: 2, eenheid: H.kies(['V', 'MV', 'kV']),
          uitleg: H.uitw([`<i>I</i> = ${I} kA, <i>t</i> = ${t} µs`, `Δ<i>E</i> = ${E.t} MJ = ${H.f(E.v * 1e6, 2)} J`], '<i>U</i>', [`<i>Q</i> = <i>I</i>·<i>t</i> = ${H.f(I * 1000, 2)} × ${H.f(t * 1e-6, 2)} = ${H.f(Q, 3)} C`, `<i>U</i> = Δ<i>E</i>/<i>Q</i> = ${H.f(E.v * 1e6, 2)} / ${H.f(Q, 3)} = ${H.f(U, 3)} V`]) }; } },
    { id: 'c-ruitaccu', titel: 'Achterruitverwarming trekt de accu leeg', gen(H) {
        const n = H.kies([6, 8, 10]), d = 0.25, l = H.kies([1.0, 1.2]), C = H.kies([40, 45, 60, 70]); const A = Math.PI * (d / 2 * 1e-3) ** 2, R1 = 1.1e-6 * l / A, I = 12 * n / R1, t = C / I;
        return { tekst: `De achterruitverwarming van een auto bestaat uit ${n} parallelle nichroomdraden van ${H.f(l, 2)} m met een diameter van 0,25 mm, aangesloten op een accu van 12 V met een capaciteit van ${C} Ah (de accu kan 1 uur lang ${C} A leveren). Iemand laat de verwarming aan staan terwijl de motor uit is.<br>Bereken na hoeveel uur de volle accu leeg is. (Zoek ρ<sub>nichroom</sub> op in BiNaS tabel 9.)`, antw: t * 3600, dim: 't', sig: 2, eenheid: 'h',
          uitleg: H.uitw([`${n} draden parallel, <i>l</i> = ${H.f(l, 2)} m, <i>d</i> = 0,25 mm`, `<i>U</i> = 12 V, capaciteit = ${C} Ah`], '<i>t</i>', [`<i>A</i> = π × (0,125·10⁻³)² = ${H.f(A, 3)} m²`, `<i>R</i><sub>draad</sub> = 1,1·10⁻⁶ × ${H.f(l, 2)} / ${H.f(A, 3)} = ${H.f(R1, 3)} Ω`, `<i>I</i><sub>draad</sub> = 12 / ${H.f(R1, 3)} = ${H.f(12 / R1, 3)} A; <i>I</i><sub>tot</sub> = ${n} × ${H.f(12 / R1, 3)} = ${H.f(I, 3)} A`, `<i>t</i> = capaciteit/<i>I</i> = ${C} / ${H.f(I, 3)} = ${H.f(t, 3)} h`]) }; } },
    { id: 'c-gemengdE', titel: 'Energie in een weerstand van een gemengde schakeling', gen(H) {
        const W = [10, 15, 22, 33, 47]; const r1 = H.kies(W), r2 = H.kies(W), r3 = H.kies([12, 18, 27, 39]), U = H.kies([12, 24]); const R12 = S.par(r1, r2), R = R12 + r3, I = U / R, U3 = I * r3, E = U3 * I * 60;
        const fig = S.schema({ t: 'ser', e: [{ t: 'par', e: [{ t: 'R', l: r1 + ' Ω', n: 'R₁' }, { t: 'R', l: r2 + ' Ω', n: 'R₂' }] }, { t: 'R', l: r3 + ' Ω', n: 'R₃' }] }, { bron: U + ' V' });
        return { tekst: 'Bereken hoeveel elektrische energie er in 1,0 minuut in <i>R</i>₃ wordt omgezet.', fig, antw: E, dim: 'E', sig: 2, eenheid: H.kies(['J', 'kJ']),
          uitleg: H.uitw([`<i>R</i>₁ = ${r1} Ω, <i>R</i>₂ = ${r2} Ω, <i>R</i>₃ = ${r3} Ω`, `<i>U</i> = ${U} V, <i>t</i> = 60 s`], 'Δ<i>E</i> in <i>R</i>₃', [`<i>R</i>₁,₂ = ${H.f(R12, 3)} Ω, <i>R</i><sub>tot</sub> = ${H.f(R, 3)} Ω`, `<i>I</i> = ${U} / ${H.f(R, 3)} = ${H.f(I, 3)} A`, `<i>U</i>₃ = <i>IR</i>₃ = ${H.f(U3, 3)} V`, `<i>Q</i> = <i>It</i> = ${H.f(I * 60, 3)} C`, `Δ<i>E</i> = <i>U</i>₃·<i>Q</i> = ${H.f(U3, 3)} × ${H.f(I * 60, 3)} = ${H.f(E, 3)} J`]) }; } },
    { id: 'c-thermo', titel: 'Sensorspanning bij een bepaalde temperatuur', gen(H) {
        const R0 = 1200, b = H.kies([0.028, 0.03]), T = H.int(3, 16) * 5, R = H.kies([150, 220, 330, 470]); const Rn = R0 * Math.exp(-b * T), UR = 5.0 * R / (R + Rn);
        if (Rn < 80) return this.gen(H);
        const p = []; for (let x = 0; x <= 120; x += 2) p.push([x, R0 * Math.exp(-b * x)]);
        const fig = H.svgGrafiek({ x: { max: 120, stap: 5, lab: 'T (°C)', elke: 4 }, y: { max: 1400, stap: 50, lab: 'R (Ω)', elke: 4 }, lijnen: [p] });
        return { tekst: `Een NTC en een ohmse weerstand van ${R} Ω staan in serie op 5,0 V. De sensorspanning wordt over de <b>ohmse weerstand</b> gemeten. Het diagram geeft de weerstand van de NTC.<br>Bepaal de sensorspanning bij een temperatuur van ${T} °C.`, fig, antw: UR, dim: 'U', sig: 2, eenheid: 'V', marge: 0.06,
          uitleg: H.uitw(['<i>U</i><sub>tot</sub> = 5,0 V', `<i>R</i> = ${R} Ω`, `<i>T</i> = ${T} °C`], '<i>U</i><sub>R</sub>', [`Aflezen: <i>R</i><sub>NTC</sub> ≈ ${H.f(Rn, 2)} Ω`, `<i>R</i><sub>tot</sub> = ${R} + ${H.f(Rn, 3)} = ${H.f(R + Rn, 3)} Ω`, `<i>I</i> = 5,0 / ${H.f(R + Rn, 3)} = ${H.f(5 / (R + Rn), 3)} A`, `<i>U</i><sub>R</sub> = <i>IR</i> = ${H.f(UR, 3)} V`, '<span class="let">Aflezen: je antwoord mag 6% afwijken.</span>']) }; } },
    { id: 'c-bakoven', titel: 'Bakoven-sensor: temperatuur uit het vermogen', gen(H) {
        const f = T => 2000 * Math.exp(-0.012 * T); const T = H.int(10, 40) * 5, Rv = H.kies([330, 470, 500, 680]); const Rt = Rv + f(T), P = 12 * 12 / Rt, Pr = H.n(P * 1000, P * 1000, 2);
        const Rtw = 144 / (Pr.v / 1000), Rn = Rtw - Rv; if (Rn < 150) return this.gen(H);
        const Tw = Math.log(2000 / Rn) / 0.012;
        const p = []; for (let x = 0; x <= 250; x += 5) p.push([x, f(x)]);
        const fig = H.svgGrafiek({ x: { max: 250, stap: 10, lab: 'T (°C)', elke: 5 }, y: { max: 2000, stap: 100, lab: 'R (Ω)', elke: 4 }, lijnen: [p] });
        return { tekst: `In een bakoven zit een NTC die in serie staat met een vaste weerstand van ${Rv} Ω. De schakeling is aangesloten op een spanningsbron van 12 V. Het diagram geeft de weerstand van de NTC als functie van de temperatuur. Het totale vermogen van de schakeling is ${Pr.t} mW.<br>Bepaal de temperatuur in de oven. Gebruik <i>P</i><sub>tot</sub> = <i>U</i><sub>tot</sub>²/<i>R</i><sub>tot</sub>.`, fig, antw: Tw, dim: 'tC', sig: 2, eenheid: '°C', marge: 0.08,
          uitleg: H.uitw(['<i>U</i><sub>tot</sub> = 12 V', `<i>P</i><sub>tot</sub> = ${Pr.t} mW = ${H.f(Pr.v / 1000, 2)} W`, `<i>R</i><sub>vast</sub> = ${Rv} Ω`], '<i>T</i>', [`<i>R</i><sub>tot</sub> = <i>U</i>²/<i>P</i> = 12² / ${H.f(Pr.v / 1000, 2)} = ${H.f(Rtw, 3)} Ω`, `Serie: <i>R</i><sub>NTC</sub> = ${H.f(Rtw, 3)} − ${Rv} = ${H.f(Rn, 3)} Ω`, `Aflezen bij ${H.f(Rn, 3)} Ω: <i>T</i> ≈ ${H.f(Tw, 2)} °C`, '<span class="let">Aflezen: je antwoord mag 8% afwijken.</span>']) }; } },
    { id: 'c-taser', titel: 'Energie en elektronen bij een taser', gen(H) {
        const U = H.kies([1200, 1400, 1600]), I = H.n(1.1, 2.1, 2), t = H.kies([4.0, 5.0, 6.0]); const P = U * I.v / 1000, E = P * t, n = I.v / 1000 * t / 1.602e-19;
        const wat = H.kies(['E', 'n']);
        const intro = `Een taser geeft gemiddeld een spanning van ${U} V bij een stroomsterkte van ${I.t} mA. Een schok duurt ${H.f(t, 2)} s.`;
        if (wat === 'E') return { tekst: `${intro}<br>Bereken de elektrische energie die iemand bij één schok ontvangt.`, antw: E, dim: 'E', sig: 2, eenheid: 'J',
          uitleg: H.uitw([`<i>U</i> = ${U} V`, `<i>I</i> = ${I.t} mA = ${H.f(I.v / 1000, 2)} A`, `<i>t</i> = ${H.f(t, 2)} s`], '<i>E</i>', [`<i>P</i> = <i>UI</i> = ${U} × ${H.f(I.v / 1000, 2)} = ${H.f(P, 3)} W`, `<i>E</i> = <i>Pt</i> = ${H.f(P, 3)} × ${H.f(t, 2)} = ${H.f(E, 3)} J`]) };
        return { tekst: `${intro}<br>Bereken hoeveel elektronen er bij één schok door de stroomkring gaan. (Zoek <i>e</i> op in BiNaS tabel 7A.)`, antw: n, dim: '-', sig: 2,
          uitleg: H.uitw([`<i>I</i> = ${I.t} mA = ${H.f(I.v / 1000, 2)} A`, `<i>t</i> = ${H.f(t, 2)} s`, '<i>e</i> = 1,602·10⁻¹⁹ C (BiNaS tabel 7A)'], 'aantal elektronen', [`<i>Q</i> = <i>It</i> = ${H.f(I.v / 1000, 2)} × ${H.f(t, 2)} = ${H.f(I.v / 1000 * t, 3)} C`, `aantal = <i>Q</i>/<i>e</i> = ${H.f(I.v / 1000 * t, 3)} / 1,602·10⁻¹⁹ = ${H.f(n, 3)}`]) }; } }
  ]
};
})();
