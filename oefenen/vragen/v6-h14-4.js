/* Individueel oefenen – VWO 6 · H14 Astrofysica · §14.4 Kenmerken van sterren
   Bron: Polaris natuurkunde vwo 6, blz. 54–59. Opbouw en sjabloonformaat: zie v5-h8-1.js.
   Levensloop van sterren (opgave 40–45) zit op verzoek van Sjoerd alleen in Leg uit en Rekenen – gevorderd. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const SB = 5.670e-8, PZON = 3.83e26, RZON = 6.96e8, MZON = 1.989e30, G = 6.674e-11, C = 3.00e8, PC = 3.086e16, JR = 3.156e7;
const TZON = (PZON / (SB * 4 * Math.PI * RZON * RZON)) ** 0.25; /* ≈ 5,77·10³ K, consistent met P en R van de zon */
const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
function sci(x, s) {
  if (x === 0) return '0';
  let e = Math.floor(Math.log10(Math.abs(x))); let m = Number((x / 10 ** e).toPrecision(s));
  if (Math.abs(m) >= 10) { m /= 10; e += 1 }
  if (e >= 3 || e <= -3) return m.toFixed(s - 1).replace('.', ',') + '·10' + String(e).split('').map(c => SUP[c]).join('');
  const d = Math.max(0, s - 1 - e); return (x).toFixed(d).replace('.', ',');
}
const k = (x, d) => x.toFixed(d).replace('.', ',');
const logP = (R, T) => 2 * Math.log10(R) + 4 * (Math.log10(T) - Math.log10(TZON));
/* vereenvoudigd Hertzsprung-Russelldiagram; ster = {lt, lp, naam} wordt als punt getekend */
function hr(ster) {
  const W = 540, Hh = 436, L = 58, R = 500, T = 34, B = 388, x0 = 4.7, x1 = 3.3, y0 = -4, y1 = 6;
  const X = lt => L + (x0 - lt) / (x0 - x1) * (R - L), Y = lp => B - (lp - y0) / (y1 - y0) * (B - T);
  let g = '';
  for (let i = 0; i <= 50; i++) { const lp = y0 + i * 0.2, y = Y(lp), maj = i % 5 === 0; g += `<line x1="${L}" x2="${R}" y1="${y}" y2="${y}" stroke="${maj ? '#b8c2cf' : '#eef1f5'}"/>`; if (maj) g += `<text x="${L - 6}" y="${y + 4}" font-size="12" text-anchor="end">${Math.round(lp)}</text>`; }
  for (let i = 0; i <= 28; i++) { const lt = x0 - i * 0.05, x = X(lt), maj = i % 2 === 0; g += `<line y1="${T}" y2="${B}" x1="${x}" x2="${x}" stroke="${maj ? '#c9d1db' : '#eef1f5'}"/>`; if (i % 4 === 0) g += `<text x="${x}" y="${B + 16}" font-size="12" text-anchor="middle">${k(lt, 1)}</text>`; }
  /* hoofdreeks als brede band */
  const hrk = [[4.6, 5.2], [4.4, 4.0], [4.2, 2.8], [4.0, 1.5], [3.9, 0.8], [3.76, 0], [3.65, -0.9], [3.55, -1.9], [3.48, -2.8]];
  g += `<polyline points="${hrk.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="none" stroke="#f08c00" stroke-opacity=".28" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>`;
  g += `<ellipse cx="${X(3.64)}" cy="${Y(2.4)}" rx="22" ry="34" fill="#f08c00" fill-opacity=".22"/><ellipse cx="${X(3.6)}" cy="${Y(4.9)}" rx="80" ry="16" fill="#f08c00" fill-opacity=".18"/>`;
  g += `<polyline points="${[[4.5, -1.6], [4.3, -2.3], [4.1, -3.0], [3.95, -3.6]].map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="none" stroke="#f08c00" stroke-opacity=".28" stroke-width="16" stroke-linecap="round"/>`;
  /* lijnen van gelijke straal */
  const lab = [];
  [0.001, 0.01, 0.1, 1, 10, 100, 1000].forEach(Rr => {
    const p = []; for (let lt = x0; lt >= x1 - 1e-9; lt -= 0.05) { const lp = logP(Rr, 10 ** lt); if (lp >= y0 && lp <= y1) p.push([X(lt), Y(lp)]) }
    if (p.length > 1) { g += `<polyline points="${p.map(q => q.join(',')).join(' ')}" fill="none" stroke="#5c6b7a" stroke-dasharray="6 4" stroke-width="1.3"/>`; const q = p[Math.min(p.length - 1, Math.max(2, Math.round(p.length * 0.86)))], hk = Math.atan2(p[1][1] - p[0][1], p[1][0] - p[0][0]) * 180 / Math.PI; lab.push(`<text x="${q[0]}" y="${q[1] - 5}" font-size="11" fill="#3d4a57" text-anchor="middle" paint-order="stroke" stroke="#fff" stroke-width="3" transform="rotate(${hk.toFixed(1)} ${q[0]} ${q[1] - 5})">${String(Rr).replace('.', ',')} R☉</text>`); }
  });
  g += lab.join('');
  g += `<text x="${X(4.05)}" y="${Y(2.0)}" font-size="12" fill="#a65f00" transform="rotate(32 ${X(4.05)} ${Y(2.0)})">hoofdreeks</text><text x="${X(3.58)}" y="${Y(2.4)}" font-size="12" fill="#a65f00">reuzen</text><text x="${X(3.75)}" y="${Y(5.5)}" font-size="12" fill="#a65f00">superreuzen</text><text x="${X(4.35)}" y="${Y(-2.9)}" font-size="12" fill="#a65f00">witte dwergen</text>`;
  g += `<circle cx="${X(Math.log10(TZON))}" cy="${Y(0)}" r="5" fill="#1c7ed6"/><text x="${X(Math.log10(TZON)) + 8}" y="${Y(0) + 4}" font-size="12">zon</text>`;
  if (ster) g += `<circle cx="${X(ster.lt)}" cy="${Y(ster.lp)}" r="5.5" fill="#d6336c"/><text x="${X(ster.lt) + 8}" y="${Y(ster.lp) - 6}" font-size="13" font-weight="bold" fill="#d6336c">${ster.naam}</text>`;
  return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}">${g}<line x1="${L}" x2="${R}" y1="${B}" y2="${B}" stroke="#333"/><line x1="${L}" x2="${L}" y1="${T}" y2="${B}" stroke="#333"/><text x="${L - 40}" y="${T - 14}" font-size="13" font-style="italic">log(P/P☉)</text><text x="${R}" y="${B + 34}" font-size="13" font-style="italic" text-anchor="end">← log(T<tspan font-size="10" baseline-shift="sub">eff</tspan>)</text></svg>`;
}
const HRT = '(<i>P</i><sub>zon</sub> = 3,83·10²⁶ W)';

