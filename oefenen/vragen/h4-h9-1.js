/* Individueel oefenen – HAVO · H9 Elektriciteit 2 · §9.1 Elektrisch vermogen
   Bron: Polaris natuurkunde havo 5, hoofdstuk 9 (blz. 98–99), opgaven 1–10.
   Gebruikt window.H4H2 uit h4-h2-1.js (schakelschema's): laad H2 vóór H9. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const S = window.H4H2;
const sub = ['₁', '₂', '₃'];
const WR = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82, 100, 120, 150];
const kiesR = n => { const a = WR.slice(), r = []; for (let i = 0; i < n; i++) r.push(a.splice(Math.floor(Math.random() * a.length), 1)[0]); return r; };
const APP = [['een waterkoker', 1800, 2400], ['een stofzuiger', 600, 1200], ['een föhn', 1000, 2000], ['een strijkijzer', 1200, 2400], ['een magnetron', 700, 1300], ['een broodrooster', 700, 1000], ['een wasmachine', 1800, 2800]];
const app = H => { const a = H.kies(APP); return { naam: a[0], P: H.int(a[1] / 50, a[2] / 50) * 50 }; };
const Pt = P => P >= 1000 ? (P / 1000).toFixed(P % 100 ? 2 : 1).replace('.', ',') + ' kW' : P + ' W';
const sigP = P => String(P).replace(/0+$/, '').length || 1;

window.OEFENSETS['h4h9-1'] = {
  titel: '§9.1 Elektrisch vermogen',
  boek: 'Polaris havo 5, §9.1 (blz. 98–99)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Serie, parallel en gemengd (herhaling), elektrisch vermogen, P = UI en E = Pt.',
    items: [
    { id: 't01', v: 'Wat geldt voor de stroomsterkte in een serieschakeling?', o: ['Die is in elke component even groot', 'Die verdeelt zich over de componenten', 'Die is het grootst bij de grootste weerstand', 'Die wordt kleiner na elke component'], a: 0, fb: [null, 'Dat is parallel.', 'Nee: in serie is er maar één stroomkring.', 'Stroom raakt niet op.'], uitleg: 'Serie: <i>I</i><sub>tot</sub> = <i>I</i>₁ = <i>I</i>₂ = <i>I</i>₃.' },
    { id: 't02', v: 'Wat geldt voor de spanning in een serieschakeling?', o: ['<i>U</i><sub>tot</sub> = <i>U</i>₁ + <i>U</i>₂ + <i>U</i>₃', '<i>U</i><sub>tot</sub> = <i>U</i>₁ = <i>U</i>₂ = <i>U</i>₃', 'Over elke component staat de bronspanning', 'De spanning is omgekeerd evenredig met de weerstand'], a: 0, fb: [null, 'Dat geldt parallel.', 'Dat geldt parallel.', 'In serie zijn de spanningen juist evenredig met de weerstanden.'], uitleg: 'Serie: de bronspanning wordt verdeeld over de componenten.' },
    { id: 't03', v: 'Hoe bereken je de totale weerstand van een parallelschakeling?', o: ['1/<i>R</i><sub>tot</sub> = 1/<i>R</i>₁ + 1/<i>R</i>₂ + 1/<i>R</i>₃', '<i>R</i><sub>tot</sub> = <i>R</i>₁ + <i>R</i>₂ + <i>R</i>₃', '<i>R</i><sub>tot</sub> = 1/<i>R</i>₁ + 1/<i>R</i>₂ + 1/<i>R</i>₃', '<i>R</i><sub>tot</sub> = <i>U</i><sub>tot</sub> · <i>I</i><sub>tot</sub>'], a: 0, fb: [null, 'Dat is serie.', 'Vergeet niet aan het eind nog om te keren.', 'Wet van Ohm: <i>R</i> = <i>U</i>/<i>I</i>.'], uitleg: 'Parallel: 1/<i>R</i><sub>tot</sub> = som van 1/<i>R</i>; daarna nog omkeren.' },
    { id: 't04', v: 'Wat is een gemengde schakeling?', o: ['Een schakeling waarin zowel serie- als parallelschakelingen voorkomen', 'Een schakeling waarin zowel lampjes als weerstanden zijn opgenomen', 'Een schakeling waarin twee verschillende spanningsbronnen voorkomen', 'Een schakeling met wisselspanning'], a: 0, uitleg: 'Gemengd: delen staan in serie, andere delen parallel. Pas de regels in de juiste volgorde toe.' },
    { id: 't05', v: 'Hoe pak je een gemengde schakeling aan?', o: ['Eerst de weerstand van het parallelblok, dan optellen met wat in serie staat, dan de wet van Ohm', 'Eerst alle weerstanden bij elkaar optellen, ook die parallel staan, en dan de wet van Ohm gebruiken', 'Eerst alle weerstanden met 1/<i>R</i> optellen, dan delen door het aantal, dan de wet van Ohm', 'De grootste weerstand bepaalt alles'], a: 0, uitleg: 'Vervang het parallelblok door één weerstand, tel de serieweerstanden op en gebruik <i>U</i> = <i>IR</i>.' },
    { id: 't06', v: 'Wat is het elektrisch vermogen van een apparaat?', o: ['De elektrische energie die het apparaat per seconde omzet', 'De totale energie die het apparaat gebruikt', 'De spanning waarop het apparaat werkt', 'De lading die per seconde door het apparaat gaat'], a: 0, fb: [null, 'Dat is <i>E</i>; vermogen is energie per seconde.', 'Dat is de spanning <i>U</i>.', 'Dat is de stroomsterkte <i>I</i>.'], uitleg: 'Vermogen <i>P</i> = energie per seconde, in watt (W = J s⁻¹).' },
    { id: 't07', v: 'Welke eenheid hoort bij vermogen?', o: ['watt (W = J s⁻¹)', 'joule (J)', 'kilowattuur (kWh)', 'ampère (A)'], a: 0, fb: [null, 'Joule is energie.', 'kWh is een eenheid van energie.', 'Ampère is stroomsterkte.'], uitleg: '1 W = 1 J per seconde.' },
    { id: 't08', v: 'Waar vind je het vermogen van een apparaat?', o: ['Op het typeplaatje', 'Op de kWh-meter', 'Op de zekering', 'Op de stekker'], a: 0, uitleg: 'Op het typeplaatje staan o.a. de spanning (230 V) en het vermogen (bijv. 2200 W).' },
    { id: 't09', v: 'Met welke formule bereken je de energie die een apparaat gebruikt?', o: ['<i>E</i> = <i>Pt</i>', '<i>E</i> = <i>P</i>/<i>t</i>', '<i>E</i> = <i>UI</i>', '<i>E</i> = <i>t</i>/<i>P</i>'], a: 0, fb: [null, 'Energie = vermogen × tijd.', '<i>UI</i> is het vermogen.', 'Nee.'], uitleg: '<i>E</i> = <i>Pt</i>: hoe langer en hoe groter het vermogen, hoe meer energie.' },
    { id: 't10', v: 'In <i>E</i> = <i>Pt</i> gebruik je <i>P</i> in kW en <i>t</i> in h. In welke eenheid krijg je <i>E</i>?', o: ['kWh', 'J', 'kJ', 'W'], a: 0, fb: [null, 'Joule krijg je met W en s.', 'Nee.', 'Watt is vermogen.'], uitleg: 'W × s = J; kW × h = kWh.' },
    { id: 't11', v: 'In <i>E</i> = <i>Pt</i> gebruik je <i>P</i> in W en <i>t</i> in s. In welke eenheid krijg je <i>E</i>?', o: ['J', 'kWh', 'Wh', 'W s⁻¹'], a: 0, uitleg: 'W × s = J.' },
    { id: 't12', v: 'Hoeveel joule is 1 kWh?', o: ['3,6·10⁶ J', '3600 J', '1000 J', '3,6·10⁹ J'], a: 0, fb: [null, 'Dat is 1 Wh: 1 W × 3600 s.', 'Nee.', 'Te groot: 1 kWh = 1000 × 3600 J.'], uitleg: '1 kWh = 1000 W × 3600 s = 3 600 000 J = 3,6·10⁶ J.' },
    { id: 't13', v: 'Met welke formule bereken je het elektrisch vermogen uit spanning en stroomsterkte?', o: ['<i>P</i> = <i>UI</i>', '<i>P</i> = <i>U</i>/<i>I</i>', '<i>P</i> = <i>IR</i>', '<i>P</i> = <i>Et</i>'], a: 0, fb: [null, '<i>U</i>/<i>I</i> is de weerstand.', '<i>IR</i> is de spanning.', 'Nee: <i>P</i> = <i>E</i>/<i>t</i>.'], uitleg: '<i>P</i> = <i>UI</i>: spanning = energie per coulomb, stroom = coulomb per seconde.' },
    { id: 't14', v: 'Waarom hangt het vermogen af van spanning én stroomsterkte?', o: ['De spanning geeft de energie per lading, de stroomsterkte de lading per seconde', 'De spanning geeft de lading per seconde, de stroomsterkte de energie per lading', 'Spanning en stroomsterkte zijn hetzelfde', 'Omdat <i>U</i> = <i>IR</i>'], a: 0, fb: [null, 'Andersom.', 'Nee.', 'De wet van Ohm verklaart dit niet.'], uitleg: 'Energie per lading × lading per seconde = energie per seconde = vermogen.' },
    { id: 't15', v: 'Een apparaat werkt op 230 V en neemt 2200 W op. Wat bereken je met <i>I</i> = <i>P</i>/<i>U</i>?', o: ['De stroomsterkte door het apparaat', 'De weerstand van het apparaat', 'De energie die het apparaat gebruikt', 'De lading die het apparaat opslaat'], a: 0, uitleg: '<i>P</i> = <i>UI</i> → <i>I</i> = <i>P</i>/<i>U</i> = 2200/230 = 9,6 A.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eén formule invullen: P = UI of E = Pt, met omrekenen (min → h of s, W → kW, kWh → J).',
    templates: [
    { id: 'b-I', titel: 'Stroomsterkte uit vermogen en spanning', gen(H) {
        const a = app(H); const I = a.P / 230;
        return { tekst: `Op het typeplaatje van ${a.naam} staat: 230 V – ${a.P} W.<br>Bereken de stroomsterkte door het apparaat als het aan staat.`, antw: I, dim: 'Ia', sig: Math.min(3, Math.max(2, sigP(a.P))), eenheid: 'A',
          valk: [[230 / a.P, 'Je deelde <i>U</i> door <i>P</i>. Uit <i>P</i> = <i>UI</i> volgt <i>I</i> = <i>P</i>/<i>U</i>.'], [a.P * 230, 'Je vermenigvuldigde. Uit <i>P</i> = <i>UI</i> volgt <i>I</i> = <i>P</i>/<i>U</i>.']],
          uitleg: H.uitw([`<i>U</i> = 230 V`, `<i>P</i> = ${a.P} W`], '<i>I</i>', [`<i>P</i> = <i>UI</i> → <i>I</i> = <i>P</i>/<i>U</i>`, `<i>I</i> = ${a.P} / 230 = ${H.f(I, 4)} A`]) }; } },
    { id: 'b-P', titel: 'Vermogen uit spanning en stroomsterkte', gen(H) {
        const U = H.kies([1.5, 3.0, 4.5, 6.0, 9.0, 12, 24]), I = H.n(0.15, 2.5, 2); const P = U * I.v;
        return { tekst: `Een lampje is aangesloten op ${H.f(U, 2)} V. De stroomsterkte door het lampje is ${I.t} A.<br>Bereken het vermogen van het lampje.`, antw: P, dim: 'P', sig: 2, eenheid: 'W',
          valk: [[U / I.v, 'Dat is de weerstand <i>U</i>/<i>I</i>. Het vermogen is <i>P</i> = <i>UI</i>.']],
          uitleg: H.uitw([`<i>U</i> = ${H.f(U, 2)} V`, `<i>I</i> = ${I.t} A`], '<i>P</i>', [`<i>P</i> = <i>UI</i> = ${H.f(U, 2)} × ${I.t} = ${H.f(P, 3)} W`]) }; } },
    { id: 'b-EJ', titel: 'Energie in joule', gen(H) {
        const a = app(H), t = H.kies([2, 3, 4, 5, 8, 10, 12, 15, 20]); const E = a.P * t * 60;
        return { tekst: `${a.naam[0].toUpperCase() + a.naam.slice(1)} (${a.P} W) staat ${t} minuten aan.<br>Bereken hoeveel elektrische energie het apparaat gebruikt.`, antw: E, dim: 'E', sig: 2, eenheid: H.kies(['J', 'kJ', 'MJ']),
          valk: [[a.P * t, 'Je rekende met minuten. Reken de tijd eerst om naar seconden: ' + t + ' min = ' + t * 60 + ' s.']],
          uitleg: H.uitw([`<i>P</i> = ${a.P} W`, `<i>t</i> = ${t} min = ${t * 60} s`], '<i>E</i>', [`<i>E</i> = <i>Pt</i> = ${a.P} × ${t * 60} = ${H.f(E, 3)} J`]) }; } },
    { id: 'b-Ekwh', titel: 'Energie in kWh', gen(H) {
        const a = app(H), t = H.kies([[15, '15 minuten', 0.25], [30, 'een half uur', 0.5], [45, '45 minuten', 0.75], [90, 'anderhalf uur', 1.5], [120, '2,0 uur', 2], [180, '3,0 uur', 3]]); const E = a.P * t[0] * 60;
        return { tekst: `${a.naam[0].toUpperCase() + a.naam.slice(1)} met een vermogen van ${Pt(a.P)} staat ${t[1]} aan.<br>Bereken de energie die het apparaat gebruikt in kWh.`, antw: E, dim: 'E', sig: 2, eenheid: 'kWh',
          valk: [[a.P * t[2] * 3.6e6, 'Reken het vermogen om naar kW: ' + a.P + ' W = ' + H.f(a.P / 1000, 3) + ' kW.'], [a.P / 1000 * t[0] * 3.6e6, 'Reken de tijd om naar uren: ' + t[0] + ' min = ' + H.f(t[2], 2) + ' h.']],
          uitleg: H.uitw([`<i>P</i> = ${a.P} W = ${H.f(a.P / 1000, 3)} kW`, `<i>t</i> = ${H.f(t[2], 2)} h`], '<i>E</i> in kWh', [`<i>E</i> = <i>Pt</i> = ${H.f(a.P / 1000, 3)} × ${H.f(t[2], 2)} = ${H.f(E / 3.6e6, 3)} kWh`, '<span class="let">kW × h = kWh.</span>']) }; } },
    { id: 'b-PEt', titel: 'Vermogen uit energie en tijd (voorbeeld 2)', gen(H) {
        const P = H.kies([1.8, 2.0, 2.2, 2.4, 2.6]), t = H.kies([[6, 0.1], [7.5, 0.125], [9, 0.15], [12, 0.2], [15, 0.25]]); const E = P * t[1];
        return { tekst: `Een waterkoker zet in ${H.f(t[0], 2)} minuten ${H.f(E, 3)} kWh aan elektrische energie om in warmte.<br>Bereken het vermogen van de waterkoker.`, antw: P * 1000, dim: 'P', sig: 2, eenheid: 'kW',
          valk: [[E / t[0] * 1000, 'Reken de tijd om naar uren: ' + H.f(t[0], 2) + ' min = ' + H.f(t[1], 3) + ' h.']],
          uitleg: H.uitw([`<i>E</i> = ${H.f(E, 3)} kWh`, `<i>t</i> = ${H.f(t[0], 2)} min = ${H.f(t[1], 3)} h`], '<i>P</i>', [`<i>E</i> = <i>Pt</i> → <i>P</i> = <i>E</i>/<i>t</i>`, `<i>P</i> = ${H.f(E, 3)} / ${H.f(t[1], 3)} = ${H.f(P, 3)} kW`]) }; } },
    { id: 'b-kwhJ', titel: 'kWh omrekenen naar joule', gen(H) {
        const E = H.n(0.12, 4.5, 2);
        return { tekst: `Een apparaat gebruikt ${E.t} kWh aan energie.<br>Hoeveel joule is dat?`, antw: E.v * 3.6e6, dim: 'E', sig: 2, eenheid: H.kies(['J', 'MJ']),
          valk: [[E.v * 3600, 'Vergeet de factor 1000 niet: 1 kWh = 1000 W × 3600 s = 3,6·10⁶ J.'], [E.v * 1000, '1 kWh is niet 1000 J maar 3,6·10⁶ J.']],
          uitleg: H.uitw([`<i>E</i> = ${E.t} kWh`, '1 kWh = 3,6·10⁶ J'], '<i>E</i> in J', [`<i>E</i> = ${E.t} × 3,6·10⁶ = ${H.f(E.v * 3.6e6, 3)} J`]) }; } },
    { id: 'b-acc', titel: 'Hoe lang levert een accu stroom? (opgave 5)', gen(H) {
        const C = H.kies([12, 24, 36, 44, 60, 70]), I = H.n(0.40, 6.0, 2); const t = C / I.v;
        return { tekst: `Een accu heeft een capaciteit van ${C} Ah. Hij levert een constante stroom van ${I.t} A.<br>Bereken hoe lang de accu stroom kan leveren.`, antw: t * 3600, dim: 't', sig: 2, eenheid: 'h',
          valk: [[C * I.v * 3600, 'Je vermenigvuldigde. Uit <i>C</i> = <i>It</i> volgt <i>t</i> = <i>C</i>/<i>I</i>.']],
          uitleg: H.uitw([`<i>C</i> = ${C} Ah`, `<i>I</i> = ${I.t} A`], '<i>t</i>', [`<i>C</i> = <i>It</i> → <i>t</i> = <i>C</i>/<i>I</i>`, `<i>t</i> = ${C} / ${I.t} = ${H.f(t, 3)} h`, '<span class="let">Ah gedeeld door A geeft uren.</span>']) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Redeneren over feller of minder fel, vermogen en weerstand.',
    items: [
    { id: 'u01', type: 'twee', v: 'Drie lampjes staan in serie. Je sluit er een vierde lampje in serie bij.<br><b>Wat gebeurt er met de andere lampjes?</b>', o1: ['Ze gaan minder fel branden', 'Ze blijven even fel branden', 'Ze gaan feller branden'], a1: 0,
      o2: ['De totale weerstand wordt groter, dus de stroomsterkte kleiner', 'De stroom wordt over meer lampjes verdeeld, maar elk lampje houdt dezelfde spanning', 'Er komt een extra stroomkring bij', 'Elk lampje heeft een eigen stroomkring'], a2: 0,
      fb1: [null, 'In serie verandert er wel iets.', 'Nee.'], fb2: [null, 'In serie wordt de spanning verdeeld, niet de stroom.', 'In serie is er maar één stroomkring.', 'Dat geldt parallel.'], uitleg: 'Serie: extra lampje → <i>R</i><sub>tot</sub> groter → <i>I</i> kleiner; ook wordt de bronspanning over meer lampjes verdeeld.' },
    { id: 'u02', type: 'twee', v: 'Drie lampjes staan parallel op een batterij. Je sluit er een vierde lampje parallel bij.<br><b>Wat gebeurt er met de andere drie lampjes?</b>', o1: ['Ze blijven even fel branden', 'Ze gaan minder fel branden', 'Ze gaan feller branden'], a1: 0,
      o2: ['Ieder lampje heeft een eigen stroomkring met de volle bronspanning', 'De stroom van de batterij wordt over meer lampjes verdeeld', 'De totale weerstand wordt groter', 'De bronspanning wordt over vier in plaats van drie lampjes verdeeld'], a2: 0,
      fb1: [null, 'Parallel houdt elk lampje de volle spanning.', 'Nee.'], fb2: [null, 'De bron levert gewoon extra stroom.', 'Parallel wordt de totale weerstand juist kleiner.', 'Dat gebeurt in serie.'], uitleg: 'Parallel: elke tak heeft de bronspanning; een extra tak verandert de andere takken niet.' },
    { id: 'u03', type: 'twee', v: 'Drie lampjes staan in serie. Lampje 1 brandt feller dan de andere twee.<br><b>Is de stroomsterkte door lampje 1 groter?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['In serie is er één stroomkring, dus de stroom is overal gelijk; over lampje 1 staat een grotere spanning', 'Een lampje dat feller brandt zet meer energie om, en dat kan alleen als er een grotere stroom door loopt', 'De stroom wordt kleiner na elk lampje', 'De spanning is in serie over elk lampje gelijk, dus de stroom door de lampjes moet wel verschillen'], a2: 0,
      fb1: [null, 'In serie is de stroom overal gelijk.'], fb2: [null, 'Niet in serie.', 'Stroom raakt niet op.', 'In serie verschilt juist de spanning.'], uitleg: 'Gelijke <i>I</i>, groter vermogen → <i>P</i> = <i>UI</i> → grotere <i>U</i> over lampje 1 → ook grotere <i>R</i> (opgave 1).' },
    { id: 'u04', type: 'twee', v: 'Lampje 1 staat in serie met een parallelblok van lampje 2 en lampje 3 (alle drie gelijk).<br><b>Welk lampje brandt het felst?</b>', o1: ['Lampje 1', 'Lampje 2 en 3 even fel, feller dan 1', 'Alle drie even fel'], a1: 0,
      o2: ['Door lampje 1 gaat de totale stroom; die verdeelt zich daarna over 2 en 3', 'Lampje 2 en 3 staan parallel en krijgen daardoor elk de volle bronspanning', 'In een gemengde schakeling is de stroom overal gelijk, dus ook het vermogen', 'Lampjes parallel branden altijd feller'], a2: 0,
      fb1: [null, 'Kijk waar de totale stroom doorheen gaat.', 'De stroom door 2 en 3 is maar de helft.'], fb2: [null, 'Nee: lampje 1 neemt ook spanning.', 'Alleen in serie.', 'Niet in deze schakeling.'], uitleg: 'Opgave 3: door lampje 1 loopt <i>I</i><sub>tot</sub>; door 2 en 3 elk de helft. Lampje 1 brandt het felst.' },
    { id: 'u05', type: 'twee', v: 'Zelfde schakeling: lampje 1 in serie met lampje 2 en 3 parallel. Lampje 2 gaat kapot.<br><b>Wat gebeurt er met lampje 1?</b>', o1: ['Het gaat minder fel branden', 'Het gaat feller branden', 'Het gaat uit'], a1: 0,
      o2: ['Er is een weg minder voor de stroom: de totale weerstand wordt groter en de totale stroom kleiner', 'De stroom die eerst door lampje 2 liep, gaat nu ook door lampje 1: de totale stroom wordt groter', 'Door het kapotte lampje is de kring onderbroken, dus er loopt nergens in de schakeling nog stroom', 'Lampje 1 krijgt nu de volle spanning'], a2: 0,
      fb1: [null, 'De totale stroom wordt juist kleiner.', 'Via lampje 3 is de kring nog gesloten.'], fb2: [null, 'Nee.', 'Lampje 3 houdt de kring dicht.', 'Nee: lampje 3 krijgt juist meer spanning.'], uitleg: 'Minder takken → <i>R</i><sub>tot</sub> groter → <i>I</i><sub>tot</sub> kleiner → lampje 1 minder fel. Lampje 3 gaat juist feller branden.' },
    { id: 'u06', type: 'twee', v: 'Een strijkijzer op 230 V heeft een stand met half vermogen.<br><b>Is de weerstand van het verwarmingselement dan groter of kleiner?</b>', o1: ['Groter', 'Kleiner', 'Gelijk'], a1: 0,
      o2: ['De spanning blijft 230 V; bij een kleiner vermogen is de stroom kleiner, dus <i>R</i> = <i>U</i>/<i>I</i> groter', 'De spanning blijft 230 V; een kleinere weerstand zet minder energie om, dus een kleiner vermogen', 'De weerstand is een eigenschap van het element en verandert nooit', 'Bij half vermogen zijn de spanning en de stroom allebei gehalveerd, dus <i>R</i> = <i>U</i>/<i>I</i> blijft gelijk'], a2: 0,
      fb1: [null, 'Kijk naar <i>R</i> = <i>U</i>/<i>I</i> met gelijke <i>U</i>.', 'In de andere stand wordt een ander element gebruikt.'], fb2: [null, 'Andersom.', 'In de andere stand werkt een andere weerstand.', 'Het lichtnet blijft 230 V.'], uitleg: 'Opgave 7: <i>U</i> gelijk, <i>P</i> = <i>UI</i> kleiner → <i>I</i> kleiner → <i>R</i> = <i>U</i>/<i>I</i> groter.' },
    { id: 'u07', type: 'twee', v: 'Een lamp van 60 W en een lamp van 100 W zijn allebei voor 230 V gemaakt en branden parallel op het lichtnet.<br><b>Welke lamp heeft de grootste weerstand?</b>', o1: ['De lamp van 60 W', 'De lamp van 100 W', 'Ze hebben dezelfde weerstand'], a1: 0,
      o2: ['Bij dezelfde spanning loopt door de 60 W-lamp een kleinere stroom', 'Een groter vermogen betekent altijd een grotere weerstand', 'Parallel hebben alle lampen dezelfde weerstand', 'De 60 W-lamp krijgt een kleinere spanning dan de 100 W-lamp'], a2: 0,
      fb1: [null, 'Reken het na: <i>I</i> = <i>P</i>/<i>U</i>.', 'Ze hebben verschillende vermogens.'], fb2: [null, 'Bij gelijke spanning juist andersom.', 'Nee.', 'Parallel krijgen beide 230 V.'], uitleg: '60 W: <i>I</i> = 0,26 A, <i>R</i> = 880 Ω. 100 W: <i>I</i> = 0,43 A, <i>R</i> = 530 Ω.' },
    { id: 'u08', type: 'twee', v: 'Een verwarmingselement wordt warmer en daardoor neemt de weerstand toe. De spanning blijft 230 V.<br><b>Wat gebeurt er met het vermogen?</b>', o1: ['Het neemt af', 'Het neemt toe', 'Het blijft gelijk'], a1: 0,
      o2: ['Een grotere weerstand bij dezelfde spanning geeft een kleinere stroom, en <i>P</i> = <i>UI</i>', 'Een grotere weerstand zet bij dezelfde spanning meer energie om in warmte', 'Het vermogen staat op het typeplaatje en verandert niet als het element warmer wordt', 'De spanning neemt toe'], a2: 0,
      fb1: [null, 'Kijk naar de stroom.', 'Het typeplaatje geeft het vermogen bij normaal gebruik.'], fb2: [null, 'Bij gelijke spanning niet.', 'Het typeplaatje geeft een vaste waarde, maar in werkelijkheid verandert het.', 'Het lichtnet blijft 230 V.'], uitleg: 'Opgave 8f: <i>R</i> groter → <i>I</i> = <i>U</i>/<i>R</i> kleiner → <i>P</i> = <i>UI</i> kleiner.' },
    { id: 'u09', v: 'Wat meet je in kWh?', o: ['Energie', 'Vermogen', 'Stroomsterkte', 'Tijd'], a: 0, fb: [null, 'kW is vermogen; kWh = kW × h is energie.', 'Nee.', 'Nee.'], uitleg: 'kWh is een eenheid van energie: 1 kWh = 3,6·10⁶ J.' },
    { id: 'u10', type: 'twee', v: 'Een frituurpan van 1,8 kW is via een lange, dunne verlengkabel aangesloten.<br><b>Waarom wordt de kabel warm?</b>', o1: ['De kabel heeft zelf ook weerstand en zet energie om in warmte', 'De hete frituurpan geeft via de stekker warmte aan de kabel af', 'Een kabel wordt warm door de spanning van 230 V die erop staat'], a1: 0,
      o2: ['Door de kabel loopt dezelfde grote stroom; met <i>P</i> = <i>UI</i> over de kabel wordt er vermogen omgezet', 'Over de kabel staat de volle 230 V, dus het vermogen in de kabel is gelijk aan dat van de pan', 'De kabel staat parallel aan de pan; daardoor loopt er een extra stroom door de kabel zelf', 'Een kabel heeft geen weerstand'], a2: 0,
      fb1: [null, 'Het gaat om de stroom door de kabel zelf.', 'Over de kabel staat maar een klein deel van de spanning.'], fb2: [null, 'Nee: maar een paar volt.', 'De kabel staat in serie met de pan.', 'Elke draad heeft wat weerstand.'], uitleg: 'Opgave 8e: de kabel staat in serie met de pan; over de kabel staat een kleine spanning, maar de stroom is groot. Daardoor gaat er tientallen watt verloren.' },
    { id: 'u11', type: 'twee', v: 'Een batterij van 4,5 V voedt drie gelijke weerstanden in serie.<br><b>Hoe groot is het vermogen van één weerstand vergeleken met het vermogen dat de batterij levert?</b>', o1: ['Een derde', 'Even groot', 'Drie keer zo groot'], a1: 0,
      o2: ['De stroom is gelijk en over elke weerstand staat een derde van de spanning', 'In serie staat over elke weerstand de volle spanning, dus het vermogen is gelijk', 'De stroom én de spanning worden in drieën verdeeld, dus het is een negende', 'Vermogen wordt niet verdeeld'], a2: 0,
      fb1: [null, 'Over elke weerstand staat maar 1,5 V.', 'Nee.'], fb2: [null, 'Dat geldt parallel.', 'In serie is de stroom overal gelijk.', 'Het totale vermogen is de som.'], uitleg: '<i>P</i> = <i>UI</i> met gelijke <i>I</i> en <i>U</i> = 1,5 V per weerstand: elk een derde van het totaal.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meerdere stappen: weerstand uit het typeplaatje, vermogen in een schakeling, accu, verlengkabel, (I,U)-diagram.',
    templates: [
    { id: 'g-R', titel: 'Weerstand van een apparaat (opgave 4 en 7)', steun: ['b-I'], gen(H) {
        const a = app(H); const I = a.P / 230, R = 230 / I;
        return { tekst: `Op het typeplaatje van ${a.naam} staat: 230 V – ${a.P} W.<br>Bereken de weerstand van het verwarmingselement.`, antw: R, dim: 'R', sig: Math.min(3, Math.max(2, sigP(a.P))), eenheid: 'Ω',
          valk: [[a.P / 230, 'Dat is de stroomsterkte. Bereken daarna nog <i>R</i> = <i>U</i>/<i>I</i>.'], [230 / a.P, 'Bereken eerst de stroomsterkte <i>I</i> = <i>P</i>/<i>U</i> en daarna <i>R</i> = <i>U</i>/<i>I</i>.']],
          uitleg: H.uitw([`<i>U</i> = 230 V`, `<i>P</i> = ${a.P} W`], '<i>R</i>', [`<i>I</i> = <i>P</i>/<i>U</i> = ${a.P} / 230 = ${H.f(I, 4)} A`, `<i>R</i> = <i>U</i>/<i>I</i> = 230 / ${H.f(I, 4)} = ${H.f(R, 4)} Ω`]) }; } },
    { id: 'g-ser', titel: 'Vermogen van één weerstand in serie (voorbeeld 1)', steun: ['b-P'], gen(H) {
        const r = kiesR(2), U = H.kies([6.0, 9.0, 12, 24]), k = H.int(0, 1); const Rt = r[0] + r[1], I = U / Rt, Uk = I * r[k], P = Uk * I;
        const fig = S.schema({ t: 'ser', e: r.map((x, i) => ({ t: 'R', l: x + ' Ω', n: 'R' + sub[i] })) }, { bron: H.f(U, 2) + ' V' });
        return { tekst: `Twee weerstanden van ${r[0]} Ω en ${r[1]} Ω staan in serie op ${H.f(U, 2)} V (zie schema).<br>Bereken het elektrisch vermogen van <i>R</i>${sub[k]}.`, fig, antw: P, dim: 'P', sig: 2, eenheid: H.kies(['W', 'W', 'mW']),
          valk: [[U * I, 'Dat is het vermogen van de hele schakeling. Gebruik de spanning over <i>R</i>' + sub[k] + ' alleen.'], [U * U / r[k], 'Over <i>R</i>' + sub[k] + ' staat niet de volle bronspanning: in serie wordt de spanning verdeeld.']],
          uitleg: H.uitw([`<i>U</i> = ${H.f(U, 2)} V`, `<i>R</i>₁ = ${r[0]} Ω, <i>R</i>₂ = ${r[1]} Ω`], `<i>P</i> van <i>R</i>${sub[k]}`, [`<i>R</i><sub>tot</sub> = ${r[0]} + ${r[1]} = ${Rt} Ω`, `<i>I</i> = <i>U</i>/<i>R</i><sub>tot</sub> = ${H.f(U, 2)} / ${Rt} = ${H.f(I, 3)} A`, `<i>U</i>${sub[k]} = <i>IR</i>${sub[k]} = ${H.f(I, 3)} × ${r[k]} = ${H.f(Uk, 3)} V`, `<i>P</i> = <i>U</i>${sub[k]}<i>I</i> = ${H.f(Uk, 3)} × ${H.f(I, 3)} = ${H.f(P, 3)} W`]) }; } },
    { id: 'g-koker', titel: 'Stroomsterkte uit energie en tijd (voorbeeld 2)', steun: ['b-PEt'], gen(H) {
        const P = H.kies([1.8, 2.0, 2.2, 2.4]), t = H.kies([[6, 0.1], [7.5, 0.125], [9, 0.15], [12, 0.2]]); const E = P * t[1], I = P * 1000 / 230;
        return { tekst: `In het verwarmingselement van een waterkoker wordt in ${H.f(t[0], 2)} minuten ${H.f(E, 3)} kWh aan elektrische energie omgezet in warmte. De waterkoker is aangesloten op het lichtnet (230 V).<br>Bereken de stroomsterkte in het verwarmingselement.`, antw: I, dim: 'Ia', sig: 2, eenheid: 'A',
          valk: [[E / t[1] / 230, 'Je rekende met kW. Reken het vermogen om naar W voordat je <i>I</i> = <i>P</i>/<i>U</i> gebruikt.']],
          uitleg: H.uitw([`<i>E</i> = ${H.f(E, 3)} kWh, <i>U</i> = 230 V`, `<i>t</i> = ${H.f(t[0], 2)} min = ${H.f(t[1], 3)} h`], '<i>I</i>', [`<i>P</i> = <i>E</i>/<i>t</i> = ${H.f(E, 3)} / ${H.f(t[1], 3)} = ${H.f(P, 3)} kW = ${H.f(P * 1000, 3)} W`, `<i>I</i> = <i>P</i>/<i>U</i> = ${H.f(P * 1000, 3)} / 230 = ${H.f(I, 3)} A`]) }; } },
    { id: 'g-accu', titel: 'Hoe lang branden de lampen op de accu? (opgave 5b)', steun: ['b-acc'], gen(H) {
        const C = H.kies([24, 36, 44, 60]), P = H.kies([40, 55, 60, 100, 120]), U = 12; const I = P / U, t = C / I;
        return { tekst: `Een auto staat stil met de lampen aan. De lampen hebben samen een vermogen van ${P} W en zijn aangesloten op de accu van ${U} V. De volle accu heeft een capaciteit van ${C} Ah.<br>Bereken hoe lang de lampen kunnen blijven branden.`, antw: t * 3600, dim: 't', sig: 2, eenheid: 'h',
          valk: [[C / P * 3600, 'Je deelde de capaciteit door het vermogen. Bereken eerst de stroom: <i>I</i> = <i>P</i>/<i>U</i>.']],
          uitleg: H.uitw([`<i>P</i> = ${P} W, <i>U</i> = ${U} V`, `<i>C</i> = ${C} Ah`], '<i>t</i>', [`<i>I</i> = <i>P</i>/<i>U</i> = ${P} / ${U} = ${H.f(I, 3)} A`, `<i>t</i> = <i>C</i>/<i>I</i> = ${C} / ${H.f(I, 3)} = ${H.f(t, 3)} h`]) }; } },
    { id: 'g-par', titel: 'Vermogen van parallelle lampen (opgave 5c)', steun: ['b-P'], gen(H) {
        const n = H.kies([2, 2, 3, 4]), R = H.kies([24, 30, 36, 48, 60]), U = 12; const I1 = U / R, P = n * U * I1;
        const fig = S.schema({ t: 'par', e: Array.from({ length: n }, (_, i) => ({ t: 'L', n: 'lamp ' + (i + 1) })) }, { bron: '12 V' });
        return { tekst: `${n} achterlichten van een aanhanger staan parallel op een accu van 12 V. Elk achterlicht heeft een weerstand van ${R} Ω.<br>Bereken het vermogen dat de accu moet leveren.`, fig, antw: P, dim: 'P', sig: 2, eenheid: 'W',
          valk: [[U * I1, 'Dat is het vermogen van één achterlicht. Er zijn er ' + n + '.'], [U * U / (n * R), 'Je rekende alsof de lampen in serie staan. Parallel staat over elke lamp 12 V.']],
          uitleg: H.uitw([`<i>U</i> = 12 V over elk achterlicht (parallel)`, `<i>R</i> = ${R} Ω, ${n} achterlichten`], '<i>P</i><sub>accu</sub>', [`<i>I</i> = <i>U</i>/<i>R</i> = 12 / ${R} = ${H.f(I1, 3)} A per lamp`, `<i>P</i> = <i>UI</i> = 12 × ${H.f(I1, 3)} = ${H.f(U * I1, 3)} W per lamp`, `<i>P</i><sub>accu</sub> = ${n} × ${H.f(U * I1, 3)} = ${H.f(P, 3)} W`]) }; } },
    { id: 'g-gemengd', titel: 'Gemengde schakeling: vermogen van de serieweerstand', steun: ['b-P'], gen(H) {
        const r = kiesR(3), U = H.kies([6.0, 9.0, 12, 24, 30]); const R23 = S.par(r[1], r[2]), Rt = r[0] + R23, I = U / Rt, P1 = I * I * r[0];
        const fig = S.schema({ t: 'ser', e: [{ t: 'R', l: r[0] + ' Ω', n: 'R₁' }, { t: 'par', e: [{ t: 'R', l: r[1] + ' Ω', n: 'R₂' }, { t: 'R', l: r[2] + ' Ω', n: 'R₃' }] }] }, { bron: H.f(U, 2) + ' V' });
        return { tekst: `Zie het schema: <i>R</i>₁ = ${r[0]} Ω staat in serie met een parallelblok van <i>R</i>₂ = ${r[1]} Ω en <i>R</i>₃ = ${r[2]} Ω. De bronspanning is ${H.f(U, 2)} V.<br>Bereken het vermogen van <i>R</i>₁.`, fig, antw: P1, dim: 'P', sig: 2, eenheid: 'W',
          valk: [[U * U / r[0], 'Over <i>R</i>₁ staat niet de volle bronspanning. Bereken eerst de totale stroom.'], [(U / (r[0] + r[1] + r[2])) ** 2 * r[0], 'Je telde alle drie de weerstanden op. <i>R</i>₂ en <i>R</i>₃ staan parallel.']],
          uitleg: H.uitw([`<i>U</i> = ${H.f(U, 2)} V`, `<i>R</i>₁ = ${r[0]} Ω, <i>R</i>₂ = ${r[1]} Ω, <i>R</i>₃ = ${r[2]} Ω`], '<i>P</i> van <i>R</i>₁', [`Parallelblok: 1/<i>R</i>₂₃ = 1/${r[1]} + 1/${r[2]} → <i>R</i>₂₃ = ${H.f(R23, 3)} Ω`, `<i>R</i><sub>tot</sub> = ${r[0]} + ${H.f(R23, 3)} = ${H.f(Rt, 3)} Ω`, `<i>I</i> = ${H.f(U, 2)} / ${H.f(Rt, 3)} = ${H.f(I, 3)} A (door <i>R</i>₁ loopt de totale stroom)`, `<i>U</i>₁ = <i>IR</i>₁ = ${H.f(I * r[0], 3)} V`, `<i>P</i>₁ = <i>U</i>₁<i>I</i> = ${H.f(I * r[0], 3)} × ${H.f(I, 3)} = ${H.f(P1, 3)} W`]) }; } },
    { id: 'g-kabel', titel: 'Vermogensverlies in een verlengkabel (opgave 8e)', steun: ['b-I'], gen(H) {
        const P = H.kies([1500, 1800, 2000, 2200]), Rk = H.kies([0.60, 0.70, 0.82, 0.90, 1.2]); const Ia = P / 230, Ra = 230 / Ia, Rt = Ra + Rk, I = 230 / Rt, Pk = I * I * Rk;
        return { tekst: `Een frituurpan (230 V – ${P} W) wordt aangesloten via een lange verlengkabel. De twee aders van de kabel hebben samen een weerstand van ${H.f(Rk, 2)} Ω. Neem aan dat de weerstand van de frituurpan niet verandert.<br>Bereken het vermogen dat in de verlengkabel verloren gaat.`, antw: Pk, dim: 'P', sig: 2, eenheid: 'W', marge: 0.03,
          valk: [[Ia * Ia * Rk, 'Bijna goed: je vergat dat de stroom iets kleiner wordt door de extra weerstand van de kabel. Reken met <i>R</i><sub>tot</sub>.'], [230 * 230 / Rk, 'Over de kabel staat niet 230 V. De kabel staat in serie met de pan.']],
          uitleg: H.uitw([`<i>P</i> = ${P} W, <i>U</i> = 230 V`, `<i>R</i><sub>kabel</sub> = ${H.f(Rk, 2)} Ω`], '<i>P</i><sub>kabel</sub>', [`<i>I</i> = ${P} / 230 = ${H.f(Ia, 3)} A → <i>R</i><sub>pan</sub> = 230 / ${H.f(Ia, 3)} = ${H.f(Ra, 3)} Ω`, `<i>R</i><sub>tot</sub> = ${H.f(Ra, 3)} + ${H.f(Rk, 2)} = ${H.f(Rt, 3)} Ω`, `<i>I</i> = 230 / ${H.f(Rt, 3)} = ${H.f(I, 3)} A`, `<i>U</i><sub>kabel</sub> = <i>IR</i><sub>kabel</sub> = ${H.f(I * Rk, 3)} V`, `<i>P</i><sub>kabel</sub> = <i>U</i><sub>kabel</sub><i>I</i> = ${H.f(I * Rk, 3)} × ${H.f(I, 3)} = ${H.f(Pk, 3)} W`]) }; } },
    { id: 'g-led', titel: 'Vermogen van een led uit het (I,U)-diagram (opgave 6)', steun: ['b-P'], gen(H) {
        const Ul = H.kies([1.7, 1.8, 1.9]); const Ub = 3 * Ul, Il = 100 * (Ul - 1.5) ** 2, P = Ul * Il / 1000;
        const pts = []; for (let i = 0; i <= 60; i++) { const u = 2.0 * i / 60; pts.push([u, u < 1.5 ? 0 : 100 * (u - 1.5) ** 2]); }
        const fig = H.svgGrafiek({ x: { max: 2.0, stap: 0.1, lab: 'U (V)', elke: 5 }, y: { max: 20, stap: 1, lab: 'I (mA)', elke: 5 }, lijnen: [pts] });
        return { tekst: `Drie gelijke leds staan in serie op een spanningsbron van ${H.f(Ub, 2)} V. Het diagram hoort bij één led.<br>Bereken het vermogen van één led.`, fig, antw: P, dim: 'P', sig: 2, eenheid: 'mW', marge: 0.06,
          valk: [[Ub * Il / 1000, 'Over één led staat maar een derde van de bronspanning.'], [Ul * Il, 'Reken de stroomsterkte om: mA → A.']],
          uitleg: H.uitw([`<i>U</i><sub>bron</sub> = ${H.f(Ub, 2)} V, 3 leds in serie`, 'diagram'], '<i>P</i> van één led', [`Serie, gelijke leds: <i>U</i><sub>led</sub> = ${H.f(Ub, 2)} / 3 = ${H.f(Ul, 2)} V`, `Aflezen bij ${H.f(Ul, 2)} V: <i>I</i> = ${H.f(Il, 2)} mA = ${H.f(Il / 1000, 2)} A`, `<i>P</i> = <i>UI</i> = ${H.f(Ul, 2)} × ${H.f(Il / 1000, 2)} = ${H.f(P, 2)} W`]) }; } }
  ]}
  ]
};
})();
