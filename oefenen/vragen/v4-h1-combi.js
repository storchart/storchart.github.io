/* Individueel oefenen – Combineren VWO 4 · H1 Beweging, sinds 16 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §1.1 + §1.2', '§1.1 t/m §1.3', '§1.1 t/m §1.4' en '§1.1 t/m §1.5' van; de engine verdeelt de paragrafen evenredig.
   Niveau zoals Rekenen – gevorderd. Standaardroute zoals in H1: v_gem = (v_begin + v_eind)/2 en s = v_gem·t (geen s = ½at²);
   raaklijnen staan getekend in de figuur; geen Pythagoras. Gebruikt window.V4H1 uit v4-h1-1.js.
   Geen opgaven uit v4-h1-toets.js hergebruikt (wielrennen, bal omhoog, sprinter, afgebroken start, vrachtwagen inhalen, liftrit).
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const V = window.V4H1, G = 9.81;
const LET = t => `<span class="let">${t}</span>`;
const AF = p => LET(`Aflezen: je antwoord mag ${p}% afwijken.`);
const raakBer = (H, seg, ex, ey, ux, uy) => {
  const dy = seg[1][1] - seg[0][1], dt = seg[1][0] - seg[0][0];
  return [`Kies twee punten ver uit elkaar op de raaklijn, bijv. (${H.f(seg[0][0], 2)} ${ux}; ${H.f(seg[0][1], 2)} ${uy}) en (${H.f(seg[1][0], 2)} ${ux}; ${H.f(seg[1][1], 2)} ${uy})`,
    `${ex} = ${H.f(dy, 3)} ${uy}, ${ey} = ${H.f(dt, 3)} ${ux}`];
};
const opp = kn => { let s = 0; for (let i = 1; i < kn.length; i++) s += (kn[i][1] + kn[i - 1][1]) / 2 * (kn[i][0] - kn[i - 1][0]); return s; };

const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §1.1 + §1.2 ═══════════ */
add([1, 2], { id: 'k-xt-kmh', titel: 'Gemiddelde snelheid van een bus met een halte', gen(H) {
    const x1 = H.int(3, 7), t1 = H.kies([6, 8, 10]), duur = H.kies([2, 4, 6]), t2 = t1 + duur, tE = H.kies([20, 24, 28, 30]), x2 = H.int(x1 + 4, 15);
    const kn = [[0, 0], [t1, x1], [t2, x1], [tE, x2]], v = x2 / (tE / 60);
    const fig = V.diagram({ x: { max: 30, stap: 1, elke: 5, lab: 't (min)' }, y: { max: 16, stap: 0.5, elke: 4, lab: 'x (km)' }, lijnen: [kn] });
    return { tekst: `Het (<i>x</i>,<i>t</i>)-diagram hoort bij een streekbus die onderweg bij een halte stopt.<br>Bepaal de gemiddelde snelheid van de bus over de hele rit, in km h⁻¹.`, fig, antw: v / 3.6, dim: 'v', sig: 2, eenheid: 'km h⁻¹', marge: 0.04,
      valk: [[x2 / ((tE - duur) / 60) / 3.6, 'De tijd bij de halte telt mee: gebruik de totale tijd van de rit.'], [x2 / tE / 3.6, 'Dat is km per minuut. Reken de tijd om naar uren.']],
      uitleg: H.uitw([`(<i>x</i>,<i>t</i>)-diagram in km en min`], '<i>v</i><sub>gem</sub> in km h⁻¹', [`Aflezen: de bus eindigt op <i>x</i> = ${x2} km na <i>t</i> = ${tE} min`, `De halte (horizontaal stuk van ${t1} tot ${t2} min) telt mee in de totale tijd.`, `<i>t</i> = ${tE} min = ${H.f(tE / 60, 3)} h`, `<i>v</i><sub>gem</sub> = Δ<i>x</i>/Δ<i>t</i> = ${x2} / ${H.f(tE / 60, 3)} = ${H.f(v, 3)} km h⁻¹`]) }; } });