window.OEFENSETS['v6h14-4'] = {
  titel: '§14.4 Kenmerken van sterren',
  boek: 'Polaris vwo 6, §14.4 (blz. 54–55)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Het Hertzsprung-Russelldiagram en de hoofdreeks.',
    items: [
    { id: 't01', v: 'Welke gegevens van sterren staan in het Hertzsprung-Russelldiagram tegen elkaar uitgezet?', o: ['Het stralingsvermogen tegen de effectieve temperatuur', 'De massa van de ster tegen de straal van de ster', 'De afstand tegen de radiale snelheid', 'De leeftijd van de ster tegen het stralingsvermogen'], a: 0, fb: [null, 'Massa staat er niet in.', 'Dat is het hubblediagram.', 'Leeftijd staat er niet in.'], uitleg: 'Verticaal het vermogen, horizontaal de effectieve temperatuur (beide logaritmisch).' },
    { id: 't02', v: 'Wat staat er op de horizontale as van het HR-diagram?', o: ['log(<i>T</i><sub>eff</sub>), aflopend van links naar rechts', 'log(<i>T</i><sub>eff</sub>), oplopend van links naar rechts', '<i>T</i><sub>eff</sub> in K, oplopend van links naar rechts', 'log(<i>P</i>/<i>P</i><sub>zon</sub>)'], a: 0, fb: [null, 'Let op: links staan de héte sterren.', 'De schaal is logaritmisch en loopt af.', 'Dat staat op de verticale as.'], uitleg: 'Links heet, rechts koel: de temperatuur loopt af naar rechts.' },
    { id: 't03', v: 'Wat staat er op de verticale as van het HR-diagram?', o: ['log(<i>P</i>/<i>P</i><sub>zon</sub>)', '<i>P</i> in W', 'log(<i>R</i>/<i>R</i><sub>zon</sub>)', 'log(<i>T</i><sub>eff</sub>)'], a: 0, uitleg: 'De logaritme van het stralingsvermogen ten opzichte van dat van de zon.' },
    { id: 't04', v: 'Welke andere naam wordt gebruikt voor het totaal uitgezonden stralingsvermogen van een ster?', o: ['Lichtsterkte <i>L</i>', 'Intensiteit <i>I</i>', 'Magnitude', 'Effectieve temperatuur'], a: 0, fb: [null, 'Intensiteit is vermogen per m² (W m⁻²).', 'Die staat niet in deze paragraaf.', 'Dat is een temperatuur.'], uitleg: 'Het stralingsvermogen heet ook wel de lichtsterkte <i>L</i>.' },
    { id: 't05', v: 'Welke waarde van log(<i>P</i>/<i>P</i><sub>zon</sub>) heeft de zon?', o: ['0', '1', '3,83·10²⁶', '−1'], a: 0, uitleg: 'log(<i>P</i><sub>zon</sub>/<i>P</i><sub>zon</sub>) = log 1 = 0.' },
    { id: 't06', v: 'Een ster straalt 100 keer zoveel vermogen uit als de zon. Welke waarde van log(<i>P</i>/<i>P</i><sub>zon</sub>) hoort daarbij?', o: ['2', '100', '10', '1'], a: 0, uitleg: 'log 100 = 2.' },
    { id: 't07', v: 'Een ster heeft log(<i>P</i>/<i>P</i><sub>zon</sub>) = −2. Wat betekent dat?', o: ['Het vermogen is 0,01 keer dat van de zon', 'Het vermogen is negatief', 'Het vermogen is 2 keer zo klein als dat van de zon', 'Het vermogen is 100 keer zo groot als dat van de zon'], a: 0, uitleg: '10⁻² = 0,01.' },
    { id: 't08', v: 'Een ster heeft log(<i>T</i><sub>eff</sub>) = 4,0. Hoe groot is de effectieve temperatuur?', o: ['1,0·10⁴ K', '4,0·10³ K', '4,0 K', '1,0·10⁸ K'], a: 0, uitleg: '10⁴ = 10 000 K.' },
    { id: 't09', v: 'Wat hebben sterren gemeen die op dezelfde schuine stippellijn in het HR-diagram liggen?', o: ['Ze hebben dezelfde straal', 'Ze hebben dezelfde temperatuur', 'Ze hebben hetzelfde vermogen', 'Ze staan even ver weg'], a: 0, uitleg: 'De schuine lijnen zijn lijnen van gelijke straal (bijv. 10 <i>R</i><sub>zon</sub>).' },
    { id: 't10', v: 'Hoe heet de brede band waarin de meeste sterren in het HR-diagram liggen?', o: ['De hoofdreeks', 'De reuzentak', 'De Melkweg', 'De planckkromme'], a: 0, uitleg: 'De hoofdreeks.' },
    { id: 't11', v: 'Tussen welke stralen liggen de meeste sterren van de hoofdreeks ongeveer?', o: ['0,5 <i>R</i><sub>zon</sub> en 10 <i>R</i><sub>zon</sub>', '0,01 <i>R</i><sub>zon</sub> en 0,1 <i>R</i><sub>zon</sub>', '100 <i>R</i><sub>zon</sub> en 1000 <i>R</i><sub>zon</sub>', '0,001 <i>R</i><sub>zon</sub> en 1 <i>R</i><sub>zon</sub>'], a: 0, uitleg: 'Ongeveer tussen 0,5 en 10 keer de straal van de zon.' },
    { id: 't12', v: 'Hoe wekken sterren op de hoofdreeks hun energie op?', o: ['Door fusie van waterstof in de kern', 'Door fusie van helium in de buitenlaag', 'Door samentrekken onder de zwaartekracht', 'Door kernsplijting van ijzer'], a: 0, uitleg: 'Alle hoofdreekssterren fuseren waterstof in hun kern, waar temperatuur en druk hoog genoeg zijn.' },
    { id: 't13', v: 'Ligt de zon op de hoofdreeks?', o: ['Ja', 'Nee, de zon is een reus', 'Nee, de zon is een witte dwerg', 'Nee, de zon staat niet in het diagram'], a: 0, uitleg: 'De zon ligt in de hoofdreeks, bij log(<i>P</i>/<i>P</i><sub>zon</sub>) = 0.' },
    { id: 't14', v: 'Waar in het HR-diagram liggen de witte dwergen?', o: ['Linksonder: heet maar een klein vermogen', 'Rechtsboven: koel maar een groot vermogen', 'Linksboven: heet en een groot vermogen', 'Rechtsonder: koel en een klein vermogen'], a: 0, uitleg: 'Witte dwergen: hoge temperatuur, klein vermogen, dus heel klein.' },
    { id: 't15', v: 'Waar in het HR-diagram liggen de (super)reuzen zoals Betelgeuze en Antares?', o: ['Rechtsboven', 'Linksonder', 'Linksboven', 'Rechtsonder'], a: 0, uitleg: 'Koel (rechts) en een heel groot vermogen (boven): een enorme straal.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Rekenen met logaritmes voor het HR-diagram.',
    templates: [
    { id: 'b-logP', titel: 'Vermogen → log(<i>P</i>/<i>P</i><sub>zon</sub>)', gen(H) {
        const x = H.kies([H.r(1.0, 5.5), H.r(-3.5, -1.0)]), P = Number((10 ** x * PZON).toPrecision(3)), l = Math.log10(P / PZON), sig = 3;
        return { tekst: `Een ster heeft een stralingsvermogen van ${sci(P, 3)} W. ${HRT}<br>Bereken log(<i>P</i>/<i>P</i><sub>zon</sub>).`, antw: l, dim: '-', sig, marge: 0.004,
          uitleg: H.uitw([`<i>P</i> = ${sci(P, 3)} W`], 'log(<i>P</i>/<i>P</i><sub>zon</sub>)', [`<i>P</i>/<i>P</i><sub>zon</sub> = ${sci(P, 3)} / 3,83·10²⁶ = ${H.f(P / PZON, 3)}`, `log(${H.f(P / PZON, 3)}) = ${H.f(l, 4)}`]) }; } },
    { id: 'b-logT', titel: 'Temperatuur → log(<i>T</i><sub>eff</sub>)', gen(H) {
        const T = H.n(3000, 40000, 3), l = Math.log10(T.v), sig = 3;
        return { tekst: `Een ster heeft een effectieve temperatuur van ${sci(T.v, 3)} K.<br>Bereken log(<i>T</i><sub>eff</sub>).`, antw: l, dim: '-', sig, marge: 0.003,
          uitleg: H.uitw([`<i>T</i> = ${sci(T.v, 3)} K`], 'log(<i>T</i><sub>eff</sub>)', [`log(${sci(T.v, 3)}) = ${H.f(l, 4)}`]) }; } },
    { id: 'b-P-log', titel: 'log(<i>P</i>/<i>P</i><sub>zon</sub>) → vermogen', gen(H) {
        const x = Math.round(H.r(-3.5, 5.5) * 10) / 10, P = 10 ** x * PZON, sig = 2;
        if (Math.abs(x) < 0.15) return this.gen(H);
        return { tekst: `Uit het HR-diagram lees je voor een ster af: log(<i>P</i>/<i>P</i><sub>zon</sub>) = ${k(x, 1)}. ${HRT}<br>Bereken het stralingsvermogen van de ster.`, antw: P, dim: 'P', sig, eenheid: 'W',
          uitleg: H.uitw([`log(<i>P</i>/<i>P</i><sub>zon</sub>) = ${k(x, 1)}`], '<i>P</i>', [`<i>P</i>/<i>P</i><sub>zon</sub> = 10<sup>${k(x, 1)}</sup> = ${H.f(10 ** x, 3)}`, `<i>P</i> = ${H.f(10 ** x, 3)} × 3,83·10²⁶ = ${H.f(P, 3)} W`]) }; } },
    { id: 'b-T-log', titel: 'log(<i>T</i><sub>eff</sub>) → temperatuur', gen(H) {
        const x = Math.round(H.r(3.45, 4.6) * 100) / 100, T = 10 ** x, sig = 2;
        return { tekst: `Uit het HR-diagram lees je voor een ster af: log(<i>T</i><sub>eff</sub>) = ${k(x, 2)}.<br>Bereken de effectieve temperatuur van de ster.`, antw: T, dim: 'temp', sig, eenheid: 'K',
          uitleg: H.uitw([`log(<i>T</i><sub>eff</sub>) = ${k(x, 2)}`], '<i>T</i><sub>eff</sub>', [`<i>T</i> = 10<sup>${k(x, 2)}</sup> = ${sci(T, 3)} K`]) }; } },
    { id: 'b-rho', titel: 'Dichtheid van een bolvormig hemellichaam', gen(H) {
        const o = H.kies([{ w: 'een witte dwerg', m: [0.5, 1.3], d: [8000, 16000] }, { w: 'een neutronenster', m: [1.2, 2.0], d: [20, 30] }, { w: 'een rode reus', m: [1.0, 3.0], d: [5e7, 2e8] }]);
        const m = H.n(o.m[0], o.m[1], 2), d = H.n(o.d[0], o.d[1], 2), M = m.v * MZON, r = d.v * 1e3 / 2, V = 4 / 3 * Math.PI * r ** 3, rho = M / V, sig = 2;
        return { tekst: `${o.w[0].toUpperCase() + o.w.slice(1)} heeft een massa van ${m.t} <i>M</i><sub>zon</sub> en een diameter van ${sci(d.v, 2)} km. (<i>M</i><sub>zon</sub> = 1,989·10³⁰ kg)<br>Bereken de gemiddelde dichtheid.`, antw: rho, dim: 'rho', sig, eenheid: 'kg m⁻³',
          uitleg: H.uitw([`<i>M</i> = ${m.t} × 1,989·10³⁰ = ${H.f(M, 3)} kg`, `<i>r</i> = ½ × ${sci(d.v, 2)} km = ${H.f(r, 3)} m`], 'ρ', [`<i>V</i> = ⁴⁄₃π<i>r</i>³ = ${H.f(V, 3)} m³`, `ρ = <i>m</i>/<i>V</i> = ${H.f(M, 3)} / ${H.f(V, 3)} = ${H.f(rho, 3)} kg m⁻³`]) }; } }
    ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Het HR-diagram lezen en de levensloop van sterren.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een ster ligt in het HR-diagram rechtsboven.<br><b>Wat voor ster is het?</b>', o1: ['Een (super)reus', 'Een witte dwerg', 'Een hoofdreeksster zoals de zon'], a1: 0,
      o2: ['Hij is koel maar straalt heel veel vermogen uit, dus heeft een enorm oppervlak', 'Rechts betekent een hoge temperatuur en boven veel vermogen, dus een hete, witte ster', 'Boven betekent dat we veel licht ontvangen, dus staat hij dichtbij de aarde', 'Rechtsboven liggen de kleinste sterren'], a2: 0,
      fb2: [null, 'Rechts betekent juist koel.', 'Het diagram zegt niets over de afstand.', 'Juist de grootste sterren liggen daar.'], uitleg: 'Lage <i>T</i> én groot <i>P</i> → <i>P</i> = σ·4π<i>R</i>²·<i>T</i>⁴ → grote <i>R</i>.' },
    { id: 'u02', type: 'twee', v: 'Twee sterren hebben hetzelfde stralingsvermogen. Ster A ligt in het HR-diagram verder naar links dan ster B.<br><b>Welke ster is het grootst?</b>', o1: ['Ster B', 'Ster A', 'Even groot'], a1: 0,
      o2: ['B is koeler; bij gelijk vermogen moet B dan een groter oppervlak hebben', 'A is heter, en links in het diagram liggen altijd de grootste sterren', 'Bij een gelijk stralingsvermogen hebben beide sterren ook een gelijke straal', 'Een hetere ster is altijd groter'], a2: 0,
      fb2: [null, 'Links liggen de hete sterren, niet per se de grote.', 'Het vermogen hangt ook van <i>T</i>⁴ af.', 'Witte dwergen zijn heet en heel klein.'], uitleg: 'Gelijk <i>P</i>: <i>R</i>² ∝ 1/<i>T</i>⁴ → de koelere ster (B) is groter.' },
    { id: 'u03', type: 'twee', v: 'Waarom vindt de waterstoffusie in de kern van een ster plaats en niet aan de buitenkant?', o1: ['Alleen in de kern zijn temperatuur en druk hoog genoeg', 'Aan de buitenkant van een ster zit geen waterstof meer', 'In de kern is de zwaartekracht het kleinst van de hele ster'], a1: 0,
      o2: ['Kernen moeten met zeer grote snelheid botsen om hun afstoting te overwinnen', 'Waterstof is het zwaarste gas en zakt daardoor langzaam naar de kern van de ster', 'De buitenkant is te heet, waardoor de kernen daar te snel langs elkaar vliegen', 'In de kern zijn geen elektronen'], a2: 0,
      fb2: [null, 'De buitenlagen bevatten juist veel waterstof.', 'De buitenkant is juist het koelst.', 'Het gaat om de energie van de botsingen.'], uitleg: 'Fusie vraagt een extreem hoge temperatuur en dichtheid; die zijn er alleen in de kern.' },
    { id: 'u04', type: 'twee', v: 'De waterstof in de kern van een ster is op.<br><b>Wat gebeurt er met de kern?</b>', o1: ['Die stort in', 'Die zet uit', 'Er gebeurt niets'], a1: 0,
      o2: ['De thermische druk naar buiten valt weg; de zwaartekracht naar binnen wint', 'Zonder fusie wordt de kern lichter; de druk naar buiten wint en de kern zet uit', 'De zwaartekracht verdwijnt', 'De ster gaat zonder onderbreking verder met heliumfusie, dus er verandert niets'], a2: 0,
      fb2: [null, 'De massa blijft; de druk naar buiten valt weg.', 'De zwaartekracht blijft.', 'Daarvoor moet de kern eerst heter worden.'], uitleg: 'Het evenwicht tussen thermische druk en zwaartekracht is weg: de kern stort in.' },
    { id: 'u05', type: 'twee', v: 'De kern van een ster stort in.<br><b>Waardoor kan daarna heliumfusie beginnen?</b>', o1: ['Temperatuur en druk in de kern stijgen', 'De kern koelt af', 'Er komt nieuwe waterstof in de kern'], a1: 0,
      o2: ['Gravitatie-energie wordt omgezet in warmte en de dichtheid neemt toe', 'Bij het instorten koelt de kern af, en koud helium fuseert makkelijker', 'Helium heeft voor fusie een lagere temperatuur nodig dan waterstof', 'De buitenlagen vallen in de kern'], a2: 0,
      fb2: [null, 'Helium fuseert pas bij nog hogere temperatuur (≈10⁸ K).', 'Heliumkernen stoten elkaar juist sterker af (lading 2+).', 'Het gaat om de energie van de instorting.'], uitleg: 'Instorten → gravitatie-energie → warmte; ook de druk stijgt. Bij ≈10⁸ K start de heliumfusie.' },
    { id: 'u06', type: 'twee', v: 'Tijdens de heliumfusie zwelt de zon op tot een rode reus. Die is koeler dan de huidige zon.<br><b>Kan de lichtsterkte toch veel groter zijn?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De straal neemt zo sterk toe dat het grotere oppervlak de lagere <i>T</i>⁴ ruimschoots compenseert', 'Een koelere ster straalt per m² minder uit, en dus is ook de totale lichtsterkte kleiner', 'Rood licht heeft meer energie per foton dan geel licht, dus is de lichtsterkte groter', 'De lichtsterkte hangt alleen van de massa af'], a2: 0,
      fb2: [null, 'Alleen bij gelijke straal.', 'Rode fotonen hebben juist minder energie.', 'Het hangt af van <i>R</i> en <i>T</i>.'], uitleg: '<i>T</i> ½× → factor 16 minder; <i>R</i> 100× → factor 10 000 meer.' },
    { id: 'u07', type: 'twee', v: 'Na de reuzenfase blijft van de zon een witte dwerg over.<br><b>Waarom koelt de witte dwerg langzaam af?</b>', o1: ['Er vindt geen kernfusie meer plaats', 'De witte dwerg zet uit', 'Hij absorbeert straling van andere sterren'], a1: 0,
      o2: ['Hij straalt energie uit zonder dat er nieuwe energie bij komt', 'Hij zet steeds verder uit, en daarbij daalt de temperatuur', 'De fusie die nog doorgaat, onttrekt warmte aan de ster', 'Hij weerkaatst al het licht'], a2: 0,
      fb2: [null, 'Een witte dwerg zet niet uit.', 'Fusie levert juist energie.', 'Hij zendt zelf straling uit.'], uitleg: 'De druk is te laag voor fusie; door de uitstraling daalt de temperatuur geleidelijk.' },
    { id: 'u08', type: 'twee', v: 'In zware sterren gaat de fusie door tot ijzer.<br><b>Waarom stopt de fusie bij ijzer?</b>', o1: ['Fusie tot zwaardere kernen kost energie', 'IJzer is niet radioactief en reageert niet', 'Er is dan geen helium meer in de hele ster'], a1: 0,
      o2: ['Bij ijzer is de bindingsenergie per kerndeeltje maximaal', 'IJzer heeft van alle elementen de grootste kernlading', 'IJzer kan niet botsen', 'Kernen die zwaarder zijn dan ijzer bestaan in de natuur niet'], a2: 0,
      fb2: [null, 'Grotere kernen hebben een grotere lading; daar gaat het niet om.', 'Kernen botsen wel.', 'Ze bestaan wel; ze ontstaan bij een supernova.'], uitleg: 'Voorbij ijzer neemt de bindingsenergie per kerndeeltje af: fusie levert geen energie meer op.' },
    { id: 'u09', type: 'twee', v: 'Zware elementen zoals goud en uranium bestaan wel.<br><b>Waar zijn ze ontstaan?</b>', o1: ['Bij een supernova', 'In de kern van de zon', 'Bij de oerknal'], a1: 0,
      o2: ['Daar komt zoveel energie vrij dat ook reacties die energie kosten kunnen plaatsvinden', 'In de kern van de zon is het zo heet dat alle fusiereacties kunnen plaatsvinden, ook die van goud', 'Bij de oerknal was het zo heet dat alle elementen in een paar minuten zijn ontstaan', 'Ze ontstaan door radioactief verval van ijzer'], a2: 0,
      fb2: [null, 'In de zon ontstaat vooral helium.', 'Bij de oerknal ontstonden vooral waterstof en helium.', 'IJzer is stabiel.'], uitleg: 'Bij een supernova is genoeg energie om elementen zwaarder dan ijzer te maken.' },
    { id: 'u10', type: 'twee', v: 'Na de waterstoffusie volgen in zware sterren steeds zwaardere fusies.<br><b>Gaan die vervolgstappen sneller of langzamer dan de waterstoffusie?</b>', o1: ['Steeds sneller', 'Steeds langzamer'], a1: 0,
      o2: ['Druk en temperatuur zijn veel hoger en per kg komt minder energie vrij', 'Zware kernen botsen minder vaak, omdat er veel minder van zijn dan waterstof', 'Er is veel meer brandstof over dan bij de waterstoffusie en die is zwaarder', 'De ster koelt af'], a2: 0,
      fb2: [null, 'Bij hogere temperatuur botsen ze juist harder en vaker.', 'Er is juist steeds minder brandstof.', 'De kern wordt juist heter.'], uitleg: 'Hogere <i>T</i> en druk → snellere reacties; de brandstof is daardoor snel op.' },
    { id: 'u11', type: 'twee', v: 'Een neutronenster heeft een diameter van ongeveer 30 km.<br><b>Waarom staan neutronensterren niet in het HR-diagram van figuur 14.13?</b>', o1: ['Ze zijn veel te klein', 'Ze zijn veel te koel', 'Ze zenden geen straling uit'], a1: 0,
      o2: ['Ze liggen ver onder de lijn van 0,001 <i>R</i><sub>zon</sub>, buiten het diagram', 'Ze zijn afgekoeld tot 0 K, en die temperatuur staat niet op de as', 'Neutronen hebben geen lading en zenden daardoor geen licht uit', 'Ze staan te ver weg'], a2: 0,
      fb2: [null, 'Ze zijn juist zeer heet.', 'Ze zenden wel straling uit (van gamma tot radio).', 'Het diagram zegt niets over afstand.'], uitleg: 'Het diagram gaat niet verder dan ongeveer 0,001 <i>R</i><sub>zon</sub>; een neutronenster is veel kleiner.' },
    { id: 'u12', type: 'twee', v: 'Licht kan niet ontsnappen uit een zwart gat.<br><b>Waardoor?</b>', o1: ['De ontsnappingssnelheid is groter dan de lichtsnelheid', 'Er wordt in een zwart gat geen licht meer gemaakt', 'Het licht wordt geabsorbeerd door het gas eromheen'], a1: 0,
      o2: ['De gravitatiekracht is zo groot dat ½<i>mv</i>² = <i>GMm</i>/<i>r</i> een <i>v</i> > <i>c</i> oplevert', 'Een zwart gat is helemaal afgekoeld en heeft geen energie meer over', 'Er zitten geen atomen in', 'Lichtdeeltjes hebben te weinig energie om van zichzelf snel te bewegen'], a2: 0,
      fb2: [null, 'Het gaat niet om de temperatuur.', 'Het gaat om de zwaartekracht.', 'Ook licht met veel energie ontsnapt niet.'], uitleg: '<i>v</i><sub>ontsnap</sub> = √(2<i>GM</i>/<i>R</i>) > <i>c</i>.' },
    { id: 'u13', type: 'twee', v: 'Verreweg de meeste sterren in het HR-diagram liggen op de hoofdreeks.<br><b>Hoe komt dat?</b>', o1: ['Sterren brengen het grootste deel van hun leven op de hoofdreeks door', 'Alleen hoofdreekssterren zijn zichtbaar', 'Sterren ontstaan alleen op de hoofdreeks en blijven daar altijd'], a1: 0,
      o2: ['De waterstoffusie in de kern duurt veel langer dan de latere fasen', 'Reuzen en witte dwergen zenden bijna geen licht uit en worden gemist', 'Hoofdreekssterren staan dichterbij, zodat we die beter kunnen zien', 'Witte dwergen bestaan niet lang'], a2: 0,
      fb2: [null, 'Reuzen zijn juist heel lichtsterk.', 'De afstand speelt geen rol.', 'Witte dwergen bestaan juist heel lang.'], uitleg: 'Waterstoffusie levert de meeste energie per kg en duurt het langst.' },
    { id: 'u14', type: 'twee', v: 'Op de hoofdreeks: een ster linksboven en een ster rechtsonder.<br><b>Welke ster is het grootst?</b>', o1: ['Linksboven', 'Rechtsonder', 'Even groot'], a1: 0,
      o2: ['De hoofdreeks loopt schuiner dan de lijnen van gelijke straal: linksboven is de straal groter', 'Rechtsonder liggen de koelste sterren, en een ster zet uit als de temperatuur aan het oppervlak daalt', 'Alle hoofdreekssterren zijn even groot', 'Linksboven zijn de sterren koeler, dus is er voor hetzelfde vermogen een groter oppervlak nodig'], a2: 0,
      fb2: [null, 'Rechtsonder liggen kleine, koele dwergsterren.', 'Ze liggen tussen ≈0,5 en 10 <i>R</i><sub>zon</sub>.', 'Links is juist heet.'], uitleg: 'Linksboven op de hoofdreeks ligt bij ≈10 <i>R</i><sub>zon</sub>, rechtsonder bij ≈0,5 <i>R</i><sub>zon</sub>.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Aflezen in het HR-diagram; witte dwergen, neutronensterren, zwarte gaten.',
    templates: [
    { id: 'g-HR-voorbeeld', titel: 'Vermogen met het HR-diagram (voorbeeld 5)', steun: ['b-P-log', 'b-logT'], gen(H) {
        const Rr = H.kies([0.1, 1, 10, 100]), T = H.n(Rr >= 10 ? 3500 : 5000, Rr <= 0.1 ? 30000 : Rr >= 100 ? 12000 : 25000, 2), lp = logP(Rr, T.v), P = 10 ** lp * PZON, sig = 2;
        if (lp > 5.8 || lp < -3.8) return this.gen(H);
        return { tekst: `Een ster heeft een effectieve temperatuur van ${sci(T.v, 2)} K en een straal die ${String(Rr).replace('.', ',')} keer zo groot is als die van de zon. ${HRT}<br>Bepaal met behulp van het HR-diagram het totaal uitgezonden stralingsvermogen van de ster.`, fig: hr(), antw: P, dim: 'P', sig, eenheid: 'W', marge: 0.2,
          uitleg: H.uitw([`<i>T</i> = ${sci(T.v, 2)} K, <i>R</i> = ${String(Rr).replace('.', ',')} <i>R</i><sub>zon</sub>`], '<i>P</i>', [`log(${sci(T.v, 2)}) = ${k(Math.log10(T.v), 2)}`, `Op de lijn ${String(Rr).replace('.', ',')} <i>R</i><sub>zon</sub> lees je af: log(<i>P</i>/<i>P</i><sub>zon</sub>) ≈ ${k(lp, 1)}`, `<i>P</i> = 10<sup>${k(lp, 1)}</sup> × 3,83·10²⁶ = ${H.f(P, 2)} W`]) }; } },
    { id: 'g-HR-T', titel: 'Temperatuur aflezen in het HR-diagram (opgave 34a)', steun: ['b-T-log'], gen(H) {
        const lt = Math.round(H.r(3.5, 4.5) * 20) / 20, lp = Math.round(H.r(-3, 5.5) * 5) / 5, T = 10 ** lt, sig = 2;
        return { tekst: 'In het HR-diagram is ster X aangegeven.<br>Bepaal de effectieve temperatuur van ster X.', fig: hr({ lt, lp, naam: 'X' }), antw: T, dim: 'temp', sig, eenheid: 'K', marge: 0.06,
          uitleg: H.uitw(['HR-diagram'], '<i>T</i><sub>eff</sub>', [`Aflezen: log(<i>T</i><sub>eff</sub>) = ${k(lt, 2)}`, `<i>T</i> = 10<sup>${k(lt, 2)}</sup> = ${sci(T, 2)} K`]) }; } },
    { id: 'g-HR-P', titel: 'Vermogen aflezen in het HR-diagram (opgave 34b)', steun: ['b-P-log'], gen(H) {
        const lt = Math.round(H.r(3.5, 4.5) * 20) / 20, lp = Math.round(H.r(-3, 5.5) * 5) / 5, P = 10 ** lp * PZON, sig = 2;
        if (Math.abs(lp) < 0.3) return this.gen(H);
        return { tekst: `In het HR-diagram is ster X aangegeven. ${HRT}<br>Bepaal het totaal uitgezonden stralingsvermogen van ster X.`, fig: hr({ lt, lp, naam: 'X' }), antw: P, dim: 'P', sig, eenheid: 'W', marge: 0.12,
          uitleg: H.uitw(['HR-diagram'], '<i>P</i>', [`Aflezen: log(<i>P</i>/<i>P</i><sub>zon</sub>) = ${k(lp, 1)}`, `<i>P</i> = 10<sup>${k(lp, 1)}</sup> × 3,83·10²⁶ = ${H.f(P, 2)} W`]) }; } },
    { id: 'g-HR-groep', titel: 'Welk soort ster?', steun: ['b-logP', 'b-logT'], gen(H) {
        const soort = H.int(0, 3); let T, Rr;
        if (soort === 0) { T = H.n(5000, 25000, 2).v; const lt = Math.log10(T); Rr = 10 ** ((lt - 3.76) * 1.1) * H.r(0.8, 1.25) }
        else if (soort === 1) { T = H.n(8000, 30000, 2).v; Rr = H.r(0.008, 0.02) }
        else if (soort === 2) { T = H.n(3800, 5000, 2).v; Rr = H.r(15, 50) }
        else { T = H.n(3200, 15000, 2).v; Rr = H.r(200, 900) }
        const P = Number((10 ** logP(Rr, T) * PZON).toPrecision(2)), naam = ['een hoofdreeksster', 'een witte dwerg', 'een reus', 'een superreus'];
        return { mc: true, v: `Een ster heeft een effectieve temperatuur van ${sci(T, 2)} K en een stralingsvermogen van ${sci(P, 2)} W. ${HRT}<br>Wat voor ster is dit? Gebruik het HR-diagram.`, fig: hr(), o: [naam[soort], ...naam.filter((_, i) => i !== soort)],
          uitleg: `log(<i>T</i>) = ${k(Math.log10(T), 2)} en log(<i>P</i>/<i>P</i><sub>zon</sub>) = ${k(Math.log10(P / PZON), 1)}. Die plek ligt bij de ${['hoofdreeks', 'witte dwergen', 'reuzen', 'superreuzen'][soort]} (straal ≈ ${H.f(Rr, 1)} <i>R</i><sub>zon</sub>).` }; } },
    { id: 'g-witte-dwerg', titel: 'Straal van een witte dwerg (opgave 42b)', steun: ['b-P-log'], gen(H) {
        const T = H.n(8.0, 30, 3), p = H.n(0.0010, 0.050, 2), P = p.v * PZON, R = Math.sqrt(P / (SB * 4 * Math.PI * (T.v * 1e3) ** 4)), km = H.kies([true, false]), sig = 2;
        return { tekst: `Een witte dwerg heeft een effectieve temperatuur van ${T.t}·10³ K en een stralingsvermogen van ${p.t} <i>P</i><sub>zon</sub>. (<i>P</i><sub>zon</sub> = 3,83·10²⁶ W, <i>R</i><sub>zon</sub> = 6,96·10⁸ m, σ = 5,670·10⁻⁸ W m⁻² K⁻⁴)<br>Bereken de straal van de witte dwerg${km ? '' : ' in <i>R</i><sub>zon</sub>'}.`, antw: R, dim: 'L', sig, eenheid: km ? 'km' : 'R☉',
          uitleg: H.uitw([`<i>P</i> = ${p.t} × 3,83·10²⁶ = ${H.f(P, 3)} W`, `<i>T</i> = ${H.f(T.v * 1e3, 3)} K`], '<i>R</i>', [`<i>R</i> = √(<i>P</i>/(4πσ<i>T</i>⁴)) = ${H.f(R, 3)} m`, km ? `= ${H.f(R / 1e3, 3)} km` : `<i>R</i>/<i>R</i><sub>zon</sub> = ${H.f(R / RZON, 3)}`]) }; } },
    { id: 'g-neutron-T', titel: 'Temperatuur van een neutronenster (opgave 43d)', steun: ['b-P-log'], gen(H) {
        const p = H.n(0.5, 2.0, 2), d = H.n(20, 30, 2), P = p.v * PZON, r = d.v * 500, T = (P / (SB * 4 * Math.PI * r * r)) ** 0.25, sig = 2;
        return { tekst: `Een neutronenster heeft een diameter van ${d.t} km en zendt een vermogen uit van ${p.t} <i>P</i><sub>zon</sub>. (<i>P</i><sub>zon</sub> = 3,83·10²⁶ W, σ = 5,670·10⁻⁸ W m⁻² K⁻⁴)<br>Bereken de effectieve temperatuur van de neutronenster.`, antw: T, dim: 'temp', sig, eenheid: 'K',
          uitleg: H.uitw([`<i>P</i> = ${H.f(P, 3)} W`, `<i>r</i> = ${H.f(r, 3)} m`], '<i>T</i>', [`<i>A</i> = 4π<i>r</i>² = ${H.f(4 * Math.PI * r * r, 3)} m²`, `<i>T</i> = ⁴√(<i>P</i>/(σ<i>A</i>)) = ${H.f(T, 3)} K`]) }; } },
    { id: 'g-neutron-rho', titel: 'Dichtheid van een neutronenster (opgave 43b)', steun: ['b-rho'], gen(H) {
        const m = H.n(1.2, 2.0, 3), d = H.n(20, 30, 2), M = m.v * MZON, r = d.v * 500, V = 4 / 3 * Math.PI * r ** 3, rho = M / V, sig = 2, f = rho / 1e3;
        return { tekst: `Een neutronenster heeft een massa van ${m.t} <i>M</i><sub>zon</sub> en een diameter van ${d.t} km. (<i>M</i><sub>zon</sub> = 1,989·10³⁰ kg)<br>Bereken hoeveel keer zo groot de dichtheid is als die van water (1,0·10³ kg m⁻³).`, antw: f, dim: '-', sig,
          uitleg: H.uitw([`<i>M</i> = ${H.f(M, 3)} kg`, `<i>r</i> = ${H.f(r, 3)} m`], 'ρ/ρ<sub>water</sub>', [`<i>V</i> = ⁴⁄₃π<i>r</i>³ = ${H.f(V, 3)} m³`, `ρ = ${H.f(M, 3)} / ${H.f(V, 3)} = ${H.f(rho, 3)} kg m⁻³`, `ρ/ρ<sub>water</sub> = ${H.f(f, 3)}`]) }; } },
    { id: 'g-zwart-gat', titel: 'Hoe klein is een zwart gat? (opgave 45)', steun: ['b-rho'], gen(H) {
        const m = H.n(3.0, 30, 2), M = m.v * MZON, R = 2 * G * M / (C * C), sig = 2;
        return { tekst: `Na een supernova blijft een zwart gat over met een massa van ${m.t} <i>M</i><sub>zon</sub>. Bij een zwart gat is de ontsnappingssnelheid aan het oppervlak groter dan de lichtsnelheid. Voor de ontsnappingssnelheid geldt ½<i>mv</i>² = <i>GMm</i>/<i>R</i>. (<i>M</i><sub>zon</sub> = 1,989·10³⁰ kg, <i>G</i> = 6,674·10⁻¹¹ N m² kg⁻², <i>c</i> = 3,00·10⁸ m s⁻¹)<br>Bereken de grootste straal die dit zwarte gat kan hebben.`, antw: R, dim: 'L', sig, eenheid: 'km',
          uitleg: H.uitw([`<i>M</i> = ${H.f(M, 3)} kg`], '<i>R</i><sub>max</sub>', ['Grens: <i>v</i><sub>ontsnap</sub> = <i>c</i> → ½<i>c</i>² = <i>GM</i>/<i>R</i> → <i>R</i> = 2<i>GM</i>/<i>c</i>²', `<i>R</i> = 2 × 6,674·10⁻¹¹ × ${H.f(M, 3)} / (3,00·10⁸)² = ${H.f(R, 3)} m`, `= ${H.f(R / 1e3, 3)} km`]) }; } },
    { id: 'g-nevel', titel: 'Uitdijing van een supernovarest (opgave 43a)', steun: ['b-logT'], gen(H) {
        const o = H.kies([{ w: 'De Krabnevel', j: 1054 }, { w: 'Het restant van de supernova van Tycho', j: 1572 }, { w: 'Het restant van de supernova van Kepler', j: 1604 }, { w: 'Het restant van supernova SN 1006', j: 1006 }]);
        const r = H.n(1.0, 4.0, 2), nu = 2000, t = (nu - o.j) * JR, v = r.v * PC / t, sig = 2;
        return { tekst: `${o.w} is ontstaan bij een supernova in het jaar ${o.j}. In het jaar ${nu} is de afstand van het middelpunt tot de rand van de nevel ${r.t} pc. (1 pc = 3,086·10¹⁶ m, 1 jaar = 3,156·10⁷ s)<br>Bereken de gemiddelde snelheid waarmee de rand van de nevel zich van het middelpunt heeft verwijderd.`, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
          uitleg: H.uitw([`<i>s</i> = ${r.t} × 3,086·10¹⁶ = ${H.f(r.v * PC, 3)} m`, `<i>t</i> = ${nu} − ${o.j} = ${nu - o.j} jaar = ${H.f(t, 3)} s`], '<i>v</i><sub>gem</sub>', [`<i>v</i> = <i>s</i>/<i>t</i> = ${H.f(r.v * PC, 3)} / ${H.f(t, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } }
    ]}
  ]
};
})();
