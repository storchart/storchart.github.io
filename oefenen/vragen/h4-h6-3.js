/* Individueel oefenen – HAVO 4 · H6 Stoffen en materialen · §6.3 Gas- en vloeistofstromen
   Bron: Polaris natuurkunde havo 4, blz. 190–195 (opgaven 30–39). Opbouw: zie oefenen/HANDLEIDING.md.
   Nieuw (geen vwo-versie): debiet Q = ΔV/Δt, Q = Av, doorsnede A = πr² met r = ½d, eenheden omrekenen (L, mL, min, h, dag).
   Debiet heeft dimensie 'deb' (m³ s⁻¹, L s⁻¹, L min⁻¹, L h⁻¹, m³ h⁻¹, mL s⁻¹, mL min⁻¹ in EH van index.html).
   Samengeperst gas (opg. 38, toetsvoorbereiding 7) alleen in gevorderd met de uitleg in de vraag; v = √(2gh) (opg. 34) eruit.
   Let op: Q is hier het debiet, niet de warmte uit §6.1. Gebruikt window.H4H6 uit h4-h6-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H6, W = K.W, fu = W.fu, sm = W.sigMin;
const PI = Math.PI;
const A_d = d => PI * (d / 2) ** 2;                      /* doorsnede uit diameter (in m) */
const dtxt = (d, eh) => `${fu(d, d < 10 ? 1 : 0)} ${eh}`;

