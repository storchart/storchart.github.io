/* Individueel oefenen – VWO 6 · H14 Astrofysica · §14.3 Stralingsvermogen
   Bron: Polaris natuurkunde vwo 6, blz. 48–53. Opbouw en sjabloonformaat: zie v5-h8-1.js.
   Magnitudes (opgave 28–30) zijn op verzoek van Sjoerd weggelaten. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const SB = 5.670e-8, KW = 2.90e-3, PZON = 3.83e26, RZON = 6.96e8, AE = 1.496e11, LJ = 9.461e15;
const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
function sci(x, s) {
  if (x === 0) return '0';
  let e = Math.floor(Math.log10(Math.abs(x))); let m = Number((x / 10 ** e).toPrecision(s));
  if (Math.abs(m) >= 10) { m /= 10; e += 1 }
  if (e >= 3 || e <= -3) return m.toFixed(s - 1).replace('.', ',') + '·10' + String(e).split('').map(c => SUP[c]).join('');
  const d = Math.max(0, s - 1 - e); return (x).toFixed(d).replace('.', ',');
}
/* waarde a·10ⁿ met a willekeurig in [lo, hi) en s sign. cijfers */
function grootGetal(H, lo, hi, ex, s) { const a = H.n(lo, hi, s); return { v: a.v * 10 ** ex, t: sci(a.v * 10 ** ex, s), s }; }
const SBT = '(σ = 5,670·10⁻⁸ W m⁻² K⁻⁴)';

