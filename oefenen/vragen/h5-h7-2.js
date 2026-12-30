/* Individueel oefenen – HAVO 5 · H7 Kracht en evenwicht · §7.2 Krachten optellen
   Bron: Polaris natuurkunde havo 5, blz. 42–47 (theorie blz. 42–43, opgaven 12–21).
   HAVO-niveau: optellen met de parallellogrammethode en de krachtenschaal, Pythagoras bij loodrechte krachten.
   Geen goniometrie (sin/cos/tan) en geen kop-staartmethode: die staan niet in het havo-boek.
   Passende vragen komen uit v5-h7-2.js via H5H7.neem; constructies op een rooster zijn nieuw. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H5H7, G = K.G;
const Fs = '<i>F</i><sub>som</sub>', FA = '<i>F</i><sub>A</sub>', FB = '<i>F</i><sub>B</sub>', Fz = '<i>F</i><sub>z</sub>', Fres = '<i>F</i><sub>res</sub>';
const L = (v) => Math.hypot(v[0], v[1]);
const hok = (v) => `${Math.abs(v[0])} hokjes ${v[0] < 0 ? 'naar links' : 'naar rechts'} en ${Math.abs(v[1])} hokjes ${v[1] < 0 ? 'omlaag' : 'omhoog'}`;
/* parallellogram: twee krachten A en B vanuit (0,0), stippellijnen naar de punt van de somkracht */
function para(A, B, o) {
  const S = [A[0] + B[0], A[1] + B[1]];
  return K.tek({ s: o.s || 26, rooster: true, schaal: o.schaal, pijlen: [{ x: 0, y: 0, dx: A[0], dy: A[1], lab: o.la, k: '#1c7ed6' }, { x: 0, y: 0, dx: B[0], dy: B[1], lab: o.lb, k: '#d6336c' }].concat(o.som === false ? [] : [{ x: 0, y: 0, dx: S[0], dy: S[1], lab: o.ls || Fs, k: '#333' }]).concat(o.extra || []),
    lijnen: [{ x1: A[0], y1: A[1], x2: S[0], y2: S[1], k: '#e8590c' }, { x1: B[0], y1: B[1], x2: S[0], y2: S[1], k: '#e8590c' }].concat(o.lijnen || []) });
}

