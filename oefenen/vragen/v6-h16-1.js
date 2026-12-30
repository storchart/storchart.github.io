/* Individueel oefenen – VWO 6 · H16 Quantummechanische modellen · §16.1 Deeltjes in een energieput
   Bron: Polaris natuurkunde vwo 6, blz. 92–93 (theorie) en opgaven 1–12.
   Dit bestand definieert ook window.V6H16 (constanten en figuren) voor de andere H16-bestanden: laad het als eerste van H16
   (na de H15-bestanden: het gebruikt V6H15.sci, k en schoon).
   BiNaS-waarden (7e editie) zoekt de leerling zelf op: tabel 7A (h, c, e), 7B (deeltjesmassa's). */
window.OEFENSETS = window.OEFENSETS || {};
window.V6H16 = (function () {
  const V15 = window.V6H15;
  const HP = 6.626e-34, C = 2.998e8, EL = 1.602e-19, ME = 9.109e-31, MP = 1.6726e-27, MA = 6.6447e-27;
  const DEELTJE = { elektron: ME, proton: MP };
  const MTXT = { elektron: '9,109·10⁻³¹', proton: '1,673·10⁻²⁷' };
  const MG = { elektron: '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg (BiNaS 7B)', proton: '<i>m</i><sub>p</sub> = 1,673·10⁻²⁷ kg (BiNaS 7B)' };
  const HT = '6,626·10⁻³⁴ J s', CT = '2,998·10⁸ m s⁻¹';
  const RANG = ['grondtoestand', 'eerste aangeslagen toestand', 'tweede aangeslagen toestand', 'derde aangeslagen toestand', 'vierde aangeslagen toestand', 'vijfde aangeslagen toestand'];
  const toestand = n => RANG[n - 1] + ' (<i>n</i> = ' + n + ')';
  const naam = n => RANG[n - 1];
  /* energie in de put: E_n = n²h²/(8mL²) */
  const Eput = (n, m, L) => n * n * HP * HP / (8 * m * L * L);
  /* energieniveauschema: niv = [[E, label links, label rechts]], o = {min, max, pijl:[i, j], as, breed} (geen HTML in SVG-tekst!) */
  function niveaus(niv, o) {
    o = o || {};
    const W = o.breed || 380, Hh = 300, T = 25, B = 270, xa = 22, x1 = 110, x2 = W - 110;
    const min = o.min != null ? o.min : Math.min(...niv.map(v => v[0])), max = o.max != null ? o.max : Math.max(...niv.map(v => v[0]));
    const srt = niv.map((v, i) => [v[0], i]).sort((a, b) => a[0] - b[0]), plek = {};
    srt.forEach((v, j) => { plek[v[1]] = j; });
    const Y = o.gelijk ? (e => { const j = srt.findIndex(v => v[0] === e); return B - j / (niv.length - 1) * (B - T); }) : (e => B - (e - min) / (max - min || 1) * (B - T));
    /* labels uit elkaar schuiven (minstens 14 px), de lijnen blijven op hun plek */
    const ly = srt.map(v => Y(v[0]));
    for (let j = 1; j < ly.length; j++) if (ly[j - 1] - ly[j] < 14) ly[j] = ly[j - 1] - 14;
    const over = T - 6 - ly[ly.length - 1];
    if (over > 0) for (let j = ly.length - 1; j >= 0; j--) { ly[j] += over; if (j > 0 && ly[j - 1] - ly[j] >= 14) break; }
    for (let j = ly.length - 2; j >= 0; j--) if (ly[j] - ly[j + 1] < 14) ly[j] = ly[j + 1] + 14;
    let g = `<rect width="${W}" height="${Hh}" fill="#fff"/><line x1="${xa}" y1="${B + 10}" x2="${xa}" y2="${T - 10}" stroke="#333" stroke-width="1.5"/><polygon points="${xa - 5},${T - 6} ${xa + 5},${T - 6} ${xa},${T - 16}" fill="#333"/><text x="${xa + 8}" y="${T - 8}" font-size="13" font-style="italic">${o.as || 'E'}</text>`;
    niv.forEach((v, i) => {
      const y = Y(v[0]), yl = ly[plek[i]];
      g += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#d9480f" stroke-width="2.5"/>`;
      if (v[1]) g += `<text x="${x1 - 6}" y="${yl + 4}" font-size="12" text-anchor="end">${v[1]}</text>`;
      if (v[2]) g += `<text x="${x2 + 6}" y="${yl + 4}" font-size="12">${v[2]}</text>`;
    });
    if (o.pijl) {
      const ya = Y(niv[o.pijl[0]][0]), yb = Y(niv[o.pijl[1]][0]), xp = (x1 + x2) / 2, r = yb > ya ? 1 : -1;
      g += `<line x1="${xp}" y1="${ya}" x2="${xp}" y2="${yb - r * 9}" stroke="#1c7ed6" stroke-width="2.5"/><polygon points="${xp - 6},${yb - r * 10} ${xp + 6},${yb - r * 10} ${xp},${yb}" fill="#1c7ed6"/>`;
    }
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}">${g}</svg>`;
  }
  /* oneindig diepe put met golffunctie Ψ (of Ψ² als kw) voor toestand n */
  function putPsi(n, kw) {
    const W = 300, Hh = 150, L = 40, R = 260, ym = kw ? 120 : 80, A = kw ? 85 : 55;
    let pad = '';
    for (let i = 0; i <= 120; i++) { const x = i / 120, s = Math.sin(n * Math.PI * x), y = kw ? s * s : s; pad += (i ? ' L' : 'M') + (L + x * (R - L)).toFixed(1) + ',' + (ym - A * y).toFixed(1); }
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}"><rect width="${W}" height="${Hh}" fill="#fff"/><rect x="${L - 14}" y="10" width="14" height="${Hh - 20}" fill="#adb5bd"/><rect x="${R}" y="10" width="14" height="${Hh - 20}" fill="#adb5bd"/><line x1="${L}" y1="${ym}" x2="${R}" y2="${ym}" stroke="#999" stroke-dasharray="4 3"/><path d="${pad}" fill="none" stroke="#d9480f" stroke-width="2.5"/><text x="${L + 6}" y="22" font-size="13" font-style="italic">${kw ? 'Ψ²' : 'Ψ'}</text></svg>`;
  }
  /* bandenschema: soort = geleider | isolator | halfgeleider | overlap */
  function banden(soort, o) {
    o = o || {};
    const W = 200, Hh = 260, x = 50, b = 100;
    const vb = 180, vh = 50, gap = { geleider: 40, isolator: 80, halfgeleider: 22, overlap: -20 }[soort];
    const gb = vb - gap - vh;
    let g = `<rect width="${W}" height="${Hh}" fill="#fff"/><line x1="30" y1="245" x2="30" y2="15" stroke="#333" stroke-width="1.5"/><polygon points="25,20 35,20 30,8" fill="#333"/><text x="36" y="18" font-size="12" font-style="italic">energie</text>`;
    g += `<rect x="${x}" y="${gb}" width="${b}" height="${vh}" fill="none" stroke="#333" stroke-width="1.5"/>`;
    if (soort !== 'overlap') g += `<rect x="${x}" y="${vb}" width="${b}" height="${vh}" fill="#f4a261" stroke="#333" stroke-width="1.5"/>`;
    else g += `<rect x="${x}" y="${vb}" width="${b}" height="${vh}" fill="#f4a261" stroke="#333" stroke-width="1.5"/><rect x="${x}" y="${gb}" width="${b}" height="${vh}" fill="none" stroke="#333" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    if (soort === 'geleider') g = g.replace(`<rect x="${x}" y="${vb}" width="${b}" height="${vh}" fill="#f4a261"`, `<rect x="${x}" y="${vb + vh / 2}" width="${b}" height="${vh / 2}" fill="#f4a261" stroke="none"/><rect x="${x}" y="${vb}" width="${b}" height="${vh}" fill="none"`);
    g += `<text x="${x + b / 2}" y="${gb + vh / 2 + 4}" font-size="11" text-anchor="middle">${o.boven || 'geleidingsband'}</text><text x="${x + b / 2}" y="${vb + vh / 2 + 4}" font-size="11" text-anchor="middle">${o.onder || 'valentieband'}</text>`;
    if (gap > 0 && soort !== 'geleider') g += `<text x="${x + b + 6}" y="${vb - gap / 2 + 4}" font-size="11">bandgap</text>`;
    if (o.lab) g += `<text x="${x + b / 2}" y="${Hh - 4}" font-size="13" text-anchor="middle">${o.lab}</text>`;
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}">${g}</svg>`;
  }
  return { HP, C, EL, ME, MP, MA, DEELTJE, MTXT, MG, HT, CT, RANG, toestand, naam, Eput, niveaus, putPsi, banden, sci: V15.sci, k: V15.k, schoon: V15.schoon };
})();

