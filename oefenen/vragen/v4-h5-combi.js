/* Individueel oefenen – Combineren VWO 4 · H5 Radioactiviteit, sinds 17 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §5.1 + §5.2', '§5.1 t/m §5.3', '§5.1 t/m §5.4' en '§5.1 t/m §5.5' van; de engine verdeelt de paragrafen evenredig.
   Niveau zoals Rekenen – gevorderd. Zoals in H5: halveringstijden en atoommassa's zoekt de leerling op in BiNaS 25A (waarden uit
   V4H5.BIN, 7e editie), u in tabel 7; β⁻ heet overal zo; N = N₀·(½)^(t/t½) ook met niet-hele t/t½; A = (ln 2/t½)·N.
   Geen opgaven uit v4-h5-toets.js hergebruikt (astaat, hafnium, staal, jodium-123, naaldbeschermer, jodiumvoorraad).
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const W = window.V4H5 || {}, BIN = W.BIN, U = 1.66054e-27, LN2 = Math.LN2, MEV = 1.602e-13;
const TS = { s: 1, min: 60, h: 3600, dag: 86400, jaar: 3.156e7 };
const EW = { jaar: 'jaar', dag: 'dagen', h: 'uur', min: 'minuten' };
const B25 = 'Zoek de halveringstijd op in BiNaS tabel 25A.';
const B25m = 'Zoek de atoommassa en de halveringstijd op in BiNaS tabel 25A en de atomaire massa-eenheid in tabel 7.';
const LET = t => `<span class="let">${t}</span>`;
const kom = x => String(x).replace('.', ',');
const th = k => BIN[k][1] * TS[BIN[k][2]];
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §5.1 + §5.2 ═══════════ */
add([1, 2], { id: 'k-dochter-neutronen', titel: 'Hoeveel neutronen heeft de dochterkern?', gen(H) {
    const k = H.kies([['uraan-238', 92, 238, 'α'], ['radium-226', 88, 226, 'α'], ['polonium-210', 84, 210, 'α'], ['americium-241', 95, 241, 'α'], ['koolstof-14', 6, 14, 'β⁻'], ['strontium-90', 38, 90, 'β⁻'], ['kobalt-60', 27, 60, 'β⁻'], ['natrium-22', 11, 22, 'β⁺'], ['fluor-18', 9, 18, 'β⁺']]);
    const [Z, A] = k[3] === 'α' ? [k[1] - 2, k[2] - 4] : k[3] === 'β⁻' ? [k[1] + 1, k[2]] : [k[1] - 1, k[2]], N = A - Z;
    return { tekst: `${k[0][0].toUpperCase() + k[0].slice(1)} (atoomnummer ${k[1]}) vervalt via ${k[3]}-verval.<br>Bereken hoeveel neutronen de kern heeft die daarbij ontstaat.`, antw: N, dim: '-', sig: 3,
      valk: [[k[2] - k[1], 'Dat is het aantal neutronen van de moederkern.'], [A, 'Dat is het massagetal (protonen + neutronen).']],
      uitleg: H.uitw([`moederkern: <i>Z</i> = ${k[1]}, <i>A</i> = ${k[2]}`, `${k[3]}-verval`], 'aantal neutronen', [k[3] === 'α' ? 'Bij α-verval gaat er een heliumkern (2 p + 2 n) af: <i>Z</i> − 2, <i>A</i> − 4.' : k[3] === 'β⁻' ? 'Bij β⁻-verval wordt een neutron een proton (+ elektron): <i>Z</i> + 1, <i>A</i> gelijk.' : 'Bij β⁺-verval wordt een proton een neutron (+ positron): <i>Z</i> − 1, <i>A</i> gelijk.', `Dochterkern: <i>Z</i> = ${Z}, <i>A</i> = ${A}`, `Neutronen: ${A} − ${Z} = ${N}`]) }; } });