add([1, 2], { id: 'k-vt-gem', titel: 'Afstand uit een rechte lijn in een (v,t)-diagram', gen(H) {
    const vb = H.int(2, 8), ve = H.int(vb + 4, 18), T = H.kies([6, 8, 10]), s = (vb + ve) / 2 * T;
    const fig = V.diagram({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 20, stap: 1, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [[[0, vb], [T, ve]]] });
    return { tekst: `Het (<i>v</i>,<i>t</i>)-diagram hoort bij een scooter die gelijkmatig versnelt.<br>Bepaal met de gemiddelde snelheid hoeveel meter de scooter aflegt in de ${T} s van het diagram.`, fig, antw: s, dim: 'L', sig: 2, eenheid: 'm', marge: 0.04,
      valk: [[ve * T, 'Gebruik de gemiddelde snelheid, niet de eindsnelheid.'], [(ve - vb) / 2 * T, 'De gemiddelde snelheid is (<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2, met een plusteken.']],
      uitleg: H.uitw([`Aflezen: <i>v</i><sub>begin</sub> = ${vb} m s⁻¹, <i>v</i><sub>eind</sub> = ${ve} m s⁻¹, <i>t</i> = ${T} s`], '<i>s</i>', ['Rechte lijn in het (<i>v</i>,<i>t</i>)-diagram: eenparig versneld.', `<i>v</i><sub>gem</sub> = (${vb} + ${ve})/2 = ${H.f((vb + ve) / 2, 3)} m s⁻¹`, `<i>s</i> = <i>v</i><sub>gem</sub>·<i>t</i> = ${H.f((vb + ve) / 2, 3)} × ${T} = ${H.f(s, 3)} m`]) }; } });

add([1, 2], { id: 'k-gem-kromme', type: 'twee', v: 'Een auto trekt op van 0 tot 20 m s⁻¹. In het (<i>v</i>,<i>t</i>)-diagram is de grafiek geen rechte lijn: hij wordt steeds minder steil.<br><b>Hoe groot is de gemiddelde snelheid tijdens het optrekken?</b>',
  o1: ['Groter dan 10 m s⁻¹', 'Precies 10 m s⁻¹', 'Kleiner dan 10 m s⁻¹'], a1: 0,
  o2: ['De snelheid is al snel hoog en blijft het grootste deel van de tijd boven 10 m s⁻¹', '(<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2 geldt bij elke beweging, dus precies (0 + 20)/2 = 10 m s⁻¹', 'De lijn wordt steeds minder steil, dus de auto vertraagt en zit het grootste deel onder 10 m s⁻¹'], a2: 0,
  fb1: [null, '(<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2 mag je alleen gebruiken als de (<i>v</i>,<i>t</i>)-grafiek een rechte lijn is (eenparig versneld).', 'Kijk waar de grafiek het grootste deel van de tijd ligt.'],
  fb2: [null, 'Dat geldt alleen bij een eenparig versnelde beweging.', 'De snelheid neemt nog steeds toe, alleen steeds minder snel.'],
  uitleg: '<i>v</i><sub>gem</sub> = (<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2 geldt alleen bij een rechte lijn. Hier neemt de snelheid eerst snel toe, dus de auto rijdt het grootste deel van de tijd sneller dan 10 m s⁻¹.' });

add([1, 2], { id: 'k-vt-stukken', titel: 'Gemiddelde snelheid van een rit met optrekken en remmen', gen(H) {
    const v = H.int(8, 16), t1 = H.kies([2, 3, 4]), t2 = H.kies([6, 7]), T = H.kies([9, 10]);
    const kn = [[0, 0], [t1, v], [t2, v], [T, 0]], s = opp(kn), vg = s / T;
    const fig = V.diagram({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 18, stap: 1, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [kn] });
    return { tekst: `Het (<i>v</i>,<i>t</i>)-diagram hoort bij een robotkarretje dat optrekt, constant rijdt en remt.<br>Bereken de gemiddelde snelheid van het karretje over de hele rit. Bereken daarvoor eerst de afstand van elk stuk.`, fig, antw: vg, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.04,
      valk: [[v / 2, 'Je kunt niet (<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2 over de hele rit nemen: de rit bestaat uit drie stukken.']],
      uitleg: H.uitw([`Aflezen: <i>v</i><sub>max</sub> = ${v} m s⁻¹; optrekken 0–${t1} s, constant ${t1}–${t2} s, remmen ${t2}–${T} s`], '<i>v</i><sub>gem</sub>', [`Optrekken: <i>s</i>₁ = (0 + ${v})/2 × ${t1} = ${H.f(v / 2 * t1, 3)} m`, `Constant: <i>s</i>₂ = ${v} × ${t2 - t1} = ${v * (t2 - t1)} m`, `Remmen: <i>s</i>₃ = (${v} + 0)/2 × ${T - t2} = ${H.f(v / 2 * (T - t2), 3)} m`, `<i>s</i> = ${H.f(s, 3)} m → <i>v</i><sub>gem</sub> = ${H.f(s, 3)} / ${T} = ${H.f(vg, 3)} m s⁻¹`]) }; } });

