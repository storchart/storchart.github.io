/* Individueel oefenen – VWO 6 · H15 Golven en deeltjes · §15.1 Licht: golf of deeltje?
   Bron: Polaris natuurkunde vwo 6, blz. 64–65 (theorie) en opgaven 1–10.
   Dit bestand definieert ook window.V6H15 (constanten, BiNaS-gegevens, figuren) voor de andere H15-bestanden: laad het als eerste van H15.
   BiNaS-waarden (7e editie) zoekt de leerling zelf op: tabel 7A (h, c, e, a₀), 7B (deeltjesmassa's), 24 (uittree-energie). */
window.OEFENSETS = window.OEFENSETS || {};
window.V6H15 = (function () {
  const HP = 6.626e-34, C = 2.998e8, EL = 1.602e-19, ME = 9.109e-31, MP = 1.6726e-27, MN = 1.6749e-27, U = 1.6605e-27, A0 = 5.292e-11;
  /* BiNaS 7e editie, tabel 24 (foto-elektrisch effect): uittree-energie in eV */
  const UIT = {
    cesium: ['Cs', 1.94], rubidium: ['Rb', 2.13], kalium: ['K', 2.25], natrium: ['Na', 2.28], lithium: ['Li', 2.46], barium: ['Ba', 2.52],
    calcium: ['Ca', 3.20], magnesium: ['Mg', 3.70], lood: ['Pb', 4.04], aluminium: ['Al', 4.20], zink: ['Zn', 4.27], koper: ['Cu', 4.48],
    ijzer: ['Fe', 4.63], zilver: ['Ag', 4.70], goud: ['Au', 4.71], nikkel: ['Ni', 4.91]
  };
  const METALEN = Object.keys(UIT);
  const DEELTJE = { elektron: ME, proton: MP, neutron: MN };
  const MTXT = { elektron: '9,109·10⁻³¹', proton: '1,673·10⁻²⁷', neutron: '1,675·10⁻²⁷' };
  const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  /* getal in s significante cijfers; vanaf 10³ en onder 10⁻² als a·10ⁿ */
  function sci(x, s) {
    if (x === 0) return '0';
    const neg = x < 0; x = Math.abs(x);
    let e = Math.floor(Math.log10(x)); let m = Number((x / 10 ** e).toPrecision(s));
    if (m >= 10) { m /= 10; e += 1; }
    let t;
    if (e >= 3 || e <= -3) t = m.toFixed(s - 1).replace('.', ',') + '·10' + String(e).split('').map(c => SUP[c]).join('');
    else t = x.toFixed(Math.max(0, s - 1 - e)).replace('.', ',');
    return (neg ? '−' : '') + t;
  }
  const k = (x, d) => x.toFixed(d).replace('.', ',').replace('-', '−');
  const HT = '6,626·10⁻³⁴ J s', CT = '2,998·10⁸ m s⁻¹', ET = '1,602·10⁻¹⁹ C';
  /* valkuilen die (bijna) samenvallen met het antwoord weghalen */
  function schoon(par) {
    const wrap = t => { if (t._schoon) return; const gen = t.gen; t._schoon = true;
      t.gen = function (H) { const g = gen.call(this, H); if (g && g.valk && isFinite(g.antw)) g.valk = g.valk.filter(v => isFinite(v[0]) && Math.abs(v[0] - g.antw) > 0.04 * Math.abs(g.antw)); return g; }; };
    (par.sets || []).forEach(st => (st.templates || []).forEach(wrap));
    (par.combi || []).forEach(wrap);
    return par;
  }
  /* tralie of dubbelspleet met scherm (zoals figuur 15.7/15.10): tralie links, scherm rechts, maximum op afstand x */
  function tralieFig(o) {
    o = o || {};
    const W = 460, Hh = 230, xt = 60, xs = 400, ym = 150, xm = 60;
    const lab = o.l || 'ℓ', labx = o.x || 'x';
    let g = `<rect width="${W}" height="${Hh}" fill="#fff"/>`;
    g += `<line x1="${xt}" y1="20" x2="${xt}" y2="${Hh - 20}" stroke="#555" stroke-width="3" stroke-dasharray="3 3"/><text x="${xt}" y="15" font-size="13" text-anchor="middle">${o.links || 'tralie'}</text>`;
    g += `<line x1="${xs}" y1="20" x2="${xs}" y2="${Hh - 20}" stroke="#333" stroke-width="3"/><text x="${xs}" y="15" font-size="13" text-anchor="middle">scherm</text>`;
    g += `<line x1="10" y1="${ym}" x2="${xt}" y2="${ym}" stroke="#d9480f" stroke-width="3"/><polygon points="${xt - 12},${ym - 5} ${xt - 12},${ym + 5} ${xt - 2},${ym}" fill="#d9480f"/><text x="12" y="${ym - 8}" font-size="12">laser</text>`;
    g += `<line x1="${xt}" y1="${ym}" x2="${xs}" y2="${ym}" stroke="#d9480f" stroke-width="2"/>`;
    const yq = ym - xm * 1.6;
    g += `<line x1="${xt}" y1="${ym}" x2="${xs}" y2="${yq}" stroke="#d9480f" stroke-width="2"/>`;
    g += `<circle cx="${xs}" cy="${ym}" r="5" fill="#d9480f"/><circle cx="${xs}" cy="${yq}" r="5" fill="#d9480f"/>`;
    g += `<text x="${xs + 10}" y="${ym + 5}" font-size="13">${o.n0 || 'n = 0'}</text><text x="${xs + 10}" y="${yq + 5}" font-size="13">${o.n1 || 'n = 1'}</text>`;
    g += `<path d="M ${xt + 60} ${ym} A 60 60 0 0 0 ${xt + 59} ${ym - 17}" fill="none" stroke="#333" stroke-width="1.5"/><text x="${xt + 70}" y="${ym - 6}" font-size="15" font-style="italic">α</text>`;
    g += `<line x1="${xt}" y1="${ym + 30}" x2="${xs}" y2="${ym + 30}" stroke="#333" marker-start="url(#pl)" marker-end="url(#pr)"/><text x="${(xt + xs) / 2}" y="${ym + 48}" font-size="15" font-style="italic" text-anchor="middle">${lab}</text>`;
    g += `<line x1="${xs - 18}" y1="${ym}" x2="${xs - 18}" y2="${yq}" stroke="#333" marker-start="url(#pd)" marker-end="url(#pu)"/><text x="${xs - 26}" y="${(ym + yq) / 2 + 5}" font-size="15" font-style="italic" text-anchor="end">${labx}</text>`;
    const defs = `<defs><marker id="pr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#333"/></marker><marker id="pl" markerWidth="8" markerHeight="8" refX="1" refY="4" orient="auto"><path d="M8,0 L0,4 L8,8 z" fill="#333"/></marker><marker id="pu" markerWidth="8" markerHeight="8" refX="4" refY="1" orient="auto"><path d="M0,8 L4,0 L8,8 z" fill="#333"/></marker><marker id="pd" markerWidth="8" markerHeight="8" refX="4" refY="7" orient="auto"><path d="M0,0 L4,8 L8,0 z" fill="#333"/></marker></defs>`;
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}">${defs}${g}</svg>`;
  }
  return { HP, C, EL, ME, MP, MN, U, A0, UIT, METALEN, DEELTJE, MTXT, sci, k, HT, CT, ET, schoon, tralieFig };
})();

