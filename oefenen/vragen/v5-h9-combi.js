/* Individueel oefenen – Combineren VWO 5 · H9 Elektrische velden, sinds 16 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §9.1 + §9.2', '§9.1 t/m §9.3' en '§9.1 t/m §9.4' van; de engine verdeelt de paragrafen evenredig.
   Niveau zoals Rekenen – gevorderd. f, e en deeltjesmassa's staan in de vraag (zoals in de paragraafbestanden).
   Geen opgaven uit de toets (v5-h9-toets.js) hergebruikt.
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const E0 = 1.602e-19, FC = 8.99e9, ME = 9.109e-31, MP = 1.673e-27, MA = 6.645e-27, U = 1.66054e-27, MEV = 1.602e-13;
const FT = '<i>f</i> = 8,99·10⁹ N m² C⁻²', ET = '<i>e</i> = 1,602·10⁻¹⁹ C';
const geg = a => ' (' + a.join(', ') + ')';
const LET = t => `<span class="let">${t}</span>`;
const nC = x => (x > 0 ? '+' : '−') + Math.abs(x).toString().replace('.', ',') + ' nC';
/* punten van een 1/r²-kromme voor H.svgGrafiek, afgekapt boven ymax */
function kromme(k, rmin, rmax, ymax) { const p = []; for (let r = rmin; r <= rmax + 1e-9; r += (rmax - rmin) / 120) { const F = k / (r * r); if (F <= ymax) p.push([r, F]) } return p }

const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §9.1 + §9.2: lading en de wet van Coulomb ═══════════ */
add([1, 2], { id: 'k-aanraken-kracht', titel: 'Twee bollen aanraken, dan de kracht', gen(H) {
    const q1 = H.int(10, 60), q2 = H.kies([-1, 1]) * H.int(4, 40), r = H.int(5, 20), qn = (q1 + q2) / 2;
    if (Math.abs(qn) < 3) return this.gen(H);
    const F = FC * (qn * 1e-9) ** 2 / (r / 100) ** 2, sig = 2;
    return { tekst: `Twee gelijke metalen bolletjes hebben een lading van ${nC(q1)} en ${nC(q2)}. Je laat ze elkaar even raken en zet ze daarna met hun middelpunten ${r} cm uit elkaar.${geg([FT])}<br>Bereken de grootte van de elektrische kracht tussen de bolletjes.`, antw: F, dim: 'F', sig, eenheid: H.kies(['N', 'mN', 'µN']),
      uitleg: H.uitw([`<i>Q</i><sub>1</sub> = ${nC(q1)}, <i>Q</i><sub>2</sub> = ${nC(q2)}`, `<i>r</i> = ${r} cm = ${H.f(r / 100, 2)} m`], '<i>F</i><sub>el</sub>', [`Na het aanraken verdelen de bolletjes de totale lading gelijk: (${q1} + ${q2 < 0 ? '(−' + (-q2) + ')' : q2}) / 2 = ${H.f(qn, 3)} nC elk`, `<i>F</i> = <i>f</i>·<i>Qq</i>/<i>r</i>² = 8,99·10⁹ × (${H.f(Math.abs(qn) * 1e-9, 3)})² / (${H.f(r / 100, 2)})² = ${H.f(F, 3)} N (afstotend)`, LET('Gebruik niet de ladingen van vóór het aanraken.')]) }; } });

add([1, 2], { id: 'k-kracht-elektronen', titel: 'Hoeveel elektronen geven deze kracht?', gen(H) {
    const F = H.n(0.50, 9.0, 2), r = H.int(3, 15), q = (r / 100) * Math.sqrt(F.v * 1e-3 / FC), N = q / E0, sig = 2;
    return { tekst: `Twee gelijke bolletjes hebben allebei evenveel elektronen te veel. Op ${r} cm afstand stoten ze elkaar af met een kracht van ${F.t} mN.${geg([FT, ET])}<br>Bereken hoeveel elektronen elk bolletje te veel heeft.`, antw: N, dim: '-', sig,
      uitleg: H.uitw([`<i>F</i> = ${F.t} mN = ${H.f(F.v * 1e-3, 2)} N`, `<i>r</i> = ${H.f(r / 100, 2)} m, <i>Q</i> = <i>q</i>`], 'aantal elektronen <i>n</i>', [`<i>F</i> = <i>f</i>·<i>q</i>²/<i>r</i>² → <i>q</i> = <i>r</i>·√(<i>F</i>/<i>f</i>) = ${H.f(r / 100, 2)} × √(${H.f(F.v * 1e-3, 2)} / 8,99·10⁹) = ${H.f(q, 3)} C`, `<i>n</i> = <i>q</i>/<i>e</i> = ${H.f(q, 3)} / 1,602·10⁻¹⁹ = ${H.f(N, 3)}`]) }; } });

