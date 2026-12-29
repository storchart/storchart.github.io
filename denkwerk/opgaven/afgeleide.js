// Denkwerk – thema De afgeleide. Opbouw van een opgave: zie denkwerk/HANDLEIDING.md
// $…$ = formule (wordt netjes getoond). Id's nooit hernoemen: daar hangt de voortgang aan.
(window.DENKWERK = window.DENKWERK || []).push({
  id: 'afgeleide',
  titel: 'De afgeleide',
  tekst: 'Hoe snel verandert iets? Van plaats naar snelheid, van flux naar spanning.',
  inleiding: `<p>De afgeleide vertelt <b>hoe snel iets verandert</b>. In een diagram is dat de steilheid van de raaklijn. In de natuurkunde kom je hem overal tegen:</p>
    <ul>
      <li>snelheid = hoe snel de plaats verandert: <i>v</i>(<i>t</i>) = <i>s</i>′(<i>t</i>)</li>
      <li>versnelling = hoe snel de snelheid verandert: <i>a</i>(<i>t</i>) = <i>v</i>′(<i>t</i>)</li>
      <li>activiteit = hoe snel het aantal kernen afneemt: <i>A</i>(<i>t</i>) = −<i>N</i>′(<i>t</i>)</li>
      <li>inductiespanning = hoe snel de flux verandert: <i>U</i><sub>ind</sub>(<i>t</i>) = −<i>N</i>·<i>Φ</i>′(<i>t</i>)</li>
    </ul>
    <p>En is de afgeleide nul, dan heb je een maximum of een minimum te pakken. Schuif het punt over de grafiek en kijk wat de raaklijn doet.</p>`,
  proef: 'raaklijn',
  opgaven: [
    {
      id: 'afg-metro', titel: 'De metro',
      uitleg: ['letters', 'machten', 'maximum'],
      wis: 'afgeleide van machten', nat: 'Beweging (vwo 4 H1)',
      intro: `<p>Een metro rijdt van het ene station naar het volgende. Voor de plaats van de metro geldt, van vertrek tot stilstand:</p>
        <p class="form"><i>s</i>(<i>t</i>) = $0.45 t^2 - 0.0050 t^3$</p>
        <p>met <i>s</i> in meter en <i>t</i> in seconde.</p>`,
      vraag: 'Hoe ver liggen de stations uit elkaar, en hoe hard rijdt de metro onderweg maximaal?',
      vars: { t: { b: [1, 60] } },
      stappen: [
        { soort: 'formule', vraag: 'Geef de formule voor de snelheid van de metro.', links: '<i>v</i>(<i>t</i>) =', antw: '0.90t - 0.015t^2',
          fout: [['0.45t^2-0.0050t^3', 'Dit is de plaats. De snelheid is de afgeleide daarvan.'], ['0.90 - 0.030t', 'Je hebt twee keer gedifferentieerd. Dit is de versnelling.'], ['0.90t - 0.010t^2', 'Kijk nog eens naar de tweede term: de exponent 3 komt als factor naar voren.'], ['0.45t-0.0050t^2', 'De exponent moet ook als factor naar voren komen.']],
          hints: ['De snelheid is de afgeleide van de plaats.', 'De afgeleide van <i>t</i>ⁿ is <i>n</i>·<i>t</i>ⁿ⁻¹.'],
          uitw: '<i>v</i>(<i>t</i>) = <i>s</i>′(<i>t</i>) = $2*0.45 t - 3*0.0050 t^2$ = $0.90 t - 0.015 t^2$' },
        { soort: 'getal', vraag: 'Bereken de afstand tussen de twee stations.', links: '<i>s</i> =', antw: 540, eh: 'm',
          fout: [[60, 'Dit is de tijd waarop de metro weer stilstaat. Welke plaats hoort daarbij?']],
          hints: ['Wat weet je van de snelheid op het moment dat de metro op het volgende station staat?', 'Los op: $0.90 t - 0.015 t^2$ = 0. Een van de oplossingen is het vertrek.'],
          uitw: 'Bij het volgende station is <i>v</i> = 0: <i>t</i>(0,90 − 0,015<i>t</i>) = 0, dus <i>t</i> = 0 of <i>t</i> = 60 s.<br><i>s</i>(60) = 0,45·60² − 0,0050·60³ = 1620 − 1080 = <b>540 m</b>' },
        { soort: 'getal', vraag: 'Bereken de topsnelheid van de metro.', links: '<i>v</i><sub>max</sub> =', antw: 13.5, eh: 'm/s',
          fout: [[30, 'Dit is het tijdstip waarop de snelheid maximaal is. Reken nu de snelheid op dat moment uit.'], [48.6, 'Geef het antwoord in m/s.'], [9, 'Dit is de gemiddelde snelheid.']],
          hints: ['Bij de topsnelheid neemt de snelheid niet meer toe en nog niet af.', 'Dan is <i>v</i>′(<i>t</i>) = 0. Dat is de versnelling.'],
          uitw: '<i>a</i>(<i>t</i>) = <i>v</i>′(<i>t</i>) = $0.90 - 0.030 t$. Dat is nul op <i>t</i> = 30 s.<br><i>v</i>(30) = 0,90·30 − 0,015·30² = 27 − 13,5 = <b>13,5 m/s</b> (49 km/h)',
          na: { x: [0, 60], y: [0, 15], xl: 't (s)', yl: 'v (m/s)', f: t => .9 * t - .015 * t * t, punt: [30, 13.5] } },
        { soort: 'keuze', vraag: 'Vlak voor de metro stilstaat is de versnelling −0,90 m/s². Zodra hij stilstaat is de versnelling 0. Wat merkt een staande passagier op dat moment?',
          opties: ['Een schok: de kracht die hem afremt valt in één keer weg.', 'Niets, want de snelheid is op dat moment toch al nul.', 'Hij wordt plotseling harder naar voren getrokken.', 'Niets, want de versnelling was de hele rit constant.'],
          hints: ['Bereken <i>a</i>(60) en denk aan <i>F</i> = <i>ma</i>.'],
          uitw: 'De snelheid loopt netjes naar nul, maar de versnelling springt van −0,90 m/s² naar 0. De passagier zet zich schrap tegen de remkracht, en die valt ineens weg. Een goede bestuurder laat daarom vlak voor het stilstaan de rem iets los.' }
      ]
    },
    {
      id: 'afg-trilling', titel: 'De zwaaiende wolkenkrabber',
      uitleg: ['letters', 'sincos', 'ketting'],
      wis: 'afgeleide van sinus en cosinus, kettingregel', nat: 'Trillingen (vwo 4 H4)',
      intro: `<p>Voor een harmonische trilling geldt:</p>
        <p class="form"><i>u</i>(<i>t</i>) = $A sin(2*pi*t/T)$</p>
        <p>In BiNaS staat dat de maximale snelheid gelijk is aan 2π<i>A</i>/<i>T</i>, en dat voor een massa-veersysteem <i>T</i> = 2π√(<i>m</i>/<i>C</i>). Die formules hoef je niet te geloven: je kunt ze zelf afleiden.</p>`,
      fig: { x: [0, 2], y: [-1.2, 1.2], xl: 't', yl: 'u', kaal: true, f: t => Math.sin(2 * Math.PI * t) },
      vraag: 'Waar komen de formules voor de maximale snelheid en de trillingstijd vandaan?',
      vars: { A: { b: [.5, 3] }, T: { b: [1, 4] }, t: { b: [.1, 5] } },
      stappen: [
        { soort: 'formule', vraag: 'Geef de formule voor de snelheid als functie van de tijd.', links: '<i>v</i>(<i>t</i>) =', antw: '2*pi*A/T*cos(2*pi*t/T)', fn: ['cos', 'sin'],
          fout: [['A*cos(2*pi*t/T)', 'Bijna. Je bent de kettingregel vergeten: vermenigvuldig met de afgeleide van wat er binnen de haakjes staat.'], ['-2*pi*A/T*cos(2*pi*t/T)', 'Kijk naar het teken: de afgeleide van sin is cos, zonder minteken.'], ['2*pi*A/T*sin(2*pi*t/T)', 'De sinus verandert door het differentiëren in een andere functie.']],
          hints: ['De snelheid is de afgeleide van de uitwijking.', 'De afgeleide van sin(<i>kt</i>) is <i>k</i>·cos(<i>kt</i>). Wat is hier <i>k</i>?'],
          uitw: 'Kettingregel met <i>k</i> = 2π/<i>T</i>: <i>v</i>(<i>t</i>) = <i>u</i>′(<i>t</i>) = $2*pi*A/T cos(2*pi*t/T)$.<br>De cosinus is hooguit 1, dus <i>v</i><sub>max</sub> = $2*pi*A/T$. Dat is de formule uit BiNaS.' },
        { soort: 'formule', vraag: 'Geef de formule voor de versnelling als functie van de tijd.', links: '<i>a</i>(<i>t</i>) =', antw: '-4*pi^2*A/T^2*sin(2*pi*t/T)', fn: ['cos', 'sin'],
          fout: [['4*pi^2*A/T^2*sin(2*pi*t/T)', 'De grootte klopt. Let op het teken bij de afgeleide van cos.'], ['-2*pi*A/T*sin(2*pi*t/T)', 'Ook hier hoort de kettingregel: er komt nog een factor bij.'], ['-2*pi^2*A/T^2*sin(2*pi*t/T)', 'Bereken (2π)² nog eens.']],
          hints: ['Differentieer de snelheid nog een keer.', 'De afgeleide van cos(<i>kt</i>) is −<i>k</i>·sin(<i>kt</i>).'],
          uitw: '<i>a</i>(<i>t</i>) = <i>v</i>′(<i>t</i>) = $-4*pi^2*A/T^2*sin(2*pi*t/T)$.<br>Hierin herken je <i>u</i>(<i>t</i>) terug: <i>a</i> = −(4π²/<i>T</i>²)·<i>u</i>. De versnelling is altijd naar de evenwichtsstand gericht.' },
        { soort: 'formule', vraag: 'Op een massa aan een veer werkt de kracht <i>F</i><sub>res</sub> = −<i>C</i>·<i>u</i>. Combineer dit met je antwoord hierboven en leid een formule af voor <i>T</i>, uitgedrukt in <i>m</i> en <i>C</i>.', links: '<i>T</i> =', antw: '2*pi*sqrt(m/C)', fn: ['√'],
          vars: { m: { b: [.5, 4] }, C: { b: [1, 9] } },
          fout: [['4*pi^2*m/C', 'Dit is <i>T</i>². Neem nog de wortel.'], ['2*pi*sqrt(C/m)', 'De massa en de veerconstante staan verwisseld. Een zwaardere massa trilt langzamer.']],
          hints: ['Gebruik ook de tweede wet van Newton: <i>F</i><sub>res</sub> = <i>m</i>·<i>a</i>.', 'Vul in: −<i>C</i>·<i>u</i> = <i>m</i>·(−4π²/<i>T</i>²)·<i>u</i>. De <i>u</i> valt aan beide kanten weg.'],
          uitw: '<i>ma</i> = −<i>Cu</i>, dus <i>m</i>·(4π²/<i>T</i>²) = <i>C</i>. Dan is <i>T</i>² = $4*pi^2*m/C$ en <i>T</i> = $2*pi*sqrt(m/C)$.' },
        { soort: 'getal', vraag: 'De top van een wolkenkrabber zwaait in een storm heen en weer met een amplitude van 0,50 m en een trillingstijd van 6,8 s. Bereken de maximale versnelling die mensen bovenin voelen.', links: '<i>a</i><sub>max</sub> =', antw: 4 * Math.PI ** 2 * .5 / 6.8 ** 2, eh: 'm/s²',
          fout: [[2 * Math.PI * .5 / 6.8, 'Dit is de maximale snelheid, niet de maximale versnelling.']],
          hints: ['Gebruik je formule voor <i>a</i>(<i>t</i>). Hoe groot kan de sinus maximaal worden?'],
          uitw: '<i>a</i><sub>max</sub> = 4π²<i>A</i>/<i>T</i>² = 4π²·0,50/6,8² = <b>0,43 m/s²</b>. Dat is ongeveer 4% van <i>g</i>, en dat voel je duidelijk.' },
        { soort: 'keuze', vraag: 'Op welk moment voelen de mensen bovenin de grootste versnelling?',
          opties: ['In de uiterste standen, waar de snelheid nul is.', 'In de evenwichtsstand, waar de snelheid maximaal is.', 'Precies halverwege de evenwichtsstand en een uiterste stand.', 'De versnelling is overal even groot.'],
          hints: ['Kijk naar <i>a</i> = −(4π²/<i>T</i>²)·<i>u</i>.'],
          uitw: 'De versnelling is evenredig met de uitwijking, dus maximaal in de uiterste standen. Daar is de snelheid juist nul: de raaklijn aan de (<i>u</i>,<i>t</i>)-grafiek loopt daar horizontaal.' }
      ]
    },
    {
      id: 'afg-verval', titel: 'Hoe radioactief ben jij?',
      uitleg: ['letters', 'exp', 'ketting', 'ln'],
      wis: 'afgeleide van een exponentiële functie', nat: 'Radioactiviteit (vwo 4 H5)',
      intro: `<p>Het aantal radioactieve kernen in een bron neemt af volgens</p>
        <p class="form"><i>N</i>(<i>t</i>) = $N0*(1/2)^(t/th)$</p>
        <p>In BiNaS staat ook een formule voor de activiteit: <i>A</i> = (ln 2/<i>t</i><sub>½</sub>)·<i>N</i>. Waar komt die ln 2 vandaan?</p>`,
      fig: { x: [0, 4], y: [0, 1.1], xl: 't', yl: 'N', kaal: true, f: t => Math.pow(.5, t), lijn: [[0, 1, 1 / Math.LN2, 0]] },
      vraag: 'Waarom staat er ln 2 in de formule voor de activiteit, en hoe groot is de activiteit van je eigen lichaam?',
      vars: { N0: { b: [2, 9], s: ['N', '0'], ook: ['N₀', 'No'] }, t: { b: [.2, 6] }, th: { b: [1, 4], s: ['t', '½'], ook: ['t½', 't1/2', 't(1/2)'] } },
      stappen: [
        { soort: 'formule', vraag: 'De activiteit is het aantal kernen dat per seconde vervalt: <i>A</i>(<i>t</i>) = −<i>N</i>′(<i>t</i>). Geef de formule voor <i>A</i>(<i>t</i>).', links: '<i>A</i>(<i>t</i>) =', antw: 'ln(2)/th*N0*(1/2)^(t/th)', fn: ['ln'],
          fout: [['-ln(2)/th*N0*(1/2)^(t/th)', 'Dit is <i>N</i>′(<i>t</i>). De activiteit is −<i>N</i>′(<i>t</i>) en dus positief.'], ['ln(2)*N0*(1/2)^(t/th)', 'Je bent de kettingregel vergeten: in de exponent staat <i>t</i>/<i>t</i><sub>½</sub>.'], ['1/th*N0*(1/2)^(t/th)', 'Bij het differentiëren van <i>g</i><sup><i>t</i></sup> hoort een factor ln <i>g</i>.']],
          hints: ['De afgeleide van <i>g</i><sup><i>kt</i></sup> is <i>k</i>·ln(<i>g</i>)·<i>g</i><sup><i>kt</i></sup>.', 'Hier is <i>g</i> = ½ en <i>k</i> = 1/<i>t</i><sub>½</sub>. Bedenk dat ln(½) = −ln 2.'],
          uitw: '<i>N</i>′(<i>t</i>) = $N0*(1/2)^(t/th)*ln(1/2)/th$ en ln(½) = −ln 2, dus <i>A</i>(<i>t</i>) = $ln(2)/th*N0*(1/2)^(t/th)$.<br>Het laatste stuk is precies <i>N</i>(<i>t</i>). Zo ontstaat <i>A</i> = (ln 2/<i>t</i><sub>½</sub>)·<i>N</i>. De ln 2 komt dus van het differentiëren van (½)<sup><i>t</i></sup>.' },
        { soort: 'getal', vraag: 'In je lichaam zitten ongeveer 2,5·10²⁰ kernen kalium-40. De halveringstijd van kalium-40 is 1,25·10⁹ jaar. Bereken de activiteit.', links: '<i>A</i> =', antw: Math.LN2 * 2.5e20 / (1.25e9 * 3.156e7), eh: 'Bq',
          fout: [[Math.LN2 * 2.5e20 / 1.25e9, 'Dit is het aantal kernen dat per <b>jaar</b> vervalt. Eén becquerel is één kern per seconde.'], [2.5e20 / (1.25e9 * 3.156e7), 'Je bent de factor ln 2 vergeten.']],
          hints: ['Becquerel is verval per seconde. In welke eenheid moet de halveringstijd dan?', '1 jaar = 3,15·10⁷ s'],
          uitw: '<i>t</i><sub>½</sub> = 1,25·10⁹ × 3,156·10⁷ = 3,94·10¹⁶ s<br><i>A</i> = ln 2 · 2,5·10²⁰ / 3,94·10¹⁶ = <b>4,4·10³ Bq</b>. Elke seconde vervallen er dus ruim vierduizend kernen in je lichaam.' },
        { soort: 'formule', vraag: 'In het diagram bovenaan is de raaklijn op <i>t</i> = 0 getekend. Op welk tijdstip snijdt die raaklijn de tijdas? Druk uit in <i>t</i><sub>½</sub>.', links: '<i>t</i> =', antw: 'th/ln(2)', fn: ['ln'], vars: { th: { b: [1, 4], s: ['t', '½'], ook: ['t½', 't1/2', 't(1/2)'] } },
          fout: [['th', 'Op <i>t</i><sub>½</sub> is de kromme gehalveerd. De raaklijn op <i>t</i> = 0 is een rechte lijn en snijdt de as op een ander moment.'], ['2*th', 'Dat zou zo zijn als de lijn door het punt (<i>t</i><sub>½</sub>, ½<i>N</i><sub>0</sub>) ging, maar de raaklijn is steiler.'], ['th*ln(2)', 'Bijna. Deel <i>N</i><sub>0</sub> door de helling (ln 2/<i>t</i><sub>½</sub>)·<i>N</i><sub>0</sub>.']],
          hints: ['De raaklijn begint bij <i>N</i><sub>0</sub> en daalt met de helling van de grafiek op <i>t</i> = 0.', 'De helling op <i>t</i> = 0 is −(ln 2/<i>t</i><sub>½</sub>)·<i>N</i><sub>0</sub>.'],
          uitw: 'De lijn daalt van <i>N</i><sub>0</sub> naar 0 met helling (ln 2/<i>t</i><sub>½</sub>)·<i>N</i><sub>0</sub>. Dat duurt <i>t</i> = $th/ln(2)$ ≈ 1,44·<i>t</i><sub>½</sub>. Dit is ook de gemiddelde levensduur van een kern.' },
        { soort: 'keuze', vraag: 'Twee bronnen bevatten evenveel kernen. Bron P heeft een halveringstijd die 10× zo groot is als die van bron Q. Welke uitspraak klopt?',
          opties: ['P heeft eerst een 10× zo kleine activiteit als Q, maar blijft langer actief.', 'P heeft een 10× zo grote activiteit, want de bron gaat langer mee.', 'De activiteiten zijn gelijk, want het aantal kernen is gelijk.', 'P heeft een √10× zo kleine activiteit als Q.'],
          hints: ['Kijk in <i>A</i> = (ln 2/<i>t</i><sub>½</sub>)·<i>N</i> wat er gebeurt als <i>t</i><sub>½</sub> 10× zo groot wordt.'],
          uitw: '<i>A</i> is omgekeerd evenredig met <i>t</i><sub>½</sub>. Daarom straalt een langlevende stof zwak: de kernen vervallen verspreid over een veel langere tijd.' }
      ]
    },
    {
      id: 'afg-dynamo', titel: 'De dynamo',
      uitleg: ['letters', 'sincos', 'ketting'],
      wis: 'afgeleide van sinus en cosinus, kettingregel', nat: 'Magnetische velden (vwo 5 H10)',
      intro: `<p>Een spoel met <i>N</i> windingen en oppervlakte <i>A</i> draait met frequentie <i>f</i> rond in een homogeen magneetveld <i>B</i>. De flux door de spoel is</p>
        <p class="form"><i>Φ</i>(<i>t</i>) = $B A cos(2*pi*f*t)$</p>
        <p>Je kent <i>U</i><sub>ind</sub> = <i>N</i>·Δ<i>Φ</i>/Δ<i>t</i>. Die geeft de <b>gemiddelde</b> spanning over een tijd Δ<i>t</i>. Met de afgeleide krijg je de spanning op elk moment:</p>
        <p class="form"><i>U</i><sub>ind</sub>(<i>t</i>) = −<i>N</i>·<i>Φ</i>′(<i>t</i>)</p>`,
      vraag: 'Waarom geeft een draaiende spoel een wisselspanning, en waar hangt de maximale spanning van af?',
      vars: { B: { b: [.5, 3] }, A: { b: [.5, 3] }, N: { b: [2, 9] }, f: { b: [.3, 2] }, t: { b: [.1, 3] } },
      stappen: [
        { soort: 'formule', vraag: 'Geef de formule voor de inductiespanning als functie van de tijd.', links: '<i>U</i><sub>ind</sub>(<i>t</i>) =', antw: '2*pi*f*N*B*A*sin(2*pi*f*t)', fn: ['sin', 'cos'],
          fout: [['-2*pi*f*N*B*A*sin(2*pi*f*t)', 'Let op de mintekens: er staat er een in de formule en er komt er een bij door de afgeleide van cos.'], ['N*B*A*sin(2*pi*f*t)', 'Je bent de kettingregel vergeten.'], ['2*pi*f*B*A*sin(2*pi*f*t)', 'Dit geldt voor één winding. De spoel heeft er <i>N</i>.']],
          hints: ['Differentieer eerst <i>Φ</i>(<i>t</i>). De constanten <i>B</i> en <i>A</i> blijven gewoon staan.', 'De afgeleide van cos(<i>kt</i>) is −<i>k</i>·sin(<i>kt</i>), met hier <i>k</i> = 2π<i>f</i>.'],
          uitw: '<i>Φ</i>′(<i>t</i>) = $-2*pi*f*B*A*sin(2*pi*f*t)$, dus <i>U</i><sub>ind</sub>(<i>t</i>) = $2*pi*f*N*B*A*sin(2*pi*f*t)$. Een sinus: de spanning wisselt vanzelf van richting.' },
        { soort: 'getal', vraag: 'Een fietsdynamo heeft een spoel met 200 windingen en een oppervlakte van 6,0 cm². Het magneetveld is 0,20 T en de spoel draait 25 keer per seconde rond. Bereken de maximale spanning.', links: '<i>U</i><sub>max</sub> =', antw: 2 * Math.PI * 25 * 200 * .2 * 6e-4, eh: 'V',
          fout: [[2 * Math.PI * 25 * 200 * .2 * 6, 'Reken de oppervlakte om naar m².'], [2 * Math.PI * 25 * 200 * .2 * 6e-2, '1 cm² is 10⁻⁴ m², niet 10⁻² m².'], [25 * 200 * .2 * 6e-4, 'Je bent de factor 2π vergeten.']],
          hints: ['De spanning is maximaal als de sinus gelijk is aan 1.', '6,0 cm² = 6,0·10⁻⁴ m²'],
          uitw: '<i>U</i><sub>max</sub> = 2π<i>fNBA</i> = 2π·25·200·0,20·6,0·10⁻⁴ = <b>3,8 V</b>' },
        { soort: 'keuze', vraag: 'Op welk moment is de spanning maximaal?',
          opties: ['Als de flux door de spoel nul is.', 'Als de flux door de spoel maximaal is.', 'Als de flux de helft is van de maximale flux.', 'Dat hangt af van het aantal windingen.'],
          hints: ['De spanning hangt af van hoe snel de flux verandert. Waar is de grafiek van een cosinus het steilst?'],
          uitw: 'Bij flux nul loopt de cosinusgrafiek het steilst: de flux verandert daar het snelst. Bij maximale flux is de raaklijn horizontaal, en is de spanning juist nul.' },
        { soort: 'keuze', vraag: 'De fietser gaat twee keer zo snel rijden. Wat gebeurt er met de wisselspanning?',
          opties: ['De maximale spanning én de frequentie worden 2× zo groot.', 'Alleen de frequentie wordt 2× zo groot.', 'Alleen de maximale spanning wordt 2× zo groot.', 'De maximale spanning wordt 4× zo groot en de frequentie 2×.'],
          hints: ['Zoek <i>f</i> op alle plekken in je formule voor <i>U</i><sub>ind</sub>(<i>t</i>).'],
          uitw: 'De <i>f</i> staat op twee plekken: vóór de sinus (hoogte) en erin (frequentie). De factor ervoor heb je te danken aan de kettingregel. Dit is ook waarom een ouderwetse dynamolamp feller brandt als je harder fietst.' }
      ]
    },
    {
      id: 'afg-accu', titel: 'Het meeste uit een batterij',
      uitleg: ['letters', 'quotient', 'ketting', 'maximum'],
      wis: 'quotiëntregel, maximum berekenen', nat: 'Elektriciteit (vwo 4 H2)',
      intro: `<p>In elke batterij zit zelf ook weerstand: de <b>inwendige weerstand</b> <i>R</i><sub>i</sub>. Die staat in serie met het apparaat (weerstand <i>R</i>) dat je aansluit. De bronspanning is <i>U</i>.</p>
        <p>Neem je <i>R</i> heel klein, dan loopt er veel stroom maar gaat bijna alle energie in de batterij zelf verloren. Neem je <i>R</i> heel groot, dan loopt er nauwelijks stroom. Ergens ertussenin krijgt het apparaat het meeste vermogen.</p>`,
      schakeling: true,
      vraag: 'Bij welke weerstand levert een batterij het grootste vermogen aan het apparaat?',
      vars: { U: { b: [1, 9] }, R: { b: [1, 9] }, Ri: { b: [1, 9], s: ['R', 'i'], ook: ['ri', 'RI'] } },
      stappen: [
        { soort: 'formule', vraag: 'Geef een formule voor het vermogen <i>P</i> dat het apparaat krijgt, uitgedrukt in <i>U</i>, <i>R</i> en <i>R</i><sub>i</sub>.', links: '<i>P</i> =', antw: 'U^2*R/(R+Ri)^2',
          fout: [['U^2/R', 'Dit klopt alleen als de hele bronspanning over het apparaat staat. Er gaat ook spanning verloren over <i>R</i><sub>i</sub>.'], ['U^2/(R+Ri)', 'Dit is het totale vermogen dat de batterij levert, inclusief het verlies in <i>R</i><sub>i</sub>.'], ['U^2*Ri/(R+Ri)^2', 'Dit is het vermogen dat in de batterij zelf verloren gaat.']],
          hints: ['Bepaal eerst de stroomsterkte: <i>R</i> en <i>R</i><sub>i</sub> staan in serie.', '<i>I</i> = $U/(R+Ri)$ en voor het apparaat geldt <i>P</i> = <i>I</i>²<i>R</i>.'],
          uitw: '<i>I</i> = $U/(R+Ri)$ en <i>P</i> = <i>I</i>²<i>R</i>, dus <i>P</i> = $U^2 R/(R+Ri)^2$' },
        { soort: 'formule', vraag: 'Differentieer <i>P</i> naar <i>R</i> en bepaal bij welke <i>R</i> het vermogen maximaal is.', links: '<i>R</i> =', antw: 'Ri', vars: { U: { b: [1, 9] }, Ri: { b: [1, 9], s: ['R', 'i'], ook: ['ri', 'RI'] } },
          fout: [['2*Ri', 'Controleer de quotiëntregel. Let op de afgeleide van (<i>R</i> + <i>R</i><sub>i</sub>)².'], ['Ri/2', 'Controleer de quotiëntregel. Let op de afgeleide van (<i>R</i> + <i>R</i><sub>i</sub>)².']],
          hints: ['Bij een maximum is d<i>P</i>/d<i>R</i> = 0. Behandel <i>U</i> en <i>R</i><sub>i</sub> als gewone getallen.', 'De teller van de afgeleide is <i>U</i>²·[(<i>R</i> + <i>R</i><sub>i</sub>)² − <i>R</i>·2(<i>R</i> + <i>R</i><sub>i</sub>)]. Haal (<i>R</i> + <i>R</i><sub>i</sub>) buiten haakjes.'],
          uitw: 'd<i>P</i>/d<i>R</i> = $U^2*((R+Ri)^2-2 R*(R+Ri))/(R+Ri)^4$ = $U^2*(Ri-R)/(R+Ri)^3$<br>Dat is nul als <b><i>R</i> = <i>R</i><sub>i</sub></b>. Het vermogen is maximaal als het apparaat precies evenveel weerstand heeft als de batterij zelf.',
          na: { x: [0, 5], y: [0, .3], xl: 'R / Rᵢ', yl: 'P', kaalY: true, f: r => r / (1 + r) ** 2, punt: [1, .25] } },
        { soort: 'getal', vraag: 'Een AA-batterij heeft een bronspanning van 1,5 V en een inwendige weerstand van 0,30 Ω. Bereken het maximale vermogen dat een apparaat eruit kan halen.', links: '<i>P</i><sub>max</sub> =', antw: 1.875, eh: 'W',
          fout: [[7.5, 'Je hebt de hele 1,5 V over het apparaat gezet. De helft van de spanning valt over <i>R</i><sub>i</sub>.'], [3.75, 'Dit is het totale vermogen. De helft daarvan gaat verloren in de batterij.']],
          hints: ['Vul <i>R</i> = <i>R</i><sub>i</sub> = 0,30 Ω in je formule voor <i>P</i> in.'],
          uitw: '<i>P</i><sub>max</sub> = $U^2/(4 Ri)$ = 1,5²/(4·0,30) = <b>1,9 W</b>' },
        { soort: 'keuze', vraag: 'Moet een elektriciteitscentrale er ook voor zorgen dat de weerstand van alle aangesloten apparaten gelijk is aan de weerstand van de centrale en de kabels samen?',
          opties: ['Nee, want dan gaat de helft van de energie verloren.', 'Ja, want dan levert de centrale het meeste vermogen.', 'Ja, want dan is het rendement 100%.', 'Nee, want bij wisselspanning geldt <i>P</i> = <i>I</i>²<i>R</i> niet.'],
          hints: ['Hoe groot is het rendement als <i>R</i> = <i>R</i><sub>i</sub>?'],
          uitw: 'Bij <i>R</i> = <i>R</i><sub>i</sub> is het rendement maar 50%. Het grootste vermogen is dus iets anders dan het beste rendement. Een centrale wil <i>R</i> ≫ <i>R</i><sub>i</sub>: minder dan het maximale vermogen, maar bijna geen verlies.' }
      ]
    },
    {
      id: 'afg-werpen', titel: 'De verste worp',
      uitleg: ['letters', 'sincos', 'product', 'maximum'],
      wis: 'productregel, afgeleide van sinus en cosinus', nat: 'Beweging (vwo 4 H1) en krachten ontbinden (vwo 5 H7)',
      intro: `<p>Je gooit een bal weg met beginsnelheid <i>v</i> onder een hoek <i>α</i> met de grond. De bal komt op dezelfde hoogte neer en je verwaarloost de luchtweerstand.</p>
        <p>De beweging is te splitsen: horizontaal is de snelheid constant (<i>v</i> cos <i>α</i>), verticaal werkt de zwaartekracht op een beginsnelheid <i>v</i> sin <i>α</i>.</p>`,
      worp: true,
      vraag: 'Onder welke hoek moet je gooien om zo ver mogelijk te komen?',
      vars: { v: { b: [2, 9] }, g: { b: [2, 12] }, a: { b: [.2, 1.3], s: ['α'], ook: ['α', 'alfa', 'alpha'] } },
      stappen: [
        { soort: 'formule', vraag: 'Geef een formule voor de tijd <i>t</i> dat de bal in de lucht is.', links: '<i>t</i> =', antw: '2*v*sin(a)/g', fn: ['sin', 'cos'],
          fout: [['v*sin(a)/g', 'Dit is de tijd tot het hoogste punt. De bal moet ook weer naar beneden.'], ['2*v*cos(a)/g', 'Voor de tijd is de verticale beweging nodig, en die hoort bij de sinus.']],
          hints: ['In het hoogste punt is de verticale snelheid nul. Hoelang duurt het om daar te komen?', 'De verticale snelheid neemt elke seconde af met <i>g</i>. Omhoog en omlaag duren even lang.'],
          uitw: 'Omhoog: <i>v</i> sin <i>α</i> − <i>gt</i> = 0, dus <i>t</i> = <i>v</i> sin <i>α</i>/<i>g</i>. Omlaag duurt even lang: <i>t</i> = $2*v*sin(a)/g$' },
        { soort: 'formule', vraag: 'Geef een formule voor de horizontale afstand <i>x</i> die de bal aflegt.', links: '<i>x</i> =', antw: '2*v^2*sin(a)*cos(a)/g', fn: ['sin', 'cos'],
          fout: [['2*v^2*sin(a)/g', 'Horizontaal is de snelheid niet <i>v</i>, maar <i>v</i> cos <i>α</i>.'], ['2*v^2*sin(a)^2/g', 'De horizontale component hoort bij de cosinus.'], ['v^2*sin(a)*cos(a)/g', 'Dit is de afstand tot het hoogste punt.']],
          hints: ['Horizontaal is de beweging eenparig: afstand = snelheid × tijd.'],
          uitw: '<i>x</i> = <i>v</i> cos <i>α</i> · <i>t</i> = $2*v^2*sin(a)*cos(a)/g$' },
        { soort: 'getal', vraag: 'Differentieer <i>x</i> naar <i>α</i> en bereken bij welke hoek de afstand maximaal is.', links: '<i>α</i> =', antw: 45, eh: '°',
          fout: [[Math.PI / 4, 'Dit klopt in radialen. Geef de hoek in graden.'], [90, 'Dan gooi je recht omhoog en komt de bal op je hoofd terecht.']],
          hints: ['Gebruik de productregel op sin <i>α</i> · cos <i>α</i>.', 'De afgeleide is cos²<i>α</i> − sin²<i>α</i>. Wanneer zijn sinus en cosinus even groot?'],
          uitw: 'd<i>x</i>/d<i>α</i> = (2<i>v</i>²/<i>g</i>)·(cos²<i>α</i> − sin²<i>α</i>) = 0, dus sin <i>α</i> = cos <i>α</i> en <i>α</i> = <b>45°</b>.<br>De beginsnelheid en <i>g</i> doen er niet toe: ook op de maan is 45° het beste.' },
        { soort: 'getal', vraag: 'Een kogelslingeraar slingert de kogel 80 m ver onder de beste hoek. Bereken de snelheid waarmee de kogel werd losgelaten. Verwaarloos de beginhoogte.', links: '<i>v</i> =', antw: Math.sqrt(80 * 9.81), eh: 'm/s',
          fout: [[Math.sqrt(80 * 9.81 / 2), 'Vul sin 45° · cos 45° nog eens in. Dat is precies ½.'], [Math.sqrt(80 * 9.81) * 3.6, 'Geef het antwoord in m/s.']],
          hints: ['Vul <i>α</i> = 45° in je formule voor <i>x</i> in. sin 45° · cos 45° = ½'],
          uitw: '<i>x</i> = <i>v</i>²/<i>g</i>, dus <i>v</i> = √(80·9,81) = <b>28 m/s</b> (101 km/h)' },
        { soort: 'keuze', vraag: 'Een golfbal of een speer heeft wél last van luchtweerstand (en stel dat er geen draagkracht is). Wat gebeurt er met de beste hoek?',
          opties: ['Die wordt kleiner dan 45°, want zo is de bal korter in de lucht.', 'Die blijft 45°, want de massa valt weg uit de formule.', 'Die wordt groter dan 45°, want hoger in de lucht is minder weerstand.', 'Die wordt precies 30°, voor elke bal.'],
          hints: ['De luchtweerstand remt de horizontale snelheid de hele vlucht af. Is een lange vlucht dan nog gunstig?'],
          uitw: 'Hoe langer de bal in de lucht is, hoe meer horizontale snelheid hij verliest. Een lagere, kortere baan is dan beter. Een nette formule bestaat hier niet meer: dit reken je uit met een computermodel.' }
      ]
    }
  ]
});