window.OEFENSETS['v6h14-3'] = {
  titel: '§14.3 Stralingsvermogen',
  boek: 'Polaris vwo 6, §14.3 (blz. 48–49)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Zwarte straler, wet van Stefan-Boltzmann, intensiteit en de kwadratenwet.',
    items: [
    { id: 't01', v: 'Wat is een zwarte straler?', o: ['Een voorwerp dat alle opvallende straling absorbeert en zelf straalt afhankelijk van zijn temperatuur', 'Een voorwerp dat alle opvallende straling absorbeert en daardoor zelf helemaal geen straling uitzendt', 'Een voorwerp dat alle opvallende straling weerkaatst en daardoor zijn temperatuur niet verandert', 'Een ster die geen zichtbaar licht uitzendt'], a: 0, fb: [null, 'Een zwarte straler zendt juist straling uit (de zon is er een).', 'Weerkaatsen is het tegenovergestelde van absorberen.', 'De zon is een zwarte straler en geeft veel zichtbaar licht.'], uitleg: 'Een zwarte straler absorbeert alles wat erop valt en zendt straling uit volgens de planckkrommen.' },
    { id: 't02', v: 'Wat stelt de oppervlakte onder een planckkromme voor?', o: ['De intensiteit <i>I</i> van de uitgezonden straling', 'Het stralingsvermogen van de ster', 'De golflengte met de hoogste intensiteit', 'De temperatuur van de ster'], a: 0, fb: [null, 'Het vermogen is intensiteit × oppervlakte van de ster.', 'Die lees je af bij de top.', 'Die bereken je met de wet van Wien.'], uitleg: 'Oppervlakte onder de kromme = intensiteit <i>I</i> in W m⁻².' },
    { id: 't03', v: 'Hoe hangt de intensiteit van een ster af van de effectieve temperatuur?', o: ['Recht evenredig met <i>T</i>⁴', 'Recht evenredig met <i>T</i>', 'Recht evenredig met <i>T</i>²', 'Omgekeerd evenredig met <i>T</i>'], a: 0, uitleg: '<i>I</i> = σ<i>T</i>⁴.' },
    { id: 't04', v: 'Welke formule is de wet van Stefan-Boltzmann?', o: ['<i>P</i><sub>bron</sub> = σ<i>AT</i>⁴', '<i>P</i><sub>bron</sub> = σ<i>AT</i>²', 'λ<sub>max</sub>·<i>T</i> = <i>k</i><sub>W</sub>', '<i>I</i> = <i>P</i><sub>bron</sub>/(4π<i>r</i>²)'], a: 0, fb: [null, 'De temperatuur staat tot de vierde macht.', 'Dat is de wet van Wien.', 'Dat is de kwadratenwet.'], uitleg: '<i>P</i><sub>bron</sub> = <i>IA</i> = σ<i>AT</i>⁴.' },
    { id: 't05', v: 'Hoe groot is de constante van Stefan-Boltzmann?', o: ['5,670·10⁻⁸ W m⁻² K⁻⁴', '2,90·10⁻³ m K', '6,674·10⁻¹¹ N m² kg⁻²', '5,670·10⁻⁸ W m⁻² K⁻¹'], a: 0, fb: [null, 'Dat is de constante van Wien.', 'Dat is de gravitatieconstante.', 'Let op de macht van K: <i>T</i> staat tot de vierde.'], uitleg: 'σ = 5,670·10⁻⁸ W m⁻² K⁻⁴.' },
    { id: 't06', v: 'Wat is <i>A</i> in de wet van Stefan-Boltzmann voor een ster?', o: ['De oppervlakte van de bolvormige ster: 4π<i>R</i>²', 'De doorsnede van de ster: π<i>R</i>²', 'Het volume van de ster', 'De oppervlakte waar de straling op valt'], a: 0, fb: [null, 'De ster straalt vanuit zijn hele oppervlak.', 'Het gaat om een oppervlakte.', 'Dat is <i>A</i> in <i>P</i> = <i>IA</i> bij de ontvanger.'], uitleg: 'Het uitstralende oppervlak van een bol: 4π<i>R</i>².' },
    { id: 't07', v: 'In welke eenheid wordt de intensiteit van straling uitgedrukt?', o: ['W m⁻²', 'W', 'J', 'W m²'], a: 0, uitleg: 'Intensiteit = vermogen per m²: W m⁻².' },
    { id: 't08', v: 'Hoe verspreidt het vermogen van een ster zich over de ruimte?', o: ['Gelijkmatig over een bolvormig oppervlak', 'Alleen in de richting van de planeten', 'In een smalle bundel', 'Vooral in het vlak van de evenaar'], a: 0, uitleg: 'Sterren zenden gelijkmatig in alle richtingen uit.' },
    { id: 't09', v: 'Welke formule geeft de intensiteit op afstand <i>r</i> van een bron?', o: ['<i>I</i> = <i>P</i><sub>bron</sub>/(4π<i>r</i>²)', '<i>I</i> = <i>P</i><sub>bron</sub>/(π<i>r</i>²)', '<i>I</i> = <i>P</i><sub>bron</sub>/(4π<i>r</i>)', '<i>I</i> = <i>P</i><sub>bron</sub>·4π<i>r</i>²'], a: 0, fb: [null, 'Het vermogen verspreidt zich over een hele bol.', 'Het boloppervlak is 4π<i>r</i>².', 'De intensiteit neemt juist af met de afstand.'], uitleg: 'Het vermogen verspreidt zich over een bol met oppervlakte 4π<i>r</i>².' },
    { id: 't10', v: 'Wat is <i>r</i> in de kwadratenwet?', o: ['De afstand tot het middelpunt van de bron', 'De straal van de bron', 'De afstand tot het oppervlak van de bron', 'De straal van de ontvanger'], a: 0, uitleg: '<i>r</i> = afstand tot het middelpunt van de bron.' },
    { id: 't11', v: 'De afstand tot een ster wordt twee keer zo groot. Wat gebeurt er met de intensiteit?', o: ['Die wordt 4× zo klein', 'Die wordt 2× zo klein', 'Die wordt 16× zo klein', 'Die blijft gelijk'], a: 0, uitleg: '<i>I</i> ∝ 1/<i>r</i>²: 2² = 4.' },
    { id: 't12', v: 'Waarom heet <i>I</i> = <i>P</i>/(4π<i>r</i>²) ook de kwadratenwet?', o: ['De intensiteit is omgekeerd evenredig met het kwadraat van de afstand', 'De intensiteit is evenredig met het kwadraat van de temperatuur', 'Het vermogen is evenredig met het kwadraat van de straal', 'De formule bevat een kwadraat van π'], a: 0, uitleg: 'Omgekeerd kwadratisch met de afstand.' },
    { id: 't13', v: 'Hoe bereken je het vermogen dat op een oppervlak <i>A</i> valt op een plek met intensiteit <i>I</i>?', o: ['<i>P</i> = <i>IA</i>', '<i>P</i> = <i>I</i>/<i>A</i>', '<i>P</i> = σ<i>AT</i>⁴', '<i>P</i> = <i>I</i>·4π<i>A</i>²'], a: 0, uitleg: '<i>P</i> = <i>IA</i>, met <i>A</i> het oppervlak waar de straling (loodrecht) op valt.' },
    { id: 't14', v: 'Wat is de zonneconstante?', o: ['De intensiteit van de zonnestraling aan de rand van de dampkring: 1,36·10³ W m⁻²', 'Het totale vermogen dat de zon in alle richtingen uitzendt: 3,83·10²⁶ W', 'De afstand aarde–zon: 1,496·10¹¹ m', 'De effectieve temperatuur aan het oppervlak van de zon: 5,8·10³ K'], a: 0, uitleg: 'Zonneconstante ≈ 1,36·10³ W m⁻² aan de rand van de dampkring.' },
    { id: 't15', v: 'De temperatuur van een ster wordt 2× zo hoog bij dezelfde straal. Hoe verandert het stralingsvermogen?', o: ['16× zo groot', '2× zo groot', '4× zo groot', '8× zo groot'], a: 0, uitleg: '<i>P</i> ∝ <i>T</i>⁴: 2⁴ = 16.' },
    { id: 't16', v: 'De straal van een ster wordt 2× zo groot bij dezelfde temperatuur. Hoe verandert het stralingsvermogen?', o: ['4× zo groot', '2× zo groot', '8× zo groot', '16× zo groot'], a: 0, uitleg: '<i>P</i> ∝ <i>A</i> ∝ <i>R</i>²: 2² = 4.' },
    { id: 't17', v: 'In welke eenheid vul je <i>T</i> in bij de wet van Stefan-Boltzmann?', o: ['K', '°C', 'Maakt niet uit, het gaat om een verschil', 'K⁴'], a: 0, uitleg: 'Altijd in kelvin; daarna tot de vierde macht.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eén formule: Stefan-Boltzmann, kwadratenwet of P = IA.',
    templates: [
    { id: 'b-P', titel: 'Stralingsvermogen van een ster', gen(H) {
        const T = grootGetal(H, 3.0, 12, 3, 2), R = grootGetal(H, 1.0, 9.9, H.int(8, 10), 2), diam = H.kies([true, false]);
        const P = SB * 4 * Math.PI * R.v ** 2 * T.v ** 4, sig = 2, d = sci(2 * R.v, 2);
        return { tekst: `Een ster heeft een effectieve temperatuur van ${T.t} K en een ${diam ? `diameter van ${d}` : `straal van ${R.t}`} m. ${SBT}<br>Bereken het stralingsvermogen van de ster.`, antw: P, dim: 'P', sig, eenheid: 'W',
          uitleg: H.uitw([`<i>T</i> = ${T.t} K`, diam ? `<i>R</i> = ½ × ${d} = ${R.t} m` : `<i>R</i> = ${R.t} m`], '<i>P</i><sub>bron</sub>', [`<i>A</i> = 4π<i>R</i>² = 4π × (${R.t})² = ${H.f(4 * Math.PI * R.v ** 2, 3)} m²`, `<i>P</i> = σ<i>AT</i>⁴ = 5,670·10⁻⁸ × ${H.f(4 * Math.PI * R.v ** 2, 3)} × (${T.t})⁴ = ${H.f(P, 3)} W`]) }; } },
    { id: 'b-T', titel: 'Effectieve temperatuur uit vermogen en straal', gen(H) {
        const P = grootGetal(H, 1.0, 9.9, H.int(25, 29), 3), R = grootGetal(H, 1.0, 9.9, H.int(8, 9), 3), A = 4 * Math.PI * R.v ** 2, T = (P.v / (SB * A)) ** 0.25, sig = 3;
        if (T < 2000 || T > 50000) return this.gen(H);
        return { tekst: `Een ster heeft een stralingsvermogen van ${P.t} W en een straal van ${R.t} m. ${SBT}<br>Bereken de effectieve temperatuur van de ster (voorbeeld 3).`, antw: T, dim: 'temp', sig, eenheid: 'K',
          uitleg: H.uitw([`<i>P</i> = ${P.t} W`, `<i>R</i> = ${R.t} m`], '<i>T</i>', [`<i>A</i> = 4π<i>R</i>² = ${H.f(A, 4)} m²`, '<i>T</i> = ⁴√(<i>P</i>/(σ<i>A</i>))', `<i>T</i> = ⁴√(${P.t} / (5,670·10⁻⁸ × ${H.f(A, 4)})) = ${sci(T, 4)} K`]) }; } },
    { id: 'b-R', titel: 'Straal uit vermogen en temperatuur', gen(H) {
        const P = grootGetal(H, 1.0, 9.9, H.int(24, 30), 2), T = grootGetal(H, 3.0, 25, 3, 2), R = Math.sqrt(P.v / (SB * 4 * Math.PI * T.v ** 4)), sig = 2;
        return { tekst: `Een ster heeft een stralingsvermogen van ${P.t} W en een effectieve temperatuur van ${T.t} K. ${SBT}<br>Bereken de straal van de ster.`, antw: R, dim: 'L', sig, eenheid: 'm',
          uitleg: H.uitw([`<i>P</i> = ${P.t} W`, `<i>T</i> = ${T.t} K`], '<i>R</i>', ['<i>P</i> = σ·4π<i>R</i>²·<i>T</i>⁴ → <i>R</i> = √(<i>P</i>/(4πσ<i>T</i>⁴))', `<i>R</i> = √(${P.t} / (4π × 5,670·10⁻⁸ × (${T.t})⁴)) = ${H.f(R, 3)} m`]) }; } },
    { id: 'b-I', titel: 'Kwadratenwet: intensiteit op afstand <i>r</i>', gen(H) {
        const P = grootGetal(H, 1.0, 9.9, H.int(25, 29), 2), r = grootGetal(H, 1.0, 9.9, H.int(10, 17), 2), I = P.v / (4 * Math.PI * r.v ** 2), sig = 2;
        return { tekst: `Een ster heeft een stralingsvermogen van ${P.t} W. Een planeet staat op ${r.t} m van het middelpunt van de ster.<br>Bereken de intensiteit van de sterstraling bij de planeet.`, antw: I, dim: 'I', sig, eenheid: 'W m⁻²',
          uitleg: H.uitw([`<i>P</i> = ${P.t} W`, `<i>r</i> = ${r.t} m`], '<i>I</i>', [`<i>I</i> = <i>P</i>/(4π<i>r</i>²) = ${P.t} / (4π × (${r.t})²) = ${H.f(I, 3)} W m⁻²`]) }; } },
    { id: 'b-r', titel: 'Kwadratenwet: afstand berekenen (voorbeeld 4)', gen(H) {
        const I = H.n(200, 3000, 3), P = 3.828e26, r = Math.sqrt(P / (4 * Math.PI * I.v)), sig = 3;
        return { tekst: `Een ruimtesonde meet een intensiteit van het zonlicht van ${I.t} W m⁻². Het stralingsvermogen van de zon is 3,828·10²⁶ W.<br>Bereken de afstand van de sonde tot het middelpunt van de zon.`, antw: r, dim: 'L', sig, eenheid: H.kies(['m', 'km']),
          uitleg: H.uitw([`<i>I</i> = ${I.t} W m⁻²`, '<i>P</i> = 3,828·10²⁶ W'], '<i>r</i>', ['<i>r</i> = √(<i>P</i>/(4π<i>I</i>))', `<i>r</i> = √(3,828·10²⁶ / (4π × ${I.t})) = ${H.f(r, 4)} m`]) }; } },
    { id: 'b-PIA', titel: 'Opgevangen vermogen: <i>P</i> = <i>IA</i>', gen(H) {
        const I = H.n(1100, 1360, 3), A = H.n(0.50, 20, 2), cm = A.v < 1 && H.kies([true, false]), P = I.v * A.v, sig = 2;
        return { tekst: `Een zonnepaneel van een satelliet heeft een oppervlakte van ${cm ? H.f(A.v * 1e4, 2) + ' cm²' : A.t + ' m²'} en staat loodrecht op het zonlicht. De intensiteit van het zonlicht is daar ${I.t} W m⁻².<br>Bereken het stralingsvermogen dat op het paneel valt.`, antw: P, dim: 'P', sig, eenheid: H.kies(['W', 'kW']),
          uitleg: H.uitw([`<i>I</i> = ${I.t} W m⁻²`, `<i>A</i> = ${A.t} m²`], '<i>P</i>', [`<i>P</i> = <i>IA</i> = ${I.t} × ${A.t} = ${H.f(P, 3)} W`]) }; } },
    { id: 'b-sT4', titel: 'Intensiteit aan het steroppervlak: <i>I</i> = σ<i>T</i>⁴', gen(H) {
        const T = grootGetal(H, 2.5, 30, 3, 2), I = SB * T.v ** 4, sig = 2;
        return { tekst: `Het oppervlak van een ster heeft een temperatuur van ${T.t} K. ${SBT}<br>Bereken de intensiteit van de straling aan het oppervlak van de ster.`, antw: I, dim: 'I', sig, eenheid: 'W m⁻²',
          uitleg: H.uitw([`<i>T</i> = ${T.t} K`], '<i>I</i>', [`<i>I</i> = <i>P</i>/<i>A</i> = σ<i>T</i>⁴ = 5,670·10⁻⁸ × (${T.t})⁴ = ${H.f(I, 3)} W m⁻²`]) }; } }
    ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Temperatuur, straal, afstand en opgevangen vermogen redeneren.',
    items: [
    { id: 'u01', type: 'twee', v: 'Ster A is twee keer zo heet als ster B en heeft dezelfde straal.<br><b>Hoeveel keer zo groot is het stralingsvermogen van A?</b>', o1: ['16×', '2×', '4×', '8×'], a1: 0,
      o2: ['<i>P</i> = σ<i>AT</i>⁴ en 2⁴ = 16', '<i>P</i> is recht evenredig met <i>T</i>', '<i>P</i> hangt af van <i>T</i>²', 'Wien: twee keer zo heet geeft twee keer zoveel'], a2: 0,
      fb2: [null, 'Kijk naar de macht van <i>T</i>.', 'Het is de vierde macht.', 'De wet van Wien gaat over de golflengte van de piek, niet over het vermogen.'], uitleg: '<i>P</i> ∝ <i>T</i>⁴ → 2⁴ = 16.' },
    { id: 'u02', type: 'twee', v: 'Sirius A is de helderste ster aan de nachthemel.<br><b>Is het daarom de ster met het grootste stralingsvermogen?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De helderheid op aarde hangt ook af van de afstand', 'Helderheid hangt alleen af van de temperatuur', 'De helderste ster heeft altijd het grootste vermogen', 'Sirius A is de grootste ster'], a2: 0,
      fb2: [null, 'Ook straal en afstand doen mee.', 'Een nabije zwakke ster kan helderder lijken dan een verre sterke.', 'Er zijn veel grotere sterren.'], uitleg: 'Wat we ontvangen is <i>I</i> = <i>P</i>/(4π<i>r</i>²): Sirius A staat relatief dichtbij.' },
    { id: 'u03', type: 'twee', v: 'Betelgeuze is veel koeler dan de zon, maar heeft een veel groter stralingsvermogen.<br><b>Hoe kan dat?</b>', o1: ['Betelgeuze is veel groter', 'Betelgeuze staat dichterbij', 'Betelgeuze is heter in de kern'], a1: 0,
      o2: ['<i>P</i> = σ<i>AT</i>⁴: een enorm oppervlak compenseert de lagere temperatuur', 'Betelgeuze staat dichterbij, dus ontvangen we meer vermogen', 'Het vermogen hangt af van de kerntemperatuur, en die is wel hoog', 'Koelere sterren zenden altijd meer uit'], a2: 0,
      fb2: [null, 'De afstand verandert het uitgezonden vermogen niet.', 'In de formule staat de effectieve (oppervlakte)temperatuur.', 'Bij gelijke straal zenden koelere sterren juist minder uit.'], uitleg: 'Het oppervlak (∝ <i>R</i>²) is zo groot dat het de lagere <i>T</i> ruimschoots compenseert.' },
    { id: 'u04', type: 'twee', v: 'Sirius B is een witte dwerg met een temperatuur van bijna 25 000 K, maar geeft weinig licht.<br><b>Hoe kan dat?</b>', o1: ['Het oppervlak is heel klein', 'Hij staat heel ver weg', 'Hij is te heet om licht uit te zenden'], a1: 0,
      o2: ['<i>P</i> = σ<i>AT</i>⁴: bij een heel kleine <i>A</i> is <i>P</i> klein, ondanks de hoge <i>T</i>', 'Hij staat ver weg, en de afstand bepaalt het uitgezonden vermogen', 'Hete sterren zenden alleen ultraviolet uit, geen zichtbaar licht', 'Witte dwergen fuseren nog volop'], a2: 0,
      fb2: [null, 'Het gaat om het uitgezonden vermogen, niet het ontvangen.', 'Ook hete sterren zenden zichtbaar licht uit.', 'Witte dwergen fuseren niet meer.'], uitleg: 'De straal is kleiner dan die van de aarde; het oppervlak is dus heel klein.' },
    { id: 'u05', type: 'twee', v: 'Een planeet staat drie keer zo ver van zijn ster als de aarde van de zon. De ster is gelijk aan de zon.<br><b>Hoe groot is de intensiteit bij de planeet vergeleken met bij de aarde?</b>', o1: ['9× zo klein', '3× zo klein', '27× zo klein', 'Even groot'], a1: 0,
      o2: ['<i>I</i> ∝ 1/<i>r</i>² en 3² = 9', '<i>I</i> ∝ 1/<i>r</i>', 'Het vermogen verspreidt zich over een volume: ∝ 1/<i>r</i>³', 'Het vermogen van de ster blijft gelijk, dus ook <i>I</i>'], a2: 0,
      fb2: [null, 'Het oppervlak van een bol is evenredig met <i>r</i>².', 'Het gaat om een oppervlakte, niet een volume.', 'Het vermogen verspreidt zich over een steeds groter oppervlak.'], uitleg: 'Kwadratenwet: drie keer zo ver → 9× zo klein.' },
    { id: 'u06', type: 'twee', v: 'Om het vermogen te berekenen dat de aarde van de zon opvangt, gebruik je <i>P</i> = <i>I</i>·π<i>R</i>².<br><b>Waarom π<i>R</i>² en niet 4π<i>R</i>²?</b>', o1: ['π<i>R</i>² is het loodrechte oppervlak dat het licht tegenhoudt', 'Op elk moment is maar een kwart van de aarde verlicht', 'De andere delen van de aarde weerkaatsen al het zonlicht'], a1: 0,
      o2: ['Het zonlicht valt als een evenwijdige bundel op een schijf met straal <i>R</i>', 'Op de nachtkant valt geen licht, dus deel je het oppervlak door 4', 'De dagkant is een halve bol, en die heeft een oppervlakte van π<i>R</i>²', 'Alleen de evenaar vangt licht op'], a2: 0,
      fb2: [null, 'Een halve bol heeft oppervlakte 2π<i>R</i>²; de straling valt bovendien schuin in.', 'Een halve bol is 2π<i>R</i>².', 'De hele verlichte kant vangt licht op.'], uitleg: 'De schaduw van de aarde is een schijf met oppervlakte π<i>R</i>².' },
    { id: 'u07', type: 'twee', v: 'Je berekent het vermogen dat de aarde zelf uitstraalt.<br><b>Welke oppervlakte gebruik je?</b>', o1: ['4π<i>R</i>²', 'π<i>R</i>²', '2π<i>R</i>²'], a1: 0,
      o2: ['De aarde straalt vanuit haar hele oppervlak uit, dag- en nachtkant', 'Alleen de dagkant straalt uit, want de nachtkant is afgekoeld', 'De aarde straalt alleen naar de zon toe', 'Opvangen en uitstralen gebeuren via hetzelfde oppervlak, dus π<i>R</i>²'], a2: 0,
      fb2: [null, 'Ook de nachtkant is warm en straalt uit.', 'Een warm voorwerp straalt in alle richtingen.', 'Opvangen: π<i>R</i>²; uitstralen: 4π<i>R</i>².'], uitleg: 'Uitstralen gaat via het hele boloppervlak.' },
    { id: 'u08', type: 'twee', v: 'De zonneconstante is gemeten aan de rand van de dampkring. In de kwadratenwet is <i>r</i> eigenlijk de afstand tot het middelpunt van de zon.<br><b>Maakt het uit of je de afstand tot de dampkring of tot het middelpunt van de aarde gebruikt?</b>', o1: ['Nauwelijks', 'Ja, heel veel'], a1: 0,
      o2: ['Het verschil (enkele duizenden km) is verwaarloosbaar op 1,5·10¹¹ m', 'De dampkring absorbeert alle straling, dus daarachter meet je niets', 'De aarde is groter dan de afstand tot de zon', 'De kwadratenwet geldt alleen buiten de dampkring, in het vacuüm'], a2: 0,
      fb2: [null, 'De zonneconstante is juist vóór de dampkring gemeten.', 'De aarde is veel kleiner dan die afstand.', 'Het gaat om de afstand tot de zon.'], uitleg: '6400 km op 1,5·10¹¹ m is 0,004%.' },
    { id: 'u09', type: 'twee', v: 'De aarde draait om de zon, waardoor de afstand tot de verre ster Wega iets verandert.<br><b>Verandert de gemeten intensiteit van Wega daardoor merkbaar?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De verandering (≈ 3·10¹¹ m) is verwaarloosbaar ten opzichte van 2·10¹⁷ m', 'Wega straalt niet constant, dus kun je kleine verschillen niet aan de afstand toeschrijven', 'De aarde komt soms tussen ons en Wega', 'De intensiteit hangt af van de temperatuur van Wega en niet van de afstand'], a2: 0,
      fb2: [null, 'Het gaat om het effect van de afstand.', 'Wij staan óp de aarde.', 'Juist wel: kwadratenwet.'], uitleg: 'Relatieve verandering ≈ 10⁻⁶: niet merkbaar.' },
    { id: 'u10', type: 'twee', v: 'Een planeet beweegt naar een baan dichter bij zijn ster.<br><b>Wat gebeurt er met de evenwichtstemperatuur van de planeet?</b>', o1: ['Die stijgt', 'Die daalt', 'Die blijft gelijk'], a1: 0,
      o2: ['De opgevangen intensiteit neemt toe, dus moet de planeet meer uitstralen: σ<i>T</i>⁴ groter', 'Dichter bij de ster draait de planeet sneller en wordt warm door wrijving', 'De temperatuur hangt alleen af van de grootte van de planeet', 'De ster wordt heter'], a2: 0,
      fb2: [null, 'In de ruimte is er geen wrijving.', 'De afstand tot de ster is juist bepalend.', 'De ster verandert niet.'], uitleg: 'Opgevangen = uitgestraald; meer opgevangen → hogere <i>T</i>.' },
    { id: 'u11', v: 'Twee sterren hebben dezelfde effectieve temperatuur. Ster A heeft een 3× zo grote straal als ster B. Hoeveel keer zo groot is het vermogen van A?', o: ['9×', '3×', '27×', '81×'], a: 0, fb: [null, 'Het oppervlak schaalt met <i>R</i>².', 'Het gaat om oppervlak (<i>R</i>²), niet om volume.', '<i>T</i> is gelijk; alleen <i>R</i>² telt.'], uitleg: '<i>P</i> ∝ <i>R</i>²: 3² = 9.' },
    { id: 'u12', type: 'twee', v: 'Een zwarte straler absorbeert alle straling die erop valt.<br><b>Ziet de zon er daarom zwart uit?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Een zwarte straler zendt zelf straling uit, afhankelijk van zijn temperatuur', 'De zon is geen zwarte straler, want ze zendt licht uit in plaats van het te absorberen', 'De zon weerkaatst een groot deel van het licht dat andere sterren uitzenden', 'Zwart is een kleur van licht'], a2: 0,
      fb2: [null, 'Sterren worden juist als zwarte straler beschouwd.', 'Het licht van de zon is uitgezonden, niet weerkaatst.', 'Zwart = geen licht.'], uitleg: '"Zwart" gaat over absorberen; een hete zwarte straler gloeit fel.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Wien + Stefan-Boltzmann + kwadratenwet combineren; planeten.',
    templates: [
    { id: 'g-wien-P', titel: 'Vermogen uit piekgolflengte en straal', steun: ['b-P'], gen(H) {
        const l = H.n(150, 950, 3), f = H.n(0.50, 20, 2), T = KW / (l.v * 1e-9), R = f.v * RZON, P = SB * 4 * Math.PI * R * R * T ** 4, sig = 2;
        return { tekst: `De planckkromme van een ster heeft zijn top bij ${l.t} nm. De straal van de ster is ${f.t} keer de straal van de zon. (<i>k</i><sub>W</sub> = 2,90·10⁻³ m K, σ = 5,670·10⁻⁸ W m⁻² K⁻⁴, <i>R</i><sub>zon</sub> = 6,96·10⁸ m)<br>Bereken het stralingsvermogen van de ster.`, antw: P, dim: 'P', sig, eenheid: 'W',
          uitleg: H.uitw([`λ<sub>max</sub> = ${H.f(l.v * 1e-9, 3)} m`, `<i>R</i> = ${f.t} × 6,96·10⁸ = ${H.f(R, 3)} m`], '<i>P</i>', [`Wien: <i>T</i> = 2,90·10⁻³ / ${H.f(l.v * 1e-9, 3)} = ${sci(T, 3)} K`, `<i>A</i> = 4π<i>R</i>² = ${H.f(4 * Math.PI * R * R, 3)} m²`, `<i>P</i> = σ<i>AT</i>⁴ = ${H.f(P, 3)} W`]) }; } },
    { id: 'g-I-aarde', titel: 'Intensiteit van een ster op aarde', steun: ['b-P', 'b-I'], gen(H) {
        const T = grootGetal(H, 3.0, 12, 3, 2), f = H.n(0.8, 30, 2), d = H.n(4.0, 900, 2), R = f.v * RZON, P = SB * 4 * Math.PI * R * R * T.v ** 4, r = d.v * LJ, I = P / (4 * Math.PI * r * r), sig = 2;
        return { tekst: `Een ster heeft een effectieve temperatuur van ${T.t} K en een straal van ${f.t} <i>R</i><sub>zon</sub>. De ster staat op ${d.t} lichtjaar van de aarde. (σ = 5,670·10⁻⁸ W m⁻² K⁻⁴, <i>R</i><sub>zon</sub> = 6,96·10⁸ m, 1 lichtjaar = 9,461·10¹⁵ m)<br>Bereken de intensiteit van de straling van deze ster aan de rand van de dampkring.`, antw: I, dim: 'I', sig, eenheid: 'W m⁻²',
          uitleg: H.uitw([`<i>T</i> = ${T.t} K, <i>R</i> = ${H.f(R, 3)} m`, `<i>r</i> = ${d.t} × 9,461·10¹⁵ = ${H.f(r, 3)} m`], '<i>I</i>', [`<i>P</i> = σ·4π<i>R</i>²·<i>T</i>⁴ = ${H.f(P, 3)} W`, `<i>I</i> = <i>P</i>/(4π<i>r</i>²) = ${H.f(P, 3)} / (4π × (${H.f(r, 3)})²) = ${H.f(I, 3)} W m⁻²`]) }; } },
    { id: 'g-T-uit-I', titel: 'Temperatuur uit de gemeten intensiteit (opgave 32)', steun: ['b-T', 'b-r'], gen(H) {
        const T0 = H.n(4000, 15000, 3).v, f = H.n(0.8, 5.0, 3), d = H.n(4.0, 60, 3), R = f.v * RZON, r = d.v * LJ;
        const Ir = SB * 4 * Math.PI * R * R * T0 ** 4 / (4 * Math.PI * r * r), I = Number(Ir.toPrecision(3)), P = I * 4 * Math.PI * r * r, T = (P / (SB * 4 * Math.PI * R * R)) ** 0.25, sig = 3;
        return { tekst: `Op aarde ontvang je van een ster een intensiteit van ${sci(I, 3)} W m⁻². De straal van de ster is ${f.t} keer de straal van de zon en de afstand tot de aarde is ${d.t} lichtjaar. (σ = 5,670·10⁻⁸ W m⁻² K⁻⁴, <i>R</i><sub>zon</sub> = 6,96·10⁸ m, 1 lichtjaar = 9,461·10¹⁵ m)<br>Bereken de effectieve temperatuur van de ster.`, antw: T, dim: 'temp', sig, eenheid: 'K',
          uitleg: H.uitw([`<i>I</i> = ${sci(I, 3)} W m⁻²`, `<i>r</i> = ${H.f(r, 4)} m, <i>R</i> = ${H.f(R, 4)} m`], '<i>T</i>', [`<i>P</i> = <i>I</i>·4π<i>r</i>² = ${H.f(P, 4)} W`, `<i>T</i> = ⁴√(<i>P</i>/(σ·4π<i>R</i>²)) = ${sci(T, 4)} K`]) }; } },
    { id: 'g-afstand', titel: 'Afstand tot een ster', steun: ['b-r'], gen(H) {
        const p = H.n(0.5, 90, 2), I = grootGetal(H, 1.0, 9.9, H.int(-11, -8), 2), P = p.v * PZON, r = Math.sqrt(P / (4 * Math.PI * I.v)), sig = 2;
        return { tekst: `Een ster zendt een vermogen uit dat ${p.t} keer zo groot is als dat van de zon (<i>P</i><sub>zon</sub> = 3,83·10²⁶ W). Op aarde meet je van deze ster een intensiteit van ${I.t} W m⁻². (1 lichtjaar = 9,461·10¹⁵ m)<br>Bereken de afstand tot de ster.`, antw: r, dim: 'L', sig, eenheid: 'lichtjaar',
          uitleg: H.uitw([`<i>P</i> = ${p.t} × 3,83·10²⁶ = ${H.f(P, 3)} W`, `<i>I</i> = ${I.t} W m⁻²`], '<i>r</i> in lichtjaar', [`<i>r</i> = √(<i>P</i>/(4π<i>I</i>)) = ${H.f(r, 3)} m`, `= ${H.f(r, 3)} / 9,461·10¹⁵ = ${H.f(r / LJ, 3)} lichtjaar`]) }; } },
    { id: 'g-R-zon', titel: 'Straal in zonnestralen', steun: ['b-R'], gen(H) {
        const p = H.kies([H.n(0.001, 0.09, 2), H.n(0.2, 9, 2), H.n(20, 900, 2)]), T = grootGetal(H, 3.0, 30, 3, 2), P = p.v * PZON, R = Math.sqrt(P / (SB * 4 * Math.PI * T.v ** 4)), sig = 2;
        return { tekst: `Een ster heeft een vermogen van ${p.t} <i>P</i><sub>zon</sub> en een effectieve temperatuur van ${T.t} K. (<i>P</i><sub>zon</sub> = 3,83·10²⁶ W, <i>R</i><sub>zon</sub> = 6,96·10⁸ m, σ = 5,670·10⁻⁸ W m⁻² K⁻⁴)<br>Bereken de straal van de ster uitgedrukt in de straal van de zon.`, antw: R, dim: 'L', sig, eenheid: 'R☉',
          uitleg: H.uitw([`<i>P</i> = ${p.t} × 3,83·10²⁶ = ${H.f(P, 3)} W`, `<i>T</i> = ${T.t} K`], '<i>R</i> in <i>R</i><sub>zon</sub>', [`<i>R</i> = √(<i>P</i>/(4πσ<i>T</i>⁴)) = ${H.f(R, 3)} m`, `<i>R</i>/<i>R</i><sub>zon</sub> = ${H.f(R, 3)} / 6,96·10⁸ = ${H.f(R / RZON, 3)}`]) }; } },
    { id: 'g-verhouding', titel: 'Vermogens vergelijken met verhoudingen', steun: ['b-P'], gen(H) {
        const fT = H.kies([1.2, 1.5, 0.80, 0.60, 2.5, 0.50]), fR = H.kies([0.30, 0.50, 2.0, 4.0, 10, 0.010]), r = fT ** 4 * fR ** 2, sig = 2;
        return { tekst: `Ster A heeft een effectieve temperatuur die ${H.f(fT, 2)} keer zo groot is als die van ster B. De straal van ster A is ${H.f(fR, 2)} keer zo groot als die van ster B.<br>Bereken hoeveel keer zo groot het stralingsvermogen van A is als dat van B.`, antw: r, dim: '-', sig,
          uitleg: H.uitw([`<i>T</i><sub>A</sub>/<i>T</i><sub>B</sub> = ${H.f(fT, 2)}`, `<i>R</i><sub>A</sub>/<i>R</i><sub>B</sub> = ${H.f(fR, 2)}`], '<i>P</i><sub>A</sub>/<i>P</i><sub>B</sub>', ['<i>P</i> = σ·4π<i>R</i>²·<i>T</i>⁴ → <i>P</i><sub>A</sub>/<i>P</i><sub>B</sub> = (<i>R</i><sub>A</sub>/<i>R</i><sub>B</sub>)²·(<i>T</i><sub>A</sub>/<i>T</i><sub>B</sub>)⁴', `= ${H.f(fR, 2)}² × ${H.f(fT, 2)}⁴ = ${H.f(r, 3)}`]) }; } },
    { id: 'g-planeet-T', titel: 'Temperatuur van een planeet (opgave 27)', steun: ['b-I', 'b-sT4'], gen(H) {
        const d = H.n(0.40, 6.0, 2), a = H.kies([0, 10, 25, 30, 38, 50]), I = PZON / (4 * Math.PI * (d.v * AE) ** 2), T = (I * (1 - a / 100) / (4 * SB)) ** 0.25, sig = 2;
        return { tekst: `Een planeet draait op ${d.t} AE van de zon. ${a ? `De planeet weerkaatst ${a}% van het opvallende zonlicht; de rest warmt de planeet op.` : 'De planeet absorbeert al het opvallende zonlicht.'} De planeet straalt die energie vanuit haar hele oppervlak weer uit als zwarte straler. (<i>P</i><sub>zon</sub> = 3,83·10²⁶ W, 1 AE = 1,496·10¹¹ m, σ = 5,670·10⁻⁸ W m⁻² K⁻⁴)<br>Bereken de temperatuur van de planeet (zonder broeikaseffect).`, antw: T, dim: 'temp', sig, eenheid: 'K',
          valk: [[(I * (1 - a / 100) / SB) ** 0.25, 'De planeet vangt straling op met π<i>R</i>², maar straalt uit met 4π<i>R</i>²: je mist een factor 4 onder de wortel.']].concat(a ? [[(I / (4 * SB)) ** 0.25, 'Vergeet niet dat een deel van het zonlicht wordt weerkaatst: alleen ' + (100 - a) + '% warmt de planeet op.']] : []),
          uitleg: H.uitw([`<i>r</i> = ${d.t} × 1,496·10¹¹ = ${H.f(d.v * AE, 3)} m`], '<i>T</i>', [`<i>I</i> = <i>P</i><sub>zon</sub>/(4π<i>r</i>²) = ${H.f(I, 3)} W m⁻²`, `Opgevangen: <i>P</i><sub>in</sub> = ${a ? `${(100 - a) / 100} × ` : ''}<i>I</i>·π<i>R</i>²; uitgestraald: <i>P</i><sub>uit</sub> = σ·4π<i>R</i>²·<i>T</i>⁴`, `Gelijkstellen (<i>R</i> valt weg): <i>T</i> = ⁴√(${a ? `${(100 - a) / 100} × ` : ''}<i>I</i>/(4σ)) = ${H.f(T, 3)} K`]) }; } },
    { id: 'g-opgevangen', titel: 'Vermogen dat een planeet opvangt', steun: ['b-I', 'b-PIA'], gen(H) {
        const o = H.kies([{ w: 'Mars', R: 3390, d: 227.9 }, { w: 'Jupiter', R: 69911, d: 778.6 }, { w: 'Venus', R: 6052, d: 108.2 }, { w: 'Pluto', R: 1188, d: 5900 }, { w: 'Mercurius', R: 2440, d: 57.9 }, { w: 'Saturnus', R: 58232, d: 1433.5 }]);
        const r = o.d * 1e9, I = PZON / (4 * Math.PI * r * r), A = Math.PI * (o.R * 1e3) ** 2, P = I * A, sig = 3;
        return { tekst: `${o.w} heeft een straal van ${o.R} km en staat op ${H.f(o.d * 1e9, 4)} m van de zon. (<i>P</i><sub>zon</sub> = 3,83·10²⁶ W)<br>Bereken het stralingsvermogen van de zon dat ${o.w} opvangt.`, antw: P, dim: 'P', sig, eenheid: 'W',
          uitleg: H.uitw([`<i>r</i> = ${H.f(r, 4)} m`, `<i>R</i> = ${H.f(o.R * 1e3, 4)} m`], '<i>P</i>', [`<i>I</i> = 3,83·10²⁶ / (4π × (${H.f(r, 4)})²) = ${H.f(I, 4)} W m⁻²`, `Loodrecht oppervlak: <i>A</i> = π<i>R</i>² = ${H.f(A, 4)} m²`, `<i>P</i> = <i>IA</i> = ${H.f(P, 4)} W`]) }; } },
    { id: 'g-factor', titel: 'Afname van de intensiteit van ster tot aarde (opgave 24b)', steun: ['b-sT4', 'b-I'], gen(H) {
        const R = grootGetal(H, 1.0, 9.9, H.int(8, 9), 2), r = grootGetal(H, 1.0, 9.9, H.int(16, 18), 2), f = (r.v / R.v) ** 2, sig = 2;
        return { tekst: `Een ster heeft een straal van ${R.t} m en staat op ${r.t} m van de aarde.<br>Bereken met welke factor de intensiteit van de straling afneemt als je van het steroppervlak naar de rand van de dampkring gaat.`, antw: f, dim: '-', sig,
          uitleg: H.uitw([`<i>R</i> = ${R.t} m`, `<i>r</i> = ${r.t} m`], 'factor <i>I</i><sub>ster</sub>/<i>I</i><sub>aarde</sub>', ['Hetzelfde vermogen gaat door een bol met straal <i>R</i> en een bol met straal <i>r</i>', '<i>I</i><sub>ster</sub>/<i>I</i><sub>aarde</sub> = 4π<i>r</i>²/(4π<i>R</i>²) = (<i>r</i>/<i>R</i>)²', `= (${r.t} / ${R.t})² = ${H.f(f, 3)}`]) }; } }
    ]}
  ]
};
})();
