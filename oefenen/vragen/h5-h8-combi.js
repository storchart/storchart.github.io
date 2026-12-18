/* Individueel oefenen – Combineren HAVO 5 · H8 Energie, sinds 18 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §8.1 + §8.2' … '§8.1 t/m §8.5' van; de engine verdeelt de paragrafen evenredig.
   HAVO-niveau (keuze Sjoerd 17 dec 2026: havo lichter dan vwo): hoogstens twee rekenstappen met de tussenstap in de vraag;
   stookwaarden, c en g staan in de vraag. Gebruikt window.H5H8.
   Geen opgaven uit h5-h8-toets.js hergebruikt (drone, Cauberg, accu in het frame, botsproef, pen).
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const K = window.H5H8, G = K.G;
const Ek = '<i>E</i><sub>k</sub>', Ez = '<i>E</i><sub>z</sub>', Fw = '<i>F</i><sub>w</sub>';
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §8.1 + §8.2 ═══════════ */
add([1, 2], { id: 'k-glijbaan', titel: 'Glijbaan: wrijvingskracht', gen(H) {
    const m = H.int(20, 45), h = H.n(2.5, 5.0, 2), s = H.n(4.0, 8.0, 2), f = H.r(0.45, 0.75); const Ezv = m * G * h.v, v = Math.sqrt(2 * f * Ezv / m), vt = Math.round(v * 10) / 10, Q = Ezv - 0.5 * m * vt * vt, F = Q / s.v;
    if (s.v < 1.3 * h.v) return this.gen(H);
    return { tekst: `Een kind (${m} kg) glijdt vanuit stilstand van een glijbaan met een hoogteverschil van ${h.t} m. De glijbaan is ${s.t} m lang. Onderaan heeft het kind een snelheid van ${H.f(vt, 2)} m s⁻¹.<br>Bereken de gemiddelde wrijvingskracht. Bereken eerst de warmte die tijdens het glijden ontstaat.`, antw: F, dim: 'F', sig: 2,
      valk: [[Q, 'Dat is de warmte (de wrijvingsarbeid). Deel nog door de lengte van de glijbaan.'], [Q / h.v, 'De wrijvingskracht werkt langs de glijbaan: deel door de lengte, niet door de hoogte.']],
      uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>h</i> = ${h.t} m`, `<i>s</i> = ${s.t} m, <i>v</i> = ${H.f(vt, 2)} m s⁻¹`], Fw, [`${Ez} = ${m} × 9,81 × ${h.t} = ${H.f(Ezv, 3)} J; ${Ek} = ½ × ${m} × ${H.f(vt, 2)}² = ${H.f(0.5 * m * vt * vt, 3)} J`, `<i>Q</i> = ${Ez} − ${Ek} = ${H.f(Q, 3)} J`, `<i>Q</i> = ${Fw}·<i>s</i> → ${Fw} = ${H.f(Q, 3)} / ${s.t} = ${H.f(F, 3)} N`]) }; } });

add([1, 2], { id: 'k-remmen', titel: 'Fietser remt: remkracht', gen(H) {
    const m = H.int(70, 100), v = H.int(15, 35), s = H.int(5, 20); const vs = v / 3.6, E = 0.5 * m * vs * vs, F = E / s;
    return { tekst: `Een fietser (samen met fiets ${m} kg) rijdt ${v} km h⁻¹ en remt over ${s} m af tot stilstand.<br>Bereken de gemiddelde remkracht. Bereken eerst de kinetische energie.`, antw: F, dim: 'F', sig: 2,
      valk: [[0.5 * m * v * v / s, 'Reken de snelheid om naar m s⁻¹.'], [E, 'Dat is de kinetische energie. Gebruik nog <i>W</i> = <i>Fs</i>.']],
      uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>v</i> = ${H.f(vs, 3)} m s⁻¹`, `<i>s</i> = ${s} m`], '<i>F</i><sub>rem</sub>', [`${Ek} = ½ × ${m} × ${H.f(vs, 3)}² = ${H.f(E, 3)} J`, `alle ${Ek} gaat op aan remarbeid: <i>F</i>·<i>s</i> = ${H.f(E, 3)} J → <i>F</i> = ${H.f(F, 3)} N`]) }; } });

