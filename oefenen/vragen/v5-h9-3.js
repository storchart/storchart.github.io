/* Individueel oefenen – VWO 5 · H9 Elektrische velden · §9.3 Elektrisch veld en spanning
   Bron: Polaris natuurkunde vwo 5, blz. 116–121. Opbouw en sjabloonformaat: zie v5-h8-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const E0 = 1.602e-19, FC = 8.99e9;
/* condensator met homogeen veld; d en U als tekst, optioneel een deeltje of slinger */
function svgCondensator(o) {
  o = o || {};
  let g = `<rect x="60" y="20" width="12" height="170" fill="#e8590c"/><rect x="248" y="20" width="12" height="170" fill="#adb5bd"/>`;
  for (let i = 0; i < 6; i++) { const y = 38 + i * 28; g += `<line x1="74" y1="${y}" x2="244" y2="${y}" stroke="#f08c00" stroke-width="1.3"/><path d="M${152},${y - 4} L${162},${y} L${152},${y + 4}" fill="#f08c00"/>`; g += `<text x="52" y="${y + 5}" font-size="13" text-anchor="end">+</text><text x="270" y="${y + 5}" font-size="13">−</text>` }
  if (o.d) g += `<line x1="72" y1="205" x2="248" y2="205" stroke="#333" marker-start="url(#pc)" marker-end="url(#pc)"/><text x="160" y="222" font-size="13" text-anchor="middle">${o.d}</text>`;
  if (o.U) g += `<text x="160" y="14" font-size="13" text-anchor="middle">${o.U}</text>`;
  if (o.deeltje) g += `<circle cx="110" cy="105" r="9" fill="#1c7ed6"/><text x="110" y="110" font-size="13" fill="#fff" text-anchor="middle">${o.deeltje}</text>`;
  if (o.slinger) { const a = o.slinger * Math.PI / 180, L = 120, x = 100 + L * Math.sin(a), y = 20 + L * Math.cos(a); g += `<line x1="100" y1="10" x2="100" y2="20" stroke="#333"/><line x1="100" y1="20" x2="${x}" y2="${y}" stroke="#333"/><line x1="100" y1="20" x2="100" y2="150" stroke="#adb5bd" stroke-dasharray="4 4"/><circle cx="${x}" cy="${y}" r="9" fill="#868e96"/><text x="${100 + 6}" y="70" font-size="12">${o.slinger}°</text>` }
  return `<svg viewBox="0 0 320 ${o.d ? 230 : 200}" width="320"><defs><marker id="pc" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 z"/></marker></defs>${g}</svg>`;
}
window.OEFENSETS['v5h9-3'] = {
  titel: '§9.3 Elektrisch veld en spanning',
  boek: 'Polaris vwo 5, §9.3 (blz. 116–117)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Veldlijnen, veldsterkte, spanning en de formules die erbij horen.',
    items: [
    { id: 't01', v: 'Wat is een <i>elektrisch veld</i>?', o: ['Het gebied rondom een lading waarin een elektrische kracht werkt op andere ladingen', 'De ruimte tussen twee platen', 'Een gebied zonder lading', 'De stroom die door een draad loopt'], a: 0, uitleg: 'Elektrisch veld = gebied rond een lading waarin een elektrische kracht op andere ladingen werkt.' },
    { id: 't02', v: 'Waar beginnen en eindigen elektrische veldlijnen?', o: ['Ze beginnen bij positieve en eindigen bij negatieve ladingen', 'Ze beginnen bij negatieve en eindigen bij positieve ladingen', 'Ze vormen gesloten lussen', 'Ze beginnen en eindigen bij de aarde'], a: 0, uitleg: 'Van plus naar min.' },
    { id: 't03', v: 'Onder welke hoek staan veldlijnen op het oppervlak van een geladen voorwerp?', o: ['Loodrecht (90°)', 'Evenwijdig (0°)', '45°', 'Dat hangt van de lading af'], a: 0, uitleg: 'Veldlijnen staan loodrecht op het oppervlak van geladen voorwerpen.' },
    { id: 't04', v: 'Hoe zie je aan veldlijnen waar het veld het sterkst is?', o: ['Waar de veldlijnen het dichtst bij elkaar lopen', 'Waar de veldlijnen het verst uit elkaar lopen', 'Waar de veldlijnen gekromd zijn', 'Waar de veldlijnen recht zijn'], a: 0, uitleg: 'Dichter op elkaar = sterker veld.' },
    { id: 't05', v: 'Waarom kunnen veldlijnen elkaar nooit snijden?', o: ['De elektrische kracht heeft in elk punt maar één richting', 'Veldlijnen stoten elkaar af', 'Er zijn nooit meer dan twee ladingen', 'Veldlijnen zijn altijd recht'], a: 0, fb: [null, 'Veldlijnen zijn een tekening, geen voorwerpen die krachten uitoefenen.', 'Ook bij meer ladingen snijden ze niet.', 'Veldlijnen kunnen gekromd zijn.'], uitleg: 'In een snijpunt zou de kracht twee richtingen hebben: onmogelijk.' },
    { id: 't06', v: 'Wat is de richting van de elektrische kracht in een punt van een veldlijn?', o: ['De richting van de raaklijn aan de veldlijn', 'Loodrecht op de veldlijn', 'Altijd naar de dichtstbijzijnde lading', 'Altijd horizontaal'], a: 0, uitleg: 'De kracht (op een positieve lading) wijst langs de raaklijn.' },
    { id: 't07', v: 'Hoe noem je het elektrische veld van één puntlading?', o: ['Radiaal veld', 'Homogeen veld', 'Magnetisch veld', 'Gravitatieveld'], a: 0, uitleg: 'Radiaal: de veldlijnen lopen recht naar of van de lading.' },
    { id: 't08', v: 'Wat geldt voor een <i>homogeen</i> elektrisch veld?', o: ['Evenwijdige veldlijnen op gelijke afstand: overal even sterk en dezelfde richting', 'Veldlijnen vanuit één punt naar alle kanten', 'De veldsterkte neemt af met de afstand', 'Er zijn geen veldlijnen'], a: 0, uitleg: 'Homogeen = overal even groot en even gericht, bijvoorbeeld tussen de platen van een condensator.' },
    { id: 't09', v: 'Wat is een condensator?', o: ['Twee metalen platen, gescheiden door een isolerende stof', 'Een spoel met een ijzeren kern', 'Een geladen bol op een isolerende voet', 'Een weerstand die warm wordt'], a: 0, uitleg: 'Twee platen met een isolator (bijv. lucht) ertussen; de ene plaat aan de plus, de andere aan de min.' },
    { id: 't10', v: 'Hoe is de elektrische veldsterkte gedefinieerd?', o: ['<i>E</i> = <i>F</i><sub>el</sub>/<i>q</i>', '<i>E</i> = <i>q</i>/<i>F</i><sub>el</sub>', '<i>E</i> = <i>F</i><sub>el</sub>·<i>q</i>', '<i>E</i> = <i>qU</i>'], a: 0, uitleg: 'Veldsterkte = kracht per coulomb: <i>E</i> = <i>F</i><sub>el</sub>/<i>q</i>, dus <i>F</i><sub>el</sub> = <i>qE</i>.' },
    { id: 't11', v: 'Wat is de eenheid van elektrische veldsterkte?', o: ['N C⁻¹', 'N m² C⁻²', 'C N⁻¹', 'J C⁻¹'], a: 0, fb: [null, 'Dat is de eenheid van <i>f</i>.', 'Precies omgekeerd.', 'J C⁻¹ = V is de eenheid van spanning.'], uitleg: 'Newton per coulomb: N C⁻¹ (= V m⁻¹).' },
    { id: 't12', v: 'Wat is de richting van de veldsterkte <i>E</i>?', o: ['De richting van de kracht op een positieve lading', 'De richting van de kracht op een negatieve lading', 'Loodrecht op de veldlijnen', 'Altijd naar de negatieve lading toe gekeerd van de beweging'], a: 0, uitleg: 'De veldsterkte wijst zoals de kracht op een positieve lading.' },
    { id: 't13', v: 'Een negatieve lading bevindt zich in een veld dat van links naar rechts loopt. Welke kant op werkt de kracht?', o: ['Naar links', 'Naar rechts', 'Omhoog', 'Er werkt geen kracht'], a: 0, uitleg: 'Op een negatieve lading werkt de kracht tegen de veldlijnen in.' },
    { id: 't14', v: 'Wat is spanning?', o: ['De hoeveelheid elektrische energie die per coulomb lading wordt omgezet', 'De hoeveelheid lading per seconde', 'De kracht per coulomb', 'De energie per seconde'], a: 0, fb: [null, 'Dat is stroomsterkte.', 'Dat is veldsterkte.', 'Dat is vermogen.'], uitleg: '<i>U</i> = ΔE<sub>el</sub>/<i>q</i>.' },
    { id: 't15', v: 'Welke formule geeft de afname van elektrische energie van een lading die een spanning doorloopt?', o: ['ΔE<sub>el</sub> = <i>qU</i>', 'ΔE<sub>el</sub> = <i>q</i>/<i>U</i>', 'ΔE<sub>el</sub> = <i>qE</i>', 'ΔE<sub>el</sub> = <i>UI</i>'], a: 0, uitleg: 'ΔE<sub>el</sub> = <i>qU</i>: lading (C) × spanning (V) = energie (J).' },
    { id: 't16', v: 'Waaraan is 1 V gelijk?', o: ['1 J C⁻¹', '1 C J⁻¹', '1 N C⁻¹', '1 J s⁻¹'], a: 0, fb: [null, 'Omgekeerd.', 'Dat is de eenheid van veldsterkte.', 'Dat is een watt.'], uitleg: 'Volt = joule per coulomb.' },
    { id: 't17', v: 'Een positieve lading versnelt tussen de platen van een condensator van de positieve naar de negatieve plaat. Welke energieomzetting vindt plaats?', o: ['Elektrische energie → kinetische energie', 'Kinetische energie → elektrische energie', 'Elektrische energie → warmte', 'Chemische energie → kinetische energie'], a: 0, uitleg: 'De elektrische energie van de lading neemt af, de kinetische energie neemt toe.' },
    { id: 't18', v: 'Welke formule geeft de veldsterkte tussen de platen van een condensator (opdracht 31)?', o: ['<i>E</i> = <i>U</i>/<i>d</i>', '<i>E</i> = <i>Ud</i>', '<i>E</i> = <i>d</i>/<i>U</i>', '<i>E</i> = <i>qU</i>/<i>d</i>²'], a: 0, uitleg: '<i>E</i> = <i>U</i>/<i>d</i>: spanning gedeeld door plaatafstand.' },
    { id: 't19', v: 'Waaraan is 1 N C⁻¹ gelijk?', o: ['1 V m⁻¹', '1 V m', '1 J m⁻¹', '1 C V⁻¹'], a: 0, uitleg: 'N C⁻¹ = J m⁻¹ C⁻¹ = (J C⁻¹) m⁻¹ = V m⁻¹.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: '<i>F</i> = <i>qE</i>, ΔE = <i>qU</i> en <i>E</i> = <i>U</i>/<i>d</i>, met omrekenen van µC, nC, kV en mm.',
    templates: [
    { id: 'b-Fel', titel: '<i>F</i><sub>el</sub> = <i>qE</i>', gen(H) {
        const q = H.n(0.10, 5.0, 2), E = H.n(1.0, 9.0, 2), ex = H.kies([3, 4, 5]); const Ev = E.v * 10 ** ex, F = q.v * 1e-6 * Ev, sig = 2;
        return { tekst: `Een deeltje met een lading van ${q.t} µC bevindt zich in een elektrisch veld met een veldsterkte van ${E.t}·10${({ 3: '³', 4: '⁴', 5: '⁵' })[ex]} N C⁻¹.<br>Bereken de elektrische kracht op het deeltje.`, antw: F, dim: 'F', sig, eenheid: F < 0.1 ? 'mN' : 'N',
          uitleg: H.uitw([`<i>q</i> = ${q.t} µC = ${H.f(q.v * 1e-6, 2)} C`, `<i>E</i> = ${H.f(Ev, 2)} N C⁻¹`], '<i>F</i><sub>el</sub>', [`<i>F</i><sub>el</sub> = <i>qE</i> = ${H.f(q.v * 1e-6, 2)} × ${H.f(Ev, 2)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'b-E', titel: '<i>E</i> = <i>F</i><sub>el</sub>/<i>q</i>', gen(H) {
        const q = H.n(1.0, 9.0, 2), F = H.n(1.0, 50, 2); const E = F.v * 1e-6 / (q.v * 1e-9), sig = 2;
        return { tekst: `In punt P werkt een elektrische kracht van ${F.t} µN op een klein bolletje met een lading van ${q.t} nC.<br>Bereken de elektrische veldsterkte in punt P.`, antw: E, dim: 'Ev', sig, eenheid: E >= 1e4 ? 'kN C⁻¹' : 'N C⁻¹',
          uitleg: H.uitw([`<i>F</i> = ${F.t} µN = ${H.f(F.v * 1e-6, 2)} N`, `<i>q</i> = ${q.t} nC = ${H.f(q.v * 1e-9, 2)} C`], '<i>E</i>', [`<i>E</i> = <i>F</i>/<i>q</i> = ${H.f(F.v * 1e-6, 2)} / ${H.f(q.v * 1e-9, 2)} = ${H.f(E, 3)} N C⁻¹`]) }; } },
    { id: 'b-dE', titel: 'ΔE<sub>el</sub> = <i>qU</i>', gen(H) {
        const q = H.n(10, 90, 2), U = H.n(100, 900, 2); const E = q.v * 1e-9 * U.v, sig = 2;
        return { tekst: `Een deeltje met een lading van ${q.t} nC versnelt van de positieve naar de negatieve plaat van een condensator. De spanning over de platen is ${U.t} V.<br>Bereken hoeveel elektrische energie er wordt omgezet.`, antw: E, dim: 'E', sig, eenheid: 'mJ',
          uitleg: H.uitw([`<i>q</i> = ${q.t} nC = ${H.f(q.v * 1e-9, 2)} C`, `<i>U</i> = ${U.t} V`], 'ΔE<sub>el</sub>', [`ΔE<sub>el</sub> = <i>qU</i> = ${H.f(q.v * 1e-9, 2)} × ${U.t} = ${H.f(E, 3)} J`]) }; } },
    { id: 'b-U', titel: '<i>U</i> = ΔE<sub>el</sub>/<i>q</i>', gen(H) {
        const q = H.n(1.0, 9.0, 2), E = H.n(1.0, 9.0, 2); const U = E.v * 1e-3 / (q.v * 1e-6), sig = 2;
        return { tekst: `Een lading van ${q.t} µC doorloopt een spanning. Daarbij wordt ${E.t} mJ elektrische energie omgezet in kinetische energie.<br>Bereken de spanning.`, antw: U, dim: 'U', sig, eenheid: U >= 1000 ? 'kV' : 'V',
          uitleg: H.uitw([`<i>q</i> = ${H.f(q.v * 1e-6, 2)} C`, `ΔE = ${H.f(E.v * 1e-3, 2)} J`], '<i>U</i>', [`<i>U</i> = ΔE/<i>q</i> = ${H.f(E.v * 1e-3, 2)} / ${H.f(q.v * 1e-6, 2)} = ${H.f(U, 3)} V`]) }; } },
    { id: 'b-Ud', titel: '<i>E</i> = <i>U</i>/<i>d</i>', gen(H) {
        const o = H.kies([{ U: [100, 900], Ue: 'V', Uf: 1, d: [0.50, 3.0], de: 'cm', df: 0.01 }, { U: [5.0, 40], Ue: 'kV', Uf: 1e3, d: [0.50, 2.0], de: 'mm', df: 1e-3 }]);
        const U = H.n(o.U[0], o.U[1], 2), d = H.n(o.d[0], o.d[1], 2); const E = U.v * o.Uf / (d.v * o.df), sig = 2;
        return { tekst: `Over de platen van een condensator staat een spanning van ${U.t} ${o.Ue}. De platen staan ${d.t} ${o.de} uit elkaar.<br>Bereken de elektrische veldsterkte tussen de platen.`, fig: svgCondensator({ d: `${d.t} ${o.de}`, U: `${U.t} ${o.Ue}` }), antw: E, dim: 'Ev', sig, eenheid: E >= 1e6 ? 'MV m⁻¹' : E >= 1e3 ? 'kN C⁻¹' : 'N C⁻¹',
          uitleg: H.uitw([`<i>U</i> = ${H.f(U.v * o.Uf, 2)} V`, `<i>d</i> = ${H.f(d.v * o.df, 2)} m`], '<i>E</i>', [`<i>E</i> = <i>U</i>/<i>d</i> = ${H.f(U.v * o.Uf, 2)} / ${H.f(d.v * o.df, 2)} = ${H.f(E, 3)} V m⁻¹ (= N C⁻¹)`]) }; } },
    { id: 'b-doorslag', titel: '<i>U</i> = <i>E</i>·<i>d</i>', gen(H) {
        const o = H.kies([{ t: 'Een onweerswolk hangt op {d} km hoogte. De doorslagveldsterkte van lucht is 3,0 MV m⁻¹.<br>Bereken de spanning die nodig is voor een rechtstreekse blikseminslag.', d: [0.50, 3.0], df: 1e3, E: 3.0e6, eh: 'MV' }, { t: 'De elektroden van een bougie staan {d} mm uit elkaar. Voor een vonk is een veldsterkte van 3,0 MV m⁻¹ nodig.<br>Bereken de spanning die minimaal over de bougie moet staan.', d: [0.50, 1.5], df: 1e-3, E: 3.0e6, eh: 'kV' }]);
        const d = H.n(o.d[0], o.d[1], 2); const U = o.E * d.v * o.df, sig = 2;
        return { tekst: o.t.replace('{d}', d.t), antw: U, dim: 'U', sig, eenheid: o.eh,
          uitleg: H.uitw([`<i>E</i> = 3,0·10⁶ V m⁻¹`, `<i>d</i> = ${H.f(d.v * o.df, 2)} m`], '<i>U</i>', [`<i>E</i> = <i>U</i>/<i>d</i> → <i>U</i> = <i>Ed</i> = 3,0·10⁶ × ${H.f(d.v * o.df, 2)} = ${H.f(U, 3)} V`]) }; } },
    { id: 'b-Epunt', titel: 'Veldsterkte van een puntlading', gen(H) {
        const Q = H.n(1.0, 9.0, 2), r = H.n(2.0, 20, 2); const E = FC * Q.v * 1e-9 / (r.v / 100) ** 2, sig = 2;
        return { tekst: `Een puntlading van ${Q.t} nC zit in lucht. Voor de veldsterkte op afstand <i>r</i> van een puntlading geldt <i>E</i> = <i>f</i>·<i>Q</i>/<i>r</i>² (<i>f</i> = 8,99·10⁹ N m² C⁻²).<br>Bereken de veldsterkte op ${r.t} cm van de lading.`, antw: E, dim: 'Ev', sig, eenheid: E >= 1e4 ? 'kN C⁻¹' : 'N C⁻¹',
          uitleg: H.uitw([`<i>Q</i> = ${H.f(Q.v * 1e-9, 2)} C`, `<i>r</i> = ${H.f(r.v / 100, 2)} m`], '<i>E</i>', [`<i>E</i> = 8,99·10⁹ × ${H.f(Q.v * 1e-9, 2)} / ${H.f(r.v / 100, 2)}² = ${H.f(E, 3)} N C⁻¹`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Veldlijnen, veldsterkte en spanning: kies het antwoord én de reden.',
    items: [
    { id: 'u01', type: 'twee', v: 'Precies in het midden tussen twee negatieve puntladingen is de veldsterkte nul.<br><b>Wat weet je dan van de grootte van de ladingen?</b>', o1: ['Ze zijn even groot', 'De ene is twee keer zo groot', 'Daar kun je niets over zeggen'], a1: 0,
      o2: ['De velden zijn daar even sterk en tegengesteld, en de afstanden zijn gelijk', 'Bij negatieve ladingen is het veld in het midden altijd nul', 'Veldlijnen kunnen elkaar niet snijden', 'Negatieve ladingen hebben geen veld'], a2: 0,
      fb2: [null, 'Alleen als ze even groot zijn.', 'Dat verklaart niet waarom het veld nul is.', 'Ook negatieve ladingen hebben een veld.'], uitleg: '<i>E</i> = <i>fQ</i>/<i>r</i>²: gelijke <i>r</i> en gelijke <i>E</i> → gelijke <i>Q</i>.' },
    { id: 'u02', type: 'twee', v: 'Een condensator blijft aangesloten op dezelfde spanningsbron. Je schuift de platen verder uit elkaar.<br><b>Wat gebeurt er met de veldsterkte tussen de platen?</b>', o1: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk'], a1: 0,
      o2: ['<i>E</i> = <i>U</i>/<i>d</i> met <i>U</i> gelijk en <i>d</i> groter', 'Er past meer veld tussen de platen', 'De lading op de platen blijft gelijk', 'Het veld is homogeen, dus het verandert niet'], a2: 0,
      fb2: [null, 'Meer ruimte betekent niet meer veldsterkte.', 'Met de bron aangesloten blijft <i>U</i> gelijk, niet <i>Q</i>.', 'Homogeen betekent: overal tussen de platen even sterk, niet: altijd even sterk.'], uitleg: '<i>U</i> constant, <i>d</i> groter → <i>E</i> = <i>U</i>/<i>d</i> kleiner.' },
    { id: 'u03', type: 'twee', v: 'Je wilt de veldsterkte tussen de platen van een condensator bepalen.<br><b>Welke formule gebruik je het makkelijkst?</b>', o1: ['<i>E</i> = <i>U</i>/<i>d</i>', '<i>E</i> = <i>F</i><sub>el</sub>/<i>q</i>'], a1: 0,
      o2: ['Spanning en plaatafstand kun je eenvoudig meten', 'Kracht en lading kun je eenvoudig meten', 'Deze formule geldt alleen hier', 'Deze formule geeft een andere eenheid'], a2: 0,
      fb2: [null, 'Een kleine kracht op een kleine lading meten is lastig.', 'Beide formules gelden in een condensator.', 'N C⁻¹ = V m⁻¹: dezelfde eenheid.'], uitleg: '<i>U</i> lees je af op de bron, <i>d</i> meet je met een liniaal.' },
    { id: 'u04', v: 'De onderkant van een onweerswolk is negatief, de aarde eronder positief. Welke richting heeft het elektrische veld tussen wolk en aarde?', o: ['Omhoog, van de aarde naar de wolk', 'Omlaag, van de wolk naar de aarde', 'Horizontaal', 'Er is geen veld'], a: 0, fb: [null, 'Veldlijnen lopen van plus naar min.', 'Wolk en aarde liggen boven elkaar.', 'Er is lading, dus een veld.'], uitleg: 'Van plus (aarde) naar min (wolk): omhoog.' },
    { id: 'u05', type: 'twee', v: 'Je sluit een condensator aan op een spanningsbron. Er loopt even een laadstroom, en dan stopt hij.<br><b>Waarom stopt de stroom?</b>', o1: ['De condensator is opgeladen', 'De bron is leeg', 'De draden worden warm'], a1: 0,
      o2: ['De spanning over de platen is even groot geworden als de bronspanning', 'Er kan geen lading meer door de lucht tussen de platen', 'De platen zijn ongeladen', 'De weerstand van de draden wordt oneindig groot'], a2: 0,
      fb2: [null, 'Er gaat nooit lading door de isolator; daar stopt de stroom niet door.', 'Juist geladen.', 'De draden veranderen niet.'], uitleg: 'Als <i>U</i><sub>condensator</sub> = <i>U</i><sub>bron</sub> is er geen spanningsverschil meer dat lading verplaatst.' },
    { id: 'u06', type: 'twee', v: 'Een geladen deeltje versnelt vanaf de positieve plaat van een condensator naar de negatieve plaat (spanning <i>U</i>).<br><b>Hoeveel elektrische energie heeft het omgezet als het halverwege is?</b>', o1: ['½<i>qU</i>', '<i>qU</i>', '¼<i>qU</i>'], a1: 0,
      o2: ['In een homogeen veld is de kracht constant, dus de arbeid evenredig met de afgelegde afstand', 'De energie wordt pas aan het eind omgezet', 'De snelheid is halverwege de helft', 'De kracht neemt af met de afstand'], a2: 0,
      fb2: [null, 'De omzetting gebeurt onderweg, voortdurend.', 'Halve energie is niet halve snelheid.', 'In een homogeen veld is de kracht overal gelijk.'], uitleg: '<i>W</i> = <i>F</i>·<i>s</i> met <i>F</i> constant: halve afstand → halve arbeid.' },
    { id: 'u07', type: 'twee', v: 'Je meet de kracht in punt P met een klein geladen bolletje.<br><b>Waarom moet het bolletje een kleine lading hebben?</b>', o1: ['Om het veld zo min mogelijk te verstoren', 'Om de kracht zo groot mogelijk te maken'], a1: 0,
      o2: ['Een grote lading zou door influentie de lading op de andere voorwerpen verschuiven', 'Een kleine lading geeft een grotere veldsterkte', 'Grote ladingen ondervinden geen kracht', 'Dat is alleen voor de veiligheid'], a2: 0,
      fb2: [null, 'De veldsterkte hangt niet van de testlading af.', 'Grote ladingen ondervinden juist grote krachten.', 'Het gaat om de meting.'], uitleg: 'De testlading mag het veld dat je wilt meten niet veranderen.' },
    { id: 'u08', type: 'twee', v: 'In een elektrisch veld vervang je een testlading door een twee keer zo grote lading.<br><b>Wat gebeurt er met de veldsterkte in dat punt?</b>', o1: ['Die blijft gelijk', 'Die wordt 2× zo groot', 'Die wordt 2× zo klein'], a1: 0,
      o2: ['De kracht wordt 2× zo groot, dus <i>F</i>/<i>q</i> blijft gelijk', '<i>E</i> = <i>F</i>/<i>q</i>: <i>q</i> groter dus <i>E</i> kleiner', 'Meer lading geeft een sterker veld', 'De kracht blijft gelijk'], a2: 0,
      fb2: [null, 'De kracht verandert mee.', 'De testlading maakt het veld niet (merkbaar) sterker.', '<i>F</i> = <i>qE</i>: de kracht verdubbelt.'], uitleg: 'Veldsterkte is een eigenschap van het veld: <i>F</i> en <i>q</i> veranderen in dezelfde verhouding.' },
    { id: 'u09', type: 'twee', v: 'Bij een hoge toren is het elektrische veld rond de spits veel sterker dan elders.<br><b>Waarom?</b>', o1: ['De veldlijnen komen bij de spits samen', 'De spits is negatief geladen'], a1: 0,
      o2: ['Veldlijnen staan loodrecht op het oppervlak en komen bij een punt dicht bij elkaar', 'De spits is het verst van de wolk', 'Een spits is een isolator', 'Het veld is homogeen'], a2: 0,
      fb2: [null, 'De spits is juist het dichtst bij de wolk.', 'Torens hebben vaak een geleidende bliksemafleider.', 'Rond een spits is het veld juist niet homogeen.'], uitleg: 'Dichte veldlijnen = sterk veld: daar ioniseert de lucht het eerst.' },
    { id: 'u10', type: 'twee', v: 'Bij de proef van Millikan zweeft een <b>positief</b> geladen oliedruppel tussen twee horizontale platen.<br><b>Welke plaat is met de positieve pool verbonden?</b>', o1: ['De onderste', 'De bovenste'], a1: 0,
      o2: ['De elektrische kracht op de druppel moet omhoog wijzen; dan loopt het veld van onder naar boven', 'De zwaartekracht wijst omlaag, dus het veld ook', 'Positieve ladingen gaan altijd naar boven', 'Het maakt niet uit'], a2: 0,
      fb2: [null, 'Dan zou de kracht omlaag wijzen en de druppel sneller vallen.', 'Dat hangt af van het veld.', 'Het maakt wel uit: anders valt de druppel.'], uitleg: '<i>F</i><sub>el</sub> omhoog = <i>F</i><sub>z</sub>. Op een positieve lading wijst de kracht met het veld mee: van + (onder) naar − (boven).' },
    { id: 'u11', type: 'twee', v: 'In een bougie staat 30 kV over een spleet van 1,0 mm. Lucht- en benzinemoleculen worden daardoor geïoniseerd.<br><b>Gaat er daardoor een stroom lopen?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Er ontstaan vrije geladen deeltjes die door het veld naar de elektroden bewegen', 'Lucht is altijd een geleider', 'Er gaat geen stroom door lucht', 'De moleculen worden zwaarder'], a2: 0,
      fb2: [null, 'Normale lucht is juist een isolator.', 'Geïoniseerde lucht geleidt wel.', 'Het gaat om lading, niet om massa.'], uitleg: 'Ionen en vrije elektronen bewegen in het veld: er loopt stroom (een vonk).' },
    { id: 'u12', v: 'Je ziet een veldlijnenpatroon van twee tegengestelde ladingen dat precies symmetrisch is. Wat kun je concluderen?', o: ['De ladingen zijn even groot', 'De positieve lading is groter', 'De negatieve lading is groter', 'De ladingen zijn ongeladen'], a: 0, fb: [null, 'Dan zouden er meer veldlijnen bij de positieve lading vertrekken.', 'Dan zouden er meer veldlijnen bij de negatieve lading aankomen.', 'Zonder lading geen veldlijnen.'], uitleg: 'Evenveel veldlijnen vertrekken als aankomen: even grote ladingen.' },
    { id: 'u13', v: 'Een elektron bevindt zich stil tussen de platen van een condensator. Wat gebeurt er?', o: ['Het versnelt naar de positieve plaat', 'Het versnelt naar de negatieve plaat', 'Het blijft stil', 'Het beweegt met constante snelheid naar de negatieve plaat'], a: 0, fb: [null, 'Een negatieve lading wordt door de negatieve plaat afgestoten.', 'Er werkt een kracht, dus het versnelt.', 'De kracht is niet nul, dus de snelheid verandert.'], uitleg: 'Op een elektron werkt de kracht tegen het veld in: naar de positieve plaat, met constante versnelling.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Versnelling in een veld, energie, bliksem, Millikan en een diagram.',
    templates: [
    { id: 'g-a', titel: 'Versnelling in een veld (voorbeeld 4)', steun: ['b-Fel'], gen(H) {
        const E = H.n(1.0, 9.0, 2), m = H.n(0.10, 0.90, 2), q = H.n(0.10, 0.90, 2); const Ev = E.v * 1e4, a = q.v * 1e-6 * Ev / (m.v * 1e-6), sig = 2;
        return { tekst: `Tussen de platen van een condensator heerst een veldsterkte van ${E.t}·10⁴ N C⁻¹. Een stofdeeltje (<i>m</i> = ${m.t} mg) neemt ${q.t} µC lading op van de positieve plaat en beweegt eenparig versneld naar de negatieve plaat. Zwaartekracht en weerstand zijn te verwaarlozen.<br>Bereken de versnelling van het deeltje.`, antw: a, dim: 'a', sig, eenheid: 'm s⁻²',
          uitleg: H.uitw([`<i>E</i> = ${H.f(Ev, 2)} N C⁻¹`, `<i>m</i> = ${m.t} mg = ${H.f(m.v * 1e-6, 2)} kg`, `<i>q</i> = ${H.f(q.v * 1e-6, 2)} C`], '<i>a</i>', [`<i>F</i><sub>el</sub> = <i>qE</i> = ${H.f(q.v * 1e-6, 2)} × ${H.f(Ev, 2)} = ${H.f(q.v * 1e-6 * Ev, 3)} N`, `<i>a</i> = <i>F</i>/<i>m</i> = ${H.f(q.v * 1e-6 * Ev, 3)} / ${H.f(m.v * 1e-6, 2)} = ${H.f(a, 3)} m s⁻²`]) }; } },
    { id: 'g-a-Ud', titel: 'Versnelling met <i>E</i> = <i>U</i>/<i>d</i>', steun: ['b-Ud', 'b-Fel'], gen(H) {
        const U = H.n(100, 500, 2), d = H.n(1.0, 3.0, 2), q = H.n(1.0, 5.0, 2), m = H.n(0.50, 3.0, 2); const E = U.v / (d.v / 100), F = q.v * 1e-6 * E, a = F / (m.v * 1e-6), sig = 2;
        return { tekst: `Een condensator met een plaatafstand van ${d.t} cm is aangesloten op ${U.t} V. Tussen de platen bevindt zich een deeltje met een lading van ${q.t} µC en een massa van ${m.t} mg. Verwaarloos de zwaartekracht.<br>Bereken de versnelling van het deeltje.`, fig: svgCondensator({ d: `${d.t} cm`, U: `${U.t} V`, deeltje: '+' }), antw: a, dim: 'a', sig, eenheid: 'm s⁻²',
          uitleg: H.uitw([`<i>U</i> = ${U.t} V, <i>d</i> = ${H.f(d.v / 100, 2)} m`, `<i>q</i> = ${H.f(q.v * 1e-6, 2)} C, <i>m</i> = ${H.f(m.v * 1e-6, 2)} kg`], '<i>a</i>', [`<i>E</i> = <i>U</i>/<i>d</i> = ${H.f(E, 3)} V m⁻¹`, `<i>F</i> = <i>qE</i> = ${H.f(F, 3)} N`, `<i>a</i> = <i>F</i>/<i>m</i> = ${H.f(a, 3)} m s⁻²`]) }; } },
    { id: 'g-deel', titel: 'Energie na een deel van de plaatafstand', steun: ['b-dE'], gen(H) {
        const U = H.n(100, 400, 2), q = H.n(10, 90, 2), [deel, tdeel] = H.kies([[0.5, 'halverwege'], [0.25, 'op een kwart van de afstand'], [0.75, 'op driekwart van de afstand']]); const E = deel * q.v * 1e-9 * U.v, sig = 2;
        return { tekst: `Een condensator is aangesloten op ${U.t} V. Een deeltje met een lading van ${q.t} nC versnelt vanaf de positieve plaat naar de negatieve plaat.<br>Bereken de elektrische energie die het deeltje heeft omgezet als het ${tdeel} is.`, antw: E, dim: 'E', sig, eenheid: 'µJ',
          uitleg: H.uitw([`<i>U</i> = ${U.t} V`, `<i>q</i> = ${H.f(q.v * 1e-9, 2)} C`], 'ΔE<sub>el</sub>', ['Homogeen veld: de doorlopen spanning is evenredig met de afgelegde afstand.', `<i>U</i><sub>deel</sub> = ${H.f(deel, 2)} × ${U.t} = ${H.f(deel * U.v, 3)} V`, `ΔE = <i>qU</i> = ${H.f(q.v * 1e-9, 2)} × ${H.f(deel * U.v, 3)} = ${H.f(E, 3)} J`]) }; } },
    { id: 'g-bliksem', titel: 'Energie van een blikseminslag', steun: ['b-dE'], gen(H) {
        const I = H.n(5.0, 40, 2), t = H.n(50, 500, 2), U = H.n(5.0, 60, 2); const Q = I.v * 1e3 * t.v * 1e-6, E = Q * U.v * 1e6, sig = 2;
        return { tekst: `Bij een blikseminslag loopt er gedurende ${t.t} µs een stroom van ${I.t} kA tussen een onweerswolk en de aarde. De spanning tussen wolk en aarde is ${U.t} MV.<br>Bereken hoeveel energie er bij de blikseminslag wordt overgedragen.`, antw: E, dim: 'E', sig, eenheid: E >= 1e9 ? 'GJ' : 'MJ',
          uitleg: H.uitw([`<i>I</i> = ${H.f(I.v * 1e3, 2)} A, <i>t</i> = ${H.f(t.v * 1e-6, 2)} s`, `<i>U</i> = ${H.f(U.v * 1e6, 2)} V`], 'ΔE', [`<i>Q</i> = <i>It</i> = ${H.f(I.v * 1e3, 2)} × ${H.f(t.v * 1e-6, 2)} = ${H.f(Q, 3)} C`, `ΔE = <i>qU</i> = ${H.f(Q, 3)} × ${H.f(U.v * 1e6, 2)} = ${H.f(E, 3)} J`]) }; } },
    { id: 'g-millikan', titel: 'Zwevende oliedruppel (Millikan)', steun: ['b-Ud', 'b-E'], gen(H) {
        const r = H.n(0.80, 2.0, 2), d = H.n(4.0, 8.0, 2), n = H.int(2, 9); const rho = 920, m = rho * 4 / 3 * Math.PI * (r.v * 1e-6) ** 3, Ureal = m * 9.81 * d.v * 1e-3 / (n * E0);
        const U = H.n(Ureal, Ureal, 3); const nn = m * 9.81 * d.v * 1e-3 / (U.v * E0), sig = 1;
        return { tekst: `Een oliedruppel (dichtheid 920 kg m⁻³) met een straal van ${r.t} µm zweeft tussen twee horizontale condensatorplaten die ${d.t} mm uit elkaar staan. De spanning over de platen is ${U.t} V.<br>Bereken hoeveel elementaire ladingen de druppel heeft.`, antw: nn, dim: '-', sig,
          uitleg: H.uitw([`<i>r</i> = ${H.f(r.v * 1e-6, 2)} m, ρ = 920 kg m⁻³`, `<i>d</i> = ${H.f(d.v * 1e-3, 2)} m, <i>U</i> = ${U.t} V`], 'aantal elementaire ladingen', [`<i>m</i> = ρ·⁴⁄₃π<i>r</i>³ = ${H.f(m, 3)} kg`, `Zweven: <i>qE</i> = <i>mg</i> met <i>E</i> = <i>U</i>/<i>d</i> = ${H.f(U.v / (d.v * 1e-3), 3)} V m⁻¹`, `<i>q</i> = <i>mg</i>/<i>E</i> = ${H.f(m * 9.81 / (U.v / (d.v * 1e-3)), 3)} C`, `<i>n</i> = <i>q</i>/<i>e</i> = ${H.f(nn, 3)} ≈ ${Math.round(nn)}`]) }; } },
    { id: 'g-slinger', titel: 'Bolletje uit het lood in een condensator', steun: ['b-Fel'], gen(H) {
        const U = H.n(100, 300, 2), d = H.n(4.0, 10, 2), q = H.n(0.10, 0.50, 2), a = H.kies([10, 12, 15, 18, 20]);
        const E = U.v / (d.v / 100), F = q.v * 1e-6 * E, m = F / (9.81 * Math.tan(a * Math.PI / 180)), sig = 2;
        return { tekst: `Een geladen aluminium bolletje hangt aan een kunststof draadje tussen de platen van een condensator. De platen staan ${d.t} cm uit elkaar; de spanning is ${U.t} V. Het bolletje heeft een lading van ${q.t} µC en het draadje maakt een hoek van ${a}° met de verticaal.<br>Bereken de massa van het bolletje.`, fig: svgCondensator({ U: `${U.t} V`, slinger: a }), antw: m, dim: 'm', sig, eenheid: 'g',
          uitleg: H.uitw([`<i>U</i> = ${U.t} V, <i>d</i> = ${H.f(d.v / 100, 2)} m`, `<i>q</i> = ${H.f(q.v * 1e-6, 2)} C, hoek ${a}°`], '<i>m</i>', [`<i>E</i> = <i>U</i>/<i>d</i> = ${H.f(E, 3)} V m⁻¹`, `<i>F</i><sub>el</sub> = <i>qE</i> = ${H.f(F, 3)} N`, `Evenwicht: tan ${a}° = <i>F</i><sub>el</sub>/<i>F</i><sub>z</sub> → <i>F</i><sub>z</sub> = ${H.f(F / Math.tan(a * Math.PI / 180), 3)} N`, `<i>m</i> = <i>F</i><sub>z</sub>/<i>g</i> = ${H.f(m, 3)} kg`]) }; } },
    { id: 'g-diagram', titel: '(<i>F</i>,<i>q</i>)-diagram: veldsterkte', steun: ['b-E'], gen(H) {
        const E = H.kies([2.0, 2.5, 3.0, 4.0, 5.0, 6.0]); const pts = [[0, 0], [10, E * 10]];
        const fig = H.svgGrafiek({ x: { max: 10, stap: 0.5, lab: 'q (nC)', elke: 2 }, y: { max: 60, stap: 2.5, lab: 'F (µN)', elke: 4 }, lijnen: [pts], punten: [[2, E * 2], [4, E * 4], [6, E * 6], [8, E * 8]] });
        return { tekst: 'In een punt van een elektrisch veld is de kracht op verschillende kleine ladingen gemeten. Het (<i>F</i>,<i>q</i>)-diagram toont de resultaten.<br>Bepaal de elektrische veldsterkte in dat punt.', fig, antw: E * 1e-6 / 1e-9, dim: 'Ev', sig: 2, eenheid: 'kN C⁻¹', marge: 0.04,
          uitleg: H.uitw(['(<i>F</i>,<i>q</i>)-diagram: rechte lijn door de oorsprong'], '<i>E</i>', ['<i>E</i> = <i>F</i>/<i>q</i> = steilheid van de lijn', `Bijv. bij <i>q</i> = 8,0 nC is <i>F</i> = ${H.f(E * 8, 2)} µN`, `<i>E</i> = ${H.f(E * 8e-6, 2)} / 8,0·10⁻⁹ = ${H.f(E * 1e3, 2)} N C⁻¹`]) }; } },
    { id: 'g-twee', titel: 'Veldsterkte tussen twee ladingen', steun: ['b-Epunt'], gen(H) {
        const d = H.kies([10, 12, 16, 20]), Q1 = H.n(2.0, 9.0, 2), Q2 = H.n(2.0, 9.0, 2), tegen = H.kies([true, false]), x = d / 2;
        const E1 = FC * Q1.v * 1e-9 / (x / 100) ** 2, E2 = FC * Q2.v * 1e-9 / (x / 100) ** 2, E = tegen ? E1 + E2 : Math.abs(E1 - E2), sig = 2; if (E < 0.15 * E1) return this.gen(H);
        return { tekst: `Twee puntladingen liggen ${d} cm uit elkaar: +${Q1.t} nC en ${tegen ? '−' : '+'}${Q2.t} nC. (<i>E</i> = <i>fQ</i>/<i>r</i>², <i>f</i> = 8,99·10⁹ N m² C⁻²)<br>Bereken de grootte van de elektrische veldsterkte precies in het midden tussen de ladingen.`, antw: E, dim: 'Ev', sig, eenheid: 'kN C⁻¹',
          uitleg: H.uitw([`<i>r</i> = ${H.f(x / 100, 2)} m tot beide ladingen`], '<i>E</i><sub>res</sub>', [`<i>E</i><sub>1</sub> = 8,99·10⁹ × ${H.f(Q1.v * 1e-9, 2)} / ${H.f(x / 100, 2)}² = ${H.f(E1, 3)} N C⁻¹ (van lading 1 af)`, `<i>E</i><sub>2</sub> = ${H.f(E2, 3)} N C⁻¹ (${tegen ? 'naar lading 2 toe' : 'van lading 2 af'})`, tegen ? `Beide velden wijzen dezelfde kant op: <i>E</i> = ${H.f(E1, 3)} + ${H.f(E2, 3)} = ${H.f(E, 3)} N C⁻¹` : `Tegengesteld gericht: <i>E</i> = |${H.f(E1, 3)} − ${H.f(E2, 3)}| = ${H.f(E, 3)} N C⁻¹`]) }; } }
  ]}
  ]
};
})();