/* ═══════════ §1.1/§1.2 + §1.3 ═══════════ */
add([1, 3], { id: 'k-xt-raak-door', titel: 'Na het optrekken met constante snelheid verder', gen(H) {
    const c = H.kies([0.4, 0.5, 0.6]), t0 = H.kies([3, 4, 5]), f = t => c * t * t, ymax = 40;
    const r = V.raak(f, t0, { x: [0, 10], y: [0, ymax] }), x0 = f(t0), X = H.kies([100, 120, 150, 200]), t = t0 + (X - x0) / r.v;
    const fig = V.diagram({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: ymax, stap: 1, elke: 5, lab: 'x (m)' }, lijnen: [V.kromme(f, 0, t0)], raak: r.seg, punten: [[t0, x0]] });
    return { tekst: `Een auto trekt op vanuit stilstand. Het diagram geeft de plaats tot <i>t</i> = ${t0} s; de raaklijn op <i>t</i> = ${t0} s is getekend (stippellijn). Vanaf <i>t</i> = ${t0} s rijdt de auto met constante snelheid verder.<br>Bepaal op welk tijdstip de auto op <i>x</i> = ${X} m is.`, fig, antw: t, dim: 't', sig: 2, eenheid: 's', marge: 0.06,
      valk: [[(X - x0) / r.v, 'Dat is de tijd vanaf <i>t</i> = ' + t0 + ' s. Tel de eerste ' + t0 + ' s er nog bij op.'], [X / r.v, 'De auto was op <i>t</i> = ' + t0 + ' s al ' + H.f(x0, 2) + ' m verder: hij hoeft alleen het laatste stuk met constante snelheid.']],
      uitleg: H.uitw([`raaklijn op <i>t</i> = ${t0} s`, `<i>x</i>(${t0} s) = ${H.f(x0, 3)} m (aflezen)`], `<i>t</i> bij <i>x</i> = ${X} m`, [...raakBer(H, r.seg, 'Δ<i>x</i>', 'Δ<i>t</i>', 's', 'm'), `<i>v</i> = Δ<i>x</i>/Δ<i>t</i> = ${H.f(r.v, 3)} m s⁻¹ (helling van de raaklijn)`, `Nog af te leggen: ${X} − ${H.f(x0, 3)} = ${H.f(X - x0, 3)} m → Δ<i>t</i> = ${H.f(X - x0, 3)} / ${H.f(r.v, 3)} = ${H.f((X - x0) / r.v, 3)} s`, `<i>t</i> = ${t0} + ${H.f((X - x0) / r.v, 3)} = ${H.f(t, 3)} s`, AF(6)]) }; } });

add([1, 3], { id: 'k-top-xt', type: 'twee', v: 'In het (<i>x</i>,<i>t</i>)-diagram van een recht omhoog gegooide bal (<i>x</i> = hoogte) heeft de grafiek een top.<br><b>Hoe groot is de snelheid van de bal op het tijdstip van de top?</b>',
  o1: ['0 m s⁻¹', 'Maximaal', 'Negatief'], a1: 0,
  o2: ['De raaklijn in de top is horizontaal: de helling is 0', 'In de top is de bal het hoogst, dus het snelst', 'Na de top daalt de grafiek'], a2: 0,
  fb1: [null, 'De bal is het snelst bij het loslaten, niet in de top.', 'Pas na de top is de snelheid negatief (omlaag).'],
  fb2: [null, 'Hoogte en snelheid zijn verschillende dingen.', 'Dat is waar, maar zegt niets over de snelheid ín de top.'],
  uitleg: 'De snelheid is de helling van de raaklijn aan het (<i>x</i>,<i>t</i>)-diagram. In de top is de raaklijn horizontaal, dus <i>v</i> = 0: de bal gaat daar van omhoog (positief) naar omlaag (negatief).' });

add([2, 3], { id: 'k-xt-inhalen', titel: 'Wanneer haalt A B in? (buiten het diagram)', gen(H) {
    const x0 = H.kies([40, 50, 60]), vA = H.kies([8, 9, 10]), vB = H.kies([3, 4, 5]), t = x0 / (vA - vB);
    if (t < 10.5) return this.gen(H);
    const fig = V.diagram({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 120, stap: 5, elke: 4, lab: 'x (m)' }, lijnen: [{ p: [[0, 0], [10, vA * 10]], naam: 'auto A' }, { p: [[0, x0], [10, x0 + vB * 10]], naam: 'fiets B' }] });
    return { tekst: `Een auto A rijdt met constante snelheid achter een fietser B aan. Het (<i>x</i>,<i>t</i>)-diagram loopt maar tot <i>t</i> = 10 s; ze blijven daarna even hard rijden.<br>Bepaal op welk tijdstip de auto de fietser inhaalt.`, fig, antw: t, dim: 't', sig: 2, eenheid: 's', marge: 0.05,
      valk: [[x0 / vA, 'De fietser rijdt ook door. Gebruik het snelheidsverschil.'], [x0 / (vA + vB), 'Ze rijden dezelfde kant op: trek de snelheden van elkaar af.']],
      uitleg: H.uitw(['twee rechte lijnen in het (<i>x</i>,<i>t</i>)-diagram'], '<i>t</i> van inhalen', [`Helling A: <i>v</i><sub>A</sub> = ${vA * 10} / 10 = ${vA} m s⁻¹`, `Helling B: <i>v</i><sub>B</sub> = (${x0 + vB * 10} − ${x0}) / 10 = ${vB} m s⁻¹`, `Voorsprong op <i>t</i> = 0: ${x0} m; die wordt elke seconde ${vA - vB} m kleiner.`, `<i>t</i> = ${x0} / ${vA - vB} = ${H.f(t, 3)} s`, AF(5)]) }; } });

