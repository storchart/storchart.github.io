/* Individueel oefenen – Algemene vaardigheden HAVO (natuurkunde bovenbouw havo)
   Afgeleid van vaardigheden.js (vwo), aangepast aan de havo: formules en eenheden uit de havo-stof,
   geen ‘rechte lijn maken’ en geen goniometrie (sos-cas-toa); vectoren met krachtenschaal en constructie.
   Alle sets zijn meteen open (alleOpen). Formaat: zie v5-h8-1.js.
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

/* ═══════════ VECTOREN EN KRACHTEN TEKENEN (havo: met krachtenschaal en constructie, zonder goniometrie) ═══════════ */
/* pijlen op een rooster; v = [{x, y, dx, dy, lab, k, stip}] in hokjes, y omhoog */
const rooster = (nx, ny, v, schaal) => {
  const h = 22, L = 20, T = 34, W = L * 2 + nx * h, Hh = T + ny * h + 20; let g = '';
  for (let i = 0; i <= nx; i++) g += `<line x1="${L + i * h}" x2="${L + i * h}" y1="${T}" y2="${T + ny * h}" stroke="#e3e8ef"/>`;
  for (let j = 0; j <= ny; j++) g += `<line x1="${L}" x2="${L + nx * h}" y1="${T + j * h}" y2="${T + j * h}" stroke="#e3e8ef"/>`;
  const X = x => L + x * h, Y = y => T + (ny - y) * h;
  v.forEach((p, i) => { const k = p.k || ['#d6336c', '#1c7ed6', '#2b8a3e', '#e8590c'][i % 4];
    g += `<defs><marker id="pv${i}" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="${k}"/></marker></defs>`
      + `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.5" fill="${k}"/><line x1="${X(p.x)}" y1="${Y(p.y)}" x2="${X(p.x + p.dx)}" y2="${Y(p.y + p.dy)}" stroke="${k}" stroke-width="3" marker-end="url(#pv${i})"/>`
      + `<text x="${X(p.x + p.dx) + (p.dx < 0 ? -6 : 8)}" y="${Y(p.y + p.dy) + (p.dy > 0 ? -4 : 14)}" font-size="14" font-style="italic" fill="${k}" text-anchor="${p.dx < 0 ? 'end' : 'start'}">${p.lab}</text>`; });
  return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}"><text x="${L}" y="20" font-size="14">${schaal}</text>${g}</svg>`;
};
/* twee niet-evenwijdige vectoren met hele hokjes, resultante past in het rooster */
const tweeVectoren = H => { for (;;) { const a = [H.int(1, 7), H.int(-3, 5)], b = [H.int(-3, 6), H.int(1, 7)]; const r = [a[0] + b[0], a[1] + b[1]];
  if (a[0] * b[1] - a[1] * b[0] !== 0 && r[0] >= 1 && r[0] <= 10 && r[1] >= 1 && r[1] <= 9 && Math.min(...[a[0], b[0], 0]) >= -3 && a[1] >= -3) return { a, b, r }; } };