add([1, 2], { id: 'k-drie-bollen-kracht', titel: 'Drie bollen na elkaar aanraken, dan de kracht', gen(H) {
    const qa = H.int(10, 50) * 2, qc = H.kies([-1, 1]) * H.int(5, 40), r = H.int(5, 20), qb = qa / 2, qcn = (qa / 2 + qc) / 2;
    if (Math.abs(qcn) < 3) return this.gen(H);
    const F = FC * Math.abs(qb * qcn) * 1e-18 / (r / 100) ** 2, sig = 2;
    return { tekst: `Drie gelijke metalen bollen A, B en C staan op isolerende voetjes. A heeft een lading van ${nC(qa)}, B is ongeladen en C heeft ${nC(qc)}. Eerst raak je A tegen B, daarna A tegen C. Dan zet je B en C met hun middelpunten ${r} cm uit elkaar.${geg([FT])}<br>Bereken de grootte van de elektrische kracht tussen B en C.`, antw: F, dim: 'F', sig, eenheid: H.kies(['mN', 'µN']),
      uitleg: H.uitw([`<i>Q</i><sub>A</sub> = ${nC(qa)}, <i>Q</i><sub>B</sub> = 0, <i>Q</i><sub>C</sub> = ${nC(qc)}`, `<i>r</i> = ${H.f(r / 100, 2)} m`], '<i>F</i><sub>el</sub>', [`A raakt B: elk ${H.f(qb, 3)} nC`, `A raakt C: elk (${H.f(qb, 3)} + ${qc < 0 ? '(−' + (-qc) + ')' : qc}) / 2 = ${H.f(qcn, 3)} nC`, `<i>F</i> = 8,99·10⁹ × ${H.f(qb * 1e-9, 3)} × ${H.f(Math.abs(qcn) * 1e-9, 3)} / (${H.f(r / 100, 2)})² = ${H.f(F, 3)} N (${qcn > 0 ? 'afstotend' : 'aantrekkend'})`]) }; } });

add([1, 2], { id: 'k-aanraken-richting', type: 'twee', v: 'Twee gelijke metalen bolletjes met een lading van +6 nC en −2 nC trekken elkaar aan met een kracht <i>F</i>. Je laat ze elkaar even raken en zet ze terug op dezelfde afstand.<br><b>Wat geldt nu voor de kracht tussen de bolletjes?</b>',
  o1: ['3 keer zo klein en afstotend', '3 keer zo klein en aantrekkend', 'Even groot en afstotend', '4 keer zo klein en afstotend'], a1: 0,
  fb1: [null, 'Kijk naar het teken van de ladingen na het aanraken.', 'Na het aanraken is er minder lading op elk bolletje.', 'Vergelijk het product van de ladingen voor en na.'],
  o2: ['Na het aanraken heeft elk bolletje (6 − 2)/2 = +2 nC; <i>F</i> ∝ <i>Qq</i>: 2 × 2 = 4 in plaats van 6 × 2 = 12', 'De totale lading wordt 6 + 2 = 8 nC, dus 4 nC elk; <i>F</i> ∝ <i>Qq</i>: 4 × 4 = 16 in plaats van 6 × 2 = 12', 'Bij aanraken blijft elke lading op zijn eigen bolletje; <i>F</i> ∝ <i>Qq</i> blijft dus 6 × 2 = 12', 'De kracht hangt alleen af van de afstand'], a2: 0,
  fb2: [null, 'De −2 nC heft een deel van de +6 nC op.', 'Bij aanraken verdelen gelijke bollen de totale lading.', 'Volgens de wet van Coulomb telt ook het product van de ladingen.'],
  uitleg: 'Totale lading +6 − 2 = +4 nC, verdeeld over twee gelijke bollen: +2 nC elk (§9.1). Beide positief → afstotend. <i>F</i> = <i>f</i>·<i>Qq</i>/<i>r</i>² (§9.2): het product gaat van 12 naar 4, dus 3 keer zo klein.' });