add([2, 3], { id: 'k-raak-afstand', type: 'twee', v: 'Een auto trekt vanuit stilstand eenparig versneld op. In het (<i>x</i>,<i>t</i>)-diagram is de raaklijn op <i>t</i> = 10 s getekend; die heeft een helling van 20 m s⁻¹.<br><b>Hoeveel meter heeft de auto in die 10 s afgelegd?</b>',
  o1: ['100 m', '200 m', '400 m'], a1: 0,
  o2: ['<i>v</i><sub>gem</sub> = (0 + 20)/2 = 10 m s⁻¹, dus <i>s</i> = 10 × 10 = 100 m', '<i>s</i> = <i>v</i>·<i>t</i> = 20 × 10 = 200 m', 'De helling van de raaklijn is de afgelegde afstand per 10 s'], a2: 0,
  fb1: [null, 'Je rekent dan met de eindsnelheid alsof de auto de hele tijd 20 m s⁻¹ reed.', 'Te groot.'],
  fb2: [null, 'De auto reed niet de hele tijd 20 m s⁻¹: hij begon bij 0.', 'De helling is de snelheid op <i>t</i> = 10 s.'],
  uitleg: 'De helling van de raaklijn is de snelheid op dat moment: 20 m s⁻¹. Eenparig versneld vanuit stilstand: <i>v</i><sub>gem</sub> = 10 m s⁻¹, dus <i>s</i> = 10 × 10 = 100 m.' });

