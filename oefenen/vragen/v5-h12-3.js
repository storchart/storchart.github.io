/* Individueel oefenen – VWO 5 · H12 Medische beeldvorming · §12.3 Nucleaire geneeskunde
   Bron: Polaris natuurkunde vwo 5, blz. 200–205, opgaven 26–34 en toetsvoorbereiding 3–4.
   Tracers, gammacamera, PET-scan (β⁺-straler, annihilatie, creatie). Halveringstijd met (½)ⁿ en A = ln2·N/t½: voorkennis vwo 4 H5.
   Basis met een geheel aantal halveringstijden; gevorderd ook niet-geheel. Halveringstijden en soort verval uit BiNaS 25A
   (window.H5H10.MED); van de β⁺-stralers staat de halveringstijd in de vraag. Gebruikt window.V5H12 (v5-h12-1.js). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, D = window.H5H10, V = window.V5H12, M = D.MED, C = V.C, U = V.U;
const neem = V.neem;
/* positronstralers (β⁺); halveringstijd staat in de vraag */
const POS = [['C-11', 20.4, 'min'], ['N-13', 9.97, 'min'], ['O-15', 2.04, 'min'], ['F-18', 110, 'min'], ['Ga-68', 68, 'min'], ['Rb-82', 1.27, 'min']];
const POSI = '⁰₊₁e';
const pVgl = (A, Z, X, A2, Z2, X2) => `${K.nuc(A, Z, X)} → ${POSI} + ${K.nuc(A2, Z2, X2)}`;
const TS = { s: 1, min: 60, h: 3600, dag: 86400, jaar: 3.156e7 };
const tw = (v, e) => D.tijdTxt(v, e);
const TRACERS = Object.keys(M).filter(k => ['h', 'dag', 'min'].includes(M[k].t[1]) && M[k].t[0] < 100);