/* ═══════════ §9.3 erbij: veld en spanning ═══════════ */
add([1, 3], { id: 'k-stof-veld', titel: 'Kracht op een geladen stofdeeltje tussen platen', gen(H) {
    const N = H.n(1.0, 9.0, 2), Ux = H.int(2, 40) * 50, d = H.int(5, 30), q = N.v * 1e4 * E0, E = Ux / (d / 1000), F = q * E, sig = 2;
    return { tekst: `Een stofdeeltje heeft ${N.t}·10⁴ elektronen te veel. Het zit tussen twee evenwijdige condensatorplaten die ${d} mm uit elkaar staan. De spanning over de platen is ${Ux} V.${geg([ET])}<br>Bereken de elektrische kracht op het stofdeeltje.`, antw: F, dim: 'F', sig, eenheid: 'N',
      uitleg: H.uitw([`<i>n</i> = ${N.t}·10⁴ elektronen`, `<i>U</i> = ${Ux} V, <i>d</i> = ${d} mm = ${H.f(d / 1000, 2)} m`], '<i>F</i><sub>el</sub>', [`<i>q</i> = <i>n</i>·<i>e</i> = ${N.t}·10⁴ × 1,602·10⁻¹⁹ = ${H.f(q, 3)} C`, `<i>E</i> = <i>U</i>/<i>d</i> = ${Ux} / ${H.f(d / 1000, 2)} = ${H.f(E, 3)} V m⁻¹`, `<i>F</i> = <i>qE</i> = ${H.f(q, 3)} × ${H.f(E, 3)} = ${H.f(F, 3)} N`]) }; } });

add([1, 3], { id: 'k-bliksem-elektronen', titel: 'Hoeveel elektronen bij een bliksem?', gen(H) {
    const Ub = H.n(1.0, 9.0, 2), Ew = H.n(1.0, 9.9, 2), Q = Ew.v * 1e9 / (Ub.v * 1e8), N = Q / E0, sig = 2;
    return { tekst: `Bij een blikseminslag is de spanning tussen wolk en aarde ${Ub.t}·10⁸ V. Er komt ${Ew.t}·10⁹ J elektrische energie vrij.${geg([ET])}<br>Bereken hoeveel elektronen er bij deze inslag van de wolk naar de aarde gaan.`, antw: N, dim: '-', sig,
      uitleg: H.uitw([`<i>U</i> = ${Ub.t}·10⁸ V`, `Δ<i>E</i> = ${Ew.t}·10⁹ J`], 'aantal elektronen <i>n</i>', [`Δ<i>E</i> = <i>QU</i> → <i>Q</i> = ${H.f(Ew.v * 1e9, 2)} / ${H.f(Ub.v * 1e8, 2)} = ${H.f(Q, 3)} C`, `<i>n</i> = <i>Q</i>/<i>e</i> = ${H.f(Q, 3)} / 1,602·10⁻¹⁹ = ${H.f(N, 3)}`]) }; } });

add([1, 3], { id: 'k-bolletje-plaat', type: 'twee', v: 'Een ongeladen metalen bolletje hangt aan een isolerend draadje tussen twee condensatorplaten. Het bolletje raakt even de negatieve plaat.<br><b>Wat gebeurt er daarna met het bolletje?</b>',
  o1: ['Het wordt naar de positieve plaat geduwd', 'Het blijft tegen de negatieve plaat hangen', 'Het blijft in het midden hangen'], a1: 0,
  fb1: [null, 'Het bolletje heeft nu dezelfde soort lading als die plaat.', 'Er werkt wel een kracht op het bolletje.'],
  o2: ['Er stromen elektronen van de plaat naar het bolletje; op de negatieve lading werkt een kracht naar de plusplaat', 'Het bolletje is van metaal en blijft bij het aanraken ongeladen; het veld oefent er dus nog steeds geen kracht op uit', 'Een geladen bolletje wordt altijd naar de dichtstbijzijnde plaat getrokken', 'Er stromen protonen van het bolletje naar de plaat; op het negatieve bolletje werkt een kracht naar de minplaat'], a2: 0,
  fb2: [null, 'Na het aanraken is het bolletje niet meer ongeladen.', 'De richting hangt af van het teken van de lading en de richting van het veld.', 'Protonen verplaatsen zich niet; elektronen wel.'],
  uitleg: 'Bij aanraken gaan elektronen naar het metalen bolletje: het wordt negatief (§9.1). De veldlijnen lopen van + naar −; op een negatieve lading werkt een kracht tegen de veldlijnen in, dus naar de positieve plaat (§9.3).' });