add([1, 2], { id: 'k-hijs-warmte', titel: 'Hijsen met wrijving: warmte', gen(H) {
    const m = H.int(20, 80) * 10, h = H.int(8, 30), f = H.r(1.03, 1.12); const Fz = m * G, Fs = Math.round(Fz * f / 10) * 10, W = Fs * h, Ezv = Fz * h, Q = W - Ezv;
    return { tekst: `Een kraan hijst een last van ${m} kg met constante snelheid ${h} m omhoog. Door wrijving in de katrollen is de spankracht in de kabel ${Fs} N.<br>Bereken hoeveel warmte er in de katrollen ontstaat. Bereken eerst de arbeid van de spankracht en de toename van de zwaarte-energie.`, antw: Q, dim: 'E', sig: 2, eenheid: H.kies(['J', 'kJ']),
      valk: [[W, 'Dat is de arbeid van de spankracht. Een deel daarvan wordt zwaarte-energie.'], [Ezv, 'Dat is de toename van de zwaarte-energie.']],
      uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>h</i> = ${h} m`, `<i>F</i><sub>span</sub> = ${Fs} N`], '<i>Q</i>', [`<i>W</i> = <i>Fs</i> = ${Fs} × ${h} = ${H.f(W, 3)} J`, `${Ez} = ${m} × 9,81 × ${h} = ${H.f(Ezv, 3)} J`, `<i>Q</i> = ${H.f(W, 3)} − ${H.f(Ezv, 3)} = ${H.f(Q, 3)} J`]) }; } });

/* ═══════════ §8.1 + §8.3 ═══════════ */
add([1, 3], { id: 'k-sprinter', titel: 'Sprinter: gemiddeld vermogen', gen(H) {
    const m = H.int(55, 85), v = H.n(8.0, 11, 2), t = H.n(2.5, 4.0, 2); const E = 0.5 * m * v.v * v.v, P = E / t.v;
    return { tekst: `Een sprinter (${m} kg) bereikt vanuit de startblokken in ${t.t} s een snelheid van ${v.t} m s⁻¹. Verwaarloos de luchtweerstand.<br>Bereken het gemiddelde vermogen van de sprinter. Bereken eerst de kinetische energie.`, antw: P, dim: 'P', sig: 2,
      valk: [[E, 'Dat is de energie; deel nog door de tijd.'], [m * v.v * v.v / t.v, 'Vergeet de ½ in ½<i>mv</i>² niet.']],
      uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>v</i> = ${v.t} m s⁻¹`, `<i>t</i> = ${t.t} s`], '<i>P</i>', [`${Ek} = ½ × ${m} × ${v.t}² = ${H.f(E, 3)} J`, `<i>P</i> = <i>E</i>/<i>t</i> = ${H.f(E, 3)} / ${t.t} = ${H.f(P, 3)} W`]) }; } });

