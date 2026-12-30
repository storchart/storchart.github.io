/* Individueel oefenen – Combineren VWO 5 · H8 Energie, sinds 16 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §8.1 + §8.2', '§8.1 t/m §8.3', '§8.1 t/m §8.4' en '§8.1 t/m §8.5' van; de engine verdeelt de paragrafen evenredig.
   Niveau zoals Rekenen – gevorderd. Zoals in de paragrafen: g = 9,81 m s⁻², stookwaarden en c staan in de vraag.
   Geen opgaven uit v5-h8-toets.js hergebruikt (kraan op diesel, fietser bergaf, lanceerachtbaan, trein remt, pomp met rendement, veer-helling-wrijving).
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const G = 9.81, rad = d => d * Math.PI / 180;
const LET = t => `<span class="let">${t}</span>`;
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §8.1 + §8.2 ═══════════ */
add([1, 2], { id: 'k-glijbaan-fw', titel: 'Wrijvingskracht op een glijbaan', gen(H) {
    const m = H.n(18, 45, 2), h = H.n(2.0, 4.5, 2), l = H.n(4.0, 9.0, 2), v = H.n(2.0, 4.5, 2);
    const Ez = m.v * G * h.v, Ek = 0.5 * m.v * v.v ** 2, Q = Ez - Ek, Fw = Q / l.v;
    if (Q < 0.25 * Ez) return this.gen(H);
    return { tekst: `Een kind (${m.t} kg) glijdt vanuit stilstand van een glijbaan. Het hoogteverschil is ${h.t} m en de glijbaan is ${l.t} m lang. Onderaan heeft het kind een snelheid van ${v.t} m s⁻¹.<br>Bereken de gemiddelde wrijvingskracht op het kind.`, antw: Fw, dim: 'F', sig: 2, eenheid: 'N',
      valk: [[Ez / l.v, 'Het kind heeft onderaan nog kinetische energie: alleen het verschil is warmte geworden.'], [Q / h.v, 'De wrijvingskracht werkt langs de hele glijbaan: deel door de lengte, niet door de hoogte.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>h</i> = ${h.t} m, <i>s</i> = ${l.t} m`, `<i>v</i><sub>eind</sub> = ${v.t} m s⁻¹`], '<i>F</i><sub>w</sub>', [`E<sub>z</sub> = <i>mgh</i> = ${m.t} × 9,81 × ${h.t} = ${H.f(Ez, 3)} J`, `E<sub>k</sub> = ½<i>mv</i>² = ½ × ${m.t} × ${v.t}² = ${H.f(Ek, 3)} J`, `<i>Q</i> = E<sub>z</sub> − E<sub>k</sub> = ${H.f(Q, 3)} J`, `<i>Q</i> = <i>F</i><sub>w</sub><i>s</i> → <i>F</i><sub>w</sub> = ${H.f(Q, 3)} / ${l.t} = ${H.f(Fw, 3)} N`]) }; } });

add([1, 2], { id: 'k-veer-fu-hoogte', titel: '(F,u)-diagram van een veer → hoogte', gen(H) {
    const Fm = H.kies([20, 30, 40, 50]), um = H.kies([4, 5, 6, 8]), m = H.n(20, 80, 2), W = 0.5 * Fm * um / 100, h = W / (m.v / 1000 * G);
    const fig = H.svgGrafiek({ x: { max: 10, stap: 0.5, lab: 'u (cm)', elke: 2 }, y: { max: 60, stap: 2, lab: 'F (N)', elke: 5 }, lijnen: [[[0, 0], [um, Fm]]], vul: um });
    return { tekst: `Het diagram geeft de kracht die nodig is om de veer van een speelgoedkanon in te drukken. De veer wordt ${um} cm ingedrukt en schiet dan een balletje van ${m.t} g recht omhoog. Verwaarloos wrijving en de massa van de veer.<br>Bepaal hoe hoog het balletje boven het lanceerpunt komt.`, fig, antw: h, dim: 'L', sig: 2, eenheid: H.kies(['m', 'cm']),
      valk: [[2 * h, 'De arbeid is de oppervlakte van een driehoek: ½ × <i>F</i><sub>eind</sub> × <i>u</i>.'], [h * 100, 'Reken de indrukking eerst om naar meter.']],
      uitleg: H.uitw([`<i>F</i><sub>eind</sub> = ${Fm} N bij <i>u</i> = ${um} cm = ${H.f(um / 100, 2)} m`, `<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, 2)} kg`], '<i>h</i>', [`Arbeid = oppervlakte onder de (<i>F</i>,<i>u</i>)-grafiek: <i>W</i> = ½ × ${Fm} × ${H.f(um / 100, 2)} = ${H.f(W, 3)} J`, 'Deze energie zit als E<sub>v</sub> in de veer en wordt E<sub>z</sub> van het balletje.', `<i>h</i> = E / (<i>mg</i>) = ${H.f(W, 3)} / (${H.f(m.v / 1000, 2)} × 9,81) = ${H.f(h, 3)} m`]) }; } });

add([1, 2], { id: 'k-skate-uitrollen', titel: 'Hoe ver rolt een skater uit?', gen(H) {
    const m = H.n(40, 80, 2), h = H.n(1.5, 4.0, 2), Fw = H.n(15, 40, 2), Ez = m.v * G * h.v, s = Ez / Fw.v;
    return { tekst: `Een skater (${m.t} kg, met plank) rolt vanuit stilstand een halfpipe af, ${h.t} m naar beneden. Verwaarloos de wrijving in de halfpipe. Daarna rolt de skater over een vlakke vloer, waar een gemiddelde wrijvingskracht van ${Fw.t} N werkt, tot hij stilstaat.<br>Bereken hoe ver de skater over de vloer rolt.`, antw: s, dim: 'L', sig: 2, eenheid: 'm',
      valk: [[Ez / Fw.v / G, 'E<sub>z</sub> = <i>mgh</i>: vergeet <i>g</i> niet.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>h</i> = ${h.t} m`, `<i>F</i><sub>w</sub> = ${Fw.t} N`], '<i>s</i>', [`Onderaan: E<sub>k</sub> = E<sub>z</sub> = <i>mgh</i> = ${m.t} × 9,81 × ${h.t} = ${H.f(Ez, 3)} J`, 'Op de vloer wordt al die E<sub>k</sub> warmte: <i>F</i><sub>w</sub><i>s</i> = E<sub>k</sub>', `<i>s</i> = ${H.f(Ez, 3)} / ${Fw.t} = ${H.f(s, 3)} m`]) }; } });

add([1, 2], { id: 'k-val-lucht', type: 'twee', v: 'Een bal valt van een flat, eerst zonder en daarna (een tweede keer) met merkbare luchtweerstand.<br><b>Hoe is de kinetische energie onderaan in het tweede geval?</b>',
  o1: ['Kleiner, het verschil is warmte', 'Even groot, energie gaat niet verloren', 'Groter'], a1: 0,
  o2: ['De luchtweerstand verricht negatieve arbeid: <i>Q</i> = <i>F</i><sub>w</sub><i>s</i> gaat van E<sub>z</sub> af', 'Bij het vallen wordt <i>E</i><sub>z</sub> = <i>mgh</i> altijd helemaal omgezet in <i>E</i><sub>k</sub>', 'De luchtweerstand maakt de bal lichter, dus <i>E</i><sub>z</sub> is kleiner'], a2: 0,
  fb1: [null, 'De totale energie blijft gelijk, maar een deel wordt warmte en geen E<sub>k</sub>.', 'Luchtweerstand remt juist af.'],
  uitleg: 'Met luchtweerstand: E<sub>z</sub> = E<sub>k</sub> + <i>Q</i>, met <i>Q</i> = <i>F</i><sub>w</sub><i>s</i>. Er blijft dus minder E<sub>k</sub> over.' });

/* ═══════════ … + §8.3 ═══════════ */
add([1, 3], { id: 'k-ski-veind', titel: 'Eindsnelheid van een skiër met wrijving', gen(H) {
    const m = H.n(60, 90, 2), h = H.n(20, 60, 2), b = H.kies([10, 12, 15, 18, 20]), v0 = H.n(2.0, 6.0, 2), Fw = H.n(40, 90, 2);
    const s = h.v / Math.sin(rad(b)), Wz = m.v * G * h.v, Ww = Fw.v * s, Ek1 = Wz - Ww + 0.5 * m.v * v0.v ** 2, v = Math.sqrt(2 * Ek1 / m.v);
    if (!(Ek1 > 0.5 * m.v * v0.v ** 2 * 1.5) || Ww < 0.15 * Wz) return this.gen(H);
    return { tekst: `Een skiër (${m.t} kg) gaat met ${v0.t} m s⁻¹ een helling van ${b}° af en daalt daarbij ${h.t} m. De wrijvingskracht (sneeuw + lucht) is gemiddeld ${Fw.t} N.<br>Bereken de snelheid van de skiër onderaan de helling.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
      valk: [[Math.sqrt(2 * (Wz - Fw.v * h.v) / m.v + v0.v ** 2), 'De wrijving werkt langs de hele helling: <i>s</i> = <i>h</i> / sin ' + b + '°, niet <i>h</i>.'], [Math.sqrt(2 * (Wz - Ww) / m.v), 'Vergeet de beginsnelheid niet: ΔE<sub>k</sub> = E<sub>k,eind</sub> − E<sub>k,begin</sub>.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>v</i><sub>begin</sub> = ${v0.t} m s⁻¹`, `<i>h</i> = ${h.t} m, helling ${b}°, <i>F</i><sub>w</sub> = ${Fw.t} N`], '<i>v</i><sub>eind</sub>', [`Lengte van de helling: <i>s</i> = <i>h</i> / sin ${b}° = ${H.f(s, 3)} m`, `<i>W</i><sub>z</sub> = <i>mgh</i> = ${H.f(Wz, 3)} J (positief)`, `<i>W</i><sub>w</sub> = −<i>F</i><sub>w</sub><i>s</i> = −${H.f(Ww, 3)} J`, `Σ<i>W</i> = ΔE<sub>k</sub> → ½<i>mv</i>² = ½ × ${m.t} × ${v0.t}² + ${H.f(Wz, 3)} − ${H.f(Ww, 3)} = ${H.f(Ek1, 3)} J`, `<i>v</i> = √(2 × ${H.f(Ek1, 3)} / ${m.t}) = ${H.f(v, 3)} m s⁻¹`]) }; } });

add([1, 3], { id: 'k-wz-omhoog', type: 'twee', v: 'Een bal wordt recht omhoog gegooid en stijgt 5,0 m. Verwaarloos de luchtweerstand.<br><b>Wat geldt voor de arbeid van de zwaartekracht tijdens het stijgen?</b>',
  o1: ['<i>W</i><sub>z</sub> is negatief en gelijk aan −ΔE<sub>z</sub>', '<i>W</i><sub>z</sub> is positief en gelijk aan ΔE<sub>z</sub>', '<i>W</i><sub>z</sub> = 0, want de bal komt weer terug'], a1: 0,
  o2: ['<i>F</i><sub>z</sub> wijst omlaag en de verplaatsing omhoog: cos 180° = −1. De E<sub>k</sub> die afneemt wordt E<sub>z</sub>', 'De bal krijgt er tijdens het stijgen zwaarte-energie bij, dus de arbeid van <i>F</i><sub>z</sub> is positief', 'De zwaartekracht verricht alleen arbeid bij vallen; bij het stijgen doet je hand dat'], a2: 0,
  fb2: [null, 'De bal verliest E<sub>k</sub>: Σ<i>W</i> = ΔE<sub>k</sub> &lt; 0.', 'Ook bij stijgen werkt de zwaartekracht, tegen de beweging in.'],
  uitleg: '<i>W</i><sub>z</sub> = <i>F</i><sub>z</sub><i>s</i> cos 180° = −<i>mgh</i>. Volgens de wet van arbeid en kinetische energie neemt E<sub>k</sub> daardoor af, en die energie wordt E<sub>z</sub>.' });

add([2, 3], { id: 'k-kist-hoek-warmte', titel: 'Kist trekken onder een hoek: warmte', gen(H) {
    const F = H.n(80, 250, 2), a = H.kies([20, 25, 30, 35, 40]), s = H.n(5.0, 25, 2), Q = F.v * s.v * Math.cos(rad(a));
    return { tekst: `Je trekt een kist met een touw met een constante snelheid ${s.t} m over een vloer. Het touw maakt een hoek van ${a}° met de vloer; de spankracht is ${F.t} N.<br>Bereken hoeveel warmte er door de wrijving ontstaat.`, antw: Q, dim: 'E', sig: 2, eenheid: H.kies(['J', 'kJ']),
      valk: [[F.v * s.v, 'Alleen de component van de kracht langs de verplaatsing verricht arbeid: <i>W</i> = <i>Fs</i> cos α.'], [F.v * s.v * Math.sin(rad(a)), 'Gebruik cos α: α is de hoek tussen kracht en verplaatsing.']],
      uitleg: H.uitw([`<i>F</i> = ${F.t} N onder ${a}°, <i>s</i> = ${s.t} m`, 'constante snelheid: ΔE<sub>k</sub> = 0'], '<i>Q</i>', [`<i>W</i><sub>trek</sub> = <i>Fs</i> cos α = ${F.t} × ${s.t} × cos ${a}° = ${H.f(F.v * s.v * Math.cos(rad(a)), 3)} J`, 'Σ<i>W</i> = ΔE<sub>k</sub> = 0 → <i>W</i><sub>w</sub> = −<i>W</i><sub>trek</sub>', `Alle arbeid van de trekkracht wordt warmte: <i>Q</i> = ${H.f(Q, 3)} J`]) }; } });

add([2, 3], { id: 'k-doos-constant', type: 'twee', v: 'Een doos glijdt met constante snelheid een helling af.<br><b>Wat gebeurt er met de zwaarte-energie die de doos verliest?</b>',
  o1: ['Die wordt helemaal warmte', 'Die wordt kinetische energie', 'Die verdwijnt'], a1: 0,
  o2: ['Σ<i>W</i> = ΔE<sub>k</sub> = 0, dus <i>W</i><sub>w</sub> = −<i>W</i><sub>z</sub>: de wrijving zet alles om in warmte', 'De doos gaat door de zwaartekracht steeds sneller: <i>E</i><sub>z</sub> wordt <i>E</i><sub>k</sub>', 'Op een helling kan energie verloren gaan zonder dat er warmte ontstaat'], a2: 0,
  fb1: [null, 'De snelheid is constant, dus E<sub>k</sub> verandert niet.', 'Energie gaat nooit verloren; ze wordt omgezet.'],
  uitleg: 'Constante snelheid: ΔE<sub>k</sub> = 0, dus Σ<i>W</i> = 0. De positieve arbeid van de zwaartekracht is even groot als de negatieve arbeid van de wrijving: alle E<sub>z</sub> wordt warmte (<i>Q</i> = <i>F</i><sub>w</sub><i>s</i>).' });

/* ═══════════ … + §8.4 ═══════════ */
add([1, 4], { id: 'k-sprinter-p', titel: 'Gemiddeld vermogen bij een sprintstart', gen(H) {
    const m = H.n(55, 90, 2), v = H.n(8.0, 11, 2), t = H.n(2.5, 4.5, 2), Ek = 0.5 * m.v * v.v ** 2, P = Ek / t.v;
    return { tekst: `Een sprinter (${m.t} kg) bereikt vanuit de startblokken in ${t.t} s een snelheid van ${v.t} m s⁻¹. Verwaarloos de luchtweerstand.<br>Bereken het gemiddelde vermogen dat de sprinter levert om die kinetische energie te krijgen.`, antw: P, dim: 'P', sig: 2, eenheid: H.kies(['W', 'kW']),
      valk: [[m.v * v.v / t.v, 'Gebruik de energie: E<sub>k</sub> = ½<i>mv</i>², en dan <i>P</i> = E/<i>t</i>.'], [m.v * v.v ** 2 / t.v, 'Vergeet de ½ in E<sub>k</sub> = ½<i>mv</i>² niet.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>v</i> = ${v.t} m s⁻¹, <i>t</i> = ${t.t} s`], '<i>P</i>', [`E<sub>k</sub> = ½ × ${m.t} × ${v.t}² = ${H.f(Ek, 3)} J`, `<i>P</i> = E/<i>t</i> = ${H.f(Ek, 3)} / ${t.t} = ${H.f(P, 3)} W`]) }; } });

add([1, 4], { id: 'k-lift-kwh', titel: 'Energie en vermogen van een lift', gen(H) {
    const m = H.n(600, 1200, 2), h = H.n(15, 60, 2), t = H.n(20, 60, 2), Ez = m.v * G * h.v, P = Ez / t.v, wat = H.kies(['P', 'E']);
    return wat === 'P'
      ? { tekst: `Een lift met mensen heeft een massa van ${m.t} kg en gaat in ${t.t} s met constante snelheid ${h.t} m omhoog. Verwaarloos wrijving en het contragewicht.<br>Bereken het vermogen van de liftmotor.`, antw: P, dim: 'P', sig: 2, eenheid: 'kW',
        valk: [[m.v * h.v / t.v, 'Je hebt de zwaartekracht nodig: <i>F</i><sub>z</sub> = <i>mg</i>.']],
        uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>h</i> = ${h.t} m, <i>t</i> = ${t.t} s`], '<i>P</i>', [`E<sub>z</sub> = <i>mgh</i> = ${m.t} × 9,81 × ${h.t} = ${H.f(Ez, 3)} J`, `<i>P</i> = E/<i>t</i> = ${H.f(Ez, 3)} / ${t.t} = ${H.f(P, 3)} W`]) }
      : { tekst: `Een lift met mensen heeft een massa van ${m.t} kg en gaat ${h.t} m omhoog. Verwaarloos wrijving en het contragewicht. De lift maakt deze rit 200 keer per dag.<br>Bereken hoeveel energie de liftmotor per dag nodig heeft, in kWh.`, antw: Ez * 200, dim: 'E', sig: 2, eenheid: 'kWh',
        valk: [[Ez * 200 * 1000, 'Delen door 3,6·10⁶: 1 kWh = 3,6·10⁶ J.']],
        uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>h</i> = ${h.t} m, 200 ritten`], 'E in kWh', [`E<sub>z</sub> per rit = <i>mgh</i> = ${H.f(Ez, 3)} J`, `Per dag: 200 × ${H.f(Ez, 3)} = ${H.f(Ez * 200, 3)} J`, `1 kWh = 3,6·10⁶ J → ${H.f(Ez * 200 / 3.6e6, 3)} kWh`]) }; } });

add([2, 4], { id: 'k-ploeg-p', titel: 'Vermogen van een trekker', gen(H) {
    const F = H.n(8.0, 25, 2), s = H.n(200, 600, 2), t = H.n(2.0, 6.0, 2), W = F.v * 1e3 * s.v, P = W / (t.v * 60);
    return { tekst: `Een trekker trekt een ploeg met een constante kracht van ${F.t} kN ${s.t} m over een akker. Dat duurt ${t.t} minuten.<br>Bereken het vermogen dat de trekker aan de ploeg levert.`, antw: P, dim: 'P', sig: 2, eenheid: 'kW',
      valk: [[W / t.v, 'Reken de tijd om naar seconden.']],
      uitleg: H.uitw([`<i>F</i> = ${F.t} kN = ${H.f(F.v * 1e3, 3)} N, <i>s</i> = ${s.t} m`, `<i>t</i> = ${t.t} min = ${H.f(t.v * 60, 3)} s`], '<i>P</i>', [`<i>W</i> = <i>Fs</i> = ${H.f(F.v * 1e3, 3)} × ${s.t} = ${H.f(W, 3)} J`, `<i>P</i> = <i>W</i>/<i>t</i> = ${H.f(W, 3)} / ${H.f(t.v * 60, 3)} = ${H.f(P, 3)} W`, LET('Of: <i>v</i> = <i>s</i>/<i>t</i> en <i>P</i> = <i>Fv</i>.')]) }; } });

add([2, 4], { id: 'k-fiets-v2', type: 'twee', v: 'Bij een fietser is de luchtweerstand ongeveer evenredig met <i>v</i>². Een fietser gaat met constante snelheid twee keer zo snel fietsen. Verwaarloos de rolweerstand.<br><b>Hoeveel keer zo groot wordt het vermogen dat hij levert?</b>',
  o1: ['8 keer', '2 keer', '4 keer'], a1: 0,
  o2: ['<i>F</i><sub>w</sub> wordt 4 keer zo groot en <i>P</i> = <i>F</i><sub>w</sub><i>v</i>, dus 4 × 2 = 8', '<i>P</i> = <i>Fv</i> en de snelheid wordt 2 keer zo groot', 'De weerstandskracht wordt 4 keer zo groot, dus ook het vermogen'], a2: 0,
  fb1: [null, 'Ook de weerstandskracht neemt toe.', 'Vergeet niet dat ook <i>v</i> zelf in <i>P</i> = <i>Fv</i> staat.'],
  uitleg: 'Constante snelheid: de fietser levert evenveel kracht als de weerstand, en de arbeid per seconde is <i>P</i> = <i>F</i><sub>w</sub><i>v</i>. Met <i>F</i><sub>w</sub> ∝ <i>v</i>² is <i>P</i> ∝ <i>v</i>³: 2³ = 8.' });

add([3, 4], { id: 'k-auto-helling-p', titel: 'Vermogen van een auto die een helling op rijdt', gen(H) {
    const m = H.n(900, 1600, 2), b = H.kies([3, 4, 5, 6, 8]), v = H.kies([50, 60, 70, 80, 90]), Fw = H.n(300, 700, 2), vs = v / 3.6;
    const Fm = m.v * G * Math.sin(rad(b)) + Fw.v, P = Fm * vs;
    return { tekst: `Een auto (${m.t} kg) rijdt met een constante snelheid van ${v} km h⁻¹ een helling van ${b}° op. De weerstandskracht is ${Fw.t} N.<br>Bereken het vermogen dat de motor op de wielen levert.`, antw: P, dim: 'P', sig: 2, eenheid: 'kW',
      valk: [[Fw.v * vs, 'De motor moet ook de arbeid van de zwaartekracht langs de helling compenseren.'], [Fm * v, 'Reken de snelheid om naar m s⁻¹.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, helling ${b}°`, `<i>v</i> = ${v} km h⁻¹ = ${H.f(vs, 3)} m s⁻¹, <i>F</i><sub>w</sub> = ${Fw.t} N`], '<i>P</i>', ['Constante snelheid: Σ<i>W</i> = ΔE<sub>k</sub> = 0, dus per meter: <i>F</i><sub>motor</sub> = <i>mg</i> sin α + <i>F</i><sub>w</sub>', `<i>mg</i> sin ${b}° = ${m.t} × 9,81 × sin ${b}° = ${H.f(m.v * G * Math.sin(rad(b)), 3)} N`, `<i>F</i><sub>motor</sub> = ${H.f(m.v * G * Math.sin(rad(b)), 3)} + ${Fw.t} = ${H.f(Fm, 3)} N`, `<i>P</i> = <i>Fv</i> = ${H.f(Fm, 3)} × ${H.f(vs, 3)} = ${H.f(P, 3)} W`]) }; } });

add([3, 4], { id: 'k-optrek-p', titel: 'Gemiddeld vermogen bij optrekken met wrijving', gen(H) {
    const m = H.n(900, 1500, 2), v1 = H.kies([30, 40, 50]), v2 = v1 + H.kies([30, 40, 50]), t = H.n(5.0, 12, 2), Fw = H.n(300, 600, 2);
    const a1 = v1 / 3.6, a2 = v2 / 3.6, s = (a1 + a2) / 2 * t.v, dEk = 0.5 * m.v * (a2 * a2 - a1 * a1), W = dEk + Fw.v * s, P = W / t.v;
    return { tekst: `Een auto (${m.t} kg) trekt in ${t.t} s gelijkmatig op van ${v1} naar ${v2} km h⁻¹. De gemiddelde weerstandskracht is ${Fw.t} N.<br>Bereken het gemiddelde vermogen van de motor.`, antw: P, dim: 'P', sig: 2, eenheid: 'kW',
      valk: [[dEk / t.v, 'De motor moet ook de arbeid tegen de weerstand leveren.'], [(0.5 * m.v * a2 * a2 + Fw.v * s) / t.v, 'ΔE<sub>k</sub> = E<sub>k,eind</sub> − E<sub>k,begin</sub>: de auto reed al ' + v1 + ' km h⁻¹.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>t</i> = ${t.t} s, <i>F</i><sub>w</sub> = ${Fw.t} N`, `<i>v</i>₁ = ${H.f(a1, 3)} m s⁻¹, <i>v</i>₂ = ${H.f(a2, 3)} m s⁻¹`], '<i>P</i><sub>gem</sub>', [`<i>s</i> = <i>v</i><sub>gem</sub><i>t</i> = ${H.f((a1 + a2) / 2, 3)} × ${t.t} = ${H.f(s, 3)} m`, `ΔE<sub>k</sub> = ½ × ${m.t} × (${H.f(a2, 3)}² − ${H.f(a1, 3)}²) = ${H.f(dEk, 3)} J`, `Σ<i>W</i> = ΔE<sub>k</sub> → <i>W</i><sub>motor</sub> = ΔE<sub>k</sub> + <i>F</i><sub>w</sub><i>s</i> = ${H.f(dEk, 3)} + ${H.f(Fw.v * s, 3)} = ${H.f(W, 3)} J`, `<i>P</i> = <i>W</i>/<i>t</i> = ${H.f(W, 3)} / ${t.t} = ${H.f(P, 3)} W`]) }; } });

/* ═══════════ … + §8.5 ═══════════ */
add([1, 5], { id: 'k-stuwmeer', titel: 'Elektrische energie uit een stuwmeer', gen(H) {
    const V = H.n(1.0, 9.0, 2), h = H.n(50, 300, 2), e = H.kies([80, 85, 88, 90]), Ez = V.v * 1e3 * 1e3 * G * h.v, Eel = Ez * e / 100;
    return { tekst: `Uit een stuwmeer stroomt ${V.t}·10³ m³ water door de turbines van een waterkrachtcentrale, ${h.t} m lager. Het rendement van de centrale is ${e}%. 1,0 m³ water heeft een massa van 1,0·10³ kg.<br>Bereken hoeveel elektrische energie de centrale daarmee levert, in kWh.`, antw: Eel, dim: 'E', sig: 2, eenheid: 'kWh',
      valk: [[Ez, 'Neem het rendement mee: maar ' + e + '% wordt elektrische energie.'], [Ez / (e / 100), 'E<sub>nuttig</sub> = η × E<sub>in</sub>, niet gedeeld door η.']],
      uitleg: H.uitw([`<i>m</i> = ${V.t}·10⁶ kg, <i>h</i> = ${h.t} m`, `η = ${e}%`], 'E<sub>el</sub> in kWh', [`E<sub>z</sub> = <i>mgh</i> = ${H.f(V.v * 1e6, 3)} × 9,81 × ${h.t} = ${H.f(Ez, 3)} J`, `E<sub>el</sub> = η × E<sub>z</sub> = ${H.f(e / 100, 2)} × ${H.f(Ez, 3)} = ${H.f(Eel, 3)} J`, `${H.f(Eel, 3)} / 3,6·10⁶ = ${H.f(Eel / 3.6e6, 3)} kWh`]) }; } });

add([1, 5], { id: 'k-kruisboog-eta', titel: 'Snelheid van een pijl met rendement', gen(H) {
    const C = H.n(0.80, 2.0, 2), u = H.n(15, 30, 2), m = H.n(25, 50, 2), e = H.kies([60, 70, 75, 80]);
    const Ev = 0.5 * C.v * 1e3 * (u.v / 100) ** 2, Ek = Ev * e / 100, v = Math.sqrt(2 * Ek / (m.v / 1000));
    return { tekst: `De veer van een kruisboog heeft een veerconstante van ${C.t}·10³ N m⁻¹ en wordt ${u.t} cm uitgerekt. Van de veerenergie wordt ${e}% kinetische energie van de pijl (${m.t} g); de rest gaat naar de boog zelf en warmte.<br>Bereken de snelheid van de pijl.`, antw: v, dim: 'v', sig: 2, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
      valk: [[Math.sqrt(2 * Ev / (m.v / 1000)), 'Neem het rendement mee: maar ' + e + '% wordt E<sub>k</sub>.']],
      uitleg: H.uitw([`<i>C</i> = ${C.t}·10³ N m⁻¹, <i>u</i> = ${u.t} cm = ${H.f(u.v / 100, 2)} m`, `<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, 2)} kg, η = ${e}%`], '<i>v</i>', [`E<sub>v</sub> = ½<i>Cu</i>² = ½ × ${H.f(C.v * 1e3, 3)} × ${H.f(u.v / 100, 2)}² = ${H.f(Ev, 3)} J`, `E<sub>k</sub> = η × E<sub>v</sub> = ${H.f(Ek, 3)} J`, `<i>v</i> = √(2E<sub>k</sub>/<i>m</i>) = √(2 × ${H.f(Ek, 3)} / ${H.f(m.v / 1000, 2)}) = ${H.f(v, 3)} m s⁻¹`]) }; } });

add([2, 5], { id: 'k-boot-diesel', titel: 'Diesel voor een boottocht', gen(H) {
    const F = H.n(2.0, 8.0, 2), s = H.n(10, 40, 2), e = H.kies([30, 35, 38, 40]), W = F.v * 1e3 * s.v * 1e3, Ech = W / (e / 100), V = Ech / 36e9;
    return { tekst: `Een motorboot vaart met constante snelheid ${s.t} km over een rivier. De weerstandskracht van het water is ${F.t} kN. De dieselmotor heeft een rendement van ${e}%. Stookwaarde diesel: 36·10⁹ J m⁻³.<br>Bereken hoeveel liter diesel de boot verbruikt.`, antw: V, dim: 'V', sig: 2, eenheid: 'L',
      valk: [[W * (e / 100) / 36e9, 'E<sub>in</sub> = E<sub>nuttig</sub> / η: de motor verbruikt méér dan de nuttige arbeid.'], [W / 36e9, 'Neem het rendement mee.']],
      uitleg: H.uitw([`<i>F</i><sub>w</sub> = ${F.t} kN, <i>s</i> = ${s.t} km`, `η = ${e}%, <i>r</i><sub>V</sub> = 36·10⁹ J m⁻³`], '<i>V</i>', [`Constante snelheid: <i>F</i><sub>motor</sub> = <i>F</i><sub>w</sub>, <i>W</i> = <i>Fs</i> = ${H.f(F.v * 1e3, 3)} × ${H.f(s.v * 1e3, 3)} = ${H.f(W, 3)} J`, `E<sub>ch</sub> = <i>W</i> / η = ${H.f(W, 3)} / ${H.f(e / 100, 2)} = ${H.f(Ech, 3)} J`, `<i>V</i> = E<sub>ch</sub> / <i>r</i><sub>V</sub> = ${H.f(Ech, 3)} / 36·10⁹ = ${H.f(V, 3)} m³ = ${H.f(V * 1000, 3)} L`]) }; } });

add([3, 5], { id: 'k-berg-benzine', titel: 'Benzine voor een rit de berg op', gen(H) {
    const m = H.n(1000, 1600, 2), h = H.n(300, 1200, 2), s = H.n(8.0, 20, 2), Fw = H.n(400, 700, 2), e = H.kies([22, 25, 28, 30]);
    const Wz = m.v * G * h.v, Ww = Fw.v * s.v * 1e3, W = Wz + Ww, V = W / (e / 100) / 33e9;
    return { tekst: `Een auto (${m.t} kg) rijdt met constante snelheid een bergweg op van ${s.t} km lang en stijgt daarbij ${h.t} m. De weerstandskracht is gemiddeld ${Fw.t} N. Het rendement van de motor is ${e}%. Stookwaarde benzine: 33·10⁹ J m⁻³.<br>Bereken hoeveel liter benzine de auto voor deze rit verbruikt.`, antw: V, dim: 'V', sig: 2, eenheid: 'L',
      valk: [[Ww / (e / 100) / 33e9, 'De motor moet ook de negatieve arbeid van de zwaartekracht compenseren (<i>mgh</i>).'], [Wz / (e / 100) / 33e9, 'Vergeet de arbeid tegen de weerstandskracht niet.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>h</i> = ${h.t} m, <i>s</i> = ${s.t} km`, `<i>F</i><sub>w</sub> = ${Fw.t} N, η = ${e}%`], '<i>V</i>', ['Constante snelheid: Σ<i>W</i> = 0 → <i>W</i><sub>motor</sub> = −<i>W</i><sub>z</sub> − <i>W</i><sub>w</sub> = <i>mgh</i> + <i>F</i><sub>w</sub><i>s</i>', `<i>mgh</i> = ${H.f(Wz, 3)} J, <i>F</i><sub>w</sub><i>s</i> = ${Fw.t} × ${H.f(s.v * 1e3, 3)} = ${H.f(Ww, 3)} J`, `<i>W</i><sub>motor</sub> = ${H.f(W, 3)} J → E<sub>ch</sub> = ${H.f(W, 3)} / ${H.f(e / 100, 2)} = ${H.f(W / (e / 100), 3)} J`, `<i>V</i> = ${H.f(W / (e / 100), 3)} / 33·10⁹ = ${H.f(V, 3)} m³ = ${H.f(V * 1000, 3)} L`]) }; } });

add([4, 5], { id: 'k-waterkoker-t', titel: 'Hoe lang duurt het koken?', gen(H) {
    const P = H.kies([1800, 2000, 2200, 2400]), V = H.n(0.50, 1.7, 2), T1 = H.int(12, 20), e = H.kies([80, 85, 90]), Q = 4.18e3 * V.v * (100 - T1), t = Q / (e / 100 * P);
    return { tekst: `Een waterkoker van ${P} W verwarmt ${V.t} L water van ${T1} °C tot 100 °C. Het rendement is ${e}%. Voor water geldt <i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹ en 1,0 L water heeft een massa van 1,0 kg.<br>Bereken hoe lang het duurt voor het water kookt.`, antw: t, dim: 't', sig: 2, eenheid: H.kies(['s', 'min']),
      valk: [[Q / P, 'Neem het rendement mee: maar ' + e + '% van het vermogen gaat naar het water.'], [Q * (e / 100) / P, 'Nuttig vermogen = η × <i>P</i>: deel <i>Q</i> door het nuttige vermogen.']],
      uitleg: H.uitw([`<i>P</i> = ${P} W, η = ${e}%`, `<i>m</i> = ${V.t} kg, Δ<i>T</i> = ${100 - T1} K`], '<i>t</i>', [`<i>Q</i> = <i>cm</i>Δ<i>T</i> = 4,18·10³ × ${V.t} × ${100 - T1} = ${H.f(Q, 3)} J`, `<i>P</i><sub>nuttig</sub> = η<i>P</i> = ${H.f(e / 100, 2)} × ${P} = ${H.f(e / 100 * P, 3)} W`, `<i>t</i> = <i>Q</i> / <i>P</i><sub>nuttig</sub> = ${H.f(Q, 3)} / ${H.f(e / 100 * P, 3)} = ${H.f(t, 3)} s`]) }; } });

add([4, 5], { id: 'k-ebus-fw', titel: 'Weerstandskracht op een elektrische bus', gen(H) {
    const Pel = H.n(40, 120, 2), e = H.kies([80, 85, 88, 90]), v = H.kies([30, 40, 50, 60, 70]), vs = v / 3.6, F = Pel.v * 1e3 * e / 100 / vs;
    return { tekst: `Een elektrische bus rijdt met een constante snelheid van ${v} km h⁻¹. De motor neemt ${Pel.t} kW elektrisch vermogen op en heeft een rendement van ${e}%.<br>Bereken de weerstandskracht op de bus.`, antw: F, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
      valk: [[Pel.v * 1e3 / vs, 'Neem het rendement mee: alleen het nuttige vermogen gaat naar de wielen.'], [F * 3.6, 'Reken de snelheid om naar m s⁻¹.']],
      uitleg: H.uitw([`<i>P</i><sub>el</sub> = ${Pel.t} kW, η = ${e}%`, `<i>v</i> = ${v} km h⁻¹ = ${H.f(vs, 3)} m s⁻¹`], '<i>F</i><sub>w</sub>', [`<i>P</i><sub>nuttig</sub> = η<i>P</i><sub>el</sub> = ${H.f(e / 100, 2)} × ${H.f(Pel.v * 1e3, 3)} = ${H.f(Pel.v * 1e3 * e / 100, 3)} W`, 'Constante snelheid: <i>F</i><sub>motor</sub> = <i>F</i><sub>w</sub>', `<i>P</i> = <i>Fv</i> → <i>F</i> = ${H.f(Pel.v * 1e3 * e / 100, 3)} / ${H.f(vs, 3)} = ${H.f(F, 3)} N`]) }; } });

window.COMBI.v5h8 = L;
})();