add([2, 3], { id: 'k-veld-nul', titel: 'Waar is de veldsterkte nul?', gen(H) {
    const q1 = H.int(5, 40), q2 = H.int(5, 40), d = H.int(10, 30);
    if (Math.abs(q1 - q2) < 4) return this.gen(H);
    const x = d * Math.sqrt(q1) / (Math.sqrt(q1) + Math.sqrt(q2)), sig = 2;
    return { tekst: `Twee kleine bollen met een lading van +${q1} nC (A) en +${q2} nC (B) staan ${d} cm uit elkaar. Op de lijn tussen A en B ligt een punt P waar een testlading geen kracht ondervindt.<br>Bereken de afstand van P tot bol A.`, antw: x / 100, dim: 'L', sig, eenheid: 'cm',
      uitleg: H.uitw([`<i>Q</i><sub>A</sub> = ${q1} nC, <i>Q</i><sub>B</sub> = ${q2} nC`, `<i>d</i> = ${d} cm`], '<i>x</i> (afstand tot A)', [`Geen kracht → <i>E</i><sub>A</sub> = <i>E</i><sub>B</sub>: <i>f</i>·<i>Q</i><sub>A</sub>/<i>x</i>² = <i>f</i>·<i>Q</i><sub>B</sub>/(<i>d</i> − <i>x</i>)²`, `(<i>d</i> − <i>x</i>)/<i>x</i> = √(<i>Q</i><sub>B</sub>/<i>Q</i><sub>A</sub>) = √(${q2}/${q1}) = ${H.f(Math.sqrt(q2 / q1), 3)}`, `<i>x</i> = ${d} / (1 + ${H.f(Math.sqrt(q2 / q1), 3)}) = ${H.f(x, 3)} cm`, LET('<i>f</i> valt weg; P ligt dichter bij de kleinste lading.')]) }; } });

add([2, 3], { id: 'k-veld-nul-plaat', titel: 'Puntlading tussen condensatorplaten', gen(H) {
    const Q = H.n(1.0, 9.0, 2), Uk = H.n(1.0, 6.0, 2), d = H.int(10, 30), E = Uk.v * 1e3 / (d / 100), r = Math.sqrt(FC * Q.v * 1e-9 / E), sig = 2;
    if (r > 0.4 * d / 100) return this.gen(H);
    return { tekst: `Twee evenwijdige platen staan ${d} cm uit elkaar met een spanning van ${Uk.t} kV. De linkerplaat is positief. Midden tussen de platen hangt een klein bolletje met een lading van +${Q.t} nC. Ergens links van het bolletje heffen het veld van de platen en het veld van het bolletje elkaar op.${geg([FT])}<br>Bereken de afstand van dat punt tot het bolletje.`, antw: r, dim: 'L', sig, eenheid: 'cm',
      uitleg: H.uitw([`<i>U</i> = ${Uk.t} kV, <i>d</i> = ${H.f(d / 100, 2)} m`, `<i>Q</i> = ${Q.t} nC`], '<i>r</i>', [`Veld van de platen: <i>E</i> = <i>U</i>/<i>d</i> = ${H.f(Uk.v * 1e3, 2)} / ${H.f(d / 100, 2)} = ${H.f(E, 3)} V m⁻¹, naar rechts`, `Links van het bolletje wijst zijn veld naar links: <i>f</i>·<i>Q</i>/<i>r</i>² = ${H.f(E, 3)}`, `<i>r</i> = √(<i>fQ</i>/<i>E</i>) = √(8,99·10⁹ × ${H.f(Q.v * 1e-9, 2)} / ${H.f(E, 3)}) = ${H.f(r, 3)} m`]) }; } });