/* ═══════════ … + §1.4 ═══════════ */
add([1, 4], { id: 'k-achteruit-remmen', titel: 'Remmen tijdens achteruitrijden (teken!)', gen(H) {
    const v = H.n(1.5, 4.0, 2), t = H.n(0.8, 2.5, 2), a = v.v / t.v;
    return { tekst: `Een auto rijdt achteruit een parkeervak uit met een snelheid van ${v.t} m s⁻¹. Vooruit rekenen we positief. De bestuurder remt en staat ${t.t} s later stil.<br>Bereken de versnelling van de auto tijdens het remmen. Let op het teken.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
      valk: [[-a, 'Achteruit is de beginsnelheid negatief: Δ<i>v</i> = 0 − (−' + v.t + ') is positief.']],
      uitleg: H.uitw([`<i>v</i><sub>begin</sub> = −${v.t} m s⁻¹ (achteruit)`, `<i>v</i><sub>eind</sub> = 0 m s⁻¹, Δ<i>t</i> = ${t.t} s`], '<i>a</i>', [`Δ<i>v</i> = <i>v</i><sub>eind</sub> − <i>v</i><sub>begin</sub> = 0 − (−${v.t}) = +${v.t} m s⁻¹`, `<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${v.t} / ${t.t} = +${H.f(a, 3)} m s⁻²`, LET('Remmen tijdens achteruitrijden geeft een positieve versnelling: de snelheid gaat van negatief naar 0.')]) }; } });

add([1, 4], { id: 'k-top-a', type: 'twee', v: 'Een bal wordt recht omhoog gegooid. Omhoog is positief; verwaarloos de luchtweerstand.<br><b>Hoe groot is de versnelling van de bal in het hoogste punt?</b>',
  o1: ['−9,81 m s⁻²', '0 m s⁻²', '+9,81 m s⁻²'], a1: 0,
  o2: ['De snelheid verandert ook in het hoogste punt: van positief naar negatief', 'In het hoogste punt staat de bal stil, dus is er geen versnelling', 'De bal valt daarna naar beneden, dus de versnelling wordt dan pas −9,81'], a2: 0,
  fb1: [null, 'De snelheid is daar 0, maar de snelheid verandert nog steeds.', 'Let op het teken: de valversnelling is omlaag gericht.'],
  fb2: [null, '<i>v</i> = 0 betekent niet <i>a</i> = 0: de snelheid gaat er van + naar −.', 'De valversnelling werkt de hele beweging, ook op weg omhoog.'],
  uitleg: 'Tijdens de hele vlucht is de versnelling −9,81 m s⁻² (omlaag). In het hoogste punt is <i>v</i> = 0, maar de snelheid blijft veranderen: elke seconde 9,81 m s⁻¹ meer naar beneden.' });

add([2, 4], { id: 'k-trein-optrekken', titel: 'Afstand van een optrekkende trein', gen(H) {
    const v = H.kies([80, 100, 120, 140, 160]), a = H.kies([0.40, 0.50, 0.60, 0.80]), vs = v / 3.6, t = vs / a, s = vs / 2 * t;
    return { tekst: `Een trein trekt vanuit stilstand eenparig versneld op met een versnelling van ${H.f(a, 2)} m s⁻² tot ${v} km h⁻¹.<br>Bereken hoeveel meter de trein aflegt tijdens het optrekken.`, antw: s, dim: 'L', sig: 2, eenheid: H.kies(['m', 'km']),
      valk: [[vs * t, 'Gebruik de gemiddelde snelheid (0 + <i>v</i><sub>eind</sub>)/2, niet de eindsnelheid.'], [s * 3.6 * 3.6, 'Reken km h⁻¹ eerst om naar m s⁻¹.']],
      uitleg: H.uitw([`<i>a</i> = ${H.f(a, 2)} m s⁻²`, `<i>v</i><sub>eind</sub> = ${v} km h⁻¹ = ${H.f(vs, 3)} m s⁻¹`], '<i>s</i>', [`<i>t</i> = Δ<i>v</i>/<i>a</i> = ${H.f(vs, 3)} / ${H.f(a, 2)} = ${H.f(t, 3)} s`, `<i>v</i><sub>gem</sub> = (0 + ${H.f(vs, 3)})/2 = ${H.f(vs / 2, 3)} m s⁻¹`, `<i>s</i> = <i>v</i><sub>gem</sub>·<i>t</i> = ${H.f(vs / 2, 3)} × ${H.f(t, 3)} = ${H.f(s, 3)} m`]) }; } });

add([2, 4], { id: 'k-put', titel: 'Diepte van een put met een vallende steen', gen(H) {
    const t = H.n(1.2, 3.0, 2), v = G * t.v, s = v / 2 * t.v;
    return { tekst: `Je laat een steen vanuit stilstand in een put vallen. Na ${t.t} s raakt de steen het water. Verwaarloos de luchtweerstand en de tijd die het geluid nodig heeft.<br>Bereken hoe diep het water onder de rand ligt.`, antw: s, dim: 'L', sig: 2, eenheid: 'm',
      valk: [[v * t.v, 'De steen valt niet de hele tijd met de eindsnelheid: gebruik <i>v</i><sub>gem</sub> = (0 + <i>v</i><sub>eind</sub>)/2.']],
      uitleg: H.uitw([`<i>t</i> = ${t.t} s, <i>v</i><sub>begin</sub> = 0`, '<i>g</i> = 9,81 m s⁻²'], '<i>s</i>', [`<i>v</i><sub>eind</sub> = <i>g</i>·<i>t</i> = 9,81 × ${t.t} = ${H.f(v, 3)} m s⁻¹`, `<i>v</i><sub>gem</sub> = (0 + ${H.f(v, 3)})/2 = ${H.f(v / 2, 3)} m s⁻¹`, `<i>s</i> = <i>v</i><sub>gem</sub>·<i>t</i> = ${H.f(v / 2, 3)} × ${t.t} = ${H.f(s, 3)} m`]) }; } });

add([3, 4], { id: 'k-xt-val', titel: 'Valversnelling op een andere planeet uit een raaklijn', gen(H) {
    const P = H.kies([['de maan', 1.62, 20, 1], ['Mars', 3.71, 50, 2.5], ['Venus', 8.87, 120, 5]]), g = P[1], t0 = H.kies([2, 3, 4]), f = t => g / 2 * t * t;
    const r = V.raak(f, t0, { x: [0, 5], y: [0, P[2]] });
    const fig = V.diagram({ x: { max: 5, stap: 0.25, elke: 4, lab: 't (s)' }, y: { max: P[2], stap: P[3], elke: 4, lab: 's (m)' }, lijnen: [V.kromme(f, 0, 5)], raak: r.seg, punten: [[t0, f(t0)]] });
    return { tekst: `Een ruimtesonde laat op ${P[0]} een steentje vanuit stilstand vallen. Er is geen luchtweerstand. Het diagram geeft de gevallen afstand <i>s</i> tegen de tijd; de raaklijn op <i>t</i> = ${t0} s is getekend.<br>Bepaal de valversnelling op ${P[0]}.`, fig, antw: g, dim: 'a', sig: 2, eenheid: 'm s⁻²', marge: 0.08,
      valk: [[r.v, 'Dat is de snelheid op <i>t</i> = ' + t0 + ' s. Deel nog door de tijd.'], [f(t0) / t0 / t0, 'Gebruik de helling van de raaklijn (de snelheid), niet <i>s</i>/<i>t</i>.']],
      uitleg: H.uitw([`raaklijn op <i>t</i> = ${t0} s`, '<i>v</i><sub>begin</sub> = 0'], '<i>g</i>', [...raakBer(H, r.seg, 'Δ<i>s</i>', 'Δ<i>t</i>', 's', 'm'), `<i>v</i>(${t0} s) = ${H.f(r.v, 3)} m s⁻¹ (helling van de raaklijn)`, `<i>g</i> = Δ<i>v</i>/Δ<i>t</i> = (${H.f(r.v, 3)} − 0) / ${t0} = ${H.f(g, 3)} m s⁻²`, AF(8)]) }; } });

add([3, 4], { id: 'k-recht-a', type: 'twee', v: 'Het (<i>x</i>,<i>t</i>)-diagram van een fietser is een schuine rechte lijn omhoog.<br><b>Hoe groot is de versnelling van de fietser?</b>',
  o1: ['0 m s⁻²', 'Constant en positief', 'Steeds groter'], a1: 0,
  o2: ['De helling, dus de snelheid, is overal even groot: Δ<i>v</i> = 0', 'Een schuine lijn betekent dat de fietser versnelt', 'Hoe hoger de lijn, hoe groter de versnelling'], a2: 0,
  fb1: [null, 'Dat zou een steeds steiler wordende lijn geven.', 'Dat zou een lijn geven die steeds sneller steiler wordt.'],
  fb2: [null, 'In een (<i>x</i>,<i>t</i>)-diagram is de helling de snelheid, niet de versnelling.', 'De hoogte van de lijn is de plaats.'],
  uitleg: 'Een rechte lijn in het (<i>x</i>,<i>t</i>)-diagram heeft overal dezelfde helling: de snelheid is constant. Dan is Δ<i>v</i> = 0 en dus <i>a</i> = 0.' });

/* ═══════════ … + §1.5 ═══════════ */
add([1, 5], { id: 'k-vt-afst-verpl', titel: 'Afgelegde afstand of verplaatsing uit een (v,t)-diagram', gen(H) {
    const v1 = H.int(4, 8), t1 = H.int(2, 3), tz = t1 + H.int(2, 3), v2 = H.int(2, 4), a = v1 / (tz - t1), t2 = tz + v2 / a;
    if (t2 > 9) return this.gen(H);
    const kn = [[0, v1], [t1, v1], [t2, -v2], [10, -v2]];
    const pos = v1 * t1 + v1 * (tz - t1) / 2, neg = v2 * (t2 - tz) / 2 + v2 * (10 - t2), wat = H.kies(['verpl', 'afst']);
    const antw = wat === 'verpl' ? pos - neg : pos + neg;
    if (Math.abs(pos - neg) < 2) return this.gen(H);
    const fig = V.diagram({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { min: -6, max: 10, stap: 1, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [kn] });
    return { tekst: `Het (<i>v</i>,<i>t</i>)-diagram hoort bij een heftruck in een magazijn. Vooruit is positief.<br>Bepaal ${wat === 'verpl' ? 'de <b>verplaatsing</b> (met teken)' : 'de <b>afgelegde afstand</b>'} van de heftruck in de 10 s van het diagram.`, fig, antw, dim: 'L', sig: 2, eenheid: 'm', marge: 0.05,
      valk: [[wat === 'verpl' ? pos + neg : pos - neg, wat === 'verpl' ? 'Dat is de afgelegde afstand. Bij de verplaatsing telt het stuk achteruit negatief.' : 'Dat is de verplaatsing. Bij de afgelegde afstand tel je ook het stuk achteruit positief op.']],
      uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram met een deel onder de <i>t</i>-as'], wat === 'verpl' ? 'verplaatsing Δ<i>x</i>' : 'afgelegde afstand <i>s</i>', [`Snijpunt met de <i>t</i>-as: <i>t</i> = ${H.f(tz, 3)} s`, `Oppervlakte boven de <i>t</i>-as (vooruit): ${v1} × ${t1} + ½ × ${H.f(tz - t1, 3)} × ${v1} = ${H.f(pos, 3)} m`, `Oppervlakte onder de <i>t</i>-as (achteruit): ½ × ${H.f(t2 - tz, 3)} × ${v2} + ${v2} × ${H.f(10 - t2, 3)} = ${H.f(neg, 3)} m`, wat === 'verpl' ? `Δ<i>x</i> = ${H.f(pos, 3)} − ${H.f(neg, 3)} = ${H.f(antw, 3)} m` : `<i>s</i> = ${H.f(pos, 3)} + ${H.f(neg, 3)} = ${H.f(antw, 3)} m`, AF(5)]) }; } });

add([1, 5], { id: 'k-vt-plaats', titel: 'Plaats bepalen met beginplaats en oppervlakte', gen(H) {
    const x0 = -H.int(2, 8) * 5, vb = H.int(1, 4), t1 = H.kies([4, 5, 6]), ve = H.int(vb + 3, 10), T = H.kies([8, 9, 10]);
    const kn = [[0, vb], [t1, ve], [10, ve]], s = opp([[0, vb], [t1, ve], [T, ve]]), x = x0 + s;
    if (Math.abs(x) < 3) return this.gen(H);
    const fig = V.diagram({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 12, stap: 0.5, elke: 4, lab: 'v (m s⁻¹)' }, lijnen: [kn] });
    return { tekst: `Een skeeleraar staat op <i>t</i> = 0 s op <i>x</i> = ${String(x0).replace('-', '−')} m (${-x0} m vóór de startstreep op <i>x</i> = 0). Het (<i>v</i>,<i>t</i>)-diagram geeft zijn snelheid.<br>Bepaal zijn plaats <i>x</i> op <i>t</i> = ${T} s.`, fig, antw: x, dim: 'L', sig: 2, eenheid: 'm', marge: 0.05,
      valk: [[s, 'Dat is de verplaatsing. Tel de beginplaats (' + String(x0).replace('-', '−') + ' m) er nog bij op.'], [s - x0, 'De beginplaats is negatief.']],
      uitleg: H.uitw([`<i>x</i>(0) = ${String(x0).replace('-', '−')} m`], `<i>x</i>(${T} s)`, [`Verplaatsing = oppervlakte onder de grafiek van 0 tot ${T} s`, `Trapezium 0–${t1} s: (${vb} + ${ve})/2 × ${t1} = ${H.f((vb + ve) / 2 * t1, 3)} m`, `Rechthoek ${t1}–${T} s: ${ve} × ${T - t1} = ${ve * (T - t1)} m`, `Δ<i>x</i> = ${H.f(s, 3)} m → <i>x</i> = ${String(x0).replace('-', '−')} + ${H.f(s, 3)} = ${H.f(x, 3)} m`, AF(5)]) }; } });

add([2, 5], { id: 'k-vt-trein-kmh', titel: 'Afstand van een treinrit uit een (v,t)-diagram in km h⁻¹ en min', gen(H) {
    const v = H.kies([80, 100, 120, 140]), t1 = H.kies([2, 3, 4]), t2 = H.int(9, 14), t3 = t2 + H.kies([2, 3]);
    const kn = [[0, 0], [t1, v], [t2, v], [t3, 0]], A = opp(kn), s = A / 60;
    const fig = V.diagram({ x: { max: 20, stap: 0.5, elke: 4, lab: 't (min)' }, y: { max: 160, stap: 5, elke: 4, lab: 'v (km h⁻¹)' }, lijnen: [kn] });
    return { tekst: `Het (<i>v</i>,<i>t</i>)-diagram hoort bij een sprinter (stoptrein) tussen twee stations. Let op de eenheden op de assen.<br>Bepaal de afstand tussen de stations in km.`, fig, antw: s * 1000, dim: 'L', sig: 2, eenheid: 'km', marge: 0.04,
      valk: [[A * 1000, 'De tijd staat in minuten en de snelheid in km h⁻¹: deel door 60.']],
      uitleg: H.uitw(['<i>v</i> in km h⁻¹, <i>t</i> in min'], '<i>s</i> in km', [`Oppervlakte (trapezium): optrekken ½ × ${t1} × ${v}, constant ${t2 - t1} × ${v}, remmen ½ × ${t3 - t2} × ${v}`, `Samen: ${H.f(A, 3)} km h⁻¹ · min`, `Omrekenen: 1 min = 1/60 h → <i>s</i> = ${H.f(A, 3)} / 60 = ${H.f(s, 3)} km`, LET('Of reken eerst om: snelheid naar km per minuut, of tijd naar uren.')]) }; } });

add([3, 5], { id: 'k-xt-naar-vt', type: 'twee', v: 'In een (<i>x</i>,<i>t</i>)-diagram wordt de grafiek van een remmende tram steeds minder steil en loopt aan het eind horizontaal.<br><b>Wat doet de (<i>v</i>,<i>t</i>)-grafiek aan het eind?</b>',
  o1: ['Hij komt op de <i>t</i>-as (<i>v</i> = 0)', 'Hij loopt horizontaal boven de <i>t</i>-as', 'Hij stijgt'], a1: 0,
  o2: ['De snelheid is de helling van de raaklijn aan het (<i>x</i>,<i>t</i>)-diagram; horizontaal betekent helling 0', 'De (<i>v</i>,<i>t</i>)-grafiek heeft dezelfde vorm als de (<i>x</i>,<i>t</i>)-grafiek; loopt de ene horizontaal, dan de andere ook', 'De plaats blijft aan het eind gelijk, dus blijft ook de snelheid gelijk aan wat hij was'], a2: 0,
  fb1: [null, 'Horizontaal in een (<i>x</i>,<i>t</i>)-diagram betekent stilstaan: <i>v</i> = 0, niet een constante snelheid ≠ 0.', 'De tram remt juist.'],
  fb2: [null, 'Alleen als die horizontale (<i>v</i>,<i>t</i>)-lijn op <i>v</i> = 0 ligt.', 'Gelijke plaats betekent dat de snelheid 0 is.'],
  uitleg: 'Steeds minder steil in (<i>x</i>,<i>t</i>) = de snelheid neemt af. Horizontaal = helling 0 = stilstand, dus de (<i>v</i>,<i>t</i>)-grafiek daalt naar de <i>t</i>-as.' });

add([4, 5], { id: 'k-vt-raak-g', titel: 'Versnelling van een raceauto met raaklijn, uitgedrukt in g', gen(H) {
    const vm = H.kies([60, 70, 80]), tau = H.kies([4, 5, 6]), t0 = H.kies([2, 3, 4]), f = t => vm * (1 - Math.exp(-t / tau));
    const r = V.raak(f, t0, { x: [0, 20], y: [0, 90] }), n = r.v / G;
    const fig = V.diagram({ x: { max: 20, stap: 0.5, elke: 4, lab: 't (s)' }, y: { max: 90, stap: 2.5, elke: 4, lab: 'v (m s⁻¹)' }, lijnen: [V.kromme(f, 0, 20)], raak: r.seg, punten: [[t0, f(t0)]] });
    return { tekst: `Het (<i>v</i>,<i>t</i>)-diagram hoort bij een raceauto die vanuit stilstand optrekt. De raaklijn op <i>t</i> = ${t0} s is getekend (stippellijn).<br>Bepaal de versnelling op <i>t</i> = ${t0} s, uitgedrukt in <i>g</i> (<i>g</i> = 9,81 m s⁻²).`, fig, antw: n, dim: '-', sig: 2, marge: 0.08,
      valk: [[r.v, 'Dat is de versnelling in m s⁻². Deel nog door 9,81.'], [f(t0) / t0 / G, 'Dat is de gemiddelde versnelling vanaf <i>t</i> = 0. Gebruik de helling van de raaklijn.']],
      uitleg: H.uitw([`raaklijn op <i>t</i> = ${t0} s`, '<i>g</i> = 9,81 m s⁻²'], '<i>a</i> in <i>g</i>', [...raakBer(H, r.seg, 'Δ<i>v</i>', 'Δ<i>t</i>', 's', 'm s⁻¹'), `<i>a</i> = (Δ<i>v</i>/Δ<i>t</i>)<sub>raaklijn</sub> = ${H.f(r.v, 3)} m s⁻²`, `${H.f(r.v, 3)} / 9,81 = ${H.f(n, 3)} <i>g</i>`, AF(8)]) }; } });

add([4, 5], { id: 'k-val-opp', titel: 'Valafstand tussen twee tijdstippen met de oppervlakte', gen(H) {
    const t1 = H.kies([0.5, 1.0, 1.5]), t2 = t1 + H.kies([0.5, 1.0, 1.5]), v1 = G * t1, v2 = G * t2, s = (v1 + v2) / 2 * (t2 - t1);
    const fig = V.diagram({ x: { max: 3, stap: 0.1, elke: 5, lab: 't (s)' }, y: { max: 30, stap: 1, elke: 5, lab: 'v (m s⁻¹)' }, lijnen: [[[0, 0], [3, 3 * G]]], vul: [{ p: [[t1, v1], [t2, v2]] }] });
    return { tekst: `Een appel valt vanuit stilstand uit een hoge boom; verwaarloos de luchtweerstand. Het (<i>v</i>,<i>t</i>)-diagram is getekend; de snelheden bereken je zelf met de valversnelling.<br>Bereken hoeveel meter de appel valt tussen <i>t</i> = ${H.f(t1, 2)} s en <i>t</i> = ${H.f(t2, 2)} s (het gekleurde stuk).`, fig, antw: s, dim: 'L', sig: 2, eenheid: 'm',
      valk: [[v2 / 2 * t2, 'Dat is de valafstand vanaf <i>t</i> = 0. Neem alleen het gekleurde stuk.'], [v2 * (t2 - t1), 'De snelheid is niet de hele tijd ' + H.f(v2, 3) + ' m s⁻¹: neem de oppervlakte van het trapezium.']],
      uitleg: H.uitw([`<i>t</i>₁ = ${H.f(t1, 2)} s, <i>t</i>₂ = ${H.f(t2, 2)} s`, '<i>g</i> = 9,81 m s⁻²'], '<i>s</i>', [`<i>v</i>₁ = <i>g</i>·<i>t</i>₁ = ${H.f(v1, 3)} m s⁻¹ en <i>v</i>₂ = <i>g</i>·<i>t</i>₂ = ${H.f(v2, 3)} m s⁻¹`, `Oppervlakte trapezium = (${H.f(v1, 3)} + ${H.f(v2, 3)})/2 × ${H.f(t2 - t1, 2)} = ${H.f(s, 3)} m`]) }; } });

window.COMBI.v4h1 = L;
})();
