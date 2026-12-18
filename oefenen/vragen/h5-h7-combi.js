/* Individueel oefenen – Combineren HAVO 5 · H7 Kracht en evenwicht, sinds 18 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §7.1 + §7.2' … '§7.1 t/m §7.4' van; de engine verdeelt de paragrafen evenredig.
   HAVO-niveau (keuze Sjoerd 17 dec 2026: havo lichter dan vwo): hoogstens twee rekenstappen met de tussenstap in de vraag.
   Geen goniometrie (keuze Sjoerd 18 dec 2026). Gebruikt window.H5H7.
   Geen opgaven uit h5-h7-toets.js hergebruikt.
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const K = window.H5H7, G = K.G;
const Fz = '<i>F</i><sub>z</sub>', Fres = '<i>F</i><sub>res</sub>', Fs = '<i>F</i><sub>som</sub>', Fpar = '<i>F</i><sub>z,∥</sub>';
const Lv = (v) => Math.hypot(v[0], v[1]);
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };
const HOUT = '#a47148';
const drie = (x, y) => ({ p: [[x, y], [x - 0.45, y - 0.8], [x + 0.45, y - 0.8]], fill: '#888', k: '#444' });

/* ═══════════ §7.1 + §7.2 ═══════════ */
add([1, 2], { id: 'k-slee', titel: 'Slee met twee trekkers: versnelling', gen(H) {
    const A = H.int(6, 18) * 5, B = H.int(6, 18) * 5, m = H.int(20, 60); const S = Math.hypot(A, B), a = S / m;
    return { tekst: `Twee kinderen trekken een slee (${m} kg) over glad ijs. Hun trekkrachten (${A} N en ${B} N) staan loodrecht op elkaar. Verwaarloos de wrijving.<br>Bereken de versnelling van de slee. Bereken eerst de somkracht van de twee trekkrachten.`, antw: a, dim: 'a', sig: 2,
      valk: [[(A + B) / m, 'De krachten staan loodrecht op elkaar: gebruik Pythagoras, niet gewoon optellen.'], [S, 'Dat is de somkracht. Deel nog door de massa.']],
      uitleg: H.uitw([`<i>F</i><sub>A</sub> = ${A} N, <i>F</i><sub>B</sub> = ${B} N (loodrecht)`, `<i>m</i> = ${m} kg`], '<i>a</i>', [`${Fs} = √(${A}² + ${B}²) = ${H.f(S, 3)} N = ${Fres}`, `<i>a</i> = ${Fres}/<i>m</i> = ${H.f(S, 3)} / ${m} = ${H.f(a, 3)} m s⁻²`]) }; } });

add([1, 2], { id: 'k-sleepboten', titel: 'Twee sleepboten: weerstand bij constante snelheid', gen(H) {
    const A = H.int(20, 60) * 5, B = H.int(20, 60) * 5; const S = Math.hypot(A, B);
    return { tekst: `Twee sleepboten trekken een schip met constante snelheid. De trekkrachten zijn ${A} kN en ${B} kN en staan loodrecht op elkaar. Het schip beweegt in de richting van de somkracht.<br>Bereken de weerstandskracht van het water op het schip. Bereken eerst de somkracht van de trekkrachten.`, antw: S * 1000, dim: 'F', sig: 2, eenheid: 'kN',
      valk: [[(A + B) * 1000, 'De krachten staan loodrecht op elkaar: gebruik Pythagoras.'], [0, 'Bij constante snelheid is de resulterende kracht nul, niet de weerstandskracht.']],
      uitleg: H.uitw([`<i>F</i><sub>A</sub> = ${A} kN, <i>F</i><sub>B</sub> = ${B} kN (loodrecht)`, 'constante snelheid'], '<i>F</i><sub>w</sub>', [`${Fs} = √(${A}² + ${B}²) = ${H.f(S, 3)} kN`, `constante snelheid → ${Fres} = 0 → <i>F</i><sub>w</sub> = ${Fs} = ${H.f(S, 3)} kN`]) }; } });

