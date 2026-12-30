/* Individueel oefenen – Combineren HAVO 4 · H9 Elektriciteit 2, sinds 17 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §9.1 + §9.2', '§9.1 t/m §9.3' en '§9.1 t/m §9.4' van; de engine verdeelt de paragrafen evenredig.
   HAVO-niveau (keuze Sjoerd 17 dec 2026: havo lichter dan vwo): hoogstens drie korte stappen, tussenstap genoemd, alle gegevens
   (prijs per kWh, energiedichtheid, rendement) in de vraag; P = I²R alleen met gegeven kabelweerstand (zoals g-kabel in §9.1).
   Geen opgaven uit h4-h9-toets.js hergebruikt (waterkoker per jaar, elektrische auto opladen, zonnepanelen voor de auto,
   hoogspanningskabel, steenkool voor een stad).
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const kom = x => String(x).replace('.', ',');
const euro = x => '€ ' + x.toFixed(2).replace('.', ',');
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §9.1 + §9.2 ═══════════ */
add([1, 2], { id: 'k-kosten-UI', titel: 'Kosten van een apparaat uit spanning en stroom', gen(H) {
    const I = H.n(0.50, 9.0, 2), h = H.kies([0.5, 1.0, 2.0, 3.0, 4.0]), d = H.kies([7, 30, 365]), prijs = H.kies([0.25, 0.30, 0.35, 0.40]);
    const P = 230 * I.v, E = P * h * d / 1000, k = E * prijs;
    return { tekst: `Een apparaat op 230 V gebruikt een stroom van ${I.t} A. Het staat ${d} dagen lang elke dag ${kom(h)} uur aan. Eén kWh kost ${euro(prijs)}.<br>Bereken de kosten in euro. Bereken eerst het vermogen en daarna de energie in kWh.`, antw: k, dim: '-', sig: 2,
      valk: [[k * 1000, 'Reken het vermogen om naar kW voordat je kWh uitrekent.'], [I.v * h * d * prijs, 'Bereken eerst het vermogen: <i>P</i> = <i>U</i>·<i>I</i>.']],
      uitleg: H.uitw([`<i>U</i> = 230 V, <i>I</i> = ${I.t} A`, `<i>t</i> = ${d} × ${kom(h)} h = ${H.f(h * d, 3)} h`, `prijs: ${euro(prijs)} per kWh`], 'kosten', [`<i>P</i> = <i>U</i>·<i>I</i> = 230 × ${I.t} = ${H.f(P, 3)} W = ${H.f(P / 1000, 3)} kW`, `<i>E</i> = <i>P</i>·<i>t</i> = ${H.f(P / 1000, 3)} × ${H.f(h * d, 3)} = ${H.f(E, 3)} kWh`, `kosten = ${H.f(E, 3)} × ${kom(prijs)} = ${euro(k)}`]) }; } });

add([1, 2], { id: 'k-groep-stroom', type: 'twee', v: 'Op één groep (230 V, zekering 16 A) staan een waterkoker van 2000 W en een magnetron van 1200 W tegelijk aan.<br><b>Slaat de zekering door?</b>',
  o1: ['Nee, de stroom is 14 A', 'Ja, de stroom is 23 A', 'Ja, want 3200 W is meer dan 16 A', 'Nee, de stroom is 3,2 A'], a1: 0,
  o2: ['De apparaten staan parallel: de stromen tellen op, <i>I</i> = <i>P</i><sub>tot</sub>/<i>U</i> = 3200/230', 'De apparaten staan in serie: de stroom is overal gelijk, <i>I</i> = 2000/230 = 8,7 A', 'Watt en ampère kun je direct vergelijken: 3200 is veel meer dan 16'], a2: 0,
  fb1: [null, 'Reken de stroom uit met <i>I</i> = <i>P</i>/<i>U</i>.', 'Watt en ampère zijn verschillende grootheden.', 'Reken met watt, niet met kilowatt.'],
  uitleg: 'In huis staan apparaten parallel op 230 V: de stromen tellen op. <i>I</i> = 3200 / 230 = 13,9 A. Dat is minder dan 16 A, dus de zekering slaat niet door.' });

