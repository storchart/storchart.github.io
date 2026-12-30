/* Individueel oefenen – VWO 4 · H4 Trillingen en golven · §4.5 Staande golven
   Bron: Polaris natuurkunde vwo 4, blz. 128–133 (opgaven 43–53). Gebruikt window.V4H4 uit v4-h4-1.js.
   BiNaS zoekt de leerling zelf op (15A geluidssnelheid, 15C toonfrequenties). De snaarformule
   v = √(F_s·l/m) staat alleen in een opgave: alleen in Rekenen – gevorderd, met de formule in de vraag. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const W = window.V4H4, V = W.V, PI2 = W.TWEEPI;
const temps = ['-20', '0', '20', '40'];
const NAAM = n => n === 1 ? 'grondtoon' : (n - 1) + 'e boventoon';
const half = (l, n) => 4 * l / (2 * n - 1), open = (l, n) => 2 * l / n;

window.OEFENSETS['v4h4-5'] = {
  titel: '§4.5 Staande golven',
  boek: 'Polaris vwo 4, §4.5 (blz. 128–129)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Ontstaan van staande golven, knopen en buiken, grondtoon en boventonen, snaren en luchtkolommen.',
    items: [
    { id: 't01', v: 'Hoe ontstaat een staande golf in een touw?', o: ['Een heengaande golf en de teruggekaatste golf beïnvloeden elkaar', 'Het touw staat stil terwijl de golf er alleen langs beweegt', 'Doordat de bron heel langzaam trilt', 'De heengaande golf stopt in het midden en blijft daar staan trillen'], a: 0, uitleg: 'De golf kaatst terug aan het uiteinde; bij bepaalde frequenties ontstaat een vast patroon: een staande golf.' },
    { id: 't02', v: 'Wat is een buik?', o: ['Een punt met maximale amplitude', 'Een punt dat helemaal niet trilt', 'Het uiteinde van de snaar', 'De bron van de golf'], a: 0, uitleg: 'Buik: maximale amplitude. Knoop: trilt niet.' },
    { id: 't03', v: 'Wat is een knoop?', o: ['Een punt dat niet trilt', 'Een punt met maximale amplitude', 'Een punt waar de golf begint', 'Een punt waar twee snaren vastzitten'], a: 0, uitleg: 'In een knoop is de amplitude nul.' },
    { id: 't04', v: 'Hoe trillen punten tussen twee opeenvolgende knopen ten opzichte van elkaar?', o: ['Allemaal met dezelfde fase', 'Met tegengestelde fase', 'Met een faseverschil van 0,25', 'Ze trillen niet'], a: 0, uitleg: 'Tussen twee knopen: in fase. Aan weerszijden van een knoop: tegengestelde fase.' },
    { id: 't05', v: 'Wat is de grondtoon van een snaar?', o: ['De staande golf met twee knopen en één buik', 'De staande golf met de meeste buiken', 'De toon met de hoogste frequentie', 'De staande golf met één knoop en twee buiken'], a: 0, uitleg: 'Grondtoon (<i>n</i> = 1): knoop–buik–knoop. Eerste boventoon (<i>n</i> = 2): twee buiken.' },
    { id: 't06', v: 'Hoe groot is de afstand tussen twee opeenvolgende knopen?', o: ['½λ', 'λ', '¼λ', '2λ'], a: 0, uitleg: 'Knoop–knoop = buik–buik = ½λ; knoop–buik = ¼λ.' },
    { id: 't07', v: 'Hoe groot is de afstand tussen een knoop en de buik ernaast?', o: ['¼λ', '½λ', 'λ', '¾λ'], a: 0, uitleg: 'Knoop–buik = ¼λ.' },
    { id: 't08', v: 'Welke formule geldt voor een snaar (twee vaste uiteinden)?', o: ['<i>l</i> = <i>n</i> · ½λ', '<i>l</i> = (2<i>n</i> − 1) · ¼λ', '<i>l</i> = <i>n</i> · λ', '<i>l</i> = <i>n</i> · ¼λ'], a: 0, uitleg: 'Aan beide uiteinden een knoop: een geheel aantal halve golflengtes.' },
    { id: 't09', v: 'Wat zit er bij een blaasinstrument aan een open uiteinde?', o: ['Een buik', 'Een knoop', 'Een verdichting', 'Niets'], a: 0, uitleg: 'Aan een open uiteinde kan de lucht vrij trillen: een buik.' },
    { id: 't10', v: 'Welke formule geldt voor een luchtkolom die aan één kant open is?', o: ['<i>l</i> = (2<i>n</i> − 1) · ¼λ', '<i>l</i> = <i>n</i> · ½λ', '<i>l</i> = <i>n</i> · ¼λ', '<i>l</i> = (2<i>n</i> + 1) · ½λ'], a: 0, uitleg: 'Eén buik (open) en één knoop (dicht): een oneven aantal kwart golflengtes.' },
    { id: 't11', v: 'Welke formule geldt voor een luchtkolom die aan twee kanten open is?', o: ['<i>l</i> = <i>n</i> · ½λ', '<i>l</i> = (2<i>n</i> − 1) · ¼λ', '<i>l</i> = <i>n</i> · ¼λ', '<i>l</i> = <i>n</i> · λ'], a: 0, uitleg: 'Aan beide uiteinden een buik; buik–buik = ½λ: dezelfde formule als bij de snaar.' },
    { id: 't12', v: 'Hoe lang is een luchtkolom die aan één kant open is bij de grondtoon?', o: ['¼λ', '½λ', 'λ', '¾λ'], a: 0, uitleg: 'Grondtoon: één buik en één knoop, <i>l</i> = ¼λ.' },
    { id: 't13', v: 'Hoe bereken je de frequentie van een toon als je de golflengte kent?', o: ['<i>f</i> = <i>v</i>/λ', '<i>f</i> = λ/<i>v</i>', '<i>f</i> = <i>v</i> · λ', '<i>f</i> = <i>l</i>/λ'], a: 0, uitleg: '<i>f</i> = <i>v</i>/λ, met bij blaasinstrumenten <i>v</i> = geluidssnelheid in lucht.' },
    { id: 't14', v: 'Waar hangt de geluidssnelheid in een blaasinstrument van af?', o: ['Van de temperatuur', 'Van de lengte van de buis', 'Van de frequentie', 'Van de amplitude'], a: 0, uitleg: 'De geluidssnelheid in lucht hangt af van de temperatuur (BiNaS 15A).' },
    { id: 't15', v: 'Bij welke twee soorten instrumenten geldt dezelfde formule voor de lengte?', o: ['Snaarinstrumenten en blaasinstrumenten met twee open uiteinden', 'Snaarinstrumenten en blaasinstrumenten met één open uiteinde', 'Alle blaasinstrumenten', 'Trommels en snaarinstrumenten'], a: 0, uitleg: 'Snaar (K…K) en open pijp (B…B): <i>l</i> = <i>n</i> · ½λ.' },
    { id: 't16', v: 'Hoeveel buiken heeft de tweede boventoon in een snaar?', o: ['3', '2', '1', '4'], a: 0, uitleg: 'Grondtoon 1 buik, 1e boventoon 2 buiken, 2e boventoon 3 buiken: <i>n</i> = aantal buiken.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Golflengte en golfsnelheid in een snaar, frequentie van een luchtkolom, lengte van een buis en frequentie van een boventoon.',
    templates: [
    { id: 'b-snaarl', titel: 'Golflengte in een snaar', gen(H) {
        const l = H.n(0.30, 1.5, 3), n = H.int(1, 4); const lam = open(l.v, n);
        return { tekst: `Een snaar van ${l.t} m trilt in de ${NAAM(n)}.<br>Bereken de golflengte in de snaar.`, fig: W.snaar(n), antw: lam, dim: 'L', sig: l.s, eenheid: 'm',
          valk: [[l.v / n, 'Tussen twee knopen zit een halve golflengte, geen hele.'], [half(l.v, n), 'Een snaar heeft twee vaste uiteinden: <i>l</i> = <i>n</i> · ½λ.']],
          uitleg: H.uitw([`<i>l</i> = ${l.t} m, <i>n</i> = ${n}`], 'λ', [`<i>l</i> = <i>n</i> · ½λ → λ = 2<i>l</i>/<i>n</i> = 2 × ${l.t} / ${n} = ${H.f(lam, 3)} m`]) }; } },
    { id: 'b-snaarv', titel: 'Golfsnelheid in een snaar', gen(H) {
        const l = H.n(0.30, 1.5, 3), f = H.n(80, 900, 3); const v = 2 * l.v * f.v;
        return { tekst: `Een snaar van ${l.t} m trilt in de grondtoon met een frequentie van ${f.t} Hz.<br>Bereken de golfsnelheid in de snaar.`, antw: v, dim: 'v', sig: Math.min(l.s, f.s), eenheid: 'm s⁻¹',
          valk: [[l.v * f.v, 'Bij de grondtoon is <i>l</i> = ½λ, dus λ = 2<i>l</i>.'], [343, 'Gebruik niet de geluidssnelheid in lucht: het gaat om de golf in de snaar.']],
          uitleg: H.uitw([`<i>l</i> = ${l.t} m, <i>f</i> = ${f.t} Hz, grondtoon`], '<i>v</i>', [`λ = 2<i>l</i> = ${H.f(2 * l.v, 3)} m`, `<i>v</i> = λ<i>f</i> = ${H.f(2 * l.v, 3)} × ${f.t} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'b-pijphalf', titel: 'Frequentie van een halfopen pijp', gen(H) {
        const T = H.kies(temps), l = H.n(0.20, 3.0, 3), n = H.int(1, 3); const v = W.VLUCHT[T], lam = half(l.v, n), f = v / lam;
        return { tekst: `Een buis van ${l.t} m is aan één kant open. De luchtkolom trilt in de ${NAAM(n)}. De temperatuur is ${W.graden(+T)}.<br>Bereken de frequentie van de toon. Zoek de geluidssnelheid op in ${W.T15A}.`, fig: W.buis('half', n), antw: f, dim: 'f', sig: 3, eenheid: 'Hz',
          valk: [[v / open(l.v, n), 'Bij één open uiteinde geldt <i>l</i> = (2<i>n</i> − 1) · ¼λ.'], [343 / lam, 'Gebruik de geluidssnelheid bij ' + W.graden(+T) + '.']],
          uitleg: H.uitw([`<i>l</i> = ${l.t} m, <i>n</i> = ${n}, één kant open`, `${W.T15A}: <i>v</i> = ${v} m s⁻¹ (${W.KELVIN(+T)} K)`], '<i>f</i>', [`<i>l</i> = (2<i>n</i> − 1) · ¼λ → λ = 4<i>l</i>/(2<i>n</i> − 1) = 4 × ${l.t} / ${2 * n - 1} = ${H.f(lam, 3)} m`, `<i>f</i> = <i>v</i>/λ = ${v} / ${H.f(lam, 3)} = ${H.f(f, 3)} Hz`]) }; } },
    { id: 'b-pijpopen', titel: 'Frequentie van een open pijp', gen(H) {
        const l = H.n(0.20, 1.5, 3), n = H.int(1, 3); const v = 343, lam = open(l.v, n), f = v / lam;
        return { tekst: `Een slang van ${l.t} m is aan beide kanten open. De lucht erin trilt in de ${NAAM(n)}. De temperatuur is 20 °C.<br>Bereken de frequentie. Zoek de geluidssnelheid op in ${W.T15A}.`, fig: W.buis('open', n), antw: f, dim: 'f', sig: 3, eenheid: 'Hz',
          valk: [[v / half(l.v, n), 'Bij twee open uiteinden geldt <i>l</i> = <i>n</i> · ½λ.']],
          uitleg: H.uitw([`<i>l</i> = ${l.t} m, <i>n</i> = ${n}, twee kanten open`, `${W.T15A}: <i>v</i> = 343 m s⁻¹ (293 K)`], '<i>f</i>', [`λ = 2<i>l</i>/<i>n</i> = ${H.f(lam, 3)} m`, `<i>f</i> = <i>v</i>/λ = 343 / ${H.f(lam, 3)} = ${H.f(f, 3)} Hz`]) }; } },
    { id: 'b-lengte', titel: 'Lengte van een buis bij een toon', gen(H) {
        const k = H.kies(['c', 'd', 'e', 'f', 'g', 'a', 'c1', 'e1', 'g1', 'a1']), type = H.kies(['half', 'open']), n = H.int(1, 3); const f = W.TOON[k], v = 343, lam = v / f, l = type === 'half' ? (2 * n - 1) * lam / 4 : n * lam / 2;
        return { tekst: `Op een blaasinstrument met ${type === 'half' ? 'één open uiteinde' : 'twee open uiteinden'} wordt de ${W.toonNaam(k)} geblazen. Dit is de ${NAAM(n)}. De temperatuur is 20 °C.<br>Bereken de lengte van de luchtkolom. Zoek de frequentie op in ${W.T15C} en de geluidssnelheid in ${W.T15A}.`, antw: l, dim: 'L', sig: 3, eenheid: 'm',
          valk: [[type === 'half' ? n * lam / 2 : (2 * n - 1) * lam / 4, 'Kijk goed hoeveel uiteinden open zijn.']],
          uitleg: H.uitw([`${W.toonNaam(k)}: <i>f</i> = ${H.f(f, 5)} Hz (${W.T15C})`, `<i>v</i> = 343 m s⁻¹ (${W.T15A}, 293 K)`, `${NAAM(n)}: <i>n</i> = ${n}`], '<i>l</i>', [`λ = <i>v</i>/<i>f</i> = 343 / ${H.f(f, 5)} = ${H.f(lam, 3)} m`, type === 'half' ? `<i>l</i> = (2<i>n</i> − 1) · ¼λ = ${2 * n - 1} × ¼ × ${H.f(lam, 3)} = ${H.f(l, 3)} m` : `<i>l</i> = <i>n</i> · ½λ = ${n} × ½ × ${H.f(lam, 3)} = ${H.f(l, 3)} m`]) }; } },
    { id: 'b-boven', titel: 'Frequentie van een boventoon', gen(H) {
        const type = H.kies(['snaar', 'half']), f1 = H.n(80, 500, 3), n = H.int(2, 4); const fn = type === 'snaar' ? n * f1.v : (2 * n - 1) * f1.v;
        return { tekst: `${type === 'snaar' ? 'Een snaar' : 'Een orgelpijp met één open uiteinde'} heeft een grondtoon van ${f1.t} Hz.<br>Bereken de frequentie van de ${NAAM(n)}.`, antw: fn, dim: 'f', sig: f1.s, eenheid: 'Hz',
          valk: type === 'snaar' ? [[(2 * n - 1) * f1.v, 'Bij een snaar verhouden de frequenties zich als 1 : 2 : 3 : …'], [(n - 1) * f1.v, 'De grondtoon is <i>n</i> = 1; de ' + NAAM(n) + ' is <i>n</i> = ' + n + '.']] : [[n * f1.v, 'Bij één open uiteinde verhouden de frequenties zich als 1 : 3 : 5 : …']],
          uitleg: H.uitw([`<i>f</i><sub>grondtoon</sub> = ${f1.t} Hz`], `<i>f</i> van de ${NAAM(n)}`, type === 'snaar' ? [`Snaar: λ = 2<i>l</i>/<i>n</i>, dus <i>f</i> = <i>n</i> · <i>f</i><sub>1</sub>`, `<i>f</i> = ${n} × ${f1.t} = ${H.f(fn, 3)} Hz`] : [`Eén open uiteinde: λ = 4<i>l</i>/(2<i>n</i> − 1), dus <i>f</i> = (2<i>n</i> − 1) · <i>f</i><sub>1</sub>`, `<i>f</i> = ${2 * n - 1} × ${f1.t} = ${H.f(fn, 3)} Hz`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Knopen en buiken, snaar strakker spannen, temperatuur en stemming, frequentiespectrum: snaar of blaasinstrument.',
    items: [
    { id: 'u01', type: 'twee', v: 'Bij een staande golf in een luchtkolom ontstaan verdichtingen en verdunningen.<br><b>Waar zitten die?</b>', o1: ['Bij de knopen', 'Bij de buiken', 'Overal even sterk'], a1: 0,
      o2: ['In een knoop staat de lucht stil, terwijl de lucht ernaast er steeds naartoe en vandaan beweegt', 'In een buik trilt de lucht het hardst, dus daar wordt de lucht ook het meest samengedrukt', 'In een open uiteinde wordt de lucht samengedrukt, doordat de buitenlucht ertegenaan duwt'], a2: 0, uitleg: 'De luchtdeeltjes aan weerszijden van een knoop bewegen in tegenfase: om de beurt naar de knoop toe (verdichting) en ervan af (verdunning).' },
    { id: 'u02', type: 'twee', v: 'Een gitarist vindt dat een snaar te laag klinkt.<br><b>Moet hij de snaar strakker of minder strak spannen?</b>', o1: ['Strakker', 'Minder strak'], a1: 0,
      o2: ['Een grotere spankracht geeft een grotere golfsnelheid; bij dezelfde λ wordt <i>f</i> = <i>v</i>/λ groter', 'Een strakkere snaar wordt langer, dus de golflengte wordt groter en <i>f</i> = <i>v</i>/λ dus ook', 'Een strakkere snaar trilt met een grotere amplitude, en bij een grotere amplitude hoort een hogere toon'], a2: 0, uitleg: '<i>v</i> = √(<i>F</i><sub>s</sub><i>l</i>/<i>m</i>): <i>F</i><sub>s</sub> groter → <i>v</i> groter → <i>f</i> hoger.' },
    { id: 'u03', type: 'twee', v: 'Je gaat in de winter met een blaasinstrument van binnen naar buiten.<br><b>Wat gebeurt er met de toon, en wat doe je eraan?</b>', o1: ['De toon wordt lager; de buis korter maken', 'De toon wordt hoger; de buis langer maken', 'De toon wordt lager; de buis langer maken', 'Er gebeurt niets'], a1: 0,
      o2: ['In kou is de geluidssnelheid kleiner; λ ligt vast door de buislengte, dus <i>f</i> = <i>v</i>/λ wordt kleiner', 'In de kou krimpt de buis, waardoor de golflengte kleiner wordt; bij gelijke <i>v</i> wordt de toon dus hoger', 'Koude lucht heeft een grotere dichtheid en trilt daardoor sneller, dus de frequentie wordt groter'], a2: 0, uitleg: 'Kleinere <i>v</i> → lagere <i>f</i>. Een kortere buis geeft een kleinere λ en dus weer de goede frequentie.' },
    { id: 'u04', type: 'twee', v: 'Je vindt bij een instrument de frequenties 262 Hz, 786 Hz, 1,31 kHz en 1,83 kHz.<br><b>Is het een snaarinstrument of een blaasinstrument met één open uiteinde?</b>', o1: ['Een blaasinstrument met één open uiteinde', 'Een snaarinstrument met twee vaste uiteinden'], a1: 0,
      o2: ['De verhouding is 1 : 3 : 5 : 7: alleen oneven veelvouden', 'De verhouding is 1 : 2 : 3 : 4', 'Hoge frequenties komen alleen bij blaasinstrumenten voor'], a2: 0, uitleg: '786/262 = 3, 1310/262 = 5, 1830/262 = 7: oneven veelvouden → één open uiteinde.' },
    { id: 'u05', a: 0, gen(H) {
        const type = H.kies(['snaar', 'half']), f1 = H.kies([100, 120, 150, 200]); const ns = type === 'snaar' ? [1, 2, 3, 4, 5, 6] : [1, 3, 5, 7, 9, 11];
        const fig = W.spectrum(ns.map((n, i) => [n * f1, [0.9, 0.6, 0.75, 0.4, 0.3, 0.2][i]]), 2400, 200);
        return { mc: true, v: 'Hiernaast zie je het frequentiespectrum van een toon.<br><b>Van welk soort instrument komt de toon?</b>', fig, o: type === 'snaar' ? ['Een snaarinstrument of een blaasinstrument met twee open uiteinden', 'Een blaasinstrument met één open uiteinde', 'Dat kun je aan een spectrum niet zien', 'Alleen een snaarinstrument, nooit een blaasinstrument'] : ['Een blaasinstrument met één open uiteinde', 'Een snaarinstrument met twee vaste uiteinden', 'Een blaasinstrument met twee open uiteinden', 'Dat kun je aan een spectrum niet zien'],
          uitleg: `De laagste frequentie is ${f1} Hz. ${type === 'snaar' ? 'De andere zijn 2, 3, 4 … keer zo groot (1 : 2 : 3): snaar of open pijp.' : 'De andere zijn 3, 5, 7 … keer zo groot (1 : 3 : 5): één open uiteinde.'}` }; } },
    { id: 'u06', type: 'twee', v: 'Het geluid van een piano bereikt je oor.<br><b>Is deze geluidsgolf in de lucht een lopende of een staande golf?</b>', o1: ['Een lopende golf', 'Een staande golf'], a1: 0,
      o2: ['De golf verplaatst zich van de piano naar je oor', 'In de snaar is het een staande golf, dus ook in de lucht', 'Geluid is altijd een staande golf'], a2: 0, uitleg: 'In de snaar staat de golf; de lucht geeft de trilling door: een lopende golf.' },
    { id: 'u07', type: 'twee', v: 'Een duimpiano heeft metalen strips die aan één kant vastzitten. Je duwt een strip naar beneden en laat hem los.<br><b>Wat zit er aan het losse uiteinde van de strip?</b>', o1: ['Een buik', 'Een knoop'], a1: 0,
      o2: ['Het losse uiteinde kan vrij trillen, net als een open uiteinde van een pijp', 'Elk uiteinde van een trillend voorwerp is een knoop, ook als het los is', 'Het losse uiteinde staat stil op het moment dat je de strip loslaat'], a2: 0, uitleg: 'Vast uiteinde: knoop. Vrij uiteinde: buik. Bij de grondtoon is de strip dus ¼λ.' },
    { id: 'u08', type: 'twee', v: 'Een vlaggenlijn tikt in de wind tegen de mast. De amplitude is halverwege het grootst en wordt naar de uiteinden kleiner.<br><b>Welke staande golf is dit?</b>', o1: ['De grondtoon', 'De eerste boventoon', 'De tweede boventoon'], a1: 0,
      o2: ['Eén buik in het midden en knopen aan de uiteinden', 'Eén knoop in het midden en buiken aan de uiteinden', 'Twee buiken met een knoop in het midden'], a2: 0, uitleg: 'Knoop–buik–knoop: grondtoon, <i>l</i> = ½λ.' },
    { id: 'u09', type: 'twee', v: 'Je knoopt de vlaggenlijn strakker vast. Het getik blijft, maar met een andere frequentie.<br><b>Wordt de frequentie groter of kleiner?</b>', o1: ['Groter', 'Kleiner'], a1: 0,
      o2: ['Strakker → grotere golfsnelheid; de golflengte blijft 2<i>l</i>, dus <i>f</i> = <i>v</i>/λ wordt groter', 'Strakker → de trillende lijn wordt veel korter → kleinere λ, dus <i>f</i> = <i>v</i>/λ wordt groter', 'Strakker → kleinere amplitude; daardoor is de lijn sneller terug en wordt <i>f</i> groter'], a2: 0, uitleg: 'Zoals bij een gitaarsnaar: strakker spannen geeft een hogere frequentie.' },
    { id: 'u10', type: 'twee', v: 'Bij een snaar verhouden de frequenties van grondtoon en boventonen zich als 1 : 2 : 3 : …<br><b>Waarom?</b>', o1: ['λ = 2<i>l</i>/<i>n</i> en <i>v</i> is voor alle tonen gelijk, dus <i>f</i> = <i>nv</i>/(2<i>l</i>)', 'De snaar wordt bij hogere tonen strakker, dus <i>v</i> wordt 2×, 3×, … zo groot', 'De amplitude is bij de boventonen 2×, 3×, … zo groot'], a1: 0,
      o2: ['De golfsnelheid in de snaar hangt niet af van de frequentie', 'Elke boventoon heeft een eigen golfsnelheid: bij een hogere <i>f</i> een grotere <i>v</i>', 'Boventonen gebruiken maar een deel van de lengte van de snaar'], a2: 0, uitleg: '<i>f</i><sub>n</sub> = <i>v</i>/λ<sub>n</sub> = <i>n</i> · <i>v</i>/(2<i>l</i>) = <i>n</i> · <i>f</i><sub>1</sub>.' },
    { id: 'u11', type: 'twee', v: 'Een klarinettist wil de laagste toon spelen.<br><b>Moet hij de gaten in de buis openen of sluiten?</b>', o1: ['Sluiten', 'Openen'], a1: 0,
      o2: ['Dan is de trillende luchtkolom het langst en de golflengte het grootst', 'Dan kan er meer lucht in de buis, en meer lucht trilt altijd langzamer', 'Open gaten maken de toon zachter en daardoor ook lager'], a2: 0, uitleg: 'Een open gat werkt als open uiteinde: de luchtkolom wordt korter en de toon hoger.' },
    { id: 'u12', a: 0, gen(H) {
        const type = H.kies(['half', 'open']), n = H.int(1, 3);
        const fig = W.buis(type, n);
        const goed = type === 'half' ? `<i>l</i> = ${2 * n - 1} · ¼λ` : `<i>l</i> = ${n} · ½λ`;
        const fout = type === 'half' ? [`<i>l</i> = ${n} · ½λ`, `<i>l</i> = ${2 * n} · ¼λ`, `<i>l</i> = ${2 * n - 1} · ½λ`] : [`<i>l</i> = ${2 * n - 1} · ¼λ`, `<i>l</i> = ${n} · λ`, `<i>l</i> = ${n + 1} · ½λ`];
        return { mc: true, v: `Hiernaast zie je een buis met de knopen (K) en buiken (B) van een staande golf in de lucht.<br><b>Welk verband geldt tussen de lengte van de buis en de golflengte?</b>`, fig, o: [goed, ...fout],
          uitleg: `Tel de afstanden: tussen K en B zit ¼λ. ${type === 'half' ? `Er zijn ${2 * n - 1} afstanden van ¼λ.` : `Er zijn ${2 * n} afstanden van ¼λ, dus ${n} halve golflengtes.`}` }; } }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Orgelpijp, klarinet, gitaarsnaar met fret en massa, temperatuur en stemming, frequentiespectrum en vlaggenlijn.',
    templates: [
    { id: 'g-orgel', titel: 'Orgelpijp in een boventoon', steun: ['b-pijphalf'], gen(H) {
        const l = H.n(1.0, 4.0, 3), n = H.int(2, 4), T = H.kies(temps); const v = W.VLUCHT[T], lam = half(l.v, n), f = v / lam;
        return { tekst: `Een orgelpijp heeft één open en één gesloten uiteinde en is ${l.t} m lang. Als je op de pijp blaast, ontstaat de ${NAAM(n)}. De temperatuur is ${W.graden(+T)}.<br>Bereken de frequentie van de toon. Zoek de geluidssnelheid op in ${W.T15A}.`, antw: f, dim: 'f', sig: 3, eenheid: 'Hz',
          valk: [[v / half(l.v, n - 1 || 1), 'De ' + NAAM(n) + ' heeft <i>n</i> = ' + n + '.'], [v / open(l.v, n), 'Bij één open uiteinde geldt <i>l</i> = (2<i>n</i> − 1) · ¼λ.']],
          uitleg: H.uitw([`<i>l</i> = ${l.t} m, ${NAAM(n)} (<i>n</i> = ${n})`, `${W.T15A}: <i>v</i> = ${v} m s⁻¹`], '<i>f</i>', [`Van gesloten naar open uiteinde: K B K … B, met ${2 * n - 1} afstanden van ¼λ`, `λ = 4<i>l</i>/${2 * n - 1} = ${H.f(lam, 3)} m`, `<i>f</i> = ${v} / ${H.f(lam, 3)} = ${H.f(f, 3)} Hz`]) }; } },
    { id: 'g-klarinet', titel: 'Klarinet: afstand tot de opening', steun: ['b-lengte'], gen(H) {
        const k = H.kies(['d1', 'e1', 'f1', 'g1', 'a1']), T = H.kies(['20', '40']); const f = W.TOON[k], v = W.VLUCHT[T], l = v / f / 4;
        return { tekst: `Je kunt een klarinet beschouwen als een blaasinstrument dat aan één kant open is. De klarinettist speelt de ${W.toonNaam(k)} als grondtoon; de luchtkolom loopt dan van het mondstuk tot de eerste open opening. De temperatuur in het instrument is ${W.graden(+T)}.<br>Bereken de afstand van het mondstuk tot de opening. Zoek de gegevens op in ${W.T15C} en ${W.T15A}.`, antw: l, dim: 'L', sig: 3, eenheid: 'cm',
          valk: [[v / f / 2, 'Bij één open uiteinde is de grondtoon ¼λ, niet ½λ.'], [343 / f / 4, 'Gebruik de geluidssnelheid bij ' + W.graden(+T) + '.']],
          uitleg: H.uitw([`${W.toonNaam(k)}: <i>f</i> = ${H.f(f, 5)} Hz`, `<i>v</i> = ${v} m s⁻¹ (${W.KELVIN(+T)} K)`], '<i>l</i>', [`λ = ${v} / ${H.f(f, 5)} = ${H.f(v / f, 3)} m`, `Grondtoon, één kant open: <i>l</i> = ¼λ = ${H.f(l, 3)} m = ${H.f(l * 100, 3)} cm`]) }; } },
    { id: 'g-fret', titel: 'Gitaarsnaar inkorten', steun: ['b-snaarv'], gen(H) {
        const l = H.n(0.60, 0.70, 3), f = H.kies([82.4, 110, 147, 196, 247, 330]), k = H.int(2, 7); const l2 = l.v * Math.pow(2, -k / 12), f2 = f * l.v / l2;
        return { tekst: `Een gitaarsnaar heeft een trillende lengte van ${H.f(l.v * 100, 3)} cm en een grondtoon van ${H.f(f, 3)} Hz. Je drukt de snaar bij een fret in, waardoor het trillende deel nog ${H.f(l2 * 100, 3)} cm lang is. De spankracht blijft gelijk.<br>Bereken de frequentie van de grondtoon die je nu hoort.`, antw: f2, dim: 'f', sig: 3, eenheid: 'Hz',
          valk: [[f * l2 / l.v, 'Een kortere snaar geeft een hógere toon: <i>f</i> is omgekeerd evenredig met <i>l</i>.']],
          uitleg: H.uitw([`<i>l</i>₁ = ${H.f(l.v * 100, 3)} cm, <i>f</i>₁ = ${H.f(f, 3)} Hz`, `<i>l</i>₂ = ${H.f(l2 * 100, 3)} cm`], '<i>f</i>₂', [`<i>v</i> = 2<i>l</i>₁<i>f</i>₁ = 2 × ${H.f(l.v, 3)} × ${H.f(f, 3)} = ${H.f(2 * l.v * f, 3)} m s⁻¹ (blijft gelijk)`, `λ₂ = 2<i>l</i>₂ = ${H.f(2 * l2, 3)} m`, `<i>f</i>₂ = <i>v</i>/λ₂ = ${H.f(f2, 3)} Hz`]) }; } },
    { id: 'g-snaarm', titel: 'Massa van een gitaarsnaar', steun: ['b-snaarv'], gen(H) {
        const l = H.n(0.60, 0.70, 3), f = H.kies([82.4, 110, 147, 196]), F = H.int(40, 80); const v = 2 * l.v * f, m = F * l.v / (v * v);
        return { tekst: `Een gitaarsnaar met een trillende lengte van ${H.f(l.v * 100, 3)} cm trilt in de grondtoon met ${H.f(f, 3)} Hz. De spankracht is ${F} N. Voor de golfsnelheid in een snaar geldt: <i>v</i> = √(<i>F</i><sub>s</sub><i>l</i>/<i>m</i>), met <i>m</i> de massa van het trillende deel van de snaar.<br>Bereken de massa van het trillende deel.`, antw: m, dim: 'm', sig: 2, eenheid: 'g',
          valk: [[F * l.v / v, 'Vergeet niet te kwadrateren: <i>m</i> = <i>F</i><sub>s</sub><i>l</i>/<i>v</i>².'], [F * l.v / (l.v * f) ** 2, 'Bij de grondtoon is λ = 2<i>l</i>.']],
          uitleg: H.uitw([`<i>l</i> = ${H.f(l.v, 3)} m, <i>f</i> = ${H.f(f, 3)} Hz, <i>F</i><sub>s</sub> = ${F} N`, '<i>v</i> = √(<i>F</i><sub>s</sub><i>l</i>/<i>m</i>)'], '<i>m</i>', [`λ = 2<i>l</i> = ${H.f(2 * l.v, 3)} m → <i>v</i> = λ<i>f</i> = ${H.f(v, 3)} m s⁻¹`, `<i>v</i>² = <i>F</i><sub>s</sub><i>l</i>/<i>m</i> → <i>m</i> = <i>F</i><sub>s</sub><i>l</i>/<i>v</i>²`, `<i>m</i> = ${F} × ${H.f(l.v, 3)} / ${H.f(v, 3)}² = ${H.f(m, 3)} kg = ${H.f(m * 1000, 3)} g`]) }; } },
    { id: 'g-temp', titel: 'Blaasinstrument bij een andere temperatuur', steun: ['b-pijphalf'], gen(H) {
        const k = H.kies(['c1', 'e1', 'g1', 'a1', 'c2']), T2 = H.kies(['-20', '0', '40']); const f1 = W.TOON[k], f2 = f1 * W.VLUCHT[T2] / 343;
        return { tekst: `Een blaasinstrument is bij 20 °C gestemd: de grondtoon is precies de ${W.toonNaam(k)}. Daarna speel je erop bij ${W.graden(+T2)}. De lengte van de buis verandert niet.<br>Bereken de frequentie van de grondtoon bij ${W.graden(+T2)}. Zoek de gegevens op in ${W.T15C} en ${W.T15A}.`, antw: f2, dim: 'f', sig: 3, eenheid: 'Hz',
          valk: [[f1 * 343 / W.VLUCHT[T2], 'De golflengte blijft gelijk: <i>f</i> is recht evenredig met <i>v</i>.'], [f1, 'De geluidssnelheid verandert met de temperatuur, dus de frequentie ook.']],
          uitleg: H.uitw([`${W.toonNaam(k)}: <i>f</i> = ${H.f(f1, 5)} Hz bij 20 °C`, `<i>v</i>(293 K) = 343 m s⁻¹, <i>v</i>(${W.KELVIN(+T2)} K) = ${W.VLUCHT[T2]} m s⁻¹`], '<i>f</i> bij ' + W.graden(+T2), ['λ ligt vast door de buislengte.', `λ = 343 / ${H.f(f1, 5)} = ${H.f(343 / f1, 3)} m`, `<i>f</i> = ${W.VLUCHT[T2]} / ${H.f(343 / f1, 3)} = ${H.f(f2, 3)} Hz`]) }; } },
    { id: 'g-spectrum', titel: 'Lengte uit een frequentiespectrum', steun: ['b-lengte'], gen(H) {
        const type = H.kies(['half', 'open']), f1 = H.kies([150, 175, 200, 225, 250]); const ns = type === 'half' ? [1, 3, 5, 7, 9] : [1, 2, 3, 4, 5, 6, 7, 8];
        const fig = W.spectrum(ns.map((n, i) => [n * f1, [0.5, 0.9, 0.7, 0.45, 0.35, 0.3, 0.2, 0.15][i]]).filter(s => s[0] <= 2400), 2400, 200);
        const l = type === 'half' ? 343 / f1 / 4 : 343 / f1 / 2;
        return { tekst: `Je onderzoekt of een saxofoon één of twee open uiteinden heeft. Je meet bij 20 °C het frequentiespectrum van één toon (hiernaast).<br>Bepaal de lengte van de trillende luchtkolom. Zoek de geluidssnelheid op in ${W.T15A}.`, fig, antw: l, dim: 'L', sig: 2, eenheid: 'cm', marge: 0.04,
          valk: [[type === 'half' ? 343 / f1 / 2 : 343 / f1 / 4, 'Bepaal eerst uit de verhouding van de frequenties hoeveel uiteinden open zijn.'], [type === 'half' ? 343 / (3 * f1) / 4 : 343 / (2 * f1) / 2, 'De grondtoon is de laagste frequentie in het spectrum, niet de sterkste.']],
          uitleg: H.uitw(['frequentiespectrum', '<i>v</i> = 343 m s⁻¹'], '<i>l</i>', [`Laagste frequentie (grondtoon): ${f1} Hz; de andere zijn ${type === 'half' ? '3, 5, 7 …' : '2, 3, 4 …'} keer zo groot`, type === 'half' ? '1 : 3 : 5 → één open uiteinde, grondtoon <i>l</i> = ¼λ' : '1 : 2 : 3 → twee open uiteinden, grondtoon <i>l</i> = ½λ', `λ = 343 / ${f1} = ${H.f(343 / f1, 3)} m`, `<i>l</i> = ${H.f(l, 3)} m = ${H.f(l * 100, 3)} cm`]) }; } },
    /* VWO-EXTRA */
    { id: 'g-vlag', titel: 'Vlaggenlijn', steun: ['b-snaarv'], gen(H) {
        const l = H.n(6.0, 12, 2), f = H.n(1.5, 4.0, 2); const v = 2 * l.v * f.v;
        return { tekst: `Een vlaggenlijn tikt in de wind tegen de mast. De lijn is beneden aan een kikker en boven aan een katrol vastgemaakt; de afstand is ${l.t} m. De amplitude is halverwege het grootst. Je hoort ${f.t} tikken per seconde. De lijn tikt tegen de mast als hij in de uiterste stand aan de kant van de mast is.<br>Bereken de golfsnelheid in de lijn.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[l.v * f.v, 'Grondtoon: <i>l</i> = ½λ, dus λ = 2<i>l</i>.'], [l.v * f.v * 4, 'Eén tik per trilling: de frequentie is gelijk aan het aantal tikken per seconde.']],
          uitleg: H.uitw([`<i>l</i> = ${l.t} m, <i>f</i> = ${f.t} Hz`], '<i>v</i>', ['Grootste amplitude halverwege: grondtoon, <i>l</i> = ½λ', `λ = 2 × ${l.t} = ${H.f(2 * l.v, 3)} m`, `<i>v</i> = λ<i>f</i> = ${H.f(2 * l.v, 3)} × ${f.t} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-staandv', titel: 'Snelheid van een buik', steun: ['b-snaarl'], gen(H) {
        const f = H.kies([50, 60, 75, 100]), A = H.n(1.0, 4.0, 2), n = H.int(2, 4);
        const v = PI2 * A.v / 100 * f;
        return { tekst: `Een koord trilt in de ${NAAM(n)} met een frequentie van ${f} Hz. De afstand tussen de twee uiterste standen van een buik is ${H.f(2 * A.v, 2)} cm.<br>Bereken de maximale snelheid van een punt in een buik.`, fig: W.snaar(n, { geenLetters: true }), antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[PI2 * 2 * A.v / 100 * f, 'De amplitude is de helft van de afstand tussen de uiterste standen.']],
          uitleg: H.uitw([`<i>f</i> = ${f} Hz`, `uiterste standen ${H.f(2 * A.v, 2)} cm uit elkaar`], '<i>v</i><sub>max</sub>', [`<i>A</i> = ${H.f(2 * A.v, 2)} / 2 = ${A.t} cm`, `<i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i> = 2π × ${H.f(A.v / 100, 2)} × ${f} = ${H.f(v, 3)} m s⁻¹`]) }; } }
    /* /VWO-EXTRA */
  ]}
  ]
};
W.schoon(window.OEFENSETS['v4h4-5']);
})();