add([1, 2], { id: 'k-paramotor', titel: 'Paramotor: versnelling uit de constructie', gen(H) {
    const FA = H.n(1.2, 2.4, 2), LA = H.kies([2.0, 2.5, 3.0]), LR = H.n(0.8, 2.0, 2), m = H.int(110, 160); const sch = FA.v / LA, F = LR.v * sch * 1000, a = F / m;
    return { tekst: `Op een paramotor met piloot (samen ${m} kg) werken de propellerkracht, de kracht van de parachute en de zwaartekracht. In een tekening op schaal is de propellerkracht (${FA.t} kN) ${H.f(LA, 2)} cm lang. De geconstrueerde resulterende kracht is ${LR.t} cm lang.<br>Bereken de versnelling. Bepaal eerst de krachtenschaal.`, antw: a, dim: 'a', sig: 2,
      valk: [[a / 1000, 'Reken kN om naar N.'], [LR.v / m, 'Vermenigvuldig de lengte eerst met de krachtenschaal.']],
      uitleg: H.uitw([`${FA.t} kN ≙ ${H.f(LA, 2)} cm`, `${Fres} ≙ ${LR.t} cm`, `<i>m</i> = ${m} kg`], '<i>a</i>', [`1 cm ≙ ${FA.t} / ${H.f(LA, 2)} = ${H.f(sch, 3)} kN → ${Fres} = ${LR.t} × ${H.f(sch, 3)} = ${H.f(F / 1000, 3)} kN`, `<i>a</i> = ${Fres}/<i>m</i> = ${H.f(F, 3)} / ${m} = ${H.f(a, 3)} m s⁻²`]) }; } });

/* ═══════════ §7.1 + §7.3 ═══════════ */
add([1, 3], { id: 'k-trekslee', titel: 'Schuin trekken aan een slee: versnelling (rooster)', gen(H) {
    const sch = H.kies([10, 20, 25]), T = [H.int(4, 8), H.int(2, 5)], Fw = H.int(1, T[0] - 2) * sch, m = H.int(15, 40); const Fx = T[0] * sch, a = (Fx - Fw) / m;
    const fig = K.tek({ s: 26, rooster: true, schaal: `1 hokje ≙ ${sch} N`, pijlen: [{ x: 0, y: 0, dx: T[0], dy: T[1], lab: '<i>F</i><sub>trek</sub>', k: '#333' }] });
    return { tekst: `Je trekt een slee (${m} kg) schuin omhoog vooruit; de trekkracht is op een rooster getekend. De weerstandskracht is ${Fw} N.<br>Bereken de versnelling van de slee. Bepaal eerst de horizontale component van de trekkracht.`, fig, antw: a, dim: 'a', sig: 2,
      valk: [[(Lv(T) * sch - Fw) / m, 'Alleen de horizontale component trekt de slee vooruit.'], [Fx / m, 'Trek de weerstandskracht er nog af.']],
      uitleg: H.uitw([`1 hokje ≙ ${sch} N`, `<i>m</i> = ${m} kg, <i>F</i><sub>w</sub> = ${Fw} N`], '<i>a</i>', [`horizontale component: ${T[0]} hokjes → <i>F</i><sub>x</sub> = ${T[0]} × ${sch} = ${Fx} N`, `${Fres} = ${Fx} − ${Fw} = ${Fx - Fw} N → <i>a</i> = ${Fx - Fw} / ${m} = ${H.f(a, 3)} m s⁻²`]) }; } });

add([1, 3], { id: 'k-afdaling', titel: 'Fietser rolt een helling af: snelheid', gen(H) {
    const m = H.int(70, 95), Fp = H.int(8, 20) * 10, Fw = H.int(3, 6) * 10, t = H.int(4, 10); const a = (Fp - Fw) / m, v = a * t;
    return { tekst: `Een fietser (met fiets ${m} kg) rolt zonder te trappen vanuit stilstand een helling af. Uit een constructie volgt dat de component van de zwaartekracht langs de helling ${Fp} N is. De weerstandskracht is gemiddeld ${Fw} N.<br>Bereken de snelheid na ${t} s. Bereken eerst de versnelling.`, antw: v, dim: 'v', sig: 2, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
      valk: [[Fp / m * t, 'Trek de weerstandskracht er eerst af.'], [a, 'Dat is de versnelling.']],
      uitleg: H.uitw([`${Fpar} = ${Fp} N, <i>F</i><sub>w</sub> = ${Fw} N`, `<i>m</i> = ${m} kg, <i>t</i> = ${t} s`], '<i>v</i>', [`<i>a</i> = (${Fp} − ${Fw}) / ${m} = ${H.f(a, 3)} m s⁻²`, `<i>v</i> = <i>at</i> = ${H.f(a, 3)} × ${t} = ${H.f(v, 3)} m s⁻¹`]) }; } });

