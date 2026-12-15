/* Individueel oefenen – VWO 6 · H13 Gravitatie · §13.4 Gravitatie-energie
   Bron: Polaris natuurkunde vwo 6, blz. 26–27 (theorie, voorbeeld 4 en 5, figuur 13.9) en opgaven 41–51.
   Stof die alleen in de opgaven staat (arbeid als oppervlakte onder het (F,r)-diagram, zwart gat met v_ontsnapping = c,
   E_g = −2E_k in een cirkelbaan) staat alleen in Rekenen – gevorderd, met uitleg in de vraag.
   Gebruikt window.V6H13 uit v6-h13-1.js en window.V4H1.diagram uit v4-h1-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V6H13, { G, P, sci, k } = V, D4 = window.V4H1;
const GG = '<i>G</i> = 6,674·10⁻¹¹ N m² kg⁻²';
const ME = P.Aarde.M, RA = P.Aarde.R;
const TEKEN = 'Gravitatie-energie is altijd negatief.';
/* (E,r)-diagram van een meteoor van m kg die van heel ver weg (in rust) naar de aarde valt, zoals figuur 13.9 */
function erFig(m) {
  const sch = 1e9, Eg = r => -G * m * ME / (r * 1e6) / sch, rmin = RA / 1e6;
  const pEg = D4.kromme(Eg, rmin, 140, 200), pEk = D4.kromme(r => -Eg(r), rmin, 140, 200);
  const top = Math.ceil(-Eg(rmin) / 10) * 10 + 10;
  return D4.diagram({ w: 520, h: 420, x: { max: 140, stap: 5, elke: 4, lab: 'r (10⁶ m)' }, y: { min: -top, max: top, stap: 5, elke: 2, lab: 'E (GJ)' },
    lijnen: [{ p: pEk, kl: '#d9480f' }, { p: pEg, kl: '#1971c2' }], tekst: [[22, -Eg(22) + 5, 'Ek', '#d9480f'], [22, Eg(22) - 8, 'Eg', '#1971c2']] });
}
/* (F,r)-diagram: gravitatiekracht van de aarde op 1,0 kg */
function frFig() {
  const F = r => G * ME / (r * 1e6) ** 2;
  return D4.diagram({ w: 520, h: 340, x: { max: 30, stap: 1, elke: 5, lab: 'r (10⁶ m)' }, y: { max: 10, stap: 0.5, elke: 2, lab: 'F (N)' },
    lijnen: [{ p: D4.kromme(F, RA / 1e6, 30, 200), kl: '#1971c2' }] });
}