add([1, 2], { id: 'k-reeks', titel: 'Protonen en neutronen na een vervalreeks', gen(H) {
    const na = H.int(2, 6), nb = H.int(1, 4), wat = H.kies(['p', 'n']), Z = 92 - 2 * na + nb, A = 238 - 4 * na, antw = wat === 'p' ? Z : A - Z;
    return { tekst: `Uraan-238 (atoomnummer 92) vervalt in een reeks stappen. Op weg naar een bepaalde kern zijn ${na} α-deeltjes en ${nb} β⁻-deeltjes uitgezonden.<br>Bereken hoeveel ${wat === 'p' ? 'protonen' : 'neutronen'} die kern heeft.`, antw, dim: '-', sig: 3,
      valk: wat === 'p' ? [[92 - 2 * na - nb, 'Bij β⁻-verval komt er een proton bij, niet af.'], [92 - na + nb, 'Een α-deeltje heeft 2 protonen.']] : [[146 - 2 * na - nb, 'Bij β⁻-verval wordt een neutron een proton: er gaat dus een neutron af per β⁻.'], [146 - 2 * na + nb, 'Bij β⁻-verval gaat er een neutron af.']],
      uitleg: H.uitw(['U-238: 92 protonen, 146 neutronen', `${na} × α, ${nb} × β⁻`], wat === 'p' ? 'aantal protonen' : 'aantal neutronen', [`α: −2 p en −2 n per deeltje → −${2 * na} p, −${2 * na} n`, `β⁻: n → p, dus +1 p en −1 n per deeltje → +${nb} p, −${nb} n`, `Protonen: 92 − ${2 * na} + ${nb} = ${Z}; neutronen: 146 − ${2 * na} − ${nb} = ${A - Z}`]) }; } });

add([1, 2], { id: 'k-beta-massagetal', type: 'twee', v: 'Een kern vervalt via β⁻-verval.<br><b>Wat gebeurt er met het massagetal?</b>',
  o1: ['Dat blijft gelijk', 'Dat wordt 1 kleiner', 'Dat wordt 1 groter'], a1: 0,
  o2: ['Een neutron verandert in een proton: het totaal aantal kerndeeltjes blijft gelijk', 'Er verdwijnt een elektron uit de elektronenwolk, en dat heeft bijna geen massa', 'Een proton verandert in een neutron: het atoomnummer blijft daardoor gelijk'], a2: 0,
  fb1: [null, 'Er verdwijnt geen kerndeeltje: er verandert er één van soort.', 'Er komt geen kerndeeltje bij.'],
  fb2: [null, 'Het elektron ontstaat in de kern, niet uit de elektronenwolk.', 'Het atoomnummer wordt juist 1 groter.'],
  uitleg: 'Bij β⁻-verval: n → p + e⁻. Het massagetal (protonen + neutronen) blijft gelijk, het atoomnummer wordt 1 groter: er ontstaat een ander element.' });

/* ═══════════ … + §5.3 ═══════════ */
add([1, 3], { id: 'k-atomen-over', titel: 'Hoeveel atomen zijn er nog over?', gen(H) {
    const k = H.kies(['Na-24', 'P-32', 'I-131', 'Tc-99m', 'K-42', 'Rn-222', 'Po-210', 'Cr-51']), b = BIN[k], m = H.n(1.0, 9.0, 2), t = Math.round(b[1] * H.kies([0.5, 1.5, 2.5, 3, 4]) * 10) / 10;
    const wat = H.kies(['over', 'weg']), N0 = m.v * 1e-6 / (b[0] * U), fr = Math.pow(0.5, t / b[1]), antw = wat === 'over' ? N0 * fr : N0 * (1 - fr);
    return { tekst: `Een bron bevat ${m.t} µg ${k}. ${B25m}<br>Bereken hoeveel ${k}-kernen er na ${kom(t)} ${EW[b[2]]} ${wat === 'over' ? 'nog over zijn' : 'vervallen zijn'}.`, antw, dim: '-', sig: 2,
      valk: [[wat === 'over' ? N0 * (1 - fr) : N0 * fr, wat === 'over' ? 'Dat is het aantal vervallen kernen.' : 'Dat is het aantal kernen dat over is.'], [antw * 1e3, 'Reken µg om naar kg: 1 µg = 10⁻⁹ kg.']],
      uitleg: H.uitw([`<i>m</i> = ${m.t} µg = ${H.f(m.v * 1e-9, 2)} kg`, `<i>m</i><sub>atoom</sub> = ${b[0]} u, <i>t</i>½ = ${b[3]} (BiNaS 25A)`], wat === 'over' ? '<i>N</i>' : 'vervallen kernen', [`<i>N</i>₀ = <i>m</i>/<i>m</i><sub>atoom</sub> = ${H.f(m.v * 1e-9, 2)} / (${b[0]} × 1,66054·10⁻²⁷) = ${H.f(N0, 3)}`, `<i>N</i> = <i>N</i>₀·(½)<sup>${kom(t)}/${kom(b[1])}</sup> = ${H.f(N0 * fr, 3)}`, wat === 'weg' ? `vervallen: ${H.f(N0, 3)} − ${H.f(N0 * fr, 3)} = ${H.f(antw, 3)}` : '']) }; } });