add([1, 3], { id: 'k-hellingschaal', titel: 'Kar op een helling: resulterende kracht met de krachtenschaal', gen(H) {
    const m = H.int(20, 60) * 10, Lz = H.n(4.0, 6.0, 2), Lp = H.n(1.2, 2.5, 2), Fw = H.int(2, 5) * 50; const Fzv = m * G, sch = Fzv / Lz.v, Fp = Lp.v * sch, a = (Fp - Fw) / m;
    if (Fp - Fw < 0.2 * Fp) return this.gen(H);
    return { tekst: `Een kar (${m} kg) rolt een helling af. In een tekening op schaal is de zwaartekracht ${Lz.t} cm lang en de component langs de helling ${Lp.t} cm. De weerstandskracht is ${Fw} N.<br>Bereken de versnelling. Bepaal eerst ${Fpar} in newton.`, antw: a, dim: 'a', sig: 2,
      valk: [[Fp / m, 'Trek de weerstandskracht er nog af.'], [(Fzv - Fw) / m, 'Alleen de component langs de helling versnelt de kar.']],
      uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>F</i><sub>w</sub> = ${Fw} N`, `${Fz} ≙ ${Lz.t} cm, ${Fpar} ≙ ${Lp.t} cm`], '<i>a</i>', [`${Fz} = ${H.f(Fzv, 3)} N → ${Fpar} = ${H.f(Fzv, 3)} × ${Lp.t} / ${Lz.t} = ${H.f(Fp, 3)} N`, `<i>a</i> = (${H.f(Fp, 3)} − ${Fw}) / ${m} = ${H.f(a, 3)} m s⁻²`]) }; } });

/* ═══════════ §7.2 + §7.3 ═══════════ */
add([2, 3], { id: 'k-plantenbak', titel: 'Plantenbak aan twee loodrechte touwen', gen(H) {
    const m = H.int(5, 30); const Fzv = m * G, F = Fzv / Math.SQRT2;
    return { tekst: `Een plantenbak (${m} kg) hangt stil aan twee touwen die even schuin hangen en een hoek van 90° met elkaar maken. De somkracht van de spankrachten is even groot als de zwaartekracht. Bij het ontbinden langs de touwen zijn de twee spankrachten even groot en staan ze loodrecht op elkaar, dus geldt ${Fs}² = 2·<i>F</i><sub>span</sub>².<br>Bereken de spankracht in één touw.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
      valk: [[Fzv / 2, 'De touwen hangen schuin: de spankracht is groter dan de helft van de zwaartekracht.'], [Fzv, 'Dat is de zwaartekracht.']],
      uitleg: H.uitw([`<i>m</i> = ${m} kg`, 'touwen loodrecht op elkaar'], '<i>F</i><sub>span</sub>', [`${Fs} = ${Fz} = ${m} × 9,81 = ${H.f(Fzv, 3)} N`, `<i>F</i><sub>span</sub> = ${Fs}/√2 = ${H.f(F, 3)} N`]) }; } });