add([1, 3], { id: 'k-trap-p', titel: 'Trap oplopen: vermogen', gen(H) {
    const m = H.int(45, 80), n = H.int(12, 20), h = H.int(15, 19), t = H.n(4.0, 12, 2); const hh = n * h / 100, E = m * G * hh, P = E / t.v;
    return { tekst: `Een leerling (${m} kg) loopt een trap op met ${n} treden van elk ${h} cm hoog. Dat duurt ${t.t} s.<br>Bereken het vermogen dat hij minimaal levert. Bereken eerst de toename van de zwaarte-energie.`, antw: P, dim: 'P', sig: 2,
      valk: [[E, 'Dat is de energie; deel nog door de tijd.'], [m * hh / t.v, 'Gebruik <i>E</i><sub>z</sub> = <i>mgh</i>, met <i>g</i> = 9,81 m s⁻².']],
      uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>h</i> = ${n} × ${h} cm = ${H.f(hh, 3)} m`, `<i>t</i> = ${t.t} s`], '<i>P</i>', [`${Ez} = ${m} × 9,81 × ${H.f(hh, 3)} = ${H.f(E, 3)} J`, `<i>P</i> = ${H.f(E, 3)} / ${t.t} = ${H.f(P, 3)} W`]) }; } });

/* ═══════════ §8.2 + §8.3 ═══════════ */
add([2, 3], { id: 'k-ploeg', titel: 'Trekker met ploeg: vermogen', gen(H) {
    const F = H.int(10, 30), s = H.int(2, 8) * 100, t = H.n(2.0, 8.0, 2); const W = F * 1000 * s, P = W / (t.v * 60);
    return { tekst: `Een trekker trekt een ploeg met een constante kracht van ${F} kN ${s} m over een akker. Dat duurt ${t.t} minuten.<br>Bereken het vermogen dat de trekker aan de ploeg levert. Bereken eerst de arbeid.`, antw: P, dim: 'P', sig: 2, eenheid: H.kies(['W', 'kW']),
      valk: [[W / t.v, 'Reken de tijd om naar seconden.'], [W, 'Dat is de arbeid; deel nog door de tijd.']],
      uitleg: H.uitw([`<i>F</i> = ${F} kN = ${F * 1000} N, <i>s</i> = ${s} m`, `<i>t</i> = ${t.t} min = ${H.f(t.v * 60, 3)} s`], '<i>P</i>', [`<i>W</i> = <i>Fs</i> = ${F * 1000} × ${s} = ${H.f(W, 3)} J`, `<i>P</i> = <i>W</i>/<i>t</i> = ${H.f(W, 3)} / ${H.f(t.v * 60, 3)} = ${H.f(P, 3)} W`]) }; } });

add([2, 3], { id: 'k-fiets-wind', titel: 'Fietsen tegen de wind: wrijvingsarbeid', gen(H) {
    const P = H.int(10, 25) * 10, v = H.n(4.0, 8.0, 2), s = H.n(2.0, 10, 2); const F = P / v.v, W = F * s.v * 1000;
    return { tekst: `Een fietser rijdt met een constante snelheid van ${v.t} m s⁻¹ en levert een vermogen van ${P} W.<br>Bereken de wrijvingsarbeid over ${s.t} km (zonder minteken). Bereken eerst de totale weerstandskracht.`, antw: W, dim: 'E', sig: 2, eenheid: H.kies(['J', 'kJ']),
      valk: [[F * s.v, 'Reken km om naar m.'], [F, 'Dat is de weerstandskracht; vermenigvuldig nog met de afstand.']],
      uitleg: H.uitw([`<i>P</i> = ${P} W, <i>v</i> = ${v.t} m s⁻¹`, `<i>s</i> = ${s.t} km = ${H.f(s.v * 1000, 3)} m`], '|<i>W</i><sub>w</sub>|', [`constante snelheid: ${Fw} = <i>F</i><sub>trap</sub> = <i>P</i>/<i>v</i> = ${P} / ${v.t} = ${H.f(F, 3)} N`, `|<i>W</i><sub>w</sub>| = ${Fw}·<i>s</i> = ${H.f(F, 3)} × ${H.f(s.v * 1000, 3)} = ${H.f(W, 3)} J`]) }; } });

/* ═══════════ §8.1 + §8.4 ═══════════ */
add([1, 4], { id: 'k-stuwmeer', titel: 'Waterkrachtcentrale: elektrische energie', gen(H) {
    const V = H.int(2, 9) * 1000, h = H.int(50, 300), e = H.int(75, 92); const Ezv = V * 1000 * G * h, E = Ezv * e / 100;
    return { tekst: `Uit een stuwmeer stroomt ${V} m³ water door de turbines van een waterkrachtcentrale, ${h} m lager. 1,0 m³ water heeft een massa van 1,0·10³ kg. Het rendement van de centrale is ${e}%.<br>Bereken hoeveel elektrische energie de centrale hiermee opwekt, in kWh. Bereken eerst de zwaarte-energie van het water.`, antw: E, dim: 'E', sig: 2, eenheid: 'kWh',
      valk: [[Ezv, 'Vermenigvuldig nog met het rendement.'], [V * G * h * e / 100, 'De massa van ' + V + ' m³ water is ' + V + '·10³ kg.']],
      uitleg: H.uitw([`<i>m</i> = ${V}·10³ kg, <i>h</i> = ${h} m`, `η = ${e}%`], '<i>E</i><sub>el</sub>', [`${Ez} = ${V}·10³ × 9,81 × ${h} = ${H.f(Ezv, 3)} J`, `<i>E</i><sub>el</sub> = ${H.f(e / 100, 2)} × ${H.f(Ezv, 3)} = ${H.f(E, 3)} J = ${H.f(E / 3.6e6, 3)} kWh`]) }; } });

add([1, 4], { id: 'k-elektromotor', titel: 'Elektromotor tilt een last: rendement', gen(H) {
    const m = H.int(20, 80), h = H.n(2.0, 6.0, 2), Ein = H.n(1.5, 5.0, 2); const Ezv = m * G * h.v, e = Ezv / (Ein.v * 1000) * 100;
    if (e > 92 || e < 30) return this.gen(H);
    return { tekst: `Een elektromotor tilt een last van ${m} kg ${h.t} m op. De motor gebruikt daarvoor ${Ein.t} kJ elektrische energie.<br>Bereken het rendement van de motor. Bereken eerst de toename van de zwaarte-energie.`, antw: e, dim: 'pct', sig: 2,
      valk: [[Ezv / Ein.v * 100, 'Reken kJ om naar J.']],
      uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>h</i> = ${h.t} m`, `<i>E</i><sub>in</sub> = ${Ein.t} kJ = ${H.f(Ein.v * 1000, 3)} J`], 'η', [`<i>E</i><sub>nuttig</sub> = ${Ez} = ${m} × 9,81 × ${h.t} = ${H.f(Ezv, 3)} J`, `η = ${H.f(Ezv, 3)} / ${H.f(Ein.v * 1000, 3)} × 100% = ${H.f(e, 3)}%`]) }; } });

