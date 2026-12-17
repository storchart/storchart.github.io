/* ═══════════════════════════════════════════════════════════════════════════
   VWO 6 H17 Modelleren – inhoud van de tabbladen op de hoofdstukpagina
   Uitleg (begrippen + zes lessen) · CE-modellen · Zelf bouwen · Oefenen (= de gewone blokken)
   Wordt aangeroepen vanuit oefenen/index.html: MODELLEREN.menu(h) in toonMenu().
   Vereist modelleren/model.js (window.MODEL).
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
'use strict';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ───────────── begrippen ───────────── */
const BEGRIPPEN = [
  ['model', 'Model', 'Een vereenvoudigde beschrijving van de werkelijkheid waarmee je iets kunt uitleggen of voorspellen. Je laat bewust dingen weg (bijvoorbeeld luchtweerstand) om het hanteerbaar te houden.'],
  ['continu', 'Continu model', 'Een model met één formule die op elk tijdstip geldt, zoals <i>x</i> = ½<i>at</i>². Werkt alleen als de situatie eenvoudig is (bijvoorbeeld <i>a</i> constant).'],
  ['numeriek', 'Numeriek model (computermodel)', 'Een model dat de tijd in kleine stapjes verdeelt en per stapje uitrekent hoe alle grootheden veranderen. Daarmee kun je ook situaties doorrekenen waarvoor geen formule bestaat, bijvoorbeeld een val met luchtweerstand.'],
  ['tekstmodel', 'Tekstmodel', 'Een numeriek model dat is opgeschreven als modelregels en startwaarden, zoals in de CE-opgaven en in deze modelleeromgeving.'],
  ['grafisch', 'Grafisch model', 'Hetzelfde numerieke model, maar getekend als schema met symbolen en pijlen (zoals in Coach). Het CE geeft soms een tekstmodel én een grafisch model: je mag kiezen welke je gebruikt.'],
  ['startwaarde', 'Startwaarden', 'De waarden waarmee het model begint: de beginwaarden van de grootheden die veranderen (<i>t</i>, <i>x</i>, <i>v</i>) en de waarden van de constanten (<i>m</i>, <i>g</i>, <i>k</i>, <i>dt</i>). De startwaarden worden <b>één keer</b> ingelezen, aan het begin.'],
  ['modelregel', 'Modelregels', 'De formules die het model bij elke stap opnieuw uitrekent, van boven naar beneden. In een modelregel betekent "=" <b>wordt</b>: <i>v</i> = <i>v</i> + <i>a</i>*<i>dt</i> betekent "de nieuwe <i>v</i> wordt de oude <i>v</i> plus <i>a</i>·<i>dt</i>".'],
  ['iteratie', 'Iteratie', 'Eén keer alle modelregels van boven naar beneden uitvoeren. Daarna begint het model weer bij de eerste regel, met de nieuwe waarden. Een model doet vaak duizenden iteraties.'],
  ['dt', 'Tijdstap dt', 'De tijd tussen twee iteraties. Binnen één tijdstap doet het model alsof alles constant is. Een kleinere <i>dt</i> geeft een nauwkeuriger uitkomst, maar kost meer iteraties (rekentijd).'],
  ['constante', 'Constante', 'Een grootheid die tijdens het hele model dezelfde waarde houdt, zoals <i>m</i>, <i>g</i> of <i>k</i>. Een constante staat alleen bij de startwaarden.'],
  ['toestand', 'Toestandsgrootheid (voorraad)', 'Een grootheid die stap voor stap verandert en de waarde van de vorige stap nodig heeft: <i>v</i> = <i>v</i> + <i>dv</i>, <i>x</i> = <i>x</i> + <i>dx</i>, <i>E</i><sub>k</sub> = <i>E</i><sub>k</sub> + <i>dE</i>. Heeft altijd een startwaarde nodig. In een grafisch model is het een rechthoek.'],
  ['stroom', 'Stroomgrootheid', 'De verandering van een toestandsgrootheid per stap of per seconde: <i>a</i> voor <i>v</i>, <i>v</i> voor <i>x</i>, <i>P</i> voor <i>E</i>. In een grafisch model is het de pijl met het kraantje naar de rechthoek.'],
  ['hulp', 'Hulpgrootheid', 'Een grootheid die elke stap opnieuw wordt uitgerekend uit andere grootheden, zoals <i>F</i><sub>w</sub> = <i>k</i>·<i>v</i>² of <i>F</i><sub>res</sub>. Heeft geen startwaarde nodig. In een grafisch model is het een cirkel.'],
  ['stop', 'Stopvoorwaarde (stopconditie)', 'De voorwaarde waarbij het model stopt, bijvoorbeeld <code>Als h &lt; 0 Dan Stop EindAls</code>. Gebruik &lt; of &gt;, nooit =: een waarde als precies 0 wordt bijna altijd overgeslagen.'],
  ['alsdan', 'Als … Dan … EindAls', 'Voert een opdracht alleen uit als de voorwaarde waar is. Met <b>Anders</b> geef je wat er moet gebeuren als de voorwaarde niet waar is. Zo kun je de situatie halverwege laten veranderen (parachute open, helling wordt vlak, motor uit).'],
  ['enof', 'EN / OF', 'Twee voorwaarden combineren. Bij <b>EN</b> moeten ze allebei waar zijn, bij <b>OF</b> is één genoeg.'],
  ['teken', 'Teken() en Abs()', '<code>Teken(v)</code> is +1 als <i>v</i> positief is en −1 als <i>v</i> negatief is. <code>Abs(v)</code> is de grootte van <i>v</i> zonder teken. Je gebruikt ze om een wrijvingskracht altijd tegen de bewegingsrichting in te laten werken: <code>Fw = k*v*Abs(v)</code>.'],
  ['richting', 'Positieve richting', 'In een model kies je zelf welke kant positief is. Alle grootheden met een richting (<i>v</i>, <i>a</i>, <i>F</i>, <i>g</i>) volgen die afspraak. Je leest de afspraak af uit de modelregels, bijvoorbeeld <i>F</i><sub>res</sub> = <i>F</i><sub>z</sub> − <i>F</i><sub>w</sub> betekent: omlaag is positief.'],
  ['parameter', 'Parameter', 'Een constante in het model waarvan je de waarde niet precies weet, zoals <i>k</i> of <i>F</i><sub>rol</sub>. Je past hem aan tot het model past bij de metingen.'],
  ['fitten', 'Model en meting vergelijken', 'Je laat het model lopen en vergelijkt de uitkomst met metingen. Klopt het, dan heb je meer vertrouwen in het model. Klopt het niet, dan pas je parameters aan of breid je het model uit (bijvoorbeeld met luchtweerstand).'],
];
const BG = Object.fromEntries(BEGRIPPEN.map(b => [b[0], b]));
const term = (k, tekst) => `<span class="mo-term" title="${esc((BG[k] ? BG[k][2] : '').replace(/<[^>]+>/g, ''))}" data-term="${k}">${tekst || (BG[k] ? BG[k][1].toLowerCase() : k)}</span>`;

