/* Individueel oefenen – Algemene vaardigheden (natuurkunde bovenbouw)
   Vier losse sets die meteen allemaal open zijn (alleOpen). Formaat: zie v5-h8-1.js.
   dim '-' = getal zonder eenheid (geen eenheidmenu). sigZelf = leerling bepaalt zelf het aantal significante cijfers. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
/* ═══════════ extra diagramvragen (worden achter de bestaande templates van 'diagrammen' gezet) ═══════════ */
const DIAGRAM_EXTRA = [
  { id: 'd-vt-krom-opp', titel: 'Kromme (v,t): hokjes tellen', gen(H) {
      const vm = H.kies([8, 10, 12]), tau = H.r(1.5, 3.0), T = H.kies([6, 8]); const v = t => vm * (1 - Math.exp(-t / tau));
      const pts = []; for (let t = 0; t <= 10.001; t += 0.1) pts.push([t, v(t)]);
      let s = 0; for (let t = 0; t < T - 1e-9; t += 0.001) s += (v(t) + v(t + 0.001)) / 2 * 0.001;
      const fig = H.svgGrafiek({ x: { max: 10, stap: 0.5, lab: 't (s)', elke: 2 }, y: { max: 14, stap: 1, lab: 'v (m/s)', elke: 2 }, lijnen: [pts], vul: T });
      return { tekst: `Een sprinter vertrekt vanuit stilstand. Bepaal met het (<i>v</i>,<i>t</i>)-diagram de afstand die hij in de eerste ${T} s aflegt. (Tel hokjes: één hokje is 0,5 s × 1 m s⁻¹.)`, fig, antw: s, dim: 'L', sig: 2, eenheid: 'm', marge: 0.07,
        uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram'], '<i>s</i>', ['<i>s</i> = oppervlakte onder de grafiek tot <i>t</i> = ' + T + ' s', `Eén hokje = 0,5 × 1 = 0,5 m; ongeveer ${H.f(s / 0.5, 2)} hokjes`, `<i>s</i> ≈ ${H.f(s, 2)} m`, '<span class="let">Hokjes tellen: je antwoord mag 7% afwijken.</span>']) }; } },
  { id: 'd-vt-raak', titel: 'Kromme (v,t): versnelling met raaklijn', gen(H) {
      const vm = H.kies([10, 12]), tau = H.kies([2, 2.5, 3]), t0 = H.kies([1, 1.5, 2, 3]); const v = t => vm * (1 - Math.exp(-t / tau)), a = vm / tau * Math.exp(-t0 / tau);
      const pts = []; for (let t = 0; t <= 10.001; t += 0.1) pts.push([t, v(t)]);
      const ts = Math.max(0, t0 - v(t0) / a), te = Math.min(10, t0 + (14 - v(t0)) / a);
      const fig = H.svgGrafiek({ x: { max: 10, stap: 0.5, lab: 't (s)', elke: 2 }, y: { max: 14, stap: 1, lab: 'v (m/s)', elke: 2 }, lijnen: [pts], raak: [[ts, v(t0) + a * (ts - t0)], [te, v(t0) + a * (te - t0)]] });
      return { tekst: `In het (<i>v</i>,<i>t</i>)-diagram is de raaklijn op <i>t</i> = ${H.f(t0, 2)} s getekend (stippellijn).<br>Bepaal de versnelling op dat moment.`, fig, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²', marge: 0.08,
        uitleg: H.uitw(['raaklijn op <i>t</i> = ' + H.f(t0, 2) + ' s'], '<i>a</i>', ['<i>a</i> = steilheid van de raaklijn = Δ<i>v</i>/Δ<i>t</i>', `Kies twee punten ver uit elkaar op de raaklijn, bijv. (${H.f(ts, 2)} s; ${H.f(v(t0) + a * (ts - t0), 2)} m s⁻¹) en (${H.f(te, 2)} s; ${H.f(v(t0) + a * (te - t0), 2)} m s⁻¹)`, `<i>a</i> ≈ ${H.f(a, 2)} m s⁻²`]) }; } },
  { id: 'd-xt-lijn', titel: '(x,t): snelheid op een stuk', gen(H) {
      const t1 = H.kies([2, 3, 4]), x1 = H.kies([10, 15, 20]), t2 = t1 + H.kies([2, 3]), t3 = t2 + H.kies([3, 4, 5]), x3 = x1 + H.kies([20, 25, 30]);
      const pts = [[0, 0], [t1, x1], [t2, x1], [t3, x3]]; const welk = H.kies([1, 3]); const v = welk === 1 ? x1 / t1 : (x3 - x1) / (t3 - t2);
      const fig = H.svgGrafiek({ x: { max: 14, stap: 0.5, lab: 't (s)', elke: 2 }, y: { max: 60, stap: 2.5, lab: 'x (m)', elke: 4 }, lijnen: [pts] });
      return { tekst: `Het (<i>x</i>,<i>t</i>)-diagram hoort bij een wandelaar die even stilstaat. Bepaal de snelheid ${welk === 1 ? 'in het eerste stuk' : 'in het laatste stuk'}.`, fig, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.04,
        uitleg: H.uitw(['(<i>x</i>,<i>t</i>)-diagram'], '<i>v</i>', ['<i>v</i> = steilheid = Δ<i>x</i>/Δ<i>t</i>', welk === 1 ? `= ${x1} / ${t1} = ${H.f(v, 3)} m s⁻¹` : `= (${x3} − ${x1}) / (${t3} − ${t2}) = ${H.f(v, 3)} m s⁻¹`]) }; } },
  { id: 'd-it-opp', titel: '(I,t): lading', gen(H) {
      const I0 = H.kies([20, 30, 40, 50]), T = H.kies([4, 6, 8]); const Q = 0.5 * I0 / 1000 * T;
      const fig = H.svgGrafiek({ x: { max: 10, stap: 0.5, lab: 't (s)', elke: 2 }, y: { max: 60, stap: 2.5, lab: 'I (mA)', elke: 4 }, lijnen: [[[0, I0], [T, 0], [10, 0]]], vul: T });
      return { tekst: 'Een condensator ontlaadt. Het diagram geeft de stroomsterkte als functie van de tijd.<br>Bepaal de lading die in totaal door de stroomkring is gegaan.', fig, antw: Q, dim: 'Q', sig: 2, eenheid: H.kies(['C', 'mC']),
        uitleg: H.uitw(['(<i>I</i>,<i>t</i>)-diagram'], '<i>Q</i>', ['<i>Q</i> = oppervlakte onder de (<i>I</i>,<i>t</i>)-grafiek', `= ½ × ${I0}·10⁻³ A × ${T} s = ${H.f(Q, 3)} C`, '<span class="let">Let op: mA omrekenen naar A.</span>']) }; } },
  { id: 'd-fs-opp', titel: '(F,s): arbeid', gen(H) {
      const F0 = H.kies([300, 400, 500]), s1 = H.kies([2, 3, 4]), F1 = H.kies([100, 150, 200]), s2 = s1 + H.kies([4, 5, 6]);
      const W = F0 * s1 + F1 * (s2 - s1);
      const fig = H.svgGrafiek({ x: { max: 12, stap: 0.5, lab: 's (m)', elke: 2 }, y: { max: 600, stap: 25, lab: 'F (N)', elke: 4 }, lijnen: [[[0, F0], [s1, F0], [s1, F1], [s2, F1], [s2, 0]]], vul: s2 });
      return { tekst: 'Een kist wordt over de vloer geduwd. Het diagram geeft de duwkracht als functie van de verplaatsing.<br>Bepaal de arbeid die de duwkracht verricht.', fig, antw: W, dim: 'E', sig: 2, eenheid: H.kies(['J', 'kJ']),
        uitleg: H.uitw(['(<i>F</i>,<i>s</i>)-diagram'], '<i>W</i>', ['<i>W</i> = oppervlakte onder de grafiek', `= ${F0} × ${s1} + ${F1} × ${s2 - s1} = ${W} J`]) }; } },
  { id: 'd-ht-raak', titel: '(h,t): snelheid met raaklijn', gen(H) {
      const v0 = H.kies([8, 10, 12]), g = 9.81, ttop = v0 / g, t0 = H.kies([0.15, 0.25, 0.35, 0.65, 0.75]) * ttop * 2; const h = t => v0 * t - 0.5 * g * t * t, v = v0 - g * t0;
      const T = 2 * ttop, pts = []; for (let t = 0; t <= T + 1e-9; t += T / 80) pts.push([t, Math.max(0, h(t))]);
      const hmax = [5, 6, 8].find(x => x >= h(ttop) + 0.5) || 8; const tmax = [2, 2.5, 3].find(x => x >= T) || 3;
      let ta = Math.max(0, t0 - 0.45), tb = Math.min(tmax, t0 + 0.45); const yv = t => h(t0) + v * (t - t0); while (yv(ta) < 0 || yv(ta) > hmax) ta += 0.01; while (yv(tb) < 0 || yv(tb) > hmax) tb -= 0.01;
      const fig = H.svgGrafiek({ x: { max: tmax, stap: 0.1, lab: 't (s)', elke: 5 }, y: { max: hmax, stap: 0.25, lab: 'h (m)', elke: 4 }, lijnen: [pts], raak: [[ta, h(t0) + v * (ta - t0)], [tb, h(t0) + v * (tb - t0)]] });
      return { tekst: `Een bal wordt recht omhoog gegooid. In het (<i>h</i>,<i>t</i>)-diagram is de raaklijn op <i>t</i> = ${H.f(t0, 2)} s getekend.<br>Bepaal de snelheid van de bal op dat moment.`, fig, antw: Math.abs(v), dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.1,
        uitleg: H.uitw(['raaklijn op <i>t</i> = ' + H.f(t0, 2) + ' s'], '<i>v</i>', ['<i>v</i> = steilheid van de raaklijn in het (<i>h</i>,<i>t</i>)-diagram', `Uit twee punten op de raaklijn: <i>v</i> ≈ ${H.f(Math.abs(v), 2)} m s⁻¹ (${v > 0 ? 'omhoog' : 'omlaag'})`, '<span class="let">Aflezen van een raaklijn is onnauwkeurig: je antwoord mag 10% afwijken.</span>']) }; } },
  { id: 'd-pt-kwh', titel: '(P,t): energie in kWh', gen(H) {
      const P1 = H.kies([0.5, 1.0, 1.5]), P2 = H.kies([2.0, 2.5, 3.0]), t1 = H.kies([2, 3, 4]), t2 = t1 + H.kies([1, 2]), t3 = t2 + H.kies([3, 4]);
      const E = P1 * t1 + P2 * (t2 - t1) + P1 * (t3 - t2);
      const fig = H.svgGrafiek({ x: { max: 12, stap: 0.5, lab: 't (h)', elke: 2 }, y: { max: 4, stap: 0.25, lab: 'P (kW)', elke: 4 }, lijnen: [[[0, P1], [t1, P1], [t1, P2], [t2, P2], [t2, P1], [t3, P1], [t3, 0]]], vul: t3 });
      return { tekst: 'Het diagram geeft het elektrisch vermogen van een huishouden gedurende een paar uur.<br>Bepaal de verbruikte energie.', fig, antw: E * 3.6e6, dim: 'E', sig: 2, eenheid: 'kWh',
        uitleg: H.uitw(['(<i>P</i>,<i>t</i>)-diagram, <i>P</i> in kW en <i>t</i> in h'], '<i>E</i>', ['<i>E</i> = oppervlakte = som van de rechthoeken', `= ${H.f(P1, 2)}·${t1} + ${H.f(P2, 2)}·${t2 - t1} + ${H.f(P1, 2)}·${t3 - t2} = ${H.f(E, 3)} kWh`, '<span class="let">kW × h = kWh: handig, hoef je niet om te rekenen.</span>']) }; } }
];

/* ═══════════ EENHEDEN OMREKENEN ═══════════ */
const conv = (id, titel, van, naar, f, bereik, sig) => ({ id, titel, gen(H) {
  const x = H.n(bereik[0], bereik[1], sig || H.kies([2, 3])); const y = x.v * f;
  return { tekst: `Reken om: <b>${x.t} ${van}</b> = … <b>${naar}</b>`, antw: y, dim: '-', sig: x.s,
    uitleg: H.uitw([`${x.t} ${van}`], naar, [`1 ${van} = ${H.f(f, 4).replace(/^1·10/, '10')} ${naar}`, `${x.t} × ${H.f(f, 4)} = ${H.f(y, x.s)} ${naar}`, `Het aantal significante cijfers blijft gelijk (${x.s}).`]) }; } });
const SET_OMREKENEN = { id: 'omrekenen', naam: 'Eenheden omrekenen', ic: '🔁', info: 'Voorvoegsels, km/h ↔ m/s, oppervlakte, volume, kWh en dichtheid.',
  items: [
    { id: 'r01', v: 'Hoeveel cm² is 1 m²?', o: ['10⁴ cm²', '10² cm²', '10⁶ cm²', '10³ cm²'], a: 0, fb: [null, '1 m = 10² cm, dus 1 m² = (10²)² cm².', 'Dat is mm² per... nee: (10³)² = 10⁶ hoort bij mm².', 'Dat is het aantal mm in een meter.'], uitleg: '1 m² = (100 cm)² = 10 000 cm² = 10⁴ cm².' },
    { id: 'r02', v: 'Hoeveel m³ is 1 liter?', o: ['10⁻³ m³', '10⁻² m³', '10⁻⁶ m³', '1 m³'], a: 0, uitleg: '1 L = 1 dm³ = (0,1 m)³ = 10⁻³ m³.' },
    { id: 'r03', v: 'Hoeveel joule is 1 kWh?', o: ['3,6·10⁶ J', '1,0·10³ J', '3,6·10³ J', '6,0·10⁴ J'], a: 0, uitleg: '1000 W × 3600 s = 3,6·10⁶ J.' },
    { id: 'r04', v: 'Hoe reken je een snelheid in km h⁻¹ om naar m s⁻¹?', o: ['Delen door 3,6', 'Vermenigvuldigen met 3,6', 'Delen door 1000', 'Delen door 60'], a: 0, uitleg: '1 km h⁻¹ = 1000 m / 3600 s = 1/3,6 m s⁻¹.' },
    { id: 'r05', v: 'Hoeveel kg m⁻³ is 1 g cm⁻³?', o: ['10³ kg m⁻³', '1 kg m⁻³', '10⁻³ kg m⁻³', '10⁶ kg m⁻³'], a: 0, uitleg: '1 g/cm³ = 10⁻³ kg / 10⁻⁶ m³ = 10³ kg m⁻³ (water: 1,0 g cm⁻³ = 1,0·10³ kg m⁻³).' },
    { id: 'r06', v: 'Wat betekent het voorvoegsel µ (micro)?', o: ['10⁻⁶', '10⁻³', '10⁻⁹', '10⁶'], a: 0, uitleg: 'milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹.' },
    { id: 'r07', v: 'Wat betekent het voorvoegsel G (giga)?', o: ['10⁹', '10⁶', '10¹²', '10³'], a: 0, uitleg: 'kilo 10³, mega 10⁶, giga 10⁹, tera 10¹².' },
    { id: 'r08', v: 'Hoeveel mm³ is 1 cm³?', o: ['10³ mm³', '10 mm³', '10² mm³', '10⁶ mm³'], a: 0, uitleg: '1 cm = 10 mm, dus 1 cm³ = 10³ mm³.' }
  ],
  templates: [
    conv('c-kmh', 'km h⁻¹ → m s⁻¹', 'km h⁻¹', 'm s⁻¹', 1 / 3.6, [15, 250]),
    conv('c-ms', 'm s⁻¹ → km h⁻¹', 'm s⁻¹', 'km h⁻¹', 3.6, [2, 90]),
    conv('c-cm2', 'cm² → m²', 'cm²', 'm²', 1e-4, [2, 900]),
    conv('c-mm2', 'mm² → m²', 'mm²', 'm²', 1e-6, [0.5, 50]),
    conv('c-cm3', 'cm³ → m³', 'cm³', 'm³', 1e-6, [5, 900]),
    conv('c-L', 'L → m³', 'L', 'm³', 1e-3, [0.5, 80]),
    conv('c-mL', 'mL → m³', 'mL', 'm³', 1e-6, [5, 900]),
    conv('c-kwh', 'kWh → J', 'kWh', 'J', 3.6e6, [0.5, 900]),
    conv('c-j-kwh', 'MJ → kWh', 'MJ', 'kWh', 1 / 3.6, [2, 500]),
    conv('c-gcm3', 'g cm⁻³ → kg m⁻³', 'g cm⁻³', 'kg m⁻³', 1e3, [0.5, 20]),
    conv('c-us', 'µs → s', 'µs', 's', 1e-6, [2, 900]),
    conv('c-nm', 'nm → m', 'nm', 'm', 1e-9, [300, 800]),
    conv('c-MW', 'MW → W', 'MW', 'W', 1e6, [1, 900]),
    conv('c-min', 'h → s', 'h', 's', 3600, [0.5, 24]),
    conv('c-mg', 'mg → kg', 'mg', 'kg', 1e-6, [2, 900]),
    conv('c-kNcm', 'N cm⁻¹ → N m⁻¹', 'N cm⁻¹', 'N m⁻¹', 100, [0.5, 50])
  ]};

/* ═══════════ RECHTE LIJN MAKEN ═══════════ */
const lijn = (H, xs, a, xlab, ylab, xmax, ymax, xstap, ystap) => {
  const pts = xs.map(x => [x, a * x * (1 + (Math.random() - 0.5) * 0.04)]);
  return H.svgGrafiek({ x: { max: xmax, stap: xstap, lab: xlab, elke: 4 }, y: { max: ymax, stap: ystap, lab: ylab, elke: 4 }, lijnen: [[[0, 0], [xmax, a * xmax]].map(p => p[1] > ymax ? [ymax / a, ymax] : p)], punten: pts });
};
const SET_LINEAIR = { id: 'lineariseren', naam: 'Rechte lijn maken', ic: '📐', info: 'Wat zet je op de assen voor een rechte lijn, en wat betekent de steilheid?',
  items: [
    { id: 'l01', v: 'Voor een massa-veersysteem geldt <i>T</i> = 2π√(<i>m</i>/<i>C</i>). Je zet <i>T</i>² op de verticale as. Wat moet op de horizontale as voor een rechte lijn door de oorsprong?', o: ['<i>m</i>', '√<i>m</i>', '<i>m</i>²', '1/<i>m</i>'], a: 0, uitleg: '<i>T</i>² = (4π²/<i>C</i>)·<i>m</i>: <i>T</i>² is recht evenredig met <i>m</i>.' },
    { id: 'l02', v: 'Je zet <i>T</i>² tegen <i>m</i> uit (<i>T</i> = 2π√(<i>m</i>/<i>C</i>)). Wat is de steilheid van de lijn?', o: ['4π²/<i>C</i>', '<i>C</i>/4π²', '2π/<i>C</i>', '4π²<i>C</i>'], a: 0, uitleg: '<i>T</i>² = (4π²/<i>C</i>)·<i>m</i>, dus steilheid = 4π²/<i>C</i> → <i>C</i> = 4π²/steilheid.' },
    { id: 'l03', v: 'Voor een eenparig versnelde beweging vanuit stilstand geldt <i>s</i> = ½<i>at</i>². Wat zet je uit voor een rechte lijn?', o: ['<i>s</i> tegen <i>t</i>²', '<i>s</i> tegen <i>t</i>', '<i>s</i>² tegen <i>t</i>', '√<i>s</i> tegen <i>t</i>²'], a: 0, uitleg: '<i>s</i> is recht evenredig met <i>t</i>²; de steilheid is ½<i>a</i>.' },
    { id: 'l04', v: 'Je zet E<sub>k</sub> uit tegen <i>v</i>². Wat is de steilheid?', o: ['½<i>m</i>', '<i>m</i>', '2<i>m</i>', '<i>m</i>²'], a: 0, uitleg: 'E<sub>k</sub> = (½<i>m</i>)·<i>v</i>².' },
    { id: 'l05', v: 'Voor de gravitatiekracht geldt <i>F</i> = <i>k</i>/<i>r</i>². Wat zet je uit voor een rechte lijn?', o: ['<i>F</i> tegen 1/<i>r</i>²', '<i>F</i> tegen <i>r</i>²', '<i>F</i> tegen 1/<i>r</i>', '<i>F</i>² tegen <i>r</i>'], a: 0, uitleg: '<i>F</i> is recht evenredig met 1/<i>r</i>².' },
    { id: 'l06', v: 'Bij een vrije val geldt <i>v</i> = √(2<i>gh</i>). Wat zet je uit voor een rechte lijn door de oorsprong?', o: ['<i>v</i>² tegen <i>h</i>', '<i>v</i> tegen <i>h</i>', '<i>v</i> tegen <i>h</i>²', '<i>v</i>² tegen <i>h</i>²'], a: 0, uitleg: '<i>v</i>² = 2<i>g</i>·<i>h</i>; steilheid 2<i>g</i>.' },
    { id: 'l07', v: 'Bij constante temperatuur geldt <i>p</i>·<i>V</i> = constant. Wat zet je uit voor een rechte lijn?', o: ['<i>p</i> tegen 1/<i>V</i>', '<i>p</i> tegen <i>V</i>', '<i>p</i> tegen <i>V</i>²', '<i>p</i>² tegen <i>V</i>'], a: 0, uitleg: '<i>p</i> = constant·(1/<i>V</i>).' },
    { id: 'l08', v: 'Je meet bij een veer E<sub>v</sub> bij verschillende <i>u</i>. Wat zet je uit, en wat is dan de steilheid?', o: ['E<sub>v</sub> tegen <i>u</i>²; steilheid ½<i>C</i>', 'E<sub>v</sub> tegen <i>u</i>; steilheid <i>C</i>', 'E<sub>v</sub> tegen <i>u</i>²; steilheid <i>C</i>', 'E<sub>v</sub>² tegen <i>u</i>; steilheid ½<i>C</i>'], a: 0, uitleg: 'E<sub>v</sub> = (½<i>C</i>)·<i>u</i>².' },
    { id: 'l09', v: 'Waarom maken natuurkundigen graag een rechte lijn van hun meetresultaten?', o: ['Je ziet direct of het verband klopt en je kunt de constante uit de steilheid halen', 'Bij een rechte lijn hoef je maar twee punten te meten en geen meetfouten te tekenen', 'Een kromme lijn wijst op meetfouten, en een rechte lijn laat zien dat het klopt', 'Omdat de rekenmachine geen krommen kan tekenen'], a: 0, uitleg: 'Bij een rechte lijn zie je afwijkingen meteen en lees je één steilheid af, gemiddeld over alle metingen.' },
    { id: 'l10', v: 'Je zet <i>U</i> tegen <i>I</i> uit voor een weerstand. Wat stelt de steilheid voor?', o: ['De weerstand <i>R</i>', 'Het vermogen', 'De lading', '1/<i>R</i>'], a: 0, uitleg: '<i>U</i> = <i>R</i>·<i>I</i>: steilheid = <i>R</i>.' }
  ],
  templates: [
    { id: 'lt-T2m', titel: '<i>T</i>² tegen <i>m</i> → <i>C</i>', gen(H) {
        const C = H.kies([10, 15, 20, 25, 40]); const a = 4 * Math.PI ** 2 / C; const xs = [0.1, 0.2, 0.3, 0.4, 0.5];
        const ymax = [1, 2, 2.5, 4, 5].find(y => y >= a * 0.5) || 5;
        return { tekst: `Leerlingen meten de trillingstijd <i>T</i> van een massa-veersysteem bij verschillende massa’s en zetten <i>T</i>² uit tegen <i>m</i>. Er geldt <i>T</i> = 2π√(<i>m</i>/<i>C</i>).<br>Bepaal met de lijn de veerconstante <i>C</i>.`, fig: lijn(H, xs, a, 'm (kg)', 'T² (s²)', 0.6, ymax, 0.025, ymax / 20), antw: C, dim: 'C', sig: 2, eenheid: 'N m⁻¹', marge: 0.06,
          uitleg: H.uitw(['(<i>m</i>, <i>T</i>²)-lijn'], '<i>C</i>', [`steilheid = Δ(<i>T</i>²)/Δ<i>m</i> ≈ ${H.f(a, 3)} s² kg⁻¹`, '<i>T</i>² = (4π²/<i>C</i>)·<i>m</i> → steilheid = 4π²/<i>C</i>', `<i>C</i> = 4π² / ${H.f(a, 3)} = ${H.f(C, 2)} N m⁻¹`]) }; } },
    { id: 'lt-Ekv2', titel: 'E<sub>k</sub> tegen <i>v</i>² → <i>m</i>', gen(H) {
        const m = H.kies([0.5, 0.8, 1.2, 2.0]); const a = m / 2, xs = [10, 20, 30, 40, 50], ymax = [20, 25, 40, 60].find(y => y >= a * 55);
        return { tekst: 'Een karretje wordt met verschillende snelheden weggeschoten. Uitgezet is de kinetische energie tegen <i>v</i>².<br>Bepaal de massa van het karretje.', fig: lijn(H, xs, a, 'v² (m²/s²)', 'Ek (J)', 60, ymax, 2.5, ymax / 20), antw: m, dim: 'm', sig: 2, eenheid: H.kies(['kg', 'g']), marge: 0.06,
          uitleg: H.uitw(['(<i>v</i>², E<sub>k</sub>)-lijn'], '<i>m</i>', [`steilheid ≈ ${H.f(a, 2)} J/(m² s⁻²) = ${H.f(a, 2)} kg`, 'E<sub>k</sub> = ½<i>m</i>·<i>v</i>² → steilheid = ½<i>m</i>', `<i>m</i> = 2 × ${H.f(a, 2)} = ${H.f(m, 2)} kg`]) }; } },
    { id: 'lt-st2', titel: '<i>s</i> tegen <i>t</i>² → <i>a</i>', gen(H) {
        const acc = H.kies([0.4, 0.6, 0.8, 1.2, 1.6]); const a = acc / 2, xs = [1, 2, 3, 4, 5], ymax = [2, 3, 4, 5].find(y => y >= a * 5.5) || 5;
        return { tekst: 'Een karretje rijdt vanuit stilstand een helling af. Uitgezet is de afgelegde afstand tegen <i>t</i>².<br>Bepaal de versnelling.', fig: lijn(H, xs, a, 't² (s²)', 's (m)', 6, ymax, 0.25, ymax / 20), antw: acc, dim: 'a', sig: 2, eenheid: 'm s⁻²', marge: 0.06,
          uitleg: H.uitw(['(<i>t</i>², <i>s</i>)-lijn'], '<i>a</i>', [`steilheid ≈ ${H.f(a, 2)} m s⁻²`, '<i>s</i> = ½<i>a</i>·<i>t</i>² → steilheid = ½<i>a</i>', `<i>a</i> = 2 × ${H.f(a, 2)} = ${H.f(acc, 2)} m s⁻²`]) }; } },
    { id: 'lt-v2h', titel: '<i>v</i>² tegen <i>h</i> → <i>g</i>', gen(H) {
        const pl = H.kies([['de maan', 1.62], ['Mars', 3.71], ['de aarde', 9.81], ['Venus', 8.87]]); const a = 2 * pl[1], xs = [0.5, 1.0, 1.5, 2.0, 2.5], ymax = [10, 20, 40, 60].find(y => y >= a * 2.8);
        return { tekst: `Op ${pl[0]} laat een robot een kogel van verschillende hoogtes vallen (geen luchtweerstand) en meet de snelheid vlak voor de grond. Uitgezet is <i>v</i>² tegen <i>h</i>.<br>Bepaal de valversnelling <i>g</i> op ${pl[0]}.`, fig: lijn(H, xs, a, 'h (m)', 'v² (m²/s²)', 3, ymax, 0.125, ymax / 20), antw: pl[1], dim: 'a', sig: 2, eenheid: 'm s⁻²', marge: 0.06,
          uitleg: H.uitw(['(<i>h</i>, <i>v</i>²)-lijn'], '<i>g</i>', [`steilheid ≈ ${H.f(a, 2)} m s⁻²`, '<i>v</i>² = 2<i>g</i>·<i>h</i> → steilheid = 2<i>g</i>', `<i>g</i> = ${H.f(a, 2)} / 2 = ${H.f(pl[1], 2)} m s⁻²`]) }; } },
    { id: 'lt-Ezh', titel: 'E<sub>z</sub> tegen <i>h</i> → <i>m</i>', gen(H) {
        const m = H.kies([2, 3, 4, 5]); const a = m * 9.81, xs = [0.5, 1, 1.5, 2, 2.5], ymax = [60, 80, 100, 150].find(y => y >= a * 2.8);
        return { tekst: 'Een gewicht wordt op verschillende hoogtes gehangen. Uitgezet is de zwaarte-energie tegen de hoogte.<br>Bepaal de massa van het gewicht.', fig: lijn(H, xs, a, 'h (m)', 'Ez (J)', 3, ymax, 0.125, ymax / 20), antw: m, dim: 'm', sig: 2, eenheid: 'kg', marge: 0.06,
          uitleg: H.uitw(['(<i>h</i>, E<sub>z</sub>)-lijn'], '<i>m</i>', [`steilheid ≈ ${H.f(a, 3)} J m⁻¹`, 'E<sub>z</sub> = <i>mg</i>·<i>h</i> → steilheid = <i>mg</i>', `<i>m</i> = ${H.f(a, 3)} / 9,81 = ${H.f(m, 2)} kg`]) }; } },
    { id: 'lt-UI', titel: '<i>U</i> tegen <i>I</i> → <i>R</i>', gen(H) {
        const R = H.kies([47, 68, 100, 150, 220]); const a = R / 1000, xs = [10, 20, 30, 40, 50], ymax = [5, 8, 10, 12].find(y => y >= a * 55) || 12;
        return { tekst: 'Bij een weerstand is de spanning gemeten bij verschillende stroomsterktes.<br>Bepaal de weerstand.', fig: lijn(H, xs, a, 'I (mA)', 'U (V)', 60, ymax, 2.5, ymax / 20), antw: R, dim: '-', sig: 2, marge: 0.06,
          uitleg: H.uitw(['(<i>I</i>, <i>U</i>)-lijn'], '<i>R</i> (in Ω)', [`steilheid ≈ ${H.f(a, 2)} V/mA = ${H.f(R, 2)} V/A`, '<i>U</i> = <i>R</i>·<i>I</i> → <i>R</i> = steilheid', `<i>R</i> = ${H.f(R, 2)} Ω`, '<span class="let">Let op: <i>I</i> staat in mA; reken om naar A. Geef je antwoord in Ω (geen eenheid kiezen).</span>']) }; } }
  ]};

/* ═══════════ VERBANDEN HERKENNEN ═══════════ */
const VERBANDEN = {
  recht: { naam: 'recht evenredig', f: (x, k) => k * x, test: 'y/x is steeds gelijk' },
  omgekeerd: { naam: 'omgekeerd evenredig', f: (x, k) => k / x, test: 'x·y is steeds gelijk' },
  kwadr: { naam: 'kwadratisch (y evenredig met x²)', f: (x, k) => k * x * x, test: 'y/x² is steeds gelijk: x 2× zo groot → y 4× zo groot' },
  wortel: { naam: 'wortelverband (y evenredig met √x)', f: (x, k) => k * Math.sqrt(x), test: 'y²/x is steeds gelijk: x 4× zo groot → y 2× zo groot' },
  lineair: { naam: 'lineair, maar niet evenredig', f: (x, k) => k * x + 3 * k, test: 'de toename is per stap gelijk, maar y/x is niet constant (de lijn gaat niet door de oorsprong)' },
  omgkwadr: { naam: 'omgekeerd kwadratisch (y evenredig met 1/x²)', f: (x, k) => k / (x * x), test: 'x²·y is steeds gelijk: x 2× zo groot → y 4× zo klein' }
};
const SET_VERBANDEN = { id: 'verbanden', naam: 'Verbanden herkennen', ic: '🔍', info: 'Recht/omgekeerd evenredig, kwadratisch, wortel: herken het uit een tabel, grafiek of formule.',
  items: [
    { id: 'v01', v: 'Bij welk verband is de grafiek een rechte lijn door de oorsprong?', o: ['Recht evenredig', 'Omgekeerd evenredig', 'Kwadratisch', 'Lineair, niet evenredig'], a: 0, uitleg: 'Recht evenredig: <i>y</i> = <i>kx</i>.' },
    { id: 'v02', v: 'Hoe controleer je in een tabel of <i>y</i> omgekeerd evenredig is met <i>x</i>?', o: ['<i>x</i>·<i>y</i> is steeds hetzelfde', '<i>y</i>/<i>x</i> is steeds hetzelfde', '<i>y</i> neemt steeds met hetzelfde getal af', '<i>y</i>/<i>x</i>² is steeds hetzelfde'], a: 0, fb: [null, 'Dat is de test voor recht evenredig.', 'Dat is een lineair dalend verband.', 'Dat is de test voor kwadratisch.'], uitleg: 'Omgekeerd evenredig: <i>y</i> = <i>k</i>/<i>x</i> ⇔ <i>xy</i> = <i>k</i>.' },
    { id: 'v03', v: 'In E<sub>k</sub> = ½<i>mv</i>²: welk verband is er tussen E<sub>k</sub> en <i>v</i> (bij gelijke massa)?', o: ['Kwadratisch', 'Recht evenredig', 'Omgekeerd evenredig', 'Wortelverband'], a: 0, uitleg: 'E<sub>k</sub> is evenredig met <i>v</i>².' },
    { id: 'v04', v: 'In <i>P</i> = <i>Fv</i> bij constant vermogen: welk verband is er tussen <i>F</i> en <i>v</i>?', o: ['Omgekeerd evenredig', 'Recht evenredig', 'Kwadratisch', 'Geen verband'], a: 0, uitleg: '<i>F</i> = <i>P</i>/<i>v</i>: <i>v</i> 2× zo groot → <i>F</i> half zo groot.' },
    { id: 'v05', v: 'In <i>v</i> = √(2<i>gh</i>): welk verband is er tussen <i>v</i> en <i>h</i>?', o: ['Wortelverband', 'Recht evenredig', 'Kwadratisch', 'Omgekeerd evenredig'], a: 0, uitleg: '<i>v</i> is evenredig met √<i>h</i>.' },
    { id: 'v06', v: 'Een grafiek is een rechte lijn die de <i>y</i>-as snijdt bij <i>y</i> = 5. Wat is het verband?', o: ['Lineair, maar niet recht evenredig', 'Recht evenredig, want het is een rechte', 'Omgekeerd evenredig, met constante 5', 'Kwadratisch'], a: 0, uitleg: 'Recht evenredig moet door de oorsprong gaan.' },
    { id: 'v07', v: '<i>y</i> is omgekeerd kwadratisch evenredig met <i>x</i>. <i>x</i> wordt 3× zo groot. Wat gebeurt er met <i>y</i>?', o: ['9× zo klein', '3× zo klein', '9× zo groot', '√3× zo klein'], a: 0, uitleg: '<i>y</i> ∝ 1/<i>x</i>² → 1/3² = 1/9.' },
    { id: 'v08', v: 'Welke grafiekvorm hoort bij een omgekeerd evenredig verband?', o: ['Een hyperbool: dalend, steeds minder steil, raakt de assen niet', 'Een rechte dalende lijn die beide assen in één punt snijdt', 'Een parabool: stijgend, steeds steiler, door de oorsprong', 'Een rechte lijn door de oorsprong'], a: 0, uitleg: '<i>y</i> = <i>k</i>/<i>x</i>: een hyperbool.' }
  ],
  templates: [
    { id: 'vt-tabel', titel: 'Verband uit een tabel', gen(H) {
        const sleutels = Object.keys(VERBANDEN), s = H.kies(sleutels), V = VERBANDEN[s];
        const xs = s === 'wortel' ? [1, 4, 9, 16, 25] : H.kies([[1, 2, 3, 4, 6], [1, 2, 4, 8, 16], [2, 4, 6, 8, 10]]);
        const k = H.kies([1.5, 2, 2.4, 3, 4.8, 6]) * (s === 'omgekeerd' || s === 'omgkwadr' ? 10 : 1);
        const ys = xs.map(x => V.f(x, k)); const r = y => H.f(y, 3);
        const fig = `<table class="tab"><tr><th><i>x</i></th>${xs.map(x => `<td>${x}</td>`).join('')}</tr><tr><th><i>y</i></th>${ys.map(y => `<td>${r(y)}</td>`).join('')}</tr></table>`;
        const opts = [s].concat(sleutels.filter(z => z !== s).sort(() => Math.random() - 0.5).slice(0, 3));
        return { mc: true, v: 'Welk verband is er tussen <i>x</i> en <i>y</i>?', fig, o: opts.map(x => VERBANDEN[x].naam), uitleg: `Test: ${V.test}.` }; } },
    { id: 'vt-grafiek', titel: 'Verband uit een grafiek', gen(H) {
        const sleutels = ['recht', 'omgekeerd', 'kwadr', 'wortel', 'lineair'], s = H.kies(sleutels), V = VERBANDEN[s];
        const k = { recht: 1, omgekeerd: 2, kwadr: 0.2, wortel: 1.4, lineair: 0.6 }[s]; const pts = [];
        for (let x = s === 'omgekeerd' ? 0.4 : 0; x <= 5.001; x += 0.05) pts.push([x, Math.min(V.f(x, k), 6)]);
        const fig = H.svgGrafiek({ x: { max: 5, stap: 0.25, lab: 'x', elke: 4 }, y: { max: 6, stap: 0.25, lab: 'y', elke: 4 }, lijnen: [pts] });
        const opts = [s].concat(sleutels.filter(x => x !== s).sort(() => Math.random() - 0.5).slice(0, 3));
        return { mc: true, v: 'Welk verband hoort bij deze grafiek?', fig, o: opts.map(x => VERBANDEN[x].naam), uitleg: { recht: 'Rechte lijn door de oorsprong.', omgekeerd: 'Dalende hyperbool die de assen niet raakt.', kwadr: 'Parabool door de oorsprong: steeds steiler.', wortel: 'Door de oorsprong, eerst steil, daarna steeds minder steil.', lineair: 'Rechte lijn die níet door de oorsprong gaat.' }[s] }; } },
    { id: 'vt-factor', titel: 'Factor berekenen', gen(H) {
        const s = H.kies(['kwadr', 'omgekeerd', 'omgkwadr', 'wortel', 'recht']), f = H.kies([2, 3, 4, 5, 0.5]); const k = { recht: f, kwadr: f * f, omgekeerd: 1 / f, omgkwadr: 1 / (f * f), wortel: Math.sqrt(f) }[s];
        const fT = String(f).replace('.', ',');
        return { tekst: `<i>y</i> is ${VERBANDEN[s].naam.replace(/ \(.*\)/, '')} ${s === 'kwadr' ? 'evenredig met <i>x</i>²' : s === 'wortel' ? 'evenredig met √<i>x</i>' : s === 'omgkwadr' ? 'evenredig met 1/<i>x</i>²' : 'met <i>x</i>'}. <i>x</i> wordt ${fT}× zo groot.<br>Met welke factor wordt <i>y</i> vermenigvuldigd?`, antw: k, dim: '-', sig: 2,
          uitleg: H.uitw([`factor voor <i>x</i>: ${fT}`], 'factor voor <i>y</i>', [{ recht: `${fT}`, kwadr: `${fT}² = ${H.f(k, 3)}`, omgekeerd: `1/${fT} = ${H.f(k, 3)}`, omgkwadr: `1/${fT}² = ${H.f(k, 3)}`, wortel: `√${fT} = ${H.f(k, 3)}` }[s]]) }; } }
  ]};

/* ═══════════ GONIOMETRIE EN VECTOREN ═══════════ */
const rad = d => d * Math.PI / 180;
const svgVector = (F, a, lab) => { const L = 220, x = 50 + L * Math.cos(rad(a)), y = 220 - L * Math.sin(rad(a));
  return `<svg viewBox="0 0 360 250" width="360"><defs><marker id="pv" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#d6336c"/></marker></defs><line x1="30" y1="220" x2="340" y2="220" stroke="#888"/><line x1="50" y1="240" x2="50" y2="10" stroke="#888"/><line x1="50" y1="220" x2="${x}" y2="${y}" stroke="#d6336c" stroke-width="3" marker-end="url(#pv)"/><line x1="${x}" y1="${y}" x2="${x}" y2="220" stroke="#1c7ed6" stroke-dasharray="5 4"/><path d="M 100 220 A 50 50 0 0 0 ${50 + 50 * Math.cos(rad(a))} ${220 - 50 * Math.sin(rad(a))}" fill="none" stroke="#333"/><text x="108" y="210" font-size="14">${a}°</text><text x="${Math.min(x + 8, 250)}" y="${Math.max(y - 8, 20)}" font-size="15" fill="#d6336c">${lab}</text></svg>`; };
const SET_GONIO = { id: 'goniometrie', naam: 'Goniometrie en vectoren', ic: '📐', info: 'Sinus, cosinus, tangens; krachten ontbinden en samenstellen.',
  items: [
    { id: 'g01', v: 'In een rechthoekige driehoek: wat is sin α?', o: ['overstaande zijde / schuine zijde', 'aanliggende zijde / schuine zijde', 'overstaande zijde / aanliggende zijde', 'schuine zijde / overstaande zijde'], a: 0, uitleg: 'SOS-CAS-TOA: sin = overstaand/schuin.' },
    { id: 'g02', v: 'In een rechthoekige driehoek: wat is cos α?', o: ['aanliggende zijde / schuine zijde', 'overstaande zijde / schuine zijde', 'overstaande zijde / aanliggende zijde', 'aanliggende zijde / overstaande zijde'], a: 0, uitleg: 'cos = aanliggend/schuin.' },
    { id: 'g03', v: 'In een rechthoekige driehoek: wat is tan α?', o: ['overstaande zijde / aanliggende zijde', 'aanliggende zijde / overstaande zijde', 'overstaande zijde / schuine zijde', 'schuine zijde / aanliggende zijde'], a: 0, uitleg: 'tan = overstaand/aanliggend.' },
    { id: 'g04', v: 'Een kracht <i>F</i> maakt een hoek α met de horizontaal. Hoe groot is de horizontale component?', o: ['<i>F</i> cos α', '<i>F</i> sin α', '<i>F</i> tan α', '<i>F</i>/cos α'], a: 0, uitleg: 'De horizontale component ligt aan de hoek: aanliggend = <i>F</i> cos α.' },
    { id: 'g05', v: 'Een voorwerp ligt op een helling met hellingshoek α. Hoe groot is de component van de zwaartekracht <b>langs</b> de helling?', o: ['<i>mg</i> sin α', '<i>mg</i> cos α', '<i>mg</i> tan α', '<i>mg</i>'], a: 0, fb: [null, 'Dat is de component loodrecht op de helling.', 'tan hoort hier niet bij.', 'Alleen bij een verticale wand.'], uitleg: 'Langs de helling: <i>F</i><sub>z,//</sub> = <i>mg</i> sin α; loodrecht: <i>mg</i> cos α.' },
    { id: 'g06', v: 'Twee krachten van 3,0 N en 4,0 N staan loodrecht op elkaar. Hoe groot is de resulterende kracht?', o: ['5,0 N', '7,0 N', '1,0 N', '12 N'], a: 0, fb: [null, 'Optellen mag alleen bij krachten in dezelfde richting.', 'Aftrekken alleen bij tegengestelde krachten.', 'Dat is het product.'], uitleg: 'Pythagoras: √(3,0² + 4,0²) = 5,0 N.' },
    { id: 'g07', v: 'Hoe bereken je de hoek als je de overstaande en de aanliggende zijde weet?', o: ['α = tan⁻¹(overstaand/aanliggend)', 'α = sin⁻¹(overstaand/aanliggend)', 'α = overstaand/aanliggend', 'α = cos⁻¹(aanliggend/overstaand)'], a: 0, uitleg: 'Gebruik de inverse tangens (shift-tan op de rekenmachine).' },
    { id: 'g08', v: 'Wat moet je rekenmachine instellen bij goniometrie met hoeken in graden?', o: ['DEG (degrees)', 'RAD', 'GRAD', 'Maakt niet uit'], a: 0, uitleg: 'In de natuurkunde rekenen we meestal met graden: DEG.' }
  ],
  templates: [
    { id: 'gt-comp', titel: 'Kracht ontbinden', gen(H) {
        const F = H.n(20, 500, 2), a = H.kies([15, 20, 25, 30, 35, 40, 50, 60, 70]), hor = H.kies([true, false]); const c = hor ? F.v * Math.cos(rad(a)) : F.v * Math.sin(rad(a));
        return { tekst: `Een kracht van ${F.t} N maakt een hoek van ${a}° met de horizontaal (zie figuur).<br>Bereken de ${hor ? 'horizontale' : 'verticale'} component.`, fig: svgVector(F.v, a, 'F = ' + F.t + ' N'), antw: c, dim: 'F', sig: 2, eenheid: 'N',
          uitleg: H.uitw([`<i>F</i> = ${F.t} N, α = ${a}°`], `<i>F</i><sub>${hor ? 'x' : 'y'}</sub>`, [hor ? `<i>F</i><sub>x</sub> = <i>F</i> cos α = ${F.t} × cos ${a}° = ${H.f(c, 3)} N` : `<i>F</i><sub>y</sub> = <i>F</i> sin α = ${F.t} × sin ${a}° = ${H.f(c, 3)} N`]) }; } },
    { id: 'gt-res', titel: 'Resultante van loodrechte krachten', gen(H) {
        const a = H.n(10, 400, 2), b = H.n(10, 400, 2); const R = Math.hypot(a.v, b.v);
        return { tekst: `Op een voorwerp werken een horizontale kracht van ${a.t} N en een verticale kracht van ${b.t} N.<br>Bereken de grootte van de resulterende kracht.`, antw: R, dim: 'F', sig: 2, eenheid: 'N',
          uitleg: H.uitw([`<i>F</i><sub>x</sub> = ${a.t} N, <i>F</i><sub>y</sub> = ${b.t} N`], '<i>F</i><sub>res</sub>', [`<i>F</i><sub>res</sub> = √(${a.t}² + ${b.t}²) = ${H.f(R, 3)} N`]) }; } },
    { id: 'gt-hoek', titel: 'Hoek uit componenten', gen(H) {
        const x = H.n(10, 300, 2), y = H.n(10, 300, 2); const a = Math.atan2(y.v, x.v) * 180 / Math.PI;
        return { tekst: `Een kracht heeft een horizontale component van ${x.t} N en een verticale component van ${y.t} N.<br>Bereken de hoek die de kracht met de horizontaal maakt.`, antw: a, dim: 'hoek', sig: 2, eenheid: '°',
          uitleg: H.uitw([`<i>F</i><sub>x</sub> = ${x.t} N, <i>F</i><sub>y</sub> = ${y.t} N`], 'α', [`tan α = <i>F</i><sub>y</sub>/<i>F</i><sub>x</sub> = ${y.t}/${x.t} = ${H.f(y.v / x.v, 3)}`, `α = tan⁻¹(${H.f(y.v / x.v, 3)}) = ${H.f(a, 3)}°`]) }; } },
    { id: 'gt-helling', titel: 'Zwaartekracht langs een helling', gen(H) {
        const m = H.n(5, 120, 2), a = H.kies([5, 10, 15, 20, 25, 30, 35]), langs = H.kies([true, false]); const c = m.v * 9.81 * (langs ? Math.sin(rad(a)) : Math.cos(rad(a)));
        return { tekst: `Een krat van ${m.t} kg staat op een helling die ${a}° met de horizontaal maakt.<br>Bereken de component van de zwaartekracht ${langs ? '<b>langs</b>' : '<b>loodrecht op</b>'} de helling.`, antw: c, dim: 'F', sig: 2, eenheid: 'N',
          uitleg: H.uitw([`<i>F</i><sub>z</sub> = ${m.t} × 9,81 = ${H.f(m.v * 9.81, 3)} N`, `α = ${a}°`], langs ? '<i>F</i><sub>z,//</sub>' : '<i>F</i><sub>z,⊥</sub>', [langs ? `<i>F</i><sub>z,//</sub> = <i>mg</i> sin α = ${H.f(m.v * 9.81, 3)} × sin ${a}° = ${H.f(c, 3)} N` : `<i>F</i><sub>z,⊥</sub> = <i>mg</i> cos α = ${H.f(m.v * 9.81, 3)} × cos ${a}° = ${H.f(c, 3)} N`]) }; } },
    { id: 'gt-hoogte', titel: 'Hoogte uit weglengte en hoek', gen(H) {
        const s = H.n(50, 2000, 2), a = H.kies([2, 3, 4, 5, 6, 8, 10, 12]); const h = s.v * Math.sin(rad(a));
        return { tekst: `Een weg stijgt onder een hoek van ${a}°. Je rijdt ${s.t} m langs de weg.<br>Bereken hoeveel meter je hoger komt.`, antw: h, dim: 'L', sig: 2, eenheid: 'm',
          uitleg: H.uitw([`<i>s</i> = ${s.t} m (schuine zijde), α = ${a}°`], '<i>h</i>', [`<i>h</i> = <i>s</i> sin α = ${s.t} × sin ${a}° = ${H.f(h, 3)} m`]) }; } },
    { id: 'gt-kracht-uit-comp', titel: 'Kracht uit één component', gen(H) {
        const Fx = H.n(20, 300, 2), a = H.kies([20, 30, 40, 45, 50, 60]); const F = Fx.v / Math.cos(rad(a));
        return { tekst: `Je trekt aan een touw dat ${a}° met de horizontaal maakt. De horizontale component van je trekkracht is ${Fx.t} N.<br>Bereken hoe groot de trekkracht in het touw is.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          uitleg: H.uitw([`<i>F</i><sub>x</sub> = ${Fx.t} N, α = ${a}°`], '<i>F</i>', ['<i>F</i><sub>x</sub> = <i>F</i> cos α → <i>F</i> = <i>F</i><sub>x</sub>/cos α', `<i>F</i> = ${Fx.t} / cos ${a}° = ${H.f(F, 3)} N`]) }; } }
  ]};

/* getal zonder dubbelzinnige nullen aan het eind (bijv. 650 met 2 sign. cijfers) */
const eenduidig = (H, a, b, sig) => { let x; do { x = H.n(a, b, sig); } while (/^\d+0$/.test(x.t)); return x; };
window.OEFENSETS['vaardigheden'] = {
  titel: 'Algemene vaardigheden',
  boek: 'je boek (hoofdstuk 1 en het overzicht ‘vaardigheden’) en Binas',
  alleOpen: true,
  sets: [

  /* ═══════════ 1 · FORMULES OMSCHRIJVEN ═══════════ */
  { id: 'omschrijven', naam: 'Formules omschrijven', ic: '🔀', info: 'Schrijf een formule om naar de gevraagde grootheid.',
    items: [
    { id: 'o01', v: '<i>v</i> = <i>s</i>/<i>t</i>. Schrijf om naar <i>t</i>.', o: ['<i>t</i> = <i>s</i>/<i>v</i>', '<i>t</i> = <i>v</i>/<i>s</i>', '<i>t</i> = <i>sv</i>', '<i>t</i> = <i>s</i> − <i>v</i>'], a: 0, uitleg: 'Vermenigvuldig met <i>t</i>: <i>vt</i> = <i>s</i>. Deel door <i>v</i>: <i>t</i> = <i>s</i>/<i>v</i>.' },
    { id: 'o02', v: '<i>F</i> = <i>ma</i>. Schrijf om naar <i>a</i>.', o: ['<i>a</i> = <i>F</i>/<i>m</i>', '<i>a</i> = <i>m</i>/<i>F</i>', '<i>a</i> = <i>Fm</i>', '<i>a</i> = <i>F</i> − <i>m</i>'], a: 0, uitleg: 'Deel beide kanten door <i>m</i>.' },
    { id: 'o03', v: 'E<sub>k</sub> = ½<i>mv</i>². Schrijf om naar <i>v</i>.', o: ['<i>v</i> = √(2E<sub>k</sub>/<i>m</i>)', '<i>v</i> = 2E<sub>k</sub>/<i>m</i>', '<i>v</i> = √(E<sub>k</sub>/(2<i>m</i>))', '<i>v</i> = √(2<i>m</i>E<sub>k</sub>)'], a: 0, fb: [null, 'Je bent de wortel vergeten: dit is <i>v</i>².', 'De ½ wordt × 2 als je hem naar de andere kant brengt.', '<i>m</i> moet in de noemer.'], uitleg: '× 2: 2E<sub>k</sub> = <i>mv</i>². ÷ <i>m</i>: <i>v</i>² = 2E<sub>k</sub>/<i>m</i>. Wortel: <i>v</i> = √(2E<sub>k</sub>/<i>m</i>).' },
    { id: 'o04', v: 'E<sub>z</sub> = <i>mgh</i>. Schrijf om naar <i>h</i>.', o: ['<i>h</i> = E<sub>z</sub>/(<i>mg</i>)', '<i>h</i> = E<sub>z</sub><i>mg</i>', '<i>h</i> = <i>mg</i>/E<sub>z</sub>', '<i>h</i> = E<sub>z</sub> − <i>mg</i>'], a: 0, uitleg: 'Deel door <i>m</i> én door <i>g</i>.' },
    { id: 'o05', v: 'E<sub>v</sub> = ½<i>Cu</i>². Schrijf om naar <i>u</i>.', o: ['<i>u</i> = √(2E<sub>v</sub>/<i>C</i>)', '<i>u</i> = 2E<sub>v</sub>/<i>C</i>', '<i>u</i> = √(E<sub>v</sub>/(2<i>C</i>))', '<i>u</i> = √(2<i>C</i>/E<sub>v</sub>)'], a: 0, uitleg: '<i>u</i>² = 2E<sub>v</sub>/<i>C</i> → <i>u</i> = √(2E<sub>v</sub>/<i>C</i>).' },
    { id: 'o06', v: '<i>P</i> = <i>W</i>/<i>t</i>. Schrijf om naar <i>W</i>.', o: ['<i>W</i> = <i>Pt</i>', '<i>W</i> = <i>P</i>/<i>t</i>', '<i>W</i> = <i>t</i>/<i>P</i>', '<i>W</i> = <i>P</i> + <i>t</i>'], a: 0, uitleg: 'Vermenigvuldig beide kanten met <i>t</i>.' },
    { id: 'o07', v: 'η = E<sub>nuttig</sub>/E<sub>in</sub>. Schrijf om naar E<sub>in</sub>.', o: ['E<sub>in</sub> = E<sub>nuttig</sub>/η', 'E<sub>in</sub> = η·E<sub>nuttig</sub>', 'E<sub>in</sub> = η/E<sub>nuttig</sub>', 'E<sub>in</sub> = E<sub>nuttig</sub> − η'], a: 0, uitleg: '× E<sub>in</sub>: η·E<sub>in</sub> = E<sub>n</sub>. ÷ η: E<sub>in</sub> = E<sub>n</sub>/η.' },
    { id: 'o08', v: 'ρ = <i>m</i>/<i>V</i>. Schrijf om naar <i>V</i>.', o: ['<i>V</i> = <i>m</i>/ρ', '<i>V</i> = ρ<i>m</i>', '<i>V</i> = ρ/<i>m</i>', '<i>V</i> = <i>m</i> − ρ'], a: 0, uitleg: '× <i>V</i>: ρ<i>V</i> = <i>m</i>. ÷ ρ: <i>V</i> = <i>m</i>/ρ.' },
    { id: 'o09', v: '<i>W</i> = <i>Fs</i> cos α. Schrijf om naar <i>s</i>.', o: ['<i>s</i> = <i>W</i>/(<i>F</i> cos α)', '<i>s</i> = <i>WF</i> cos α', '<i>s</i> = <i>W</i> cos α/<i>F</i>', '<i>s</i> = <i>F</i> cos α/<i>W</i>'], a: 0, uitleg: 'Deel door <i>F</i> en door cos α.' },
    { id: 'o10', v: '<i>U</i> = <i>IR</i>. Schrijf om naar <i>I</i>.', o: ['<i>I</i> = <i>U</i>/<i>R</i>', '<i>I</i> = <i>UR</i>', '<i>I</i> = <i>R</i>/<i>U</i>', '<i>I</i> = <i>U</i> − <i>R</i>'], a: 0, uitleg: 'Deel door <i>R</i>.' },
    { id: 'o11', v: '<i>s</i> = ½<i>at</i>². Schrijf om naar <i>t</i>.', o: ['<i>t</i> = √(2<i>s</i>/<i>a</i>)', '<i>t</i> = 2<i>s</i>/<i>a</i>', '<i>t</i> = √(<i>s</i>/(2<i>a</i>))', '<i>t</i> = √(2<i>as</i>)'], a: 0, uitleg: '<i>t</i>² = 2<i>s</i>/<i>a</i> → <i>t</i> = √(2<i>s</i>/<i>a</i>).' },
    { id: 'o12', v: '<i>Q</i> = <i>cm</i>Δ<i>T</i>. Schrijf om naar Δ<i>T</i>.', o: ['Δ<i>T</i> = <i>Q</i>/(<i>cm</i>)', 'Δ<i>T</i> = <i>Qcm</i>', 'Δ<i>T</i> = <i>cm</i>/<i>Q</i>', 'Δ<i>T</i> = <i>Q</i>/<i>c</i> − <i>m</i>'], a: 0, uitleg: 'Deel door <i>c</i> en door <i>m</i>.' },
    { id: 'o13', v: 'Σ<i>W</i> = ½<i>mv</i><sub>e</sub>² − ½<i>mv</i><sub>b</sub>². Schrijf om naar <i>v</i><sub>e</sub>.', o: ['<i>v</i><sub>e</sub> = √(<i>v</i><sub>b</sub>² + 2Σ<i>W</i>/<i>m</i>)', '<i>v</i><sub>e</sub> = <i>v</i><sub>b</sub> + √(2Σ<i>W</i>/<i>m</i>)', '<i>v</i><sub>e</sub> = √(2Σ<i>W</i>/<i>m</i>) − <i>v</i><sub>b</sub>', '<i>v</i><sub>e</sub> = √(<i>v</i><sub>b</sub>² + Σ<i>W</i>/(2<i>m</i>))'], a: 0, fb: [null, 'Je mag de wortel niet over een som verdelen: √(a + b) ≠ √a + √b.', 'Ook hier is de wortel verkeerd verdeeld.', 'De ½ wordt × 2, niet ÷ 2.'], uitleg: '½<i>mv</i><sub>e</sub>² = Σ<i>W</i> + ½<i>mv</i><sub>b</sub>² → <i>v</i><sub>e</sub>² = <i>v</i><sub>b</sub>² + 2Σ<i>W</i>/<i>m</i>.' },
    { id: 'o14', v: '<i>T</i> = 2π√(<i>m</i>/<i>C</i>). Schrijf om naar <i>C</i>.', o: ['<i>C</i> = 4π²<i>m</i>/<i>T</i>²', '<i>C</i> = 2π<i>m</i>/<i>T</i>', '<i>C</i> = <i>m</i>/(4π²<i>T</i>²)', '<i>C</i> = 4π²<i>T</i>²/<i>m</i>'], a: 0, uitleg: 'Kwadrateer: <i>T</i>² = 4π²<i>m</i>/<i>C</i>. × <i>C</i> en ÷ <i>T</i>²: <i>C</i> = 4π²<i>m</i>/<i>T</i>².' },
    { id: 'o15', v: '<i>F</i> = <i>G</i>·<i>mM</i>/<i>r</i>². Schrijf om naar <i>r</i>.', o: ['<i>r</i> = √(<i>GmM</i>/<i>F</i>)', '<i>r</i> = <i>GmM</i>/<i>F</i>', '<i>r</i> = √(<i>F</i>/(<i>GmM</i>))', '<i>r</i> = (<i>GmM</i>/<i>F</i>)²'], a: 0, uitleg: '<i>r</i>² = <i>GmM</i>/<i>F</i> → wortel.' },
    { id: 'o16', v: '<i>P</i> = <i>Fv</i>. Schrijf om naar <i>v</i>.', o: ['<i>v</i> = <i>P</i>/<i>F</i>', '<i>v</i> = <i>PF</i>', '<i>v</i> = <i>F</i>/<i>P</i>', '<i>v</i> = √(<i>P</i>/<i>F</i>)'], a: 0, uitleg: 'Deel door <i>F</i>.' },
    { id: 'o17', v: '<i>mgh</i> = ½<i>mv</i>². Schrijf om naar <i>v</i>.', o: ['<i>v</i> = √(2<i>gh</i>)', '<i>v</i> = 2<i>gh</i>', '<i>v</i> = √(<i>gh</i>/2)', '<i>v</i> = √(2<i>mgh</i>)'], a: 0, uitleg: 'Deel door <i>m</i> (valt weg), × 2, wortel: <i>v</i> = √(2<i>gh</i>).' },
    { id: 'o18', v: '½<i>Cu</i>² = <i>mgh</i>. Schrijf om naar <i>C</i>.', o: ['<i>C</i> = 2<i>mgh</i>/<i>u</i>²', '<i>C</i> = <i>mgh</i>/(2<i>u</i>²)', '<i>C</i> = 2<i>mgh</i>/<i>u</i>', '<i>C</i> = <i>u</i>²/(2<i>mgh</i>)'], a: 0, uitleg: '× 2 en ÷ <i>u</i>².' }
  ]},

  /* ═══════════ 2 · EENHEDEN UIT FORMULES ═══════════ */
  { id: 'eenheden', naam: 'Eenheden bepalen', ic: '📏', info: 'Leid de eenheid van een grootheid af uit een formule.',
    items: [
    { id: 'e01', v: 'Wat is de joule in SI-grondeenheden? (gebruik E<sub>k</sub> = ½<i>mv</i>²)', o: ['kg m² s⁻²', 'kg m s⁻²', 'kg m² s⁻¹', 'kg s⁻²'], a: 0, uitleg: 'kg × (m s⁻¹)² = kg m² s⁻².' },
    { id: 'e02', v: 'Wat is de newton in SI-grondeenheden? (gebruik <i>F</i> = <i>ma</i>)', o: ['kg m s⁻²', 'kg m² s⁻²', 'kg s⁻²', 'kg m s⁻¹'], a: 0, uitleg: 'kg × m s⁻² = kg m s⁻².' },
    { id: 'e03', v: 'Wat is de watt in SI-grondeenheden? (gebruik <i>P</i> = <i>E</i>/<i>t</i>)', o: ['kg m² s⁻³', 'kg m² s⁻²', 'kg m s⁻³', 'kg m² s⁻¹'], a: 0, uitleg: 'J s⁻¹ = kg m² s⁻² × s⁻¹ = kg m² s⁻³.' },
    { id: 'e04', v: 'Wat is de eenheid van de veerconstante in grondeenheden? (<i>F</i> = <i>Cu</i>)', o: ['kg s⁻²', 'kg m s⁻²', 'kg m⁻¹', 'N m'], a: 0, uitleg: 'N m⁻¹ = kg m s⁻² / m = kg s⁻².' },
    { id: 'e05', v: 'Voor de luchtweerstand geldt <i>F</i><sub>w</sub> = <i>kv</i>². Wat is de eenheid van <i>k</i>?', o: ['kg m⁻¹', 'kg m s⁻²', 'N s m⁻¹', 'kg s⁻¹'], a: 0, fb: [null, 'Dat is de newton zelf.', 'Dat zou gelden bij <i>F</i> = <i>kv</i>.', 'Dat zou gelden bij <i>F</i> = <i>kv</i>.'], uitleg: '<i>k</i> = <i>F</i>/<i>v</i>² → kg m s⁻² / (m² s⁻²) = kg m⁻¹ (= N s² m⁻²).' },
    { id: 'e06', v: 'Voor een kleine weerstandskracht geldt <i>F</i> = <i>bv</i>. Wat is de eenheid van <i>b</i>?', o: ['kg s⁻¹', 'kg m⁻¹', 'kg m s⁻¹', 'N m s⁻¹'], a: 0, uitleg: '<i>b</i> = <i>F</i>/<i>v</i> → kg m s⁻² / (m s⁻¹) = kg s⁻¹ (= N s m⁻¹).' },
    { id: 'e07', v: 'Wat is de eenheid van de stookwaarde <i>r</i><sub>m</sub> in grondeenheden?', o: ['m² s⁻²', 'kg m² s⁻²', 'J kg', 'kg m⁻³'], a: 0, uitleg: 'J kg⁻¹ = kg m² s⁻² / kg = m² s⁻².' },
    { id: 'e08', v: 'Wat is de eenheid van de soortelijke warmte <i>c</i> in <i>Q</i> = <i>cm</i>Δ<i>T</i>?', o: ['J kg⁻¹ K⁻¹', 'J kg K', 'J K⁻¹', 'kg K J⁻¹'], a: 0, uitleg: '<i>c</i> = <i>Q</i>/(<i>m</i>Δ<i>T</i>) → J/(kg·K).' },
    { id: 'e09', v: 'Wat is de eenheid van <i>G</i> in <i>F</i> = <i>G</i>·<i>mM</i>/<i>r</i>²?', o: ['N m² kg⁻²', 'N kg² m⁻²', 'N m kg⁻¹', 'kg m s⁻²'], a: 0, uitleg: '<i>G</i> = <i>Fr</i>²/(<i>mM</i>) → N m² kg⁻².' },
    { id: 'e10', v: 'Wat is de eenheid van druk <i>p</i> = <i>F</i>/<i>A</i> in grondeenheden?', o: ['kg m⁻¹ s⁻²', 'kg m s⁻²', 'kg m⁻² s⁻²', 'N m²'], a: 0, uitleg: 'N m⁻² = kg m s⁻² / m² = kg m⁻¹ s⁻².' },
    { id: 'e11', v: 'Welke formule klopt qua eenheden?', o: ['<i>v</i> = √(2<i>gh</i>)', '<i>v</i> = 2<i>gh</i>', '<i>v</i> = √(2<i>h</i>/<i>g</i>)', '<i>v</i> = <i>gh</i>'], a: 0, fb: [null, 'Eenheid m² s⁻², geen snelheid.', 'Eenheid s: dat is een tijd.', 'Eenheid m² s⁻².'], uitleg: '√(m s⁻² · m) = √(m² s⁻²) = m s⁻¹.' },
    { id: 'e12', v: 'Welke eenheid heeft <i>F</i>·<i>v</i>?', o: ['W', 'J', 'N s', 'kg m s⁻¹'], a: 0, uitleg: 'N × m s⁻¹ = J s⁻¹ = W.' },
    { id: 'e13', v: 'Welke eenheid heeft ½<i>F</i><sub>eind</sub><i>u</i>?', o: ['J', 'N m⁻¹', 'W', 'N'], a: 0, uitleg: 'N × m = J. De ½ heeft geen eenheid.' },
    { id: 'e14', v: 'Je berekent <i>t</i> = √(2<i>s</i>/<i>a</i>). Welke eenheid krijg je?', o: ['s', 's²', 'm s⁻¹', 'm'], a: 0, uitleg: '√(m / (m s⁻²)) = √(s²) = s.' },
    { id: 'e15', v: 'De constante van Planck <i>h</i> volgt uit <i>E</i> = <i>hf</i>. Wat is de eenheid van <i>h</i>?', o: ['J s', 'J s⁻¹', 'J Hz', 'W'], a: 0, uitleg: '<i>h</i> = <i>E</i>/<i>f</i> → J / s⁻¹ = J s.' }
  ]},

  SET_OMREKENEN,

  /* ═══════════ 3 · OPPERVLAKTE EN RAAKLIJN ═══════════ */
  { id: 'diagrammen', naam: 'Oppervlakte en raaklijn', ic: '📈', info: 'Wat betekenen de oppervlakte en de steilheid (raaklijn) in een diagram?',
    items: [
    { id: 'd01', v: 'Wat stelt de oppervlakte onder een (<i>v</i>,<i>t</i>)-diagram voor?', o: ['De verplaatsing', 'De versnelling', 'De kracht', 'De snelheid'], a: 0, uitleg: '<i>v</i> × <i>t</i> = <i>s</i>.' },
    { id: 'd02', v: 'Wat stelt de steilheid van een (<i>v</i>,<i>t</i>)-diagram voor?', o: ['De versnelling', 'De verplaatsing', 'De snelheid', 'De kracht'], a: 0, uitleg: 'Δ<i>v</i>/Δ<i>t</i> = <i>a</i>.' },
    { id: 'd03', v: 'Wat stelt de steilheid van een (<i>x</i>,<i>t</i>)-diagram voor?', o: ['De snelheid', 'De versnelling', 'De verplaatsing', 'De arbeid'], a: 0, uitleg: 'Δ<i>x</i>/Δ<i>t</i> = <i>v</i>.' },
    { id: 'd04', v: 'Wat stelt de oppervlakte onder een (<i>a</i>,<i>t</i>)-diagram voor?', o: ['De snelheidsverandering', 'De verplaatsing', 'De kracht', 'De arbeid'], a: 0, uitleg: '<i>a</i> × <i>t</i> = Δ<i>v</i>.' },
    { id: 'd05', v: 'Wat stelt de oppervlakte onder een (<i>F</i>,<i>u</i>)-diagram voor?', o: ['De arbeid (veerenergie)', 'De veerconstante', 'De uitrekking', 'Het vermogen'], a: 0, uitleg: '<i>F</i> × <i>u</i> = <i>W</i>.' },
    { id: 'd06', v: 'Wat stelt de steilheid van een (<i>F</i>,<i>u</i>)-diagram van een veer voor?', o: ['De veerconstante <i>C</i>', 'De arbeid', 'De veerenergie', 'De massa'], a: 0, uitleg: 'Δ<i>F</i>/Δ<i>u</i> = <i>C</i>.' },
    { id: 'd07', v: 'Wat stelt de oppervlakte onder een (<i>P</i>,<i>t</i>)-diagram voor?', o: ['De energie', 'De kracht', 'Het rendement', 'De snelheid'], a: 0, uitleg: '<i>P</i> × <i>t</i> = <i>E</i>.' },
    { id: 'd08', v: 'Wat stelt de steilheid van een (<i>E</i>,<i>t</i>)-diagram voor?', o: ['Het vermogen', 'De kracht', 'De arbeid', 'De snelheid'], a: 0, uitleg: 'Δ<i>E</i>/Δ<i>t</i> = <i>P</i>.' },
    { id: 'd09', v: 'Wat stelt de oppervlakte onder een (<i>I</i>,<i>t</i>)-diagram voor?', o: ['De lading', 'De spanning', 'De weerstand', 'Het vermogen'], a: 0, uitleg: '<i>I</i> × <i>t</i> = <i>Q</i> (lading in C).' },
    { id: 'd10', v: 'Hoe bepaal je de snelheid op één tijdstip in een kromme (<i>x</i>,<i>t</i>)-grafiek?', o: ['Teken de raaklijn op dat tijdstip en bepaal de steilheid daarvan', 'Lees <i>x</i> op dat tijdstip af en deel die waarde door de tijd <i>t</i>', 'Bepaal de oppervlakte onder de grafiek tot aan dat tijdstip', 'Neem het hoogste punt van de grafiek'], a: 0, fb: [null, 'Dat geeft de gemiddelde snelheid vanaf <i>t</i> = 0.', 'De oppervlakte onder een (<i>x</i>,<i>t</i>)-grafiek heeft geen betekenis.', 'Dat zegt niets over de snelheid op dat moment.'], uitleg: 'Momentane snelheid = steilheid van de raaklijn = Δ<i>x</i>/Δ<i>t</i> van de raaklijn.' },
    { id: 'd11', v: 'Welke eenheid heeft de oppervlakte onder een (<i>v</i>,<i>t</i>)-diagram met <i>v</i> in m s⁻¹ en <i>t</i> in s?', o: ['m', 'm s⁻²', 'm s⁻¹', 's'], a: 0, uitleg: 'm s⁻¹ × s = m.' },
    { id: 'd12', v: 'De raaklijn aan een (<i>h</i>,<i>t</i>)-grafiek van een vallende bal is horizontaal. Wat betekent dat?', o: ['De snelheid is op dat moment 0', 'De versnelling is op dat moment 0', 'De bal ligt op dat moment stil op de grond', 'De energie is 0'], a: 0, uitleg: 'Steilheid 0 → <i>v</i> = 0 (het hoogste punt).' }
  ],
    templates: [
    { id: 'd-vt-opp', titel: '(v,t): verplaatsing uit oppervlakte', gen(H) {
        const v1 = H.kies([4, 6, 8, 10, 12]), t1 = H.kies([2, 3, 4]), t2 = t1 + H.kies([4, 6, 8]), t3 = t2 + H.kies([2, 3, 4]);
        const s = 0.5 * v1 * t1 + v1 * (t2 - t1) + 0.5 * v1 * (t3 - t2);
        const fig = H.svgGrafiek({ x: { max: 18, stap: 1, lab: 't (s)', elke: 2 }, y: { max: 14, stap: 1, lab: 'v (m/s)', elke: 2 }, lijnen: [[[0, 0], [t1, v1], [t2, v1], [t3, 0]]], vul: t3 });
        return { tekst: 'Het (<i>v</i>,<i>t</i>)-diagram hoort bij een karretje dat optrekt, constant rijdt en afremt.<br>Bepaal de totale verplaatsing.', fig, antw: s, dim: 'L', sig: 2, eenheid: 'm',
          uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram'], '<i>s</i>', ['<i>s</i> = oppervlakte onder de grafiek', `= ½·${v1}·${t1} + ${v1}·${t2 - t1} + ½·${v1}·${t3 - t2} = ${s} m`]) }; } },
    { id: 'd-vt-steil', titel: '(v,t): versnelling uit steilheid', gen(H) {
        const v0 = H.kies([0, 2, 4]), v1 = v0 + H.kies([6, 8, 10]), t1 = H.kies([4, 5, 8]); const a = (v1 - v0) / t1;
        const fig = H.svgGrafiek({ x: { max: 10, stap: 0.5, lab: 't (s)', elke: 2 }, y: { max: 16, stap: 1, lab: 'v (m/s)', elke: 2 }, lijnen: [[[0, v0], [t1, v1], [10, v1]]] });
        return { tekst: 'Bepaal met het diagram de versnelling tijdens het optrekken.', fig, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
          uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram'], '<i>a</i>', ['<i>a</i> = steilheid = Δ<i>v</i>/Δ<i>t</i>', `= (${v1} − ${v0}) / ${t1} = ${H.f(a, 3)} m s⁻²`]) }; } },
    { id: 'd-xt-raak', titel: '(x,t): snelheid met raaklijn', gen(H) {
        const a = H.kies([0.5, 0.8, 1.0, 1.2]), t0 = H.kies([4, 5, 6]); const T = 8, x = t => 0.5 * a * t * t; const pts = []; for (let t = 0; t <= T + 1e-9; t += 0.1) pts.push([t, x(t)]);
        const v = a * t0, xmax = [20, 40, 50].find(m => m >= x(T)); const tEnd = Math.min(T, t0 + (xmax - x(t0)) / v);
        const fig = H.svgGrafiek({ x: { max: T, stap: 0.5, lab: 't (s)', elke: 2 }, y: { max: xmax, stap: xmax / 20, lab: 'x (m)', elke: 4 }, lijnen: [pts], raak: [[t0 / 2, 0], [tEnd, x(t0) + v * (tEnd - t0)]] });
        return { tekst: `In het (<i>x</i>,<i>t</i>)-diagram van een versnellende auto is de raaklijn op <i>t</i> = ${t0} s getekend (stippellijn).<br>Bepaal de snelheid op <i>t</i> = ${t0} s.`, fig, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.06,
          uitleg: H.uitw(['raaklijn op <i>t</i> = ' + t0 + ' s'], '<i>v</i>', ['<i>v</i> = steilheid van de raaklijn = Δ<i>x</i>/Δ<i>t</i>', `De raaklijn snijdt de <i>t</i>-as bij ${H.f(t0 / 2, 2)} s en gaat door (${t0} s; ${H.f(x(t0), 3)} m)`, `<i>v</i> = ${H.f(x(t0), 3)} / ${H.f(t0 / 2, 2)} = ${H.f(v, 2)} m s⁻¹`, '<span class="let">Kies twee punten ver uit elkaar op de raaklijn; je antwoord mag 6% afwijken.</span>']) }; } },
    { id: 'd-fu-steil', titel: '(F,u): veerconstante uit steilheid', gen(H) {
        const C = H.kies([20, 25, 40, 50, 80]), umax = H.kies([8, 10, 12]); const Fmax = C * umax / 100;
        const fig = H.svgGrafiek({ x: { max: 14, stap: 0.5, lab: 'u (cm)', elke: 2 }, y: { max: Math.ceil(Fmax * 1.2), stap: Math.ceil(Fmax * 1.2) / 20, lab: 'F (N)', elke: 4 }, lijnen: [[[0, 0], [umax, Fmax]]] });
        return { tekst: 'Het diagram geeft de veerkracht als functie van de uitrekking.<br>Bepaal de veerconstante.', fig, antw: C, dim: 'C', sig: 2, eenheid: 'N m⁻¹', marge: 0.04,
          uitleg: H.uitw(['(<i>F</i>,<i>u</i>)-diagram'], '<i>C</i>', ['<i>C</i> = steilheid = Δ<i>F</i>/Δ<i>u</i>', `= ${H.f(Fmax, 3)} N / ${H.f(umax / 100, 2)} m = ${C} N m⁻¹`, '<span class="let">Let op: zet cm om naar m.</span>']) }; } },
    { id: 'd-at-opp', titel: '(a,t): snelheidsverandering', gen(H) {
        const a1 = H.kies([2, 3, 4]), t1 = H.kies([3, 4, 5]), t2 = t1 + H.kies([2, 3, 4]); const dv = a1 * t1 + 0.5 * a1 * (t2 - t1);
        const fig = H.svgGrafiek({ x: { max: 10, stap: 0.5, lab: 't (s)', elke: 2 }, y: { max: 5, stap: 0.25, lab: 'a (m/s²)', elke: 4 }, lijnen: [[[0, a1], [t1, a1], [t2, 0], [10, 0]]], vul: t2 });
        return { tekst: 'Een auto staat op <i>t</i> = 0 stil. Het diagram geeft de versnelling.<br>Bepaal de snelheid die de auto uiteindelijk heeft.', fig, antw: dv, dim: 'v', sig: 2, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
          uitleg: H.uitw(['(<i>a</i>,<i>t</i>)-diagram, <i>v</i><sub>0</sub> = 0'], '<i>v</i>', ['Δ<i>v</i> = oppervlakte onder de (<i>a</i>,<i>t</i>)-grafiek', `= ${a1}·${t1} + ½·${a1}·${t2 - t1} = ${H.f(dv, 3)} m s⁻¹`]) }; } }
  ].concat(DIAGRAM_EXTRA)},

  SET_LINEAIR,
  SET_VERBANDEN,
  SET_GONIO,

  /* ═══════════ 4 · SIGNIFICANTIE ═══════════ */
  { id: 'significantie', naam: 'Significantie', ic: '🎯', info: 'Significante cijfers tellen, afronden en het juiste aantal in je antwoord.',
    items: [
    { id: 's01', v: 'Hoeveel significante cijfers heeft 0,0450?', o: ['3', '2', '4', '5'], a: 0, fb: [null, 'De 0 aan het eind telt wél mee.', 'Nullen vóór het eerste cijfer tellen niet mee.', 'Nullen vooraan tellen niet.'], uitleg: 'Nullen vooraan tellen niet; de 0 achteraan wel: 4, 5, 0 → 3.' },
    { id: 's02', v: 'Hoeveel significante cijfers heeft 3,20·10³?', o: ['3', '2', '4', '6'], a: 0, uitleg: 'Alleen de cijfers vóór ·10ⁿ tellen: 3, 2, 0.' },
    { id: 's03', v: 'Hoeveel significante cijfers heeft 2005?', o: ['4', '2', '3', '1'], a: 0, uitleg: 'Nullen tussen andere cijfers tellen altijd mee.' },
    { id: 's04', v: 'Hoeveel significante cijfers heeft 0,008?', o: ['1', '3', '4', '0'], a: 0, uitleg: 'Alleen de 8 telt.' },
    { id: 's05', v: 'Welke regel geldt bij vermenigvuldigen en delen?', o: ['Het antwoord krijgt evenveel significante cijfers als het gegeven met de minste significante cijfers', 'Het antwoord krijgt evenveel cijfers achter de komma als het gegeven met de minste decimalen', 'Het antwoord krijgt altijd 3 significante cijfers', 'Het antwoord krijgt evenveel significante cijfers als het gegeven met de meeste significante cijfers'], a: 0, fb: [null, 'Dat is de regel bij optellen en aftrekken.', 'Nee, dat hangt af van de gegevens.', 'Nee: afronden is nodig.'], uitleg: 'Vermenigvuldigen/delen: kleinste aantal significante cijfers.' },
    { id: 's06', v: 'Welke regel geldt bij optellen en aftrekken?', o: ['Het antwoord krijgt evenveel decimalen als het gegeven met de minste decimalen', 'Het antwoord krijgt evenveel significante cijfers als het gegeven met de minste', 'Het antwoord krijgt altijd 2 decimalen', 'Er geldt geen regel'], a: 0, uitleg: 'Bijv. 12,3 m + 4,56 m = 16,9 m (1 decimaal).' },
    { id: 's07', v: 'Je wilt 2500 m schrijven met 2 significante cijfers. Hoe doe je dat?', o: ['2,5·10³ m', '2500 m', '25·10² m', '2,500·10³ m'], a: 0, fb: [null, 'Hierbij is niet duidelijk hoeveel nullen meetellen.', 'Dit is ook 2 cijfers, maar ongebruikelijk; in de wetenschappelijke notatie staat 1 cijfer vóór de komma.', 'Dit zijn 4 significante cijfers.'], uitleg: 'Wetenschappelijke notatie maakt het aantal significante cijfers eenduidig.' },
    { id: 's08', v: 'Hoe ga je om met tussenantwoorden?', o: ['Rond niet af, of reken met een cijfer extra; rond pas het eindantwoord af', 'Rond elk tussenantwoord meteen af op het juiste aantal significante cijfers', 'Rond tussenantwoorden af op hele getallen', 'Rond elk tussenantwoord en het eindantwoord af op twee decimalen'], a: 0, uitleg: 'Tussentijds afronden geeft afrondfouten in je eindantwoord.' },
    { id: 's09', v: 'Je rekent met <i>m</i> = 2,0 kg en <i>g</i> = 9,81 m s⁻². Hoeveel significante cijfers krijgt <i>F</i><sub>z</sub> = <i>mg</i>?', o: ['2', '3', '1', '4'], a: 0, uitleg: '2,0 heeft 2, 9,81 heeft 3 → het kleinste aantal: 2. <i>F</i><sub>z</sub> = 20 N.' },
    { id: 's10', v: 'Wat is het verschil tussen 1,5 m en 1,50 m?', o: ['1,50 m is nauwkeuriger gemeten (op de cm)', 'Er is geen verschil', '1,5 m is nauwkeuriger', '1,50 m is langer'], a: 0, uitleg: 'Meer significante cijfers = nauwkeuriger meting.' }
  ],
    templates: [
    { id: 's-afronden', titel: 'Afronden', gen(H) {
        const n = H.kies([2, 3, 4]); const e = H.int(-4, 5); const r = Number((H.r(1, 9.99) * 10 ** e).toPrecision(6));
        const tekst = `Rond ${H.f(r, 6)} af op <b>${n}</b> significante cijfers.`;
        return { tekst, antw: r, dim: '-', sig: n, marge: 1e-9,
          uitleg: H.uitw([`getal = ${H.f(r, 6)}`], `${n} significante cijfers`, [`Tel ${n} cijfers vanaf het eerste cijfer dat geen 0 is, en kijk naar het volgende cijfer om af te ronden.`]) }; } },
    { id: 's-v', titel: 'Snelheid: zelf het aantal cijfers kiezen', gen(H) {
        const s = eenduidig(H, 50, 900, H.kies([2, 3, 4])), t = eenduidig(H, 3, 60, H.kies([2, 3])); const v = s.v / t.v, sig = Math.min(s.s, t.s);
        return { tekst: `Een fietser legt ${s.t} m af in ${t.t} s. Bereken de gemiddelde snelheid.`, antw: v, dim: 'v', sig, sigZelf: true, eenheid: 'm s⁻¹', sigUitleg: `${s.t} heeft ${s.s} en ${t.t} heeft ${t.s} significante cijfers; het antwoord krijgt het kleinste aantal: ${sig}.`,
          uitleg: H.uitw([`<i>s</i> = ${s.t} m (${s.s} sign. cijfers)`, `<i>t</i> = ${t.t} s (${t.s} sign. cijfers)`], '<i>v</i>', [`<i>v</i> = ${s.t} / ${t.t} = ${H.f(v, 5)}… m s⁻¹`, `Delen: kleinste aantal significante cijfers = ${sig}`]) }; } },
    { id: 's-ek', titel: 'E<sub>k</sub>: zelf het aantal cijfers kiezen', gen(H) {
        const m = eenduidig(H, 0.5, 90, H.kies([2, 3])), v = eenduidig(H, 1.0, 30, H.kies([2, 3, 4])); const E = 0.5 * m.v * v.v * v.v, sig = Math.min(m.s, v.s);
        return { tekst: `Een voorwerp van ${m.t} kg heeft een snelheid van ${v.t} m s⁻¹. Bereken de kinetische energie.`, antw: E, dim: 'E', sig, sigZelf: true, eenheid: 'J', sigUitleg: `${m.t} kg heeft ${m.s} en ${v.t} m s⁻¹ heeft ${v.s} significante cijfers; de ½ is exact en telt niet mee. Antwoord: ${sig} cijfers.`,
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg (${m.s})`, `<i>v</i> = ${v.t} m s⁻¹ (${v.s})`], 'E<sub>k</sub>', [`E<sub>k</sub> = ½ × ${m.t} × ${v.t}² = ${H.f(E, 5)}… J`, `Kleinste aantal significante cijfers: ${sig} (de ½ is een exact getal)`]) }; } },
    { id: 's-rho', titel: 'Dichtheid: zelf het aantal cijfers kiezen', gen(H) {
        const m = eenduidig(H, 20, 900, H.kies([2, 3, 4])), V = eenduidig(H, 5, 400, H.kies([2, 3])); const r = m.v / V.v * 1000, sig = Math.min(m.s, V.s);
        return { tekst: `Een blokje van ${m.t} g heeft een volume van ${V.t} cm³. Bereken de dichtheid in kg m⁻³.`, antw: r, dim: 'rho', sig, sigZelf: true, eenheid: 'kg m⁻³', sigUitleg: `${m.t} heeft ${m.s} en ${V.t} heeft ${V.s} significante cijfers → ${sig}.`,
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, m.s)} kg`, `<i>V</i> = ${V.t} cm³ = ${H.f(V.v * 1e-6, V.s)} m³`], 'ρ', [`ρ = <i>m</i>/<i>V</i> = ${H.f(r, 5)}… kg m⁻³`, `Afronden op ${sig} significante cijfers`]) }; } }
  ]}
  ]
};
})();
