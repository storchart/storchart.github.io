/* Individueel oefenen – HAVO 4 · H2 Elektriciteit · §2.5 Gemengde en sensorschakelingen
   Bron: Polaris natuurkunde havo 4, blz. 66–71. Gebruikt window.H4H2 uit h4-h2-1.js (schakelschema's). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const S = window.H4H2;
const WR = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
const kies3 = () => { const a = WR.slice(); const r = []; for (let i = 0; i < 3; i++) r.push(a.splice(Math.floor(Math.random() * a.length), 1)[0]); return r; };
/* (R,T)-diagram NTC zoals figuur 2.16 / opgave 59: R = R0·e^(−bT) */
const ntc = (R0, b) => T => R0 * Math.exp(-b * T);
const ntcFig = (H, f) => { const p = []; for (let T = 0; T <= 120; T += 2) p.push([T, f(T)]); return H.svgGrafiek({ x: { max: 120, stap: 5, lab: 'T (°C)', elke: 4 }, y: { max: 1400, stap: 50, lab: 'R (Ω)', elke: 4 }, lijnen: [p.filter(q => q[1] <= 1400)] }); };
/* (R,E)-diagram LDR zoals opgave 58: R in kΩ als functie van de verlichtingssterkte in lux */
const ldr = E => 0.75 + 2.6 * Math.exp(-E / 80);
const ldrE = R => -80 * Math.log((R - 0.75) / 2.6);