add([1, 3], { id: 'k-isotopen-t', type: 'twee', v: 'Koolstof-12 is stabiel, koolstof-14 heeft een halveringstijd van 5730 jaar.<br><b>Hoe kan dat, terwijl het allebei koolstof is?</b>',
  o1: ['De halveringstijd hangt af van de kern, en die verschilt', 'Koolstof-14 heeft een ander aantal elektronen in de buitenste schil', 'Koolstof-14 is een ander element met een andere kern'], a1: 0,
  o2: ['C-14 heeft 2 neutronen meer; de verhouding protonen en neutronen bepaalt of een kern stabiel is', 'C-14 heeft 2 elektronen meer; isotopen hebben daardoor verschillende chemische eigenschappen', 'C-14 is zwaarder dan C-12, en hoe zwaarder een atoom is, hoe sneller het altijd vervalt'], a2: 0,
  fb1: [null, 'Isotopen hebben evenveel elektronen.', 'Isotopen van hetzelfde element hebben hetzelfde aantal protonen.'],
  uitleg: 'Isotopen hebben hetzelfde aantal protonen maar een ander aantal neutronen. Of een kern instabiel is en hoe snel hij vervalt, hangt af van de opbouw van de kern, niet van de elektronen.' });

/* ═══════════ … + §5.4 ═══════════ */
add([1, 4], { id: 'k-banaan', titel: 'Activiteit van kalium-40 in een banaan', gen(H) {
    const mk = H.n(0.30, 0.60, 2), b = BIN['K-40'], N = mk.v * 1e-3 * 1.17e-4 / (b[0] * U), A = LN2 / th('K-40') * N;
    return { tekst: `Een banaan bevat ${mk.t} g kalium. Daarvan is 0,0117% (massapercentage) de radioactieve isotoop kalium-40. ${B25m}<br>Bereken de activiteit van de banaan.`, antw: A, dim: 'Act', sig: 2, eenheid: 'Bq',
      valk: [[N / th('K-40'), 'Vergeet ln 2 niet: <i>A</i> = (ln 2/<i>t</i>½)·<i>N</i>.'], [A * 100, '0,0117% = 1,17·10⁻⁴: deel het percentage door 100.']],
      uitleg: H.uitw([`<i>m</i><sub>K-40</sub> = 0,0117% van ${mk.t} g = ${H.f(mk.v * 1.17e-7, 3)} kg`, `<i>m</i><sub>atoom</sub> = ${b[0]} u, <i>t</i>½ = ${b[3]} = ${H.f(th('K-40'), 3)} s`], '<i>A</i>', [`<i>N</i> = ${H.f(mk.v * 1.17e-7, 3)} / (${b[0]} × 1,66054·10⁻²⁷) = ${H.f(N, 3)}`, `<i>A</i> = (ln 2/<i>t</i>½)·<i>N</i> = 0,693 / ${H.f(th('K-40'), 3)} × ${H.f(N, 3)} = ${H.f(A, 3)} Bq`]) }; } });

add([1, 4], { id: 'k-gelijke-massa', type: 'twee', v: 'Je hebt 1 mg jodium-131 (halveringstijd 8,0 dagen) en 1 mg cesium-137 (halveringstijd 30 jaar). De atoommassa\'s schelen weinig.<br><b>Welke bron heeft de grootste activiteit?</b>',
  o1: ['Jodium-131', 'Cesium-137', 'Ze zijn ongeveer gelijk'], a1: 0,
  o2: ['Ze hebben ongeveer evenveel kernen, en <i>A</i> = (ln 2/<i>t</i>½)·<i>N</i> is groter bij een kortere halveringstijd', 'Ze hebben ongeveer evenveel kernen, en bij een langere halveringstijd komt er meer straling vrij', 'Ze hebben dezelfde massa, en bij dezelfde massa is de activiteit altijd ook even groot'], a2: 0,
  fb1: [null, 'Een lange halveringstijd betekent dat de kernen langzaam vervallen.', 'De halveringstijden verschillen een factor ruim 1000.'],
  uitleg: 'Gelijke massa en bijna gelijke atoommassa → bijna evenveel kernen. Met <i>A</i> = (ln 2/<i>t</i>½)·<i>N</i> heeft jodium-131 met de veel kortere halveringstijd een veel grotere activiteit.' });

