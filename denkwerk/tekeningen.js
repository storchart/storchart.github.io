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

  return {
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
