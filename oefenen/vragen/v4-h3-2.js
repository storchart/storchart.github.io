/* Individueel oefenen – VWO 4 · H3 Kracht en beweging · §3.2 De eerste wet van Newton
   Bron: Polaris natuurkunde vwo 4, blz. 76–81. Opbouw en sjabloonformaat: zie v5-h8-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const G = 9.81;
/* bij optellen/aftrekken van hele newtons: alle cijfers van het gehele getal */
const sigInt = x => Math.max(1, String(Math.round(Math.abs(x))).length);
/* pijlen op een rooster; v = [{x, y, dx, dy, lab, k}] in hokjes, y omhoog */
function rooster(nx, ny, v, schaal) {
  const h = 22, L = 20, T = 34, W = L * 2 + nx * h, Hh = T + ny * h + 20; let g = '';
  for (let i = 0; i <= nx; i++) g += `<line x1="${L + i * h}" x2="${L + i * h}" y1="${T}" y2="${T + ny * h}" stroke="#e3e8ef"/>`;
  for (let j = 0; j <= ny; j++) g += `<line x1="${L}" x2="${L + nx * h}" y1="${T + j * h}" y2="${T + j * h}" stroke="#e3e8ef"/>`;
  const X = x => L + x * h, Y = y => T + (ny - y) * h;
  v.forEach((p, i) => { const k = p.k || ['#d6336c', '#1c7ed6', '#2b8a3e', '#e8590c'][i % 4];
    g += `<defs><marker id="pq${i}" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="${k}"/></marker></defs>`
      + `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.5" fill="${k}"/><line x1="${X(p.x)}" y1="${Y(p.y)}" x2="${X(p.x + p.dx)}" y2="${Y(p.y + p.dy)}" stroke="${k}" stroke-width="3" marker-end="url(#pq${i})"/>`
      + `<text x="${X(p.x + p.dx) + (p.dx < 0 ? -6 : 8)}" y="${Y(p.y + p.dy) + (p.dy > 0 ? -4 : 14)}" font-size="14" font-style="italic" fill="${k}" text-anchor="${p.dx < 0 ? 'end' : 'start'}">${p.lab}</text>`; });
  return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}"><text x="${L}" y="20" font-size="14">${schaal}</text>${g}</svg>`;
}
window.OEFENSETS['v4h3-2'] = {
  titel: '§3.2 De eerste wet van Newton',
  boek: 'Polaris vwo 4, §3.2 (blz. 76–77)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Resulterende kracht, evenwicht, normaalkracht en de eerste wet van Newton.',
    items: [
    { id: 't01', v: 'Wat is de resulterende kracht op een voorwerp?', o: ['De som van alle krachten die op het voorwerp werken', 'De grootste kracht die op het voorwerp werkt', 'De kracht waarmee het voorwerp beweegt', 'De zwaartekracht op het voorwerp'], a: 0, uitleg: '<i>F</i><sub>res</sub> is de som van alle krachten op het voorwerp (rekening houdend met de richting).' },
    { id: 't02', v: 'Hoe tel je twee krachten op die in <b>tegengestelde</b> richting werken?', o: ['Je trekt ze van elkaar af', 'Je telt ze bij elkaar op', 'Je vermenigvuldigt ze', 'Je neemt de grootste'], a: 0, uitleg: 'Krachten in dezelfde richting tel je op; krachten in tegengestelde richting trek je van elkaar af.' },
    { id: 't03', v: 'Wanneer is een voorwerp in evenwicht?', o: ['Als de resulterende kracht 0 N is', 'Als er geen enkele kracht op werkt', 'Als het voorwerp stilstaat, en alleen dan', 'Als de zwaartekracht 0 N is'], a: 0, fb: [null, 'Er mogen best krachten werken, als ze elkaar opheffen.', 'Ook een voorwerp met constante snelheid is in evenwicht.', 'Op aarde werkt altijd zwaartekracht.'], uitleg: 'Evenwicht: <i>F</i><sub>res</sub> = 0 N.' },
    { id: 't04', v: 'Wat is de spankracht?', o: ['De kracht die een gespannen touw of kabel uitoefent', 'De kracht die een veer uitoefent', 'De kracht die de ondergrond uitoefent', 'De kracht waarmee je spieren spannen'], a: 0, uitleg: 'Een touw of kabel oefent een spankracht <i>F</i><sub>s</sub> uit, bijvoorbeeld op een bergbeklimmer (figuur 3.4).' },
    { id: 't05', v: 'Wat is de normaalkracht?', o: ['De kracht van een ondergrond op een voorwerp, loodrecht op het vlak', 'De zwaartekracht op een voorwerp op een tafel', 'De kracht van een voorwerp op de ondergrond', 'Een kracht die altijd gelijk is aan 9,81 N'], a: 0, fb: [null, 'De zwaartekracht wordt uitgeoefend door de aarde.', 'Dat is het gewicht (zie §3.4).', 'De grootte hangt van de situatie af.'], uitleg: 'De normaalkracht <i>F</i><sub>N</sub> wordt uitgeoefend door het vlak waarop het voorwerp ligt en staat loodrecht op dat vlak.' },
    { id: 't06', v: 'Welk symbool hoort bij de normaalkracht?', o: ['<i>F</i><sub>N</sub>', '<i>F</i><sub>z</sub>', '<i>F</i><sub>s</sub>', '<i>F</i><sub>res</sub>'], a: 0, uitleg: '<i>F</i><sub>N</sub> = normaalkracht, <i>F</i><sub>z</sub> = zwaartekracht, <i>F</i><sub>s</sub> = spankracht, <i>F</i><sub>res</sub> = resulterende kracht.' },
    { id: 't07', v: 'Wat zegt de eerste wet van Newton?', o: ['Als er geen resulterende kracht werkt, veranderen de snelheid en de richting niet', 'Als er geen kracht werkt, staat een voorwerp altijd stil', 'De resulterende kracht is gelijk aan massa maal versnelling', 'Elke kracht heeft een even grote tegenkracht'], a: 0, fb: [null, 'Ook bewegen met constante snelheid kan zonder resulterende kracht.', 'Dat is de tweede wet.', 'Dat is de derde wet.'], uitleg: '<i>F</i><sub>res</sub> = 0 → Δ<i>v</i> = 0: stilstaan blijft stilstaan, bewegen blijft bewegen met dezelfde snelheid en richting.' },
    { id: 't08', v: 'Hoe schrijf je de eerste wet van Newton kort in symbolen?', o: ['<i>F</i><sub>res</sub> = 0 → Δ<i>v</i> = 0', '<i>F</i><sub>res</sub> = 0 → <i>v</i> = 0', '<i>F</i><sub>res</sub> = <i>ma</i>', '<i>F</i><sub>AB</sub> = −<i>F</i><sub>BA</sub>'], a: 0, fb: [null, 'De snelheid hoeft niet nul te zijn, alleen constant.', 'Dat is de tweede wet.', 'Dat is de derde wet.'], uitleg: 'Δ<i>v</i> = 0 betekent: de snelheid verandert niet.' },
    { id: 't09', v: 'Welke andere naam heeft de eerste wet van Newton?', o: ['De wet van de traagheid', 'De wet van Hooke', 'De wet van actie en reactie', 'De wet van behoud van energie'], a: 0, uitleg: 'De eerste wet heet ook de wet van de traagheid: een voorwerp ‘wil’ zijn snelheid houden.' },
    { id: 't10', v: 'Een scooter rijdt met constante snelheid rechtdoor. Wat geldt voor de krachten?', o: ['De voorwaartse kracht is even groot als de weerstandskrachten samen', 'De voorwaartse kracht is groter dan de weerstandskrachten', 'Er werken geen krachten op de scooter', 'De weerstandskrachten zijn groter dan de voorwaartse kracht'], a: 0, fb: [null, 'Dan zou de scooter versnellen.', 'Er werken wel krachten, maar ze heffen elkaar op.', 'Dan zou de scooter vertragen.'], uitleg: 'Constante snelheid → <i>F</i><sub>res</sub> = 0 → <i>F</i><sub>motor</sub> = <i>F</i><sub>w</sub>.' },
    { id: 't11', v: 'Waarom kan een ruimteschip in de ruimte zonder motor met constante snelheid blijven bewegen?', o: ['Er zijn daar geen weerstandskrachten', 'In de ruimte is er geen massa', 'De motor blijft altijd een beetje werken', 'In de ruimte is de snelheid altijd constant'], a: 0, uitleg: 'Zonder weerstandskrachten (en verre van planeten) is <i>F</i><sub>res</sub> = 0, dus de snelheid blijft gelijk.' },
    { id: 't12', v: 'Een boek ligt stil op een tafel. Hoe groot is de normaalkracht op het boek?', o: ['Even groot als de zwaartekracht, maar omhoog gericht', 'Twee keer zo groot als de zwaartekracht', '0 N, want het boek beweegt niet', 'Kleiner dan de zwaartekracht'], a: 0, uitleg: 'Het boek is in evenwicht: <i>F</i><sub>N</sub> = <i>F</i><sub>z</sub>, tegengesteld gericht.' },
    { id: 't13', v: 'Een voorwerp hangt stil aan een veer. Welke vergelijking gebruik je?', o: ['<i>F</i><sub>z</sub> = <i>F</i><sub>v</sub>, dus <i>mg</i> = <i>Cu</i>', '<i>F</i><sub>z</sub> = 2<i>F</i><sub>v</sub>', '<i>F</i><sub>v</sub> = 0', '<i>mg</i> = <i>C</i>/<i>u</i>'], a: 0, uitleg: 'Evenwicht: de veerkracht omhoog is even groot als de zwaartekracht omlaag.' },
    { id: 't14', v: 'Als een voorwerp in evenwicht is, …', o: ['staat het stil óf beweegt het met constante snelheid in een rechte lijn', 'staat het altijd stil', 'beweegt het altijd', 'werkt er alleen zwaartekracht op'], a: 0, uitleg: 'Evenwicht (<i>F</i><sub>res</sub> = 0) betekent dat de snelheid niet verandert: dat kan ook een snelheid ongelijk aan nul zijn.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Resulterende kracht, normaalkracht, spankracht en evenwicht.',
    templates: [
    { id: 'b-res', titel: 'Resulterende kracht van drie krachten', gen(H) {
        const A = H.n(60, 200, 2), B = H.n(40, 150, 2), C = H.n(20, 90, 2); const geval = H.int(0, 2); const tekens = [[1, 1, 1], [1, -1, 1], [-1, 1, 1]][geval]; const R = Math.abs(tekens[0] * A.v + tekens[1] * B.v + tekens[2] * C.v); if (R < 5) return this.gen(H);
        const zin = ['Ze duwen alle drie in dezelfde richting.', 'Persoon B duwt tegen de richting van A en C in.', 'Persoon A duwt tegen de richting van B en C in.'][geval];
        return { tekst: `Drie personen duwen tegen een kast. Persoon A duwt met ${A.t} N, persoon B met ${B.t} N en persoon C met ${C.t} N. ${zin}<br>Bereken de grootte van de resulterende kracht.`, antw: R, dim: 'F', sig: sigInt(R), eenheid: 'N', marge: 0.01,
          uitleg: H.uitw([`<i>F</i><sub>A</sub> = ${A.t} N, <i>F</i><sub>B</sub> = ${B.t} N, <i>F</i><sub>C</sub> = ${C.t} N`], '<i>F</i><sub>res</sub>', [geval === 0 ? `Zelfde richting: optellen: ${A.t} + ${B.t} + ${C.t} = ${Math.round(R)} N` : geval === 1 ? `B werkt tegen: (${A.t} + ${C.t}) − ${B.t} = ${Math.round(R)} N` : `A werkt tegen: |(${B.t} + ${C.t}) − ${A.t}| = ${Math.round(R)} N`, '<span class="let">Bij optellen en aftrekken let je op het aantal decimalen; hier zijn het hele newtons.</span>']) }; } },
    { id: 'b-normaal', titel: 'Normaalkracht op een voorwerp in rust', gen(H) {
        const gram = H.kies([true, false]); const m = gram ? H.n(150, 950, 3) : H.n(2.0, 90, 2); const mk = gram ? m.v / 1000 : m.v; const F = mk * G;
        return { tekst: `${gram ? 'Een boek' : 'Een kist'} met een massa van ${m.t} ${gram ? 'g' : 'kg'} ligt stil op een horizontale ondergrond.<br>Bereken de normaalkracht op ${gram ? 'het boek' : 'de kist'}.`, antw: F, dim: 'F', sig: m.s, eenheid: 'N',
          uitleg: H.uitw([`<i>m</i> = ${H.f(mk, m.s)} kg`], '<i>F</i><sub>N</sub>', ['In rust: <i>F</i><sub>res</sub> = 0 → <i>F</i><sub>N</sub> = <i>F</i><sub>z</sub>', `<i>F</i><sub>N</sub> = <i>mg</i> = ${H.f(mk, m.s)} × 9,81 = ${H.f(F, 4)} N`]) }; } },
    { id: 'b-span', titel: 'Spankracht in een touw', gen(H) {
        const m = H.n(45, 95, 2); const F = m.v * G;
        return { tekst: `Een bergbeklimmer met een massa van ${m.t} kg (inclusief uitrusting) hangt stil aan een touw.<br>Bereken de spankracht in het touw.`, antw: F, dim: 'F', sig: m.s, eenheid: H.kies(['N', 'kN']),
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`], '<i>F</i><sub>s</sub>', ['Stilhangen: evenwicht → <i>F</i><sub>s</sub> = <i>F</i><sub>z</sub>', `<i>F</i><sub>s</sub> = ${m.t} × 9,81 = ${H.f(F, 4)} N`]) }; } },
    { id: 'b-constant', titel: 'Motorkracht bij constante snelheid', gen(H) {
        const r = H.n(150, 900, 3), l = H.n(200, 999, 3); const F = r.v + l.v;
        return { tekst: `Een auto rijdt met constante snelheid over een rechte, horizontale weg. De rolweerstandskracht is ${r.t} N en de luchtweerstandskracht is ${l.t} N.<br>Bereken de kracht die de motor levert.`, antw: F, dim: 'F', sig: sigInt(F), eenheid: 'N', marge: 0.01,
          uitleg: H.uitw([`<i>F</i><sub>w,r</sub> = ${r.t} N`, `<i>F</i><sub>w,l</sub> = ${l.t} N`], '<i>F</i><sub>motor</sub>', ['Constante snelheid: <i>F</i><sub>res</sub> = 0 (eerste wet)', `<i>F</i><sub>motor</sub> = <i>F</i><sub>w,r</sub> + <i>F</i><sub>w,l</sub> = ${r.t} + ${l.t} = ${H.f(F, 4)} N`]) }; } },
    { id: 'b-ontbrekend', titel: 'Ontbrekende kracht voor evenwicht', gen(H) {
        const a = H.n(100, 400, 2), b = H.n(50, 300, 2), c = H.n(20, 150, 2); const naar = a.v + c.v - b.v; const F = Math.abs(naar); if (F < 5) return this.gen(H);
        return { tekst: `Op een voorwerp werken drie horizontale krachten: ${a.t} N naar rechts, ${b.t} N naar links en ${c.t} N naar rechts. Er werkt nog een vierde horizontale kracht, waardoor het voorwerp in evenwicht is.<br>Bereken de grootte van de vierde kracht.`, antw: F, dim: 'F', sig: sigInt(F), eenheid: 'N', marge: 0.01,
          uitleg: H.uitw([`${a.t} N en ${c.t} N naar rechts, ${b.t} N naar links`], '<i>F</i><sub>4</sub>', [`Zonder de vierde kracht: ${a.t} + ${c.t} − ${b.t} = ${H.f(naar, 3)} N ${naar >= 0 ? 'naar rechts' : 'naar links'}`, `Evenwicht: <i>F</i><sub>4</sub> = ${H.f(F, 3)} N, ${naar >= 0 ? 'naar links' : 'naar rechts'}`]) }; } },
    { id: 'b-veer', titel: 'Massa aan een veer: uitrekking', gen(H) {
        const m = H.n(0.10, 2.5, 2), C = H.n(20, 400, 2); const u = m.v * G / C.v, sig = Math.min(m.s, C.s);
        return { tekst: `Aan een veer met een veerconstante van ${C.t} N m⁻¹ hangt stil een blokje van ${m.t} kg.<br>Bereken de uitrekking van de veer.`, antw: u, dim: 'L', sig, eenheid: 'cm',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>C</i> = ${C.t} N m⁻¹`], '<i>u</i>', ['Evenwicht: <i>F</i><sub>v</sub> = <i>F</i><sub>z</sub> → <i>Cu</i> = <i>mg</i>', `<i>u</i> = <i>mg</i>/<i>C</i> = ${m.t} × 9,81 / ${C.t} = ${H.f(u, 4)} m`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Is het voorwerp in evenwicht? Geldt de eerste wet van Newton?',
    items: [
    { id: 'u01', type: 'twee', v: 'Een fietser trekt op nadat het stoplicht op groen springt.<br><b>Is de fietser in evenwicht?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Zijn snelheid neemt toe, dus er werkt een resulterende kracht', 'Hij beweegt, dus er werkt een resulterende kracht', 'De trapkracht en de weerstand zijn even groot', 'Er werken geen krachten op een fietser'], a2: 0,
      fb1: [null, 'Kijk of de snelheid verandert.'], fb2: [null, 'Bewegen alleen is niet genoeg: het gaat om een veránderende snelheid.', 'Dan zou zijn snelheid niet veranderen.', 'Er werken wel degelijk krachten.'], uitleg: 'Snelheid verandert → <i>F</i><sub>res</sub> ≠ 0 → geen evenwicht.' },
    { id: 'u02', type: 'twee', v: 'Een persoon duwt tegen een zware kist, maar de kist komt niet in beweging.<br><b>Is de kist in evenwicht?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De kist blijft stilstaan, dus de duwkracht wordt opgeheven door de schuifwrijving', 'De duwkracht is kleiner dan de zwaartekracht', 'Er werkt geen kracht op de kist omdat hij niet beweegt', 'De duwkracht is groter dan de wrijving'], a2: 0,
      fb1: [null, 'De snelheid blijft 0, dus verandert niet.'], fb2: [null, 'De zwaartekracht werkt verticaal, de duwkracht horizontaal.', 'Er werken juist wel krachten: ze heffen elkaar op.', 'Dan zou de kist gaan bewegen.'], uitleg: 'Stilstand blijft stilstand → <i>F</i><sub>res</sub> = 0: duwkracht = schuifwrijvingskracht.' },
    { id: 'u03', type: 'twee', v: 'Een piano wordt met constante snelheid omhooggehesen door een takel.<br><b>Hoe groot is de spankracht in de kabel vergeleken met de zwaartekracht?</b>', o1: ['Even groot', 'Groter', 'Kleiner'], a1: 0,
      o2: ['Constante snelheid betekent <i>F</i><sub>res</sub> = 0', 'De piano gaat omhoog, dus de kracht omhoog moet groter zijn', 'Een deel van de zwaartekracht wordt door de takel gedragen', 'Bij bewegen is er altijd een resulterende kracht'], a2: 0,
      fb1: [null, 'Alleen tijdens het optrekken is de spankracht groter.', 'Dan zou de piano vertragen.'], fb2: [null, 'Misconceptie: voor bewegen is geen resulterende kracht nodig, alleen voor versnellen.', 'Dat zegt niets over de grootte van de spankracht.', 'Bewegen met constante snelheid kan zonder resulterende kracht.'], uitleg: 'Eerste wet: constante snelheid → evenwicht → <i>F</i><sub>s</sub> = <i>F</i><sub>z</sub>.' },
    { id: 'u04', type: 'twee', v: 'Een satelliet beweegt met constante snelheid in een cirkelbaan om de aarde.<br><b>Is de satelliet in evenwicht?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De richting van de snelheid verandert steeds', 'De grootte van de snelheid is constant, dus <i>F</i><sub>res</sub> = 0', 'In de ruimte werken geen krachten', 'De satelliet heeft geen massa'], a2: 0,
      fb1: [null, 'Constante grootte is niet genoeg.'], fb2: [null, 'Ook een verandering van richting vraagt om een resulterende kracht.', 'De aarde trekt aan de satelliet (zwaartekracht).', 'Een satelliet heeft wel massa.'], uitleg: 'De eerste wet gaat over snelheid én richting. De zwaartekracht van de aarde buigt de baan steeds af.' },
    { id: 'u05', type: 'twee', v: 'Een bal wordt recht omhoog gegooid en ‘hangt’ even stil op zijn hoogste punt.<br><b>Is de bal op dat moment in evenwicht?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Ook op het hoogste punt werkt de zwaartekracht, dus <i>F</i><sub>res</sub> ≠ 0', 'De snelheid is 0, dus <i>F</i><sub>res</sub> = 0', 'Op het hoogste punt werkt er geen kracht', 'De bal gaat daarna niet meer bewegen'], a2: 0,
      fb1: [null, 'Snelheid 0 betekent nog niet dat de snelheid niet verandert.'], fb2: [null, 'De snelheid verandert direct daarna weer: de bal valt.', 'De zwaartekracht werkt altijd.', 'De bal valt meteen weer naar beneden.'], uitleg: 'Op het hoogste punt is <i>v</i> = 0, maar <i>F</i><sub>z</sub> werkt nog: de snelheid verandert (de bal valt terug).' },
    { id: 'u06', v: 'Een auto rijdt met een constante snelheid van 100 km h⁻¹ over de snelweg. Wat geldt?', o: ['De motorkracht is even groot als de weerstandskrachten', 'De motorkracht is groter dan de weerstandskrachten', 'Er hoeft geen motorkracht te zijn', 'De resulterende kracht wijst naar voren'], a: 0, fb: [null, 'Dan zou de auto sneller gaan.', 'Er zijn weerstandskrachten die gecompenseerd moeten worden.', 'Bij constante snelheid is <i>F</i><sub>res</sub> = 0.'], uitleg: 'Constante snelheid → <i>F</i><sub>res</sub> = 0 → <i>F</i><sub>motor</sub> = <i>F</i><sub>w</sub>.' },
    { id: 'u07', type: 'twee', v: 'Een auto rijdt met constante snelheid een bocht door.<br><b>Is de resulterende kracht op de auto nul?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De richting van de beweging verandert', 'De snelheid is constant, dus <i>F</i><sub>res</sub> = 0', 'De motorkracht is gelijk aan de weerstand', 'In een bocht werken geen krachten'], a2: 0,
      fb1: [null, 'Kijk ook naar de richting.'], fb2: [null, 'Alleen de grootte van de snelheid is constant.', 'Dat geldt voor de krachten langs de weg, maar er is ook een kracht opzij nodig.', 'De wrijving van de banden duwt de auto de bocht door.'], uitleg: 'Een richtingsverandering vraagt om een resulterende kracht (naar het midden van de bocht).' },
    { id: 'u08', type: 'twee', v: 'Een paperclip ‘zweeft’ aan een strak gespannen touwtje vlak onder een magneet.<br><b>Welke kracht op de paperclip is het grootst?</b>', o1: ['De magnetische kracht', 'De zwaartekracht', 'De spankracht'], a1: 0,
      o2: ['De magnetische kracht omhoog is even groot als zwaartekracht + spankracht omlaag', 'De zwaartekracht is altijd de grootste kracht', 'Het touwtje trekt het hardst, anders zou het slap hangen', 'Alle krachten zijn even groot'], a2: 0,
      fb1: [null, 'Er werken twee krachten omlaag.', 'Het touwtje trekt omlaag, net als de zwaartekracht.'], fb2: [null, 'Ook de spankracht werkt omlaag.', 'De spankracht is maar één van de twee krachten omlaag.', 'De kracht omhoog moet twee krachten omlaag compenseren.'], uitleg: 'Evenwicht: <i>F</i><sub>magneet</sub> = <i>F</i><sub>z</sub> + <i>F</i><sub>s</sub>, dus de magnetische kracht is het grootst.' },
    { id: 'u09', type: 'twee', v: 'Een ruimteschip ver buiten de atmosfeer zet zijn motoren uit.<br><b>Wat gebeurt er met zijn snelheid?</b>', o1: ['Die blijft gelijk', 'Die neemt af tot nul', 'Die neemt toe'], a1: 0,
      o2: ['Er werken geen weerstandskrachten, dus <i>F</i><sub>res</sub> = 0', 'Zonder motorkracht stopt elk voorwerp vanzelf', 'In de ruimte gaat alles steeds sneller', 'De zwaartekracht van de aarde remt het af'], a2: 0,
      fb1: [null, 'Op aarde stopt iets vanzelf door weerstand; in de ruimte niet.', 'Er werkt geen kracht naar voren.'], fb2: [null, 'Misconceptie: alleen weerstandskrachten laten een voorwerp vanzelf stoppen.', 'Zonder kracht verandert de snelheid niet.', 'Ver van de aarde mag je die verwaarlozen.'], uitleg: 'Eerste wet: zonder resulterende kracht blijft de snelheid gelijk.' },
    { id: 'u10', type: 'twee', v: 'Een auto rolt een helling af. In het (<i>v</i>,<i>t</i>)-diagram loopt de grafiek eerst schuin omhoog en wordt daarna steeds vlakker tot hij horizontaal is.<br><b>Wanneer is de auto in evenwicht?</b>', o1: ['Vanaf het moment dat de grafiek horizontaal is', 'Al vanaf het begin', 'Nooit, want hij rolt een helling af'], a1: 0,
      o2: ['Dan is de snelheid constant', 'Dan is de snelheid het grootst, dus de kracht ook', 'Op een helling werkt altijd een resulterende kracht', 'Dan is de versnelling het grootst'], a2: 0,
      fb1: [null, 'In het begin neemt de snelheid toe.', 'Door weerstandskrachten kan de snelheid constant worden.'], fb2: [null, 'Een grote snelheid zegt niets over de resulterende kracht.', 'Weerstandskrachten kunnen de kracht langs de helling compenseren.', 'Bij een horizontale grafiek is de versnelling juist nul.'], uitleg: 'Horizontale (<i>v</i>,<i>t</i>)-grafiek → <i>v</i> constant → <i>F</i><sub>res</sub> = 0.' },
    { id: 'u11', type: 'twee', v: 'Onderaan de helling rijdt de auto op een horizontale weg verder.<br><b>Moet de automobilist gas geven om met constante snelheid te blijven rijden?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Er werken weerstandskrachten die gecompenseerd moeten worden', 'De auto heeft al snelheid, dus hij blijft vanzelf rijden', 'Op een horizontale weg zijn er geen weerstandskrachten', 'Gas geven is alleen nodig om te versnellen'], a2: 0,
      fb1: [null, 'Zonder gas neemt de snelheid af door de weerstand.'], fb2: [null, 'Weerstandskrachten zorgen voor een resulterende kracht naar achteren.', 'Rol- en luchtweerstand werken altijd.', 'Ook om de weerstand te compenseren is een motorkracht nodig.'], uitleg: 'Constante snelheid vraagt <i>F</i><sub>res</sub> = 0, dus <i>F</i><sub>motor</sub> = <i>F</i><sub>w</sub>.' },
    { id: 'u12', v: 'Een student zit stil op een stoel. Welke krachten werken er op de student?', o: ['De zwaartekracht en de normaalkracht van de stoel (en de vloer)', 'Alleen de zwaartekracht', 'Geen enkele kracht, want ze zit stil', 'Alleen de normaalkracht'], a: 0, uitleg: 'De zwaartekracht omlaag en de normaalkracht omhoog heffen elkaar op: <i>F</i><sub>res</sub> = 0.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Evenwicht met veren, kabels, weerstand en krachtenschaal.',
    templates: [
    { id: 'g-veerC', titel: 'Veerconstante uit een hangend blok', steun: ['b-veer'], gen(H) {
        const m = H.n(0.50, 8.0, 2), u = H.n(2.0, 15, 2); const C = m.v * G / (u.v / 100), sig = Math.min(m.s, u.s);
        return { tekst: `Een blok met een massa van ${m.t} kg hangt stil aan een veer. De veer rekt ${u.t} cm uit.<br>Bereken de veerconstante van de veer.`, antw: C, dim: 'C', sig, eenheid: C >= 1000 ? H.kies(['N m⁻¹', 'kN m⁻¹']) : 'N m⁻¹',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>u</i> = ${u.t} cm = ${H.f(u.v / 100, u.s)} m`], '<i>C</i>', ['Evenwicht: <i>F</i><sub>z</sub> = <i>F</i><sub>v</sub> → <i>mg</i> = <i>Cu</i>', `<i>C</i> = <i>mg</i>/<i>u</i> = ${m.t} × 9,81 / ${H.f(u.v / 100, u.s)} = ${H.f(C, 4)} N m⁻¹`]) }; } },
    { id: 'g-wieg', titel: 'Wieg aan een veer', steun: ['b-veer'], gen(H) {
        const C = H.n(1.0, 3.0, 2), m = H.n(8.0, 15, 3); const u = m.v * G / (C.v * 1000), sig = Math.min(C.s, m.s);
        return { tekst: `Een babywieg hangt aan een veer. Op de verpakking staat: <i>C</i><sub>veer</sub> = ${C.t} kN m⁻¹ en <i>m</i><sub>wieg</sub> = ${m.t} kg.<br>Bereken hoe ver de veer is uitgerekt als de lege wieg stil aan de veer hangt.`, antw: u, dim: 'L', sig, eenheid: 'cm',
          uitleg: H.uitw([`<i>C</i> = ${C.t} kN m⁻¹ = ${H.f(C.v * 1000, C.s)} N m⁻¹`, `<i>m</i> = ${m.t} kg`], '<i>u</i>', ['Evenwicht: <i>Cu</i> = <i>mg</i>', `<i>u</i> = ${m.t} × 9,81 / ${H.f(C.v * 1000, C.s)} = ${H.f(u, 3)} m`, '<span class="let">Let op: kN m⁻¹ omrekenen naar N m⁻¹.</span>']) }; } },
    { id: 'g-weeghaak', titel: 'Weeghaak op aarde en op de maan', steun: ['b-veer'], gen(H) {
        const C = H.kies([1000, 1500, 2000, 2500]), m = H.n(2.0, 9.0, 2), maan = H.kies([true, false]); const g = maan ? 1.62 : G; const u = m.v * g / C;
        return { tekst: `In een weeghaak zit een veer met een veerconstante van ${C} N m⁻¹. Je hangt er een zak aardappelen van ${m.t} kg aan${maan ? ', <b>op de maan</b> (zoek <i>g</i> op in BiNaS tabel 31)' : ''}.<br>Bereken de uitrekking van de veer.`, antw: u, dim: 'L', sig: m.s, eenheid: H.kies(['cm', 'mm']),
          uitleg: H.uitw([`<i>C</i> = ${C} N m⁻¹`, `<i>m</i> = ${m.t} kg, <i>g</i> = ${H.f(g, 3)} m s⁻²`], '<i>u</i>', [`<i>F</i><sub>z</sub> = ${m.t} × ${H.f(g, 3)} = ${H.f(m.v * g, 3)} N`, `<i>u</i> = <i>F</i>/<i>C</i> = ${H.f(m.v * g, 3)} / ${C} = ${H.f(u, 3)} m`]) }; } },
    { id: 'g-slee', titel: 'Slee met constante snelheid', steun: ['b-normaal'], gen(H) {
        const m = H.n(30, 60, 2), f = H.kies([0.05, 0.08, 0.10, 0.12]), F1 = H.n(10, 0.5 * f * m.v * G, 2); const Fw = f * m.v * G, F2 = Fw - F1.v;
        const fT = H.f(f, 2);
        return { tekst: `Twee personen trekken in horizontale richting aan het touw van een slee met twee kinderen erop. De slee beweegt met constante snelheid. De massa van slee en kinderen is ${m.t} kg. Voor de weerstandskracht van de sneeuw geldt <i>F</i><sub>w</sub> = ${fT}·<i>F</i><sub>N</sub>. De ene persoon trekt met ${F1.t} N.<br>Bereken de kracht waarmee de andere persoon trekt.`, antw: F2, dim: 'F', sig: 2, eenheid: 'N', marge: 0.03,
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>F</i><sub>w</sub> = ${fT}·<i>F</i><sub>N</sub>`, `<i>F</i><sub>1</sub> = ${F1.t} N`], '<i>F</i><sub>2</sub>', [`Verticaal evenwicht: <i>F</i><sub>N</sub> = <i>mg</i> = ${m.t} × 9,81 = ${H.f(m.v * G, 3)} N`, `<i>F</i><sub>w</sub> = ${fT} × ${H.f(m.v * G, 3)} = ${H.f(Fw, 3)} N`, `Constante snelheid: <i>F</i><sub>1</sub> + <i>F</i><sub>2</sub> = <i>F</i><sub>w</sub> → <i>F</i><sub>2</sub> = ${H.f(Fw, 3)} − ${F1.t} = ${H.f(F2, 3)} N`]) }; } },
    { id: 'g-paperclip', titel: 'Paperclip onder een magneet', steun: ['b-normaal'], gen(H) {
        const m = H.n(0.50, 2.0, 2), Fm = H.n(15, 60, 2); const Fz = m.v / 1000 * G, Fs = Fm.v / 1000 - Fz; if (Fs < 0.005) return this.gen(H);
        return { tekst: `Een paperclip van ${m.t} g zweeft aan een strak gespannen touwtje vlak onder een magneet (vergelijk afbeelding C bij opgave 15). De magneet trekt met een kracht van ${Fm.t} mN aan de paperclip.<br>Bereken de spankracht in het touwtje.`, antw: Fs, dim: 'F', sig: 2, eenheid: 'mN',
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, 2)} kg`, `<i>F</i><sub>magneet</sub> = ${Fm.t} mN`], '<i>F</i><sub>s</sub>', [`<i>F</i><sub>z</sub> = ${H.f(m.v / 1000, 2)} × 9,81 = ${H.f(Fz, 3)} N = ${H.f(Fz * 1000, 3)} mN`, 'Evenwicht: <i>F</i><sub>magneet</sub> = <i>F</i><sub>z</sub> + <i>F</i><sub>s</sub>', `<i>F</i><sub>s</sub> = ${Fm.t} − ${H.f(Fz * 1000, 3)} = ${H.f(Fs * 1000, 3)} mN`]) }; } },
    { id: 'g-container', titel: 'Container aan twee kabels', steun: ['b-span'], gen(H) {
        const m = H.n(8.0, 30, 2); const F = m.v * 1000 * G / 2;
        return { tekst: `Een container met een massa van ${m.t} ton hangt stil aan twee verticale kabels van een kraan, één aan elke kant. De kabels zijn op gelijke afstand van het zwaartepunt bevestigd. (1 ton = 1000 kg)<br>Bereken de spankracht in één kabel.`, antw: F, dim: 'F', sig: m.s, eenheid: 'kN',
          uitleg: H.uitw([`<i>m</i> = ${m.t} ton = ${H.f(m.v * 1000, m.s)} kg`], '<i>F</i><sub>s</sub> per kabel', [`<i>F</i><sub>z</sub> = ${H.f(m.v * 1000, m.s)} × 9,81 = ${H.f(m.v * 1000 * G, 3)} N`, 'Evenwicht: 2<i>F</i><sub>s</sub> = <i>F</i><sub>z</sub> (symmetrisch, dus elke kabel de helft)', `<i>F</i><sub>s</sub> = ${H.f(m.v * 1000 * G / 2, 3)} N`]) }; } },
    { id: 'g-vliegtuig', titel: 'Vliegtuig op kruishoogte', steun: ['b-normaal'], gen(H) {
        const m = H.n(40, 350, 2); const F = m.v * 1000 * G;
        return { tekst: `Een verkeersvliegtuig met een massa van ${m.t} ton vliegt op 11 km hoogte horizontaal met een constante snelheid. (1 ton = 1000 kg)<br>Bereken de liftkracht op het vliegtuig.`, antw: F, dim: 'F', sig: m.s, eenheid: 'kN',
          uitleg: H.uitw([`<i>m</i> = ${m.t} ton = ${H.f(m.v * 1000, m.s)} kg`], '<i>F</i><sub>lift</sub>', ['Constante snelheid → evenwicht → verticaal: <i>F</i><sub>lift</sub> = <i>F</i><sub>z</sub>', `<i>F</i><sub>lift</sub> = ${H.f(m.v * 1000, m.s)} × 9,81 = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-rooster', titel: 'Krachtenschaal: ontbrekende kracht', steun: ['b-ontbrekend'], gen(H) {
        const s = H.kies([50, 100, 200, 250]), a = H.int(3, 9), b = H.int(2, 7), res = H.kies([0, 0, 2, 3]); const naar = a - b; const F4 = Math.abs(naar - res) * s;
        let n4 = naar - res; if (n4 === 0) return this.gen(H);
        const fig = rooster(20, 6, [{ x: 10, y: 4, dx: a, dy: 0, lab: 'F₁' }, { x: 10, y: 2, dx: -b, dy: 0, lab: 'F₂' }], `1 hokje ≙ ${s} N (beide krachten grijpen aan in hetzelfde voorwerp)`);
        return { tekst: `Op een voorwerp werken de twee getekende horizontale krachten <i>F</i><sub>1</sub> en <i>F</i><sub>2</sub>. Er werkt nog een derde horizontale kracht <i>F</i><sub>3</sub> op het voorwerp. ${res === 0 ? 'Het voorwerp is in evenwicht.' : `De resulterende kracht is ${res * s} N naar rechts.`}<br>Bepaal de grootte van <i>F</i><sub>3</sub>.`, fig, antw: F4, dim: 'F', sig: sigInt(F4), eenheid: 'N', marge: 0.01,
          uitleg: H.uitw([`1 hokje ≙ ${s} N`, `<i>F</i><sub>1</sub> = ${a} hokjes = ${a * s} N naar rechts`, `<i>F</i><sub>2</sub> = ${b} hokjes = ${b * s} N naar links`], '<i>F</i><sub>3</sub>', [`<i>F</i><sub>1</sub> + <i>F</i><sub>2</sub> = ${a * s} − ${b * s} = ${naar * s} N (${naar >= 0 ? 'naar rechts' : 'naar links'})`, `Gewenst: <i>F</i><sub>res</sub> = ${res * s} N naar rechts`, `<i>F</i><sub>3</sub> = ${F4} N, ${n4 > 0 ? 'naar links' : 'naar rechts'}`]) }; } },
    { id: 'g-ballast', titel: 'Luchtballon: ballast uitgooien', steun: ['b-ontbrekend'], gen(H) {
        const m = H.int(40, 80) * 10, dm = H.int(4, 12) * 5; const Fw = dm * G;
        return { tekst: `Een luchtballon van ${m} kg (alles inbegrepen) zweeft stil op een vaste hoogte. De piloot gooit ${dm} kg zand overboord. De opwaartse kracht blijft gelijk. Na een tijdje stijgt de ballon met een constante snelheid.<br>Bereken de luchtweerstandskracht op de ballon tijdens het stijgen met constante snelheid.`, antw: Fw, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
          valk: [[m * G, 'Dat is de opwaartse kracht; de luchtweerstand is het verschil.'], [(m - dm) * G, 'Dat is de nieuwe zwaartekracht; de luchtweerstand is het verschil.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg (zweeft), ${dm} kg eruit`], '<i>F</i><sub>w,l</sub>', [`Zweven: <i>F</i><sub>op</sub> = <i>F</i><sub>z</sub> = ${m} × 9,81 = ${H.f(m * G, 4)} N`, `Daarna: <i>F</i><sub>z</sub> = ${m - dm} × 9,81 = ${H.f((m - dm) * G, 4)} N`, `Constante snelheid omhoog: <i>F</i><sub>op</sub> = <i>F</i><sub>z</sub> + <i>F</i><sub>w,l</sub> (luchtweerstand omlaag)`, `<i>F</i><sub>w,l</sub> = ${H.f(m * G, 4)} − ${H.f((m - dm) * G, 4)} = ${H.f(Fw, 3)} N`]) }; } },
    { id: 'g-slee2', titel: 'Slee met twee trekkers', steun: ['b-normaal', 'b-ontbrekend'], gen(H) {
        const ms = H.int(8, 15), mk = H.int(20, 40), pct = H.kies([8, 10, 12, 15]), F1 = H.int(10, 25); const M = ms + mk, Fw = pct / 100 * M * G, F2 = Fw - F1;
        if (F2 < 8) return this.gen(H);
        return { tekst: `Een slee van ${ms} kg met een kind van ${mk} kg erop wordt door twee mensen in dezelfde richting voortgetrokken met constante snelheid. De wrijvingskracht is ${pct}% van de normaalkracht. De eerste persoon trekt met ${F1} N.<br>Bereken met welke kracht de tweede persoon trekt.`, antw: F2, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[Fw, 'Dat is de totale wrijvingskracht; trek de kracht van de eerste persoon eraf.'], [pct / 100 * mk * G - F1, 'Tel de massa van de slee ook mee.']],
          uitleg: H.uitw([`<i>m</i> = ${ms} + ${mk} = ${M} kg`, `<i>F</i><sub>w</sub> = ${pct}% van <i>F</i><sub>N</sub>`, `<i>F</i><sub>1</sub> = ${F1} N`], '<i>F</i><sub>2</sub>', [`<i>F</i><sub>N</sub> = <i>F</i><sub>z</sub> = ${M} × 9,81 = ${H.f(M * G, 4)} N`, `<i>F</i><sub>w</sub> = ${H.f(pct / 100, 2)} × ${H.f(M * G, 4)} = ${H.f(Fw, 3)} N`, `Constante snelheid: <i>F</i><sub>1</sub> + <i>F</i><sub>2</sub> = <i>F</i><sub>w</sub> → <i>F</i><sub>2</sub> = ${H.f(Fw, 3)} − ${F1} = ${H.f(F2, 3)} N`]) }; } }
  ]}
  ]
};
})();