const SET_VECTOR = { id: 'vectoren', naam: 'Vectoren en krachten tekenen', ic: '➡️', info: 'Krachtenschaal, resultante (kop-staart en parallellogram), ontbinden en evenwicht.',
  items: [
    { id: 'v01', v: 'Wat zijn de drie kenmerken van een krachtvector?', o: ['Aangrijpingspunt, richting en grootte (lengte van de pijl)', 'Kleur, dikte en grootte (lengte van de pijl in cm)', 'Massa, richting en snelheid', 'Grootte (in newton), eenheid en de krachtenschaal'], a: 0, uitleg: 'De pijl begint in het aangrijpingspunt, wijst in de richting van de kracht, en de lengte stelt de grootte voor.' },
    { id: 'v02', v: 'Een pijl van 4,0 cm is getekend met de krachtenschaal 1 cm ≙ 50 N. Hoe groot is de kracht?', o: ['200 N', '12,5 N', '54 N', '50 N'], a: 0, fb: [null, 'Je hebt gedeeld in plaats van vermenigvuldigd.', 'Optellen is hier niet de bedoeling.', 'Dat is de kracht per cm.'], uitleg: '4,0 × 50 = 200 N.' },
    { id: 'v03', v: 'Twee krachten van 30 N en 50 N werken in dezelfde richting op een voorwerp. Hoe groot is de resulterende kracht?', o: ['80 N', '20 N', '58 N', '1500 N'], a: 0, uitleg: 'Zelfde richting: optellen.' },
    { id: 'v04', v: 'Twee krachten van 30 N en 50 N werken in tegengestelde richting op een voorwerp. Hoe groot is de resulterende kracht?', o: ['20 N, in de richting van de kracht van 50 N', '80 N', '20 N, in de richting van de kracht van 30 N', '0 N'], a: 0, uitleg: 'Tegengesteld: aftrekken. De resultante wijst in de richting van de grootste kracht.' },
    { id: 'v05', v: 'Hoe werkt de kop-staartmethode?', o: ['Je zet de staart van de tweede pijl aan de kop van de eerste; de resultante loopt van de eerste staart naar de tweede kop', 'Je tekent beide pijlen vanuit hetzelfde punt; de resultante loopt van de kop van de eerste naar de kop van de tweede', 'Je zet de koppen van beide pijlen tegen elkaar; de resultante loopt van de eerste staart naar de tweede staart', 'Je tekent de langste pijl en laat de kortste weg'], a: 0, fb: [null, 'Lengtes optellen mag alleen bij krachten in dezelfde richting.', 'Dan krijg je niet de som.', 'Beide krachten tellen mee.'], uitleg: 'Kop-staart: pijlen achter elkaar zetten (richting en lengte gelijk laten). De resultante gaat van begin tot eind.' },
    { id: 'v06', v: 'Hoe werkt de parallellogrammethode?', o: ['Je tekent beide pijlen vanuit hetzelfde punt, maakt er een parallellogram van en tekent de diagonaal vanuit dat punt', 'Je tekent de tweede pijl aan de kop van de eerste, maakt er een driehoek van en meet de langste zijde daarvan', 'Je tekent beide pijlen vanuit hetzelfde punt en verbindt de twee koppen met elkaar: die lijn is de resultante', 'Je meet de hoek tussen de pijlen en telt die op bij de lengte'], a: 0, fb: [null, 'Dat lijkt op kop-staart, maar je moet van staart naar kop.', 'Die lijn is de andere diagonaal: dat is het verschil, niet de som.', 'Hoeken optellen bij lengtes kan niet.'], uitleg: 'De diagonaal vanuit het gemeenschappelijke aangrijpingspunt is de resultante.' },
    { id: 'v07', v: 'Twee krachten van 30 N en 40 N staan loodrecht op elkaar. Hoe groot is de resulterende kracht?', o: ['50 N', '70 N', '10 N', '35 N'], a: 0, fb: [null, 'Optellen mag alleen bij dezelfde richting.', 'Aftrekken alleen bij tegengestelde richting.', 'Dat is het gemiddelde.'], uitleg: 'Het parallellogram is een rechthoek: met de stelling van Pythagoras √(30² + 40²) = 50 N. Je kunt het ook tekenen en meten.' },
    { id: 'v08', v: 'Twee krachten van 6 N en 8 N werken onder een willekeurige hoek op een voorwerp. Tussen welke waarden ligt de resultante?', o: ['Tussen 2 N en 14 N', 'Tussen 6 N en 8 N', 'Altijd precies 10 N', 'Tussen 0 N en 48 N'], a: 0, uitleg: 'Tegengesteld: 8 − 6 = 2 N (kleinst). Zelfde richting: 8 + 6 = 14 N (grootst).' },
    { id: 'v09', v: 'Twee even grote krachten werken op een voorwerp. De hoek tussen de krachten wordt groter. Wat gebeurt er met de resultante?', o: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk', 'Die wordt altijd nul'], a: 0, uitleg: 'Hoe meer de krachten tegen elkaar in werken, hoe kleiner de resultante (bij 180° is hij 0).' },
    { id: 'v10', v: 'Hoe ontbind je een kracht in twee gegeven richtingen?', o: ['Trek vanuit de kop van de pijl lijnen evenwijdig aan de twee richtingen; de snijpunten geven de componenten', 'Deel de kracht door twee en teken in elke richting een pijl met die lengte; samen zijn dat de componenten', 'Teken in elke richting een pijl, zo dat de lengtes van de twee pijlen samen gelijk zijn aan de lengte van de kracht', 'Meet de hoek en vermenigvuldig met de lengte'], a: 0, fb: [null, 'De componenten zijn meestal niet even groot.', 'De lengtes van de componenten tellen niet zomaar op tot de kracht.', 'Dat is geen constructie.'], uitleg: 'Ontbinden is de parallellogrammethode andersom: de kracht wordt de diagonaal.' },
    { id: 'v11', v: 'Op een voorwerp werken drie krachten en het voorwerp is in evenwicht. Wat geldt voor de derde kracht?', o: ['Die is even groot als de resultante van de andere twee, maar tegengesteld gericht', 'Die is even groot als de grootste van de andere twee, maar tegengesteld gericht', 'Die is even groot als de resultante van de andere twee en wijst dezelfde kant op', 'Die is altijd nul'], a: 0, uitleg: 'Evenwicht: <i>F</i><sub>res</sub> = 0, dus <i>F</i><sub>3</sub> heft de resultante van <i>F</i><sub>1</sub> en <i>F</i><sub>2</sub> precies op.' },
    { id: 'v12', v: 'Je kiest de krachtenschaal 1 cm ≙ 20 N. Hoe lang teken je een kracht van 150 N?', o: ['7,5 cm', '3,0 cm', '15 cm', '0,13 cm'], a: 0, uitleg: '150 / 20 = 7,5 cm.' }
  ],
  templates: [
    { id: 'vt-lees', titel: 'Kracht aflezen met de krachtenschaal', gen(H) {
        const s = H.kies([10, 20, 25, 50, 100, 200]), n = H.int(3, 11), hor = H.kies([true, false]);
        const fig = hor ? rooster(13, 3, [{ x: 1, y: 1.5, dx: n, dy: 0, lab: 'F' }], `1 hokje ≙ ${s} N`) : rooster(5, 12, [{ x: 2, y: n + 0.5, dx: 0, dy: -n, lab: 'F' }], `1 hokje ≙ ${s} N`);
        return { tekst: 'Bepaal met de krachtenschaal de grootte van de getekende kracht.', fig, antw: n * s, dim: 'F', sig: String(n * s).length, eenheid: 'N', marge: 0.01,
          uitleg: H.uitw([`1 hokje ≙ ${s} N`, `de pijl is ${n} hokjes lang`], '<i>F</i>', [`<i>F</i> = ${n} × ${s} = ${n * s} N`]) }; } },
    { id: 'vt-lijn', titel: 'Resultante van krachten op één lijn', gen(H) {
        const s = H.kies([20, 50, 100]), a = H.int(2, 8), b = H.int(1, 7), zelfde = H.kies([true, false]); const R = zelfde ? a + b : Math.abs(a - b); if (R === 0) return this.gen(H);
        const fig = rooster(18, 5, [{ x: zelfde ? 1 : 9, y: 3.5, dx: a, dy: 0, lab: 'F₁' }, { x: zelfde ? 1 : 9, y: 1.5, dx: zelfde ? b : -b, dy: 0, lab: 'F₂' }], `1 hokje ≙ ${s} N (beide krachten werken op hetzelfde voorwerp)`);
        return { tekst: 'Op een voorwerp werken de twee getekende krachten. Bepaal de grootte van de resulterende kracht.', fig, antw: R * s, dim: 'F', sig: String(R * s).length, eenheid: 'N', marge: 0.01,
          uitleg: H.uitw([`<i>F</i><sub>1</sub> = ${a} hokjes = ${a * s} N`, `<i>F</i><sub>2</sub> = ${b} hokjes = ${b * s} N`], '<i>F</i><sub>res</sub>', [zelfde ? `Zelfde richting: ${a * s} + ${b * s} = ${R * s} N` : `Tegengesteld: ${Math.max(a, b) * s} − ${Math.min(a, b) * s} = ${R * s} N, in de richting van de grootste kracht`]) }; } },
    { id: 'vt-res', titel: 'Resultante construeren en meten', gen(H) {
        const s = H.kies([10, 20, 50, 100]), { a, b, r } = tweeVectoren(H); const L = Math.hypot(r[0], r[1]), R = L * s;
        const fig = rooster(14, 12, [{ x: 3, y: 3, dx: a[0], dy: a[1], lab: 'F₁' }, { x: 3, y: 3, dx: b[0], dy: b[1], lab: 'F₂' }], `1 hokje ≙ ${s} N`);
        return { tekst: 'Twee krachten werken in hetzelfde punt. Construeer de resulterende kracht (parallellogram- of kop-staartmethode) en bepaal de grootte.<br><span class="hint">Tip: tel hoeveel hokjes de resultante horizontaal en verticaal loopt, of meet hem op je scherm.</span>', fig, antw: R, dim: 'F', sig: 2, eenheid: 'N', marge: 0.05,
          uitleg: H.uitw(['1 hokje ≙ ' + s + ' N', `<i>F</i><sub>1</sub>: ${a[0]} hokjes opzij, ${a[1]} hokjes omhoog`, `<i>F</i><sub>2</sub>: ${b[0]} hokjes opzij, ${b[1]} hokjes omhoog`], '<i>F</i><sub>res</sub>', ['Kop-staart: zet <i>F</i><sub>2</sub> aan de kop van <i>F</i><sub>1</sub>.', `De resultante loopt ${r[0]} hokjes opzij en ${r[1]} hokjes omhoog.`, `Lengte = √(${r[0]}² + ${r[1]}²) = ${H.f(L, 3)} hokjes`, `<i>F</i><sub>res</sub> = ${H.f(L, 3)} × ${s} = ${H.f(R, 3)} N`, '<span class="let">Meten of tellen: je antwoord mag 5% afwijken.</span>']) }; } },
    { id: 'vt-ontbind', titel: 'Kracht ontbinden in horizontaal en verticaal', gen(H) {
        const s = H.kies([20, 50, 100, 200]), dx = H.int(2, 9), dy = H.int(2, 8), hor = H.kies([true, false]); const c = (hor ? dx : dy) * s;
        const fig = rooster(12, 10, [{ x: 1, y: 1, dx, dy, lab: 'F' }], `1 hokje ≙ ${s} N`);
        return { tekst: `Ontbind de getekende kracht in een horizontale en een verticale component.<br>Bepaal de grootte van de <b>${hor ? 'horizontale' : 'verticale'}</b> component.`, fig, antw: c, dim: 'F', sig: String(c).length, eenheid: 'N', marge: 0.01,
          uitleg: H.uitw([`1 hokje ≙ ${s} N`], `<i>F</i><sub>${hor ? 'x' : 'y'}</sub>`, ['Trek vanuit de kop van de pijl een verticale en een horizontale lijn: zo ontstaat een rechthoek.', `De ${hor ? 'horizontale' : 'verticale'} zijde is ${hor ? dx : dy} hokjes lang.`, `<i>F</i><sub>${hor ? 'x' : 'y'}</sub> = ${hor ? dx : dy} × ${s} = ${c} N`]) }; } },
    { id: 'vt-evenwicht', titel: 'Derde kracht voor evenwicht', gen(H) {
        const s = H.kies([10, 20, 50, 100]), { a, b, r } = tweeVectoren(H); const R = Math.hypot(r[0], r[1]) * s;
        const fig = rooster(14, 12, [{ x: 3, y: 3, dx: a[0], dy: a[1], lab: 'F₁' }, { x: 3, y: 3, dx: b[0], dy: b[1], lab: 'F₂' }], `1 hokje ≙ ${s} N`);
        return { tekst: 'Op een voorwerp werken de krachten <i>F</i><sub>1</sub> en <i>F</i><sub>2</sub>, en een derde kracht <i>F</i><sub>3</sub>. Het voorwerp is in evenwicht.<br>Bepaal de grootte van <i>F</i><sub>3</sub>.', fig, antw: R, dim: 'F', sig: 2, eenheid: 'N', marge: 0.05,
          uitleg: H.uitw([`1 hokje ≙ ${s} N`], '<i>F</i><sub>3</sub>', [`Resultante van <i>F</i><sub>1</sub> en <i>F</i><sub>2</sub>: ${r[0]} hokjes opzij en ${r[1]} hokjes omhoog → √(${r[0]}² + ${r[1]}²) = ${H.f(R / s, 3)} hokjes = ${H.f(R, 3)} N`, `<i>F</i><sub>3</sub> is even groot, maar tegengesteld gericht: ${H.f(R, 3)} N`]) }; } },
    { id: 'vt-pyth', titel: 'Resultante van loodrechte krachten', gen(H) {
        const a = H.n(10, 400, 2), b = H.n(10, 400, 2); const R = Math.hypot(a.v, b.v);
        return { tekst: `Op een voorwerp werken een horizontale kracht van ${a.t} N en een verticale kracht van ${b.t} N.<br>Bereken de grootte van de resulterende kracht.`, antw: R, dim: 'F', sig: 2, eenheid: 'N',
          uitleg: H.uitw([`<i>F</i><sub>1</sub> = ${a.t} N (horizontaal)`, `<i>F</i><sub>2</sub> = ${b.t} N (verticaal)`], '<i>F</i><sub>res</sub>', ['Het parallellogram is een rechthoek; de resultante is de diagonaal.', `Pythagoras: <i>F</i><sub>res</sub> = √(${a.t}² + ${b.t}²) = ${H.f(R, 3)} N`]) }; } }
  ]};

/* getal zonder dubbelzinnige nullen aan het eind (bijv. 650 met 2 sign. cijfers) */
const eenduidig = (H, a, b, sig) => { let x; do { x = H.n(a, b, sig); } while (/^\d+0$/.test(x.t)); return x; };
window.OEFENSETS['vaardigheden-havo'] = {
  titel: 'Algemene vaardigheden (havo)',
  boek: 'je boek (het overzicht ‘vaardigheden’) en Binas',
  alleOpen: true,
  sets: [

  /* ═══════════ 1 · FORMULES OMSCHRIJVEN ═══════════ */
  { id: 'omschrijven', naam: 'Formules omschrijven', ic: '🔀', info: 'Schrijf een formule om naar de gevraagde grootheid.',
    items: [
    { id: 'o01', v: '<i>v</i> = <i>s</i>/<i>t</i>. Schrijf om naar <i>t</i>.', o: ['<i>t</i> = <i>s</i>/<i>v</i>', '<i>t</i> = <i>v</i>/<i>s</i>', '<i>t</i> = <i>sv</i>', '<i>t</i> = <i>s</i> − <i>v</i>'], a: 0, uitleg: 'Vermenigvuldig met <i>t</i>: <i>vt</i> = <i>s</i>. Deel door <i>v</i>: <i>t</i> = <i>s</i>/<i>v</i>.' },
    { id: 'o02', v: '<i>F</i><sub>res</sub> = <i>ma</i>. Schrijf om naar <i>a</i>.', o: ['<i>a</i> = <i>F</i><sub>res</sub>/<i>m</i>', '<i>a</i> = <i>m</i>/<i>F</i><sub>res</sub>', '<i>a</i> = <i>F</i><sub>res</sub>·<i>m</i>', '<i>a</i> = <i>F</i><sub>res</sub> − <i>m</i>'], a: 0, uitleg: 'Deel beide kanten door <i>m</i>.' },
    { id: 'o03', v: '<i>F</i><sub>z</sub> = <i>mg</i>. Schrijf om naar <i>m</i>.', o: ['<i>m</i> = <i>F</i><sub>z</sub>/<i>g</i>', '<i>m</i> = <i>g</i>/<i>F</i><sub>z</sub>', '<i>m</i> = <i>F</i><sub>z</sub>·<i>g</i>', '<i>m</i> = <i>F</i><sub>z</sub> − <i>g</i>'], a: 0, uitleg: 'Deel beide kanten door <i>g</i>.' },
    { id: 'o04', v: '<i>F</i><sub>v</sub> = <i>Cu</i>. Schrijf om naar <i>u</i>.', o: ['<i>u</i> = <i>F</i><sub>v</sub>/<i>C</i>', '<i>u</i> = <i>C</i>/<i>F</i><sub>v</sub>', '<i>u</i> = <i>F</i><sub>v</sub>·<i>C</i>', '<i>u</i> = <i>F</i><sub>v</sub> − <i>C</i>'], a: 0, uitleg: 'Deel beide kanten door <i>C</i>.' },
    { id: 'o05', v: '<i>a</i> = Δ<i>v</i>/Δ<i>t</i>. Schrijf om naar Δ<i>t</i>.', o: ['Δ<i>t</i> = Δ<i>v</i>/<i>a</i>', 'Δ<i>t</i> = <i>a</i>/Δ<i>v</i>', 'Δ<i>t</i> = <i>a</i>·Δ<i>v</i>', 'Δ<i>t</i> = Δ<i>v</i> − <i>a</i>'], a: 0, uitleg: '× Δ<i>t</i>: <i>a</i>Δ<i>t</i> = Δ<i>v</i>. ÷ <i>a</i>: Δ<i>t</i> = Δ<i>v</i>/<i>a</i>.' },
    { id: 'o06', v: 'ρ = <i>m</i>/<i>V</i>. Schrijf om naar <i>V</i>.', o: ['<i>V</i> = <i>m</i>/ρ', '<i>V</i> = ρ<i>m</i>', '<i>V</i> = ρ/<i>m</i>', '<i>V</i> = <i>m</i> − ρ'], a: 0, uitleg: '× <i>V</i>: ρ<i>V</i> = <i>m</i>. ÷ ρ: <i>V</i> = <i>m</i>/ρ.' },
    { id: 'o07', v: '<i>U</i> = <i>IR</i>. Schrijf om naar <i>I</i>.', o: ['<i>I</i> = <i>U</i>/<i>R</i>', '<i>I</i> = <i>UR</i>', '<i>I</i> = <i>R</i>/<i>U</i>', '<i>I</i> = <i>U</i> − <i>R</i>'], a: 0, uitleg: 'Deel door <i>R</i>.' },
    { id: 'o08', v: '<i>P</i> = <i>UI</i>. Schrijf om naar <i>I</i>.', o: ['<i>I</i> = <i>P</i>/<i>U</i>', '<i>I</i> = <i>PU</i>', '<i>I</i> = <i>U</i>/<i>P</i>', '<i>I</i> = <i>P</i> − <i>U</i>'], a: 0, uitleg: 'Deel door <i>U</i>.' },
    { id: 'o09', v: '<i>E</i> = <i>Pt</i>. Schrijf om naar <i>t</i>.', o: ['<i>t</i> = <i>E</i>/<i>P</i>', '<i>t</i> = <i>P</i>/<i>E</i>', '<i>t</i> = <i>EP</i>', '<i>t</i> = <i>E</i> − <i>P</i>'], a: 0, uitleg: 'Deel door <i>P</i>.' },
    { id: 'o10', v: '<i>s</i> = ½<i>at</i>². Schrijf om naar <i>a</i>.', o: ['<i>a</i> = 2<i>s</i>/<i>t</i>²', '<i>a</i> = <i>s</i>/(2<i>t</i>²)', '<i>a</i> = 2<i>s</i>/<i>t</i>', '<i>a</i> = ½<i>s</i><i>t</i>²'], a: 0, fb: [null, 'De ½ wordt × 2 als je hem naar de andere kant brengt.', 'Vergeet het kwadraat niet.', 'Je moet delen door <i>t</i>², niet vermenigvuldigen.'], uitleg: '× 2: 2<i>s</i> = <i>at</i>². ÷ <i>t</i>²: <i>a</i> = 2<i>s</i>/<i>t</i>².' },
    { id: 'o11', v: '<i>s</i> = ½<i>at</i>². Schrijf om naar <i>t</i>.', o: ['<i>t</i> = √(2<i>s</i>/<i>a</i>)', '<i>t</i> = 2<i>s</i>/<i>a</i>', '<i>t</i> = √(<i>s</i>/(2<i>a</i>))', '<i>t</i> = √(2<i>as</i>)'], a: 0, fb: [null, 'Je bent de wortel vergeten: dit is <i>t</i>².', 'De ½ wordt × 2.', '<i>a</i> moet in de noemer.'], uitleg: '<i>t</i>² = 2<i>s</i>/<i>a</i> → <i>t</i> = √(2<i>s</i>/<i>a</i>).' },
    { id: 'o12', v: '<i>F</i><sub>w,s,max</sub> = <i>f</i>·<i>F</i><sub>N</sub>. Schrijf om naar <i>F</i><sub>N</sub>.', o: ['<i>F</i><sub>N</sub> = <i>F</i><sub>w,s,max</sub>/<i>f</i>', '<i>F</i><sub>N</sub> = <i>f</i>·<i>F</i><sub>w,s,max</sub>', '<i>F</i><sub>N</sub> = <i>f</i>/<i>F</i><sub>w,s,max</sub>', '<i>F</i><sub>N</sub> = <i>F</i><sub>w,s,max</sub> − <i>f</i>'], a: 0, uitleg: 'Deel beide kanten door <i>f</i>.' },
    { id: 'o13', v: '<i>F</i><sub>w,l</sub> = <i>kv</i>². Schrijf om naar <i>v</i>.', o: ['<i>v</i> = √(<i>F</i><sub>w,l</sub>/<i>k</i>)', '<i>v</i> = <i>F</i><sub>w,l</sub>/<i>k</i>', '<i>v</i> = √(<i>k</i>/<i>F</i><sub>w,l</sub>)', '<i>v</i> = (<i>F</i><sub>w,l</sub>/<i>k</i>)²'], a: 0, fb: [null, 'Je bent de wortel vergeten: dit is <i>v</i>².', 'Teller en noemer zijn omgedraaid.', 'Je moet de wortel nemen, niet kwadrateren.'], uitleg: '<i>v</i>² = <i>F</i><sub>w,l</sub>/<i>k</i> → wortel.' },
    { id: 'o14', v: 'E<sub>k</sub> = ½<i>mv</i>². Schrijf om naar <i>v</i>.', o: ['<i>v</i> = √(2E<sub>k</sub>/<i>m</i>)', '<i>v</i> = 2E<sub>k</sub>/<i>m</i>', '<i>v</i> = √(E<sub>k</sub>/(2<i>m</i>))', '<i>v</i> = √(2<i>m</i>E<sub>k</sub>)'], a: 0, fb: [null, 'Je bent de wortel vergeten.', 'De ½ wordt × 2.', '<i>m</i> moet in de noemer.'], uitleg: '× 2 en ÷ <i>m</i>: <i>v</i>² = 2E<sub>k</sub>/<i>m</i>. Wortel: <i>v</i> = √(2E<sub>k</sub>/<i>m</i>).' },
    { id: 'o15', v: 'E<sub>z</sub> = <i>mgh</i>. Schrijf om naar <i>h</i>.', o: ['<i>h</i> = E<sub>z</sub>/(<i>mg</i>)', '<i>h</i> = E<sub>z</sub><i>mg</i>', '<i>h</i> = <i>mg</i>/E<sub>z</sub>', '<i>h</i> = E<sub>z</sub> − <i>mg</i>'], a: 0, uitleg: 'Deel door <i>m</i> én door <i>g</i>.' },
    { id: 'o16', v: '<i>v</i> = <i>f</i>λ. Schrijf om naar λ.', o: ['λ = <i>v</i>/<i>f</i>', 'λ = <i>f</i>/<i>v</i>', 'λ = <i>vf</i>', 'λ = <i>v</i> − <i>f</i>'], a: 0, uitleg: 'Deel door <i>f</i>.' },
    { id: 'o17', v: '<i>f</i> = 1/<i>T</i>. Schrijf om naar <i>T</i>.', o: ['<i>T</i> = 1/<i>f</i>', '<i>T</i> = <i>f</i>', '<i>T</i> = <i>f</i>²', '<i>T</i> = 1 − <i>f</i>'], a: 0, uitleg: '× <i>T</i>: <i>fT</i> = 1. ÷ <i>f</i>: <i>T</i> = 1/<i>f</i>.' },
    { id: 'o18', v: '<i>mg</i> = <i>Cu</i> (een blok hangt stil aan een veer). Schrijf om naar <i>C</i>.', o: ['<i>C</i> = <i>mg</i>/<i>u</i>', '<i>C</i> = <i>u</i>/(<i>mg</i>)', '<i>C</i> = <i>mgu</i>', '<i>C</i> = <i>mg</i> − <i>u</i>'], a: 0, uitleg: 'Deel beide kanten door <i>u</i>.' }
  ]},

  /* ═══════════ 2 · EENHEDEN UIT FORMULES ═══════════ */
  { id: 'eenheden', naam: 'Eenheden bepalen', ic: '📏', info: 'Leid de eenheid van een grootheid af uit een formule.',
    items: [
    { id: 'e01', v: 'Wat is de eenheid van de veerconstante <i>C</i> in <i>F</i><sub>v</sub> = <i>Cu</i>?', o: ['N m⁻¹', 'N m', 'N', 'm N⁻¹'], a: 0, uitleg: '<i>C</i> = <i>F</i>/<i>u</i> → N/m = N m⁻¹.' },
    { id: 'e02', v: 'Wat is de eenheid van <i>k</i> in <i>F</i><sub>w,l</sub> = <i>kv</i>²?', o: ['N s² m⁻²', 'N s m⁻¹', 'N m⁻²', 'N m² s⁻²'], a: 0, fb: [null, 'Dat zou gelden bij <i>F</i> = <i>kv</i>.', 'Vergeet de seconden niet.', 'Je moet delen door (m s⁻¹)², niet vermenigvuldigen.'], uitleg: '<i>k</i> = <i>F</i>/<i>v</i>² → N / (m s⁻¹)² = N s² m⁻² (= kg m⁻¹).' },
    { id: 'e03', v: 'Wat is de eenheid van de schuifwrijvingscoëfficiënt <i>f</i> in <i>F</i><sub>w,s,max</sub> = <i>f</i>·<i>F</i><sub>N</sub>?', o: ['Geen eenheid', 'N', 'N⁻¹', 'N²'], a: 0, uitleg: '<i>f</i> = <i>F</i>/<i>F</i><sub>N</sub> → N/N: de eenheid valt weg.' },
    { id: 'e04', v: 'Voor een elastiek geldt <i>C</i> = <i>E</i>·<i>A</i><sub>0</sub>/<i>l</i><sub>0</sub>. Wat is de eenheid van <i>E</i>?', o: ['N m⁻²', 'N m⁻¹', 'N m', 'N m²'], a: 0, uitleg: '<i>E</i> = <i>Cl</i><sub>0</sub>/<i>A</i><sub>0</sub> → N m⁻¹ × m / m² = N m⁻².' },
    { id: 'e05', v: 'Wat is de newton in grondeenheden? (gebruik <i>F</i> = <i>ma</i>)', o: ['kg m s⁻²', 'kg m² s⁻²', 'kg s⁻²', 'kg m s⁻¹'], a: 0, uitleg: 'kg × m s⁻² = kg m s⁻².' },
    { id: 'e06', v: 'Welke eenheid is gelijk aan de joule? (gebruik <i>W</i> = <i>Fs</i>)', o: ['N m', 'N m⁻¹', 'N s', 'W s⁻¹'], a: 0, uitleg: 'N × m = N m = J.' },
    { id: 'e07', v: 'Welke eenheid is gelijk aan de watt? (gebruik <i>P</i> = <i>E</i>/<i>t</i>)', o: ['J s⁻¹', 'J s', 'N s', 'J m⁻¹'], a: 0, uitleg: 'J / s = J s⁻¹ = W.' },
    { id: 'e08', v: 'Wat is de eenheid van de dichtheid ρ = <i>m</i>/<i>V</i>?', o: ['kg m⁻³', 'kg m³', 'kg m⁻²', 'm³ kg⁻¹'], a: 0, uitleg: 'kg / m³ = kg m⁻³.' },
    { id: 'e09', v: 'Wat is de eenheid van de versnelling <i>a</i> = Δ<i>v</i>/Δ<i>t</i>?', o: ['m s⁻²', 'm s⁻¹', 'm s', 'm² s⁻¹'], a: 0, uitleg: 'm s⁻¹ / s = m s⁻².' },
    { id: 'e10', v: 'Welke eenheid is gelijk aan de ohm? (gebruik <i>R</i> = <i>U</i>/<i>I</i>)', o: ['V A⁻¹', 'V A', 'A V⁻¹', 'W A⁻¹'], a: 0, uitleg: 'V / A = V A⁻¹ = Ω.' },
    { id: 'e11', v: 'Wat is de eenheid van de soortelijke warmte <i>c</i> in <i>Q</i> = <i>cm</i>Δ<i>T</i>?', o: ['J kg⁻¹ K⁻¹', 'J kg K', 'J K⁻¹', 'kg K J⁻¹'], a: 0, uitleg: '<i>c</i> = <i>Q</i>/(<i>m</i>Δ<i>T</i>) → J/(kg·K).' },
    { id: 'e12', v: 'Welke formule klopt qua eenheden?', o: ['<i>v</i> = √(2<i>gh</i>)', '<i>v</i> = 2<i>gh</i>', '<i>v</i> = √(2<i>h</i>/<i>g</i>)', '<i>v</i> = <i>gh</i>'], a: 0, fb: [null, 'Eenheid m² s⁻², geen snelheid.', 'Eenheid s: dat is een tijd.', 'Eenheid m² s⁻².'], uitleg: '√(m s⁻² · m) = √(m² s⁻²) = m s⁻¹.' },
    { id: 'e13', v: 'Welke eenheid heeft <i>F</i>·<i>v</i>?', o: ['W', 'J', 'N s', 'kg m s⁻¹'], a: 0, uitleg: 'N × m s⁻¹ = J s⁻¹ = W.' },
    { id: 'e14', v: 'Welke eenheid heeft <i>m</i>·<i>g</i>?', o: ['N', 'kg', 'J', 'm s⁻²'], a: 0, uitleg: 'kg × m s⁻² = kg m s⁻² = N: het is een kracht.' }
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

  SET_VERBANDEN,
  SET_VECTOR,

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

