/* Individueel oefenen – VWO 6 · H17 Modelleren · Les 3 Krachten en wrijving
   Uitleg: tab Uitleg, les 3 (oefenen/modelleren/inhoud.js). Gebruikt window.V6H17 uit v6-h17-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V6H17, { mt, g, lijst, draai, omg } = V;
const RECEPT = `Fz = m*g\nFw = k*v^2\nFres = Fz - Fw\na = Fres/m\nv = v + a*dt\nh = h - v*dt\nt = t + dt\nAls h < 0 Dan Stop EindAls`;

window.OEFENSETS['v6h17-3'] = V.schoon({
  titel: 'Les 3 · Krachten en wrijving',
  boek: 'tab Uitleg, les 3 (en Polaris vwo 6, §17.2–17.3)',
  sets: [

  { id: 'theorie', naam: 'Begrippen', ic: '📖', info: 'Het vaste recept van een krachtenmodel, de positieve richting, luchtweerstand k·v², de eenheid van k, Teken() en Abs().',
    items: [
    { id: 't01', v: 'In welke volgorde staan de regels van een krachtenmodel meestal?', o: ['krachten → F<sub>res</sub> → a → v → x → t', 'a → v → x → krachten → F<sub>res</sub> → t', 't → x → v → a → F<sub>res</sub> → krachten', 'F<sub>res</sub> → krachten → v → a → x → t'], a: 0, fb: [null, 'Je hebt de krachten nodig om <i>a</i> uit te rekenen.', 'Dit is precies omgekeerd.', 'F<sub>res</sub> volgt uit de krachten, dus de krachten eerst.'], uitleg: 'Vast recept: eerst de krachten (die van <i>v</i> of <i>x</i> kunnen afhangen), dan <i>F</i><sub>res</sub>, dan <i>a</i> = <i>F</i><sub>res</sub>/<i>m</i>, dan <i>v</i> = <i>v</i> + <i>a</i>·<i>dt</i>, dan <i>x</i> = <i>x</i> + <i>v</i>·<i>dt</i>, en de klok.' },
    { id: 't02', v: 'Welke formule wordt in modellen meestal gebruikt voor de luchtweerstand?', o: ['<i>F</i><sub>w</sub> = <i>k</i>·<i>v</i>²', '<i>F</i><sub>w</sub> = <i>k</i>·<i>v</i>', '<i>F</i><sub>w</sub> = <i>k</i>/<i>v</i>²', '<i>F</i><sub>w</sub> = <i>m</i>·<i>g</i>'], a: 0, fb: [null, 'Bij lage snelheid in een stroperige vloeistof kan dat, maar voor luchtweerstand is het <i>v</i>².', 'Dan zou de weerstand afnemen als je harder gaat.', 'Dat is de zwaartekracht.'], uitleg: '<i>F</i><sub>w</sub> = <i>k</i>·<i>v</i>² met <i>k</i> = ½<i>c</i><sub>w</sub>ρ<i>A</i>. De weerstand neemt kwadratisch toe met de snelheid.' },
    { id: 't03', v: 'Wat is de eenheid van <i>k</i> in <i>F</i><sub>w</sub> = <i>k</i>·<i>v</i>²?', o: ['kg m⁻¹', 'N s m⁻¹', 'kg m s⁻²', 'N m⁻²'], a: 0, fb: [null, 'Dat is de eenheid bij <i>F</i> = <i>k</i>·<i>v</i>.', 'Dat is de eenheid van een kracht.', 'Reken het na: N/(m s⁻¹)².'], uitleg: '[<i>k</i>] = N/(m s⁻¹)² = kg m s⁻² / (m² s⁻²) = kg m⁻¹.' },
    { id: 't04', v: 'Wat gebeurt er met de versnelling van een vallend voorwerp met luchtweerstand?', o: ['Die neemt af tot nul', 'Die blijft gelijk aan g', 'Die neemt toe', 'Die wordt negatief en blijft dat'], a: 0, fb: [null, 'Door de luchtweerstand is <i>F</i><sub>res</sub> kleiner dan <i>F</i><sub>z</sub>.', 'De luchtweerstand werkt de beweging tegen.', 'Bij een vrije val zonder extra kracht wordt <i>F</i><sub>w</sub> niet groter dan <i>F</i><sub>z</sub>.'], uitleg: 'Hoe sneller het voorwerp, hoe groter <i>F</i><sub>w</sub>. Daardoor wordt <i>F</i><sub>res</sub> en dus <i>a</i> steeds kleiner, tot <i>F</i><sub>w</sub> = <i>F</i><sub>z</sub>: dan is <i>a</i> = 0 en is de eindsnelheid bereikt.' },
    { id: 't05', v: 'Wanneer is de eindsnelheid (limietsnelheid) bereikt?', o: ['Als F<sub>w</sub> = F<sub>z</sub>, zodat a = 0', 'Als v = 0, zodat Fw = 0', 'Als a = g', 'Als het model stopt'], a: 0, fb: [null, 'Dan staat het voorwerp stil.', 'Dat is aan het begin van de val.', 'Het model stopt op een voorwaarde die jij kiest.'], uitleg: 'Bij de eindsnelheid zijn de krachten in evenwicht: <i>F</i><sub>res</sub> = 0, dus <i>a</i> = 0 en <i>v</i> verandert niet meer.' },
    { id: 't06', v: 'Een bal gaat omhoog en weer omlaag (omhoog is positief). Waarom gebruik je <code>Fw = Teken(v)*k*v^2</code>?', o: ['Zodat de luchtweerstand altijd tegen de bewegingsrichting in werkt', 'Zodat v altijd positief is, ook als de bal weer naar beneden valt', 'Om de bal sneller te laten vallen', 'Omdat v² negatief wordt als de bal naar beneden beweegt'], a: 0, fb: [null, 'Teken(<i>v</i>) is +1 of −1; <i>v</i> zelf verandert niet.', 'De weerstand remt juist af.', 'Een kwadraat is nooit negatief: daarom heb je juist Teken() nodig.'], uitleg: '<i>v</i>² is altijd positief. Met Teken(<i>v</i>) (+1 of −1) krijgt <i>F</i><sub>w</sub> het teken van <i>v</i>; met <code>Fres = -Fz - Fw</code> werkt hij dan altijd tegen de beweging in.' },
    { id: 't07', v: 'Wat geeft <code>Abs(v)</code>?', o: ['De grootte van v, zonder minteken', 'Het teken van v: +1 of −1', 'De waarde van v in het kwadraat', 'De beginwaarde van v'], a: 0, fb: [null, 'Dat doet Teken(v).', 'Dat is v^2.', 'Abs geeft de waarde zonder teken.'], uitleg: 'Abs(v) is de absolute waarde. <code>Fw = k*v*Abs(v)</code> is ook een manier om de luchtweerstand het goede teken te geven.' },
    { id: 't08', v: 'In een valmodel is omlaag positief (<i>v</i> &gt; 0 bij vallen). Welke regel voor <i>F</i><sub>res</sub> klopt?', o: ['<code>Fres = Fz - Fw</code>', '<code>Fres = Fw - Fz</code>', '<code>Fres = Fz + Fw</code>', '<code>Fres = -Fz - Fw</code>'], a: 0, fb: [null, 'Dan zou de val bij het begin afremmen.', 'De luchtweerstand werkt tegen de val in.', 'Dat hoort bij omhoog positief.'], uitleg: 'Omlaag positief: <i>F</i><sub>z</sub> werkt in de positieve richting en <i>F</i><sub>w</sub> ertegen in. <i>F</i><sub>res</sub> = <i>F</i><sub>z</sub> − <i>F</i><sub>w</sub>.' },
    { id: 't09', v: 'Een auto rijdt uit. Welke krachten horen in een uitrijmodel?', o: ['Luchtweerstand en rolweerstand', 'Alleen de motorkracht', 'Zwaartekracht en normaalkracht in de bewegingsrichting', 'Luchtweerstand en motorkracht'], a: 0, fb: [null, 'Bij uitrijden staat de motor uit.', 'Die werken loodrecht op de weg.', 'Bij uitrijden is er geen motorkracht.'], uitleg: 'Bij uitrijden werken in de bewegingsrichting alleen de luchtweerstand <i>k</i>·<i>v</i>² en de (constante) rolweerstand. Beide remmen af (CE 2018-I).' }
  ]},

  { id: 'basis', naam: 'Doorrekenen', ic: '🧮', info: 'Eén iteratie van een krachtenmodel met de hand, de eindsnelheid en de eenheid van k.',
    templates: [
    { id: 'b-a', titel: 'Versnelling in een iteratie', gen(H) {
        const m = H.kies([60, 75, 80, 90]), k = H.kies([0.20, 0.25, 0.30]), v = H.kies([20, 25, 30, 35, 40]), gg = 9.81;
        const a = (m * gg - k * v * v) / m;
        return { tekst: `Een parachutist valt. Omlaag is positief.${lijst(RECEPT, `t = 0\nh = 2000\nv = 0\nm = ${m}\ng = 9,81\nk = ${mt(k)}\ndt = 0,01`)}Op een bepaald moment is <i>v</i> = ${v} m s⁻¹. Bereken de versnelling <i>a</i> die het model dan uitrekent.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>k</i> = ${mt(k)} kg m⁻¹`, `<i>v</i> = ${v} m s⁻¹`], '<i>a</i>', [`<i>F</i><sub>z</sub> = ${m} × 9,81 = ${g(m * gg, 3)} N`, `<i>F</i><sub>w</sub> = ${mt(k)} × ${v}² = ${g(k * v * v, 3)} N`, `<i>F</i><sub>res</sub> = ${g(m * gg, 3)} − ${g(k * v * v, 3)} = ${g(m * gg - k * v * v, 3)} N`, `<i>a</i> = <i>F</i><sub>res</sub>/<i>m</i> = ${g(m * gg - k * v * v, 3)} / ${m}`]),
          valk: [[(m * gg + k * v * v) / m, 'De luchtweerstand werkt tegen de val in: aftrekken.'], [(m * gg - k * v) / m, 'Vergeet het kwadraat van <i>v</i> niet.']] }; } },
    { id: 'b-v1', titel: 'Nieuwe snelheid na één iteratie', gen(H) {
        const m = H.kies([0.50, 2.0, 5.0]), k = H.kies([0.010, 0.020, 0.050]), v = H.kies([10, 15, 20]), dt = H.kies([0.1, 0.05]), gg = 9.81;
        const a = (m * gg - k * v * v) / m, vn = v + a * dt;
        return { tekst: `In een valmodel (omlaag positief) staan de regels <code>Fw = k*v^2</code>, <code>Fres = Fz - Fw</code>, <code>a = Fres/m</code> en <code>v = v + a*dt</code>. Op een bepaald moment is <i>v</i> = ${v} m s⁻¹. Verder is <i>m</i> = ${mt(m)} kg, <i>k</i> = ${mt(k)} kg m⁻¹, <i>g</i> = 9,81 m s⁻² en <i>dt</i> = ${mt(dt)} s.<br>Bereken <i>v</i> na de volgende iteratie.`, antw: vn, dim: 'v', sig: 3, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`<i>v</i> = ${v} m s⁻¹`, `<i>m</i> = ${mt(m)} kg`, `<i>k</i> = ${mt(k)} kg m⁻¹`, `<i>dt</i> = ${mt(dt)} s`], 'nieuwe <i>v</i>', [`<i>F</i><sub>w</sub> = ${mt(k)} × ${v}² = ${g(k * v * v, 3)} N; <i>F</i><sub>z</sub> = ${g(m * gg, 3)} N`, `<i>a</i> = (${g(m * gg, 3)} − ${g(k * v * v, 3)}) / ${mt(m)} = ${g(a, 3)} m s⁻²`, `<i>v</i> = ${v} + ${g(a, 3)} × ${mt(dt)}`]),
          valk: [[v + gg * dt, 'Reken ook de luchtweerstand mee.'], [a * dt, 'Tel de oude snelheid erbij op.']] }; } },
    { id: 'b-veind', titel: 'Eindsnelheid', gen(H) {
        const p = H.kies([[0.0030, 1.0e-5], [0.050, 2.0e-4], [0.15, 1.5e-3], [70, H.kies([0.22, 0.25, 0.28])], [85, H.kies([0.22, 0.25, 0.28])]]), m = p[0], k = p[1], gg = 9.81;
        const ve = Math.sqrt(m * gg / k);
        return { tekst: `Een voorwerp met een massa van ${g(m, 2)} kg valt met luchtweerstand <i>F</i><sub>w</sub> = <i>k</i>·<i>v</i>². Hierbij is <i>k</i> = ${g(k, 2)} kg m⁻¹.<br>Bereken de eindsnelheid die een model van deze val zal geven.`, antw: ve, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`<i>m</i> = ${g(m, 2)} kg`, `<i>k</i> = ${g(k, 2)} kg m⁻¹`], '<i>v</i><sub>eind</sub>', ['Bij de eindsnelheid is <i>F</i><sub>w</sub> = <i>F</i><sub>z</sub>: <i>k</i>·<i>v</i>² = <i>m</i>·<i>g</i>', `<i>v</i> = √(<i>mg</i>/<i>k</i>) = √(${g(m, 2)} × 9,81 / ${g(k, 2)})`]),
          valk: [[m * gg / k, 'Vergeet de wortel niet.'], [Math.sqrt(m / k), 'Vergeet <i>g</i> niet.']] }; } },
    { id: 'b-k', titel: 'k uit de eindsnelheid', gen(H) {
        const m = H.kies([65, 75, 85, 95]), ve = H.kies([50, 55, 60, 5.0, 6.0]), gg = 9.81, k = m * gg / (ve * ve);
        return { tekst: `Een parachutist (inclusief uitrusting ${m} kg) bereikt een eindsnelheid van ${mt(ve)} m s⁻¹ (${ve > 10 ? 'vóór' : 'nadat'} de parachute opengaat).<br>Bereken <i>k</i> in <i>F</i><sub>w</sub> = <i>k</i>·<i>v</i>². Geef je antwoord in kg m⁻¹.`, antw: k, dim: '-', sig: 2,
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>v</i><sub>eind</sub> = ${mt(ve)} m s⁻¹`], '<i>k</i>', ['Bij de eindsnelheid: <i>k</i>·<i>v</i>² = <i>m</i>·<i>g</i>', `<i>k</i> = <i>mg</i>/<i>v</i>² = ${m} × 9,81 / ${mt(ve)}² (kg m⁻¹)`]),
          valk: [[m * gg / ve, 'Deel door <i>v</i>², niet door <i>v</i>.']] }; } }
  ]},

  { id: 'uitleg', naam: 'Model lezen', ic: '💡', info: 'Tekens, de positieve richting en het effect van k en m op de uitkomst.',
    items: [
    { id: 'u01', type: 'twee', v: `Een parachutist valt (omlaag positief). In het model staat per ongeluk <code>Fres = Fz + Fw</code>.<br><b>Wat zie je in de (v,t)-grafiek?</b>`, o1: ['v blijft steeds sneller toenemen', 'v bereikt een constante eindsnelheid', 'v blijft nul', 'v wordt negatief'], a1: 0,
      o2: ['De luchtweerstand duwt nu mee in plaats van tegen', 'De luchtweerstand werkt de val nog steeds tegen', 'De zwaartekracht en Fw heffen elkaar precies op', 'Fw is negatief'], a2: 0,
      fb1: [null, 'Daarvoor moet <i>F</i><sub>w</sub> tegenwerken.', 'De zwaartekracht trekt nog steeds.', 'Alle krachten wijzen in de positieve richting.'], fb2: [null, 'Met + werkt hij juist mee.', 'Die staat er nog gewoon in.', '<i>k</i>·<i>v</i>² is positief.'],
      uitleg: 'Met + duwt de luchtweerstand mee: hoe sneller, hoe groter de versnelling. Er komt geen eindsnelheid. Een fout teken herken je zo meteen aan de grafiek.' },
    { id: 'u02', type: 'twee', v: `Twee parachutisten met dezelfde houding springen. De ene is twee keer zo zwaar als de andere.<br><b>Hoe verhouden hun eindsnelheden zich?</b>`, o1: ['De zware is √2 keer zo snel', 'De zware is 2 keer zo snel', 'Ze zijn even snel', 'De zware is 4 keer zo snel'], a1: 0,
      o2: ['v<sub>eind</sub> = √(mg/k)', 'v<sub>eind</sub> = mg/k', 'Alles valt even snel', 'v<sub>eind</sub> = m²g/k'], a2: 0,
      fb1: [null, 'Kijk naar de wortel.', 'Dat geldt alleen zonder luchtweerstand.', 'Er staat geen kwadraat bij <i>m</i>.'], fb2: [null, 'Er staat <i>v</i>² in de luchtweerstand.', 'Met luchtweerstand niet.', 'Er staat geen <i>m</i>².'],
      uitleg: 'Bij de eindsnelheid geldt <i>kv</i>² = <i>mg</i>, dus <i>v</i> = √(<i>mg</i>/<i>k</i>). Twee keer zo zwaar geeft een √2 keer zo grote eindsnelheid.' },
    { id: 'u03', type: 'twee', v: `Een bal wordt omhoog gegooid (omhoog positief). In het model staat <code>Fw = k*v^2</code> en <code>Fres = -Fz - Fw</code>.<br><b>Klopt het model als de bal weer naar beneden valt?</b>`, o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Bij vallen is v negatief, maar Fw blijft positief en werkt dan mee met de val', 'Bij vallen verandert Fz van teken, en die staat hier al met een minteken in Fres', 'Bij vallen is v negatief, dus is v² ook negatief en krijgt Fw het juiste teken', 'Het model werkt alleen omhoog als je k negatief maakt'], a2: 0,
      fb1: [null, 'Kijk naar de richting van <i>F</i><sub>w</sub> bij het vallen.'], fb2: [null, '<i>F</i><sub>z</sub> wijst altijd omlaag.', 'Een kwadraat is nooit negatief.', 'Een negatieve <i>k</i> klopt nooit.'],
      uitleg: '<i>v</i>² is altijd positief, dus <i>F</i><sub>w</sub> wijst in dit model altijd omlaag. Bij het vallen moet hij omhoog wijzen. Oplossing: <code>Fw = Teken(v)*k*v^2</code> of <code>Fw = k*v*Abs(v)</code>.' },
    { id: 'u04', type: 'twee', v: `Bij een uitrijdende auto wordt <i>k</i> kleiner gemaakt (een gestroomlijndere auto).<br><b>Wat gebeurt er met de uitrijtijd?</b>`, o1: ['Die wordt langer', 'Die wordt korter', 'Die blijft gelijk'], a1: 0,
      o2: ['De luchtweerstand remt minder af', 'De rolweerstand neemt toe', 'De massa wordt kleiner', 'k heeft geen invloed op de tijd'], a2: 0,
      fb1: [null, 'Minder weerstand: remt de auto sneller of langzamer af?', '<i>k</i> zit in de luchtweerstand.'], fb2: [null, '<i>k</i> hoort bij de luchtweerstand.', '<i>m</i> verandert niet.', '<i>k</i> zit in <i>F</i><sub>w</sub> en dus in <i>a</i>.'],
      uitleg: 'Een kleinere <i>k</i> geeft minder luchtweerstand, dus een kleinere vertraging: de auto rijdt langer door.' }
  ]},

  { id: 'gevorderd', naam: 'Zelf modelleren', ic: '🛠️', info: 'Een krachtenmodel afmaken en laten lopen.',
    templates: [
    { id: 'g-val', titel: 'Val met luchtweerstand', punten: 3, gen(H) {
        const m = H.kies([0.50, 1.0, 2.0, 4.0]), k = H.kies([0.0020, 0.0050, 0.010]), h0 = H.kies([100, 150, 200]);
        const R = `Fz = m*g\nFw = …\nFres = Fz - Fw\na = Fres/m\nv = v + a*dt\nh = h - v*dt\nt = t + dt\nAls h < 0 Dan Stop EindAls`, S = `t = 0\nh = ${h0}\nv = 0\nm = ${mt(m)}\ng = 9,81\nk = ${mt(k)}\ndt = 0,001`;
        const r = draai(R.replace('…', 'k*v^2'), S);
        return { tekst: `Een bal van ${mt(m)} kg valt van ${h0} m hoogte. Omlaag is positief. De luchtweerstand is <i>F</i><sub>w</sub> = <i>k</i>·<i>v</i>² met <i>k</i> = ${mt(k)} kg m⁻¹.<br>Maak regel 2 af en laat het model lopen. Met welke snelheid komt de bal op de grond?`, fig: omg({ titel: 'Val met luchtweerstand', regels: R, start: S, x: 't', y: ['v'], eenheden: { t: 's', h: 'm', v: 'm s⁻¹', a: 'm s⁻²', Fw: 'N' } }), antw: r.eind.v, dim: 'v', sig: 3, eenheid: 'm s⁻¹',
          uitleg: `<p>Regel 2: <code>Fw = k*v^2</code>. Het model geeft <i>v</i> = {{ANTW}} bij de grond (na ${g(r.eind.t, 3)} s). De eindsnelheid √(<i>mg</i>/<i>k</i>) = ${g(Math.sqrt(m * 9.81 / k), 3)} m s⁻¹ wordt ${r.eind.v > 0.97 * Math.sqrt(m * 9.81 / k) ? 'bijna' : 'nog niet'} gehaald.</p>`,
          valk: [[Math.sqrt(2 * 9.81 * h0), 'Dat is de snelheid zonder luchtweerstand.'], [Math.sqrt(m * 9.81 / k), 'Dat is de eindsnelheid; die wordt niet helemaal gehaald.']] }; } },
    { id: 'g-uitrij', titel: 'Uitrijden van een auto', punten: 3, gen(H) {
        const m = H.kies([1100, 1300, 1500]), k = H.kies([0.30, 0.35, 0.40]), Fr = H.kies([150, 200, 250]), v0 = H.kies([25, 30]);
        const R = `Flucht = k*v^2\nFres = …\na = -Fres/m\nv = v + a*dt\nx = x + v*dt\nt = t + dt\nAls v <= 0 Dan Stop EindAls`, S = `t = 0\nx = 0\nv = ${v0}\nm = ${m}\nk = ${mt(k)}\nFrol = ${Fr}\ndt = 0,01`;
        const r = draai(R.replace('…', 'Flucht + Frol'), S);
        return { tekst: `Een auto (${m} kg) rijdt met ${v0} m s⁻¹ en laat het gaspedaal los. De luchtweerstand is <i>k</i>·<i>v</i>² en de rolweerstand is ${Fr} N. Beide remmen de auto af. In het model is de bewegingsrichting positief en staat het minteken in regel 3.<br>Maak regel 2 af en laat het model lopen. Hoeveel meter rijdt de auto uit tot hij stilstaat?`, fig: omg({ titel: 'Uitrijden', regels: R, start: S, x: 't', y: ['v'], eenheden: { t: 's', x: 'm', v: 'm s⁻¹' } }), antw: r.eind.x, dim: 'L', sig: 3, eenheid: 'm',
          uitleg: `<p>Regel 2: <code>Fres = Flucht + Frol</code> (beide remmen, het minteken staat in regel 3). Het model geeft <i>x</i> = {{ANTW}} na ${g(r.eind.t, 3)} s.</p>`,
          valk: [[v0 * v0 * m / (2 * Fr), 'Dat is de uitrijafstand met alleen rolweerstand. Reken met het model, met beide krachten.']] }; } }
  ]}
  ]
});
})();
