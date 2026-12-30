/* Individueel oefenen – VWO 5 · H9 Elektrische velden · §9.2 Elektrische kracht
   Bron: Polaris natuurkunde vwo 5, blz. 110–115. Opbouw en sjabloonformaat: zie v5-h8-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const E0 = 1.602e-19, FC = 8.99e9;
const CONST = '(<i>f</i> = 8,99·10⁹ N m² C⁻²)';
/* punten van een 1/r²-kromme voor H.svgGrafiek, afgekapt boven ymax */
function kromme(k, rmin, rmax, ymax) { const p = []; for (let r = rmin; r <= rmax + 1e-9; r += (rmax - rmin) / 120) { const F = k / (r * r); if (F <= ymax) p.push([r, F]) } return p }
/* lading P met twee ladingen: Q1 links, Q2 onder (rechte hoek) */
function svgHaaks(r1, r2, t1, t2, tp) {
  const s = 220 / Math.max(r1, r2), Px = 60 + r1 * s, Py = 40, Q1 = [60, 40], Q2 = [Px, 40 + r2 * s], H = Q2[1] + 40, W = Px + 90;
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}"><line x1="${Q1[0]}" y1="${Q1[1]}" x2="${Px}" y2="${Py}" stroke="#adb5bd" stroke-dasharray="5 4"/><line x1="${Q2[0]}" y1="${Q2[1]}" x2="${Px}" y2="${Py}" stroke="#adb5bd" stroke-dasharray="5 4"/>`
    + `<circle cx="${Q1[0]}" cy="${Q1[1]}" r="12" fill="#ffe8cc" stroke="#e8590c" stroke-width="2"/><text x="${Q1[0]}" y="${Q1[1] + 5}" font-size="14" text-anchor="middle">+</text><text x="${Q1[0]}" y="${Q1[1] - 18}" font-size="13" text-anchor="middle">${t1}</text>`
    + `<circle cx="${Q2[0]}" cy="${Q2[1]}" r="12" fill="#ffe8cc" stroke="#e8590c" stroke-width="2"/><text x="${Q2[0]}" y="${Q2[1] + 5}" font-size="14" text-anchor="middle">+</text><text x="${Q2[0] + 18}" y="${Q2[1] + 5}" font-size="13">${t2}</text>`
    + `<circle cx="${Px}" cy="${Py}" r="6" fill="#1c7ed6"/><text x="${Px + 12}" y="${Py - 8}" font-size="13">P ${tp}</text>`
    + `<text x="${(Q1[0] + Px) / 2}" y="${Py + 18}" font-size="12" text-anchor="middle">${H_f(r1)} cm</text><text x="${Px + 8}" y="${(Py + Q2[1]) / 2}" font-size="12">${H_f(r2)} cm</text><text x="${Px - 14}" y="${Py + 16}" font-size="12">90°</text></svg>`;
}
const H_f = x => String(x).replace('.', ',');
/* drie ladingen op een lijn */
function svgLijn(d, x, t1, t2, tp) {
  const L = 50, R = 450, X = v => L + v / d * (R - L);
  return `<svg viewBox="0 0 500 110" width="500"><line x1="${L}" y1="50" x2="${R}" y2="50" stroke="#adb5bd"/>`
    + `<circle cx="${L}" cy="50" r="13" fill="#ffe8cc" stroke="#e8590c" stroke-width="2"/><text x="${L}" y="55" font-size="14" text-anchor="middle">+</text><text x="${L}" y="25" font-size="13" text-anchor="middle">A: ${t1}</text>`
    + `<circle cx="${R}" cy="50" r="13" fill="#ffe8cc" stroke="#e8590c" stroke-width="2"/><text x="${R}" y="55" font-size="14" text-anchor="middle">+</text><text x="${R}" y="25" font-size="13" text-anchor="middle">B: ${t2}</text>`
    + `<circle cx="${X(x)}" cy="50" r="6" fill="#1c7ed6"/><text x="${X(x)}" y="30" font-size="13" text-anchor="middle">P ${tp}</text>`
    + `<text x="${(L + X(x)) / 2}" y="80" font-size="12" text-anchor="middle">${H_f(x)} cm</text><text x="${(X(x) + R) / 2}" y="80" font-size="12" text-anchor="middle">${H_f(Math.round((d - x) * 100) / 100)} cm</text></svg>`;
}
/* twee ballonnetjes aan draadjes */
function svgBallon(a) {
  const l = 170, h = a / 2 * Math.PI / 180, dx = l * Math.sin(h), dy = l * Math.cos(h), cx = 160;
  return `<svg viewBox="0 0 320 230" width="320"><line x1="80" y1="20" x2="240" y2="20" stroke="#333" stroke-width="3"/><line x1="${cx}" y1="20" x2="${cx - dx}" y2="${20 + dy}" stroke="#333"/><line x1="${cx}" y1="20" x2="${cx + dx}" y2="${20 + dy}" stroke="#333"/><line x1="${cx}" y1="20" x2="${cx}" y2="${20 + dy}" stroke="#adb5bd" stroke-dasharray="4 4"/>`
    + `<circle cx="${cx - dx}" cy="${20 + dy + 12}" r="12" fill="#a5d8ff" stroke="#1c7ed6"/><text x="${cx - dx}" y="${20 + dy + 17}" font-size="14" text-anchor="middle">−</text><circle cx="${cx + dx}" cy="${20 + dy + 12}" r="12" fill="#a5d8ff" stroke="#1c7ed6"/><text x="${cx + dx}" y="${20 + dy + 17}" font-size="14" text-anchor="middle">−</text>`
    + `<text x="${cx}" y="62" font-size="13" text-anchor="middle">${a}°</text></svg>`;
}
window.OEFENSETS['v5h9-2'] = {
  titel: '§9.2 Elektrische kracht',
  boek: 'Polaris vwo 5, §9.2 (blz. 110–111)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'De wet van Coulomb: formule, eenheden, voorwaarden.',
    items: [
    { id: 't01', v: 'Twee geladen bolletjes oefenen een elektrische kracht op elkaar uit. Wat geldt volgens de derde wet van Newton?', o: ['De krachten zijn even groot en tegengesteld gericht', 'Het bolletje met de grootste lading oefent de grootste kracht uit', 'Het bolletje met de kleinste lading oefent de grootste kracht uit', 'De krachten zijn even groot en gelijk gericht'], a: 0, uitleg: 'Actie = −reactie: even groot, tegengesteld gericht.' },
    { id: 't02', v: 'Welke formule hoort bij de wet van Coulomb?', o: ['<i>F</i><sub>el</sub> = <i>f</i>·<i>qQ</i>/<i>r</i>²', '<i>F</i><sub>el</sub> = <i>f</i>·<i>qQ</i>/<i>r</i>', '<i>F</i><sub>el</sub> = <i>f</i>·<i>r</i>²/(<i>qQ</i>)', '<i>F</i><sub>el</sub> = <i>qQ</i>·<i>r</i>²'], a: 0, uitleg: '<i>F</i><sub>el</sub> = <i>f</i>·<i>qQ</i>/<i>r</i>²: evenredig met beide ladingen, omgekeerd evenredig met <i>r</i>².' },
    { id: 't03', v: 'Hoe hangt de elektrische kracht af van de afstand <i>r</i> tussen twee ladingen?', o: ['Omgekeerd evenredig met <i>r</i>²', 'Omgekeerd evenredig met <i>r</i>', 'Recht evenredig met <i>r</i>', 'Recht evenredig met <i>r</i>²'], a: 0, uitleg: 'Omgekeerd kwadratisch: <i>F</i> ∝ 1/<i>r</i>².' },
    { id: 't04', v: 'Wat is <i>r</i> in de wet van Coulomb?', o: ['De afstand tussen de middelpunten van de ladingen', 'De straal van het bolletje', 'De afstand tussen de oppervlakken van de bolletjes', 'De diameter van het bolletje'], a: 0, uitleg: '<i>r</i> = afstand tussen de middelpunten, in m.' },
    { id: 't05', v: 'Wat is de eenheid van de constante <i>f</i>?', o: ['N m² C⁻²', 'N C⁻¹', 'N m C⁻¹', 'C² N⁻¹ m⁻²'], a: 0, fb: [null, 'Dat is de eenheid van de elektrische veldsterkte.', 'Controleer met <i>f</i> = <i>Fr</i>²/(<i>qQ</i>).', 'Dat is precies het omgekeerde.'], uitleg: '<i>f</i> = <i>Fr</i>²/(<i>qQ</i>): N·m²/C² = N m² C⁻².' },
    { id: 't06', v: 'Hoe groot is <i>f</i> in vacuüm?', o: ['8,99·10⁹ N m² C⁻²', '6,67·10⁻¹¹ N m² kg⁻²', '1,602·10⁻¹⁹ N m² C⁻²', '9,81 N m² C⁻²'], a: 0, fb: [null, 'Dat is de gravitatieconstante.', 'Dat is het elementaire ladingsquantum (in C).', 'Dat is de valversnelling.'], uitleg: '<i>f</i> = 8,99·10⁹ N m² C⁻².' },
    { id: 't07', v: 'Waardoor wordt de waarde van <i>f</i> bepaald?', o: ['Door de stof tussen de ladingen', 'Door de grootte van de ladingen', 'Door de afstand tussen de ladingen', 'Door de massa van de ladingen'], a: 0, uitleg: '<i>f</i> hangt af van de stof tussen de ladingen. In lucht is <i>f</i> vrijwel even groot als in vacuüm.' },
    { id: 't08', v: 'Wanneer mag je de wet van Coulomb gebruiken?', o: ['Als de afmetingen van de geladen bolletjes veel kleiner zijn dan hun onderlinge afstand', 'Als de ladingen zich in vacuüm bevinden, want in lucht werkt er geen elektrische kracht', 'Alleen bij positieve ladingen', 'Als de bolletjes elkaar raken, zodat hun lading zich gelijk over beide kan verdelen'], a: 0, fb: [null, 'In lucht mag het ook: <i>f</i> is daar vrijwel gelijk.', 'Het teken van de lading maakt niet uit.', 'Dan zijn het juist géén puntladingen.'], uitleg: 'De wet geldt voor puntladingen: afmetingen ≪ onderlinge afstand.' },
    { id: 't09', v: 'Hoe noem je geladen bolletjes waarvan de afmetingen veel kleiner zijn dan hun onderlinge afstand?', o: ['Puntladingen', 'Elementaire ladingen', 'Geleiders', 'Ionen'], a: 0, uitleg: 'Puntladingen.' },
    { id: 't10', v: 'De afstand tussen twee puntladingen wordt twee keer zo groot. Wat gebeurt er met de elektrische kracht?', o: ['Die wordt 4 keer zo klein', 'Die wordt 2 keer zo klein', 'Die wordt 4 keer zo groot', 'Die blijft gelijk'], a: 0, uitleg: '<i>F</i> ∝ 1/<i>r</i>²: 2× zo ver → 2² = 4× zo klein.' },
    { id: 't11', v: 'In welke eenheden moet je lading en afstand invullen in de wet van Coulomb?', o: ['C en m', 'nC en cm', 'C en cm', 'e en m'], a: 0, uitleg: 'Altijd SI: lading in C, afstand in m, kracht in N.' },
    { id: 't12', v: 'Met welke constructie bepaal je de richting van de resulterende elektrische kracht van twee ladingen?', o: ['Een parallellogramconstructie', 'Een raaklijn aan een grafiek', 'De oppervlakte onder een grafiek', 'Een spiegelconstructie'], a: 0, uitleg: 'Teken beide krachten in de juiste verhouding en maak een parallellogram.' },
    { id: 't13', v: 'Een lading heeft elektrische energie. Met welke energiesoort kun je dat vergelijken?', o: ['Zwaarte-energie (ook potentiële energie)', 'Kinetische energie (bewegingsenergie)', 'Warmte', 'Chemische energie (zoals in een batterij)'], a: 0, uitleg: 'Elektrische energie is net als zwaarte-energie een vorm van potentiële energie.' },
    { id: 't14', v: 'De elektrische kracht verricht arbeid op een lading. Waaraan is die arbeid gelijk?', o: ['Aan de toename van de kinetische energie van de lading', 'Aan de toename van de elektrische energie van de lading', 'Aan de lading vermenigvuldigd met de afgelegde afstand', 'Aan nul'], a: 0, fb: [null, 'De elektrische energie neemt juist af.', 'Arbeid is kracht maal verplaatsing.', 'Er is een kracht en een verplaatsing.'], uitleg: '<i>W</i><sub>el</sub> = ΔE<sub>k</sub>: elektrische energie wordt omgezet in kinetische energie.' },
    { id: 't15', v: 'Wat stelt de oppervlakte onder een (<i>F</i>,<i>r</i>)-diagram voor?', o: ['De arbeid die de elektrische kracht verricht', 'De lading die door de kracht wordt verplaatst', 'Het vermogen', 'De veldsterkte op de afstand <i>r</i> van de lading'], a: 0, uitleg: 'Kracht × verplaatsing = arbeid, dus de oppervlakte onder een (<i>F</i>,<i>r</i>)-diagram.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'De wet van Coulomb invullen of omschrijven, met omrekenen van nC, µC en cm.',
    templates: [
    { id: 'b-F', titel: '<i>F</i><sub>el</sub> berekenen', gen(H) {
        const q = H.n(2.0, 9.0, 2), Q = H.n(10, 90, 2), r = H.n(2.0, 15, 2); const F = FC * q.v * 1e-9 * Q.v * 1e-9 / (r.v / 100) ** 2, sig = 2;
        return { tekst: `Een puntlading van ${q.t} nC bevindt zich op ${r.t} cm van een puntlading van ${Q.t} nC. ${CONST}<br>Bereken de elektrische kracht die ze op elkaar uitoefenen.`, antw: F, dim: 'F', sig, eenheid: F < 0.1 ? 'mN' : 'N',
          uitleg: H.uitw([`<i>q</i> = ${q.t} nC = ${H.f(q.v * 1e-9, 2)} C`, `<i>Q</i> = ${Q.t} nC = ${H.f(Q.v * 1e-9, 2)} C`, `<i>r</i> = ${r.t} cm = ${H.f(r.v / 100, 2)} m`], '<i>F</i><sub>el</sub>', [`<i>F</i><sub>el</sub> = <i>f</i>·<i>qQ</i>/<i>r</i>² = 8,99·10⁹ × ${H.f(q.v * 1e-9, 2)} × ${H.f(Q.v * 1e-9, 2)} / ${H.f(r.v / 100, 2)}² = ${H.f(F, 3)} N`]) }; } },
    { id: 'b-Q', titel: '<i>Q</i> uit <i>F</i><sub>el</sub>', gen(H) {
        const q = H.n(0.10, 0.90, 2), r = H.n(5.0, 20, 2), F = H.n(0.50, 5.0, 2); const Q = F.v * 1e-3 * (r.v / 100) ** 2 / (FC * q.v * 1e-9), sig = 2;
        return { tekst: `Bij een geladen voorwerp met lading <i>Q</i> wordt een kleine puntlading van +${q.t} nC gehouden. Op ${r.t} cm afstand ondervindt de puntlading een afstotende kracht van ${F.t} mN. ${CONST}<br>Bereken <i>Q</i>.`, antw: Q, dim: 'Q', sig, eenheid: Q < 1e-6 ? 'nC' : 'µC',
          uitleg: H.uitw([`<i>q</i> = ${H.f(q.v * 1e-9, 2)} C`, `<i>r</i> = ${H.f(r.v / 100, 2)} m`, `<i>F</i> = ${F.t} mN = ${H.f(F.v * 1e-3, 2)} N`], '<i>Q</i>', ['<i>F</i> = <i>f</i>·<i>qQ</i>/<i>r</i>² → <i>Q</i> = <i>Fr</i>²/(<i>fq</i>)', `<i>Q</i> = ${H.f(F.v * 1e-3, 2)} × ${H.f(r.v / 100, 2)}² / (8,99·10⁹ × ${H.f(q.v * 1e-9, 2)}) = ${H.f(Q, 3)} C`]) }; } },
    { id: 'b-r', titel: '<i>r</i> uit <i>F</i><sub>el</sub>', gen(H) {
        const q = H.n(1.0, 9.0, 2), Q = H.n(1.0, 9.0, 2), F = H.n(1.0, 50, 2); const r = Math.sqrt(FC * q.v * 1e-9 * Q.v * 1e-9 / (F.v * 1e-3)), sig = 2;
        if (r < 0.005 || r > 1) return this.gen(H);
        return { tekst: `Twee puntladingen van ${q.t} nC en ${Q.t} nC stoten elkaar af met een kracht van ${F.t} mN. ${CONST}<br>Bereken de afstand tussen de ladingen.`, antw: r, dim: 'L', sig, eenheid: 'cm',
          uitleg: H.uitw([`<i>q</i> = ${H.f(q.v * 1e-9, 2)} C, <i>Q</i> = ${H.f(Q.v * 1e-9, 2)} C`, `<i>F</i> = ${H.f(F.v * 1e-3, 2)} N`], '<i>r</i>', ['<i>r</i> = √(<i>fqQ</i>/<i>F</i>)', `<i>r</i> = √(8,99·10⁹ × ${H.f(q.v * 1e-9, 2)} × ${H.f(Q.v * 1e-9, 2)} / ${H.f(F.v * 1e-3, 2)}) = ${H.f(r, 3)} m`]) }; } },
    { id: 'b-gelijk', titel: 'Twee gelijke ladingen', gen(H) {
        const F = H.n(5.0, 50, 2), r = H.n(2.0, 8.0, 2); const q = Math.sqrt(F.v * 1e-3 * (r.v / 100) ** 2 / FC), sig = 2;
        return { tekst: `Twee kleine bolletjes met een even grote lading stoten elkaar af met ${F.t} mN als hun middelpunten ${r.t} cm uit elkaar liggen. ${CONST}<br>Bereken de lading van één bolletje.`, antw: q, dim: 'Q', sig, eenheid: 'nC',
          uitleg: H.uitw([`<i>F</i> = ${H.f(F.v * 1e-3, 2)} N`, `<i>r</i> = ${H.f(r.v / 100, 2)} m`, '<i>q</i> = <i>Q</i>'], '<i>q</i>', ['<i>F</i> = <i>f</i>·<i>q</i>²/<i>r</i>² → <i>q</i>² = <i>Fr</i>²/<i>f</i>', `<i>q</i>² = ${H.f(F.v * 1e-3, 2)} × ${H.f(r.v / 100, 2)}² / 8,99·10⁹ = ${H.f(q * q, 3)} C²`, `<i>q</i> = ${H.f(q, 3)} C`]) }; } },
    { id: 'b-schaal', titel: 'Kracht bij een andere afstand', gen(H) {
        const F1 = H.n(1.0, 9.0, 2), [r1, k] = H.kies([[6, 2], [6, 3], [8, 2], [8, 4], [10, 2], [12, 2], [12, 3], [12, 4], [15, 3], [6, 0.5], [8, 0.5], [10, 0.5]]); const r2 = r1 / k, F2 = F1.v * k * k, sig = 2;
        return { tekst: `Een puntlading ondervindt op ${H.f(r1, 2)} cm van een geladen bolletje een elektrische kracht van ${F1.t} mN.<br>Hoe groot is de kracht op ${H.f(r2, 2)} cm afstand?`, antw: F2 * 1e-3, dim: 'F', sig, eenheid: 'mN',
          uitleg: H.uitw([`<i>F</i><sub>1</sub> = ${F1.t} mN bij ${H.f(r1, 2)} cm`, `<i>r</i><sub>2</sub> = ${H.f(r2, 2)} cm`], '<i>F</i><sub>2</sub>', [`De afstand wordt ${k > 1 ? k + '× zo klein' : (1 / k) + '× zo groot'}`, `<i>F</i> ∝ 1/<i>r</i>² → <i>F</i><sub>2</sub> = ${F1.t} × (${H.f(r1, 2)}/${H.f(r2, 2)})² = ${H.f(F2, 3)} mN`]) }; } },
    { id: 'b-atoom', titel: 'Proton en elektron', gen(H) {
        const r = H.n(3.0, 9.0, 2); const ex = H.kies([-11, -10]); const R = r.v * 10 ** ex, F = FC * E0 * E0 / (R * R), sig = 2;
        return { tekst: `In een atoom bevindt een elektron zich gemiddeld op ${r.t}·10${ex === -11 ? '⁻¹¹' : '⁻¹⁰'} m van een proton. ${CONST}, <i>e</i> = 1,602·10⁻¹⁹ C<br>Bereken de elektrische kracht waarmee het proton het elektron aantrekt.`, antw: F, dim: 'F', sig, eenheid: 'N', teken: 'beide',
          uitleg: H.uitw([`<i>q</i> = <i>Q</i> = <i>e</i> = 1,602·10⁻¹⁹ C`, `<i>r</i> = ${H.f(R, 2)} m`], '<i>F</i><sub>el</sub>', [`<i>F</i> = 8,99·10⁹ × (1,602·10⁻¹⁹)² / (${H.f(R, 2)})² = ${H.f(F, 3)} N`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Redeneren met de wet van Coulomb: kies het antwoord én de reden.',
    items: [
    { id: 'u01', type: 'twee', v: 'Puntlading A heeft een twee keer zo grote lading als puntlading B.<br><b>Welke lading ondervindt de grootste elektrische kracht?</b>', o1: ['A', 'B', 'Even groot'], a1: 2,
      o2: ['Derde wet van Newton: de krachten op elkaar zijn even groot en tegengesteld', 'De grootste lading oefent de grootste kracht uit, dus op B werkt meer kracht', 'De kleinste lading wordt het hardst getrokken', 'In <i>F</i> = <i>fqQ</i>/<i>r</i>² telt voor de kracht op A alleen de lading van B mee'], a2: 0,
      fb2: [null, 'In de formule staan beide ladingen: <i>qQ</i>, voor beide krachten hetzelfde.', 'Kracht hangt niet af van welke lading "zwakker" is.', 'Het product <i>qQ</i> is voor beide hetzelfde.'], uitleg: 'Actie = −reactie; in de formule staat het product <i>qQ</i>, dat voor beide krachten gelijk is.' },
    { id: 'u02', v: 'De afstand tussen twee puntladingen wordt drie keer zo groot. De elektrische kracht wordt dan …', o: ['9× zo klein', '3× zo klein', '3× zo groot', '6× zo klein'], a: 0, fb: [null, 'Denk aan het kwadraat van <i>r</i>.', 'Bij een grotere afstand wordt de kracht kleiner.', '3² = 9, niet 6.'], uitleg: '<i>F</i> ∝ 1/<i>r</i>²: 3² = 9.' },
    { id: 'u03', type: 'twee', v: 'Beide ladingen worden 2× zo groot en de afstand ook.<br><b>Wat gebeurt er met de elektrische kracht?</b>', o1: ['4× zo groot', 'Blijft gelijk', '2× zo groot'], a1: 1,
      o2: ['<i>qQ</i> wordt 4× zo groot en <i>r</i>² ook 4× zo groot', 'Alles wordt 2× zo groot, dus de kracht wordt dat ook', 'Alleen de ladingen tellen, en die geven samen 4×', 'De afstand telt niet mee'], a2: 0,
      fb2: [null, 'Vergeet het kwadraat bij <i>r</i> niet.', 'De afstand telt wel mee, en kwadratisch.', 'Juist de afstand telt kwadratisch mee.'], uitleg: '(2 × 2) / 2² = 1: de kracht blijft gelijk.' },
    { id: 'u04', type: 'twee', v: 'Twee positief geladen metalen bollen staan vlak bij elkaar. Je rekent hun kracht uit met de wet van Coulomb, met <i>r</i> = afstand tussen de middelpunten.<br><b>Is je uitkomst te groot of te klein?</b>', o1: ['Te groot', 'Te klein', 'Precies goed'], a1: 0,
      o2: ['De ladingen stoten elkaar af en gaan naar de verst afgelegen kanten: de werkelijke afstand is groter', 'De ladingen trekken elkaar aan en gaan naar elkaar toe: de werkelijke afstand is kleiner', 'De wet van Coulomb geldt altijd precies als je de afstand tussen de middelpunten invult', 'Metaal schermt de lading af, dus er is geen kracht'], a2: 0,
      fb1: [null, 'Kijk waar de lading in de bollen naartoe gaat.', 'Het zijn hier geen puntladingen.'], fb2: [null, 'Gelijke ladingen stoten af.', 'Alleen voor puntladingen.', 'Er is wel degelijk een kracht.'], uitleg: 'De lading verschuift naar de achterkant van elke bol → grotere gemiddelde afstand → kleinere kracht dan berekend.' },
    { id: 'u05', type: 'twee', v: 'In een ionbinding trekken een Ca²⁺-ion en een O²⁻-ion elkaar aan.<br><b>Mag je de zwaartekracht op het Ca²⁺-ion verwaarlozen?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De elektrische kracht is vele ordes van grootte groter dan de zwaartekracht', 'Ionen hebben geen massa', 'De zwaartekracht werkt alleen op neutrale atomen en niet op geladen ionen', 'De zwaartekracht is even groot als de elektrische kracht, maar tegengesteld'], a2: 0,
      fb2: [null, 'Ionen hebben wel massa, maar die is heel klein.', 'De zwaartekracht werkt op alles met massa.', 'Reken het na: <i>mg</i> ≈ 10⁻²⁴ N tegen <i>F</i><sub>el</sub> ≈ 10⁻⁸ N.'], uitleg: '<i>F</i><sub>z</sub> ≈ 7·10⁻²⁵ N, <i>F</i><sub>el</sub> ≈ 10⁻⁸ N: een factor 10¹⁶ verschil.' },
    { id: 'u06', v: 'In een waterstofatoom trekt het proton het elektron aan met een kracht <i>F</i>. Hoe groot is de kracht waarmee het elektron aan het proton trekt?', o: ['Ook <i>F</i>', 'Kleiner, want het elektron is lichter', 'Groter, want het elektron beweegt', 'Nul, want het elektron draait rond'], a: 0, fb: [null, 'De massa speelt geen rol in de wet van Coulomb.', 'De beweging verandert de kracht niet.', 'Er werkt wel degelijk een kracht.'], uitleg: 'Derde wet van Newton: even groot, tegengesteld.' },
    { id: 'u07', type: 'twee', v: 'Twee negatief geladen ballonnetjes hangen aan draadjes vanuit hetzelfde punt. Ze hangen allebei even ver uit het lood.<br><b>Hebben de ballonnetjes dezelfde massa?</b>', o1: ['Ja', 'Nee, dat kun je niet weten'], a1: 0,
      o2: ['De elektrische krachten zijn even groot (derde wet) en de hoeken gelijk, dus de zwaartekrachten ook', 'Ze stoten elkaar even hard af, en dat kan alleen als ze allebei precies dezelfde lading hebben', 'Ze hangen aan even lange draadjes', 'De hoek hangt alleen van de lading af, dus over de massa van de ballonnetjes kun je niets zeggen'], a2: 0,
      fb2: [null, 'Ook met verschillende ladingen zijn de krachten op elkaar even groot.', 'De lengte bepaalt de hoek niet.', 'De hoek hangt af van <i>F</i><sub>el</sub> én <i>F</i><sub>z</sub>.'], uitleg: 'tan(½α) = <i>F</i><sub>el</sub>/<i>F</i><sub>z</sub>. Gelijke hoek en gelijke <i>F</i><sub>el</sub> → gelijke <i>F</i><sub>z</sub> → gelijke massa.' },
    { id: 'u08', type: 'twee', v: 'De twee geladen ballonnetjes verliezen allebei evenveel lading.<br><b>Wat gebeurt er met de hoek tussen de draadjes?</b>', o1: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk'], a1: 0,
      o2: ['De elektrische kracht wordt kleiner, terwijl de zwaartekracht gelijk blijft', 'Minder lading geeft minder aantrekking tussen de ballonnetjes en dus meer afstoting', 'Met de lading verdwijnt ook massa, dus de zwaartekracht wordt kleiner', 'De hoek hangt niet van de lading af'], a2: 0,
      fb2: [null, 'Minder lading → minder kracht.', 'De massa verandert niet.', 'tan(½α) = <i>F</i><sub>el</sub>/<i>F</i><sub>z</sub>.'], uitleg: 'Kleinere <i>F</i><sub>el</sub> → kleinere hoek → de ballonnetjes komen dichterbij (tot een nieuw evenwicht).' },
    { id: 'u09', type: 'twee', v: 'Een positieve lading beweegt versneld weg van een positief geladen bol.<br><b>Verricht de elektrische kracht positieve arbeid?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Kracht en verplaatsing hebben dezelfde richting', 'De kracht wordt kleiner, dus de arbeid is negatief', 'Elektrische krachten verrichten nooit arbeid', 'De lading beweegt weg, dus tegen de kracht in'], a2: 0,
      fb2: [null, 'Kleiner wordende kracht verandert het teken niet.', 'Ze verrichten wél arbeid: E<sub>el</sub> → E<sub>k</sub>.', 'Afstoting: de kracht wijst juist van de bol af.'], uitleg: 'Afstotende kracht en verplaatsing van de bol af: positieve arbeid, E<sub>k</sub> neemt toe.' },
    { id: 'u10', type: 'twee', v: 'Een alfadeeltje verlaat een uraniumkern en wordt afgestoten.<br><b>Wat gebeurt er met zijn versnelling terwijl het wegvliegt?</b>', o1: ['Die neemt af', 'Die neemt toe', 'Die blijft gelijk'], a1: 0,
      o2: ['De kracht neemt af met 1/<i>r</i>², dus ook <i>a</i> = <i>F</i>/<i>m</i>', 'De snelheid neemt toe, dus ook de versnelling', 'De kracht is constant', 'Het deeltje remt af'], a2: 0,
      fb2: [null, 'Snelheid en versnelling zijn niet hetzelfde: de snelheid stijgt steeds minder snel.', 'De kracht hangt af van de afstand.', 'De kracht en beweging zijn gelijk gericht: het versnelt.'], uitleg: 'De snelheid neemt toe, maar steeds minder snel: <i>a</i> = <i>F</i>/<i>m</i> met <i>F</i> ∝ 1/<i>r</i>².' },
    { id: 'u11', type: 'twee', v: 'Een elektron bevindt zich tussen twee gelijke positieve ladingen in, op een lijn. De afstand tot lading 1 is twee keer zo groot als de afstand tot lading 2.<br><b>Hoe groot is de kracht van lading 2 vergeleken met die van lading 1?</b>', o1: ['4× zo groot', '2× zo groot', 'Even groot'], a1: 0,
      o2: ['Half zo ver weg → kracht 2² = 4× zo groot', 'Half zo ver weg → kracht 2× zo groot', 'Gelijke ladingen → gelijke kracht', 'Het elektron is tussen beide in, dus het compenseert'], a2: 0,
      fb2: [null, 'Vergeet het kwadraat niet.', 'De afstanden zijn verschillend.', 'De krachten zijn tegengesteld, maar niet even groot.'], uitleg: '<i>F</i> ∝ 1/<i>r</i>²: half zo ver → 4× zo groot. Het elektron wordt naar lading 2 getrokken.' },
    { id: 'u12', type: 'twee', v: 'In een keukenzoutkristal is elk Na⁺-ion omgeven door zes Cl⁻-ionen, maar ook door Na⁺-ionen.<br><b>Wat is groter: de aantrekkende of de afstotende krachten samen?</b>', o1: ['De aantrekkende', 'De afstotende', 'Ze zijn even groot'], a1: 0,
      o2: ['De tegengesteld geladen ionen liggen het dichtst bij; de gelijke ionen liggen verder weg', 'Er zijn in het kristal meer Cl⁻-ionen dan Na⁺-ionen, dus is er meer aantrekking dan afstoting', 'Cl⁻-ionen hebben meer elektronen en dus een grotere lading dan Na⁺-ionen', 'Aantrekkende krachten zijn altijd sterker'], a2: 0,
      fb2: [null, 'In NaCl zijn er evenveel van beide.', 'Beide hebben lading <i>e</i>.', 'De grootte hangt van lading en afstand af, niet van het soort kracht.'], uitleg: 'De dichtstbijzijnde buren zijn tegengesteld geladen; gelijke ionen liggen √2× verder → afstoting kleiner.' },
    { id: 'u13', type: 'twee', v: 'Een Ca²⁺-ion en een K⁺-ion hebben allebei 18 elektronen.<br><b>Welk ion is het kleinst?</b>', o1: ['Ca²⁺', 'K⁺', 'Even groot'], a1: 0,
      o2: ['Ca heeft meer protonen (20 tegen 19), dus de kern trekt de elektronen sterker aan', 'Ca²⁺ heeft een grotere lading, dus de elektronen stoten elkaar af en het ion zet uit', 'De grootte hangt af van het aantal elektronen, en dat is voor beide ionen gelijk', 'K⁺ heeft minder elektronen'], a2: 0,
      fb2: [null, 'Een grotere positieve lading trekt de elektronen juist dichter naar de kern.', 'De kernlading verschilt.', 'Beide hebben 18 elektronen.'], uitleg: 'Meer kernlading bij evenveel elektronen → grotere aantrekking → kleiner ion.' },
    { id: 'u14', v: 'Wat stelt de gekleurde oppervlakte onder de grafiek in een (<i>F</i>,<i>r</i>)-diagram van een afstotende lading voor?', o: ['De arbeid die de elektrische kracht verricht op dat traject', 'De lading van de bol', 'De gemiddelde kracht op de lading over dat hele traject', 'De toename van de elektrische energie op dat traject'], a: 0, fb: [null, 'Kracht × afstand is geen lading.', 'De gemiddelde kracht is de oppervlakte gedeeld door de afstand.', 'De elektrische energie neemt juist af.'], uitleg: 'Oppervlakte = <i>F</i>·Δ<i>r</i> = arbeid = toename van E<sub>k</sub>.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Diagrammen, resulterende krachten, ballonnetjes en ionen.',
    templates: [
    { id: 'g-diagram', titel: '(<i>F</i>,<i>r</i>)-diagram: lading bepalen (voorbeeld 2)', steun: ['b-gelijk'], gen(H) {
        const F3 = H.kies([8, 10, 12, 15, 20]), r0 = 3, k = F3 * r0 * r0; const q = Math.sqrt(F3 * 1e-3 * (r0 / 100) ** 2 / FC), sig = 2;
        const fig = H.svgGrafiek({ x: { max: 8, stap: 0.5, lab: 'r (cm)', elke: 2 }, y: { max: 50, stap: 2.5, lab: 'F (mN)', elke: 4 }, lijnen: [kromme(k, 1, 8, 50)], punten: [[2, k / 4], [3, k / 9], [4, k / 16], [6, k / 36]].filter(p => p[1] <= 50) });
        return { tekst: 'In het (<i>F</i>,<i>r</i>)-diagram staat de elektrische kracht tussen twee puntladingen als functie van hun onderlinge afstand. De ladingen zijn even groot. ' + CONST + '<br>Bepaal met behulp van het diagram de lading van één puntlading.', fig, antw: q, dim: 'Q', sig, eenheid: 'nC', marge: 0.05,
          uitleg: H.uitw(['(<i>F</i>,<i>r</i>)-diagram, <i>q</i> = <i>Q</i>'], '<i>q</i>', [`Aflezen: bij <i>r</i> = 3,0 cm is <i>F</i> = ${F3} mN`, '<i>q</i>² = <i>Fr</i>²/<i>f</i>', `<i>q</i>² = ${H.f(F3 * 1e-3, 2)} × (3,0·10⁻²)² / 8,99·10⁹ = ${H.f(q * q, 3)} C²`, `<i>q</i> = ${H.f(q, 3)} C`]) }; } },
    { id: 'g-lijn', titel: 'Resulterende kracht op een lijn', steun: ['b-F'], gen(H) {
        const d = H.kies([10, 12, 15, 20]), x = H.kies([0.3, 0.4, 0.6, 0.7]) * d, q1 = H.n(10, 40, 2), q2 = H.n(10, 40, 2), qp = H.n(1.0, 5.0, 2);
        const F1 = FC * q1.v * 1e-9 * qp.v * 1e-9 / (x / 100) ** 2, F2 = FC * q2.v * 1e-9 * qp.v * 1e-9 / ((d - x) / 100) ** 2, Fr = Math.abs(F1 - F2), sig = 2;
        if (Fr < 0.15 * Math.max(F1, F2)) return this.gen(H);
        return { tekst: `Twee puntladingen A (+${q1.t} nC) en B (+${q2.t} nC) liggen ${d} cm uit elkaar. In punt P, op ${H.f(x, 2)} cm van A op de lijn AB, ligt een kleine lading van +${qp.t} nC. ${CONST}<br>Bereken de grootte van de resulterende elektrische kracht op de lading in P.`, fig: svgLijn(d, Math.round(x * 100) / 100, `+${q1.t} nC`, `+${q2.t} nC`, `+${qp.t} nC`), antw: Fr, dim: 'F', sig, eenheid: 'mN',
          uitleg: H.uitw([`<i>r</i><sub>A</sub> = ${H.f(x / 100, 2)} m, <i>r</i><sub>B</sub> = ${H.f((d - x) / 100, 2)} m`, `<i>q</i> = ${H.f(qp.v * 1e-9, 2)} C`], '<i>F</i><sub>res</sub>', [`<i>F</i><sub>A</sub> = 8,99·10⁹ × ${H.f(q1.v * 1e-9, 2)} × ${H.f(qp.v * 1e-9, 2)} / ${H.f(x / 100, 2)}² = ${H.f(F1, 3)} N (van A af)`, `<i>F</i><sub>B</sub> = 8,99·10⁹ × ${H.f(q2.v * 1e-9, 2)} × ${H.f(qp.v * 1e-9, 2)} / ${H.f((d - x) / 100, 2)}² = ${H.f(F2, 3)} N (van B af)`, `Tegengesteld gericht: <i>F</i><sub>res</sub> = ${H.f(Math.max(F1, F2), 3)} − ${H.f(Math.min(F1, F2), 3)} = ${H.f(Fr, 3)} N, richting ${F1 > F2 ? 'B' : 'A'}`]) }; } },
    { id: 'g-haaks', titel: 'Resulterende kracht: krachten loodrecht', steun: ['b-F'], gen(H) {
        const r1 = H.kies([3, 4, 5, 6]), r2 = H.kies([3, 4, 5, 6]), q1 = H.n(5.0, 30, 2), q2 = H.n(5.0, 30, 2), qp = H.n(1.0, 5.0, 2);
        const F1 = FC * q1.v * 1e-9 * qp.v * 1e-9 / (r1 / 100) ** 2, F2 = FC * q2.v * 1e-9 * qp.v * 1e-9 / (r2 / 100) ** 2, Fr = Math.hypot(F1, F2), sig = 2;
        return { tekst: `In punt P ligt een kleine lading van +${qp.t} nC. Op ${r1},0 cm links van P ligt een lading van +${q1.t} nC en op ${r2},0 cm recht onder P een lading van +${q2.t} nC. ${CONST}<br>Bereken de grootte van de resulterende elektrische kracht op de lading in P.`, fig: svgHaaks(r1, r2, `+${q1.t} nC`, `+${q2.t} nC`, `+${qp.t} nC`), antw: Fr, dim: 'F', sig, eenheid: 'mN',
          uitleg: H.uitw([`<i>r</i><sub>1</sub> = ${H.f(r1 / 100, 2)} m, <i>r</i><sub>2</sub> = ${H.f(r2 / 100, 2)} m`], '<i>F</i><sub>res</sub>', [`<i>F</i><sub>1</sub> = ${H.f(F1, 3)} N (naar rechts)`, `<i>F</i><sub>2</sub> = ${H.f(F2, 3)} N (omhoog)`, `Loodrecht: <i>F</i><sub>res</sub> = √(<i>F</i><sub>1</sub>² + <i>F</i><sub>2</sub>²) = ${H.f(Fr, 3)} N`]) }; } },
    { id: 'g-ballon-F', titel: 'Ballonnetjes: elektrische kracht', steun: ['b-F'], gen(H) {
        const a = H.kies([16, 20, 24, 30, 36]), m = H.n(0.30, 0.90, 2); const Fz = m.v * 1e-3 * 9.81, F = Fz * Math.tan(a / 2 * Math.PI / 180), sig = 2;
        return { tekst: `Twee negatief geladen ballonnetjes van elk ${m.t} g hangen aan draadjes vanuit één punt. Ze stoten elkaar af en de draadjes maken een hoek van ${a}° met elkaar. Er geldt <i>F</i><sub>el</sub> = <i>F</i><sub>z</sub>·tan(½α).<br>Bereken de elektrische kracht die de ballonnetjes op elkaar uitoefenen.`, fig: svgBallon(a), antw: F, dim: 'F', sig, eenheid: 'mN',
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v * 1e-3, 2)} kg`, `α = ${a}°`], '<i>F</i><sub>el</sub>', [`<i>F</i><sub>z</sub> = <i>mg</i> = ${H.f(m.v * 1e-3, 2)} × 9,81 = ${H.f(Fz, 3)} N`, `<i>F</i><sub>el</sub> = ${H.f(Fz, 3)} × tan ${a / 2}° = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-ballon-q', titel: 'Ballonnetjes: lading', steun: ['b-gelijk'], gen(H) {
        const a = H.kies([16, 20, 24, 30]), m = H.n(0.30, 0.90, 2), l = H.n(15, 30, 2);
        const h = a / 2 * Math.PI / 180, F = m.v * 1e-3 * 9.81 * Math.tan(h), r = 2 * l.v / 100 * Math.sin(h), q = Math.sqrt(F * r * r / FC), sig = 2;
        return { tekst: `Twee ballonnetjes van elk ${m.t} g met een even grote lading hangen aan draadjes van ${l.t} cm vanuit één punt. De draadjes maken een hoek van ${a}° met elkaar. ${CONST}<br>Bereken de lading van één ballonnetje. (Beschouw de ballonnetjes als puntladingen.)`, fig: svgBallon(a), antw: q, dim: 'Q', sig, eenheid: 'nC',
          uitleg: H.uitw([`<i>m</i> = ${H.f(m.v * 1e-3, 2)} kg, <i>ℓ</i> = ${H.f(l.v / 100, 2)} m, α = ${a}°`], '<i>q</i>', [`<i>F</i><sub>el</sub> = <i>mg</i>·tan(½α) = ${H.f(F, 3)} N`, `<i>r</i> = 2<i>ℓ</i>·sin(½α) = 2 × ${H.f(l.v / 100, 2)} × sin ${a / 2}° = ${H.f(r, 3)} m`, `<i>q</i> = √(<i>Fr</i>²/<i>f</i>) = ${H.f(q, 3)} C`]) }; } },
    { id: 'g-ion', titel: 'Kracht in een ionbinding', steun: ['b-F'], gen(H) {
        const o = H.kies([{ a: 'Na⁺', b: 'Cl⁻', ra: 102, rb: 181, z: 1 }, { a: 'K⁺', b: 'Br⁻', ra: 133, rb: 196, z: 1 }, { a: 'Mg²⁺', b: 'O²⁻', ra: 72, rb: 140, z: 2 }, { a: 'Ca²⁺', b: 'O²⁻', ra: 100, rb: 140, z: 2 }, { a: 'Li⁺', b: 'F⁻', ra: 76, rb: 133, z: 1 }]);
        const r = (o.ra + o.rb) * 1e-12, F = FC * (o.z * E0) ** 2 / (r * r), sig = 2;
        return { tekst: `In een ionbinding raken een ${o.a}-ion (straal ${o.ra} pm) en een ${o.b}-ion (straal ${o.rb} pm) elkaar. ${CONST}, <i>e</i> = 1,602·10⁻¹⁹ C<br>Bereken de elektrische kracht die de ionen op elkaar uitoefenen.`, antw: F, dim: 'F', sig, eenheid: 'N',
          uitleg: H.uitw([`<i>r</i> = ${o.ra} + ${o.rb} = ${o.ra + o.rb} pm = ${H.f(r, 3)} m (afstand tussen de middelpunten)`, `<i>q</i> = <i>Q</i> = ${o.z === 1 ? '' : '2'}<i>e</i> = ${H.f(o.z * E0, 4)} C`], '<i>F</i><sub>el</sub>', [`<i>F</i> = 8,99·10⁹ × (${H.f(o.z * E0, 4)})² / (${H.f(r, 3)})² = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-arbeid', titel: 'Arbeid uit de oppervlakte', steun: ['b-F'], gen(H) {
        const F3 = H.kies([10, 12, 15]), k = F3 * 9, r1 = 3, r2 = H.kies([5, 6, 7]); const W = k * 1e-3 * (1 / r1 - 1 / r2) * 1e-2, sig = 2;
        const fig = H.svgGrafiek({ x: { max: 10, stap: 0.5, lab: 'r (cm)', elke: 2 }, y: { max: 50, stap: 2.5, lab: 'F (mN)', elke: 4 }, lijnen: [kromme(k, 1, 10, 50)], vul: r2, vulVan: r1 });
        return { tekst: `Een positieve lading bevindt zich op ${r1},0 cm van het midden van een positief geladen bol en beweegt versneld van de bol af. Het diagram geeft de elektrische kracht op de lading als functie van de afstand <i>r</i>.<br>Bepaal met behulp van het diagram de arbeid die de elektrische kracht verricht als de lading van ${r1},0 cm naar ${r2},0 cm gaat.`, fig, antw: W, dim: 'E', sig, eenheid: 'mJ', marge: 0.08,
          uitleg: H.uitw(['(<i>F</i>,<i>r</i>)-diagram'], '<i>W</i><sub>el</sub>', ['<i>W</i> = oppervlakte onder de grafiek tussen ' + r1 + ' en ' + r2 + ' cm (hokjes tellen)', `Eén hokje = 2,5 mN × 0,5 cm = 1,25·10⁻⁵ J`, `Oppervlakte ≈ ${H.f(W / 1.25e-5, 2)} hokjes → <i>W</i> ≈ ${H.f(W, 3)} J`]) }; } },
    { id: 'g-alfa', titel: 'Alfadeeltje: snelheid uit arbeid', steun: ['b-F'], gen(H) {
        const W = H.n(1.5, 9.0, 2); const Wj = W.v * 1e-13, v = Math.sqrt(2 * Wj / 6.645e-27), sig = 2;
        return { tekst: `Een alfadeeltje (massa 6,645·10⁻²⁷ kg) wordt door een uraniumkern weggeschoten. Uit een (<i>F</i>,<i>r</i>)-diagram blijkt dat de elektrische kracht ${W.t}·10⁻¹³ J arbeid op het deeltje verricht tot het ver van de kern is. Het alfadeeltje begon vrijwel in rust en alle energie gaat naar het alfadeeltje.<br>Bereken de snelheid die het alfadeeltje krijgt.`, antw: v, dim: 'v', sig, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`<i>W</i><sub>el</sub> = ${H.f(Wj, 2)} J`, '<i>m</i> = 6,645·10⁻²⁷ kg'], '<i>v</i>', ['<i>W</i><sub>el</sub> = ΔE<sub>k</sub> = ½<i>mv</i>²', `<i>v</i> = √(2 × ${H.f(Wj, 2)} / 6,645·10⁻²⁷) = ${H.f(v, 3)} m s⁻¹`]) }; } }
  ]}
  ]
};
})();