/* ═══════════ §8.2 + §8.4 ═══════════ */
add([2, 4], { id: 'k-boot-diesel', titel: 'Motorboot op diesel: liters', gen(H) {
    const s = H.int(5, 30), F = H.n(1.5, 5.0, 2), e = H.int(30, 40); const W = F.v * 1000 * s * 1000, Ei = W / (e / 100), V = Ei / 36e9;
    return { tekst: `Een motorboot vaart met constante snelheid ${s} km over een rivier. De weerstandskracht van het water is ${F.t} kN. De dieselmotor heeft een rendement van ${e}%. De stookwaarde van diesel (gasolie) is 36·10⁹ J m⁻³.<br>Bereken hoeveel liter diesel de boot verbruikt. Bereken eerst de arbeid van de motorkracht.`, antw: V, dim: 'V', sig: 2, eenheid: 'L',
      valk: [[W / 36e9, 'De motor heeft een rendement: er is meer chemische energie nodig.'], [W * (e / 100) / 36e9, 'Deel door het rendement, niet vermenigvuldigen.']],
      uitleg: H.uitw([`<i>s</i> = ${s} km = ${s * 1000} m, <i>F</i> = ${F.t} kN`, `η = ${e}%, <i>r</i><sub>V</sub> = 36·10⁹ J m⁻³`], '<i>V</i>', [`<i>W</i> = <i>Fs</i> = ${H.f(F.v * 1000, 3)} × ${s * 1000} = ${H.f(W, 3)} J (nuttig)`, `<i>E</i><sub>ch</sub> = <i>W</i>/η = ${H.f(Ei, 3)} J`, `<i>V</i> = <i>E</i><sub>ch</sub>/<i>r</i><sub>V</sub> = ${H.f(V, 3)} m³ = ${H.f(V * 1000, 3)} L`]) }; } });

