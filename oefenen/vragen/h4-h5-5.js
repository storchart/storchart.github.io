/* Individueel oefenen – HAVO 4 · H5 Radioactiviteit · §5.5 Doordringend vermogen en dracht
   Bron: Polaris natuurkunde havo 4, blz. 168–173. Gebruikt window.H4H5 uit h4-h5-1.js.
   Op verzoek van Sjoerd: dracht en de ionisatiekromme van α-deeltjes alleen in Leg uit; de geigerteller niet. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5;
/* stof en straling met een halveringsdikte: [omschrijving, d½, eenheid (cm/mm), sign. cijfers] */
const DH = [['beton voor deze γ-straling', 10, 'cm', 2], ['aluminium voor deze γ-straling', 4.2, 'cm', 2], ['lood voor deze γ-straling', 1.4, 'cm', 2], ['ijzer voor deze γ-straling', 0.25, 'cm', 2], ['water voor deze γ-straling', 18, 'cm', 2], ['lood voor deze röntgenstraling', 0.16, 'mm', 2], ['bot voor deze röntgenstraling', 2.0, 'cm', 2], ['weefsel voor deze röntgenstraling', 4.0, 'cm', 2], ['beton voor deze γ-straling', 12.8, 'cm', 3], ['fruit voor de γ-straling van Co-60', 12, 'cm', 2]];
const LF = { cm: 0.01, mm: 0.001 };
const fp = x => String(x).replace('.', ',');

