/* Individueel oefenen – HAVO 4 · H4 Trillingen en golven · §4.3 Resonantie
   Bron: Polaris natuurkunde havo 4, blz. 122–127 (opgaven 26–34). Gebruikt window.H4H4 en window.V4H4 (laad h4-h4-1.js eerder).
   Eigenfrequentie en resonantie. De slingerformule T = 2π√(l/g) staat alleen in de opgaven: in de vraag gegeven (vaste keuze).
   Snelheid via een getekende raaklijn (zoals opgave 31 en 34). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H4, W = K.W, V = W.V, PI2 = W.TWEEPI, G = W.G;
const Tms = (m, C) => PI2 * Math.sqrt(m / C);
const SLINGER = 'Voor de trillingstijd van een slinger (schommel) geldt: <i>T</i> = 2π√(<i>l</i>/<i>g</i>), met <i>l</i> de lengte van het touw en <i>g</i> = 9,81 m s⁻².';

window.OEFENSETS['h4h4-3'] = {
  titel: '§4.3 Resonantie',
  boek: 'Polaris havo 4, §4.3 (blz. 122–123)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Eigenfrequentie, xylofoon, massa-veersysteem, schommel, resonantie en stemvorken.',
    items: [
    { id: 'h01', v: 'Wat is de eigenfrequentie van een voorwerp?', o: ['De vaste frequentie waarmee het voorwerp vanzelf trilt', 'De hoogste frequentie die het voorwerp kan hebben', 'De frequentie waarbij het voorwerp niet trilt', 'De frequentie van de klap waarmee je het aanslaat'], a: 0, uitleg: 'Elk voorwerp trilt na een tik met een eigen, vaste frequentie: de eigenfrequentie.' },
    { id: 'h02', v: 'Je slaat op de plankjes van een xylofoon. Welk plankje geeft de hoogste toon?', o: ['Het kortste plankje', 'Het langste plankje', 'Het dikste plankje', 'Ze geven allemaal dezelfde toon'], a: 0, uitleg: 'Hoe korter het plankje, hoe groter de eigenfrequentie en hoe hoger de toon.' },
    { id: 'h03', v: 'Waar hangt de eigenfrequentie van een massa-veersysteem van af?', o: ['Alleen van de massa en de veerconstante', 'Alleen van de amplitude en de veerconstante', 'Van de massa en hoe hard je die aanduwt', 'Van de zwaartekracht'], a: 0, uitleg: 'Bij een gegeven massa en veerconstante is de frequentie steeds hetzelfde: <i>T</i> = 2π√(<i>m</i>/<i>C</i>) en <i>f</i> = 1/<i>T</i>.' },
    { id: 'h04', v: 'Hoe bereken je de eigenfrequentie van een massa-veersysteem?', o: ['Eerst <i>T</i> = 2π√(<i>m</i>/<i>C</i>), daarna <i>f</i> = 1/<i>T</i>', '<i>f</i> = 2π√(<i>m</i>/<i>C</i>)', '<i>f</i> = <i>C</i>/<i>m</i>', '<i>f</i> = 2π<i>m</i>/<i>C</i>'], a: 0, uitleg: 'Zoals in voorbeeld 4: eerst de trillingstijd, dan <i>f</i> = 1/<i>T</i>.' },
    { id: 'h05', v: 'Waar hangt de eigenfrequentie van een schommel van af?', o: ['Alleen van de lengte van de touwen', 'Alleen van de massa van het kind', 'Van de amplitude en van hoe hard je duwt', 'Van hoe hard je duwt'], a: 0, fb: [null, 'Een zwaar en een licht kind schommelen even snel.', 'Hoog of laag schommelen: de frequentie blijft gelijk.', 'Duwen verandert de amplitude, niet de eigenfrequentie.'], uitleg: 'De eigenfrequentie van een schommel hangt alleen af van de lengte van de touwen.' },
    { id: 'h06', v: 'De touwen van een schommel worden korter gemaakt. Wat gebeurt er met de eigenfrequentie?', o: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk', 'Die wordt nul'], a: 0, uitleg: 'Hoe korter de touwen, hoe groter de frequentie.' },
    { id: 'h07', v: 'Wat is resonantie?', o: ['Een voorwerp wordt in trilling gebracht met een frequentie die gelijk is aan zijn eigenfrequentie', 'Een voorwerp wordt één keer in trilling gebracht, waarna de trilling door wrijving vanzelf uitdooft', 'Een voorwerp wordt in trilling gebracht met een frequentie die de helft is van zijn eigenfrequentie', 'Een golf die terugkaatst'], a: 0, uitleg: 'Bij resonantie is de frequentie van de duwtjes gelijk aan de eigenfrequentie.' },
    { id: 'h08', v: 'Wat gebeurt er met de amplitude bij resonantie?', o: ['Die neemt sterk toe', 'Die neemt af', 'Die blijft gelijk', 'Die wordt nul'], a: 0, uitleg: 'Bij resonantie wordt de uitwijking steeds groter: de amplitude neemt sterk toe.' },
    { id: 'h09', v: 'Je duwt iemand op een schommel steeds als de schommel in de achterste uiterste stand is. Waarom werkt dat goed?', o: ['De duwtjes hebben dezelfde frequentie als de eigenfrequentie: resonantie', 'Op dat punt is de snelheid het grootst, dus geeft elk duwtje de meeste energie', 'Op dat punt is de schommel het lichtst, zodat je minder hard hoeft te duwen', 'Dan worden de touwen korter'], a: 0, uitleg: 'De duwtjes komen precies in het ritme van de schommel: de amplitude wordt steeds groter.' },
    { id: 'h10', v: 'Twee stemvorken staan op een klankkast tegenover elkaar. Je slaat de linker aan. Wanneer gaat de rechter ook trillen?', o: ['Alleen als beide stemvorken dezelfde eigenfrequentie hebben', 'Altijd', 'Alleen als de rechter een hogere eigenfrequentie heeft', 'Nooit: er zit lucht tussen'], a: 0, uitleg: 'De lucht brengt de rechter stemvork in trilling met de frequentie van de linker. Dat werkt alleen bij dezelfde eigenfrequentie (resonantie).' },
    { id: 'h11', v: 'Wat trilt er mee (resoneert) in de klankkast van een stemvork?', o: ['De lucht in de klankkast', 'Alleen het hout', 'Niets', 'De tafel'], a: 0, uitleg: 'De lucht in de klankkast gaat meetrillen en versterkt de toon.' },
    { id: 'h12', v: 'Je hangt een zwaardere massa aan dezelfde veer. Wat gebeurt er met de eigenfrequentie?', o: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk', 'Die wordt nul'], a: 0, uitleg: 'Grotere <i>m</i> → grotere <i>T</i> → kleinere <i>f</i>.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eigenfrequentie van een massa-veersysteem, massa en veerconstante uit de eigenfrequentie, eigenfrequentie van een schommel.',
    templates: K.neem('v4h4-2', 'basis', [['b-f', { titel: 'Eigenfrequentie van een massa-veersysteem' }], 'b-m', 'b-C']).concat([
    { id: 'b-slinger', titel: 'Eigenfrequentie van een schommel', gen(H) {
        const l = H.n(1.5, 4.0, 2); const T = PI2 * Math.sqrt(l.v / G), f = 1 / T;
        return { tekst: `De touwen van een schommel zijn ${l.t} m lang. ${SLINGER}<br>Bereken de eigenfrequentie van de schommel.`, antw: f, dim: 'f', sig: l.s, eenheid: 'Hz',
          valk: [[T, 'Dat is de trillingstijd; <i>f</i> = 1/<i>T</i>.'], [1 / (PI2 * Math.sqrt(G / l.v)), 'Je hebt <i>l</i> en <i>g</i> omgedraaid: <i>T</i> = 2π√(<i>l</i>/<i>g</i>).']],
          uitleg: H.uitw([`<i>l</i> = ${l.t} m`, '<i>g</i> = 9,81 m s⁻²'], '<i>f</i>', [`<i>T</i> = 2π√(<i>l</i>/<i>g</i>) = 2π × √(${l.t} / 9,81) = ${H.f(T, 3)} s`, `<i>f</i> = 1/<i>T</i> = ${H.f(f, 3)} Hz`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Resonantie in het dagelijks leven, schommel, stemvorken, demping en harmonisch of niet.',
    items: K.neem('v4h4-2', 'uitleg', ['u07', 'u11', 'u05', ['u06', { o2: ['Er werkt dan ook een wrijvingskracht die niet evenredig is met de uitwijking: de amplitude neemt af', 'De wrijvingskracht blijft evenredig met de uitwijking, maar de trillingstijd wordt steeds groter', 'Een bal is te groot om harmonisch te kunnen trillen; dat kan alleen een heel klein blokje aan een veer'], uitleg: 'Met wrijving werkt naast de veerkracht ook een kracht die van de snelheid afhangt. De kracht is dan niet meer evenredig met de uitwijking: de trilling is gedempt.' }]]).concat([
    { id: 'h-schommelm', type: 'twee', v: 'Op een schommel zit eerst een licht kind en daarna een zwaar kind. De touwen blijven even lang.<br><b>Wat gebeurt er met de eigenfrequentie van de schommel?</b>', o1: ['Die blijft gelijk', 'Die wordt kleiner', 'Die wordt groter'], a1: 0,
      o2: ['De eigenfrequentie van een schommel hangt alleen af van de lengte van de touwen', 'Een zwaarder kind schommelt langzamer, net als een massa aan een veer', 'Een zwaarder kind duwt harder'], a2: 0,
      fb2: [null, 'Bij een massa-veersysteem wel, maar bij een schommel speelt de massa geen rol.', 'Hoe hard je duwt, verandert de amplitude.'], uitleg: 'Schommel: alleen de touwlengte telt. Massa-veersysteem: massa en veerconstante tellen.' },
    { id: 'h-schommelA', type: 'twee', v: 'Je schommelt eerst rustig en daarna heel hoog (grotere amplitude).<br><b>Wat gebeurt er met de eigenfrequentie?</b>', o1: ['Die blijft gelijk', 'Die wordt kleiner', 'Die wordt groter'], a1: 0,
      o2: ['De eigenfrequentie hangt niet af van de amplitude', 'Een grotere afstand kost meer tijd, dus <i>f</i> wordt kleiner', 'Hoog schommelen gaat sneller, dus <i>f</i> wordt groter'], a2: 0, uitleg: 'Je legt een grotere afstand af, maar gaat ook sneller: de trillingstijd blijft gelijk.' },
    { id: 'h-brug', type: 'twee', v: 'Soldaten die over een brug marcheren, moeten uit de pas lopen.<br><b>Waarom?</b>', o1: ['Om resonantie van de brug te voorkomen', 'Om de brug minder zwaar te belasten', 'Om minder lawaai te maken'], a1: 0,
      o2: ['Stappen met dezelfde frequentie als de eigenfrequentie van de brug laten de brug steeds sterker trillen', 'Als alle soldaten in de pas lopen, zijn ze samen zwaarder en kan de brug hun gewicht niet meer dragen', 'Een brug heeft geen eigenfrequentie, dus de brug neemt de frequentie van de stappen over en gaat trillen'], a2: 0,
      fb2: [null, 'De massa blijft gelijk; het gaat om het ritme.', 'Elke brug heeft een eigenfrequentie.'], uitleg: 'Duwtjes in het ritme van de eigenfrequentie → resonantie → steeds grotere amplitude.' },
    { id: 'h-glas', type: 'twee', v: 'Een zanger zingt een toon en een wijnglas springt kapot.<br><b>Wat moet er gelden voor de toon?</b>', o1: ['De frequentie is gelijk aan de eigenfrequentie van het glas', 'De toon is zo hoog mogelijk, met een heel kleine golflengte', 'De toon is zo laag mogelijk, met een heel grote golflengte'], a1: 0,
      o2: ['Dan treedt er resonantie op en wordt de trilling van het glas steeds groter', 'Hoge tonen hebben meer kracht, waardoor het glas in één keer wordt ingedrukt', 'Lage tonen hebben een grote golflengte, die niet meer in het glas past'], a2: 0, uitleg: 'Resonantie: het glas gaat steeds sterker meetrillen tot het breekt.' },
    { id: 'h-stemvork', type: 'twee', v: 'Je zet een stemvork van 440 Hz naast een stemvork van 512 Hz, met de klankkasten naar elkaar toe. Je slaat de stemvork van 440 Hz aan.<br><b>Gaat de andere stemvork duidelijk meetrillen?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De eigenfrequenties zijn verschillend, dus er is geen resonantie', 'Geluid kan niet van de ene klankkast naar de andere klankkast gaan', 'Een stemvork met een hogere frequentie trilt altijd mee met een lagere'], a2: 0, uitleg: 'Meetrillen (resonantie) lukt alleen als beide stemvorken dezelfde eigenfrequentie hebben.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Resonantie bij hobbels en kuilen, trilmachine, motor met bestuurder, schommel met kortere touwen en snelheid met een raaklijn.',
    templates: K.neem('v4h4-2', 'gevorderd', ['g-hobbels', 'g-trilmachine']).concat(K.neem('v4h4-3', 'gevorderd', [['g-raak', { steun: ['b-f'] }]])).concat([
    { id: 'g-vrachtwagen', titel: 'Vrachtwagen in resonantie', steun: ['b-f'], gen(H) {
        const m = H.int(8, 16), C = H.n(1.5, 4.0, 2), d = H.int(30, 60); const T = Tms(m * 1000, C.v * 1e5), v = d / T;
        return { tekst: `Een vrachtwagen van ${m} ton staat op veren met samen een veerconstante van ${C.t}·10⁵ N m⁻¹. Hij rijdt over een weg met kuilen op onderlinge afstanden van ${d} m.<br>Bereken bij welke snelheid de vrachtwagen in resonantie komt. Bereken eerst de trillingstijd.`, antw: v, dim: 'v', sig: 2, eenheid: 'km h⁻¹',
          valk: [[d * T, 'De vrachtwagen moet ' + d + ' m afleggen in één trillingstijd: <i>v</i> = <i>s</i>/<i>T</i>.'], [d / Tms(m, C.v * 1e5), 'Reken ton om naar kg (1 ton = 1000 kg).']],
          uitleg: H.uitw([`<i>m</i> = ${m} ton = ${m * 1000} kg`, `<i>C</i> = ${C.t}·10⁵ N m⁻¹`, `afstand tussen de kuilen: ${d} m`], '<i>v</i>', [`<i>T</i> = 2π√(<i>m</i>/<i>C</i>) = 2π × √(${m * 1000} / ${H.f(C.v * 1e5, 2)}) = ${H.f(T, 3)} s`, `Resonantie: in één trillingstijd ${d} m afleggen`, `<i>v</i> = <i>s</i>/<i>T</i> = ${d} / ${H.f(T, 3)} = ${H.f(v, 3)} m s⁻¹ = ${H.f(v * 3.6, 3)} km h⁻¹`]) }; } },
    { id: 'g-motor', titel: 'Massa van een motor', steun: ['b-m'], gen(H) {
        const mb = H.int(60, 90), C = H.int(25, 45), f = H.n(1.6, 2.4, 2); const T = 1 / f.v, m = C * 1000 * (T / PI2) ** 2, mm = m - mb;
        if (mm < 80) return this.gen(H);
        return { tekst: `Een motor met bestuurder (${mb} kg) staat op veren met samen een veerconstante van ${C}·10³ N m⁻¹. Bij een hobbel trillen motor en bestuurder samen met een eigenfrequentie van ${f.t} Hz.<br>Bereken de massa van de motor.`, antw: mm, dim: 'm', sig: 2, eenheid: 'kg', marge: 0.03,
          valk: [[m, 'Dat is de massa van motor en bestuurder samen.'], [C * 1000 * (f.v / PI2) ** 2 - mb, 'Reken eerst <i>T</i> = 1/<i>f</i> uit.']],
          uitleg: H.uitw([`<i>C</i> = ${C}·10³ N m⁻¹`, `<i>f</i> = ${f.t} Hz`, `<i>m</i><sub>bestuurder</sub> = ${mb} kg`], '<i>m</i><sub>motor</sub>', [`<i>T</i> = 1/<i>f</i> = ${H.f(T, 3)} s`, `<i>m</i> = (<i>T</i>/2π)² × <i>C</i> = (${H.f(T, 3)} / 2π)² × ${C * 1000} = ${H.f(m, 3)} kg`, `<i>m</i><sub>motor</sub> = ${H.f(m, 3)} − ${mb} = ${H.f(mm, 3)} kg`]) }; } },
    { id: 'g-touwen', titel: 'Schommel met kortere touwen', steun: ['b-slinger'], gen(H) {
        const l1 = H.kies([2.5, 3.0, 3.5, 4.0]), dl = H.kies([0.5, 0.8, 1.0]); const l2 = l1 - dl, f2 = 1 / (PI2 * Math.sqrt(l2 / G)), f1 = 1 / (PI2 * Math.sqrt(l1 / G));
        return { tekst: `De touwen van een schommel zijn ${H.f(l1, 2)} m lang. Je maakt ze ${H.f(dl * 100, 2)} cm korter. ${SLINGER}<br>Bereken de nieuwe eigenfrequentie van de schommel.`, antw: f2, dim: 'f', sig: 2, eenheid: 'Hz',
          valk: [[f1, 'Dat is de eigenfrequentie met de oude touwen.'], [1 / (PI2 * Math.sqrt((l1 + dl) / G)), 'De touwen worden korter, niet langer.']],
          uitleg: H.uitw([`<i>l</i> = ${H.f(l1, 2)} − ${H.f(dl, 2)} = ${H.f(l2, 2)} m`], '<i>f</i>', [`<i>T</i> = 2π√(${H.f(l2, 2)} / 9,81) = ${H.f(PI2 * Math.sqrt(l2 / G), 3)} s`, `<i>f</i> = 1/<i>T</i> = ${H.f(f2, 3)} Hz`, '<span class="let">Kortere touwen → grotere eigenfrequentie.</span>']) }; } }
  ])}
  ]
};
W.schoon(window.OEFENSETS['h4h4-3']);
})();