/* ═══════════ §8.3 + §8.4 ═══════════ */
add([3, 4], { id: 'k-ebus', titel: 'Elektrische bus: weerstandskracht', gen(H) {
    const v = H.kies([40, 50, 60, 70]), Pin = H.int(50, 120), e = H.int(82, 92); const Pn = Pin * 1000 * e / 100, F = Pn / (v / 3.6);
    return { tekst: `Een elektrische bus rijdt met een constante snelheid van ${v} km h⁻¹. De motor neemt ${Pin} kW elektrisch vermogen op en heeft een rendement van ${e}%.<br>Bereken de totale weerstandskracht op de bus. Bereken eerst het nuttige vermogen.`, antw: F, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
      valk: [[Pin * 1000 / (v / 3.6), 'Gebruik het nuttige vermogen: vermenigvuldig met het rendement.'], [Pn / v, 'Reken de snelheid om naar m s⁻¹.']],
      uitleg: H.uitw([`<i>P</i><sub>in</sub> = ${Pin} kW, η = ${e}%`, `<i>v</i> = ${v} km h⁻¹ = ${H.f(v / 3.6, 3)} m s⁻¹`], Fw, [`<i>P</i><sub>nuttig</sub> = ${H.f(e / 100, 2)} × ${Pin * 1000} = ${H.f(Pn, 3)} W`, `constante snelheid: ${Fw} = <i>F</i><sub>motor</sub> = <i>P</i>/<i>v</i> = ${H.f(Pn, 3)} / ${H.f(v / 3.6, 3)} = ${H.f(F, 3)} N`]) }; } });

add([3, 4], { id: 'k-waterkoker', titel: 'Waterkoker: tijd tot het kookt', gen(H) {
    const P = H.int(15, 24) * 100, m = H.n(0.5, 1.5, 2), T = H.int(12, 20), e = H.int(75, 90); const Q = 4.18e3 * m.v * (100 - T), t = Q / (P * e / 100);
    return { tekst: `Een waterkoker van ${P} W verwarmt ${m.t} L water van ${T} °C tot 100 °C. Het rendement is ${e}%. Voor het water is ${H.f(Q / 1000, 3)} kJ warmte nodig.<br>Bereken hoe lang het duurt tot het water kookt. Bereken eerst het nuttige vermogen.`, antw: t, dim: 't', sig: 2, eenheid: H.kies(['s', 'min']),
      valk: [[Q / P, 'Niet al het vermogen gaat naar het water: vermenigvuldig met het rendement.'], [Q / 1000 / (P * e / 100), 'Reken kJ om naar J.']],
      uitleg: H.uitw([`<i>P</i> = ${P} W, η = ${e}%`, `<i>Q</i> = ${H.f(Q / 1000, 3)} kJ = ${H.f(Q, 3)} J`], '<i>t</i>', [`<i>P</i><sub>nuttig</sub> = ${H.f(e / 100, 2)} × ${P} = ${H.f(P * e / 100, 3)} W`, `<i>t</i> = <i>Q</i>/<i>P</i><sub>nuttig</sub> = ${H.f(Q, 3)} / ${H.f(P * e / 100, 3)} = ${H.f(t, 3)} s`]) }; } });

/* ═══════════ §8.1 + §8.5 ═══════════ */
add([1, 5], { id: 'k-pompcentrale', titel: 'Energie opslaan in een hooggelegen meer', gen(H) {
    const V = H.int(2, 9) * 1e5, h = H.int(100, 400); const E = V * 1000 * G * h;
    return { tekst: `Overdag pompt een pompcentrale met stroom uit zonnepanelen ${H.f(V, 2)} m³ water naar een meer dat ${h} m hoger ligt. 1,0 m³ water heeft een massa van 1,0·10³ kg. 's Nachts stroomt het water terug door turbines.<br>Bereken hoeveel energie (in kWh) zo maximaal is opgeslagen. Bereken eerst de zwaarte-energie in joule.`, antw: E, dim: 'E', sig: 2, eenheid: 'kWh',
      valk: [[V * G * h, 'De massa van 1 m³ water is 1,0·10³ kg.'], [E / 3600, '1 kWh = 3,6·10⁶ J.']],
      uitleg: H.uitw([`<i>m</i> = ${H.f(V, 2)} × 1,0·10³ kg`, `<i>h</i> = ${h} m`], `${Ez} in kWh`, [`${Ez} = <i>mgh</i> = ${H.f(V * 1000, 2)} × 9,81 × ${h} = ${H.f(E, 3)} J`, `${H.f(E, 3)} / 3,6·10⁶ = ${H.f(E / 3.6e6, 3)} kWh`]) }; } });