add([2, 3], { id: 'k-testlading', type: 'twee', v: 'Op een punt P bij een geladen bol meet je met een kleine testlading <i>q</i> een kracht <i>F</i>. Je vervangt de testlading door een lading 2<i>q</i> op hetzelfde punt.<br><b>Wat gebeurt er met de kracht en met de veldsterkte in P?</b>',
  o1: ['De kracht wordt 2× zo groot, de veldsterkte blijft gelijk', 'Allebei worden 2× zo groot', 'De kracht blijft gelijk, de veldsterkte wordt 2× zo groot', 'Allebei blijven gelijk'], a1: 0,
  fb1: [null, 'De veldsterkte hoort bij de bol, niet bij de testlading.', 'Volgens Coulomb hangt de kracht wél van <i>q</i> af.', 'Volgens Coulomb hangt de kracht wél van <i>q</i> af.'],
  o2: ['<i>F</i> = <i>f</i>·<i>Qq</i>/<i>r</i>² is evenredig met <i>q</i>; <i>E</i> = <i>F</i>/<i>q</i> hangt alleen af van de lading van de bol en de afstand', '<i>E</i> = <i>F</i>/<i>q</i>, dus een grotere testlading maakt een sterker veld in P; de kracht blijft daardoor gelijk', 'De kracht hangt alleen af van de lading van de bol', '<i>E</i> = <i>F</i>·<i>q</i>: de kracht en de testlading worden allebei 2× zo groot, dus <i>E</i> wordt 4× zo groot'], a2: 0,
  fb2: [null, 'Het veld van de testlading zelf telt niet mee voor <i>E</i> in P.', 'In de wet van Coulomb staan beide ladingen.', 'Het is <i>E</i> = <i>F</i>/<i>q</i>.'],
  uitleg: 'Wet van Coulomb (§9.2): <i>F</i> ∝ <i>q</i>, dus 2× zo groot. <i>E</i> = <i>F</i>/<i>q</i> (§9.3) = 2<i>F</i>/2<i>q</i>: de veldsterkte blijft gelijk.' });

/* ═══════════ §9.4 erbij: energie en versnellen ═══════════ */
const IONEN = [{ n: 'Na⁺', z: 1, m: 22.99 }, { n: 'Mg²⁺', z: 2, m: 24.31 }, { n: 'Al³⁺', z: 3, m: 26.98 }, { n: 'Ca²⁺', z: 2, m: 40.08 }, { n: 'Fe³⁺', z: 3, m: 55.85 }];
add([1, 4], { id: 'k-ion-versnellen', titel: 'Een ion versnellen', gen(H) {
    const ion = H.kies(IONEN), Uk = H.n(1.0, 40, 2), m = Number((ion.m * U).toPrecision(4)), vraag = H.kies(['v', 'v', 'E']), sig = 2;
    const Ek = ion.z * E0 * Uk.v * 1e3, v = Math.sqrt(2 * Ek / m), mt = H.f(m, 4);
    return { tekst: `Een ${ion.n}-ion (massa ${mt} kg) wordt vanuit stilstand versneld over een spanning van ${Uk.t} kV.${geg([ET])}<br>Bereken ${vraag === 'v' ? 'de snelheid van het ion na het versnellen' : 'de kinetische energie van het ion na het versnellen in keV'}.`, antw: vraag === 'v' ? v : Ek, dim: vraag === 'v' ? 'v' : 'E', sig, eenheid: vraag === 'v' ? 'm s⁻¹' : 'keV',
      uitleg: H.uitw([`${ion.n}: <i>q</i> = ${ion.z}<i>e</i>, <i>m</i> = ${mt} kg`, `<i>U</i> = ${Uk.t} kV`], vraag === 'v' ? '<i>v</i>' : '<i>E</i><sub>k</sub>', [`<i>q</i> = ${ion.z} × 1,602·10⁻¹⁹ = ${H.f(ion.z * E0, 4)} C`, `Δ<i>E</i><sub>k</sub> = <i>qU</i> = ${ion.z} × ${Uk.t} keV = ${H.f(ion.z * Uk.v, 3)} keV = ${H.f(Ek, 3)} J`].concat(vraag === 'v' ? [`½<i>mv</i>² = <i>E</i><sub>k</sub> → <i>v</i> = √(2 × ${H.f(Ek, 3)} / ${mt}) = ${H.f(v, 3)} m s⁻¹`] : []).concat([LET(`Het ion mist ${ion.z} elektron${ion.z > 1 ? 'en' : ''}: de lading is ${ion.z}<i>e</i>.`)])) }; } });

