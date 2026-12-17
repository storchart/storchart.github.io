/* ═══════════════════════════════════════════════════════════════════════════
   Modelleeromgeving (VWO 6 H17 Modelleren) – storchart.github.io/oefenen
   Tekstmodel zoals in het centraal examen: modelregels + startwaarden,
   Als … Dan … Anders … EindAls, Stop, EN/OF, Teken(), Abs(), sqrt(), ^, decimale komma.
   - MODEL.vertaal(regels, start)  → gecompileerd model (of fout met regelnummer)
   - MODEL.draai(regels, start, opties) → {kol:{naam:[waarden]}, namen, n, fout, gestopt}
   - MODEL.omgeving(el, cfg)       → interactieve omgeving (editor, grafiek, tabel, stap voor stap)
   - Elementen <div class="mo-auto" data-mo='{…json…}'> worden vanzelf een omgeving
     (ook in vragen van Oefenen; zie MutationObserver onderaan).
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
'use strict';
if (window.MODEL) return;

/* ───────────── tekst voorbewerken ───────────── */
function schoon(s) {
  return String(s == null ? '' : s)
    .replace(/\r/g, '')
    .replace(/[·×∗⋅]/g, '*').replace(/[−–—]/g, '-').replace(/÷/g, '/')
    .replace(/²/g, '^2').replace(/³/g, '^3').replace(/√\s*\(/g, 'sqrt(')
    .replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/≠/g, '<>').replace(/π/g, 'pi')
    .replace(/[‘’`]/g, "'").replace(/\u00a0/g, ' ');
}
const KEYW = { als: 'ALS', if: 'ALS', dan: 'DAN', then: 'DAN', anders: 'ANDERS', else: 'ANDERS',
  eindals: 'EINDALS', endif: 'EINDALS', stop: 'STOP', en: 'EN', and: 'EN', of: 'OF', or: 'OF', niet: 'NIET', not: 'NIET' };

class ModelFout extends Error { constructor(msg, regel, deel) { super(msg); this.regel = regel; this.deel = deel; } }

/* ───────────── tokenizer ───────────── */
function tokens(tekst, deel) {
  const regels = schoon(tekst).split('\n'), uit = [];
  regels.forEach((r0, i) => {
    const nr = i + 1;
    let r = r0;
    // commentaar: alles vanaf een ' (Coach) of //
    const c1 = r.indexOf("'"), c2 = r.indexOf('//');
    const c = [c1, c2].filter(x => x >= 0);
    if (c.length) r = r.slice(0, Math.min(...c));
    // startwaarden: eenheid tussen haakjes aan het eind mag ("t = 0 (s)", "v = 7,5 (m s-1)")
    if (deel === 'start') r = r.replace(/\s+\(\s*[a-zA-Zµ°ºΩ%][a-zA-Zµ°ºΩ%0-9\s\-^⁻¹²³/·.]*\)\s*$/, '');
    if (/(\.\.\.|…)/.test(r)) throw new ModelFout(`Regel ${nr} is nog niet compleet: vul de puntjes in.`, nr, deel);
    let p = 0;
    const lijn = [];
    while (p < r.length) {
      const ch = r[p];
      if (/\s/.test(ch)) { p++; continue; }
      let m;
      if ((m = /^\d+(?:[.,]\d+)?(?:[eE][+-]?\d+)?/.exec(r.slice(p))) || (m = /^[.,]\d+(?:[eE][+-]?\d+)?/.exec(r.slice(p)))) {
        lijn.push({ t: 'NUM', v: parseFloat(m[0].replace(',', '.')), r: nr }); p += m[0].length; continue;
      }
      if ((m = /^[A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ_0-9]*/.exec(r.slice(p)))) {
        const w = m[0], k = KEYW[w.toLowerCase()];
        if (w.toLowerCase() === 'eind' && /^\s*als\b/i.test(r.slice(p + 4))) { // "Eind Als"
          const mm = /^eind\s*als/i.exec(r.slice(p)); lijn.push({ t: 'EINDALS', r: nr }); p += mm[0].length; continue;
        }
        lijn.push(k ? { t: k, r: nr } : { t: 'ID', v: w, r: nr }); p += w.length; continue;
      }
      const twee = r.substr(p, 2);
      if (['<=', '>=', '<>', '==', '!='].includes(twee)) { lijn.push({ t: 'OP', v: twee === '==' ? '=' : twee === '!=' ? '<>' : twee, r: nr }); p += 2; continue; }
      if ('+-*/^()<>=;,'.includes(ch)) { lijn.push({ t: 'OP', v: ch === ',' ? ';' : ch, r: nr }); p++; continue; }
      throw new ModelFout(`Regel ${nr}: het teken "${ch}" begrijpt het model niet.`, nr, deel);
    }
    if (lijn.length) { uit.push(...lijn); uit.push({ t: 'NL', r: nr }); }
  });
  uit.push({ t: 'EOF', r: regels.length });
  return uit;
}

/* ───────────── parser ───────────── */
const FUNCS = {
  sqrt: 1, wortel: 1, sin: 1, cos: 1, tan: 1, arcsin: 1, asin: 1, arccos: 1, acos: 1, arctan: 1, atan: 1,
  abs: 1, teken: 1, sign: 1, sgn: 1, exp: 1, ln: 1, log: 1, min: 2, max: 2, round: 1, afronden: 1, int: 1, sqr: 1
};
function parse(tekst, deel) {
  const T = tokens(tekst, deel); let i = 0;
  const kijk = () => T[i], neem = () => T[i++];
  const is = (t, v) => T[i].t === t && (v === undefined || T[i].v === v);
  const fout = (msg, tk) => { throw new ModelFout(`Regel ${(tk || T[i]).r}: ${msg}`, (tk || T[i]).r, deel); };
  const verwacht = (t, v, wat) => { if (!is(t, v)) fout(`hier verwacht ik ${wat}.`); return neem(); };
  const slaNL = () => { while (is('NL')) i++; };

  function expr() { return of_(); }
  function of_() { let a = en_(); while (is('OF')) { neem(); const b = en_(); a = { k: 'of', a, b }; } return a; }
  function en_() { let a = niet_(); while (is('EN')) { neem(); const b = niet_(); a = { k: 'en', a, b }; } return a; }
  function niet_() { if (is('NIET')) { neem(); return { k: 'niet', a: niet_() }; } return verg(); }
  function verg() {
    let a = som(); const delen = [];
    while (is('OP') && ['<', '>', '<=', '>=', '=', '<>'].includes(kijk().v)) { const op = neem().v; const b = som(); delen.push({ op, a, b }); a = b; }
    if (!delen.length) return a;
    let r = { k: 'cmp', op: delen[0].op, a: delen[0].a, b: delen[0].b };
    for (let j = 1; j < delen.length; j++) r = { k: 'en', a: r, b: { k: 'cmp', op: delen[j].op, a: delen[j].a, b: delen[j].b } };
    return r;
  }
  function som() { let a = prod(); while (is('OP', '+') || is('OP', '-')) { const op = neem().v; const b = prod(); a = { k: 'bin', op, a, b }; } return a; }
  function prod() { let a = un(); while (is('OP', '*') || is('OP', '/')) { const op = neem().v; const b = un(); a = { k: 'bin', op, a, b }; } return a; }
  function un() { if (is('OP', '-')) { neem(); return { k: 'neg', a: un() }; } if (is('OP', '+')) { neem(); return un(); } return macht(); }
  function macht() { const a = atoom(); if (is('OP', '^')) { neem(); const b = un(); return { k: 'bin', op: '^', a, b }; } return a; }
  function atoom() {
    const tk = kijk();
    if (tk.t === 'NUM') { neem(); return { k: 'num', v: tk.v }; }
    if (tk.t === 'ID') {
      neem(); const nm = tk.v, lc = nm.toLowerCase();
      if (is('OP', '(') && FUNCS[lc]) {
        neem(); const args = [expr()];
        while (is('OP', ';')) { neem(); args.push(expr()); }
        verwacht('OP', ')', 'een sluithaakje )');
        if (args.length !== FUNCS[lc]) fout(`${nm}() heeft ${FUNCS[lc]} getal${FUNCS[lc] > 1 ? 'len (gescheiden door ;)' : ''} nodig.`, tk);
        return { k: 'fn', f: lc, args, r: tk.r };
      }
      if (lc === 'pi' ) return { k: 'num', v: Math.PI };
      return { k: 'var', n: nm, r: tk.r };
    }
    if (is('OP', '(')) { neem(); const e = expr(); verwacht('OP', ')', 'een sluithaakje )'); return e; }
    if (tk.t === 'NL' || tk.t === 'EOF') fout('de regel houdt te vroeg op.');
    fout(`"${tk.v || tk.t.toLowerCase()}" staat hier niet goed.`);
  }
  function stmt() {
    const tk = kijk();
    if (tk.t === 'STOP') { neem(); return { k: 'stop', r: tk.r }; }
    if (tk.t === 'ALS') {
      neem(); const c = expr();
      if (!is('DAN')) fout('na de voorwaarde hoort "Dan".');
      neem();
      const dan = blok(['ANDERS', 'EINDALS']); let anders = [];
      if (is('ANDERS')) { neem(); anders = blok(['EINDALS']); }
      if (!is('EINDALS')) fout('elke "Als" moet afgesloten worden met "EindAls".', tk);
      neem();
      return { k: 'als', c, dan, anders, r: tk.r };
    }
    if (tk.t === 'ID') {
      neem();
      if (!is('OP', '=')) fout(`na "${tk.v}" verwacht ik "=". Een modelregel ziet eruit als: grootheid = formule.`);
      neem(); const e = expr();
      return { k: 'zet', n: tk.v, e, r: tk.r };
    }
    if (tk.t === 'DAN' || tk.t === 'ANDERS' || tk.t === 'EINDALS') fout(`"${tk.t === 'EINDALS' ? 'EindAls' : tk.t[0] + tk.t.slice(1).toLowerCase()}" zonder "Als" ervoor.`);
    fout('een modelregel begint met een grootheid, "Als" of "Stop".');
  }
  function blok(eind) {
    const lijst = []; slaNL();
    while (!eind.some(e => is(e)) && !is('EOF')) { lijst.push(stmt()); slaNL(); }
    return lijst;
  }
  const prog = blok([]);
  return prog;
}

/* ───────────── evaluator ───────────── */
function maakEval(opt) {
  const graden = opt.hoek !== 'rad', D = Math.PI / 180;
  const F = {
    sqrt: x => { if (x < 0) throw new Error('wortel'); return Math.sqrt(x); }, wortel: x => F.sqrt(x), sqr: x => x * x,
    sin: x => Math.sin(graden ? x * D : x), cos: x => Math.cos(graden ? x * D : x), tan: x => Math.tan(graden ? x * D : x),
    arcsin: x => Math.asin(x) / (graden ? D : 1), arccos: x => Math.acos(x) / (graden ? D : 1), arctan: x => Math.atan(x) / (graden ? D : 1),
    abs: Math.abs, teken: x => Math.sign(x), exp: Math.exp, ln: Math.log, log: Math.log10, min: Math.min, max: Math.max,
    round: Math.round, int: Math.trunc
  };
  F.asin = F.arcsin; F.acos = F.arccos; F.atan = F.arctan; F.sign = F.teken; F.sgn = F.teken; F.afronden = F.round;
  function ev(n, V) {
    switch (n.k) {
      case 'num': return n.v;
      case 'var': { const w = V[n.n]; if (w === undefined) { const e = new ModelFout(`Regel ${n.r}: "${n.n}" heeft nog geen waarde. Geef ${n.n} een startwaarde of reken hem eerder uit in de modelregels.`, n.r); e.onbekend = n.n; throw e; } return w; }
      case 'neg': return -ev(n.a, V);
      case 'bin': {
        const a = ev(n.a, V), b = ev(n.b, V);
        if (n.op === '+') return a + b; if (n.op === '-') return a - b; if (n.op === '*') return a * b;
        if (n.op === '/') return a / b;
        return Math.pow(a, b);
      }
      case 'fn': {
        const a = n.args.map(x => ev(x, V));
        try { return F[n.f](...a); } catch (e) { throw new ModelFout(`Regel ${n.r}: de wortel van een negatief getal kan niet.`, n.r); }
      }
      case 'cmp': {
        const a = ev(n.a, V), b = ev(n.b, V), eps = 1e-12 * Math.max(1, Math.abs(a), Math.abs(b));
        switch (n.op) { case '<': return a < b; case '>': return a > b; case '<=': return a <= b; case '>=': return a >= b; case '=': return Math.abs(a - b) <= eps; default: return Math.abs(a - b) > eps; }
      }
      case 'en': return !!ev(n.a, V) && !!ev(n.b, V);
      case 'of': return !!ev(n.a, V) || !!ev(n.b, V);
      case 'niet': return !ev(n.a, V);
    }
  }
  return ev;
}
const STOP = {};
function voerUit(lijst, V, ev, deel) {
  for (const s of lijst) {
    if (s.k === 'zet') {
      const w = ev(s.e, V);
      if (typeof w === 'boolean') throw new ModelFout(`Regel ${s.r}: rechts van "=" staat een voorwaarde, geen formule.`, s.r, deel);
      V[s.n] = w;
    } else if (s.k === 'als') { if (voerUit(ev(s.c, V) ? s.dan : s.anders, V, ev, deel) === STOP) return STOP; }
    else if (s.k === 'stop') return STOP;
  }
}
function* stapper(lijst, V, ev) {
  for (const s of lijst) {
    if (s.k === 'zet') { V[s.n] = ev(s.e, V); yield { r: s.r, n: s.n }; }
    else if (s.k === 'als') { const c = !!ev(s.c, V); yield { r: s.r, c }; const z = yield* stapper(c ? s.dan : s.anders, V, ev); if (z === STOP) return STOP; }
    else if (s.k === 'stop') { yield { r: s.r, stop: true }; return STOP; }
  }
}
function namenIn(lijst, uit) {
  for (const s of lijst) { if (s.k === 'zet') { if (!uit.includes(s.n)) uit.push(s.n); } else if (s.k === 'als') { namenIn(s.dan, uit); namenIn(s.anders, uit); } }
  return uit;
}

function vertaal(regels, start, opt) {
  opt = opt || {};
  const m = { fout: null };
  try { m.start = parse(start, 'start'); } catch (e) { m.fout = e; m.foutDeel = 'start'; e.deel = 'start'; return m; }
  try { m.regels = parse(regels, 'regels'); } catch (e) { m.fout = e; m.foutDeel = 'regels'; e.deel = 'regels'; return m; }
  for (const s of m.start) if (s.k !== 'zet') { m.fout = new ModelFout(`Startwaarden regel ${s.r}: bij de startwaarden horen alleen regels als "grootheid = getal".`, s.r, 'start'); m.foutDeel = 'start'; return m; }
  m.ev = maakEval(opt);
  m.namen = namenIn(m.start, []); namenIn(m.regels, m.namen);
  return m;
}

/* Draai het model. Geeft per grootheid een kolom met waarden: rij 0 = na de startwaarden, daarna één rij per iteratie. */
function draai(regels, start, opt) {
  opt = opt || {};
  const m = typeof regels === 'object' && regels && regels.ev ? regels : vertaal(regels, start, opt);
  const max = opt.max || 200000;
  const res = { kol: {}, namen: m.namen || [], n: 0, fout: null, gestopt: false, it: 0 };
  if (m.fout) { res.fout = m.fout; res.foutDeel = m.foutDeel; return res; }
  const V = Object.create(null);
  try { voerUit(m.start, V, m.ev, 'start'); } catch (e) { res.fout = e; res.foutDeel = 'start'; e.deel = 'start'; return res; }
  for (const n of res.namen) res.kol[n] = [];
  const bewaar = () => { for (const n of res.namen) res.kol[n].push(V[n] === undefined ? null : V[n]); res.n++; };
  bewaar();
  try {
    for (let it = 1; it <= max; it++) {
      const z = voerUit(m.regels, V, m.ev, 'regels');
      res.it = it;
      for (const n of res.namen) { const w = V[n]; if (typeof w === 'number' && !isFinite(w)) throw new ModelFout(`Na ${it} stappen wordt ${n} oneindig groot of onbepaald (deling door 0?).`, 0, 'regels'); }
      bewaar();
      if (z === STOP) { res.gestopt = true; break; }
    }
  } catch (e) { res.fout = e; res.foutDeel = e.deel || 'regels'; }
  res.eind = {}; for (const n of res.namen) res.eind[n] = V[n];
  if (!res.gestopt && !res.fout) res.maxBereikt = true;
  return res;
}

/* ───────────── getallen netjes (Nederlands) ───────────── */
function getal(x, sig) {
  if (x === null || x === undefined || Number.isNaN(x)) return '';
  if (typeof x === 'boolean') return x ? 'waar' : 'onwaar';
  if (x === 0) return '0';
  sig = sig || 4;
  const a = Math.abs(x);
  if (a >= 1e5 || a < 1e-3) {
    const e = Math.floor(Math.log10(a)); let mnt = x / Math.pow(10, e);
    let s = mnt.toPrecision(sig); if (Math.abs(parseFloat(s)) >= 10) { s = (mnt / 10).toPrecision(sig); return s.replace('.', ',') + '·10' + sup(e + 1); }
    return s.replace('.', ',') + '·10' + sup(e);
  }
  let s = Number(x.toPrecision(sig)).toString();
  return s.replace('.', ',');
}
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const sup = n => String(n).split('').map(c => SUP[c]).join('');
function asGetal(x) { // as-labels
  if (x === 0) return '0';
  const a = Math.abs(x);
  if (a >= 1e5 || a < 1e-3) return getal(x, 3);
  return Number(x.toPrecision(6)).toString().replace('.', ',');
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ───────────── grafiek (SVG) ───────────── */
function mooieStap(bereik, n) {
  const ruw = bereik / n, e = Math.pow(10, Math.floor(Math.log10(ruw))), f = ruw / e;
  return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * e;
}
function asBereik(min, max, metNul) {
  if (metNul) { min = Math.min(min, 0); max = Math.max(max, 0); }
  if (!(isFinite(min) && isFinite(max))) return { min: 0, max: 1, stap: 0.2 };
  if (max - min < 1e-12 * Math.max(1, Math.abs(max))) { const d = Math.abs(max) * 0.1 || 1; min -= d; max += d; }
  const stap = mooieStap(max - min, 6);
  return { min: Math.floor(min / stap - 1e-9) * stap, max: Math.ceil(max / stap + 1e-9) * stap, stap };
}
const KLEUREN = ['#58a6ff', '#3fb950', '#f0883e', '#bc8cff', '#f778ba', '#e3b341'];
/* reeksen: [{x:[], y:[], naam, kleur, streep, punten}] */
function tekenGrafiek(reeksen, o) {
  o = o || {};
  const W = o.w || 640, Hh = o.h || 360, L = 70, R = 16, Tp = 18, B = 46;
  let xs = [], ys = [];
  reeksen.forEach(r => { r.x.forEach((x, i) => { const y = r.y[i]; if (x !== null && y !== null && isFinite(x) && isFinite(y)) { xs.push(x); ys.push(y); } }); });
  if (!xs.length) return `<svg viewBox="0 0 ${W} ${Hh}" class="mo-svg"><text x="${W / 2}" y="${Hh / 2}" fill="#9da7b3" text-anchor="middle" font-size="14">Nog geen gegevens: laat het model lopen.</text></svg>`;
  const mn = a => a.reduce((p, c) => c < p ? c : p, Infinity), mx = a => a.reduce((p, c) => c > p ? c : p, -Infinity);
  const X = asBereik(o.xmin ?? mn(xs), o.xmax ?? mx(xs), o.xNul !== false && mn(xs) >= 0);
  const Y = asBereik(o.ymin ?? mn(ys), o.ymax ?? mx(ys), o.yNul !== false);
  if (o.xmin !== undefined) X.min = o.xmin; if (o.xmax !== undefined) X.max = o.xmax;
  if (o.ymin !== undefined) Y.min = o.ymin; if (o.ymax !== undefined) Y.max = o.ymax;
  const px = x => L + (x - X.min) / (X.max - X.min) * (W - L - R), py = y => Tp + (Y.max - y) / (Y.max - Y.min) * (Hh - Tp - B);
  let s = `<svg viewBox="0 0 ${W} ${Hh}" class="mo-svg" font-family="system-ui,sans-serif">`;
  s += `<rect x="${L}" y="${Tp}" width="${W - L - R}" height="${Hh - Tp - B}" fill="#0d1117" stroke="#30363d"/>`;
  for (let x = X.min, k = 0; x <= X.max + X.stap * 1e-6 && k < 40; x += X.stap, k++) {
    const p = px(x); s += `<line x1="${p}" y1="${Tp}" x2="${p}" y2="${Hh - B}" stroke="#30363d" stroke-width="1"/><text x="${p}" y="${Hh - B + 17}" fill="#9da7b3" font-size="12" text-anchor="middle">${asGetal(Math.abs(x) < X.stap * 1e-6 ? 0 : x)}</text>`;
  }
  for (let y = Y.min, k = 0; y <= Y.max + Y.stap * 1e-6 && k < 40; y += Y.stap, k++) {
    const p = py(y); s += `<line x1="${L}" y1="${p}" x2="${W - R}" y2="${p}" stroke="#30363d" stroke-width="1"/><text x="${L - 6}" y="${p + 4}" fill="#9da7b3" font-size="12" text-anchor="end">${asGetal(Math.abs(y) < Y.stap * 1e-6 ? 0 : y)}</text>`;
  }
  if (Y.min < 0 && Y.max > 0) s += `<line x1="${L}" y1="${py(0)}" x2="${W - R}" y2="${py(0)}" stroke="#6e7681" stroke-width="1.4"/>`;
  if (X.min < 0 && X.max > 0) s += `<line x1="${px(0)}" y1="${Tp}" x2="${px(0)}" y2="${Hh - B}" stroke="#6e7681" stroke-width="1.4"/>`;
  s += `<text x="${(L + W - R) / 2}" y="${Hh - 8}" fill="#e6edf3" font-size="13" text-anchor="middle">${esc(o.xLabel || '')}</text>`;
  s += `<text transform="translate(16 ${(Tp + Hh - B) / 2}) rotate(-90)" fill="#e6edf3" font-size="13" text-anchor="middle">${esc(o.yLabel || '')}</text>`;
  s += `<clipPath id="mo-clip-${o.id || 0}"><rect x="${L}" y="${Tp}" width="${W - L - R}" height="${Hh - Tp - B}"/></clipPath><g clip-path="url(#mo-clip-${o.id || 0})">`;
  reeksen.forEach((r, ri) => {
    const kl = r.kleur || KLEUREN[ri % KLEUREN.length];
    if (r.punten) { r.x.forEach((x, i) => { if (x !== null && r.y[i] !== null) s += `<circle cx="${px(x).toFixed(1)}" cy="${py(r.y[i]).toFixed(1)}" r="3.5" fill="none" stroke="${kl}" stroke-width="1.8"/>`; }); return; }
    const n = r.x.length, stap = Math.max(1, Math.floor(n / 2500));
    let d = '', pen = false;
    for (let i = 0; i < n; i += (i + stap < n ? stap : Math.max(1, n - 1 - i))) {
      const x = r.x[i], y = r.y[i];
      if (x === null || y === null || !isFinite(x) || !isFinite(y)) { pen = false; if (i === n - 1) break; continue; }
      d += (pen ? 'L' : 'M') + px(x).toFixed(1) + ' ' + py(y).toFixed(1); pen = true;
      if (i === n - 1) break;
    }
    s += `<path d="${d}" fill="none" stroke="${kl}" stroke-width="${r.dik || 2.2}" ${r.streep ? 'stroke-dasharray="6 5"' : ''} stroke-linejoin="round"/>`;
  });
  s += '</g>';
  // legenda
  const leg = reeksen.filter(r => r.naam);
  if (leg.length > 1 || o.legenda) {
    let ly = Tp + 8; const lx = L + 10;
    s += `<rect x="${lx - 6}" y="${ly - 4}" width="${Math.min(260, 30 + Math.max(...leg.map(r => r.naam.length)) * 7.2)}" height="${leg.length * 18 + 6}" rx="6" fill="rgba(13,17,23,.85)" stroke="#30363d"/>`;
    leg.forEach((r, ri) => {
      const kl = r.kleur || KLEUREN[reeksen.indexOf(r) % KLEUREN.length];
      s += r.punten ? `<circle cx="${lx + 8}" cy="${ly + 7}" r="3.5" fill="none" stroke="${kl}" stroke-width="1.8"/>` : `<line x1="${lx}" y1="${ly + 7}" x2="${lx + 18}" y2="${ly + 7}" stroke="${kl}" stroke-width="2.4" ${r.streep ? 'stroke-dasharray="5 3"' : ''}/>`;
      s += `<text x="${lx + 24}" y="${ly + 11}" fill="#e6edf3" font-size="12">${esc(r.naam)}</text>`; ly += 18;
    });
  }
  return s + '</svg>';
}

/* ───────────── stijl ───────────── */
const CSS = `
.mo [hidden]{display:none!important}
.mo{background:rgba(22,27,34,.92);border:1px solid #30363d;border-radius:14px;padding:14px;margin:12px 0;color:#e6edf3;font-size:16px;line-height:1.45;text-align:left}
.mo *{box-sizing:border-box}
.mo-kop{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-bottom:10px}
.mo-kop b{font-size:1.02rem}
.mo-rij{display:grid;grid-template-columns:minmax(260px,5fr) minmax(300px,7fr);gap:14px}
@media(max-width:820px){.mo-rij{grid-template-columns:1fr}}
.mo-blok h4{margin:0 0 4px;font-size:.82rem;letter-spacing:.06em;text-transform:uppercase;color:#9da7b3;font-weight:700}
.mo-ed{display:flex;border:1px solid #30363d;border-radius:9px;background:#0d1117;overflow:hidden;margin-bottom:10px}
.mo-ed:focus-within{outline:2px solid #58a6ff}
.mo-nrs{padding:8px 6px 8px 8px;color:#6e7681;text-align:right;font:14px/1.55 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;user-select:none;white-space:pre;background:#11161d;border-right:1px solid #30363d;min-width:34px;overflow:hidden}
.mo-ed textarea{flex:1;border:0;outline:0;resize:vertical;background:transparent;color:#e6edf3;padding:8px 10px;font:14px/1.55 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;min-height:120px;white-space:pre;overflow-x:auto;tab-size:2}
.mo-ed textarea[readonly]{color:#c9d1d9}
.mo-knoppen{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 8px}
.mo button{font:inherit;font-size:.92rem;padding:7px 13px;border-radius:9px;border:0;background:#3fb950;color:#04120a;font-weight:700;cursor:pointer}
.mo button.mo-g{background:transparent;color:#e6edf3;border:1px solid #30363d}
.mo button.mo-b{background:#58a6ff;color:#03122a}
.mo button:disabled{opacity:.4;cursor:not-allowed}
.mo select{font:inherit;font-size:.9rem;padding:4px 8px;border-radius:8px;border:1px solid #30363d;background:#0d1117;color:#e6edf3}
.mo-melding{border-radius:9px;padding:8px 12px;margin:6px 0;font-size:.93rem}
.mo-melding.f{background:rgba(248,81,73,.12);border:1px solid rgba(248,81,73,.5);color:#ffb3ad}
.mo-melding.g{background:rgba(63,185,80,.1);border:1px solid rgba(63,185,80,.45);color:#aff5b4}
.mo-melding.i{background:rgba(88,166,255,.08);border:1px solid rgba(88,166,255,.35);color:#c9e1ff}
.mo-assen{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;font-size:.88rem;color:#9da7b3;margin:6px 0}
.mo-assen label{display:inline-flex;gap:4px;align-items:center;cursor:pointer}
.mo svg.mo-svg{width:100%;max-width:none;height:auto;display:block;background:#0d1117;border-radius:9px}
.mo-tabs{display:flex;gap:4px;margin-bottom:6px}
.mo-tabs button{background:transparent;color:#9da7b3;border:1px solid #30363d;padding:4px 11px;font-size:.85rem}
.mo-tabs button.aan{background:#1f6feb;color:#fff;border-color:#1f6feb}
.mo-tabel{max-height:340px;overflow:auto;border:1px solid #30363d;border-radius:9px}
.mo-tabel table{border-collapse:collapse;width:100%;font:13px ui-monospace,Menlo,Consolas,monospace}
.mo-tabel th,.mo-tabel td{padding:3px 8px;border-bottom:1px solid #21262d;text-align:right;white-space:nowrap}
.mo-tabel th{position:sticky;top:0;background:#161b22;color:#9da7b3}
.mo-lijst{font:14px/1.55 ui-monospace,Menlo,Consolas,monospace;border:1px solid #30363d;border-radius:9px;background:#0d1117;padding:6px 0;margin-bottom:10px}
.mo-lijst div{padding:0 10px;white-space:pre;display:flex;gap:10px}
.mo-lijst div i{color:#6e7681;font-style:normal;min-width:22px;text-align:right}
.mo-lijst div.nu{background:rgba(227,179,65,.22);outline:1px solid rgba(227,179,65,.6)}
.mo-lijst div.uitleg-aan{cursor:help}
.mo-waarden{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:4px 12px;font:13px ui-monospace,Menlo,Consolas,monospace;margin:6px 0}
.mo-waarden span.nieuw{color:#e3b341;font-weight:700}
.mo-uitleg{font-size:.9rem;color:#c9d1d9;margin:6px 0 0;padding:8px 10px;border-left:3px solid #e3b341;background:rgba(227,179,65,.07);border-radius:0 8px 8px 0;min-height:2.6em}
.mo-klein{font-size:.82rem;color:#9da7b3}
.mo-schuif{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;font-size:.9rem;margin:4px 0}
.mo-schuif input[type=range]{width:100%}
.mo-term{border-bottom:1px dotted #e3b341;cursor:help}
`;
function stijl() { if (document.getElementById('mo-stijl')) return; const s = document.createElement('style'); s.id = 'mo-stijl'; s.textContent = CSS; document.head.appendChild(s); }

/* ───────────── interactieve omgeving ───────────── */
let teller = 0;
function omgeving(el, cfg) {
  stijl(); cfg = Object.assign({ x: 't', y: null, stap: true, tabel: true, max: 200000 }, cfg || {});
  const id = ++teller;
  const orig = { regels: (cfg.regels || '').replace(/^\n+|\n+$/g, ''), start: (cfg.start || '').replace(/^\n+|\n+$/g, '') };
  let bewaarSleutel = cfg.opslaan ? 'modelleren:' + cfg.opslaan : null;
  let begin = orig;
  if (bewaarSleutel) { try { const b = JSON.parse(localStorage.getItem(bewaarSleutel) || 'null'); if (b && typeof b.regels === 'string') begin = b; } catch (e) {} }
  const lees = !!cfg.alleenLezen;
  el.classList.add('mo'); el.innerHTML = `
    <div class="mo-kop"><b>${esc(cfg.titel || 'Modelleeromgeving')}</b><span class="mo-klein">${/\b(sin|cos|tan|arcsin|arccos|arctan)\s*\(/i.test(orig.regels + orig.start) ? (cfg.hoek === 'rad' ? 'hoeken in radialen' : 'hoeken in graden') : ''}</span></div>
    ${cfg.intro ? `<div class="mo-melding i">${cfg.intro}</div>` : ''}
    <div class="mo-rij">
      <div class="mo-blok">
        <div data-r="bewerk">
          <h4>Modelregels</h4><div class="mo-ed"><div class="mo-nrs" data-r="nr1"></div><textarea data-r="regels" spellcheck="false" ${lees ? 'readonly' : ''}></textarea></div>
          <h4>Startwaarden</h4><div class="mo-ed"><div class="mo-nrs" data-r="nr2"></div><textarea data-r="start" spellcheck="false" ${lees ? 'readonly' : ''}></textarea></div>
        </div>
        <div data-r="stapvak" hidden>
          <h4>Modelregels – stap voor stap</h4><div class="mo-lijst" data-r="lijst"></div>
          <h4>Waarden nu</h4><div class="mo-waarden" data-r="nu"></div>
          <div class="mo-uitleg" data-r="stapuitleg"></div>
        </div>
        <div class="mo-knoppen">
          <button data-r="lopen">▶ Laat het model lopen</button>
          ${cfg.stap ? '<button class="mo-g" data-r="stapknop">Stap voor stap</button>' : ''}
          ${lees ? '' : '<button class="mo-g" data-r="herstel" title="Zet het model terug zoals het was">Opnieuw beginnen</button>'}
          ${cfg.oplossing ? '<button class="mo-g" data-r="oplos">Toon de oplossing</button>' : ''}
        </div>
        <div data-r="stapknoppen" class="mo-knoppen" hidden>
          <button class="mo-b" data-r="volgende">Volgende regel ▸</button>
          <button class="mo-g" data-r="iteratie">Hele iteratie ▸▸</button>
          <button class="mo-g" data-r="stapstop">Klaar met stappen</button>
        </div>
        <div data-r="melding"></div>
        ${cfg.uitlegRegels ? '<div class="mo-uitleg" data-r="reguitleg">Wijs een modelregel aan (of tik erop) om te zien wat hij doet.</div>' : ''}
        ${cfg.schuiven ? '<div data-r="schuiven"></div>' : ''}
      </div>
      <div class="mo-blok">
        <div class="mo-tabs"><button class="aan" data-tab="g">Grafiek</button>${cfg.tabel ? '<button data-tab="t">Tabel</button>' : ''}<button data-tab="w">Eindwaarden</button></div>
        <div class="mo-assen" data-r="assen"></div>
        <div data-r="paneel-g"></div><div data-r="paneel-t" hidden class="mo-tabel"></div><div data-r="paneel-w" hidden></div>
        <div class="mo-knoppen" style="margin-top:8px"><button class="mo-g" data-r="vasthouden" title="Houd deze grafiek vast om hem te vergelijken met een volgende run">Grafiek vasthouden</button><button class="mo-g" data-r="wis" hidden>Vastgehouden grafieken wissen</button></div>
      </div>
    </div>`;
  const $ = r => el.querySelector(`[data-r="${r}"]`);
  const ta1 = $('regels'), ta2 = $('start');
  ta1.value = begin.regels; ta2.value = begin.start;
  const nummer = (ta, nr) => { const n = ta.value.split('\n').length; nr.textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n'); nr.scrollTop = ta.scrollTop; };
  const pasHoogte = ta => { ta.style.height = 'auto'; ta.style.height = Math.max(120, ta.scrollHeight + 4) + 'px'; };
  [[ta1, $('nr1')], [ta2, $('nr2')]].forEach(([ta, nr]) => {
    nummer(ta, nr); setTimeout(() => pasHoogte(ta), 0);
    ta.addEventListener('input', () => { nummer(ta, nr); pasHoogte(ta); if (bewaarSleutel) try { localStorage.setItem(bewaarSleutel, JSON.stringify({ regels: ta1.value, start: ta2.value })); } catch (e) {} });
    ta.addEventListener('scroll', () => { nr.scrollTop = ta.scrollTop; });
    ta.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); const p = ta.selectionStart; ta.setRangeText('  ', p, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); } });
  });
  // regeluitleg bij aanwijzen (alleen-lezen modellen met uitleg per regel)
  if (cfg.uitlegRegels) {
    const toonUitleg = () => {
      const p = ta1.selectionStart, regel = ta1.value.slice(0, p).split('\n').length;
      const u = cfg.uitlegRegels[regel]; $('reguitleg').innerHTML = u ? `<b>Regel ${regel}:</b> ${u}` : `Regel ${regel}: geen extra uitleg.`;
    };
    ta1.addEventListener('click', toonUitleg); ta1.addEventListener('keyup', toonUitleg);
    ta1.addEventListener('mousemove', e => {
      const r = ta1.getBoundingClientRect(), lh = parseFloat(getComputedStyle(ta1).lineHeight) || 21.7;
      const regel = Math.floor((e.clientY - r.top - 8 + ta1.scrollTop) / lh) + 1; const u = cfg.uitlegRegels[regel];
      if (u) $('reguitleg').innerHTML = `<b>Regel ${regel}:</b> ${u}`;
    });
  }
  let res = null, vast = [], tab = 'g', xSel = cfg.x, ySel = null;
  const melding = (t, kl) => { $('melding').innerHTML = t ? `<div class="mo-melding ${kl || 'i'}">${t}</div>` : ''; };
  function assen() {
    const namen = res && res.namen ? res.namen : [];
    if (!namen.length) { $('assen').innerHTML = ''; return; }
    if (!namen.includes(xSel)) xSel = namen.includes('t') ? 't' : namen[0];
    if (!ySel) ySel = (cfg.y ? [].concat(cfg.y) : [namen.find(n => !['t', 'dt', xSel].includes(n)) || namen[0]]).filter(n => namen.includes(n));
    ySel = ySel.filter(n => namen.includes(n)); if (!ySel.length) ySel = [namen.find(n => n !== xSel) || namen[0]];
    $('assen').innerHTML = `horizontaal: <select data-r="xas">${namen.map(n => `<option ${n === xSel ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>
      &nbsp;verticaal: ${namen.filter(n => n !== xSel && n !== 'dt').map(n => `<label><input type="checkbox" value="${esc(n)}" ${ySel.includes(n) ? 'checked' : ''}>${esc(n)}</label>`).join('')}`;
    $('xas').onchange = e => { xSel = e.target.value; ySel = ySel.filter(n => n !== xSel); teken(); };
    $('assen').querySelectorAll('input[type=checkbox]').forEach(c => c.onchange = () => { ySel = [...$('assen').querySelectorAll('input:checked')].map(i => i.value); teken(); });
  }
  function teken() {
    assen(); const ys = ySel || [];
    const reeksen = [];
    vast.forEach((v, vi) => v.y.forEach((yn, j) => { if (v.kol[v.x] && v.kol[yn]) reeksen.push({ x: v.kol[v.x], y: v.kol[yn], naam: `${yn} (vastgehouden ${vi + 1})`, kleur: '#6e7681', streep: true, dik: 1.6 }); }));
    if (res && !res.fout || (res && res.n > 1)) ys.forEach((yn, j) => reeksen.push({ x: res.kol[xSel], y: res.kol[yn], naam: yn, kleur: KLEUREN[j % KLEUREN.length] }));
    if (cfg.meet && cfg.meet.x) reeksen.push({ x: cfg.meet.x, y: cfg.meet.y, naam: cfg.meet.naam || 'metingen', kleur: '#e3b341', punten: true });
    const yl = ys.length === 1 ? ys[0] + (cfg.eenheden && cfg.eenheden[ys[0]] ? ` (${cfg.eenheden[ys[0]]})` : '') : ys.join(', ');
    const xl = xSel + (cfg.eenheden && cfg.eenheden[xSel] ? ` (${cfg.eenheden[xSel]})` : '');
    $('paneel-g').innerHTML = tekenGrafiek(reeksen, Object.assign({ id, xLabel: xl, yLabel: yl, legenda: vast.length > 0 || !!cfg.meet }, cfg.as || {}));
    if (tab === 't') tabel(); if (tab === 'w') eindw();
  }
  function tabel() {
    if (!res || !res.n) { $('paneel-t').innerHTML = '<p class="mo-klein" style="padding:8px">Laat eerst het model lopen.</p>'; return; }
    const namen = res.namen.filter(n => n !== 'dt'), n = res.n, maxR = 400, stap = Math.max(1, Math.ceil(n / maxR));
    let h = `<table><tr><th>#</th>${namen.map(x => `<th>${esc(x)}</th>`).join('')}</tr>`;
    for (let i = 0; i < n; i += stap) h += `<tr><td>${i}</td>${namen.map(x => `<td>${getal(res.kol[x][i], 4)}</td>`).join('')}</tr>`;
    if ((n - 1) % stap) h += `<tr><td>${n - 1}</td>${namen.map(x => `<td>${getal(res.kol[x][n - 1], 4)}</td>`).join('')}</tr>`;
    $('paneel-t').innerHTML = (stap > 1 ? `<p class="mo-klein" style="padding:4px 8px;margin:0">Elke ${stap}e rij van ${n} rijen (rij 0 = startwaarden).</p>` : '<p class="mo-klein" style="padding:4px 8px;margin:0">Rij 0 = startwaarden, daarna één rij per iteratie.</p>') + h + '</table>';
  }
  function eindw() {
    if (!res || !res.eind) { $('paneel-w').innerHTML = '<p class="mo-klein">Laat eerst het model lopen.</p>'; return; }
    $('paneel-w').innerHTML = `<p class="mo-klein">Waarden toen het model stopte${res.gestopt ? ' (na ' + res.it + ' iteraties)' : ''}:</p><div class="mo-waarden">${res.namen.map(n => `<span><b>${esc(n)}</b> = ${getal(res.eind[n], 5)}</span>`).join('')}</div>`;
  }
  el.querySelectorAll('.mo-tabs button').forEach(b => b.onclick = () => {
    tab = b.dataset.tab; el.querySelectorAll('.mo-tabs button').forEach(c => c.classList.toggle('aan', c === b));
    ['g', 't', 'w'].forEach(t => $('paneel-' + t).hidden = t !== tab); $('assen').hidden = tab !== 'g';
    if (tab === 't') tabel(); if (tab === 'w') eindw();
  });
  function opties() { return { hoek: cfg.hoek, max: cfg.max }; }
  function lopen() {
    stapUit();
    res = draai(ta1.value, ta2.value, opties());
    if (res.fout) {
      melding(`<b>${res.foutDeel === 'start' ? 'Fout in de startwaarden' : 'Fout in de modelregels'}.</b> ${esc(res.fout.message)}`, 'f');
    } else if (res.maxBereikt) melding(`Het model is na ${res.it.toLocaleString('nl-NL')} iteraties gestopt omdat het niet uit zichzelf stopte. Klopt je stopvoorwaarde?`, 'i');
    else melding(`Klaar: ${res.it.toLocaleString('nl-NL')} iteraties${res.gestopt ? ', gestopt door Stop' : ''}.`, 'g');
    teken();
    if (cfg.naLopen) cfg.naLopen(res, api);
    return res;
  }
  $('lopen').onclick = lopen;
  if ($('herstel')) $('herstel').onclick = () => { ta1.value = orig.regels; ta2.value = orig.start; ta1.dispatchEvent(new Event('input')); ta2.dispatchEvent(new Event('input')); res = null; melding(''); teken(); };
  if ($('oplos')) $('oplos').onclick = () => {
    if (!confirm('De oplossing komt in de editor te staan. Doorgaan?')) return;
    ta1.value = cfg.oplossing.regels; ta2.value = cfg.oplossing.start ?? ta2.value; ta1.dispatchEvent(new Event('input')); ta2.dispatchEvent(new Event('input')); lopen();
  };
  $('vasthouden').onclick = () => { if (!res || !res.n) return; vast.push({ kol: res.kol, x: xSel, y: ySel.slice() }); $('wis').hidden = false; teken(); };
  $('wis').onclick = () => { vast = []; $('wis').hidden = true; teken(); };

  /* stap voor stap */
  let S = null;
  function stapAan() {
    const m = vertaal(ta1.value, ta2.value, opties());
    if (m.fout) { melding(`<b>${m.foutDeel === 'start' ? 'Fout in de startwaarden' : 'Fout in de modelregels'}.</b> ${esc(m.fout.message)}`, 'f'); return; }
    const V = Object.create(null);
    try { voerUit(m.start, V, m.ev, 'start'); } catch (e) { melding(`<b>Fout in de startwaarden.</b> ${esc(e.message)}`, 'f'); return; }
    S = { m, V, it: 0, gen: null, regel: 0, nieuw: null, klaar: false };
    res = { kol: {}, namen: m.namen, n: 0, eind: V };
    m.namen.forEach(n => res.kol[n] = [V[n] === undefined ? null : V[n]]); res.n = 1;
    $('bewerk').hidden = true; $('stapvak').hidden = false; $('stapknoppen').hidden = false; $('lopen').disabled = true; if ($('stapknop')) $('stapknop').hidden = true;
    $('lijst').innerHTML = ta1.value.split('\n').map((r, i) => `<div data-l="${i + 1}"><i>${i + 1}</i><span>${esc(r) || ' '}</span></div>`).join('');
    melding('De startwaarden zijn ingelezen. Klik op <b>Volgende regel</b>: het model voert de modelregels één voor één uit.', 'i');
    toonStap('Startwaarden ingelezen. Iteratie 1 begint bij de eerste modelregel.'); teken();
  }
  function bewaarRij() { S.m.namen.forEach(n => { const w = S.V[n]; res.kol[n].push(w === undefined ? null : w); }); res.n++; }
  function stapEen() {
    if (!S || S.klaar) return;
    try {
      if (!S.gen) { S.gen = stapper(S.m.regels, S.V, S.m.ev); S.it++; }
      const r = S.gen.next();
      if (r.done) {
        bewaarRij(); S.gen = null;
        if (r.value === STOP) { S.klaar = true; toonStap(`Het model is gestopt in iteratie ${S.it}.`, 0); return; }
        toonStap(`Iteratie ${S.it} is klaar: alle regels zijn één keer uitgevoerd. De waarden komen als rij ${S.it} in de tabel. De volgende iteratie begint weer bij regel 1.`, 0); teken(); return;
      }
      const st = r.value; let t;
      if (st.n !== undefined) { S.nieuw = st.n; t = `Regel ${st.r}: <b>${esc(st.n)}</b> wordt ${getal(S.V[st.n], 5)}.`; }
      else if (st.stop) t = `Regel ${st.r}: <b>Stop</b>. Het model stopt.`;
      else { S.nieuw = null; t = `Regel ${st.r}: de voorwaarde is <b>${st.c ? 'waar' : 'niet waar'}</b>, dus ${st.c ? 'het model voert uit wat na Dan staat' : 'het model slaat over wat na Dan staat'}.`; }
      toonStap(`Iteratie ${S.it} · ` + t, st.r);
    } catch (e) { melding(esc(e.message), 'f'); S.klaar = true; }
  }
  function stapIteratie() { if (!S || S.klaar) return; const it = S.it + (S.gen ? 0 : 1); let n = 0; do { stapEen(); n++; } while (S && !S.klaar && (S.gen || S.it < it) && n < 500); }
  function toonStap(t, regel) {
    $('lijst').querySelectorAll('div').forEach(d => d.classList.toggle('nu', +d.dataset.l === regel));
    $('nu').innerHTML = S.m.namen.map(n => `<span class="${n === S.nieuw ? 'nieuw' : ''}"><b>${esc(n)}</b> = ${S.V[n] === undefined ? '–' : getal(S.V[n], 5)}</span>`).join('');
    $('stapuitleg').innerHTML = t;
    $('volgende').disabled = $('iteratie').disabled = S.klaar;
  }
  function stapUit() {
    if (!S) return; S = null;
    $('bewerk').hidden = false; $('stapvak').hidden = true; $('stapknoppen').hidden = true; $('lopen').disabled = false; if ($('stapknop')) $('stapknop').hidden = false;
  }
  if ($('stapknop')) $('stapknop').onclick = stapAan;
  $('volgende').onclick = stapEen; $('iteratie').onclick = stapIteratie; $('stapstop').onclick = () => { stapUit(); melding(''); };

  /* schuifjes voor startwaarden (model en meting) */
  if (cfg.schuiven) {
    $('schuiven').innerHTML = '<h4 style="margin-top:6px">Pas de startwaarden aan</h4>' + cfg.schuiven.map((s, i) => `<div class="mo-schuif"><b>${esc(s.n)}</b><input type="range" min="${s.min}" max="${s.max}" step="${s.stap}" data-s="${i}"><span data-w="${i}"></span></div>`).join('');
    const zet = () => {
      cfg.schuiven.forEach((s, i) => {
        const inp = el.querySelector(`[data-s="${i}"]`);
        const re = new RegExp('^(\\s*' + s.n + '\\s*=\\s*)([^\\n\']*)', 'm'); const m = re.exec(ta2.value);
        if (m && inp.dataset.init !== '1') { inp.value = parseFloat(m[2].replace(',', '.')); inp.dataset.init = '1'; }
        el.querySelector(`[data-w="${i}"]`).textContent = String(+inp.value).replace('.', ',');
      });
    };
    zet();
    cfg.schuiven.forEach((s, i) => {
      el.querySelector(`[data-s="${i}"]`).oninput = e => {
        const w = String(+e.target.value).replace('.', ',');
        const re = new RegExp('^(\\s*' + s.n + '\\s*=\\s*)([^\\n\']*)', 'm');
        ta2.value = re.test(ta2.value) ? ta2.value.replace(re, (a, b) => b + w) : ta2.value + `\n${s.n} = ${w}`;
        ta2.dispatchEvent(new Event('input')); zet(); lopen();
      };
    });
  }
  const api = { lopen, el, get res() { return res; }, zet(r, s) { ta1.value = r; if (s !== undefined) ta2.value = s; ta1.dispatchEvent(new Event('input')); ta2.dispatchEvent(new Event('input')); }, get regels() { return ta1.value; }, get start() { return ta2.value; } };
  el.__mo = api;
  teken();
  if (cfg.direct) lopen();
  return api;
}

/* ───────────── automatisch: <div class="mo-auto" data-mo='json'> ───────────── */
function zoekAuto(root) {
  (root.querySelectorAll ? root : document).querySelectorAll('.mo-auto:not(.mo)').forEach(d => {
    try { omgeving(d, JSON.parse(d.getAttribute('data-mo'))); } catch (e) { d.textContent = 'Modelleeromgeving kon niet laden: ' + e.message; }
  });
}
/* HTML voor een automatische omgeving (gebruikt in vragenbestanden) */
function html(cfg) { return `<div class="mo-auto" data-mo="${esc(JSON.stringify(cfg))}"></div>`; }

function start() {
  zoekAuto(document);
  new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.matches && n.matches('.mo-auto:not(.mo)')) zoekAuto(n.parentNode || document); else if (n.querySelector && n.querySelector('.mo-auto:not(.mo)')) zoekAuto(n); } })
    .observe(document.body, { childList: true, subtree: true });
}
if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start(); }

window.MODEL = { vertaal, draai, omgeving, html, getal, tekenGrafiek, schoon, ModelFout, stijl, esc };
})();
