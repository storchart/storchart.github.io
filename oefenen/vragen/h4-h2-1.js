/* Individueel oefenen – HAVO 4 · H2 Elektriciteit · §2.1 Spanning en stroomsterkte
   Bron: Polaris natuurkunde havo 4, blz. 42–47. Opbouw en sjabloonformaat: zie v5-h8-1.js en h4-h3-1.js.
   Dit bestand definieert ook window.H4H2 (schakelschema's en symbolen), gebruikt door alle H2-bestanden
   en de H2-toets: laad h4-h2-1.js dus als eerste van hoofdstuk 2. */
window.OEFENSETS = window.OEFENSETS || {};

/* ═══════════ Schakelschema's (SVG) ═══════════
   net = { t:'ser'|'par', e:[ … ] } of een component:
   {t:'R', l:'25 Ω', n:'R₁'}  weerstand        {t:'ntc'|'ldr'|'reg', l, n}  NTC, LDR, regelbare weerstand
   {t:'L', n:'lampje'}       lampje           {t:'A'|'V', l:'0,25 A'}      stroom-/spanningsmeter
   {t:'draad'}               stuk draad
   schema(net, {bron:'6,0 V', onder:[component, …]}) → complete kring met spanningsbron onderaan. */
window.H4H2 = (function () {
  const SZ = { R: [84, 54], ntc: [84, 58], ldr: [84, 62], reg: [84, 58], L: [56, 46], A: [56, 48], V: [56, 48], draad: [36, 30] };
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  function maat(e) {
    if (e.t === 'ser') { const m = e.e.map(maat); return { w: m.reduce((a, b) => a + b.w, 0), h: Math.max(...m.map(x => x.h)) }; }
    if (e.t === 'par') { const m = e.e.map(maat); return { w: Math.max(...m.map(x => x.w)) + 28, h: m.reduce((a, b) => a + b.h, 0) + 8 * (m.length - 1) }; }
    const s = SZ[e.t]; return { w: s[0], h: s[1] };
  }
  const L = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  const T = (x, y, t, o) => `<text x="${x}" y="${y}" font-size="${(o && o.fs) || 12}" text-anchor="middle" stroke="none" fill="#222"${o && o.it ? ' font-style="italic"' : ''}>${esc(t)}</text>`;
  const stip = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#333"/>`;
  function comp(e, x0, w, yc) {
    const cx = x0 + w / 2; let s = '';
    const doos = (lab) => `<rect x="${cx - 26}" y="${yc - 10}" width="52" height="20" fill="#fff"/>` + (lab ? T(cx, yc + 4, lab, { fs: 11 }) : '');
    const naam = e.n ? T(cx, yc + 26, e.n, { it: true, fs: 12 }) : '';
    if (['R', 'ntc', 'ldr', 'reg'].includes(e.t)) {
      s += L(x0, yc, cx - 26, yc) + L(cx + 26, yc, x0 + w, yc) + doos(e.t === 'R' ? e.l : '');
      if (e.t === 'ntc') s += `<polyline points="${cx - 34},${yc + 15} ${cx - 24},${yc + 15} ${cx + 22},${yc - 15}" fill="none"/>` + T(cx + 30, yc + 22, '−t°', { fs: 10 });
      if (e.t === 'reg') s += `<line x1="${cx - 22}" y1="${yc + 15}" x2="${cx + 20}" y2="${yc - 15}" marker-end="url(#h4h2p)"/>`;
      if (e.t === 'ldr') s += `<line x1="${cx - 18}" y1="${yc - 30}" x2="${cx - 6}" y2="${yc - 14}" marker-end="url(#h4h2p)"/><line x1="${cx - 4}" y1="${yc - 30}" x2="${cx + 8}" y2="${yc - 14}" marker-end="url(#h4h2p)"/>`;
      if (e.t !== 'R' && e.l) s += T(cx, yc + 4, e.l, { fs: 10 });
      return s + naam;
    }
    if (e.t === 'L') return L(x0, yc, cx - 12, yc) + L(cx + 12, yc, x0 + w, yc) + `<circle cx="${cx}" cy="${yc}" r="12" fill="#fff"/>` + L(cx - 8.5, yc - 8.5, cx + 8.5, yc + 8.5) + L(cx - 8.5, yc + 8.5, cx + 8.5, yc - 8.5) + (e.n ? T(cx, yc + 28, e.n, { it: true }) : '');
    if (e.t === 'A' || e.t === 'V') return L(x0, yc, cx - 13, yc) + L(cx + 13, yc, x0 + w, yc) + `<circle cx="${cx}" cy="${yc}" r="13" fill="#fff"/>` + T(cx, yc + 5, e.t, { fs: 14 }) + (e.l ? T(cx, yc - 18, e.l, { fs: 11 }) : '');
    return L(x0, yc, x0 + w, yc);
  }
  function teken(e, x, w, yc) {
    const m = maat(e); let s = ''; const x0 = x + (w - m.w) / 2;
    if (x0 > x + 0.1) s += L(x, yc, x0, yc) + L(x0 + m.w, yc, x + w, yc);
    if (e.t === 'ser') { let xx = x0; for (const c of e.e) { const mc = maat(c); s += teken(c, xx, mc.w, yc); xx += mc.w; } return s; }
    if (e.t === 'par') {
      const ms = e.e.map(maat), xl = x0 + 12, xr = x0 + m.w - 12; let yy = yc - m.h / 2; const cs = [];
      e.e.forEach((c, i) => { const cy = yy + ms[i].h / 2; cs.push(cy); s += teken(c, xl, xr - xl, cy); yy += ms[i].h + 8; });
      s += L(x0, yc, xl, yc) + L(xr, yc, x0 + m.w, yc) + L(xl, cs[0], xl, cs[cs.length - 1]) + L(xr, cs[0], xr, cs[cs.length - 1]) + stip(xl, yc) + stip(xr, yc);
      return s;
    }
    return s + comp(e, x0, m.w, yc);
  }
  const DEFS = '<defs><marker id="h4h2p" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#333"/></marker></defs>';
  function schema(net, o) {
    o = o || {}; const m = maat(net), mo = o.onder ? maat({ t: 'ser', e: o.onder }) : { w: 0, h: 0 };
    const W = Math.max(m.w, 120 + mo.w) + 60, top = 20 + (o.extraBoven || 0), yc = top + m.h / 2, yb = top + m.h + 40, Hh = yb + 34;
    let s = L(20, yc, 20, yb) + L(W - 20, yc, W - 20, yb) + teken(net, 20, W - 40, yc);
    // spanningsbron (lange streep = +) iets links van het midden, meters onderaan rechts
    const bx = o.onder ? 20 + (W - 40 - mo.w) / 2 - 10 : W / 2;
    s += L(20, yb, bx - 4, yb) + L(bx + 4, yb, o.onder ? bx + 40 : W - 20, yb);
    s += `<line x1="${bx - 4}" y1="${yb - 14}" x2="${bx - 4}" y2="${yb + 14}" stroke-width="2"/><line x1="${bx + 4}" y1="${yb - 7}" x2="${bx + 4}" y2="${yb + 7}" stroke-width="4"/>`;
    s += T(bx - 12, yb - 10, '+', { fs: 12 }) + T(bx + 13, yb - 10, '−', { fs: 12 });
    if (o.bron) s += T(bx, yb + 28, o.bron, { fs: 12 });
    if (o.onder) s += teken({ t: 'ser', e: o.onder }, bx + 40, W - 20 - (bx + 40), yb);
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}" fill="none" stroke="#333" stroke-width="1.6" font-family="system-ui,sans-serif">${DEFS}${s}</svg>`;
  }
  /* los symbool (voor meerkeuze-opties) */
  function sym(t) {
    const w = 90, yc = 30;
    if (t === 'diode' || t === 'led') {
      const cx = 45; let s = L(6, yc, cx - 10, yc) + L(cx + 10, yc, w - 6, yc) + `<polygon points="${cx - 10},${yc - 10} ${cx - 10},${yc + 10} ${cx + 10},${yc}" fill="#333"/>` + L(cx + 10, yc - 10, cx + 10, yc + 10);
      if (t === 'led') s += `<line x1="${cx}" y1="${yc - 12}" x2="${cx + 10}" y2="${yc - 22}" marker-end="url(#h4h2p)"/><line x1="${cx + 8}" y1="${yc - 10}" x2="${cx + 18}" y2="${yc - 20}" marker-end="url(#h4h2p)"/>`;
      return `<svg viewBox="0 0 ${w} 50" width="${w}" style="background:#fff;border-radius:6px;vertical-align:middle" fill="none" stroke="#333" stroke-width="1.6">${DEFS}${s}</svg>`;
    }
    return `<svg viewBox="0 0 ${w} 62" width="${w}" style="background:#fff;border-radius:6px;vertical-align:middle" fill="none" stroke="#333" stroke-width="1.6" font-family="system-ui,sans-serif">${DEFS}${comp({ t }, 3, w - 6, 36)}</svg>`;
  }
  /* weerstanden in serie/parallel */
  const ser = (...r) => r.reduce((a, b) => a + b, 0), par = (...r) => 1 / r.reduce((a, b) => a + 1 / b, 0);
  /* weerstand netjes als tekst: 4700 → '4,7 kΩ', 25 → '25 Ω' */
  function ohm(R, s) { const f = (x) => String(x).replace('.', ','); if (R >= 1e6) return f(+(R / 1e6).toPrecision(s || 2)) + ' MΩ'; if (R >= 1000) return f(+(R / 1000).toPrecision(s || 2)) + ' kΩ'; return f(+R.toPrecision(s || 2)) + ' Ω'; }
  /* tekst in een H.svgGrafiek-diagram zetten op grafiekcoördinaten: lab = [[x, y, 'P', kleur], …] */
  function labels(svg, o, lab) {
    const X = x => 62 + (x / o.x.max) * 438, Y = y => 292 - (y / o.y.max) * 274;
    return svg.replace('</svg>', lab.map(([x, y, t, k]) => `<text x="${X(x)}" y="${Y(y)}" font-size="15" font-weight="bold" font-style="italic" fill="${k || '#222'}">${t}</text>`).join('') + '</svg>');
  }
  return { schema, sym, maat, ser, par, ohm, labels };
})();

