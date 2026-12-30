/* Individueel oefenen – VWO 4 · H5 Radioactiviteit · §5.2 Radioactief verval
   Bron: Polaris natuurkunde vwo 4, blz. 144–149 (theorie blz. 144–145). Gebruikt window.H4H5 en window.V4H5.
   Overgenomen uit havo h4-h5-2.js (β-straling heet hier β⁻-straling). Nieuw voor vwo: β⁺-verval (positron).
   K-vangst staat niet in de theorietekst; op verzoek van Sjoerd (15 dec 2026) wél in Leg uit en Rekenen – gevorderd,
   met de uitleg in de vraag. Kernreacties (neutronvangst, beschieten, splijting, fusie) alleen in Leg uit en gevorderd. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, V = window.V4H5, nuc = K.nuc;
const A_ = K.ALFAD, E_ = K.ELEK, N_ = K.NEUT, P_ = K.PROT, G_ = K.GAM, POS = nuc(0, 1, 'e');
const KV = 'Bij <b>K-vangst</b> vangt de kern een elektron uit de binnenste schil (de K-schil). Daarbij verandert een proton in de kern in een neutron: ' + P_ + ' + ' + E_ + ' → ' + N_ + '.';
const kort = (A, Z) => K.kort(A, Z), not = (A, Z) => nuc(A, Z, K.SYM[Z]);
/* β⁺-stralers en K-vangers uit BiNaS tabel 25A */
const PLUS = ['B-8', 'C-10', 'C-11', 'N-12', 'N-13', 'O-15', 'Na-22', 'Mg-22', 'Al-26', 'P-30', 'Cl-34', 'Co-58', 'Y-88', 'Zn-65'];
const KVANG = ['Be-7', 'Ar-37', 'Ca-41', 'Ti-44', 'Cr-51', 'Mn-54', 'Fe-55', 'Co-57', 'Ga-67', 'Kr-81', 'Cd-109', 'In-111', 'Sn-113', 'I-123', 'I-125', 'Ba-133', 'Ce-139', 'Re-183', 'Bi-207'];
const ia = n => { const [X, a] = n.split('-'); return { naam: n, X, A: +a, Z: K.Zvan(X) }; };
/* kernreacties voor vwo (naar opgaven en toetsen); [aantal, A, Z, symbool] */
const REACTIES = [
  { t: 'Telluur-122 wordt beschoten met deuteriumkernen (' + nuc(2, 1, 'H') + '); er ontstaan jood-123 en nog een deeltje.', l: [[1, 122, 52, 'Te'], [1, 2, 1, 'H']], r: [[1, 123, 53, 'I'], [1, 1, 0, 'n']] },
  { t: 'Zuurstof-16 in het koelwater van een kerncentrale vangt een neutron; er ontstaan stikstof-16 en nog een deeltje.', l: [[1, 16, 8, 'O'], [1, 1, 0, 'n']], r: [[1, 16, 7, 'N'], [1, 1, 1, 'p']] },
  { t: 'IJzer-56 neemt drie neutronen op; er ontstaat één ijzerisotoop.', l: [[1, 56, 26, 'Fe'], [3, 1, 0, 'n']], r: [[1, 59, 26, 'Fe']] },
  { t: 'Arseen-75 vangt een neutron in.', l: [[1, 75, 33, 'As'], [1, 1, 0, 'n']], r: [[1, 76, 33, 'As']] },
  { t: 'In de zon smelten twee protonen samen tot een deuteriumkern en nog een deeltje.', l: [[2, 1, 1, 'p']], r: [[1, 2, 1, 'H'], [1, 0, 1, 'e']] },
  { t: 'Splijting van uraan-235 door een neutron, waarbij strontium-94, xenon-140 en neutronen ontstaan.', l: [[1, 235, 92, 'U'], [1, 1, 0, 'n']], r: [[1, 94, 38, 'Sr'], [1, 140, 54, 'Xe'], [2, 1, 0, 'n']] },
  { t: 'Bij K-vangst neemt een kern kalium-40 een elektron uit de K-schil op.', l: [[1, 40, 19, 'K'], [1, 0, -1, 'e']], r: [[1, 40, 18, 'Ar']] },
  { t: 'Stikstof-14 wordt getroffen door een neutron; er ontstaan koolstof-14 en nog een deeltje.', l: [[1, 14, 7, 'N'], [1, 1, 0, 'n']], r: [[1, 14, 6, 'C'], [1, 1, 1, 'p']] }
];
const deelN = (A, Z, X) => X === 'n' ? N_ : X === 'p' ? P_ : X === 'e' ? nuc(A, Z, 'e') : nuc(A, Z, X);
const deel = d => (d[0] > 1 ? d[0] + ' ' : '') + deelN(d[1], d[2], d[3]);
const somA = k => k.reduce((s, d) => s + d[0] * d[1], 0), somZ = k => k.reduce((s, d) => s + d[0] * d[2], 0);
const naamAZ = (A, Z) => Z === 0 && A === 1 ? N_ : (A === 1 && Z === 1) ? P_ : A === 0 ? nuc(0, Z, 'e') : (Z >= 1 && Z < K.SYM.length ? not(A, Z) : null);

