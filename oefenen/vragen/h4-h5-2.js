/* Individueel oefenen – HAVO 4 · H5 Radioactiviteit · §5.2 Radioactief verval
   Bron: Polaris natuurkunde havo 4, blz. 150–155. Gebruikt window.H4H5 uit h4-h5-1.js.
   Op verzoek van Sjoerd: kernreacties die geen spontaan verval zijn (neutronvangst, beschieten met
   protonen/α-deeltjes, splijting, fusie) alleen in Leg uit en Rekenen – gevorderd, niet in de theorieset. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, nuc = K.nuc;
const A_ = K.ALFAD, E_ = K.ELEK, N_ = K.NEUT, P_ = K.PROT, G_ = K.GAM;
/* deeltjes voor 'welk deeltje?' */
const DEELTJES = { a: [4, 2, 'He', 'een α-deeltje (' + A_ + ')'], b: [0, -1, 'e', 'een elektron / β-deeltje (' + E_ + ')'], n: [1, 0, 'n', 'een neutron (' + N_ + ')'], p: [1, 1, 'p', 'een proton (' + P_ + ')'], g: [0, 0, 'γ', 'alleen γ-straling (' + G_ + ')'] };
/* kernreacties (geen spontaan verval): links en rechts als [aantal, A, Z, symbool] */
const REACTIES = [
  { t: 'Bismut-209 wordt beschoten met neutronen; er ontstaat bismut-210 (opgave 38).', l: [[1, 209, 83, 'Bi'], [1, 1, 0, 'n']], r: [[1, 210, 83, 'Bi']] },
  { t: 'Een neutron uit de kosmische straling treft een stikstof-14-kern; er ontstaat koolstof-14 en nog een deeltje (opgave 39).', l: [[1, 14, 7, 'N'], [1, 1, 0, 'n']], r: [[1, 14, 6, 'C'], [1, 1, 1, 'p']] },
  { t: 'Een stikstof-14-kern neemt een neutron op; er ontstaan tritium en koolstof-12 (opgave 51).', l: [[1, 14, 7, 'N'], [1, 1, 0, 'n']], r: [[1, 3, 1, 'H'], [1, 12, 6, 'C']] },
  { t: 'U-238 vangt een neutron in (opgave 42).', l: [[1, 238, 92, 'U'], [1, 1, 0, 'n']], r: [[1, 239, 92, 'U']] },
  { t: 'Splijting van uraan-235 door een neutron (opgave 42).', l: [[1, 235, 92, 'U'], [1, 1, 0, 'n']], r: [[1, 144, 56, 'Ba'], [1, 89, 36, 'Kr'], [3, 1, 0, 'n']] },
  { t: 'Splijting van uraan-235 door een neutron, waarbij strontium-94 en xenon-140 ontstaan.', l: [[1, 235, 92, 'U'], [1, 1, 0, 'n']], r: [[1, 94, 38, 'Sr'], [1, 140, 54, 'Xe'], [2, 1, 0, 'n']] },
  { t: 'Molybdeen-98 wordt in een reactor beschoten met neutronen; er ontstaat molybdeen-99.', l: [[1, 98, 42, 'Mo'], [1, 1, 0, 'n']], r: [[1, 99, 42, 'Mo']] },
  { t: 'Zink-70 wordt beschoten met protonen; er ontstaan koper-67 en nog een deeltje.', l: [[1, 70, 30, 'Zn'], [1, 1, 1, 'p']], r: [[1, 67, 29, 'Cu'], [1, 4, 2, 'He']] },
  { t: 'Kobalt-59 vangt een neutron in; er ontstaat kobalt-60.', l: [[1, 59, 27, 'Co'], [1, 1, 0, 'n']], r: [[1, 60, 27, 'Co']] },
  { t: 'Aluminium-27 wordt beschoten met α-deeltjes; er ontstaan fosfor-30 en een neutron.', l: [[1, 27, 13, 'Al'], [1, 4, 2, 'He']], r: [[1, 30, 15, 'P'], [1, 1, 0, 'n']] },
  { t: 'Beryllium-9 wordt beschoten met α-deeltjes; er ontstaan koolstof-12 en een neutron.', l: [[1, 9, 4, 'Be'], [1, 4, 2, 'He']], r: [[1, 12, 6, 'C'], [1, 1, 0, 'n']] },
  { t: 'In de zon smelt een deuteriumkern samen met een proton (opgave 28).', l: [[1, 2, 1, 'H'], [1, 1, 1, 'p']], r: [[1, 3, 2, 'He']] },
  { t: 'In de zon smelten twee helium-3-kernen samen tot een helium-4-kern en twee andere deeltjes (opgave 28).', l: [[2, 3, 2, 'He']], r: [[1, 4, 2, 'He'], [2, 1, 1, 'p']] }
];
const deel = d => (d[0] > 1 ? d[0] + ' ' : '') + nuc(d[1], d[2], d[3]);
const toon = (R, kant, idx) => { const s = k => R[k].map((d, j) => (k === kant && j === idx) ? (d[0] > 1 ? d[0] + ' ' : '') + '<b>…</b>' : deel(d)).join(' + '); return s('l') + ' → ' + s('r'); };
const somA = k => k.reduce((s, d) => s + d[0] * d[1], 0), somZ = k => k.reduce((s, d) => s + d[0] * d[2], 0);
/* foute varianten van een ontbrekende kern/deeltje */
function fouteKern(A, Z) {
  const zz = z => (z >= 0 && z < K.SYM.length) ? z : null;
  const r = [[A, zz(Z + 1)], [A, zz(Z - 1)], [A + 1, Z], [A - 1, Z], [A + 4, zz(Z + 2)], [A - 4, zz(Z - 2)]].filter(x => x[1] != null && x[0] > 0);
  const naam = (a, z) => z === 0 ? nuc(a, 0, 'n') : (a === 1 && z === 1) ? nuc(1, 1, 'p') : nuc(a, z, K.SYM[z]);
  return { goed: naam(A, Z), fout: r.map(([a, z]) => naam(a, z)) };
}
/* vervalreeksen (begin en eind) */
const REEKS = [['U-238', 'Pb-206'], ['U-235', 'Pb-207'], ['Th-232', 'Pb-208'], ['Ra-226', 'Pb-206'], ['Rn-222', 'Pb-210'], ['Th-234', 'Pb-206'], ['Np-237', 'Bi-209'], ['Ra-228', 'Pb-208']];
const sp = n => K.iso(n);

