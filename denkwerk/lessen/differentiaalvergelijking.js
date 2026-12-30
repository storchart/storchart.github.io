// Denkwerk – leerroute bij het thema Differentiaalvergelijkingen: introductie, instaptest, lessen, naslag en extra hulp bij de opgaven.
// Laden ná opgaven/differentiaalvergelijking.js en gereedschap.js, en vóór de andere lesbestanden: die lenen dvl-1 en dvl-3. Opbouw: zie denkwerk/HANDLEIDING.md. Id's (dvl-…, dv-test) nooit hernoemen en geen vragen tussenvoegen.
(() => {
  const th = window.DENKWERK.find(t => t.id === 'differentiaalvergelijking');
  const t = { b: [.1, 3] };
  th.start = 'Je hoeft nog geen afgeleide of e-macht te kennen: de lessen beginnen bij nul. Heb je de andere thema\'s al gedaan, dan kun je een paar lessen overslaan.';
  const tabel = (kop, rijen) => `<div class="tabel"><table><tr>${kop.map(x => `<th>${x}</th>`).join('')}</tr>${rijen.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;

  /* ═══ introductie ═══ */
  th.inleiding = `<h2>Waar gaat dit over?</h2>
    <p>Hoe warm is je thee over tien minuten? Vaak weet je dat niet meteen. Maar je weet wel <b>hoe snel iets verandert</b>: hete thee koelt snel af, lauwe thee langzaam. Een <b>differentiaalvergelijking</b> is zo'n regel over de verandering, opgeschreven in wiskunde. Daaruit reken je uit hoe het verdergaat.</p>
    <h2>Wanneer gebruik je dit?</h2>
    <p>Als de verandering afhangt van <b>hoeveel er op dat moment is</b>:</p>
    ${tabel(['Situatie', 'De regel'], [
      ['Een kop thee', 'Hoe heter de thee, hoe sneller hij afkoelt.'],
      ['Een parachutist', 'Hoe sneller je valt, hoe groter de luchtweerstand en hoe minder je versnelt.'],
      ['Radioactief verval', 'Hoe meer kernen er zijn, hoe meer er per seconde vervallen.'],
      ['Konijnen op een eiland', 'Hoe meer konijnen, hoe meer er geboren worden.'],
      ['Een schommel', 'Hoe verder je uitwijkt, hoe harder je terug wordt getrokken.'],
    ])}
    <p>Soms heb je het <b>niet</b> nodig. Een kaars die elk uur 2 cm korter wordt, verandert altijd even snel. Dan is gewoon vermenigvuldigen genoeg.</p>`;
  th.voorbeeld = `<h2>Een voorbeeld: het bad loopt leeg</h2>
    <p>In een bad zit 200 liter water. Je trekt de stop eruit. Hoe voller het bad, hoe harder het water wegloopt. Stel dat er elke minuut 10% wegloopt van wat er <b>op dat moment</b> in zit.</p>
    <p><b>Stap 1: schrijf de regel op.</b> Noem het volume <i>V</i>. Hoe snel <i>V</i> verandert, schrijf je als <i>V</i>′ (spreek uit: V-accent). Dus:</p>
    <p class="form"><i>V</i>′ = −0,10 · <i>V</i></p>
    <p>De min betekent dat het volume afneemt. Dit is een differentiaalvergelijking.</p>
    <p><b>Stap 2: reken vooruit, minuut voor minuut.</b></p>
    ${tabel(['Tijd (min)', 'Volume (L)', 'Verandering per minuut (L)'], [['0', '200', '−20,0'], ['1', '180', '−18,0'], ['2', '162', '−16,2'], ['3', '146', '−14,6']])}
    <p>Er loopt elke minuut minder weg. Dat is de reden dat gewoon vermenigvuldigen hier niet werkt.</p>
    <p><b>Stap 3: zoek de formule.</b> Met de lessen hieronder vind je <i>V</i>(<i>t</i>) = 200 · e<sup>−0,10<i>t</i></sup>. Daarmee weet je het volume op elk moment, zonder tabel. Na 3 minuten komt er 148 liter uit. Dat is iets meer dan in de tabel, want het water loopt niet in sprongen van een minuut weg, maar geleidelijk.</p>
    <p>Je hoeft dit nog niet te kunnen. Na les 5 wel.</p>`;
  th.proeftekst = `<h2>Probeer het zelf</h2><p>Een drankje staat in een kamer van 20 °C. De streepjes laten zien hoe snel de temperatuur verandert. Kies een begintemperatuur: de grafiek volgt de streepjes. Kijk ook wat er gebeurt bij een drankje van 0 °C, en bij precies 20 °C.</p>`;

  /* ═══ instaptest: één vraag per les, goede antwoord vooraan ═══ */
  th.test = { id: 'dv-test', titel: 'Instaptest', stappen: [
    { les: 'dvl-1', vraag: 'Wat is de afgeleide van 4<i>t</i>³?', opties: ['12<i>t</i>²', '4<i>t</i>²', '12<i>t</i>³', '7<i>t</i>²'] },
    { les: 'dvl-2', vraag: 'Wat is de oplossing van een differentiaalvergelijking?', opties: ['Een functie', 'Een getal', 'Altijd een rechte lijn', 'Een afgeleide'] },
    { les: 'dvl-3', vraag: 'Los op: e<sup>−0,5<i>t</i></sup> = 0,20', opties: ['<i>t</i> = ln(5)/0,5 = 3,2', '<i>t</i> = 0,20/0,5 = 0,40', '<i>t</i> = ln(0,20) = −1,6', '<i>t</i> = 0,5·ln(5) = 0,80'] },
    { les: 'dvl-4', vraag: 'In een tank stroomt 5 liter per minuut. Elke minuut lekt 10% van de inhoud <i>V</i> weg. Welke vergelijking hoort hierbij?', opties: ['<i>V</i>′ = 5 − 0,10·<i>V</i>', '<i>V</i> = 5 − 0,10·<i>t</i>', '<i>V</i>′ = 5·<i>V</i> − 0,10', '<i>V</i>′ = 4,5'] },
    { les: 'dvl-5', vraag: 'Naar welke waarde gaat <i>y</i> na lange tijd, als <i>y</i>′ = 8 − 0,4·<i>y</i>?', opties: ['20', '8', '3,2', '0'] },
    { les: 'dvl-6', vraag: 'Wat is een primitieve van 1/<i>x</i>²?', opties: ['−1/<i>x</i>', 'ln(<i>x</i>²)', '−2/<i>x</i>³', '1/(3<i>x</i>³)'] },
    { les: 'dvl-7', vraag: 'Een voorwerp voldoet aan <i>u</i>″ = −9·<i>u</i>. Hoelang duurt één trilling?', opties: ['2π/3', '2π/9', '3', '9'] },
  ] };

  /* ═══ lessen ═══ voor = uitleg vóór de vraag, vfig = grafiek daarbij, kort = samenvatting */
  th.lessen = [
    {
      id: 'dvl-1', titel: 'Hoe snel verandert iets?', sub: 'De afgeleide', naslag: 'afgeleide',
      doel: 'Je weet wat een afgeleide is, en je kunt een formule met machten differentiëren.',
      kort: '<p>De afgeleide <i>s</i>′(<i>t</i>) vertelt hoe snel <i>s</i> op dat moment verandert.</p><p>Machten: <i>t</i><sup><i>n</i></sup> → <i>n</i>·<i>t</i><sup><i>n</i>−1</sup>. Een factor blijft staan, een los getal valt weg.</p><p>Nog een keer differentiëren geeft de tweede afgeleide <i>s</i>″. Bij beweging is dat de versnelling.</p>',
      vars: { t }, stappen: [
        { soort: 'getal',
          voor: `<h2>Snelheid op één moment</h2>
            <p>Een fietser trekt op. Voor zijn plaats geldt <i>s</i>(<i>t</i>) = <i>t</i>², met <i>s</i> in meter en <i>t</i> in seconde. Hoe hard gaat hij op <i>t</i> = 3 s?</p>
            <p>Snelheid is afstand gedeeld door tijd. Dus kijk je naar een stukje vanaf <i>t</i> = 3. Op <i>t</i> = 3 is hij op 9 m. Maak het stukje steeds korter:</p>
            ${tabel(['Van … tot', 'Afstand', 'Gemiddelde snelheid'], [['3 tot 4 s', '16 − 9 = 7 m', '7 m/s'], ['3 tot 3,1 s', '9,61 − 9 = 0,61 m', '6,1 m/s'], ['3 tot 3,01 s', '9,0601 − 9 = 0,0601 m', '6,01 m/s']])}
            <p>De snelheid gaat naar <b>6 m/s</b>. Dat is de snelheid op precies <i>t</i> = 3. We noemen dit de <b>afgeleide</b> van <i>s</i>, en schrijven <i>s</i>′(3) = 6.</p>
            <p>In een grafiek is de afgeleide de steilheid van de raaklijn: de lijn die de grafiek in dat punt net aanraakt.</p>`,
          vfig: { x: [0, 5], y: [0, 25], xl: 't (s)', yl: 's (m)', f: x => x * x, punt: [3, 9], lijn: [[1.5, 0, 5, 21]] },
          vraag: 'Doe dit nu zelf voor <i>t</i> = 5, met dezelfde fietser. Neem steeds kortere stukjes vanaf <i>t</i> = 5. Naar welke snelheid gaat het?', links: '<i>s</i>′(5) =', antw: 10, eh: 'm/s',
          fout: [[25, 'Dit is de plaats op <i>t</i> = 5. Hoe snel verandert die?'], [11, 'Dit is de gemiddelde snelheid van 5 tot 6 s. Neem een veel korter stukje.'], [5, 'Dit is de gemiddelde snelheid vanaf het begin.']],
          hints: ['Bereken 5,01² − 5² en deel door 0,01.', '5,01² = 25,1001'], uitw: 'Van 5 tot 5,01 s: (25,1001 − 25)/0,01 = 10,01 m/s. Nog korter geeft 10,001. Het gaat dus naar <b>10 m/s</b>.' },
        { soort: 'formule',
          voor: `<h2>De regel voor machten</h2>
            <p>Op <i>t</i> = 3 vond je 6, op <i>t</i> = 5 vond je 10. Steeds het dubbele van <i>t</i>. Dat geldt altijd: als <i>s</i> = <i>t</i>², dan is <i>s</i>′ = 2<i>t</i>. Je hoeft dus geen tabellen meer te maken. Voor alle machten bestaat er één regel:</p>
            <p class="form">$t^n$ &nbsp;→&nbsp; $n*t^(n-1)$</p>
            <p>In woorden: zet de exponent ervoor en maak de exponent 1 kleiner. Dit heet <b>differentiëren</b>.</p>
            ${tabel(['Functie', 'Afgeleide', 'Waarom'], [['<i>t</i>²', '2<i>t</i>', 'exponent 2 ervoor, 2 wordt 1'], ['<i>t</i>³', '3<i>t</i>²', 'exponent 3 ervoor, 3 wordt 2'], ['<i>t</i>', '1', 'een rechte lijn is overal even steil'], ['7', '0', 'een vast getal verandert niet']])}
            <p>Staat er een getal voor, dan blijft dat staan: 5<i>t</i>³ → 5 · 3<i>t</i>² = 15<i>t</i>².</p>`,
          vraag: 'Geef de afgeleide van <i>s</i>(<i>t</i>) = 3<i>t</i>². Je typt een kwadraat met de knop □² of als t^2.', links: '<i>s</i>′(<i>t</i>) =', antw: '6t',
          fout: [['3t', 'Bijna. De exponent 2 komt als factor naar voren: 3 · 2.'], ['2t', 'Je bent de factor 3 vergeten.'], ['6t^2', 'Maak de exponent ook 1 kleiner.']],
          hints: ['De 3 blijft staan. Differentieer <i>t</i>².', '3 · 2<i>t</i>'], uitw: '3<i>t</i>² → 3 · 2<i>t</i> = <b>6<i>t</i></b>' },
        { soort: 'formule',
          voor: `<h2>Meer termen</h2><p>Bij een som doe je elke term apart. Voorbeeld: 4<i>t</i>² − 6<i>t</i> + 9.</p><ul><li>4<i>t</i>² → 8<i>t</i></li><li>−6<i>t</i> → −6</li><li>9 → 0</li></ul><p>Samen: 8<i>t</i> − 6.</p>`,
          vraag: 'Geef de afgeleide van <i>s</i>(<i>t</i>) = 2<i>t</i>³ + 5<i>t</i> + 8.', links: '<i>s</i>′(<i>t</i>) =', antw: '6t^2+5',
          fout: [['6t^2+5+8', 'Een los getal verandert niet. De afgeleide daarvan is 0.'], ['6t^2+5t', '5<i>t</i> is een rechte lijn met helling 5. De <i>t</i> verdwijnt.'], ['6t^2', 'Je bent de afgeleide van 5<i>t</i> vergeten.'], ['2t^2+5', 'De exponent 3 komt als factor naar voren.']],
          hints: ['Doe de drie termen een voor een.', '2<i>t</i>³ → 6<i>t</i>²'], uitw: '2<i>t</i>³ → 6<i>t</i>², 5<i>t</i> → 5 en 8 → 0. Samen: <b>6<i>t</i>² + 5</b>' },
        { soort: 'keuze',
          voor: `<h2>Wat betekent de uitkomst?</h2><ul><li>Afgeleide positief: de grootheid neemt toe.</li><li>Afgeleide nul: de grootheid verandert op dat moment niet.</li><li>Afgeleide negatief: de grootheid neemt af.</li></ul>
            <p>Het werkt met elke grootheid, niet alleen met plaats. De eenheid is steeds “per seconde”, “per minuut” of “per meter”. Je ziet ook wel d<i>T</i>/d<i>t</i> staan. Dat betekent precies hetzelfde als <i>T</i>′(<i>t</i>).</p>`,
          vraag: 'Voor een kop thee geldt <i>T</i>′(10) = −2, met <i>T</i> in °C en <i>t</i> in minuten. Wat betekent dat?',
          opties: ['Na 10 minuten daalt de temperatuur met 2 °C per minuut.', 'Na 10 minuten is de temperatuur −2 °C.', 'In 10 minuten is de temperatuur 2 °C gedaald.', 'De temperatuur daalt elke 10 minuten met 2 °C.'],
          hints: ['Let op het accent: het gaat niet om <i>T</i> zelf.'], uitw: 'Het accent betekent: hoe snel verandert het. De 10 is het tijdstip, de −2 is de verandering per minuut op dat moment. Hoe warm de thee is, weet je hiermee nog niet.' },
        { soort: 'getal',
          voor: `<h2>Twee keer differentiëren</h2><p>De afgeleide is zelf ook een functie. Die kun je nog eens differentiëren. Je krijgt dan de <b>tweede afgeleide</b>, geschreven als <i>s</i>″.</p><p>Bij beweging: <i>s</i> is de plaats, <i>s</i>′ de snelheid <i>v</i> en <i>s</i>″ de versnelling <i>a</i>. Want versnelling is hoe snel de snelheid verandert.</p><p>Voorbeeld: <i>s</i> = 5<i>t</i>² geeft <i>v</i> = 10<i>t</i> en <i>a</i> = 10. De snelheid groeit elke seconde met 10 m/s. Dit is ongeveer een vrije val.</p>`,
          vraag: 'Voor een auto geldt <i>s</i>(<i>t</i>) = 1,5<i>t</i>². Bereken de versnelling.', links: '<i>a</i> =', antw: 3, eh: 'm/s²',
          fout: [[1.5, 'Differentieer twee keer. Bij de eerste keer komt er een factor 2 bij.']],
          hints: ['<i>v</i>(<i>t</i>) = <i>s</i>′(<i>t</i>) = 3<i>t</i>', 'Differentieer <i>v</i>(<i>t</i>) nog een keer.'], uitw: '<i>v</i> = 3<i>t</i> en <i>a</i> = <i>v</i>′ = <b>3,0 m/s²</b>' },
      ] },
    {
      id: 'dvl-2', titel: 'Wat is een differentiaalvergelijking?', sub: 'Herkennen, vooruitrekenen en controleren', naslag: 'dvwat',
      doel: 'Je herkent wanneer je een differentiaalvergelijking nodig hebt, en je kunt controleren of een functie een oplossing is.',
      kort: '<p>In een differentiaalvergelijking staan een functie <b>en</b> zijn afgeleide. De oplossing is een functie.</p><p>Controleren: differentieer de functie, vul in en kijk of links en rechts altijd gelijk zijn.</p><p>Vooruitrekenen in kleine stapjes kan altijd. Dat doet een computermodel.</p>',
      vars: { t }, stappen: [
        { soort: 'keuze',
          voor: `<h2>Lezen wat er staat</h2><p>Neem <i>N</i>′ = −0,2·<i>N</i>. Lees dat zo:</p><ul><li><i>N</i>′: hoe snel <i>N</i> verandert</li><li>=: hangt zo af van</li><li><i>N</i>: hoeveel er op dit moment is</li></ul><p>Dus: “per seconde verdwijnt er 20% van wat er nu is.” Een grote <i>N</i> verandert snel, een kleine <i>N</i> langzaam.</p><p>Herken je een zin als “<b>hoe meer</b> er is, <b>hoe sneller</b> …”? Dan heb je een differentiaalvergelijking nodig.</p>`,
          vraag: 'In welke situatie heb je een differentiaalvergelijking nodig?',
          opties: ['Een gerucht verspreidt zich: hoe meer mensen het kennen, hoe sneller er nieuwe bij komen.', 'Een kraan vult een emmer met 3 liter per minuut.', 'Een trein rijdt met een constante snelheid van 130 km/h.', 'Een printer drukt 20 bladzijden per minuut af.'],
          hints: ['Bij welke situatie hangt de verandering af van hoeveel er al is?'], uitw: 'Bij de kraan, de trein en de printer is de verandering steeds gelijk. Bij het gerucht hangt de verandering af van het aantal mensen dat het al kent.' },
        { soort: 'getal',
          voor: `<h2>Een getal invullen</h2><p>Een beker warme chocolademelk staat in een kamer van 20 °C. Er geldt</p><p class="form"><i>T</i>′ = −0,1 · (<i>T</i> − 20)</p><p>met <i>T</i> in °C en de tijd in minuten. Tussen de haakjes staat het verschil met de kamer. Is de melk 50 °C, dan is <i>T</i>′ = −0,1 · 30 = −3. Hij daalt dan 3 °C per minuut.</p>`,
          vraag: 'De melk is in het begin 80 °C. Bereken <i>T</i>′ op dat moment. Denk aan het teken.', links: '<i>T</i>′ =', antw: -6, eh: '°C/min',
          fout: [[-8, 'Je bent de −20 tussen de haakjes vergeten.']],
          hints: ['Reken eerst uit wat er tussen de haakjes staat.'], uitw: '<i>T</i>′ = −0,1 · (80 − 20) = −0,1 · 60 = <b>−6,0 °C per minuut</b>' },
        { soort: 'getal',
          voor: `<h2>Vooruitrekenen in stapjes</h2><p>Nu kun je de toekomst voorspellen. Doe alsof de verandering één minuut lang gelijk blijft. Van 50 °C ga je dan naar 50 − 3 = 47 °C. Bij 47 °C is de verandering −0,1 · 27 = −2,7, dus een minuut later is het 47 − 2,7 = 44,3 °C. Enzovoort.</p><p>Zo werkt ook een computermodel, met veel kleinere stapjes. Hoe kleiner het stapje, hoe nauwkeuriger.</p>`,
          vraag: 'De melk begint bij 80 °C. Bereken de temperatuur na 2 minuten, met stapjes van 1 minuut.', links: '<i>T</i> =', antw: 68.6, eh: '°C', tol: .004,
          fout: [[68, 'Je hebt twee keer 6 °C afgetrokken. In de tweede minuut is de verandering al kleiner.'], [74, 'Dit is de temperatuur na 1 minuut. Doe nog een stap.']],
          hints: ['Na 1 minuut is het 80 − 6 = 74 °C.', 'Bereken nu de verandering bij 74 °C.'], uitw: 'Na 1 minuut: 80 − 6,0 = 74 °C. Dan is <i>T</i>′ = −0,1 · 54 = −5,4. Na 2 minuten: 74 − 5,4 = <b>68,6 °C</b>' },
        { soort: 'keuze',
          voor: `<h2>Is dit een oplossing?</h2><p>De oplossing van een differentiaalvergelijking is een <b>functie</b>. Of die klopt, kun je altijd zelf controleren.</p><p>Voorbeeld: is <i>y</i> = <i>t</i>² een oplossing van <i>y</i>′ = 2<i>y</i>/<i>t</i>?</p><ol><li>Links: differentieer <i>y</i>. Dat geeft <i>y</i>′ = 2<i>t</i>.</li><li>Rechts: vul <i>y</i> in. 2 · <i>t</i>²/<i>t</i> = 2<i>t</i>.</li><li>Links en rechts zijn gelijk, voor elke <i>t</i>. Het klopt.</li></ol>`,
          vraag: 'Welke functie is een oplossing van <i>y</i>′ = 3<i>y</i>/<i>t</i>?', opties: ['<i>y</i> = <i>t</i>³', '<i>y</i> = 3<i>t</i>', '<i>y</i> = <i>t</i>²', '<i>y</i> = <i>t</i>³ + 1'],
          hints: ['Differentieer elke functie en vergelijk met 3<i>y</i>/<i>t</i>.', 'Bij <i>y</i> = 3<i>t</i> is links 3, en rechts 3 · 3<i>t</i>/<i>t</i> = 9. Dat klopt dus niet.'], uitw: '<i>y</i> = <i>t</i>³ geeft links 3<i>t</i>² en rechts 3<i>t</i>³/<i>t</i> = 3<i>t</i>². Bij <i>t</i>³ + 1 is links ook 3<i>t</i>², maar rechts staat er dan 3/<i>t</i> te veel.' },
      ] },
    {
      id: 'dvl-3', titel: 'De e-macht en ln', sub: 'De functie die op zijn eigen afgeleide lijkt', naslag: 'exp',
      doel: 'Je kunt een e-macht differentiëren, en je kunt de tijd uit een exponent halen met ln.',
      kort: '<p>e = 2,718… is het grondtal waarbij de grafiek overal net zo steil is als hij hoog is. Dus e<sup><i>t</i></sup> is zijn eigen afgeleide. Met een factor in de exponent: <i>A</i>·e<sup><i>kt</i></sup> → <i>k</i>·<i>A</i>·e<sup><i>kt</i></sup>.</p><p>Dus: <i>y</i>′ = <i>k</i>·<i>y</i> heeft als oplossing <i>y</i> = <i>y</i>(0)·e<sup><i>kt</i></sup>. Hierin is <i>k</i> het deel dat er per tijd bij komt (+) of af gaat (−).</p><p>ln maakt een e-macht ongedaan: uit e<sup><i>x</i></sup> = 5 volgt <i>x</i> = ln 5. En ln(1/<i>a</i>) = −ln <i>a</i>.</p>',
      vars: { t: { b: [.1, 2] } }, stappen: [
        { soort: 'getal',
          voor: `<h2>Een bijzonder getal</h2>`,
          delen: [
            `<h3>1. Hoe meer er is, hoe sneller het groeit</h3><p>Bacteriën delen zich. In een schaaltje verdubbelt het aantal elk uur. Je begint met 1 (we tellen in duizenden). Na <i>t</i> uur zijn er 2<sup><i>t</i></sup>:</p>${window.LES.tabel(['<i>t</i> (uur)', 'Aantal: 2<sup><i>t</i></sup>', 'Erbij in het volgende uur'], [['0', '1', '1'], ['1', '2', '2'], ['2', '4', '4'], ['3', '8', '8']])}<p>Hoe meer bacteriën er zijn, hoe meer erbij komen. Zo'n functie zoeken we: de verandering hangt af van de functie zelf.</p><p>De tijd hoeft geen heel getal te zijn. Na een half uur zijn er 2<sup>0,5</sup> = 1,41.</p>`,
            { tekst: `<h3>2. Hoe steil is de grafiek op één moment?</h3><p>Kijk naar 2<sup><i>t</i></sup> op <i>t</i> = 1. De hoogte is daar 2. Maak het stukje tijd steeds korter:</p>${window.LES.tabel(['Van … tot', 'Toename', 'Helling (toename/tijd)'], [['1 tot 2', '2', '2'], ['1 tot 1,1', '0,1435', '1,435'], ['1 tot 1,01', '0,01391', '1,391']])}<p>De helling gaat naar 1,39. Dat is 0,69 keer de hoogte, want 0,69 · 2 = 1,39.</p><p>Op <i>t</i> = 2 is de hoogte 4 en de helling 2,77. Dat is <b>weer 0,69 keer</b> de hoogte. Dat is geen toeval: in 0,01 uur komt er altijd 0,7% bij van wat er al is, of dat nu 2 of 4 is.</p>`,
              vraag: 'Op een ander moment is 2<sup><i>t</i></sup> gelijk aan 10. Hoe groot is de helling daar?', opties: ['6,9', '10', '0,69', '20'],
              hint: 'De helling is steeds hetzelfde getal keer de hoogte.',
              uitw: '0,69 · 10 = 6,9' },
            { tekst: `<h3>3. Zoek het mooiste grondtal</h3><p>Het getal dat je steeds verheft, heet het <b>grondtal</b>. Bij 2<sup><i>t</i></sup> is dat 2. Hieronder kun je het veranderen. De blauwe lijn is de raaklijn.</p><ol><li>Laat het grondtal op 2 staan en verschuif het punt. Hoogte en helling veranderen, maar helling/hoogte niet.</li><li>Zet het grondtal op 3 en doe hetzelfde.</li><li>Zoek het grondtal waarbij helling/hoogte precies 1 is.</li></ol>`, proef: 'grondtal',
              vraag: 'Bij welk grondtal is de helling overal gelijk aan de hoogte?', opties: ['ongeveer 2,72', 'precies 2', 'ongeveer 2,50', 'precies 3'],
              hint: 'Bij 2 is helling/hoogte 0,69: te laag. Bij 3 is het 1,10: te hoog. Het zit ertussenin.',
              uitw: 'Dit grondtal is zo bijzonder dat het een eigen naam heeft.' },
            { tekst: `<h3>4. Het getal e</h3><p>Dat bijzondere grondtal heet <b>e</b>. Het is een vast getal met oneindig veel decimalen, net als π:</p><p class="form">e = 2,718…</p><p>De functie e<sup><i>t</i></sup> is overal net zo steil als hij hoog is:</p>${window.LES.tabel(['<i>t</i>', 'Hoogte e<sup><i>t</i></sup>', 'Helling'], [['0', '1', '1'], ['1', '2,72 (dat is e)', '2,72 (ook e)'], ['2', '7,39', '7,39']])}<p>Let op: de helling is niet overal 2,72. Dat is alleen zo op <i>t</i> = 1 (zie de grafiek). Wat wel overal geldt: <b>helling = hoogte</b>. De functie is dus zijn eigen afgeleide:</p><p class="form">$e^t$ &nbsp;→&nbsp; $e^t$</p><p>Op je rekenmachine zit een knop e<sup><i>x</i></sup>.</p>`, vfig: { x: [0, 2.2], y: [0, 9], xl: 't', yl: 'eᵗ', f: Math.exp, punt: [1, Math.E], lijn: [[0, 0, 2.2, 2.2 * Math.E]] } },
          ],
          vraag: 'Op een bepaald moment is e<sup><i>t</i></sup> gelijk aan 7,4. Hoe groot is op dat moment de afgeleide?', links: '', antw: 7.4, eh: '',
          fout: [[2, 'Dit is het tijdstip <i>t</i>. De vraag is hoe steil de grafiek daar is.']],
          hints: ['De functie is overal net zo steil als hij hoog is.'], uitw: 'De afgeleide is gelijk aan de functie zelf: <b>7,4</b>.' },
        { soort: 'formule',
          voor: `<h2>Een getal in de exponent</h2>`,
          delen: [
            `<h3>1. Alles gaat sneller</h3><p>Vergelijk e<sup><i>t</i></sup> met e<sup>3<i>t</i></sup>. Op <i>t</i> = 1 is e<sup>3<i>t</i></sup> al waar e<sup><i>t</i></sup> pas op <i>t</i> = 3 komt. Het is dezelfde film, 3 keer zo snel afgespeeld. Elke hoogte bereik je dus 3 keer zo snel, en de grafiek is daar 3 keer zo steil:</p><p class="form">$e^(k*t)$ &nbsp;→&nbsp; $k*e^(k*t)$</p><p>Het getal uit de exponent komt ervoor te staan. De e-macht zelf blijft gelijk.</p><ul><li>e<sup>3<i>t</i></sup> → 3·e<sup>3<i>t</i></sup></li><li>e<sup>−0,2<i>t</i></sup> → −0,2·e<sup>−0,2<i>t</i></sup> (de min betekent: de grafiek daalt)</li></ul>`,
            `<h3>2. Een getal ervoor</h3><p>Staat er nog een getal voor, dan is alles zoveel keer zo hoog, en dus ook zoveel keer zo steil. Je vermenigvuldigt beide getallen:</p><p class="form">5·e<sup>−2<i>t</i></sup> &nbsp;→&nbsp; 5 · (−2) · e<sup>−2<i>t</i></sup> = −10·e<sup>−2<i>t</i></sup></p>`,
            { tekst: `<h3>3. Een echt voorbeeld: radioactief verval</h3><p>Radioactieve kernen veranderen vroeg of laat vanzelf in andere kernen: ze vervallen. Voor het aantal kernen dat nog over is, geldt bij een bepaalde stof</p><p class="form"><i>N</i>(<i>t</i>) = 5,0·e<sup>−0,2<i>t</i></sup></p>${window.LES.tabel(['In de formule', 'Betekenis'], [['<i>N</i>', 'aantal kernen dat nog over is, in miljoenen'], ['<i>t</i>', 'tijd, in uur'], ['5,0', 'het aantal in het begin, in miljoenen, want op <i>t</i> = 0 is e<sup>0</sup> = 1'], ['−0,2', 'per uur: op elk moment vervalt 20% per uur van de kernen die er dan nog zijn']])}<p>Na een uur is er 18% vervallen, want e<sup>−0,2</sup> = 0,82. Dat is iets minder dan 20%, omdat er onderweg steeds minder kernen over zijn.</p>`, vfig: { x: [0, 20], y: [0, 6], xl: 't (uur)', yl: 'N (miljoen)', f: x => 5 * Math.exp(-.2 * x), punt: [0, 5], lijn: [[0, 5, 5, 0]] },
              vraag: 'Hoe snel verandert <i>N</i> in het begin?', opties: ['−1,0 miljoen kernen per uur', '−0,2 miljoen kernen per uur', '5,0 miljoen kernen per uur', '−5,2 miljoen kernen per uur'],
              hint: 'Differentieer <i>N</i> en vul <i>t</i> = 0 in.',
              uitw: '<i>N</i>′ = 5,0 · (−0,2) · e<sup>−0,2<i>t</i></sup> = −1,0·e<sup>−0,2<i>t</i></sup>. Op <i>t</i> = 0 is dat −1,0. Er vervallen dan dus 1,0 miljoen kernen per uur. In de natuurkunde heet dat de activiteit.' },
          ],
          vraag: 'Geef de afgeleide van <i>y</i>(<i>t</i>) = 6·e<sup>−0,5<i>t</i></sup>. De knop e□ opent een exponent; sluit af met een haakje.', links: '<i>y</i>′(<i>t</i>) =', antw: '-3*e^(-0.5t)', fn: ['e^'],
          fout: [['6*e^(-0.5t)', 'Het getal uit de exponent moet er nog als factor voor.'], ['3*e^(-0.5t)', 'Let op het teken: de functie daalt.'], ['-0.5*e^(-0.5t)', 'Je bent de factor 6 vergeten.'], ['-3*e^(-1.5t)', 'De exponent verandert niet. Dat gebeurt alleen bij machten zoals <i>t</i>³.']],
          hints: ['Het getal in de exponent is −0,5.', '6 · (−0,5) = −3'], uitw: '6 · (−0,5) · e<sup>−0,5<i>t</i></sup> = <b>$-3*e^(-0.5t)$</b>' },
        { soort: 'formule',
          voor: `<h2>Je eerste opgeloste differentiaalvergelijking</h2>`,
          delen: [
            `<h3>1. De functie en zijn afgeleide in één vergelijking</h3><p>Kijk nog eens naar 5·e<sup>−2<i>t</i></sup>. De afgeleide is −10·e<sup>−2<i>t</i></sup>. Dat is −2 keer de functie zelf. Dus voor <i>y</i> = 5·e<sup>−2<i>t</i></sup> geldt:</p><p class="form"><i>y</i>′ = −2<i>y</i></p><p>Zo'n vergelijking, met een functie en zijn eigen afgeleide erin, heet een <b>differentiaalvergelijking</b>.</p>`,
            `<h3>2. Andersom: van vergelijking naar functie</h3><p>Meestal ken je de vergelijking en zoek je de functie. Dat kan nu:</p><p class="form"><i>y</i>′ = <i>k</i>·<i>y</i> &nbsp;→&nbsp; <i>y</i>(<i>t</i>) = <i>y</i>(0) · $e^(k*t)$</p><ul><li><i>k</i> lees je af uit de vergelijking. Dat getal komt in de exponent.</li><li><i>y</i>(0) is de beginwaarde, de waarde op <i>t</i> = 0. Die komt ervoor.</li></ul>`,
            { tekst: `<h3>3. Waar kom je dit tegen?</h3><p>Overal waar de verandering een vast deel is van wat er al is. De letters verschillen, de vorm is steeds gelijk:</p>${window.LES.tabel(['Situatie', 'Vergelijking', 'Oplossing'], [['Bacteriën die zich delen', '<i>N</i>′ = 0,69·<i>N</i>', '<i>N</i> = <i>N</i>(0)·e<sup>0,69<i>t</i></sup>'], ['Radioactieve kernen die vervallen', '<i>N</i>′ = −<i>λ</i>·<i>N</i>', '<i>N</i> = <i>N</i>(0)·e<sup>−<i>λt</i></sup>']])}<p>Is <i>k</i> positief, dan groeit het. Is <i>k</i> negatief, dan neemt het af. De eenheid van <i>k</i> is altijd “per tijd”: per uur of per seconde. Bij radioactiviteit schrijf je <i>k</i> = −<i>λ</i>. De Griekse letter <i>λ</i> (lambda) heet de vervalconstante: het deel van de kernen dat per seconde vervalt.</p>`,
              vraag: 'Voor gist in een deeg geldt <i>N</i>′ = 0,30·<i>N</i>, met <i>t</i> in uur. Wat betekent de 0,30?', opties: ['Het aantal groeit met 30% per uur van wat er op dat moment is.', 'Elk uur komen er 0,30 gistcellen bij.', 'Na 0,30 uur is het aantal verdubbeld.', 'In het begin zijn er 0,30 gistcellen.'],
              hint: '<i>N</i>′ is hoe snel het aantal verandert. Waar wordt 0,30 mee vermenigvuldigd?',
              uitw: 'Er staat 0,30 <b>keer <i>N</i></b>. Hoe meer gist er is, hoe sneller er bij komt.' },
          ],
          vraag: 'Geef de oplossing van <i>y</i>′ = −4<i>y</i> met <i>y</i>(0) = 10.', links: '<i>y</i>(<i>t</i>) =', antw: '10*e^(-4t)', fn: ['e^'],
          fout: [['e^(-4t)', 'Op <i>t</i> = 0 moet er 10 uitkomen.'], ['10*e^(4t)', 'Het getal in de exponent is −4.'], ['10-4t', 'Dit is een rechte lijn. Die verandert steeds even snel.'], ['-40*e^(-4t)', 'Dit is de afgeleide <i>y</i>′. Gevraagd is <i>y</i>.']],
          hints: ['Welk getal komt in de exponent, en welk getal ervoor?'], uitw: '<b>$10*e^(-4t)$</b>. Controle: de afgeleide is −40·e<sup>−4<i>t</i></sup>, en dat is −4 keer de functie.' },
        { soort: 'getal',
          voor: `<h2>De tijd terugvinden met ln</h2>`,
          delen: [
            { tekst: `<h3>1. Wat doet ln?</h3><p>Van een radioactieve stof zijn er 80 miljoen kernen. Na <i>t</i> uur zijn er nog <i>N</i> = 80·e<sup>−0,1<i>t</i></sup> miljoen over. Wanneer zijn dat er 20 miljoen? De <i>t</i> zit vast in de exponent. De knop <b>ln</b> haalt hem eruit.</p><p>ln beantwoordt de vraag: <b>tot welke macht moet je e verheffen om dit getal te krijgen?</b></p>${window.LES.tabel(['e-macht', 'Andersom'], [['e<sup>0</sup> = 1', 'ln 1 = 0'], ['e<sup>1</sup> = 2,718', 'ln 2,718 = 1'], ['e<sup>2</sup> = 7,39', 'ln 7,39 = 2'], ['e<sup>−1</sup> = 0,368', 'ln 0,368 = −1']])}<p>ln maakt een e-macht dus ongedaan, zoals de wortel een kwadraat ongedaan maakt. Van een getal kleiner dan 1 is de ln negatief.</p>`,
              vraag: 'Hoeveel is ln(e<sup>5</sup>)?', opties: ['5', 'e<sup>5</sup>', '1/5', '148'],
              hint: 'Tot welke macht moet je e verheffen om e<sup>5</sup> te krijgen?',
              uitw: 'ln en de e-macht heffen elkaar op. Alleen de exponent blijft over.' },
            `<h3>2. Zo los je het op</h3><p>Wanneer zijn er nog 20 miljoen kernen over van de 80 miljoen?</p><ol><li>Zorg dat de e-macht alleen staat: e<sup>−0,1<i>t</i></sup> = 20/80 = 0,25</li><li>Neem links en rechts ln: −0,1<i>t</i> = ln 0,25 = −1,386</li><li>Deel: <i>t</i> = −1,386/−0,1 = 13,9 uur</li><li>Controleer: 80 · e<sup>−0,1 · 13,9</sup> = 20. Klopt.</li></ol>`,
            { tekst: `<h3>3. Terug naar de bacteriën</h3><p>Weet je nog dat bij grondtal 2 de helling 0,69 keer de hoogte was? Bij grondtal 3 was dat 1,10 keer. Tik eens in: ln 2 = 0,693 en ln 3 = 1,099. Dat zijn precies die getallen!</p><p>Want e<sup>0,693</sup> = 2, en dus is 2<sup><i>t</i></sup> hetzelfde als e<sup>0,693<i>t</i></sup>. Elke verdubbeling, verdrievoudiging of halvering kun je zo als e-macht schrijven.</p>`,
              vraag: 'Een kweek wordt elk uur 5 keer zo groot. Je schrijft <i>N</i> = <i>N</i>(0)·e<sup><i>kt</i></sup>. Hoe groot is <i>k</i>?', opties: ['ln 5 = 1,61 per uur', '5 per uur', 'e<sup>5</sup> = 148 per uur', '1/5 = 0,20 per uur'],
              hint: 'Na 1 uur moet e<sup><i>k</i></sup> gelijk zijn aan 5.',
              uitw: 'e<sup><i>k</i></sup> = 5, dus <i>k</i> = ln 5 = 1,61.' },
          ],
          vraag: 'Los op: 50·e<sup>−0,2<i>t</i></sup> = 10.', links: '<i>t</i> =', antw: Math.log(5) / .2, eh: '',
          fout: [[Math.log(5), 'Deel nog door 0,2.'], [200, 'De tijd zit in de exponent. Gebruik ln.'], [Math.log(10) / .2, 'Deel eerst links en rechts door 50.']],
          hints: ['Deel eerst door 50. Dan staat er e<sup>−0,2<i>t</i></sup> = 0,2.', 'ln 0,2 = −1,609'], uitw: 'e<sup>−0,2<i>t</i></sup> = 0,2, dus −0,2<i>t</i> = ln 0,2 = −1,609 en <i>t</i> = <b>8,0</b>' },
        { soort: 'getal', vraag: 'Een stof verdwijnt volgens <i>y</i> = <i>y</i>(0)·e<sup>−0,1<i>t</i></sup>, met <i>t</i> in uur. Bereken na hoeveel uur nog de helft over is. Je hebt <i>y</i>(0) niet nodig.', links: '<i>t</i> =', antw: Math.LN2 / .1, eh: 'uur',
          fout: [[5, 'Zo zou het zijn als er elk uur evenveel verdwijnt. De stof verdwijnt steeds langzamer.']],
          hints: ['De helft betekent: e<sup>−0,1<i>t</i></sup> = 0,5.', 'ln 0,5 = −0,693'], uitw: '−0,1<i>t</i> = ln 0,5 = −0,693, dus <i>t</i> = <b>6,9 uur</b>. Dit is de halveringstijd. Je ziet nu waar de ln 2 = 0,693 in de formules voor radioactiviteit vandaan komt.' },
      ] },
    {
      id: 'dvl-4', titel: 'Zelf een vergelijking opstellen', sub: 'Van een verhaal naar wiskunde', naslag: 'balans',
      doel: 'Je kunt bij een situatie zelf de differentiaalvergelijking opschrijven.',
      kort: '<p>Verandering = wat erbij komt − wat eraf gaat, allebei per seconde (of per uur, per jaar).</p><p>Bij beweging: <i>m</i>·<i>v</i>′ = de som van de krachten, met een min voor krachten die tegenwerken.</p><p>Controleer of alle termen dezelfde eenheid hebben.</p>',
      vars: { N: { b: [10, 90] } }, stappen: [
        { soort: 'formule',
          voor: `<h2>Erbij min eraf</h2><p>Bij bijna elk verhaal werkt dezelfde vraag: <b>wat komt erbij, en wat gaat eraf?</b></p><p class="form">verandering = erbij − eraf</p>
            <p>Voorbeeld: uit een kraan stroomt 12 liter per minuut in een bad. De stop zit er niet in: elke minuut loopt 5% weg van wat erin zit.</p><ul><li>Erbij: 12 liter per minuut. Dat is altijd evenveel.</li><li>Eraf: 5% van <i>V</i>, dus 0,05·<i>V</i>. Dat hangt af van hoeveel erin zit.</li></ul><p class="form"><i>V</i>′ = 12 − 0,05·<i>V</i></p><p>Controleer de eenheden: links liter per minuut, en rechts bij beide termen ook.</p>`,
          vraag: 'In een vijver worden elk jaar 30 vissen uitgezet. Elk jaar sterft 20% van de vissen. Er komen geen jongen. Geef de vergelijking voor het aantal vissen <i>N</i>.', links: '<i>N</i>′ =', antw: '30-0.2N',
          fout: [['30-20N', '20% is 0,20 en niet 20.'], ['30-0.2', 'Er sterft 20% <b>van de vissen</b>. Er hoort nog een <i>N</i> bij.'], ['30+0.2N', 'De vissen die sterven gaan eraf.'], ['0.2N-30', 'Je hebt erbij en eraf verwisseld.'], ['30*N-0.2*N', 'De 30 vissen komen er elk jaar bij, hoeveel er ook al zijn.'], ['0.8*N+30', 'Dit is het aantal van volgend jaar. Gevraagd is de verandering.']],
          hints: ['Erbij: 30 per jaar.', 'Eraf: 20% van <i>N</i>, dus 0,20·<i>N</i>.'], uitw: 'Erbij 30, eraf 0,20·<i>N</i>. Dus <i>N</i>′ = <b>30 − 0,20·<i>N</i></b>' },
        { soort: 'keuze',
          voor: `<h2>“Evenredig met”</h2><p>In natuurkundeteksten staat vaak “is evenredig met”. Dat betekent: gelijk aan een vast getal <i>k</i> <b>keer</b> dat wat erachter staat.</p><ul><li>“<i>A</i>′ is evenredig met <i>A</i>” wordt <i>A</i>′ = <i>k</i>·<i>A</i></li><li>“de afkoeling is evenredig met het verschil met de kamer” wordt <i>T</i>′ = −<i>k</i>·(<i>T</i> − <i>T</i><sub>kamer</sub>)</li></ul><p>Bij afnemen zet je er een min voor. Dan mag <i>k</i> zelf positief blijven.</p>`,
          vraag: 'Een plant kan hooguit <i>L</i> hoog worden. Hoe snel de hoogte <i>h</i> groeit, is evenredig met het stuk dat nog ontbreekt. Welke vergelijking hoort daarbij?', opties: ['<i>h</i>′ = <i>k</i>·(<i>L</i> − <i>h</i>)', '<i>h</i>′ = <i>k</i>·<i>L</i> − <i>h</i>', '<i>h</i>′ = <i>k</i>·<i>h</i>', '<i>h</i>′ = −<i>k</i>·(<i>L</i> − <i>h</i>)'],
          hints: ['Hoe groot is het stuk dat nog ontbreekt?', 'Zolang de plant kleiner is dan <i>L</i>, moet <i>h</i>′ positief zijn.'], uitw: 'Er ontbreekt nog <i>L</i> − <i>h</i>. Dat keer <i>k</i> geeft <i>h</i>′ = <i>k</i>·(<i>L</i> − <i>h</i>). Zodra <i>h</i> = <i>L</i> is, stopt de groei.' },
        { soort: 'formule',
          voor: `<h2>Met krachten</h2><p>Bij beweging zijn het geen dingen die erbij komen, maar krachten. De tweede wet van Newton is zelf al een differentiaalvergelijking: <i>F</i><sub>res</sub> = <i>m</i>·<i>a</i>, en <i>a</i> = <i>v</i>′. Dus:</p><p class="form"><i>m</i>·<i>v</i>′ = krachten vooruit − krachten achteruit</p>
            <p>Voorbeeld: een boot heeft motorkracht <i>F</i>. Het water werkt tegen met een kracht <i>k</i>·<i>v</i>. Dan is <i>m</i>·<i>v</i>′ = <i>F</i> − <i>kv</i>, en dus <i>v</i>′ = (<i>F</i> − <i>kv</i>)/<i>m</i>.</p>`,
          vraag: 'Een auto heeft motorkracht <i>F</i>. Er zijn twee krachten die tegenwerken: de rolweerstand <i>F</i><sub>r</sub>, die constant is, en de luchtweerstand <i>k</i>·<i>v</i>². Geef de formule voor <i>v</i>′.', links: '<i>v</i>′ =', antw: '(F-Fr-k*v^2)/m',
          vars: { F: { b: [6, 9] }, Fr: { b: [1, 3], s: ['F', 'r'], ook: ['FR'] }, k: { b: [1, 3] }, v: { b: [1, 4] }, m: { b: [1, 5] } },
          fout: [['F-Fr-k*v^2', 'Dit is de resulterende kracht. Deel nog door de massa.'], ['(F-Fr-k*v)/m', 'De luchtweerstand is evenredig met <i>v</i>².'], ['(F+Fr+k*v^2)/m', 'De weerstandskrachten werken tegen.'], ['(F-Fr+k*v^2)/m', 'Ook de luchtweerstand werkt tegen. Zet er een min voor.']],
          hints: ['Schrijf eerst op: <i>m</i>·<i>v</i>′ = vooruit − achteruit.', 'Er zijn twee krachten achteruit. Zet haakjes om alle krachten voordat je door <i>m</i> deelt.'], uitw: '<i>m</i>·<i>v</i>′ = <i>F</i> − <i>F</i><sub>r</sub> − <i>kv</i>², dus <i>v</i>′ = $(F-Fr-k*v^2)/m$' },
        { soort: 'getal', vraag: 'Voor die auto is <i>m</i> = 1000 kg, <i>F</i> = 1500 N, <i>F</i><sub>r</sub> = 300 N en <i>k</i> = 0,50 kg/m. Bereken de versnelling op het moment dat hij 20 m/s rijdt.', links: '<i>v</i>′ =', antw: 1, eh: 'm/s²',
          fout: [[1.19, 'Je bent vergeten <i>v</i> te kwadrateren.'], [1000, 'Dit is de resulterende kracht. Deel nog door de massa.']],
          hints: ['De luchtweerstand is 0,50 · 20² = 200 N.'], uitw: '(1500 − 300 − 200)/1000 = <b>1,0 m/s²</b>. Bij een hogere snelheid is de luchtweerstand groter, en dus de versnelling kleiner.' },
      ] },
    {
      id: 'dvl-5', titel: 'De eindwaarde en de oplossing', sub: 'Waar gaat het naartoe, en hoe snel?', naslag: 'dvexp',
      doel: 'Je kunt een vergelijking zoals y′ = a − k·y helemaal oplossen.',
      kort: '<ol><li>Eindwaarde: stel de afgeleide gelijk aan 0.</li><li>Verschil: <i>D</i> = waarde − eindwaarde. Dan is <i>D</i>′ = −<i>k</i>·<i>D</i>.</li><li>Dus <i>D</i>(<i>t</i>) = <i>D</i>(0)·e<sup>−<i>kt</i></sup>.</li><li>Tel de eindwaarde er weer bij op.</li><li>Controleer bij <i>t</i> = 0 en bij heel grote <i>t</i>.</li></ol>',
      vars: { t: { b: [.2, 8] } }, stappen: [
        { soort: 'getal',
          voor: `<h2>Het bad helemaal oplossen</h2><p>In negen korte stappen los je één vergelijking van begin tot eind op. Daarna doe je hetzelfde met een vijver vol vissen.</p>`,
          delen: [
            { tekst: `<h3>1. Stijgt of daalt het water?</h3><p>Terug naar het bad met de open kraan uit les 4. Er stroomt 12 liter per minuut in en er loopt elke minuut 5% weg:</p><p class="form"><i>V</i>′ = 12 − 0,05·<i>V</i></p><p>Zit er 100 liter in, dan is <i>V</i>′ = 12 − 5 = 7. Het water stijgt met 7 liter per minuut.</p>`,
              vraag: 'Er zit nu 300 liter in het bad. Wat gebeurt er?', opties: ['Het water daalt met 3 liter per minuut.', 'Het water stijgt met 3 liter per minuut.', 'Het water stijgt met 12 liter per minuut.', 'Het water daalt met 15 liter per minuut.'], hint: 'Vul <i>V</i> = 300 in en let op het teken.',
              uitw: '<i>V</i>′ = 12 − 0,05 · 300 = 12 − 15 = −3. Er loopt meer weg dan erbij komt.' },
            { tekst: `<h3>2. Waar eindigt het?</h3><p>Bij 100 liter stijgt het water, bij 300 liter daalt het. Ertussenin ligt een hoeveelheid waarbij <b>niets verandert</b>. Daar is de afgeleide nul:</p><p class="form">0 = 12 − 0,05·<i>V</i>, dus <i>V</i> = 12/0,05 = 240 liter</p><p>Dit is de <b>eindwaarde</b>. Of je nu met een leeg bad begint (geel) of met een te vol bad (blauw), je eindigt bij 240 liter.</p>`,
              vfig: { x: [0, 80], y: [0, 400], xl: 't (min)', yl: 'V (L)', f: x => 240 - 240 * Math.exp(-.05 * x), f2: x => 240 + 140 * Math.exp(-.05 * x) } },
            `<h3>3. Wat is het probleem?</h3><p>Voor het bad geldt <i>V</i>′ = 12 − 0,05·<i>V</i>. De regel <i>y</i>′ = <i>k</i>·<i>y</i> uit les 3 werkt hier niet, want die 12 staat in de weg.</p>`,
            `<h3>4. Hoe ver ben je van het einde?</h3><p>Het bad eindigt bij 240 liter. Noem het <b>verschil met de eindwaarde</b> <i>D</i>:</p><p class="form"><i>D</i> = <i>V</i> − 240</p><p>Bij <i>V</i> = 100 is <i>D</i> = 100 − 240 = −140. De min betekent: 140 liter te weinig.</p>`,
            { tekst: `<h3>5. Zoek het patroon</h3><p>Reken voor drie hoeveelheden uit hoe snel het water stijgt:</p>${window.LES.tabel(['<i>V</i> (L)', '<i>D</i> (L)', '<i>V</i>′ = 12 − 0,05·<i>V</i> (L/min)'], [['0', '−240', '12 − 0 = 12'], ['100', '−140', '12 − 5 = 7'], ['200', '−40', '12 − 10 = 2']])}`,
              vraag: 'Met welk getal vermenigvuldig je <i>D</i> om <i>V</i>′ te krijgen? Het is in elke rij hetzelfde getal.', opties: ['−0,05', '0,05', '−20', '12'], hint: 'Deel <i>V</i>′ door <i>D</i>. Controleer je antwoord ook in een andere rij.',
              uitw: '−0,05 · (−240) = 12, −0,05 · (−140) = 7 en −0,05 · (−40) = 2. Dus <i>V</i>′ = −0,05·<i>D</i>, en de 12 is weg.' },
            `<h3>6. Klopt dat altijd?</h3><p>Drie rijen zijn nog geen bewijs. Met letters zie je dat het altijd klopt. <i>D</i> en <i>V</i> schelen altijd precies 240, dus ze veranderen even snel: <i>D</i>′ = <i>V</i>′.</p>${window.LES.tabel(['Wat je doet', 'Wat er staat'], [['Begin met <i>D</i>′ = <i>V</i>′', '<span style=\"white-space:nowrap\"><i>D</i>′ = 12 − 0,05·<i>V</i></span>'], ['Vul in: <i>V</i> = <i>D</i> + 240', '<span style=\"white-space:nowrap\"><i>D</i>′ = 12 − 0,05·(<i>D</i> + 240)</span>'], ['Werk de haakjes weg (0,05 · 240 = 12)', '<span style=\"white-space:nowrap\"><i>D</i>′ = 12 − 0,05·<i>D</i> − 12</span>'], ['12 − 12 = 0', '<span style=\"white-space:nowrap\"><b><i>D</i>′ = −0,05·<i>D</i></b></span>']])}`,
            `<h3>7. Oplossen met les 3</h3><p>Nu staat er wel <i>y</i>′ = <i>k</i>·<i>y</i>, met <i>D</i> in plaats van <i>y</i> en <i>k</i> = −0,05. De oplossing ken je:</p><p class="form"><i>D</i>(<i>t</i>) = <i>D</i>(0)·e<sup>−0,05<i>t</i></sup></p><p>Begint het bad leeg, dan is <i>D</i>(0) = 0 − 240 = −240. Dus:</p><p class="form"><i>D</i>(<i>t</i>) = −240·e<sup>−0,05<i>t</i></sup></p>`,
            `<h3>8. Terug naar het antwoord</h3><p>Je weet nu <i>D</i>, maar je wilt <i>V</i>. Omdat <i>D</i> = <i>V</i> − 240, is <i>V</i> = 240 + <i>D</i>:</p><p class="form"><i>V</i>(<i>t</i>) = 240 − 240·e<sup>−0,05<i>t</i></sup></p><p>Controleer altijd op twee plekken:</p><ul><li><i>t</i> = 0: 240 − 240 · 1 = 0. Klopt, het bad was leeg.</li><li><i>t</i> heel groot: de e-macht wordt 0 en er blijft 240 over. Klopt ook.</li></ul>`,
            { tekst: `<h3>9. En een te vol bad?</h3><p>Er verandert maar één ding: de beginwaarde. Begin je met 380 liter, dan is <i>D</i>(0) = 380 − 240 = 140. Nu is <i>D</i> positief: er zit 140 liter te veel in.</p>`,
              vraag: 'Welke formule hoort bij het bad dat met 380 liter begint?', opties: ['<i>V</i>(<i>t</i>) = 240 + 140·e<sup>−0,05<i>t</i></sup>', '<i>V</i>(<i>t</i>) = 240 − 140·e<sup>−0,05<i>t</i></sup>', '<i>V</i>(<i>t</i>) = 380·e<sup>−0,05<i>t</i></sup>', '<i>V</i>(<i>t</i>) = 240 + 380·e<sup>−0,05<i>t</i></sup>'], hint: 'Controleer op <i>t</i> = 0: daar moet 380 uitkomen. En na lange tijd 240.',
              uitw: 'Op <i>t</i> = 0 staat er 240 + 140 = 380, en na lange tijd 240. Dit is de blauwe lijn in de grafiek bij stap 2.' },
          ],
          oefen: `<h2>Nu jij: de vissen</h2><p>Het bad is klaar. Alle vragen hieronder gaan over de vijver uit les 4. Elk jaar worden er 30 vissen uitgezet en sterft 20% van de vissen. In het begin zijn er 400.</p><p class="form"><i>N</i>′ = 30 − 0,20·<i>N</i></p><p>Je volgt dezelfde route als bij het bad:</p><ol><li>de eindwaarde (stap 2)</li><li>het verschil in het begin, <i>D</i>(0) (stap 4)</li><li>de formule (stap 7 en 8)</li><li>een tijd berekenen met ln (les 3)</li></ol>`,
          vraag: 'Hoeveel vissen zijn er na heel lange tijd?', links: '<i>N</i> =', antw: 150, eh: 'vissen',
          fout: [[6, 'Je hebt vermenigvuldigd. Los op: 0 = 30 − 0,20·<i>N</i>.']],
          hints: ['Na heel lange tijd is <i>N</i>′ = 0.'], uitw: '0 = 30 − 0,20·<i>N</i>, dus <i>N</i> = 30/0,20 = <b>150</b>. Er sterven er dan elk jaar 30, precies evenveel als er bij komen.' },
        { soort: 'getal',
          vraag: 'Bereken het verschil met de eindwaarde in het begin, <i>D</i>(0).', links: '<i>D</i>(0) =', antw: 250, eh: 'vissen',
          hints: ['<i>D</i> = <i>N</i> − eindwaarde'], uitw: '<i>D</i>(0) = 400 − 150 = <b>250</b>. Er zijn er 250 te veel.' },
        { soort: 'formule',
          vraag: 'Geef de formule voor het aantal vissen <i>N</i>(<i>t</i>).', links: '<i>N</i>(<i>t</i>) =', antw: '150+250*e^(-0.2t)', fn: ['e^'],
          fout: [['250*e^(-0.2t)', 'Dit is <i>D</i>(<i>t</i>). Tel de eindwaarde er weer bij op.'], ['400*e^(-0.2t)', 'Zo sterven alle vissen uit. Het <b>verschil</b> met 150 neemt af.'], ['150+400*e^(-0.2t)', 'Controleer op <i>t</i> = 0. Dan moet er 400 uitkomen.'], ['150+250*e^(0.2t)', 'Het verschil wordt kleiner. Let op het teken in de exponent.'], ['150-250*e^(-0.2t)', 'Er zijn in het begin 250 vissen te <b>veel</b>.']],
          hints: ['<i>D</i>(<i>t</i>) = 250·e<sup>−0,2<i>t</i></sup>', '<i>N</i> = 150 + <i>D</i>'], uitw: '<b>$150+250*e^(-0.2t)$</b>. Op <i>t</i> = 0 staat er 400, en na lange tijd 150.' },
        { soort: 'getal', vraag: 'Bereken na hoeveel jaar er nog 175 vissen zijn.', links: '<i>t</i> =', antw: Math.log(10) / .2, eh: 'jaar',
          fout: [[Math.log(400 / 175) / .2, 'Trek eerst de 150 eraf. Alleen het verschil neemt af volgens de e-macht.'], [Math.log(10), 'Deel nog door 0,20.']],
          hints: ['Los op: 150 + 250·e<sup>−0,2<i>t</i></sup> = 175.', 'e<sup>−0,2<i>t</i></sup> = 25/250 = 0,1. Neem nu ln.'], uitw: 'e<sup>−0,2<i>t</i></sup> = 0,1, dus <i>t</i> = ln(10)/0,2 = <b>12 jaar</b>' },
        { soort: 'keuze', vraag: 'In een andere vijver komen er ook 30 vissen per jaar bij, maar daar sterft 40% per jaar. Wat is er anders?', opties: ['De eindwaarde is 2 keer zo klein, en die wordt sneller bereikt.', 'De eindwaarde is 2 keer zo klein, en die wordt langzamer bereikt.', 'De eindwaarde is gelijk, maar die wordt sneller bereikt.', 'De eindwaarde is 2 keer zo groot.'],
          hints: ['Bereken de eindwaarde opnieuw. En welk getal komt er in de exponent?'], uitw: 'De eindwaarde wordt 30/0,40 = 75. In de exponent staat dan −0,4<i>t</i>, dus het verschil verdwijnt 2 keer zo snel. Het getal <i>k</i> bepaalt dus allebei.' },
      ] },
    {
      id: 'dvl-6', titel: 'Terugrekenen en scheiden', sub: 'Integreren en scheiden van variabelen', naslag: 'scheiden',
      doel: 'Je kunt eenvoudige functies primitiveren, en een vergelijking oplossen door de letters te scheiden.',
      kort: '<p>Primitiveren is differentiëren achterstevoren: <i>t</i><sup><i>n</i></sup> → <i>t</i><sup><i>n</i>+1</sup>/(<i>n</i> + 1). Bijzonder: 1/<i>y</i>² → −1/<i>y</i> en 1/<i>y</i> → ln <i>y</i>.</p><p>Integraal met grenzen: boven invullen min onder invullen.</p><p>Scheiden: alles met <i>y</i> links, alles met <i>t</i> rechts, en dan beide kanten integreren vanaf de beginwaarde.</p>',
      vars: { t: { b: [.1, .8] } }, extra: { y: {} }, stappen: [
        { soort: 'formule',
          voor: `<h2>Differentiëren achterstevoren</h2><p>Je weet de verandering en je wilt de functie zelf. Welke functie heeft 2<i>t</i> als afgeleide? Dat is <i>t</i>². We noemen <i>t</i>² een <b>primitieve</b> van 2<i>t</i>. De regel is die van les 1 achterstevoren:</p><p class="form">$t^n$ &nbsp;→&nbsp; $t^(n+1)/(n+1)$</p><p>In woorden: maak de exponent 1 groter, en deel door de nieuwe exponent.</p><ul><li><i>t</i>³ → <i>t</i>⁴/4</li><li>10<i>t</i> → 10 · <i>t</i>²/2 = 5<i>t</i>²</li><li>7 → 7<i>t</i></li></ul><p>Controleer altijd door terug te differentiëren.</p>`,
          vraag: 'Geef een primitieve van 6<i>t</i>². (Een los getal hoef je er niet bij te zetten.)', links: '', antw: '2t^3',
          fout: [['12t', 'Je hebt gedifferentieerd. Nu moet je de andere kant op.'], ['6t^3', 'Deel nog door de nieuwe exponent.'], ['3t^3', 'Je hebt gedeeld door de oude exponent. Deel door 3.']],
          hints: ['De exponent wordt 3.', '6 · <i>t</i>³/3'], uitw: '6 · <i>t</i>³/3 = <b>2<i>t</i>³</b>. Controle: de afgeleide van 2<i>t</i>³ is 6<i>t</i>².' },
        { soort: 'getal',
          voor: `<h2>Optellen tussen twee grenzen</h2><p>Een auto rijdt met <i>v</i> = 3<i>t</i>². Hoe ver komt hij van <i>t</i> = 1 tot <i>t</i> = 2 s? Een primitieve van de snelheid is de plaats: <i>t</i>³. Van plaats 2³ = 8 m trek je plaats 1³ = 1 m af: 7 m. Dat schrijf je zo:</p><p class="form">{{1|2}} $3 t^2$ d<i>t</i> = [ $t^3$ ] = 2³ − 1³ = 7</p><p>Dit heet een <b>integraal</b>. Lees het teken ∫ als “tel alle kleine stukjes op”. Uitrekenen gaat altijd zo: primitieve zoeken, <b>boven invullen min onder invullen</b>.</p>`,
          vraag: 'Bereken {{1|3}} 4<i>t</i> d<i>t</i>.', links: '', antw: 16, eh: '',
          fout: [[18, 'Je bent de ondergrens vergeten. Trek de waarde bij <i>t</i> = 1 er nog af.'], [8, 'Je hebt 4<i>t</i> zelf ingevuld. Zoek eerst een primitieve.']],
          hints: ['Een primitieve van 4<i>t</i> is 2<i>t</i>².'], uitw: '[2<i>t</i>²] = 2 · 9 − 2 · 1 = <b>16</b>' },
        { soort: 'getal',
          voor: `<h2>Twee bijzondere primitieven</h2><p>1/<i>y</i>² kun je schrijven als <i>y</i><sup>−2</sup>. Eén groter dan −2 is −1. Dus je krijgt <i>y</i><sup>−1</sup>/(−1):</p><p class="form">$1/y^2$ &nbsp;→&nbsp; $-1/y$</p><p>Bij 1/<i>y</i> = <i>y</i><sup>−1</sup> gaat de regel mis, want dan zou je door 0 delen. Daar hoort de ln bij:</p><p class="form">$1/y$ &nbsp;→&nbsp; $ln(y)$</p>`,
          vraag: 'Bereken {{2|4}} (8/<i>y</i>²) d<i>y</i>.', links: '', antw: 2, eh: '',
          fout: [[6, 'Je hebt opgeteld. Boven min onder is −2 − (−4).']],
          hints: ['Een primitieve is −8/<i>y</i>.', 'Boven: −8/4 = −2. Onder: −8/2 = −4.'], uitw: '[−8/<i>y</i>] = −2 − (−4) = <b>2</b>. Let op: min een negatief getal wordt plus.' },
        { soort: 'formule',
          voor: `<h2>Scheiden van variabelen</h2><p>Dit gebruik je als er rechts iets anders staat dan een vast getal keer <i>y</i>, bijvoorbeeld <i>y</i>². Schrijf <i>y</i>′ als d<i>y</i>/d<i>t</i>: een klein stukje <i>y</i> gedeeld door een klein stukje <i>t</i>. Daar mag je mee rekenen als met een breuk.</p>
            <p>Voorbeeld: d<i>y</i>/d<i>t</i> = 3<i>t</i>²/(2<i>y</i>), met <i>y</i> = 2 op <i>t</i> = 0.</p><ol><li><b>Scheid.</b> Vermenigvuldig met 2<i>y</i> en met d<i>t</i>: 2<i>y</i> d<i>y</i> = 3<i>t</i>² d<i>t</i>. Links alleen <i>y</i>, rechts alleen <i>t</i>.</li><li><b>Integreer</b> beide kanten. Links van 2 tot <i>y</i>, rechts van 0 tot <i>t</i>: [<i>y</i>²] = [<i>t</i>³], dus <i>y</i>² − 4 = <i>t</i>³.</li><li><b>Schrijf om</b> naar <i>y</i>: <i>y</i> = √(<i>t</i>³ + 4).</li><li><b>Controleer</b> de beginwaarde: op <i>t</i> = 0 is <i>y</i> = √4 = 2. Klopt.</li></ol>`,
          vraag: 'Los op: d<i>y</i>/d<i>t</i> = 2<i>t</i>·<i>y</i>², met <i>y</i> = 1 op <i>t</i> = 0.', links: '<i>y</i>(<i>t</i>) =', antw: '1/(1-t^2)', kleinOpen: true,
          klein: [
            { soort: 'keuze', vraag: 'Scheid de letters. Wat krijg je?', opties: ['(1/<i>y</i>²) d<i>y</i> = 2<i>t</i> d<i>t</i>', '<i>y</i>² d<i>y</i> = 2<i>t</i> d<i>t</i>', '(1/<i>y</i>²) d<i>t</i> = 2<i>t</i> d<i>y</i>'], hints: ['Deel links en rechts door <i>y</i>² en vermenigvuldig met d<i>t</i>.'], uitw: 'Links staat alleen <i>y</i>, rechts alleen <i>t</i>.' },
            { soort: 'keuze', vraag: 'Integreer: links van 1 tot <i>y</i>, rechts van 0 tot <i>t</i>. Wat krijg je?', opties: ['−1/<i>y</i> + 1 = <i>t</i>²', '−1/<i>y</i> − 1 = <i>t</i>²', '1/<i>y</i> − 1 = 2'], hints: ['Een primitieve van 1/<i>y</i>² is −1/<i>y</i>. Boven min onder: −1/<i>y</i> − (−1/1).'], uitw: '[−1/<i>y</i>] van 1 tot <i>y</i> is −1/<i>y</i> + 1. Rechts: [<i>t</i>²] = <i>t</i>².' }],
          fout: [['1-t^2', 'Dit is 1/<i>y</i>. Draai het nog om.'], ['1/(1+t^2)', 'Controleer de tekens: 1/<i>y</i> = 1 − <i>t</i>².'], ['1/(t^2-1)', 'Controleer de tekens. Op <i>t</i> = 0 moet er 1 uitkomen.'], ['-1/t^2', 'Je bent de ondergrens vergeten.']],
          hints: ['Uit −1/<i>y</i> + 1 = <i>t</i>² volgt 1/<i>y</i> = 1 − <i>t</i>².', 'Draai nu beide kanten om: <i>y</i> = 1/(…).'], uitw: '−1/<i>y</i> + 1 = <i>t</i>², dus 1/<i>y</i> = 1 − <i>t</i>² en <i>y</i> = <b>$1/(1-t^2)$</b>. Op <i>t</i> = 0 staat er 1. Klopt.' },
      ] },
    {
      id: 'dvl-7', titel: 'Trillingen', sub: 'Vergelijkingen met een tweede afgeleide', naslag: 'dvtrilling',
      doel: 'Je weet waarom bij u″ = −b·u een trilling hoort, en je kunt de trillingstijd uitrekenen.',
      kort: '<p>sin → cos en cos → −sin. Een getal in de haakjes komt ervoor: sin(<i>ωt</i>) → <i>ω</i>·cos(<i>ωt</i>).</p><p><i>u</i>″ = −<i>b</i>·<i>u</i> geeft een trilling met <i>ω</i> = √<i>b</i> en trillingstijd <i>T</i> = 2π/<i>ω</i>.</p><p>De amplitude maakt voor de trillingstijd niet uit.</p>',
      vars: { t: { b: [.1, 1.4] } }, stappen: [
        { soort: 'keuze',
          voor: `<h2>Hoe steil is een sinus?</h2><p>Een schommel gaat heen en weer. De uitwijking <i>u</i> tegen de tijd is een sinus (geel). Kijk hoe steil die loopt:</p><ul><li>In het begin gaat hij het steilst omhoog.</li><li>Op de top is hij vlak: de helling is 0.</li><li>Daarna gaat hij omlaag: de helling is negatief.</li></ul><p>Teken je al die hellingen, dan krijg je de blauwe stippellijn. Dat is precies een <b>cosinus</b>.</p><p class="form">sin <i>t</i> → cos <i>t</i> &nbsp;&nbsp;&nbsp; cos <i>t</i> → −sin <i>t</i></p><p>Dit klopt alleen als de hoek in <b>radialen</b> staat. Een heel rondje is dan 2π in plaats van 360°. Zet je rekenmachine ook op radialen.</p>`,
          vfig: { x: [0, 6.2832], y: [-1.2, 1.2], xl: 't', yl: 'u', kaal: true, f: Math.sin, f2: Math.cos },
          vraag: 'Een schommel is op zijn uiterste punt. Hoe groot is <i>u</i>′ (de snelheid) daar?', opties: ['Nul: de grafiek loopt daar horizontaal.', 'Maximaal: de uitwijking is daar ook maximaal.', 'Gelijk aan de uitwijking.', 'Negatief: de schommel gaat terug.'],
          hints: ['Kijk naar de top van de gele lijn. Hoe loopt de raaklijn daar?'], uitw: 'Op de top is de raaklijn horizontaal, dus de snelheid is nul. De schommel staat daar heel even stil.' },
        { soort: 'formule',
          voor: `<h2>Een getal tussen de haakjes</h2><p>Dit gaat net als bij de e-macht in les 3. Bij sin(3<i>t</i>) gaat alles 3 keer zo snel, dus is alles 3 keer zo steil:</p><p class="form">$sin(ω*t)$ → $ω*cos(ω*t)$ &nbsp;&nbsp;&nbsp; $cos(ω*t)$ → $-ω*sin(ω*t)$</p><p>Voorbeeld: 2·sin(5<i>t</i>) → 2 · 5 · cos(5<i>t</i>) = 10·cos(5<i>t</i>).</p>`,
          vraag: 'Geef de afgeleide van <i>u</i>(<i>t</i>) = 3·sin(4<i>t</i>).', links: '<i>u</i>′(<i>t</i>) =', antw: '12*cos(4t)', fn: ['sin', 'cos'],
          fout: [['3*cos(4t)', 'Het getal 4 moet er nog als factor voor.'], ['-12*cos(4t)', 'De afgeleide van sin is cos, zonder min.'], ['12*sin(4t)', 'De sinus wordt een cosinus.'], ['4*cos(4t)', 'Je bent de factor 3 vergeten.']],
          hints: ['sin wordt cos. Wat er tussen de haakjes staat, blijft staan.', '3 · 4 = 12'], uitw: '3 · 4 · cos(4<i>t</i>) = <b>12·cos(4<i>t</i>)</b>' },
        { soort: 'formule', vraag: 'Differentieer nog een keer. Geef de tweede afgeleide.', links: '<i>u</i>″(<i>t</i>) =', antw: '-48*sin(4t)', fn: ['sin', 'cos'],
          fout: [['48*sin(4t)', 'Let op het teken: cos wordt −sin.'], ['-12*sin(4t)', 'Er komt weer een factor 4 bij.'], ['-48*cos(4t)', 'De cosinus wordt een sinus.']],
          hints: ['Differentieer 12·cos(4<i>t</i>).', 'cos(4<i>t</i>) → −4·sin(4<i>t</i>)'], uitw: '12 · (−4) · sin(4<i>t</i>) = <b>−48·sin(4<i>t</i>)</b>' },
        { soort: 'getal',
          voor: `<h2>De differentiaalvergelijking van een trilling</h2><p>Kijk goed: <i>u</i> = 3·sin(4<i>t</i>) en <i>u</i>″ = −48·sin(4<i>t</i>). Dat is −16 keer <i>u</i> zelf. Dus <i>u</i> is een oplossing van <i>u</i>″ = −16·<i>u</i>. De 16 is 4², het kwadraat van het getal tussen de haakjes. En de 3, de amplitude, valt weg.</p><p class="form"><i>u</i>″ = −<i>b</i>·<i>u</i> &nbsp;→&nbsp; een trilling met <i>ω</i> = √<i>b</i></p><p>Eén hele trilling is klaar als <i>ωt</i> = 2π. Dus:</p><p class="form"><i>T</i> = 2π/<i>ω</i></p><p>Voorbeeld: <i>u</i>″ = −16·<i>u</i> geeft <i>ω</i> = 4 en <i>T</i> = 2π/4 = 1,57 s.</p><p>In woorden: de versnelling is altijd terug naar het midden, en hoe verder je uitwijkt, hoe sterker.</p>`,
          vraag: 'Voor een schommel geldt <i>u</i>″ = −4·<i>u</i>. Bereken hoelang één keer heen en weer duurt.', links: '<i>T</i> =', antw: Math.PI, eh: 's',
          fout: [[Math.PI / 2, 'Je hebt gedeeld door 4. Neem eerst de wortel om <i>ω</i> te krijgen.'], [2, 'Dit is <i>ω</i>. Bereken nu <i>T</i> = 2π/<i>ω</i>.']],
          hints: ['<i>ω</i> = √4 = 2'], uitw: '<i>ω</i> = √4 = 2 en <i>T</i> = 2π/2 = <b>3,1 s</b>' },
        { soort: 'formule', vraag: 'Een blok met massa <i>m</i> hangt aan een veer. De veer trekt terug met een kracht <i>C</i>·<i>u</i>. Dus <i>m</i>·<i>u</i>″ = −<i>C</i>·<i>u</i>. Geef de formule voor <i>ω</i>.', links: '<i>ω</i> =', antw: 'sqrt(C/m)', fn: ['√'], vars: { C: { b: [1, 9] }, m: { b: [1, 5] } },
          fout: [['C/m', 'Dit is <i>ω</i>². Neem nog de wortel.'], ['sqrt(m/C)', 'De breuk staat ondersteboven.'], ['sqrt(C)', 'Deel eerst links en rechts door <i>m</i>.']],
          hints: ['Deel links en rechts door <i>m</i>. Dan staat er <i>u</i>″ = −(…)·<i>u</i>.'], uitw: '<i>u</i>″ = −(<i>C</i>/<i>m</i>)·<i>u</i>, dus <i>ω</i> = <b>$sqrt(C/m)$</b>. Met <i>T</i> = 2π/<i>ω</i> krijg je <i>T</i> = 2π√(<i>m</i>/<i>C</i>), de formule uit BiNaS.' },
      ] },
  ];

  /* ═══ naslag: stappenplan, formulekaart en onderwerpen uit uitleg.js ═══ */
  th.naslag = {
    onderwerpen: ['afgeleide', 'machten', 'exp', 'ln', 'dvwat', 'balans', 'evenwicht', 'dvexp', 'primmachten', 'grenzen', 'scheiden', 'sincos', 'ketting', 'dvtrilling'],
    plan: `<ol>
      <li><b>Kies de grootheid.</b> Wat verandert er, en waarvan hangt het af: van de tijd of van de plaats?</li>
      <li><b>Stel de vergelijking op.</b> Verandering = erbij − eraf. Bij beweging: <i>m</i>·<i>v</i>′ = som van de krachten.</li>
      <li><b>Zoek de eindwaarde.</b> Stel de afgeleide gelijk aan 0.</li>
      <li><b>Kijk welk type het is.</b><ul>
        <li><i>y</i>′ = −<i>k</i>·<i>y</i>: een e-macht (les 3)</li>
        <li><i>y</i>′ = <i>a</i> − <i>k</i>·<i>y</i>: kijk naar het verschil met de eindwaarde (les 5)</li>
        <li>iets anders, zoals −<i>k</i>·<i>y</i>²: scheiden van variabelen (les 6)</li>
        <li><i>y</i>″ = −<i>b</i>·<i>y</i>: een trilling (les 7)</li></ul></li>
      <li><b>Vul de beginwaarde in.</b></li>
      <li><b>Controleer.</b> Klopt het op <i>t</i> = 0? Klopt het na heel lange tijd? Kloppen de eenheden?</li></ol>`,
    kaart: `${tabel(['Functie', 'Afgeleide'], [['los getal', '0'], ['$t^n$', '$n*t^(n-1)$'], ['$e^(k*t)$', '$k*e^(k*t)$'], ['$sin(ω*t)$', '$ω*cos(ω*t)$'], ['$cos(ω*t)$', '$-ω*sin(ω*t)$']])}
      ${tabel(['Functie', 'Primitieve'], [['los getal <i>a</i>', '<i>a</i>·<i>t</i>'], ['$t^n$', '$t^(n+1)/(n+1)$'], ['$1/y$', '$ln(y)$'], ['$1/y^2$', '$-1/y$'], ['$e^(k*t)$', '$e^(k*t)/k$']])}
      ${tabel(['Vergelijking', 'Oplossing'], [['<i>y</i>′ = −<i>k</i>·<i>y</i>', '<i>y</i> = <i>y</i>(0)·e<sup>−<i>kt</i></sup>'], ['<i>y</i>′ = <i>a</i> − <i>k</i>·<i>y</i>', '<i>y</i> = <i>E</i> + (<i>y</i>(0) − <i>E</i>)·e<sup>−<i>kt</i></sup>, met eindwaarde <i>E</i> = <i>a</i>/<i>k</i>'], ['<i>y</i>″ = −<i>b</i>·<i>y</i>', 'trilling met <i>ω</i> = √<i>b</i> en <i>T</i> = 2π/<i>ω</i>']])}
      ${tabel(['Rekenen met ln', ''], [['e<sup><i>x</i></sup> = <i>a</i>', '<i>x</i> = ln <i>a</i>'], ['ln(1/<i>a</i>)', '−ln <i>a</i>'], ['ln 1', '0']])}`,
  };

  /* ═══ extra hulp bij de opgaven ═══
     lessen = nodig vooraf, natkort = natuurkunde die je nodig hebt, uitleg = onderwerpen bij de knop,
     per stap: zie = onderwerp uit uitleg.js, klein = tussenstappen, kleinOpen = meteen open, nog = controlevraag na een bekeken uitwerking */
  const hulp = {
    'dv-thee': {
      lessen: ['dvl-3', 'dvl-5'], uitleg: ['dvwat', 'exp', 'evenwicht', 'dvexp', 'ln'],
      natkort: '<p>Warmte stroomt vanzelf van iets warms naar iets kouds. Hoe groter het temperatuurverschil, hoe meer warmte er per seconde stroomt. Is het verschil nul, dan stopt de warmtestroom. Meer heb je hier niet nodig.</p>',
      stappen: [
        { zie: 'dvwat', nog: { soort: 'getal', vraag: 'Een kom soep van 75 °C staat in een kamer van 15 °C, met <i>k</i> = 0,050 min⁻¹. Hoeveel graden per minuut daalt de soep in het begin?', links: '', antw: 3, eh: '°C/min', fout: [[3.75, 'Gebruik het verschil met de kamer.']], hints: ['75 − 15 = 60'], uitw: '0,050 · 60 = <b>3,0 °C per minuut</b>' } },
        { zie: 'dvexp', kleinOpen: true, klein: [
          { soort: 'getal', vraag: 'Neem eerst even getallen: de thee is in het begin 90 °C en de kamer is 20 °C. Hoe groot is <i>D</i> dan op <i>t</i> = 0?', links: '<i>D</i>(0) =', antw: 70, eh: '°C', hints: ['<i>D</i> = <i>T</i> − <i>T</i><sub>k</sub>'], uitw: '90 − 20 = 70 °C. Met letters: <i>D</i>(0) = <i>T</i><sub>0</sub> − <i>T</i><sub>k</sub>.' },
          { soort: 'keuze', vraag: 'Er geldt <i>D</i>′ = −<i>k</i>·<i>D</i>. Welke functie hoort daarbij?', opties: ['<i>D</i>(<i>t</i>) = <i>D</i>(0)·e<sup>−<i>kt</i></sup>', '<i>D</i>(<i>t</i>) = <i>D</i>(0) − <i>k</i>·<i>t</i>', '<i>D</i>(<i>t</i>) = <i>D</i>(0)·e<sup><i>kt</i></sup>'], hints: ['Dit is het type uit les 3.'], uitw: 'De afgeleide is −<i>k</i> keer de functie zelf: een e-macht die daalt.' },
          { soort: 'keuze', vraag: 'Hoe ga je van <i>D</i> terug naar <i>T</i>?', opties: ['<i>T</i> = <i>T</i><sub>k</sub> + <i>D</i>', '<i>T</i> = <i>D</i> − <i>T</i><sub>k</sub>', '<i>T</i> = <i>T</i><sub>k</sub>·<i>D</i>'], hints: ['<i>D</i> = <i>T</i> − <i>T</i><sub>k</sub>. Tel links en rechts <i>T</i><sub>k</sub> op.'], uitw: 'De kamertemperatuur komt er weer bij. Zet nu alles met letters in één formule.' }],
          nog: { soort: 'formule', vraag: 'Een blikje van 5 °C staat in een kamer van 20 °C, met <i>k</i> = 0,03 min⁻¹. Geef de formule voor de temperatuur.', links: '<i>T</i>(<i>t</i>) =', antw: '20-15e^(-0.03t)', fn: ['e^'], vars: { t: { b: [1, 50] } }, fout: [['20+15e^(-0.03t)', 'Het blikje is in het begin <b>kouder</b> dan de kamer.'], ['20+5e^(-0.03t)', 'Controleer op <i>t</i> = 0. Dan moet er 5 uitkomen.']], hints: ['<i>D</i>(0) = 5 − 20 = −15'], uitw: '20 + (5 − 20)·e<sup>−0,03<i>t</i></sup> = <b>$20-15e^(-0.03t)$</b>. Dezelfde formule werkt dus ook bij opwarmen.' } },
        { zie: 'ln', kleinOpen: true, klein: [
          { soort: 'getal', vraag: 'Hoe groot is het verschil met de kamer na 30 minuten?', links: '<i>D</i>(30) =', antw: 61, eh: '°C', fout: [[81, 'Dit is de temperatuur. Trek de kamertemperatuur eraf.']], hints: ['81 − 20'], uitw: '81 − 20 = 61 °C. In het begin was het 70 °C.' },
          { soort: 'getal', vraag: '61 = 70·e<sup>−30<i>k</i></sup>. Hoe groot is e<sup>−30<i>k</i></sup>?', links: '', antw: 61 / 70, eh: '', hints: ['Deel links en rechts door 70.'], uitw: '61/70 = 0,871. Neem nu links en rechts ln, en deel door −30.' }],
          nog: { soort: 'getal', vraag: 'Soep koelt in 20 minuten af van 80 naar 65 °C. De kamer is 20 °C. Bereken <i>k</i>.', links: '<i>k</i> =', antw: Math.log(60 / 45) / 20, eh: 'min⁻¹', fout: [[Math.log(80 / 65) / 20, 'Reken met het verschil met de kamer.']], hints: ['Het verschil gaat van 60 naar 45 °C.'], uitw: '<i>k</i> = ln(60/45)/20 = <b>0,014 min⁻¹</b>' } },
        { zie: 'ln', nog: { soort: 'getal', vraag: 'Voor een pan soep is <i>k</i> = 0,0144 min⁻¹. De soep is 80 °C en de kamer 20 °C. Na hoeveel minuten is de soep 50 °C?', links: '<i>t</i> =', antw: Math.LN2 / .0144, eh: 'min', fout: [[Math.log(80 / 50) / .0144, 'Reken met het verschil met de kamer.']], hints: ['Het verschil gaat van 60 naar 30 °C.'], uitw: '<i>t</i> = ln(60/30)/0,0144 = <b>48 min</b>' } },
        { zie: 'dvwat' }] },
    'dv-mist': {
      lessen: ['dvl-3', 'dvl-4', 'dvl-5'], uitleg: ['balans', 'evenwicht', 'exp', 'dvexp', 'ln'],
      natkort: '<ul><li>Zwaartekracht: <i>F</i><sub>z</sub> = <i>m</i>·<i>g</i>, met <i>g</i> = 9,81 m/s². Die is constant.</li><li>Luchtweerstand werkt tegen de beweging in en wordt groter als je sneller gaat. Hier is hij <i>k</i>·<i>v</i>.</li><li>Tweede wet van Newton: resulterende kracht = <i>m</i>·<i>a</i>, en de versnelling <i>a</i> is <i>v</i>′.</li></ul>',
      stappen: [
        { zie: 'evenwicht', kleinOpen: true, klein: [{ soort: 'keuze', vraag: 'De druppel valt met constante snelheid. Wat weet je dan van <i>v</i>′?', opties: ['<i>v</i>′ = 0', '<i>v</i>′ = <i>g</i>', '<i>v</i>′ = <i>v</i>'], hints: ['<i>v</i>′ is hoe snel de snelheid verandert.'], uitw: 'De snelheid verandert niet, dus <i>v</i>′ = 0. Vul dat in: 0 = <i>mg</i> − <i>kv</i>. Schrijf dit om naar <i>v</i>.' }],
          nog: { soort: 'formule', vraag: 'Voor een boot geldt <i>m</i>·<i>v</i>′ = <i>F</i> − <i>k</i>·<i>v</i>. Geef de formule voor de eindsnelheid.', links: '<i>v</i><sub>eind</sub> =', antw: 'F/k', vars: { F: { b: [1, 9] }, k: { b: [1, 5] }, m: { b: [1, 5] } }, fout: [['k/F', 'De breuk staat ondersteboven.'], ['F/(k*m)', 'Links staat 0. De massa valt dan weg.']], hints: ['0 = <i>F</i> − <i>kv</i>'], uitw: '0 = <i>F</i> − <i>kv</i>, dus <i>v</i> = <b>$F/k$</b>' } },
        { zie: 'dvexp', kleinOpen: true, klein: [
          { soort: 'keuze', vraag: 'Op <i>t</i> = 0 staat de druppel stil. Hoe groot is <i>D</i> = <i>v</i><sub>eind</sub> − <i>v</i> dan?', opties: ['<i>D</i>(0) = <i>mg</i>/<i>k</i>', '<i>D</i>(0) = 0', '<i>D</i>(0) = <i>g</i>'], hints: ['Vul <i>v</i> = 0 in.'], uitw: '<i>D</i>(0) = <i>v</i><sub>eind</sub> − 0 = <i>mg</i>/<i>k</i>' },
          { soort: 'keuze', vraag: 'Er geldt <i>D</i>′ = −(<i>k</i>/<i>m</i>)·<i>D</i>. Welke functie hoort daarbij?', opties: ['<i>D</i>(<i>t</i>) = <i>D</i>(0)·e<sup>−<i>kt</i>/<i>m</i></sup>', '<i>D</i>(<i>t</i>) = <i>D</i>(0)·e<sup>−<i>kt</i></sup>', '<i>D</i>(<i>t</i>) = <i>D</i>(0) − <i>kt</i>/<i>m</i>'], hints: ['Alles wat vóór de <i>D</i> staat, komt in de exponent.'], uitw: 'Het getal voor <i>D</i> is −<i>k</i>/<i>m</i>. Dat komt in de exponent, keer <i>t</i>.' },
          { soort: 'keuze', vraag: 'Hoe krijg je <i>v</i> terug uit <i>D</i> = <i>v</i><sub>eind</sub> − <i>v</i>?', opties: ['<i>v</i> = <i>v</i><sub>eind</sub> − <i>D</i>', '<i>v</i> = <i>v</i><sub>eind</sub> + <i>D</i>', '<i>v</i> = <i>D</i> − <i>v</i><sub>eind</sub>'], hints: ['Hoe kleiner <i>D</i>, hoe dichter <i>v</i> bij de eindsnelheid zit.'], uitw: 'Vul nu <i>v</i><sub>eind</sub> = <i>mg</i>/<i>k</i> en <i>D</i>(<i>t</i>) in.' }],
          nog: { soort: 'formule', vraag: 'Een boot start vanuit stilstand: <i>m</i>·<i>v</i>′ = <i>F</i> − <i>k</i>·<i>v</i>. Geef de formule voor <i>v</i>(<i>t</i>).', links: '<i>v</i>(<i>t</i>) =', antw: 'F/k*(1-e^(-k*t/m))', fn: ['e^'], vars: { F: { b: [1, 9] }, k: { b: [1, 5] }, m: { b: [1, 5] }, t: { b: [.1, 2] } }, fout: [['F/k*e^(-k*t/m)', 'Dit is het verschil met de eindsnelheid. Trek het van de eindsnelheid af.'], ['F/k*(1-e^(-k*t))', 'In de exponent hoort <i>k</i>/<i>m</i>.']], hints: ['De eindsnelheid is <i>F</i>/<i>k</i>. De rest gaat net als bij de druppel.'], uitw: '<b>$F/k*(1-e^(-k*t/m))$</b>' } },
        { zie: 'evenwicht', nog: { soort: 'getal', vraag: 'Een grotere druppel heeft een massa van 3,4·10⁻¹¹ kg en <i>k</i> = 6,8·10⁻⁹ kg/s. Bereken de eindsnelheid.', links: '<i>v</i><sub>eind</sub> =', antw: 3.4e-11 * 9.81 / 6.8e-9 * 100, eh: 'cm/s', fout: [[3.4e-11 * 9.81 / 6.8e-9, 'Dit is in m/s. Geef het in cm/s.']], hints: ['<i>v</i> = <i>mg</i>/<i>k</i>, en 1 m/s = 100 cm/s.'], uitw: '3,4·10⁻¹¹·9,81/6,8·10⁻⁹ = 0,049 m/s = <b>4,9 cm/s</b>' } },
        { zie: 'ln', kleinOpen: true, klein: [
          { soort: 'getal', vraag: 'Bij 99% van de eindsnelheid is 1 − e<sup>−<i>kt</i>/<i>m</i></sup> = 0,99. Hoe groot is de e-macht dan?', links: '', antw: .01, eh: '', hints: ['1 − 0,99'], uitw: 'De e-macht is 0,01.' },
          { soort: 'getal', vraag: 'Neem links en rechts ln. Hoe groot is <i>kt</i>/<i>m</i>?', links: '<i>kt</i>/<i>m</i> =', antw: Math.log(100), eh: '', hints: ['−<i>kt</i>/<i>m</i> = ln 0,01'], uitw: 'ln 0,01 = −4,61, dus <i>kt</i>/<i>m</i> = 4,61. Vermenigvuldig nu met <i>m</i>/<i>k</i> en reken om naar ms.' }],
          nog: { soort: 'getal', vraag: 'Voor een andere druppel is <i>m</i>/<i>k</i> = 5,0 ms. Na hoeveel ms heeft hij 90% van zijn eindsnelheid?', links: '<i>t</i> =', antw: 5 * Math.log(10), eh: 'ms', hints: ['De e-macht is dan 0,10.'], uitw: '<i>t</i> = 5,0·ln 10 = <b>12 ms</b>' } },
        { zie: 'evenwicht' }] },
    'dv-cyclotron': {
      lessen: ['dvl-3', 'dvl-4', 'dvl-5'], uitleg: ['balans', 'evenwicht', 'exp', 'dvexp', 'ln'],
      natkort: '<ul><li>Een radioactieve kern verandert vroeg of laat vanzelf in een andere kern. Dat heet vervallen.</li><li>De halveringstijd <i>t</i><sub>½</sub> is de tijd waarin de helft van de kernen vervalt.</li><li>De vervalconstante <i>λ</i> (lambda) is het deel dat per seconde vervalt. Er geldt <i>λ</i> = ln 2/<i>t</i><sub>½</sub>. In les 3 zag je waarom.</li><li>Een cyclotron is een deeltjesversneller. Die maakt nieuwe radioactieve kernen.</li></ul>',
      stappen: [
        { zie: 'balans', nog: { soort: 'formule', vraag: 'In een meer komt elke dag 40 kg zout. Elke dag spoelt een vast deel <i>c</i> van het aanwezige zout weg. Geef de vergelijking voor de massa zout <i>M</i>.', links: '<i>M</i>′ =', antw: '40-c*M', vars: { c: { b: [.1, 2] }, M: { b: [1, 9] } }, fout: [['40-c', 'Er spoelt een deel <b>van <i>M</i></b> weg.'], ['40+c*M', 'Wat wegspoelt gaat eraf.']], hints: ['Erbij: 40. Eraf: <i>c</i> keer wat er is.'], uitw: '<b>$40-c*M$</b>' } },
        { zie: 'evenwicht', nog: { soort: 'formule', vraag: 'Hoeveel zout zit er na lange tijd in het meer, als <i>M</i>′ = 40 − <i>c</i>·<i>M</i>?', links: '<i>M</i> =', antw: '40/c', vars: { c: { b: [.1, 2] } }, fout: [['c/40', 'De breuk staat ondersteboven.'], ['40*c', 'Los op: 40 − <i>cM</i> = 0.']], hints: ['<i>M</i>′ = 0'], uitw: '<b>$40/c$</b>' } },
        { zie: 'dvexp', klein: [
          { soort: 'getal', vraag: 'Hoeveel halveringstijden is 2,0 uur?', links: '<i>t</i>/<i>t</i><sub>½</sub> =', antw: 120 / 110, eh: '', hints: ['2,0 uur = 120 minuten'], uitw: '120/110 = 1,09' },
          { soort: 'getal', vraag: 'Het verschil met <i>N</i><sub>max</sub> halveert elke halveringstijd. Welk deel van het verschil is er na 1,09 halveringstijd nog over?', links: '', antw: 2 ** (-120 / 110), eh: '', hints: ['Bereken (½)<sup>1,09</sup>.'], uitw: '(½)<sup>1,09</sup> = 0,47. De rest is er dus al.' }],
          nog: { soort: 'getal', vraag: 'Koolstof-11 heeft een halveringstijd van 20 minuten. Het cyclotron draait 30 minuten. Hoeveel procent van <i>N</i><sub>max</sub> is er dan?', links: '', antw: 100 * (1 - 2 ** -1.5), eh: '%', fout: [[100 * 2 ** -1.5, 'Dit is wat er nog ontbreekt.']], hints: ['30/20 = 1,5 halveringstijd'], uitw: '1 − (½)<sup>1,5</sup> = <b>65%</b>' } },
        { zie: 'ln', nog: { soort: 'getal', vraag: 'Na hoeveel minuten is er 75% van <i>N</i><sub>max</sub> aan koolstof-11 (halveringstijd 20 minuten)?', links: '<i>t</i> =', antw: 40, eh: 'min', hints: ['Er ontbreekt dan nog 25%. Hoeveel keer halveren is dat?'], uitw: '25% = (½)², dus 2 halveringstijden: <b>40 min</b>' } },
        { zie: 'dvexp' }] },
    'dv-lucht': {
      lessen: ['dvl-3', 'dvl-4'], uitleg: ['balans', 'exp', 'dvexp', 'ln'],
      natkort: '<ul><li>Druk is kracht per oppervlakte: <i>p</i> = <i>F</i>/<i>A</i>, in pascal (N/m²).</li><li>Dichtheid is massa per volume: <i>ρ</i> = <i>m</i>/<i>V</i>. Dus <i>m</i> = <i>ρ</i>·<i>V</i>.</li><li>Gewicht: <i>F</i><sub>z</sub> = <i>m</i>·<i>g</i>.</li></ul><p>Let op: de grootheid verandert hier met de <b>hoogte</b> <i>h</i>, niet met de tijd. De afgeleide d<i>p</i>/d<i>h</i> is dus de verandering per meter. Verder gaat alles hetzelfde.</p>',
      stappen: [
        { zie: 'balans', klein: [
          { soort: 'keuze', vraag: 'Hoe zwaar is het laagje? Het heeft volume <i>A</i>·d<i>h</i>.', opties: ['<i>ρ</i>·<i>A</i>·d<i>h</i>·<i>g</i>', '<i>ρ</i>·<i>A</i>·d<i>h</i>', '<i>p</i>·<i>A</i>'], hints: ['Gewicht = massa keer <i>g</i>, en massa = dichtheid keer volume.'], uitw: 'De massa is <i>ρA</i>d<i>h</i>. Keer <i>g</i> geeft het gewicht.' },
          { soort: 'keuze', vraag: 'Dat gewicht rust op oppervlakte <i>A</i>. Hoeveel is de druk onder het laagje groter dan erboven?', opties: ['<i>ρ</i>·<i>g</i>·d<i>h</i>', '<i>ρ</i>·<i>g</i>·<i>A</i>', '<i>ρ</i>·d<i>h</i>'], hints: ['Druk = kracht/oppervlakte. Streep <i>A</i> weg.'], uitw: 'Ga je d<i>h</i> omhoog, dan daalt de druk dus met <i>ρg</i>·d<i>h</i>. Vul nu <i>ρ</i> = <i>cp</i> in.' }],
          nog: { soort: 'formule', vraag: 'Licht dringt door in zeewater. Per meter diepte verdwijnt een vast deel <i>a</i> van het licht dat er nog is. Geef d<i>I</i>/d<i>h</i>.', links: 'd<i>I</i>/d<i>h</i> =', antw: '-a*I', vars: { a: { b: [.1, 2] }, I: { b: [1, 9] } }, fout: [['a*I', 'Het licht wordt zwakker. Let op het teken.'], ['-a', 'Er verdwijnt een deel <b>van <i>I</i></b>.']], hints: ['Eraf: <i>a</i> keer <i>I</i>.'], uitw: '<b>$-a*I$</b>' } },
        { zie: 'exp', nog: { soort: 'formule', vraag: 'Aan het oppervlak is de lichtsterkte <i>I</i><sub>0</sub>, en d<i>I</i>/d<i>h</i> = −<i>a</i>·<i>I</i>. Geef de formule voor <i>I</i>(<i>h</i>).', links: '<i>I</i>(<i>h</i>) =', antw: 'I0*e^(-a*h)', fn: ['e^'], vars: { I0: { b: [1, 9], s: ['I', '0'], ook: ['I₀', 'Io'] }, a: { b: [.2, 1] }, h: { b: [.1, 3] } }, fout: [['e^(-a*h)', 'Op <i>h</i> = 0 moet er <i>I</i><sub>0</sub> uitkomen.'], ['I0*e^(a*h)', 'Het licht wordt zwakker.']], hints: ['Beginwaarde keer e-macht'], uitw: '<b>$I0*e^(-a*h)$</b>' } },
        { zie: 'ln', nog: { soort: 'getal', vraag: 'In helder zeewater is <i>a</i> = 0,14 m⁻¹. Op welke diepte is de helft van het licht verdwenen?', links: '<i>h</i> =', antw: Math.LN2 / .14, eh: 'm', fout: [[1 / .14, 'Je bent ln 2 vergeten.']], hints: ['e<sup>−0,14<i>h</i></sup> = 0,5'], uitw: 'ln 2/0,14 = <b>5,0 m</b>' } },
        { zie: 'exp', nog: { soort: 'getal', vraag: 'Hoeveel procent van het licht is er op 10 m diepte nog over, met <i>a</i> = 0,14 m⁻¹?', links: '', antw: 100 * Math.exp(-1.4), eh: '%', fout: [[100 * (1 - Math.exp(-1.4)), 'Dit is wat er verdwenen is.']], hints: ['e<sup>−0,14·10</sup>'], uitw: 'e<sup>−1,4</sup> = 0,25, dus <b>25%</b>' } },
        { zie: 'balans' }] },
    'dv-schaatser': {
      lessen: ['dvl-4', 'dvl-6'], uitleg: ['balans', 'dvwat', 'primmachten', 'grenzen', 'scheiden'],
      natkort: '<ul><li>Tweede wet van Newton: resulterende kracht = <i>m</i>·<i>a</i>, en <i>a</i> = <i>v</i>′.</li><li>Luchtweerstand bij hoge snelheid is evenredig met <i>v</i>². Twee keer zo snel geeft vier keer zoveel weerstand.</li><li>De kracht werkt tegen de beweging in. Daarom staat er een min.</li></ul>',
      stappen: [
        { zie: 'dvwat', nog: { soort: 'getal', vraag: 'Een andere schaatser: 70 kg, 12 m/s en <i>k</i> = 0,28 kg/m. Bereken de vertraging in het begin.', links: '', antw: .576, eh: 'm/s²', fout: [[.048, 'Kwadrateer de snelheid.']], hints: ['0,28 · 12²/70'], uitw: '0,28·144/70 = <b>0,58 m/s²</b>' } },
        { zie: 'scheiden', klein: [
          { soort: 'formule', vraag: 'Begin links. Geef een primitieve van 1/<i>v</i>².', links: '', antw: '-1/v', vars: { v: { b: [1, 5] } }, fout: [['1/v', 'Let op het teken. Differentieer je antwoord ter controle.'], ['ln(v^2)', 'De ln hoort bij 1/<i>v</i>, niet bij 1/<i>v</i>².'], ['-2/v^3', 'Je hebt gedifferentieerd.']], hints: ['1/<i>v</i>² = <i>v</i><sup>−2</sup>. Eén groter dan −2 is −1.'], uitw: '<i>v</i><sup>−1</sup>/(−1) = −1/<i>v</i>' },
          { soort: 'keuze', vraag: 'Vul links de grenzen <i>v</i><sub>0</sub> en <i>v</i> in, en rechts 0 en <i>t</i>. Wat krijg je?', opties: ['−1/<i>v</i> + 1/<i>v</i><sub>0</sub> = −<i>kt</i>/<i>m</i>', '−1/<i>v</i> − 1/<i>v</i><sub>0</sub> = −<i>kt</i>/<i>m</i>', '−1/<i>v</i> + <i>v</i><sub>0</sub> = −<i>kt</i>/<i>m</i>'], hints: ['Boven min onder: −1/<i>v</i> − (−1/<i>v</i><sub>0</sub>)'], uitw: 'Min een negatief getal wordt plus.' },
          { soort: 'formule', vraag: 'Schrijf dit om naar 1/<i>v</i>.', links: '1/<i>v</i> =', antw: '1/v0+k*t/m', vars: { v0: { b: [1, 5], s: ['v', '0'], ook: ['v₀', 'vo'] }, k: { b: [1, 5] }, m: { b: [1, 5] }, t: { b: [.3, 3] } }, fout: [['1/v0-k*t/m', 'Controleer de tekens. Vermenigvuldig alles met −1.']], hints: ['Haal 1/<i>v</i><sub>0</sub> naar rechts en vermenigvuldig alles met −1.'], uitw: '1/<i>v</i> = 1/<i>v</i><sub>0</sub> + <i>kt</i>/<i>m</i>. Draai nu beide kanten om. Je mag 1/(…) typen met de hele som tussen haakjes.' }],
          nog: { soort: 'formule', vraag: 'Los op: d<i>y</i>/d<i>t</i> = −<i>b</i>·<i>y</i>², met <i>y</i> = 2 op <i>t</i> = 0.', links: '<i>y</i>(<i>t</i>) =', antw: '2/(1+2*b*t)', vars: { b: { b: [1, 4] }, t: { b: [.2, 3] } }, fout: [['1/2+b*t', 'Dit is 1/<i>y</i>. Draai het nog om.'], ['2/(1+b*t)', 'Controleer: 1/<i>y</i> = ½ + <i>bt</i>.']], hints: ['1/<i>y</i> = ½ + <i>bt</i>'], uitw: '1/<i>y</i> = ½ + <i>bt</i>, dus <i>y</i> = 1/(½ + <i>bt</i>) = <b>$2/(1+2*b*t)$</b>' } },
        { zie: 'scheiden', nog: { soort: 'getal', vraag: 'Voor de schaatser van 70 kg is <i>k</i> = 0,28 kg/m. Na hoeveel seconde gaat hij van 12 naar 6,0 m/s?', links: '<i>t</i> =', antw: 70 / .28 / 12, eh: 's', hints: ['<i>kv</i><sub>0</sub><i>t</i>/<i>m</i> = 1'], uitw: '<i>t</i> = 70/(0,28·12) = <b>21 s</b>' } },
        { zie: 'scheiden', nog: { soort: 'getal', vraag: 'En hoelang duurt het bij die schaatser daarna van 6,0 naar 3,0 m/s?', links: '<i>t</i> =', antw: 70 / .28 / 6, eh: 's', fout: [[70 / .28 / 12, 'De tweede halvering duurt langer.']], hints: ['Begin opnieuw met <i>v</i><sub>0</sub> = 6,0 m/s.'], uitw: '70/(0,28·6,0) = <b>42 s</b>' } },
        {}] },
    'dv-tunnel': {
      lessen: ['dvl-7'], uitleg: ['sincos', 'ketting', 'dvtrilling'],
      natkort: `<p>Voor deze opgave heb je twee dingen nodig die misschien nieuw voor je zijn:</p><ul><li><b>Gravitatiewet.</b> Twee massa's trekken elkaar aan. Hoe zwaarder, hoe sterker, en hoe verder uit elkaar, hoe zwakker: <i>F</i> = $G*M*m/r^2$. Hierin is <i>G</i> = 6,674·10⁻¹¹ N m² kg⁻² een vast getal en <i>r</i> de afstand tussen de middelpunten. Aan het aardoppervlak komt hier gewoon <i>m</i>·9,81 uit.</li><li><b>Inhoud van een bol</b> is evenredig met <i>r</i>³. Een bol met een 2 keer zo kleine straal heeft een 8 keer zo kleine inhoud, en bij gelijke dichtheid ook een 8 keer zo kleine massa.</li></ul>`,
      stappen: [
        { klein: [
          { soort: 'formule', vraag: 'Hoeveel massa zit er binnen de bol met straal <i>r</i>? De hele aarde heeft massa <i>M</i> en straal <i>R</i>.', links: '<i>M</i><sub>binnen</sub> =', antw: 'M*(r/R)^3', vars: { M: { b: [1, 9] }, r: { b: [1, 4] }, R: { b: [5, 9] } }, fout: [['M*r/R', 'De inhoud van een bol hangt af van de <b>derde macht</b> van de straal.'], ['M*(r/R)^2', 'Dit geldt voor een oppervlakte. Het gaat hier om de inhoud.'], ['M*(R/r)^3', 'Binnen de kleine bol zit minder massa dan in de hele aarde.']], hints: ['De straal is <i>r</i>/<i>R</i> keer zo groot. De inhoud dus (<i>r</i>/<i>R</i>)³ keer.'], uitw: '<i>M</i>·(<i>r</i>/<i>R</i>)³. Vul deze massa in de gravitatiewet in, en vereenvoudig.' }],
          nog: { soort: 'getal', vraag: 'Je bent halverwege het middelpunt: <i>r</i> = ½<i>R</i>. Hoeveel procent van de kracht aan het oppervlak voel je daar?', links: '', antw: 50, eh: '%', fout: [[25, 'De kracht is evenredig met <i>r</i>, niet met <i>r</i>².'], [400, 'Dit zou zo zijn als alle massa in het middelpunt zat.'], [12.5, 'Dit is de massa binnen de bol. Je bent ook dichter bij het middelpunt.']], hints: ['De kracht is evenredig met <i>r</i>.'], uitw: '<i>F</i> is evenredig met <i>r</i>, dus <b>50%</b>.' } },
        { zie: 'dvtrilling', klein: [
          { soort: 'formule', vraag: 'Differentieer <i>r</i>(<i>t</i>) = <i>R</i>·cos(<i>ωt</i>) één keer. Typ voor <i>ω</i> gewoon w, of gebruik de knop.', links: '<i>r</i>′(<i>t</i>) =', antw: '-R*ω*sin(ω*t)', fn: ['sin', 'cos'], vars: { R: { b: [1, 5] }, ω: { b: [1, 3], ook: ['w', 'omega'] }, t: { b: [.1, 1] } }, fout: [['R*ω*sin(ω*t)', 'cos wordt <b>min</b> sin.'], ['-R*sin(ω*t)', 'De factor <i>ω</i> moet er nog voor.']], hints: ['cos(<i>ωt</i>) → −<i>ω</i>·sin(<i>ωt</i>)'], uitw: '$-R*ω*sin(ω*t)$' },
          { soort: 'formule', vraag: 'Differentieer nog een keer.', links: '<i>r</i>″(<i>t</i>) =', antw: '-R*ω^2*cos(ω*t)', fn: ['sin', 'cos'], vars: { R: { b: [1, 5] }, ω: { b: [1, 3], ook: ['w', 'omega'] }, t: { b: [.1, 1] } }, fout: [['R*ω^2*cos(ω*t)', 'Er blijft één min staan: die van de eerste keer.'], ['-R*ω*cos(ω*t)', 'Er komt nog een factor <i>ω</i> bij.']], hints: ['sin(<i>ωt</i>) → <i>ω</i>·cos(<i>ωt</i>)'], uitw: 'Dit is −<i>ω</i>² keer <i>r</i>(<i>t</i>) zelf. Vergelijk dat met <i>r</i>″ = −(<i>GM</i>/<i>R</i>³)·<i>r</i>.' }],
          nog: { soort: 'formule', vraag: 'Voor een slinger met lengte <i>L</i> geldt <i>u</i>″ = −(<i>g</i>/<i>L</i>)·<i>u</i>. Geef de formule voor <i>ω</i>.', links: '<i>ω</i> =', antw: 'sqrt(g/L)', fn: ['√'], vars: { g: { b: [2, 12] }, L: { b: [1, 5] } }, fout: [['g/L', 'Dit is <i>ω</i>². Neem de wortel.'], ['sqrt(L/g)', 'De breuk staat ondersteboven.']], hints: ['<i>ω</i>² = <i>g</i>/<i>L</i>'], uitw: '<b>$sqrt(g/L)$</b>' } },
        { zie: 'dvtrilling', nog: { soort: 'getal', vraag: 'Hoeveel minuten duurt een val dwars door de maan? <i>M</i> = 7,35·10²² kg en <i>R</i> = 1,738·10⁶ m.', links: '<i>t</i> =', antw: Math.PI * Math.sqrt(1.738e6 ** 3 / (6.674e-11 * 7.35e22)) / 60, eh: 'min', fout: [[2 * Math.PI * Math.sqrt(1.738e6 ** 3 / (6.674e-11 * 7.35e22)) / 60, 'Dit is heen én terug.']], hints: ['<i>t</i> = π/<i>ω</i>'], uitw: '<i>ω</i> = √(<i>GM</i>/<i>R</i>³) = 9,67·10⁻⁴ rad/s en <i>t</i> = π/<i>ω</i> = 3,25·10³ s = <b>54 min</b>' } },
        { zie: 'sincos', nog: { soort: 'getal', vraag: 'Bereken ook je snelheid in het middelpunt van de maan.', links: '<i>v</i> =', antw: Math.sqrt(6.674e-11 * 7.35e22 / 1.738e6) / 1000, eh: 'km/s', hints: ['<i>v</i><sub>max</sub> = <i>ωR</i>'], uitw: '9,67·10⁻⁴·1,738·10⁶ = 1,7·10³ m/s = <b>1,7 km/s</b>' } },
        { zie: 'dvtrilling' }] },
  };
  window.LES.koppel(th, hulp);
})();
