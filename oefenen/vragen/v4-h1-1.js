/* Individueel oefenen – VWO 4 · H1 Beweging · §1.1 Plaats en snelheid
   Bron: Polaris natuurkunde vwo 4, blz. 8–9 (opgaven 1–8). Opbouw: zie oefenen/HANDLEIDING.md.
   Dit bestand definieert ook window.V4H1 (diagrammen met negatieve waarden, raaklijnen, oppervlakten,
   panelen A–D): laad het als eerste van V4 H1. */
window.OEFENSETS = window.OEFENSETS || {};
window.V4H1 = (function () {
  const G = 9.81;
  const KL = ['#d6336c', '#1c7ed6', '#7048e8', '#e8590c'];
  let nr = 0;
  /* punten van een functie f op [a, b] */
  function kromme(f, a, b, n) { n = n || 120; const p = []; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; p.push([x, f(x)]); } return p; }
  /* stuksgewijs lineair: knopen [[x, y], …] → functie */
  function lin(kn) { return x => { if (x <= kn[0][0]) return kn[0][1]; for (let i = 1; i < kn.length; i++) if (x <= kn[i][0]) { const [x1, y1] = kn[i - 1], [x2, y2] = kn[i]; return y1 + (y2 - y1) * (x - x1) / (x2 - x1); } return kn[kn.length - 1][1]; }; }
  /* raaklijn aan f in t0, zo lang mogelijk binnen het kader {x:[a,b], y:[c,d]} → {v (helling), seg:[[x1,y1],[x2,y2]]} */
  function raak(f, t0, kader) {
    const h = 1e-5 * (kader.x[1] - kader.x[0]), v = (f(t0 + h) - f(t0 - h)) / (2 * h), y0 = f(t0);
    const lijn = x => y0 + v * (x - t0);
    const grens = richting => { let x = richting < 0 ? kader.x[0] : kader.x[1]; let y = lijn(x);
      if (y > kader.y[1] || y < kader.y[0]) { const yy = y > kader.y[1] ? kader.y[1] : kader.y[0]; x = t0 + (yy - y0) / v; y = yy; } return [x, y]; };
    return { v, seg: [grens(-1), grens(1)] };
  }
  /* algemeen diagram, ook met negatieve y-waarden.
     o = { x:{min,max,stap,elke,lab}, y:{min,max,stap,elke,lab}, lijnen:[pts | {p, kl, naam, dik, streep}],
           vul:[{p, kl}] (oppervlakte tussen grafiek en t-as), raak:[[x1,y1],[x2,y2]] of lijst daarvan,
           punten:[[x, y, 'A']], tekst:[[x, y, 'tekst', kleur, anker]], w, h } */
  function diagram(o) {
    const W = o.w || 520, Hh = o.h || 340, L = 62, B = Hh - 48, T = 20, R = W - 20, id = 'v4h1c' + (++nr);
    const xa = o.x.min || 0, ya = o.y.min || 0;
    const X = x => L + (x - xa) / (o.x.max - xa) * (R - L), Y = y => B - (y - ya) / (o.y.max - ya) * (B - T);
    const lab = v => String(Math.round(v * 1000) / 1000).replace('.', ',').replace('-', '−');
    const nx = Math.round((o.x.max - xa) / o.x.stap), ny = Math.round((o.y.max - ya) / o.y.stap), ex = o.x.elke || 5, ey = o.y.elke || 5;
    const hoofd = (v, st, e) => { const k = Math.round(v / st); return ((k % e) + e) % e === 0; };
    let g = '';
    for (let i = 0; i <= ny; i++) { const v = ya + i * o.y.stap, y = Y(v), h = hoofd(v, o.y.stap, ey); g += `<line x1="${L}" x2="${R}" y1="${y}" y2="${y}" stroke="${h ? '#b8c2cf' : '#e6eaf0'}"/>`; if (h) g += `<text x="${L - 8}" y="${y + 4}" font-size="12" text-anchor="end">${lab(v)}</text>`; }
    for (let i = 0; i <= nx; i++) { const v = xa + i * o.x.stap, x = X(v), h = hoofd(v, o.x.stap, ex); g += `<line y1="${T}" y2="${B}" x1="${x}" x2="${x}" stroke="${h ? '#b8c2cf' : '#e6eaf0'}"/>`; if (h) g += `<text x="${x}" y="${B + 18}" font-size="12" text-anchor="middle">${lab(v)}</text>`; }
    const y0 = Y(Math.max(ya, 0));
    (o.vul || []).forEach(v => { const p = v.p; g += `<polygon clip-path="url(#${id})" points="${X(p[0][0])},${Y(0)} ${p.map(q => X(q[0]) + ',' + Y(q[1])).join(' ')} ${X(p[p.length - 1][0])},${Y(0)}" fill="${v.kl || '#f08c00'}" opacity=".3"/>`; });
    const lijnen = (o.lijnen || []).map((l, i) => Array.isArray(l) ? { p: l, kl: KL[i % 4] } : Object.assign({ kl: KL[i % 4] }, l));
    lijnen.forEach(l => g += `<polyline clip-path="url(#${id})" points="${l.p.map(q => X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1)).join(' ')}" fill="none" stroke="${l.kl}" stroke-width="${l.dik || 2.5}"${l.streep ? ' stroke-dasharray="6 4"' : ''}/>`);
    const raken = o.raak ? (Array.isArray(o.raak[0][0]) ? o.raak : [o.raak]) : [];
    raken.forEach(r => g += `<line clip-path="url(#${id})" x1="${X(r[0][0])}" y1="${Y(r[0][1])}" x2="${X(r[1][0])}" y2="${Y(r[1][1])}" stroke="#2b8a3e" stroke-width="2" stroke-dasharray="7 4"/>`);
    (o.punten || []).forEach(p => { g += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4.5" fill="#1c1c1c"/>`; if (p[2]) g += `<text x="${X(p[0]) + 7}" y="${Y(p[1]) - 7}" font-size="15" font-weight="bold">${p[2]}</text>`; });
    (o.tekst || []).forEach(t => g += `<text x="${X(t[0])}" y="${Y(t[1])}" font-size="13" fill="${t[3] || '#333'}" text-anchor="${t[4] || 'start'}">${t[2]}</text>`);
    const leg = lijnen.filter(l => l.naam);
    leg.forEach((l, i) => g += `<line x1="${R - 120}" x2="${R - 96}" y1="${T + 14 + i * 18}" y2="${T + 14 + i * 18}" stroke="${l.kl}" stroke-width="3"/><text x="${R - 90}" y="${T + 18 + i * 18}" font-size="13">${l.naam}</text>`);
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}"><defs><clipPath id="${id}"><rect x="${L}" y="${T}" width="${R - L}" height="${B - T}"/></clipPath></defs>${g}<line x1="${L}" x2="${R}" y1="${y0}" y2="${y0}" stroke="#333"/><line x1="${L}" x2="${L}" y1="${T}" y2="${B}" stroke="#333"/><text x="${L + 6}" y="${T + 12}" font-size="13" font-style="italic">${o.y.lab}</text><text x="${R}" y="${y0 - 6}" font-size="13" font-style="italic" text-anchor="end">${o.x.lab}</text></svg>`;
  }
  /* vier kleine diagrammen A–D naast elkaar */
  function panelen(lijst) { return `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">${lijst.map(([naam, svg]) => `<div><div style="font-weight:bold;margin:2px 6px">${naam}</div>${svg}</div>`).join('')}</div>`; }
  /* klein diagram zonder getallen (vormen herkennen) */
  function schets(pts, ylab, xlab, ymin, ymax, tmax) {
    return diagram({ w: 300, h: 210, x: { max: tmax || 10, stap: 1, elke: 100, lab: xlab || 't' }, y: { min: ymin || 0, max: ymax || 10, stap: 1, elke: 100, lab: ylab }, lijnen: [pts] }).replace(/<text[^>]*text-anchor="(end|middle)">[^<]*<\/text>/g, m => /font-style/.test(m) ? m : '');
  }
  /* bewegingsvormen voor schetsen: (x,t) en (v,t) met t van 0 tot 10 */
  const VORM = {
    stil: { naam: 'stilstaan', x: t => 5, v: t => 0 },
    eenparig: { naam: 'eenparig (constante snelheid)', x: t => 0.9 * t, v: t => 6 },
    versneld: { naam: 'eenparig versneld', x: t => 0.09 * t * t, v: t => 0.85 * t },
    vertraagd: { naam: 'eenparig vertraagd', x: t => 1.8 * t - 0.09 * t * t, v: t => 9 - 0.85 * t },
    terug: { naam: 'eenparig, naar achteren', x: t => 9 - 0.8 * t, v: t => -6 }
  };
  return { G, KL, kromme, lin, raak, diagram, panelen, schets, VORM };
})();