/* ═══════════ … + §5.5 ═══════════ */
add([1, 5], { id: 'k-alfa-ionisaties', titel: 'Hoeveel ionisaties maakt een α-deeltje?', gen(H) {
    const E = H.n(4.0, 8.0, 2), w = 34, n = E.v * 1e6 / w, d = H.kies([3.5, 4.0, 5.0, 6.0]);
    return { tekst: `Een α-deeltje met een energie van ${E.t} MeV wordt in lucht afgeremd tot het stilstaat; de dracht is ongeveer ${kom(d)} cm. Gemiddeld is er 34 eV nodig om één luchtmolecuul te ioniseren.<br>Bereken hoeveel moleculen het α-deeltje gemiddeld per mm ioniseert.`, antw: n / (d * 10), dim: '-', sig: 2,
      valk: [[n, 'Dat is het totaal over de hele dracht. Deel nog door de dracht in mm.'], [n / d, 'Reken de dracht om naar mm.']],
      uitleg: H.uitw([`<i>E</i> = ${E.t} MeV = ${H.f(E.v * 1e6, 3)} eV`, `34 eV per ionisatie, dracht ${kom(d)} cm = ${d * 10} mm`], 'ionisaties per mm', [`Totaal: ${H.f(E.v * 1e6, 3)} / 34 = ${H.f(n, 3)} ionisaties`, `Per mm: ${H.f(n, 3)} / ${d * 10} = ${H.f(n / (d * 10), 3)}`, LET('Het α-deeltje ioniseert sterk en raakt daardoor zijn energie snel kwijt: de dracht is kort.')]) }; } });

add([1, 5], { id: 'k-alfa-sterk', type: 'twee', v: 'α-straling heeft een veel groter ioniserend vermogen dan β⁻-straling.<br><b>Wat betekent dat voor de dracht?</b>',
  o1: ['De dracht van α-straling is veel kleiner', 'De dracht van α-straling is veel groter', 'De dracht is gelijk'], a1: 0,
  o2: ['Bij elke ionisatie raakt het deeltje energie kwijt; veel ionisaties per mm betekent snel stoppen', 'Een α-deeltje is zwaarder dan een β⁻-deeltje, heeft meer energie en komt daardoor juist verder', 'De dracht hangt alleen af van het materiaal waar de deeltjes doorheen gaan, niet van de straling'], a2: 0,
  fb1: [null, 'Juist andersom: het deeltje is na een paar cm lucht zijn energie kwijt.', 'Het ioniserend vermogen beïnvloedt de dracht.'],
  uitleg: 'Een α-deeltje (2 protonen + 2 neutronen, lading +2) ioniseert per mm heel veel atomen en verliest daarbij steeds energie. Daardoor is de dracht in lucht maar enkele cm; een vel papier houdt het tegen.' });

/* ═══════════ §5.2 + … ═══════════ */
add([2, 3], { id: 'k-po-lood', titel: 'Hoeveel lood ontstaat uit polonium-210?', gen(H) {
    const m = H.n(1.0, 9.0, 2), t = H.kies([30, 69, 100, 138, 200, 276, 400]), fr = 1 - Math.pow(0.5, t / 138), mpb = m.v * fr * 206 / 210;
    return { tekst: `Een preparaat bevat ${m.t} mg polonium-210. Po-210 vervalt via α-verval tot een stabiele loodisotoop. ${B25}<br>Bereken hoeveel mg lood er na ${t} dagen is ontstaan (gebruik voor de massa's de massagetallen).`, antw: mpb * 1e-6, dim: 'm', sig: 2, eenheid: 'mg',
      valk: [[m.v * fr * 1e-6, 'Een loodkern is lichter dan een poloniumkern: 206 in plaats van 210.'], [m.v * (1 - fr) * 206 / 210 * 1e-6, 'Dat is (bijna) het polonium dat over is, niet het lood dat is ontstaan.']],
      uitleg: H.uitw([`<i>m</i><sub>Po</sub> = ${m.t} mg, <i>t</i> = ${t} d`, '<i>t</i>½ = 138 d (BiNaS 25A)'], '<i>m</i><sub>Pb</sub>', ['²¹⁰Po → ²⁰⁶Pb + ⁴He: het lood heeft massagetal 206', `Vervallen fractie: 1 − (½)<sup>${t}/138</sup> = ${H.f(fr, 3)}`, `Vervallen Po: ${H.f(m.v * fr, 3)} mg → lood: ${H.f(m.v * fr, 3)} × 206/210 = ${H.f(mpb, 3)} mg`]) }; } });