add([1, 4], { id: 'k-alfa-proton', type: 'twee', v: 'Een proton en een alfadeeltje worden allebei vanuit stilstand versneld over dezelfde spanning.<br><b>Welk deeltje krijgt de meeste kinetische energie?</b>',
  o1: ['Het alfadeeltje: 2 keer zoveel', 'Ze krijgen evenveel', 'Het proton, want dat is lichter', 'Het alfadeeltje: 4 keer zoveel'], a1: 0,
  fb1: [null, 'Kijk naar de lading van beide deeltjes.', 'De massa bepaalt de snelheid, niet de energie die je krijgt.', 'Het alfadeeltje heeft 4 nucleonen, maar daar hangt de energie niet van af.'],
  o2: ['Δ<i>E</i><sub>k</sub> = <i>qU</i> en een alfadeeltje heeft een lading van +2<i>e</i>', 'Een lichter deeltje krijgt meer energie', 'Elk deeltje krijgt bij <i>U</i> volt precies <i>U</i> elektronvolt', 'De energie is evenredig met de massa'], a2: 0,
  fb2: [null, 'De massa staat niet in Δ<i>E</i><sub>k</sub> = <i>qU</i>.', 'Dat geldt alleen voor deeltjes met lading <i>e</i>.', 'Δ<i>E</i><sub>k</sub> = <i>qU</i>: alleen de lading telt.'],
  uitleg: 'Een alfadeeltje bestaat uit 2 protonen en 2 neutronen: lading +2<i>e</i> (§9.1). Δ<i>E</i><sub>k</sub> = <i>qU</i> (§9.4): bij dezelfde spanning 2 keer zoveel energie. Het proton krijgt wel een grotere snelheid.' });

const KERNEN = [{ n: 'goudkern', Z: 79 }, { n: 'loodkern', Z: 82 }, { n: 'platinakern', Z: 78 }, { n: 'zilverkern', Z: 47 }];
function alfaDiagram(H) {
  const kern = H.kies(KERNEN), k = FC * 2 * kern.Z * E0 * E0 / 1e-28, r1 = 3, r2 = H.kies([5, 6, 7]), W = k * (1 / r1 - 1 / r2) * 1e-14;
  const fig = H.svgGrafiek({ x: { max: 10, stap: 0.5, lab: 'r (10⁻¹⁴ m)', elke: 2 }, y: { max: 50, stap: 2.5, lab: 'F (N)', elke: 4 }, lijnen: [kromme(k, 2.6, 10, 50)], vul: r2, vulVan: r1 });
  const st = ['<i>W</i> = oppervlakte onder de grafiek tussen ' + r1 + ' en ' + r2 + ' (×10⁻¹⁴ m) (hokjes tellen)', 'Eén hokje = 2,5 N × 0,5·10⁻¹⁴ m = 1,25·10⁻¹⁴ J', `Oppervlakte ≈ ${H.f(W / 1.25e-14, 2)} hokjes → <i>W</i> ≈ ${H.f(W, 3)} J`];
  return { kern, r1, r2, W, fig, st };
}
add([2, 4], { id: 'k-oppervlak-MeV', titel: '(<i>F</i>,<i>r</i>)-diagram: energie in MeV', gen(H) {
    const a = alfaDiagram(H), sig = 2;
    return { tekst: `Een alfadeeltje wordt door een ${a.kern.n} afgestoten. Het diagram geeft de elektrische kracht op het alfadeeltje als functie van de afstand <i>r</i> tot het midden van de kern.${geg(['1 eV = 1,602·10⁻¹⁹ J'])}<br>Bepaal hoeveel MeV kinetische energie het alfadeeltje krijgt als het van ${a.r1}·10⁻¹⁴ m naar ${a.r2}·10⁻¹⁴ m beweegt.`, fig: a.fig, antw: a.W, dim: 'E', sig, eenheid: 'MeV', marge: 0.08,
      uitleg: H.uitw(['(<i>F</i>,<i>r</i>)-diagram'], 'Δ<i>E</i><sub>k</sub> in MeV', a.st.concat([`Δ<i>E</i><sub>k</sub> = <i>W</i> = ${H.f(a.W, 3)} / 1,602·10⁻¹⁹ = ${H.f(a.W / E0, 3)} eV = ${H.f(a.W / MEV, 3)} MeV`])) }; } });