window.OEFENSETS['v4h5-2'] = {
  titel: '§5.2 Radioactief verval',
  boek: 'Polaris vwo 4, §5.2 (blz. 144–145)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Ioniserende straling, α-, β⁻-, β⁺- en γ-straling, radioactief verval en de vervalvergelijking.',
    items: V.neem('h4h5-2', 'theorie', ['t01', 't02', 't03', 't04',
      ['t05', { v: 'Waaruit bestaat β⁻-straling?' }], 't06', 't07', 't08', 't09', 't10', 't11', 't12', 't13', 't14', 't15', 't16', 't17', 't18', 't19',
      ['t20', { o: ['β⁻-straling', 'α-straling', 'γ-straling', 'β⁺-straling'], fb: [null, 'α-deeltjes zijn positief.', 'γ-straling heeft geen lading.', 'Positronen zijn positief.'], uitleg: 'β⁻: elektronen (−1 e); β⁺: positronen (+1 e); α: +2 e; γ: geen lading.' }], 't21'], { beta: true }).concat([
    { id: 't22', v: 'Waaruit bestaat β⁺-straling?', o: ['Positronen (positief geladen elektronen)', 'Protonen', 'Elektronen', 'Heliumkernen'], a: 0, fb: [null, 'Een proton is veel zwaarder.', 'Dat is β⁻-straling.', 'Dat is α-straling.'], uitleg: 'β⁺-straling bestaat uit positronen: deeltjes met dezelfde massa als een elektron maar met een positieve lading.' },
    { id: 't23', v: 'Hoe ontstaat een positron in de kern?', o: ['Een proton valt uiteen in een positron en een neutron', 'Een neutron valt uiteen in een positron en een proton', 'Een elektron uit de schil verliest zijn lading', 'Twee protonen botsen'], a: 0, fb: [null, 'Dan zou de lading niet kloppen.', 'Nee.', 'Nee.'], uitleg: P_ + ' → ' + POS + ' + ' + N_ + '.' },
    { id: 't24', v: 'Hoe noteer je een positron in een vervalvergelijking?', o: [POS, E_, nuc(1, 1, 'e'), nuc(0, 0, 'e')], a: 0, fb: [null, 'Dat is een elektron.', 'Een positron heeft massagetal 0.', 'Een positron is geladen.'], uitleg: 'Massagetal 0, lading +1: ' + POS + '.' },
    { id: 't25', v: 'Wat verandert er aan de kern bij β⁺-verval?', o: ['Het atoomnummer daalt 1, het massagetal blijft gelijk', 'Het atoomnummer stijgt 1, het massagetal blijft gelijk', 'Het atoomnummer daalt 2, het massagetal daalt 4', 'Het massagetal daalt 1'], a: 0, fb: [null, 'Dat is β⁻-verval.', 'Dat is α-verval.', 'Het aantal kerndeeltjes blijft gelijk.'], uitleg: 'Een proton wordt een neutron: <i>Z</i> − 1, <i>A</i> gelijk.' },
    { id: 't26', v: 'Waarom noem je een positron een ‘antideeltje’?', o: ['Het is gelijk aan een elektron, maar met een tegengestelde lading', 'Het is gelijk aan een elektron, maar dan zonder massa en zonder lading', 'Het vervalt meteen', 'Het is gelijk aan een proton, maar met een negatieve lading'], a: 0, uitleg: 'Positron en elektron hebben een tegengestelde lading, maar zijn verder identiek.' },
    { id: 't27', v: 'Hoe noteer je een α-deeltje in een vervalvergelijking?', o: [A_, nuc(2, 4, 'He'), nuc(4, 4, 'He'), nuc(4, 2, 'α')], a: 0, uitleg: 'Een α-deeltje is een heliumkern: ' + A_ + '.' }
  ])},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Vervalvergelijkingen van α-, β⁻- en β⁺-stralers, de nieuwe kern en het uitgezonden deeltje.',
    templates: V.neem('h4h5-2', 'basis', ['b-alfa', 'b-beta', 'b-dochter', 'b-Znieuw', 'b-deeltje', 'b-gamma'], { beta: true }).concat([
    { id: 'b-plus', titel: 'Vervalvergelijking van een β⁺-straler', gen(H) {
        const i = ia(H.kies(PLUS)), Z = i.Z - 1, goed = `${not(i.A, i.Z)} → ${POS} + ${not(i.A, Z)}`;
        const o = K.opties(goed, [`${not(i.A, i.Z)} → ${POS} + ${not(i.A, i.Z + 1)}`, `${not(i.A, i.Z)} → ${E_} + ${not(i.A, i.Z + 1)}`, `${not(i.A, i.Z)} → ${POS} + ${not(i.A - 1, Z)}`, `${not(i.A, i.Z)} → ${E_} + ${not(i.A, Z)}`]);
        return { mc: true, v: `${i.naam} is een β⁺-straler.<br><b>Welke vervalvergelijking is goed?</b>`, o,
          uitleg: `1 ${not(i.A, i.Z)} → ${POS} + <sup>A</sup><sub>Z</sub>X<br>2 ${i.Z} = 1 + <i>Z</i> → <i>Z</i> = ${Z} en dat is ${K.NAAM[Z]} (${K.SYM[Z]})<br>3 ${i.A} = 0 + <i>A</i> → <i>A</i> = ${i.A}<br>4 ${goed}` }; } },
    { id: 'b-pluskern', titel: 'Welke kern ontstaat bij β⁺-verval?', gen(H) {
        const i = ia(H.kies(PLUS)), Z = i.Z - 1;
        return { mc: true, v: `${i.naam} (atoomnummer ${i.Z}) is een β⁺-straler.<br><b>Welke isotoop ontstaat er bij het verval?</b>`, o: K.opties(kort(i.A, Z), [kort(i.A, i.Z + 1), kort(i.A - 1, Z), kort(i.A - 4, i.Z - 2), kort(i.A + 1, Z)]),
          uitleg: `β⁺-verval: een proton wordt een neutron. <i>Z</i> = ${i.Z} − 1 = ${Z} (${K.NAAM[Z]}), <i>A</i> blijft ${i.A}. Dus ${kort(i.A, Z)}.` }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Wat gebeurt er in de kern bij verval? β⁺-verval, K-vangst, vervalreeksen en kernreacties.',
    items: V.neem('h4h5-2', 'uitleg', ['u01', 'u02', 'u03', 'u04', 'u05', 'u06', 'u07', 'u08', 'u09', 'u10', 'u11', 'u12', 'u13'], { beta: true }).concat([
    /* VWO-EXTRA */
    { id: 'u14', type: 'twee', v: 'Fosfor-30 is een β⁺-straler.<br><b>Wat gebeurt er met het atoomnummer?</b>', o1: ['Dat wordt 1 kleiner', 'Dat wordt 1 groter', 'Dat blijft gelijk'], a1: 0,
      o2: ['Een proton in de kern verandert in een neutron en een positron', 'Een neutron in de kern verandert in een proton en een positron', 'Het positron komt uit de elektronenschil, dus de kern verandert niet', 'Een positron heeft massagetal 1'], a2: 0,
      fb1: [null, 'Dat is β⁻-verval.', 'Er verdwijnt een positieve lading uit de kern.'], fb2: [null, 'Dan klopt de lading niet: een neutron is neutraal.', 'Het positron ontstaat in de kern.', 'Massagetal 0.'], uitleg: nuc(30, 15, 'P') + ' → ' + POS + ' + ' + nuc(30, 14, 'Si') + ': <i>Z</i> − 1, <i>A</i> gelijk.' },
    { id: 'u15', type: 'twee', v: KV + '<br><b>Wat gebeurt er bij K-vangst met het atoomnummer en het massagetal?</b>', o1: ['<i>Z</i> wordt 1 kleiner, <i>A</i> blijft gelijk', '<i>Z</i> wordt 1 groter, <i>A</i> blijft gelijk', '<i>Z</i> blijft gelijk, <i>A</i> wordt 1 groter'], a1: 0,
      o2: ['Er wordt een proton een neutron; het aantal kerndeeltjes verandert niet', 'Er komt een elektron bij in de kern, dus het massagetal wordt 1 groter', 'Het elektron maakt van een neutron een proton, dus <i>Z</i> wordt 1 groter', 'Een elektron telt mee in het massagetal'], a2: 0,
      fb1: [null, 'Dat is β⁻-verval.', 'Een elektron is geen kerndeeltje.'], fb2: [null, 'Een elektron heeft massagetal 0.', 'Andersom: het elektron maakt een proton neutraal.', 'Het massagetal telt protonen en neutronen.'], uitleg: 'K-vangst: ' + P_ + ' + ' + E_ + ' → ' + N_ + '. <i>Z</i> − 1, <i>A</i> gelijk: hetzelfde resultaat als bij β⁺-verval.' },
    { id: 'u16', type: 'twee', v: KV + '<br>Kalium-40 vervalt meestal door β⁻-verval, maar soms door K-vangst.<br><b>Welke kern ontstaat bij K-vangst van kalium-40?</b>', o1: ['Argon-40', 'Calcium-40', 'Argon-39', 'Kalium-41'], a1: 0,
      o2: ['<i>Z</i> = 19 + (−1) = 18 (argon); <i>A</i> = 40 + 0 = 40', 'Bij verval van kalium ontstaat altijd calcium', 'Het elektron neemt een kerndeeltje mee', 'De kern neemt een deeltje op, dus <i>A</i> wordt 41'], a2: 0,
      fb1: [null, 'Dat ontstaat bij β⁻-verval.', 'Het massagetal verandert niet.', 'Het element verandert wel.'], fb2: [null, 'Alleen bij β⁻-verval.', 'Nee.', 'Een elektron heeft massagetal 0.'], uitleg: nuc(40, 19, 'K') + ' + ' + E_ + ' → ' + nuc(40, 18, 'Ar') + '.' },
    { id: 'u17', type: 'twee', v: KV + '<br>Bij K-vangst ontstaat een lege plek in de K-schil. Een elektron uit een hogere schil valt daarin terug.<br><b>Wat zendt het atoom daarna uit?</b>', o1: ['Röntgenstraling (fotonen)', 'Een positron (β⁺-deeltje)', 'Een α-deeltje uit de kern'], a1: 0,
      o2: ['Het elektron verliest energie als het naar een lagere schil gaat; die komt vrij als een foton', 'Bij K-vangst verandert een proton in een neutron; daarbij komt ook altijd een positron vrij', 'De kern wordt te zwaar', 'De kern kan het gevangen elektron niet vasthouden en zendt het meteen weer uit'], a2: 0,
      fb1: [null, 'Er komt bij K-vangst geen positron vrij.', 'Het massagetal verandert niet.'], fb2: [null, 'Dat is β⁺-verval, iets anders.', 'Nee.', 'Nee, het is opgenomen in de kern.'], uitleg: 'De vrijgekomen energie gaat als röntgenfoton weg. Zo kun je K-vangst meten, hoewel er geen deeltje uit de kern komt.' },
    { id: 'u18', v: 'Bij β⁻-verval, β⁺-verval en K-vangst blijft het massagetal gelijk. <b>Bij welke twee ontstaat dezelfde dochterkern?</b>', o: ['β⁺-verval en K-vangst', 'β⁻-verval en K-vangst', 'β⁻-verval en β⁺-verval', 'Bij alle drie'], a: 0, fb: [null, 'β⁻: <i>Z</i> + 1; K-vangst: <i>Z</i> − 1.', 'β⁻: <i>Z</i> + 1; β⁺: <i>Z</i> − 1.', 'Nee.'], uitleg: 'Bij β⁺-verval en K-vangst wordt een proton een neutron: <i>Z</i> − 1. Bij β⁻-verval wordt een neutron een proton: <i>Z</i> + 1.' }
    /* /VWO-EXTRA */
  ])},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Kernreacties aanvullen, K-vangst, moederkern terugzoeken, vervalreeksen en verval in meerdere stappen.',
    templates: V.neem('h4h5-2', 'gevorderd', ['g-reactie', 'g-moeder', 'g-reeks', 'g-stappen', 'g-straling'], { beta: true }).concat([
    /* VWO-EXTRA */
    { id: 'g-kvangst', titel: 'Vergelijking bij K-vangst', steun: ['b-pluskern'], gen(H) {
        const i = ia(H.kies(KVANG)), Z = i.Z - 1, goed = `${not(i.A, i.Z)} + ${E_} → ${not(i.A, Z)}`;
        const o = K.opties(goed, [`${not(i.A, i.Z)} → ${E_} + ${not(i.A, i.Z + 1)}`, `${not(i.A, i.Z)} + ${E_} → ${not(i.A, i.Z + 1)}`, `${not(i.A, i.Z)} + ${E_} → ${not(i.A + 1, i.Z)}`, `${not(i.A, i.Z)} + ${E_} → ${not(i.A - 1, Z)}`]);
        return { mc: true, v: `${KV}<br>${i.naam} vervalt door K-vangst (BiNaS tabel 25A).<br><b>Welke vergelijking is goed?</b>`, o,
          uitleg: `Het elektron staat nu vóór de pijl.<br>1 ${not(i.A, i.Z)} + ${E_} → <sup>A</sup><sub>Z</sub>X<br>2 ${i.Z} − 1 = <i>Z</i> → <i>Z</i> = ${Z} en dat is ${K.NAAM[Z]} (${K.SYM[Z]})<br>3 ${i.A} + 0 = <i>A</i> → <i>A</i> = ${i.A}<br>4 ${goed}` }; } },
    { id: 'g-reactie2', titel: 'Kernreactie aanvullen (vwo)', steun: ['b-deeltje', 'b-Znieuw'], gen(H) {
        const R = H.kies(REACTIES), kant = H.kies(['r', 'r', 'l']), lijst = R[kant], idx = H.int(0, lijst.length - 1), d = lijst[idx];
        if (d[1] === 0 && kant === 'l') return this.gen(H);
        const goed = naamAZ(d[1], d[2]);
        const kand = [[d[1], d[2] + 1], [d[1], d[2] - 1], [d[1] + 1, d[2]], [d[1] - 1, d[2]], [d[1] + 1, d[2] + 1], [d[1] + 4, d[2] + 2]].map(([a, z]) => a >= 0 ? naamAZ(a, z) : null).filter(Boolean);
        const toon = k => R[k].map((x, j) => (k === kant && j === idx) ? (x[0] > 1 ? x[0] + ' ' : '') + '<b>…</b>' : deel(x)).join(' + ');
        const rest = lijst.filter((x, j) => j !== idx), ander = kant === 'r' ? 'l' : 'r';
        const SA = somA(R[ander]) - somA(rest), SZ = somZ(R[ander]) - somZ(rest);
        return { mc: true, v: `${R.t}<br>${toon('l')} → ${toon('r')}<br><b>Wat staat er op de puntjes${d[0] > 1 ? ' (per deeltje)' : ''}?</b>`, o: K.opties(goed, kand),
          uitleg: `Links en rechts moeten de som van de massagetallen en de som van de atoomnummers gelijk zijn.<br>Op de puntjes${d[0] > 1 ? ' samen (' + d[0] + ' deeltjes)' : ''}: <i>A</i> = ${SA}, <i>Z</i> = ${SZ}${d[0] > 1 ? ' → per deeltje <i>A</i> = ' + d[1] + ', <i>Z</i> = ' + d[2] : ''}.<br>Dat is ${goed}: ${R.l.map(deel).join(' + ')} → ${R.r.map(deel).join(' + ')}` }; } },
    { id: 'g-drie', titel: 'Verval in drie stappen (α, β⁻, β⁺ of K-vangst)', steun: ['b-dochter', 'b-pluskern'], gen(H) {
        const start = ia(H.kies(['U-238', 'Th-232', 'Ra-226', 'Pu-239', 'Am-241', 'U-233', 'Np-237', 'Bi-212', 'Rn-222']));
        const soorten = ['α', 'β⁻', 'β⁺', 'K-vangst'], st = [H.kies(soorten), H.kies(soorten), H.kies(soorten)];
        if (!st.some(s => s === 'β⁺' || s === 'K-vangst')) st[H.int(0, 2)] = H.kies(['β⁺', 'K-vangst']);
        let A = start.A, Z = start.Z; const stap = [];
        st.forEach(s => { if (s === 'α') { A -= 4; Z -= 2; } else if (s === 'β⁻') Z += 1; else Z -= 1; stap.push(kort(A, Z)); });
        const goed = kort(A, Z), fout = [kort(A, Z + 2), kort(A, Z - 1), kort(A, Z + 1), kort(A + 4, Z), kort(A - 4, Z - 2), kort(A, Z - 2)];
        return { mc: true, v: `${start.naam} (<i>Z</i> = ${start.Z}) vervalt in drie stappen: eerst ${st[0]}, dan ${st[1]} en daarna ${st[2]}.${st.includes('K-vangst') ? '<br>' + KV : ''}<br><b>Welke kern ontstaat er na de drie stappen?</b>`, o: K.opties(goed, fout),
          uitleg: `α: <i>A</i> − 4, <i>Z</i> − 2. β⁻: <i>Z</i> + 1. β⁺ en K-vangst: <i>Z</i> − 1. Bij β en K-vangst blijft <i>A</i> gelijk.<br>${start.naam} → ${stap.join(' → ')}.<br>Na drie stappen: <i>A</i> = ${A}, <i>Z</i> = ${Z} (${K.NAAM[Z]}): ${goed}.` }; } },
    { id: 'g-tussen', titel: 'Welke kern zit ertussen?', steun: ['b-dochter'], gen(H) {
        /* naar Toets A: renium-184 → (β⁻) X → (α) hafnium-180 */
        const P = H.kies([['Re-184', 'β⁻', 'α'], ['Bi-212', 'β⁻', 'α'], ['Bi-212', 'α', 'β⁻'], ['Pb-214', 'β⁻', 'β⁻'], ['Ra-226', 'α', 'α'], ['Po-218', 'α', 'β⁻'], ['Th-228', 'α', 'α'], ['Na-22', 'β⁺', 'β⁻'], ['U-239', 'β⁻', 'β⁻']]);
        const i = ia(P[0]), d1 = { A: P[1] === 'α' ? i.A - 4 : i.A, Z: P[1] === 'α' ? i.Z - 2 : P[1] === 'β⁻' ? i.Z + 1 : i.Z - 1 };
        const d2 = { A: P[2] === 'α' ? d1.A - 4 : d1.A, Z: P[2] === 'α' ? d1.Z - 2 : P[2] === 'β⁻' ? d1.Z + 1 : d1.Z - 1 };
        const goed = kort(d1.A, d1.Z), fout = [kort(d2.A, d2.Z), kort(d1.A, d1.Z + 2), kort(d1.A + 4, d1.Z), kort(i.A, i.Z - 1), kort(d1.A, d1.Z - 1)];
        return { mc: true, v: `${i.naam} vervalt door ${P[1]}-verval tot een radioactieve isotoop. Die vervalt door ${P[2]}-verval tot ${kort(d2.A, d2.Z)}.<br><b>Welke isotoop zit ertussen?</b>`, o: K.opties(goed, fout),
          uitleg: `Stap 1 (${P[1]}): ${not(i.A, i.Z)} → ${P[1] === 'α' ? A_ : P[1] === 'β⁻' ? E_ : POS} + ${not(d1.A, d1.Z)}<br>Stap 2 (${P[2]}): ${not(d1.A, d1.Z)} → ${P[2] === 'α' ? A_ : P[2] === 'β⁻' ? E_ : POS} + ${not(d2.A, d2.Z)}<br>Ertussen zit dus ${goed}.` }; } }
    /* /VWO-EXTRA */
  ])}
  ]
};
})();
