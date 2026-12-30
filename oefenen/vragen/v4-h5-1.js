/* Individueel oefenen – VWO 4 · H5 Radioactiviteit · §5.1 Het atoommodel
   Bron: Polaris natuurkunde vwo 4, blz. 138–143 (theorie blz. 138–139).
   De theorie is vrijwel gelijk aan havo 4 H5: gelijke vragen en sjablonen worden uit h4-h5-*.js overgenomen
   met V4H5.neem (verwijzingen naar havo-figuren en -opgaven gaan eruit, β-straling heet hier β⁻-straling).
   Dit bestand definieert window.V4H5 (laad het als eerste van V4 H5, ná h4-h5-1.js t/m h4-h5-5.js):
   - neem(par, set, ['id', ['id', {overschrijf}]], {beta}) items of sjablonen uit een andere set overnemen
   - BIN: halveringstijd en atoommassa uit BiNaS (7e editie) tabel 25A, voor Rekenen – gevorderd (leerling zoekt zelf op)
   - macht(t, th) toont (½)^(t/t½); fp, fu, TS, EW, BQ, aEh
   Rekenen – gevorderd is net wat lastiger dan havo (blokken tussen VWO-EXTRA). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5;
/* ── overnemen uit havo H5, met opschonen ── */
const vw = (s, beta) => {
  if (typeof s !== 'string') return s;
  s = s.replace(/\s?\((?:zie )?(?:figuur|tabel|opgave|voorbeeld|afbeelding)\s[^()]*\)/g, '');
  if (beta) s = s.replace(/β-(?=(straler|straling|verval|deeltje))/g, 'β⁻-');
  return s;
};
const vwA = (a, beta) => Array.isArray(a) ? a.map(x => Array.isArray(x) ? [x[0], vw(x[1], beta)] : vw(x, beta)) : vw(a, beta);
function schoonR(r, beta) {
  if (!r) return r;
  const o = Object.assign({}, r);
  ['tekst', 'v', 'uitleg'].forEach(k => { if (o[k]) o[k] = vw(o[k], beta); });
  if (o.o) o.o = vwA(o.o, beta);
  if (o.valk) o.valk = vwA(o.valk, beta);
  return o;
}
function neem(par, set, lijst, opt) {
  const beta = !!(opt && opt.beta);
  const s = window.OEFENSETS[par].sets.find(x => x.id === set), bron = s.items || s.templates;
  return lijst.map(e => {
    const [id, ov] = Array.isArray(e) ? e : [e, {}];
    const it = bron.find(x => x.id === id); if (!it) throw new Error('neem: ' + par + ' ' + set + ' ' + id);
    const n = Object.assign({}, it);
    if (typeof it.gen === 'function') {
      const g0 = it.gen; n.titel = vw(it.titel, beta);
      n.gen = function (H) { return schoonR(g0.call(this, H), beta); };
    } else {
      ['v', 'uitleg'].forEach(k => { if (n[k]) n[k] = vw(n[k], beta); });
      ['o', 'o1', 'o2', 'fb', 'fb1', 'fb2'].forEach(k => { if (n[k]) n[k] = vwA(n[k], beta); });
    }
    return Object.assign(n, ov);
  });
}
/* BiNaS 7e editie, tabel 25A: [atoommassa (u), halveringstijd, eenheid (EH), tekst zoals in BiNaS] */
const BIN = {
  'H-3': [3.016049, 12.3, 'jaar', '12,3 y'], 'C-14': [14.003242, 5730, 'jaar', '5730 y'], 'Na-24': [23.99096, 14.96, 'h', '14,96 h'],
  'P-32': [31.97391, 14.3, 'dag', '14,3 d'], 'K-40': [39.96400, 1.28e9, 'jaar', '1,28·10⁹ y'], 'K-42': [41.96240, 12.4, 'h', '12,4 h'],
  'Co-60': [59.93382, 5.27, 'jaar', '5,27 y'], 'Sr-90': [89.90774, 28, 'jaar', '28 y'], 'Mo-99': [98.90771, 65.9, 'h', '65,9 h'],
  'Tc-99m': [98.90640, 6.0, 'h', '6,0 h'], 'I-123': [122.90561, 13.2, 'h', '13,2 h'], 'I-131': [130.90612, 8.0, 'dag', '8,0 d'],
  'Cs-137': [136.90709, 30, 'jaar', '30 y'], 'Ir-192': [191.96260, 74, 'dag', '74 d'], 'Rb-86': [85.91117, 18.6, 'dag', '18,6 d'],
  'Pb-210': [209.98417, 22.6, 'jaar', '22,6 y'], 'Po-210': [209.98286, 138, 'dag', '138 d'], 'Rn-222': [222.01757, 3.825, 'dag', '3,825 d'],
  'Ra-226': [226.02540, 1600, 'jaar', '1,60·10³ y'], 'Ra-223': [223.01850, 11.2, 'dag', '11,2 d'], 'Th-232': [232.03805, 1.4e10, 'jaar', '1,4·10¹⁰ y'],
  'U-235': [235.04392, 7.04e8, 'jaar', '7,04·10⁸ y'], 'U-238': [238.05078, 4.46e9, 'jaar', '4,46·10⁹ y'], 'Pu-239': [239.05216, 2.4e4, 'jaar', '2,4·10⁴ y'],
  'Am-241': [241.05682, 432, 'jaar', '432 y'], 'Fr-223': [223.01973, 21, 'min', '21 min'], 'Al-26': [25.98689, 7.17e5, 'jaar', '7,17·10⁵ y'],
  'Fe-59': [58.93488, 45, 'dag', '45 d'], 'Ca-45': [44.95619, 163, 'dag', '163 d'], 'Cr-51': [50.94477, 27.7, 'dag', '27,7 d'], 'Au-198': null
};
delete BIN['Au-198'];
const U = 1.66054e-27;            // BiNaS tabel 7
const TS = K.TS;
const EW = { jaar: 'jaar', dag: 'dagen', h: 'uur', min: 'minuten', s: 'seconden' };
const BQ = { Bq: 1, kBq: 1e3, MBq: 1e6, GBq: 1e9, mBq: 1e-3, 'µBq': 1e-6 };
const aEh = A => A >= 1e9 ? 'GBq' : A >= 1e6 ? 'MBq' : A >= 1e3 ? 'kBq' : 'Bq';
const fp = x => String(x).replace('.', ',');
const fu = (x, d) => x.toFixed(d).replace('.', ',');
/* (½)^(t/t½) als tekst */
const macht = (t, th) => `(½)<sup>${t}/${th}</sup>`;
const LOG = x => Math.log10(x);
window.V4H5 = { neem, vw, BIN, U, TS, EW, BQ, aEh, fp, fu, macht, LOG };
const V = window.V4H5;

