/* Individueel oefenen – HAVO · H9 Elektriciteit 2 · §9.2 Elektriciteit in huis
   Bron: Polaris natuurkunde havo 5, hoofdstuk 9 (blz. 104–105), opgaven 11–21. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const APP = [['een waterkoker', 2200], ['een tosti-ijzer', 930], ['een broodrooster', 850], ['een magnetron', 1100], ['een koffiezetapparaat', 1400], ['een stofzuiger', 900], ['een föhn', 1800], ['een wasmachine', 2500], ['een strijkijzer', 2000], ['een frituurpan', 1800], ['een laptop', 65], ['een televisie', 120], ['een koelkast', 150], ['een ledlamp', 9]];
const kiesApps = (H, n) => { const a = APP.slice(), r = []; for (let i = 0; i < n; i++) r.push(a.splice(Math.floor(Math.random() * a.length), 1)[0]); return r; };
const lijst = r => r.map(x => `${x[0]} (${x[1]} W)`).join(', ').replace(/, ([^,]*)$/, ' en $1');
const sigInt = x => String(Math.round(Math.abs(x))).replace(/0+$/, '').length || 1;
const euro = x => '€ ' + x.toFixed(2).replace('.', ',');

window.OEFENSETS['h4h9-2'] = {
  titel: '§9.2 Elektriciteit in huis',
  boek: 'Polaris havo 5, §9.2 (blz. 104–105)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Huisinstallatie, meterkast, draadkleuren en veiligheid: zekering, randaarde, aardlekschakelaar en dubbele isolatie.',
    items: [
    { id: 't01', v: 'Wat meet de kWh-meter in de meterkast?', o: ['Hoeveel elektrische energie er in huis gebruikt wordt', 'Hoe groot het totale vermogen op elk moment is in huis', 'Hoe groot de spanning van het lichtnet in huis is', 'Hoeveel stroom er naar de aarde lekt'], a: 0, fb: [null, 'De meter telt energie in kWh op.', 'Nee.', 'Dat doet de aardlekschakelaar.'], uitleg: 'De kWh-meter meet de gebruikte elektrische energie (in kWh).' },
    { id: 't02', v: 'Waarmee kun je in één keer de stroom in het hele huis afsluiten?', o: ['De hoofdschakelaar', 'De kWh-meter', 'Een zekering', 'De randaarde'], a: 0, uitleg: 'Met de hoofdschakelaar sluit je de stroom in één keer af.' },
    { id: 't03', v: 'Hoe is de huisinstallatie na de hoofdzekering opgebouwd?', o: ['In hoofdgroepen met elk een aardlekschakelaar; elke hoofdgroep splitst in groepen met elk een zekering', 'In groepen met elk een eigen kWh-meter; elke groep splitst in stopcontacten met elk een aardlekschakelaar', 'Alle stopcontacten zitten in één groep', 'In hoofdgroepen met elk een zekering; elke hoofdgroep splitst in groepen met elk een aardlekschakelaar'], a: 0, uitleg: 'Hoofdkabel → kWh-meter → hoofdschakelaar en hoofdzekering → hoofdgroepen (aardlekschakelaar) → groepen (zekering).' },
    { id: 't04', v: 'Welke kleur heeft de fasedraad?', o: ['Bruin', 'Blauw', 'Zwart', 'Geel-groen'], a: 0, fb: [null, 'Blauw is de nuldraad.', 'Zwart is de schakeldraad.', 'Geel-groen is de aarddraad.'], uitleg: 'Bruin = fasedraad (230 V).' },
    { id: 't05', v: 'Welke kleur heeft de nuldraad en wat is de spanning ervan?', o: ['Blauw, 0 V', 'Bruin, 230 V', 'Blauw, 230 V', 'Geel-groen, 0 V'], a: 0, uitleg: 'De blauwe nuldraad (0 V) maakt de stroomkring gesloten.' },
    { id: 't06', v: 'Wat is de schakeldraad?', o: ['De zwarte draad tussen een schakelaar en een lichtpunt', 'De bruine draad naar alle stopcontacten', 'De draad die de behuizing met de aarde verbindt', 'De draad van de hoofdschakelaar naar de kWh-meter'], a: 0, uitleg: 'Zwart = schakeldraad: tussen schakelaar en lamp.' },
    { id: 't07', v: 'Waartoe dient de geel-groene aarddraad?', o: ['Hij verbindt de metalen behuizing van een apparaat met de aarde', 'Hij voert de stroom van een apparaat terug naar de meterkast', 'Hij levert de spanning van 230 V', 'Hij verbindt de schakelaar met de lamp (de geschakelde draad)'], a: 0, uitleg: 'De aarddraad verbindt de behuizing met de aardleiding die de grond in gaat.' },
    { id: 't08', v: 'Bij welke stroomsterkte onderbreekt een zekering in een huisgroep de stroomkring?', o: ['Boven 16 A', 'Boven 30 mA', 'Boven 230 A', 'Boven 1 A'], a: 0, fb: [null, '30 mA hoort bij de aardlekschakelaar.', 'Veel te groot.', 'Veel te klein.'], uitleg: 'Een groep is beveiligd met een zekering van 16 A.' },
    { id: 't09', v: 'Wanneer is er sprake van overbelasting?', o: ['Als er te veel apparaten op één groep zijn aangesloten', 'Als de fasedraad rechtstreeks contact maakt met de nuldraad', 'Als er stroom naar de aarde lekt', 'Als een apparaat dubbel geïsoleerd is'], a: 0, fb: [null, 'Dat is kortsluiting.', 'Daar reageert de aardlekschakelaar op.', 'Nee.'], uitleg: 'Overbelasting: te veel vermogen op één groep → stroom groter dan 16 A.' },
    { id: 't10', v: 'Wat is kortsluiting?', o: ['De fasedraad maakt rechtstreeks contact met de nuldraad, waardoor de stroom heel groot wordt', 'Er zijn te veel apparaten op één groep aangesloten, waardoor de stroom groter wordt dan 16 A', 'De fasedraad maakt contact met de behuizing, waardoor de stroom via je lichaam wegloopt', 'Een draad is te kort'], a: 0, fb: [null, 'Dat is overbelasting.', 'Daar reageert de aardlekschakelaar op.', 'Nee.'], uitleg: 'Bij kortsluiting gaat de stroom niet meer door het apparaat en wordt hij heel groot; de zekering reageert.' },
    { id: 't11', v: 'Welke apparaten hebben randaarde nodig?', o: ['Apparaten met een metalen buitenkant', 'Alle apparaten met een stekker', 'Apparaten met een kunststof behuizing', 'Alleen apparaten met een batterij'], a: 0, uitleg: 'Een metalen buitenkant kan onder spanning komen; via de aarddraad loopt de stroom dan weg.' },
    { id: 't12', v: 'Wat meet een aardlekschakelaar?', o: ['Het verschil tussen de stroom die naar de groepen gaat en de stroom die terugkomt', 'De totale stroom die op dat moment door alle groepen in huis samen loopt', 'Het verschil tussen de spanning van de fasedraad en die van de nuldraad', 'De gebruikte energie'], a: 0, uitleg: 'Is er een verschil, dan lekt er ergens stroom weg (bijvoorbeeld via iemand naar de aarde).' },
    { id: 't13', v: 'Bij welke lekstroom schakelt een aardlekschakelaar de stroom uit?', o: ['Meer dan 30 mA', 'Meer dan 16 A', 'Meer dan 30 A', 'Meer dan 230 mA'], a: 0, fb: [null, '16 A hoort bij een zekering.', 'Veel te groot.', 'Nee.'], uitleg: 'Een aardlekschakelaar schakelt uit als er meer dan 30 mA naar de aarde lekt.' },
    { id: 't14', v: 'Wat betekent dubbele isolatie?', o: ['De draden in het apparaat zijn geïsoleerd én de behuizing is van isolerend materiaal', 'Het apparaat heeft een aarddraad aan de binnenkant én een aan de metalen buitenkant', 'Het snoer heeft twee lagen koper', 'Het apparaat heeft een eigen zekering én is aangesloten op een groep met een zekering'], a: 0, uitleg: 'Dubbele isolatie: geïsoleerde draden in een behuizing van plastic of rubber; symbool: een vierkantje in een vierkant.' },
    { id: 't15', v: 'Hoe zijn de stopcontacten in een huis geschakeld?', o: ['Parallel, allemaal verbonden met de fasedraad', 'In serie', 'Gemengd', 'Elk stopcontact heeft een eigen kWh-meter'], a: 0, uitleg: 'Alle stopcontacten en schakelaars zijn verbonden met de fasedraad; elk apparaat krijgt 230 V.' },
    { id: 't16', v: 'Waarop reageert de zekering bij kortsluiting en bij overbelasting?', o: ['Op een te grote stroomsterkte', 'Op een te grote spanning', 'Op stroom die naar de aarde lekt', 'Op een te hoge temperatuur van het apparaat'], a: 0, uitleg: 'Bij beide wordt de stroom te groot (meer dan 16 A).' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Stroom op een groep, maximaal vermogen van een groep, energie en kosten.',
    templates: [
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
    { id: 'b-kosten', titel: 'Kosten van elektrische energie', gen(H) {
        const E = H.n(1.5, 12, 2), prijs = H.kies([0.21, 0.25, 0.28, 0.30, 0.32]); const k = E.v * prijs;
        return { tekst: `Een apparaat gebruikt ${E.t} kWh. Eén kWh kost ${euro(prijs)}.<br>Bereken de kosten in euro.`, antw: k, dim: '-', sig: 2,
          uitleg: H.uitw([`<i>E</i> = ${E.t} kWh`, `prijs = ${euro(prijs)} per kWh`], 'kosten', [`kosten = ${E.t} × ${H.f(prijs, 2)} = € ${H.f(k, 3)}`]) }; } },
    { id: 'b-Ekwh', titel: 'Energie van een apparaat in kWh', gen(H) {
        const a = H.kies(APP.filter(x => x[1] >= 800)), t = H.kies([0.5, 1.5, 2.0, 2.5, 3.0]); const E = a[1] * t * 3600;
        return { tekst: `${a[0][0].toUpperCase() + a[0].slice(1)} (${a[1]} W) staat ${H.f(t, 2)} uur aan.<br>Bereken de energie in kWh.`, antw: E, dim: 'E', sig: 2, eenheid: 'kWh',
          valk: [[a[1] * 1000 * t * 3600, 'Reken het vermogen om naar kW: deel door 1000.']],
          uitleg: H.uitw([`<i>P</i> = ${a[1]} W = ${H.f(a[1] / 1000, 3)} kW`, `<i>t</i> = ${H.f(t, 2)} h`], '<i>E</i>', [`<i>E</i> = <i>Pt</i> = ${H.f(a[1] / 1000, 3)} × ${H.f(t, 2)} = ${H.f(E / 3.6e6, 3)} kWh`]) }; } },
    { id: 'b-tijd', titel: 'Tijd uit energie en vermogen', gen(H) {
        const P = H.kies([1.2, 1.5, 2.0, 2.4, 3.0]), E = H.n(2.0, 9.0, 2); const t = E.v / P;
        return { tekst: `Een wasdroger met een vermogen van ${H.f(P, 2)} kW gebruikt ${E.t} kWh.<br>Bereken hoe lang de droger aan heeft gestaan.`, antw: t * 3600, dim: 't', sig: 2, eenheid: 'h',
          valk: [[E.v * P * 3600, 'Je vermenigvuldigde. Uit <i>E</i> = <i>Pt</i> volgt <i>t</i> = <i>E</i>/<i>P</i>.']],
          uitleg: H.uitw([`<i>E</i> = ${E.t} kWh`, `<i>P</i> = ${H.f(P, 2)} kW`], '<i>t</i>', [`<i>t</i> = <i>E</i>/<i>P</i> = ${E.t} / ${H.f(P, 2)} = ${H.f(t, 3)} h`]) }; } },
    { id: 'b-Rlichaam', titel: 'Weerstand van je lichaam bij een schok (opgave 18)', gen(H) {
        const I = H.kies([20, 25, 30, 40, 50]); const R = 230 / (I / 1000);
        return { tekst: `Iemand raakt de fasedraad (230 V) aan en staat op de grond. Door het lichaam loopt een stroom van ${I} mA naar de aarde.<br>Bereken de weerstand van het lichaam.`, antw: R, dim: 'R', sig: 2, eenheid: H.kies(['Ω', 'kΩ']),
          valk: [[230 / I, 'Reken de stroom om naar ampère: ' + I + ' mA = ' + H.f(I / 1000, 2) + ' A.']],
          uitleg: H.uitw([`<i>U</i> = 230 V`, `<i>I</i> = ${I} mA = ${H.f(I / 1000, 2)} A`], '<i>R</i>', [`<i>R</i> = <i>U</i>/<i>I</i> = 230 / ${H.f(I / 1000, 2)} = ${H.f(R, 3)} Ω`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Welke beveiliging reageert, en waarom? Gevaarlijke situaties in huis.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een hond knaagt de isolatie van het snoer van een brandende lamp door. De fasedraad raakt de nuldraad.<br><b>Welke beveiliging reageert?</b>', o1: ['De zekering', 'De aardlekschakelaar', 'De randaarde', 'Geen enkele'], a1: 0,
      o2: ['Er ontstaat kortsluiting: de stroom wordt heel groot', 'Er lekt stroom via de hond en de vloer naar de aarde', 'De behuizing komt onder spanning', 'De spanning tussen fase en nul wordt veel te hoog'], a2: 0,
      fb1: [null, 'Er lekt geen stroom naar de aarde: alles gaat via fase en nul.', 'Er is geen metalen behuizing.', 'Er gebeurt wel iets.'], fb2: [null, 'De stroom loopt gewoon terug via de nuldraad.', 'Nee.', 'De spanning blijft 230 V.'], uitleg: 'Opgave 12a: kortsluiting → zeer grote stroom → de zekering schakelt uit.' },
    { id: 'u02', type: 'twee', v: 'Je raakt per ongeluk de fasedraad aan terwijl je op de vloer staat.<br><b>Welke beveiliging beschermt je?</b>', o1: ['De aardlekschakelaar', 'De zekering', 'De randaarde', 'De hoofdschakelaar'], a1: 0,
      o2: ['Er gaat stroom via jou naar de aarde, dus er komt minder terug dan er heen gaat', 'De stroom door de groep wordt veel groter dan 16 A, dus de zekering schakelt hem uit', 'De aarddraad voert de stroom af, zodat er geen stroom door je lichaam loopt', 'De spanning daalt'], a2: 0,
      fb1: [null, 'De stroom door je lichaam is veel kleiner dan 16 A.', 'Die beschermt alleen bij een metalen behuizing.', 'Die moet je zelf omzetten.'], fb2: [null, 'Een paar tiende ampère is al gevaarlijk; 16 A wordt niet gehaald.', 'Je raakt de draad zelf aan.', 'Nee.'], uitleg: 'Een verschil van meer dan 30 mA tussen heen- en terugstroom → aardlekschakelaar schakelt uit.' },
    { id: 'u03', type: 'twee', v: 'Een wasmachine heeft een maximaal vermogen van 3,0 kW.<br><b>Waarom krijgt hij een eigen groep?</b>', o1: ['Anders raakt de groep snel overbelast', 'Wasmachines werken op een andere spanning', 'Dan hoeft er geen aarddraad in', 'Dan verbruikt hij minder energie'], a1: 0,
      o2: ['3,0 kW geeft al 13 A; met nog een apparaat erbij wordt het meer dan 16 A', 'Op een eigen groep krijgt hij meer spanning en haalt hij de 3,0 kW wel', 'Een eigen groep heeft geen zekering', 'Op een eigen groep loopt er minder stroom door de wasmachine dan op een gedeelde'], a2: 0,
      fb1: [null, 'Ook 230 V.', 'Een wasmachine heeft juist randaarde nodig.', 'Het energiegebruik is hetzelfde.'], fb2: [null, 'Elke groep heeft 230 V.', 'Elke groep heeft een zekering.', 'De stroom door de wasmachine is hetzelfde.'], uitleg: '<i>I</i> = 3000/230 = 13 A. Samen met een ander groot apparaat wordt de 16 A overschreden.' },
    { id: 'u04', type: 'twee', v: 'Een föhn heeft een plastic behuizing met het symbool ⧈ (dubbele isolatie).<br><b>Heeft de föhn randaarde nodig?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De behuizing is isolerend, dus die kan niet onder spanning komen', 'Een föhn gebruikt te weinig vermogen om gevaarlijk te kunnen zijn', 'Een föhn werkt op gelijkspanning', 'De aardlekschakelaar vervangt de randaarde bij elk apparaat'], a2: 0,
      fb1: [null, 'Kijk naar het materiaal van de behuizing.'], fb2: [null, 'Een föhn heeft juist een groot vermogen.', 'Nee: 230 V wisselspanning.', 'Dat is niet de reden.'], uitleg: 'Dubbele isolatie: als een draad loskomt, komt de buitenkant toch niet onder spanning.' },
    { id: 'u05', type: 'twee', v: 'Iemand trekt een stekker aan het snoer uit het stopcontact. De fasedraad schiet los en raakt de metalen behuizing van het apparaat.<br><b>Wat gebeurt er bij een apparaat met randaarde?</b>', o1: ['De stroom loopt via de aarddraad weg en de aardlekschakelaar schakelt uit', 'Er gebeurt niets: door de aarddraad loopt pas stroom als iemand het aanraakt', 'De behuizing blijft onder spanning en wie het apparaat aanraakt krijgt een schok'], a1: 0,
      o2: ['De behuizing is via de aarddraad met de aarde verbonden', 'De zekering voorkomt dat de behuizing onder spanning komt', 'Metaal geleidt geen stroom', 'De nuldraad voert de stroom af'], a2: 0,
      fb1: [null, 'Er loopt wel stroom naar de aarde.', 'Dat voorkomt de randaarde juist.'], fb2: [null, 'Niet de zekering.', 'Metaal geleidt juist goed.', 'Het gaat om de aarddraad.'], uitleg: 'Randaarde voert de stroom af naar de aarde; de aardlekschakelaar merkt het verschil en schakelt uit.' },
    { id: 'u06', type: 'twee', v: 'Een leerling sluit op een stekkerdoos met een dunne draad apparaten aan met samen 3,6 kW. De zekering van 16 A schakelt niet uit (<i>I</i> = 15,7 A).<br><b>Is dit veilig?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Een dunne draad heeft een grotere weerstand en wordt bij zo’n grote stroom warm; de isolatie kan smelten', 'De zekering van 16 A schakelt niet uit, dus de stroom is voor alle onderdelen klein genoeg: geen gevaar', 'Een dunne draad heeft een kleinere weerstand, dus er wordt in de stekkerdoos minder warmte ontwikkeld', 'De spanning over de stekkerdoos wordt te hoog'], a2: 0,
      fb1: [null, 'Kijk naar de dikte van de draad.'], fb2: [null, 'De zekering beschermt tegen meer dan 16 A, niet tegen een te dunne draad.', 'Andersom: dunner = grotere weerstand.', 'De spanning blijft 230 V.'], uitleg: 'Opgave 13: 15,7 A mag op de groep, maar de dunne draad wordt heet; de isolatie kan smelten en er kan kortsluiting ontstaan.' },
    { id: 'u07', type: 'twee', v: 'Een wasdroger (2,4 kW) en een wasmachine (2,5 kW) zitten op dezelfde groep.<br><b>Wat gebeurt er als ze tegelijk aan staan?</b>', o1: ['De zekering schakelt uit', 'De aardlekschakelaar schakelt uit', 'Er gebeurt niets'], a1: 0,
      o2: ['Samen is het vermogen 4,9 kW: de stroom wordt 21 A, meer dan 16 A', 'Er lekt samen meer dan 30 mA naar de aarde: dat is te veel voor de groep', 'Twee apparaten op één groep maken contact met elkaar: dat is kortsluiting', 'De spanning wordt 460 V'], a2: 0,
      fb1: [null, 'Er lekt niets naar de aarde.', 'Reken de stroom uit.'], fb2: [null, 'Nee.', 'Het is overbelasting, geen kortsluiting.', 'Parallel blijft het 230 V.'], uitleg: 'Overbelasting: <i>I</i> = 4900/230 = 21 A > 16 A.' },
    { id: 'u08', type: 'twee', v: 'Met een spanningzoeker raak je de blauwe draad van een stopcontact aan.<br><b>Gaat het lampje van de spanningzoeker branden?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De nuldraad heeft een spanning van 0 V ten opzichte van de aarde', 'De nuldraad heeft net als de fasedraad een spanning van 230 V', 'Een spanningzoeker werkt alleen op de aarddraad', 'Er loopt nooit stroom door de nuldraad, ook niet bij een brandende lamp'], a2: 0,
      fb1: [null, 'Blauw is de nuldraad.'], fb2: [null, 'Bruin heeft 230 V.', 'Nee: die heeft ook 0 V.', 'Als een apparaat aan staat loopt er wel stroom door, maar de spanning is 0 V.'], uitleg: 'Opgave 16: alleen bij de bruine fasedraad (230 V) loopt er via de spanningzoeker en jou een kleine stroom naar de aarde.' },
    { id: 'u09', type: 'twee', v: 'Je krijgt een schok van 20 mA via je lichaam naar de aarde.<br><b>Schakelt de aardlekschakelaar uit?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Hij schakelt pas uit bij een lekstroom van meer dan 30 mA', 'Hij schakelt pas uit bij een stroom van meer dan 16 A', 'Hij schakelt bij elke lekstroom uit, hoe klein die ook is', 'Hij reageert alleen bij kortsluiting'], a2: 0,
      fb1: [null, '20 mA is minder dan 30 mA.'], fb2: [null, '16 A hoort bij de zekering.', 'Alleen boven 30 mA.', 'Bij kortsluiting reageert de zekering.'], uitleg: 'Opgave 19: onder 30 mA voel je de schok wel, maar de aardlekschakelaar reageert niet.' },
    { id: 'u10', type: 'twee', v: 'In een vochtige badkamer is de weerstand van je lichaam en de vloer kleiner.<br><b>Wat betekent dat bij een schok?</b>', o1: ['De stroom door je lichaam is groter', 'De stroom door je lichaam is kleiner', 'Er verandert niets'], a1: 0,
      o2: ['Bij dezelfde spanning geeft een kleinere weerstand een grotere stroom (<i>I</i> = <i>U</i>/<i>R</i>)', 'Water isoleert, dus loopt er bij dezelfde spanning een kleinere stroom door je heen', 'Bij een kleinere weerstand is ook de spanning kleiner, dus de stroom blijft gelijk', 'De aardlekschakelaar werkt niet in een badkamer'], a2: 0,
      fb1: [null, 'Andersom.', 'Kijk naar <i>I</i> = <i>U</i>/<i>R</i>.'], fb2: [null, 'Vochtig geleidt juist beter.', 'Het blijft 230 V.', 'Die werkt overal in de groep.'], uitleg: '<i>I</i> = <i>U</i>/<i>R</i>: kleinere <i>R</i> → grotere <i>I</i> → gevaarlijker.' },
    { id: 'u11', v: 'In welke draad zit de zekering?', o: ['In de fasedraad (bruin)', 'In de nuldraad (blauw)', 'In de aarddraad (geel-groen)', 'In de schakeldraad (zwart)'], a: 0, fb: [null, 'Dan zou het apparaat na uitschakelen nog 230 V hebben.', 'Daar loopt normaal geen stroom.', 'Nee.'], uitleg: 'Opgave 14b: op de fasedraad staat 230 V; daar zit de zekering, zodat het apparaat spanningsloos wordt.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Reageert de zekering? Past er nog een apparaat bij? Droogtijd, kosten per jaar en 12V-zekeringen in een auto.',
    templates: [
    { id: 'g-zekering', titel: 'Reageert de zekering? (voorbeeld 3)', steun: ['b-Igroep'], gen(H) {
        const r = kiesApps(H, 3).map(x => x); const P = r.reduce((s, x) => s + x[1], 0), I = P / 230; const doorslaan = I > 16;
        return { mc: true, v: `Op één groep (230 V, zekering 16 A) worden ${lijst(r)} tegelijk aangezet.<br><b>Bereken de stroomsterkte. Wat gebeurt er?</b>`,
          o: [`<i>I</i> = ${H.f(I, 3)} A: de zekering ${doorslaan ? 'schakelt de stroom uit' : 'blijft aan'}`, `<i>I</i> = ${H.f(I, 3)} A: de zekering ${doorslaan ? 'blijft aan' : 'schakelt de stroom uit'}`, `<i>I</i> = ${H.f(P / 230 / 3, 3)} A: de zekering blijft aan`, `<i>I</i> = ${H.f(P / 1000, 3)} A: de zekering blijft aan`],
          uitleg: H.uitw([`<i>U</i> = 230 V, zekering 16 A`, r.map(x => x[1] + ' W').join(' + ')], 'reageert de zekering?', [`<i>P</i><sub>totaal</sub> = ${P} W`, `<i>I</i> = <i>P</i>/<i>U</i> = ${P} / 230 = ${H.f(I, 3)} A`, doorslaan ? 'Meer dan 16 A: de zekering schakelt de stroom uit.' : 'Minder dan 16 A: de zekering blijft aan.']).replace('{{ANTW}}', doorslaan ? 'De zekering schakelt uit.' : 'De zekering blijft aan.') }; } },
    { id: 'g-past', titel: 'Hoeveel vermogen kan er nog bij?', steun: ['b-Pmax'], gen(H) {
        const r = kiesApps(H, 2); const P = r.reduce((s, x) => s + x[1], 0); if (P > 3400) return this.gen(H); const rest = 16 * 230 - P;
        return { tekst: `Op een groep van 230 V met een zekering van 16 A staan al ${lijst(r)} aan.<br>Bereken hoeveel vermogen je nog extra kunt aansluiten voordat de zekering uitschakelt.`, antw: rest, dim: 'P', sig: sigInt(rest), marge: 0.01, eenheid: 'W',
          valk: [[3680, 'Dat is het totale vermogen van de groep. Trek er nog af wat al aan staat.']],
          uitleg: H.uitw([`<i>U</i> = 230 V, <i>I</i><sub>max</sub> = 16 A`, r.map(x => x[1] + ' W').join(' + ')], '<i>P</i><sub>extra</sub>', [`<i>P</i><sub>max</sub> = <i>UI</i> = 230 × 16 = 3680 W`, `Al in gebruik: ${P} W`, `<i>P</i><sub>extra</sub> = 3680 − ${P} = ${rest} W`]) }; } },
    { id: 'g-droger', titel: 'Droogtijd uit de kosten (opgave 15)', steun: ['b-tijd'], gen(H) {
        const P = H.kies([2.0, 2.2, 2.4, 2.5, 2.8]), t = H.kies([1.5, 2.0, 2.5, 3.0]), prijs = H.kies([0.21, 0.25, 0.28, 0.30]); const k = Math.round(P * t * prijs * 100) / 100, E = k / prijs, tt = E / P;
        return { tekst: `Een wasdroger gebruikt gemiddeld ${H.f(P, 2)} kW. De kosten van één droogbeurt zijn ${euro(k)}. Eén kWh kost ${euro(prijs)}.<br>Bereken hoe lang een droogbeurt duurt.`, antw: tt * 3600, dim: 't', sig: 2, eenheid: 'h',
          uitleg: H.uitw([`<i>P</i> = ${H.f(P, 2)} kW`, `kosten ${euro(k)}, ${euro(prijs)} per kWh`], '<i>t</i>', [`<i>E</i> = ${H.f(k, 3)} / ${H.f(prijs, 2)} = ${H.f(E, 3)} kWh`, `<i>t</i> = <i>E</i>/<i>P</i> = ${H.f(E, 3)} / ${H.f(P, 2)} = ${H.f(tt, 3)} h`]) }; } },
    { id: 'g-jaar', titel: 'Kosten per jaar', steun: ['b-kosten'], gen(H) {
        const a = H.kies([['een spelcomputer', 150], ['een televisie', 120], ['een koelkast', 90], ['een aquariumpomp', 25], ['een desktopcomputer', 200]]), h = H.kies([2, 3, 4, 5, 24]), prijs = H.kies([0.25, 0.28, 0.30]); const E = a[1] / 1000 * h * 365, k = E * prijs;
        return { tekst: `${a[0][0].toUpperCase() + a[0].slice(1)} heeft een vermogen van ${a[1]} W en staat elke dag ${h} uur aan. Eén kWh kost ${euro(prijs)}.<br>Bereken de kosten per jaar (365 dagen) in euro.`, antw: k, dim: '-', sig: 2,
          valk: [[a[1] * h * 365 * prijs, 'Reken het vermogen om naar kW voordat je kWh uitrekent.']],
          uitleg: H.uitw([`<i>P</i> = ${a[1]} W = ${H.f(a[1] / 1000, 3)} kW`, `<i>t</i> = ${h} h × 365 = ${h * 365} h`, `${euro(prijs)} per kWh`], 'kosten per jaar', [`<i>E</i> = <i>Pt</i> = ${H.f(a[1] / 1000, 3)} × ${h * 365} = ${H.f(E, 3)} kWh`, `kosten = ${H.f(E, 3)} × ${H.f(prijs, 2)} = € ${H.f(k, 3)}`]) }; } },
    { id: 'g-zoeker', titel: 'Stroom door een spanningzoeker (opgave 16)', steun: ['b-Rlichaam'], gen(H) {
        const Rz = H.kies([0.5, 1.0, 1.5, 2.0]), Rl = H.kies([1.0, 2.0, 3.0]); const Rt = (Rz + Rl / 1000) * 1e6, I = 230 / Rt;
        return { tekst: `In een spanningzoeker zit een lampje in serie met een weerstand van ${H.f(Rz, 2)} MΩ. Je houdt de spanningzoeker tegen de fasedraad (230 V). De stroom gaat door de spanningzoeker en je lichaam (${H.f(Rl, 2)} kΩ) naar de aarde. Verwaarloos de weerstand van het lampje.<br>Bereken de stroomsterkte door je lichaam.`, antw: I, dim: 'Ia', sig: 2, eenheid: H.kies(['mA', 'µA']),
          valk: [[230 / (Rl * 1000), 'Je vergat de grote weerstand in de spanningzoeker. Die staat in serie met je lichaam.']],
          uitleg: H.uitw([`<i>U</i> = 230 V`, `<i>R</i> = ${H.f(Rz, 2)} MΩ en <i>R</i><sub>lichaam</sub> = ${H.f(Rl, 2)} kΩ in serie`], '<i>I</i>', [`<i>R</i><sub>tot</sub> = ${H.f(Rz * 1e6, 2)} + ${H.f(Rl * 1000, 2)} = ${H.f(Rt, 4)} Ω`, `<i>I</i> = <i>U</i>/<i>R</i><sub>tot</sub> = 230 / ${H.f(Rt, 4)} = ${H.f(I, 3)} A`, '<span class="let">Veel kleiner dan 30 mA: daarom is de spanningzoeker veilig.</span>']) }; } },
    { id: 'g-auto', titel: 'Zekering in een auto (opgave 21)', steun: ['b-Igroep'], gen(H) {
        const n = H.kies([2, 3, 4]), P = H.kies([5, 10, 21, 55]); const I = n * P / 12;
        const wat = { 5: 'achterlichten', 10: 'parkeerlichten', 21: 'remlichten', 55: 'koplampen' }[P];
        return { tekst: `In een auto staan ${n} ${wat} van elk ${P} W parallel op de accu van 12 V. Ze zitten samen achter één zekering.<br>Bereken de stroomsterkte door die zekering.`, antw: I, dim: 'Ia', sig: 2, eenheid: 'A',
          valk: [[P / 12, 'Dat is de stroom door één lamp. Er staan er ' + n + ' parallel.'], [n * P / 230, 'In een auto is de spanning 12 V, niet 230 V.']],
          uitleg: H.uitw([`<i>U</i> = 12 V`, `${n} × ${P} W parallel`], '<i>I</i>', [`<i>I</i> per lamp = <i>P</i>/<i>U</i> = ${P} / 12 = ${H.f(P / 12, 3)} A`, `<i>I</i> = ${n} × ${H.f(P / 12, 3)} = ${H.f(I, 3)} A`]) }; } }
  ]}
  ]
};
})();