(function () {
const E = 1.602e-19;
const S = window.H4H2;
window.OEFENSETS['h4h2-1'] = {
  titel: '§2.1 Spanning en stroomsterkte',
  boek: 'Polaris havo 4, §2.1 (blz. 42–43)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Lading, stroomsterkte, spanning, meters en capaciteit.',
    items: [
    { id: 't01', v: 'Waaruit bestaat een elektrische stroom in een metalen draad?', o: ['Uit bewegende elektronen', 'Uit bewegende protonen', 'Uit bewegende atomen', 'Uit energie die door de draad stroomt'], a: 0, fb: [null, 'Protonen zitten vast in de atoomkernen.', 'De atomen blijven op hun plek.', 'De elektronen vervoeren energie, maar de stroom zelf is bewegende lading.'], uitleg: 'Een elektrische stroom bestaat uit bewegende lading; in een draad zijn dat elektronen.' },
    { id: 't02', v: 'In welke richting bewegen de elektronen in een gesloten stroomkring?', o: ['Van de minpool via de kring naar de pluspool', 'Van de pluspool via de kring naar de minpool', 'Van de pluspool naar de minpool door de spanningsbron', 'Ze bewegen heen en weer zonder richting'], a: 0, fb: [null, 'Dat is de afgesproken stroomrichting, niet de richting van de elektronen.', 'Buiten de bron gaan ze van min naar plus.', 'Bij een batterij lopen ze één kant op.'], uitleg: 'Elektronen (negatief) gaan van de minpool naar de pluspool. Volgens afspraak gaat <b>de stroom</b> van plus naar min.' },
    { id: 't03', v: 'Wat is volgens afspraak de richting van de elektrische stroom?', o: ['Van de pluspool naar de minpool', 'Van de minpool naar de pluspool', 'Dezelfde richting als de elektronen', 'Van de spanningsmeter naar de stroommeter'], a: 0, uitleg: 'Afgesproken stroomrichting: van plus naar min, dus tegengesteld aan de elektronen.' },
    { id: 't04', v: 'Wat is de definitie van stroomsterkte?', o: ['De hoeveelheid lading die per seconde één punt in de kring passeert', 'De hoeveelheid energie die per seconde in de kring wordt omgezet', 'De hoeveelheid energie per coulomb lading', 'De hoeveelheid lading die in totaal in de draden aanwezig is'], a: 0, fb: [null, 'Dat is iets anders (energie per seconde).', 'Dat is de spanning.', 'Het gaat om de lading die <i>per seconde</i> voorbijkomt.'], uitleg: '<i>I</i> = <i>Q</i>/<i>t</i>: lading per seconde.' },
    { id: 't05', v: 'Welke formule hoort bij de stroomsterkte?', o: ['<i>I</i> = <i>Q</i>/<i>t</i>', '<i>I</i> = <i>Q</i>·<i>t</i>', '<i>I</i> = <i>t</i>/<i>Q</i>', '<i>I</i> = Δ<i>E</i>/<i>Q</i>'], a: 0, fb: [null, 'Delen door de tijd, niet vermenigvuldigen.', 'Omgedraaid.', 'Dat is de formule voor de spanning.'], uitleg: '<i>I</i> = <i>Q</i>/<i>t</i> met <i>I</i> in A, <i>Q</i> in C en <i>t</i> in s.' },
    { id: 't06', v: 'Welke eenheden horen bij <i>I</i> = <i>Q</i>/<i>t</i>?', o: ['A, C en s', 'A, V en s', 'C, A en h', 'V, C en s'], a: 0, uitleg: '<i>I</i> in ampère (A), <i>Q</i> in coulomb (C), <i>t</i> in seconde (s). 1 A = 1 C s⁻¹.' },
    { id: 't07', v: 'Hoe groot is de lading van één elektron (het elementair ladingsquantum <i>e</i>)?', o: ['1,602·10⁻¹⁹ C', '1,602·10¹⁹ C', '9,11·10⁻³¹ C', '1 C'], a: 0, fb: [null, 'Het is juist een héél kleine lading.', 'Dat is de massa van een elektron (in kg).', 'Eén coulomb is enorm veel elektronen.'], uitleg: '<i>e</i> = 1,602·10⁻¹⁹ C, de kleinst mogelijke lading in de natuur.' },
    { id: 't08', v: 'Wat is het elementair ladingsquantum?', o: ['De kleinst mogelijke lading die in de natuur voorkomt', 'De lading die per seconde één punt in de kring passeert', 'De lading van een volle accu', 'De elektrische energie die één elektron meekrijgt'], a: 0, uitleg: 'Het elementair ladingsquantum <i>e</i> is de lading van één elektron: de kleinste lading die bestaat.' },
    { id: 't09', v: 'Hoe sluit je een stroommeter (ampèremeter) aan?', o: ['In serie: de stroom moet door de meter gaan', 'Parallel: met twee snoeren over het lampje', 'Parallel over de plus en min van de bron', 'Het maakt niet uit hoe'], a: 0, fb: [null, 'Zo sluit je een spanningsmeter aan.', 'Dan meet je niet de stroom door het lampje.', 'Het maakt wel uit: de stroom moet door de meter lopen.'], uitleg: 'Een stroommeter staat in serie: in de kring tussen bron en lampje.' },
    { id: 't10', v: 'Hoe sluit je een spanningsmeter (voltmeter) aan?', o: ['Parallel: met twee snoeren aan beide kanten van de component', 'In serie: de stroom moet door de meter en de component gaan', 'In serie: tussen de spanningsbron en het begin van de component', 'Alleen aan de pluspool'], a: 0, fb: [null, 'Zo sluit je een stroommeter aan.', 'Dat is ook in serie.', 'Een spanning meet je altijd tussen twee punten.'], uitleg: 'Een spanningsmeter staat parallel over de component waarvan je de spanning meet.' },
    { id: 't11', v: 'In een kring met één lampje staat de stroommeter vóór het lampje. Je zet hem achter het lampje. Wat meet je dan?', o: ['Dezelfde stroomsterkte', 'Een kleinere stroomsterkte', 'Een grotere stroomsterkte', 'Geen stroom meer'], a: 0, fb: [null, 'De stroom wordt niet ‘verbruikt’ in het lampje.', 'Er komt geen lading bij.', 'De kring is nog steeds gesloten.'], uitleg: 'De stroomsterkte is overal in deze kring gelijk; de plek van de meter maakt niet uit.' },
    { id: 't12', v: 'Wat is de definitie van spanning?', o: ['De hoeveelheid afgegeven elektrische energie per coulomb lading', 'De hoeveelheid lading die per seconde één punt passeert', 'De hoeveelheid elektrische energie die per seconde wordt omgezet', 'De kracht op een elektron'], a: 0, fb: [null, 'Dat is de stroomsterkte.', 'Dat is niet de spanning.', 'Spanning gaat over energie per lading.'], uitleg: '<i>U</i> = Δ<i>E</i>/<i>Q</i>: energie per coulomb. 1 V = 1 J C⁻¹.' },
    { id: 't13', v: 'Welke formule hoort bij de spanning?', o: ['<i>U</i> = Δ<i>E</i>/<i>Q</i>', '<i>U</i> = <i>Q</i>/Δ<i>E</i>', '<i>U</i> = Δ<i>E</i>·<i>Q</i>', '<i>U</i> = <i>Q</i>/<i>t</i>'], a: 0, uitleg: '<i>U</i> = Δ<i>E</i>/<i>Q</i> met <i>U</i> in V, Δ<i>E</i> in J en <i>Q</i> in C.' },
    { id: 't14', v: 'Een spanningsbron heeft een spanning van 3 V. Wat betekent dat?', o: ['Elke coulomb lading krijgt 3 J elektrische energie mee', 'Er gaat elke seconde 3 C lading door de stroomkring', 'Elk elektron krijgt 3 J elektrische energie mee', 'De bron levert 3 J per seconde'], a: 0, fb: [null, 'Dat zou een stroomsterkte van 3 A zijn.', 'Eén elektron heeft maar een héél kleine lading; het gaat om 1 coulomb.', 'Dat hangt ook van de stroomsterkte af.'], uitleg: '3 V = 3 J C⁻¹: aan 1 C lading geeft de bron 3 J mee.' },
    { id: 't15', v: 'Wat is 1 volt in andere eenheden?', o: ['1 J C⁻¹', '1 C s⁻¹', '1 J s⁻¹', '1 C J⁻¹'], a: 0, fb: [null, 'Dat is 1 ampère.', 'Dat is 1 watt (energie per seconde).', 'Omgedraaid.'], uitleg: 'Uit <i>U</i> = Δ<i>E</i>/<i>Q</i>: 1 V = 1 J/C = 1 J C⁻¹.' },
    { id: 't16', v: 'Wat is 1 ampère in andere eenheden?', o: ['1 C s⁻¹', '1 J C⁻¹', '1 C·s', '1 V s⁻¹'], a: 0, uitleg: 'Uit <i>I</i> = <i>Q</i>/<i>t</i>: 1 A = 1 C/s = 1 C s⁻¹.' },
    { id: 't17', v: 'Hoe bereken je de capaciteit van een accu?', o: ['Stroomsterkte in A × tijd in uren', 'Spanning × stroomsterkte', 'Stroomsterkte in A / tijd in uren', 'Spanning × tijd in uren'], a: 0, uitleg: 'Capaciteit = <i>I</i> × <i>t</i>, met <i>I</i> in A en <i>t</i> in h: de eenheid is ampère-uur (Ah).' },
    { id: 't18', v: 'Een accu heeft een capaciteit van 40 Ah. Wat betekent dat?', o: ['Hij kan 2 uur lang een stroom van 20 A leveren', 'Hij kan 40 uur lang een stroom van 40 A leveren', 'Hij levert een spanning van 40 V', 'Hij kan 40 J energie leveren'], a: 0, fb: [null, 'Dan zou de capaciteit 1600 Ah zijn.', 'De spanning staat apart op de accu (bijv. 12 V).', 'Ah is geen eenheid van energie.'], uitleg: '40 Ah = 1 h × 40 A = 2 h × 20 A = 4 h × 10 A, enzovoort.' },
    { id: 't19', v: 'Welke grootheid geeft de eenheid ampère-uur (Ah) eigenlijk aan?', o: ['Een hoeveelheid lading', 'Een hoeveelheid energie', 'Een stroomsterkte', 'Een spanning'], a: 0, fb: [null, 'Voor de energie heb je ook de spanning nodig.', 'Stroom × tijd is geen stroom meer.', 'Nee.'], uitleg: 'Ah = A × h = stroom × tijd = lading. 1 Ah = 1 A × 3600 s = 3600 C.' },
    { id: 't20', v: 'Hoeveel coulomb is 1 Ah?', o: ['3600 C', '60 C', '1 C', '1000 C'], a: 0, fb: [null, 'Een uur heeft 3600 seconden.', 'Ah en C zijn niet hetzelfde.', 'Kilo staat er niet bij.'], uitleg: '1 Ah = 1 A × 1 h = 1 C s⁻¹ × 3600 s = 3600 C.' },
    { id: 't21', v: 'Welk symbool hoort bij een stroommeter in een schakelschema?', o: ['Een cirkel met een A erin', 'Een cirkel met een V erin', 'Een cirkel met een kruis erin', 'Een rechthoek'], a: 0, fb: [null, 'Dat is een spanningsmeter.', 'Dat is een lampje.', 'Dat is een weerstand.'], uitleg: 'Ⓐ = stroommeter (ampèremeter), Ⓥ = spanningsmeter (voltmeter), ⊗ = lampje.' },
    { id: 't22', v: 'Welke lading heeft een elektron?', o: ['Een negatieve lading', 'Een positieve lading', 'Geen lading', 'Dat hangt af van de stroomrichting'], a: 0, uitleg: 'Elektronen zijn negatief geladen: −<i>e</i> = −1,602·10⁻¹⁹ C.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'I = Q/t en U = ΔE/Q invullen of omschrijven; capaciteit in Ah of mAh.',
    templates: [
    { id: 'b-Q', titel: 'Lading uit <i>I</i> en <i>t</i>', gen(H) {
        const I = H.n(0.20, 3.0, 2), t = H.int(2, 12) * 5; const Q = I.v * t * 60, sig = 2;
        return { tekst: `Door een lampje loopt ${t} minuten lang een stroom van ${I.t} A.<br>Bereken hoeveel lading er door het lampje is gegaan.`, antw: Q, dim: 'Q', sig, eenheid: 'C',
          uitleg: H.uitw([`<i>I</i> = ${I.t} A`, `<i>t</i> = ${t} min = ${t * 60} s`], '<i>Q</i>', ['<i>I</i> = <i>Q</i>/<i>t</i> → <i>Q</i> = <i>I</i>·<i>t</i>', `<i>Q</i> = ${I.t} × ${t * 60} = ${H.f(Q, 3)} C`, '<span class="let">Let op: minuten omrekenen naar seconden.</span>']) }; } },
    { id: 'b-I', titel: 'Stroomsterkte uit <i>Q</i> en <i>t</i>', gen(H) {
        const Q = H.n(5.0, 90, 2), t = H.n(10, 120, 2); const I = Q.v / t.v, sig = Math.min(Q.s, t.s);
        return { tekst: `In ${t.t} s gaat er ${Q.t} C lading door een draad.<br>Bereken de stroomsterkte.`, antw: I, dim: 'Ia', sig, eenheid: I < 0.1 ? 'mA' : 'A',
          uitleg: H.uitw([`<i>Q</i> = ${Q.t} C`, `<i>t</i> = ${t.t} s`], '<i>I</i>', [`<i>I</i> = <i>Q</i>/<i>t</i> = ${Q.t} / ${t.t} = ${H.f(I, 3)} A`]) }; } },
    { id: 'b-mA', titel: 'Lading met mA en seconden', gen(H) {
        const I = H.n(20, 900, 2), t = H.n(10, 90, 2); const Q = I.v / 1000 * t.v, sig = Math.min(I.s, t.s);
        return { tekst: `Door een weerstand loopt een stroom van ${I.t} mA gedurende ${t.t} s.<br>Bereken de lading die door de weerstand is gegaan.`, antw: Q, dim: 'Q', sig, eenheid: 'C',
          uitleg: H.uitw([`<i>I</i> = ${I.t} mA = ${H.f(I.v / 1000, I.s)} A`, `<i>t</i> = ${t.t} s`], '<i>Q</i>', [`<i>Q</i> = <i>I</i>·<i>t</i> = ${H.f(I.v / 1000, I.s)} × ${t.t} = ${H.f(Q, 3)} C`, '<span class="let">Let op: mA eerst omrekenen naar A.</span>']) }; } },
    { id: 'b-n', titel: 'Aantal elektronen uit de lading', gen(H) {
        const Q = H.n(0.50, 50, 2); const n = Q.v / E;
        return { tekst: `Er gaat ${Q.t} C lading door een lampje.<br>Bereken hoeveel elektronen dat zijn. (<i>e</i> = 1,602·10⁻¹⁹ C)`, antw: n, dim: '-', sig: Q.s,
          uitleg: H.uitw([`<i>Q</i> = ${Q.t} C`, '<i>e</i> = 1,602·10⁻¹⁹ C'], 'aantal elektronen', [`aantal = <i>Q</i>/<i>e</i> = ${Q.t} / 1,602·10⁻¹⁹ = ${H.f(n, 3)}`]) }; } },
    { id: 'b-E', titel: 'Energie uit <i>U</i> en <i>Q</i>', gen(H) {
        const U = H.kies([1.5, 3.0, 4.5, 6.0, 9.0, 12, 24]), Q = H.n(2.0, 80, 2); const dE = U * Q.v, sU = U === 1.5 || U === 4.5 ? 2 : 2, sig = Math.min(sU, Q.s);
        return { tekst: `Een spanningsbron van ${H.f(U, 2)} V laat ${Q.t} C lading door een apparaat stromen.<br>Bereken hoeveel elektrische energie het apparaat omzet.`, antw: dE, dim: 'E', sig, eenheid: dE > 1000 ? H.kies(['J', 'kJ']) : 'J',
          uitleg: H.uitw([`<i>U</i> = ${H.f(U, 2)} V`, `<i>Q</i> = ${Q.t} C`], 'Δ<i>E</i>', ['<i>U</i> = Δ<i>E</i>/<i>Q</i> → Δ<i>E</i> = <i>U</i>·<i>Q</i>', `Δ<i>E</i> = ${H.f(U, 2)} × ${Q.t} = ${H.f(dE, 3)} J`]) }; } },
    { id: 'b-U', titel: 'Spanning uit Δ<i>E</i> en <i>Q</i>', gen(H) {
        const Q = H.n(2.0, 40, 2), U = H.kies([1.5, 3.0, 4.5, 6.0, 9.0, 12]); const dE = H.n(U * Q.v * 0.98, U * Q.v * 1.02, 2); const Uw = dE.v / Q.v;
        return { tekst: `Een lampje zet ${dE.t} J elektrische energie om terwijl er ${Q.t} C lading doorheen gaat.<br>Bereken de spanning over het lampje.`, antw: Uw, dim: 'U', sig: Math.min(dE.s, Q.s), eenheid: 'V',
          uitleg: H.uitw([`Δ<i>E</i> = ${dE.t} J`, `<i>Q</i> = ${Q.t} C`], '<i>U</i>', [`<i>U</i> = Δ<i>E</i>/<i>Q</i> = ${dE.t} / ${Q.t} = ${H.f(Uw, 3)} V`]) }; } },
    { id: 'b-cap', titel: 'Capaciteit uit stroom en tijd', gen(H) {
        const I = H.n(0.20, 12, 2), t = H.n(1.5, 20, 2); const C = I.v * t.v, sig = Math.min(I.s, t.s);
        return { tekst: `Een accu levert ${t.t} uur lang een stroom van ${I.t} A en is dan leeg.<br>Bereken de capaciteit van de accu.`, antw: C * 3600, dim: 'Q', sig, eenheid: 'Ah',
          uitleg: H.uitw([`<i>I</i> = ${I.t} A`, `<i>t</i> = ${t.t} h`], 'capaciteit', [`capaciteit = <i>I</i> × <i>t</i> = ${I.t} A × ${t.t} h = ${H.f(C, 3)} Ah`, '<span class="let">Capaciteit: stroom in A × tijd in uren.</span>']) }; } },
    { id: 'b-capt', titel: 'Hoelang kan een batterij stroom leveren?', gen(H) {
        const C = H.kies([1200, 1800, 2000, 2500, 3000, 4000]), I = H.n(0.10, 0.80, 2); const t = C / 1000 / I.v;
        return { tekst: `Een oplaadbare batterij heeft een capaciteit van ${C} mAh.<br>Bereken hoelang de batterij een stroom van ${I.t} A kan leveren.`, antw: t * 3600, dim: 't', sig: I.s, eenheid: 'h',
          uitleg: H.uitw([`capaciteit = ${C} mAh = ${H.f(C / 1000, 2)} Ah`, `<i>I</i> = ${I.t} A`], '<i>t</i>', [`capaciteit = <i>I</i>·<i>t</i> → <i>t</i> = ${H.f(C / 1000, 2)} / ${I.t} = ${H.f(t, 3)} h`, '<span class="let">Let op: mAh omrekenen naar Ah als de stroom in A staat.</span>']) }; } },
    { id: 'b-AhC', titel: 'Capaciteit omrekenen naar coulomb', gen(H) {
        const C = H.kies([[40, 'Ah', 40], [60, 'Ah', 60], [75, 'Ah', 75], [2000, 'mAh', 2], [1800, 'mAh', 1.8], [3500, 'mAh', 3.5], [5000, 'mAh', 5]]); const Q = C[2] * 3600;
        return { tekst: `Een ${C[1] === 'Ah' ? 'accu' : 'batterij'} heeft een capaciteit van ${C[0]} ${C[1]}.<br>Bereken hoeveel lading (in coulomb) er in de volle ${C[1] === 'Ah' ? 'accu' : 'batterij'} is opgeslagen.`, antw: Q, dim: 'Q', sig: 2, eenheid: 'C',
          uitleg: H.uitw([`capaciteit = ${C[0]} ${C[1]}${C[1] === 'mAh' ? ` = ${H.f(C[2], 2)} Ah` : ''}`], '<i>Q</i> in C', [`<i>Q</i> = <i>I</i>·<i>t</i> = ${H.f(C[2], 2)} A × 3600 s = ${H.f(Q, 3)} C`, '<span class="let">1 h = 3600 s, dus 1 Ah = 3600 C.</span>']) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Redeneren over lading, stroom, spanning, meters en capaciteit.',
    items: [
    { id: 'u01', type: 'twee', v: 'In een kring met een batterij en een lampje loopt een stroom van 0,30 A naar het lampje toe.<br><b>Hoe groot is de stroom die uit het lampje komt?</b>', o1: ['0,30 A', 'Minder dan 0,30 A', 'Meer dan 0,30 A', '0 A'], a1: 0,
      o2: ['Alle lading die het lampje in gaat, komt er ook weer uit', 'Het lampje verbruikt een deel van de stroom', 'Het lampje maakt extra elektronen vrij', 'In het lampje wordt alle stroom omgezet in licht'], a2: 0,
      fb1: [null, 'Stroom raakt niet op in een lampje.', 'Er komt geen lading bij.', 'Dan zou er nergens stroom lopen.'], fb2: [null, 'De elektronen geven energie af, maar ze verdwijnen niet.', 'Er komen geen elektronen bij.', 'Energie wordt omgezet, lading niet.'], uitleg: 'Lading raakt niet op: de stroomsterkte is overal in de kring gelijk. Het lampje zet wel <b>energie</b> om.' },
    { id: 'u02', type: 'twee', v: 'Je wilt de stroomsterkte door een lampje meten.<br><b>Hoe sluit je de stroommeter aan?</b>', o1: ['In serie met het lampje', 'Parallel over het lampje'], a1: 0,
      o2: ['Alle stroom door het lampje moet ook door de meter gaan', 'De meter moet aan beide kanten van het lampje vastzitten', 'Een stroommeter meet het verschil tussen twee punten', 'Zo gaat er geen stroom door de meter'], a2: 0,
      fb1: [null, 'Zo sluit je een spanningsmeter aan.'], fb2: [null, 'Zo sluit je een spanningsmeter aan.', 'Dat doet een spanningsmeter.', 'Dan meet de meter juist niets.'], uitleg: 'Een stroommeter meet de lading die er per seconde <b>doorheen</b> gaat: hij staat in serie.' },
    { id: 'u03', type: 'twee', v: 'Een leerling zet een spanningsmeter <b>in serie</b> met een lampje in plaats van parallel.<br><b>Meet hij zo de spanning over het lampje?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Een spanning meet je tussen de twee aansluitingen van het lampje', 'Een spanningsmeter werkt in serie en parallel even goed', 'In serie meet de meter de stroom in volt', 'De spanning is overal in de kring gelijk'], a2: 0,
      fb1: [null, 'De meter moet aan beide kanten van het lampje vastzitten.'], fb2: [null, 'Dat geldt niet: een spanningsmeter hoort parallel.', 'Een spanningsmeter meet geen stroom.', 'Dat geldt voor de stroom in een serieschakeling, niet voor de spanning.'], uitleg: 'Spanning = energie per coulomb die een component omzet: je meet tussen de twee kanten van die component, dus parallel.' },
    { id: 'u04', type: 'twee', v: 'Na het aansluiten slaat de wijzer van een stroommeter naar de verkeerde kant uit.<br><b>Wat moet je veranderen?</b>', o1: ['De snoeren aan de meter omwisselen', 'De meter parallel zetten', 'Het lampje omdraaien', 'Een grotere spanning gebruiken'], a1: 0,
      o2: ['De stroom moet de meter via de plusaansluiting binnenkomen', 'De meter moet parallel staan; dan slaat hij altijd goed uit', 'Het lampje heeft een plus- en een minkant en zit verkeerd om', 'Bij een kleine spanning werkt de meter niet'], a2: 0,
      fb1: [null, 'Een stroommeter blijft in serie.', 'Een gloeilampje heeft geen richting.', 'Dan slaat hij nog steeds de verkeerde kant op.'], fb2: [null, 'Nee, dan meet je geen stroom meer.', 'Een gloeilampje niet.', 'Dat heeft er niets mee te maken.'], uitleg: 'De meter is verkeerd om aangesloten: wissel de snoeren om, zodat de plus van de meter aan de pluskant van de kring zit.' },
    { id: 'u05', type: 'twee', v: 'Je sluit hetzelfde lampje eerst aan op 3,0 V en daarna op 6,0 V.<br><b>Wat gebeurt er met de energie die elke coulomb lading in het lampje afgeeft?</b>', o1: ['Die wordt twee keer zo groot', 'Die blijft gelijk', 'Die wordt twee keer zo klein'], a1: 0,
      o2: ['Spanning is de energie per coulomb: Δ<i>E</i> = <i>U</i>·<i>Q</i>', 'Een coulomb heeft altijd evenveel energie', 'Bij meer spanning gaat er minder lading door', 'De energie per coulomb hangt alleen van het lampje af'], a2: 0,
      fb1: [null, 'De spanning is wel veranderd.', 'Juist meer spanning.'], fb2: [null, 'Hoeveel energie lading meekrijgt, hangt van de spanning af.', 'Bij meer spanning gaat er juist meer stroom door.', 'Het hangt van de spanning over het lampje af.'], uitleg: '<i>U</i> = Δ<i>E</i>/<i>Q</i>: 6,0 V betekent 6,0 J per coulomb, twee keer zoveel als bij 3,0 V.' },
    { id: 'u06', type: 'twee', v: 'Accu P: 12 V en 40 Ah. Accu Q: 6 V en 40 Ah.<br><b>Welke accu kan meer energie leveren?</b>', o1: ['Accu P', 'Accu Q', 'Allebei evenveel'], a1: 0,
      o2: ['Ze bevatten evenveel lading, maar bij P krijgt elke coulomb meer energie mee', 'De capaciteit in Ah is gelijk, dus de hoeveelheid energie is ook gelijk', 'Bij een lagere spanning gaat een accu langer mee en levert hij meer energie', 'Ah is een eenheid van energie'], a2: 0,
      fb1: [null, 'Kijk ook naar de spanning.', 'De capaciteit (lading) is gelijk, maar de spanning niet.'], fb2: [null, 'Voor de energie heb je ook de spanning nodig.', 'Juist andersom.', 'Ah is lading (A × h), geen energie.'], uitleg: 'Δ<i>E</i> = <i>U</i>·<i>Q</i>: gelijke lading (40 Ah), maar 12 V geeft twee keer zoveel energie als 6 V.' },
    { id: 'u07', type: 'twee', v: 'Je zet drie batterijen van 1,5 V zó achter elkaar dat steeds de pluspool van de ene aan de minpool van de volgende zit.<br><b>Hoe groot is de spanning over het lampje?</b>', o1: ['4,5 V', '1,5 V', '0,5 V', '3,0 V'], a1: 0,
      o2: ['Bij achter elkaar geplaatste batterijen tel je de spanningen op', 'Bij gelijke batterijen achter elkaar blijft de spanning gelijk', 'De spanning van 1,5 V wordt over de drie batterijen verdeeld', 'Twee batterijen werken elkaar tegen'], a2: 0,
      fb1: [null, 'Ze staan juist achter elkaar.', 'Delen klopt niet.', 'Er zijn drie batterijen, en ze staan goed om.'], fb2: [null, 'Elke batterij geeft de lading extra energie mee.', 'Dat geldt voor de stroom, niet voor de spanning.', 'Dat gebeurt alleen als ze verkeerd om staan.'], uitleg: 'Plus aan min: de spanningen tellen op. 3 × 1,5 V = 4,5 V.' },
    { id: 'u08', type: 'twee', v: 'De batterij van een mobiel (1800 mAh) is na 3,5 dag leeg. Je berekent daaruit de stroomsterkte.<br><b>Wat voor stroomsterkte vind je zo?</b>', o1: ['Een gemiddelde stroomsterkte', 'De grootste stroomsterkte', 'De stroomsterkte op elk moment'], a1: 0,
      o2: ['De telefoon gebruikt niet steeds evenveel stroom (bellen, stand-by, scherm aan)', 'Een batterij levert altijd een constante stroom, ook als de telefoon uit staat', 'De capaciteit geeft aan hoe groot de stroom op zijn grootst kan zijn', 'Stroom die je uitrekent is altijd het maximum'], a2: 0,
      fb1: [null, 'Je weet niet wanneer de stroom het grootst was.', 'De stroom wisselt in de tijd.'], fb2: [null, 'Het verbruik wisselt.', 'Capaciteit is geen stroomsterkte.', 'Nee.'], uitleg: 'Capaciteit/tijd geeft de <b>gemiddelde</b> stroomsterkte; in werkelijkheid wisselt de stroom.' },
    { id: 'u09', type: 'twee', v: 'Een AED geeft een stroom van ongeveer 80 A door het lichaam. Normaal is zo’n grote stroom dodelijk.<br><b>Waarom gaat het hier meestal goed?</b>', o1: ['De stroom loopt maar een paar milliseconden', 'De stroom is niet echt groot', 'De spanning van een AED is heel erg laag'], a1: 0,
      o2: ['Er gaat dan maar weinig lading (en energie) door het lichaam', 'Het lichaam geleidt geen stroom, dus er gaat geen lading door', 'Stroom is alleen gevaarlijk als de spanning erbij heel laag is', '80 A is een kleine stroom'], a2: 0,
      fb1: [null, '80 A is juist heel groot.', 'Zonder spanning loopt er geen stroom.'], fb2: [null, 'Het lichaam geleidt wel; daarom werkt de AED.', 'Dat klopt niet.', '80 A is enorm.'], uitleg: '<i>Q</i> = <i>I</i>·<i>t</i>: bij een tijd van een paar ms is de lading klein (enkele tienden coulomb).' },
    { id: 'u10', v: 'Een batterij is ‘leeg’. Wat is er dan op?', o: ['De energie die de batterij aan lading kan meegeven', 'De elektronen die de batterij in de draden pompt', 'De lading die door de kring heen stroomt', 'De stroomsterkte'], a: 0, fb: [null, 'De elektronen zitten nog in de draden.', 'Lading raakt niet op; ze stroomt rond.', 'De stroom is een gevolg, geen voorraad.'], uitleg: 'Een batterij is een energievoorraad: hij geeft de lading energie mee. De elektronen zelf raken niet op.' },
    { id: 'u11', type: 'twee', v: 'Een volle accu van 12 V levert 2 uur lang 20 A. Je laat de lampen aan staan, zodat er maar 5 A loopt.<br><b>Hoelang kan de accu dat volhouden?</b>', o1: ['8 uur', '2 uur', '0,5 uur', '4 uur'], a1: 0,
      o2: ['De capaciteit (40 Ah) blijft gelijk: <i>t</i> = 40 Ah / 5 A', 'De tijd hangt niet van de stroom af', 'Bij een kleinere stroom gaat de accu sneller leeg', 'Je deelt de spanning door de stroom'], a2: 0,
      fb1: [null, 'Bij een kleinere stroom gaat het langer mee.', 'Juist langer.', 'Reken de capaciteit uit: 2 h × 20 A.'], fb2: [null, 'Capaciteit = stroom × tijd.', 'Juist langzamer.', 'Dat is een weerstand (komt in §2.2).'], uitleg: 'Capaciteit = 2 h × 20 A = 40 Ah. Bij 5 A: 40/5 = 8 h.' },
    { id: 'u12', type: 'twee', v: 'Bij onweer is de onderkant van de wolk negatief geladen. Er staat een hoge toren onder.<br><b>Welke lading krijgt de top van de toren?</b>', o1: ['Positief', 'Negatief', 'Geen lading'], a1: 0,
      o2: ['De negatieve wolk duwt elektronen in de toren omlaag, weg van de top', 'De negatieve wolk trekt negatieve lading aan, dus die gaat naar de top', 'De wolk geeft door de lucht heen elektronen aan de top van de toren', 'Een toren is altijd neutraal'], a2: 0,
      fb1: [null, 'Negatief stoot negatief af.', 'De lading in de toren verschuift wel.'], fb2: [null, 'Gelijke ladingen stoten juist af.', 'Vóór de inslag springt er nog niets over.', 'Neutraal in totaal, maar de lading verschuift.'], uitleg: 'Gelijke ladingen stoten af: elektronen worden naar beneden geduwd, de top blijft positief achter. Daarom slaat de bliksem vaak in op het hoogste punt.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meerdere stappen: elektronen tellen, energie uit capaciteit, (I,t)-diagrammen.',
    templates: [
    { id: 'g-vb1', titel: 'Aantal elektronen in een tijd (voorbeeld 1)', steun: ['b-mA', 'b-n'], gen(H) {
        const I = H.n(1.0, 9.0, 2), uur = H.kies([0.5, 1.0, 1.5, 2.0]); const t = uur * 3600, Q = I.v / 1000 * t, n = Q / E;
        return { tekst: `Door een stroomkring loopt een stroom van ${I.t} mA.<br>Bereken hoeveel elektronen er in ${H.f(uur, 2)} h langs één punt van de kring stromen.`, antw: n, dim: '-', sig: 2,
          uitleg: H.uitw([`<i>I</i> = ${I.t} mA = ${H.f(I.v / 1000, 2)} A`, `<i>t</i> = ${H.f(uur, 2)} h = ${t} s`, '<i>e</i> = 1,602·10⁻¹⁹ C'], 'aantal elektronen', [`<i>Q</i> = <i>I</i>·<i>t</i> = ${H.f(I.v / 1000, 2)} × ${t} = ${H.f(Q, 3)} C`, `aantal = <i>Q</i>/<i>e</i> = ${H.f(Q, 3)} / 1,602·10⁻¹⁹ = ${H.f(n, 3)}`]) }; } },
    { id: 'g-elps', titel: 'Elektronen per seconde door een lampje', steun: ['b-n'], gen(H) {
        const I = H.n(0.10, 0.90, 2); const n = I.v / E;
        const fig = S.schema({ t: 'ser', e: [{ t: 'A', l: I.t + ' A' }, { t: 'L' }] }, { bron: H.kies(['4,5 V', '6,0 V', '3,0 V']) });
        return { tekst: `In de schakeling geeft de stroommeter ${I.t} A aan.<br>Bereken hoeveel elektronen er per seconde door het lampje stromen.`, fig, antw: n, dim: '-', sig: I.s,
          uitleg: H.uitw([`<i>I</i> = ${I.t} A, dus per seconde <i>Q</i> = ${I.t} C`, '<i>e</i> = 1,602·10⁻¹⁹ C'], 'aantal elektronen per seconde', [`<i>Q</i> = <i>I</i>·<i>t</i> = ${I.t} × 1,0 = ${I.t} C`, `aantal = ${I.t} / 1,602·10⁻¹⁹ = ${H.f(n, 3)}`]) }; } },
    { id: 'g-vb2', titel: 'Energie van een volle accu (voorbeeld 2)', steun: ['b-AhC', 'b-E'], gen(H) {
        const U = H.kies([6.0, 12, 24]), C = H.kies([35, 40, 45, 55, 60, 70, 80]); const Q = C * 3600, dE = U * Q;
        return { tekst: `Een accu heeft een capaciteit van ${C} Ah en een spanning van ${H.f(U, 2)} V.<br>Bereken hoeveel energie een volle accu kan leveren.`, antw: dE, dim: 'E', sig: 2, eenheid: H.kies(['MJ', 'kJ', 'J']),
          uitleg: H.uitw([`<i>U</i> = ${H.f(U, 2)} V`, `capaciteit = ${C} Ah`], 'Δ<i>E</i>', [`<i>Q</i> = <i>I</i>·<i>t</i> = ${C} × 3600 = ${H.f(Q, 3)} C`, `Δ<i>E</i> = <i>U</i>·<i>Q</i> = ${H.f(U, 2)} × ${H.f(Q, 3)} = ${H.f(dE, 3)} J`]) }; } },
    { id: 'g-mAhE', titel: 'Energie van een telefoonbatterij (mAh)', steun: ['b-AhC', 'b-E'], gen(H) {
        const C = H.kies([1800, 2000, 2500, 3000, 3500, 4000]), U = H.kies([3.7, 3.8, 3.85]); const Q = C / 1000 * 3600, dE = U * Q;
        return { tekst: `De batterij van een telefoon heeft een capaciteit van ${C} mAh en een spanning van ${H.f(U, U === 3.85 ? 3 : 2)} V.<br>Bereken hoeveel energie de volle batterij kan leveren.`, antw: dE, dim: 'E', sig: 2, eenheid: H.kies(['kJ', 'J']),
          uitleg: H.uitw([`capaciteit = ${C} mAh = ${H.f(C / 1000, 2)} Ah`, `<i>U</i> = ${H.f(U, 3)} V`], 'Δ<i>E</i>', [`<i>Q</i> = ${H.f(C / 1000, 2)} A × 3600 s = ${H.f(Q, 3)} C`, `Δ<i>E</i> = <i>U</i>·<i>Q</i> = ${H.f(U, 3)} × ${H.f(Q, 3)} = ${H.f(dE, 3)} J`]) }; } },
    { id: 'g-berichten', titel: 'Hoeveel berichtjes met een volle accu? (opgave 7)', steun: ['b-capt', 'b-mA'], gen(H) {
        const C = H.kies([2000, 2500, 3000]), t = H.n(2.5, 4.5, 2), I = H.int(30, 50) * 10; const Qtot = C / 1000 * 3600, Q1 = I / 1000 * t.v, n = Qtot / Q1;
        return { tekst: `Een telefoonbatterij heeft een capaciteit van ${C} mAh. Het versturen van één berichtje duurt gemiddeld ${t.t} s, met een stroomsterkte van ${I} mA.<br>Bereken hoeveel berichtjes je met een volle batterij kunt versturen. (Verder gebruikt de telefoon niets.)`, antw: n, dim: '-', sig: 2,
          uitleg: H.uitw([`capaciteit = ${C} mAh`, `<i>t</i> = ${t.t} s per bericht`, `<i>I</i> = ${I} mA = ${H.f(I / 1000, 2)} A`], 'aantal berichtjes', [`<i>Q</i><sub>totaal</sub> = ${H.f(C / 1000, 2)} A × 3600 s = ${H.f(Qtot, 3)} C`, `<i>Q</i> per bericht = <i>I</i>·<i>t</i> = ${H.f(I / 1000, 2)} × ${t.t} = ${H.f(Q1, 3)} C`, `aantal = ${H.f(Qtot, 3)} / ${H.f(Q1, 3)} = ${H.f(n, 3)}`]) }; } },
    { id: 'g-laden', titel: 'Hoelang duurt het opladen? (opgave 9)', steun: ['b-capt'], gen(H) {
        const C = H.kies([1800, 2400, 3000, 3600, 4200]), I = H.n(0.50, 1.5, 2); const t = C / 1000 / I.v;
        return { tekst: `Een lege telefoonbatterij met een capaciteit van ${C} mAh wordt opgeladen met een stroomsterkte van ${I.t} A.<br>Bereken hoelang het volledig opladen duurt.`, antw: t * 3600, dim: 't', sig: 2, eenheid: H.kies(['h', 'min']),
          uitleg: H.uitw([`capaciteit = ${C} mAh = ${H.f(C / 1000, 2)} Ah`, `<i>I</i> = ${I.t} A`], '<i>t</i>', [`<i>t</i> = capaciteit / <i>I</i> = ${H.f(C / 1000, 2)} / ${I.t} = ${H.f(t, 3)} h`, `= ${H.f(t * 60, 3)} min`]) }; } },
    { id: 'g-UIt', titel: 'Energie die een lampje in een tijd omzet (opgave 5)', steun: ['b-Q', 'b-E'], gen(H) {
        const U = H.kies([3.0, 4.5, 6.0, 12]), I = H.n(0.10, 0.90, 2), min = H.kies([1.0, 2.0, 5.0, 10]); const Q = I.v * min * 60, dE = U * Q;
        return { tekst: `Op een fietslampje staat: ${H.f(U, 2)} V; ${I.t} A.<br>Bereken hoeveel energie er in ${H.f(min, 2)} min in het lampje wordt omgezet.`, antw: dE, dim: 'E', sig: 2, eenheid: dE >= 1000 ? H.kies(['J', 'kJ']) : 'J',
          uitleg: H.uitw([`<i>U</i> = ${H.f(U, 2)} V`, `<i>I</i> = ${I.t} A`, `<i>t</i> = ${H.f(min, 2)} min = ${min * 60} s`], 'Δ<i>E</i>', [`<i>Q</i> = <i>I</i>·<i>t</i> = ${I.t} × ${min * 60} = ${H.f(Q, 3)} C`, `Δ<i>E</i> = <i>U</i>·<i>Q</i> = ${H.f(U, 2)} × ${H.f(Q, 3)} = ${H.f(dE, 3)} J`]) }; } },
    { id: 'g-diagC', titel: 'Capaciteit uit een (<i>I</i>,<i>t</i>)-diagram (opgave 11)', steun: ['b-cap'], gen(H) {
        const I = H.kies([60, 80, 100, 120, 130, 150]), T = H.kies([5, 6, 8, 9, 10, 11, 12]); const C = I * T;
        const fig = H.svgGrafiek({ x: { max: 14, stap: 1, lab: 't (uur)', elke: 2 }, y: { max: 200, stap: 10, lab: 'I (mA)', elke: 5 }, lijnen: [[[0, I], [T, I], [T, 0], [14, 0]]] });
        const vraag = H.kies(['cap', 'tijd']);
        if (vraag === 'cap') return { tekst: `Een batterij wordt via een lampje leeg getrokken. Het (<i>I</i>,<i>t</i>)-diagram laat de meting zien.<br>Bepaal de capaciteit van de batterij.`, fig, antw: C * 3.6, dim: 'Q', sig: 2, eenheid: 'mAh', marge: 0.04,
          uitleg: H.uitw(['(<i>I</i>,<i>t</i>)-diagram'], 'capaciteit', [`Aflezen: <i>I</i> = ${I} mA gedurende <i>t</i> = ${T} h`, `capaciteit = <i>I</i>·<i>t</i> = ${I} mA × ${T} h = ${H.f(C, 3)} mAh`]) };
        const I2 = H.kies([40, 50, 65, 75, 90]); const t2 = C / I2;
        return { tekst: `Een batterij wordt via een lampje leeg getrokken. Het (<i>I</i>,<i>t</i>)-diagram laat de meting zien.<br>Bereken hoelang dezelfde (volle) batterij een stroom van ${I2} mA kan leveren.`, fig, antw: t2 * 3600, dim: 't', sig: 2, eenheid: 'h', marge: 0.04,
          uitleg: H.uitw(['(<i>I</i>,<i>t</i>)-diagram', `<i>I</i> = ${I2} mA`], '<i>t</i>', [`capaciteit = ${I} mA × ${T} h = ${C} mAh`, `<i>t</i> = ${C} / ${I2} = ${H.f(t2, 3)} h`]) }; } },
    { id: 'g-AED', titel: 'Lading uit een (<i>I</i>,<i>t</i>)-diagram: AED (opgave 12)', steun: ['b-Q'], gen(H) {
        const t1 = H.kies([0.5, 1.0]), d = H.kies([1.5, 2.0, 2.5]), I1 = H.kies([75, 80, 85, 90]), I2 = I1 - H.kies([5, 10, 15]); const t2 = t1 + d, Q = (I1 + I2) / 2 * d / 1000;
        const fig = H.svgGrafiek({ x: { max: 4, stap: 0.1, lab: 't (ms)', elke: 5 }, y: { max: 100, stap: 5, lab: 'I (A)', elke: 4 }, lijnen: [[[0, 0], [t1, 0], [t1, I1], [t2, I2], [t2, 0], [4, 0]]] });
        return { tekst: `Een AED geeft een korte stroomstoot door het lichaam van een patiënt. Het (<i>I</i>,<i>t</i>)-diagram laat zien hoe de stroomsterkte verandert.<br>Bepaal hoeveel lading er tijdens de puls door het lichaam loopt.`, fig, antw: Q, dim: 'Q', sig: 2, eenheid: H.kies(['C', 'mC']), marge: 0.05,
          uitleg: H.uitw(['(<i>I</i>,<i>t</i>)-diagram'], '<i>Q</i>', ['<i>Q</i> = oppervlakte onder de (<i>I</i>,<i>t</i>)-grafiek', `gemiddelde stroom = (${I1} + ${I2}) / 2 = ${H.f((I1 + I2) / 2, 3)} A`, `duur = ${H.f(t2, 2)} − ${H.f(t1, 2)} = ${H.f(d, 2)} ms = ${H.f(d / 1000, 2)} s`, `<i>Q</i> = ${H.f((I1 + I2) / 2, 3)} × ${H.f(d / 1000, 2)} = ${H.f(Q, 3)} C`, '<span class="let">Aflezen: je antwoord mag 5% afwijken.</span>']) }; } },
    { id: 'g-bliksem', titel: 'Lading en energie bij een blikseminslag (opgave 13)', steun: ['b-Q', 'b-E'], gen(H) {
        const I = H.kies([20, 25, 30, 35, 40]), t = H.kies([40, 50, 60, 80]), U = H.n(4.0, 9.0, 2); const Q = I * 1000 * t * 1e-6, dE = U.v * 1e6 * Q;
        const wat = H.kies(['Q', 'E']);
        if (wat === 'Q') return { tekst: `Bij een blikseminslag loopt er gedurende ${t} µs een stroom van ${I} kA tussen de wolk en de aarde.<br>Bereken hoeveel lading er overspringt.`, antw: Q, dim: 'Q', sig: 2, eenheid: 'C',
          uitleg: H.uitw([`<i>I</i> = ${I} kA = ${H.f(I * 1000, 2)} A`, `<i>t</i> = ${t} µs = ${H.f(t * 1e-6, 2)} s`], '<i>Q</i>', [`<i>Q</i> = <i>I</i>·<i>t</i> = ${H.f(I * 1000, 2)} × ${H.f(t * 1e-6, 2)} = ${H.f(Q, 3)} C`, '<span class="let">k = 10³ en µ = 10⁻⁶.</span>']) };
        return { tekst: `Bij een blikseminslag loopt er gedurende ${t} µs een stroom van ${I} kA tussen de wolk en de aarde. De spanning tussen wolk en aarde is ${U.t} MV.<br>Bereken hoeveel energie er bij de inslag wordt overgedragen.`, antw: dE, dim: 'E', sig: 2, eenheid: 'MJ',
          uitleg: H.uitw([`<i>I</i> = ${I} kA, <i>t</i> = ${t} µs`, `<i>U</i> = ${U.t} MV = ${H.f(U.v * 1e6, 2)} V`], 'Δ<i>E</i>', [`<i>Q</i> = <i>I</i>·<i>t</i> = ${H.f(I * 1000, 2)} × ${H.f(t * 1e-6, 2)} = ${H.f(Q, 3)} C`, `Δ<i>E</i> = <i>U</i>·<i>Q</i> = ${H.f(U.v * 1e6, 2)} × ${H.f(Q, 3)} = ${H.f(dE, 3)} J`]) }; } },
    { id: 'g-accuLamp', titel: 'Koplampen aan: capaciteit van de accu (opgave 6)', steun: ['b-cap'], gen(H) {
        const I = H.kies([8.0, 10, 12]), h = H.int(3, 6), m = H.kies([15, 30, 45]); const t = h + m / 60, C = I * t;
        return { tekst: `De koplampen van een auto zijn aangesloten op de accu. Als ze branden, loopt er een stroom van ${H.f(I, 2)} A. Iemand vergeet de lampen uit te doen. Na ${h} h en ${m} min is de accu leeg.<br>Bereken de capaciteit van de accu.`, antw: C * 3600, dim: 'Q', sig: 2, eenheid: 'Ah',
          uitleg: H.uitw([`<i>I</i> = ${H.f(I, 2)} A`, `<i>t</i> = ${h} h + ${m} min = ${H.f(t, 3)} h`], 'capaciteit', [`capaciteit = <i>I</i>·<i>t</i> = ${H.f(I, 2)} × ${H.f(t, 3)} = ${H.f(C, 3)} Ah`, `<span class="let">${m} min = ${m}/60 h = ${H.f(m / 60, 2)} h.</span>`]) }; } }
  ]}
  ]
};
})();