add([2, 3], { id: 'k-c14-stikstof', type: 'twee', v: 'C-14 vervalt via β⁻-verval tot N-14.<br><b>Wat geldt voor het totale aantal kernen C-14 + N-14 in een afgesloten monster?</b>',
  o1: ['Dat blijft gelijk', 'Dat halveert elke 5730 jaar', 'Dat neemt toe'], a1: 0,
  o2: ['Elke vervallen C-14-kern wordt één N-14-kern', 'Elke vervallen C-14-kern verdwijnt helemaal', 'Elke vervallen C-14-kern splijt in twee kernen'], a2: 0,
  fb1: [null, 'Alleen het aantal C-14-kernen halveert.', 'Er ontstaan geen extra kernen.'],
  uitleg: 'Bij β⁻-verval verandert een kern van soort; er verdwijnt geen kern. Het aantal C-14 halveert elke 5730 jaar, en het aantal N-14 neemt evenveel toe.' });

add([2, 4], { id: 'k-alfa-vermogen', titel: 'Vermogen van een α-bron', gen(H) {
    const k = H.kies([['Pu-238', 5.5], ['Po-210', 5.3], ['Am-241', 5.5], ['Ra-226', 4.8]]), A = H.n(1.0, 9.0, 2), mac = H.kies([9, 12, 15]), P = A.v * Math.pow(10, mac) * k[1] * MEV;
    return { tekst: `Een bron met ${k[0]} heeft een activiteit van ${A.t}·10${String(mac).replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])} Bq. Bij elk verval komt een α-deeltje vrij met ${kom(k[1])} MeV, dat in de bron wordt afgeremd.<br>Bereken het vermogen aan warmte dat de bron zo levert.`, antw: P, dim: 'P', sig: 2, eenheid: P < 1 ? 'W' : H.kies(['W', 'kW']),
      valk: [[A.v * Math.pow(10, mac) * k[1] * 1.602e-19, 'Het gaat om MeV: 1 MeV = 1,602·10⁻¹³ J.']],
      uitleg: H.uitw([`<i>A</i> = ${A.t}·10^${mac} Bq (vervallen per seconde)`, `<i>E</i> = ${kom(k[1])} MeV = ${H.f(k[1] * MEV, 3)} J per α-deeltje`], '<i>P</i>', [`<i>P</i> = <i>A</i>·<i>E</i> = ${H.f(A.v * Math.pow(10, mac), 3)} × ${H.f(k[1] * MEV, 3)} = ${H.f(P, 3)} W`]) }; } });

add([2, 5], { id: 'k-diktemeting', type: 'twee', v: 'Een papierfabriek meet de dikte van papier door een bron aan de ene kant en een detector aan de andere kant te zetten.<br><b>Welke soort straling is daarvoor het best?</b>',
  o1: ['β⁻-straling', 'α-straling', 'γ-straling'], a1: 0,
  o2: ['Papier houdt een deel tegen, maar niet alles: een klein dikteverschil geeft een duidelijk ander signaal', 'Papier houdt deze straling helemaal niet tegen: β⁻-deeltjes hebben de grootste dracht van alle straling', 'Papier wordt door deze straling geïoniseerd: β⁻-straling heeft het grootste ioniserend vermogen'], a2: 0,
  fb1: [null, 'α-deeltjes worden al door een vel papier helemaal tegengehouden.', 'γ-straling gaat er bijna ongehinderd doorheen: je merkt geen verschil.'],
  uitleg: 'Je wilt dat het papier een deel van de straling tegenhoudt, afhankelijk van de dikte. α wordt helemaal tegengehouden, γ bijna niet; β⁻ (dracht in papier ~mm) zit daartussen.' });