add([2, 4], { id: 'k-oppervlak-v', titel: '(<i>F</i>,<i>r</i>)-diagram: snelheid van een alfadeeltje', gen(H) {
    const a = alfaDiagram(H), v1 = H.n(1.0, 9.0, 2), Ek1 = 0.5 * MA * (v1.v * 1e6) ** 2, v2 = Math.sqrt(2 * (Ek1 + a.W) / MA), sig = 2;
    return { tekst: `Een alfadeeltje (massa 6,645·10⁻²⁷ kg) wordt door een ${a.kern.n} afgestoten. Het diagram geeft de elektrische kracht op het alfadeeltje als functie van de afstand <i>r</i> tot het midden van de kern. Op ${a.r1}·10⁻¹⁴ m van de kern beweegt het deeltje recht van de kern af met ${v1.t}·10⁶ m s⁻¹.<br>Bepaal de snelheid van het alfadeeltje op ${a.r2}·10⁻¹⁴ m van de kern.`, fig: a.fig, antw: v2, dim: 'v', sig, eenheid: 'm s⁻¹', marge: 0.05,
      uitleg: H.uitw(['(<i>F</i>,<i>r</i>)-diagram', `<i>v</i><sub>1</sub> = ${v1.t}·10⁶ m s⁻¹, <i>m</i> = 6,645·10⁻²⁷ kg`], '<i>v</i><sub>2</sub>', a.st.concat([`<i>E</i><sub>k,1</sub> = ½ × 6,645·10⁻²⁷ × (${H.f(v1.v * 1e6, 2)})² = ${H.f(Ek1, 3)} J`, `<i>E</i><sub>k,2</sub> = <i>E</i><sub>k,1</sub> + <i>W</i> = ${H.f(Ek1 + a.W, 3)} J`, `<i>v</i><sub>2</sub> = √(2 × ${H.f(Ek1 + a.W, 3)} / 6,645·10⁻²⁷) = ${H.f(v2, 3)} m s⁻¹`])) }; } });

add([3, 4], { id: 'k-plaat-snelheid', titel: 'Snelheid na een deel van de plaatafstand', gen(H) {
    const Ux = H.int(4, 40) * 50, d = H.int(2, 10), s = H.int(1, 2 * d - 1) / 2, sig = 2;
    const dU = Ux * s / d, v = Math.sqrt(2 * E0 * dU / ME);
    return { tekst: `Een elektron komt met verwaarloosbare snelheid los van de negatieve plaat van een condensator. De platen staan ${d},0 cm uit elkaar; de spanning is ${Ux} V. Het veld tussen de platen is homogeen.${geg([ET, '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg'])}<br>Bereken de snelheid van het elektron als het ${H.f(s, 2)} cm heeft afgelegd.`, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
      uitleg: H.uitw([`<i>U</i> = ${Ux} V, <i>d</i> = ${d},0 cm`, `<i>s</i> = ${H.f(s, 2)} cm`], '<i>v</i>', [`<i>E</i> = <i>U</i>/<i>d</i> = ${Ux} / ${H.f(d / 100, 2)} = ${H.f(Ux / (d / 100), 3)} V m⁻¹`, `Spanning over ${H.f(s, 2)} cm: Δ<i>U</i> = <i>E</i>·<i>s</i> = ${H.f(dU, 3)} V`, `Δ<i>E</i><sub>k</sub> = <i>e</i>Δ<i>U</i> = ${H.f(E0 * dU, 3)} J`, `<i>v</i> = √(2 × ${H.f(E0 * dU, 3)} / 9,109·10⁻³¹) = ${H.f(v, 3)} m s⁻¹`]) }; } });

add([3, 4], { id: 'k-tegenveld-afstand', titel: 'Proton afremmen in een tegenveld', gen(H) {
    const Ek = H.n(1.0, 20, 2), d = H.int(2, 10), Uk = Ek.v * H.r(1.3, 4.0), Ut = Number(Uk.toPrecision(2)), s = Ek.v / Ut * d, sig = 2;
    return { tekst: `Een proton met een kinetische energie van ${Ek.t} keV gaat door een gaatje in de negatieve plaat van een condensator en beweegt recht naar de positieve plaat. Het veld remt het proton af. De platen staan ${d},0 cm uit elkaar; de spanning is ${H.f(Ut, 2)} kV.<br>Bereken hoe ver het proton tussen de platen komt.`, antw: s / 100, dim: 'L', sig, eenheid: H.kies(['cm', 'mm']),
      uitleg: H.uitw([`<i>E</i><sub>k</sub> = ${Ek.t} keV`, `<i>U</i> = ${H.f(Ut, 2)} kV, <i>d</i> = ${d},0 cm`], '<i>s</i>', [`Het proton staat stil als het een spanning Δ<i>U</i> heeft doorlopen met <i>e</i>Δ<i>U</i> = <i>E</i><sub>k</sub>: Δ<i>U</i> = ${Ek.t} kV`, `<i>E</i> = <i>U</i>/<i>d</i> = ${H.f(Ut, 2)} kV / ${d},0 cm; Δ<i>U</i> = <i>E</i>·<i>s</i>`, `<i>s</i> = Δ<i>U</i>/<i>E</i> = ${Ek.t} / ${H.f(Ut, 2)} × ${d},0 = ${H.f(s, 3)} cm`, LET('In eV hoef je niet naar joule om te rekenen: <i>E</i><sub>k</sub> in keV = de spanning in kV die het proton kan doorlopen.')]) }; } });

