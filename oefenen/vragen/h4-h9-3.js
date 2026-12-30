/* Individueel oefenen – HAVO · H9 Elektriciteit 2 · §9.3 Opwekken en transport van elektriciteit
   Bron: Polaris natuurkunde havo 5, hoofdstuk 9 (blz. 110–111), opgaven 22–30.
   De theorie heeft geen formules; het rekenwerk (rendement, R = ρl/A, verlies in een kabel) komt uit de opgaven
   en eerdere hoofdstukken (gekozen met Sjoerd, 8 dec 2026). Constanten staan in de vraag. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {

window.OEFENSETS['h4h9-3'] = {
  titel: '§9.3 Opwekken en transport van elektriciteit',
  boek: 'Polaris havo 5, §9.3 (blz. 110–111)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Batterij, accu, brandstofcel, zonnecel, energiecentrales en het transport van elektriciteit.',
    items: [
    { id: 't01', v: 'Welke energie is opgeslagen in een batterij of accu?', o: ['Chemische energie', 'Elektrische energie', 'Stralingsenergie', 'Kinetische energie'], a: 0, uitleg: 'In een batterij en accu is chemische energie opgeslagen; een chemische reactie levert de spanning.' },
    { id: 't02', v: 'Wat gebeurt er aan de minpool van een batterij?', o: ['Door een chemische reactie worden elektronen vrijgemaakt', 'Door een chemische reactie worden elektronen opgenomen', 'Er ontstaat waterstof', 'Er wordt licht omgezet in elektrische energie'], a: 0, fb: [null, 'Dat gebeurt aan de pluspool.', 'Nee.', 'Dat is een zonnecel.'], uitleg: 'Minpool: elektronen vrijgemaakt. Pluspool: elektronen opgenomen. Daardoor ontstaat een spanning.' },
    { id: 't03', v: 'Wat is de spanning van een gewone batterij?', o: ['1,5 V', '12 V', '0,5 V', '230 V'], a: 0, fb: [null, 'Dat is een autoaccu.', 'Dat is een brandstofcel of zonnecel.', 'Dat is het lichtnet.'], uitleg: 'Gewone batterij: 1,5 V.' },
    { id: 't04', v: 'Hoe komt een autoaccu aan 12 V?', o: ['Zes cellen van ongeveer 2 V in serie', 'Acht cellen van ongeveer 1,5 V parallel', 'Twee cellen van ongeveer 6 V parallel', 'Eén cel van 12 V'], a: 0, fb: [null, 'Parallel tellen spanningen niet op.', 'Parallel tellen spanningen niet op.', 'Nee.'], uitleg: '6 × 2 V in serie = 12 V.' },
    { id: 't05', v: 'Wat is het verschil tussen een accu en een gewone batterij?', o: ['In een accu zijn de chemische processen omkeerbaar: hij kan weer opgeladen worden', 'In een batterij zit chemische energie; in een accu zit alleen opgeslagen lading', 'Een accu levert wisselspanning', 'In een batterij zijn de chemische processen omkeerbaar, in een accu juist niet'], a: 0, uitleg: 'Accu: omkeerbare reacties, dus oplaadbaar.' },
    { id: 't06', v: 'Wat reageert er in een brandstofcel (waterstofcel)?', o: ['Waterstof met zuurstof tot water', 'Waterstof met koolstof tot methaan', 'Zuurstof met koolstof tot CO₂', 'Water tot waterstof en zuurstof'], a: 0, fb: [null, 'Nee.', 'Dat is verbranding van fossiele brandstof.', 'Dat is elektrolyse: het omgekeerde.'], uitleg: 'Brandstofcel: H₂ + O₂ → H₂O, en daarbij ontstaat elektrische energie.' },
    { id: 't07', v: 'Wat gebeurt er aan de negatieve elektrode van een brandstofcel?', o: ['Waterstof wordt gesplitst in H⁺-ionen en elektronen', 'Zuurstof reageert met H⁺-ionen en elektronen tot water', 'Water wordt gesplitst in waterstof en zuurstof', 'Elektronen worden opgenomen'], a: 0, uitleg: 'Elektronen gaan via de draad (en de motor) naar de positieve elektrode; H⁺-ionen gaan door het membraan.' },
    { id: 't08', v: 'Welke spanning levert één brandstofcel ongeveer?', o: ['0,5 V', '1,5 V', '12 V', '230 V'], a: 0, uitleg: 'Ongeveer 0,5 V; daarom worden veel cellen in serie geschakeld.' },
    { id: 't09', v: 'Welke energieomzetting vindt plaats in een zonnecel?', o: ['Stralingsenergie → elektrische energie', 'Chemische energie → elektrische energie', 'Warmte → elektrische energie', 'Kinetische energie → elektrische energie'], a: 0, uitleg: 'Een zonnecel zet zonlicht (stralingsenergie) rechtstreeks om in elektrische energie.' },
    { id: 't10', v: 'Waarom zijn in een zonnepaneel veel zonnecellen in serie geschakeld?', o: ['Eén zonnecel levert maar ongeveer 0,5 V', 'Zo wordt de stroom kleiner', 'Dan heb je geen omvormer nodig', 'Zonnecellen werken alleen in serie'], a: 0, uitleg: 'In serie tellen de spanningen op. Panelen worden vaak gemengd geschakeld voor een geschikte spanning én stroom.' },
    { id: 't11', v: 'Wat drijft in een kolencentrale de generator aan?', o: ['De druk van de stoom', 'De rook van de kolen', 'Het koelwater', 'De transformator'], a: 0, uitleg: 'Kolen verbranden → water wordt stoom → stoom drijft de turbine en generator aan.' },
    { id: 't12', v: 'Welke energieomzetting vindt plaats in een generator?', o: ['Bewegingsenergie → elektrische energie', 'Elektrische energie → bewegingsenergie', 'Chemische energie → warmte', 'Stralingsenergie → elektrische energie'], a: 0, fb: [null, 'Dat is een elektromotor.', 'Dat is de verbranding in de oven.', 'Dat is een zonnecel.'], uitleg: 'Generator: beweging → elektrische energie.' },
    { id: 't13', v: 'Waar komt de energie vandaan in een kerncentrale?', o: ['Uit het splijten van uranium- of thoriumkernen', 'Uit het verbranden van uranium met zuurstof', 'Uit het samensmelten van waterstofkernen', 'Uit stromend water'], a: 0, fb: [null, 'Uranium verbrandt niet.', 'Kernfusie gebeurt in de zon en in een proefreactor.', 'Dat is een waterkrachtcentrale.'], uitleg: 'Kerncentrale: kernsplijting.' },
    { id: 't14', v: 'Tot welke spanning wordt de spanning van de generator omgezet voor transport over grote afstand?', o: ['380 kV', '230 V', '10 kV', '12 V'], a: 0, uitleg: 'Een transformator maakt er 380 kV hoogspanning van.' },
    { id: 't15', v: 'Waarom wordt elektriciteit met hoogspanning getransporteerd?', o: ['Bij een hoge spanning is de stroomsterkte klein, dus er gaat minder energie als warmte verloren', 'Bij een hoge spanning is de stroomsterkte ook groot, dus er komt meer energie bij de huizen aan', 'Hoogspanning is veiliger', 'Bij een hoge spanning wordt de weerstand van de kabels kleiner, dus er gaat minder verloren'], a: 0, fb: [null, 'Bij hetzelfde vermogen is de stroom juist kleiner.', 'Nee.', 'Ook die kabels hebben weerstand.'], uitleg: '<i>P</i> = <i>UI</i>: bij een hoge <i>U</i> hoort voor hetzelfde vermogen een kleine <i>I</i>, dus minder warmteverlies.' },
    { id: 't16', v: 'Waarom werkt het elektriciteitsnet met wisselspanning?', o: ['Een transformator werkt alleen met wisselspanning', 'Wisselspanning is altijd hoger dan gelijkspanning', 'Gelijkspanning kan niet door een kabel', 'Wisselspanning geeft in de kabels geen warmteverlies'], a: 0, uitleg: 'Een transformator werkt alleen met wisselspanning.' },
    { id: 't17', v: 'Waarvoor gebruik je een adapter bij een laptop?', o: ['Om de netspanning om te zetten naar een lagere spanning', 'Om de netspanning om te zetten naar een hogere spanning', 'Om van gelijkspanning uit het net wisselspanning te maken', 'Om de laptop te aarden'], a: 0, uitleg: 'Een adapter is een kleine transformator (met gelijkrichter) die 230 V omzet naar bijvoorbeeld 19 V.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Rendement, nuttig vermogen, stroom uit vermogen en spanning, weerstand van een kabel.',
    templates: [
    { id: 'b-eta', titel: 'Rendement berekenen', gen(H) {
        const Pin = H.kies([200, 250, 400, 500, 800, 1000]), eta = H.kies([0.15, 0.18, 0.20, 0.35, 0.40, 0.60, 0.85, 0.90]); const Pn = Pin * eta;
        return { tekst: `Een apparaat neemt ${Pin} W aan elektrisch vermogen op en levert ${H.f(Pn, 2)} W aan nuttig vermogen.<br>Bereken het rendement in procent.`, antw: eta * 100, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[Pin / Pn * 100, 'Je deelde andersom. Rendement = nuttig gedeeld door opgenomen.']],
          uitleg: H.uitw([`<i>P</i><sub>in</sub> = ${Pin} W`, `<i>P</i><sub>nuttig</sub> = ${H.f(Pn, 2)} W`], 'η', [`η = <i>P</i><sub>nuttig</sub>/<i>P</i><sub>in</sub> × 100 % = ${H.f(Pn, 2)} / ${Pin} × 100 % = ${H.f(eta * 100, 2)} %`]) }; } },
    { id: 'b-Pnut', titel: 'Nuttig vermogen uit het rendement', gen(H) {
        const Pin = H.kies([10, 20, 50, 100, 400, 1500]), eta = H.kies([0.20, 0.35, 0.40, 0.55, 0.60, 0.85]); const Pn = Pin * eta;
        return { tekst: `Een generator krijgt ${Pin} kW aan bewegingsenergie per seconde. Het rendement is ${H.f(eta * 100, 2)} %.<br>Bereken het elektrisch vermogen dat de generator levert.`, antw: Pn * 1000, dim: 'P', sig: 2, eenheid: 'kW',
          valk: [[Pin / eta * 1000, 'Je deelde door het rendement. Het nuttig vermogen is kleiner: vermenigvuldig met η.']],
          uitleg: H.uitw([`<i>P</i><sub>in</sub> = ${Pin} kW`, `η = ${H.f(eta * 100, 2)} % = ${H.f(eta, 2)}`], '<i>P</i><sub>nuttig</sub>', [`<i>P</i><sub>nuttig</sub> = η · <i>P</i><sub>in</sub> = ${H.f(eta, 2)} × ${Pin} = ${H.f(Pn, 3)} kW`]) }; } },
    { id: 'b-Ipaneel', titel: 'Stroom uit vermogen en spanning van zonnepanelen', gen(H) {
        const P = H.kies([250, 270, 300, 330, 360]), U = H.kies([30, 32, 36, 40]); const I = P / U;
        return { tekst: `Een zonnepaneel levert ${P} W bij een spanning van ${U} V.<br>Bereken de stroomsterkte die het paneel levert.`, antw: I, dim: 'Ia', sig: 2, eenheid: 'A',
          uitleg: H.uitw([`<i>P</i> = ${P} W`, `<i>U</i> = ${U} V`], '<i>I</i>', [`<i>I</i> = <i>P</i>/<i>U</i> = ${P} / ${U} = ${H.f(I, 3)} A`]) }; } },
    { id: 'b-Pzon', titel: 'Zonnevermogen op een oppervlak (opgave 24)', gen(H) {
        const I = H.kies([600, 800, 1000]), l = H.kies([0.12, 0.15, 0.16, 0.20]); const A = l * l, P = I * A;
        return { tekst: `De intensiteit van het zonlicht is ${I} W m⁻². Een zonnecel is vierkant met zijden van ${H.f(l * 100, 2)} cm.<br>Bereken het vermogen van het zonlicht dat op de zonnecel valt.`, antw: P, dim: 'P', sig: 2, eenheid: 'W',
          valk: [[I * l * 100 * l * 100, 'Reken de zijden eerst om naar meter.']],
          uitleg: H.uitw([`<i>I</i> = ${I} W m⁻²`, `zijde = ${H.f(l * 100, 2)} cm = ${H.f(l, 2)} m`], '<i>P</i><sub>in</sub>', [`<i>A</i> = ${H.f(l, 2)} × ${H.f(l, 2)} = ${H.f(A, 3)} m²`, `<i>P</i> = <i>I</i> · <i>A</i> = ${I} × ${H.f(A, 3)} = ${H.f(P, 3)} W`]) }; } },
    { id: 'b-Rkabel', titel: 'Weerstand van een kabel (R = ρl/A)', gen(H) {
        const l = H.kies([50, 100, 200, 500]), A = H.kies([1.5, 2.5, 4.0, 6.0]); const R = 17e-9 * l / (A * 1e-6);
        return { tekst: `Een koperdraad is ${l} m lang en heeft een doorsnede van ${H.f(A, 2)} mm². De soortelijke weerstand van koper is 17·10⁻⁹ Ω m.<br>Bereken de weerstand van de draad.`, antw: R, dim: 'R', sig: 2, eenheid: 'Ω',
          valk: [[17e-9 * l / A, 'Reken de doorsnede om naar m²: 1 mm² = 10⁻⁶ m².']],
          uitleg: H.uitw([`<i>l</i> = ${l} m`, `<i>A</i> = ${H.f(A, 2)} mm² = ${H.f(A, 2)}·10⁻⁶ m²`, 'ρ = 17·10⁻⁹ Ω m'], '<i>R</i>', [`<i>R</i> = ρ<i>l</i>/<i>A</i> = 17·10⁻⁹ × ${l} / ${H.f(A, 2)}·10⁻⁶ = ${H.f(R, 3)} Ω`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Energieomzettingen, hoogspanning, transformatoren en schakelen van cellen.',
    items: [
    { id: 'u01', v: 'Welke energieomzetting vindt plaats in een waterkrachtcentrale?', o: ['Zwaarte-energie (en kinetische energie) van water → elektrische energie', 'Chemische energie (van waterstof en zuurstof in water) → elektrische energie', 'Stralingsenergie → elektrische energie', 'Warmte (en stralingsenergie) van stromend water → elektrische energie'], a: 0, uitleg: 'Opgave 22c: het water stroomt omlaag en drijft een generator aan.' },
    { id: 'u02', v: 'Wat is de overeenkomst tussen een accu en een brandstofcel?', o: ['In beide wordt chemische energie omgezet in elektrische energie', 'Beide kun je opladen door er elektrische energie aan toe te voeren', 'Beide gebruiken waterstof', 'Beide leveren een wisselspanning, net als het stopcontact'], a: 0, fb: [null, 'Een brandstofcel tank je bij met waterstof.', 'Een accu gebruikt geen waterstof.', 'Beide leveren gelijkspanning.'], uitleg: 'Opgave 23a: chemische energie → elektrische energie.' },
    { id: 'u03', type: 'twee', v: 'Een centrale levert 600 MW. Je vergelijkt transport bij 380 kV en bij 10 kV.<br><b>Bij welke spanning gaat er in de kabels het minste energie verloren?</b>', o1: ['Bij 380 kV', 'Bij 10 kV', 'Even veel'], a1: 0,
      o2: ['Bij een hogere spanning is de stroom kleiner, en het warmteverlies hangt af van de stroom', 'Bij een hogere spanning gaan de elektronen sneller en zijn ze korter in de kabel', 'Bij een lagere spanning is de weerstand van de kabel groter, dus het warmteverlies ook', 'De spanning bepaalt het verlies niet'], a2: 0,
      fb1: [null, 'Bij 10 kV is de stroom 38 keer zo groot.', 'Nee.'], fb2: [null, 'Snelheid speelt geen rol.', 'De weerstand van de kabel is hetzelfde.', 'Juist wel, via de stroom.'], uitleg: '<i>I</i> = <i>P</i>/<i>U</i>: hoge <i>U</i> → kleine <i>I</i> → kleine <i>P</i><sub>verlies</sub> = <i>I</i>²<i>R</i>.' },
    { id: 'u04', type: 'twee', v: 'Zonnepanelen leveren gelijkspanning, het lichtnet heeft wisselspanning.<br><b>Wat is er nodig om de energie aan het net te leveren?</b>', o1: ['Een omvormer', 'Een zekering', 'Een aardlekschakelaar'], a1: 0,
      o2: ['Die maakt van de gelijkspanning een wisselspanning van 230 V', 'Die maakt de stroom van de panelen kleiner, zodat het net niet uitvalt', 'Die voorkomt kortsluiting', 'Die zet het licht dat op de panelen valt om in een wisselspanning'], a2: 0,
      fb1: [null, 'Die beveiligt alleen.', 'Die beveiligt alleen.'], fb2: [null, 'Nee.', 'Dat doet de zekering.', 'Dat doet de zonnecel zelf.'], uitleg: 'Opgave 24d: een omvormer zet de gelijkspanning om in wisselspanning.' },
    { id: 'u05', type: 'twee', v: 'Je schakelt twee batterijen van 1,5 V parallel.<br><b>Hoe groot is de spanning?</b>', o1: ['1,5 V', '3,0 V', '0,75 V'], a1: 0,
      o2: ['Parallel blijft de spanning gelijk; alleen in serie tellen de spanningen op', 'Spanningen tellen altijd op, zowel in serie als parallel: 1,5 + 1,5 = 3,0 V', 'Parallel wordt de spanning over de batterijen verdeeld: elk levert de helft', 'Batterijen kun je niet parallel schakelen'], a2: 0,
      fb1: [null, 'Dat is in serie.', 'Nee.'], fb2: [null, 'Alleen in serie.', 'Nee.', 'Dat kan wel; ze gaan dan langer mee.'], uitleg: 'Serie: spanningen optellen. Parallel: zelfde spanning, maar meer capaciteit.' },
    { id: 'u06', type: 'twee', v: 'Een brandstofcel levert ongeveer 0,5 V.<br><b>Hoe krijg je de spanning die een elektromotor in een auto nodig heeft?</b>', o1: ['Veel brandstofcellen in serie schakelen', 'Veel brandstofcellen parallel schakelen', 'Meer waterstof toevoeren'], a1: 0,
      o2: ['In serie tellen de spanningen op', 'Parallel tellen de spanningen op', 'Meer waterstof geeft een hogere spanning per cel', 'Een brandstofcel levert altijd 230 V'], a2: 0,
      fb1: [null, 'Parallel blijft de spanning 0,5 V.', 'Dan wordt de spanning per cel niet hoger.'], fb2: [null, 'Alleen in serie.', 'De spanning per cel blijft ongeveer 0,5 V.', 'Nee.'], uitleg: 'Opgave 27b: cellen in serie, bijvoorbeeld honderden cellen voor een paar honderd volt.' },
    { id: 'u07', type: 'twee', v: 'Windmolens op zee leveren meer energie dan windmolens op land met dezelfde afmetingen.<br><b>Wat is de belangrijkste reden?</b>', o1: ['Op zee waait het harder en vaker', 'Zeewater koelt de generator', 'Op zee is de luchtdruk lager'], a1: 0,
      o2: ['Er staan geen gebouwen of bomen die de wind afremmen', 'Zeewater geleidt de opgewekte stroom beter naar de kust', 'De lucht boven zee is zouter en daardoor veel zwaarder', 'Op zee is het altijd zonnig'], a2: 0,
      fb1: [null, 'Dat is niet de reden.', 'Nee.'], fb2: [null, 'Nee.', 'Nee.', 'Zon speelt geen rol.'], uitleg: 'Opgave 29b: op zee is meer wind; de opbrengst is dus groter.' },
    { id: 'u08', type: 'twee', v: 'Een centrale levert hetzelfde vermogen. De transportspanning wordt verdubbeld.<br><b>Wat gebeurt er met de stroomsterkte in de kabel?</b>', o1: ['Die halveert', 'Die verdubbelt', 'Die blijft gelijk'], a1: 0,
      o2: ['<i>P</i> = <i>UI</i> met gelijke <i>P</i>: <i>U</i> twee keer zo groot → <i>I</i> half zo groot', '<i>U</i> = <i>IR</i> met gelijke <i>R</i>: <i>U</i> twee keer zo groot → <i>I</i> ook', 'De stroom hangt alleen af van de kabel, dus die blijft gelijk', 'Spanning en stroom zijn altijd evenredig'], a2: 0,
      fb1: [null, 'Het vermogen blijft gelijk.', 'Nee.'], fb2: [null, 'Over de kabel staat niet de transportspanning: die staat over de gebruikers.', 'Nee.', 'Niet bij gelijk vermogen.'], uitleg: '<i>I</i> = <i>P</i>/<i>U</i>. Het verlies <i>I</i>²<i>R</i> wordt zelfs vier keer zo klein.' },
    { id: 'u09', v: 'Welke onderdelen zitten (in deze volgorde) in een kolencentrale?', o: ['Oven → stoom → turbine → generator → transformator', 'Generator → turbine → oven → transformator', 'Transformator → oven → generator → turbine', 'Turbine → oven → transformator → generator'], a: 0, uitleg: 'Figuur 9.13: kolen verbranden in de oven, de stoom drijft de turbine en de generator aan, de transformator maakt hoogspanning.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Rendement van zonnepanelen, kabelweerstand, verlies bij transport, aantal huishoudens, adapter.',
    templates: [
    { id: 'g-zon', titel: 'Rendement van een zonnecel (opgave 24a)', steun: ['b-Pzon', 'b-eta'], gen(H) {
        const l = H.kies([0.12, 0.15, 0.16]), eta = H.kies([0.15, 0.17, 0.19, 0.21]); const A = l * l, Pin = 1000 * A, Pn = H.n(Pin * eta, Pin * eta, 2); const e = Pn.v / Pin;
        return { tekst: `Een vierkante zonnecel heeft zijden van ${H.f(l * 100, 2)} cm. Bij een zonintensiteit van 1000 W m⁻² levert de cel ${Pn.t} W.<br>Bereken het rendement van de zonnecel.`, antw: e * 100, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[Pn.v / (1000 * l * l * 1e4) * 100, 'Reken de zijden eerst om naar meter.']],
          uitleg: H.uitw([`<i>I</i> = 1000 W m⁻²`, `zijde = ${H.f(l, 2)} m, <i>P</i><sub>nuttig</sub> = ${Pn.t} W`], 'η', [`<i>A</i> = ${H.f(l, 2)}² = ${H.f(A, 3)} m²`, `<i>P</i><sub>in</sub> = <i>I</i> · <i>A</i> = 1000 × ${H.f(A, 3)} = ${H.f(Pin, 3)} W`, `η = ${Pn.t} / ${H.f(Pin, 3)} × 100 % = ${H.f(e * 100, 3)} %`]) }; } },
    { id: 'g-kabelR', titel: 'Weerstand van een transportkabel (opgave 26 en 30)', steun: ['b-Rkabel'], gen(H) {
        const l = H.kies([20, 50, 120, 250, 580]), A = H.kies([380, 500, 760, 1000]), stof = H.kies([['koper', 17e-9, '17·10⁻⁹'], ['aluminium', 27e-9, '27·10⁻⁹']]); const R = stof[1] * 2 * l * 1000 / (A * 1e-6);
        return { tekst: `Twee centrales zijn met elkaar verbonden door een kabel van ${l} km lang. De stroom gaat heen door de ene ader en terug door de andere. Elke ader is van ${stof[0]} (ρ = ${stof[2]} Ω m) en heeft een doorsnede van ${A} mm².<br>Bereken de totale weerstand van de kabel.`, antw: R, dim: 'R', sig: 2, eenheid: 'Ω',
          valk: [[R / 2, 'Vergeet niet: de stroom gaat heen én terug. De totale lengte is 2 × ' + l + ' km.'], [R * 1e6, 'Reken de doorsnede om naar m²: 1 mm² = 10⁻⁶ m².'], [R / 1000, 'Reken de lengte om naar meter.']],
          uitleg: H.uitw([`<i>l</i> = 2 × ${l} km = ${H.f(2 * l * 1000, 3)} m`, `<i>A</i> = ${A} mm² = ${A}·10⁻⁶ m²`, `ρ = ${stof[2]} Ω m`], '<i>R</i>', [`<i>R</i> = ρ<i>l</i>/<i>A</i> = ${stof[2]} × ${H.f(2 * l * 1000, 3)} / ${A}·10⁻⁶ = ${H.f(R, 3)} Ω`]) }; } },
    { id: 'g-verlies', titel: 'Verlies bij transport (opgave 30)', steun: ['b-Ipaneel'], gen(H) {
        const P = H.kies([300, 500, 600, 700]), U = H.kies([150, 380, 450]), R = H.n(2.0, 12, 2); const I = P * 1e6 / (U * 1e3), Pv = I * I * R.v, f = Pv / (P * 1e6);
        const wat = H.kies(['P', 'pct']);
        const ber = [`<i>I</i> = <i>P</i>/<i>U</i> = ${P}·10⁶ / ${U}·10³ = ${H.f(I, 3)} A`, `<i>U</i><sub>kabel</sub> = <i>IR</i> = ${H.f(I, 3)} × ${R.t} = ${H.f(I * R.v, 3)} V`, `<i>P</i><sub>verlies</sub> = <i>U</i><sub>kabel</sub> · <i>I</i> = ${H.f(I * R.v, 3)} × ${H.f(I, 3)} = ${H.f(Pv, 3)} W`];
        const geg = [`<i>P</i> = ${P} MW, <i>U</i> = ${U} kV`, `<i>R</i><sub>kabel</sub> = ${R.t} Ω`];
        const valk = [[U * 1e3 * U * 1e3 / R.v, 'Over de kabel staat niet de transportspanning. Bereken eerst de stroom met <i>I</i> = <i>P</i>/<i>U</i>.']];
        if (wat === 'P') return { tekst: `Een centrale levert ${P} MW aan een hoogspanningskabel van ${U} kV. De kabel heeft een weerstand van ${R.t} Ω.<br>Bereken het vermogen dat in de kabel verloren gaat.`, antw: Pv, dim: 'P', sig: 2, eenheid: H.kies(['kW', 'MW']), valk, uitleg: H.uitw(geg, '<i>P</i><sub>verlies</sub>', ber) };
        return { tekst: `Een centrale levert ${P} MW aan een hoogspanningskabel van ${U} kV. De kabel heeft een weerstand van ${R.t} Ω.<br>Bereken welk percentage van het vermogen in de kabel verloren gaat.`, antw: f * 100, dim: 'pct', sig: 2, eenheid: '%', valk, uitleg: H.uitw(geg, 'percentage verlies', [...ber, `${H.f(Pv, 3)} / ${P}·10⁶ × 100 % = ${H.f(f * 100, 3)} %`]) }; } },
    { id: 'g-laagU', titel: 'Hoogspanning of laagspanning: hoeveel keer zoveel verlies?', steun: ['b-Ipaneel'], gen(H) {
        const P = H.kies([10, 20, 50]), U1 = H.kies([10, 20]), U2 = H.kies([150, 380]), R = H.n(1.0, 5.0, 2); const I1 = P * 1e6 / (U1 * 1e3), I2 = P * 1e6 / (U2 * 1e3), P1 = I1 * I1 * R.v, P2 = I2 * I2 * R.v;
        return { tekst: `Een windpark levert ${P} MW. Het vermogen wordt getransporteerd door een kabel met een weerstand van ${R.t} Ω. Bekijk twee mogelijkheden: transport bij ${U1} kV en bij ${U2} kV.<br>Bereken hoeveel keer zo groot het verlies in de kabel bij ${U1} kV is als bij ${U2} kV.`, antw: P1 / P2, dim: '-', sig: 2,
          valk: [[U2 / U1, 'Dat is de verhouding van de stromen. Het verlies <i>P</i> = <i>UI</i> = <i>I</i>²<i>R</i> hangt af van de stroom in het kwadraat.']],
          uitleg: H.uitw([`<i>P</i> = ${P} MW, <i>R</i> = ${R.t} Ω`, `<i>U</i> = ${U1} kV of ${U2} kV`], 'verhouding van de verliezen', [`Bij ${U1} kV: <i>I</i> = ${H.f(I1, 3)} A → <i>P</i><sub>verlies</sub> = <i>I</i>²<i>R</i> = ${H.f(P1, 3)} W`, `Bij ${U2} kV: <i>I</i> = ${H.f(I2, 3)} A → <i>P</i><sub>verlies</sub> = ${H.f(P2, 3)} W`, `${H.f(P1, 3)} / ${H.f(P2, 3)} = ${H.f(P1 / P2, 3)}`, `<span class="let">Dat is (${U2}/${U1})²: de stroom is ${H.f(U2 / U1, 3)} keer zo groot, het verlies het kwadraat daarvan.</span>`]) }; } },
    { id: 'g-huizen', titel: 'Hoeveel huishoudens? (opgave 29 en 30)', steun: ['b-Pnut'], gen(H) {
        const P = H.kies([3.0, 6.0, 8.0, 12]), E = H.kies([2500, 2800, 3000, 3500]), uren = H.kies([0.35, 0.40, 0.45]); const Ej = P * 1e6 * uren * 365 * 24 * 3600, n = Ej / (E * 3.6e6);
                return { tekst: `Een windmolen levert gemiddeld over het jaar ${H.f(uren * 100, 2)} % van de tijd een vermogen van ${H.f(P, 2)} MW (de rest van de tijd niets). Een huishouden gebruikt ${E} kWh per jaar.<br>Bereken voor hoeveel huishoudens dit genoeg is (1 jaar = 365 dagen).`, antw: n, dim: '-', sig: 2,
          valk: [[n / uren, 'De molen levert maar ' + H.f(uren * 100, 2) + ' % van de tijd vermogen.']],
          uitleg: H.uitw([`<i>P</i> = ${H.f(P, 2)} MW gedurende ${H.f(uren * 100, 2)} % van het jaar`, `${E} kWh per huishouden`], 'aantal huishoudens', [`<i>t</i> = ${H.f(uren, 2)} × 365 × 24 = ${H.f(uren * 8760, 3)} h`, `<i>E</i> = <i>Pt</i> = ${H.f(P * 1000, 3)} kW × ${H.f(uren * 8760, 3)} h = ${H.f(P * 1000 * uren * 8760, 3)} kWh`, `aantal = ${H.f(P * 1000 * uren * 8760, 3)} / ${E} = ${H.f(n, 3)}`]) }; } },
    { id: 'g-adapter', titel: 'Rendement van een adapter (opgave 28)', steun: ['b-eta'], gen(H) {
        const U = H.kies([5.0, 5.2, 9.0, 19]), I = H.n(0.5, 3.0, 2), Iin = H.n(0.05, 0.3, 2); const Pu = U * I.v, Pin = 230 * Iin.v; if (Pu / Pin > 0.95 || Pu / Pin < 0.4) return this.gen(H); const e = Pu / Pin;
        return { tekst: `Een adapter is aangesloten op 230 V en neemt een stroom van ${Iin.t} A op. Aan de uitgang levert hij ${H.f(U, 2)} V bij ${I.t} A.<br>Bereken het rendement van de adapter.`, antw: e * 100, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[Pin / Pu * 100, 'Rendement = nuttig gedeeld door opgenomen: het uitgangsvermogen staat boven de streep.'], [I.v / Iin.v * 100, 'Je vergeleek de stromen. Vergelijk de vermogens <i>P</i> = <i>UI</i>.']],
          uitleg: H.uitw([`in: <i>U</i> = 230 V, <i>I</i> = ${Iin.t} A`, `uit: <i>U</i> = ${H.f(U, 2)} V, <i>I</i> = ${I.t} A`], 'η', [`<i>P</i><sub>in</sub> = 230 × ${Iin.t} = ${H.f(Pin, 3)} W`, `<i>P</i><sub>nuttig</sub> = ${H.f(U, 2)} × ${I.t} = ${H.f(Pu, 3)} W`, `η = ${H.f(Pu, 3)} / ${H.f(Pin, 3)} × 100 % = ${H.f(e * 100, 3)} %`]) }; } }
  ]}
  ]
};
})();
