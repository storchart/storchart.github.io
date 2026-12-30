/* Individueel oefenen – VWO 6 · H15 Golven en deeltjes · §15.4 Golffunctie en waarschijnlijkheid
   Bron: Polaris natuurkunde vwo 6, blz. 82–83 (theorie) en opgaven 34–44, Toetsvoorbereiding 5.
   De onbepaaldheidsrelatie Δx·mΔv ≥ h/(4π), R = 1,25·A^(1/3) fm, p = mv = h/λ, Ek = p²/(2m) en ΔE·Δt ≥ h/(4π)
   staan alleen in de opgaven: in het rekenwerk staat de formule daarom in de vraag.
   Gebruikt window.V6H15 uit v6-h15-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V6H15, { HP, C, EL, ME, MP, MN, A0, DEELTJE, MTXT, sci, k } = V;
const HEIS = 'Volgens de onbepaaldheidsrelatie van Heisenberg geldt: Δ<i>x</i> · <i>m</i>Δ<i>v</i> ≥ <i>h</i>/(4π).';
const MG = { elektron: '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg', proton: '<i>m</i><sub>p</sub> = 1,673·10⁻²⁷ kg', neutron: '<i>m</i><sub>n</sub> = 1,675·10⁻²⁷ kg' };
const KERNEN = [['helium-4', 4], ['lithium-7', 7], ['boor-8', 8], ['koolstof-12', 12], ['zuurstof-16', 16], ['aluminium-27', 27], ['ijzer-56', 56], ['zilver-108', 108], ['goud-197', 197], ['uranium-238', 238]];

/* één klein diagram van een functie f op [0,1]; neg = as in het midden */
function paneel(f, o) {
  o = o || {};
  const W = 200, Hh = 110, x0 = 12, x1 = 192, N = 160;
  const neg = o.neg, yas = neg ? 58 : 96, sch = neg ? 40 : 78;
  let pts = []; let max = 0;
  for (let i = 0; i <= N; i++) max = Math.max(max, Math.abs(f(i / N)));
  for (let i = 0; i <= N; i++) { const x = x0 + (x1 - x0) * i / N, y = yas - sch * f(i / N) / (max || 1); pts.push(`${x.toFixed(1)},${y.toFixed(1)}`); }
  let g = `<rect width="${W}" height="${Hh}" fill="#fff"/>`;
  g += `<line x1="${x0}" y1="8" x2="${x0}" y2="${Hh - 6}" stroke="#333"/><line x1="${x0}" y1="${yas}" x2="${x1 + 4}" y2="${yas}" stroke="#333"/>`;
  if (o.wand) g += `<line x1="${x1}" y1="8" x2="${x1}" y2="${Hh - 6}" stroke="#333"/>`;
  g += `<polyline points="${pts.join(' ')}" fill="none" stroke="#d9480f" stroke-width="2.2"/>`;
  g += `<text x="${x1 - 6}" y="${yas + 14}" font-size="12" font-style="italic" text-anchor="end">x</text>`;
  if (o.lab) g += `<text x="${x0 + 6}" y="20" font-size="14" font-weight="bold">${o.lab}</text>`;
  if (o.y) g += `<text x="${x0 + 30}" y="20" font-size="13" font-style="italic">${o.y}</text>`;
  return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}">${g}</svg>`;
}
const rij = (...svgs) => `<div style="display:flex;flex-wrap:wrap;gap:6px">${svgs.join('')}</div>`;
/* golffuncties: deeltje opgesloten in een ruimte (randen bij x = 0 en x = 1) of een golfpakketje */
const PSI = {
  box: n => x => Math.sin(n * Math.PI * x),
  oneven: () => x => { const u = (x - 0.5) * 6; return u * Math.exp(-u * u / 2); },
  drie: () => x => { const u = (x - 0.5) * 6; return (u * u - 1) * Math.exp(-u * u / 2); }
};