const opzoek = nm => `Zoek de atoommassa van ${nm} op in BiNaS tabel 25A.`;

window.OEFENSETS['v4h5-1'] = {
  titel: '§5.1 Het atoommodel',
  boek: 'Polaris vwo 4, §5.1 (blz. 138–139)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Protonen, neutronen en elektronen, atoomnummer, massagetal, isotopen en de atomaire massaeenheid.',
    items: neem('h4h5-1', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't06', 't07', 't08', 't09', 't10', 't11', 't12', 't13', 't14', 't15',
      ['t16', { o: ['1,66·10⁻²⁷ kg', '1,66·10⁻³⁰ kg', '9,1·10⁻³¹ kg', '1,66·10⁻²⁴ kg'], fb: [null, 'Nee.', 'Dat is de massa van een elektron.', 'Let op de macht: dat is in gram.'] }],
      't17', 't18', 't19', 't20'])
  },

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Samenstelling van een atoom, isotopen herkennen, massa van een atoom in kg en van een molecuul in u.',
    templates: neem('h4h5-1', 'basis', ['b-samen', 'b-verkort', 'b-notatie', 'b-element', 'b-isotoop', 'b-mkg', 'b-molecuul'])
  },

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Isotopen, massagetal en atoomnummer: wat verandert er als je een deeltje toevoegt of weghaalt?',
    items: neem('h4h5-1', 'uitleg', ['u01', 'u02', 'u03', 'u04', 'u05', 'u06', 'u07', 'u08', 'u09', 'u10', 'u11', 'u12']).concat([
    /* VWO-EXTRA */
    { id: 'u13', type: 'twee', v: 'Een C-12-atoom heeft per definitie een massa van precies 12 u. Een He-4-atoom (2 protonen, 2 neutronen, 2 elektronen) heeft 4,002603 u.<br><b>Is dat meer of minder dan de massa van de losse deeltjes samen (4,0330 u)?</b>', o1: ['Minder', 'Meer', 'Precies gelijk'], a1: 0,
      o2: ['Deeltjes die in een kern gebonden zijn, wegen samen minder dan los', 'De massa van de elektronen telt niet mee in de atoommassa van He-4', 'Een neutron weegt in een kern meer dan wanneer het los in de ruimte is', 'Het verschil komt door afronden'], a2: 0,
      fb1: [null, 'Vergelijk 4,0026 met 4,0330.', 'Reken het na.'], fb2: [null, 'De atoommassa in BiNaS is van het hele atoom, met elektronen.', 'Juist andersom.', 'Het verschil (0,03 u) is veel groter dan afronden.'],
      uitleg: 'Daarom is de atoommassa in u nooit precies gelijk aan het massagetal: alleen C-12 is per definitie 12,000000 u.' },
    { id: 'u14', v: 'In BiNaS tabel 25A staat bij waterstof-1 de atoommassa 1,007825 u. Een proton heeft 1,0072765 u en een elektron 0,0005486 u. <b>Wat laat dat zien?</b>', o: ['De atoommassa in tabel 25A is de massa van het hele atoom, inclusief elektronen', 'De atoommassa in tabel 25A is de massa van alleen de kern, zonder elektronen', 'Een elektron heeft geen massa, dus het maakt niet uit of je het meetelt', 'Een proton weegt precies 1 u'], a: 0, fb: [null, '1,0072765 + 0,0005486 = 1,0078251 u: de elektronen tellen mee.', 'Klein, maar niet nul.', 'Iets meer dan 1 u.'], uitleg: '1,0072765 + 0,0005486 = 1,0078251 u: precies de waarde uit de tabel. Tabel 25A geeft atoommassa\'s mét elektronen.' }
    /* /VWO-EXTRA */
  ])},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Aantal atomen, gemiddelde atoommassa, samenstelling uit de gemiddelde atoommassa, dichtheid van zwaar water; atoommassa\'s zelf opzoeken.',
    templates: neem('h4h5-1', 'gevorderd', ['g-aantal', 'g-gemiddeld', 'g-deeltjes', 'g-percentage', 'g-verhouding']).concat([
    /* VWO-EXTRA */
    { id: 'g-zoek', titel: 'Aantal atomen, atoommassa zelf opzoeken', steun: ['b-mkg'], gen(H) {
        const nm = H.kies(['C-14', 'Co-60', 'Sr-90', 'I-131', 'Cs-137', 'Ra-226', 'Pu-239', 'Am-241', 'Po-210', 'U-235', 'Th-232', 'K-40']), m = BIN[nm][0];
        const ms = H.kies([[H.n(1.0, 50, 2), 'g', 1e-3], [H.n(1.0, 90, 2), 'mg', 1e-6], [H.n(1.0, 9.0, 2), 'µg', 1e-9]]), mt = ms[0].v * ms[2], ma = m * U, N = mt / ma;
        return { tekst: `Een preparaat bevat ${ms[0].t} ${ms[1]} ${nm}.<br>Bereken hoeveel atomen ${nm} er in het preparaat zitten. ${opzoek(nm)} De atomaire massaeenheid staat in tabel 7.`, antw: N, dim: '-', sig: 2,
          valk: [[mt / (K.Zvan(nm.split('-')[0]) * U), 'Je hebt het atoomnummer gebruikt in plaats van de atoommassa.'], [mt * 1000 / ma, 'Reken de massa eerst om naar kg.'], [mt / 1000 / ma, 'Reken de massa eerst om naar kg.']],
          uitleg: H.uitw([`<i>m</i> = ${ms[0].t} ${ms[1]} = ${H.f(mt, 2)} kg`, `atoommassa ${nm} = ${fu(m, 5)} u (BiNaS 25A)`, '1 u = 1,66054·10⁻²⁷ kg (BiNaS 7)'], '<i>N</i>', [`<i>m</i><sub>atoom</sub> = ${fu(m, 3)} × 1,66054·10⁻²⁷ = ${H.f(ma, 4)} kg`, `<i>N</i> = <i>m</i>/<i>m</i><sub>atoom</sub> = ${H.f(mt, 2)} / ${H.f(ma, 4)} = ${H.f(N, 3)}`]) }; } },
    { id: 'g-samenstelling', titel: 'Hoeveel procent van elke isotoop?', steun: ['b-molecuul'], gen(H) {
        const E = H.kies([
          { el: 'chloor', a: ['Cl-35', 34.96885, 75.78], b: ['Cl-37', 36.96590, 24.22] },
          { el: 'koper', a: ['Cu-63', 62.92960, 69.17], b: ['Cu-65', 64.92779, 30.83] },
          { el: 'boor', a: ['B-10', 10.012937, 19.9], b: ['B-11', 11.009305, 80.1] },
          { el: 'broom', a: ['Br-79', 78.91834, 50.7], b: ['Br-81', 80.91629, 49.3] },
          { el: 'gallium', a: ['Ga-69', 68.92558, 60.1], b: ['Ga-71', 70.92470, 39.9] },
          { el: 'lithium', a: ['Li-6', 6.015122, 7.59], b: ['Li-7', 7.016004, 92.41] }]);
        const M = Math.round((E.a[1] * E.a[2] + E.b[1] * E.b[2]) / 100 * 1000) / 1000, p = (M - E.b[1]) / (E.a[1] - E.b[1]) * 100;
        return { tekst: `${E.el[0].toUpperCase() + E.el.slice(1)} bestaat in de natuur uit ${E.a[0]} en ${E.b[0]}. De gemiddelde atoommassa van ${E.el} is ${fu(M, 3)} u.<br>Bereken hoeveel procent van de ${E.el}atomen ${E.a[0]} is. Zoek de atoommassa's van de twee isotopen op in BiNaS tabel 25A.`, antw: p, dim: 'pct', sig: 3, eenheid: '%', marge: 0.015,
          valk: [[100 - p, `Dat is het percentage ${E.b[0]}.`]],
          uitleg: H.uitw([`gemiddeld ${fu(M, 3)} u`, `${E.a[0]}: ${fu(E.a[1], 5)} u, ${E.b[0]}: ${fu(E.b[1], 5)} u (BiNaS 25A)`], `percentage ${E.a[0]}`, [`Noem de fractie ${E.a[0]} <i>x</i>: ${fu(M, 3)} = <i>x</i> × ${fu(E.a[1], 3)} + (1 − <i>x</i>) × ${fu(E.b[1], 3)}`, `<i>x</i> = (${fu(M, 3)} − ${fu(E.b[1], 3)}) / (${fu(E.a[1], 3)} − ${fu(E.b[1], 3)}) = ${fu(p / 100, 4)}`, `Dat is ${H.f(p, 3)}% (BiNaS: ${fp(E.a[2])}%)`]) }; } },
    { id: 'g-zwaarwater', titel: 'Dichtheid van zwaar water', steun: ['b-molecuul'], gen(H) {
        const S = H.kies([
          { f: 'D₂O (zwaar water, met H-2)', a: [[2, 'H-2', 2.014102], [1, 'O-16', 15.99491]] },
          { f: 'T₂O (met tritium, H-3)', a: [[2, 'H-3', 3.016049], [1, 'O-16', 15.99491]] },
          { f: 'H₂¹⁸O (met O-18)', a: [[2, 'H-1', 1.007825], [1, 'O-18', 17.99916]] }]);
        const rho = H.kies([998, 1000, 997]), mh = 2 * 1.007825 + 15.99491, mx = S.a.reduce((s, [n, , a]) => s + n * a, 0), r = rho * mx / mh;
        return { tekst: `Gewoon water (H₂O met H-1 en O-16) heeft een dichtheid van ${rho} kg m⁻³. Neem aan dat een molecuul ${S.f} even groot is als een gewoon watermolecuul.<br>Bereken de dichtheid van ${S.f.split(' (')[0]}. Zoek de atoommassa's op in BiNaS tabel 25A.`, antw: r, dim: 'rho', sig: 4, eenheid: 'kg m⁻³', marge: 0.003,
          valk: [[rho * mh / mx, 'Je hebt de verhouding omgedraaid: het zwaardere molecuul geeft een grotere dichtheid.'], [rho, 'De dichtheid verandert wel: de moleculen zijn zwaarder.']],
          uitleg: H.uitw([`ρ(H₂O) = ${rho} kg m⁻³`, `H-1: 1,007825 u; ${S.a.map(([, n, a]) => n + ': ' + fu(a, 6) + ' u').join('; ')} (BiNaS 25A)`], 'ρ', [`<i>m</i>(H₂O) = 2 × 1,007825 + 15,99491 = ${fu(mh, 5)} u`, `<i>m</i>(${S.f.split(' (')[0]}) = ${S.a.map(([n, , a]) => (n > 1 ? n + ' × ' : '') + fu(a, 6)).join(' + ')} = ${fu(mx, 5)} u`, 'Even grote moleculen: de dichtheid is evenredig met de massa van een molecuul', `ρ = ${rho} × ${fu(mx, 5)} / ${fu(mh, 5)} = ${H.f(r, 5)} kg m⁻³`]) }; } },
    { id: 'g-moleculen', titel: 'Aantal moleculen in een hoeveelheid stof', steun: ['b-molecuul', 'b-mkg'], gen(H) {
        const S = H.kies([
          { f: 'H₂O', geg: 'H-1 en O-16', m: 2 * 1.007825 + 15.99491 },
          { f: 'D₂O', geg: 'H-2 en O-16', m: 2 * 2.014102 + 15.99491 },
          { f: 'T₂O', geg: 'H-3 en O-16', m: 2 * 3.016049 + 15.99491 },
          { f: 'CO₂', geg: 'C-12 en O-16', m: 12 + 2 * 15.99491 }]);
        const g = H.n(1.0, 50, 2), N = g.v * 1e-3 / (S.m * U);
        return { tekst: `Een buisje bevat ${g.t} g ${S.f} (alleen ${S.geg}).<br>Bereken hoeveel moleculen ${S.f} er in het buisje zitten. Zoek de atoommassa's op in BiNaS tabel 25A en de atomaire massaeenheid in tabel 7.`, antw: N, dim: '-', sig: 2,
          valk: [[g.v / (S.m * U), 'Reken gram eerst om naar kg.'], [g.v * 1e-3 / (Math.round(S.m) * 1.67e-24), 'Let op: 1 u = 1,66·10⁻²⁷ kg.']],
          uitleg: H.uitw([`<i>m</i> = ${g.t} g = ${H.f(g.v * 1e-3, 2)} kg`, `${S.geg} (BiNaS 25A), 1 u = 1,66054·10⁻²⁷ kg`], '<i>N</i>', [`<i>m</i><sub>molecuul</sub> = ${fu(S.m, 4)} u = ${fu(S.m, 4)} × 1,66054·10⁻²⁷ = ${H.f(S.m * U, 4)} kg`, `<i>N</i> = ${H.f(g.v * 1e-3, 2)} / ${H.f(S.m * U, 4)} = ${H.f(N, 3)}`]) }; } }
    /* /VWO-EXTRA */
  ])}
  ]
};
})();