add([2, 3], { id: 'k-koorddanser', titel: 'Koorddanser: spankracht uit de constructie', gen(H) {
    const m = H.int(50, 80), Ls = H.kies([1.0, 1.2, 1.5, 2.0]), LA = H.n(2.5, 5.0, 2); const Fzv = m * G, sch = Fzv / Ls, F = LA.v * sch;
    return { tekst: `Een koorddanser (${m} kg) staat stil op een koord. De kracht van het koord op de danser is even groot als zijn zwaartekracht en is in de tekening ${H.f(Ls, 2)} cm lang. Na het ontbinden langs de koorddelen is de component langs koorddeel A ${LA.t} cm lang.<br>Bereken de spankracht in koorddeel A. Bereken eerst de krachtenschaal.`, antw: F, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
      valk: [[LA.v * m, 'Gebruik de zwaartekracht in newton voor de krachtenschaal.'], [Fzv / 2, 'Het koord loopt bijna horizontaal: de spankracht is veel groter.']],
      uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>F</i><sub>koord</sub> ≙ ${H.f(Ls, 2)} cm, <i>F</i><sub>A</sub> ≙ ${LA.t} cm`], '<i>F</i><sub>A</sub>', [`${Fz} = ${m} × 9,81 = ${H.f(Fzv, 3)} N → 1 cm ≙ ${H.f(Fzv, 3)} / ${H.f(Ls, 2)} = ${H.f(sch, 3)} N`, `<i>F</i><sub>A</sub> = ${LA.t} × ${H.f(sch, 3)} = ${H.f(F, 3)} N`]) }; } });

add([2, 3], { id: 'k-componenten', titel: 'Kracht uit zijn componenten (rooster)', gen(H) {
    const sch = H.kies([5, 10, 20, 50]), Fx = H.int(2, 7), Fy = H.int(2, 7); const F = Math.hypot(Fx, Fy) * sch;
    const fig = K.tek({ s: 26, rooster: true, schaal: `1 hokje ≙ ${sch} N`, pijlen: [{ x: 0, y: 0, dx: Fx, dy: 0, lab: '<i>F</i><sub>x</sub>', k: '#1c7ed6' }, { x: 0, y: 0, dx: 0, dy: Fy, lab: '<i>F</i><sub>y</sub>', k: '#d6336c' }] });
    return { tekst: `Een kracht <i>F</i> is ontbonden in een horizontale component <i>F</i><sub>x</sub> en een verticale component <i>F</i><sub>y</sub>; de componenten staan op het rooster.<br>Bereken de grootte van <i>F</i>. Bepaal eerst de componenten in newton.`, fig, antw: F, dim: 'F', sig: 2, eenheid: 'N', marge: 0.03,
      valk: [[(Fx + Fy) * sch, 'De componenten staan loodrecht op elkaar: gebruik Pythagoras.'], [Math.hypot(Fx, Fy), 'Vermenigvuldig nog met de krachtenschaal.']],
      uitleg: H.uitw([`1 hokje ≙ ${sch} N`, `<i>F</i><sub>x</sub>: ${Fx} hokjes, <i>F</i><sub>y</sub>: ${Fy} hokjes`], '<i>F</i>', [`<i>F</i><sub>x</sub> = ${Fx * sch} N, <i>F</i><sub>y</sub> = ${Fy * sch} N`, `<i>F</i> = √(${Fx * sch}² + ${Fy * sch}²) = ${H.f(F, 3)} N`]) }; } });

/* ═══════════ §7.1 + §7.4 ═══════════ */
add([1, 4], { id: 'k-kraan', titel: 'Hijskraan: last versneld omhoog', gen(H) {
    const m = H.int(5, 20) * 100, a = H.n(0.3, 1.2, 2), rl = H.int(15, 30), rc = H.n(5, 10, 2); const F = m * (G + a.v), mc = F * rl / rc.v / G;
    return { tekst: `Een hijskraan tilt een last van ${m} kg versneld omhoog met ${a.t} m s⁻². De last hangt op ${rl} m van de toren, het contragewicht op ${rc.t} m aan de andere kant. De kabelkracht op de last is <i>F</i><sub>kabel</sub> = <i>m</i>(<i>g</i> + <i>a</i>).<br>Bereken de massa van het contragewicht dat nodig is voor evenwicht van de kraan. Bereken eerst de kabelkracht.`, antw: mc, dim: 'm', sig: 2, eenheid: 'kg',
      valk: [[m * rl / rc.v, 'De last versnelt: de kabelkracht is groter dan de zwaartekracht.'], [F * rl / rc.v, 'Dat is de zwaartekracht op het contragewicht in N; deel door <i>g</i>.']],
      uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>a</i> = ${a.t} m s⁻²`, `<i>r</i><sub>last</sub> = ${rl} m, <i>r</i><sub>contra</sub> = ${rc.t} m`], '<i>m</i><sub>contra</sub>', [`<i>F</i><sub>kabel</sub> = ${m} × (9,81 + ${a.t}) = ${H.f(F, 3)} N`, `<i>m</i><sub>contra</sub>·<i>g</i>·${rc.t} = ${H.f(F, 3)} × ${rl} → <i>m</i><sub>contra</sub> = ${H.f(mc, 3)} kg`]) }; } });