/* ───────────── zes lessen ───────────── */
const LESSEN = [
{ id: 1, doelen: ['Je legt uit waarom je een numeriek model gebruikt.', 'Je kent het verschil tussen startwaarden en modelregels.', 'Je rekent een paar iteraties met de hand door.', 'Je legt uit wat de grootte van dt doet.'], titel: 'Stap voor stap rekenen', sub: 'Waarom een numeriek model, startwaarden, modelregels, iteratie, dt',
  html: () => `
<p>Met formules als <i>x</i> = ½<i>at</i>² kun je alleen rekenen als de versnelling constant is. Maar bij een parachutist, een auto die uitrijdt of een raket verandert de versnelling voortdurend. Daarvoor bestaat geen eenvoudige formule. Een ${term('numeriek', 'numeriek model')} lost dit op: de computer hakt de tijd in kleine stapjes ${term('dt', '<i>dt</i>')} en doet binnen elk stapje alsof alles constant is.</p>
<h3>Twee kolommen</h3>
<ul>
<li><b>${term('startwaarde', 'Startwaarden')}</b> worden <b>één keer</b> ingelezen: de beginwaarden (<i>t</i> = 0, <i>x</i> = 0, <i>v</i> = 0) en de constanten (<i>a</i>, <i>m</i>, <i>dt</i>).</li>
<li><b>${term('modelregel', 'Modelregels')}</b> worden steeds opnieuw uitgevoerd, van boven naar beneden. Eén keer alle regels = één ${term('iteratie')}.</li>
</ul>
<h3>Eerst zonder natuurkunde: een spaarpot</h3>
<p>Je hebt 20 euro en spaart elke week 5 euro. De startwaarden zijn <code>week = 0</code> en <code>geld = 20</code>. De constante <code>inleg = 5</code> staat ook bij de startwaarden. De modelregels zijn <code>geld = geld + inleg</code> en <code>week = week + 1</code>. Elke iteratie is één week. Het model stopt als er meer dan 100 euro in de pot zit. Laat het lopen en kijk in de tabel na hoeveel weken dat is.</p>
<div data-omgeving="les1s"></div>
<h3>"=" betekent "wordt"</h3>
<p><code>v = v + a*dt</code> is geen vergelijking (dan zou <i>a</i>·<i>dt</i> = 0 zijn), maar een opdracht: <b>de nieuwe <i>v</i> wordt de oude <i>v</i> plus de verandering <i>a</i>·<i>dt</i></b>. Zo ook <code>x = x + v*dt</code> (verplaatsing in één stapje) en <code>t = t + dt</code> (de klok een stapje verder).</p>
<h3>Uitgewerkt voorbeeld: een auto trekt op</h3>
<p>Een auto trekt op met <i>a</i> = 2,0 m s⁻². We nemen een grote tijdstap, <i>dt</i> = 0,5 s, zodat je het met de hand kunt narekenen. Klik op <b>Stap voor stap</b> en volg wat er per regel gebeurt.</p>
<div data-omgeving="les1a"></div>
<table class="mo-uitwerk"><tr><th>iteratie</th><th><i>v</i> = <i>v</i> + <i>a</i>·<i>dt</i></th><th><i>x</i> = <i>x</i> + <i>v</i>·<i>dt</i></th><th><i>t</i></th></tr>
<tr><td>start</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>0 + 2,0·0,5 = 1,0</td><td>0 + 1,0·0,5 = 0,50</td><td>0,5</td></tr>
<tr><td>2</td><td>1,0 + 2,0·0,5 = 2,0</td><td>0,50 + 2,0·0,5 = 1,50</td><td>1,0</td></tr>
<tr><td>3</td><td>2,0 + 2,0·0,5 = 3,0</td><td>1,50 + 3,0·0,5 = 3,00</td><td>1,5</td></tr></table>
<p>Volgens de formule is <i>x</i> = ½·2,0·1,0² = 1,0 m op <i>t</i> = 1,0 s, maar het model geeft 1,5 m. Dat komt doordat het model in regel 2 al de <b>nieuwe</b> (grotere) <i>v</i> gebruikt voor het hele stapje. <b>De volgorde van de regels doet ertoe.</b> Maak <i>dt</i> kleiner (bijvoorbeeld 0,01) en laat het model opnieuw lopen: het verschil met de formule wordt dan heel klein.</p>
<h3>Let op</h3>
<ul class="mo-letop">
<li>Een kleinere <i>dt</i> is nauwkeuriger, maar het model heeft dan meer iteraties nodig.</li>
<li>Een grootheid die je in een modelregel gebruikt, moet al een waarde hebben: een startwaarde, of hij is in een eerdere regel uitgerekend.</li>
<li>Zie je in de modelregels geen regel waarin <i>v</i> verandert? Dan is <i>v</i> constant (CE 2016-I, Ruimtelift).</li>
</ul>` },
{ id: 2, doelen: ['Je schrijft een stopvoorwaarde met &lt; of &gt;.', 'Je gebruikt Als … Dan … Anders … EindAls.', 'Je laat een situatie halverwege veranderen.'], titel: 'Stoppen en Als … Dan', sub: 'Stopvoorwaarde, < of > (niet =), EN/OF, situatie halverwege veranderen',
  html: () => `
<p>Een model rekent door tot het moet stoppen. Dat regel je met een ${term('stop', 'stopvoorwaarde')}: <code>Als h &lt; 0 Dan Stop EindAls</code>. In het CE staat de stopvoorwaarde soms in de modelregels en soms "in de instellingen van het programma" (stopconditie). Het idee is hetzelfde.</p>
<h3>Gebruik &lt; of &gt;, nooit =</h3>
<p>De hoogte springt per iteratie met <i>v</i>·<i>dt</i>, bijvoorbeeld van 0,04 m naar −0,06 m. De waarde precies 0 komt dan nooit voor, dus <code>Als h = 0</code> is nooit waar en het model rekent eindeloos door ("de steen valt door de grond").</p>
<h3>Twee voorwaarden: EN en OF</h3>
<p>Bij ${term('enof', '<b>EN</b>')} moeten beide voorwaarden waar zijn, bij <b>OF</b> is één genoeg. Een basketbal moet stoppen als hij <b>van bovenaf</b> de hoogte van de ring bereikt: <code>Als y &lt; 3,05 EN vy &lt; 0 Dan Stop EindAls</code> (CE 2022-I). Controleer altijd de start: is de voorwaarde bij de startwaarden al waar? Dan stopt het model meteen.</p>
<h3>De situatie laten veranderen</h3>
<p>Met ${term('alsdan', 'Als … Dan … Anders … EindAls')} verandert het model halverwege iets: de helling wordt vlak (CE 2021-III Kayak-jumping: <code>als s &gt; 17,9 dan alfa = 0 eindals</code>), een parachute gaat open, een motor stopt. Zet zo'n regel <b>vóór</b> de regel waarin de grootheid gebruikt wordt. Langere stukken schrijf je over meerdere regels:</p>
<pre class="mo-code">Als t &lt; 2 Dan
  Fmotor = 30
Anders
  Fmotor = 0
EindAls</pre>
<h3>Uitgewerkt voorbeeld: een vuurpijl</h3>
<p>Een vuurpijl (0,50 kg) wordt recht omhoog geschoten. De motor duwt 2,0 s met 30 N. De pijl ontploft als hij <b>op de terugweg</b> een hoogte van 40 m passeert; dan stopt het model. Omhoog is positief. Bekijk regel 1–5 (de motor) en regel 11 (stoppen met EN). Probeer ook eens <code>Als h &lt; 40 Dan Stop EindAls</code> zonder de EN: het model stopt dan al bij de start.</p>
<div data-omgeving="les2a"></div>
<h3>Let op</h3>
<ul class="mo-letop">
<li>Elke <b>Als</b> sluit je af met <b>EindAls</b>.</li>
<li>Stop nooit met <code>x = 0</code> of <code>h = 0</code>: het model springt met stapjes <i>dt</i> en komt bijna nooit precies op 0 uit, dus het stopt dan nooit. Gebruik <code>h &lt; 0</code>.</li>
<li>Bij een vraag "geef de stopvoorwaarde": noem de grootheid, de grens én de kant (&lt; of &gt;), en kijk of er een tweede voorwaarde nodig is.</li>
<li>Het CE keurt <code>v ≤ 0</code> en <code>v &lt; 0</code> goed, maar <code>v = 0</code> niet (CE 2018-I).</li>
</ul>` },
{ id: 3, doelen: ['Je zet een krachtenmodel op volgens een vast recept.', 'Je kiest een positieve richting en let op de tekens.', 'Je bepaalt de eenheid van een constante zoals k.'], titel: 'Krachten en wrijving', sub: 'Vast recept, positieve richting, k·v², eenheid van k, Teken() en Abs()',
  html: () => `
<p>Bijna elk bewegingsmodel volgt hetzelfde recept. Leer het uit je hoofd: dan herken je in elk CE-model meteen wat er staat en wat er ontbreekt.</p>
<pre class="mo-code">Fw   = k*v^2          ' 1 krachten uitrekenen
Fres = Fz - Fw        ' 2 resulterende kracht
a    = Fres/m         ' 3 tweede wet van Newton
v    = v + a*dt       ' 4 nieuwe snelheid
x    = x + v*dt       ' 5 nieuwe plaats
t    = t + dt         ' 6 klok verder</pre>
<h3>Welke kant is positief?</h3>
<p>In een model kies je de ${term('richting', 'positieve richting')} zelf. Je leest hem af uit de regels. <code>Fres = Fz - Fw</code> betekent: <i>F</i><sub>z</sub> telt positief, dus omlaag is positief. In CE 2021-III (Kayak-jumping) volgt uit <code>Fzlangs = m*g*sin(alfa)</code> dat omlaag langs de helling positief is, dus <i>g</i> = +9,81. Bij de basketbal (CE 2022-I) is <i>y</i> de hoogte, dus omhoog is positief en <i>g</i> = −9,81.</p>
<h3>Luchtweerstand en de eenheid van k</h3>
<p>Vaak is <code>Fw = k*v^2</code> of <code>Fw = 0,5*rho*Cw*A*v^2</code>. De eenheid van <i>k</i> leid je af: [<i>k</i>] = [<i>F</i>]/[<i>v</i>]² = N/(m s⁻¹)² = kg m s⁻² · s² m⁻² = <b>kg m⁻¹</b> (CE 2018-I). Staat er <code>Fw = k*m*g*cos(hoek)</code>, dan heeft <i>k</i> geen eenheid (CE 2017-II).</p>
<h3>Wrijving altijd tegen de beweging in</h3>
<p>Door het kwadraat is <i>k</i>·<i>v</i>² altijd positief, ook als <i>v</i> negatief is. Gooi je een bal omhoog, dan zou de wrijving op de terugweg dus de verkeerde kant op werken. Oplossing: ${term('teken', '<code>Fw = Teken(v)*k*v^2</code> of <code>Fw = k*v*Abs(v)</code>')}.</p>
<h3>Uitgewerkt voorbeeld: een parachutesprong</h3>
<p>Een parachutist (85 kg) springt uit een vliegtuig. Omlaag is positief. Na 12 s gaat de parachute open: <i>k</i> springt van 0,25 naar 30 kg m⁻¹. Kijk naar de (<i>v</i>,<i>t</i>)-grafiek: eerst nadert <i>v</i> een eindsnelheid (<i>F</i><sub>w</sub> = <i>F</i><sub>z</sub>, dus <i>a</i> = 0), na het openen daalt <i>v</i> snel naar een nieuwe, lage eindsnelheid. Zet ook <i>a</i> en <i>F</i><sub>w</sub> in de grafiek.</p>
<div data-omgeving="les3a"></div>
<h3>Uitgewerkt voorbeeld: een bal omhoog gooien</h3>
<p>Omhoog is positief. Door <code>Teken(v)</code> werkt de luchtweerstand op de heenweg omlaag en op de terugweg omhoog. Vervang regel 1 eens door <code>Fw = k*v^2</code> en vergelijk de grafieken (gebruik <b>Grafiek vasthouden</b>).</p>
<div data-omgeving="les3b"></div>
<h3>Let op</h3>
<ul class="mo-letop">
<li>Rekent een model met de snelheid ten opzichte van de lucht, zoals <code>(v - vwind)^2</code>? Bij positieve <i>v</i><sub>wind</sub> wordt <i>v</i> − <i>v</i><sub>wind</sub> kleiner: de wind waait mee (CE 2017-I, Cessna).</li>
<li>Een rolwrijving <i>F</i><sub>rol</sub> is constant; de luchtweerstand hangt van <i>v</i> af.</li>
</ul>` },
{ id: 4, doelen: ['Je splitst een beweging in een x- en een y-richting.', 'Je ontbindt de luchtweerstand in componenten.', 'Je tekent de baan (y tegen x).'], titel: 'Bewegen in twee richtingen', sub: 'x en y apart, vx en vy, luchtweerstand ontbinden, baan',
  html: () => `
<p>Bij een worp splits je de beweging in een horizontale (<i>x</i>) en een verticale (<i>y</i>) beweging. Elke richting krijgt zijn eigen snelheid, versnelling en kracht. De beginsnelheid ontbind je: <code>vx = v*cos(hoek)</code> en <code>vy = v*sin(hoek)</code> (hoek in graden).</p>
<h3>Zonder luchtweerstand</h3>
<p>Horizontaal werkt geen kracht, dus <i>v</i><sub>x</sub> blijft constant. Verticaal werkt alleen de zwaartekracht. Zo is het basketbalmodel van CE 2022-I opgebouwd: <code>dx = vx*dt</code>, <code>x = x + dx</code>, <code>dvy = g*dt</code>, <code>vy = vy + dvy</code>, <code>y = y + vy*dt</code>.</p>
<h3>Met luchtweerstand</h3>
<p>De luchtweerstand hangt af van de totale snelheid <code>v = sqrt(vx^2 + vy^2)</code> en werkt tegen de bewegingsrichting in. Je ontbindt hem met de verhouding van de snelheden (gelijkvormige driehoeken):</p>
<pre class="mo-code">Fw  = 0,5*rho*A*cw*v^2
Fwx = Fw*(vx/v)
Fwy = Fw*(vy/v)
Fx  = -Fwx
Fy  = -Fz - Fwy</pre>
<p>Dit is precies het model van CE 2019-II (Pariser Kanone), waar <code>Fy = … - Fwy</code> moest worden aangevuld.</p>
<h3>Uitgewerkt voorbeeld: kogelstoten</h3>
<p>Een kogel wordt weggestoten vanaf 2,1 m hoogte met 13 m s⁻¹. Het model stopt als de kogel de grond raakt. Verschuif de hoek en de luchtweerstand met de schuifjes. Kies horizontaal <i>x</i> en verticaal <i>y</i>: dan zie je de baan. Kies <i>t</i> horizontaal: dan zie je het (<i>y</i>,<i>t</i>)-diagram.</p>
<div data-omgeving="les4a"></div>
<h3>Let op</h3>
<ul class="mo-letop">
<li>Verander je alleen <i>v</i><sub>x</sub>, dan blijft de hoogste hoogte gelijk en komt de bal verder. Verander je <i>v</i><sub>y</sub>, dan verandert de hoogste hoogte (CE 2022-I, vraag 5).</li>
<li>Met luchtweerstand is de baan niet symmetrisch: het laatste stuk gaat steiler omlaag. In het (<i>y</i>,<i>t</i>)-diagram is de daling langzamer dan de stijging (CE 2019-II, vraag 5).</li>
<li>Stoppen op de grond: <code>Als y &lt; 0 Dan Stop EindAls</code>.</li>
</ul>` },
{ id: 5, doelen: ['Je modelleert een trilling, een baan of een verval.', 'Je volgt energieën in een model.', 'Je herkent dat een model ook een andere "klok" dan t kan hebben.'], titel: 'Andere systemen', sub: 'Massa-veer, energie, gravitatie, verval en afkoelen, grafische modellen',
  html: () => `
<p>Het idee "nieuwe waarde = oude waarde + verandering" werkt voor veel meer dan beweging. Steeds is er een ${term('toestand', 'toestandsgrootheid')} die stap voor stap verandert door een ${term('stroom', 'stroomgrootheid')}.</p>
<table class="mo-uitwerk"><tr><th>situatie</th><th>toestand</th><th>verandering per stap</th></tr>
<tr><td>massa-veersysteem</td><td><i>u</i>, <i>v</i></td><td><code>F = -C*u</code>, <code>a = F/m</code>, <code>v = v + a*dt</code>, <code>u = u + v*dt</code></td></tr>
<tr><td>energie (CE 2017-I Cessna)</td><td><i>E</i><sub>k</sub></td><td><code>Ek = Ek + Pnetto*dt</code>, daarna <code>v = sqrt(2*Ek/m)</code></td></tr>
<tr><td>afgelegde weg als stap (CE 2026-II Phobos)</td><td><i>E</i><sub>k</sub></td><td><code>dEk = -Fw*ds</code>, <code>Ek = Ek + dEk</code>, <code>s = s + ds</code></td></tr>
<tr><td>gravitatie in een baan (CE 2016-II Jupiter)</td><td><i>x</i>, <i>y</i>, <i>v</i><sub>x</sub>, <i>v</i><sub>y</sub></td><td><code>a = G*M/r^2</code>, <code>ax = -a*x/r</code>, <code>ay = -a*y/r</code></td></tr>
<tr><td>radioactief verval</td><td><i>N</i></td><td><code>dN = -ln(2)/thalf*N*dt</code>, <code>N = N + dN</code></td></tr>
<tr><td>afkoelen</td><td><i>T</i></td><td><code>dT = -k*(T - Tomg)*dt</code>, <code>T = T + dT</code></td></tr></table>
<p>Let op de Phobos-opgave: daar is niet de tijd maar de afgelegde weg <i>s</i> de grootheid die per stap met <i>ds</i> toeneemt. Dat mag: het model kiest zelf zijn "klok".</p>
<h3>Uitgewerkt voorbeeld: een massa-veersysteem met demping</h3>
<p>Een blok van 0,50 kg aan een veer (<i>C</i> = 20 N m⁻¹) wordt 10 cm uitgerekt en losgelaten. Controleer met de grafiek dat <i>T</i> = 2π√(<i>m</i>/<i>C</i>) ≈ 0,99 s. Maak <i>b</i> (de demping) groter dan 0 en kijk wat er met de amplitude gebeurt. Zet ook <i>E</i><sub>k</sub>, <i>E</i><sub>v</sub> en <i>E</i><sub>tot</sub> in de grafiek.</p>
<div data-omgeving="les5a"></div>
<h3>Uitgewerkt voorbeeld: een satelliet om de aarde</h3>
<p>Hetzelfde model als Jupiter (CE 2016-II), maar nu met de aarde in de oorsprong. Met <i>x</i> horizontaal en <i>y</i> verticaal zie je de baan. Probeer een andere beginsnelheid <i>vy</i>: bij 3,07·10³ m s⁻¹ is de baan een cirkel (geostationair), anders een ellips.</p>
<div data-omgeving="les5b"></div>
<h3>Grafische modellen lezen</h3>
<p>Het CE laat soms naast het tekstmodel een ${term('grafisch', 'grafisch model')} zien. De symbolen: een <b>rechthoek</b> is een toestandsgrootheid (voorraad), een <b>dikke pijl met kraantje</b> is de stroom die de voorraad verandert, een <b>cirkel</b> is een hulpgrootheid of constante, en een <b>dunne pijl</b> betekent "wordt gebruikt om uit te rekenen". Je mag altijd het tekstmodel gebruiken.</p>` },
{ id: 6, doelen: ['Je past parameters aan tot het model bij metingen past.', 'Je breidt een bestaand model uit.', 'Je leest uitkomsten af uit modelgrafieken.'], titel: 'Model en meting', sub: 'Parameters aanpassen, model uitbreiden, aflezen uit modelgrafieken',
  html: () => `
<p>Een model is pas bruikbaar als het klopt met metingen. Je laat het model lopen en legt de uitkomst naast de meetpunten. Klopt het niet, dan pas je een ${term('parameter')} aan of breid je het model uit.</p>
<h3>Welke parameter moet groter of kleiner?</h3>
<p>Kijk <b>waar</b> in de grafiek model en meting verschillen. Bij een uitrijdende auto (CE 2018-I) is <i>F</i><sub>w</sub> = <i>k</i>·<i>v</i>² + <i>F</i><sub>rol</sub>:</p>
<ul>
<li>bij <b>hoge snelheid</b> (begin) is de invloed van <i>k</i> het grootst. Daalt het model in het begin te snel? Dan is <i>k</i> te groot;</li>
<li>bij <b>lage snelheid</b> (eind) is de invloed van <i>F</i><sub>rol</sub> het grootst. Daalt het model aan het eind te langzaam? Dan is <i>F</i><sub>rol</sub> te klein.</li>
</ul>
<h3>Uitgewerkt voorbeeld: uitrijden van een auto</h3>
<p>Het model en de startwaarden komen uit CE 2018-I. De gele rondjes zijn afgelezen uit de gemeten grafiek (figuur 1 van die opgave). Verschuif <i>k</i> en <i>F</i><sub>rol</sub> tot het model door de meetpunten gaat. Lukt het? Dan klopt dit model.</p>
<div data-omgeving="les6a"></div>
<h3>Het model uitbreiden</h3>
<p>Om ook de uitrij-afstand te berekenen, voeg je toe: <code>x = x + v*dt</code> (met startwaarde <i>x</i> = 0) en de stopvoorwaarde <code>Als v &lt;= 0 Dan Stop EindAls</code>. Dat staat al in het model hierboven: kijk bij <b>Eindwaarden</b>.</p>
<h3>Aflezen uit modelgrafieken</h3>
<ul>
<li>De <b>oppervlakte</b> onder een (<i>v</i>,<i>t</i>)-diagram is de afgelegde afstand (CE 2017-II X-stream: <i>s</i><sub>AB</sub> tot de eerste knik).</li>
<li>De <b>helling</b> (raaklijn) van een (<i>x</i>,<i>t</i>)-diagram is de snelheid; van een (<i>v</i>,<i>t</i>)-diagram de versnelling.</li>
<li>Rijdt de auto met constante snelheid, dan is <i>F</i><sub>motor</sub> = <i>F</i><sub>w</sub> en <i>P</i> = <i>F</i>·<i>v</i> (CE 2018-I, vraag 5).</li>
<li>Bij een (<i>E</i>,<i>t</i>)-diagram: is de totale energie constant, dan is er geen wrijving (CE 2021-III, vraag 7).</li>
</ul>
<h3>Aannames en beperkingen</h3>
<p>Elk model laat iets weg: luchtweerstand, een <i>g</i> die met de hoogte afneemt, een luchtdichtheid die met de hoogte verandert (CE 2019-II), wrijving. Vraagt het CE "waarom wijkt het model af?" of "hoe maak je het realistischer?", zoek dan welke aanname niet klopt en welke regel of startwaarde je daarvoor aanpast.</p>` },
];

