/* Individueel oefenen – VWO 4 · H4 Trillingen en golven · §4.3 Fase en snelheid
   Bron: Polaris natuurkunde vwo 4, blz. 116–121 (opgaven 21–31). Gebruikt window.V4H4 uit v4-h4-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const W = window.V4H4, V = W.V, PI2 = W.TWEEPI, G = W.G;
const rad = '<span class="let">Zet je rekenmachine op radialen (rad).</span>';
const gered = x => x - Math.floor(x + 1e-9);
const fz = (H, x) => H.f(x, x >= 10 ? 4 : x >= 1 ? 3 : 2);

window.OEFENSETS['v4h4-3'] = {
  titel: '§4.3 Fase en snelheid',
  boek: 'Polaris vwo 4, §4.3 (blz. 116–117)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Fase φ = t/T, gereduceerde fase, de snelheid tijdens een trilling en v_max = 2πA/T.',
    items: [
    { id: 't01', v: 'Wat is de fase (φ) van een trilling?', o: ['Het aantal trillingen dat is doorlopen sinds de trilling vanuit de evenwichtsstand omhoog begon', 'De uitwijking op een bepaald tijdstip, gemeten vanuit de evenwichtsstand en gedeeld door de amplitude', 'De tijd die is verstreken sinds de trilling vanuit de evenwichtsstand omhoog begon', 'De hoek van de veer'], a: 0, uitleg: 'De fase telt het aantal (delen van) trillingen vanaf het moment dat de trilling op <i>t</i> = 0 vanuit de evenwichtsstand omhoog ging.' },
    { id: 't02', v: 'Met welke formule bereken je de fase?', o: ['φ = <i>t</i>/<i>T</i>', 'φ = <i>T</i>/<i>t</i>', 'φ = 2π<i>t</i>/<i>T</i>', 'φ = <i>t</i> · <i>T</i>'], a: 0, uitleg: 'φ = <i>t</i>/<i>T</i>. De fase heeft geen eenheid.' },
    { id: 't03', v: 'Wat is de eenheid van de fase?', o: ['De fase heeft geen eenheid', 'Seconde', 'Radiaal', 'Hertz'], a: 0, uitleg: 'φ = <i>t</i>/<i>T</i>: seconde gedeeld door seconde, dus geen eenheid.' },
    { id: 't04', v: 'Een massa begint op <i>t</i> = 0 vanuit de evenwichtsstand omhoog. Welke fase heeft de massa in het hoogste punt (de eerste keer)?', o: ['0,25', '0,5', '0,75', '1'], a: 0, fb: [null, 'Bij 0,5 is de massa terug in de evenwichtsstand, op weg naar beneden.', 'Bij 0,75 is de massa in het laagste punt.', 'Bij 1 is één hele trilling voltooid.'], uitleg: 'Een kwart trilling na de start is de massa in het hoogste punt: φ = 0,25.' },
    { id: 't05', v: 'Wat is de gereduceerde fase (φ<sub>r</sub>)?', o: ['De fase min het aantal hele trillingen; altijd tussen 0 en 1', 'De fase gedeeld door 2π; altijd tussen 0 en 2π', 'De helft van de fase', 'De fase op <i>t</i> = 0, dus aan het begin van de trilling'], a: 0, uitleg: 'Bij φ = 3,25 is φ<sub>r</sub> = 0,25: de uitwijking is dan hetzelfde als bij fase 0,25.' },
    { id: 't06', v: 'De fase is 3,75. Wat is de gereduceerde fase?', o: ['0,75', '3', '0,25', '3,75'], a: 0, uitleg: 'Trek het aantal hele trillingen (3) eraf: φ<sub>r</sub> = 0,75.' },
    { id: 't07', v: 'Welke gereduceerde fase hoort bij het laagste punt van de trilling?', o: ['0,75', '0,25', '0,5', '0'], a: 0, uitleg: '0 = evenwicht (omhoog), 0,25 = hoogste punt, 0,5 = evenwicht (omlaag), 0,75 = laagste punt.' },
    { id: 't08', v: 'Welke gereduceerde fase heeft een massa die door de evenwichtsstand naar beneden gaat?', o: ['0,5', '0', '0,25', '0,75'], a: 0, uitleg: 'Een halve trilling na de start is de massa terug in de evenwichtsstand, op weg naar beneden.' },
    { id: 't09', v: 'Waar is de snelheid van een trillend blokje nul?', o: ['In de uiterste standen', 'In de evenwichtsstand', 'Halverwege tussen evenwichtsstand en uiterste stand', 'Nergens'], a: 0, uitleg: 'In de uiterste standen keert het blokje om: de snelheid is daar nul.' },
    { id: 't10', v: 'Waar is de snelheid van een trillend blokje maximaal?', o: ['In de evenwichtsstand', 'In de hoogste stand', 'In de laagste stand', 'Overal even groot'], a: 0, uitleg: 'In de evenwichtsstand gaat het blokje het hardst.' },
    { id: 't11', v: 'Welke formule geeft de maximale snelheid van een trillende massa?', o: ['<i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i>', '<i>v</i><sub>max</sub> = <i>A</i>/<i>T</i>', '<i>v</i><sub>max</sub> = 4<i>A</i>/<i>T</i>', '<i>v</i><sub>max</sub> = 2π<i>T</i>/<i>A</i>'], a: 0, fb: [null, 'Vergeet de factor 2π niet.', 'Dat is de gemiddelde snelheid.', 'Omgedraaid.'], uitleg: '<i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i>, met <i>A</i> in m en <i>T</i> in s.' },
    { id: 't12', v: 'Hoe hangt de maximale snelheid af van de amplitude en de trillingstijd?', o: ['Recht evenredig met <i>A</i>, omgekeerd evenredig met <i>T</i>', 'Omgekeerd evenredig met <i>A</i>, recht evenredig met <i>T</i>', 'Recht evenredig met allebei', 'Alleen afhankelijk van <i>A</i>'], a: 0, uitleg: '<i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i>: grotere amplitude → sneller; grotere trillingstijd → langzamer.' },
    { id: 't13', v: 'Hoe kun je de uitwijking ook schrijven met de fase?', o: ['<i>u</i> = <i>A</i> sin(2πφ)', '<i>u</i> = <i>A</i> sin(φ)', '<i>u</i> = <i>A</i>φ', '<i>u</i> = 2π<i>A</i>φ'], a: 0, uitleg: 'Met φ = <i>t</i>/<i>T</i> wordt <i>u</i> = <i>A</i> sin(2π<i>t</i>/<i>T</i>) = <i>A</i> sin(2πφ).' },
    { id: 't14', v: 'Hoe hangen fase en frequentie samen?', o: ['φ = <i>f</i> · <i>t</i>', 'φ = <i>f</i>/<i>t</i>', 'φ = <i>t</i>/<i>f</i>', 'φ = 1/<i>f</i>'], a: 0, uitleg: 'φ = <i>t</i>/<i>T</i> en <i>T</i> = 1/<i>f</i>, dus φ = <i>f t</i>.' },
    { id: 't15', v: 'Twee trillingen hebben op hetzelfde moment gereduceerde fasen 0,25 en 0,75. Wat weet je?', o: ['Ze zijn in tegenfase: de een zit in het hoogste, de ander in het laagste punt', 'Ze zijn in fase: ze gaan tegelijk door het hoogste en door het laagste punt', 'Ze hebben dezelfde uitwijking, maar ze bewegen in tegengestelde richting', 'Ze hebben een verschillende frequentie'], a: 0, uitleg: 'Een faseverschil van 0,5 = tegenfase.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Fase en gereduceerde fase berekenen, tijdstip bij een fase, maximale snelheid en amplitude uit v_max.',
    templates: [
    { id: 'b-fase', titel: 'Fase berekenen', gen(H) {
        const T = H.n(0.20, 2.0, 2), t = H.n(0.5, 9.0, 2); const ph = t.v / T.v;
        return { tekst: `Een massa trilt met een trillingstijd van ${T.t} s. Op <i>t</i> = 0 s gaat de massa vanuit de evenwichtsstand omhoog.<br>Bereken de fase op <i>t</i> = ${t.t} s.`, antw: ph, dim: '-', sig: Math.min(T.s, t.s),
          valk: [[T.v / t.v, 'Omgedraaid: φ = <i>t</i>/<i>T</i>.'], [gered(ph), 'Dat is de gereduceerde fase; gevraagd is de (gewone) fase.']],
          uitleg: H.uitw([`<i>T</i> = ${T.t} s, <i>t</i> = ${t.t} s`], 'φ', [`φ = <i>t</i>/<i>T</i> = ${t.t} / ${T.t} = ${fz(H, ph)}`]) }; } },
    { id: 'b-gered', titel: 'Gereduceerde fase', gen(H) {
        const f = H.n(1.5, 9.0, 2), t = H.n(0.30, 3.0, 2); const ph = f.v * t.v, pr = gered(ph);
        if (ph < 1.1 || pr < 0.05 || pr > 0.95) return this.gen(H);
        return { tekst: `Een massa trilt aan een veer met een frequentie van ${f.t} Hz. Op <i>t</i> = 0 s gaat de massa vanuit de evenwichtsstand omhoog.<br>Bereken de gereduceerde fase op <i>t</i> = ${t.t} s.`, antw: pr, dim: '-', sig: 2, marge: 0.03,
          valk: [[ph, 'Dat is de fase. Trek het aantal hele trillingen eraf.']],
          uitleg: H.uitw([`<i>f</i> = ${f.t} Hz, <i>t</i> = ${t.t} s`], 'φ<sub>r</sub>', [`<i>T</i> = 1/<i>f</i> = ${H.f(1 / f.v, 3)} s`, `φ = <i>t</i>/<i>T</i> = ${H.f(ph, 3)}`, `φ<sub>r</sub> = ${H.f(ph, 3)} − ${Math.floor(ph)} = ${H.f(pr, 2)}`]) }; } },
    { id: 'b-tijd', titel: 'Tijdstip bij een fase', gen(H) {
        const T = H.n(0.20, 2.5, 2), ph = H.kies([0.25, 0.5, 0.75, 1.25, 1.5, 2.25, 2.75, 3.5]); const t = ph * T.v;
        return { tekst: `Een massa trilt met een trillingstijd van ${T.t} s en begint op <i>t</i> = 0 s vanuit de evenwichtsstand omhoog.<br>Op welk tijdstip is de fase ${String(ph).replace('.', ',')}?`, antw: t, dim: 't', sig: T.s, eenheid: 's',
          valk: [[T.v / ph, 'φ = <i>t</i>/<i>T</i> → <i>t</i> = φ · <i>T</i>.']],
          uitleg: H.uitw([`<i>T</i> = ${T.t} s, φ = ${String(ph).replace('.', ',')}`], '<i>t</i>', [`φ = <i>t</i>/<i>T</i> → <i>t</i> = φ<i>T</i> = ${String(ph).replace('.', ',')} × ${T.t} = ${H.f(t, 3)} s`]) }; } },
    { id: 'b-vmax', titel: 'Maximale snelheid', gen(H) {
        const f = H.n(20, 500, 2), A = H.n(0.50, 5.0, 2); const T = 1 / f.v, v = PI2 * A.v / 1000 / T;
        return { tekst: `De conus van een luidspreker trilt met een frequentie van ${f.t} Hz en een amplitude van ${A.t} mm.<br>Bereken de maximale snelheid van de conus.`, antw: v, dim: 'v', sig: Math.min(f.s, A.s), eenheid: 'm s⁻¹',
          valk: [[A.v / 1000 / T, 'Vergeet de factor 2π niet.'], [PI2 * A.v / T, 'Reken de amplitude om naar m.'], [PI2 * A.v / 1000 * T, 'Deel door <i>T</i>, niet vermenigvuldigen.']],
          uitleg: H.uitw([`<i>f</i> = ${f.t} Hz`, `<i>A</i> = ${A.t} mm = ${H.f(A.v / 1000, A.s)} m`], '<i>v</i><sub>max</sub>', [`<i>T</i> = 1/<i>f</i> = ${H.f(T, 3)} s`, `<i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i> = 2π × ${H.f(A.v / 1000, A.s)} / ${H.f(T, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'b-vmaxT', titel: 'Maximale snelheid uit trillingstijd', gen(H) {
        const T = H.n(0.10, 2.0, 2), A = H.n(2.0, 9.0, 2); const v = PI2 * A.v / 100 / T.v;
        return { tekst: `Een massa trilt met een trillingstijd van ${T.t} s en een amplitude van ${A.t} cm.<br>Bereken de maximale snelheid.`, antw: v, dim: 'v', sig: Math.min(T.s, A.s), eenheid: 'm s⁻¹',
          valk: [[4 * A.v / 100 / T.v, 'Dat is de gemiddelde snelheid (4<i>A</i>/<i>T</i>).'], [PI2 * A.v / T.v, 'Reken de amplitude om naar m.']],
          uitleg: H.uitw([`<i>T</i> = ${T.t} s`, `<i>A</i> = ${A.t} cm = ${H.f(A.v / 100, A.s)} m`], '<i>v</i><sub>max</sub>', [`<i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i> = 2π × ${H.f(A.v / 100, A.s)} / ${T.t} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'b-A', titel: 'Amplitude uit de maximale snelheid', gen(H) {
        const f = H.n(1.0, 9.0, 2), v = H.n(0.20, 2.5, 2); const A = v.v / (PI2 * f.v);
        return { tekst: `Een massa trilt met een frequentie van ${f.t} Hz. De snelheid in de evenwichtsstand is ${v.t} m s⁻¹.<br>Bereken de amplitude.`, antw: A, dim: 'L', sig: Math.min(f.s, v.s), eenheid: 'cm',
          valk: [[v.v / f.v, 'Vergeet de factor 2π niet.']],
          uitleg: H.uitw([`<i>f</i> = ${f.t} Hz, <i>v</i><sub>max</sub> = ${v.t} m s⁻¹`], '<i>A</i>', ['In de evenwichtsstand is de snelheid maximaal.', `<i>T</i> = 1/<i>f</i> = ${H.f(1 / f.v, 3)} s`, `<i>A</i> = <i>v</i><sub>max</sub><i>T</i>/2π = ${v.t} × ${H.f(1 / f.v, 3)} / 2π = ${H.f(A, 3)} m = ${H.f(A * 100, 3)} cm`]) }; } },
    { id: 'b-ufase', titel: 'Uitwijking bij een fase', mogNeg: true, gen(H) {
        const A = H.n(1.0, 6.0, 2), ph = H.n(0.05, 0.95, 2); const u = A.v * Math.sin(PI2 * ph.v);
        if (Math.abs(u) < 0.15 * A.v) return this.gen(H);
        return { tekst: `Een massa trilt met een amplitude van ${A.t} cm. De gereduceerde fase is ${ph.t}.<br>Bereken de uitwijking met <i>u</i> = <i>A</i> sin(2πφ). ${rad}`, antw: u / 100, dim: 'L', sig: 2, eenheid: 'cm',
          valk: [[A.v * Math.sin(PI2 * ph.v * Math.PI / 180) / 100, 'Je rekenmachine stond op graden.'], [A.v * Math.sin(ph.v) / 100, 'Vergeet de factor 2π niet.']],
          tekenUitleg: 'Bij een gereduceerde fase tussen 0,5 en 1 is de uitwijking negatief.',
          uitleg: H.uitw([`<i>A</i> = ${A.t} cm, φ = ${ph.t}`], '<i>u</i>', [`<i>u</i> = ${A.t} × sin(2π × ${ph.t}) = ${H.f(u, 3)} cm`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Fase en gereduceerde fase, waar de snelheid maximaal of nul is, en v_max vergeleken met de gemiddelde snelheid.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een trillende massa heeft op een moment de maximale snelheid.<br><b>Welke gereduceerde fasen kan de massa dan hebben?</b>', o1: ['0 of 0,5', '0,25 of 0,75', 'Alleen 0', 'Alleen 0,5'], a1: 0,
      o2: ['De snelheid is maximaal in de evenwichtsstand, omhoog (0) of omlaag (0,5)', 'De snelheid is maximaal in de uiterste standen, boven (0,25) of onder (0,75)', 'De massa gaat alleen bij de start het snelst, daarna wordt <i>v</i> kleiner'], a2: 0, uitleg: 'Evenwichtsstand omhoog: φ<sub>r</sub> = 0; evenwichtsstand omlaag: φ<sub>r</sub> = 0,5.' },
    { id: 'u02', type: 'twee', v: 'Een massa trilt aan een veer. De amplitude wordt twee keer zo groot (dezelfde massa en veer).<br><b>Wat gebeurt er met de maximale snelheid?</b>', o1: ['Die wordt twee keer zo groot', 'Die blijft gelijk', 'Die wordt vier keer zo groot'], a1: 0,
      o2: ['<i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i> en <i>T</i> verandert niet', 'De trillingstijd wordt ook twee keer zo groot', '<i>v</i><sub>max</sub> is evenredig met <i>A</i>²'], a2: 0, uitleg: '<i>T</i> hangt niet af van <i>A</i>; <i>v</i><sub>max</sub> is recht evenredig met <i>A</i>.' },
    { id: 'u03', type: 'twee', v: 'De gemiddelde snelheid tijdens een trilling is 4<i>A</i>/<i>T</i>.<br><b>Hoeveel keer zo groot is de maximale snelheid?</b>', o1: ['π/2 ≈ 1,57 keer', '2 keer', '4 keer', 'Even groot'], a1: 0,
      o2: ['(2π<i>A</i>/<i>T</i>) / (4<i>A</i>/<i>T</i>) = 2π/4 = π/2', 'De massa gaat op en neer, dus 2 keer', 'Er zijn 4 kwarten in een trilling'], a2: 0, uitleg: '<i>v</i><sub>max</sub>/<i>v</i><sub>gem</sub> = 2π/4 ≈ 1,57.' },
    { id: 'u04', type: 'twee', v: 'Een blokje hangt aan een veer. Je trekt het 3 cm omlaag en laat het op <i>t</i> = 0 s los.<br><b>Wat is de gereduceerde fase op <i>t</i> = 0 s?</b>', o1: ['0,75', '0', '0,25', '0,5'], a1: 0,
      o2: ['Het blokje start in het laagste punt; daar is de fase 0,75', 'Op <i>t</i> = 0 s begint de trilling, en elke trilling begint met fase 0', 'Het blokje gaat eerst omhoog, dus de fase is 0,25'], a2: 0,
      fb2: [null, 'Fase 0 betekent: in de evenwichtsstand, omhoog.', 'Fase 0,25 hoort bij het hoogste punt.'], uitleg: 'Fase 0 = evenwichtsstand, omhoog. Het laagste punt komt bij φ<sub>r</sub> = 0,75.' },
    { id: 'u05', type: 'twee', v: 'Een massa heeft fase 3,25 en een andere massa (zelfde trilling) fase 0,25.<br><b>Hebben ze dezelfde uitwijking?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De gereduceerde fase is in beide gevallen 0,25: allebei in het hoogste punt', 'Een grotere fase betekent een grotere uitwijking', 'De ene heeft meer trillingen gemaakt, dus een kleinere amplitude'], a2: 0, uitleg: 'De uitwijking hangt alleen af van de gereduceerde fase.' },
    { id: 'u06', type: 'twee', v: 'Je bepaalt de snelheid van een trillend blokje op het moment dat het door de evenwichtsstand gaat. Je doet het met een raaklijn in het (<i>u</i>,<i>t</i>)-diagram en met <i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i>. De trilling is gedempt.<br><b>Welke methode is het nauwkeurigst?</b>', o1: ['De raaklijn', 'De formule'], a1: 0,
      o2: ['De formule geldt alleen bij een constante amplitude; bij demping wordt de amplitude steeds kleiner', 'Een formule is altijd nauwkeuriger dan aflezen, want daarin zitten geen tekenfouten en geen meetfouten', 'De raaklijn gebruikt meer meetpunten dan de formule, want je trekt hem over een hele trillingstijd'], a2: 0, uitleg: 'De raaklijn meet de werkelijke helling; de formule veronderstelt een constante amplitude.' },
    { id: 'u07', type: 'twee', v: 'Een massa trilt aan een veer.<br><b>Waar is de resulterende kracht maximaal en waar de snelheid?</b>', o1: ['Kracht in de uiterste standen, snelheid in de evenwichtsstand', 'Allebei in de evenwichtsstand', 'Allebei in de uiterste standen', 'Kracht in de evenwichtsstand, snelheid in de uiterste standen'], a1: 0,
      o2: ['<i>F</i><sub>res</sub> = −<i>Cu</i> is het grootst bij de grootste uitwijking; daar keert de massa om en is <i>v</i> = 0', 'Waar de kracht groot is, gaat de massa het hardst: beide zijn maximaal bij de grootste uitwijking', 'In de evenwichtsstand werkt de grootste kracht, en in de uiterste standen is de snelheid het grootst'], a2: 0, uitleg: 'Grote kracht = grote versnelling, maar niet grote snelheid.' },
    { id: 'u08', a: 0, gen(H) {
        const k = H.kies([0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875]); const T = 2, tq = (1 + k) * T, A = 3;
        const fig = W.ut({ A, T, tmax: 6, tstap: 0.25, telke: 4, ystap: 0.5, yelke: 2, ymax: 4, ylab: 'u (cm)', punten: [[tq, A * Math.sin(PI2 * k), 'P']] });
        const goed = String(k).replace('.', ',');
        const fout = [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875].filter(x => x !== k && Math.abs(x - k) !== 0.5).sort(() => Math.random() - 0.5).slice(0, 2).concat([(k + 0.5) % 1]).map(x => String(x).replace('.', ','));
        return { mc: true, v: 'Hiernaast zie je het (<i>u</i>,<i>t</i>)-diagram van een trilling die op <i>t</i> = 0 vanuit de evenwichtsstand omhoog begint.<br><b>Wat is de gereduceerde fase in punt P?</b>', fig, o: [goed, ...fout],
          uitleg: `In P is <i>t</i> = ${H.f(tq, 3)} s en <i>T</i> = 2,0 s, dus φ = ${H.f(tq / T, 3)} en φ<sub>r</sub> = ${goed}. Controle: 0 = evenwicht omhoog, 0,25 = top, 0,5 = evenwicht omlaag, 0,75 = dal.` }; } },
    { id: 'u09', type: 'twee', v: 'Twee kerkklokken luiden met een verschillende frequentie. Soms klinken ze tegelijk.<br><b>Is de gereduceerde fase van beide klokken dan altijd hetzelfde?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Ze klinken tegelijk als ze allebei in een uiterste stand zijn; dat kan ook aan tegengestelde kanten (0,25 en 0,75)', 'Tegelijk klinken betekent dat ze op dat moment even ver in hun trilling zijn, en dan is de gereduceerde fase altijd gelijk', 'Klokken met een verschillende frequentie hebben nooit tegelijk een uiterste stand, dus ze kunnen ook niet samen klinken'], a2: 0, uitleg: 'De klepel slaat in beide uiterste standen; dat kan bij φ<sub>r</sub> = 0,25 of 0,75 zijn.' },
    { id: 'u10', type: 'twee', v: 'Een luidsprekerconus trilt met dezelfde amplitude, maar je maakt de frequentie drie keer zo groot.<br><b>Wat gebeurt er met de maximale snelheid?</b>', o1: ['Die wordt drie keer zo groot', 'Die wordt drie keer zo klein', 'Die blijft gelijk'], a1: 0,
      o2: ['<i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i> = 2π<i>Af</i>: recht evenredig met <i>f</i>', 'Bij een hogere frequentie heeft de conus minder tijd en gaat hij langzamer', 'De snelheid hangt alleen van de amplitude af'], a2: 0, uitleg: '<i>v</i><sub>max</sub> = 2π<i>Af</i>.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Blokje aan een veer (periode, v_max, fase en uitwijking), raaklijn in een (u,t)-diagram, horloge-onrust, schommelbeest en kerkklok.',
    templates: [
    { id: 'g-blokje', titel: 'Blokje aan een veer: uitwijking op een tijdstip', steun: ['b-gered', 'b-ufase'], mogNeg: true, gen(H) {
        const m = H.kies([50, 80, 100, 150, 200]), C = H.kies([5.0, 8.0, 10, 12, 15, 20]), A = H.n(2.0, 5.0, 2), t = H.n(0.8, 4.0, 2);
        const T = PI2 * Math.sqrt(m / 1000 / C), ph = t.v / T, pr = gered(ph), u = A.v * Math.sin(PI2 * pr);
        if (Math.abs(u) < 0.2 * A.v) return this.gen(H);
        return { tekst: `Een blokje van ${m} g hangt aan een veer met een veerconstante van ${H.f(C, 2)} N m⁻¹. Op <i>t</i> = 0 s gaat het blokje vanuit de evenwichtsstand omhoog, met een amplitude van ${A.t} cm.<br>Bereken de uitwijking op <i>t</i> = ${t.t} s. ${rad}`, antw: u / 100, dim: 'L', sig: 2, eenheid: 'cm',
          valk: [[A.v * Math.sin(PI2 * pr * Math.PI / 180) / 100, 'Je rekenmachine stond op graden.']],
          uitleg: H.uitw([`<i>m</i> = ${m} g, <i>C</i> = ${H.f(C, 2)} N m⁻¹`, `<i>A</i> = ${A.t} cm, <i>t</i> = ${t.t} s`], '<i>u</i>', [`<i>T</i> = 2π√(${H.f(m / 1000, 2)} / ${H.f(C, 2)}) = ${H.f(T, 3)} s`, `φ = ${t.t} / ${H.f(T, 3)} = ${H.f(ph, 3)} → φ<sub>r</sub> = ${H.f(pr, 3)}`, `<i>u</i> = ${A.t} × sin(2π × ${H.f(pr, 3)}) = ${H.f(u, 3)} cm`]) }; } },
    { id: 'g-blokjev', titel: 'Blokje aan een veer: maximale snelheid', steun: ['b-vmaxT'], gen(H) {
        const m = H.kies([50, 80, 100, 150, 200, 250]), C = H.n(5.0, 25, 2), A = H.n(2.0, 6.0, 2); const T = PI2 * Math.sqrt(m / 1000 / C.v), v = PI2 * A.v / 100 / T;
        return { tekst: `Een blokje van ${m} g hangt aan een veer met een veerconstante van ${C.t} N m⁻¹. Je trekt het blokje ${A.t} cm omlaag en laat het los.<br>Bereken de maximale snelheid waarmee het blokje trilt.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[PI2 * 2 * A.v / 100 / T, 'De amplitude is ' + A.t + ' cm (niet twee keer zoveel).'], [4 * A.v / 100 / T, 'Dat is de gemiddelde snelheid.']],
          uitleg: H.uitw([`<i>m</i> = ${m} g, <i>C</i> = ${C.t} N m⁻¹, <i>A</i> = ${A.t} cm`], '<i>v</i><sub>max</sub>', [`<i>T</i> = 2π√(${H.f(m / 1000, 2)} / ${C.t}) = ${H.f(T, 3)} s`, `<i>v</i><sub>max</sub> = 2π × ${H.f(A.v / 100, A.s)} / ${H.f(T, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-raak', titel: 'Snelheid met een raaklijn', steun: ['b-vmaxT'], gen(H) {
        const T = H.kies([1.0, 1.2, 1.6, 2.0]), A = H.kies([2, 3, 4]), demp = H.kies([0, 6, 8]), k = H.kies([0, 1]);
        const f = demp ? (t => A * Math.sin(PI2 * t / T) * Math.exp(-t / demp)) : W.sin(A, T), t0 = (k + 0.5) * T;
        const r = V.raak(f, t0, { x: [0, 3 * T], y: [-5, 5] }), v = Math.abs(r.v) / 100;
        const fig = V.diagram({ x: { min: 0, max: 3 * T, stap: 0.1, elke: 5, lab: 't (s)' }, y: { min: -5, max: 5, stap: 0.5, elke: 2, lab: 'u (cm)' }, lijnen: [V.kromme(f, 0, 3 * T, 400)], raak: r.seg });
        const [p1, p2] = r.seg;
        return { tekst: `Hiernaast zie je het (<i>u</i>,<i>t</i>)-diagram van een trillend blokje${demp ? ' (de trilling is licht gedempt)' : ''}. Op <i>t</i> = ${H.f(t0, 2)} s gaat het blokje door de evenwichtsstand; daar is de raaklijn getekend.<br>Bepaal de snelheid van het blokje op dat moment (de grootte).`, fig, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.08,
          valk: [[Math.abs(r.v), 'De uitwijking staat in cm: reken om naar m.']],
          uitleg: H.uitw(['(<i>u</i>,<i>t</i>)-diagram met raaklijn'], '<i>v</i>', [`Twee punten op de raaklijn: (${H.f(p1[0], 2)} s; ${H.f(p1[1], 2)} cm) en (${H.f(p2[0], 2)} s; ${H.f(p2[1], 2)} cm)`, `helling = Δ<i>u</i>/Δ<i>t</i> = ${H.f(p2[1] - p1[1], 2)} / ${H.f(p2[0] - p1[0], 2)} = ${H.f(r.v, 2)} cm s⁻¹`, `<i>v</i> = ${H.f(Math.abs(r.v), 2)} cm s⁻¹ = ${H.f(v, 2)} m s⁻¹`, '<span class="let">Aflezen: je antwoord mag 8% afwijken.</span>']) }; } },
    { id: 'g-faseaf', titel: 'Gereduceerde fase uit een diagram', steun: ['b-gered'], gen(H) {
        const T = H.kies([0.8, 1.2, 1.6]), f0 = H.kies([0.25, 0.5, 0.75]), A = 3, tq = H.kies([2.0, 2.4, 3.0, 3.2, 3.6, 4.0]);
        const pr = gered(tq / T + f0);
        if (pr < 0.03 || pr > 0.97) return this.gen(H);
        const fig = W.ut({ A, T, f0, tmax: 4.8, tstap: 0.2, telke: 5, ystap: 0.5, yelke: 2, ymax: 4, ylab: 'u (cm)' });
        return { tekst: `Hiernaast zie je het (<i>u</i>,<i>t</i>)-diagram van een trilling. De trilling begint <b>niet</b> bij fase 0.<br>Bepaal de gereduceerde fase op <i>t</i> = ${H.f(tq, 2)} s.`, fig, antw: pr, dim: '-', sig: 2, marge: 0.05,
          valk: [[gered(tq / T), 'De trilling begint niet bij fase 0: tel de beginfase erbij op.']],
          uitleg: H.uitw(['(<i>u</i>,<i>t</i>)-diagram'], `φ<sub>r</sub> op <i>t</i> = ${H.f(tq, 2)} s`, [`Beginfase: op <i>t</i> = 0 is de trilling ${f0 === 0.25 ? 'in het hoogste punt' : f0 === 0.5 ? 'in de evenwichtsstand op weg naar beneden' : 'in het laagste punt'} → φ(0) = ${String(f0).replace('.', ',')}`, `<i>T</i> = ${H.f(T, 2)} s (aflezen over meerdere trillingen)`, `φ = ${String(f0).replace('.', ',')} + ${H.f(tq, 2)} / ${H.f(T, 2)} = ${H.f(f0 + tq / T, 3)}`, `φ<sub>r</sub> = ${H.f(pr, 2)}`]) }; } },
    { id: 'g-onrust', titel: 'Onrust van een horloge', steun: ['b-vmax'], gen(H) {
        const m = H.n(1.5, 4.0, 2), f = H.kies([2.0, 2.5, 3.0, 4.0]), d = H.n(1.2, 2.0, 3); const kap = m.v / 1000 * (PI2 * f) ** 2, A = Math.PI * d.v / 100, v = PI2 * A / (1 / f);
        const welk = H.kies(['kappa', 'v']);
        if (welk === 'kappa') return { tekst: `In een mechanisch horloge zit een onrust: een wieltje met een spiraalveer dat heen en weer draait. Voor de trillingstijd geldt: <i>T</i> = 2π√(<i>m</i>/κ), met κ de veerconstante van de spiraalveer in N rad⁻¹.<br>De massa van het wieltje is ${m.t} g. Bereken hoe groot κ moet zijn voor een frequentie van ${H.f(f, 2)} Hz (in N rad⁻¹).`, antw: kap, dim: '-', sig: 2,
          valk: [[m.v * (PI2 * f) ** 2, 'Reken de massa om naar kg.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, m.s)} kg`, `<i>f</i> = ${H.f(f, 2)} Hz`, '<i>T</i> = 2π√(<i>m</i>/κ)'], 'κ', [`<i>T</i> = 1/<i>f</i> = ${H.f(1 / f, 3)} s`, `κ = <i>m</i>(2π/<i>T</i>)² = ${H.f(m.v / 1000, m.s)} × (2π × ${H.f(f, 2)})² = ${H.f(kap, 3)} N rad⁻¹`]) };
        return { tekst: `De onrust van een horloge is een wieltje met een diameter van ${d.t} cm dat heen en weer draait met een frequentie van ${H.f(f, 2)} Hz. Het wieltje draait precies één keer rond tussen de twee uiterste standen. Beschouw de beweging van de rand als een harmonische trilling.<br>Bereken de maximale snelheid van de buitenkant van het wieltje.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[PI2 * 2 * A * f, 'Eén keer rond tussen de uiterste standen is 2<i>A</i>: de amplitude is een halve omtrek.'], [PI2 * (d.v / 200) * f, 'De amplitude is een halve omtrek (½π<i>d</i>), niet de straal.']],
          uitleg: H.uitw([`<i>d</i> = ${d.t} cm, <i>f</i> = ${H.f(f, 2)} Hz`, 'één keer rond tussen de uiterste standen'], '<i>v</i><sub>max</sub>', [`Omtrek = π<i>d</i> = ${H.f(Math.PI * d.v, 3)} cm = 2<i>A</i>`, `<i>A</i> = ½π<i>d</i> = ${H.f(A * 100, 3)} cm = ${H.f(A, 3)} m`, `<i>v</i><sub>max</sub> = 2π<i>A</i>/<i>T</i> = 2π × ${H.f(A, 3)} × ${H.f(f, 2)} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-schommel', titel: 'Schommelbeest', steun: ['b-vmaxT'], gen(H) {
        const m = H.kies([30, 40, 50]), amax = H.kies([1.0, 1.5, 2.0, 2.5, 3.0]), A = H.kies([15, 20, 25, 30]); const C = amax * m / 0.05;
        const fig = V.diagram({ w: 460, h: 320, x: { min: -5, max: 5, stap: 0.5, elke: 2, lab: 'u (cm)' }, y: { min: -3.5, max: 3.5, stap: 0.25, elke: 2, lab: 'a (m s⁻²)' }, lijnen: [[[-5, amax], [5, -amax]]] });
        const v = PI2 * A / 100 / (PI2 * Math.sqrt(m / C));
        return { tekst: `Een schommelbeest in een speeltuin staat op een stugge veer. Het zwaartepunt voert een harmonische trilling uit. In het diagram is de versnelling uitgezet tegen de uitwijking. De trillende massa is ${m} kg.<br>Het schommelbeest wordt ${A} cm uit zijn evenwichtsstand getrokken en losgelaten. Bepaal met welke snelheid het door de evenwichtsstand gaat.`, fig, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.05,
          valk: [[PI2 * A / Math.sqrt(m / C) / PI2, 'Reken de amplitude om naar m.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>A</i> = ${A} cm`, '(<i>a</i>,<i>u</i>)-diagram'], '<i>v</i><sub>max</sub>', [`Aflezen: bij <i>u</i> = 5,0 cm = 0,050 m is <i>a</i> = −${H.f(amax, 2)} m s⁻²`, `<i>F</i><sub>res</sub> = <i>ma</i> = −<i>Cu</i> → <i>C</i> = <i>m</i> × |<i>a</i>/<i>u</i>| = ${m} × ${H.f(amax, 2)} / 0,050 = ${H.f(C, 2)} N m⁻¹`, `<i>T</i> = 2π√(${m} / ${H.f(C, 2)}) = ${H.f(PI2 * Math.sqrt(m / C), 3)} s`, `<i>v</i><sub>max</sub> = 2π × ${H.f(A / 100, 2)} / ${H.f(PI2 * Math.sqrt(m / C), 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    /* VWO-EXTRA */
    { id: 'g-klok', titel: 'Lengte van een kerkklok', steun: ['b-tijd'], gen(H) {
        const T = H.kies([1.5, 2.0, 2.5, 3.0]), n = H.kies([3, 4, 5]); const tmax = n * T, l = 3 * G * (T / PI2) ** 2;
        const fig = W.ut({ A: 1, T, tmax, tstap: 0.5, telke: 2, ystap: 0.25, yelke: 2, ymax: 1.5, ylab: 'u (m)' });
        return { tekst: `Een kerkklok slingert heen en weer. Je kunt hem beschouwen als een lat die aan één kant bevestigd is. Voor zo’n fysische slinger geldt: <i>T</i> = 2π√(<i>l</i>/(3<i>g</i>)), met <i>l</i> de lengte van de lat. Hiernaast staat het plaats-tijddiagram van de klok.<br>Bepaal de lengte van de lat. Zoek <i>g</i> op in BiNaS tabel 7A.`, fig, antw: l, dim: 'L', sig: 2, eenheid: 'm', marge: 0.05,
          valk: [[G * (T / PI2) ** 2, 'Vergeet de factor 3 niet: <i>l</i> = 3<i>g</i>(<i>T</i>/2π)².'], [3 * G * (T / 2 / PI2) ** 2, 'Een hele trilling is van top tot top.']],
          uitleg: H.uitw(['(<i>u</i>,<i>t</i>)-diagram', '<i>T</i> = 2π√(<i>l</i>/(3<i>g</i>)), <i>g</i> = 9,81 m s⁻²'], '<i>l</i>', [`Aflezen: ${n} trillingen in ${H.f(tmax, 2)} s → <i>T</i> = ${H.f(T, 2)} s`, `<i>l</i> = 3<i>g</i>(<i>T</i>/2π)² = 3 × 9,81 × (${H.f(T, 2)} / 2π)² = ${H.f(l, 3)} m`]) }; } },
    { id: 'g-duikplank', titel: 'Duikplank', steun: ['b-vmaxT'], gen(H) {
        const m = H.int(45, 70), z = H.int(10, 20), mp = 10, zd = H.int(35, 55); const C = m * G / (z / 100), T = PI2 * Math.sqrt((m + mp) / C), A = (zd - z) / 100, v = PI2 * A / T;
        return { tekst: `Een meisje van ${m} kg staat stil op het uiteinde van een duikplank; de plank zakt daardoor ${z} cm door. De doorbuiging is recht evenredig met de kracht. Vlak voor de afsprong komt ze op de plank neer, waarbij de plank ${zd} cm doorzakt. Daarna trillen meisje en plank samen harmonisch. Gebruik voor de plank een trillende massa van ${mp} kg.<br>Bereken de maximale verticale snelheid die het meisje tijdens de afsprong krijgt.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[PI2 * (zd / 100) / T, 'De amplitude is de afstand tot de evenwichtsstand (met het meisje erop), niet de hele doorzakking.'], [PI2 * A / (PI2 * Math.sqrt(m / C)), 'Tel de massa van de plank mee.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, doorzakken ${z} cm in rust`, `doorzakken ${zd} cm bij de afzet`, `trillende plankmassa ${mp} kg`], '<i>v</i><sub>max</sub>', [`<i>C</i> = <i>mg</i>/<i>u</i> = ${m} × 9,81 / ${H.f(z / 100, 2)} = ${H.f(C, 3)} N m⁻¹`, `<i>T</i> = 2π√(${m + mp} / ${H.f(C, 3)}) = ${H.f(T, 3)} s`, `Evenwichtsstand: ${z} cm doorgezakt → <i>A</i> = ${zd} − ${z} = ${zd - z} cm`, `<i>v</i><sub>max</sub> = 2π × ${H.f(A, 2)} / ${H.f(T, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } }
    /* /VWO-EXTRA */
  ]}
  ]
};
W.schoon(window.OEFENSETS['v4h4-3']);
})();
