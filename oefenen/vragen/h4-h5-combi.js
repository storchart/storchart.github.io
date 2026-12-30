/* Individueel oefenen – Combineren HAVO 4 · H5 Radioactiviteit, sinds 17 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §5.1 + §5.2' … '§5.1 t/m §5.5' van; de engine verdeelt de paragrafen evenredig.
   HAVO-niveau (lichter dan v4-h5-combi.js, keuze Sjoerd 17 dec 2026): halveringstijd, atoommassa en u staan in de vraag
   (geen BiNaS), alleen hele aantallen halveringstijden/-diktes, tussenstap genoemd, A = 0,693·N/t½ zoals in h4-h5-4.js.
   Geen opgaven uit h4-h5-toets.js hergebruikt (helium uit polonium-210, oude bron, fruit doorstralen, naaldbeschermer).
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const U = 1.66e-27, kom = x => String(x).replace('.', ',');
const SUP = n => String(n).replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).replace('-', '⁻');
const TS = { s: 1, min: 60, uur: 3600, dagen: 86400, jaar: 3.156e7 };
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §5.1 + §5.2 ═══════════ */
add([1, 2], { id: 'k-dochter-neutronen', titel: 'Hoeveel neutronen heeft de nieuwe kern?', gen(H) {
    const k = H.kies([['radium-226', 88, 226, 'α'], ['polonium-210', 84, 210, 'α'], ['uraan-238', 92, 238, 'α'], ['thorium-232', 90, 232, 'α'], ['strontium-90', 38, 90, 'β⁻'], ['cesium-137', 55, 137, 'β⁻'], ['koolstof-14', 6, 14, 'β⁻'], ['jodium-131', 53, 131, 'β⁻']]);
    const Z = k[3] === 'α' ? k[1] - 2 : k[1] + 1, A = k[3] === 'α' ? k[2] - 4 : k[2], n = A - Z;
    return { tekst: `${k[0][0].toUpperCase() + k[0].slice(1)} (atoomnummer ${k[1]}) vervalt via ${k[3]}-verval.<br>Bereken hoeveel neutronen de nieuwe kern heeft. Bepaal eerst het atoomnummer en het massagetal van de nieuwe kern.`, antw: n, dim: '-', sig: 3,
      valk: [[k[2] - k[1], 'Dat is het aantal neutronen van de oorspronkelijke kern.'], [A, 'Dat is het massagetal; trek het atoomnummer er nog van af.']],
      uitleg: H.uitw([`${k[0]}: <i>Z</i> = ${k[1]}, <i>A</i> = ${k[2]}`, `${k[3]}-verval`], 'aantal neutronen', [k[3] === 'α' ? `Bij α-verval gaan er 2 protonen en 2 neutronen af: <i>Z</i> = ${Z}, <i>A</i> = ${A}` : `Bij β⁻-verval wordt een neutron een proton: <i>Z</i> = ${Z}, <i>A</i> = ${A}`, `neutronen = <i>A</i> − <i>Z</i> = ${A} − ${Z} = ${n}`]) }; } });

add([1, 2], { id: 'k-reeks-protonen', titel: 'Protonen na een paar vervalstappen', gen(H) {
    const na = H.int(1, 3), nb = H.int(1, 2), wat = H.kies(['p', 'n']), Z = 92 - 2 * na + nb, A = 238 - 4 * na, ant = wat === 'p' ? Z : A - Z;
    return { tekst: `Uraan-238 (atoomnummer 92) vervalt in een paar stappen. Daarbij worden ${na} α-deeltje${na > 1 ? 's' : ''} en ${nb} β⁻-deeltje${nb > 1 ? 's' : ''} uitgezonden. Een α-deeltje bestaat uit 2 protonen en 2 neutronen; bij β⁻-verval wordt een neutron een proton.<br>Bereken hoeveel ${wat === 'p' ? 'protonen' : 'neutronen'} de kern dan heeft.`, antw: ant, dim: '-', sig: 3,
      valk: wat === 'p' ? [[92 - 2 * na - nb, 'Bij β⁻-verval komt er een proton bij.'], [92 - 2 * na, 'Vergeet de β⁻-stappen niet.']] : [[146 - 2 * na + nb, 'Bij β⁻-verval verdwijnt er een neutron.'], [146 - 2 * na, 'Vergeet de β⁻-stappen niet.']],
      uitleg: H.uitw(['U-238: 92 protonen, 146 neutronen', `${na} × α, ${nb} × β⁻`], wat === 'p' ? 'protonen' : 'neutronen', [`α: per stap 2 protonen en 2 neutronen minder`, `β⁻: per stap 1 neutron minder en 1 proton meer`, wat === 'p' ? `protonen: 92 − 2 × ${na} + ${nb} = ${Z}` : `neutronen: 146 − 2 × ${na} − ${nb} = ${A - Z}`]) }; } });