window.OEFENSETS['h4h5-5'] = {
  titel: '§5.5 Doordringend vermogen en dracht',
  boek: 'Polaris havo 4, §5.5 (blz. 168–169)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Doordringend vermogen, halveringsdikte, I = I₀·(½)ⁿ en dracht van α- en β-deeltjes.',
    items: [
    { id: 't01', v: 'Wat is het doordringend vermogen van straling?', o: ['De mate waarin straling door stoffen kan dringen', 'De hoeveelheid energie van één stralingsdeeltje', 'Het aantal deeltjes per seconde', 'De mate waarin straling atomen kan ioniseren'], a: 0, fb: [null, 'Die speelt wel een rol, maar is het niet.', 'Dat is activiteit.', 'Dat is het ioniserend vermogen.'], uitleg: 'Doordringend vermogen: hoe goed straling door een stof heen komt.' },
    { id: 't02', v: 'Welke soort straling heeft het grootste doordringend vermogen?', o: ['γ-straling', 'α-straling', 'β-straling', 'Ze zijn gelijk'], a: 0, uitleg: 'γ-straling gaat zelfs (gedeeltelijk) door beton; α niet eens door papier.' },
    { id: 't03', v: 'Welke straling wordt al tegengehouden door een vel papier?', o: ['α-straling', 'β-straling', 'γ-straling', 'Alle drie'], a: 0, uitleg: 'α: papier; β: dun plaatje aluminium; γ: wordt nooit helemaal tegengehouden (figuur 5.14).' },
    { id: 't04', v: 'Welke straling wordt tegengehouden door een dun plaatje aluminium, maar niet door papier?', o: ['β-straling', 'α-straling', 'γ-straling', 'Geen'], a: 0, uitleg: 'β-deeltjes komen door papier maar worden door een dun aluminium plaatje tegengehouden.' },
    { id: 't05', v: 'Waardoor dringt γ-straling anders door dan α- en β-straling?', o: ['α en β bestaan uit deeltjes, γ is een elektromagnetische golf', 'α en β zijn neutraal, γ is negatief geladen', 'α en β zijn lichte deeltjes, γ-deeltjes zijn het zwaarst', 'γ komt niet uit de kern'], a: 0, uitleg: 'Figuur 5.14: deeltjes botsen tot ze stilstaan; γ wordt geleidelijk verzwakt.' },
    { id: 't06', v: 'Hoe hangt het doordringend vermogen van γ-straling af van de dichtheid van de stof?', o: ['Hoe groter de dichtheid, hoe kleiner het doordringend vermogen', 'Hoe groter de dichtheid, hoe groter het doordringend vermogen', 'Het hangt niet van de dichtheid af', 'Alleen de dikte telt'], a: 0, uitleg: 'Dichte stoffen (lood, beton) houden γ-straling beter tegen.' },
    { id: 't07', v: 'Hoe hangt het doordringend vermogen van γ-straling af van de energie van de straling?', o: ['Hoe meer energie, hoe groter het doordringend vermogen', 'Hoe meer energie, hoe kleiner het doordringend vermogen', 'Het hangt niet van de energie af'], a: 0, uitleg: 'Energierijkere γ-straling komt verder door een stof.' },
    { id: 't08', v: 'Welke drie factoren bepalen het doordringend vermogen van γ-straling?', o: ['De soort stof, de dikte van de laag en de energie van de straling', 'De activiteit van de bron, de halveringstijd en de massa ervan', 'De temperatuur, de druk en de dikte', 'De lading, de massa en de snelheid van de γ-deeltjes'], a: 0, uitleg: 'Soort stof (dichtheid), dikte en energie van de γ-straling.' },
    { id: 't09', v: 'Wat is de halveringsdikte?', o: ['De dikte van een stof die de helft van de γ-straling doorlaat', 'De helft van de dikte die nodig is om alle straling te stoppen', 'De dikte van een stof die alle γ-straling tegenhoudt', 'De afstand die een α-deeltje aflegt'], a: 0, fb: [null, 'Alle γ-straling tegenhouden kan niet.', 'Er wordt altijd wat doorgelaten.', 'Dat is de dracht.'], uitleg: 'Na één halveringsdikte is de intensiteit gehalveerd.' },
    { id: 't10', v: 'Welke formule geeft de intensiteit van de doorgelaten γ-straling?', o: ['<i>I</i> = <i>I</i>₀·(½)ⁿ', '<i>I</i> = <i>I</i>₀ − ½<i>n</i>', '<i>I</i> = <i>I</i>₀·<i>d</i>/<i>d</i>½', '<i>I</i> = <i>I</i>₀/(2<i>n</i>)'], a: 0, uitleg: '<i>I</i> = <i>I</i>₀·(½)ⁿ met <i>n</i> = <i>d</i>/<i>d</i>½.' },
    { id: 't11', v: 'Hoe bereken je het aantal halveringsdiktes <i>n</i>?', o: ['<i>n</i> = <i>d</i>/<i>d</i>½', '<i>n</i> = <i>d</i>½/<i>d</i>', '<i>n</i> = <i>d</i>·<i>d</i>½', '<i>n</i> = <i>d</i> − <i>d</i>½'], a: 0, uitleg: 'Dikte van de laag gedeeld door de halveringsdikte.' },
    { id: 't12', v: 'In welke eenheid geef je de intensiteit van straling?', o: ['W m⁻²', 'Bq', 'W', 'J'], a: 0, fb: [null, 'Dat is activiteit.', 'Intensiteit is vermogen per vierkante meter.', 'Dat is energie.'], uitleg: 'Intensiteit in W m⁻² (of als percentage).' },
    { id: 't13', v: 'Een muur van twee halveringsdiktes. Welk deel van de γ-straling wordt <b>tegengehouden</b>?', o: ['¾', '¼', '½', 'alles'], a: 0, fb: [null, 'Dat wordt doorgelaten.', 'Dat is bij één halveringsdikte.', 'γ-straling wordt nooit helemaal tegengehouden.'], uitleg: 'Doorgelaten (½)² = ¼, dus tegengehouden ¾.' },
    { id: 't14', v: 'Wat is de dracht?', o: ['De afstand die α- of β-deeltjes in een stof afleggen voordat ze hun energie kwijt zijn', 'De dikte van een stof waarbij de helft van de α- of β-deeltjes wordt tegengehouden', 'De snelheid van de deeltjes', 'De afstand die γ-straling in een stof aflegt voordat de intensiteit gehalveerd is'], a: 0, fb: [null, 'Bij α en β bestaat geen halveringsdikte.', 'Nee.', 'Bij γ spreek je niet van dracht.'], uitleg: 'Dracht: hoe ver de deeltjes komen. Daarna zijn ze hun energie kwijt.' },
    { id: 't15', v: 'Hoe ver komen de α-deeltjes uit figuur 5.16 in lucht?', o: ['Niet verder dan ongeveer 4 cm', 'Niet verder dan ongeveer 4 m', 'Niet verder dan ongeveer 4 mm', 'Onbeperkt ver'], a: 0, uitleg: 'Deze α-deeltjes komen niet verder dan 4,2 cm in lucht.' },
    { id: 't16', v: 'Waarom is de dracht van α-deeltjes veel kleiner dan die van β-deeltjes?', o: ['α-deeltjes zijn groter en ioniseren meer atomen; ze verliezen hun energie snel', 'α-deeltjes zijn kleiner dan β-deeltjes; ze botsen minder en remmen sneller af', 'α-deeltjes zijn negatief geladen en worden door de elektronen in de stof afgestoten', 'α-deeltjes hebben geen massa'], a: 0, uitleg: 'Grote α-deeltjes botsen vaker en ioniseren meer → snel energie kwijt → kleine dracht.' },
    { id: 't17', v: 'Waar hangt de dracht van af?', o: ['Van de soort deeltjes, de stof en de energie van de deeltjes', 'Alleen van de soort deeltjes; elk α-deeltje komt even ver', 'Van de halveringstijd', 'Van de activiteit van de bron en van de halveringstijd'], a: 0, uitleg: 'Soort deeltje, stof en energie bepalen de dracht.' },
    { id: 't18', v: 'Waarom spreek je bij γ-straling niet van dracht?', o: ['Er wordt altijd nog een deel van de γ-straling doorgelaten', 'γ-straling legt geen afstand af', 'γ-straling wordt altijd door papier tegengehouden', 'γ-straling ioniseert niet'], a: 0, uitleg: 'γ-straling wordt geleidelijk verzwakt (halveringsdikte); er is geen afstand waarna alles weg is.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'I = I₀·(½)ⁿ met n = d/d½ (geheel getal); dikte en halveringsdikte berekenen; d½ aflezen.',
    templates: [
    { id: 'b-I', titel: 'Doorgelaten intensiteit', gen(H) {
        const [st, dh, e, s] = H.kies(DH), n = H.int(1, 5), d = n * dh, I0 = H.kies([[H.int(4, 40) * 10, 'W m⁻²', 'I'], [100, '%', 'pct']]), I = I0[0] / 2 ** n;
        return { tekst: `De halveringsdikte van ${st} is ${H.f(dh, s)} ${e}. Op een laag van ${K.g(d)} ${e} valt straling met een intensiteit van ${I0[0]} ${I0[1]}.<br>Bereken de intensiteit van de doorgelaten straling.`, antw: I, dim: I0[2], sig: I0[2] === 'pct' ? 3 : 2, eenheid: I0[1],
          valk: [[I0[0] - I, 'Dat is wat er tegengehouden wordt.'], [I0[0] / (2 * n), 'Je hebt gedeeld door 2<i>n</i> in plaats van <i>n</i> keer te halveren.']],
          uitleg: H.uitw([`<i>I</i>₀ = ${I0[0]} ${I0[1]}`, `<i>d</i> = ${K.g(d)} ${e}, <i>d</i>½ = ${H.f(dh, s)} ${e}`], '<i>I</i>', [`<i>n</i> = <i>d</i>/<i>d</i>½ = ${K.g(d)} / ${H.f(dh, s)} = ${n}`, `<i>I</i> = <i>I</i>₀·(½)ⁿ = ${I0[0]} × (½)${K.sup(n)} = ${H.f(I, 3)} ${I0[1]}`]) }; } },
    { id: 'b-d', titel: 'Welke dikte is nodig? (voorbeeld 6)', gen(H) {
        const [st, dh, e, s] = H.kies(DH), n = H.int(1, 5), door = 100 / 2 ** n, tegen = 100 - door, mode = H.kies(['tegen', 'door']);
        const v = mode === 'tegen' ? `${K.g(tegen)}% van de straling tegen te houden` : `nog maar ${K.g(door)}% van de straling door te laten`;
        return { tekst: `De halveringsdikte van ${st} is ${H.f(dh, s)} ${e}.<br>Bereken hoe dik de laag moet zijn om ${v}.`, antw: n * dh * LF[e], dim: 'L', sig: s, eenheid: e,
          valk: [[(n - 1) * dh * LF[e], 'Tel nog eens hoe vaak je moet halveren.'], [(n + 1) * dh * LF[e], 'Tel nog eens hoe vaak je moet halveren.']],
          uitleg: H.uitw(mode === 'tegen' ? [`${K.g(tegen)}% tegengehouden → <i>I</i> = ${K.g(door)}% doorgelaten`, `<i>d</i>½ = ${H.f(dh, s)} ${e}`] : [`<i>I</i> = ${K.g(door)}%`, `<i>d</i>½ = ${H.f(dh, s)} ${e}`], '<i>d</i>', [`${K.g(door)} = 100·(½)ⁿ → <i>n</i> = ${n}`, `<i>d</i> = <i>n</i>·<i>d</i>½ = ${n} × ${H.f(dh, s)} = ${K.g(n * dh)} ${e}`]) }; } },
    { id: 'b-dh', titel: 'Halveringsdikte berekenen (opgave 61a)', gen(H) {
        const e = H.kies(['cm', 'mm']), dh = H.kies([0.50, 0.80, 1.2, 1.5, 2.0, 2.5, 3.0, 4.0]), n = H.int(2, 5), d = n * dh, door = 100 / 2 ** n, mode = H.kies(['tegen', 'door']);
        return { tekst: `Een plaat van ${K.g(d)} ${e} ${mode === 'tegen' ? `houdt ${K.g(100 - door)}% van de straling tegen` : `laat ${K.g(door)}% van de straling door`}.<br>Bereken de halveringsdikte van het materiaal voor deze straling.`, antw: dh * LF[e], dim: 'L', sig: 2, eenheid: e,
          valk: [[d / (n + 1) * LF[e], 'Tel nog eens hoe vaak je moet halveren.'], [d / (n - 1) * LF[e], 'Tel nog eens hoe vaak je moet halveren.']],
          uitleg: H.uitw([`<i>d</i> = ${K.g(d)} ${e}`, `doorgelaten: ${K.g(door)}%`], '<i>d</i>½', [`${K.g(door)}% = (½)ⁿ × 100% → <i>n</i> = ${n}`, `<i>d</i>½ = <i>d</i>/<i>n</i> = ${K.g(d)} / ${n} = ${H.f(dh, 2)} ${e}`]) }; } },
    { id: 'b-tegen', titel: 'Hoeveel procent wordt tegengehouden?', gen(H) {
        const [st, dh, e, s] = H.kies(DH), n = H.int(1, 5), d = n * dh, door = 100 / 2 ** n;
        return { tekst: `De halveringsdikte van ${st} is ${H.f(dh, s)} ${e}.<br>Bereken hoeveel procent van de straling een laag van ${K.g(d)} ${e} <b>tegenhoudt</b>.`, antw: 100 - door, dim: 'pct', sig: 3, eenheid: '%',
          valk: [[door, 'Dat is het percentage dat wordt doorgelaten.']],
          uitleg: H.uitw([`<i>d</i> = ${K.g(d)} ${e}, <i>d</i>½ = ${H.f(dh, s)} ${e}`], 'percentage tegengehouden', [`<i>n</i> = ${n}`, `doorgelaten: 100 × (½)${K.sup(n)} = ${K.g(door)}%`, `tegengehouden: 100 − ${K.g(door)} = ${K.g(100 - door)}%`]) }; } },
    { id: 'b-aflezen', titel: 'Halveringsdikte uit een (I,d)-diagram', gen(H) {
        const e = H.kies(['cm', 'mm']), s = H.kies([0.5, 1, 2, 4, 5]), k = H.int(2, 5), dh = k * s, I0 = H.kies([80, 100]);
        const fig = K.kromme(H, { y0: I0, xh: dh, x: { max: 20 * s, stap: s, lab: 'd (' + e + ')', elke: 5 }, y: { max: 100, stap: 5, lab: I0 === 100 ? 'doorgelaten (%)' : 'I (W m⁻²)', elke: 2 } });
        return { tekst: 'Het diagram toont de intensiteit van de doorgelaten γ-straling tegen de dikte van een stof.<br>Bepaal de halveringsdikte.', fig, antw: dh * LF[e], dim: 'L', sig: 2, eenheid: e, marge: 0.05,
          uitleg: H.uitw([`<i>I</i>₀ = ${I0}${I0 === 100 ? '%' : ' W m⁻²'}`], '<i>d</i>½', [`Lees af waar <i>I</i> = ${I0 / 2}${I0 === 100 ? '%' : ' W m⁻²'}: <i>d</i> = ${fp(dh)} ${e}`, '<span class="let">Aflezen: je antwoord mag 5% afwijken.</span>']) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Doordringend en ioniserend vermogen, halveringsdikte, dracht en de ionisatie langs het spoor van een α-deeltje.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een stof houdt γ-straling heel goed tegen.<br><b>Heeft die stof een grote of een kleine halveringsdikte?</b>', o1: ['Een kleine', 'Een grote'], a1: 0,
      o2: ['Een dunne laag is al genoeg om de helft tegen te houden', 'Een grote halveringsdikte betekent veel tegenhouden', 'Goed tegenhouden betekent een dikke laag', 'Halveringsdikte hangt niet van de stof af'], a2: 0,
      fb1: [null, 'Dan heb je juist een dikke laag nodig voor de helft.'], fb2: [null, 'Andersom.', 'Nee: weinig dikte nodig.', 'Juist wel.'], uitleg: 'Lood: kleine halveringsdikte. Lucht: heel grote halveringsdikte.' },
    { id: 'u02', type: 'twee', v: 'γ-straling met meer energie valt op dezelfde loden plaat.<br><b>Wordt de halveringsdikte groter of kleiner?</b>', o1: ['Groter', 'Kleiner', 'Gelijk'], a1: 0,
      o2: ['Energierijkere γ-straling heeft een groter doordringend vermogen', 'Energierijkere γ-straling wordt juist makkelijker geabsorbeerd', 'De halveringsdikte hangt alleen van de stof af, hier van lood', 'Meer energie betekent meer deeltjes'], a2: 0,
      fb1: [null, 'Kan de straling er dan makkelijker of moeilijker door?', 'Ook de energie van de straling telt.'], fb2: [null, 'Andersom.', 'Ook van de energie.', 'γ-straling bestaat niet uit deeltjes zoals α en β.'], uitleg: 'Meer energie → dieper doordringen → dikkere laag nodig om de helft tegen te houden.' },
    { id: 'u03', type: 'twee', v: 'Waarom is er bij α-straling geen sprake van een halveringsdikte?', o1: ['α-deeltjes komen allemaal ongeveer even ver en stoppen dan', 'α-straling gaat vrijwel ongehinderd overal doorheen'], a1: 0,
      o2: ['De deeltjes verliezen geleidelijk hun energie door botsingen; daarna komt er niets meer door', 'α-deeltjes hebben te weinig energie om door een stof te dringen en blijven in de bron zitten', 'De helft van de α-deeltjes is na elke centimeter weg, dus er blijft altijd iets over', 'α-straling is een golf'], a2: 0,
      fb1: [null, 'α-straling komt niet eens door papier.'], fb2: [null, 'Ze hebben wel energie.', 'Nee: tot de dracht komen ze er bijna allemaal.', 'Dat is γ-straling.'], uitleg: 'Bij α en β spreek je van dracht, bij γ van halveringsdikte.' },
    { id: 'u04', type: 'twee', v: 'De dracht van β-deeltjes is groter in een stof met een kleinere dichtheid.<br><b>Hoe komt dat?</b>', o1: ['Er zijn minder atomen om tegenaan te botsen', 'De deeltjes gaan in zo\'n stof steeds sneller', 'De β-deeltjes verliezen daar minder massa'], a1: 0,
      o2: ['Minder botsingen per cm → de deeltjes verliezen hun energie langzamer', 'Een stof met een kleine dichtheid trekt de negatieve β-deeltjes aan', 'In een ijle stof is de lading groter', 'Bij een kleinere dichtheid zendt de bron per seconde meer straling uit'], a2: 0,
      fb1: [null, 'Ze worden niet versneld.', 'Hun massa verandert niet.'], fb2: [null, 'Nee.', 'Nee.', 'Nee.'], uitleg: 'Ijle stof (lucht) → weinig botsingen → grote dracht.' },
    { id: 'u05', type: 'twee', v: 'Radium in ziek weefsel zendt α-, β- en γ-straling uit.<br><b>Welke straling tast het weefsel vlak bij het radium het meest aan?</b>', o1: ['α-straling', 'β-straling', 'γ-straling'], a1: 0,
      o2: ['α-deeltjes ioniseren het sterkst en geven al hun energie af binnen een heel kleine afstand', 'γ-straling heeft het grootste doordringend vermogen en raakt dus de meeste cellen in de buurt', 'β-deeltjes zijn het snelst en richten daardoor vlak bij de bron de meeste schade aan', 'α-straling komt niet uit het radium'], a2: 0,
      fb1: [null, 'β ioniseert minder sterk.', 'γ gaat grotendeels door het weefsel heen.'], fb2: [null, 'Groot doordringend vermogen = weinig afgeven op een klein stukje.', 'Snelheid is niet het punt.', 'Wel.'], uitleg: 'Kleine dracht + sterke ionisatie: α-deeltjes beschadigen het weefsel dichtbij het meest.' },
    { id: 'u06', type: 'twee', v: 'In een bliksemafleider moet een bron de lucht ioniseren. Keuze: radium-226 (α) of cobalt-60 (β).<br><b>Welke is het geschiktst?</b>', o1: ['Radium-226', 'Cobalt-60'], a1: 0,
      o2: ['α-straling heeft een veel groter ioniserend vermogen dan β-straling', 'β-straling komt verder in de lucht en ioniseert daardoor sterker', 'Cobalt-60 vervalt sneller, dus is de ionisatie per deeltje groter', 'Radium is zwaarder'], a2: 0,
      fb1: [null, 'Het gaat om ioniseren, niet om doordringen.'], fb2: [null, 'Verder is niet hetzelfde als meer ioniseren.', 'Daar gaat het niet om.', 'Daar gaat het niet om.'], uitleg: 'Het doel is ioniseren: daarvoor is α-straling het best.' },
    { id: 'u07', type: 'twee', v: 'Fruit wordt doorstraald met kobalt-60, dat β- en γ-straling uitzendt.<br><b>Draagt de β-straling veel bij aan het onschadelijk maken van insecten in het fruit?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['β-deeltjes hebben een kleine dracht en komen niet diep in het fruit', 'β-straling ioniseert niet en heeft dus geen invloed op insecten', 'β-straling is elektromagnetisch en gaat overal ongehinderd doorheen', 'β-deeltjes worden door de lucht versneld'], a2: 0,
      fb1: [null, 'Komen de β-deeltjes wel tot in het fruit?'], fb2: [null, 'Ze ioniseren wel.', 'Dat is γ.', 'Nee.'], uitleg: 'β-deeltjes worden al door de verpakking en de bovenste laag tegengehouden; γ-straling dringt door.' },
    { id: 'u08', type: 'twee', v: 'Je meet een onbekende bron met een detector. Een vel papier ertussen: geen verschil. Een aluminium plaatje: de meting halveert. Twee plaatjes: geen verschil met één plaatje.<br><b>Welke straling zendt de bron uit?</b>', o1: ['β- en γ-straling', 'Alleen α-straling', 'Alleen γ-straling', 'α- en β-straling'], a1: 0,
      o2: ['Papier verandert niets: geen α. Aluminium houdt een deel tegen: β. Wat overblijft gaat door aluminium: γ', 'Papier verandert niets: geen β. Aluminium houdt de γ-straling tegen. Wat er overblijft is dus α-straling', 'Papier houdt β tegen', 'Het plaatje halveert de meting, dus het is precies één halveringsdikte voor γ: er is alleen γ-straling'], a2: 0,
      fb1: [null, 'Dan zou papier alles tegenhouden.', 'Dan zou één plaatje bijna niets doen.', 'Papier zou de α tegenhouden.'], fb2: [null, 'Een dun plaatje doet weinig met γ.', 'Nee, papier houdt α tegen.', 'Dan zou het tweede plaatje weer halveren.'], uitleg: 'Toetsvoorbereiding 4: het tweede plaatje verandert niets, dus de β is al door het eerste plaatje helemaal tegengehouden. De rest is γ.' },
    { id: 'u09', type: 'twee', v: 'Ionisatiekromme van α-deeltjes in lucht: het energieverlies per cm stijgt langs het spoor en piekt vlak voor het eind.<br><b>Waar is de snelheid van de α-deeltjes het grootst?</b>', o1: ['Aan het begin van het spoor (links)', 'Vlak voor het eind (bij de piek)'], a1: 0,
      o2: ['Bij elke botsing verliezen ze energie; aan het begin hebben ze nog al hun energie', 'Bij de piek ioniseren ze per centimeter het meest, dus daar hebben ze de meeste snelheid', 'De snelheid is overal gelijk', 'De lucht versnelt de α-deeltjes langs het spoor, dus zijn ze aan het eind het snelst'], a2: 0,
      fb1: [null, 'Ze verliezen onderweg steeds energie.'], fb2: [null, 'Het is andersom: hoe langzamer, hoe meer ionisaties per cm.', 'Nee.', 'Nee.'], uitleg: 'Langzame α-deeltjes ioniseren het meest per cm (figuur 5.16 en opgave 62–64).' },
    { id: 'u10', type: 'twee', v: 'In een ionisatiekamer meet je de ionisatie op verschillende afstanden van een α-bron. Na ongeveer 4 cm meet je niets meer.<br><b>Waarom?</b>', o1: ['De α-deeltjes zijn hun energie kwijt (dracht bereikt)', 'De bron is op dat moment helemaal uitgewerkt', 'De α-deeltjes zijn na 4 cm omgezet in γ-straling'], a1: 0,
      o2: ['Na het afleggen van de dracht vangt een α-deeltje twee elektronen in en wordt een neutraal heliumatoom', 'Lucht houdt na 4 cm alle straling tegen, ook γ-straling, omdat de dichtheid daar groot genoeg voor is', 'De activiteit is op 4 cm nul', 'α-deeltjes hebben een korte halveringstijd en zijn na ongeveer 4 cm allemaal uit elkaar gevallen'], a2: 0,
      fb1: [null, 'Dichterbij meet je nog wel iets.', 'Nee.'], fb2: [null, 'Niet voor γ.', 'De activiteit hangt niet van de afstand af.', 'Nee.'], uitleg: 'Het α-deeltje is gestopt en ioniseert niet meer.' },
    { id: 'u11', v: 'Een röntgenfoto: bot (<i>d</i>½ = 2,0 cm) en weefsel (<i>d</i>½ = 4,0 cm). <b>Wat laat de röntgenstraling het makkelijkst door?</b>', o: ['Weefsel', 'Bot', 'Ze laten evenveel door'], a: 0, fb: [null, 'Bot heeft een kleinere halveringsdikte: het houdt meer tegen.', 'De halveringsdiktes verschillen.'], uitleg: 'Grotere halveringsdikte → meer doorgelaten. Daarom zie je botten op de foto.' },
    { id: 'u12', v: 'Waarom dragen medewerkers op de röntgenafdeling een loodschort en geen schort van aluminium van dezelfde dikte?', o: ['Lood heeft een grotere dichtheid en dus een kleinere halveringsdikte', 'Lood is lichter dan aluminium en draagt daardoor prettiger bij het werk', 'Aluminium is radioactief', 'Lood houdt α-straling tegen en röntgenstraling bestaat uit α-deeltjes'], a: 0, uitleg: 'Bij dezelfde dikte houdt lood veel meer röntgen- en γ-straling tegen.' },
    { id: 'u13', v: 'Bij radiotherapie met Cu-67 (β- en γ-straler) in een tumor: <b>van welk vermogen van de straling maak je gebruik om de tumor van binnenuit te bestralen?</b>', o: ['Het ioniserend vermogen', 'Het doordringend vermogen', 'Het geleidingsvermogen'], a: 0, fb: [null, 'Straling die alles doorlaat, geeft weinig af in de tumor.', 'Nee.'], uitleg: 'De ionisaties beschadigen de tumorcellen.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meerdere lagen, intensiteit uit vermogen en oppervlakte, halveringsdikte aflezen en doorrekenen, voldoet een muur aan een eis?',
    templates: [
    { id: 'g-lagen', titel: 'Straling door meerdere lagen (opgave 61d)', steun: ['b-I'], gen(H) {
        const dw = 4.0, db = 2.0, nw1 = H.int(1, 2), nb = H.int(1, 2), nw2 = H.int(1, 2), door = 100 / 2 ** (nw1 + nb + nw2), tegen = 100 - door;
        return { tekst: `Röntgenstraling gaat door een arm: eerst ${K.g(nw1 * dw)} cm weefsel, dan ${K.g(nb * db)} cm bot en dan weer ${K.g(nw2 * dw)} cm weefsel. De halveringsdikte is ${H.f(dw, 2)} cm voor weefsel en ${H.f(db, 2)} cm voor bot.<br>Bereken hoeveel procent van de straling door de arm wordt <b>tegengehouden</b>.`, antw: tegen, dim: 'pct', sig: 3, eenheid: '%',
          valk: [[door, 'Dat is het percentage dat doorgelaten wordt.']],
          uitleg: H.uitw([`weefsel: ${K.g(nw1 * dw)} cm + ${K.g(nw2 * dw)} cm, <i>d</i>½ = 4,0 cm`, `bot: ${K.g(nb * db)} cm, <i>d</i>½ = 2,0 cm`], 'percentage tegengehouden', [`weefsel: <i>n</i> = ${nw1} + ${nw2} = ${nw1 + nw2}; bot: <i>n</i> = ${nb}`, `totaal ${nw1 + nb + nw2} keer halveren: doorgelaten = 100 × (½)${K.sup(nw1 + nb + nw2)} = ${K.g(door)}%`, `tegengehouden = 100 − ${K.g(door)} = ${K.g(tegen)}%`]) }; } },
    { id: 'g-plaat', titel: 'Intensiteit achter een plaat (opgave 60)', steun: ['b-I'], gen(H) {
        const P = H.kies([5.0, 10, 20, 25, 40]), Acm = H.kies([1.0, 2.0, 4.0, 5.0]), dh = H.kies([0.25, 0.50, 1.0]), n = H.int(2, 5), d = n * dh;
        const I0 = P / (Acm * 1e-4), I = I0 / 2 ** n;
        return { tekst: `Op een ijzeren plaat van ${K.g(d)} cm dik valt γ-straling met een vermogen van ${H.f(P, 2)} W op een oppervlak van ${H.f(Acm, 2)} cm². De halveringsdikte van ijzer voor deze straling is ${H.f(dh, 2)} cm. (Intensiteit = vermogen per m².)<br>Bereken de intensiteit van de straling achter de plaat.`, antw: I, dim: 'I', sig: 2, eenheid: H.kies(['W m⁻²', 'kW m⁻²']),
          valk: [[P / Acm / 2 ** n, 'Reken cm² om naar m²: 1 cm² = 10⁻⁴ m².'], [I0, 'Dat is de intensiteit vóór de plaat.']],
          uitleg: H.uitw([`<i>P</i> = ${H.f(P, 2)} W, <i>A</i> = ${H.f(Acm, 2)} cm² = ${H.f(Acm * 1e-4, 2)} m²`, `<i>d</i> = ${K.g(d)} cm, <i>d</i>½ = ${H.f(dh, 2)} cm`], '<i>I</i> achter de plaat', [`<i>I</i>₀ = <i>P</i>/<i>A</i> = ${H.f(P, 2)} / ${H.f(Acm * 1e-4, 2)} = ${H.f(I0, 3)} W m⁻²`, `<i>n</i> = ${K.g(d)} / ${H.f(dh, 2)} = ${n}`, `<i>I</i> = ${H.f(I0, 3)} × (½)${K.sup(n)} = ${H.f(I, 3)} W m⁻²`]) }; } },
    { id: 'g-graf', titel: 'Halveringsdikte aflezen en dikte berekenen', steun: ['b-aflezen', 'b-d'], gen(H) {
        const e = H.kies(['cm', 'mm']), s = H.kies([0.5, 1, 2, 5]), k = H.int(2, 4), dh = k * s, n = H.int(3, 6), door = 100 / 2 ** n;
        const fig = K.kromme(H, { y0: 100, xh: dh, x: { max: 20 * s, stap: s, lab: 'd (' + e + ')', elke: 5 }, y: { max: 100, stap: 5, lab: 'doorgelaten (%)', elke: 2 } });
        return { tekst: `Het diagram toont welk percentage γ-straling door een laag van een stof wordt doorgelaten.<br>Bepaal de halveringsdikte en bereken hoe dik de laag moet zijn om ${K.g(100 - door)}% van de straling tegen te houden.`, fig, antw: n * dh * LF[e], dim: 'L', sig: 2, eenheid: e, marge: 0.05,
          valk: [[(n - 1) * dh * LF[e], 'Tel nog eens hoe vaak je moet halveren.']],
          uitleg: H.uitw([`tegengehouden ${K.g(100 - door)}% → doorgelaten ${K.g(door)}%`], '<i>d</i>', [`Aflezen bij 50%: <i>d</i>½ = ${fp(dh)} ${e}`, `${K.g(door)}% = 100% × (½)ⁿ → <i>n</i> = ${n}`, `<i>d</i> = ${n} × ${fp(dh)} = ${fp(n * dh)} ${e}`]) }; } },
    { id: 'g-eis', titel: 'Voldoet de afscherming aan de eis?', steun: ['b-tegen'], gen(H) {
        const dh = H.kies([[12.8, 'cm', 'beton', 3], [1.4, 'cm', 'lood', 2], [4.2, 'cm', 'aluminium', 2], [10, 'cm', 'beton', 2]]), n = H.int(5, 8), d = n * dh[0], door = 100 / 2 ** n;
        return { tekst: `Een afscherming van ${dh[2]} moet minstens 99,0% van de γ-straling tegenhouden. De halveringsdikte van ${dh[2]} voor deze straling is ${H.f(dh[0], dh[3])} ${dh[1]}. De afscherming is ${K.g(d)} ${dh[1]} dik.<br>Bereken hoeveel procent van de straling er wordt <b>doorgelaten</b>. (Voldoet de afscherming dan?)`, antw: door, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[100 - door, 'Dat is het percentage dat tegengehouden wordt.']],
          uitleg: H.uitw([`<i>d</i> = ${K.g(d)} ${dh[1]}, <i>d</i>½ = ${H.f(dh[0], dh[3])} ${dh[1]}`], 'percentage doorgelaten', [`<i>n</i> = ${K.g(d)} / ${H.f(dh[0], dh[3])} = ${n}`, `doorgelaten = 100 × (½)${K.sup(n)} = ${K.g(door)}%`, `tegengehouden = ${K.g(100 - door)}%: ${door <= 1 ? 'dat is meer dan 99,0%, dus de afscherming voldoet.' : 'dat is minder dan 99,0%, dus de afscherming voldoet niet.'}`]) }; } },
    { id: 'g-vergelijk', titel: 'Even goede afscherming met een andere stof', steun: ['b-d'], gen(H) {
        const P = H.kies([[['lood', 1.4], ['beton', 10]], [['bot', 2.0], ['weefsel', 4.0]], [['lood', 1.4], ['aluminium', 4.2]], [['ijzer', 2.5], ['water', 18]]]), n = H.int(2, 5), dA = n * P[0][1], dB = n * P[1][1];
        return { tekst: `De halveringsdikte voor bepaalde γ-straling is ${H.f(P[0][1], 2)} cm voor ${P[0][0]} en ${H.f(P[1][1], 2)} cm voor ${P[1][0]}. Een laag ${P[0][0]} van ${H.f(dA, 3)} cm schermt de straling af.<br>Bereken hoe dik een laag ${P[1][0]} moet zijn om evenveel straling tegen te houden.`, antw: dB * 0.01, dim: 'L', sig: 2, eenheid: 'cm',
          valk: [[dA * P[0][1] / P[1][1] * 0.01, 'Je hebt de verhouding omgedraaid.']],
          uitleg: H.uitw([`${P[0][0]}: <i>d</i> = ${H.f(dA, 3)} cm, <i>d</i>½ = ${H.f(P[0][1], 2)} cm`, `${P[1][0]}: <i>d</i>½ = ${H.f(P[1][1], 2)} cm`], '<i>d</i> ' + P[1][0], [`${P[0][0]}: <i>n</i> = ${H.f(dA, 3)} / ${H.f(P[0][1], 2)} = ${n}`, `Evenveel tegenhouden → ook ${n} halveringsdiktes ${P[1][0]}: <i>d</i> = ${n} × ${H.f(P[1][1], 2)} = ${H.f(dB, 3)} cm`]) }; } }
  ]}
  ]
};
})();