/* ═══════════ §5.3 + … ═══════════ */
add([3, 4], { id: 'k-twee-metingen-N', titel: 'Aantal kernen uit twee activiteitsmetingen', gen(H) {
    const t12 = H.kies([2.0, 5.0, 8.0, 12, 15]), A0 = H.n(2.0, 9.0, 2), t = H.kies([1, 2, 3, 4, 6]), A1 = A0.v * Math.pow(0.5, t / t12), N = A0.v * 1e6 * t12 * 3600 / LN2;
    if (Math.abs(t / t12 - Math.round(t / t12)) < 0.05) return this.gen(H);
    return { tekst: `Van een onbekende bron meet je een activiteit van ${A0.t} MBq. Precies ${t} uur later is de activiteit ${H.f(A1, 3)} MBq.<br>Bereken hoeveel radioactieve kernen de bron bij de eerste meting bevatte.`, antw: N, dim: '-', sig: 2,
      valk: [[A0.v * 1e6 * t12 / LN2, 'Reken de halveringstijd om naar seconden.'], [A0.v * 1e6 * t12 * 3600, 'Vergeet ln 2 niet: <i>N</i> = <i>A</i>·<i>t</i>½/ln 2.']],
      uitleg: H.uitw([`<i>A</i>₀ = ${A0.t} MBq, <i>A</i> = ${H.f(A1, 3)} MBq na ${t} h`], '<i>N</i>₀', [`<i>A</i>/<i>A</i>₀ = (½)<sup><i>t</i>/<i>t</i>½</sup> → <i>t</i>/<i>t</i>½ = log(${H.f(A1 / A0.v, 3)}) / log(0,5) = ${H.f(t / t12, 3)}`, `<i>t</i>½ = ${t} / ${H.f(t / t12, 3)} = ${H.f(t12, 3)} h = ${H.f(t12 * 3600, 3)} s`, `<i>N</i>₀ = <i>A</i>₀·<i>t</i>½/ln 2 = ${H.f(A0.v * 1e6, 3)} × ${H.f(t12 * 3600, 3)} / 0,693 = ${H.f(N, 3)}`]) }; } });

add([3, 4], { id: 'k-act-wanneer', titel: 'Wanneer is de activiteit onder de grens?', gen(H) {
    const k = H.kies(['I-131', 'Tc-99m', 'P-32', 'Na-24', 'Ir-192']), b = BIN[k], N = H.n(1.0, 9.0, 2), mac = H.kies([12, 13, 14]), A0 = LN2 / th(k) * N.v * Math.pow(10, mac);
    const grens = H.kies([1, 5, 10]) * 1e6, n = Math.log10(grens / A0) / Math.log10(0.5), t = n * b[1];
    if (n < 1.2) return this.gen(H);
    return { tekst: `Een bron bevat ${N.t}·10${String(mac).replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])} kernen ${k}. ${B25}<br>Bereken na hoeveel ${EW[b[2]]} de activiteit onder ${grens / 1e6} MBq is gezakt.`, antw: t * TS[b[2]], dim: 't', sig: 2, eenheid: b[2],
      valk: [[n * TS[b[2]], 'Dat is het aantal halveringstijden; vermenigvuldig met de halveringstijd.']],
      uitleg: H.uitw([`<i>N</i> = ${N.t}·10^${mac}, <i>t</i>½ = ${b[3]} = ${H.f(th(k), 3)} s (BiNaS 25A)`, `grens: ${grens / 1e6} MBq`], '<i>t</i>', [`<i>A</i>₀ = (ln 2/<i>t</i>½)·<i>N</i> = ${H.f(A0, 3)} Bq`, `(½)<sup><i>n</i></sup> = ${H.f(grens, 2)} / ${H.f(A0, 3)} → <i>n</i> = log(${H.f(grens / A0, 3)}) / log(0,5) = ${H.f(n, 3)}`, `<i>t</i> = ${H.f(n, 3)} × ${kom(b[1])} = ${H.f(t, 3)} ${EW[b[2]]}`]) }; } });

