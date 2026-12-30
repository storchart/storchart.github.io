/* Individueel oefenen – VWO 4 · H1 Beweging · §1.5 Snelheid-tijddiagram
   Bron: Polaris natuurkunde vwo 4, blz. 32–33 (opgaven 43–50, toetsvoorbereiding 7 en 9). Gebruikt window.V4H1 uit v4-h1-1.js.
   De raaklijn staat getekend in de figuur; oppervlakten bepaalt de leerling met figuren of hokjes. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V4H1;
const kmh = v => v / 3.6;
const vt = (o) => V.diagram(Object.assign({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 20, stap: 1, elke: 5, lab: 'v (m s⁻¹)' } }, o));
/* oppervlakte onder een stuksgewijs lineaire (v,t)-grafiek tussen a en b */
const oppLin = (kn, a, b) => { const f = V.lin(kn); let s = 0; const n = 2000; for (let i = 0; i < n; i++) { const t = a + (b - a) * (i + 0.5) / n; s += f(t) * (b - a) / n; } return s; };

window.OEFENSETS['v4h1-5'] = {
  titel: '§1.5 Snelheid-tijddiagram',
  boek: 'Polaris vwo 4, §1.5 (blz. 32–33)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Versnelling uit de helling van een (v,t)-diagram, versnelling op een tijdstip, verplaatsing uit de oppervlakte.',
    items: [
    { id: 't01', v: 'Wat stelt de helling van de grafiek in een (<i>v</i>,<i>t</i>)-diagram voor?', o: ['De versnelling', 'De verplaatsing', 'De snelheid', 'De tijd'], a: 0, uitleg: 'Helling = Δ<i>v</i>/Δ<i>t</i> = versnelling (figuur 1.14).' },
    { id: 't02', v: 'Wat stelt de oppervlakte onder de grafiek in een (<i>v</i>,<i>t</i>)-diagram voor?', o: ['De verplaatsing', 'De versnelling', 'De gemiddelde snelheid', 'De eindsnelheid'], a: 0, uitleg: 'Oppervlakte onder de (<i>v</i>,<i>t</i>)-grafiek = verplaatsing (figuur 1.16). Dat geldt voor elk (<i>v</i>,<i>t</i>)-diagram.' },
    { id: 't03', v: 'Hoe bepaal je de versnelling op een tijdstip bij een niet-eenparig versnelde beweging?', o: ['Met de helling van de raaklijn aan de (<i>v</i>,<i>t</i>)-grafiek', 'Door <i>v</i> af te lezen en te delen door <i>t</i>', 'Met de oppervlakte onder de grafiek', 'Met de helling van de raaklijn aan de (<i>x</i>,<i>t</i>)-grafiek'], a: 0, fb: [null, 'Dat geeft de gemiddelde versnelling vanaf <i>t</i> = 0 (als <i>v</i><sub>begin</sub> = 0).', 'Dat is de verplaatsing.', 'Dat geeft de snelheid.'], uitleg: '<i>a</i> = (Δ<i>v</i>/Δ<i>t</i>)<sub>raaklijn</sub>.' },
    { id: 't04', v: 'Hoe noteer je ‘de versnelling is de afgeleide van de snelheid naar de tijd’?', o: ['<i>a</i> = d<i>v</i>/d<i>t</i>', '<i>a</i> = d<i>x</i>/d<i>t</i>', '<i>v</i> = d<i>a</i>/d<i>t</i>', '<i>a</i> = <i>v</i>·<i>t</i>'], a: 0, uitleg: '<i>a</i> = d<i>v</i>/d<i>t</i>; vergelijk <i>v</i> = d<i>x</i>/d<i>t</i>.' },
    { id: 't05', v: 'Waarom is bij een eenparig versnelde beweging de versnelling op elk tijdstip gelijk?', o: ['De grafiek in het (<i>v</i>,<i>t</i>)-diagram is een rechte lijn: overal dezelfde helling', 'De grafiek in het (<i>v</i>,<i>t</i>)-diagram is horizontaal: de snelheid is constant', 'De oppervlakte onder de (<i>v</i>,<i>t</i>)-grafiek is op elk tijdstip even groot', 'De grafiek begint in de oorsprong'], a: 0, uitleg: 'Een rechte lijn heeft overal dezelfde helling.' },
    { id: 't06', v: 'Een vrachtwagen remt in 6,0 s eenparig af van 30 m s⁻¹ tot stilstand. Hoe groot is de remweg?', o: ['90 m', '180 m', '5,0 m', '15 m'], a: 0, fb: [null, 'Dat is de rechthoek; je hebt een driehoek: ½·<i>b</i>·<i>h</i>.', 'Dat is de vertraging in m s⁻².', 'Dat is de gemiddelde snelheid.'], uitleg: 'Oppervlakte van de driehoek: ½ × 6,0 × 30 = 90 m. Ook: <i>v</i><sub>gem</sub> = 15 m s⁻¹ en 15 × 6,0 = 90 m.' },
    { id: 't07', v: 'Wat doe je als de grafiek in een (<i>v</i>,<i>t</i>)-diagram niet recht is en je de verplaatsing wilt bepalen?', o: ['De oppervlakte schatten: opdelen in rechthoeken en driehoeken, of hokjes tellen', 'De vorm van de grafiek negeren en de eindsnelheid keer de tijd nemen: <i>v</i><sub>eind</sub>·<i>t</i>', 'De helling van de raaklijn in het midden van de grafiek bepalen', 'Dat kan niet'], a: 0, uitleg: 'Vervang de kromme door rechte stukken met ongeveer dezelfde oppervlakte (voorbeeld 7), of tel hokjes.' },
    { id: 't08', v: 'In een (<i>v</i>,<i>t</i>)-diagram is één hokje 2,0 s breed en 5,0 m s⁻¹ hoog. Welke verplaatsing stelt één hokje voor?', o: ['10 m', '2,5 m', '7,0 m', '0,40 m'], a: 0, uitleg: 'Oppervlakte van één hokje: 2,0 s × 5,0 m s⁻¹ = 10 m.' },
    { id: 't09', v: 'Hoe bepaal je de versnelling uit het (<i>v</i>,<i>t</i>)-diagram van een eenparig versnelde beweging?', o: ['Δ<i>v</i> delen door Δ<i>t</i>', 'Δ<i>t</i> delen door Δ<i>v</i>', 'De oppervlakte onder de grafiek bepalen', '<i>v</i> aflezen op het eind'], a: 0, uitleg: '<i>a</i> = Δ<i>v</i>/Δ<i>t</i> (figuur 1.14: 80/8,0 = 10 m s⁻²).' },
    { id: 't10', v: 'De grafiek in een (<i>v</i>,<i>t</i>)-diagram is horizontaal. Wat weet je?', o: ['De versnelling is 0: de snelheid is constant', 'De snelheid is 0: het voorwerp staat stil', 'De verplaatsing is 0', 'De versnelling is maximaal'], a: 0, fb: [null, 'Alleen als de lijn óp de <i>t</i>-as ligt.'], uitleg: 'Helling 0 → <i>a</i> = 0. De snelheid hoeft niet 0 te zijn.' },
    { id: 't11', v: 'Een deel van een (<i>v</i>,<i>t</i>)-grafiek ligt onder de <i>t</i>-as. Wat betekent de oppervlakte van dat deel?', o: ['De verplaatsing naar achteren (negatief)', 'Een vertraging: het voorwerp remt daar af', 'De tijd dat het voorwerp stilstaat', 'Niets, die tel je niet mee'], a: 0, uitleg: 'Onder de <i>t</i>-as is <i>v</i> negatief: de oppervlakte is een verplaatsing in de tegengestelde richting.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Versnelling uit een rechte lijn of een getekende raaklijn, verplaatsing uit een driehoek of trapezium, de waarde van een hokje.',
    templates: [
    { id: 'b-a', titel: 'Versnelling uit een rechte lijn in een (v,t)-diagram', gen(H) {
        const t1 = H.kies([2, 3, 4]), v1 = H.int(6, 18), t2 = H.kies([6, 7]), v2 = H.int(v1, 19), ve = H.int(0, 6);
        const kn = [[0, 0], [t1, v1], [t2, v2], [10, ve]]; const deel = H.kies([0, 2]); const [p, q] = [kn[deel], kn[deel + 1]]; const a = (q[1] - p[1]) / (q[0] - p[0]);
        if (Math.abs(a) < 0.5) return this.gen(H);
        const fig = vt({ lijnen: [kn] });
        return { tekst: `Het (<i>v</i>,<i>t</i>)-diagram hoort bij een fietser.<br>Bepaal de versnelling tussen <i>t</i> = ${p[0]} s en <i>t</i> = ${q[0]} s.${a < 0 ? ' Let op het teken.' : ''}`, fig, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²', marge: 0.03,
          valk: [[-a, 'De snelheid neemt af: de versnelling is negatief.'], [q[1] / q[0], 'Gebruik Δ<i>v</i>/Δ<i>t</i>, niet <i>v</i>/<i>t</i>.']],
          uitleg: H.uitw([`(${p[0]} s; ${p[1]} m s⁻¹) en (${q[0]} s; ${q[1]} m s⁻¹)`], '<i>a</i>', [`Δ<i>v</i> = ${q[1]} − ${p[1]} = ${q[1] - p[1]} m s⁻¹, Δ<i>t</i> = ${q[0] - p[0]} s`, `<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${H.f(a, 3)} m s⁻²`]) }; } },
    { id: 'b-raak', titel: 'Versnelling met een getekende raaklijn', gen(H) {
        const vm = H.kies([12, 14, 16, 18]), tau = H.kies([2.0, 2.5, 3.0]), t0 = H.kies([1, 2, 3]); const f = t => vm * (1 - Math.exp(-t / tau));
        const r = V.raak(f, t0, { x: [0, 10], y: [0, 20] });
        const fig = vt({ lijnen: [V.kromme(f, 0, 10)], raak: r.seg, punten: [[t0, f(t0)]] });
        return { tekst: `Het (<i>v</i>,<i>t</i>)-diagram hoort bij een sprinter. De raaklijn op <i>t</i> = ${t0} s is getekend.<br>Bepaal de versnelling op <i>t</i> = ${t0} s.`, fig, antw: r.v, dim: 'a', sig: 2, eenheid: 'm s⁻²', marge: 0.08,
          valk: [[f(t0) / t0, 'Dat is de gemiddelde versnelling vanaf <i>t</i> = 0. Gebruik de raaklijn.']],
          uitleg: H.uitw([`raaklijn op <i>t</i> = ${t0} s`], '<i>a</i>', [`Twee punten op de raaklijn: (${H.f(r.seg[0][0], 2)} s; ${H.f(r.seg[0][1], 2)} m s⁻¹) en (${H.f(r.seg[1][0], 2)} s; ${H.f(r.seg[1][1], 2)} m s⁻¹)`, `<i>a</i> = (Δ<i>v</i>/Δ<i>t</i>)<sub>raaklijn</sub> = ${H.f(r.seg[1][1] - r.seg[0][1], 3)} / ${H.f(r.seg[1][0] - r.seg[0][0], 3)} = ${H.f(r.v, 3)} m s⁻²`, '<span class="let">Aflezen: je antwoord mag 8% afwijken.</span>']) }; } },
    { id: 'b-drie', titel: 'Remweg uit de oppervlakte van een driehoek', gen(H) {
        const v0 = H.int(8, 19), T = H.kies([3, 4, 5, 6, 7, 8]); const s = v0 * T / 2;
        const fig = vt({ lijnen: [[[0, v0], [T, 0], [10, 0]]], vul: [{ p: [[0, v0], [T, 0]] }] });
        return { tekst: `Een auto remt eenparig af tot stilstand. Bepaal met het (<i>v</i>,<i>t</i>)-diagram de remweg.`, fig, antw: s, dim: 'L', sig: 2, eenheid: 'm', marge: 0.03,
          valk: [[v0 * T, 'Een driehoek: ½ × basis × hoogte.']],
          uitleg: H.uitw([`<i>v</i><sub>begin</sub> = ${v0} m s⁻¹, stilstand op <i>t</i> = ${T} s`], '<i>s</i>', [`Oppervlakte driehoek = ½ × ${T} × ${v0} = ${H.f(s, 3)} m`]) }; } },
    { id: 'b-trap', titel: 'Verplaatsing uit een (v,t)-diagram met twee stukken', gen(H) {
        const t1 = H.kies([2, 3, 4]), v1 = H.int(6, 14), t2 = 10; const kn = [[0, 0], [t1, v1], [t2, v1]]; const s = v1 * t1 / 2 + v1 * (t2 - t1);
        const fig = vt({ lijnen: [kn], vul: [{ p: kn }] });
        return { tekst: `Een fietser trekt eenparig op en fietst daarna met constante snelheid. Bepaal met het (<i>v</i>,<i>t</i>)-diagram de verplaatsing in de eerste 10 s.`, fig, antw: s, dim: 'L', sig: 2, eenheid: 'm', marge: 0.03,
          valk: [[v1 * 10, 'Het eerste stuk is een driehoek, geen rechthoek.']],
          uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram'], 'Δ<i>x</i>', [`Driehoek (0–${t1} s): ½ × ${t1} × ${v1} = ${H.f(v1 * t1 / 2, 3)} m`, `Rechthoek (${t1}–10 s): ${10 - t1} × ${v1} = ${v1 * (10 - t1)} m`, `Totaal: ${H.f(s, 3)} m`]) }; } },
    { id: 'b-hokje', titel: 'Welke verplaatsing stelt één hokje voor?', gen(H) {
        const [st, sv] = H.kies([[2, 0.5], [5, 1], [10, 2], [0.5, 2], [1, 5], [20, 5]]);
        const fig = V.diagram({ x: { max: st * 10, stap: st, elke: 2, lab: 't (s)' }, y: { max: sv * 8, stap: sv, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [V.kromme(t => sv * 6 * Math.sin(Math.PI * t / (st * 12)), 0, st * 10)] });
        return { tekst: 'Je wilt de verplaatsing bepalen door hokjes te tellen.<br>Bepaal welke verplaatsing één (klein) hokje van dit (<i>v</i>,<i>t</i>)-diagram voorstelt.', fig, antw: st * sv, dim: 'L', sig: 2, eenheid: 'm', marge: 0.01,
          uitleg: H.uitw([`breedte hokje: ${H.f(st, 2)} s`, `hoogte hokje: ${H.f(sv, 2)} m s⁻¹`], 'verplaatsing per hokje', [`${H.f(st, 2)} s × ${H.f(sv, 2)} m s⁻¹ = ${H.f(st * sv, 2)} m`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Snijpunten, voorsprong, terugrijden en de grootste versnelling in (v,t)-diagrammen.',
    items: [
    { id: 'u01', type: 'twee', v: 'Twee fietsers A en B starten tegelijk op dezelfde plek. In het (<i>v</i>,<i>t</i>)-diagram snijden hun grafieken elkaar op <i>t</i> = 30 s.<br><b>Wat gebeurt er op <i>t</i> = 30 s?</b>', o1: ['Ze hebben dezelfde snelheid', 'B haalt A op dat moment in', 'Ze staan allebei stil'], a1: 0,
      o2: ['In een (<i>v</i>,<i>t</i>)-diagram betekent een snijpunt gelijke snelheid, niet dezelfde plaats', 'In elk diagram betekent een snijpunt dat ze op dat moment op dezelfde plaats zijn', 'In een (<i>v</i>,<i>t</i>)-diagram betekent een snijpunt dat de snelheid 0 is'], a2: 0,
      fb1: [null, 'Inhalen zie je pas als de oppervlakten onder beide grafieken even groot zijn.'], uitleg: 'Snijpunt in (<i>v</i>,<i>t</i>) = gelijke snelheid. Wie voorligt, volgt uit de oppervlakte onder de grafieken (opgave 43).' },
    { id: 'u02', gen(H) {
        const vA = H.kies([6, 8]), tA = H.kies([2, 3]), vB = vA + H.kies([2, 3, 4]), tB = H.kies([6, 7, 8]), tq = H.kies([8, 10, 14]);
        const A = [[0, 0], [tA, vA], [30, vA]], B = [[0, 0], [tB, vB], [30, vB]]; const sA = oppLin(A, 0, tq), sB = oppLin(B, 0, tq);
        if (Math.abs(sA - sB) < 4) return this.gen(H);
        const fig = V.diagram({ x: { max: 20, stap: 1, elke: 2, lab: 't (s)' }, y: { max: 14, stap: 1, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [{ p: A, naam: 'Ties' }, { p: B, naam: 'Wout' }] });
        const voor = sA > sB ? 'Ties' : 'Wout';
        return { mc: true, v: `Ties en Wout starten tegelijk vanaf dezelfde streep. Het diagram geeft hun snelheid.<br><b>Wie ligt er op <i>t</i> = ${tq} s voor?</b>`, fig, o: [voor, voor === 'Ties' ? 'Wout' : 'Ties', 'Ze liggen precies naast elkaar'],
          uitleg: `Vergelijk de oppervlakte onder beide grafieken van 0 tot ${tq} s: Ties ≈ ${H.f(sA, 2)} m, Wout ≈ ${H.f(sB, 2)} m. Wie de hoogste grafiek heeft op ${tq} s, ligt nog niet per se voor.` }; } },
    { id: 'u03', type: 'twee', v: 'In het (<i>v</i>,<i>t</i>)-diagram van een auto die inparkeert, ligt de grafiek tussen 5,6 min en 6,3 min onder de <i>t</i>-as.<br><b>Wat stelt de oppervlakte van dat deel voor?</b>', o1: ['De afstand die de auto achteruit rijdt', 'De vertraging van de auto tijdens het remmen', 'Niets, die telt niet mee'], a1: 0,
      o2: ['Onder de <i>t</i>-as is de snelheid negatief: de verplaatsing is naar achteren', 'Onder de <i>t</i>-as remt de auto: de versnelling is daar negatief', 'Een oppervlakte kan niet negatief zijn, dus dat deel telt niet mee'], a2: 0, uitleg: 'Negatieve snelheid = achteruit. De oppervlakte is dan de verplaatsing naar achteren (opgave 44g).' },
    { id: 'u04', gen(H) {
        const f = t => 10 + 8 * Math.tanh((t - 4) / 1.5); const pts = H.kies([[1, 3.8, 6, 9], [0.5, 2.5, 4.2, 8], [2, 4.4, 7, 9.5]]);
        const as = pts.map(t => (f(t + 1e-4) - f(t - 1e-4)) / 2e-4); const best = as.indexOf(Math.max(...as)); const L = ['A', 'B', 'C', 'D'];
        const fig = vt({ lijnen: [V.kromme(f, 0, 10)], punten: pts.map((t, i) => [t, f(t), L[i]]) });
        return { mc: true, v: 'Het (<i>v</i>,<i>t</i>)-diagram hoort bij een luipaard dat op jacht gaat.<br><b>In welk punt is de versnelling het grootst?</b>', fig, o: [L[best], ...L.filter((q, i) => i !== best)],
          uitleg: 'De versnelling is het grootst waar de raaklijn aan de (<i>v</i>,<i>t</i>)-grafiek het steilst is, niet waar de snelheid het grootst is.' }; } },
    { id: 'u05', type: 'twee', v: 'Een leerling bepaalt de verplaatsing uit een (<i>x</i>,<i>t</i>)-diagram door de oppervlakte onder de grafiek te bepalen.<br><b>Is dat juist?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De oppervlakte geeft alleen bij een (<i>v</i>,<i>t</i>)-diagram de verplaatsing; bij (<i>x</i>,<i>t</i>) lees je Δ<i>x</i> gewoon af', 'De oppervlakte onder elke grafiek met de tijd op de horizontale as geeft de verplaatsing', 'Alleen als de grafiek recht is, want van een kromme kun je geen oppervlakte bepalen'], a2: 0, uitleg: 'Oppervlakte onder <i>v</i> × <i>t</i> heeft de eenheid meter. Bij een (<i>x</i>,<i>t</i>)-diagram lees je <i>x</i> af en neem je het verschil.' },
    { id: 'u06', type: 'twee', v: 'Een luipaard bereikt een hogere topsnelheid dan een antilope, maar houdt die maar kort vol. De antilope rent langer door.<br><b>Wie heeft na 30 s de grootste afstand afgelegd?</b>', o1: ['Dat volgt uit de oppervlakte onder de grafieken', 'Altijd het luipaard, want dat is het snelst', 'Altijd de antilope'], a1: 0,
      o2: ['De afstand is de oppervlakte onder de (<i>v</i>,<i>t</i>)-grafiek, niet de hoogste snelheid', 'Wie de hoogste grafiek in het (<i>v</i>,<i>t</i>)-diagram heeft, legt altijd de grootste afstand af', 'Wie de langste grafiek heeft, legt altijd de grootste afstand af'], a2: 0, uitleg: 'Vergelijk de oppervlakten onder beide grafieken van 0 tot 30 s (opgave 45).' },
    { id: 'u07', type: 'twee', v: 'De (<i>v</i>,<i>t</i>)-grafiek van een lift is eerst een rechte lijn omhoog, dan horizontaal en dan een rechte lijn omlaag naar 0.<br><b>Wanneer is de versnelling 0?</b>', o1: ['Tijdens het horizontale deel', 'Aan het begin, als <i>v</i> = 0', 'Aan het eind, als de lift stilstaat'], a1: 0,
      o2: ['Daar is de helling van de (<i>v</i>,<i>t</i>)-grafiek 0', 'Daar is de snelheid van de lift het grootst', 'Daar is de snelheid 0'], a2: 0, uitleg: 'Versnelling = helling van de (<i>v</i>,<i>t</i>)-grafiek; horizontaal → <i>a</i> = 0, ook al rijdt de lift dan het snelst.' },
    { id: 'u08', type: 'twee', v: 'Je schat de verplaatsing uit een kromme (<i>v</i>,<i>t</i>)-grafiek door er twee rechte lijnen omheen te tekenen.<br><b>Waar let je op bij het tekenen van die lijnen?</b>', o1: ['Dat de oppervlakte van de nieuwe figuur ongeveer gelijk is aan die onder de kromme', 'Dat de nieuwe lijnen de kromme precies raken in het beginpunt en in het eindpunt', 'Dat de nieuwe lijnen allebei door de oorsprong van het diagram gaan'], a1: 0,
      o2: ['Wat je er aan de ene kant bij krijgt, moet je aan de andere kant ongeveer kwijtraken', 'Raaklijnen hebben dezelfde helling als de grafiek en geven dus ook dezelfde oppervlakte', 'Zo is de figuur een driehoek, en daarvan is de oppervlakte altijd ½ × basis × hoogte'], a2: 0, uitleg: 'Zie voorbeeld 7: kies de rechte stukken zo dat ‘te veel’ en ‘te weinig’ elkaar ongeveer opheffen.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Oppervlakten van samengestelde (v,t)-diagrammen, inhalen, terugrijden, kromme grafieken en raaklijnen in km h⁻¹.',
    templates: [
    { id: 'g-lift', titel: 'Hoogte van een liftrit', steun: ['b-trap'], gen(H) {
        const v = H.kies([3.0, 4.0, 5.0, 6.0]), t1 = H.kies([1.5, 2.0, 2.5]), t2 = t1 + H.kies([4, 5, 6, 7]), t3 = t2 + H.kies([1.5, 2.0, 2.5]);
        const kn = [[0, 0], [t1, v], [t2, v], [t3, 0], [14, 0]]; const s = v * t1 / 2 + v * (t2 - t1) + v * (t3 - t2) / 2;
        if (t3 > 13.5) return this.gen(H);
        const fig = V.diagram({ x: { max: 14, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 7, stap: 0.5, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [kn], vul: [{ p: kn }] });
        return { tekst: 'Een snelle lift in een kantoortoren gaat van de begane grond naar de bovenste verdieping. Het diagram geeft de snelheid.<br>Bepaal hoe hoog de bovenste verdieping ligt.', fig, antw: s, dim: 'L', sig: 2, eenheid: 'm', marge: 0.03,
          valk: [[v * t3, 'Het begin en het eind zijn driehoeken, geen rechthoeken.']],
          uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram van de lift'], 'hoogte = oppervlakte', [`Driehoek: ½ × ${H.f(t1, 2)} × ${H.f(v, 2)} = ${H.f(v * t1 / 2, 3)} m`, `Rechthoek: ${H.f(t2 - t1, 2)} × ${H.f(v, 2)} = ${H.f(v * (t2 - t1), 3)} m`, `Driehoek: ½ × ${H.f(t3 - t2, 2)} × ${H.f(v, 2)} = ${H.f(v * (t3 - t2) / 2, 3)} m`, `Totaal: ${H.f(s, 3)} m`]) }; } },
    { id: 'g-fiets', titel: 'Gemiddelde snelheid uit een (v,t)-diagram', steun: ['b-trap'], gen(H) {
        const v = H.kies([4.0, 5.0, 6.0, 8.0]), t1 = H.kies([5, 10]), t2 = t1 + H.kies([10, 15, 20]), t3 = 40; const kn = [[0, 0], [t1, v], [t2, v], [t3, 0]];
        const s = v * t1 / 2 + v * (t2 - t1) + v * (t3 - t2) / 2, vg = s / t3; const wat = H.kies(['s', 'v']);
        const fig = V.diagram({ x: { max: 40, stap: 2, elke: 5, lab: 't (s)' }, y: { max: 10, stap: 0.5, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [kn] });
        if (wat === 's') return { tekst: 'Een fietser rijdt van een stoplicht naar het volgende stoplicht. Het diagram geeft zijn snelheid.<br>Bepaal de afstand tussen de twee stoplichten.', fig, antw: s, dim: 'L', sig: 2, eenheid: 'm', marge: 0.03,
          uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram'], '<i>s</i>', [`Driehoek + rechthoek + driehoek: ${H.f(v * t1 / 2, 3)} + ${H.f(v * (t2 - t1), 3)} + ${H.f(v * (t3 - t2) / 2, 3)} = ${H.f(s, 3)} m`]) };
        return { tekst: 'Een fietser rijdt van een stoplicht naar het volgende stoplicht. Het diagram geeft zijn snelheid.<br>Bepaal de gemiddelde snelheid over de hele rit.', fig, antw: vg, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.03,
          valk: [[v / 2, '(<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2 mag hier niet: de beweging is niet eenparig versneld.'], [v, 'Dat is de hoogste snelheid.']],
          uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram, 0–40 s'], '<i>v</i><sub>gem</sub>', [`Verplaatsing = oppervlakte = ${H.f(v * t1 / 2, 3)} + ${H.f(v * (t2 - t1), 3)} + ${H.f(v * (t3 - t2) / 2, 3)} = ${H.f(s, 3)} m`, `<i>v</i><sub>gem</sub> = Δ<i>x</i>/Δ<i>t</i> = ${H.f(s, 3)} / 40 = ${H.f(vg, 3)} m s⁻¹`]) }; } },
    { id: 'g-inhaal', titel: 'Wanneer haalt de ene fietser de andere in?', steun: ['b-trap'], gen(H) {
        const vA = H.kies([5, 6]), tA = H.kies([10, 15]), vB = vA + H.kies([2, 3]), tB = H.kies([30, 40]);
        const A = [[0, 0], [tA, vA], [120, vA]], B = [[0, 0], [tB, vB], [120, vB]]; const sA = t => oppLin(A, 0, t), sB = t => oppLin(B, 0, t);
        let lo = tB, hi = 120; if (sB(hi) < sA(hi)) return this.gen(H); for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (sB(m) < sA(m)) lo = m; else hi = m; } const t = (lo + hi) / 2;
        if (t > 100) return this.gen(H);
        const fig = V.diagram({ x: { max: 100, stap: 5, elke: 2, lab: 't (s)' }, y: { max: 10, stap: 0.5, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [{ p: A, naam: 'fietser A' }, { p: B, naam: 'fietser B' }] });
        return { tekst: 'Twee fietsers vertrekken tegelijk vanaf hetzelfde punt. Het diagram geeft hun snelheid.<br>Bereken op welk tijdstip fietser B fietser A inhaalt.', fig, antw: t, dim: 't', sig: 2, eenheid: 's', marge: 0.04,
          valk: [[vA * tB / vB, 'Op het snijpunt van de grafieken hebben ze alleen dezelfde snelheid.']],
          uitleg: H.uitw([`A: in ${tA} s naar ${vA} m s⁻¹, daarna constant`, `B: in ${tB} s naar ${vB} m s⁻¹, daarna constant`], '<i>t</i> waarop <i>s</i><sub>A</sub> = <i>s</i><sub>B</sub>', [`Na <i>t</i> (> ${tB} s): <i>s</i><sub>A</sub> = ½·${tA}·${vA} + ${vA}·(<i>t</i> − ${tA}) = ${vA}<i>t</i> − ${H.f(vA * tA / 2, 3)}`, `<i>s</i><sub>B</sub> = ½·${tB}·${vB} + ${vB}·(<i>t</i> − ${tB}) = ${vB}<i>t</i> − ${H.f(vB * tB / 2, 3)}`, `Gelijkstellen: ${vB - vA}<i>t</i> = ${H.f(vB * tB / 2 - vA * tA / 2, 3)} → <i>t</i> = ${H.f(t, 3)} s`, '<span class="let">Inhalen = even grote oppervlakte onder beide grafieken (niet het snijpunt).</span>']) }; } },
    { id: 'g-terug', titel: 'Hoeveel meter rijdt de auto terug?', steun: ['b-drie'], gen(H) {
        const v1 = H.kies([8, 10, 12]), vt_ = -H.kies([2, 3, 4]), t1 = H.kies([10, 12]), t2 = t1 + H.kies([4, 6]), t3 = t2 + H.kies([6, 8, 10]);
        const kn = [[0, 0], [2, v1], [t1 - 2, v1], [t1, 0], [t2 - 1, 0], [t2, vt_], [t3 - 1, vt_], [t3, 0], [30, 0]];
        const terug = -vt_ * (t3 - t2); const wat = H.kies(['terug', 'netto']); const heen = v1 * (t1 - 2), netto = heen - terug;
        const fig = V.diagram({ x: { max: 30, stap: 1, elke: 5, lab: 't (s)' }, y: { min: -6, max: 14, stap: 1, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [kn] });
        if (wat === 'terug') return { tekst: 'Een auto rijdt een parkeerplaats op en rijdt daarna achteruit een parkeervak in. Het diagram geeft de snelheid.<br>Bepaal hoeveel meter de auto achteruit rijdt.', fig, antw: terug, dim: 'L', sig: 2, eenheid: 'm', marge: 0.03,
          uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram'], 'afstand achteruit', [`Onder de <i>t</i>-as: trapezium van ${t2 - 1} s tot ${t3} s met hoogte ${-vt_} m s⁻¹`, `Oppervlakte = ½ × (${t3 - t2 + 1} + ${t3 - t2 - 1}) × ${-vt_} = ${H.f(terug, 3)} m`]) };
        return { tekst: 'Een auto rijdt een parkeerplaats op en rijdt daarna achteruit een parkeervak in. Het diagram geeft de snelheid.<br>Bepaal hoe ver het parkeervak van het beginpunt ligt (de verplaatsing tussen 0 en 30 s).', fig, antw: netto, dim: 'L', sig: 2, eenheid: 'm', marge: 0.03,
          valk: [[heen + terug, 'Het deel onder de <i>t</i>-as is een verplaatsing naar achteren: trek het af.'], [heen, 'Vergeet het achteruit rijden niet.']],
          uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram'], 'Δ<i>x</i>', [`Vooruit (boven de as): ½ × (${t1} + ${t1 - 4}) × ${v1} = ${H.f(heen, 3)} m`, `Achteruit (onder de as): ½ × (${t3 - t2 + 1} + ${t3 - t2 - 1}) × ${-vt_} = ${H.f(terug, 3)} m`, `Δ<i>x</i> = ${H.f(heen, 3)} − ${H.f(terug, 3)} = ${H.f(netto, 3)} m`]) }; } },
    { id: 'g-krom', titel: 'Verplaatsing onder een kromme (v,t)-grafiek', steun: ['b-hokje'], gen(H) {
        const vm = H.kies([10, 11, 12]), tau = H.kies([1.5, 2.0, 2.5]), T = H.kies([6, 8, 10]); const f = t => vm * (1 - Math.exp(-t / tau)); const s = vm * (T - tau * (1 - Math.exp(-T / tau)));
        const fig = V.diagram({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 14, stap: 1, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [V.kromme(f, 0, 10)], vul: [{ p: V.kromme(f, 0, T) }] });
        return { tekst: `Het (<i>v</i>,<i>t</i>)-diagram hoort bij een sprinter.<br>Bepaal de afstand die hij in de eerste ${T} s aflegt (gekleurd).`, fig, antw: s, dim: 'L', sig: 2, eenheid: 'm', marge: 0.06,
          valk: [[f(T) * T, 'Dat is de rechthoek eromheen: de grafiek ligt aan het begin lager.'], [f(T) * T / 2, 'Dat is een driehoek; de grafiek ligt erboven.']],
          uitleg: H.uitw([`(<i>v</i>,<i>t</i>)-diagram, 0–${T} s`], '<i>s</i> = oppervlakte', ['Tel de hokjes (één hokje = 0,5 s × 1 m s⁻¹ = 0,5 m), of vervang de kromme door een driehoek en een rechthoek met ongeveer dezelfde oppervlakte.', `Oppervlakte ≈ ${H.f(s, 3)} m`, '<span class="let">Schatten: je antwoord mag 6% afwijken.</span>']) }; } },
    { id: 'g-raakkmh', titel: 'Versnelling met raaklijn in een (v,t)-diagram in km h⁻¹', steun: ['b-raak'], gen(H) {
        const vm = H.kies([200, 250, 300]), tau = H.kies([8, 10, 12]), t0 = H.kies([0, 5, 10]); const f = t => vm * (1 - Math.exp(-t / tau));
        const r = V.raak(f, t0, { x: [0, 40], y: [0, 320] }); const a = r.v / 3.6;
        const fig = V.diagram({ x: { max: 40, stap: 2, elke: 5, lab: 't (s)' }, y: { max: 320, stap: 20, elke: 2, lab: 'v (km h⁻¹)' }, lijnen: [V.kromme(f, 0, 40)], raak: r.seg, punten: [[t0, f(t0)]] });
        return { tekst: `Het (<i>v</i>,<i>t</i>)-diagram hoort bij een vliegtuig dat opstijgt. De raaklijn op <i>t</i> = ${t0} s is getekend.<br>Bepaal de versnelling op dat moment in m s⁻².`, fig, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²', marge: 0.08,
          valk: [[r.v, 'Reken km h⁻¹ om naar m s⁻¹ (delen door 3,6).']],
          uitleg: H.uitw([`raaklijn op <i>t</i> = ${t0} s`], '<i>a</i> in m s⁻²', [`Twee punten op de raaklijn: (${H.f(r.seg[0][0], 2)} s; ${H.f(r.seg[0][1], 3)} km h⁻¹) en (${H.f(r.seg[1][0], 2)} s; ${H.f(r.seg[1][1], 3)} km h⁻¹)`, `Δ<i>v</i> = ${H.f(r.seg[1][1] - r.seg[0][1], 3)} km h⁻¹ = ${H.f((r.seg[1][1] - r.seg[0][1]) / 3.6, 3)} m s⁻¹, Δ<i>t</i> = ${H.f(r.seg[1][0] - r.seg[0][0], 3)} s`, `<i>a</i> = ${H.f(a, 3)} m s⁻²`, '<span class="let">Aflezen: je antwoord mag 8% afwijken.</span>']) }; } },
    /* VWO-EXTRA: lastiger dan havo (14 dec 2026); h4h1/bouw/bouw.py laat dit weg */
    { id: 'g-stop', titel: 'Stopafstand met reactietijd: hoeveel ruimte blijft er over?', steun: ['b-trap'], gen(H) {
        const v = H.kies([50, 60, 70, 80, 100]), tr = H.kies([0.8, 1.0, 1.2, 1.5]), a = H.kies([5.0, 6.0, 7.0, 7.5]);
        const sr = kmh(v) * tr, trem = kmh(v) / a, sb = kmh(v) / 2 * trem, D = Math.ceil((sr + sb) / 5) * 5 + H.kies([5, 10, 15]), rest = D - sr - sb;
        return { tekst: `Een automobilist rijdt met ${v} km h⁻¹ en ziet ${D} m voor zich een overstekend hert. Zijn reactietijd is ${H.f(tr, 2)} s; daarna remt hij eenparig met een vertraging van ${H.f(a, 2)} m s⁻².<br>Bereken hoeveel meter voor het hert de auto stilstaat.`, antw: rest, dim: 'L', sig: 2, eenheid: 'm', marge: 0.03,
          valk: [[D - sb, 'Tijdens de reactietijd rijdt de auto nog met de volle snelheid door.'], [D - sr - kmh(v) * trem, 'Tijdens het remmen is de gemiddelde snelheid de helft van de beginsnelheid.']],
          uitleg: H.uitw([`<i>v</i> = ${v} km h⁻¹ = ${H.f(kmh(v), 3)} m s⁻¹`, `<i>t</i><sub>r</sub> = ${H.f(tr, 2)} s, <i>a</i> = −${H.f(a, 2)} m s⁻²`, `afstand tot het hert ${D} m`], 'ruimte die overblijft', [`Reactieafstand (rechthoek in het (<i>v</i>,<i>t</i>)-diagram): ${H.f(kmh(v), 3)} × ${H.f(tr, 2)} = ${H.f(sr, 3)} m`, `Remtijd: Δ<i>t</i> = Δ<i>v</i>/<i>a</i> = ${H.f(kmh(v), 3)} / ${H.f(a, 2)} = ${H.f(trem, 3)} s`, `Remweg (driehoek): ½ × ${H.f(trem, 3)} × ${H.f(kmh(v), 3)} = ${H.f(sb, 3)} m`, `Over: ${D} − ${H.f(sr, 3)} − ${H.f(sb, 3)} = ${H.f(rest, 3)} m`]) }; } },
    { id: 'g-lift-hoogte', titel: 'Op welke hoogte is de lift midden in het afremmen?', steun: ['b-trap'], gen(H) {
        const v = H.kies([2.0, 2.5, 3.0, 4.0]), t1 = H.kies([1.0, 1.5, 2.0]), t2 = t1 + H.kies([4, 5, 6]), t3 = t2 + H.kies([2.0, 3.0]), tq = t2 + (t3 - t2) / 2;
        const kn = [[0, 0], [t1, v], [t2, v], [t3, 0], [12, 0]]; const vq = v * (t3 - tq) / (t3 - t2);
        const h = v * t1 / 2 + v * (t2 - t1) + (v + vq) / 2 * (tq - t2);
        const fig = vt({ x: { max: 12, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 5, stap: 0.25, elke: 4, lab: 'v (m s⁻¹)' }, lijnen: [kn] });
        return { tekst: `Het diagram geeft de snelheid van een lift die vanaf de begane grond omhoog gaat.<br>Bepaal op welke hoogte de lift is op <i>t</i> = ${H.f(tq, 2)} s.`, fig, antw: h, dim: 'L', sig: 2, eenheid: 'm', marge: 0.04,
          valk: [[v * t1 / 2 + v * (t2 - t1) + v * (t3 - t2) / 2, 'Dat is de hoogte als de lift stilstaat. Neem alleen de oppervlakte tot <i>t</i> = ' + H.f(tq, 2) + ' s.'], [v * t1 / 2 + v * (t2 - t1), 'Ook tijdens het remmen tot dat tijdstip stijgt de lift nog.']],
          uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram van de lift'], 'hoogte = oppervlakte tot <i>t</i> = ' + H.f(tq, 2) + ' s', [`Optrekken (driehoek): ½ × ${H.f(t1, 2)} × ${H.f(v, 2)} = ${H.f(v * t1 / 2, 3)} m`, `Constant (rechthoek): ${H.f(t2 - t1, 2)} × ${H.f(v, 2)} = ${H.f(v * (t2 - t1), 3)} m`, `Remmen tot ${H.f(tq, 2)} s (trapezium): snelheid zakt van ${H.f(v, 2)} naar ${H.f(vq, 3)} m s⁻¹, dus ½ × (${H.f(v, 2)} + ${H.f(vq, 3)}) × ${H.f(tq - t2, 2)} = ${H.f((v + vq) / 2 * (tq - t2), 3)} m`, `Hoogte: ${H.f(h, 3)} m`]) }; } },
    /* /VWO-EXTRA */
  ]}
  ]
};
})();
