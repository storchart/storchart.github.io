/* Individueel oefenen – HAVO 4 · H5 Radioactiviteit · §5.4 Activiteit
   Bron: Polaris natuurkunde havo 4, blz. 162–167. Gebruikt window.H4H5 uit h4-h5-1.js.
   Nieuwe dimensie in oefenen.html: 'Act' (Bq, kBq, MBq, GBq).
   Op verzoek van Sjoerd: A = 0,693·N/t½ alleen in Rekenen – gevorderd, met de formule in de vraag. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5;
const EW = { jaar: 'jaar', dag: 'dagen', h: 'uur', min: 'minuten', s: 'seconden' };
const BQ = { Bq: 1, kBq: 1e3, MBq: 1e6, GBq: 1e9 };
const TS = K.TS;
/* activiteit netjes in een passende eenheid */
const aEh = A => A >= 1e9 ? 'GBq' : A >= 1e6 ? 'MBq' : A >= 1e3 ? 'kBq' : 'Bq';
const TH = [['I-131', 8.0, 'dag', 2], ['Tc-99m', 6.0, 'h', 2], ['Na-24', 15, 'h', 2], ['Ra-223', 11, 'dag', 2], ['K-43', 22, 'h', 2], ['Co-60', 5.3, 'jaar', 2], ['P-32', 14, 'dag', 2], ['Ir-192', 74, 'dag', 2], ['Au-198', 2.7, 'dag', 2], ['Rn-222', 3.8, 'dag', 2], ['Po-210', 138, 'dag', 3], ['Mo-99', 66, 'h', 2]];