add([1, 4], { id: 'k-koevoet', titel: 'Koevoet: blok omhoog versnellen', gen(H) {
    const Fs = H.int(15, 40) * 10, rs = H.n(40, 80, 2), rb = H.n(5, 10, 2), m = H.int(20, 60); const Fb = Fs * rs.v / rb.v, a = (Fb - m * G) / m;
    if (a < 0.5) return this.gen(H);
    return { tekst: `Met een koevoet til je een blok (${m} kg) aan één kant op. Je duwt met ${Fs} N op ${rs.t} cm van het draaipunt; het blok ligt op ${rb.t} cm van het draaipunt. Neem aan dat de kracht van de koevoet op het blok recht omhoog werkt en dat je het blok helemaal optilt.<br>Bereken de versnelling van het blok. Bereken eerst de kracht van de koevoet op het blok.`, antw: a, dim: 'a', sig: 2,
      valk: [[Fb / m, 'Trek de zwaartekracht op het blok er nog af.']],
      uitleg: H.uitw([`<i>F</i><sub>spier</sub> = ${Fs} N, <i>r</i><sub>spier</sub> = ${rs.t} cm, <i>r</i><sub>blok</sub> = ${rb.t} cm`, `<i>m</i> = ${m} kg`], '<i>a</i>', [`<i>F</i><sub>blok</sub> = ${Fs} × ${rs.t} / ${rb.t} = ${H.f(Fb, 3)} N`, `${Fres} = ${H.f(Fb, 3)} − ${H.f(m * G, 3)} = ${H.f(Fb - m * G, 3)} N → <i>a</i> = ${H.f(a, 3)} m s⁻²`]) }; } });

/* ═══════════ §7.2 + §7.4 ═══════════ */
add([2, 4], { id: 'k-uithangbord', titel: 'Uithangbord aan een staaf: kracht in de kabel', gen(H) {
    const m = H.int(8, 25), Fh = H.int(10, 40) * 5; const Fv = m * G / 2, F = Math.hypot(Fv, Fh);
    return { tekst: `Een horizontale staaf met een uithangbord (samen ${m} kg, zwaartepunt in het midden) zit met een scharnier aan een muur. Het andere uiteinde hangt aan een schuine kabel. Met de momentenwet om het scharnier volgt dat de verticale component van de kabelkracht de helft van de zwaartekracht is. De horizontale component is ${Fh} N.<br>Bereken de kabelkracht. Bereken eerst de verticale component.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
      valk: [[Fv + Fh, 'De componenten staan loodrecht op elkaar: gebruik Pythagoras.'], [Math.hypot(m * G, Fh), 'De verticale component is de helft van de zwaartekracht (de arm is de halve staaf).']],
      uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>F</i><sub>h</sub> = ${Fh} N`], '<i>F</i><sub>kabel</sub>', [`momentenwet: <i>F</i><sub>v</sub>·<i>ℓ</i> = ${Fz}·½<i>ℓ</i> → <i>F</i><sub>v</sub> = ½ × ${m} × 9,81 = ${H.f(Fv, 3)} N`, `<i>F</i><sub>kabel</sub> = √(${H.f(Fv, 3)}² + ${Fh}²) = ${H.f(F, 3)} N`]) }; } });

