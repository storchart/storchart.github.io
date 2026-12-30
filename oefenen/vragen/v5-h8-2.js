/* Individueel oefenen – VWO 5 · H8 Energie · §8.2 Arbeid en energieomzetting
   Bron: Polaris natuurkunde vwo 5, blz. 76–77. Opbouw en sjabloonformaat: zie v5-h8-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
window.OEFENSETS['v5h8-2'] = {
  titel: '§8.2 Arbeid en energieomzetting',
  boek: 'Polaris vwo 5, §8.2 (blz. 76–77)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Begrippen, formules en eenheden die letterlijk in de tekst staan.',
    items: [
    { id: 't01', v: 'Met welke formule bereken je de arbeid van een constante kracht in de richting van de verplaatsing?', o: ['<i>W</i> = <i>Fs</i>', '<i>W</i> = <i>F</i>/<i>s</i>', '<i>W</i> = ½<i>Fs</i>', '<i>W</i> = <i>Ft</i>'], a: 0, uitleg: 'De arbeid is het product van de kracht en de verplaatsing waarover die kracht werkt: <i>W</i> = <i>Fs</i>.' },
    { id: 't02', v: 'Wat is de eenheid van arbeid?', o: ['joule (J)', 'newton (N)', 'watt (W)', 'newtonmeter per seconde'], a: 0, uitleg: 'Arbeid is een hoeveelheid energie: eenheid joule (J).' },
    { id: 't03', v: 'Wat stelt de <i>s</i> voor in <i>W</i> = <i>Fs</i>?', o: ['De verplaatsing waarover de kracht werkt', 'De snelheid', 'De tijd', 'De totale afgelegde weg van de hele beweging'], a: 0, uitleg: '<i>s</i> is de verplaatsing (in m) waarover de kracht werkt.' },
    { id: 't04', v: 'Welk symbool gebruik je voor arbeid?', o: ['<i>W</i>', '<i>A</i>', '<i>E</i>', '<i>P</i>'], a: 0, uitleg: 'Arbeid: <i>W</i> (van het Engelse <i>work</i>). Let op: de eenheid watt heeft ook het symbool W.' },
    { id: 't05', v: 'Een kraan hijst een kist omhoog. Welke kracht verricht arbeid op de kist?', o: ['De spankracht van de kabel', 'De normaalkracht', 'De zwaartekracht van de kraan', 'Er wordt geen arbeid verricht'], a: 0, uitleg: 'De spankracht van de kabel werkt over een afstand op de kist en verricht arbeid.' },
    { id: 't06', v: 'Je versnelt op een fiets. Waaraan is de arbeid van je spierkracht gelijk?', o: ['Aan de toename van de kinetische energie plus de warmte die ontstaat', 'Aan de toename van de kinetische energie, want warmte telt niet als arbeid', 'Alleen aan de warmte', 'Aan de chemische energie die je spieren uit je voedsel hebben gehaald'], a: 0, uitleg: '<i>W</i><sub>spier</sub> = ΔE<sub>k</sub> + Q (zie voorbeeld 2).' },
    { id: 't07', v: 'Wat gebeurt er altijd als een kracht arbeid verricht?', o: ['Er wordt energie omgezet', 'De snelheid neemt toe', 'Er ontstaat warmte', 'De kracht wordt kleiner'], a: 0, uitleg: 'Als een kracht arbeid verricht, wordt er altijd energie omgezet.' },
    { id: 't08', v: 'Hoe heet de arbeid die de weerstandskrachten verrichten?', o: ['Wrijvingsarbeid', 'Weerstandsenergie', 'Remenergie', 'Negatieve energie'], a: 0, uitleg: 'De arbeid van weerstandskrachten heet wrijvingsarbeid.' },
    { id: 't09', v: 'Waarom is de wrijvingsarbeid negatief?', o: ['De weerstandskrachten zijn tegengesteld gericht aan de verplaatsing', 'Door de wrijving verdwijnt er energie, en verlies geef je aan met een min', 'De weerstandskracht is kleiner dan de spierkracht van de fietser', 'De snelheid neemt af'], a: 0, uitleg: 'Een kracht tegengesteld aan de verplaatsing verricht negatieve arbeid.' },
    { id: 't10', v: 'Wanneer verricht een kracht negatieve arbeid?', o: ['Als de kracht en de verplaatsing tegengesteld zijn', 'Als de kracht kleiner is dan de tegenwerkende kracht', 'Als het voorwerp stilstaat', 'Als de kracht omhoog werkt, tegen de zwaartekracht in'], a: 0, uitleg: 'Kracht en verplaatsing tegengesteld → negatieve arbeid.' },
    { id: 't11', v: 'Hoe hangt de veerkracht af van de uitrekking?', o: ['Recht evenredig: de (<i>F</i><sub>v</sub>,<i>u</i>)-grafiek is een rechte lijn door de oorsprong', 'Omgekeerd evenredig: hoe groter de uitrekking, hoe kleiner de veerkracht', 'Kwadratisch: bij een twee keer zo grote uitrekking wordt de kracht 4×', 'De veerkracht is constant'], a: 0, uitleg: 'Bij een veer is <i>F</i><sub>v</sub> recht evenredig met <i>u</i>.' },
    { id: 't12', v: 'Hoe groot is de gemiddelde veerkracht als je een veer uitrekt tot de veerkracht <i>F</i><sub>eind</sub> is?', o: ['½<i>F</i><sub>eind</sub>', '<i>F</i><sub>eind</sub>', '2<i>F</i><sub>eind</sub>', '¼<i>F</i><sub>eind</sub>'], a: 0, uitleg: 'De veerkracht neemt gelijkmatig toe van 0 tot <i>F</i><sub>eind</sub>, dus het gemiddelde is ½<i>F</i><sub>eind</sub>.' },
    { id: 't13', v: 'Met welke formule bereken je de arbeid van de veerkracht?', o: ['<i>W</i> = ½<i>F</i><sub>eind</sub><i>u</i>', '<i>W</i> = <i>F</i><sub>eind</sub><i>u</i>', '<i>W</i> = ½<i>F</i><sub>eind</sub><i>u</i>²', '<i>W</i> = 2<i>F</i><sub>eind</sub><i>u</i>'], a: 0, uitleg: '<i>W</i> = <i>F</i><sub>gem</sub>·<i>u</i> = ½<i>F</i><sub>eind</sub><i>u</i>.' },
    { id: 't14', v: 'Hoe bepaal je de arbeid als de kracht <b>niet</b> constant is?', o: ['Met de oppervlakte onder de (<i>F</i>,<i>s</i>)-grafiek', 'Met de steilheid van de (<i>F</i>,<i>s</i>)-grafiek', 'Met de grootste kracht maal de verplaatsing', 'Met de raaklijn aan het eind van de grafiek'], a: 0, uitleg: 'Arbeid = oppervlakte onder de (<i>F</i>,<i>s</i>)- of (<i>F</i>,<i>u</i>)-grafiek.' },
    { id: 't15', v: 'De (<i>F</i>,<i>u</i>)-grafiek is geen rechte lijn. Hoe vind je dan de oppervlakte?', o: ['Hokjes tellen en vermenigvuldigen met de oppervlakte van één hokje', 'De hoogste waarde van de kracht vermenigvuldigen met de uitrekking', 'Een raaklijn tekenen en daarvan de steilheid in het eindpunt bepalen', 'Dat kan niet'], a: 0, uitleg: 'Tel de hokjes onder de grafiek en vermenigvuldig met de waarde van één hokje (bijv. 0,50 N × 0,010 m = 0,0050 J).' },
    { id: 't16', v: 'Welke eenheid krijg je als je newton vermenigvuldigt met meter?', o: ['joule', 'watt', 'pascal', 'newton per meter'], a: 0, uitleg: '1 N × 1 m = 1 N m = 1 J.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eén formule invullen of omschrijven, met omrekenen van eenheden.',
    templates: [
    { id: 'b-w', titel: '<i>W</i> = <i>Fs</i>', gen(H) {
        const o = H.kies([{ t: 'Je duwt een winkelwagen met een constante kracht van {F} N over een afstand van {s}.', F: [15, 60], s: [8, 40, 'm'] }, { t: 'Een sleepboot trekt een schip met een kracht van {F} N over {s}.', F: [2e4, 9e4], s: [0.5, 3, 'km'] }, { t: 'Je trekt een la open met een kracht van {F} N over {s}.', F: [5, 20], s: [20, 45, 'cm'] }]);
        const F = H.n(o.F[0], o.F[1], 2), s = H.n(o.s[0], o.s[1], 2); const sm = s.v * ({ m: 1, km: 1000, cm: 0.01 })[o.s[2]];
        const W = F.v * sm, sig = 2, eh = W > 5e4 ? H.kies(['kJ', 'MJ']) : 'J';
        return { tekst: o.t.replace('{F}', F.t).replace('{s}', s.t + ' ' + o.s[2]) + ' De kracht werkt in de richting van de verplaatsing.<br>Bereken de arbeid die deze kracht verricht.', antw: W, dim: 'E', sig, eenheid: eh,
          uitleg: H.uitw([`<i>F</i> = ${F.t} N`, `<i>s</i> = ${s.t} ${o.s[2]}${o.s[2] !== 'm' ? ' = ' + H.f(sm, 2) + ' m' : ''}`], '<i>W</i>', [`<i>W</i> = <i>Fs</i> = ${F.t} × ${H.f(sm, 2)} = ${H.f(W, 3)} J`]) }; } },
    { id: 'b-f', titel: '<i>F</i> uit <i>W</i>', gen(H) {
        const s = H.n(2.0, 50, 2), Fr = H.r(20, 800); const W = H.n(Fr * s.v, Fr * s.v, 2); const F = W.v / s.v, sig = 2;
        return { tekst: `Een kracht verricht ${W.t} J arbeid op een voorwerp dat ${s.t} m wordt verplaatst in de richting van de kracht.<br>Bereken de grootte van de kracht.`, antw: F, dim: 'F', sig, eenheid: 'N',
          uitleg: H.uitw([`<i>W</i> = ${W.t} J`, `<i>s</i> = ${s.t} m`], '<i>F</i>', ['<i>W</i> = <i>Fs</i> → <i>F</i> = <i>W</i>/<i>s</i>', `<i>F</i> = ${W.t} / ${s.t} = ${H.f(F, 3)} N`]) }; } },
    { id: 'b-s', titel: '<i>s</i> uit <i>W</i>', gen(H) {
        const F = H.n(50, 900, 2), sr = H.r(0.5, 40); const W = H.n(F.v * sr, F.v * sr, 2); const s = W.v / F.v, sig = 2, eh = s < 1 ? 'cm' : 'm';
        return { tekst: `Een constante kracht van ${F.t} N verricht ${W.t} J arbeid. De kracht werkt in de richting van de verplaatsing.<br>Bereken over welke afstand de kracht werkt.`, antw: s, dim: 'L', sig, eenheid: eh,
          uitleg: H.uitw([`<i>F</i> = ${F.t} N`, `<i>W</i> = ${W.t} J`], '<i>s</i>', ['<i>s</i> = <i>W</i>/<i>F</i>', `<i>s</i> = ${W.t} / ${F.t} = ${H.f(s, 3)} m`]) }; } },
    { id: 'b-ww', titel: 'Wrijvingsarbeid (negatief)', gen(H) {
        const Fw = H.n(20, 400, 2), s = H.n(10, 300, 2); const W = -Fw.v * s.v, sig = 2;
        return { tekst: `Op een rijdende kar werkt een constante weerstandskracht van ${Fw.t} N. De kar legt ${s.t} m af.<br>Bereken de wrijvingsarbeid. Let op het teken!`, antw: W, dim: 'E', sig, eenheid: H.kies(['J', 'kJ']),
          uitleg: H.uitw([`<i>F</i><sub>w</sub> = ${Fw.t} N (tegengesteld aan de verplaatsing)`, `<i>s</i> = ${s.t} m`], '<i>W</i><sub>w</sub>', ['De weerstandskracht is tegengesteld aan de verplaatsing, dus de arbeid is negatief', `<i>W</i><sub>w</sub> = −<i>F</i><sub>w</sub><i>s</i> = −${Fw.t} × ${s.t} = ${H.f(W, 3)} J`]) }; } },
    { id: 'b-veer', titel: '<i>W</i> = ½<i>F</i><sub>eind</sub><i>u</i>', gen(H) {
        const F = H.n(2.0, 40, 2), u = H.n(2.0, 15, 2); const um = u.v / 100, W = 0.5 * F.v * um, sig = 2;
        return { tekst: `Je rekt een veer ${u.t} cm uit. De veerkracht is dan ${F.t} N.<br>Bereken de arbeid die je daarbij verricht.`, antw: W, dim: 'E', sig, eenheid: W < 0.1 ? 'mJ' : 'J',
          uitleg: H.uitw([`<i>F</i><sub>eind</sub> = ${F.t} N`, `<i>u</i> = ${u.t} cm = ${H.f(um, 2)} m`], '<i>W</i>', ['De kracht neemt gelijkmatig toe: <i>F</i><sub>gem</sub> = ½<i>F</i><sub>eind</sub>', `<i>W</i> = ½<i>F</i><sub>eind</sub><i>u</i> = ½ × ${F.t} × ${H.f(um, 2)} = ${H.f(W, 3)} J`, '<span class="let">Let op: niet <i>F</i><sub>eind</sub> × <i>u</i>, want de kracht was niet de hele tijd zo groot.</span>']) }; } },
    { id: 'b-q', titel: 'Warmte door wrijving', gen(H) {
        const Fw = H.n(30, 600, 2), s = H.n(5.0, 80, 2); const Q = Fw.v * s.v, sig = 2;
        return { tekst: `Een krat wordt met constante snelheid ${s.t} m over de vloer geschoven. De wrijvingskracht is ${Fw.t} N.<br>Bereken hoeveel warmte er daarbij ontstaat.`, antw: Q, dim: 'E', sig, eenheid: H.kies(['J', 'kJ']),
          uitleg: H.uitw([`<i>F</i><sub>w</sub> = ${Fw.t} N`, `<i>s</i> = ${s.t} m`], 'Q', ['De wrijvingsarbeid wordt omgezet in warmte: Q = <i>F</i><sub>w</sub><i>s</i>', `Q = ${Fw.t} × ${s.t} = ${H.f(Q, 3)} J`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Redeneren: kies het goede antwoord én de goede reden.',
    items: [
    { id: 'u01', v: 'Je duwt een kar met dezelfde kracht over een twee keer zo grote afstand. Wat gebeurt er met de arbeid?', o: ['2× zo groot', '4× zo groot', 'Gelijk', '½× zo groot'], a: 0, fb: [null, '<i>W</i> = <i>Fs</i> is recht evenredig met <i>s</i>.', 'Een grotere afstand geeft meer arbeid.', 'Andersom.'], uitleg: '<i>W</i> = <i>Fs</i>: <i>s</i> 2× zo groot → <i>W</i> 2× zo groot.' },
    { id: 'u02', v: 'Je rekt een veer twee keer zo ver uit. Wat gebeurt er met de arbeid die je verricht?', o: ['4× zo groot', '2× zo groot', 'Gelijk', '√2× zo groot'], a: 0, fb: [null, 'Ook <i>F</i><sub>eind</sub> wordt 2× zo groot, want <i>F</i> is evenredig met <i>u</i>.', 'Meer uitrekken kost meer arbeid.', 'Kijk naar ½<i>F</i><sub>eind</sub><i>u</i>: beide factoren verdubbelen.'], uitleg: '<i>W</i> = ½<i>F</i><sub>eind</sub><i>u</i> en <i>F</i><sub>eind</sub> is evenredig met <i>u</i>, dus 2 × 2 = 4. Dat klopt met E<sub>v</sub> = ½<i>Cu</i>².' },
    { id: 'u03', type: 'twee', v: 'Een fietser trekt op met een constante trapkracht. Na 20 m is de arbeid van de trapkracht groter dan de kinetische energie die hij heeft gekregen.<br><b>Is dit mogelijk?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Een deel van de arbeid wordt door de weerstandskrachten omgezet in warmte', 'Een deel van de arbeid verdwijnt doordat de fietser steeds sneller gaat', 'De kinetische energie is altijd groter dan de arbeid, want de fiets rolt mee', 'De trapkracht verricht negatieve arbeid'], a2: 0,
      fb1: [null, 'Kijk naar voorbeeld 2: <i>W</i> = E<sub>k</sub> + Q.'], fb2: [null, 'Energie verdwijnt niet.', 'Niet als er weerstand is.', 'De trapkracht werkt in de richting van de beweging: positieve arbeid.'],
      uitleg: '<i>W</i><sub>trap</sub> = E<sub>k</sub> + Q. Door weerstand ontstaat warmte, dus E<sub>k</sub> &lt; <i>W</i><sub>trap</sub>.' },
    { id: 'u04', type: 'twee', v: 'Een kist schuift over de vloer en komt tot stilstand door wrijving.<br><b>Is de arbeid van de wrijvingskracht positief of negatief?</b>', o1: ['Positief', 'Negatief', 'Nul'], a1: 1,
      o2: ['De wrijvingskracht is tegengesteld aan de verplaatsing', 'De kist verliest energie, dus is alle arbeid negatief', 'De wrijvingskracht is kleiner dan de zwaartekracht', 'De kist staat aan het eind stil'], a2: 0,
      fb2: [null, 'Het teken hangt af van de richting van kracht en verplaatsing.', 'Dat heeft er niets mee te maken.', 'Het gaat om de richting van de kracht ten opzichte van de verplaatsing.'],
      uitleg: 'Kracht tegengesteld aan de verplaatsing → negatieve arbeid. De bewegingsenergie wordt omgezet in warmte.' },
    { id: 'u05', type: 'twee', v: 'Een kraan hijst een kist met <b>constante snelheid</b> omhoog. Verwaarloos de luchtweerstand.<br><b>Waar wordt de arbeid van de spankracht in omgezet?</b>', o1: ['Zwaarte-energie', 'Kinetische energie', 'Warmte'], a1: 0,
      o2: ['De snelheid is constant, dus E<sub>k</sub> verandert niet; de kist komt hoger', 'De kist beweegt, dus wordt het kinetische energie', 'Bij elke kracht ontstaat warmte', 'De spankracht is gelijk aan de zwaartekracht, dus verricht hij geen arbeid'], a2: 0,
      fb2: [null, 'De kist beweegt wel, maar de snelheid verandert niet: E<sub>k</sub> blijft gelijk.', 'Zonder weerstand ontstaat er geen warmte.', 'De spankracht werkt over een afstand in de bewegingsrichting: die verricht wél arbeid.'],
      uitleg: '<i>W</i><sub>span</sub> = ΔE<sub>z</sub> = <i>mgh</i>.' },
    { id: 'u06', v: 'Wat stelt de oppervlakte onder een (<i>F</i>,<i>s</i>)-grafiek voor?', o: ['De arbeid', 'De snelheid', 'Het vermogen', 'De veerconstante'], a: 0, fb: [null, 'Snelheid hoort bij de steilheid van een (<i>s</i>,<i>t</i>)-grafiek.', 'Vermogen is arbeid per seconde.', 'De veerconstante is de steilheid van de (<i>F</i>,<i>u</i>)-grafiek.'], uitleg: 'Oppervlakte = <i>F</i> × <i>s</i> = arbeid.' },
    { id: 'u07', v: 'Wat stelt de <b>steilheid</b> van een rechte (<i>F</i><sub>v</sub>,<i>u</i>)-grafiek van een veer voor?', o: ['De veerconstante <i>C</i>', 'De arbeid', 'De veerenergie', 'De uitrekking'], a: 0, fb: [null, 'De arbeid is de oppervlakte, niet de steilheid.', 'Ook de veerenergie is een oppervlakte.', 'De uitrekking staat op de horizontale as.'], uitleg: 'Steilheid = Δ<i>F</i>/Δ<i>u</i> = <i>C</i> in N m⁻¹.' },
    { id: 'u08', type: 'twee', v: 'Twee elastiekjes worden even ver uitgerekt. Elastiek A heeft een rechte (<i>F</i>,<i>u</i>)-grafiek, elastiek B een grafiek die eerst steil loopt en daarna afvlakt. Bij de eindrek is de kracht bij beide even groot.<br><b>Welk elastiek levert de meeste arbeid?</b>', o1: ['A', 'B', 'Evenveel'], a1: 1,
      o2: ['De oppervlakte onder de bolle grafiek van B is groter', 'Bij A is de kracht aan het eind het grootst', 'De eindkracht is gelijk, dus de arbeid ook', 'Een rechte lijn geeft altijd de meeste arbeid'], a2: 0,
      fb2: [null, 'De eindkracht is bij beide gelijk.', 'De arbeid hangt af van de hele grafiek, niet alleen van het eindpunt.', 'Vergelijk de oppervlaktes.'],
      uitleg: 'Arbeid = oppervlakte. Een grafiek die eerst steil stijgt en dan afvlakt ligt overal boven de rechte lijn naar hetzelfde eindpunt: meer oppervlakte.' },
    { id: 'u09', v: 'Je schuift een kast met constante snelheid over de vloer. Hoe verhoudt de arbeid van jouw duwkracht zich tot de wrijvingsarbeid?', o: ['Even groot, maar tegengesteld van teken', 'Jouw arbeid is groter, anders beweegt de kast niet', 'Jouw arbeid is kleiner', 'Beide zijn nul, want de snelheid is constant'], a: 0, fb: [null, 'Bij constante snelheid is de duwkracht gelijk aan de wrijvingskracht.', 'Dan zou de kast versnellen.', 'Er wordt wel degelijk arbeid verricht.'], uitleg: 'Constante snelheid: <i>F</i><sub>duw</sub> = <i>F</i><sub>w</sub>, dus <i>W</i><sub>duw</sub> = −<i>W</i><sub>w</sub>. Al jouw arbeid wordt warmte.' },
    { id: 'u10', type: 'twee', v: 'Een steentje wordt met een elastiek weggeschoten (zie voorbeeld 3). Je rekt het elastiek verder uit.<br><b>Wat gebeurt er met de snelheid van het steentje?</b>', o1: ['Groter', 'Kleiner', 'Gelijk'], a1: 0,
      o2: ['De oppervlakte onder de (<i>F</i>,<i>u</i>)-grafiek wordt groter, dus de veerkracht verricht meer arbeid', 'De veerconstante van het elastiek wordt groter als je het verder uitrekt, dus de snelheid ook', 'Het steentje wordt lichter', 'De kracht op het steentje is aan het eind van het schieten even groot als eerst, namelijk nul'], a2: 0,
      fb2: [null, 'De veerconstante hoort bij het elastiek en verandert niet door verder uit te rekken.', 'De massa verandert niet.', 'Bij een grotere uitrekking is de eindkracht juist groter.'],
      uitleg: 'Meer uitrekking → meer oppervlakte → meer arbeid → meer E<sub>k</sub> → grotere snelheid.' },
    { id: 'u11', v: 'Een gewichtheffer houdt een halter 5 seconden stil boven zijn hoofd. Hoeveel arbeid verricht zijn spierkracht op de halter in die 5 seconden?', o: ['0 J', 'Positieve arbeid, want hij spant zijn spieren', 'Negatieve arbeid', 'Dat hangt af van de massa'], a: 0, fb: [null, 'Hij wordt wel moe, maar er is geen verplaatsing van de halter.', 'Er is geen verplaatsing.', 'Zonder verplaatsing is er geen arbeid.'], uitleg: '<i>W</i> = <i>Fs</i> met <i>s</i> = 0, dus <i>W</i> = 0 J.' },
    { id: 'u12', type: 'twee', v: 'Een parachutist daalt met constante snelheid.<br><b>Welke energieomzetting vindt plaats?</b>', o1: ['Zwaarte-energie → warmte', 'Zwaarte-energie → kinetische energie', 'Kinetische energie → warmte'], a1: 0,
      o2: ['De zwaartekracht verricht positieve arbeid en de luchtweerstand even grote negatieve arbeid; E<sub>k</sub> blijft gelijk', 'Bij een val neemt de hoogte af, en dan wordt <i>E</i><sub>z</sub> altijd omgezet in <i>E</i><sub>k</sub>, ook als er luchtweerstand is', 'De parachute remt de parachutist voortdurend af, dus neemt <i>E</i><sub>k</sub> af en wordt die omgezet in warmte', 'De luchtweerstand verricht positieve arbeid'], a2: 0,
      fb2: [null, 'Alleen zonder luchtweerstand.', 'De snelheid is constant.', 'De luchtweerstand is tegengesteld aan de beweging: negatieve arbeid.'],
      uitleg: 'Constante snelheid → E<sub>k</sub> constant. De afname van E<sub>z</sub> wordt door de luchtweerstand omgezet in warmte.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meerdere denkstappen, diagrammen en tabellen.',
    templates: [
    { id: 'g-fiets', titel: 'Optrekken: warmte (voorbeeld 2)', steun: ['b-w', 'b-q'], gen(H) {
        const F = H.n(40, 120, 2), s = H.n(15, 40, 2), m = H.n(70, 95, 2); const W = F.v * s.v; const vmax = Math.sqrt(2 * W / m.v); const v = H.n(0.6 * vmax, 0.9 * vmax, 2);
        const Ek = 0.5 * m.v * v.v * v.v, Q = W - Ek, sig = 2;
        return { tekst: `Een fietser versnelt vanuit stilstand met een constante trapkracht van ${F.t} N. Na ${s.t} m heeft hij een snelheid van ${v.t} m s⁻¹. De massa van fiets en fietser samen is ${m.t} kg.<br>Bereken hoeveel warmte er is ontstaan.`, antw: Q, dim: 'E', sig, eenheid: 'J',
          uitleg: H.uitw([`<i>F</i> = ${F.t} N, <i>s</i> = ${s.t} m`, `<i>v</i> = ${v.t} m s⁻¹, <i>m</i> = ${m.t} kg`], 'Q', ['<i>W</i> = E<sub>k</sub> + Q → Q = <i>Fs</i> − ½<i>mv</i>²', `Q = ${F.t} × ${s.t} − ½ × ${m.t} × ${v.t}² = ${H.f(W, 3)} − ${H.f(Ek, 3)} = ${H.f(Q, 3)} J`]) }; } },
    { id: 'g-fu-recht', titel: '(F,u)-diagram veer → snelheid', steun: ['b-veer'], gen(H) {
        const Fe = H.kies([2.0, 2.5, 3.0, 3.5, 4.0]), u = H.kies([4, 5, 6, 7, 8]), m = H.n(3.0, 12, 2); const W = 0.5 * Fe * u / 100, v = Math.sqrt(2 * W / (m.v / 1000)), sig = 2;
        const fig = H.svgGrafiek({ x: { max: 10, stap: 0.5, lab: 'u (cm)', elke: 2 }, y: { max: 5, stap: 0.25, lab: 'F (N)', elke: 4 }, lijnen: [[[0, 0], [u, Fe]]], vul: u });
        return { tekst: `Een katapult werkt als een veer. In het diagram zie je de veerkracht als functie van de uitrekking. Je rekt de katapult ${u},0 cm uit en schiet een knikker van ${m.t} g weg. Neem aan dat alle arbeid van de veerkracht wordt omgezet in kinetische energie.<br>Bereken de snelheid van de knikker.`, fig, antw: v, dim: 'v', sig, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`(<i>F</i>,<i>u</i>)-diagram: <i>F</i><sub>eind</sub> = ${H.f(Fe, 2)} N bij <i>u</i> = ${u},0 cm`, `<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, 2)} kg`], '<i>v</i>', [`<i>W</i> = oppervlakte = ½ × ${H.f(Fe, 2)} × ${H.f(u / 100, 2)} = ${H.f(W, 3)} J`, `<i>W</i> = ½<i>mv</i>² → <i>v</i> = √(2<i>W</i>/<i>m</i>) = √(2 × ${H.f(W, 3)} / ${H.f(m.v / 1000, 2)}) = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-fu-krom', titel: 'Kromme (F,u): hokjes tellen', steun: ['b-veer'], gen(H) {
        const Fmax = H.kies([3.5, 4.0, 4.5]), k = H.r(2.0, 3.5), u = H.kies([5, 6, 7]), m = H.n(3.0, 8.0, 2);
        const f = x => Fmax * (1 - Math.exp(-x / k)); const pts = []; for (let x = 0; x <= 8.001; x += 0.1) pts.push([x, f(x)]);
        let W = 0; for (let x = 0; x < u - 1e-9; x += 0.01) W += (f(x) + f(x + 0.01)) / 2 * 0.01; W = W / 100; // N·cm → J
        const v = Math.sqrt(2 * W / (m.v / 1000));
        const fig = H.svgGrafiek({ x: { max: 8, stap: 0.5, lab: 'u (cm)', elke: 2 }, y: { max: 4.5, stap: 0.5, lab: 'F (N)', elke: 2 }, lijnen: [pts], vul: u });
        return { tekst: `Hiernaast staat het (<i>F</i>,<i>u</i>)-diagram van een elastiek (vergelijk voorbeeld 3). Je schiet met dit elastiek een steentje van ${m.t} g weg; je rekt het elastiek ${u},0 cm uit. Er ontstaat geen warmte.<br>Bepaal de snelheid van het steentje. (Tel hokjes; een hokje is 0,50 N × 0,50 cm.)`, fig, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.07,
          uitleg: H.uitw([`oppervlakte onder de grafiek tot ${u},0 cm`, `<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, 2)} kg`], '<i>v</i>', [`Eén hokje = 0,50 N × 0,0050 m = 0,0025 J`, `Je telt ongeveer ${H.f(W / 0.0025, 2)} hokjes → <i>W</i> ≈ ${H.f(W, 2)} J`, `<i>v</i> = √(2<i>W</i>/<i>m</i>) = √(2 × ${H.f(W, 2)} / ${H.f(m.v / 1000, 2)}) = ${H.f(v, 2)} m s⁻¹`, '<span class="let">Door het hokjes tellen mag je antwoord hier iets meer afwijken (7%).</span>']) }; } },
    { id: 'g-fs-trapezium', titel: '(F,s)-diagram: arbeid en snelheid', steun: ['b-w'], gen(H) {
        const F1 = H.kies([200, 300, 400, 500]), s1 = H.kies([2, 3, 4]), s2 = s1 + H.kies([4, 5, 6]), s3 = s2 + H.kies([2, 3]), m = H.n(60, 120, 2);
        const W = 0.5 * F1 * s1 + F1 * (s2 - s1) + 0.5 * F1 * (s3 - s2), v = Math.sqrt(2 * W / m.v), sig = 2;
        const fig = H.svgGrafiek({ x: { max: 14, stap: 1, lab: 's (m)', elke: 2 }, y: { max: 600, stap: 50, lab: 'F (N)', elke: 2 }, lijnen: [[[0, 0], [s1, F1], [s2, F1], [s3, 0]]], vul: s3 });
        return { tekst: `Een kart (met bestuurder ${m.t} kg) wordt vanuit stilstand aangeduwd. Het diagram geeft de duwkracht als functie van de verplaatsing. Verwaarloos de wrijving.<br>Bereken de snelheid van de kart aan het eind van het duwen.`, fig, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
          uitleg: H.uitw([`(<i>F</i>,<i>s</i>)-diagram`, `<i>m</i> = ${m.t} kg`], '<i>v</i>', [`<i>W</i> = oppervlakte = ½·${F1}·${s1} + ${F1}·${s2 - s1} + ½·${F1}·${s3 - s2} = ${H.f(W, 3)} J`, `<i>W</i> = ½<i>mv</i>² → <i>v</i> = √(2 × ${H.f(W, 3)} / ${m.t}) = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-rem', titel: 'Remweg uit wrijvingskracht', steun: ['b-ww'], gen(H) {
        const m = H.n(800, 1600, 2), v = H.n(30, 100, 2), Fw = H.n(3000, 9000, 2); const vs = v.v / 3.6, s = 0.5 * m.v * vs * vs / Fw.v, sig = 2;
        return { tekst: `Een auto (${m.t} kg) rijdt ${v.t} km h⁻¹ en maakt een noodstop. De gemiddelde remkracht is ${Fw.t} N.<br>Bereken de remweg.`, antw: s, dim: 'L', sig, eenheid: 'm',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>v</i> = ${v.t} km h⁻¹ = ${H.f(vs, 3)} m s⁻¹`, `<i>F</i><sub>rem</sub> = ${Fw.t} N`], '<i>s</i>', ['Alle E<sub>k</sub> wordt door de remkracht omgezet in warmte: <i>F</i><sub>rem</sub><i>s</i> = ½<i>mv</i>²', `<i>s</i> = ½ × ${m.t} × ${H.f(vs, 3)}² / ${Fw.t} = ${H.f(s, 3)} m`]) }; } },
    { id: 'g-kraan', titel: 'Hijsen: arbeid en warmte', steun: ['b-w'], gen(H) {
        const m = H.n(200, 1500, 2), h = H.n(8, 40, 2); const Fz = m.v * 9.81; const F = H.n(Fz * 1.03, Fz * 1.15, 3); const W = F.v * h.v, Ez = Fz * h.v, Q = W - Ez, sig = 2;
        return { tekst: `Een kraan hijst een container van ${m.t} kg met constante snelheid ${h.t} m omhoog. De gemeten spankracht in de kabel is ${F.t} N, groter dan de zwaartekracht door wrijving in de katrollen.<br>Bereken hoeveel warmte er in de katrollen ontstaat.`, antw: Q, dim: 'E', sig, eenheid: 'kJ',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>h</i> = ${h.t} m`, `<i>F</i><sub>span</sub> = ${F.t} N`], 'Q', [`<i>W</i><sub>span</sub> = <i>Fs</i> = ${F.t} × ${h.t} = ${H.f(W, 4)} J`, `ΔE<sub>z</sub> = <i>mgh</i> = ${m.t} × 9,81 × ${h.t} = ${H.f(Ez, 4)} J`, `Q = <i>W</i> − ΔE<sub>z</sub> = ${H.f(Q, 3)} J`]) }; } }
  ]}
  ]
};