window.OEFENSETS['h5h7-2'] = K.schoon({
  titel: '§7.2 Krachten optellen',
  boek: 'Polaris havo 5, §7.2 (blz. 42–43)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Somkracht, parallellogrammethode, krachtenschaal, Pythagoras bij loodrechte krachten en drie krachten in evenwicht.',
    items: K.neem('v5h7-2', 'theorie', ['t01', 't02', 't03', 't04', 't07', 't08', 't12', 't13', 't14']).concat([
    { id: 'h01', v: 'Wat is het verschil tussen de somkracht en de resulterende kracht?', o: ['De somkracht is de som van twee (of enkele) krachten; de resulterende kracht is de som van álle krachten', 'Er is geen verschil', 'De somkracht is altijd groter dan de resulterende kracht, want daar zijn de wrijvingskrachten nog niet van af', 'De resulterende kracht is de som van twee krachten; de somkracht de som van alle krachten'], a: 0, fb: [null, 'Ze zijn alleen gelijk als er maar twee krachten werken.', 'Dat hangt af van de andere krachten.', 'Precies andersom.'], uitleg: 'Bij het meisje aan twee elastieken is de somkracht van de spankrachten niet 0 N, maar de resulterende kracht wel: de zwaartekracht telt ook mee.' },
    { id: 'h02', v: 'Een kracht van 300 N is getekend als een pijl van 3,0 cm. Wat is de krachtenschaal?', o: ['1 cm ≙ 100 N', '1 cm ≙ 300 N', '1 cm ≙ 900 N', '1 cm ≙ 10 N'], a: 0, fb: [null, 'Dat is de hele kracht; deel door de lengte.', 'Delen, niet vermenigvuldigen.', 'Reken na: 300 / 3,0.'], uitleg: 'Krachtenschaal: 300 N / 3,0 cm = 100 N per cm, dus 1 cm ≙ 100 N.' },
    { id: 'h03', v: 'Hoe teken je met de parallellogrammethode de somkracht van <i>F</i><sub>A</sub> en <i>F</i><sub>B</sub>?', o: ['Lijnen evenwijdig aan beide krachten tekenen; de somkracht loopt van het aangrijpingspunt naar het snijpunt', 'De twee pijlen in elkaars verlengde achter elkaar zetten; de somkracht is de totale lengte van de twee pijlen', 'Een lijn trekken tussen de punten van de twee pijlen; de somkracht loopt van de ene punt naar de andere punt', 'De langste pijl verlengen met de kortste'], a: 0, fb: [null, 'Lengtes optellen mag alleen als de krachten dezelfde richting hebben.', 'Die lijn is de andere diagonaal: dat is niet de somkracht.', 'Dan klopt de richting niet.'], uitleg: 'Teken door de punt van <i>F</i><sub>A</sub> een lijn evenwijdig aan <i>F</i><sub>B</sub> en andersom. De diagonaal vanuit het aangrijpingspunt naar het snijpunt is <i>F</i><sub>som</sub>.' },
    { id: 'h04', v: 'Op een voorwerp in evenwicht werken drie krachten. Wat geldt voor de somkracht van twee van die krachten?', o: ['Die is even groot als de derde kracht, maar tegengesteld gericht', 'Die is gelijk aan de derde kracht, in dezelfde richting', 'Die is altijd 0 N', 'Die is twee keer zo groot als de derde kracht'], a: 0, fb: [null, 'Dan zou de resulterende kracht niet 0 N zijn.', 'Alleen de resulterende kracht van alle drie is 0 N.', 'Er is geen reden voor een factor 2.'], uitleg: 'In evenwicht is <i>F</i><sub>res</sub> = 0 N, dus de somkracht van twee krachten heft de derde precies op.' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Krachtenschaal, somkracht met Pythagoras en met een constructie.',
    templates: K.neem('v5h7-2', 'basis', ['b-pyth', 'b-schaal', 'b-rooster', 'b-meisje']).concat([
    { id: 'b-krschaal', titel: 'Krachtenschaal bepalen', gen(H) {
        const m = H.int(20, 90), Lc = H.n(2.5, 6.5, 2); const Fzv = m * G, sch = Fzv / Lc.v;
        return { tekst: `In een tekening op schaal is de zwaartekracht op een kind van ${m} kg getekend als een pijl van ${Lc.t} cm.<br>Bepaal de krachtenschaal: hoeveel newton stelt 1,0 cm voor?`, antw: sch, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[m / Lc.v, 'Reken eerst de zwaartekracht uit: <i>F</i><sub>z</sub> = <i>mg</i>.'], [Fzv * Lc.v, 'Deel de kracht door de lengte van de pijl.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `lengte pijl = ${Lc.t} cm`], 'krachtenschaal', [`${Fz} = <i>mg</i> = ${m} × 9,81 = ${H.f(Fzv, 3)} N`, `1,0 cm ≙ ${H.f(Fzv, 3)} / ${Lc.t} = ${H.f(sch, 3)} N`]) }; } },
    { id: 'b-pijl', titel: 'Lengte van een pijl', gen(H) {
        const m = H.int(15, 95), sch = H.kies([50, 100, 200, 250]); const Fzv = m * G, Lc = Fzv / sch;
        if (Lc < 1.5 || Lc > 9) return this.gen(H);
        return { tekst: `Je tekent de zwaartekracht op een voorwerp van ${m} kg met de krachtenschaal 1 cm ≙ ${sch} N.<br>Bereken hoe lang de pijl wordt.`, antw: Lc / 100, dim: 'L', sig: 2, eenheid: 'cm',
          valk: [[m / sch / 100, 'Reken eerst de zwaartekracht uit: <i>F</i><sub>z</sub> = <i>mg</i>.'], [Fzv * sch / 100, 'Deel de kracht door de krachtenschaal.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `1 cm ≙ ${sch} N`], 'lengte van de pijl', [`${Fz} = <i>mg</i> = ${m} × 9,81 = ${H.f(Fzv, 3)} N`, `lengte = ${H.f(Fzv, 3)} / ${sch} = ${H.f(Lc, 3)} cm`]) }; } },
    { id: 'b-evenw', titel: 'Hangen aan twee elastieken: massa uit de constructie', gen(H) {
        const F = H.int(20, 45) * 10, LA = H.kies([2.0, 2.5, 3.0, 4.0]), LS = H.n(LA * 1.05, LA * 1.75, 2); const sch = F / LA, Fzv = LS.v * sch, m = Fzv / G;
        return { tekst: `Een meisje hangt stil aan twee elastieken. De spankracht in elk elastiek is ${F} N en is in de tekening ${H.f(LA, 2)} cm lang. Met de parallellogrammethode is de somkracht van de twee spankrachten geconstrueerd: die is ${LS.t} cm lang.<br>Bepaal de massa van het meisje.`, antw: m, dim: 'm', sig: 2, eenheid: 'kg',
          valk: [[Fzv, 'Dat is de zwaartekracht in N. Deel nog door <i>g</i>.'], [2 * F / G, 'De elastieken staan onder een hoek: gebruik de lengte van de geconstrueerde somkracht.']],
          uitleg: H.uitw([`<i>F</i><sub>span</sub> = ${F} N ≙ ${H.f(LA, 2)} cm`, `lengte ${Fs} = ${LS.t} cm`], '<i>m</i>', [`krachtenschaal: 1,0 cm ≙ ${F}/${H.f(LA, 2)} = ${H.f(sch, 3)} N`, `${Fs} = ${LS.t} × ${H.f(sch, 3)} = ${H.f(Fzv, 3)} N`, `stilhangen: ${Fz} = ${Fs} → <i>m</i> = ${H.f(Fzv, 3)} / 9,81 = ${H.f(m, 3)} kg`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Somkracht en resulterende kracht, hoeken tussen krachten, spankrachten in touwen en elastieken.',
    items: K.neem('v5h7-2', 'uitleg', ['u01', 'u02', 'u03', 'u04', 'u05', 'u06', 'u08', 'u09']).concat([
    { id: 'h-waslijn', type: 'twee', v: 'Aan het midden van een waslijn hangt een nat laken. Je spant de waslijn strakker, zodat hij minder doorhangt.<br><b>Wordt de spankracht in de waslijn groter?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De lijn loopt vlakker: om dezelfde somkracht omhoog te leveren, zijn grotere spankrachten nodig', 'De lijn loopt vlakker: het laken drukt daardoor minder zwaar en er zijn kleinere krachten nodig', 'De somkracht van de spankrachten wordt groter, omdat een strakke lijn harder omhoog trekt', 'Een strakke lijn heeft geen spankracht nodig'], a2: 0,
      fb1: [null, 'Teken het parallellogram: bij een vlakke lijn worden de zijden veel langer.'], fb2: [null, 'De zwaartekracht op het laken verandert niet.', 'De somkracht blijft even groot als de zwaartekracht op het laken.', 'Zonder spankracht valt het laken op de grond.'],
      uitleg: 'De somkracht van de twee spankrachten is even groot als de zwaartekracht op het laken. Hoe vlakker de lijn, hoe langer de zijden van het parallellogram: de spankrachten worden groter.' },
    { id: 'h-paramotor', type: 'twee', v: 'Op het stoeltje van een paramotor werken de kracht van de propeller (horizontaal) en de kracht van de parachute (schuin omhoog). In de tekening zijn ze op schaal getekend.<br><b>Kun je de somkracht vinden door de lengtes van de twee pijlen op te tellen?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De krachten maken een hoek met elkaar: je moet het parallellogram tekenen en de diagonaal opmeten', 'Krachten zijn vectoren: die tel je altijd op door de lengtes van de pijlen bij elkaar op te tellen', 'De krachten werken elkaar gedeeltelijk tegen: je moet de lengtes van de pijlen van elkaar aftrekken', 'Je kunt de somkracht alleen met Pythagoras berekenen'], a2: 0,
      fb1: [null, 'Lengtes optellen mag alleen bij krachten in dezelfde richting.'], fb2: [null, 'Alleen bij krachten in dezelfde richting.', 'Alleen bij tegengestelde krachten.', 'Pythagoras werkt alleen als de krachten loodrecht op elkaar staan.'],
      uitleg: 'Bij krachten die een hoek met elkaar maken, construeer je de somkracht met de parallellogrammethode en bepaal je de lengte met de krachtenschaal.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Constructies op een rooster: somkracht, spankrachten en resulterende kracht met de krachtenschaal.',
    templates: [
    { id: 'g-para', titel: 'Somkracht van twee schuine krachten (rooster)', steun: ['b-rooster'], gen(H) {
        const sch = H.kies(K.SCHAAL); let A, B, S;
        do { A = [H.int(2, 6), H.int(-2, 4)]; B = [H.int(-3, 3), H.int(2, 6)]; S = [A[0] + B[0], A[1] + B[1]]; } while (A[0] * B[1] - A[1] * B[0] < 0.5 * L(A) * L(B) || A[0] * B[0] + A[1] * B[1] === 0 || S[0] === 0 || S[1] === 0 || L(S) < 4);
        const F = L(S) * sch;
        return { tekst: `In de figuur zijn ${FA} en ${FB} op een rooster getekend. Met de parallellogrammethode is de somkracht geconstrueerd.<br>Bepaal de grootte van de somkracht.`, fig: para(A, B, { schaal: `1 hokje ≙ ${sch} N`, la: FA, lb: FB }), antw: F, dim: 'F', sig: 2, eenheid: 'N', marge: 0.03,
          valk: [[(L(A) + L(B)) * sch, 'De krachten maken een hoek met elkaar: de lengtes mag je niet zomaar optellen.'], [L(S), 'Vermenigvuldig het aantal hokjes nog met de krachtenschaal.'], [(Math.abs(S[0]) + Math.abs(S[1])) * sch, 'Tel de hokjes horizontaal en verticaal en gebruik Pythagoras.']],
          uitleg: H.uitw([`1 hokje ≙ ${sch} N`, `punt van ${Fs}: ${hok(S)} vanaf het aangrijpingspunt`], Fs, [`lengte = √(${Math.abs(S[0])}² + ${Math.abs(S[1])}²) = ${H.f(L(S), 3)} hokjes`, `${Fs} = ${H.f(L(S), 3)} × ${sch} = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-lamp', titel: 'Lamp aan twee draden: spankracht', steun: ['b-krschaal'], gen(H) {
        const n = H.int(4, 6), p = H.int(2, 4), q = H.int(1, n - 1);
        const A = [-p, q], B = [p, n - q], m = H.n(0.8, 4.0, 2), Fzv = m.v * G, sch = Fzv / n, welk = H.int(0, 1), C = welk ? B : A, F = L(C) * sch;
        const fig = para(A, B, { s: 28, la: '<i>F</i><sub>span,A</sub>', lb: '<i>F</i><sub>span,B</sub>', ls: Fs, extra: [{ x: 0, y: 0, dx: 0, dy: -n, lab: Fz, k: '#2b8a3e' }],
          lijnen: [{ x1: 0, y1: 0, x2: A[0] * 1.6, y2: A[1] * 1.6, k: '#999', lab: 'draad A' }, { x1: 0, y1: 0, x2: B[0] * 1.3, y2: B[1] * 1.3, k: '#999', lab: 'draad B' }] });
        return { tekst: `Een lamp van ${m.t} kg hangt stil aan twee draden. In de figuur is de zwaartekracht ${Fz} op schaal getekend. De somkracht van de spankrachten is even groot als ${Fz} en is langs de draden ontbonden (parallellogram getekend).<br>Bepaal de spankracht in draad ${welk ? 'B' : 'A'}.`, fig, antw: F, dim: 'F', sig: 2, eenheid: 'N', marge: 0.04,
          valk: [[L(C), 'Dat is het aantal hokjes. Bepaal eerst de krachtenschaal uit de zwaartekracht.'], [Fzv / 2, 'De draden hangen schuin: de spankracht is niet de helft van de zwaartekracht.'], [L(welk ? A : B) * sch, `Dat is de spankracht in draad ${welk ? 'A' : 'B'}.`]],
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `${Fz} is ${n} hokjes lang`, `punt van <i>F</i><sub>span,${welk ? 'B' : 'A'}</sub>: ${hok(C)}`], `<i>F</i><sub>span,${welk ? 'B' : 'A'}</sub>`, [`${Fz} = <i>mg</i> = ${m.t} × 9,81 = ${H.f(Fzv, 3)} N → 1 hokje ≙ ${H.f(Fzv, 3)} / ${n} = ${H.f(sch, 3)} N`, `lengte = √(${Math.abs(C[0])}² + ${Math.abs(C[1])}²) = ${H.f(L(C), 3)} hokjes`, `<i>F</i><sub>span,${welk ? 'B' : 'A'}</sub> = ${H.f(L(C), 3)} × ${H.f(sch, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-schommel', titel: 'Schommel: resulterende kracht en versnelling (rooster)', steun: ['b-rooster'], gen(H) {
        const n = H.int(4, 6), T = [-H.int(1, 3), n + H.int(-2, 1)], R = [T[0], T[1] - n]; if (L(R) < 1) return this.gen(H);
        const m = H.int(20, 45), Fzv = m * G, sch = Fzv / n, F = L(R) * sch, a = F / m;
        const fig = K.tek({ s: 28, rooster: true, pijlen: [{ x: 0, y: 0, dx: T[0], dy: T[1], lab: '<i>F</i><sub>span</sub>', k: '#1c7ed6' }, { x: 0, y: 0, dx: 0, dy: -n, lab: Fz, k: '#2b8a3e' }, { x: 0, y: 0, dx: R[0], dy: R[1], lab: Fres, k: '#333', lx: -6 }],
          lijnen: [{ x1: T[0], y1: T[1], x2: R[0], y2: R[1], k: '#e8590c' }, { x1: 0, y1: -n, x2: R[0], y2: R[1], k: '#e8590c' }] });
        return { tekst: `Een kind (${m} kg) zit op een schommel. Op één moment werken op het kind de zwaartekracht en de spankracht van de touwen. Beide zijn op schaal getekend; met de parallellogrammethode is de resulterende kracht geconstrueerd. Verwaarloos de luchtweerstand.<br>Bepaal de versnelling van het kind op dit moment.`, fig, antw: a, dim: 'a', sig: 2, marge: 0.04,
          valk: [[F, 'Dat is de resulterende kracht. Gebruik nog <i>F</i><sub>res</sub> = <i>ma</i>.'], [L(R), 'Bepaal eerst de krachtenschaal uit de zwaartekracht.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `${Fz} is ${n} hokjes lang`, `punt van ${Fres}: ${hok(R)}`], '<i>a</i>', [`${Fz} = <i>mg</i> = ${m} × 9,81 = ${H.f(Fzv, 3)} N → 1 hokje ≙ ${H.f(sch, 3)} N`, `${Fres}: √(${Math.abs(R[0])}² + ${Math.abs(R[1])}²) = ${H.f(L(R), 3)} hokjes → ${Fres} = ${H.f(F, 3)} N`, `<i>a</i> = ${Fres}/<i>m</i> = ${H.f(F, 3)} / ${m} = ${H.f(a, 3)} m s⁻²`]) }; } },
    { id: 'g-meisje2', titel: 'Hangen aan twee elastieken: spankracht', steun: ['b-evenw'], gen(H) {
        const m = H.int(35, 60), LS = H.n(3.0, 5.0, 2), LA = H.n(LS.v * 0.6, LS.v * 0.95, 2); const Fzv = m * G, sch = Fzv / LS.v, F = LA.v * sch;
        return { tekst: `Een meisje (${m} kg) hangt stil aan twee even lange elastieken. In een tekening op schaal is de somkracht van de twee spankrachten ${LS.t} cm lang. Elke geconstrueerde spankracht is ${LA.t} cm lang.<br>Bepaal de spankracht in één elastiek.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[Fzv / 2, 'De elastieken hangen schuin: de spankracht is niet de helft van de zwaartekracht.'], [LA.v * m, 'Bepaal de krachtenschaal met de zwaartekracht in newton.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `lengte ${Fs} = ${LS.t} cm`, `lengte <i>F</i><sub>span</sub> = ${LA.t} cm`], '<i>F</i><sub>span</sub>', [`stilhangen: ${Fs} = ${Fz} = ${m} × 9,81 = ${H.f(Fzv, 3)} N`, `krachtenschaal: 1,0 cm ≙ ${H.f(Fzv, 3)} / ${LS.t} = ${H.f(sch, 3)} N`, `<i>F</i><sub>span</sub> = ${LA.t} × ${H.f(sch, 3)} = ${H.f(F, 3)} N`]) }; } }
  ]}
  ]
});
})();