add([3, 4], { id: 'k-plaatafstand', type: 'twee', v: 'Een elektron wordt vanuit stilstand tussen twee platen versneld. Je maakt de afstand tussen de platen twee keer zo groot en houdt de spanning gelijk.<br><b>Wat gebeurt er met de snelheid waarmee het elektron de andere plaat bereikt?</b>',
  o1: ['Die blijft gelijk', 'Die wordt 2 keer zo klein', 'Die wordt 2 keer zo groot', 'Die wordt √2 keer zo klein'], a1: 0,
  fb1: [null, 'Het veld wordt wel zwakker, maar de weg wordt langer.', 'Een grotere afstand geeft geen grotere energie.', 'Kijk naar de energie die het elektron krijgt.'],
  o2: ['Δ<i>E</i><sub>k</sub> = <i>eU</i> hangt niet van de afstand af: <i>E</i> = <i>U</i>/<i>d</i> wordt 2× zo klein, maar de weg 2× zo lang', '<i>E</i> = <i>U</i>/<i>d</i> wordt 2× zo klein, en een zwakker veld geeft het elektron altijd minder energie', 'Een langere weg geeft altijd meer energie', 'De kracht op het elektron wordt 2× zo klein, dus de snelheid bij de andere plaat wordt dat ook'], a2: 0,
  fb2: [null, 'Het veld is zwakker, maar werkt over een langere afstand.', 'Ook het veld verandert.', 'De kracht werkt nu wel over een 2× zo lange weg.'],
  uitleg: '<i>E</i> = <i>U</i>/<i>d</i> (§9.3): 2× zo klein. <i>W</i> = <i>F</i>·<i>s</i> = <i>eE</i>·<i>d</i> = <i>eU</i>: gelijk. Dus Δ<i>E</i><sub>k</sub> = <i>eU</i> (§9.4) en de eindsnelheid blijven gelijk; het elektron doet er alleen langer over.' });

add([1, 3, 4], { id: 'k-stof-halverwege', titel: 'Geladen stofdeeltje versnellen', gen(H) {
    const N = H.n(1.0, 9.0, 2), m = H.n(1.0, 9.0, 2), Uk = H.n(1.0, 5.0, 2), d = H.int(2, 10), f = H.kies([[1, 2, 'halverwege'], [1, 4, 'op een kwart van de afstand'], [3, 4, 'op driekwart van de afstand']]), sig = 2;
    const q = N.v * 1e3 * E0, dU = Uk.v * 1e3 * f[0] / f[1], Ek = q * dU, v = Math.sqrt(2 * Ek / (m.v * 1e-15));
    return { tekst: `Een stofdeeltje met een massa van ${m.t}·10⁻¹⁵ kg mist ${N.t}·10³ elektronen. Het deeltje begint in rust bij de positieve plaat van een condensator. De platen staan ${d},0 cm uit elkaar; de spanning is ${Uk.t} kV. Verwaarloos de zwaartekracht.${geg([ET])}<br>Bereken de snelheid van het deeltje ${f[2]} tussen de platen.`, antw: v, dim: 'v', sig, eenheid: 'm s⁻¹',
      uitleg: H.uitw([`<i>n</i> = ${N.t}·10³, <i>m</i> = ${m.t}·10⁻¹⁵ kg`, `<i>U</i> = ${Uk.t} kV, ${f[2]}`], '<i>v</i>', [`<i>q</i> = <i>n</i>·<i>e</i> = ${H.f(q, 3)} C (positief: er ontbreken elektronen)`, `Homogeen veld: na ${f[0]}/${f[1]} van de afstand is Δ<i>U</i> = ${f[0]}/${f[1]} × ${H.f(Uk.v * 1e3, 2)} = ${H.f(dU, 3)} V`, `Δ<i>E</i><sub>k</sub> = <i>q</i>Δ<i>U</i> = ${H.f(Ek, 3)} J`, `<i>v</i> = √(2 × ${H.f(Ek, 3)} / ${H.f(m.v * 1e-15, 2)}) = ${H.f(v, 3)} m s⁻¹`, LET('De plaatafstand zelf heb je niet nodig.')]) }; } });

window.COMBI.v5h9 = L;
})();