add([3, 5], { id: 'k-scherm-tijd', titel: 'Bron achter een scherm, een tijd later', gen(H) {
    const t = H.kies([4, 8, 12, 16, 20]), d = H.n(0.50, 3.0, 2), dh = H.kies([0.30, 0.50, 0.70]), f = Math.pow(0.5, t / 8.0) * Math.pow(0.5, d.v / dh) * 100;
    return { tekst: `Naast een bron met jodium-131 meet je zonder afscherming een telsnelheid van 100% (referentie). Je zet er een loden plaat van ${d.t} cm tussen (halveringsdikte ${kom(dh.toFixed(2))} cm voor deze γ-straling) en meet ${t} dagen later opnieuw. ${B25}<br>Bereken hoeveel procent van de oorspronkelijke telsnelheid je dan nog meet.`, antw: f, dim: 'pct', sig: 2, eenheid: '%',
      valk: [[Math.pow(0.5, d.v / dh) * 100, 'Ook de bron is in die tijd vervallen.'], [Math.pow(0.5, t / 8.0) * 100, 'De loden plaat houdt ook een deel tegen.']],
      uitleg: H.uitw([`<i>t</i> = ${t} d, <i>t</i>½ = 8,0 d (BiNaS 25A)`, `<i>d</i> = ${d.t} cm, <i>d</i>½ = ${kom(dh.toFixed(2))} cm`], 'percentage', [`Verval: (½)<sup>${t}/8,0</sup> = ${H.f(Math.pow(0.5, t / 8), 3)}`, `Lood: (½)<sup>${d.t}/${kom(dh.toFixed(2))}</sup> = ${H.f(Math.pow(0.5, d.v / dh), 3)}`, `Samen: ${H.f(Math.pow(0.5, t / 8), 3)} × ${H.f(Math.pow(0.5, d.v / dh), 3)} = ${H.f(f / 100, 3)} = ${H.f(f, 3)}%`]) }; } });

add([4, 5], { id: 'k-telsnelheid', titel: 'Telsnelheid achter een afscherming', gen(H) {
    const A = H.n(10, 90, 2), fr = H.kies([0.5, 1.0, 2.0, 5.0]), d = H.n(1.0, 8.0, 2), dh = H.kies([1.2, 2.0, 2.5, 4.0]), n = A.v * 1e3 * fr / 100 * Math.pow(0.5, d.v / dh);
    return { tekst: `Een γ-bron heeft een activiteit van ${A.t} kBq; bij elk verval ontstaat één γ-foton. Van de fotonen gaat ${kom(fr.toFixed(1))}% in de richting van een detector. Daartussen staat een plaat van ${d.t} cm met een halveringsdikte van ${kom(dh.toFixed(1))} cm.<br>Bereken hoeveel fotonen per seconde de detector bereiken.`, antw: n, dim: '-', sig: 2,
      valk: [[A.v * 1e3 * fr / 100, 'De plaat houdt een deel van de fotonen tegen.'], [A.v * fr / 100 * Math.pow(0.5, d.v / dh), 'Reken kBq om naar Bq.']],
      uitleg: H.uitw([`<i>A</i> = ${A.t} kBq = ${H.f(A.v * 1e3, 3)} Bq, ${kom(fr.toFixed(1))}% richting detector`, `<i>d</i> = ${d.t} cm, <i>d</i>½ = ${kom(dh.toFixed(1))} cm`], 'fotonen per seconde', [`Richting detector: ${H.f(A.v * 1e3 * fr / 100, 3)} per s`, `Door de plaat: (½)<sup>${d.t}/${kom(dh.toFixed(1))}</sup> = ${H.f(Math.pow(0.5, d.v / dh), 3)}`, `${H.f(A.v * 1e3 * fr / 100, 3)} × ${H.f(Math.pow(0.5, d.v / dh), 3)} = ${H.f(n, 3)} per s`]) }; } });

add([4, 5], { id: 'k-activiteit-lood', type: 'twee', v: 'Je zet een loden plaat tussen een γ-bron en een detector. De detector telt nu de helft.<br><b>Wat is er met de activiteit van de bron gebeurd?</b>',
  o1: ['Niets, die is gelijk gebleven', 'Die is door de plaat gehalveerd', 'Die is verdubbeld'], a1: 0,
  o2: ['De activiteit is het aantal vervallen per seconde in de bron; het lood houdt alleen fotonen tegen', 'Het lood absorbeert de helft van de radioactieve kernen, dus vervallen er per seconde minder', 'De plaat is één halveringstijd dik, dus na de plaat is de helft van de kernen vervallen'], a2: 0,
  fb1: [null, 'Je meet minder, maar in de bron vervallen evenveel kernen.', 'Lood verandert niets aan de bron zelf.'],
  fb2: [null, 'De kernen zitten in de bron; lood verandert ze niet.', 'De plaat is één halveringsdikte dik, niet één halveringstijd.'],
  uitleg: 'De activiteit hangt af van het aantal instabiele kernen en de halveringstijd. Afscherming verandert alleen hoeveel straling er bij de detector aankomt (de telsnelheid).' });

window.COMBI.v4h5 = L;
})();