window.OEFENSETS['h4h6-3'] = {
  titel: '§6.3 Gas- en vloeistofstromen',
  boek: 'Polaris havo 4, §6.3 (blz. 190–191)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Debiet Q = ΔV/Δt en Q = Av, doorsnede en diameter, stroomsnelheid, eenheden van debiet.',
    items: [
    { id: 't01', v: 'Wat is het debiet?', o: ['Het volume dat per seconde door een doorsnede van een buis stroomt', 'De afstand die de stof per seconde aflegt in een rechte buis', 'De massa die op een bepaald moment in de hele buis aanwezig is', 'De druk in een buis'], a: 0, fb: [null, 'Dat is de stroomsnelheid <i>v</i>.', 'Het gaat om volume per seconde.', 'Druk is iets anders dan debiet.'], uitleg: 'Het debiet <i>Q</i> is het volume dat per seconde een doorsnede passeert.' },
    { id: 't02', v: 'Met welke formule bereken je het debiet uit een volume en een tijd?', o: ['<i>Q</i> = Δ<i>V</i>/Δ<i>t</i>', '<i>Q</i> = Δ<i>t</i>/Δ<i>V</i>', '<i>Q</i> = Δ<i>V</i>·Δ<i>t</i>', '<i>Q</i> = <i>cm</i>Δ<i>T</i>'], a: 0, fb: [null, 'Dan krijg je seconden per m³.', 'Het debiet is volume per tijd.', 'Dat is de warmte uit §6.1: daar staat <i>Q</i> voor iets anders.'], uitleg: '<i>Q</i> = Δ<i>V</i>/Δ<i>t</i>, met Δ<i>V</i> in m³ en Δ<i>t</i> in s.' },
    { id: 't03', v: 'Wat is de standaardeenheid van debiet?', o: ['m³ s⁻¹', 'm s⁻¹', 'L', 'kg s⁻¹'], a: 0, fb: [null, 'Dat is de eenheid van snelheid.', 'Dat is een volume.', 'Dat is massa per seconde.'], uitleg: '<i>Q</i> = Δ<i>V</i>/Δ<i>t</i>: m³ gedeeld door s = m³ s⁻¹.' },
    { id: 't04', v: 'Welk verband bestaat er tussen debiet, doorsnede en stroomsnelheid?', o: ['<i>Q</i> = <i>Av</i>', '<i>Q</i> = <i>A</i>/<i>v</i>', '<i>Q</i> = <i>v</i>/<i>A</i>', '<i>Q</i> = <i>A</i> + <i>v</i>'], a: 0, uitleg: '<i>Q</i> = <i>Av</i>: m² × m s⁻¹ = m³ s⁻¹.' },
    { id: 't05', v: 'Wat is de doorsnede <i>A</i> van een buis?', o: ['De oppervlakte van de opening van de buis (in m²)', 'De diameter van de opening van de buis (in m)', 'De lengte van de buis', 'Het volume van een stuk buis van 1 m (in m³)'], a: 0, uitleg: 'De doorsnede is de oppervlakte van de opening. Bij een ronde buis: <i>A</i> = π<i>r</i>².' },
    { id: 't06', v: 'Een buis heeft een diameter van 2,0 cm. Hoe groot is de straal?', o: ['1,0 cm', '2,0 cm', '4,0 cm', '0,50 cm'], a: 0, uitleg: 'De diameter is twee keer de straal: <i>r</i> = ½<i>d</i> = 1,0 cm.' },
    { id: 't07', v: 'Met welke formule bereken je de doorsnede van een ronde buis?', o: ['<i>A</i> = π<i>r</i>²', '<i>A</i> = 2π<i>r</i>', '<i>A</i> = π<i>d</i>²', '<i>A</i> = <i>r</i>²'], a: 0, fb: [null, 'Dat is de omtrek van een cirkel.', 'Met de diameter wordt het <i>A</i> = π(½<i>d</i>)².', 'Vergeet π niet.'], uitleg: 'Oppervlakte van een cirkel: <i>A</i> = π<i>r</i>², met <i>r</i> = ½<i>d</i>.' },
    { id: 't08', v: 'Het debiet blijft gelijk, maar de buis wordt nauwer. Wat gebeurt er met de stroomsnelheid?', o: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk', 'Die wordt nul'], a: 0, uitleg: 'Bij een constant debiet zijn doorsnede en stroomsnelheid omgekeerd evenredig: kleinere <i>A</i> → grotere <i>v</i>.' },
    { id: 't09', v: 'Bij een constant debiet zijn de doorsnede en de stroomsnelheid …', o: ['omgekeerd evenredig', 'recht evenredig', 'gelijk aan elkaar', 'niet van elkaar afhankelijk'], a: 0, uitleg: '<i>Q</i> = <i>Av</i> = constant: wordt <i>A</i> twee keer zo klein, dan wordt <i>v</i> twee keer zo groot.' },
    { id: 't10', v: 'Hoeveel m³ is 1 liter?', o: ['10⁻³ m³', '10⁻⁶ m³', '1 m³', '10³ m³'], a: 0, fb: [null, 'Dat is 1 mL (= 1 cm³).', 'Een liter is veel kleiner dan een kuub.', 'Een liter is kleiner dan 1 m³.'], uitleg: '1 L = 1 dm³ = 10⁻³ m³.' },
    { id: 't11', v: 'Hoeveel m³ is 1 mL?', o: ['10⁻⁶ m³', '10⁻³ m³', '10⁻⁹ m³', '1 cm³ = 10⁻² m³'], a: 0, uitleg: '1 mL = 1 cm³ = (10⁻² m)³ = 10⁻⁶ m³.' },
    { id: 't12', v: 'Waarom komt het water met een veel grotere snelheid uit een hogedrukspuit dan uit de kraan, terwijl er per seconde evenveel water uitkomt?', o: ['De opening van de spuit is veel kleiner', 'De spuit maakt extra water', 'Het debiet in de spuit is veel groter', 'Het water wordt warmer'], a: 0, uitleg: 'Het debiet is gelijk, de doorsnede veel kleiner: dan is de stroomsnelheid veel groter (<i>Q</i> = <i>Av</i>).' },
    { id: 't13', v: 'De diameter van een buis wordt twee keer zo groot. Hoeveel keer zo groot wordt de doorsnede?', o: ['4 keer', '2 keer', '½ keer', '8 keer'], a: 0, fb: [null, '<i>A</i> = π<i>r</i>²: de straal staat in het kwadraat.', 'De doorsnede wordt groter, niet kleiner.', 'Dat zou bij een volume (<i>r</i>³) horen.'], uitleg: '<i>A</i> = π<i>r</i>²: twee keer zo grote straal → 2² = 4 keer zo grote doorsnede.' },
    { id: 't14', v: 'In de hoofdleiding van het gasnet is de druk 40 bar. Wat betekent dat?', o: ['De druk is veertig keer zo groot als de normale luchtdruk van 1,0 bar', 'Er stroomt per seconde veertig keer zoveel gas door als bij 1,0 bar', 'Het gas stroomt met een snelheid van 40 m s⁻¹ door de hoofdleiding', 'De leiding is 40 km lang'], a: 0, uitleg: 'Normale luchtdruk is ongeveer 1,0 bar; 40 bar is veertig keer zo groot.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Q = ΔV/Δt, Q = Av en A = πr²; reken eerst om naar m³, s en m.',
    templates: [
    { id: 'b-Q', titel: 'Debiet uit volume en tijd', gen(H) {
        const [eh, f] = H.kies([['L', 1e-3], ['mL', 1e-6], ['m³', 1]]), [teh, tf] = H.kies([['s', 1], ['min', 60], ['h', 3600]]);
        const V = eh === 'm³' ? H.n(2.0, 90, 2) : eh === 'L' ? H.n(5.0, 900, 2) : H.n(20, 900, 2), t = H.n(2.0, 60, 2), Q = V.v * f / (t.v * tf);
        return { tekst: `In ${t.t} ${teh} stroomt er ${V.t} ${eh} door een leiding.<br>Bereken het debiet in m³ s⁻¹.`, antw: Q, dim: 'deb', sig: sm(V, t), eenheid: 'm³ s⁻¹',
          valk: [[V.v / (t.v * tf), eh === 'm³' ? 'Reken de tijd om naar seconden.' : 'Reken ' + eh + ' om naar m³.'], [V.v * f / t.v, 'Reken de tijd om naar seconden.'], [t.v * tf / (V.v * f), 'Debiet = volume gedeeld door tijd.']],
          uitleg: H.uitw([`Δ<i>V</i> = ${V.t} ${eh} = ${H.f(V.v * f, V.s)} m³`, `Δ<i>t</i> = ${t.t} ${teh} = ${H.f(t.v * tf, t.s)} s`], '<i>Q</i>', [`<i>Q</i> = Δ<i>V</i>/Δ<i>t</i> = ${H.f(V.v * f, V.s)} / ${H.f(t.v * tf, t.s)} = ${H.f(Q, 3)} m³ s⁻¹`]) }; } },
    { id: 'b-V', titel: 'Volume uit debiet en tijd', gen(H) {
        const Q = H.n(0.10, 0.90, 2), t = H.n(2.0, 30, 2), V = Q.v * 1e-3 * t.v * 60;
        return { tekst: `Uit een kraan stroomt ${Q.t} L per seconde. De kraan staat ${t.t} minuten open.<br>Bereken hoeveel liter water er uit de kraan is gestroomd.`, antw: V, dim: 'V', sig: sm(Q, t), eenheid: 'L',
          valk: [[Q.v * 1e-3 * t.v, 'Reken de minuten om naar seconden.'], [Q.v * 1e-3 / (t.v * 60), 'Δ<i>V</i> = <i>Q</i>·Δ<i>t</i>: vermenigvuldigen.']],
          uitleg: H.uitw([`<i>Q</i> = ${Q.t} L s⁻¹`, `Δ<i>t</i> = ${t.t} min = ${H.f(t.v * 60, t.s)} s`], 'Δ<i>V</i>', [`<i>Q</i> = Δ<i>V</i>/Δ<i>t</i> → Δ<i>V</i> = <i>Q</i>·Δ<i>t</i>`, `Δ<i>V</i> = ${Q.t} × ${H.f(t.v * 60, t.s)} = ${H.f(V * 1e3, 3)} L`]) }; } },
    { id: 'b-t', titel: 'Hoe lang duurt het vullen?', gen(H) {
        const [naam, V] = H.kies([['een emmer van 10 L', 10], ['een gieter van 8,0 L', 8], ['een bad van 150 L', 150], ['een aquarium van 120 L', 120], ['een badje van 60 L', 60]]), Q = H.n(5.0, 20, 2), t = V / Q.v;
        return { tekst: `Je vult ${naam} met een kraan die ${Q.t} L per minuut levert.<br>Bereken hoe lang het vullen duurt, in seconden.`, antw: t * 60, dim: 't', sig: 2, eenheid: 's',
          valk: [[t, 'Dat is de tijd in minuten; reken om naar seconden.'], [Q.v / V * 60, 'Δ<i>t</i> = Δ<i>V</i>/<i>Q</i>.']],
          uitleg: H.uitw([`Δ<i>V</i> = ${V} L`, `<i>Q</i> = ${Q.t} L min⁻¹`], 'Δ<i>t</i>', [`<i>Q</i> = Δ<i>V</i>/Δ<i>t</i> → Δ<i>t</i> = Δ<i>V</i>/<i>Q</i> = ${V} / ${Q.t} = ${H.f(t, 3)} min`, `Δ<i>t</i> = ${H.f(t, 3)} × 60 = ${H.f(t * 60, 3)} s`]) }; } },
    { id: 'b-A', titel: 'Doorsnede uit de diameter', gen(H) {
        const [eh, f] = H.kies([['mm', 1e-3], ['cm', 1e-2]]), d = eh === 'mm' ? H.n(2.0, 40, 2) : H.n(1.0, 30, 2), A = A_d(d.v * f);
        return { tekst: `Een buis heeft een diameter van ${d.t} ${eh}.<br>Bereken de doorsnede van de buis in m².`, antw: A, dim: 'A2', sig: d.s, eenheid: 'm²',
          valk: [[PI * (d.v * f) ** 2, 'Gebruik de straal: <i>r</i> = ½<i>d</i>.'], [PI * (d.v / 2) ** 2, 'Reken ' + eh + ' om naar m.'], [2 * PI * d.v * f / 2, 'Dat is de omtrek; de doorsnede is π<i>r</i>².']],
          uitleg: H.uitw([`<i>d</i> = ${d.t} ${eh} → <i>r</i> = ${H.f(d.v / 2, d.s)} ${eh} = ${H.f(d.v * f / 2, d.s)} m`], '<i>A</i>', [`<i>A</i> = π<i>r</i>² = π × (${H.f(d.v * f / 2, d.s)})² = ${H.f(A, 3)} m²`]) }; } },
    { id: 'b-v', titel: 'Stroomsnelheid uit debiet en doorsnede', gen(H) {
        const Q = H.n(1.0, 9.0, 2), mac = H.kies([-3, -4, -5]), A = H.n(1.0, 9.0, 2), mA = mac - H.kies([1, 2]), v = Q.v * 10 ** mac / (A.v * 10 ** mA);
        if (v < 0.2 || v > 60) return this.gen(H);
        const sup = n => String(n).replace('-', '⁻').replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
        return { tekst: `Door een buis met een doorsnede van ${A.t}·10${sup(mA)} m² stroomt water met een debiet van ${Q.t}·10${sup(mac)} m³ s⁻¹.<br>Bereken de stroomsnelheid van het water.`, antw: v, dim: 'v', sig: sm(Q, A), eenheid: 'm s⁻¹',
          valk: [[A.v * 10 ** mA / (Q.v * 10 ** mac), '<i>v</i> = <i>Q</i>/<i>A</i>.'], [Q.v * 10 ** mac * A.v * 10 ** mA, 'Deel het debiet door de doorsnede.']],
          uitleg: H.uitw([`<i>Q</i> = ${Q.t}·10${sup(mac)} m³ s⁻¹`, `<i>A</i> = ${A.t}·10${sup(mA)} m²`], '<i>v</i>', [`<i>Q</i> = <i>Av</i> → <i>v</i> = <i>Q</i>/<i>A</i> = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'b-Av', titel: 'Debiet uit doorsnede en snelheid', gen(H) {
        const A = H.n(2.0, 50, 2), v = H.n(0.50, 5.0, 2), Q = A.v * 1e-4 * v.v;
        return { tekst: `Een leiding heeft een doorsnede van ${A.t} cm². Het water stroomt met ${v.t} m s⁻¹.<br>Bereken het debiet in L s⁻¹.`, antw: Q, dim: 'deb', sig: sm(A, v), eenheid: 'L s⁻¹',
          valk: [[A.v * v.v, 'Reken cm² om naar m² (1 cm² = 10⁻⁴ m²).'], [A.v * 1e-2 * v.v, '1 cm² = (10⁻² m)² = 10⁻⁴ m².']],
          uitleg: H.uitw([`<i>A</i> = ${A.t} cm² = ${H.f(A.v * 1e-4, A.s)} m²`, `<i>v</i> = ${v.t} m s⁻¹`], '<i>Q</i>', [`<i>Q</i> = <i>Av</i> = ${H.f(A.v * 1e-4, A.s)} × ${v.t} = ${H.f(Q, 3)} m³ s⁻¹ = ${H.f(Q * 1e3, 3)} L s⁻¹`]) }; } },
    { id: 'b-om', titel: 'Debiet omrekenen naar m³ s⁻¹', gen(H) {
        const [eh, f, tekst] = H.kies([['L h⁻¹', 1e-3 / 3600, 'liter per uur'], ['L min⁻¹', 1e-3 / 60, 'liter per minuut'], ['m³ h⁻¹', 1 / 3600, 'kubieke meter per uur'], ['mL min⁻¹', 1e-6 / 60, 'milliliter per minuut']]);
        const Q = eh === 'm³ h⁻¹' ? H.n(1.0, 9.0, 2) : eh === 'mL min⁻¹' ? H.n(5.0, 500, 2) : H.n(2.0, 900, 2), r = Q.v * f;
        return { tekst: `Een debiet is ${Q.t} ${eh} (${tekst}).<br>Reken dit om naar de standaardeenheid m³ s⁻¹.`, antw: r, dim: 'deb', sig: Q.s, eenheid: 'm³ s⁻¹',
          valk: [[Q.v * f * (eh.includes('h') ? 60 : 1), 'Eén uur is 3600 s, niet 60 s.'], [Q.v * (eh.startsWith('m³') ? 1 : eh.startsWith('mL') ? 1e-6 : 1e-3), 'Reken ook de tijd om naar seconden.']],
          uitleg: H.uitw([`<i>Q</i> = ${Q.t} ${eh}`], '<i>Q</i> in m³ s⁻¹', [`${eh.startsWith('m³') ? '' : '1 ' + eh.split(' ')[0] + ' = ' + (eh.startsWith('mL') ? '10⁻⁶' : '10⁻³') + ' m³; '}1 ${eh.includes('h') ? 'h = 3600' : 'min = 60'} s`, `<i>Q</i> = ${H.f(r, 3)} m³ s⁻¹`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Debiet, doorsnede en stroomsnelheid in situaties: tuinslang, rivier, bloedvaten, gasleiding.',
    items: [
    { id: 'u01', type: 'twee', v: 'Je houdt je duim half over de opening van een tuinslang. De kraan staat even ver open.<br><b>Wat gebeurt er met de snelheid van het water dat uit de slang komt?</b>', o1: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk'], a1: 0,
      o2: ['Het debiet blijft ongeveer gelijk en de doorsnede wordt kleiner', 'Je duim duwt het water vooruit en maakt het debiet daardoor groter', 'Er komt minder water uit de slang, dus het water gaat langzamer', 'De druk in de kraan daalt'], a2: 0, fb2: [null, 'Je duim maakt geen water.', 'Per seconde komt er ongeveer evenveel water uit, maar door een kleinere opening.', 'De kraan levert hetzelfde.'], uitleg: '<i>Q</i> = <i>Av</i>: bij (ongeveer) gelijk debiet en een kleinere doorsnede wordt de snelheid groter.' },
    { id: 'u02', type: 'twee', v: 'Een rivier wordt na een flinke regenbui breder, maar er stroomt per seconde evenveel water door.<br><b>Wat gebeurt er met de stroomsnelheid?</b>', o1: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk'], a1: 0,
      o2: ['Een grotere doorsnede bij gelijk debiet geeft een kleinere snelheid', 'Een grotere doorsnede bij gelijk debiet geeft een grotere snelheid', 'De breedte heeft geen invloed, want alleen het debiet bepaalt de snelheid', 'Breed water stroomt altijd sneller'], a2: 0, uitleg: '<i>v</i> = <i>Q</i>/<i>A</i>: de doorsnede wordt groter, dus de stroomsnelheid kleiner.' },
    { id: 'u03', type: 'twee', v: 'Het bloed gaat vanuit de aorta naar heel veel kleine haarvaatjes. In de haarvaatjes stroomt het bloed veel langzamer dan in de aorta.<br><b>Wat zegt dat over de doorsnede?</b>', o1: ['De doorsnede van alle haarvaatjes samen is groter dan die van de aorta', 'De doorsnede van één haarvaatje is al groter dan die van de hele aorta', 'De doorsnede van alle haarvaatjes samen is kleiner dan die van de aorta'], a1: 0,
      o2: ['Het totale debiet is gelijk, dus kleinere snelheid betekent grotere totale doorsnede', 'Het bloed stroomt langzaam, dus elk haarvaatje moet wel breder zijn dan de aorta', 'In haarvaatjes stroomt minder bloed per seconde in totaal', 'Snelheid en doorsnede zijn recht evenredig, dus een kleinere <i>v</i> hoort bij een kleinere <i>A</i>'], a2: 0, uitleg: 'Al het bloed uit de aorta gaat door de haarvaatjes: het totale debiet is gelijk. Kleinere <i>v</i> → grotere totale <i>A</i>.' },
    { id: 'u04', v: 'De diameter van een buis wordt twee keer zo klein. Het debiet blijft gelijk. Wat gebeurt er met de stroomsnelheid?', o: ['Die wordt 4 keer zo groot', 'Die wordt 2 keer zo groot', 'Die wordt 2 keer zo klein', 'Die wordt 4 keer zo klein'], a: 0, fb: [null, 'De doorsnede hangt af van <i>r</i>²: die wordt 4 keer zo klein.', 'Bij een kleinere opening gaat het water sneller.', 'Bij een kleinere opening gaat het water sneller.'], uitleg: '<i>A</i> = π<i>r</i>²: halve diameter → 4 keer zo kleine doorsnede → 4 keer zo grote snelheid.' },
    { id: 'u05', type: 'twee', v: 'Bij het gasfornuis is de gasleiding dunner dan de leiding bij de gasmeter.<br><b>Wat gebeurt er met de snelheid van het gas in de dunne leiding?</b>', o1: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk'], a1: 0,
      o2: ['Hetzelfde debiet gaat door een kleinere doorsnede', 'Gas wordt in een dunne buis warmer', 'In een dunne buis komt minder gas per seconde', 'De gasmeter remt het gas af'], a2: 0, uitleg: 'Al het gas dat door de meter gaat, gaat ook door de dunnere leiding: kleinere <i>A</i> → grotere <i>v</i>.' },
    { id: 'u06', type: 'twee', v: 'Een gas wordt samengeperst tot de druk veertig keer zo groot is. De temperatuur blijft gelijk.<br><b>Wat gebeurt er met het volume van het gas?</b>', o1: ['Het wordt veertig keer zo klein', 'Het wordt veertig keer zo groot', 'Het blijft gelijk'], a1: 0,
      o2: ['Er zitten veertig keer zoveel moleculen in elke m³', 'De moleculen worden zelf veertig keer zo klein', 'Gas kun je niet samenpersen', 'De moleculen bewegen veertig keer zo langzaam'], a2: 0, uitleg: 'Tussen gasmoleculen zit veel ruimte: je kunt ze dichter op elkaar persen. Bij veertig keer de druk zitten er veertig keer zoveel moleculen per m³.' },
    { id: 'u07', type: 'twee', v: 'Het aardgas in een hoofdleiding staat onder hoge druk.<br><b>Waarom vervoer je het gas onder hoge druk?</b>', o1: ['Je vervoert meer gas per seconde door dezelfde buis', 'Het gas stroomt dan langzamer en dus veiliger door de buis', 'Het gas wordt dan warm genoeg om goed te branden'], a1: 0,
      o2: ['In elke m³ zitten meer gasmoleculen', 'Hoge druk maakt de buis wijder', 'Gas onder druk weegt minder', 'De gasmoleculen worden kleiner'], a2: 0, uitleg: 'Bij hoge druk zitten er meer moleculen in elke m³. Bij hetzelfde debiet (m³ per seconde) vervoer je zo veel meer gas.' },
    { id: 'u08', v: 'Een kraan druppelt: elke 3,0 s valt er één druppel. Wat moet je weten om het debiet in m³ s⁻¹ te berekenen?', o: ['Het volume van één druppel', 'De diameter van de kraan', 'De massa van de kraan', 'De temperatuur van het water'], a: 0, uitleg: '<i>Q</i> = Δ<i>V</i>/Δ<i>t</i>: het volume van één druppel gedeeld door 3,0 s.' },
    { id: 'u09', type: 'twee', v: 'Een tuinslang wordt aangesloten op een hogedrukspuit met een pomp. Zonder pomp komt het water lang niet zo snel uit de spuit.<br><b>Wat doet de pomp?</b>', o1: ['Hij verhoogt de druk, zodat het water door de kleine opening wordt geperst', 'Hij maakt de opening van de spuit groter, zodat er meer water tegelijk uit komt', 'Hij maakt het water warmer, zodat het minder stroperig is'], a1: 0,
      o2: ['Zonder extra druk gaat er door de kleine opening minder water per seconde', 'Zonder pomp is er te weinig water, want de pomp maakt er water bij', 'Zonder pomp blijft het volume van het water te groot voor de opening', 'De pomp maakt de slang dikker'], a2: 0, uitleg: 'Zonder pomp is de druk van de kraan te klein om hetzelfde debiet door de kleine opening te persen. De pomp zorgt voor die druk.' },
    { id: 'u10', v: 'Op een gasmeter staat <i>Q</i><sub>max</sub> = 6 m³ h⁻¹. Wat betekent dat?', o: ['Er kan hoogstens 6 m³ gas per uur door de meter stromen', 'Het gas stroomt met een snelheid van 6 m per uur door de meter', 'Er zit op elk moment hoogstens 6 m³ gas in de meter', 'De meter gaat na 6 uur uit'], a: 0, uitleg: '<i>Q</i> is een debiet: volume per tijd. 6 m³ h⁻¹ = 6/3600 = 1,7·10⁻³ m³ s⁻¹.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meer stappen: eerst de doorsnede of het debiet, dan de snelheid; druppels, rivieren, bloedvaten, pijpleidingen en ventilatie.',
    templates: [
    { id: 'g-slang', titel: 'Snelheid van het water in een tuinslang', steun: ['b-A'], gen(H) {
        const V = H.kies([300, 400, 500, 600, 750, 900]), t = H.kies([0.50, 1.0, 1.5, 2.0]), d = H.kies([1.0, 1.2, 1.5, 1.9, 2.5]), A = A_d(d * 1e-2), Q = V * 1e-3 / (t * 3600), v = Q / A;
        return { tekst: `Door een tuinslang met een diameter van ${fu(d, 1)} cm stroomt ${V} L water in ${fu(t, 1)} uur.<br>Bereken de stroomsnelheid van het water in de slang. Bereken eerst het debiet en de doorsnede.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[Q / (PI * (d * 1e-2) ** 2), 'Gebruik de straal: <i>r</i> = ½<i>d</i>.'], [V * 1e-3 / (t * 60) / A, 'Eén uur is 3600 s.'], [V / (t * 3600) / A, 'Reken liter om naar m³.']],
          uitleg: H.uitw([`Δ<i>V</i> = ${V} L = ${H.f(V * 1e-3, 3)} m³, Δ<i>t</i> = ${fu(t, 1)} h = ${H.f(t * 3600, 3)} s`, `<i>d</i> = ${fu(d, 1)} cm → <i>r</i> = ${H.f(d * 1e-2 / 2, 3)} m`], '<i>v</i>', [`<i>Q</i> = Δ<i>V</i>/Δ<i>t</i> = ${H.f(V * 1e-3, 3)} / ${H.f(t * 3600, 3)} = ${H.f(Q, 3)} m³ s⁻¹`, `<i>A</i> = π<i>r</i>² = ${H.f(A, 3)} m²`, `<i>v</i> = <i>Q</i>/<i>A</i> = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-spuit', titel: 'Snelheid uit een hogedrukspuit', steun: ['b-v'], gen(H) {
        const Lh = H.kies([500, 600, 750, 900]), d = H.kies([1.0, 1.2, 1.5]), As = H.n(4.0, 12, 2), Q = Lh * 1e-3 / 3600, v = Q / (As.v * 1e-6);
        return { tekst: `Een hogedrukspuit is aangesloten op een waterleiding met een diameter van ${fu(d, 1)} cm. Er stroomt ${Lh} L water per uur. De opening van de spuit heeft een doorsnede van ${As.t} mm².<br>Bereken de snelheid waarmee het water uit de spuit komt. Bereken eerst het debiet in m³ s⁻¹.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[Q / A_d(d * 1e-2), 'Dat is de snelheid in de leiding; gebruik de doorsnede van de spuit.'], [Q / (As.v * 1e-3), '1 mm² = (10⁻³ m)² = 10⁻⁶ m².'], [Lh * 1e-3 / 60 / (As.v * 1e-6), 'Eén uur is 3600 s.']],
          uitleg: H.uitw([`<i>Q</i> = ${Lh} L h⁻¹`, `<i>A</i><sub>spuit</sub> = ${As.t} mm² = ${H.f(As.v * 1e-6, As.s)} m²`], '<i>v</i><sub>spuit</sub>', [`<i>Q</i> = ${H.f(Lh * 1e-3, 3)} / 3600 = ${H.f(Q, 3)} m³ s⁻¹ (het debiet is overal gelijk)`, `<i>v</i> = <i>Q</i>/<i>A</i> = ${H.f(Q, 3)} / ${H.f(As.v * 1e-6, As.s)} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-druppel', titel: 'Hoeveel water lekt er per jaar weg?', steun: ['b-Q'], gen(H) {
        const n20 = H.kies([20, 25, 40, 50]), V20 = H.n(2.0, 6.0, 2), dt = H.kies([1.0, 2.0, 3.0, 4.0, 5.0]), Vd = V20.v / n20, nj = 365 * 24 * 3600 / dt, V = nj * Vd * 1e-3;
        return { tekst: `Een kraan lekt: elke ${fu(dt, 1)} s valt er één druppel. ${n20} druppels hebben samen een volume van ${V20.t} mL.<br>Bereken hoeveel liter water er in een jaar (365 dagen) wegloopt. Bereken eerst het volume van één druppel.`, antw: V * 1e-3, dim: 'V', sig: 2, eenheid: 'L',
          valk: [[nj * V20.v * 1e-3 * 1e-3, 'Deel eerst door het aantal druppels: dat is het volume van één druppel.']],
          uitleg: H.uitw([`${n20} druppels = ${V20.t} mL → 1 druppel = ${H.f(Vd, 3)} mL`, `1 druppel per ${fu(dt, 1)} s`], '<i>V</i> per jaar', [`aantal druppels = 365 × 24 × 3600 / ${fu(dt, 1)} = ${H.f(nj, 3)}`, `<i>V</i> = ${H.f(nj, 3)} × ${H.f(Vd, 3)} mL = ${H.f(V * 1e3, 3)} mL = ${H.f(V, 3)} L`]) }; } },
    { id: 'g-aorta', titel: 'Snelheid van het bloed in de aorta', steun: ['b-om'], gen(H) {
        const Q = H.kies([4.5, 5.0, 5.5, 6.0]), d = H.kies([2.0, 2.2, 2.5, 2.8]), Qs = Q * 1e-3 / 60, A = A_d(d * 1e-2), v = Qs / A;
        return { tekst: `Het hart pompt in rust ${fu(Q, 1)} L bloed per minuut de aorta in. De aorta heeft een diameter van ${fu(d, 1)} cm.<br>Bereken de stroomsnelheid van het bloed in de aorta. Reken eerst het debiet om naar m³ s⁻¹.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[Qs / (PI * (d * 1e-2) ** 2), 'Gebruik de straal: <i>r</i> = ½<i>d</i>.'], [Q * 1e-3 / A, 'Reken de minuut om naar seconden.']],
          uitleg: H.uitw([`<i>Q</i> = ${fu(Q, 1)} L min⁻¹ = ${H.f(Qs, 3)} m³ s⁻¹`, `<i>r</i> = ½ × ${fu(d, 1)} cm = ${H.f(d * 1e-2 / 2, 3)} m`], '<i>v</i>', [`<i>A</i> = π<i>r</i>² = ${H.f(A, 3)} m²`, `<i>v</i> = <i>Q</i>/<i>A</i> = ${H.f(Qs, 3)} / ${H.f(A, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-pijplijn', titel: 'Olie door een pijplijn', steun: ['b-A'], gen(H) {
        const d = H.kies([0.80, 1.0, 1.2]), Qd = H.n(2.0, 6.0, 2), Q = Qd.v * 1e5 / (24 * 3600), A = A_d(d), v = Q / A;
        return { tekst: `Door een pijplijn met een diameter van ${fu(d, 2)} m stroomt per dag ${Qd.t}·10⁵ m³ olie.<br>Bereken de stroomsnelheid van de olie. Reken eerst het debiet om naar m³ s⁻¹.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[Q / (PI * d * d), 'Gebruik de straal: <i>r</i> = ½<i>d</i>.'], [Qd.v * 1e5 / A, 'Reken de dag om naar seconden (24 × 3600 s).']],
          uitleg: H.uitw([`<i>Q</i> = ${Qd.t}·10⁵ m³ per dag`, `<i>r</i> = ${H.f(d / 2, 3)} m`], '<i>v</i>', [`<i>Q</i> = ${Qd.t}·10⁵ / (24 × 3600) = ${H.f(Q, 3)} m³ s⁻¹`, `<i>A</i> = π<i>r</i>² = ${H.f(A, 3)} m²`, `<i>v</i> = <i>Q</i>/<i>A</i> = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-rivier', titel: 'Doorsnede van een rivier', steun: ['b-v'], gen(H) {
        const v = H.kies([3.6, 4.5, 5.4, 7.2]), Q = H.kies([1500, 2000, 2200, 2500, 3000]), A = Q / (v / 3.6);
        return { tekst: `Bij Lobith stroomt de Rijn met een snelheid van ${fu(v, 1)} km h⁻¹. Het debiet is ${Q} m³ s⁻¹.<br>Bereken de doorsnede van de rivier in m².`, antw: A, dim: 'A2', sig: 2, eenheid: 'm²',
          valk: [[Q / v, 'Reken km h⁻¹ om naar m s⁻¹ (÷ 3,6).'], [Q * v / 3.6, '<i>A</i> = <i>Q</i>/<i>v</i>.']],
          uitleg: H.uitw([`<i>Q</i> = ${Q} m³ s⁻¹`, `<i>v</i> = ${fu(v, 1)} km h⁻¹ = ${H.f(v / 3.6, 2)} m s⁻¹`], '<i>A</i>', [`<i>Q</i> = <i>Av</i> → <i>A</i> = <i>Q</i>/<i>v</i> = ${Q} / ${H.f(v / 3.6, 2)} = ${H.f(A, 3)} m²`]) }; } },
    { id: 'g-ventilatie', titel: 'Hoe dik moet het ventilatiekanaal zijn?', steun: ['b-A'], gen(H) {
        const Qh = H.kies([150, 180, 215, 250, 300]), vmax = H.kies([3.0, 4.0, 5.0]), Q = Qh / 3600, A = Q / vmax, d = 2 * Math.sqrt(A / PI);
        return { tekst: `Een ventilatiesysteem ververst ${Qh} m³ lucht per uur. De lucht mag in het kanaal niet sneller gaan dan ${fu(vmax, 1)} m s⁻¹ (anders maakt het lawaai).<br>Bereken de kleinste diameter die het ronde kanaal mag hebben, in mm. Bereken eerst de kleinste doorsnede.`, antw: d, dim: 'L', sig: 2, eenheid: 'mm',
          valk: [[d / 2, 'Dat is de straal; de diameter is twee keer zo groot.'], [A, 'Dat is de doorsnede; reken die om naar een diameter.'], [2 * Math.sqrt(Qh / vmax / PI), 'Reken m³ per uur om naar m³ s⁻¹.']],
          uitleg: H.uitw([`<i>Q</i> = ${Qh} m³ h⁻¹ = ${H.f(Q, 3)} m³ s⁻¹`, `<i>v</i><sub>max</sub> = ${fu(vmax, 1)} m s⁻¹`], '<i>d</i><sub>min</sub>', [`<i>A</i> = <i>Q</i>/<i>v</i> = ${H.f(Q, 3)} / ${fu(vmax, 1)} = ${H.f(A, 3)} m²`, `<i>A</i> = π<i>r</i>² → <i>r</i> = √(<i>A</i>/π) = ${H.f(d / 2, 3)} m`, `<i>d</i> = 2<i>r</i> = ${H.f(d, 3)} m = ${H.f(d * 1e3, 3)} mm`]) }; } },
    { id: 'g-gas', titel: 'Samengeperst aardgas', steun: ['b-om'], gen(H) {
        const k = H.kies([40, 60, 80, 100]), Vdag = H.n(2.0, 9.0, 2), Q = Vdag.v * 1e4 / k / (24 * 3600);
        return { tekst: `Een gasbedrijf levert per dag ${Vdag.t}·10⁴ m³ aardgas, gemeten bij normale luchtdruk (1 bar). In de pijpleiding staat het gas onder een druk van ${k} bar. Bij een ${k} keer zo grote druk is het volume van het gas ${k} keer zo klein (de temperatuur blijft gelijk).<br>Bereken het debiet in de pijpleiding in m³ s⁻¹.`, antw: Q, dim: 'deb', sig: 2, eenheid: 'm³ s⁻¹',
          valk: [[Vdag.v * 1e4 / (24 * 3600), 'Het gas is samengeperst: deel het volume door ' + k + '.'], [Vdag.v * 1e4 * k / (24 * 3600), 'Bij een grotere druk is het volume kleiner, niet groter.'], [Vdag.v * 1e4 / k / 3600, 'Een dag heeft 24 × 3600 s.']],
          uitleg: H.uitw([`<i>V</i> = ${Vdag.t}·10⁴ m³ per dag bij 1 bar`, `druk ${k} bar → volume ${k} keer zo klein`], '<i>Q</i>', [`<i>V</i> in de leiding = ${Vdag.t}·10⁴ / ${k} = ${H.f(Vdag.v * 1e4 / k, 3)} m³ per dag`, `<i>Q</i> = ${H.f(Vdag.v * 1e4 / k, 3)} / (24 × 3600) = ${H.f(Q, 3)} m³ s⁻¹`]) }; } },
    { id: 'g-vullen', titel: 'Zwembad vullen met een brandslang', steun: ['b-Av'], gen(H) {
        const l = H.kies([8.0, 10, 12]), b = H.kies([4.0, 5.0, 6.0]), h = H.kies([1.2, 1.4, 1.5]), d = H.kies([5.0, 6.5, 7.5]), v = H.kies([2.0, 2.5, 3.0]), V = l * b * h, Q = A_d(d * 1e-2) * v, t = V / Q;
        return { tekst: `Een zwembad van ${fu(l, 1)} m × ${fu(b, 1)} m wordt tot ${fu(h, 1)} m diep gevuld met een slang met een diameter van ${fu(d, 1)} cm. Het water stroomt met ${fu(v, 1)} m s⁻¹ door de slang.<br>Bereken hoe lang het vullen duurt, in uur. Bereken eerst het debiet.`, antw: t, dim: 't', sig: 2, eenheid: 'h',
          valk: [[V / (PI * (d * 1e-2) ** 2 * v), 'Gebruik de straal: <i>r</i> = ½<i>d</i>.'], [t / 60, 'Reken seconden om naar uren (÷ 3600).']],
          uitleg: H.uitw([`<i>V</i> = ${fu(l, 1)} × ${fu(b, 1)} × ${fu(h, 1)} = ${H.f(V, 3)} m³`, `<i>r</i> = ${H.f(d * 1e-2 / 2, 3)} m, <i>v</i> = ${fu(v, 1)} m s⁻¹`], 'Δ<i>t</i>', [`<i>Q</i> = <i>Av</i> = π × (${H.f(d * 1e-2 / 2, 3)})² × ${fu(v, 1)} = ${H.f(Q, 3)} m³ s⁻¹`, `Δ<i>t</i> = <i>V</i>/<i>Q</i> = ${H.f(t, 3)} s = ${H.f(t / 3600, 3)} h`]) }; } }
  ]}
  ]
};
W.schoon(window.OEFENSETS['h4h6-3']);
})();
