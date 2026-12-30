/* Individueel oefenen – VWO 5 · H11 Atoomfysica · §11.2 Wet van Wien
   Bron: Polaris natuurkunde vwo 5, hoofdstuk 11 (blz. 166–171), opgaven 13–24.
   Gebruikt window.V5H11 (uit v5-h11-1.js) en voegt planckFig toe (ook gebruikt in de toets).
   I = σT⁴ staat alleen in opgave 21: alleen in Rekenen – gevorderd, met de formule in de vraag. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const D = window.V5H11, C = D.C, KW = D.KW, SIG = D.SIG, T7A = D.T7A;
const KWT = `Zoek <i>k</i><sub>W</sub> op in ${T7A}.`;

/* planckkromme als diagram: I/Δλ (W m⁻² nm⁻¹) tegen λ (nm), roosterhokjes van 40 nm.
   o.factor: schaal (bijv. lamp: P/Δλ in W nm⁻¹), o.vul: [van, tot] in nm, o.ylab, o.xmax */
function planckFig(H, T, o = {}) {
  const f = o.factor || 1, xmax = o.xmax || 2000, top = D.planck(KW / T * 1e9, T) * f;
  const e = Math.floor(Math.log10(top)), u = 10 ** e, m = top / u;            // top = m·10^e, 1 ≤ m < 10
  const stap = m <= 2 ? 0.2 : m <= 4 ? 0.5 : m <= 8 ? 1 : 2, ymax = Math.ceil(m * 1.08 / stap) * stap;
  const pts = []; for (let l = 1; l <= xmax; l += 5) pts.push([l, D.planck(l, T) * f / u]);
  const exp = e === 0 ? '' : `10${String(e).split('').map(c => ({ '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' })[c]).join('')} `;
  const lab = o.ylab ? o.ylab(exp) : `I/Δλ (${exp}W m⁻² nm⁻¹)`;
  const g = { x: { max: xmax, stap: 40, elke: 5, lab: 'λ (nm)' }, y: { max: ymax, stap, elke: stap === 0.2 ? 5 : stap === 0.5 ? 2 : stap === 2 ? 1 : 2, lab }, lijnen: [pts] };
  if (o.vul) { g.vulVan = o.vul[0]; g.vul = o.vul[1]; }
  return { svg: H.svgGrafiek(g), u, stap, hokje: 40 * stap * u };
}
D.planckFig = planckFig;
const sci = (x, s) => x.toExponential(s - 1).replace('.', ',').replace(/e\+?(-?\d+)/, (a, n) => '·10' + n.split('').map(c => ({ '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' })[c]).join(''));

