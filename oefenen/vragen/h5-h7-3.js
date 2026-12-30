/* Individueel oefenen – HAVO 5 · H7 Kracht en evenwicht · §7.3 Krachten ontbinden
   Bron: Polaris natuurkunde havo 5, blz. 48–53 (theorie blz. 48–49, opgaven 22–31).
   HAVO-niveau: ontbinden met een constructie en de krachtenschaal (componenten, werklijnen, evenwicht op een helling).
   Geen goniometrie (keuze Sjoerd 18 dec 2026: sin α er niet in). Schuifwrijving F_w,s,max = f·F_N alleen met de formule in de vraag.
   Passende vragen en sjablonen komen uit v5-h7-3.js en v5-h7-4.js via H5H7.neem. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H5H7, G = K.G;
const Fz = '<i>F</i><sub>z</sub>', Fpar = '<i>F</i><sub>z,∥</sub>', Flood = '<i>F</i><sub>z,⊥</sub>', FN = '<i>F</i><sub>N</sub>', Fres = '<i>F</i><sub>res</sub>';
const L = (v) => Math.hypot(v[0], v[1]);

window.OEFENSETS['h5h7-3'] = K.schoon({
  titel: '§7.3 Krachten ontbinden',
  boek: 'Polaris havo 5, §7.3 (blz. 48–49)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Componenten, werklijnen, ontbinden met een parallellogram en evenwicht op een helling.',
    items: K.neem('v5h7-3', 'theorie', ['t01', 't02', 't05', 't06', 't07', 't08', 't11']).concat(
      K.neem('v5h7-4', 'theorie', ['t01', 't04', 't05', 't07', 't08', 't09'], 'hl-'), [
    { id: 'h01', v: 'Wat zijn de componenten van een kracht?', o: ['Twee krachten die samen (als somkracht) dezelfde werking hebben als de oorspronkelijke kracht', 'De grootte en de richting van de kracht, die je samen in een tekening met een pijl weergeeft', 'De actiekracht en de reactiekracht', 'Twee krachten die even groot en tegengesteld gericht zijn en elkaar daardoor opheffen'], a: 0, fb: [null, 'Grootte en richting zijn eigenschappen van een vector, geen componenten.', 'Een krachtenpaar werkt op twee verschillende voorwerpen.', 'Componenten heffen elkaar niet op: hun somkracht is de oorspronkelijke kracht.'], uitleg: 'Ontbinden is het omgekeerde van optellen: de somkracht van de componenten is de oorspronkelijke kracht.' },
    { id: 'h02', v: 'Een auto staat stil op een helling. Welke kracht houdt de component van de zwaartekracht langs de helling in evenwicht?', o: ['De remkracht (wrijving) langs de helling omhoog', 'De normaalkracht', 'De zwaartekracht loodrecht op de helling', 'Geen enkele kracht'], a: 0, fb: [null, 'De normaalkracht staat loodrecht op de helling.', 'Die component wordt door de normaalkracht opgeheven.', 'Dan zou de auto de helling af versnellen.'], uitleg: 'Evenwicht langs de helling: <i>F</i><sub>rem</sub> = <i>F</i><sub>z,∥</sub>; loodrecht op de helling: <i>F</i><sub>N</sub> = <i>F</i><sub>z,⊥</sub>.' },
    { id: 'h03', v: 'Je maakt een helling steiler. Wat gebeurt er met <i>F</i><sub>z,∥</sub> en <i>F</i><sub>z,⊥</sub>?', o: ['<i>F</i><sub>z,∥</sub> wordt groter en <i>F</i><sub>z,⊥</sub> wordt kleiner', 'Beide worden groter', 'Beide worden kleiner', '<i>F</i><sub>z,∥</sub> wordt kleiner en <i>F</i><sub>z,⊥</sub> wordt groter'], a: 0, fb: [null, 'De zwaartekracht zelf verandert niet; als de ene component groeit, krimpt de andere.', 'De zwaartekracht zelf verandert niet.', 'Precies andersom.'], uitleg: 'Teken het parallellogram bij een steilere helling: de component langs de helling wordt langer, de component loodrecht erop korter. Bij een verticale wand is <i>F</i><sub>z,∥</sub> gelijk aan <i>F</i><sub>z</sub>.' },
    { id: 'h04', v: 'Een blok ligt op een horizontale vloer. Hoe groot is de component van de zwaartekracht evenwijdig aan de vloer?', o: ['0 N', 'Even groot als de zwaartekracht', 'De helft van de zwaartekracht', 'Even groot als de normaalkracht'], a: 0, fb: [null, 'Dat geldt voor de component loodrecht op de vloer.', 'Er is geen reden voor de helft.', 'De normaalkracht is gelijk aan de loodrechte component.'], uitleg: 'Op een horizontale vloer staat de zwaartekracht loodrecht op de vloer: de evenwijdige component is 0 N.' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Ontbinden op een rooster en met de krachtenschaal.',
    templates: K.neem('v5h7-3', 'gevorderd', [['g-werklijn', { id: 'b-werklijn', steun: undefined }]]).concat([
    { id: 'b-comp', titel: 'Componenten aflezen op een rooster', gen(H) {
        const sch = H.kies(K.SCHAAL); const F = [H.int(2, 7) * H.kies([1, -1]), H.int(2, 6)], hor = H.int(0, 1), C = hor ? Math.abs(F[0]) * sch : F[1] * sch;
        const fig = K.tek({ s: 26, rooster: true, schaal: `1 hokje ≙ ${sch} N`, pijlen: [{ x: 0, y: 0, dx: F[0], dy: F[1], lab: '<i>F</i>', k: '#333' }] });
        return { tekst: `In de figuur is een kracht <i>F</i> op een rooster getekend. Je ontbindt <i>F</i> in een horizontale component <i>F</i><sub>x</sub> en een verticale component <i>F</i><sub>y</sub>.<br>Bepaal de grootte van <i>F</i><sub>${hor ? 'x' : 'y'}</sub>.`, fig, antw: C, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[L(F) * sch, 'Dat is de kracht zelf. Een component is de projectie op de x- of y-as.'], [(hor ? F[1] : Math.abs(F[0])) * sch, `Dat is <i>F</i><sub>${hor ? 'y' : 'x'}</sub>.`], [hor ? Math.abs(F[0]) : F[1], 'Vermenigvuldig het aantal hokjes nog met de krachtenschaal.']],
          uitleg: H.uitw([`1 hokje ≙ ${sch} N`, `<i>F</i> loopt ${Math.abs(F[0])} hokjes ${F[0] < 0 ? 'naar links' : 'naar rechts'} en ${F[1]} hokjes omhoog`], `<i>F</i><sub>${hor ? 'x' : 'y'}</sub>`, [`<i>F</i><sub>${hor ? 'x' : 'y'}</sub> = ${hor ? Math.abs(F[0]) : F[1]} hokjes × ${sch} = ${H.f(C, 3)} N`]) }; } },
    { id: 'b-helschaal', titel: 'Remkracht op een helling met de krachtenschaal', gen(H) {
        const m = H.int(8, 18) * 100, Lz = H.n(3.0, 6.0, 2), Lp = H.n(Lz.v * 0.15, Lz.v * 0.55, 2); const Fzv = m * G, sch = Fzv / Lz.v, F = Lp.v * sch;
        return { tekst: `Een auto (${m} kg) staat stil op een helling. In een tekening op schaal is de zwaartekracht ${Lz.t} cm lang. De component van de zwaartekracht langs de helling (${Fpar}) is ${Lp.t} cm lang.<br>Bepaal de remkracht die de auto op zijn plaats houdt.`, antw: F, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
          valk: [[Fzv, 'Dat is de hele zwaartekracht. De remkracht is gelijk aan de component langs de helling.'], [Lp.v * m, 'Bepaal de krachtenschaal met de zwaartekracht in newton.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `${Fz} ≙ ${Lz.t} cm, ${Fpar} ≙ ${Lp.t} cm`], '<i>F</i><sub>rem</sub>', [`${Fz} = <i>mg</i> = ${m} × 9,81 = ${H.f(Fzv, 3)} N`, `krachtenschaal: 1,0 cm ≙ ${H.f(Fzv, 3)} / ${Lz.t} = ${H.f(sch, 3)} N`, `<i>F</i><sub>rem</sub> = ${Fpar} = ${Lp.t} × ${H.f(sch, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'b-koord', titel: 'Koorddanser: spankracht met de krachtenschaal', gen(H) {
        const Fs = H.int(50, 90) * 10, Ls = H.kies([1.0, 1.2, 1.4, 1.5, 2.0]), LA = H.n(2.0, 4.5, 2); const sch = Fs / Ls, F = LA.v * sch;
        return { tekst: `Een koorddanser staat stil op een koord. De kracht van het koord op de danser is ${Fs} N en is in de tekening ${H.f(Ls, 2)} cm lang. Bij het ontbinden langs de werklijnen van de koorddelen is de component langs koorddeel A ${LA.t} cm lang.<br>Bepaal de spankracht in koorddeel A.`, antw: F, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
          valk: [[Fs / 2, 'Het koord loopt bijna horizontaal: de spankracht is veel groter dan de helft van de kracht op de danser.'], [LA.v * Fs, 'Deel eerst de kracht door de lengte om de krachtenschaal te vinden.']],
          uitleg: H.uitw([`<i>F</i><sub>som</sub> = ${Fs} N ≙ ${H.f(Ls, 2)} cm`, `lengte <i>F</i><sub>A</sub> = ${LA.t} cm`], '<i>F</i><sub>A</sub>', [`krachtenschaal: 1,0 cm ≙ ${Fs} / ${H.f(Ls, 2)} = ${H.f(sch, 3)} N`, `<i>F</i><sub>A</sub> = ${LA.t} × ${H.f(sch, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'b-glijd', titel: 'Versnelling langs een helling uit de constructie', gen(H) {
        const m = H.int(20, 90) * 50, sch = H.kies([5, 10, 20]), Lp = H.n(1.2, 3.5, 2); const F = Lp.v * sch * 1000, a = F / m;
        return { tekst: `Een vrachtwagen (${m} kg) rolt zonder remmen een helling af. In een tekening op schaal (1 cm ≙ ${sch} kN) is de component van de zwaartekracht langs de helling ${Lp.t} cm lang. Verwaarloos de weerstandskrachten.<br>Bereken de versnelling van de vrachtwagen.`, antw: a, dim: 'a', sig: 2,
          valk: [[a / 1000, 'Reken kN om naar N.'], [F / m / G, 'Deel de resulterende kracht door de massa, niet door het gewicht.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `${Fpar} ≙ ${Lp.t} cm, 1 cm ≙ ${sch} kN`], '<i>a</i>', [`${Fpar} = ${Lp.t} × ${sch} = ${H.f(F / 1000, 3)} kN = ${H.f(F, 3)} N`, `zonder weerstand: ${Fres} = ${Fpar}`, `<i>a</i> = ${Fres}/<i>m</i> = ${H.f(F, 3)} / ${m} = ${H.f(a, 3)} m s⁻²`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Schuin trekken, koorden en draden, steile en minder steile hellingen.',
    items: K.neem('v5h7-3', 'uitleg', ['u01', 'u05']).concat(K.neem('v5h7-4', 'uitleg', ['u04', 'u08'], 'hl-'), [
    { id: 'h-touw', type: 'twee', v: 'Je trekt een kist voort met een touw. Je maakt de hoek tussen het touw en de grond groter; de kracht in het touw blijft even groot.<br><b>Wordt de kracht die de kist vooruit trekt kleiner?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De horizontale component van de trekkracht wordt kleiner als het touw steiler staat', 'De kracht in het touw blijft gelijk, dus de horizontale component van die kracht ook', 'De verticale component wordt kleiner', 'Een steiler touw duwt de kist harder tegen de grond, dus de wrijving neemt toe'], a2: 0,
      fb1: [null, 'Ontbind de trekkracht in een horizontale en een verticale component.'], fb2: [null, 'Alleen de horizontale component trekt de kist vooruit.', 'Die wordt juist groter.', 'Een touw omhoog tilt de kist juist een beetje op.'],
      uitleg: 'Ontbind de trekkracht: hoe steiler het touw, hoe korter de horizontale component en hoe langer de verticale. De kracht vooruit wordt dus kleiner.' },
    { id: 'h-koord', type: 'twee', v: 'Een koorddanser staat in het midden van een koord. Het koord wordt strakker gespannen, zodat het minder doorhangt.<br><b>Wordt de spankracht in het koord groter?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De werklijnen lopen vlakker: bij ontbinden van dezelfde kracht omhoog worden de componenten langer', 'Een strakker koord draagt de danser beter: de zwaartekracht op de danser wordt daardoor kleiner', 'De kracht van het koord op de danser wordt groter', 'Een strak koord is zo stijf als een balk: het draagt de danser zonder dat er spankracht nodig is'], a2: 0,
      fb1: [null, 'Teken het parallellogram met vlakkere werklijnen.'], fb2: [null, 'De zwaartekracht op de danser verandert niet.', 'Die blijft even groot als de zwaartekracht op de danser.', 'Zonder spankracht valt de danser.'],
      uitleg: 'De kracht omhoog op de danser blijft gelijk aan zijn zwaartekracht. Ontbind je die langs bijna horizontale werklijnen, dan worden de componenten (de spankrachten) erg groot.' },
    { id: 'h-lamp', type: 'twee', v: 'Een lamp hangt aan twee draden. Draad A hangt steiler dan draad B.<br><b>Is de spankracht in draad A het grootst?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Bij het ontbinden van de somkracht (recht omhoog) is de component langs de steilste draad het langst', 'De draad die het vlakst loopt, moet de lamp ook nog opzij trekken en draagt daardoor altijd het meest', 'De twee draden houden de lamp samen omhoog, dus in beide draden is de spankracht altijd de helft', 'De spankracht hangt alleen af van de lengte van de draad'], a2: 0,
      fb1: [null, 'Teken het parallellogram: welke zijde wordt het langst?'], fb2: [null, 'Een vlakke draad levert weinig kracht omhoog.', 'Alleen bij een symmetrische ophanging.', 'Het gaat om de richting van de draad.'],
      uitleg: 'Ontbind de somkracht (even groot als de zwaartekracht, recht omhoog) langs de twee draden. De steilste draad levert het grootste deel van de kracht omhoog: daarin is de spankracht het grootst.' },
    { id: 'h-steil', type: 'twee', v: 'Een krat staat op een plank. Je maakt de plank steeds steiler.<br><b>Wordt de normaalkracht op het krat kleiner?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De normaalkracht is gelijk aan de component van de zwaartekracht loodrecht op de plank, en die wordt kleiner', 'De zwaartekracht op het krat wordt kleiner als de plank steiler staat, en de normaalkracht is daaraan gelijk', 'De normaalkracht is altijd gelijk aan de zwaartekracht op het krat, en die blijft bij elke helling even groot', 'De normaalkracht wordt groter omdat het krat harder wil glijden'], a2: 0,
      fb1: [null, 'Ontbind de zwaartekracht bij een steilere plank.'], fb2: [null, 'De zwaartekracht verandert niet.', 'Dat geldt alleen op een horizontale ondergrond.', 'Glijden heeft met de component langs de plank te maken.'],
      uitleg: 'Op een helling geldt <i>F</i><sub>N</sub> = <i>F</i><sub>z,⊥</sub>. Hoe steiler de plank, hoe kleiner de component loodrecht op de plank, dus hoe kleiner de normaalkracht.' },
    { id: 'h-dwars', type: 'twee', v: 'Op een steile straat parkeer je een auto dwars op de helling in plaats van recht naar beneden.<br><b>Is er dan minder remkracht nodig?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['In de rijrichting is de helling minder steil, dus de component van de zwaartekracht is daar kleiner', 'De zwaartekracht op de auto is dwars op een helling kleiner, dus er is ook minder remkracht nodig', 'Dwars parkeren vergroot de normaalkracht', 'De remkracht is altijd gelijk aan de zwaartekracht op de auto, hoe je hem ook op de helling zet'], a2: 0,
      fb1: [null, 'Kijk naar de component van de zwaartekracht in de richting waarin de auto kan rollen.'], fb2: [null, 'De zwaartekracht hangt alleen af van de massa.', 'De rem moet de component in de rolrichting opvangen.', 'Alleen bij een verticale wand.'],
      uitleg: 'De rem hoeft alleen de component van de zwaartekracht in de rolrichting op te vangen. Staat de auto dwars, dan is de helling in die richting bijna vlak en is die component klein.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Hellingen met de constructie en de krachtenschaal: skiërs, fietsers, lieren en schuifwrijving.',
    templates: [
    { id: 'g-skier', titel: 'Skiër: snelheid onderaan de helling', steun: ['b-glijd'], gen(H) {
        const m = H.int(55, 90), sch = H.kies([50, 100]), Lp = H.n(2.0, 4.5, 2), Fw = H.int(4, 12) * 10, t = H.int(4, 12); const Fp = Lp.v * sch, Fr = Fp - Fw, a = Fr / m, v = a * t;
        if (Fr < 0.2 * Fp) return this.gen(H);
        return { tekst: `Een skiër (${m} kg) glijdt vanuit stilstand een helling af. In een tekening op schaal (1 cm ≙ ${sch} N) is de component van de zwaartekracht langs de helling ${Lp.t} cm lang. De gemiddelde weerstandskracht is ${Fw} N. Na ${t} s is de skiër onderaan.<br>Bereken de snelheid van de skiër onderaan de helling.`, antw: v, dim: 'v', sig: 2, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
          valk: [[Fp / m * t, 'Trek de weerstandskracht eerst af van de component langs de helling.'], [a, 'Dat is de versnelling. Bereken nog de snelheid na ' + t + ' s.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>F</i><sub>w</sub> = ${Fw} N, Δ<i>t</i> = ${t} s`, `${Fpar} ≙ ${Lp.t} cm, 1 cm ≙ ${sch} N`], '<i>v</i><sub>eind</sub>', [`${Fpar} = ${Lp.t} × ${sch} = ${H.f(Fp, 3)} N`, `${Fres} = ${Fpar} − <i>F</i><sub>w</sub> = ${H.f(Fp, 3)} − ${Fw} = ${H.f(Fr, 3)} N`, `<i>a</i> = ${Fres}/<i>m</i> = ${H.f(Fr, 3)} / ${m} = ${H.f(a, 3)} m s⁻²`, `<i>v</i><sub>eind</sub> = <i>a</i>Δ<i>t</i> = ${H.f(a, 3)} × ${t} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-lier', titel: 'Auto met een lier de helling op trekken', steun: ['b-helschaal'], gen(H) {
        const m = H.int(8, 16) * 100, Lz = H.n(3.5, 6.0, 2), Lp = H.n(Lz.v * 0.15, Lz.v * 0.45, 2), Fw = H.int(2, 6) * 100, a = H.n(0.20, 0.80, 2);
        const Fzv = m * G, sch = Fzv / Lz.v, Fp = Lp.v * sch, F = Fp + Fw + m * a.v;
        return { tekst: `Een kapotte auto (${m} kg) wordt met een kabel evenwijdig aan de helling een helling op getrokken. In een tekening op schaal is de zwaartekracht ${Lz.t} cm lang en de component langs de helling ${Lp.t} cm. De rolweerstandskracht is ${Fw} N. De auto versnelt met ${a.t} m s⁻².<br>Bereken de spankracht in de kabel.`, antw: F, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
          valk: [[Fp + Fw, 'De auto versnelt: tel ook de resulterende kracht <i>ma</i> erbij op.'], [Fp + m * a.v, 'De rolweerstand werkt ook tegen.'], [Fw + m * a.v, 'Bergop moet de kabel ook de component van de zwaartekracht langs de helling overwinnen.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>a</i> = ${a.t} m s⁻², <i>F</i><sub>w</sub> = ${Fw} N`, `${Fz} ≙ ${Lz.t} cm, ${Fpar} ≙ ${Lp.t} cm`], '<i>F</i><sub>span</sub>', [`${Fz} = ${m} × 9,81 = ${H.f(Fzv, 3)} N → 1 cm ≙ ${H.f(sch, 3)} N`, `${Fpar} = ${Lp.t} × ${H.f(sch, 3)} = ${H.f(Fp, 3)} N`, `${Fres} = <i>ma</i> = ${m} × ${a.t} = ${H.f(m * a.v, 3)} N`, `<i>F</i><sub>span</sub> − ${Fpar} − <i>F</i><sub>w</sub> = ${Fres} → <i>F</i><sub>span</sub> = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-fiets', titel: 'Fietser met constante snelheid de helling op', steun: ['b-helschaal'], gen(H) {
        const m = H.int(70, 95), sch = H.kies([10, 20, 25]), Lp = H.n(2.5, 6.0, 2), Fl = H.int(10, 25), Fr = H.int(8, 15); const Fp = Lp.v * sch, F = Fp + Fl + Fr;
        return { tekst: `Een wielrenner (met fiets ${m} kg) fietst met constante snelheid een helling op. In een tekening op schaal (1 cm ≙ ${sch} N) is de component van de zwaartekracht langs de helling ${Lp.t} cm lang. De luchtweerstandskracht is ${Fl} N en de rolweerstandskracht ${Fr} N.<br>Bereken de kracht waarmee de fietser trapt (de voortstuwende kracht).`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[Fl + Fr, 'Bergop moet de fietser ook de component van de zwaartekracht langs de helling overwinnen.'], [Fp, 'Tel de weerstandskrachten er nog bij op.'], [Fp - Fl - Fr, 'De weerstandskrachten werken tegen de beweging in: de trapkracht moet ze óók overwinnen.']],
          uitleg: H.uitw([`${Fpar} ≙ ${Lp.t} cm, 1 cm ≙ ${sch} N`, `<i>F</i><sub>w,l</sub> = ${Fl} N, <i>F</i><sub>w,r</sub> = ${Fr} N`], '<i>F</i><sub>trap</sub>', [`${Fpar} = ${Lp.t} × ${sch} = ${H.f(Fp, 3)} N`, `constante snelheid: <i>F</i><sub>trap</sub> = ${Fpar} + <i>F</i><sub>w,l</sub> + <i>F</i><sub>w,r</sub> = ${H.f(Fp, 3)} + ${Fl} + ${Fr} = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-blokf', titel: 'Blok op een helling: kleinste schuifwrijvingscoëfficiënt', steun: ['b-helschaal'], gen(H) {
        const Lz = H.n(4.0, 6.0, 2), Lp = H.n(Lz.v * 0.2, Lz.v * 0.55, 2); const Ll = Math.sqrt(Lz.v * Lz.v - Lp.v * Lp.v), Llt = H.f(Ll, 2), Llv = Number(Llt.replace(',', '.')), f = Lp.v / Llv;
        return { tekst: `Een blok ligt stil op een helling. In een tekening op schaal is de zwaartekracht ${Lz.t} cm lang. Na het ontbinden is ${Fpar} ${Lp.t} cm lang en ${Flood} ${Llt} cm lang. De schuifwrijvingskracht houdt het blok op zijn plaats. Voor de maximale schuifwrijvingskracht geldt <i>F</i><sub>w,s,max</sub> = <i>f</i>·${FN}.<br>Bereken hoe groot de schuifwrijvingscoëfficiënt <i>f</i> minimaal moet zijn.`, antw: f, dim: '-', sig: 2, marge: 0.03,
          valk: [[Lp.v / Lz.v, 'De normaalkracht is gelijk aan de loodrechte component, niet aan de hele zwaartekracht.'], [Llv / Lp.v, 'Je hebt de componenten omgewisseld.']],
          uitleg: H.uitw([`${Fpar} ≙ ${Lp.t} cm`, `${Flood} ≙ ${Llt} cm`], '<i>f</i> (minimaal)', [`stil: <i>F</i><sub>w,s</sub> = ${Fpar}; ${FN} = ${Flood}`, `<i>F</i><sub>w,s</sub> ≤ <i>f</i>·${FN} → <i>f</i> ≥ ${Fpar}/${Flood}`, `de krachtenschaal valt weg: <i>f</i> ≥ ${Lp.t} / ${Llt} = ${H.f(f, 3)}`]) }; } },
    { id: 'g-glijdt', titel: 'Glijdt de kist? Schuifwrijving op een helling', steun: ['b-helschaal'], gen(H) {
        const m = H.int(20, 60), Lz = H.n(4.0, 6.0, 2), Lp = H.n(Lz.v * 0.25, Lz.v * 0.55, 2), f = H.kies([0.60, 0.70, 0.80, 0.90]); const Ll = Math.sqrt(Lz.v ** 2 - Lp.v ** 2), Llt = H.f(Ll, 2), Llv = Number(Llt.replace(',', '.'));
        const sch = m * G / Lz.v, Fp = Lp.v * sch, Fn = Llv * sch, Fmax = f * Fn;
        return { tekst: `Een kist (${m} kg) staat op een helling. In een tekening op schaal is de zwaartekracht ${Lz.t} cm lang, ${Fpar} ${Lp.t} cm en ${Flood} ${Llt} cm. De schuifwrijvingscoëfficiënt is ${H.f(f, 2)}; voor de maximale schuifwrijvingskracht geldt <i>F</i><sub>w,s,max</sub> = <i>f</i>·${FN}.<br>Bereken de maximale schuifwrijvingskracht op de kist.`, antw: Fmax, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[f * m * G, 'Op een helling is de normaalkracht kleiner dan de zwaartekracht: gebruik de loodrechte component.'], [Fp, 'Dat is de component langs de helling.'], [f * Llv, 'Bepaal eerst de krachtenschaal met de zwaartekracht.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>f</i> = ${H.f(f, 2)}`, `${Fz} ≙ ${Lz.t} cm, ${Flood} ≙ ${Llt} cm`], '<i>F</i><sub>w,s,max</sub>', [`${Fz} = ${m} × 9,81 = ${H.f(m * G, 3)} N → 1 cm ≙ ${H.f(sch, 3)} N`, `${FN} = ${Flood} = ${Llt} × ${H.f(sch, 3)} = ${H.f(Fn, 3)} N`, `<i>F</i><sub>w,s,max</sub> = <i>f</i>·${FN} = ${H.f(f, 2)} × ${H.f(Fn, 3)} = ${H.f(Fmax, 3)} N`, `(${Fpar} = ${H.f(Fp, 3)} N: ${Fp > Fmax ? 'groter, dus de kist glijdt' : 'kleiner, dus de kist blijft staan'}.)`]) }; } },
    { id: 'g-loods', titel: 'Kist op een glijbaan: weerstand uit de constructie', steun: ['b-glijd'], gen(H) {
        const m = H.int(40, 90), sch = H.kies([50, 100]), Lp = H.n(2.5, 4.5, 2), a = H.n(0.5, 2.5, 2); const Fp = Lp.v * sch, Fres_ = m * a.v, Fw = Fp - Fres_;
        if (Fw < 0.15 * Fp) return this.gen(H);
        return { tekst: `Een kist (${m} kg) glijdt een helling af met een versnelling van ${a.t} m s⁻². In een tekening op schaal (1 cm ≙ ${sch} N) is de component van de zwaartekracht langs de helling ${Lp.t} cm lang.<br>Bereken de totale weerstandskracht op de kist.`, antw: Fw, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[Fp, 'Dat is de component van de zwaartekracht. Trek de resulterende kracht er nog van af.'], [Fres_, 'Dat is de resulterende kracht.'], [Fp + Fres_, 'De weerstand werkt tegen: <i>F</i><sub>res</sub> = <i>F</i><sub>z,∥</sub> − <i>F</i><sub>w</sub>.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>a</i> = ${a.t} m s⁻²`, `${Fpar} ≙ ${Lp.t} cm, 1 cm ≙ ${sch} N`], '<i>F</i><sub>w</sub>', [`${Fpar} = ${Lp.t} × ${sch} = ${H.f(Fp, 3)} N`, `${Fres} = <i>ma</i> = ${m} × ${a.t} = ${H.f(Fres_, 3)} N`, `${Fres} = ${Fpar} − <i>F</i><sub>w</sub> → <i>F</i><sub>w</sub> = ${H.f(Fp, 3)} − ${H.f(Fres_, 3)} = ${H.f(Fw, 3)} N`]) }; } }
  ]}
  ]
});
})();