(function () {
const V = window.V6H15, { HP, C, EL, ME, UIT, METALEN, sci, k, HT, CT, ET } = V;
const geg = ['<i>h</i> = ' + HT + ' (BiNaS 7A)', '<i>c</i> = ' + CT];
const fotonE = lnm => HP * C / (lnm * 1e-9);

window.OEFENSETS['v6h15-1'] = V.schoon({
  titel: '§15.1 Licht: golf of deeltje?',
  boek: 'Polaris vwo 6, §15.1 (blz. 64–65)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Deeltjesmodel en golfmodel, buiging, interferentie, dubbelspleet, foto-elektrisch effect, foton en golf-deeltjedualiteit.',
    items: [
    { id: 't01', v: 'Welk model voor licht gebruikte Newton?', o: ['Het deeltjesmodel: licht is een stroom van snel bewegende deeltjes', 'Het golfmodel: licht is een golf die zich om een obstakel heen voortplant', 'Het fotonmodel: licht bestaat uit energiepakketjes met <i>E</i> = <i>hf</i>', 'Het atoommodel van Bohr'], a: 0, fb: [null, 'Het golfmodel is van Huygens.', 'Einstein kwam pas in 1905 met fotonen.', 'Dat gaat over atomen, niet over licht.'], uitleg: 'In de 17e eeuw gebruikte Newton het deeltjesmodel en Huygens het golfmodel van licht.' },
    { id: 't02', v: 'Wat is buiging (diffractie)?', o: ['Een smalle opening werkt als puntvormige bron, waaruit de golf zich in alle richtingen uitbreidt', 'Twee golven komen in een smalle opening samen en versterken of verzwakken elkaar op die plaats', 'Het terugkaatsen van een golf tegen een obstakel', 'Een golf verandert van richting en van golflengte bij de overgang van de ene naar een andere stof'], a: 0, fb: [null, 'Dat is interferentie.', 'Dat is terugkaatsing (reflectie).', 'Dat is breking.'], uitleg: 'Bij buiging gaat een smalle opening in een obstakel werken als puntvormige trillingsbron. Achter de opening breidt de golf zich als halve cirkelgolf uit (figuur 15.1).' },
    { id: 't03', v: 'Wanneer treedt volledige buiging op zoals in figuur 15.1?', o: ['Als de opening hoogstens één golflengte breed is', 'Als de opening veel breder is dan de golflengte', 'Alleen bij lichtgolven', 'Als de golf loodrecht op het obstakel valt'], a: 0, fb: [null, 'Bij een brede opening gaat de golf grotendeels rechtdoor.', 'Buiging treedt bij alle golven op, ook bij watergolven.', 'De invalsrichting is niet bepalend.'], uitleg: 'Volledige buiging treedt op als de opening hoogstens één golflengte breed is.' },
    { id: 't04', v: 'Wat is interferentie?', o: ['Het verschijnsel dat twee golven samenkomen, waarbij je de uitwijkingen in elk punt mag optellen', 'Het verschijnsel dat een golf na een smalle opening om de randen heen gaat en zich uitbreidt', 'Het uitdoven van een golf doordat de energie op is', 'Het verschijnsel dat licht elektronen uit een metaal losmaakt als de frequentie groot genoeg is'], a: 0, fb: [null, 'Dat is buiging.', 'Uitdoving bij interferentie komt door samenkomende golven, niet doordat de energie op is.', 'Dat is het foto-elektrisch effect.'], uitleg: 'Interferentie treedt op als twee golven samenkomen. Elk punt trilt mee met beide golven: je telt de uitwijkingen op.' },
    { id: 't05', v: 'Wanneer is er sprake van constructieve interferentie?', o: ['Als de golven in fase aankomen (Δφ = 0): de amplitude is dan maximaal', 'Als de golven in tegenfase aankomen (Δφ = ½): de amplitude is dan maximaal', 'Als de golven een verschillende frequentie hebben: de amplitudes tellen op', 'Als één van de golven wordt tegengehouden'], a: 0, fb: [null, 'Dan doven de golven elkaar uit: destructieve interferentie.', 'Voor een vast interferentiepatroon is dezelfde frequentie nodig.', 'Dan is er geen interferentie meer.'], uitleg: 'Komen beide golven in fase aan (Δφ = 0), dan versterken ze elkaar en is de amplitude maximaal: constructieve interferentie.' },
    { id: 't06', v: 'Wat is het faseverschil Δφ in een punt met destructieve interferentie?', o: ['½', '0', '1', '¼'], a: 0, fb: [null, 'Bij Δφ = 0 zijn de golven in fase: constructief.', 'Bij Δφ = 1 zijn de golven weer in fase.', 'Bij ¼ doven de golven elkaar niet volledig uit.'], uitleg: 'Bij destructieve interferentie komen de golven in tegenfase aan: Δφ = ½. De golf dooft dan (bijna) uit.' },
    { id: 't07', v: 'Hoe noem je een patroon met lijnen van maximale en minimale amplitude?', o: ['Een interferentiepatroon', 'Een buigingsrooster (tralie)', 'Een spectrum', 'Een golffront'], a: 0, fb: [null, 'Dat woord gebruikt het boek niet; het gaat om het patroon zelf.', 'Een spectrum is een verdeling van kleuren of golflengtes.', 'Een golffront is één berg of dal van een golf.'], uitleg: 'Een patroon waarin lijnen met maximale en minimale amplitude elkaar afwisselen, heet een interferentiepatroon (figuur 15.2).' },
    { id: 't08', v: 'Wie toonde in 1807 als eerste interferentie van licht aan?', o: ['Thomas Young, met het dubbelspleetexperiment', 'Isaac Newton, met een prisma', 'Albert Einstein, met het foto-elektrisch effect', 'Louis de Broglie, met elektronen'], a: 0, fb: [null, 'Newton gebruikte het deeltjesmodel.', 'Einstein verklaarde in 1905 het foto-elektrisch effect met fotonen.', 'De Broglie kwam in 1924 met de debrogliegolflengte.'], uitleg: 'Thomas Young toonde in 1807 met het dubbelspleetexperiment interferentie van licht aan.' },
    { id: 't09', v: 'Welk licht gebruik je bij het dubbelspleetexperiment?', o: ['Monochromatisch licht: licht van één golflengte', 'Wit licht met alle kleuren', 'Ultraviolet licht', 'Licht met een zo groot mogelijk vermogen'], a: 0, fb: [null, 'Met wit licht krijg je gekleurde strepen; het boek gebruikt licht van één golflengte.', 'Het licht hoeft niet ultraviolet te zijn.', 'Het vermogen bepaalt het patroon niet.'], uitleg: 'Bij het dubbelspleetexperiment zendt de lichtbron monochromatisch licht uit: licht van één golflengte.' },
    { id: 't10', v: 'Wat zie je op het scherm bij het dubbelspleetexperiment?', o: ['Een patroon van afwisselend donkere en lichte strepen', 'Twee even brede lichte strepen, recht achter de spleten', 'Een scherm dat overal ongeveer even sterk is verlicht', 'Eén lichte vlek in het midden'], a: 0, fb: [null, 'Dat zou je verwachten als licht alleen uit deeltjes bestaat.', 'Er ontstaan juist plekken met uitdoving.', 'Er zijn meerdere lichte strepen.'], uitleg: 'Op het scherm ontstaat een interferentiepatroon van afwisselend donkere en lichte strepen (figuur 15.5). Licht gedraagt zich hier als een golf.' },
    { id: 't11', v: 'Wat is het foto-elektrisch effect?', o: ['Licht dat op een metaal schijnt, maakt elektronen vrij uit dat metaal', 'Licht dat door twee spleten gaat, geeft een interferentiepatroon', 'Elektronen die op een metaal vallen, zenden licht uit', 'Licht dat buigt om een kleine opening'], a: 0, fb: [null, 'Dat is interferentie.', 'Het is andersom: licht maakt elektronen vrij.', 'Dat is buiging.'], uitleg: 'Bij het foto-elektrisch effect worden elektronen vrijgemaakt uit een metaal doordat er licht op schijnt.' },
    { id: 't12', v: 'Rood licht maakt geen elektronen vrij uit een plaatje kalium. Wat gebeurt er als je het vermogen van het rode licht heel groot maakt?', o: ['Er komen nog steeds geen elektronen vrij', 'Er komen dan wel elektronen vrij', 'Er komen dan protonen vrij', 'Het kalium gaat dan blauw licht uitzenden'], a: 0, fb: [null, 'Dat zou het golfmodel voorspellen, maar zo gaat het niet.', 'Het licht maakt geen protonen vrij.', 'Dat gebeurt niet.'], uitleg: 'Het lukt alleen als de frequentie groter is dan een bepaalde ondergrens. Rood licht maakt geen elektronen vrij, zelfs niet als het vermogen heel groot is.' },
    { id: 't13', v: 'Wie verklaarde in 1905 het foto-elektrisch effect, en hoe?', o: ['Einstein: licht bestaat uit deeltjes, die later fotonen werden genoemd', 'Planck: licht is een elektromagnetische golf die elektronen laat meetrillen', 'Young: licht vertoont interferentie', 'Huygens: licht plant zich voort als een golf met een grote amplitude'], a: 0, fb: [null, 'Planck kwam met energiepakketjes (quanta) bij straling; Einstein gebruikte dat idee voor licht.', 'Young toonde het golfgedrag aan.', 'Met het golfmodel kun je het foto-elektrisch effect juist niet verklaren.'], uitleg: 'Einstein verklaarde in 1905 het foto-elektrisch effect door aan te nemen dat licht bestaat uit deeltjes: fotonen. Hij bouwde voort op het idee van Planck dat straling in energiepakketjes (quanta) wordt uitgezonden.' },
    { id: 't14', v: 'Met welke formule bereken je de energie van een foton?', o: ['<i>E</i><sub>f</sub> = <i>hf</i>', '<i>E</i><sub>f</sub> = <i>h</i>/<i>f</i>', '<i>E</i><sub>f</sub> = <i>hλ</i>', '<i>E</i><sub>f</sub> = ½<i>mv</i>²'], a: 0, fb: [null, 'De energie is recht evenredig met de frequentie, niet omgekeerd.', 'Met λ geldt <i>E</i> = <i>hc</i>/λ.', 'Een foton heeft geen massa; dit is de kinetische energie van een deeltje.'], uitleg: 'De energie van een foton is recht evenredig met de frequentie: <i>E</i><sub>f</sub> = <i>hf</i>, met <i>h</i> de constante van Planck.' },
    { id: 't15', v: 'Wat is de waarde en de eenheid van de constante van Planck?', o: ['6,626·10⁻³⁴ J s', '6,626·10⁻³⁴ J s⁻¹', '6,626·10³⁴ J s', '1,602·10⁻¹⁹ J'], a: 0, fb: [null, 'Uit <i>h</i> = <i>E</i>/<i>f</i> volgt J/Hz = J s.', 'De macht is negatief: <i>h</i> is heel klein.', 'Dat is 1 eV in joule.'], uitleg: '<i>h</i> = 6,626·10⁻³⁴ J s (BiNaS tabel 7A). Uit <i>h</i> = <i>E</i>/<i>f</i> volgt de eenheid J/Hz = J s.' },
    { id: 't16', v: 'Hoeveel fotonen kan één elektron bij het foto-elektrisch effect absorberen om vrij te komen?', o: ['Eén foton', 'Zoveel als nodig is om genoeg energie te verzamelen', 'Twee fotonen', 'Geen; het elektron neemt energie op uit de golf'], a: 0, fb: [null, 'Dan zou rood licht met een groot vermogen wel werken.', 'Het boek zegt: de energie van één foton.', 'Dat is het golfmodel, dat het effect niet kan verklaren.'], uitleg: 'Eén elektron kan slechts de energie van één foton absorberen. Daarbij gedraagt het foton zich als deeltje.' },
    { id: 't17', v: 'Wanneer kan een foton een elektron uit een metaal vrijmaken?', o: ['Als de frequentie van de straling groot genoeg is', 'Als de golflengte groot genoeg is', 'Als de lichtintensiteit groot genoeg is', 'Altijd, als het licht maar lang genoeg schijnt'], a: 0, fb: [null, 'Een grote golflengte betekent juist een kleine frequentie en weinig energie per foton.', 'De intensiteit bepaalt het aantal fotonen, niet de energie per foton.', 'Een elektron kan geen energie van meerdere fotonen opsparen.'], uitleg: 'Omdat de energie van een foton recht evenredig is met de frequentie, lukt het alleen als de frequentie groot genoeg is.' },
    { id: 't18', v: 'Wat wordt bedoeld met de golf-deeltjedualiteit van licht?', o: ['Licht vertoont zowel golfgedrag als deeltjesgedrag; je hebt beide modellen nodig', 'Licht is op het ene moment een golf en op het andere moment een elektron', 'Licht bestaat uit twee soorten deeltjes, waarvan er één soort golven maakt', 'Licht en geluid zijn allebei golven'], a: 0, fb: [null, 'Een foton is geen elektron.', 'Er is één soort lichtdeeltje: het foton.', 'Dat is waar, maar dat is niet de betekenis van dit begrip.'], uitleg: 'Licht vertoont zowel golfgedrag als deeltjesgedrag. Buiging en interferentie verklaar je met het golfmodel, het foto-elektrisch effect met het deeltjesmodel.' },
    { id: 't19', v: 'Welk verschijnsel verklaar je met het deeltjesmodel van licht?', o: ['Het foto-elektrisch effect', 'Interferentie', 'Buiging', 'Het interferentiepatroon bij een dubbelspleet'], a: 0, fb: [null, 'Interferentie verklaar je met het golfmodel.', 'Buiging verklaar je met het golfmodel.', 'Dat is interferentie: golfmodel.'], uitleg: 'Buiging en interferentie verklaar je met het golfmodel, het foto-elektrisch effect met het deeltjesmodel.' },
    { id: 't20', v: 'Wat is het verband tussen golflengte, frequentie en lichtsnelheid?', o: ['λ = <i>c</i>/<i>f</i>', 'λ = <i>c</i>·<i>f</i>', 'λ = <i>f</i>/<i>c</i>', 'λ = <i>hf</i>'], a: 0, fb: [null, 'Controleer de eenheden: m s⁻¹ × Hz is geen meter.', 'Dat geeft s m⁻¹ × … geen meter.', 'Dat is (bijna) de energie van een foton.'], uitleg: 'Voor een foton geldt <i>c</i> = <i>f</i>λ, dus λ = <i>c</i>/<i>f</i>. Samen met <i>E</i> = <i>hf</i> volgt <i>E</i> = <i>hc</i>/λ.' },
    { id: 't21', v: 'Welk licht heeft fotonen met de meeste energie?', o: ['Blauw licht (400 nm)', 'Rood licht (700 nm)', 'Geel licht (550 nm)', 'Alle fotonen hebben dezelfde energie'], a: 0, fb: [null, 'Rood licht heeft de grootste golflengte en dus de kleinste energie per foton.', 'Geel ligt tussen rood en blauw in.', 'De energie hangt af van de frequentie (golflengte).'], uitleg: '<i>E</i> = <i>hc</i>/λ: hoe kleiner de golflengte, hoe groter de energie. Blauw licht van 400 nm heeft fotonen van 3,1 eV, rood licht van 700 nm van 1,77 eV (figuur 15.6).' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Fotonenergie met <i>E</i> = <i>hf</i> en <i>E</i> = <i>hc</i>/λ, omrekenen van J naar eV, frequentie en golflengte.',
    templates: [
    { id: 'b-Ef-f', titel: 'Fotonenergie uit de frequentie', gen(H) {
        const f = H.n(4.0, 9.9, 2), e = H.int(14, 16), fv = f.v * 10 ** e, E = HP * fv, sig = 2;
        return { tekst: `Straling heeft een frequentie van ${sci(fv, 2)} Hz.<br>Bereken de energie van één foton van deze straling.`, antw: E, dim: 'E', sig, eenheid: 'J',
          uitleg: H.uitw([`<i>f</i> = ${sci(fv, 2)} Hz`, '<i>h</i> = ' + HT], '<i>E</i><sub>f</sub>', [`<i>E</i><sub>f</sub> = <i>hf</i> = 6,626·10⁻³⁴ × ${sci(fv, 2)} = ${sci(E, 3)} J`]),
          valk: [[HP / fv, 'Vermenigvuldig <i>h</i> met <i>f</i>.']] }; } },
    { id: 'b-Ef-lam', titel: 'Fotonenergie uit de golflengte', gen(H) {
        const l = H.n(300, 750, 3), E = fotonE(l.v), sig = 3;
        return { tekst: `Een foton heeft een golflengte van ${l.t} nm.<br>Bereken de energie van dit foton. Zoek <i>h</i> en <i>c</i> op in BiNaS tabel 7A.`, antw: E, dim: 'E', sig, eenheid: 'J',
          uitleg: H.uitw([`λ = ${l.t} nm = ${sci(l.v * 1e-9, 3)} m`, ...geg], '<i>E</i><sub>f</sub>', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = 6,626·10⁻³⁴ × 2,998·10⁸ / ${sci(l.v * 1e-9, 3)} = ${sci(E, 3)} J`]),
          valk: [[E * 1e9, 'Reken nm om naar m: 1 nm = 10⁻⁹ m.'], [E / 1e9, 'Reken nm om naar m: 1 nm = 10⁻⁹ m.'], [HP * l.v * 1e-9 / C, 'Gebruik <i>E</i> = <i>hc</i>/λ.']] }; } },
    { id: 'b-Ef-eV', titel: 'Fotonenergie in eV', gen(H) {
        const l = H.n(250, 750, 3), E = fotonE(l.v), sig = 3;
        return { tekst: `Bereken de energie in eV van een foton met een golflengte van ${l.t} nm. Zoek de constanten op in BiNaS tabel 7A.`, antw: E, dim: 'E', sig, eenheid: 'eV',
          uitleg: H.uitw([`λ = ${sci(l.v * 1e-9, 3)} m`, ...geg, '1 eV = 1,602·10⁻¹⁹ J'], '<i>E</i><sub>f</sub> in eV', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${sci(E, 4)} J`, `<i>E</i><sub>f</sub> = ${sci(E, 4)} / 1,602·10⁻¹⁹ = ${k(E / EL, 3)} eV`]),
          valk: [[E * EL * EL, 'Deel door 1,602·10⁻¹⁹ om van J naar eV te gaan.']] }; } },
    { id: 'b-f-E', titel: 'Frequentie uit de fotonenergie', gen(H) {
        const soort = H.kies([['eV', 1], ['keV', 1e3]]), E = soort[1] === 1 ? H.n(1.5, 9.5, 2) : H.n(1.0, 9.9, 2), EJ = E.v * soort[1] * EL, f = EJ / HP, sig = 2;
        return { tekst: `Een foton heeft een energie van ${E.t} ${soort[0]}.<br>Bereken de frequentie van dit foton.`, antw: f, dim: 'f', sig, eenheid: 'Hz',
          uitleg: H.uitw([`<i>E</i> = ${E.t} ${soort[0]} = ${E.t}${soort[1] > 1 ? '·10³' : ''} × 1,602·10⁻¹⁹ = ${sci(EJ, 3)} J`, '<i>h</i> = ' + HT], '<i>f</i>', [`<i>E</i><sub>f</sub> = <i>hf</i> → <i>f</i> = <i>E</i>/<i>h</i> = ${sci(EJ, 3)} / 6,626·10⁻³⁴ = ${sci(f, 3)} Hz`]),
          valk: [[E.v * soort[1] / HP, 'Reken de energie eerst om naar joule.'], [HP / EJ, '<i>f</i> = <i>E</i>/<i>h</i>, niet <i>h</i>/<i>E</i>.']] }; } },
    { id: 'b-lam-E', titel: 'Golflengte uit de fotonenergie', gen(H) {
        const E = H.n(1.7, 6.0, 3), EJ = E.v * EL, l = HP * C / EJ, sig = 3;
        return { tekst: `Een foton heeft een energie van ${E.t} eV.<br>Bereken de golflengte van dit foton.`, antw: l, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`<i>E</i> = ${E.t} × 1,602·10⁻¹⁹ = ${sci(EJ, 4)} J`, ...geg], 'λ', [`<i>E</i> = <i>hc</i>/λ → λ = <i>hc</i>/<i>E</i> = 6,626·10⁻³⁴ × 2,998·10⁸ / ${sci(EJ, 4)} = ${sci(l, 3)} m = ${H.f(l * 1e9, 3)} nm`]),
          valk: [[HP * C / E.v, 'Reken de energie eerst om naar joule.']] }; } },
    { id: 'b-f-lam', titel: 'Frequentie uit de golflengte', gen(H) {
        const l = H.n(380, 750, 3), f = C / (l.v * 1e-9), sig = 3;
        return { tekst: `Licht heeft een golflengte van ${l.t} nm.<br>Bereken de frequentie van dit licht.`, antw: f, dim: 'f', sig, eenheid: 'Hz',
          uitleg: H.uitw([`λ = ${sci(l.v * 1e-9, 3)} m`, '<i>c</i> = ' + CT], '<i>f</i>', [`<i>c</i> = <i>f</i>λ → <i>f</i> = <i>c</i>/λ = 2,998·10⁸ / ${sci(l.v * 1e-9, 3)} = ${sci(f, 3)} Hz`]),
          valk: [[l.v * 1e-9 / C, '<i>f</i> = <i>c</i>/λ.'], [C / l.v, 'Reken nm om naar m.']] }; } },
    { id: 'b-uittree', titel: 'Uittree-energie in joule', gen(H) {
        const m = H.kies(METALEN), Eu = UIT[m][1], EJ = Eu * EL, sig = 3;
        return { tekst: `De <b>uittree-energie</b> is de minimale energie die nodig is om een elektron uit een metaal vrij te maken.<br>Zoek de uittree-energie van ${m} op in BiNaS tabel 24 en reken deze om naar joule.`, antw: EJ, dim: 'E', sig, eenheid: 'J',
          uitleg: H.uitw([`<i>E</i><sub>u</sub> = ${k(Eu, 2)} eV (BiNaS 24)`, '1 eV = 1,602·10⁻¹⁹ J'], '<i>E</i><sub>u</sub> in J', [`<i>E</i><sub>u</sub> = ${k(Eu, 2)} × 1,602·10⁻¹⁹ = ${sci(EJ, 3)} J`]),
          valk: [[Eu / EL, 'Vermenigvuldig met 1,602·10⁻¹⁹ om van eV naar J te gaan.']] }; } },
    { id: 'b-grens', titel: 'Grensfrequentie uit de uittree-energie', gen(H) {
        const m = H.kies(METALEN), Eu = UIT[m][1], f = Eu * EL / HP, sig = 3;
        return { tekst: `Om een elektron uit een metaal vrij te maken, moet een foton minstens de uittree-energie hebben. De bijbehorende frequentie heet de grensfrequentie.<br>Zoek de uittree-energie van ${m} op in BiNaS tabel 24 en bereken de grensfrequentie.`, antw: f, dim: 'f', sig, eenheid: 'Hz',
          uitleg: H.uitw([`<i>E</i><sub>u</sub> = ${k(Eu, 2)} eV = ${sci(Eu * EL, 3)} J (BiNaS 24)`, '<i>h</i> = ' + HT], '<i>f</i><sub>grens</sub>', [`<i>E</i><sub>u</sub> = <i>hf</i> → <i>f</i> = ${sci(Eu * EL, 3)} / 6,626·10⁻³⁴ = ${sci(f, 3)} Hz`, '(Dat komt overeen met de grensfrequentie in BiNaS 24.)']),
          valk: [[Eu / HP, 'Reken de uittree-energie eerst om naar joule.']] }; } },
    { id: 'b-lukt', titel: 'Treedt het foto-elektrisch effect op?', gen(H) {
        const m = H.kies(['cesium', 'kalium', 'natrium', 'lithium', 'rubidium', 'calcium', 'zink', 'koper']), Eu = UIT[m][1];
        let l; do { l = H.int(25, 75) * 10; } while (Math.abs(1239.8 / l - Eu) < 0.15);
        const Ef = 1239.8 / l, ja = Ef > Eu;
        return { mc: true, v: `Licht met een golflengte van ${l} nm valt op een plaatje ${m}. Zoek de uittree-energie op in BiNaS tabel 24.<br><b>Komen er elektronen vrij?</b>`,
          o: ja ? [`Ja: een foton heeft ${k(Ef, 2)} eV, meer dan de uittree-energie (${k(Eu, 2)} eV)`, `Nee: een foton heeft ${k(Ef, 2)} eV, minder dan de uittree-energie`, 'Alleen als de lichtintensiteit groot genoeg is', 'Nee: licht kan nooit elektronen vrijmaken'] : [`Nee: een foton heeft ${k(Ef, 2)} eV, minder dan de uittree-energie (${k(Eu, 2)} eV)`, `Ja: een foton heeft ${k(Ef, 2)} eV, meer dan de uittree-energie`, 'Ja, als de lichtintensiteit maar groot genoeg is', 'Ja, als het licht maar lang genoeg schijnt'],
          uitleg: `<i>E</i><sub>f</sub> = <i>hc</i>/λ = 6,626·10⁻³⁴ × 2,998·10⁸ / ${l}·10⁻⁹ = ${sci(Ef * EL, 3)} J = ${k(Ef, 2)} eV. De uittree-energie van ${m} is ${k(Eu, 2)} eV, dus ${ja ? 'er komen wel' : 'er komen geen'} elektronen vrij. Eén elektron kan maar de energie van één foton opnemen; de intensiteit verandert daar niets aan.` }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Golfmodel of deeltjesmodel, buiging met rood en blauw licht, foto-elektrisch effect, interferentie en weglengteverschil.',
    items: [
    { id: 'u01', type: 'twee', v: 'Je schijnt met rood licht van groot vermogen op een plaatje kalium. Er komen geen elektronen vrij. Met zwak blauw licht komen er wél elektronen vrij.<br><b>Welk model verklaart dit?</b>', o1: ['Het deeltjesmodel', 'Het golfmodel'], a1: 0,
      o2: ['Een elektron neemt de energie van één foton op, en een blauw foton heeft meer energie dan een rood foton', 'Een golf met een groter vermogen levert meer energie, dus elektronen komen vrij bij de felste lichtbron', 'Een blauwe golf buigt sterker dan een rode en dringt daardoor verder tussen de kaliumatomen door', 'Rood licht wordt door kalium teruggekaatst'], a2: 0,
      fb1: [null, 'Volgens het golfmodel zou rood licht met een groot vermogen genoeg energie hebben. Dat klopt niet met de waarneming.'], fb2: [null, 'Dat is juist de voorspelling van het golfmodel die niet klopt.', 'Buiging heeft niets te maken met het vrijmaken van elektronen.', 'Ook als rood licht wordt geabsorbeerd, komen er geen elektronen vrij.'],
      uitleg: 'Een elektron kan maar de energie van één foton absorberen. <i>E</i><sub>f</sub> = <i>hf</i>: blauw licht heeft een grotere frequentie dan rood licht, dus meer energie per foton. Daarom werkt zwak blauw licht wel en sterk rood licht niet.' },
    { id: 'u02', type: 'twee', v: 'Een rode laser schijnt door een smalle spleet. Je vervangt de rode laser door een blauwe.<br><b>Hoe verandert de breedte van het patroon op het scherm?</b>', o1: ['Het patroon wordt smaller', 'Het patroon wordt breder', 'Het patroon blijft even breed'], a1: 0,
      o2: ['Blauw licht heeft een kleinere golflengte; er passen er meer in de spleet, dus er is minder buiging', 'Blauw licht heeft meer energie per foton, en fotonen met meer energie worden sterker door de rand afgebogen', 'Blauw licht heeft een grotere golflengte; er passen er minder in de spleet, dus er is meer buiging', 'Buiging hangt niet af van de kleur'], a2: 0,
      fb1: [null, 'Een kleinere golflengte geeft juist minder buiging.', 'De mate van buiging hangt af van de golflengte ten opzichte van de spleetbreedte.'], fb2: [null, 'Buiging verklaar je met het golfmodel: het gaat om de golflengte, niet om de fotonenergie.', 'Blauw licht heeft juist een kleinere golflengte dan rood licht.', 'Buiging hangt wel af van de golflengte.'],
      uitleg: 'Hoe kleiner de golflengte ten opzichte van de spleetbreedte, hoe minder buiging. Blauw licht heeft een kleinere golflengte dan rood licht, dus het patroon wordt smaller.' },
    { id: 'u03', type: 'twee', v: 'Stel dat licht alleen uit deeltjes zou bestaan, die rechtdoor door de twee spleten van een dubbelspleet gaan.<br><b>Wat zou je dan op het scherm zien?</b>', o1: ['Twee lichte strepen in het verlengde van bron en spleten', 'Een patroon met veel lichte en donkere strepen naast elkaar', 'Een gelijkmatig verlicht scherm'], a1: 0,
      o2: ['Deeltjes buigen en interfereren niet; ze gaan in een rechte lijn door de spleten', 'Deeltjes versterken en verzwakken elkaar achter de spleten, net als golven doen', 'Deeltjes worden aan de randen van de spleten in alle richtingen verstrooid', 'Deeltjes worden door de spleten tegengehouden'], a2: 0,
      fb1: [null, 'Zo’n patroon ontstaat door interferentie, en dat is golfgedrag.', 'Dat zou betekenen dat de deeltjes in alle richtingen gaan.'], fb2: [null, 'Versterken en uitdoven (interferentie) is juist golfgedrag.', 'Dan zou je geen twee scherpe strepen zien.', 'Dan zou je niets zien.'],
      uitleg: 'Deeltjes die rechtdoor gaan, geven twee lichte strepen recht achter de spleten. Het interferentiepatroon dat je echt ziet, toont het golfgedrag van licht.' },
    { id: 'u04', type: 'twee', v: 'In een golfbak trillen twee bronnen A en B in fase. Punt P ligt op de middellijn: even ver van A als van B.<br><b>Wat voor interferentie is er in P?</b>', o1: ['Constructieve interferentie', 'Destructieve interferentie', 'Geen interferentie'], a1: 0,
      o2: ['De golven leggen even lange wegen af en komen dus in fase aan', 'De golven leggen even lange wegen af en komen in tegenfase aan', 'Op de middellijn liggen twee bronnen altijd een halve golflengte uit elkaar', 'In P komt maar één golf aan'], a2: 0,
      fb1: [null, 'Dan zou het weglengteverschil een halve golflengte moeten zijn.', 'In P komen beide golven samen.'], fb2: [null, 'Bij een weglengteverschil van 0 komen ze in fase aan.', 'Dat gebeurt alleen bij een weglengteverschil van een halve golflengte.', 'Beide golven bereiken P.'],
      uitleg: 'P ligt even ver van A als van B. De golven vertrekken in fase en leggen even lange wegen af, dus ze komen in fase aan: constructieve interferentie.' },
    { id: 'u05', type: 'twee', v: 'De bronnen A en B in een golfbak gaan in <b>tegenfase</b> trillen in plaats van in fase.<br><b>Wat gebeurt er op de middellijn?</b>', o1: ['Daar is nu destructieve interferentie', 'Daar blijft constructieve interferentie', 'Daar trilt het water twee keer zo hard'], a1: 0,
      o2: ['De golven leggen even lange wegen af en komen dus in tegenfase aan', 'De middellijn ligt altijd tussen twee maxima in, hoe de bronnen ook trillen', 'Tegenfase geeft altijd een grotere amplitude', 'Het weglengteverschil op de middellijn wordt dan een halve golflengte'], a2: 0,
      fb1: [null, 'De bronnen trillen nu in tegenfase, en de wegen zijn even lang.', 'Tegenfase betekent juist uitdoving.'], fb2: [null, 'De middellijn ligt nu op een minimum; dat volgt uit het faseverschil.', 'Tegenfase geeft juist uitdoving.', 'Het weglengteverschil verandert niet; het faseverschil van de bronnen wel.'],
      uitleg: 'Op de middellijn is het weglengteverschil 0. De golven vertrekken in tegenfase en komen dus ook in tegenfase aan: destructieve interferentie. Het hele patroon wisselt om.' },
    { id: 'u06', type: 'twee', v: 'Bij een dubbelspleet is het weglengteverschil naar punt Q precies één golflengte.<br><b>Wat is er in Q?</b>', o1: ['Een maximum', 'Een minimum', 'Precies halverwege tussen maximum en minimum'], a1: 0,
      o2: ['De ene golf heeft precies één golflengte extra afgelegd, dus de golven komen in fase aan', 'De ene golf heeft precies één golflengte extra afgelegd, dus de golven komen in tegenfase aan', 'Alleen bij een weglengteverschil van precies 0 komen de golven in fase aan, en dat is hier niet zo', 'Bij een heel aantal golflengtes doven golven elkaar uit'], a2: 0,
      fb1: [null, 'Een minimum hoort bij een halve golflengte verschil.', 'Bij een heel aantal golflengtes is er volledige versterking.'], fb2: [null, 'Tegenfase hoort bij een halve golflengte verschil.', 'Ook bij 1λ, 2λ, … komen de golven in fase aan.', 'Het is andersom.'],
      uitleg: 'Na precies één golflengte extra is de golf weer in dezelfde fase. De golven komen in fase aan: een maximum (het maximum van de eerste orde).' },
    { id: 'u07', type: 'twee', v: 'Je maakt de afstand tussen de twee spleten van een dubbelspleet kleiner.<br><b>Wat gebeurt er met de afstand tussen de lichte strepen op het scherm?</b>', o1: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk'], a1: 0,
      o2: ['Voor een weglengteverschil van één golflengte moet het licht dan onder een grotere hoek gaan', 'Er gaat door smallere openingen minder licht, dus de strepen worden zwakker en komen dichter bij elkaar', 'Het weglengteverschil hangt niet af van de afstand tussen de spleten', 'Dichter bij elkaar liggende spleten geven ook strepen die dichter bij elkaar op het scherm liggen'], a2: 0,
      fb1: [null, 'Dat zou gebeuren als je de spleten verder uit elkaar zet.', 'Het weglengteverschil hangt wel af van de afstand tussen de spleten.'], fb2: [null, 'De hoeveelheid licht bepaalt de helderheid, niet de plaats.', 'Het weglengteverschil is <i>d</i> sin α: het hangt wel van <i>d</i> af.', 'Het is andersom: kleinere <i>d</i> geeft grotere hoeken.'],
      uitleg: 'Het weglengteverschil is <i>d</i> sin α. Is <i>d</i> kleiner, dan is een grotere hoek α nodig voor één golflengte verschil. De lichte strepen liggen dus verder uit elkaar.' },
    { id: 'u08', type: 'twee', v: 'Je schijnt licht op een plaatje cesium waarbij elektronen vrijkomen. Je verdubbelt de lichtintensiteit, maar houdt de golflengte gelijk.<br><b>Wat verandert er?</b>', o1: ['Er komen meer elektronen vrij, met dezelfde maximale snelheid', 'Er komen evenveel elektronen vrij, maar met een grotere snelheid', 'Er verandert niets, want de golflengte van het licht is gelijk'], a1: 0,
      o2: ['Er vallen meer fotonen per seconde op het plaatje, maar elk foton heeft dezelfde energie', 'Er vallen evenveel fotonen per seconde op het plaatje, maar elk foton heeft twee keer zoveel energie', 'De energie van een foton hangt af van de lichtintensiteit, dus het aantal blijft gelijk', 'Het aantal fotonen verandert niet bij een grotere intensiteit'], a2: 0,
      fb1: [null, 'De energie per foton hangt alleen af van de frequentie.', 'Een grotere intensiteit betekent wel meer fotonen per seconde.'], fb2: [null, 'De energie per foton is <i>hf</i>: die verandert niet.', 'De energie per foton hangt alleen af van de frequentie.', 'Een grotere intensiteit betekent juist meer fotonen.'],
      uitleg: 'Bij dezelfde golflengte heeft elk foton dezelfde energie <i>hf</i>. Een grotere intensiteit betekent meer fotonen per seconde, dus meer vrijgemaakte elektronen, maar niet sneller.' },
    { id: 'u09', type: 'twee', v: 'De metalen uit de eerste groep van het periodiek systeem (lithium, natrium, kalium, rubidium, cesium) hebben de laagste uittree-energieën.<br><b>Hoe komt dat?</b>', o1: ['Het buitenste elektron is zwak gebonden', 'Deze metalen hebben de meeste elektronen', 'Deze metalen zijn het zwaarst'], a1: 0,
      o2: ['Het enige elektron in de buitenste schil is gemakkelijk los te maken van de kern', 'Een metaal met veel elektronen in de buitenste schil verliest er makkelijker een', 'Zware kernen trekken de elektronen in de buitenste schil minder sterk aan', 'Deze metalen absorberen geen licht'], a2: 0,
      fb1: [null, 'Het gaat om hoe sterk het buitenste elektron gebonden is.', 'De massa bepaalt de binding niet.'], fb2: [null, 'Niet het aantal, maar de binding van het buitenste elektron telt.', 'Zwaardere kernen hebben juist meer lading.', 'Ze absorberen wel licht; anders was er geen foto-elektrisch effect.'],
      uitleg: 'Bij de metalen uit de eerste groep is het buitenste elektron zwak gebonden. Het kost dus weinig energie om het vrij te maken: een lage uittree-energie.' },
    { id: 'u10', type: 'twee', v: 'Bij het comptoneffect botst een röntgenfoton op een stilstaand elektron. Het elektron krijgt daarbij een snelheid.<br><b>Wat gebeurt er met de golflengte van het foton?</b>', o1: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk'], a1: 0,
      o2: ['Het foton geeft energie af aan het elektron, en minder energie betekent een grotere golflengte', 'Het foton krijgt energie van het elektron, en meer energie betekent een grotere golflengte', 'Een foton heeft altijd dezelfde golflengte', 'Het foton geeft energie af aan het elektron, en minder energie betekent een kleinere golflengte'], a2: 0,
      fb1: [null, 'Het foton verliest juist energie.', 'Het foton verliest energie, dus <i>E</i> = <i>hc</i>/λ verandert.'], fb2: [null, 'Het elektron stond stil; het krijgt energie, het geeft geen energie.', 'De golflengte hangt af van de energie: <i>E</i> = <i>hc</i>/λ.', '<i>E</i> = <i>hc</i>/λ: minder energie geeft juist een grotere golflengte.'],
      uitleg: 'Het elektron krijgt kinetische energie van het foton. Het foton verliest dus energie, en volgens <i>E</i> = <i>hc</i>/λ wordt de golflengte groter. Dit is een bewijs voor het deeltjesgedrag van straling.' },
    { id: 'u11', v: 'Welke grootheid is typisch een eigenschap van een <b>deeltje</b> en niet van een golf?', o: ['Massa', 'Frequentie', 'Golflengte', 'Amplitude'], a: 0, fb: [null, 'Frequentie is typisch voor een golf.', 'Golflengte is typisch voor een golf.', 'Amplitude is typisch voor een golf.'], uitleg: 'Frequentie, golflengte en amplitude zijn golfeigenschappen. Massa en kinetische energie zijn deeltjeseigenschappen. (Let op: een foton heeft geen massa, maar kan wel als deeltje gezien worden.)' },
    { id: 'u12', type: 'twee', v: 'Bij een vitrage zie je om een lamp een patroon van lichtjes. Aan de buitenkant van elk lichtje zie je rood licht, daarbinnen groen en blauw.<br><b>Waarom ontstaan rood en groen op verschillende plekken?</b>', o1: ['Rood licht heeft een grotere golflengte dan groen licht', 'Rood licht heeft fotonen met meer energie dan groen licht', 'Rood licht gaat sneller door de vitrage dan groen licht'], a1: 0,
      o2: ['De plaatsen met constructieve interferentie hangen af van de golflengte', 'Fotonen met meer energie komen verder van het midden op het scherm terecht', 'De vitrage kleurt het licht rood', 'Licht met een grotere golflengte buigt in de vitrage minder ver af'], a2: 0,
      fb1: [null, 'Rood licht heeft juist minder energie per foton.', 'Alle kleuren hebben dezelfde snelheid.'], fb2: [null, 'De plaats van een maximum volgt uit het weglengteverschil, niet uit de fotonenergie.', 'De vitrage is wit; het patroon ontstaat door interferentie.', 'Rood licht buigt juist meer, doordat de golflengte groter is.'],
      uitleg: 'Het licht buigt door de gaatjes in de vitrage en interfereert. Waar een maximum ligt, hangt af van de golflengte. Rood licht heeft de grootste golflengte en komt daardoor verder naar buiten.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Foto-elektrisch effect met uittree-energie, snelheid van vrijgemaakte elektronen, weglengteverschil bij een dubbelspleet, comptoneffect.',
    templates: [
    { id: 'g-ek', titel: 'Kinetische energie van een vrijgemaakt elektron', steun: ['b-Ef-lam', 'b-uittree'], gen(H) {
        const m = H.kies(['cesium', 'kalium', 'natrium', 'lithium', 'rubidium', 'barium', 'calcium']), Eu = UIT[m][1];
        const lmax = 1239.8 / Eu; const l = H.n(200, Math.min(lmax * 0.85, 480), 3), Ef = fotonE(l.v), Ek = Ef - Eu * EL, sig = 3;
        return { tekst: `Licht met een golflengte van ${l.t} nm valt op een plaatje ${m}. De energie van een foton die overblijft na het vrijmaken van een elektron, krijgt het elektron als kinetische energie: <i>E</i><sub>k,max</sub> = <i>E</i><sub>f</sub> − <i>E</i><sub>u</sub>.<br>Bereken de maximale kinetische energie van de vrijgemaakte elektronen. Zoek de uittree-energie <i>E</i><sub>u</sub> op in BiNaS tabel 24.`, antw: Ek, dim: 'E', sig, eenheid: H.kies(['J', 'eV']),
          uitleg: H.uitw([`λ = ${sci(l.v * 1e-9, 3)} m`, `<i>E</i><sub>u</sub> = ${k(Eu, 2)} eV = ${sci(Eu * EL, 3)} J (BiNaS 24)`], '<i>E</i><sub>k,max</sub>', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = 6,626·10⁻³⁴ × 2,998·10⁸ / ${sci(l.v * 1e-9, 3)} = ${sci(Ef, 3)} J`, `<i>E</i><sub>k,max</sub> = ${sci(Ef, 3)} − ${sci(Eu * EL, 3)} = ${sci(Ek, 3)} J = ${k(Ek / EL, 2)} eV`]),
          valk: [[Ef, 'Trek de uittree-energie van de fotonenergie af.'], [Ef + Eu * EL, 'Trek de uittree-energie af in plaats van op te tellen.']] }; } },
    { id: 'g-v', titel: 'Snelheid van een vrijgemaakt elektron', steun: ['b-Ef-lam', 'b-uittree'], gen(H) {
        const m = H.kies(['cesium', 'kalium', 'natrium', 'lithium', 'rubidium']), Eu = UIT[m][1];
        const l = H.n(220, 420, 3), Ef = fotonE(l.v), Ek = Ef - Eu * EL, v = Math.sqrt(2 * Ek / ME), sig = 2;
        return { tekst: `Ultraviolet licht met een golflengte van ${l.t} nm valt op een plaatje ${m}. Een vrijgemaakt elektron krijgt hoogstens de energie die overblijft: <i>E</i><sub>k,max</sub> = <i>E</i><sub>f</sub> − <i>E</i><sub>u</sub>.<br>Bereken de maximale snelheid van de vrijgemaakte elektronen. Gebruik BiNaS tabel 7A, 7B en 24.`, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
          uitleg: H.uitw([`λ = ${sci(l.v * 1e-9, 3)} m, <i>E</i><sub>u</sub> = ${k(Eu, 2)} eV (BiNaS 24)`, '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg (BiNaS 7B)'], '<i>v</i><sub>max</sub>', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${sci(Ef, 3)} J`, `<i>E</i><sub>k</sub> = ${sci(Ef, 3)} − ${sci(Eu * EL, 3)} = ${sci(Ek, 3)} J`, `<i>E</i><sub>k</sub> = ½<i>mv</i>² → <i>v</i> = √(2 × ${sci(Ek, 3)} / 9,109·10⁻³¹) = ${sci(v, 3)} m s⁻¹`]),
          valk: [[Math.sqrt(2 * Ef / ME), 'Trek eerst de uittree-energie van de fotonenergie af.'], [Math.sqrt(Ek / ME), 'Vergeet de factor 2 niet: <i>v</i> = √(2<i>E</i><sub>k</sub>/<i>m</i>).'], [2 * Ek / ME, 'Neem de wortel.']] }; } },
    { id: 'g-Eu', titel: 'Uittree-energie uit een meting', steun: ['b-Ef-lam'], gen(H) {
        const m = H.kies(['cesium', 'kalium', 'natrium', 'lithium', 'rubidium', 'barium', 'calcium']), Eu = UIT[m][1];
        const l = H.int(25, Math.floor(1239.8 / Eu / 10) - 4) * 10, Ef = 1239.8 / l, Ek = Math.round((Ef - Eu) * 100) / 100;
        if (Ek < 0.2) return this.gen(H);
        const Eut = fotonE(l) - Ek * EL, sig = 3;
        return { tekst: `Licht met een golflengte van ${l} nm valt op een onbekend metaal. De snelste vrijgemaakte elektronen hebben een kinetische energie van ${k(Ek, 2)} eV. Er geldt: <i>E</i><sub>k,max</sub> = <i>E</i><sub>f</sub> − <i>E</i><sub>u</sub>.<br>Bereken de uittree-energie van het metaal. Welk metaal is het (BiNaS 24)?`, antw: Eut, dim: 'E', sig, eenheid: 'eV',
          uitleg: H.uitw([`λ = ${l}·10⁻⁹ m`, `<i>E</i><sub>k,max</sub> = ${k(Ek, 2)} eV`], '<i>E</i><sub>u</sub>', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${sci(fotonE(l), 4)} J = ${k(Ef, 3)} eV`, `<i>E</i><sub>u</sub> = <i>E</i><sub>f</sub> − <i>E</i><sub>k,max</sub> = ${k(Ef, 3)} − ${k(Ek, 2)} = ${k(Ef - Ek, 2)} eV`, `Volgens BiNaS 24 is dit ${m}.`]),
          valk: [[fotonE(l) + Ek * EL, 'Trek de kinetische energie af van de fotonenergie.'], [fotonE(l), 'Een deel van de fotonenergie gaat naar de kinetische energie.']] }; } },
    { id: 'g-lmax', titel: 'Grootste golflengte die nog werkt', steun: ['b-lam-E', 'b-uittree'], gen(H) {
        const m = H.kies(METALEN), Eu = UIT[m][1], l = HP * C / (Eu * EL), sig = 3;
        return { tekst: `Licht valt op een plaatje ${m}.<br>Bereken de grootste golflengte waarbij nog elektronen uit het ${m} vrijkomen. Zoek de uittree-energie op in BiNaS tabel 24.`, antw: l, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`<i>E</i><sub>u</sub> = ${k(Eu, 2)} eV = ${sci(Eu * EL, 3)} J`, ...geg], 'λ<sub>max</sub>', ['De fotonenergie moet minstens de uittree-energie zijn: <i>hc</i>/λ ≥ <i>E</i><sub>u</sub>', `λ<sub>max</sub> = <i>hc</i>/<i>E</i><sub>u</sub> = 6,626·10⁻³⁴ × 2,998·10⁸ / ${sci(Eu * EL, 3)} = ${sci(l, 3)} m = ${H.f(l * 1e9, 3)} nm`]),
          valk: [[HP * C / Eu, 'Reken de uittree-energie eerst om naar joule.']] }; } },
    { id: 'g-dubbel', titel: 'Weglengteverschil bij een dubbelspleet', steun: ['b-f-lam'], gen(H) {
        const d = H.n(4.0, 6.0, 2), a = H.n(0.80, 1.50, 3), ord = H.int(1, 2), lam = H.n(2.5, 3.5, 2);
        const D = d.v / 100, L = a.v, l = lam.v / 100;
        if (ord * l > 0.75 * D) return this.gen(H);
        /* zoek de plaats y waar BQ − AQ = ord·λ */
        let y = 0; for (let i = 0; i < 60; i++) { const f = Math.hypot(L, y + D / 2) - Math.hypot(L, y - D / 2) - ord * l; const df = (y + D / 2) / Math.hypot(L, y + D / 2) - (y - D / 2) / Math.hypot(L, y - D / 2); y -= f / df; }
        const yc = Math.round(y * 100) / 100, AQ = Math.hypot(L, yc - D / 2), BQ = Math.hypot(L, yc + D / 2), dl = BQ - AQ, n = dl / l, sig = 2;
        return { tekst: `Een zender zendt radiogolven met een golflengte van ${lam.t} cm naar een plaat met twee spleten A en B, die ${d.t} cm uit elkaar liggen. Een detector staat op ${a.t} m achter de plaat, ${H.f(yc * 100, 2)} cm naast de middellijn (punt Q, aan de kant van A).<br>Bereken met Pythagoras de afstanden AQ en BQ en daarmee het weglengteverschil BQ − AQ uitgedrukt in golflengtes.`, antw: n, dim: '-', sig, marge: 0.05,
          uitleg: H.uitw([`<i>d</i> = ${sci(D, 2)} m, <i>l</i> = ${a.t} m, <i>y</i> = ${sci(yc, 2)} m`, `λ = ${sci(l, 2)} m`], 'Δ<i>l</i>/λ', [`AQ = √(${a.t}² + (${k(yc, 3)} − ${k(D / 2, 3)})²) = ${k(AQ, 4)} m`, `BQ = √(${a.t}² + (${k(yc, 3)} + ${k(D / 2, 3)})²) = ${k(BQ, 4)} m`, `Δ<i>l</i> = ${k(BQ, 4)} − ${k(AQ, 4)} = ${k(dl, 4)} m`, `Δ<i>l</i>/λ = ${k(dl, 4)} / ${k(l, 3)} = ${k(n, 2)}: ${Math.abs(n - Math.round(n)) < 0.15 ? 'ongeveer een heel aantal golflengtes, dus een maximum' : 'geen heel aantal golflengtes'}`]) }; } },
    /* VWO-EXTRA */
    { id: 'g-planck', titel: 'De constante van Planck uit twee metingen', steun: ['b-f-lam'], gen(H) {
        const m = H.kies(['cesium', 'kalium', 'natrium', 'lithium']), Eu = UIT[m][1];
        const l1 = H.int(25, 32) * 10, l2 = H.int(36, Math.min(48, Math.floor(1239.8 / Eu / 10) - 2)) * 10;
        const E1 = Math.round((1239.8 / l1 - Eu) * 100) / 100, E2 = Math.round((1239.8 / l2 - Eu) * 100) / 100;
        const f1 = C / (l1 * 1e-9), f2 = C / (l2 * 1e-9), h = (E1 - E2) * EL / (f1 - f2), sig = 2;
        return { tekst: `Een leerling belicht een fotocel met ${m} eerst met licht van ${l1} nm en daarna met licht van ${l2} nm. De maximale kinetische energie van de vrijgemaakte elektronen is ${k(E1, 2)} eV en ${k(E2, 2)} eV. Er geldt <i>E</i><sub>k,max</sub> = <i>hf</i> − <i>E</i><sub>u</sub>, dus de kinetische energie neemt met <i>h</i> toe per hertz.<br>Bereken met deze twee metingen de constante van Planck.`, antw: h, dim: '-', sig, marge: 0.04,
          uitleg: H.uitw([`<i>f</i>₁ = <i>c</i>/λ₁ = ${sci(f1, 3)} Hz, <i>f</i>₂ = ${sci(f2, 3)} Hz`, `<i>E</i><sub>k,1</sub> = ${k(E1, 2)} eV, <i>E</i><sub>k,2</sub> = ${k(E2, 2)} eV`], '<i>h</i> (in J s)', [`Δ<i>E</i><sub>k</sub> = (${k(E1, 2)} − ${k(E2, 2)}) × 1,602·10⁻¹⁹ = ${sci((E1 - E2) * EL, 3)} J`, `Δ<i>f</i> = ${sci(f1 - f2, 3)} Hz`, `<i>h</i> = Δ<i>E</i><sub>k</sub>/Δ<i>f</i> = ${sci(h, 3)} J s`]),
          valk: [[(E1 - E2) / (f1 - f2), 'Reken de energie om naar joule.']] }; } },
    { id: 'g-fotonen', titel: 'Fotonen per seconde van een laser', steun: ['b-Ef-lam'], gen(H) {
        const P = H.n(1.0, 5.0, 2), l = H.kies([[532, 'groene'], [650, 'rode'], [405, 'violette']]), Ef = fotonE(l[0]), N = P.v * 1e-3 / Ef, sig = 2;
        return { tekst: `Een ${l[1]} laserpen (λ = ${l[0]} nm) zendt een lichtvermogen van ${P.t} mW uit. Het vermogen is de energie per seconde.<br>Bereken hoeveel fotonen de laserpen per seconde uitzendt.`, antw: N, dim: '-', sig,
          uitleg: H.uitw([`<i>P</i> = ${P.t} mW = ${sci(P.v * 1e-3, 2)} W`, `λ = ${l[0]}·10⁻⁹ m`], '<i>N</i> per seconde', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${sci(Ef, 3)} J`, `<i>N</i> = <i>P</i>/<i>E</i><sub>f</sub> = ${sci(P.v * 1e-3, 2)} / ${sci(Ef, 3)} = ${sci(N, 2)} fotonen per seconde`]),
          valk: [[P.v / Ef, 'Reken mW om naar W.']] }; } },
    { id: 'g-compton', titel: 'Comptoneffect', steun: ['b-lam-E'], gen(H) {
        const l = H.n(10, 80, 2), phi = H.kies([45, 60, 90, 120, 135, 180]), dl = HP / (ME * C) * (1 - Math.cos(phi * Math.PI / 180)), l2 = l.v * 1e-12 + dl;
        const wat = H.kies(['lam', 'E']), dE = HP * C / (l.v * 1e-12) - HP * C / l2;
        const t = `Een röntgenfoton met een golflengte van ${l.t} pm botst op een stilstaand vrij elektron en wordt verstrooid onder een hoek φ = ${phi}°. Voor het verschil in golflengte geldt de formule van Compton:<br>Δλ = λ′ − λ = <i>h</i>/(<i>m</i><sub>e</sub><i>c</i>) · (1 − cos φ).<br>`;
        return wat === 'lam' ? { tekst: t + 'Bereken de golflengte λ′ van het verstrooide foton.', antw: l2, dim: 'L', sig: 3, eenheid: 'pm',
          uitleg: H.uitw([`λ = ${l.t}·10⁻¹² m, φ = ${phi}°`, '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg'], 'λ′', [`<i>h</i>/(<i>m</i><sub>e</sub><i>c</i>) = 6,626·10⁻³⁴ / (9,109·10⁻³¹ × 2,998·10⁸) = 2,426·10⁻¹² m`, `Δλ = 2,426·10⁻¹² × (1 − cos ${phi}°) = ${sci(dl, 3)} m`, `λ′ = ${sci(l.v * 1e-12, 3)} + ${sci(dl, 3)} = ${sci(l2, 4)} m`]),
          valk: [[l.v * 1e-12 - dl, 'De golflengte wordt groter: tel Δλ op.']] }
          : { tekst: t + 'Bereken hoeveel energie het foton heeft afgegeven aan het elektron.', antw: dE, dim: 'E', sig: 2, eenheid: H.kies(['J', 'keV']),
          uitleg: H.uitw([`λ = ${l.t}·10⁻¹² m, φ = ${phi}°`, '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg'], 'Δ<i>E</i>', [`Δλ = 2,426·10⁻¹² × (1 − cos ${phi}°) = ${sci(dl, 3)} m, dus λ′ = ${sci(l2, 4)} m`, `<i>E</i> = <i>hc</i>/λ = ${sci(HP * C / (l.v * 1e-12), 4)} J, <i>E</i>′ = <i>hc</i>/λ′ = ${sci(HP * C / l2, 4)} J`, `Δ<i>E</i> = ${sci(dE, 3)} J = ${k(dE / EL / 1e3, 2)} keV`]),
          valk: [[HP * C / dl, 'Bereken de energie vóór en na de botsing en neem het verschil; <i>hc</i>/Δλ is geen energieverschil.']] }; } }
    /* /VWO-EXTRA */
  ]}
  ]
});
})();