window.OEFENSETS['v5h11-2'] = {
  titel: '§11.2 Wet van Wien',
  boek: 'Polaris vwo 5, §11.2 (blz. 166–167)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Warmtestraling, de planckkromme, de wet van Wien en het continue spectrum.',
    items: [
    { id: 't01', v: 'Welke voorwerpen zenden infrarode straling uit?', o: ['Alle voorwerpen', 'Alleen voorwerpen die heter zijn dan 100 °C', 'Alleen gloeiende voorwerpen', 'Alleen levende wezens'], a: 0, fb: [null, 'Ook koude voorwerpen zenden infrarood uit, alleen minder.', 'Ook voorwerpen die niet gloeien, zenden infrarood uit.', 'Ook een steen of een kopje thee zendt infrarood uit.'], uitleg: 'Alle voorwerpen zenden infrarode straling (warmtestraling) uit.' },
    { id: 't02', v: 'Waarom zendt een heter voorwerp straling met een hogere frequentie uit?', o: ['De moleculen en atomen (geladen deeltjes) trillen sneller', 'Het voorwerp zet uit en zendt daardoor meer straling uit', 'De elektronen bewegen langzamer en geven zo energie af', 'Er komen meer atomen bij'], a: 0, uitleg: 'Hogere temperatuur → deeltjes trillen sneller → hogere frequentie, kleinere golflengte.' },
    { id: 't03', v: 'Wat zet je in een planckkromme uit?', o: ['De intensiteit per nm (<i>I</i>/Δλ) tegen de golflengte', 'De golflengte van de top tegen de temperatuur (<i>T</i>)', 'De temperatuur tegen de tijd', 'De frequentie van de straling tegen de temperatuur'], a: 0, uitleg: 'Een planckkromme: <i>I</i>/Δλ (in W m⁻² nm⁻¹) tegen λ (in nm).' },
    { id: 't04', v: 'Wat stelt de oppervlakte onder een planckkromme voor?', o: ['Het totale uitgezonden vermogen per m²', 'De temperatuur van het voorwerp', 'De golflengte met de hoogste intensiteit', 'Het aantal uitgezonden fotonen'], a: 0, fb: [null, 'De temperatuur haal je uit de plaats van de top.', 'Die lees je af bij de top.', 'Het gaat om vermogen (energie per seconde), niet om aantallen.'], uitleg: 'Oppervlakte = (W m⁻² nm⁻¹) × nm = W m⁻²: het uitgezonden vermogen per m².' },
    { id: 't05', v: 'Wat gebeurt er met de top van de planckkromme als de temperatuur stijgt?', o: ['Hij wordt hoger en schuift naar links (kleinere golflengte)', 'Hij wordt hoger en schuift naar rechts (grotere golflengte)', 'Hij wordt lager en schuift naar links (kleinere golflengte)', 'Hij blijft op dezelfde golflengte'], a: 0, fb: [null, 'Rechts = grotere golflengte; dat hoort bij een lagere temperatuur.', 'Bij een hogere temperatuur wordt er juist meer uitgezonden.', 'Kijk naar figuur 11.5: de toppen liggen bij verschillende golflengtes.'], uitleg: 'Hogere temperatuur: hogere top, verder naar links, en een grotere oppervlakte.' },
    { id: 't06', v: 'Wat zendt een voorwerp van 2000 K vooral uit?', o: ['Vrijwel alleen infrarode straling', 'Vooral rood en oranje licht', 'Wit licht', 'Vooral ultraviolette straling'], a: 0, fb: [null, 'Rood licht komt pas rond 3000 K.', 'Wit licht hoort bij ongeveer 5000 K.', 'Daarvoor is het veel te koud.'], uitleg: '2000 K: vrijwel alleen infrarood. 3000 K: ook wat rood. 5000 K: top midden in het zichtbare gebied, wit licht.' },
    { id: 't07', v: 'Een voorwerp heeft een temperatuur van ongeveer 5000 K. Welke kleur zie je?', o: ['Wit', 'Rood', 'Infrarood: je ziet niets', 'Donkerblauw'], a: 0, uitleg: 'Bij 5000 K ligt de top midden in het zichtbare gebied: alle kleuren samen geven wit licht.' },
    { id: 't08', v: 'Wat is λ<sub>max</sub>?', o: ['De golflengte van de uitgezonden straling met de hoogste intensiteit', 'De grootste golflengte die het voorwerp bij die temperatuur uitzendt', 'De golflengte van rood licht', 'De golflengte waarboven het voorwerp geen straling meer uitzendt'], a: 0, uitleg: 'λ<sub>max</sub> is de golflengte bij de top van de planckkromme.' },
    { id: 't09', v: 'Welke formule is de wet van Wien?', o: ['λ<sub>max</sub>·<i>T</i> = <i>k</i><sub>W</sub>', 'λ<sub>max</sub> = <i>k</i><sub>W</sub>·<i>T</i>', '<i>f</i> = <i>c</i>/λ', 'λ<sub>max</sub>/<i>T</i> = <i>k</i><sub>W</sub>'], a: 0, fb: [null, 'Dan zou een heter voorwerp een grotere λ<sub>max</sub> hebben.', 'Dat is de golfformule (§11.1).', 'λ<sub>max</sub> en <i>T</i> zijn omgekeerd evenredig: hun product is constant.'], uitleg: 'λ<sub>max</sub>·<i>T</i> = <i>k</i><sub>W</sub>: het product is constant.' },
    { id: 't10', v: 'Hoe groot is de constante van Wien?', o: ['2,898·10⁻³ m K', '2,898·10⁻³ m K⁻¹', '5,670·10⁻⁸ W m⁻² K⁻⁴', '6,626·10⁻³⁴ J s'], a: 0, fb: [null, 'Kijk naar de eenheid: λ·<i>T</i> geeft m·K.', 'Dat is de constante van Stefan-Boltzmann.', 'Dat is de constante van Planck.'], uitleg: '<i>k</i><sub>W</sub> = 2,898·10⁻³ m K (BiNaS tabel 7A).' },
    { id: 't11', v: 'In welke eenheden vul je de wet van Wien in?', o: ['λ<sub>max</sub> in m en <i>T</i> in K', 'λ<sub>max</sub> in nm en <i>T</i> in K', 'λ<sub>max</sub> in m en <i>T</i> in °C', 'λ<sub>max</sub> in nm en <i>T</i> in °C'], a: 0, fb: [null, 'Met <i>k</i><sub>W</sub> in m K moet λ in m.', 'Temperatuur altijd in kelvin.', 'Allebei fout: m en K.'], uitleg: 'Met <i>k</i><sub>W</sub> = 2,898·10⁻³ m K: λ in m en <i>T</i> in K (<i>T</i> = <i>t</i> + 273).' },
    { id: 't12', v: 'Hoe reken je 37 °C om naar kelvin?', o: ['37 + 273 = 310 K', '37 − 273 = −236 K', '37 × 273 K', '37 K'], a: 0, uitleg: '<i>T</i> (K) = <i>t</i> (°C) + 273.' },
    { id: 't13', v: 'Waarvoor kun je de wet van Wien gebruiken?', o: ['Om de temperatuur van een voorwerp te bepalen uit λ<sub>max</sub> van zijn straling', 'Om de afstand tot een ster te bepalen uit de intensiteit van haar straling', 'Om de atoomsoorten in een gas te bepalen uit de lijnen in het spectrum', 'Om de snelheid van licht te berekenen'], a: 0, fb: [null, 'De afstand haal je niet uit de wet van Wien.', 'Daarvoor gebruik je de spectraallijnen (§11.3).', 'De lichtsnelheid is een constante.'], uitleg: '<i>T</i> = <i>k</i><sub>W</sub>/λ<sub>max</sub>.' },
    { id: 't14', v: 'Wat is een continu spectrum?', o: ['Een spectrum dat bestaat uit een onafgebroken reeks golflengtes', 'Een spectrum dat bestaat uit een paar losse, gekleurde lijnen', 'Een spectrum met alle kleuren en daarin smalle donkere lijnen', 'Een spectrum met alleen infrarood'], a: 0, fb: [null, 'Dat is een lijnenspectrum (§11.3).', 'Dat is een absorptiespectrum (§11.3).', 'Een continu spectrum loopt door over veel golflengtes.'], uitleg: 'In het zichtbare deel zie je een kleurenband die doorloopt van rood tot violet.' },
    { id: 't15', v: 'Welke bron geeft een continu spectrum?', o: ['Een gloeidraad, vloeibaar ijzer of een ster (gas onder zeer hoge druk)', 'Een lichtgevend gas onder lage druk in een gesloten buis, zoals neon', 'Een natriumlamp of een andere lamp die maar één kleur licht geeft', 'Een laser'], a: 0, fb: [null, 'Een gas onder lage druk geeft een lijnenspectrum.', 'Een natriumlamp geeft vooral twee gele lijnen.', 'Een laser zendt één golflengte uit.'], uitleg: 'Een hete vaste stof, vloeistof of gas onder zeer hoge druk geeft een continu spectrum.' },
    { id: 't16', v: 'Het spectrum van roodgloeiend ijzer bevat …', o: ['alleen een rode band (en infrarood)', 'alle kleuren van rood tot violet', 'een paar losse lijnen', 'alleen ultraviolet'], a: 0, uitleg: 'Roodgloeiend: alleen rood zichtbaar. Witheet ijzer: ook de andere kleuren.' },
    { id: 't17', v: 'Bij welke grootheid hoort de eenheid W m⁻² nm⁻¹?', o: ['De intensiteit per nm golflengte (<i>I</i>/Δλ)', 'Het totale vermogen dat wordt uitgezonden', 'De energie van één foton per m² oppervlak', 'De temperatuur'], a: 0, uitleg: 'Op de verticale as van een planckkromme staat <i>I</i>/Δλ in W m⁻² nm⁻¹.' },
    { id: 't18', v: 'Hoe bepaal je het vermogen per m² dat een voorwerp in het zichtbare gebied uitzendt?', o: ['Bepaal de oppervlakte onder de planckkromme tussen 400 en 760 nm', 'Lees de hoogte van de top van de planckkromme af in het diagram', 'Vermenigvuldig λ<sub>max</sub> met <i>T</i> en vergelijk met de constante van Wien', 'Tel het aantal toppen in het zichtbare gebied'], a: 0, uitleg: 'Tel de hokjes onder de kromme in het zichtbare gebied en vermenigvuldig met de oppervlakte van één hokje (voorbeeld 1).' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'De wet van Wien (met °C en K, m en nm) en de oppervlakte van één hokje onder een planckkromme.',
    templates: [
    { id: 'b-wien-l', titel: 'Wet van Wien: λ<sub>max</sub> berekenen', gen(H) {
        const T = H.n(2500, 9000, 3), l = KW / T.v, eh = l < 1e-6 ? 'nm' : 'µm';
        return { tekst: `Een ster heeft een oppervlaktetemperatuur van ${T.t} K. ${KWT}<br>Bereken de golflengte waarbij de ster de meeste straling uitzendt.`, antw: l, dim: 'L', sig: 3, eenheid: eh,
          uitleg: H.uitw([`<i>T</i> = ${T.t} K`, '<i>k</i><sub>W</sub> = 2,898·10⁻³ m K'], 'λ<sub>max</sub>', ['λ<sub>max</sub>·<i>T</i> = <i>k</i><sub>W</sub> → λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i>', `λ<sub>max</sub> = 2,898·10⁻³ / ${T.t} = ${H.f(l, 4)} m`]) }; } },
    { id: 'b-wien-T', titel: 'Wet van Wien: temperatuur berekenen', gen(H) {
        const o = H.kies([{ w: 'De planckkromme van een ster heeft zijn top bij', a: 150, b: 950, eh: 'nm', f: 1e-9 }, { w: 'Een halogeenlamp zendt de meeste straling uit bij', a: 900, b: 1100, eh: 'nm', f: 1e-9 }, { w: 'Een warmtecamera meet bij een voorwerp een λ<sub>max</sub> van', a: 5.0, b: 12, eh: 'µm', f: 1e-6 }]);
        const l = H.n(o.a, o.b, 3), T = KW / (l.v * o.f);
        return { tekst: `${o.w} ${l.t} ${o.eh}. ${KWT}<br>Bereken de temperatuur in kelvin.`, antw: T, dim: 'temp', sig: 3, eenheid: 'K',
          valk: [[KW / l.v, `Reken λ<sub>max</sub> eerst om van ${o.eh} naar m.`]],
          uitleg: H.uitw([`λ<sub>max</sub> = ${l.t} ${o.eh} = ${H.f(l.v * o.f, 3)} m`], '<i>T</i>', ['<i>T</i> = <i>k</i><sub>W</sub>/λ<sub>max</sub>', `<i>T</i> = 2,898·10⁻³ / ${H.f(l.v * o.f, 3)} = ${H.f(T, 4)} K`]) }; } },
    { id: 'b-wien-C', titel: 'Wet van Wien met een temperatuur in °C', gen(H) {
        const o = H.kies([{ w: 'De huid van een mens heeft een temperatuur van', t: [31, 37] }, { w: 'Een pizzasteen heeft een temperatuur van', t: [300, 450] }, { w: 'Een kopje thee heeft een temperatuur van', t: [60, 90] }, { w: 'Lava heeft een temperatuur van', t: [900, 1200] }, { w: 'Een kookplaat heeft een temperatuur van', t: [250, 450] }]);
        const tc = H.int(o.t[0], o.t[1]), T = tc + 273, l = KW / T;
        return { tekst: `${o.w} ${tc} °C. ${KWT}<br>Bereken bij welke golflengte de uitgezonden straling de grootste intensiteit heeft.`, antw: l, dim: 'L', sig: 3, eenheid: 'µm',
          valk: [[KW / tc, 'Je vulde de temperatuur in °C in. Reken eerst om naar kelvin: <i>T</i> = <i>t</i> + 273.']],
          uitleg: H.uitw([`<i>T</i> = ${tc} + 273 = ${T} K`], 'λ<sub>max</sub>', ['λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i>', `λ<sub>max</sub> = 2,898·10⁻³ / ${T} = ${H.f(l, 4)} m`]) }; } },
    { id: 'b-wien-tc', titel: 'Wet van Wien: temperatuur in °C', gen(H) {
        const l = H.n(8.0, 9.5, 3), T = KW / (l.v * 1e-6), tc = T - 273;
        return { tekst: `Een warmtecamera meet dat de straling van een voorwerp de grootste intensiteit heeft bij ${l.t} µm. ${KWT}<br>Bereken de temperatuur van het voorwerp in °C.`, antw: tc, dim: 'tC', sig: 2, eenheid: '°C', marge: 0.04,
          valk: [[T, 'Dat is de temperatuur in kelvin. Trek er 273 van af.']],
          uitleg: H.uitw([`λ<sub>max</sub> = ${l.t} µm = ${H.f(l.v * 1e-6, 3)} m`], '<i>t</i> in °C', [`<i>T</i> = <i>k</i><sub>W</sub>/λ<sub>max</sub> = 2,898·10⁻³ / ${H.f(l.v * 1e-6, 3)} = ${H.f(T, 4)} K`, `<i>t</i> = ${H.f(T, 4)} − 273 = ${H.f(tc, 3)} °C`]) }; } },
    { id: 'b-hokjes', titel: 'Vermogen uit het aantal hokjes (voorbeeld 1)', gen(H) {
        const b = H.kies([40, 50, 100, 200]), hh = H.kies([0.1, 0.2, 0.25, 0.5]), n = H.n(4.0, 30, 2), A = b * hh * 1e4, P = n.v * A;
        return { tekst: `Onder een planckkromme tel je in het zichtbare gebied ${n.t} hokjes. Eén hokje is ${b} nm breed en ${H.f(hh, 2)}·10⁴ W m⁻² nm⁻¹ hoog.<br>Bereken het vermogen per m² dat in het zichtbare gebied wordt uitgezonden.`, antw: P, dim: 'I', sig: 2, eenheid: 'MW m⁻²',
          uitleg: H.uitw([`${n.t} hokjes`, `hokje: ${b} nm × ${H.f(hh, 2)}·10⁴ W m⁻² nm⁻¹`], '<i>P</i> per m²', [`één hokje: ${b} × ${H.f(hh * 1e4, 2)} = ${H.f(A, 3)} W m⁻²`, `totaal: ${n.t} × ${H.f(A, 3)} = ${H.f(P, 3)} W m⁻²`]) }; } }
    ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Planckkrommen lezen, kleur en temperatuur, warmtecamera\'s en lampen.',
    items: [
    { id: 'u01', type: 'twee', v: 'Je verwarmt een staaf ijzer steeds verder.<br><b>Welke kleurvolgorde zie je?</b>', o1: ['Rood → geel → wit', 'Wit → geel → rood', 'Blauw → groen → rood'], a1: 0,
      o2: ['De top schuift naar kleinere golflengtes en de kromme bestrijkt steeds meer van het zichtbare gebied', 'De top schuift naar grotere golflengtes, dus er komt eerst blauw en daarna steeds meer rood bij', 'Er komen steeds meer spectraallijnen bij, tot alle kleuren van het zichtbare gebied er zijn', 'Het ijzer weerkaatst steeds meer licht'], a2: 0,
      fb2: [null, 'Bij hogere temperatuur schuift de top juist naar links.', 'Gloeiend ijzer geeft een continu spectrum, geen lijnen.', 'Het licht wordt door het ijzer zelf uitgezonden.'], uitleg: 'Eerst alleen rood, dan ook geel, en als bijna alle zichtbare kleuren erbij zitten: wit (witheet).' },
    { id: 'u02', type: 'twee', v: 'De temperatuur van een voorwerp verdubbelt (in kelvin).<br><b>Wat gebeurt er met λ<sub>max</sub>?</b>', o1: ['Die wordt 2× zo klein', 'Die wordt 2× zo groot', 'Die blijft gelijk'], a1: 0,
      o2: ['λ<sub>max</sub>·<i>T</i> is constant (omgekeerd evenredig)', 'λ<sub>max</sub> en <i>T</i> zijn recht evenredig', 'λ<sub>max</sub> hangt alleen af van het materiaal', 'De golflengte neemt toe met de energie'], a2: 0,
      fb2: [null, 'Dan zou een heter voorwerp roder zijn.', 'Volgens Wien hangt λ<sub>max</sub> alleen af van <i>T</i>.', 'Meer energie hoort bij een kleinere golflengte.'], uitleg: 'λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i>: twee keer zo heet → twee keer zo kleine λ<sub>max</sub>.' },
    { id: 'u03', type: 'twee', v: 'Ledlampen worden verkocht met kleurtemperaturen van 2700 K, 3500 K en 5300 K.<br><b>Welke lamp geeft het witste licht?</b>', o1: ['5300 K', '2700 K', '3500 K'], a1: 0,
      o2: ['λ<sub>max</sub> = 2,898·10⁻³/5300 = 547 nm ligt midden in het zichtbare gebied', 'Een lagere kleurtemperatuur geeft blauwer en daardoor witter licht', 'Bij 2700 K ligt de top in het ultraviolet, en dat maakt licht wit', 'Alle ledlampen geven even wit licht'], a2: 0,
      fb2: [null, 'Een lagere temperatuur geeft juist roder (warmer) licht.', 'Bij 2700 K ligt de top bij 1073 nm: infrarood.', 'De kleurtemperatuur maakt juist het verschil.'], uitleg: '5300 K: top bij 547 nm, midden in het zichtbare gebied → wit licht.' },
    { id: 'u04', type: 'twee', v: 'De piek in de planckkromme van de ster Kelt-9 ligt bij 305 nm (ultraviolet).<br><b>Kun je deze ster met het blote oog zien?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Een planckkromme loopt na de piek verder door over het zichtbare gebied', 'Ultraviolet van 305 nm is net sterk genoeg om met het blote oog te zien', 'De piek bij 305 nm ligt nog net binnen het zichtbare gebied', 'Sterren zie je altijd, wat hun temperatuur ook is'], a2: 0,
      fb2: [null, 'Ultraviolet zie je niet.', '305 nm is kleiner dan 400 nm: ultraviolet.', 'Een koel voorwerp (zoals jij) zie je in het donker niet.'], uitleg: 'Ook al ligt de top in het ultraviolet, de kromme loopt door over het zichtbare gebied: de ster zendt veel zichtbaar licht uit.' },
    { id: 'u05', type: 'twee', v: 'Op een warmtecamera is het haar van een persoon donkerblauw (koeler) en het gezicht geel (warmer).<br><b>Is de golflengte van de infrarode straling van het haar groter of kleiner dan die van het gezicht?</b>', o1: ['Groter', 'Kleiner', 'Even groot'], a1: 0,
      o2: ['Lagere temperatuur → grotere λ<sub>max</sub> (wet van Wien)', 'Blauw licht heeft een kleinere golflengte, dus het haar ook', 'Hoe warmer, hoe groter de golflengte', 'Alle infrarode straling heeft dezelfde golflengte'], a2: 0,
      fb2: [null, 'De kleuren van de camera zijn gekozen; het haar zendt geen blauw licht uit.', 'Het is andersom: warmer → kleinere golflengte.', 'Infrarood beslaat een groot golflengtegebied.'], uitleg: 'Het haar is koeler: λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i> is dan groter.' },
    { id: 'u06', type: 'twee', v: 'Je zet in het brandpunt van een holle spiegel een ijsblokje en in het brandpunt van een tweede spiegel daartegenover een thermometer. De temperatuur daalt.<br><b>Straalt het ijsblokje \'kou\' uit?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De thermometer zendt meer straling uit naar het ijs dan hij van het ijs terugkrijgt', 'Het ijsblokje zendt koudestraling uit, die via de spiegels bij de thermometer terechtkomt', 'Een ijsblokje van 0 °C zendt geen straling uit en neemt de warmte uit de spiegels op', 'De spiegels koelen de thermometer af'], a2: 0,
      fb2: [null, 'Koudestraling bestaat niet: elk voorwerp zendt warmtestraling uit.', 'Ook ijs zendt infrarood uit, alleen minder.', 'De spiegels bundelen alleen de straling.'], uitleg: 'Beide zenden warmtestraling uit, maar de warmere thermometer zendt meer uit dan hij ontvangt: hij koelt af.' },
    { id: 'u07', type: 'twee', v: 'Twee planckkrommen van hetzelfde voorwerp bij verschillende temperaturen.<br><b>Kunnen die krommen elkaar snijden?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Bij een hogere temperatuur is de intensiteit bij élke golflengte groter', 'De toppen liggen op verschillende plaatsen, dus de krommen snijden elkaar', 'Bij een hogere temperatuur is de kromme overal lager', 'Bij een hogere temperatuur ligt de top verder naar rechts en ook hoger'], a2: 0,
      fb2: [null, 'Kijk naar figuur 11.5: de krommen liggen netjes boven elkaar.', 'Bij hogere temperatuur is de kromme juist overal hoger.', 'De top ligt dan juist links.'], uitleg: 'De hetere kromme ligt overal boven de koudere (figuur 11.5). Snijden krommen elkaar toch, dan gaat het om bronnen met een verschillende oppervlakte (zoals twee lampen).' },
    { id: 'u08', type: 'twee', v: 'Een mens heeft een lichaamstemperatuur van 310 K.<br><b>Waarom zie je een mens in het donker niet?</b>', o1: ['Een mens zendt geen zichtbaar licht uit', 'Een mens zendt helemaal geen straling uit'], a1: 0,
      o2: ['λ<sub>max</sub> = 9,3 µm: vrijwel alle straling is infrarood', 'Alleen voorwerpen boven 1000 °C zenden straling uit', 'De straling van een mens wordt door de lucht geabsorbeerd', 'Mensen weerkaatsen alle straling'], a2: 0,
      fb2: [null, 'Alle voorwerpen zenden warmtestraling uit.', 'De lucht absorbeert dat infrarood niet helemaal: een warmtecamera ziet het.', 'In het donker is er niets om te weerkaatsen.'], uitleg: 'Bij 310 K ligt de top bij 9,3 µm: infrarood. Een warmtecamera ziet je wél.' },
    { id: 'u09', type: 'twee', v: 'Een halogeenlamp heeft een hetere gloeidraad dan een gewone gloeilamp.<br><b>Welke lamp geeft witter licht?</b>', o1: ['De halogeenlamp', 'De gloeilamp'], a1: 0,
      o2: ['Hogere temperatuur → top dichter bij het zichtbare gebied, dus relatief meer blauw', 'Lagere temperatuur → top verder van het rood af, dus een koelere draad geeft witter licht', 'Het halogeengas in de lamp zendt zelf een lijnenspectrum met veel blauwe lijnen uit', 'Beide geven hetzelfde licht'], a2: 0,
      fb2: [null, 'Een koelere draad geeft juist roder licht.', 'Beide hebben een gloeidraad: een continu spectrum.', 'De temperatuur verschilt, dus het spectrum ook.'], uitleg: 'Heter → λ<sub>max</sub> kleiner → meer van het zichtbare gebied gevuld → witter licht.' },
    { id: 'u10', v: 'Bij 4000 K is de oppervlakte onder de planckkromme groter dan bij 3000 K. Wat betekent dat?', o: ['Het voorwerp van 4000 K zendt per m² een groter vermogen uit', 'Het voorwerp van 4000 K is groter', 'Het voorwerp van 4000 K zendt alleen zichtbaar licht uit', 'De golflengtes zijn groter bij 4000 K'], a: 0, fb: [null, 'Het gaat om het vermogen per m², niet om de grootte.', 'Het zendt ook veel infrarood uit.', 'λ<sub>max</sub> is juist kleiner.'], uitleg: 'Oppervlakte onder de kromme = uitgezonden vermogen per m².' },
    { id: 'u11', type: 'twee', v: 'Je bepaalt bij vijf planckkrommen λ<sub>max</sub>·<i>T</i> en vindt gemiddeld 2,95·10⁻³ m K.<br><b>Kan het verschil met <i>k</i><sub>W</sub> komen door afleesfouten?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De top van een planckkromme is vlak, dus λ<sub>max</sub> is lastig precies af te lezen', 'De wet van Wien is een schatting en klopt alleen bij hoge temperaturen', 'De temperatuur is in °C gegeven', 'De waarde van <i>k</i><sub>W</sub> hangt af van de stof waarvan het voorwerp is gemaakt'], a2: 0,
      fb2: [null, 'De wet van Wien is goed getest.', 'In figuur 11.5 staat <i>T</i> in K.', '<i>k</i><sub>W</sub> is een natuurconstante.'], uitleg: 'Het verschil is ongeveer 2 %: dat past bij het aflezen van een vlakke top.' },
    { id: 'u12', type: 'twee', v: 'Een ster is rood, een andere ster is blauwwit.<br><b>Welke ster heeft de hoogste oppervlaktetemperatuur?</b>', o1: ['De blauwwitte ster', 'De rode ster'], a1: 0,
      o2: ['Een kleinere λ<sub>max</sub> hoort bij een hogere temperatuur', 'Rood licht hoort bij hete voorwerpen, zoals vuur', 'De kleur van een ster zegt niets over de temperatuur', 'Blauwe sterren staan dichterbij'], a2: 0,
      fb2: [null, 'Rood gloeiend is juist relatief koel.', 'De kleur zegt via de wet van Wien juist veel.', 'Afstand verandert de kleur niet.'], uitleg: 'Blauwwit: λ<sub>max</sub> klein → <i>T</i> hoog.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Planckkrommen aflezen en hokjes tellen, Wien met de golfformule, I = σT⁴ (formule in de vraag) en rendement van lampen.',
    templates: [
    { id: 'g-fmax', titel: 'Frequentie met de hoogste intensiteit (voorbeeld 2)', steun: ['b-wien-C'], gen(H) {
        const o = H.kies([{ w: 'Je lichaam heeft een temperatuur van', t: [36, 38] }, { w: 'Een pizzasteen heeft een temperatuur van', t: [350, 450] }, { w: 'Het oppervlak van Venus heeft een temperatuur van', t: [440, 470] }, { w: 'Een gloeiend stuk ijzer heeft een temperatuur van', t: [700, 1100] }]);
        const tc = H.int(o.t[0], o.t[1]), T = tc + 273, l = KW / T, f = C / l;
        return { tekst: `${o.w} ${tc} °C. Zoek <i>k</i><sub>W</sub> en <i>c</i> op in ${T7A}.<br>Bereken de frequentie van de straling met de hoogste intensiteit.`, antw: f, dim: 'f', sig: 3, eenheid: 'Hz',
          valk: [[C * tc / KW, 'Reken de temperatuur eerst om naar kelvin.']],
          uitleg: H.uitw([`<i>T</i> = ${tc} + 273 = ${T} K`], '<i>f</i><sub>max</sub>', [`λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i> = 2,898·10⁻³ / ${T} = ${H.f(l, 4)} m`, `<i>f</i> = <i>c</i>/λ<sub>max</sub> = 2,998·10⁸ / ${H.f(l, 4)} = ${H.f(f, 4)} Hz`]) }; } },
    { id: 'g-aflezen', titel: 'Temperatuur uit een planckkromme', steun: ['b-wien-T'], gen(H) {
        const l = H.kies([440, 480, 520, 560, 600, 640, 680, 720, 760, 800, 880, 960]), T = KW / (l * 1e-9), P = planckFig(H, T);
        return { tekst: `Hieronder staat de planckkromme van een ster. ${KWT}<br>Bepaal de oppervlaktetemperatuur van de ster.`, fig: P.svg, antw: T, dim: 'temp', sig: 2, eenheid: 'K', marge: 0.06,
          uitleg: H.uitw([`top van de kromme: λ<sub>max</sub> ≈ ${l} nm = ${H.f(l * 1e-9, 3)} m`], '<i>T</i>', [`<i>T</i> = <i>k</i><sub>W</sub>/λ<sub>max</sub> = 2,898·10⁻³ / ${H.f(l * 1e-9, 3)} = ${H.f(T, 3)} K`]) }; } },
    { id: 'g-hokjes', titel: 'Vermogen in het zichtbare gebied: hokjes tellen', steun: ['b-hokjes'], gen(H) {
        const T = H.kies([3500, 4000, 4500, 5000, 5500, 6000]), P = planckFig(H, T, { vul: [400, 760] }), Pz = D.planckOpp(T, 400, 760);
        return { tekst: `Hieronder staat de planckkromme van een voorwerp van ${T} K. Het zichtbare gebied (400–760 nm) is gekleurd. Eén hokje is 40 nm breed.<br>Bepaal het vermogen per m² dat het voorwerp in het zichtbare gebied uitzendt.`, fig: P.svg, antw: Pz, dim: 'I', sig: 2, eenheid: 'MW m⁻²', marge: 0.08,
          uitleg: H.uitw(['planckkromme; zichtbaar gebied 400–760 nm', `één hokje: 40 nm × ${H.f(P.stap * P.u, 2)} W m⁻² nm⁻¹ = ${H.f(P.hokje, 2)} W m⁻²`], '<i>P</i> per m² (zichtbaar)', [`aantal hokjes in het gekleurde gebied ≈ ${H.f(Pz / P.hokje, 2)}`, `<i>P</i> = ${H.f(Pz / P.hokje, 2)} × ${H.f(P.hokje, 2)} = ${H.f(Pz, 3)} W m⁻²`]) }; } },
    { id: 'g-sb', titel: 'Totaal vermogen per m²: <i>I</i> = σ<i>T</i>⁴ (opgave 21)', steun: ['b-wien-T'], gen(H) {
        const T = H.n(2000, 8000, 2), I = SIG * T.v ** 4;
        return { tekst: `Het totale uitgezonden vermogen per m² (de oppervlakte onder de hele planckkromme) bereken je met <i>I</i> = σ<i>T</i>⁴. Zoek σ op in ${T7A}.<br>Een voorwerp heeft een temperatuur van ${T.t} K. Bereken het vermogen per m² dat het uitzendt.`, antw: I, dim: 'I', sig: 2, eenheid: 'MW m⁻²',
          uitleg: H.uitw([`<i>T</i> = ${T.t} K`, 'σ = 5,670·10⁻⁸ W m⁻² K⁻⁴'], '<i>I</i>', [`<i>I</i> = σ<i>T</i>⁴ = 5,670·10⁻⁸ × (${T.t})⁴ = ${H.f(I, 3)} W m⁻²`]) }; } },
    { id: 'g-procent', titel: 'Welk deel is zichtbaar licht? (opgave 21c)', steun: ['b-hokjes'], gen(H) {
        const T = H.kies([3000, 3500, 4000, 4500, 5000, 6000, 7000]), Pz = D.planckOpp(T, 400, 760), I = SIG * T ** 4, p = 100 * Pz / I, Pzr = Number(Pz.toPrecision(2));
        return { tekst: `Een voorwerp van ${T} K zendt in het zichtbare gebied ${sci(Pzr, 2)} W m⁻² uit (bepaald uit de planckkromme). Het totale vermogen per m² is <i>I</i> = σ<i>T</i>⁴; zoek σ op in ${T7A}.<br>Bereken hoeveel procent van het uitgezonden vermogen zichtbaar licht is.`, antw: 100 * Pzr / I, dim: 'pct', sig: 2, eenheid: '%',
          uitleg: H.uitw([`<i>T</i> = ${T} K`, `<i>P</i><sub>zichtbaar</sub> = ${sci(Pzr, 2)} W m⁻²`], 'percentage', [`<i>I</i> = σ<i>T</i>⁴ = 5,670·10⁻⁸ × ${T}⁴ = ${H.f(I, 3)} W m⁻²`, `${sci(Pzr, 2)} / ${H.f(I, 3)} × 100 % = ${H.f(100 * Pzr / I, 3)} %`]) }; } },
    { id: 'g-lamp', titel: 'Rendement van een gloeilamp (opgave 24)', steun: ['b-hokjes'], gen(H) {
        const T = H.kies([2500, 2700, 2900, 3100]), Pel = H.kies([10, 25, 40, 60]), Prad = 0.9 * Pel, f = Prad / (SIG * T ** 4);
        const P = planckFig(H, T, { factor: f, xmax: 2400, vul: [400, 760], ylab: e => `P/Δλ (${e}W nm⁻¹)` }), Pz = D.planckOpp(T, 400, 760) * f, r = 100 * Pz / Pel;
        return { tekst: `Het diagram toont hoeveel vermogen per nm (<i>P</i>/Δλ) een gloeilamp van ${Pel} W uitzendt. Het zichtbare gebied (400–760 nm) is gekleurd. Het rendement is de verhouding tussen het vermogen aan zichtbaar licht en het elektrisch vermogen.<br>Bepaal het rendement van de lamp.`, fig: P.svg, antw: r, dim: 'pct', sig: 2, eenheid: '%', marge: 0.1,
          uitleg: H.uitw([`<i>P</i><sub>el</sub> = ${Pel} W`, `één hokje: 40 nm × ${H.f(P.stap * P.u, 2)} W nm⁻¹ = ${H.f(P.hokje, 2)} W`], 'η', [`aantal hokjes in het gekleurde gebied ≈ ${H.f(Pz / P.hokje, 2)} → <i>P</i><sub>zichtbaar</sub> = ${H.f(Pz, 2)} W`, `η = ${H.f(Pz, 2)} / ${Pel} × 100 % = ${H.f(r, 2)} %`]) }; } },
    { id: 'g-koorts', titel: 'Meettijd van een koortsthermometer (opgave 20)', steun: ['b-wien-C'], gen(H) {
        const I = H.n(30, 45, 2), d = H.n(5.0, 12, 2), E = H.kies([0.50, 1.0, 1.5]), dl = 6000, A = Math.PI * (d.v / 200) ** 2, P = I.v * 1e-3 * dl * A, t = E / P;
        return { tekst: `Een koortsthermometer meet de straling van een rond gebied op het voorhoofd met een diameter van ${d.t} cm. Hij is gevoelig voor golflengtes van 8,0 tot 14 µm. Neem aan dat <i>I</i>/Δλ in dat hele gebied ${I.t} mW m⁻² nm⁻¹ is. De thermometer heeft ${H.f(E, 2)} J stralingsenergie nodig voor een meting.<br>Bereken hoe lang de meting minstens duurt.`, antw: t, dim: 't', sig: 2, eenheid: 's',
          uitleg: H.uitw([`<i>I</i>/Δλ = ${I.t}·10⁻³ W m⁻² nm⁻¹, Δλ = 14 − 8,0 = 6,0 µm = 6000 nm`, `<i>d</i> = ${H.f(d.v / 100, 2)} m, <i>E</i> = ${H.f(E, 2)} J`], '<i>t</i>', [`<i>I</i> = ${I.t}·10⁻³ × 6000 = ${H.f(I.v * 1e-3 * dl, 3)} W m⁻²`, `<i>A</i> = π<i>r</i>² = π × (${H.f(d.v / 200, 2)})² = ${H.f(A, 3)} m²`, `<i>P</i> = <i>I</i>·<i>A</i> = ${H.f(P, 3)} W`, `<i>t</i> = <i>E</i>/<i>P</i> = ${H.f(E, 2)} / ${H.f(P, 3)} = ${H.f(t, 3)} s`]) }; } }
    ]}
  ]
};
})();
