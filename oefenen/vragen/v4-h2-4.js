/* Individueel oefenen – VWO 4 · H2 Elektriciteit · §2.4 Elektriciteit in huis
   Bron: Polaris natuurkunde vwo 4, blz. 60–65. Opbouw: zie oefenen/HANDLEIDING.md.
   Gebaseerd op de HAVO 4 H2/H9-bestanden, aangepast aan het vwo-boek: BiNaS-waarden (e, ρ) zoekt de leerling zelf op.
   Gebruikt window.H4H2 uit h4-h2-1.js (schakelschema's): laad die vóór dit bestand. */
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
const APP2 = [['een waterkoker', 2200], ['een tosti-ijzer', 930], ['een broodrooster', 850], ['een magnetron', 1100], ['een koffiezetapparaat', 1400], ['een stofzuiger', 900], ['een föhn', 1800], ['een wasmachine', 2500], ['een strijkijzer', 2000], ['een frituurpan', 1800], ['een laptop', 65], ['een televisie', 120], ['een koelkast', 150], ['een ledlamp', 9]];
const kiesApps = (H, n) => { const a = APP2.slice(), r = []; for (let i = 0; i < n; i++) r.push(a.splice(Math.floor(Math.random() * a.length), 1)[0]); return r; };
const lijst = r => r.map(x => `${x[0]} (${x[1]} W)`).join(', ').replace(/, ([^,]*)$/, ' en $1');
const sigInt = x => String(Math.round(Math.abs(x))).replace(/0+$/, '').length || 1;

