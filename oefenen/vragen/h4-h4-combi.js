/* Individueel oefenen – Combineren HAVO 4 · H4 Trillingen en golven, sinds 17 dec 2026 (HAVO-niveau: lichter dan v4-h4-combi.js)
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §4.1 + §4.2', '§4.1 t/m §4.3', '§4.1 t/m §4.4' en '§4.1 t/m §4.5' van; de engine verdeelt de paragrafen evenredig.
   Havo: §4.3 is Resonantie (niet Fase en snelheid zoals bij vwo). Geen sinus, fase, maximale snelheid met 2πA/T, snaarformule
   of doppler. Hooguit twee rekenstappen; de tussenstap staat in de vraag ('Bereken eerst …'). Geluidssnelheid in lucht zoekt de
   leerling op in BiNaS 15A. Elk paar paragrafen heeft 2 opgaven.
   Geen opgaven uit h4-h4-toets.js of v4-h4-toets.js hergebruikt (veerproef, mondharp, mondholte, golf in een touw,
   resonantietabel, train whistle). LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const PI2 = 2 * Math.PI, G = 9.81;
const VL = { '0': 332, '20': 343, '40': 354 };
const gr = c => c + ' °C';
const B15 = c => `Zoek de geluidssnelheid in lucht bij ${gr(c)} op in BiNaS tabel 15A.`;
const LET = t => `<span class="let">${t}</span>`;
const Tmv = (m, C) => PI2 * Math.sqrt(m / C);
const vk = (antw, arr) => arr.filter(v => Math.abs(v[0] - antw) > 0.05 * Math.abs(antw));
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §4.1 + §4.2 ═══════════ */
add([1, 2], { id: 'k-mv-aantal', titel: 'Hoeveel trillingen maakt een massa-veersysteem?', gen(H) {
    const m = H.n(100, 900, 2), C = H.n(10, 80, 2), t = H.kies([10, 20, 30, 60]); const T = Tmv(m.v / 1000, C.v), n = t / T;
    return { tekst: `Een blokje van ${m.t} g trilt aan een veer met een veerconstante van ${C.t} N m⁻¹.<br>Bereken hoeveel trillingen het blokje in ${t} s maakt. Bereken eerst de trillingstijd.`, antw: n, dim: '-', sig: 2,
      valk: [[t / Tmv(m.v, C.v), 'Reken de massa om naar kg.'], [T, 'Dat is de trillingstijd.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, 2)} kg, <i>C</i> = ${C.t} N m⁻¹`, `<i>t</i> = ${t} s`], 'aantal trillingen', [`<i>T</i> = 2π√(<i>m</i>/<i>C</i>) = ${H.f(T, 3)} s`, `aantal = ${t} / ${H.f(T, 3)} = ${H.f(n, 3)}`]) }; } });
add([1, 2], { id: 'k-mv-weg', titel: 'Afgelegde weg van een trillend blokje', gen(H) {
    const m = H.n(0.20, 2.0, 2), C = H.n(20, 80, 2), A = H.n(2.0, 6.0, 2); const T = Tmv(m.v, C.v), s = 4 * A.v / 100;
    const n = H.kies([5, 10, 20]);
    return { tekst: `Een massa van ${m.t} kg trilt aan een veer met <i>C</i> = ${C.t} N m⁻¹. De amplitude is ${A.t} cm. Neem aan dat de amplitude gelijk blijft.<br>Bereken hoeveel meter de massa aflegt in ${n} trillingen. ${LET('In één trilling legt de massa 4<i>A</i> af.')}`, antw: n * s, dim: 'L', sig: 2, eenheid: 'm',
      valk: [[n * 2 * A.v / 100, 'In één trilling legt de massa 4<i>A</i> af, niet 2<i>A</i>.'], [n * T, 'Dat is de tijd van ' + n + ' trillingen, niet de afstand.']],
      uitleg: H.uitw([`<i>A</i> = ${A.t} cm`, `${n} trillingen`], '<i>s</i>', [`Per trilling: 4<i>A</i> = ${H.f(4 * A.v, 2)} cm`, `<i>s</i> = ${n} × ${H.f(4 * A.v, 2)} = ${H.f(n * 4 * A.v, 3)} cm = ${H.f(n * s, 3)} m`, LET('De massa en de veerconstante heb je hier niet nodig: de afstand hangt alleen af van de amplitude.')]) }; } });

add([1, 2], { id: 'k-mv-f', titel: 'Veerconstante uit het aantal trillingen', gen(H) {
    const m = H.n(100, 800, 2), n = H.kies([10, 20]), t = H.n(5.0, 15, 2); const T = t.v / n, C = 4 * Math.PI * Math.PI * (m.v / 1000) / (T * T);
    return { tekst: `Een blokje van ${m.t} g hangt aan een veer. Het blokje maakt ${n} trillingen in ${t.t} s.<br>Bereken de veerconstante van de veer. Bereken eerst de trillingstijd.`, antw: C, dim: 'C', sig: 2, eenheid: 'N m⁻¹',
      valk: [[4 * Math.PI * Math.PI * m.v / (T * T), 'Reken de massa om naar kg.'], [4 * Math.PI * Math.PI * (m.v / 1000) / (t.v * t.v), 'Gebruik de tijd van één trilling.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, 2)} kg`, `${n} trillingen in ${t.t} s`], '<i>C</i>', [`<i>T</i> = ${t.t} / ${n} = ${H.f(T, 3)} s`, `<i>T</i> = 2π√(<i>m</i>/<i>C</i>) → <i>C</i> = 4π²<i>m</i>/<i>T</i>² = 4π² × ${H.f(m.v / 1000, 2)} / ${H.f(T, 3)}² = ${H.f(C, 3)} N m⁻¹`]) }; } });

/* ═══════════ §4.1 + §4.3 ═══════════ */
add([1, 3], { id: 'k-schommel-onder', titel: 'Hoe vaak gaat de schommel door de laagste stand?', gen(H) {
    const l = H.n(1.8, 3.5, 2); const T = PI2 * Math.sqrt(l.v / G), n = 2 * 60 / T;
    return { tekst: `De touwen van een schommel zijn ${l.t} m lang. Voor de trillingstijd van een schommel geldt <i>T</i> = 2π√(<i>l</i>/<i>g</i>) met <i>g</i> = 9,81 m s⁻².<br>Bereken hoe vaak de schommel in één minuut door de laagste stand gaat. Bereken eerst de trillingstijd.`, antw: n, dim: '-', sig: 2,
      valk: [[60 / T, 'Per trilling gaat de schommel 2 keer door de laagste stand.']],
      uitleg: H.uitw([`<i>l</i> = ${l.t} m`], 'aantal keer door de laagste stand', [`<i>T</i> = 2π√(${l.t} / 9,81) = ${H.f(T, 3)} s`, `In 60 s: 60 / ${H.f(T, 3)} = ${H.f(60 / T, 3)} trillingen`, `Per trilling 2 keer door de laagste stand: ${H.f(n, 3)} keer`]) }; } });
add([1, 3], { id: 'k-glas', titel: 'Eigenfrequentie van een wijnglas uit een oscillogram', gen(H) {
    const tb = H.kies([0.5, 1]), Td = H.kies([2, 2.5, 4, 5]); const T = Td * tb / 1000, f = 1 / T;
    return { tekst: `Een luidspreker laat een wijnglas meetrillen: het glas is in resonantie. Op een oscilloscoop met de tijdbasis op ${String(tb).replace('.', ',')} ms/div beslaat één trilling van het geluid ${H.f(Td, 2)} hokjes.<br>Bereken de eigenfrequentie van het glas.`, antw: f, dim: 'f', sig: 2, eenheid: 'Hz',
      valk: [[1 / (Td * tb), 'Reken ms om naar s.'], [T, 'Dat is de trillingstijd.']],
      uitleg: H.uitw([`${String(tb).replace('.', ',')} ms/div, één trilling = ${H.f(Td, 2)} div`], '<i>f</i><sub>eigen</sub>', [`<i>T</i> = ${H.f(Td, 2)} × ${String(tb).replace('.', ',')} = ${H.f(Td * tb, 2)} ms = ${H.f(T, 2)} s`, `<i>f</i> = 1/<i>T</i> = ${H.f(f, 3)} Hz`, 'Resonantie: de frequentie van het geluid is gelijk aan de eigenfrequentie van het glas.']) }; } });

/* ═══════════ §4.1 + §4.4 ═══════════ */
add([1, 4], { id: 'k-boei', titel: 'Golfsnelheid uit een dobberende boei', gen(H) {
    const n = H.kies([5, 8, 10, 12]), t = H.n(20, 60, 2), lam = H.n(5.0, 25, 2); const T = t.v / n, v = lam.v / T;
    return { tekst: `Een boei op zee gaat ${n} keer op en neer in ${t.t} s. De afstand tussen twee golftoppen is ${lam.t} m.<br>Bereken de golfsnelheid. Bereken eerst de trillingstijd.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
      valk: [[lam.v * T, '<i>v</i> = λ/<i>T</i>, niet λ·<i>T</i>.'], [lam.v / t.v, 'Gebruik de tijd van één trilling.']],
      uitleg: H.uitw([`${n} trillingen in ${t.t} s`, `λ = ${lam.t} m`], '<i>v</i>', [`<i>T</i> = ${t.t} / ${n} = ${H.f(T, 3)} s`, `<i>v</i> = λ/<i>T</i> = ${lam.t} / ${H.f(T, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } });
add([1, 4], { id: 'k-osc-lambda', titel: 'Golflengte van een toon uit een oscillogram', gen(H) {
    const tb = H.kies([0.5, 1, 2]), Td = H.kies([2, 2.5, 4, 5]), c = H.kies(['0', '20', '40']); const T = Td * tb / 1000, lam = VL[c] * T;
    return { tekst: `Op een oscilloscoop met de tijdbasis op ${String(tb).replace('.', ',')} ms/div beslaat één trilling van een toon ${H.f(Td, 2)} hokjes. De temperatuur is ${gr(c)}.<br>Bereken de golflengte van de toon in lucht. Bereken eerst de trillingstijd. ${B15(c)}`, antw: lam, dim: 'L', sig: 2, eenheid: lam < 1 ? 'cm' : 'm',
      valk: [[VL[c] / T, 'λ = <i>v</i>·<i>T</i> (of λ = <i>v</i>/<i>f</i>).'], ...(c === '20' ? [] : [[343 * T, 'Gebruik de geluidssnelheid bij ' + gr(c) + '.']])],
      uitleg: H.uitw([`één trilling = ${H.f(Td, 2)} div × ${String(tb).replace('.', ',')} ms/div`, `BiNaS 15A: <i>v</i> = ${VL[c]} m s⁻¹`], 'λ', [`<i>T</i> = ${H.f(Td * tb, 2)} ms = ${H.f(T, 2)} s`, `λ = <i>v</i>·<i>T</i> = ${VL[c]} × ${H.f(T, 2)} = ${H.f(lam, 3)} m`]) }; } });

/* ═══════════ §4.1 + §4.5 ═══════════ */
add([1, 5], { id: 'k-snaar-T', titel: 'Trillingstijd van een snaar in de grondtoon', gen(H) {
    const l = H.n(0.50, 0.90, 2), v = H.n(100, 400, 2); const lam = 2 * l.v, T = lam / v.v;
    return { tekst: `Een snaar van ${l.t} m trilt in de grondtoon. De golfsnelheid in de snaar is ${v.t} m s⁻¹.<br>Bereken de trillingstijd van een punt van de snaar. Bereken eerst de golflengte.`, antw: T, dim: 't', sig: 2, eenheid: 'ms',
      valk: [[l.v / v.v, 'Bij de grondtoon is <i>l</i> = ½λ, dus λ = 2<i>l</i>.'], [v.v / lam, 'Dat is de frequentie; <i>T</i> = 1/<i>f</i>.']],
      uitleg: H.uitw([`<i>l</i> = ${l.t} m, <i>v</i> = ${v.t} m s⁻¹`], '<i>T</i>', [`Grondtoon K B K: <i>l</i> = ½λ → λ = ${H.f(lam, 2)} m`, `<i>T</i> = λ/<i>v</i> = ${H.f(lam, 2)} / ${v.t} = ${H.f(T, 3)} s = ${H.f(T * 1000, 3)} ms`]) }; } });
add([1, 5], { id: 'k-pijp-T', titel: 'Trillingstijd van de lucht in een halfopen buis', gen(H) {
    const l = H.n(0.20, 1.5, 2), c = H.kies(['0', '20', '40']); const lam = 4 * l.v, f = VL[c] / lam, T = 1 / f;
    return { tekst: `Een buis van ${l.t} m is aan één kant open en klinkt in de grondtoon bij ${gr(c)}. ${B15(c)}<br>Bereken de trillingstijd van de toon. Bereken eerst de golflengte.`, antw: T, dim: 't', sig: 2, eenheid: 'ms',
      valk: [[2 * l.v / VL[c], 'Bij één open uiteinde is de grondtoon <i>l</i> = ¼λ, niet ½λ.'], [f, 'Dat is de frequentie.']],
      uitleg: H.uitw([`<i>l</i> = ${l.t} m, grondtoon, één kant open`, `<i>v</i> = ${VL[c]} m s⁻¹`], '<i>T</i>', [`Grondtoon B K: <i>l</i> = ¼λ → λ = ${H.f(lam, 3)} m`, `<i>T</i> = λ/<i>v</i> = ${H.f(lam, 3)} / ${VL[c]} = ${H.f(T, 3)} s = ${H.f(T * 1000, 3)} ms`]) }; } });

/* ═══════════ §4.2 + §4.3 ═══════════ */
add([2, 3], { id: 'k-res-massa', titel: 'Welke massa geeft resonantie?', gen(H) {
    const C = H.n(20, 90, 2), f = H.n(1.5, 4.0, 2); const T = 1 / f.v, m = C.v * (T / PI2) ** 2;
    return { tekst: `Een motortje laat een veer met een veerconstante van ${C.t} N m⁻¹ op en neer gaan met een frequentie van ${f.t} Hz. Je wilt een massa aan de veer hangen die in resonantie komt.<br>Bereken de massa. Bereken eerst de trillingstijd.`, antw: m, dim: 'm', sig: 2, eenheid: 'g',
      valk: [[C.v * (f.v / PI2) ** 2, 'Vul de trillingstijd in, niet de frequentie.'], [C.v * T / PI2, 'Vergeet niet te kwadrateren.']],
      uitleg: H.uitw([`<i>C</i> = ${C.t} N m⁻¹`, `<i>f</i> = ${f.t} Hz`], '<i>m</i>', ['Resonantie: eigenfrequentie = frequentie van het motortje', `<i>T</i> = 1/<i>f</i> = ${H.f(T, 3)} s`, `<i>m</i> = (<i>T</i>/2π)² × <i>C</i> = (${H.f(T, 3)} / 2π)² × ${C.t} = ${H.f(m, 3)} kg = ${H.f(m * 1000, 3)} g`]) }; } });
add([2, 3], { id: 'k-res-zwaarder', type: 'twee', v: 'Een massa aan een veer is in resonantie met een motortje. Je hangt er een zwaardere massa aan.<br><b>Moet het motortje nu sneller of langzamer draaien om weer resonantie te krijgen?</b>', o1: ['Langzamer', 'Sneller', 'Even snel'], a1: 0,
  o2: ['Met een grotere massa is de trillingstijd groter en de eigenfrequentie kleiner', 'Een zwaardere massa heeft meer kracht nodig, dus moet het motortje sneller draaien', 'De eigenfrequentie hangt alleen af van de veerconstante en niet van de massa'], a2: 0,
  fb2: [null, 'Het gaat om de frequentie, niet om de kracht.', 'Bij een massa-veersysteem wel: <i>T</i> = 2π√(<i>m</i>/<i>C</i>).'], uitleg: 'Grotere <i>m</i> → grotere <i>T</i> → kleinere eigenfrequentie: het motortje moet langzamer.' });

/* ═══════════ §4.2 + §4.4 ═══════════ */
add([2, 4], { id: 'k-mv-koord', titel: 'Een massa-veersysteem maakt golven in een koord', gen(H) {
    const m = H.n(0.20, 1.0, 2), C = H.n(10, 50, 2), v = H.n(1.0, 4.0, 2); const T = Tmv(m.v, C.v), lam = v.v * T;
    return { tekst: `Een massa van ${m.t} kg trilt aan een veer met <i>C</i> = ${C.t} N m⁻¹. Aan de massa zit een lang koord vast. In het koord ontstaat een golf met een snelheid van ${v.t} m s⁻¹.<br>Bereken de golflengte. Bereken eerst de trillingstijd.`, antw: lam, dim: 'L', sig: 2, eenheid: 'm',
      valk: vk(lam, [[v.v / T, 'λ = <i>v</i>·<i>T</i>.']]),
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>C</i> = ${C.t} N m⁻¹`, `<i>v</i> = ${v.t} m s⁻¹`], 'λ', [`<i>T</i> = 2π√(${m.t} / ${C.t}) = ${H.f(T, 3)} s`, `λ = <i>v</i>·<i>T</i> = ${v.t} × ${H.f(T, 3)} = ${H.f(lam, 3)} m`]) }; } });
add([2, 4], { id: 'k-zwaarder-lambda', type: 'twee', v: 'Een massa aan een veer maakt golven in een lang koord. Je vervangt de massa door een zwaardere. De golfsnelheid in het koord blijft gelijk.<br><b>Wat gebeurt er met de golflengte?</b>', o1: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk'], a1: 0,
  o2: ['De trillingstijd wordt groter en λ = <i>v</i>·<i>T</i>', 'Een zwaardere massa maakt de golf sneller', 'De golflengte hangt alleen af van het koord'], a2: 0, uitleg: 'Zwaardere massa → grotere <i>T</i>. Bij dezelfde <i>v</i> is λ = <i>vT</i> dan groter.' });

/* ═══════════ §4.2 + §4.5 ═══════════ */
add([2, 5], { id: 'k-mv-snaar', titel: 'Massa-veersysteem laat een touw meetrillen', gen(H) {
    const m = H.n(0.10, 0.50, 2), C = H.n(40, 120, 2), l = H.n(1.5, 4.0, 2); const f = 1 / Tmv(m.v, C.v), v = 2 * l.v * f;
    return { tekst: `Een massa van ${m.t} kg trilt aan een veer met <i>C</i> = ${C.t} N m⁻¹. Hij laat een gespannen touw van ${l.t} m meetrillen; in het touw staat de grondtoon (K B K).<br>Bereken de golfsnelheid in het touw. Bereken eerst de frequentie van het massa-veersysteem.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
      valk: [[l.v * f, 'Bij de grondtoon is λ = 2<i>l</i>.'], [2 * l.v / f, '<i>v</i> = λ<i>f</i>.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>C</i> = ${C.t} N m⁻¹`, `<i>l</i> = ${l.t} m, grondtoon`], '<i>v</i>', [`<i>T</i> = 2π√(${m.t} / ${C.t}) = ${H.f(1 / f, 3)} s → <i>f</i> = ${H.f(f, 3)} Hz`, `Grondtoon: λ = 2<i>l</i> = ${H.f(2 * l.v, 3)} m`, `<i>v</i> = λ<i>f</i> = ${H.f(2 * l.v, 3)} × ${H.f(f, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } });
add([2, 5], { id: 'k-mv-boven', titel: 'Staande golf met twee buiken', gen(H) {
    const m = H.n(0.10, 0.50, 2), C = H.n(40, 120, 2), l = H.n(1.5, 4.0, 2); const f = 1 / Tmv(m.v, C.v), lam = l.v, v = lam * f;
    return { tekst: `Een massa van ${m.t} kg trilt aan een veer met <i>C</i> = ${C.t} N m⁻¹ en laat een touw van ${l.t} m meetrillen. In het touw staat de eerste boventoon (K B K B K).<br>Bereken de golfsnelheid in het touw. Bereken eerst de frequentie.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
      valk: [[2 * l.v * f, 'Bij de eerste boventoon is <i>l</i> = λ, niet ½λ.'], [l.v / f, '<i>v</i> = λ<i>f</i>.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>C</i> = ${C.t} N m⁻¹`, `<i>l</i> = ${l.t} m, eerste boventoon`], '<i>v</i>', [`<i>f</i> = 1/<i>T</i> = 1 / ${H.f(1 / f, 3)} = ${H.f(f, 3)} Hz`, 'K B K B K: twee halve golflengtes, dus λ = <i>l</i>', `<i>v</i> = λ<i>f</i> = ${l.t} × ${H.f(f, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } });

/* ═══════════ §4.3 + §4.4 ═══════════ */
add([3, 4], { id: 'k-boot', titel: 'Boot in resonantie met golven', gen(H) {
    const f0 = H.n(0.20, 0.60, 2), lam = H.n(4.0, 15, 2); const v = lam.v * f0.v;
    return { tekst: `Een bootje heeft een eigenfrequentie van ${f0.t} Hz voor het op en neer gaan. Er komen golven aan met een golflengte van ${lam.t} m.<br>Bij welke golfsnelheid komt het bootje in resonantie?`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
      valk: [[lam.v / f0.v, '<i>v</i> = λ<i>f</i>.']],
      uitleg: H.uitw([`<i>f</i><sub>eigen</sub> = ${f0.t} Hz`, `λ = ${lam.t} m`], '<i>v</i>', ['Resonantie: de golven moeten het bootje met zijn eigenfrequentie op en neer laten gaan', `<i>v</i> = λ<i>f</i> = ${lam.t} × ${f0.t} = ${H.f(v, 3)} m s⁻¹`]) }; } });
add([3, 4], { id: 'k-stemvork-lucht', type: 'twee', v: 'Twee gelijke stemvorken staan op een klankkast, een paar meter uit elkaar. Je slaat de linker aan en de rechter gaat meetrillen.<br><b>Hoe komt de trilling bij de rechter stemvork?</b>', o1: ['Via een geluidsgolf in de lucht', 'Via een trilling in de tafel', 'Via licht'], a1: 0,
  o2: ['De lucht geeft de trilling door met dezelfde frequentie, en dat is de eigenfrequentie van de rechter stemvork', 'Geluid is een elektromagnetische golf met de frequentie van de linker stemvork, en die gaat dwars door de lucht', 'De lucht geeft de trilling door, en een stemvork op een klankkast trilt altijd mee met elk geluid dat hij opvangt'], a2: 0,
  fb2: [null, 'Geluid heeft lucht nodig; het is geen elektromagnetische golf.', 'Alleen bij dezelfde eigenfrequentie: resonantie.'], uitleg: 'Een lopende geluidsgolf brengt de trilling over. Omdat de frequentie gelijk is aan de eigenfrequentie, treedt resonantie op.' });

/* ═══════════ §4.3 + §4.5 ═══════════ */
add([3, 5], { id: 'k-klankkast', titel: 'Lengte van een klankkast', gen(H) {
    const f = H.kies([256, 320, 384, 440, 512]), c = H.kies(['0', '20', '40']); const l = VL[c] / f / 4;
    return { tekst: `Een stemvork van ${f} Hz staat op een klankkast met één open uiteinde. De lucht in de klankkast resoneert in de grondtoon. De temperatuur is ${gr(c)}.<br>Bereken de lengte van de klankkast. ${B15(c)}`, antw: l, dim: 'L', sig: 3, eenheid: 'cm',
      valk: vk(l, [[VL[c] / f / 2, 'Eén open uiteinde: grondtoon B K, <i>l</i> = ¼λ.'], [343 / f / 4, 'Gebruik de geluidssnelheid bij ' + gr(c) + '.']]),
      uitleg: H.uitw([`<i>f</i> = ${f} Hz (resonantie: de lucht trilt met de frequentie van de stemvork)`, `<i>v</i> = ${VL[c]} m s⁻¹`], '<i>l</i>', [`λ = <i>v</i>/<i>f</i> = ${VL[c]} / ${f} = ${H.f(VL[c] / f, 3)} m`, `Grondtoon B K: <i>l</i> = ¼λ = ${H.f(l, 3)} m = ${H.f(l * 100, 3)} cm`]) }; } });
add([3, 5], { id: 'k-snaar-mee', type: 'twee', v: 'Je tokkelt een gitaarsnaar. Een even lange snaar ernaast, met dezelfde spanning, gaat vanzelf meetrillen.<br><b>Waarom?</b>', o1: ['Resonantie', 'Demping', 'De snaren raken elkaar'], a1: 0,
  o2: ['Beide snaren hebben dezelfde grondtoon, dus dezelfde eigenfrequentie', 'Elke snaar trilt mee met elk geluid, als dat geluid maar hard genoeg is', 'De tweede snaar is strakker gespannen, dus heeft hij een hogere eigenfrequentie'], a2: 0,
  fb2: [null, 'Alleen bij (bijna) dezelfde eigenfrequentie.', 'Ze hebben juist dezelfde spanning.'], uitleg: 'Even lang en even strak: dezelfde golfsnelheid en golflengte, dus dezelfde eigenfrequentie → resonantie.' });

/* ═══════════ §4.4 + §4.5 ═══════════ */
add([4, 5], { id: 'k-snaar-lucht', titel: 'Van snaar naar geluidsgolf in de lucht', gen(H) {
    const l = H.n(0.50, 0.90, 2), v = H.n(120, 400, 2), c = H.kies(['0', '20', '40']); const f = v.v / (2 * l.v), lam = VL[c] / f;
    return { tekst: `Een snaar van ${l.t} m trilt in de grondtoon. De golfsnelheid in de snaar is ${v.t} m s⁻¹. De temperatuur is ${gr(c)}.<br>Bereken de golflengte van het geluid in de lucht. Bereken eerst de frequentie. ${B15(c)}`, antw: lam, dim: 'L', sig: 2, eenheid: 'm',
      valk: vk(lam, [[2 * l.v, 'Dat is de golflengte in de snaar. In de lucht is de golfsnelheid anders.'], [VL[c] / (v.v / l.v), 'Bij de grondtoon is λ in de snaar 2<i>l</i>.']]),
      uitleg: H.uitw([`<i>l</i> = ${l.t} m, <i>v</i><sub>snaar</sub> = ${v.t} m s⁻¹`, `<i>v</i><sub>lucht</sub> = ${VL[c]} m s⁻¹`], 'λ<sub>lucht</sub>', [`Snaar: λ = 2<i>l</i> = ${H.f(2 * l.v, 2)} m → <i>f</i> = ${v.t} / ${H.f(2 * l.v, 2)} = ${H.f(f, 3)} Hz`, 'De frequentie in de lucht is dezelfde', `λ<sub>lucht</sub> = ${VL[c]} / ${H.f(f, 3)} = ${H.f(lam, 3)} m`]) }; } });
add([4, 5], { id: 'k-lucht-snaar-f', type: 'twee', v: 'Een snaar trilt in de grondtoon en maakt geluid in de lucht. De golfsnelheid in de snaar is kleiner dan in de lucht.<br><b>Wat is in de lucht anders dan in de snaar?</b>', o1: ['De golflengte is groter', 'De frequentie is groter', 'De golflengte is kleiner'], a1: 0,
  o2: ['De frequentie blijft gelijk en λ = <i>v</i>/<i>f</i>; in de lucht is <i>v</i> groter', 'Geluid in lucht heeft altijd een hogere frequentie dan een trilling', 'De golf in de lucht staat stil, dus alleen de golfsnelheid is anders'], a2: 0,
  fb2: [null, 'De bron (de snaar) bepaalt de frequentie.', 'In de lucht is het een lopende golf.'], uitleg: 'Dezelfde frequentie, grotere golfsnelheid → grotere golflengte.' });

window.COMBI.h4h4 = L;
})();