add([1, 2], { id: 'k-kachel-kosten', titel: 'Kosten van een kachel uit de weerstand', gen(H) {
    const R = H.kies([26, 30, 35, 40, 53]), h = H.kies([2, 3, 4, 5]), prijs = H.kies([0.25, 0.30, 0.35, 0.40]), I = 230 / R, P = 230 * I, k = P / 1000 * h * prijs;
    return { tekst: `Een elektrische kachel heeft een weerstand van ${R} Ω en staat ${h} uur aan op 230 V. Eén kWh kost ${euro(prijs)}.<br>Bereken de kosten in euro. Bereken eerst de stroomsterkte en het vermogen.`, antw: k, dim: '-', sig: 2,
      valk: [[k * 1000, 'Reken het vermogen om naar kW.'], [I * h * prijs, 'Bereken eerst het vermogen: <i>P</i> = <i>U</i>·<i>I</i>.']],
      uitleg: H.uitw([`<i>R</i> = ${R} Ω, <i>U</i> = 230 V`, `<i>t</i> = ${h} h, ${euro(prijs)} per kWh`], 'kosten', [`<i>I</i> = <i>U</i>/<i>R</i> = 230 / ${R} = ${H.f(I, 3)} A`, `<i>P</i> = <i>U</i>·<i>I</i> = 230 × ${H.f(I, 3)} = ${H.f(P, 3)} W`, `<i>E</i> = ${H.f(P / 1000, 3)} kW × ${h} h = ${H.f(P / 1000 * h, 3)} kWh → ${euro(k)}`]) }; } });

/* ═══════════ §9.1 + §9.3 ═══════════ */
add([1, 3], { id: 'k-rendement-stroom', titel: 'Stroom uit het net via een adapter', gen(H) {
    const Pn = H.n(5.0, 60, 2), eta = H.kies([70, 75, 80, 85, 90]), Pin = Pn.v / (eta / 100), I = Pin / 230;
    return { tekst: `Een adapter levert een nuttig vermogen van ${Pn.t} W aan een laptop. Het rendement van de adapter is ${eta}%. De adapter zit in een stopcontact van 230 V.<br>Bereken de stroomsterkte uit het stopcontact. Bereken eerst het opgenomen vermogen.`, antw: I, dim: 'Ia', sig: 2, eenheid: H.kies(['A', 'mA']),
      valk: [[Pn.v / 230, 'Het stopcontact levert het opgenomen vermogen, dat is meer dan het nuttige vermogen.'], [Pn.v * eta / 100 / 230, 'Opgenomen vermogen = nuttig vermogen / rendement.']],
      uitleg: H.uitw([`<i>P</i><sub>nuttig</sub> = ${Pn.t} W, η = ${eta}%`, '<i>U</i> = 230 V'], '<i>I</i>', [`<i>P</i><sub>in</sub> = <i>P</i><sub>nuttig</sub>/η = ${Pn.t} / ${kom(eta / 100)} = ${H.f(Pin, 3)} W`, `<i>I</i> = <i>P</i>/<i>U</i> = ${H.f(Pin, 3)} / 230 = ${H.f(I, 3)} A`]) }; } });

add([1, 3], { id: 'k-kabel-verlies', titel: 'Verlies in een kabel naar een schuur', gen(H) {
    const P = H.kies([1000, 1500, 2000, 2500]), R = H.n(0.20, 1.5, 2), I = P / 230, Pv = I * I * R.v;
    return { tekst: `In een schuur staat een kachel van ${P} W op 230 V. De kabel naar de schuur heeft een weerstand van ${R.t} Ω. Voor het vermogen in de kabel geldt <i>P</i> = <i>I</i>²·<i>R</i>.<br>Bereken het vermogen dat in de kabel verloren gaat. Bereken eerst de stroomsterkte.`, antw: Pv, dim: 'P', sig: 2, eenheid: 'W',
      valk: [[I * R.v, 'Neem de stroomsterkte in het kwadraat.'], [230 * 230 / R.v, 'Over de kabel staat niet 230 V: gebruik <i>P</i> = <i>I</i>²·<i>R</i>.']],
      uitleg: H.uitw([`<i>P</i> = ${P} W, <i>U</i> = 230 V`, `<i>R</i><sub>kabel</sub> = ${R.t} Ω`], '<i>P</i><sub>verlies</sub>', [`<i>I</i> = <i>P</i>/<i>U</i> = ${P} / 230 = ${H.f(I, 3)} A`, `<i>P</i><sub>verlies</sub> = <i>I</i>²·<i>R</i> = ${H.f(I, 3)}² × ${R.t} = ${H.f(Pv, 3)} W`]) }; } });

