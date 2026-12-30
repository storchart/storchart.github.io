/* Individueel oefenen – VWO 5 · H7 Kracht en evenwicht · §7.1 De wetten van Newton
   Bron: Polaris natuurkunde vwo 5, blz. 42–47 (theorie blz. 42–43, opgaven 1–9). Opbouw: zie oefenen/HANDLEIDING.md.
   §7.1 is herhaling van vwo 4 H3: passende vragen worden uit v4-h3-2/3/4.js overgenomen (neem).
   Dit bestand definieert ook window.V5H7 (krachtentekeningen op een rooster, hellingen, neem): laad het als eerste van V5 H7,
   ná v4-h1-1.js en v4-h3-*.js. */
window.OEFENSETS = window.OEFENSETS || {};
window.V5H7 = (function () {
  const G = 9.81, RHO = 1.293;
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
  const KL = ['#d6336c', '#1c7ed6', '#2b8a3e', '#e8590c', '#7048e8'];
  let nr = 0;
  /* HTML-opmaak (<i>, <sub>) mag niet in SVG-tekst: omzetten naar tspan */
  const st = t => String(t).replace(/<i>/g, '<tspan font-style="italic">').replace(/<sub>/g, '<tspan baseline-shift="sub" font-size="75%">').replace(/<\/(i|sub)>/g, '</tspan>');
  function neem(par, set, lijst) {
    const s = window.OEFENSETS[par].sets.find(x => x.id === set), bron = s.items || s.templates;
    return lijst.map(e => { const [id, o] = Array.isArray(e) ? e : [e, {}]; const it = bron.find(x => x.id === id); if (!it) throw new Error('neem: ' + par + ' ' + set + ' ' + id); return Object.assign({}, it, o); });
  }
  /* Tekening in eenheden (y omhoog), schaal s px per eenheid.
     o = { s, rooster, schaal:'tekst', pijlen:[{x,y,dx,dy,lab,k,streep,dik}], lijnen:[{x1,y1,x2,y2,k,streep,dik}],
           vlak:[{p:[[x,y],…], fill, k}], bogen:[{x,y,r,van,tot,lab}] (graden, 0 = +x, tegen de klok in),
           punten:[[x,y,'A']], tekst:[[x,y,'tekst',kleur,anker]], kader:[xmin,ymin,xmax,ymax] } */
  function tek(o) {
    const s = o.s || 26, xs = [], ys = [];
    const neemOp = (x, y) => { xs.push(x); ys.push(y); };
    (o.pijlen || []).forEach(p => { neemOp(p.x, p.y); neemOp(p.x + p.dx, p.y + p.dy); });
    (o.lijnen || []).forEach(l => { neemOp(l.x1, l.y1); neemOp(l.x2, l.y2); });
    (o.vlak || []).forEach(v => v.p.forEach(q => neemOp(q[0], q[1])));
    (o.punten || []).forEach(p => neemOp(p[0], p[1]));
    (o.tekst || []).forEach(t => neemOp(t[0], t[1]));
    let [x0, y0, x1, y1] = o.kader || [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    if (!o.kader) { x0 -= 1; y0 -= 1; x1 += 1; y1 += 1; }
    if (o.rooster) { x0 = Math.floor(x0); y0 = Math.floor(y0); x1 = Math.ceil(x1); y1 = Math.ceil(y1); }
    const padL = 40, padT = o.schaal ? 34 : 16, padR = 40, padB = 16;
    const W = Math.round((x1 - x0) * s + padL + padR), Hh = Math.round((y1 - y0) * s + padT + padB);
    const X = x => padL + (x - x0) * s, Y = y => padT + (y1 - y) * s;
    let g = '', defs = '';
    if (o.rooster) {
      for (let i = x0; i <= x1; i++) g += `<line x1="${X(i)}" x2="${X(i)}" y1="${Y(y0)}" y2="${Y(y1)}" stroke="#dfe5ec"/>`;
      for (let j = y0; j <= y1; j++) g += `<line x1="${X(x0)}" x2="${X(x1)}" y1="${Y(j)}" y2="${Y(j)}" stroke="#dfe5ec"/>`;
    }
    (o.vlak || []).forEach(v => g += `<polygon points="${v.p.map(q => X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1)).join(' ')}" fill="${v.fill || '#dfe6ee'}" stroke="${v.k || '#555'}" stroke-width="1.5"/>`);
    (o.lijnen || []).forEach(l => g += `<line x1="${X(l.x1).toFixed(1)}" y1="${Y(l.y1).toFixed(1)}" x2="${X(l.x2).toFixed(1)}" y2="${Y(l.y2).toFixed(1)}" stroke="${l.k || '#888'}" stroke-width="${l.dik || 1.5}"${l.streep === false ? '' : ' stroke-dasharray="6 4"'}/>` + (l.lab ? `<text x="${X(l.x2) + 4}" y="${Y(l.y2) - 4}" font-size="13" fill="${l.k || '#666'}">${st(l.lab)}</text>` : ''));
    (o.bogen || []).forEach(b => {
      const a1 = rad(b.van), a2 = rad(b.tot), r = b.r || 1, p1 = [X(b.x + r * Math.cos(a1)), Y(b.y + r * Math.sin(a1))], p2 = [X(b.x + r * Math.cos(a2)), Y(b.y + r * Math.sin(a2))];
      const groot = Math.abs(b.tot - b.van) > 180 ? 1 : 0, zw = b.tot > b.van ? 0 : 1;
      g += `<path d="M${p1[0].toFixed(1)},${p1[1].toFixed(1)} A${r * s},${r * s} 0 ${groot} ${zw} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="none" stroke="#333" stroke-width="1.3"/>`;
      if (b.lab) { const am = rad((b.van + b.tot) / 2), rl = r + (b.rl || 0.55); g += `<text x="${X(b.x + rl * Math.cos(am)).toFixed(1)}" y="${(Y(b.y + rl * Math.sin(am)) + 5).toFixed(1)}" font-size="14" text-anchor="middle">${st(b.lab)}</text>`; }
    });
    (o.pijlen || []).forEach((p, i) => {
      const k = p.k || KL[i % KL.length], id = 'v5h7m' + (++nr);
      defs += `<marker id="${id}" markerWidth="9" markerHeight="9" refX="7.5" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="${k}"/></marker>`;
      const xa = X(p.x), ya = Y(p.y), xb = X(p.x + p.dx), yb = Y(p.y + p.dy);
      g += `<line x1="${xa.toFixed(1)}" y1="${ya.toFixed(1)}" x2="${xb.toFixed(1)}" y2="${yb.toFixed(1)}" stroke="${k}" stroke-width="${p.dik || 3}"${p.streep ? ' stroke-dasharray="7 4"' : ''} marker-end="url(#${id})"/>`;
      if (!p.geenPunt) g += `<circle cx="${xa.toFixed(1)}" cy="${ya.toFixed(1)}" r="3.5" fill="#333"/>`;
      if (p.lab) {
        const L = Math.hypot(p.dx, p.dy) || 1, ux = p.dx / L, uy = p.dy / L, lx = xb + ux * 12 + (p.lx || 0), ly = yb - uy * 12 + 5 + (p.ly || 0);
        g += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" font-size="14" fill="${k}" text-anchor="${Math.abs(ux) < 0.3 ? 'middle' : ux < 0 ? 'end' : 'start'}">${st(p.lab)}</text>`;
      }
    });
    (o.punten || []).forEach(p => { g += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4" fill="#1c1c1c"/>`; if (p[2]) g += `<text x="${X(p[0]) + 7}" y="${Y(p[1]) - 7}" font-size="14" font-weight="bold">${st(p[2])}</text>`; });
    (o.tekst || []).forEach(t => g += `<text x="${X(t[0]).toFixed(1)}" y="${Y(t[1]).toFixed(1)}" font-size="13" fill="${t[3] || '#333'}" text-anchor="${t[4] || 'start'}">${st(t[2])}</text>`);
    const kop = o.schaal ? `<text x="${padL}" y="22" font-size="14">${st(o.schaal)}</text>` : '';
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}" style="max-width:100%"><defs>${defs}</defs>${kop}${g}</svg>`;
  }
  /* Helling die naar rechts omhoog loopt, met een blok en krachten. o = { a (graden), z (lengte F_z in eenheden),
     toon: ['z','par','lood','N','w','wOp','trek'], w (lengte), trek (lengte), labels: {…} } */
  function helling(o) {
    const a = rad(o.a), L = 9, u = [Math.cos(a), Math.sin(a)], n = [-Math.sin(a), Math.cos(a)];
    const top = [L * u[0], L * u[1]], s0 = L * 0.55, P = [s0 * u[0] + 0.9 * n[0], s0 * u[1] + 0.9 * n[1]];
    const blok = [[-1.1, -0.9], [1.1, -0.9], [1.1, 0.9], [-1.1, 0.9]].map(([p, q]) => [P[0] + p * u[0] + q * n[0], P[1] + p * u[1] + q * n[1]]);
    const toon = o.toon || ['z', 'par', 'lood', 'N'], z = o.z || 4, lab = Object.assign({ z: '<i>F</i><sub>z</sub>', par: '<i>F</i><sub>z,∥</sub>', lood: '<i>F</i><sub>z,⊥</sub>', N: '<i>F</i><sub>N</sub>', w: '<i>F</i><sub>w</sub>', wOp: '<i>F</i><sub>w</sub>', trek: '<i>F</i><sub>trek</sub>' }, o.labels || {});
    const fp = z * Math.sin(a), fl = z * Math.cos(a), pijlen = [], lijnen = [];
    if (toon.includes('z')) pijlen.push({ x: P[0], y: P[1], dx: 0, dy: -z, lab: lab.z, k: '#333' });
    if (toon.includes('par')) { pijlen.push({ x: P[0], y: P[1], dx: -fp * u[0], dy: -fp * u[1], lab: lab.par, k: '#e8590c', streep: true, ly: -14, lx: -4 }); lijnen.push({ x1: P[0] - fp * u[0], y1: P[1] - fp * u[1], x2: P[0], y2: P[1] - z, k: '#e8590c' }); }
    if (toon.includes('lood')) { pijlen.push({ x: P[0], y: P[1], dx: -fl * n[0], dy: -fl * n[1], lab: lab.lood, k: '#e8590c', streep: true }); lijnen.push({ x1: P[0] - fl * n[0], y1: P[1] - fl * n[1], x2: P[0], y2: P[1] - z, k: '#e8590c' }); }
    if (toon.includes('N')) pijlen.push({ x: P[0], y: P[1], dx: fl * n[0], dy: fl * n[1], lab: lab.N, k: '#1c7ed6' });
    const C = [P[0] - 0.9 * n[0], P[1] - 0.9 * n[1]];
    if (toon.includes('w')) pijlen.push({ x: C[0], y: C[1], geenPunt: true, dx: (o.w || 2) * u[0], dy: (o.w || 2) * u[1], lab: lab.w, k: '#2b8a3e' });
    if (toon.includes('wOp')) pijlen.push({ x: C[0], y: C[1], geenPunt: true, dx: -(o.w || 2) * u[0], dy: -(o.w || 2) * u[1], lab: lab.wOp, k: '#2b8a3e' });
    if (toon.includes('trek')) pijlen.push({ x: P[0], y: P[1], dx: (o.trek || 3) * u[0], dy: (o.trek || 3) * u[1], lab: lab.trek, k: '#7048e8' });
    return tek({ s: o.s || 30, vlak: [{ p: [[0, 0], [top[0], 0], top], fill: '#e9edf2', k: '#666' }, { p: blok, fill: '#ffd8a8', k: '#c2410c' }],
      pijlen, lijnen, bogen: [{ x: top[0], y: 0, r: 1.6, van: 180 - o.a, tot: 180, lab: o.aLab || 'α', rl: 0.7 }], kader: [-1.5, Math.min(-1, P[1] - z - 0.6), top[0] + 1, Math.max(top[1] + 1.2, toon.includes('N') ? P[1] + fl * n[1] + 1 : 0)] });
  }
  /* gehele vector-rooster: lengte in hokjes */
  const lengte = (x, y) => Math.hypot(x, y);
  /* haal valkuilen weg die binnen 4 % van het antwoord liggen */
  function schoon(par) {
    (par.sets || []).forEach(st => (st.templates || []).forEach(t => { if (t._schoon) return; const gen = t.gen; t._schoon = true;
      t.gen = function (H) { const g = gen.call(this, H); if (g && g.valk && isFinite(g.antw)) g.valk = g.valk.filter(v => isFinite(v[0]) && Math.abs(v[0] - g.antw) > 0.04 * Math.abs(g.antw)); return g; }; }));
    (par.combi || []).forEach(t => { if (t._schoon) return; const gen = t.gen; t._schoon = true;
      t.gen = function (H) { const g = gen.call(this, H); if (g && g.valk && isFinite(g.antw)) g.valk = g.valk.filter(v => isFinite(v[0]) && Math.abs(v[0] - g.antw) > 0.04 * Math.abs(g.antw)); return g; }; });
    return par;
  }
  return { G, RHO, rad, deg, neem, tek, helling, lengte, schoon, KL };
})();

(function () {
const T = window.V5H7, G = T.G, V = window.V4H1;
const Fz = '<i>F</i><sub>z</sub>', Fres = '<i>F</i><sub>res</sub>', FN = '<i>F</i><sub>N</sub>';

window.OEFENSETS['v5h7-1'] = T.schoon({
  titel: '§7.1 De wetten van Newton',
  boek: 'Polaris vwo 5, §7.1 (blz. 42–43)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Resulterende kracht, de drie wetten van Newton, traagheid, gewicht en normaalkracht.',
    items: [
    { id: 't01', v: 'Wat is de resulterende kracht op een voorwerp?', o: ['De som van alle krachten op dat voorwerp', 'De grootste kracht op dat voorwerp', 'De kracht die het voorwerp op een ander voorwerp uitoefent', 'De zwaartekracht op dat voorwerp'], a: 0, fb: [null, 'Alle krachten tellen mee, niet alleen de grootste.', 'Dat is een reactiekracht.', 'De zwaartekracht is maar één van de krachten.'], uitleg: 'De resulterende kracht <i>F</i><sub>res</sub> is de (vector)som van alle krachten op het voorwerp.' },
    { id: 't02', v: 'Een kracht is een vector. Wat betekent dat?', o: ['De kracht heeft een grootte én een richting', 'De kracht heeft wel een grootte, maar geen richting', 'De kracht werkt altijd in horizontale richting', 'De kracht is altijd even groot'], a: 0, uitleg: 'Een vector heeft een grootte en een richting. Daarom staat er een pijltje boven de <i>F</i>.' },
    { id: 't03', v: 'Een vliegtuig vliegt met constante snelheid rechtdoor. Wat geldt voor de krachten op het vliegtuig?', o: ['De liftkracht is gelijk aan de zwaartekracht en de motorkracht is gelijk aan de luchtweerstandskracht', 'De liftkracht is gelijk aan de zwaartekracht en de motorkracht is groter dan de luchtweerstandskracht', 'De liftkracht is groter dan de zwaartekracht en de motorkracht is gelijk aan de luchtweerstandskracht', 'Er werken geen krachten op het vliegtuig'], a: 0, fb: [null, 'Dan zou het vliegtuig versnellen.', 'Dan zou het vliegtuig stijgen (versnellen omhoog).', 'Er werken wel krachten, maar ze heffen elkaar op.'], uitleg: 'Constante snelheid → <i>F</i><sub>res</sub> = 0 N: een evenwicht van krachten (figuur 7.1).' },
    { id: 't04', v: 'Wanneer heeft een voorwerp een grotere traagheid?', o: ['Als het een grotere massa heeft', 'Als het een grotere snelheid heeft', 'Als er een grotere kracht op werkt', 'Als het langzamer beweegt'], a: 0, fb: [null, 'Traagheid hangt niet af van de snelheid.', 'Traagheid is een eigenschap van het voorwerp zelf.', 'Traagheid hangt niet af van de snelheid.'], uitleg: 'Hoe meer massa, hoe groter de traagheid: er is dan meer kracht nodig om de snelheid te veranderen.' },
    { id: 't05', v: 'In welke richting wijst de versnelling van een voorwerp?', o: ['In de richting van de resulterende kracht', 'Altijd in de bewegingsrichting', 'Altijd tegen de bewegingsrichting in', 'Loodrecht op de resulterende kracht'], a: 0, fb: [null, 'Bij afremmen wijst de versnelling tegen de beweging in.', 'Bij optrekken wijst de versnelling met de beweging mee.', 'De versnelling en de resulterende kracht hebben dezelfde richting.'], uitleg: '<i>F</i><sub>res</sub> = <i>m</i><i>a</i>: de versnelling heeft dezelfde richting als de resulterende kracht.' },
    { id: 't06', v: 'Wat betekent de formule <i>F</i><sub>AB</sub> = −<i>F</i><sub>BA</sub>?', o: ['De kracht van A op B is even groot als die van B op A, maar tegengesteld gericht', 'De kracht van A op B is altijd groter dan die van B op A en tegengesteld gericht', 'De krachten van A op B en van B op A heffen elkaar op, dus er beweegt nooit iets', 'A en B hebben dezelfde massa'], a: 0, fb: [null, 'Ze zijn precies even groot.', 'Ze werken op verschillende voorwerpen, dus ze heffen elkaar niet op.', 'Over de massa zegt de formule niets.'], uitleg: 'Derde wet: actiekracht en reactiekracht zijn even groot en tegengesteld, en werken op verschillende voorwerpen.' },
    { id: 't07', v: 'Het achterwiel van een crossmotor duwt de grond naar achteren. Waardoor versnelt de motor naar voren?', o: ['Door de reactiekracht van de grond op het wiel', 'Door de kracht van het wiel op de grond', 'Door de zwaartekracht op de motor', 'Door de normaalkracht op de motor'], a: 0, fb: [null, 'Die kracht werkt op de grond, niet op de motor.', 'De zwaartekracht werkt omlaag.', 'De normaalkracht werkt omhoog.'], uitleg: 'Het wiel oefent een kracht op de grond uit; volgens de derde wet oefent de grond een even grote kracht naar voren uit op het wiel.' },
    { id: 't08', v: 'Een passagier zit in een auto die optrekt. Welke kracht oefent de passagier op de autostoel uit?', o: ['Een kracht naar achteren, even groot als de kracht van de stoel op de passagier', 'Een kracht naar voren, even groot als de kracht van de stoel op de passagier', 'Geen kracht, want de passagier zit stil in de auto', 'Een kracht naar achteren, groter dan de kracht van de stoel op de passagier'], a: 0, fb: [null, 'De reactiekracht is tegengesteld gericht.', 'De passagier versnelt mee, dus er werkt wel een kracht.', 'Actie en reactie zijn even groot.'], uitleg: 'De stoel duwt de passagier naar voren (<i>F</i><sub>res</sub> = <i>ma</i>); de passagier duwt de stoel even hard naar achteren (voorbeeld 1).' },
    { id: 't09', v: 'Wat is het verschil tussen het gewicht en de zwaartekracht?', o: ['Het gewicht werkt op de ondergrond, de zwaartekracht werkt op jou', 'Er is geen verschil', 'Het gewicht is in kg, de zwaartekracht in N', 'De zwaartekracht werkt op de ondergrond, het gewicht op jou'], a: 0, fb: [null, 'Ze zijn vaak even groot, maar werken op verschillende voorwerpen.', 'Beide zijn krachten in newton.', 'Precies andersom.'], uitleg: 'De aarde trekt aan jou (zwaartekracht). Jij drukt op de vloer (gewicht). Het gewicht vormt een krachtenpaar met de normaalkracht.' },
    { id: 't10', v: 'Waarom is een vliegtuig moeilijker van snelheid te veranderen dan een auto?', o: ['Het vliegtuig heeft meer massa en dus een grotere traagheid', 'Het vliegtuig gaat sneller, en snelheid geeft extra traagheid', 'Op het vliegtuig werkt geen zwaartekracht', 'Het vliegtuig heeft een grotere motorkracht dan de auto'], a: 0, uitleg: 'Meer massa → grotere traagheid → meer kracht nodig voor dezelfde snelheidsverandering.' }
    ].concat(T.neem('v4h3-2', 'theorie', ['t07', 't09']).map(x => Object.assign(x, { id: 'n2-' + x.id })),
      T.neem('v4h3-3', 'theorie', ['t01', 't03', 't04', 't06']).map(x => Object.assign(x, { id: 'n3-' + x.id })),
      T.neem('v4h3-4', 'theorie', ['t04', 't05', 't07', 't08']).map(x => Object.assign(x, { id: 'n4-' + x.id }))) },

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eén stap: <i>F</i><sub>res</sub> = <i>ma</i>, <i>a</i> = Δ<i>v</i>/Δ<i>t</i>, gewicht en schuifwrijving.',
    templates: T.neem('v4h3-3', 'basis', ['b-a', 'b-avt', 'b-rem']).concat(T.neem('v4h3-4', 'basis', ['b-gewicht'])).concat([
    { id: 'b-pass', titel: 'Kracht van een passagier op de stoel', gen(H) {
        const v1 = H.int(2, 6) * 5, v2 = v1 + H.int(2, 5) * 5, t = H.n(4.0, 9.0, 2), m = H.int(55, 95); const a = (v2 - v1) / t.v, F = m * a;
        return { tekst: `Een auto versnelt van ${v1} m s⁻¹ naar ${v2} m s⁻¹ in ${t.t} s. Een passagier heeft een massa van ${m} kg.<br>Bereken de kracht die de passagier op de autostoel uitoefent.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[a, 'Dat is de versnelling; vermenigvuldig nog met de massa.'], [m * G, 'Dat is de zwaartekracht. Gevraagd is de kracht in de bewegingsrichting.']],
          uitleg: H.uitw([`Δ<i>v</i> = ${v2} − ${v1} = ${v2 - v1} m s⁻¹`, `Δ<i>t</i> = ${t.t} s`, `<i>m</i> = ${m} kg`], 'kracht van de passagier op de stoel', [`<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${v2 - v1} / ${t.t} = ${H.f(a, 3)} m s⁻²`, `${Fres} = <i>ma</i> = ${m} × ${H.f(a, 3)} = ${H.f(F, 3)} N`, 'Derde wet: de passagier duwt even hard (naar achteren) op de stoel.']) }; } },
    { id: 'b-wrijf', titel: 'Maximale schuifwrijvingskracht', gen(H) {
        const m = H.int(50, 95), f = H.kies([0.30, 0.40, 0.50, 0.60, 0.70, 0.80]); const F = f * m * G;
        return { tekst: `Een fietser met fiets heeft een massa van ${m} kg. De schuifwrijvingscoëfficiënt tussen de band en de weg is ${H.f(f, 2)}.<br>Voor de maximale schuifwrijvingskracht geldt: <i>F</i><sub>w,s,max</sub> = <i>f</i>·${FN}.<br>Bereken de maximale schuifwrijvingskracht van de weg op de banden.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[f * m, 'Vul voor de normaalkracht <i>F</i><sub>N</sub> = <i>mg</i> in, niet de massa.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>f</i> = ${H.f(f, 2)}`], '<i>F</i><sub>w,s,max</sub>', [`${FN} = ${Fz} = <i>mg</i> = ${m} × 9,81 = ${H.f(m * G, 3)} N`, `<i>F</i><sub>w,s,max</sub> = <i>f</i>·${FN} = ${H.f(f, 2)} × ${H.f(m * G, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'b-spier', titel: 'Spierkracht van een optrekkende fietser', gen(H) {
        const m = H.int(70, 95), Fw = H.int(15, 35), a = H.n(0.50, 1.50, 2); const F = m * a.v + Fw;
        return { tekst: `Een fietser (met fiets ${m} kg) trekt op met een versnelling van ${a.t} m s⁻². De totale weerstandskracht is ${Fw} N.<br>Bereken de spierkracht (de voortstuwende kracht) van de fietser.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[m * a.v, 'Dat is de resulterende kracht. De spierkracht moet ook de weerstand overwinnen.'], [m * a.v - Fw, 'De weerstand werkt tegen: tel hem op bij de resulterende kracht.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>a</i> = ${a.t} m s⁻²`, `<i>F</i><sub>w</sub> = ${Fw} N`], '<i>F</i><sub>spier</sub>', [`${Fres} = <i>ma</i> = ${m} × ${a.t} = ${H.f(m * a.v, 3)} N`, `${Fres} = <i>F</i><sub>spier</sub> − <i>F</i><sub>w</sub> → <i>F</i><sub>spier</sub> = ${H.f(m * a.v, 3)} + ${Fw} = ${H.f(F, 3)} N`]) }; } },
    { id: 'b-raak', titel: 'Versnelling uit een raaklijn → kracht', gen(H) {
        const vmax = H.int(6, 9), tau = H.kies([0.8, 1.0, 1.2]), m = H.int(55, 85); const f = t => vmax * (1 - Math.exp(-t / tau));
        const r = V.raak(f, 0, { x: [0, 10], y: [0, vmax + 1] }), a = vmax / tau, ae = (r.seg[1][1] - r.seg[0][1]) / (r.seg[1][0] - r.seg[0][0]), F = m * ae;
        const fig = V.diagram({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: vmax + 1, stap: 0.5, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [V.kromme(f, 0, 10)], raak: r.seg });
        return { tekst: `Hiernaast staat het (<i>v</i>,<i>t</i>)-diagram van een sprinter (${m} kg) bij de start. De raaklijn op <i>t</i> = 0 s is getekend.<br>Bepaal de resulterende kracht op de sprinter op <i>t</i> = 0 s.`, fig, antw: F, dim: 'F', sig: 2, eenheid: 'N', marge: 0.08,
          valk: [[ae, 'Dat is de versnelling; vermenigvuldig nog met de massa.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `raaklijn door (0 s; 0 m s⁻¹) en (${H.f(r.seg[1][0], 2)} s; ${H.f(r.seg[1][1], 2)} m s⁻¹)`], `${Fres} op <i>t</i> = 0 s`, [`<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${H.f(r.seg[1][1], 2)} / ${H.f(r.seg[1][0], 2)} = ${H.f(ae, 3)} m s⁻²`, `${Fres} = <i>ma</i> = ${m} × ${H.f(ae, 3)} = ${H.f(F, 3)} N`]) }; } }
  ]) },

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Verklaar bewegingen met de drie wetten van Newton.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een parachutist daalt met constante snelheid.<br><b>Hoe groot is de luchtweerstandskracht vergeleken met de zwaartekracht?</b>', o1: ['Even groot', 'Kleiner', 'Groter'], a1: 0, o2: ['Bij constante snelheid is de resulterende kracht nul (eerste wet)', 'De parachutist valt, dus de zwaartekracht moet groter zijn', 'Hij beweegt omlaag, dus de luchtweerstand is groter', 'De luchtweerstand is altijd even groot als de zwaartekracht'], a2: 0, fb1: [null, 'Dan zou hij nog versnellen.', 'Dan zou hij afremmen.'], fb2: [null, 'Bewegen kan ook zonder resulterende kracht.', 'Een grotere luchtweerstand zou hem afremmen.', 'Vlak na het springen is de luchtweerstand nog klein.'], uitleg: 'Tijdens de val neemt de luchtweerstand toe tot hij even groot is als de zwaartekracht. Dan is <i>F</i><sub>res</sub> = 0 en is de snelheid constant.' },
    { id: 'u02', type: 'twee', v: 'Je zit in een trein die plotseling hard remt.<br><b>Wat gebeurt er met jou?</b>', o1: ['Je schiet naar voren', 'Je wordt naar achteren gedrukt', 'Er gebeurt niets'], a1: 0, o2: ['Op jou werkt (bijna) geen remkracht, dus je behoudt je snelheid (traagheid)', 'De trein duwt je via de rugleuning naar voren, met een kracht gelijk aan de remkracht', 'Er werkt tijdens het remmen een extra kracht naar voren op je (traagheidskracht)', 'De remkracht op de trein werkt ook op jou'], a2: 0, fb1: [null, 'Dat gebeurt bij optrekken.', 'Jij remt niet mee af, de trein wel.'], fb2: [null, 'De trein remt juist af.', 'Er is geen kracht naar voren: je beweegt gewoon door.', 'De remkracht werkt op de trein, niet op jou.'], uitleg: 'Wet van de traagheid: jouw bewegingstoestand verandert niet zolang er geen kracht op je werkt. De trein remt, jij gaat door.' },
    { id: 'u03', type: 'twee', v: 'Je glijdt uit op een ijsvloer als je wilt gaan lopen.<br><b>Waarom?</b>', o1: ['De vloer kan maar een kleine kracht naar voren op je uitoefenen', 'Op ijs geldt de derde wet van Newton niet, dus er is geen reactiekracht', 'De zwaartekracht op jou is op ijs veel kleiner dan op een gewone vloer'], a1: 0, o2: ['De maximale schuifwrijvingskracht is op ijs heel klein', 'Je zet je op ijs vanzelf af met een te kleine spierkracht', 'De normaalkracht is op een gladde ijsvloer bijna nul', 'IJs heeft geen massa'], a2: 0, fb1: [null, 'De derde wet geldt altijd.', 'De zwaartekracht is gewoon <i>mg</i>.'], fb2: [null, 'Je afzetkracht is juist te groot voor de kleine wrijving.', 'De normaalkracht is gewoon even groot als de zwaartekracht.', 'Daar gaat het niet om.'], uitleg: 'Bij lopen duw je de vloer naar achteren; de vloer duwt je naar voren met een wrijvingskracht. Op ijs is die maximaal heel klein, dus je voet schuift weg.' },
    { id: 'u04', type: 'twee', v: 'Bij touwtrekken staan beide teams even stil, terwijl ze allebei hard trekken.<br><b>Wanneer gaat het touw naar jouw kant?</b>', o1: ['Als jouw kracht op het touw groter wordt dan die van de tegenstander', 'Nooit, want actie = reactie: beide teams trekken altijd even hard aan elkaar', 'Als je team samen een grotere massa heeft dan het team van de tegenstander'], a1: 0, o2: ['Dan is de resulterende kracht op het touw niet meer nul', 'Dan wordt de reactiekracht van het touw kleiner', 'Massa bepaalt wie wint', 'De derde wet zorgt dat het touw altijd stilstaat'], a2: 0, fb1: [null, 'Actie en reactie werken op verschillende voorwerpen.', 'Een grotere massa helpt alleen als de wrijving met de grond daardoor groter wordt.'], fb2: [null, 'Kijk naar de krachten óp het touw.', 'De massa alleen bepaalt het niet.', 'De derde wet gaat over krachtenparen, niet over het touw als geheel.'], uitleg: 'Op het touw werken twee krachten: één van elk team. Zolang die even groot zijn is <i>F</i><sub>res</sub> = 0. Wordt jouw kracht groter (en kan de grond jou die wrijving geven), dan versnelt het touw naar jou.' },
    { id: 'u05', type: 'twee', v: 'In de valtoren van Bremen valt een capsule in een vacuümbuis vrij omlaag.<br><b>Wat merken voorwerpen in de capsule tijdens de val?</b>', o1: ['Ze zijn gewichtloos', 'Ze worden zwaarder', 'Ze worden tegen de bodem gedrukt'], a1: 0, o2: ['Alles valt even snel, dus niets drukt op de bodem', 'In vacuüm werkt geen zwaartekracht', 'De luchtweerstand is weggehaald, dus de zwaartekracht ook', 'Hun massa wordt nul'], a2: 0, fb1: [null, 'Ze vallen met dezelfde versnelling als de capsule.', 'De bodem valt even snel weg.'], fb2: [null, 'Ook in vacuüm werkt de zwaartekracht.', 'Zonder lucht is er alleen geen luchtweerstand.', 'Massa verandert niet.'], uitleg: 'Op de capsule en de inhoud werkt alleen de zwaartekracht: een vrije val. Alles valt even snel, er is geen kracht op de ondergrond: gewichtloos.' },
    { id: 'u06', type: 'twee', v: 'Onderaan een ‘vertical drop coaster’ gaat het karretje een bocht door. De inzittenden worden in hun stoel gedrukt.<br><b>Waar moet de baan het stevigst zijn?</b>', o1: ['Bij het ingaan van de bocht', 'Bij het verlaten van de bocht', 'Overal even stevig'], a1: 0, o2: ['Daar is de snelheid het grootst, dus is er een grote kracht nodig om de richting te veranderen', 'Daar is de zwaartekracht het grootst, omdat het karretje van een grote hoogte is gevallen', 'Aan het eind van de bocht werkt geen zwaartekracht meer', 'De massa van het karretje is daar het grootst, omdat de inzittenden in hun stoel gedrukt worden'], a2: 0, fb1: [null, 'Daar is het karretje al afgeremd.', 'De benodigde kracht hangt af van de snelheid.'], fb2: [null, 'De zwaartekracht is overal gelijk.', 'De zwaartekracht werkt altijd.', 'De massa verandert niet.'], uitleg: 'Bij het ingaan van de bocht is de snelheid maximaal. Om de richting van een grote snelheid te veranderen is een grote resulterende kracht nodig; die levert de baan.' },
    { id: 'u07', type: 'twee', v: 'Een kist staat op de vloer van een lift. De lift versnelt omhoog.<br><b>Wat gebeurt er met de zwaartekracht op de kist?</b>', o1: ['Die blijft gelijk', 'Die wordt groter', 'Die wordt kleiner'], a1: 0, o2: ['De zwaartekracht hangt alleen af van <i>m</i> en <i>g</i>', 'De kist drukt harder op de vloer, dus de zwaartekracht neemt toe', 'Bij versnellen omhoog werkt de zwaartekracht minder', 'De normaalkracht en de zwaartekracht zijn altijd gelijk'], a2: 0, fb1: [null, 'Het gewicht en de normaalkracht worden groter, de zwaartekracht niet.', 'De zwaartekracht verandert niet door de lift.'], fb2: [null, 'Dat is het gewicht, niet de zwaartekracht.', 'De zwaartekracht verandert niet.', 'Bij een versnelling omhoog is <i>F</i><sub>N</sub> groter dan <i>F</i><sub>z</sub>.'], uitleg: 'De zwaartekracht <i>F</i><sub>z</sub> = <i>mg</i> blijft gelijk. Het gewicht en de normaalkracht worden groter, want <i>F</i><sub>N</sub> − <i>F</i><sub>z</sub> = <i>ma</i>.' },
    { id: 'u08', v: 'Een kist staat stil op de grond. Welke twee krachten heffen elkaar op?', o: ['De zwaartekracht en de normaalkracht op de kist', 'Het gewicht en de normaalkracht', 'Het gewicht en de zwaartekracht', 'De zwaartekracht op de kist en de kracht van de kist op de aarde'], a: 0, fb: [null, 'Die vormen een krachtenpaar en werken op verschillende voorwerpen.', 'Het gewicht werkt op de grond, de zwaartekracht op de kist.', 'Dat is ook een krachtenpaar: verschillende voorwerpen.'], uitleg: 'Alleen krachten op hetzelfde voorwerp kunnen elkaar opheffen: <i>F</i><sub>z</sub> en <i>F</i><sub>N</sub> werken allebei op de kist.' }
    ].concat(T.neem('v4h3-2', 'uitleg', ['u04', 'u09']).map(x => Object.assign(x, { id: 'n2-' + x.id })),
      T.neem('v4h3-3', 'uitleg', ['u02', 'u06']).map(x => Object.assign(x, { id: 'n3-' + x.id })),
      T.neem('v4h3-4', 'uitleg', ['u01', 'u02', 'u04', 'u10', 'u11']).map(x => Object.assign(x, { id: 'n4-' + x.id }))) },

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meerdere stappen: diagrammen, wrijving, vrije val, luchtweerstand.',
    templates: [
    { id: 'g-fietsvt', titel: '(<i>v</i>,<i>t</i>)-diagram: spierkracht van een fietser', steun: ['b-spier'], gen(H) {
        const m = H.int(70, 95), Fw = H.int(16, 30), t1 = H.kies([4, 5, 6]), v1 = H.kies([3.5, 4.0, 4.5, 5.0]); const a = v1 / t1, F = m * a + Fw;
        const fig = V.diagram({ x: { max: 8, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 6, stap: 0.5, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [[[0, 0], [t1, v1], [8, v1]]] });
        return { tekst: `Een fietser (met fiets ${m} kg) trekt eenparig versneld op vanuit stilstand; zie het (<i>v</i>,<i>t</i>)-diagram. De rolweerstandskracht is ${Fw} N; verwaarloos de luchtweerstand.<br>Bepaal de spierkracht van de fietser tijdens het optrekken.`, fig, antw: F, dim: 'F', sig: 2, eenheid: 'N', marge: 0.04,
          valk: [[m * a, 'Dat is de resulterende kracht. Tel de rolweerstand er nog bij op.'], [Fw, 'Dat is de spierkracht ná het optrekken (constante snelheid).']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>F</i><sub>w,r</sub> = ${Fw} N`, `uit het diagram: Δ<i>v</i> = ${H.f(v1, 2)} m s⁻¹ in Δ<i>t</i> = ${t1} s`], '<i>F</i><sub>spier</sub>', [`<i>a</i> = ${H.f(v1, 2)} / ${t1} = ${H.f(a, 3)} m s⁻²`, `${Fres} = <i>ma</i> = ${m} × ${H.f(a, 3)} = ${H.f(m * a, 3)} N`, `<i>F</i><sub>spier</sub> = ${Fres} + <i>F</i><sub>w,r</sub> = ${H.f(m * a, 3)} + ${Fw} = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-sprintf', titel: 'Sprinter: minimale schuifwrijvingscoëfficiënt', steun: ['b-raak', 'b-wrijf'], gen(H) {
        const vmax = H.int(6, 9), tau = H.kies([0.8, 1.0, 1.2]), m = H.int(55, 85); const f = t => vmax * (1 - Math.exp(-t / tau));
        const r = V.raak(f, 0, { x: [0, 10], y: [0, vmax + 1] }), ae = r.seg[1][1] / r.seg[1][0], Fa = m * ae, fc = Fa / (m * G);
        const fig = V.diagram({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: vmax + 1, stap: 0.5, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [V.kromme(f, 0, 10)], raak: r.seg });
        return { tekst: `Het (<i>v</i>,<i>t</i>)-diagram hoort bij een sprinter (${m} kg) bij de start; de raaklijn op <i>t</i> = 0 s is getekend. De afzetkracht is de schuifwrijvingskracht van de baan op de voet. Verwaarloos de luchtweerstand.<br>Voor de maximale schuifwrijvingskracht geldt: <i>F</i><sub>w,s,max</sub> = <i>f</i>·${FN}.<br>Bepaal hoe groot de schuifwrijvingscoëfficiënt <i>f</i> minimaal moet zijn.`, fig, antw: fc, dim: '-', sig: 2, marge: 0.08,
          valk: [[Fa / m, 'Deel de afzetkracht door de normaalkracht <i>mg</i>, niet door <i>m</i>.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `raaklijn: Δ<i>v</i> = ${H.f(r.seg[1][1], 2)} m s⁻¹ in ${H.f(r.seg[1][0], 2)} s`], '<i>f</i>', [`<i>a</i> = ${H.f(ae, 3)} m s⁻² → <i>F</i><sub>afzet</sub> = <i>ma</i> = ${H.f(Fa, 3)} N`, `${FN} = <i>mg</i> = ${H.f(m * G, 3)} N`, `<i>F</i><sub>afzet</sub> ≤ <i>f</i>·${FN} → <i>f</i> ≥ ${H.f(Fa, 3)} / ${H.f(m * G, 3)} = ${H.f(fc, 3)}`]) }; } },
    { id: 'g-coaster', titel: 'Achtbaan: kracht van de stoel in de bocht', steun: ['b-a'], gen(H) {
        const n = H.kies([2, 3, 4]), m = H.int(50, 90); const Fstoel = m * (n + 1) * G;
        return { tekst: `Onderaan een ‘vertical drop coaster’ gaat het karretje door een bocht. De inzittenden krijgen daar een versnelling van ${n}<i>g</i> recht omhoog (<i>g</i> = 9,81 m s⁻²). Een inzittende heeft een massa van ${m} kg.<br>Bereken de kracht van de stoel op deze inzittende onderin de bocht.`, antw: Fstoel, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
          valk: [[m * n * G, 'Dat is de resulterende kracht. De stoel moet ook de zwaartekracht compenseren.'], [m * (n - 1) * G, 'De zwaartekracht werkt omlaag: tel hem op bij de resulterende kracht.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>a</i> = ${n}<i>g</i> = ${H.f(n * G, 3)} m s⁻² (omhoog)`], '<i>F</i><sub>stoel</sub>', [`${Fres} = <i>ma</i> = ${m} × ${H.f(n * G, 3)} = ${H.f(m * n * G, 3)} N (omhoog)`, `${Fres} = <i>F</i><sub>stoel</sub> − ${Fz} → <i>F</i><sub>stoel</sub> = ${H.f(m * n * G, 3)} + ${H.f(m * G, 3)} = ${H.f(Fstoel, 3)} N`]) }; } },
    { id: 'g-valtoren', titel: 'Valtoren: afremmen in een vangnet', steun: ['b-a'], gen(H) {
        const t = H.n(3.5, 5.0, 3), tr = H.n(0.12, 0.25, 2), m = H.int(40, 90); const v = G * t.v, a = v / tr.v, F = m * a + m * G;
        return { tekst: `Een capsule (${m} kg) valt in een vacuüm valtoren ${t.t} s lang vrij omlaag. Daarna wordt hij in ${tr.t} s eenparig tot stilstand afgeremd in een vangnet.<br>Bereken de remkracht van het vangnet op de capsule.`, antw: F, dim: 'F', sig: 2, eenheid: 'kN',
          valk: [[m * a, 'Dat is de resulterende kracht. Tijdens het remmen werkt de zwaartekracht ook nog: tel <i>mg</i> erbij op.'], [m * a - m * G, 'De zwaartekracht werkt omlaag, tegen de remkracht in: tel hem op.']],
          uitleg: H.uitw([`vrije val: Δ<i>t</i> = ${t.t} s`, `remmen: Δ<i>t</i> = ${tr.t} s, <i>m</i> = ${m} kg`], '<i>F</i><sub>rem</sub>', [`snelheid na de val: <i>v</i> = <i>g</i>Δ<i>t</i> = 9,81 × ${t.t} = ${H.f(v, 3)} m s⁻¹`, `vertraging: <i>a</i> = ${H.f(v, 3)} / ${tr.t} = ${H.f(a, 3)} m s⁻²`, `${Fres} = <i>ma</i> = ${H.f(m * a, 3)} N (omhoog)`, `<i>F</i><sub>rem</sub> = ${Fres} + ${Fz} = ${H.f(m * a, 3)} + ${H.f(m * G, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-cw', titel: 'Auto met constante snelheid: <i>C</i><sub>w</sub>', steun: ['b-spier'], gen(H) {
        const v = H.kies([90, 100, 108, 120, 130, 144]), A = H.n(0.55, 0.75, 3), Cw = H.kies([0.28, 0.30, 0.32, 0.35]), Fr = H.int(30, 90) * 10; const vs = v / 3.6, Fl = 0.5 * T.RHO * Cw * A.v * vs * vs, Fm = Math.round((Fr + Fl) / 10) * 10, Cwm = 2 * (Fm - Fr) / (T.RHO * A.v * vs * vs);
        return { tekst: `Een auto rijdt met een constante snelheid van ${v} km h⁻¹. De motorkracht is ${Fm} N en de rolweerstandskracht is ${Fr} N. Het frontale oppervlak is ${A.t} m².<br>Voor de luchtweerstandskracht geldt <i>F</i><sub>w,l</sub> = ½<i>ρC</i><sub>w</sub><i>Av</i>². Zoek de dichtheid van lucht op in BiNaS (tabel 12).<br>Bereken de <i>C</i><sub>w</sub>-waarde van de auto.`, antw: Cwm, dim: '-', sig: 2,
          valk: [[2 * Fm / (T.RHO * A.v * vs * vs), 'Trek eerst de rolweerstand af van de motorkracht.'], [2 * (Fm - Fr) / (T.RHO * A.v * v * v), 'Reken de snelheid eerst om naar m s⁻¹.']],
          uitleg: H.uitw([`<i>v</i> = ${v} km h⁻¹ = ${H.f(vs, 3)} m s⁻¹`, `<i>F</i><sub>motor</sub> = ${Fm} N, <i>F</i><sub>w,r</sub> = ${Fr} N`, `<i>A</i> = ${A.t} m², <i>ρ</i> = 1,293 kg m⁻³`], '<i>C</i><sub>w</sub>', ['constante snelheid → <i>F</i><sub>res</sub> = 0', `<i>F</i><sub>w,l</sub> = ${Fm} − ${Fr} = ${Fm - Fr} N`, `<i>C</i><sub>w</sub> = 2<i>F</i><sub>w,l</sub>/(<i>ρAv</i>²) = 2 × ${Fm - Fr} / (1,293 × ${A.t} × ${H.f(vs, 3)}²) = ${H.f(Cwm, 3)}`]) }; } },
    { id: 'g-veer', titel: 'Telefoon aan een veer: hoogte boven de grond', steun: ['b-a'], gen(H) {
        const C = H.kies([30, 40, 50, 60, 80]), m = H.int(150, 320), h0 = H.int(30, 60); const u = m / 1000 * G / C, h = h0 / 100 - u;
        if (h < 0.05) return this.gen(H);
        return { tekst: `Een onbelaste veer (<i>C</i> = ${C} N m⁻¹) hangt met de onderkant ${h0} cm boven de grond. Er wordt een telefoon van ${m} g aan gehangen; de telefoon hangt daarna stil.<br>Voor de veerkracht geldt <i>F</i><sub>veer</sub> = <i>Cu</i>.<br>Bereken hoe hoog de onderkant van de veer dan boven de grond is.`, antw: h, dim: 'L', sig: 2, eenheid: 'cm',
          valk: [[u, 'Dat is de uitrekking. Gevraagd is de hoogte boven de grond.'], [h0 / 100 - m * G / C, 'Reken de massa eerst om naar kg.']],
          uitleg: H.uitw([`<i>C</i> = ${C} N m⁻¹, <i>m</i> = ${m} g = ${H.f(m / 1000, 3)} kg`, `beginhoogte ${h0} cm`], 'hoogte onderkant', [`evenwicht: <i>F</i><sub>veer</sub> = ${Fz} = ${H.f(m / 1000, 3)} × 9,81 = ${H.f(m / 1000 * G, 3)} N`, `<i>u</i> = <i>F</i>/<i>C</i> = ${H.f(m / 1000 * G, 3)} / ${C} = ${H.f(u, 3)} m = ${H.f(u * 100, 3)} cm`, `hoogte = ${h0} − ${H.f(u * 100, 3)} = ${H.f(h * 100, 3)} cm`]) }; } },
    /* VWO-EXTRA */
    { id: 'g-record', titel: 'Recordauto: maximumsnelheid uit <i>F</i><sub>w</sub> = <i>kv</i>²', steun: ['b-a'], gen(H) {
        const m = H.int(15, 20) * 100, v = H.int(80, 120), a = H.n(0.6, 1.4, 2), Fm = H.n(3.0, 4.0, 2), Fe = H.n(2.6, 3.0, 2); const k = (Fm.v * 1000 - m * a.v) / (v * v), vmax = Math.sqrt(Fe.v * 1000 / k);
        if (k <= 0 || vmax < v * 1.05) return this.gen(H);
        return { tekst: `Een recordauto (${m} kg) rijdt op een zoutvlakte. Op een bepaald moment is de snelheid ${v} m s⁻¹, de versnelling ${a.t} m s⁻² en de motorkracht ${Fm.t} kN. Neem aan dat alleen de luchtweerstand tegenwerkt, met <i>F</i><sub>w</sub> = <i>kv</i>² (<i>k</i> is constant).<br>Even later is de motorkracht gedaald tot ${Fe.t} kN.<br>Bereken de maximumsnelheid die de auto met deze motorkracht kan halen.`, antw: vmax, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[Math.sqrt(Fe.v * 1000 / (Fm.v * 1000 / (v * v))), 'Bij de bepaling van <i>k</i> moet je de resulterende kracht <i>ma</i> eerst van de motorkracht aftrekken.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>v</i> = ${v} m s⁻¹, <i>a</i> = ${a.t} m s⁻²`, `<i>F</i><sub>motor</sub> = ${Fm.t} kN, later ${Fe.t} kN`], '<i>v</i><sub>max</sub>', [`${Fres} = <i>ma</i> = ${m} × ${a.t} = ${H.f(m * a.v, 3)} N`, `<i>F</i><sub>w</sub> = <i>F</i><sub>motor</sub> − ${Fres} = ${H.f(Fm.v * 1000, 3)} − ${H.f(m * a.v, 3)} = ${H.f(Fm.v * 1000 - m * a.v, 3)} N`, `<i>k</i> = <i>F</i><sub>w</sub>/<i>v</i>² = ${H.f(Fm.v * 1000 - m * a.v, 3)} / ${v}² = ${H.f(k, 3)} N s² m⁻²`, `maximumsnelheid: <i>F</i><sub>w</sub> = <i>F</i><sub>motor</sub> → <i>v</i> = √(${H.f(Fe.v * 1000, 3)} / ${H.f(k, 3)}) = ${H.f(vmax, 3)} m s⁻¹`]) }; } },
    { id: 'g-remweg', titel: 'Afremmen met maximale wrijving: remweg', steun: ['b-wrijf'], gen(H) {
        const f = H.kies([0.50, 0.60, 0.70, 0.80]), v = H.kies([50, 60, 72, 80, 90, 100]); const a = f * G, vs = v / 3.6, t = vs / a, s = vs / 2 * t;
        return { tekst: `Een auto rijdt met ${v} km h⁻¹ en remt met geblokkeerde wielen tot stilstand. De remkracht is de maximale schuifwrijvingskracht <i>F</i><sub>w,s,max</sub> = <i>f</i>·${FN} met <i>f</i> = ${H.f(f, 2)}. De massa van de auto is niet gegeven.<br>Bereken de remweg.`, antw: s, dim: 'L', sig: 2, eenheid: 'm',
          valk: [[vs * t, 'De gemiddelde snelheid tijdens het remmen is de helft van de beginsnelheid.'], [v / 2 * (v / a), 'Reken de snelheid eerst om naar m s⁻¹.']],
          uitleg: H.uitw([`<i>v</i><sub>begin</sub> = ${v} km h⁻¹ = ${H.f(vs, 3)} m s⁻¹`, `<i>f</i> = ${H.f(f, 2)}`], '<i>s</i>', [`<i>F</i><sub>rem</sub> = <i>f</i>·<i>mg</i> = <i>ma</i> → <i>a</i> = <i>fg</i> = ${H.f(f, 2)} × 9,81 = ${H.f(a, 3)} m s⁻² (de massa valt weg)`, `<i>t</i> = Δ<i>v</i>/<i>a</i> = ${H.f(vs, 3)} / ${H.f(a, 3)} = ${H.f(t, 3)} s`, `<i>v</i><sub>gem</sub> = ${H.f(vs / 2, 3)} m s⁻¹ → <i>s</i> = <i>v</i><sub>gem</sub>·<i>t</i> = ${H.f(s, 3)} m`]) }; } }
    /* /VWO-EXTRA */
    ] }
  ]
});
})();