(function () {
const V = window.V4H1;
const xt = (o) => V.diagram(Object.assign({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 10, stap: 0.5, elke: 2, lab: 'x (m)' } }, o));

window.OEFENSETS['v4h1-1'] = {
  titel: '§1.1 Plaats en snelheid',
  boek: 'Polaris vwo 4, §1.1 (blz. 8–9)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Plaats, verplaatsing, gemiddelde snelheid, snelheid op een tijdstip, (x,t)- en (v,t)-diagrammen en soorten bewegingen.',
    items: [
    { id: 't01', v: 'Welk symbool gebruik je voor de verplaatsing?', o: ['Δ<i>x</i>', '<i>x</i>', '<i>v</i>', 'Δ<i>t</i>'], a: 0, fb: [null, '<i>x</i> is de plaats, niet de verplaatsing.', '<i>v</i> is de snelheid.', 'Δ<i>t</i> is een tijdsverschil.'], uitleg: 'De verplaatsing is de kortste afstand van plaats <i>x</i>₁ naar plaats <i>x</i>₂: Δ<i>x</i>.' },
    { id: 't02', v: 'Wat betekent het symbool Δ (de Griekse letter delta)?', o: ['Het verschil of de verandering van een grootheid', 'Een heel kleine waarde van een grootheid, bijna gelijk aan 0', 'De gemiddelde waarde van een grootheid', 'De beginwaarde'], a: 0, uitleg: 'Δ betekent ‘verschil’: Δ<i>x</i> = <i>x</i>₂ − <i>x</i>₁, Δ<i>t</i> = <i>t</i>₂ − <i>t</i>₁.' },
    { id: 't03', v: 'Hoe heet de snelheid die de snelheidsmeter van een scooter op een bepaald moment aanwijst?', o: ['De snelheid op een tijdstip', 'De gemiddelde snelheid', 'De verplaatsing', 'De versnelling'], a: 0, uitleg: 'De snelheidsmeter geeft op elk moment de <b>snelheid op een tijdstip</b>.' },
    { id: 't04', v: 'Hoe bepaal je de gemiddelde snelheid?', o: ['Je deelt de totale verplaatsing door de tijd die je erover doet', 'Je telt de beginsnelheid en de eindsnelheid bij elkaar op', 'Je leest de snelheidsmeter af', 'Je vermenigvuldigt de totale verplaatsing met de tijd die je erover doet'], a: 0, fb: [null, 'Dat (gedeeld door 2) werkt alleen bij een eenparig versnelde beweging (§1.2).', 'Dat geeft de snelheid op één tijdstip.', 'Dan krijg je geen snelheid.'], uitleg: 'Gemiddelde snelheid = totale verplaatsing / tijdsduur.' },
    { id: 't05', v: 'Wanneer is de gemiddelde snelheid gelijk aan de snelheid op een tijdstip?', o: ['Als je steeds even hard gaat', 'Altijd', 'Alleen bij een versnelde beweging', 'Alleen aan het begin van de beweging'], a: 0, uitleg: 'Alleen bij een constante snelheid is de gemiddelde snelheid gelijk aan de snelheid op elk tijdstip.' },
    { id: 't06', v: 'Wat zet je uit in een plaats-tijddiagram?', o: ['De plaats <i>x</i> tegen de tijd <i>t</i>', 'De snelheid <i>v</i> tegen de tijd <i>t</i>', 'De tijd <i>t</i> tegen de plaats <i>x</i>', 'De snelheid <i>v</i> tegen de plaats <i>x</i>'], a: 0, uitleg: 'Een plaats-tijddiagram of (<i>x</i>,<i>t</i>)-diagram: <i>x</i> verticaal, <i>t</i> horizontaal.' },
    { id: 't07', v: 'Hoe heet een diagram waarin de snelheid tegen de tijd is uitgezet?', o: ['Een (<i>v</i>,<i>t</i>)-diagram of snelheid-tijddiagram', 'Een (<i>x</i>,<i>t</i>)-diagram of plaats-tijddiagram', 'Een (<i>t</i>,<i>v</i>)-diagram', 'Een (<i>a</i>,<i>t</i>)-diagram of versnelling-tijddiagram'], a: 0, uitleg: 'Snelheid-tijddiagram = (<i>v</i>,<i>t</i>)-diagram.' },
    { id: 't08', v: 'Wat is een eenparig rechtlijnige beweging?', o: ['Een beweging waarbij de snelheid en de richting niet veranderen', 'Een beweging waarbij de snelheid elke seconde evenveel toeneemt', 'Elke beweging langs een rechte lijn', 'Een beweging waarbij alleen de richting gelijk blijft'], a: 0, fb: [null, 'Dat is eenparig versneld.', 'Ook de snelheid moet constant zijn.', 'Ook de snelheid moet constant zijn.'], uitleg: 'Eenparig = met constante snelheid; rechtlijnig = in een rechte lijn.' },
    { id: 't09', v: 'Hoe ziet de grafiek van een eenparig rechtlijnige beweging eruit in een (<i>v</i>,<i>t</i>)-diagram?', o: ['Een horizontale rechte lijn', 'Een schuine rechte lijn door de oorsprong', 'Een steeds steiler wordende lijn', 'Een verticale lijn'], a: 0, uitleg: 'De snelheid verandert niet, dus <i>v</i> is steeds even groot: een horizontale lijn (figuur 1.2a).' },
    { id: 't10', v: 'Hoe ziet de grafiek van een eenparig rechtlijnige beweging eruit in een (<i>x</i>,<i>t</i>)-diagram?', o: ['Een schuine rechte lijn', 'Een horizontale lijn', 'Een steeds steiler wordende lijn', 'Een steeds minder steil wordende lijn'], a: 0, fb: [null, 'Een horizontale lijn in een (<i>x</i>,<i>t</i>)-diagram betekent stilstaan.', 'Dat hoort bij versnellen.', 'Dat hoort bij vertragen.'], uitleg: 'Elke seconde wordt dezelfde afstand afgelegd: een schuine rechte lijn (figuur 1.2b).' },
    { id: 't11', v: 'Twee eenparige bewegingen staan in één (<i>x</i>,<i>t</i>)-diagram. Welke heeft de grootste snelheid?', o: ['De beweging met de steilste lijn', 'De beweging met de minst steile lijn', 'De lijn die het hoogst begint', 'De langste lijn'], a: 0, uitleg: 'Hoe groter de snelheid, hoe steiler de lijn in het (<i>x</i>,<i>t</i>)-diagram.' },
    { id: 't12', v: 'Wat is de versnelling?', o: ['De snelheidsverandering per seconde', 'De snelheid aan het eind van de beweging', 'De afstand die per seconde wordt afgelegd', 'De verandering van de plaats'], a: 0, fb: [null, 'Dat is de eindsnelheid.', 'Dat is de snelheid.', 'Dat is de verplaatsing.'], uitleg: 'De snelheidsverandering per seconde heet de versnelling.' },
    { id: 't13', v: 'Wat geldt bij een eenparig versnelde beweging?', o: ['De snelheid neemt elke seconde met dezelfde waarde toe', 'De snelheid is constant', 'De afstand neemt elke seconde met dezelfde waarde toe', 'De versnelling neemt elke seconde toe'], a: 0, uitleg: 'Eenparig versneld: elke seconde dezelfde snelheidstoename, dus een constante versnelling.' },
    { id: 't14', v: 'Hoe ziet de grafiek van een eenparig versnelde beweging eruit in een (<i>v</i>,<i>t</i>)-diagram?', o: ['Een schuine rechte lijn omhoog', 'Een horizontale lijn', 'Een steeds steiler wordende kromme', 'Een schuine rechte lijn omlaag'], a: 0, uitleg: 'De snelheid neemt elke seconde evenveel toe: een schuine rechte lijn. Hoe groter de versnelling, hoe steiler (figuur 1.3a).' },
    { id: 't15', v: 'Hoe ziet de grafiek van een eenparig versnelde beweging eruit in een (<i>x</i>,<i>t</i>)-diagram?', o: ['Een steeds steiler wordende lijn', 'Een schuine rechte lijn', 'Een steeds minder steil wordende lijn', 'Een horizontale lijn'], a: 0, uitleg: 'Elke volgende seconde wordt steeds meer afstand afgelegd: de lijn wordt steeds steiler (figuur 1.3b).' },
    { id: 't16', v: 'Hoe ziet de grafiek van een eenparig vertraagde beweging eruit in een (<i>v</i>,<i>t</i>)-diagram?', o: ['Een rechte lijn die schuin naar beneden loopt', 'Een steeds minder steil wordende kromme', 'Een horizontale lijn', 'Een rechte lijn die schuin omhoog loopt'], a: 0, uitleg: 'De snelheid neemt elke seconde met dezelfde waarde af (figuur 1.4a).' },
    { id: 't17', v: 'Hoe ziet de grafiek van een eenparig vertraagde beweging eruit in een (<i>x</i>,<i>t</i>)-diagram?', o: ['Een steeds minder steil wordende lijn', 'Een rechte lijn die schuin naar beneden loopt', 'Een steeds steiler wordende lijn', 'Een horizontale lijn'], a: 0, fb: [null, 'Dan zou het voorwerp met constante snelheid terug bewegen.', 'Dat hoort bij versnellen.', 'Dat is stilstaan.'], uitleg: 'Elke volgende seconde wordt steeds minder afstand afgelegd (figuur 1.4b).' },
    { id: 't18', v: 'Een bal beweegt omlaag. Welk teken hebben de verplaatsing en de snelheid?', o: ['Allebei negatief', 'Allebei positief', 'Verplaatsing positief, snelheid negatief', 'Verplaatsing negatief, snelheid positief'], a: 0, uitleg: 'Naar voren of omhoog: positief. Naar achteren of omlaag: verplaatsing én snelheid negatief.' },
    { id: 't19', v: 'Wat zegt het minteken in <i>v</i> = −3 m s⁻¹?', o: ['Dat het voorwerp naar achteren of omlaag beweegt', 'Dat het voorwerp vertraagt', 'Dat het voorwerp stilstaat', 'Dat de snelheid kleiner is dan 0 en dus niet bestaat'], a: 0, fb: [null, 'Vertragen gaat over de verandering van de snelheid, niet over het teken.', 'Bij stilstaan is <i>v</i> = 0.', 'Het teken geeft alleen de richting aan.'], uitleg: 'Het teken van de snelheid geeft de richting aan.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Aflezen uit (x,t)- en (v,t)-diagrammen: plaats, verplaatsing, tijdstip en snelheid.',
    templates: [
    { id: 'b-dx', titel: 'Verplaatsing aflezen uit een (x,t)-diagram', gen(H) {
        const kn = [[0, H.int(0, 8) / 2]]; for (let t = 2; t <= 10; t += 2) kn.push([t, H.int(0, 20) / 2]);
        let t1 = H.kies([0, 2, 4, 6]), t2 = t1 + H.kies([2, 4]); const x = V.lin(kn), dx = x(t2) - x(t1);
        if (Math.abs(dx) < 1) return this.gen(H);
        const fig = xt({ lijnen: [kn] });
        return { tekst: `Het (<i>x</i>,<i>t</i>)-diagram hoort bij een persoon die heen en weer loopt langs een rechte lijn.<br>Bepaal de verplaatsing Δ<i>x</i> tussen <i>t</i> = ${t1} s en <i>t</i> = ${t2} s. Let op het teken.`, fig, antw: dx, dim: 'L', sig: 2, eenheid: 'm',
          valk: [[-dx, 'Let op het teken: Δ<i>x</i> = <i>x</i>₂ − <i>x</i>₁ (eindplaats min beginplaats).'], [x(t2), 'Dat is de plaats op het eind, niet de verplaatsing.']],
          uitleg: H.uitw([`<i>t</i>₁ = ${t1} s, <i>t</i>₂ = ${t2} s`], 'Δ<i>x</i>', [`Aflezen: <i>x</i>₁ = ${H.f(x(t1), 2)} m en <i>x</i>₂ = ${H.f(x(t2), 2)} m`, `Δ<i>x</i> = <i>x</i>₂ − <i>x</i>₁ = ${H.f(x(t2), 2)} − ${H.f(x(t1), 2)} = ${H.f(dx, 2)} m`, dx < 0 ? '<span class="let">Negatief: de persoon is in die tijd naar achteren gelopen.</span>' : '']) }; } },
    { id: 'b-tegen', titel: 'Tijdstip waarop twee personen elkaar tegenkomen', gen(H) {
        const x0 = H.kies([40, 50, 60]), v1 = H.kies([1.0, 1.2, 1.5]), v2 = H.kies([2.5, 3.0, 3.5, 4.0]); const tm = x0 / (v1 + v2);
        const fig = V.diagram({ x: { max: 30, stap: 1, elke: 5, lab: 't (s)' }, y: { min: 0, max: 60, stap: 2, elke: 5, lab: 'x (m)' }, lijnen: [{ p: [[0, 0], [30, v1 * 30]], naam: 'voetganger' }, { p: [[0, x0], [30, x0 - v2 * 30]], naam: 'fietser' }] });
        return { tekst: `Een voetganger en een fietser bewegen over een brug naar elkaar toe. Het diagram geeft hun plaats.<br>Bepaal op welk tijdstip ze elkaar tegenkomen.`, fig, antw: tm, dim: 't', sig: 2, eenheid: 's', marge: 0.05,
          uitleg: H.uitw(['(<i>x</i>,<i>t</i>)-diagram van beide personen'], '<i>t</i> waarop ze elkaar tegenkomen', ['Ze komen elkaar tegen als ze op dezelfde plaats zijn: het snijpunt van de grafieken.', `Aflezen: <i>t</i> ≈ ${H.f(tm, 2)} s (op <i>x</i> ≈ ${H.f(v1 * tm, 2)} m)`, '<span class="let">Aflezen: je antwoord mag 5% afwijken.</span>']) }; } },
    { id: 'b-vt-af', titel: 'Snelheid aflezen uit een (v,t)-diagram', gen(H) {
        const kn = [[0, 0], [H.kies([2, 3, 4]), 0]]; kn[1][1] = H.int(8, 16); kn.push([H.kies([6, 7]), kn[1][1]]); kn.push([10, H.int(2, 8)]);
        const t = H.int(1, 19) / 2, v = V.lin(kn)(t); if (v < 1) return this.gen(H);
        const fig = V.diagram({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 18, stap: 1, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [kn] });
        return { tekst: `Het (<i>v</i>,<i>t</i>)-diagram hoort bij een hardloper.<br>Bepaal de snelheid op <i>t</i> = ${H.f(t, 2)} s.`, fig, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.05,
          uitleg: H.uitw([`<i>t</i> = ${H.f(t, 2)} s`], '<i>v</i>', [`Ga vanaf <i>t</i> = ${H.f(t, 2)} s recht omhoog naar de grafiek en dan naar links naar de <i>v</i>-as.`, `<i>v</i> ≈ ${H.f(v, 2)} m s⁻¹`]) }; } },
    { id: 'b-stil', titel: 'Hoe lang staat iemand stil?', gen(H) {
        const ta = H.int(1, 4), duur = H.int(2, 8) / 2, tb = ta + duur, xa = H.int(4, 12) / 2, xe = xa + H.int(2, 8) / 2;
        const kn = [[0, 0], [ta, xa], [tb, xa], [10, xe]];
        const fig = xt({ lijnen: [kn] });
        return { tekst: `Het (<i>x</i>,<i>t</i>)-diagram hoort bij een wandelaar die even stilstaat.<br>Bepaal hoe lang de wandelaar stilstaat.`, fig, antw: duur, dim: 't', sig: 2, eenheid: 's',
          uitleg: H.uitw(['(<i>x</i>,<i>t</i>)-diagram'], 'Δ<i>t</i> van het stilstaan', ['Stilstaan: de plaats verandert niet, de grafiek is horizontaal.', `Horizontaal van <i>t</i> = ${ta} s tot <i>t</i> = ${H.f(tb, 2)} s`, `Δ<i>t</i> = ${H.f(tb, 2)} − ${ta} = ${H.f(duur, 2)} s`]) }; } },
    { id: 'b-wanneer', titel: 'Tijdstip aflezen bij een plaats', gen(H) {
        const kn = [[0, 0], [H.kies([3, 4]), H.int(6, 12) / 2], [10, H.int(14, 19) / 2]]; const x = V.lin(kn);
        const xw = H.int(Math.ceil(kn[1][1] * 2) + 1, Math.floor(kn[2][1] * 2) - 1) / 2; if (!(xw > kn[1][1] && xw < kn[2][1])) return this.gen(H);
        const tw = kn[1][0] + (xw - kn[1][1]) / (kn[2][1] - kn[1][1]) * (10 - kn[1][0]);
        const fig = xt({ lijnen: [kn] });
        return { tekst: `Het (<i>x</i>,<i>t</i>)-diagram hoort bij een kind op een step.<br>Bepaal op welk tijdstip het kind op ${H.f(xw, 2)} m van het startpunt is.`, fig, antw: tw, dim: 't', sig: 2, eenheid: 's', marge: 0.05,
          uitleg: H.uitw([`<i>x</i> = ${H.f(xw, 2)} m`], '<i>t</i>', [`Ga vanaf <i>x</i> = ${H.f(xw, 2)} m horizontaal naar de grafiek en dan omlaag naar de <i>t</i>-as.`, `<i>t</i> ≈ ${H.f(tw, 2)} s`, '<span class="let">Aflezen: je antwoord mag 5% afwijken.</span>']) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Bewegingen herkennen in diagrammen, gemiddelde snelheid en snelheid op een tijdstip, positief en negatief.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een modeltreintje rijdt met constante snelheid rondjes over een ronde baan.<br><b>Is dit een eenparig rechtlijnige beweging?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De richting van de beweging verandert steeds', 'De snelheid verandert steeds', 'Het treintje komt steeds terug op dezelfde plek', 'Een treintje beweegt nooit eenparig'], a2: 0,
      fb2: [null, 'De grootte van de snelheid is juist constant.', 'Dat is niet de reden; het gaat om de richting.', 'Dat kan best.'], uitleg: 'Eenparig rechtlijnig: snelheid én richting constant. In een bocht verandert de richting.' },
    { id: 'u02', gen(H) { const k = H.kies(Object.keys(V.VORM)), F = V.VORM[k];
        const fig = V.schets(V.kromme(F.x, 0, 10, 60), 'x', 't', 0, 10);
        return { mc: true, v: 'Hiernaast zie je een (<i>x</i>,<i>t</i>)-diagram (zonder getallen).<br><b>Welke beweging hoort hierbij?</b>', fig, o: [F.naam, ...Object.keys(V.VORM).filter(q => q !== k).slice(0, 3).map(q => V.VORM[q].naam)],
          uitleg: 'In een (<i>x</i>,<i>t</i>)-diagram: horizontaal = stilstaan, schuine rechte lijn = eenparig (dalend = naar achteren), steeds steiler = versnellen, steeds minder steil = vertragen.' }; } },
    { id: 'u03', gen(H) { const k = H.kies(['stil', 'eenparig', 'versneld', 'vertraagd']), F = V.VORM[k];
        const fig = V.schets(V.kromme(F.v, 0, 10, 60), 'v', 't', 0, 10);
        const naam = { stil: 'stilstaan', eenparig: 'eenparig (constante snelheid)', versneld: 'eenparig versneld', vertraagd: 'eenparig vertraagd' };
        return { mc: true, v: 'Hiernaast zie je een (<i>v</i>,<i>t</i>)-diagram (zonder getallen).<br><b>Welke beweging hoort hierbij?</b>', fig, o: [naam[k], ...Object.keys(naam).filter(q => q !== k).map(q => naam[q])],
          fb: [null, 'Kijk goed: dit is een (<i>v</i>,<i>t</i>)-diagram, geen (<i>x</i>,<i>t</i>)-diagram.'],
          uitleg: 'In een (<i>v</i>,<i>t</i>)-diagram: op de <i>t</i>-as = stilstaan, horizontaal = constante snelheid, rechte lijn omhoog = eenparig versneld, rechte lijn omlaag = eenparig vertraagd.' }; } },
    { id: 'u04', type: 'twee', v: 'Een bal wordt losgelaten en stuitert een paar keer. In het (<i>v</i>,<i>t</i>)-diagram is de snelheid vlak voor elke botsing negatief en vlak erna positief.<br><b>Wat betekent het teken van de snelheid?</b>', o1: ['Het geeft de richting aan: negatief = omlaag', 'Negatief betekent dat de bal vertraagt', 'Negatief betekent dat de bal stilstaat'], a1: 0,
      o2: ['Bij een beweging omlaag zijn verplaatsing en snelheid negatief', 'De snelheid wordt kleiner dan nul doordat de bal energie verliest', 'Na een botsing is de snelheid altijd negatief'], a2: 0,
      fb1: [null, 'Vertragen gaat over het kleiner worden van de snelheid, niet over het teken.', 'Bij stilstaan is <i>v</i> = 0.'], uitleg: 'Omhoog: positief; omlaag: negatief.' },
    { id: 'u05', type: 'twee', v: 'Op de snelweg rijd je met de trajectcontrole 2,0 km in precies 1 minuut. Halverwege kijk je even op je snelheidsmeter.<br><b>Moet de meter op dat moment 120 km h⁻¹ aanwijzen?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['120 km h⁻¹ is de gemiddelde snelheid; op een tijdstip kun je harder of zachter rijden', 'De snelheidsmeter geeft altijd de gemiddelde snelheid over het afgelegde deel van de weg', 'Je rijdt op de snelweg altijd precies even hard, dus ook halverwege het traject'], a2: 0,
      fb2: [null, 'De snelheidsmeter geeft de snelheid op een tijdstip.', 'Dat is meestal niet zo.'], uitleg: 'De gemiddelde snelheid is alleen gelijk aan de snelheid op elk tijdstip als je steeds even hard rijdt.' },
    { id: 'u06', gen(H) {
        const ks = ['eenparig', 'versneld', 'vertraagd', 'terug'], k = H.kies(ks), F = V.VORM[k];
        const volg = ['A', 'B', 'C', 'D'], vs = H.kies([[0, 1, 2, 3], [1, 0, 3, 2], [2, 3, 0, 1], [3, 2, 1, 0]]);
        const pan = vs.map((i, j) => [volg[j], V.schets(V.kromme(V.VORM[ks[i]].v, 0, 10, 40), 'v', 't', -8, 10)]);
        const goed = volg[vs.indexOf(ks.indexOf(k))];
        const fig = `<div style="margin-bottom:6px">(<i>x</i>,<i>t</i>)-diagram:</div>${V.schets(V.kromme(F.x, 0, 10, 60), 'x', 't', 0, 10)}<div style="margin:8px 0 4px">Vier (<i>v</i>,<i>t</i>)-diagrammen (de <i>t</i>-as is de dikke lijn):</div>${V.panelen(pan)}`;
        return { mc: true, v: '<b>Welk (<i>v</i>,<i>t</i>)-diagram hoort bij het (<i>x</i>,<i>t</i>)-diagram?</b>', fig, o: [goed, ...volg.filter(q => q !== goed)],
          uitleg: `Het (<i>x</i>,<i>t</i>)-diagram hoort bij: ${F.naam}. ` + { eenparig: 'Constante snelheid → horizontale lijn boven de <i>t</i>-as.', versneld: 'De snelheid neemt gelijkmatig toe → rechte lijn omhoog.', vertraagd: 'De snelheid neemt gelijkmatig af → rechte lijn omlaag.', terug: 'Constante snelheid naar achteren → horizontale lijn ónder de <i>t</i>-as.' }[k] }; } },
    { id: 'u07', type: 'twee', v: 'Op een stroboscopische foto van een rollende munt liggen de opnames steeds even ver uit elkaar. De flitsen komen met gelijke tussenpozen.<br><b>Welke beweging maakt de munt?</b>', o1: ['Eenparig', 'Eenparig versneld', 'Eenparig vertraagd'], a1: 0,
      o2: ['Tussen elke twee flitsen legt de munt dezelfde afstand af in dezelfde tijd', 'De munt rolt in een rechte lijn, en dan is de snelheid altijd gelijk', 'De munt staat op elke opname, dus tussen de flitsen ligt hij even stil'], a2: 0,
      fb1: [null, 'Dan zouden de afstanden tussen de opnames steeds groter worden.', 'Dan zouden de afstanden tussen de opnames steeds kleiner worden.'], uitleg: 'Gelijke afstanden in gelijke tijden → constante snelheid.' },
    { id: 'u08', type: 'twee', v: 'Op een stroboscopische foto van een stuiterende tennisbal liggen de opnames op één plek ver uit elkaar.<br><b>Wat weet je van de snelheid van de bal op die plek?</b>', o1: ['Die is daar het grootst', 'Die is daar het kleinst', 'Daar zegt de foto niets over'], a1: 0,
      o2: ['De bal legt daar tussen twee flitsen de grootste afstand af', 'De bal is daar op het hoogste punt van zijn baan gekomen', 'De bal is daar het langst, want er zitten weinig opnames'], a2: 0, uitleg: 'Grote afstand tussen twee opnames in dezelfde tijd = grote snelheid. Dat is vlak bij de stuit.' },
    { id: 'u09', type: 'twee', v: 'In een (<i>x</i>,<i>t</i>)-diagram van een voetganger daalt de grafiek tussen <i>t</i> = 20 s en <i>t</i> = 30 s.<br><b>Wat doet de voetganger dan?</b>', o1: ['Hij loopt terug, richting het startpunt', 'Hij loopt vooruit, maar steeds langzamer', 'Hij staat stil'], a1: 0,
      o2: ['De plaats <i>x</i> wordt kleiner, dus de verplaatsing is negatief', 'Een dalende lijn betekent altijd dat de snelheid afneemt', 'De lijn is niet horizontaal'], a2: 0,
      fb1: [null, 'Vertragen zie je aan een lijn die minder steil wordt.', 'Stilstaan is een horizontale lijn.'], uitleg: 'Een dalende lijn in een (<i>x</i>,<i>t</i>)-diagram: <i>x</i> wordt kleiner, dus beweging naar achteren (negatieve snelheid).' },
    { id: 'u10', type: 'twee', v: 'Een steen valt van een toren. De snelheid neemt elke seconde evenveel toe.<br><b>Hoe ziet het (<i>x</i>,<i>t</i>)-diagram eruit?</b>', o1: ['Een steeds steiler wordende lijn', 'Een schuine rechte lijn', 'Een steeds minder steil wordende lijn'], a1: 0,
      o2: ['Elke volgende seconde legt de steen meer afstand af', 'De snelheid neemt gelijkmatig toe, dus de lijn is recht', 'De steen valt steeds langzamer'], a2: 0,
      fb2: [null, 'Dat geldt voor het (<i>v</i>,<i>t</i>)-diagram, niet voor het (<i>x</i>,<i>t</i>)-diagram.', 'De steen versnelt juist.'], uitleg: 'Eenparig versneld: (<i>v</i>,<i>t</i>) is een rechte lijn, (<i>x</i>,<i>t</i>) wordt steeds steiler.' },
    { id: 'u11', type: 'twee', v: 'De beugel van een orthodontist verplaatst een kies 5 mm in 120 dagen. In het (<i>x</i>,<i>t</i>)-diagram (<i>x</i> in mm, <i>t</i> in dagen) wordt de grafiek na 40 dagen bijna een rechte lijn.<br><b>Wat weet je van de snelheid van de kies na 40 dagen?</b>', o1: ['Die is bijna constant', 'Die neemt steeds toe', 'Die is nul'], a1: 0,
      o2: ['Een rechte lijn in een (<i>x</i>,<i>t</i>)-diagram betekent constante snelheid', 'De grafiek stijgt nog steeds, dus de snelheid neemt nog steeds toe', 'Een kies zit vast in de kaak en kan na 40 dagen niet meer bewegen'], a2: 0, uitleg: 'Een rechte lijn in een (<i>x</i>,<i>t</i>)-diagram: elke dag dezelfde verplaatsing, dus constante snelheid.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Diagrammen combineren: elkaar tegenkomen, afgelegde afstand en verplaatsing, stuiterende bal, soorten bewegingen.',
    templates: [
    { id: 'g-brug', titel: 'Hoe ver is de fietser de brug op gefietst?', steun: ['b-tegen'], gen(H) {
        const x0 = H.kies([40, 50, 60]), v1 = H.kies([1.0, 1.2, 1.5]), v2 = H.kies([2.5, 3.0, 3.5, 4.0]); const tm = x0 / (v1 + v2), sf = v2 * tm;
        const fig = V.diagram({ x: { max: 30, stap: 1, elke: 5, lab: 't (s)' }, y: { min: 0, max: 60, stap: 2, elke: 5, lab: 'x (m)' }, lijnen: [{ p: [[0, 0], [30, v1 * 30]], naam: 'voetganger' }, { p: [[0, x0], [30, x0 - v2 * 30]], naam: 'fietser' }] });
        return { tekst: `Een voetganger begint op <i>t</i> = 0 s aan de ene kant van een brug van ${x0} m. Tegelijk begint een fietser aan de andere kant. Het diagram geeft hun plaats, gemeten vanaf het begin van de voetganger.<br>Bepaal hoeveel meter de <b>fietser</b> heeft afgelegd als ze elkaar tegenkomen.`, fig, antw: sf, dim: 'L', sig: 2, eenheid: 'm', marge: 0.06,
          valk: [[v1 * tm, 'Dat is de afstand die de voetganger heeft afgelegd.']],
          uitleg: H.uitw([`brug: ${x0} m`, 'fietser start op <i>x</i> = ' + x0 + ' m'], 'afstand van de fietser', [`Snijpunt van de grafieken: <i>t</i> ≈ ${H.f(tm, 2)} s, <i>x</i> ≈ ${H.f(v1 * tm, 2)} m`, `De fietser is van <i>x</i> = ${x0} m naar <i>x</i> = ${H.f(v1 * tm, 2)} m gegaan.`, `Afgelegd: ${x0} − ${H.f(v1 * tm, 2)} = ${H.f(sf, 2)} m`, '<span class="let">Aflezen: je antwoord mag 6% afwijken.</span>']) }; } },
    { id: 'g-afstand', titel: 'Afgelegde afstand of verplaatsing bij heen en weer lopen', steun: ['b-dx'], gen(H) {
        const kn = [[0, H.int(0, 10)]]; for (let t = 10; t <= 60; t += 10) kn.push([t, H.int(0, 40)]);
        let afst = 0; for (let i = 1; i < kn.length; i++) afst += Math.abs(kn[i][1] - kn[i - 1][1]);
        const dx = kn[6][1] - kn[0][1], wat = H.kies(['afst', 'afst', 'dx']);
        if (afst < 20 || afst > 99 || (wat === 'dx' && Math.abs(dx) < 10)) return this.gen(H);
        const fig = V.diagram({ x: { max: 60, stap: 2, elke: 5, lab: 't (s)' }, y: { max: 40, stap: 1, elke: 5, lab: 'x (m)' }, lijnen: [kn] });
        const stukken = kn.slice(1).map((p, i) => Math.abs(p[1] - kn[i][1]));
        if (wat === 'afst') return { tekst: 'Een hond rent heen en weer langs een rechte schutting. Het diagram geeft zijn plaats.<br>Bepaal de totale <b>afstand</b> die de hond in 60 s aflegt.', fig, antw: afst, dim: 'L', sig: 2, eenheid: 'm', marge: 0.03,
          valk: [[Math.abs(dx), 'Dat is de verplaatsing (van begin naar eind). De afgelegde afstand telt álle stukken heen en terug op.']],
          uitleg: H.uitw(['(<i>x</i>,<i>t</i>)-diagram, 0–60 s'], 'totale afgelegde afstand', ['Lees per stuk van 10 s af hoeveel meter de hond heen of terug rent (zonder teken):', stukken.map(s => s + ' m').join(' + ') + ` = ${afst} m`]) };
        return { tekst: 'Een hond rent heen en weer langs een rechte schutting. Het diagram geeft zijn plaats.<br>Bepaal de <b>verplaatsing</b> van de hond tussen <i>t</i> = 0 s en <i>t</i> = 60 s. Let op het teken.', fig, antw: dx, dim: 'L', sig: 2, eenheid: 'm', marge: 0.03,
          valk: [[afst, 'Dat is de afgelegde afstand. De verplaatsing is alleen eindplaats min beginplaats.'], [-dx, 'Let op het teken: Δ<i>x</i> = <i>x</i><sub>eind</sub> − <i>x</i><sub>begin</sub>.']],
          uitleg: H.uitw(['(<i>x</i>,<i>t</i>)-diagram, 0–60 s'], 'Δ<i>x</i>', [`<i>x</i>(0) = ${kn[0][1]} m, <i>x</i>(60) = ${kn[6][1]} m`, `Δ<i>x</i> = ${kn[6][1]} − ${kn[0][1]} = ${dx} m`, '<span class="let">Wat er tussendoor gebeurt, telt voor de verplaatsing niet mee.</span>']) }; } },
    { id: 'g-stuiter', titel: 'Stuiterende bal: wanneer is de snelheid nul?', gen(H) {
        const h0 = H.kies([2.0, 2.2, 2.4]), e = H.kies([0.55, 0.6, 0.65]); const hs = [h0, h0 * e, h0 * e * e, h0 * e * e * e];
        let t = Math.sqrt(2 * h0 / V.G); const top = [0]; for (let j = 1; j < 4; j++) { const v = Math.sqrt(2 * V.G * hs[j]); top.push(t + v / V.G); t += 2 * v / V.G; }
        const n = H.kies([1, 2]); if (top[n] > 2.5) return this.gen(H);
        return { tekst: `Het diagram geeft de hoogte <i>h</i> van een stuiterende bal die op <i>t</i> = 0 s wordt losgelaten.<br>Bepaal het tijdstip waarop de snelheid van de bal voor de ${n === 1 ? 'tweede' : 'derde'} keer 0 m s⁻¹ is.`, fig: H.svgStuiter(hs), antw: top[n], dim: 't', sig: 2, eenheid: 's', marge: 0.04,
          uitleg: H.uitw(['(<i>h</i>,<i>t</i>)-diagram, losgelaten op <i>t</i> = 0 s (daar is <i>v</i> = 0 de eerste keer)'], '<i>t</i>', ['De snelheid is 0 in een hoogste punt: daar keert de bal om.', `Het ${n === 1 ? 'eerste' : 'tweede'} hoogste punt na het loslaten ligt bij <i>t</i> ≈ ${H.f(top[n], 2)} s`, '<span class="let">Bij de botsing met de grond is de snelheid níet 0: daar is hij juist het grootst.</span>']) }; } },
    { id: 'g-botsproef', titel: 'Botsproef: in welk interval vertraagt de auto?', gen(H) {
        const v0 = H.kies([14, 16, 18]), t1 = 0.02, t2 = H.kies([0.09, 0.10]), dx1 = v0 * t1, a = v0 / (t2 - t1);
        const x = t => t <= t1 ? v0 * t : t <= t2 ? dx1 + v0 * (t - t1) - a * (t - t1) ** 2 / 2 : dx1 + v0 * (t2 - t1) / 2 - 2.5 * (t - t2);
        const fig = V.diagram({ x: { max: 0.12, stap: 0.005, elke: 4, lab: 't (s)' }, y: { max: 1.4, stap: 0.05, elke: 4, lab: 'x (m)' }, lijnen: [V.kromme(x, 0, 0.12, 120)] });
        const fmtT = q => H.f(q, 1).replace(/^0$/, '0');
        const opt = [`tussen <i>t</i> = 0,02 s en <i>t</i> = ${H.f(t2, 1)} s`, `tussen <i>t</i> = 0 s en <i>t</i> = 0,02 s`, `na <i>t</i> = ${H.f(t2, 1)} s`, 'de auto vertraagt nergens'];
        const wat = H.kies(['vertraagd', 'constant', 'achteruit']);
        const vraag = { vertraagd: 'In welk tijdsinterval vertraagt de auto?', constant: 'In welk tijdsinterval heeft de auto een constante snelheid naar voren?', achteruit: 'In welk tijdsinterval beweegt de auto achteruit?' }[wat];
        const goed = { vertraagd: 0, constant: 1, achteruit: 2 }[wat];
        const o = [opt[goed], ...opt.filter((q, i) => i !== goed)].map(q => q === 'de auto vertraagt nergens' && wat !== 'vertraagd' ? 'in geen enkel interval' : q);
        return { mc: true, v: `Bij een botsproef rijdt een auto tegen een muur. Het diagram geeft de plaats van de voorkant van de auto.<br><b>${vraag}</b>`, fig, o,
          uitleg: `0–0,02 s: rechte stijgende lijn = constante snelheid. 0,02–${H.f(t2, 1)} s: de lijn wordt steeds minder steil = vertragen (de botsing). Na ${H.f(t2, 1)} s: de lijn daalt = de auto beweegt (terugveren) achteruit.` }; } },
    { id: 'g-vorm', titel: 'Welk (v,t)-diagram hoort bij het (x,t)-diagram?', gen(H) {
        /* auto: eerst versnellen, dan constant, dan vertragen tot stilstand */
        const vols = H.kies([['versneld', 'eenparig', 'vertraagd'], ['eenparig', 'vertraagd', 'stil'], ['versneld', 'eenparig', 'stil'], ['stil', 'versneld', 'eenparig']]);
        const vv = { stil: t => 0, versneld: t => t * 2.4, eenparig: t => 8, vertraagd: t => 8 - 2.4 * t };
        const vstart = { stil: 0, versneld: 0, eenparig: 8, vertraagd: 8 };
        const maakV = vol => t => { const i = Math.min(2, Math.floor(t / 10 * 3)); const tt = t - i * 10 / 3; return vv[vol[i]](tt); };
        const goedV = maakV(vols);
        const xf = t => { let s = 0; const n = 200; for (let i = 0; i < n; i++) s += goedV(t * (i + 0.5) / n) * t / n; return s; };
        const xmax = xf(10);
        /* afleiders: andere doorlopende reeksen van drie fasen (snelheid springt nooit) */
        const BEGIN = { stil: 0, versneld: 0, eenparig: 8, vertraagd: 8 }, EIND = { stil: 0, versneld: 8, eenparig: 8, vertraagd: 0 }, F = Object.keys(BEGIN);
        const alle = []; F.forEach(a => F.forEach(b => F.forEach(c => { if (EIND[a] === BEGIN[b] && EIND[b] === BEGIN[c] && !(a === b && b === c)) alle.push([a, b, c]); })));
        const kand = [vols, ...alle.filter(v => v.join() !== vols.join()).sort(() => Math.random() - 0.5).slice(0, 3)];
        if (kand.length < 4) return this.gen(H);
        const volg = ['A', 'B', 'C', 'D'], perm = H.kies([[0, 1, 2, 3], [1, 0, 3, 2], [2, 3, 1, 0], [3, 2, 0, 1]]);
        const pan = perm.map((i, j) => [volg[j], V.schets(V.kromme(maakV(kand[i]), 0, 10, 90), 'v', 't', 0, 10)]);
        const goed = volg[perm.indexOf(0)];
        const fig = `<div style="margin-bottom:6px">(<i>x</i>,<i>t</i>)-diagram van een auto:</div>${V.schets(V.kromme(xf, 0, 10, 90).map(p => [p[0], p[1] / xmax * 9.5]), 'x', 't', 0, 10)}<div style="margin:8px 0 4px">Vier (<i>v</i>,<i>t</i>)-diagrammen:</div>${V.panelen(pan)}`;
        const nm = { stil: 'stilstaan', versneld: 'versnellen', eenparig: 'constante snelheid', vertraagd: 'vertragen' };
        return { mc: true, v: '<b>Welk (<i>v</i>,<i>t</i>)-diagram hoort bij het (<i>x</i>,<i>t</i>)-diagram?</b>', fig, o: [goed, ...volg.filter(q => q !== goed)],
          uitleg: `De auto doet achtereenvolgens: ${vols.map(q => nm[q]).join(' → ')}. Horizontaal in (<i>x</i>,<i>t</i>) = stilstaan; recht en schuin = constante snelheid; steeds steiler = versnellen; steeds minder steil = vertragen.` }; } },
    /* VWO-EXTRA: lastiger dan havo (14 dec 2026); h4h1/bouw/bouw.py laat dit weg */
    { id: 'g-hond', titel: 'Gemiddelde snelheid bij heen en terug met stilstand', steun: ['b-dx'], gen(H) {
        const x1 = H.int(30, 60), t1 = H.n(6.0, 12, 2), t2 = H.int(4, 15), x2 = H.int(8, x1 - 10), t3 = H.n(3.0, 8.0, 2);
        const T = t1.v + t2 + t3.v, v = (x1 - x2) / T;
        return { tekst: `Een hond rent ${x1} m rechtdoor in ${t1.t} s, snuffelt daarna ${t2} s op dezelfde plek en rent dan ${x2} m terug in ${t3.t} s.<br>Bereken de gemiddelde snelheid van de hond over de hele beweging.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[(x1 + x2) / T, 'Je hebt de afgelegde afstand gebruikt. Gemiddelde snelheid = verplaatsing / tijd: het terugrennen trek je eraf.'], [(x1 - x2) / (t1.v + t3.v), 'Ook de tijd dat de hond stilstaat telt mee.']],
          uitleg: H.uitw([`heen ${x1} m in ${t1.t} s, stil ${t2} s, terug ${x2} m in ${t3.t} s`], '<i>v</i><sub>gem</sub>', [`Verplaatsing Δ<i>x</i> = ${x1} − ${x2} = ${x1 - x2} m`, `Totale tijd Δ<i>t</i> = ${t1.t} + ${t2} + ${t3.t} = ${H.f(T, 3)} s`, `<i>v</i><sub>gem</sub> = Δ<i>x</i>/Δ<i>t</i> = ${x1 - x2} / ${H.f(T, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-tegen-later', titel: 'Waar komen twee lopers elkaar tegen als één later vertrekt?', steun: ['b-tegen'], gen(H) {
        const L = H.kies([400, 500, 600, 800]), v1 = H.n(1.2, 2.0, 2), v2 = H.n(3.0, 5.0, 2), dt = H.int(30, 90);
        if (v1.v * dt > 0.6 * L) return this.gen(H);
        const t = (L + v2.v * dt) / (v1.v + v2.v), x = v1.v * t;
        return { tekst: `Een wandelaar en een hardloper bewegen naar elkaar toe op een recht pad van ${L} m. De wandelaar vertrekt op <i>t</i> = 0 s bij het begin van het pad met ${v1.t} m s⁻¹. De hardloper vertrekt ${dt} s later bij het andere eind met ${v2.t} m s⁻¹.<br>Bereken hoe ver van het begin van het pad ze elkaar tegenkomen.`, antw: x, dim: 'L', sig: 2, eenheid: 'm',
          valk: [[v1.v * L / (v1.v + v2.v), 'De hardloper vertrekt later: de wandelaar heeft al een stuk gelopen.']],
          uitleg: H.uitw([`<i>L</i> = ${L} m`, `wandelaar ${v1.t} m s⁻¹ vanaf <i>t</i> = 0`, `hardloper ${v2.t} m s⁻¹ vanaf <i>t</i> = ${dt} s`], 'plaats van ontmoeting', [`Na ${dt} s heeft de wandelaar ${v1.t} × ${dt} = ${H.f(v1.v * dt, 3)} m gelopen; er is nog ${H.f(L - v1.v * dt, 3)} m tussen`, `Samen naderen ze met ${v1.t} + ${v2.t} = ${H.f(v1.v + v2.v, 3)} m s⁻¹: dat duurt ${H.f(L - v1.v * dt, 3)} / ${H.f(v1.v + v2.v, 3)} = ${H.f(t - dt, 3)} s`, `Wandelaar: <i>s</i> = ${v1.t} × ${H.f(t, 3)} = ${H.f(x, 3)} m vanaf het begin`]) }; } },
    /* /VWO-EXTRA */
  ]}
  ]
};
})();