window.OEFENSETS['v4h2-4'] = {
  titel: '§2.4 Elektriciteit in huis',
  boek: 'Polaris vwo 4, §2.4 (blz. 60–61)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Elektrisch vermogen (P = E/t, P = UI), meterkast, draadkleuren en veiligheid: zekering, randaarde, aardlekschakelaar en dubbele isolatie.',
    items: [
    { id: 't06', v: 'Wat is het elektrisch vermogen van een apparaat?', o: ['De elektrische energie die het apparaat per seconde omzet', 'De totale energie die het apparaat gebruikt', 'De spanning waarop het apparaat werkt', 'De lading die per seconde door het apparaat gaat'], a: 0, fb: [null, 'Dat is <i>E</i>; vermogen is energie per seconde.', 'Dat is de spanning <i>U</i>.', 'Dat is de stroomsterkte <i>I</i>.'], uitleg: 'Vermogen <i>P</i> = energie per seconde, in watt (W = J s⁻¹).' },
    { id: 't07', v: 'Welke eenheid hoort bij vermogen?', o: ['watt (W = J s⁻¹)', 'joule (J)', 'kilowattuur (kWh)', 'ampère (A)'], a: 0, fb: [null, 'Joule is energie.', 'kWh is een eenheid van energie.', 'Ampère is stroomsterkte.'], uitleg: '1 W = 1 J per seconde.' },
    { id: 't09', v: 'Met welke formule bereken je de energie die een apparaat gebruikt?', o: ['<i>E</i> = <i>Pt</i>', '<i>E</i> = <i>P</i>/<i>t</i>', '<i>E</i> = <i>UI</i>', '<i>E</i> = <i>t</i>/<i>P</i>'], a: 0, fb: [null, 'Energie = vermogen × tijd.', '<i>UI</i> is het vermogen.', 'Nee.'], uitleg: '<i>E</i> = <i>Pt</i>: hoe langer en hoe groter het vermogen, hoe meer energie.' },
    { id: 't11', v: 'In <i>E</i> = <i>Pt</i> gebruik je <i>P</i> in W en <i>t</i> in s. In welke eenheid krijg je <i>E</i>?', o: ['J', 'kWh', 'Wh', 'W s⁻¹'], a: 0, uitleg: 'W × s = J.' },
    { id: 't13', v: 'Met welke formule bereken je het elektrisch vermogen uit spanning en stroomsterkte?', o: ['<i>P</i> = <i>UI</i>', '<i>P</i> = <i>U</i>/<i>I</i>', '<i>P</i> = <i>IR</i>', '<i>P</i> = <i>Et</i>'], a: 0, fb: [null, '<i>U</i>/<i>I</i> is de weerstand.', '<i>IR</i> is de spanning.', 'Nee: <i>P</i> = <i>E</i>/<i>t</i>.'], uitleg: '<i>P</i> = <i>UI</i>: spanning = energie per coulomb, stroom = coulomb per seconde.' },
    { id: 't14', v: 'Waarom hangt het vermogen af van spanning én stroomsterkte?', o: ['De spanning geeft de energie per lading, de stroomsterkte de lading per seconde', 'De spanning geeft de lading per seconde, de stroomsterkte de energie per lading', 'Spanning en stroomsterkte zijn hetzelfde', 'Omdat <i>U</i> = <i>IR</i>'], a: 0, fb: [null, 'Andersom.', 'Nee.', 'De wet van Ohm verklaart dit niet.'], uitleg: 'Energie per lading × lading per seconde = energie per seconde = vermogen.' },
    { id: 't15', v: 'Een apparaat werkt op 230 V en neemt 2200 W op. Wat bereken je met <i>I</i> = <i>P</i>/<i>U</i>?', o: ['De stroomsterkte door het apparaat', 'De weerstand van het apparaat', 'De energie die het apparaat gebruikt', 'De lading die het apparaat opslaat'], a: 0, uitleg: '<i>P</i> = <i>UI</i> → <i>I</i> = <i>P</i>/<i>U</i> = 2200/230 = 9,6 A.' },
    { id: 't21', v: 'Wat meet de kWh-meter in de meterkast?', o: ['Hoeveel elektrische energie er in huis gebruikt wordt', 'Hoe groot het vermogen op elk moment is', 'Hoe groot de spanning van het lichtnet is', 'Hoeveel stroom er naar de aarde lekt'], a: 0, fb: [null, 'De meter telt energie in kWh op.', 'Nee.', 'Dat doet de aardlekschakelaar.'], uitleg: 'De kWh-meter meet de gebruikte elektrische energie (in kWh).' },
    { id: 't22', v: 'Waarmee kun je in één keer de stroom in het hele huis afsluiten?', o: ['De hoofdschakelaar', 'De kWh-meter', 'Een zekering', 'De randaarde'], a: 0, uitleg: 'Met de hoofdschakelaar sluit je de stroom in één keer af.' },
    { id: 't23', v: 'Hoe is de huisinstallatie na de hoofdzekering opgebouwd?', o: ['In hoofdgroepen met elk een aardlekschakelaar; elke hoofdgroep splitst in maximaal vier groepen met elk een zekering', 'In groepen met elk een kWh-meter', 'Alle stopcontacten zitten in één groep', 'In groepen met elk een eigen hoofdschakelaar'], a: 0, uitleg: 'Hoofdkabel → kWh-meter → hoofdschakelaar en hoofdzekering → hoofdgroepen (aardlekschakelaar) → groepen (zekering).' },
    { id: 't24', v: 'Welke kleur heeft de fasedraad?', o: ['Bruin', 'Blauw', 'Zwart', 'Geel-groen'], a: 0, fb: [null, 'Blauw is de nuldraad.', 'Zwart is de schakeldraad.', 'Geel-groen is de aarddraad.'], uitleg: 'Bruin = fasedraad (230 V).' },
    { id: 't25', v: 'Welke kleur heeft de nuldraad en wat is de spanning ervan?', o: ['Blauw, 0 V', 'Bruin, 230 V', 'Blauw, 230 V', 'Geel-groen, 0 V'], a: 0, uitleg: 'De blauwe nuldraad (0 V) maakt de stroomkring gesloten.' },
    { id: 't26', v: 'Wat is de schakeldraad?', o: ['De zwarte draad tussen een schakelaar en een lichtpunt', 'De bruine draad naar alle stopcontacten', 'De draad die de behuizing met de aarde verbindt', 'De draad van de hoofdschakelaar naar de kWh-meter'], a: 0, uitleg: 'Zwart = schakeldraad: tussen schakelaar en lamp.' },
    { id: 't27', v: 'Waartoe dient de geel-groene aarddraad?', o: ['Hij verbindt de metalen behuizing van een apparaat met de aarde', 'Hij voert de stroom terug naar de meterkast', 'Hij levert de spanning van 230 V', 'Hij verbindt de schakelaar met de lamp'], a: 0, uitleg: 'De aarddraad verbindt de behuizing met de aardleiding die de grond in gaat.' },
    { id: 't28', v: 'Bij welke stroomsterkte onderbreekt een zekering in een huisgroep de stroomkring?', o: ['Boven 16 A', 'Boven 30 mA', 'Boven 230 A', 'Boven 1 A'], a: 0, fb: [null, '30 mA hoort bij de aardlekschakelaar.', 'Veel te groot.', 'Veel te klein.'], uitleg: 'Een groep is beveiligd met een zekering van 16 A.' },
    { id: 't29', v: 'Wanneer is er sprake van overbelasting?', o: ['Als er te veel apparaten op één groep zijn aangesloten', 'Als de fasedraad rechtstreeks contact maakt met de nuldraad', 'Als er stroom naar de aarde lekt', 'Als een apparaat dubbel geïsoleerd is'], a: 0, fb: [null, 'Dat is kortsluiting.', 'Daar reageert de aardlekschakelaar op.', 'Nee.'], uitleg: 'Overbelasting: te veel vermogen op één groep → stroom groter dan 16 A.' },
    { id: 't30', v: 'Wat is kortsluiting?', o: ['De fasedraad maakt rechtstreeks contact met de nuldraad, waardoor de stroom heel groot wordt', 'Er zijn te veel apparaten op één groep aangesloten', 'De stroom lekt via je lichaam naar de aarde', 'Een draad is te kort'], a: 0, fb: [null, 'Dat is overbelasting.', 'Daar reageert de aardlekschakelaar op.', 'Nee.'], uitleg: 'Bij kortsluiting gaat de stroom niet meer door het apparaat en wordt hij heel groot; de zekering reageert.' },
    { id: 't31', v: 'Welke apparaten hebben randaarde nodig?', o: ['Apparaten met een metalen buitenkant', 'Alle apparaten met een stekker', 'Apparaten met een kunststof behuizing', 'Alleen apparaten met een batterij'], a: 0, uitleg: 'Een metalen buitenkant kan onder spanning komen; via de aarddraad loopt de stroom dan weg.' },
    { id: 't32', v: 'Wat meet een aardlekschakelaar?', o: ['Het verschil tussen de stroom die naar de groepen gaat en de stroom die terugkomt', 'De totale stroom in huis', 'De spanning tussen fase en nul', 'De gebruikte energie'], a: 0, uitleg: 'Is er een verschil, dan lekt er ergens stroom weg (bijvoorbeeld via iemand naar de aarde).' },
    { id: 't33', v: 'Bij welke lekstroom schakelt een aardlekschakelaar de stroom uit?', o: ['Meer dan 30 mA', 'Meer dan 16 A', 'Meer dan 30 A', 'Meer dan 230 mA'], a: 0, fb: [null, '16 A hoort bij een zekering.', 'Veel te groot.', 'Nee.'], uitleg: 'Een aardlekschakelaar schakelt uit als er meer dan 30 mA naar de aarde lekt.' },
    { id: 't34', v: 'Wat betekent dubbele isolatie?', o: ['De draden in het apparaat zijn geïsoleerd én de behuizing is van isolerend materiaal', 'Het apparaat heeft twee aarddraden', 'Het snoer heeft twee lagen koper', 'Het apparaat heeft twee zekeringen'], a: 0, uitleg: 'Dubbele isolatie: geïsoleerde draden in een behuizing van plastic of rubber; symbool: een vierkantje in een vierkant.' },
    { id: 't35', v: 'Hoe zijn de stopcontacten in een huis geschakeld?', o: ['Parallel, allemaal verbonden met de fasedraad', 'In serie', 'Gemengd', 'Elk stopcontact heeft een eigen kWh-meter'], a: 0, uitleg: 'Alle stopcontacten en schakelaars zijn verbonden met de fasedraad; elk apparaat krijgt 230 V.' },
    { id: 't36', v: 'Waarop reageert de zekering bij kortsluiting en bij overbelasting?', o: ['Op een te grote stroomsterkte', 'Op een te grote spanning', 'Op stroom die naar de aarde lekt', 'Op een te hoge temperatuur van het apparaat'], a: 0, uitleg: 'Bij beide wordt de stroom te groot (meer dan 16 A).' }
  ]},
  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'P = UI en E = Pt invullen of omschrijven, energie in kWh, stroom op een groep.',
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
    { id: 'b-PEt', titel: 'Vermogen uit energie en tijd', gen(H) {
        const P = H.kies([1.8, 2.0, 2.2, 2.4, 2.6]), t = H.kies([[6, 0.1], [7.5, 0.125], [9, 0.15], [12, 0.2], [15, 0.25]]); const E = P * t[1];
        return { tekst: `Een waterkoker zet in ${H.f(t[0], 2)} minuten ${H.f(E, 3)} kWh aan elektrische energie om in warmte.<br>Bereken het vermogen van de waterkoker.`, antw: P * 1000, dim: 'P', sig: 2, eenheid: 'kW',
          valk: [[E / t[0] * 1000, 'Reken de tijd om naar uren: ' + H.f(t[0], 2) + ' min = ' + H.f(t[1], 3) + ' h.']],
          uitleg: H.uitw([`<i>E</i> = ${H.f(E, 3)} kWh`, `<i>t</i> = ${H.f(t[0], 2)} min = ${H.f(t[1], 3)} h`], '<i>P</i>', [`<i>E</i> = <i>Pt</i> → <i>P</i> = <i>E</i>/<i>t</i>`, `<i>P</i> = ${H.f(E, 3)} / ${H.f(t[1], 3)} = ${H.f(P, 3)} kW`]) }; } },
    { id: 'b-Ekwh', titel: 'Energie in kWh', gen(H) {
        const a = app(H), t = H.kies([[15, '15 minuten', 0.25], [30, 'een half uur', 0.5], [45, '45 minuten', 0.75], [90, 'anderhalf uur', 1.5], [120, '2,0 uur', 2], [180, '3,0 uur', 3]]); const E = a.P * t[0] * 60;
        return { tekst: `${a.naam[0].toUpperCase() + a.naam.slice(1)} met een vermogen van ${Pt(a.P)} staat ${t[1]} aan.<br>Bereken de energie die het apparaat gebruikt in kWh. (Energie in kWh = vermogen in kW × tijd in h.)`, antw: E, dim: 'E', sig: 2, eenheid: 'kWh',
          valk: [[a.P * t[2] * 3.6e6, 'Reken het vermogen om naar kW: ' + a.P + ' W = ' + H.f(a.P / 1000, 3) + ' kW.'], [a.P / 1000 * t[0] * 3.6e6, 'Reken de tijd om naar uren: ' + t[0] + ' min = ' + H.f(t[2], 2) + ' h.']],
          uitleg: H.uitw([`<i>P</i> = ${a.P} W = ${H.f(a.P / 1000, 3)} kW`, `<i>t</i> = ${H.f(t[2], 2)} h`], '<i>E</i> in kWh', [`<i>E</i> = <i>Pt</i> = ${H.f(a.P / 1000, 3)} × ${H.f(t[2], 2)} = ${H.f(E / 3.6e6, 3)} kWh`, '<span class="let">kW × h = kWh.</span>']) }; } },
    { id: 'b-kwhJ', titel: 'kWh omrekenen naar joule', gen(H) {
        const E = H.n(0.12, 4.5, 2);
        return { tekst: `Een apparaat gebruikt ${E.t} kWh aan energie.<br>Hoeveel joule is dat? (1 kWh = 1 kW × 1 h.)`, antw: E.v * 3.6e6, dim: 'E', sig: 2, eenheid: H.kies(['J', 'MJ']),
          valk: [[E.v * 3600, 'Vergeet de factor 1000 niet: 1 kWh = 1000 W × 3600 s = 3,6·10⁶ J.'], [E.v * 1000, '1 kWh is niet 1000 J maar 3,6·10⁶ J.']],
          uitleg: H.uitw([`<i>E</i> = ${E.t} kWh`, '1 kWh = 3,6·10⁶ J'], '<i>E</i> in J', [`<i>E</i> = ${E.t} × 3,6·10⁶ = ${H.f(E.v * 3.6e6, 3)} J`]) }; } },
    { id: 'b-Igroep', titel: 'Stroomsterkte door een groep', gen(H) {
        const r = kiesApps(H, H.kies([2, 3])); const P = r.reduce((s, x) => s + x[1], 0), I = P / 230;
        return { tekst: `Op één groep (230 V) staan ${lijst(r)} tegelijk aan.<br>Bereken de stroomsterkte door de groep.`, antw: I, dim: 'Ia', sig: 3, eenheid: 'A',
          valk: [[r[0][1] / 230, 'Dat is de stroom door één apparaat. Tel eerst de vermogens op.']],
          uitleg: H.uitw([`<i>U</i> = 230 V`, r.map(x => x[1] + ' W').join(' + ')], '<i>I</i>', [`<i>P</i><sub>totaal</sub> = ${r.map(x => x[1]).join(' + ')} = ${P} W`, `<i>I</i> = <i>P</i>/<i>U</i> = ${P} / 230 = ${H.f(I, 4)} A`]) }; } },
    { id: 'b-Pmax', titel: 'Maximaal vermogen van een groep', gen(H) {
        const Iz = H.kies([10, 16, 16, 20, 25]); const P = Iz * 230;
        return { tekst: `Een groep in de meterkast (230 V) is beveiligd met een zekering van ${Iz} A.<br>Bereken het grootste vermogen dat je op deze groep kunt aansluiten.`, antw: P, dim: 'P', sig: 2, eenheid: H.kies(['W', 'kW']),
          valk: [[230 / Iz, 'Je deelde. Gebruik <i>P</i> = <i>UI</i>.']],
          uitleg: H.uitw([`<i>U</i> = 230 V`, `<i>I</i><sub>max</sub> = ${Iz} A`], '<i>P</i><sub>max</sub>', [`<i>P</i> = <i>UI</i> = 230 × ${Iz} = ${P} W`]) }; } },
    { id: 'b-Rlichaam', titel: 'Weerstand van je lichaam bij een schok', gen(H) {
        const I = H.kies([20, 25, 30, 40, 50]); const R = 230 / (I / 1000);
        return { tekst: `Iemand raakt de fasedraad (230 V) aan en staat op de grond. Door het lichaam loopt een stroom van ${I} mA naar de aarde.<br>Bereken de weerstand van het lichaam.`, antw: R, dim: 'R', sig: 2, eenheid: H.kies(['Ω', 'kΩ']),
          valk: [[230 / I, 'Reken de stroom om naar ampère: ' + I + ' mA = ' + H.f(I / 1000, 2) + ' A.']],
          uitleg: H.uitw([`<i>U</i> = 230 V`, `<i>I</i> = ${I} mA = ${H.f(I / 1000, 2)} A`], '<i>R</i>', [`<i>R</i> = <i>U</i>/<i>I</i> = 230 / ${H.f(I / 1000, 2)} = ${H.f(R, 3)} Ω`]) }; } }
  ]},
  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Vermogen en weerstand, welke beveiliging reageert en waarom, gevaarlijke situaties in huis.',
    items: [
    { id: 'u06', type: 'twee', v: 'Een strijkijzer op 230 V heeft een stand met half vermogen.<br><b>Is de weerstand van het verwarmingselement dan groter of kleiner?</b>', o1: ['Groter', 'Kleiner', 'Gelijk'], a1: 0,
      o2: ['De spanning blijft 230 V; bij een kleiner vermogen is de stroom kleiner, dus <i>R</i> = <i>U</i>/<i>I</i> groter', 'Minder vermogen betekent minder weerstand', 'De weerstand is een eigenschap van het element en verandert nooit', 'Bij half vermogen is ook de spanning half'], a2: 0,
      fb1: [null, 'Kijk naar <i>R</i> = <i>U</i>/<i>I</i> met gelijke <i>U</i>.', 'In de andere stand wordt een ander element gebruikt.'], fb2: [null, 'Andersom.', 'In de andere stand werkt een andere weerstand.', 'Het lichtnet blijft 230 V.'], uitleg: 'Opgave 7: <i>U</i> gelijk, <i>P</i> = <i>UI</i> kleiner → <i>I</i> kleiner → <i>R</i> = <i>U</i>/<i>I</i> groter.' },
    { id: 'u07', type: 'twee', v: 'Een lamp van 60 W en een lamp van 100 W zijn allebei voor 230 V gemaakt en branden parallel op het lichtnet.<br><b>Welke lamp heeft de grootste weerstand?</b>', o1: ['De lamp van 60 W', 'De lamp van 100 W', 'Ze hebben dezelfde weerstand'], a1: 0,
      o2: ['Bij dezelfde spanning loopt door de 60 W-lamp een kleinere stroom', 'Een groter vermogen betekent een grotere weerstand', 'Parallel hebben alle lampen dezelfde weerstand', 'De 60 W-lamp krijgt een kleinere spanning'], a2: 0,
      fb1: [null, 'Reken het na: <i>I</i> = <i>P</i>/<i>U</i>.', 'Ze hebben verschillende vermogens.'], fb2: [null, 'Bij gelijke spanning juist andersom.', 'Nee.', 'Parallel krijgen beide 230 V.'], uitleg: '60 W: <i>I</i> = 0,26 A, <i>R</i> = 880 Ω. 100 W: <i>I</i> = 0,43 A, <i>R</i> = 530 Ω.' },
    { id: 'u08', type: 'twee', v: 'Een verwarmingselement wordt warmer en daardoor neemt de weerstand toe. De spanning blijft 230 V.<br><b>Wat gebeurt er met het vermogen?</b>', o1: ['Het neemt af', 'Het neemt toe', 'Het blijft gelijk'], a1: 0,
      o2: ['Een grotere weerstand bij dezelfde spanning geeft een kleinere stroom, en <i>P</i> = <i>UI</i>', 'Meer weerstand betekent meer warmte', 'Het vermogen staat op het typeplaatje en verandert niet', 'De spanning neemt toe'], a2: 0,
      fb1: [null, 'Kijk naar de stroom.', 'Het typeplaatje geeft het vermogen bij normaal gebruik.'], fb2: [null, 'Bij gelijke spanning niet.', 'Het typeplaatje geeft een vaste waarde, maar in werkelijkheid verandert het.', 'Het lichtnet blijft 230 V.'], uitleg: 'Opgave 8f: <i>R</i> groter → <i>I</i> = <i>U</i>/<i>R</i> kleiner → <i>P</i> = <i>UI</i> kleiner.' },
    { id: 'u10', type: 'twee', v: 'Een frituurpan van 1,8 kW is via een lange, dunne verlengkabel aangesloten.<br><b>Waarom wordt de kabel warm?</b>', o1: ['De kabel heeft zelf ook weerstand en zet energie om in warmte', 'De frituurpan straalt warmte naar de kabel', 'Een kabel wordt altijd warm door de spanning'], a1: 0,
      o2: ['Door de kabel loopt dezelfde grote stroom; met <i>P</i> = <i>UI</i> over de kabel wordt er vermogen omgezet', 'In de kabel staat de volle 230 V', 'De kabel staat parallel aan de pan', 'Een kabel heeft geen weerstand'], a2: 0,
      fb1: [null, 'Het gaat om de stroom door de kabel zelf.', 'Over de kabel staat maar een klein deel van de spanning.'], fb2: [null, 'Nee: maar een paar volt.', 'De kabel staat in serie met de pan.', 'Elke draad heeft wat weerstand.'], uitleg: 'Opgave 8e: de kabel staat in serie met de pan; over de kabel staat een kleine spanning, maar de stroom is groot. Daardoor gaat er tientallen watt verloren.' },
    { id: 'u21', type: 'twee', v: 'Een hond knaagt de isolatie van het snoer van een brandende lamp door. De fasedraad raakt de nuldraad.<br><b>Welke beveiliging reageert?</b>', o1: ['De zekering', 'De aardlekschakelaar', 'De randaarde', 'Geen enkele'], a1: 0,
      o2: ['Er ontstaat kortsluiting: de stroom wordt heel groot', 'Er lekt stroom naar de aarde', 'De behuizing komt onder spanning', 'De spanning wordt te hoog'], a2: 0,
      fb1: [null, 'Er lekt geen stroom naar de aarde: alles gaat via fase en nul.', 'Er is geen metalen behuizing.', 'Er gebeurt wel iets.'], fb2: [null, 'De stroom loopt gewoon terug via de nuldraad.', 'Nee.', 'De spanning blijft 230 V.'], uitleg: 'Opgave 12a: kortsluiting → zeer grote stroom → de zekering schakelt uit.' },
    { id: 'u22', type: 'twee', v: 'Je raakt per ongeluk de fasedraad aan terwijl je op de vloer staat.<br><b>Welke beveiliging beschermt je?</b>', o1: ['De aardlekschakelaar', 'De zekering', 'De randaarde', 'De hoofdschakelaar'], a1: 0,
      o2: ['Er gaat stroom via jou naar de aarde, dus er komt minder terug dan er heen gaat', 'De stroom wordt groter dan 16 A', 'De aarddraad voert de stroom af', 'De spanning daalt'], a2: 0,
      fb1: [null, 'De stroom door je lichaam is veel kleiner dan 16 A.', 'Die beschermt alleen bij een metalen behuizing.', 'Die moet je zelf omzetten.'], fb2: [null, 'Een paar tiende ampère is al gevaarlijk; 16 A wordt niet gehaald.', 'Je raakt de draad zelf aan.', 'Nee.'], uitleg: 'Een verschil van meer dan 30 mA tussen heen- en terugstroom → aardlekschakelaar schakelt uit.' },
    { id: 'u23', type: 'twee', v: 'Een wasmachine heeft een maximaal vermogen van 3,0 kW.<br><b>Waarom krijgt hij een eigen groep?</b>', o1: ['Anders raakt de groep snel overbelast', 'Wasmachines werken op een andere spanning', 'Dan hoeft er geen aarddraad in', 'Dan verbruikt hij minder energie'], a1: 0,
      o2: ['3,0 kW geeft al 13 A; met nog een apparaat erbij wordt het meer dan 16 A', 'Op een eigen groep krijgt hij meer spanning', 'Een eigen groep heeft geen zekering', 'Op een eigen groep loopt er minder stroom door de wasmachine'], a2: 0,
      fb1: [null, 'Ook 230 V.', 'Een wasmachine heeft juist randaarde nodig.', 'Het energiegebruik is hetzelfde.'], fb2: [null, 'Elke groep heeft 230 V.', 'Elke groep heeft een zekering.', 'De stroom door de wasmachine is hetzelfde.'], uitleg: '<i>I</i> = 3000/230 = 13 A. Samen met een ander groot apparaat wordt de 16 A overschreden.' },
    { id: 'u24', type: 'twee', v: 'Een föhn heeft een plastic behuizing met het symbool ⧈ (dubbele isolatie).<br><b>Heeft de föhn randaarde nodig?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De behuizing is isolerend, dus die kan niet onder spanning komen', 'Een föhn gebruikt te weinig vermogen', 'Een föhn werkt op gelijkspanning', 'De aardlekschakelaar is genoeg voor elk apparaat'], a2: 0,
      fb1: [null, 'Kijk naar het materiaal van de behuizing.'], fb2: [null, 'Een föhn heeft juist een groot vermogen.', 'Nee: 230 V wisselspanning.', 'Dat is niet de reden.'], uitleg: 'Dubbele isolatie: als een draad loskomt, komt de buitenkant toch niet onder spanning.' },
    { id: 'u25', type: 'twee', v: 'Iemand trekt een stekker aan het snoer uit het stopcontact. De fasedraad schiet los en raakt de metalen behuizing van het apparaat.<br><b>Wat gebeurt er bij een apparaat met randaarde?</b>', o1: ['De stroom loopt via de aarddraad weg en de aardlekschakelaar schakelt uit', 'Er gebeurt niets', 'Wie het apparaat aanraakt krijgt een schok'], a1: 0,
      o2: ['De behuizing is via de aarddraad met de aarde verbonden', 'De zekering voorkomt dat de behuizing onder spanning komt', 'Metaal geleidt geen stroom', 'De nuldraad voert de stroom af'], a2: 0,
      fb1: [null, 'Er loopt wel stroom naar de aarde.', 'Dat voorkomt de randaarde juist.'], fb2: [null, 'Niet de zekering.', 'Metaal geleidt juist goed.', 'Het gaat om de aarddraad.'], uitleg: 'Randaarde voert de stroom af naar de aarde; de aardlekschakelaar merkt het verschil en schakelt uit.' },
    { id: 'u26', type: 'twee', v: 'Een leerling sluit op een stekkerdoos met een dunne draad apparaten aan met samen 3,6 kW. De zekering van 16 A schakelt niet uit (<i>I</i> = 15,7 A).<br><b>Is dit veilig?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Een dunne draad heeft een grotere weerstand en wordt bij zo’n grote stroom warm; de isolatie kan smelten', 'De zekering schakelt niet uit, dus er is geen gevaar', 'Een dunne draad heeft een kleinere weerstand', 'De spanning over de stekkerdoos wordt te hoog'], a2: 0,
      fb1: [null, 'Kijk naar de dikte van de draad.'], fb2: [null, 'De zekering beschermt tegen meer dan 16 A, niet tegen een te dunne draad.', 'Andersom: dunner = grotere weerstand.', 'De spanning blijft 230 V.'], uitleg: 'Opgave 13: 15,7 A mag op de groep, maar de dunne draad wordt heet; de isolatie kan smelten en er kan kortsluiting ontstaan.' },
    { id: 'u27', type: 'twee', v: 'Een wasdroger (2,4 kW) en een wasmachine (2,5 kW) zitten op dezelfde groep.<br><b>Wat gebeurt er als ze tegelijk aan staan?</b>', o1: ['De zekering schakelt uit', 'De aardlekschakelaar schakelt uit', 'Er gebeurt niets'], a1: 0,
      o2: ['Samen is het vermogen 4,9 kW: de stroom wordt 21 A, meer dan 16 A', 'Er lekt stroom naar de aarde', 'Twee apparaten op één groep geeft kortsluiting', 'De spanning wordt 460 V'], a2: 0,
      fb1: [null, 'Er lekt niets naar de aarde.', 'Reken de stroom uit.'], fb2: [null, 'Nee.', 'Het is overbelasting, geen kortsluiting.', 'Parallel blijft het 230 V.'], uitleg: 'Overbelasting: <i>I</i> = 4900/230 = 21 A > 16 A.' },
    { id: 'u28', type: 'twee', v: 'Met een spanningzoeker raak je de blauwe draad van een stopcontact aan.<br><b>Gaat het lampje van de spanningzoeker branden?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De nuldraad heeft een spanning van 0 V ten opzichte van de aarde', 'De nuldraad heeft 230 V', 'Een spanningzoeker werkt alleen op de aarddraad', 'Er loopt nooit stroom door de nuldraad'], a2: 0,
      fb1: [null, 'Blauw is de nuldraad.'], fb2: [null, 'Bruin heeft 230 V.', 'Nee: die heeft ook 0 V.', 'Als een apparaat aan staat loopt er wel stroom door, maar de spanning is 0 V.'], uitleg: 'Opgave 16: alleen bij de bruine fasedraad (230 V) loopt er via de spanningzoeker en jou een kleine stroom naar de aarde.' },
    { id: 'u29', type: 'twee', v: 'Je krijgt een schok van 20 mA via je lichaam naar de aarde.<br><b>Schakelt de aardlekschakelaar uit?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Hij schakelt pas uit bij een lekstroom van meer dan 30 mA', 'Hij schakelt pas uit boven 16 A', 'Hij reageert op elke schok', 'Hij reageert alleen bij kortsluiting'], a2: 0,
      fb1: [null, '20 mA is minder dan 30 mA.'], fb2: [null, '16 A hoort bij de zekering.', 'Alleen boven 30 mA.', 'Bij kortsluiting reageert de zekering.'], uitleg: 'Opgave 19: onder 30 mA voel je de schok wel, maar de aardlekschakelaar reageert niet.' },
    { id: 'u30', type: 'twee', v: 'In een vochtige badkamer is de weerstand van je lichaam en de vloer kleiner.<br><b>Wat betekent dat bij een schok?</b>', o1: ['De stroom door je lichaam is groter', 'De stroom door je lichaam is kleiner', 'Er verandert niets'], a1: 0,
      o2: ['Bij dezelfde spanning geeft een kleinere weerstand een grotere stroom (<i>I</i> = <i>U</i>/<i>R</i>)', 'Water isoleert', 'De spanning wordt kleiner', 'De aardlekschakelaar werkt niet in een badkamer'], a2: 0,
      fb1: [null, 'Andersom.', 'Kijk naar <i>I</i> = <i>U</i>/<i>R</i>.'], fb2: [null, 'Vochtig geleidt juist beter.', 'Het blijft 230 V.', 'Die werkt overal in de groep.'], uitleg: '<i>I</i> = <i>U</i>/<i>R</i>: kleinere <i>R</i> → grotere <i>I</i> → gevaarlijker.' },
    { id: 'u31', v: 'In welke draad zit de zekering?', o: ['In de fasedraad (bruin)', 'In de nuldraad (blauw)', 'In de aarddraad (geel-groen)', 'In de schakeldraad (zwart)'], a: 0, fb: [null, 'Dan zou het apparaat na uitschakelen nog 230 V hebben.', 'Daar loopt normaal geen stroom.', 'Nee.'], uitleg: 'Opgave 14b: op de fasedraad staat 230 V; daar zit de zekering, zodat het apparaat spanningsloos wordt.' }
  ]},
  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Reageert de zekering? Vermogen in schakelingen, kabelverlies met P = I²R en energie uit een (P,t)-diagram.',
    templates: [
    { id: 'g-R', titel: 'Weerstand van een apparaat', steun: ['b-I'], gen(H) {
        const a = app(H); const I = a.P / 230, R = 230 / I;
        return { tekst: `Op het typeplaatje van ${a.naam} staat: 230 V – ${a.P} W.<br>Bereken de weerstand van het verwarmingselement.`, antw: R, dim: 'R', sig: Math.min(3, Math.max(2, sigP(a.P))), eenheid: 'Ω',
          valk: [[a.P / 230, 'Dat is de stroomsterkte. Bereken daarna nog <i>R</i> = <i>U</i>/<i>I</i>.'], [230 / a.P, 'Bereken eerst de stroomsterkte <i>I</i> = <i>P</i>/<i>U</i> en daarna <i>R</i> = <i>U</i>/<i>I</i>.']],
          uitleg: H.uitw([`<i>U</i> = 230 V`, `<i>P</i> = ${a.P} W`], '<i>R</i>', [`<i>I</i> = <i>P</i>/<i>U</i> = ${a.P} / 230 = ${H.f(I, 4)} A`, `<i>R</i> = <i>U</i>/<i>I</i> = 230 / ${H.f(I, 4)} = ${H.f(R, 4)} Ω`]) }; } },
    { id: 'g-ser', titel: 'Vermogen van één weerstand in serie', steun: ['b-P'], gen(H) {
        const r = kiesR(2), U = H.kies([6.0, 9.0, 12, 24]), k = H.int(0, 1); const Rt = r[0] + r[1], I = U / Rt, Uk = I * r[k], P = Uk * I;
        const fig = S.schema({ t: 'ser', e: r.map((x, i) => ({ t: 'R', l: x + ' Ω', n: 'R' + sub[i] })) }, { bron: H.f(U, 2) + ' V' });
        return { tekst: `Twee weerstanden van ${r[0]} Ω en ${r[1]} Ω staan in serie op ${H.f(U, 2)} V (zie schema).<br>Bereken het elektrisch vermogen van <i>R</i>${sub[k]}.`, fig, antw: P, dim: 'P', sig: 2, eenheid: H.kies(['W', 'W', 'mW']),
          valk: [[U * I, 'Dat is het vermogen van de hele schakeling. Gebruik de spanning over <i>R</i>' + sub[k] + ' alleen.'], [U * U / r[k], 'Over <i>R</i>' + sub[k] + ' staat niet de volle bronspanning: in serie wordt de spanning verdeeld.']],
          uitleg: H.uitw([`<i>U</i> = ${H.f(U, 2)} V`, `<i>R</i>₁ = ${r[0]} Ω, <i>R</i>₂ = ${r[1]} Ω`], `<i>P</i> van <i>R</i>${sub[k]}`, [`<i>R</i><sub>tot</sub> = ${r[0]} + ${r[1]} = ${Rt} Ω`, `<i>I</i> = <i>U</i>/<i>R</i><sub>tot</sub> = ${H.f(U, 2)} / ${Rt} = ${H.f(I, 3)} A`, `<i>U</i>${sub[k]} = <i>IR</i>${sub[k]} = ${H.f(I, 3)} × ${r[k]} = ${H.f(Uk, 3)} V`, `<i>P</i> = <i>U</i>${sub[k]}<i>I</i> = ${H.f(Uk, 3)} × ${H.f(I, 3)} = ${H.f(P, 3)} W`]) }; } },
    { id: 'g-koker', titel: 'Stroomsterkte uit energie en tijd', steun: ['b-PEt'], gen(H) {
        const P = H.kies([1.8, 2.0, 2.2, 2.4]), t = H.kies([[6, 0.1], [7.5, 0.125], [9, 0.15], [12, 0.2]]); const E = P * t[1], I = P * 1000 / 230;
        return { tekst: `In het verwarmingselement van een waterkoker wordt in ${H.f(t[0], 2)} minuten ${H.f(E, 3)} kWh aan elektrische energie omgezet in warmte. De waterkoker is aangesloten op het lichtnet (230 V).<br>Bereken de stroomsterkte in het verwarmingselement.`, antw: I, dim: 'Ia', sig: 2, eenheid: 'A',
          valk: [[E / t[1] / 230, 'Je rekende met kW. Reken het vermogen om naar W voordat je <i>I</i> = <i>P</i>/<i>U</i> gebruikt.']],
          uitleg: H.uitw([`<i>E</i> = ${H.f(E, 3)} kWh, <i>U</i> = 230 V`, `<i>t</i> = ${H.f(t[0], 2)} min = ${H.f(t[1], 3)} h`], '<i>I</i>', [`<i>P</i> = <i>E</i>/<i>t</i> = ${H.f(E, 3)} / ${H.f(t[1], 3)} = ${H.f(P, 3)} kW = ${H.f(P * 1000, 3)} W`, `<i>I</i> = <i>P</i>/<i>U</i> = ${H.f(P * 1000, 3)} / 230 = ${H.f(I, 3)} A`]) }; } },
    { id: 'g-par', titel: 'Vermogen van parallelle lampen', steun: ['b-P'], gen(H) {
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
    { id: 'g-kabel', titel: 'Vermogensverlies in een verlengkabel', steun: ['b-I'], gen(H) {
        const P = H.kies([1500, 1800, 2000, 2200]), Rk = H.kies([0.60, 0.70, 0.82, 0.90, 1.2]); const Ia = P / 230, Ra = 230 / Ia, Rt = Ra + Rk, I = 230 / Rt, Pk = I * I * Rk;
        return { tekst: `Een frituurpan (230 V – ${P} W) wordt aangesloten via een lange verlengkabel. De twee aders van de kabel hebben samen een weerstand van ${H.f(Rk, 2)} Ω. Neem aan dat de weerstand van de frituurpan niet verandert.<br>Bereken het vermogen dat in de verlengkabel verloren gaat.`, antw: Pk, dim: 'P', sig: 2, eenheid: 'W', marge: 0.03,
          valk: [[Ia * Ia * Rk, 'Bijna goed: je vergat dat de stroom iets kleiner wordt door de extra weerstand van de kabel. Reken met <i>R</i><sub>tot</sub>.'], [230 * 230 / Rk, 'Over de kabel staat niet 230 V. De kabel staat in serie met de pan.']],
          uitleg: H.uitw([`<i>P</i> = ${P} W, <i>U</i> = 230 V`, `<i>R</i><sub>kabel</sub> = ${H.f(Rk, 2)} Ω`], '<i>P</i><sub>kabel</sub>', [`<i>I</i> = ${P} / 230 = ${H.f(Ia, 3)} A → <i>R</i><sub>pan</sub> = 230 / ${H.f(Ia, 3)} = ${H.f(Ra, 3)} Ω`, `<i>R</i><sub>tot</sub> = ${H.f(Ra, 3)} + ${H.f(Rk, 2)} = ${H.f(Rt, 3)} Ω`, `<i>I</i> = 230 / ${H.f(Rt, 3)} = ${H.f(I, 3)} A`, `<i>U</i><sub>kabel</sub> = <i>IR</i><sub>kabel</sub> = ${H.f(I * Rk, 3)} V`, `<i>P</i><sub>kabel</sub> = <i>U</i><sub>kabel</sub><i>I</i> = ${H.f(I * Rk, 3)} × ${H.f(I, 3)} = ${H.f(Pk, 3)} W`]) }; } },
    { id: 'g-led', titel: 'Vermogen van een led uit het (I,U)-diagram', steun: ['b-P'], gen(H) {
        const Ul = H.kies([1.7, 1.8, 1.9]); const Ub = 3 * Ul, Il = 100 * (Ul - 1.5) ** 2, P = Ul * Il / 1000;
        const pts = []; for (let i = 0; i <= 60; i++) { const u = 2.0 * i / 60; pts.push([u, u < 1.5 ? 0 : 100 * (u - 1.5) ** 2]); }
        const fig = H.svgGrafiek({ x: { max: 2.0, stap: 0.1, lab: 'U (V)', elke: 5 }, y: { max: 20, stap: 1, lab: 'I (mA)', elke: 5 }, lijnen: [pts] });
        return { tekst: `Drie gelijke leds staan in serie op een spanningsbron van ${H.f(Ub, 2)} V. Het diagram hoort bij één led.<br>Bereken het vermogen van één led.`, fig, antw: P, dim: 'P', sig: 2, eenheid: 'mW', marge: 0.06,
          valk: [[Ub * Il / 1000, 'Over één led staat maar een derde van de bronspanning.'], [Ul * Il, 'Reken de stroomsterkte om: mA → A.']],
          uitleg: H.uitw([`<i>U</i><sub>bron</sub> = ${H.f(Ub, 2)} V, 3 leds in serie`, 'diagram'], '<i>P</i> van één led', [`Serie, gelijke leds: <i>U</i><sub>led</sub> = ${H.f(Ub, 2)} / 3 = ${H.f(Ul, 2)} V`, `Aflezen bij ${H.f(Ul, 2)} V: <i>I</i> = ${H.f(Il, 2)} mA = ${H.f(Il / 1000, 2)} A`, `<i>P</i> = <i>UI</i> = ${H.f(Ul, 2)} × ${H.f(Il / 1000, 2)} = ${H.f(P, 2)} W`]) }; } },
    { id: 'g-zekering', titel: 'Reageert de zekering?', steun: ['b-Igroep'], gen(H) {
        const r = kiesApps(H, 3).map(x => x); const P = r.reduce((s, x) => s + x[1], 0), I = P / 230; const doorslaan = I > 16;
        return { mc: true, v: `Op één groep (230 V, zekering 16 A) worden ${lijst(r)} tegelijk aangezet.<br><b>Bereken de stroomsterkte. Wat gebeurt er?</b>`,
          o: [`<i>I</i> = ${H.f(I, 3)} A: de zekering ${doorslaan ? 'schakelt de stroom uit' : 'blijft aan'}`, `<i>I</i> = ${H.f(I, 3)} A: de zekering ${doorslaan ? 'blijft aan' : 'schakelt de stroom uit'}`, `<i>I</i> = ${H.f(P / 230 / 3, 3)} A: de zekering blijft aan`, `<i>I</i> = ${H.f(P / 1000, 3)} A: de zekering blijft aan`],
          uitleg: H.uitw([`<i>U</i> = 230 V, zekering 16 A`, r.map(x => x[1] + ' W').join(' + ')], 'reageert de zekering?', [`<i>P</i><sub>totaal</sub> = ${P} W`, `<i>I</i> = <i>P</i>/<i>U</i> = ${P} / 230 = ${H.f(I, 3)} A`, doorslaan ? 'Meer dan 16 A: de zekering schakelt de stroom uit.' : 'Minder dan 16 A: de zekering blijft aan.']).replace('{{ANTW}}', doorslaan ? 'De zekering schakelt uit.' : 'De zekering blijft aan.') }; } },
    { id: 'g-past', titel: 'Hoeveel vermogen kan er nog bij?', steun: ['b-Pmax'], gen(H) {
        const r = kiesApps(H, 2); const P = r.reduce((s, x) => s + x[1], 0); if (P > 3400) return this.gen(H); const rest = 16 * 230 - P;
        return { tekst: `Op een groep van 230 V met een zekering van 16 A staan al ${lijst(r)} aan.<br>Bereken hoeveel vermogen je nog extra kunt aansluiten voordat de zekering uitschakelt.`, antw: rest, dim: 'P', sig: sigInt(rest), marge: 0.01, eenheid: 'W',
          valk: [[3680, 'Dat is het totale vermogen van de groep. Trek er nog af wat al aan staat.']],
          uitleg: H.uitw([`<i>U</i> = 230 V, <i>I</i><sub>max</sub> = 16 A`, r.map(x => x[1] + ' W').join(' + ')], '<i>P</i><sub>extra</sub>', [`<i>P</i><sub>max</sub> = <i>UI</i> = 230 × 16 = 3680 W`, `Al in gebruik: ${P} W`, `<i>P</i><sub>extra</sub> = 3680 − ${P} = ${rest} W`]) }; } },
    { id: 'g-zoeker', titel: 'Stroom door een spanningzoeker', steun: ['b-Rlichaam'], gen(H) {
        const Rz = H.kies([0.5, 1.0, 1.5, 2.0]), Rl = H.kies([1.0, 2.0, 3.0]); const Rt = (Rz + Rl / 1000) * 1e6, I = 230 / Rt;
        return { tekst: `In een spanningzoeker zit een lampje in serie met een weerstand van ${H.f(Rz, 2)} MΩ. Je houdt de spanningzoeker tegen de fasedraad (230 V). De stroom gaat door de spanningzoeker en je lichaam (${H.f(Rl, 2)} kΩ) naar de aarde. Verwaarloos de weerstand van het lampje.<br>Bereken de stroomsterkte door je lichaam.`, antw: I, dim: 'Ia', sig: 2, eenheid: H.kies(['mA', 'µA']),
          valk: [[230 / (Rl * 1000), 'Je vergat de grote weerstand in de spanningzoeker. Die staat in serie met je lichaam.']],
          uitleg: H.uitw([`<i>U</i> = 230 V`, `<i>R</i> = ${H.f(Rz, 2)} MΩ en <i>R</i><sub>lichaam</sub> = ${H.f(Rl, 2)} kΩ in serie`], '<i>I</i>', [`<i>R</i><sub>tot</sub> = ${H.f(Rz * 1e6, 2)} + ${H.f(Rl * 1000, 2)} = ${H.f(Rt, 4)} Ω`, `<i>I</i> = <i>U</i>/<i>R</i><sub>tot</sub> = 230 / ${H.f(Rt, 4)} = ${H.f(I, 3)} A`, '<span class="let">Veel kleiner dan 30 mA: daarom is de spanningzoeker veilig.</span>']) }; } },
{ id: 'g-haspel', titel: 'Kachel aan een kabelhaspel', steun: ['b-I', 'b-P'], gen(H) {
        const P = H.kies([2000, 2200, 2500, 3000]), l = H.kies([25, 30, 40, 50]), d = H.kies([0.70, 0.80, 1.0]);
        const A = Math.PI * (d / 2 * 1e-3) ** 2, Rk = 17e-9 * 2 * l / A, I0 = P / 230, Rh = 230 / I0, I = 230 / (Rh + Rk), Pw = I * I * Rh;
        return { tekst: `Een elektrische kachel (230 V – ${P} W) wordt aangesloten via een volledig afgerolde kabelhaspel van ${l} m. In de kabel zitten twee koperen aders (heen en terug), elk met een diameter van ${H.f(d, 2)} mm. Neem aan dat de weerstand van de kachel niet verandert.<br>Bereken het vermogen van de kachel als hij via de haspel is aangesloten. Gebruik <i>P</i> = <i>I</i>²<i>R</i>. (Zoek ρ<sub>koper</sub> op in BiNaS tabel 8.)`, antw: Pw, dim: 'P', sig: 2, eenheid: H.kies(['W', 'kW']), marge: 0.03,
          valk: [[P, 'Het vermogen op het typeplaatje geldt bij 230 V over de kachel. Door de weerstand van de kabel staat er nu minder spanning over de kachel.']],
          uitleg: H.uitw([`<i>P</i> = ${P} W bij 230 V`, `<i>l</i> = 2 × ${l} = ${2 * l} m (twee aders), <i>d</i> = ${H.f(d, 2)} mm`, 'ρ<sub>koper</sub> = 17·10⁻⁹ Ω m (BiNaS tabel 8)'], '<i>P</i><sub>kachel</sub>', [`<i>I</i> = <i>P</i>/<i>U</i> = ${P} / 230 = ${H.f(I0, 3)} A → <i>R</i><sub>kachel</sub> = <i>U</i>/<i>I</i> = ${H.f(Rh, 3)} Ω`, `<i>A</i> = π<i>r</i>² = π × (${H.f(d / 2 * 1e-3, 3)})² = ${H.f(A, 3)} m²`, `<i>R</i><sub>kabel</sub> = ρ<i>l</i>/<i>A</i> = 17·10⁻⁹ × ${2 * l} / ${H.f(A, 3)} = ${H.f(Rk, 3)} Ω`, `Serie: <i>I</i> = 230 / (${H.f(Rh, 3)} + ${H.f(Rk, 3)}) = ${H.f(I, 3)} A`, `<i>P</i><sub>kachel</sub> = <i>I</i>²<i>R</i><sub>kachel</sub> = ${H.f(I, 3)}² × ${H.f(Rh, 3)} = ${H.f(Pw, 3)} W`]) }; } },
{ id: 'g-dag', titel: 'Energiegebruik uit een (<i>P</i>,<i>t</i>)-diagram', steun: ['b-Ekwh'], gen(H) {
        const a = H.kies([7, 8, 9]), b = H.kies([12, 13, 14]), c = H.kies([17, 18]), e = H.kies([22, 23]);
        const lv = [0.20, 0.25, 0.30, 0.35, 0.40, 0.45, 0.50, 0.55, 0.60, 0.65, 0.70, 0.75, 0.80, 0.85];
        const P0 = H.kies([0.15, 0.20, 0.25]), P1 = H.kies(lv), P2 = H.kies(lv), P3 = H.kies(lv.slice(6));
        const seg = [[0, a, P0], [a, b, P1], [b, c, P2], [c, e, P3], [e, 24, P0]];
        const pts = []; seg.forEach(s => { pts.push([s[0], s[2]], [s[1], s[2]]); });
        const Ek = seg.reduce((s, x) => s + (x[1] - x[0]) * x[2], 0);
        const fig = H.svgGrafiek({ x: { max: 24, stap: 1, lab: 't (h)', elke: 2 }, y: { max: 1.0, stap: 0.05, lab: 'P (kW)', elke: 2 }, lijnen: [pts] });
        const wat = H.kies(['E', 'Pgem']);
        const st = seg.map(s => `${s[0]}–${s[1]} h: ${H.f(s[2], 2)} kW × ${s[1] - s[0]} h = ${H.f(s[2] * (s[1] - s[0]), 3)} kWh`).concat([`<i>E</i> = ${H.f(Ek, 3)} kWh`]);
        if (wat === 'E') return { tekst: 'Het (<i>P</i>,<i>t</i>)-diagram geeft (vereenvoudigd) het elektrisch vermogen dat een huishouden gedurende één dag gebruikt.<br>Bepaal het energiegebruik op deze dag. (Energie in kWh = vermogen in kW × tijd in h.)', fig, antw: Ek * 3.6e6, dim: 'E', sig: 2, eenheid: 'kWh', marge: 0.03,
          uitleg: H.uitw(['(<i>P</i>,<i>t</i>)-diagram over 24 h'], '<i>E</i> in kWh', ['<i>E</i> = <i>Pt</i> per stuk (= oppervlakte onder de grafiek):'].concat(st)) };
        return { tekst: 'Het (<i>P</i>,<i>t</i>)-diagram geeft (vereenvoudigd) het elektrisch vermogen dat een huishouden gedurende één dag gebruikt.<br>Bepaal het gemiddelde vermogen op deze dag.', fig, antw: Ek / 24 * 1000, dim: 'P', sig: 2, eenheid: H.kies(['W', 'kW']), marge: 0.03,
          uitleg: H.uitw(['(<i>P</i>,<i>t</i>)-diagram over 24 h'], '<i>P</i><sub>gem</sub>', ['Eerst de energie (oppervlakte onder de grafiek):'].concat(st, [`<i>P</i><sub>gem</sub> = <i>E</i>/<i>t</i> = ${H.f(Ek, 3)} / 24 = ${H.f(Ek / 24, 3)} kW`])) }; } }
  ]}
  ]
};
})();
