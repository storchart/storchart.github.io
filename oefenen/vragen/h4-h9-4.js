/* Individueel oefenen – HAVO · H9 Elektriciteit 2 · §9.4 Elektriciteit en de energietransitie
   Bron: Polaris natuurkunde havo 5, hoofdstuk 9 (blz. 116–117), tabel 9.17, opgaven 31–41.
   Energiedichtheden uit tabel 9.17 staan steeds in de vraag. Dimensie 'ed' = energiedichtheid (J kg⁻¹). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const STOF = [['steenkool', 26.6, '26,6'], ['droog hout', 19, '19'], ['dieselolie', 42.7, '42,7'], ['benzine', 44, '44']];

window.OEFENSETS['h4h9-4'] = {
  titel: '§9.4 Elektriciteit en de energietransitie',
  boek: 'Polaris havo 5, §9.4 (blz. 116–117)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Energietransitie, energiecongestie, energieopslag, energiedichtheid, accu, waterstof en kernenergie.',
    items: [
    { id: 't01', v: 'Wat is de energietransitie?', o: ['De overgang van fossiele brandstoffen naar duurzame energiebronnen', 'De overgang van wisselspanning naar gelijkspanning in het lichtnet', 'Het transport van energie via hoogspanningskabels naar de huizen', 'Het omzetten van elektrische energie in warmte'], a: 0, uitleg: 'Energietransitie: van fossiel naar duurzaam (wind, zon, water).' },
    { id: 't02', v: 'Waarom speelt elektriciteit een grote rol in de energietransitie?', o: ['Apparaten op aardgas of benzine worden vervangen door elektrische, en elektriciteit kan duurzaam worden opgewekt', 'Elektriciteit kan alleen uit kolen worden gemaakt', 'Elektrische apparaten hebben geen energieverlies, en daardoor is er in totaal veel minder energie nodig dan bij gas', 'Elektrische apparaten hebben bijna geen vermogen nodig, zodat er steeds minder centrales hoeven te draaien'], a: 0, uitleg: 'Bijv. inductiekookplaat i.p.v. gasfornuis, warmtepomp i.p.v. cv-ketel, elektrische auto i.p.v. benzineauto.' },
    { id: 't03', v: 'Wat is energiecongestie?', o: ['Het elektriciteitsnet kan de vraag of het aanbod van elektrische energie niet aan', 'Er zijn te weinig fossiele brandstoffen om alle elektriciteitscentrales te laten draaien', 'In een hoogspanningskabel ontstaat kortsluiting doordat er te veel stroom doorheen loopt', 'Het opslaan van energie in een accu'], a: 0, uitleg: 'Het net is er nog niet op berekend om zoveel elektrische energie te transporteren.' },
    { id: 't04', v: 'Waarom is opslag van energie nodig bij zonne- en windenergie?', o: ['Het aanbod hangt af van het weer, het seizoen en de tijd van de dag', 'De opgewekte energie is te duur om die meteen te kunnen gebruiken', 'Zonnepanelen en windmolens leveren een spanning die te laag is', 'Windmolens werken alleen ’s nachts'], a: 0, uitleg: 'Op een windstille winternacht wordt weinig opgewekt, terwijl er juist veel nodig is.' },
    { id: 't05', v: 'Wat is een energiedrager?', o: ['Iets waarin je energie kunt opslaan en vervoeren, zoals een accu, water of waterstof', 'Een kabel of mast waardoor energie van de centrale naar de huizen wordt vervoerd', 'Een apparaat dat energie omzet in een andere soort, zoals een motor of een lamp', 'Een zekering'], a: 0, uitleg: 'Energiedragers: accu’s en batterijen (chemisch), water (zwaarte-energie), waterstof (chemisch).' },
    { id: 't06', v: 'Wat is energiedichtheid?', o: ['De energie per massa- of volume-eenheid van een stof', 'De energie die een stof per seconde kan afgeven', 'De massa per volume-eenheid van een brandstof', 'De energie per ampère'], a: 0, fb: [null, 'Dat is vermogen.', 'Dat is gewone dichtheid.', 'Nee.'], uitleg: 'Energiedichtheid in bijv. MJ kg⁻¹ of MJ m⁻³. Hoe hoger, hoe minder stof je nodig hebt.' },
    { id: 't07', v: 'Welke energiebron heeft in tabel 9.17 de grootste energiedichtheid?', o: ['Kernfusie van deuterium/tritium', 'Kernsplijting van uranium-235', 'Verbranding van benzine', 'Steenkool'], a: 0, uitleg: 'Kernfusie: 58·10⁷ MJ kg⁻¹; kernsplijting: 80·10⁶ MJ kg⁻¹; benzine: 44 MJ kg⁻¹.' },
    { id: 't08', v: 'Hoe groot is de actieradius van huidige elektrische auto’s ongeveer?', o: ['400 à 500 km', '40 à 50 km', '4000 à 5000 km', '100 km'], a: 0, uitleg: 'Ongeveer 400 à 500 km op een volle accu.' },
    { id: 't09', v: 'Hoe kun je een overschot aan elektrische energie opslaan in waterstof?', o: ['Door elektrolyse van water', 'Door waterstof te verbranden', 'Met een brandstofcel', 'Met een transformator'], a: 0, fb: [null, 'Dan komt er juist energie vrij.', 'Een brandstofcel maakt van waterstof weer elektrische energie.', 'Nee.'], uitleg: 'Elektrolyse: water → waterstof + zuurstof. Later levert een brandstofcel weer elektrische energie.' },
    { id: 't10', v: 'Wat is een voordeel van waterstof ten opzichte van een accu in een auto?', o: ['Een grotere energiedichtheid, dus een grotere actieradius en sneller tanken', 'De auto gebruikt waterstof als brandstof, dus is er geen elektromotor nodig', 'Een waterstofauto heeft geen elektromotor nodig', 'Waterstof levert direct wisselspanning, zodat er geen omvormer nodig is'], a: 0, fb: [null, 'Nee.', 'Een waterstofauto heeft ook een elektromotor.', 'Nee.'], uitleg: 'Ook scheelt het kostbare grondstoffen voor accu’s.' },
    { id: 't11', v: 'Wat is een voordeel van waterstof voor het verwarmen van huizen?', o: ['Het bestaande gasnetwerk kan gebruikt worden', 'Waterstof brandt niet en is dus veel veiliger', 'Je hebt dan in huis geen cv-ketel meer nodig', 'Het is goedkoper dan zonne-energie'], a: 0, uitleg: 'Het grote voordeel is dat het bestaande gasnetwerk gebruikt kan worden.' },
    { id: 't12', v: 'Wat is een nadeel van kernsplijting?', o: ['Er ontstaat sterk radioactief afval dat heel lang veilig opgeslagen moet worden', 'Bij het splijten van uraniumkernen komt net zoveel CO₂ vrij als bij steenkool', 'De energiedichtheid is klein, dus er is elk jaar heel veel uranium nodig', 'Het werkt alleen als de zon schijnt'], a: 0, fb: [null, 'Bij kernsplijting komt juist geen CO₂ vrij.', 'Die is juist enorm.', 'Nee.'], uitleg: 'Kernsplijting: geen CO₂, wel langlevend radioactief afval.' },
    { id: 't13', v: 'Wat gebeurt er bij kernfusie?', o: ['Waterstofkernen smelten samen tot bijvoorbeeld helium', 'Uraniumkernen splijten in twee kleinere kernen', 'Waterstof reageert met zuurstof, waarbij water ontstaat', 'Helium valt uiteen in waterstof'], a: 0, fb: [null, 'Dat is kernsplijting.', 'Dat is een brandstofcel.', 'Nee.'], uitleg: 'Bij fusie komt zeer veel energie vrij en ontstaat veel minder schadelijk afval.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Energiedichtheid gebruiken, MJ en kWh omrekenen, energie in een accu.',
    templates: [
    { id: 'b-E', titel: 'Energie uit massa en energiedichtheid', gen(H) {
        const s = H.kies(STOF), m = H.n(2.0, 80, 2); const E = m.v * s[1] * 1e6;
        return { tekst: `De energiedichtheid van ${s[0]} is ${s[2]} MJ kg⁻¹ (tabel 9.17).<br>Bereken hoeveel energie er in ${m.t} kg ${s[0]} zit.`, antw: E, dim: 'E', sig: 2, eenheid: H.kies(['MJ', 'GJ', 'J']),
          valk: [[s[1] / m.v * 1e6, 'Je deelde. Energie = massa × energiedichtheid.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `energiedichtheid = ${s[2]} MJ kg⁻¹`], '<i>E</i>', [`<i>E</i> = ${m.t} × ${s[2]} = ${H.f(E / 1e6, 3)} MJ`]) }; } },
    { id: 'b-m', titel: 'Benodigde massa brandstof', gen(H) {
        const s = H.kies(STOF), E = H.n(100, 900, 2); const m = E.v / s[1];
        return { tekst: `Je hebt ${E.t} MJ aan energie nodig. De energiedichtheid van ${s[0]} is ${s[2]} MJ kg⁻¹.<br>Bereken hoeveel kg ${s[0]} je nodig hebt.`, antw: m, dim: 'm', sig: 2, eenheid: 'kg',
          valk: [[E.v * s[1], 'Je vermenigvuldigde. Massa = energie gedeeld door energiedichtheid.']],
          uitleg: H.uitw([`<i>E</i> = ${E.t} MJ`, `energiedichtheid = ${s[2]} MJ kg⁻¹`], '<i>m</i>', [`<i>m</i> = ${E.t} / ${s[2]} = ${H.f(m, 3)} kg`]) }; } },
    { id: 'b-MJkWh', titel: 'MJ en kWh omrekenen', gen(H) {
        if (H.kies([0, 1])) { const E = H.n(5, 200, 2);
          return { tekst: `Hoeveel kWh is ${E.t} MJ?`, antw: E.v * 1e6, dim: 'E', sig: 2, eenheid: 'kWh', valk: [[E.v * 3.6 * 3.6e6, 'Delen door 3,6, niet vermenigvuldigen: 1 kWh = 3,6 MJ.']],
            uitleg: H.uitw([`<i>E</i> = ${E.t} MJ`, '1 kWh = 3,6·10⁶ J = 3,6 MJ'], '<i>E</i> in kWh', [`<i>E</i> = ${E.t} / 3,6 = ${H.f(E.v / 3.6, 3)} kWh`]) }; }
        const E = H.n(2, 90, 2);
        return { tekst: `Hoeveel MJ is ${E.t} kWh?`, antw: E.v * 3.6e6, dim: 'E', sig: 2, eenheid: 'MJ', valk: [[E.v / 3.6 * 1e6, 'Vermenigvuldigen met 3,6, niet delen: 1 kWh = 3,6 MJ.']],
          uitleg: H.uitw([`<i>E</i> = ${E.t} kWh`, '1 kWh = 3,6 MJ'], '<i>E</i> in MJ', [`<i>E</i> = ${E.t} × 3,6 = ${H.f(E.v * 3.6, 3)} MJ`]) }; } },
    { id: 'b-Wh', titel: 'Energie in een accu: U × Ah (opgave 32a)', gen(H) {
        const U = H.kies([12, 24, 36, 48]), C = H.kies([8.0, 10, 12, 14, 17]); const E = U * C * 3600;
        return { tekst: `Een accu van een elektrische fiets heeft een spanning van ${U} V en een capaciteit van ${H.f(C, 2)} Ah.<br>Bereken hoeveel energie er in de volle accu zit.`, antw: E, dim: 'E', sig: 2, eenheid: H.kies(['Wh', 'kJ']),
          uitleg: H.uitw([`<i>U</i> = ${U} V`, `<i>C</i> = ${H.f(C, 2)} Ah`], '<i>E</i>', [`<i>E</i> = <i>U</i> · <i>C</i> = ${U} × ${H.f(C, 2)} = ${H.f(U * C, 3)} Wh`, `(= ${U} V × ${H.f(C, 2)} A × 3600 s = ${H.f(E, 3)} J)`, '<span class="let">V × Ah = Wh, want <i>P</i> = <i>UI</i> en <i>E</i> = <i>Pt</i>.</span>']) }; } },
    { id: 'b-ed', titel: 'Energiedichtheid berekenen', gen(H) {
        const E = H.n(0.30, 2.0, 2), m = H.n(2.0, 6.0, 2); const ed = E.v * 3.6 / m.v;
        return { tekst: `Een accu met een massa van ${m.t} kg bevat ${E.t} kWh aan energie.<br>Bereken de energiedichtheid van de accu in MJ kg⁻¹.`, antw: ed * 1e6, dim: 'ed', sig: 2, eenheid: 'MJ kg⁻¹',
          valk: [[E.v / m.v * 1e6, 'Reken eerst kWh om naar MJ (× 3,6).']],
          uitleg: H.uitw([`<i>E</i> = ${E.t} kWh = ${H.f(E.v * 3.6, 3)} MJ`, `<i>m</i> = ${m.t} kg`], 'energiedichtheid', [`${H.f(E.v * 3.6, 3)} / ${m.t} = ${H.f(ed, 3)} MJ kg⁻¹`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Opslag, energiedichtheid, waterstof, kernenergie en de problemen van de energietransitie.',
    items: [
    { id: 'u01', type: 'twee', v: 'Op een zonnige middag leveren alle zonnepanelen in een wijk tegelijk veel energie terug aan het net.<br><b>Welk probleem kan dan ontstaan?</b>', o1: ['Energiecongestie', 'Overbelasting van een groep in huis', 'Kortsluiting'], a1: 0,
      o2: ['Het net is niet gemaakt om zoveel energie tegelijk te transporteren', 'De zekering in elke meterkast slaat door, zodat niemand stroom heeft', 'Fase en nul raken elkaar', 'Zonnepanelen leveren samen een te lage spanning voor het hele net'], a2: 0,
      fb1: [null, 'Dat gaat over één groep in huis.', 'Nee.'], fb2: [null, 'Het probleem zit in het net buiten het huis.', 'Nee.', 'Nee.'], uitleg: 'Energiecongestie: het net kan het aanbod (of de vraag) niet aan.' },
    { id: 'u02', type: 'twee', v: 'Een huis met zonnepanelen krijgt een thuisaccu.<br><b>Wat is het voordeel?</b>', o1: ['Je kunt de overdag opgewekte energie ’s avonds gebruiken', 'De zonnepanelen leveren overdag ook meer vermogen', 'Je hebt nooit meer een aansluiting op het net nodig'], a1: 0,
      o2: ['Het overschot wordt opgeslagen in plaats van teruggeleverd', 'Een accu verhoogt het rendement van de zonnepanelen op het dak', 'Een accu maakt wisselspanning', 'Een accu levert zelf energie, ook als hij niet is opgeladen'], a2: 0,
      fb1: [null, 'Het vermogen van de panelen verandert niet.', 'In de winter heb je het net nog nodig.'], fb2: [null, 'Nee.', 'Daar is een omvormer voor.', 'Hij slaat alleen op wat erin gaat.'], uitleg: 'Opgave 34: zo gebruik je meer van je eigen opgewekte energie.' },
    { id: 'u03', type: 'twee', v: 'Een energiecentrale op uranium heeft per jaar veel minder brandstof nodig dan een kolencentrale met hetzelfde vermogen.<br><b>Waardoor komt dat?</b>', o1: ['De energiedichtheid van uranium is veel groter', 'Uranium brandt langzamer', 'Een kerncentrale heeft een rendement van 100 %'], a1: 0,
      o2: ['Per kg komt er bij kernsplijting miljoenen keren zoveel energie vrij', 'Uranium is veel zwaarder dan steenkool, dus er past meer in één kg', 'Bij kernsplijting gaat er geen energie als warmte verloren', 'Een kerncentrale heeft geen generator'], a2: 0,
      fb1: [null, 'Uranium brandt niet.', 'Ook een kerncentrale heeft verliezen.'], fb2: [null, 'Het gaat om energie per kg.', 'Juist wel: die maakt stoom.', 'Die heeft hij wel.'], uitleg: 'Tabel 9.17: 80·10⁶ MJ kg⁻¹ tegen 26,6 MJ kg⁻¹, ongeveer 3·10⁶ keer zoveel.' },
    { id: 'u04', type: 'twee', v: 'Elektrische fietsen worden steeds populairder.<br><b>Helpt het de energietransitie als iemand een gewone fiets inruilt voor een e-bike?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Er wordt dan juist extra elektrische energie gebruikt', 'De accu van een e-bike levert energie terug aan het net', 'Een e-bike heeft geen accu', 'Een gewone fiets heeft een lager rendement dan een e-bike'], a2: 0,
      fb1: [null, 'Wat vervangt de e-bike hier?'], fb2: [null, 'Nee.', 'Die heeft hij wel.', 'Nee.'], uitleg: 'Opgave 32e: alleen als de e-bike een auto vervangt, scheelt het fossiele brandstof.' },
    { id: 'u05', type: 'twee', v: 'Een pompcentrale pompt water omhoog als er veel windenergie is en laat het weer naar beneden stromen als er energie nodig is.<br><b>Welke energievorm wordt opgeslagen?</b>', o1: ['Zwaarte-energie', 'Chemische energie', 'Kinetische energie'], a1: 0,
      o2: ['Het water komt hoger te liggen', 'Het water wordt warmer', 'Het water reageert tot waterstof', 'Het water stroomt sneller'], a2: 0,
      fb1: [null, 'Er vindt geen reactie plaats.', 'Het water ligt stil in het bovenmeer.'], fb2: [null, 'Nee.', 'Nee.', 'Nee.'], uitleg: 'Opgave 40b: energie opgeslagen als zwaarte-energie van water.' },
    { id: 'u06', type: 'twee', v: 'Een waterstofauto en een elektrische auto hebben allebei een elektromotor.<br><b>Wat is het verschil in hoe de energie wordt meegenomen?</b>', o1: ['Waterstof in een tank; een brandstofcel maakt er elektrische energie van', 'Waterstof in een tank; dat wordt in de elektromotor verbrand', 'Een accu in de waterstofauto; de elektrische auto heeft een brandstofcel'], a1: 0,
      o2: ['In de elektrische auto zit de energie in accu’s', 'Beide hebben een tank met waterstof', 'De waterstofauto heeft geen elektromotor', 'In de accu zit waterstof'], a2: 0,
      fb1: [null, 'Hij heeft een elektromotor, geen verbrandingsmotor.', 'Nee.'], fb2: [null, 'Nee.', 'Die heeft hij wel.', 'Nee.'], uitleg: 'Waterstofauto: tank + brandstofcel → elektromotor. Elektrische auto: accu → elektromotor.' },
    { id: 'u07', v: 'Waarom staat kernsplijting ter discussie, terwijl er geen CO₂ vrijkomt?', o: ['Er ontstaat sterk radioactief afval dat heel lang veilig opgeslagen moet worden', 'Er komt bij het splijten veel fijnstof vrij, dat zich over een groot gebied verspreidt', 'De energiedichtheid van uranium is te klein om er een hele stad mee te voorzien', 'Een kerncentrale werkt alleen als het waait'], a: 0, uitleg: 'Kernsplijting wordt gezien als noodoplossing tijdens de energietransitie.' },
    { id: 'u08', v: 'Waarom is waterstof voor auto’s een goede oplossing voor kostbare grondstoffen?', o: ['Er zijn minder grote accu’s nodig, die zeldzame grondstoffen bevatten', 'Waterstof bevat zelf zeldzame metalen, die je kunt terugwinnen', 'Een brandstofcel is gemaakt van steenkool in plaats van metaal', 'Waterstof is een fossiele brandstof'], a: 0, uitleg: 'Het maken van accu’s vraagt kostbare grondstoffen; waterstof scheelt dat.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'E-bike-accu, zonnepanelen per jaar, brandstof voor een centrale, uranium en steenkool, waterstofauto.',
    templates: [
    { id: 'g-ebike', titel: 'Energiedichtheid van een e-bike-accu (opgave 32)', steun: ['b-Wh', 'b-ed'], gen(H) {
        const U = H.kies([24, 36, 48]), C = H.kies([10, 12, 14]), m = H.n(2.5, 4.0, 2); const E = U * C * 3600, ed = E / m.v;
        return { tekst: `De accu van een elektrische fiets heeft een spanning van ${U} V, een capaciteit van ${C} Ah en een massa van ${m.t} kg.<br>Bereken de energiedichtheid van de accu in MJ kg⁻¹.`, antw: ed, dim: 'ed', sig: 2, eenheid: 'MJ kg⁻¹',
          valk: [[U * C / m.v * 1e6, 'Reken Wh om naar MJ: 1 Wh = 3600 J.']],
          uitleg: H.uitw([`<i>U</i> = ${U} V, <i>C</i> = ${C} Ah`, `<i>m</i> = ${m.t} kg`], 'energiedichtheid', [`<i>E</i> = ${U} × ${C} = ${U * C} Wh = ${U * C} × 3600 = ${H.f(E, 3)} J = ${H.f(E / 1e6, 3)} MJ`, `energiedichtheid = ${H.f(E / 1e6, 3)} / ${m.t} = ${H.f(ed / 1e6, 3)} MJ kg⁻¹`]) }; } },
    { id: 'g-rit', titel: 'Hoe lang kun je fietsen? (opgave 32c)', steun: ['b-Wh'], gen(H) {
        const U = H.kies([36, 48]), C = H.kies([10, 12, 14]), P = H.kies([50, 60, 75, 80]); const t = U * C / P;
        return { tekst: `Een e-bike-accu van ${U} V heeft een capaciteit van ${C} Ah. De motor levert gemiddeld ${P} W.<br>Bereken hoe lang je met een volle accu kunt fietsen.`, antw: t * 3600, dim: 't', sig: 2, eenheid: 'h',
          valk: [[C / P * 3600, 'Bereken eerst de energie in Wh: <i>U</i> × <i>C</i>.']],
          uitleg: H.uitw([`<i>U</i> = ${U} V, <i>C</i> = ${C} Ah`, `<i>P</i> = ${P} W`], '<i>t</i>', [`<i>E</i> = ${U} × ${C} = ${U * C} Wh`, `<i>t</i> = <i>E</i>/<i>P</i> = ${U * C} / ${P} = ${H.f(t, 3)} h`]) }; } },
    { id: 'g-panelen', titel: 'Opbrengst van zonnepanelen per jaar (opgave 35)', steun: ['b-E'], gen(H) {
        const n = H.kies([6, 8, 10, 12]), A = H.kies([1.6, 1.7, 1.8]), eta = H.kies([0.18, 0.20, 0.22]), Ez = 1000; const Ein = n * A * Ez, En = eta * Ein;
        return { tekst: `Op een dak liggen ${n} zonnepanelen van elk ${H.f(A, 2)} m². Per jaar valt er in Nederland ${Ez} kWh aan zonne-energie op elke m². Het rendement van de panelen is ${H.f(eta * 100, 2)} %.<br>Bereken hoeveel elektrische energie de panelen per jaar opwekken.`, antw: En * 3.6e6, dim: 'E', sig: 2, eenheid: 'kWh',
          valk: [[Ein * 3.6e6, 'Je vergat het rendement: de panelen zetten maar ' + H.f(eta * 100, 2) + ' % om.'], [eta * A * Ez * 3.6e6, 'Dat is de opbrengst van één paneel.']],
          uitleg: H.uitw([`${n} panelen × ${H.f(A, 2)} m²`, `${Ez} kWh per m², η = ${H.f(eta * 100, 2)} %`], '<i>E</i><sub>nuttig</sub>', [`<i>A</i> = ${n} × ${H.f(A, 2)} = ${H.f(n * A, 3)} m²`, `<i>E</i><sub>in</sub> = ${H.f(n * A, 3)} × ${Ez} = ${H.f(Ein, 4)} kWh`, `<i>E</i><sub>nuttig</sub> = η · <i>E</i><sub>in</sub> = ${H.f(eta, 2)} × ${H.f(Ein, 4)} = ${H.f(En, 3)} kWh`]) }; } },
    { id: 'g-kolen', titel: 'Steenkool per seconde voor een centrale', steun: ['b-m'], gen(H) {
        const P = H.kies([400, 600, 800, 1000]), eta = H.kies([0.35, 0.40, 0.45]); const Pin = P / eta, m = Pin / 26.6;
        return { tekst: `Een kolencentrale levert een elektrisch vermogen van ${P} MW met een rendement van ${H.f(eta * 100, 2)} %. De energiedichtheid van steenkool is 26,6 MJ kg⁻¹.<br>Bereken hoeveel kg steenkool er per seconde verbrand wordt.`, antw: m, dim: 'm', sig: 2, eenheid: 'kg',
          valk: [[P / 26.6, 'Je vergat het rendement: de centrale heeft meer energie uit de kolen nodig dan ze aan elektrische energie levert.'], [P * eta / 26.6, 'Delen door het rendement, niet vermenigvuldigen: <i>P</i><sub>in</sub> is groter dan <i>P</i><sub>nuttig</sub>.']],
          uitleg: H.uitw([`<i>P</i><sub>nuttig</sub> = ${P} MW, η = ${H.f(eta * 100, 2)} %`, 'energiedichtheid = 26,6 MJ kg⁻¹'], '<i>m</i> per seconde', [`<i>P</i><sub>in</sub> = <i>P</i><sub>nuttig</sub>/η = ${P} / ${H.f(eta, 2)} = ${H.f(Pin, 3)} MW → elke seconde ${H.f(Pin, 3)} MJ`, `<i>m</i> = ${H.f(Pin, 3)} / 26,6 = ${H.f(m, 3)} kg per seconde`]) }; } },
    { id: 'g-uranium', titel: 'Uranium in plaats van steenkool (opgave 36)', steun: ['b-m'], gen(H) {
        const mk = H.kies([1000, 5000, 10000, 50000]); const E = mk * 26.6, mu = E / 80e6;
        return { tekst: `In een centrale wordt ${mk} kg steenkool verbrand (26,6 MJ kg⁻¹). Bij kernsplijting van uranium komt 80·10⁶ MJ kg⁻¹ vrij.<br>Bereken hoeveel uranium dezelfde energie levert.`, antw: mu, dim: 'm', sig: 2, eenheid: H.kies(['g', 'kg']),
          uitleg: H.uitw([`<i>m</i><sub>kolen</sub> = ${mk} kg, 26,6 MJ kg⁻¹`, 'uranium: 80·10⁶ MJ kg⁻¹'], '<i>m</i><sub>uranium</sub>', [`<i>E</i> = ${mk} × 26,6 = ${H.f(E, 3)} MJ`, `<i>m</i> = ${H.f(E, 3)} / 80·10⁶ = ${H.f(mu, 3)} kg`]) }; } },
    { id: 'g-waterstof', titel: 'Rendement van een waterstofauto (opgave 38)', steun: ['b-E'], gen(H) {
        const mH = H.n(4.0, 6.5, 2), s = H.kies([500, 550, 600, 650]), Ekm = H.n(0.55, 0.75, 2); const Ein = mH.v * 120e6, En = Ekm.v * 1e6 * s, e = En / Ein; if (e > 0.75 || e < 0.35) return this.gen(H);
        return { tekst: `Een waterstofauto rijdt ${s} km op een volle tank met ${mH.t} kg waterstof. De energiedichtheid van waterstof is 120 MJ kg⁻¹. Voor de aandrijving is gemiddeld ${Ekm.t} MJ per km nodig.<br>Bereken het rendement van de auto.`, antw: e * 100, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[Ein / En * 100, 'Rendement = nuttig gedeeld door wat erin gaat: de waterstof staat onder de streep.']],
          uitleg: H.uitw([`<i>m</i> = ${mH.t} kg, 120 MJ kg⁻¹`, `${s} km, ${Ekm.t} MJ per km`], 'η', [`<i>E</i><sub>in</sub> = ${mH.t} × 120 = ${H.f(Ein / 1e6, 3)} MJ`, `<i>E</i><sub>nuttig</sub> = ${s} × ${Ekm.t} = ${H.f(En / 1e6, 3)} MJ`, `η = ${H.f(En / 1e6, 3)} / ${H.f(Ein / 1e6, 3)} × 100 % = ${H.f(e * 100, 3)} %`]) }; } },
    { id: 'g-pomp', titel: 'Rendement van een pompcentrale (opgave 40)', steun: ['b-MJkWh'], gen(H) {
        const Ein = H.kies([1.5, 2.0, 2.5, 3.0]), eta = H.kies([0.70, 0.75, 0.80]), t = H.kies([4, 5, 6, 8]); const Pr = H.n(Ein * eta * 1e3 / t, Ein * eta * 1e3 / t, 2), P = Pr.v, eta2 = P * t / (Ein * 1e3);
        return { tekst: `Met windenergie pompt een pompcentrale water omhoog; dat kost ${H.f(Ein, 2)} GWh. Later stroomt het water in ${t} uur terug en levert de centrale een vermogen van ${H.f(P, 2)} MW.<br>Bereken het rendement van de opslag.`, antw: eta2 * 100, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[P / Ein / 1e3 * 100, 'Bereken eerst de geleverde energie: <i>E</i> = <i>Pt</i>.']],
          uitleg: H.uitw([`<i>E</i><sub>in</sub> = ${H.f(Ein, 2)} GWh = ${H.f(Ein * 1000, 3)} MWh`, `<i>P</i> = ${H.f(P, 2)} MW, <i>t</i> = ${t} h`], 'η', [`<i>E</i><sub>nuttig</sub> = <i>Pt</i> = ${H.f(P, 2)} × ${t} = ${H.f(P * t, 3)} MWh`, `η = ${H.f(P * t, 3)} / ${H.f(Ein * 1000, 3)} × 100 % = ${H.f(P * t / Ein / 10, 3)} %`]) }; } }
  ]}
  ]
};
})();