/* ═══════════ §9.1 + §9.4 ═══════════ */
add([1, 4], { id: 'k-accu-lamp', titel: 'Hoe lang brandt een lamp op een accu?', gen(H) {
    const U = H.kies([12, 24]), C = H.kies([40, 60, 75, 100]), P = H.kies([15, 21, 35, 55]), E = U * C, t = E / P;
    return { tekst: `Een accu van ${U} V heeft een capaciteit van ${C} Ah. Er is een lamp van ${P} W op aangesloten.<br>Bereken hoeveel uur de lamp kan branden. Bereken eerst de energie in de accu in Wh (<i>E</i> = <i>U</i> × capaciteit).`, antw: t * 3600, dim: 't', sig: 2, eenheid: 'h',
      valk: [[C / P * 3600, 'Bereken eerst de energie: <i>U</i> × capaciteit in Wh.']],
      uitleg: H.uitw([`<i>U</i> = ${U} V, capaciteit = ${C} Ah`, `<i>P</i> = ${P} W`], '<i>t</i>', [`<i>E</i> = ${U} × ${C} = ${E} Wh`, `<i>t</i> = <i>E</i>/<i>P</i> = ${E} / ${P} = ${H.f(t, 3)} h`]) }; } });

add([1, 4], { id: 'k-aggregaat', titel: 'Brandstof voor een aggregaat', gen(H) {
    const P = H.kies([2.0, 3.0, 5.0, 8.0]), h = H.kies([2, 4, 6, 8]), ed = 43, E = P * 1e3 * h * 3600, m = E / (ed * 1e6);
    return { tekst: `Een aggregaat levert ${h} uur lang een vermogen van ${kom(P)} kW. De energiedichtheid van diesel is ${ed} MJ kg⁻¹. Neem aan dat alle energie uit de diesel wordt omgezet in elektrische energie.<br>Bereken hoeveel kg diesel er nodig is. Bereken eerst de energie in MJ.`, antw: m, dim: 'm', sig: 2, eenheid: 'kg',
      valk: [[P * h / ed, 'Reken kW en uur om naar J (of MJ): 1 kWh = 3,6 MJ.'], [m / 1000, 'Let op de eenheden: MJ en J.']],
      uitleg: H.uitw([`<i>P</i> = ${kom(P)} kW, <i>t</i> = ${h} h = ${h * 3600} s`, `energiedichtheid = ${ed} MJ kg⁻¹`], '<i>m</i>', [`<i>E</i> = <i>P</i>·<i>t</i> = ${kom(P)}·10³ × ${h * 3600} = ${H.f(E, 3)} J = ${H.f(E / 1e6, 3)} MJ`, `<i>m</i> = ${H.f(E / 1e6, 3)} / ${ed} = ${H.f(m, 3)} kg`]) }; } });

/* ═══════════ §9.2 + §9.3 ═══════════ */
add([2, 3], { id: 'k-led-besparing', titel: 'Besparing met een ledlamp', gen(H) {
    const Pl = H.kies([2.0, 3.0, 4.0]), eg = 5, el = H.kies([25, 30, 40]), h = H.kies([1000, 1500, 2000]), prijs = H.kies([0.25, 0.30, 0.35]);
    const Pg = Pl / (eg / 100), Pled = Pl / (el / 100), E = (Pg - Pled) * h / 1000, k = E * prijs;
    return { tekst: `Een gloeilamp en een ledlamp geven allebei ${kom(Pl)} W aan licht. Het rendement van de gloeilamp is ${eg}%, dat van de ledlamp ${el}%. De lamp brandt ${h} uur per jaar. Eén kWh kost ${euro(prijs)}.<br>Bereken hoeveel euro je per jaar bespaart met de ledlamp. Bereken eerst het opgenomen vermogen van beide lampen.`, antw: k, dim: '-', sig: 2,
      valk: [[Pg * h / 1000 * prijs, 'Bereken het verschil tussen de twee lampen.'], [k * 1000, 'Reken W om naar kW.']],
      uitleg: H.uitw([`<i>P</i><sub>licht</sub> = ${kom(Pl)} W`, `η<sub>gloei</sub> = ${eg}%, η<sub>led</sub> = ${el}%`, `<i>t</i> = ${h} h, ${euro(prijs)} per kWh`], 'besparing', [`<i>P</i><sub>gloei</sub> = ${kom(Pl)} / 0,05 = ${H.f(Pg, 3)} W, <i>P</i><sub>led</sub> = ${kom(Pl)} / ${kom(el / 100)} = ${H.f(Pled, 3)} W`, `verschil: ${H.f(Pg - Pled, 3)} W × ${h} h = ${H.f(E, 3)} kWh`, `besparing = ${H.f(E, 3)} × ${kom(prijs)} = ${euro(k)}`]) }; } });

