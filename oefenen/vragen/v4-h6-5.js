/* Individueel oefenen – VWO 4 · H6 Stoffen en materialen · §6.5 Functionele materialen
   Bron: Polaris natuurkunde vwo 4, blz. 196–201 (opgaven 49–57). Gebruikt window.V4H6 uit v4-h6-1.js.
   Treksterkte = F/A (opg. 52, 55) staat alleen in de opgaven: alleen in gevorderd, met de uitleg in de vraag. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const W = window.V4H6, fu = W.fu, sm = W.sigMin;
const RTA = 3.7e3; /* transparant aluminium, 3,7 g cm⁻³ (boek) */

window.OEFENSETS['v4h6-5'] = {
  titel: '§6.5 Functionele materialen',
  boek: 'Polaris vwo 4, §6.5 (blz. 196–197)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Materialen en legeringen, kunststof, transparant aluminium, diamant, grafiet, grafeen, buckyball, allotropen en piëzo-kristallen.',
    items: [
    { id: 't01', v: 'Wat zijn materialen?', o: ['Stoffen die op basis van hun eigenschappen worden gebruikt voor bepaalde toepassingen', 'Alle stoffen die uit een metaal bestaan en daardoor sterk en vervormbaar zijn', 'Stoffen die alleen worden gebruikt voor het bouwen van huizen en bruggen', 'Mengsels van gassen'], a: 0, uitleg: 'Materialen zijn stoffen die je kiest om hun eigenschappen, voor een bepaalde toepassing.' },
    { id: 't02', v: 'Wat is een legering?', o: ['Een mengsel van metalen', 'Een metaal met een coating', 'Een zuiver metaal', 'Een kunststof met metaaldeeltjes'], a: 0, uitleg: 'Metalen worden gemengd (legering) om de eigenschappen te verbeteren, zoals messing of roestvrij staal.' },
    { id: 't03', v: 'Wat is een groot nadeel van kunststof?', o: ['Het zorgt voor veel afval omdat het lang niet altijd te recyclen is', 'Het heeft een grote dichtheid, waardoor voorwerpen erg zwaar worden', 'Het is duur om te maken', 'Het is niet vormvast en smelt al bij kamertemperatuur'], a: 0, uitleg: 'Kunststof is licht, sterk, vormvast en goedkoop, maar zorgt voor veel afval.' },
    { id: 't04', v: 'Waarom zijn metalen veel gebruikt in gebouwen, auto’s en gebruiksvoorwerpen?', o: ['Een metaal is makkelijk vervormbaar', 'Een metaal isoleert de warmte goed', 'Metalen isoleren goed', 'Een metaal heeft een kleine dichtheid'], a: 0, uitleg: 'Metalen zijn makkelijk vervormbaar (en sterk).' },
    { id: 't05', v: 'Waaruit bestaat transparant aluminium?', o: ['Geperst aluminium, zuurstof en stikstof', 'Geperst aluminium met een laagje glas', 'Zuiver aluminium dat heel dun is', 'Geperst aluminium, koolstof en waterstof'], a: 0, uitleg: 'Transparant aluminium is een mengsel van geperst aluminium, zuurstof en stikstof met een kubusvormige structuur.' },
    { id: 't06', v: 'Hoeveel keer zo hard als glas is transparant aluminium?', o: ['Vijf keer', 'Twee keer', 'Tien keer', 'Even hard'], a: 0, uitleg: 'Het is vijf keer zo hard als glas; het wordt gebruikt voor kogelvrije ramen.' },
    { id: 't07', v: 'Waarom heeft transparant aluminium (3,7 g cm⁻³) een kleine dichtheid vergeleken met metalen?', o: ['De afstand tussen de atomen is veel groter dan in een metaalrooster', 'De atomen zijn veel lichter dan de aluminiumatomen in een metaalrooster', 'Er zitten kleine luchtbellen tussen de atomen', 'Het is een vloeistof'], a: 0, uitleg: 'In transparant aluminium zitten de atomen verder uit elkaar dan in een metaalrooster.' },
    { id: 't08', v: 'Wat is het enige verschil tussen diamant en grafiet?', o: ['De kristalstructuur', 'De soort atomen', 'Het aantal protonen in de kern', 'Diamant bevat ook zuurstof'], a: 0, uitleg: 'Beide bestaan uit koolstof; alleen de kristalstructuur verschilt.' },
    { id: 't09', v: 'Hoeveel bindingen kan een koolstofatoom vormen met buuratomen?', o: ['4', '3', '2', '6'], a: 0, uitleg: 'Vier. In diamant gebruikt elk atoom ze alle vier; in grafiet blijft er één elektron ongebonden.' },
    { id: 't10', v: 'Waarom geleidt grafiet stroom en diamant niet?', o: ['In grafiet blijft per atoom één elektron ongebonden', 'Grafiet bevat metaal', 'Diamant heeft vrije elektronen maar die zitten vast', 'Grafiet is vloeibaar'], a: 0, uitleg: 'Het ongebonden elektron in grafiet zorgt voor elektrische geleidbaarheid.' },
    { id: 't11', v: 'Waarom kun je met een potlood schrijven?', o: ['De laagjes grafiet zitten met zwakke vanderwaalsbindingen aan elkaar en laten gemakkelijk los', 'De laagjes grafiet zijn bij kamertemperatuur vloeibaar en lopen als een soort inkt op het papier', 'Het grafiet smelt door de wrijving met het papier en wordt daarna meteen weer vast', 'Grafiet reageert met papier'], a: 0, uitleg: 'De laagjes in grafiet zitten met zwakke vanderwaalskrachten aan elkaar; ze laten makkelijk los (ook als smeermiddel).' },
    { id: 't12', v: 'Hoe heten stoffen die uit dezelfde atoomsoort bestaan maar een andere kristalstructuur hebben?', o: ['Allotropen', 'Isotopen', 'Legeringen', 'Isolatoren'], a: 0, fb: [null, 'Isotopen zijn atomen met een ander aantal neutronen.', 'Een legering is een mengsel van metalen.', 'Dat zegt iets over geleiding.'], uitleg: 'Diamant, grafiet, grafeen en de buckyball zijn allotropen van koolstof.' },
    { id: 't13', v: 'Wat is grafeen?', o: ['Eén laagje grafiet', 'Een legering van koolstof en ijzer', 'Een buckyball', 'Diamant in poedervorm'], a: 0, uitleg: 'Grafeen = één laagje grafiet: zeer dun, extreem sterk, doorzichtig, flexibel en geleidend.' },
    { id: 't14', v: 'Waarvoor is grafeen geschikt door de combinatie flexibel, sterk en geleidend?', o: ['Flexibele touchscreens', 'Isolatie van muren', 'Smeermiddel', 'Kogelvrije ramen'], a: 0, uitleg: 'Grafeen kan silicium in elektrische componenten vervangen en is goed voor flexibele touchscreens.' },
    { id: 't15', v: 'Uit hoeveel koolstofatomen bestaat een buckyball?', o: ['60', '6', '12', '600'], a: 0, uitleg: 'Een buckyball (C60) heeft de vorm van een voetbal.' },
    { id: 't16', v: 'Waarvoor wordt de buckyball in de medische wereld gebruikt?', o: ['Als bouwsteen van medicijnen en om contraststoffen in te verpakken', 'Als vervanger van bot, omdat koolstof sterk en licht is', 'Als bron van röntgenstraling om foto’s van organen te maken', 'Om bloed te verdunnen'], a: 0, uitleg: 'Aan de buckyball kun je stoffen hangen (bijv. hiv-remmers) en in het inwendige kunnen contraststoffen voor MRI en röntgen.' },
    { id: 't17', v: 'Wat is het piëzo-elektrisch effect?', o: ['Bij druk op een kristal ontstaat een elektrische spanning', 'Bij spanning op een kristal ontstaat zichtbaar licht', 'Bij druk op een kristal wordt het kristal warm', 'Een kristal geleidt alleen in het donker'], a: 0, uitleg: 'Door druk vervormt de kristalstructuur en verschuiven de ladingen: er ontstaat een spanning. Omgekeerd vervormt het kristal iets bij een spanning.' },
    { id: 't18', v: 'Waar worden piëzo-kristallen gebruikt?', o: ['In gasaanstekers, microfoons, inktjetprinters en elektrische gitaren', 'In zonnecellen, leds, fotodiodes en andere onderdelen met licht', 'In isolatieplaten, thermosflessen en dubbel glas', 'In potloden'], a: 0, uitleg: 'Bijvoorbeeld de vonk in een gasaansteker: druk geeft een hoge spanning.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'ρ = m/V met platen, laagjes en g cm⁻³; de hoogte van een laagje uit de massa per m².',
    templates: [
    { id: 'b-om', titel: 'g cm⁻³ omrekenen naar kg m⁻³', gen(H) {
        const r = H.n(0.50, 9.0, 2), R = r.v * 1e3;
        return { tekst: `Een materiaal heeft een dichtheid van ${r.t} g cm⁻³.<br>Hoeveel kg m⁻³ is dat?`, antw: R, dim: 'rho', sig: r.s, eenheid: 'kg m⁻³',
          valk: [[r.v, 'Vermenigvuldig met 1000: 1 g cm⁻³ = 1000 kg m⁻³.'], [r.v * 1e6, '1 g = 10⁻³ kg en 1 cm³ = 10⁻⁶ m³: samen × 10³.']],
          uitleg: H.uitw([`ρ = ${r.t} g cm⁻³`], 'ρ in kg m⁻³', ['1 g cm⁻³ = 10⁻³ kg / 10⁻⁶ m³ = 10³ kg m⁻³', `ρ = ${r.t} × 10³ = ${H.f(R, r.s)} kg m⁻³`]) }; } },
    { id: 'b-deur', titel: 'Massa van een deur van transparant aluminium', gen(H) {
        const l = H.n(1.8, 2.2, 2), b = H.n(0.70, 0.90, 2), d = H.n(5.0, 12, 2), m = RTA * l.v * b.v * d.v * 1e-3;
        return { tekst: `Een deur van transparant aluminium (3,7 g cm⁻³) is ${l.t} m hoog, ${b.t} m breed en ${d.t} mm dik.<br>Bereken de massa van de deur.`, antw: m, dim: 'm', sig: 2, eenheid: 'kg',
          valk: [[3.7 * l.v * b.v * d.v * 1e-3, 'Reken g cm⁻³ om naar kg m⁻³.'], [RTA * l.v * b.v * d.v, 'Reken de dikte om naar m.']],
          uitleg: H.uitw([`<i>V</i> = ${l.t} × ${b.t} × ${H.f(d.v * 1e-3, d.s)} = ${H.f(l.v * b.v * d.v * 1e-3, 3)} m³`, 'ρ = 3,7 g cm⁻³ = 3,7·10³ kg m⁻³'], '<i>m</i>', [`<i>m</i> = ρ<i>V</i> = 3,7·10³ × ${H.f(l.v * b.v * d.v * 1e-3, 3)} = ${H.f(m, 3)} kg`]) }; } },
    { id: 'b-h', titel: 'Hoogte van een laagje uit massa per m²', gen(H) {
        const k = H.kies([['grafeen', 2.5e3, 4.3e-7], ['een goudlaagje', 19.3e3, null], ['een aluminiumfolie', 2.70e3, null]]), mA = k[2] ? H.n(k[2], k[2], 2) : H.n(k[1] * 1e-7, k[1] * 5e-6, 2), h = mA.v / k[1];
        return { tekst: `${k[0][0].toUpperCase() + k[0].slice(1)} heeft een massa van ${mA.t} kg per vierkante meter. De dichtheid is ${H.f(k[1] / 1e3, k[1] > 1e4 ? 3 : 2)}·10³ kg m⁻³.<br>Bereken de dikte van het laagje.`, antw: h, dim: 'L', sig: 2, eenheid: h < 1e-7 ? 'nm' : (h < 1e-4 ? 'µm' : 'mm'),
          valk: [[mA.v * k[1], 'Deel door de dichtheid: <i>h</i> = <i>m</i>/(<i>A</i>ρ).']],
          uitleg: H.uitw([`<i>m</i>/<i>A</i> = ${mA.t} kg m⁻²`, `ρ = ${H.f(k[1], 3)} kg m⁻³`], '<i>h</i>', ['ρ = <i>m</i>/<i>V</i> met <i>V</i> = <i>Ah</i> → <i>h</i> = <i>m</i>/(<i>A</i>ρ)', `<i>h</i> = ${mA.t} / ${H.f(k[1], 3)} = ${H.f(h, 3)} m`]) }; } },
    { id: 'b-papier', titel: 'Dikte van een vel papier', gen(H) {
        const m = H.n(4.0, 6.0, 2), rho = H.kies([0.7, 0.8, 0.9, 1.0, 1.2]), d = m.v * 1e-3 / (rho * 1e3 * 0.297 * 0.210);
        return { tekst: `Een A4-tje (29,7 cm × 21,0 cm) heeft een massa van ${m.t} g. De dichtheid van het papier is ${fu(rho, 1)}·10³ kg m⁻³.<br>Bereken de dikte van het papier in mm.`, antw: d, dim: 'L', sig: 2, eenheid: 'mm',
          valk: [[m.v / (rho * 1e3 * 0.297 * 0.210), 'Reken gram om naar kg.'], [m.v * 1e-3 / (rho * 1e3 * 29.7 * 21.0), 'Reken cm om naar m.']],
          uitleg: H.uitw([`<i>m</i> = ${H.f(m.v * 1e-3, m.s)} kg, <i>A</i> = 0,297 × 0,210 = 0,0624 m²`, `ρ = ${fu(rho, 1)}·10³ kg m⁻³`], '<i>d</i>', ['<i>V</i> = <i>m</i>/ρ = <i>A</i>·<i>d</i> → <i>d</i> = <i>m</i>/(ρ<i>A</i>)', `<i>d</i> = ${H.f(m.v * 1e-3, m.s)} / (${fu(rho, 1)}·10³ × 0,0624) = ${H.f(d, 3)} m = ${H.f(d * 1e3, 3)} mm`]) }; } },
    { id: 'b-volume', titel: 'Volume uit massa en dichtheid (g cm⁻³)', gen(H) {
        const k = H.kies([['diamant', 3.52], ['grafiet', 2.1], ['transparant aluminium', 3.7], ['silicium', 2.33]]), m = H.n(2.0, 50, 2), V = m.v / k[1];
        return { tekst: `Een stuk ${k[0]} heeft een massa van ${m.t} g. De dichtheid is ${fu(k[1], k[1] === 2.1 || k[1] === 3.7 ? 1 : 2)} g cm⁻³.<br>Bereken het volume in cm³.`, antw: V * 1e-6, dim: 'V', sig: 2, eenheid: 'cm³',
          valk: [[m.v * k[1] * 1e-6, 'Deel de massa door de dichtheid.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} g`, `ρ = ${fu(k[1], 2)} g cm⁻³`], '<i>V</i>', [`<i>V</i> = <i>m</i>/ρ = ${m.t} / ${fu(k[1], 2)} = ${H.f(V, 3)} cm³`]) }; } },
    { id: 'b-staal', titel: 'Massa van een staalplaat', gen(H) {
        const s = W.stof(H, 'ALL', 'rho', ['roestvrij staal', 'messing', 'duraluminium', 'brons']), l = H.n(0.50, 2.0, 2), b = H.n(0.30, 1.0, 2), d = H.n(1.0, 5.0, 2), m = s.w.v * l.v * b.v * d.v * 1e-3;
        return { tekst: `Een plaat ${s.naam} is ${l.t} m lang, ${b.t} m breed en ${d.t} mm dik.<br>Bereken de massa. Zoek de dichtheid op in ${s.tab}.`, antw: m, dim: 'm', sig: sm(l, b, d, s.w), eenheid: 'kg',
          valk: [[s.w.v * l.v * b.v * d.v, 'Reken mm om naar m.']],
          uitleg: H.uitw([`<i>V</i> = ${l.t} × ${b.t} × ${H.f(d.v * 1e-3, d.s)} = ${H.f(l.v * b.v * d.v * 1e-3, 3)} m³`, `ρ = ${s.tekst} (${s.tab})`], '<i>m</i>', [`<i>m</i> = ρ<i>V</i> = ${H.f(s.w.v, s.w.s)} × ${H.f(l.v * b.v * d.v * 1e-3, 3)} = ${H.f(m, 3)} kg`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Eigenschappen van materialen verklaren uit hun structuur.',
    items: [
    { id: 'u01', type: 'twee', v: 'Transparant aluminium heeft een hoger smeltpunt dan ijzer.<br><b>Wat zegt dat over de bindingen tussen de atomen?</b>', o1: ['Die zijn sterker dan in ijzer', 'Die zijn zwakker dan in ijzer'], a1: 0,
      o2: ['Er is meer energie nodig om de bindingen te verbreken', 'Een hoger smeltpunt betekent zachtere bindingen', 'Het smeltpunt hangt alleen van de dichtheid af', 'Zwaardere atomen smelten later'], a2: 0, uitleg: 'Bij smelten komen de deeltjes los van hun plaats; daar is meer energie voor nodig als de bindingen sterker zijn.' },
    { id: 'u02', v: 'Waarom is een nanobuisje (een opgerold laagje grafeen) minder dicht dan grafeen?', o: ['Het buisje is hol: dezelfde massa neemt meer volume in', 'De atomen in het buisje zijn lichter dan die in grafeen', 'Door het oprollen verdwijnt een deel van de atomen', 'Grafeen bevat ook zware atomen'], a: 0, uitleg: 'Een buisje bevat lege ruimte: groter volume bij dezelfde massa → kleinere dichtheid.' },
    { id: 'u03', v: 'Aerogel bestaat voor het grootste deel uit lucht. Een bloem op een plaatje aerogel boven een vlam blijft heel. Welke eigenschappen heeft aerogel?', o: ['Een kleine dichtheid en een kleine warmtegeleidingscoëfficiënt', 'Een grote dichtheid en een grote warmtegeleidingscoëfficiënt', 'Een kleine dichtheid en een grote warmtegeleidingscoëfficiënt', 'Een grote soortelijke warmte en een grote dichtheid'], a: 0, uitleg: 'Veel lucht → kleine dichtheid; de bloem blijft heel → aerogel isoleert goed (kleine λ).' },
    { id: 'u04', type: 'twee', v: 'Aan roestvrij staal (ijzer, chroom en koolstof) wordt nikkel toegevoegd.<br><b>Wat gebeurt er met de dichtheid?</b>', o1: ['Die neemt toe', 'Die neemt af', 'Die blijft gelijk'], a1: 0,
      o2: ['Nikkel heeft een grotere dichtheid dan ijzer, chroom en koolstof', 'Nikkel is een metaal en metalen zijn altijd zwaar', 'Nikkel vult de lege ruimte tussen de atomen op zonder massa toe te voegen', 'Een legering heeft altijd een kleinere dichtheid dan de losse metalen'], a2: 0, uitleg: 'BiNaS 8: nikkel 8,90·10³ kg m⁻³, groter dan ijzer (7,87) en chroom (7,19).' },
    { id: 'u05', v: 'Waarom maak je sieraden niet van zuiver goud?', o: ['Goud is zacht en vervormt makkelijk; met een ander metaal erbij wordt het harder', 'Zuiver goud roest in vochtige lucht; met een ander metaal erbij gebeurt dat niet', 'Zuiver goud glanst niet; pas met een ander metaal erbij gaat het glimmen', 'Zuiver goud geleidt te goed'], a: 0, uitleg: 'Goud is zacht. Een legering (bijv. 18 karaat: 75% goud) is harder.' },
    { id: 'u06', v: 'Waarom vervangen plastic flessen vaak glazen flessen?', o: ['Ze zijn lichter en breken niet', 'Ze zijn beter te recyclen dan glas', 'Ze isoleren slechter', 'Ze zijn zwaarder en dus steviger'], a: 0, uitleg: 'Kunststof is licht en breekt niet; het nadeel is het afval.' },
    { id: 'u07', type: 'twee', v: 'Een computerprocessor wordt heet.<br><b>Wil je voor de behuizing een grote of een kleine warmtegeleidingscoëfficiënt?</b>', o1: ['Een grote', 'Een kleine'], a1: 0,
      o2: ['De warmte moet snel weg kunnen; de warmtestroom is evenredig met λ', 'De warmte moet in de behuizing blijven; dat kan bij een grote λ', 'Bij een kleine λ blijft de processor koel en rekent hij sneller', 'λ maakt niet uit, alleen de massa'], a2: 0, uitleg: 'Grote λ → grote warmtestroom → de warmte wordt snel afgevoerd.' },
    { id: 'u08', type: 'twee', v: 'Dezelfde processor mag bij opwarmen niet vervormen.<br><b>Wil je een grote of een kleine lineaire uitzettingscoëfficiënt?</b>', o1: ['Een kleine', 'Een grote'], a1: 0,
      o2: ['Dan wordt het materiaal bij opwarmen nauwelijks langer', 'Dan geleidt het materiaal de warmte beter naar buiten', 'Dan smelt het materiaal pas bij een hogere temperatuur', 'Dan is het lichter'], a2: 0, uitleg: 'Δ<i>l</i> = <i>l</i>₀αΔ<i>T</i>: kleine α → weinig vervorming.' },
    { id: 'u09', v: 'Bij een gasaansteker druk je op een knop en springt er een vonk over. Hoe ontstaat die?', o: ['De druk vervormt een piëzo-kristal, waardoor er een hoge spanning ontstaat', 'Een batterij laadt een condensator op, die daarna in één keer ontlaadt', 'De wrijving maakt de knop elektrisch geladen, zodat er een vonk overspringt', 'Het gas zelf is elektrisch geladen'], a: 0, uitleg: 'Piëzo-elektrisch effect: druk op het kristal → ladingen verschuiven → spanning → vonk.' },
    { id: 'u10', type: 'twee', v: 'Een onderzoeker schrijft dat een transistor een ‘monolaag grafeen’ bevat.<br><b>Waarom noemt hij dat erbij?</b>', o1: ['Zo is duidelijk dat het om één laag gaat', 'Grafeen bestaat altijd uit meerdere lagen'], a1: 0,
      o2: ['Grafeen is één laagje grafiet; je kunt ook meer lagen maken, dus het is goed om te vermelden', 'Monolaag betekent dat het materiaal stroom geleidt, en grafeen kan ook een isolator zijn', 'Monolaag betekent dat er één laag silicium onder zit, en dat is bij elke transistor anders', 'Grafeen is een vloeistof'], a2: 0, uitleg: 'Grafeen bestaat in principe uit één laag; door ‘monolaag’ te noemen weet je zeker dat het niet om meerdere lagen gaat.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meer stappen: vergelijken van materialen, treksterkte (uitleg in de vraag), laagjes tellen en dichtheid in de nanowereld.',
    templates: [
    { id: 'g-deur', titel: 'Hoeveel lichter is de deur?', steun: ['b-deur'], gen(H) {
        const l = H.kies([1.8, 2.0]), b = H.kies([0.80, 0.90]), d = H.kies([30, 34, 40]), mOud = H.n(100, 140, 3), V = l * b * d * 1e-3 / 4, m = RTA * V, verschil = mOud.v - m;
        return { tekst: `Een kogelwerende deur van ${fu(l, 1)} m × ${fu(b, 2)} m is gemaakt van glas en staal, ${d} mm dik, en heeft een massa van ${mOud.t} kg. Een deur van transparant aluminium (3,7 g cm⁻³) houdt kogels al tegen bij een kwart van die dikte.<br>Bereken hoeveel kg lichter de deur van transparant aluminium is.`, antw: verschil, dim: 'm', sig: 2, eenheid: 'kg', marge: 0.03,
          valk: [[m, 'Dat is de massa van de nieuwe deur; gevraagd is het verschil.'], [mOud.v - RTA * l * b * d * 1e-3, 'De nieuwe deur is maar een kwart zo dik.']],
          uitleg: H.uitw([`<i>V</i> = ${fu(l, 1)} × ${fu(b, 2)} × ${H.f(d * 1e-3, 2)}/4 = ${H.f(V, 3)} m³`, 'ρ = 3,7·10³ kg m⁻³'], 'verschil in massa', [`<i>m</i><sub>nieuw</sub> = ρ<i>V</i> = 3,7·10³ × ${H.f(V, 3)} = ${H.f(m, 3)} kg`, `verschil = ${mOud.t} − ${H.f(m, 3)} = ${H.f(verschil, 3)} kg`]) }; } },
    { id: 'g-nano', titel: 'Hoeveel kracht kan een nanobuisje hebben?', steun: ['b-h'], gen(H) {
        const sig = H.kies([30, 50, 60]), d = H.n(1.0, 3.0, 2), A = Math.PI * (d.v * 1e-9 / 2) ** 2, F = sig * 1e9 * A;
        return { tekst: `De treksterkte van een materiaal is de grootste kracht per m² doorsnede die het kan hebben voordat het breekt: treksterkte = <i>F</i><sub>max</sub>/<i>A</i> (in Pa = N m⁻²). Een koolstof-nanobuisje heeft een treksterkte van ${sig} GPa en een diameter van ${d.t} nm. Beschouw het als een massieve cilinder.<br>Bereken de maximale kracht.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[sig * 1e9 * Math.PI * (d.v * 1e-9) ** 2, 'Gebruik de straal: <i>r</i> = <i>d</i>/2.'], [sig * Math.PI * (d.v * 1e-9 / 2) ** 2, 'Reken GPa om naar Pa (× 10⁹).']],
          uitleg: H.uitw([`treksterkte = ${sig} GPa = ${sig}·10⁹ Pa`, `<i>d</i> = ${d.t} nm → <i>r</i> = ${H.f(d.v * 1e-9 / 2, 2)} m`], '<i>F</i><sub>max</sub>', [`<i>A</i> = π<i>r</i>² = ${H.f(A, 3)} m²`, `<i>F</i><sub>max</sub> = treksterkte × <i>A</i> = ${sig}·10⁹ × ${H.f(A, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-braeon', titel: 'Trekken aan een strip', steun: ['b-papier'], gen(H) {
        const ts = H.kies([4.2e8, 5.0e8]), b = H.n(1.0, 3.0, 2), d = H.n(0.20, 0.60, 2), A = b.v * 1e-2 * d.v * 1e-3, F = ts * A;
        return { tekst: `De treksterkte van een materiaal is de grootste kracht per m² doorsnede voordat het breekt: treksterkte = <i>F</i><sub>max</sub>/<i>A</i>. Een strip kunststof met een treksterkte van ${H.f(ts, 2)} Pa is ${b.t} cm breed en ${d.t} mm dik.<br>Bereken met hoeveel kracht je hoogstens aan de strip kunt trekken.`, antw: F, dim: 'F', sig: 2, eenheid: F > 2e3 ? 'kN' : 'N',
          valk: [[ts * b.v * d.v, 'Reken cm en mm om naar m.'], [ts / A, 'Vermenigvuldig: <i>F</i> = treksterkte × <i>A</i>.']],
          uitleg: H.uitw([`<i>A</i> = ${H.f(b.v * 1e-2, b.s)} × ${H.f(d.v * 1e-3, d.s)} = ${H.f(A, 3)} m²`, `treksterkte = ${H.f(ts, 2)} Pa`], '<i>F</i><sub>max</sub>', [`<i>F</i><sub>max</sub> = treksterkte × <i>A</i> = ${H.f(ts, 2)} × ${H.f(A, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-lagen', titel: 'Hoeveel laagjes grafeen?', steun: ['b-h'], gen(H) {
        const h = 1.7e-10, mA = 4.3e-7, d = H.n(0.10, 2.0, 2), n = d.v * 1e-6 / h;
        return { tekst: `Grafeen heeft een dichtheid van 2,5·10³ kg m⁻³ en een massa van 4,3·10⁻⁷ kg per m². Een potloodstreep is ${d.t} µm dik en bestaat uit op elkaar liggende laagjes grafeen.<br>Bereken uit hoeveel laagjes de streep bestaat. Bereken eerst de dikte van één laagje.`, antw: n, dim: '-', sig: 2,
          valk: [[d.v / h, 'Reken µm om naar m.']],
          uitleg: H.uitw(['ρ = 2,5·10³ kg m⁻³, <i>m</i>/<i>A</i> = 4,3·10⁻⁷ kg m⁻²', `<i>d</i> = ${d.t} µm = ${H.f(d.v * 1e-6, d.s)} m`], 'aantal laagjes', [`<i>h</i> = (<i>m</i>/<i>A</i>)/ρ = 4,3·10⁻⁷ / 2,5·10³ = ${H.f(mA / 2.5e3, 2)} m`, `aantal = ${H.f(d.v * 1e-6, d.s)} / ${H.f(mA / 2.5e3, 2)} = ${H.f(n, 3)}`]) }; } },
    { id: 'g-film', titel: 'Dichtheid van een nanolaagje', steun: ['b-volume'], gen(H) {
        const z = H.kies([30, 36, 40]), h = H.kies([4, 5, 6]), rho = H.kies([9.7e3, 9.68e3]), V = z * z * h * 1e-27, m = H.n(rho * V, rho * V, 2), r = m.v / V;
        return { tekst: `Een vierkant laagje hafniumdioxide is ${z} nm lang en breed en ${h} nm dik. De massa is ${m.t} kg.<br>Bereken de dichtheid van hafniumdioxide.`, antw: r, dim: 'rho', sig: 2, eenheid: 'kg m⁻³',
          valk: [[m.v / (z * z * h), 'Reken nm³ om naar m³ (1 nm³ = 10⁻²⁷ m³).'], [m.v / (z * z * h * 1e-9), '1 nm³ = (10⁻⁹)³ m³ = 10⁻²⁷ m³.']],
          uitleg: H.uitw([`<i>V</i> = ${z} × ${z} × ${h} = ${z * z * h} nm³ = ${H.f(V, 4)} m³`, `<i>m</i> = ${m.t} kg`], 'ρ', [`ρ = <i>m</i>/<i>V</i> = ${m.t} / ${H.f(V, 4)} = ${H.f(r, 3)} kg m⁻³`]) }; } },
    /* VWO-EXTRA */
    { id: 'g-ring', titel: 'Is de ring echt 18 karaat?', steun: ['b-volume'], gen(H) {
        const m = H.n(4.0, 10, 2), Au = 19.3e3, Cu = 8.96e3, V = 0.75 * m.v * 1e-3 / Au + 0.25 * m.v * 1e-3 / Cu, rho = m.v * 1e-3 / V;
        return { tekst: `Een ring van 18-karaats goud (75 massaprocent goud, 25% koper) heeft een massa van ${m.t} g. Neem aan dat het volume gelijk is aan de som van de volumes.<br>Bereken de dichtheid van de ring. Zoek de dichtheden op in BiNaS tabel 8.`, antw: rho, dim: 'rho', sig: 2, eenheid: 'kg m⁻³',
          valk: [[0.75 * Au + 0.25 * Cu, 'Middel niet de dichtheden; bereken eerst de volumes.']],
          uitleg: H.uitw([`<i>m</i><sub>goud</sub> = ${H.f(0.75 * m.v, 3)} g, <i>m</i><sub>koper</sub> = ${H.f(0.25 * m.v, 3)} g`, 'ρ<sub>goud</sub> = 19,3·10³, ρ<sub>koper</sub> = 8,96·10³ kg m⁻³'], 'ρ<sub>ring</sub>', [`<i>V</i> = ${H.f(0.75 * m.v * 1e-3, 3)}/19,3·10³ + ${H.f(0.25 * m.v * 1e-3, 3)}/8,96·10³ = ${H.f(V, 3)} m³`, `ρ = ${H.f(m.v * 1e-3, 3)} / ${H.f(V, 3)} = ${H.f(rho, 3)} kg m⁻³`]) }; } },
    { id: 'g-buckyball', titel: 'Dichtheid van grotere buckyballs', steun: ['b-volume'], gen(H) {
        const k = H.kies([70, 240, 540]), f = k / 60, rho = 1.65 * f / f ** 1.5;
        return { tekst: `Een kristal van C60-buckyballs heeft een dichtheid van 1,65 g cm⁻³. Een buckyball C${k} heeft ${fu(f, 2)} keer zoveel atomen. De atomen zitten even ver uit elkaar, dus het oppervlak is ook ${fu(f, 2)} keer zo groot. Het volume schaalt dan met (oppervlak)<sup>3/2</sup>. Neem aan dat de bollen even dicht gestapeld zijn.<br>Bereken de dichtheid van een kristal van C${k}-buckyballs in g cm⁻³.`, antw: rho * 1e3, dim: 'rho', sig: 2, eenheid: 'g cm⁻³',
          valk: [[1.65 * 1e3, 'De massa groeit evenredig, maar het volume groeit sneller.'], [1.65 * f / f ** 3 * 1e3, 'Het volume groeit met (oppervlak)<sup>3/2</sup>, niet met de derde macht.']],
          uitleg: H.uitw([`massa × ${fu(f, 2)}, oppervlak × ${fu(f, 2)}`, `volume × ${fu(f, 2)}<sup>3/2</sup> = ${fu(f ** 1.5, 2)}`], 'ρ', [`ρ = 1,65 × ${fu(f, 2)} / ${fu(f ** 1.5, 2)} = ${H.f(rho, 3)} g cm⁻³`]) }; } }
    /* /VWO-EXTRA */
  ]}
  ]
};
W.schoon(window.OEFENSETS['v4h6-5']);
})();