add([2, 4], { id: 'k-kruiwagenschaal', titel: 'Kruiwagen: spierkracht tekenen', gen(H) {
    const m = H.int(5, 12) * 10, rz = H.n(30, 50, 2), rs = H.n(110, 150, 2), sch = H.kies([50, 100]); const F = m * G * rz.v / rs.v, Lc = F / sch;
    if (Lc < 1.5 || Lc > 9) return this.gen(H);
    return { tekst: `Een kruiwagen met zand (${m} kg) wordt aan de handvatten opgetild. Het draaipunt is het wiel. De arm van de zwaartekracht is ${rz.t} cm en de arm van de spierkracht ${rs.t} cm. Je tekent de spierkracht met de krachtenschaal 1 cm ≙ ${sch} N.<br>Bereken hoe lang de pijl wordt. Bereken eerst de spierkracht.`, antw: Lc / 100, dim: 'L', sig: 2, eenheid: 'cm',
      valk: [[m * G / sch / 100, 'Dat is de lengte van de zwaartekracht.'], [F / 100, 'Deel de spierkracht nog door de krachtenschaal.']],
      uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>r</i><sub>z</sub> = ${rz.t} cm, <i>r</i><sub>spier</sub> = ${rs.t} cm`, `1 cm ≙ ${sch} N`], 'lengte', [`<i>F</i><sub>spier</sub> = ${H.f(m * G, 3)} × ${rz.t} / ${rs.t} = ${H.f(F, 3)} N`, `lengte = ${H.f(F, 3)} / ${sch} = ${H.f(Lc, 3)} cm`]) }; } });

/* ═══════════ §7.3 + §7.4 ═══════════ */
function hefFig(n, F, Lb, sch) {
  return K.tek({ s: 26, rooster: true, schaal: `1 hokje ≙ ${sch} N`, vlak: [drie(0, -0.15)], lijnen: [{ x1: 0, y1: 0, x2: Lb, y2: 0, k: HOUT, dik: 7, streep: false }, { x1: Lb, y1: 0, x2: Lb + F[0], y2: F[1], k: '#999' }],
    pijlen: [{ x: Lb, y: 0, dx: F[0], dy: F[1], lab: '<i>F</i>', k: '#d6336c' }], punten: [[0, 0, 'D']] });
}
add([3, 4], { id: 'k-schuinhef', titel: 'Schuine kracht op een balk: zwaartekracht op de balk', gen(H) {
    const sch = H.kies([10, 20, 25, 50]), Lb = H.int(6, 10), F = [-H.int(1, 4), H.int(2, 5)]; const Fv = F[1] * sch, Fzb = Fv * 2, m = Fzb / G;
    return { tekst: `Een balk (lengte ${Lb} hokjes, zwaartepunt in het midden) kan om D draaien. Aan het uiteinde trekt een kabel schuin met kracht <i>F</i>; zo is de balk in evenwicht. De horizontale component van <i>F</i> gaat door D en heeft geen moment; de verticale component <i>F</i><sub>y</sub> heeft als arm de hele balk.<br>Bereken de massa van de balk. Bepaal eerst <i>F</i><sub>y</sub>.`, fig: hefFig(0, F, Lb, sch), antw: m, dim: 'm', sig: 2, eenheid: 'kg',
      valk: [[Fv / G, 'De zwaartekracht grijpt aan in het midden: de arm is de halve balk.'], [Fzb, 'Dat is de zwaartekracht in N; deel door <i>g</i>.']],
      uitleg: H.uitw([`1 hokje ≙ ${sch} N`, `<i>F</i><sub>y</sub>: ${F[1]} hokjes`], '<i>m</i><sub>balk</sub>', [`<i>F</i><sub>y</sub> = ${F[1]} × ${sch} = ${Fv} N; momentenwet: <i>F</i><sub>y</sub>·<i>ℓ</i> = ${Fz}·½<i>ℓ</i> → ${Fz} = 2 × ${Fv} = ${Fzb} N`, `<i>m</i> = ${Fzb} / 9,81 = ${H.f(m, 3)} kg`]) }; } });

add([3, 4], { id: 'k-ophaalbrug', titel: 'Ophaalbrug: kabelkracht (rooster)', gen(H) {
    const Lb = H.int(6, 10), F = [-H.int(2, 5), H.int(2, 5)], m = H.int(4, 20) * 100; const Fy = m * G / 2, sch = Fy / F[1], Fk = Lv(F) * sch;
    const fig = K.tek({ s: 26, rooster: true, vlak: [drie(0, -0.15)], lijnen: [{ x1: 0, y1: 0, x2: Lb, y2: 0, k: HOUT, dik: 7, streep: false }, { x1: Lb, y1: 0, x2: Lb + F[0] * 1.5, y2: F[1] * 1.5, k: '#999', lab: 'kabel' }], pijlen: [{ x: Lb, y: 0, dx: F[0], dy: F[1], lab: '<i>F</i><sub>kabel</sub>', k: '#d6336c' }], punten: [[0, 0, 'D']] });
    return { tekst: `Een ophaalbrug (${m} kg, zwaartepunt in het midden) wordt door een kabel aan het uiteinde net horizontaal gehouden. De richting van de kabelkracht is getekend; de lengte van de pijl is nog niet op schaal. Alleen de verticale component van de kabelkracht heeft een moment om D, met de hele brug als arm; uit de momentenwet volgt <i>F</i><sub>y</sub> = ½${Fz}.<br>Bereken de kabelkracht. Bereken eerst <i>F</i><sub>y</sub> en gebruik daarna de verhouding van de hokjes in de figuur.`, fig, antw: Fk, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']), marge: 0.03,
      valk: [[Fy, 'Dat is alleen de verticale component.'], [m * G, 'Dat is de zwaartekracht op de brug.']],
      uitleg: H.uitw([`<i>m</i> = ${m} kg`, `kabelrichting: ${Math.abs(F[0])} hokjes opzij, ${F[1]} hokjes omhoog`], '<i>F</i><sub>kabel</sub>', [`<i>F</i><sub>y</sub> = ½ × ${m} × 9,81 = ${H.f(Fy, 3)} N; dat is ${F[1]} hokjes → 1 hokje ≙ ${H.f(sch, 3)} N`, `<i>F</i><sub>kabel</sub>: √(${Math.abs(F[0])}² + ${F[1]}²) = ${H.f(Lv(F), 3)} hokjes → ${H.f(Fk, 3)} N`]) }; } });

window.COMBI.h5h7 = L;
})();