add([1, 5], { id: 'k-wind-ek', titel: 'Windmolen: kinetische energie van de lucht', gen(H) {
    const m = H.int(5, 20) * 1000, v = H.int(6, 14), e = H.int(30, 45); const E = 0.5 * m * v * v, P = E * e / 100;
    return { tekst: `Door de wieken van een windmolen stroomt elke seconde ${H.f(m, 2)} kg lucht met een snelheid van ${v} m s⁻¹. De windmolen zet ${e}% van de kinetische energie van die lucht om in elektrische energie.<br>Bereken het elektrische vermogen van de windmolen. Bereken eerst de kinetische energie van de lucht per seconde.`, antw: P, dim: 'P', sig: 2, eenheid: H.kies(['kW', 'W']),
      valk: [[E, 'Vermenigvuldig nog met het percentage dat wordt omgezet.'], [m * v * v * e / 100, 'Vergeet de ½ in ½<i>mv</i>² niet.']],
      uitleg: H.uitw([`<i>m</i> = ${H.f(m, 2)} kg per seconde, <i>v</i> = ${v} m s⁻¹`, `${e}% wordt elektrische energie`], '<i>P</i><sub>el</sub>', [`${Ek} per seconde = ½ × ${H.f(m, 2)} × ${v}² = ${H.f(E, 3)} J`, `<i>P</i><sub>el</sub> = ${H.f(e / 100, 2)} × ${H.f(E, 3)} = ${H.f(P, 3)} W`]) }; } });

