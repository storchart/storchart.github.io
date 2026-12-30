/* Individueel oefenen – HAVO 4 · H5 Radioactiviteit · §5.1 Het atoommodel
   Bron: Polaris natuurkunde havo 4, blz. 144–149.
   Dit bestand definieert ook window.H4H5 (hulpfuncties voor heel H5): laad het als eerste van H5.
   - nuc(A, Z, X)         kernnotatie met Unicode boven-/onderschrift, bijv. ²³⁵₉₂U
   - iso('U-238')         gegevens van een isotoop (Z, A, soort straling, halveringstijd, atoommassa)
   - dochter(i)           kern na α- of β-verval
   - vgl(i), vglFout(i)   vervalvergelijking (goed) en typische foute varianten
   - opties(goed, kand)   4 unieke meerkeuzeopties, goede eerst
   - kromme(H, o)         vervalkromme / (I,d)-kromme met optionele raaklijn op een rooster
   Gehele aantallen halveringstijden/-diktes, zoals in het boek (n afgerond op een geheel getal). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const SUB = { '-': '₋', '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
const sup = n => String(n).split('').map(c => SUP[c]).join('');
const sub = n => String(n).split('').map(c => SUB[c]).join('');
const nuc = (A, Z, X) => sup(A) + sub(Z) + X;
const SYM = [null, 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr', 'Rb', 'Sr', 'Y', 'Zr', 'Nb', 'Mo', 'Tc', 'Ru', 'Rh', 'Pd', 'Ag', 'Cd', 'In', 'Sn', 'Sb', 'Te', 'I', 'Xe', 'Cs', 'Ba', 'La', 'Ce', 'Pr', 'Nd', 'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb', 'Lu', 'Hf', 'Ta', 'W', 'Re', 'Os', 'Ir', 'Pt', 'Au', 'Hg', 'Tl', 'Pb', 'Bi', 'Po', 'At', 'Rn', 'Fr', 'Ra', 'Ac', 'Th', 'Pa', 'U', 'Np', 'Pu', 'Am', 'Cm', 'Bk', 'Cf', 'Es', 'Fm', 'Md', 'No', 'Lr'];
const NAAM = [null, 'waterstof', 'helium', 'lithium', 'beryllium', 'boor', 'koolstof', 'stikstof', 'zuurstof', 'fluor', 'neon', 'natrium', 'magnesium', 'aluminium', 'silicium', 'fosfor', 'zwavel', 'chloor', 'argon', 'kalium', 'calcium', 'scandium', 'titaan', 'vanadium', 'chroom', 'mangaan', 'ijzer', 'kobalt', 'nikkel', 'koper', 'zink', 'gallium', 'germanium', 'arseen', 'seleen', 'broom', 'krypton', 'rubidium', 'strontium', 'yttrium', 'zirkonium', 'niobium', 'molybdeen', 'technetium', 'ruthenium', 'rodium', 'palladium', 'zilver', 'cadmium', 'indium', 'tin', 'antimoon', 'telluur', 'jood', 'xenon', 'cesium', 'barium', 'lanthaan', 'cerium', 'praseodymium', 'neodymium', 'promethium', 'samarium', 'europium', 'gadolinium', 'terbium', 'dysprosium', 'holmium', 'erbium', 'thulium', 'ytterbium', 'lutetium', 'hafnium', 'tantaal', 'wolfraam', 'renium', 'osmium', 'iridium', 'platina', 'goud', 'kwik', 'thallium', 'lood', 'bismut', 'polonium', 'astaat', 'radon', 'francium', 'radium', 'actinium', 'thorium', 'protactinium', 'uraan', 'neptunium', 'plutonium', 'americium', 'curium', 'berkelium', 'californium', 'einsteinium', 'fermium', 'mendelevium', 'nobelium', 'lawrencium'];
const Zvan = X => SYM.indexOf(X);
/* radioactieve isotopen: s = soort straling, th = [halveringstijd, eenheid], m = atoommassa in u (alleen waar nodig).
   De waarden worden altijd in de vraag vermeld (Binas-edities verschillen). */
