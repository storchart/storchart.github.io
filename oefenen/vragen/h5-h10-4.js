/* Individueel oefenen – HAVO 5 · H10 Straling en het menselijk lichaam · §10.4 Nucleaire geneeskunde
   Bron: Polaris natuurkunde havo 5, blz. 144–149, opgaven 37–46.
   Keuze Sjoerd (9 dec 2026): basis met een geheel aantal halveringstijden; gevorderd ook (½)ⁿ met een niet-geheel aantal (voorbeeld 4).
   Halveringstijden en soort verval zoeken leerlingen op in BiNaS tabel 25A (waarden in window.H5H10.MED, 7e editie). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, D = window.H5H10, M = D.MED;
const iso = naam => { const [X, a] = naam.split('-'); const A = parseInt(a, 10); return Object.assign({ naam, X, A, Z: K.Zvan(X), elem: K.NAAM[K.Zvan(X)] }, M[naam]); };
const BETAG = Object.keys(M).filter(k => M[k].s === 'β' && !k.endsWith('m'));
const TRACERS = Object.keys(M).filter(k => ['h', 'dag', 'min'].includes(M[k].t[1]) && M[k].t[0] < 100);
const plusG = (s, g) => g ? s + ' + ' + K.GAM : s;
const tw = (v, e) => D.tijdTxt(v, e);
const TS = { s: 1, min: 60, h: 3600, dag: 86400, jaar: 3.156e7 };

window.OEFENSETS['h5h10-4'] = {
  titel: '§10.4 Nucleaire geneeskunde',
  boek: 'Polaris havo 5, §10.4 (blz. 144–145)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Medische isotopen, tracers en hun eisen, activiteit en halveringstijd, beeldvorming met een gammacamera en radiotherapie.',
    items: [
    { id: 't01', v: 'Waarvoor worden medische isotopen gebruikt?', o: ['Voor diagnose, bestraling en pijnbestrijding', 'Voor röntgenfoto\'s, echo\'s en MRI-scans', 'Voor het opwekken van energie in ziekenhuizen', 'Om ultrageluid te maken'], a: 0, uitleg: 'Radioactieve isotopen in de geneeskunde heten medische isotopen.' },
    { id: 't02', v: 'Waar worden de meeste medische isotopen gemaakt?', o: ['In kernreactoren, zoals in Petten', 'In röntgenbuizen', 'In ziekenhuisapotheken uit gewone stoffen', 'In de zon'], a: 0, uitleg: 'Petten (Noord-Holland) is een van de grootste productielocaties ter wereld.' },
    { id: 't03', v: 'Hoe wordt het belangrijke medische isotoop Mo-99 gemaakt?', o: ['Door een neutron in de kern van een andere isotoop te schieten', 'Door uranium α-deeltjes uit te laten zenden tot er Mo-99 overblijft', 'Door een elektron in de kern van een andere isotoop te schieten', 'Door molybdeen te verhitten'], a: 0, uitleg: 'Voorbeeld 3: ⁹⁸₄₂Mo + ¹₀n → ⁹⁹₄₂Mo.' },
    { id: 't04', v: 'Wat is een tracer?', o: ['Een radioactieve stof die de patiënt krijgt om de activiteit van weefsels in beeld te brengen', 'Een apparaat dat buiten het lichaam de straling meet die uit de weefsels van de patiënt komt', 'Een stof die de patiënt krijgt om gezonde weefsels tegen de straling te beschermen', 'Een röntgenfoto van een orgaan'], a: 0, uitleg: 'Nucleaire diagnostiek gebruikt de straling van tracers.' },
    { id: 't05', v: 'Waarom moet een tracer zich binden aan een molecuul dat in het onderzochte weefsel voorkomt?', o: ['Zodat de stof zich ophoopt in dat weefsel', 'Zodat de stof sneller vervalt', 'Zodat de stof geen straling meer uitzendt', 'Zodat de patiënt de stof uitplast'], a: 0, uitleg: 'Eerste eis aan een tracer.' },
    { id: 't06', v: 'Waarom moet een tracer een gammastraler zijn?', o: ['Alleen γ-straling komt door het lichaam naar buiten, naar de camera', 'γ-straling ioniseert het meest en is daardoor goed te meten', 'γ-straling heeft de kleinste dracht en blijft in het orgaan', 'γ-straling is niet gevaarlijk'], a: 0, fb: [null, 'Juist α ioniseert het meest.', 'Andersom.', 'Ook γ is ioniserend.'], uitleg: 'Tweede eis: een gammastraler.' },
    { id: 't07', v: 'Waarom mag een tracer zo weinig mogelijk α- of β-straling uitzenden?', o: ['Die straling komt niet uit het lichaam en beschadigt het weefsel', 'Die straling heeft zoveel energie dat ze de gammacamera verstoort', 'Die straling maakt de tracer zwaarder', 'Die straling maakt de halveringstijd van de tracer veel korter'], a: 0, uitleg: 'α en β worden in het lichaam geabsorbeerd: alleen schade, geen beeld.' },
    { id: 't08', v: 'Wat is de halveringstijd?', o: ['De tijd waarin de helft van de kernen van een radioactieve stof vervalt', 'De helft van de tijd dat een radioactieve stof nog straling uitzendt', 'De tijd waarin alle kernen van een radioactieve stof zijn vervallen', 'De tijd tot de helft van de patiënt is bestraald'], a: 0, uitleg: 'Voor elke isotoop anders (BiNaS tabel 25A).' },
    { id: 't09', v: 'Wat is de activiteit van een radioactieve stof?', o: ['Het aantal kernen dat per seconde vervalt', 'De energie die de stof per seconde uitzendt', 'Het aantal radioactieve kernen dat er nog is', 'De dracht van de straling'], a: 0, uitleg: 'Activiteit in becquerel (Bq): vervallen kernen per seconde.' },
    { id: 't10', v: 'De helft van de stof is vervallen. Wat is er dan met de activiteit gebeurd?', o: ['Die is ook gehalveerd', 'Die is gelijk gebleven', 'Die is verdubbeld', 'Die is nul'], a: 0, uitleg: 'De activiteit hangt af van de hoeveelheid stof.' },
    { id: 't11', v: 'Wat geldt voor een stof met een <b>kleine</b> halveringstijd?', o: ['De activiteit is hoog, dus er is weinig stof nodig', 'De activiteit is laag, dus er is veel stof nodig', 'De stof blijft dagenlang in het lichaam actief', 'De stof is geen gammastraler'], a: 0, uitleg: 'Snel verval → veel vervallen per seconde.' },
    { id: 't12', v: 'Waarom mag de halveringstijd van een tracer niet te klein zijn?', o: ['Na het vervoer naar de patiënt moet er nog een meetbare activiteit zijn', 'De activiteit is dan te laag om er een scherp beeld van te kunnen maken', 'De patiënt blijft dan te lang radioactief en moet in het ziekenhuis blijven', 'Dan zendt de stof α-straling uit'], a: 0, uitleg: 'Het vervoer van de productielocatie naar de patiënt kost enkele uren.' },
    { id: 't13', v: 'Waarom mag de halveringstijd van een tracer niet te groot zijn?', o: ['De activiteit is dan laag (vaag beeld) en de patiënt blijft lang radioactief', 'De stof is dan al vervallen voordat hij vanuit de fabriek bij de patiënt aankomt', 'De activiteit is dan te hoog (overbelicht beeld) en de patiënt krijgt brandwonden', 'Dan komt de straling niet uit het lichaam'], a: 0, uitleg: 'De activiteit moet na enkele dagen weer laag zijn; pas dan mag de patiënt bij andere mensen komen.' },
    { id: 't14', v: 'Welk apparaat maakt de straling van een tracer zichtbaar?', o: ['Een gammacamera', 'Een transducer', 'Een röntgenbuis', 'Een dosimeter'], a: 0, uitleg: 'Een computer stelt uit de signalen van de detectoren een beeld samen (figuur 10.11).' },
    { id: 't15', v: 'Waarom wordt het beeld van de gammacamera vaak gecombineerd met een röntgenfoto?', o: ['Voor een goede plaatsbepaling', 'Om de tracer te activeren', 'Om de stralingsdosis te verlagen', 'Omdat de gammacamera geen beeld maakt'], a: 0, uitleg: 'Zo weet de arts precies waar de tracer zich heeft opgehoopt.' },
    { id: 't16', v: 'Wat is radiotherapie?', o: ['Behandeling van tumoren door tumorweefsel met ioniserende straling te doden', 'Onderzoek van tumoren door met röntgenstraling een foto van het weefsel te maken', 'Opsporen van tumoren door de patiënt een radioactieve tracer toe te dienen', 'Bescherming tegen straling'], a: 0, uitleg: 'Therapeutisch gebruik van straling.' },
    { id: 't17', v: 'Waarvoor is β-straling bij uitwendige bestraling geschikt?', o: ['Om tumorweefsel in de huid te doden', 'Om tumoren diep in het lichaam te doden', 'Om een beeld van de huid te maken', 'Om botten te bestralen'], a: 0, uitleg: 'β-straling dringt niet diep in het lichaam door.' },
    { id: 't18', v: 'Wat is inwendige bestraling?', o: ['Een radioactieve bron wordt vlak bij een tumor in het lichaam gebracht', 'Een röntgenbuis bestraalt een tumor in het lichaam vanuit alle richtingen', 'Bestraling van de huid met β-straling', 'Een patiënt slikt een tracer in waarmee een orgaan in beeld wordt gebracht'], a: 0, uitleg: 'Met α-, β- of γ-stralers; vooral zinvol als de plaats van de tumor nauwkeurig bekend is.' },
    { id: 't19', v: 'Wat is het verschil tussen een diagnostische en een therapeutische toepassing?', o: ['Diagnostisch: onderzoeken wat er is (weinig straling); therapeutisch: behandelen (veel straling)', 'Diagnostisch: onderzoeken met α-straling; therapeutisch: behandelen met alleen γ-straling', 'Er is geen verschil', 'Diagnostisch: onderzoeken wat er is (veel straling); therapeutisch: behandelen (weinig straling)'], a: 0, uitleg: 'Opgave 37a.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Geheel aantal halveringstijden: hoeveel is er over, na hoeveel tijd, activiteit; vervalvergelijking van een medisch isotoop. BiNaS tabel 25A.',
    templates: [
    { id: 'b-over', titel: 'Hoeveel procent is er over?', gen(H) {
        const i = iso(H.kies(TRACERS)), n = H.int(1, 5), t = n * i.t[0];
        return { tekst: `Een patiënt krijgt ${i.naam} toegediend.<br>Bereken hoeveel procent van de activiteit er na ${tw(t, i.t[1])} nog over is. Zoek de halveringstijd op in BiNaS tabel 25A.`, antw: 100 / 2 ** n, dim: 'pct', sig: 3, eenheid: '%',
          valk: [[100 - 100 / 2 ** n, 'Dat is het percentage waarmee de activiteit is afgenomen.']],
          uitleg: H.uitw([`<i>t</i> = ${tw(t, i.t[1])}`, `<i>t</i>½ = ${tw(i.t[0], i.t[1])} (BiNaS 25A)`], 'percentage over', [`<i>n</i> = <i>t</i>/<i>t</i>½ = ${n}`, `over: 100% × (½)${K.sup(n)} = ${K.g(100 / 2 ** n)}%`]) }; } },
    { id: 'b-tijd', titel: 'Na hoeveel tijd?', gen(H) {
        const i = iso(H.kies(TRACERS)), n = H.int(2, 5), p = 100 / 2 ** n;
        return { tekst: `Van een dosis ${i.naam} is nog ${K.g(p)}% van de activiteit over.<br>Bereken hoeveel tijd er verstreken is. Zoek de halveringstijd op in BiNaS tabel 25A.`, antw: n * i.t[0] * TS[i.t[1]], dim: 't', sig: Math.max(2, D.sigV(i.t[0])), eenheid: i.t[1] === 'dag' ? 'dag' : i.t[1],
          valk: [[(n - 1) * i.t[0] * TS[i.t[1]], 'Tel nog eens hoe vaak je moet halveren.'], [(n + 1) * i.t[0] * TS[i.t[1]], 'Tel nog eens hoe vaak je moet halveren.']],
          uitleg: H.uitw([`over: ${K.g(p)}%`, `<i>t</i>½ = ${tw(i.t[0], i.t[1])} (BiNaS 25A)`], '<i>t</i>', [`${K.g(p)}% = 100% × (½)ⁿ → <i>n</i> = ${n}`, `<i>t</i> = <i>n</i>·<i>t</i>½ = ${n} × ${K.g(i.t[0])} = ${tw(n * i.t[0], i.t[1])}`]) }; } },
    { id: 'b-A', titel: 'Activiteit na een aantal halveringstijden', gen(H) {
        const i = iso(H.kies(TRACERS)), n = H.int(1, 4), A0 = H.kies([200, 400, 500, 800, 1000, 1200, 1600]), A = A0 / 2 ** n;
        return { tekst: `Een tracer met ${i.naam} heeft bij het inspuiten een activiteit van ${A0} MBq.<br>Bereken de activiteit ${tw(n * i.t[0], i.t[1])} later. Zoek de halveringstijd op in BiNaS tabel 25A.`, antw: A * 1e6, dim: 'Act', sig: 3, eenheid: 'MBq',
          uitleg: H.uitw([`<i>A</i>₀ = ${A0} MBq`, `<i>t</i> = ${tw(n * i.t[0], i.t[1])}, <i>t</i>½ = ${tw(i.t[0], i.t[1])} (BiNaS 25A)`], '<i>A</i>', [`<i>n</i> = ${n}`, `<i>A</i> = ${A0} × (½)${K.sup(n)} = ${K.g(A)} MBq`]) }; } },
    { id: 'b-vgl', titel: 'Vervalvergelijking van een medisch isotoop', gen(H) {
        const i = iso(H.kies(BETAG)), d = K.dochter(i), goed = plusG(K.vgl(i), i.g);
        return { mc: true, v: `${i.naam} wordt in de geneeskunde gebruikt. Zoek in BiNaS tabel 25A op welke straling het uitzendt.<br><b>Welke vervalvergelijking is goed?</b>`, o: K.opties(goed, K.vglFout(i).map(s => plusG(s, i.g)).concat([plusG(K.vgl(i), !i.g)])),
          uitleg: `BiNaS 25A: ${i.naam} is een β⁻-straler${i.g ? ' en zendt ook γ-straling uit' : ''}.<br>${K.notatie(i)} → ${K.ELEK} + <sup>A</sup><sub>Z</sub>X${i.g ? ' + ' + K.GAM : ''}<br>${i.Z} = −1 + <i>Z</i> → <i>Z</i> = ${d.Z}: ${K.NAAM[d.Z]} (${K.SYM[d.Z]}); ${i.A} = 0 + <i>A</i> → <i>A</i> = ${d.A}<br>${goed}` }; } },
    { id: 'b-gamma', titel: 'Zendt dit isotoop γ-straling uit?', gen(H) {
        const k = H.kies(Object.keys(M).filter(x => M[x].s !== 'γ')), i = M[k];
        return { mc: true, v: `<b>Kan ${k} als tracer voor een gammacamera worden gebruikt?</b> Zoek in BiNaS tabel 25A op welke straling het uitzendt.`, o: i.g ? ['Ja, het zendt γ-straling uit', 'Nee, het zendt alleen β-straling uit', 'Nee, het zendt alleen α-straling uit', 'Nee, het is niet radioactief'] : ['Nee, het zendt geen γ-straling uit', 'Ja, het zendt γ-straling uit', 'Ja, alle radioactieve stoffen zijn geschikt', 'Ja, β-straling komt ook door het lichaam heen'],
          uitleg: `BiNaS 25A: ${k} – ${i.s === 'β' ? 'β⁻' : i.s}${i.g ? ', γ' : ''}. ${i.g ? 'De γ-straling komt uit het lichaam en kan worden gemeten. (Of het een goede tracer is, hangt ook van de halveringstijd af.)' : 'Zonder γ-straling komt er niets uit het lichaam naar de camera.'}` }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'De beste tracer kiezen, halveringstijd en activiteit, diagnose en behandeling met dezelfde stof.',
    items: [
    { id: 'u01', type: 'twee', v: 'Voor onderzoek van de nieren kun je kiezen uit I-123 (13,2 h, γ), I-125 (59 d, γ), I-128 (25 min, β en γ) en I-131 (8,0 d, β en γ).<br><b>Welke is het geschiktst als tracer?</b>', o1: ['I-123', 'I-125', 'I-128', 'I-131'], a1: 0,
      o2: ['Gammastraler zonder β-straling, met een halveringstijd die niet te kort en niet te lang is', 'Gammastraler met de langste halveringstijd, want dan heb je alle tijd om een goed beeld te maken', 'De kortste halveringstijd geeft de minste straling, en β-straling heeft geen invloed op weefsel', 'β-straling helpt bij het maken van het beeld'], a2: 0,
      fb1: [null, '59 dagen is veel te lang.', '25 minuten is te kort voor het vervoer.', 'I-131 zendt ook β-straling uit en blijft lang actief.'], fb2: [null, 'Dan blijft de patiënt te lang radioactief.', 'Dan is er na het vervoer weinig over.', 'β-straling komt niet uit het lichaam.'], uitleg: 'Opgave 40a.' },
    { id: 'u02', type: 'twee', v: 'Ca-45 is een β⁻-straler zonder γ-straling.<br><b>Is Ca-45 geschikt als tracer?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Zonder γ-straling komt er geen straling uit het lichaam naar de camera', 'β-straling dringt juist makkelijk door het lichaam heen naar de camera', 'Calcium hoopt zich niet op in botten, dus er valt niets te zien', 'De halveringstijd is te kort'], a2: 0,
      fb1: [null, 'Wat meet de gammacamera?'], fb2: [null, 'β-straling heeft een kleine dracht.', 'Calcium doet dat juist wel.', '163 dagen is juist lang.'], uitleg: 'Opgave 38a.' },
    { id: 'u03', type: 'twee', v: 'Cu-67 zendt β- en γ-straling uit.<br><b>Kun je Cu-67 gebruiken voor beeldvorming én voor behandeling?</b>', o1: ['Ja, voor allebei', 'Alleen voor beeldvorming', 'Alleen voor behandeling'], a1: 0,
      o2: ['De γ-straling komt uit het lichaam (beeld); de β-straling geeft zijn energie af in de tumor (behandeling)', 'De β-straling komt uit het lichaam (beeld); de γ-straling geeft zijn energie af in de tumor (behandeling)', 'Alleen γ-straling ioniseert', 'Voor een beeld is een tracer nodig en voor een behandeling een bron; één stof kan maar één van beide zijn'], a2: 0,
      fb1: [null, 'Wat doet de β-straling?', 'Wat doet de γ-straling?'], fb2: [null, 'Andersom.', 'β-straling ioniseert ook.', 'Nee.'], uitleg: 'Opgave 41b en toets A.' },
    { id: 'u04', type: 'twee', v: 'N-16 is een gammastraler met een halveringstijd van 7,13 s.<br><b>Is N-16 praktisch bruikbaar als tracer?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Na het vervoer van de productieplaats naar de patiënt is er vrijwel niets meer over', 'Bij een korte halveringstijd hoort een lage activiteit, dus het beeld wordt te vaag', 'N-16 is een isotoop van stikstof en kan zich niet aan een ander molecuul binden', 'Gammastralers zijn nooit geschikt'], a2: 0,
      fb1: [null, 'Denk aan het vervoer.'], fb2: [null, 'Andersom: de activiteit is juist hoog.', 'Daar gaat het niet om.', 'Juist wel.'], uitleg: 'Opgave 39e.' },
    { id: 'u05', type: 'twee', v: 'Een patiënt krijgt een tracer met een halveringstijd van 13 uur. Hij mag twee dagen geen kinderen op schoot nemen.<br><b>Waarom?</b>', o1: ['De activiteit moet eerst flink zijn afgenomen', 'De tracer is besmettelijk zoals een virus'], a1: 0,
      o2: ['Na twee dagen is de stof bijna 4 keer gehalveerd: nog ongeveer 8% van de γ-straling', 'Na twee dagen is de helft van de helft over: nog ongeveer 25% van de γ-straling', 'Kinderen zijn ongevoelig voor straling', 'In de eerste twee dagen zendt de stof ook α-straling uit, en die is het gevaarlijkst'], a2: 0,
      fb1: [null, 'Het gaat om de straling, niet om een infectie.'], fb2: [null, 'Er blijft altijd iets over.', 'Juist gevoeliger.', 'Nee.'], uitleg: 'Opgave 40d.' },
    { id: 'u06', type: 'twee', v: 'Een stof wordt niet alleen afgebroken door verval, maar ook uitgeplast.<br><b>Is de effectieve halveringstijd dan groter of kleiner dan de gewone halveringstijd?</b>', o1: ['Kleiner', 'Groter', 'Even groot'], a1: 0,
      o2: ['De hoeveelheid in het lichaam neemt sneller af, dus is ze sneller gehalveerd', 'Uitplassen vertraagt het verval', 'De halveringstijd van een isotoop ligt vast, dus is er geen verschil', 'Uitplassen verhoogt de activiteit'], a2: 0,
      fb1: [null, 'De stof verdwijnt op twee manieren.', 'Er is een tweede manier waarop de stof verdwijnt.'], fb2: [null, 'Nee.', 'Voor het verval wel, maar niet voor de hoeveelheid in het lichaam.', 'Nee.'], uitleg: 'Opgave 45d.' },
    { id: 'u07', type: 'twee', v: 'Een tumor in de schildklier wordt behandeld met I-131 (β en γ).<br><b>Welke straling beschadigt de tumorcellen het meest?</b>', o1: ['β-straling', 'γ-straling'], a1: 0,
      o2: ['β-straling heeft een kleine dracht en geeft al zijn energie af in het weefsel vlakbij', 'γ-straling heeft de grootste energie per foton en richt daardoor de meeste schade aan', 'γ-straling blijft in de schildklier, terwijl β-straling het lichaam meteen verlaat', 'β-straling gaat door het hele lichaam'], a2: 0,
      fb1: [null, 'γ-straling gaat grotendeels het lichaam uit.'], fb2: [null, 'Het gaat om de energie die in de tumor achterblijft.', 'Nee: γ verlaat het lichaam.', 'Nee: β heeft een kleine dracht.'], uitleg: 'Opgave 45b.' },
    { id: 'u08', v: 'Waarom is een α-straler ongeschikt als tracer?', o: ['α-straling komt niet uit het lichaam en beschadigt het weefsel sterk', 'α-straling gaat door het lichaam én door de camera heen zonder spoor', 'α-stralers hebben altijd een te korte halveringstijd voor vervoer', 'α-straling is niet ioniserend'], a: 0, uitleg: 'α-deeltjes hebben een heel kleine dracht en ioniseren sterk.' },
    { id: 'u09', v: 'Twee tracers hebben evenveel kernen. Tracer A heeft een halveringstijd van 6 h, tracer B van 60 h. <b>Welke heeft de grootste activiteit?</b>', o: ['A', 'B', 'Ze zijn gelijk'], a: 0, uitleg: 'Opgave 37b: een kleinere halveringstijd → meer vervallen per seconde.' },
    { id: 'u10', v: 'Waarom maken ziekenhuizen sommige isotopen met een heel korte halveringstijd zelf?', o: ['Ze zouden tijdens het vervoer al grotendeels vervallen', 'Zelf maken is goedkoper dan kopen, ook bij kleine hoeveelheden', 'Zulke isotopen zijn niet radioactief', 'Radioactieve stoffen mogen niet over de weg worden vervoerd'], a: 0, uitleg: 'Opgave 44d.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: '(½)ⁿ met een niet-geheel aantal halveringstijden (voorbeeld 4), halveringstijd uit een diagram, hoeveel moet je inspuiten (opgave 46).',
    templates: [
    { id: 'g-afname', titel: 'Hoeveel procent is de activiteit afgenomen? (voorbeeld 4)', steun: ['b-over'], gen(H) {
        const i = iso(H.kies(TRACERS)), t = H.n(i.t[0] * 1.3, i.t[0] * 6.5, 2), n = t.v / i.t[0], over = 100 * 0.5 ** n;
        if (Math.abs(n - Math.round(n)) < 0.12) return this.gen(H);
        return { tekst: `Een patiënt krijgt ${i.naam} als tracer.<br>Bereken met hoeveel procent de activiteit is <b>afgenomen</b> na ${tw(t.v, i.t[1])}. Zoek de halveringstijd op in BiNaS tabel 25A.`, antw: 100 - over, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[over, 'Dat is het percentage dat er nog over is.']],
          uitleg: H.uitw([`<i>t</i> = ${tw(t.v, i.t[1])}`, `<i>t</i>½ = ${tw(i.t[0], i.t[1])} (BiNaS 25A)`], 'afname in %', [`<i>n</i> = <i>t</i>/<i>t</i>½ = ${t.t} / ${K.g(i.t[0])} = ${H.f(n, 3)}`, `over: 100% × (½)<sup>${H.f(n, 3)}</sup> = ${H.f(over, 3)}%`, `afgenomen: 100 − ${H.f(over, 3)} = ${H.f(100 - over, 3)}%`]) }; } },
    { id: 'g-jaar', titel: 'Wat is er na lange tijd over? (opgave 43)', steun: ['b-A'], gen(H) {
        const k = H.kies(['I-125', 'Sr-89', 'Fe-59', 'Ca-45', 'I-131', 'Ba-140']), i = iso(k), dur = H.kies([[30, 'dag'], [60, 'dag'], [90, 'dag'], [180, 'dag'], [1, 'jaar']]);
        const tdag = dur[1] === 'jaar' ? 365 : dur[0], n = tdag / i.t[0], A0 = H.n(2.0, 9.0, 2), A = A0.v * 0.5 ** n;
        if (n < 1.2 || n > 9 || Math.abs(n - Math.round(n)) < 0.1) return this.gen(H);
        return { tekst: `Een bron met ${k} heeft een activiteit van ${A0.t} MBq.<br>Bereken de activiteit na ${dur[1] === 'jaar' ? '1 jaar (365 dagen)' : dur[0] + ' dagen'}. Zoek de halveringstijd op in BiNaS tabel 25A.`, antw: A * 1e6, dim: 'Act', sig: 2, eenheid: A < 0.1 ? 'kBq' : 'MBq',
          uitleg: H.uitw([`<i>A</i>₀ = ${A0.t} MBq`, `<i>t</i> = ${tdag} d, <i>t</i>½ = ${tw(i.t[0], 'dag')} (BiNaS 25A)`], '<i>A</i>', [`<i>n</i> = ${tdag} / ${K.g(i.t[0])} = ${H.f(n, 3)}`, `<i>A</i> = ${A0.t} × (½)<sup>${H.f(n, 3)}</sup> = ${H.f(A, 3)} MBq`]) }; } },
    { id: 'g-graf', titel: 'Halveringstijd uit een (A,t)-diagram (opgave 46d)', steun: ['b-tijd'], gen(H) {
        const s = H.kies([4, 6, 8, 12]), k = H.int(2, 5), th = k * s, A0 = H.kies([1000, 2000, 3000, 4000]), stap = A0 / 20;
        const fig = K.kromme(H, { y0: A0, xh: th, x: { max: 20 * s, stap: s, lab: 't (h)', elke: 5 }, y: { max: A0, stap, lab: 'A (MBq)', elke: 4 } });
        return { tekst: 'Het diagram toont de activiteit van een tracer tegen de tijd.<br>Bepaal de halveringstijd.', fig, antw: th * 3600, dim: 't', sig: 2, eenheid: 'h', marge: 0.06,
          uitleg: H.uitw([`<i>A</i>₀ = ${A0} MBq`], '<i>t</i>½', [`Lees af waar <i>A</i> = ${A0 / 2} MBq: <i>t</i> = ${th} h`, '<span class="let">Aflezen: je antwoord mag 6% afwijken.</span>']) }; } },
    { id: 'g-volume', titel: 'Hoeveel moet je inspuiten? (opgave 46e)', steun: ['b-A'], gen(H) {
        const m = H.int(50, 90), dos = 37, V0 = 15, th = 46, t = H.kies([23, 46, 69, 92]), A0 = H.kies([2000, 3000, 4000, 5000]);
        const Afles = A0 * 0.5 ** (t / th), nodig = m * dos, V = nodig / Afles * V0;
        if (V > V0) return this.gen(H);
        return { tekst: `Voor een behandeling is 37 MBq per kg lichaamsmassa nodig. De patiënt heeft een massa van ${m} kg. Een flesje van ${V0} mL had bij aflevering een activiteit van ${K.g(A0)} MBq. De halveringstijd van de stof is ${th} h. De stof wordt ${t} h na aflevering ingespoten.<br>Bereken hoeveel mL er moet worden ingespoten.`, antw: V * 1e-6, dim: 'V', sig: 2, eenheid: 'mL',
          valk: [[nodig / A0 * V0 * 1e-6, 'De activiteit van het flesje is na ' + t + ' h al afgenomen.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, 37 MBq kg⁻¹`, `<i>A</i>₀ = ${K.g(A0)} MBq in ${V0} mL; <i>t</i> = ${t} h, <i>t</i>½ = ${th} h`], '<i>V</i>', [`nodig: ${m} × 37 = ${nodig} MBq`, `flesje na ${t} h: <i>n</i> = ${t}/${th} = ${H.f(t / th, 2)}, <i>A</i> = ${K.g(A0)} × (½)<sup>${H.f(t / th, 2)}</sup> = ${H.f(Afles, 3)} MBq`, `<i>V</i> = ${nodig} / ${H.f(Afles, 3)} × ${V0} = ${H.f(V, 3)} mL`]) }; } },
    { id: 'g-tijd', titel: 'Wanneer is de activiteit gedaald tot …?', steun: ['b-tijd'], gen(H) {
        const i = iso(H.kies(TRACERS)), n = H.int(3, 7), A0 = H.kies([400, 500, 800, 1000]), A = A0 / 2 ** n;
        return { tekst: `Een patiënt krijgt ${i.naam} met een activiteit van ${A0} MBq. Hij mag naar huis als de activiteit in zijn lichaam is gedaald tot ${K.g(A)} MBq. Neem aan dat er niets wordt uitgeplast.<br>Bereken na hoeveel tijd hij naar huis mag. Zoek de halveringstijd op in BiNaS tabel 25A.`, antw: n * i.t[0] * TS[i.t[1]], dim: 't', sig: Math.max(2, D.sigV(i.t[0])), eenheid: i.t[1],
          valk: [[(n - 1) * i.t[0] * TS[i.t[1]], 'Tel nog eens hoe vaak je moet halveren.']],
          uitleg: H.uitw([`<i>A</i>₀ = ${A0} MBq, <i>A</i> = ${K.g(A)} MBq`, `<i>t</i>½ = ${tw(i.t[0], i.t[1])} (BiNaS 25A)`], '<i>t</i>', [`${A0} → ${K.g(A)}: ${A0 / A} = 2${K.sup(n)}, dus <i>n</i> = ${n}`, `<i>t</i> = ${n} × ${K.g(i.t[0])} = ${tw(n * i.t[0], i.t[1])}`]) }; } }
  ]}
  ]
};
})();
