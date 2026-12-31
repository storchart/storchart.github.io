// Denkwerk – tekeningen bij de uitleg. Wordt in index.html toegevoegd aan PROEF.
// Elke tekening is een functie (el, vast): vast = stilstaand (in de tekst met data-fig="naam", of bij de wiskundige uitleg met teken: 'naam'),
// anders verstelbaar (als proef: 'naam' in een deel). Kleuren betekenen binnen één tekening steeds hetzelfde.
window.DENKWERK_TEKEN = ({ grafiek, vlakFig, schuif, nl }) => {
  const G = '#f6dc9c', B = '#8fc4ff', R = '#f0a195', W = '#e8eaf4', D = '#141a30', I = s => `<tspan font-style="italic">${s}</tspan>`;
  const f1 = x => x.toFixed(1), k = (x, n = 1) => x.toFixed(n).replace('.', ',').replace('-', '−');
  const t = (x, y, s, kl = W, a = 'middle', z = 18) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" fill="${kl}" font-size="${z}">${s}</text>`;
  const punt = (x, y, h, kl, z = 8) => { const c = Math.cos(h), s = Math.sin(h); return `<path d="M${f1(x)} ${f1(y)}L${f1(x - c * z * 1.7 - s * z)} ${f1(y - s * z * 1.7 + c * z)}L${f1(x - c * z * 1.7 + s * z)} ${f1(y - s * z * 1.7 - c * z)}Z" fill="${kl}"/>`; };
  const pijl = (a, b, c, d, kl, w = 3) => { const q = Math.atan2(d - b, c - a); return `<path d="M${f1(a)} ${f1(b)}L${f1(c - Math.cos(q) * 10)} ${f1(d - Math.sin(q) * 10)}" stroke="${kl}" stroke-width="${w}"/>` + punt(c, d, q, kl); };
  const vak = (b, h, inh, label, tekst = '', max = 360, basis = 220) => `<figure style="flex:1 1 ${basis}px;max-width:${max}px;margin:8px 0"><svg viewBox="0 0 ${b} ${h}" role="img" aria-label="${label}" font-family="system-ui,sans-serif" style="display:block;width:100%;height:auto">${inh}</svg>${tekst ? `<figcaption style="text-align:center;font-size:.95rem">${tekst}</figcaption>` : ''}</figure>`;
  const naast = (...v) => `<div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:4px 20px">${v.join('')}</div>`;
  const half = h => `<div style="flex:1 1 270px;max-width:400px;min-width:0">${h}</div>`;
  /* bouwt de vaste delen van een verstelbare tekening: figuur, schuifje, uitkomst */
  const bouw = (el, schuiven, teken) => { el.innerHTML = `<div></div>${schuiven}<output></output>`; const inp = [...el.querySelectorAll('input')], out = el.querySelector('output'), z = () => { const [fig, tekst] = teken(...inp.map(i => +i.value)); el.firstChild.innerHTML = fig; out.innerHTML = tekst; }; inp.forEach(i => { i.oninput = z; }); z(); };

  /* sterren: [naam, P/Pzon, T in K, tekst links van het punt]; afgeronde waarden uit de Engelse Wikipedia (dec 2026) */
  const STER = [['zon', 1, 5772], ['Sirius A', 25, 9850], ['Sirius B', .0245, 25400], ['Wega', 47, 9500, 1], ['Aldebaran', 440, 3900, 1], ['Betelgeuze', 8e4, 3780, 1], ['Rigel', 1.2e5, 12100, 1], ['61 Cygni A', .15, 4400, 1], ['Proxima Centauri', .0016, 2830, 1]];
  const LZ = Math.log10(5772), HRL = 'Hertzsprung-Russelldiagram: het vermogen van negen sterren tegen de temperatuur. Heet staat links, koel rechts.';
  /* log = verticale as logaritmisch; eigen = { lt, lp }: eigen ster, met lijnen van gelijke straal */
  const HR = (log, eigen) => {
    const X = l => 62 + (4.7 - l) / 1.4 * 322, Y = l => 330 - (l + 4) / 10 * 296, Yg = p => 330 - p / 125000 * 296, kleur = T => T > 9000 ? '#a9ccff' : T > 5000 ? '#fff0b8' : '#ffb27a';
    let h = '';
    for (const l of [4.6, 4.4, 4.2, 4, 3.8, 3.6, 3.4]) h += `<path d="M${f1(X(l))} 34V330" stroke="#ffffff1c"/>` + t(X(l), 348, k(l), W, 'middle', 15);
    if (log) for (let l = -4; l <= 6; l++) h += `<path d="M62 ${f1(Y(l))}H384" stroke="#ffffff1c"/>` + t(55, Y(l) + 4, String(l).replace('-', '−'), W, 'end', 15);
    else for (let p = 0; p <= 1.2e5; p += 2e4) h += `<path d="M62 ${f1(Yg(p))}H384" stroke="#ffffff1c"/>` + t(55, Yg(p) + 4, p ? p / 1000 + ' 000' : '0', W, 'end', 14);
    if (log) h += `<path d="${[[4.6, 5.2], [4.4, 4], [4.2, 2.8], [4, 1.5], [3.9, .8], [3.76, 0], [3.65, -.9], [3.55, -1.9], [3.45, -2.8]].map(([a, b], i) => (i ? 'L' : 'M') + f1(X(a)) + ' ' + f1(Y(b))).join('')}" fill="none" stroke="${G}" stroke-opacity=".2" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>` + `<text transform="translate(${f1(X(4.33))} ${f1(Y(3) + 2)}) rotate(41)" font-size="14" fill="${G}" text-anchor="middle">hoofdreeks</text>`;
    if (eigen) for (const r of [-2, -1, 0, 1, 2, 3]) { // log P = 2 log R + 4 (log T − log Tzon)
      const a = Math.min(4.7, LZ + (6 - 2 * r) / 4), b = Math.max(3.3, LZ + (-4 - 2 * r) / 4), q = l => 2 * r + 4 * (l - LZ); if (a <= b) continue;
      const m = b + (a - b) * (r > 1 ? .55 : r < 0 ? .6 : .13), hoek = Math.atan2(Y(q(b)) - Y(q(a)), X(b) - X(a)) * 180 / Math.PI;
      h += `<path d="M${f1(X(a))} ${f1(Y(q(a)))}L${f1(X(b))} ${f1(Y(q(b)))}" stroke="${B}" stroke-width="1.5" stroke-dasharray="6 5"/><text transform="translate(${f1(X(m))} ${f1(Y(q(m)) - 5)}) rotate(${f1(hoek)})" text-anchor="middle" font-size="13" fill="${B}" stroke="${D}" stroke-width="3" paint-order="stroke">${nl(10 ** r)} ${I('R')}<tspan font-size="10" dy="3">zon</tspan></text>`; }
    h += `<path d="M62 34V330H384" fill="none" stroke="${W}" stroke-width="1.5"/>` + `<text x="6" y="18" font-size="14" fill="${W}">${log ? `log(${I('P')}/${I('P')}<tspan font-size="10" dy="3">zon</tspan><tspan dy="-3">)</tspan>` : `${I('P')}/${I('P')}<tspan font-size="10" dy="3">zon</tspan>`}</text>` + t(384, 370, `log ${I('T')}`, W, 'end', 16) + t(62, 370, '← heet', '#a9ccff', 'start', 16) + t(300, 370, 'koel →', '#ffb27a', 'end', 16);
    const dun = eigen ? .55 : 1;
    STER.forEach(([naam, p, T, links]) => { const x = X(Math.log10(T)), y = log ? Y(Math.log10(p)) : Yg(p); h += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${naam === 'zon' ? 6 : 5}" fill="${kleur(T)}" stroke="${D}" fill-opacity="${dun}"/>`; if ((log || p > 1e4) && (!eigen || naam === 'zon')) h += `<text x="${f1(x + (links ? -9 : 9))}" y="${f1(y + (naam === 'Wega' ? 0 : naam === 'Sirius A' ? 9 : 5))}" text-anchor="${links ? 'end' : 'start'}" font-size="15" fill="#fff" stroke="${D}" stroke-width="3" paint-order="stroke">${naam}</text>`; });
    if (eigen && eigen.lp >= -4 && eigen.lp <= 6) h += `<circle cx="${f1(X(eigen.lt))}" cy="${f1(Y(eigen.lp))}" r="9" fill="${R}" stroke="#fff" stroke-width="2"/>`;
    return h;
  };

  /* ═══ Fourier: golven, staafjes en geluid ═══ */
  const P2 = 2 * Math.PI, GR = '#8fe3a0';
  /* golven in één figuur: x en y = bereik, L = [{ f, kl, w, d (streepjes), van, tot }], vul = functie (boven nul groen, onder nul roze), as = [[x, tekst], …], extra(X, Y) */
  const golf = (g) => {
    const b = 460, h = g.h || 200, l = 34, o = g.as ? 26 : 10, X = x => l + (x - g.x[0]) / (g.x[1] - g.x[0]) * (b - l - 10), Y = y => 22 + (g.y[1] - y) / (g.y[1] - g.y[0]) * (h - 22 - o), kl = v => Math.min(Math.max(v, g.y[0]), g.y[1]);
    const pad = (f, a, z, N = g.N || 480) => { let d = ''; for (let i = 0; i <= N; i++) { const x = a + (z - a) * i / N; d += (i ? 'L' : 'M') + f1(X(x)) + ' ' + f1(Y(kl(f(x)))); } return d; };
    let s = '';
    if (g.vul) for (const [q, c] of [[1, GR], [-1, R]]) s += `<path d="${pad(x => q * Math.max(0, q * g.vul(x)), ...g.x)}L${f1(X(g.x[1]))} ${f1(Y(0))}L${f1(X(g.x[0]))} ${f1(Y(0))}Z" fill="${c}" fill-opacity=".55"/>`;
    s += `<path d="M${l} 22V${h - o}M${l} ${f1(Y(kl(0)))}H${b - 10}" stroke="${W}" stroke-opacity=".7" stroke-width="1.5" fill="none"/>`;
    (g.as || []).forEach(([x, tx]) => { s += `<path d="M${f1(X(x))} ${h - o}v5" stroke="${W}"/>` + t(x === g.x[1] ? b : X(x), h - 6, tx, W, x === g.x[1] ? 'end' : 'middle', 17); });
    g.L.forEach(q => { s += `<path d="${pad(q.f, q.van ?? g.x[0], q.tot ?? g.x[1])}" fill="none" stroke="${q.kl}" stroke-width="${q.w || 3}" stroke-linejoin="round"${q.d ? ' stroke-dasharray="7 5"' : ''}/>`; });
    if (g.extra) s += g.extra(X, Y);
    s += t(4, 14, g.yl || '', W, 'start', 17) + (g.xl ? t(b - 10, Y(kl(0)) - 6, g.xl, W, 'end', 17) : '');
    return `<div class="fig"><svg viewBox="0 0 ${b} ${h}" role="img" aria-label="${g.label}" font-family="system-ui,sans-serif">${s}</svg></div>`;
  };
  /* spectrum: A = amplitudes van nummer 1, 2, … */
  const staafjes = (A, max = 1) => { const b = 460, h = 130, n = A.length, X = i => 60 + i * (380 / n) + 190 / n, Y = a => 100 - a / max * 78;
    return `<div class="fig"><svg viewBox="0 0 ${b} ${h}" role="img" aria-label="Spectrum met amplitudes ${A.map((a, i) => 'nummer ' + (i + 1) + ': ' + k(a)).join(', ')}" font-family="system-ui,sans-serif"><path d="M34 18V100H450" stroke="${W}" stroke-width="1.5" fill="none"/>${A.map((a, i) => (a ? `<rect x="${f1(X(i) - 7)}" y="${f1(Y(a))}" width="14" height="${f1(100 - Y(a))}" fill="${B}"/>` : '') + t(X(i), 120, i + 1, W, 'middle', 17)).join('')}${t(4, 12, 'amplitude', W, 'start', 17)}${t(34, 120, 'nr.', W, 'middle', 17)}</svg></div>`; };
  /* geluid: alleen na een klik, zacht, en nooit twee tegelijk. A = [amplitude, fase] of amplitude per nummer */
  let ctx = null, bron = null;
  const speel = (A, f0 = 220, duur = 1.5) => {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume();
      if (bron) { try { bron.stop(); } catch (e) {} }
      const re = new Float32Array(A.length + 1), im = new Float32Array(A.length + 1); let som = 0;
      A.forEach((a, i) => { const [m, p] = [].concat(a, 0); re[i + 1] = m * Math.sin(p); im[i + 1] = m * Math.cos(p); som += m; }); if (!som) return;
      const o = ctx.createOscillator(), g = ctx.createGain(), n = ctx.currentTime + .03, rand = Math.min(.02, duur / 10), v = .12 / Math.max(1, som);
      o.setPeriodicWave(ctx.createPeriodicWave(re, im, { disableNormalization: true })); o.frequency.value = f0; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + rand); g.gain.setValueAtTime(v, n + duur - rand); g.gain.linearRampToValueAtTime(0, n + duur); o.start(n); o.stop(n + duur + .02); bron = o;
    } catch (e) { console.warn(e); }
  };
  const knoppen = L => `<div class="acties" style="margin-bottom:10px">${L.map(s => `<button type="button" class="ghost">${s}</button>`).join('')}</div>`;
  const KLANK = { Sinus: [1, 0, 0, 0, 0, 0], Fluit: [1, .15, .05, 0, 0, 0], Gitaar: [1, .55, .3, .2, .15, .05], Klarinet: [1, .05, .7, .05, .4, .05] };
  const klank = (el, metSpectrum) => {
    const A0 = metSpectrum ? KLANK.Gitaar : [1, 0, 0, 0, 0], N = A0.length;
    el.innerHTML = `<div></div><div></div>${metSpectrum ? knoppen(Object.keys(KLANK)) : ''}<div class="acties" style="margin-bottom:10px"><button type="button" class="ghost luister">Luister</button></div>${A0.map((a, i) => schuif(`Nummer ${i + 1}${i ? '' : ' (grondtoon)'}`, 0, 1, .05, a)).join('')}<output></output>`;
    const [fa, fb] = el.children, inp = [...el.querySelectorAll('input')], A = () => inp.map(i => +i.value);
    const z = () => { const a = A(), f = x => a.reduce((s, q, i) => s + q * Math.sin((i + 1) * x), 0), top = Math.max(1.2, ...Array.from({ length: 200 }, (_, i) => Math.abs(f(i * P2 / 200))));
      fa.innerHTML = golf({ x: [0, 2 * P2], y: [-top, top], yl: 'drukverschil', xl: 'tijd', L: [{ f, kl: G }], extra: (X) => `<path d="M${f1(X(P2))} 24V190" stroke="${W}" stroke-opacity=".5" stroke-dasharray="4 5"/>` + t(X(P2 / 2), 198, 'periode 1', W, 'middle', 17) + t(X(P2 * 1.5), 198, 'periode 2', W, 'middle', 17), h: 204, label: 'De som van de sinussen, twee perioden' });
      fb.innerHTML = metSpectrum ? staafjes(a) : ''; const mee = a.map((q, i) => q ? i + 1 : 0).filter(Boolean);
      el.querySelector('output').textContent = mee.length ? `${mee.length === 1 ? 'Nummer' : 'Nummers'} ${mee.join(', ').replace(/, (\d+)$/, ' en $1')} ${mee.length === 1 ? 'klinkt' : 'klinken'}. De grondtoon is 220 Hz.` : 'Alle schuiven staan op nul: stilte.'; };
    inp.forEach(i => { i.oninput = z; }); el.querySelector('.luister').onclick = () => speel(A());
    if (metSpectrum) el.querySelectorAll('.acties')[0].querySelectorAll('button').forEach((b, i) => { b.onclick = () => { Object.values(KLANK)[i].forEach((q, j) => { inp[j].value = q; }); z(); speel(A()); }; });
    z();
  };
  const blok = x => Math.sin(x) >= 0 ? 1 : -1, blokSom = (N, x) => { let s = 0; for (let n = 1; n < 2 * N; n += 2) s += Math.sin(n * x) / n; return 4 / Math.PI * s; };
  /* gemiddelde over een hele periode (0 tot 2π); nul echt als nul tonen */
  const gem = f => { let s = 0; for (let i = 0; i < 720; i++) s += f((i + .5) * P2 / 720); s /= 720; return Math.abs(s) < 1e-9 ? 0 : s; };
  const SA = [3, 1.5, 0, 1, 0], ONB = x => SA.reduce((s, a, i) => s + a * Math.sin((i + 1) * x), 0);
  /* gemiddelde van [2cos(2π2t) + 1,4cos(2π5t)]·e^(−2πift) over 2 s: precies uitgerekend */
  const wik = (f, D = 2) => { const st = (A, q) => { const w = P2 * q; return Math.abs(w) < 1e-9 ? [A / 2, 0] : [A / 2 * Math.sin(w * D) / (w * D), A / 2 * (1 - Math.cos(w * D)) / (w * D)]; }; return [[2, 2 - f], [2, -2 - f], [1.4, 5 - f], [1.4, -5 - f]].map(a => st(...a)).reduce((a, b) => [a[0] + b[0], a[1] + b[1]]); };
  const sinc = x => Math.abs(x) < 1e-9 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x);

  return {
    klank(el) { klank(el, false); },
    klankspectrum(el) { klank(el, true); },
    /* 1 euro met 100% rente, in n delen per jaar: het eindbedrag kruipt naar e */
    rente(el, vast) {
      const N = [1, 2, 4, 12, 52, 365], D = ['één keer per jaar', 'elk half jaar', 'elk kwartaal', 'elke maand', 'elke week', 'elke dag'];
      const fig = i => { const n = N[i], f = x => (1 + 1 / n) ** Math.floor(x * n + 1e-9);
        return [golf({ x: [0, 1], y: [0, 3.5], N: 1200, h: 260, yl: 'bedrag (euro)', as: [[0, '0'], [.5, 'half jaar'], [1, '1 jaar']], L: [{ f: () => Math.E, kl: B, w: 2, d: 1 }, { f, kl: G }], extra: (X, Y) => t(X(0) + 8, Y(Math.E) - 6, 'e = 2,718…', B, 'start', 17) + [1, 2].map(v => t(X(0) - 8, Y(v) + 6, v, W, 'end', 17)).join(''), label: `Bedrag in een jaar als de rente in ${n} delen komt` }),
          `Rente ${D[i]}: ${n} keer ${n === 1 ? 100 : k(100 / n, n > 100 ? 3 : n > 10 ? 2 : 0)}%.<br>Na een jaar: ${k((1 + 1 / n) ** n, 3)} euro.`]; };
      if (vast) { el.innerHTML = fig(3)[0]; return; }
      bouw(el, schuif('Vaker rente (naar rechts)', 0, 5, 1, 0), fig);
    },
    /* van een bedrag naar de exponent: ln aflezen in de grafiek van e^x */
    lnaf(el, vast) {
      const fig = a => { const q = Math.log(a); return [golf({ x: [0, 3.2], y: [0, 22], h: 260, yl: 'bedrag (euro)', as: [0, 1, 2, 3].map(x => [x, x]), L: [{ f: x => Math.exp(x), kl: G, tot: Math.log(22) }], extra: (X, Y) => `<path d="M${f1(X(0))} ${f1(Y(a))}H${f1(X(q))}V${f1(Y(0))}" fill="none" stroke="${B}" stroke-width="2.5" stroke-dasharray="7 5"/><circle cx="${f1(X(q))}" cy="${f1(Y(a))}" r="6" fill="#fff"/><circle cx="${f1(X(q))}" cy="${f1(Y(0))}" r="6" fill="${B}"/>` + t(X(3.2), Y(0) - 8, 'jaar', W, 'end', 17) + [10, 20].map(v => t(X(0) - 6, Y(v) + 6, v, W, 'end', 17)).join(''), label: `Bij een bedrag van ${k(a)} euro hoort ${k(q, 2)} jaar` }),
        `Bedrag: ${k(a, a % 1 ? 1 : 0)} euro.<br>ln ${k(a, a % 1 ? 1 : 0)} = ${k(q, 2)}, dus na ${k(q, 2)} jaar.`]; };
      if (vast) { el.innerHTML = fig(5)[0]; return; }
      bouw(el, schuif('Bedrag', 1, 20, .5, 5), fig);
    },
    /* zelfde amplitudes, andere fase */
    fase(el) {
      bouw(el, schuif('Nummer 3 opzij schuiven', 0, 360, 10, 0), g => { const p = g * Math.PI / 180, f = x => Math.sin(x) + .5 * Math.sin(3 * x + p); el.dataset.p = p;
        return [golf({ x: [0, 2 * P2], y: [-1.6, 1.6], yl: 'drukverschil', xl: 'tijd', L: [{ f, kl: G }], h: 180, label: 'Som van nummer 1 en een verschoven nummer 3' }) + staafjes([1, 0, .5, 0, 0]), `Verschuiving: ${g}°. De amplitudes zijn nog steeds 1 en 0,5.`]; });
      el.insertAdjacentHTML('beforeend', knoppen(['Luister'])); el.querySelector('button').onclick = () => speel([1, 0, [.5, +el.dataset.p]]);
    },
    /* blokgolf uit steeds meer sinussen */
    blokgolf(el, vast) {
      const fig = N => { let top = 0; for (let i = 1; i < 4000; i++) top = Math.max(top, blokSom(N, i * Math.PI / 4000)); return [golf({ x: [-.6, P2 + .6], y: [-1.45, 1.45], N: 900, xl: 'x', L: [{ f: blok, kl: B, w: 2, d: 1 }, { f: x => blokSom(N, x), kl: G, w: 2.5 }], h: 230, label: `Blokgolf benaderd met ${N} sinussen` }), `${N === 1 ? 'Alleen nummer 1' : `${N} sinussen: nummer ${N < 5 ? Array.from({ length: N }, (_, i) => 2 * i + 1).join(', ').replace(/, (\d+)$/, ' en $1') : `1, 3, 5, … tot en met ${2 * N - 1}`}`}.<br>Hoogste punt: ${k(top, 2)}`]; };
      if (vast) { el.innerHTML = fig(5)[0]; return; }
      bouw(el, schuif('Aantal sinussen', 1, 40, 1, 1), N => { el.dataset.n = N; return fig(N); });
      el.insertAdjacentHTML('beforeend', knoppen(['Luister'])); el.querySelector('button').onclick = () => speel(Array.from({ length: 2 * el.dataset.n - 1 }, (_, i) => i % 2 ? 0 : 1 / (i + 1)));
    },
    /* product van twee sinussen: boven nul groen, onder nul roze */
    product(el, vast) {
      const fig = (a, b) => { const p = x => Math.sin(a * x) * Math.sin(b * x), m = gem(p); return [golf({ x: [0, P2], y: [-1.2, 1.2], yl: 'twee sinussen', L: [{ f: x => Math.sin(a * x), kl: G }, { f: x => Math.sin(b * x), kl: B, d: 1 }], h: 150, label: `Sinus nummer ${a} en sinus nummer ${b}` }) + golf({ x: [0, P2], y: [-1.2, 1.2], yl: 'product', vul: p, L: [{ f: p, kl: W, w: 2 }, { f: () => m, kl: '#fff', w: 2, d: 1 }], h: 170, label: `Het product van de twee sinussen, met gemiddelde ${k(m, 1)}` }), `Nummer ${a} (geel) keer nummer ${b} (blauw).<br>Gemiddelde van het product: ${m ? '½' : '0'}${m ? '. De nummers zijn gelijk.' : ''}`]; };
      if (vast) { el.innerHTML = fig(2, 3)[0]; return; }
      bouw(el, schuif('Nummer van de gele sinus', 1, 6, 1, 2) + schuif('Nummer van de blauwe sinus', 1, 6, 1, 3), fig);
    },
    /* onbekend signaal: kies een testsinus en lees het gemiddelde af */
    truc(el) {
      el.innerHTML = `<div></div><p style="margin-bottom:4px">Testsinus nummer:</p>${knoppen([1, 2, 3, 4, 5])}<output></output>`; const kn = [...el.querySelectorAll('button')];
      const z = n => { const p = x => ONB(x) * Math.sin(n * x), m = gem(p); kn.forEach((b, i) => { b.setAttribute('aria-pressed', i + 1 === n); b.style.borderColor = i + 1 === n ? G : ''; });
        el.firstChild.innerHTML = golf({ x: [0, P2], y: [-5, 5], yl: 'signaal en testsinus', L: [{ f: ONB, kl: G }, { f: x => Math.sin(n * x), kl: B, d: 1 }], h: 170, label: `Het onbekende signaal en testsinus nummer ${n}` }) + golf({ x: [0, P2], y: [-5, 5], yl: 'product', vul: p, L: [{ f: p, kl: W, w: 2 }, { f: () => m, kl: '#fff', w: 2, d: 1 }], h: 170, label: `Het product, met gemiddelde ${k(m, 2)}` });
        el.querySelector('output').innerHTML = `Testsinus ${n}: het gemiddelde van het product is ${m ? k(m, 2) : '0'}.`; };
      kn.forEach((b, i) => { b.onclick = () => z(i + 1); }); z(1);
    },
    /* signaal om een cirkel wikkelen: 2cos(2π·2t) + 1,4cos(2π·5t), 2 seconde */
    wikkel(el, vast) {
      const u = x => 2 * Math.cos(P2 * 2 * x) + 1.4 * Math.cos(P2 * 5 * x);
      const fig = f => { const c = wik(f), L = Math.hypot(...c), pad = Array.from({ length: 801 }, (_, i) => { const x = i / 400, h = -P2 * f * x; return [u(x) * Math.cos(h), u(x) * Math.sin(h)]; });
        return [naast(half(vlakFig({ r: 3.6, kaal: true, pad, padKl: G, pijlen: [{ z: c, kl: B }], label: `Het signaal gewikkeld om een cirkel met testfrequentie ${k(f, 2)} hertz` })), half(golf({ x: [0, 7], y: [0, 1.15], yl: 'lengte van de pijl', as: [0, 1, 2, 3, 4, 5, 6, 7].map(x => [x, x]), L: [{ f: x => Math.hypot(...wik(x)), kl: B }], extra: (X, Y) => `<circle cx="${f1(X(f))}" cy="${f1(Y(L))}" r="7" fill="#fff"/>` + t(X(7), 40, 'testfrequentie (Hz)', W, 'end', 17), h: 260, label: 'Lengte van de gemiddelde pijl tegen de testfrequentie, met toppen bij 2 en 5 hertz' }))), `Testfrequentie: ${k(f, 2)} Hz. Lengte van de blauwe pijl: ${k(L, 2)}`]; };
      if (vast) { el.innerHTML = fig(2)[0]; return; }
      bouw(el, schuif('Testfrequentie', .3, 7, .05, 1.2), fig);
    },
    /* dezelfde piep met steeds langere pauzes: de lijnen kruipen naar elkaar toe onder dezelfde heuvel */
    pauze(el) {
      const D = .1;
      bouw(el, schuif('Tijd <i>T</i> tussen het begin van twee piepen', .2, 2, .1, .3), T => { const N = Math.floor(20 / T), F = f => Math.abs(sinc((f - 10) * D)) ;
        return [golf({ x: [0, 2.2], y: [-1.2, 1.2], N: 1300, yl: 'signaal', as: [[0, '0'], [1, '1 s'], [2, '2 s']], L: [{ f: x => x % T < D ? Math.sin(P2 * 10 * (x % T)) : 0, kl: G, w: 2 }], h: 140, label: `Een korte piep die elke ${k(T)} seconde terugkomt` })
          + golf({ x: [0, 20], y: [0, 1.15], yl: 'spectrum', as: [0, 5, 10, 15, 20].map(x => [x, x + (x === 20 ? ' Hz' : '')]), L: [{ f: F, kl: W, w: 1.5, d: 1 }], extra: (X, Y) => { let d = ''; for (let n = 1; n <= N; n++) d += `M${f1(X(n / T))} ${f1(Y(0))}V${f1(Y(F(n / T)))}`; return `<path d="${d}" stroke="${B}" stroke-width="2.5"/>`; }, h: 170, label: `Spectrum met lijnen die ${k(1 / T, 2)} hertz uit elkaar liggen` }),
        `<i>T</i> = ${k(T)} s. De lijnen liggen 1/<i>T</i> = ${k(1 / T, 2)} Hz uit elkaar. De hoogtes zijn geschaald: de hoogste mogelijke lijn is steeds 1.`]; });
    },
    /* één piep van 500 Hz: hoe korter, hoe breder het spectrum */
    piep(el, vast) {
      const fig = D => [golf({ x: [0, 40], y: [-1.2, 1.2], N: 1200, yl: 'signaal', as: [0, 10, 20, 30, 40].map(x => [x, x + (x === 40 ? ' ms' : '')]), L: [{ f: x => x < D ? Math.sin(P2 * .5 * x) : 0, kl: G, w: 2 }], h: 140, label: `Een toon van 500 hertz die ${D} milliseconde duurt` })
        + golf({ x: [0, 1000], y: [0, 1.15], N: 800, yl: 'spectrum', as: [0, 250, 500, 750, 1000].map(x => [x, x + (x === 1000 ? ' Hz' : '')]), L: [{ f: f => Math.abs(sinc((f - 500) * D / 1000)), kl: B }], extra: (X, Y) => [-1, 1].map(q => 500 + q * 1000 / D).filter(f => f >= 0 && f <= 1000).map(f => `<circle cx="${f1(X(f))}" cy="${f1(Y(0))}" r="6" fill="${R}"/>`).join(''), h: 170, label: `Spectrum met een top bij 500 hertz en nulpunten ${nl(1000 / D)} hertz ernaast` }),
      `Duur: ${D} ms. Eerste nulpunten (roze): ${nl(1000 / D)} Hz naast de top.`];
      if (vast) { el.innerHTML = fig(10)[0]; return; }
      bouw(el, schuif('Duur van de piep', 2, 40, 2, 10), D => { el.dataset.d = D; return fig(D); });
      el.insertAdjacentHTML('beforeend', knoppen(['Luister'])); el.querySelector('button').onclick = () => speel([1], 500, el.dataset.d / 1000);
    },
    /* een cirkel uit ringen: knippen, openleggen, alles onder elkaar */
    ringen(el) {
      const ring = [30, 50, 70, 90, 110];
      const een = ring.slice().reverse().map(r => `<circle cx="165" cy="130" r="${r}" fill="none" stroke="${W}" stroke-opacity=".35"/>`).join('') + `<circle cx="165" cy="130" r="80" fill="none" stroke="${R}" stroke-width="20" stroke-opacity=".85"/><path d="M165 40V70" stroke="${D}" stroke-width="4"/>` + pijl(165, 130, 165 + 80 * .94, 130 + 80 * .34, G) + `<circle cx="165" cy="130" r="3.5" fill="${G}"/>` + t(196, 162, I('r'), G) + `<path d="M75 130H95M75 123V137M95 123V137" stroke="${W}" stroke-width="2"/>` + t(50, 136, 'd' + I('r'), W, 'end');
      const twee = `<rect x="16" y="112" width="285" height="20" fill="${R}" fill-opacity=".85"/>` + `<path d="M16 156H301M16 149V163M301 149V163" stroke="${W}" stroke-width="2"/>` + t(158, 184, 'lengte 2π' + I('r')) + `<path d="M311 112V132M305 112H317M305 132H317" stroke="${W}" stroke-width="2"/>` + t(300, 100, 'dikte d' + I('r'), W, 'end');
      const n = 11, drie = Array.from({ length: n }, (_, i) => { const l = 290 * (i + 1) / n; return `<rect x="${f1(165 - l / 2)}" y="${24 + i * 16}" width="${f1(l)}" height="15" fill="${R}" fill-opacity="${i === 7 ? .95 : .4}"/>`; }).join('') + `<path d="M20 214H310M20 207V221M310 207V221" stroke="${W}" stroke-width="2"/>` + t(165, 240, '2π' + I('R')) + `<path d="M318 24V200M312 24H324M312 200H324" stroke="${W}" stroke-width="2"/>` + t(302, 80, I('R'));
      el.innerHTML = naast(vak(330, 250, een, 'Een cirkel in dunne ringen. Eén ring met straal r en dikte dr is gekleurd en op één plek doorgeknipt.', '<b>Knip.</b> Eén ring'), vak(330, 250, twee, 'De ring is opengelegd tot een rechte strook met lengte 2 pi r en dikte dr.', '<b>Leg hem recht.</b> Dit is één stukje'), vak(330, 250, drie, 'Alle opengelegde ringen onder elkaar vormen een driehoek met breedte 2 pi R en hoogte R.', '<b>Tel op.</b> Alle ringen onder elkaar'));
    },
    /* een zwembad in laagjes: horizontaal knippen werkt, verticaal niet */
    laagjes(el) {
      const bak = `<rect x="40" y="40" width="250" height="150" fill="#4f8fd0" fill-opacity=".35"/><path d="M40 22V190H290V22" fill="none" stroke="${W}" stroke-width="3"/>`;
      const p = (x, y, l) => pijl(x, y - l, x, y, G);
      const goed = bak + `<rect x="42" y="118" width="246" height="16" fill="${R}" fill-opacity=".85"/>` + [75, 120, 165, 210, 255].map(x => p(x, 117, 38)).join('') + `<path d="M22 40V126M15 40H29M15 126H29" stroke="${W}" stroke-width="2"/>` + t(8, 90, I('h'), W, 'start') + t(296, 132, 'd' + I('h'), W, 'start');
      const fout = bak + `<rect x="157" y="41" width="16" height="148" fill="${R}" fill-opacity=".85"/>` + [[70, 14], [110, 32], [150, 52], [184, 70]].map(([y, l]) => pijl(156 - l, y, 156, y, G)).join('') + t(182, 66, 'kleine druk', W, 'start', 16) + t(182, 180, 'grote druk', W, 'start', 16);
      el.innerHTML = naast(vak(330, 205, goed, 'Zwembad met een dun horizontaal laagje. De pijlen voor de druk zijn overal even lang.', '<b>Horizontaal:</b> overal in het laagje dezelfde druk'), vak(330, 205, fout, 'Zwembad met een smalle verticale strook. De pijlen voor de druk worden naar beneden toe langer.', '<b>Verticaal:</b> bovenin een andere druk dan onderin'));
    },
    /* de productregel: een rechthoek die breder en hoger wordt */
    rechthoek(el) {
      el.innerHTML = naast(vak(400, 270, `<rect x="50" y="76" width="230" height="150" fill="${W}" fill-opacity=".14" stroke="${W}"/><rect x="280" y="76" width="44" height="150" fill="${G}" fill-opacity=".6" stroke="${G}"/><rect x="50" y="40" width="230" height="36" fill="${B}" fill-opacity=".6" stroke="${B}"/><rect x="280" y="40" width="44" height="36" fill="none" stroke="${W}" stroke-dasharray="4 4"/>`
        + t(165, 157, I('f') + ' · ' + I('g'), W, 'middle', 22) + t(165, 65, I('f') + ' · ' + I('g') + '′', '#fff', 'middle', 20) + t(332, 157, I('f') + '′ · ' + I('g'), G, 'start', 20) + t(165, 250, I('f'), W, 'middle', 20) + t(30, 157, I('g'), W, 'middle', 20) + t(302, 28, 'hoekje', W, 'middle', 15),
        'Een rechthoek met zijden f en g. Rechts komt een strook f accent keer g bij, boven een strook f keer g accent. In de hoek blijft een klein stukje over.', 'Twee stroken erbij. Het hoekje is bij een heel kleine toename zo klein dat het niet meer telt.', 430, 280));
    },
    /* van gemiddelde snelheid naar snelheid op één moment: s = t² vanaf t = 3 */
    snijlijn(el, vast) {
      const f = x => x * x, lijn = h => { const q = 6 + h, a = Math.max(0, 3 - 9 / q), b = Math.min(5.5, 3 + 19 / q); return [a, 9 + q * (a - 3), b, 9 + q * (b - 3)]; };
      const as = { x: [0, 5.5], y: [0, 28], xl: 't', yl: 'y', f, tot: 5.29 };
      if (vast) { el.innerHTML = grafiek({ ...as, punt: [3, 9], punten: [[5, 25], [4, 16]], lijn: [lijn(2), lijn(1), lijn(0)] }) + '<p style="text-align:center;font-size:.95rem">Haal het tweede punt steeds dichter bij het witte punt. De lijn draait dan naar de raaklijn.</p>'; return; }
      const H = [2, 1.5, 1, .5, .2, .1, .01];
      bouw(el, schuif('Maak het stukje korter (naar rechts)', 0, H.length - 1, 1, 0), i => { const h = H[i], m = h < .1 ? 2 : 1;
        return [grafiek({ ...as, xl: 't (s)', yl: 's (m)', punt: [3, 9], punten: [[3 + h, f(3 + h)]], lijn: [lijn(h)], streep: h > .3 ? [[3, 9, 3 + h, 9], [3 + h, 9, 3 + h, f(3 + h)]] : [] }),
          `Van 3 tot ${k(3 + h, m)} s: ${String(+(f(3 + h) - 9).toFixed(4)).replace(".", ",")} m in ${k(h, m)} s.<br>Gemiddelde snelheid: ${k(6 + h, m)} m/s.${h < .1 ? '<br>De lijn is nu bijna precies de raaklijn.' : ''}`]; });
    },
    /* dezelfde metingen op een gewone as en na het nemen van de log */
    logas(el, vast) {
      const S = [['Elk uur 2 keer zoveel', x => 100 * 2 ** x], ['Elk uur evenveel erbij', x => 100 + 1000 * x], ['Kwadratisch', x => 100 + 170 * x * x]], X = [0, 1, 2, 3, 4, 5, 6];
      const fig = i => { const f = S[i][1], l = x => Math.log10(f(x)); return naast(half(grafiek({ x: [0, 6.5], y: [0, 7], xl: 't (uur)', yl: 'N (×1000)', f: x => f(x) / 1000, tot: 6, punten: X.map(x => [x, f(x) / 1000]) })), half(grafiek({ x: [0, 6.5], y: [0, 4.5], xl: 't (uur)', yl: 'log N', f: l, tot: 6, punten: X.map(x => [x, l(x)]) }))); };
      if (vast) { el.innerHTML = fig(0) + '<p style="text-align:center;font-size:.95rem">Dezelfde metingen, eerst <i>N</i> en daarna log <i>N</i>. Elk uur verdubbelt het aantal.</p>'; return; }
      el.innerHTML = `<div></div><div class="acties">${S.map(s => `<button type="button" class="ghost">${s[0]}</button>`).join('')}</div><output></output>`;
      const kn = [...el.querySelectorAll('button')], z = i => { el.firstChild.innerHTML = fig(i); kn.forEach((b, j) => { b.setAttribute('aria-pressed', i === j); b.style.borderColor = i === j ? G : ''; }); el.querySelector('output').innerHTML = `${S[i][0]}: ${i ? 'log <i>N</i> geeft een kromme lijn.' : 'log <i>N</i> geeft een rechte lijn.'}`; };
      kn.forEach((b, i) => { b.onclick = () => z(i); }); z(0);
    },
    /* vooruitrekenen in stapjes naast de echte grafiek: T′ = −0,1·(T − 20), begin 50 °C */
    stapjes(el, vast) {
      const echt = x => 20 + 30 * Math.exp(-.1 * x), H = [10, 5, 2, 1, .5];
      const maak = h => { const P = [[0, 50]]; for (let x = 0, T = 50; x < 20 - 1e-9; x += h) { T += h * -.1 * (T - 20); P.push([x + h, T]); } return [grafiek({ x: [0, 20], y: [15, 55], xl: 't (min)', yl: 'T (°C)', f: echt, punten: h < 1 ? [] : P, lijn: P.slice(1).map((p, i) => [...P[i], ...p]) }), P.find(p => Math.abs(p[0] - 10) < 1e-6)[1]]; };
      if (vast) { el.innerHTML = maak(5)[0] + '<p style="text-align:center;font-size:.95rem">Geel: de echte oplossing. Blauw: vooruitgerekend in stappen van 5 minuten. Bij kleinere stappen valt blauw op geel.</p>'; return; }
      bouw(el, schuif('Maak de stappen kleiner (naar rechts)', 0, 4, 1, 0), i => { const h = H[i], [g, T] = maak(h); return [g, `Stappen van ${nl(h)} ${h === 1 ? 'minuut' : 'minuten'} (blauw). Na 10 minuten: ${k(T)} °C.<br>In het echt (geel): ${k(echt(10))} °C.`]; });
    },
    /* een bad met open kraan en open afvoer: V′ = 12 − 0,05·V */
    bad(el) {
      bouw(el, schuif('Hoeveel liter zit erin?', 0, 400, 10, 100), V => {
        const uit = .05 * V, d = 12 - uit, y = 230 - V * .34, gelijk = Math.abs(d) < .01;
        const h = `<rect x="70" y="${f1(y)}" width="220" height="${f1(230 - y)}" fill="#4f8fd0" fill-opacity=".55"/><rect x="106" y="42" width="12" height="${f1(230 - 42)}" fill="${B}" fill-opacity=".85"/>${uit ? `<rect x="${f1(250 - uit / 2)}" y="232" width="${f1(uit)}" height="46" fill="${R}"/>` : ''}`
          + `<path d="M70 78V230H238M262 230H290V78" fill="none" stroke="${W}" stroke-width="4"/><path d="M40 30H112V42" fill="none" stroke="${W}" stroke-width="8"/>`
          + t(130, 38, 'erbij: 12 L/min', B, 'start') + t(228, 268, `eraf: ${k(uit)} L/min`, R, 'end')
          + (gelijk ? `<path d="M170 ${f1(y)}H290" stroke="${G}" stroke-width="4"/>` : pijl(200, y, 200, y - Math.sign(d) * (14 + Math.abs(d) * 3), G, 4)) + t(302, Math.max(92, y + 6), `${V} L`, W, 'start');
        return [naast(vak(360, 290, h, `Bad met ${V} liter. Er komt 12 liter per minuut bij en er gaat ${k(uit)} liter per minuut af.`, '', 400)), `<i>V</i>′ = 12 − 0,05 · ${V} = ${k(d)} L/min.<br>${gelijk ? 'Er verandert niets: het bad is in evenwicht.' : d > 0 ? 'Er komt meer bij dan eraf gaat: het water stijgt.' : 'Er gaat meer af dan erbij komt: het water daalt.'}`]; });
    },
    /* het gemiddelde: de berg onder v = 0,6t² platslaan tot een rechthoek */
    platslaan(el, vast) {
      const fig = h => grafiek({ x: [0, 5.5], y: [0, 16], xl: 't (s)', yl: 'v (m/s)', f: x => .6 * x * x, tot: 5, vlak: [0, 5], staven: [[0, 5, h]], stKl: B });
      if (vast) { el.innerHTML = fig(5) + '<p style="text-align:center;font-size:.95rem">Ook een gemiddelde vind je met de oppervlakte. De rechthoek (blauw) is even breed als de berg (roze) en heeft dezelfde oppervlakte. Zijn hoogte is het gemiddelde.</p>'; return; }
      bouw(el, schuif('Hoogte van de rechthoek', 0, 15, .5, 7.5), h => [fig(h), `Berg (roze): 25 m. Rechthoek (blauw): 5 s × ${k(h)} m/s = ${k(5 * h)} m.<br>${h === 5 ? 'Even groot! De gemiddelde snelheid is 5,0 m/s.' : h > 5 ? 'De rechthoek is te groot.' : 'De rechthoek is te klein.'}`]);
    },
    /* Hertzsprung-Russelldiagram, zelfde assen als bij V6 H14: log(P/Pzon) tegen log T, heet staat links */
    hr(el, vast) {
      if (vast) { el.innerHTML = naast(vak(400, 390, HR(true), HRL, 'Sterren in een Hertzsprung-Russelldiagram. Elke stap omhoog is 10 keer zoveel vermogen.', 460, 280)); return; }
      const N = ['Gewone schaal', 'Log-schaal'], U = ['Alleen Rigel en Betelgeuze komen van de bodem los. De andere sterren lijken allemaal nul.', 'Nu heeft elke ster zijn eigen plek. Elke stap omhoog is 10 keer zoveel vermogen.'];
      el.innerHTML = `<div></div><div class="acties">${N.map(s => `<button type="button" class="ghost">${s}</button>`).join('')}</div><output></output>`;
      const kn = [...el.querySelectorAll('button')], z = i => { el.firstChild.innerHTML = naast(vak(400, 390, HR(i), HRL, '', 460, 280)); kn.forEach((b, j) => { b.setAttribute('aria-pressed', i === j); b.style.borderColor = i === j ? G : ''; }); el.querySelector('output').textContent = U[i]; };
      kn.forEach((b, i) => { b.onclick = () => z(i); }); z(0);
    },
    /* zelf een ster maken: straal en temperatuur bepalen de plek; stippellijnen = gelijke straal */
    hrstraal(el) {
      bouw(el, schuif('Straal (stappen van keer 10 en ertussenin)', -2, 3, .1, 0) + schuif('Temperatuur (naar rechts is koeler)', -4.5, -3.45, .01, -3.76), (r, mt) => {
        const lt = -mt, T = 10 ** lt, lp = Math.abs(r) < .001 && Math.abs(lt - 3.76) < .006 ? 0 : 2 * r + 4 * (lt - LZ), S = 10 ** r;
        return [naast(vak(400, 390, HR(1, { lt, lp }), 'Hertzsprung-Russelldiagram met lijnen van gelijke straal en jouw ster.', '', 460, 280)), `Straal: ${nl(+S.toPrecision(2))} keer de zon. Temperatuur: ${nl(+T.toPrecision(2))} K.<br>log(<i>P</i>/<i>P</i><sub>zon</sub>) = ${k(lp, 2)}${lp < -4 || lp > 6 ? ' (valt buiten het diagram)' : ''}`]; });
    },
    /* e^(kt) als pijl die draait en krimpt, met de schaduw op de reële as; k = −0,2 + 2i */
    spiraal(el, vast) {
      const a = -.2, b = 2, z = x => [Math.exp(a * x) * Math.cos(b * x), Math.exp(a * x) * Math.sin(b * x)], N = 9.4;
      const fig = x => { const [p, q] = z(x), pad = Array.from({ length: Math.max(2, Math.ceil(x * 16)) }, (_, i, A) => z(x * i / (Math.max(2, Math.ceil(x * 16)) - 1)));
        return naast(half(vlakFig({ r: 1.15, kaal: true, cirkel: 1, pad, padKl: '#ffffff66', pijlen: [{ z: [p, q], naam: '' }, { z: [p, 0], naam: Math.abs(p) > .25 ? 'u' : '', kl: R }], label: 'Een pijl die draait en korter wordt. Zijn spoor is een spiraal naar het midden.', schaduw: [p, q] })), half(grafiek({ x: [0, 9.5], y: [-1.1, 1.1], xl: 't (s)', xOnder: true, yl: 'u', kaal: true, f: v => z(v)[0], tot: Math.max(.01, x), kl: R, f2: v => Math.exp(a * v), kl2: G, punt: [x, p] }))); };
      if (vast) { el.innerHTML = fig(7); return; }
      bouw(el, schuif('Tijd', 0, N, .1, 4), x => [fig(x), `Na ${k(x)} s: lengte van de pijl ${k(Math.exp(a * x), 2)}, uitwijking <i>u</i> = ${k(z(x)[0], 2)}.`]);
    },
  };
};