/* ───────────── voorbeeldmodellen in de lessen ───────────── */
const OMG = {
  les1s: { titel: 'Spaarpot', regels: `geld = geld + inleg\nweek = week + 1\nAls geld > 100 Dan Stop EindAls`, start: `week = 0\ngeld = 20\ninleg = 5`, x: 'week', y: ['geld'], eenheden: { geld: 'euro' }, schuiven: [{ n: 'inleg', min: 1, max: 20, stap: 1 }] },
  les1a: { titel: 'Auto trekt op (dt = 0,5 s)', regels: `v = v + a*dt\nx = x + v*dt\nt = t + dt\nAls t > 4 Dan Stop EindAls`, start: `t = 0\nx = 0\nv = 0\na = 2,0\ndt = 0,5`, x: 't', y: ['x'], eenheden: { t: 's', x: 'm', v: 'm s⁻¹' } },
  les2a: { titel: 'Vuurpijl', regels: `Als t < 2 Dan\n  Fmotor = 30\nAnders\n  Fmotor = 0\nEindAls\nFz = m*g\nFres = Fmotor - Fz\na = Fres/m\nv = v + a*dt\nh = h + v*dt\nAls h < 40 EN v < 0 Dan Stop EindAls\nt = t + dt`, start: `t = 0\nh = 0\nv = 0\nm = 0,50\ng = 9,81\ndt = 0,01`, x: 't', y: ['h'], eenheden: { t: 's', h: 'm', v: 'm s⁻¹' } },
  les3a: { titel: 'Parachutesprong', regels: `Als t > 12 Dan\n  k = 30\nAnders\n  k = 0,25\nEindAls\nFz = m*g\nFw = k*v^2\nFres = Fz - Fw\na = Fres/m\nv = v + a*dt\nh = h - v*dt\nt = t + dt\nAls h < 0 Dan Stop EindAls`, start: `t = 0\nv = 0\nh = 1500\nm = 85\ng = 9,81\ndt = 0,01`, x: 't', y: ['v'], eenheden: { t: 's', v: 'm s⁻¹', h: 'm', a: 'm s⁻²', Fw: 'N' } },
  les3b: { titel: 'Bal omhoog gooien met luchtweerstand', regels: `Fw = Teken(v)*k*v^2\nFz = m*g\nFres = -Fz - Fw\na = Fres/m\nv = v + a*dt\nh = h + v*dt\nt = t + dt\nAls h < 0 Dan Stop EindAls`, start: `t = 0\nh = 0\nv = 25\nm = 0,15\ng = 9,81\nk = 0,003\ndt = 0,001`, x: 't', y: ['v'], eenheden: { t: 's', v: 'm s⁻¹', h: 'm' } },
  les4a: { titel: 'Kogelstoten', regels: `v = sqrt(vx^2 + vy^2)\nFw = k*v^2\nFwx = Fw*(vx/v)\nFwy = Fw*(vy/v)\nax = -Fwx/m\nay = (-Fz - Fwy)/m\nvx = vx + ax*dt\nvy = vy + ay*dt\nx = x + vx*dt\ny = y + vy*dt\nt = t + dt\nAls y < 0 Dan Stop EindAls`, start: `t = 0\ndt = 0,001\nm = 7,26\ng = 9,81\nFz = m*g\nk = 0,002\nv0 = 13\nhoek = 40\nvx = v0*cos(hoek)\nvy = v0*sin(hoek)\nx = 0\ny = 2,1`, x: 'x', y: ['y'], eenheden: { x: 'm', y: 'm', t: 's' }, schuiven: [{ n: 'hoek', min: 10, max: 80, stap: 1 }, { n: 'k', min: 0, max: 0.2, stap: 0.002 }], as: { xmin: 0, ymin: 0 } },
  les5a: { titel: 'Massa-veersysteem met demping', regels: `F = -C*u - b*v\na = F/m\nv = v + a*dt\nu = u + v*dt\nEk = 0,5*m*v^2\nEv = 0,5*C*u^2\nEtot = Ek + Ev\nt = t + dt\nAls t > 5 Dan Stop EindAls`, start: `t = 0\ndt = 0,001\nm = 0,50\nC = 20\nb = 0\nu = 0,10\nv = 0`, x: 't', y: ['u'], eenheden: { t: 's', u: 'm', v: 'm s⁻¹', Ek: 'J', Ev: 'J', Etot: 'J' }, schuiven: [{ n: 'b', min: 0, max: 2, stap: 0.05 }, { n: 'm', min: 0.1, max: 2, stap: 0.05 }] },
  les5b: { titel: 'Satelliet om de aarde', regels: `r = sqrt(x^2 + y^2)\na = G*M/r^2\nax = -a*x/r\nay = -a*y/r\nvx = vx + ax*dt\nvy = vy + ay*dt\nx = x + vx*dt\ny = y + vy*dt\nt = t + dt\nAls t > 172800 Dan Stop EindAls`, start: `t = 0\ndt = 20\nG = 6,674E-11\nM = 5,972E24\nx = 42,16E6\ny = 0\nvx = 0\nvy = 3,07E3`, x: 'x', y: ['y'], eenheden: { x: 'm', y: 'm', t: 's' }, schuiven: [{ n: 'vy', min: 1500, max: 4200, stap: 10 }], as: {} },
  les6a: { titel: 'Uitrijden van een auto (CE 2018-I)', regels: `Flucht = k * v^2\nFres = Flucht + Frol\na = -Fres / m\ndv = a * dt\nv = v + dv\nx = x + v*dt\nt = t + dt\nAls v <= 0 Dan Stop EindAls`, start: `t = 0\ndt = 0,01\nv = 33,3\nm = 1520\nk = 1,62\nFrol = 76\nx = 0`, x: 't', y: ['v'], eenheden: { t: 's', v: 'm s⁻¹', x: 'm' }, meet: { x: [0, 20, 40, 60, 80, 100, 120, 140, 148], y: [33.3, 26, 20.5, 16, 11.8, 8, 4.6, 1.3, 0], naam: 'metingen (afgelezen uit figuur 1)' }, schuiven: [{ n: 'k', min: 0.1, max: 2, stap: 0.02 }, { n: 'Frol', min: 0, max: 400, stap: 1 }], as: { xmin: 0, xmax: 200, ymin: 0, ymax: 35 } },
};

