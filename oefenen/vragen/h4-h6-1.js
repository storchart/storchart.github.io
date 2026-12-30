/* Individueel oefenen – HAVO 4 · H6 Stoffen en materialen · §6.1 Warmte en temperatuur
   Bron: Polaris natuurkunde havo 4, blz. 178–183 (opgaven 1–16). Opbouw: zie oefenen/HANDLEIDING.md.
   HAVO-niveau: molecuulmodel, fasen, kelvin, dichtheid, Q = cmΔT en warmte-uitwisseling (Q_op = Q_af).
   Geen uitzetting (α, γ) en geen warmtecapaciteit C (staan niet in het havo-boek); rendement alleen in gevorderd met de formule in de vraag.
   Passende vragen en sjablonen komen uit vwo 4 H6 (v4-h6-*.js) via H4H6.neem; daarnaast eigen havo-vragen.
   Dit bestand definieert ook window.H4H6 (neem, ZONDER): laad het ná v4-h6-*.js en vóór de andere h4-h6-bestanden. */
window.OEFENSETS = window.OEFENSETS || {};
window.H4H6 = (function () {
  const W = window.V4H6;
  /* verwijzingen naar figuren en opgaven uit het vwo-boek weghalen (nummers wijken af) */
  const ZONDER = s => typeof s === 'string' ? s.replace(/\s*\([^()]*(figuur|opgave|tabel 6\.)[^()]*\)/g, '') : s;
  function schoonObj(o) {
    if (!o || typeof o !== 'object') return o;
    ['v', 'uitleg', 'tekst'].forEach(k => { if (typeof o[k] === 'string') o[k] = ZONDER(o[k]); });
    ['fb', 'fb1', 'fb2', 'o', 'o1', 'o2'].forEach(k => { if (Array.isArray(o[k])) o[k] = o[k].map(ZONDER); });
    if (Array.isArray(o.valk)) o.valk = o.valk.map(v => [v[0], ZONDER(v[1])]);
    return o;
  }
  /* neem(par, set, ['id', ['id', {overschrijf}]], prefix): vraag of sjabloon uit een vwo-set overnemen (kopie).
     prefix voorkomt dubbele ids als je uit twee vwo-paragrafen neemt; overschrijving 'voor' zet een zin vóór de gegenereerde vraag. */
  function neem(par, set, lijst, prefix) {
    const s = window.OEFENSETS[par].sets.find(x => x.id === set), bron = s.items || s.templates;
    return lijst.map(e => {
      const [id, o0] = Array.isArray(e) ? e : [e, {}]; const it = bron.find(x => x.id === id);
      if (!it) throw new Error('H4H6.neem: ' + par + ' ' + set + ' ' + id);
      const o = Object.assign({}, o0), voor = o.voor; delete o.voor;
      const k = schoonObj(Object.assign({}, it, o));
      if (prefix) { k.id = prefix + it.id; if (k.steun && !o.steun) k.steun = k.steun.map(x => prefix + x); }
      if (it.gen && !o.gen) { const g0 = it.gen; k.gen = function (H) { const g = schoonObj(g0.call(this, H)); if (voor && g) g.tekst = voor + ' ' + g.tekst; return g; }; }
      return k;
    });
  }
  return { W, neem, ZONDER };
})();

