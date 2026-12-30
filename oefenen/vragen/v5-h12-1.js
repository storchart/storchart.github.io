/* Individueel oefenen – VWO 5 · H12 Medische beeldvorming · §12.1 Röntgendiagnostiek en echografie
   Bron: Polaris natuurkunde vwo 5, hoofdstuk 12 (blz. 188–193), opgaven 1–13 en Toets A (neutronendetector).
   Dit bestand definieert ook window.V5H12 (hulpfuncties voor heel H12): laad het als eerste van V5 H12,
   ná havo 4 H5 (window.H4H5), havo 5 H10 (window.H5H10 en de sets h5h10-3/4/5) en vwo 4 H1 (window.V4H1).
   De theorie van H12 lijkt sterk op havo 5 H10; sjablonen die gelijk zijn, worden uit die bestanden overgenomen (neem/tpl).
   Keuzes (voorgesteld aan Sjoerd 14 dec 2026): BiNaS-waarden zoekt de leerling zelf op (7A, 7B, 15A, 19B, 25A, 27D-3, 28F);
   halveringsdikte en halveringstijd met (½)ⁿ (ook met log) en A = ln2·N/t½ zijn voorkennis uit vwo 4 H5;
   basis alleen hele aantallen halveringen, gevorderd ook niet-gehele. Het mAs-getal eruit. Rekenen – gevorderd net wat lastiger dan havo. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, D = window.H5H10;
/* BiNaS 7A/7B */
const HP = 6.626e-34, C = 2.998e8, EL = 1.602e-19, ME = 9.109e-31, MN = 1.675e-27, U = 1.661e-27;
const GAM = 42.57e6;   /* γ voor waterstof in Hz T⁻¹ (staat altijd in de vraag) */
/* items of sjablonen uit een andere set overnemen; lijst = ['id', ['id', {overschrijf}], …] */
function neem(par, set, lijst) {
  const s = window.OEFENSETS[par].sets.find(x => x.id === set), bron = s.items || s.templates;
  return lijst.map(e => { const [id, o] = Array.isArray(e) ? e : [e, {}]; const it = bron.find(x => x.id === id); if (!it) throw new Error('neem: ' + par + ' ' + set + ' ' + id); return Object.assign({}, it, o); });
}
/* echo-diagram: pieken bij de gegeven tijden (µs) */
function echoFig(tijden, tmax) {
  const W = 520, Hh = 200, L = 40, R = 500, B = 160, T = 20, X = t => L + t / tmax * (R - L);
  let g = '';
  for (let t = 0; t <= tmax + 1e-9; t += tmax / 20) { const x = X(t), k = Math.round(t / (tmax / 20)); g += `<line x1="${x}" x2="${x}" y1="${T}" y2="${B}" stroke="${k % 5 ? '#e6eaf0' : '#b8c2cf'}"/>`; if (k % 5 === 0) g += `<text x="${x}" y="${B + 18}" font-size="12" text-anchor="middle">${K.g(t).replace(/,0$/, '')}</text>`; }
  let p = `M${X(0)},${B}`; const pk = [[0, 120]].concat(tijden.map((t, i) => [t, 90 - i * 15]));
  for (let k = 0; k <= 600; k++) { const t = tmax * k / 600; let y = 0; pk.forEach(([t0, h]) => { const d = (t - t0) / (tmax / 120); y += h * Math.exp(-d * d) * Math.abs(Math.cos(d * 3)); }); p += ` L${X(t)},${B - Math.min(y, 130)}`; }
  return `<svg viewBox="0 0 ${W} ${Hh + 10}" width="${W}">${g}<line x1="${L}" x2="${R}" y1="${B}" y2="${B}" stroke="#333"/><line x1="${L}" x2="${L}" y1="${T}" y2="${B}" stroke="#333"/><path d="${p}" fill="none" stroke="#d6336c" stroke-width="2"/><text x="${R}" y="${B - 6}" font-size="13" font-style="italic" text-anchor="end">t (µs)</text><text x="${L + 6}" y="${T + 12}" font-size="12" font-style="italic">signaal</text></svg>`;
}
/* CT-raster van 2 × 2 pixels zoals figuur 12.4. cel = 4 teksten (A, B, C, D); s = {r1: A+B, r2: C+D, k1: A+C, k2: B+D, d1: A+D, d2: B+C}, null = niet tonen */
function ctFig(cel, s) {
  const x0 = 150, y0 = 30, w = 70, t = (x, y, v, a) => `<text x="${x}" y="${y}" font-size="16" text-anchor="${a || 'middle'}" fill="#c2410c">${v}</text>`;
  const pijl = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#666" stroke-width="2" marker-end="url(#ctp)"/>`;
  let g = '';
  [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([i, j], k) => { g += `<rect x="${x0 + i * w}" y="${y0 + j * w}" width="${w}" height="${w}" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>`; g += t(x0 + i * w + w / 2, y0 + j * w + w / 2 + 6, cel[k]); });
  const fmt = v => v == null ? '?' : v;
  if (s.r1 !== undefined) g += pijl(x0 + 2 * w + 6, y0 + w / 2, x0 + 2 * w + 40, y0 + w / 2) + t(x0 + 2 * w + 48, y0 + w / 2 + 6, fmt(s.r1), 'start');
  if (s.r2 !== undefined) g += pijl(x0 + 2 * w + 6, y0 + 1.5 * w, x0 + 2 * w + 40, y0 + 1.5 * w) + t(x0 + 2 * w + 48, y0 + 1.5 * w + 6, fmt(s.r2), 'start');
  if (s.k1 !== undefined) g += pijl(x0 + w / 2, y0 + 2 * w + 6, x0 + w / 2, y0 + 2 * w + 36) + t(x0 + w / 2, y0 + 2 * w + 56, fmt(s.k1));
  if (s.k2 !== undefined) g += pijl(x0 + 1.5 * w, y0 + 2 * w + 6, x0 + 1.5 * w, y0 + 2 * w + 36) + t(x0 + 1.5 * w, y0 + 2 * w + 56, fmt(s.k2));
  if (s.d1 !== undefined) g += pijl(x0 + 2 * w + 4, y0 + 2 * w + 4, x0 + 2 * w + 28, y0 + 2 * w + 28) + t(x0 + 2 * w + 34, y0 + 2 * w + 46, fmt(s.d1), 'start');
  if (s.d2 !== undefined) g += pijl(x0 - 4, y0 + 2 * w + 4, x0 - 28, y0 + 2 * w + 28) + t(x0 - 34, y0 + 2 * w + 46, fmt(s.d2), 'end');
  return `<svg viewBox="0 0 440 250" width="440"><defs><marker id="ctp" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#666"/></marker></defs>${g}</svg>`;
}
window.V5H12 = { HP, C, EL, ME, MN, U, GAM, neem, echoFig, ctFig };

