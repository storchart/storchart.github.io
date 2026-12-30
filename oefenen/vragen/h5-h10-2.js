/* Individueel oefenen – HAVO 5 · H10 Straling en het menselijk lichaam · §10.2 Straling en energie
   Bron: Polaris natuurkunde havo 5, blz. 132–137, opgaven 13–22. Gebruikt window.H5H10 (h5-h10-1.js) en window.H4H5. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, D = window.H5H10;
const { HP, C, EV, ME } = D;

window.OEFENSETS['h5h10-2'] = {
  titel: '§10.2 Straling en energie',
  boek: 'Polaris havo 5, §10.2 (blz. 132–133)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Absorptie, emissie, terugkaatsing en transmissie, ioniserende straling, effecten op het lichaam, intensiteit en uv-A, uv-B en uv-C.',
    items: [
    { id: 't01', v: 'Wat is absorptie van straling?', o: ['Een stof neemt de energie van een foton op; het foton bestaat daarna niet meer', 'Een foton kaatst terug op een stof; het foton houdt daarbij zijn eigen energie', 'Een foton gaat door een stof heen; het foton bestaat daarna nog gewoon', 'Een stof zendt fotonen uit'], a: 0, fb: [null, 'Dat is terugkaatsing.', 'Dat is transmissie.', 'Dat is emissie.'], uitleg: 'Figuur 10.2. Door absorptie stijgt de temperatuur van de stof.' },
    { id: 't02', v: 'Wat gebeurt er met de temperatuur van een stof die straling absorbeert?', o: ['Die stijgt', 'Die daalt', 'Die blijft gelijk'], a: 0, uitleg: 'De energie van de fotonen wordt aan de atomen van de stof overgedragen.' },
    { id: 't03', v: 'Wanneer is straling <i>ioniserend</i>?', o: ['Als de fotonen genoeg energie hebben om elektronen los te maken uit atomen', 'Als de intensiteit groot genoeg is om veel atomen tegelijk te verwarmen', 'Als de straling uit een radioactieve stof komt en niet uit een apparaat', 'Als de straling warmte geeft'], a: 0, fb: [null, 'Nee: bij te weinig energie per foton helpt een grotere intensiteit niet.', 'Ook röntgen- en uv-straling kunnen ioniseren.', 'Ir geeft warmte maar ioniseert niet.'], uitleg: 'Het gaat om de energie van één foton.' },
    { id: 't04', v: 'Vanaf welke golflengte (ongeveer) is EM-straling ioniserend?', o: ['Kleiner dan ongeveer 300 nm', 'Groter dan ongeveer 300 nm', 'Kleiner dan ongeveer 700 nm', 'Alleen kleiner dan 1 pm'], a: 0, uitleg: 'Alle straling met λ kleiner dan ongeveer 300 nm: dat ligt in het begin van het uv-spectrum.' },
    { id: 't05', v: 'Ir-straling met een heel grote intensiteit valt op de huid. <b>Ioniseert deze straling atomen?</b>', o: ['Nee, nooit: de fotonen hebben te weinig energie', 'Ja, als de intensiteit maar groot genoeg is', 'Ja, maar alleen in de huid', 'Alleen als de straling lang op de huid valt'], a: 0, uitleg: 'Fotonen met een grotere golflengte dan uv ioniseren nooit, hoe groot de intensiteit ook is. Cellen kunnen wel kapotgaan door oververhitting.' },
    { id: 't06', v: 'Welke straling kan het lichaam binnendringen en schade aan weefsel veroorzaken?', o: ['Röntgen- en gammastraling', 'Radio- en microgolven', 'Infrarode straling en zichtbaar licht', 'Alleen uv-straling'], a: 0, uitleg: 'Bij bestraling van tumorweefsel is dat juist de bedoeling.' },
    { id: 't07', v: 'Wat is emissie?', o: ['Het uitzenden van fotonen door een stof', 'Het opnemen van fotonen door een stof', 'Het doorlaten van fotonen', 'Het terugkaatsen van fotonen'], a: 0, uitleg: 'Elke stof boven het absolute nulpunt zendt EM-straling uit.' },
    { id: 't08', v: 'Welke stoffen zenden EM-straling uit?', o: ['Elke stof met een temperatuur boven het absolute nulpunt', 'Elke stof die zo heet is dat je hem ziet gloeien', 'Elke stof waarvan de atoomkernen kunnen vervallen', 'Alleen metalen'], a: 0, uitleg: 'Ook jijzelf zendt straling uit (vooral infrarood).' },
    { id: 't09', v: 'Wat gebeurt er met de uitgezonden straling als de temperatuur van een voorwerp stijgt?', o: ['De intensiteit en de frequentie worden groter', 'De intensiteit wordt groter, de frequentie kleiner', 'Alleen de frequentie wordt groter', 'Er verandert niets'], a: 0, uitleg: 'Hoe heter, hoe meer straling en hoe groter de frequentie (gloeidraad).' },
    { id: 't10', v: 'Hoe ontstaan röntgenfotonen in een röntgenbuis?', o: ['Snelle elektronen botsen op een metaal; hun kinetische energie wordt omgezet in röntgenfotonen', 'Radioactieve kernen in de buis vervallen; hun energie komt vrij in de vorm van röntgenfotonen', 'Een gloeidraad wordt zo heet dat hij in plaats van zichtbaar licht röntgenfotonen uitzendt', 'Licht wordt versterkt tot röntgenstraling'], a: 0, uitleg: 'Emissie in een röntgenbuis: <i>E</i><sub>k</sub> van de elektronen → stralingsenergie.' },
    { id: 't11', v: 'Wat is transmissie?', o: ['Fotonen worden door een stof doorgelaten', 'Fotonen worden door een stof teruggekaatst', 'Fotonen worden door een stof opgenomen', 'Een stof zendt fotonen uit'], a: 0, uitleg: 'Röntgenstraling gaat grotendeels door weefsel heen (transmissie); botten absorberen het meeste.' },
    { id: 't12', v: 'Wat is de intensiteit <i>I</i> van straling?', o: ['Het stralingsvermogen per m²', 'De energie van één foton', 'Het aantal fotonen', 'De frequentie van de straling'], a: 0, uitleg: '<i>I</i> in W m⁻²: 750 W m⁻² betekent 750 J per seconde op elke m².' },
    { id: 't13', v: 'In welke eenheid druk je de intensiteit van straling uit?', o: ['W m⁻²', 'W', 'J', 'eV'], a: 0, fb: [null, 'Dat is vermogen.', 'Dat is energie.', 'Dat is (foton)energie.'], uitleg: 'Intensiteit = vermogen per oppervlakte: W m⁻².' },
    { id: 't14', v: 'De intensiteit van zonlicht is 750 W m⁻². Hoeveel energie valt er in 1,0 s op 1,0 m²?', o: ['750 J', '750 W', '750 eV', '1,0 J'], a: 0, uitleg: '<i>I</i> = <i>P</i>/<i>A</i>, dus 750 W op 1 m², dat is 750 J per seconde.' },
    { id: 't15', v: 'Welke soort uv-straling heeft de laagste energie en veroorzaakt vooral veroudering van de huid?', o: ['uv-A', 'uv-B', 'uv-C'], a: 0, uitleg: 'Uv-A: laagste energie, veroudering. Uv-B: verbranding. Uv-C: hoogste energie, tegengehouden door de atmosfeer.' },
    { id: 't16', v: 'Welke soort uv-straling draagt het meest bij aan verbranding van de huid?', o: ['uv-B', 'uv-A', 'uv-C'], a: 0, fb: [null, 'Uv-A heeft de laagste energie.', 'Uv-C bereikt het aardoppervlak bijna niet.'], uitleg: 'Uv-B: hogere energie dan uv-A en komt wel door de atmosfeer.' },
    { id: 't17', v: 'Waarom is uv-C weinig gevaarlijk voor ons, hoewel het de meeste energie heeft?', o: ['Het wordt grotendeels door de atmosfeer tegengehouden', 'Het gaat door de huid heen zonder te absorberen', 'Het ioniseert niet', 'Het heeft een te lage intensiteit in de zon'], a: 0, uitleg: 'De atmosfeer absorbeert uv-C.' },
    { id: 't18', v: 'Waarom kun je verbranden door uv-straling, terwijl die maar een klein deel van de zonne-intensiteit is?', o: ['De energie van één uv-foton is zo groot dat de huid beschadigd raakt', 'Uv-straling heeft op een zonnige dag toch de grootste intensiteit', 'Uv-straling gaat diep het lichaam in', 'Uv-straling verwarmt de huid veel meer dan infrarode straling'], a: 0, uitleg: 'Het gaat om de energie per foton, niet om de totale intensiteit.' },
    { id: 't19', v: 'Waar hangt de intensiteit van de zonnestraling in Nederland van af (figuur 10.3)?', o: ['Van de tijd op de dag en van het jaargetijde', 'Van de temperatuur van de lucht op die dag', 'Alleen van het aantal wolken', 'Nergens van: die is het hele jaar constant'], a: 0, uitleg: 'Rond 12–14 uur en in juni het grootst.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Vermogen en energie uit de intensiteit (P = I·A, E = P·t), fotonenergie, en ioniserend of niet. Zoek constanten op in BiNaS tabel 7A.',
    templates: [
    { id: 'b-P', titel: 'Vermogen uit intensiteit en oppervlakte', gen(H) {
        const I = H.n(150, 900, 2), A = H.n(0.30, 2.5, 2), P = I.v * A.v;
        return { tekst: `Zonlicht met een intensiteit van ${I.t} W m⁻² valt loodrecht op een oppervlak van ${A.t} m².<br>Bereken het stralingsvermogen dat op het oppervlak valt.`, antw: P, dim: 'P', sig: 2, eenheid: 'W',
          valk: [[I.v / A.v, '<i>I</i> = <i>P</i>/<i>A</i>, dus <i>P</i> = <i>I</i>·<i>A</i>.']],
          uitleg: H.uitw([`<i>I</i> = ${I.t} W m⁻²`, `<i>A</i> = ${A.t} m²`], '<i>P</i>', [`<i>P</i> = <i>I</i>·<i>A</i> = ${I.t} × ${A.t} = ${H.f(P, 3)} W`]) }; } },
    { id: 'b-E', titel: 'Opgenomen stralingsenergie', gen(H) {
        const I = H.n(0.10, 0.25, 2), A = H.n(0.30, 0.90, 2), tm = H.kies([15, 20, 30, 45, 60, 90]), E = I.v * A.v * tm * 60;
        return { tekst: `Je ligt ${tm} minuten in de zon. De gemiddelde intensiteit van de uv-straling is ${I.t} W m⁻². Het deel van je huid in de zon heeft een oppervlakte van ${A.t} m².<br>Bereken hoeveel uv-energie je huid opneemt.`, antw: E, dim: 'E', sig: 2, eenheid: 'J',
          valk: [[I.v * A.v * tm, 'Reken de tijd om naar seconden.']],
          uitleg: H.uitw([`<i>I</i> = ${I.t} W m⁻², <i>A</i> = ${A.t} m²`, `<i>t</i> = ${tm} min = ${tm * 60} s`], '<i>E</i>', [`<i>P</i> = <i>I</i>·<i>A</i> = ${I.t} × ${A.t} = ${H.f(I.v * A.v, 3)} W`, `<i>E</i> = <i>P</i>·<i>t</i> = ${H.f(I.v * A.v, 3)} × ${tm * 60} = ${H.f(E, 3)} J`]) }; } },
    { id: 'b-Ef', titel: 'Fotonenergie uit de golflengte', gen(H) {
        const l = H.n(250, 700, 3), E = HP * C / (l.v * 1e-9);
        return { tekst: `Licht heeft een golflengte van ${l.t} nm.<br>Bereken de energie van één foton in eV.`, antw: E, dim: 'E', sig: 3, eenheid: 'eV',
          uitleg: H.uitw([`λ = ${l.t} nm = ${l.t}·10⁻⁹ m`, '<i>h</i>, <i>c</i>, 1 eV: BiNaS 7A'], '<i>E</i><sub>f</sub>', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = 6,626·10⁻³⁴ × 2,998·10⁸ / ${l.t}·10⁻⁹ = ${H.f(E, 4)} J`, `= ${H.f(E, 4)} / 1,602·10⁻¹⁹ = ${H.f(E / EV, 4)} eV`]) }; } },
    { id: 'b-N', titel: 'Aantal fotonen uit de energie', gen(H) {
        const E = H.n(1.0, 9.9, 2), Ef = H.n(1.8, 4.5, 2), N = E.v / (Ef.v * EV);
        return { tekst: `Een oppervlak neemt ${E.t} J stralingsenergie op. Elk foton heeft een energie van ${Ef.t} eV.<br>Bereken hoeveel fotonen het oppervlak opneemt.`, antw: N, dim: '-', sig: 2,
          valk: [[E.v / Ef.v, 'Reken de fotonenergie eerst om naar joule.']],
          uitleg: H.uitw([`<i>E</i> = ${E.t} J`, `<i>E</i><sub>f</sub> = ${Ef.t} eV`], 'aantal fotonen', [`<i>E</i><sub>f</sub> = ${Ef.t} × 1,602·10⁻¹⁹ = ${H.f(Ef.v * EV, 3)} J`, `aantal = <i>E</i>/<i>E</i><sub>f</sub> = ${E.t} / ${H.f(Ef.v * EV, 3)} = ${H.f(N, 3)}`]) }; } },
    { id: 'b-ion', titel: 'Ioniserend of niet?', gen(H) {
        const ion = H.r(0, 1) < 0.5, lam = ion ? H.int(10, 28) * 10 : H.int(34, 90) * 10, E = HP * C / (lam * 1e-9) / EV;
        return { mc: true, v: `Een foton heeft een energie van ${H.f(E, 2)} eV. Straling met een golflengte kleiner dan ongeveer 300 nm is ioniserend.<br><b>Is deze straling ioniserend?</b>`, o: ion ? ['Ja, de golflengte is kleiner dan 300 nm', 'Nee, de golflengte is groter dan 300 nm', 'Nee, de energie is kleiner dan 1 keV', 'Dat hangt van de intensiteit af'] : ['Nee, de golflengte is groter dan 300 nm', 'Ja, de golflengte is kleiner dan 300 nm', 'Ja, elk foton met meer dan 1 eV ioniseert', 'Dat hangt van de intensiteit af'],
          uitleg: `λ = <i>hc</i>/<i>E</i><sub>f</sub> = 6,626·10⁻³⁴ × 2,998·10⁸ / (${H.f(E, 2)} × 1,602·10⁻¹⁹) ≈ ${lam} nm. ${ion ? 'Dat is minder dan 300 nm: ioniserend.' : 'Dat is meer dan 300 nm: niet ioniserend, hoe groot de intensiteit ook is.'}` }; } },
    { id: 'b-uv', titel: 'Uv-A, uv-B of uv-C?', gen(H) {
        const k = H.kies([['uv-A', 325, 385], ['uv-B', 285, 315], ['uv-C', 110, 270]]), l = H.int(k[1], k[2]);
        return { mc: true, v: `Uv-straling heeft een golflengte van ${l} nm.<br><b>Welk type uv is dit?</b> Gebruik BiNaS tabel 19B.`, o: K.opties(k[0], ['uv-A', 'uv-B', 'uv-C', 'zichtbaar licht']),
          uitleg: 'BiNaS 19B: 100 nm < uv-C < 280 nm < uv-B < 320 nm < uv-A < 390 nm. Hoe kleiner de golflengte, hoe meer energie per foton.' }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Ioniserend of niet, kleuren en fotonenergie, absorptie en emissie in voorbeelden, röntgenbuis.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een blacklight zendt uv-straling uit van 320 nm. Nagellak absorbeert die en zendt daarna geel licht uit.<br><b>Kan het uitgezonden licht een kleinere golflengte dan 320 nm hebben?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Een kleinere golflengte betekent meer energie per foton; meer energie dan het opgenomen foton kan niet', 'Uitgezonden licht heeft altijd precies dezelfde golflengte als het licht dat eerder is geabsorbeerd', 'Geel licht heeft altijd 320 nm', 'De lak kan energie van twee fotonen bij elkaar optellen en zo licht met minder energie maken'], a2: 0,
      fb1: [null, 'Waar komt de energie van het uitgezonden foton vandaan?'], fb2: [null, 'Nee: de lak zendt een andere kleur uit.', 'Geel ligt rond 570 nm.', 'Energie komt niet uit het niets.'], uitleg: 'Opgave 16d: behoud van energie.' },
    { id: 'u02', type: 'twee', v: 'Een rode auto verbleekt sneller in de zon dan een blauwe.<br><b>Hoe komt dat?</b>', o1: ['Rode lak absorbeert de energierijke (blauwe) fotonen', 'Rode lak kaatst de energierijke (blauwe) fotonen terug'], a1: 0,
      o2: ['Blauwe fotonen hebben meer energie en kunnen de lak beschadigen; rode lak neemt ze op, blauwe lak kaatst ze terug', 'Rode fotonen hebben meer energie en kunnen de lak beschadigen; rode lak neemt ze op, blauwe lak kaatst ze terug', 'Rode lak wordt in de zon veel heter doordat rood licht warmer is, en door de hitte verdwijnt de kleur uit de lak', 'Blauwe lak absorbeert geen licht'], a2: 0,
      fb1: [null, 'Rode lak kaatst juist rood licht terug.'], fb2: [null, 'Rood heeft juist de minste energie.', 'Het gaat om de energie per foton.', 'Blauwe lak absorbeert de rest wel.'], uitleg: 'Opgave 21.' },
    { id: 'u03', type: 'twee', v: 'In de winter is de intensiteit van de zonnestraling in Nederland veel kleiner dan in de zomer.<br><b>Wat is een verklaring?</b>', o1: ['De zon staat lager', 'De zon is verder weg'], a1: 0,
      o2: ['Het licht valt schuiner in, verdeelt zich over een groter oppervlak en gaat door meer atmosfeer', 'De zon zendt in de winter minder straling uit, doordat het oppervlak van de zon dan koeler is', 'In de winter is het kouder, dus is er minder straling', 'De dagen zijn korter, dus de zon levert per seconde op elke vierkante meter minder energie'], a2: 0,
      fb1: [null, 'In de Nederlandse winter staat de aarde zelfs iets dichter bij de zon.'], fb2: [null, 'De zon zelf verandert niet.', 'Kou is een gevolg, geen oorzaak.', 'Korte dagen geven minder energie per dag, maar niet een kleinere intensiteit.'], uitleg: 'Opgave 13f: schuine inval en een langere weg door de atmosfeer.' },
    { id: 'u04', type: 'twee', v: 'Een zonnepaneel is donker van kleur.<br><b>Waarom?</b>', o1: ['Om zoveel mogelijk fotonen te absorberen', 'Om zoveel mogelijk fotonen terug te kaatsen'], a1: 0,
      o2: ['Een donker oppervlak kaatst weinig licht terug; de energie van de fotonen kan worden omgezet', 'Een donker oppervlak zendt zelf meer licht uit; die extra fotonen worden ook weer omgezet', 'Donkere panelen laten meer licht door', 'Een donker oppervlak neemt geen warmte op, zodat het paneel in de volle zon koel kan blijven'], a2: 0,
      fb1: [null, 'Er is een natuurkundige reden.'], fb2: [null, 'Het gaat om opnemen.', 'Transmissie levert niets op.', 'Donker wordt juist warmer.'], uitleg: 'Opgave 20b: zo weinig mogelijk terugkaatsing.' },
    { id: 'u05', type: 'twee', v: 'Een röntgenbuis moet hardere röntgenstraling maken (met een groter doordringend vermogen).<br><b>Wat moet je doen?</b>', o1: ['De spanning in de buis verhogen', 'De spanning in de buis verlagen'], a1: 0,
      o2: ['De elektronen krijgen meer kinetische energie, dus krijgen de fotonen meer energie', 'Er komen meer elektronen op de anode, dus krijgt elk foton afzonderlijk meer energie', 'Een lagere spanning geeft een kleinere golflengte', 'De anode wordt heter, en hoe heter het metaal is, hoe harder de röntgenstraling'], a2: 0,
      fb1: [null, 'Minder energie per elektron geeft zachtere straling.'], fb2: [null, 'Meer elektronen geven meer fotonen, niet energierijkere.', 'Andersom.', 'Het gaat om de energie per elektron.'], uitleg: 'Opgave 22d: <i>E</i><sub>k</sub> van de elektronen → <i>E</i><sub>f</sub>.' },
    { id: 'u06', type: 'twee', v: 'Een blad is groen als je erop kijkt, maar ook als je er tegen het licht in doorheen kijkt.<br><b>Welke processen spelen bij de groene fotonen?</b>', o1: ['Terugkaatsing én transmissie', 'Absorptie en daarna emissie'], a1: 0,
      o2: ['Een deel van het groene licht kaatst terug, een deel gaat door het blad heen; de rest van de kleuren niet', 'Het blad zendt zelf groen licht uit door emissie, naar beide kanten even veel; het zonlicht wordt geabsorbeerd', 'Groene fotonen worden door het blad geabsorbeerd en alle andere kleuren kaatsen terug of gaan er doorheen', 'Alle fotonen gaan door het blad heen'], a2: 0,
      fb1: [null, 'Als groen werd geabsorbeerd, zag je geen groen.'], fb2: [null, 'Bij kamertemperatuur zendt een blad infrarood uit, geen groen licht.', 'Andersom.', 'Dan zou het blad wit lijken.'], uitleg: 'Opgave 14b.' },
    { id: 'u07', type: 'twee', v: 'Een uv-lamp en een warmtelamp (infrarood) hebben hetzelfde vermogen.<br><b>Welke kan DNA-schade veroorzaken?</b>', o1: ['De uv-lamp', 'De warmtelamp', 'Allebei evenveel'], a1: 0,
      o2: ['Uv-fotonen hebben genoeg energie om te ioniseren; ir-fotonen niet, ook al is het vermogen gelijk', 'Ir-straling dringt dieper het lichaam in dan uv-straling en kan daardoor meer DNA bereiken', 'Bij gelijk vermogen komt er per seconde evenveel energie op de huid, dus de schade is gelijk', 'Ir is ioniserend als het vermogen groot is'], a2: 0,
      fb1: [null, 'Ir ioniseert nooit.', 'Het gaat om de energie per foton.'], fb2: [null, 'Diep doordringen is niet hetzelfde als ioniseren.', 'Nee: het gaat om de energie per foton.', 'Nooit.'], uitleg: 'Ioniserend of niet hangt af van de fotonenergie, niet van de intensiteit.' },
    { id: 'u08', v: 'Zonnecrème met een chemisch filter absorbeert uv-straling. <b>Wat gebeurt er daarna met die energie?</b>', o: ['De crème zendt fotonen uit met minder energie per foton, die niet schadelijk zijn', 'De crème kaatst de fotonen terug met dezelfde energie per foton als daarvoor', 'De energie verdwijnt', 'De crème zendt fotonen uit met meer energie per foton, die door de huid heen gaan'], a: 0, fb: [null, 'Dat doet een mineraal filter.', 'Energie verdwijnt niet.', 'Dat kost meer energie per foton.'], uitleg: 'Opgave 19: één uv-foton → fotonen met minder energie (bijvoorbeeld ir).' },
    { id: 'u09', v: 'Waarom is een röntgenfoto toch aanvaardbaar, terwijl röntgenstraling schade aan weefsel kan geven?', o: ['De schade is heel klein en weegt op tegen het nut voor de diagnose', 'Röntgenstraling geeft nooit schade als het apparaat goed is ingesteld', 'De straling ioniseert alleen het bot en niet het zachte weefsel eromheen', 'Röntgenstraling wordt helemaal teruggekaatst'], a: 0, uitleg: 'Bij een röntgenfoto is een (heel klein) beetje schade aanvaardbaar.' },
    { id: 'u10', v: 'Welke van deze straling is <b>niet</b> ioniserend?', o: ['Microgolven van een magnetron', 'Uv-C', 'Röntgenstraling', 'Gammastraling'], a: 0, uitleg: 'Microgolven hebben een veel te grote golflengte; ze verwarmen alleen.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Aantal geabsorbeerde fotonen (voorbeeld 2), energie van uitgezonden fotonen, röntgenbuis, zonnepaneel.',
    templates: [
    { id: 'g-huid', titel: 'Fotonen die je huid absorbeert (voorbeeld 2)', steun: ['b-E', 'b-N'], gen(H) {
        const I = H.n(0.10, 0.25, 2), A = H.n(0.30, 0.90, 2), t = H.kies([0.50, 0.75, 1.0, 1.5, 2.0]), Ef = H.n(3.3, 3.9, 3), E = I.v * A.v * t * 3600, N = E / (Ef.v * EV);
        return { tekst: `Je zit ${H.f(t, 2)} uur in de zon. De gemiddelde intensiteit van de uv-A-straling is ${I.t} W m⁻². Het deel van je huid in de zon heeft een oppervlakte van ${A.t} m². De fotonen hebben een energie van ${Ef.t} eV.<br>Bereken hoeveel fotonen je huid in die tijd absorbeert.`, antw: N, dim: '-', sig: 2,
          valk: [[I.v * A.v * t * 3600 / Ef.v, 'Reken de fotonenergie om naar joule.'], [I.v * A.v * t / (Ef.v * EV), 'Reken de tijd om naar seconden.']],
          uitleg: H.uitw([`<i>I</i> = ${I.t} W m⁻², <i>A</i> = ${A.t} m²`, `<i>t</i> = ${H.f(t, 2)} h = ${t * 3600} s`, `<i>E</i><sub>f</sub> = ${Ef.t} eV`], 'aantal fotonen', [`<i>E</i> = <i>I</i>·<i>A</i>·<i>t</i> = ${I.t} × ${A.t} × ${t * 3600} = ${H.f(E, 3)} J`, `<i>E</i><sub>f</sub> = ${Ef.t} × 1,602·10⁻¹⁹ = ${H.f(Ef.v * EV, 3)} J`, `aantal = ${H.f(E, 3)} / ${H.f(Ef.v * EV, 3)} = ${H.f(N, 3)}`]) }; } },
    { id: 'g-pct', titel: 'Welk deel van de energie wordt uitgezonden? (opgave 16)', steun: ['b-Ef'], gen(H) {
        const l1 = H.int(30, 37) * 10, l2 = H.int(45, 65) * 10, p = l1 / l2 * 100;
        return { tekst: `Een stof absorbeert uv-fotonen met een golflengte van ${l1} nm. Daarna zendt ze voor elk geabsorbeerd foton één foton uit met een golflengte van ${l2} nm.<br>Bereken hoeveel procent van de energie van het uv-foton het uitgezonden foton meeneemt.`, antw: p, dim: 'pct', sig: 3, eenheid: '%',
          valk: [[l2 / l1 * 100, 'Je hebt de verhouding omgedraaid: het uitgezonden foton heeft minder energie.']],
          uitleg: H.uitw([`λ<sub>uv</sub> = ${l1} nm`, `λ<sub>uit</sub> = ${l2} nm`], 'percentage', ['<i>E</i><sub>f</sub> = <i>hc</i>/λ: <i>E</i> is omgekeerd evenredig met λ', `<i>E</i><sub>uit</sub>/<i>E</i><sub>uv</sub> = λ<sub>uv</sub>/λ<sub>uit</sub> = ${l1}/${l2} = ${H.f(p / 100, 3)}`, `dat is ${H.f(p, 3)}%`]) }; } },
    { id: 'g-twee', titel: 'Eén foton wordt er twee (opgave 19)', steun: ['b-Ef'], gen(H) {
        const l0 = H.int(20, 28) * 10, l1 = H.int(34, 45) * 10, inv = 1 / l0 - 1 / l1, l2 = 1 / inv;
        if (l2 > 2000) return this.gen(H);
        return { tekst: `Een stof in zonnecrème absorbeert een uv-foton van ${l0} nm en zendt daarna twee fotonen uit. Het eerste foton heeft een golflengte van ${l1} nm.<br>Bereken de golflengte van het tweede foton.`, antw: l2 * 1e-9, dim: 'L', sig: 2, eenheid: 'nm',
          valk: [[(l1 - l0) * 1e-9, 'Je mag golflengtes niet aftrekken; energieën wel.']],
          uitleg: H.uitw([`λ<sub>uv</sub> = ${l0} nm, λ₁ = ${l1} nm`], 'λ₂', ['Behoud van energie: <i>E</i><sub>uv</sub> = <i>E</i>₁ + <i>E</i>₂', `<i>E</i><sub>uv</sub> = <i>hc</i>/λ = ${H.f(HP * C / (l0 * 1e-9), 4)} J; <i>E</i>₁ = ${H.f(HP * C / (l1 * 1e-9), 4)} J`, `<i>E</i>₂ = ${H.f(HP * C / (l2 * 1e-9), 4)} J`, `λ₂ = <i>hc</i>/<i>E</i>₂ = ${H.f(l2, 3)} nm`]) }; } },
    { id: 'g-buis', titel: 'Röntgenbuis: van elektron naar foton (opgave 22)', steun: ['b-Ef'], gen(H) {
        const v = H.n(3.0, 9.0, 2), Ek = 0.5 * ME * (v.v * 1e7) ** 2, lam = HP * C / Ek;
        return { tekst: `In een röntgenbuis botsen elektronen met een snelheid van ${v.t}·10⁷ m s⁻¹ op een metaal. Neem aan dat alle kinetische energie van één elektron wordt omgezet in één röntgenfoton.<br>Bereken de golflengte van dat foton. Zoek de massa van een elektron op in BiNaS tabel 7A.`, antw: lam, dim: 'L', sig: 2, eenheid: 'pm',
          valk: [[HP * C / (ME * (v.v * 1e7) ** 2), 'Vergeet de factor ½ in <i>E</i><sub>k</sub> = ½<i>mv</i>² niet.']],
          uitleg: H.uitw([`<i>v</i> = ${v.t}·10⁷ m s⁻¹`, '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg (BiNaS 7A)'], 'λ', [`<i>E</i><sub>k</sub> = ½<i>mv</i>² = ½ × 9,109·10⁻³¹ × (${v.t}·10⁷)² = ${H.f(Ek, 3)} J`, `<i>E</i><sub>f</sub> = <i>E</i><sub>k</sub> = <i>hc</i>/λ → λ = <i>hc</i>/<i>E</i><sub>f</sub> = ${H.f(lam, 3)} m`]) }; } },
    { id: 'g-paneel', titel: 'Fotonen op een zonnepaneel (opgave 20)', steun: ['b-P', 'b-N'], gen(H) {
        const I = H.n(90, 250, 2), A = H.kies([[1.65, 1.00], [1.70, 1.00], [1.75, 1.10]]), Ef = H.n(1.8, 2.4, 2), P = I.v * A[0] * A[1], N = P / (Ef.v * EV);
        return { tekst: `Op een zonnepaneel van ${H.f(A[0], 3)} m bij ${H.f(A[1], 3)} m valt zonlicht met een gemiddelde intensiteit van ${I.t} W m⁻². De gemiddelde fotonenergie is ${Ef.t} eV.<br>Bereken hoeveel fotonen er per seconde op het paneel vallen.`, antw: N, dim: '-', sig: 2,
          valk: [[I.v / (Ef.v * EV), 'Dat is per m². Vermenigvuldig met de oppervlakte van het paneel.']],
          uitleg: H.uitw([`<i>I</i> = ${I.t} W m⁻²`, `<i>A</i> = ${H.f(A[0], 3)} × ${H.f(A[1], 3)} = ${H.f(A[0] * A[1], 3)} m²`, `<i>E</i><sub>f</sub> = ${Ef.t} eV = ${H.f(Ef.v * EV, 3)} J`], 'aantal fotonen per seconde', [`<i>P</i> = <i>I</i>·<i>A</i> = ${H.f(P, 3)} W = ${H.f(P, 3)} J per seconde`, `aantal = ${H.f(P, 3)} / ${H.f(Ef.v * EV, 3)} = ${H.f(N, 3)} per seconde`]) }; } },
    { id: 'g-rend', titel: 'Rendement van een zonnepaneel (opgave 20h)', steun: ['b-P'], gen(H) {
        const I = H.n(90, 250, 2), A = H.n(1.5, 1.9, 2), Pe = I.v * A.v * H.r(0.12, 0.21), Pr = H.n(Pe, Pe, 2), eta = Pr.v / (I.v * A.v) * 100;
        return { tekst: `Op een zonnepaneel van ${A.t} m² valt zonlicht met een intensiteit van ${I.t} W m⁻². Het paneel levert een elektrisch vermogen van ${Pr.t} W.<br>Bereken het rendement van het paneel.`, antw: eta, dim: 'pct', sig: 2, eenheid: '%',
          uitleg: H.uitw([`<i>I</i> = ${I.t} W m⁻², <i>A</i> = ${A.t} m²`, `<i>P</i><sub>el</sub> = ${Pr.t} W`], 'η', [`<i>P</i><sub>in</sub> = <i>I</i>·<i>A</i> = ${H.f(I.v * A.v, 3)} W`, `η = <i>P</i><sub>el</sub>/<i>P</i><sub>in</sub> × 100% = ${Pr.t} / ${H.f(I.v * A.v, 3)} × 100% = ${H.f(eta, 3)}%`]) }; } }
  ]}
  ]
};
})();
