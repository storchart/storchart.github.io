// =====================================================================
// FORMULES in Denkwerk: lezen, netjes tonen (MathML) en vergelijken.
// - FORMULE.lees('2pi A/T', vars)      → boom (of Error met een Nederlandse melding)
// - FORMULE.toon(boom, vars)           → MathML-tekst
// - FORMULE.gelijk(boom, boom2, vars)  → zelfde formule? (vergelijkt op 24 willekeurige punten)
// vars = { T:{b:[1,5]}, Ri:{b:[..], s:['R','i'], ook:['ri']} }
//   b = bereik voor het vergelijken, s = [letter, index] voor de weergave, ook = andere schrijfwijzen
// =====================================================================
window.FORMULE = (() => {
  const FN = ['sin', 'cos', 'tan', 'ln', 'log', 'sqrt', 'wortel', '√'];
  const SUP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };

  function tokens(s, vars) {
    const namen = [];
    Object.entries(vars).forEach(([k, v]) => [k, ...(v.ook || [])].forEach(n => namen.push([n, k])));
    namen.sort((a, b) => b[0].length - a[0].length);
    const T = []; let i = 0;
    while (i < s.length) {
      const c = s[i], rest = s.slice(i);
      if (/\s/.test(c)) { i++; continue; }
      let m = rest.match(/^(\d+(?:[.,]\d+)?|[.,]\d+)/);
      if (m) { T.push({ t: 'n', v: parseFloat(m[0].replace(',', '.')) }); i += m[0].length; continue; }
      if ('⁻⁰¹²³⁴⁵⁶⁷⁸⁹'.includes(c)) {
        let neg = false, g = '', j = i;
        if (s[j] === '⁻') { neg = true; j++; }
        while (s[j] in SUP) g += SUP[s[j++]];
        if (!g) throw Error('Na het minteken in de exponent hoort een getal.');
        T.push({ t: 'sup', v: neg ? -g : +g }); i = j; continue;
      }
      if ('+*·×/:^()−-–'.includes(c)) { T.push({ t: { '·': '*', '×': '*', ':': '/', '−': '-', '–': '-' }[c] || c }); i++; continue; }
      if (c === '[' || c === '{') { T.push({ t: '(' }); i++; continue; }
      if (c === ']' || c === '}') { T.push({ t: ')' }); i++; continue; }
      if ('½¼¾'.includes(c)) { T.push({ t: 'n', v: { '½': .5, '¼': .25, '¾': .75 }[c] }); i++; continue; }
      const f = FN.find(n => rest.toLowerCase().startsWith(n));
      if (f) { T.push({ t: 'f', v: { wortel: 'sqrt', '√': 'sqrt' }[f] || f }); i += f.length; continue; }
      const v = namen.find(([n]) => rest.startsWith(n));
      if (v) { T.push({ t: 'v', v: v[1] }); i += v[0].length; continue; }
      if (/^pi/i.test(rest)) { T.push({ t: 'c', v: 'pi' }); i += 2; continue; }
      if (c === 'π') { T.push({ t: 'c', v: 'pi' }); i++; continue; }
      if (c === 'e') { T.push({ t: 'c', v: 'e' }); i++; continue; }
      if (c === '=') throw Error('Typ alleen wat rechts van het =-teken komt.');
      // hoofdletter/kleine letter verwisseld, maar maar één mogelijkheid
      const w = namen.filter(([n]) => rest.toLowerCase().startsWith(n.toLowerCase()));
      if (w.length && new Set(w.map(x => x[1])).size === 1) { T.push({ t: 'v', v: w[0][1] }); i += w[0][0].length; continue; }
      throw Error(`‘${c}’ hoort niet in dit antwoord.`);
    }
    return T;
  }

  function lees(s, vars) {
    if (!String(s).trim()) throw Error('Vul een formule in.');
    const T = tokens(String(s), vars); let p = 0;
    const kijk = () => T[p] && T[p].t;
    const som = () => {
      let l;
      if (kijk() === '-') { p++; l = { o: 'neg', a: prod() }; } else { if (kijk() === '+') p++; l = prod(); }
      while (kijk() === '+' || kijk() === '-') { const o = T[p++].t; l = { o, a: l, b: prod() }; }
      return l;
    };
    const prod = () => {
      let l = macht();
      for (;;) {
        const k = kijk();
        if (k === '*' || k === '/') { p++; l = { o: k, a: l, b: factor() }; }
        else if (k && 'nvcf('.includes(k)) l = { o: '*', a: l, b: macht() };
        else return l;
      }
    };
    const factor = () => { if (kijk() === '-') { p++; return { o: 'neg', a: factor() }; } return macht(); };
    const macht = () => {
      let l = atoom();
      while (kijk() === '^' || kijk() === 'sup') {
        if (kijk() === 'sup') l = { o: '^', a: l, b: { o: 'n', v: T[p++].v } };
        else { p++; l = { o: '^', a: l, b: kijk() === '-' ? (p++, { o: 'neg', a: macht() }) : macht() }; }
      }
      return l;
    };
    const haak = () => { p++; const x = som(); if (kijk() !== ')') throw Error('Er ontbreekt een haakje ).'); p++; return x; };
    const atoom = () => {
      const t = T[p];
      if (!t) throw Error('De formule is nog niet af.');
      if (t.t === '(') return haak();
      p++;
      if (t.t === 'n' || t.t === 'v' || t.t === 'c') return { o: t.t, v: t.v };
      if (t.t === 'f') {
        let m = null;
        if (kijk() === 'sup') m = { o: 'n', v: T[p++].v };
        else if (kijk() === '^') { p++; m = atoom(); }
        if (kijk() !== '(') {
          if (t.v === 'sqrt' && T[p] && 'nvc'.includes(T[p].t)) return { o: 'f', f: t.v, a: atoom() };
          throw Error(`Zet haakjes na ${t.v === 'sqrt' ? '√' : t.v}, bijvoorbeeld ${t.v === 'sqrt' ? '√' : t.v}(…).`);
        }
        const x = { o: 'f', f: t.v, a: haak() };
        return m ? { o: '^', a: x, b: m } : x;
      }
      throw Error('Hier klopt iets niet in de formule. Kijk naar de tekens en de haakjes.');
    };
    const r = som();
    if (p < T.length) throw Error(T[p].t === ')' ? 'Er staat een haakje ) te veel.' : 'Hier klopt iets niet in de formule.');
    return r;
  }

  function reken(b, w) {
    switch (b.o) {
      case 'n': return b.v;
      case 'c': return b.v === 'pi' ? Math.PI : Math.E;
      case 'v': return w[b.v];
      case 'neg': return -reken(b.a, w);
      case '+': return reken(b.a, w) + reken(b.b, w);
      case '-': return reken(b.a, w) - reken(b.b, w);
      case '*': return reken(b.a, w) * reken(b.b, w);
      case '/': return reken(b.a, w) / reken(b.b, w);
      case '^': return Math.pow(reken(b.a, w), reken(b.b, w));
      case 'f': return { sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log10, sqrt: Math.sqrt }[b.f](reken(b.a, w));
    }
  }

  function gelijk(a, b, vars, tol = 1e-7) {
    let n = 0;
    for (let i = 0; i < 24; i++) {
      const w = {}; Object.entries(vars).forEach(([k, v]) => { const [l, h] = v.b || [1, 5]; w[k] = l + Math.random() * (h - l); });
      const x = reken(a, w), y = reken(b, w);
      if (!isFinite(y)) continue;
      if (!isFinite(x) || Math.abs(x - y) > tol * Math.max(Math.abs(x), Math.abs(y), 1e-9)) return false;
      n++;
    }
    return n > 5;
  }

  /* ── weergave ── */
  const getal = v => String(+v.toPrecision(12)).replace('.', ',');
  const naam = (k, vars) => { const s = (vars[k] || {}).s; return s ? s.length < 2 ? `<mi>${s[0]}</mi>` : `<msub><mi>${s[0]}</mi><mrow>${/^[\d½]+$/.test(s[1]) ? `<mn>${s[1]}</mn>` : `<mi mathvariant="normal">${s[1]}</mi>`}</mrow></msub>` : `<mi>${k}</mi>`; };
  const pr = b => ({ '+': 1, '-': 1, neg: 1, '*': 2, '/': 3, '^': 4 }[b.o] || 5);
  const eerste = b => b.o === '*' ? eerste(b.a) : b.o === '^' ? eerste(b.a) : b;
  const laatste = b => b.o === '*' ? laatste(b.b) : b;
  function mml(b, V) {
    const h = (x, min) => pr(x) < min ? `<mrow><mo>(</mo>${mml(x, V)}<mo>)</mo></mrow>` : mml(x, V);
    switch (b.o) {
      case 'n': return `<mn>${getal(b.v)}</mn>`;
      case 'c': return b.v === 'pi' ? '<mi mathvariant="normal">π</mi>' : '<mi mathvariant="normal">e</mi>';
      case 'v': return naam(b.v, V);
      case 'neg': return `<mrow><mo form="prefix">−</mo>${h(b.a, 2)}</mrow>`;
      case '+': case '-': return `<mrow>${h(b.a, 1)}<mo>${b.o === '-' ? '−' : '+'}</mo>${h(b.b, b.o === '-' || b.b.o === 'neg' ? 2 : 1)}</mrow>`;
      case '*': {
        const n = eerste(b.b).o === 'n', f = laatste(b.a).o === 'f' || b.b.o === '/' || laatste(b.a).o === '/';
        return `<mrow>${h(b.a, 2)}${n || f ? '<mo>·</mo>' : '<mspace width="0.17em"/>'}${h(b.b, 2)}</mrow>`;
      }
      case '/': return `<mfrac><mrow>${mml(b.a, V)}</mrow><mrow>${mml(b.b, V)}</mrow></mfrac>`;
      case '^':
        if (b.a.o === 'f' && b.a.f !== 'sqrt') return `<mrow><msup><mi mathvariant="normal">${b.a.f}</mi><mrow>${mml(b.b, V)}</mrow></msup><mo>(</mo>${mml(b.a.a, V)}<mo>)</mo></mrow>`;
        return `<msup>${b.a.o === '/' || pr(b.a) < 5 ? `<mrow><mo>(</mo>${mml(b.a, V)}<mo>)</mo></mrow>` : mml(b.a, V)}<mrow>${mml(b.b, V)}</mrow></msup>`;
      case 'f': return b.f === 'sqrt' ? `<msqrt>${mml(b.a, V)}</msqrt>` : `<mrow><mi mathvariant="normal">${b.f}</mi><mo>(</mo>${mml(b.a, V)}<mo>)</mo></mrow>`;
    }
  }
  const toon = (b, V) => `<math displaystyle="true">${mml(b, V || {})}</math>`;
  return { lees, reken, gelijk, toon };
})();
