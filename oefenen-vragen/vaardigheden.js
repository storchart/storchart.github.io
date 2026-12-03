/* Individueel oefenen – Algemene vaardigheden (natuurkunde bovenbouw)
   Vier losse sets die meteen allemaal open zijn (alleOpen). Formaat: zie v5-h8-1.js.
   dim '-' = getal zonder eenheid (geen eenheidmenu). sigZelf = leerling bepaalt zelf het aantal significante cijfers. */
window.OEFENSETS = window.OEFENSETS || {};
/* getal zonder dubbelzinnige nullen aan het eind (bijv. 650 met 2 sign. cijfers) */
const eenduidig = (H, a, b, sig) => { let x; do { x = H.n(a, b, sig); } while (/^\d+0$/.test(x.t)); return x; };
window.OEFENSETS['vaardigheden'] = {
  titel: 'Algemene vaardigheden',
  boek: 'je boek (hoofdstuk 1 en het overzicht ‘vaardigheden’) en Binas',
  alleOpen: true,
  sets: [

  /* ═══════════ 1 · FORMULES OMSCHRIJVEN ═══════════ */
  { id: 'omschrijven', naam: 'Formules omschrijven', ic: '🔀', info: 'Schrijf een formule om naar de gevraagde grootheid.',
    items: [
    { id: 'o01', v: '<i>v</i> = <i>s</i>/<i>t</i>. Schrijf om naar <i>t</i>.', o: ['<i>t</i> = <i>s</i>/<i>v</i>', '<i>t</i> = <i>v</i>/<i>s</i>', '<i>t</i> = <i>sv</i>', '<i>t</i> = <i>s</i> − <i>v</i>'], a: 0, uitleg: 'Vermenigvuldig met <i>t</i>: <i>vt</i> = <i>s</i>. Deel door <i>v</i>: <i>t</i> = <i>s</i>/<i>v</i>.' },
    { id: 'o02', v: '<i>F</i> = <i>ma</i>. Schrijf om naar <i>a</i>.', o: ['<i>a</i> = <i>F</i>/<i>m</i>', '<i>a</i> = <i>m</i>/<i>F</i>', '<i>a</i> = <i>Fm</i>', '<i>a</i> = <i>F</i> − <i>m</i>'], a: 0, uitleg: 'Deel beide kanten door <i>m</i>.' },
    { id: 'o03', v: 'E<sub>k</sub> = ½<i>mv</i>². Schrijf om naar <i>v</i>.', o: ['<i>v</i> = √(2E<sub>k</sub>/<i>m</i>)', '<i>v</i> = 2E<sub>k</sub>/<i>m</i>', '<i>v</i> = √(E<sub>k</sub>/(2<i>m</i>))', '<i>v</i> = √(2<i>m</i>E<sub>k</sub>)'], a: 0, fb: [null, 'Je bent de wortel vergeten: dit is <i>v</i>².', 'De ½ wordt × 2 als je hem naar de andere kant brengt.', '<i>m</i> moet in de noemer.'], uitleg: '× 2: 2E<sub>k</sub> = <i>mv</i>². ÷ <i>m</i>: <i>v</i>² = 2E<sub>k</sub>/<i>m</i>. Wortel: <i>v</i> = √(2E<sub>k</sub>/<i>m</i>).' },
    { id: 'o04', v: 'E<sub>z</sub> = <i>mgh</i>. Schrijf om naar <i>h</i>.', o: ['<i>h</i> = E<sub>z</sub>/(<i>mg</i>)', '<i>h</i> = E<sub>z</sub><i>mg</i>', '<i>h</i> = <i>mg</i>/E<sub>z</sub>', '<i>h</i> = E<sub>z</sub> − <i>mg</i>'], a: 0, uitleg: 'Deel door <i>m</i> én door <i>g</i>.' },
    { id: 'o05', v: 'E<sub>v</sub> = ½<i>Cu</i>². Schrijf om naar <i>u</i>.', o: ['<i>u</i> = √(2E<sub>v</sub>/<i>C</i>)', '<i>u</i> = 2E<sub>v</sub>/<i>C</i>', '<i>u</i> = √(E<sub>v</sub>/(2<i>C</i>))', '<i>u</i> = √(2<i>C</i>/E<sub>v</sub>)'], a: 0, uitleg: '<i>u</i>² = 2E<sub>v</sub>/<i>C</i> → <i>u</i> = √(2E<sub>v</sub>/<i>C</i>).' },
    { id: 'o06', v: '<i>P</i> = <i>W</i>/<i>t</i>. Schrijf om naar <i>W</i>.', o: ['<i>W</i> = <i>Pt</i>', '<i>W</i> = <i>P</i>/<i>t</i>', '<i>W</i> = <i>t</i>/<i>P</i>', '<i>W</i> = <i>P</i> + <i>t</i>'], a: 0, uitleg: 'Vermenigvuldig beide kanten met <i>t</i>.' },
    { id: 'o07', v: 'η = E<sub>nuttig</sub>/E<sub>in</sub>. Schrijf om naar E<sub>in</sub>.', o: ['E<sub>in</sub> = E<sub>nuttig</sub>/η', 'E<sub>in</sub> = η·E<sub>nuttig</sub>', 'E<sub>in</sub> = η/E<sub>nuttig</sub>', 'E<sub>in</sub> = E<sub>nuttig</sub> − η'], a: 0, uitleg: '× E<sub>in</sub>: η·E<sub>in</sub> = E<sub>n</sub>. ÷ η: E<sub>in</sub> = E<sub>n</sub>/η.' },
    { id: 'o08', v: 'ρ = <i>m</i>/<i>V</i>. Schrijf om naar <i>V</i>.', o: ['<i>V</i> = <i>m</i>/ρ', '<i>V</i> = ρ<i>m</i>', '<i>V</i> = ρ/<i>m</i>', '<i>V</i> = <i>m</i> − ρ'], a: 0, uitleg: '× <i>V</i>: ρ<i>V</i> = <i>m</i>. ÷ ρ: <i>V</i> = <i>m</i>/ρ.' },
    { id: 'o09', v: '<i>W</i> = <i>Fs</i> cos α. Schrijf om naar <i>s</i>.', o: ['<i>s</i> = <i>W</i>/(<i>F</i> cos α)', '<i>s</i> = <i>WF</i> cos α', '<i>s</i> = <i>W</i> cos α/<i>F</i>', '<i>s</i> = <i>F</i> cos α/<i>W</i>'], a: 0, uitleg: 'Deel door <i>F</i> en door cos α.' },
    { id: 'o10', v: '<i>U</i> = <i>IR</i>. Schrijf om naar <i>I</i>.', o: ['<i>I</i> = <i>U</i>/<i>R</i>', '<i>I</i> = <i>UR</i>', '<i>I</i> = <i>R</i>/<i>U</i>', '<i>I</i> = <i>U</i> − <i>R</i>'], a: 0, uitleg: 'Deel door <i>R</i>.' },
    { id: 'o11', v: '<i>s</i> = ½<i>at</i>². Schrijf om naar <i>t</i>.', o: ['<i>t</i> = √(2<i>s</i>/<i>a</i>)', '<i>t</i> = 2<i>s</i>/<i>a</i>', '<i>t</i> = √(<i>s</i>/(2<i>a</i>))', '<i>t</i> = √(2<i>as</i>)'], a: 0, uitleg: '<i>t</i>² = 2<i>s</i>/<i>a</i> → <i>t</i> = √(2<i>s</i>/<i>a</i>).' },
    { id: 'o12', v: '<i>Q</i> = <i>cm</i>Δ<i>T</i>. Schrijf om naar Δ<i>T</i>.', o: ['Δ<i>T</i> = <i>Q</i>/(<i>cm</i>)', 'Δ<i>T</i> = <i>Qcm</i>', 'Δ<i>T</i> = <i>cm</i>/<i>Q</i>', 'Δ<i>T</i> = <i>Q</i>/<i>c</i> − <i>m</i>'], a: 0, uitleg: 'Deel door <i>c</i> en door <i>m</i>.' },
    { id: 'o13', v: 'Σ<i>W</i> = ½<i>mv</i><sub>e</sub>² − ½<i>mv</i><sub>b</sub>². Schrijf om naar <i>v</i><sub>e</sub>.', o: ['<i>v</i><sub>e</sub> = √(<i>v</i><sub>b</sub>² + 2Σ<i>W</i>/<i>m</i>)', '<i>v</i><sub>e</sub> = <i>v</i><sub>b</sub> + √(2Σ<i>W</i>/<i>m</i>)', '<i>v</i><sub>e</sub> = √(2Σ<i>W</i>/<i>m</i>) − <i>v</i><sub>b</sub>', '<i>v</i><sub>e</sub> = √(<i>v</i><sub>b</sub>² + Σ<i>W</i>/(2<i>m</i>))'], a: 0, fb: [null, 'Je mag de wortel niet over een som verdelen: √(a + b) ≠ √a + √b.', 'Ook hier is de wortel verkeerd verdeeld.', 'De ½ wordt × 2, niet ÷ 2.'], uitleg: '½<i>mv</i><sub>e</sub>² = Σ<i>W</i> + ½<i>mv</i><sub>b</sub>² → <i>v</i><sub>e</sub>² = <i>v</i><sub>b</sub>² + 2Σ<i>W</i>/<i>m</i>.' },
    { id: 'o14', v: '<i>T</i> = 2π√(<i>m</i>/<i>C</i>). Schrijf om naar <i>C</i>.', o: ['<i>C</i> = 4π²<i>m</i>/<i>T</i>²', '<i>C</i> = 2π<i>m</i>/<i>T</i>', '<i>C</i> = <i>m</i>/(4π²<i>T</i>²)', '<i>C</i> = 4π²<i>T</i>²/<i>m</i>'], a: 0, uitleg: 'Kwadrateer: <i>T</i>² = 4π²<i>m</i>/<i>C</i>. × <i>C</i> en ÷ <i>T</i>²: <i>C</i> = 4π²<i>m</i>/<i>T</i>².' },
    { id: 'o15', v: '<i>F</i> = <i>G</i>·<i>mM</i>/<i>r</i>². Schrijf om naar <i>r</i>.', o: ['<i>r</i> = √(<i>GmM</i>/<i>F</i>)', '<i>r</i> = <i>GmM</i>/<i>F</i>', '<i>r</i> = √(<i>F</i>/(<i>GmM</i>))', '<i>r</i> = (<i>GmM</i>/<i>F</i>)²'], a: 0, uitleg: '<i>r</i>² = <i>GmM</i>/<i>F</i> → wortel.' },
    { id: 'o16', v: '<i>P</i> = <i>Fv</i>. Schrijf om naar <i>v</i>.', o: ['<i>v</i> = <i>P</i>/<i>F</i>', '<i>v</i> = <i>PF</i>', '<i>v</i> = <i>F</i>/<i>P</i>', '<i>v</i> = √(<i>P</i>/<i>F</i>)'], a: 0, uitleg: 'Deel door <i>F</i>.' },
    { id: 'o17', v: '<i>mgh</i> = ½<i>mv</i>². Schrijf om naar <i>v</i>.', o: ['<i>v</i> = √(2<i>gh</i>)', '<i>v</i> = 2<i>gh</i>', '<i>v</i> = √(<i>gh</i>/2)', '<i>v</i> = √(2<i>mgh</i>)'], a: 0, uitleg: 'Deel door <i>m</i> (valt weg), × 2, wortel: <i>v</i> = √(2<i>gh</i>).' },
    { id: 'o18', v: '½<i>Cu</i>² = <i>mgh</i>. Schrijf om naar <i>C</i>.', o: ['<i>C</i> = 2<i>mgh</i>/<i>u</i>²', '<i>C</i> = <i>mgh</i>/(2<i>u</i>²)', '<i>C</i> = 2<i>mgh</i>/<i>u</i>', '<i>C</i> = <i>u</i>²/(2<i>mgh</i>)'], a: 0, uitleg: '× 2 en ÷ <i>u</i>².' }
  ]},

  /* ═══════════ 2 · EENHEDEN UIT FORMULES ═══════════ */
  { id: 'eenheden', naam: 'Eenheden bepalen', ic: '📏', info: 'Leid de eenheid van een grootheid af uit een formule.',
    items: [
    { id: 'e01', v: 'Wat is de joule in SI-grondeenheden? (gebruik E<sub>k</sub> = ½<i>mv</i>²)', o: ['kg m² s⁻²', 'kg m s⁻²', 'kg m² s⁻¹', 'kg s⁻²'], a: 0, uitleg: 'kg × (m s⁻¹)² = kg m² s⁻².' },
    { id: 'e02', v: 'Wat is de newton in SI-grondeenheden? (gebruik <i>F</i> = <i>ma</i>)', o: ['kg m s⁻²', 'kg m² s⁻²', 'kg s⁻²', 'kg m s⁻¹'], a: 0, uitleg: 'kg × m s⁻² = kg m s⁻².' },
    { id: 'e03', v: 'Wat is de watt in SI-grondeenheden? (gebruik <i>P</i> = <i>E</i>/<i>t</i>)', o: ['kg m² s⁻³', 'kg m² s⁻²', 'kg m s⁻³', 'kg m² s⁻¹'], a: 0, uitleg: 'J s⁻¹ = kg m² s⁻² × s⁻¹ = kg m² s⁻³.' },
    { id: 'e04', v: 'Wat is de eenheid van de veerconstante in grondeenheden? (<i>F</i> = <i>Cu</i>)', o: ['kg s⁻²', 'kg m s⁻²', 'kg m⁻¹', 'N m'], a: 0, uitleg: 'N m⁻¹ = kg m s⁻² / m = kg s⁻².' },
    { id: 'e05', v: 'Voor de luchtweerstand geldt <i>F</i><sub>w</sub> = <i>kv</i>². Wat is de eenheid van <i>k</i>?', o: ['kg m⁻¹', 'kg m s⁻²', 'N s m⁻¹', 'kg s⁻¹'], a: 0, fb: [null, 'Dat is de newton zelf.', 'Dat zou gelden bij <i>F</i> = <i>kv</i>.', 'Dat zou gelden bij <i>F</i> = <i>kv</i>.'], uitleg: '<i>k</i> = <i>F</i>/<i>v</i>² → kg m s⁻² / (m² s⁻²) = kg m⁻¹ (= N s² m⁻²).' },
    { id: 'e06', v: 'Voor een kleine weerstandskracht geldt <i>F</i> = <i>bv</i>. Wat is de eenheid van <i>b</i>?', o: ['kg s⁻¹', 'kg m⁻¹', 'kg m s⁻¹', 'N m s⁻¹'], a: 0, uitleg: '<i>b</i> = <i>F</i>/<i>v</i> → kg m s⁻² / (m s⁻¹) = kg s⁻¹ (= N s m⁻¹).' },
    { id: 'e07', v: 'Wat is de eenheid van de stookwaarde <i>r</i><sub>m</sub> in grondeenheden?', o: ['m² s⁻²', 'kg m² s⁻²', 'J kg', 'kg m⁻³'], a: 0, uitleg: 'J kg⁻¹ = kg m² s⁻² / kg = m² s⁻².' },
    { id: 'e08', v: 'Wat is de eenheid van de soortelijke warmte <i>c</i> in <i>Q</i> = <i>cm</i>Δ<i>T</i>?', o: ['J kg⁻¹ K⁻¹', 'J kg K', 'J K⁻¹', 'kg K J⁻¹'], a: 0, uitleg: '<i>c</i> = <i>Q</i>/(<i>m</i>Δ<i>T</i>) → J/(kg·K).' },
    { id: 'e09', v: 'Wat is de eenheid van <i>G</i> in <i>F</i> = <i>G</i>·<i>mM</i>/<i>r</i>²?', o: ['N m² kg⁻²', 'N kg² m⁻²', 'N m kg⁻¹', 'kg m s⁻²'], a: 0, uitleg: '<i>G</i> = <i>Fr</i>²/(<i>mM</i>) → N m² kg⁻².' },
    { id: 'e10', v: 'Wat is de eenheid van druk <i>p</i> = <i>F</i>/<i>A</i> in grondeenheden?', o: ['kg m⁻¹ s⁻²', 'kg m s⁻²', 'kg m⁻² s⁻²', 'N m²'], a: 0, uitleg: 'N m⁻² = kg m s⁻² / m² = kg m⁻¹ s⁻².' },
    { id: 'e11', v: 'Welke formule klopt qua eenheden?', o: ['<i>v</i> = √(2<i>gh</i>)', '<i>v</i> = 2<i>gh</i>', '<i>v</i> = √(2<i>h</i>/<i>g</i>)', '<i>v</i> = <i>gh</i>'], a: 0, fb: [null, 'Eenheid m² s⁻², geen snelheid.', 'Eenheid s: dat is een tijd.', 'Eenheid m² s⁻².'], uitleg: '√(m s⁻² · m) = √(m² s⁻²) = m s⁻¹.' },
    { id: 'e12', v: 'Welke eenheid heeft <i>F</i>·<i>v</i>?', o: ['W', 'J', 'N s', 'kg m s⁻¹'], a: 0, uitleg: 'N × m s⁻¹ = J s⁻¹ = W.' },
    { id: 'e13', v: 'Welke eenheid heeft ½<i>F</i><sub>eind</sub><i>u</i>?', o: ['J', 'N m⁻¹', 'W', 'N'], a: 0, uitleg: 'N × m = J. De ½ heeft geen eenheid.' },
    { id: 'e14', v: 'Je berekent <i>t</i> = √(2<i>s</i>/<i>a</i>). Welke eenheid krijg je?', o: ['s', 's²', 'm s⁻¹', 'm'], a: 0, uitleg: '√(m / (m s⁻²)) = √(s²) = s.' },
    { id: 'e15', v: 'De constante van Planck <i>h</i> volgt uit <i>E</i> = <i>hf</i>. Wat is de eenheid van <i>h</i>?', o: ['J s', 'J s⁻¹', 'J Hz', 'W'], a: 0, uitleg: '<i>h</i> = <i>E</i>/<i>f</i> → J / s⁻¹ = J s.' }
  ]},

  /* ═══════════ 3 · OPPERVLAKTE EN RAAKLIJN ═══════════ */
  { id: 'diagrammen', naam: 'Oppervlakte en raaklijn', ic: '📈', info: 'Wat betekenen de oppervlakte en de steilheid (raaklijn) in een diagram?',
    items: [
    { id: 'd01', v: 'Wat stelt de oppervlakte onder een (<i>v</i>,<i>t</i>)-diagram voor?', o: ['De verplaatsing', 'De versnelling', 'De kracht', 'De snelheid'], a: 0, uitleg: '<i>v</i> × <i>t</i> = <i>s</i>.' },
    { id: 'd02', v: 'Wat stelt de steilheid van een (<i>v</i>,<i>t</i>)-diagram voor?', o: ['De versnelling', 'De verplaatsing', 'De snelheid', 'De kracht'], a: 0, uitleg: 'Δ<i>v</i>/Δ<i>t</i> = <i>a</i>.' },
    { id: 'd03', v: 'Wat stelt de steilheid van een (<i>x</i>,<i>t</i>)-diagram voor?', o: ['De snelheid', 'De versnelling', 'De verplaatsing', 'De arbeid'], a: 0, uitleg: 'Δ<i>x</i>/Δ<i>t</i> = <i>v</i>.' },
    { id: 'd04', v: 'Wat stelt de oppervlakte onder een (<i>a</i>,<i>t</i>)-diagram voor?', o: ['De snelheidsverandering', 'De verplaatsing', 'De kracht', 'De arbeid'], a: 0, uitleg: '<i>a</i> × <i>t</i> = Δ<i>v</i>.' },
    { id: 'd05', v: 'Wat stelt de oppervlakte onder een (<i>F</i>,<i>u</i>)-diagram voor?', o: ['De arbeid (veerenergie)', 'De veerconstante', 'De uitrekking', 'Het vermogen'], a: 0, uitleg: '<i>F</i> × <i>u</i> = <i>W</i>.' },
    { id: 'd06', v: 'Wat stelt de steilheid van een (<i>F</i>,<i>u</i>)-diagram van een veer voor?', o: ['De veerconstante <i>C</i>', 'De arbeid', 'De veerenergie', 'De massa'], a: 0, uitleg: 'Δ<i>F</i>/Δ<i>u</i> = <i>C</i>.' },
    { id: 'd07', v: 'Wat stelt de oppervlakte onder een (<i>P</i>,<i>t</i>)-diagram voor?', o: ['De energie', 'De kracht', 'Het rendement', 'De snelheid'], a: 0, uitleg: '<i>P</i> × <i>t</i> = <i>E</i>.' },
    { id: 'd08', v: 'Wat stelt de steilheid van een (<i>E</i>,<i>t</i>)-diagram voor?', o: ['Het vermogen', 'De kracht', 'De arbeid', 'De snelheid'], a: 0, uitleg: 'Δ<i>E</i>/Δ<i>t</i> = <i>P</i>.' },
    { id: 'd09', v: 'Wat stelt de oppervlakte onder een (<i>I</i>,<i>t</i>)-diagram voor?', o: ['De lading', 'De spanning', 'De weerstand', 'Het vermogen'], a: 0, uitleg: '<i>I</i> × <i>t</i> = <i>Q</i> (lading in C).' },
    { id: 'd10', v: 'Hoe bepaal je de snelheid op één tijdstip in een kromme (<i>x</i>,<i>t</i>)-grafiek?', o: ['Teken de raaklijn op dat tijdstip en bepaal de steilheid daarvan', 'Lees <i>x</i> af en deel door <i>t</i>', 'Bepaal de oppervlakte tot dat tijdstip', 'Neem het hoogste punt van de grafiek'], a: 0, fb: [null, 'Dat geeft de gemiddelde snelheid vanaf <i>t</i> = 0.', 'De oppervlakte onder een (<i>x</i>,<i>t</i>)-grafiek heeft geen betekenis.', 'Dat zegt niets over de snelheid op dat moment.'], uitleg: 'Momentane snelheid = steilheid van de raaklijn = Δ<i>x</i>/Δ<i>t</i> van de raaklijn.' },
    { id: 'd11', v: 'Welke eenheid heeft de oppervlakte onder een (<i>v</i>,<i>t</i>)-diagram met <i>v</i> in m s⁻¹ en <i>t</i> in s?', o: ['m', 'm s⁻²', 'm s⁻¹', 's'], a: 0, uitleg: 'm s⁻¹ × s = m.' },
    { id: 'd12', v: 'De raaklijn aan een (<i>h</i>,<i>t</i>)-grafiek van een vallende bal is horizontaal. Wat betekent dat?', o: ['De snelheid is op dat moment 0', 'De versnelling is 0', 'De bal staat op de grond', 'De energie is 0'], a: 0, uitleg: 'Steilheid 0 → <i>v</i> = 0 (het hoogste punt).' }
  ],
    templates: [
    { id: 'd-vt-opp', titel: '(v,t): verplaatsing uit oppervlakte', gen(H) {
        const v1 = H.kies([4, 6, 8, 10, 12]), t1 = H.kies([2, 3, 4]), t2 = t1 + H.kies([4, 6, 8]), t3 = t2 + H.kies([2, 3, 4]);
        const s = 0.5 * v1 * t1 + v1 * (t2 - t1) + 0.5 * v1 * (t3 - t2);
        const fig = H.svgGrafiek({ x: { max: 18, stap: 1, lab: 't (s)', elke: 2 }, y: { max: 14, stap: 1, lab: 'v (m/s)', elke: 2 }, lijnen: [[[0, 0], [t1, v1], [t2, v1], [t3, 0]]], vul: t3 });
        return { tekst: 'Het (<i>v</i>,<i>t</i>)-diagram hoort bij een karretje dat optrekt, constant rijdt en afremt.<br>Bepaal de totale verplaatsing.', fig, antw: s, dim: 'L', sig: 2, eenheid: 'm',
          uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram'], '<i>s</i>', ['<i>s</i> = oppervlakte onder de grafiek', `= ½·${v1}·${t1} + ${v1}·${t2 - t1} + ½·${v1}·${t3 - t2} = ${s} m`]) }; } },
    { id: 'd-vt-steil', titel: '(v,t): versnelling uit steilheid', gen(H) {
        const v0 = H.kies([0, 2, 4]), v1 = v0 + H.kies([6, 8, 10]), t1 = H.kies([4, 5, 8]); const a = (v1 - v0) / t1;
        const fig = H.svgGrafiek({ x: { max: 10, stap: 0.5, lab: 't (s)', elke: 2 }, y: { max: 16, stap: 1, lab: 'v (m/s)', elke: 2 }, lijnen: [[[0, v0], [t1, v1], [10, v1]]] });
        return { tekst: 'Bepaal met het diagram de versnelling tijdens het optrekken.', fig, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
          uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram'], '<i>a</i>', ['<i>a</i> = steilheid = Δ<i>v</i>/Δ<i>t</i>', `= (${v1} − ${v0}) / ${t1} = ${H.f(a, 3)} m s⁻²`]) }; } },
    { id: 'd-xt-raak', titel: '(x,t): snelheid met raaklijn', gen(H) {
        const a = H.kies([0.5, 0.8, 1.0, 1.2]), t0 = H.kies([4, 5, 6]); const T = 8, x = t => 0.5 * a * t * t; const pts = []; for (let t = 0; t <= T + 1e-9; t += 0.1) pts.push([t, x(t)]);
        const v = a * t0, xmax = [20, 40, 50].find(m => m >= x(T)); const tEnd = Math.min(T, t0 + (xmax - x(t0)) / v);
        const fig = H.svgGrafiek({ x: { max: T, stap: 0.5, lab: 't (s)', elke: 2 }, y: { max: xmax, stap: xmax / 20, lab: 'x (m)', elke: 4 }, lijnen: [pts], raak: [[t0 / 2, 0], [tEnd, x(t0) + v * (tEnd - t0)]] });
        return { tekst: `In het (<i>x</i>,<i>t</i>)-diagram van een versnellende auto is de raaklijn op <i>t</i> = ${t0} s getekend (stippellijn).<br>Bepaal de snelheid op <i>t</i> = ${t0} s.`, fig, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.06,
          uitleg: H.uitw(['raaklijn op <i>t</i> = ' + t0 + ' s'], '<i>v</i>', ['<i>v</i> = steilheid van de raaklijn = Δ<i>x</i>/Δ<i>t</i>', `De raaklijn snijdt de <i>t</i>-as bij ${H.f(t0 / 2, 2)} s en gaat door (${t0} s; ${H.f(x(t0), 3)} m)`, `<i>v</i> = ${H.f(x(t0), 3)} / ${H.f(t0 / 2, 2)} = ${H.f(v, 2)} m s⁻¹`, '<span class="let">Kies twee punten ver uit elkaar op de raaklijn; je antwoord mag 6% afwijken.</span>']) }; } },
    { id: 'd-fu-steil', titel: '(F,u): veerconstante uit steilheid', gen(H) {
        const C = H.kies([20, 25, 40, 50, 80]), umax = H.kies([8, 10, 12]); const Fmax = C * umax / 100;
        const fig = H.svgGrafiek({ x: { max: 14, stap: 0.5, lab: 'u (cm)', elke: 2 }, y: { max: Math.ceil(Fmax * 1.2), stap: Math.ceil(Fmax * 1.2) / 20, lab: 'F (N)', elke: 4 }, lijnen: [[[0, 0], [umax, Fmax]]] });
        return { tekst: 'Het diagram geeft de veerkracht als functie van de uitrekking.<br>Bepaal de veerconstante.', fig, antw: C, dim: 'C', sig: 2, eenheid: 'N m⁻¹', marge: 0.04,
          uitleg: H.uitw(['(<i>F</i>,<i>u</i>)-diagram'], '<i>C</i>', ['<i>C</i> = steilheid = Δ<i>F</i>/Δ<i>u</i>', `= ${H.f(Fmax, 3)} N / ${H.f(umax / 100, 2)} m = ${C} N m⁻¹`, '<span class="let">Let op: zet cm om naar m.</span>']) }; } },
    { id: 'd-at-opp', titel: '(a,t): snelheidsverandering', gen(H) {
        const a1 = H.kies([2, 3, 4]), t1 = H.kies([3, 4, 5]), t2 = t1 + H.kies([2, 3, 4]); const dv = a1 * t1 + 0.5 * a1 * (t2 - t1);
        const fig = H.svgGrafiek({ x: { max: 10, stap: 0.5, lab: 't (s)', elke: 2 }, y: { max: 5, stap: 0.25, lab: 'a (m/s²)', elke: 4 }, lijnen: [[[0, a1], [t1, a1], [t2, 0], [10, 0]]], vul: t2 });
        return { tekst: 'Een auto staat op <i>t</i> = 0 stil. Het diagram geeft de versnelling.<br>Bepaal de snelheid die de auto uiteindelijk heeft.', fig, antw: dv, dim: 'v', sig: 2, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
          uitleg: H.uitw(['(<i>a</i>,<i>t</i>)-diagram, <i>v</i><sub>0</sub> = 0'], '<i>v</i>', ['Δ<i>v</i> = oppervlakte onder de (<i>a</i>,<i>t</i>)-grafiek', `= ${a1}·${t1} + ½·${a1}·${t2 - t1} = ${H.f(dv, 3)} m s⁻¹`]) }; } }
  ]},

  /* ═══════════ 4 · SIGNIFICANTIE ═══════════ */
  { id: 'significantie', naam: 'Significantie', ic: '🎯', info: 'Significante cijfers tellen, afronden en het juiste aantal in je antwoord.',
    items: [
    { id: 's01', v: 'Hoeveel significante cijfers heeft 0,0450?', o: ['3', '2', '4', '5'], a: 0, fb: [null, 'De 0 aan het eind telt wél mee.', 'Nullen vóór het eerste cijfer tellen niet mee.', 'Nullen vooraan tellen niet.'], uitleg: 'Nullen vooraan tellen niet; de 0 achteraan wel: 4, 5, 0 → 3.' },
    { id: 's02', v: 'Hoeveel significante cijfers heeft 3,20·10³?', o: ['3', '2', '4', '6'], a: 0, uitleg: 'Alleen de cijfers vóór ·10ⁿ tellen: 3, 2, 0.' },
    { id: 's03', v: 'Hoeveel significante cijfers heeft 2005?', o: ['4', '2', '3', '1'], a: 0, uitleg: 'Nullen tussen andere cijfers tellen altijd mee.' },
    { id: 's04', v: 'Hoeveel significante cijfers heeft 0,008?', o: ['1', '3', '4', '0'], a: 0, uitleg: 'Alleen de 8 telt.' },
    { id: 's05', v: 'Welke regel geldt bij vermenigvuldigen en delen?', o: ['Het antwoord krijgt evenveel significante cijfers als het gegeven met de minste significante cijfers', 'Het antwoord krijgt evenveel decimalen als het gegeven met de minste decimalen', 'Het antwoord krijgt altijd 3 significante cijfers', 'Het antwoord krijgt het aantal cijfers van de rekenmachine'], a: 0, fb: [null, 'Dat is de regel bij optellen en aftrekken.', 'Nee, dat hangt af van de gegevens.', 'Nee: afronden is nodig.'], uitleg: 'Vermenigvuldigen/delen: kleinste aantal significante cijfers.' },
    { id: 's06', v: 'Welke regel geldt bij optellen en aftrekken?', o: ['Het antwoord krijgt evenveel decimalen als het gegeven met de minste decimalen', 'Het antwoord krijgt evenveel significante cijfers als het gegeven met de minste', 'Het antwoord krijgt altijd 2 decimalen', 'Er geldt geen regel'], a: 0, uitleg: 'Bijv. 12,3 m + 4,56 m = 16,9 m (1 decimaal).' },
    { id: 's07', v: 'Je wilt 2500 m schrijven met 2 significante cijfers. Hoe doe je dat?', o: ['2,5·10³ m', '2500 m', '25·10² m', '2,500·10³ m'], a: 0, fb: [null, 'Hierbij is niet duidelijk hoeveel nullen meetellen.', 'Dit is ook 2 cijfers, maar ongebruikelijk; in de wetenschappelijke notatie staat 1 cijfer vóór de komma.', 'Dit zijn 4 significante cijfers.'], uitleg: 'Wetenschappelijke notatie maakt het aantal significante cijfers eenduidig.' },
    { id: 's08', v: 'Hoe ga je om met tussenantwoorden?', o: ['Rond niet af, of reken met een cijfer extra; rond pas het eindantwoord af', 'Rond elk tussenantwoord af op het juiste aantal cijfers', 'Rond tussenantwoorden af op hele getallen', 'Gebruik altijd 2 decimalen'], a: 0, uitleg: 'Tussentijds afronden geeft afrondfouten in je eindantwoord.' },
    { id: 's09', v: 'Je rekent met <i>m</i> = 2,0 kg en <i>g</i> = 9,81 m s⁻². Hoeveel significante cijfers krijgt <i>F</i><sub>z</sub> = <i>mg</i>?', o: ['2', '3', '1', '4'], a: 0, uitleg: '2,0 heeft 2, 9,81 heeft 3 → het kleinste aantal: 2. <i>F</i><sub>z</sub> = 20 N.' },
    { id: 's10', v: 'Wat is het verschil tussen 1,5 m en 1,50 m?', o: ['1,50 m is nauwkeuriger gemeten (op de cm)', 'Er is geen verschil', '1,5 m is nauwkeuriger', '1,50 m is langer'], a: 0, uitleg: 'Meer significante cijfers = nauwkeuriger meting.' }
  ],
    templates: [
    { id: 's-afronden', titel: 'Afronden', gen(H) {
        const n = H.kies([2, 3, 4]); const e = H.int(-4, 5); const r = Number((H.r(1, 9.99) * 10 ** e).toPrecision(6));
        const tekst = `Rond ${H.f(r, 6)} af op <b>${n}</b> significante cijfers.`;
        return { tekst, antw: r, dim: '-', sig: n, marge: 1e-9,
          uitleg: H.uitw([`getal = ${H.f(r, 6)}`], `${n} significante cijfers`, [`Tel ${n} cijfers vanaf het eerste cijfer dat geen 0 is, en kijk naar het volgende cijfer om af te ronden.`]) }; } },
    { id: 's-v', titel: 'Snelheid: zelf het aantal cijfers kiezen', gen(H) {
        const s = eenduidig(H, 50, 900, H.kies([2, 3, 4])), t = eenduidig(H, 3, 60, H.kies([2, 3])); const v = s.v / t.v, sig = Math.min(s.s, t.s);
        return { tekst: `Een fietser legt ${s.t} m af in ${t.t} s. Bereken de gemiddelde snelheid.`, antw: v, dim: 'v', sig, sigZelf: true, eenheid: 'm s⁻¹', sigUitleg: `${s.t} heeft ${s.s} en ${t.t} heeft ${t.s} significante cijfers; het antwoord krijgt het kleinste aantal: ${sig}.`,
          uitleg: H.uitw([`<i>s</i> = ${s.t} m (${s.s} sign. cijfers)`, `<i>t</i> = ${t.t} s (${t.s} sign. cijfers)`], '<i>v</i>', [`<i>v</i> = ${s.t} / ${t.t} = ${H.f(v, 5)}… m s⁻¹`, `Delen: kleinste aantal significante cijfers = ${sig}`]) }; } },
    { id: 's-ek', titel: 'E<sub>k</sub>: zelf het aantal cijfers kiezen', gen(H) {
        const m = eenduidig(H, 0.5, 90, H.kies([2, 3])), v = eenduidig(H, 1.0, 30, H.kies([2, 3, 4])); const E = 0.5 * m.v * v.v * v.v, sig = Math.min(m.s, v.s);
        return { tekst: `Een voorwerp van ${m.t} kg heeft een snelheid van ${v.t} m s⁻¹. Bereken de kinetische energie.`, antw: E, dim: 'E', sig, sigZelf: true, eenheid: 'J', sigUitleg: `${m.t} kg heeft ${m.s} en ${v.t} m s⁻¹ heeft ${v.s} significante cijfers; de ½ is exact en telt niet mee. Antwoord: ${sig} cijfers.`,
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg (${m.s})`, `<i>v</i> = ${v.t} m s⁻¹ (${v.s})`], 'E<sub>k</sub>', [`E<sub>k</sub> = ½ × ${m.t} × ${v.t}² = ${H.f(E, 5)}… J`, `Kleinste aantal significante cijfers: ${sig} (de ½ is een exact getal)`]) }; } },
    { id: 's-rho', titel: 'Dichtheid: zelf het aantal cijfers kiezen', gen(H) {
        const m = eenduidig(H, 20, 900, H.kies([2, 3, 4])), V = eenduidig(H, 5, 400, H.kies([2, 3])); const r = m.v / V.v * 1000, sig = Math.min(m.s, V.s);
        return { tekst: `Een blokje van ${m.t} g heeft een volume van ${V.t} cm³. Bereken de dichtheid in kg m⁻³.`, antw: r, dim: 'rho', sig, sigZelf: true, eenheid: 'kg m⁻³', sigUitleg: `${m.t} heeft ${m.s} en ${V.t} heeft ${V.s} significante cijfers → ${sig}.`,
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, m.s)} kg`, `<i>V</i> = ${V.t} cm³ = ${H.f(V.v * 1e-6, V.s)} m³`], 'ρ', [`ρ = <i>m</i>/<i>V</i> = ${H.f(r, 5)}… kg m⁻³`, `Afronden op ${sig} significante cijfers`]) }; } }
  ]}
  ]
};
