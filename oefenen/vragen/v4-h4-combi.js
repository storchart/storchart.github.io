/* Individueel oefenen – Combineren VWO 4 · H4 Trillingen en golven, sinds 17 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §4.1 + §4.2', '§4.1 t/m §4.3', '§4.1 t/m §4.4' en '§4.1 t/m §4.5' van; de engine verdeelt de paragrafen evenredig.
   Niveau zoals Rekenen – gevorderd. Zoals in H4: bij sin(…) staat 'rekenmachine op radialen' in de vraag; de geluidssnelheid in
   lucht zoekt de leerling op in BiNaS 15A (temperatuur in °C, de tabel geeft kelvin). Snaarformule en Doppler komen hier niet voor.
   Geen opgaven uit v4-h4-toets.js hergebruikt (veerproef, veerconstante in N/cm, golfenergie, koord-fase, koord-u, resonantietabel,
   bekken, robotmier, hoorn). LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const PI2 = 2 * Math.PI;
const VL = { '-20': 319, '0': 332, '20': 343, '40': 354 };
const gr = c => (c < 0 ? '−' + (-c) : c) + ' °C';
const B15 = c => `Zoek de geluidssnelheid in lucht bij ${gr(c)} op in BiNaS tabel 15A.`;
const RAD = '<span class="let">Zet je rekenmachine op radialen (rad).</span>';
const LET = t => `<span class="let">${t}</span>`;
const NAAM = n => n === 1 ? 'grondtoon' : (n - 1) + 'e boventoon';
const Tmv = (m, C) => PI2 * Math.sqrt(m / C);
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §4.1 + §4.2 ═══════════ */
add([1, 2], { id: 'k-mv-aantal', titel: 'Hoeveel trillingen maakt een massa-veersysteem?', gen(H) {
    const m = H.n(100, 900, 2), C = H.n(10, 80, 2), t = H.kies([10, 20, 30, 60]), T = Tmv(m.v / 1000, C.v), n = t / T;
    return { tekst: `Een blokje van ${m.t} g hangt aan een veer met een veerconstante van ${C.t} N m⁻¹ en trilt op en neer.<br>Bereken hoeveel trillingen het blokje in ${t} s maakt.`, antw: n, dim: '-', sig: 2,
      valk: [[t / Tmv(m.v, C.v), 'Reken de massa om naar kg.'], [t * T, 'Het aantal trillingen is <i>t</i>/<i>T</i>, niet <i>t</i>·<i>T</i>.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, 2)} kg, <i>C</i> = ${C.t} N m⁻¹`, `<i>t</i> = ${t} s`], 'aantal trillingen', [`<i>T</i> = 2π√(<i>m</i>/<i>C</i>) = 2π√(${H.f(m.v / 1000, 2)} / ${C.t}) = ${H.f(T, 3)} s`, `<i>n</i> = <i>t</i>/<i>T</i> = ${t} / ${H.f(T, 3)} = ${H.f(n, 3)}`]) }; } });

add([1, 2], { id: 'k-mv-weg', titel: 'Afgelegde weg van een trillend blokje', gen(H) {
    const m = H.n(0.20, 2.0, 2), C = H.n(20, 200, 2), A = H.n(2.0, 8.0, 2), t = H.kies([5, 10, 15, 20]), T = Tmv(m.v, C.v), s = 4 * A.v / 100 * t / T;
    return { tekst: `Een massa van ${m.t} kg trilt aan een veer met <i>C</i> = ${C.t} N m⁻¹. De amplitude is ${A.t} cm.<br>Bereken hoeveel meter de massa in ${t} s aflegt.`, antw: s, dim: 'L', sig: 2, eenheid: 'm',
      valk: [[2 * A.v / 100 * t / T, 'In één trilling legt de massa vier keer de amplitude af (heen en terug, beide kanten).'], [A.v / 100 * t / T, 'In één trilling legt de massa 4<i>A</i> af.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>C</i> = ${C.t} N m⁻¹`, `<i>A</i> = ${A.t} cm = ${H.f(A.v / 100, 2)} m, <i>t</i> = ${t} s`], '<i>s</i>', [`<i>T</i> = 2π√(<i>m</i>/<i>C</i>) = ${H.f(T, 3)} s → ${H.f(t / T, 3)} trillingen`, `Per trilling: 4<i>A</i> = ${H.f(4 * A.v / 100, 2)} m`, `<i>s</i> = ${H.f(t / T, 3)} × ${H.f(4 * A.v / 100, 2)} = ${H.f(s, 3)} m`]) }; } });

add([1, 2], { id: 'k-mv-boven-onder', titel: 'Van de hoogste naar de laagste stand', gen(H) {
    const m = H.n(50, 500, 2), C = H.n(5.0, 50, 2), T = Tmv(m.v / 1000, C.v), t = T / 2;
    return { tekst: `Een gewichtje van ${m.t} g trilt aan een veer met een veerconstante van ${C.t} N m⁻¹.<br>Bereken hoe lang het gewichtje erover doet om van de hoogste naar de laagste stand te gaan.`, antw: t, dim: 't', sig: 2, eenheid: H.kies(['s', 'ms']),
      valk: [[T, 'Van hoogste naar laagste stand is een halve trilling.'], [T / 4, 'Van hoogste stand naar evenwichtsstand is een kwart; naar de laagste stand is een halve trilling.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, 2)} kg, <i>C</i> = ${C.t} N m⁻¹`], '<i>t</i>', [`<i>T</i> = 2π√(<i>m</i>/<i>C</i>) = ${H.f(T, 3)} s`, `Hoogste → laagste stand = ½<i>T</i> = ${H.f(t, 3)} s`]) }; } });

add([1, 2], { id: 'k-amplitude-T', type: 'twee', v: 'Je trekt een massa aan een veer twee keer zo ver uit voordat je hem loslaat.<br><b>Wat gebeurt er met de trillingstijd?</b>',
  o1: ['Die blijft gelijk', 'Die wordt 2 keer zo groot', 'Die wordt √2 keer zo groot'], a1: 0,
  o2: ['<i>T</i> = 2π√(<i>m</i>/<i>C</i>) hangt niet af van de amplitude', 'Een grotere afstand kost meer tijd, dus <i>T</i> wordt groter', 'De veerkracht wordt 2 keer zo groot, dus <i>T</i> wordt kleiner'], a2: 0,
  fb1: [null, 'De massa legt een grotere afstand af, maar gaat ook sneller.', 'De amplitude staat niet in de formule.'],
  fb2: [null, 'De snelheid wordt ook groter.', 'Dat klopt, maar daardoor wordt ook de versnelling groter: de tijd blijft gelijk.'],
  uitleg: 'De trillingstijd van een massa-veersysteem hangt alleen af van <i>m</i> en <i>C</i>. Een grotere amplitude geeft een grotere maximale snelheid, maar dezelfde <i>T</i> en <i>f</i>.' });

/* ═══════════ … + §4.3 ═══════════ */
add([1, 3], { id: 'k-fase-f', titel: 'Gereduceerde fase uit de frequentie', gen(H) {
    const f = H.n(2.0, 50, 2), t = H.n(0.10, 3.0, 2), phi = f.v * t.v, red = phi - Math.floor(phi);
    if (red < 0.05 || red > 0.95) return this.gen(H);
    return { tekst: `Een stemvork trilt met een frequentie van ${f.t} Hz. Op <i>t</i> = 0 s gaat de tip door de evenwichtsstand omhoog.<br>Bereken de gereduceerde fase op <i>t</i> = ${t.t} s.`, antw: red, dim: '-', sig: 2,
      valk: [[phi, 'Dat is de fase. Haal de hele trillingen eraf voor de gereduceerde fase.']],
      uitleg: H.uitw([`<i>f</i> = ${f.t} Hz, <i>t</i> = ${t.t} s`], 'φ<sub>r</sub>', [`<i>T</i> = 1/<i>f</i> = ${H.f(1 / f.v, 3)} s`, `φ = <i>t</i>/<i>T</i> = <i>t</i>·<i>f</i> = ${t.t} × ${f.t} = ${H.f(phi, 4)}`, `φ<sub>r</sub> = ${H.f(phi, 4)} − ${Math.floor(phi)} = ${H.f(red, 3)}`]) }; } });

add([1, 3], { id: 'k-vmax-f', titel: 'Maximale snelheid uit frequentie en uiterste standen', gen(H) {
    const f = H.n(1.0, 20, 2), d = H.n(1.0, 10, 2), A = d.v / 2 / 100, v = PI2 * A * f.v;
    return { tekst: `Een luidsprekerconus trilt met een frequentie van ${f.t} Hz. De afstand tussen de twee uiterste standen is ${d.t} cm.<br>Bereken de maximale snelheid van de conus.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
      valk: [[PI2 * 2 * A * f.v, 'De amplitude is de helft van de afstand tussen de uiterste standen.'], [4 * A * f.v, 'Dat is de gemiddelde snelheid; de maximale is 2π<i>A</i>/<i>T</i>.']],
      uitleg: H.uitw([`<i>f</i> = ${f.t} Hz → <i>T</i> = ${H.f(1 / f.v, 3)} s`, `<i>A</i> = ½ × ${d.t} cm = ${H.f(A, 3)} m`], '<i>v</i><sub>max</sub>', [`<i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i> = 2π × ${H.f(A, 3)} × ${f.t} = ${H.f(v, 3)} m s⁻¹`]) }; } });

/* ═══════════ … + §4.4 ═══════════ */
add([1, 4], { id: 'k-boei', titel: 'Golfsnelheid uit een dobberende boei', gen(H) {
    const n = H.kies([5, 8, 10, 12]), t = H.n(20, 80, 2), lam = H.n(4.0, 25, 2), T = t.v / n, v = lam.v / T;
    return { tekst: `Een boei op zee gaat ${n} keer op en neer in ${t.t} s. De afstand tussen twee opeenvolgende golftoppen is ${lam.t} m.<br>Bereken de snelheid van de golven.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
      valk: [[lam.v / t.v, 'Gebruik de trillingstijd: de tijd van één keer op en neer.'], [lam.v * T, 'Golfsnelheid = λ/<i>T</i> = <i>f</i>λ.']],
      uitleg: H.uitw([`${n} trillingen in ${t.t} s`, `λ = ${lam.t} m`], '<i>v</i>', [`<i>T</i> = ${t.t} / ${n} = ${H.f(T, 3)} s`, `<i>v</i> = λ/<i>T</i> = ${lam.t} / ${H.f(T, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } });

add([1, 4], { id: 'k-lucht-water', type: 'twee', v: 'Geluid van 440 Hz gaat vanuit de lucht het water in. In water is de geluidssnelheid ruim 4 keer zo groot.<br><b>Wat gebeurt er met de golflengte?</b>',
  o1: ['Die wordt ruim 4 keer zo groot', 'Die blijft gelijk', 'Die wordt ruim 4 keer zo klein'], a1: 0,
  o2: ['De frequentie (trillingen per seconde) blijft gelijk, en λ = <i>v</i>/<i>f</i>', 'De golflengte hangt alleen af van de bron, en die trilt nog hetzelfde', 'De golfsnelheid blijft gelijk en de bron trilt in water langzamer'], a2: 0,
  fb1: [null, 'De snelheid verandert, de frequentie niet: dan moet λ veranderen.', 'λ = <i>v</i>/<i>f</i>: een grotere <i>v</i> bij dezelfde <i>f</i> geeft een grotere λ.'],
  uitleg: 'Elke trilling van de lucht aan het wateroppervlak zet één trilling in het water in gang: de frequentie blijft 440 Hz. Met λ = <i>v</i>/<i>f</i> wordt de golflengte dan net zoveel keer groter als de snelheid.' });

/* ═══════════ … + §4.5 ═══════════ */
add([1, 5], { id: 'k-snaar-T', titel: 'Trillingstijd van een snaar in de grondtoon', gen(H) {
    const l = H.n(0.30, 1.0, 2), v = H.n(150, 500, 2), n = H.int(1, 3), f = n * v.v / (2 * l.v), T = 1 / f;
    return { tekst: `Een snaar van ${l.t} m trilt in de ${NAAM(n)}. De golfsnelheid in de snaar is ${v.t} m s⁻¹.<br>Bereken de trillingstijd van een punt van de snaar.`, antw: T, dim: 't', sig: 2, eenheid: 'ms',
      valk: [[l.v / n / v.v, 'Een snaar heeft twee vaste uiteinden: <i>l</i> = <i>n</i> · ½λ, dus λ = 2<i>l</i>/<i>n</i>.'], [f, 'Dat is de frequentie; de trillingstijd is 1/<i>f</i>.']],
      uitleg: H.uitw([`<i>l</i> = ${l.t} m, ${NAAM(n)} (<i>n</i> = ${n})`, `<i>v</i> = ${v.t} m s⁻¹`], '<i>T</i>', [`λ = 2<i>l</i>/<i>n</i> = ${H.f(2 * l.v / n, 3)} m`, `<i>f</i> = <i>v</i>/λ = ${H.f(f, 3)} Hz`, `<i>T</i> = 1/<i>f</i> = ${H.f(T, 3)} s`]) }; } });

add([1, 5], { id: 'k-pijp-trillingen', titel: 'Hoeveel trillingen maakt de lucht in een halfopen pijp?', gen(H) {
    const c = H.kies([0, 20, 40]), l = H.n(0.20, 1.2, 2), vv = VL[c], f = vv / (4 * l.v), t = H.kies([0.10, 0.25, 0.50]), n = f * t;
    return { tekst: `Een halfopen orgelpijp van ${l.t} m speelt zijn grondtoon. De temperatuur is ${gr(c)}. ${B15(c)}<br>Bereken hoeveel trillingen de lucht bij de opening maakt in ${String(t).replace('.', ',')} s.`, antw: n, dim: '-', sig: 2,
      valk: [[vv / (2 * l.v) * t, 'Een halfopen pijp: <i>l</i> = ¼λ in de grondtoon, niet ½λ.']],
      uitleg: H.uitw([`<i>l</i> = ${l.t} m, halfopen, grondtoon`, `<i>v</i> = ${vv} m s⁻¹ (BiNaS 15A, ${c + 273} K)`], 'aantal trillingen', [`λ = 4<i>l</i> = ${H.f(4 * l.v, 3)} m`, `<i>f</i> = <i>v</i>/λ = ${H.f(f, 3)} Hz`, `<i>n</i> = <i>f</i>·<i>t</i> = ${H.f(f, 3)} × ${String(t).replace('.', ',')} = ${H.f(n, 3)}`]) }; } });

/* ═══════════ §4.2 + … ═══════════ */
add([2, 3], { id: 'k-mv-vmax', titel: 'Maximale snelheid van een massa-veersysteem', gen(H) {
    const m = H.n(0.10, 1.5, 2), C = H.n(10, 150, 2), A = H.n(2.0, 10, 2), T = Tmv(m.v, C.v), v = PI2 * A.v / 100 / T;
    return { tekst: `Een massa van ${m.t} kg trilt aan een veer met <i>C</i> = ${C.t} N m⁻¹. De amplitude is ${A.t} cm.<br>Bereken de snelheid van de massa als hij door de evenwichtsstand gaat.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
      valk: [[4 * A.v / 100 / T, 'Dat is de gemiddelde snelheid. Door de evenwichtsstand gaat de massa het snelst: 2π<i>A</i>/<i>T</i>.'], [PI2 * A.v / T, 'Reken de amplitude om naar m.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>C</i> = ${C.t} N m⁻¹`, `<i>A</i> = ${A.t} cm = ${H.f(A.v / 100, 2)} m`], '<i>v</i><sub>max</sub>', [`<i>T</i> = 2π√(<i>m</i>/<i>C</i>) = ${H.f(T, 3)} s`, `<i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i> = 2π × ${H.f(A.v / 100, 2)} / ${H.f(T, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } });

add([2, 3], { id: 'k-massa4-vmax', type: 'twee', v: 'Je hangt aan dezelfde veer een <b>vier keer zo grote massa</b> en laat hem met <b>dezelfde amplitude</b> trillen.<br><b>Wat gebeurt er met de maximale snelheid?</b>',
  o1: ['Die wordt 2 keer zo klein', 'Die wordt 4 keer zo klein', 'Die blijft gelijk'], a1: 0,
  o2: ['<i>T</i> = 2π√(<i>m</i>/<i>C</i>) wordt 2 keer zo groot, en <i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i>', '<i>v</i><sub>max</sub> is omgekeerd evenredig met <i>m</i>', 'De amplitude is gelijk, dus de snelheid ook'], a2: 0,
  fb1: [null, 'Let op de wortel in <i>T</i> = 2π√(<i>m</i>/<i>C</i>).', 'De trillingstijd verandert, dus ook de snelheid.'],
  uitleg: 'Vier keer zo grote massa → √4 = 2 keer zo grote trillingstijd. Dezelfde afstand in twee keer zoveel tijd: <i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i> wordt 2 keer zo klein.' });

add([2, 4], { id: 'k-mv-koord', titel: 'Een massa-veersysteem maakt golven in een koord', gen(H) {
    const m = H.n(0.10, 1.0, 2), C = H.n(20, 200, 2), v = H.n(1.0, 6.0, 2), T = Tmv(m.v, C.v), lam = v.v * T;
    return { tekst: `Een massa van ${m.t} kg trilt aan een veer met <i>C</i> = ${C.t} N m⁻¹. Aan de massa zit een lang horizontaal koord vast, waarin zo een lopende golf ontstaat. De golfsnelheid in het koord is ${v.t} m s⁻¹.<br>Bereken de golflengte.`, antw: lam, dim: 'L', sig: 2, eenheid: H.kies(['m', 'cm']),
      valk: [[v.v / T, 'λ = <i>v</i>·<i>T</i> = <i>v</i>/<i>f</i>, niet <i>v</i>/<i>T</i>.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>C</i> = ${C.t} N m⁻¹`, `<i>v</i> = ${v.t} m s⁻¹`], 'λ', ['De golf heeft dezelfde trillingstijd als de bron.', `<i>T</i> = 2π√(<i>m</i>/<i>C</i>) = ${H.f(T, 3)} s`, `λ = <i>v</i>·<i>T</i> = ${v.t} × ${H.f(T, 3)} = ${H.f(lam, 3)} m`]) }; } });

add([2, 4], { id: 'k-zwaarder-lambda', type: 'twee', v: 'Een massa aan een veer maakt golven in een lang koord. Je vervangt de massa door een zwaardere. De golfsnelheid in het koord blijft gelijk.<br><b>Wat gebeurt er met de golflengte?</b>',
  o1: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk'], a1: 0,
  o2: ['De trillingstijd wordt groter, en λ = <i>v</i>·<i>T</i>', 'Een zwaardere massa maakt de golf langzamer', 'De golflengte hangt alleen af van het koord'], a2: 0,
  fb1: [null, 'Een grotere massa geeft een grotere <i>T</i>, dus een lagere frequentie.', 'λ hangt ook af van de frequentie van de bron.'],
  uitleg: '<i>T</i> = 2π√(<i>m</i>/<i>C</i>): een zwaardere massa trilt langzamer. Bij dezelfde golfsnelheid is λ = <i>v</i>·<i>T</i> dan groter.' });

add([2, 5], { id: 'k-mv-snaar-res', titel: 'Massa-veersysteem in resonantie met een snaar', gen(H) {
    const l = H.n(1.0, 4.0, 2), v = H.n(4.0, 15, 2), C = H.n(20, 150, 2), f = v.v / (2 * l.v), m = C.v / (PI2 * f) ** 2;
    return { tekst: `Een lang gespannen touw van ${l.t} m wordt aangedreven door een massa aan een veer (<i>C</i> = ${C.t} N m⁻¹). De golfsnelheid in het touw is ${v.t} m s⁻¹. Het touw komt in resonantie in de grondtoon (beide uiteinden zijn knopen).<br>Bereken de massa aan de veer.`, antw: m, dim: 'm', sig: 2, eenheid: H.kies(['kg', 'g']),
      valk: [[C.v / (PI2 * v.v / l.v) ** 2, 'In de grondtoon is <i>l</i> = ½λ, dus λ = 2<i>l</i>.'], [C.v / f ** 2, 'Vergeet 2π niet: <i>T</i> = 2π√(<i>m</i>/<i>C</i>).']],
      uitleg: H.uitw([`<i>l</i> = ${l.t} m, grondtoon, <i>v</i> = ${v.t} m s⁻¹`, `<i>C</i> = ${C.t} N m⁻¹`], '<i>m</i>', [`λ = 2<i>l</i> = ${H.f(2 * l.v, 3)} m → <i>f</i> = <i>v</i>/λ = ${H.f(f, 3)} Hz`, 'Resonantie: de eigenfrequentie van het massa-veersysteem is gelijk.', `<i>T</i> = 1/<i>f</i> = ${H.f(1 / f, 3)} s = 2π√(<i>m</i>/<i>C</i>) → <i>m</i> = <i>C</i>(<i>T</i>/2π)² = ${H.f(m, 3)} kg`]) }; } });

/* ═══════════ §4.3 + … ═══════════ */
add([3, 4], { id: 'k-golf-uP', titel: 'Uitwijking van een punt in een lopende golf', gen(H) {
    const T = H.kies([0.20, 0.40, 0.50, 0.80]), v = H.n(1.0, 4.0, 2), A = H.n(2.0, 6.0, 2), x = H.n(0.20, 1.0, 2), lam = v.v * T, t0 = x.v / v.v;
    const t = Math.round((t0 + H.int(5, 30) / 10 * T) * 100) / 100, phi = t / T - x.v / lam, u = A.v * Math.sin(PI2 * phi);
    if (Math.abs(u) < 0.2 * A.v || t <= t0) return this.gen(H);
    return { tekst: `Het begin van een lang koord wordt vanaf <i>t</i> = 0 s op en neer bewogen met <i>u</i> = <i>A</i> sin(2π<i>t</i>/<i>T</i>), met <i>A</i> = ${A.t} cm en <i>T</i> = ${String(T).replace('.', ',')} s. De golfsnelheid in het koord is ${v.t} m s⁻¹. Punt P ligt ${x.t} m van het begin.<br>Bereken de uitwijking van P op <i>t</i> = ${String(t).replace('.', ',')} s. ${RAD}`, antw: u / 100, dim: 'L', sig: 2, eenheid: 'cm', mogNeg: true,
      valk: [[A.v * Math.sin(PI2 * t / T) / 100, 'P loopt achter op de bron: P is pas ' + H.f(t0, 2) + ' s later begonnen.']],
      uitleg: H.uitw([`<i>A</i> = ${A.t} cm, <i>T</i> = ${String(T).replace('.', ',')} s, <i>v</i> = ${v.t} m s⁻¹`, `<i>x</i><sub>P</sub> = ${x.t} m, <i>t</i> = ${String(t).replace('.', ',')} s`], '<i>u</i><sub>P</sub>', [`De golf bereikt P na ${x.t} / ${v.t} = ${H.f(t0, 3)} s`, `P trilt dus ${H.f(t - t0, 3)} s: fase φ<sub>P</sub> = ${H.f(t - t0, 3)} / ${String(T).replace('.', ',')} = ${H.f(phi, 3)}`, `<i>u</i> = ${A.t} × sin(2π × ${H.f(phi, 3)}) = ${H.f(u, 3)} cm`]) }; } });

add([3, 4], { id: 'k-deeltje-golf', titel: 'Deeltjessnelheid tegenover golfsnelheid', gen(H) {
    const A = H.n(1.0, 5.0, 2), lam = H.n(0.50, 4.0, 2), r = PI2 * A.v / 100 / lam.v;
    return { tekst: `In een koord loopt een golf met een amplitude van ${A.t} cm en een golflengte van ${lam.t} m.<br>Bereken hoeveel keer zo groot de maximale snelheid van een punt van het koord is als de golfsnelheid (de frequentie heb je niet nodig).`, antw: r, dim: '-', sig: 2,
      valk: [[PI2 * A.v / lam.v, 'Reken de amplitude om naar m.'], [1 / r, 'Je hebt de verhouding omgedraaid.']],
      uitleg: H.uitw([`<i>A</i> = ${A.t} cm = ${H.f(A.v / 100, 2)} m, λ = ${lam.t} m`], '<i>v</i><sub>max</sub>/<i>v</i><sub>golf</sub>', ['<i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i> en <i>v</i><sub>golf</sub> = λ/<i>T</i>', `<i>v</i><sub>max</sub>/<i>v</i><sub>golf</sub> = 2π<i>A</i>/λ = 2π × ${H.f(A.v / 100, 2)} / ${lam.t} = ${H.f(r, 3)}`, LET('De punten van het koord bewegen op en neer; de golfvorm beweegt opzij. Dat zijn twee verschillende snelheden.')]) }; } });

add([3, 5], { id: 'k-staand-fase', type: 'twee', v: 'In een staande golf in een snaar liggen punt P en punt Q vlak naast elkaar, aan weerszijden van een knoop.<br><b>Wat is het faseverschil tussen P en Q?</b>',
  o1: ['½ (ze zijn in tegenfase)', '0 (ze zijn in fase)', '¼'], a1: 0,
  o2: ['Aan weerszijden van een knoop bewegen de punten precies tegengesteld', 'Punten die vlak naast elkaar liggen, bewegen altijd precies gelijk op', 'Tussen een knoop en een buik zit altijd precies een kwart golflengte'], a2: 0,
  fb1: [null, 'Dat geldt voor punten tussen dezelfde twee knopen.', 'In een staande golf zijn punten óf in fase óf in tegenfase.'],
  uitleg: 'In een staande golf bewegen alle punten tussen twee knopen in fase. Over een knoop heen wisselt de richting: punten aan weerszijden van een knoop hebben faseverschil ½.' });

add([3, 5], { id: 'k-buis-vmax', titel: 'Maximale snelheid van de lucht in een open buis', gen(H) {
    const c = H.kies([0, 20, 40]), l = H.n(0.30, 1.2, 2), n = H.int(1, 3), A = H.n(0.10, 0.80, 2), vv = VL[c], f = n * vv / (2 * l.v), v = PI2 * A.v / 1000 * f;
    return { tekst: `Een open buis van ${l.t} m klinkt in de ${NAAM(n)} bij ${gr(c)}. ${B15(c)} In een buik trillen de luchtdeeltjes met een amplitude van ${A.t} mm.<br>Bereken de maximale snelheid van de luchtdeeltjes in een buik.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
      valk: [[PI2 * A.v / 1000 * n * vv / (4 * l.v), 'Een open buis heeft aan beide kanten een buik: <i>l</i> = <i>n</i> · ½λ.']],
      uitleg: H.uitw([`<i>l</i> = ${l.t} m, open, ${NAAM(n)} (<i>n</i> = ${n})`, `<i>v</i> = ${vv} m s⁻¹, <i>A</i> = ${A.t} mm`], '<i>v</i><sub>max</sub>', [`λ = 2<i>l</i>/<i>n</i> = ${H.f(2 * l.v / n, 3)} m → <i>f</i> = <i>v</i>/λ = ${H.f(f, 3)} Hz`, `<i>v</i><sub>max</sub> = 2π<i>Af</i> = 2π × ${H.f(A.v / 1000, 2)} × ${H.f(f, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } });

add([4, 5], { id: 'k-snaar-lucht', titel: 'Van snaar naar geluidsgolf in de lucht', gen(H) {
    const c = H.kies([0, 20]), l = H.n(0.50, 0.80, 2), v = H.n(200, 450, 2), n = H.int(1, 3), f = n * v.v / (2 * l.v), lam = VL[c] / f;
    return { tekst: `Een gitaarsnaar van ${l.t} m trilt in de ${NAAM(n)}; de golfsnelheid in de snaar is ${v.t} m s⁻¹. Het geluid gaat door de lucht van ${gr(c)}. ${B15(c)}<br>Bereken de golflengte van het geluid in de lucht.`, antw: lam, dim: 'L', sig: 2, eenheid: H.kies(['m', 'cm']),
      valk: [[2 * l.v / n, 'Dat is de golflengte in de snaar. In de lucht is de frequentie gelijk, maar de snelheid anders.']],
      uitleg: H.uitw([`<i>l</i> = ${l.t} m, ${NAAM(n)}, <i>v</i><sub>snaar</sub> = ${v.t} m s⁻¹`, `<i>v</i><sub>lucht</sub> = ${VL[c]} m s⁻¹`], 'λ<sub>lucht</sub>', [`λ<sub>snaar</sub> = 2<i>l</i>/<i>n</i> = ${H.f(2 * l.v / n, 3)} m → <i>f</i> = ${v.t} / ${H.f(2 * l.v / n, 3)} = ${H.f(f, 3)} Hz`, 'De lucht trilt met dezelfde frequentie.', `λ<sub>lucht</sub> = ${VL[c]} / ${H.f(f, 3)} = ${H.f(lam, 3)} m`]) }; } });

add([4, 5], { id: 'k-staand-ontstaan', type: 'twee', v: 'In een snaar die aan beide kanten vastzit ontstaat na het tokkelen een staande golf.<br><b>Hoe ontstaat die staande golf?</b>',
  o1: ['Door twee lopende golven die in tegengestelde richting lopen', 'Door één lopende golf die na een tijdje in de snaar stil komt te staan', 'Doordat de snaar maar één kant op kan bewegen'], a1: 0,
  o2: ['De golven kaatsen terug tegen de vaste uiteinden en lopen door elkaar heen', 'De golfsnelheid in de snaar wordt door de vaste uiteinden precies nul', 'De vaste uiteinden houden de golf tegen, zodat hij in het midden blijft'], a2: 0,
  fb1: [null, 'De golven blijven lopen; alleen het patroon staat stil.', 'Ook in een staande golf bewegen de punten op en neer.'],
  uitleg: 'Een staande golf is de som van twee lopende golven met dezelfde frequentie die in tegengestelde richting lopen; in een snaar ontstaan die door terugkaatsing tegen de vaste uiteinden. Waar ze elkaar steeds uitdoven liggen knopen.' });

window.COMBI.v4h4 = L;
})();