(function () {
const K = window.H4H6, W = K.W, fu = W.fu, sm = W.sigMin, CW = W.CW;
const RENDEMENT = 'Voor het rendement geldt η = <i>Q</i><sub>opgenomen</sub>/<i>E</i><sub>toegevoerd</sub>.';

window.OEFENSETS['h4h6-1'] = {
  titel: '§6.1 Warmte en temperatuur',
  boek: 'Polaris havo 4, §6.1 (blz. 178–179)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Molecuulmodel, vanderwaalskracht, fasen en faseovergangen, dichtheid, temperatuur en kelvin, warmte-uitwisseling en soortelijke warmte.',
    items: K.neem('v4h6-1', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't07', 't08', 't09', 't10', 't11', 't12',
      ['t14', { o: ['−273 °C = 0 K', '0 °C = 273 K', '−100 °C', '−373 °C = 0 K'], uitleg: 'Bij het absolute nulpunt is de bewegingsenergie van de moleculen nul: −273 °C = 0 K.' }], 't19', 't20'])
    .concat(K.neem('v4h6-2', 'theorie', ['t07',
      ['t08', { fb: [null, 'Warmte is energie die stroomt, geen inhoud.', 'Dat is het smeltpunt.', 'Het gaat om 1 kg van de stof, niet om een heel voorwerp.'] }], 't09',
      ['t10', { o: ['<i>Q</i> = <i>cm</i>Δ<i>T</i>', '<i>Q</i> = <i>c</i>Δ<i>T</i>/<i>m</i>', '<i>Q</i> = <i>mc</i>/Δ<i>T</i>', '<i>Q</i> = <i>cm</i>/<i>T</i>'] }],
      ['t11', { o: ['J kg⁻¹ K⁻¹', 'J K⁻¹', 'J kg⁻¹', 'W m⁻¹ K⁻¹'], fb: [null, 'Dan mis je de kilogram: <i>c</i> geldt per kg.', 'Dan mis je de kelvin.', 'Dat is de eenheid van de warmtegeleidingscoëfficiënt (§6.2).'] }], 't18'], 'w-'))
    .concat([
    { id: 'h01', v: 'Hoeveel kelvin is 20 °C (kamertemperatuur)?', o: ['293 K', '20 K', '253 K', '−253 K'], a: 0, fb: [null, 'Bij omrekenen naar kelvin tel je 273 op.', 'Je hebt 273 afgetrokken in plaats van opgeteld.', 'Een temperatuur in kelvin is nooit negatief.'], uitleg: '<i>T</i>(K) = <i>T</i>(°C) + 273 = 20 + 273 = 293 K.' },
    { id: 'h02', v: 'De temperatuur van water stijgt van 15 °C naar 25 °C. Hoe groot is Δ<i>T</i> in kelvin?', o: ['10 K', '283 K', '298 K', '−10 K'], a: 0, fb: [null, 'Δ<i>T</i> is een verschil: daar tel je geen 273 bij op.', 'Dat is de eindtemperatuur in kelvin.', 'De temperatuur stijgt: Δ<i>T</i> is positief.'], uitleg: 'Een temperatuurverschil is in °C en in K even groot: Δ<i>T</i> = 25 − 15 = 10 K.' },
    { id: 'h03', v: 'Wat is warmte?', o: ['Energie die van een warm naar een koud voorwerp gaat', 'Een maat voor de bewegingsenergie van de moleculen', 'De temperatuur van een stof in kelvin', 'De massa van de moleculen'], a: 0, fb: [null, 'Dat is temperatuur.', 'Dat is ook temperatuur.', 'Warmte heeft niets met de massa van moleculen te maken.'], uitleg: 'Warmte (<i>Q</i>, in J) is een vorm van energie. Als je een stof verwarmt, voer je warmte toe; die wordt bewegingsenergie van de moleculen.' },
    { id: 'h04', v: 'Met welke formule bereken je de dichtheid?', o: ['ρ = <i>m</i>/<i>V</i>', 'ρ = <i>V</i>/<i>m</i>', 'ρ = <i>m</i>·<i>V</i>', 'ρ = <i>m</i>/<i>A</i>'], a: 0, uitleg: 'De dichtheid is de massa per volume: ρ = <i>m</i>/<i>V</i>, in kg m⁻³.' },
    { id: 'h05', v: 'Wat zegt het molecuulmodel over de afmetingen van een stof bij een hogere temperatuur?', o: ['De moleculen bewegen sneller en hebben meer ruimte nodig: het volume neemt toe', 'De moleculen worden zelf groter en nemen meer ruimte in: het volume neemt toe', 'Er komen moleculen bij', 'De moleculen worden zwaarder en duwen elkaar weg: de massa neemt toe'], a: 0, fb: [null, 'De moleculen zelf blijven even groot.', 'Het aantal moleculen verandert niet.', 'De massa blijft gelijk.'], uitleg: 'Sneller bewegende moleculen nemen meer ruimte in. De massa blijft gelijk, dus de dichtheid neemt af.' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: '°C ↔ K, ρ = m/V en Q = cmΔT. Stofwaarden zoek je op in BiNaS (tabel 8, 9, 10A en 11).',
    templates: K.neem('v4h6-1', 'basis', ['b-K', 'b-m', 'b-V', 'b-rho']).concat(K.neem('v4h6-2', 'basis', ['b-Q', 'b-Qmet', 'b-c', ['b-dT', { id: 'b-dTq' }]])).concat([
    { id: 'b-C', titel: 'Kelvin omrekenen naar graden Celsius', mogNeg: true, gen(H) {
        const K0 = H.int(20, 650), c = K0 - 273;
        if (Math.abs(c) < 5) return this.gen(H);
        return { tekst: `Een stof heeft een temperatuur van ${K0} K.<br>Hoeveel graden Celsius is dat? Rond af op hele graden.`, antw: c, dim: 'tC', sig: Math.max(1, String(Math.abs(c)).length), eenheid: '°C', marge: 0.004,
          valk: [[K0 + 273, 'Van kelvin naar °C trek je 273 af.']],
          uitleg: H.uitw([`<i>T</i> = ${K0} K`], '<i>T</i> in °C', [`<i>T</i> = ${K0} − 273 = ${W.graden(c)}`]) }; } },
    { id: 'b-mvol', titel: 'Massa van een vloeistof in liters', gen(H) {
        const s = W.stof(H, 'VLOEI', 'rho', ['alcohol', 'glycerol', 'olijfolie', 'petroleum', 'aceton', 'zeewater']), V = H.n(0.50, 5.0, 2), m = s.w.v * V.v * 1e-3;
        return { tekst: `Een fles bevat ${V.t} L ${s.naam}.<br>Bereken de massa van de ${s.naam}. Zoek de dichtheid op in ${s.tab}.`, antw: m, dim: 'm', sig: sm(V, s.w), eenheid: 'kg',
          valk: [[s.w.v * V.v, 'Reken liter om naar m³ (1 L = 10⁻³ m³).'], [V.v * 1e-3 / s.w.v, 'Vermenigvuldig: <i>m</i> = ρ<i>V</i>.']],
          uitleg: H.uitw([`<i>V</i> = ${V.t} L = ${H.f(V.v * 1e-3, V.s)} m³`, `ρ = ${s.tekst} (${s.tab})`], '<i>m</i>', [`<i>m</i> = ρ<i>V</i> = ${s.w.t} × ${H.f(V.v * 1e-3, V.s)} = ${H.f(m, 3)} kg`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Verschijnselen verklaren met het molecuulmodel: fasen, verdampen, dichtheid, warmte en temperatuur, mengen.',
    items: K.neem('v4h6-1', 'uitleg', ['u01', 'u02', 'u07', 'u08', 'u10', 'u12'])
    .concat(K.neem('v4h6-2', 'uitleg', ['u03', 'u04', 'u05', 'u11', 'u12'], 'w-'))
    .concat([
    { id: 'h-was', v: 'De was droogt in de zon. Welke faseovergang is dat?', o: ['Verdampen', 'Condenseren', 'Smelten', 'Sublimeren'], a: 0, fb: [null, 'Condenseren is van gas naar vloeibaar (beslagen ramen).', 'Smelten is van vast naar vloeibaar.', 'Sublimeren is van vast naar gas.'], uitleg: 'Het water in de was gaat van vloeibaar naar gas: verdampen.' },
    { id: 'h-ruit', v: 'De ramen van een auto beslaan. Welke faseovergang is dat?', o: ['Condenseren', 'Verdampen', 'Rijpen', 'Stollen'], a: 0, fb: [null, 'Verdampen is van vloeibaar naar gas.', 'Rijpen is van gas naar vast (ijs).', 'Stollen is van vloeibaar naar vast.'], uitleg: 'Waterdamp in de lucht wordt op de koude ruit vloeibaar: condenseren.' },
    { id: 'h-bad', type: 'twee', v: 'Je mengt even veel warm water van 40 °C en koud water van 10 °C in een bad. Er gaat warmte naar de badkuip en de lucht.<br><b>Wordt de eindtemperatuur hoger of lager dan 25 °C?</b>', o1: ['Lager', 'Hoger', 'Precies 25 °C'], a1: 0,
      o2: ['Een deel van de warmte van het warme water gaat naar de badkuip en de lucht, niet naar het koude', 'Koud water neemt per graad meer warmte op dan warm water afstaat, dus het koude water wint het', 'De badkuip geeft warmte aan het water', 'Bij gelijke massa’s water is de eindtemperatuur altijd precies het gemiddelde van de twee'], a2: 0,
      fb2: [null, '<i>Q</i><sub>op</sub> = <i>Q</i><sub>af</sub> geldt alleen zonder verlies; dan zou het 25 °C zijn.', 'De badkuip is kouder dan het water: hij neemt warmte op.', 'Dat geldt alleen als er geen warmte verloren gaat.'], uitleg: 'Zonder verlies is de eindtemperatuur 25 °C. Nu staat het warme water ook warmte af aan de omgeving: de eindtemperatuur is lager.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meer stappen: dichtheid van een legering, bevriezen, mengen (Q_op = Q_af), warmte en vermogen, warmteverlies.',
    templates: K.neem('v4h6-1', 'gevorderd', ['g-legering', 'g-ijs']).concat(K.neem('v4h6-2', 'gevorderd', [['g-meng', { steun: ['b-Q'] }], ['g-melk', { steun: ['b-dTq'] }], ['g-c', { steun: ['b-c'] }], ['g-koker', { steun: ['b-Q'], voor: RENDEMENT }]])).concat([
    { id: 'g-kook', titel: 'Hoe lang duurt het voordat het water kookt?', steun: ['b-Q'], gen(H) {
        const m = H.n(0.50, 1.7, 2), Tb = H.int(10, 20), P = H.kies([1200, 1500, 1800, 2000, 2200]), Q = CW * m.v * (100 - Tb), t = Q / P;
        return { tekst: `Je brengt ${m.t} kg water van ${Tb} °C aan de kook in een waterkoker van ${H.f(P / 1000, 2)} kW. Er gaat geen warmte verloren (<i>c</i><sub>water</sub> = 4,18·10³ J kg⁻¹ K⁻¹).<br>Bereken hoe lang het duurt voordat het water kookt, in minuten. Bereken eerst de warmte die het water opneemt.`, antw: t, dim: 't', sig: 2, eenheid: 'min',
          valk: [[CW * m.v * 100 / P, 'Gebruik de temperatuurstijging: het water begint bij ' + Tb + ' °C.'], [Q / (P / 1000), 'Reken kW om naar W.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, Δ<i>T</i> = 100 − ${Tb} = ${100 - Tb} K`, `<i>P</i> = ${P} W, <i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹`], '<i>t</i>', [`<i>Q</i> = <i>cm</i>Δ<i>T</i> = 4,18·10³ × ${m.t} × ${100 - Tb} = ${H.f(Q, 3)} J`, `<i>E</i> = <i>Pt</i> → <i>t</i> = <i>Q</i>/<i>P</i> = ${H.f(Q, 3)} / ${P} = ${H.f(t, 3)} s = ${H.f(t / 60, 3)} min`]) }; } },
    { id: 'g-bad', titel: 'Hoeveel koud water moet erbij?', steun: ['b-Q'], gen(H) {
        const Vw = H.kies([100, 150, 200, 300, 400]), Tw = H.kies([40, 42, 45]), Tk = H.kies([10, 12, 15]), Te = H.kies([35, 36, 37, 38]), Vk = Vw * (Tw - Te) / (Te - Tk);
        if (Te >= Tw) return this.gen(H);
        return { tekst: `In een bad zit ${Vw} L water van ${Tw} °C. Dat is te warm. Je voegt koud water van ${Tk} °C toe tot het bad ${Te} °C is. Er gaat geen warmte naar de badkuip of de lucht. Neem aan dat 1 L water 1 kg is.<br>Bereken hoeveel liter koud water je moet toevoegen. Gebruik <i>Q</i><sub>op</sub> = <i>Q</i><sub>af</sub>.`, antw: Vk * 1e-3, dim: 'V', sig: 2, eenheid: 'L',
          valk: [[Vw * (Te - Tk) / (Tw - Te) * 1e-3, 'Het warme water koelt ' + (Tw - Te) + ' K af, het koude water warmt ' + (Te - Tk) + ' K op.']],
          uitleg: H.uitw([`warm: ${Vw} kg, ${Tw} → ${Te} °C (Δ<i>T</i> = ${Tw - Te} K)`, `koud: <i>m</i><sub>k</sub>, ${Tk} → ${Te} °C (Δ<i>T</i> = ${Te - Tk} K)`], '<i>V</i><sub>koud</sub>', ['<i>Q</i><sub>op</sub> = <i>Q</i><sub>af</sub> → <i>cm</i><sub>k</sub>Δ<i>T</i><sub>k</sub> = <i>cm</i><sub>w</sub>Δ<i>T</i><sub>w</sub>; <i>c</i> valt weg', `<i>m</i><sub>k</sub> × ${Te - Tk} = ${Vw} × ${Tw - Te} → <i>m</i><sub>k</sub> = ${H.f(Vk, 3)} kg`, `<i>V</i><sub>koud</sub> = ${H.f(Vk, 3)} L`]) }; } },
    { id: 'g-verlies', titel: 'Warmteverlies van een dompelaar', steun: ['b-Q'], gen(H) {
        const P = H.kies([300, 400, 500, 600]), t = H.kies([2.0, 2.5, 3.0, 4.0]), m = H.kies([250, 300, 350, 400]), Tb = 20, eta = H.r(0.55, 0.8), dT0 = eta * P * t * 60 / (CW * m * 1e-3), Te = Math.round(Tb + dT0);
        const E = P * t * 60, Q = CW * m * 1e-3 * (Te - Tb), Qv = E - Q;
        if (Te > 95 || Qv < 0.15 * E) return this.gen(H);
        return { tekst: `Een dompelaar van ${P} W verwarmt ${m} g water van ${Tb} °C. Na ${fu(t, 1)} min is het water ${Te} °C (<i>c</i><sub>water</sub> = 4,18·10³ J kg⁻¹ K⁻¹).<br>Bereken hoeveel warmte er aan de omgeving is afgestaan. Bereken eerst de energie die de dompelaar heeft omgezet.`, antw: Qv, dim: 'E', sig: 2, eenheid: 'kJ',
          valk: [[Q, 'Dat is de warmte die het water opneemt; trek die af van de omgezette energie.'], [E, 'Dat is alle omgezette energie; trek de warmte voor het water eraf.'], [P * t - Q, 'Reken de minuten om naar seconden.']],
          uitleg: H.uitw([`<i>P</i> = ${P} W, <i>t</i> = ${fu(t, 1)} min = ${t * 60} s`, `<i>m</i> = ${H.f(m * 1e-3, 3)} kg, Δ<i>T</i> = ${Te} − ${Tb} = ${Te - Tb} K`], '<i>Q</i><sub>verlies</sub>', [`<i>E</i> = <i>Pt</i> = ${P} × ${t * 60} = ${H.f(E, 3)} J`, `<i>Q</i><sub>water</sub> = <i>cm</i>Δ<i>T</i> = 4,18·10³ × ${H.f(m * 1e-3, 3)} × ${Te - Tb} = ${H.f(Q, 3)} J`, `<i>Q</i><sub>verlies</sub> = ${H.f(E, 3)} − ${H.f(Q, 3)} = ${H.f(Qv, 3)} J`]) }; } },
    { id: 'g-panwater', titel: 'Pan met water aan de kook brengen', steun: ['b-Qmet'], gen(H) {
        const s = W.stof(H, 'MET', 'c', ['aluminium', 'ijzer', 'koper']), mp = H.n(200, 900, 2), mw = H.n(0.50, 2.0, 2), Tb = H.int(12, 20), Qw = CW * mw.v * (100 - Tb), Qp = s.w.v * mp.v * 1e-3 * (100 - Tb), Q = Qw + Qp;
        return { tekst: `In een pan van ${s.naam} met een massa van ${mp.t} g zit ${mw.t} kg water. Pan en water zijn ${Tb} °C. Je brengt het water aan de kook (<i>c</i><sub>water</sub> = 4,18·10³ J kg⁻¹ K⁻¹).<br>Bereken hoeveel warmte er minimaal nodig is voor de pan en het water samen. Zoek de soortelijke warmte van ${s.naam} op in ${s.tab}.`, antw: Q, dim: 'E', sig: sm(mp, mw, s.w), eenheid: 'kJ',
          valk: [[Qw, 'De pan wordt ook warm: tel de warmte voor de pan erbij op.'], [Qw + s.w.v * mp.v * (100 - Tb), 'Reken de massa van de pan om naar kg.']],
          uitleg: H.uitw([`water: ${mw.t} kg, pan: ${H.f(mp.v * 1e-3, mp.s)} kg`, `Δ<i>T</i> = 100 − ${Tb} = ${100 - Tb} K, <i>c</i><sub>pan</sub> = ${s.tekst}`], '<i>Q</i>', [`<i>Q</i><sub>water</sub> = 4,18·10³ × ${mw.t} × ${100 - Tb} = ${H.f(Qw, 3)} J`, `<i>Q</i><sub>pan</sub> = ${s.w.t} × ${H.f(mp.v * 1e-3, mp.s)} × ${100 - Tb} = ${H.f(Qp, 3)} J`, `<i>Q</i> = ${H.f(Q, 3)} J`]) }; } },
    { id: 'g-steen', titel: 'Water koken met een hete steen', steun: ['b-Qmet'], gen(H) {
        const V = H.n(0.60, 1.2, 2), Ts = H.int(300, 450), Tw = H.int(12, 20), rho = 2.7e3, c = 820, ms = rho * V.v * 1e-3, Qs = c * ms * (Ts - 100), mw = Qs / (CW * (100 - Tw));
        return { tekst: `Een steen van graniet (ρ = 2,7·10³ kg m⁻³, <i>c</i> = 0,82·10³ J kg⁻¹ K⁻¹) heeft een volume van ${V.t} dm³ en is ${Ts} °C. Je legt hem in water van ${Tw} °C. De steen koelt af tot 100 °C en het water warmt op tot 100 °C. Verwaarloos de pot en de omgeving (<i>c</i><sub>water</sub> = 4,18·10³ J kg⁻¹ K⁻¹).<br>Bereken hoeveel kg water de steen aan de kook kan brengen. Bereken eerst de massa van de steen.`, antw: mw, dim: 'm', sig: 2, eenheid: 'kg',
          valk: [[c * ms * Ts / (CW * (100 - Tw)), 'De steen koelt af tot 100 °C: Δ<i>T</i><sub>steen</sub> = ' + (Ts - 100) + ' K.'], [c * rho * V.v * (Ts - 100) / (CW * (100 - Tw)), 'Reken dm³ om naar m³ (1 dm³ = 10⁻³ m³).']],
          uitleg: H.uitw([`<i>V</i> = ${V.t} dm³ = ${H.f(V.v * 1e-3, V.s)} m³`, `steen: ${Ts} → 100 °C, water: ${Tw} → 100 °C`], '<i>m</i><sub>water</sub>', [`<i>m</i><sub>steen</sub> = ρ<i>V</i> = 2,7·10³ × ${H.f(V.v * 1e-3, V.s)} = ${H.f(ms, 3)} kg`, `<i>Q</i><sub>af</sub> = 0,82·10³ × ${H.f(ms, 3)} × ${Ts - 100} = ${H.f(Qs, 3)} J`, `<i>Q</i><sub>op</sub> = <i>Q</i><sub>af</sub> → <i>m</i><sub>water</sub> = ${H.f(Qs, 3)} / (4,18·10³ × ${100 - Tw}) = ${H.f(mw, 3)} kg`]) }; } }
  ])}
  ]
};
W.schoon(window.OEFENSETS['h4h6-1']);
})();