window.OEFENSETS['v6h13-4'] = V.schoon({
  titel: '§13.4 Gravitatie-energie',
  boek: 'Polaris vwo 6, §13.4 (blz. 26–27)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Gravitatie-energie, nulpunt op oneindig, energiebehoud en ontsnappingssnelheid.',
    items: [
    { id: 't01', v: 'Een meteoor valt buiten de dampkring naar de aarde. Welke energieomzetting vindt plaats?', o: ['Gravitatie-energie wordt omgezet in kinetische energie', 'Kinetische energie wordt omgezet in gravitatie-energie', 'Warmte wordt omgezet in kinetische energie', 'Er vindt geen omzetting plaats'], a: 0, fb: [null, 'De snelheid neemt juist toe.', 'Buiten de dampkring is er geen wrijving en dus geen warmte.', 'De gravitatiekracht verricht arbeid.'], uitleg: 'De gravitatiekracht verricht arbeid: gravitatie-energie wordt omgezet in kinetische energie.' },
    { id: 't02', v: 'Waar is de gravitatie-energie van een massa nul afgesproken?', o: ['Oneindig ver van het hemellichaam', 'Aan het oppervlak van het hemellichaam', 'In het middelpunt van het hemellichaam', 'Op 100 km hoogte'], a: 0, fb: [null, 'Bij zwaarte-energie (<i>mgh</i>) kies je vaak het oppervlak, maar bij gravitatie-energie niet.', 'Daar is de gravitatie-energie juist niet nul.', 'Dat is willekeurig.'], uitleg: 'Oneindig ver weg is de gravitatiekracht nul. Daarom is afgesproken dat de gravitatie-energie daar ook nul is.' },
    { id: 't03', v: 'Waarom is gravitatie-energie altijd negatief?', o: ['Ze is nul op oneindig en neemt af als de massa het hemellichaam nadert', 'Gravitatie stoot massa’s af', 'De massa’s zijn negatief', 'Omdat <i>G</i> negatief is'], a: 0, fb: [null, 'Gravitatie trekt altijd aan.', 'Massa is altijd positief.', '<i>G</i> is positief.'], uitleg: 'Vanaf nul (op oneindig) neemt de gravitatie-energie af bij het naderen van het hemellichaam: ze is dus altijd negatief.' },
    { id: 't04', v: 'Welke formule geeft de gravitatie-energie?', o: ['<i>E</i><sub>g</sub> = −<i>G</i>·<i>mM</i>/<i>r</i>', '<i>E</i><sub>g</sub> = −<i>G</i>·<i>mM</i>/<i>r</i>²', '<i>E</i><sub>g</sub> = <i>mgh</i>', '<i>E</i><sub>g</sub> = <i>G</i>·<i>mM</i>/<i>r</i>'], a: 0, fb: [null, 'Dat lijkt op de gravitatiekracht; bij de energie staat <i>r</i> niet in het kwadraat.', 'Dat is de zwaarte-energie vlak bij het aardoppervlak.', 'Het minteken ontbreekt.'], uitleg: '<i>E</i><sub>g</sub> = −<i>G</i>·<i>mM</i>/<i>r</i>, met <i>r</i> de afstand tussen de zwaartepunten.' },
    { id: 't05', v: 'Een satelliet gaat naar een hogere baan. Wat gebeurt er met de gravitatie-energie?', o: ['Die neemt toe (wordt minder negatief)', 'Die neemt af (wordt negatiever)', 'Die blijft gelijk', 'Die wordt positief'], a: 0, fb: [null, 'Verder weg is −<i>GmM</i>/<i>r</i> dichter bij nul.', 'De afstand <i>r</i> wordt groter.', 'Ze nadert nul, maar wordt nooit positief.'], uitleg: 'Bij grotere <i>r</i> is −<i>GmM</i>/<i>r</i> minder negatief: de gravitatie-energie neemt toe.' },
    { id: 't06', v: 'Wat is de ontsnappingssnelheid?', o: ['De minimale snelheid waarmee je vanaf het oppervlak moet vertrekken om aan de gravitatiekracht te ontsnappen', 'De snelheid van een satelliet in een cirkelbaan', 'De maximale snelheid van een raket', 'De snelheid waarmee een meteoor de grond raakt'], a: 0, fb: [null, 'Dat is de baansnelheid √(<i>GM</i>/<i>r</i>).', 'Het is een minimale snelheid om te ontsnappen.', 'Dat is iets anders.'], uitleg: 'De ontsnappingssnelheid is de minimale snelheid waarmee een raket vanaf het oppervlak gelanceerd moet worden om aan de gravitatiekracht te ontsnappen (luchtweerstand verwaarloosd).' },
    { id: 't07', v: 'Welke formule geeft de ontsnappingssnelheid?', o: ['<i>v</i> = √(2<i>GM</i>/<i>R</i>)', '<i>v</i> = √(<i>GM</i>/<i>R</i>)', '<i>v</i> = 2<i>GM</i>/<i>R</i>²', '<i>v</i> = √(2<i>gR</i>²)'], a: 0, fb: [null, 'Dat is de baansnelheid aan het oppervlak; de ontsnappingssnelheid heeft een factor 2 onder de wortel.', 'Er hoort een wortel bij.', 'Dat klopt niet met de eenheden.'], uitleg: 'Uit ½<i>mv</i>² − <i>GmM</i>/<i>R</i> = 0 volgt <i>v</i> = √(2<i>GM</i>/<i>R</i>).' },
    { id: 't08', v: 'Van welke grootheden hangt de ontsnappingssnelheid af?', o: ['Van de massa en de straal van de planeet', 'Van de massa van de raket', 'Van de massa van de raket en de planeet', 'Alleen van de straal van de planeet'], a: 0, fb: [null, 'De massa <i>m</i> van de raket valt weg.', 'De massa van de raket valt weg.', 'Ook de massa van de planeet telt mee.'], uitleg: 'In <i>v</i> = √(2<i>GM</i>/<i>R</i>) staat geen massa van de raket: alleen <i>M</i> en <i>R</i> van de planeet tellen.' },
    { id: 't09', v: 'Een raket wordt gelanceerd met precies de ontsnappingssnelheid. Hoe groot is de totale energie <i>E</i><sub>k</sub> + <i>E</i><sub>g</sub>?', o: ['Nul', 'Positief', 'Negatief', 'Gelijk aan ½<i>mv</i>²'], a: 0, fb: [null, 'Bij precies de ontsnappingssnelheid is er op oneindig niets over.', 'Dat is bij een grotere snelheid dan de ontsnappingssnelheid.', 'Dan valt de raket terug.'], uitleg: 'Op oneindig zijn <i>E</i><sub>k</sub> en <i>E</i><sub>g</sub> allebei nul. Met behoud van energie is <i>E</i><sub>k</sub> + <i>E</i><sub>g</sub> aan het oppervlak dan ook nul.' },
    { id: 't10', v: 'Een raket wordt gelanceerd met een snelheid kleiner dan de ontsnappingssnelheid. Wat gebeurt er (zonder luchtweerstand)?', o: ['Hij valt terug naar de planeet', 'Hij ontsnapt toch, maar langzamer', 'Hij blijft op grote hoogte stilstaan', 'Hij gaat in een cirkelbaan'], a: 0, fb: [null, 'Hij heeft te weinig energie om oneindig ver te komen.', 'Op een hoogste punt staat hij even stil en valt daarna terug.', 'Daarvoor is een snelheid langs het oppervlak nodig.'], uitleg: 'De totale energie is negatief: de raket bereikt een hoogste punt en valt terug (figuur 13.10).' },
    { id: 't11', v: 'Wat stelt figuur 13.9 voor (gravitatie-energie en kinetische energie van een vallende meteoor van 1000 kg)?', o: ['<i>E</i><sub>k</sub> + <i>E</i><sub>g</sub> is op elke afstand nul: wat de gravitatie-energie afneemt, neemt de kinetische energie toe', '<i>E</i><sub>k</sub> en <i>E</i><sub>g</sub> nemen allebei toe', 'De meteoor verliest energie door wrijving', '<i>E</i><sub>g</sub> is positief en neemt af'], a: 0, fb: [null, '<i>E</i><sub>g</sub> neemt af (wordt negatiever).', 'Wrijving is in de figuur verwaarloosd.', '<i>E</i><sub>g</sub> is negatief.'], uitleg: 'De meteoor komt van heel ver (in rust). Zonder wrijving geldt <i>E</i><sub>k</sub> + <i>E</i><sub>g</sub> = 0: de krommen zijn elkaars spiegelbeeld.' },
    { id: 't12', v: 'Waarom geldt <i>E</i> = <i>mgh</i> niet voor een raket die ver van de aarde gaat?', o: ['De gravitatiekracht (en dus <i>g</i>) is niet constant over zo’n grote afstand', 'Een raket heeft geen massa', 'In de ruimte is <i>h</i> negatief', 'Omdat de raket brandstof verbruikt'], a: 0, fb: [null, 'Een raket heeft wel massa.', 'Dat is niet de reden.', 'Ook zonder brandstofverbruik klopt <i>mgh</i> niet op grote hoogte.'], uitleg: '<i>mgh</i> gaat uit van een constante <i>g</i>. Ver van de aarde neemt de gravitatiekracht af; dan gebruik je <i>E</i><sub>g</sub> = −<i>GmM</i>/<i>r</i>.' },
    { id: 't13', v: 'Hoe groot is de gravitatie-energie van een satelliet die oneindig ver van de aarde is?', o: ['0 J', '−∞ J', '+∞ J', '−<i>mgR</i>'], a: 0, fb: [null, 'Ver weg wordt −<i>GmM</i>/<i>r</i> juist steeds kleiner in grootte.', 'De gravitatie-energie is nooit positief.', 'Dat geldt niet ver weg.'], uitleg: 'Oneindig ver weg is −<i>GmM</i>/<i>r</i> = 0.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eén formule: E_g = −GmM/r, ontsnappingssnelheid v = √(2GM/R) en aflezen in een (E,r)-diagram.',
    templates: [
    { id: 'b-Eg', titel: 'Gravitatie-energie van een satelliet', mogNeg: true, gen(H) {
        const m = H.n(150, 3000, 2), h = H.n(300, 36000, 2), r = RA + h.v * 1e3, E = -G * m.v * ME / r, sig = 2;
        return { tekst: `Een satelliet van ${m.t} kg draait op ${h.t} km hoogte om de aarde.<br>Bereken de gravitatie-energie van de satelliet. Gebruik BiNaS tabel 31.`, antw: E, dim: 'E', sig, eenheid: H.kies(['J', 'GJ']), tekenUitleg: TEKEN,
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>r</i> = 6,371·10⁶ + ${sci(h.v * 1e3, 2)} = ${sci(r, 3)} m`, '<i>M</i> = 5,972·10²⁴ kg'], '<i>E</i><sub>g</sub>', [`<i>E</i><sub>g</sub> = −<i>GmM</i>/<i>r</i> = −6,674·10⁻¹¹ × ${m.t} × 5,972·10²⁴ / ${sci(r, 3)} = ${sci(E, 3)} J`]),
          valk: [[-G * m.v * ME / (h.v * 1e3), 'Tel de straal van de aarde bij de hoogte op.'], [-G * m.v * ME / r ** 2, 'Bij de energie staat <i>r</i> niet in het kwadraat.']] }; } },
    { id: 'b-Eg-opp', titel: 'Gravitatie-energie aan het oppervlak', mogNeg: true, gen(H) {
        const n = H.kies(V.MET_RM), p = P[n], m = H.n(20, 900, 2), E = -G * m.v * p.M / p.R, sig = 2;
        return { tekst: `Een voorwerp van ${m.t} kg ligt op het oppervlak van ${V.naamVan(n)}.<br>Bereken de gravitatie-energie van het voorwerp ten opzichte van ${V.naamVan(n)}. Gebruik BiNaS tabel 31.`, antw: E, dim: 'E', sig, eenheid: H.kies(['J', 'MJ', 'GJ']), tekenUitleg: TEKEN,
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>M</i> = ${sci(p.M, 3)} kg, <i>R</i> = ${sci(p.R, 4)} m`], '<i>E</i><sub>g</sub>', [`<i>E</i><sub>g</sub> = −<i>GmM</i>/<i>R</i> = −6,674·10⁻¹¹ × ${m.t} × ${sci(p.M, 3)} / ${sci(p.R, 4)} = ${sci(E, 3)} J`]),
          valk: [[-G * m.v * p.M / p.R ** 2, 'Bij de energie staat <i>r</i> niet in het kwadraat.']] }; } },
    { id: 'b-vo', titel: 'Ontsnappingssnelheid (voorbeeld 5)', gen(H) {
        const n = H.kies(V.MET_RM), p = P[n], v = Math.sqrt(2 * G * p.M / p.R), sig = 3;
        return { tekst: `Bereken de ontsnappingssnelheid aan het oppervlak van ${V.naamVan(n)}. Zoek de massa en de straal op in BiNaS tabel 31.`, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
          uitleg: H.uitw([`<i>M</i> = ${sci(p.M, 3)} kg`, `<i>R</i> = ${sci(p.R, 4)} m`, GG], '<i>v</i><sub>ontsnapping</sub>', ['½<i>mv</i>² − <i>GmM</i>/<i>R</i> = 0 → <i>v</i> = √(2<i>GM</i>/<i>R</i>)', `<i>v</i> = √(2 × 6,674·10⁻¹¹ × ${sci(p.M, 3)} / ${sci(p.R, 4)}) = ${sci(v, 3)} m s⁻¹`]),
          valk: [[v / Math.sqrt(2), 'Vergeet de factor 2 onder de wortel niet.'], [v * v, 'Neem nog de wortel.']] }; } },
    { id: 'b-r', titel: 'Afstand uit de gravitatie-energie', gen(H) {
        const m = H.n(100, 2000, 3), r0 = H.n(7.0, 45, 3).v * 1e6, E = -G * m.v * ME / r0, Et = H.n(E, E, 3), r = -G * m.v * ME / Et.v, sig = 3;
        return { tekst: `De gravitatie-energie van een satelliet van ${m.t} kg ten opzichte van de aarde is ${Et.t} J.<br>Bereken de afstand van de satelliet tot het middelpunt van de aarde. Gebruik BiNaS tabel 31.`, antw: r, dim: 'L', sig, eenheid: H.kies(['m', 'km']),
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>E</i><sub>g</sub> = ${Et.t} J`, '<i>M</i> = 5,972·10²⁴ kg'], '<i>r</i>', ['<i>E</i><sub>g</sub> = −<i>GmM</i>/<i>r</i> → <i>r</i> = −<i>GmM</i>/<i>E</i><sub>g</sub>', `<i>r</i> = −6,674·10⁻¹¹ × ${m.t} × 5,972·10²⁴ / (${Et.t}) = ${sci(r, 3)} m`]),
          valk: [[r - RA, 'Gevraagd is de afstand tot het middelpunt, niet de hoogte.']] }; } },
    { id: 'b-M-vo', titel: 'Massa uit de ontsnappingssnelheid', gen(H) {
        const v = H.n(3.0, 40, 2), R = H.n(2.0, 9.0, 2), e = H.kies([6, 7]), Rv = R.v * 10 ** e, M = (v.v * 1e3) ** 2 * Rv / (2 * G), sig = 2;
        return { tekst: `Een exoplaneet heeft een straal van ${R.t}·10${e === 6 ? '⁶' : '⁷'} m. De ontsnappingssnelheid aan het oppervlak is ${v.t} km s⁻¹.<br>Bereken de massa van de exoplaneet.`, antw: M, dim: 'm', sig, eenheid: 'kg',
          uitleg: H.uitw([`<i>v</i> = ${v.t} km s⁻¹ = ${sci(v.v * 1e3, 2)} m s⁻¹`, `<i>R</i> = ${sci(Rv, 2)} m`, GG], '<i>M</i>', ['<i>v</i> = √(2<i>GM</i>/<i>R</i>) → <i>M</i> = <i>v</i>²<i>R</i>/(2<i>G</i>)', `<i>M</i> = (${sci(v.v * 1e3, 2)})² × ${sci(Rv, 2)} / (2 × 6,674·10⁻¹¹) = ${sci(M, 3)} kg`]),
          valk: [[2 * M, 'Deel ook door 2.'], [v.v ** 2 * Rv / (2 * G), 'Reken km s⁻¹ om naar m s⁻¹.']] }; } },
    { id: 'b-lees', titel: 'Aflezen in het (<i>E</i>,<i>r</i>)-diagram', mogNeg: true, gen(H) {
        const m = 1000, r = H.kies([10, 15, 20, 25, 30, 35, 40]), E = -G * m * ME / (r * 1e6), sig = 2;
        return { tekst: `Het diagram toont de gravitatie-energie (blauw, <i>E</i><sub>g</sub>) en de kinetische energie (oranje, <i>E</i><sub>k</sub>) van een meteoor van 1,0·10³ kg die van heel ver naar de aarde valt (zoals figuur 13.9). Wrijving is verwaarloosd.<br>Lees af hoe groot de gravitatie-energie van de meteoor is op ${r}·10⁶ m van het middelpunt van de aarde.`, fig: erFig(m), antw: E, dim: 'E', sig, eenheid: 'GJ', marge: 0.08, tekenUitleg: TEKEN,
          uitleg: H.uitw([`<i>r</i> = ${r}·10⁶ m`], '<i>E</i><sub>g</sub>', [`Lees de blauwe kromme af bij <i>r</i> = ${r}·10⁶ m: <i>E</i><sub>g</sub> ≈ ${k(E / 1e9, 1)} GJ`, `(Controle: −<i>GmM</i>/<i>r</i> = −6,674·10⁻¹¹ × 1,0·10³ × 5,972·10²⁴ / ${r}·10⁶ = ${sci(E, 3)} J)`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Redeneren met gravitatie-energie, energiebehoud en ontsnappingssnelheid.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een zware en een lichte raket worden vanaf de aarde gelanceerd.<br><b>Welke raket heeft de grootste ontsnappingssnelheid nodig?</b>', o1: ['Ze hebben dezelfde ontsnappingssnelheid', 'De zware raket', 'De lichte raket'], a1: 0,
      o2: ['In ½<i>mv</i>² = <i>GmM</i>/<i>R</i> valt de massa <i>m</i> van de raket weg', 'Een zware raket heeft meer energie nodig, dus een grotere snelheid', 'Een lichte raket wordt minder sterk aangetrokken, dus is sneller nodig', 'De ontsnappingssnelheid hangt van de brandstof af'], a2: 0,
      fb1: [null, 'De zware raket heeft wel meer energie nodig, maar niet een grotere snelheid.', 'Ook de lichte raket heeft dezelfde snelheid nodig.'], fb2: [null, 'Meer energie, maar de snelheid is gelijk: beide energieën zijn evenredig met <i>m</i>.', 'Minder kracht, maar ook minder massa: dezelfde snelheid.', 'De snelheid volgt uit √(2<i>GM</i>/<i>R</i>).'],
      uitleg: '<i>v</i> = √(2<i>GM</i>/<i>R</i>) hangt alleen af van de planeet. De zware raket heeft wel meer energie nodig.' },
    { id: 'u02', type: 'twee', v: 'Een satelliet gaat van een lage naar een hoge baan om de aarde.<br><b>Wat gebeurt er met zijn gravitatie-energie?</b>', o1: ['Die neemt toe', 'Die neemt af', 'Die blijft gelijk'], a1: 0,
      o2: ['<i>E</i><sub>g</sub> = −<i>GmM</i>/<i>r</i> wordt minder negatief als <i>r</i> groter wordt', 'De gravitatiekracht wordt kleiner, dus ook de energie', 'Bij een grotere <i>r</i> wordt <i>GmM</i>/<i>r</i> kleiner, dus de energie ook', 'De energie hangt niet van de afstand af'], a2: 0,
      fb1: [null, 'Let op het minteken: dichter bij nul is meer.', 'De afstand verandert, dus de energie ook.'], fb2: [null, 'Een kleinere kracht betekent niet een kleinere energie.', 'Let op het minteken: −<i>GmM</i>/<i>r</i> komt dichter bij nul.', '<i>r</i> staat in de formule.'],
      uitleg: 'Bij een grotere <i>r</i> is −<i>GmM</i>/<i>r</i> dichter bij nul: de gravitatie-energie neemt toe. Daarvoor moet arbeid worden verricht.' },
    { id: 'u03', type: 'twee', v: 'Een meteoor valt van heel ver weg naar de aarde. Wrijving is te verwaarlozen.<br><b>Wat geldt voor <i>E</i><sub>k</sub> + <i>E</i><sub>g</sub> onderweg?</b>', o1: ['Die is constant', 'Die neemt toe', 'Die neemt af'], a1: 0,
      o2: ['Alleen de gravitatiekracht verricht arbeid: gravitatie-energie wordt omgezet in kinetische energie', 'De meteoor krijgt steeds meer snelheid, dus meer energie', 'De gravitatie-energie neemt af, dus de totale energie ook', 'Kinetische energie gaat verloren aan warmte'], a2: 0,
      fb1: [null, 'Alleen de kinetische energie neemt toe; de gravitatie-energie neemt evenveel af.', 'Zonder wrijving gaat er geen energie verloren.'], fb2: [null, 'De gravitatie-energie neemt evenveel af als de kinetische energie toeneemt.', 'De kinetische energie neemt evenveel toe.', 'Wrijving is verwaarloosd.'],
      uitleg: 'Zonder wrijving is <i>E</i><sub>k</sub> + <i>E</i><sub>g</sub> constant (wet van behoud van energie). Komt de meteoor van heel ver in rust, dan is die som nul (figuur 13.9).' },
    { id: 'u04', type: 'twee', v: 'Voor een maanmissie is veel minder brandstof nodig om weer van de maan op te stijgen dan om van de aarde te vertrekken.<br><b>Wat is de verklaring?</b>', o1: ['De ontsnappingssnelheid van de maan is veel kleiner', 'Op de maan is geen lucht', 'De maan draait langzamer'], a1: 0,
      o2: ['De maan heeft een veel kleinere massa; de gravitatie-energie aan het oppervlak is veel minder negatief', 'Zonder lucht is er geen gravitatie', 'Op de maan wordt de raket lichter', 'De maan trekt de raket weg van zichzelf'], a2: 0,
      fb1: [null, 'Geen lucht scheelt wat, maar het hoofdeffect is de kleine ontsnappingssnelheid (2,38 km s⁻¹ tegen 11,2 km s⁻¹).', 'De draaiing is niet de oorzaak.'], fb2: [null, 'Gravitatie heeft geen lucht nodig.', 'De massa van de raket verandert niet.', 'Gravitatie trekt altijd aan.'],
      uitleg: '<i>v</i> = √(2<i>GM</i>/<i>R</i>): voor de maan 2,38 km s⁻¹, voor de aarde 11,2 km s⁻¹ (BiNaS 31). Er is dus veel minder kinetische energie nodig.' },
    { id: 'u05', type: 'twee', v: 'Een komeet beweegt in een langgerekte ellipsbaan om de zon.<br><b>Waar is de snelheid van de komeet het grootst?</b>', o1: ['In het punt het dichtst bij de zon', 'In het punt het verst van de zon', 'Overal even groot'], a1: 0,
      o2: ['De totale energie is constant; dicht bij de zon is <i>E</i><sub>g</sub> het kleinst, dus <i>E</i><sub>k</sub> het grootst', 'Ver van de zon is er minder gravitatie die afremt', 'In een ellipsbaan is de snelheid constant', 'Dicht bij de zon is de gravitatie-energie het grootst'], a2: 0,
      fb1: [null, 'Daar is de gravitatie-energie juist het grootst (minst negatief).', 'Alleen in een cirkelbaan is de snelheid constant.'], fb2: [null, 'Het gaat om de energie: ver weg heeft de komeet de meeste gravitatie-energie en dus de minste kinetische.', 'Dat geldt alleen voor een cirkelbaan.', 'Dicht bij de zon is <i>E</i><sub>g</sub> juist het meest negatief.'],
      uitleg: '<i>E</i><sub>k</sub> + <i>E</i><sub>g</sub> is constant. Dicht bij de zon is <i>E</i><sub>g</sub> het meest negatief, dus <i>E</i><sub>k</sub> en de snelheid het grootst.' },
    { id: 'u06', type: 'twee', v: 'Een raket wordt verticaal gelanceerd met een snelheid die groter is dan de ontsnappingssnelheid.<br><b>Wat gebeurt er heel ver van de aarde (zonder luchtweerstand)?</b>', o1: ['Hij heeft nog snelheid over', 'Hij staat stil', 'Hij valt terug'], a1: 0,
      o2: ['<i>E</i><sub>k</sub> + <i>E</i><sub>g</sub> is positief; op oneindig is <i>E</i><sub>g</sub> = 0, dus <i>E</i><sub>k</sub> > 0', 'Ver weg is alle energie omgezet in gravitatie-energie', 'De gravitatiekracht trekt hem altijd terug', 'De raket verliest alle energie aan warmte'], a2: 0,
      fb1: [null, 'Dat geldt bij precies de ontsnappingssnelheid.', 'Dat geldt bij een snelheid kleiner dan de ontsnappingssnelheid.'], fb2: [null, 'Op oneindig is de gravitatie-energie nul.', 'Met genoeg energie ontsnapt hij.', 'Er is geen luchtweerstand.'],
      uitleg: 'Met meer dan de ontsnappingssnelheid is de totale energie positief. Op oneindig is <i>E</i><sub>g</sub> = 0, dus houdt de raket kinetische energie over.' },
    { id: 'u07', type: 'twee', v: 'Een zwart gat is zo compact dat de ontsnappingssnelheid aan het ‘oppervlak’ groter is dan de lichtsnelheid.<br><b>Wat volgt daaruit?</b>', o1: ['Zelfs licht kan niet ontsnappen', 'Het zwarte gat zendt extra veel licht uit', 'Licht wordt sneller dan <i>c</i>'], a1: 0,
      o2: ['Niets is sneller dan het licht, dus niets kan ontsnappen', 'De gravitatie-energie is daar positief', 'De massa van het zwarte gat is nul', 'Het licht wordt omgezet in gravitatie-energie en uitgezonden'], a2: 0,
      fb1: [null, 'Er komt juist geen licht uit: vandaar ‘zwart’.', 'Niets gaat sneller dan het licht.'], fb2: [null, 'Gravitatie-energie is altijd negatief.', 'Een zwart gat heeft juist een enorme massa.', 'Er komt geen licht uit.'],
      uitleg: 'Als √(2<i>GM</i>/<i>R</i>) > <i>c</i>, kan zelfs licht niet ontsnappen. De grootste straal waarvoor dat geldt, is <i>R</i> = 2<i>GM</i>/<i>c</i>².' },
    { id: 'u08', type: 'twee', v: 'Je zet de gravitatiekracht op een massa uit tegen de afstand <i>r</i> (een (<i>F</i>,<i>r</i>)-diagram).<br><b>Wat stelt de oppervlakte onder de grafiek tussen twee afstanden voor?</b>', o1: ['De arbeid die de gravitatiekracht verricht', 'De gravitatieversnelling', 'De snelheid'], a1: 0,
      o2: ['Arbeid is kracht × verplaatsing; bij een veranderende kracht is dat de oppervlakte onder het (<i>F</i>,<i>r</i>)-diagram', 'Kracht gedeeld door afstand is een versnelling', 'Oppervlakte onder een kracht-grafiek is altijd een snelheid', 'De oppervlakte heeft geen betekenis'], a2: 0,
      fb1: [null, 'De versnelling is <i>F</i>/<i>m</i>, niet een oppervlakte.', 'Snelheid is de oppervlakte onder een (<i>a</i>,<i>t</i>)-diagram.'], fb2: [null, 'Oppervlakte is kracht × afstand, geen deling.', 'Dat geldt voor een (<i>a</i>,<i>t</i>)-diagram.', 'De oppervlakte geeft de arbeid en dus de energieverandering.'],
      uitleg: '<i>W</i> = <i>F</i>·<i>s</i>; bij een kracht die verandert met de afstand is de arbeid de oppervlakte onder het (<i>F</i>,<i>r</i>)-diagram. Die arbeid is gelijk aan de afname van de gravitatie-energie.' },
    { id: 'u09', type: 'twee', v: 'Een satelliet zakt door een klein beetje luchtweerstand langzaam naar een lagere cirkelbaan.<br><b>Wat gebeurt er met zijn baansnelheid?</b>', o1: ['Die neemt toe', 'Die neemt af', 'Die blijft gelijk'], a1: 0,
      o2: ['In een lagere cirkelbaan is <i>v</i> = √(<i>GM</i>/<i>r</i>) groter; de gravitatie-energie neemt meer af dan er aan warmte verloren gaat', 'Luchtweerstand remt altijd af, dus de snelheid neemt af', 'In een cirkelbaan is de snelheid altijd gelijk', 'De gravitatie-energie neemt toe, dus de kinetische energie af'], a2: 0,
      fb1: [null, 'Dat lijkt logisch, maar in een lagere baan is de baansnelheid groter.', 'Elke baanstraal heeft zijn eigen snelheid.'], fb2: [null, 'De luchtweerstand remt, maar de satelliet ‘valt’ naar binnen en wint meer energie dan hij verliest.', 'Een andere baanstraal geeft een andere snelheid.', 'Bij een lagere baan neemt de gravitatie-energie af.'],
      uitleg: 'Voor een cirkelbaan geldt <i>v</i> = √(<i>GM</i>/<i>r</i>): lager is sneller. De gravitatie-energie neemt af; een deel wordt warmte, de rest kinetische energie.' },
    { id: 'u10', type: 'twee', v: 'Je berekent de snelheid van een vallende meteoriet op de maan met alleen de gravitatie-energie van de maan, en vindt 2,4 km s⁻¹. De gemeten inslagsnelheid was ruim 10 keer zo groot.<br><b>Wat volgt daaruit?</b>', o1: ['De meteoriet had al veel snelheid voordat de maan hem aantrok', 'De berekening is fout, want de maan heeft geen dampkring', 'De maan heeft een veel grotere massa dan in BiNaS staat'], a1: 0,
      o2: ['De gravitatie van de maan levert maar een klein deel van de snelheid; de rest kwam bijvoorbeeld van de baan om de zon', 'Zonder dampkring is er geen gravitatie', 'Een meteoriet versnelt door de zonnewind tot zulke snelheden', 'Vallende voorwerpen gaan altijd sneller dan de ontsnappingssnelheid'], a2: 0,
      fb1: [null, 'Zonder dampkring klopt de energieberekening juist goed.', 'De massa van de maan is nauwkeurig bekend.'], fb2: [null, 'Gravitatie werkt ook zonder lucht.', 'De zonnewind is daarvoor veel te zwak.', 'Alleen als ze al snelheid hadden.'],
      uitleg: 'Vanuit rust ver weg zou de maan de meteoriet maar tot ongeveer de ontsnappingssnelheid (2,38 km s⁻¹) versnellen. De meteoriet had dus al een grote snelheid in de ruimte.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Energiebehoud met E_k + E_g: hoogte, vallen, lanceren, ontsnappen, zwart gat en het (F,r)-diagram.',
    templates: [
    { id: 'g-hoogte', titel: 'Hoogte uit de gravitatie-energie (voorbeeld 4)', steun: ['b-r'], gen(H) {
        const m = H.n(150, 2000, 3), h0 = H.kies([H.n(400, 2000, 3).v, 35786, H.n(5000, 30000, 3).v]), E = -G * m.v * ME / (RA + h0 * 1e3), Et = H.n(E, E, 3), r = -G * m.v * ME / Et.v, h = r - RA, sig = 3;
        return { tekst: `De gravitatie-energie van een satelliet met een massa van ${m.t} kg is ${Et.t} J.<br>Bereken op welke hoogte boven het aardoppervlak de satelliet zich bevindt. Gebruik BiNaS tabel 31.`, antw: h, dim: 'L', sig, eenheid: H.kies(['m', 'km']), marge: 0.03,
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>E</i><sub>g</sub> = ${Et.t} J`, '<i>M</i> = 5,972·10²⁴ kg, <i>R</i> = 6,371·10⁶ m'], '<i>h</i>', [`<i>r</i> = −<i>GmM</i>/<i>E</i><sub>g</sub> = ${sci(r, 4)} m`, `<i>h</i> = <i>r</i> − <i>R</i> = ${sci(r, 4)} − 6,371·10⁶ = ${sci(h, 3)} m`]),
          valk: [[r, 'Gevraagd is de hoogte: trek de straal van de aarde af.']] }; } },
    { id: 'g-val', titel: 'Snelheid na een val van grote hoogte', steun: ['b-Eg'], gen(H) {
        const r1 = H.kies([2, 3, 4, 5, 10]), r2 = RA + 100e3, v = Math.sqrt(2 * G * ME * (1 / r2 - 1 / (r1 * RA))), sig = 2;
        return { tekst: `Een brok ruimtepuin staat (ten opzichte van de aarde) stil op een afstand van ${r1} keer de straal van de aarde tot het middelpunt van de aarde, en valt dan recht naar de aarde.<br>Bereken de snelheid waarmee het puin de dampkring binnenkomt (op 100 km hoogte). Verwaarloos de wrijving. Gebruik BiNaS tabel 31.`, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
          uitleg: H.uitw([`<i>r</i>₁ = ${r1} × 6,371·10⁶ = ${sci(r1 * RA, 3)} m, <i>v</i>₁ = 0`, `<i>r</i>₂ = 6,371·10⁶ + 1,00·10⁵ = ${sci(r2, 4)} m`], '<i>v</i>₂', ['<i>E</i><sub>k1</sub> + <i>E</i><sub>g1</sub> = <i>E</i><sub>k2</sub> + <i>E</i><sub>g2</sub> → 0 − <i>GmM</i>/<i>r</i>₁ = ½<i>mv</i>² − <i>GmM</i>/<i>r</i>₂', `½<i>v</i>² = <i>GM</i>(1/<i>r</i>₂ − 1/<i>r</i>₁) = ${sci(G * ME * (1 / r2 - 1 / (r1 * RA)), 3)} J kg⁻¹`, `<i>v</i> = ${sci(v, 3)} m s⁻¹`]),
          valk: [[Math.sqrt(2 * G * ME / r2), 'Het puin begint niet oneindig ver weg: houd rekening met de gravitatie-energie bij <i>r</i>₁.'], [Math.sqrt(2 * 9.81 * (r1 * RA - r2)), '<i>mgh</i> geldt niet over zo’n grote afstand: <i>g</i> is niet constant.']] }; } },
    { id: 'g-omhoog', titel: 'Hoe hoog komt de raket?', steun: ['b-vo'], gen(H) {
        const n = H.kies(['Maan', 'Mars', 'Aarde', 'Mercurius']), p = P[n], vo = Math.sqrt(2 * G * p.M / p.R), v0 = H.n(0.3 * vo / 1000, 0.85 * vo / 1000, 2), v = v0.v * 1e3;
        const r = 1 / (1 / p.R - v * v / (2 * G * p.M)), h = r - p.R, sig = 2;
        return { tekst: `Een raket wordt vanaf het oppervlak van ${V.naamVan(n)} recht omhoog geschoten met een snelheid van ${v0.t} km s⁻¹. Daarna werkt alleen de gravitatiekracht (geen luchtweerstand).<br>Bereken de grootste hoogte boven het oppervlak die de raket bereikt. Gebruik BiNaS tabel 31.`, antw: h, dim: 'L', sig, eenheid: 'km',
          uitleg: H.uitw([`<i>v</i> = ${sci(v, 2)} m s⁻¹`, `<i>M</i> = ${sci(p.M, 3)} kg, <i>R</i> = ${sci(p.R, 4)} m`], '<i>h</i><sub>max</sub>', ['½<i>mv</i>² − <i>GmM</i>/<i>R</i> = 0 − <i>GmM</i>/<i>r</i> (in het hoogste punt is <i>v</i> = 0)', `1/<i>r</i> = 1/<i>R</i> − <i>v</i>²/(2<i>GM</i>) = ${sci(1 / p.R, 4)} − ${sci(v * v / (2 * G * p.M), 4)} = ${sci(1 / r, 4)} m⁻¹`, `<i>r</i> = ${sci(r, 3)} m → <i>h</i> = <i>r</i> − <i>R</i> = ${sci(h, 3)} m`]),
          valk: [[v * v / (2 * p.g), '½<i>mv</i>² = <i>mgh</i> geldt niet: <i>g</i> neemt af met de hoogte.'], [r, 'Gevraagd is de hoogte boven het oppervlak.']] }; } },
    { id: 'g-vinf', titel: 'Snelheid ver weg na de lancering', steun: ['b-vo'], gen(H) {
        const n = H.kies(['Aarde', 'Maan', 'Mars']), p = P[n], vo = Math.sqrt(2 * G * p.M / p.R), v0 = H.n(1.1 * vo / 1000, 1.8 * vo / 1000, 3), vinf = Math.sqrt((v0.v * 1e3) ** 2 - vo * vo), sig = 2;
        return { tekst: `Een ruimtesonde verlaat het oppervlak van ${V.naamVan(n)} met ${v0.t} km s⁻¹ (geen luchtweerstand, geen motor meer).<br>Bereken de snelheid die de sonde heel ver van ${V.naamVan(n)} nog over heeft. Gebruik BiNaS tabel 31.`, antw: vinf, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']), marge: 0.03,
          uitleg: H.uitw([`<i>v</i>₁ = ${v0.t} km s⁻¹`, `<i>M</i> = ${sci(p.M, 3)} kg, <i>R</i> = ${sci(p.R, 4)} m`], '<i>v</i> op oneindig', ['½<i>mv</i>₁² − <i>GmM</i>/<i>R</i> = ½<i>mv</i>∞² + 0', `<i>v</i>∞² = <i>v</i>₁² − 2<i>GM</i>/<i>R</i> = (${sci(v0.v * 1e3, 3)})² − (${sci(vo, 3)})²`, `<i>v</i>∞ = ${sci(vinf, 3)} m s⁻¹`]),
          valk: [[v0.v * 1e3 - vo, 'Je mag snelheden niet aftrekken: trek de kwadraten af (energie).']] }; } },
    { id: 'g-Ek', titel: 'Energie om van de maan te ontsnappen', steun: ['b-vo'], gen(H) {
        const n = H.kies(['Maan', 'Mars', 'Mercurius']), p = P[n], m = H.n(5.0, 20, 2), E = G * m.v * 1e3 * p.M / p.R, sig = 2;
        return { tekst: `Een ruimtevaartuig met een massa van ${m.t}·10³ kg moet vanaf het oppervlak van ${V.naamVan(n)} kunnen ontsnappen.<br>Bereken de kinetische energie die het vaartuig daarvoor minstens nodig heeft. Gebruik BiNaS tabel 31.`, antw: E, dim: 'E', sig, eenheid: H.kies(['J', 'GJ']),
          uitleg: H.uitw([`<i>m</i> = ${sci(m.v * 1e3, 2)} kg`, `<i>M</i> = ${sci(p.M, 3)} kg, <i>R</i> = ${sci(p.R, 4)} m`], '<i>E</i><sub>k</sub>', ['<i>E</i><sub>k</sub> + <i>E</i><sub>g</sub> = 0 → <i>E</i><sub>k</sub> = <i>GmM</i>/<i>R</i>', `<i>E</i><sub>k</sub> = 6,674·10⁻¹¹ × ${sci(m.v * 1e3, 2)} × ${sci(p.M, 3)} / ${sci(p.R, 4)} = ${sci(E, 3)} J`]),
          valk: [[E / 2, 'Bij ontsnappen geldt <i>E</i><sub>k</sub> = −<i>E</i><sub>g</sub> = <i>GmM</i>/<i>R</i> (zonder ½).']] }; } },
    { id: 'g-diagram', titel: 'Snelheid uit het (<i>E</i>,<i>r</i>)-diagram', steun: ['b-lees'], gen(H) {
        const m = 1000, r = H.kies([10, 15, 20, 25, 30, 35, 40]), Ek = G * m * ME / (r * 1e6), v = Math.sqrt(2 * Ek / m), sig = 2;
        return { tekst: `Het diagram toont de gravitatie-energie (blauw) en de kinetische energie (oranje) van een meteoor van 1,0·10³ kg die vanuit rust van heel ver naar de aarde valt (zoals figuur 13.9). Wrijving is verwaarloosd.<br>Bepaal met het diagram de snelheid van de meteoor op ${r}·10⁶ m van het middelpunt van de aarde.`, fig: erFig(m), antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']), marge: 0.06,
          uitleg: H.uitw([`<i>m</i> = 1,0·10³ kg`, `<i>r</i> = ${r}·10⁶ m`], '<i>v</i>', [`Aflezen (oranje kromme): <i>E</i><sub>k</sub> ≈ ${k(Ek / 1e9, 1)} GJ = ${sci(Ek, 2)} J`, `<i>E</i><sub>k</sub> = ½<i>mv</i>² → <i>v</i> = √(2<i>E</i><sub>k</sub>/<i>m</i>) = √(2 × ${sci(Ek, 2)} / 1,0·10³) = ${sci(v, 3)} m s⁻¹`]),
          valk: [[Math.sqrt(Ek / m), 'Vergeet de factor 2: <i>v</i> = √(2<i>E</i><sub>k</sub>/<i>m</i>).']] }; } },
    /* VWO-EXTRA */
    { id: 'g-zwartgat', titel: 'Grootste straal van een zwart gat', steun: ['b-vo'], gen(H) {
        const f = H.kies([H.n(3, 30, 2), H.n(1.0, 9.9, 2), H.n(1.0, 9.9, 2)]), mag = H.kies([0, 0, 6]), M = f.v * 10 ** mag * V.MZON, R = 2 * G * M / V.C ** 2, sig = 2;
        return { tekst: `Een zwart gat heeft een massa van ${f.t}${mag ? '·10⁶' : ''} keer de massa van de zon. Licht kan niet ontsnappen als de ontsnappingssnelheid √(2<i>GM</i>/<i>R</i>) groter is dan de lichtsnelheid <i>c</i>.<br>Bereken de grootste straal die het zwarte gat kan hebben. Gebruik BiNaS tabel 7A en 32C.`, antw: R, dim: 'L', sig, eenheid: mag ? H.kies(['m', 'km']) : 'km',
          uitleg: H.uitw([`<i>M</i> = ${f.t}${mag ? '·10⁶' : ''} × 1,9884·10³⁰ = ${sci(M, 3)} kg`, '<i>c</i> = 2,998·10⁸ m s⁻¹', GG], '<i>R</i>', ['√(2<i>GM</i>/<i>R</i>) = <i>c</i> → <i>R</i> = 2<i>GM</i>/<i>c</i>²', `<i>R</i> = 2 × 6,674·10⁻¹¹ × ${sci(M, 3)} / (2,998·10⁸)² = ${sci(R, 3)} m`]),
          valk: [[R / 2, 'Vergeet de factor 2 niet.'], [2 * G * M / V.C, 'Kwadrateer de lichtsnelheid.']] }; } },
    { id: 'g-Fr', titel: 'Arbeid uit het (<i>F</i>,<i>r</i>)-diagram', steun: ['b-Eg'], gen(H) {
        const r2 = H.kies([15, 20, 25, 30]), r1 = H.kies([7, 8, 10]), W = G * ME * (1 / (r1 * 1e6) - 1 / (r2 * 1e6)), v = Math.sqrt(2 * W), sig = 2;
        return { tekst: `Het diagram toont de gravitatiekracht van de aarde op een voorwerp van 1,0 kg, uitgezet tegen de afstand <i>r</i> tot het middelpunt van de aarde. De oppervlakte onder het diagram is de arbeid die de gravitatiekracht verricht.<br>Het voorwerp valt vanuit rust van <i>r</i> = ${r2}·10⁶ m naar <i>r</i> = ${r1}·10⁶ m. Bepaal met het diagram de snelheid op <i>r</i> = ${r1}·10⁶ m (geen wrijving).`, fig: frFig(), antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']), marge: 0.10,
          uitleg: H.uitw(['<i>m</i> = 1,0 kg', `van ${r2}·10⁶ m naar ${r1}·10⁶ m`], '<i>v</i>', [`Oppervlakte onder de grafiek tussen ${r1} en ${r2} (·10⁶ m) (hokjes tellen of een rechthoek/driehoek met evenveel boven als onder de grafiek): <i>W</i> ≈ ${sci(W, 2)} J`, `(Controle met <i>E</i><sub>g</sub>: <i>W</i> = <i>GmM</i>(1/<i>r</i>₁ − 1/<i>r</i>₂) = ${sci(W, 3)} J)`, `<i>W</i> = ½<i>mv</i>² → <i>v</i> = √(2<i>W</i>/<i>m</i>) = ${sci(v, 3)} m s⁻¹`]),
          valk: [[Math.sqrt(W), 'Vergeet de factor 2: <i>v</i> = √(2<i>W</i>/<i>m</i>).']] }; } },
    { id: 'g-baan-E', titel: 'Energie om naar een hogere baan te gaan', steun: ['b-Eg'], gen(H) {
        const m = H.n(200, 2000, 2), h1 = H.n(300, 800, 2), h2 = H.kies([H.n(2000, 20000, 2), { v: 35786, t: '35 786' }]), r1 = RA + h1.v * 1e3, r2 = RA + h2.v * 1e3;
        const Et = r => -0.5 * G * m.v * ME / r, dE = Et(r2) - Et(r1), sig = 2;
        return { tekst: `Een satelliet van ${m.t} kg gaat van een cirkelbaan op ${h1.t} km hoogte naar een cirkelbaan op ${h2.t} km hoogte. In een cirkelbaan geldt <i>E</i><sub>k</sub> = ½<i>mv</i>² met <i>v</i> = √(<i>GM</i>/<i>r</i>), zodat <i>E</i><sub>g</sub> = −2<i>E</i><sub>k</sub>.<br>Bereken hoeveel de totale energie (<i>E</i><sub>k</sub> + <i>E</i><sub>g</sub>) van de satelliet toeneemt. Gebruik BiNaS tabel 31.`, antw: dE, dim: 'E', sig, eenheid: H.kies(['J', 'GJ']), marge: 0.03,
          uitleg: H.uitw([`<i>r</i>₁ = ${sci(r1, 4)} m, <i>r</i>₂ = ${sci(r2, 4)} m`, `<i>m</i> = ${m.t} kg`], 'Δ<i>E</i><sub>tot</sub>', ['<i>E</i><sub>tot</sub> = <i>E</i><sub>k</sub> + <i>E</i><sub>g</sub> = ½<i>GmM</i>/<i>r</i> − <i>GmM</i>/<i>r</i> = −½<i>GmM</i>/<i>r</i>', `<i>E</i><sub>tot,1</sub> = ${sci(Et(r1), 3)} J; <i>E</i><sub>tot,2</sub> = ${sci(Et(r2), 3)} J`, `Δ<i>E</i> = ${sci(Et(r2), 3)} − (${sci(Et(r1), 3)}) = ${sci(dE, 3)} J`]),
          valk: [[2 * dE, 'Dat is alleen de verandering van <i>E</i><sub>g</sub>; de kinetische energie neemt af.']] }; } },
    { id: 'g-planetoide', titel: 'Kun je van een planetoïde springen?', steun: ['b-vo'], gen(H) {
        const R = H.n(1.5, 20, 2), rho = H.n(1500, 3500, 2), M = rho.v * 4 / 3 * Math.PI * (R.v * 1e3) ** 3, v = Math.sqrt(2 * G * M / (R.v * 1e3)), sig = 2;
        return { tekst: `Een bolvormige planetoïde heeft een straal van ${R.t} km en een dichtheid van ${rho.t} kg m⁻³ (volume <i>V</i> = ⁴⁄₃π<i>R</i>³).<br>Bereken de ontsnappingssnelheid. (Ter vergelijking: een sterke sprong geeft je zo’n 3 m s⁻¹.)`, antw: v, dim: 'v', sig, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`<i>R</i> = ${sci(R.v * 1e3, 2)} m, ρ = ${rho.t} kg m⁻³`, GG], '<i>v</i><sub>ontsnapping</sub>', [`<i>M</i> = ρ·⁴⁄₃π<i>R</i>³ = ${sci(M, 3)} kg`, `<i>v</i> = √(2<i>GM</i>/<i>R</i>) = √(2 × 6,674·10⁻¹¹ × ${sci(M, 3)} / ${sci(R.v * 1e3, 2)}) = ${H.f(v, 3)} m s⁻¹`]),
          valk: [[v / Math.sqrt(2), 'Vergeet de factor 2 onder de wortel.']] }; } }
    /* /VWO-EXTRA */
  ]}
  ]
});
})();