/* ───────────── CE-modellen (exacte kopieën van de examenpagina's) ───────────── */
const CE = [
{ id: '2016-1', jaar: 2016, tv: 1, titel: 'Ruimtelift?', vragen: '5 t/m 10', mv: '7 en 8', vb: ['vb161-05', 'vb161-06', 'vb161-07'], cv: ['cv161-07', 'cv161-08', 'cv161-09'],
  wat: 'Een lift klimt met constante snelheid langs een kabel naar een geostationaire satelliet. Het model berekent hoeveel brandstof de lift verbruikt.',
  soort: ['uitleggen wat een modelregel berekent', 'een modelregel aanvullen', 'aan de modelregels zien dat v constant is', 'redeneren met de modelregels'],
  model: { regels: `rx = Ra + x\nmtot = m_lift + m_brandstof\nFg = G * Ma * mtot / rx^2\nFmpz = mtot * 4*pi^2 *rx / (24*3600)^2\nFmotor = Fg - Fmpz\ndx = v * dt\nx = x + dx\ndW = Fmotor * dx\ndm_brandstof = …\nm_brandstof= m_brandstof - dm_brandstof\nals x > 4,0E7   Dan stop Eindals\nt = t + dt`,
    start: `t = 0\ndt = 10\nRa = 6,371E6\nMa = 5,972E24\nG = 6,6726E-11\nm_lift = 1000\nm_brandstof = 10000\nverbrandingswarmte = 30E6\nx = 0\nv = 27,8`, x: 'x', y: ['m_brandstof'], eenheden: { x: 'm', m_brandstof: 'kg' },
    opl: { 9: 'dm_brandstof = dW / verbrandingswarmte' },
    uitleg: { 1: 'afstand tot het middelpunt van de aarde', 3: 'gravitatiekracht op lift + brandstof', 4: 'benodigde middelpuntzoekende kracht om mee te draaien met de aarde (T = 24 h)', 5: 'kracht die de motor moet leveren', 8: 'arbeid van de motor in één stapje dx', 9: 'hoeveel brandstof daarvoor verbrand wordt (vraag 7)', 10: 'brandstof die over is' } },
  tip: 'Vul regel 9 aan en laat het model lopen. Bij 10·10³ kg brandstof moet er 1,2·10³ kg over zijn (figuur 4). Verander daarna m_brandstof in 5000 (vraag 8).' },
{ id: '2016-2', jaar: 2016, tv: 2, titel: 'Jupiter ‘fly-by’', vragen: '12 t/m 20', mv: '17, 18 en 20', vb: ['vb162-06', 'vb162-07', 'vb162-08', 'vb162-09'], cv: ['cv162-09', 'cv162-10', 'cv162-11', 'cv162-12', 'cv162-13'],
  wat: 'Een ruimteverkenner zwaait langs Jupiter en krijgt daardoor extra snelheid. Model 3 rekent de baan uit met de gravitatiekracht in x- en y-richting, terwijl Jupiter zelf beweegt.',
  soort: ['startwaarde aanvullen (massa opzoeken)', 'modelregel aanvullen', 'uitleggen waarom met (x − xj) gerekend wordt', 'uitkomst van het model controleren met een formule'],
  model: { regels: `r =  ((x - xj)^2 + y^2)^0,5\na =  G*M/r^2\nax = -a*(x - xj)/r\nay = -a*y/r\nvx = vx + ax*dt\nvy = vy + ay*dt\nx = x + vx*dt\ny = y + vy*dt\nxj = …\nt = t + dt\nals t > 2,4E4 dan stop eindals`,
    start: `G = 6,67E-11\nM = …\nvx = 1,44E4\nvy = 2,49E4\nx = -6,7034E7\ny = -2,234E8\nxj = 0\nvj = -1,3E4\nt = 0\ndt = 5`, x: 't', y: ['vx', 'vy'], eenheden: { t: 's', vx: 'm s⁻¹', vy: 'm s⁻¹', x: 'm', y: 'm' },
    opl: { 9: 'xj = xj + vj*dt' }, oplStart: { 2: 'M = 1,90E27' },
    uitleg: { 1: 'afstand tussen verkenner en Jupiter (Jupiter staat op x = xj, y = 0)', 2: 'gravitatieversnelling door Jupiter', 3: 'x-component, gericht naar Jupiter toe', 9: 'Jupiter beweegt mee (vraag 17)' }, extraRegel: 'De regel "als t > 2,4E4 dan stop eindals" is toegevoegd: in het CE staat het aantal stappen in de instellingen.' },
  tip: 'Vul M (BiNaS) en de regel voor xj aan. Kies x horizontaal en y verticaal om de baan te zien, of vx en vy tegen t zoals figuur 5.' },
{ id: '2017-1', jaar: 2017, tv: 1, titel: 'Cessna', vragen: '4 t/m 10', mv: '8, 9 en 10', vb: ['vb171-04', 'vb171-05', 'vb171-06', 'vb171-07'], cv: ['cv171-07', 'cv171-08', 'cv171-09', 'cv171-10', 'cv171-11'],
  wat: 'Een vliegtuigje start op de startbaan. Het model rekent met de kinetische energie: het netto vermogen maakt Ek elke stap groter. Het model stopt als de liftkracht groter wordt dan de zwaartekracht.',
  soort: ['modelregel aanvullen (Ek)', 'uitleggen waarom met (v − vwind) gerekend wordt', 'tegenwind of meewind afleiden uit het teken', 'grafiek schetsen bij een andere startwaarde'],
  model: { regels: `Fz = m*g\nFlift = klift*(v - vwind)^2\nFwlucht = kw*(v - vwind)^2\nFw = Fwlucht + Frol\nAls Flift > Fz dan stop Eindals\nPnetto = Pm - Fw*v\nEk = …\nv = sqrt(2*Ek/m)\nds = v*dt\ns = s + ds\nt = t + dt`,
    start: `Frol = 910\nklift = 5,68\nkw = 0,913\nvwind = +5\nm = 710\ng = 9,81\nPm= 74000\nEk = 0\nv = 0\ns = 0\nt = 0\ndt = 0,001`, x: 't', y: ['v'], eenheden: { t: 's', v: 'm s⁻¹', s: 'm', Ek: 'J' },
    opl: { 7: 'Ek = Ek + Pnetto*dt' }, max: 60000, uitleg: { 2: 'liftkracht hangt af van de snelheid ten opzichte van de lucht', 5: 'stopconditie: het vliegtuig komt los van de grond', 6: 'vermogen dat overblijft voor het versnellen', 7: 'energie neemt elke stap toe met Pnetto·dt (vraag 8)', 8: 'snelheid uit de kinetische energie' } },
  tip: 'Vul de regel voor Ek aan. Let op: met vwind = +5 (meewind) haalt de Cessna de snelheid om los te komen niet: het model stopt dan niet vanzelf. Zet vwind = 0 (windstil, figuur 5 A) en houd de grafiek vast; zet daarna vwind = -10 (tegenwind, B): zo kun je vraag 10 controleren.' },
{ id: '2017-2', jaar: 2017, tv: 2, titel: 'X-stream', vragen: '6 t/m 11', mv: '8, 9 en 10', vb: ['vb172-04', 'vb172-05', 'vb172-06'], cv: ['cv172-08', 'cv172-09'],
  wat: 'Een waterglijbaan met een bijna verticaal stuk, een schuin stuk en een horizontaal stuk. Het model verdeelt de baan in drie delen met Als … Dan.',
  soort: ['betekenis en eenheid van een parameter (k)', 'afstand bepalen als oppervlakte onder de (v,t)-grafiek', 'model uitbreiden met regel, startwaarde en stopvoorwaarde'],
  model: { regels: `sAC = sAB + sBC\nals sAC > s > sAB dan hoek = 75/2 eindals\nals s > sAC dan hoek = 0 eindals\nFvooruit = m*g*sin(hoek)\nFw = k*m*g*cos(hoek)\nFres = Fvooruit - Fw\na = Fres / m\nv = v + a*dt\ns = s + v*dt\nt = t + dt\nals t > 2,5 dan stop eindals`,
    start: `hoek = 75\nsAB = 2,00\nsBC = 7,00\ns = 0\nv = 0\nt = 0\ndt = 0,001\nm = 70\ng = 9,81\nk = 0,21`, x: 't', y: ['v'], eenheden: { t: 's', v: 'm s⁻¹', s: 'm' },
    uitleg: { 2: 'op het middenstuk BC is de helling half zo steil (twee voorwaarden tegelijk)', 3: 'na C is de baan horizontaal', 5: 'wrijving evenredig met de normaalkracht: k heeft geen eenheid (vraag 8)' } },
  tip: 'Zoek de sAB waarbij v in C gelijk is aan 11 m s⁻¹ (figuur 5). Breid daarna het model uit voor buisdeel CD (vraag 10).' },
{ id: '2018-1', jaar: 2018, tv: 1, titel: 'Uitrijden van een auto', vragen: '1 t/m 5', mv: '2 t/m 5', vb: ['vb181-02', 'vb181-03', 'vb181-04'], cv: ['cv181-05', 'cv181-06', 'cv181-07', 'cv181-08'],
  wat: 'Een auto rijdt uit met luchtweerstand k·v² en rolweerstand Frol. Het model past nog niet bij de metingen.',
  soort: ['eenheid van k afleiden', 'parameters groter of kleiner kiezen', 'modelregel en stopvoorwaarde toevoegen', 'vermogen bepalen uit de modelgrafiek'],
  model: { regels: `Flucht = k * v^2\nFres = Flucht + Frol\na = -Fres / m\ndv = a * dt\nv = v + dv\nt = t + dt`,
    start: `t = 0\ndt = 0,01\nv = 33,3\nm = 1520\nk = 1,62\nFrol = 76`, x: 't', y: ['v'], eenheden: { t: 's', v: 'm s⁻¹' }, max: 20000,
    meet: { x: [0, 20, 40, 60, 80, 100, 120, 140, 148], y: [33.3, 26, 20.5, 16, 11.8, 8, 4.6, 1.3, 0], naam: 'metingen (afgelezen uit figuur 1)' }, schuiven: [{ n: 'k', min: 0.1, max: 2, stap: 0.02 }, { n: 'Frol', min: 0, max: 400, stap: 1 }], as: { xmin: 0, xmax: 200, ymin: 0, ymax: 35 },
    uitleg: { 3: 'min-teken: de kracht remt de auto af', 6: 'geen stopvoorwaarde: het model rekent 200 s door (in het CE een instelling)' }, extraRegel: 'Het model rekent 20 000 stappen (200 s); in het CE staat dat in de instellingen.' },
  tip: 'Pas k en Frol aan tot het model door de meetpunten gaat (vraag 3). Voeg daarna x = x + v*dt en een stopvoorwaarde toe (vraag 4).' },
{ id: '2019-2', jaar: 2019, tv: 2, titel: 'Pariser Kanone', vragen: '1 t/m 7', mv: '4 t/m 7', vb: ['vb192-02', 'vb192-03', 'vb192-04', 'vb192-05'], cv: ['cv192-05', 'cv192-06', 'cv192-07', 'cv192-08'],
  wat: 'De baan van een granaat met luchtwrijving, als combinatie van een x- en een y-beweging.',
  soort: ['stopconditie beschrijven', 'term in de regel voor Fy aanvullen', 'startwaarde A berekenen', 'welk diagram het (y,t)-diagram is', 'beperkingen van het model'],
  model: { regels: `'luchtwrijving:'\nv = sqrt(vx^2 + vy^2)\nFw = 0,5*rho*A*cw*v^2\n'beweging in de x-richting:'\nFwx = Fw*(vx/v)\nFx = -Fwx\nax = Fx/m\nvx = vx + ax*dt\nx = x + vx*dt\n'beweging in de y-richting:'\nFwy = Fw*(vy/v)\nFy = … - Fwy\nay = Fy/m\nvy = vy + ay*dt\ny = y + vy*dt\nt = t + dt\n'stopconditie:'\nals … dan stop eindals`,
    start: `t = 0\ndt = 0,1\ng = 9,81\nm = 106\nFz = m*g\nrho = 1,28\nv = 1640\nhoek = 33 'in graden'\nx = 0\ny = 19\nvx = v*cos(hoek)\nvy = v*sin(hoek)\ncw = 0,18\nA = …`, x: 'x', y: ['y'], eenheden: { x: 'm', y: 'm', t: 's' },
    opl: { 12: 'Fy = -Fz - Fwy', 18: 'als y < 0 dan stop eindals' }, oplStart: { 14: 'A = pi*0,10^2' },
    uitleg: { 2: 'totale snelheid', 3: 'grootte van de luchtwrijving', 5: 'x-component van de wrijving (gelijkvormige driehoeken)', 12: 'zwaartekracht en wrijving werken allebei omlaag zolang de granaat stijgt (vraag 4)', 18: 'stoppen als de granaat de grond raakt' } },
  tip: 'Vul de drie open plekken aan (vraag 4). Vergelijk daarna het (y,x)- en het (y,t)-diagram (vraag 5).' },
{ id: '2021-3', jaar: 2021, tv: 3, titel: 'Kayak-jumping', vragen: '1 t/m 7', mv: '5, 6 en 7', vb: ['vb213-02', 'vb213-03', 'vb213-04', 'vb213-05'], cv: ['cv213-06', 'cv213-07', 'cv213-08'],
  wat: 'Een kajak glijdt van een helling, over een vlak stuk en een schans op. Met Als … Dan verandert de hellingshoek langs de baan.',
  soort: ['formule voor Fn en v aanvullen', 'teken van g kiezen uit de modelregels', 'arbeid van de wrijving uit een (E,t)-diagram', 'uitleggen dat de luchtweerstand verwaarloosd is'],
  model: { regels: `als s > 17,9 dan alfa = 0 eindals\nals s > 20 dan alfa = -42 eindals\nFzlangs = m*g*sin(alfa)\nFn = …\nFw = f*Fn\nFres = Fzlangs - Fw\na = Fres / m\nv = …\ns = s + v*dt\nals s > 23,8 dan stop eindals\nt = t + dt`,
    start: `t = 0 (s)\ndt = 0,001 (s)\ns = 0 (m)\nv = 0 (m s-1)\nm = 69 + 14,5 (kg)\nalfa = 42 (º)\ng = … (m s-2)\nf = 0,25`, x: 't', y: ['v'], eenheden: { t: 's', v: 'm s⁻¹', s: 'm' },
    opl: { 4: 'Fn = m*g*cos(alfa)', 8: 'v = v + a*dt' }, oplStart: { 7: 'g = 9,81 (m s-2)' },
    uitleg: { 1: 'na 17,9 m is de baan horizontaal', 2: 'na 20 m gaat de baan omhoog: de helling werkt nu tegen', 3: 'component van Fz langs de baan; omlaag langs de baan is positief' } },
  tip: 'Vul Fn, v en g aan (vraag 5). Probeer ook g = −9,81: wat gebeurt er dan?' },
{ id: '2022-1', jaar: 2022, tv: 1, titel: 'Vrije worp bij basketbal', vragen: '1 t/m 5', mv: '3, 4 en 5', vb: ['vb221-02', 'vb221-03', 'vb221-04'], cv: ['cv221-06', 'cv221-07', 'cv221-08', 'cv221-09'],
  wat: 'De baan van een basketbal na een vrije worp, zonder luchtweerstand, als x- en y-beweging.',
  soort: ['twee stopvoorwaarden geven', 'resultaat koppelen aan de situatie (score)', 'variatie in vx of vy herkennen in de baan'],
  model: { regels: `dx = vx*dt\nx = x + dx\ndvy = g*dt\nvy = vy + dvy\ndy = vy*dt\ny = y + dy\nt = t + dt\nals … dan stop eindals`,
    start: `x = 0,35 (m)\ny = 2,32 (m)\nvx = 4,6 (m s-1)\nvy = 5,4 (m s-1)\ng = -9,81 (m s-2)\nt = 0 (s)\ndt = 0,0001 (s)`, x: 'x', y: ['y'], eenheden: { x: 'm', y: 'm', t: 's' },
    opl: { 8: 'als y < 3,05 en vy < 0 dan stop eindals' }, schuiven: [{ n: 'vx', min: 3.6, max: 5.6, stap: 0.1 }, { n: 'vy', min: 4.4, max: 6.4, stap: 0.1 }], as: { xmin: 0, xmax: 5, ymin: 0, ymax: 4 },
    uitleg: { 3: 'g is negatief: omhoog is positief', 8: 'in het CE staan de twee stopvoorwaarden in de instellingen; hier als modelregel (vraag 3)' } },
  tip: 'Vul de stopvoorwaarde in. Houd de grafiek vast en verschuif dan alleen vx of alleen vy: vergelijk met figuur 6 (vraag 5).' },
{ id: '2022-2', jaar: 2022, tv: 2, titel: 'Massa meten in de ruimte', vragen: '1 t/m 7', mv: '4 t/m 7', vb: ['vb222-02', 'vb222-03', 'vb222-04', 'vb222-05'], cv: ['cv222-06', 'cv222-07', 'cv222-08', 'cv222-09', 'cv222-10'],
  wat: 'Een stoel aan twee voorgespannen veren trilt; uit de trillingstijd volgt de massa. Het CE laat alleen de uitkomsten van het model zien, niet het model zelf.',
  soort: ['maximale snelheid uit een (x,t)-diagram', 'formule voor de veerenergie kiezen', 'uitleggen waarom de veerenergie niet 0 wordt', 'energieverlies door wrijving'],
  eigen: true,
  model: { regels: `uL = u0 + x\nuR = u0 - x\nFveer = C*uR - C*uL\nFw = Fwr*Teken(v)\nFres = Fveer - Fw\na = Fres/m\nv = v + a*dt\nx = x + v*dt\nEk = 0,5*m*v^2\nEv = 0,5*C*(uL^2 + uR^2)\nEt = Ek + Ev\nt = t + dt\nals t > 11 dan stop eindals`,
    start: `t = 0\ndt = 0,001\nm = 80\nC = 200\nu0 = 0,50\nx = 0,375\nv = 0\nFwr = 0`, x: 't', y: ['x'], eenheden: { t: 's', x: 'm', v: 'm s⁻¹', Ek: 'J', Ev: 'J', Et: 'J' }, schuiven: [{ n: 'Fwr', min: 0, max: 20, stap: 0.5 }],
    uitleg: { 1: 'uitrekking linker veer (voorgespannen met u0)', 2: 'uitrekking rechter veer', 3: 'de veren trekken elk een kant op: samen −2C·x', 4: 'constante wrijving tegen de beweging in (vraag 7)', 10: 'antwoord B van vraag 5: beide veren hebben energie' } },
  tip: 'Dit model hebben wij zelf gemaakt bij de opgave (het CE geeft alleen de grafieken). Zet Ek, Ev en Et in de grafiek. Maak Fwr groter dan 0 en kijk naar Et (vraag 7).' },
{ id: '2023-2', jaar: 2023, tv: 2, titel: 'Fietshelm', vragen: '1 t/m 7', mv: '5, 6 en 7', vb: ['vb232-02', 'vb232-03', 'vb232-04', 'vb232-05', 'vb232-06'], cv: ['cv232-06', 'cv232-07', 'cv232-08'],
  wat: 'Een plaat valt op piepschuim. De kracht van het piepschuim hangt op twee manieren af van de indrukking: Als … Dan … Anders over meerdere regels.',
  soort: ['constante berekenen uit twee modelregels', 'regel voor Fres aanvullen (tekens)', 'simulaties met elkaar vergelijken'],
  model: { regels: `Als x < 0,001 Dan\n  Fp = C*x\nAnders\n  Fp = 19,8/(0,020 - x)^0,9\nEindAls\nFz = m*g\nFres = …\na = Fres/m\nv = v + a*dt\nx = x + v*dt\nAls v < 0 Dan\n  stop\nEindAls\nt = t + dt`,
    start: `x = 0 (m)\nv = 5,42 (m s-1)\nm = 1,0 (kg)\ng = 9,81 (m s-2)\nt = 0 (s)\ndt = 10^-5 (s)\nC = … (N m-1)`, x: 't', y: ['v'], eenheden: { t: 's', v: 'm s⁻¹', x: 'm', a: 'm s⁻²' },
    opl: { 7: 'Fres = Fz - Fp' }, oplStart: { 7: 'C = 7,0E5 (N m-1)' },
    uitleg: { 1: 'kleine indrukking: kracht evenredig met x', 4: 'grotere indrukking: andere formule', 7: 'Fz omlaag positief, Fp tegengesteld (vraag 6)', 11: 'stoppen zodra de plaat terugveert' } },
  tip: 'Bereken C (vraag 5) en vul regel 7 in. Zet daarna a in de grafiek: waar is de versnelling het grootst?' },
{ id: '2026-2', jaar: 2026, tv: 2, titel: 'Sporen op Phobos', vragen: '6 t/m 10', mv: '8, 9 en 10', vb: ['vb262-05', 'vb262-06', 'vb262-07', 'vb262-08'], cv: ['cv262-10', 'cv262-11', 'cv262-12', 'cv262-13'],
  wat: 'Een rotsblok glijdt over het bolvormige oppervlak van Phobos. Model 2 rekent niet in tijdstappen maar in stapjes ds langs het spoor.',
  soort: ['modelregels van twee modellen vergelijken', 'waarde aflezen uit een modelgrafiek', 'grenssnelheid berekenen (FN = 0)'],
  model: { regels: `v = sqrt(2*Ek/m)\nFmpz = m*v^2/R\nFN = Fz - Fmpz\nFw = f*FN\ndEk = -Fw*ds\nEk = Ek + dEk\ns = s + ds\nals Ek < 0 dan stop eindals`,
    start: `s = 0 (m)\nds = 10 (m)\nf = 0,25\nm = 1,0E4 (kg)\nR = 1,11E4 (m)\ng = 5,7E-3 (m s-2)\nFz = m*g (N)\nv = 7,5 (m s-1)\nEk = 0,5*m*v^2 (J)`, x: 's', y: ['Ek'], eenheden: { s: 'm', Ek: 'J', v: 'm s⁻¹' }, schuiven: [{ n: 'v', min: 7.0, max: 7.9, stap: 0.01 }],
    uitleg: { 2: 'deel van Fz dat nodig is voor de cirkelbaan', 3: 'normaalkracht: kleiner naarmate v groter is', 5: 'energieverlies over één stapje ds (arbeid van de wrijving)', 8: 'stoppen zodra de kinetische energie op is' } },
  tip: 'Laat het model lopen en lees bij Eindwaarden de lengte van het spoor af. Zoek met het schuifje de beginsnelheid voor precies één ronde: s = 6,9·10⁴ m (vraag 9).' },
];
const ZONDER = ['2017-I, 2018-II (Schippers tegen Wüst: vereenvoudigd model zonder modelregels)', '2021-I (Planck: modelstudie zonder modelregels)'];

