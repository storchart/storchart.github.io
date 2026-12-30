/* Individueel oefenen – HAVO 4 · H4 Trillingen en golven · §4.5 Staande golven
   Bron: Polaris natuurkunde havo 4, blz. 134–141 (opgaven 46–58). Gebruikt window.H4H4 en window.V4H4 (laad h4-h4-1.js eerder).
   HAVO-niveau: zoals het boek met het patroon van knopen (K) en buiken (B): tel de halve golflengtes (snaar, twee open uiteinden)
   of de kwart golflengtes (één open uiteinde). Geen algemene formules l = n·½λ of l = (2n − 1)·¼λ; alleen grondtoon,
   eerste en tweede boventoon. Geluidssnelheid in BiNaS 15A, toonfrequenties in 15C. Snaarformule v = √(F·l/m) alleen in
   gevorderd, met de formule in de vraag (zoals opgave 53). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H4, W = K.W, NAAM = K.NAAM;
const temps = ['0', '20', '40'];
const fig = (type, n) => type === 'snaar' ? W.snaar(n) : W.buis(type, n);
const lamVan = (type, l, n) => { const d = K.deel(type, n); return d.d * l / d.k; };
const telStap = (type, n, l, eh) => { const d = K.deel(type, n);
  return type === 'half' ? `Patroon ${K.patroon(type, n)}: ${d.k} afstand${d.k > 1 ? 'en' : ''} van ¼λ → <i>l</i> = ${d.t}` : `Patroon ${K.patroon(type, n)}: ${d.k} afstand${d.k > 1 ? 'en' : ''} van ½λ (knoop–knoop of buik–buik) → <i>l</i> = ${d.t}`; };
const UIT = { snaar: 'een snaar (twee vaste uiteinden)', open: 'een buis met twee open uiteinden', half: 'een buis met één open uiteinde' };

window.OEFENSETS['h4h4-5'] = {
  titel: '§4.5 Staande golven',
  boek: 'Polaris havo 4, §4.5 (blz. 134–135)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Ontstaan van staande golven, knopen en buiken, grondtoon en boventonen, snaren en luchtkolommen.',
    items: K.neem('v4h4-5', 'theorie', ['t01', 't02', 't03', 't05', 't06', 't07', 't09', 't12', 't13', 't14', 't15', 't16']).concat([
    { id: 'h01', v: 'Hoe lang is een snaar vergeleken met de golflengte bij de grondtoon?', o: ['<i>l</i> = ½λ', '<i>l</i> = λ', '<i>l</i> = ¼λ', '<i>l</i> = 2λ'], a: 0, uitleg: 'Grondtoon: K B K, één halve golflengte. De golflengte is dus 2 × de lengte van de snaar.' },
    { id: 'h02', v: 'Hoe lang is een snaar vergeleken met de golflengte bij de eerste boventoon?', o: ['<i>l</i> = λ', '<i>l</i> = ½λ', '<i>l</i> = 1½λ', '<i>l</i> = ¾λ'], a: 0, uitleg: 'Eerste boventoon: K B K B K, twee halve golflengtes = één golflengte.' },
    { id: 'h03', v: 'Hoe lang is een buis met één open uiteinde bij de eerste boventoon?', o: ['<i>l</i> = ¾λ', '<i>l</i> = ½λ', '<i>l</i> = λ', '<i>l</i> = ¼λ'], a: 0, uitleg: 'Eerste boventoon: B K B K, drie kwart golflengtes.' },
    { id: 'h04', v: 'Wat zijn de frequenties van de boventonen van een snaar?', o: ['Hele veelvouden van de frequentie van de grondtoon', 'Altijd 2 keer zo groot als de frequentie van de grondtoon', 'Hele delen (½, ⅓, …) van de frequentie van de grondtoon', 'Willekeurige frequenties'], a: 0, uitleg: 'De frequenties van de boventonen zijn 2, 3, 4 … keer de frequentie van de grondtoon.' },
    { id: 'h05', v: 'Wat zit er bij een buis met twee open uiteinden aan beide uiteinden?', o: ['Een buik', 'Een knoop', 'Aan één kant een buik en aan de andere kant een knoop', 'Niets'], a: 0, uitleg: 'Aan een open uiteinde kan de lucht vrij trillen: een buik. Twee open uiteinden: B … B, net zo als K … K bij een snaar.' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Golflengte uit het patroon van knopen en buiken, golfsnelheid in een snaar, frequentie van een luchtkolom en lengte van een buis.',
    templates: [
    { id: 'b-snaarl', titel: 'Golflengte in een snaar', gen(H) {
        const l = H.n(0.30, 1.5, 3), n = H.int(1, 3); const lam = lamVan('snaar', l.v, n);
        return { tekst: `Een snaar van ${l.t} m trilt in de ${NAAM(n)} (zie de figuur).<br>Bereken de golflengte in de snaar.`, fig: W.snaar(n), antw: lam, dim: 'L', sig: l.s, eenheid: 'm',
          valk: [[l.v / n, 'Tussen twee knopen zit een halve golflengte, geen hele.'], [4 * l.v / n, 'Tussen een knoop en een buik zit ¼λ; tussen twee knopen ½λ.']],
          uitleg: H.uitw([`<i>l</i> = ${l.t} m, ${NAAM(n)}`], 'λ', [telStap('snaar', n), `λ = ${H.f(lam, 3)} m`]) }; } },
    K.neem('v4h4-5', 'basis', ['b-snaarv'])[0],
    { id: 'b-pijphalf', titel: 'Frequentie van een buis met één open uiteinde', gen(H) {
        const T = H.kies(temps), l = H.n(0.20, 2.0, 3), n = H.int(1, 2); const v = W.VLUCHT[T], lam = lamVan('half', l.v, n), f = v / lam;
        return { tekst: `Een buis van ${l.t} m is aan één kant open. De luchtkolom trilt in de ${NAAM(n)} (zie de figuur). De temperatuur is ${W.graden(+T)}.<br>Bereken de frequentie van de toon. Zoek de geluidssnelheid op in ${W.T15A}.`, fig: W.buis('half', n), antw: f, dim: 'f', sig: 3, eenheid: 'Hz',
          valk: [[v / lamVan('open', l.v, n), 'Tussen een buik en een knoop zit ¼λ, niet ½λ.'], [343 / lam, 'Gebruik de geluidssnelheid bij ' + W.graden(+T) + '.']],
          uitleg: H.uitw([`<i>l</i> = ${l.t} m, ${NAAM(n)}, één kant open`, `${W.T15A}: <i>v</i> = ${v} m s⁻¹ (${W.KELVIN(+T)} K)`], '<i>f</i>', [telStap('half', n), `λ = ${H.f(lam, 3)} m`, `<i>f</i> = <i>v</i>/λ = ${v} / ${H.f(lam, 3)} = ${H.f(f, 3)} Hz`]) }; } },
    { id: 'b-pijpopen', titel: 'Frequentie van een open buis', gen(H) {
        const l = H.n(0.20, 1.5, 3), n = H.int(1, 2); const v = 343, lam = lamVan('open', l.v, n), f = v / lam;
        return { tekst: `Een slang van ${l.t} m is aan beide kanten open. De lucht erin trilt in de ${NAAM(n)} (zie de figuur). De temperatuur is 20 °C.<br>Bereken de frequentie. Zoek de geluidssnelheid op in ${W.T15A}.`, fig: W.buis('open', n), antw: f, dim: 'f', sig: 3, eenheid: 'Hz',
          valk: [[v / lamVan('half', l.v, n), 'Bij twee open uiteinden zit er aan beide kanten een buik: tel halve golflengtes.']],
          uitleg: H.uitw([`<i>l</i> = ${l.t} m, ${NAAM(n)}, twee kanten open`, `${W.T15A}: <i>v</i> = 343 m s⁻¹ (293 K)`], '<i>f</i>', [telStap('open', n), `λ = ${H.f(lam, 3)} m`, `<i>f</i> = <i>v</i>/λ = 343 / ${H.f(lam, 3)} = ${H.f(f, 3)} Hz`]) }; } },
    { id: 'b-lengte', titel: 'Lengte van een buis bij een toon', gen(H) {
        const k = H.kies(['c', 'd', 'e', 'f', 'g', 'a', 'c1', 'e1', 'g1', 'a1']), type = H.kies(['half', 'open']), n = H.int(1, 2); const f = W.TOON[k], v = 343, lam = v / f, d = K.deel(type, n), l = d.k * lam / d.d;
        return { tekst: `Op een blaasinstrument met ${type === 'half' ? 'één open uiteinde' : 'twee open uiteinden'} wordt de ${W.toonNaam(k)} geblazen. Dit is de ${NAAM(n)}. De temperatuur is 20 °C.<br>Bereken de lengte van de luchtkolom. Zoek de frequentie op in ${W.T15C} en de geluidssnelheid in ${W.T15A}.`, fig: W.buis(type, n), antw: l, dim: 'L', sig: 3, eenheid: 'm',
          valk: [[type === 'half' ? n * lam / 2 : (2 * n - 1) * lam / 4, 'Kijk goed hoeveel uiteinden open zijn.']],
          uitleg: H.uitw([`${W.toonNaam(k)}: <i>f</i> = ${H.f(f, 5)} Hz (${W.T15C})`, `<i>v</i> = 343 m s⁻¹ (${W.T15A}, 293 K)`], '<i>l</i>', [`λ = <i>v</i>/<i>f</i> = 343 / ${H.f(f, 5)} = ${H.f(lam, 3)} m`, telStap(type, n), `<i>l</i> = ${H.f(l, 3)} m`]) }; } },
    { id: 'b-boven', titel: 'Frequentie van een boventoon', gen(H) {
        const type = H.kies(['snaar', 'half']), f1 = H.n(80, 500, 3), n = H.int(2, 3); const fn = type === 'snaar' ? n * f1.v : (2 * n - 1) * f1.v;
        return { tekst: `${type === 'snaar' ? 'Een snaar' : 'Een orgelpijp met één open uiteinde'} heeft een grondtoon van ${f1.t} Hz.<br>Bereken de frequentie van de ${NAAM(n)}.`, fig: fig(type, n), antw: fn, dim: 'f', sig: f1.s, eenheid: 'Hz',
          valk: type === 'snaar' ? [[(2 * n - 1) * f1.v, 'Bij een snaar verhouden de frequenties zich als 1 : 2 : 3.'], [(n - 1) * f1.v, 'De grondtoon telt ook mee: de ' + NAAM(n) + ' is de ' + n + 'e toon.']] : [[n * f1.v, 'Bij één open uiteinde verhouden de frequenties zich als 1 : 3 : 5.']],
          uitleg: H.uitw([`<i>f</i><sub>grondtoon</sub> = ${f1.t} Hz`], `<i>f</i> van de ${NAAM(n)}`, type === 'snaar'
            ? ['Grondtoon <i>l</i> = ½λ, eerste boventoon <i>l</i> = λ, tweede boventoon <i>l</i> = 1½λ', `De golflengte is ${n} keer zo klein, dus de frequentie ${n} keer zo groot (<i>v</i> blijft gelijk)`, `<i>f</i> = ${n} × ${f1.t} = ${H.f(fn, 3)} Hz`]
            : ['Grondtoon <i>l</i> = ¼λ, eerste boventoon <i>l</i> = ¾λ, tweede boventoon <i>l</i> = 1¼λ', `De golflengte is ${2 * n - 1} keer zo klein, dus de frequentie ${2 * n - 1} keer zo groot`, `<i>f</i> = ${2 * n - 1} × ${f1.t} = ${H.f(fn, 3)} Hz`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Knopen en buiken, snaar strakker spannen, temperatuur en stemming, frequentiespectrum: snaar of blaasinstrument.',
    items: K.neem('v4h4-5', 'uitleg', ['u01', 'u02', 'u03', 'u04', 'u05', 'u06', 'u07', 'u08', 'u09', 'u11',
      ['u10', { o1: ['De golflengte wordt 2, 3 … keer zo klein en de golfsnelheid blijft gelijk', 'De snaar wordt bij hogere tonen strakker, dus de golfsnelheid wordt 2, 3 … keer zo groot', 'De amplitude wordt 2, 3 … keer zo groot en daarmee ook de frequentie'], uitleg: 'Grondtoon λ = 2<i>l</i>, eerste boventoon λ = <i>l</i>, tweede boventoon λ = ⅔<i>l</i>. Met dezelfde <i>v</i> is <i>f</i> = <i>v</i>/λ dan 1, 2, 3 keer zo groot.' }],
      ]).concat([
    { id: 'h-patroon', a: 0, gen(H) {
        const type = H.kies(['snaar', 'open', 'half']), n = H.int(1, 3), goed = K.patroon(type, n);
        const kand = [];
        [['half', n], ['open', n], ['snaar', n], [type, n === 1 ? 2 : n - 1], [type, n === 3 ? 2 : n + 1], ['half', n === 1 ? 2 : 1]].forEach(([t, m]) => { const p = K.patroon(t, m); if (p !== goed && !kand.includes(p)) kand.push(p); });
        const fout = kand.slice(0, 3);
        return { mc: true, v: `Welk patroon van knopen (K) en buiken (B) hoort bij de <b>${NAAM(n)}</b> van ${UIT[type]}?`, o: [goed, ...fout],
          uitleg: `${type === 'snaar' ? 'Een snaar heeft aan beide uiteinden een knoop.' : type === 'open' ? 'Aan beide open uiteinden zit een buik.' : 'Aan het open uiteinde een buik, aan het dichte uiteinde een knoop.'} De ${NAAM(n)}: ${goed}.` }; } },
    { id: 'h-tel', a: 0, gen(H) {
        const type = H.kies(['half', 'open']), n = H.int(1, 3), d = K.deel(type, n);
        const goed = `<i>l</i> = ${d.t}`, alle = ['¼λ', '½λ', '¾λ', 'λ', '1¼λ', '1½λ', '2λ'].map(x => `<i>l</i> = ${x}`);
        const naarTekst = (k, dd) => dd === 4 ? ['¼λ', '½λ', '¾λ', 'λ', '1¼λ', '1½λ'][k - 1] : ['½λ', 'λ', '1½λ', '2λ'][k - 1];
        const g2 = `<i>l</i> = ${naarTekst(d.k, d.d)}`;
        const fout = alle.filter(x => x !== g2); const kies = []; while (kies.length < 3) { const x = H.kies(fout); if (!kies.includes(x)) kies.push(x); }
        return { mc: true, v: `Hiernaast zie je een buis met de knopen (K) en buiken (B) van een staande golf in de lucht.<br><b>Welk verband geldt tussen de lengte van de buis en de golflengte?</b>`, fig: W.buis(type, n), o: [g2, ...kies],
          uitleg: `Tussen een buik en een knoop zit ¼λ. Tel de afstanden: ${type === 'half' ? `${d.k} × ¼λ` : `${2 * n} × ¼λ = ${n} × ½λ`}, dus ${g2}.` }; } }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Klarinet, gitaarsnaar met fret en massa, temperatuur en stemming, frequentiespectrum, vlaggenlijn en orgelpijp.',
    templates: K.neem('v4h4-5', 'gevorderd', [['g-klarinet', { steun: ['b-lengte'] }], ['g-fret', { steun: ['b-snaarv'] }], ['g-snaarm', { steun: ['b-snaarv'] }], ['g-temp', { steun: ['b-pijphalf'] }], ['g-spectrum', { steun: ['b-lengte'] }], ['g-vlag', { steun: ['b-snaarv'] }]]).concat([
    { id: 'g-orgel', titel: 'Orgelpijp in een boventoon', steun: ['b-pijphalf'], gen(H) {
        const l = H.n(1.0, 4.0, 3), n = H.int(2, 3), T = H.kies(temps); const v = W.VLUCHT[T], lam = lamVan('half', l.v, n), f = v / lam;
        return { tekst: `Een orgelpijp heeft één open en één gesloten uiteinde en is ${l.t} m lang. Als je op de pijp blaast, ontstaat de ${NAAM(n)}. De temperatuur is ${W.graden(+T)}.<br>Bereken de frequentie van de toon. Zoek de geluidssnelheid op in ${W.T15A}.`, antw: f, dim: 'f', sig: 3, eenheid: 'Hz',
          valk: [[v / (4 * l.v), 'Dat is de grondtoon. Gevraagd is de ' + NAAM(n) + '.'], [v / lamVan('open', l.v, n), 'Bij één open uiteinde tel je kwart golflengtes.']],
          uitleg: H.uitw([`<i>l</i> = ${l.t} m, ${NAAM(n)}`, `${W.T15A}: <i>v</i> = ${v} m s⁻¹`], '<i>f</i>', ['Teken het patroon: begin aan het open uiteinde met een buik', telStap('half', n), `λ = ${H.f(lam, 3)} m`, `<i>f</i> = ${v} / ${H.f(lam, 3)} = ${H.f(f, 3)} Hz`]) }; } }
  ])}
  ]
};
W.schoon(window.OEFENSETS['h4h4-5']);
})();