window.OEFENSETS['v5h12-3'] = {
  titel: '§12.3 Nucleaire geneeskunde',
  boek: 'Polaris vwo 5, §12.3 (blz. 200–201)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Tracers en hun eisen, halveringstijd, de gammacamera, de PET-scan met een positronstraler, annihilatie en creatie.',
    items: [
    { id: 't01', v: 'Wat doet nucleaire diagnostiek?', o: ['Met de straling van radioactieve stoffen de activiteit van weefsels in beeld brengen', 'Met ultrageluid dat op weefsels terugkaatst de vorm van organen in beeld brengen', 'Met magnetische velden waterstofkernen laten omklappen', 'Met röntgenstraling van buiten het lichaam tumoren in weefsels bestralen'], a: 0, uitleg: 'De radioactieve stoffen die daarvoor worden gebruikt, heten tracers.' },
    { id: 't02', v: 'Wat is een tracer?', o: ['Een radioactieve stof die de patiënt krijgt toegediend om weefsels in beeld te brengen', 'Een apparaat dat de straling meet die uit de weefsels van de patiënt naar buiten komt', 'Een stof die de patiënt krijgt toegediend om de straling in het lichaam tegen te houden', 'Een röntgenfoto van een orgaan'], a: 0, uitleg: 'Meestal via een bloedvat; de straling wordt buiten het lichaam met een camera opgevangen.' },
    { id: 't03', v: 'Waarom moet een tracer zich chemisch binden aan een molecuul dat in het onderzochte weefsel voorkomt?', o: ['Zodat de tracer zich ophoopt in dat weefsel', 'Zodat de tracer sneller vervalt', 'Zodat de tracer geen straling meer uitzendt', 'Zodat de patiënt de tracer snel uitplast'], a: 0, uitleg: 'Eerste eis aan een tracer.' },
    { id: 't04', v: 'Waarom moet een tracer een gammastraler zijn?', o: ['Alleen γ-straling komt door het lichaam naar buiten', 'γ-straling ioniseert het meest van alle soorten straling', 'γ-straling heeft de kleinste dracht en blijft in het orgaan', 'γ-straling is niet schadelijk'], a: 0, fb: [null, 'Juist α ioniseert het meest.', 'Andersom.', 'Ook γ is ioniserend.'], uitleg: 'Tweede eis aan een tracer.' },
    { id: 't05', v: 'Waarom moet een tracer zo weinig mogelijk α- of β-straling uitzenden?', o: ['Die straling beschadigt het weefsel en komt niet uit het lichaam', 'Die straling komt uit het lichaam en verstoort de camera', 'Die straling maakt de tracer zwaarder', 'Die straling maakt de halveringstijd van de tracer veel korter'], a: 0, uitleg: 'α en β worden in het lichaam geabsorbeerd: alleen schade, geen beeld.' },
    { id: 't06', v: 'Wat geldt bij een <b>kleine</b> halveringstijd?', o: ['De intensiteit van de straling is hoog, dus er is weinig tracer nodig', 'De intensiteit van de straling is laag, dus er is veel tracer nodig', 'De tracer blijft daardoor dagenlang in het lichaam actief', 'De tracer is geen gammastraler'], a: 0, uitleg: 'Snel verval: veel vervallen per seconde.' },
    { id: 't07', v: 'Waarom mag de halveringstijd van een tracer niet te klein zijn?', o: ['Na het vervoer naar de patiënt moet de tracer nog enkele uren een meetbare activiteit hebben', 'De activiteit is dan bij het toedienen te laag om er een scherp beeld van te kunnen maken', 'De patiënt blijft dan te lang radioactief en moet daardoor in het ziekenhuis blijven', 'Dan zendt de stof α-straling uit'], a: 0, uitleg: 'Het vervoer van de productielocatie naar de patiënt kost tijd.' },
    { id: 't08', v: 'Waarom mag de halveringstijd van een tracer niet te groot zijn?', o: ['De activiteit moet na een dag laag genoeg zijn; pas dan mag de patiënt weer bij andere mensen komen', 'De stof vervalt dan al onderweg naar het ziekenhuis, zodat er bij de patiënt te weinig van over is', 'De activiteit is dan bij het toedienen zo hoog dat de patiënt er brandwonden van kan oplopen', 'Dan komt de straling niet uit het lichaam'], a: 0, uitleg: 'Derde eis: de halveringstijd moet passen.' },
    { id: 't09', v: 'Waar hoopt een tracer zich na toediening vaak op?', o: ['In snelgroeiend weefsel, zoals een tumor', 'In het bot, omdat dat de meeste dichtheid heeft', 'In de huid', 'Gelijkmatig verdeeld over het hele lichaam'], a: 0, uitleg: 'Snelgroeiend weefsel heeft een actieve stofwisseling.' },
    { id: 't10', v: 'Waarmee wordt de gammastraling van een tracer zichtbaar gemaakt?', o: ['Met een gammacamera', 'Met een transducer', 'Met RF-spoelen', 'Met een dosimeter'], a: 0, uitleg: 'Een computer stelt met de signalen van de detectoren een beeld samen (figuur 12.9 en 12.10).' },
    { id: 't11', v: 'Waarom wordt het beeld van een gammacamera bijna altijd gecombineerd met een röntgenfoto?', o: ['Voor een goede plaatsbepaling', 'Om de tracer te activeren', 'Om de stralingsdosis te verlagen', 'Omdat de gammacamera geen beeld maakt'], a: 0, uitleg: 'Zo weet de arts precies waar de tracer zich heeft opgehoopt.' },
    { id: 't12', v: 'Welke straling zendt de tracer bij een PET-scan uit?', o: ['β⁺-straling (positronen)', 'β⁻-straling (elektronen)', 'α-straling', 'Alleen röntgenstraling'], a: 0, uitleg: 'Zo\'n tracer heet een positronstraler: positronemissietomografie.' },
    { id: 't13', v: 'Welke stof wordt veel gebruikt bij een PET-scan?', o: ['Glucoseachtige verbindingen met fluor-18', 'Jood-131', 'Technetium-99m', 'Uranium-235'], a: 0, uitleg: 'Het bloed vervoert de tracer vooral naar weefsels met de meest actieve stofwisseling.' },
    { id: 't14', v: 'Wat gebeurt er met een uitgezonden positron in het weefsel?', o: ['Het reageert meteen met een elektron; beide verdwijnen en er ontstaan twee fotonen', 'Het reist door het lichaam heen naar buiten en wordt daar door een detector geteld', 'Het wordt meteen door een atoomkern ingevangen, die daarna een foton uitzendt', 'Het verandert in een neutron'], a: 0, uitleg: 'Dit heet annihilatie.' },
    { id: 't15', v: 'Welke reactievergelijking hoort bij annihilatie?', o: ['⁰₋₁e + ⁰₊₁e → 2 ⁰₀γ', '⁰₋₁e + ⁰₊₁e → ⁰₀γ', '⁰₊₁e → ⁰₋₁e + ⁰₀γ', '¹₁p + ⁰₋₁e → ¹₀n'], a: 0, uitleg: 'Er ontstaan twee fotonen.' },
    { id: 't16', v: 'In welke richting gaan de twee fotonen die bij annihilatie ontstaan?', o: ['In precies tegengestelde richting', 'In dezelfde richting', 'In richtingen loodrecht op elkaar', 'Allebei in een willekeurige richting'], a: 0, uitleg: 'Daardoor kan de computer een verbindingslijn tussen twee detectoren trekken.' },
    { id: 't17', v: 'Wat is creatie van een elektron-positronpaar?', o: ['Een γ-foton met genoeg energie botst op een ander foton of een kern en vormt een elektron en een positron', 'Een elektron en een positron met genoeg energie botsen op elkaar en vormen samen twee γ-fotonen', 'Een kern zendt een positron uit', 'Een γ-foton met genoeg energie botst op een atoom en slaat daar een elektron en een positron uit los'], a: 0, uitleg: 'Het omgekeerde proces van annihilatie.' },
    { id: 't18', v: 'Hoe bepaalt de PET-scanner waar een annihilatie heeft plaatsgevonden?', o: ['Twee detectoren registreren tegelijk een foton; uit de snijpunten van veel verbindingslijnen volgt de plaats', 'Eén detector meet de energie van een foton; uit het energieverlies in het weefsel volgt de afstand', 'Eén detector zendt een foton uit en vangt het weer op; uit de echotijd volgt de plaats van de annihilatie', 'Uit de relaxatietijd van de tracer'], a: 0, uitleg: 'Figuur 12.11: een ring met detectoren rond de patiënt.' },
    { id: 't19', v: 'Waarom wordt een PET-scan vaak tegelijk met een MRI-scan gemaakt?', o: ['De PET-scan toont waar de stofwisseling sterk is, de MRI-scan geeft daar een scherp beeld bij', 'De MRI-scan maakt met radiogolven de tracer actief, zodat die tijdens de PET-scan straling uitzendt', 'De PET-scan heeft het magnetische veld van de MRI-scan nodig om de positronen af te buigen', 'Om de stralingsdosis te halveren'], a: 0, uitleg: 'De computer combineert beide beelden.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Geheel aantal halveringstijden: hoeveel is er over, na hoeveel tijd, activiteit; vervalvergelijkingen (β⁻ en β⁺); tijdverschil van de fotonen bij een PET-scan. BiNaS 7A en 25A.',
    templates: neem('h5h10-4', 'basis', ['b-over', 'b-tijd', 'b-A', 'b-vgl', 'b-gamma']).concat([
    { id: 'b-pos', titel: 'Vervalvergelijking van een positronstraler', gen(H) {
        const [n, th, e] = H.kies(POS), [X, a] = n.split('-'), A = +a, Z = K.Zvan(X), d = K.SYM[Z - 1];
        const goed = pVgl(A, Z, X, A, Z - 1, d);
        const fout = [`${K.nuc(A, Z, X)} → ${K.ELEK} + ${K.nuc(A, Z + 1, K.SYM[Z + 1])}`, pVgl(A, Z, X, A, Z + 1, K.SYM[Z + 1]), pVgl(A, Z, X, A - 1, Z - 1, d), `${K.nuc(A, Z, X)} → ${K.ALFAD} + ${K.nuc(A - 4, Z - 2, K.SYM[Z - 2])}`];
        return { mc: true, v: `${n} is een positronstraler (β⁺) die bij PET-scans wordt gebruikt.<br><b>Welke vervalvergelijking is goed?</b>`, o: K.opties(goed, fout),
          uitleg: `Een positron is ${POSI}: lading +1, massagetal 0.<br>${K.nuc(A, Z, X)} → ${POSI} + <sup>A</sup><sub>Z</sub>X<br>${Z} = 1 + <i>Z</i> → <i>Z</i> = ${Z - 1}: ${K.NAAM[Z - 1]} (${d}); ${A} = 0 + <i>A</i> → <i>A</i> = ${A}<br>${goed}` }; } },
    { id: 'b-dt', titel: 'Tijdverschil van de twee fotonen bij een PET-scan (opgave 30c)', gen(H) {
        const ds = H.n(1.0, 30, 2), dt = ds.v * 0.01 / C;
        return { tekst: `Bij een annihilatie in een PET-scanner moet het ene foton ${ds.t} cm verder reizen naar zijn detector dan het andere.<br>Bereken het tijdverschil tussen de aankomst van de twee fotonen. Zoek de lichtsnelheid op in BiNaS tabel 7A.`, antw: dt, dim: 't', sig: 2, eenheid: 'ns',
          valk: [[ds.v / C, 'Reken cm om naar m.']],
          uitleg: H.uitw([`Δ<i>s</i> = ${ds.t} cm = ${H.f(ds.v * 0.01, 2)} m`, '<i>c</i> = 2,998·10⁸ m s⁻¹ (BiNaS 7A)'], 'Δ<i>t</i>', [`Δ<i>t</i> = Δ<i>s</i>/<i>c</i> = ${H.f(ds.v * 0.01, 2)} / 2,998·10⁸ = ${H.f(dt, 3)} s`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'De beste tracer kiezen, halveringstijd en activiteit, diagnose en behandeling, PET-scan en annihilatie, de gammacamera.',
    items: neem('h5h10-4', 'uitleg', [
      ['u01', { uitleg: 'Opgave 28a: geen enkele joodisotoop is alleen een gammastraler; I-123 heeft de meest geschikte halveringstijd.' }],
      ['u02', { uitleg: 'Opgave 26a.' }],
      ['u04', { uitleg: 'Opgave 29b.' }],
      ['u05', { uitleg: 'Opgave 28c.' }],
      ['u06', { uitleg: 'Opgave 28d: de hoeveelheid in het lichaam neemt af door verval én afvoer.' }],
      ['u08', { uitleg: 'α-deeltjes hebben een heel kleine dracht en ioniseren sterk.' }],
      ['u09', { uitleg: 'Een kleinere halveringstijd: meer vervallen per seconde.' }],
      ['u10', { uitleg: 'Opgave 32d.' }]
    ]).concat([
    { id: 'u11', type: 'twee', v: 'Bij een PET-scan hoopt de tracer met fluor-18 zich op in een tumor.<br><b>Waarom juist daar?</b>', o1: ['De tumor heeft een hoge stofwisseling', 'De tumor trekt positronen naar zich toe'], a1: 0,
      o2: ['Weefsel met een actieve stofwisseling neemt veel glucose op, en de tracer is een glucoseachtige stof', 'Fluor-18 bindt zich alleen aan kankercellen, en in gezonde cellen valt de tracer meteen uit elkaar', 'Positronen worden door de negatieve lading van een tumor aangetrokken en hopen zich daar op', 'In tumoren zitten geen elektronen'], a2: 0,
      fb1: [null, 'De tracer gaat mee met de glucose.'], fb2: [null, 'Nee: ook ander actief weefsel neemt hem op.', 'Nee.', 'Juist wel.'], uitleg: 'Opgave 29a en 30a.' },
    { id: 'u12', type: 'twee', v: 'Een positron legt in weefsel maar een heel kleine afstand af.<br><b>Waarom?</b>', o1: ['Het annihileert snel', 'Het wordt door een kern ingevangen'], a1: 0,
      o2: ['In weefsel zitten heel veel elektronen; het positron komt er al snel één tegen', 'Positronen hebben een veel grotere massa dan elektronen en worden dus snel afgeremd', 'Positronen zijn ongeladen', 'Weefsel houdt alle soorten straling die in het lichaam ontstaan meteen tegen'], a2: 0,
      fb1: [null, 'Kijk wat er met positron en elektron gebeurt.'], fb2: [null, 'Ze hebben dezelfde massa.', 'Een positron is positief geladen.', 'γ-straling komt er juist uit.'], uitleg: 'Opgave 30b.' },
    { id: 'u13', type: 'twee', v: 'Twee tegenoverliggende detectoren in de ring van een PET-scanner registreren vrijwel tegelijk een foton.<br><b>Wat weet de computer dan?</b>', o1: ['Op de lijn tussen die detectoren vond een annihilatie plaats', 'Precies in het midden van die lijn vond een annihilatie plaats'], a1: 0,
      o2: ['De fotonen gaan in tegengestelde richting; pas met veel lijnen volgt uit de snijpunten de plaats', 'De fotonen gaan even snel en komen tegelijk aan, dus het midden ligt altijd even ver van beide', 'Elke detector meet de afstand tot de annihilatie', 'De fotonen hebben altijd dezelfde energie, dus ze leggen dezelfde afstand af door het weefsel'], a2: 0,
      fb1: [null, 'Eén paar geeft alleen een lijn, geen punt.'], fb2: [null, 'Nee.', 'Detectoren meten geen afstand.', 'Dezelfde energie zegt niets over de plaats.'], uitleg: 'Opgave 30d.' },
    { id: 'u14', type: 'twee', v: 'De loodplaat van een gammacamera heeft smalle, lange gaatjes.<br><b>Waarom smal?</b>', o1: ['Zodat alleen fotonen uit één richting het kristal bereiken', 'Zodat er zoveel mogelijk fotonen het kristal bereiken'], a1: 0,
      o2: ['Schuin invallende fotonen worden door het lood geabsorbeerd; zo weet je waar de straling vandaan komt', 'Lood laat gammastraling die recht invalt makkelijk door; de gaatjes houden alleen α en β tegen', 'Smalle gaatjes bundelen de straling en versterken die, zodat het beeld van het orgaan lichter wordt', 'Zo wordt de patiënt minder bestraald'], a2: 0,
      fb1: [null, 'Er komen juist minder fotonen door.'], fb2: [null, 'Nee.', 'Nee.', 'De tracer zit al in de patiënt.'], uitleg: 'Opgave 32a.' },
    { id: 'u15', type: 'twee', v: 'Voor een hartonderzoek kun je kalium-43 (β⁻ en γ, 22 h) of thallium-201 (γ, 3 dagen) gebruiken.<br><b>Wat is een voordeel van thallium-201?</b>', o1: ['Geen β-straling', 'Kortere halveringstijd'], a1: 0,
      o2: ['β-deeltjes geven alleen schade en geen beeld; een nadeel van Tl is wel dat het langer straling geeft', 'Thallium vervalt sneller, zodat de patiënt na het onderzoek veel korter radioactief blijft dan bij kalium', 'β-straling maakt het beeld onscherp, omdat die deeltjes ook door de gammacamera worden geteld', 'Thallium zendt geen γ-straling uit'], a2: 0,
      fb1: [null, '3 dagen is juist langer dan 22 h.'], fb2: [null, 'Nee: langere halveringstijd.', 'β-straling komt niet uit het lichaam.', 'Wel, anders zie je niets.'], uitleg: 'Opgave 31d.' },
    { id: 'u16', v: 'Bij annihilatie verdwijnen een elektron en een positron. <b>Verdwijnt er dan energie?</b>', o: ['Nee: de massa wordt omgezet in de energie van twee fotonen', 'Ja: de massa en de energie van beide deeltjes zijn gewoon weg', 'Nee: de energie blijft achter in een nieuw elektron', 'Ja: alleen de lading blijft over'], a: 0, uitleg: 'Opgave 26c: massa wordt omgezet in energie en omgekeerd.' }
  ])},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: '(½)ⁿ met een niet-geheel aantal halveringstijden, halveringstijd uit een diagram, hoeveel moet je inspuiten, activiteit uit de massa, plaats van de annihilatie bij een PET-scan.',
    templates: neem('h5h10-4', 'gevorderd', [['g-afname', { titel: 'Hoeveel procent is de activiteit afgenomen?' }], ['g-jaar', { titel: 'Wat is er na lange tijd over?' }], ['g-graf', { titel: 'Halveringstijd uit een (A,t)-diagram (toetsvoorbereiding 4)' }], ['g-volume', { titel: 'Hoeveel moet je inspuiten?' }], 'g-tijd']).concat([
    { id: 'g-AN', titel: 'Activiteit uit de massa (opgave 39)', steun: ['b-A'], gen(H) {
        const k = H.kies([['Ni-63', 62.93, 100, 'jaar', 'µg'], ['I-131', 130.91, 8.0, 'dag', 'ng'], ['Co-60', 59.93, 5.27, 'jaar', 'µg'], ['Cs-137', 136.91, 30, 'jaar', 'µg'], ['Sr-90', 89.91, 28, 'jaar', 'µg']]);
        const m = H.n(1.0, 9.0, 2), f = k[4] === 'µg' ? 1e-9 : 1e-12, N = m.v * f / (k[1] * U), th = k[2] * TS[k[3]], A = Math.LN2 * N / th;
        return { tekst: `Een bron bevat ${m.t} ${k[4]} ${k[0]} (atoommassa ${H.f(k[1], 4)} u). Voor de activiteit geldt <i>A</i> = ln(2)·<i>N</i>/<i>t</i>½, met <i>N</i> het aantal kernen. Zoek de halveringstijd op in BiNaS tabel 25A en de atomaire massa-eenheid in tabel 7B.<br>Bereken de activiteit van de bron.`, antw: A, dim: 'Act', sig: 2, eenheid: A > 1e9 ? 'GBq' : A > 1e6 ? 'MBq' : 'kBq',
          valk: [[N / th, 'Vergeet ln 2 niet: <i>A</i> = ln 2 · <i>N</i>/<i>t</i>½.'], [Math.LN2 * N / k[2], 'Reken de halveringstijd om naar seconden.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} ${k[4]} = ${H.f(m.v * f, 2)} kg; atoommassa ${H.f(k[1], 4)} u, 1 u = 1,661·10⁻²⁷ kg (BiNaS 7B)`, `<i>t</i>½ = ${tw(k[2], k[3])} = ${H.f(th, 3)} s (BiNaS 25A)`], '<i>A</i>', [`<i>N</i> = <i>m</i>/<i>m</i><sub>kern</sub> = ${H.f(m.v * f, 2)} / (${H.f(k[1], 4)} × 1,661·10⁻²⁷) = ${H.f(N, 3)}`, `<i>A</i> = ln 2 · <i>N</i>/<i>t</i>½ = 0,693 × ${H.f(N, 3)} / ${H.f(th, 3)} = ${H.f(A, 3)} Bq`]) }; } },
    { id: 'g-pet', titel: 'Waar vond de annihilatie plaats? (PET-scan)', steun: ['b-dt'], gen(H) {
        const dt = H.n(0.10, 1.2, 2), x = C * dt.v * 1e-9 / 2;
        return { tekst: `In een PET-scanner registreren twee tegenoverliggende detectoren elk een foton van dezelfde annihilatie. Het ene foton komt ${dt.t} ns later aan dan het andere.<br>Bereken hoe ver de annihilatie van het midden tussen de twee detectoren plaatsvond. Zoek de lichtsnelheid op in BiNaS tabel 7A.`, antw: x, dim: 'L', sig: 2, eenheid: 'cm',
          valk: [[2 * x, 'Dat is het verschil in afgelegde weg. Ligt het punt <i>x</i> uit het midden, dan is dat verschil 2<i>x</i>.']],
          uitleg: H.uitw([`Δ<i>t</i> = ${dt.t} ns = ${dt.t}·10⁻⁹ s`, '<i>c</i> = 2,998·10⁸ m s⁻¹ (BiNaS 7A)'], 'afstand <i>x</i> tot het midden', [`verschil in weg: Δ<i>s</i> = <i>c</i>Δ<i>t</i> = 2,998·10⁸ × ${dt.t}·10⁻⁹ = ${H.f(2 * x, 3)} m`, `het ene foton gaat <i>x</i> verder dan de helft, het andere <i>x</i> minder: Δ<i>s</i> = 2<i>x</i>`, `<i>x</i> = ${H.f(2 * x, 3)} / 2 = ${H.f(x, 3)} m`]) }; } },
    { id: 'g-vervoer', titel: 'Hoeveel moet er vertrekken? (PET-tracer)', steun: ['b-over'], gen(H) {
        const [n, th] = H.kies(POS.filter(p => p[1] > 15)), tv = H.int(3, 18) * 10, A = H.kies([200, 300, 370, 400, 500]), nn = tv / th, A0 = A * 2 ** nn;
        if (Math.abs(nn - Math.round(nn)) < 0.1) return this.gen(H);
        return { tekst: `Een PET-tracer met ${n} (halveringstijd ${H.f(th, 3)} min) wordt gemaakt in een cyclotron en daarna ${tv} minuten vervoerd naar het ziekenhuis. Bij aankomst moet de activiteit ${A} MBq zijn.<br>Bereken de activiteit bij vertrek.`, antw: A0 * 1e6, dim: 'Act', sig: 2, eenheid: A0 > 2000 ? 'GBq' : 'MBq',
          valk: [[A * 0.5 ** nn * 1e6, 'Bij vertrek moet de activiteit juist <b>groter</b> zijn.']],
          uitleg: H.uitw([`<i>A</i> = ${A} MBq na ${tv} min`, `<i>t</i>½ = ${H.f(th, 3)} min`], '<i>A</i>₀', [`<i>n</i> = ${tv} / ${H.f(th, 3)} = ${H.f(nn, 3)}`, `<i>A</i> = <i>A</i>₀·(½)ⁿ → <i>A</i>₀ = ${A} / (½)<sup>${H.f(nn, 3)}</sup> = ${H.f(A0, 3)} MBq`]) }; } },
    { id: 'g-thalf', titel: 'Halveringstijd uit twee metingen', steun: ['b-tijd'], gen(H) {
        const i = H.kies(TRACERS), th = M[i].t[0], e = M[i].t[1], t = H.n(th * 1.5, th * 4.5, 2), A0 = H.kies([400, 500, 800, 1000]), A = H.n(A0 * 0.5 ** (t.v / th), A0 * 0.5 ** (t.v / th), 3), n = Math.log(A.v / A0) / Math.log(0.5), tr = t.v / n;
        if (Math.abs(n - tr) < 0.03 * tr) return this.gen(H);
        return { tekst: `De activiteit van een tracer daalt in ${tw(t.v, e)} van ${A0} MBq naar ${A.t} MBq.<br>Bereken de halveringstijd.`, antw: tr * TS[e], dim: 't', sig: 2, eenheid: e,
          valk: [[n * TS[e], 'Dat is het aantal halveringen. Deel de tijd door dat aantal.']],
          uitleg: H.uitw([`<i>A</i>₀ = ${A0} MBq, <i>A</i> = ${A.t} MBq`, `<i>t</i> = ${tw(t.v, e)}`], '<i>t</i>½', [`(½)ⁿ = ${A.t} / ${A0} = ${H.f(A.v / A0, 3)} → <i>n</i> = log ${H.f(A.v / A0, 3)} / log 0,5 = ${H.f(n, 3)}`, `<i>t</i>½ = <i>t</i>/<i>n</i> = ${t.t} / ${H.f(n, 3)} = ${H.f(tr, 3)} ${e === 'dag' ? 'd' : e}`]) }; } }
  ])}
  ]
};
})();