/* ───────────── zelf bouwen: opdrachten met controle ───────────── */
const BOUW = [
  { id: 'b1', titel: 'Vallende steen', tekst: 'Een steen valt vanuit stilstand van een toren van 45 m. Er is geen luchtweerstand. Bouw een model met <i>t</i>, <i>h</i> (hoogte) en <i>v</i> dat stopt als de steen de grond raakt.', vraag: 'Hoe lang duurt de val?', naam: 't', eenheid: 's',
    ref: { regels: 'v = v + g*dt\nh = h - v*dt\nt = t + dt\nAls h < 0 Dan Stop EindAls', start: 't = 0\nh = 45\nv = 0\ng = 9,81\ndt = 0,001' }, hint: 'Startwaarden: t = 0, h = 45, v = 0, g = 9,81, dt = 0,001. Modelregels: v = v + g*dt, h = h − v*dt, t = t + dt en een stopvoorwaarde.' },
  { id: 'b2', titel: 'Steen met luchtweerstand', tekst: 'Dezelfde steen (2,0 kg) valt nu van 300 m hoogte, met luchtweerstand <i>F</i><sub>w</sub> = <i>k</i>·<i>v</i>² met <i>k</i> = 0,020 kg m⁻¹. Omlaag is positief voor <i>v</i>.', vraag: 'Met welke snelheid komt de steen op de grond?', naam: 'v', eenheid: 'm s⁻¹',
    ref: { regels: 'Fz = m*g\nFw = k*v^2\nFres = Fz - Fw\na = Fres/m\nv = v + a*dt\nh = h - v*dt\nt = t + dt\nAls h < 0 Dan Stop EindAls', start: 't = 0\nh = 300\nv = 0\nm = 2,0\ng = 9,81\nk = 0,020\ndt = 0,001' }, hint: 'Gebruik het vaste recept: Fz, Fw, Fres, a, v, h, t. Controle: de eindsnelheid ligt vlak bij √(m·g/k).' },
  { id: 'b3', titel: 'Auto trekt op', tekst: 'Een auto (1200 kg) trekt op vanuit stilstand met een constante motorkracht van 3,0 kN. De luchtweerstand is <i>k</i>·<i>v</i>² met <i>k</i> = 0,40 kg m⁻¹ en de rolweerstand is 200 N. Het model moet stoppen bij 100 km h⁻¹.', vraag: 'Hoe lang duurt het om 100 km h⁻¹ te halen?', naam: 't', eenheid: 's',
    ref: { regels: 'Fw = k*v^2 + Frol\nFres = Fm - Fw\na = Fres/m\nv = v + a*dt\nt = t + dt\nAls v > 100/3,6 Dan Stop EindAls', start: 't = 0\nv = 0\nm = 1200\nFm = 3000\nk = 0,40\nFrol = 200\ndt = 0,001' }, hint: 'Reken 100 km h⁻¹ om naar m s⁻¹ (of schrijf 100/3,6 in de stopvoorwaarde).' },
  { id: 'b4', titel: 'Koffie koelt af', tekst: 'Koffie van 80 °C koelt af in een kamer van 20 °C. Per seconde daalt de temperatuur met 0,0020·(<i>T</i> − <i>T</i><sub>omg</sub>) °C. Het model moet stoppen als de koffie kouder is dan 40 °C.', vraag: 'Na hoeveel minuten is de koffie 40 °C?', naam: 't', eenheid: 's', toon: x => (x / 60).toFixed(1).replace('.', ',') + ' min',
    ref: { regels: 'dT = -k*(T - Tomg)*dt\nT = T + dT\nt = t + dt\nAls T < 40 Dan Stop EindAls', start: 't = 0\nT = 80\nTomg = 20\nk = 0,0020\ndt = 1' }, hint: 'Toestandsgrootheid T: T = T + dT met dT = −k·(T − Tomg)·dt. Kies dt = 1 s.' },
  { id: 'b5', titel: 'Radioactief verval', tekst: 'Een bron bevat 1,0·10¹² kernen jodium-131 (<i>t</i><sub>½</sub> = 8,0 dag). Reken in dagen (<i>dt</i> = 0,01 dag). Het model stopt na 30 dagen.', vraag: 'Hoeveel kernen zijn er dan nog over?', naam: 'N', eenheid: '',
    ref: { regels: 'dN = -ln(2)/thalf*N*dt\nN = N + dN\nt = t + dt\nAls t >= 30 Dan Stop EindAls', start: 't = 0\nN = 1,0E12\nthalf = 8,0\ndt = 0,01' }, hint: 'Per stap vervalt het deel ln(2)/t½·dt van de kernen: dN = −ln(2)/thalf*N*dt.' },
];

