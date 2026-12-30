/* Individueel oefenen – VWO 4 · H1 Beweging · §1.3 Plaats-tijddiagram
   Bron: Polaris natuurkunde vwo 4, blz. 20–21 (opgaven 22–29). Gebruikt window.V4H1 uit v4-h1-1.js.
   Op een scherm kan de leerling geen raaklijn tekenen: de raaklijn staat in de figuur (stippellijn); de leerling bepaalt de steilheid. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V4H1;
const pt = (H, p) => `(${H.f(p[0], 2)} s; ${H.f(p[1], 2)} m)`;
/* raaklijn-uitwerking: twee punten op de raaklijn en de helling */
const raakBer = (H, seg, ex, ey, ux, uy, f) => {
  const dx = seg[1][1] - seg[0][1], dt = seg[1][0] - seg[0][0];
  return [`Kies twee punten ver uit elkaar op de raaklijn, bijv. (${H.f(seg[0][0], 2)} ${ux}; ${H.f(seg[0][1], 2)} ${uy}) en (${H.f(seg[1][0], 2)} ${ux}; ${H.f(seg[1][1], 2)} ${uy})`,
    `${ex} = ${H.f(dx, 3)} ${uy}, ${ey} = ${H.f(dt, 3)} ${ux}`];
};

window.OEFENSETS['v4h1-3'] = {
  titel: '§1.3 Plaats-tijddiagram',
  boek: 'Polaris vwo 4, §1.3 (blz. 20–21)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Helling van een (x,t)-diagram, snelheid op een tijdstip met de raaklijn, afgeleide.',
    items: [
    { id: 't01', v: 'Wat stelt de helling (steilheid) van de grafiek in een (<i>x</i>,<i>t</i>)-diagram voor?', o: ['De snelheid', 'De versnelling', 'De afgelegde afstand', 'De tijd'], a: 0, uitleg: 'Helling = Δ<i>x</i>/Δ<i>t</i> = snelheid.' },
    { id: 't02', v: 'Hoe bepaal je de snelheid uit het (<i>x</i>,<i>t</i>)-diagram van een eenparige beweging?', o: ['Δ<i>x</i> delen door Δ<i>t</i>', 'Δ<i>t</i> delen door Δ<i>x</i>', 'De oppervlakte onder de grafiek bepalen', '<i>x</i> aflezen op het eindtijdstip'], a: 0, uitleg: 'Bij een rechte lijn is de helling overal gelijk: <i>v</i> = Δ<i>x</i>/Δ<i>t</i> (figuur 1.8).' },
    { id: 't03', v: 'Waarom is bij een eenparige beweging de snelheid op elk tijdstip gelijk?', o: ['De helling van de (<i>x</i>,<i>t</i>)-grafiek is overal even groot', 'De grafiek begint in de oorsprong van het (<i>x</i>,<i>t</i>)-diagram', 'De (<i>x</i>,<i>t</i>)-grafiek is overal horizontaal', 'De tijd loopt gelijkmatig'], a: 0, uitleg: 'Een rechte lijn heeft overal dezelfde helling.' },
    { id: 't04', v: 'Hoe bepaal je de snelheid op een tijdstip bij een niet-eenparige beweging?', o: ['Met de helling van de raaklijn op dat tijdstip', 'Met de helling van de lijn vanaf de oorsprong', 'Door <i>x</i> te delen door <i>t</i>', 'Door de oppervlakte onder de grafiek te bepalen'], a: 0, fb: [null, 'Dat geeft de gemiddelde snelheid vanaf <i>t</i> = 0.', 'Dat geeft ook een gemiddelde snelheid.', 'Onder een (<i>x</i>,<i>t</i>)-grafiek betekent de oppervlakte niets.'], uitleg: '<i>v</i> = (Δ<i>x</i>/Δ<i>t</i>)<sub>raaklijn</sub>.' },
    { id: 't05', v: 'Wat is een raaklijn?', o: ['Een rechte lijn die de grafiek in één punt raakt en daar dezelfde helling heeft', 'Een rechte lijn door twee punten van de grafiek, die samen de helling bepalen', 'Een horizontale lijn door het hoogste punt van de grafiek', 'Een lijn door de oorsprong en een punt van de grafiek'], a: 0, uitleg: 'Maak je het interval rond een tijdstip steeds kleiner, dan wordt de lijn door de twee punten de raaklijn op dat tijdstip.' },
    { id: 't06', v: 'Je kiest twee punten op de raaklijn om de helling te bepalen. Welke punten kies je?', o: ['Twee punten die zo ver mogelijk uit elkaar liggen', 'Twee punten vlak bij het raakpunt', 'Het raakpunt en de oorsprong', 'Twee punten op de grafiek zelf, aan weerszijden van het raakpunt'], a: 0, uitleg: 'Ver uit elkaar en makkelijk af te lezen: dan is de bepaling het nauwkeurigst.' },
    { id: 't07', v: 'Met welke formule bereken je de snelheid op een tijdstip?', o: ['<i>v</i> = (Δ<i>x</i>/Δ<i>t</i>)<sub>raaklijn</sub>', '<i>v</i> = <i>x</i>/<i>t</i>', '<i>v</i> = (<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2', '<i>v</i> = Δ<i>v</i>/Δ<i>t</i>'], a: 0, uitleg: 'Δ<i>x</i> en Δ<i>t</i> tussen twee gekozen punten op de raaklijn.' },
    { id: 't08', v: 'Hoe heet het bepalen van de helling van de raaklijn in de wiskunde?', o: ['Het bepalen van de afgeleide', 'Het bepalen van de integraal', 'Het bepalen van het gemiddelde', 'Het bepalen van het snijpunt'], a: 0, uitleg: 'De snelheid is de afgeleide van de plaats naar de tijd: <i>v</i> = d<i>x</i>/d<i>t</i>.' },
    { id: 't09', v: 'Hoe noteer je ‘de snelheid is de afgeleide van de plaats naar de tijd’?', o: ['<i>v</i> = d<i>x</i>/d<i>t</i>', '<i>v</i> = d<i>t</i>/d<i>x</i>', '<i>x</i> = d<i>v</i>/d<i>t</i>', '<i>v</i> = <i>x</i>·<i>t</i>'], a: 0, uitleg: '<i>v</i> = d<i>x</i>/d<i>t</i>.' },
    { id: 't10', v: 'De raaklijn aan een (<i>x</i>,<i>t</i>)-grafiek is op een tijdstip horizontaal. Wat weet je dan?', o: ['De snelheid is op dat tijdstip 0', 'De plaats is op dat tijdstip 0', 'De snelheid is daar het grootst', 'Het voorwerp versnelt daar het meest'], a: 0, uitleg: 'Horizontaal = helling 0 = <i>v</i> = 0 (bijvoorbeeld in het hoogste punt van een bal).' },
    { id: 't11', v: 'De raaklijn aan een (<i>x</i>,<i>t</i>)-grafiek daalt. Wat weet je van de snelheid?', o: ['Die is negatief: het voorwerp beweegt naar achteren of omlaag', 'Die neemt af: het voorwerp beweegt steeds langzamer vooruit', 'Die is 0', 'Die is positief maar klein'], a: 0, uitleg: 'Dalende raaklijn = negatieve helling = negatieve snelheid.' },
    { id: 't12', v: 'Hoe bepaal je de gemiddelde snelheid tussen twee tijdstippen uit een kromme (<i>x</i>,<i>t</i>)-grafiek?', o: ['Δ<i>x</i> tussen de twee punten van de grafiek delen door Δ<i>t</i>', 'De raaklijn tekenen op het middelste tijdstip', 'De twee snelheden op de tijdstippen optellen en delen door 2', 'De oppervlakte onder de grafiek delen door de tijd'], a: 0, uitleg: 'Gemiddelde snelheid = Δ<i>x</i>/Δ<i>t</i> tussen twee punten van de grafiek: de helling van de lijn tussen die punten.' },
    { id: 't13', v: 'Wat gebeurt er met de gemiddelde snelheid in een klein interval rond <i>t</i> = 12 s als je het interval nog kleiner maakt?', o: ['Die komt steeds dichter bij de snelheid op <i>t</i> = 12 s', 'Die wordt steeds groter, want je deelt door een kleinere tijd', 'Die wordt 0, want de verplaatsing wordt 0', 'Die blijft precies gelijk'], a: 0, uitleg: 'Nadert het interval nul, dan krijg je de raaklijn en de snelheid op dat tijdstip (figuur 1.9 en 1.10).' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Snelheid uit de helling van een rechte lijn of van een getekende raaklijn, gemiddelde snelheid tussen twee punten.',
    templates: [
    { id: 'b-helling', titel: 'Snelheid uit een rechte lijn in een (x,t)-diagram', gen(H) {
        const tb = H.kies([4, 5, 6]), xb = H.int(8, 30) * 5, xe = H.int(0, 30) * 5; const kn = [[0, 0], [tb, xb], [12, xe]];
        const deel = H.kies([1, 2]); const [p1, p2] = [kn[deel - 1], kn[deel]]; const v = (p2[1] - p1[1]) / (p2[0] - p1[0]);
        if (Math.abs(v) < 2 || Math.abs(xe - xb) < 20) return this.gen(H);
        const fig = V.diagram({ x: { max: 12, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 160, stap: 5, elke: 4, lab: 'x (m)' }, lijnen: [kn] });
        return { tekst: `Het diagram geeft de plaats van een auto op een parkeerterrein.<br>Bepaal de snelheid tussen <i>t</i> = ${p1[0]} s en <i>t</i> = ${p2[0]} s.${v < 0 ? ' Let op het teken.' : ''}`, fig, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.03,
          valk: [[-v, 'Let op het teken: Δ<i>x</i> = <i>x</i>₂ − <i>x</i>₁.'], [p2[1] / p2[0], 'Je hebt <i>x</i>/<i>t</i> genomen. Gebruik Δ<i>x</i>/Δ<i>t</i>.']],
          uitleg: H.uitw([`(${p1[0]} s; ${p1[1]} m) en (${p2[0]} s; ${p2[1]} m)`], '<i>v</i>', [`Δ<i>x</i> = ${p2[1]} − ${p1[1]} = ${p2[1] - p1[1]} m; Δ<i>t</i> = ${p2[0] - p1[0]} s`, `<i>v</i> = Δ<i>x</i>/Δ<i>t</i> = ${p2[1] - p1[1]} / ${p2[0] - p1[0]} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'b-raak', titel: 'Snelheid met een getekende raaklijn', gen(H) {
        const c = H.kies([0.6, 0.8, 1.0, 1.2]), t0 = H.int(3, 8); const f = t => c * t * t; const ymax = 120;
        const r = V.raak(f, t0, { x: [0, 10], y: [0, ymax] });
        const fig = V.diagram({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: ymax, stap: 5, elke: 4, lab: 'x (m)' }, lijnen: [V.kromme(f, 0, 10)], raak: r.seg, punten: [[t0, f(t0)]] });
        return { tekst: `Het diagram geeft de plaats van een optrekkende auto. De raaklijn op <i>t</i> = ${t0} s is getekend (stippellijn).<br>Bepaal de snelheid op <i>t</i> = ${t0} s.`, fig, antw: r.v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.07,
          valk: [[f(t0) / t0, 'Dat is de gemiddelde snelheid vanaf <i>t</i> = 0. Gebruik de helling van de raaklijn.']],
          uitleg: H.uitw([`raaklijn op <i>t</i> = ${t0} s`], '<i>v</i> op <i>t</i> = ' + t0 + ' s', [...raakBer(H, r.seg, 'Δ<i>x</i>', 'Δ<i>t</i>', 's', 'm'), `<i>v</i> = (Δ<i>x</i>/Δ<i>t</i>)<sub>raaklijn</sub> = ${H.f(r.v, 3)} m s⁻¹`, '<span class="let">Aflezen: je antwoord mag 7% afwijken.</span>']) }; } },
    { id: 'b-koorde', titel: 'Gemiddelde snelheid tussen twee punten van een kromme', gen(H) {
        const c = H.kies([0.5, 1.0]), t1 = H.int(1, 5), t2 = t1 + H.int(2, 5); const f = t => c * t * t; const v = (f(t2) - f(t1)) / (t2 - t1);
        if (t2 > 10) return this.gen(H);
        const fig = V.diagram({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 100 * c + 5 * c, stap: c === 1 ? 5 : 2.5, elke: 4, lab: 'x (m)' }, lijnen: [V.kromme(f, 0, 10)], punten: [[t1, f(t1), 'P'], [t2, f(t2), 'Q']] });
        return { tekst: `Het diagram geeft de plaats van een vallend balletje in een buis.<br>Bepaal de gemiddelde snelheid tussen punt P (<i>t</i> = ${t1} s) en punt Q (<i>t</i> = ${t2} s).`, fig, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.05,
          valk: [[f(t2) / t2, 'Dat is de gemiddelde snelheid vanaf <i>t</i> = 0. Neem Δ<i>x</i> en Δ<i>t</i> tussen P en Q.']],
          uitleg: H.uitw([`P: <i>t</i>₁ = ${t1} s, Q: <i>t</i>₂ = ${t2} s`], '<i>v</i><sub>gem</sub>', [`Aflezen: <i>x</i>₁ = ${H.f(f(t1), 3)} m, <i>x</i>₂ = ${H.f(f(t2), 3)} m`, `<i>v</i><sub>gem</sub> = (${H.f(f(t2), 3)} − ${H.f(f(t1), 3)}) / (${t2} − ${t1}) = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'b-cm', titel: 'Slinger: snelheid met raaklijn (cm → m)', gen(H) {
        const A = H.kies([8, 10, 12]), T = H.kies([2.0, 2.4, 3.0]), t0 = H.kies([0, 0.1, 0.2]) * T; const f = t => A * Math.sin(2 * Math.PI * t / T);
        const r = V.raak(f, t0, { x: [0, 2 * T], y: [-15, 15] });
        const fig = V.diagram({ x: { max: 2 * T, stap: 0.1, elke: 5, lab: 't (s)' }, y: { min: -15, max: 15, stap: 1, elke: 5, lab: 'x (cm)' }, lijnen: [V.kromme(f, 0, 2 * T, 160)], raak: r.seg, punten: [[t0, f(t0)]] });
        return { tekst: `Het diagram geeft de uitwijking van een slinger. De raaklijn op <i>t</i> = ${H.f(t0, 2)} s is getekend.<br>Bepaal de snelheid van de slinger op dat moment in m s⁻¹.`, fig, antw: r.v / 100, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.08,
          valk: [[r.v, 'Reken cm om naar m: deel door 100.']],
          uitleg: H.uitw([`raaklijn op <i>t</i> = ${H.f(t0, 2)} s`], '<i>v</i> in m s⁻¹', [...raakBer(H, r.seg, 'Δ<i>x</i>', 'Δ<i>t</i>', 's', 'cm'), `<i>v</i> = ${H.f(r.v, 3)} cm s⁻¹ = ${H.f(r.v / 100, 3)} m s⁻¹`, '<span class="let">Aflezen: je antwoord mag 8% afwijken.</span>']) }; } },
    { id: 'b-kmh', titel: 'Snelheid in km h⁻¹ uit een (x,t)-diagram in km en min', gen(H) {
        const tb = H.kies([10, 15, 20, 25]), xb = H.int(4, 20) * 2; const v = xb / (tb / 60);
        if (v > 140 || v < 20) return this.gen(H);
        const fig = V.diagram({ x: { max: 30, stap: 1, elke: 5, lab: 't (min)' }, y: { max: 50, stap: 2, elke: 5, lab: 'x (km)' }, lijnen: [[[0, 0], [tb, xb], [30, xb]]] });
        return { tekst: `Het diagram geeft de plaats van een auto.<br>Bepaal de snelheid van de auto in de eerste ${tb} minuten in km h⁻¹.`, fig, antw: v / 3.6, dim: 'v', sig: 2, eenheid: 'km h⁻¹', marge: 0.03,
          valk: [[xb / tb / 3.6, 'Je hebt gedeeld door minuten. Reken de tijd om naar uren.']],
          uitleg: H.uitw([`Δ<i>x</i> = ${xb} km`, `Δ<i>t</i> = ${tb} min = ${H.f(tb / 60, 3)} h`], '<i>v</i> in km h⁻¹', [`<i>v</i> = Δ<i>x</i>/Δ<i>t</i> = ${xb} / ${H.f(tb / 60, 3)} = ${H.f(v, 3)} km h⁻¹`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Waar is de snelheid het grootst, nul of negatief? Raaklijn of lijn tussen twee punten?',
    items: [
    { id: 'u01', gen(H) {
        const f = t => 4 + 3 * Math.sin(t * 0.9) + 0.35 * t; const pts = H.kies([[1.0, 3.6, 5.4, 8.0], [0.4, 2.6, 4.5, 7.2], [1.8, 3.2, 6.0, 8.6]]);
        const vs = pts.map(t => (f(t + 1e-4) - f(t - 1e-4)) / 2e-4); const best = vs.indexOf(Math.max(...vs));
        const L = ['A', 'B', 'C', 'D'];
        const fig = V.diagram({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 12, stap: 0.5, elke: 4, lab: 'x (m)' }, lijnen: [V.kromme(f, 0, 10)], punten: pts.map((t, i) => [t, f(t), L[i]]) });
        return { mc: true, v: 'Het (<i>x</i>,<i>t</i>)-diagram hoort bij een persoon die heen en weer loopt.<br><b>In welk punt is de snelheid (naar voren) het grootst?</b>', fig, o: [L[best], ...L.filter((q, i) => i !== best)],
          uitleg: 'De snelheid is het grootst waar de raaklijn het steilst stijgt. Het hoogste punt is niet het snelste punt: daar is de raaklijn horizontaal.' }; } },
    { id: 'u02', gen(H) {
        const f = t => 6 + 4 * Math.sin(t * 0.8); const kand = [[0.8, 2.0, 4.6, 7.5], [1.2, 2.2, 3.6, 8.5], [0.5, 1.6, 5.2, 9.0]]; const pts = H.kies(kand);
        const vs = pts.map(t => 0.8 * 4 * Math.cos(t * 0.8)); const neg = vs.map((v, i) => v < -0.3 ? i : -1).filter(i => i >= 0);
        if (neg.length !== 1) return this.gen(H);
        const L = ['A', 'B', 'C', 'D'];
        const fig = V.diagram({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 12, stap: 0.5, elke: 4, lab: 'x (m)' }, lijnen: [V.kromme(f, 0, 10)], punten: pts.map((t, i) => [t, f(t), L[i]]) });
        return { mc: true, v: 'Het (<i>x</i>,<i>t</i>)-diagram hoort bij een schommel (<i>x</i> = plaats langs de grond).<br><b>In welk punt is de snelheid negatief?</b>', fig, o: [L[neg[0]], ...L.filter((q, i) => i !== neg[0])],
          uitleg: 'Negatieve snelheid: de grafiek daalt (de raaklijn heeft een negatieve helling). Een lage plaats betekent nog geen negatieve snelheid.' }; } },
    { id: 'u03', type: 'twee', v: 'Een slinger zwaait heen en weer tussen <i>x</i> = −10 cm en <i>x</i> = +10 cm.<br><b>Waar is de snelheid van de slinger het grootst?</b>', o1: ['Bij <i>x</i> = 0 (de evenwichtsstand)', 'Bij <i>x</i> = +10 cm (de uiterste stand)', 'Overal even groot'], a1: 0,
      o2: ['Daar is de helling van het (<i>x</i>,<i>t</i>)-diagram het grootst', 'Daar is de uitwijking van de slinger het grootst', 'Een slinger heeft de hele tijd dezelfde constante snelheid'], a2: 0,
      fb1: [null, 'Daar keert de slinger om: de raaklijn is horizontaal en <i>v</i> = 0.'], uitleg: 'In de uiterste standen is <i>v</i> = 0 (horizontale raaklijn); in de evenwichtsstand is de raaklijn het steilst.' },
    { id: 'u04', type: 'twee', v: 'Een leerling bepaalt de snelheid op <i>t</i> = 4,0 s door <i>x</i> op dat tijdstip af te lezen en te delen door 4,0 s.<br><b>Is dat juist?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Zo vind je de gemiddelde snelheid vanaf <i>t</i> = 0; voor de snelheid op een tijdstip heb je de raaklijn nodig', 'Alleen als de grafiek horizontaal is; in alle andere gevallen moet je delen door de hele tijd', 'Ja, want <i>v</i> = <i>x</i>/<i>t</i> geldt op elk tijdstip, ook bij een kromme grafiek'], a2: 0, uitleg: 'Alleen bij een eenparige beweging die op <i>x</i> = 0 begint, geeft dat dezelfde uitkomst. Gebruik (Δ<i>x</i>/Δ<i>t</i>)<sub>raaklijn</sub>.' },
    { id: 'u05', type: 'twee', v: 'Je bepaalt de helling van een raaklijn.<br><b>Kies je de twee afleespunten dicht bij het raakpunt of ver uit elkaar?</b>', o1: ['Ver uit elkaar', 'Dicht bij het raakpunt'], a1: 0,
      o2: ['Een kleine afleesfout heeft dan minder invloed op Δ<i>x</i>/Δ<i>t</i>', 'Dicht bij het raakpunt is de raaklijn het steilst', 'De raaklijn klopt alleen bij het raakpunt'], a2: 0, uitleg: 'Bij grote Δ<i>x</i> en Δ<i>t</i> maakt een afleesfout van een halve millimeter weinig uit.' },
    { id: 'u06', type: 'twee', v: 'In het (<i>x</i>,<i>t</i>)-diagram van een bal die wordt opgegooid, is de raaklijn op <i>t</i> = 0,80 s horizontaal.<br><b>Wat gebeurt er op dat moment?</b>', o1: ['De bal is in zijn hoogste punt', 'De bal raakt de grond', 'De bal heeft zijn grootste snelheid'], a1: 0,
      o2: ['Horizontale raaklijn: <i>v</i> = 0, de bal keert om', 'Horizontale raaklijn: de versnelling is 0', 'Horizontale raaklijn: de plaats is 0'], a2: 0, uitleg: 'Helling 0 → <i>v</i> = 0. De bal staat even stil in zijn hoogste punt.' },
    { id: 'u07', type: 'twee', v: 'Op een roeimachine meet een sensor de plaats van het zitje. Tijdens de haal naar achteren loopt de grafiek steiler dan tijdens het terugglijden naar voren.<br><b>Wanneer is de snelheid van het zitje groter?</b>', o1: ['Tijdens de haal naar achteren', 'Tijdens het terugglijden naar voren', 'Even groot'], a1: 0,
      o2: ['Een steilere lijn in het (<i>x</i>,<i>t</i>)-diagram betekent een grotere snelheid', 'Naar achteren is de snelheid negatief en dus kleiner dan naar voren', 'Bij het terugglijden helpt de machine mee en gaat het zitje sneller'], a2: 0,
      fb2: [null, 'Het teken geeft alleen de richting; het gaat om de grootte.'], uitleg: 'Steilheid (los van het teken) = grootte van de snelheid (opgave 29).' },
    { id: 'u08', type: 'twee', v: 'Een leerling wil de gemiddelde snelheid tussen <i>t</i> = 2 s en <i>t</i> = 6 s bepalen en tekent de raaklijn op <i>t</i> = 4 s.<br><b>Is dat een goede methode?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De gemiddelde snelheid is de helling van de lijn tussen de punten op <i>t</i> = 2 s en <i>t</i> = 6 s', 'De raaklijn in het midden van een tijdsinterval geeft altijd precies de gemiddelde snelheid', 'Je moet de raaklijn op <i>t</i> = 6 s nemen, want daar eindigt het interval'], a2: 0,
      fb2: [null, 'Dat klopt alleen bij een eenparig versnelde beweging; in het algemeen niet.'], uitleg: '<i>v</i><sub>gem</sub> = Δ<i>x</i>/Δ<i>t</i> tussen twee punten op de grafiek zelf.' },
    { id: 'u09', type: 'twee', v: 'In één (<i>h</i>,<i>t</i>)-diagram staan de waterhoogtes van Vlissingen en Delfzijl. Bij Vlissingen daalt de grafiek op zijn steilst steiler dan bij Delfzijl.<br><b>Waar daalt het water het snelst?</b>', o1: ['In Vlissingen', 'In Delfzijl', 'Dat kun je niet zien'], a1: 0,
      o2: ['De raaklijn heeft daar de grootste (negatieve) helling', 'Daar komt het water op zijn laagst het laagst te staan', 'Daar is het hoogteverschil tussen eb en vloed het kleinst'], a2: 0, uitleg: 'Snelheid = helling. De steilste dalende raaklijn hoort bij de snelste daling (opgave 27).' },
    { id: 'u10', type: 'twee', v: 'Bij een (<i>x</i>,<i>t</i>)-diagram wordt de snelheid genoteerd als <i>v</i> = d<i>x</i>/d<i>t</i>.<br><b>Wat betekent d<i>x</i>/d<i>t</i>?</b>', o1: ['De afgeleide van de plaats naar de tijd', 'De plaats gedeeld door de verstreken tijd', 'De verandering van de tijd'], a1: 0,
      o2: ['Het is de helling van de raaklijn: de snelheid op één tijdstip', 'Het is de gemiddelde snelheid over de hele tijd vanaf <i>t</i> = 0', 'Het is de oppervlakte onder de grafiek tot dat tijdstip'], a2: 0, uitleg: 'd<i>x</i>/d<i>t</i> = (Δ<i>x</i>/Δ<i>t</i>)<sub>raaklijn</sub> = snelheid op een tijdstip.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Raaklijnen in lastige diagrammen: opgegooide bal, negatieve snelheid, grootste snelheid, getijden, roeimachine.',
    templates: [
    { id: 'g-bal', titel: 'Opgegooide bal: snelheid met de raaklijn (cm)', steun: ['b-raak'], gen(H) {
        const v0 = H.kies([8.0, 9.0, 10]), g = 9.81, t0 = H.kies([0.2, 0.3, 0.4, 0.5, 0.6]); const f = t => 100 * (v0 * t - g * t * t / 2); const T = 2 * v0 / g, ymax = Math.ceil(f(v0 / g) / 50) * 50 + 50;
        const r = V.raak(f, t0, { x: [0, Math.ceil(T * 10) / 10], y: [0, ymax] });
        const fig = V.diagram({ x: { max: Math.ceil(T * 10) / 10, stap: 0.1, elke: 2, lab: 't (s)' }, y: { max: ymax, stap: 25, elke: 4, lab: 'h (cm)' }, lijnen: [V.kromme(f, 0, T)], raak: r.seg, punten: [[t0, f(t0)]] });
        return { tekst: `Een bal wordt recht omhoog gegooid. De raaklijn op <i>t</i> = ${H.f(t0, 1)} s is getekend.<br>Bepaal de snelheid van de bal op <i>t</i> = ${H.f(t0, 1)} s in m s⁻¹.`, fig, antw: r.v / 100, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.08,
          valk: [[r.v, 'De hoogte staat in cm: deel door 100.'], [f(t0) / t0 / 100, 'Dat is de gemiddelde snelheid vanaf <i>t</i> = 0. Gebruik de raaklijn.']],
          uitleg: H.uitw([`raaklijn op <i>t</i> = ${H.f(t0, 1)} s`], '<i>v</i>', [...raakBer(H, r.seg, 'Δ<i>h</i>', 'Δ<i>t</i>', 's', 'cm'), `<i>v</i> = ${H.f(r.v, 3)} cm s⁻¹ = ${H.f(r.v / 100, 3)} m s⁻¹`, '<span class="let">Aflezen: je antwoord mag 8% afwijken.</span>']) }; } },
    { id: 'g-negatief', titel: 'Negatieve snelheid op het dalende deel', steun: ['b-raak'], gen(H) {
        const A = H.kies([2.0, 2.5, 3.0]), w = H.kies([1.2, 1.5]), t0 = H.kies([1.6, 1.8, 2.0, 2.2]); const f = t => 3 + A * Math.sin(w * t);
        const tm = 4; if (Math.cos(w * t0) > -0.3) return this.gen(H);
        const r = V.raak(f, t0, { x: [0, tm], y: [0, 6] });
        const fig = V.diagram({ x: { max: tm, stap: 0.1, elke: 5, lab: 't (s)' }, y: { max: 6, stap: 0.25, elke: 4, lab: 'x (m)' }, lijnen: [V.kromme(f, 0, tm)], raak: r.seg, punten: [[t0, f(t0)]] });
        return { tekst: `Het diagram geeft de plaats van een pols van een hardloper ten opzichte van een startpunt. De raaklijn op <i>t</i> = ${H.f(t0, 2)} s is getekend.<br>Bepaal de snelheid van de pols op dat moment. Let op het teken.`, fig, antw: r.v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.08,
          valk: [[-r.v, 'De raaklijn daalt: de snelheid is negatief.']],
          uitleg: H.uitw([`raaklijn op <i>t</i> = ${H.f(t0, 2)} s`], '<i>v</i>', [...raakBer(H, r.seg, 'Δ<i>x</i>', 'Δ<i>t</i>', 's', 'm'), `<i>v</i> = ${H.f(r.v, 3)} m s⁻¹ (negatief: de pols beweegt richting het startpunt)`, '<span class="let">Aflezen: je antwoord mag 8% afwijken.</span>']) }; } },
    { id: 'g-grootst', titel: 'Grootste snelheid: kies de juiste raaklijn', steun: ['b-raak'], gen(H) {
        const f = t => 0.8 * t + 1.6 * Math.sin(1.4 * t); const ta = H.kies([0, 4.5]), tb = H.kies([2.2, 2.4]); const ra = V.raak(f, ta, { x: [0, 7], y: [0, 8] }), rb = V.raak(f, tb, { x: [0, 7], y: [0, 8] });
        const fig = V.diagram({ x: { max: 7, stap: 0.25, elke: 4, lab: 't (s)' }, y: { max: 8, stap: 0.25, elke: 4, lab: 'x (m)' }, lijnen: [V.kromme(f, 0, 7)], raak: [ra.seg, rb.seg], punten: [[ta, f(ta), 'A'], [tb, f(tb), 'B']] });
        return { tekst: `Een kind loopt naar school en slingert daarbij met een tas. Het diagram geeft de plaats van de tas. In de punten A en B zijn raaklijnen getekend; in één van die punten is de snelheid het grootst.<br>Bepaal de grootste snelheid van de tas.`, fig, antw: ra.v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.08,
          valk: [[rb.v, 'Dat is de snelheid in punt B. Kies de raaklijn die het steilst stijgt.']],
          uitleg: H.uitw(['raaklijnen in A en B'], '<i>v</i><sub>max</sub>', [`De raaklijn in A stijgt het steilst${Math.abs(rb.v) < 0.3 ? ' (in B is hij bijna horizontaal)' : ''}.`, ...raakBer(H, ra.seg, 'Δ<i>x</i>', 'Δ<i>t</i>', 's', 'm'), `<i>v</i> = ${H.f(ra.v, 3)} m s⁻¹`, '<span class="let">Aflezen: je antwoord mag 8% afwijken.</span>']) }; } },
    { id: 'g-getij', titel: 'Getijden: hoe snel stijgt het water?', gen(H) {
        const A = H.kies([1.5, 2.0, 2.5]), T = 12.4, t0 = H.kies([1.0, 1.5, 2.0, 2.5, 5.0, 5.5]); const f = t => A * Math.sin(2 * Math.PI * t / T);
        const r = V.raak(f, t0, { x: [0, 12], y: [-3, 3] }); if (Math.abs(r.v) < 0.25) return this.gen(H);
        const fig = V.diagram({ x: { max: 12, stap: 0.5, elke: 2, lab: 't (h)' }, y: { min: -3, max: 3, stap: 0.25, elke: 4, lab: 'h (m)' }, lijnen: [V.kromme(f, 0, 12)], raak: r.seg, punten: [[t0, f(t0)]] });
        const vs = r.v / 3600;
        return { tekst: `Het diagram geeft de waterhoogte in een haven ten opzichte van NAP. De raaklijn op <i>t</i> = ${H.f(t0, 2)} h is getekend.<br>Bepaal met welke snelheid het water op dat moment ${r.v > 0 ? 'stijgt' : 'daalt'}, in m s⁻¹. Geef de grootte (zonder teken).`, fig, antw: Math.abs(vs), dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.08,
          valk: [[Math.abs(r.v), 'Dat is in m per uur. Deel door 3600 voor m s⁻¹.'], [Math.abs(r.v) / 60, 'Een uur heeft 3600 s, niet 60.']],
          uitleg: H.uitw([`raaklijn op <i>t</i> = ${H.f(t0, 2)} h`], '<i>v</i> in m s⁻¹', [...raakBer(H, r.seg, 'Δ<i>h</i>', 'Δ<i>t</i>', 'h', 'm'), `<i>v</i> = ${H.f(Math.abs(r.v), 3)} m h⁻¹ = ${H.f(Math.abs(r.v), 3)} / 3600 = ${H.f(Math.abs(vs), 3)} m s⁻¹`, '<span class="let">Aflezen: je antwoord mag 8% afwijken.</span>']) }; } },
    { id: 'g-roei', titel: 'Roeimachine: gemiddelde snelheid van een slag', steun: ['b-helling'], gen(H) {
        const xa = H.kies([0.20, 0.25, 0.30]), xb = xa + H.kies([0.45, 0.50, 0.55, 0.60]), tv = H.kies([1.6, 1.8, 2.0]), ta = H.kies([0.6, 0.7, 0.8]);
        const kn = [[0, xa]]; let t = 0; for (let i = 0; i < 3; i++) { t += tv; kn.push([t, xb]); t += ta; kn.push([t, xa]); }
        const fig = V.diagram({ x: { max: 8, stap: 0.2, elke: 5, lab: 't (s)' }, y: { max: 1.0, stap: 0.05, elke: 2, lab: 'x (m)' }, lijnen: [kn.map(p => [p[0], p[1]])] });
        const wat = H.kies(['voor', 'achter']); const v = wat === 'voor' ? (xb - xa) / tv : -(xb - xa) / ta;
        return { tekst: `Het diagram geeft de plaats van het zitje van een roeimachine (gemeten vanaf de achterkant). Het zitje glijdt rustig naar voren en wordt bij de haal snel naar achteren gebracht.<br>Bepaal de gemiddelde snelheid van het zitje tijdens ${wat === 'voor' ? 'het naar voren glijden' : 'de haal naar achteren (let op het teken)'}.`, fig, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.05,
          valk: [[-v, 'Naar voren is positief, naar achteren negatief.']],
          uitleg: H.uitw([wat === 'voor' ? 'stijgend stuk' : 'dalend stuk'], '<i>v</i><sub>gem</sub>', [`Aflezen: Δ<i>x</i> = ${wat === 'voor' ? '' : '−'}(${H.f(xb, 2)} − ${H.f(xa, 2)}) = ${H.f(wat === 'voor' ? xb - xa : xa - xb, 2)} m in Δ<i>t</i> = ${H.f(wat === 'voor' ? tv : ta, 2)} s`, `<i>v</i><sub>gem</sub> = ${H.f(v, 3)} m s⁻¹`]) }; } },
    /* VWO-EXTRA: lastiger dan havo (14 dec 2026); h4h1/bouw/bouw.py laat dit weg */
    { id: 'g-twee-raak', titel: 'Gemiddelde versnelling uit twee raaklijnen in een (x,t)-diagram', steun: ['b-raak'], gen(H) {
        const a = H.kies([0.8, 1.0, 1.2, 1.5, 1.6]), t1 = H.kies([1, 2]), t2 = H.kies([5, 6]); const f = t => a * t * t / 2;
        const ymax = Math.ceil(f(8) / 10) * 10, kader = { x: [0, 8], y: [0, ymax] };
        const r1 = V.raak(f, t1, kader), r2 = V.raak(f, t2, kader);
        const fig = V.diagram({ x: { max: 8, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: ymax, stap: ymax / 20, elke: 4, lab: 'x (m)' }, lijnen: [V.kromme(f, 0, 8, 160)], raak: [r1.seg, r2.seg], punten: [[t1, f(t1), 'P'], [t2, f(t2), 'Q']] });
        const hel = s => (s[1][1] - s[0][1]) / (s[1][0] - s[0][0]); const v1 = hel(r1.seg), v2 = hel(r2.seg), am = (v2 - v1) / (t2 - t1);
        const r = s => `(${H.f(s[1][1], 2)} − ${H.f(s[0][1], 2)}) / (${H.f(s[1][0], 2)} − ${H.f(s[0][0], 2)})`;
        return { tekst: `Het diagram geeft de plaats van een karretje dat van een helling rolt. In de punten P (<i>t</i> = ${t1} s) en Q (<i>t</i> = ${t2} s) zijn de raaklijnen getekend.<br>Bepaal de gemiddelde versnelling van het karretje tussen <i>t</i> = ${t1} s en <i>t</i> = ${t2} s.`, fig, antw: am, dim: 'a', sig: 2, eenheid: 'm s⁻²', marge: 0.1,
          valk: [[v2 - v1, 'Dat is Δ<i>v</i>. Deel nog door Δ<i>t</i>.']],
          uitleg: H.uitw(['(<i>x</i>,<i>t</i>)-diagram met raaklijnen in P en Q'], '<i>a</i><sub>gem</sub>', [`<i>v</i><sub>P</sub> = (Δ<i>x</i>/Δ<i>t</i>)<sub>raaklijn</sub> = ${r(r1.seg)} = ${H.f(v1, 3)} m s⁻¹`, `<i>v</i><sub>Q</sub> = ${r(r2.seg)} = ${H.f(v2, 3)} m s⁻¹`, `<i>a</i><sub>gem</sub> = Δ<i>v</i>/Δ<i>t</i> = (${H.f(v2, 3)} − ${H.f(v1, 3)}) / (${t2} − ${t1}) = ${H.f(am, 3)} m s⁻²`]) }; } },
    /* /VWO-EXTRA */
  ]}
  ]
};
})();