const ISO = {
  'H-3': { s: 'β', th: [12.3, 'jaar'], m: 3.016049 }, 'C-14': { s: 'β', th: [5730, 'jaar'], m: 14.003242 },
  'Na-24': { s: 'β', th: [15.0, 'h'], m: 23.990963 }, 'P-32': { s: 'β', th: [14.3, 'dag'], m: 31.973907 },
  'K-40': { s: 'β', th: [1.28e9, 'jaar'], m: 39.963998 }, 'K-43': { s: 'β', th: [22.3, 'h'] }, 'Ar-39': { s: 'β', th: [269, 'jaar'] },
  'Li-8': { s: 'β', th: [0.84, 's'] }, 'Co-60': { s: 'β', th: [5.27, 'jaar'], m: 59.933817 }, 'Ni-63': { s: 'β', th: [100, 'jaar'] },
  'Sr-90': { s: 'β', th: [28.8, 'jaar'], m: 89.907738 }, 'Mo-99': { s: 'β', th: [66, 'h'], m: 98.907711 },
  'I-131': { s: 'β', th: [8.0, 'dag'], m: 130.906125 }, 'Xe-133': { s: 'β', th: [5.25, 'dag'] }, 'Cs-137': { s: 'β', th: [30, 'jaar'], m: 136.907089 },
  'Au-198': { s: 'β', th: [2.70, 'dag'], m: 197.968242 }, 'Ir-192': { s: 'β', th: [73.8, 'dag'] }, 'Rb-87': { s: 'β', th: [4.9e10, 'jaar'] },
  'W-185': { s: 'β', th: [75, 'dag'] }, 'Bi-210': { s: 'β', th: [5.0, 'dag'] }, 'Pb-210': { s: 'β', th: [22, 'jaar'] },
  'Th-234': { s: 'β', th: [24.1, 'dag'] }, 'Pb-214': { s: 'β', th: [27, 'min'] }, 'Bi-214': { s: 'β', th: [20, 'min'] },
  'Cu-67': { s: 'β', th: [62, 'h'] }, 'Ca-45': { s: 'β', th: [163, 'dag'] }, 'S-35': { s: 'β', th: [87, 'dag'] },
  'Po-210': { s: 'α', th: [138, 'dag'], m: 209.982874 }, 'Po-218': { s: 'α', th: [3.1, 'min'] }, 'Rn-222': { s: 'α', th: [3.8, 'dag'], m: 222.017578 },
  'Ra-226': { s: 'α', th: [1600, 'jaar'], m: 226.025410 }, 'Ra-223': { s: 'α', th: [11.4, 'dag'] }, 'Th-232': { s: 'α', th: [1.4e10, 'jaar'], m: 232.038055 },
  'Th-227': { s: 'α', th: [18.7, 'dag'] }, 'Th-228': { s: 'α', th: [1.9, 'jaar'] }, 'U-238': { s: 'α', th: [4.5e9, 'jaar'], m: 238.050788 },
  'U-235': { s: 'α', th: [7.0e8, 'jaar'], m: 235.043930 }, 'U-234': { s: 'α', th: [2.5e5, 'jaar'] }, 'Pu-239': { s: 'α', th: [2.4e4, 'jaar'], m: 239.052163 },
  'Am-241': { s: 'α', th: [432, 'jaar'], m: 241.056829 }, 'Fr-221': { s: 'α', th: [4.8, 'min'] }, 'Rn-220': { s: 'α', th: [56, 's'] },
  'Po-212': { s: 'α', th: [0.30, 'µs'] }, 'At-218': { s: 'α', th: [1.5, 's'] }, 'Cm-242': { s: 'α', th: [163, 'dag'] }
};
const iso = naam => { const [X, a] = naam.split('-'); const d = ISO[naam] || {}; return Object.assign({ naam, X, A: +a, Z: Zvan(X), elem: NAAM[Zvan(X)] }, d); };
const ALFA = Object.keys(ISO).filter(k => ISO[k].s === 'α'), BETA = Object.keys(ISO).filter(k => ISO[k].s === 'β');
/* een greep stabiele en instabiele nucliden voor samenstellingsvragen */
const NUCL = ['H-1', 'H-2', 'H-3', 'He-3', 'He-4', 'Li-7', 'Be-9', 'B-11', 'C-12', 'C-13', 'C-14', 'N-14', 'O-16', 'O-18', 'F-19', 'Na-23', 'Mg-24', 'Al-27', 'P-31', 'P-32', 'S-32', 'Cl-35', 'Cl-37', 'K-39', 'K-40', 'Ca-40', 'Fe-56', 'Co-59', 'Co-60', 'Cu-63', 'Zn-70', 'Sr-90', 'Mo-99', 'Ag-108', 'I-127', 'I-131', 'Cs-137', 'Ba-144', 'W-186', 'Au-197', 'Pb-206', 'Pb-208', 'Bi-209', 'Po-210', 'Rn-222', 'Ra-226', 'Th-232', 'U-235', 'U-238', 'Pu-239', 'Am-241'];
const notatie = i => nuc(i.A, i.Z, i.X);
const kort = (A, Z) => (SYM[Z] || '?') + '-' + A;
const ALFAD = nuc(4, 2, 'He'), ELEK = nuc(0, -1, 'e'), NEUT = nuc(1, 0, 'n'), PROT = nuc(1, 1, 'p'), GAM = nuc(0, 0, 'γ');
const dochter = i => i.s === 'α' ? { A: i.A - 4, Z: i.Z - 2 } : { A: i.A, Z: i.Z + 1 };
const vglD = (i, A, Z, X) => `${notatie(i)} → ${i.s === 'α' ? ALFAD : ELEK} + ${nuc(A, Z, X)}`;
const vgl = i => { const d = dochter(i); return vglD(i, d.A, d.Z, SYM[d.Z]); };
/* typische fouten in een vervalvergelijking */
const vglFout = i => i.s === 'α'
  ? [vglD(i, i.A - 4, i.Z + 2, SYM[i.Z + 2]), vglD(i, i.A, i.Z - 2, SYM[i.Z - 2]), vglD(i, i.A - 4, i.Z - 2, i.X), vglD(i, i.A - 2, i.Z - 4, SYM[i.Z - 4]), `${notatie(i)} → ${ELEK} + ${nuc(i.A - 4, i.Z - 2, SYM[i.Z - 2])}`]
  : [vglD(i, i.A, i.Z - 1, SYM[i.Z - 1]), vglD(i, i.A - 1, i.Z + 1, SYM[i.Z + 1]), vglD(i, i.A, i.Z + 1, i.X), `${notatie(i)} → ${ALFAD} + ${nuc(i.A, i.Z + 1, SYM[i.Z + 1])}`];
/* 4 unieke opties, goede eerst; kand = mogelijke foute opties in volgorde van voorkeur; vul = reserve */
function opties(goed, kand, vul) {
  const o = [goed]; for (const k of kand.concat(vul || [])) { if (o.length >= 4) break; if (k != null && !o.some(x => String(x) === String(k))) o.push(k); }
  return o.map(String);
}
/* getallen-opties rond een goed antwoord (geheel, >0) */
function getalOpties(goed, kand) { const vul = [goed + 1, goed - 1, goed + 2, goed - 2, goed + 4, goed * 2].filter(x => x > 0); return opties(goed, kand.filter(x => x > 0 && x !== goed), vul); }
/* afnemende kromme: y(x) = y0·(½)^(x/xh) op een rooster; o = {y0, xh, x:{max,stap,lab,elke}, y:{max,stap,lab,elke}, raak:t0|null, stijgend:bool} */
function kromme(H, o) {
  const p = [], f = x => o.stijgend ? o.y0 * (1 - Math.pow(0.5, x / o.xh)) : o.y0 * Math.pow(0.5, x / o.xh);
  for (let k = 0; k <= 200; k++) { const x = o.x.max * k / 200; p.push([x, f(x)]); }
  const g = { x: o.x, y: o.y, lijnen: [p] };
  if (o.raak != null) { const t0 = o.raak, N0 = f(t0), s = -Math.LN2 * N0 / o.xh, t1 = t0 - N0 / s;
    let ts = 0, Ns = N0 - s * t0; if (Ns > o.y.max) { Ns = o.y.max; ts = t0 + (o.y.max - N0) / s; }
    g.raak = [[ts, Ns], [t1, 0]]; g.punten = [[t0, N0]]; o.r = { t0, N0, s, ts, Ns, t1 }; }
  return H.svgGrafiek(g);
}
const TS = { s: 1, min: 60, h: 3600, dag: 86400, jaar: 3.156e7, 'µs': 1e-6 };
const tijdWoord = (n, e) => e === 'jaar' ? 'jaar' : e === 'dag' ? (n === 1 ? 'dag' : 'dagen') : e === 'h' ? 'uur' : e === 'min' ? 'minuten' : e === 's' ? 's' : e;
/* exact getal zonder overbodige nullen (74,8 · 17190 · 96,875), maar minstens 2 cijfers (4,0) */
const g = x => { let t = String(+Number(x).toPrecision(6)); if (t.replace(/^[-0.]+/, '').replace('.', '').replace(/0+$/, '').length < 2 && !t.includes('.') && Math.abs(x) < 10) t = Number(x).toFixed(1); return t.replace('.', ','); };
window.H4H5 = { g, sup, sub, nuc, SYM, NAAM, Zvan, ISO, iso, ALFA, BETA, NUCL, notatie, kort, ALFAD, ELEK, NEUT, PROT, GAM, dochter, vgl, vglD, vglFout, opties, getalOpties, kromme, TS, tijdWoord, U: 1.66e-27 };
const K = window.H4H5;