window.OEFENSETS['h4h5-4'] = {
  titel: '§5.4 Activiteit',
  boek: 'Polaris havo 4, §5.4 (blz. 162–163)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Activiteit en becquerel, A = A₀·(½)ⁿ, gemiddelde activiteit en de activiteit uit de raaklijn.',
    items: [
    { id: 't01', v: 'Wat is de activiteit van een radioactieve stof?', o: ['Het aantal kernen dat per seconde vervalt', 'Het aantal radioactieve kernen', 'De energie van de straling per seconde', 'De tijd waarin de helft vervalt'], a: 0, fb: [null, 'Dat is <i>N</i>.', 'Dat is vermogen.', 'Dat is de halveringstijd.'], uitleg: 'Activiteit = aantal vervallende kernen per seconde.' },
    { id: 't02', v: 'Wat is de eenheid van activiteit?', o: ['becquerel (Bq)', 'sievert (Sv)', 'gray (Gy)', 'hertz (Hz)'], a: 0, uitleg: '1 Bq = 1 vervallende kern per seconde.' },
    { id: 't03', v: 'Hoeveel Bq is 25 kBq?', o: ['25 000 Bq', '2500 Bq', '0,025 Bq', '25·10⁶ Bq'], a: 0, uitleg: 'k = 10³: 25 kBq = 2,5·10⁴ Bq.' },
    { id: 't04', v: 'Waarom neemt de activiteit van een radioactieve stof af in de tijd?', o: ['Er zijn steeds minder radioactieve kernen over', 'De kernen worden zwaarder en vervallen langzamer', 'De halveringstijd wordt in de loop van de tijd groter', 'De straling wordt tegengehouden'], a: 0, uitleg: 'Minder kernen → minder vervallen per seconde.' },
    { id: 't05', v: 'Welke formule geeft de activiteit na <i>n</i> halveringstijden?', o: ['<i>A</i> = <i>A</i>₀·(½)ⁿ', '<i>A</i> = <i>A</i>₀ − ½<i>n</i>', '<i>A</i> = <i>A</i>₀/<i>n</i>', '<i>A</i> = −Δ<i>N</i>/Δ<i>t</i> · (½)ⁿ'], a: 0, uitleg: 'Zelfde vorm als <i>N</i> = <i>N</i>₀·(½)ⁿ.' },
    { id: 't06', v: 'Waarvan hangt de activiteit van een radioactieve stof af?', o: ['Van het aantal radioactieve kernen én van de halveringstijd', 'Alleen van het aantal radioactieve kernen in de stof', 'Alleen van de halveringstijd', 'Van de soort straling en de temperatuur van de stof'], a: 0, uitleg: 'Meer kernen → grotere activiteit; grotere halveringstijd → kleinere activiteit.' },
    { id: 't07', v: 'Twee stoffen met evenveel kernen. Stof P heeft een veel grotere halveringstijd dan stof Q. <b>Welke heeft de grootste activiteit?</b>', o: ['Q', 'P', 'Even groot'], a: 0, fb: [null, 'Bij een grote halveringstijd vervallen er per seconde maar weinig kernen.', 'De halveringstijd maakt verschil.'], uitleg: 'Kleine halveringstijd → snel verval → grote activiteit.' },
    { id: 't08', v: 'Welke formule geeft de gemiddelde activiteit?', o: ['<i>A</i><sub>gem</sub> = −Δ<i>N</i>/Δ<i>t</i>', '<i>A</i><sub>gem</sub> = Δ<i>t</i>/Δ<i>N</i>', '<i>A</i><sub>gem</sub> = <i>N</i>·<i>t</i>', '<i>A</i><sub>gem</sub> = <i>N</i>₀/2'], a: 0, uitleg: 'Aantal vervallen kernen gedeeld door de tijd.' },
    { id: 't09', v: 'Waarom staat er een minteken in <i>A</i><sub>gem</sub> = −Δ<i>N</i>/Δ<i>t</i>?', o: ['Het aantal kernen neemt af, dus Δ<i>N</i> is negatief', 'De activiteit van een bron is altijd negatief', 'De tijd loopt terug', 'De β-deeltjes die vrijkomen zijn negatief geladen'], a: 0, uitleg: 'Δ<i>N</i> < 0; met het minteken wordt de activiteit positief.' },
    { id: 't10', v: 'In welke eenheid vul je Δ<i>t</i> in bij <i>A</i><sub>gem</sub> = −Δ<i>N</i>/Δ<i>t</i> om de activiteit in Bq te krijgen?', o: ['seconde', 'minuut', 'uur', 'dag'], a: 0, uitleg: 'Bq = per seconde: reken de tijd om naar seconden.' },
    { id: 't11', v: 'Hoe bepaal je de activiteit op één tijdstip uit een (<i>N</i>,<i>t</i>)-diagram?', o: ['Teken de raaklijn in dat punt; de activiteit is −(helling)', 'Lees <i>N</i> af op dat tijdstip en deel die waarde door <i>t</i>', 'Lees de halveringstijd af', 'Bepaal de oppervlakte onder de grafiek tot dat tijdstip'], a: 0, fb: [null, 'Dat geeft niet de verandering.', 'Daarmee heb je de activiteit nog niet.', 'Dat is hier niet zinvol.'], uitleg: '<i>A</i> = −(Δ<i>N</i>/Δ<i>t</i>)<sub>raaklijn</sub> (voorbeeld 5).' },
    { id: 't12', v: 'In een (<i>N</i>,<i>t</i>)-diagram is de kromme in het begin steil en later vlakker. <b>Wat betekent dat voor de activiteit?</b>', o: ['De activiteit is in het begin groot en neemt af', 'De activiteit is in het begin klein en neemt toe', 'De activiteit is constant', 'De activiteit is nul aan het eind'], a: 0, uitleg: 'Steile raaklijn = grote activiteit.' },
    { id: 't13', v: 'Na één halveringstijd is het aantal kernen gehalveerd. <b>Wat is er dan met de activiteit gebeurd?</b>', o: ['Die is ook gehalveerd', 'Die is gelijk gebleven', 'Die is verdubbeld', 'Die is een kwart geworden'], a: 0, uitleg: 'Figuur 5.12 en 5.13: na 16 s zijn <i>N</i> én <i>A</i> gehalveerd.' },
    { id: 't14', v: 'Wat betekent <i>A</i>₀ in <i>A</i> = <i>A</i>₀·(½)ⁿ?', o: ['De activiteit op <i>t</i> = 0 s (of 100%)', 'De activiteit na één halveringstijd', 'Het aantal kernen op <i>t</i> = 0', 'De halveringstijd'], a: 0, uitleg: '<i>A</i>₀: beginactiviteit.' },
    { id: 't15', v: 'Een (<i>A</i>,<i>t</i>)-diagram en een (<i>N</i>,<i>t</i>)-diagram van dezelfde stof. <b>Wat geldt voor de vorm?</b>', o: ['Dezelfde vorm (allebei een vervalkromme met dezelfde halveringstijd)', 'Een omgekeerde vorm (het (<i>A</i>,<i>t</i>)-diagram stijgt als <i>N</i> daalt)', 'Het (<i>A</i>,<i>t</i>)-diagram is een rechte lijn', 'Dezelfde vorm, maar <i>A</i> heeft een twee keer zo kleine halveringstijd'], a: 0, uitleg: 'De activiteit is evenredig met het aantal kernen.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'A = A₀·(½)ⁿ, A_gem = −ΔN/Δt, aantal vervallen kernen en de halveringstijd uit een (A,t)-diagram.',
    templates: [
    { id: 'b-A', titel: 'Activiteit na een aantal halveringstijden', gen(H) {
        const [nm, th, e, s] = H.kies(TH), n = H.int(1, 5), A0 = H.kies([[H.int(2, 16) * 10, 'kBq'], [H.int(2, 16) * 5, 'MBq'], [H.int(4, 20) * 100, 'Bq']]), t = n * th;
        const A = A0[0] * BQ[A0[1]] / 2 ** n, eh = H.kies(['Bq', A0[1]]);
        return { tekst: `Een bron met ${nm} heeft een activiteit van ${A0[0]} ${A0[1]}. De halveringstijd van ${nm} is ${H.f(th, s)} ${EW[e]}.<br>Bereken de activiteit na ${K.g(t)} ${EW[e]}.`, antw: A, dim: 'Act', sig: 2, eenheid: eh,
          valk: [[A0[0] * BQ[A0[1]] - A, 'Dat is hoeveel de activiteit is afgenomen.'], [A0[0] * BQ[A0[1]] / (2 * n), 'Je hebt gedeeld door 2<i>n</i> in plaats van <i>n</i> keer te halveren.']],
          uitleg: H.uitw([`<i>A</i>₀ = ${A0[0]} ${A0[1]}`, `<i>t</i>½ = ${H.f(th, s)} ${EW[e]}, <i>t</i> = ${K.g(t)} ${EW[e]}`], '<i>A</i>', [`<i>n</i> = <i>t</i>/<i>t</i>½ = ${n}`, `<i>A</i> = <i>A</i>₀·(½)ⁿ = ${A0[0]} × (½)${K.sup(n)} = ${H.f(A0[0] / 2 ** n, 3)} ${A0[1]}`]) }; } },
    { id: 'b-Agem', titel: 'Gemiddelde activiteit', gen(H) {
        const dN = H.n(1.0, 9.9, 2), ex = H.int(5, 12), dt = H.kies([[H.int(2, 30), 'min'], [H.int(2, 24), 'h'], [H.int(2, 30), 's'], [H.int(2, 10), 'dag']]);
        const N = dN.v * 10 ** ex, T = dt[0] * TS[dt[1]], A = N / T;
        return { tekst: `In ${dt[0]} ${EW[dt[1]] === 'seconden' ? 's' : EW[dt[1]]} vervallen er ${dN.t}·10${K.sup(ex)} kernen van een radioactieve stof.<br>Bereken de gemiddelde activiteit in die tijd.`, antw: A, dim: 'Act', sig: 2, eenheid: H.kies(['Bq', aEh(A)]),
          valk: dt[1] !== 's' ? [[N / dt[0], 'Reken de tijd eerst om naar seconden.']] : [],
          uitleg: H.uitw([`Δ<i>N</i> = −${dN.t}·10${K.sup(ex)}`, `Δ<i>t</i> = ${dt[0]} ${dt[1]} = ${H.f(T, 3)} s`], '<i>A</i><sub>gem</sub>', [`<i>A</i><sub>gem</sub> = −Δ<i>N</i>/Δ<i>t</i> = ${dN.t}·10${K.sup(ex)} / ${H.f(T, 3)} = ${H.f(A, 3)} Bq`]) }; } },
    { id: 'b-dN', titel: 'Hoeveel kernen vervallen er?', gen(H) {
        const A = H.kies([[H.int(2, 90), 'Bq'], [H.int(2, 90), 'kBq'], [H.int(2, 50), 'MBq']]), dt = H.kies([[H.int(2, 30), 'min'], [H.int(2, 24), 'h'], [H.int(2, 10), 'dag'], [1, 'jaar']]);
        const Ab = A[0] * BQ[A[1]], T = dt[0] * TS[dt[1]], N = Ab * T;
        return { tekst: `De gemiddelde activiteit van een bron is ${A[0]} ${A[1]}.<br>Bereken hoeveel kernen er in ${dt[0] === 1 && dt[1] === 'jaar' ? '1,0 jaar' : dt[0] + ' ' + EW[dt[1]]} vervallen.`, antw: N, dim: '-', sig: 2,
          valk: [[A[0] * T, 'Reken de activiteit eerst om naar Bq.'], [Ab * dt[0], 'Reken de tijd eerst om naar seconden.']],
          uitleg: H.uitw([`<i>A</i><sub>gem</sub> = ${A[0]} ${A[1]}${A[1] === 'Bq' ? '' : ' = ' + H.f(Ab, 2) + ' Bq'}`, `Δ<i>t</i> = ${dt[0] === 1 && dt[1] === 'jaar' ? '1,0 jaar' : dt[0] + ' ' + EW[dt[1]]} = ${H.f(T, 3)} s`], 'aantal vervallen kernen', [`<i>A</i><sub>gem</sub> = −Δ<i>N</i>/Δ<i>t</i> → Δ<i>N</i> = −<i>A</i><sub>gem</sub>·Δ<i>t</i>`, `Δ<i>N</i> = −${H.f(Ab, 2)} × ${H.f(T, 3)} = −${H.f(N, 3)}: er vervallen ${H.f(N, 3)} kernen`]) }; } },
    { id: 'b-tA', titel: 'Wanneer is de activiteit gedaald tot …?', gen(H) {
        const [nm, th, e, s] = H.kies(TH), n = H.int(1, 5), A0 = H.int(2, 16) * 10, A = A0 / 2 ** n;
        return { tekst: `De activiteit van een hoeveelheid ${nm} is ${A0} kBq. De halveringstijd is ${H.f(th, s)} ${EW[e]}.<br>Bereken na hoeveel tijd de activiteit is gedaald tot ${H.f(A, 3)} kBq.`, antw: n * th * TS[e], dim: 't', sig: s, eenheid: e,
          valk: [[th / n * TS[e], 'Vermenigvuldig de halveringstijd met het aantal halveringstijden.']],
          uitleg: H.uitw([`<i>A</i>₀ = ${A0} kBq, <i>A</i> = ${H.f(A, 3)} kBq`, `<i>t</i>½ = ${H.f(th, s)} ${EW[e]}`], '<i>t</i>', [`${H.f(A, 3)} / ${A0} = ${H.f(1 / 2 ** n, 4)} = (½)ⁿ → <i>n</i> = ${n}`, `<i>t</i> = ${n} × ${H.f(th, s)} = ${K.g(n * th)} ${EW[e]}`]) }; } },
    { id: 'b-aflezen', titel: 'Halveringstijd uit een (A,t)-diagram', gen(H) {
        const e = H.kies(['h', 's', 'dag', 'min']), s = H.kies([1, 2, 4, 5, 10]), k = H.int(2, 5), th = k * s, A0 = H.kies([80, 100, 160]);
        const ymax = A0 === 160 ? 180 : 100, ys = A0 === 160 ? 10 : 5;
        const fig = K.kromme(H, { y0: A0, xh: th, x: { max: 20 * s, stap: s, lab: 'tijd (' + (e === 'h' ? 'uur' : e) + ')', elke: 5 }, y: { max: ymax, stap: ys, lab: 'A (kBq)', elke: A0 === 160 ? 2 : 4 } });
        return { tekst: 'Het diagram toont de activiteit van een radioactieve bron tegen de tijd.<br>Bepaal de halveringstijd.', fig, antw: th * TS[e], dim: 't', sig: 2, eenheid: e, marge: 0.05,
          uitleg: H.uitw([`<i>A</i>₀ = ${A0} kBq`], '<i>t</i>½', [`Lees af wanneer <i>A</i> = ${A0 / 2} kBq: <i>t</i> = ${th} ${EW[e]}`, '<span class="let">Aflezen: je antwoord mag 5% afwijken.</span>']) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Activiteit, halveringstijd en aantal kernen; gemiddelde activiteit tegenover activiteit op één moment.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een stof met een heel grote halveringstijd (bijv. U-238, 4,5·10⁹ jaar).<br><b>Hoe verandert de activiteit tijdens een meting van een dag?</b>', o1: ['Vrijwel niet', 'Die halveert', 'Die wordt nul'], a1: 0,
      o2: ['Een dag is verwaarloosbaar kort vergeleken met de halveringstijd: het aantal kernen verandert nauwelijks', 'Een grote halveringstijd betekent dat er veel kernen per seconde vervallen, dus de activiteit daalt snel', 'Een radioactieve stof vervalt altijd binnen een dag', 'De activiteit hangt alleen af van de soort straling en niet van het aantal kernen dat er nog over is'], a2: 0,
      fb1: [null, 'Dan zou de halveringstijd een dag zijn.', 'Nee.'], fb2: [null, 'Juist een kleine activiteit.', 'Nee.', 'Juist wel.'], uitleg: 'Daarom meet je bij bijvoorbeeld radium-226 (1600 jaar) een constante activiteit.' },
    { id: 'u02', type: 'twee', v: 'Twee preparaten bevatten evenveel kernen: één met <i>t</i>½ = 6 uur, één met <i>t</i>½ = 30 jaar.<br><b>Welk preparaat zendt nu de meeste straling uit?</b>', o1: ['Het preparaat met <i>t</i>½ = 6 uur', 'Het preparaat met <i>t</i>½ = 30 jaar', 'Ze zenden evenveel straling uit'], a1: 0,
      o2: ['Bij een kleine halveringstijd vervallen er per seconde veel meer kernen', 'Bij een grote halveringstijd zendt de stof veel langer straling uit', 'Evenveel kernen geeft evenveel verval per seconde en evenveel straling', 'Langlevend afval is altijd gevaarlijker'], a2: 0,
      fb1: [null, 'Bij 30 jaar vervalt er per seconde maar een heel klein deel.', 'De halveringstijd maakt verschil.'], fb2: [null, 'Andersom.', 'Nee: de halveringstijd telt mee.', 'Nu niet; het blijft wel veel langer radioactief.'], uitleg: 'Bij gelijk aantal kernen geeft de kleinste halveringstijd de grootste activiteit (opgave 50). Het preparaat met 30 jaar blijft wel veel langer actief.' },
    { id: 'u03', type: 'twee', v: 'Een rookmelder met americium-241 (<i>t</i>½ = 432 jaar) moet na tien jaar vervangen worden.<br><b>Komt dat doordat het americium dan op is?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Tien jaar is veel korter dan 432 jaar: de activiteit is nauwelijks afgenomen', 'Na tien jaar is meer dan de helft van de kernen vervallen en is er te weinig over', 'Americium vervalt in tien jaar volledig', 'Bij kleine hoeveelheden wordt de halveringstijd na verloop van tijd steeds korter'], a2: 0,
      fb1: [null, 'Reken: hoeveel halveringstijden is tien jaar?'], fb2: [null, 'Veel minder dan één halveringstijd.', 'Nee.', 'De halveringstijd is constant.'], uitleg: 'De reden ligt elders (bijvoorbeeld slijtage van de elektronica of vuil in het kamertje).' },
    { id: 'u04', type: 'twee', v: 'Na-24: de gemiddelde activiteit in de eerste 25 uur vergeleken met de activiteit op <i>t</i> = 25 h.<br><b>Welke is groter?</b>', o1: ['De gemiddelde activiteit in de eerste 25 uur', 'De activiteit op het tijdstip <i>t</i> = 25 h', 'Ze zijn precies aan elkaar gelijk'], a1: 0,
      o2: ['In het begin is de activiteit groter; het gemiddelde ligt daarom hoger dan de waarde aan het eind', 'Er vervallen steeds meer kernen, dus de activiteit neemt toe en is aan het eind groter dan gemiddeld', 'De activiteit hangt alleen af van de halveringstijd, en die is constant; dus is de activiteit dat ook', 'Op <i>t</i> = 25 h zijn er meer kernen'], a2: 0,
      fb1: [null, 'De activiteit neemt af.', 'De activiteit verandert.'], fb2: [null, 'Ze neemt af.', 'Nee.', 'Er zijn er minder.'], uitleg: 'De activiteit daalt; het gemiddelde van 0 tot 25 h is groter dan de eindwaarde.' },
    { id: 'u05', type: 'twee', v: 'Een (<i>N</i>,<i>t</i>)-diagram en een (<i>A</i>,<i>t</i>)-diagram van dezelfde stof.<br><b>Hebben ze dezelfde vorm?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De activiteit is evenredig met het aantal kernen: halveert <i>N</i>, dan halveert <i>A</i>', 'Het (<i>A</i>,<i>t</i>)-diagram geeft de helling van het (<i>N</i>,<i>t</i>)-diagram, dus het is een rechte lijn', 'Als het aantal kernen afneemt, neemt het aantal dat vervallen is juist toe, dus <i>A</i> stijgt', 'Activiteit hangt alleen van de halveringstijd af'], a2: 0,
      fb1: [null, 'Vergelijk figuur 5.12 en 5.13.'], fb2: [null, 'De helling van een vervalkromme is zelf ook een vervalkromme.', 'Andersom.', 'Ook van het aantal kernen.'], uitleg: 'Beide halveren in dezelfde tijd (opgave 55).' },
    { id: 'u06', type: 'twee', v: 'Een iridium-192-bron (<i>t</i>½ = 74 dagen) wordt na 74 dagen opnieuw voor dezelfde bestraling gebruikt.<br><b>Hoe lang moet de behandeling dan duren?</b>', o1: ['Twee keer zo lang', 'Even lang als eerst', 'Half zo lang'], a1: 0,
      o2: ['De activiteit is gehalveerd: per seconde vervallen half zoveel kernen, dus de tijd moet verdubbelen', 'De bron is na één halveringstijd nog even sterk, want de halveringstijd van iridium-192 is constant', 'Een zwakkere bron geeft minder schade aan gezond weefsel, dus kan de behandeling twee keer zo kort', 'Er zijn meer kernen bij gekomen'], a2: 0,
      fb1: [null, 'Na één halveringstijd is de activiteit gehalveerd.', 'Andersom.'], fb2: [null, 'Nee.', 'Nee.', 'Nee.'], uitleg: 'Zelfde aantal vervallen kernen nodig: Δ<i>N</i> = <i>A</i><sub>gem</sub>·Δ<i>t</i>. Halve <i>A</i> → dubbele Δ<i>t</i>.' },
    { id: 'u07', type: 'twee', v: 'Je bepaalt de activiteit van technetium-100 op <i>t</i> = 27 s met de raaklijn in het (<i>N</i>,<i>t</i>)-diagram.<br><b>Waarom gebruik je een raaklijn en niet <i>N</i>/<i>t</i>?</b>', o1: ['De activiteit is de snelheid waarmee <i>N</i> afneemt op dat moment', '<i>N</i>/<i>t</i> geeft hetzelfde, maar is lastiger af te lezen'], a1: 0,
      o2: ['De helling van de raaklijn geeft Δ<i>N</i>/Δ<i>t</i> op dat ene tijdstip', '<i>N</i>/<i>t</i> is het aantal kernen dat tot dan is vervallen', 'De raaklijn snijdt de tijdas precies bij de halveringstijd', 'De raaklijn is gemakkelijker af te lezen'], a2: 0,
      fb1: [null, '<i>N</i>/<i>t</i> zegt niets over hoe snel <i>N</i> verandert.'], fb2: [null, 'Nee: <i>N</i> is het aantal dat er nog is.', 'Nee.', 'Daar gaat het niet om.'], uitleg: '<i>A</i> = −(Δ<i>N</i>/Δ<i>t</i>)<sub>raaklijn</sub>: de steilheid van de kromme.' },
    { id: 'u08', type: 'twee', v: 'Radioactief afval bevat isotopen met korte en met lange halveringstijden.<br><b>Welke zijn in de eerste jaren verantwoordelijk voor de meeste straling (bij evenveel kernen)?</b>', o1: ['De isotopen met een korte halveringstijd', 'De isotopen met een lange halveringstijd'], a1: 0,
      o2: ['Kleine halveringstijd → veel kernen per seconde vervallen → grote activiteit', 'Lange halveringstijd → de straling duurt langer en is dus sterker', 'De halveringstijd zegt niets over de straling', 'Kortlevende isotopen zenden geen straling uit'], a2: 0,
      fb1: [null, 'Langer betekent niet sterker.'], fb2: [null, 'Langer, maar zwakker.', 'Wel.', 'Wel.'], uitleg: 'Opgave 50: bij gelijk aantal kernen geeft afval met een korte halveringstijd de meeste straling.' },
    { id: 'u09', v: 'Een arts wil dat een tracer na 3 uur nog een bepaalde activiteit heeft. Hij kan kiezen uit isotopen met <i>t</i>½ = 0,6 h, 6 h en 60 h. <b>Welke heeft de kleinste hoeveelheid kernen nodig?</b>', o: ['6 h', '0,6 h', '60 h'], a: 0, fb: [null, 'Die is na 3 uur bijna helemaal vervallen: je moet heel veel geven.', 'Die heeft per kern een heel kleine activiteit: je moet veel kernen geven.'], uitleg: 'Te korte halveringstijd: alles al vervallen. Te lange: per kern weinig activiteit. Daartussenin is het gunstigst (toets: Tc-99m, 6 uur).' },
    { id: 'u10', v: 'Een bron heeft nu 40 kBq. <b>Wat is de activiteit na drie halveringstijden?</b>', o: ['5,0 kBq', '13 kBq', '10 kBq', '0 kBq'], a: 0, fb: [null, 'Je hebt door 3 gedeeld.', 'Dat is na twee halveringstijden.', 'Er blijft altijd wat over.'], uitleg: '40 → 20 → 10 → 5,0 kBq.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Activiteit met een raaklijn, gemiddelde activiteit uit een diagram, massa uit de activiteit, A = 0,693·N/t½.',
    templates: [
    { id: 'g-raak', titel: 'Activiteit met de raaklijn (voorbeeld 5)', steun: ['b-Agem'], gen(H) {
        const e = H.kies(['s', 'min', 'h']), ex = H.int(4, 9), s = H.kies([2, 4, 5]), k = H.int(2, 4), th = k * s, t0 = H.kies([1, 2, 3]) * s * Math.ceil(k / 2);
        const o = { y0: 36, xh: th, raak: t0, x: { max: Math.ceil((t0 + th / Math.LN2) / (5 * s) + 0.2) * 5 * s, stap: s, lab: 'tijd (' + (e === 'h' ? 'uur' : e) + ')', elke: 5 }, y: { max: 40, stap: 2, lab: 'N (×10' + K.sup(ex) + ')', elke: 4 } };
        const fig = K.kromme(H, o), r = o.r, A = -r.s * 10 ** ex / TS[e];
        return { tekst: `Het diagram toont de vervalkromme van een radioactieve isotoop. De raaklijn op <i>t</i> = ${t0} ${e === 'h' ? 'uur' : e} is al getekend.<br>Bepaal de activiteit op dat tijdstip.`, fig, antw: A, dim: 'Act', sig: 2, eenheid: H.kies(['Bq', aEh(A)]), marge: 0.1,
          valk: e !== 's' ? [[-r.s * 10 ** ex, 'Reken de tijd om naar seconden: Bq is per seconde.']] : [],
          uitleg: H.uitw(['vervalkromme met raaklijn op <i>t</i> = ' + t0 + ' ' + e], '<i>A</i> op <i>t</i> = ' + t0 + ' ' + e, [`Twee punten op de raaklijn: (${H.f(r.ts, 2)} ; ${H.f(r.Ns, 2)}) en (${H.f(r.t1, 2)} ; 0)`, `Δ<i>N</i> = −${H.f(r.Ns, 2)}·10${K.sup(ex)}, Δ<i>t</i> = ${H.f(r.t1 - r.ts, 2)} ${e} = ${H.f((r.t1 - r.ts) * TS[e], 2)} s`, `<i>A</i> = −Δ<i>N</i>/Δ<i>t</i> = ${H.f(r.Ns * 10 ** ex, 2)} / ${H.f((r.t1 - r.ts) * TS[e], 2)} = ${H.f(A, 2)} Bq`, '<span class="let">Aflezen: je antwoord mag 10% afwijken.</span>']) }; } },
    { id: 'g-gemgraf', titel: 'Gemiddelde activiteit uit een (N,t)-diagram', steun: ['b-Agem'], gen(H) {
        const e = H.kies(['s', 'min', 'h']), ex = H.int(4, 9), s = H.kies([2, 4, 5, 10]), k = H.int(2, 4), th = k * s, n = H.kies([1, 2]), N0 = 40;
        const fig = K.kromme(H, { y0: N0, xh: th, x: { max: 20 * s, stap: s, lab: 'tijd (' + (e === 'h' ? 'uur' : e) + ')', elke: 5 }, y: { max: 40, stap: 2, lab: 'N (×10' + K.sup(ex) + ')', elke: 4 } });
        const T = n * th, dN = N0 - N0 / 2 ** n, A = dN * 10 ** ex / (T * TS[e]);
        return { tekst: `Het diagram toont het aantal kernen van een radioactieve isotoop tegen de tijd.<br>Bepaal de gemiddelde activiteit in de eerste ${T} ${e === 'h' ? 'uur' : e}.`, fig, antw: A, dim: 'Act', sig: 2, eenheid: H.kies(['Bq', aEh(A)]), marge: 0.05,
          valk: [[N0 / 2 ** n * 10 ** ex / (T * TS[e]), 'Je hebt het aantal kernen op het eind genomen in plaats van het aantal dat vervallen is.']].concat(e !== 's' ? [[dN * 10 ** ex / T, 'Reken de tijd om naar seconden.']] : []),
          uitleg: H.uitw([`<i>t</i> = 0: <i>N</i> = ${N0}·10${K.sup(ex)}; <i>t</i> = ${T} ${e}: <i>N</i> = ${N0 / 2 ** n}·10${K.sup(ex)}`], '<i>A</i><sub>gem</sub>', [`Δ<i>N</i> = ${N0 / 2 ** n}·10${K.sup(ex)} − ${N0}·10${K.sup(ex)} = −${dN}·10${K.sup(ex)}`, `Δ<i>t</i> = ${T} ${e} = ${H.f(T * TS[e], 3)} s`, `<i>A</i><sub>gem</sub> = −Δ<i>N</i>/Δ<i>t</i> = ${H.f(dN * 10 ** ex, 2)} / ${H.f(T * TS[e], 3)} = ${H.f(A, 3)} Bq`, '<span class="let">Aflezen: je antwoord mag 5% afwijken.</span>']) }; } },
    { id: 'g-massa', titel: 'Massa van de vervallen stof (voorbeeld 4)', steun: ['b-dN'], gen(H) {
        const nm = H.kies(['Rn-222', 'Po-210', 'Ra-226', 'Sr-90', 'Cs-137', 'I-131', 'Co-60']), i = K.iso(nm), A = H.kies([[H.int(20, 90), 'Bq'], [H.int(2, 90), 'kBq'], [H.int(2, 20), 'MBq']]), dt = H.kies([[1, 'jaar', '1,0 jaar'], [H.int(2, 30), 'dag'], [H.int(2, 24), 'h']]);
        const Ab = A[0] * BQ[A[1]], T = dt[0] * TS[dt[1]], N = Ab * T, ma = i.m * K.U, m = N * ma, eh = m > 1e-9 ? 'mg' : 'g';
        return { tekst: `De gemiddelde activiteit van ${nm} in een monster is ${A[0]} ${A[1]}. De atoommassa van ${nm} is ${String(i.m.toFixed(3)).replace('.', ',')} u.<br>Bereken hoeveel ${eh === 'mg' ? 'milligram' : 'gram'} ${nm} er in ${dt[2] || dt[0] + ' ' + EW[dt[1]]} vervalt.`, antw: m, dim: 'm', sig: 2, eenheid: eh,
          valk: [[N * i.m * 1e-3, 'Je hebt met 1 u = 1 g gerekend.'], [Ab * dt[0] * ma, 'Reken de tijd eerst om naar seconden.']],
          uitleg: H.uitw([`<i>A</i><sub>gem</sub> = ${A[0]} ${A[1]} = ${H.f(Ab, 2)} Bq`, `Δ<i>t</i> = ${dt[2] || dt[0] + ' ' + dt[1]} = ${H.f(T, 3)} s`, `atoommassa = ${String(i.m.toFixed(3)).replace('.', ',')} u`], '<i>m</i>', [`Δ<i>N</i> = −<i>A</i><sub>gem</sub>·Δ<i>t</i> = −${H.f(Ab, 2)} × ${H.f(T, 3)} = −${H.f(N, 3)}`, `<i>m</i><sub>atoom</sub> = ${String(i.m.toFixed(3)).replace('.', ',')} × 1,66·10⁻²⁷ = ${H.f(ma, 3)} kg`, `<i>m</i> = ${H.f(N, 3)} × ${H.f(ma, 3)} = ${H.f(m, 3)} kg = ${H.f(m * (eh === 'mg' ? 1e6 : 1e3), 3)} ${eh}`]) }; } },
    { id: 'g-0693', titel: 'Activiteit uit het aantal kernen (A = 0,693·N/t½)', steun: ['b-dN'], gen(H) {
        const P = H.kies([
          { nm: 'Pu-239', m: 239.052, th: 2.41e4, the: 'jaar', ths: '2,41·10⁴ jaar', geg: () => { const g = H.n(100, 400, 4), z = H.int(80, 95); return { t: `Een hoeveelheid van ${g.t} g plutonium heeft een zuiverheid van ${z}% Pu-239.`, kg: g.v * 1e-3 * z / 100, st: `${z}% van ${g.t} g = ${H.f(g.v * z / 100, 4)} g` }; } },
          { nm: 'C-14', m: 14.003, th: 5730, the: 'jaar', ths: '5730 jaar', geg: () => { const M = H.int(2, 8) * 1000, f = H.kies([1, 1.2, 1.5]); return { t: `Een levende boom van ${M} kg bevat ${H.f(f, 2)}·10⁻¹⁰% C-14 (massapercentage).`, kg: M * f * 1e-12, st: `${H.f(f, 2)}·10⁻¹⁰% van ${M} kg = ${H.f(M * f * 1e-12, 2)} kg` }; } },
          { nm: 'Am-241', m: 241.057, th: 432, the: 'jaar', ths: '432 jaar', geg: () => { const u = H.n(0.10, 0.40, 2); return { t: `Een rookmelder bevat ${u.t} µg Am-241.`, kg: u.v * 1e-9, st: `${u.t} µg = ${H.f(u.v * 1e-9, 2)} kg` }; } },
          { nm: 'Ra-226', m: 226.025, th: 1600, the: 'jaar', ths: '1600 jaar', geg: () => { const u = H.n(1.0, 9.0, 2); return { t: `Een oude wijzerplaat bevat ${u.t} µg Ra-226.`, kg: u.v * 1e-9, st: `${u.t} µg = ${H.f(u.v * 1e-9, 2)} kg` }; } },
          { nm: 'Co-60', m: 59.934, th: 5.27, the: 'jaar', ths: '5,27 jaar', geg: () => { const u = H.n(1.0, 9.0, 2); return { t: `Een bestralingsbron bevat ${u.t} mg Co-60.`, kg: u.v * 1e-6, st: `${u.t} mg = ${H.f(u.v * 1e-6, 2)} kg` }; } }]);
        const g = P.geg(), ma = P.m * K.U, N = g.kg / ma, ths = P.th * TS[P.the], A = 0.693 * N / ths;
        return { tekst: `${g.t} De atoommassa van ${P.nm} is ${String(P.m).replace('.', ',')} u en de halveringstijd ${P.ths}.<br>Voor de activiteit geldt: <i>A</i> = 0,693·<i>N</i>/<i>t</i>½ (met <i>t</i>½ in s).<br>Bereken de activiteit van het ${P.nm}.`, antw: A, dim: 'Act', sig: 2, eenheid: H.kies(['Bq', aEh(A)]),
          valk: [[0.693 * N / P.th, 'Reken de halveringstijd om naar seconden.']],
          uitleg: H.uitw([g.st, `atoommassa = ${String(P.m).replace('.', ',')} u`, `<i>t</i>½ = ${P.ths} = ${H.f(ths, 3)} s`], '<i>A</i>', [`<i>m</i><sub>atoom</sub> = ${String(P.m).replace('.', ',')} × 1,66·10⁻²⁷ = ${H.f(ma, 3)} kg`, `<i>N</i> = ${H.f(g.kg, 3)} / ${H.f(ma, 3)} = ${H.f(N, 3)}`, `<i>A</i> = 0,693 × ${H.f(N, 3)} / ${H.f(ths, 3)} = ${H.f(A, 3)} Bq`]) }; } },
    { id: 'g-nodig', titel: 'Welke activiteit moet je toedienen?', steun: ['b-A'], gen(H) {
        const [nm, th, e, s] = H.kies(TH.filter(x => x[2] === 'h' || x[2] === 'dag')), n = H.int(1, 4), Anodig = H.n(1.0, 9.0, 2), ehn = H.kies(['MBq', 'kBq']), A0 = Anodig.v * 2 ** n;
        return { tekst: `Voor een onderzoek moet een tracer met ${nm} (<i>t</i>½ = ${H.f(th, s)} ${EW[e]}) na ${K.g(n * th)} ${EW[e]} nog een activiteit van ${Anodig.t} ${ehn} hebben.<br>Bereken de activiteit die de tracer bij het toedienen moet hebben.`, antw: A0 * BQ[ehn], dim: 'Act', sig: 2, eenheid: ehn,
          valk: [[Anodig.v / 2 ** n * BQ[ehn], 'Terug in de tijd moet je verdubbelen, niet halveren.']],
          uitleg: H.uitw([`<i>A</i> = ${Anodig.t} ${ehn} na <i>t</i> = ${K.g(n * th)} ${EW[e]}`, `<i>t</i>½ = ${H.f(th, s)} ${EW[e]}`], '<i>A</i>₀', [`<i>n</i> = ${n}`, `<i>A</i> = <i>A</i>₀·(½)ⁿ → <i>A</i>₀ = <i>A</i> × 2ⁿ = ${Anodig.t} × ${2 ** n} = ${H.f(A0, 3)} ${ehn}`]) }; } },
    { id: 'g-duur', titel: 'Hoe lang moet de bestraling duren?', steun: ['b-tA'], gen(H) {
        const th = H.kies([[74, 'dag', 'Ir-192'], [5.3, 'jaar', 'Co-60'], [30, 'jaar', 'Cs-137']]), n = H.int(1, 3), T = H.kies([2.0, 2.5, 3.0, 3.5, 4.0]), Agem = H.n(2.0, 9.0, 2);
        return { tekst: `Een ${th[2]}-bron (<i>t</i>½ = ${H.f(th[0], 2)} ${EW[th[1]]}) heeft een gemiddelde activiteit van ${Agem.t} MBq. Een bestraling duurt ${H.f(T, 2)} uur.<br>Precies ${K.g(n * th[0])} ${EW[th[1]]} later wordt dezelfde behandeling met dezelfde bron herhaald. Bereken hoe lang de bestraling dan moet duren om evenveel kernen te laten vervallen.`, antw: T * 2 ** n * 3600, dim: 't', sig: 2, eenheid: 'h',
          valk: [[T / 2 ** n * 3600, 'Een zwakkere bron heeft juist meer tijd nodig.']],
          uitleg: H.uitw([`<i>A</i><sub>gem</sub> = ${Agem.t} MBq, Δ<i>t</i> = ${H.f(T, 2)} h`, `<i>t</i> = ${K.g(n * th[0])} ${EW[th[1]]} = ${n} halveringstijd${n > 1 ? 'en' : ''}`], 'Δ<i>t</i><sub>nieuw</sub>', [`<i>A</i><sub>nieuw</sub> = ${Agem.t} × (½)${K.sup(n)} = ${H.f(Agem.v / 2 ** n, 3)} MBq`, `Zelfde Δ<i>N</i> = <i>A</i>·Δ<i>t</i>: Δ<i>t</i><sub>nieuw</sub> = ${H.f(T, 2)} × ${2 ** n} = ${H.f(T * 2 ** n, 3)} h`]) }; } }
  ]}
  ]
};
})();