(function () {
const V = window.V6H16, { HP, C, EL, ME, MP, DEELTJE, MTXT, MG, HT, CT, toestand, naam, Eput, sci, k } = V;
const FORM = 'Voor een deeltje in een oneindig diepe ééndimensionale energieput geldt <i>E</i><sub>n</sub> = <i>n</i>²<i>h</i>²/(8<i>mL</i>²).';
const gH = '<i>h</i> = ' + HT + ' (BiNaS 7A)', gC = '<i>c</i> = ' + CT + ' (BiNaS 7A)';

window.OEFENSETS['v6h16-1'] = V.schoon({
  titel: '§16.1 Deeltjes in een energieput',
  boek: 'Polaris vwo 6, §16.1 (blz. 92–93)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Staande quantumgolven, het deeltje-in-een-doosjemodel, hoofdquantumgetal, de formule voor de energie en de oneindig diepe energieput.',
    items: [
    { id: 't01', v: 'Welke golven ontstaan als de ruimte waarin een quantumdeeltje kan bewegen begrensd is?', o: ['Staande golven', 'Lopende golven', 'Longitudinale golven', 'Geen golven: het deeltje staat dan stil'], a: 0, fb: [null, 'Lopende golven kaatsen tegen de wanden terug en vormen zo staande golven.', 'Het gaat om de golffunctie, niet om een drukgolf.', 'Ook een opgesloten deeltje heeft golfeigenschappen.'], uitleg: 'In een begrensde ruimte (atoomkern, atoom, molecuul) worden de eigenschappen van een deeltje beschreven door staande quantumgolven.' },
    { id: 't02', v: 'Wat beschrijft het deeltje-in-een-doosjemodel?', o: ['Een deeltje dat langs een lijn vrij kan bewegen en aan beide kanten niet door de wand kan ontsnappen', 'Een deeltje dat in drie richtingen door een doos kan vliegen en eruit kan ontsnappen', 'Een deeltje dat stilstaat in het midden van een doos', 'Een deeltje dat in een cirkelbaan om een kern draait'], a: 0, fb: [null, 'Het model is ééndimensionaal en het deeltje kan niet ontsnappen.', 'Het deeltje beweegt vrij heen en weer.', 'Dat is het atoommodel van Bohr.'], uitleg: 'Het ééndimensionale deeltje-in-een-doosjemodel: het deeltje kan alleen langs een lijn vrij bewegen en kan aan beide kanten niet door de wand ontsnappen.' },
    { id: 't03', v: 'Met welk voorbeeld uit de klassieke natuurkunde vergelijkt het boek een opgesloten quantumdeeltje?', o: ['Een aan beide kanten ingeklemde gitaarsnaar', 'Een steen die in een diepe put naar beneden valt', 'Een slinger', 'Een planeet die in een vaste baan om de zon draait'], a: 0, fb: [null, 'Een vallende steen vormt geen staande golf.', 'Een slinger trilt, maar vormt geen staande golf met knopen en buiken.', 'Dat lijkt op het model van Rutherford of Bohr.'], uitleg: 'In een ingeklemde gitaarsnaar ontstaan door interferentie van heen en weer lopende golven staande golven: de grondtoon en de boventonen (figuur 16.1).' },
    { id: 't04', v: 'Hoe heet het getal <i>n</i> dat aangeeft in welke energietoestand een quantumdeeltje zich bevindt?', o: ['Het hoofdquantumgetal', 'Het nevenquantumgetal', 'Het atoomnummer', 'Het massagetal'], a: 0, fb: [null, 'Het nevenquantumgetal <i>l</i> komt in §16.3 en gaat over de vorm van de orbitaal.', 'Het atoomnummer is het aantal protonen.', 'Het massagetal is het aantal kerndeeltjes.'], uitleg: 'Elke staande quantumgolf heeft een eigen golffunctie Ψ. Je nummert ze met het hoofdquantumgetal <i>n</i> = 1, 2, 3, …' },
    { id: 't05', v: 'Welke waarde van <i>n</i> hoort bij de grondtoestand?', o: ['<i>n</i> = 1', '<i>n</i> = 0', '<i>n</i> = 2', '<i>n</i> = ∞'], a: 0, fb: [null, '<i>n</i> = 0 bestaat niet: dan zou er geen golf zijn.', '<i>n</i> = 2 is de eerste aangeslagen toestand.', 'Bij oneindig grote <i>n</i> hoort geen grondtoestand.'], uitleg: 'Bij <i>n</i> = 1 hoort de grondtoestand. Hogere waarden van <i>n</i> horen bij de aangeslagen toestanden: <i>n</i> = 2 is de eerste aangeslagen toestand, <i>n</i> = 3 de tweede, enzovoort.' },
    { id: 't06', v: 'In welke toestand bevindt een deeltje zich bij <i>n</i> = 4?', o: ['In de derde aangeslagen toestand', 'In de vierde aangeslagen toestand', 'In de grondtoestand', 'In de tweede aangeslagen toestand'], a: 0, fb: [null, 'Let op: <i>n</i> = 1 is de grondtoestand, dus <i>n</i> = 2 is de eerste aangeslagen toestand.', 'De grondtoestand is <i>n</i> = 1.', 'De tweede aangeslagen toestand is <i>n</i> = 3.'], uitleg: '<i>n</i> = 1 is de grondtoestand, <i>n</i> = 2 de eerste aangeslagen toestand, <i>n</i> = 3 de tweede en <i>n</i> = 4 de derde aangeslagen toestand.' },
    { id: 't07', v: 'Wat geeft de waarschijnlijkheidsverdeling Ψ² aan?', o: ['Hoe groot de kans is om het deeltje op een bepaalde plek aan te treffen', 'Hoe groot de kinetische energie van het deeltje op een bepaalde plek is', 'Hoe snel het deeltje gemiddeld tussen de wanden heen en weer beweegt', 'Waar de wanden van de put staan'], a: 0, fb: [null, 'De energie volgt uit <i>n</i>, <i>m</i> en <i>L</i>.', 'Ψ² zegt iets over de plaats, niet over de snelheid.', 'De wanden liggen vast; Ψ² gaat over het deeltje.'], uitleg: 'Bij elke golffunctie Ψ hoort een waarschijnlijkheidsverdeling Ψ², die aangeeft hoe groot de kans is om het deeltje op een bepaalde plek aan te treffen (figuur 16.2).' },
    { id: 't08', v: 'Waar is in de grondtoestand de kans het grootst om het deeltje aan te treffen?', o: ['Precies in het midden van de put', 'Vlak bij de wanden', 'Overal even groot', 'Op een kwart en driekwart van de put'], a: 0, fb: [null, 'Bij de wanden is Ψ = 0, dus de kans is daar nul.', 'Ψ² heeft in de grondtoestand één top.', 'Dat geldt voor de eerste aangeslagen toestand (<i>n</i> = 2).'], uitleg: 'In de grondtoestand (<i>n</i> = 1) is Ψ een halve golf met de buik in het midden. Ψ² heeft daar zijn top: de kans is in het midden het grootst.' },
    { id: 't09', v: 'Welke formule geldt voor de lengte <i>L</i> van het doosje en de golflengte λ van de staande quantumgolf?', o: ['<i>L</i> = <i>n</i> · ½λ', '<i>L</i> = <i>n</i> · λ', '<i>L</i> = ¼λ · <i>n</i>', '<i>L</i> = λ/<i>n</i>'], a: 0, fb: [null, 'Dan zou de grondtoestand een hele golflengte zijn; het is een halve.', 'Een kwart golflengte hoort bij een buis die aan één kant open is.', 'Dan zou λ = <i>nL</i> zijn: de golflengte wordt juist kleiner bij grotere <i>n</i>.'], uitleg: 'In de put passen een geheel aantal halve golflengtes: <i>L</i> = <i>n</i> · ½λ, dus λ = 2<i>L</i>/<i>n</i>.' },
    { id: 't10', v: 'Welke energie heeft een vrij bewegend quantumdeeltje in het deeltje-in-een-doosjemodel?', o: ['Alleen kinetische energie', 'Alleen potentiële energie', 'Kinetische en elektrische energie', 'Geen energie'], a: 0, fb: [null, 'Het deeltje ondervindt in het doosje geen elektrische krachten.', 'Er werken geen elektrische krachten in het doosje, dus geen elektrische energie.', 'Het deeltje heeft wel energie: zelfs in de grondtoestand is <i>E</i> niet nul.'], uitleg: 'Het deeltje beweegt vrij en ondervindt geen elektrische krachten. Potentiële energie speelt geen rol: de totale energie is gelijk aan de kinetische energie.' },
    { id: 't11', v: 'Welke formule geldt voor de energie van een opgesloten quantumdeeltje dat vrij kan bewegen?', o: ['<i>E</i><sub>n</sub> = <i>n</i>²<i>h</i>²/(8<i>mL</i>²)', '<i>E</i><sub>n</sub> = <i>nh</i>/(2<i>mL</i>)', '<i>E</i><sub>n</sub> = −13,6/<i>n</i>² eV', '<i>E</i><sub>n</sub> = <i>n</i>²<i>h</i>/(8<i>mL</i>)'], a: 0, fb: [null, 'Dat is de snelheid <i>v</i> = <i>nh</i>/(2<i>Lm</i>).', 'Dat is de formule voor het waterstofatoom (§16.2).', 'Zowel <i>h</i> als <i>L</i> staan in het kwadraat.'], uitleg: 'Uit <i>L</i> = <i>n</i>·½λ, λ = <i>h</i>/(<i>mv</i>) en <i>E</i><sub>k</sub> = ½<i>mv</i>² volgt <i>E</i><sub>n</sub> = <i>n</i>²<i>h</i>²/(8<i>mL</i>²).' },
    { id: 't12', v: 'Wat betekent het dat de energie van een opgesloten quantumdeeltje <i>gequantiseerd</i> is?', o: ['Er is slechts een discreet aantal energieniveaus mogelijk', 'De energie kan elke waarde hebben tussen nul en oneindig', 'De energie is altijd nul', 'De energie neemt af in stapjes die steeds even groot zijn'], a: 0, fb: [null, 'Juist niet: alleen bepaalde waarden zijn mogelijk.', 'Zelfs in de grondtoestand is de energie niet nul.', 'Zonder overgang blijft de energie gelijk.'], uitleg: 'Gequantiseerd: er zijn alleen bepaalde (discrete) energieniveaus mogelijk, horend bij <i>n</i> = 1, 2, 3, … (zie ook hoofdstuk 11).' },
    { id: 't13', v: 'Waarom heet het model een <i>oneindig diepe</i> energieput?', o: ['Het deeltje kan nooit ontsnappen: daarvoor is oneindig veel energie nodig', 'De put is oneindig breed: het deeltje kan zich overal in de ruimte bevinden', 'Het deeltje heeft in de put zelf een oneindig grote hoeveelheid energie', 'Er zijn oneindig veel deeltjes in de put'], a: 0, fb: [null, 'De breedte is <i>L</i>, een eindige lengte.', 'Het deeltje heeft een eindige energie <i>E</i><sub>n</sub>.', 'Het model gaat over één deeltje.'], uitleg: 'De wanden zijn ondoordringbaar: het deeltje heeft oneindig veel energie nodig om te ontsnappen. De wanden vormen een oneindig hoge energiebarrière (figuur 16.3).' },
    { id: 't14', v: 'Hoe hangt de energie <i>E</i><sub>n</sub> in een oneindig diepe energieput af van het hoofdquantumgetal <i>n</i>?', o: ['Recht evenredig met <i>n</i>²', 'Recht evenredig met <i>n</i>', 'Omgekeerd evenredig met <i>n</i>²', 'Onafhankelijk van <i>n</i>'], a: 0, fb: [null, 'In de formule staat <i>n</i>².', 'Omgekeerd evenredig met <i>n</i>² geldt voor het waterstofatoom (§16.2).', 'Hogere toestanden hebben meer energie.'], uitleg: '<i>E</i><sub>n</sub> = <i>n</i>²<i>h</i>²/(8<i>mL</i>²): de energie is recht evenredig met <i>n</i>². Dus <i>E</i><sub>2</sub> = 4<i>E</i><sub>1</sub>, <i>E</i><sub>3</sub> = 9<i>E</i><sub>1</sub>.' },
    { id: 't15', v: 'Is de kleinst mogelijke energie (bij <i>n</i> = 1) van een opgesloten deeltje gelijk aan nul?', o: ['Nee, <i>E</i><sub>1</sub> = <i>h</i>²/(8<i>mL</i>²)', 'Ja, in de grondtoestand staat het deeltje stil', 'Ja, want er is geen potentiële energie', 'Nee, <i>E</i><sub>1</sub> is oneindig groot'], a: 0, fb: [null, 'Een opgesloten deeltje staat nooit stil: er past minstens een halve golflengte in de put.', 'Ook zonder potentiële energie is er kinetische energie.', 'Oneindig is de energie die nodig is om te ontsnappen.'], uitleg: 'De kleinst mogelijke energie is niet nul, maar <i>E</i><sub>1</sub> = <i>h</i>²/(8<i>mL</i>²).' },
    { id: 't16', v: 'Wat gebeurt er met de energie van de grondtoestand als de put breder wordt?', o: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk', 'Die wordt nul'], a: 0, fb: [null, '<i>L</i> staat in de noemer.', '<i>E</i> hangt af van <i>L</i>.', 'Alleen bij een oneindig brede put zou <i>E</i><sub>1</sub> naar nul gaan.'], uitleg: '<i>E</i><sub>1</sub> = <i>h</i>²/(8<i>mL</i>²): de energie is omgekeerd evenredig met <i>L</i>². Een bredere put geeft een kleinere energie.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'De energie in een oneindig diepe energieput, de golflengte van de staande golf en van een uitgezonden foton.',
    templates: [
    { id: 'b-E1', titel: 'Energie in de grondtoestand', gen(H) {
        const d = H.kies(['elektron', 'elektron', 'proton']), m = DEELTJE[d];
        const L = d === 'elektron' ? H.n(0.10, 2.0, 2) : H.n(2.0, 15, 2), Lm = L.v * (d === 'elektron' ? 1e-9 : 1e-15), E = Eput(1, m, Lm), sig = 2;
        const eh = d === 'elektron' ? H.kies(['eV', 'J']) : H.kies(['MeV', 'J']);
        return { tekst: `${FORM}<br>Een ${d} zit opgesloten in een oneindig diepe energieput met een lengte van ${L.t} ${d === 'elektron' ? 'nm' : 'fm (1 fm = 10⁻¹⁵ m)'}.<br>Bereken de energie van het ${d} in de grondtoestand. Zoek de massa op in BiNaS tabel 7B.`, antw: E, dim: 'E', sig, eenheid: eh,
          uitleg: H.uitw([`<i>L</i> = ${sci(Lm, 2)} m`, MG[d], gH, '<i>n</i> = 1'], '<i>E</i><sub>1</sub>', [`<i>E</i><sub>1</sub> = <i>h</i>²/(8<i>mL</i>²) = (6,626·10⁻³⁴)² / (8 × ${MTXT[d]} × (${sci(Lm, 2)})²) = ${sci(E, 3)} J`, `= ${sci(E / EL, 3)} eV`]),
          valk: [[HP * HP / (8 * m * Lm), 'Kwadrateer ook <i>L</i>.'], [HP / (8 * m * Lm * Lm), 'Kwadrateer ook <i>h</i>.'], [E * 8, 'Vergeet de 8 in de noemer niet.']] }; } },
    { id: 'b-En', titel: 'Energie van een aangeslagen toestand', gen(H) {
        const E1 = H.n(0.20, 3.0, 2), n = H.int(2, 5), E = n * n * E1.v * EL, sig = 2;
        return { tekst: `${FORM}<br>Een deeltje in een oneindig diepe energieput heeft in de grondtoestand een energie van ${E1.t} eV.<br>Bereken de energie van het deeltje in de ${naam(n)}.`, antw: E, dim: 'E', sig, eenheid: 'eV',
          uitleg: H.uitw([`<i>E</i><sub>1</sub> = ${E1.t} eV`, `${naam(n)}: <i>n</i> = ${n}`], '<i>E</i><sub>' + n + '</sub>', [`<i>E</i> is recht evenredig met <i>n</i>²`, `<i>E</i><sub>${n}</sub> = ${n}² × ${E1.t} = ${k(n * n * E1.v, 2)} eV`]),
          valk: [[(n + 1) * (n + 1) * E1.v * EL, `De ${naam(n)} hoort bij <i>n</i> = ${n}: de grondtoestand is <i>n</i> = 1.`], [n * E1.v * EL, 'De energie is evenredig met <i>n</i>², niet met <i>n</i>.']] }; } },
    { id: 'b-lam', titel: 'Golflengte van de staande quantumgolf', gen(H) {
        const L = H.n(0.20, 2.0, 2), n = H.int(1, 5), lam = 2 * L.v / n, sig = 2;
        return { tekst: `Een elektron zit opgesloten in een oneindig diepe energieput met een lengte van ${L.t} nm. Het elektron is in de ${toestand(n)}.<br>Bereken de golflengte van de staande quantumgolf.`, antw: lam * 1e-9, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`<i>L</i> = ${L.t} nm`, `<i>n</i> = ${n}`], 'λ', [`<i>L</i> = <i>n</i> · ½λ → λ = 2<i>L</i>/<i>n</i>`, `λ = 2 × ${L.t} / ${n} = ${H.f(lam, 3)} nm`]),
          valk: n > 1 ? [[L.v / n * 1e-9, 'In de put passen <i>n</i> halve golflengtes: λ = 2<i>L</i>/<i>n</i>.'], [2 * L.v * n * 1e-9, 'λ = 2<i>L</i>/<i>n</i>: delen door <i>n</i>.']] : [[L.v * 1e-9, 'In de grondtoestand is de put een halve golflengte lang.']] }; } },
    { id: 'b-v', titel: 'Snelheid van het opgesloten deeltje', gen(H) {
        const L = H.n(0.10, 1.5, 2), n = H.int(1, 3), v = n * HP / (2 * L.v * 1e-9 * ME), sig = 2;
        return { tekst: `Voor de snelheid van een deeltje in een oneindig diepe energieput geldt <i>v</i> = <i>nh</i>/(2<i>Lm</i>).<br>Een elektron zit opgesloten in een put met een lengte van ${L.t} nm en is in de ${toestand(n)}.<br>Bereken de snelheid van het elektron.`, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
          uitleg: H.uitw([`<i>L</i> = ${sci(L.v * 1e-9, 2)} m`, MG.elektron, gH, `<i>n</i> = ${n}`], '<i>v</i>', [`<i>v</i> = <i>nh</i>/(2<i>Lm</i>) = ${n} × 6,626·10⁻³⁴ / (2 × ${sci(L.v * 1e-9, 2)} × 9,109·10⁻³¹) = ${sci(v, 3)} m s⁻¹`]),
          valk: [[v * 2, 'Vergeet de 2 in de noemer niet.']] }; } },
    { id: 'b-foton', titel: 'Golflengte van het uitgezonden foton', gen(H) {
        const E1 = H.n(0.10, 0.90, 2), ni = H.int(2, 4), nf = H.int(1, ni - 1), dE = (ni * ni - nf * nf) * E1.v * EL, lam = HP * C / dE, sig = 2;
        return { tekst: `${FORM}<br>Een elektron in een oneindig diepe energieput heeft in de grondtoestand een energie van ${E1.t} eV. Het elektron valt terug van de ${toestand(ni)} naar de ${toestand(nf)} en zendt daarbij een foton uit.<br>Bereken de golflengte van dit foton.`, antw: lam, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`<i>E</i><sub>1</sub> = ${E1.t} eV`, `<i>n</i> = ${ni} → <i>n</i> = ${nf}`, gH, gC], 'λ', [`<i>E</i><sub>${ni}</sub> = ${ni * ni} × ${E1.t} = ${k(ni * ni * E1.v, 2)} eV, <i>E</i><sub>${nf}</sub> = ${nf * nf} × ${E1.t} = ${k(nf * nf * E1.v, 2)} eV`, `<i>E</i><sub>f</sub> = ${k((ni * ni - nf * nf) * E1.v, 2)} eV = ${sci(dE, 3)} J`, `λ = <i>hc</i>/<i>E</i><sub>f</sub> = 6,626·10⁻³⁴ × 2,998·10⁸ / ${sci(dE, 3)} = ${sci(lam, 3)} m`]),
          valk: [[HP * C / (ni * ni * E1.v * EL), 'De energie van het foton is het verschil tussen de twee niveaus.'], [HP * C / ((ni - nf) * E1.v * EL), 'De energie is evenredig met <i>n</i>²: reken <i>E</i><sub>' + ni + '</sub> en <i>E</i><sub>' + nf + '</sub> eerst uit.']] }; } },
    { id: 'b-L', titel: 'Lengte van de put uit de energie', gen(H) {
        const E = H.n(0.10, 5.0, 2), L = HP / Math.sqrt(8 * ME * E.v * EL), sig = 2;
        return { tekst: `${FORM}<br>Een elektron in een oneindig diepe energieput heeft in de grondtoestand een energie van ${E.t} eV.<br>Bereken de lengte van de put.`, antw: L, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`<i>E</i><sub>1</sub> = ${E.t} eV = ${sci(E.v * EL, 3)} J`, MG.elektron, gH], '<i>L</i>', [`<i>L</i>² = <i>h</i>²/(8<i>mE</i>) = (6,626·10⁻³⁴)² / (8 × 9,109·10⁻³¹ × ${sci(E.v * EL, 3)}) = ${sci(L * L, 3)} m²`, `<i>L</i> = ${sci(L, 3)} m`]),
          valk: [[L * L * 1e9, 'Neem nog de wortel.'], [HP / Math.sqrt(8 * ME * E.v), 'Reken de energie eerst om naar joule.']] }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Breedte van de put, massa, gitaarsnaar en quantumgolf, waar is het deeltje en de energieverschillen tussen de niveaus.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een elektron zit in een oneindig diepe energieput. De put wordt twee keer zo breed gemaakt.<br><b>Wat gebeurt er met de energie van de grondtoestand?</b>', o1: ['Die wordt 4 keer zo klein', 'Die wordt 2 keer zo klein', 'Die wordt 4 keer zo groot', 'Die blijft gelijk'], a1: 0,
      o2: ['<i>E</i> is omgekeerd evenredig met <i>L</i>²', '<i>E</i> is omgekeerd evenredig met <i>L</i>', '<i>E</i> is recht evenredig met <i>L</i>²', 'De energie hangt alleen van <i>n</i> af'], a2: 0,
      fb1: [null, 'In de formule staat <i>L</i>².', 'Een bredere put geeft juist minder energie.', '<i>L</i> staat in de formule.'], fb2: [null, 'Het is <i>L</i>², niet <i>L</i>.', '<i>L</i>² staat in de noemer.', '<i>E</i> hangt ook van <i>m</i> en <i>L</i> af.'],
      uitleg: '<i>E</i><sub>1</sub> = <i>h</i>²/(8<i>mL</i>²). Bij een twee keer zo brede put wordt <i>L</i>² vier keer zo groot, dus de energie vier keer zo klein.' },
    { id: 'u02', type: 'twee', v: 'Een proton en een elektron zitten elk in een even brede oneindig diepe energieput, allebei in de grondtoestand.<br><b>Welk deeltje heeft de grootste energie?</b>', o1: ['Het elektron', 'Het proton', 'Ze hebben evenveel energie'], a1: 0,
      o2: ['<i>E</i> is omgekeerd evenredig met de massa, en het elektron is veel lichter', '<i>E</i> is recht evenredig met de massa, en het proton is veel zwaarder', 'De energie hangt alleen van <i>n</i> en <i>L</i> af, en die zijn gelijk', 'Het elektron is geladen en het proton niet'], a2: 0,
      fb1: [null, 'Kijk waar <i>m</i> in de formule staat.', 'De massa staat in de formule.'], fb2: [null, 'De massa staat in de noemer.', 'Ook <i>m</i> staat in de formule.', 'Beide zijn geladen, en lading staat niet in de formule.'],
      uitleg: '<i>E</i><sub>1</sub> = <i>h</i>²/(8<i>mL</i>²): een kleinere massa geeft een grotere energie. Het elektron is ongeveer 1836 keer zo licht als het proton.' },
    { id: 'u03', type: 'twee', v: 'Een deeltje zit in een oneindig diepe energieput in de eerste aangeslagen toestand (<i>n</i> = 2).<br><b>Hoe groot is de kans om het deeltje precies in het midden van de put aan te treffen?</b>', o1: ['Nul', 'Maximaal', 'Even groot als overal elders'], a1: 0,
      o2: ['In het midden zit een knoop van Ψ, dus daar is ook Ψ² nul', 'In het midden zit een buik van Ψ, dus daar is Ψ² maximaal', 'De kans is overal in de put even groot', 'In het midden beweegt het deeltje het snelst, dus daar is Ψ² klein'], a2: 0,
      fb1: [null, 'Dat geldt voor de grondtoestand.', 'Ψ² heeft toppen en nulpunten.'], fb2: [null, 'Bij <i>n</i> = 2 past er precies één hele golflengte in de put: midden is een knoop.', 'Ψ² is niet overal gelijk.', 'Het gaat om Ψ², niet om de snelheid.'],
      uitleg: 'Bij <i>n</i> = 2 is <i>L</i> = λ: in het midden zit een knoop. Daar is Ψ = 0 en dus Ψ² = 0: de kans om het deeltje daar aan te treffen is nul.' },
    { id: 'u04', v: 'Wat is een <b>overeenkomst</b> tussen golven in een gitaarsnaar en quantumgolven in een oneindig diepe energieput?', o: ['Beide zijn staande golven met knopen aan de uiteinden', 'Beide hebben een energie die evenredig is met <i>n</i>²', 'Beide geven de kans om een deeltje aan te treffen', 'Beide bestaan uit trillende luchtdeeltjes'], a: 0, fb: [null, 'Bij een snaar is de frequentie evenredig met <i>n</i>, dus niet de energie met <i>n</i>².', 'Bij een snaar is de uitwijking een echte beweging, geen kans.', 'Een snaar trilt zelf; quantumgolven zijn geen luchttrillingen.'], uitleg: 'Beide zijn staande golven met knopen aan de vaste uiteinden; er passen een geheel aantal halve golflengtes in. Een verschil: bij een snaar trilt de snaar echt, bij een quantumgolf geeft Ψ² een kans.' },
    { id: 'u05', type: 'twee', v: 'Een elektron in een oneindig diepe energieput valt terug van <i>n</i> = 3 naar <i>n</i> = 2, of van <i>n</i> = 2 naar <i>n</i> = 1.<br><b>Bij welke overgang heeft het uitgezonden foton de kleinste golflengte?</b>', o1: ['Van <i>n</i> = 3 naar <i>n</i> = 2', 'Van <i>n</i> = 2 naar <i>n</i> = 1', 'Bij beide even groot'], a1: 0,
      o2: ['De energieverschillen zijn 9 − 4 = 5 keer en 4 − 1 = 3 keer <i>E</i><sub>1</sub>: meer energie, kleinere golflengte', 'Hoe lager het niveau, hoe verder de niveaus uit elkaar liggen: van 2 naar 1 is het energieverschil dus groter', 'Bij beide overgangen gaat <i>n</i> met 1 omlaag, dus zijn het energieverschil en de golflengte precies gelijk', 'Een groter energieverschil geeft een grotere golflengte'], a2: 0,
      fb1: [null, 'Reken de energieverschillen uit met <i>E</i> ∼ <i>n</i>².', 'De niveaus liggen niet op gelijke afstanden.'], fb2: [null, 'Bij <i>E</i> ∼ <i>n</i>² liggen hogere niveaus juist verder uit elkaar.', 'De niveaus liggen niet op gelijke afstand.', 'λ = <i>hc</i>/<i>E</i>: meer energie geeft een kleinere golflengte.'],
      uitleg: 'Met <i>E</i> ∼ <i>n</i>²: <i>E</i><sub>3</sub> − <i>E</i><sub>2</sub> = 5<i>E</i><sub>1</sub> en <i>E</i><sub>2</sub> − <i>E</i><sub>1</sub> = 3<i>E</i><sub>1</sub>. Het foton van 3 → 2 heeft meer energie en dus een kleinere golflengte.' },
    { id: 'u06', v: 'Waarom kan een opgesloten quantumdeeltje niet stilstaan?', o: ['Er moet minstens een halve golflengte in de put passen, dus λ is eindig en de snelheid is niet nul', 'De wanden van de put trekken het deeltje steeds aan, zodat het altijd naar een van beide toe beweegt', 'Een stilstaand deeltje heeft een oneindig grote massa', 'Het deeltje wordt in de put steeds door fotonen aangestoten, en daardoor krijgt het telkens weer snelheid'], a: 0, fb: [null, 'In het model werken er geen krachten in de put.', 'De massa hangt niet van de snelheid af in dit model.', 'Er zijn geen fotonen nodig om de grondtoestand te verklaren.'], uitleg: 'In de grondtoestand is λ = 2<i>L</i>. Met λ = <i>h</i>/(<i>mv</i>) volgt <i>v</i> = <i>h</i>/(2<i>mL</i>) &gt; 0: het deeltje staat nooit stil, en <i>E</i><sub>1</sub> is niet nul.' },
    { id: 'u07', type: 'twee', v: 'Een elektron zit opgesloten in een molecuul en een ander elektron in een veel kleiner atoom. Beide beschouw je als een oneindig diepe energieput.<br><b>Welk elektron kan fotonen met de grootste golflengte absorberen?</b>', o1: ['Het elektron in het molecuul', 'Het elektron in het atoom', 'Dat is bij beide gelijk'], a1: 0,
      o2: ['In een bredere put liggen de niveaus dichter bij elkaar: kleinere energieverschillen, grotere λ', 'In een bredere put liggen de niveaus verder uit elkaar: grotere energieverschillen, grotere λ', 'De golflengte hangt alleen af van de niveaus <i>n</i> waartussen het elektron springt, niet van de breedte', 'Een groter systeem heeft meer energie'], a2: 0,
      fb1: [null, 'Kijk naar <i>L</i> in de formule.', '<i>L</i> verschilt, dus ook de energieverschillen.'], fb2: [null, '<i>E</i> ∼ 1/<i>L</i>²: een bredere put geeft kleinere energieën.', 'Ook <i>L</i> bepaalt de energie.', 'Juist kleinere energieën bij een grotere <i>L</i>.'],
      uitleg: 'Het molecuul is breder, dus <i>L</i> groter en alle energieën en energieverschillen kleiner (<i>E</i> ∼ 1/<i>L</i>²). Een kleiner energieverschil hoort bij een foton met een grotere golflengte.' },
    { id: 'u08', v: 'Bij een deeltje in een oneindig diepe energieput in de tweede aangeslagen toestand (<i>n</i> = 3): op hoeveel plaatsen tussen de wanden is de kans het grootst om het deeltje aan te treffen?', o: ['3', '2', '1', '4'], a: 0, fb: [null, 'Er zijn 2 knopen tussen de wanden, maar 3 buiken.', 'Eén top hoort bij de grondtoestand.', 'Bij <i>n</i> = 3 passen er drie halve golflengtes in de put.'], uitleg: 'Bij <i>n</i> = 3 passen er drie halve golflengtes in de put: Ψ heeft drie buiken, dus Ψ² drie toppen.' },
    { id: 'u09', type: 'twee', v: 'Een proton in een atoomkern en een elektron in een atoom beschouw je allebei als een deeltje in een oneindig diepe energieput (kern 2,0·10⁻¹⁵ m, atoom 1,0·10⁻¹⁰ m).<br><b>Welk deeltje heeft in de grondtoestand de grootste energie?</b>', o1: ['Het proton', 'Het elektron', 'Ze hebben ongeveer evenveel energie'], a1: 0,
      o2: ['De put is 5·10⁴ keer zo smal: factor 2,5·10⁹ groter; de grotere massa maakt maar een factor 1836 kleiner', 'Het proton heeft een 1836 keer zo grote massa, en energie is recht evenredig met de massa: dus factor 1836 groter', 'Het elektron is 1836 keer zo licht, en de energie is omgekeerd evenredig met <i>m</i>: de breedte telt nauwelijks mee', 'De energie hangt niet van de massa en de lengte af'], a2: 0,
      fb1: [null, 'Kijk ook naar het verschil in <i>L</i>, in het kwadraat.', 'De verschillen zijn heel groot.'], fb2: [null, 'Een grotere massa geeft juist minder energie.', 'Dat geldt alleen bij dezelfde <i>L</i>.', 'Zowel <i>m</i> als <i>L</i> staan in de formule.'],
      uitleg: '<i>E</i><sub>p</sub>/<i>E</i><sub>e</sub> = (<i>m</i><sub>e</sub>/<i>m</i><sub>p</sub>) × (<i>L</i><sub>e</sub>/<i>L</i><sub>p</sub>)² = (1/1836) × (5,0·10⁴)² ≈ 1,4·10⁶. Het proton heeft veel meer energie (opdracht 8).' },
    { id: 'u10', v: 'Een energieput wordt niet oneindig diep, maar eindig diep. Wat is daarvan een gevolg voor het model?', o: ['Het deeltje kan dan met genoeg energie toch ontsnappen', 'De energie wordt evenredig met <i>n</i>³', 'Het deeltje staat dan stil in de grondtoestand', 'Er zijn dan geen staande golven meer'], a: 0, fb: [null, 'De afhankelijkheid van <i>n</i> verandert wel, maar niet zo.', 'Ook dan staat het deeltje niet stil.', 'Er blijven staande golven in de put.'], uitleg: 'In een oneindig diepe put is oneindig veel energie nodig om te ontsnappen. In een eindig diepe put kan een deeltje met genoeg energie ontsnappen (en zelfs tunnelen, zie §16.2).' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Fotonen bij overgangen, de lengte van de put uit een golflengte, een proton in de kern, verhoudingen en caroteen.',
    templates: [
    { id: 'g-overgang', titel: 'Foton bij een overgang in een put', steun: ['b-E1', 'b-foton'], gen(H) {
        const L = H.n(0.30, 1.5, 2), Lm = L.v * 1e-9, ni = H.int(2, 4), nf = H.int(1, ni - 1), E1 = Eput(1, ME, Lm), dE = (ni * ni - nf * nf) * E1, lam = HP * C / dE, sig = 2;
        return { tekst: `${FORM}<br>Een elektron zit opgesloten in een oneindig diepe energieput met een lengte van ${L.t} nm. Het elektron valt terug van de ${naam(ni)} naar de ${naam(nf)}.<br>Bereken de golflengte van het uitgezonden foton. Zoek de constanten op in BiNaS tabel 7A en 7B.`, antw: lam, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`<i>L</i> = ${sci(Lm, 2)} m`, `${naam(ni)}: <i>n</i> = ${ni}; ${naam(nf)}: <i>n</i> = ${nf}`, MG.elektron, gH, gC], 'λ', [`<i>E</i><sub>1</sub> = <i>h</i>²/(8<i>mL</i>²) = ${sci(E1, 3)} J`, `<i>E</i><sub>f</sub> = (${ni}² − ${nf}²) × <i>E</i><sub>1</sub> = ${ni * ni - nf * nf} × ${sci(E1, 3)} = ${sci(dE, 3)} J`, `λ = <i>hc</i>/<i>E</i><sub>f</sub> = ${sci(lam, 3)} m`]),
          valk: [[HP * C / (((ni + 1) ** 2 - (nf + 1) ** 2) * E1), 'Let op de nummering: de grondtoestand is <i>n</i> = 1, de eerste aangeslagen toestand <i>n</i> = 2.'], [HP * C / ((ni - nf) ** 2 * E1), 'Trek <i>n</i><sub>1</sub>² en <i>n</i><sub>2</sub>² van elkaar af, niet eerst <i>n</i>.']] }; } },
    { id: 'g-L', titel: 'Lengte van de put uit de golflengte', steun: ['b-foton', 'b-L'], gen(H) {
        const lam = H.int(10, 60) * 10, ni = H.int(2, 3), nf = 1, dE = HP * C / (lam * 1e-9), L = Math.sqrt((ni * ni - nf * nf) * HP * HP / (8 * ME * dE)), sig = 2;
        return { tekst: `${FORM}<br>Een elektron zit opgesloten in een oneindig diepe energieput. Bij de overgang van de ${naam(ni)} naar de grondtoestand wordt een foton met een golflengte van ${lam} nm uitgezonden.<br>Bereken de lengte van de energieput.`, antw: L, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`λ = ${lam}·10⁻⁹ m`, `<i>n</i> = ${ni} → <i>n</i> = 1`, MG.elektron, gH, gC], '<i>L</i>', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${sci(dE, 3)} J`, `<i>E</i><sub>f</sub> = (${ni}² − 1²) × <i>h</i>²/(8<i>mL</i>²) → <i>L</i>² = ${ni * ni - 1} × <i>h</i>²/(8<i>mE</i><sub>f</sub>) = ${sci(L * L, 3)} m²`, `<i>L</i> = ${sci(L, 3)} m`]),
          valk: [[Math.sqrt(HP * HP / (8 * ME * dE)), `Het foton heeft de energie van het verschil <i>E</i><sub>${ni}</sub> − <i>E</i><sub>1</sub> = ${ni * ni - 1}<i>E</i><sub>1</sub>.`], [Math.sqrt(ni * ni * HP * HP / (8 * ME * dE)), 'Het foton heeft de energie van het verschil van twee niveaus.']] }; } },
    { id: 'g-kern', titel: 'Afmeting van een atoomkern', steun: ['b-E1', 'b-L'], gen(H) {
        const E = H.n(5.0, 12, 2), L = HP / Math.sqrt(8 * MP * E.v * 1.602e-13), sig = 2;
        return { tekst: `${FORM}<br>Een proton bevindt zich in een atoomkern. De energie van het proton in de grondtoestand is volgens het model van een oneindig diepe energieput ${E.t} MeV.<br>Bereken de afmeting van de atoomkern die hieruit volgt.`, antw: L, dim: 'L', sig, eenheid: H.kies(['m', 'fm']),
          uitleg: H.uitw([`<i>E</i><sub>1</sub> = ${E.t} MeV = ${sci(E.v * 1.602e-13, 3)} J`, MG.proton, gH], '<i>L</i>', [`<i>L</i>² = <i>h</i>²/(8<i>mE</i>) = (6,626·10⁻³⁴)² / (8 × 1,673·10⁻²⁷ × ${sci(E.v * 1.602e-13, 3)})`, `<i>L</i> = ${sci(L, 3)} m`]),
          valk: [[HP / Math.sqrt(8 * MP * E.v * 1.602e-19), 'MeV = 10⁶ eV: reken om met 1,602·10⁻¹³ J per MeV.'], [HP / Math.sqrt(8 * ME * E.v * 1.602e-13), 'Gebruik de massa van het proton.']] }; } },
    { id: 'g-verh', titel: 'Twee energieputten vergelijken', steun: ['b-En'], gen(H) {
        const a = H.int(2, 4), b = H.int(2, 4), nA = H.int(2, 3);
        /* A: L_A = a·L_B, m_A = m_B/b → E_A(n) = n² h²/(8 (m/b)(aL)²) = n² b/a² · E_B(1) */
        const EA = (nA + 1) ** 2 * b / (a * a), EB = 1, rat = EB / EA, sig = 2;
        return { tekst: `${FORM}<br>Je hebt twee oneindig diepe energieputten A en B. De lengte van A is ${a} keer zo groot als de lengte van B. De massa van het deeltje in A is ${b} keer zo klein als de massa van het deeltje in B.<br>Bereken de verhouding <i>E</i><sub>B,grond</sub> : <i>E</i><sub>A</sub> tussen de energie van de grondtoestand van B en de energie van de ${naam(nA + 1)} van A (geef <i>E</i><sub>B</sub>/<i>E</i><sub>A</sub>).`, antw: rat, dim: '-', sig,
          uitleg: H.uitw([`<i>L</i><sub>A</sub> = ${a}<i>L</i><sub>B</sub>, <i>m</i><sub>A</sub> = <i>m</i><sub>B</sub>/${b}`, `${naam(nA + 1)} van A: <i>n</i> = ${nA + 1}`], '<i>E</i><sub>B</sub>/<i>E</i><sub>A</sub>', [`<i>E</i><sub>A</sub> = ${nA + 1}²<i>h</i>²/(8 · (<i>m</i><sub>B</sub>/${b}) · (${a}<i>L</i><sub>B</sub>)²) = ${(nA + 1) ** 2} × ${b}/${a * a} × <i>E</i><sub>B</sub> = ${H.f(EA, 3)} <i>E</i><sub>B</sub>`, `<i>E</i><sub>B</sub>/<i>E</i><sub>A</sub> = 1/${H.f(EA, 3)} = ${H.f(rat, 3)}`]),
          valk: [[1 / ((nA + 2) ** 2 * b / (a * a)), `De ${naam(nA + 1)} hoort bij <i>n</i> = ${nA + 1}.`], [EA, 'Gevraagd is <i>E</i><sub>B</sub>/<i>E</i><sub>A</sub>, niet andersom.'], [1 / ((nA + 1) ** 2 / (a * a * b)), 'Een kleinere massa geeft een grotere energie: vermenigvuldig met ' + b + '.']] }; } },
    { id: 'g-caroteen', titel: 'Kleurstof als energieput', steun: ['b-foton', 'b-L'], gen(H) {
        const N = H.kies([10, 12, 14, 16, 18, 20, 22]), nH = N / 2, L = H.n(1.2, 2.2, 2), Lm = L.v * 1e-9, dE = ((nH + 1) ** 2 - nH * nH) * HP * HP / (8 * ME * Lm * Lm), lam = HP * C / dE, sig = 2;
        if (lam < 250e-9 || lam > 1500e-9) return this.gen(H);
        return { tekst: `${FORM}<br>In een kleurstofmolecuul kunnen ${N} elektronen vrij over een keten met een lengte van ${L.t} nm bewegen. Beschouw dit als een oneindig diepe energieput. In elk energieniveau passen maximaal twee elektronen. In de grondtoestand van het molecuul zijn de laagste niveaus volledig bezet.<br>Bereken de golflengte van het licht dat wordt geabsorbeerd als een elektron van het hoogste bezette niveau naar het eerste lege niveau springt.`, antw: lam, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`${N} elektronen, 2 per niveau`, `<i>L</i> = ${sci(Lm, 2)} m`, MG.elektron, gH, gC], 'λ', [`De niveaus <i>n</i> = 1 t/m ${nH} zijn bezet; de overgang is van <i>n</i> = ${nH} naar <i>n</i> = ${nH + 1}`, `Δ<i>E</i> = (${nH + 1}² − ${nH}²) × <i>h</i>²/(8<i>mL</i>²) = ${(nH + 1) ** 2 - nH * nH} × ${sci(HP * HP / (8 * ME * Lm * Lm), 3)} = ${sci(dE, 3)} J`, `λ = <i>hc</i>/Δ<i>E</i> = ${sci(lam, 3)} m`]),
          valk: [[HP * C / (((N + 1) ** 2 - N * N) * HP * HP / (8 * ME * Lm * Lm)), 'Er passen twee elektronen in één niveau: het hoogste bezette niveau is <i>n</i> = ' + nH + '.']] }; } },
    { id: 'g-kernatoom', titel: 'Proton in een kern tegenover elektron in een atoom', steun: ['b-E1'], gen(H) {
        const Lk = H.n(1.5, 9.0, 2), La = H.n(0.80, 2.0, 2), r = (ME / MP) * (La.v * 1e-10 / (Lk.v * 1e-15)) ** 2, sig = 2;
        return { tekst: `${FORM}<br>Vergelijk een proton in een atoomkern met een elektron in een atoom. Beschouw beide als een deeltje in een oneindig diepe energieput: de kern heeft een afmeting van ${Lk.t}·10⁻¹⁵ m, het atoom van ${La.t}·10⁻¹⁰ m.<br>Bereken de verhouding <i>E</i><sub>proton</sub>/<i>E</i><sub>elektron</sub> tussen de energieën van de grondtoestanden.`, antw: r, dim: '-', sig,
          uitleg: H.uitw([`<i>L</i><sub>kern</sub> = ${Lk.t}·10⁻¹⁵ m, <i>L</i><sub>atoom</sub> = ${La.t}·10⁻¹⁰ m`, MG.proton, MG.elektron], '<i>E</i><sub>p</sub>/<i>E</i><sub>e</sub>', [`<i>E</i><sub>p</sub>/<i>E</i><sub>e</sub> = (<i>m</i><sub>e</sub>/<i>m</i><sub>p</sub>) × (<i>L</i><sub>atoom</sub>/<i>L</i><sub>kern</sub>)²`, `= (9,109·10⁻³¹ / 1,673·10⁻²⁷) × (${sci(La.v * 1e-10 / (Lk.v * 1e-15), 3)})² = ${sci(r, 3)}`]),
          valk: [[1 / r, 'Gevraagd is <i>E</i><sub>proton</sub>/<i>E</i><sub>elektron</sub>.'], [(ME / MP) * (La.v * 1e-10 / (Lk.v * 1e-15)), 'De lengte staat in het kwadraat.']] }; } },
    /* VWO-EXTRA */
    { id: 'g-twee', titel: 'Verhouding van twee golflengtes', steun: ['b-foton'], gen(H) {
        const par = H.kies([[3, 1, 2, 1], [3, 2, 2, 1], [4, 1, 2, 1], [4, 3, 3, 2], [4, 2, 3, 1], [3, 1, 3, 2]]), dA = par[0] ** 2 - par[1] ** 2, dB = par[2] ** 2 - par[3] ** 2, r = dB / dA, sig = 3;
        return { tekst: `${FORM}<br>Een elektron in een oneindig diepe energieput maakt twee overgangen: foton A hoort bij de overgang van <i>n</i> = ${par[0]} naar <i>n</i> = ${par[1]}, foton B bij de overgang van <i>n</i> = ${par[2]} naar <i>n</i> = ${par[3]}.<br>Bereken de verhouding λ<sub>A</sub>/λ<sub>B</sub>.`, antw: r, dim: '-', sig,
          uitleg: H.uitw([`A: ${par[0]} → ${par[1]}, B: ${par[2]} → ${par[3]}`, '<i>E</i><sub>n</sub> = <i>n</i>²<i>E</i><sub>1</sub>'], 'λ<sub>A</sub>/λ<sub>B</sub>', [`Δ<i>E</i><sub>A</sub> = (${par[0]}² − ${par[1]}²)<i>E</i><sub>1</sub> = ${dA}<i>E</i><sub>1</sub>, Δ<i>E</i><sub>B</sub> = (${par[2]}² − ${par[3]}²)<i>E</i><sub>1</sub> = ${dB}<i>E</i><sub>1</sub>`, `λ = <i>hc</i>/Δ<i>E</i>, dus λ<sub>A</sub>/λ<sub>B</sub> = Δ<i>E</i><sub>B</sub>/Δ<i>E</i><sub>A</sub> = ${dB}/${dA} = ${H.f(r, 3)}`]),
          valk: [[dA / dB, 'Een groter energieverschil geeft een kleinere golflengte: de verhouding draait om.']] }; } },
    { id: 'g-half', titel: 'Put korter maken: nieuwe golflengte', steun: ['b-foton'], gen(H) {
        const lam = H.int(45, 70) * 10, f = H.kies([2, 3, 1.5]), nl = lam / (f * f), sig = 3;
        return { tekst: `${FORM}<br>Een kleurstofmolecuul absorbeert licht met een golflengte van ${lam} nm bij de overgang van de grondtoestand naar de eerste aangeslagen toestand. Door een chemische reactie wordt de lengte van de energieput ${f === 1.5 ? '1,5' : f} keer zo klein.<br>Bereken de golflengte van het licht dat nu bij dezelfde overgang wordt geabsorbeerd.`, antw: nl * 1e-9, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`λ = ${lam} nm`, `<i>L</i><sub>nieuw</sub> = <i>L</i>/${f === 1.5 ? '1,5' : f}`], 'λ<sub>nieuw</sub>', [`<i>E</i> ∼ 1/<i>L</i>², dus alle energieën worden ${f === 1.5 ? '1,5' : f}² = ${k(f * f, 2)} keer zo groot`, `λ = <i>hc</i>/Δ<i>E</i>, dus λ wordt ${k(f * f, 2)} keer zo klein: ${lam}/${k(f * f, 2)} = ${H.f(nl, 3)} nm`]),
          valk: [[lam / f * 1e-9, 'De energie is omgekeerd evenredig met <i>L</i>².'], [lam * f * f * 1e-9, 'Meer energie geeft een kleinere golflengte.']] }; } }
    /* /VWO-EXTRA */
  ]}
  ]
});
})();
