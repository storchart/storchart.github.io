/* Individueel oefenen – VWO 4 · H3 Kracht en beweging · §3.1 Eigenschappen van krachten
   Bron: Polaris natuurkunde vwo 4, blz. 70–75. Opbouw en sjabloonformaat: zie v5-h8-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const G = 9.81;
/* pijlen op een rooster; v = [{x, y, dx, dy, lab, k}] in hokjes, y omhoog */
function rooster(nx, ny, v, schaal) {
  const h = 22, L = 20, T = 34, W = L * 2 + nx * h, Hh = T + ny * h + 20; let g = '';
  for (let i = 0; i <= nx; i++) g += `<line x1="${L + i * h}" x2="${L + i * h}" y1="${T}" y2="${T + ny * h}" stroke="#e3e8ef"/>`;
  for (let j = 0; j <= ny; j++) g += `<line x1="${L}" x2="${L + nx * h}" y1="${T + j * h}" y2="${T + j * h}" stroke="#e3e8ef"/>`;
  const X = x => L + x * h, Y = y => T + (ny - y) * h;
  v.forEach((p, i) => { const k = p.k || ['#d6336c', '#1c7ed6', '#2b8a3e', '#e8590c'][i % 4];
    g += `<defs><marker id="pk${i}" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="${k}"/></marker></defs>`
      + `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.5" fill="${k}"/><line x1="${X(p.x)}" y1="${Y(p.y)}" x2="${X(p.x + p.dx)}" y2="${Y(p.y + p.dy)}" stroke="${k}" stroke-width="3" marker-end="url(#pk${i})"/>`
      + `<text x="${X(p.x + p.dx) + (p.dx < 0 ? -6 : 8)}" y="${Y(p.y + p.dy) + (p.dy > 0 ? -4 : 14)}" font-size="14" font-style="italic" fill="${k}" text-anchor="${p.dx < 0 ? 'end' : 'start'}">${p.lab}</text>`; });
  return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}"><text x="${L}" y="20" font-size="14">${schaal}</text>${g}</svg>`;
}
window.OEFENSETS['v4h3-1'] = {
  titel: '§3.1 Eigenschappen van krachten',
  boek: 'Polaris vwo 4, §3.1 (blz. 70–71)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Effecten van een kracht, vectoren, zwaartekracht, veerkracht en de wet van Hooke.',
    items: [
    { id: 't01', v: 'Welke drie effecten kan een kracht op een voorwerp hebben?', o: ['De vorm, de snelheid en de richting veranderen', 'De massa, de snelheid en de richting veranderen', 'De vorm, de massa en de temperatuur veranderen', 'Alleen de snelheid veranderen'], a: 0, fb: [null, 'Een kracht verandert de massa van een voorwerp niet.', 'Massa en temperatuur horen hier niet bij.', 'Een kracht kan ook de vorm en de richting veranderen.'], uitleg: 'Een kracht kan de vorm, de snelheid en de richting van een voorwerp veranderen.' },
    { id: 't02', v: 'Wat is de eenheid van kracht?', o: ['newton (N)', 'kilogram (kg)', 'joule (J)', 'meter per seconde kwadraat (m s⁻²)'], a: 0, fb: [null, 'Dat is de eenheid van massa.', 'Dat is de eenheid van energie.', 'Dat is de eenheid van (val)versnelling.'], uitleg: 'Kracht heeft symbool <i>F</i> en eenheid newton (N).' },
    { id: 't03', v: 'Kracht is een vector. Wat betekent dat?', o: ['Een kracht heeft een grootte én een richting', 'Een kracht heeft alleen een grootte', 'Een kracht werkt altijd recht omlaag', 'Een kracht kan alleen met een veer gemeten worden'], a: 0, uitleg: 'Een vector is een grootheid met een grootte en een richting. Je tekent hem als een pijl.' },
    { id: 't04', v: 'Wat zijn de drie kenmerken van een krachtvector (pijl)?', o: ['Aangrijpingspunt, richting en grootte (lengte)', 'Aangrijpingspunt, kleur en dikte (grootte)', 'Richting, massa en snelheid', 'Grootte (lengte), eenheid en krachtenschaal'], a: 0, uitleg: 'De pijl begint in het aangrijpingspunt, wijst in de richting van de kracht en de lengte geeft de grootte weer.' },
    { id: 't05', v: 'Wat geeft de krachtenschaal aan?', o: ['Met hoeveel newton 1 cm pijllengte overeenkomt', 'Hoeveel newton de zwaartekracht per kilogram is', 'Waar de kracht aangrijpt', 'Hoeveel centimeter een veer per newton uitrekt'], a: 0, uitleg: 'Bijvoorbeeld 1 cm ≙ 50 N: een pijl van 3,0 cm stelt dan 150 N voor.' },
    { id: 't06', v: 'Welke formule hoort bij de zwaartekracht?', o: ['<i>F</i><sub>z</sub> = <i>mg</i>', '<i>F</i><sub>z</sub> = <i>m</i>/<i>g</i>', '<i>F</i><sub>z</sub> = <i>Cu</i>', '<i>F</i><sub>z</sub> = <i>g</i>/<i>m</i>'], a: 0, fb: [null, 'Vermenigvuldigen, niet delen.', 'Dat is de formule voor de veerkracht.', 'Een grotere massa geeft juist een grotere zwaartekracht.'], uitleg: '<i>F</i><sub>z</sub> = <i>m</i>·<i>g</i>, met <i>m</i> in kg en <i>g</i> = 9,81 m s⁻².' },
    { id: 't07', v: 'Hoe groot is de valversnelling <i>g</i> op aarde gemiddeld?', o: ['9,81 m s⁻²', '1,62 m s⁻²', '9,81 N', '10,0 kg'], a: 0, fb: [null, 'Dat is de valversnelling op de maan.', 'De eenheid klopt niet: <i>g</i> is een versnelling.', 'De eenheid klopt niet.'], uitleg: 'Op aarde is <i>g</i> gemiddeld 9,81 m s⁻².' },
    { id: 't08', v: 'Waar grijpt de zwaartekracht aan en in welke richting werkt hij?', o: ['In het zwaartepunt, recht naar beneden', 'Aan de onderkant, recht naar beneden', 'In het zwaartepunt, in de bewegingsrichting', 'Aan de bovenkant, recht naar boven'], a: 0, uitleg: 'De zwaartekracht grijpt aan in het zwaartepunt en is altijd recht naar beneden gericht.' },
    { id: 't09', v: 'Wat is de uitrekking <i>u</i> van een veer?', o: ['Het verschil tussen de lengte van de uitgerekte en de niet-uitgerekte veer', 'De lengte van de uitgerekte veer, gemeten vanaf het ophangpunt tot het uiteinde', 'De lengte van de niet-uitgerekte veer', 'De kracht waarmee je aan de veer trekt om deze 1 cm langer te maken'], a: 0, fb: [null, 'Je moet de beginlengte er nog van aftrekken.', 'Dat is de beginlengte.', 'Dat is een kracht, geen lengte.'], uitleg: '<i>u</i> = eindlengte − beginlengte.' },
    { id: 't10', v: 'Welke formule hoort bij de veerkracht?', o: ['<i>F</i><sub>v</sub> = <i>Cu</i>', '<i>F</i><sub>v</sub> = <i>C</i>/<i>u</i>', '<i>F</i><sub>v</sub> = <i>mg</i>', '<i>F</i><sub>v</sub> = <i>u</i>/<i>C</i>'], a: 0, uitleg: '<i>F</i><sub>v</sub> = <i>C</i>·<i>u</i>: de wet van Hooke.' },
    { id: 't11', v: 'Wat is de eenheid van de veerconstante <i>C</i>?', o: ['N m⁻¹', 'N m', 'N', 'm N⁻¹'], a: 0, fb: [null, 'Kijk naar <i>C</i> = <i>F</i>/<i>u</i>: je deelt door een lengte.', 'Dat is de eenheid van kracht.', 'Dat is het omgekeerde.'], uitleg: '<i>C</i> = <i>F</i><sub>v</sub>/<i>u</i> → N/m = N m⁻¹.' },
    { id: 't12', v: 'Wat betekent de veerconstante <i>C</i>?', o: ['De kracht die nodig is om de veer 1 m uit te rekken', 'De lengte van de veer zonder belasting', 'De uitrekking die de veer krijgt bij een kracht van 1 N', 'De maximale kracht die de veer aankan zonder te vervormen'], a: 0, uitleg: 'Hoe groter <i>C</i>, hoe meer kracht je nodig hebt en hoe stugger de veer.' },
    { id: 't13', v: 'Hoe noem je het verband tussen de veerkracht en de uitrekking?', o: ['Recht evenredig', 'Omgekeerd evenredig', 'Kwadratisch', 'Er is geen verband'], a: 0, uitleg: 'Twee keer zo ver uitrekken geeft een twee keer zo grote veerkracht: recht evenredig.' },
    { id: 't14', v: 'Hoe ziet een (<i>F</i>,<i>u</i>)-diagram van een veer die voldoet aan de wet van Hooke eruit?', o: ['Een rechte lijn door de oorsprong', 'Een rechte lijn die niet door de oorsprong gaat', 'Een kromme lijn die steeds steiler wordt', 'Een horizontale lijn'], a: 0, uitleg: 'Recht evenredig verband → rechte lijn door de oorsprong. De steilheid is <i>C</i>.' },
    { id: 't15', v: 'Een veer is stugger dan een andere veer. Wat weet je dan?', o: ['De stugge veer heeft een grotere veerconstante', 'De stugge veer heeft een kleinere veerconstante', 'De stugge veer is langer', 'De stugge veer rekt bij dezelfde kracht verder uit'], a: 0, uitleg: 'Stugger = grotere <i>C</i> = minder uitrekking bij dezelfde kracht.' },
    { id: 't16', v: 'In welke richting werkt de veerkracht?', o: ['Tegen de uitrekking in: terug naar de evenwichtsstand', 'Met de uitrekking mee: weg van de evenwichtsstand', 'Altijd recht naar beneden, net als de zwaartekracht', 'Loodrecht op de veer'], a: 0, uitleg: 'De veerkracht is een tegenwerkende kracht: even groot als de kracht waarmee je aan de veer trekt, maar tegengesteld.' },
    { id: 't17', v: 'Wat is het verschil tussen massa en zwaartekracht?', o: ['Massa (kg) is overal gelijk; zwaartekracht (N) hangt af van waar je bent', 'Er is geen verschil, het zijn twee woorden voor hetzelfde', 'Zwaartekracht is overal gelijk; massa hangt af van waar je bent', 'Massa is een vector, zwaartekracht niet'], a: 0, uitleg: 'Op de maan is je massa hetzelfde, maar je zwaartekracht kleiner, want <i>g</i> is daar kleiner.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Zwaartekracht, veerkracht en krachtenschaal invullen of omschrijven, met omrekenen van g en cm.',
    templates: [
    { id: 'b-Fz', titel: '<i>F</i><sub>z</sub> berekenen', gen(H) {
        const gram = H.kies([true, false]); const m = gram ? H.n(120, 950, 3) : H.n(1.5, 85, 2); const mk = gram ? m.v / 1000 : m.v; const F = mk * G, sig = m.s;
        return { tekst: `Een voorwerp heeft een massa van ${m.t} ${gram ? 'g' : 'kg'}.<br>Bereken de zwaartekracht op het voorwerp.`, antw: F, dim: 'F', sig, eenheid: 'N',
          uitleg: H.uitw([`<i>m</i> = ${m.t} ${gram ? 'g = ' + H.f(mk, sig) + ' kg' : 'kg'}`, '<i>g</i> = 9,81 m s⁻²'], '<i>F</i><sub>z</sub>', [`<i>F</i><sub>z</sub> = <i>mg</i> = ${H.f(mk, sig)} × 9,81 = ${H.f(F, 4)} N`].concat(gram ? ['<span class="let">Let op: zet gram eerst om naar kilogram.</span>'] : [])) }; } },
    { id: 'b-m', titel: '<i>m</i> uit <i>F</i><sub>z</sub>', gen(H) {
        const F = H.n(2.0, 900, 3); const m = F.v / G, sig = F.s;
        return { tekst: `Op een voorwerp werkt een zwaartekracht van ${F.t} N.<br>Bereken de massa van het voorwerp.`, antw: m, dim: 'm', sig, eenheid: m < 1 ? H.kies(['g', 'kg']) : 'kg',
          uitleg: H.uitw([`<i>F</i><sub>z</sub> = ${F.t} N`, '<i>g</i> = 9,81 m s⁻²'], '<i>m</i>', ['<i>F</i><sub>z</sub> = <i>mg</i> → <i>m</i> = <i>F</i><sub>z</sub>/<i>g</i>', `<i>m</i> = ${F.t} / 9,81 = ${H.f(m, 4)} kg`]) }; } },
    { id: 'b-schaalF', titel: 'Kracht uit de lengte van de pijl', gen(H) {
        const s = H.kies([10, 20, 25, 50, 100, 200, 500]), l = H.n(1.2, 12.0, 2); const F = l.v * s, sig = l.s;
        return { tekst: `Een krachtvector is getekend met de krachtenschaal 1 cm ≙ ${s} N. De pijl is ${l.t} cm lang.<br>Bereken de grootte van de kracht.`, antw: F, dim: 'F', sig, eenheid: F >= 2000 ? H.kies(['N', 'kN']) : 'N',
          uitleg: H.uitw(['1 cm ≙ ' + s + ' N', `<i>l</i> = ${l.t} cm`], '<i>F</i>', [`<i>F</i> = ${l.t} × ${s} = ${H.f(F, 4)} N`]) }; } },
    { id: 'b-schaalL', titel: 'Lengte van de pijl uit de kracht', gen(H) {
        const s = H.kies([10, 20, 50, 100, 250]), F = H.n(s * 1.5, s * 11, 3); const l = F.v / s / 100, sig = F.s;
        return { tekst: `Een kracht van ${F.t} N wordt getekend met de krachtenschaal 1 cm ≙ ${s} N.<br>Bereken de lengte van de pijl.`, antw: l, dim: 'L', sig, eenheid: 'cm',
          uitleg: H.uitw(['1 cm ≙ ' + s + ' N', `<i>F</i> = ${F.t} N`], '<i>l</i>', [`<i>l</i> = ${F.t} / ${s} = ${H.f(l * 100, 4)} cm`]) }; } },
    { id: 'b-Fv', titel: '<i>F</i><sub>v</sub> berekenen', gen(H) {
        const C = H.n(20, 900, 2), u = H.n(2.0, 25, 2); const F = C.v * u.v / 100, sig = Math.min(C.s, u.s);
        return { tekst: `Een veer met een veerconstante van ${C.t} N m⁻¹ wordt ${u.t} cm uitgerekt.<br>Bereken de veerkracht.`, antw: F, dim: 'F', sig, eenheid: 'N',
          uitleg: H.uitw([`<i>C</i> = ${C.t} N m⁻¹`, `<i>u</i> = ${u.t} cm = ${H.f(u.v / 100, u.s)} m`], '<i>F</i><sub>v</sub>', [`<i>F</i><sub>v</sub> = <i>Cu</i> = ${C.t} × ${H.f(u.v / 100, u.s)} = ${H.f(F, 4)} N`, '<span class="let">Let op: zet cm om naar m.</span>']) }; } },
    { id: 'b-C', titel: '<i>C</i> uit begin- en eindlengte', gen(H) {
        const l0 = H.int(8, 20), u = H.int(4, 25), F = H.n(5, 80, 2); const l1 = l0 + u; const C = F.v / (u / 100), sig = 2;
        return { tekst: `Een veer heeft zonder belasting een lengte van ${l0} cm. Je trekt eraan met een kracht van ${F.t} N; de veer wordt dan ${l1} cm lang.<br>Bereken de veerconstante van de veer.`, antw: C, dim: 'C', sig, eenheid: 'N m⁻¹',
          uitleg: H.uitw([`<i>F</i><sub>v</sub> = ${F.t} N`, `beginlengte = ${l0} cm, eindlengte = ${l1} cm`], '<i>C</i>', [`<i>u</i> = ${l1} − ${l0} = ${u} cm = ${H.f(u / 100, 2)} m`, `<i>C</i> = <i>F</i><sub>v</sub>/<i>u</i> = ${F.t} / ${H.f(u / 100, 2)} = ${H.f(C, 4)} N m⁻¹`]) }; } },
    { id: 'b-u', titel: '<i>u</i> uit <i>F</i><sub>v</sub>', gen(H) {
        const C = H.n(50, 2000, 2), F = H.n(2.0, 60, 2); const u = F.v / C.v, sig = Math.min(C.s, F.s);
        return { tekst: `Een veer heeft een veerconstante van ${C.t} N m⁻¹. De veerkracht is ${F.t} N.<br>Bereken de uitrekking van de veer.`, antw: u, dim: 'L', sig, eenheid: u < 0.01 ? 'mm' : 'cm',
          uitleg: H.uitw([`<i>C</i> = ${C.t} N m⁻¹`, `<i>F</i><sub>v</sub> = ${F.t} N`], '<i>u</i>', ['<i>F</i><sub>v</sub> = <i>Cu</i> → <i>u</i> = <i>F</i><sub>v</sub>/<i>C</i>', `<i>u</i> = ${F.t} / ${C.t} = ${H.f(u, 4)} m`]) }; } },
    { id: 'b-maan', titel: 'Zwaartekracht op een andere planeet', gen(H) {
        const pl = H.kies([['de maan', 1.62], ['Mars', 3.71], ['Jupiter', 24.8], ['Venus', 8.87]]), m = H.n(40, 120, 2); const F = m.v * pl[1], sig = m.s;
        return { tekst: `Een astronaut heeft een massa van ${m.t} kg. Op ${pl[0]} is de valversnelling ${H.f(pl[1], 3)} m s⁻².<br>Bereken de zwaartekracht op de astronaut op ${pl[0]}.`, antw: F, dim: 'F', sig, eenheid: 'N',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg (overal gelijk)`, `<i>g</i> = ${H.f(pl[1], 3)} m s⁻²`], '<i>F</i><sub>z</sub>', [`<i>F</i><sub>z</sub> = <i>mg</i> = ${m.t} × ${H.f(pl[1], 3)} = ${H.f(F, 4)} N`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Tweetrapsvragen en ‘wat gebeurt er als…’ over krachten en veren.',
    items: [
    { id: 'u01', type: 'twee', v: 'Je rekt een veer die voldoet aan de wet van Hooke twee keer zo ver uit.<br><b>Wat gebeurt er met de veerkracht?</b>', o1: ['Twee keer zo groot', 'Vier keer zo groot', 'Blijft gelijk', 'Twee keer zo klein'], a1: 0,
      o2: ['<i>F</i><sub>v</sub> is recht evenredig met <i>u</i>', '<i>F</i><sub>v</sub> hangt af van <i>u</i>²', '<i>C</i> blijft gelijk, dus de kracht ook', 'Hoe verder uitgerekt, hoe slapper de veer'], a2: 0,
      fb1: [null, 'Er staat geen kwadraat in <i>F</i><sub>v</sub> = <i>Cu</i>.', 'De veerkracht hangt wel af van de uitrekking.', 'Verder uitrekken kost juist meer kracht.'], fb2: [null, 'In <i>F</i><sub>v</sub> = <i>Cu</i> staat geen kwadraat.', '<i>C</i> blijft gelijk, maar <i>u</i> verandert.', 'Volgens de wet van Hooke blijft <i>C</i> gelijk.'], uitleg: '<i>F</i><sub>v</sub> = <i>Cu</i>: <i>u</i> × 2 → <i>F</i><sub>v</sub> × 2.' },
    { id: 'u02', type: 'twee', v: 'Veer A is stugger dan veer B. Je hangt aan beide veren hetzelfde gewichtje.<br><b>Welke veer rekt het verst uit?</b>', o1: ['Veer B', 'Veer A', 'Ze rekken even ver uit'], a1: 0,
      o2: ['Veer B heeft een kleinere <i>C</i>, en <i>u</i> = <i>F</i>/<i>C</i>', 'Een stuggere veer rekt verder uit', 'Dezelfde kracht geeft altijd dezelfde uitrekking', 'Veer B is langer'], a2: 0,
      fb1: [null, 'Stug betekent juist: moeilijk uit te rekken.', 'De uitrekking hangt ook af van <i>C</i>.'], fb2: [null, 'Stug = grote <i>C</i> = kleine uitrekking.', 'Ook de veerconstante speelt een rol.', 'Over de lengte is niets gegeven.'], uitleg: '<i>u</i> = <i>F</i>/<i>C</i>: bij dezelfde kracht geeft een kleinere <i>C</i> een grotere uitrekking.' },
    { id: 'u03', type: 'twee', v: 'Een astronaut gaat van de aarde naar de maan.<br><b>Wat gebeurt er met zijn massa?</b>', o1: ['Die blijft gelijk', 'Die wordt kleiner', 'Die wordt groter'], a1: 0,
      o2: ['Massa is de hoeveelheid materie; alleen de zwaartekracht wordt kleiner', 'Op de maan is <i>g</i> kleiner, dus wordt de massa in kg ook kleiner', 'Op de maan is er geen zwaartekracht', 'Massa is een ander woord voor zwaartekracht, en die wordt kleiner'], a2: 0,
      fb1: [null, 'Je verwart massa met zwaartekracht.', 'Er komt geen materie bij.'], fb2: [null, '<i>g</i> beïnvloedt de zwaartekracht, niet de massa.', 'Op de maan is er wel zwaartekracht, alleen kleiner.', 'Massa (kg) en zwaartekracht (N) zijn verschillende grootheden.'], uitleg: '<i>m</i> blijft gelijk; <i>F</i><sub>z</sub> = <i>mg</i> wordt kleiner, want <i>g</i><sub>maan</sub> = 1,62 m s⁻².' },
    { id: 'u04', type: 'twee', v: 'In een (<i>F</i>,<i>u</i>)-diagram staan de rechte lijnen van twee veren. Lijn 1 is steiler dan lijn 2.<br><b>Welke veer heeft de grootste veerconstante?</b>', o1: ['Veer 1', 'Veer 2', 'Even groot'], a1: 0,
      o2: ['De steilheid van de (<i>F</i>,<i>u</i>)-lijn is <i>C</i> = <i>F</i>/<i>u</i>', 'Een steilere lijn betekent een grotere uitrekking', 'De lijn die het hoogst eindigt heeft de grootste <i>C</i>', 'Beide lijnen gaan door de oorsprong'], a2: 0,
      fb1: [null, 'Kijk naar <i>F</i>/<i>u</i> voor beide lijnen.', 'Steilere lijn: meer kracht per meter uitrekking.'], fb2: [null, 'Bij een steilere lijn is de uitrekking bij dezelfde kracht juist kleiner.', 'Het eindpunt hangt af van hoe ver je gemeten hebt.', 'Dat geldt voor allebei en zegt niets over <i>C</i>.'], uitleg: 'Steilheid = Δ<i>F</i>/Δ<i>u</i> = <i>C</i>. Steiler = grotere <i>C</i> = stuggere veer.' },
    { id: 'u05', type: 'twee', v: 'Bij een elastiek is het (<i>F</i>,<i>u</i>)-diagram een kromme lijn.<br><b>Voldoet het elastiek aan de wet van Hooke?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Bij de wet van Hooke hoort een rechte lijn door de oorsprong', 'De lijn gaat door de oorsprong, dus het is recht evenredig', 'Elk elastisch voorwerp voldoet aan de wet van Hooke', 'Een kromme lijn betekent omgekeerd evenredig'], a2: 0,
      fb1: [null, 'Kijk naar de vorm van de grafiek.'], fb2: [null, 'Door de oorsprong is niet genoeg; de lijn moet ook recht zijn.', 'Lang niet alles voldoet: een elastiek vaak alleen bij kleine uitrekking.', 'Een kromme kan ook iets anders zijn.'], uitleg: 'Wet van Hooke: <i>F</i> recht evenredig met <i>u</i> → rechte lijn door de oorsprong.' },
    { id: 'u06', type: 'twee', v: 'Een leerling zet de <b>lengte</b> <i>l</i> van een veer uit tegen de kracht <i>F</i>. Hij krijgt een rechte lijn die niet door de oorsprong gaat.<br><b>Voldoet de veer aan de wet van Hooke?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De lengte is beginlengte + uitrekking; de uitrekking neemt evenredig toe', 'Bij de wet van Hooke gaat de lijn altijd door de oorsprong, dus deze veer niet', 'Een veer voldoet nooit aan de wet van Hooke', 'Alleen als de lijn horizontaal is, want dan is de veerconstante constant'], a2: 0,
      fb1: [null, 'Kijk niet naar de lengte maar naar de uitrekking.'], fb2: [null, 'Dat geldt voor (<i>F</i>,<i>u</i>), niet voor (<i>F</i>,<i>l</i>): de lijn begint bij de beginlengte.', 'Veel veren voldoen wel.', 'Dan zou de lengte niet veranderen.'], uitleg: '<i>l</i> = <i>l</i><sub>0</sub> + <i>u</i>. Een rechte lijn betekent dat <i>u</i> evenredig toeneemt met <i>F</i>.' },
    { id: 'u07', v: 'Je tekent een kracht van 300 N eerst met 1 cm ≙ 50 N en daarna met 1 cm ≙ 100 N. Wat gebeurt er met de pijl?', o: ['Die wordt twee keer zo kort', 'Die wordt twee keer zo lang', 'Die blijft even lang', 'Die wijst de andere kant op'], a: 0, fb: [null, 'Per cm stelt de pijl nu meer newton voor.', 'De lengte hangt van de krachtenschaal af.', 'De richting verandert niet.'], uitleg: '300/50 = 6,0 cm; 300/100 = 3,0 cm.' },
    { id: 'u08', type: 'twee', v: 'Je schiet een bal tegen een ruit. Op de ruit zie je even een ronde vlek.<br><b>Op welk effect van een kracht wijst de vlek?</b>', o1: ['Verandering van vorm', 'Verandering van snelheid', 'Verandering van richting'], a1: 0,
      o2: ['De bal deukt in bij het raken van de ruit', 'De bal gaat langzamer door de kracht van de ruit', 'De bal kaatst terug en verandert van richting', 'De ruit trilt'], a2: 0,
      fb1: [null, 'Dat gebeurt ook, maar de vlek laat iets anders zien.', 'Dat gebeurt ook, maar de vlek laat iets anders zien.'], fb2: [null, 'Dat zie je niet aan de vlek.', 'Dat is een ander effect.', 'Dat is geen effect op de bal.'], uitleg: 'De vlek is kleiner dan de bal: de bal is ingedeukt (vormverandering).' },
    { id: 'u09', type: 'twee', v: 'Vier gelijke veren hangen <b>naast elkaar</b> en dragen samen één blok.<br><b>Hoe verhoudt de uitrekking zich tot die van één veer met hetzelfde blok?</b>', o1: ['Vier keer zo klein', 'Vier keer zo groot', 'Even groot'], a1: 0,
      o2: ['Elke veer draagt een kwart van de zwaartekracht', 'Elke veer draagt de hele zwaartekracht', 'De veerkrachten tellen op tot vier keer de zwaartekracht', 'De uitrekking hangt alleen af van de veerconstante'], a2: 0,
      fb1: [null, 'De kracht wordt juist verdeeld.', 'De kracht per veer is kleiner.'], fb2: [null, 'De kracht wordt over vier veren verdeeld.', 'Samen moeten ze precies <i>F</i><sub>z</sub> leveren.', 'Ook de kracht per veer telt.'], uitleg: 'Per veer: <i>F</i> = ¼<i>F</i><sub>z</sub> → <i>u</i> = <i>F</i>/<i>C</i> is vier keer zo klein. Het systeem is vier keer zo stug.' },
    { id: 'u10', type: 'twee', v: 'Vier gelijke veren hangen <b>onder elkaar</b>. Aan de onderste veer hangt een blok.<br><b>Hoe verhoudt de totale uitrekking zich tot die van één veer met hetzelfde blok?</b>', o1: ['Vier keer zo groot', 'Vier keer zo klein', 'Even groot'], a1: 0,
      o2: ['Elke veer draagt de hele zwaartekracht en rekt dus evenveel uit als één veer', 'Elke veer draagt een kwart van de zwaartekracht en rekt dus een kwart uit', 'De onderste veer draagt het blok en rekt uit; de andere drie veren rekken niet uit', 'Bij onder elkaar hangen tellen de veerconstanten op'], a2: 0,
      fb1: [null, 'Dat geldt voor naast elkaar hangen.', 'Elke veer rekt uit.'], fb2: [null, 'Dat is bij naast elkaar hangen.', 'Alle veren dragen hetzelfde (de veren zelf zijn licht).', 'Dat is bij naast elkaar hangen.'], uitleg: 'Elke veer rekt <i>u</i> uit, samen 4<i>u</i>: de veerconstante van het systeem is ¼<i>C</i>.' },
    { id: 'u11', v: 'Welk van deze grootheden is een vector?', o: ['Kracht', 'Massa', 'Tijd', 'Temperatuur'], a: 0, uitleg: 'Een kracht heeft een grootte én een richting. Massa, tijd en temperatuur hebben alleen een grootte.' },
    { id: 'u12', type: 'twee', v: 'Een honkbalspeler slaat de bal terug.<br><b>Welke effecten heeft de kracht van de knuppel op de bal?</b>', o1: ['Vorm, snelheid én richting veranderen', 'Alleen de richting verandert, van heen naar terug', 'Alleen de vorm en de snelheid veranderen'], a1: 0,
      o2: ['De bal deukt in, verandert van snelheid en gaat de andere kant op', 'De bal is te hard om in te deuken en gaat alleen de andere kant op', 'De snelheid blijft even groot, alleen de richting keert precies om', 'Een kracht kan maar één effect tegelijk hebben'], a2: 0,
      fb1: [null, 'Er gebeurt meer.', 'Er gebeurt meer.'], fb2: [null, 'Ook een honkbal deukt even in.', 'Meestal verandert ook de snelheid.', 'Een kracht kan meerdere effecten tegelijk hebben.'], uitleg: 'Zie figuur 3.1: de bal deukt in en verandert van snelheid en richting.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Diagrammen, krachtenschaal, veersystemen en de maan.',
    templates: [
    { id: 'g-diagram', titel: '(<i>F</i>,<i>u</i>)-diagram: veerconstante', steun: ['b-C'], gen(H) {
        const C = H.kies([150, 200, 250, 300, 400]), us = [0.4, 0.8, 1.2, 1.6, 2.0, 2.4, 2.8, 3.2, 3.6]; const ymax = Math.ceil(C * 0.04 / 2) * 2;
        const pts = us.map(u => [u, C * u / 100 * (1 + (Math.random() - 0.5) * 0.05)]);
        const fig = H.svgGrafiek({ x: { max: 4, stap: 0.2, lab: 'u (cm)', elke: 5 }, y: { max: ymax, stap: ymax / 20, lab: 'Fv (N)', elke: 4 }, lijnen: [[[0, 0], [Math.min(4, ymax / C * 100), Math.min(ymax, C * 0.04)]]], punten: pts });
        return { tekst: 'In een experiment is bij verschillende krachten de uitrekking van een veer gemeten (zie het diagram).<br>Bepaal de veerconstante van de veer.', fig, antw: C, dim: 'C', sig: 2, eenheid: 'N m⁻¹', marge: 0.05,
          uitleg: H.uitw(['(<i>F</i>,<i>u</i>)-diagram'], '<i>C</i>', ['Kies een punt ver weg op de getekende lijn, bijvoorbeeld:', `<i>u</i> = 3,0 cm = 0,030 m → <i>F</i> = ${H.f(C * 0.03, 2)} N`, `<i>C</i> = <i>F</i>/<i>u</i> = ${H.f(C * 0.03, 2)} / 0,030 = ${H.f(C, 3)} N m⁻¹`, '<span class="let">Gebruik de lijn, niet een los meetpunt. Je antwoord mag 5% afwijken.</span>']) }; } },
    { id: 'g-lengte', titel: '(<i>l</i>,<i>F</i>)-diagram van een elastiek', steun: ['b-C'], gen(H) {
        const l0 = H.kies([20, 24, 25, 30]), C = H.kies([20, 25, 40, 50]), Fm = 3; const l1 = l0 + Fm / C * 100; const ymax = Math.ceil((l1 + 3) / 5) * 5;
        const fig = H.svgGrafiek({ x: { max: 3.5, stap: 0.25, lab: 'F (N)', elke: 2 }, y: { max: ymax, stap: 1, lab: 'l (cm)', elke: 5 }, lijnen: [[[0, l0], [Fm, l1]]] });
        return { tekst: `Een leerling trekt met een krachtmeter aan een elastiek en meet de lengte <i>l</i> als functie van de kracht <i>F</i> (zie het diagram).<br>Bepaal de veerconstante van het elastiek.`, fig, antw: C, dim: 'C', sig: 2, eenheid: 'N m⁻¹', marge: 0.05,
          uitleg: H.uitw(['(<i>l</i>,<i>F</i>)-diagram'], '<i>C</i>', [`Beginlengte (bij <i>F</i> = 0): <i>l</i><sub>0</sub> = ${l0} cm`, `Bij <i>F</i> = 3,0 N: <i>l</i> = ${H.f(l1, 3)} cm → <i>u</i> = ${H.f(l1 - l0, 2)} cm = ${H.f((l1 - l0) / 100, 2)} m`, `<i>C</i> = <i>F</i>/<i>u</i> = 3,0 / ${H.f((l1 - l0) / 100, 2)} = ${H.f(C, 3)} N m⁻¹`, '<span class="let">Let op: de lijn begint bij de beginlengte, niet bij 0. Gebruik de uitrekking.</span>']) }; } },
    { id: 'g-heffer', titel: 'Gewichtheffer: krachtenschaal', steun: ['b-schaalF', 'b-m'], gen(H) {
        const s = H.kies([100, 200, 250]), n = H.int(4, 9); const Fe = n * s, mT = 2 * Fe / G;
        const fig = rooster(14, 11, [{ x: 2, y: 10, dx: 0, dy: -n, lab: 'F₁' }, { x: 11, y: 10, dx: 0, dy: -n, lab: 'F₂' }], `1 hokje ≙ ${s} N`);
        return { tekst: 'Een gewichtheffer houdt een halter met aan elke kant een gewicht stil boven zijn hoofd. In de figuur zijn de zwaartekrachten <i>F</i><sub>1</sub> en <i>F</i><sub>2</sub> op de twee gewichten getekend.<br>Bereken de totale massa van de twee gewichten.', fig, antw: mT, dim: 'm', sig: 3, eenheid: 'kg',
          uitleg: H.uitw([`1 hokje ≙ ${s} N`, `elke pijl is ${n} hokjes lang`], '<i>m</i><sub>totaal</sub>', [`<i>F</i><sub>1</sub> = <i>F</i><sub>2</sub> = ${n} × ${s} = ${Fe} N`, `<i>F</i><sub>z,totaal</sub> = 2 × ${Fe} = ${2 * Fe} N`, `<i>m</i> = <i>F</i><sub>z</sub>/<i>g</i> = ${2 * Fe} / 9,81 = ${H.f(mT, 3)} kg`]) }; } },
    { id: 'g-parallel', titel: 'Veren naast elkaar', steun: ['b-u'], gen(H) {
        const n = H.kies([2, 3, 4]), C = H.kies([15, 20, 25, 30, 40]), m = H.n(0.50, 2.5, 2); const u = m.v * G / n / C, Cs = n * C, vraag = H.kies(['u', 'C']);
        const tekst = `${n} gelijke veren hangen naast elkaar en dragen samen een blok van ${m.t} kg. Elke veer heeft een veerconstante van ${C} N m⁻¹.<br>` + (vraag === 'u' ? 'Bereken de uitrekking van het veersysteem.' : 'Bereken de veerconstante van het veersysteem.');
        return { tekst, antw: vraag === 'u' ? u : Cs, dim: vraag === 'u' ? 'L' : 'C', sig: 2, eenheid: vraag === 'u' ? 'cm' : 'N m⁻¹',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, ${n} veren met <i>C</i> = ${C} N m⁻¹`], vraag === 'u' ? '<i>u</i>' : '<i>C</i><sub>systeem</sub>', [`<i>F</i><sub>z</sub> = ${m.t} × 9,81 = ${H.f(m.v * G, 3)} N`, `Per veer: <i>F</i> = ${H.f(m.v * G, 3)} / ${n} = ${H.f(m.v * G / n, 3)} N`, `<i>u</i> = <i>F</i>/<i>C</i> = ${H.f(m.v * G / n, 3)} / ${C} = ${H.f(u, 3)} m`].concat(vraag === 'C' ? [`<i>C</i><sub>systeem</sub> = <i>F</i><sub>z</sub>/<i>u</i> = ${H.f(m.v * G, 3)} / ${H.f(u, 3)} = ${H.f(Cs, 3)} N m⁻¹ (= ${n} × <i>C</i>)`] : [])) }; } },
    { id: 'g-serie', titel: 'Veren onder elkaar', steun: ['b-u'], gen(H) {
        const n = H.kies([2, 3, 4]), C = H.kies([20, 30, 40, 60]), m = H.n(0.20, 1.5, 2); const u1 = m.v * G / C, Cs = C / n, vraag = H.kies(['u', 'C']);
        return { tekst: `${n} gelijke veren hangen onder elkaar. Elke veer heeft een veerconstante van ${C} N m⁻¹. Aan de onderste veer hangt een blok van ${m.t} kg. De massa van de veren zelf mag je verwaarlozen.<br>` + (vraag === 'u' ? 'Bereken de totale uitrekking van het veersysteem.' : 'Bereken de veerconstante van het veersysteem.'),
          antw: vraag === 'u' ? n * u1 : Cs, dim: vraag === 'u' ? 'L' : 'C', sig: 2, eenheid: vraag === 'u' ? 'cm' : 'N m⁻¹',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, ${n} veren met <i>C</i> = ${C} N m⁻¹`], vraag === 'u' ? '<i>u</i><sub>totaal</sub>' : '<i>C</i><sub>systeem</sub>', [`Elke veer draagt de hele zwaartekracht: <i>F</i> = ${H.f(m.v * G, 3)} N`, `Per veer: <i>u</i> = ${H.f(m.v * G, 3)} / ${C} = ${H.f(u1, 3)} m`, `Totaal: <i>u</i> = ${n} × ${H.f(u1, 3)} = ${H.f(n * u1, 3)} m`].concat(vraag === 'C' ? [`<i>C</i><sub>systeem</sub> = ${H.f(m.v * G, 3)} / ${H.f(n * u1, 3)} = ${H.f(Cs, 3)} N m⁻¹ (= <i>C</i>/${n})`] : [])) }; } },
    { id: 'g-maan', titel: 'Gewichtheffen op de maan', steun: ['b-maan', 'b-m'], gen(H) {
        const m = H.n(150, 500, 3); const mm = m.v * G / 1.62;
        return { tekst: `Een gewichtheffer kan op aarde maximaal een massa van ${m.t} kg optillen. Neem aan dat hij op de maan dezelfde maximale kracht kan leveren. Zoek de valversnelling op de maan op in BiNaS (tabel 31).<br>Bereken de maximale massa die hij op de maan kan optillen.`, antw: mm, dim: 'm', sig: 3, eenheid: 'kg',
          uitleg: H.uitw([`<i>m</i><sub>aarde</sub> = ${m.t} kg`, '<i>g</i><sub>aarde</sub> = 9,81 m s⁻², <i>g</i><sub>maan</sub> = 1,62 m s⁻² (BiNaS tabel 31)'], '<i>m</i><sub>maan</sub>', [`Maximale kracht: <i>F</i> = ${m.t} × 9,81 = ${H.f(m.v * G, 4)} N`, `Op de maan: <i>m</i> = <i>F</i>/<i>g</i><sub>maan</sub> = ${H.f(m.v * G, 4)} / 1,62 = ${H.f(mm, 4)} kg`]) }; } },
    { id: 'g-tweemetingen', titel: 'Veer: lengte bij een andere kracht', steun: ['b-C', 'b-u'], gen(H) {
        const l0 = H.int(10, 20), C = H.kies([40, 50, 80, 100, 125, 200]), F1 = H.kies([2, 4, 5, 6]), F2 = H.kies([3, 7, 8, 9]); const l1 = l0 + F1 / C * 100, l2 = l0 + F2 / C * 100;
        return { tekst: `Een veer is ${l0},0 cm lang als er niets aan hangt. Bij een kracht van ${F1},0 N is de veer ${H.f(l1, 3)} cm lang.<br>Bereken hoe lang de veer is bij een kracht van ${F2},0 N.`, antw: l2 / 100, dim: 'L', sig: 3, eenheid: 'cm',
          uitleg: H.uitw([`<i>l</i><sub>0</sub> = ${l0},0 cm`, `<i>F</i><sub>1</sub> = ${F1},0 N → <i>l</i> = ${H.f(l1, 3)} cm`, `<i>F</i><sub>2</sub> = ${F2},0 N`], '<i>l</i> bij <i>F</i><sub>2</sub>', [`<i>u</i><sub>1</sub> = ${H.f(l1, 3)} − ${l0},0 = ${H.f(l1 - l0, 3)} cm → <i>C</i> = ${F1},0 / ${H.f((l1 - l0) / 100, 3)} = ${H.f(C, 3)} N m⁻¹`, `<i>u</i><sub>2</sub> = ${F2},0 / ${H.f(C, 3)} = ${H.f((l2 - l0) / 100, 3)} m = ${H.f(l2 - l0, 3)} cm`, `<i>l</i> = ${l0},0 + ${H.f(l2 - l0, 3)} = ${H.f(l2, 3)} cm`, '<span class="let">Tel de uitrekking op bij de beginlengte.</span>']) }; } },
    { id: 'g-autoveren', titel: 'Inzittenden in een auto: veerconstante per veer', steun: ['b-Fz', 'b-C'], gen(H) {
        const n = H.kies([2, 3, 4]), mp = H.int(55, 85), u = H.n(1.2, 3.0, 2); const M = n * mp, Fper = M * G / 4, C = Fper / (u.v / 100);
        return { tekst: `Een auto rust op vier gelijke veren. Er stappen ${n} personen van elk gemiddeld ${mp} kg in. De auto zakt daardoor ${u.t} cm in. Neem aan dat het gewicht gelijk over de vier veren verdeeld wordt.<br>Bereken de veerconstante van één veer.`, antw: C, dim: 'C', sig: 2, eenheid: 'N m⁻¹',
          valk: [[C * 4, 'Het gewicht wordt over vier veren verdeeld.'], [C / 100, 'Reken de indrukking om naar meter.'], [M * G / (u.v / 100), 'Dit is de veerconstante van de vier veren samen.']],
          uitleg: H.uitw([`${n} × ${mp} kg = ${M} kg extra`, `<i>u</i> = ${u.t} cm = ${H.f(u.v / 100, 2)} m`, '4 veren'], '<i>C</i> per veer', [`<i>F</i><sub>z</sub> = ${M} × 9,81 = ${H.f(M * G, 4)} N`, `Per veer: <i>F</i><sub>v</sub> = ${H.f(M * G, 4)} / 4 = ${H.f(Fper, 4)} N`, `<i>C</i> = <i>F</i><sub>v</sub>/<i>u</i> = ${H.f(Fper, 4)} / ${H.f(u.v / 100, 2)} = ${H.f(C, 3)} N m⁻¹`]) }; } },
    { id: 'g-veerplaneet', titel: 'Dezelfde veer op een andere planeet', steun: ['b-maan', 'b-u'], gen(H) {
        const pl = H.kies([['Mars', 3.71], ['de maan', 1.62], ['Venus', 8.87]]), m1 = H.n(0.20, 0.80, 2), u1 = H.n(4.0, 12, 2), m2 = H.n(0.50, 2.5, 2); const C = m1.v * G / (u1.v / 100), u2 = m2.v * pl[1] / C;
        return { tekst: `Op aarde rekt een veer ${u1.t} cm uit als je er ${m1.t} kg aan hangt. Een astronaut neemt de veer mee naar ${pl[0]} (<i>g</i> = ${H.f(pl[1], 3)} m s⁻²) en hangt er ${m2.t} kg aan.<br>Bereken de uitrekking van de veer op ${pl[0]}.`, antw: u2, dim: 'L', sig: 2, eenheid: 'cm',
          valk: [[m2.v * G / C, 'Op ' + pl[0] + ' is de valversnelling anders.']],
          uitleg: H.uitw([`Aarde: <i>m</i> = ${m1.t} kg, <i>u</i> = ${u1.t} cm`, `${pl[0]}: <i>m</i> = ${m2.t} kg, <i>g</i> = ${H.f(pl[1], 3)} m s⁻²`], '<i>u</i>', [`<i>C</i> = <i>mg</i>/<i>u</i> = ${m1.t} × 9,81 / ${H.f(u1.v / 100, 3)} = ${H.f(C, 3)} N m⁻¹ (de veer verandert niet)`, `<i>F</i><sub>z</sub> op ${pl[0]} = ${m2.t} × ${H.f(pl[1], 3)} = ${H.f(m2.v * pl[1], 3)} N`, `<i>u</i> = ${H.f(m2.v * pl[1], 3)} / ${H.f(C, 3)} = ${H.f(u2, 3)} m`]) }; } }
  ]}
  ]
};
})();
