// Denkwerk – thema Differentiaalvergelijkingen. Opbouw van een opgave: zie denkwerk/HANDLEIDING.md
// $…$ = formule, {{a|b}} = integraalteken met grenzen. Id's nooit hernoemen: daar hangt de voortgang aan.
(window.DENKWERK = window.DENKWERK || []).push({
  id: 'differentiaalvergelijking',
  titel: 'Differentiaal&shy;vergelijkingen',
  tekst: 'Je weet niet hoe iets beweegt, maar wel hoe het verandert. Daaruit volgt de hele toekomst.',
  inleiding: `<p>In een gewone vergelijking zoek je een getal. In een <b>differentiaalvergelijking</b> zoek je een <b>functie</b>, en je weet alleen iets over zijn afgeleide. Bijna elke natuurwet heeft deze vorm:</p>
    <ul>
      <li>verval: hoe meer kernen, hoe sneller het gaat: <i>N</i>′ = −<i>λN</i></li>
      <li>vallen met wrijving: <i>m</i>·<i>v</i>′ = <i>mg</i> − <i>kv</i></li>
      <li>trillen: <i>m</i>·<i>u</i>″ = −<i>Cu</i></li>
    </ul>
    <p>De aanpak is steeds gelijk: vergelijking opstellen, kijken waar de verandering nul is, een oplossing zoeken en die controleren door invullen. Een computermodel doet hetzelfde in kleine stapjes.</p>
    <p>De streepjes laten zien welke kant een drankje op gaat in een kamer van 20 °C. Kies een begintemperatuur en de grafiek volgt de streepjes.</p>`,
  proef: 'richtingsveld',
  opgaven: [
    {
      id: 'dv-thee', titel: 'De perfecte kop thee',
      uitleg: ['dvwat', 'dvexp', 'evenwicht', 'ln'],
      wis: 'differentiaalvergelijking van de eerste orde', nat: 'Stoffen en materialen (vwo 4 H6)',
      intro: `<p>Hete thee koelt snel af en lauwe thee langzaam. Newton bedacht hier een eenvoudige regel voor: de temperatuur daalt evenredig met het <b>verschil</b> met de omgeving. In een kamer met temperatuur <i>T</i><sub>k</sub> geldt</p>
        <p class="form"><i>T</i>′(<i>t</i>) = −<i>k</i>·(<i>T</i>(<i>t</i>) − <i>T</i><sub>k</sub>)</p>
        <p>Hoe groter <i>k</i>, hoe slechter de beker isoleert.</p>`,
      fig: { x: [0, 60], y: [0, 100], xl: 't (min)', yl: 'T (°C)', f: t => 20 + 70 * Math.exp(-.048 * t) },
      vraag: 'Wanneer is je thee op drinktemperatuur, en wanneer moet de melk erin?',
      vars: { T0: { b: [6, 9], s: ['T', '0'], ook: ['T₀', 'To'] }, Tk: { b: [1, 5], s: ['T', 'k'], ook: ['TK'] }, k: { b: [.5, 2] }, t: { b: [.1, 2] } },
      stappen: [
        { soort: 'getal', vraag: 'Je schenkt thee van 90 °C in een glas. De kamer is 20 °C en <i>k</i> = 0,048 min⁻¹. Bereken hoeveel graden per minuut de thee in het begin daalt.', links: '', antw: 3.36, eh: '°C/min',
          fout: [[4.32, 'Je hebt met 90 °C gerekend. Het gaat om het verschil met de kamer.']],
          hints: ['Vul in: <i>T</i> − <i>T</i><sub>k</sub> = 90 − 20.'],
          uitw: '<i>T</i>′(0) = −0,048·(90 − 20) = −3,4, dus een daling van <b>3,4 °C per minuut</b>. Je kent de functie <i>T</i>(<i>t</i>) nog niet, maar de helling in het beginpunt weet je al.' },
        { soort: 'formule', vraag: 'Noem het verschil met de kamer <i>D</i> = <i>T</i> − <i>T</i><sub>k</sub>. Omdat <i>T</i><sub>k</sub> constant is, geldt <i>D</i>′ = −<i>k</i>·<i>D</i>. De beginwaarde van <i>T</i> is <i>T</i><sub>0</sub>. Geef de formule voor <i>T</i>(<i>t</i>).', links: '<i>T</i>(<i>t</i>) =', antw: 'Tk+(T0-Tk)*e^(-k*t)', fn: ['e^'],
          fout: [['(T0-Tk)*e^(-k*t)', 'Dit is <i>D</i>(<i>t</i>). Tel de kamertemperatuur er weer bij op.'], ['T0*e^(-k*t)', 'Zo zou de thee afkoelen tot 0 °C. Het <b>verschil</b> met de kamer neemt exponentieel af.'], ['Tk+T0*e^(-k*t)', 'Controleer je formule op <i>t</i> = 0. Dan moet er <i>T</i><sub>0</sub> uitkomen.'], ['Tk+(T0-Tk)*e^(k*t)', 'Let op het teken in de exponent: het verschil wordt kleiner.']],
          hints: ['Welke functie heeft een afgeleide die −<i>k</i> keer zichzelf is?', '<i>D</i>(<i>t</i>) = <i>D</i><sub>0</sub>·e<sup>−<i>kt</i></sup> met <i>D</i><sub>0</sub> = <i>T</i><sub>0</sub> − <i>T</i><sub>k</sub>.'],
          uitw: '<i>D</i>(<i>t</i>) = $(T0-Tk)*e^(-k*t)$, dus <i>T</i>(<i>t</i>) = $Tk+(T0-Tk)*e^(-k*t)$.<br>Controle: op <i>t</i> = 0 staat er <i>T</i><sub>0</sub>, en na lange tijd blijft <i>T</i><sub>k</sub> over.' },
        { soort: 'getal', vraag: 'In een thermosbeker is thee van 90 °C na 30 minuten nog 81 °C. De kamer is 20 °C. Bereken <i>k</i> van deze beker.', links: '<i>k</i> =', antw: Math.log(70 / 61) / 30, eh: 'min⁻¹',
          fout: [[Math.log(90 / 81) / 30, 'Reken met het verschil met de kamer: van 70 naar 61.'], [Math.log(70 / 61), 'Deel nog door de tijd.'], [9 / 30, 'Dit is de gemiddelde daling per minuut.']],
          hints: ['Het verschil met de kamer gaat van 70 naar 61 °C.', '61 = 70·e<sup>−30<i>k</i></sup>. Neem links en rechts de ln.'],
          uitw: '61/70 = e<sup>−30<i>k</i></sup>, dus <i>k</i> = ln(70/61)/30 = <b>4,6·10⁻³ min⁻¹</b>. Dat is ongeveer 10 keer zo klein als bij het glas.' },
        { soort: 'getal', vraag: 'Thee van 60 °C kun je prettig drinken. Bereken hoelang je bij de thermosbeker moet wachten vanaf het inschenken.', links: '<i>t</i> =', antw: Math.log(70 / 40) / (Math.log(70 / 61) / 30), eh: 'min',
          fout: [[100, 'Je hebt gerekend alsof de temperatuur gelijkmatig daalt. De daling wordt steeds langzamer.'], [Math.log(90 / 60) / (Math.log(70 / 61) / 30), 'Reken met het verschil met de kamer: van 70 naar 40.'], [Math.log(70 / 40) / .048, 'Dit geldt voor het glas. Gebruik de <i>k</i> van de thermosbeker.']],
          hints: ['Bij 60 °C is het verschil met de kamer 40 °C.', '<i>t</i> = ln(70/40)/<i>k</i>'],
          uitw: '40 = 70·e<sup>−<i>kt</i></sup>, dus <i>t</i> = ln(70/40)/4,59·10⁻³ = <b>1,2·10² min</b>, ruim twee uur. In het gewone glas duurt het nog geen 12 minuten.' },
        { soort: 'keuze', vraag: 'Je hebt net hete thee ingeschonken, maar je drinkt hem pas over 10 minuten. Er moet nog een scheutje koude melk in. Wanneer doe je dat, als je de thee dan zo <b>warm</b> mogelijk wilt hebben?',
          opties: ['Meteen, want daarna koelt de thee langzamer af.', 'Pas na 10 minuten, want dan blijft de thee langer heet.', 'Het maakt niet uit, want er gaat evenveel melk in.', 'Na 5 minuten, precies in het midden.'],
          hints: ['Wat doet de melk met het verschil tussen de thee en de kamer? Wat betekent dat voor <i>T</i>′?'],
          uitw: 'Met de melk erin is het verschil met de kamer kleiner, en dus verliest de thee per minuut minder warmte. Er is ook nog eens meer vloeistof om af te koelen. Doe je de melk er pas later bij, dan heeft de thee al die tijd harder warmte verloren.' }
      ]
    },
    {
      id: 'dv-mist', titel: 'Waarom mist blijft hangen',
      uitleg: ['dvwat', 'evenwicht', 'dvexp', 'ln'],
      wis: 'eindwaarde bepalen, differentiaalvergelijking met een constante term', nat: 'Kracht en beweging (vwo 4 H3)',
      intro: `<p>Mist bestaat uit druppeltjes water, en water valt naar beneden. Toch lijkt mist stil te hangen. Op zo'n klein druppeltje werken de zwaartekracht en een luchtweerstand die evenredig is met de snelheid: <i>F</i><sub>w</sub> = <i>kv</i>. De tweede wet van Newton geeft dan</p>
        <p class="form"><i>m</i>·<i>v</i>′(<i>t</i>) = <i>mg</i> − <i>k</i>·<i>v</i>(<i>t</i>)</p>
        <p>Het druppeltje begint in rust.</p>`,
      fig: { x: [0, 5], y: [0, 1.15], xl: 't', yl: 'v', kaal: true, f: t => 1 - Math.exp(-t), lijn: [[0, 1, 5, 1]] },
      vraag: 'Hoe snel valt een mistdruppel, en hoelang duurt het voordat hij die snelheid heeft?',
      vars: { m: { b: [1, 5] }, g: { b: [2, 12] }, k: { b: [1, 5] }, t: { b: [.1, 2] } },
      stappen: [
        { soort: 'formule', vraag: 'Na een tijdje verandert de snelheid niet meer. Geef een formule voor die eindsnelheid. Je hoeft de vergelijking daarvoor niet op te lossen.', links: '<i>v</i><sub>eind</sub> =', antw: 'm*g/k', vars: { m: { b: [1, 5] }, g: { b: [2, 12] }, k: { b: [1, 5] } },
          fout: [['k/(m*g)', 'De breuk staat ondersteboven.'], ['g/k', 'Je bent de massa vergeten.'], ['m*g', 'Dit is de zwaartekracht. Deel nog door <i>k</i>.']],
          hints: ['Verandert de snelheid niet meer, wat is <i>v</i>′ dan?', 'Los op: 0 = <i>mg</i> − <i>kv</i>.'],
          uitw: 'Bij constante snelheid is <i>v</i>′ = 0, dus <i>mg</i> = <i>kv</i> en <i>v</i><sub>eind</sub> = $m*g/k$. Dit is de eerste wet van Newton: de krachten zijn in evenwicht.' },
        { soort: 'formule', vraag: 'Kijk nu naar het verschil met de eindsnelheid: <i>D</i> = <i>v</i><sub>eind</sub> − <i>v</i>. Daarvoor geldt <i>D</i>′ = −(<i>k</i>/<i>m</i>)·<i>D</i>. Geef de formule voor <i>v</i>(<i>t</i>).', links: '<i>v</i>(<i>t</i>) =', antw: 'm*g/k*(1-e^(-k*t/m))', fn: ['e^'],
          fout: [['m*g/k*e^(-k*t/m)', 'Dit is <i>D</i>(<i>t</i>). Trek het af van de eindsnelheid.'], ['m*g/k*(1-e^(-k*t))', 'De factor in de exponent is −<i>k</i>/<i>m</i>.'], ['g*t', 'Dit geldt voor een vrije val, zonder luchtweerstand.'], ['1-e^(-k*t/m)', 'Je mist de eindsnelheid als factor.']],
          hints: ['Op <i>t</i> = 0 is <i>v</i> = 0. Hoe groot is <i>D</i> dan?', '<i>D</i>(<i>t</i>) = (<i>mg</i>/<i>k</i>)·e<sup>−<i>kt</i>/<i>m</i></sup> en <i>v</i> = <i>v</i><sub>eind</sub> − <i>D</i>.'],
          uitw: '<i>D</i>(0) = <i>mg</i>/<i>k</i>, dus <i>D</i>(<i>t</i>) = $m*g/k*e^(-k*t/m)$ en <i>v</i>(<i>t</i>) = $m*g/k*(1-e^(-k*t/m))$.<br>Controle: in het begin is de versnelling <i>v</i>′(0) = <i>g</i>, precies zoals bij een vrije val.' },
        { soort: 'getal', vraag: 'Een mistdruppel met een straal van 10 μm heeft een massa van 4,2·10⁻¹² kg. Voor deze druppel is <i>k</i> = 3,4·10⁻⁹ kg/s. Bereken de eindsnelheid.', links: '<i>v</i><sub>eind</sub> =', antw: 4.2e-12 * 9.81 / 3.4e-9 * 100, eh: 'cm/s',
          fout: [[4.2e-12 * 9.81 / 3.4e-9, 'Dit is de snelheid in m/s. Geef hem in cm/s.']],
          hints: ['Vul je formule in met <i>g</i> = 9,81 m/s².'],
          uitw: '<i>v</i><sub>eind</sub> = 4,2·10⁻¹²·9,81/3,4·10⁻⁹ = 0,012 m/s = <b>1,2 cm/s</b>. Het zuchtje wind dat je niet eens voelt, is al sterker. Daarom lijkt mist te zweven.' },
        { soort: 'getal', vraag: 'Bereken na hoeveel milliseconde de druppel 99% van zijn eindsnelheid heeft.', links: '<i>t</i> =', antw: 4.2e-12 / 3.4e-9 * Math.log(100) * 1000, eh: 'ms',
          fout: [[4.2e-12 / 3.4e-9 * 1000, 'Dit is <i>m</i>/<i>k</i>. Dan heeft de druppel 63% van zijn eindsnelheid.'], [4.2e-12 / 3.4e-9 * Math.log(100), 'Dit is de tijd in seconde. Geef hem in ms.'], [-4.2e-12 / 3.4e-9 * Math.log(.99) * 1000, 'Dit is het moment waarop de druppel pas 1% van zijn eindsnelheid heeft.']],
          hints: ['Bij 99% is 1 − e<sup>−<i>kt</i>/<i>m</i></sup> = 0,99, dus e<sup>−<i>kt</i>/<i>m</i></sup> = 0,01.', '<i>t</i> = (<i>m</i>/<i>k</i>)·ln 100'],
          uitw: '<i>t</i> = (4,2·10⁻¹²/3,4·10⁻⁹)·ln 100 = 1,24·10⁻³·4,61 = 5,7·10⁻³ s = <b>5,7 ms</b>. Een mistdruppel is dus altijd op eindsnelheid. Het versnellen mag je vergeten.' },
        { soort: 'keuze', vraag: 'Bij kleine druppels is <i>k</i> evenredig met de straal. Een motregendruppel heeft een 10 keer zo grote straal. Wat voorspelt het model voor zijn eindsnelheid?',
          opties: ['Die is 100 keer zo groot.', 'Die is 10 keer zo groot.', 'Die is 1000 keer zo groot.', 'Die is gelijk, want alles valt even snel.'],
          hints: ['Hoeveel keer zo groot wordt de massa als de straal 10 keer zo groot wordt? En <i>k</i>?'],
          uitw: 'De massa hangt af van <i>r</i>³ en wordt 1000 keer zo groot, <i>k</i> wordt 10 keer zo groot. Dus <i>v</i><sub>eind</sub> = <i>mg</i>/<i>k</i> wordt 100 keer zo groot: ruim 1 m/s. In het echt is het iets minder, want bij grotere druppels is de weerstand niet meer evenredig met <i>v</i>.' }
      ]
    },
    {
      id: 'dv-cyclotron', titel: 'Isotopen op bestelling',
      uitleg: ['dvwat', 'evenwicht', 'dvexp', 'log'],
      wis: 'differentiaalvergelijking opstellen, eindwaarde', nat: 'Radioactiviteit (vwo 4 H5) en medische beeldvorming (vwo 5 H12)',
      intro: `<p>Voor een PET-scan is fluor-18 nodig. Een ziekenhuis maakt dat zelf met een cyclotron. Elke seconde komen er <i>P</i> nieuwe kernen bij. Maar zodra ze er zijn, beginnen ze ook te vervallen: per seconde vervallen er <i>λN</i> kernen, met <i>λ</i> = ln 2/<i>t</i><sub>½</sub>.</p>
        <p>In het begin zijn er geen kernen fluor-18. De halveringstijd is 110 minuten.</p>`,
      vraag: 'Hoelang moet het cyclotron draaien, en heeft langer doorgaan nog zin?',
      vars: { P: { b: [6, 9] }, λ: { b: [1, 3], ook: ['lambda', 'labda'] }, N: { b: [.3, 1.5] } },
      stappen: [
        { soort: 'formule', vraag: 'Stel de differentiaalvergelijking op. Geef een formule voor <i>N</i>′(<i>t</i>), uitgedrukt in <i>P</i>, <i>λ</i> en <i>N</i>.', links: '<i>N</i>′(<i>t</i>) =', antw: 'P-λ*N',
          fout: [['P+λ*N', 'De kernen die vervallen gaan er <b>af</b>.'], ['-λ*N', 'Je bent vergeten dat er steeds kernen bij komen.'], ['λ*N-P', 'Je hebt de tekens omgedraaid: wat erbij komt is positief.'], ['P-λ', 'Er vervallen er meer als er meer kernen zijn.']],
          hints: ['Verandering = wat erbij komt − wat eraf gaat.'],
          uitw: '<i>N</i>′(<i>t</i>) = $P-λ*N$. Vergelijk dit met de vallende mistdruppel: <i>v</i>′ = <i>g</i> − (<i>k</i>/<i>m</i>)·<i>v</i>. Precies dezelfde vergelijking, met andere letters.' },
        { soort: 'formule', vraag: 'Na lange tijd verandert het aantal kernen niet meer. Geef een formule voor het aantal kernen <i>N</i><sub>max</sub> dat er dan is.', links: '<i>N</i><sub>max</sub> =', antw: 'P/λ', vars: { P: { b: [1, 9] }, λ: { b: [1, 5], ook: ['lambda', 'labda'] } },
          fout: [['λ/P', 'De breuk staat ondersteboven.'], ['P*λ', 'Los op: <i>P</i> − <i>λN</i> = 0.']],
          hints: ['Dan is <i>N</i>′ = 0.'],
          uitw: '0 = <i>P</i> − <i>λN</i>, dus <i>N</i><sub>max</sub> = $P/λ$. Er vervallen er dan evenveel als er bij komen.<br>De volledige oplossing lijkt op die van de mistdruppel: <i>N</i>(<i>t</i>) = (<i>P</i>/<i>λ</i>)·(1 − e<sup>−<i>λt</i></sup>).',
          na: { x: [0, 5], y: [0, 1.15], xl: 't', yl: 'N', kaal: true, f: t => 1 - Math.pow(.5, t), lijn: [[0, 1, 5, 1]] } },
        { soort: 'getal', vraag: 'Het cyclotron draait 2,0 uur. Bereken hoeveel procent van <i>N</i><sub>max</sub> er dan is.', links: '', antw: 100 * (1 - 2 ** (-120 / 110)), eh: '%',
          fout: [[100 * 2 ** (-120 / 110), 'Dit is het deel dat nog aan <i>N</i><sub>max</sub> ontbreekt.'], [100 * (1 - 2 ** (-2 / 110)), 'Reken de tijd en de halveringstijd in dezelfde eenheid.']],
          hints: ['<i>N</i>/<i>N</i><sub>max</sub> = 1 − e<sup>−<i>λt</i></sup>, en e<sup>−<i>λt</i></sup> is hetzelfde als (½)<sup><i>t</i>/<i>t</i>½</sup>.', '<i>t</i>/<i>t</i><sub>½</sub> = 120/110'],
          uitw: '1 − (½)<sup>120/110</sup> = 1 − 0,47 = <b>53%</b>. Elke halveringstijd wordt het gat met <i>N</i><sub>max</sub> twee keer zo klein.' },
        { soort: 'getal', vraag: 'Bereken hoeveel uur het cyclotron moet draaien om 90% van <i>N</i><sub>max</sub> te halen.', links: '<i>t</i> =', antw: 110 * Math.log2(10) / 60, eh: 'uur',
          fout: [[110 * Math.log2(10), 'Dit is de tijd in minuten. Geef hem in uur.'], [110 * Math.log2(1 / .9) / 60, 'Dit hoort bij 10%. Bij 90% ontbreekt er nog een deel van 0,10.']],
          hints: ['Bij 90% is (½)<sup><i>t</i>/<i>t</i>½</sup> = 0,10.', '<i>t</i> = <i>t</i><sub>½</sub>·ln(10)/ln 2'],
          uitw: '<i>t</i> = 110·ln(10)/ln 2 = 365 min = <b>6,1 uur</b>' },
        { soort: 'keuze', vraag: 'Een ziekenhuis laat het cyclotron 10 uur draaien in plaats van 5 uur. Hoeveel fluor-18 levert dat extra op?',
          opties: ['Ongeveer 15% meer.', 'Twee keer zoveel.', 'Ongeveer 50% meer.', 'Niets extra: na 5 uur is het maximum precies bereikt.'],
          hints: ['Bereken voor allebei de tijden welk deel van <i>N</i><sub>max</sub> er is.'],
          uitw: 'Na 5 uur is er 85% van <i>N</i><sub>max</sub> en na 10 uur 98%. Dat is een factor 1,15. Langer dan een paar halveringstijden bestralen kost dus veel stroom en levert bijna niets op.' }
      ]
    },
    {
      id: 'dv-lucht', titel: 'IJle lucht',
      uitleg: ['opstellen', 'dvwat', 'dvexp', 'ln'],
      wis: 'zelf een differentiaalvergelijking opstellen', nat: 'Krachten en druk',
      intro: `<p>Luchtdruk ontstaat door het gewicht van alle lucht boven je. Ga je omhoog, dan is er minder lucht boven je en daalt de druk. Maar lucht met een lagere druk is ook ijler en dus lichter. Bij constante temperatuur is de dichtheid evenredig met de druk: <i>ρ</i> = <i>c</i>·<i>p</i>.</p>
        <p>Bekijk een dun laagje lucht met oppervlakte <i>A</i> en dikte d<i>h</i>. De druk eronder is iets groter dan de druk erboven, omdat de onderkant ook het laagje zelf moet dragen.</p>`,
      laagje: true,
      vraag: 'Hoe hoog moet je klimmen voordat de luchtdruk is gehalveerd?',
      vars: { c: { b: [.2, 1] }, g: { b: [1, 3] }, p0: { b: [1, 9], s: ['p', '0'], ook: ['p₀', 'po'] }, h: { b: [.1, 2] } },
      stappen: [
        { soort: 'formule', vraag: 'Het laagje heeft massa <i>ρ</i>·<i>A</i>·d<i>h</i>. Stel de differentiaalvergelijking op: geef d<i>p</i>/d<i>h</i>, uitgedrukt in <i>c</i>, <i>g</i> en <i>p</i>.', links: 'd<i>p</i>/d<i>h</i> =', antw: '-c*g*p', vars: { c: { b: [1, 5] }, g: { b: [2, 12] }, p: { b: [1, 9] } },
          fout: [['c*g*p', 'Let op het teken: de druk wordt kleiner als je hoger komt.'], ['-c*g', 'De dichtheid is <i>c</i>·<i>p</i>, dus er hoort nog een <i>p</i> bij.'], ['-g*p', 'Je bent de <i>c</i> uit <i>ρ</i> = <i>cp</i> vergeten.']],
          hints: ['De extra druk onder het laagje is het gewicht van het laagje gedeeld door <i>A</i>.', 'Gewicht/<i>A</i> = <i>ρ</i>·<i>g</i>·d<i>h</i>. Vul in: <i>ρ</i> = <i>cp</i>.'],
          uitw: 'd<i>p</i> = −<i>ρg</i> d<i>h</i> en <i>ρ</i> = <i>cp</i>, dus d<i>p</i>/d<i>h</i> = $-c*g*p$. De druk daalt sneller waar de druk groter is. Dat ken je van radioactief verval, maar nu met de hoogte in plaats van de tijd.' },
        { soort: 'formule', vraag: 'Op zeeniveau is de druk <i>p</i><sub>0</sub>. Geef de formule voor <i>p</i>(<i>h</i>).', links: '<i>p</i>(<i>h</i>) =', antw: 'p0*e^(-c*g*h)', fn: ['e^'],
          fout: [['p0-c*g*p0*h', 'Zo daalt de druk gelijkmatig. Maar hoe hoger je komt, hoe langzamer de druk daalt.'], ['p0*e^(c*g*h)', 'De druk moet kleiner worden met de hoogte.'], ['e^(-c*g*h)', 'Controleer je formule op <i>h</i> = 0. Dan moet er <i>p</i><sub>0</sub> uitkomen.']],
          hints: ['Welke functie heeft een afgeleide die −<i>cg</i> keer zichzelf is?'],
          uitw: '<i>p</i>(<i>h</i>) = $p0*e^(-c*g*h)$. Controleer door te differentiëren: <i>p</i>′(<i>h</i>) = −<i>cg</i>·<i>p</i>(<i>h</i>). Klopt.' },
        { soort: 'getal', vraag: 'Op zeeniveau is de druk 1,013·10⁵ Pa en de dichtheid van lucht 1,20 kg/m³. Bereken op welke hoogte de druk is gehalveerd.', links: '<i>h</i> =', antw: Math.LN2 * 1.013e5 / 1.2 / 9.81 / 1000, eh: 'km',
          fout: [[1.013e5 / 1.2 / 9.81 / 1000, 'Je bent de factor ln 2 vergeten. Op deze hoogte is nog 37% over.'], [1.013e5 / 1.2 / 9.81 / 2000, 'Je hebt gerekend alsof de druk gelijkmatig daalt.'], [Math.LN2 * 1.013e5 / 1.2 / 9.81, 'Dit is de hoogte in meter. Geef hem in km.']],
          hints: ['Bereken eerst <i>c</i> = <i>ρ</i>/<i>p</i> met de waarden op zeeniveau.', 'Los op: e<sup>−<i>cgh</i></sup> = ½, dus <i>h</i> = ln 2/(<i>cg</i>).'],
          uitw: '<i>c</i> = 1,20/1,013·10⁵ = 1,18·10⁻⁵ s²/m². <i>h</i> = ln 2/(1,18·10⁻⁵·9,81) = 5,96·10³ m = <b>6,0 km</b>. Lucht heeft dus een halveringshoogte, zoals straling een halveringsdikte heeft.' },
        { soort: 'getal', vraag: 'De Mount Everest is 8,85 km hoog. Bereken hoeveel procent van de druk op zeeniveau er volgens dit model op de top over is.', links: '', antw: 100 * Math.exp(-1.2 / 1.013e5 * 9.81 * 8850), eh: '%',
          fout: [[100 * (1 - Math.exp(-1.2 / 1.013e5 * 9.81 * 8850)), 'Dit is hoeveel de druk is gedaald.']],
          hints: ['Bereken e<sup>−<i>cgh</i></sup> met <i>h</i> in meter, of (½) tot de macht 8,85/5,96.'],
          uitw: '(½)<sup>8,85/5,96</sup> = 0,36, dus <b>36%</b>. Een klimmer krijgt op de top bij elke ademteug maar ongeveer een derde van de zuurstof binnen.' },
        { soort: 'keuze', vraag: 'In het echt is de druk op de top van de Everest iets <b>lager</b>: ongeveer 33% van die op zeeniveau. Wat is de beste verklaring?',
          opties: ['Hogerop is het kouder. Koude lucht is dichter, dus daalt de druk sneller.', 'Hogerop is de zwaartekracht veel kleiner, dus weegt de lucht bijna niets.', 'Op de top waait het hard. De wind blaast de lucht en dus de druk weg.', 'De top van de berg duwt de lucht opzij.'],
          hints: ['Welke aanname staat er in de inleiding bij <i>ρ</i> = <i>c</i>·<i>p</i>?'],
          uitw: 'Het model neemt aan dat de temperatuur overal gelijk is. In het echt is het op 9 km hoogte ongeveer −40 °C. Koude lucht heeft bij dezelfde druk een grotere dichtheid, dus <i>c</i> is daar groter. De zwaartekracht is op die hoogte maar 0,3% kleiner.' }
      ]
    },
    {
      id: 'dv-schaatser', titel: 'De schaatser die uitglijdt',
      uitleg: ['dvwat', 'scheiden', 'primmachten'],
      wis: 'scheiden van variabelen', nat: 'Kracht en beweging (vwo 4 H3)',
      intro: `<p>Een schaatser stopt met rijden en laat zich uitglijden. Bij hoge snelheid is de luchtweerstand het belangrijkst, en die is evenredig met het <b>kwadraat</b> van de snelheid. De wrijving met het ijs verwaarlozen we:</p>
        <p class="form"><i>m</i>·<i>v</i>′(<i>t</i>) = −<i>k</i>·<i>v</i>²</p>
        <p>Een e-macht werkt nu niet, want er staat <i>v</i>² in plaats van <i>v</i>. Je hebt een nieuwe truc nodig: scheiden van variabelen.</p>`,
      vraag: 'Hoe neemt de snelheid af als de weerstand kwadratisch is?',
      vars: { v0: { b: [1, 5], s: ['v', '0'], ook: ['v₀', 'vo'] }, k: { b: [1, 5] }, m: { b: [1, 5] }, t: { b: [.3, 3] } },
      extra: { v: {} },
      stappen: [
        { soort: 'getal', vraag: 'De schaatser heeft een massa van 80 kg, een beginsnelheid van 10 m/s en <i>k</i> = 0,30 kg/m. Bereken hoe groot de vertraging in het begin is.', links: '', antw: .375, eh: 'm/s²',
          fout: [[.0375, 'Je hebt de snelheid niet gekwadrateerd.'], [30, 'Dit is de kracht in newton. Deel nog door de massa.']],
          hints: ['Vul de differentiaalvergelijking in met <i>v</i> = 10 m/s.'],
          uitw: '<i>v</i>′(0) = −0,30·10²/80 = −0,375, dus een vertraging van <b>0,38 m/s²</b>. Bij 5 m/s is dat nog maar een kwart.' },
        { soort: 'formule', vraag: 'Schrijf de vergelijking als d<i>v</i>/<i>v</i>² = −(<i>k</i>/<i>m</i>) d<i>t</i>. Links staat nu alleen <i>v</i> en rechts alleen <i>t</i>. Integreer beide kanten, van <i>v</i><sub>0</sub> tot <i>v</i> en van 0 tot <i>t</i>. Geef de formule voor <i>v</i>(<i>t</i>).', links: '<i>v</i>(<i>t</i>) =', antw: 'v0/(1+k*v0*t/m)',
          fout: [['1/v0+k*t/m', 'Dit is 1/<i>v</i>. Draai het nog om.'], ['v0+m/(k*t)', 'De omgekeerde van een som is niet de som van de omgekeerden.'], ['v0*e^(-k*t/m)', 'Dit hoort bij een kracht die evenredig is met <i>v</i>. Hier staat <i>v</i>².'], ['v0-k*v0^2*t/m', 'Zo blijft de vertraging constant. Maar die wordt steeds kleiner.'], ['v0/(1-k*v0*t/m)', 'Let op de tekens: de snelheid moet kleiner worden.'], ['v0/(1+k*t/m)', 'Vermenigvuldig teller én noemer met <i>v</i><sub>0</sub>.']],
          hints: ['De primitieve van 1/<i>v</i>² is −1/<i>v</i>.', 'Je krijgt $-1/v+1/v0$ = −(<i>k</i>/<i>m</i>)·<i>t</i>. Schrijf dit om naar 1/<i>v</i> en draai dan beide kanten om.'],
          uitw: '$-1/v+1/v0$ = −<i>kt</i>/<i>m</i>, dus 1/<i>v</i> = $1/v0+k*t/m$. Omdraaien geeft <i>v</i>(<i>t</i>) = $v0/(1+k*v0*t/m)$.<br>Controleer dit gerust door te differentiëren.' },
        { soort: 'getal', vraag: 'Bereken na hoeveel seconde de snelheid van de schaatser is gehalveerd: van 10 naar 5,0 m/s.', links: '<i>t</i> =', antw: 80 / 3, eh: 's',
          fout: [[5 / .375, 'Je hebt met een constante vertraging gerekend. Die wordt steeds kleiner.'], [Math.LN2 * 80 / 3, 'De ln 2 hoort bij een e-macht. Gebruik de formule die je net hebt afgeleid.']],
          hints: ['Wanneer is de noemer gelijk aan 2?', '<i>kv</i><sub>0</sub><i>t</i>/<i>m</i> = 1'],
          uitw: '<i>t</i> = <i>m</i>/(<i>kv</i><sub>0</sub>) = 80/(0,30·10) = <b>27 s</b>' },
        { soort: 'getal', vraag: 'Bereken hoelang het daarna duurt voordat de snelheid <b>nog eens</b> halveert: van 5,0 naar 2,5 m/s.', links: '<i>t</i> =', antw: 160 / 3, eh: 's',
          fout: [[80 / 3, 'Bij een e-macht zou de tweede halvering even lang duren. Hier niet.'], [80, 'Dit is de tijd vanaf het begin. Trek de eerste halvering eraf.']],
          hints: ['Begin opnieuw te tellen met 5,0 m/s als beginsnelheid.'],
          uitw: '<i>t</i> = <i>m</i>/(<i>kv</i><sub>0</sub>) = 80/(0,30·5,0) = <b>53 s</b>. De halveringstijd verdubbelt elke keer. Dat is het verschil met exponentieel verval.',
          na: { x: [0, 100], y: [0, 11], xl: 't (s)', yl: 'v (m/s)', f: t => 10 / (1 + .0375 * t), punten: [[80 / 3, 5], [80, 2.5]] } },
        { soort: 'keuze', vraag: 'Een kano met een weerstandskracht <i>kv</i> drijft een eindige afstand uit, ook al wordt zijn snelheid nooit precies nul. Hoe zit dat bij deze schaatser? Bedenk: de afstand is {{0|<i>t</i>}} <i>v</i> d<i>t</i> = (<i>m</i>/<i>k</i>)·ln(1 + <i>kv</i><sub>0</sub><i>t</i>/<i>m</i>).',
          opties: ['Volgens dit model glijdt hij oneindig ver door.', 'Ook de schaatser komt niet verder dan een vaste afstand.', 'De schaatser staat na 80 s stil.', 'De schaatser gaat na een tijd achteruit.'],
          hints: ['Wat gebeurt er met ln <i>x</i> als <i>x</i> steeds groter wordt?'],
          uitw: 'De ln groeit steeds langzamer, maar stopt nooit. Bij lage snelheid is <i>v</i>² zo klein dat er bijna geen weerstand meer is. In het echt neemt de wrijving met het ijs het dan over, en die is ongeveer constant. Daarom komt de schaatser toch tot stilstand.' }
      ]
    },
    {
      id: 'dv-tunnel', titel: 'Een tunnel dwars door de aarde',
      uitleg: ['dvwat', 'dvtrilling', 'sincos', 'ketting'],
      wis: 'differentiaalvergelijking van de tweede orde', nat: 'Trillingen (vwo 4 H4) en gravitatie (vwo 6 H13)',
      intro: `<p>Stel: je graaft een tunnel van Nederland dwars door het middelpunt van de aarde naar de andere kant. Je laat je erin vallen. Wat gebeurt er?</p>
        <p>Neem aan dat de aarde overal dezelfde dichtheid heeft en dat er geen lucht in de tunnel zit. Newton bewees dat op afstand <i>r</i> van het middelpunt alleen de massa <b>binnen</b> een bol met straal <i>r</i> aan je trekt. De aarde heeft massa <i>M</i> en straal <i>R</i>.</p>`,
      aarde: true,
      vraag: 'Hoelang duurt een val door de hele aarde?',
      vars: { G: { b: [1, 5] }, M: { b: [1, 9] }, m: { b: [1, 9] }, r: { b: [1, 4] }, R: { b: [5, 9] } },
      stappen: [
        { soort: 'formule', vraag: 'Geef een formule voor de grootte van de gravitatiekracht op een massa <i>m</i> in de tunnel, op afstand <i>r</i> van het middelpunt.', links: '<i>F</i> =', antw: 'G*M*m*r/R^3',
          fout: [['G*M*m/r^2', 'Alleen de massa binnen de bol met straal <i>r</i> trekt aan je, niet de hele <i>M</i>.'], ['G*M*m/R^2', 'Dit is de kracht aan het oppervlak.'], ['G*M*m*r/R^2', 'Controleer je formule aan het oppervlak: met <i>r</i> = <i>R</i> moet er <i>GMm</i>/<i>R</i>² komen.'], ['G*M*m/(r*R)', 'De massa binnen de bol hangt af van het volume, dus van <i>r</i>³.']],
          hints: ['De massa binnen de bol is <i>M</i>·(<i>r</i>/<i>R</i>)³, want het volume hangt af van de derde macht.', 'Vul die massa in de gravitatiewet in en streep <i>r</i>² weg.'],
          uitw: '<i>F</i> = <i>G</i>·<i>M</i>(<i>r</i>/<i>R</i>)³·<i>m</i>/<i>r</i>² = $G*M*m*r/R^3$. De kracht is evenredig met <i>r</i> en wijst altijd naar het midden. Dat is precies de kracht van een veer!' },
        { soort: 'formule', vraag: 'Newton geeft nu de differentiaalvergelijking <i>r</i>″(<i>t</i>) = −(<i>GM</i>/<i>R</i>³)·<i>r</i>(<i>t</i>). Probeer als oplossing <i>r</i>(<i>t</i>) = <i>R</i>·cos(<i>ωt</i>). Voor welke <i>ω</i> klopt dat?', links: '<i>ω</i> =', antw: 'sqrt(G*M/R^3)', fn: ['√'], vars: { G: { b: [1, 5] }, M: { b: [1, 9] }, R: { b: [1, 5] } },
          fout: [['G*M/R^3', 'Dit is <i>ω</i>². Neem nog de wortel.'], ['sqrt(R^3/(G*M))', 'De breuk staat ondersteboven.']],
          hints: ['Differentieer <i>R</i>·cos(<i>ωt</i>) twee keer. Elke keer komt er een factor <i>ω</i> bij.', '<i>r</i>″ = −<i>ω</i>²·<i>r</i>. Vergelijk dat met de differentiaalvergelijking.'],
          uitw: '<i>r</i>″(<i>t</i>) = −<i>ω</i>²·<i>R</i>·cos(<i>ωt</i>) = −<i>ω</i>²·<i>r</i>(<i>t</i>). Dat klopt als <i>ω</i>² = <i>GM</i>/<i>R</i>³, dus <i>ω</i> = $sqrt(G*M/R^3)$.<br>Je beweegt dus als een massa aan een veer: een harmonische trilling met <i>T</i> = 2π/<i>ω</i> en amplitude <i>R</i>.' },
        { soort: 'getal', vraag: 'Bereken hoeveel minuten je erover doet om aan de andere kant te komen. Zoek de gegevens op in BiNaS.', links: '<i>t</i> =', antw: Math.PI / Math.sqrt(6.674e-11 * 5.972e24 / 6.371e6 ** 3) / 60, eh: 'min',
          fout: [[2 * Math.PI / Math.sqrt(6.674e-11 * 5.972e24 / 6.371e6 ** 3) / 60, 'Dit is de trillingstijd. Dan ben je alweer terug in Nederland.'], [Math.PI / 2 / Math.sqrt(6.674e-11 * 5.972e24 / 6.371e6 ** 3) / 60, 'Dit is de tijd tot het middelpunt.'], [Math.PI / Math.sqrt(6.674e-11 * 5.972e24 / 6.371e6 ** 3), 'Dit is de tijd in seconde. Geef hem in minuten.'], [2 * Math.sqrt(2 * 6.371e6 / 9.81) / 60, 'Je hebt met een constante valversnelling gerekend. In de tunnel wordt de kracht steeds kleiner.']],
          hints: ['Van de ene naar de andere kant is een halve trillingstijd: <i>t</i> = π/<i>ω</i>.', '<i>G</i> = 6,674·10⁻¹¹ N m² kg⁻², <i>M</i> = 5,972·10²⁴ kg en <i>R</i> = 6,371·10⁶ m'],
          uitw: '<i>ω</i> = √(6,674·10⁻¹¹·5,972·10²⁴/(6,371·10⁶)³) = 1,24·10⁻³ rad/s<br><i>t</i> = π/<i>ω</i> = 2,53·10³ s = <b>42 minuten</b>. Zonder brandstof naar de andere kant van de wereld.' },
        { soort: 'getal', vraag: 'Bereken je snelheid op het moment dat je door het middelpunt van de aarde vliegt.', links: '<i>v</i> =', antw: Math.sqrt(6.674e-11 * 5.972e24 / 6.371e6) / 1000, eh: 'km/s',
          fout: [[Math.sqrt(6.674e-11 * 5.972e24 / 6.371e6), 'Dit is de snelheid in m/s. Geef hem in km/s.'], [Math.sqrt(2 * 6.674e-11 * 5.972e24 / 6.371e6) / 1000, 'Dit is de ontsnappingssnelheid. In de tunnel wordt de kracht naar het midden toe juist kleiner.']],
          hints: ['In de evenwichtsstand is de snelheid maximaal. Differentieer <i>r</i>(<i>t</i>) = <i>R</i>·cos(<i>ωt</i>).', '<i>v</i><sub>max</sub> = <i>ωR</i>'],
          uitw: '<i>v</i><sub>max</sub> = <i>ωR</i> = 1,24·10⁻³·6,371·10⁶ = 7,9·10³ m/s = <b>7,9 km/s</b>. Dat is precies de snelheid van een satelliet die vlak boven het aardoppervlak rondcirkelt. Hij doet ook even lang over een half rondje als jij over de tunnel.' },
        { soort: 'keuze', vraag: 'Je graaft een kortere, rechte tunnel van Amsterdam naar New York, die niet door het middelpunt gaat. Een trein glijdt er zonder wrijving en zonder motor doorheen. Hoelang duurt de reis?',
          opties: ['Ook 42 minuten.', 'Korter, want de tunnel is korter.', 'Langer, want de trein versnelt minder.', 'Hij komt niet aan, want de tunnel gaat niet door het middelpunt.'],
          hints: ['De kracht <b>langs</b> de tunnel is evenredig met de afstand tot het midden van de tunnel, met dezelfde factor <i>GMm</i>/<i>R</i>³.', 'Hangt de trillingstijd van een harmonische trilling af van de amplitude?'],
          uitw: 'Langs de tunnel geldt dezelfde differentiaalvergelijking, alleen is de amplitude kleiner. En de trillingstijd hangt niet af van de amplitude, net als bij een veer. Elke rechte tunnel tussen twee plaatsen op aarde duurt 42 minuten.' }
      ]
    }
  ]
});