const vg = x => D.VGEL[x], VT = Object.keys(D.VGEL);
const ET = ['0,05', '0,1', '1,0', '2,0', '5,0', '10'];
const DHK = [['bot', 0], ['bot', 1], ['water', 0], ['water', 1], ['aluminium', 1], ['lood', 2], ['beton', 2], ['water', 2], ['bot', 2]];
const fp = x => K.g(x);
const lg = Math.log10;

window.OEFENSETS['v5h12-1'] = {
  titel: '§12.1 Röntgendiagnostiek en echografie',
  boek: 'Polaris vwo 5, §12.1 (blz. 188–189)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Diagnostiek, echografie met ultrageluid, de transducer, röntgenstraling en de CT-scan.',
    items: [
    { id: 't01', v: 'Wat is diagnostiek?', o: ['Onderzoek om vast te stellen welke ziekte iemand heeft', 'Behandeling om een ziekte die iemand heeft te genezen', 'Het maken van medicijnen', 'Maatregelen om je te beschermen tegen straling'], a: 0, fb: [null, 'Dat is therapie.', 'Nee.', 'Nee.'], uitleg: 'Voor een diagnose moeten artsen soms in het lichaam kijken.' },
    { id: 't02', v: 'Waarvan maakt echografie gebruik?', o: ['Ultrageluid', 'Röntgenstraling', 'Gammastraling', 'Radiogolven'], a: 0, fb: [null, 'Dat is een röntgenfoto of CT-scan.', 'Dat is nucleaire diagnostiek.', 'Die gebruikt MRI (§12.2).'], uitleg: 'Echografie gebruikt geluid, geen elektromagnetische straling.' },
    { id: 't03', v: 'Wat is ultrageluid?', o: ['Geluid met een frequentie boven 20 kHz', 'Geluid met een frequentie onder 20 Hz', 'Heel hard geluid', 'Elektromagnetische straling met een hoge frequentie'], a: 0, fb: [null, 'Dat is infrageluid.', 'Het gaat om de frequentie, niet om de geluidssterkte.', 'Het is geluid, geen EM-straling.'], uitleg: 'Boven de gehoorgrens van de mens (20 kHz): niet hoorbaar.' },
    { id: 't04', v: 'Waardoor kaatst bij echografie een deel van het geluid terug?', o: ['Op het grensvlak tussen twee stoffen, omdat de voortplantingssnelheid in die stoffen verschilt', 'Omdat het weefsel het geluid absorbeert en het daarna met een lagere frequentie weer uitzendt', 'Op het grensvlak tussen twee stoffen, omdat de frequentie in die stoffen verschilt', 'Omdat het geluid wordt omgezet in licht'], a: 0, uitleg: 'Ultrageluid heeft in verschillende stoffen verschillende voortplantingssnelheden; bij elk grensvlak kaatst een deel terug: de echo.' },
    { id: 't05', v: 'Wat doet een transducer?', o: ['Hij zendt ultrageluid uit en ontvangt de echo\'s', 'Hij zendt röntgenstraling uit', 'Hij vangt de röntgenstraling achter het lichaam op', 'Hij maakt de fotografische plaat zwart'], a: 0, uitleg: 'Figuur 12.1b: de transducer wordt op de huid gedrukt.' },
    { id: 't06', v: 'Wat gebruikt het echoapparaat om de afstand tot een grensvlak te bepalen?', o: ['De tijd tussen het uitzenden van de golf en het ontvangen van de echo', 'Het verschil in frequentie tussen de uitgezonden golf en de echo', 'De kleur van het weefsel', 'De intensiteit van de straling die door het weefsel wordt doorgelaten'], a: 0, uitleg: 'Met de geluidssnelheid in het weefsel volgt de afstand; het geluid gaat heen én terug.' },
    { id: 't07', v: 'Waarom ontvangt de transducer de echo van een dieper grensvlak (bijvoorbeeld tussen vruchtwater en foetus) iets later?', o: ['Het geluid moet een langere weg afleggen', 'Dieper weefsel kaatst langzamer terug', 'Diepe grensvlakken zenden later zelf geluid uit', 'De transducer wacht eerst op de eerste echo'], a: 0, uitleg: 'Een computer stelt uit alle echo\'s en hun tijden een beeld samen.' },
    { id: 't08', v: 'Wat is röntgenstraling?', o: ['Elektromagnetische straling, net als licht en gammastraling', 'Geluid met een heel hoge frequentie', 'Een stroom elektronen', 'Straling die alleen bij radioactief verval vrijkomt'], a: 0, fb: [null, 'Dat is ultrageluid.', 'Elektronen maken de straling in de röntgenbuis, maar de straling zelf is EM-straling.', 'Dat is gammastraling.'], uitleg: 'Röntgenstraling wordt opgewekt in een röntgenbuis.' },
    { id: 't09', v: 'Waar hangt het van af hoeveel röntgenstraling een weefsel absorbeert?', o: ['Van de frequentie van de straling en de dichtheid van het weefsel', 'Van de kleur van het weefsel en de hoeveelheid licht op de huid', 'Alleen van de temperatuur', 'Van de geluidssnelheid in het weefsel en de frequentie van de echo'], a: 0, uitleg: 'Hoe dichter het weefsel, hoe meer absorptie.' },
    { id: 't10', v: 'Hoe zie je bot op een röntgenopname?', o: ['Licht', 'Donker', 'Onzichtbaar', 'Even donker als zacht weefsel'], a: 0, fb: [null, 'Waar veel straling doorgaat, wordt de plaat zwart.', 'Bot houdt juist veel tegen.', 'Nee.'], uitleg: 'Doorgelaten straling maakt de plaat zwart; bot absorbeert veel en is dus licht.' },
    { id: 't11', v: 'Waarvoor staat CT?', o: ['Computed tomography', 'Contrasttechniek', 'Celtherapie', 'Computer-transducer'], a: 0, uitleg: 'Bij een CT-scan wordt het lichaam plakje voor plakje gescand met röntgenstraling.' },
    { id: 't12', v: 'Hoe werkt een CT-scan?', o: ['Een röntgenbuis draait rond het lichaamsdeel; detectoren aan de andere kant meten de doorgelaten straling', 'Een transducer draait rond het lichaamsdeel; detectoren aan de andere kant meten het doorgelaten geluid', 'De patiënt krijgt een tracer toegediend; detectoren rond het lichaam meten de straling die vrijkomt', 'Er wordt één röntgenfoto van voren gemaakt'], a: 0, fb: [null, 'Dat is echografie.', 'Dat is nucleaire diagnostiek (§12.3).', 'Dat is een gewone röntgenfoto.'], uitleg: 'Figuur 12.3: uit de metingen rondom berekent een computer waar meer en minder absorberende weefsels zitten.' },
    { id: 't13', v: 'Wat doet de computer bij een CT-scan met de gemeten intensiteiten (figuur 12.4)?', o: ['Hij berekent pixel voor pixel hoe sterk elk stukje van het plakje absorbeert', 'Hij telt voor elke stand alle intensiteiten op en maakt daar één grijswaarde van', 'Hij zet de intensiteiten om in de tijd die de straling erover deed', 'Hij berekent de halveringstijd'], a: 0, uitleg: 'Elke detector meet de straling langs één lijn; uit veel richtingen samen volgt de zwarting van elke pixel.' },
    { id: 't14', v: 'Wat gebeurt er nadat één plakje is gescand?', o: ['De patiënt schuift een stukje op en het volgende plakje wordt gescand', 'De röntgenbuis schuift een stukje dichterbij en scant hetzelfde plakje', 'De patiënt krijgt contrastvloeistof en het plakje wordt opnieuw gescand', 'Er wordt een echo gemaakt'], a: 0, uitleg: 'Zo ontstaat een reeks doorsneden (figuur 12.5).' },
    { id: 't15', v: 'Welke beeldvormingstechniek uit §12.1 gebruikt <b>geen</b> ioniserende straling?', o: ['Echografie', 'Röntgenfoto', 'CT-scan', 'Alle drie gebruiken ioniserende straling'], a: 0, uitleg: 'Geluid is niet ioniserend; röntgenstraling wel.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Echo: diepte en tijd (heen en terug), golflengte van ultrageluid, doorgelaten straling na een geheel aantal halveringsdiktes, straling door meerdere lagen, fotonenergie, CT-pixels. BiNaS 7A, 15A en 28F.',
    templates: neem('h5h10-3', 'basis', ['b-diep', 'b-tijd', ['b-lam', { titel: 'Golflengte van ultrageluid (opgave 8)' }], 'b-door', ['b-lagen', { titel: 'Straling door meerdere lagen (opgave 11)' }]]).concat([
    { id: 'b-foton', titel: 'Energie van een röntgenfoton (opgave 9)', gen(H) {
        const E1 = H.kies([30, 40, 50, 60, 80, 100]), E2 = H.int(1, 6) * 5, dE = E1 - E2;
        if (dE <= 0) return this.gen(H);
        return { tekst: `In een röntgenbuis wordt een elektron afgeremd van ${E1} keV naar ${E2} keV kinetische energie. Het verschil wordt uitgezonden als één röntgenfoton.<br>Bereken de energie van het foton in joule. Zoek de elektronvolt op in BiNaS tabel 7A.`, antw: dE * 1e3 * EL, dim: 'E', sig: 2, eenheid: 'J',
          valk: [[E1 * 1e3 * EL, 'Het foton krijgt het <b>verschil</b> in energie.'], [dE * EL, 'Het gaat om keV: vermenigvuldig ook met 1000.']],
          uitleg: H.uitw([`<i>E</i><sub>voor</sub> = ${E1} keV, <i>E</i><sub>na</sub> = ${E2} keV`, '1 eV = 1,602·10⁻¹⁹ J (BiNaS 7A)'], '<i>E</i><sub>f</sub> in J', [`<i>E</i><sub>f</sub> = ${E1} − ${E2} = ${dE} keV = ${dE}·10³ eV`, `<i>E</i><sub>f</sub> = ${dE}·10³ × 1,602·10⁻¹⁹ = ${H.f(dE * 1e3 * EL, 3)} J`]) }; } },
    { id: 'b-ct', titel: 'Wat meet de detector? (figuur 12.4)', gen(H) {
        const v = [H.int(2, 20), H.int(2, 20), H.int(2, 20), H.int(2, 20)];
        const r = H.kies([['r1', 'naar rechts langs de bovenste rij', v[0] + v[1], 'A + B'], ['r2', 'naar rechts langs de onderste rij', v[2] + v[3], 'C + D'], ['k1', 'naar beneden langs de linker kolom', v[0] + v[2], 'A + C'], ['k2', 'naar beneden langs de rechter kolom', v[1] + v[3], 'B + D'], ['d1', 'schuin naar rechtsonder (door A en D)', v[0] + v[3], 'A + D'], ['d2', 'schuin naar linksonder (door B en C)', v[1] + v[2], 'B + C']]);
        const s = {}; s[r[0]] = null;
        return { tekst: `Bij een CT-scan is een plakje verdeeld in vier pixels A, B, C en D. De getallen in de pixels geven aan hoeveel elke pixel absorbeert. Een detector meet de som van de pixels waar de straling doorheen gaat.<br>Welk getal meet de detector ${r[1]}?`, fig: ctFig(v.map(String), s), antw: r[2], dim: '-', sig: String(r[2]).length, marge: 0.0001,
          uitleg: H.uitw([`A = ${v[0]}, B = ${v[1]}, C = ${v[2]}, D = ${v[3]}`], 'som langs de lijn', [`${r[3]} = ${r[3].split(' + ').map(x => v['ABCD'.indexOf(x)]).join(' + ')} = ${r[2]}`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Welke techniek kies je, waarom pulsen, waarom bot licht is, CT tegenover röntgenfoto, hol of massief bot, contrast en halveringsdikte.',
    items: neem('h5h10-3', 'uitleg', [
      ['u01', { uitleg: 'Opgave 12: röntgenstraling is ioniserend en kan cellen beschadigen; geluid niet.' }],
      ['u02', { uitleg: 'Opgave 1c: zo kun je het tijdverschil tussen uitzenden en ontvangen meten.' }],
      ['u03', { uitleg: 'Opgave 3: bij een CT-scan wordt vanuit veel richtingen opgenomen.' }],
      ['u04', { uitleg: 'Een kleinere halveringsdikte betekent meer absorptie: lichter op de foto.' }],
      ['u05', { uitleg: 'Het contrast hangt af van het verschil in doorgelaten straling, niet alleen van de verhouding van de halveringsdiktes.', fb2: [null, 'Het aantal halveringen telt: bij allebei komt bijna niets meer door.', 'Nee.', 'Tandbeen absorbeert juist het meest.'] }],
      ['u06', { uitleg: 'Bij een groter verschil in halveringsdikte is het verschil in doorgelaten straling groter.' }],
      ['u07', { uitleg: 'Een CT-scan geeft een gedetailleerd beeld in plakjes.' }],
      ['u09', { uitleg: 'Zacht weefsel absorbeert weinig röntgenstraling en geeft dus nauwelijks contrast.' }],
      ['u10', { uitleg: 'Opgave 6a: bij een CT-scan worden vanuit veel richtingen opnames gemaakt.' }],
      ['u11', { uitleg: 'Opgave 2a: röntgenstraling is EM-straling, ultrageluid is geluid.' }]
    ]).concat([
    { id: 'u12', type: 'twee', v: 'Op een röntgenfoto van een bot is de rand lichter dan het midden.<br><b>Is het bot hol of massief?</b>', o1: ['Hol', 'Massief'], a1: 0,
      o2: ['Aan de rand gaat de straling door veel bot, in het midden door weinig bot (merg)', 'Bij een massief bot is de rand altijd het lichtst', 'In het midden wordt de meeste straling geabsorbeerd, dus daar zit het meeste bot', 'Licht betekent dat er veel straling doorkomt, dus aan de rand zit weinig bot'], a2: 0,
      fb1: [null, 'Bij een massieve cilinder gaat de straling in het midden door de meeste botmassa: dan is het midden het lichtst.'], fb2: [null, 'Andersom: bij een massief bot is het midden het lichtst.', 'Dan zou het midden lichter zijn.', 'Andersom: licht = veel geabsorbeerd.'], uitleg: 'Opgave 7 en 13c.' },
    { id: 'u13', type: 'twee', v: 'Een CT-scan wordt vaak in kleur weergegeven.<br><b>Wat is het voordeel?</b>', o1: ['Je ziet verschillen beter', 'Er is minder straling nodig'], a1: 0,
      o2: ['Onze ogen zien kleurverschillen beter dan verschillen in grijstint', 'Kleur geeft een scherper beeld, doordat de pixels kleiner worden', 'Gekleurde straling dringt dieper door in het weefsel dan grijze', 'De computer rekent sneller met kleuren'], a2: 0,
      fb1: [null, 'De kleur wordt pas achteraf door de computer toegevoegd.'], fb2: [null, 'Nee.', 'De straling heeft geen kleur.', 'Nee.'], uitleg: 'Opgave 5: het te bestuderen weefsel krijgt een kleur die afsteekt tegen de rest.' },
    { id: 'u14', type: 'twee', v: 'Een arts kiest voor een CT-scan, terwijl de stralingsbelasting veel groter is dan bij een röntgenfoto.<br><b>Waarom?</b>', o1: ['Het beeld is veel beter', 'De straling is minder schadelijk'], a1: 0,
      o2: ['De CT-scan geeft een gedetailleerd beeld in plakjes; dat nut weegt op tegen het extra risico', 'Bij een CT-scan wordt geen röntgenstraling gebruikt, dus de straling is minder schadelijk', 'Een röntgenfoto is duurder', 'Een CT-scan gebruikt geluid en geen straling, en dat geeft een scherper beeld van zacht weefsel'], a2: 0,
      fb1: [null, 'Het is dezelfde soort straling, alleen veel meer.'], fb2: [null, 'Wel.', 'Daar gaat het niet om.', 'Nee: röntgenstraling.'], uitleg: 'Opgave 6b.' },
    { id: 'u15', v: 'Een echografie gebruikt pulsen van 1 MHz tot 10 MHz. <b>Bij welke frequentie kun je de kleinste details zien?</b>', o: ['10 MHz, want dan is de golflengte het kleinst', '1 MHz, want dan is de golflengte het kleinst', '1 MHz, want dan gaat het geluid sneller', 'Dat maakt niet uit'], a: 0, uitleg: 'Opgave 8: λ = <i>v</i>/<i>f</i>; details kleiner dan ongeveer de golflengte zie je niet.' }
  ])},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Echodiagram, tijdsverschil, contrast, niet-geheel aantal halveringsdiktes, dikte van één laagje, verhouding van intensiteiten, CT-pixels terugrekenen, snelheid van een elektron na het uitzenden van een foton.',
    templates: neem('h5h10-3', 'gevorderd', [['g-echo', { titel: 'Dikte van een laag uit een echodiagram' }], ['g-res', { titel: 'Hoe klein is het tijdsverschil? (opgave 8b)' }], ['g-contrast', { titel: 'Verschil in doorgelaten straling' }], 'g-nietgeheel', 'g-bot']).concat([
    { id: 'g-laagje', titel: 'Dikte van één laagje (toets: neutronendetector)', steun: ['b-door'], gen(H) {
        const dh = H.kies([0.29, 0.35, 0.42, 0.50, 0.86, 1.2]), n = H.int(4, 10), p = H.kies([20, 25, 30, 35, 40, 45, 55, 60, 65, 70]), door = 1 - p / 100, nh = lg(door) / lg(0.5), dtot = nh * dh, d1 = dtot / n;
        return { tekst: `Een detector bestaat uit ${n} gelijke laagjes van hetzelfde materiaal op elkaar. Voor de gebruikte röntgenstraling heeft het materiaal een halveringsdikte van ${H.f(dh, 2)} cm. De ${n} laagjes samen absorberen ${p}% van de opvallende straling.<br>Bereken de dikte van één laagje.`, antw: d1 * 0.01, dim: 'L', sig: 2, eenheid: 'mm',
          valk: [[lg(p / 100) / lg(0.5) * dh / n * 0.01, `Er wordt ${p}% <b>geabsorbeerd</b>; doorgelaten wordt ${100 - p}%.`], [dtot * 0.01, `Dat is de dikte van alle ${n} laagjes samen.`]],
          uitleg: H.uitw([`geabsorbeerd ${p}%, dus doorgelaten ${100 - p}%`, `<i>d</i>½ = ${H.f(dh, 2)} cm; ${n} laagjes`], 'dikte van één laagje', [`(½)ⁿ = ${H.f(door, 2)} → <i>n</i> = log ${H.f(door, 2)} / log 0,5 = ${H.f(nh, 3)}`, `<i>d</i><sub>totaal</sub> = <i>n</i>·<i>d</i>½ = ${H.f(nh, 3)} × ${H.f(dh, 2)} = ${H.f(dtot, 3)} cm`, `één laagje: ${H.f(dtot, 3)} / ${n} = ${H.f(d1, 3)} cm`]) }; } },
    { id: 'g-verh', titel: 'Verhouding van de doorgelaten intensiteit (opgave 13)', steun: ['b-door'], gen(H) {
        const i = H.kies([2, 3, 4]), dw = D.DH.water[i], db = D.DH.bot[i], b = H.n(1.5, 4.0, 2), w1 = H.n(2.0, 6.0, 2), w2 = H.n(5.0, 12, 2);
        const IA = 0.5 ** (b.v / db + w1.v / dw), IB = 0.5 ** (w2.v / dw), r = IA / IB;
        if (Math.abs(r - 1) < 0.06) return this.gen(H);
        return { tekst: `Gammastraling met een fotonenergie van ${ET[i]} MeV gaat langs twee lijnen door een been. Langs lijn A gaat de straling door ${b.t} cm bot en ${w1.t} cm zacht weefsel; langs lijn B alleen door ${w2.t} cm zacht weefsel. Zacht weefsel gedraagt zich als water.<br>Bereken de verhouding <i>I</i><sub>A</sub>/<i>I</i><sub>B</sub> van de doorgelaten intensiteiten. Zoek de halveringsdiktes op in BiNaS tabel 28F.`, antw: r, dim: '-', sig: 2, marge: 0.02,
          valk: [[1 / r, 'Je hebt <i>I</i><sub>B</sub>/<i>I</i><sub>A</sub> berekend.']],
          uitleg: H.uitw([`bot: <i>d</i>½ = ${fp(db)} cm; water: <i>d</i>½ = ${fp(dw)} cm (${ET[i]} MeV, BiNaS 28F)`, `A: ${b.t} cm bot + ${w1.t} cm weefsel; B: ${w2.t} cm weefsel`], '<i>I</i><sub>A</sub>/<i>I</i><sub>B</sub>', [`<i>I</i><sub>A</sub> = <i>I</i>₀·(½)<sup>${b.t}/${fp(db)}</sup>·(½)<sup>${w1.t}/${fp(dw)}</sup> = ${H.f(IA, 3)}·<i>I</i>₀`, `<i>I</i><sub>B</sub> = <i>I</i>₀·(½)<sup>${w2.t}/${fp(dw)}</sup> = ${H.f(IB, 3)}·<i>I</i>₀`, `<i>I</i><sub>A</sub>/<i>I</i><sub>B</sub> = ${H.f(IA, 3)} / ${H.f(IB, 3)} = ${H.f(r, 3)}`]) }; } },
    { id: 'g-ct', titel: 'Pixels terugrekenen bij een CT-scan (opgave 4)', steun: ['b-ct'], gen(H) {
        const v = [H.int(2, 18), H.int(2, 18), H.int(2, 18), H.int(2, 18)];
        const alle = { r1: v[0] + v[1], r2: v[2] + v[3], k1: v[0] + v[2], k2: v[1] + v[3], d1: v[0] + v[3], d2: v[1] + v[2] };
        const set = H.kies([['r1', 'k1', 'd1', 'd2'], ['r1', 'r2', 'k1', 'd1'], ['r2', 'k2', 'd1', 'd2'], ['k1', 'k2', 'r1', 'd2']]), s = {}; set.forEach(k => s[k] = alle[k]);
        const vr = H.int(0, 3), L = 'ABCD'[vr];
        return { tekst: `Bij een CT-scan is een plakje verdeeld in vier pixels A, B, C en D. Elke detector meet de som van de getallen van de pixels waar de straling doorheen gaat. De figuur toont vier metingen.<br>Bereken het getal van pixel ${L}.`, fig: ctFig(['A', 'B', 'C', 'D'], s), antw: v[vr], dim: '-', sig: String(v[vr]).length, marge: 0.0001,
          uitleg: H.uitw(set.map(k => ({ r1: 'A + B', r2: 'C + D', k1: 'A + C', k2: 'B + D', d1: 'A + D', d2: 'B + C' })[k] + ' = ' + alle[k]), 'pixel ' + L, ['Stel vergelijkingen op en combineer ze (optellen/aftrekken) tot er één onbekende over is.', `Oplossing: A = ${v[0]}, B = ${v[1]}, C = ${v[2]}, D = ${v[3]}`, `Controle: alle vier de sommen kloppen.`]) }; } },
    { id: 'g-remstr', titel: 'Snelheid van een elektron na het uitzenden van een foton (opgave 9c)', steun: ['b-foton'], gen(H) {
        const v1 = H.n(2.5, 4.0, 2), Ef = H.n(4.0, 15, 2), Ek1 = 0.5 * ME * (v1.v * 1e8) ** 2, Ek2 = Ek1 - Ef.v * 1e3 * EL;
        if (Ek2 < 0.15 * Ek1) return this.gen(H);
        const v2 = Math.sqrt(2 * Ek2 / ME);
        return { tekst: `In een röntgenbuis heeft een elektron een snelheid van ${v1.t}·10⁸ m s⁻¹. Het elektron zendt bij het afremmen één röntgenfoton uit van ${Ef.t} keV. Verwaarloos relativistische effecten.<br>Bereken de snelheid van het elektron na het uitzenden van het foton. Zoek de benodigde gegevens op in BiNaS tabel 7A en 7B.`, antw: v2, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[Math.sqrt(2 * Ef.v * 1e3 * EL / ME), 'Dat is de snelheid die hoort bij de fotonenergie. Trek de fotonenergie af van de kinetische energie.']],
          uitleg: H.uitw([`<i>v</i>₁ = ${v1.t}·10⁸ m s⁻¹; <i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg (BiNaS 7B)`, `<i>E</i><sub>f</sub> = ${Ef.t} keV = ${H.f(Ef.v * 1e3 * EL, 3)} J`], '<i>v</i>₂', [`<i>E</i><sub>k,1</sub> = ½<i>mv</i>₁² = ½ × 9,109·10⁻³¹ × (${v1.t}·10⁸)² = ${H.f(Ek1, 3)} J`, `<i>E</i><sub>k,2</sub> = ${H.f(Ek1, 3)} − ${H.f(Ef.v * 1e3 * EL, 3)} = ${H.f(Ek2, 3)} J`, `<i>v</i>₂ = √(2<i>E</i><sub>k,2</sub>/<i>m</i>) = ${H.f(v2, 3)} m s⁻¹`]) }; } }
  ])}
  ]
};
})();
