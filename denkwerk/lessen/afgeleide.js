// Denkwerk – leerroute bij het thema De afgeleide: introductie, instaptest, lessen, naslag en extra hulp bij de opgaven.
// Laden ná opgaven/afgeleide.js en lessen/differentiaalvergelijking.js (twee gedeelde lessen). Id's (afl-…, afg-test) nooit hernoemen en geen vragen tussenvoegen.
(() => {
  const th = window.DENKWERK.find(t => t.id === 'afgeleide'), { tabel, keuze, getal, formule, deel, koppel } = window.LES;
  const x = { b: [.5, 3] }, t = { b: [.1, 3] }, sc = { fn: ['sin', 'cos'] };

  /* ═══ introductie ═══ */
  th.start = 'Je hoeft nog nooit een afgeleide te hebben gezien: de lessen beginnen bij nul.';
  th.inleiding = `<h2>Waar gaat dit over?</h2>
    <p>Een auto rijdt in 2 uur 180 km. Gemiddeld is dat 90 km/h. Maar hoe hard reed hij toen hij langs de flitspaal kwam? Daarvoor heb je de snelheid op <b>één moment</b> nodig. De <b>afgeleide</b> geeft die: hoe snel verandert iets, precies nu?</p>
    <h2>Wanneer gebruik je dit?</h2>
    <p>Als je een formule hebt en wilt weten hoe snel de uitkomst verandert:</p>
    ${tabel(['Je weet', 'De afgeleide is'], [
      ['de plaats van een auto', 'zijn snelheid'],
      ['de snelheid van een lift', 'zijn versnelling: wat je in je maag voelt'],
      ['het aantal radioactieve kernen', 'hoeveel er per seconde vervallen'],
      ['de magnetische flux door een spoel', 'de spanning die een dynamo levert'],
    ])}
    <p>En als je het <b>grootste</b> of <b>kleinste</b> zoekt. Op de top van een berg loop je even niet omhoog en niet omlaag. Daar is de afgeleide nul. Zo vind je de verste worp of het grootste vermogen.</p>
    <p>Soms heb je het <b>niet</b> nodig. Rijdt een trein de hele tijd 130 km/h, dan is afstand gedeeld door tijd genoeg.</p>`;
  th.voorbeeld = `<h2>Een voorbeeld: een bal omhoog</h2>
    <p>Je gooit een bal recht omhoog. Voor de hoogte geldt <i>h</i>(<i>t</i>) = 15<i>t</i> − 5<i>t</i>², met <i>h</i> in meter en <i>t</i> in seconde. Hoe hard gaat de bal op <i>t</i> = 1 s, en hoe hoog komt hij?</p>
    <p><b>Stap 1: maak de tijd steeds korter.</b> Op <i>t</i> = 1 is de bal op 10 m.</p>
    ${tabel(['Van … tot', 'Hoogteverschil', 'Gemiddelde snelheid'], [['1 tot 1,5 s', '1,25 m', '2,5 m/s'], ['1 tot 1,1 s', '0,45 m', '4,5 m/s'], ['1 tot 1,01 s', '0,0495 m', '4,95 m/s']])}
    <p>De snelheid gaat naar 5 m/s.</p>
    <p><b>Stap 2: gebruik de regel.</b> Met les 1 vind je in één keer de snelheid op elk moment: <i>h</i>′(<i>t</i>) = 15 − 10<i>t</i>. Vul <i>t</i> = 1 in en je krijgt 5 m/s.</p>
    <p><b>Stap 3: zoek de top.</b> Daar staat de bal heel even stil: 15 − 10<i>t</i> = 0, dus <i>t</i> = 1,5 s. De hoogte is dan 15 · 1,5 − 5 · 1,5² = 11,25 m.</p>
    <p>Je hoeft dit nog niet te kunnen. Na les 2 wel.</p>`;
  th.proeftekst = '<h2>Probeer het zelf</h2><p>Schuif het punt over de grafiek en kijk wat de raaklijn (blauw) doet. Waar loopt hij het steilst? En waar is hij horizontaal?</p>';

  /* ═══ instaptest ═══ */
  th.test = { id: 'afg-test', titel: 'Instaptest', stappen: [
    { les: 'dvl-1', vraag: 'Wat is de afgeleide van 5<i>t</i>²?', opties: ['10<i>t</i>', '5<i>t</i>', '10<i>t</i>²', '7<i>t</i>'] },
    { les: 'afl-top', vraag: 'Bij welke <i>x</i> is 6<i>x</i> − <i>x</i>² het grootst?', opties: ['3', '6', '0', '9'] },
    { les: 'afl-letters', vraag: 'Differentieer <i>Q</i> = <i>m</i>·<i>c</i>·<i>T</i> naar <i>T</i>.', opties: ['<i>m</i>·<i>c</i>', '<i>c</i>·<i>T</i>', '1', '<i>m</i>·<i>c</i>·<i>T</i>'] },
    { les: 'afl-sin', vraag: 'Wat is de afgeleide van 2·sin(3<i>t</i>)?', opties: ['6·cos(3<i>t</i>)', '2·cos(3<i>t</i>)', '−6·cos(3<i>t</i>)', '6·sin(3<i>t</i>)'] },
    { les: 'dvl-3', vraag: 'Los op: e<sup>−2<i>t</i></sup> = 0,10', opties: ['<i>t</i> = ln(10)/2 = 1,2', '<i>t</i> = 0,10/2 = 0,050', '<i>t</i> = 2·ln(10) = 4,6', '<i>t</i> = ln(0,10) = −2,3'] },
    { les: 'afl-exp', vraag: 'Wat is de afgeleide van 2<sup><i>t</i></sup>?', opties: ['ln(2)·2<sup><i>t</i></sup>', '<i>t</i>·2<sup><i>t</i>−1</sup>', '2<sup><i>t</i></sup>', '2·ln(<i>t</i>)'] },
    { les: 'afl-ketting', vraag: 'Wat is de afgeleide van (5<i>x</i> + 1)³?', opties: ['15·(5<i>x</i> + 1)²', '3·(5<i>x</i> + 1)²', '15·<i>x</i>²', '3·5²'] },
    { les: 'afl-product', vraag: 'Wat is de afgeleide van <i>x</i>·sin(<i>x</i>)?', opties: ['sin(<i>x</i>) + <i>x</i>·cos(<i>x</i>)', 'cos(<i>x</i>)', '<i>x</i>·cos(<i>x</i>)', 'sin(<i>x</i>)·cos(<i>x</i>)'] },
  ] };

  /* ═══ lessen ═══ */
  th.lessen = [
    deel('dvl-1'),
    {
      id: 'afl-top', titel: 'Het hoogste punt', sub: 'Een maximum of minimum berekenen', naslag: 'maximum',
      doel: 'Je kunt met de afgeleide uitrekenen waar iets het grootst of het kleinst is.',
      kort: '<ol><li>Differentieer.</li><li>Stel de afgeleide gelijk aan 0 en los op. Je weet nu <b>waar</b> de top ligt.</li><li>Vul dat in de <b>oorspronkelijke</b> formule in. Je weet nu <b>hoe hoog</b> de top is.</li></ol><p>Gaat de afgeleide van plus naar min, dan is het een maximum. Van min naar plus is een minimum.</p>',
      vars: { t }, stappen: [
        getal('Een drone stijgt en daalt weer: <i>h</i>(<i>t</i>) = 8<i>t</i> − <i>t</i>², met <i>h</i> in meter en <i>t</i> in seconde. Op welk tijdstip is hij het hoogst?', '<i>t</i> =', 4, 's', ['<i>h</i>′(<i>t</i>) = 8 − 2<i>t</i>', 'Los op: 8 − 2<i>t</i> = 0'], '<i>h</i>′(<i>t</i>) = 8 − 2<i>t</i> = 0, dus <i>t</i> = <b>4,0 s</b>',
          [[8, 'Op <i>t</i> = 8 is de drone weer op de grond.'], [16, 'Dit is de hoogte. Gevraagd is het tijdstip.']],
          { voor: `<h2>Op de top is de helling nul</h2><p>Een fontein spuit water weg. De straal volgt de lijn <i>y</i> = 2<i>x</i> − 0,5<i>x</i>², met <i>x</i> en <i>y</i> in meter. Hoe hoog komt het water?</p><p>Links van de top gaat de lijn omhoog: de afgeleide is positief. Rechts gaat hij omlaag: negatief. Precies op de top is de afgeleide <b>nul</b>.</p><ol><li>Differentieer: <i>y</i>′ = 2 − <i>x</i></li><li>Stel gelijk aan nul: 2 − <i>x</i> = 0, dus <i>x</i> = 2. Daar ligt de top.</li><li>Vul in de <b>oorspronkelijke</b> formule in: <i>y</i> = 2 · 2 − 0,5 · 2² = 2. Zo hoog is de top.</li></ol>`,
            vfig: { x: [0, 4], y: [0, 2.5], xl: 'x (m)', yl: 'y (m)', f: x => 2 * x - .5 * x * x, punt: [2, 2], lijn: [[1, 2, 3, 2]] } }),
        getal('Hoe hoog komt de drone?', '<i>h</i> =', 16, 'm', ['Vul <i>t</i> = 4 in <i>h</i>(<i>t</i>) in, niet in <i>h</i>′(<i>t</i>).'], '<i>h</i>(4) = 8 · 4 − 4² = 32 − 16 = <b>16 m</b>', [[4, 'Dit is het tijdstip. Vul het in de formule voor <i>h</i> in.'], [32, 'Trek <i>t</i>² er nog af.']]),
        keuze('Een grafiek heeft op <i>x</i> = 3 een horizontale raaklijn. Voor <i>x</i> = 3 is de afgeleide negatief, erna positief. Wat ligt er op <i>x</i> = 3?', ['Een minimum: de grafiek daalt eerst en stijgt daarna.', 'Een maximum: de afgeleide is daar het grootst.', 'Een maximum: de grafiek stijgt eerst en daalt daarna.', 'Niets bijzonders: de afgeleide is daar gewoon nul.'], ['Teken het: eerst omlaag, dan vlak, dan omhoog.'], 'Eerst dalen en dan stijgen geeft een dal: een minimum.',
          { voor: '<h2>Maximum of minimum?</h2><p>Afgeleide nul betekent alleen dat de grafiek daar vlak loopt. Dat kan een top zijn of een dal. Kijk wat er links en rechts gebeurt:</p><ul><li>eerst +, dan −: omhoog en dan omlaag, dus een <b>maximum</b></li><li>eerst −, dan +: omlaag en dan omhoog, dus een <b>minimum</b></li></ul><p>Een schets is meestal al genoeg.</p>' }),
        getal('Voor een trein geldt <i>s</i>(<i>t</i>) = 6<i>t</i>² − 0,5<i>t</i>³, met <i>s</i> in meter en <i>t</i> in seconde. Hij vertrekt op <i>t</i> = 0. Op welk tijdstip staat hij weer stil?', '<i>t</i> =', 8, 's', ['Stilstaan betekent: de snelheid <i>s</i>′(<i>t</i>) is nul.', '<i>s</i>′(<i>t</i>) = 12<i>t</i> − 1,5<i>t</i>² = <i>t</i>·(12 − 1,5<i>t</i>)'], '<i>s</i>′(<i>t</i>) = <i>t</i>·(12 − 1,5<i>t</i>) = 0, dus <i>t</i> = 0 (vertrek) of <i>t</i> = 12/1,5 = <b>8,0 s</b>',
          [[4, 'Je hebt twee keer gedifferentieerd. Op dit moment is de snelheid het grootst.'], [12, 'Dit is het tijdstip waarop <i>s</i> = 0. Gevraagd is wanneer de <b>snelheid</b> nul is.']],
          { voor: '<h2>Twee oplossingen</h2><p>Soms is de afgeleide op twee plekken nul. Voorbeeld: 6<i>t</i> − 2<i>t</i>² = 0. Deel dan niet zomaar door <i>t</i>, want dan raak je een oplossing kwijt. Haal <i>t</i> <b>buiten haakjes</b>:</p><p class="form"><i>t</i>·(6 − 2<i>t</i>) = 0</p><p>Een product is nul als een van de twee nul is. Dus <i>t</i> = 0, of 6 − 2<i>t</i> = 0 en dan is <i>t</i> = 3. Kijk daarna in het verhaal welke je nodig hebt.</p>' }),
        getal('Je maakt een kippenren tegen een muur. Je hebt 40 m gaas voor de drie andere kanten. De ren wordt <i>x</i> breed, dus er blijft 40 − 2<i>x</i> over voor de lange kant. De oppervlakte is dan <i>A</i> = <i>x</i>·(40 − 2<i>x</i>). Bereken de grootst mogelijke oppervlakte.', '<i>A</i> =', 200, 'm²', ['Werk eerst de haakjes weg: <i>A</i> = 40<i>x</i> − 2<i>x</i>²', '<i>A</i>′ = 40 − 4<i>x</i> = 0 geeft <i>x</i> = 10.'], '<i>A</i>′ = 40 − 4<i>x</i> = 0, dus <i>x</i> = 10 m. Dan is <i>A</i> = 10 · 20 = <b>200 m²</b>. De lange kant is precies twee keer de korte.',
          [[10, 'Dit is de breedte <i>x</i>. Bereken nu de oppervlakte.'], [100, 'Dit krijg je bij een vierkant met vier kanten gaas. De muur is hier gratis.']]),
      ] },
    {
      id: 'afl-letters', titel: 'Welke letter verandert?', sub: 'Differentiëren in natuurkundeformules', naslag: 'letters',
      doel: 'Je kunt een natuurkundeformule vol letters differentiëren, ook als er een breuk of een wortel in staat.',
      kort: '<p>d<i>A</i>/d<i>r</i> betekent: differentieer <i>A</i> naar <i>r</i>. Alleen <i>r</i> verandert, alle andere letters zijn gewone getallen.</p><p>Schrijf breuken en wortels eerst als macht: 1/<i>x</i> = <i>x</i><sup>−1</sup>, 1/<i>x</i>² = <i>x</i><sup>−2</sup> en √<i>x</i> = <i>x</i><sup>½</sup>. Daarna geldt de gewone regel.</p>',
      vars: { x }, stappen: [
        formule('De oppervlakte van een cirkel is <i>A</i> = π<i>r</i>². Differentieer <i>A</i> naar <i>r</i>. (Typ π als pi, of gebruik de knop.)', 'd<i>A</i>/d<i>r</i> =', '2*pi*r', ['π is een gewoon getal en blijft staan.', '<i>r</i>² → 2<i>r</i>'], 'π blijft staan en <i>r</i>² wordt 2<i>r</i>: $2*pi*r$. Dat is de omtrek! Maak je de cirkel een klein beetje groter, dan komt er een dun randje bij, zo lang als de omtrek.',
          [['pi*r', 'De exponent 2 komt als factor naar voren.'], ['2*r', 'π is een factor en blijft staan.'], ['2*pi*r^2', 'Maak de exponent ook 1 kleiner.']],
          { vars: { r: { b: [1, 5] } }, voor: '<h2>Letters die getallen zijn</h2><p>In les 1 stond er steeds één letter in de formule. In de natuurkunde staan er vaak meer, zoals in <i>E</i> = <i>m</i>·<i>g</i>·<i>h</i>. Vraag je dan af: <b>welke letter verandert er?</b> De andere letters behandel je als gewone getallen, ook als je ze niet weet.</p><p>Til je een tas op, dan verandert <i>h</i>. De massa <i>m</i> en <i>g</i> blijven gelijk. Net zoals 5<i>h</i> → 5 krijg je dan:</p><p class="form"><i>E</i> = <i>m</i>·<i>g</i>·<i>h</i> &nbsp;→&nbsp; d<i>E</i>/d<i>h</i> = <i>m</i>·<i>g</i></p><p>De schrijfwijze d<i>E</i>/d<i>h</i> zegt precies wat je doet: differentieer <i>E</i> <b>naar</b> <i>h</i>. Bij <i>E</i>′ moet je dat zelf bedenken.</p>' }),
        formule('Een auto trekt op met constante versnelling <i>a</i>: <i>s</i> = ½<i>at</i>². Differentieer <i>s</i> naar <i>t</i>.', 'd<i>s</i>/d<i>t</i> =', 'a*t', ['½ en <i>a</i> zijn gewone getallen.', '½ · 2 = 1'], '½<i>a</i> · 2<i>t</i> = $a*t$. Dit is de snelheid. Zo zie je waarom <i>v</i> = <i>at</i> en <i>s</i> = ½<i>at</i>² bij elkaar horen.',
          [['a*t/2', 'De exponent 2 komt als factor naar voren: ½ · 2 = 1.'], ['2*a*t', 'Je bent de ½ vergeten.'], ['t^2/2', 'Je hebt naar <i>a</i> gedifferentieerd. Hier verandert <i>t</i>.'], ['t', 'De versnelling <i>a</i> is een factor en blijft staan.']], { vars: { a: { b: [1, 5] }, t: { b: [1, 5] } } }),
        formule('Voor de middelpuntzoekende kracht geldt <i>F</i> = <i>mv</i>²/<i>r</i>. Differentieer <i>F</i> naar <i>m</i>. Let op: nu verandert de massa.', 'd<i>F</i>/d<i>m</i> =', 'v^2/r', ['<i>v</i>²/<i>r</i> is nu een gewoon getal. Vergelijk met 5<i>m</i> → 5.'], '<i>F</i> = (<i>v</i>²/<i>r</i>)·<i>m</i> is een rechte lijn in <i>m</i>. De helling is $v^2/r$.',
          [['2*m*v/r', 'Je hebt naar <i>v</i> gedifferentieerd. Hier verandert <i>m</i>.'], ['m*v^2/r', 'Dit is <i>F</i> zelf. Vergelijk met 5<i>m</i> → 5.'], ['2*v/r', 'De <i>v</i> verandert niet. Laat <i>v</i>² gewoon staan.']], { vars: { m: { b: [1, 5] }, v: { b: [1, 5] }, r: { b: [1, 5] } } }),
        formule('Geef de afgeleide van <i>f</i>(<i>x</i>) = 3/<i>x</i>.', '<i>f</i>′(<i>x</i>) =', '-3/x^2', ['3/<i>x</i> = 3<i>x</i><sup>−1</sup>', 'De exponent −1 komt ervoor. 1 kleiner dan −1 is −2.'], '3<i>x</i><sup>−1</sup> → 3 · (−1) · <i>x</i><sup>−2</sup> = $-3/x^2$. De min klopt: als <i>x</i> groter wordt, wordt 3/<i>x</i> kleiner.',
          [['3/x^2', 'Let op het teken: de exponent −1 komt ervoor.'], ['-3', '1 kleiner dan −1 is −2, niet 0.'], ['3', 'De <i>x</i> staat onder de deelstreep. Schrijf hem eerst als macht.'], ['-3/x', 'Maak de exponent nog 1 kleiner.']],
          { voor: `<h2>Breuken en wortels</h2><p>De regel voor machten werkt ook als de exponent negatief is of een breuk. Schrijf de functie dan eerst om:</p>${tabel(['Functie', 'Als macht', 'Afgeleide'], [['1/<i>x</i>', '<i>x</i><sup>−1</sup>', '−1 · <i>x</i><sup>−2</sup> = −1/<i>x</i>²'], ['1/<i>x</i>²', '<i>x</i><sup>−2</sup>', '−2 · <i>x</i><sup>−3</sup> = −2/<i>x</i>³'], ['√<i>x</i>', '<i>x</i><sup>½</sup>', '½ · <i>x</i><sup>−½</sup> = 1/(2√<i>x</i>)']])}<p>Pas op: 1 kleiner dan −1 is −2. Je telt dus verder naar beneden.</p>` }),
        formule('Voor de kracht tussen twee ladingen geldt <i>F</i> = <i>k</i>/<i>r</i>², met <i>k</i> een vast getal. Differentieer <i>F</i> naar <i>r</i>.', 'd<i>F</i>/d<i>r</i> =', '-2k/r^3', ['<i>F</i> = <i>k</i>·<i>r</i><sup>−2</sup>', '1 kleiner dan −2 is −3.'], '<i>k</i> · (−2) · <i>r</i><sup>−3</sup> = $-2k/r^3$. De kracht neemt af met de afstand, en dichtbij het snelst.',
          [['2k/r^3', 'Let op het teken: de exponent is −2.'], ['-2k/r', '1 kleiner dan −2 is −3, niet −1.'], ['k/(2r)', 'Je hebt alleen de noemer gedifferentieerd. Schrijf 1/<i>r</i>² eerst als <i>r</i><sup>−2</sup>.']], { vars: { k: { b: [1, 5] }, r: { b: [1, 5] } } }),
      ] },
    {
      id: 'afl-sin', titel: 'Sinus en cosinus', sub: 'Trillingen en wisselspanning differentiëren', naslag: 'sincos',
      doel: 'Je kunt een sinus en een cosinus differentiëren, ook als er een getal tussen de haakjes staat.',
      kort: '<p>sin → cos en cos → −sin, met de hoek in radialen.</p><p>Een getal tussen de haakjes komt ervoor: sin(<i>kt</i>) → <i>k</i>·cos(<i>kt</i>) en cos(<i>kt</i>) → −<i>k</i>·sin(<i>kt</i>).</p><p>Bij een trilling is <i>k</i> = 2π/<i>T</i> of <i>k</i> = 2π<i>f</i>.</p>',
      vars: { t }, stappen: [
        formule('Geef de afgeleide van <i>f</i>(<i>t</i>) = 4·sin(<i>t</i>) + 2.', '<i>f</i>′(<i>t</i>) =', '4*cos(t)', ['Een factor blijft staan, een los getal valt weg.'], '4·sin(<i>t</i>) → 4·cos(<i>t</i>) en 2 → 0. Samen: $4*cos(t)$',
          [['4*cos(t)+2', 'Een los getal verandert niet. De afgeleide daarvan is 0.'], ['-4*cos(t)', 'sin wordt cos, zonder min.'], ['4*sin(t)', 'De sinus wordt een cosinus.']],
          { ...sc, voor: '<h2>De helling van een sinus</h2><p>Kijk naar de gele sinus. In het begin loopt hij het steilst omhoog. Op de top is hij vlak. Daarna daalt hij: de helling is negatief. Teken je bij elk punt hoe steil het is, dan krijg je de blauwe stippellijn: een cosinus.</p><p class="form">sin <i>t</i> → cos <i>t</i> &nbsp;&nbsp;&nbsp; cos <i>t</i> → −sin <i>t</i></p><p>De min bij de cosinus is logisch: een cosinus begint op zijn top en gaat dan omlaag.</p><p>Dit klopt alleen als de hoek in <b>radialen</b> staat. Een heel rondje is dan 2π in plaats van 360°. Zet ook je rekenmachine op radialen.</p>',
            vfig: { x: [0, 6.2832], y: [-1.2, 1.2], xl: 't', yl: '', kaal: true, f: Math.sin, f2: Math.cos } }),
        formule('Geef de afgeleide van <i>f</i>(<i>t</i>) = 5·sin(2<i>t</i>).', '<i>f</i>′(<i>t</i>) =', '10*cos(2t)', ['Wat er tussen de haakjes staat, blijft staan.', '5 · 2 = 10'], '5 · 2 · cos(2<i>t</i>) = $10*cos(2t)$',
          [['5*cos(2t)', 'Het getal 2 moet er nog als factor voor.'], ['10*cos(t)', 'Wat er tussen de haakjes staat, verandert niet.'], ['-10*cos(2t)', 'sin wordt cos, zonder min.'], ['2*cos(2t)', 'Je bent de factor 5 vergeten.']],
          { ...sc, voor: '<h2>Een getal tussen de haakjes</h2><p>Bij sin(3<i>t</i>) gaat alles 3 keer zo snel. De grafiek is 3 keer zo smal, en dus overal 3 keer zo steil. Het getal komt er daarom als factor voor:</p><p class="form">$sin(k*t)$ → $k*cos(k*t)$ &nbsp;&nbsp;&nbsp; $cos(k*t)$ → $-k*sin(k*t)$</p><p>Voorbeeld: 2·sin(7<i>t</i>) → 2 · 7 · cos(7<i>t</i>) = 14·cos(7<i>t</i>).</p>' }),
        formule('Geef de afgeleide van <i>f</i>(<i>t</i>) = 2·cos(3<i>t</i>).', '<i>f</i>′(<i>t</i>) =', '-6*sin(3t)', ['cos wordt min sin.', '2 · 3 = 6'], '2 · (−3) · sin(3<i>t</i>) = $-6*sin(3t)$', [['6*sin(3t)', 'cos wordt <b>min</b> sin.'], ['-2*sin(3t)', 'Het getal 3 moet er nog als factor voor.'], ['-6*cos(3t)', 'De cosinus wordt een sinus.']], sc),
        formule('Voor een schommel geldt <i>u</i>(<i>t</i>) = 3·sin(2π<i>t</i>/6), want één keer heen en weer duurt 6 s. Geef de afgeleide.', '<i>u</i>′(<i>t</i>) =', 'pi*cos(2*pi*t/6)', ['Het getal voor de <i>t</i> is 2π/6.', '3 · 2π/6 = π'], '3 · (2π/6) · cos(2π<i>t</i>/6) = $pi*cos(2*pi*t/6)$',
          [['3*cos(2*pi*t/6)', 'Het getal voor de <i>t</i> is 2π/6. Dat komt er als factor voor.'], ['6*pi*cos(2*pi*t/6)', 'De 6 staat onder de deelstreep: de factor is 2π/6.']],
          { ...sc, voor: '<h2>Een trilling</h2><p>Duurt één trilling 4 s, dan moet de hoek na 4 s precies één rondje zijn: 2π. Daarom staat er tussen de haakjes 2π<i>t</i>/4. Het getal voor de <i>t</i> is dan 2π/4 = 1,57.</p><p>De afgeleide van sin(2π<i>t</i>/4) is dus (2π/4)·cos(2π<i>t</i>/4). Een breuk tussen de haakjes werkt precies hetzelfde als een gewoon getal.</p>' }),
        getal('Een gitaarsnaar beweegt volgens <i>u</i>(<i>t</i>) = 0,20·sin(10<i>t</i>), met <i>u</i> in meter en <i>t</i> in seconde (sterk vertraagd). Bereken de grootste snelheid.', '<i>v</i><sub>max</sub> =', 2, 'm/s', ['Differentieer eerst. De snelheid is <i>u</i>′(<i>t</i>).', 'Een cosinus is hooguit 1.'], '<i>v</i>(<i>t</i>) = 0,20 · 10 · cos(10<i>t</i>) = 2,0·cos(10<i>t</i>). De cosinus is hooguit 1, dus <i>v</i><sub>max</sub> = <b>2,0 m/s</b>.', [[.2, 'Dit is de grootste uitwijking. Differentieer eerst.'], [10, 'Vergeet de factor 0,20 niet.']]),
      ] },
    deel('dvl-3'),
    {
      id: 'afl-exp', titel: 'Halveren en verdubbelen', sub: 'Exponentiële functies met een ander grondtal', naslag: 'exp',
      doel: 'Je kunt functies zoals 2ᵗ en (½)ᵗ differentiëren, en je weet waar de ln 2 bij halveringstijden vandaan komt.',
      kort: '<p><i>g</i><sup><i>t</i></sup> → ln(<i>g</i>)·<i>g</i><sup><i>t</i></sup></p><p>Bij halveren is <i>g</i> = ½ en ln(½) = −ln 2 = −0,693.</p><p>Staat er <i>t</i>/5 in de exponent, dan komt er ook nog een factor 1/5 bij.</p>',
      vars: { t }, extra: { g: {} }, stappen: [
        formule('Geef de afgeleide van <i>f</i>(<i>t</i>) = 3·2<sup><i>t</i></sup>.', '<i>f</i>′(<i>t</i>) =', '3*ln(2)*2^t', ['De 3 blijft staan. Wat is hier <i>g</i>?'], '3 · ln(2) · 2<sup><i>t</i></sup> = $3*ln(2)*2^t$',
          [['3*2^t', 'Alleen bij e is de functie zijn eigen afgeleide. Hier komt er een factor ln 2 bij.'], ['ln(2)*2^t', 'Je bent de factor 3 vergeten.'], ['3*t*2^(t-1)', 'Dit is de regel voor machten zoals <i>t</i>³. Hier staat <i>t</i> in de exponent.']],
          { fn: ['ln'], voor: `<h2>Elk grondtal is een e-macht</h2><p>De e-macht is zijn eigen afgeleide. Maar bij halveren en verdubbelen staan er andere getallen: ½ en 2. Gelukkig kun je elk getal schrijven als een macht van e. Want 2 = e<sup>ln 2</sup>, en dus:</p><p class="form">2<sup><i>t</i></sup> = e<sup>ln(2)·<i>t</i></sup></p><p>Er staat nu een getal voor de <i>t</i> in de exponent: ln 2 = 0,693. Dat komt er als factor voor. Zo krijg je voor elk grondtal <i>g</i>:</p><p class="form">$g^t$ &nbsp;→&nbsp; $ln(g)*g^t$</p><p>Bij <i>g</i> = e is ln(e) = 1, en dan klopt de regel van de e-macht weer.</p>` }),
        formule('Geef de afgeleide van <i>f</i>(<i>t</i>) = 8·(½)<sup><i>t</i></sup>. Typ ½ als (1/2).', '<i>f</i>′(<i>t</i>) =', '-8*ln(2)*(1/2)^t', ['ln(½) = −ln 2', '8 · (−ln 2)'], '8 · ln(½) · (½)<sup><i>t</i></sup> = $-8*ln(2)*(1/2)^t$',
          [['8*ln(2)*(1/2)^t', 'De functie daalt, dus de afgeleide is negatief.'], ['8*(1/2)^t', 'Je bent de factor ln(½) vergeten.'], ['-ln(2)*(1/2)^t', 'Je bent de factor 8 vergeten.']],
          { fn: ['ln'], voor: '<h2>Halveren</h2><p>Bij halveren is het grondtal ½. En ln(½) = −0,693. Dat is precies <b>min</b> ln 2. Dat is altijd zo: ln(1/<i>a</i>) = −ln <i>a</i>. Dus</p><p class="form">$(1/2)^t$ &nbsp;→&nbsp; $-ln(2)*(1/2)^t$</p><p>De min klopt, want de functie daalt.</p>' }),
        formule('Van een stof zijn er in het begin 100 mg. De halveringstijd is 4 uur: <i>m</i>(<i>t</i>) = 100·(½)<sup><i>t</i>/4</sup>. Geef de afgeleide.', '<i>m</i>′(<i>t</i>) =', '-25*ln(2)*(1/2)^(t/4)', ['De exponent is <i>t</i>/4, dus er komt een factor ¼ bij.', '100 · (−ln 2) · ¼'], '100 · (−ln 2) · ¼ · (½)<sup><i>t</i>/4</sup> = $-25*ln(2)*(1/2)^(t/4)$',
          [['-100*ln(2)*(1/2)^(t/4)', 'De exponent is <i>t</i>/4. Er komt nog een factor ¼ bij.'], ['25*ln(2)*(1/2)^(t/4)', 'De hoeveelheid neemt af. Let op het teken.'], ['-400*ln(2)*(1/2)^(t/4)', 'De factor is ¼ en niet 4: het gaat juist langzamer.'], ['-25*(1/2)^(t/4)', 'Je bent de ln 2 vergeten.']],
          { fn: ['ln'], voor: '<h2>Een halveringstijd</h2><p>Halveert iets elke 5 uur in plaats van elk uur, dan gaat alles 5 keer zo langzaam. In de exponent staat dan <i>t</i>/5. De grafiek is ook 5 keer zo vlak, dus er komt een factor 1/5 bij:</p><p class="form">$(1/2)^(t/5)$ &nbsp;→&nbsp; $-ln(2)/5*(1/2)^(t/5)$</p>' }),
        getal('Hoeveel mg van deze stof verdwijnt er per uur, precies op <i>t</i> = 0?', '', 25 * Math.LN2, 'mg/uur', ['Vul <i>t</i> = 0 in je afgeleide in. (½)⁰ = 1', '25·ln 2'], '<i>m</i>′(0) = −25·ln 2 · 1 = −17,3. Er verdwijnt dus <b>17 mg per uur</b>. Na 4 uur is er toch maar 50 mg weg, en geen 69 mg. Want het gaat steeds langzamer.',
          [[12.5, 'Dit is het gemiddelde over de eerste 4 uur. In het begin gaat het sneller.'], [100 * Math.LN2, 'Je bent de factor ¼ vergeten.']]),
        keuze('Na één halveringstijd is de helft van de stof weg. Wat is er dan gebeurd met de snelheid waarmee de stof verdwijnt?', ['Die is ook gehalveerd.', 'Die is gelijk gebleven.', 'Die is 4 keer zo klein geworden.', 'Die is nul geworden.'], ['Kijk naar <i>m</i>′(<i>t</i>). Welk deel hangt van <i>t</i> af?'], 'In de afgeleide staat dezelfde factor (½)<sup><i>t</i>/4</sup>. Is die gehalveerd, dan is alles gehalveerd. Hoe minder er is, hoe langzamer het gaat.'),
      ] },
    {
      id: 'afl-ketting', titel: 'Een functie in een functie', sub: 'De kettingregel', naslag: 'ketting',
      doel: 'Je herkent een functie in een functie, en je kunt die differentiëren.',
      kort: '<ol><li>Differentieer de buitenste functie. Laat de binnenkant staan.</li><li>Vermenigvuldig met de afgeleide van de binnenkant.</li></ol><p>De factor die bij sin(<i>kt</i>) en e<sup><i>kt</i></sup> naar voren komt, is hier een voorbeeld van.</p>',
      vars: { x }, stappen: [
        keuze('Wat is de binnenste functie van √(<i>x</i>² + 9)?', ['<i>x</i>² + 9', '√<i>x</i>', '<i>x</i>²', '9'], ['Wat reken je het eerst uit als je een getal invult?'], 'Je rekent eerst <i>x</i>² + 9 uit. Dat is de binnenkant. De wortel is de buitenkant.',
          { voor: '<h2>Buitenkant en binnenkant</h2><p>Vul in (2<i>x</i> + 1)³ eens <i>x</i> = 4 in. Je rekent eerst 2 · 4 + 1 = 9 uit, en daarna 9³. Er zitten dus twee functies in elkaar:</p><ul><li>binnenkant, die reken je het eerst uit: 2<i>x</i> + 1</li><li>buitenkant, die komt daarna: (…)³</li></ul>' }),
        formule('Geef de afgeleide van <i>f</i>(<i>x</i>) = (2<i>x</i> + 5)³.', '<i>f</i>′(<i>x</i>) =', '6(2x+5)^2', ['Buitenkant: 3·(2<i>x</i> + 5)²', 'Binnenkant: 2<i>x</i> + 5 → 2'], '3·(2<i>x</i> + 5)² · 2 = $6(2x+5)^2$',
          [['3(2x+5)^2', 'Vermenigvuldig nog met de afgeleide van de binnenkant.'], ['24x^2', 'De binnenkant blijft in zijn geheel staan.'], ['6(2x+5)^3', 'Maak de exponent ook 1 kleiner.'], ['12', 'Differentieer eerst alleen de buitenkant en laat de binnenkant staan.']],
          { voor: '<h2>De kettingregel</h2><p>Bij sin(3<i>t</i>) kwam er een factor 3 voor, omdat de binnenkant 3 keer zo snel verandert als <i>t</i>. Dat geldt voor elke binnenkant:</p><p class="form">afgeleide van de buitenkant × afgeleide van de binnenkant</p><p>Voorbeeld: (4<i>x</i> + 1)⁵.</p><ol><li>Buitenkant: (…)⁵ → 5·(…)⁴. Laat staan wat er binnen staat: 5·(4<i>x</i> + 1)⁴.</li><li>Binnenkant: 4<i>x</i> + 1 → 4.</li><li>Samen: 5·(4<i>x</i> + 1)⁴ · 4 = 20·(4<i>x</i> + 1)⁴.</li></ol>' }),
        formule('Geef de afgeleide van <i>f</i>(<i>x</i>) = √(<i>x</i>² + 9).', '<i>f</i>′(<i>x</i>) =', 'x/sqrt(x^2+9)', ['Buitenkant: 1/(2√(<i>x</i>² + 9))', 'Binnenkant: <i>x</i>² + 9 → 2<i>x</i>. De 2 valt weg.'], '1/(2√(<i>x</i>² + 9)) · 2<i>x</i> = $x/sqrt(x^2+9)$',
          [['1/(2*sqrt(x^2+9))', 'Vermenigvuldig nog met de afgeleide van de binnenkant.'], ['2x/sqrt(x^2+9)', 'Bij de wortel hoort een factor ½.'], ['1/(2*sqrt(2x))', 'De binnenkant blijft staan onder de wortel.']],
          { fn: ['√'], voor: '<h2>Een wortel</h2><p>Voorbeeld: √(6<i>x</i> + 1). Een wortel is een macht met exponent ½, dus √(…) → 1/(2√(…)).</p><ol><li>Buitenkant: 1/(2√(6<i>x</i> + 1))</li><li>Binnenkant: 6<i>x</i> + 1 → 6</li><li>Samen: 6/(2√(6<i>x</i> + 1)) = 3/√(6<i>x</i> + 1)</li></ol>' }),
        formule('Differentieer <i>y</i> = (<i>R</i> + <i>b</i>)² naar <i>R</i>. De letter <i>b</i> is een gewoon getal.', 'd<i>y</i>/d<i>R</i> =', '2(R+b)', ['Buitenkant: 2·(<i>R</i> + <i>b</i>)', 'De binnenkant <i>R</i> + <i>b</i> heeft als afgeleide 1.'], '2·(<i>R</i> + <i>b</i>) · 1 = $2(R+b)$. De binnenkant verandert net zo snel als <i>R</i>, dus de factor is 1.', [['2R', '<i>b</i> zit ook in de binnenkant en blijft staan.'], ['2(R+b)*b', 'De afgeleide van <i>R</i> + <i>b</i> naar <i>R</i> is 1.'], ['R+b', 'De exponent 2 komt als factor naar voren.']], { vars: { R: { b: [1, 5] }, b: { b: [1, 5] } } }),
      ] },
    {
      id: 'afl-product', titel: 'Keer en gedeeld door', sub: 'De productregel en de quotiëntregel', naslag: 'product',
      doel: 'Je kunt een product en een breuk differentiëren waarin de variabele twee keer voorkomt.',
      kort: '<p>Product: (<i>f</i>·<i>g</i>)′ = <i>f</i>′·<i>g</i> + <i>f</i>·<i>g</i>′. Om de beurt.</p><p>Breuk: (noemer · teller′ − teller · noemer′)/noemer².</p><p>Een breuk is nul als de <b>teller</b> nul is. Voor een maximum hoef je dus alleen naar de teller te kijken.</p>',
      vars: { x }, stappen: [
        formule('Geef de afgeleide van <i>y</i>(<i>x</i>) = <i>x</i>³·sin(<i>x</i>).', '<i>y</i>′(<i>x</i>) =', '3x^2*sin(x)+x^3*cos(x)', ['<i>f</i> = <i>x</i>³ geeft <i>f</i>′ = 3<i>x</i>², en <i>g</i> = sin(<i>x</i>) geeft <i>g</i>′ = cos(<i>x</i>).', '<i>f</i>′·<i>g</i> + <i>f</i>·<i>g</i>′'], '$3x^2*sin(x)+x^3*cos(x)$',
          [['3x^2*cos(x)', 'Je hebt de twee afgeleiden vermenigvuldigd. Doe ze om de beurt en tel op.'], ['3x^2*sin(x)-x^3*cos(x)', 'Bij de productregel hoort een plus.'], ['3x^2*sin(x)', 'De tweede helft ontbreekt: <i>f</i>·<i>g</i>′.']],
          { ...sc, voor: '<h2>De productregel</h2><p>Een rechthoekig scherm wordt breder én hoger. De oppervlakte is breedte <i>f</i> keer hoogte <i>g</i>. Er komt een strook bij langs de zijkant (<i>f</i>′·<i>g</i>) en een strook langs de bovenkant (<i>f</i>·<i>g</i>′).</p><div data-fig="rechthoek"></div><p>Daarom:</p><p class="form">(<i>f</i>·<i>g</i>)′ = <i>f</i>′·<i>g</i> + <i>f</i>·<i>g</i>′</p><p>Voorbeeld: <i>y</i> = <i>x</i>·cos(<i>x</i>).</p><ul><li><i>f</i> = <i>x</i>, dus <i>f</i>′ = 1</li><li><i>g</i> = cos(<i>x</i>), dus <i>g</i>′ = −sin(<i>x</i>)</li><li><i>y</i>′ = 1·cos(<i>x</i>) + <i>x</i>·(−sin(<i>x</i>)) = cos(<i>x</i>) − <i>x</i>·sin(<i>x</i>)</li></ul>' }),
        formule('Geef de afgeleide van <i>y</i>(<i>x</i>) = <i>x</i>·e<sup>2<i>x</i></sup>.', '<i>y</i>′(<i>x</i>) =', 'e^(2x)+2x*e^(2x)', ['<i>f</i> = <i>x</i> en <i>g</i> = e<sup>2<i>x</i></sup>', 'e<sup>2<i>x</i></sup> → 2·e<sup>2<i>x</i></sup>'], '1·e<sup>2<i>x</i></sup> + <i>x</i>·2·e<sup>2<i>x</i></sup> = $e^(2x)+2x*e^(2x)$', [['2*e^(2x)', 'Je hebt de twee afgeleiden vermenigvuldigd. Doe ze om de beurt en tel op.'], ['e^(2x)+x*e^(2x)', 'De afgeleide van e<sup>2<i>x</i></sup> is 2·e<sup>2<i>x</i></sup>.']], { fn: ['e^'] }),
        formule('Geef de afgeleide van <i>f</i>(<i>x</i>) = <i>x</i>²/(<i>x</i> + 1).', '<i>f</i>′(<i>x</i>) =', '(x^2+2x)/(x+1)^2', ['teller′ = 2<i>x</i> en noemer′ = 1', '((<i>x</i> + 1)·2<i>x</i> − <i>x</i>²·1)/(<i>x</i> + 1)²'], '((<i>x</i> + 1)·2<i>x</i> − <i>x</i>²)/(<i>x</i> + 1)² = $(x^2+2x)/(x+1)^2$',
          [['2x', 'Je hebt teller en noemer apart gedifferentieerd en gedeeld. Gebruik de regel voor een breuk.'], ['(-x^2-2x)/(x+1)^2', 'Je hebt de volgorde omgedraaid: noemer · teller′ komt eerst.'], ['(x^2+2x)/(x+1)', 'Deel door de noemer in het kwadraat.'], ['(3x^2+2x)/(x+1)^2', 'Er hoort een min tussen.']],
          { voor: '<h2>De quotiëntregel</h2><p>Staat <i>x</i> boven én onder de deelstreep, dan gebruik je:</p><p class="form">(noemer · teller′ − teller · noemer′)/noemer²</p><p>Voorbeeld: 2<i>x</i>/(<i>x</i> + 3).</p><ul><li>teller = 2<i>x</i>, dus teller′ = 2</li><li>noemer = <i>x</i> + 3, dus noemer′ = 1</li><li>((<i>x</i> + 3)·2 − 2<i>x</i>·1)/(<i>x</i> + 3)² = 6/(<i>x</i> + 3)²</li></ul><p>Er staat een min, want als de noemer groter wordt, wordt de breuk kleiner.</p>' }),
        getal('Bij welke positieve <i>x</i> is <i>f</i>(<i>x</i>) = 10<i>x</i>/(<i>x</i>² + 9) het grootst?', '<i>x</i> =', 3, '', ['De teller van de afgeleide is (<i>x</i>² + 9)·10 − 10<i>x</i>·2<i>x</i>.', '90 − 10<i>x</i>² = 0'], 'Teller: 10<i>x</i>² + 90 − 20<i>x</i>² = 90 − 10<i>x</i>² = 0, dus <i>x</i>² = 9 en <i>x</i> = <b>3</b>', [[9, 'Dit is <i>x</i>². Neem nog de wortel.'], [5 / 3, 'Dit is de waarde van <i>f</i>. Gevraagd is <i>x</i>.']],
          { voor: '<h2>Het maximum van een breuk</h2><p>Bij een maximum is de afgeleide nul. Een breuk is nul als de <b>teller</b> nul is, wat er ook onder staat. Je hoeft dus alleen de teller van de afgeleide gelijk aan nul te stellen. De noemer hoef je niet uit te werken.</p>' }),
      ] },
  ];

  /* ═══ naslag ═══ */
  th.naslag = {
    onderwerpen: ['afgeleide', 'machten', 'maximum', 'letters', 'sincos', 'exp', 'ln', 'ketting', 'product', 'quotient'],
    plan: `<ol>
      <li><b>Wat wordt er gevraagd?</b> Hoe snel iets verandert: de afgeleide. Het grootste of kleinste: afgeleide gelijk aan nul.</li>
      <li><b>Welke letter verandert er?</b> De andere letters zijn gewone getallen.</li>
      <li><b>Kijk welk type het is.</b><ul>
        <li>losse machten: exponent ervoor, 1 eraf (les 1)</li>
        <li>breuk of wortel met één keer <i>x</i>: schrijf als macht (les 3)</li>
        <li>sin of cos (les 4), e-macht (les 5), ander grondtal (les 6)</li>
        <li>een functie in een functie: kettingregel (les 7)</li>
        <li><i>x</i> op twee plekken, keer of gedeeld door elkaar (les 8)</li></ul></li>
      <li><b>Vul pas daarna getallen in.</b></li>
      <li><b>Controleer.</b> Klopt het teken: stijgt of daalt het? Klopt de eenheid, bijvoorbeeld “per seconde”?</li></ol>`,
    kaart: `${tabel(['Functie', 'Afgeleide'], [['los getal', '0'], ['$t^n$', '$n*t^(n-1)$'], ['$1/x$', '$-1/x^2$'], ['$sqrt(x)$', '$1/(2*sqrt(x))$'], ['$sin(k*t)$', '$k*cos(k*t)$'], ['$cos(k*t)$', '$-k*sin(k*t)$'], ['$e^(k*t)$', '$k*e^(k*t)$'], ['$g^t$', '$ln(g)*g^t$'], ['$ln(x)$', '$1/x$']])}
      ${tabel(['Regel', ''], [['<i>f</i> + <i>g</i>', '<i>f</i>′ + <i>g</i>′'], ['<i>f</i> · <i>g</i>', '<i>f</i>′·<i>g</i> + <i>f</i>·<i>g</i>′'], ['teller/noemer', '(noemer · teller′ − teller · noemer′)/noemer²'], ['functie in functie', 'afgeleide buitenkant × afgeleide binnenkant']])}
      ${tabel(['Natuurkunde', ''], [['snelheid', '<i>v</i> = <i>s</i>′'], ['versnelling', '<i>a</i> = <i>v</i>′ = <i>s</i>″'], ['activiteit', '<i>A</i> = −<i>N</i>′'], ['inductiespanning', '<i>U</i><sub>ind</sub> = −<i>N</i>·<i>Φ</i>′'], ['maximum of minimum', 'afgeleide = 0']])}`,
  };

  /* ═══ extra hulp bij de opgaven ═══ */
  const om = { b: [1, 3], ook: ['w', 'omega'] }, half = { b: [1, 4], s: ['t', '½'], ook: ['t½', 't1/2', 't(1/2)'] };
  koppel(th, {
    'afg-metro': {
      lessen: ['dvl-1', 'afl-top'],
      natkort: '<ul><li>De snelheid is de afgeleide van de plaats: <i>v</i> = <i>s</i>′.</li><li>De versnelling is de afgeleide van de snelheid: <i>a</i> = <i>v</i>′. Een negatieve versnelling betekent hier afremmen.</li><li>Voor een versnelling is een kracht nodig: <i>F</i> = <i>m</i>·<i>a</i>. Die kracht voel je.</li></ul>',
      stappen: [
        { zie: 'machten', kleinOpen: true, klein: [
          formule('Differentieer eerst alleen 0,45<i>t</i>².', '', '0.90t', ['0,45 · 2 · <i>t</i>'], '0,45 · 2<i>t</i> = 0,90<i>t</i>', [['0.45t', 'De exponent 2 komt als factor naar voren.']]),
          formule('Differentieer nu 0,0050<i>t</i>³.', '', '0.015t^2', ['0,0050 · 3 · <i>t</i>²'], '0,0050 · 3<i>t</i>² = 0,015<i>t</i>². Trek dit af van de eerste term.', [['0.0050t^2', 'De exponent 3 komt als factor naar voren.'], ['0.015t^3', 'Maak de exponent 1 kleiner.']])],
          nog: formule('Voor een tram geldt <i>s</i>(<i>t</i>) = 0,60<i>t</i>² − 0,010<i>t</i>³. Geef de formule voor de snelheid.', '<i>v</i>(<i>t</i>) =', '1.2t-0.030t^2', ['0,60 · 2 en 0,010 · 3'], '$1.2t-0.030t^2$', [['1.2t-0.020t^2', 'Bij <i>t</i>³ komt er een factor 3 naar voren.']]) },
        { zie: 'maximum', kleinOpen: true, klein: [
          getal('Op welk tijdstip staat de metro weer stil?', '<i>t</i> =', 60, 's', ['0,90<i>t</i> − 0,015<i>t</i>² = <i>t</i>·(0,90 − 0,015<i>t</i>)', '<i>t</i> = 0,90/0,015'], '<i>v</i> = 0 geeft <i>t</i> = 0 (vertrek) of <i>t</i> = 0,90/0,015 = 60 s. Vul dit in <i>s</i>(<i>t</i>) in.', [[30, 'Dit is het tijdstip waarop de versnelling nul is.']])],
          nog: getal('Voor de tram geldt <i>s</i>(<i>t</i>) = 0,60<i>t</i>² − 0,010<i>t</i>³ en <i>v</i>(<i>t</i>) = 1,2<i>t</i> − 0,030<i>t</i>². Hoe ver komt hij tot hij weer stilstaat?', '<i>s</i> =', 320, 'm', ['Los eerst op: 1,2<i>t</i> − 0,030<i>t</i>² = 0', '<i>t</i> = 1,2/0,030 = 40 s'], '<i>t</i> = 40 s en <i>s</i>(40) = 960 − 640 = <b>320 m</b>', [[40, 'Dit is de tijd.']]) },
        { zie: 'maximum', kleinOpen: true, klein: [
          formule('Geef de afgeleide van de snelheid <i>v</i>(<i>t</i>) = 0,90<i>t</i> − 0,015<i>t</i>².', '<i>v</i>′(<i>t</i>) =', '0.90-0.030t', ['0,90<i>t</i> → 0,90'], '0,90 − 0,030<i>t</i>. Dit is de versnelling.', [['0.90t-0.030t', '0,90<i>t</i> is een rechte lijn met helling 0,90.']]),
          getal('Op welk tijdstip is die nul?', '<i>t</i> =', 30, 's', ['0,90 = 0,030<i>t</i>'], '<i>t</i> = 0,90/0,030 = 30 s. Vul dit in <i>v</i>(<i>t</i>) in.')],
          nog: getal('Bereken de topsnelheid van de tram met <i>v</i>(<i>t</i>) = 1,2<i>t</i> − 0,030<i>t</i>².', '<i>v</i><sub>max</sub> =', 12, 'm/s', ['<i>v</i>′(<i>t</i>) = 1,2 − 0,060<i>t</i> = 0'], '<i>t</i> = 20 s en <i>v</i>(20) = 24 − 12 = <b>12 m/s</b>', [[20, 'Dit is het tijdstip.']]) },
        { zie: 'afgeleide' }] },
    'afg-trilling': {
      lessen: ['afl-letters', 'afl-sin'],
      natkort: '<ul><li>De uitwijking <i>u</i> is de afstand tot de evenwichtsstand. De grootste uitwijking is de amplitude <i>A</i>.</li><li>De trillingstijd <i>T</i> is de tijd voor één keer heen en weer.</li><li>Een veer trekt terug met een kracht <i>C</i>·<i>u</i>. Hoe stugger de veer, hoe groter <i>C</i>.</li><li>Tweede wet van Newton: <i>F</i><sub>res</sub> = <i>m</i>·<i>a</i>.</li></ul>',
      stappen: [
        { zie: 'sincos', kleinOpen: true, klein: [
          keuze('Welke letter verandert er in de tijd?', ['alleen <i>t</i>', '<i>t</i> en <i>T</i>', '<i>A</i>, <i>t</i> en <i>T</i>'], ['<i>T</i> is de vaste duur van één trilling.'], '<i>A</i> en <i>T</i> zijn vaste getallen van deze trilling.'),
          formule('Welk getal staat er in sin(2π<i>t</i>/<i>T</i>) voor de <i>t</i>?', '<i>k</i> =', '2*pi/T', ['Schrijf 2π<i>t</i>/<i>T</i> als (…)·<i>t</i>'], '2π/<i>T</i>. Dit komt er als factor voor, en de sinus wordt een cosinus.', [['2*pi', 'De <i>T</i> staat er ook nog onder.'], ['2*pi*T', 'De <i>T</i> staat onder de deelstreep.']], { vars: { T: { b: [1, 4] } } })],
          nog: formule('Voor de lading in een antenne geldt <i>q</i>(<i>t</i>) = <i>Q</i>·sin(2π<i>ft</i>). Geef de afgeleide.', '<i>q</i>′(<i>t</i>) =', '2*pi*f*Q*cos(2*pi*f*t)', ['Het getal voor de <i>t</i> is 2π<i>f</i>.'], '$2*pi*f*Q*cos(2*pi*f*t)$', [['Q*cos(2*pi*f*t)', 'De factor 2π<i>f</i> moet er nog voor.']], { ...sc, vars: { Q: { b: [1, 5] }, f: { b: [.3, 2] }, t: { b: [.1, 3] } } }) },
        { zie: 'sincos', kleinOpen: true, klein: [
          formule('Differentieer alleen cos(2π<i>t</i>/<i>T</i>).', '', '-2*pi/T*sin(2*pi*t/T)', ['cos(<i>kt</i>) → −<i>k</i>·sin(<i>kt</i>)'], '−(2π/<i>T</i>)·sin(2π<i>t</i>/<i>T</i>). Vermenigvuldig dit met de factor 2π<i>A</i>/<i>T</i> die er al stond.', [['2*pi/T*sin(2*pi*t/T)', 'cos wordt <b>min</b> sin.'], ['-sin(2*pi*t/T)', 'De factor 2π/<i>T</i> moet er nog voor.']], { ...sc, vars: { T: { b: [1, 4] }, t: { b: [.1, 5] } } })],
          nog: formule('Geef de <b>tweede</b> afgeleide van <i>u</i>(<i>t</i>) = <i>A</i>·sin(<i>ωt</i>).', '<i>u</i>″(<i>t</i>) =', '-A*ω^2*sin(ω*t)', ['Eerst: <i>Aω</i>·cos(<i>ωt</i>)', 'Er komt twee keer een factor <i>ω</i> bij.'], '$-A*ω^2*sin(ω*t)$', [['A*ω^2*sin(ω*t)', 'Let op het teken.'], ['-A*ω*sin(ω*t)', 'Er komt twee keer een factor <i>ω</i> bij.']], { ...sc, vars: { A: { b: [1, 5] }, ω: om, t: { b: [.1, 1] } } }) },
        { zie: 'letters', klein: [
          keuze('Vul <i>a</i> = −(4π²/<i>T</i>²)·<i>u</i> in bij <i>m</i>·<i>a</i> = −<i>C</i>·<i>u</i>. Links en rechts valt −<i>u</i> weg. Wat houd je over?', ['<i>m</i>·4π²/<i>T</i>² = <i>C</i>', '<i>m</i>·4π²·<i>T</i>² = <i>C</i>', '4π²/<i>T</i>² = <i>m</i>·<i>C</i>'], ['<i>m</i>·(4π²/<i>T</i>²)·<i>u</i> = <i>C</i>·<i>u</i>'], 'Vermenigvuldig nu met <i>T</i>², deel door <i>C</i>, en neem de wortel.')],
          nog: formule('De frequentie is <i>f</i> = 1/<i>T</i>. Geef de formule voor de frequentie van een massa aan een veer.', '<i>f</i> =', 'sqrt(C/m)/(2*pi)', ['Draai <i>T</i> = 2π√(<i>m</i>/<i>C</i>) om.'], '$sqrt(C/m)/(2*pi)$', [['sqrt(m/C)/(2*pi)', 'Als je de breuk omdraait, draait ook de breuk onder de wortel om.'], ['2*pi*sqrt(C/m)', 'De 2π komt onder de deelstreep.']], { fn: ['√'], vars: { m: { b: [.5, 4] }, C: { b: [1, 9] } } }) },
        { zie: 'sincos', nog: getal('Een brug trilt met een amplitude van 0,20 m en een trillingstijd van 4,0 s. Bereken de maximale versnelling.', '<i>a</i><sub>max</sub> =', 4 * Math.PI * Math.PI * .2 / 16, 'm/s²', ['<i>a</i><sub>max</sub> = 4π²<i>A</i>/<i>T</i>²'], '4π²·0,20/4,0² = <b>0,49 m/s²</b>', [[2 * Math.PI * .2 / 4, 'Dit is de maximale snelheid.']]) },
        { zie: 'sincos' }] },
    'afg-verval': {
      lessen: ['dvl-3', 'afl-exp'],
      natkort: '<ul><li>Een radioactieve kern verandert vroeg of laat vanzelf in een andere kern. Dat heet vervallen.</li><li>De halveringstijd <i>t</i><sub>½</sub> is de tijd waarin de helft van de kernen vervalt.</li><li>De activiteit <i>A</i> is het aantal kernen dat per seconde vervalt. De eenheid is becquerel (Bq).</li></ul>',
      stappen: [
        { zie: 'exp', klein: [
          formule('Welke factor hoort bij het grondtal ½?', '', '-ln(2)', ['ln(<i>g</i>), met <i>g</i> = ½'], 'ln(½) = −ln 2', [['ln(2)', 'ln(½) is negatief.']], { fn: ['ln'], vars: { t: { b: [1, 2] } } }),
          formule('Welke factor komt er bij doordat er <i>t</i>/<i>t</i><sub>½</sub> in de exponent staat?', '', '1/th', ['Vergelijk met <i>t</i>/5: dan is de factor 1/5.'], '1/<i>t</i><sub>½</sub>. Zet beide factoren voor <i>N</i>(<i>t</i>). Daarna komt er nog een min bij, want <i>A</i> = −<i>N</i>′.', [['th', 'De halveringstijd staat onder de deelstreep.']], { vars: { th: half } })],
          nog: formule('Straling in lood: <i>I</i>(<i>d</i>) = <i>I</i><sub>0</sub>·(½)<sup><i>d</i>/<i>h</i></sup>, met <i>h</i> de halveringsdikte. Geef −<i>I</i>′(<i>d</i>).', '−<i>I</i>′(<i>d</i>) =', 'ln(2)/h*I0*(1/2)^(d/h)', ['De factoren zijn ln(½) en 1/<i>h</i>.'], '$ln(2)/h*I0*(1/2)^(d/h)$', [['-ln(2)/h*I0*(1/2)^(d/h)', 'Dit is <i>I</i>′(<i>d</i>). Er stond al een min voor.'], ['ln(2)*I0*(1/2)^(d/h)', 'De factor 1/<i>h</i> ontbreekt nog.']], { fn: ['ln'], vars: { I0: { b: [2, 9], s: ['I', '0'], ook: ['I₀', 'Io'] }, d: { b: [.2, 6] }, h: { b: [1, 4] } } }) },
        { zie: 'exp', klein: [
          getal('Reken de halveringstijd van 1,25·10⁹ jaar om naar seconde. Typ een groot getal als 1,2·10^6 of 1,2e6.', '<i>t</i><sub>½</sub> =', 1.25e9 * 3.156e7, 's', ['1 jaar = 3,156·10⁷ s'], '1,25·10⁹ · 3,156·10⁷ = 3,94·10¹⁶ s. Vul dit in de formule <i>A</i> = (ln 2/<i>t</i><sub>½</sub>)·<i>N</i> in.')],
          nog: getal('Een bron bevat 1,0·10¹² kernen jood-131. De halveringstijd is 8,0 dagen. Bereken de activiteit.', '<i>A</i> =', Math.LN2 * 1e12 / 691200, 'Bq', ['8,0 dagen = 6,91·10⁵ s'], 'ln 2 · 1,0·10¹²/6,91·10⁵ = <b>1,0·10⁶ Bq</b>', [[Math.LN2 * 1e12 / 8, 'Reken de halveringstijd om naar seconde.']]) },
        { zie: 'afgeleide', klein: [
          keuze('Welke formule hoort bij de raaklijn?', ['<i>y</i> = <i>N</i><sub>0</sub> − (ln 2/<i>t</i><sub>½</sub>)·<i>N</i><sub>0</sub>·<i>t</i>', '<i>y</i> = <i>N</i><sub>0</sub> − (ln 2/<i>t</i><sub>½</sub>)·<i>t</i>', '<i>y</i> = <i>N</i><sub>0</sub>·(½)<sup><i>t</i>/<i>t</i>½</sup>'], ['Een rechte lijn: beginwaarde plus helling keer <i>t</i>.'], 'De beginwaarde is <i>N</i><sub>0</sub> en de helling is −(ln 2/<i>t</i><sub>½</sub>)·<i>N</i><sub>0</sub>. Stel nu <i>y</i> = 0 en deel door <i>N</i><sub>0</sub>.')],
          nog: getal('De halveringstijd van jood-131 is 8,0 dagen. Na hoeveel dagen snijdt de raaklijn op <i>t</i> = 0 de tijdas?', '<i>t</i> =', 8 / Math.LN2, 'dagen', ['<i>t</i><sub>½</sub>/ln 2'], '8,0/0,693 = <b>12 dagen</b>', [[16, 'De raaklijn is steiler dan de lijn door het punt bij één halveringstijd.']]) },
        { zie: 'exp' }] },
    'afg-dynamo': {
      lessen: ['afl-letters', 'afl-sin'],
      natkort: '<ul><li>De magnetische flux <i>Φ</i> zegt hoeveel magneetveld er door de spoel gaat. Staat de spoel recht voor het veld, dan is de flux maximaal: <i>B</i>·<i>A</i>. Een kwartslag verder is hij nul.</li><li>Verandert de flux, dan ontstaat er een spanning. Hoe sneller de verandering, hoe groter de spanning.</li><li>Elke winding levert die spanning. Met <i>N</i> windingen krijg je <i>N</i> keer zoveel.</li></ul>',
      stappen: [
        { zie: 'sincos', klein: [
          formule('Geef eerst de afgeleide van de flux <i>Φ</i>(<i>t</i>) = <i>BA</i>·cos(2π<i>ft</i>).', '<i>Φ</i>′(<i>t</i>) =', '-2*pi*f*B*A*sin(2*pi*f*t)', ['Het getal voor de <i>t</i> is 2π<i>f</i>.', 'cos(<i>kt</i>) → −<i>k</i>·sin(<i>kt</i>)'], '$-2*pi*f*B*A*sin(2*pi*f*t)$. Vermenigvuldig dit nu met −<i>N</i>.', [['2*pi*f*B*A*sin(2*pi*f*t)', 'cos wordt <b>min</b> sin.'], ['-B*A*sin(2*pi*f*t)', 'De factor 2π<i>f</i> moet er nog voor.']], sc)],
          nog: formule('Een andere spoel begint een kwartslag verder: <i>Φ</i>(<i>t</i>) = <i>BA</i>·sin(2π<i>ft</i>). Geef <i>U</i><sub>ind</sub>(<i>t</i>) = −<i>N</i>·<i>Φ</i>′(<i>t</i>).', '<i>U</i><sub>ind</sub>(<i>t</i>) =', '-2*pi*f*N*B*A*cos(2*pi*f*t)', ['sin(<i>kt</i>) → <i>k</i>·cos(<i>kt</i>)'], '$-2*pi*f*N*B*A*cos(2*pi*f*t)$', [['2*pi*f*N*B*A*cos(2*pi*f*t)', 'De min uit de formule voor <i>U</i><sub>ind</sub> blijft hier staan.']], sc) },
        { zie: 'sincos', nog: getal('Een generator heeft 500 windingen van 20 cm² in een veld van 0,10 T en draait 50 keer per seconde rond. Bereken de maximale spanning.', '<i>U</i><sub>max</sub> =', 2 * Math.PI * 50 * 500 * .1 * 2e-3, 'V', ['20 cm² = 2,0·10⁻³ m²'], '2π·50·500·0,10·2,0·10⁻³ = <b>31 V</b>', [[5, 'Je bent de factor 2π vergeten.']]) },
        { zie: 'afgeleide' }, { zie: 'sincos' }] },
    'afg-accu': {
      lessen: ['afl-top', 'afl-ketting', 'afl-product'],
      natkort: '<ul><li>Bij weerstanden in serie tel je de weerstanden op. De stroom is overal gelijk.</li><li>Wet van Ohm: <i>U</i> = <i>I</i>·<i>R</i>, dus <i>I</i> = <i>U</i>/<i>R</i><sub>totaal</sub>.</li><li>Vermogen in een weerstand: <i>P</i> = <i>I</i>²·<i>R</i>.</li></ul>',
      stappen: [
        { zie: 'letters', klein: [
          formule('Geef eerst de stroomsterkte.', '<i>I</i> =', 'U/(R+Ri)', ['De twee weerstanden staan in serie: tel ze op.'], '$U/(R+Ri)$. Vul dit in bij <i>P</i> = <i>I</i>²·<i>R</i>.', [['U/R', 'De inwendige weerstand telt ook mee.']])],
          nog: formule('Geef ook een formule voor het vermogen dat in de batterij <b>zelf</b> verloren gaat.', '<i>P</i><sub>verlies</sub> =', 'U^2*Ri/(R+Ri)^2', ['De stroom is overal gelijk. Welke weerstand hoort bij de batterij?'], '$U^2*Ri/(R+Ri)^2$', [['U^2*R/(R+Ri)^2', 'Dit is het vermogen van het apparaat.']]) },
        { zie: 'quotient', klein: [
          formule('De teller is <i>U</i>²·<i>R</i> en de noemer is (<i>R</i> + <i>R</i><sub>i</sub>)². Differentieer de noemer naar <i>R</i>.', 'noemer′ =', '2(R+Ri)', ['Les 7: de binnenkant heeft afgeleide 1.'], '2·(<i>R</i> + <i>R</i><sub>i</sub>)', [['2R', '<i>R</i><sub>i</sub> blijft in de haakjes staan.']]),
          keuze('De teller van de afgeleide is <i>U</i>²·[(<i>R</i> + <i>R</i><sub>i</sub>)² − 2<i>R</i>·(<i>R</i> + <i>R</i><sub>i</sub>)]. Haal (<i>R</i> + <i>R</i><sub>i</sub>) buiten haakjes. Wat krijg je?', ['<i>U</i>²·(<i>R</i> + <i>R</i><sub>i</sub>)·(<i>R</i><sub>i</sub> − <i>R</i>)', '<i>U</i>²·(<i>R</i> + <i>R</i><sub>i</sub>)·(<i>R</i><sub>i</sub> + <i>R</i>)', '<i>U</i>²·(<i>R</i> + <i>R</i><sub>i</sub>)·(−2<i>R</i>)'], ['Tussen de tweede haakjes staat (<i>R</i> + <i>R</i><sub>i</sub>) − 2<i>R</i>.'], '(<i>R</i> + <i>R</i><sub>i</sub>) − 2<i>R</i> = <i>R</i><sub>i</sub> − <i>R</i>. Wanneer is dit nul?')],
          nog: getal('Bij welke positieve <i>x</i> is <i>x</i>/(<i>x</i>² + 16) het grootst?', '<i>x</i> =', 4, '', ['Teller van de afgeleide: (<i>x</i>² + 16) − <i>x</i>·2<i>x</i>'], '16 − <i>x</i>² = 0, dus <i>x</i> = <b>4</b>', [[16, 'Neem nog de wortel.']]) },
        { zie: 'maximum', nog: getal('Een autoaccu heeft een bronspanning van 12 V en een inwendige weerstand van 0,020 Ω. Bereken het maximale vermogen dat je eruit kunt halen.', '<i>P</i><sub>max</sub> =', 1800, 'W', ['<i>P</i><sub>max</sub> = <i>U</i>²/(4<i>R</i><sub>i</sub>)'], '12²/(4·0,020) = <b>1,8·10³ W</b>. Genoeg voor een startmotor.', [[7200, 'De helft van de spanning valt over de accu zelf.']]) },
        { zie: 'maximum' }] },
    'afg-werpen': {
      lessen: ['afl-top', 'afl-sin', 'afl-product'],
      natkort: '<ul><li>Een schuine snelheid kun je splitsen in een horizontaal deel, <i>v</i>·cos <i>α</i>, en een verticaal deel, <i>v</i>·sin <i>α</i>. Die twee bewegingen beïnvloeden elkaar niet.</li><li>Horizontaal werkt er geen kracht: de snelheid blijft gelijk, dus afstand = snelheid × tijd.</li><li>Verticaal werkt de zwaartekracht: elke seconde gaat er <i>g</i> = 9,81 m/s van de snelheid omhoog af.</li></ul>',
      stappen: [
        { zie: 'letters', klein: [
          formule('Na welke tijd is de bal in het hoogste punt?', '<i>t</i><sub>top</sub> =', 'v*sin(a)/g', ['In het hoogste punt is de verticale snelheid nul: <i>v</i>·sin <i>α</i> − <i>g</i>·<i>t</i> = 0'], '$v*sin(a)/g$. Omlaag duurt even lang.', [['v*cos(a)/g', 'De verticale snelheid hoort bij de sinus.']], sc)],
          nog: getal('Je gooit een bal weg met 20 m/s onder een hoek van 30°. Hoelang is hij in de lucht?', '<i>t</i> =', 20 / 9.81, 's', ['sin 30° = 0,50. Zet je rekenmachine op graden.'], '2·20·0,50/9,81 = <b>2,0 s</b>', [[10 / 9.81, 'Dit is de tijd tot het hoogste punt.']]) },
        { zie: 'letters', nog: getal('Diezelfde bal gaat met 20 m/s weg onder een hoek van 30° en is 2,04 s in de lucht. Hoe ver komt hij?', '<i>x</i> =', 400 * Math.sqrt(3) / 2 / 9.81, 'm', ['Horizontale snelheid: 20·cos 30° = 17,3 m/s'], '17,3·2,04 = <b>35 m</b>', [[40.8, 'Gebruik alleen het horizontale deel van de snelheid.']]) },
        { zie: 'product', klein: [
          keuze('Wat is de afgeleide van sin <i>α</i> · cos <i>α</i>?', ['cos²<i>α</i> − sin²<i>α</i>', '−cos <i>α</i> · sin <i>α</i>', 'cos²<i>α</i> + sin²<i>α</i>'], ['<i>f</i> = sin <i>α</i> en <i>g</i> = cos <i>α</i>. Gebruik <i>f</i>′·<i>g</i> + <i>f</i>·<i>g</i>′.'], 'cos <i>α</i> · cos <i>α</i> + sin <i>α</i> · (−sin <i>α</i>) = cos²<i>α</i> − sin²<i>α</i>'),
          keuze('Wanneer is dat nul?', ['Als sin <i>α</i> en cos <i>α</i> even groot zijn.', 'Als sin <i>α</i> nul is en cos <i>α</i> niet.', 'Als cos <i>α</i> zijn grootste waarde heeft.'], ['cos²<i>α</i> = sin²<i>α</i>'], 'Bij welke hoek zijn de sinus en de cosinus even groot? Denk aan een half vierkant.')],
          nog: getal('Bij welke hoek (tussen 0° en 90°) is 2·sin <i>α</i> + cos <i>α</i> het grootst?', '<i>α</i> =', Math.atan(2) * 180 / Math.PI, '°', ['Afgeleide: 2·cos <i>α</i> − sin <i>α</i> = 0', 'Deel door cos <i>α</i>: tan <i>α</i> = 2'], 'tan <i>α</i> = 2, dus <i>α</i> = <b>63°</b>', [[Math.atan(.5) * 180 / Math.PI, 'Je hebt de breuk omgedraaid: tan <i>α</i> = sin <i>α</i>/cos <i>α</i>.']]) },
        { zie: 'letters', nog: getal('Een speerwerper gooit 90 m ver. Bereken de beginsnelheid als je de luchtweerstand verwaarloost en de hoek 45° is.', '<i>v</i> =', Math.sqrt(90 * 9.81), 'm/s', ['<i>x</i> = <i>v</i>²/<i>g</i>'], '√(90·9,81) = <b>30 m/s</b>') },
        { zie: 'maximum' }] },
  });
})();
