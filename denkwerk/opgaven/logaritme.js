// Denkwerk – thema Logaritmes. Opbouw van een opgave: zie denkwerk/HANDLEIDING.md
// $…$ = formule. Id's nooit hernoemen: daar hangt de voortgang aan.
(window.DENKWERK = window.DENKWERK || []).push({
  id: 'logaritme',
  titel: 'Logaritmes',
  tekst: 'Een onbekende uit de exponent halen, en getallen vergelijken die miljarden keren verschillen.',
  inleiding: `<p>Een logaritme beantwoordt één vraag: <b>tot welke macht?</b> Omdat 10³ = 1000, is log 1000 = 3. In de natuurkunde heb je hem om drie redenen nodig:</p>
    <ul>
      <li>De onbekende staat in een exponent, zoals de tijd bij radioactief verval.</li>
      <li>Getallen lopen zo ver uiteen dat je ze niet in één diagram krijgt.</li>
      <li>Je wilt van een kromme een rechte lijn maken, om een verband te vinden.</li>
    </ul>
    <p>Schuif over de schaal. Elke stap van 1 maakt de lengte 10 keer zo groot. Zo past alles, van een proton tot het heelal, op één lijn.</p>`,
  proef: 'machtenvantien',
  opgaven: [
    {
      id: 'log-mammoet', titel: 'De mammoet',
      uitleg: ['log', 'ln'],
      wis: 'exponentiële vergelijking oplossen', nat: 'Radioactiviteit (vwo 4 H5)',
      intro: `<p>In alles wat leeft zit een beetje radioactief koolstof-14. Na de dood komt er niets meer bij en neemt het aantal kernen af:</p>
        <p class="form"><i>N</i>(<i>t</i>) = $N0*(1/2)^(t/th)$</p>
        <p>De halveringstijd van koolstof-14 is 5730 jaar. Meet je hoeveel er nog over is, dan weet je hoe oud een vondst is. Maar dan moet je <i>t</i> wel uit de exponent krijgen.</p>`,
      fig: { x: [0, 5], y: [0, 1.1], xl: 't', yl: 'N', kaal: true, f: t => Math.pow(.5, t) },
      vraag: 'Hoe oud is een mammoetbot, en tot welke leeftijd kun je deze meting vertrouwen?',
      vars: { N0: { b: [6, 9], s: ['N', '0'], ook: ['N₀', 'No'] }, N: { b: [1, 5] }, th: { b: [1, 4], s: ['t', '½'], ook: ['t½', 't1/2', 't(1/2)'] } },
      stappen: [
        { soort: 'formule', vraag: 'Schrijf de formule om, zodat je de ouderdom <i>t</i> kunt uitrekenen uit <i>N</i>, <i>N</i><sub>0</sub> en <i>t</i><sub>½</sub>.', links: '<i>t</i> =', antw: 'th*ln(N0/N)/ln(2)', fn: ['ln', 'log'],
          fout: [['th*ln(N/N0)/ln(2)', 'De grootte klopt, maar dit is negatief: <i>N</i> is kleiner dan <i>N</i><sub>0</sub>. Let op: ln(½) = −ln 2.'], ['th*ln(N0/N)', 'Je mist nog de deling door ln 2.'], ['ln(N0/N)/ln(2)', 'Dit is het <b>aantal</b> halveringstijden.'], ['ln(N0/N)/(th*ln(2))', 'Vermenigvuldig met <i>t</i><sub>½</sub> in plaats van erdoor te delen.']],
          hints: ['Deel eerst links en rechts door <i>N</i><sub>0</sub>. Dan staat de macht alleen.', 'Neem links en rechts de logaritme. De exponent mag je dan naar voren halen: ln(<i>g</i><sup><i>p</i></sup>) = <i>p</i>·ln <i>g</i>.'],
          uitw: '$N/N0 $ = $(1/2)^(t/th)$, dus $ln(N/N0)$ = (<i>t</i>/<i>t</i><sub>½</sub>)·ln(½) = −(<i>t</i>/<i>t</i><sub>½</sub>)·ln 2.<br>Omschrijven geeft <i>t</i> = $th*ln(N0/N)/ln(2)$. Met log in plaats van ln komt er precies hetzelfde uit.' },
        { soort: 'getal', vraag: 'In een mammoetbot is nog 23% van de koolstof-14 over. Bereken de ouderdom.', links: '<i>t</i> =', antw: 5730 * Math.log2(1 / .23), eh: 'jaar',
          fout: [[5730 * Math.log2(1 / .77), 'Er is nog 23% <b>over</b>. Jij hebt gerekend met 23% vervallen.'], [5730 * Math.log(1 / .23), 'Je bent de deling door ln 2 vergeten.'], [Math.log2(1 / .23), 'Dit is het aantal halveringstijden.']],
          hints: ['<i>N</i><sub>0</sub>/<i>N</i> = 1/0,23', 'Schat eerst: na 2 halveringstijden is er nog 25% over.'],
          uitw: '<i>t</i> = 5730·ln(1/0,23)/ln 2 = 5730·2,12 = <b>1,2·10⁴ jaar</b>. Dat past: na 2 halveringstijden (11 460 jaar) is er nog 25% over.' },
        { soort: 'getal', vraag: 'Een laboratorium kan nog net 0,20% van de oorspronkelijke hoeveelheid meten. Bereken de hoogste ouderdom die het lab kan vaststellen.', links: '<i>t</i> =', antw: 5730 * Math.log2(500), eh: 'jaar',
          fout: [[5730 * Math.log2(5), 'Dit hoort bij 20%. Bedenk dat 0,20% gelijk is aan 0,0020.']],
          hints: ['0,20% = 0,0020, dus <i>N</i><sub>0</sub>/<i>N</i> = 500.'],
          uitw: '<i>t</i> = 5730·ln(500)/ln 2 = 5730·8,97 = <b>5,1·10⁴ jaar</b>' },
        { soort: 'getal', vraag: 'Een bot is in werkelijkheid 50 000 jaar oud. Door slordig werk komt 1,0% van de koolstof in het monster van een levende plant. Bereken welke ouderdom het lab vindt.', links: '<i>t</i> =', antw: 5730 * Math.log2(1 / (.01 + .99 * 2 ** (-50000 / 5730))), eh: 'jaar',
          fout: [[49500, 'Eén procent verontreiniging geeft niet één procent fout. Bereken eerst hoeveel koolstof-14 er in het echte bot nog over is.'], [5730 * Math.log2(100), 'Je hebt alleen de verontreiniging geteld. Het bot zelf bevat ook nog wat koolstof-14.']],
          hints: ['Bereken eerst welk deel van de koolstof-14 er na 50 000 jaar nog is: (½)<sup>50 000/5730</sup>.', 'In het monster is het gemeten deel 0,010·1 + 0,990·(deel dat over is). Vul dat in als <i>N</i>/<i>N</i><sub>0</sub>.'],
          uitw: 'Na 50 000 jaar is er (½)<sup>8,73</sup> = 0,00236 over. Met de verontreiniging meet het lab 0,010 + 0,990·0,00236 = 0,0123.<br><i>t</i> = 5730·ln(1/0,0123)/ln 2 = <b>3,6·10⁴ jaar</b>. Eén procent verse koolstof maakt het bot dus bijna 14 000 jaar te jong.' },
        { soort: 'keuze', vraag: 'De laatste dinosauriërs stierven 66 miljoen jaar geleden uit. Kun je met een veel gevoeliger meetapparaat hun botten dateren met koolstof-14?',
          opties: ['Nee, want er is geen enkele koolstof-14-kern meer over.', 'Ja, want het aantal kernen wordt volgens de formule nooit precies nul.', 'Ja, maar dan moet je een heel groot bot nemen.', 'Nee, want dinosauriërs hadden geen koolstof in hun lichaam.'],
          hints: ['Hoeveel halveringstijden zijn er voorbij? Hoeveel keer halveren kan er voordat je bij één kern bent?'],
          uitw: '66 miljoen jaar is ruim 11 000 halveringstijden. Een bot bevat hooguit zo\'n 10¹⁵ kernen koolstof-14, en na 50 keer halveren is daar nog één van over. De formule kent geen losse kernen, de natuur wel. Voor dinosauriërs gebruik je stoffen met een veel langere halveringstijd.' }
      ]
    },
    {
      id: 'log-geluid', titel: 'Hoeveel lawaai maakt een koor?',
      uitleg: ['log', 'logschaal'],
      wis: 'rekenregels voor log', nat: 'Trillingen en golven (vwo 4 H4)',
      intro: `<p>Je oor kan geluiden horen die 10¹³ keer in intensiteit verschillen. Daarom gebruiken we een logaritmische schaal. Voor het geluidsniveau <i>L</i> in decibel geldt</p>
        <p class="form"><i>L</i> = $10*log(I/I0)$</p>
        <p>Hierin is <i>I</i> de intensiteit in W/m² en <i>I</i><sub>0</sub> = 1,0·10⁻¹² W/m² het zachtste geluid dat je kunt horen. De intensiteiten van twee geluidsbronnen mag je optellen, de decibellen niet.</p>`,
      vraag: 'Hoeveel harder klinkt een koor dan één zanger, en hoe ver moet je weglopen om je oren te sparen?',
      vars: { I0: { b: [1, 3], s: ['I', '0'], ook: ['I₀', 'Io'] }, L: { b: [2, 30] } },
      extra: { I: {}, I1: { s: ['I', '1'] }, I2: { s: ['I', '2'] } },
      stappen: [
        { soort: 'formule', vraag: 'Schrijf de formule om, zodat je de intensiteit <i>I</i> kunt uitrekenen als je <i>L</i> weet.', links: '<i>I</i> =', antw: 'I0*10^(L/10)',
          fout: [['10^(L/10)', 'Dit is de verhouding <i>I</i>/<i>I</i><sub>0</sub>.'], ['I0*10^L', 'Deel eerst door de 10 die vóór de log staat.'], ['I0*e^(L/10)', 'Bij log hoort het grondtal 10, niet e.'], ['I0*L/10', 'Het omgekeerde van een logaritme is een macht van 10.']],
          hints: ['Deel links en rechts door 10, dan staat de log alleen.', 'Uit log <i>x</i> = <i>p</i> volgt <i>x</i> = 10<sup><i>p</i></sup>.'],
          uitw: '<i>L</i>/10 = $log(I/I0)$, dus $I/I0$ = $10^(L/10)$ en <i>I</i> = $I0*10^(L/10)$' },
        { soort: 'getal', vraag: 'Eén zanger geeft op jouw plek 70 dB. Bereken het geluidsniveau van een koor van 40 zangers die allemaal even hard zingen.', links: '<i>L</i> =', antw: 70 + 10 * Math.log10(40), eh: 'dB',
          fout: [[2800, 'Decibellen mag je niet optellen. De <b>intensiteiten</b> wel.'], [10 * Math.log10(40), 'Dit is hoeveel dB erbij komt.'], [70 + 10 * Math.log(40), 'Je hebt ln gebruikt. In de formule staat log, met grondtal 10.']],
          hints: ['De intensiteit wordt 40 keer zo groot. Vul 40<i>I</i> in.', 'log(40·<i>I</i>/<i>I</i><sub>0</sub>) = log 40 + log(<i>I</i>/<i>I</i><sub>0</sub>)'],
          uitw: '<i>L</i> = 10·log(40·<i>I</i>/<i>I</i><sub>0</sub>) = 10·log 40 + 10·log(<i>I</i>/<i>I</i><sub>0</sub>) = 16 + 70 = <b>86 dB</b>. Keer 40 bij de intensiteit is plus 16 bij de decibellen.' },
        { soort: 'formule', vraag: 'Bij een kleine geluidsbron is de intensiteit omgekeerd evenredig met <i>r</i>². Je loopt van afstand <i>r</i><sub>1</sub> naar een grotere afstand <i>r</i><sub>2</sub>. Geef een formule voor het aantal dB dat het geluidsniveau <b>daalt</b>.', links: 'daling =', antw: '20*log(r2/r1)', fn: ['log'],
          vars: { r1: { b: [1, 4], s: ['r', '1'], ook: ['r₁'] }, r2: { b: [5, 9], s: ['r', '2'], ook: ['r₂'] } },
          fout: [['10*log(r2/r1)', 'De intensiteit hangt af van <i>r</i> in het kwadraat.'], ['20*log(r1/r2)', 'Dit is negatief. Er wordt gevraagd hoeveel dB het niveau daalt.'], ['20*ln(r2/r1)', 'In de formule voor <i>L</i> staat log, met grondtal 10.']],
          hints: ['Trek de twee geluidsniveaus van elkaar af: log <i>a</i> − log <i>b</i> = log(<i>a</i>/<i>b</i>).', '$10*log(I1/I2)$ met <i>I</i><sub>1</sub>/<i>I</i><sub>2</sub> = (<i>r</i><sub>2</sub>/<i>r</i><sub>1</sub>)². Het kwadraat mag naar voren.'],
          uitw: '<i>L</i><sub>1</sub> − <i>L</i><sub>2</sub> = 10·log(<i>I</i><sub>1</sub>/<i>I</i><sub>2</sub>) = 10·log((<i>r</i><sub>2</sub>/<i>r</i><sub>1</sub>)²) = $20*log(r2/r1)$.<br>Twee keer zo ver weg geeft altijd 20·log 2 = 6 dB minder, waar je ook begint.' },
        { soort: 'getal', vraag: 'Bij een festival is het geluidsniveau 110 dB op 2,0 m van een kleine luidspreker. Bereken op welke afstand het nog 80 dB is. Verwaarloos echo\'s.', links: '<i>r</i> =', antw: 2 * 10 ** 1.5, eh: 'm',
          fout: [[2000, 'Je hebt 10·log gebruikt. Door het kwadraat wordt het 20·log.'], [10 ** 1.5, 'Dit is hoeveel keer zo ver weg je moet staan.']],
          hints: ['De daling is 30 dB. Vul je formule in.', 'log(<i>r</i><sub>2</sub>/<i>r</i><sub>1</sub>) = 30/20 = 1,5'],
          uitw: '30 = 20·log(<i>r</i><sub>2</sub>/2,0), dus <i>r</i><sub>2</sub> = 2,0·10<sup>1,5</sup> = <b>63 m</b>. Oordoppen die 20 dB dempen, helpen net zo goed als 10 keer zo ver weg gaan staan.' },
        { soort: 'keuze', vraag: 'Een zaag maakt 95 dB. Je zet er een radio van 75 dB naast. Hoeveel dB meet je samen?',
          opties: ['Iets meer dan 95 dB: de radio merk je bijna niet.', '170 dB: je telt de twee geluidsniveaus bij elkaar op.', '98 dB: er komt altijd 3 dB bij.', '85 dB: het gemiddelde van de twee.'],
          hints: ['Hoeveel keer zo klein is de intensiteit van de radio?'],
          uitw: '20 dB verschil betekent een factor 100 in intensiteit. Samen is dat 1,01 keer de zaag, en 10·log 1,01 = 0,04 dB. Je meet dus 95,04 dB. Alleen bij twee <b>even harde</b> bronnen komt er 3 dB bij.' }
      ]
    },
    {
      id: 'log-schort', titel: 'Van kromme naar rechte lijn',
      uitleg: ['ln', 'rechte'],
      wis: 'rekenregels voor ln, een kromme rechttrekken', nat: 'Radioactiviteit (vwo 4 H5) en medische beeldvorming (vwo 5 H12)',
      intro: `<p>Gammastraling gaat door een plaat lood. Hoe dikker de plaat, hoe minder straling erdoorheen komt:</p>
        <p class="form"><i>I</i>(<i>d</i>) = $I0*(1/2)^(d/dh)$</p>
        <p>Hierin is <i>d</i><sub>½</sub> de halveringsdikte. Uit een kromme grafiek is <i>d</i><sub>½</sub> lastig nauwkeurig af te lezen. Daarom zetten natuurkundigen niet <i>I</i>, maar ln <i>I</i> uit tegen <i>d</i>. In het diagram zie je de metingen. De rechte lijn gaat door (0; 8,00) en (30; 4,80).</p>`,
      fig: { x: [0, 35], y: [0, 9], xl: 'd (mm)', yl: 'ln I', f: d => 8 - .1066667 * d, punten: [[0, 8.03], [5, 7.44], [10, 6.96], [15, 6.37], [20, 5.88], [25, 5.31], [30, 4.82]] },
      vraag: 'Hoe haal je de halveringsdikte uit een rechte lijn, en hoe dik moet een loden wand zijn?',
      vars: { I0: { b: [6, 9], s: ['I', '0'], ook: ['I₀', 'Io'] }, I: { b: [1, 5] }, dh: { b: [1, 4], s: ['d', '½'], ook: ['d½', 'd1/2', 'd(1/2)'] } },
      extra: { d: {} },
      stappen: [
        { soort: 'formule', vraag: 'Neem van beide kanten van de formule de ln. Je krijgt een rechte lijn: ln <i>I</i> = ln <i>I</i><sub>0</sub> + helling·<i>d</i>. Geef de formule voor de helling.', links: 'helling =', antw: '-ln(2)/dh', fn: ['ln'],
          vars: { dh: { b: [1, 4], s: ['d', '½'], ook: ['d½', 'd1/2', 'd(1/2)'] } },
          fout: [['ln(2)/dh', 'De grootte klopt, maar de lijn daalt.'], ['-1/dh', 'Je bent ln(½) vergeten.'], ['-dh/ln(2)', 'De breuk staat ondersteboven.'], ['1/(2*dh)', 'De ln van een macht: haal de exponent naar voren, dan blijft ln(½) staan.']],
          hints: ['ln(<i>a</i>·<i>b</i>) = ln <i>a</i> + ln <i>b</i>', 'ln((½)<sup><i>p</i></sup>) = <i>p</i>·ln(½) = −<i>p</i>·ln 2. Wat is hier <i>p</i>?'],
          uitw: 'ln <i>I</i> = ln <i>I</i><sub>0</sub> + (<i>d</i>/<i>d</i><sub>½</sub>)·ln(½) = ln <i>I</i><sub>0</sub> − (ln 2/<i>d</i><sub>½</sub>)·<i>d</i>. De helling is dus $-ln(2)/dh$.' },
        { soort: 'getal', vraag: 'Bepaal met de rechte lijn de halveringsdikte.', links: '<i>d</i><sub>½</sub> =', antw: Math.LN2 * 30 / 3.2, eh: 'mm',
          fout: [[30 / 3.2, 'Je bent de factor ln 2 vergeten.'], [3.2 / 30, 'Dit is de helling van de lijn.'], [15, 'Dit is de helft van 30 mm. Gebruik de helling van de lijn.']],
          hints: ['De helling is (4,80 − 8,00)/30.', '<i>d</i><sub>½</sub> = −ln 2/helling'],
          uitw: 'helling = −3,20/30 = −0,107 mm⁻¹, dus <i>d</i><sub>½</sub> = 0,693/0,107 = <b>6,5 mm</b>. Je gebruikt alle meetpunten tegelijk, en dat is veel nauwkeuriger dan één punt aflezen.' },
        { soort: 'formule', vraag: 'Geef een formule voor de dikte <i>d</i> die nodig is om de intensiteit van <i>I</i><sub>0</sub> naar <i>I</i> te brengen.', links: '<i>d</i> =', antw: 'dh*ln(I0/I)/ln(2)', fn: ['ln', 'log'],
          fout: [['dh*ln(I/I0)/ln(2)', 'Dit is negatief, want <i>I</i> is kleiner dan <i>I</i><sub>0</sub>.'], ['dh*ln(I0/I)', 'Je mist nog de deling door ln 2.']],
          hints: ['Begin bij ln <i>I</i> = ln <i>I</i><sub>0</sub> − (ln 2/<i>d</i><sub>½</sub>)·<i>d</i>.', 'ln <i>I</i><sub>0</sub> − ln <i>I</i> = ln(<i>I</i><sub>0</sub>/<i>I</i>)'],
          uitw: '(ln 2/<i>d</i><sub>½</sub>)·<i>d</i> = ln <i>I</i><sub>0</sub> − ln <i>I</i> = $ln(I0/I)$, dus <i>d</i> = $dh*ln(I0/I)/ln(2)$' },
        { soort: 'getal', vraag: 'Een loden wand mag maar 0,10% van deze straling doorlaten. Bereken hoe dik de wand minstens moet zijn. Reken met <i>d</i><sub>½</sub> = 6,5 mm.', links: '<i>d</i> =', antw: 6.5 * Math.log2(1000), eh: 'mm',
          fout: [[6.5 * Math.log2(10), 'Dit hoort bij 10%. Bedenk dat 0,10% gelijk is aan 0,0010.'], [Math.log2(1000), 'Dit is het aantal halveringsdiktes.']],
          hints: ['<i>I</i><sub>0</sub>/<i>I</i> = 1000'],
          uitw: '<i>d</i> = 6,5·ln(1000)/ln 2 = 6,5·9,97 = <b>65 mm</b>. Handig om te onthouden: 10 keer halveren is ongeveer delen door 1000.' },
        { soort: 'keuze', vraag: 'Bij heel dikke platen liggen de meetpunten niet meer op de rechte lijn, maar erboven. De punten vormen daar een horizontale lijn. Wat is de beste verklaring?',
          opties: ['De teller meet altijd nog de achtergrondstraling.', 'Lood houdt de straling bij grote dikte minder goed tegen.', 'De halveringsdikte wordt kleiner als de plaat dikker is.', 'De ln van een klein getal is altijd gelijk aan nul.'],
          hints: ['Wat meet de teller als je de bron helemaal weghaalt?'],
          uitw: 'Achtergrondstraling is er altijd. Als er bijna niets meer door het lood komt, blijft die over. Daarom meet je eerst zonder bron en trek je die waarde van alle metingen af, <b>voordat</b> je de ln neemt.' }
      ]
    },
    {
      id: 'log-stm', titel: 'Atomen aftasten met stroom',
      uitleg: ['ln', 'exp', 'log'],
      wis: 'exponentiële vergelijking oplossen, rekenregels voor ln', nat: 'Quantummechanische modellen (vwo 6 H16)',
      intro: `<p>Een tunnelmicroscoop beweegt een heel scherpe naald vlak boven een metaal, zonder het aan te raken. Toch loopt er stroom: elektronen tunnelen door de spleet. Die stroom hangt extreem sterk af van de breedte <i>d</i> van de spleet:</p>
        <p class="form"><i>I</i>(<i>d</i>) = $I0*e^(-a*d)$</p>
        <p>Voor deze microscoop is <i>a</i> = 22 nm⁻¹. De diameter van een atoom is ongeveer 0,3 nm.</p>`,
      fig: { x: [0, 3], y: [0, 1.1], xl: 'd', yl: 'I', kaal: true, f: d => Math.exp(-1.5 * d) },
      vraag: 'Hoe kan een microscoop hoogteverschillen meten die veel kleiner zijn dan een atoom?',
      vars: { I0: { b: [6, 9], s: ['I', '0'], ook: ['I₀', 'Io'] }, I: { b: [1, 5] }, a: { b: [1, 5] } },
      extra: { d: {} },
      stappen: [
        { soort: 'formule', vraag: 'De microscoop meet <i>I</i> en rekent daarmee <i>d</i> uit. Geef de formule daarvoor.', links: '<i>d</i> =', antw: 'ln(I0/I)/a', fn: ['ln'],
          fout: [['ln(I/I0)/a', 'Dit is negatief. Let op het minteken in de exponent.'], ['a*ln(I0/I)', 'Deel door <i>a</i> in plaats van ermee te vermenigvuldigen.'], ['log(I0/I)/a', 'Bij een e-macht hoort ln, niet log.']],
          hints: ['Deel door <i>I</i><sub>0</sub> en neem links en rechts de ln.', 'ln(<i>I</i>/<i>I</i><sub>0</sub>) = −<i>ad</i>, en −ln(<i>I</i>/<i>I</i><sub>0</sub>) = ln(<i>I</i><sub>0</sub>/<i>I</i>).'],
          uitw: '$ln(I/I0)$ = −<i>ad</i>, dus <i>d</i> = $ln(I0/I)/a$' },
        { soort: 'getal', vraag: 'De naald schuift over een opstapje dat één laag atomen hoog is. De spleet wordt daardoor 0,20 nm smaller. Bereken hoeveel keer zo groot de stroom wordt.', links: '', antw: Math.exp(4.4), eh: 'keer',
          fout: [[4.4, 'Dit is de exponent. Bereken nu de e-macht.'], [Math.exp(-4.4), 'De spleet wordt smaller. Wordt de stroom dan groter of kleiner?']],
          hints: ['Deel de nieuwe stroom door de oude. De <i>I</i><sub>0</sub> valt weg.', 'De verhouding is e<sup><i>a</i>·Δ<i>d</i></sup> met Δ<i>d</i> = 0,20 nm.'],
          uitw: 'e<sup>22·0,20</sup> = e<sup>4,4</sup> = <b>81 keer</b>. Eén atoomlaag verschil maakt de stroom dus tachtig keer zo groot.' },
        { soort: 'getal', vraag: 'De microscoop kan een toename van de stroom van 2,0% nog net zien. Bereken welk hoogteverschil daarbij hoort.', links: 'Δ<i>d</i> =', antw: Math.log(1.02) / 22 * 1000, eh: 'pm',
          fout: [[Math.log(1.02) / 22, 'Dit is het antwoord in nm. Geef het in picometer.'], [Math.log(50) / 22 * 1000, 'De stroom wordt niet 2% van de oude stroom, maar 2% groter.'], [Math.log10(1.02) / 22 * 1000, 'Bij een e-macht hoort ln, niet log.']],
          hints: ['2,0% meer betekent: 1,020 keer zo groot.', 'Los op: e<sup>22·Δ<i>d</i></sup> = 1,020. Bedenk dat 1 nm = 1000 pm.'],
          uitw: 'Δ<i>d</i> = ln(1,020)/22 = 9,0·10⁻⁴ nm = <b>0,90 pm</b>. Dat is ongeveer 300 keer zo klein als een atoom. De exponentiële functie werkt hier als een vergrootglas.' },
        { soort: 'getal', vraag: 'De waarde van <i>a</i> zegt iets over het metaal: <i>a</i> = 4π√(2<i>m</i>Δ<i>E</i>)/<i>h</i>, met <i>m</i> de massa van een elektron en Δ<i>E</i> de energie die een elektron tekortkomt om over de drempel heen te gaan. Bereken Δ<i>E</i>.', links: 'Δ<i>E</i> =', antw: (22e9 * 6.62607e-34 / (4 * Math.PI)) ** 2 / (2 * 9.10938e-31) / 1.602177e-19, eh: 'eV',
          fout: [[(22e9 * 6.62607e-34 / (4 * Math.PI)) ** 2 / (2 * 9.10938e-31), 'Dit is de energie in joule. Reken om naar eV.'], [4 * (22e9 * 6.62607e-34 / (4 * Math.PI)) ** 2 / (2 * 9.10938e-31) / 1.602177e-19, 'Er staat 4π in de formule, geen 2π.']],
          hints: ['<i>a</i> = 22 nm⁻¹ = 2,2·10¹⁰ m⁻¹. Schrijf om: Δ<i>E</i> = (<i>ah</i>/4π)²/(2<i>m</i>).', '<i>h</i> = 6,626·10⁻³⁴ J s en <i>m</i> = 9,109·10⁻³¹ kg. Deel de uitkomst door 1,602·10⁻¹⁹.'],
          uitw: 'Δ<i>E</i> = (2,2·10¹⁰·6,626·10⁻³⁴/4π)²/(2·9,109·10⁻³¹) = 7,4·10⁻¹⁹ J = <b>4,6 eV</b>. Dat is een gewone waarde voor de uittree-energie van een metaal. Het is dezelfde energie die je kent van het foto-elektrisch effect.' },
        { soort: 'keuze', vraag: 'De naald is nooit perfect: naast het voorste atoom zitten er atomen die 0,2 nm verder naar achteren liggen. Waarom krijg je toch een scherp beeld?',
          opties: ['Bijna alle stroom loopt door het voorste atoom.', 'De atomen die verder weg liggen geleiden geen stroom.', 'De computer telt de atomen en deelt door het aantal.', 'De stroom hangt niet af van de vorm van de naald.'],
          hints: ['Kijk terug naar je antwoord bij het opstapje van 0,20 nm.'],
          uitw: 'Door een atoom dat 0,2 nm verder weg zit, loopt ongeveer 80 keer zo weinig stroom. Het voorste atoom doet dus bijna al het werk. Zo wordt een gewone, slordige naald vanzelf een naald van één atoom breed.' }
      ]
    },
    {
      id: 'log-kepler', titel: 'De wet van Kepler herontdekt',
      uitleg: ['log', 'rechte', 'machten'],
      wis: 'een machtsverband vinden met log-log', nat: 'Gravitatie (vwo 6 H13)',
      intro: `<p>Kepler zocht jarenlang naar het verband tussen de baanstraal <i>r</i> en de omlooptijd <i>T</i> van de planeten. In zijn tijd waren logaritmes net uitgevonden. Met die uitvinding vind jij het in een paar minuten.</p>
        <table style="margin:12px auto;border-collapse:collapse;text-align:right"><tr><th style="text-align:left;padding:2px 14px">Planeet</th><th style="padding:2px 14px"><i>r</i> (AE)</th><th style="padding:2px 14px"><i>T</i> (jaar)</th></tr>
        ${[['Venus', '0,723', '0,615'], ['Aarde', '1,000', '1,000'], ['Mars', '1,524', '1,881'], ['Jupiter', '5,203', '11,86'], ['Saturnus', '9,537', '29,45']].map(x => `<tr><td style="text-align:left;padding:2px 14px">${x[0]}</td><td style="padding:2px 14px">${x[1]}</td><td style="padding:2px 14px">${x[2]}</td></tr>`).join('')}</table>
        <p>1 AE is de afstand van de aarde tot de zon. Stel dat er een machtsverband is: <i>T</i> = $c*r^n$. Welke <i>n</i> hoort daarbij?</p>`,
      vraag: 'Hoe vind je uit een tabel met metingen een natuurwet?',
      vars: { c: { b: [1, 5] }, n: { b: [1, 4] }, r: { b: [2, 9] } },
      extra: { v: {} },
      stappen: [
        { soort: 'formule', vraag: 'Neem van beide kanten van <i>T</i> = <i>c</i>·<i>r</i><sup><i>n</i></sup> de log en werk zo ver mogelijk uit.', links: 'log <i>T</i> =', antw: 'log(c)+n*log(r)', fn: ['log'],
          fout: [['n*log(c*r)', 'De exponent hoort alleen bij <i>r</i>, niet bij <i>c</i>.'], ['log(c)*n*log(r)', 'De log van een product is de <b>som</b> van de logaritmes.'], ['n*log(r)', 'Je bent <i>c</i> vergeten.'], ['c+n*log(r)', 'Neem ook van <i>c</i> de log.'], ['log(c)+log(r)^n', 'De exponent mag je naar voren halen.']],
          hints: ['log(<i>a</i>·<i>b</i>) = log <i>a</i> + log <i>b</i>', 'log(<i>r</i><sup><i>n</i></sup>) = <i>n</i>·log <i>r</i>'],
          uitw: 'log <i>T</i> = $log(c)+n*log(r)$. Zet je log <i>T</i> uit tegen log <i>r</i>, dan krijg je een rechte lijn. De helling is de exponent <i>n</i>.' },
        { soort: 'getal', vraag: 'Bereken <i>n</i> met de gegevens van Mars en Saturnus.', links: '<i>n</i> =', antw: 1.5,
          fout: [[29.45 / 1.881 / (9.537 / 1.524), 'Je hebt de getallen zelf gedeeld. Neem eerst de logaritmes.'], [(29.45 - 1.881) / (9.537 - 1.524), 'Dit is de helling in een gewoon diagram. Neem eerst van alle getallen de log.'], [2 / 3, 'Je hebt de helling omgedraaid: log <i>T</i> staat op de verticale as.']], eh: '',
          hints: ['<i>n</i> is de helling: Δ(log <i>T</i>)/Δ(log <i>r</i>).', 'log 29,45 − log 1,881 = 1,195'],
          uitw: '<i>n</i> = (log 29,45 − log 1,881)/(log 9,537 − log 1,524) = 1,195/0,796 = <b>1,50</b>. De punten van alle planeten liggen op één rechte lijn. Je hebt <i>T</i> ~ <i>r</i><sup>1,5</sup> gevonden, en dat is hetzelfde als <i>T</i>² ~ <i>r</i>³: de derde wet van Kepler.',
          na: { x: [-.4, 1.2], y: [-.4, 1.8], xl: 'log r', yl: 'log T', f: x => 1.5 * x, punten: [[.723, .615], [1, 1], [1.524, 1.881], [5.203, 11.86], [9.537, 29.45]].map(p => p.map(Math.log10)) } },
        { soort: 'getal', vraag: 'De komeet van Halley komt elke 75 jaar langs. Bereken met jouw verband de (gemiddelde) baanstraal.', links: '<i>r</i> =', antw: 75 ** (2 / 3), eh: 'AE',
          fout: [[75 ** 1.5, 'Je hebt <i>T</i> uitgerekend bij <i>r</i> = 75. Hier is <i>T</i> gegeven.'], [50, 'Je hebt gedeeld door 1,5. Bij een macht hoort een wortel.']],
          hints: ['In jaar en AE is <i>c</i> = 1, want voor de aarde is <i>r</i> = 1 en <i>T</i> = 1.', '75 = <i>r</i><sup>1,5</sup>, dus <i>r</i> = 75<sup>1/1,5</sup>.'],
          uitw: '<i>r</i> = 75<sup>2/3</sup> = <b>18 AE</b>. De baan is een langgerekte ellips, en de komeet komt tot voorbij de baan van Neptunus.' },
        { soort: 'formule', vraag: 'Kepler vond de 1,5 in zijn tabel, maar wist niet waarom. Newton wel. Leid een formule af voor <i>T</i> van een planeet in een cirkelbaan rond een ster met massa <i>M</i>.', links: '<i>T</i> =', antw: '2*pi*sqrt(r^3/(G*M))', fn: ['√'],
          vars: { G: { b: [1, 5] }, M: { b: [1, 9] }, r: { b: [1, 5] } },
          fout: [['4*pi^2*r^3/(G*M)', 'Dit is <i>T</i>². Neem nog de wortel.'], ['2*pi*sqrt(G*M/r^3)', 'De breuk onder de wortel staat ondersteboven.'], ['2*pi*sqrt(r/(G*M))', 'Controleer hoe de <i>r</i>\'en samenkomen: <i>v</i> bevat ook een <i>r</i>.']],
          hints: ['De gravitatiekracht is de middelpuntzoekende kracht: $G*M*m/r^2$ = $m*v^2/r$.', 'Vul in: <i>v</i> = 2π<i>r</i>/<i>T</i>.'],
          uitw: '<i>v</i>² = <i>GM</i>/<i>r</i> en <i>v</i> = 2π<i>r</i>/<i>T</i>, dus 4π²<i>r</i>²/<i>T</i>² = <i>GM</i>/<i>r</i>. Omschrijven geeft <i>T</i> = $2*pi*sqrt(r^3/(G*M))$. Daar staat de <i>r</i><sup>1,5</sup>, en de constante <i>c</i> is 2π/√(<i>GM</i>).' },
        { soort: 'keuze', vraag: 'Je maakt hetzelfde log-logdiagram voor de manen van Jupiter, met dezelfde eenheden. Hoe ziet dat eruit?',
          opties: ['Ook een rechte lijn met helling 1,5, maar hoger in het diagram.', 'Precies dezelfde lijn als die van de planeten.', 'Een rechte lijn met een kleinere helling, want Jupiter is lichter.', 'Een kromme, want manen draaien niet om de zon.'],
          hints: ['Welk deel van $2*pi*sqrt(r^3/(G*M))$ verandert er als <i>M</i> kleiner wordt: de exponent of de constante?'],
          uitw: 'De exponent 1,5 volgt uit de gravitatiewet en is dus overal gelijk. Alleen <i>c</i> = 2π/√(<i>GM</i>) wordt groter, want Jupiter heeft een kleinere massa dan de zon. De lijn schuift evenwijdig omhoog. Uit die verschuiving kun je de massa van Jupiter berekenen.' }
      ]
    },
    {
      id: 'log-raket', titel: 'Waarom een raket trappen heeft',
      uitleg: ['letters', 'primln', 'grenzen', 'ln'],
      wis: 'primitieve van 1/x, rekenregels voor ln', nat: 'Kracht en beweging (vwo 4 H3) en gravitatie (vwo 6 H13)',
      intro: `<p>Een raket stoot gas uit met een vaste snelheid <i>u</i> ten opzichte van de raket. Met elk beetje gas d<i>m</i> wordt de raket iets sneller <b>en</b> iets lichter. Daardoor heeft het volgende beetje gas meer effect:</p>
        <p class="form">d<i>v</i> = $u/m$ · d<i>m</i></p>
        <p>Hierin is <i>m</i> de massa van de raket op dat moment. De raket begint met massa <i>m</i><sub>0</sub> en eindigt, als de brandstof op is, met massa <i>m</i><sub>1</sub>. Zwaartekracht en luchtweerstand verwaarlozen we.</p>`,
      fig: { x: [0, 10], y: [0, 1.1], xl: 'm', yl: '1/m', kaal: true, f: m => 1 / Math.max(m, .92), vlak: [2, 8] },
      vraag: 'Hoeveel sneller wordt een raket, en waarom gooit hij onderweg stukken van zichzelf weg?',
      vars: { u: { b: [1, 5] }, m0: { b: [6, 9], s: ['m', '0'], ook: ['m₀', 'mo'] }, m1: { b: [1, 5], s: ['m', '1'], ook: ['m₁'] } },
      stappen: [
        { soort: 'formule', vraag: 'Tel alle beetjes op en geef de formule voor de totale toename van de snelheid.', links: 'Δ<i>v</i> = {{<i>m</i><sub>1</sub>|<i>m</i><sub>0</sub>}} $u/m$ d<i>m</i> =', antw: 'u*ln(m0/m1)', fn: ['ln'],
          fout: [['u*ln(m1/m0)', 'Dit is negatief. Vul de grenzen in als boven min onder.'], ['u*(m0-m1)/m0', 'Je hebt de massa constant gehouden. Tijdens de vlucht verandert <i>m</i> steeds.'], ['u*(m0-m1)', 'Zoek een primitieve van 1/<i>m</i>.'], ['u*(1/m1^2-1/m0^2)', 'Je hebt gedifferentieerd in plaats van geprimitiveerd.'], ['ln(m0/m1)', 'Je bent de constante <i>u</i> vergeten.']],
          hints: ['De snelheid <i>u</i> is constant en mag vóór de integraal. De primitieve van 1/<i>m</i> is ln <i>m</i>.', 'ln <i>m</i><sub>0</sub> − ln <i>m</i><sub>1</sub> = ln(<i>m</i><sub>0</sub>/<i>m</i><sub>1</sub>)'],
          uitw: 'Δ<i>v</i> = <i>u</i>·[ln <i>m</i>] van <i>m</i><sub>1</sub> tot <i>m</i><sub>0</sub> = <i>u</i>·(ln <i>m</i><sub>0</sub> − ln <i>m</i><sub>1</sub>) = $u*ln(m0/m1)$. Dit is de raketvergelijking van Tsiolkovski uit 1903.' },
        { soort: 'getal', vraag: 'Een raket is bij de start 500 ton, waarvan 460 ton brandstof. Het gas komt eruit met 3,5 km/s. Bereken de toename van de snelheid.', links: 'Δ<i>v</i> =', antw: 3.5 * Math.log(12.5), eh: 'km/s',
          fout: [[3.5 * Math.log(500 / 460), '<i>m</i><sub>1</sub> is de massa die <b>overblijft</b> als de brandstof op is.'], [3.5 * Math.log10(12.5), 'Je hebt log gebruikt in plaats van ln.'], [3.5 * 12.5, 'Je bent de ln vergeten.']],
          hints: ['<i>m</i><sub>1</sub> = 500 − 460 = 40 ton'],
          uitw: 'Δ<i>v</i> = 3,5·ln(500/40) = 3,5·2,53 = <b>8,8 km/s</b>. De raket gaat dus sneller dan het gas dat hij uitstoot. Maar het is niet genoeg voor een baan om de aarde: daarvoor is ongeveer 9,4 km/s nodig.' },
        { soort: 'getal', vraag: 'Bereken welk percentage van de startmassa brandstof moet zijn om met <i>u</i> = 3,5 km/s wél Δ<i>v</i> = 9,4 km/s te halen.', links: '', antw: 100 * (1 - Math.exp(-9.4 / 3.5)), eh: '%',
          fout: [[100 * Math.exp(-9.4 / 3.5), 'Dit is het deel dat overblijft als de brandstof op is.']],
          hints: ['Los op: ln(<i>m</i><sub>0</sub>/<i>m</i><sub>1</sub>) = 9,4/3,5.', '<i>m</i><sub>1</sub>/<i>m</i><sub>0</sub> = e<sup>−9,4/3,5</sup>. De rest is brandstof.'],
          uitw: '<i>m</i><sub>1</sub>/<i>m</i><sub>0</sub> = e<sup>−2,69</sup> = 0,068. Dus <b>93%</b> moet brandstof zijn. In die laatste 7% moeten de tanks, de motoren én de lading passen. Dat lukt bijna niet.' },
        { soort: 'getal', vraag: 'Verdeel dezelfde 500 ton nu over twee trappen. Eerste trap: 370 ton brandstof en 30 ton tank en motor. Tweede trap: 90 ton brandstof, en 10 ton die overblijft. Is de eerste trap leeg, dan wordt hij afgeworpen. Bereken de totale toename van de snelheid met <i>u</i> = 3,5 km/s.', links: 'Δ<i>v</i> =', antw: 3.5 * (Math.log(500 / 130) + Math.log(10)), eh: 'km/s',
          fout: [[3.5 * Math.log(500 / 130), 'Dit is alleen de eerste trap.'], [3.5 * Math.log(10), 'Dit is alleen de tweede trap.'], [3.5 * Math.log(12.5), 'Je hebt de lege eerste trap niet afgeworpen.'], [3.5 * Math.log(50), 'De lege eerste trap wordt nog meeversneld totdat de eerste 370 ton brandstof op is.']],
          hints: ['Bereken Δ<i>v</i> voor elke trap apart en tel ze op.', 'Eerste trap: van 500 naar 130 ton. Daarna valt er 30 ton af. Tweede trap: van 100 naar 10 ton.'],
          uitw: 'Eerste trap: 3,5·ln(500/130) = 4,71 km/s. Tweede trap: 3,5·ln(100/10) = 8,06 km/s. Samen <b>12,8 km/s</b>. Evenveel brandstof en evenveel metaal als eerst, maar 4 km/s sneller. Je versnelt geen lege tanks meer.' },
        { soort: 'keuze', vraag: 'Een ingenieur stelt voor om bij een raket met één trap de verhouding <i>m</i><sub>0</sub>/<i>m</i><sub>1</sub> te verdubbelen. Wat levert dat op?',
          opties: ['Er komt een vast bedrag bij: <i>u</i>·ln 2, hoe groot de verhouding ook al was.', 'De Δ<i>v</i> wordt 2 keer zo groot, want die is evenredig met de verhouding.', 'De Δ<i>v</i> wordt ln 2 keer zo groot, hoe groot de verhouding ook al was.', 'De Δ<i>v</i> wordt 4 keer zo groot.'],
          hints: ['ln(2<i>x</i>) = ln 2 + ln <i>x</i>'],
          uitw: '<i>u</i>·ln(2<i>m</i><sub>0</sub>/<i>m</i><sub>1</sub>) = <i>u</i>·ln 2 + <i>u</i>·ln(<i>m</i><sub>0</sub>/<i>m</i><sub>1</sub>). Verdubbelen geeft er bij <i>u</i> = 3,5 km/s steeds maar 2,4 km/s bij. Door die logaritme is ruimtevaart zo duur.' }
      ]
    }
  ]
});