window.OEFENSETS['h4h2-5'] = {
  titel: '§2.5 Gemengde en sensorschakelingen',
  boek: 'Polaris havo 4, §2.5 (blz. 66–67)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Gemengde schakelingen uitrekenen en de werking van een sensorschakeling.',
    items: [
    { id: 't01', v: 'Wat is een gemengde schakeling?', o: ['Een combinatie van serie- en parallelschakelingen', 'Een schakeling met verschillende soorten weerstanden', 'Een schakeling met een NTC en een LDR', 'Een schakeling met twee spanningsbronnen'], a: 0, uitleg: 'Gemengd: sommige componenten staan in serie, andere parallel.' },
    { id: 't02', v: 'Hoe begin je bij het uitrekenen van de totale weerstand van <i>R</i>₁ en <i>R</i>₂ parallel, met <i>R</i>₃ daarachter in serie?', o: ['Eerst <i>R</i>₁ en <i>R</i>₂ parallel vervangen door <i>R</i>₁,₂', 'Eerst <i>R</i>₂ en <i>R</i>₃ in serie optellen tot <i>R</i>₂,₃', 'Alle drie optellen', 'Alle drie in één keer met 1/<i>R</i> optellen'], a: 0, fb: [null, '<i>R</i>₂ en <i>R</i>₃ staan niet met z’n tweeën in serie.', 'Dat geldt alleen als alles in serie staat.', 'Dat geldt alleen als alles parallel staat.'], uitleg: 'Werk van binnen naar buiten: eerst het parallelle stuk vervangen, daarna in serie optellen (voorbeeld 8).' },
    { id: 't03', v: 'Wat is een (eenvoudige) sensorschakeling?', o: ['Een serieschakeling van een ohmse weerstand en een weerstand die gevoelig is voor een grootheid', 'Een parallelschakeling van een ohmse weerstand en een weerstand die gevoelig is voor een grootheid', 'Een schakeling met alleen een sensor en een lampje', 'Een serieschakeling van een lampje en een regelbare weerstand waarmee je de gevoeligheid instelt'], a: 0, uitleg: 'Sensorschakeling: ohmse weerstand + bijvoorbeeld NTC of LDR in serie op een spanningsbron.' },
    { id: 't04', v: 'Wat is de sensorspanning <i>U</i><sub>sensor</sub>?', o: ['De spanning die de sensorschakeling afgeeft, gemeten over één van de twee weerstanden', 'De spanning die de spanningsbron levert, gemeten over beide weerstanden samen', 'De laagste spanning waarbij de sensor stroom begint door te laten (drempelspanning)', 'De spanning over de draden'], a: 0, uitleg: 'De sensorspanning meet je over de NTC/LDR of over de ohmse weerstand, afhankelijk van wat je wilt.' },
    { id: 't05', v: 'In een sensorschakeling met een NTC wordt het warmer. Wat gebeurt er met de weerstand van de NTC?', o: ['Die neemt af', 'Die neemt toe', 'Die blijft gelijk'], a: 0, uitleg: 'NTC: hogere temperatuur → kleinere weerstand.' },
    { id: 't06', v: 'In een sensorschakeling (NTC + ohmse weerstand <i>R</i> in serie) wordt de NTC-weerstand kleiner. Wat gebeurt er met de stroomsterkte?', o: ['Die neemt toe', 'Die neemt af', 'Die blijft gelijk'], a: 0, uitleg: 'De totale weerstand wordt kleiner bij dezelfde bronspanning → grotere stroom.' },
    { id: 't07', v: 'De stroom in een sensorschakeling wordt groter. Wat gebeurt er met de spanning over de ohmse weerstand <i>R</i>?', o: ['Die neemt toe', 'Die neemt af', 'Die blijft gelijk'], a: 0, uitleg: '<i>U</i><sub>R</sub> = <i>IR</i> met constante <i>R</i>: grotere <i>I</i> → grotere <i>U</i><sub>R</sub>.' },
    { id: 't08', v: 'De spanning over <i>R</i> in een sensorschakeling neemt toe. Wat gebeurt er met de spanning over de NTC?', o: ['Die neemt af', 'Die neemt toe', 'Die blijft gelijk'], a: 0, fb: [null, 'De bronspanning blijft gelijk en wordt verdeeld.', 'Nee: spanningsdeling.'], uitleg: '<i>U</i><sub>tot</sub> = <i>U</i><sub>R</sub> + <i>U</i><sub>NTC</sub> blijft gelijk. Neemt de ene toe, dan neemt de andere af.' },
    { id: 't09', v: 'Welke formule gebruik je om de spanning over de ohmse weerstand in een sensorschakeling te vinden als je <i>U</i><sub>tot</sub> en <i>U</i><sub>sensor</sub> (over de NTC) weet?', o: ['<i>U</i><sub>R</sub> = <i>U</i><sub>tot</sub> − <i>U</i><sub>NTC</sub>', '<i>U</i><sub>R</sub> = <i>U</i><sub>tot</sub> + <i>U</i><sub>NTC</sub>', '<i>U</i><sub>R</sub> = <i>U</i><sub>tot</sub>', '<i>U</i><sub>R</sub> = <i>U</i><sub>NTC</sub>'], a: 0, uitleg: 'Serie: <i>U</i><sub>tot</sub> = <i>U</i><sub>R</sub> + <i>U</i><sub>NTC</sub> (voorbeeld 9).' },
    { id: 't10', v: 'Welke lichtgevoelige weerstand wordt veel gebruikt in een sensorschakeling voor een automatische buitenlamp?', o: ['Een LDR', 'Een NTC', 'Een PTC', 'Een led'], a: 0, uitleg: 'LDR: de weerstand hangt af van de hoeveelheid licht.' },
    { id: 't11', v: 'In welke volgorde reken je de stroommeter uit in voorbeeld 8 (<i>R</i>₁ ∥ <i>R</i>₂, in serie met <i>R</i>₃)?', o: ['<i>R</i>₁,₂ → <i>R</i><sub>tot</sub> → <i>I</i><sub>tot</sub> = <i>U</i><sub>tot</sub>/<i>R</i><sub>tot</sub>', '<i>I</i>₁ → <i>I</i>₂ → <i>I</i>₃ → optellen', '<i>U</i>₃ → <i>R</i><sub>tot</sub> → <i>I</i><sub>tot</sub>', '<i>R</i><sub>tot</sub> = <i>R</i>₁ + <i>R</i>₂ + <i>R</i>₃ → <i>I</i><sub>tot</sub>'], a: 0, uitleg: 'Eerst vervangweerstand van het parallelle stuk, dan totale weerstand, dan wet van Ohm op het geheel.' },
    { id: 't12', v: 'Op een printplaat zitten componenten zowel in serie als parallel. Hoe noem je zo’n schakeling?', o: ['Een gemengde schakeling', 'Een sensorschakeling', 'Een serieschakeling', 'Een parallelschakeling'], a: 0, uitleg: 'Combinatie van serie en parallel = gemengde schakeling.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Totale weerstand van een gemengde schakeling; spanningen en stromen in een sensorschakeling.',
    templates: [
    { id: 'b-R12s3', titel: '<i>R</i><sub>tot</sub>: (<i>R</i>₁ ∥ <i>R</i>₂) + <i>R</i>₃', gen(H) {
        const r = kies3(); const R12 = S.par(r[0], r[1]), R = R12 + r[2];
        const fig = S.schema({ t: 'ser', e: [{ t: 'par', e: [{ t: 'R', l: r[0] + ' Ω', n: 'R₁' }, { t: 'R', l: r[1] + ' Ω', n: 'R₂' }] }, { t: 'R', l: r[2] + ' Ω', n: 'R₃' }] }, {});
        return { tekst: 'Bereken de totale weerstand van de schakeling.', fig, antw: R, dim: 'R', sig: 2, eenheid: 'Ω',
          valk: [[r[0] + r[1] + r[2], 'Je hebt alles in serie opgeteld. <i>R</i>₁ en <i>R</i>₂ staan parallel.']],
          uitleg: H.uitw([`<i>R</i>₁ = ${r[0]} Ω, <i>R</i>₂ = ${r[1]} Ω (parallel)`, `<i>R</i>₃ = ${r[2]} Ω (in serie)`], '<i>R</i><sub>tot</sub>', [`1/<i>R</i>₁,₂ = 1/${r[0]} + 1/${r[1]} → <i>R</i>₁,₂ = ${H.f(R12, 3)} Ω`, `<i>R</i><sub>tot</sub> = <i>R</i>₁,₂ + <i>R</i>₃ = ${H.f(R12, 3)} + ${r[2]} = ${H.f(R, 3)} Ω`]) }; } },
    { id: 'b-R12p3', titel: '<i>R</i><sub>tot</sub>: (<i>R</i>₁ + <i>R</i>₂) ∥ <i>R</i>₃', gen(H) {
        const r = kies3(); const R12 = r[0] + r[1], R = S.par(R12, r[2]);
        const fig = S.schema({ t: 'par', e: [{ t: 'ser', e: [{ t: 'R', l: r[0] + ' Ω', n: 'R₁' }, { t: 'R', l: r[1] + ' Ω', n: 'R₂' }] }, { t: 'R', l: r[2] + ' Ω', n: 'R₃' }] }, {});
        return { tekst: 'Bereken de totale weerstand van de schakeling.', fig, antw: R, dim: 'R', sig: 2, eenheid: 'Ω',
          uitleg: H.uitw([`<i>R</i>₁ = ${r[0]} Ω en <i>R</i>₂ = ${r[1]} Ω in serie`, `<i>R</i>₃ = ${r[2]} Ω parallel daaraan`], '<i>R</i><sub>tot</sub>', [`<i>R</i>₁,₂ = ${r[0]} + ${r[1]} = ${R12} Ω`, `1/<i>R</i><sub>tot</sub> = 1/${R12} + 1/${r[2]} → <i>R</i><sub>tot</sub> = ${H.f(R, 3)} Ω`]) }; } },
    { id: 'b-Itot', titel: 'Stroommeter in een gemengde schakeling (voorbeeld 8)', gen(H) {
        const r = kies3(), U = H.kies([6.0, 9.0, 12, 20, 24]); const R12 = S.par(r[0], r[1]), R = R12 + r[2], I = U / R;
        const fig = S.schema({ t: 'ser', e: [{ t: 'par', e: [{ t: 'R', l: r[0] + ' Ω', n: 'R₁' }, { t: 'R', l: r[1] + ' Ω', n: 'R₂' }] }, { t: 'R', l: r[2] + ' Ω', n: 'R₃' }] }, { bron: H.f(U, 2) + ' V', onder: [{ t: 'A' }] });
        return { tekst: 'Bereken wat de stroommeter in de schakeling aangeeft.', fig, antw: I, dim: 'Ia', sig: 2, eenheid: H.kies(['A', 'mA']),
          uitleg: H.uitw([`<i>R</i>₁ = ${r[0]} Ω, <i>R</i>₂ = ${r[1]} Ω, <i>R</i>₃ = ${r[2]} Ω`, `<i>U</i><sub>tot</sub> = ${H.f(U, 2)} V`], '<i>I</i><sub>tot</sub>', [`<i>R</i>₁,₂ = 1/(1/${r[0]} + 1/${r[1]}) = ${H.f(R12, 3)} Ω`, `<i>R</i><sub>tot</sub> = ${H.f(R12, 3)} + ${r[2]} = ${H.f(R, 3)} Ω`, `<i>I</i><sub>tot</sub> = ${H.f(U, 2)} / ${H.f(R, 3)} = ${H.f(I, 3)} A`]) }; } },
    { id: 'b-UR', titel: 'Spanning over de ohmse weerstand in een sensorschakeling', gen(H) {
        const U = H.kies([5.0, 6.0, 9.0, 12]), Us = H.n(0.5, Math.min(9.5, U - 0.5), 2), sens = H.kies(['NTC', 'LDR']); const UR = U - Us.v;
        return { tekst: `Een sensorschakeling bestaat uit een ${sens} en een ohmse weerstand <i>R</i> in serie op ${H.f(U, 2)} V. Over de ${sens} staat ${Us.t} V.<br>Bereken de spanning over <i>R</i>.`, antw: UR, dim: 'U', sig: 2, eenheid: 'V',
          uitleg: H.uitw([`<i>U</i><sub>tot</sub> = ${H.f(U, 2)} V`, `<i>U</i><sub>${sens}</sub> = ${Us.t} V`], '<i>U</i><sub>R</sub>', [`Serie: <i>U</i><sub>R</sub> = <i>U</i><sub>tot</sub> − <i>U</i><sub>${sens}</sub> = ${H.f(U, 2)} − ${Us.t} = ${H.f(UR, 3)} V`]) }; } },
    { id: 'b-Isens', titel: 'Stroom in een sensorschakeling', gen(H) {
        const UR = H.n(0.40, 4.5, 2), R = H.kies([[82, 'Ω', 82], [150, 'Ω', 150], [1.2, 'kΩ', 1200], [2.5, 'kΩ', 2500], [4.7, 'kΩ', 4700]]); const I = UR.v / R[2];
        return { tekst: `In een sensorschakeling staat over de ohmse weerstand van ${H.f(R[0], 2)} ${R[1]} een spanning van ${UR.t} V.<br>Bereken de stroomsterkte in de schakeling.`, antw: I, dim: 'Ia', sig: 2, eenheid: 'mA',
          uitleg: H.uitw([`<i>U</i><sub>R</sub> = ${UR.t} V`, `<i>R</i> = ${H.f(R[0], 2)} ${R[1]} = ${R[2]} Ω`], '<i>I</i>', [`<i>I</i> = <i>U</i><sub>R</sub>/<i>R</i> = ${UR.t} / ${R[2]} = ${H.f(I, 3)} A`, '<span class="let">In serie is dit ook de stroom door de sensor.</span>']) }; } },
    { id: 'b-Rsens', titel: 'Weerstand van de sensor', gen(H) {
        const Us = H.n(0.50, 4.5, 2), I = H.n(0.50, 8.0, 2), sens = H.kies(['NTC', 'LDR']); const R = Us.v / (I.v / 1000);
        return { tekst: `Over de ${sens} in een sensorschakeling staat ${Us.t} V. De stroomsterkte is ${I.t} mA.<br>Bereken de weerstand van de ${sens}.`, antw: R, dim: 'R', sig: 2, eenheid: H.kies(['Ω', 'kΩ']),
          uitleg: H.uitw([`<i>U</i><sub>${sens}</sub> = ${Us.t} V`, `<i>I</i> = ${I.t} mA = ${H.f(I.v / 1000, 2)} A`], `<i>R</i><sub>${sens}</sub>`, [`<i>R</i> = <i>U</i>/<i>I</i> = ${Us.t} / ${H.f(I.v / 1000, 2)} = ${H.f(R, 3)} Ω`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Hoe reageert een sensorschakeling? Waar sluit je de sensorspanning af? Stromen in gemengde schakelingen.',
    items: [
    { id: 'u01', type: 'twee', v: 'Thermostaat: NTC en ohmse weerstand <i>R</i> in serie; de sensorspanning wordt over de NTC gemeten. Het wordt warmer.<br><b>Wat gebeurt er met de sensorspanning?</b>', o1: ['Die neemt af', 'Die neemt toe', 'Die blijft gelijk'], a1: 0,
      o2: ['<i>R</i><sub>NTC</sub> neemt af → <i>I</i> groter → <i>U</i><sub>R</sub> groter → <i>U</i><sub>NTC</sub> = <i>U</i><sub>tot</sub> − <i>U</i><sub>R</sub> kleiner', '<i>R</i><sub>NTC</sub> neemt toe → de NTC krijgt een groter deel van de bronspanning', '<i>R</i><sub>NTC</sub> neemt af → <i>I</i> kleiner → <i>U</i><sub>NTC</sub> = <i>IR</i> kleiner', 'De bronspanning neemt af'], a2: 0,
      fb1: [null, 'Denk aan spanningsdeling.', 'De weerstand van de NTC verandert.'], fb2: [null, 'Kleinere weerstand in serie → kleiner deel van de spanning.', 'De stroom neemt juist toe.', 'De bron blijft gelijk.'], uitleg: 'In serie krijgt de kleinste weerstand het kleinste deel van de spanning. De NTC wordt kleiner → <i>U</i><sub>NTC</sub> daalt.' },
    { id: 'u02', type: 'twee', v: 'LDR en ohmse weerstand <i>R</i> in serie. Er valt meer licht op de LDR.<br><b>Wat gebeurt er met de spanning over <i>R</i>?</b>', o1: ['Die neemt toe', 'Die neemt af', 'Die blijft gelijk'], a1: 0,
      o2: ['<i>R</i><sub>LDR</sub> neemt af, de stroom neemt toe en <i>U</i><sub>R</sub> = <i>IR</i> neemt toe', '<i>R</i><sub>LDR</sub> neemt toe, de stroom neemt af en <i>U</i><sub>R</sub> neemt af', 'De LDR neemt een groter deel van de bronspanning voor zijn rekening', '<i>R</i> verandert, dus <i>U</i><sub>R</sub> ook'], a2: 0,
      fb1: [null, 'De stroom neemt toe.', 'De LDR verandert, dus de verdeling ook.'], fb2: [null, 'Andersom.', 'Juist minder.', '<i>R</i> is ohms: die verandert niet.'], uitleg: 'Meer licht → LDR kleiner → stroom groter → spanning over <i>R</i> groter (en over de LDR kleiner).' },
    { id: 'u03', type: 'twee', v: 'Een zonnescherm moet omlaag als er véél licht is. Dat gebeurt als de sensorspanning <b>boven</b> 3,0 V komt. De schakeling: LDR + ohmse weerstand <i>R</i> in serie.<br><b>Over welke component moet je de sensorspanning meten?</b>', o1: ['Over <i>R</i>', 'Over de LDR'], a1: 0,
      o2: ['Bij meer licht neemt de spanning over <i>R</i> toe', 'Bij meer licht neemt de spanning over de LDR toe', 'De LDR is de sensor, dus daar meet je altijd', 'Over <i>R</i> verandert de spanning niet'], a2: 0,
      fb1: [null, 'Over de LDR daalt de spanning bij meer licht.'], fb2: [null, 'Andersom: de LDR wordt kleiner.', 'Je kiest de plek waar de spanning de goede kant op verandert.', 'Die verandert wel, door de stroom.'], uitleg: 'Je wilt een spanning die <b>stijgt</b> bij meer licht: dat is de spanning over de ohmse weerstand.' },
    { id: 'u04', type: 'twee', v: 'Een temperatuursensor moet bij een <b>hogere</b> temperatuur een <b>hogere</b> spanning geven. De schakeling: NTC + ohmse weerstand in serie.<br><b>Waarover meet je de sensorspanning?</b>', o1: ['Over de ohmse weerstand', 'Over de NTC zelf'], a1: 0,
      o2: ['Bij hogere temperatuur wordt de NTC kleiner en neemt de spanning over de ohmse weerstand toe', 'Bij hogere temperatuur wordt de NTC groter en neemt de spanning over de NTC dus ook toe', 'Over de NTC meet je de temperatuur direct, want die weerstand reageert zelf op de warmte', 'Over de ohmse weerstand blijft de spanning gelijk'], a2: 0,
      fb1: [null, 'Over de NTC daalt de spanning juist.'], fb2: [null, 'Die daalt juist.', 'Je meet altijd een spanning.', 'De stroom verandert, dus <i>U</i><sub>R</sub> ook.'], uitleg: 'Warmer → NTC kleiner → <i>U</i><sub>NTC</sub> daalt en <i>U</i><sub>R</sub> stijgt.' },
    { id: 'u05', type: 'twee', v: 'Een lichtpoort telt mensen: een infraroodstraal valt op een LDR in een sensorschakeling. Iemand loopt door de straal.<br><b>Wat gebeurt er met de weerstand van de LDR?</b>', o1: ['Die neemt kort toe', 'Die neemt kort af', 'Die verandert niet'], a1: 0,
      o2: ['Er valt even geen licht op de LDR', 'Een persoon geeft extra licht', 'Een LDR reageert op warmte van de persoon', 'De straal wordt sterker'], a2: 0,
      fb1: [null, 'Minder licht → grotere weerstand.', 'Er verandert wel iets.'], fb2: [null, 'Nee.', 'Dat is een NTC.', 'Nee, hij wordt onderbroken.'], uitleg: 'Straal onderbroken → donker → LDR groter → de spanningen in de schakeling veranderen even: een spanningspuls.' },
    { id: 'u06', type: 'twee', v: 'Gemengde schakeling: <i>R</i>₁ = 2,2 kΩ en <i>R</i>₂ = 0,78 kΩ staan parallel; samen staan ze in serie met <i>R</i>₃ = 350 Ω.<br><b>Door welke weerstand loopt de grootste stroom?</b>', o1: ['<i>R</i>₃', '<i>R</i>₂', '<i>R</i>₁'], a1: 0,
      o2: ['Door <i>R</i>₃ gaat de totale stroom; die verdeelt zich daarna over <i>R</i>₁ en <i>R</i>₂', 'De kleinste weerstand laat de meeste stroom door, en <i>R</i>₃ is het kleinst', '<i>R</i>₂ is kleiner dan <i>R</i>₁, dus loopt door <i>R</i>₂ de grootste stroom van alle drie', 'Door de grootste weerstand loopt de meeste stroom'], a2: 0,
      fb1: [null, '<i>R</i>₂ krijgt maar een deel van de totale stroom.', '<i>R</i>₁ krijgt de kleinste stroom.'], fb2: [null, 'Alleen binnen een parallelschakeling.', 'Dat geldt tussen <i>R</i>₁ en <i>R</i>₂, niet voor <i>R</i>₃.', 'Andersom.'], uitleg: '<i>R</i>₃ zit in de hoofdleiding: <i>I</i>₃ = <i>I</i>₁ + <i>I</i>₂. De kleinste stroom gaat door <i>R</i>₁ (grootste weerstand parallel).' },
    { id: 'u07', type: 'twee', v: 'In een schakeling staan <i>R</i>₁ en <i>R</i>₂ parallel, met <i>R</i>₃ in serie. Je zet er een extra weerstand parallel bij <i>R</i>₁ en <i>R</i>₂.<br><b>Wat gebeurt er met de spanning over <i>R</i>₃?</b>', o1: ['Die neemt toe', 'Die neemt af', 'Die blijft gelijk'], a1: 0,
      o2: ['Het parallelle blok wordt kleiner, dus de totale stroom en <i>U</i>₃ = <i>I</i>·<i>R</i>₃ nemen toe', 'Er komt een weerstand bij, dus de totale weerstand neemt toe en de stroom neemt af', 'Parallel blijft de spanning altijd gelijk', '<i>R</i>₃ verandert niet, dus de spanning <i>U</i>₃ over deze weerstand verandert ook niet'], a2: 0,
      fb1: [null, 'Kijk naar de totale stroom.', 'De stroom door <i>R</i>₃ verandert.'], fb2: [null, 'Parallel erbij maakt de weerstand kleiner.', 'Dat geldt niet voor <i>R</i>₃, die in serie staat.', 'De stroom erdoor verandert.'], uitleg: 'Extra tak → blok kleiner → <i>R</i><sub>tot</sub> kleiner → <i>I</i><sub>tot</sub> groter → <i>U</i>₃ groter (en de spanning over het blok kleiner).' },
    { id: 'u08', type: 'twee', v: 'Een NTC en een ohmse weerstand staan in serie. Bij 20 °C is de NTC-weerstand gelijk aan <i>R</i>.<br><b>Hoe groot is dan de spanning over de NTC vergeleken met de bronspanning?</b>', o1: ['De helft', 'Even groot', 'Nul', 'Twee keer zo groot'], a1: 0,
      o2: ['Gelijke weerstanden in serie krijgen elk de helft van de spanning', 'In serie staat over elke component de volledige bronspanning', 'Een NTC heeft bij 20 °C geen weerstand', 'In serie tellen de spanningen op, tot twee keer de bronspanning'], a2: 0,
      fb1: [null, 'Dat geldt parallel.', 'De NTC heeft wel weerstand.', 'Dat kan niet.'], fb2: [null, 'Dat geldt parallel.', 'Nee.', 'Ze tellen op tot de bronspanning.'], uitleg: 'Spanningsdeling: gelijke weerstanden → gelijke spanningen → elk de helft.' },
    { id: 'u09', type: 'twee', v: 'Een sensorschakeling met een NTC: de verwarming gaat aan als de sensorspanning over de NTC <b>boven</b> 4,4 V komt.<br><b>Gaat de verwarming aan als het kouder of als het warmer wordt?</b>', o1: ['Als het kouder wordt', 'Als het warmer wordt'], a1: 0,
      o2: ['Kouder → NTC groter → groter deel van de spanning over de NTC', 'Warmer → NTC groter → groter deel van de spanning over de NTC', 'Warmer → er loopt minder stroom → meer spanning over de NTC', 'De NTC-spanning hangt niet van de temperatuur af'], a2: 0,
      fb1: [null, 'Warmer → NTC kleiner → minder spanning.'], fb2: [null, 'Een NTC wordt kleiner bij hogere temperatuur.', 'Juist meer stroom.', 'Die hangt er juist wel van af.'], uitleg: 'Kouder → <i>R</i><sub>NTC</sub> groter → <i>U</i><sub>NTC</sub> groter → boven 4,4 V gaat de verwarming aan. Logisch voor een thermostaat.' },
    { id: 'u10', type: 'twee', v: 'Om een NTC te beschermen mag er maar een kleine stroom door. Je kiest de ohmse weerstand <i>R</i> in serie.<br><b>Moet <i>R</i> dan groot of klein zijn?</b>', o1: ['Groot', 'Klein'], a1: 0,
      o2: ['Een grotere totale weerstand geeft bij dezelfde spanning een kleinere stroom', 'Een kleine weerstand houdt de stroom tegen, zodat de NTC niet te warm wordt', 'In serie maakt <i>R</i> niet uit voor de stroom', 'Een grote <i>R</i> maakt de spanning van de bron zelf kleiner, en de stroom niet'], a2: 0,
      fb1: [null, 'Een kleine weerstand laat juist veel stroom door.'], fb2: [null, 'Andersom.', 'Juist wel.', 'De bron blijft gelijk.'], uitleg: '<i>I</i> = <i>U</i><sub>tot</sub>/(<i>R</i> + <i>R</i><sub>NTC</sub>): grotere <i>R</i> → kleinere stroom.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Sensorschakelingen met (R,T)- en (R,E)-diagrammen, stromen in gemengde schakelingen.',
    templates: [
    { id: 'g-vb9', titel: 'Thermostaat: bij welke temperatuur? (voorbeeld 9)', steun: ['b-UR', 'b-Isens', 'b-Rsens'], gen(H) {
        const R0 = H.kies([1100, 1200]), b = H.kies([0.028, 0.03]), f = ntc(R0, b), R = H.kies([47, 68, 82, 100, 120]), U = 5.0;
        const T = H.int(4, 16) * 5, Rn = f(T), Un = U * Rn / (Rn + R), Unr = H.n(Un, Un, 2); const UR = U - Unr.v, I = UR / R, Rw = Unr.v / I, Tw = Math.log(R0 / Rw) / b;
        if (UR < 0.3 || Tw < 15 || Tw > 100) return this.gen(H);
        return { tekst: `Een thermostaat bestaat uit een NTC en een ohmse weerstand <i>R</i> = ${R} Ω in serie op 5,0 V. De sensorspanning wordt over de NTC gemeten. De verwarming gaat aan als de sensorspanning ${Unr.t} V of meer is. Het diagram geeft de weerstand van de NTC.<br>Bepaal de temperatuur waarbij de verwarming aangaat.`, fig: ntcFig(H, f), antw: Tw, dim: 'tC', sig: 2, eenheid: '°C', marge: 0.07,
          uitleg: H.uitw(['<i>U</i><sub>tot</sub> = 5,0 V', `<i>U</i><sub>NTC</sub> = ${Unr.t} V`, `<i>R</i> = ${R} Ω`], '<i>T</i>', [`<i>U</i><sub>R</sub> = 5,0 − ${Unr.t} = ${H.f(UR, 2)} V`, `<i>I</i> = <i>U</i><sub>R</sub>/<i>R</i> = ${H.f(UR, 2)} / ${R} = ${H.f(I, 3)} A`, `<i>R</i><sub>NTC</sub> = ${Unr.t} / ${H.f(I, 3)} = ${H.f(Rw, 3)} Ω`, `Aflezen bij ${H.f(Rw, 2)} Ω: <i>T</i> ≈ ${H.f(Tw, 2)} °C`, '<span class="let">Aflezen: je antwoord mag 7% afwijken.</span>']) }; } },
    { id: 'g-59', titel: 'Omgevingstemperatuur met een NTC (opgave 59)', steun: ['b-UR', 'b-Rsens'], gen(H) {
        const R0 = 1200, b = H.kies([0.03, 0.032]), f = ntc(R0, b), R = H.kies([1.0, 1.2, 1.5]), U = 5.0;
        const T = H.int(4, 14) * 5, Rn = f(T), I = U / (Rn + R * 1000), Ir = H.n(I * 1000, I * 1000, 2); const UR = Ir.v / 1000 * R * 1000, Un = U - UR, Rw = Un / (Ir.v / 1000), Tw = Math.log(R0 / Rw) / b;
        if (Un < 0.3 || Rw > 1300 || Tw < 15 || Tw > 100) return this.gen(H);
        const fig = S.schema({ t: 'ser', e: [{ t: 'ntc', n: 'NTC' }, { t: 'R', l: H.f(R, 2) + ' kΩ', n: 'R' }] }, { bron: '5,0 V' });
        return { tekst: `Een weerstand van ${H.f(R, 2)} kΩ staat in serie met een NTC op 5,0 V. De stroomsterkte is ${Ir.t} mA. Het (<i>R</i>,<i>T</i>)-diagram van de NTC staat hieronder.<br>Bepaal de temperatuur van de NTC.`, fig: fig + '<br>' + ntcFig(H, f), antw: Tw, dim: 'tC', sig: 2, eenheid: '°C', marge: 0.08,
          uitleg: H.uitw([`<i>R</i> = ${H.f(R, 2)} kΩ = ${R * 1000} Ω`, `<i>I</i> = ${Ir.t} mA`, '<i>U</i><sub>tot</sub> = 5,0 V'], '<i>T</i>', [`<i>U</i><sub>R</sub> = <i>IR</i> = ${H.f(Ir.v / 1000, 2)} × ${R * 1000} = ${H.f(UR, 3)} V`, `<i>U</i><sub>NTC</sub> = 5,0 − ${H.f(UR, 3)} = ${H.f(Un, 3)} V`, `<i>R</i><sub>NTC</sub> = ${H.f(Un, 3)} / ${H.f(Ir.v / 1000, 2)} = ${H.f(Rw, 3)} Ω`, `Aflezen: <i>T</i> ≈ ${H.f(Tw, 2)} °C`, '<span class="let">Aflezen: je antwoord mag 8% afwijken.</span>']) }; } },
    { id: 'g-ldr', titel: 'Zonnescherm met een LDR (opgave 58)', steun: ['b-UR', 'b-Isens'], gen(H) {
        const U = 5.0, R = H.kies([2.0, 2.5, 3.0]), Us = H.kies([2.5, 3.0, 3.5]); const I = Us / (R * 1000), Rl = (U - Us) / I / 1000, E = ldrE(Rl);
        if (!(E > 25 && E < 280)) return this.gen(H);
        const p = []; for (let x = 10; x <= 300; x += 5) p.push([x, ldr(x)]);
        const fig = H.svgGrafiek({ x: { max: 300, stap: 10, lab: 'E (lux)', elke: 5 }, y: { max: 3.5, stap: 0.1, lab: 'R (kΩ)', elke: 5 }, lijnen: [p] });
        const wat = H.kies(['I', 'E']);
        const tk = `Een LDR en een ohmse weerstand van ${H.f(R, 3)} kΩ staan in serie op 5,0 V. De sensorspanning wordt over de ohmse weerstand gemeten. Het zonnescherm gaat omlaag als de sensorspanning boven ${H.f(Us, 2)} V komt.`;
        if (wat === 'I') return { tekst: tk + '<br>Bereken de stroomsterkte op het moment dat het zonnescherm omlaag gaat.', antw: I, dim: 'Ia', sig: 2, eenheid: 'mA',
          uitleg: H.uitw([`<i>U</i><sub>R</sub> = ${H.f(Us, 2)} V`, `<i>R</i> = ${H.f(R, 3)} kΩ = ${R * 1000} Ω`], '<i>I</i>', [`<i>I</i> = <i>U</i><sub>R</sub>/<i>R</i> = ${H.f(Us, 2)} / ${R * 1000} = ${H.f(I, 3)} A`]) };
        return { tekst: tk + ' Het diagram geeft de weerstand van de LDR.<br>Bepaal de verlichtingssterkte waarbij het zonnescherm omlaag gaat.', fig, antw: E, dim: 'lux', sig: 2, eenheid: 'lux', marge: 0.1,
          uitleg: H.uitw([`<i>U</i><sub>tot</sub> = 5,0 V, <i>U</i><sub>R</sub> = ${H.f(Us, 2)} V`, `<i>R</i> = ${R * 1000} Ω`], '<i>E</i>', [`<i>I</i> = ${H.f(Us, 2)} / ${R * 1000} = ${H.f(I, 3)} A`, `<i>U</i><sub>LDR</sub> = 5,0 − ${H.f(Us, 2)} = ${H.f(U - Us, 2)} V`, `<i>R</i><sub>LDR</sub> = ${H.f(U - Us, 2)} / ${H.f(I, 3)} = ${H.f(Rl * 1000, 3)} Ω = ${H.f(Rl, 3)} kΩ`, `Aflezen: <i>E</i> ≈ ${H.f(E, 2)} lux`, '<span class="let">Aflezen: je antwoord mag 10% afwijken.</span>']) }; } },
    { id: 'g-tak', titel: 'Stroom door één parallelle weerstand', steun: ['b-Itot'], gen(H) {
        const r = kies3(), U = H.kies([9.0, 12, 20, 24]), k = H.int(0, 1); const R12 = S.par(r[0], r[1]), R = R12 + r[2], I = U / R, U12 = I * R12, Ik = U12 / r[k];
        const fig = S.schema({ t: 'ser', e: [{ t: 'par', e: [{ t: 'R', l: r[0] + ' Ω', n: 'R₁' }, { t: 'R', l: r[1] + ' Ω', n: 'R₂' }] }, { t: 'R', l: r[2] + ' Ω', n: 'R₃' }] }, { bron: H.f(U, 2) + ' V' });
        return { tekst: `Bereken de stroomsterkte door <i>R</i>${k ? '₂' : '₁'} (${r[k]} Ω).`, fig, antw: Ik, dim: 'Ia', sig: 2, eenheid: H.kies(['A', 'mA']),
          valk: [[I, 'Dat is de totale stroom. Die verdeelt zich over <i>R</i>₁ en <i>R</i>₂.'], [U / r[k], 'Over <i>R</i>' + (k ? '₂' : '₁') + ' staat niet de volle bronspanning: een deel staat over <i>R</i>₃.']],
          uitleg: H.uitw([`<i>R</i>₁ = ${r[0]} Ω, <i>R</i>₂ = ${r[1]} Ω, <i>R</i>₃ = ${r[2]} Ω`, `<i>U</i><sub>tot</sub> = ${H.f(U, 2)} V`], `<i>I</i>${k ? '₂' : '₁'}`, [`<i>R</i>₁,₂ = ${H.f(R12, 3)} Ω, <i>R</i><sub>tot</sub> = ${H.f(R, 3)} Ω`, `<i>I</i><sub>tot</sub> = ${H.f(U, 2)} / ${H.f(R, 3)} = ${H.f(I, 3)} A`, `<i>U</i>₁,₂ = <i>I</i><sub>tot</sub>·<i>R</i>₁,₂ = ${H.f(I, 3)} × ${H.f(R12, 3)} = ${H.f(U12, 3)} V`, `<i>I</i>${k ? '₂' : '₁'} = ${H.f(U12, 3)} / ${r[k]} = ${H.f(Ik, 3)} A`]) }; } },
    { id: 'g-56', titel: 'Onbekende weerstand in een gemengde schakeling (opgave 56)', steun: ['b-R12p3'], gen(H) {
        const R2 = H.kies([4.7, 5.6, 6.8]), R3 = H.kies([3.3, 3.9, 4.7]), R = H.kies([1.5, 2.2, 3.3]), U = H.kies([12, 24]); const It = U / R3 + U / (R + R2), Itr = H.n(It, It, 2);
        const I1 = Itr.v - U / R3; if (I1 < 0.3 * Itr.v) return this.gen(H);
        const Rw = U / I1 - R2;
        const fig = S.schema({ t: 'par', e: [{ t: 'ser', e: [{ t: 'R', l: 'R', n: '' }, { t: 'R', l: H.f(R2, 2) + ' Ω' }] }, { t: 'R', l: H.f(R3, 2) + ' Ω' }] }, { bron: U + ' V', onder: [{ t: 'A', l: Itr.t + ' A' }] });
        return { tekst: 'Bereken de waarde van de onbekende weerstand <i>R</i>.', fig, antw: Rw, dim: 'R', sig: 2, eenheid: 'Ω', marge: 0.05,
          uitleg: H.uitw([`<i>U</i> = ${U} V, <i>I</i><sub>tot</sub> = ${Itr.t} A`, `${H.f(R3, 2)} Ω parallel aan (<i>R</i> + ${H.f(R2, 2)} Ω)`], '<i>R</i>', [`<i>I</i> door ${H.f(R3, 2)} Ω = ${U} / ${H.f(R3, 2)} = ${H.f(U / R3, 3)} A`, `<i>I</i> door de andere tak = ${Itr.t} − ${H.f(U / R3, 3)} = ${H.f(I1, 3)} A`, `<i>R</i> + ${H.f(R2, 2)} = ${U} / ${H.f(I1, 3)} = ${H.f(U / I1, 3)} Ω`, `<i>R</i> = ${H.f(U / I1, 3)} − ${H.f(R2, 2)} = ${H.f(Rw, 3)} Ω`]) }; } },
    { id: 'g-Rmin', titel: 'Kleinste weerstand om een NTC te beschermen', steun: ['b-Isens'], gen(H) {
        const U = H.kies([5.0, 6.0, 9.0]), Rn = H.kies([1.5, 2.2, 3.3]), I = H.kies([0.30, 0.40, 0.50]); const Rt = U / (I / 1000), R = Rt - Rn * 1000;
        return { tekst: `Een NTC (bij 25 °C: <i>R</i><sub>NTC</sub> = ${H.f(Rn, 2)} kΩ) staat in serie met een ohmse weerstand <i>R</i> op ${H.f(U, 2)} V. Door de NTC mag bij 25 °C hoogstens ${H.f(I, 2)} mA lopen.<br>Bereken de kleinste waarde die <i>R</i> mag hebben.`, antw: R, dim: 'R', sig: 2, eenheid: 'kΩ',
          valk: [[Rt, 'Dat is de totale weerstand. Trek de weerstand van de NTC er nog af.']],
          uitleg: H.uitw([`<i>U</i> = ${H.f(U, 2)} V, <i>I</i><sub>max</sub> = ${H.f(I, 2)} mA`, `<i>R</i><sub>NTC</sub> = ${H.f(Rn, 2)} kΩ`], '<i>R</i><sub>min</sub>', [`<i>R</i><sub>tot</sub> = <i>U</i>/<i>I</i> = ${H.f(U, 2)} / ${H.f(I / 1000, 2)} = ${H.f(Rt, 3)} Ω`, `<i>R</i> = ${H.f(Rt, 3)} − ${Rn * 1000} = ${H.f(R, 3)} Ω`]) }; } },
    { id: 'g-combi', titel: 'Welke schakeling hoort bij deze totale weerstand? (opgave 55)', gen(H) {
        const a = H.kies([[5.0, 8.0, 10], [4.0, 6.0, 12], [10, 15, 30], [3.0, 6.0, 9.0]]); const f = x => H.f(x, 2) + ' Ω';
        const opties = [[0, 1, 2], [1, 0, 2], [2, 0, 1]].map(([s, p1, p2]) => ({ R: a[s] + S.par(a[p1], a[p2]), t: `${f(a[s])} in serie met (${f(a[p1])} ∥ ${f(a[p2])})` }));
        const k = H.int(0, 2), goed = opties[k], fout = opties.filter((_, i) => i !== k);
        return { mc: true, v: `Je hebt drie weerstanden: ${a.map(f).join(', ')}. Je wilt een totale weerstand van ${H.f(goed.R, 3)} Ω.<br><b>Hoe schakel je ze?</b> (∥ = parallel)`,
          o: [goed.t, fout[0].t, fout[1].t, 'Alle drie in serie'],
          uitleg: `Reken elke mogelijkheid uit: ${opties.map(o => o.t + ' → ' + H.f(o.R, 3) + ' Ω').join('; ')}. Alle drie in serie: ${H.f(a[0] + a[1] + a[2], 3)} Ω.` }; } }
  ]}
  ]
};
})();
