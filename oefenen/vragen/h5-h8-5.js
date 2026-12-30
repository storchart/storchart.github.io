/* Individueel oefenen – HAVO 5 · H8 Energie · §8.5 Duurzame energie en de energietransitie
   Bron: Polaris natuurkunde havo 5, blz. 88–93 (theorie blz. 88–89, opgaven 52–65).
   Helemaal nieuw gebouwd (vwo 5 H8 heeft deze paragraaf niet; alleen enkele theorievragen komen uit v5-h8-5.js).
   Theorie: broeikaseffect, CO₂, energietransitie, duurzame bronnen (zon, wind, water, aardwarmte), alternatieven in het verkeer
   (biobrandstof, brandstofcel, accu), energiedichtheid, warmtepomp. Rekenwerk: energiedichtheid (waarden in de vraag),
   actieradius en verbruik per km; de COP van een warmtepomp (staat alleen in de opgaven) alleen in gevorderd met de formule in de vraag.
   Stookwaarden in gevorderd zelf opzoeken in BiNaS 28B. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H5H8, G = K.G, S = K.STOOK;
const B28 = 'Zoek de stookwaarde op in BiNaS tabel 28B.';
const COP = 'Voor een warmtepomp geldt: COP = afgegeven warmte / verbruikte elektrische energie (of met vermogens: <i>P</i><sub>warmte</sub>/<i>P</i><sub>elektrisch</sub>).';
const ED = 'De energiedichtheid is de energie per kilogram (of per m³).';

window.OEFENSETS['h5h8-5'] = K.schoon({
  titel: '§8.5 Duurzame energie en de energietransitie',
  boek: 'Polaris havo 5, §8.5 (blz. 88–89)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', type: 'mc', info: 'Broeikaseffect, energietransitie, duurzame energie, energie in het verkeer, energiedichtheid en de warmtepomp.',
    items: K.neem('v5h8-5', 'theorie', ['t12', 't13', 't16']).concat([
    { id: 'h01', v: 'Wat is het broeikaseffect?', o: ['Gassen in de atmosfeer absorberen infrarode straling van de aarde en houden zo warmte vast', 'Gassen in de atmosfeer absorberen het zonlicht en zenden zelf meer zonlicht naar de aarde', 'De aarde kaatst al het zonlicht terug de ruimte in', 'Gassen in de atmosfeer maken een gat in de ozonlaag, waardoor er meer zonlicht binnenkomt'], a: 0,
      uitleg: 'De opgewarmde aarde zendt infrarode straling uit. Broeikasgassen in de atmosfeer absorberen een deel daarvan en houden de warmte op aarde vast.' },
    { id: 'h02', v: 'Welke straling zendt de opgewarmde aarde vooral uit?', o: ['Infrarode straling', 'Uv-straling', 'Zichtbaar licht', 'Röntgenstraling'], a: 0,
      uitleg: 'De aarde zendt vooral infrarode straling (warmtestraling) uit.' },
    { id: 'h03', v: 'Hoe hoog is de gemiddelde temperatuur op aarde dankzij het broeikaseffect ongeveer?', o: ['15 °C', '−18 °C', '0 °C', '30 °C'], a: 0,
      uitleg: 'Door het broeikaseffect is de gemiddelde temperatuur op aarde ongeveer 15 °C.' },
    { id: 'h04', v: 'Waardoor wordt het broeikaseffect versterkt?', o: ['Door de toename van de CO₂-concentratie door het verbranden van fossiele brandstoffen', 'Door de toename van de hoeveelheid zonnepanelen, die veel warmte aan de lucht afgeven', 'Door de toename van de hoeveelheid zuurstof door het smelten van ijs op de polen', 'Door windmolens'], a: 0,
      uitleg: 'Bij het verbranden van steenkool, aardolie en aardgas komt CO₂ vrij. Meer CO₂ in de atmosfeer versterkt het broeikaseffect.' },
    { id: 'h05', v: 'Welke gevolgen van de temperatuurstijging noemt de tekst?', o: ['De zeespiegel stijgt; in Nederland worden de winters zachter en natter en de zomers warmer en droger', 'De zeespiegel daalt door verdamping; in Nederland worden de winters kouder en de zomers natter en korter', 'Er ontstaat minder CO₂', 'De zon wordt feller en komt dichterbij; in Nederland worden de winters en de zomers allebei droger'], a: 0,
      uitleg: 'De zeespiegel stijgt doordat ijs smelt, en het klimaat verandert: in Nederland zachtere, nattere winters en warmere, drogere zomers.' },
    { id: 'h06', v: 'Wat geldt voor een duurzame energiebron?', o: ['De voorraad is onbeperkt en er zijn geen schadelijke milieu-effecten voor toekomstige generaties', 'De energiebron is goedkoop en kan overal ter wereld door iedereen makkelijk worden gebruikt', 'Er komt bij gebruik veel warmte vrij', 'De bron bevat veel chemische energie per kilogram, zodat je er weinig van nodig hebt'], a: 0,
      uitleg: 'Duurzaam: onbeperkte voorraad en geen schadelijke milieu-effecten voor toekomstige generaties.' },
    { id: 'h07', v: 'Welke van deze energiebronnen is <b>niet</b> duurzaam?', o: ['Aardgas', 'Zon', 'Wind', 'Aardwarmte'], a: 0,
      uitleg: 'Aardgas is een fossiele brandstof: de voorraad raakt op en bij verbranding komt CO₂ vrij.' },
    { id: 'h08', v: 'Wat is geothermie?', o: ['Het gebruiken van aardwarmte, bijvoorbeeld voor het verwarmen van huizen', 'Het gebruiken van de getijden, bijvoorbeeld voor het opwekken van stroom', 'Het gebruiken van plantenresten, bijvoorbeeld voor het maken van biogas', 'Het opslaan van energie in de grond'], a: 0,
      uitleg: 'Hoe dieper in de grond, hoe warmer. Die aardwarmte kun je gebruiken om huizen en gebouwen te verwarmen: geothermie.' },
    { id: 'h09', v: 'Welke energie van de lucht zetten windmolens om in elektrische energie?', o: ['Kinetische energie', 'Zwaarte-energie', 'Chemische energie', 'Stralingsenergie'], a: 0,
      uitleg: 'Bewegende lucht heeft kinetische energie; die laat de windmolen draaien.' },
    { id: 'h10', v: 'Welke energie van het water wordt in een waterkrachtcentrale omgezet in elektrische energie?', o: ['Zwaarte-energie', 'Chemische energie', 'Warmte', 'Stralingsenergie'], a: 0,
      uitleg: 'Het water in het stuwmeer heeft zwaarte-energie; die wordt omgezet in elektrische energie.' },
    { id: 'h11', v: 'Waarom neemt de CO₂-concentratie in de atmosfeer niet toe door biobrandstoffen zoals bio-ethanol?', o: ['Ze worden gemaakt uit planten(resten), die bij het groeien CO₂ uit de lucht hebben opgenomen', 'Ze worden zo schoon verbrand dat er alleen waterdamp en helemaal geen CO₂ in de lucht komt', 'Ze worden gemaakt uit planten(resten), en die bevatten in tegenstelling tot olie geen koolstof', 'Ze worden niet verbrand'], a: 0,
      uitleg: 'Planten nemen bij het groeien CO₂ op. Bij het verbranden komt die CO₂ weer vrij: netto komt er geen CO₂ bij.' },
    { id: 'h12', v: 'Wat is volgens de tekst het grote voordeel van een brandstofcel?', o: ['Er komt geen CO₂ vrij', 'Waterstof is makkelijk op te slaan', 'Er is geen elektromotor nodig', 'De brandstofcel werkt op benzine'], a: 0,
      uitleg: 'In een brandstofcel reageert waterstof met zuurstof tot water; er komt geen CO₂ vrij.' },
    { id: 'h13', v: 'Hoe kun je waterstof duurzaam maken?', o: ['Met duurzame elektrische energie water ontleden door elektrolyse', 'Door aardgas te verbranden en de waterdamp daaruit op te vangen', 'Door benzine samen te persen', 'Door water met duurzame energie te verwarmen tot precies 100 °C'], a: 0,
      uitleg: 'Waterstof kan met duurzame energie uit water worden gewonnen door elektrolyse in een waterstoffabriek.' },
    { id: 'h14', v: 'Wat is de energiedichtheid?', o: ['De energie per massa- of volume-eenheid', 'De energie die per seconde vrijkomt', 'De massa per volume-eenheid van een stof', 'Het rendement van een accu'], a: 0,
      uitleg: 'Energiedichtheid = energie per kg of per m³.' },
    { id: 'h15', v: 'Waarom kun je met een volle accu meestal minder ver rijden dan met een volle benzinetank?', o: ['De energiedichtheid van benzine is veel groter dan die van een accu', 'Het rendement van een elektromotor is kleiner dan dat van een benzinemotor', 'Een accu levert geen kinetische energie', 'De stookwaarde van benzine is veel kleiner dan die van een accu'], a: 0,
      uitleg: 'Er past veel minder energie per kg in een accu dan in benzine: de energiedichtheid van benzine is veel groter.' },
    { id: 'h16', v: 'Wat doet een warmtepomp?', o: ['Hij transporteert warmte van een lage naar een hoge temperatuur', 'Hij maakt warmte uit aardgas', 'Hij zet warmte om in elektrische energie', 'Hij transporteert warmte van een hoge naar een lage temperatuur, zonder energie'], a: 0,
      uitleg: 'Een warmtepomp haalt warmte uit de omgeving (lage temperatuur) en geeft die af aan bijvoorbeeld het cv-water (hoge temperatuur).' },
    { id: 'h17', v: 'Waar verdampt de koelvloeistof in een warmtepomp?', o: ['In de verdamper, onder lage druk', 'In de condenser, onder hoge druk', 'In de compressor', 'In het expansieventiel, onder hoge druk'], a: 0,
      uitleg: 'In de verdamper verdampt de vloeistof onder lage druk door de omgevingswarmte op te nemen.' },
    { id: 'h18', v: 'Wat gebeurt er in de compressor van een warmtepomp?', o: ['De koude damp wordt samengeperst: druk en temperatuur stijgen', 'De damp condenseert: hij geeft warmte af aan het water van de cv', 'De druk van de vloeistof wordt verlaagd', 'De koude vloeistof verdampt: hij neemt warmte op uit de omgeving'], a: 0,
      uitleg: 'De compressor perst de damp samen. Daardoor stijgen de druk en de temperatuur, zodat de damp zijn warmte aan het cv-water kan afgeven.' },
    { id: 'h19', v: 'Waarvoor is de elektrische energie van een warmtepomp nodig?', o: ['Voor het rondpompen van de vloeistof en het samenpersen van het gas', 'Voor het maken van de warmte zelf, met een elektrische gloeidraad', 'Voor het afkoelen van de vloeistof tot die in de leiding bevriest', 'Om CO₂ op te slaan'], a: 0,
      uitleg: 'Een warmtepomp werkt op elektrische energie: die is nodig voor het rondpompen van de vloeistof en het samenpersen van het gas.' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eén stap: energiedichtheid, energie in een accu, actieradius en energie van een zonnepaneel of windmolen.',
    templates: [
    { id: 'b-accu-e', titel: 'Energie in een accu', gen(H) {
        const d = H.int(12, 28) * 10, m = H.n(0.5, 8, 2); const E = d * m.v * 3600;
        return { tekst: `${ED} Een Li-ion-accu heeft een energiedichtheid van ${d} Wh kg⁻¹. De accu heeft een massa van ${m.t} kg.<br>Bereken hoeveel energie de accu kan opslaan.`, antw: E, dim: 'E', sig: 2, eenheid: H.kies(['Wh', 'kWh', 'MJ']),
          valk: [[d / m.v * 3600, 'Vermenigvuldig de energiedichtheid met de massa.'], [d * m.v, 'Let op de eenheid: Wh.']],
          uitleg: H.uitw([`energiedichtheid = ${d} Wh kg⁻¹`, `<i>m</i> = ${m.t} kg`], '<i>E</i>', [`<i>E</i> = ${d} × ${m.t} = ${H.f(d * m.v, 3)} Wh (= ${H.f(E, 3)} J)`]) }; } },
    { id: 'b-accu-m', titel: 'Massa van een accu', gen(H) {
        const d = H.int(12, 28) * 10, E = H.n(1.0, 60, 2); const m = E.v * 1000 / d;
        return { tekst: `${ED} Een accu moet ${E.t} kWh energie kunnen opslaan. De energiedichtheid is ${d} Wh kg⁻¹.<br>Bereken de massa van de accu.`, antw: m, dim: 'm', sig: 2, eenheid: 'kg',
          valk: [[E.v / d, 'Reken kWh om naar Wh: 1 kWh = 1000 Wh.'], [E.v * 1000 * d, 'Deel de energie door de energiedichtheid.']],
          uitleg: H.uitw([`<i>E</i> = ${E.t} kWh = ${H.f(E.v * 1000, 3)} Wh`, `energiedichtheid = ${d} Wh kg⁻¹`], '<i>m</i>', [`<i>m</i> = <i>E</i> / energiedichtheid = ${H.f(E.v * 1000, 3)} / ${d} = ${H.f(m, 3)} kg`]) }; } },
    { id: 'b-ed', titel: 'Energiedichtheid berekenen', gen(H) {
        const m = H.n(0.2, 5, 2), E = H.n(0.03, 1.2, 2); const d = E.v * 3.6e6 / m.v;
        return { tekst: `${ED} Een accu van ${m.t} kg kan ${E.t} kWh energie opslaan.<br>Bereken de energiedichtheid van de accu.`, antw: d, dim: 'ed', sig: 2, eenheid: H.kies(['Wh kg⁻¹', 'MJ kg⁻¹']),
          valk: [[E.v * 3.6e6 * m.v, 'Deel de energie door de massa.']],
          uitleg: H.uitw([`<i>E</i> = ${E.t} kWh = ${H.f(E.v * 1000, 3)} Wh`, `<i>m</i> = ${m.t} kg`], 'energiedichtheid', [`energiedichtheid = <i>E</i>/<i>m</i> = ${H.f(E.v * 1000, 3)} / ${m.t} = ${H.f(E.v * 1000 / m.v, 3)} Wh kg⁻¹ (= ${H.f(d / 1e6, 3)} MJ kg⁻¹)`]) }; } },
    { id: 'b-actie', titel: 'Actieradius', gen(H) {
        const E = H.n(4, 80, 2), e = H.n(0.06, 0.22, 2); const s = E.v / e.v;
        return { tekst: `Een volle accu van een elektrisch voertuig bevat ${E.t} kWh. Het voertuig gebruikt gemiddeld ${e.t} kWh per km.<br>Bereken de actieradius: hoeveel km het voertuig op een volle accu kan rijden.`, antw: s * 1000, dim: 'L', sig: 2, eenheid: 'km',
          valk: [[E.v * e.v * 1000, 'Deel de energie door het verbruik per km.']],
          uitleg: H.uitw([`<i>E</i> = ${E.t} kWh`, `verbruik = ${e.t} kWh per km`], 'actieradius', [`actieradius = ${E.t} / ${e.t} = ${H.f(s, 3)} km`]) }; } },
    { id: 'b-zon', titel: 'Zonnepanelen: energie per dag', gen(H) {
        const P = H.n(1.0, 6.0, 2), t = H.n(2.0, 8.0, 2); const E = P.v * t.v;
        return { tekst: `Zonnepanelen op een dak leveren op een zomerdag gemiddeld ${P.t} kW, ${t.t} uur lang.<br>Bereken hoeveel elektrische energie de panelen die dag leveren.`, antw: E * 3.6e6, dim: 'E', sig: 2, eenheid: H.kies(['kWh', 'MJ']),
          valk: [[P.v * t.v * 1000, 'Reken in kWh: kW × h = kWh, of in J: W × s.'], [P.v / t.v * 3.6e6, '<i>E</i> = <i>Pt</i>: vermenigvuldigen.']],
          uitleg: H.uitw([`<i>P</i> = ${P.t} kW`, `<i>t</i> = ${t.t} h`], '<i>E</i>', [`<i>E</i> = <i>Pt</i> = ${P.t} × ${t.t} = ${H.f(E, 3)} kWh (= ${H.f(E * 3.6, 3)} MJ)`]) }; } },
    { id: 'b-wind', titel: 'Windmolen: gemiddeld vermogen', gen(H) {
        const E = H.n(2.0, 9.0, 2); const P = E.v * 1e6 / (365 * 24);
        return { tekst: `Een windmolen levert in een jaar ${E.t}·10⁶ kWh elektrische energie.<br>Bereken het gemiddelde elektrische vermogen van de windmolen. Een jaar heeft 365 × 24 uur.`, antw: P * 1000, dim: 'P', sig: 2, eenheid: H.kies(['kW', 'MW']),
          valk: [[E.v * 1e6 / 365 * 1000, 'Reken het jaar om naar uren: 365 × 24 h.']],
          uitleg: H.uitw([`<i>E</i> = ${E.t}·10⁶ kWh`, `<i>t</i> = 365 × 24 = 8760 h`], '<i>P</i>', [`<i>P</i> = <i>E</i>/<i>t</i> = ${E.t}·10⁶ / 8760 = ${H.f(P, 3)} kW`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', type: 'mc', info: 'Broeikaseffect, duurzaam of niet, energie in het verkeer, energiedichtheid en de warmtepomp.',
    items: K.neem('v5h8-5', 'uitleg', ['u08']).concat([
    { id: 'u-kern', type: 'twee', v: '<b>Is kernenergie een duurzame energiebron?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De voorraad splijtstof is beperkt en er ontstaat radioactief afval', 'De centrales stoten veel CO₂ uit, net als kolen- en gascentrales', 'Kerncentrales hebben geen rendement', 'Uranium is een fossiele brandstof, net als aardolie en steenkool'], a2: 0,
      fb1: [null, 'Kijk naar de twee voorwaarden: onbeperkte voorraad en geen schadelijke gevolgen voor later.'], fb2: [null, 'Een kerncentrale stoot juist (vrijwel) geen CO₂ uit; dat is een voordeel.', 'Ook een kerncentrale heeft een rendement.', 'Uranium is geen overblijfsel van planten.'],
      uitleg: 'Kernenergie is niet duurzaam: de voorraad splijtstof raakt op en het afval blijft lang gevaarlijk. Wel komt er geen CO₂ vrij, dus het kan een rol spelen bij de energietransitie.' },
    { id: 'u-vliegtuig', type: 'twee', v: 'Vliegtuigen vliegen nog vooral op kerosine en niet op accu\'s.<br><b>Wat is de belangrijkste reden?</b>', o1: ['De energiedichtheid van een accu is te klein', 'Een accu is veel duurder dan een tank kerosine'], a1: 0,
      o2: ['Voor dezelfde energie is een accu veel zwaarder, en die massa moet mee de lucht in', 'Een elektromotor kan geen propeller aandrijven, dus er is altijd een brandstof nodig', 'Een accu levert geen kinetische energie', 'Kerosine heeft een kleine energiedichtheid, en daardoor blijft het vliegtuig licht'], a2: 0,
      fb1: [null, 'Het gaat om de energie per kg.'], fb2: [null, 'Elektrische vliegtuigjes bestaan wel.', 'De elektromotor zet de energie om in kinetische energie.', 'Juist kerosine heeft een grote energiedichtheid.'],
      uitleg: 'Per kg bevat een accu veel minder energie dan kerosine. Een accu met genoeg energie wordt te zwaar voor een vliegtuig.' },
    { id: 'u-wp-behoud', type: 'twee', v: 'Een warmtepomp gebruikt 3,0 kW elektrisch vermogen en geeft 12 kW warmte af aan het huis.<br><b>Is dat in strijd met de wet van behoud van energie?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De warmtepomp haalt de rest van de warmte uit de omgeving (lucht, grondwater)', 'De warmtepomp maakt de extra energie zelf, doordat hij de damp samenperst', 'De wet van behoud van energie geldt alleen voor elektrische energie en niet voor warmte', 'Het rendement is groter dan 100%'], a2: 0,
      fb1: [null, 'Waar komt de warmte van een warmtepomp vandaan?'], fb2: [null, 'Energie kan niet worden gemaakt.', 'Die wet geldt voor alle energievormen.', 'Rendement boven 100% kan niet; de omgeving levert de extra warmte.'],
      uitleg: 'De warmtepomp transporteert 9,0 kW warmte uit de omgeving en zet daarnaast 3,0 kW elektrische energie om: samen 12 kW. Er verdwijnt of ontstaat geen energie.' },
    { id: 'u-pellets', type: 'twee', v: 'Een centrale stookt houtpellets van bossen in Amerika die daarvoor gekapt worden.<br><b>Draagt dit direct bij aan minder CO₂ in de atmosfeer?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Het duurt tientallen jaren voordat bossen de CO₂ weer hebben opgenomen, en vervoer kost ook energie', 'Hout bevat geen koolstof, en daardoor telt de CO₂ die bij het verbranden ontstaat niet mee in de atmosfeer', 'Bij het verbranden van hout komt geen CO₂ vrij', 'Biomassa is altijd direct CO₂-neutraal, ook als er voor het stoken bossen worden gekapt en vervoerd'], a2: 0,
      fb1: [null, 'Denk aan hoe snel een bos teruggroeit.'], fb2: [null, 'Hout bestaat grotendeels uit koolstofverbindingen.', 'Er komt wél CO₂ vrij; die wordt pas later weer opgenomen.', 'Alleen als de planten snel teruggroeien.'],
      uitleg: 'Biomassa is pas CO₂-neutraal als nieuwe planten de CO₂ weer opnemen. Een bos groeit langzaam terug, en ook het vervoer uit Amerika stoot CO₂ uit.' },
    { id: 'u-zon-bron', v: 'Welke energiebron heeft zijn energie <b>niet</b> (indirect) van de zon gekregen?', o: ['Aardwarmte (geothermie)', 'Wind', 'Waterkracht', 'Biomassa'], a: 0,
      fb: [null, 'Wind ontstaat door temperatuurverschillen die de zon veroorzaakt.', 'De zon laat water verdampen, dat als regen in het stuwmeer komt.', 'Planten groeien dankzij zonlicht.'],
      uitleg: 'Aardwarmte komt uit het binnenste van de aarde (door radioactief verval), niet van de zon.' },
    { id: 'u-fossiel-zon', type: 'twee', v: '<b>Is ook de energie in fossiele brandstoffen oorspronkelijk afkomstig van de zon?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Fossiele brandstoffen zijn ontstaan uit resten van planten, die dankzij zonlicht groeiden', 'Fossiele brandstoffen zijn ontstaan door radioactief verval van zware kernen in de aardkorst', 'Fossiele brandstoffen zijn ontstaan in de hete kern van de aarde en daarna omhoog gekomen', 'Ze zijn ontstaan uit waterstof uit de ruimte'], a2: 0,
      fb1: [null, 'Waaruit zijn steenkool, aardolie en aardgas ontstaan?'], fb2: [null, 'Dat geldt voor aardwarmte.', 'Ze zijn ontstaan uit plantenresten in de bodem.', 'Nee, uit planten van miljoenen jaren geleden.'],
      uitleg: 'Steenkool, aardolie en aardgas zijn ontstaan uit plantenresten. Die planten groeiden dankzij zonne-energie.' },
    { id: 'u-samenpersen', type: 'twee', v: 'Waterstof wordt samengeperst in een tank.<br><b>Verandert de energie per kg (energiedichtheid per massa) van de waterstof daardoor?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De massa en de chemische energie blijven gelijk; er past alleen meer kg in de tank', 'De waterstofmoleculen zitten dichter op elkaar, dus elke kg bevat meer chemische energie', 'Het samenpersen kost energie, en die gaat af van de chemische energie in elke kg', 'Door het samenpersen verdwijnt een deel van de waterstof'], a2: 0,
      fb1: [null, 'Wat verandert er bij samenpersen: het volume of de massa?'], fb2: [null, 'Per kg is er evenveel chemische energie.', 'Samenpersen kost wel energie, maar dat verandert de energie in de waterstof niet.', 'De massa blijft gelijk.'],
      uitleg: 'Bij samenpersen wordt alleen het volume kleiner. Per kg blijft de energie gelijk, maar per m³ (en per tank) kun je meer energie meenemen.' },
    { id: 'u-eauto', type: 'twee', v: '<b>Rijdt een elektrische auto altijd zonder CO₂-uitstoot?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Uit de auto komt geen CO₂, maar de elektrische energie kan met fossiele brandstof zijn opgewekt', 'Uit een elektromotor komt ook CO₂, maar per kilometer is dat minder dan bij een benzinemotor', 'In een accu zit fossiele brandstof, en die wordt tijdens het rijden heel langzaam verbrand', 'Bij het remmen komt CO₂ vrij'], a2: 0,
      fb1: [null, 'Denk aan hoe de elektrische energie is opgewekt.'], fb2: [null, 'Een elektromotor verbrandt niets.', 'Een accu slaat chemische energie op, geen brandstof.', 'Bij remmen ontstaat warmte, geen CO₂.'],
      uitleg: 'Alleen als de accu met duurzame energie wordt opgeladen, is het rijden echt zonder CO₂-uitstoot.' },
    { id: 'u-cop1', v: 'Een elektrisch kacheltje zet 2,0 kW elektrische energie om in warmte. Hoe groot is de COP (afgegeven warmte / elektrische energie) ongeveer?', o: ['Iets kleiner dan 1', 'Ongeveer 4', 'Precies 0', 'Groter dan 1'], a: 0,
      fb: [null, 'Dat is een typische COP van een warmtepomp, die ook warmte uit de omgeving haalt.', 'Er komt juist warmte vrij.', 'Een kacheltje haalt geen warmte uit de omgeving.'],
      uitleg: 'Een kacheltje maakt alleen warmte van de elektrische energie (en niet alles komt nuttig in de kamer): COP ≤ 1. Een warmtepomp haalt warmte uit de omgeving: COP ongeveer 3 à 5.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🚀', info: 'Meerdere stappen: warmtepomp (COP), energiedichtheid van brandstoffen, benzine of elektrisch, aardwarmte.',
    templates: [
    { id: 'g-cop', titel: 'Warmtepomp: COP', steun: ['b-zon'], gen(H) {
        const Pw = H.int(6, 14), Pe = H.n(1.5, 4.0, 2); const c = Pw / Pe.v;
        if (c < 2.5 || c > 6) return this.gen(H);
        return { tekst: `${COP}<br>Een warmtepomp geeft ${H.f(Pw, 2)} kW warmte af aan het cv-water. Hij gebruikt daarvoor ${Pe.t} kW elektrisch vermogen.<br>Bereken de COP van de warmtepomp.`, antw: c, dim: '-', sig: 2,
          valk: [[Pe.v / Pw, 'Deel de afgegeven warmte door de elektrische energie, niet andersom.'], [(Pw - Pe.v) / Pe.v, 'Gebruik de afgegeven warmte (' + Pw + ' kW), niet alleen de warmte uit de omgeving.']],
          uitleg: H.uitw([`<i>P</i><sub>warmte</sub> = ${Pw} kW`, `<i>P</i><sub>elektrisch</sub> = ${Pe.t} kW`], 'COP', [`COP = ${Pw} / ${Pe.t} = ${H.f(c, 3)}`]) }; } },
    { id: 'g-cop-kwh', titel: 'Warmtepomp: elektrische energie per dag', steun: ['b-zon'], gen(H) {
        const Q = H.int(40, 150), c = H.n(3.0, 5.0, 2); const E = Q / c.v, Om = Q - E;
        const welk = H.int(0, 1);
        return { tekst: `${COP}<br>Een huis heeft op een koude dag ${Q} kWh warmte nodig. De warmtepomp heeft een COP van ${c.t}.<br>Bereken ${welk ? 'hoeveel warmte de warmtepomp die dag uit de omgeving haalt.' : 'hoeveel elektrische energie de warmtepomp die dag gebruikt.'}`, antw: (welk ? Om : E) * 3.6e6, dim: 'E', sig: 2, eenheid: 'kWh',
          valk: welk ? [[E * 3.6e6, 'Dat is de elektrische energie. De rest van de warmte komt uit de omgeving.'], [Q * 3.6e6, 'Dat is alle afgegeven warmte.']] : [[Q * c.v * 3.6e6, 'Deel de warmte door de COP.'], [Om * 3.6e6, 'Dat is de warmte uit de omgeving.']],
          uitleg: H.uitw([`afgegeven warmte = ${Q} kWh`, `COP = ${c.t}`], welk ? 'warmte uit de omgeving' : '<i>E</i><sub>elektrisch</sub>', [`<i>E</i><sub>elektrisch</sub> = ${Q} / ${c.t} = ${H.f(E, 3)} kWh`].concat(welk ? [`uit de omgeving: ${Q} − ${H.f(E, 3)} = ${H.f(Om, 3)} kWh`] : [])) }; } },
    { id: 'g-ed-brandstof', titel: 'Energiedichtheid per kg van een brandstof (BiNaS)', steun: ['b-ed'], gen(H) {
        const k = H.kies([['waterstof', 0.090, '0,090'], ['Gronings aardgas', 0.83, '0,83'], ['benzine', 720, '0,72·10³'], ['stookolie', 900, '0,90·10³']]);
        const rv = k[0] === 'benzine' ? S.vloeibaar.benzine : k[0] === 'stookolie' ? S.vloeibaar.stookolie : S.gas[k[0]], d = rv / k[1];
        return { tekst: `${ED} De dichtheid van ${k[0]} is ${k[2]} kg m⁻³. ${B28}<br>Bereken de energiedichtheid van ${k[0]} in MJ kg⁻¹. Bereken eerst de massa van 1,0 m³.`, antw: d, dim: 'ed', sig: 2, eenheid: 'MJ kg⁻¹',
          valk: [[rv * k[1], 'Deel de energie in 1 m³ door de massa van 1 m³.'], [rv, 'Dat is de energie per m³. Gevraagd is de energie per kg.']],
          uitleg: H.uitw([`ρ = ${k[2]} kg m⁻³`, `<i>r</i><sub>V</sub> = ${H.f(rv, 3)} J m⁻³ (BiNaS 28B)`], 'energiedichtheid per kg', [`1,0 m³ heeft een massa van ${k[2]} kg en bevat ${H.f(rv, 3)} J`, `energiedichtheid = ${H.f(rv, 3)} / ${k[2]} = ${H.f(d, 3)} J kg⁻¹ = ${H.f(d / 1e6, 3)} MJ kg⁻¹`]) }; } },
    { id: 'g-benzine-vs', titel: 'Benzine of elektrisch: energie per km (BiNaS)', steun: ['b-actie'], gen(H) {
        const k = H.int(14, 25), e = H.n(0.07, 0.20, 2); const E = S.vloeibaar.benzine * 1e-3 / k / 3.6e6, f = E / e.v;
        return { tekst: `Een benzineauto rijdt 1 L benzine per ${k} km. Een elektrische auto gebruikt ${e.t} kWh per km. ${B28}<br>Bereken hoeveel keer zoveel energie per km de benzineauto gebruikt. Bereken eerst de energie per km van de benzineauto in kWh.`, antw: f, dim: '-', sig: 2,
          valk: [[E * 3.6e6 / e.v, 'Reken de energie van de benzineauto eerst om naar kWh (1 kWh = 3,6·10⁶ J).'], [e.v / E, 'Deel de benzine-energie door de elektrische energie, niet andersom.']],
          uitleg: H.uitw([`1 L = 1,0·10⁻³ m³ per ${k} km`, '<i>r</i><sub>V</sub> = 33·10⁹ J m⁻³ (BiNaS 28B)', `elektrisch: ${e.t} kWh per km`], 'verhouding', [`<i>E</i> per L = 33·10⁹ × 1,0·10⁻³ = 3,3·10⁷ J`, `per km: 3,3·10⁷ / ${k} = ${H.f(E * 3.6e6, 3)} J = ${H.f(E, 3)} kWh`, `${H.f(E, 3)} / ${e.t} = ${H.f(f, 3)} keer zoveel`]) }; } },
    { id: 'g-actie-eta', titel: 'Elektrische scooter: actieradius met energiedichtheid', steun: ['b-accu-e', 'b-actie'], gen(H) {
        const d = H.int(12, 25) * 10, m = H.n(5, 15, 2), e = H.int(80, 92), F = H.int(30, 80); const E = d * m.v * 3600, s = E * e / 100 / F;
        return { tekst: `${ED} Een elektrische scooter heeft een accu van ${m.t} kg met een energiedichtheid van ${d} Wh kg⁻¹. De elektromotor heeft een rendement van ${e}% en levert bij constante snelheid een kracht van ${F} N.<br>Bereken de actieradius van de scooter.`, antw: s, dim: 'L', sig: 2, eenheid: 'km',
          valk: [[d * m.v * 3600 / F, 'Gebruik alleen de nuttige energie: vermenigvuldig met het rendement.'], [d * m.v * e / 100 / F, 'Reken Wh om naar J: 1 Wh = 3600 J.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, ${d} Wh kg⁻¹`, `η = ${e}%, <i>F</i> = ${F} N`], '<i>s</i>', [`<i>E</i> = ${d} × ${m.t} = ${H.f(d * m.v, 3)} Wh = ${H.f(E, 3)} J`, `<i>E</i><sub>nuttig</sub> = ${H.f(e / 100, 2)} × ${H.f(E, 3)} = ${H.f(E * e / 100, 3)} J`, `<i>s</i> = <i>W</i>/<i>F</i> = ${H.f(E * e / 100, 3)} / ${F} = ${H.f(s, 3)} m = ${H.f(s / 1000, 3)} km`]) }; } },
    { id: 'g-geothermie', titel: 'Aardwarmte: vermogen van een warmtebron', steun: ['b-wind'], gen(H) {
        const q = H.n(20, 120, 2), T1 = H.int(70, 90), T2 = H.int(30, 45); const P = 4.18e3 * q.v * (T1 - T2);
        return { tekst: `Uit een aardwarmtebron wordt per seconde ${q.t} kg heet water van ${T1} °C opgepompt. Na het verwarmen van huizen is het water afgekoeld tot ${T2} °C. Voor water geldt <i>Q</i> = <i>cm</i>Δ<i>T</i> met <i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹.<br>Bereken het vermogen waarmee de bron warmte levert.`, antw: P, dim: 'P', sig: 2, eenheid: 'MW',
          valk: [[4.18e3 * q.v * T1, 'Gebruik het temperatuurverschil: Δ<i>T</i> = ' + (T1 - T2) + ' K.'], [q.v * (T1 - T2), 'Vermenigvuldig ook met <i>c</i>.']],
          uitleg: H.uitw([`<i>m</i> = ${q.t} kg per seconde`, `Δ<i>T</i> = ${T1} − ${T2} = ${T1 - T2} K`], '<i>P</i>', [`<i>Q</i> per seconde = <i>cm</i>Δ<i>T</i> = 4,18·10³ × ${q.t} × ${T1 - T2} = ${H.f(P, 3)} J`, `<i>P</i> = ${H.f(P, 3)} W = ${H.f(P / 1e6, 3)} MW`]) }; } },
    { id: 'g-waterstof-auto', titel: 'Waterstofauto: hoeveel waterstof? (BiNaS)', steun: ['b-actie'], gen(H) {
        const e = H.n(0.12, 0.20, 2), s = H.int(10, 50) * 10, eta = H.int(45, 60); const En = e.v * s * 3.6e6, Ei = En / (eta / 100), V = Ei / S.gas.waterstof;
        return { tekst: `Een auto met een brandstofcel heeft ${e.t} kWh nuttige energie per km nodig. Het rendement van de brandstofcel met motor is ${eta}%. ${B28}<br>Bereken hoeveel m³ waterstof (bij 0 °C en <i>p</i><sub>0</sub>) de auto voor ${s} km nodig heeft.`, antw: V, dim: 'V', sig: 2, eenheid: 'm³',
          valk: [[En / S.gas.waterstof, 'Er is meer chemische energie nodig: deel door het rendement.'], [Ei / S.gas.waterstof / 3.6e6, 'Reken kWh om naar J.']],
          uitleg: H.uitw([`${e.t} kWh per km, <i>s</i> = ${s} km`, `η = ${eta}%`, '<i>r</i><sub>V</sub> = 10,8·10⁶ J m⁻³ (BiNaS 28B)'], '<i>V</i>', [`<i>E</i><sub>nuttig</sub> = ${e.t} × ${s} = ${H.f(e.v * s, 3)} kWh = ${H.f(En, 3)} J`, `<i>E</i><sub>ch</sub> = ${H.f(En, 3)} / ${H.f(eta / 100, 2)} = ${H.f(Ei, 3)} J`, `<i>V</i> = <i>E</i><sub>ch</sub>/<i>r</i><sub>V</sub> = ${H.f(V, 3)} m³`]) }; } }
  ]}
  ]
});
})();