add([2, 3], { id: 'k-zonnepaneel-opbrengst', titel: 'Wat levert een zonnepaneel op?', gen(H) {
    const A = H.kies([1.6, 1.7, 2.0]), eta = H.kies([18, 20, 22]), Iz = H.kies([500, 600, 800]), h = H.kies([3, 4, 5]), prijs = H.kies([0.25, 0.30, 0.35]);
    const P = Iz * A * eta / 100, E = P * h / 1000, k = E * prijs;
    return { tekst: `Op een zonnepaneel van ${kom(A)} m² valt zonlicht met een intensiteit van ${Iz} W m⁻². Het rendement van het paneel is ${eta}%. Die dag schijnt de zon zo ${h} uur. Eén kWh kost ${euro(prijs)}.<br>Bereken hoeveel euro aan elektriciteit het paneel die dag oplevert. Bereken eerst het elektrisch vermogen van het paneel.`, antw: k, dim: '-', sig: 2,
      valk: [[Iz * A * h / 1000 * prijs, 'Houd rekening met het rendement.'], [k * 1000, 'Reken W om naar kW.']],
      uitleg: H.uitw([`<i>A</i> = ${kom(A)} m², intensiteit = ${Iz} W m⁻²`, `η = ${eta}%, <i>t</i> = ${h} h`], 'opbrengst', [`<i>P</i><sub>zon</sub> = ${Iz} × ${kom(A)} = ${H.f(Iz * A, 3)} W → <i>P</i><sub>el</sub> = ${kom(eta / 100)} × ${H.f(Iz * A, 3)} = ${H.f(P, 3)} W`, `<i>E</i> = ${H.f(P / 1000, 3)} kW × ${h} h = ${H.f(E, 3)} kWh`, `${H.f(E, 3)} × ${kom(prijs)} = ${euro(k)}`]) }; } });

/* ═══════════ §9.2 + §9.4 ═══════════ */
add([2, 4], { id: 'k-ebike-lading', titel: 'Kosten van één keer opladen', gen(H) {
    const U = H.kies([36, 48]), C = H.kies([10, 12, 14, 17]), prijs = H.kies([0.25, 0.30, 0.35, 0.40]), E = U * C / 1000, k = E * prijs;
    return { tekst: `De accu van een elektrische fiets heeft een spanning van ${U} V en een capaciteit van ${C} Ah. Eén kWh kost ${euro(prijs)}. Neem aan dat het laden geen verlies geeft.<br>Bereken hoeveel het kost om de lege accu helemaal op te laden. Bereken eerst de energie in kWh.`, antw: k, dim: '-', sig: 2,
      valk: [[U * C * prijs, 'Reken Wh om naar kWh.'], [C * prijs, 'De energie is <i>U</i> × capaciteit.']],
      uitleg: H.uitw([`<i>U</i> = ${U} V, capaciteit = ${C} Ah`, `${euro(prijs)} per kWh`], 'kosten', [`<i>E</i> = ${U} × ${C} = ${U * C} Wh = ${H.f(E, 3)} kWh`, `kosten = ${H.f(E, 3)} × ${kom(prijs)} = ${euro(k)}`]) }; } });

