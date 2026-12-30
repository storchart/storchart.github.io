/* Individueel oefenen – HAVO 4 · H3 Kracht en beweging · §3.3 De tweede wet van Newton
   Bron: Polaris natuurkunde havo 4, blz. 88–93. Opbouw en sjabloonformaat: zie v5-h8-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const G = 9.81;
window.OEFENSETS['h4h3-3'] = {
  titel: '§3.3 De tweede wet van Newton',
  boek: 'Polaris havo 4, §3.3 (blz. 88–89)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Fres = ma: verband tussen kracht, massa en versnelling.',
    items: [
    { id: 't01', v: 'Welke formule hoort bij de tweede wet van Newton?', o: ['<i>F</i><sub>res</sub> = <i>ma</i>', '<i>F</i><sub>res</sub> = <i>m</i>/<i>a</i>', '<i>F</i><sub>res</sub> = <i>mg</i>', '<i>F</i><sub>res</sub> = <i>a</i>/<i>m</i>'], a: 0, fb: [null, 'Vermenigvuldigen, niet delen.', 'Dat is de zwaartekracht; die geldt alleen als <i>F</i><sub>z</sub> de enige kracht is.', 'Een grotere massa geeft bij dezelfde kracht juist een kleinere versnelling.'], uitleg: '<i>F</i><sub>res</sub> = <i>m</i>·<i>a</i>.' },
    { id: 't02', v: 'Welke eenheden horen bij <i>F</i><sub>res</sub> = <i>ma</i>?', o: ['N, kg en m s⁻²', 'N, g en m s⁻¹', 'kg, N en m s⁻²', 'J, kg en m s⁻²'], a: 0, uitleg: '<i>F</i><sub>res</sub> in N, <i>m</i> in kg, <i>a</i> in m s⁻².' },
    { id: 't03', v: 'Hoe hangt de versnelling af van de resulterende kracht (bij gelijke massa)?', o: ['Recht evenredig', 'Omgekeerd evenredig', 'Kwadratisch', 'Er is geen verband'], a: 0, uitleg: '<i>a</i> = <i>F</i><sub>res</sub>/<i>m</i>: twee keer zo grote kracht → twee keer zo grote versnelling.' },
    { id: 't04', v: 'Hoe hangt de versnelling af van de massa (bij gelijke resulterende kracht)?', o: ['Omgekeerd evenredig', 'Recht evenredig', 'Kwadratisch', 'Er is geen verband'], a: 0, uitleg: '<i>a</i> = <i>F</i><sub>res</sub>/<i>m</i>: twee keer zo grote massa → half zo grote versnelling.' },
    { id: 't05', v: 'Hoeveel resulterende kracht is nodig om een massa van 1 kg een versnelling van 1 m s⁻² te geven?', o: ['1 N', '9,81 N', '0,1 N', '10 N'], a: 0, uitleg: '1 N = 1 kg × 1 m s⁻². Zo is de newton gedefinieerd.' },
    { id: 't06', v: 'In welke richting werkt de resulterende kracht als een auto vertraagt?', o: ['Tegengesteld aan de bewegingsrichting', 'In de bewegingsrichting', 'Loodrecht op de bewegingsrichting', 'Er is geen resulterende kracht'], a: 0, uitleg: 'Bij vertragen is <i>a</i> negatief: <i>F</i><sub>res</sub> wijst tegen de beweging in.' },
    { id: 't07', v: 'Een auto trekt op. Wat geldt voor de krachten?', o: ['De motorkracht is groter dan de weerstandskrachten', 'De motorkracht is even groot als de weerstandskrachten', 'De weerstandskrachten zijn groter dan de motorkracht', 'Er werken geen weerstandskrachten'], a: 0, uitleg: 'Versnellen vraagt om een resulterende kracht naar voren (figuur 3.8a).' },
    { id: 't08', v: 'De motor van een rijdende auto stopt met kracht leveren. Wat gebeurt er?', o: ['De auto vertraagt door de weerstandskrachten', 'De auto stopt meteen', 'De auto rijdt met constante snelheid door', 'De auto versnelt'], a: 0, fb: [null, 'De snelheid neemt geleidelijk af.', 'Er werken nog weerstandskrachten.', 'Er is geen kracht naar voren meer.'], uitleg: 'Alleen de weerstandskrachten blijven over: <i>F</i><sub>res</sub> wijst naar achteren (figuur 3.8c).' },
    { id: 't09', v: 'Een voorwerp beweegt eenparig versneld. Wat weet je dan van de resulterende kracht?', o: ['Die is constant (en niet nul)', 'Die neemt gelijkmatig toe', 'Die is nul', 'Die neemt gelijkmatig af tot nul'], a: 0, uitleg: 'Eenparig versneld: <i>a</i> constant → <i>F</i><sub>res</sub> = <i>ma</i> constant.' },
    { id: 't10', v: 'Hoe bepaal je de versnelling uit een (<i>v</i>,<i>t</i>)-diagram?', o: ['Met de steilheid (helling) van de grafiek: Δ<i>v</i>/Δ<i>t</i>', 'Met de oppervlakte onder de grafiek: <i>v</i> × <i>t</i>', 'Door <i>v</i> af te lezen en te delen door de tijd <i>t</i>', 'Door de hoogste waarde af te lezen'], a: 0, fb: [null, 'De oppervlakte geeft de afgelegde afstand.', 'Dat werkt alleen als de beweging vanuit stilstand begint en eenparig versneld is.', 'Dat is de maximale snelheid.'], uitleg: '<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = steilheid van de (<i>v</i>,<i>t</i>)-grafiek.' },
    { id: 't11', v: 'Welke formule gebruik je voor de versnelling bij een eenparig versnelde beweging?', o: ['<i>a</i> = Δ<i>v</i>/Δ<i>t</i>', '<i>a</i> = <i>v</i>·<i>t</i>', '<i>a</i> = Δ<i>t</i>/Δ<i>v</i>', '<i>a</i> = <i>s</i>/<i>t</i>'], a: 0, uitleg: '<i>a</i> = Δ<i>v</i>/Δ<i>t</i> (uit hoofdstuk 1).' },
    { id: 't12', v: 'Welk teken heeft de versnelling bij een vertraging?', o: ['Negatief', 'Positief', 'Nul', 'Dat hangt af van de massa'], a: 0, uitleg: 'Bij vertragen neemt <i>v</i> af: Δ<i>v</i> &lt; 0 → <i>a</i> &lt; 0.' },
    { id: 't13', v: 'Hoe bereken je de resulterende kracht op een auto met motorkracht <i>F</i><sub>motor</sub> en weerstand <i>F</i><sub>w</sub>?', o: ['<i>F</i><sub>res</sub> = <i>F</i><sub>motor</sub> − <i>F</i><sub>w</sub>', '<i>F</i><sub>res</sub> = <i>F</i><sub>motor</sub> + <i>F</i><sub>w</sub>', '<i>F</i><sub>res</sub> = <i>F</i><sub>motor</sub>', '<i>F</i><sub>res</sub> = <i>F</i><sub>w</sub> − <i>F</i><sub>motor</sub>'], a: 0, uitleg: 'De krachten werken tegengesteld, dus aftrekken (voorbeeld 3).' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Fres = ma invullen of omschrijven, en a = Δv/Δt (met km h⁻¹).',
    templates: [
    { id: 'b-a', titel: '<i>a</i> uit <i>F</i><sub>res</sub> en <i>m</i>', gen(H) {
        const F = H.n(50, 3000, 2), m = H.n(50, 1500, 2); const a = F.v / m.v, sig = Math.min(F.s, m.s);
        return { tekst: `Op een voorwerp met een massa van ${m.t} kg werkt een resulterende kracht van ${F.t} N.<br>Bereken de versnelling.`, antw: a, dim: 'a', sig, eenheid: 'm s⁻²',
          uitleg: H.uitw([`<i>F</i><sub>res</sub> = ${F.t} N`, `<i>m</i> = ${m.t} kg`], '<i>a</i>', ['<i>F</i><sub>res</sub> = <i>ma</i> → <i>a</i> = <i>F</i><sub>res</sub>/<i>m</i>', `<i>a</i> = ${F.t} / ${m.t} = ${H.f(a, 4)} m s⁻²`]) }; } },
    { id: 'b-F', titel: '<i>F</i><sub>res</sub> uit <i>m</i> en <i>a</i>', gen(H) {
        const m = H.n(40, 1800, 2), a = H.n(0.20, 4.0, 2); const F = m.v * a.v, sig = Math.min(m.s, a.s);
        return { tekst: `Een ${m.v > 300 ? 'auto' : 'scooter met berijder'} met een massa van ${m.t} kg versnelt met ${a.t} m s⁻².<br>Bereken de resulterende kracht.`, antw: F, dim: 'F', sig, eenheid: F >= 1000 ? H.kies(['N', 'kN']) : 'N',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>a</i> = ${a.t} m s⁻²`], '<i>F</i><sub>res</sub>', [`<i>F</i><sub>res</sub> = <i>ma</i> = ${m.t} × ${a.t} = ${H.f(F, 4)} N`]) }; } },
    { id: 'b-m', titel: '<i>m</i> uit <i>F</i><sub>res</sub> en <i>a</i>', gen(H) {
        const F = H.n(20, 900, 2), a = H.n(0.50, 5.0, 2); const m = F.v / a.v, sig = Math.min(F.s, a.s);
        return { tekst: `Een resulterende kracht van ${F.t} N geeft een karretje een versnelling van ${a.t} m s⁻².<br>Bereken de massa van het karretje.`, antw: m, dim: 'm', sig, eenheid: 'kg',
          uitleg: H.uitw([`<i>F</i><sub>res</sub> = ${F.t} N`, `<i>a</i> = ${a.t} m s⁻²`], '<i>m</i>', ['<i>m</i> = <i>F</i><sub>res</sub>/<i>a</i>', `<i>m</i> = ${F.t} / ${a.t} = ${H.f(m, 4)} kg`]) }; } },
    { id: 'b-avt', titel: '<i>a</i> = Δ<i>v</i>/Δ<i>t</i> met km h⁻¹', gen(H) {
        const v = H.n(20, 130, 2), t = H.n(3.0, 15, 2); const a = v.v / 3.6 / t.v, sig = Math.min(v.s, t.s);
        return { tekst: `Een auto trekt eenparig op van 0 tot ${v.t} km h⁻¹ in ${t.t} s.<br>Bereken de versnelling.`, antw: a, dim: 'a', sig, eenheid: 'm s⁻²',
          uitleg: H.uitw([`Δ<i>v</i> = ${v.t} km h⁻¹ = ${H.f(v.v / 3.6, 3)} m s⁻¹`, `Δ<i>t</i> = ${t.t} s`], '<i>a</i>', [`<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${H.f(v.v / 3.6, 3)} / ${t.t} = ${H.f(a, 4)} m s⁻²`, '<span class="let">Let op: km h⁻¹ eerst delen door 3,6.</span>']) }; } },
    { id: 'b-gram', titel: 'Versnelling van een vuurpijl (in gram)', gen(H) {
        const m = H.n(150, 600, 3), F = H.n(5.0, 20, 2); const a = F.v / (m.v / 1000), sig = Math.min(m.s, F.s);
        return { tekst: `Op een vuurpijl van ${m.t} g werkt een resulterende kracht van ${F.t} N.<br>Bereken de versnelling.`, antw: a, dim: 'a', sig, eenheid: 'm s⁻²',
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, m.s)} kg`, `<i>F</i><sub>res</sub> = ${F.t} N`], '<i>a</i>', [`<i>a</i> = <i>F</i><sub>res</sub>/<i>m</i> = ${F.t} / ${H.f(m.v / 1000, m.s)} = ${H.f(a, 4)} m s⁻²`, '<span class="let">Let op: gram omrekenen naar kilogram.</span>']) }; } },
    { id: 'b-rem', titel: 'Remkracht in kN: vertraging', gen(H) {
        const F = H.n(2.0, 9.0, 2), m = H.n(800, 2000, 2); const a = F.v * 1000 / m.v, sig = Math.min(F.s, m.s);
        return { tekst: `Een auto met een massa van ${m.t} kg remt. De resulterende kracht is ${F.t} kN, tegen de bewegingsrichting in.<br>Bereken de grootte van de vertraging.`, antw: a, dim: 'a', sig, eenheid: 'm s⁻²',
          uitleg: H.uitw([`<i>F</i><sub>res</sub> = ${F.t} kN = ${H.f(F.v * 1000, F.s)} N`, `<i>m</i> = ${m.t} kg`], '<i>a</i>', [`<i>a</i> = <i>F</i><sub>res</sub>/<i>m</i> = ${H.f(F.v * 1000, F.s)} / ${m.t} = ${H.f(a, 4)} m s⁻²`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Redeneren met Fres = ma en met bewegingsgrafieken.',
    items: [
    { id: 'u01', type: 'twee', v: 'De resulterende kracht op een karretje wordt twee keer zo groot. De massa blijft gelijk.<br><b>Wat gebeurt er met de versnelling?</b>', o1: ['Twee keer zo groot', 'Twee keer zo klein', 'Vier keer zo groot', 'Blijft gelijk'], a1: 0,
      o2: ['<i>a</i> is recht evenredig met <i>F</i><sub>res</sub>', '<i>a</i> is omgekeerd evenredig met <i>F</i><sub>res</sub>', '<i>a</i> hangt af van <i>F</i><sub>res</sub>²', 'De versnelling hangt alleen van de massa af'], a2: 0,
      fb1: [null, 'Meer kracht geeft juist meer versnelling.', 'Er staat geen kwadraat in <i>F</i> = <i>ma</i>.', 'De versnelling hangt wel van de kracht af.'], fb2: [null, 'Omgekeerd evenredig geldt voor de massa.', 'Er staat geen kwadraat in de formule.', 'Ook de kracht speelt een rol.'], uitleg: '<i>a</i> = <i>F</i><sub>res</sub>/<i>m</i>: <i>F</i> × 2 → <i>a</i> × 2.' },
    { id: 'u02', type: 'twee', v: 'Een auto rijdt eerst zonder en daarna met een volgeladen aanhanger. De motorkracht is even groot; verwaarloos de weerstand.<br><b>Wanneer is de versnelling het grootst?</b>', o1: ['Zonder aanhanger', 'Met aanhanger', 'Even groot'], a1: 0,
      o2: ['De totale massa is dan kleiner en <i>a</i> = <i>F</i><sub>res</sub>/<i>m</i>', 'De aanhanger duwt de auto vooruit', 'De motorkracht is gelijk, dus de versnelling ook', 'Een zware auto versnelt beter'], a2: 0,
      fb1: [null, 'Met aanhanger moet dezelfde kracht een grotere massa versnellen.', 'De massa is verschillend.'], fb2: [null, 'De aanhanger moet zelf versneld worden.', 'De versnelling hangt ook af van de massa.', 'Juist het omgekeerde.'], uitleg: 'Dezelfde kracht, grotere massa → kleinere versnelling.' },
    { id: 'u03', type: 'twee', v: 'De resulterende kracht op een rijdende scooter is tegengesteld gericht aan de rijrichting.<br><b>Wat gebeurt er met de snelheid?</b>', o1: ['Die neemt af', 'Die neemt toe', 'Die blijft gelijk', 'De scooter rijdt meteen achteruit'], a1: 0,
      o2: ['De versnelling is tegengesteld aan de beweging: de scooter vertraagt', 'Een resulterende kracht geeft een versnelling, dus de snelheid neemt toe', 'Een kracht naar achteren zorgt ervoor dat de scooter direct omkeert', 'De snelheid verandert alleen als de motor stopt'], a2: 0,
      fb1: [null, 'De kracht werkt tegen de beweging in.', 'Er werkt een resulterende kracht, dus de snelheid verandert.', 'Hij vertraagt eerst; pas na stilstand zou hij achteruit gaan.'], fb2: [null, 'Het hangt af van de richting van de kracht.', 'De snelheid neemt geleidelijk af.', 'Ook met draaiende motor kan <i>F</i><sub>res</sub> naar achteren wijzen.'], uitleg: '<i>F</i><sub>res</sub> tegen de beweging → negatieve versnelling → vertragen.' },
    { id: 'u04', type: 'twee', v: 'Het (<i>v</i>,<i>t</i>)-diagram van een fietser is een schuine rechte lijn omhoog.<br><b>Wat weet je van de resulterende kracht?</b>', o1: ['Die is constant en wijst naar voren', 'Die neemt toe en wijst naar voren', 'Die is nul: de fietser is in evenwicht', 'Die neemt af'], a1: 0,
      o2: ['Een rechte lijn betekent een constante versnelling, en <i>F</i><sub>res</sub> = <i>ma</i>', 'De snelheid neemt steeds toe, dus de resulterende kracht ook', 'Een rechte lijn hoort bij evenwicht, en dan is <i>F</i><sub>res</sub> = 0', 'Hoe sneller, hoe minder kracht nodig'], a2: 0,
      fb1: [null, 'Kijk naar de steilheid: die is constant.', 'Dan zou de lijn horizontaal zijn.', 'Kijk naar de steilheid: die is constant.'], fb2: [null, 'Misconceptie: een toenemende snelheid vraagt geen toenemende kracht.', 'Alleen een horizontale lijn betekent evenwicht.', 'Daar zegt de rechte lijn niets over.'], uitleg: 'Constante steilheid → <i>a</i> constant → <i>F</i><sub>res</sub> constant.' },
    { id: 'u05', type: 'twee', v: 'In het (<i>v</i>,<i>t</i>)-diagram van een optrekkende auto wordt de grafiek steeds minder steil.<br><b>Wat gebeurt er met de resulterende kracht?</b>', o1: ['Die neemt af', 'Die neemt toe', 'Die blijft gelijk'], a1: 0,
      o2: ['De versnelling (steilheid) neemt af, dus <i>F</i><sub>res</sub> = <i>ma</i> ook', 'De snelheid neemt toe, dus de kracht ook', 'De grafiek gaat nog omhoog, dus de kracht blijft gelijk', 'De massa neemt af'], a2: 0,
      fb1: [null, 'Kijk naar de steilheid, niet naar de hoogte.', 'De steilheid verandert.'], fb2: [null, 'De hoogte van de grafiek is de snelheid, niet de versnelling.', 'De steilheid wordt kleiner.', 'De massa blijft gelijk.'], uitleg: 'Minder steil → kleinere versnelling → kleinere <i>F</i><sub>res</sub> (bijvoorbeeld doordat de luchtweerstand toeneemt).' },
    { id: 'u06', type: 'twee', v: 'Een auto botst tegen een barrière. Een auto met een kreukelzone komt in een langere tijd tot stilstand.<br><b>Wat doet de kreukelzone met de remkracht op de inzittenden?</b>', o1: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk'], a1: 0,
      o2: ['Dezelfde snelheidsverandering in een langere tijd geeft een kleinere vertraging', 'Een langere botsing kost meer kracht, omdat er langer moet worden geremd', 'De kreukelzone verandert de massa', 'De remkracht hangt alleen af van de snelheid vlak voor de botsing, en die is gelijk'], a2: 0,
      fb1: [null, 'Kijk naar <i>a</i> = Δ<i>v</i>/Δ<i>t</i>.', 'De tijd verandert, dus de vertraging ook.'], fb2: [null, 'Grotere Δ<i>t</i> → kleinere <i>a</i> → kleinere <i>F</i>.', 'De massa blijft gelijk.', 'Ook de tijd speelt een rol.'], uitleg: '<i>a</i> = Δ<i>v</i>/Δ<i>t</i>: Δ<i>t</i> groter → <i>a</i> kleiner → <i>F</i><sub>res</sub> = <i>ma</i> kleiner.' },
    { id: 'u07', type: 'twee', v: 'Een motorrijder trekt op met een motorkracht van 1,5 kN. Je berekent de tijd tot 100 km h⁻¹ zonder rekening te houden met weerstand.<br><b>Is de echte tijd langer of korter?</b>', o1: ['Langer', 'Korter', 'Even lang'], a1: 0,
      o2: ['Door de weerstand is <i>F</i><sub>res</sub> kleiner dan de motorkracht, dus de versnelling kleiner', 'De weerstand geeft de banden meer grip, dus helpt die juist bij het optrekken', 'De weerstand heeft wel invloed op de topsnelheid, maar niet op de versnelling', 'De motorkracht wordt groter door de weerstand'], a2: 0,
      fb1: [null, 'De weerstand werkt tegen.', 'Weerstand verkleint de resulterende kracht.'], fb2: [null, 'Weerstand werkt tegen de beweging in.', '<i>F</i><sub>res</sub> = <i>F</i><sub>motor</sub> − <i>F</i><sub>w</sub>.', 'De motorkracht is gegeven.'], uitleg: 'Daarom staat er ‘minimaal’: met weerstand duurt het langer.' },
    { id: 'u08', v: 'Een auto rijdt met constante snelheid. De motorkracht wordt groter. Wat gebeurt er?', o: ['De auto gaat versnellen', 'De auto blijft met dezelfde snelheid rijden', 'De auto gaat vertragen', 'De weerstand wordt even groot als de motorkracht, dus er verandert niets'], a: 0, fb: [null, 'Er ontstaat een resulterende kracht naar voren.', 'De kracht naar voren wordt juist groter.', 'Pas na een tijdje (luchtweerstand neemt toe met <i>v</i>) ontstaat een nieuw evenwicht.'], uitleg: '<i>F</i><sub>motor</sub> &gt; <i>F</i><sub>w</sub> → <i>F</i><sub>res</sub> naar voren → versnellen.' },
    { id: 'u09', type: 'twee', v: 'Een lift remt bij een noodstop <b>altijd</b> in 0,5 s af, ongeacht de massa.<br><b>Wat geldt voor de remkracht bij een zwaardere lift?</b>', o1: ['Die is groter', 'Die is kleiner', 'Die is even groot'], a1: 0,
      o2: ['Dezelfde vertraging vraagt bij een grotere massa een grotere kracht', 'Een zwaardere lift remt vanzelf beter af, dus is er minder kracht nodig', 'De remtijd is gelijk, dus de vertraging en de remkracht zijn ook gelijk', 'Een grotere massa heeft een kleinere vertraging nodig'], a2: 0,
      fb1: [null, 'Kijk naar <i>F</i> = <i>ma</i>.', 'De massa is verschillend.'], fb2: [null, 'Een zware lift heeft juist meer kracht nodig.', 'Gelijke tijd betekent gelijke vertraging, niet gelijke kracht.', 'Gelijke remtijd → gelijke vertraging.'], uitleg: 'Gelijke Δ<i>v</i> en Δ<i>t</i> → gelijke <i>a</i>; <i>F</i> = <i>ma</i> groter bij grotere <i>m</i>.' },
    { id: 'u10', type: 'twee', v: 'Een vuurpijl stijgt op. De stuwkracht is constant, maar de vuurpijl verbrandt brandstof.<br><b>Wat gebeurt er met de versnelling (verwaarloos de weerstand)?</b>', o1: ['Die neemt toe', 'Die neemt af', 'Die blijft gelijk'], a1: 0,
      o2: ['De massa neemt af, dus <i>a</i> = <i>F</i><sub>res</sub>/<i>m</i> neemt toe', 'De stuwkracht is constant, dus de versnelling ook', 'Door de hoogte wordt de zwaartekracht groter', 'De vuurpijl wordt zwaarder'], a2: 0,
      fb1: [null, 'Kijk naar wat er met de massa gebeurt.', 'De massa verandert.'], fb2: [null, 'Ook de massa bepaalt de versnelling.', 'De zwaartekracht neemt juist af (minder massa).', 'Verbranden maakt hem lichter.'], uitleg: 'Minder massa (en dus ook minder zwaartekracht) bij gelijke stuwkracht → grotere versnelling.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meerdere stappen: krachten optellen, (v,t)-diagrammen, km h⁻¹ en tijd.',
    templates: [
    { id: 'g-vb3', titel: 'Motorkracht en weerstand → versnelling (voorbeeld 3)', steun: ['b-a'], gen(H) {
        const Fm = H.n(2.0, 6.0, 2), Fw = H.n(0.5, Fm.v - 0.4, 2), m = H.n(900, 1800, 2); const a = (Fm.v - Fw.v) * 1000 / m.v;
        return { tekst: `De motor van een auto levert een kracht van ${Fm.t} kN in de bewegingsrichting. De weerstandskrachten zijn samen ${Fw.t} kN. De massa van de auto is ${m.t} kg.<br>Bereken de versnelling van de auto.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
          uitleg: H.uitw([`<i>F</i><sub>motor</sub> = ${Fm.t} kN = ${H.f(Fm.v * 1000, Fm.s)} N`, `<i>F</i><sub>w</sub> = ${Fw.t} kN = ${H.f(Fw.v * 1000, Fw.s)} N`, `<i>m</i> = ${m.t} kg`], '<i>a</i>', [`<i>F</i><sub>res</sub> = ${H.f(Fm.v * 1000, 3)} − ${H.f(Fw.v * 1000, 3)} = ${H.f((Fm.v - Fw.v) * 1000, 3)} N`, `<i>a</i> = <i>F</i><sub>res</sub>/<i>m</i> = ${H.f((Fm.v - Fw.v) * 1000, 3)} / ${m.t} = ${H.f(a, 3)} m s⁻²`]) }; } },
    { id: 'g-vb4', titel: '(<i>v</i>,<i>t</i>)-diagram → kracht van de scooter (voorbeeld 4)', steun: ['b-F'], gen(H) {
        const v0 = H.kies([2, 4, 6, 8]), dv = H.kies([4, 5, 6, 8]), T = 10, m = H.int(12, 22) * 10, Fw = H.int(6, 18) * 5; const a = dv / T, Fs = m * a + Fw;
        const fig = H.svgGrafiek({ x: { max: 10, stap: 0.5, lab: 't (s)', elke: 2 }, y: { max: 16, stap: 1, lab: 'v (m/s)', elke: 2 }, lijnen: [[[0, v0], [T, v0 + dv]]] });
        return { tekst: `Een scooter versnelt; zie het (<i>v</i>,<i>t</i>)-diagram. De massa van scooter en berijder is ${m} kg. De totale weerstandskracht is ${Fw} N.<br>Bereken de kracht die de scooter moet leveren.`, fig, antw: Fs, dim: 'F', sig: 2, eenheid: 'N',
          uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram', `<i>m</i> = ${m} kg`, `<i>F</i><sub>w</sub> = ${Fw} N`], '<i>F</i><sub>scooter</sub>', [`<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = (${v0 + dv} − ${v0}) / ${T} = ${H.f(a, 2)} m s⁻²`, `<i>F</i><sub>res</sub> = <i>ma</i> = ${m} × ${H.f(a, 2)} = ${H.f(m * a, 3)} N`, `<i>F</i><sub>scooter</sub> = <i>F</i><sub>res</sub> + <i>F</i><sub>w</sub> = ${H.f(m * a, 3)} + ${Fw} = ${H.f(Fs, 3)} N`]) }; } },
    { id: 'g-fietser', titel: 'Trapkracht van een fietser (opgave 26)', steun: ['b-avt', 'b-F'], gen(H) {
        const mf = H.int(55, 90), mb = H.int(12, 20), v = H.n(15, 30, 2), t = H.n(4.0, 9.0, 2), Fw = H.int(20, 50); const a = v.v / 3.6 / t.v, F = (mf + mb) * a + Fw;
        return { tekst: `Een fietser met een massa van ${mf} kg trekt vanuit stilstand in ${t.t} s eenparig op tot ${v.t} km h⁻¹. De fiets heeft een massa van ${mb} kg. De totale weerstandskracht is ${Fw} N.<br>Bereken de trapkracht van de fietser.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          uitleg: H.uitw([`<i>m</i> = ${mf} + ${mb} = ${mf + mb} kg`, `Δ<i>v</i> = ${v.t} km h⁻¹ = ${H.f(v.v / 3.6, 3)} m s⁻¹, Δ<i>t</i> = ${t.t} s`, `<i>F</i><sub>w</sub> = ${Fw} N`], '<i>F</i><sub>trap</sub>', [`<i>a</i> = ${H.f(v.v / 3.6, 3)} / ${t.t} = ${H.f(a, 3)} m s⁻²`, `<i>F</i><sub>res</sub> = ${mf + mb} × ${H.f(a, 3)} = ${H.f((mf + mb) * a, 3)} N`, `<i>F</i><sub>trap</sub> = <i>F</i><sub>res</sub> + <i>F</i><sub>w</sub> = ${H.f(F, 3)} N`, '<span class="let">Tel de massa van de fiets mee.</span>']) }; } },
    { id: 'g-duur', titel: 'Hoelang duurt het optrekken? (opgave 27)', steun: ['b-a'], gen(H) {
        const F = H.n(1.0, 4.0, 2), m = H.n(150, 400, 2), v = H.kies([50, 80, 100, 120]); const a = F.v * 1000 / m.v, t = v / 3.6 / a;
        return { tekst: `Een motorrijder trekt eenparig op van 0 naar ${v} km h⁻¹ met een motorkracht van ${F.t} kN. De massa van motor en bestuurder is ${m.t} kg. Verwaarloos de weerstand.<br>Bereken hoelang het optrekken minimaal duurt.`, antw: t, dim: 't', sig: 2, eenheid: 's',
          uitleg: H.uitw([`<i>F</i> = ${F.t} kN = ${H.f(F.v * 1000, F.s)} N`, `<i>m</i> = ${m.t} kg`, `Δ<i>v</i> = ${v} km h⁻¹ = ${H.f(v / 3.6, 3)} m s⁻¹`], 'Δ<i>t</i>', [`<i>a</i> = <i>F</i>/<i>m</i> = ${H.f(F.v * 1000, F.s)} / ${m.t} = ${H.f(a, 3)} m s⁻²`, `Δ<i>t</i> = Δ<i>v</i>/<i>a</i> = ${H.f(v / 3.6, 3)} / ${H.f(a, 3)} = ${H.f(t, 3)} s`]) }; } },
    { id: 'g-remtijd', titel: 'Remtijd bij eenparig afremmen (opgave 30)', steun: ['b-rem'], gen(H) {
        const v1 = H.int(90, 130), v2 = v1 - H.int(15, 50), m = H.n(1.0, 2.0, 3), F = H.n(2.0, 6.0, 2); const a = F.v * 1e3 / (m.v * 1e3), t = (v1 - v2) / 3.6 / a;
        return { tekst: `Een auto remt eenparig af van ${v1} km h⁻¹ naar ${v2} km h⁻¹. De massa van de auto is ${m.t}·10³ kg en de remkracht is ${F.t}·10³ N. Verwaarloos de weerstandskracht.<br>Bereken hoelang het afremmen duurt.`, antw: t, dim: 't', sig: 2, eenheid: 's',
          uitleg: H.uitw([`<i>m</i> = ${m.t}·10³ kg, <i>F</i> = ${F.t}·10³ N`, `Δ<i>v</i> = ${v1 - v2} km h⁻¹ = ${H.f((v1 - v2) / 3.6, 3)} m s⁻¹`], 'Δ<i>t</i>', [`<i>a</i> = <i>F</i>/<i>m</i> = ${H.f(a, 3)} m s⁻²`, `Δ<i>t</i> = Δ<i>v</i>/<i>a</i> = ${H.f((v1 - v2) / 3.6, 3)} / ${H.f(a, 3)} = ${H.f(t, 3)} s`]) }; } },
    { id: 'g-trein', titel: 'Optrekkende trein in ton en km h⁻¹ (opgave 25)', steun: ['b-avt', 'b-F'], gen(H) {
        const t = H.int(40, 90), v = H.int(80, 160), m = H.int(15, 50) * 10; const a = v / 3.6 / t, F = m * 1000 * a;
        return { tekst: `Een trein trekt in ${t} s eenparig op van 0 tot ${v} km h⁻¹. De massa van de trein is ${m} ton (1 ton = 1000 kg).<br>Bereken de resulterende kracht op de trein tijdens het optrekken.`, antw: F, dim: 'F', sig: 2, eenheid: 'kN',
          uitleg: H.uitw([`Δ<i>v</i> = ${v} km h⁻¹ = ${H.f(v / 3.6, 3)} m s⁻¹`, `Δ<i>t</i> = ${t} s`, `<i>m</i> = ${m} ton = ${H.f(m * 1000, 3)} kg`], '<i>F</i><sub>res</sub>', [`<i>a</i> = ${H.f(v / 3.6, 3)} / ${t} = ${H.f(a, 3)} m s⁻²`, `<i>F</i><sub>res</sub> = <i>ma</i> = ${H.f(m * 1000, 3)} × ${H.f(a, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-efiets', titel: '(<i>v</i>,<i>t</i>)-diagram elektrische fiets (opgave 28)', steun: ['b-F'], gen(H) {
        const v1 = H.kies([4, 5, 6]), t1 = H.kies([5, 7.5]), v2 = v1 + H.kies([1.5, 2, 2.5]), t2 = 20, t3 = H.kies([25, 27.5, 30]), t4 = 40, v3 = H.kies([2, 3]), t5 = 50, t6 = H.kies([55, 57.5, 60]); const m = H.int(90, 115);
        const pts = [[0, 0], [t1, v1], [t2, v1], [t3, v2], [t4, v2], [t4 + 5, v3], [t5, v3], [t6, 0]];
        const fig = H.svgGrafiek({ x: { max: 60, stap: 2.5, lab: 't (s)', elke: 4 }, y: { max: 8, stap: 0.5, lab: 'v (m/s)', elke: 2 }, lijnen: [pts] });
        const keus = H.kies(['op', 'tussen', 'rem']); let F, wat, st;
        if (keus === 'op') { const a = v1 / t1; F = m * a; wat = `tussen <i>t</i> = 0 s en <i>t</i> = ${H.f(t1, 2)} s`; st = [`<i>a</i> = ${v1} / ${H.f(t1, 2)} = ${H.f(a, 3)} m s⁻²`, `<i>F</i><sub>res</sub> = ${m} × ${H.f(a, 3)} = ${H.f(F, 3)} N`]; }
        else if (keus === 'tussen') { const a = (v2 - v1) / (t3 - t2); F = m * a; wat = `tussen <i>t</i> = ${t2} s en <i>t</i> = ${H.f(t3, 3)} s`; st = [`<i>a</i> = (${H.f(v2, 2)} − ${v1}) / (${H.f(t3, 3)} − ${t2}) = ${H.f(a, 3)} m s⁻²`, `<i>F</i><sub>res</sub> = ${m} × ${H.f(a, 3)} = ${H.f(F, 3)} N`]; }
        else { const a = v3 / (t6 - t5); F = m * a; wat = `tussen <i>t</i> = ${t5} s en <i>t</i> = ${H.f(t6, 3)} s (remmen)`; st = [`<i>a</i> = (0 − ${v3}) / (${H.f(t6, 3)} − ${t5}) = −${H.f(a, 3)} m s⁻²`, `<i>F</i><sub>rem</sub> = ${m} × ${H.f(a, 3)} = ${H.f(F, 3)} N`]; }
        return { tekst: `Het (<i>v</i>,<i>t</i>)-diagram hoort bij een testrit van een elektrische fiets. De massa van fiets en bestuurder is ${m} kg. Verwaarloos de weerstandskrachten.<br>Bereken de grootte van de resulterende kracht ${wat}.`, fig, antw: F, dim: 'F', sig: 2, eenheid: 'N', marge: 0.04,
          uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram', `<i>m</i> = ${m} kg`], '<i>F</i><sub>res</sub>', ['<i>a</i> = steilheid van het stuk grafiek'].concat(st)) }; } },
    { id: 'g-straaljager', titel: 'Straaljager op een vliegdekschip (opgave 32)', steun: ['b-avt', 'b-F'], gen(H) {
        const m = H.int(18, 30) * 1000, v = H.int(200, 260), t = H.n(2.0, 3.5, 2); const a = v / 3.6 / t.v, F = m * a;
        return { tekst: `Een straaljager met een massa van ${H.f(m, 2)} kg landt met ${v} km h⁻¹ op een vliegdekschip en wordt door een kabel in ${t.t} s tot stilstand gebracht. Neem aan dat de straaljager eenparig vertraagt.<br>Bereken de gemiddelde remkracht van de kabel.`, antw: F, dim: 'F', sig: 2, eenheid: 'kN',
          uitleg: H.uitw([`<i>m</i> = ${H.f(m, 2)} kg`, `Δ<i>v</i> = ${v} km h⁻¹ = ${H.f(v / 3.6, 3)} m s⁻¹`, `Δ<i>t</i> = ${t.t} s`], '<i>F</i><sub>rem</sub>', [`<i>a</i> = ${H.f(v / 3.6, 3)} / ${t.t} = ${H.f(a, 3)} m s⁻²`, `<i>F</i> = <i>ma</i> = ${H.f(m, 2)} × ${H.f(a, 3)} = ${H.f(F, 3)} N`]) }; } }
  ]}
  ]
};
})();