window.OEFENSETS['h4h5-2'] = {
  titel: '§5.2 Radioactief verval',
  boek: 'Polaris havo 4, §5.2 (blz. 150–151)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Ioniserende straling, α-, β- en γ-straling, radioactief verval en de vervalvergelijking.',
    items: [
    { id: 't01', v: 'Wat is een radioactieve stof?', o: ['Een stof waarvan de atoomkernen spontaan straling kunnen uitzenden', 'Een stof waarvan de atomen licht geven als het donker wordt', 'Een stof die straling uit de omgeving opneemt en vasthoudt', 'Een stof met veel elektronen'], a: 0, fb: [null, 'Dat kan, maar is niet de definitie.', 'Dan wordt een stof niet radioactief.', 'Nee.'], uitleg: 'Radioactieve stoffen: de kernen zenden spontaan straling uit.' },
    { id: 't02', v: 'Waarom heet de straling van radioactieve stoffen ‘ioniserende straling’?', o: ['Ze kan elektronen uit atomen verwijderen, zodat er ionen ontstaan', 'Ze bestaat zelf uit ionen, die met grote snelheid bewegen', 'Ze komt uit ionen', 'Ze maakt de atomen die ze raakt ook zelf radioactief'], a: 0, uitleg: 'De straling maakt een ion en een los elektron (figuur 5.5).' },
    { id: 't03', v: 'Waarom wordt ioniserende straling ook wel ‘kernstraling’ genoemd?', o: ['Omdat ze afkomstig is uit de atoomkernen', 'Omdat ze atoomkernen kapotmaakt', 'Omdat ze in kerncentrales wordt gemaakt', 'Omdat ze uit protonen bestaat'], a: 0, uitleg: 'De straling komt uit de kern van het atoom.' },
    { id: 't04', v: 'Waaruit bestaat α-straling?', o: ['Heliumkernen (' + A_ + ')', 'Elektronen', 'Elektromagnetische straling', 'Neutronen'], a: 0, fb: [null, 'Dat is β-straling.', 'Dat is γ-straling.', 'Nee.'], uitleg: 'α-deeltje = heliumkern: 2 protonen en 2 neutronen.' },
    { id: 't05', v: 'Waaruit bestaat β-straling?', o: ['Elektronen', 'Heliumkernen', 'Protonen', 'Elektromagnetische straling'], a: 0, uitleg: 'β-straling bestaat uit elektronen (' + E_ + ').' },
    { id: 't06', v: 'Wat is γ-straling?', o: ['Elektromagnetische straling', 'Een stroom elektronen', 'Een stroom heliumkernen', 'Een stroom neutronen'], a: 0, uitleg: 'γ-straling is elektromagnetische straling, zonder massa en zonder lading.' },
    { id: 't07', v: 'Wat is radioactief verval?', o: ['Een instabiele kern zendt α- of β-straling uit, waardoor een isotoop van een andere atoomsoort ontstaat', 'Een instabiel atoom verliest een elektron uit de buitenste schil, waardoor een positief ion ontstaat', 'Een stof wordt na verloop van tijd minder giftig', 'Een stabiele kern neemt een neutron op uit de omgeving, waardoor een zwaardere isotoop ontstaat'], a: 0, uitleg: 'Bij α- of β-verval verandert het aantal protonen: er ontstaat een ander element.' },
    { id: 't08', v: 'Waar vind je welke soort straling een radioactieve isotoop uitzendt?', o: ['In de isotopentabel van je tabellenboek', 'In het periodiek systeem', 'Dat kun je afleiden uit het massagetal', 'Alle radioactieve isotopen zenden α-straling uit'], a: 0, uitleg: 'De isotopentabel geeft per isotoop de soort straling (en de halveringstijd).' },
    { id: 't09', v: 'Wat moet bij een vervalvergelijking vóór en na de pijl gelijk zijn?', o: ['De som van de atoomnummers én de som van de massagetallen', 'Alleen de som van de massagetallen; de atoomnummers niet', 'Alleen de som van de atoomnummers; de massa verandert', 'Het aantal atomen'], a: 0, uitleg: 'Stap 2 en 3: Σ<i>Z</i> en Σ<i>A</i> zijn links en rechts gelijk.' },
    { id: 't10', v: 'Wat verandert er aan de kern bij α-verval?', o: ['Het atoomnummer daalt 2, het massagetal daalt 4', 'Het atoomnummer daalt 4, het massagetal daalt 2', 'Het atoomnummer stijgt 1, het massagetal blijft gelijk', 'Er verandert niets'], a: 0, fb: [null, 'Andersom: de heliumkern heeft <i>A</i> = 4 en <i>Z</i> = 2.', 'Dat is β-verval.', 'Dat is γ-straling.'], uitleg: 'Er gaan 2 protonen en 2 neutronen weg: <i>Z</i> − 2, <i>A</i> − 4.' },
    { id: 't11', v: 'Wat verandert er aan de kern bij β-verval?', o: ['Het atoomnummer stijgt 1, het massagetal blijft gelijk', 'Het atoomnummer daalt 1, het massagetal blijft gelijk', 'Het massagetal daalt 1', 'Het atoomnummer daalt 2'], a: 0, fb: [null, 'Er komt juist een proton bij.', 'Het aantal kerndeeltjes blijft gelijk.', 'Dat hoort bij α-verval.'], uitleg: 'Een neutron wordt een proton: <i>Z</i> + 1, <i>A</i> gelijk.' },
    { id: 't12', v: 'Hoe ontstaat het elektron bij β-verval?', o: ['Een neutron in de kern valt uiteen in een proton en een elektron', 'Een elektron uit de binnenste schil wordt door de kern weggeschoten', 'Een proton in de kern valt uiteen in een neutron en een elektron', 'Twee neutronen botsen'], a: 0, fb: [null, 'Dan zou de kern niet veranderen.', 'Een proton is positief; daar kan geen negatief elektron plus een neutraal neutron uit.', 'Nee.'], uitleg: N_ + ' → ' + E_ + ' + ' + P_ + '.' },
    { id: 't13', v: 'Hoe noteer je een elektron in een vervalvergelijking?', o: [E_, nuc(1, -1, 'e'), nuc(0, 1, 'e'), nuc(-1, 0, 'e')], a: 0, uitleg: 'Massagetal 0 (verwaarloosbare massa), ‘atoomnummer’ −1 (negatieve lading).' },
    { id: 't14', v: 'Hoe noteer je een neutron?', o: [N_, nuc(0, 1, 'n'), nuc(1, 1, 'n'), nuc(0, 0, 'n')], a: 0, uitleg: 'Neutron: massagetal 1, lading 0 → ' + N_ + '.' },
    { id: 't15', v: 'Hoe noteer je een proton?', o: [P_, nuc(1, 0, 'p'), nuc(0, 1, 'p'), nuc(2, 1, 'p')], a: 0, uitleg: 'Proton: massagetal 1, lading +1 → ' + P_ + '.' },
    { id: 't16', v: 'Hoe noteer je γ-straling in een vervalvergelijking?', o: [G_, nuc(1, 0, 'γ'), nuc(0, -1, 'γ'), nuc(4, 2, 'γ')], a: 0, uitleg: 'γ-straling heeft geen massa en geen lading: ' + G_ + '.' },
    { id: 't17', v: 'Welk effect heeft het uitzenden van γ-straling op het atoomnummer en het massagetal?', o: ['Geen: beide blijven gelijk', 'Het atoomnummer stijgt 1', 'Het massagetal daalt 4', 'Beide dalen 1'], a: 0, uitleg: 'γ-straling heeft geen lading en geen massa.' },
    { id: 't18', v: 'Hoe heet een isotoop die β-straling uitzendt?', o: ['Een β-straler', 'Een β-deeltje', 'Een β-kern', 'Een β-isotoop'], a: 0, uitleg: 'α-straler, β-straler: de isotoop die de straling uitzendt.' },
    { id: 't19', v: 'Welke soort straling bestaat uit de zwaarste deeltjes?', o: ['α-straling', 'β-straling', 'γ-straling', 'Ze zijn even zwaar'], a: 0, uitleg: 'Een heliumkern (4 u) is veel zwaarder dan een elektron; γ-straling heeft geen massa.' },
    { id: 't20', v: 'Welke soort straling is negatief geladen?', o: ['β-straling', 'α-straling', 'γ-straling', 'Geen van drieën'], a: 0, uitleg: 'β: elektronen (−1 e); α: +2 e; γ: geen lading.' },
    { id: 't21', v: 'Wat is stap 1 bij het opstellen van een vervalvergelijking?', o: ['Vóór de pijl de vervallende kern, na de pijl het uitgezonden deeltje en de nieuwe kern (ᴬ_Z X)', 'Het atoomnummer van de nieuwe kern uitrekenen door de atoomnummers van elkaar af te trekken', 'Het element van de nieuwe kern opzoeken in het periodiek systeem met behulp van het massagetal', 'De halveringstijd opzoeken'], a: 0, uitleg: 'Daarna: Σ<i>Z</i> gelijk → <i>Z</i> en element; Σ<i>A</i> gelijk → <i>A</i>; alles opschrijven.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Vervalvergelijkingen van α- en β-stralers, de nieuwe kern en het uitgezonden deeltje.',
    templates: [
    { id: 'b-alfa', titel: 'Vervalvergelijking van een α-straler', gen(H) {
        const i = sp(H.kies(K.ALFA)), d = K.dochter(i);
        return { mc: true, v: `${i.naam} is een α-straler.<br><b>Welke vervalvergelijking is goed?</b>`, o: K.opties(K.vgl(i), K.vglFout(i)),
          uitleg: `1 ${K.notatie(i)} → ${A_} + <sup>A</sup><sub>Z</sub>X<br>2 ${i.Z} = 2 + <i>Z</i> → <i>Z</i> = ${d.Z} en dat is ${K.NAAM[d.Z]} (${K.SYM[d.Z]})<br>3 ${i.A} = 4 + <i>A</i> → <i>A</i> = ${d.A}<br>4 ${K.vgl(i)}` }; } },
    { id: 'b-beta', titel: 'Vervalvergelijking van een β-straler', gen(H) {
        const i = sp(H.kies(K.BETA)), d = K.dochter(i);
        return { mc: true, v: `${i.naam} is een β-straler.<br><b>Welke vervalvergelijking is goed?</b>`, o: K.opties(K.vgl(i), K.vglFout(i)),
          uitleg: `1 ${K.notatie(i)} → ${E_} + <sup>A</sup><sub>Z</sub>X<br>2 ${i.Z} = −1 + <i>Z</i> → <i>Z</i> = ${d.Z} en dat is ${K.NAAM[d.Z]} (${K.SYM[d.Z]})<br>3 ${i.A} = 0 + <i>A</i> → <i>A</i> = ${d.A}<br>4 ${K.vgl(i)}` }; } },
    { id: 'b-dochter', titel: 'Welke kern ontstaat?', gen(H) {
        const i = sp(H.kies(Object.keys(K.ISO).filter(k => K.ISO[k].s))), d = K.dochter(i), w = i.s === 'α' ? 'α-straler' : 'β-straler';
        const goed = K.kort(d.A, d.Z), fout = [K.kort(d.A, i.s === 'α' ? i.Z + 2 : i.Z - 1), K.kort(i.A, i.s === 'α' ? i.Z - 2 : i.Z - 1), K.kort(i.s === 'α' ? i.A - 2 : i.A - 1, i.s === 'α' ? i.Z - 4 : i.Z + 1), K.kort(i.A, i.Z + 1), K.kort(i.A - 4, i.Z - 2)];
        return { mc: true, v: `${i.naam} (atoomnummer ${i.Z}) is een ${w}.<br><b>Welke isotoop ontstaat er bij het verval?</b>`, o: K.opties(goed, fout),
          uitleg: i.s === 'α' ? `α-verval: <i>Z</i> = ${i.Z} − 2 = ${d.Z} (${K.NAAM[d.Z]}), <i>A</i> = ${i.A} − 4 = ${d.A}. Dus ${goed}.` : `β-verval: <i>Z</i> = ${i.Z} + 1 = ${d.Z} (${K.NAAM[d.Z]}), <i>A</i> blijft ${d.A}. Dus ${goed}.` }; } },
    { id: 'b-Znieuw', titel: 'Atoomnummer en massagetal van de nieuwe kern', gen(H) {
        const i = sp(H.kies(Object.keys(K.ISO).filter(k => K.ISO[k].s))), d = K.dochter(i), wat = H.kies(['Z', 'A']);
        const goed = wat === 'Z' ? d.Z : d.A, kand = wat === 'Z' ? (i.s === 'α' ? [i.Z + 2, i.Z - 4, i.Z] : [i.Z - 1, i.Z, i.Z + 2]) : (i.s === 'α' ? [i.A - 2, i.A, i.A + 4] : [i.A - 1, i.A + 1, i.A - 4]);
        const vgl = `${K.notatie(i)} → ${i.s === 'α' ? A_ : E_} + <sup>A</sup><sub>Z</sub>X`;
        return { mc: true, v: `${vgl}<br><b>Hoe groot is ${wat === 'Z' ? 'het atoomnummer <i>Z</i>' : 'het massagetal <i>A</i>'} van de nieuwe kern?</b>`, o: K.getalOpties(goed, kand),
          uitleg: wat === 'Z' ? `Som van de atoomnummers: ${i.Z} = ${i.s === 'α' ? '2' : '−1'} + <i>Z</i> → <i>Z</i> = ${d.Z}.` : `Som van de massagetallen: ${i.A} = ${i.s === 'α' ? '4' : '0'} + <i>A</i> → <i>A</i> = ${d.A}.` }; } },
    { id: 'b-deeltje', titel: 'Welk deeltje wordt uitgezonden?', gen(H) {
        const i = sp(H.kies(Object.keys(K.ISO).filter(k => K.ISO[k].s))), d = K.dochter(i), goedK = i.s === 'α' ? 'a' : 'b';
        const o = K.opties(DEELTJES[goedK][3], ['a', 'b', 'n', 'p', 'g'].filter(k => k !== goedK).map(k => DEELTJES[k][3]));
        return { mc: true, v: `${K.notatie(i)} → … + ${nuc(d.A, d.Z, K.SYM[d.Z])}<br><b>Welk deeltje staat er op de puntjes?</b>`, o,
          uitleg: `Massagetal: ${i.A} − ${d.A} = ${i.A - d.A}. Atoomnummer: ${i.Z} − ${d.Z} = ${i.Z - d.Z}. Het deeltje is dus ${i.s === 'α' ? A_ + ': α-straling' : E_ + ': β-straling'}.` }; } },
    { id: 'b-gamma', titel: 'Verval met γ-straling', gen(H) {
        const i = sp(H.kies(K.BETA)), d = K.dochter(i), goed = K.vgl(i) + ' + ' + G_;
        const o = K.opties(goed, [`${K.notatie(i)} → ${E_} + ${nuc(d.A, d.Z + 1, K.SYM[d.Z + 1])} + ${G_}`, `${K.notatie(i)} → ${E_} + ${nuc(d.A - 1, d.Z, K.SYM[d.Z])} + ${nuc(1, 0, 'γ')}`, `${K.notatie(i)} → ${nuc(d.A, d.Z, K.SYM[d.Z])} + ${G_}`]);
        return { mc: true, v: `${i.naam} zendt bij zijn verval β-straling en γ-straling uit.<br><b>Welke vergelijking is goed?</b>`, o,
          uitleg: `γ-straling (${G_}) verandert <i>A</i> en <i>Z</i> niet. Het β-verval geeft <i>Z</i> + 1 = ${d.Z} (${K.SYM[d.Z]}) en <i>A</i> = ${d.A}: ${goed}.` }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Wat gebeurt er in de kern bij verval? Vervalreeksen en kernreacties.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een isotoop zendt β-straling uit.<br><b>Wat gebeurt er met het massagetal?</b>', o1: ['Dat blijft gelijk', 'Dat wordt 1 kleiner', 'Dat wordt 1 groter'], a1: 0,
      o2: ['Een neutron verandert in een proton; het aantal kerndeeltjes blijft gelijk', 'Er verdwijnt een elektron uit de kern, dus er is een deeltje minder', 'Er komt een proton bij, dus een deeltje meer', 'Het elektron heeft massagetal 1'], a2: 0,
      fb1: [null, 'Een elektron is geen kerndeeltje.', 'Er verdwijnt ook een neutron.'], fb2: [null, 'Het elektron telt niet mee in het massagetal.', 'Er verdwijnt tegelijk een neutron.', 'Massagetal 0.'], uitleg: 'β-verval: ' + N_ + ' → ' + P_ + ' + ' + E_ + '. Eén neutron minder, één proton meer: <i>A</i> gelijk, <i>Z</i> + 1.' },
    { id: 'u02', type: 'twee', v: 'Veel isotopen zenden naast α- of β-straling ook γ-straling uit.<br><b>Verandert de γ-straling iets aan de nieuwe kern?</b>', o1: ['Nee, <i>A</i> en <i>Z</i> blijven gelijk', 'Ja, <i>Z</i> wordt 1 kleiner', 'Ja, <i>A</i> wordt 4 kleiner'], a1: 0,
      o2: ['γ-straling is elektromagnetische straling zonder massa en zonder lading', 'γ-straling bestaat uit neutronen: die hebben wel massa maar geen lading', 'γ-straling neemt een proton uit de kern mee, zonder massa over te dragen', 'γ-straling is zwaarder dan α-straling'], a2: 0,
      fb1: [null, 'Waarom zou er een proton verdwijnen?', 'γ heeft geen massa.'], fb2: [null, 'Nee.', 'Nee.', 'Zij heeft geen massa.'], uitleg: 'De kern geeft alleen energie af: ' + G_ + '.' },
    { id: 'u03', type: 'twee', v: 'Lord Kelvin dacht dat radium geen element was, maar een mengsel van lood en helium.<br><b>Hoe kwam hij daarop?</b>', o1: ['Radium zendt α-deeltjes (heliumkernen) uit en vervalt uiteindelijk tot lood', 'Radium is zwaarder dan lood en moet dus lood en nog iets lichters bevatten', 'Radium heeft een dichtheid die tussen die van lood en helium in ligt'], a1: 0,
      o2: ['Er ontstaan helium en lood uit radium, alsof het er al in zat', 'Radium en lood hebben hetzelfde atoomnummer, helium niet', 'Helium is radioactief', 'Lood zendt α-straling uit, en dat zijn heliumkernen'], a2: 0,
      fb1: [null, 'Dat verklaart het helium niet.', 'Radium is een metaal.'], fb2: [null, 'Radium: 88, lood: 82.', 'Helium is stabiel.', 'Lood-206 is stabiel.'], uitleg: 'Bij α-verval komt helium vrij, en de vervalreeks eindigt bij lood. Toch is radium een element: de kern verandert pas door het verval.' },
    { id: 'u04', type: 'twee', v: 'Radium-226 vervalt via een reeks tot lood-206 (α- en β-verval).<br><b>Hoeveel α-deeltjes worden er uitgezonden?</b>', o1: ['5', '4', '20', '6'], a1: 0,
      o2: ['Alleen α-verval verandert het massagetal, steeds met 4: (226 − 206)/4 = 5', 'Alleen α-verval verandert het atoomnummer, dat daalt met 88 − 82 = 6', 'Het massagetal daalt met 226 − 206 = 20, en elk deeltje neemt 1 mee: 20', 'Elk verval geeft 1 α-deeltje: 4 stappen'], a2: 0,
      fb1: [null, 'Dat is het aantal β-deeltjes.', 'Elk α-deeltje neemt 4 kerndeeltjes mee.', 'Bij β-verval verandert <i>Z</i> ook.'], fb2: [null, 'Bij β-verval stijgt <i>Z</i> weer.', 'Per α-deeltje gaat <i>A</i> met 4 omlaag.', 'Niet elk verval is α.'], uitleg: '5 α-deeltjes: <i>Z</i> zou 88 − 10 = 78 worden; om op 82 te komen zijn 4 β-vervallen nodig.' },
    { id: 'u05', type: 'twee', v: 'Marie Curie vond radium en polonium in hetzelfde gesteente.<br><b>Ligt dat voor de hand?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Polonium ontstaat in de vervalreeks van radium', 'Radium en polonium zijn isotopen', 'Polonium vervalt tot radium', 'Alle elementen komen in hetzelfde gesteente voor'], a2: 0,
      fb1: [null, 'Kijk naar de vervalreeks.'], fb2: [null, 'Verschillende atoomnummers.', 'Andersom.', 'Nee.'], uitleg: 'Ra-226 → Rn-222 → Po-218 → … → Po-210: zolang er radium is, ontstaat er polonium.' },
    { id: 'u06', type: 'twee', v: 'Rb-87 in maanstenen vervalt tot het stabiele Sr-87. Er komt één deeltje vrij.<br><b>Welk deeltje?</b>', o1: ['Een elektron', 'Een neutron', 'Een proton', 'Een α-deeltje'], a1: 0,
      o2: ['<i>A</i> blijft 87, <i>Z</i> gaat van 37 naar 38: β-verval', '<i>A</i> blijft gelijk, dus er gaat een neutron weg', '<i>Z</i> stijgt, dus er komt een proton vrij', 'Rubidium is een zwaar element en zendt α uit'], a2: 0,
      fb1: [null, 'Dan zou <i>A</i> veranderen.', 'Dan zou <i>Z</i> dalen.', 'Dan zou <i>A</i> met 4 dalen.'], fb2: [null, 'Een neutron heeft massagetal 1.', 'Een proton dat wegvliegt laat <i>Z</i> juist dalen.', 'Kijk naar <i>A</i> en <i>Z</i>.'], uitleg: nuc(87, 37, 'Rb') + ' → ' + E_ + ' + ' + nuc(87, 38, 'Sr') + '.' },
    { id: 'u07', type: 'twee', v: 'Bij de vorming van C-14 in de atmosfeer treft een neutron een N-14-kern. Er ontstaan C-14 en nog een deeltje.<br><b>Welk deeltje?</b>', o1: ['Een proton', 'Een elektron', 'Een neutron', 'Een α-deeltje'], a1: 0,
      o2: ['Links: <i>A</i> = 15, <i>Z</i> = 7. Rechts C-14 (<i>A</i> = 14, <i>Z</i> = 6): er ontbreekt <i>A</i> = 1, <i>Z</i> = 1', 'Bij verval komt altijd een elektron vrij, dus hier ook: dat heeft <i>Z</i> = −1', 'Het neutron botst alleen en komt er weer uit: links en rechts <i>A</i> = 1, <i>Z</i> = 0', 'Er moeten 4 kerndeeltjes uit'], a2: 0,
      fb1: [null, 'Dan klopt <i>A</i> niet.', 'Dan klopt <i>Z</i> niet.', 'Dan klopt <i>A</i> niet.'], fb2: [null, 'Dit is geen spontaan verval en het moet kloppen.', 'Dan klopt <i>Z</i> niet.', 'Reken het na.'], uitleg: nuc(14, 7, 'N') + ' + ' + N_ + ' → ' + nuc(14, 6, 'C') + ' + ' + P_ + '. Ook bij andere kernreacties zijn Σ<i>A</i> en Σ<i>Z</i> gelijk.' },
    { id: 'u08', type: 'twee', v: 'In een kernreactor vangt U-238 een neutron in. U-239 vervalt in twee stappen tot Pu-239 (<i>Z</i> = 94).<br><b>Is U-239 een α- of een β-straler?</b>', o1: ['β-straler', 'α-straler'], a1: 0,
      o2: ['Het massagetal blijft 239 en <i>Z</i> stijgt van 92 naar 94: twee keer β', 'Uraan is een zware kern, en alle zware kernen zenden α-deeltjes uit', 'Plutonium is zwaarder dan uraan', 'Bij α-verval stijgt <i>Z</i> met 2, van 92 naar 94: één keer α'], a2: 0,
      fb1: [null, 'Bij α zou <i>A</i> met 4 dalen.'], fb2: [null, 'Kijk naar wat er met <i>A</i> en <i>Z</i> gebeurt.', 'Dat zegt niets over de soort straling.', 'Bij α daalt <i>Z</i>.'], uitleg: 'U-239 → Np-239 → Pu-239: twee keer β-verval.' },
    { id: 'u09', type: 'twee', v: 'De wijzers van een horloge zijn bedekt met verf met tritium. De verf licht op als er elektronen doorheen schieten.<br><b>Waar komen die elektronen vandaan?</b>', o1: ['Uit de kernen van tritium (β-verval)', 'Uit de elektronenschil van tritium', 'Uit de batterij'], a1: 0,
      o2: [nuc(3, 1, 'H') + ' → ' + E_ + ' + ' + nuc(3, 2, 'He') + ': een neutron in de kern wordt een proton', 'Tritium zendt α-straling uit: twee protonen en twee neutronen verlaten samen de kern', 'Licht maakt elektronen vrij uit de verf', 'Het elektron uit de schil van waterstof wordt weggeschoten'], a2: 0,
      fb1: [null, 'Het elektron ontstaat in de kern.', 'Nee.'], fb2: [null, 'Tritium is een β-straler.', 'Het is andersom: de elektronen maken licht.', 'Het elektron ontstaat in de kern.'], uitleg: 'Tritium is een β-straler. De β-deeltjes laten de lichtgevende verf oplichten.' },
    { id: 'u10', type: 'twee', v: 'Radon-222 ontstaat in de bodem door het verval van een α-straler.<br><b>Welke isotoop is dat?</b>', o1: ['Radium-226', 'Polonium-218', 'Radon-226', 'Thorium-222'], a1: 0,
      o2: ['Terugrekenen: <i>Z</i> = 86 + 2 = 88 en <i>A</i> = 222 + 4 = 226', 'Na α-verval is <i>Z</i> 2 kleiner, dus de moederkern heeft <i>Z</i> = 84', 'Bij α-verval blijft het element hetzelfde', 'Het massagetal blijft gelijk bij α-verval'], a2: 0,
      fb1: [null, 'Polonium-218 ontstaat juist ná radon.', 'Het element verandert wel.', 'Het massagetal verandert wel.'], fb2: [null, 'De moederkern heeft juist meer protonen.', 'Nee.', 'Het daalt met 4.'], uitleg: nuc(226, 88, 'Ra') + ' → ' + A_ + ' + ' + nuc(222, 86, 'Rn') + '.' },
    { id: 'u11', v: 'Bij kernsplijting wordt U-235 beschoten met een neutron: ' + nuc(235, 92, 'U') + ' + ' + N_ + ' → ' + nuc(144, 56, 'Ba') + ' + ' + nuc(90, 36, 'Kr') + ' + … ' + N_ + '. <b>Hoeveel neutronen komen er vrij?</b>', o: ['2', '1', '3', '0'], a: 0, fb: [null, 'Tel de massagetallen: 236 links.', '144 + 90 + 3 = 237.', 'Dan klopt de som van de massagetallen niet.'], uitleg: 'Links 236; rechts 144 + 90 = 234 → nog 2 neutronen.' },
    { id: 'u12', v: 'Waarom ontstaat er bij α- of β-verval een ander element, en bij γ-straling niet?', o: ['Bij α en β verandert het aantal protonen in de kern, bij γ niet', 'Bij γ verandert alleen het massagetal', 'Bij α en β verandert het aantal elektronen in de schil', 'γ-straling komt niet uit de kern'], a: 0, fb: [null, 'Bij γ verandert niets aan <i>A</i> en <i>Z</i>.', 'Het element hangt af van de kern.', 'γ-straling komt wel uit de kern.'], uitleg: 'Het element wordt bepaald door <i>Z</i>. α: <i>Z</i> − 2; β: <i>Z</i> + 1; γ: geen verandering.' },
    { id: 'u13', v: 'In de reeks Rn-222 → Po-218 → Pb-214 → Bi-214 → Po-214 → Pb-210: <b>bij welke stap is er β-verval?</b>', o: ['Pb-214 → Bi-214', 'Rn-222 → Po-218', 'Po-218 → Pb-214', 'Po-214 → Pb-210'], a: 0, fb: [null, '<i>A</i> daalt 4: α.', '<i>A</i> daalt 4: α.', '<i>A</i> daalt 4: α.'], uitleg: 'β-verval: <i>A</i> blijft gelijk en <i>Z</i> stijgt 1 (Pb 82 → Bi 83, en Bi 83 → Po 84).' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Kernreacties aanvullen, moederkern terugzoeken, vervalreeksen en verval in meerdere stappen.',
    templates: [
    { id: 'g-reactie', titel: 'Kernreactie aanvullen', steun: ['b-deeltje', 'b-Znieuw'], gen(H) {
        const R = H.kies(REACTIES), kant = R.r.length > 1 || H.kies([true, true, false]) ? 'r' : 'l', lijst = R[kant];
        const idx = H.int(0, lijst.length - 1), d = lijst[idx];
        const fk = fouteKern(d[1], d[2]), o = K.opties(fk.goed, fk.fout);
        const ander = kant === 'r' ? 'l' : 'r', rest = R[kant].filter((x, j) => j !== idx);
        const SA = somA(R[ander]) - somA(rest), SZ = somZ(R[ander]) - somZ(rest);
        return { mc: true, v: `${R.t}<br>${toon(R, kant, idx)}<br><b>Wat staat er op de puntjes${d[0] > 1 ? ' (per deeltje)' : ''}?</b>`, o,
          uitleg: `Som van de massagetallen en van de atoomnummers moet links en rechts gelijk zijn.<br>Voor de puntjes${d[0] > 1 ? ' samen (' + d[0] + ' deeltjes)' : ''}: <i>A</i> = ${SA}, <i>Z</i> = ${SZ}${d[0] > 1 ? ' → per deeltje <i>A</i> = ' + d[1] + ', <i>Z</i> = ' + d[2] : ''}.<br>Dat is ${fk.goed}: ${R.l.map(deel).join(' + ')} → ${R.r.map(deel).join(' + ')}` }; } },
    { id: 'g-moeder', titel: 'Van welke kern komt hij?', steun: ['b-dochter'], gen(H) {
        const i = sp(H.kies(Object.keys(K.ISO).filter(k => K.ISO[k].s))), d = K.dochter(i), dn = K.kort(d.A, d.Z);
        const fout = i.s === 'α' ? [K.kort(d.A - 4, d.Z - 2), K.kort(d.A + 4, d.Z - 2), K.kort(d.A + 2, d.Z + 4)] : [K.kort(d.A, d.Z + 1), K.kort(d.A + 1, d.Z - 1), K.kort(d.A - 1, d.Z)];
        return { mc: true, v: `Bij het verval van een ${i.s === 'α' ? 'α' : 'β'}-straler ontstaat ${dn} (atoomnummer ${d.Z}).<br><b>Welke isotoop is vervallen?</b>`, o: K.opties(i.naam, fout.concat([K.kort(d.A, d.Z - 2), K.kort(d.A - 4, d.Z)])),
          uitleg: `<sup>A</sup><sub>Z</sub>X → ${i.s === 'α' ? A_ : E_} + ${nuc(d.A, d.Z, K.SYM[d.Z])}<br><i>Z</i> = ${d.Z} ${i.s === 'α' ? '+ 2' : '− 1'} = ${i.Z} (${K.NAAM[i.Z]}); <i>A</i> = ${d.A}${i.s === 'α' ? ' + 4' : ' + 0'} = ${i.A}. Dus ${i.naam}.` }; } },
    { id: 'g-reeks', titel: 'Aantal α- en β-deeltjes in een vervalreeks', steun: ['b-Znieuw'], gen(H) {
        const pr = H.kies(REEKS), a = sp(pr[0]), b = sp(pr[1]), na = (a.A - b.A) / 4, nb = 2 * na - (a.Z - b.Z), wat = H.kies(['α', 'β']);
        const goed = wat === 'α' ? na : nb, kand = wat === 'α' ? [a.A - b.A, a.Z - b.Z, nb] : [a.Z - b.Z, na, 2 * na];
        return { mc: true, v: `${a.naam} (<i>Z</i> = ${a.Z}) vervalt via een reeks α- en β-vervallen tot het stabiele ${b.naam} (<i>Z</i> = ${b.Z}).<br><b>Hoeveel ${wat}-deeltjes worden er in de hele reeks uitgezonden?</b>`, o: K.getalOpties(goed, kand),
          uitleg: `Alleen α-verval verandert <i>A</i> (−4): aantal α = (${a.A} − ${b.A}) / 4 = ${na}.<br>Door ${na} keer α zou <i>Z</i> = ${a.Z} − ${2 * na} = ${a.Z - 2 * na} worden. Elk β-verval maakt <i>Z</i> 1 groter: aantal β = ${b.Z} − ${a.Z - 2 * na} = ${nb}.` }; } },
    { id: 'g-stappen', titel: 'Verval in twee stappen', steun: ['b-dochter'], gen(H) {
        const i = sp(H.kies(['U-238', 'Th-232', 'Ra-226', 'U-239', 'Pb-214', 'Bi-210', 'Th-234', 'Po-218', 'Rn-222', 'Ra-228', 'Ac-228'])), st = [H.kies(['α', 'β']), H.kies(['α', 'β'])];
        let A = i.A, Z = i.Z; st.forEach(s => { if (s === 'α') { A -= 4; Z -= 2; } else Z += 1; });
        const goed = K.kort(A, Z), fout = [K.kort(A, Z - 2), K.kort(A + 4, Z), K.kort(A, Z + 1), K.kort(A - 4, Z - 2), K.kort(A + 4, Z + 2)];
        return { mc: true, v: `${i.naam} (<i>Z</i> = ${i.Z}) vervalt eerst door ${st[0]}-verval. De kern die dan ontstaat vervalt door ${st[1]}-verval.<br><b>Welke kern is er na deze twee stappen?</b>`, o: K.opties(goed, fout),
          uitleg: `α: <i>A</i> − 4, <i>Z</i> − 2. β: <i>A</i> gelijk, <i>Z</i> + 1.<br>${st.map(s => s === 'α' ? 'α (−4, −2)' : 'β (0, +1)').join(' en ')}: <i>A</i> = ${A}, <i>Z</i> = ${Z} → ${K.NAAM[Z]}: ${goed}.` }; } },
    { id: 'g-straling', titel: 'Welke straling bij elke stap?', steun: ['b-deeltje'], gen(H) {
        const R = H.kies([['Rn-222', 'Po-218', 'Pb-214', 'Bi-214', 'Po-214', 'Pb-210'], ['U-238', 'Th-234', 'Pa-234', 'U-234', 'Th-230', 'Ra-226'], ['Th-232', 'Ra-228', 'Ac-228', 'Th-228', 'Ra-224', 'Rn-220']]);
        const pos = H.int(0, R.length - 2), a = sp(R[pos]), b = sp(R[pos + 1]), s = a.A - b.A === 4 ? 'α' : 'β';
        const reeks = R.map((x, j) => j === pos || j === pos + 1 ? `<b>${x}</b>` : x).join(' → ');
        return { mc: true, v: `Een deel van een vervalreeks: ${reeks}.<br><b>Welke straling wordt er uitgezonden bij de stap ${a.naam} → ${b.naam}?</b> (<i>Z</i>: ${a.X} = ${a.Z}, ${b.X} = ${b.Z})`, o: K.opties(s === 'α' ? 'α-straling' : 'β-straling', [s === 'α' ? 'β-straling' : 'α-straling', 'alleen γ-straling', 'een neutron']),
          uitleg: `<i>A</i>: ${a.A} → ${b.A} (verschil ${a.A - b.A}); <i>Z</i>: ${a.Z} → ${b.Z}. ${s === 'α' ? '<i>A</i> − 4 en <i>Z</i> − 2: α-verval.' : '<i>A</i> gelijk en <i>Z</i> + 1: β-verval.'}` }; } }
  ]}
  ]
};
})();