/* ───────────── stijl voor de tabbladen ───────────── */
const CSS = `
body.mo-breed main{max-width:1180px}
.mo-doelen{border:1px solid rgba(120,200,160,.35);background:rgba(120,200,160,.07);border-radius:10px;padding:8px 14px;margin:10px 0 14px}.mo-doelen ul{margin:4px 0 0;padding-left:20px}.mo-doelen li{margin:2px 0}
#moTabs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}
#moTabs button{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.35);backdrop-filter:blur(6px);font-weight:700}
#moTabs button.aan{background:rgba(217,130,118,.85);border-color:#D98276;color:#fff}
#moInhoud{color:#e6edf3}
.mo-pagina{background:rgba(13,17,23,.86);border:1px solid #30363d;border-radius:14px;padding:18px 20px;backdrop-filter:blur(4px)}
.mo-pagina h2{margin:.2rem 0 .6rem}
.mo-pagina h3{margin:1.2rem 0 .4rem;font-size:1.12rem;color:#f6dc9c}
.mo-pagina p,.mo-pagina li{line-height:1.55}
.mo-pagina code,.mo-code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.88em;background:#0d1117;border:1px solid #30363d;border-radius:5px;padding:1px 5px}
.mo-code{display:block;white-space:pre;padding:8px 12px;overflow-x:auto;line-height:1.5}
.mo-lesnav{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}
.mo-lesnav button{background:transparent;color:#e6edf3;border:1px solid #30363d;font-size:.9rem;padding:6px 12px}
.mo-lesnav button.aan{background:#1f6feb;border-color:#1f6feb;color:#fff}
.mo-uitwerk{border-collapse:collapse;margin:8px 0;font-size:.92rem}
.mo-uitwerk th,.mo-uitwerk td{border:1px solid #30363d;padding:4px 10px;text-align:left}
.mo-uitwerk th{background:#161b22;color:#9da7b3}
.mo-letop li{margin:3px 0}
.mo-begrip{display:grid;grid-template-columns:minmax(150px,220px) 1fr;gap:6px 16px;border-top:1px solid #21262d;padding:8px 0}
.mo-begrip b{color:#f6dc9c}
.mo-celijst{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin:10px 0 16px}
.mo-celijst button{text-align:left;background:rgba(22,27,34,.9);color:#e6edf3;border:1px solid #30363d;padding:10px 12px;font-weight:400}
.mo-celijst button b{display:block}
.mo-celijst button small{color:#9da7b3}
.mo-celijst button.aan{border-color:#D98276;box-shadow:0 0 0 1px #D98276}
.mo-paginas img{display:block;max-width:100%;margin:10px auto;border-radius:6px;background:#fff}
.mo-paginas{max-width:900px;margin:0 auto}
.mo-zijkop{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.mo-zijkop button{font-size:.9rem;padding:7px 13px}
.mo-tag{display:inline-block;font-size:.78rem;padding:1px 8px;border-radius:99px;border:1px solid #30363d;color:#9da7b3;margin:2px 4px 2px 0}
.mo-controle{margin:8px 0}
`;
function stijl() { if (document.getElementById('mo-tab-stijl')) return; const s = document.createElement('style'); s.id = 'mo-tab-stijl'; s.textContent = CSS; document.head.appendChild(s); }

