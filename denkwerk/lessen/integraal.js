// Denkwerk – leerroute bij het thema De integraal: introductie, instaptest, lessen, naslag en extra hulp bij de opgaven.
// Laden ná opgaven/integraal.js, lessen/differentiaalvergelijking.js en lessen/afgeleide.js (drie gedeelde lessen). Id's (itl-…, int-test) nooit hernoemen en geen vragen tussenvoegen.
(() => {
  const th = window.DENKWERK.find(t => t.id === 'integraal'), { tabel, keuze, getal, formule, deel, koppel } = window.LES;
  const x = { b: [.5, 3] }, t = { b: [.2, 3] };

  /* ═══ introductie ═══ */
  th.start = 'Je hoeft nog nooit een integraal te hebben gezien: de lessen beginnen bij nul. Heb je het thema De afgeleide al gedaan, dan ben je hier sneller klaar.';
  th.inleiding = `<h2>Waar gaat dit over?</h2>
    <p>Rijd je 2 uur lang precies 80 km/h, dan is de afstand 80 × 2 = 160 km. Maar in het echt verandert je snelheid steeds. Welke snelheid vul je dan in? Het antwoord: geen enkele. Je knipt de rit in heel korte stukjes, rekent elk stukje apart uit en <b>telt alles op</b>. Dat is een <b>integraal</b>.</p>
    <h2>Wanneer gebruik je dit?</h2>
    <p>Als je twee dingen met elkaar moet vermenigvuldigen, maar een van de twee verandert onderweg:</p>
    ${tabel(['Je zoekt', 'Normaal', 'Maar nu verandert'], [
      ['de afstand van een lift', 'snelheid × tijd', 'de snelheid'],
      ['de energie in een gespannen elastiek', 'kracht × afstand', 'de kracht'],
      ['de kracht van water op een stuwdam', 'druk × oppervlakte', 'de druk: onderin is die groter'],
      ['het aantal kernen dat vervalt', 'activiteit × tijd', 'de activiteit'],
    ])}
    <p>In een grafiek is een integraal de <b>oppervlakte onder de lijn</b>.</p>
    <p>Soms heb je het <b>niet</b> nodig. Blijft alles gelijk, of loopt de lijn recht, dan kun je de oppervlakte gewoon uitrekenen als rechthoek of driehoek.</p>`;
  th.voorbeeld = `<h2>Een voorbeeld: een raceauto trekt op</h2>
    <p>De eerste 5 seconden geldt voor de snelheid <i>v</i>(<i>t</i>) = 0,6<i>t</i>², met <i>v</i> in m/s. Hoe ver komt de auto?</p>
    <p><b>Stap 1: knip in stukjes.</b> Doe alsof de snelheid binnen een stukje gelijk blijft: neem de snelheid aan het begin van dat stukje. Met stukjes van 1 s krijg je 0 + 0,6 + 2,4 + 5,4 + 9,6 = 18 m.</p>
    <p><b>Stap 2: maak de stukjes kleiner.</b></p>
    ${tabel(['Breedte van een stukje', 'Alles samen'], [['1 s', '18,0 m'], ['0,5 s', '21,4 m'], ['0,1 s', '24,3 m'], ['0,01 s', '24,9 m']])}
    <p>De uitkomst gaat naar 25 m.</p>
    <p><b>Stap 3: gebruik de regel.</b> Met de lessen hieronder doe je dit in één keer:</p>
    <p class="form"><i>s</i> = {{0|5}} 0,6<i>t</i>² d<i>t</i> = 0,2 · 5³ = 25 m</p>
    <p>Je hoeft dit nog niet te kunnen. Na les 4 wel.</p>`;
  th.proeftekst = '<h2>Probeer het zelf</h2><p>Dit is de (<i>v</i>,<i>t</i>)-grafiek van een ritje. Elk strookje is snelheid × tijd, dus een stukje afstand. Neem steeds meer strookjes en kijk hoe de som naar de echte afstand toe kruipt.</p>';

  /* ═══ instaptest ═══ */
  th.test = { id: 'int-test', titel: 'Instaptest', stappen: [
    { les: 'itl-opp', vraag: 'Wat stelt de oppervlakte onder een (<i>v</i>,<i>t</i>)-grafiek voor?', opties: ['De verplaatsing', 'De versnelling', 'De gemiddelde snelheid', 'De kracht'] },
    { les: 'dvl-1', vraag: 'Wat is de afgeleide van 3<i>t</i>² + 4?', opties: ['6<i>t</i>', '6<i>t</i> + 4', '3<i>t</i>', '<i>t</i>³ + 4<i>t</i>'] },
    { les: 'itl-prim', vraag: 'Wat is een primitieve van 12<i>x</i>³?', opties: ['3<i>x</i>⁴', '36<i>x</i>²', '12<i>x</i>⁴', '4<i>x</i>³'] },
    { les: 'itl-grens', vraag: 'Bereken {{1|2}} 4<i>x</i>³ d<i>x</i>.', opties: ['15', '16', '28', '12'] },
    { les: 'itl-opstel', vraag: 'Een staaf met lengte <i>L</i> is niet overal even zwaar. Op plaats <i>x</i> is de massa per meter <i>λ</i>(<i>x</i>). Hoe bereken je de totale massa?', opties: ['{{0|<i>L</i>}} <i>λ</i>(<i>x</i>) d<i>x</i>', '<i>λ</i>(<i>L</i>)·<i>L</i>', '<i>λ</i>′(<i>L</i>)', '<i>λ</i>(<i>L</i>)/<i>L</i>'] },
    { les: 'dvl-3', vraag: 'Wat is de afgeleide van 4·e<sup>−3<i>t</i></sup>?', opties: ['−12·e<sup>−3<i>t</i></sup>', '4·e<sup>−3<i>t</i></sup>', '12·e<sup>−3<i>t</i></sup>', '−12<i>t</i>·e<sup>−4<i>t</i></sup>'] },
    { les: 'afl-exp', vraag: 'Wat is de afgeleide van (½)<sup><i>t</i></sup>?', opties: ['−ln(2)·(½)<sup><i>t</i></sup>', '(½)<sup><i>t</i></sup>', '<i>t</i>·(½)<sup><i>t</i>−1</sup>', 'ln(2)·(½)<sup><i>t</i></sup>'] },
    { les: 'itl-exp', vraag: 'Wat is een primitieve van e<sup>4<i>x</i></sup>?', opties: ['e<sup>4<i>x</i></sup>/4', '4·e<sup>4<i>x</i></sup>', 'e<sup>4<i>x</i></sup>', 'e<sup>5<i>x</i></sup>/5'] },
    { les: 'itl-oneindig', vraag: 'Bereken {{1|∞}} (1/<i>x</i>²) d<i>x</i>.', opties: ['1', 'oneindig', '0', '−1'] },
  ] };

  /* ═══ lessen ═══ */
  th.lessen = [
    {
      id: 'itl-opp', titel: 'Oppervlakte onder een grafiek', sub: 'Heel veel smalle strookjes', naslag: 'integraal',
      doel: 'Je weet wat een integraal is, en wat de oppervlakte onder een grafiek in de natuurkunde betekent.',
      kort: '<p>Een integraal is een optelsom van heel veel smalle strookjes: hoogte × breedte. Samen is dat de oppervlakte onder de grafiek.</p><p>De eenheid is die van de verticale as keer die van de horizontale as. Zo weet je wat de oppervlakte voorstelt.</p><p>Oppervlakte onder de horizontale as telt negatief.</p>',
      vars: { t }, stappen: [
        getal('Een fietser trekt op met <i>v</i> = 1,5<i>t</i>. Hij doet dat 6,0 s lang. Bereken de afstand met de oppervlakte onder de grafiek.', '<i>s</i> =', 27, 'm', ['Op <i>t</i> = 6,0 s is <i>v</i> = 9,0 m/s.', 'De oppervlakte is een driehoek: ½ · basis · hoogte.'], '½ · 6,0 · 9,0 = <b>27 m</b>', [[54, 'Dit is de hele rechthoek. De grafiek is een driehoek.'], [9, 'Dit is de snelheid aan het eind.']],
          { voor: '<h2>Afstand is een oppervlakte</h2><p>Een auto rijdt 4 s lang met 10 m/s. De afstand is 10 × 4 = 40 m. Teken je de (<i>v</i>,<i>t</i>)-grafiek, dan is dat een rechthoek van 10 hoog en 4 breed. De afstand is de <b>oppervlakte</b> onder de lijn.</p><p>Trekt de auto gelijkmatig op, dan loopt de lijn schuin omhoog. Verdeel de tijd in heel korte stukjes. In elk stukje is de snelheid bijna gelijk, dus elk stukje is een smal strookje: snelheid × tijd. Alle strookjes samen vullen precies de driehoek onder de lijn. Dus ook hier is de afstand de oppervlakte.</p>',
            vfig: { x: [0, 5], y: [0, 11], xl: 't (s)', yl: 'v (m/s)', f: t => 2 * t, staven: Array.from({ length: 10 }, (q, i) => [i * .5, .5, i]) } }),
        getal('Uit een kraan komt steeds minder water. Aan het begin van elke minuut meet je de stroom: 10, 8, 7 en 6 liter per minuut. Schat met strookjes van 1 minuut hoeveel liter er in deze 4 minuten uitkomt.', '<i>V</i> =', 31, 'L', ['Elk strookje is 1 minuut breed.'], '10·1 + 8·1 + 7·1 + 6·1 = <b>31 L</b>. In het echt is het iets minder, want binnen elke minuut daalt de stroom al.', [[7.75, 'Dit is het gemiddelde per minuut.'], [40, 'De stroom blijft niet 10 liter per minuut.']],
          { voor: '<h2>Als de lijn krom is</h2><p>Bij een kromme lijn is er geen handige formule voor een driehoek. Strookjes werken altijd. Hoe smaller je ze maakt, hoe nauwkeuriger de som. Maak je ze oneindig smal, dan heet de som een <b>integraal</b>. We schrijven</p><p class="form"><i>s</i> = {{0|5}} <i>v</i> d<i>t</i></p><p>Lees dit zo: tel van <i>t</i> = 0 tot <i>t</i> = 5 alle strookjes op, elk met hoogte <i>v</i> en breedte d<i>t</i>. Het teken ∫ is een uitgerekte S van “som”. De d<i>t</i> is een heel klein stukje tijd.</p>' }),
        keuze('Je zet het vermogen van een waterkoker (in watt) uit tegen de tijd (in seconde). Wat is de oppervlakte onder de grafiek?', ['De energie in joule', 'De stroomsterkte in ampère', 'De temperatuur in graden', 'Het gemiddelde vermogen in watt'], ['Vermenigvuldig de eenheden van de twee assen: W · s.'], 'Watt is joule per seconde. Watt keer seconde is dus joule: de oppervlakte is de gebruikte energie.',
          { voor: `<h2>Wat stelt de oppervlakte voor?</h2><p>Vermenigvuldig de eenheden van de assen. Bij een (<i>v</i>,<i>t</i>)-grafiek is dat m/s · s = m: een afstand. Zo werkt het altijd:</p>${tabel(['Verticaal', 'Horizontaal', 'Oppervlakte'], [['snelheid (m/s)', 'tijd (s)', 'verplaatsing (m)'], ['versnelling (m/s²)', 'tijd (s)', 'verandering van de snelheid (m/s)'], ['kracht (N)', 'afstand (m)', 'arbeid (J)'], ['stroomsterkte (A)', 'tijd (s)', 'lading (C)']])}` }),
        getal('Een robot rijdt 4,0 s vooruit met 3,0 m/s, en daarna 3,0 s achteruit met 2,0 m/s. Hoe ver is hij van zijn beginpunt?', '', 6, 'm', ['Vooruit: 12 m. Achteruit is de snelheid negatief.'], '4,0·3,0 − 3,0·2,0 = 12 − 6 = <b>6,0 m</b>', [[18, 'Dit is de hele afgelegde weg. Bij achteruitrijden is <i>v</i> negatief en telt de oppervlakte negatief.']]),
      ] },
    deel('dvl-1'),
    {
      id: 'itl-prim', titel: 'Terugrekenen', sub: 'Primitiveren van machten', naslag: 'primmachten',
      doel: 'Je kunt bij een functie met machten een primitieve vinden, en de constante bepalen.',
      kort: '<p><i>t</i><sup><i>n</i></sup> → <i>t</i><sup><i>n</i>+1</sup>/(<i>n</i> + 1): exponent 1 groter, delen door de <b>nieuwe</b> exponent.</p><p>Er hoort een constante bij. Die vind je met de beginwaarde.</p><p>Controleer altijd door terug te differentiëren.</p>',
      vars: { t }, stappen: [
        formule('Geef een primitieve van 10<i>t</i>⁴. (De constante mag je weglaten.)', '', '2t^5', ['De nieuwe exponent is 5.', '10 · <i>t</i>⁵/5'], '10 · <i>t</i>⁵/5 = $2t^5$. Controle: de afgeleide van 2<i>t</i>⁵ is 10<i>t</i>⁴.', [['40t^3', 'Je hebt gedifferentieerd. Nu moet je de andere kant op.'], ['10t^5', 'Deel nog door de nieuwe exponent.'], ['2.5t^5', 'Je hebt gedeeld door de oude exponent. Deel door 5.']],
          { voor: '<h2>De afgeleide achterstevoren</h2><p>De snelheid is de afgeleide van de plaats. Ken je de snelheid en zoek je de plaats, dan moet je dus terug. Welke functie heeft 2<i>t</i> als afgeleide? Dat is <i>t</i>². We noemen <i>t</i>² een <b>primitieve</b> van 2<i>t</i>.</p><p>De regel is die van het differentiëren, achterstevoren:</p><p class="form">$t^n$ &nbsp;→&nbsp; $t^(n+1)/(n+1)$</p><ul><li><i>t</i>³ → <i>t</i>⁴/4</li><li>8<i>t</i> → 8 · <i>t</i>²/2 = 4<i>t</i>²</li><li>5 → 5<i>t</i></li></ul>' }),
        formule('Geef een primitieve van 6<i>t</i>² − 4<i>t</i> + 5.', '', '2t^3-2t^2+5t', ['Doe elke term apart.', '6 · <i>t</i>³/3, 4 · <i>t</i>²/2 en 5<i>t</i>'], '$2t^3-2t^2+5t$', [['12t-4', 'Je hebt gedifferentieerd.'], ['2t^3-2t^2+5', '5 wordt 5<i>t</i>. Controleer: de afgeleide van 5<i>t</i> is 5.'], ['2t^3-2t^2', 'Het losse getal 5 doet ook mee: dat wordt 5<i>t</i>.'], ['6t^3-4t^2+5t', 'Deel nog door de nieuwe exponenten.']]),
        formule('Voor een skateboarder geldt <i>v</i>(<i>t</i>) = 6<i>t</i> + 2. Op <i>t</i> = 0 is hij op plaats <i>s</i> = 10 m. Geef de formule voor de plaats.', '<i>s</i>(<i>t</i>) =', '3t^2+2t+10', ['Een primitieve is 3<i>t</i>² + 2<i>t</i>.', 'Op <i>t</i> = 0 moet er 10 uitkomen.'], '<i>s</i>(<i>t</i>) = 3<i>t</i>² + 2<i>t</i> + <i>c</i> en <i>s</i>(0) = <i>c</i> = 10. Dus $3t^2+2t+10$', [['3t^2+2t', 'Op <i>t</i> = 0 moet er 10 uitkomen. Wat ontbreekt er?'], ['6t^2+2t+10', 'Deel de eerste term nog door 2.'], ['6', 'Je hebt gedifferentieerd. Dit is de versnelling.']],
          { voor: '<h2>De constante</h2><p><i>t</i>² heeft als afgeleide 2<i>t</i>. Maar <i>t</i>² + 3 ook, en <i>t</i>² − 100 ook. Een los getal valt bij differentiëren weg. Ga je terug, dan weet je dus niet welk getal er stond. Daarom schrijf je er + <i>c</i> bij.</p><p>Meestal vertelt het verhaal hoe groot <i>c</i> is. Voorbeeld: <i>v</i> = 4<i>t</i>, en op <i>t</i> = 0 is de plaats 3 m. Dan is <i>s</i> = 2<i>t</i>² + <i>c</i>. Vul <i>t</i> = 0 in: <i>c</i> = 3. Dus <i>s</i> = 2<i>t</i>² + 3.</p>' }),
        formule('Geef een primitieve van <i>k</i>·<i>x</i>², met <i>x</i> de variabele en <i>k</i> een vast getal.', '', 'k*x^3/3', ['<i>k</i> blijft staan, net als een gewoon getal.'], '<i>k</i> · <i>x</i>³/3 = $k*x^3/3$', [['2k*x', 'Je hebt gedifferentieerd.'], ['k*x^3', 'Deel nog door de nieuwe exponent.'], ['k^2*x^2/2', 'De variabele is <i>x</i>, niet <i>k</i>.'], ['k*x^3/2', 'Deel door de <b>nieuwe</b> exponent: 3.']], { vars: { k: { b: [1, 5] }, x: { b: [1, 4] } } }),
      ] },
    {
      id: 'itl-grens', titel: 'Een integraal uitrekenen', sub: 'Boven min onder', naslag: 'grenzen',
      doel: 'Je kunt een integraal met grenzen uitrekenen, ook als er letters in staan.',
      kort: '<p>{{<i>a</i>|<i>b</i>}} <i>f</i>(<i>x</i>) d<i>x</i> = <i>F</i>(<i>b</i>) − <i>F</i>(<i>a</i>)</p><ol><li>Zoek een primitieve <i>F</i>.</li><li>Vul de bovengrens in.</li><li>Vul de ondergrens in en trek die eraf.</li></ol><p>Alleen de letter achter de d verandert. Gemiddelde = integraal gedeeld door de breedte.</p>',
      vars: { x }, stappen: [
        getal('Bereken {{1|3}} (2<i>x</i> + 1) d<i>x</i>.', '', 10, '', ['Een primitieve is <i>x</i>² + <i>x</i>.', 'Boven: 9 + 3. Onder: 1 + 1.'], '[<i>x</i>² + <i>x</i>] = 12 − 2 = <b>10</b>', [[12, 'Trek de waarde bij de ondergrens er nog af.'], [14, 'Boven <b>min</b> onder.'], [4, 'Je hebt de grenzen in 2<i>x</i> + 1 zelf ingevuld. Zoek eerst een primitieve.']],
          { voor: '<h2>Waarom de primitieve?</h2><p>De oppervlakte onder een (<i>v</i>,<i>t</i>)-grafiek is de verplaatsing. En een primitieve van <i>v</i> is de plaats <i>s</i>. De verplaatsing is gewoon plaats aan het eind min plaats aan het begin. Dus:</p><p class="form">{{<i>a</i>|<i>b</i>}} <i>v</i> d<i>t</i> = <i>s</i>(<i>b</i>) − <i>s</i>(<i>a</i>)</p><p>Dat geldt voor elke functie. Je hoeft geen strookjes meer op te tellen!</p><p>Voorbeeld: {{1|2}} 3<i>x</i>² d<i>x</i>.</p><ol><li>Een primitieve is <i>x</i>³.</li><li>Boven: 2³ = 8. Onder: 1³ = 1.</li><li>Antwoord: 8 − 1 = 7.</li></ol><p>Je schrijft het zo op: [<i>x</i>³] = 8 − 1 = 7. De constante <i>c</i> mag je weglaten, want die valt weg bij het aftrekken.</p>' }),
        getal('Een karretje rijdt met <i>v</i>(<i>t</i>) = 6<i>t</i> − <i>t</i>² en staat na 6,0 s weer stil (<i>v</i> in m/s). Bereken de afgelegde afstand.', '<i>s</i> =', 36, 'm', ['<i>s</i> = {{0|6}} (6<i>t</i> − <i>t</i>²) d<i>t</i>', 'Een primitieve is 3<i>t</i>² − <i>t</i>³/3.'], '[3<i>t</i>² − <i>t</i>³/3] = 108 − 72 = <b>36 m</b>', [[108, 'Vergeet de tweede term niet: <i>t</i>³/3.'], [-108, 'Deel <i>t</i>³ nog door 3.'], [9, 'Dit is de hoogste snelheid.']]),
        getal('Hoe groot was de gemiddelde snelheid van dit karretje over die 6,0 s?', '<i>v</i><sub>gem</sub> =', 6, 'm/s', ['36 m in 6,0 s'], '36/6,0 = <b>6,0 m/s</b>', [[4.5, 'Dit is de helft van de topsnelheid. Dat klopt alleen als de grafiek een rechte lijn is.'], [9, 'Dit is de hoogste snelheid.']],
          { voor: '<h2>Een gemiddelde</h2><p>Heb je de oppervlakte, dan heb je ook het gemiddelde. Stel je voor dat je de berg onder de grafiek platslaat tot een rechthoek met dezelfde breedte. De hoogte van die rechthoek is het gemiddelde:</p><p class="form">gemiddelde = integraal/breedte</p>',
            delen: [{ tekst: '<h3>Sla de berg plat</h3><p>Dit is de raceauto uit de introductie: <i>v</i> = 0,6<i>t</i>². In 5 s komt hij 25 m ver. Schuif tot de rechthoek even groot is als de berg.</p>', proef: 'platslaan',
              vraag: 'De auto begint met 0 en eindigt met 15 m/s. Waarom is het gemiddelde dan geen 7,5 m/s?', opties: ['De auto rijdt het grootste deel van de tijd langzamer dan 7,5 m/s.', 'De auto rijdt het grootste deel van de tijd harder dan 7,5 m/s.', 'De beginsnelheid is nul, en die telt niet mee in een gemiddelde.', 'De oppervlakte onder de grafiek is geen afstand maar een snelheid.'], hint: 'Zoek in de grafiek wanneer de auto 7,5 m/s rijdt.', uitw: 'Pas na 3,5 s rijdt de auto 7,5 m/s. Daarvoor gaat hij langzamer. Alleen bij een <b>rechte lijn</b> ligt het gemiddelde midden tussen begin en eind.' }] }),
        formule('Bereken {{0|<i>L</i>}} <i>b</i>·<i>x</i>² d<i>x</i>. De letters <i>b</i> en <i>L</i> zijn vaste getallen.', '', 'b*L^3/3', ['Een primitieve is <i>b</i>·<i>x</i>³/3.', 'Vul <i>x</i> = <i>L</i> in, en daarna <i>x</i> = 0.'], '[<i>b</i>·<i>x</i>³/3] van 0 tot <i>L</i> = $b*L^3/3$', [['b*L^3', 'Deel nog door 3.'], ['2*b*L', 'Je hebt gedifferentieerd.'], ['b*L^2', 'Zoek eerst een primitieve.']],
          { vars: { b: { b: [1, 5] }, L: { b: [1, 5] } }, voor: '<h2>Letters als grens</h2><p>In formules zijn de grenzen vaak letters. Het gaat precies zo. Kijk goed welke letter achter de d staat: die verandert. De rest zijn vaste getallen.</p><p>Voorbeeld: {{0|<i>H</i>}} <i>c</i>·<i>h</i> d<i>h</i>. De <i>h</i> verandert, <i>c</i> niet. Een primitieve is <i>c</i>·<i>h</i>²/2. Boven: <i>c</i>·<i>H</i>²/2. Onder: 0. Het antwoord is ½<i>cH</i>².</p><p>In het antwoord staat de <i>h</i> niet meer: die heb je vervangen door de grenzen.</p>' }),
      ] },
    {
      id: 'itl-opstel', titel: 'Zelf een integraal opstellen', sub: 'Knippen en optellen', naslag: 'opstellen',
      doel: 'Je kunt een voorwerp in dunne stukjes knippen en daar zelf een integraal bij maken.',
      kort: '<ol><li><b>Knip</b> in dunne stukjes waarop alles bijna gelijk is.</li><li>Schrijf de formule op voor <b>één stukje</b>. Daar zit een d in, bijvoorbeeld d<i>h</i>.</li><li><b>Tel op</b>: zet er ∫ voor, met het eerste en het laatste stukje als grenzen.</li></ol><p>Controleer de eenheid.</p>',
      vars: { R: { b: [1, 5] } }, extra: { r: {} }, stappen: [
        formule('Een massieve bol kun je opbouwen uit dunne schillen, zoals een ui. Een schil met straal <i>r</i> heeft oppervlakte 4π<i>r</i>² en dikte d<i>r</i>. Bereken zo de inhoud van een bol met straal <i>R</i>.', '<i>V</i> =', '4/3*pi*R^3', ['Inhoud van één schil: 4π<i>r</i>² d<i>r</i>', '<i>V</i> = {{0|<i>R</i>}} 4π<i>r</i>² d<i>r</i>'], '<i>V</i> = {{0|<i>R</i>}} 4π<i>r</i>² d<i>r</i> = $4/3*pi*R^3$. Die formule kende je misschien al. Nu weet je waar de 4/3 vandaan komt.', [['4*pi*R^3', 'Deel nog door de nieuwe exponent 3.'], ['4*pi*R^2', 'Dit is de oppervlakte van de buitenste schil. Je moet nog optellen.'], ['8*pi*R', 'Je hebt gedifferentieerd.']],
          { voor: '<h2>Een cirkel uit ringen</h2><p>Hoe groot is de oppervlakte van een cirkel met straal <i>R</i>? Knip hem in dunne ringen, zoals de jaarringen van een boom.</p><div data-fig="ringen"></div><ol><li><b>Knip.</b> Eén ring heeft straal <i>r</i> en dikte d<i>r</i>.</li><li><b>Eén stukje.</b> Knip de ring open en leg hem recht. Dan heb je een strook met lengte 2π<i>r</i> en breedte d<i>r</i>. De oppervlakte is 2π<i>r</i> d<i>r</i>.</li><li><b>Tel op.</b> De kleinste ring heeft straal 0, de grootste <i>R</i>:</li></ol><p class="form"><i>A</i> = {{0|<i>R</i>}} 2π<i>r</i> d<i>r</i> = [π<i>r</i>²] = π<i>R</i>²</p><p>Dat is de formule die je al kende. Je ziet het ook in de tekening: alle stroken onder elkaar vormen een driehoek. De oppervlakte daarvan is ½ · 2π<i>R</i> · <i>R</i> = π<i>R</i>².</p>' }),
        keuze('Een ketting met lengte <i>L</i> hangt over de rand van een dak. Elke meter ketting weegt <i>λ</i> kg. Je trekt de ketting omhoog. Bekijk een stukje van lengte d<i>y</i> dat op afstand <i>y</i> onder de rand hangt. Hoeveel arbeid kost dat ene stukje?', ['d<i>W</i> = <i>λ</i>·<i>g</i>·<i>y</i> d<i>y</i>', 'd<i>W</i> = <i>λ</i>·<i>g</i>·<i>L</i> d<i>y</i>', 'd<i>W</i> = <i>λ</i>·<i>g</i> d<i>y</i>', 'd<i>W</i> = <i>λ</i>·<i>y</i> d<i>y</i>'], ['De massa van het stukje is <i>λ</i> d<i>y</i>.', 'Arbeid = zwaartekracht × hoogte. Hoe ver moet dit stukje omhoog?'], 'De massa is <i>λ</i> d<i>y</i>, de zwaartekracht <i>λ</i>·<i>g</i> d<i>y</i>, en het stukje moet over een afstand <i>y</i> omhoog. Onderste stukjes kosten dus meer dan bovenste.',
          { voor: '<h2>Kies je stukjes slim</h2><p>Knip zo, dat de grootheid die verandert <b>binnen één stukje gelijk blijft</b>. Bij een zwembad verandert de druk met de diepte. Dan knip je in horizontale laagjes, want in één laagje is de diepte overal gelijk. Knip je verticaal, dan heb je er niets aan.</p><div data-fig="laagjes"></div><p>Vraag je bij één stukje steeds af: wat is zijn massa, zijn oppervlakte of zijn kracht? En hoe ver, hoe diep of hoe lang?</p>' }),
        formule('Tel alle stukjes op en geef de formule voor de totale arbeid. (Typ <i>λ</i> met de knop, of als lambda.)', '<i>W</i> =', 'λ*g*L^2/2', ['<i>W</i> = {{0|<i>L</i>}} <i>λ</i>·<i>g</i>·<i>y</i> d<i>y</i>', 'De <i>y</i> verandert. De primitieve van <i>y</i> is ½<i>y</i>².'], '<i>W</i> = <i>λg</i>·[½<i>y</i>²] van 0 tot <i>L</i> = $λ*g*L^2/2$. Gemiddeld gaat elk stukje een halve lengte omhoog.', [['λ*g*L^2', 'Zo moet elk stukje de volle lengte omhoog. De bovenste stukjes hoeven dat niet.'], ['λ*g*L', 'Je bent vergeten dat elk stukje over een afstand <i>y</i> omhoog moet.']], { vars: { λ: { b: [1, 5], ook: ['lambda'] }, g: { b: [2, 12] }, L: { b: [1, 5] } }, }),
        getal('De ketting is 10 m lang en weegt 2,0 kg per meter. Bereken de arbeid.', '<i>W</i> =', 981, 'J', ['½ · 2,0 · 9,81 · 10²'], '½ · 2,0 · 9,81 · 10² = <b>9,8·10² J</b>', [[1962, 'Je bent de factor ½ vergeten.'], [98.1, 'De lengte moet in het kwadraat.']]),
      ] },
    deel('dvl-3'),
    deel('afl-exp'),
    {
      id: 'itl-exp', titel: 'E-machten primitiveren', sub: 'Delen in plaats van vermenigvuldigen', naslag: 'primexp',
      doel: 'Je kunt een e-macht en een halveringsfunctie primitiveren.',
      kort: '<p>e<sup><i>kt</i></sup> → e<sup><i>kt</i></sup>/<i>k</i> en <i>g</i><sup><i>t</i></sup> → <i>g</i><sup><i>t</i></sup>/ln <i>g</i>. Wat er bij differentiëren voor komt, komt er bij primitiveren onder.</p><p>Let op bij de ondergrens: e⁰ = 1 en niet 0.</p>',
      vars: { t }, extra: { g: {} }, stappen: [
        formule('Geef een primitieve van 8·e<sup>2<i>t</i></sup>.', '', '4e^(2t)', ['Deel door het getal in de exponent.'], '8 · e<sup>2<i>t</i></sup>/2 = $4e^(2t)$', [['16e^(2t)', 'Je hebt gedifferentieerd. Nu moet je delen.'], ['8e^(2t)', 'Deel nog door 2.'], ['8e^(3t)/3', 'De exponent verandert niet. Dat gebeurt alleen bij machten zoals <i>t</i>³.']],
          { fn: ['e^'], voor: '<h2>Terug</h2><p>Bij differentiëren komt het getal uit de exponent ervoor: e<sup>3<i>t</i></sup> → 3·e<sup>3<i>t</i></sup>. Terug moet je dus <b>delen</b> door dat getal:</p><p class="form">$e^(k*t)$ &nbsp;→&nbsp; $e^(k*t)/k$</p><p>Voorbeeld: 12·e<sup>3<i>t</i></sup> → 12·e<sup>3<i>t</i></sup>/3 = 4·e<sup>3<i>t</i></sup>. Controle: de afgeleide van 4·e<sup>3<i>t</i></sup> is 12·e<sup>3<i>t</i></sup>. Klopt.</p>' }),
        formule('Geef een primitieve van 6·e<sup>−0,5<i>t</i></sup>.', '', '-12e^(-0.5t)', ['Delen door −0,5 is hetzelfde als keer −2.'], '6 · e<sup>−0,5<i>t</i></sup>/(−0,5) = $-12e^(-0.5t)$', [['-3e^(-0.5t)', 'Je hebt gedifferentieerd. Deel door −0,5.'], ['12e^(-0.5t)', 'Het getal in de exponent is negatief. Er komt dus een min voor.'], ['3e^(-0.5t)', 'Delen door 0,5 is keer 2.']], { fn: ['e^'] }),
        getal('Uit een lek stroomt <i>q</i>(<i>t</i>) = 6·e<sup>−0,5<i>t</i></sup> liter per minuut. Hoeveel liter stroomt er in de eerste 2 minuten uit?', '<i>V</i> =', 12 * (1 - Math.exp(-1)), 'L', ['[−12·e<sup>−0,5<i>t</i></sup>] van 0 tot 2', 'Boven: −12·e<sup>−1</sup> = −4,41. Onder: −12·1 = −12.'], '−4,41 − (−12) = <b>7,6 L</b>', [[-12 * Math.exp(-1), 'Je bent de ondergrens vergeten. Bij <i>t</i> = 0 is de e-macht 1.'], [12, 'De stroom neemt af. Dit is wat er bij 6 liter per minuut uit zou komen.']],
          { voor: '<h2>Pas op bij de ondergrens</h2><p>Bij machten is de primitieve op <i>t</i> = 0 gelijk aan 0. Bij e-machten niet, want e⁰ = 1. Vergeet de ondergrens dus nooit.</p><p>Voorbeeld: {{0|1}} 2·e<sup>−<i>t</i></sup> d<i>t</i> = [−2·e<sup>−<i>t</i></sup>]. Boven: −2·e<sup>−1</sup> = −0,74. Onder: −2·1 = −2. Antwoord: −0,74 − (−2) = 1,26.</p>' }),
        formule('Voor de activiteit van een bron geldt <i>A</i>(<i>t</i>) = 100·(½)<sup><i>t</i>/4</sup>. Geef een primitieve. Typ ½ als (1/2).', '', '-400/ln(2)*(1/2)^(t/4)', ['Bij differentiëren komt er een factor −ln(2)/4 voor. Deel daar nu door.', 'Delen door ¼ is keer 4.'], '100/(−ln(2)/4) · (½)<sup><i>t</i>/4</sup> = $-400/ln(2)*(1/2)^(t/4)$', [['-25*ln(2)*(1/2)^(t/4)', 'Je hebt gedifferentieerd. Nu moet je delen.'], ['400/ln(2)*(1/2)^(t/4)', 'ln(½) is negatief. Er komt een min voor.'], ['-100/ln(2)*(1/2)^(t/4)', 'Door de <i>t</i>/4 in de exponent deel je ook door ¼.'], ['-25/ln(2)*(1/2)^(t/4)', 'Delen door ¼ is keer 4, niet gedeeld door 4.'], ['-400*(1/2)^(t/4)', 'Je bent de ln 2 vergeten.']],
          { fn: ['ln'], voor: '<h2>Halveren</h2><p>Ook hier draai je de regel om. Bij differentiëren komt er een factor voor, bij primitiveren deel je door die factor:</p><p class="form">$g^t$ &nbsp;→&nbsp; $g^t/ln(g)$</p><p>Bij (½)<sup><i>t</i>/5</sup> is de factor ln(½) · 1/5 = −ln(2)/5. De primitieve is dus</p><p class="form">$(1/2)^(t/5)$ &nbsp;→&nbsp; $-5/ln(2)*(1/2)^(t/5)$</p>' }),
      ] },
    {
      id: 'itl-oneindig', titel: 'Oneindig ver', sub: 'Een grens die nooit ophoudt', naslag: 'oneindig',
      doel: 'Je kunt een integraal uitrekenen waarvan de bovengrens oneindig is.',
      kort: '<p>Vraag je bij de bovengrens af: waar gaat de primitieve naartoe als <i>x</i> steeds groter wordt?</p><p>1/<i>x</i>, 1/<i>x</i>² en e<sup>−<i>x</i></sup> gaan naar 0. Een los getal blijft staan.</p><p>Een oneindig lange strook kan dus een eindige oppervlakte hebben.</p>',
      vars: { x }, stappen: [
        getal('Naar welk getal gaat 3 + 5·e<sup>−2<i>t</i></sup> als <i>t</i> steeds groter wordt?', '', 3, '', ['Wat gebeurt er met e<sup>−2<i>t</i></sup>?'], 'e<sup>−2<i>t</i></sup> gaat naar 0. Er blijft <b>3</b> over.', [[8, 'Dit is de waarde op <i>t</i> = 0.']],
          { voor: `<h2>Steeds groter</h2><p>Oneindig (∞) is geen getal dat je kunt intypen. Kijk daarom wat er gebeurt als je steeds grotere getallen invult:</p>${tabel(['<i>x</i>', '1/<i>x</i>', '1/<i>x</i>²', 'e<sup>−<i>x</i></sup>'], [['10', '0,1', '0,01', '0,000045'], ['100', '0,01', '0,0001', '4·10<sup>−44</sup>'], ['1000', '0,001', '0,000001', 'bijna niets']])}<p>Ze gaan allemaal naar 0. We zeggen: voor <i>x</i> → ∞ is 1/<i>x</i> gelijk aan 0.</p>` }),
        formule('Geef een primitieve van 12/<i>x</i>³. Schrijf eerst als macht.', '', '-6/x^2', ['12·<i>x</i><sup>−3</sup>. 1 groter dan −3 is −2.', '12 · <i>x</i><sup>−2</sup>/(−2)'], '12 · <i>x</i><sup>−2</sup>/(−2) = $-6/x^2$', [['6/x^2', 'Je deelt door −2. Let op het teken.'], ['-3/x^4', '1 <b>groter</b> dan −3 is −2, niet −4.'], ['-36/x^4', 'Je hebt gedifferentieerd.'], ['-12/x^2', 'Deel nog door 2.']],
          { voor: '<h2>Breuken primitiveren</h2><p>Een breuk schrijf je eerst als macht: 1/<i>x</i>² = <i>x</i><sup>−2</sup>. Dan geldt de gewone regel: exponent 1 groter en delen door de nieuwe exponent. 1 groter dan −2 is −1:</p><p class="form">$1/x^2$ &nbsp;→&nbsp; <i>x</i><sup>−1</sup>/(−1) = $-1/x$</p><p>Er is één uitzondering: bij 1/<i>x</i> zou je door 0 delen. Daar hoort ln <i>x</i> bij.</p>' }),
        getal('Bereken {{2|∞}} (12/<i>x</i>³) d<i>x</i>.', '', 1.5, '', ['[−6/<i>x</i>²]. Boven: 0.', 'Onder: −6/2² = −1,5'], '0 − (−1,5) = <b>1,5</b>', [],
          { voor: '<h2>Een eindig antwoord</h2><p>Voorbeeld: {{1|∞}} (1/<i>x</i>²) d<i>x</i>.</p><ol><li>Een primitieve is −1/<i>x</i>.</li><li>Boven: voor <i>x</i> → ∞ gaat −1/<i>x</i> naar 0.</li><li>Onder: −1/1 = −1.</li><li>Antwoord: 0 − (−1) = 1.</li></ol><p>De strook is oneindig lang, maar wordt zo snel dunner dat de oppervlakte precies 1 is.</p>',
            vfig: { x: [1, 6], y: [0, 1.1], xl: 'x', yl: '1/x²', f: x => 1 / x / x, vlak: [1, 6] } }),
        getal('Uit het lek van de vorige les stroomt 6·e<sup>−0,5<i>t</i></sup> liter per minuut. Hoeveel liter stroomt er in totaal uit, als je oneindig lang wacht?', '<i>V</i> =', 12, 'L', ['[−12·e<sup>−0,5<i>t</i></sup>] van 0 tot ∞'], '0 − (−12) = <b>12 L</b>. In de eerste 2 minuten was er al 7,6 L uit. Daarna komt er nog maar 4,4 L bij, hoelang je ook wacht.'),
        formule('Bereken {{<i>R</i>|∞}} (<i>k</i>/<i>r</i>³) d<i>r</i>. De letters <i>k</i> en <i>R</i> zijn vaste getallen.', '', 'k/(2R^2)', ['Een primitieve is −<i>k</i>/(2<i>r</i>²).', 'Boven: 0. Onder: −<i>k</i>/(2<i>R</i>²).'], '0 − (−<i>k</i>/(2<i>R</i>²)) = $k/(2R^2)$', [['-k/(2R^2)', 'Boven min onder: 0 − (iets negatiefs) is positief.'], ['k/R^2', 'Deel nog door 2.'], ['k/(4R^4)', '1 groter dan −3 is −2.'], ['k/R^3', 'Zoek eerst een primitieve.']], { vars: { k: { b: [1, 9] }, R: { b: [1, 4] } } }),
      ] },
  ];

  /* ═══ naslag ═══ */
  th.naslag = {
    onderwerpen: ['integraal', 'afgeleide', 'machten', 'primmachten', 'grenzen', 'letters', 'opstellen', 'exp', 'primexp', 'primln', 'oneindig', 'ln', 'maximum'],
    plan: `<ol>
      <li><b>Verandert er iets onderweg?</b> Nee: gewoon vermenigvuldigen. Ja: een integraal.</li>
      <li><b>Stel de integraal op.</b> Knip in stukjes, schrijf één stukje op en tel op (les 5).</li>
      <li><b>Welke letter staat achter de d?</b> Alleen die verandert. De rest mag voor het integraalteken.</li>
      <li><b>Zoek een primitieve.</b><ul>
        <li>machten: exponent 1 groter, delen door de nieuwe (les 3)</li>
        <li>breuk zoals 1/<i>x</i>²: schrijf eerst als macht (les 9)</li>
        <li>e-macht of halveren: delen door de factor (les 8)</li></ul></li>
      <li><b>Vul de grenzen in:</b> boven min onder (les 4). Is de grens ∞, kijk dan waar de primitieve naartoe gaat (les 9).</li>
      <li><b>Controleer.</b> Differentieer je primitieve terug. Klopt de eenheid?</li></ol>`,
    kaart: `${tabel(['Functie', 'Primitieve'], [['los getal <i>a</i>', '<i>a</i>·<i>x</i>'], ['$x^n$', '$x^(n+1)/(n+1)$'], ['$1/x^2$', '$-1/x$'], ['$1/x$', '$ln(x)$'], ['$e^(k*x)$', '$e^(k*x)/k$'], ['$g^x$', '$g^x/ln(g)$']])}
      ${tabel(['Rekenen', ''], [['{{<i>a</i>|<i>b</i>}} <i>f</i>(<i>x</i>) d<i>x</i>', '<i>F</i>(<i>b</i>) − <i>F</i>(<i>a</i>)'], ['gemiddelde', 'integraal/breedte'], ['voor <i>x</i> → ∞', '1/<i>x</i>, 1/<i>x</i>² en e<sup>−<i>x</i></sup> worden 0'], ['op <i>x</i> = 0', 'e⁰ = 1']])}
      ${tabel(['Natuurkunde', ''], [['verplaatsing', '{{|}} <i>v</i> d<i>t</i>'], ['verandering van snelheid', '{{|}} <i>a</i> d<i>t</i>'], ['arbeid', '{{|}} <i>F</i> d<i>s</i>'], ['aantal vervallen kernen', '{{|}} <i>A</i> d<i>t</i>'], ['energie', '{{|}} <i>P</i> d<i>t</i>']])}`,
  };

  /* ═══ extra hulp bij de opgaven ═══ */
  const half = { b: [1, 4], s: ['t', '½'], ook: ['t½', 't1/2', 't(1/2)'] }, nul = (l, b) => ({ b, s: [l, '0'], ook: [l + '₀', l + 'o'] }), rho = { b: [1, 5], ook: ['rho'] }, g = { b: [2, 12] };
  koppel(th, {
    'int-lift': {
      lessen: ['itl-opp', 'itl-prim', 'itl-grens'],
      natkort: '<ul><li>De hoogte is de oppervlakte onder de (<i>v</i>,<i>t</i>)-grafiek, dus een primitieve van de snelheid.</li><li>Gemiddelde snelheid = afstand gedeeld door tijd.</li><li>De snelheid is het grootst als hij niet meer toeneemt en nog niet afneemt. De afgeleide van <i>v</i> is dan nul.</li></ul>',
      stappen: [
        { zie: 'primmachten', kleinOpen: true, klein: [
          formule('Geef eerst een primitieve van 1,2<i>t</i>.', '', '0.60t^2', ['1,2 · <i>t</i>²/2'], '0,60<i>t</i>²', [['1.2t^2', 'Deel nog door 2.'], ['1.2', 'Je hebt gedifferentieerd.']]),
          formule('Geef nu een primitieve van 0,20<i>t</i>². Een breuk mag je laten staan.', '', '0.20t^3/3', ['0,20 · <i>t</i>³/3'], '0,20<i>t</i>³/3 = <i>t</i>³/15. Trek dit af van de eerste term.', [['0.40t', 'Je hebt gedifferentieerd.'], ['0.20t^3', 'Deel nog door 3.'], ['0.10t^3', 'Deel door de nieuwe exponent 3.']], { tol: .012 })],
          nog: formule('Voor een andere lift geldt <i>v</i>(<i>t</i>) = 2,4<i>t</i> − 0,30<i>t</i>². Hij start op hoogte 0. Geef <i>h</i>(<i>t</i>).', '<i>h</i>(<i>t</i>) =', '1.2t^2-0.10t^3', ['2,4 · <i>t</i>²/2 en 0,30 · <i>t</i>³/3'], '$1.2t^2-0.10t^3$', [['1.2t^2-0.15t^3', 'Bij <i>t</i>² deel je door 3.'], ['2.4-0.60t', 'Je hebt gedifferentieerd.']]) },
        { zie: 'grenzen', nog: getal('Die andere lift heeft <i>h</i>(<i>t</i>) = 1,2<i>t</i>² − 0,10<i>t</i>³ en staat na 8,0 s stil. Hoeveel meter gaat hij omhoog?', '<i>h</i> =', 25.6, 'm', ['Vul <i>t</i> = 8,0 in.'], '76,8 − 51,2 = <b>26 m</b>') },
        { zie: 'maximum', kleinOpen: true, klein: [
          getal('Bereken eerst de gemiddelde snelheid van de lift.', '<i>v</i><sub>gem</sub> =', 1.2, 'm/s', ['7,2 m in 6,0 s'], '7,2/6,0 = 1,2 m/s'),
          getal('Bereken nu de maximale snelheid.', '<i>v</i><sub>max</sub> =', 1.8, 'm/s', ['<i>v</i>′(<i>t</i>) = 1,2 − 0,40<i>t</i> = 0', '<i>t</i> = 3,0 s. Vul dat in <i>v</i>(<i>t</i>) in.'], '<i>v</i>(3,0) = 3,6 − 1,8 = 1,8 m/s. Deel het gemiddelde hierdoor.', [[3, 'Dit is het tijdstip.']])],
          nog: getal('De andere lift gaat in 8,0 s 25,6 m omhoog, met <i>v</i>(<i>t</i>) = 2,4<i>t</i> − 0,30<i>t</i>². Welk percentage van de maximale snelheid is hier de gemiddelde snelheid?', '', 200 / 3, '%', ['<i>v</i><sub>gem</sub> = 3,2 m/s', '<i>v</i> is maximaal op <i>t</i> = 4,0 s.'], '3,2/4,8 = <b>67%</b>. Weer twee derde.') },
        { zie: 'integraal' }] },
    'int-katapult': {
      lessen: ['itl-prim', 'itl-grens'],
      natkort: '<ul><li>Arbeid <i>W</i> = kracht × afstand. Dat is de energie die je erin stopt, in joule.</li><li>De veerconstante <i>C</i> zegt hoe stug een veer is: <i>F</i> = <i>C</i>·<i>u</i>, met <i>u</i> de uitrekking in meter.</li><li>Bewegingsenergie: <i>E</i><sub>k</sub> = ½<i>mv</i>², met de massa in kg.</li></ul>',
      stappen: [
        { zie: 'grenzen', kleinOpen: true, klein: [
          keuze('Welke letter verandert er tijdens het uittrekken?', ['<i>u</i>', '<i>C</i>', '<i>C</i> en <i>u</i>'], ['Kijk welke letter achter de d staat.'], '<i>C</i> is een vast getal en blijft staan. Zoek een primitieve van <i>u</i>.')],
          nog: formule('Bij een rubber band is de kracht <i>F</i> = <i>b</i>·<i>s</i>². Geef de arbeid om hem uit te rekken van 0 tot <i>s</i>.', '<i>W</i> =', 'b*s^3/3', ['Een primitieve van <i>s</i>² is <i>s</i>³/3.'], '$b*s^3/3$', [['b*s^3', 'Deel nog door 3.'], ['2*b*s', 'Je hebt gedifferentieerd.']], { vars: { b: { b: [1, 5] }, s: { b: [1, 4] } } }) },
        { zie: 'primmachten', kleinOpen: true, klein: [
          formule('Doe eerst alleen de tweede term. Geef een primitieve van <i>k</i>·<i>u</i>³.', '', 'k*u^4/4', ['<i>u</i>³ → <i>u</i>⁴/4'], '<i>k</i>·<i>u</i>⁴/4. Tel hier de eerste term bij op.', [['3k*u^2', 'Je hebt gedifferentieerd.'], ['k*u^4/3', 'Deel door de nieuwe exponent.'], ['k*u^4', 'Deel nog door de nieuwe exponent.']], { vars: { k: { b: [1, 9] }, u: { b: [.5, 3] } } })],
          nog: formule('Een ander elastiek heeft <i>F</i> = <i>a</i>·<i>s</i> + <i>b</i>·<i>s</i>². Geef de arbeid.', '<i>W</i> =', 'a*s^2/2+b*s^3/3', ['Doe de termen apart.'], '$a*s^2/2+b*s^3/3$', [['a*s^2+b*s^3', 'Deel elke term nog door zijn nieuwe exponent.'], ['a*s^2/2+b*s^3/2', 'Bij de tweede term is de nieuwe exponent 3.']], { vars: { a: { b: [1, 5] }, b: { b: [1, 5] }, s: { b: [1, 4] } } }) },
        { zie: 'grenzen', klein: [
          getal('Bereken eerst de arbeid, met <i>u</i> = 0,30 m.', '<i>W</i> =', 17.1, 'J', ['½·200·0,30² + ¼·4,0·10³·0,30⁴'], '9,0 + 8,1 = 17,1 J. Stel dit gelijk aan ½<i>mv</i>² en reken met de massa in kg.', [[9, 'Dit is alleen de eerste term.']])],
          nog: getal('Een lichtere katapult: <i>C</i> = 100 N/m en <i>k</i> = 2,0·10³ N/m³. Je trekt hem 20 cm uit en schiet 20 g weg. Bereken de snelheid.', '<i>v</i> =', Math.sqrt(280), 'm/s', ['<i>W</i> = ½·100·0,20² + ¼·2,0·10³·0,20⁴ = 2,8 J'], '√(2·2,8/0,020) = <b>17 m/s</b>', [[2.8, 'Dit is de arbeid in joule.']]) },
        { zie: 'primmachten' }] },
    'int-stuwdam': {
      lessen: ['itl-prim', 'itl-grens', 'itl-opstel'],
      natkort: '<ul><li>Druk is kracht per vierkante meter: <i>p</i> = <i>F</i>/<i>A</i>, dus <i>F</i> = <i>p</i>·<i>A</i>.</li><li>Hoe dieper, hoe meer water er boven je is en hoe groter de druk: <i>p</i> = <i>ρgh</i>. De dichtheid <i>ρ</i> (rho) van water is 1,0·10³ kg/m³.</li><li>Op één diepte is de druk overal gelijk.</li></ul>',
      stappen: [
        { zie: 'opstellen', klein: [
          keuze('Hoe groot is de oppervlakte van één strook?', ['<i>b</i>·d<i>h</i>', '<i>h</i>·d<i>h</i>', '<i>b</i>·<i>h</i>'], ['De strook is zo breed als de dam, en d<i>h</i> hoog.'], 'Vermenigvuldig dit met de druk <i>ρgh</i> op die diepte. De d<i>h</i> staat al in de vraag.')],
          nog: formule('Een dam heeft de vorm van een driehoek met de punt boven. Op diepte <i>h</i> is hij <i>c</i>·<i>h</i> breed. Wat is hier d<i>F</i>/d<i>h</i>?', 'd<i>F</i>/d<i>h</i> =', 'ρ*g*c*h^2', ['De oppervlakte van de strook is <i>c</i>·<i>h</i>·d<i>h</i>.'], '<i>ρgh</i> · <i>ch</i> = $ρ*g*c*h^2$', [['ρ*g*c*h', 'Zowel de druk als de breedte hangt van <i>h</i> af.']], { vars: { ρ: rho, g, c: { b: [1, 5] }, h: { b: [1, 5] } } }) },
        { zie: 'grenzen', klein: [
          formule('Alles behalve <i>h</i> is een vast getal. Bereken {{0|<i>H</i>}} <i>h</i> d<i>h</i>.', '', 'H^2/2', ['Een primitieve van <i>h</i> is ½<i>h</i>².'], '½<i>H</i>². Zet de vaste getallen <i>ρ</i>, <i>g</i> en <i>b</i> er weer voor.', [['H^2', 'Deel nog door 2.'], ['H', 'Zoek eerst een primitieve.']], { vars: { H: { b: [1, 9] } } })],
          nog: formule('Bij de driehoekige dam is d<i>F</i> = <i>ρgch</i>² d<i>h</i>. Geef de totale kracht.', '<i>F</i> =', 'ρ*g*c*H^3/3', ['Een primitieve van <i>h</i>² is <i>h</i>³/3.'], '$ρ*g*c*H^3/3$', [['ρ*g*c*H^3', 'Deel nog door 3.'], ['ρ*g*c*H^2/2', 'Er staat <i>h</i>², niet <i>h</i>.']], { vars: { ρ: rho, g, c: { b: [1, 5] }, H: { b: [1, 5] } } }) },
        { zie: 'grenzen', nog: getal('De ruit van een aquarium is 2,0 m breed en het water staat 3,0 m hoog. Bereken de kracht op de ruit.', '<i>F</i> =', 88290, 'N', ['½·1,0·10³·9,81·2,0·3,0²'], '<b>8,8·10⁴ N</b>, het gewicht van 9 ton.', [[176580, 'Je bent de factor ½ vergeten.']]) },
        { zie: 'grenzen', nog: getal('Een sluisdeur is 6,0 m breed. Aan de ene kant staat het water 5,0 m hoog, aan de andere kant 3,0 m. Bereken de resulterende kracht.', '<i>F</i><sub>res</sub> =', 470880, 'N', ['5,0² − 3,0² = 16'], '½·1,0·10³·9,81·6,0·16 = <b>4,7·10⁵ N</b>', [[117720, '5,0² − 3,0² is iets anders dan (5,0 − 3,0)².']]) },
        { zie: 'opstellen' }] },
    'int-ontsnappen': {
      lessen: ['itl-grens', 'itl-oneindig'],
      natkort: '<ul><li>Twee massa\'s trekken elkaar aan. Hoe verder uit elkaar, hoe zwakker: 2 keer zo ver is 4 keer zo zwak. <i>G</i> = 6,674·10⁻¹¹ N m² kg⁻² is een vast getal.</li><li>Arbeid is kracht × afstand. Hier verandert de kracht onderweg.</li><li>Een steen die je weggooit, begint met bewegingsenergie ½<i>mv</i>². Die raakt op terwijl hij tegen de zwaartekracht in gaat.</li></ul>',
      stappen: [
        { zie: 'oneindig', klein: [
          formule('Geef een primitieve van <i>GMm</i>/<i>r</i>² (de variabele is <i>r</i>).', '', '-G*M*m/r', ['1/<i>r</i>² → −1/<i>r</i>'], '−<i>GMm</i>/<i>r</i>', [['G*M*m/r', 'Je deelt door −1. Let op het teken.'], ['-2*G*M*m/r^3', 'Je hebt gedifferentieerd.']], { vars: { G: { b: [1, 5] }, M: { b: [1, 9] }, m: { b: [1, 9] }, r: { b: [1, 5] } } }),
          keuze('Waar gaat −<i>GMm</i>/<i>r</i> naartoe als <i>r</i> oneindig groot wordt?', ['naar 0', 'naar −∞', 'naar −<i>GMm</i>'], ['Deel door een steeds groter getal.'], 'De bovengrens geeft 0. Trek daar de waarde bij <i>r</i> = <i>R</i> van af.')],
          nog: formule('Een andere kracht neemt sneller af: <i>F</i> = <i>k</i>/<i>r</i>⁴. Bereken {{<i>R</i>|∞}} <i>F</i> d<i>r</i>.', '', 'k/(3R^3)', ['<i>r</i><sup>−4</sup> → <i>r</i><sup>−3</sup>/(−3)'], '0 − (−<i>k</i>/(3<i>R</i>³)) = $k/(3R^3)$', [['-k/(3R^3)', 'Boven min onder.'], ['k/R^3', 'Deel nog door 3.']], { vars: { k: { b: [1, 9] }, R: { b: [1, 4] } } }) },
        { zie: 'letters', nog: formule('Een pijl krijgt van een boog een arbeid <i>W</i>. Geef de formule voor zijn snelheid.', '<i>v</i> =', 'sqrt(2*W/m)', ['½<i>mv</i>² = <i>W</i>'], '$sqrt(2*W/m)$', [['2*W/m', 'Dit is <i>v</i>². Neem nog de wortel.'], ['sqrt(W/m)', 'Bij bewegingsenergie hoort een factor ½.']], { fn: ['√'], vars: { W: { b: [1, 9] }, m: { b: [1, 5] } } }) },
        { zie: 'letters', nog: getal('Bereken de ontsnappingssnelheid van Mars: <i>M</i> = 6,42·10²³ kg en <i>R</i> = 3,39·10⁶ m.', '<i>v</i> =', Math.sqrt(2 * 6.674e-11 * 6.42e23 / 3.39e6) / 1000, 'km/s', ['<i>v</i> = √(2<i>GM</i>/<i>R</i>), en dan van m/s naar km/s'], '√(2·6,674·10⁻¹¹·6,42·10²³/3,39·10⁶) = 5,03·10³ m/s = <b>5,03 km/s</b>', [[Math.sqrt(2 * 6.674e-11 * 6.42e23 / 3.39e6), 'Dit is in m/s.']]) },
        { zie: 'letters', nog: getal('En de zon (1,989·10³⁰ kg)? Bij welke straal zou die een zwart gat zijn?', '<i>R</i> =', 2 * 6.674e-11 * 1.989e30 / Math.pow(2.998e8, 2) / 1000, 'km', ['<i>R</i> = 2<i>GM</i>/<i>c</i>²'], '2,95·10³ m = <b>2,95 km</b>. In het echt is de straal 7·10⁵ km.', [[2 * 6.674e-11 * 1.989e30 / Math.pow(2.998e8, 2), 'Dit is in meter.']]) },
        { zie: 'oneindig' }] },
    'int-injectie': {
      lessen: ['afl-exp', 'itl-exp', 'itl-oneindig'],
      natkort: '<ul><li>De activiteit <i>A</i> is het aantal kernen dat per seconde vervalt, in becquerel (Bq). 1 MBq = 10⁶ Bq.</li><li>De halveringstijd <i>t</i><sub>½</sub> is de tijd waarin de activiteit halveert.</li><li>Elk verval geeft een beetje energie, vaak in elektronvolt: 1 eV = 1,602·10⁻¹⁹ J.</li><li>De dosis is de opgenomen energie per kilogram, in gray (Gy).</li></ul>',
      stappen: [
        { zie: 'primexp', klein: [
          formule('Geef een primitieve van (½)<sup><i>t</i>/<i>t</i>½</sup>.', '', '-th/ln(2)*(1/2)^(t/th)', ['Bij differentiëren komt er −ln(2)/<i>t</i><sub>½</sub> voor. Deel daar nu door.'], '−(<i>t</i><sub>½</sub>/ln 2)·(½)<sup><i>t</i>/<i>t</i>½</sup>', [['th/ln(2)*(1/2)^(t/th)', 'ln(½) is negatief.'], ['-ln(2)/th*(1/2)^(t/th)', 'Je hebt gedifferentieerd.'], ['-th*(1/2)^(t/th)', 'Je bent de ln 2 vergeten.']], { fn: ['ln'], vars: { th: half, t: { b: [.2, 6] } } }),
          keuze('Hoe groot is (½)<sup><i>t</i>/<i>t</i>½</sup> bij de bovengrens (∞) en bij de ondergrens (0)?', ['boven 0, onder 1', 'boven 1, onder 0', 'boven 0, onder 0'], ['Elk getal tot de macht 0 is 1.'], 'Boven min onder: 0 − (−<i>t</i><sub>½</sub>/ln 2) = <i>t</i><sub>½</sub>/ln 2. Zet <i>A</i><sub>0</sub> er weer voor.')],
          nog: formule('Dezelfde vraag met een e-macht. Bereken {{0|∞}} <i>A</i><sub>0</sub>·e<sup>−<i>kt</i></sup> d<i>t</i>.', '', 'A0/k', ['Een primitieve is −(<i>A</i><sub>0</sub>/<i>k</i>)·e<sup>−<i>kt</i></sup>.'], '0 − (−<i>A</i><sub>0</sub>/<i>k</i>) = $A0/k$', [['-A0/k', 'Boven min onder.'], ['A0*k', 'Bij primitiveren deel je.']], { vars: { A0: nul('A', [2, 9]), k: { b: [1, 5] } } }) },
        { zie: 'primexp', nog: getal('Voor een PET-scan krijgt iemand 200 MBq fluor-18, met een halveringstijd van 110 minuten. Hoeveel kernen vervallen er in totaal?', '<i>N</i> =', 2e8 * 6600 / Math.LN2, '', ['110 min = 6600 s'], '2,00·10⁸·6600/ln 2 = <b>1,9·10¹²</b>', [[2e8 * 110 / Math.LN2, 'Reken de halveringstijd om naar seconde.']]) },
        { zie: 'letters', klein: [
          getal('Hoeveel joule komt er vrij bij één verval van 140 keV? Typ 10<sup>−14</sup> als 10^(-14).', '<i>E</i> =', 140e3 * 1.602e-19, 'J', ['140·10³ · 1,602·10⁻¹⁹'], '2,24·10⁻¹⁴ J. Vermenigvuldig met het aantal kernen en met 0,30, en deel door de massa.', [[140 * 1.602e-19, 'keV is 10³ eV.']])],
          nog: getal('Bij een andere patiënt (60 kg) vervallen 2,0·10¹² kernen. Elk verval geeft 1,0·10⁻¹³ J af aan het lichaam. Bereken de dosis.', '<i>D</i> =', 2e12 * 1e-13 / 60 * 1000, 'mGy', ['Energie: 2,0·10¹² · 1,0·10⁻¹³ = 0,20 J'], '0,20/60 = 3,3·10⁻³ Gy = <b>3,3 mGy</b>', [[2e12 * 1e-13 / 60, 'Dit is in gray.']]) },
        { zie: 'exp', nog: getal('Welk percentage van de dosis krijgt de eerste patiënt (halveringstijd 6,0 uur) in de eerste 18 uur?', '', 87.5, '%', ['Dat zijn 3 halveringstijden.'], 'Er is nog ⅛ over, dus <b>87,5%</b> is geweest.', [[12.5, 'Dit moet nog komen.']]) },
        { zie: 'primexp' }] },
    'int-kano': {
      lessen: ['dvl-3', 'itl-exp', 'itl-oneindig'],
      natkort: '<ul><li>Tweede wet van Newton: resulterende kracht = <i>m</i>·<i>a</i>, en de versnelling <i>a</i> is de afgeleide van de snelheid.</li><li>De weerstand van het water werkt tegen de beweging in. Daarom staat er een min.</li><li>De afstand is de oppervlakte onder de (<i>v</i>,<i>t</i>)-grafiek.</li></ul>',
      stappen: [
        { zie: 'exp', klein: [
          keuze('Welk “getal” staat er in de exponent voor de <i>t</i>?', ['−<i>k</i>/<i>m</i>', '−<i>k</i>', '−<i>kt</i>'], ['Schrijf −<i>kt</i>/<i>m</i> als (…)·<i>t</i>'], 'Dit komt als factor voor de e-macht. De <i>v</i><sub>0</sub> blijft gewoon staan.')],
          nog: formule('Een condensator loopt leeg: <i>U</i>(<i>t</i>) = <i>U</i><sub>0</sub>·e<sup>−<i>t</i>/<i>τ</i></sup>. (Typ <i>τ</i> met de knop, of als tau.) Geef <i>U</i>′(<i>t</i>).', '<i>U</i>′(<i>t</i>) =', '-U0/τ*e^(-t/τ)', ['Voor de <i>t</i> staat −1/<i>τ</i>.'], '$-U0/τ*e^(-t/τ)$', [['U0/τ*e^(-t/τ)', 'De spanning daalt. Let op het teken.'], ['-U0*e^(-t/τ)', 'De factor is −1/<i>τ</i>.'], ['-U0*τ*e^(-t/τ)', 'De <i>τ</i> staat onder de deelstreep.']], { fn: ['e^'], vars: { U0: nul('U', [1, 5]), t: { b: [.1, 3] }, τ: { b: [1, 4], ook: ['tau'] } } }) },
        { zie: 'oneindig', klein: [
          formule('Geef eerst een primitieve van <i>v</i>(<i>t</i>).', '', '-m*v0/k*e^(-k*t/m)', ['Deel door −<i>k</i>/<i>m</i>. Dat is hetzelfde als keer −<i>m</i>/<i>k</i>.'], '−(<i>mv</i><sub>0</sub>/<i>k</i>)·e<sup>−<i>kt</i>/<i>m</i></sup>. Bij <i>t</i> = ∞ is dit 0. Trek de waarde bij <i>t</i> = 0 ervan af.', [['m*v0/k*e^(-k*t/m)', 'Je deelt door iets negatiefs.'], ['-k*v0/m*e^(-k*t/m)', 'Je hebt gedifferentieerd.']], { fn: ['e^'], vars: { v0: nul('v', [1, 5]), k: { b: [1, 5] }, m: { b: [1, 5] }, t: { b: [.1, 3] } } })],
          nog: formule('Bij een condensator is de stroom <i>I</i>(<i>t</i>) = <i>I</i><sub>0</sub>·e<sup>−<i>t</i>/<i>τ</i></sup>. De totale lading is {{0|∞}} <i>I</i> d<i>t</i>. Geef de formule.', '<i>Q</i> =', 'I0*τ', ['Delen door −1/<i>τ</i> is keer −<i>τ</i>.'], '$I0*τ$', [['-I0*τ', 'Boven min onder.'], ['I0/τ', 'Bij primitiveren deel je door 1/<i>τ</i>.']], { vars: { I0: nul('I', [1, 5]), τ: { b: [1, 4], ook: ['tau'] } } }) },
        { zie: 'oneindig', nog: getal('Een zwaardere kano (120 kg) vaart 1,5 m/s, en <i>k</i> = 20 kg/s. Hoe ver komt hij?', '<i>s</i> =', 9, 'm', ['<i>s</i> = <i>mv</i><sub>0</sub>/<i>k</i>'], '120·1,5/20 = <b>9,0 m</b>') },
        { zie: 'ln', nog: getal('Voor een lichte kano is <i>m</i> = 60 kg en <i>k</i> = 20 kg/s. Na hoeveel seconde is er nog 10% van de snelheid over?', '<i>t</i> =', 3 * Math.log(10), 's', ['e<sup>−<i>kt</i>/<i>m</i></sup> = 0,10'], '(<i>m</i>/<i>k</i>)·ln 10 = 3,0·2,30 = <b>6,9 s</b>', [[2.7, 'De snelheid neemt niet gelijkmatig af.']]) },
        { zie: 'exp' }] },
  });
})();
