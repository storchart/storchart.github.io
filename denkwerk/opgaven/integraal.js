// Denkwerk – thema De integraal. Opbouw van een opgave: zie denkwerk/HANDLEIDING.md
// $…$ = formule, {{a|b}} = integraalteken met ondergrens a en bovengrens b. Id's nooit hernoemen.
(window.DENKWERK = window.DENKWERK || []).push({
  id: 'integraal',
  titel: 'De integraal',
  tekst: 'Heel veel kleine beetjes optellen. Van snelheid naar afstand, van kracht naar energie.',
  inleiding: `<p>Met een integraal <b>tel je oneindig veel kleine beetjes op</b>. In een diagram is dat de oppervlakte onder de grafiek. Je hebt hem nodig zodra iets onderweg verandert:</p>
    <ul>
      <li>afstand = snelheid × tijd, maar als <i>v</i> verandert: <i>s</i> = {{|}} <i>v</i> d<i>t</i></li>
      <li>arbeid = kracht × afstand, maar als <i>F</i> verandert: <i>W</i> = {{|}} <i>F</i> d<i>s</i></li>
      <li>aantal vervallen kernen = activiteit × tijd, maar als <i>A</i> verandert: {{|}} <i>A</i> d<i>t</i></li>
    </ul>
    <p>De integraal is het omgekeerde van de afgeleide. Neem steeds meer strookjes en kijk hoe de som naar de echte oppervlakte toe kruipt.</p>`,
  proef: 'strookjes',
  opgaven: [
    {
      id: 'int-lift', titel: 'De lift',
      uitleg: ['letters', 'primmachten', 'grenzen', 'maximum'],
      wis: 'primitieve van machten', nat: 'Beweging (vwo 4 H1)',
      intro: `<p>Een lift gaat omhoog en staat na 6,0 s weer stil. Onderweg geldt voor de snelheid:</p>
        <p class="form"><i>v</i>(<i>t</i>) = $1.2 t - 0.20 t^2$</p>
        <p>met <i>v</i> in m/s en <i>t</i> in seconde.</p>`,
      fig: { x: [0, 6], y: [0, 2], xl: 't (s)', yl: 'v (m/s)', f: t => 1.2 * t - .2 * t * t, vlak: [0, 6] },
      vraag: 'Hoeveel meter gaat de lift omhoog?',
      vars: { t: { b: [.5, 6] } },
      stappen: [
        { soort: 'formule', vraag: 'De lift start op hoogte 0. Geef de formule voor de hoogte als functie van de tijd.', links: '<i>h</i>(<i>t</i>) =', antw: '0.60t^2 - t^3/15',
          fout: [['1.2-0.40t', 'Je hebt gedifferentieerd. Dit is de versnelling. Je moet nu de andere kant op.'], ['1.2t^2-0.20t^3', 'Deel nog door de nieuwe exponent.'], ['0.60t^2-0.10t^3', 'De eerste term klopt. Bij <i>t</i>² deel je door 3, niet door 2.']],
          tol: .012,
          hints: ['Zoek een functie waarvan <i>v</i>(<i>t</i>) de afgeleide is.', 'De primitieve van <i>t</i>ⁿ is <i>t</i>ⁿ⁺¹/(<i>n</i> + 1). Breuken mag je gewoon laten staan.'],
          uitw: '<i>h</i>(<i>t</i>) = $1.2*t^2/2 - 0.20*t^3/3$ = $0.60 t^2 - t^3/15$. De integratieconstante is 0, want <i>h</i>(0) = 0.' },
        { soort: 'getal', vraag: 'Bereken hoeveel meter de lift omhoog gaat.', links: '<i>h</i> =', antw: 7.2, eh: 'm',
          hints: ['Na 6,0 s staat de lift stil. Vul die tijd in.'],
          uitw: '<i>h</i>(6,0) = 0,60·36 − 216/15 = 21,6 − 14,4 = <b>7,2 m</b>. Dat is de oppervlakte onder de grafiek.' },
        { soort: 'getal', vraag: 'Welk percentage van de maximale snelheid is de gemiddelde snelheid?', links: '', antw: 66.6667, eh: '%',
          fout: [[50, 'Dat geldt alleen bij een rechte lijn, zoals bij eenparig versnellen. Hier is de grafiek een parabool.'], [1.2, 'Dit is de gemiddelde snelheid in m/s. Vergelijk die nu met de maximale snelheid.'], [150, 'Je hebt de breuk omgedraaid.']],
          hints: ['Gemiddelde snelheid = afstand / tijd.', 'De snelheid is maximaal als <i>v</i>′(<i>t</i>) = 0, dus op <i>t</i> = 3,0 s.'],
          uitw: '<i>v</i><sub>gem</sub> = 7,2/6,0 = 1,2 m/s en <i>v</i><sub>max</sub> = <i>v</i>(3,0) = 1,8 m/s. Verhouding: 1,2/1,8 = <b>67%</b>.<br>Dat is altijd zo: een parabool vult precies twee derde van de rechthoek eromheen.' },
        { soort: 'keuze', vraag: 'Bij een andere lift is de rit even lang en de hoogte hetzelfde, maar hij rijdt de hele tijd met constante snelheid. Wat klopt er over de oppervlakte onder de (<i>v</i>,<i>t</i>)-grafiek?',
          opties: ['Die is even groot, want de hoogte is hetzelfde.', 'Die is groter, want de snelheid is meteen vanaf het begin hoog.', 'Die is kleiner, want de maximale snelheid is lager.', 'Dat kun je niet weten zonder de versnelling.'],
          hints: ['Wat stelt de oppervlakte onder een (<i>v</i>,<i>t</i>)-grafiek voor?'],
          uitw: 'De oppervlakte is de verplaatsing, en die is gelijk. Alleen de vorm verschilt: een rechthoek van 1,2 m/s hoog. Maar zo\'n lift zou bij de start een oneindig grote versnelling nodig hebben.' }
      ]
    },
    {
      id: 'int-katapult', titel: 'De katapult',
      uitleg: ['letters', 'primmachten', 'grenzen'],
      wis: 'primitieve van machten', nat: 'Energie (vwo 5 H8)',
      intro: `<p>Trek je een veer uit, dan wordt de kracht steeds groter: <i>F</i> = <i>Cu</i>. <i>W</i> = <i>F</i>·<i>s</i> mag je dan niet zomaar gebruiken, want welke <i>F</i> moet je invullen?</p>
        <p>Knip de uitrekking in kleine stukjes d<i>u</i>. Over elk stukje is de kracht bijna constant. Alles optellen geeft</p>
        <p class="form"><i>W</i> = {{0|<i>u</i>}} <i>F</i> d<i>u</i></p>`,
      fig: { x: [0, 1], y: [0, 1.1], xl: 'u', yl: 'F', kaal: true, f: x => x, vlak: [0, 1] },
      vraag: 'Waar komt de ½ in <i>E</i><sub>veer</sub> = ½<i>Cu</i>² vandaan, en wat als het elastiek zich niet als een veer gedraagt?',
      vars: { C: { b: [1, 9] }, k: { b: [1, 9] }, u: { b: [.5, 3] } },
      stappen: [
        { soort: 'formule', vraag: 'Bereken de integraal voor een gewone veer met <i>F</i> = <i>Cu</i>.', links: '<i>W</i> =', antw: 'C*u^2/2', vars: { C: { b: [1, 9] }, u: { b: [.5, 3] } },
          fout: [['C*u^2', 'Dit krijg je als de kracht de hele tijd maximaal is. Bij het begin is de kracht nog nul.'], ['C', 'Je hebt gedifferentieerd in plaats van geprimitiveerd.']],
          hints: ['Zoek de primitieve van <i>C</i>·<i>u</i> naar <i>u</i>.', 'Je kunt het ook zien in het diagram: de oppervlakte is een driehoek.'],
          uitw: '<i>W</i> = {{0|<i>u</i>}} <i>Cu</i> d<i>u</i> = $1/2*C*u^2$. De ½ is de ½ van een driehoek: gemiddeld is de kracht half zo groot als aan het eind.' },
        { soort: 'formule', vraag: 'Het elastiek van een katapult wordt stugger naarmate je verder trekt: <i>F</i> = <i>Cu</i> + <i>ku</i>³. Geef de formule voor de arbeid.', links: '<i>W</i> =', antw: 'C*u^2/2 + k*u^4/4',
          fout: [['C*u^2/2+k*u^3/3', 'De eerste term klopt. De exponent van de tweede term wordt 4.'], ['C*u^2/2+k*u^4', 'Deel de tweede term nog door de nieuwe exponent.'], ['C*u^2+k*u^4', 'Dit is <i>F</i>·<i>u</i>, met de hele tijd de maximale kracht.']],
          hints: ['Je mag de twee termen los van elkaar primitiveren.', 'De primitieve van <i>u</i>³ is <i>u</i>⁴/4.'],
          uitw: '<i>W</i> = {{0|<i>u</i>}} (<i>Cu</i> + <i>ku</i>³) d<i>u</i> = $1/2*C*u^2 + 1/4*k*u^4$' },
        { soort: 'getal', vraag: 'Voor deze katapult is <i>C</i> = 200 N/m en <i>k</i> = 4,0·10³ N/m³. Je trekt het elastiek 30 cm uit en schiet een steentje van 50 g weg. Bereken de snelheid van het steentje. Neem aan dat alle energie naar het steentje gaat.', links: '<i>v</i> =', antw: Math.sqrt(2 * 17.1 / .05), eh: 'm/s',
          fout: [[17.1, 'Dit is de arbeid in joule. Reken nu verder naar de snelheid.'], [Math.sqrt(2 * 9 / .05), 'Je hebt alleen de term met <i>C</i> meegenomen.'], [Math.sqrt(2 * 17.1 / 50), 'Reken de massa om naar kg.'], [Math.sqrt(17.1 / .05), 'Bij kinetische energie hoort een factor ½.']],
          hints: ['Bereken eerst de arbeid met <i>u</i> = 0,30 m.', 'De arbeid wordt kinetische energie: <i>W</i> = ½<i>mv</i>²'],
          uitw: '<i>W</i> = ½·200·0,30² + ¼·4,0·10³·0,30⁴ = 9,0 + 8,1 = 17,1 J<br><i>v</i> = √(2·17,1/0,050) = <b>26 m/s</b>' },
        { soort: 'keuze', vraag: 'Je trekt dezelfde katapult twee keer zo ver uit. Wat gebeurt er met de opgeslagen energie?',
          opties: ['Die wordt meer dan 4× zo groot, maar minder dan 16×.', 'Die wordt 2× zo groot, want je trekt 2× zo ver.', 'Die wordt precies 4× zo groot, net als bij een veer.', 'Die wordt meer dan 16× zo groot.'],
          hints: ['Bekijk de twee termen apart: wat gebeurt er met <i>u</i>² en met <i>u</i>⁴?'],
          uitw: 'De term met <i>u</i>² wordt 4× zo groot en de term met <i>u</i>⁴ 16×. Het totaal zit daartussenin.' }
      ]
    },
    {
      id: 'int-stuwdam', titel: 'De stuwdam',
      uitleg: ['letters', 'opstellen', 'primmachten', 'grenzen'],
      wis: 'primitieve van machten, zelf een integraal opstellen', nat: 'Krachten en druk',
      intro: `<p>Water drukt tegen een stuwdam. Op diepte <i>h</i> onder het wateroppervlak is de druk van het water <i>p</i> = <i>ρgh</i>. Voor de kracht op een stukje muur geldt <i>F</i> = <i>p</i>·<i>A</i>.</p>
        <p>De dam is <i>b</i> breed en het water staat <i>H</i> hoog. Onderin is de druk veel groter dan bovenin, dus één keer <i>p</i>·<i>A</i> uitrekenen kan niet.</p>`,
      dam: true,
      vraag: 'Hoe groot is de totale kracht van het water op de dam?',
      vars: { ρ: { b: [1, 5], ook: ['rho'] }, g: { b: [2, 12] }, b: { b: [1, 9] }, H: { b: [1, 9] } },
      stappen: [
        { soort: 'formule', vraag: 'Bekijk een smalle horizontale strook van de dam op diepte <i>h</i>, met hoogte d<i>h</i>. De kracht op deze strook is d<i>F</i> = … · d<i>h</i>. Wat moet er op de puntjes staan?', links: 'd<i>F</i>/d<i>h</i> =', antw: 'ρ*g*h*b',
          vars: { ρ: { b: [1, 5], ook: ['rho'] }, g: { b: [2, 12] }, h: { b: [1, 9] }, b: { b: [1, 9] } },
          fout: [['ρ*g*h', 'Dit is de druk. Voor de kracht heb je ook de oppervlakte van de strook nodig.']],
          hints: ['De strook heeft een oppervlakte van <i>b</i>·d<i>h</i>.', 'Kracht = druk × oppervlakte.'],
          uitw: 'd<i>F</i> = <i>p</i>·d<i>A</i> = <i>ρgh</i>·<i>b</i>·d<i>h</i>' },
        { soort: 'formule', vraag: 'Tel alle stroken op en geef de formule voor de totale kracht.', links: '<i>F</i> = {{0|<i>H</i>}} d<i>F</i> =', antw: 'ρ*g*b*H^2/2',
          fout: [['ρ*g*b*H^2', 'Dit krijg je als de druk overal zo groot is als onderin.'], ['ρ*g*b*H', 'Primitiveer <i>h</i> naar <i>h</i>, en vul daarna de grenzen 0 en <i>H</i> in.']],
          hints: ['Alleen <i>h</i> verandert. De rest mag je vóór de integraal zetten.', 'De primitieve van <i>h</i> is ½<i>h</i>².'],
          uitw: '<i>F</i> = <i>ρgb</i> {{0|<i>H</i>}} <i>h</i> d<i>h</i> = $1/2*ρ*g*b*H^2$' },
        { soort: 'getal', vraag: 'Een sluisdeur is 6,0 m breed en het water staat er aan één kant 8,0 m hoog tegenaan. De dichtheid van water is 1,0·10³ kg/m³. Bereken de kracht.', links: '<i>F</i> =', antw: .5 * 1000 * 9.81 * 6 * 64, eh: 'N',
          fout: [[1000 * 9.81 * 6 * 64, 'Je bent de factor ½ vergeten.'], [1.88352, 'Geef het antwoord in newton, bijvoorbeeld als 1,2·10^6.']],
          hints: ['Vul in: <i>ρ</i> = 1,0·10³, <i>g</i> = 9,81, <i>b</i> = 6,0 en <i>H</i> = 8,0. Een groot getal typ je als 1,2·10^6 of 1,2e6.'],
          uitw: '<i>F</i> = ½·1,0·10³·9,81·6,0·8,0² = <b>1,9·10⁶ N</b>. Dat is het gewicht van bijna 200 ton.' },
        { soort: 'formule', vraag: 'Bij een sluis staat er vaak aan beide kanten water: aan de ene kant <i>H</i><sub>1</sub> hoog, aan de andere kant <i>H</i><sub>2</sub>. Geef de formule voor de resulterende kracht op de deur (met <i>H</i><sub>1</sub> > <i>H</i><sub>2</sub>).', links: '<i>F</i><sub>res</sub> =', antw: 'ρ*g*b*(H1^2-H2^2)/2',
          vars: { ρ: { b: [1, 5], ook: ['rho'] }, g: { b: [2, 12] }, b: { b: [1, 9] }, H1: { b: [6, 9], s: ['H', '1'], ook: ['H₁'] }, H2: { b: [1, 5], s: ['H', '2'], ook: ['H₂'] } },
          fout: [['ρ*g*b*(H1-H2)^2/2', 'Het verschil van twee kwadraten is iets anders dan het kwadraat van het verschil.'], ['ρ*g*b*(H1^2+H2^2)/2', 'De krachten werken in tegengestelde richting.']],
          hints: ['Bereken de kracht van beide kanten apart. In welke richting werken ze?'],
          uitw: 'De krachten werken tegen elkaar in: <i>F</i><sub>res</sub> = $1/2*ρ*g*b*(H1^2-H2^2)$' },
        { soort: 'keuze', vraag: 'Achter dam P ligt een stuwmeer van 50 km lang. Achter dam Q ligt een meertje van 50 m lang. De dammen zijn even breed en het water staat even hoog. Welke dam moet sterker zijn?',
          opties: ['Ze moeten even sterk zijn.', 'Dam P, want daar ligt veel meer water achter.', 'Dam P, maar alleen als het water stroomt.', 'Dam Q, want daar kan het water minder goed weg.'],
          hints: ['Welke grootheden staan er in je formule, en welke niet?'],
          uitw: 'De lengte van het meer komt niet voor in ½<i>ρgbH</i>². Alleen de breedte van de dam en de waterhoogte tellen. Een smal, diep kanaal duwt dus net zo hard als een heel meer.' }
      ]
    },
    {
      id: 'int-ontsnappen', titel: 'Voor altijd weg',
      uitleg: ['letters', 'primmachten', 'grenzen', 'oneindig'],
      wis: 'primitieve van 1/r², grens naar oneindig', nat: 'Gravitatie (vwo 6 H13)',
      intro: `<p>Gooi je een steen omhoog, dan valt hij terug. Gooi je harder, dan komt hij hoger. Kun je zó hard gooien dat hij nooit meer terugkomt?</p>
        <p>Op afstand <i>r</i> van het middelpunt van een hemellichaam met massa <i>M</i> is de gravitatiekracht</p>
        <p class="form"><i>F</i> = $G M m/r^2$</p>
        <p>Die kracht wordt steeds kleiner, maar nooit nul.</p>`,
      fig: { x: [1, 5], y: [0, 1.1], xl: 'r', yl: 'F', kaal: true, f: r => 1 / r / r, vlak: [1, 5] },
      vraag: 'Hoe snel moet je vertrekken om nooit meer terug te vallen?',
      vars: { G: { b: [1, 5] }, M: { b: [1, 9] }, m: { b: [1, 9] }, R: { b: [1, 5] } },
      stappen: [
        { soort: 'formule', vraag: 'Bereken de arbeid die nodig is om een massa <i>m</i> van het oppervlak (<i>r</i> = <i>R</i>) oneindig ver weg te brengen.', links: '<i>W</i> = {{<i>R</i>|∞}} <i>F</i> d<i>r</i> =', antw: 'G*M*m/R',
          fout: [['-G*M*m/R', 'Kijk goed naar het teken bij het invullen van de grenzen: bovengrens min ondergrens. De arbeid is positief.'], ['G*M*m/R^2', 'Dit is de kracht aan het oppervlak. Je moet nog primitiveren.'], ['G*M*m/(3*R^3)', 'De primitieve van <i>r</i><sup>−2</sup> is −<i>r</i><sup>−1</sup>: de exponent gaat 1 <b>omhoog</b>.'], ['2*G*M*m/R^3', 'Je hebt gedifferentieerd in plaats van geprimitiveerd.']],
          hints: ['Schrijf 1/<i>r</i>² als <i>r</i><sup>−2</sup>. De primitieve is −<i>r</i><sup>−1</sup>.', 'Vul de grenzen in. Wat wordt 1/<i>r</i> als <i>r</i> oneindig groot wordt?'],
          uitw: '<i>W</i> = [−<i>GMm</i>/<i>r</i>] van <i>R</i> tot ∞ = 0 − (−<i>GMm</i>/<i>R</i>) = $G M m/R$.<br>Een oneindig lange weg, maar toch een eindige hoeveelheid energie. Daarom is de gravitatie-energie aan het oppervlak −<i>GMm</i>/<i>R</i>, met nul in het oneindige.' },
        { soort: 'formule', vraag: 'De arbeid komt uit de kinetische energie bij vertrek. Geef de formule voor de ontsnappingssnelheid.', links: '<i>v</i> =', antw: 'sqrt(2*G*M/R)', fn: ['√'],
          fout: [['sqrt(G*M/R)', 'Bij kinetische energie hoort een factor ½. (Dit is de snelheid van een cirkelbaan vlak boven het oppervlak.)'], ['2*G*M/R', 'Dit is <i>v</i>². Neem nog de wortel.']],
          hints: ['Stel ½<i>mv</i>² gelijk aan de arbeid.'],
          uitw: '½<i>mv</i>² = <i>GMm</i>/<i>R</i>. De massa <i>m</i> valt weg: <i>v</i> = $sqrt(2 G M/R)$. Een zandkorrel en een raket hebben dezelfde ontsnappingssnelheid.' },
        { soort: 'getal', vraag: 'Bereken de ontsnappingssnelheid van de maan. Zoek de gegevens op in BiNaS (tabel 7A en 31).', links: '<i>v</i> =', antw: Math.sqrt(2 * 6.674e-11 * 7.35e22 / 1.738e6) / 1000, eh: 'km/s',
          fout: [[Math.sqrt(2 * 6.674e-11 * 7.35e22 / 1.738e6), 'Dit is de snelheid in m/s. Geef hem in km/s.'], [Math.sqrt(2 * 6.674e-11 * 7.35e22 / 1.738e3) / 1000, 'Reken de straal om naar meter.'], [Math.sqrt(2 * 6.674e-11 * 5.972e24 / 6.371e6) / 1000, 'Dit is de ontsnappingssnelheid van de aarde.']],
          hints: ['<i>M</i> = 0,0735·10²⁴ kg en <i>R</i> = 1,738·10⁶ m', '<i>G</i> = 6,674·10⁻¹¹ N m² kg⁻²'],
          uitw: '<i>v</i> = √(2·6,674·10⁻¹¹·7,35·10²²/1,738·10⁶) = 2,38·10³ m/s = <b>2,38 km/s</b>. Voor de aarde is het 11,2 km/s. Daarom was terugkeren van de maan veel makkelijker dan vertrekken van de aarde.' },
        { soort: 'getal', vraag: 'Stel dat je de aarde (5,972·10²⁴ kg) steeds verder samenperst. Bij welke straal is de ontsnappingssnelheid gelijk aan de lichtsnelheid?', links: '<i>R</i> =', antw: 2 * 6.674e-11 * 5.972e24 / 2.998e8 ** 2 * 1000, eh: 'mm',
          fout: [[2 * 6.674e-11 * 5.972e24 / 2.998e8 ** 2, 'Dit is de straal in meter. Geef hem in millimeter.'], [2 * 6.674e-11 * 5.972e24 / 2.998e8 * 1000, 'De lichtsnelheid moet in het kwadraat.']],
          hints: ['Schrijf <i>v</i> = √(2<i>GM</i>/<i>R</i>) om naar <i>R</i> = 2<i>GM</i>/<i>v</i>².', '<i>c</i> = 2,998·10⁸ m/s'],
          uitw: '<i>R</i> = 2<i>GM</i>/<i>c</i>² = 2·6,674·10⁻¹¹·5,972·10²⁴/(2,998·10⁸)² = 8,87·10⁻³ m = <b>8,9 mm</b>. De aarde zou dan een zwart gat zijn ter grootte van een knikker. Eigenlijk heb je hier de relativiteitstheorie voor nodig, maar die geeft toevallig precies dezelfde formule.' },
        { soort: 'keuze', vraag: 'Een raket met een motor die blijft branden, vertrekt met 1 km/s van de aarde. Kan die raket ontsnappen?',
          opties: ['Ja, want de motor blijft energie toevoegen.', 'Nee, want 1 km/s is minder dan de ontsnappingssnelheid.', 'Ja, maar alleen als de raket heel licht is.', 'Nee, want de gravitatiekracht wordt nooit nul.'],
          hints: ['Welke aanname zat er in ½<i>mv</i>² = <i>W</i>?'],
          uitw: 'De ontsnappingssnelheid geldt voor iets dat na de start geen energie meer krijgt, zoals een gegooide steen. Met een motor die blijft duwen kom je er ook langzaam.' }
      ]
    },
    {
      id: 'int-injectie', titel: 'Straling in je lichaam',
      uitleg: ['letters', 'primexp', 'grenzen', 'oneindig', 'ln'],
      wis: 'primitieve van een exponentiële functie, grens naar oneindig', nat: 'Medische beeldvorming (vwo 5 H12)',
      intro: `<p>Voor een botscan krijgt een patiënt een stof met technetium-99m ingespoten. De activiteit neemt af volgens</p>
        <p class="form"><i>A</i>(<i>t</i>) = $A0*(1/2)^(t/th)$</p>
        <p>Je mag aannemen dat de patiënt niets van de stof uitplast. Voor de dosis moet je weten hoeveel kernen er in totaal vervallen, van nu tot in het oneindige.</p>`,
      fig: { x: [0, 5], y: [0, 1.1], xl: 't', yl: 'A', kaal: true, f: t => Math.pow(.5, t), vlak: [0, 5] },
      vraag: 'Hoeveel kernen vervallen er in totaal, en welke dosis geeft dat?',
      vars: { A0: { b: [2, 9], s: ['A', '0'], ook: ['A₀', 'Ao'] }, th: { b: [1, 4], s: ['t', '½'], ook: ['t½', 't1/2', 't(1/2)'] } },
      stappen: [
        { soort: 'formule', vraag: 'Bereken het totale aantal kernen dat vervalt.', links: '{{0|∞}} <i>A</i> d<i>t</i> =', antw: 'A0*th/ln(2)', fn: ['ln'],
          fout: [['-A0*th/ln(2)', 'Let op het teken: bovengrens min ondergrens, en ln(½) = −ln 2.'], ['A0*th', 'Bijna. Bij het primitiveren van <i>g</i><sup><i>t</i></sup> deel je door ln <i>g</i>.'], ['A0/(th*ln(2))', 'In de exponent staat <i>t</i>/<i>t</i><sub>½</sub>. Bij primitiveren deel je door 1/<i>t</i><sub>½</sub>.'], ['A0*th*ln(2)', 'Bij primitiveren deel je door ln <i>g</i> in plaats van ermee te vermenigvuldigen.']],
          hints: ['De primitieve van <i>g</i><sup><i>kt</i></sup> is <i>g</i><sup><i>kt</i></sup>/(<i>k</i>·ln <i>g</i>). Hier is <i>g</i> = ½ en <i>k</i> = 1/<i>t</i><sub>½</sub>.', 'Bij <i>t</i> = ∞ is (½)<sup><i>t</i>/<i>t</i>½</sup> gelijk aan 0, bij <i>t</i> = 0 gelijk aan 1. Bedenk dat ln(½) = −ln 2.'],
          uitw: '{{0|∞}} <i>A</i> d<i>t</i> = $A0*th/ln(2)$.<br>Controle: in het begin is <i>A</i><sub>0</sub> = (ln 2/<i>t</i><sub>½</sub>)·<i>N</i><sub>0</sub>, dus er staat precies <i>N</i><sub>0</sub>. Logisch: uiteindelijk vervallen alle kernen.' },
        { soort: 'getal', vraag: 'De patiënt krijgt een activiteit van 400 MBq ingespoten. De halveringstijd is 6,0 uur. Bereken hoeveel kernen er in totaal vervallen.', links: '<i>N</i> =', antw: 4e8 * 21600 / Math.LN2, eh: '',
          fout: [[4e8 * 6 / Math.LN2, 'Reken de halveringstijd om naar seconde.'], [4e8 * 21600, 'Je bent de factor ln 2 vergeten.'], [400 * 21600 / Math.LN2, 'MBq is 10⁶ Bq.']],
          hints: ['400 MBq = 4,00·10⁸ Bq en 6,0 uur = 2,16·10⁴ s', 'Een groot getal typ je als 1,2·10^6 of 1,2e6.'],
          uitw: '<i>N</i> = 4,00·10⁸ · 2,16·10⁴ / ln 2 = <b>1,2·10¹³</b> kernen' },
        { soort: 'getal', vraag: 'Per verval komt er 140 keV vrij. Daarvan neemt het lichaam 30% op; de rest gaat naar buiten en maakt de foto. De patiënt heeft een massa van 70 kg. Bereken de geabsorbeerde dosis.', links: '<i>D</i> =', antw: 4e8 * 21600 / Math.LN2 * .3 * 140e3 * 1.602e-19 / 70 * 1000, eh: 'mGy',
          fout: [[4e8 * 21600 / Math.LN2 * 140e3 * 1.602e-19 / 70 * 1000, 'Het lichaam neemt maar 30% van de energie op.'], [4e8 * 21600 / Math.LN2 * .3 * 140e3 * 1.602e-19 / 70, 'Dit is de dosis in gray. Geef hem in mGy.'], [4e8 * 21600 / Math.LN2 * .3 * 140 * 1.602e-19 / 70 * 1000, '140 keV is 140·10³ eV.']],
          hints: ['Dosis = opgenomen energie / massa.', '1 eV = 1,602·10⁻¹⁹ J, dus 140 keV = 2,24·10⁻¹⁴ J'],
          uitw: '<i>E</i> = 1,25·10¹³ · 0,30 · 2,24·10⁻¹⁴ = 0,084 J<br><i>D</i> = 0,084/70 = 1,2·10⁻³ Gy = <b>1,2 mGy</b>' },
        { soort: 'getal', vraag: 'Welk percentage van de totale dosis krijgt de patiënt in de eerste 12 uur?', links: '', antw: 75, eh: '%',
          fout: [[25, 'Dit is het deel dat na 12 uur nog moet komen.'], [50, 'Dat is na één halveringstijd.']],
          hints: ['Hoeveel halveringstijden zijn dat? Welk deel van de kernen is dan nog over?'],
          uitw: 'Na 2 halveringstijden is nog ¼ van de kernen over. Dus ¾ is al vervallen: <b>75%</b>. Hiervoor heb je de integraal niet eens nodig, want de oppervlakte onder de (<i>A</i>,<i>t</i>)-grafiek is het aantal vervallen kernen.' },
        { soort: 'keuze', vraag: 'Een andere stof heeft dezelfde beginactiviteit, maar een 2× zo grote halveringstijd. De energie per verval is gelijk. Wat betekent dat voor de dosis?',
          opties: ['Die wordt 2× zo groot, want er vervallen in totaal 2× zoveel kernen.', 'Die blijft gelijk, want de beginactiviteit en de energie per verval zijn gelijk.', 'Die wordt 2× zo klein, want de stof vervalt 2× zo langzaam.', 'Die wordt 4× zo groot.'],
          hints: ['Kijk naar je formule <i>A</i><sub>0</sub>·<i>t</i><sub>½</sub>/ln 2.'],
          uitw: 'De dosis is evenredig met <i>A</i><sub>0</sub>·<i>t</i><sub>½</sub>. Daarom kiezen ziekenhuizen stoffen met een korte halveringstijd: lang genoeg voor de scan, en daarna snel weg.' }
      ]
    },
    {
      id: 'int-kano', titel: 'De kano die nooit stopt',
      uitleg: ['letters', 'exp', 'ketting', 'primexp', 'oneindig', 'ln'],
      wis: 'afgeleide en primitieve van e-machten', nat: 'Kracht en beweging (vwo 4 H3)',
      intro: `<p>Je stopt met peddelen en laat je kano uitdrijven. De weerstandskracht van het water is bij lage snelheid evenredig met de snelheid: <i>F</i><sub>w</sub> = <i>kv</i>. Hoe langzamer je gaat, hoe kleiner de kracht die je afremt.</p>
        <p>Volgens Newton geldt dan <i>m</i>·<i>v</i>′(<i>t</i>) = −<i>k</i>·<i>v</i>(<i>t</i>). De snelheid is dus een functie waarvan de afgeleide op zichzelf lijkt. Dat is een e-macht:</p>
        <p class="form"><i>v</i>(<i>t</i>) = $v0*e^(-k*t/m)$</p>`,
      fig: { x: [0, 5], y: [0, 1.1], xl: 't', yl: 'v', kaal: true, f: t => Math.exp(-t) },
      vraag: 'De snelheid wordt volgens deze formule nooit precies nul. Hoe ver drijft de kano dan?',
      vars: { v0: { b: [1, 5], s: ['v', '0'], ook: ['v₀', 'vo'] }, k: { b: [1, 5] }, m: { b: [1, 5] }, t: { b: [.1, 3] } },
      stappen: [
        { soort: 'formule', vraag: 'Controleer de oplossing: differentieer <i>v</i>(<i>t</i>) en geef de formule voor de versnelling.', links: '<i>a</i>(<i>t</i>) =', antw: '-k/m*v0*e^(-k*t/m)', fn: ['e^'],
          fout: [['k/m*v0*e^(-k*t/m)', 'Let op het teken: de kano remt af.'], ['v0*e^(-k*t/m)', 'Je bent de kettingregel vergeten.'], ['-k*v0*e^(-k*t/m)', 'In de exponent staat −<i>kt</i>/<i>m</i>. Wat is daarvan de afgeleide?']],
          hints: ['De afgeleide van e<sup><i>ct</i></sup> is <i>c</i>·e<sup><i>ct</i></sup>.', 'Hier is <i>c</i> = −<i>k</i>/<i>m</i>.'],
          uitw: '<i>a</i>(<i>t</i>) = $-k/m*v0*e^(-k*t/m)$ = −(<i>k</i>/<i>m</i>)·<i>v</i>(<i>t</i>). Vermenigvuldig met <i>m</i> en je krijgt <i>ma</i> = −<i>kv</i>. Het klopt dus met Newton.' },
        { soort: 'formule', vraag: 'Bereken de afstand die de kano aflegt als je oneindig lang wacht.', links: '<i>s</i> = {{0|∞}} <i>v</i> d<i>t</i> =', antw: 'm*v0/k', vars: { v0: { b: [1, 5], s: ['v', '0'], ook: ['v₀', 'vo'] }, k: { b: [1, 5] }, m: { b: [1, 5] } },
          fout: [['-m*v0/k', 'Let op het teken: bovengrens min ondergrens.'], ['k*v0/m', 'Bij primitiveren <b>deel</b> je door de factor in de exponent.'], ['v0', 'Je bent de factor uit de exponent vergeten.']],
          hints: ['De primitieve van e<sup><i>ct</i></sup> is e<sup><i>ct</i></sup>/<i>c</i>.', 'Bij <i>t</i> = ∞ is de e-macht 0, bij <i>t</i> = 0 is hij 1.'],
          uitw: '<i>s</i> = [−(<i>mv</i><sub>0</sub>/<i>k</i>)·e<sup>−<i>kt</i>/<i>m</i></sup>] van 0 tot ∞ = $m*v0/k$. Een eindige afstand, ook al stopt de kano volgens de formule nooit.' },
        { soort: 'getal', vraag: 'De kano met jou erin heeft een massa van 90 kg. Je stopt met peddelen bij 2,5 m/s en <i>k</i> = 15 kg/s. Bereken hoe ver je komt.', links: '<i>s</i> =', antw: 15, eh: 'm',
          hints: ['Vul je formule in.'],
          uitw: '<i>s</i> = 90·2,5/15 = <b>15 m</b>' },
        { soort: 'getal', vraag: 'Bereken na hoeveel seconde de snelheid is gehalveerd.', links: '<i>t</i> =', antw: 6 * Math.LN2, eh: 's',
          fout: [[6, 'Dan is de snelheid 1/e van het begin, ongeveer 37%.'], [3, 'De snelheid neemt niet gelijkmatig af. Los e<sup>−<i>kt</i>/<i>m</i></sup> = ½ op.']],
          hints: ['Los op: e<sup>−<i>kt</i>/<i>m</i></sup> = ½.', 'Neem links en rechts de natuurlijke logaritme: −<i>kt</i>/<i>m</i> = −ln 2.'],
          uitw: '<i>t</i> = (<i>m</i>/<i>k</i>)·ln 2 = 6,0·0,693 = <b>4,2 s</b>. Dit is een halveringstijd, net als bij radioactief verval. Het is ook dezelfde wiskunde: hoe snel iets afneemt is evenredig met wat er nog is.' },
        { soort: 'keuze', vraag: 'In het echt staat een kano na een tijdje wél stil. Wat is daarvoor de beste verklaring?',
          opties: ['Het model klopt niet meer bij heel lage snelheid; kleine stromingen en wind tellen dan mee.', 'Het model is goed, maar de integraal is verkeerd berekend; de afstand moet oneindig groot zijn.', 'De integraal is verkeerd berekend.', 'De massa van de kano wordt onderweg kleiner, en een lichte kano staat eerder stil.'],
          hints: ['De formule is afgeleid uit de aanname <i>F</i><sub>w</sub> = <i>kv</i>. Geldt die altijd?'],
          uitw: 'Een formule is zo goed als de aannames erachter. Als de snelheid bijna nul is, bepalen wind en stroming wat er gebeurt. De voorspelde afstand van 15 m verandert daar nauwelijks door.' }
      ]
    }
  ]
});