/* ═══════════ §8.2 + §8.5 ═══════════ */
add([2, 5], { id: 'k-ebike-afstand', titel: 'E-bike: afstand op een volle accu', gen(H) {
    const d = H.int(14, 25) * 10, m = H.n(2.0, 4.0, 2), F = H.int(15, 35); const E = d * m.v * 3600, s = E / F;
    return { tekst: `De accu van een e-bike heeft een massa van ${m.t} kg en een energiedichtheid van ${d} Wh kg⁻¹. De motor levert een constante kracht van ${F} N. Neem aan dat alle energie van de accu arbeid wordt.<br>Bereken hoeveel km je op een volle accu kunt fietsen. Bereken eerst de energie in de accu in joule.`, antw: s, dim: 'L', sig: 2, eenheid: 'km',
      valk: [[d * m.v / F, 'Reken Wh om naar J: 1 Wh = 3600 J.'], [E * F, 'Gebruik <i>W</i> = <i>Fs</i> → <i>s</i> = <i>W</i>/<i>F</i>.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, ${d} Wh kg⁻¹`, `<i>F</i> = ${F} N`], '<i>s</i>', [`<i>E</i> = ${d} × ${m.t} = ${H.f(d * m.v, 3)} Wh = ${H.f(E, 3)} J`, `<i>s</i> = <i>W</i>/<i>F</i> = ${H.f(E, 3)} / ${F} = ${H.f(s, 3)} m = ${H.f(s / 1000, 3)} km`]) }; } });

/* ═══════════ §8.3 + §8.5 ═══════════ */
add([3, 5], { id: 'k-windmolen-huizen', titel: 'Windmolen: hoeveel huishoudens?', gen(H) {
    const P = H.n(1.0, 4.0, 2), f = H.int(25, 40), Eh = H.kies([2500, 2700, 2900, 3000]); const E = P.v * 1000 * f / 100 * 8760, n = E / Eh;
    return { tekst: `Een windmolen heeft een maximaal vermogen van ${P.t} MW. Omdat het niet altijd hard waait, levert hij gemiddeld ${f}% daarvan. Een huishouden gebruikt ${Eh} kWh elektrische energie per jaar. Een jaar heeft 8760 uur.<br>Bereken hoeveel huishoudens de windmolen van energie kan voorzien. Bereken eerst de energie per jaar in kWh.`, antw: n, dim: '-', sig: 2,
      valk: [[P.v * 1000 * 8760 / Eh, 'De windmolen levert gemiddeld maar ' + f + '% van zijn maximale vermogen.'], [n * 1000, 'Reken MW om naar kW: 1 MW = 1000 kW.']],
      uitleg: H.uitw([`<i>P</i><sub>gem</sub> = ${f}% van ${P.t} MW = ${H.f(P.v * 1000 * f / 100, 3)} kW`, '<i>t</i> = 8760 h', `${Eh} kWh per huishouden`], 'aantal huishoudens', [`<i>E</i> = <i>Pt</i> = ${H.f(P.v * 1000 * f / 100, 3)} × 8760 = ${H.f(E, 3)} kWh`, `${H.f(E, 3)} / ${Eh} = ${H.f(n, 3)} huishoudens`]) }; } });

/* ═══════════ §8.4 + §8.5 ═══════════ */
add([4, 5], { id: 'k-waterstof-fabriek', titel: 'Waterstof maken met windstroom', gen(H) {
    const E = H.int(10, 60), e = H.int(60, 75); const Eh = E * 3.6e6 * e / 100, V = Eh / 10.8e6;
    return { tekst: `Met ${E} kWh elektrische energie van een windmolen wordt door elektrolyse waterstof gemaakt. Het rendement van de elektrolyse is ${e}%. De stookwaarde van waterstof is 10,8·10⁶ J m⁻³.<br>Bereken hoeveel m³ waterstof er wordt gemaakt. Bereken eerst de chemische energie in de waterstof.`, antw: V, dim: 'V', sig: 2, eenheid: 'm³',
      valk: [[E * 3.6e6 / 10.8e6, 'Niet alle elektrische energie komt in de waterstof: vermenigvuldig met het rendement.'], [E * e / 100 / 10.8e6, 'Reken kWh om naar J: 1 kWh = 3,6·10⁶ J.']],
      uitleg: H.uitw([`<i>E</i><sub>el</sub> = ${E} kWh = ${H.f(E * 3.6e6, 3)} J`, `η = ${e}%`, '<i>r</i><sub>V</sub> = 10,8·10⁶ J m⁻³'], '<i>V</i>', [`<i>E</i><sub>ch</sub> = ${H.f(e / 100, 2)} × ${H.f(E * 3.6e6, 3)} = ${H.f(Eh, 3)} J`, `<i>V</i> = <i>E</i><sub>ch</sub>/<i>r</i><sub>V</sub> = ${H.f(Eh, 3)} / 10,8·10⁶ = ${H.f(V, 3)} m³`]) }; } });

add([4, 5], { id: 'k-warmtepomp-gas', titel: 'Warmtepomp of cv-ketel: energie vergelijken', gen(H) {
    const Q = H.int(20, 80), c = H.n(3.0, 5.0, 2), e = H.int(90, 97); const Ewp = Q / c.v, Eg = Q / (e / 100), f = Eg / Ewp;
    return { tekst: `Een huis heeft op een winterdag ${Q} kWh warmte nodig. Een cv-ketel op aardgas heeft een rendement van ${e}%. Een warmtepomp heeft een COP van ${c.t} (COP = afgegeven warmte / verbruikte elektrische energie).<br>Bereken hoeveel keer zoveel energie de cv-ketel gebruikt als de warmtepomp. Bereken eerst voor allebei de energie die ze gebruiken.`, antw: f, dim: '-', sig: 2,
      valk: [[Ewp / Eg, 'Deel de energie van de cv-ketel door die van de warmtepomp, niet andersom.'], [c.v, 'Ook de cv-ketel verliest een beetje energie: deel door het rendement.']],
      uitleg: H.uitw([`<i>Q</i> = ${Q} kWh`, `cv-ketel: η = ${e}%`, `warmtepomp: COP = ${c.t}`], 'verhouding', [`cv-ketel: <i>E</i><sub>in</sub> = ${Q} / ${H.f(e / 100, 2)} = ${H.f(Eg, 3)} kWh`, `warmtepomp: <i>E</i><sub>el</sub> = ${Q} / ${c.t} = ${H.f(Ewp, 3)} kWh`, `${H.f(Eg, 3)} / ${H.f(Ewp, 3)} = ${H.f(f, 3)} keer zoveel`]) }; } });

window.COMBI.h5h8 = L;
})();