/* ───────────── helpers ───────────── */
const docent = () => /[?&]docent=1/.test(location.search);
function plaatsOmgevingen(root) {
  root.querySelectorAll('[data-omgeving]').forEach(d => { const c = OMG[d.dataset.omgeving]; if (c && window.MODEL) MODEL.omgeving(d, Object.assign({}, c)); });
}
function vulIn(tekst, opl) { // vervang regels (1-based) door de oplossing
  const r = tekst.split('\n'); Object.entries(opl || {}).forEach(([n, t]) => { r[n - 1] = t; }); return r.join('\n');
}

/* ───────────── tab: uitleg ───────────── */
let lesNu = 'begrippen';
function tabUitleg(el) {
  const knop = (id, t) => `<button data-les="${id}" class="${lesNu === id ? 'aan' : ''}">${t}</button>`;
  let h = `<div class="mo-pagina"><div class="mo-lesnav">${knop('begrippen', 'Begrippen')}${LESSEN.map(l => knop(String(l.id), `Les ${l.id} · ${l.titel}`)).join('')}</div><div data-r="les"></div></div>`;
  el.innerHTML = h;
  const toonLes = () => {
    const vak = el.querySelector('[data-r="les"]');
    if (lesNu === 'begrippen') {
      vak.innerHTML = `<h2>Begrippen bij modelleren</h2><p>Deze woorden kom je tegen in de lessen, in de modelleeromgeving en in het CE. In de lessen staan ze <span class="mo-term">zo onderstreept</span>: houd je muis erop voor de uitleg.</p>
        ${BEGRIPPEN.map(b => `<div class="mo-begrip"><b>${b[1]}</b><span>${b[2]}</span></div>`).join('')}
        <h3>De taal van de modelleeromgeving</h3>
        <table class="mo-uitwerk"><tr><th>schrijf je</th><th>betekent</th></tr>
        <tr><td><code>v = v + a*dt</code></td><td>nieuwe <i>v</i> wordt oude <i>v</i> + <i>a</i>·<i>dt</i></td></tr>
        <tr><td><code>* / ^</code></td><td>keer, gedeeld door, tot de macht (<code>v^2</code> = <i>v</i>²)</td></tr>
        <tr><td><code>sqrt(x)</code></td><td>wortel van <i>x</i> (ook <code>x^0,5</code>)</td></tr>
        <tr><td><code>sin(hoek)</code>, <code>cos(hoek)</code></td><td>hoek in graden</td></tr>
        <tr><td><code>pi</code>, <code>ln(2)</code>, <code>exp(x)</code></td><td>π, natuurlijke logaritme, e<sup>x</sup></td></tr>
        <tr><td><code>Teken(v)</code>, <code>Abs(v)</code></td><td>+1 of −1, grootte zonder teken</td></tr>
        <tr><td><code>6,67E-11</code> of <code>6,67*10^-11</code></td><td>6,67·10⁻¹¹</td></tr>
        <tr><td><code>Als h &lt; 0 Dan Stop EindAls</code></td><td>stopvoorwaarde</td></tr>
        <tr><td><code>Als … EN … Dan</code>, <code>Als … OF … Dan</code></td><td>twee voorwaarden</td></tr>
        <tr><td><code>' tekst</code></td><td>commentaar: het model slaat dit over</td></tr></table>
        <p class="mo-klein">Een decimale komma en een punt mogen allebei. Hoofdletters maken uit voor de namen van grootheden (<i>m</i> en <i>M</i> zijn verschillend), niet voor Als, Dan, EindAls en Stop.</p>`;
    } else {
      const L = LESSEN.find(l => String(l.id) === lesNu);
      vak.innerHTML = `<h2>Les ${L.id} · ${L.titel}</h2><p class="mo-klein">${L.sub}</p><div class="mo-doelen"><b>🎯 Leerdoelen</b><ul>${L.doelen.map(d => '<li>' + d + '</li>').join('')}</ul></div>${L.html()}
        <div class="mo-zijkop">${L.id > 1 ? `<button class="ghost" data-naar="${L.id - 1}">← Les ${L.id - 1}</button>` : ''}<button data-oefen="v6h17-${L.id}">Oefen les ${L.id}</button>${L.id < LESSEN.length ? `<button class="ghost" data-naar="${L.id + 1}">Les ${L.id + 1} →</button>` : ''}</div>`;
      plaatsOmgevingen(vak);
      vak.querySelectorAll('[data-naar]').forEach(b => b.onclick = () => { lesNu = b.dataset.naar; tabUitleg(el); scrollTo(0, 0); });
      vak.querySelectorAll('[data-oefen]').forEach(b => b.onclick = () => kiesTab('oefen'));
    }
  };
  el.querySelectorAll('[data-les]').forEach(b => b.onclick = () => { lesNu = b.dataset.les; tabUitleg(el); });
  toonLes();
}

