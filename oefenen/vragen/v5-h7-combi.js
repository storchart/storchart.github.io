/* Individueel oefenen – Combineren VWO 5 · H7 Kracht en evenwicht, sinds 17 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §7.1 + §7.2', '§7.1 t/m §7.3' en '§7.1 t/m §7.4' van; de engine verdeelt de paragrafen evenredig.
   Niveau zoals Rekenen – gevorderd. Zoals in de paragrafen: 'rekenmachine op graden', F_w,s,max = fF_N staat in de vraag,
   g = 9,81 m s⁻²; s = v_gem·t (geen s = ½at²). Geen opgaven uit v5-h7-toets.js hergebruikt (handboog, buigzaamheid, katapult,
   drie touwen, onderzeeër, fietser op helling, skiester, klep).
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const G = 9.81, rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
const Fz = '<i>F</i><sub>z</sub>', FN = '<i>F</i><sub>N</sub>', Fres = '<i>F</i><sub>res</sub>', Fw = '<i>F</i><sub>w</sub>';
const GR = ' Zet je rekenmachine op graden.';
const WR = 'Voor de maximale schuifwrijvingskracht geldt <i>F</i><sub>w,s,max</sub> = <i>fF</i><sub>N</sub>.';
const LET = t => `<span class="let">${t}</span>`;
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §7.1 + §7.2 ═══════════ */
add([1, 2], { id: 'k-hijs-twee-stroppen', titel: 'Hijsen met twee stroppen en versnelling', gen(H) {
    const m = H.n(400, 1500, 2), a = H.kies([25, 30, 35, 40, 45]), ac = H.n(0.30, 1.5, 2), T = m.v * (G + ac.v) / (2 * Math.cos(rad(a)));
    return { tekst: `Een kraan hijst een betonblok van ${m.t} kg met twee even lange stroppen. Elke strop maakt een hoek van ${a}° met de verticaal. Het blok versnelt omhoog met ${ac.t} m s⁻².<br>Bereken de spankracht in één strop.${GR}`, antw: T, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
      valk: [[m.v * G / (2 * Math.cos(rad(a))), 'Het blok versnelt: de stroppen moeten ook nog <i>ma</i> leveren.'], [m.v * (G + ac.v) / 2, 'Alleen de verticale component van de spankracht draagt het blok: deel nog door cos ' + a + '°.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>a</i> = ${ac.t} m s⁻² omhoog`, `hoek met de verticaal ${a}°`], '<i>F</i><sub>span</sub>', [`Tweede wet van Newton (verticaal): 2<i>F</i><sub>span</sub> cos ${a}° − ${Fz} = <i>ma</i>`, `2<i>F</i><sub>span</sub> cos ${a}° = <i>m</i>(<i>g</i> + <i>a</i>) = ${m.t} × (9,81 + ${ac.t}) = ${H.f(m.v * (G + ac.v), 3)} N`, `<i>F</i><sub>span</sub> = ${H.f(m.v * (G + ac.v), 3)} / (2 × cos ${a}°) = ${H.f(T, 3)} N`]) }; } });

add([1, 2], { id: 'k-sleepboten', titel: 'Twee sleepboten trekken een schip', gen(H) {
    const F = H.n(20, 60, 2), th = H.kies([15, 20, 25, 30]), Fw0 = H.n(10, 40, 2), m = H.n(2.0, 8.0, 2), S = 2 * F.v * Math.cos(rad(th)), a = (S - Fw0.v) * 1e3 / (m.v * 1e6);
    if (S - Fw0.v < 5) return this.gen(H);
    return { tekst: `Twee sleepboten trekken een vrachtschip van ${m.t}·10⁶ kg. Elke sleepboot trekt met ${F.t} kN; de kabels maken elk een hoek van ${th}° met de vaarrichting, aan weerszijden. De weerstandskracht van het water is ${Fw0.t} kN.<br>Bereken de versnelling van het schip.${GR}`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
      valk: [[(2 * F.v - Fw0.v) * 1e3 / (m.v * 1e6), 'De kabels staan onder een hoek: alleen de component langs de vaarrichting telt mee.'], [S * 1e3 / (m.v * 1e6), 'Vergeet de weerstandskracht van het water niet.']],
      uitleg: H.uitw([`<i>F</i> = ${F.t} kN per boot onder ${th}°`, `${Fw} = ${Fw0.t} kN, <i>m</i> = ${m.t}·10⁶ kg`], '<i>a</i>', [`Somkracht van de kabels (de zijwaartse delen heffen elkaar op): 2 × ${F.t} × cos ${th}° = ${H.f(S, 3)} kN`, `${Fres} = ${H.f(S, 3)} − ${Fw0.t} = ${H.f(S - Fw0.v, 3)} kN`, `<i>a</i> = ${Fres}/<i>m</i> = ${H.f((S - Fw0.v) * 1e3, 3)} / ${H.f(m.v * 1e6, 3)} = ${H.f(a, 3)} m s⁻²`]) }; } });

add([1, 2], { id: 'k-ijs-loodrecht', titel: 'Twee loodrechte krachten op het ijs', gen(H) {
    const F1 = H.n(20, 80, 2), F2 = H.n(20, 80, 2), m = H.n(15, 60, 2), S = Math.hypot(F1.v, F2.v), a = S / m.v, t = H.n(2.0, 5.0, 2), v = a * t.v;
    return { tekst: `Twee kinderen trekken een slee (${m.t} kg, met inhoud) vanuit stilstand over glad ijs. Het ene kind trekt horizontaal met ${F1.t} N naar het noorden, het andere horizontaal met ${F2.t} N naar het oosten. Verwaarloos de wrijving.<br>Bereken de snelheid van de slee na ${t.t} s.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
      valk: [[(F1.v + F2.v) / m.v * t.v, 'De krachten staan loodrecht op elkaar: tel ze op met Pythagoras.']],
      uitleg: H.uitw([`<i>F</i>₁ = ${F1.t} N, <i>F</i>₂ = ${F2.t} N (loodrecht)`, `<i>m</i> = ${m.t} kg, <i>t</i> = ${t.t} s`], '<i>v</i>', [`${Fres} = √(${F1.t}² + ${F2.t}²) = ${H.f(S, 3)} N`, `<i>a</i> = ${Fres}/<i>m</i> = ${H.f(S, 3)} / ${m.t} = ${H.f(a, 3)} m s⁻²`, `<i>v</i> = <i>at</i> = ${H.f(a, 3)} × ${t.t} = ${H.f(v, 3)} m s⁻¹`]) }; } });

add([1, 2], { id: 'k-twee-touwen-som', type: 'twee', v: 'Een schilderij hangt stil aan twee touwen die elk schuin omhoog naar een spijker lopen.<br><b>Hoe groot is de som van de grootte van de twee spankrachten (<i>F</i>₁ + <i>F</i>₂) vergeleken met de zwaartekracht?</b>',
  o1: ['Groter dan ' + Fz, 'Gelijk aan ' + Fz, 'Kleiner dan ' + Fz], a1: 0,
  o2: ['Alleen de vectorsom is gelijk aan ' + Fz + '; de horizontale delen heffen elkaar op en dragen niets', 'Bij evenwicht is ' + Fres + ' = 0, dus de twee spankrachten samen zijn even groot als ' + Fz + ': <i>F</i>₁ + <i>F</i>₂ = ' + Fz, 'Schuine touwen dragen minder dan rechte touwen: een deel van ' + Fz + ' wordt door de spijker gedragen'], a2: 0,
  fb1: [null, 'Dat geldt alleen als de touwen verticaal hangen.', 'De touwen moeten samen minstens ' + Fz + ' verticaal leveren.'],
  fb2: [null, 'Je moet krachten als vectoren optellen (eerste wet + parallellogram), niet als getallen.', 'Juist andersom: schuine touwen moeten harder trekken.'],
  uitleg: 'Evenwicht (eerste wet van Newton): de vectorsom van de spankrachten is even groot als ' + Fz + ' en wijst omhoog. Omdat de touwen schuin staan, is de som van hun groottes groter dan ' + Fz + '.' });

/* ═══════════ … + §7.3 ═══════════ */
add([1, 3], { id: 'k-grasmaaier', titel: 'Grasmaaier duwen: versnelling met wrijving', gen(H) {
    const m = H.n(15, 35, 2), F = H.n(80, 160, 2), al = H.kies([30, 35, 40, 45]), f = H.kies([0.20, 0.25, 0.30, 0.35]);
    const Fx = F.v * Math.cos(rad(al)), FNv = m.v * G + F.v * Math.sin(rad(al)), Fwv = f * FNv, a = (Fx - Fwv) / m.v;
    if (a < 0.3) return this.gen(H);
    return { tekst: `Je duwt een grasmaaier (${m.t} kg) over een vlak grasveld. Je duwt met ${F.t} N langs de duwstang, die een hoek van ${al}° met de grond maakt (schuin naar beneden). De wrijvingscoëfficiënt is ${H.f(f, 2)}; neem aan dat de wrijvingskracht gelijk is aan <i>fF</i><sub>N</sub>.<br>Bereken de versnelling van de grasmaaier.${GR}`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
      valk: [[(Fx - f * m.v * G) / m.v, 'Door schuin omlaag te duwen wordt de normaalkracht groter dan ' + Fz + '.'], [(F.v - Fwv) / m.v, 'Alleen de horizontale component van de duwkracht versnelt de maaier.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>F</i> = ${F.t} N onder ${al}° omlaag`, `<i>f</i> = ${H.f(f, 2)}`], '<i>a</i>', [`<i>F</i><sub>x</sub> = ${F.t} cos ${al}° = ${H.f(Fx, 3)} N; <i>F</i><sub>y</sub> = ${F.t} sin ${al}° = ${H.f(F.v * Math.sin(rad(al)), 3)} N (omlaag)`, `Verticaal evenwicht: ${FN} = ${Fz} + <i>F</i><sub>y</sub> = ${H.f(m.v * G, 3)} + ${H.f(F.v * Math.sin(rad(al)), 3)} = ${H.f(FNv, 3)} N`, `${Fw} = <i>f</i>${FN} = ${H.f(Fwv, 3)} N`, `<i>a</i> = (<i>F</i><sub>x</sub> − ${Fw})/<i>m</i> = (${H.f(Fx, 3)} − ${H.f(Fwv, 3)}) / ${m.t} = ${H.f(a, 3)} m s⁻²`]) }; } });

add([1, 3], { id: 'k-kist-max-trek', titel: 'Hoe hard moet je trekken voordat de kist schuift?', gen(H) {
    const m = H.n(30, 80, 2), al = H.kies([20, 25, 30, 35]), f = H.kies([0.40, 0.45, 0.50, 0.55, 0.60]), c = Math.cos(rad(al)), s = Math.sin(rad(al));
    const F = f * m.v * G / (c + f * s);
    return { tekst: `Je trekt met een touw aan een kist van ${m.t} kg die op een vlakke vloer staat. Het touw maakt een hoek van ${al}° met de vloer (schuin omhoog). De schuifwrijvingscoëfficiënt is ${H.f(f, 2)}. ${WR}<br>Bereken hoe groot de spankracht in het touw minstens moet zijn om de kist te laten schuiven.${GR}`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
      valk: [[f * m.v * G / c, 'Doordat je schuin omhoog trekt, wordt de normaalkracht kleiner dan ' + Fz + '.'], [f * m.v * G, 'Alleen de horizontale component van de trekkracht duwt de kist vooruit, en ' + FN + ' is kleiner dan ' + Fz + '.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, touw onder ${al}°`, `<i>f</i> = ${H.f(f, 2)}`], '<i>F</i><sub>min</sub>', [`Horizontaal: <i>F</i> cos ${al}° = <i>F</i><sub>w,s,max</sub> = <i>f</i>${FN}`, `Verticaal: ${FN} = ${Fz} − <i>F</i> sin ${al}° = ${H.f(m.v * G, 3)} − <i>F</i> × ${H.f(s, 3)}`, `<i>F</i> × ${H.f(c, 3)} = ${H.f(f, 2)} × (${H.f(m.v * G, 3)} − ${H.f(s, 3)}<i>F</i>)`, `<i>F</i> = ${H.f(f * m.v * G, 3)} / (${H.f(c, 3)} + ${H.f(f * s, 3)}) = ${H.f(F, 3)} N`]) }; } });

add([1, 3], { id: 'k-trek-duw', type: 'twee', v: 'Je wilt een zware slee over vlakke sneeuw verplaatsen. Je kunt hem met een touw schuin omhoog trekken, of met een stok schuin omlaag duwen, steeds onder dezelfde hoek en met dezelfde kracht.<br><b>Bij welke manier is de wrijvingskracht het kleinst?</b>',
  o1: ['Schuin omhoog trekken', 'Schuin omlaag duwen', 'Dat maakt niet uit'], a1: 0,
  o2: ['De verticale component van de trekkracht maakt ' + FN + ' kleiner, en ' + Fw + ' = <i>f</i>' + FN, 'Bij trekken is de horizontale component groter, dus blijft er minder wrijving over', 'De wrijvingskracht hangt alleen af van de ondergrond, en die is gelijk'], a2: 0,
  fb1: [null, 'Bij duwen wijst de verticale component omlaag: ' + FN + ' wordt juist groter.', 'De normaalkracht verschilt.'],
  fb2: [null, 'Bij dezelfde hoek en kracht is de horizontale component even groot.', 'Ook ' + FN + ' doet mee: ' + Fw + ' = <i>f</i>' + FN + '.'],
  uitleg: 'Ontbind de kracht: bij trekken wijst <i>F</i><sub>y</sub> omhoog, dus ' + FN + ' = ' + Fz + ' − <i>F</i><sub>y</sub>; bij duwen ' + FN + ' = ' + Fz + ' + <i>F</i><sub>y</sub>. Kleinere ' + FN + ' geeft kleinere wrijving.' });

/* ═══════════ … + §7.4 ═══════════ */
add([1, 4], { id: 'k-helling-omhoog-glijden', titel: 'Hoe ver glijdt een blok de helling op?', gen(H) {
    const v0 = H.n(2.0, 6.0, 2), al = H.kies([15, 20, 25, 30]), f = H.kies([0.15, 0.20, 0.25, 0.30]), a = G * (Math.sin(rad(al)) + f * Math.cos(rad(al))), t = v0.v / a, s = v0.v / 2 * t;
    return { tekst: `Een houten blok krijgt onderaan een helling van ${al}° een duw en glijdt met ${v0.t} m s⁻¹ de helling op. De wrijvingskracht is <i>fF</i><sub>N</sub> met <i>f</i> = ${H.f(f, 2)}.<br>Bereken hoe ver het blok langs de helling omhoog glijdt.${GR}`, antw: s, dim: 'L', sig: 2, eenheid: H.kies(['m', 'cm']),
      valk: [[v0.v ** 2 / (2 * G * Math.sin(rad(al))), 'Ook de wrijving remt het blok af, en die werkt bij omhoog glijden langs de helling omlaag.'], [v0.v ** 2 / (2 * G * (Math.sin(rad(al)) - f * Math.cos(rad(al)))), 'Bij omhoog glijden wijst de wrijving óók omlaag: tel de krachten op.']],
      uitleg: H.uitw([`<i>v</i><sub>begin</sub> = ${v0.t} m s⁻¹, helling ${al}°`, `<i>f</i> = ${H.f(f, 2)}`], '<i>s</i>', [`Langs de helling omlaag: <i>F</i><sub>z,∥</sub> = <i>mg</i> sin ${al}° en ${Fw} = <i>f</i>${FN} = <i>fmg</i> cos ${al}°`, `<i>a</i> = <i>g</i>(sin ${al}° + <i>f</i> cos ${al}°) = ${H.f(a, 3)} m s⁻² (vertraging)`, `<i>t</i> = Δ<i>v</i>/<i>a</i> = ${v0.t} / ${H.f(a, 3)} = ${H.f(t, 3)} s`, `<i>s</i> = <i>v</i><sub>gem</sub>·<i>t</i> = (${v0.t}/2) × ${H.f(t, 3)} = ${H.f(s, 3)} m`, LET('De massa valt weg: die heb je niet nodig.')]) }; } });

add([1, 4], { id: 'k-helling-remmen', titel: 'Remmen op een dalende weg', gen(H) {
    const v = H.kies([50, 60, 70, 80, 90]), al = H.kies([4, 5, 6, 8, 10]), f = H.kies([0.50, 0.60, 0.70, 0.80]), vs = v / 3.6, a = G * (f * Math.cos(rad(al)) - Math.sin(rad(al))), t = vs / a, s = vs / 2 * t;
    return { tekst: `Een auto rijdt met ${v} km h⁻¹ een weg af die ${al}° naar beneden loopt. De bestuurder remt zo hard mogelijk zonder te slippen. ${WR} Hier is <i>f</i> = ${H.f(f, 2)}.<br>Bereken de remweg.${GR}`, antw: s, dim: 'L', sig: 2, eenheid: 'm',
      valk: [[vs * vs / (2 * G * f), 'Op een dalende weg werkt de component van de zwaartekracht langs de weg mee naar beneden: de remweg wordt langer.'], [vs * vs / (2 * G * (f * Math.cos(rad(al)) + Math.sin(rad(al)))), 'Bergaf werkt <i>F</i><sub>z,∥</sub> tegen het remmen in: trek hem af.']],
      uitleg: H.uitw([`<i>v</i> = ${v} km h⁻¹ = ${H.f(vs, 3)} m s⁻¹`, `helling ${al}°, <i>f</i> = ${H.f(f, 2)}`], '<i>s</i>', [`${FN} = <i>mg</i> cos ${al}° → <i>F</i><sub>w,max</sub> = <i>fmg</i> cos ${al}° (omhoog langs de weg)`, `<i>F</i><sub>z,∥</sub> = <i>mg</i> sin ${al}° (omlaag langs de weg)`, `<i>a</i> = <i>g</i>(<i>f</i> cos ${al}° − sin ${al}°) = ${H.f(a, 3)} m s⁻² (vertraging)`, `<i>t</i> = ${H.f(vs, 3)} / ${H.f(a, 3)} = ${H.f(t, 3)} s → <i>s</i> = (${H.f(vs, 3)}/2) × ${H.f(t, 3)} = ${H.f(s, 3)} m`]) }; } });

add([1, 4], { id: 'k-constant-glijden-f', titel: 'Wrijvingscoëfficiënt uit glijden met constante snelheid', gen(H) {
    const al = H.n(12, 35, 2), f = Math.tan(rad(al.v));
    return { tekst: `Een doos glijdt met constante snelheid een plank af die een hoek van ${al.t}° met de grond maakt. Voor de wrijvingskracht geldt ${Fw} = <i>fF</i><sub>N</sub>.<br>Bereken de wrijvingscoëfficiënt <i>f</i>.${GR}`, antw: f, dim: '-', sig: 2,
      valk: [[Math.sin(rad(al.v)), 'Gebruik ook de normaalkracht: <i>f</i> = ' + Fw + '/' + FN + ' = (<i>mg</i> sin α)/(<i>mg</i> cos α).'], [1 / Math.tan(rad(al.v)), 'Je hebt de breuk omgedraaid.']],
      uitleg: H.uitw([`α = ${al.t}°, constante snelheid`], '<i>f</i>', [`Constante snelheid → eerste wet van Newton: ${Fres} = 0`, `Langs de plank: ${Fw} = <i>mg</i> sin α; loodrecht erop: ${FN} = <i>mg</i> cos α`, `<i>f</i> = ${Fw}/${FN} = tan α = tan ${al.t}° = ${H.f(f, 3)}`]) }; } });

add([2, 3], { id: 'k-bal-wind', titel: 'Ballon aan een touw in de wind', gen(H) {
    const m = H.n(0.20, 1.5, 2), th = H.kies([15, 20, 25, 30, 35]), Fop = H.n(15, 40, 2), wat = H.kies(['F', 'T']);
    const net = Fop.v - m.v * G, Fwind = net * Math.tan(rad(th)), T = net / Math.cos(rad(th));
    return { tekst: `Een heliumballon (massa ${m.t} kg) hangt aan een touw aan de grond. De opwaartse kracht is ${Fop.t} N. Door een horizontale wind maakt het touw een hoek van ${th}° met de verticaal. De ballon hangt stil.<br>Bereken ${wat === 'F' ? 'de kracht van de wind op de ballon' : 'de spankracht in het touw'}.${GR}`, antw: wat === 'F' ? Fwind : T, dim: 'F', sig: 2, eenheid: 'N',
      valk: wat === 'F' ? [[Fop.v * Math.tan(rad(th)), 'Trek eerst ' + Fz + ' af van de opwaartse kracht: het touw levert alleen het verschil.'], [net * Math.sin(rad(th)), 'De verticale component van de spankracht is ' + H.f(net, 3) + ' N: gebruik tan.']] : [[net * Math.cos(rad(th)), 'De verticale component is de kleinste: deel door cos ' + th + '°.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>F</i><sub>op</sub> = ${Fop.t} N`, `touw onder ${th}° met de verticaal`], wat === 'F' ? '<i>F</i><sub>wind</sub>' : '<i>F</i><sub>span</sub>', [`${Fz} = ${m.t} × 9,81 = ${H.f(m.v * G, 3)} N`, `Verticaal evenwicht: <i>F</i><sub>span,y</sub> = <i>F</i><sub>op</sub> − ${Fz} = ${H.f(net, 3)} N (omlaag)`, wat === 'F' ? `Horizontaal evenwicht: <i>F</i><sub>wind</sub> = <i>F</i><sub>span,x</sub> = <i>F</i><sub>span,y</sub> tan ${th}° = ${H.f(Fwind, 3)} N` : `<i>F</i><sub>span</sub> = <i>F</i><sub>span,y</sub> / cos ${th}° = ${H.f(T, 3)} N`]) }; } });

add([2, 3], { id: 'k-koord-strakker', type: 'twee', v: 'Een lamp hangt in het midden van een kabel tussen twee gevels. De kabel wordt strakker gespannen, zodat hij minder doorhangt.<br><b>Wat gebeurt er met de spankracht in de kabel?</b>',
  o1: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk'], a1: 0,
  o2: ['De verticale componenten moeten samen ' + Fz + ' blijven; bij een kleinere hoek met de horizontaal is daar een grotere spankracht voor nodig', 'Een strakke kabel hangt minder door en draagt de lamp makkelijker; daardoor is er een kleinere spankracht nodig', 'De lamp blijft even zwaar, en de verticale componenten samen blijven ' + Fz + '; de spankracht blijft dus ook gelijk'], a2: 0,
  fb1: [null, 'Kijk naar de verticale component: <i>F</i><sub>span</sub> sin α wordt kleiner als α kleiner wordt.', 'De hoek verandert, dus de ontbinding ook.'],
  uitleg: 'Evenwicht: 2<i>F</i><sub>span</sub> sin α = ' + Fz + ', met α de hoek met de horizontaal. Strakker spannen maakt α kleiner, dus sin α kleiner en <i>F</i><sub>span</sub> groter.' });

add([2, 4], { id: 'k-helling-horizontaal', titel: 'Blok op een gladde helling met een horizontale kracht', gen(H) {
    const m = H.n(2.0, 12, 2), al = H.kies([15, 20, 25, 30, 35, 40]), wat = H.kies(['F', 'N']), F = m.v * G * Math.tan(rad(al)), N = m.v * G / Math.cos(rad(al));
    return { tekst: `Een blok van ${m.t} kg ligt op een wrijvingsloze helling van ${al}°. Je houdt het blok stil met een <b>horizontale</b> kracht.<br>Bereken ${wat === 'F' ? 'hoe groot die horizontale kracht is' : 'de normaalkracht op het blok'}.${GR}`, antw: wat === 'F' ? F : N, dim: 'F', sig: 2, eenheid: 'N',
      valk: wat === 'F' ? [[m.v * G * Math.sin(rad(al)), 'Dat zou gelden voor een kracht langs de helling. Deze kracht is horizontaal.']] : [[m.v * G * Math.cos(rad(al)), 'Door de horizontale kracht is ' + FN + ' groter dan <i>mg</i> cos α.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, helling ${al}°`, 'kracht <i>F</i> horizontaal, geen wrijving'], wat === 'F' ? '<i>F</i>' : FN, ['Evenwicht: ' + FN + ' + <i>F</i> + ' + Fz + ' = 0 (kop-staart een gesloten driehoek)', `${FN} staat loodrecht op de helling: verticaal ${FN} cos ${al}° = ${Fz} = ${H.f(m.v * G, 3)} N`, wat === 'F' ? `Horizontaal: <i>F</i> = ${FN} sin ${al}° → <i>F</i> = ${Fz} tan ${al}° = ${H.f(F, 3)} N` : `${FN} = ${Fz} / cos ${al}° = ${H.f(N, 3)} N`]) }; } });

add([2, 4], { id: 'k-helling-som-NW', type: 'twee', v: 'Een doos staat stil op een ruwe helling.<br><b>Wat weet je van de somkracht van de normaalkracht en de wrijvingskracht?</b>',
  o1: ['Die is even groot als ' + Fz + ' en wijst recht omhoog', 'Die wijst loodrecht op de helling en is kleiner dan ' + Fz, 'Die is nul'], a1: 0,
  o2: ['Bij stilstand is ' + Fres + ' = 0, dus ' + FN + ' + ' + Fw + ' moet ' + Fz + ' precies opheffen', FN + ' is altijd even groot als ' + Fz + ', en ' + Fw + ' is bij stilstand nul', 'Wrijving en normaalkracht staan tegenover elkaar en heffen elkaar bij stilstand op'], a2: 0,
  fb1: [null, 'Dat is alleen de richting van ' + FN + '.', 'Ze staan loodrecht op elkaar en kunnen elkaar dus niet opheffen.'],
  uitleg: 'Er werken drie krachten: ' + Fz + ', ' + FN + ' en ' + Fw + '. Evenwicht betekent dat ' + FN + ' en ' + Fw + ' samen (parallellogram) precies tegengesteld zijn aan ' + Fz + ': even groot en recht omhoog.' });

add([3, 4], { id: 'k-helling-schuin-touw', titel: 'Kar de helling op trekken met een schuin touw', gen(H) {
    const m = H.n(20, 80, 2), al = H.kies([10, 15, 20, 25]), be = H.kies([20, 25, 30, 35]), wat = H.kies(['F', 'N']);
    const F = m.v * G * Math.sin(rad(al)) / Math.cos(rad(be)), N = m.v * G * Math.cos(rad(al)) - F * Math.sin(rad(be));
    return { tekst: `Je trekt een bolderkar (${m.t} kg) met constante snelheid een helling van ${al}° op. Het touw maakt een hoek van ${be}° met het hellingvlak (schuin omhoog). Verwaarloos de wrijving.<br>Bereken ${wat === 'F' ? 'de spankracht in het touw' : 'de normaalkracht op de kar'}.${GR}`, antw: wat === 'F' ? F : N, dim: 'F', sig: 2, eenheid: 'N',
      valk: wat === 'F' ? [[m.v * G * Math.sin(rad(al)), 'Het touw staat schuin op de helling: alleen <i>F</i> cos ' + be + '° trekt langs de helling.'], [m.v * G * Math.sin(rad(al)) * Math.cos(rad(be)), 'Delen door cos ' + be + '°, niet vermenigvuldigen.']] : [[m.v * G * Math.cos(rad(al)), 'Het touw trekt de kar ook een beetje van de helling af: ' + FN + ' wordt kleiner.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, helling ${al}°`, `touw onder ${be}° met de helling, constante snelheid`], wat === 'F' ? '<i>F</i><sub>span</sub>' : FN, [`Ontbind ${Fz}: <i>F</i><sub>z,∥</sub> = <i>mg</i> sin ${al}° = ${H.f(m.v * G * Math.sin(rad(al)), 3)} N, <i>F</i><sub>z,⊥</sub> = <i>mg</i> cos ${al}° = ${H.f(m.v * G * Math.cos(rad(al)), 3)} N`, `Langs de helling (${Fres} = 0): <i>F</i> cos ${be}° = <i>F</i><sub>z,∥</sub> → <i>F</i> = ${H.f(F, 3)} N`, wat === 'F' ? '' : `Loodrecht: ${FN} = <i>F</i><sub>z,⊥</sub> − <i>F</i> sin ${be}° = ${H.f(m.v * G * Math.cos(rad(al)), 3)} − ${H.f(F * Math.sin(rad(be)), 3)} = ${H.f(N, 3)} N`]) }; } });

add([3, 4], { id: 'k-hellingproc-kracht', titel: 'Kracht om een aanhanger op een helling vast te houden', gen(H) {
    const p = H.kies([6, 8, 10, 12, 15]), m = H.n(300, 900, 2), al = Math.asin(p / 100), F = m.v * G * p / 100;
    return { tekst: `Een helling heeft een hellingspercentage van ${p}%: langs de weg gemeten stijg je ${p} m per 100 m. Een aanhanger van ${m.t} kg staat op deze helling en wordt alleen door de trekhaak vastgehouden (geen wrijving, kracht langs de weg).<br>Bereken de kracht op de trekhaak.`, antw: F, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
      valk: [[m.v * G, 'Alleen de component van ' + Fz + ' langs de helling moet worden tegengehouden.'], [m.v * G * Math.cos(al), 'Langs de helling hoort sin α, niet cos α.']],
      uitleg: H.uitw([`hellingspercentage ${p}% → sin α = ${H.f(p / 100, 2)}`, `<i>m</i> = ${m.t} kg`], '<i>F</i>', [`α = sin⁻¹(${H.f(p / 100, 2)}) = ${H.f(deg(al), 3)}°`, `<i>F</i><sub>z,∥</sub> = <i>mg</i> sin α = ${m.t} × 9,81 × ${H.f(p / 100, 2)} = ${H.f(F, 3)} N`, 'Evenwicht langs de helling: de trekhaak levert even veel kracht.']) }; } });

window.COMBI.v5h7 = L;
})();