add([2, 4], { id: 'k-kwh-energie', type: 'twee', v: 'Op de energierekening staat dat een gezin 2900 kWh per jaar gebruikt.<br><b>Wat is de kWh voor een grootheid?</b>',
  o1: ['Energie', 'Vermogen', 'Stroomsterkte'], a1: 0,
  o2: ['kWh = kilowatt × uur: vermogen maal tijd, en 1 kWh = 3,6 MJ', 'kWh = kilowatt / uur: vermogen gedeeld door tijd, dus hoe snel je verbruikt', 'kWh = capaciteit van een accu: stroomsterkte maal tijd, net als Ah'], a2: 0,
  fb1: [null, 'Vermogen meet je in W of kW; hier staat er nog een tijd bij.', 'Stroomsterkte meet je in A.'],
  uitleg: 'Energie = vermogen × tijd. 1 kWh is de energie die een apparaat van 1 kW in 1 uur gebruikt: 1000 W × 3600 s = 3,6·10⁶ J = 3,6 MJ.' });

/* ═══════════ §9.3 + §9.4 ═══════════ */
add([3, 4], { id: 'k-generator-rendement', titel: 'Diesel voor een generator met rendement', gen(H) {
    const P = H.kies([10, 20, 50, 100]), eta = H.kies([30, 35, 40]), h = H.kies([1, 2, 4]), ed = 43, Eel = P * 1e3 * h * 3600, Ein = Eel / (eta / 100), m = Ein / (ed * 1e6);
    return { tekst: `Een generator levert ${h} uur lang een elektrisch vermogen van ${P} kW. Het rendement is ${eta}%. De energiedichtheid van diesel is ${ed} MJ kg⁻¹.<br>Bereken hoeveel kg diesel de generator verbruikt. Bereken eerst de elektrische energie en daarna de energie uit de diesel.`, antw: m, dim: 'm', sig: 2, eenheid: 'kg',
      valk: [[Eel / (ed * 1e6), 'Houd rekening met het rendement: er is meer energie uit diesel nodig.'], [Eel * eta / 100 / (ed * 1e6), 'Deel door het rendement, niet vermenigvuldigen.']],
      uitleg: H.uitw([`<i>P</i> = ${P} kW, <i>t</i> = ${h} h = ${h * 3600} s, η = ${eta}%`, `energiedichtheid = ${ed} MJ kg⁻¹`], '<i>m</i>', [`<i>E</i><sub>el</sub> = ${P}·10³ × ${h * 3600} = ${H.f(Eel, 3)} J`, `<i>E</i><sub>diesel</sub> = ${H.f(Eel, 3)} / ${kom(eta / 100)} = ${H.f(Ein, 3)} J = ${H.f(Ein / 1e6, 3)} MJ`, `<i>m</i> = ${H.f(Ein / 1e6, 3)} / ${ed} = ${H.f(m, 3)} kg`]) }; } });

add([3, 4], { id: 'k-elektrische-auto', type: 'twee', v: 'Een accu heeft een veel kleinere energiedichtheid dan benzine. Toch heeft een elektrische auto voor dezelfde rit veel minder energie nodig dan een benzineauto.<br><b>Hoe komt dat?</b>',
  o1: ['Het rendement van een elektromotor is veel hoger', 'Een elektrische auto heeft een veel kleinere massa', 'Elektrische energie is veel goedkoper dan benzine'], a1: 0,
  o2: ['Een elektromotor zet ongeveer 90% om in beweging, een benzinemotor ongeveer 25%: de rest is warmte', 'Een accu weegt bijna niets, een volle benzinetank is zwaar: een lichte auto heeft weinig energie nodig', 'Elektrische energie is goedkoop: voor hetzelfde geld kun je ongeveer vier keer zo ver rijden als met benzine'], a2: 0,
  fb1: [null, 'Een accu is juist zwaar door de lage energiedichtheid.', 'De prijs zegt niets over de hoeveelheid energie.'],
  uitleg: 'Een benzinemotor zet het grootste deel van de chemische energie om in warmte (rendement ongeveer 25%). Een elektromotor heeft een rendement van ongeveer 90%. Voor dezelfde bewegingsenergie is dus veel minder energie nodig.' });

window.COMBI.h4h9 = L;
})();
