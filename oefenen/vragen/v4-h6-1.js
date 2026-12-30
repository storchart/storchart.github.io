/* Individueel oefenen – VWO 4 · H6 Stoffen en materialen · §6.1 Het molecuulmodel
   Bron: Polaris natuurkunde vwo 4, blz. 172–177 (opgaven 1–11). Opbouw: zie oefenen/HANDLEIDING.md.
   Dit bestand definieert ook window.V4H6 (BiNaS 7e editie tabel 8, 9, 10A en 11, hulpjes): laad het als eerste van V4 H6. */
window.OEFENSETS = window.OEFENSETS || {};
window.V4H6 = (function () {
  /* BiNaS 7e editie. Waarden als tekst zoals in de tabel: dichtheid (10³ kg m⁻³), α (10⁻⁶ K⁻¹), c (10³ J kg⁻¹ K⁻¹), λ (W m⁻¹ K⁻¹), smeltpunt (K), ρ_el (10⁻⁹ Ω m) */
  const RUW8 = {
    aluminium: '2,70|23,2|0,88|237|933|27', ijzer: '7,87|11,7|0,46|80,4|1811|105', koper: '8,96|16,8|0,387|390|1357|17',
    lood: '11,3|28,9|0,128|35,3|601|210', zilver: '10,50|19,2|0,24|429|1235|16', goud: '19,3|14|0,129|318|1337|22',
    zink: '7,2|29,7|0,386|116|693|62', nikkel: '8,90|12,7|0,46|90,9|1728|78', tin: '7,31|22|0,22|64|505|115',
    magnesium: '1,74|25,6|1,026|156|923|46', platina: '21,5|8,9|0,133|71,6|2042|106', wolfraam: '19,3|4,5|0,135|173|3695|55'
  };
  /* tabel 9 (legeringen): dichtheid, α, c, λ */
  const RUW9 = { messing: '8,5|21|0,38|120', 'roestvrij staal': '7,8|10|0,46|50', brons: '8,9|19|0,38|190', constantaan: '8,9|15|0,41|22', invar: '8,1|2|0,503|16', duraluminium: '2,8|23|0,92|160' };
  /* tabel 10A (vaste stoffen): dichtheid, α, c, λ ('' = niet in de tabel of een bereik) */
  const RUW10 = { glas: '|||0,93', polystyreen: '1,06|70|1,3|0,08', perspex: '1,2|80|1,5|1,9', gips: '|||1,3', ijs: '0,917|50|2,2|2,1', diamant: '3,52|1,3|0,49|165',
    graniet: '2,7||0,82|3,5', asfalt: '1,2|200|0,92|0,6', baksteen: '||0,75|0,6', teflon: '2,2|90|1,0|', silicium: '2,33|4,2|0,76|', kwarts: '|0,4|0,74|0,22', papier: '|||0,18', pvc: '|||0,16', rubber: '|||0,15', marmer: '2,7|12|0,88|', nylon: '1,14||1,7|' };
  /* tabel 11 (vloeistoffen): dichtheid, γ (10⁻³ K⁻¹), c, λ, kookpunt (K) */
  const RUW11 = { water: '0,9982|0,21|4,18|0,60|373', alcohol: '0,80|1,1|2,43|0,17|351', glycerol: '1,26|0,5|2,43|0,29|563', olijfolie: '0,92|0,72|1,65|0,17|570',
    kwik: '13,5|0,182|0,138|10,4|630', petroleum: '0,79|1,0|2,14|0,15|423', aceton: '0,79|1,5|2,20|0,16|329', methanol: '0,79|1,2|2,50|0,21|338', zeewater: '1,024||3,93|0,60|' };
  const getal = t => parseFloat(t.replace(',', '.'));
  const sigVan = t => { const d = t.replace(/[,.]/g, '').replace(/^0+/, ''); return Math.max(1, d.length); };
  /* waarde {v, s, t} uit een tabeltekst met een factor en de tekstweergave zoals in BiNaS */
  const W_ = (t, f, macht) => t ? { v: getal(t) * f, s: sigVan(t), t: t + macht } : null;
  function bouw(ruw, velden) { const o = {}; for (const [k, s] of Object.entries(ruw)) { const d = s.split('|'); o[k] = { naam: k }; velden.forEach((v, i) => { o[k][v[0]] = W_(d[i] || '', v[1], v[2]); }); } return o; }
  const RHO = ['rho', 1e3, '·10³'], AL = ['a', 1e-6, '·10⁻⁶'], CC = ['c', 1e3, '·10³'], LAM = ['lam', 1, ''];
  const MET = bouw(RUW8, [RHO, AL, CC, LAM, ['Tm', 1, ''], ['rE', 1e-9, '·10⁻⁹']]);
  const ALL = bouw(RUW9, [RHO, AL, CC, LAM]);
  const VAST = bouw(RUW10, [RHO, AL, CC, LAM]);
  const VLOEI = bouw(RUW11, [RHO, ['g', 1e-3, '·10⁻³'], CC, LAM, ['Tk', 1, '']]);
  const T8 = 'BiNaS tabel 8', T9 = 'BiNaS tabel 9', T10 = 'BiNaS tabel 10A', T11 = 'BiNaS tabel 11';
  const EENH = { rho: 'kg m⁻³', a: 'K⁻¹', g: 'K⁻¹', c: 'J kg⁻¹ K⁻¹', lam: 'W m⁻¹ K⁻¹', Tm: 'K', Tk: 'K', rE: 'Ω m' };
  /* kies een stof met eigenschap e uit een groep: {naam, w:{v,s,t}, tab, tekst} */
  function stof(H, groep, e, alleen) {
    const G = { MET: [MET, T8], ALL: [ALL, T9], VAST: [VAST, T10], VLOEI: [VLOEI, T11] }[groep];
    const namen = (alleen || Object.keys(G[0])).filter(n => G[0][n] && G[0][n][e]);
    const n = H.kies(namen), w = G[0][n][e];
    return { naam: n, w, tab: G[1], tekst: `${w.t} ${EENH[e]}` };
  }
  const CW = 4180, NA = 6.022e23, U = 1.66054e-27;
  const fu = (x, d) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace('.', ',').replace(/^-/, '−');
  const sigMin = (...a) => Math.max(2, Math.min(...a.map(x => typeof x === 'number' ? x : x.s)));
  const graden = c => (c < 0 ? '−' + fu(-c, Number.isInteger(c) ? 0 : 1) : fu(c, Number.isInteger(c) ? 0 : 1)) + ' °C';
  /* valkuilen die (bijna) samenvallen met het antwoord weghalen */
  function schoon(par) {
    (par.sets || [{ templates: par.combi }]).forEach(st => (st.templates || []).forEach(t => { const org = t.gen; t.gen = function (H) { const g = org.call(this, H);
      if (g && g.valk && isFinite(g.antw)) g.valk = g.valk.filter(v => isFinite(v[0]) && Math.abs(v[0] - g.antw) > 0.04 * Math.abs(g.antw)); return g; }; }));
    return par;
  }
  /* eenvoudige tabel als figuur */
  const tabel = (kop, rijen) => `<table class="tab"><tr>${kop.map(k => `<th>${k}</th>`).join('')}</tr>${rijen.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
  return { MET, ALL, VAST, VLOEI, T8, T9, T10, T11, EENH, stof, CW, NA, U, fu, sigMin, graden, schoon, tabel };
})();

(function () {
const W = window.V4H6, fu = W.fu, sm = W.sigMin;
const KUN = ['aluminium', 'ijzer', 'koper', 'lood', 'zilver', 'goud', 'zink', 'nikkel', 'tin', 'platina'];

window.OEFENSETS['v4h6-1'] = {
  titel: '§6.1 Het molecuulmodel',
  boek: 'Polaris vwo 4, §6.1 (blz. 172–173)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Molecuulmodel, vanderwaalskracht, fasen en faseovergangen, absolute nulpunt, uitzetten (α en γ) en dichtheid.',
    items: [
    { id: 't01', v: 'Welke van deze uitspraken hoort <b>niet</b> bij het molecuulmodel?', o: ['Moleculen zijn bij hogere temperatuur groter', 'Tussen de moleculen zit lege ruimte', 'De moleculen bewegen en kunnen tegen elkaar botsen', 'De moleculen trekken elkaar aan'], a: 0, fb: [null, 'Dat hoort er wel bij: tussen de moleculen zit lege ruimte.', 'Dat hoort er wel bij.', 'Dat hoort er wel bij: de vanderwaalskracht.'], uitleg: 'In het molecuulmodel zijn moleculen harde bolletjes. Bij een hogere temperatuur bewegen ze sneller; ze worden niet groter.' },
    { id: 't02', v: 'Hoe heet de aantrekkende kracht tussen moleculen?', o: ['Vanderwaalskracht', 'Zwaartekracht', 'Elektrische kracht tussen ionen', 'Normaalkracht'], a: 0, uitleg: 'De aantrekkingskracht tussen moleculen heet de vanderwaalskracht: hoe dichter bij elkaar, hoe sterker.' },
    { id: 't03', v: 'Hoe hangt de vanderwaalskracht af van de afstand tussen de moleculen?', o: ['Hoe dichter bij elkaar, hoe sterker', 'Hoe verder uit elkaar, hoe sterker', 'Hij hangt niet van de afstand af', 'Hij is alleen in gassen merkbaar'], a: 0, uitleg: 'Moleculen dicht bij elkaar trekken elkaar sterk aan. In een gas is de vanderwaalskracht verwaarloosbaar klein.' },
    { id: 't04', v: 'Wat doen de moleculen in de <b>vaste</b> fase?', o: ['Ze trillen dicht bij elkaar op een vaste plaats', 'Ze bewegen dicht langs elkaar heen door de stof', 'Ze bewegen op grote afstand van elkaar', 'Ze staan helemaal stil op een vaste plaats'], a: 0, uitleg: 'In de vaste fase trillen de moleculen op een vaste plaats; de vanderwaalskrachten zijn groot.' },
    { id: 't05', v: 'Wat doen de moleculen in de <b>vloeibare</b> fase?', o: ['Ze bewegen dicht langs elkaar heen, maar blijven bij elkaar', 'Ze trillen dicht bij elkaar op een vaste plaats in een rooster', 'Ze bewegen los van elkaar en vullen de hele ruimte', 'Ze bewegen niet'], a: 0, uitleg: 'In een vloeistof bewegen de moleculen langs elkaar heen, maar ze blijven bij elkaar.' },
    { id: 't06', v: 'Waardoor ontstaat de druk van een gas?', o: ['Moleculen botsen tegen de wanden en oefenen daarbij krachten uit', 'Moleculen trekken de wanden met hun vanderwaalskracht naar zich toe', 'Het gas is zwaar en drukt met zijn gewicht op de bodem', 'De vanderwaalskracht duwt tegen de wand'], a: 0, uitleg: 'Gasmoleculen botsen tegen de wanden. Hoe hoger de temperatuur, hoe sneller ze bewegen en hoe groter de druk.' },
    { id: 't07', v: 'Waarom is een gas gemakkelijk samen te persen?', o: ['Er is veel ruimte tussen de moleculen', 'De moleculen zijn zacht', 'De vanderwaalskracht is in een gas heel groot', 'Gasmoleculen zijn kleiner dan andere moleculen'], a: 0, uitleg: 'In een gas zitten de moleculen op grote afstand van elkaar: er is veel lege ruimte.' },
    { id: 't08', v: 'Hoe heet de overgang van vast naar gas?', o: ['Sublimeren', 'Rijpen', 'Verdampen', 'Condenseren'], a: 0, fb: [null, 'Rijpen is van gas naar vast.', 'Verdampen is van vloeibaar naar gas.', 'Condenseren is van gas naar vloeibaar.'], uitleg: 'Vast → gas = sublimeren; gas → vast = rijpen.' },
    { id: 't09', v: 'Hoe heet de overgang van gas naar vast?', o: ['Rijpen', 'Sublimeren', 'Stollen', 'Condenseren'], a: 0, uitleg: 'Gas → vast = rijpen (zoals rijp op een autoruit).' },
    { id: 't10', v: 'Hoe heet de overgang van gas naar vloeibaar?', o: ['Condenseren', 'Verdampen', 'Stollen', 'Rijpen'], a: 0, uitleg: 'Gas → vloeibaar = condenseren; vloeibaar → gas = verdampen.' },
    { id: 't11', v: 'Wat gebeurt er bij het <b>kookpunt</b>?', o: ['De moleculen schieten door de hele vloeistof los van elkaar: er ontstaan bellen', 'Alleen de snelste moleculen aan het oppervlak ontsnappen, zonder dat er bellen zijn', 'De moleculen gaan trillen op een vaste plaats', 'De vanderwaalskracht tussen de moleculen wordt zo groot dat er bellen ontstaan'], a: 0, fb: [null, 'Dat is verdampen; dat gebeurt ook onder het kookpunt.', 'Dat is de vaste fase.', 'De moleculen botsen juist zo hard dat ze loskomen.'], uitleg: 'Bij het kookpunt gaat de hele vloeistof over in de gasfase: er ontstaan bellen.' },
    { id: 't12', v: 'Waar is temperatuur een maat voor?', o: ['De bewegingsenergie van de moleculen', 'De hoeveelheid warmte in een stof', 'Het aantal moleculen', 'De grootte van de moleculen'], a: 0, uitleg: 'Temperatuur is een maat voor de bewegingsenergie van de moleculen.' },
    { id: 't13', v: 'Wat gebeurt er met de temperatuur terwijl een stof smelt of verdampt?', o: ['Die blijft constant', 'Die stijgt sneller', 'Die daalt', 'Die wordt 0 K'], a: 0, uitleg: 'Tijdens smelten en verdampen blijft de temperatuur constant; de toegevoerde energie wordt gebruikt om de stof te laten uitzetten.' },
    { id: 't14', v: 'Bij welke temperatuur ligt het absolute nulpunt?', o: ['−273,15 °C = 0 K', '0 °C = 273 K', '−100 °C', '−373 °C = 0 K'], a: 0, uitleg: 'Bij het absolute nulpunt is de bewegingsenergie van de moleculen nul: −273,15 °C = 0 K.' },
    { id: 't15', v: 'Wat betekent een lineaire uitzettingscoëfficiënt van 23,2·10⁻⁶ K⁻¹ voor aluminium?', o: ['1 m aluminium wordt 23,2·10⁻⁶ m langer per kelvin temperatuurstijging', '1 m aluminium wordt 23,2 m langer per kelvin temperatuurstijging', 'Aluminium smelt bij 23,2·10⁻⁶ K', '1 m³ aluminium wordt 23,2·10⁻⁶ m³ groter per kelvin temperatuurstijging'], a: 0, uitleg: 'α geeft per meter de lengtetoename bij 1 K (= 1 °C) temperatuurstijging.' },
    { id: 't16', v: 'Met welke formule bereken je de nieuwe lengte van een staaf na verwarmen?', o: ['<i>l</i> = <i>l</i>₀(1 + αΔ<i>T</i>)', '<i>l</i> = <i>l</i>₀ · αΔ<i>T</i>', '<i>l</i> = <i>l</i>₀(1 − αΔ<i>T</i>)', '<i>l</i> = <i>l</i>₀ + α'], a: 0, uitleg: '<i>l</i> = <i>l</i>₀(1 + αΔ<i>T</i>); de lengtetoename is Δ<i>l</i> = <i>l</i>₀αΔ<i>T</i>.' },
    { id: 't17', v: 'Waarom reken je bij een vloeistof met de <b>kubieke</b> uitzettingscoëfficiënt γ?', o: ['Een vloeistof neemt de vorm aan van de ruimte waarin hij zit, dus je kijkt naar het volume', 'Een vloeistof zet alleen in de hoogte uit, dus je hebt een aparte coëfficiënt voor de lengte nodig', 'Vloeistoffen hebben geen lineaire uitzetting', 'γ is altijd groter dan α, en een vloeistof zet meer uit dan een vaste stof'], a: 0, uitleg: 'Bij een vloeistof kijk je naar de toename van het volume: <i>V</i> = <i>V</i>₀(1 + γΔ<i>T</i>).' },
    { id: 't18', v: 'Wat is de eenheid van de uitzettingscoëfficiënten α en γ?', o: ['K⁻¹', 'm K⁻¹', 'K', 'm³ K⁻¹'], a: 0, uitleg: 'αΔ<i>T</i> heeft geen eenheid, dus α (en γ) heeft de eenheid K⁻¹.' },
    { id: 't19', v: 'Een stof wordt verwarmd. Wat gebeurt er met de dichtheid?', o: ['Die neemt af', 'Die neemt toe', 'Die blijft gelijk', 'Die wordt nul'], a: 0, uitleg: 'Het volume neemt toe en de massa blijft gelijk, dus ρ = <i>m</i>/<i>V</i> neemt af.' },
    { id: 't20', v: 'Wat is de SI-eenheid van dichtheid?', o: ['kg m⁻³', 'g cm⁻²', 'kg m³', 'm³ kg⁻¹'], a: 0, uitleg: 'ρ = <i>m</i>/<i>V</i>: kg gedeeld door m³ = kg m⁻³.' },
    { id: 't21', v: 'Waarop berust de werking van een vloeistofthermometer?', o: ['De vloeistof zet uit als de temperatuur stijgt', 'De vloeistof verdampt als de temperatuur stijgt', 'Het glas krimpt als de temperatuur stijgt', 'De vloeistof wordt zwaarder'], a: 0, uitleg: 'De vloeistof zet meer uit dan het glas en stijgt in het buisje.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'ρ = m/V, l = l₀(1 + αΔT), V = V₀(1 + γΔT) en °C ↔ K. Waarden zoek je op in BiNaS.',
    templates: [
    { id: 'b-K', titel: 'Graden Celsius omrekenen naar kelvin', gen(H) {
        const c = H.int(-200, 400), K = c + 273;
        return { tekst: `Een stof heeft een temperatuur van ${W.graden(c)}.<br>Hoeveel kelvin is dat? Rond af op hele kelvin.`, antw: K, dim: 'temp', sig: String(Math.abs(K)).length, eenheid: 'K', marge: 0.004,
          valk: [[c - 273, 'Bij omrekenen naar kelvin tel je 273 op.']],
          uitleg: H.uitw([`<i>T</i> = ${W.graden(c)}`], '<i>T</i> in K', [`<i>T</i> = ${c} + 273 = ${K} K`]) }; } },
    { id: 'b-m', titel: 'Massa uit dichtheid en volume', gen(H) {
        const s = W.stof(H, 'MET', 'rho', KUN), V = H.n(20, 900, 2), m = s.w.v * V.v * 1e-6;
        return { tekst: `Een blok ${s.naam} heeft een volume van ${V.t} cm³.<br>Bereken de massa van het blok. Zoek de dichtheid op in ${s.tab}.`, antw: m, dim: 'm', sig: sm(V, s.w), eenheid: m < 1 ? 'g' : 'kg',
          valk: [[s.w.v * V.v, 'Reken cm³ om naar m³ (1 cm³ = 10⁻⁶ m³).'], [s.w.v / (V.v * 1e-6), 'Je moet vermenigvuldigen: <i>m</i> = ρ<i>V</i>.']],
          uitleg: H.uitw([`<i>V</i> = ${V.t} cm³ = ${H.f(V.v * 1e-6, V.s)} m³`, `ρ = ${s.tekst} (${s.tab})`], '<i>m</i>', [`ρ = <i>m</i>/<i>V</i> → <i>m</i> = ρ<i>V</i>`, `<i>m</i> = ${s.w.t} × ${H.f(V.v * 1e-6, V.s)} = ${H.f(m, 3)} kg`]) }; } },
    { id: 'b-V', titel: 'Volume uit massa en dichtheid', gen(H) {
        const s = W.stof(H, 'VLOEI', 'rho', ['alcohol', 'glycerol', 'olijfolie', 'kwik', 'petroleum', 'aceton']), m = H.n(50, 800, 2), V = m.v * 1e-3 / s.w.v;
        return { tekst: `Je hebt ${m.t} g ${s.naam}.<br>Bereken het volume in mL. Zoek de dichtheid op in ${s.tab}.`, antw: V, dim: 'V', sig: sm(m, s.w), eenheid: 'mL',
          valk: [[m.v / s.w.v, 'Reken de massa om naar kg.'], [m.v * 1e-3 * s.w.v, 'Je moet delen: <i>V</i> = <i>m</i>/ρ.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v * 1e-3, m.s)} kg`, `ρ = ${s.tekst} (${s.tab})`], '<i>V</i>', [`<i>V</i> = <i>m</i>/ρ = ${H.f(m.v * 1e-3, m.s)} / ${s.w.t} = ${H.f(V, 3)} m³ = ${H.f(V * 1e6, 3)} mL`]) }; } },
    { id: 'b-rho', titel: 'Dichtheid uit een meting', gen(H) {
        const l = H.n(2.0, 8.0, 2), b = H.n(2.0, 8.0, 2), h = H.n(1.0, 5.0, 2), rho = H.kies([0.58, 0.78, 1.2, 2.7, 7.87]) * 1e3; const V = l.v * b.v * h.v, mm = H.n(V * rho * 1e-3 * 0.97, V * rho * 1e-3 * 1.03, 3), r = mm.v * 1e-3 / (V * 1e-6);
        return { tekst: `Een balkje is ${l.t} cm lang, ${b.t} cm breed en ${h.t} cm hoog. De massa is ${mm.t} g.<br>Bereken de dichtheid in kg m⁻³.`, antw: r, dim: 'rho', sig: sm(l, b, h), eenheid: 'kg m⁻³',
          valk: [[mm.v / V, 'Je hebt g/cm³ uitgerekend; reken om naar kg m⁻³ (× 1000).'], [V * 1e-6 / (mm.v * 1e-3), 'Je hebt <i>V</i>/<i>m</i> uitgerekend.']],
          uitleg: H.uitw([`<i>V</i> = ${l.t} × ${b.t} × ${h.t} = ${H.f(V, 3)} cm³ = ${H.f(V * 1e-6, 3)} m³`, `<i>m</i> = ${mm.t} g = ${H.f(mm.v * 1e-3, 3)} kg`], 'ρ', [`ρ = <i>m</i>/<i>V</i> = ${H.f(mm.v * 1e-3, 3)} / ${H.f(V * 1e-6, 3)} = ${H.f(r, 3)} kg m⁻³`]) }; } },
    { id: 'b-dl', titel: 'Lengtetoename van een staaf', gen(H) {
        const s = W.stof(H, 'MET', 'a', KUN), l = H.n(0.50, 5.0, 2), dT = H.int(2, 9) * 10, dl = l.v * s.w.v * dT;
        return { tekst: `Een staaf ${s.naam} is ${l.t} m lang. De temperatuur stijgt ${dT} °C.<br>Bereken hoeveel millimeter de staaf langer wordt. Zoek α op in ${s.tab}.`, antw: dl, dim: 'L', sig: sm(l, s.w), eenheid: 'mm',
          valk: [[l.v * (1 + s.w.v * dT), 'Dat is de nieuwe lengte; gevraagd is de lengtetoename Δ<i>l</i> = <i>l</i>₀αΔ<i>T</i>.'], [l.v * s.w.v * (dT + 273), 'Δ<i>T</i> in °C is gelijk aan Δ<i>T</i> in K; tel er geen 273 bij op.']],
          uitleg: H.uitw([`<i>l</i>₀ = ${l.t} m, Δ<i>T</i> = ${dT} K`, `α = ${s.tekst} (${s.tab})`], 'Δ<i>l</i>', [`<i>l</i> = <i>l</i>₀(1 + αΔ<i>T</i>) → Δ<i>l</i> = <i>l</i> − <i>l</i>₀ = <i>l</i>₀αΔ<i>T</i>`, `Δ<i>l</i> = ${l.t} × ${s.w.t} × ${dT} = ${H.f(dl, 3)} m = ${H.f(dl * 1e3, 3)} mm`]) }; } },
    { id: 'b-l', titel: 'Nieuwe lengte na verwarmen', gen(H) {
        const s = W.stof(H, 'MET', 'a', ['aluminium', 'koper', 'zink', 'lood']), l = H.n(10.0, 60.0, 4), dT = H.int(30, 90), ln = l.v * (1 + s.w.v * dT);
        return { tekst: `Een buis van ${s.naam} is bij 20 °C precies ${l.t} m lang. De buis wordt verwarmd tot ${20 + dT} °C.<br>Bereken de nieuwe lengte in 5 significante cijfers. Zoek α op in ${s.tab}.`, antw: ln, dim: 'L', sig: 5, eenheid: 'm', marge: 0.00005,
          valk: [[l.v * s.w.v * dT, 'Dat is alleen de lengtetoename; tel <i>l</i>₀ erbij op.'], [l.v * (1 + s.w.v * (20 + dT)), 'Gebruik het temperatuurverschil Δ<i>T</i> = ' + dT + ' K.']],
          uitleg: H.uitw([`<i>l</i>₀ = ${l.t} m, Δ<i>T</i> = ${20 + dT} − 20 = ${dT} K`, `α = ${s.tekst} (${s.tab})`], '<i>l</i>', [`<i>l</i> = <i>l</i>₀(1 + αΔ<i>T</i>) = ${l.t} × (1 + ${s.w.t} × ${dT}) = ${H.f(ln, 6)} m`]) }; } },
    { id: 'b-dV', titel: 'Volumetoename van een vloeistof', gen(H) {
        const s = W.stof(H, 'VLOEI', 'g', ['alcohol', 'glycerol', 'olijfolie', 'petroleum', 'aceton', 'methanol']), V = H.n(1.0, 9.0, 2), dT = H.int(10, 60), dV = V.v * s.w.v * dT;
        return { tekst: `Een fles bevat ${V.t} L ${s.naam}. De temperatuur stijgt ${dT} °C.<br>Bereken de volumetoename in mL. Zoek γ op in ${s.tab}.`, antw: dV * 1e-3, dim: 'V', sig: sm(V, s.w), eenheid: 'mL',
          valk: [[V.v * (1 + s.w.v * dT) * 1e-3, 'Dat is het nieuwe volume; gevraagd is de toename.']],
          uitleg: H.uitw([`<i>V</i>₀ = ${V.t} L, Δ<i>T</i> = ${dT} K`, `γ = ${s.tekst} (${s.tab})`], 'Δ<i>V</i>', [`Δ<i>V</i> = <i>V</i>₀γΔ<i>T</i> = ${V.t} × ${s.w.t} × ${dT} = ${H.f(dV, 3)} L = ${H.f(dV * 1e3, 3)} mL`]) }; } },
    { id: 'b-dT', titel: 'Temperatuurstijging uit de uitzetting', gen(H) {
        const s = W.stof(H, 'MET', 'a', ['aluminium', 'ijzer', 'koper', 'zink', 'nikkel']), l = H.n(1.0, 9.0, 2), dTw = H.int(15, 80), dl = H.n(l.v * s.w.v * dTw * 1e3, l.v * s.w.v * dTw * 1e3, 2), dT = dl.v * 1e-3 / (l.v * s.w.v);
        return { tekst: `Een draad van ${s.naam} is ${l.t} m lang. Bij verwarmen wordt hij ${dl.t} mm langer.<br>Bereken de temperatuurstijging in K. Zoek α op in ${s.tab}.`, antw: dT, dim: 'temp', sig: sm(l, dl, s.w), eenheid: 'K',
          valk: [[dl.v / (l.v * s.w.v), 'Reken mm om naar m.']],
          uitleg: H.uitw([`<i>l</i>₀ = ${l.t} m, Δ<i>l</i> = ${dl.t} mm = ${H.f(dl.v * 1e-3, dl.s)} m`, `α = ${s.tekst} (${s.tab})`], 'Δ<i>T</i>', [`Δ<i>l</i> = <i>l</i>₀αΔ<i>T</i> → Δ<i>T</i> = Δ<i>l</i>/(<i>l</i>₀α)`, `Δ<i>T</i> = ${H.f(dl.v * 1e-3, dl.s)} / (${l.t} × ${s.w.t}) = ${H.f(dT, 3)} K`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Verschijnselen verklaren met het molecuulmodel: fasen, verdampen, uitzetten, dichtheid en druk.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een plas water op straat verdampt, ook al is het maar 15 °C.<br><b>Kan water verdampen onder het kookpunt?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De snelste moleculen aan het oppervlak kunnen ontsnappen', 'Water verdampt alleen bij 100 °C, de plas zakt in de grond', 'De zon verwarmt de plas tot 100 °C', 'De vanderwaalskracht duwt de moleculen omhoog'], a2: 0, fb2: [null, 'Verdampen gebeurt bij elke temperatuur aan het oppervlak.', 'Dat is niet nodig: de snelste moleculen ontsnappen al.', 'De vanderwaalskracht trekt de moleculen juist naar elkaar toe.'], uitleg: 'Aan het oppervlak ontsnappen steeds de snelste moleculen. De omgeving vult de energie aan, dus uiteindelijk verdampt de hele plas.' },
    { id: 'u02', type: 'twee', v: 'Een vloeistof koelt af.<br><b>Wat gebeurt er met de dichtheid?</b>', o1: ['Die neemt toe', 'Die neemt af', 'Die blijft gelijk'], a1: 0,
      o2: ['De moleculen bewegen langzamer en komen dichter bij elkaar: meer moleculen per volume', 'De moleculen worden kleiner en lichter, waardoor er meer in hetzelfde volume passen', 'De massa neemt toe', 'De moleculen worden zwaarder als ze langzamer bewegen: meer massa per volume'], a2: 0, uitleg: 'Minder bewegingsenergie → kleinere afstand tussen de moleculen → kleiner volume bij dezelfde massa → grotere dichtheid.' },
    { id: 'u03', type: 'twee', v: 'In een afgesloten pan wordt water verwarmd.<br><b>Wat gebeurt er met de druk van de lucht in de pan?</b>', o1: ['Die neemt toe', 'Die neemt af', 'Die blijft gelijk'], a1: 0,
      o2: ['De moleculen bewegen sneller en botsen vaker en harder tegen de wand', 'De moleculen worden groter en duwen daardoor harder tegen de deksel', 'Warme lucht is lichter', 'De vanderwaalskracht tussen de moleculen en de wand neemt toe'], a2: 0, uitleg: 'Hogere temperatuur → grotere bewegingsenergie → vaker en hardere botsingen tegen de wand → grotere druk. Ook verdampt er water, zodat er meer gasmoleculen komen.' },
    { id: 'u04', type: 'twee', v: 'Op een snelkookpan staat een deksel die de druk hoog houdt.<br><b>Ligt het kookpunt van het water dan hoger of lager dan 100 °C?</b>', o1: ['Hoger', 'Lager', 'Gelijk'], a1: 0,
      o2: ['De moleculen worden tegen elkaar gedrukt en hebben meer bewegingsenergie nodig om los te komen', 'Bij een hoge druk bewegen de moleculen sneller, waardoor ze eerder loskomen uit de vloeistof', 'De deksel houdt de warmte binnen', 'Het kookpunt is een stofeigenschap en hangt dus niet af van de druk in de pan'], a2: 0, uitleg: 'Bij een hogere druk moeten de moleculen meer bewegingsenergie hebben om als bel te ontsnappen: het kookpunt ligt hoger.' },
    { id: 'u05', type: 'twee', v: 'Een tafel heeft een houten en een aluminium poot van dezelfde lengte. Het wordt warmer.<br><b>Welke poot wordt het langst?</b>', o1: ['De aluminium poot', 'De houten poot', 'Ze worden even lang'], a1: 0,
      o2: ['Aluminium heeft een grotere lineaire uitzettingscoëfficiënt', 'Aluminium is een metaal en metalen worden altijd langer', 'Hout heeft een grotere dichtheid', 'Aluminium geleidt warmte beter'], a2: 0, fb2: [null, 'Het gaat om de waarde van α, niet om de soort stof.', 'De dichtheid zegt niets over het uitzetten.', 'Uiteindelijk hebben beide poten dezelfde temperatuur.'], uitleg: 'α(aluminium) = 23,2·10⁻⁶ K⁻¹ is groter dan α(hout) ≈ 5·10⁻⁶ K⁻¹ (BiNaS 10A).' },
    { id: 'u06', type: 'twee', v: 'Een bimetaal is een strip van twee aan elkaar vastgemaakte metalen. Bij verwarmen buigt hij krom.<br><b>Welk metaal zit aan de buitenkant van de bocht?</b>', o1: ['Het metaal met de grootste α', 'Het metaal met de kleinste α', 'Het metaal met de grootste dichtheid'], a1: 0,
      o2: ['Dat metaal wordt het langst, en de buitenkant van een bocht is het langst', 'Dat metaal geleidt de warmte het beste en wordt daardoor het heetst', 'Het zwaarste metaal zakt naar buiten', 'Dat metaal krimpt bij verwarmen het meest en trekt het andere krom'], a2: 0, uitleg: 'Het metaal met de grootste uitzettingscoëfficiënt zet het meest uit en komt aan de buitenkant van de bocht.' },
    { id: 'u07', v: 'Een waterdruppel ligt als een bolletje op een gecoat tafelkleed en vloeit niet uit. Wat is de verklaring?', o: ['De vanderwaalskrachten tussen de watermoleculen zijn sterker dan die tussen water en coating', 'De watermoleculen in de druppel trillen op een vaste plaats, net als in een vaste stof', 'De coating is negatief geladen en stoot de watermoleculen af met een elektrische kracht', 'De druppel is bevroren'], a: 0, fb: [null, 'Water is vloeibaar: de moleculen bewegen langs elkaar.', 'Het gaat om aantrekkende vanderwaalskrachten.', 'De druppel is vloeibaar.'], uitleg: 'De watermoleculen trekken elkaar sterker aan dan dat de coating ze aantrekt: de druppel blijft bij elkaar.' },
    { id: 'u08', v: 'Waarom is −273 °C de laagste temperatuur die bestaat?', o: ['Dan staan de moleculen stil: de bewegingsenergie kan niet kleiner worden', 'Dan zijn alle stoffen vast, en een vaste stof kan niet verder afkoelen', 'Dan is er geen druk meer', 'Er bestaat geen thermometer die een lagere temperatuur kan meten'], a: 0, uitleg: 'Temperatuur is een maat voor de bewegingsenergie van de moleculen. Bij 0 K is die nul; minder dan nul kan niet.' },
    { id: 'u09', v: 'Spoorrails liggen met kleine openingen tussen de stukken. Waarom?', o: ['In de zomer zetten de rails uit; zonder openingen zouden ze krom trekken', 'Bij regen moet het water weg kunnen; anders gaan de rails snel roesten', 'Dat scheelt staal', 'Zo geleiden de rails minder warmte en blijven ze in de zomer koeler'], a: 0, uitleg: 'Bij een hogere temperatuur worden de rails langer (Δ<i>l</i> = <i>l</i>₀αΔ<i>T</i>). De openingen vangen dat op (figuur van kromgetrokken rails).' },
    { id: 'u10', v: 'Tijdens het smelten van ijs voeg je steeds warmte toe, maar de temperatuur blijft 0 °C. Waar blijft de energie?', o: ['Die wordt gebruikt om de moleculen los te maken van hun vaste plaats', 'Die gaat verloren naar de omgeving', 'Die wordt omgezet in licht', 'Die verhoogt de bewegingsenergie, maar de thermometer is te traag'], a: 0, uitleg: 'Tijdens het smelten blijft de temperatuur gelijk: de energie wordt gebruikt om de moleculen van hun plaats te maken (de fase te veranderen).' },
    { id: 'u11', type: 'twee', v: 'Een metalen dop zit vast op een glazen pot. Je houdt hem even onder de hete kraan.<br><b>Gaat de dop daarna makkelijker los?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Het metaal zet meer uit dan het glas: de dop wordt ruimer', 'Warm metaal is zachter, zodat je de dop met je hand vervormt', 'Het glas krimpt door de warmte: de pot wordt smaller', 'Warm water maakt de dop glad'], a2: 0, uitleg: 'Metaal heeft een grotere α dan glas (BiNaS 8 en 10A): de dop zet meer uit dan de pot.' },
    { id: 'u12', type: 'twee', v: 'Je mengt 1,0 L water met 1,0 L alcohol.<br><b>Is het volume van het mengsel precies 2,0 L?</b>', o1: ['Nee, het is iets kleiner', 'Ja, het is precies 2,0 L', 'Nee, het is iets groter'], a1: 0,
      o2: ['De kleine moleculen gaan in de ruimtes tussen de andere moleculen zitten', 'Er verdampt tijdens het mengen meteen een deel van de alcohol', 'Volumes kun je altijd optellen', 'Alcohol zet uit als het met water in aanraking komt en neemt meer ruimte in'], a2: 0, uitleg: 'Tussen de moleculen zit lege ruimte. Bij mengen verandert de onderlinge afstand: het totale volume is niet de som van de volumes (bij water en alcohol iets kleiner).' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meer stappen: legeringen, twee staven vergelijken, thermometer, bevriezen, dichtheid na uitzetten.',
    templates: [
    { id: 'g-tafel', titel: 'Wiebelt de tafel?', steun: ['b-dl'], gen(H) {
        const l = H.n(0.60, 0.90, 2), dT = H.int(10, 40), a1 = 5e-6, a2 = W.MET.aluminium.a, verschil = l.v * (a2.v - a1) * dT;
        return { tekst: `Een tafel heeft drie houten poten en één aluminium poot, alle vier ${l.t} m lang bij 20 °C. Het wordt ${dT} °C warmer.<br>Bereken het lengteverschil tussen de aluminium poot en een houten poot in mm. Gebruik α<sub>hout</sub> = 5·10⁻⁶ K⁻¹ en zoek α van aluminium op in BiNaS tabel 8.`, antw: verschil, dim: 'L', sig: 2, eenheid: 'mm',
          valk: [[l.v * a2.v * dT, 'Dat is alleen de uitzetting van de aluminium poot; trek de uitzetting van het hout eraf.'], [l.v * (a2.v + a1) * dT, 'Trek de uitzettingen van elkaar af.']],
          uitleg: H.uitw([`<i>l</i>₀ = ${l.t} m, Δ<i>T</i> = ${dT} K`, `α<sub>Al</sub> = 23,2·10⁻⁶ K⁻¹, α<sub>hout</sub> = 5·10⁻⁶ K⁻¹`], 'verschil in Δ<i>l</i>', [`Δ<i>l</i><sub>Al</sub> = ${l.t} × 23,2·10⁻⁶ × ${dT} = ${H.f(l.v * a2.v * dT, 3)} m`, `Δ<i>l</i><sub>hout</sub> = ${l.t} × 5·10⁻⁶ × ${dT} = ${H.f(l.v * a1 * dT, 3)} m`, `verschil = ${H.f(verschil, 3)} m = ${H.f(verschil * 1e3, 3)} mm`]) }; } },
    { id: 'g-legering', titel: 'Dichtheid van een legering', steun: ['b-V'], gen(H) {
        const paar = H.kies([['aluminium', 'magnesium', 'magnalium'], ['koper', 'zink', 'een koper-zinklegering'], ['goud', 'zilver', 'witgoud']]), p = H.kies([60, 70, 75, 80, 90]);
        const A = W.MET[paar[0]].rho, B = W.MET[paar[1]].rho, mA = p / 100, mB = 1 - mA, V = mA / A.v + mB / B.v, rho = 1 / V;
        return { tekst: `${paar[2][0].toUpperCase() + paar[2].slice(1)} bestaat voor ${p} massaprocent uit ${paar[0]} en voor ${100 - p}% uit ${paar[1]}. Neem aan dat het volume van de legering gelijk is aan de som van de volumes.<br>Bereken de dichtheid van de legering. Zoek de dichtheden op in BiNaS tabel 8.`, antw: rho, dim: 'rho', sig: 3, eenheid: 'kg m⁻³', marge: 0.01,
          valk: [[mA * A.v + mB * B.v, 'Je mag de dichtheden niet zomaar gewogen middelen: reken met de volumes van elk deel.'], [(A.v + B.v) / 2, 'Reken met de massaverhouding en de volumes.']],
          uitleg: H.uitw([`neem <i>m</i> = 1,00 kg: ${fu(mA, 2)} kg ${paar[0]} en ${fu(mB, 2)} kg ${paar[1]}`, `ρ = ${A.t} en ${B.t} kg m⁻³ (BiNaS 8)`], 'ρ<sub>legering</sub>', [`<i>V</i><sub>1</sub> = ${fu(mA, 2)} / ${H.f(A.v, A.s)} = ${H.f(mA / A.v, 3)} m³`, `<i>V</i><sub>2</sub> = ${fu(mB, 2)} / ${H.f(B.v, B.s)} = ${H.f(mB / B.v, 3)} m³`, `ρ = <i>m</i>/<i>V</i> = 1,00 / ${H.f(V, 3)} = ${H.f(rho, 3)} kg m⁻³`]) }; } },
    { id: 'g-thermo', titel: 'Alcoholthermometer', steun: ['b-dV'], gen(H) {
        const V0 = H.n(0.30, 0.80, 2), A = H.n(0.20, 0.80, 2), dT = H.int(5, 20), g = W.VLOEI.alcohol.g, dV = V0.v * g.v * dT * 1e3, h = dV / A.v;
        return { tekst: `Het reservoir van een alcoholthermometer bevat ${V0.t} cm³ alcohol. Het buisje erboven heeft een doorsnede van ${A.t} mm². De temperatuur stijgt ${dT} °C. Verwaarloos het uitzetten van het glas.<br>Bereken hoeveel mm de alcohol in het buisje stijgt. Zoek γ op in BiNaS tabel 11.`, antw: h * 1e-3, dim: 'L', sig: 2, eenheid: 'mm',
          valk: [[V0.v * g.v * dT / A.v * 1e-3, 'Reken cm³ om naar mm³ (× 1000).']],
          uitleg: H.uitw([`<i>V</i>₀ = ${V0.t} cm³, <i>A</i> = ${A.t} mm², Δ<i>T</i> = ${dT} K`, 'γ<sub>alcohol</sub> = 1,1·10⁻³ K⁻¹ (BiNaS 11)'], '<i>h</i>', [`Δ<i>V</i> = <i>V</i>₀γΔ<i>T</i> = ${V0.t} × 1,1·10⁻³ × ${dT} = ${H.f(dV / 1e3, 3)} cm³ = ${H.f(dV, 3)} mm³`, `Δ<i>V</i> = <i>A</i>·<i>h</i> → <i>h</i> = ${H.f(dV, 3)} / ${A.t} = ${H.f(h, 3)} mm`]) }; } },
    { id: 'g-ijs', titel: 'Water dat bevriest', steun: ['b-V'], gen(H) {
        const V = H.n(0.50, 2.0, 2), rw = W.VLOEI.water.rho, ri = W.VAST.ijs.rho, m = V.v * 1e-3 * rw.v, Vi = m / ri.v, dV = (Vi - V.v * 1e-3);
        return { tekst: `Een plastic fles is gevuld met ${V.t} L water van 20 °C. De fles gaat de vriezer in en het water bevriest helemaal.<br>Bereken hoeveel mL het volume toeneemt. Zoek de dichtheid van water op in BiNaS tabel 11 en die van ijs in tabel 10A.`, antw: dV, dim: 'V', sig: 2, eenheid: 'mL',
          valk: [[Vi, 'Dat is het volume van het ijs; gevraagd is de toename.'], [V.v * 1e-3 - V.v * 1e-3 * ri.v / rw.v, 'Het ijs heeft een kleinere dichtheid, dus een groter volume: deel de massa door ρ<sub>ijs</sub>.']],
          uitleg: H.uitw([`<i>V</i><sub>water</sub> = ${V.t} L = ${H.f(V.v * 1e-3, V.s)} m³`, 'ρ<sub>water</sub> = 0,9982·10³ kg m⁻³, ρ<sub>ijs</sub> = 0,917·10³ kg m⁻³'], 'Δ<i>V</i>', [`<i>m</i> = ρ<i>V</i> = 998,2 × ${H.f(V.v * 1e-3, V.s)} = ${H.f(m, 3)} kg (blijft gelijk)`, `<i>V</i><sub>ijs</sub> = <i>m</i>/ρ<sub>ijs</sub> = ${H.f(m, 3)} / 917 = ${H.f(Vi, 4)} m³`, `Δ<i>V</i> = ${H.f(Vi, 4)} − ${H.f(V.v * 1e-3, V.s)} = ${H.f(dV, 3)} m³ = ${H.f(dV * 1e6, 3)} mL`]) }; } },
    { id: 'g-rhoT', titel: 'Dichtheid na verwarmen', steun: ['b-dV'], gen(H) {
        const s = W.stof(H, 'VLOEI', 'g', ['alcohol', 'petroleum', 'aceton', 'methanol']), dT = H.int(20, 50), r = s.naam === 'alcohol' ? W.VLOEI.alcohol.rho : W.VLOEI[s.naam].rho, rn = r.v / (1 + s.w.v * dT);
        return { tekst: `${s.naam[0].toUpperCase() + s.naam.slice(1)} heeft bij 20 °C een dichtheid van ${r.t} kg m⁻³. Je verwarmt het tot ${20 + dT} °C.<br>Bereken de dichtheid bij ${20 + dT} °C in 3 significante cijfers. Zoek γ op in ${s.tab}.`, antw: rn, dim: 'rho', sig: 3, eenheid: 'kg m⁻³', marge: 0.005,
          valk: [[r.v * (1 + s.w.v * dT), 'Het volume neemt toe, dus de dichtheid neemt af: deel door (1 + γΔ<i>T</i>).']],
          uitleg: H.uitw([`ρ₀ = ${r.t} kg m⁻³, Δ<i>T</i> = ${dT} K`, `γ = ${s.tekst} (${s.tab})`], 'ρ', ['De massa blijft gelijk; neem 1,00 m³ bij 20 °C.', `<i>V</i> = <i>V</i>₀(1 + γΔ<i>T</i>) = 1,00 × (1 + ${s.w.t} × ${dT}) = ${H.f(1 + s.w.v * dT, 4)} m³`, `ρ = <i>m</i>/<i>V</i> = ${H.f(r.v, r.s)} / ${H.f(1 + s.w.v * dT, 4)} = ${H.f(rn, 4)} kg m⁻³`]) }; } },
    { id: 'g-alfa', titel: 'Uitzettingscoëfficiënt uit een meting', steun: ['b-dT'], gen(H) {
        const l = H.n(1.5, 3.0, 2), Tb = 20, Te = H.int(35, 60), a = H.kies([1.6e-5, 1.2e-5, 2.3e-5, 0.8e-5]), dl = H.n(l.v * a * (Te - Tb) * 1e3, l.v * a * (Te - Tb) * 1e3, 2), al = dl.v * 1e-3 / (l.v * (Te - Tb));
        return { tekst: `Een draad van ${l.t} m wordt verwarmd van ${Tb} °C tot ${Te} °C. Hij wordt daarbij ${dl.t} mm langer.<br>Bereken de lineaire uitzettingscoëfficiënt van de draad.`, antw: al, dim: 'alfa', sig: 2, eenheid: 'K⁻¹',
          valk: [[dl.v / (l.v * (Te - Tb)), 'Reken mm om naar m.'], [dl.v * 1e-3 / (l.v * (Te + 273 - Tb)), 'Gebruik het temperatuurverschil.']],
          uitleg: H.uitw([`<i>l</i>₀ = ${l.t} m, Δ<i>l</i> = ${dl.t} mm = ${H.f(dl.v * 1e-3, 2)} m`, `Δ<i>T</i> = ${Te} − ${Tb} = ${Te - Tb} K`], 'α', [`Δ<i>l</i> = <i>l</i>₀αΔ<i>T</i> → α = Δ<i>l</i>/(<i>l</i>₀Δ<i>T</i>)`, `α = ${H.f(dl.v * 1e-3, 2)} / (${l.t} × ${Te - Tb}) = ${H.f(al, 3)} K⁻¹`]) }; } },
    /* VWO-EXTRA */
    { id: 'g-kubus', titel: 'Een kubus die uitzet', steun: ['b-dl'], gen(H) {
        const s = W.stof(H, 'MET', 'a', ['ijzer', 'koper', 'aluminium']), r = H.n(5.0, 20, 2), dT = H.int(50, 300), l = r.v * (1 + s.w.v * dT), dV = l ** 3 - r.v ** 3;
        return { tekst: `Een kubus ${s.naam} heeft ribben van ${r.t} cm. Hij wordt ${dT} °C warmer.<br>Bereken de volumetoename in cm³. Zoek α op in ${s.tab}. (Tip: bereken eerst de nieuwe ribbe.)`, antw: dV * 1e-6, dim: 'V', sig: 2, eenheid: 'cm³',
          valk: [[r.v ** 3 * s.w.v * dT * 1e-6, 'De ribbe zet in drie richtingen uit; reken met de nieuwe ribbe <i>l</i>³ (ongeveer 3 × zoveel).']],
          uitleg: H.uitw([`<i>r</i>₀ = ${r.t} cm, Δ<i>T</i> = ${dT} K`, `α = ${s.tekst} (${s.tab})`], 'Δ<i>V</i>', [`<i>r</i> = <i>r</i>₀(1 + αΔ<i>T</i>) = ${r.t} × (1 + ${s.w.t} × ${dT}) = ${H.f(l, 5)} cm`, `<i>V</i> = <i>r</i>³ = ${H.f(l ** 3, 6)} cm³; <i>V</i>₀ = ${H.f(r.v ** 3, 5)} cm³`, `Δ<i>V</i> = ${H.f(dV, 3)} cm³ (≈ 3αΔ<i>T</i> × <i>V</i>₀: γ ≈ 3α)`]) }; } },
    { id: 'g-goud', titel: 'Dichtheid van 18-karaats goud', steun: ['b-V'], gen(H) {
        const m = H.n(3.0, 12, 2), Au = W.MET.goud.rho, Cu = W.MET.koper.rho, mAu = 0.75 * m.v * 1e-3, mCu = 0.25 * m.v * 1e-3, V = mAu / Au.v + mCu / Cu.v, rho = m.v * 1e-3 / V;
        return { tekst: `Een ring van 18-karaats goud heeft een massa van ${m.t} g. 18-karaats goud bestaat voor 75 massaprocent uit goud en voor 25% uit koper.<br>Bereken het volume van de ring in cm³. Zoek de dichtheden op in BiNaS tabel 8.`, antw: V, dim: 'V', sig: 2, eenheid: 'cm³',
          valk: [[m.v * 1e-3 / Au.v, 'De ring is niet van zuiver goud; reken het koper apart.'], [m.v * 1e-3 / (0.75 * Au.v + 0.25 * Cu.v), 'Middel niet de dichtheden; bereken het volume van elk deel.']],
          uitleg: H.uitw([`<i>m</i><sub>goud</sub> = 0,75 × ${m.t} = ${H.f(mAu * 1e3, 3)} g; <i>m</i><sub>koper</sub> = ${H.f(mCu * 1e3, 3)} g`, 'ρ<sub>goud</sub> = 19,3·10³, ρ<sub>koper</sub> = 8,96·10³ kg m⁻³'], '<i>V</i>', [`<i>V</i><sub>goud</sub> = ${H.f(mAu, 3)} / 19,3·10³ = ${H.f(mAu / Au.v, 3)} m³`, `<i>V</i><sub>koper</sub> = ${H.f(mCu, 3)} / 8,96·10³ = ${H.f(mCu / Cu.v, 3)} m³`, `<i>V</i> = ${H.f(V, 3)} m³ = ${H.f(V * 1e6, 3)} cm³`]) }; } },
    { id: 'g-brug', titel: 'Voeg in een brug', steun: ['b-dl'], gen(H) {
        const L = H.n(40, 200, 2), Tmin = H.kies([-20, -15, -10]), Tmax = H.kies([35, 40, 45]), a = W.MET.ijzer.a, d = L.v * a.v * (Tmax - Tmin);
        return { tekst: `Een stalen brugdek is ${L.t} m lang. In de winter kan het ${W.graden(Tmin)} worden en in de zomer ${W.graden(Tmax)}. Aan het eind zit een voeg die het uitzetten moet opvangen. Reken voor staal met α van ijzer (BiNaS tabel 8).<br>Bereken hoe breed de voeg minstens moet kunnen worden, in cm.`, antw: d, dim: 'L', sig: 2, eenheid: 'cm',
          valk: [[L.v * a.v * Tmax, 'Gebruik het temperatuurverschil tussen winter en zomer.'], [L.v * a.v * (Tmax + Tmin), 'Het verschil tussen ' + W.graden(Tmax) + ' en ' + W.graden(Tmin) + ' is ' + (Tmax - Tmin) + ' K.']],
          uitleg: H.uitw([`<i>l</i>₀ = ${L.t} m`, `Δ<i>T</i> = ${Tmax} − (${Tmin}) = ${Tmax - Tmin} K`, 'α = 11,7·10⁻⁶ K⁻¹'], 'Δ<i>l</i>', [`Δ<i>l</i> = <i>l</i>₀αΔ<i>T</i> = ${L.t} × 11,7·10⁻⁶ × ${Tmax - Tmin} = ${H.f(d, 3)} m = ${H.f(d * 100, 3)} cm`]) }; } }
    /* /VWO-EXTRA */
  ]}
  ]
};
W.schoon(window.OEFENSETS['v4h6-1']);
})();