const DEEL = { p: 'protonen', n: 'neutronen', e: 'elektronen', A: 'kerndeeltjes' };
window.OEFENSETS['h4h5-1'] = {
  titel: '§5.1 Het atoommodel',
  boek: 'Polaris havo 4, §5.1 (blz. 144–145)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Protonen, neutronen en elektronen, atoomnummer, massagetal, isotopen en de atomaire massaeenheid.',
    items: [
    { id: 't01', v: 'Uit welke deeltjes bestaat de kern van een atoom?', o: ['Protonen en neutronen', 'Protonen en elektronen', 'Neutronen en elektronen', 'Alleen protonen'], a: 0, fb: [null, 'Elektronen bewegen om de kern heen.', 'Elektronen zitten niet in de kern.', 'In de kern zitten ook neutronen (behalve bij gewone waterstof).'], uitleg: 'Kern: protonen en neutronen. Daaromheen bewegen de elektronen (figuur 5.1).' },
    { id: 't02', v: 'Welke lading heeft een proton?', o: ['+1 e (even groot als die van een elektron)', '−1 e (even groot als die van een elektron)', 'Geen lading (het proton is neutraal)', '+2 e'], a: 0, fb: [null, 'Dat is de lading van een elektron.', 'Dat is het neutron.', 'Dat is de lading van een heliumkern.'], uitleg: 'Proton: +1 e; elektron: −1 e; neutron: 0 (tabel 5.2).' },
    { id: 't03', v: 'Welke lading heeft een neutron?', o: ['Geen lading', '+1 e', '−1 e', 'Dat hangt af van het atoom'], a: 0, uitleg: 'Het neutron is neutraal: het heeft geen lading.' },
    { id: 't04', v: 'Hoe verhoudt de massa van een elektron zich tot die van een proton?', o: ['Ongeveer 1800 keer zo klein', 'Ongeveer even groot', 'Ongeveer 1800 keer zo groot', 'Ongeveer half zo groot'], a: 0, fb: [null, 'Dat geldt voor proton en neutron.', 'Andersom.', 'Veel kleiner.'], uitleg: '<i>m</i><sub>e</sub> = 9,1·10⁻³¹ kg en <i>m</i><sub>p</sub> = 1,67·10⁻²⁷ kg: het elektron is ongeveer 1800 keer zo licht.' },
    { id: 't05', v: 'Wat bepaalt het aantal protonen in de kern?', o: ['De atoomsoort (het element)', 'De massa van het atoom', 'Of het atoom radioactief is', 'Het aantal isotopen'], a: 0, uitleg: 'Het aantal protonen bepaalt de atoomsoort en dus de plaats in het periodiek systeem.' },
    { id: 't06', v: 'Wat is het atoomnummer <i>Z</i>?', o: ['Het aantal protonen in de kern', 'Het aantal neutronen in de kern', 'Het aantal kerndeeltjes', 'De massa van het atoom in u'], a: 0, fb: [null, 'Dat is <i>N</i>.', 'Dat is het massagetal <i>A</i>.', 'Die is ongeveer gelijk aan het massagetal.'], uitleg: '<i>Z</i> = atoomnummer = aantal protonen.' },
    { id: 't07', v: 'Wat is het massagetal <i>A</i>?', o: ['Het aantal protonen plus het aantal neutronen', 'Het aantal neutronen', 'Het aantal protonen plus het aantal elektronen', 'De massa van het atoom in kilogram'], a: 0, fb: [null, 'Dat is <i>N</i>.', 'Elektronen tellen niet mee.', 'Het massagetal is een aantal, geen massa.'], uitleg: '<i>A</i> = <i>N</i> + <i>Z</i>: het aantal kerndeeltjes.' },
    { id: 't08', v: 'Welke formule hoort bij het massagetal?', o: ['<i>A</i> = <i>N</i> + <i>Z</i>', '<i>A</i> = <i>N</i> − <i>Z</i>', '<i>Z</i> = <i>A</i> + <i>N</i>', '<i>N</i> = <i>A</i> + <i>Z</i>'], a: 0, uitleg: '<i>A</i> = <i>N</i> + <i>Z</i>, dus <i>N</i> = <i>A</i> − <i>Z</i>.' },
    { id: 't09', v: 'In de notatie ' + nuc(12, 6, 'C') + ': wat staat er linksboven?', o: ['Het massagetal', 'Het atoomnummer', 'Het aantal neutronen', 'De lading'], a: 0, fb: [null, 'Dat staat linksonder.', 'Dat moet je zelf uitrekenen: <i>A</i> − <i>Z</i>.', 'De lading staat er niet bij.'], uitleg: 'Linksboven het massagetal (12), linksonder het atoomnummer (6) (figuur 5.4).' },
    { id: 't10', v: 'Wat zijn isotopen?', o: ['Atoomkernen met hetzelfde aantal protonen maar een ander aantal neutronen', 'Atoomkernen met hetzelfde aantal neutronen maar een ander aantal protonen', 'Atomen met een ander aantal elektronen', 'Atomen met hetzelfde massagetal'], a: 0, fb: [null, 'Dan verandert de atoomsoort.', 'Dat zijn ionen.', 'Isotopen hebben juist een ander massagetal.'], uitleg: 'Isotopen: zelfde <i>Z</i> (zelfde element), andere <i>N</i> (en dus andere <i>A</i>).' },
    { id: 't11', v: 'Waarin verschillen isotopen van hetzelfde element?', o: ['Alleen in massa', 'In hun chemische eigenschappen', 'In het aantal elektronen', 'In het atoomnummer'], a: 0, uitleg: 'Isotopen hebben dezelfde chemische eigenschappen en verschillen alleen in massa.' },
    { id: 't12', v: 'Hoeveel neutronen heeft deuterium (' + nuc(2, 1, 'H') + ')?', o: ['1', '0', '2', '3'], a: 0, uitleg: 'Deuterium: 1 proton en 1 neutron. Tritium (' + nuc(3, 1, 'H') + '): 1 proton en 2 neutronen.' },
    { id: 't13', v: 'Hoe heet de waterstofisotoop met twee neutronen in de kern?', o: ['Tritium', 'Deuterium', 'Helium', 'Waterstof-2'], a: 0, uitleg: 'Tritium = ' + nuc(3, 1, 'H') + ' = H-3.' },
    { id: 't14', v: 'Hoe schrijf je ' + nuc(2, 1, 'H') + ' op de verkorte manier?', o: ['H-2', 'H-1', '1-H', 'H₂'], a: 0, fb: [null, 'Achter het streepje staat het massagetal.', 'Andersom.', 'H₂ is een molecuul met twee atomen.'], uitleg: 'Verkort: symbool-massagetal. Het atoomnummer hoort al bij het symbool.' },
    { id: 't15', v: 'Wat is de atomaire massaeenheid u?', o: ['1/12 van de massa van een atoom C-12', 'De massa van een proton', 'De massa van een waterstofatoom', 'De massa van een elektron'], a: 0, fb: [null, 'Bijna, maar zo is u niet gedefinieerd.', 'Bijna, maar zo is u niet gedefinieerd.', 'Veel te klein.'], uitleg: 'Per definitie heeft een C-12-atoom een massa van precies 12 u.' },
    { id: 't16', v: 'Hoeveel kg is 1 u?', o: ['1,66·10⁻²⁷ kg', '1,67·10⁻²⁷ kg per proton, dus 1 u = 1 kg', '9,1·10⁻³¹ kg', '1,66·10⁻²⁴ kg'], a: 0, fb: [null, 'Nee.', 'Dat is de massa van een elektron.', 'Let op de macht: dat is in gram.'], uitleg: '1 u = 1,66·10⁻²⁷ kg.' },
    { id: 't17', v: 'Welke waarde krijg je als je de atoommassa (in u) van een isotoop afrondt op een geheel getal?', o: ['Het massagetal', 'Het atoomnummer', 'Het aantal neutronen', 'Het aantal elektronen'], a: 0, uitleg: 'Door de keuze van u is de afgeronde atoommassa altijd gelijk aan het massagetal.' },
    { id: 't18', v: 'Waar vind je de atoommassa van een isotoop?', o: ['In de isotopentabel van je tabellenboek', 'In het periodiek systeem, bij het element', 'Die is altijd gelijk aan <i>Z</i> u', 'Die bereken je met <i>A</i> = <i>N</i> + <i>Z</i>'], a: 0, uitleg: 'De atoommassa van isotopen staat in de isotopentabel.' },
    { id: 't19', v: 'Een neutraal atoom heeft 26 protonen. Hoeveel elektronen heeft het?', o: ['26', '0', '13', 'Dat hangt af van het aantal neutronen'], a: 0, uitleg: 'In een neutraal atoom is het aantal elektronen gelijk aan het aantal protonen.' },
    { id: 't20', v: 'Hoeveel atoomsoorten (elementen) zijn er bekend, en hoeveel komen in de natuur voor?', o: ['118 bekend, 94 in de natuur', '94 bekend, 118 in de natuur', '92 bekend, alle in de natuur', '118 bekend, alle in de natuur'], a: 0, uitleg: 'Er zijn 118 elementen bekend; 94 daarvan komen in de natuur voor.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Samenstelling van een atoom, isotopen herkennen, massa van een atoom in kg en van een molecuul in u.',
    templates: [
    { id: 'b-samen', titel: 'Samenstelling van een atoom', gen(H) {
        const i = K.iso(H.kies(K.NUCL)), wat = H.kies(['p', 'n', 'n', 'e', 'A']), N = i.A - i.Z;
        const goed = { p: i.Z, n: N, e: i.Z, A: i.A }[wat];
        const kand = { p: [i.A, N, i.A + i.Z], n: [i.A, i.Z, i.A + i.Z], e: [N, i.A, 0], A: [N, i.Z, i.A + i.Z] }[wat];
        return { mc: true, v: `Hoeveel <b>${DEEL[wat]}</b> heeft een (neutraal) atoom ${K.notatie(i)}?`, o: K.getalOpties(goed, kand),
          uitleg: `${K.notatie(i)}: <i>A</i> = ${i.A}, <i>Z</i> = ${i.Z}.<br>Protonen = <i>Z</i> = ${i.Z}; neutronen <i>N</i> = <i>A</i> − <i>Z</i> = ${i.A} − ${i.Z} = ${N}; elektronen = protonen = ${i.Z} (neutraal atoom); kerndeeltjes = <i>A</i> = ${i.A}.` }; } },
    { id: 'b-verkort', titel: 'Samenstelling uit de verkorte notatie', gen(H) {
        const i = K.iso(H.kies(K.NUCL.filter(x => !x.startsWith('H-') && !x.startsWith('He')))), N = i.A - i.Z;
        return { mc: true, v: `Het element ${i.elem} heeft atoomnummer ${i.Z}.<br><b>Hoeveel neutronen heeft een kern ${i.naam}?</b>`, o: K.getalOpties(N, [i.A, i.Z, i.A + i.Z]),
          uitleg: `${i.naam}: massagetal ${i.A}. <i>N</i> = <i>A</i> − <i>Z</i> = ${i.A} − ${i.Z} = ${N}.` }; } },
    { id: 'b-notatie', titel: 'Notatie met atoomnummer en massagetal', gen(H) {
        const i = K.iso(H.kies(K.NUCL.filter(x => !x.startsWith('H-')))), N = i.A - i.Z;
        const o = K.opties(K.notatie(i), [K.nuc(N, i.Z, i.X), K.nuc(i.Z, i.A, i.X), K.nuc(i.A, N, i.X), K.nuc(i.A + i.Z, i.Z, i.X)]);
        return { mc: true, v: `Een kern van ${i.elem} bevat ${i.Z} protonen en ${N} neutronen.<br><b>Welke notatie is goed?</b>`, o,
          uitleg: `Linksboven het massagetal <i>A</i> = <i>N</i> + <i>Z</i> = ${N} + ${i.Z} = ${i.A}, linksonder het atoomnummer ${i.Z}: ${K.notatie(i)}.` }; } },
    { id: 'b-element', titel: 'Welk element?', gen(H) {
        const i = K.iso(H.kies(K.NUCL.filter(x => K.Zvan(x.split('-')[0]) > 2))), N = i.A - i.Z, soort = H.kies([0, 1, 2]);
        const v = [`Een atoom heeft ${i.Z} elektronen en ${N} neutronen.`, `Een kern heeft massagetal ${i.A} en bevat ${N} neutronen.`, `Een kern bevat ${i.Z} protonen en ${N} neutronen.`][soort];
        const fout = [N, i.Z + 1, i.Z - 1].filter(z => z > 0 && z < K.SYM.length && z !== i.Z).map(z => K.kort(i.A, z));
        return { mc: true, v: v + '<br><b>Welke isotoop is het?</b> Gebruik het periodiek systeem.', o: K.opties(i.naam, fout.concat([K.kort(N, i.Z), K.kort(i.A + 1, i.Z)])),
          uitleg: `Atoomnummer <i>Z</i> = ${i.Z} → ${i.elem} (${i.X}). Massagetal <i>A</i> = ${N} + ${i.Z} = ${i.A}. Dus ${i.naam}.` }; } },
    { id: 'b-isotoop', titel: 'Isotopen herkennen', gen(H) {
        const i = K.iso(H.kies(K.NUCL.filter(x => K.Zvan(x.split('-')[0]) > 3))), N = i.A - i.Z, d = H.kies([1, 2, 3]);
        const goed = K.nuc(i.A + d, i.Z, i.X);
        const o = K.opties(goed, [K.nuc(i.A, i.Z + 1, K.SYM[i.Z + 1]), K.nuc(i.A + d, i.Z + d, K.SYM[i.Z + d]), K.nuc(i.A, i.Z - 1, K.SYM[i.Z - 1])]);
        return { mc: true, v: `<b>Welke kern is een isotoop van ${K.notatie(i)}?</b>`, o,
          uitleg: `Een isotoop heeft hetzelfde aantal protonen (<i>Z</i> = ${i.Z}, dus ook ${i.X}) en een ander aantal neutronen. ${goed} heeft ${N + d} neutronen in plaats van ${N}.` }; } },
    { id: 'b-mkg', titel: 'Massa van een atoom in kg', gen(H) {
        const i = K.iso(H.kies(Object.keys(K.ISO).filter(k => K.ISO[k].m))), m = i.m * K.U;
        return { tekst: `De atoommassa van ${i.naam} is ${String(i.m.toFixed(6)).replace('.', ',')} u.<br>Bereken de massa van één atoom ${i.naam} in kg. (1 u = 1,66·10⁻²⁷ kg)`, antw: m, dim: 'm', sig: 3, eenheid: 'kg',
          valk: [[i.A * 1.67e-27 * 1000, 'Je hebt kg en g door elkaar gehaald.'], [i.m * 1.66e-24, 'Let op: 1,66·10⁻²⁷ kg, niet 10⁻²⁴.']],
          uitleg: H.uitw([`atoommassa = ${String(i.m.toFixed(6)).replace('.', ',')} u`, '1 u = 1,66·10⁻²⁷ kg'], '<i>m</i> in kg', [`<i>m</i> = ${String(i.m.toFixed(3)).replace('.', ',')} × 1,66·10⁻²⁷ = ${H.f(m, 3)} kg`]) }; } },
    { id: 'b-molecuul', titel: 'Massa van een molecuul in u', gen(H) {
        const MOL = [
          { f: 'H₂O (met H-1 en O-16)', d: [[2, 'H-1', 1.007825], [1, 'O-16', 15.994915]] },
          { f: 'D₂O, zwaar water (met H-2 en O-16)', d: [[2, 'H-2', 2.014102], [1, 'O-16', 15.994915]] },
          { f: 'CO₂ (met C-12 en O-16)', d: [[1, 'C-12', 12.000000], [2, 'O-16', 15.994915]] },
          { f: '¹³CO₂ (met C-13 en O-16)', d: [[1, 'C-13', 13.003355], [2, 'O-16', 15.994915]] },
          { f: 'CH₄ (met C-12 en H-1)', d: [[1, 'C-12', 12.000000], [4, 'H-1', 1.007825]] },
          { f: 'NH₃ (met N-14 en H-1)', d: [[1, 'N-14', 14.003074], [3, 'H-1', 1.007825]] },
          { f: 'T₂O (met H-3 en O-16)', d: [[2, 'H-3', 3.016049], [1, 'O-16', 15.994915]] }];
        const M = H.kies(MOL), m = M.d.reduce((s, [n, , a]) => s + n * a, 0), fu = x => String(x.toFixed(6)).replace('.', ',');
        return { tekst: `Gegeven de atoommassa's: ${M.d.map(([, n, a]) => `${n}: ${fu(a)} u`).join('; ')}.<br>Bereken de massa van een molecuul ${M.f} in u.`, antw: m * 1.66054e-27, dim: 'm', sig: 4, eenheid: 'u', marge: 0.003,
          uitleg: H.uitw(M.d.map(([n, nm, a]) => `${n} × ${nm} (${fu(a)} u)`), '<i>m</i><sub>molecuul</sub> in u', [`<i>m</i> = ${M.d.map(([n, , a]) => (n > 1 ? n + ' × ' : '') + fu(a)).join(' + ')} = ${String(m.toFixed(4)).replace('.', ',')} u`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Isotopen, massagetal en atoomnummer: wat verandert er als je een deeltje toevoegt of weghaalt?',
    items: [
    { id: 'u01', type: 'twee', v: 'Je voegt één neutron toe aan een kern ' + nuc(12, 6, 'C') + '.<br><b>Welke kern ontstaat?</b>', o1: [nuc(13, 6, 'C'), nuc(13, 7, 'N'), nuc(12, 7, 'N')], a1: 0,
      o2: ['Het aantal protonen (en dus het element) blijft gelijk; het massagetal wordt 1 groter', 'Een extra kerndeeltje maakt er een ander element van, dus het wordt een stikstofkern', 'Een neutron heeft geen massa, dus het massagetal blijft gelijk en <i>Z</i> wordt 1 groter', 'Het atoomnummer telt alle kerndeeltjes'], a2: 0,
      fb1: [null, 'Het element verandert alleen als het aantal protonen verandert.', 'Het massagetal verandert wel.'], fb2: [null, 'Alleen een extra proton maakt een ander element.', 'Een neutron heeft bijna dezelfde massa als een proton.', 'Dat is het massagetal.'], uitleg: 'Extra neutron: <i>Z</i> blijft 6 (koolstof), <i>A</i> wordt 13. Je krijgt de isotoop C-13.' },
    { id: 'u02', type: 'twee', v: 'Je voegt één proton toe aan een kern ' + nuc(14, 6, 'C') + '.<br><b>Is de nieuwe kern nog koolstof?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Het aantal protonen bepaalt de atoomsoort; met 7 protonen is het stikstof', 'Het massagetal bepaalt de atoomsoort; met 15 kerndeeltjes is het stikstof', 'Een extra proton verandert alleen de massa van de kern, niet de soort', 'Het blijft een isotoop van koolstof'], a2: 0,
      fb1: [null, 'Kijk naar het aantal protonen.'], fb2: [null, 'Nee: isotopen hebben verschillende massagetallen en zijn toch hetzelfde element.', 'Het verandert ook de lading en het element.', 'Isotopen hebben hetzelfde aantal protonen.'], uitleg: 'Een extra proton: <i>Z</i> = 7 → stikstof (' + nuc(15, 7, 'N') + ').' },
    { id: 'u03', type: 'twee', v: 'Een koolstofatoom verliest één elektron.<br><b>Is het daarna nog koolstof?</b>', o1: ['Ja, het is een positief koolstofion', 'Nee, het is het element boor geworden', 'Nee, het is het element stikstof geworden'], a1: 0,
      o2: ['Het aantal protonen in de kern verandert niet', 'Het aantal elektronen bepaalt het element', 'Elektronen zitten in de kern', 'Het massagetal wordt 1 kleiner'], a2: 0,
      fb1: [null, 'Het aantal protonen is niet veranderd.', 'Er komt geen proton bij.'], fb2: [null, 'Nee, het aantal protonen.', 'Elektronen bewegen om de kern.', 'Een elektron telt niet mee in het massagetal.'], uitleg: 'Zonder één elektron is het een ion (C⁺), maar nog steeds koolstof: 6 protonen.' },
    { id: 'u04', type: 'twee', v: 'Kunnen twee verschillende atoomsoorten hetzelfde massagetal hebben?', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['<i>A</i> = <i>N</i> + <i>Z</i>: een ander aantal protonen kan gecompenseerd worden door een ander aantal neutronen', 'Het massagetal bepaalt welk element het is, dus bij hetzelfde massagetal hoort hetzelfde element', 'Atomen met hetzelfde massagetal zijn isotopen van elkaar en dus altijd van dezelfde atoomsoort', 'Elk element heeft maar één massagetal'], a2: 0,
      fb1: [null, 'Denk aan ' + nuc(14, 6, 'C') + ' en ' + nuc(14, 7, 'N') + '.'], fb2: [null, 'Het aantal protonen bepaalt het element.', 'Isotopen hebben juist hetzelfde aantal protonen.', 'Elk element heeft meerdere isotopen.'], uitleg: 'Voorbeeld: C-14 (6 p + 8 n) en N-14 (7 p + 7 n) hebben allebei <i>A</i> = 14.' },
    { id: 'u05', type: 'twee', v: 'Planten nemen CO₂ op. Van de koolstof in de lucht is 1,07% de isotoop C-13.<br><b>Is het percentage C-13 in planten ook ongeveer 1,07%?</b>', o1: ['Ja', 'Nee, veel hoger', 'Nee, veel lager'], a1: 0,
      o2: ['C-12 en C-13 hebben dezelfde chemische eigenschappen, dus de plant neemt ze in dezelfde verhouding op', 'C-13 is zwaarder dan C-12, dus blijft het in de plant achter terwijl C-12 weer wordt afgegeven', 'C-13 is radioactief en vervalt, dus er is in een plant altijd minder C-13 dan in de lucht eromheen', 'Planten maken zelf C-13'], a2: 0,
      fb1: [null, 'Waarom zou de plant voorkeur hebben?', 'Waarom zou de plant voorkeur hebben?'], fb2: [null, 'Het kleine massaverschil speelt bij chemische reacties nauwelijks een rol.', 'C-13 is stabiel.', 'Nee.'], uitleg: 'Isotopen gedragen zich chemisch hetzelfde: de verhouding blijft (vrijwel) gelijk.' },
    { id: 'u06', type: 'twee', v: 'Uraan wordt verrijkt: het percentage U-235 moet omhoog van 0,7% naar 2,5%.<br><b>Kun je U-235 en U-238 scheiden met een chemische reactie?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Isotopen hebben dezelfde chemische eigenschappen; ze verschillen alleen in massa', 'U-235 is radioactief en reageert daardoor anders met andere stoffen dan U-238', 'Ze hebben een verschillend aantal protonen en reageren dus niet op dezelfde manier', 'U-238 heeft meer elektronen'], a2: 0,
      fb1: [null, 'Wat hebben isotopen gemeenschappelijk?'], fb2: [null, 'Allebei radioactief.', 'Allebei 92 protonen.', 'Allebei 92 elektronen.'], uitleg: 'Scheiden kan alleen op massa, bijvoorbeeld met centrifuges (UF₆-gas): het zwaardere U-238 wordt naar buiten geslingerd.' },
    { id: 'u07', type: 'twee', v: 'Een atoom W-188 vergeleken met W-186.<br><b>Wat heeft W-188 meer?</b>', o1: ['Twee neutronen', 'Twee protonen', 'Twee elektronen', 'Twee protonen en twee elektronen'], a1: 0,
      o2: ['Het is hetzelfde element (gelijk <i>Z</i>), alleen het massagetal is 2 groter', 'Een hoger massagetal betekent meer protonen, dus <i>Z</i> is ook 2 groter', 'Elektronen bepalen het massagetal', 'Een zwaarder atoom heeft meer lading en dus ook twee extra elektronen'], a2: 0,
      fb1: [null, 'Dan zou het geen wolfraam meer zijn.', 'Elektronen tellen niet mee in het massagetal.', 'Dan zou het geen wolfraam meer zijn.'], fb2: [null, 'Het aantal protonen ligt vast bij wolfraam.', 'Het massagetal telt kerndeeltjes.', 'Neutronen hebben geen lading.'], uitleg: 'Isotopen van wolfraam: zelfde <i>Z</i> = 74, W-188 heeft 2 neutronen meer.' },
    { id: 'u08', type: 'twee', v: 'De atoommassa van Cl-35 is 34,97 u.<br><b>Waarom is die vrijwel gelijk aan het massagetal 35?</b>', o1: ['Proton en neutron hebben elk ongeveer 1 u; de elektronen zijn verwaarloosbaar', 'Toeval: bij de meeste andere isotopen liggen de twee getallen ver uit elkaar'], a1: 0,
      o2: ['Een proton en een neutron hebben ongeveer dezelfde massa en 1 u is daarop afgestemd (C-12 = 12 u)', 'De elektronen hebben samen de meeste massa, en chloor heeft er precies evenveel als kerndeeltjes', 'Het massagetal is de massa in u, maar dan gemeten in plaats van uitgerekend met de protonen', 'Chloor heeft 35 protonen'], a2: 0,
      fb1: [null, 'Dat geldt voor alle isotopen.'], fb2: [null, 'De elektronen zijn ruim 1800 keer zo licht.', 'Het massagetal is een aantal.', 'Chloor heeft 17 protonen.'], uitleg: 'De massa zit vrijwel helemaal in de kern; elk kerndeeltje heeft ongeveer 1 u.' },
    { id: 'u09', v: 'Een chlooratoom Cl-37 neemt een extra elektron op (Cl⁻). <b>Wat verandert er?</b>', o: ['Alleen de lading: het wordt een negatief ion', 'Het massagetal wordt 38', 'Het wordt argon', 'Het wordt een andere isotoop van chloor'], a: 0, fb: [null, 'Elektronen tellen niet mee in het massagetal.', 'Het aantal protonen verandert niet.', 'Het aantal neutronen verandert niet.'], uitleg: 'Een extra elektron verandert de kern niet: alleen de lading van het atoom.' },
    { id: 'u10', v: 'Waterstof H-1, deuterium en tritium. <b>Wat hebben ze gemeenschappelijk?</b>', o: ['Eén proton in de kern', 'Eén neutron in de kern', 'Hetzelfde massagetal', 'Dezelfde massa'], a: 0, fb: [null, 'H-1 heeft geen neutron, tritium heeft er twee.', 'Massagetallen 1, 2 en 3.', 'Ze verschillen juist in massa.'], uitleg: 'Isotopen van waterstof: allemaal 1 proton, 0, 1 of 2 neutronen.' },
    { id: 'u11', v: 'Zwaar water (D₂O) heeft een grotere dichtheid dan gewoon water (H₂O). <b>Waardoor komt dat?</b>', o: ['Een D₂O-molecuul is zwaarder, terwijl de moleculen ongeveer even groot zijn', 'Een D₂O-molecuul heeft meer elektronen, en die trekken elkaar sterker aan', 'D₂O-moleculen zijn kleiner, dus er passen er meer in een kubieke meter', 'Deuterium is radioactief'], a: 0, fb: [null, 'Evenveel elektronen.', 'Ze zijn ongeveer even groot: chemisch gedragen ze zich hetzelfde.', 'Deuterium is stabiel.'], uitleg: 'Elke D bevat een extra neutron: 20 u in plaats van 18 u per molecuul. Dat scheelt ongeveer 11% in dichtheid.' },
    { id: 'u12', v: 'Moscovium (Mc, 115 protonen) is gemaakt door kernen van atoom X te beschieten met calciumkernen (20 protonen); de kernen smelten samen. <b>Hoeveel protonen heeft X?</b>', o: ['95', '115', '135', '20'], a: 0, fb: [null, 'Dat is het resultaat, niet X.', 'Je moet aftrekken, niet optellen.', 'Dat is calcium.'], uitleg: 'Protonen tellen op: <i>Z</i><sub>X</sub> + 20 = 115 → <i>Z</i><sub>X</sub> = 95 (americium).' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Aantal atomen in een hoeveelheid stof, gemiddelde atoommassa, massa van de losse deeltjes.',
    templates: [
    { id: 'g-aantal', titel: 'Aantal atomen in een hoeveelheid stof', steun: ['b-mkg'], gen(H) {
        const i = K.iso(H.kies(Object.keys(K.ISO).filter(k => K.ISO[k].m))), ms = H.kies([[H.n(1.0, 50, 2), 'g', 1e-3], [H.n(1.0, 90, 2), 'mg', 1e-6], [H.n(1.0, 9.0, 2), 'µg', 1e-9]]);
        const mt = ms[0].v * ms[2], ma = i.m * K.U, N = mt / ma;
        return { tekst: `Een preparaat bevat ${ms[0].t} ${ms[1]} ${i.naam}. De atoommassa van ${i.naam} is ${String(i.m.toFixed(3)).replace('.', ',')} u.<br>Bereken hoeveel atomen ${i.naam} er in het preparaat zitten. (1 u = 1,66·10⁻²⁷ kg)`, antw: N, dim: '-', sig: 2,
          valk: [[mt / 1000 / ma, 'Je hebt de massa niet goed naar kg omgerekend.'], [mt * 1000 / ma, 'Je hebt de massa niet goed naar kg omgerekend.'], [ma / mt, 'Je hebt de deling omgedraaid.']],
          uitleg: H.uitw([`<i>m</i> = ${ms[0].t} ${ms[1]} = ${H.f(mt, 2)} kg`, `atoommassa = ${String(i.m.toFixed(3)).replace('.', ',')} u`], '<i>N</i> (aantal atomen)', [`<i>m</i><sub>atoom</sub> = ${String(i.m.toFixed(3)).replace('.', ',')} × 1,66·10⁻²⁷ = ${H.f(ma, 3)} kg`, `<i>N</i> = <i>m</i>/<i>m</i><sub>atoom</sub> = ${H.f(mt, 2)} / ${H.f(ma, 3)} = ${H.f(N, 3)}`]) }; } },
    { id: 'g-gemiddeld', titel: 'Gemiddelde atoommassa uit de isotopen', gen(H) {
        const E = H.kies([
          { el: 'chloor', a: ['Cl-35', 34.968853, 75.76], b: ['Cl-37', 36.965903, 24.24] },
          { el: 'koper', a: ['Cu-63', 62.929598, 69.15], b: ['Cu-65', 64.927790, 30.85] },
          { el: 'boor', a: ['B-10', 10.012937, 19.9], b: ['B-11', 11.009305, 80.1] },
          { el: 'broom', a: ['Br-79', 78.918338, 50.69], b: ['Br-81', 80.916291, 49.31] },
          { el: 'lithium', a: ['Li-6', 6.015123, 7.59], b: ['Li-7', 7.016003, 92.41] },
          { el: 'gallium', a: ['Ga-69', 68.925574, 60.11], b: ['Ga-71', 70.924701, 39.89] }]);
        const m = (E.a[1] * E.a[2] + E.b[1] * E.b[2]) / 100, fu = x => String(x.toFixed(3)).replace('.', ','), fp = x => String(x).replace('.', ',');
        return { tekst: `In de natuur bestaat ${E.el} uit twee isotopen: ${E.a[0]} (${fp(E.a[2])}%, atoommassa ${fu(E.a[1])} u) en ${E.b[0]} (${fp(E.b[2])}%, atoommassa ${fu(E.b[1])} u).<br>Bereken de gemiddelde atoommassa van ${E.el} zoals het in de natuur voorkomt.`, antw: m * 1.66054e-27, dim: 'm', sig: 4, eenheid: 'u', marge: 0.002,
          valk: [[(E.a[1] + E.b[1]) / 2 * 1.66054e-27, 'Je hebt gewoon het gemiddelde genomen. Weeg elke isotoop mee met zijn percentage.']],
          uitleg: H.uitw([`${E.a[0]}: ${fu(E.a[1])} u, ${fp(E.a[2])}%`, `${E.b[0]}: ${fu(E.b[1])} u, ${fp(E.b[2])}%`], 'gemiddelde atoommassa', [`<i>m</i> = ${fp(E.a[2] / 100)} × ${fu(E.a[1])} + ${fp(Math.round(E.b[2] * 100) / 10000)} × ${fu(E.b[1])} = ${String(m.toFixed(3)).replace('.', ',')} u`]) }; } },
    { id: 'g-deeltjes', titel: 'Massa van een atoom uit de losse deeltjes', steun: ['b-samen'], gen(H) {
        const N0 = H.kies(['H-2', 'He-3', 'He-4', 'Li-7', 'Be-9', 'C-12', 'N-14', 'O-16']), i = K.iso(N0), N = i.A - i.Z;
        const mp = 1.007276, mn = 1.008665, me = 0.000549, m = i.Z * mp + N * mn + i.Z * me, fu = x => String(x.toFixed(6)).replace('.', ',');
        return { tekst: `Rustmassa's: proton ${fu(mp)} u, neutron ${fu(mn)} u, elektron ${fu(me)} u.<br>Bereken de massa van alle losse deeltjes van een atoom ${i.naam} samen in u.`, antw: m * 1.66054e-27, dim: 'm', sig: 5, eenheid: 'u', marge: 0.0005,
          valk: [[(i.Z * mp + N * mn) * 1.66054e-27, 'Je bent de elektronen vergeten.']],
          uitleg: H.uitw([`${i.naam}: ${i.Z} protonen, ${N} neutronen, ${i.Z} elektronen`, `<i>m</i><sub>p</sub> = ${fu(mp)} u, <i>m</i><sub>n</sub> = ${fu(mn)} u, <i>m</i><sub>e</sub> = ${fu(me)} u`], '<i>m</i> in u', [`<i>N</i> = <i>A</i> − <i>Z</i> = ${i.A} − ${i.Z} = ${N}`, `<i>m</i> = ${i.Z} × ${fu(mp)} + ${N} × ${fu(mn)} + ${i.Z} × ${fu(me)} = ${fu(m)} u`, '<span class="let">De atoommassa in de isotopentabel is iets kleiner: de deeltjes in een kern samen wegen minder dan los.</span>']) }; } },
    { id: 'g-percentage', titel: 'Aantal atomen van één isotoop in een mengsel', steun: ['b-mkg'], gen(H) {
        const S = H.kies([
          { st: 'uraan', iso: 'U-235', p: 0.72, pt: '0,72', m: 235.043930, hv: [H.n(1.0, 5.0, 2), 'kg', 1] },
          { st: 'kalium', iso: 'K-40', p: 0.0117, pt: '0,0117', m: 39.963998, hv: [H.n(10, 90, 2), 'g', 1e-3] },
          { st: 'chloor', iso: 'Cl-37', p: 24.2, pt: '24,2', m: 36.965903, hv: [H.n(1.0, 9.0, 2), 'g', 1e-3] }]);
        const mt = S.hv[0].v * S.hv[2] * S.p / 100, ma = S.m * K.U, N = mt / ma;
        return { tekst: `Van ${S.hv[0].t} ${S.hv[1]} ${S.st} bestaat ${S.pt}% van de massa uit ${S.iso} (atoommassa ${String(S.m.toFixed(3)).replace('.', ',')} u).<br>Bereken hoeveel atomen ${S.iso} er in deze hoeveelheid ${S.st} zitten.`, antw: N, dim: '-', sig: 2,
          valk: [[S.hv[0].v * S.hv[2] / ma, 'Je bent het percentage vergeten.'], [S.hv[0].v * S.hv[2] * S.p / ma, 'Een percentage moet je eerst door 100 delen.']],
          uitleg: H.uitw([`<i>m</i><sub>totaal</sub> = ${S.hv[0].t} ${S.hv[1]}, ${S.pt}% is ${S.iso}`, `atoommassa = ${String(S.m.toFixed(3)).replace('.', ',')} u`], '<i>N</i>', [`<i>m</i>(${S.iso}) = ${S.pt}/100 × ${H.f(S.hv[0].v * S.hv[2], 2)} = ${H.f(mt, 3)} kg`, `<i>m</i><sub>atoom</sub> = ${String(S.m.toFixed(3)).replace('.', ',')} × 1,66·10⁻²⁷ = ${H.f(ma, 3)} kg`, `<i>N</i> = ${H.f(mt, 3)} / ${H.f(ma, 3)} = ${H.f(N, 3)}`]) }; } },
    { id: 'g-verhouding', titel: 'Massaverhouding van twee moleculen', steun: ['b-molecuul'], gen(H) {
        const P = H.kies([
          { a: 'UF₆ met U-235', b: 'UF₆ met U-238', ma: 235.043930 + 6 * 18.998403, mb: 238.050788 + 6 * 18.998403, geg: 'U-235: 235,044 u; U-238: 238,051 u; F-19: 18,998 u' },
          { a: 'D₂O', b: 'H₂O', ma: 2 * 2.014102 + 15.994915, mb: 2 * 1.007825 + 15.994915, geg: 'H-1: 1,008 u; H-2: 2,014 u; O-16: 15,995 u' },
          { a: '¹³CO₂', b: '¹²CO₂', ma: 13.003355 + 2 * 15.994915, mb: 12 + 2 * 15.994915, geg: 'C-12: 12,000 u; C-13: 13,003 u; O-16: 15,995 u' }]);
        const r = P.ma / P.mb;
        return { tekst: `Atoommassa's: ${P.geg}.<br>Bereken de verhouding <i>m</i>(${P.a}) / <i>m</i>(${P.b}).`, antw: r, dim: '-', sig: 4, marge: 0.0005,
          uitleg: H.uitw([P.geg], '<i>m</i>(' + P.a + ') / <i>m</i>(' + P.b + ')', [`<i>m</i>(${P.a}) = ${String(P.ma.toFixed(3)).replace('.', ',')} u`, `<i>m</i>(${P.b}) = ${String(P.mb.toFixed(3)).replace('.', ',')} u`, `verhouding = ${String(P.ma.toFixed(3)).replace('.', ',')} / ${String(P.mb.toFixed(3)).replace('.', ',')} = ${String(r.toFixed(4)).replace('.', ',')}`]) }; } }
  ]}
  ]
};
})();