/* ───────────── tab: CE-modellen ───────────── */
let ceNu = null;
function tabCE(el) {
  let h = `<div class="mo-pagina"><h2>Modellen uit de centrale examens</h2>
    <p>Alle opgaven met een computermodel uit de centrale examens natuurkunde vwo van 2016 tot en met 2026. Bij elke opgave zie je de <b>examenpagina's</b> precies zoals ze in het examen stonden, het <b>model om zelf te laten lopen</b> (open plekken invullen!) en het <b>correctievoorschrift</b>.</p>
    <div class="mo-celijst">${CE.map(c => `<button data-ce="${c.id}" class="${ceNu === c.id ? 'aan' : ''}"><b>${c.titel}</b><small>vwo ${c.jaar}, ${c.tv}e tijdvak · vragen ${c.vragen}</small></button>`).join('')}</div>
    <p class="mo-klein">Wat het CE bij modellen vraagt, in volgorde van hoe vaak: een modelregel of startwaarde aanvullen · een stopvoorwaarde geven · betekenis en eenheid van een parameter · een parameter groter of kleiner kiezen · een grafiek koppelen aan een andere startwaarde · het model uitbreiden · aflezen uit de modelgrafiek. In 2019-I, 2021-II, 2022-III, 2023-I, 2024, 2025 en 2026-I zat geen computermodel in het examen.</p>
    <div data-r="ce"></div></div>`;
  el.innerHTML = h;
  el.querySelectorAll('[data-ce]').forEach(b => b.onclick = () => { ceNu = b.dataset.ce; tabCE(el); el.querySelector('[data-r="ce"]').scrollIntoView({ behavior: 'smooth' }); });
  if (!ceNu) return;
  const c = CE.find(x => x.id === ceNu), vak = el.querySelector('[data-r="ce"]');
  const m = c.model;
  const opl = { regels: vulIn(m.regels, m.opl), start: vulIn(m.start, m.oplStart) };
  const heeftGat = m.opl || m.oplStart;
  vak.innerHTML = `<h3>${c.titel} · vwo ${c.jaar}, ${c.tv}e tijdvak</h3>
    <p>${c.wat}</p>
    <p>${c.soort.map(s => `<span class="mo-tag">${s}</span>`).join('')}</p>
    <div class="mo-zijkop"><button data-d="ex">Examenpagina's (vragen ${c.vragen})</button><button class="ghost" data-d="mod">Het model laten lopen</button><button class="ghost" data-d="cv">Correctievoorschrift</button></div>
    <div data-p="ex" class="mo-paginas">${c.vb.map((p, i) => `<img loading="lazy" src="modelleren/ce/${p}.webp" alt="Examen vwo ${c.jaar}-${c.tv}, pagina ${i + 1} van de opgave ${esc(c.titel)}">`).join('')}
      <p class="mo-klein">Bron: centraal examen natuurkunde vwo ${c.jaar}, ${c.tv}e tijdvak (CvTE). De uitwerkbijlage staat niet op de site.</p></div>
    <div data-p="mod" hidden>
      <div class="mo-melding i" style="margin:8px 0">${c.eigen ? '<b>Let op:</b> ' : ''}${c.tip}${m.extraRegel ? ' <span class="mo-klein">(' + m.extraRegel + ')</span>' : ''}${heeftGat ? ' Open plekken (…) moet je eerst invullen; met <b>Toon de oplossing</b> komt het antwoord uit het correctievoorschrift erin.' : ''}</div>
      <div data-r="omg"></div></div>
    <div data-p="cv" hidden class="mo-paginas"><p class="mo-klein">Probeer de vragen eerst zelf. Het correctievoorschrift kan ook andere opgaven van hetzelfde examen bevatten.</p>${c.cv.map(p => `<img loading="lazy" src="modelleren/ce/${p}.webp" alt="Correctievoorschrift vwo ${c.jaar}-${c.tv}">`).join('')}</div>`;
  let omgKlaar = false;
  vak.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
    vak.querySelectorAll('[data-d]').forEach(x => x.classList.toggle('ghost', x !== b));
    vak.querySelectorAll('[data-p]').forEach(p => p.hidden = p.dataset.p !== b.dataset.d);
    if (b.dataset.d === 'mod' && !omgKlaar) {
      omgKlaar = true;
      MODEL.omgeving(vak.querySelector('[data-r="omg"]'), { titel: `Model ${c.titel} (CE ${c.jaar}-${c.tv})`, regels: m.regels, start: m.start, x: m.x, y: m.y, eenheden: m.eenheden, meet: m.meet, schuiven: m.schuiven, as: m.as, max: m.max, uitlegRegels: m.uitleg, oplossing: heeftGat ? opl : null, opslaan: 'ce-' + c.id });
    }
  });
}

/* ───────────── tab: zelf bouwen ───────────── */
function tabBouw(el) {
  el.innerHTML = `<div class="mo-pagina"><h2>Zelf een model bouwen</h2>
    <p>Kies een opdracht, bouw het model in de lege omgeving en laat het lopen. Met <b>Controleer</b> kijkt de site of je uitkomst klopt. Je werk blijft op dit apparaat bewaard. Kom je er niet uit, kijk dan eerst bij de hint, dan pas bij de uitwerking.</p>
    <div class="mo-celijst">${BOUW.map((b, i) => `<button data-b="${i}"><b>${i + 1}. ${b.titel}</b><small>${b.vraag}</small></button>`).join('')}<button data-b="vrij"><b>Vrij bouwen</b><small>Je eigen model, zonder opdracht</small></button></div>
    <div data-r="opdr"></div><div data-r="omg"></div></div>`;
  let api = null, keuze = null;
  const kies = k => {
    keuze = k; el.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('aan', b.dataset.b === String(k)));
    const B = k === 'vrij' ? null : BOUW[k];
    el.querySelector('[data-r="opdr"]').innerHTML = B ? `<h3>${k + 1}. ${B.titel}</h3><p>${B.tekst}</p><p><b>${B.vraag}</b> Gebruik voor de gevraagde grootheid de naam <code>${B.naam}</code>.</p>
      <div class="mo-zijkop"><button data-c>Controleer</button><button class="ghost" data-h>Hint</button><button class="ghost" data-u>Uitwerking</button></div><div class="mo-controle" data-r="uit"></div>` : '<h3>Vrij bouwen</h3><p>Schrijf hieronder je eigen model. Begin met de startwaarden, dan de modelregels, en vergeet de stopvoorwaarde niet.</p>';
    const div = document.createElement('div'); el.querySelector('[data-r="omg"]').replaceWith(div); div.dataset.r = 'omg';
    api = MODEL.omgeving(div, { titel: B ? 'Jouw model: ' + B.titel : 'Jouw model', regels: B ? '' : 't = t + dt\nAls t > 10 Dan Stop EindAls', start: B ? '' : 't = 0\ndt = 0,01', opslaan: 'bouw-' + (B ? B.id : 'vrij'), x: 't' });
    if (!B) return;
    const uit = el.querySelector('[data-r="uit"]');
    el.querySelector('[data-c]').onclick = () => {
      const r = api.lopen(), ref = MODEL.draai(B.ref.regels, B.ref.start).eind[B.naam];
      if (r.fout) { uit.innerHTML = '<div class="mo-melding f">Je model geeft nog een foutmelding (zie hierboven).</div>'; return; }
      const w = r.eind ? r.eind[B.naam] : undefined;
      if (w === undefined) { uit.innerHTML = `<div class="mo-melding f">In je model komt geen grootheid <code>${B.naam}</code> voor.</div>`; return; }
      if (!r.gestopt) { uit.innerHTML = '<div class="mo-melding f">Je model stopt niet uit zichzelf. Voeg een stopvoorwaarde toe.</div>'; return; }
      const ok = Math.abs(w - ref) <= 0.02 * Math.abs(ref);
      const toon = x => B.toon ? B.toon(x) : MODEL.getal(x, 3) + (B.eenheid ? ' ' + B.eenheid : '');
      uit.innerHTML = ok ? `<div class="mo-melding g">Goed! Jouw model geeft ${B.naam} = ${toon(w)}.</div>` : `<div class="mo-melding f">Jouw model geeft ${B.naam} = ${toon(w)}. Dat klopt nog niet (meer dan 2 % ernaast). Controleer de startwaarden, de tekens en de stopvoorwaarde.</div>`;
    };
    el.querySelector('[data-h]').onclick = () => { uit.innerHTML = `<div class="mo-melding i">${B.hint}</div>`; };
    el.querySelector('[data-u]').onclick = () => {
      uit.innerHTML = `<div class="mo-melding i">Een mogelijke uitwerking:<pre class="mo-code">' startwaarden\n${esc(B.ref.start)}\n\n' modelregels\n${esc(B.ref.regels)}</pre>Uitkomst: ${B.naam} = ${B.toon ? B.toon(MODEL.draai(B.ref.regels, B.ref.start).eind[B.naam]) : MODEL.getal(MODEL.draai(B.ref.regels, B.ref.start).eind[B.naam], 3) + (B.eenheid ? ' ' + B.eenheid : '')}.</div>`;
    };
  };
  el.querySelectorAll('[data-b]').forEach(b => b.onclick = () => kies(b.dataset.b === 'vrij' ? 'vrij' : +b.dataset.b));
  kies(0);
}

/* ───────────── tabbladen op de hoofdstukpagina ───────────── */
const TABS = [['uitleg', 'Uitleg'], ['ce', 'CE-modellen'], ['bouw', 'Zelf bouwen'], ['oefen', 'Oefenen']];
let tabNu = null;
function kiesTab(t) {
  tabNu = t; try { sessionStorage.setItem('mo-tab', t); } catch (e) {}
  const tabs = document.getElementById('moTabs'), inh = document.getElementById('moInhoud'), g = document.getElementById('blokken'), ex = document.getElementById('menuExtra');
  if (!tabs) return;
  tabs.querySelectorAll('button').forEach(b => b.classList.toggle('aan', b.dataset.t === t));
  const oefen = t === 'oefen';
  g.style.display = oefen ? '' : 'none'; if (ex) ex.style.display = oefen ? '' : 'none'; inh.style.display = oefen ? 'none' : '';
  if (oefen) { inh.innerHTML = ''; return; }
  stijl(); if (window.MODEL) MODEL.stijl();
  if (t === 'uitleg') tabUitleg(inh); else if (t === 'ce') tabCE(inh); else tabBouw(inh);
}
function menu(h) {
  const g = document.getElementById('blokken'); if (!g) return;
  let tabs = document.getElementById('moTabs'), inh = document.getElementById('moInhoud');
  document.body.classList.toggle('mo-breed', !!(h && h.tabs));
  if (!h || !h.tabs) {
    if (tabs) tabs.remove(); if (inh) inh.remove(); g.style.display = ''; const ex = document.getElementById('menuExtra'); if (ex) ex.style.display = ''; return;
  }
  stijl();
  if (!tabs) {
    tabs = document.createElement('div'); tabs.id = 'moTabs'; g.parentNode.insertBefore(tabs, document.getElementById('menuExtra') || g);
    inh = document.createElement('div'); inh.id = 'moInhoud'; g.parentNode.insertBefore(inh, g.nextSibling);
  }
  tabs.innerHTML = TABS.map(([id, t]) => `<button data-t="${id}">${t}</button>`).join('');
  tabs.querySelectorAll('button').forEach(b => b.onclick = () => kiesTab(b.dataset.t));
  let t = tabNu; if (!t) { try { t = sessionStorage.getItem('mo-tab'); } catch (e) {} }
  kiesTab(t || 'uitleg');
}

window.MODELLEREN = { menu, kiesTab, BEGRIPPEN, LESSEN, CE, BOUW, OMG };
})();