window.OEFENSETS['v6h15-4'] = V.schoon({
  titel: '§15.4 Golffunctie en waarschijnlijkheid',
  boek: 'Polaris vwo 6, §15.4 (blz. 82–83)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Quantumdeeltjes, waarschijnlijkheidsverdeling, golffunctie Ψ en Ψ², invloed van waarnemingen en de onbepaaldheidsrelatie van Heisenberg.',
    items: [
    { id: 't01', v: 'Wat zijn quantumdeeltjes?', o: ['Deeltjes zoals fotonen of elektronen die zowel deeltjesgedrag als golfgedrag vertonen', 'Deeltjes zoals fotonen of elektronen die alleen golfgedrag en nooit deeltjesgedrag vertonen', 'Deeltjes zoals quarks die kleiner zijn dan een atoomkern en daardoor niet te zien zijn', 'Deeltjes zonder massa'], a: 0, fb: [null, 'Ze vertonen ook deeltjesgedrag.', 'Het gaat om hun gedrag, niet om hun grootte.', 'Een elektron heeft wel massa en is ook een quantumdeeltje.'], uitleg: 'Quantumdeeltjes, zoals fotonen en elektronen, vertonen waarneembaar deeltjesgedrag en golfgedrag.' },
    { id: 't02', v: 'Elektronen gaan één voor één door een dubbelspleet. Wat zie je na lange tijd op het scherm?', o: ['Een interferentiepatroon dat langzaam zichtbaar wordt', 'Twee strepen recht achter de spleten', 'Niets, want één elektron kan niet interfereren', 'Een gelijkmatig verlicht scherm'], a: 0, fb: [null, 'Dat zou gebeuren als de elektronen alleen deeltjes waren.', 'Elk elektron interfereert met zichzelf.', 'De inslagen vormen juist een patroon.'], uitleg: 'Ook als de deeltjes één voor één gaan, ontstaat er langzaam een interferentiepatroon (figuur 15.15). Een deeltje gaat als golf door beide spleten tegelijk en interfereert met zichzelf.' },
    { id: 't03', v: 'Kun je voorspellen waar een individueel elektron achter een dubbelspleet op het scherm terechtkomt?', o: ['Nee, je kunt alleen iets zeggen over de waarschijnlijkheid waar het terechtkomt', 'Ja, als je de snelheid en de richting bij de spleet precies kent, kun je dat uitrekenen', 'Ja, het komt altijd terecht in het midden, waar de intensiteit het grootst is', 'Nee, het komt nooit op het scherm'], a: 0, fb: [null, 'Zelfs dan is de plaats niet te voorspellen.', 'De kans is in het midden groot, maar het kan ook elders terechtkomen.', 'De elektronen komen wel op het scherm.'], uitleg: 'Het is niet te voorspellen waar elk individueel quantumdeeltje het scherm raakt, maar je kunt wel een uitspraak doen over de waarschijnlijkheid waar het terechtkomt.' },
    { id: 't04', v: 'Waarom is de intensiteitsverdeling op het scherm ook een waarschijnlijkheidsverdeling?', o: ['De intensiteit is een maat voor het aantal deeltjes dat een bepaald gebied treft', 'De intensiteit is overal gelijk, dus de kans om een deeltje te treffen is dat ook', 'De intensiteit hangt alleen af van de lichtbron', 'Waar de intensiteit groot is, is de kans klein om nog een deeltje aan te treffen'], a: 0, fb: [null, 'Er zijn juist maxima en minima.', 'Ze hangt ook af van de plaats op het scherm.', 'Het is andersom.'], uitleg: 'De intensiteit is een maat voor het aantal deeltjes dat een gebied van het scherm treft. Waar de intensiteit groot is, is de waarschijnlijkheid om het deeltje aan te treffen ook groot.' },
    { id: 't05', v: 'Met welke letter geef je de golffunctie aan?', o: ['Ψ (psi)', 'λ (lambda)', 'φ (phi)', 'α (alfa)'], a: 0, fb: [null, 'λ is de golflengte.', 'φ is de fase.', 'α is een hoek.'], uitleg: 'Een quantumdeeltje beschrijf je met een golffunctie Ψ (figuur 15.17a).' },
    { id: 't06', v: 'Wat is het verband tussen de golffunctie Ψ en de waarschijnlijkheidsverdeling?', o: ['De waarschijnlijkheidsverdeling is het kwadraat van de golffunctie: Ψ²', 'De waarschijnlijkheidsverdeling is gelijk aan de golffunctie zelf: Ψ', 'De waarschijnlijkheidsverdeling is de wortel van de golffunctie: √Ψ', 'Er is geen verband'], a: 0, fb: [null, 'Ψ kan negatief zijn; een kans niet.', 'Het is het kwadraat, niet de wortel.', 'Er is een direct verband.'], uitleg: 'De waarschijnlijkheidsverdeling is het kwadraat van de golffunctie: Ψ² (figuur 15.17b).' },
    { id: 't07', v: 'Wat zegt de golffunctie Ψ zelf over een quantumdeeltje?', o: ['Het is een wiskundige beschrijving van het golfkarakter, maar geeft geen concrete eigenschappen', 'Het is een wiskundige beschrijving van de baan, waarmee je de precieze plaats kunt berekenen', 'Het is een grafiek van de snelheid van het deeltje op elke plaats waar het kan komen', 'Het geeft de lading van het deeltje'], a: 0, fb: [null, 'De plaats is juist niet precies te geven.', 'Ψ geeft geen concrete eigenschappen.', 'Ψ geeft geen concrete eigenschappen.'], uitleg: 'De golffunctie is een wiskundige beschrijving van het golfkarakter, maar geeft geen concrete eigenschappen van het deeltje weer.' },
    { id: 't08', v: 'De waarschijnlijkheid om een quantumdeeltje op een plaats aan te treffen is evenredig met …', o: ['het kwadraat van de amplitude van de golffunctie op die plaats', 'de amplitude van de golffunctie op die plaats, ook als die negatief is', 'de golflengte van de golffunctie op die plaats', 'de snelheid op die plaats'], a: 0, fb: [null, 'De amplitude wordt gekwadrateerd.', 'De golflengte bepaalt de kans niet.', 'Het gaat om de golffunctie.'], uitleg: 'De amplitude van de golffunctie wordt gekwadrateerd. De waarschijnlijkheid is evenredig met het kwadraat van de amplitude op die plaats.' },
    { id: 't09', v: 'Hoe groot is de oppervlakte onder de grafiek van de waarschijnlijkheidsverdeling?', o: ['1', '0', 'Dat hangt af van het deeltje', 'Oneindig'], a: 0, fb: [null, 'Het deeltje is wel ergens.', 'Voor elk deeltje is het 1.', 'Een kans is hoogstens 1.'], uitleg: 'Je moet het deeltje ergens aantreffen: de totale kans is 1, dus de oppervlakte onder de waarschijnlijkheidsverdeling is 1.' },
    { id: 't10', v: 'Bij een dubbelspleet met elektronen zet je een detector bij de spleten om te meten door welke spleet een elektron gaat. Wat gebeurt er?', o: ['Het interferentiepatroon verdwijnt: het elektron gaat recht door één van de spleten', 'Het interferentiepatroon wordt scherper: je weet nu van elk elektron waar het langs gaat', 'Het scherm blijft donker: de detector houdt alle elektronen bij de spleten tegen', 'Er verandert niets'], a: 0, fb: [null, 'Het patroon verdwijnt juist.', 'De elektronen gaan nog wel door de spleten.', 'Waarnemen heeft op deze schaal een groot effect.'], uitleg: 'Met een detector bij de spleten verdwijnt het interferentiepatroon. Het elektron vertoont dan deeltjesgedrag. Op de schaal van de quantumwereld beïnvloedt een meting merkbaar wat er gemeten wordt.' },
    { id: 't11', v: 'Wat zegt de onbepaaldheidsrelatie van Heisenberg?', o: ['Plaats en snelheid van een quantumdeeltje zijn niet tegelijkertijd zeer nauwkeurig te bepalen', 'De plaats en de snelheid van een quantumdeeltje zijn allebei nooit nauwkeurig te bepalen', 'De plaats van een deeltje is pas bekend als het stilstaat en de snelheid dus precies nul is', 'Een deeltje heeft geen golflengte'], a: 0, fb: [null, 'Je kunt de plaats wel nauwkeurig bepalen, maar dan niet de snelheid.', 'Dat volgt er niet uit.', 'Volgens De Broglie heeft elk deeltje een golflengte.'], uitleg: 'Plaats en snelheid van een golf of deeltje zijn niet tegelijkertijd zeer nauwkeurig te bepalen: de onbepaaldheidsrelatie van Heisenberg.' },
    { id: 't12', v: 'De plaats van een quantumdeeltje is nauwkeurig bekend (Δ<i>x</i> klein). Wat geldt dan voor de onbepaaldheid in de snelheid Δ<i>v</i>?', o: ['Die is groot', 'Die is ook klein', 'Die is nul', 'Die hangt niet af van Δ<i>x</i>'], a: 0, fb: [null, 'Als Δ<i>x</i> kleiner wordt, moet Δ<i>v</i> groter worden.', 'Het product kan nooit nul zijn.', 'Ze hangen wel samen.'], uitleg: 'Als Δ<i>x</i> kleiner wordt, moet Δ<i>v</i> groter worden en andersom. Het product is altijd groter dan of gelijk aan een minimale waarde.' },
    { id: 't13', v: 'Waarom is bij een lopende golf met één vaste golflengte de onbepaaldheid in de plaats groot?', o: ['De golf strekt zich uit over de ruimte; de snelheid is wel nauwkeurig bekend via λ = <i>h</i>/<i>mv</i>', 'De golf heeft geen golflengte, dus je kunt met λ = <i>h</i>/<i>mv</i> geen plaats uitrekenen', 'De golf beweegt zo snel dat hij al verder is op het moment dat je de plaats meet', 'De amplitude is te klein'], a: 0, fb: [null, 'Hij heeft juist één vaste golflengte.', 'Het gaat om hoe ver de golf zich uitstrekt.', 'De amplitude speelt hier geen rol.'], uitleg: 'Bij één vaste golflengte is via λ = <i>h</i>/<i>mv</i> ook de snelheid nauwkeurig bekend: Δ<i>v</i> klein. De golf strekt zich uit over de ruimte, dus Δ<i>x</i> is groot (figuur 15.18a).' },
    { id: 't14', v: 'Wat is een golfpakketje?', o: ['Een golf, samengesteld uit golven met verschillende golflengtes, die in een beperkte ruimte zit', 'Een golf met één vaste golflengte, die zich met constante amplitude over de hele ruimte uitstrekt', 'Een pakketje van een groot aantal fotonen met dezelfde golflengte, dat in één keer wordt uitgezonden', 'Een staande golf'], a: 0, fb: [null, 'Die strekt zich juist uit over de hele ruimte.', 'Het gaat om de samenstelling uit golven met verschillende golflengtes.', 'Een golfpakketje loopt wel.'], uitleg: 'Een golfpakketje bestaat uit golven met verschillende golflengtes en amplitudes. Het is geconcentreerd in een beperkte ruimte (Δ<i>x</i> klein), maar de golflengte en dus de snelheid zijn minder scherp bepaald (Δ<i>v</i> groot).' },
    { id: 't15', v: 'Kan het product van Δ<i>x</i> en Δ<i>v</i> nul zijn?', o: ['Nee, het is altijd groter dan of gelijk aan een minimale waarde', 'Ja, als het deeltje op een bekende plaats stilstaat', 'Ja, als je met betere apparatuur nauwkeurig genoeg meet', 'Ja, bij grote deeltjes'], a: 0, fb: [null, 'Ook dan is de onbepaaldheid niet nul.', 'Nauwkeuriger meten helpt niet: het is een eigenschap van de natuur.', 'Ook voor grote voorwerpen geldt de relatie, al merk je het daar niet.'], uitleg: 'Het product van Δ<i>x</i> en Δ<i>v</i> is altijd groter dan of gelijk aan een minimale waarde en kan dus nooit nul zijn.' },
    { id: 't16', v: 'Een bundel elektronen gaat door een smalle spleet. Je maakt de spleet breder. Wat gebeurt er?', o: ['Het buigingspatroon wordt smaller: Δ<i>x</i> neemt toe, Δ<i>v</i> neemt af', 'Het buigingspatroon wordt breder: Δ<i>x</i> en Δ<i>v</i> nemen beide toe', 'Het patroon blijft gelijk: Δ<i>v</i> hangt niet af van de spleet', 'Het buigingspatroon verdwijnt helemaal'], a: 0, fb: [null, 'Een bredere spleet geeft juist minder buiging.', 'De spleetbreedte bepaalt de buiging.', 'Er is nog steeds buiging, alleen minder.'], uitleg: 'Bij een bredere spleet is Δ<i>x</i> groter. Dan is de onbepaaldheid in de snelheid (ook in de richting) kleiner: minder buiging, een smaller patroon (figuur 15.19).' },
    { id: 't17', v: 'Een smalle spleet geeft een breed buigingspatroon. Hoe verklaar je dat met de onbepaaldheidsrelatie?', o: ['De plaats in de spleet is nauwkeurig bekend, dus de snelheid (richting) is onbepaald', 'In een smalle spleet worden de deeltjes versneld, dus ze komen verder van het midden terecht', 'Een smalle spleet laat alleen snelle deeltjes door, en die vliegen verder uit elkaar', 'Een smalle spleet maakt de golflengte groter'], a: 0, fb: [null, 'De spleet versnelt niets.', 'De spleet selecteert geen snelheid.', 'De golflengte verandert niet door de spleet.'], uitleg: 'Bij een smalle spleet weet je nauwkeurig waar de deeltjes door de spleet gingen: Δ<i>x</i> is klein. Dan is Δ<i>v</i> groot: veel variatie in de richting van de snelheid, dus een breed buigingspatroon.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Van golffunctie naar waarschijnlijkheidsverdeling, onbepaaldheidsrelatie, kernstraal, impuls.',
    templates: [
    { id: 'b-psi2', titel: 'Welke waarschijnlijkheidsverdeling hoort bij Ψ?', gen(H) {
        const soort = H.kies(['b2', 'b3', 'b4', 'oneven', 'drie']);
        const f = soort[0] === 'b' ? PSI.box(+soort[1]) : PSI[soort](), wand = soort[0] === 'b';
        const g = x => f(x) ** 2;
        const andere = soort[0] === 'b' ? PSI.box(+soort[1] === 4 ? 3 : +soort[1] + 1) : (soort === 'oneven' ? PSI.drie() : PSI.oneven());
        const kandidaten = [[g, false], [f, true], [x => andere(x) ** 2, false], [x => 1 - g(x) / 1.0001, false]];
        const volg = H.kies([[0, 1, 2, 3], [1, 0, 3, 2], [2, 3, 0, 1], [3, 2, 1, 0], [1, 2, 3, 0], [2, 0, 1, 3]]);
        const L = ['A', 'B', 'C', 'D'];
        const panelen = volg.map((j, i) => paneel(kandidaten[j][0], { neg: kandidaten[j][1], lab: L[i], wand }));
        const goedL = L[volg.indexOf(0)];
        return { mc: true, v: `Hieronder staat de golffunctie Ψ van een quantumdeeltje${wand ? ' dat zich alleen tussen de twee wanden kan bevinden' : ''}, met daaronder vier diagrammen.<br><b>Welk diagram geeft de waarschijnlijkheidsverdeling Ψ²?</b>`,
          fig: rij(paneel(f, { neg: true, y: 'Ψ', wand })) + rij(...panelen),
          o: [goedL, ...L.filter(l => l !== goedL)].map(l => 'Diagram ' + l),
          uitleg: `De waarschijnlijkheidsverdeling is het kwadraat van de golffunctie. Ψ² is nooit negatief, is nul waar Ψ nul is en heeft een top waar Ψ een top of een dal heeft. Dat is diagram ${goedL}.` }; } },
    { id: 'b-nul', titel: 'Waar is het deeltje nooit?', gen(H) {
        const n = H.int(2, 5), f = PSI.box(n);
        return { mc: true, v: `De figuur toont de golffunctie Ψ van een deeltje dat zich alleen tussen de twee wanden kan bevinden.<br><b>Op hoeveel plaatsen tussen de wanden (de wanden zelf niet meegeteld) kan het deeltje niet worden aangetroffen?</b>`,
          fig: paneel(f, { neg: true, y: 'Ψ', wand: true }), o: [String(n - 1), String(n), String(n + 1), String(2 * n)].filter((x, i, a) => a.indexOf(x) === i),
          uitleg: `Waar Ψ = 0 is ook Ψ² = 0: daar kan het deeltje niet worden aangetroffen. Tussen de wanden snijdt Ψ de as op ${n - 1} plaats${n - 1 === 1 ? '' : 'en'}. De ${n} toppen en dalen worden in Ψ² allemaal toppen.` }; } },
    { id: 'b-heis-v', titel: 'Minimale onbepaaldheid in de snelheid', gen(H) {
        const d = H.kies(['elektron', 'proton']), m = DEELTJE[d];
        const dx = d === 'elektron' ? H.n(0.10, 2.0, 2) : H.n(2.0, 15, 2), dxm = dx.v * (d === 'elektron' ? 1e-9 : 1e-15), dv = HP / (4 * Math.PI * m * dxm), sig = 2;
        return { tekst: `${HEIS}<br>De plaats van een ${d} is bekend met een onbepaaldheid Δ<i>x</i> = ${dx.t} ${d === 'elektron' ? 'nm' : 'fm'}${d === 'proton' ? ' (1 fm = 10⁻¹⁵ m)' : ''}.<br>Bereken de minimale onbepaaldheid in de snelheid. Zoek de massa op in BiNaS tabel 7B.`, antw: dv, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
          uitleg: H.uitw([`Δ<i>x</i> = ${sci(dxm, 2)} m`, MG[d], '<i>h</i> = 6,626·10⁻³⁴ J s'], 'Δ<i>v</i><sub>min</sub>', [`Δ<i>v</i> ≥ <i>h</i>/(4π<i>m</i>Δ<i>x</i>) = 6,626·10⁻³⁴ / (4π × ${MTXT[d]} × ${sci(dxm, 2)}) = ${sci(dv, 3)} m s⁻¹`]),
          valk: [[HP / (m * dxm), 'Vergeet de 4π niet.'], [HP / (2 * Math.PI * m * dxm), 'In de noemer staat 4π, niet 2π.']] }; } },
    { id: 'b-heis-x', titel: 'Minimale onbepaaldheid in de plaats', gen(H) {
        const d = H.kies(['elektron', 'proton', 'neutron']), m = DEELTJE[d], dv = H.n(1.0, 9.0, 2), e = d === 'elektron' ? H.int(3, 6) : H.int(1, 4), dvv = dv.v * 10 ** e, dx = HP / (4 * Math.PI * m * dvv), sig = 2;
        return { tekst: `${HEIS}<br>De snelheid van een ${d} is bekend met een onbepaaldheid Δ<i>v</i> = ${sci(dvv, 2)} m s⁻¹.<br>Bereken de minimale onbepaaldheid in de plaats.`, antw: dx, dim: 'L', sig, eenheid: H.kies(['m', 'nm', 'µm']),
          uitleg: H.uitw([`Δ<i>v</i> = ${sci(dvv, 2)} m s⁻¹`, MG[d]], 'Δ<i>x</i><sub>min</sub>', [`Δ<i>x</i> ≥ <i>h</i>/(4π<i>m</i>Δ<i>v</i>) = 6,626·10⁻³⁴ / (4π × ${MTXT[d]} × ${sci(dvv, 2)}) = ${sci(dx, 3)} m`]),
          valk: [[HP / (m * dvv), 'Vergeet de 4π niet.']] }; } },
    { id: 'b-kern', titel: 'Straal van een atoomkern', gen(H) {
        const kk = H.kies(KERNEN), R = 1.25 * Math.cbrt(kk[1]) * 1e-15, sig = 3;
        return { tekst: `De straal van een atoomkern kun je berekenen met <i>R</i> = 1,25 · <i>A</i><sup>1/3</sup> fm, met <i>A</i> het massagetal (1 fm = 10⁻¹⁵ m).<br>Bereken de straal van een ${kk[0]}-kern.`, antw: R, dim: 'L', sig, eenheid: H.kies(['fm', 'm']),
          uitleg: H.uitw([`<i>A</i> = ${kk[1]}`], '<i>R</i>', [`<i>R</i> = 1,25 × ${kk[1]}<sup>1/3</sup> = 1,25 × ${k(Math.cbrt(kk[1]), 3)} = ${k(R * 1e15, 2)} fm = ${sci(R, 3)} m`]),
          valk: [[1.25 * kk[1] / 3 * 1e-15, 'Neem de derdemachtswortel van <i>A</i>, niet <i>A</i>/3.']] }; } },
    { id: 'b-p', titel: 'Impuls uit de debrogliegolflengte', gen(H) {
        const l = H.n(0.010, 0.90, 2), p = HP / (l.v * 1e-9), sig = 2;
        return { tekst: `De impuls van een voorwerp is <i>p</i> = <i>mv</i>. Met λ = <i>h</i>/(<i>mv</i>) volgt <i>p</i> = <i>h</i>/λ.<br>Een quantumdeeltje heeft een debrogliegolflengte van ${l.t} nm. Bereken de impuls.`, antw: p, dim: 'p', sig, eenheid: 'kg m s⁻¹',
          uitleg: H.uitw([`λ = ${sci(l.v * 1e-9, 2)} m`, '<i>h</i> = 6,626·10⁻³⁴ J s'], '<i>p</i>', [`<i>p</i> = <i>h</i>/λ = 6,626·10⁻³⁴ / ${sci(l.v * 1e-9, 2)} = ${sci(p, 3)} kg m s⁻¹`]),
          valk: [[HP * l.v * 1e-9, 'Deel <i>h</i> door λ.'], [HP / l.v, 'Reken nm om naar m.']] }; } },
    { id: 'b-Ek-p', titel: 'Kinetische energie uit de impuls', gen(H) {
        const d = H.kies(['elektron', 'proton']), m = DEELTJE[d], p = H.n(1.0, 9.0, 2), e = d === 'elektron' ? -24 : -22, pv = p.v * 10 ** e, E = pv * pv / (2 * m), sig = 2;
        return { tekst: `Voor de kinetische energie en de impuls van een deeltje geldt <i>E</i><sub>k</sub> = <i>p</i>²/(2<i>m</i>).<br>Een ${d} heeft een impuls van ${sci(pv, 2)} kg m s⁻¹. Bereken de kinetische energie.`, antw: E, dim: 'E', sig, eenheid: H.kies(['J', 'eV']),
          uitleg: H.uitw([`<i>p</i> = ${sci(pv, 2)} kg m s⁻¹`, MG[d]], '<i>E</i><sub>k</sub>', [`<i>E</i><sub>k</sub> = <i>p</i>²/(2<i>m</i>) = (${sci(pv, 2)})² / (2 × ${MTXT[d]}) = ${sci(E, 3)} J = ${sci(E / EL, 3)} eV`]),
          valk: [[pv * pv / m, 'Vergeet de 2 in de noemer niet.'], [pv / (2 * m), 'Kwadrateer de impuls.']] }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Interferentie van één deeltje, Ψ en Ψ², oppervlakte 1, waarnemen, onbepaaldheid in kern en atoom, waarom een deeltje nooit stilstaat.',
    items: [
    { id: 'u01', type: 'twee', v: 'Elektronen gaan één voor één door een dubbelspleet. Toch ontstaat er op het scherm een interferentiepatroon.<br><b>Hoe kan dat?</b>', o1: ['Elk elektron gaat als golf door beide spleten tegelijk', 'De elektronen botsen achter de spleten op elkaar', 'Het scherm maakt het patroon'], a1: 0,
      o2: ['Het elektron verspreidt zich als waarschijnlijkheidsgolf en interfereert met zichzelf', 'Twee opeenvolgende elektronen interfereren met elkaar als waarschijnlijkheidsgolven', 'De elektronen worden door de rand van de spleet afgebogen naar vaste plaatsen op het scherm', 'Het patroon ontstaat alleen als er veel elektronen tegelijk gaan'], a2: 0,
      fb1: [null, 'Ze gaan één voor één: er is niets om tegen te botsen.', 'Het scherm registreert alleen waar elektronen aankomen.'], fb2: [null, 'Ook als er steeds maar één elektron onderweg is, ontstaat het patroon.', 'Dan zou er geen patroon met maxima en minima ontstaan.', 'Het patroon ontstaat ook één voor één.'],
      uitleg: 'Een elektron verspreidt zich als een waarschijnlijkheidsgolf en gaat zo door beide spleten tegelijk. Achter de spleten interfereert het met zichzelf. Elk elektron komt op één plek aan; samen vormen ze het patroon.' },
    { id: 'u02', type: 'twee', v: 'Een golffunctie Ψ heeft op een plaats een negatieve waarde.<br><b>Is de kans om het deeltje daar aan te treffen dan negatief?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De waarschijnlijkheid is Ψ², en een kwadraat is nooit negatief', 'Negatieve waarden betekenen dat het deeltje daar nooit is', 'De kans is gelijk aan Ψ', 'Een negatieve Ψ betekent dat het deeltje de andere kant op beweegt'], a2: 0,
      fb1: [null, 'Een kans kan niet negatief zijn.'], fb2: [null, 'Het deeltje is er niet als Ψ = 0, niet als Ψ negatief is.', 'De kans is Ψ², niet Ψ.', 'Het teken van Ψ zegt niets over de bewegingsrichting.'],
      uitleg: 'De waarschijnlijkheidsverdeling is Ψ². Een kwadraat is nooit negatief: waar Ψ een dal heeft, heeft Ψ² een top.' },
    { id: 'u03', type: 'twee', v: 'Een deeltje zit opgesloten tussen twee wanden. Je maakt de ruimte twee keer zo klein.<br><b>Wat gebeurt er met de top van de waarschijnlijkheidsverdeling?</b>', o1: ['De top wordt hoger (en de verdeling smaller)', 'De top wordt lager (en de verdeling breder)', 'De top blijft even hoog'], a1: 0,
      o2: ['De oppervlakte onder de grafiek blijft 1, dus bij een smallere verdeling moet de top hoger worden', 'Een kleinere ruimte geeft een kleinere kans om het deeltje aan te treffen, dus een lagere top', 'De oppervlakte onder de grafiek wordt twee keer zo klein, dus de top wordt ook twee keer zo laag', 'De kans hangt niet af van de ruimte'], a2: 0,
      fb1: [null, 'De totale kans blijft 1.', 'De oppervlakte blijft 1 bij een smallere verdeling.'], fb2: [null, 'Het deeltje zit nog steeds ergens in de ruimte: totale kans 1.', 'De oppervlakte is altijd 1.', 'De verdeling wordt wel smaller.'],
      uitleg: 'De oppervlakte onder de waarschijnlijkheidsverdeling is altijd 1. Is de ruimte half zo groot, dan wordt de verdeling smaller en de top hoger.' },
    { id: 'u04', type: 'twee', v: 'Een atoom in een molecuul trilt in het model als een massa-veersysteem.<br><b>Kan het atoom volgens de quantummechanica helemaal stilstaan?</b>', o1: ['Nee', 'Ja, bij het absolute nulpunt'], a1: 0,
      o2: ['Het atoom zit in een beperkte ruimte (Δ<i>x</i> klein), dus Δ<i>v</i> kan niet nul zijn', 'Een stilstaand atoom heeft een oneindig grote golflengte, en dat kan niet', 'Atomen trillen altijd met dezelfde snelheid', 'Bij lage temperatuur valt het atoom in de kern'], a2: 0,
      fb1: [null, 'Ook dan geldt de onbepaaldheidsrelatie.'], fb2: [null, 'Het argument uit het boek gaat via de onbepaaldheidsrelatie.', 'De snelheid hangt af van de energie.', 'Dat gebeurt niet.'],
      uitleg: 'Het atoom is opgesloten in een beperkte ruimte. Volgens Δ<i>x</i> · <i>m</i>Δ<i>v</i> ≥ <i>h</i>/(4π) is Δ<i>v</i> dan niet nul. Het atoom kan nooit stilstaan en heeft altijd een minimale kinetische energie.' },
    { id: 'u05', type: 'twee', v: 'Een proton zit opgesloten in een kern. Je vergelijkt een kleine boor-8-kern met een grotere aluminium-27-kern.<br><b>In welke kern is de minimale onbepaaldheid in de snelheid van het proton het grootst?</b>', o1: ['In de boor-8-kern', 'In de aluminium-27-kern', 'Die is in beide gelijk'], a1: 0,
      o2: ['Een kleinere kern geeft een kleinere Δ<i>x</i> en dus een grotere Δ<i>v</i>', 'Een grotere kern heeft meer protonen en dus een grotere Δ<i>v</i>', 'Δ<i>v</i> hangt alleen af van de massa van het proton', 'Een grotere Δ<i>x</i> geeft een grotere Δ<i>v</i>'], a2: 0,
      fb1: [null, 'In een grotere kern is Δ<i>x</i> groter, dus Δ<i>v</i> kleiner.', 'Δ<i>x</i> verschilt per kern.'], fb2: [null, 'Het aantal protonen staat niet in de onbepaaldheidsrelatie.', 'Ook Δ<i>x</i> staat in de relatie.', 'Het is andersom: Δ<i>x</i> en Δ<i>v</i> zijn omgekeerd evenredig.'],
      uitleg: 'Δ<i>x</i> · <i>m</i>Δ<i>v</i> ≥ <i>h</i>/(4π): hoe kleiner de ruimte (Δ<i>x</i>), hoe groter de minimale Δ<i>v</i>. De boor-8-kern is kleiner, dus daar is Δ<i>v</i> het grootst.' },
    { id: 'u06', type: 'twee', v: 'Een golffunctie Ψ snijdt op een plaats de <i>x</i>-as.<br><b>Wat betekent dat voor het deeltje?</b>', o1: ['Daar kan het deeltje niet worden aangetroffen', 'Daar is de kans om het deeltje te vinden het grootst', 'Daar staat het deeltje stil'], a1: 0,
      o2: ['Waar Ψ = 0 is ook Ψ² = 0', 'Op de as is de amplitude maximaal', 'Op de as is de snelheid nul', 'De as geeft de plaats van de kern aan'], a2: 0,
      fb1: [null, 'De kans is het grootst bij een top of een dal van Ψ.', 'Ψ zegt niets over de snelheid op die plaats.'], fb2: [null, 'De amplitude is daar juist nul.', 'Ψ zegt niets over de snelheid op die plaats.', 'De as is de plaats-as.'],
      uitleg: 'De waarschijnlijkheid is Ψ². Waar Ψ = 0 is ook Ψ² = 0: daar kan het deeltje niet worden aangetroffen (destructieve interferentie van de debrogliegolven).' },
    { id: 'u07', type: 'twee', v: 'Je bekijkt de waarschijnlijkheidsverdeling van de kinetische energie van β-deeltjes bij het verval van een kern.<br><b>Wat stelt de oppervlakte onder de grafiek voor?</b>', o1: ['De totale kans: alle β-deeltjes samen, dus 1', 'De gemiddelde energie van een β-deeltje', 'De maximale energie van een β-deeltje'], a1: 0,
      o2: ['Elk β-deeltje heeft een energie ergens in de verdeling; opgeteld is de kans 100%', 'De oppervlakte is energie maal aantal, dus de totale energie van alle β-deeltjes', 'De oppervlakte reikt tot de maximale energie, dus het is de energie van het verval', 'De oppervlakte is altijd 0'], a2: 0,
      fb1: [null, 'De gemiddelde energie lees je niet af als oppervlakte.', 'De maximale energie lees je af op de energie-as.'], fb2: [null, 'In een waarschijnlijkheidsverdeling is de oppervlakte een kans.', 'Dat is een plaats op de as, geen oppervlakte.', 'Er zijn wel β-deeltjes.'],
      uitleg: 'De oppervlakte onder een waarschijnlijkheidsverdeling is de optelsom van alle kansen. Elk β-deeltje heeft een energie ergens in de verdeling: samen is dat 1.' },
    { id: 'u08', type: 'twee', v: 'Een gepulste laser zendt pakketjes fotonen uit met een heel korte pulsduur. De onbepaaldheid in plaats Δ<i>x</i> van een foton is de lengte van het pakketje.<br><b>Hebben de fotonen in het pakketje allemaal dezelfde golflengte?</b>', o1: ['Nee, ze hebben verschillende golflengtes', 'Ja, een laser geeft één golflengte'], a1: 0,
      o2: ['Een kleine Δ<i>x</i> betekent een onbepaaldheid in de impuls en dus in de golflengte', 'Korte pulsen hebben altijd een grotere golflengte, en die is voor alle fotonen gelijk', 'De spiegels in de laser laten één golflengte door, dus alle fotonen zijn precies gelijk', 'De fotonen botsen in het pakketje op elkaar'], a2: 0,
      fb1: [null, 'Bij een heel kort pakketje geldt dat niet meer: de golflengte is onbepaald.'], fb2: [null, 'Het gaat om een spreiding, niet om een verschuiving.', 'De oorzaak is de onbepaaldheidsrelatie.', 'Fotonen botsen niet op elkaar.'],
      uitleg: 'Een klein Δ<i>x</i> betekent volgens Heisenberg een grote onbepaaldheid in de impuls <i>p</i> = <i>h</i>/λ. De fotonen in het pakketje hebben dus verschillende golflengtes (figuur I bij opgave 44).' },
    { id: 'u09', type: 'twee', v: 'Een stofdeeltje van 1 µg ligt op een tafel.<br><b>Merk je iets van de onbepaaldheid in zijn snelheid?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Door de grote massa is de minimale Δ<i>v</i> = <i>h</i>/(4π<i>m</i>Δ<i>x</i>) onmeetbaar klein', 'Voor gewone voorwerpen geldt de onbepaaldheidsrelatie niet', 'Het stofdeeltje staat helemaal stil', 'De onbepaaldheid is groot, maar je ziet het niet met je ogen'], a2: 0,
      fb1: [null, 'Reken het maar uit: zelfs bij Δ<i>x</i> = 1 nm is Δ<i>v</i> ongeveer 10⁻¹⁷ m s⁻¹.'], fb2: [null, 'De relatie geldt wel, maar het effect is verwaarloosbaar.', 'Helemaal stilstaan kan volgens de relatie niet.', 'De onbepaaldheid is juist heel klein.'],
      uitleg: 'Δ<i>v</i> ≥ <i>h</i>/(4π<i>m</i>Δ<i>x</i>). Doordat <i>h</i> zo klein is en de massa (relatief) groot, is Δ<i>v</i> onmeetbaar klein. Alleen bij quantumdeeltjes merk je er iets van.' },
    { id: 'u10', v: 'Bij een dubbelspleet met elektronen meet een detector door welke spleet elk elektron gaat. Wat zie je dan op het scherm?', o: ['Geen interferentiepatroon meer, maar twee strepen', 'Een scherper interferentiepatroon', 'Een interferentiepatroon met twee keer zoveel strepen', 'Helemaal niets'], a: 0, fb: [null, 'Het patroon verdwijnt juist.', 'Het patroon verdwijnt.', 'De elektronen komen nog steeds aan.'], uitleg: 'Door het waarnemen gedraagt het elektron zich als deeltje en gaat het recht door één van de spleten. Het interferentiepatroon verdwijnt.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Onbepaaldheid in kern en atoom, impuls uit de energie, pulsduur van een laser, minimale kinetische energie.',
    templates: [
    { id: 'g-kern', titel: 'Proton in een atoomkern', steun: ['b-kern', 'b-heis-v'], gen(H) {
        const kk = H.kies(KERNEN.slice(1)), R = 1.25 * Math.cbrt(kk[1]) * 1e-15, dv = HP / (4 * Math.PI * MP * R), sig = 2;
        return { tekst: `De straal van een kern is <i>R</i> = 1,25 · <i>A</i><sup>1/3</sup> fm. Een proton kan in de kern vrij bewegen, maar de kern niet verlaten; neem voor de onbepaaldheid in de plaats Δ<i>x</i> de straal van de kern. ${HEIS}<br>Bereken de minimale onbepaaldheid in de snelheid van een proton in een ${kk[0]}-kern.`, antw: dv, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
          uitleg: H.uitw([`<i>A</i> = ${kk[1]}`, MG.proton], 'Δ<i>v</i><sub>min</sub>', [`<i>R</i> = 1,25 × ${kk[1]}<sup>1/3</sup> = ${k(R * 1e15, 2)} fm = ${sci(R, 3)} m = Δ<i>x</i>`, `Δ<i>v</i> ≥ <i>h</i>/(4π<i>m</i>Δ<i>x</i>) = 6,626·10⁻³⁴ / (4π × 1,673·10⁻²⁷ × ${sci(R, 3)}) = ${sci(dv, 3)} m s⁻¹`]),
          valk: [[HP / (4 * Math.PI * MP * 1.25e-15 * kk[1] / 3), 'Neem de derdemachtswortel van <i>A</i>.'], [HP / (MP * R), 'Vergeet de 4π niet.']] }; } },
    { id: 'g-waterstof', titel: 'Elektron in een waterstofatoom', steun: ['b-heis-v'], gen(H) {
        const wat = H.kies(['diameter', 'straal']), dx = wat === 'diameter' ? 2 * A0 : A0, dv = HP / (4 * Math.PI * ME * dx), sig = 3;
        return { tekst: `Een elektron is in de grondtoestand van het waterstofatoom. Neem aan dat de onbepaaldheid in de plaats gelijk is aan de ${wat} van het atoom. De straal van het waterstofatoom (volgens Bohr) staat in BiNaS tabel 7A. ${HEIS}<br>Bereken de minimale onbepaaldheid in de snelheid van het elektron.`, antw: dv, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
          uitleg: H.uitw(['<i>a</i>₀ = 5,292·10⁻¹¹ m (BiNaS 7A)', MG.elektron], 'Δ<i>v</i><sub>min</sub>', [`Δ<i>x</i> = ${wat === 'diameter' ? '2 × 5,292·10⁻¹¹ = 1,058·10⁻¹⁰' : '5,292·10⁻¹¹'} m`, `Δ<i>v</i> ≥ <i>h</i>/(4π<i>m</i>Δ<i>x</i>) = 6,626·10⁻³⁴ / (4π × 9,109·10⁻³¹ × ${sci(dx, 4)}) = ${sci(dv, 3)} m s⁻¹`]),
          valk: [[HP / (4 * Math.PI * ME * (wat === 'diameter' ? A0 : 2 * A0)), wat === 'diameter' ? 'De diameter is twee keer de straal.' : 'Gebruik de straal, niet de diameter.'], [HP / (ME * dx), 'Vergeet de 4π niet.']] }; } },
    { id: 'g-p-eV', titel: 'Impuls van een elektron uit de energie', steun: ['b-Ek-p'], gen(H) {
        const E = H.n(5.0, 900, 2), EJ = E.v * EL, p = Math.sqrt(2 * ME * EJ), sig = 2;
        return { tekst: `Voor de kinetische energie en de impuls van een deeltje geldt <i>E</i><sub>k</sub> = <i>p</i>²/(2<i>m</i>).<br>Bereken de impuls van een elektron met een kinetische energie van ${E.t} eV.`, antw: p, dim: 'p', sig, eenheid: 'kg m s⁻¹',
          uitleg: H.uitw([`<i>E</i><sub>k</sub> = ${E.t} × 1,602·10⁻¹⁹ = ${sci(EJ, 3)} J`, MG.elektron], '<i>p</i>', [`<i>p</i>² = 2<i>mE</i><sub>k</sub> = 2 × 9,109·10⁻³¹ × ${sci(EJ, 3)} = ${sci(p * p, 3)}`, `<i>p</i> = √${sci(p * p, 3)} = ${sci(p, 3)} kg m s⁻¹`]),
          valk: [[2 * ME * EJ, 'Neem de wortel.'], [Math.sqrt(2 * ME * E.v), 'Reken eV om naar joule.'], [Math.sqrt(ME * EJ), 'Vergeet de factor 2 niet.']] }; } },
    { id: 'g-lam-p', titel: 'Debrogliegolflengte via de impuls', steun: ['b-p', 'b-Ek-p'], gen(H) {
        const d = H.kies(['elektron', 'neutron']), m = DEELTJE[d], E = d === 'elektron' ? H.n(10, 500, 2) : H.n(0.010, 0.50, 2), EJ = E.v * EL, p = Math.sqrt(2 * m * EJ), l = HP / p, sig = 2;
        return { tekst: `Voor een deeltje geldt <i>p</i> = <i>h</i>/λ en <i>E</i><sub>k</sub> = <i>p</i>²/(2<i>m</i>).<br>Bereken de debrogliegolflengte van een ${d} met een kinetische energie van ${E.t} eV.`, antw: l, dim: 'L', sig, eenheid: H.kies(['nm', 'pm']),
          uitleg: H.uitw([`<i>E</i><sub>k</sub> = ${sci(EJ, 3)} J`, MG[d]], 'λ', [`<i>p</i> = √(2<i>mE</i><sub>k</sub>) = ${sci(p, 3)} kg m s⁻¹`, `λ = <i>h</i>/<i>p</i> = 6,626·10⁻³⁴ / ${sci(p, 3)} = ${sci(l, 3)} m`]),
          valk: [[HP / Math.sqrt(2 * m * E.v), 'Reken eV om naar joule.']] }; } },
    { id: 'g-puls', titel: 'Kortste pulsduur van een laserpuls', steun: ['b-heis-x'], gen(H) {
        const l1 = H.int(76, 80) * 10, l2 = l1 + H.int(6, 12) * 10, E1 = HP * C / (l1 * 1e-9), E2 = HP * C / (l2 * 1e-9), dE = E1 - E2, dt = HP / (4 * Math.PI * dE), sig = 2;
        return { tekst: `Voor fotonen in een laserpuls geldt de tweede Heisenbergrelatie: Δ<i>E</i> · Δ<i>t</i> ≥ <i>h</i>/(4π). Daarin is Δ<i>E</i> de onbepaaldheid in de energie van een foton en Δ<i>t</i> de pulsduur. In een puls komen golflengtes voor van ${l1} nm tot ${l2} nm.<br>Bereken de kortste pulsduur die bij deze spreiding in golflengte mogelijk is. Neem voor Δ<i>E</i> het verschil tussen de grootste en de kleinste fotonenergie.`, antw: dt, dim: 't', sig, eenheid: 'fs',
          uitleg: H.uitw([`λ = ${l1} nm en ${l2} nm`, '<i>h</i> = 6,626·10⁻³⁴ J s, <i>c</i> = 2,998·10⁸ m s⁻¹'], 'Δ<i>t</i><sub>min</sub>', [`<i>E</i><sub>max</sub> = <i>hc</i>/λ<sub>min</sub> = ${sci(E1, 4)} J, <i>E</i><sub>min</sub> = ${sci(E2, 4)} J`, `Δ<i>E</i> = ${sci(dE, 3)} J`, `Δ<i>t</i> ≥ <i>h</i>/(4πΔ<i>E</i>) = 6,626·10⁻³⁴ / (4π × ${sci(dE, 3)}) = ${sci(dt, 3)} s`]),
          valk: [[HP / dE, 'Vergeet de 4π niet.'], [HP / (4 * Math.PI * E1), 'Gebruik het verschil in energie, niet de energie van één foton.']] }; } },
    /* VWO-EXTRA */
    { id: 'g-vergelijk', titel: 'Elektron en proton in dezelfde ruimte', steun: ['b-heis-v'], gen(H) {
        const dx = H.n(0.10, 1.0, 2), r = MP / ME, sig = 3;
        return { tekst: `Een elektron en een proton zitten allebei opgesloten in een ruimte met Δ<i>x</i> = ${dx.t} nm. ${HEIS}<br>Bereken hoeveel keer zo groot de minimale onbepaaldheid in de snelheid van het elektron is als die van het proton. Gebruik BiNaS tabel 7B.`, antw: r, dim: '-', sig,
          uitleg: H.uitw([MG.elektron, MG.proton, `Δ<i>x</i> = ${dx.t} nm (voor beide gelijk)`], 'Δ<i>v</i><sub>e</sub>/Δ<i>v</i><sub>p</sub>', ['Δ<i>v</i> = <i>h</i>/(4π<i>m</i>Δ<i>x</i>): bij gelijke Δ<i>x</i> is Δ<i>v</i> omgekeerd evenredig met <i>m</i>', `Δ<i>v</i><sub>e</sub>/Δ<i>v</i><sub>p</sub> = <i>m</i><sub>p</sub>/<i>m</i><sub>e</sub> = 1,673·10⁻²⁷ / 9,109·10⁻³¹ = ${H.f(r, 4)}`]),
          valk: [[1 / r, 'Het elektron is lichter en heeft dus de grootste Δ<i>v</i>.']] }; } },
    { id: 'g-nulpunt', titel: 'Minimale kinetische energie van een opgesloten elektron', steun: ['b-heis-v'], gen(H) {
        const dx = H.n(0.10, 2.0, 2), dv = HP / (4 * Math.PI * ME * dx.v * 1e-9), E = 0.5 * ME * dv * dv, sig = 2;
        return { tekst: `Een elektron zit opgesloten in een ruimte met Δ<i>x</i> = ${dx.t} nm. ${HEIS} Omdat de onbepaaldheid in de snelheid niet nul is, heeft het elektron altijd een minimale kinetische energie. Schat die door voor de snelheid Δ<i>v</i><sub>min</sub> te nemen.<br>Bereken deze minimale kinetische energie in eV.`, antw: E, dim: 'E', sig, eenheid: 'eV',
          uitleg: H.uitw([`Δ<i>x</i> = ${sci(dx.v * 1e-9, 2)} m`, MG.elektron], '<i>E</i><sub>k,min</sub>', [`Δ<i>v</i> = <i>h</i>/(4π<i>m</i>Δ<i>x</i>) = ${sci(dv, 3)} m s⁻¹`, `<i>E</i><sub>k</sub> = ½<i>m</i>(Δ<i>v</i>)² = ½ × 9,109·10⁻³¹ × (${sci(dv, 3)})² = ${sci(E, 3)} J = ${sci(E / EL, 3)} eV`]),
          valk: [[ME * dv * dv, 'Vergeet de ½ niet.'], [0.5 * ME * dv * dv * EL, 'Deel door 1,602·10⁻¹⁹ om naar eV te gaan.']] }; } },
    { id: 'g-stof', titel: 'Onbepaaldheid bij een stofdeeltje', steun: ['b-heis-v'], gen(H) {
        const m = H.n(1.0, 9.0, 2), e = H.int(-15, -12), mm = m.v * 10 ** e, dx = H.n(0.10, 5.0, 2), dv = HP / (4 * Math.PI * mm * dx.v * 1e-6), sig = 2;
        return { tekst: `Onder een microscoop bepaal je de plaats van een stofdeeltje met een massa van ${sci(mm, 2)} kg tot op ${dx.t} µm nauwkeurig. ${HEIS}<br>Bereken de minimale onbepaaldheid in de snelheid van het stofdeeltje.`, antw: dv, dim: 'v', sig, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`<i>m</i> = ${sci(mm, 2)} kg`, `Δ<i>x</i> = ${sci(dx.v * 1e-6, 2)} m`], 'Δ<i>v</i><sub>min</sub>', [`Δ<i>v</i> ≥ <i>h</i>/(4π<i>m</i>Δ<i>x</i>) = 6,626·10⁻³⁴ / (4π × ${sci(mm, 2)} × ${sci(dx.v * 1e-6, 2)}) = ${sci(dv, 3)} m s⁻¹`, '(Onmeetbaar klein: bij zulke voorwerpen merk je niets van de onbepaaldheid.)']),
          valk: [[HP / (4 * Math.PI * mm * dx.v), 'Reken µm om naar m.'], [HP / (mm * dx.v * 1e-6), 'Vergeet de 4π niet.']] }; } }
    /* /VWO-EXTRA */
  ]}
  ]
});
})();