add([1, 2], { id: 'k-beta-massagetal', type: 'twee', v: 'Een kern vervalt via β⁻-verval.<br><b>Wat gebeurt er met het massagetal en het atoomnummer?</b>',
  o1: ['Massagetal gelijk, atoomnummer 1 hoger', 'Massagetal 1 lager, atoomnummer gelijk', 'Massagetal 4 lager, atoomnummer 2 lager', 'Allebei 1 hoger'], a1: 0,
  o2: ['Een neutron verandert in een proton en een elektron; het elektron verlaat de kern', 'Een proton verandert in een neutron en een elektron; het neutron verlaat de kern', 'De kern raakt 2 protonen en 2 neutronen kwijt; die verlaten samen de kern als heliumkern'], a2: 0,
  fb1: [null, 'Er verlaat geen kerndeeltje de kern.', 'Dat is α-verval.', 'Het aantal kerndeeltjes blijft gelijk.'],
  uitleg: 'Bij β⁻-verval verandert in de kern een neutron in een proton en een elektron. Het elektron wordt uitgezonden. Het aantal kerndeeltjes (massagetal) blijft gelijk, het aantal protonen (atoomnummer) wordt 1 hoger.' });

/* ═══════════ … + §5.3 ═══════════ */
add([1, 3], { id: 'k-atomen-over', titel: 'Hoeveel kernen zijn er nog over?', gen(H) {
    const k = H.kies([['jodium-131', 131, 8.0, 'dagen'], ['kobalt-60', 60, 5.3, 'jaar'], ['technetium-99m', 99, 6.0, 'uur'], ['fosfor-32', 32, 14, 'dagen']]), m = H.n(1.0, 9.0, 2), n = H.int(1, 4);
    const N0 = m.v * 1e-6 / (k[1] * U), N = N0 / 2 ** n;
    return { tekst: `Een bron bevat ${m.t} mg ${k[0]}. Een atoom ${k[0]} heeft een massa van ${k[1]} u (1 u = 1,66·10⁻²⁷ kg). De halveringstijd is ${kom(k[2])} ${k[3]}.<br>Bereken hoeveel kernen ${k[0]} er na ${kom(+(n * k[2]).toFixed(1))} ${k[3]} nog over zijn. Bereken eerst het aantal kernen aan het begin.`, antw: N, dim: '-', sig: 2,
      valk: [[N0, `Er zijn ${n} halveringstijden verstreken.`], [N0 / 2 ** n * 1000, 'Reken mg om naar kg: 1 mg = 1·10⁻⁶ kg.'], [N0 - N, 'Dat is het aantal vervallen kernen.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} mg = ${H.f(m.v * 1e-6, 2)} kg`, `<i>m</i><sub>atoom</sub> = ${k[1]} × 1,66·10⁻²⁷ kg`, `<i>t</i>½ = ${kom(k[2])} ${k[3]}`], '<i>N</i>', [`<i>N</i>₀ = ${H.f(m.v * 1e-6, 2)} / (${k[1]} × 1,66·10⁻²⁷) = ${H.f(N0, 3)}`, `${kom(+(n * k[2]).toFixed(1))} ${k[3]} = ${n} halveringstijden`, `<i>N</i> = ${H.f(N0, 3)} × (½)${SUP(n)} = ${H.f(N, 3)}`]) }; } });

add([1, 3], { id: 'k-isotopen-c14', type: 'twee', v: 'Koolstof-12 is stabiel, koolstof-14 is radioactief met een halveringstijd van 5730 jaar.<br><b>Wat is het verschil tussen de kernen?</b>',
  o1: ['C-14 heeft 2 neutronen meer', 'C-14 heeft 2 protonen meer', 'C-14 heeft 2 elektronen meer'], a1: 0,
  o2: ['Het zijn isotopen: hetzelfde atoomnummer (6), maar een ander massagetal', 'Het zijn verschillende elementen: een ander atoomnummer en massagetal', 'Het zijn isotopen: hetzelfde massagetal (14), maar een ander atoomnummer'], a2: 0,
  fb1: [null, 'Dan zou het een ander element zijn.', 'Elektronen zitten niet in de kern.'],
  uitleg: 'Koolstof heeft altijd 6 protonen. C-12 heeft 6 neutronen, C-14 heeft er 8. Dat zijn isotopen. Alleen C-14 is instabiel: na 5730 jaar is de helft van de C-14-kernen vervallen.' });

/* ═══════════ … + §5.4 ═══════════ */
add([1, 4], { id: 'k-act-massa', titel: 'Activiteit uit de massa van een bron', gen(H) {
    const k = H.kies([['jodium-131', 131, 8.0, 'dagen'], ['technetium-99m', 99, 6.0, 'uur'], ['fosfor-32', 32, 14, 'dagen'], ['natrium-24', 24, 15, 'uur']]), m = H.n(1.0, 9.0, 2);
    const N = m.v * 1e-9 / (k[1] * U), ts = k[2] * TS[k[3]], A = 0.693 * N / ts;
    return { tekst: `Een bron bevat ${m.t} µg ${k[0]}. Een atoom ${k[0]} heeft een massa van ${k[1]} u (1 u = 1,66·10⁻²⁷ kg). De halveringstijd is ${kom(k[2])} ${k[3]}. Voor de activiteit geldt <i>A</i> = 0,693·<i>N</i>/<i>t</i>½.<br>Bereken de activiteit van de bron. Bereken eerst het aantal kernen.`, antw: A, dim: 'Act', sig: 2, eenheid: H.kies(['Bq', 'MBq']),
      valk: [[0.693 * N / k[2], `Reken de halveringstijd om naar seconden.`], [A * 1000, 'Reken µg om naar kg: 1 µg = 1·10⁻⁹ kg.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} µg = ${H.f(m.v * 1e-9, 2)} kg`, `<i>t</i>½ = ${kom(k[2])} ${k[3]} = ${H.f(ts, 3)} s`], '<i>A</i>', [`<i>N</i> = ${H.f(m.v * 1e-9, 2)} / (${k[1]} × 1,66·10⁻²⁷) = ${H.f(N, 3)}`, `<i>A</i> = 0,693 × ${H.f(N, 3)} / ${H.f(ts, 3)} = ${H.f(A, 3)} Bq`]) }; } });

add([1, 4], { id: 'k-gelijke-massa', type: 'twee', v: 'Je hebt 1 mg jodium-131 (halveringstijd 8,0 dagen) en 1 mg cesium-137 (halveringstijd 30 jaar).<br><b>Welke bron heeft de grootste activiteit?</b>',
  o1: ['Jodium-131', 'Cesium-137', 'Ze zijn even groot'], a1: 0,
  o2: ['Ongeveer evenveel kernen (massa 131 u tegen 137 u), maar jodium heeft een veel kortere halveringstijd', 'Cesium heeft een grotere massa per kern, dus zitten er in 1 mg cesium ook meer kernen dan in 1 mg jodium', 'De activiteit hangt alleen af van de massa van de bron, en die is bij jodium en cesium allebei 1 mg'], a2: 0,
  fb1: [null, 'Kijk naar de halveringstijden.', 'Ook de halveringstijd bepaalt de activiteit.'],
  uitleg: 'Bij gelijke massa en bijna gelijke atoommassa hebben beide bronnen ongeveer evenveel kernen. <i>A</i> = 0,693·<i>N</i>/<i>t</i>½: de kortere halveringstijd van jodium-131 geeft een veel grotere activiteit.' });

/* ═══════════ … + §5.5 ═══════════ */
add([1, 5], { id: 'k-alfa-dracht', type: 'twee', v: 'α-straling wordt al door een vel papier of een paar cm lucht tegengehouden, γ-straling niet.<br><b>Hoe komt dat?</b>',
  o1: ['α-deeltjes ioniseren veel en verliezen zo snel hun energie', 'α-deeltjes hebben geen lading en worden daardoor makkelijk gestopt', 'α-deeltjes hebben geen massa en γ-fotonen juist wel'], a1: 0,
  o2: ['Een α-deeltje is een heliumkern (2 protonen, 2 neutronen): groot en met lading +2', 'Een α-deeltje is een snel elektron uit de kern: klein, licht en met lading −1', 'Een α-deeltje is een pakketje elektromagnetische energie: zonder massa en zonder lading'], a2: 0,
  fb1: [null, 'α-deeltjes hebben juist een lading van +2<i>e</i>.', 'Een α-deeltje is een heliumkern: veel groter dan een foton.'],
  uitleg: 'Een α-deeltje is een heliumkern: zwaar en met lading +2. Het botst vaak en ioniseert veel atomen. Daarbij verliest het snel zijn energie: het ioniserend vermogen is groot, het doordringend vermogen (dracht) klein.' });

/* ═══════════ §5.2 + §5.3 ═══════════ */
add([2, 3], { id: 'k-po-lood', titel: 'Hoeveel lood ontstaat uit polonium?', gen(H) {
    const m = H.n(2.0, 9.0, 2), n = H.int(1, 3), t = n * 138, over = m.v / 2 ** n, Pb = (m.v - over) * 206 / 210;
    return { tekst: `Een preparaat bevat ${m.t} mg polonium-210 (halveringstijd 138 dagen). Po-210 vervalt via α-verval tot lood-206.<br>Bereken hoeveel mg lood er na ${t} dagen is ontstaan. Bereken eerst hoeveel mg polonium er vervallen is; gebruik voor de massa's de massagetallen.`, antw: Pb * 1e-6, dim: 'm', sig: 2, eenheid: 'mg',
      valk: [[(m.v - over) * 1e-6, 'Eén loodkern is lichter dan één poloniumkern: 206 tegen 210.'], [over * 206 / 210 * 1e-6, 'Het lood ontstaat uit het vervallen polonium, niet uit wat er over is.']],
      uitleg: H.uitw([`<i>m</i>₀ = ${m.t} mg, <i>t</i>½ = 138 dagen`, `<i>t</i> = ${t} dagen = ${n} halveringstijden`], '<i>m</i><sub>lood</sub>', [`over: ${m.t} × (½)${SUP(n)} = ${H.f(over, 3)} mg; vervallen: ${H.f(m.v - over, 3)} mg`, `Elke Po-kern (210 u) wordt een Pb-kern (206 u)`, `<i>m</i><sub>lood</sub> = ${H.f(m.v - over, 3)} × 206/210 = ${H.f(Pb, 3)} mg`]) }; } });

add([2, 3], { id: 'k-c14-stikstof', type: 'twee', v: 'C-14 vervalt via β⁻-verval tot N-14. In een afgesloten monster zit aan het begin alleen C-14.<br><b>Wat geldt voor het totale aantal C-14- plus N-14-kernen in de loop van de tijd?</b>',
  o1: ['Dat blijft gelijk', 'Dat halveert elke 5730 jaar', 'Dat wordt groter'], a1: 0,
  o2: ['Elke vervallen C-14-kern wordt één N-14-kern', 'Elke vervallen C-14-kern verdwijnt helemaal', 'Elke vervallen C-14-kern splijt in twee kernen'], a2: 0,
  fb1: [null, 'Alleen het aantal C-14-kernen halveert.', 'Er ontstaan geen extra kernen.'],
  uitleg: 'Bij β⁻-verval verandert een C-14-kern in een N-14-kern. Het aantal C-14-kernen halveert elke halveringstijd, het aantal N-14-kernen groeit even hard: samen blijft het gelijk.' });

/* ═══════════ §5.2 + §5.4 ═══════════ */
add([2, 4], { id: 'k-alfa-protonen', titel: 'Protonen die een α-bron uitzendt', gen(H) {
    const A = H.n(2.0, 9.0, 2), t = H.kies([1, 2, 5, 10]), N = 2 * A.v * 1e3 * t * 60;
    return { tekst: `Een α-bron heeft een activiteit van ${A.t} kBq. Bij elk verval komt één α-deeltje vrij.<br>Bereken hoeveel protonen de bron in ${t} minuten uitzendt. Bereken eerst het aantal α-deeltjes.`, antw: N, dim: '-', sig: 2,
      valk: [[N / 2, 'Een α-deeltje bevat 2 protonen.'], [N / 60, 'Reken minuten om naar seconden.'], [N / 1000, 'Reken kBq om naar Bq.']],
      uitleg: H.uitw([`<i>A</i> = ${A.t} kBq = ${H.f(A.v * 1e3, 2)} Bq`, `<i>t</i> = ${t} min = ${t * 60} s`], 'aantal protonen', [`α-deeltjes: ${H.f(A.v * 1e3, 2)} × ${t * 60} = ${H.f(N / 2, 3)}`, `Een α-deeltje is een heliumkern met 2 protonen: 2 × ${H.f(N / 2, 3)} = ${H.f(N, 3)}`]) }; } });

/* ═══════════ §5.3 + §5.4 ═══════════ */
add([3, 4], { id: 'k-act-later', titel: 'Activiteit een tijd later uit het aantal kernen', gen(H) {
    const k = H.kies([['jodium-131', 8.0, 'dagen'], ['technetium-99m', 6.0, 'uur'], ['natrium-24', 15, 'uur']]), Ne = H.int(2, 9), ex = H.int(12, 15), n = H.int(1, 3);
    const N = Ne * 10 ** ex / 2 ** n, ts = k[1] * TS[k[2]], A = 0.693 * N / ts;
    return { tekst: `Een bron bevat ${Ne},0·10${SUP(ex)} kernen ${k[0]} (halveringstijd ${kom(k[1])} ${k[2]}). Voor de activiteit geldt <i>A</i> = 0,693·<i>N</i>/<i>t</i>½.<br>Bereken de activiteit na ${kom(+(n * k[1]).toFixed(1))} ${k[2]}. Bereken eerst hoeveel kernen er dan nog over zijn.`, antw: A, dim: 'Act', sig: 2, eenheid: H.kies(['Bq', 'MBq']),
      valk: [[A * 2 ** n, 'Gebruik het aantal kernen dat er na die tijd nog over is.'], [0.693 * N / k[1], 'Reken de halveringstijd om naar seconden.']],
      uitleg: H.uitw([`<i>N</i>₀ = ${Ne},0·10${SUP(ex)}`, `<i>t</i>½ = ${kom(k[1])} ${k[2]} = ${H.f(ts, 3)} s`], '<i>A</i>', [`${n} halveringstijden: <i>N</i> = ${Ne},0·10${SUP(ex)} × (½)${SUP(n)} = ${H.f(N, 3)}`, `<i>A</i> = 0,693 × ${H.f(N, 3)} / ${H.f(ts, 3)} = ${H.f(A, 3)} Bq`]) }; } });

add([3, 4], { id: 'k-act-halveert', type: 'twee', v: 'Een bron heeft een activiteit van 80 kBq.<br><b>Hoe groot is de activiteit na twee halveringstijden?</b>',
  o1: ['20 kBq', '40 kBq', '0 kBq', '60 kBq'], a1: 0,
  o2: ['De activiteit is evenredig met het aantal kernen, en dat halveert twee keer', 'Na de eerste halveringstijd is de helft vervallen, na de tweede de andere helft', 'De activiteit neemt in elke halveringstijd af met evenveel: 20 kBq per keer'], a2: 0,
  fb1: [null, 'Dat is na één halveringstijd.', 'Na elke halveringstijd blijft de helft over.', 'Het verval gaat niet lineair.'],
  uitleg: '<i>A</i> = 0,693·<i>N</i>/<i>t</i>½: de activiteit is recht evenredig met <i>N</i>. Na twee halveringstijden is <i>N</i> een kwart, dus <i>A</i> = ¼ × 80 = 20 kBq.' });

/* ═══════════ §5.3 + §5.5 ═══════════ */
add([3, 5], { id: 'k-scherm-later', titel: 'Bron achter een plaat, een tijd later', gen(H) {
    const n1 = H.int(1, 3), n2 = H.int(1, 3), dh = H.kies([0.5, 1.0, 1.2, 2.0]), th = H.kies([[8.0, 'dagen'], [6.0, 'uur'], [5.3, 'jaar']]), p = 100 / 2 ** (n1 + n2);
    return { tekst: `Zonder afscherming meet je bij een γ-bron een telsnelheid van 100%. Je zet er een plaat van ${kom(+(n1 * dh).toFixed(1))} cm tussen (halveringsdikte ${kom(dh)} cm) en meet ${kom(+(n2 * th[0]).toFixed(1))} ${th[1]} later opnieuw. De halveringstijd van de bron is ${kom(th[0])} ${th[1]}.<br>Bereken hoeveel procent van de oorspronkelijke telsnelheid je dan nog meet. Bepaal eerst hoeveel keer er gehalveerd wordt door de plaat en door het verval.`, antw: p, dim: 'pct', sig: 2, eenheid: '%',
      valk: [[100 / 2 ** n1, 'Ook de bron zelf wordt zwakker door het verval.'], [100 / 2 ** n2, 'Ook de plaat houdt straling tegen.'], [100 - p, 'Dat is het percentage dat niet meer gemeten wordt.']],
      uitleg: H.uitw([`plaat: ${kom(+(n1 * dh).toFixed(1))} cm = ${n1} halveringsdikte${n1 > 1 ? 's' : ''}`, `tijd: ${kom(+(n2 * th[0]).toFixed(1))} ${th[1]} = ${n2} halveringstijd${n2 > 1 ? 'en' : ''}`], 'percentage', [`In totaal ${n1 + n2} keer halveren`, `100% × (½)${SUP(n1 + n2)} = ${H.f(p, 3)}%`]) }; } });

/* ═══════════ §5.4 + §5.5 ═══════════ */
add([4, 5], { id: 'k-fotonen-detector', titel: 'Fotonen achter een afscherming', gen(H) {
    const A = H.n(10, 90, 2), fr = H.kies([1.0, 2.0, 5.0, 10]), n = H.int(1, 3), dh = H.kies([0.5, 1.0, 1.5]), N = A.v * 1e3 * fr / 100 / 2 ** n;
    return { tekst: `Een γ-bron heeft een activiteit van ${A.t} kBq; bij elk verval ontstaat één γ-foton. Van de fotonen gaat ${kom(fr.toFixed(1))}% in de richting van een detector. Daartussen staat een plaat van ${kom(+(n * dh).toFixed(1))} cm met een halveringsdikte van ${kom(dh.toFixed(1))} cm.<br>Bereken hoeveel fotonen per seconde de detector bereiken. Bereken eerst hoeveel fotonen per seconde op de plaat vallen.`, antw: N, dim: '-', sig: 2,
      valk: [[N * 2 ** n, 'De plaat houdt ook een deel tegen.'], [A.v * 1e3 / 2 ** n, `Maar ${kom(fr.toFixed(1))}% gaat richting de detector.`]],
      uitleg: H.uitw([`<i>A</i> = ${A.t} kBq = ${H.f(A.v * 1e3, 2)} Bq`, `${kom(fr.toFixed(1))}% richting detector`, `plaat = ${n} halveringsdikte${n > 1 ? 's' : ''}`], 'fotonen per seconde', [`Op de plaat: ${H.f(A.v * 1e3, 2)} × ${kom(fr.toFixed(1))}/100 = ${H.f(A.v * 1e3 * fr / 100, 3)} per s`, `Na de plaat: × (½)${SUP(n)} = ${H.f(N, 3)} per s`]) }; } });

add([4, 5], { id: 'k-activiteit-lood', type: 'twee', v: 'Je zet een loden plaat tussen een γ-bron en een detector. De detector meet minder.<br><b>Wat gebeurt er met de activiteit van de bron?</b>',
  o1: ['Die blijft gelijk', 'Die wordt kleiner', 'Die wordt groter'], a1: 0,
  o2: ['De activiteit is het aantal kernen dat per seconde vervalt; het lood houdt alleen straling tegen', 'Het lood vangt de straling op, waardoor er in de bron minder kernen per seconde kunnen vervallen', 'De activiteit is de straling die de detector per seconde meet; die is achter het lood kleiner'], a2: 0,
  fb1: [null, 'Het lood verandert niets aan de kernen in de bron.', 'Lood maakt het verval niet sneller.'],
  uitleg: 'De activiteit is het aantal kernen in de bron dat per seconde vervalt. Lood heeft daar geen invloed op: het houdt alleen een deel van de straling tegen, waardoor de detector minder meet.' });

window.COMBI.h4h5 = L;
})();
