/* Individueel oefenen – VWO 4 · H1 Beweging · §1.4 Versnelling
   Bron: Polaris natuurkunde vwo 4, blz. 26–27 (opgaven 30–42, toetsvoorbereiding 3–4). Gebruikt window.V4H1 uit v4-h1-1.js.
   s = ½at² en v = √(2as) staan niet in de theorie: alleen in Rekenen – gevorderd, met de formule in de vraag (keuze Sjoerd, 9 dec 2026). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V4H1;
const G = 9.81;
const kmh = v => v / 3.6;

window.OEFENSETS['v4h1-4'] = {
  titel: '§1.4 Versnelling',
  boek: 'Polaris vwo 4, §1.4 (blz. 26–27)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Gemiddelde versnelling, vertraging, eenparig versnelde beweging, vrije val en valversnelling.',
    items: [
    { id: 't01', v: 'Wat is de formule voor de gemiddelde versnelling?', o: ['<i>a</i><sub>gem</sub> = Δ<i>v</i>/Δ<i>t</i>', '<i>a</i><sub>gem</sub> = Δ<i>x</i>/Δ<i>t</i>', '<i>a</i><sub>gem</sub> = Δ<i>v</i>·Δ<i>t</i>', '<i>a</i><sub>gem</sub> = <i>v</i>/<i>x</i>'], a: 0, fb: [null, 'Dat is de gemiddelde snelheid.'], uitleg: '<i>a</i><sub>gem</sub> = Δ<i>v</i>/Δ<i>t</i>: snelheidsverandering per seconde.' },
    { id: 't02', v: 'Wat is de eenheid van versnelling?', o: ['m s⁻²', 'm s⁻¹', 'm s', 's m⁻²'], a: 0, uitleg: 'Δ<i>v</i> in m s⁻¹ gedeeld door Δ<i>t</i> in s geeft m s⁻²: ‘meter per seconde per seconde’.' },
    { id: 't03', v: 'Een auto versnelt in 5 s vanuit stilstand naar 20 m s⁻¹. Hoe groot is de gemiddelde versnelling?', o: ['4 m s⁻²', '100 m s⁻²', '20 m s⁻²', '0,25 m s⁻²'], a: 0, uitleg: '<i>a</i> = 20/5 = 4 m s⁻²: elke seconde 4 m s⁻¹ erbij.' },
    { id: 't04', v: 'Hoe bereken je de snelheidsverandering Δ<i>v</i>?', o: ['Δ<i>v</i> = <i>v</i><sub>eind</sub> − <i>v</i><sub>begin</sub>', 'Δ<i>v</i> = <i>v</i><sub>begin</sub> − <i>v</i><sub>eind</sub>', 'Δ<i>v</i> = <i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>', 'Δ<i>v</i> = <i>v</i><sub>eind</sub>/<i>v</i><sub>begin</sub>'], a: 0, uitleg: 'Eindsnelheid min beginsnelheid.' },
    { id: 't05', v: 'Wat geldt voor Δ<i>v</i> en <i>a</i> als de snelheid afneemt?', o: ['Allebei negatief', 'Allebei positief', 'Δ<i>v</i> negatief, <i>a</i> positief', 'Δ<i>v</i> positief, <i>a</i> negatief'], a: 0, uitleg: 'Neemt de snelheid af, dan is Δ<i>v</i> negatief en de versnelling dus ook.' },
    { id: 't06', v: 'Wat is een vertraging?', o: ['Een negatieve versnelling', 'Een negatieve snelheid', 'Een kleine snelheid', 'Een versnelling van 0'], a: 0, fb: [null, 'Een negatieve snelheid betekent naar achteren bewegen.'], uitleg: 'Vertraging = negatieve versnelling: de snelheid neemt af.' },
    { id: 't07', v: 'Wat geldt voor de versnelling bij een eenparig versnelde beweging?', o: ['Die is constant en gelijk aan de gemiddelde versnelling', 'Die neemt gelijkmatig toe, net als de snelheid', 'Die is 0', 'Die is op elk tijdstip gelijk aan de snelheid'], a: 0, uitleg: 'Eenparig versneld: <i>a</i> is constant, dus <i>a</i> = <i>a</i><sub>gem</sub> = Δ<i>v</i>/Δ<i>t</i>.' },
    { id: 't08', v: 'Wat is een vrije val?', o: ['Een val waarbij je de luchtweerstand verwaarloost, zodat het voorwerp eenparig versnelt', 'Elke val van grote hoogte, waarbij de luchtweerstand het voorwerp langzaam afremt', 'Een val met een constante snelheid, doordat de krachten elkaar opheffen', 'Een val zonder zwaartekracht'], a: 0, uitleg: 'Zonder luchtweerstand versnelt een vallend voorwerp eenparig: een vrije val.' },
    { id: 't09', v: 'Hoe groot is de valversnelling op aarde?', o: ['9,81 m s⁻²', '9,81 m s⁻¹', '1,62 m s⁻²', '3,6 m s⁻²'], a: 0, fb: [null, 'Let op de eenheid.', 'Dat is ongeveer de valversnelling op de maan.'], uitleg: 'Bij een vrije val op aarde is <i>a</i> gemiddeld 9,81 m s⁻².' },
    { id: 't10', v: 'Welk symbool heeft de valversnelling?', o: ['<i>g</i>', '<i>a</i><sub>v</sub>', '<i>v</i>', '<i>G</i>'], a: 0, uitleg: 'De valversnelling heeft een eigen symbool: <i>g</i>.' },
    { id: 't11', v: 'Waar vind je de valversnelling op andere hemellichamen?', o: ['In een tabellenboek (BiNaS)', 'Die is overal 9,81 m s⁻²', 'Die kun je niet weten', 'Alleen in het boek bij voorbeeld 5'], a: 0, uitleg: 'Op andere hemellichamen heeft <i>g</i> een andere waarde; die staat in een tabellenboek.' },
    { id: 't12', v: 'Hoeveel neemt de snelheid van een vrij vallende steen op aarde elke seconde toe?', o: ['9,81 m s⁻¹', '9,81 m', '4,9 m s⁻¹', 'Dat hangt van de massa af'], a: 0, fb: [null, null, null, 'Bij een vrije val vallen alle voorwerpen even snel.'], uitleg: '<i>g</i> = 9,81 m s⁻²: elke seconde 9,81 m s⁻¹ erbij.' },
    { id: 't13', v: 'Op de maan liet astronaut David Scott een hamer en een veer tegelijk vallen. Wat gebeurde er?', o: ['Ze raakten tegelijk de grond', 'De hamer was eerder beneden', 'De veer bleef zweven', 'De veer was eerder beneden'], a: 0, uitleg: 'Op de maan is geen lucht, dus geen luchtweerstand: allebei een vrije val met dezelfde <i>g</i> (voorbeeld 5).' },
    { id: 't14', v: 'Hoe bereken je de eindsnelheid als je de beginsnelheid, de versnelling en de tijd weet?', o: ['<i>v</i><sub>eind</sub> = <i>v</i><sub>begin</sub> + <i>a</i>·Δ<i>t</i>', '<i>v</i><sub>eind</sub> = <i>a</i>/Δ<i>t</i>', '<i>v</i><sub>eind</sub> = <i>v</i><sub>begin</sub> − <i>a</i>/Δ<i>t</i>', '<i>v</i><sub>eind</sub> = ½<i>a</i>·Δ<i>t</i>'], a: 0, uitleg: '<i>a</i> = Δ<i>v</i>/Δ<i>t</i> → Δ<i>v</i> = <i>a</i>·Δ<i>t</i>, en <i>v</i><sub>eind</sub> = <i>v</i><sub>begin</sub> + Δ<i>v</i>.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Rekenen met a = Δv/Δt: versnelling, vertraging, eindsnelheid, tijdsduur en vrije val.',
    templates: [
    { id: 'b-a', titel: 'Gemiddelde versnelling berekenen', gen(H) {
        if (Math.random() < 0.5) { const vb = H.int(0, 8), ve = vb + H.int(3, 20), t = H.n(2.0, 9.0, 2); const a = (ve - vb) / t.v;
          return { tekst: `Een skateboarder versnelt van ${vb} m s⁻¹ naar ${ve} m s⁻¹ in ${t.t} s.<br>Bereken de gemiddelde versnelling.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²', valk: [[ve / t.v, 'Gebruik Δ<i>v</i> = <i>v</i><sub>eind</sub> − <i>v</i><sub>begin</sub>, niet alleen de eindsnelheid.']],
            uitleg: H.uitw([`<i>v</i><sub>begin</sub> = ${vb} m s⁻¹, <i>v</i><sub>eind</sub> = ${ve} m s⁻¹`, `Δ<i>t</i> = ${t.t} s`], '<i>a</i><sub>gem</sub>', [`Δ<i>v</i> = ${ve} − ${vb} = ${ve - vb} m s⁻¹`, `<i>a</i><sub>gem</sub> = Δ<i>v</i>/Δ<i>t</i> = ${ve - vb} / ${t.t} = ${H.f(a, 3)} m s⁻²`]) }; }
        const vb = H.kies([0, 30, 50, 60, 80]), ve = vb + H.kies([20, 25, 30, 40, 50]), t = H.n(3.0, 12, 2); const a = kmh(ve - vb) / t.v;
        return { tekst: `Een auto versnelt van ${vb} km h⁻¹ naar ${ve} km h⁻¹ in ${t.t} s.<br>Bereken de gemiddelde versnelling.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²', valk: [[(ve - vb) / t.v, 'Reken eerst km h⁻¹ om naar m s⁻¹ (delen door 3,6).']],
          uitleg: H.uitw([`Δ<i>v</i> = ${ve} − ${vb} = ${ve - vb} km h⁻¹ = ${H.f(kmh(ve - vb), 3)} m s⁻¹`, `Δ<i>t</i> = ${t.t} s`], '<i>a</i><sub>gem</sub>', [`<i>a</i><sub>gem</sub> = Δ<i>v</i>/Δ<i>t</i> = ${H.f(kmh(ve - vb), 3)} / ${t.t} = ${H.f(a, 3)} m s⁻²`]) }; } },
    { id: 'b-rem', titel: 'Versnelling bij remmen (negatief)', gen(H) {
        const vb = H.kies([36, 54, 72, 90, 108]), ve = H.kies([0, 0, 18]), t = H.n(2.0, 8.0, 2); const a = kmh(ve - vb) / t.v;
        return { tekst: `Een auto remt eenparig af van ${vb} km h⁻¹ tot ${ve} km h⁻¹ in ${t.t} s.<br>Bereken de versnelling. Let op het teken.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
          valk: [[-a, 'De snelheid neemt af: Δ<i>v</i> en dus <i>a</i> zijn negatief.'], [(ve - vb) / t.v, 'Reken eerst km h⁻¹ om naar m s⁻¹.']],
          uitleg: H.uitw([`<i>v</i><sub>begin</sub> = ${vb} km h⁻¹ = ${H.f(kmh(vb), 3)} m s⁻¹; <i>v</i><sub>eind</sub> = ${ve} km h⁻¹ = ${H.f(kmh(ve), 3)} m s⁻¹`, `Δ<i>t</i> = ${t.t} s`], '<i>a</i>', [`Δ<i>v</i> = ${H.f(kmh(ve), 3)} − ${H.f(kmh(vb), 3)} = ${H.f(kmh(ve - vb), 3)} m s⁻¹`, `<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${H.f(kmh(ve - vb), 3)} / ${t.t} = ${H.f(a, 3)} m s⁻²`]) }; } },
    { id: 'b-val-v', titel: 'Snelheid na een vrije val', gen(H) {
        const t = H.n(0.30, 3.0, 2); const v = G * t.v;
        return { tekst: `Een knikker valt vanuit stilstand van een tafel. Verwaarloos de luchtweerstand.<br>Bereken de snelheid van de knikker na ${t.t} s.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', valk: [[G / t.v, 'Δ<i>v</i> = <i>a</i>·Δ<i>t</i>: vermenigvuldigen, niet delen.']],
          uitleg: H.uitw(['<i>v</i><sub>begin</sub> = 0 m s⁻¹', `Δ<i>t</i> = ${t.t} s`, '<i>a</i> = <i>g</i> = 9,81 m s⁻²'], '<i>v</i><sub>eind</sub>', [`<i>a</i> = Δ<i>v</i>/Δ<i>t</i> → Δ<i>v</i> = <i>a</i>·Δ<i>t</i> = 9,81 × ${t.t} = ${H.f(v, 3)} m s⁻¹`, `<i>v</i><sub>eind</sub> = 0 + ${H.f(v, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'b-dt', titel: 'Hoe lang duurt het versnellen?', gen(H) {
        const vb = H.kies([50, 60, 65, 70, 80]), ve = vb + H.kies([30, 40, 50, 55]), a = H.n(1.2, 3.5, 2); const dt = kmh(ve - vb) / a.v;
        return { tekst: `Een auto voegt in op de snelweg en versnelt eenparig van ${vb} km h⁻¹ naar ${ve} km h⁻¹ met een versnelling van ${a.t} m s⁻².<br>Bereken hoe lang het versnellen duurt.`, antw: dt, dim: 't', sig: 2, eenheid: 's', valk: [[(ve - vb) / a.v, 'Reken eerst km h⁻¹ om naar m s⁻¹.'], [kmh(ve - vb) * a.v, 'Δ<i>t</i> = Δ<i>v</i>/<i>a</i>: delen, niet vermenigvuldigen.']],
          uitleg: H.uitw([`Δ<i>v</i> = ${ve} − ${vb} = ${ve - vb} km h⁻¹ = ${H.f(kmh(ve - vb), 3)} m s⁻¹`, `<i>a</i> = ${a.t} m s⁻²`], 'Δ<i>t</i>', [`<i>a</i> = Δ<i>v</i>/Δ<i>t</i> → Δ<i>t</i> = Δ<i>v</i>/<i>a</i> = ${H.f(kmh(ve - vb), 3)} / ${a.t} = ${H.f(dt, 3)} s`]) }; } },
    { id: 'b-g', titel: 'Versnelling uitgedrukt in g', gen(H) {
        const v = H.kies([100, 150, 180, 205, 240]), t = H.n(2.0, 6.0, 2); const a = kmh(v) / t.v, n = a / G;
        return { tekst: `Een achtbaan schiet in ${t.t} s vanuit stilstand naar ${v} km h⁻¹.<br>Bereken de gemiddelde versnelling, uitgedrukt in <i>g</i> (hoeveel keer de valversnelling).`, antw: n, dim: '-', sig: 2,
          valk: [[a, 'Dat is de versnelling in m s⁻². Deel nog door 9,81.']],
          uitleg: H.uitw([`Δ<i>v</i> = ${v} km h⁻¹ = ${H.f(kmh(v), 3)} m s⁻¹`, `Δ<i>t</i> = ${t.t} s`, '<i>g</i> = 9,81 m s⁻²'], '<i>a</i> in <i>g</i>', [`<i>a</i> = ${H.f(kmh(v), 3)} / ${t.t} = ${H.f(a, 3)} m s⁻²`, `${H.f(a, 3)} / 9,81 = ${H.f(n, 3)} <i>g</i>`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Versnelling en vertraging, teken van de versnelling, vrije val en luchtweerstand.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een bal wordt recht omhoog gegooid. Omhoog noemen we positief.<br><b>Welk teken heeft de versnelling terwijl de bal omhoog gaat?</b>', o1: ['Negatief', 'Positief', 'Nul'], a1: 0,
      o2: ['De snelheid (omhoog) neemt af, dus Δ<i>v</i> is negatief', 'De bal beweegt omhoog, dus alles is positief', 'De bal versnelt pas als hij valt'], a2: 0, uitleg: 'De snelheid neemt af: Δ<i>v</i> &lt; 0, dus <i>a</i> &lt; 0 (de valversnelling wijst omlaag).' },
    { id: 'u02', type: 'twee', v: 'Een auto rijdt achteruit (negatieve snelheid) en de bestuurder trapt de rem in.<br><b>Welk teken heeft de versnelling?</b>', o1: ['Positief', 'Negatief', 'Nul'], a1: 0,
      o2: ['De snelheid gaat van bijvoorbeeld −3 naar 0 m s⁻¹: Δ<i>v</i> is positief', 'Remmen betekent altijd een negatieve versnelling, welke kant je ook op rijdt', 'Achteruit is altijd negatief, dus ook de versnelling'], a2: 0,
      fb2: [null, 'Dat geldt alleen als de beweging positief (naar voren) is.'], uitleg: 'Δ<i>v</i> = 0 − (−3) = +3 m s⁻¹, dus <i>a</i> is positief. Het teken van <i>a</i> volgt uit Δ<i>v</i>.' },
    { id: 'u03', type: 'twee', v: 'Een leerling laat een hamer vallen van 1,0 m en van 2,0 m hoogte.<br><b>Is de snelheid bij de grond na 2,0 m twee keer zo groot als na 1,0 m?</b>', o1: ['Nee, kleiner dan twee keer', 'Ja', 'Nee, meer dan twee keer'], a1: 0,
      o2: ['Over de tweede meter valt de hamer al snel, dus korter; de snelheid neemt dan minder toe', 'De hamer valt twee keer zo ver en is dus twee keer zo snel: <i>v</i> is evenredig met <i>h</i>', 'Hoe verder de hamer valt, hoe groter de versnelling, dus de snelheid neemt extra toe'], a2: 0, uitleg: 'De tweede helft duurt korter, dus Δ<i>v</i> = <i>g</i>·Δ<i>t</i> is daar kleiner. Met <i>v</i> = √(2<i>gh</i>) vind je √2 ≈ 1,4 keer zo groot (opgave 41).' },
    { id: 'u04', type: 'twee', v: 'Een astronaut op Mars meet de valversnelling met een vallend steentje. De dampkring van Mars is dun.<br><b>Is het een vrije val?</b>', o1: ['Bijna, maar niet helemaal', 'Ja, het is precies een vrije val', 'Nee, helemaal niet'], a1: 0,
      o2: ['Er is wat luchtweerstand door de dunne dampkring', 'Op Mars is geen zwaartekracht die het steentje versnelt', 'Een vrije val kan alleen op aarde'], a2: 0, uitleg: 'Bij een vrije val verwaarloos je de luchtweerstand. Op Mars is die klein, maar niet nul (opgave 35b).' },
    { id: 'u05', type: 'twee', v: 'Een zware en een lichte knikker vallen tegelijk van dezelfde hoogte. De luchtweerstand mag je verwaarlozen.<br><b>Welke is het eerst beneden?</b>', o1: ['Ze komen tegelijk aan', 'De zware', 'De lichte'], a1: 0,
      o2: ['Bij een vrije val hebben alle voorwerpen dezelfde versnelling <i>g</i>', 'Zware voorwerpen worden harder aangetrokken en zijn dus sneller', 'Lichte voorwerpen hebben minder last van de zwaartekracht'], a2: 0, uitleg: 'Zonder luchtweerstand versnelt alles met 9,81 m s⁻² (vergelijk de hamer en de veer op de maan).' },
    { id: 'u06', type: 'twee', v: 'Een treintje in een pretpark rijdt op een helling ‘recht naar beneden’. De wrijving mag je verwaarlozen.<br><b>Hoe groot is de versnelling?</b>', o1: ['9,81 m s⁻² (1 <i>g</i>)', 'Groter dan 9,81 m s⁻²', '0 m s⁻²'], a1: 0,
      o2: ['Het treintje maakt dan een vrije val', 'Het treintje is zwaar en versnelt dus harder', 'De rails houden het treintje tegen'], a2: 0, uitleg: 'Recht naar beneden zonder wrijving: een vrije val, <i>a</i> = <i>g</i> (opgave 42b).' },
    { id: 'u07', type: 'twee', v: 'Een sprintauto versnelt in 26 s van 0 naar 70 km h⁻¹, maar staat de eerste 20 s bijna stil.<br><b>Is de echte versnelling tussen 20 s en 26 s groter dan de gemiddelde versnelling over 26 s?</b>', o1: ['Ja, veel groter', 'Nee, gelijk', 'Nee, kleiner'], a1: 0,
      o2: ['Dezelfde Δ<i>v</i> wordt in veel kortere tijd bereikt', 'De gemiddelde versnelling is altijd de grootste', 'De versnelling hangt niet van de tijd af'], a2: 0, uitleg: 'De gemiddelde versnelling ‘verdunt’ de snelle toename over de hele tijd (opgave 39d).' },
    { id: 'u08', type: 'twee', v: 'De snelheid van een fietser neemt elke seconde met 0,5 m s⁻¹ toe.<br><b>Wat weet je van de versnelling?</b>', o1: ['Die is constant: 0,5 m s⁻²', 'Die neemt elke seconde toe', 'Die is 0,5 m s⁻¹'], a1: 0,
      o2: ['Elke seconde dezelfde Δ<i>v</i> = eenparig versneld', 'De snelheid wordt groter, dus de versnelling ook', 'Versnelling heeft dezelfde eenheid als snelheid'], a2: 0, uitleg: 'Eenparig versneld: <i>a</i> = Δ<i>v</i>/Δ<i>t</i> = 0,5 m s⁻² is constant.' },
    { id: 'u09', type: 'twee', v: 'Een parachutist springt uit een vliegtuig. Na een tijdje valt hij met een constante snelheid.<br><b>Is dat laatste deel een vrije val?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Bij een vrije val neemt de snelheid steeds toe; hier remt de luchtweerstand hem af', 'Hij valt zonder dat er iets aan hem trekt of duwt, dus het is een vrije val', 'Bij een vrije val is de snelheid constant, en dat is hier precies het geval'], a2: 0, uitleg: 'Vrije val = versnellen met <i>g</i> zonder luchtweerstand. Constante snelheid betekent <i>a</i> = 0.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Versnelling combineren met v_gem = (v_begin + v_eind)/2 en s = v_gem·t: valversnelling, kogel, remmen, vrije val.',
    templates: [
    { id: 'g-maan', titel: 'Valversnelling bepalen uit hoogte en valtijd', steun: ['b-a'], gen(H) {
        const plek = H.kies([['de maan', 1.62], ['Mars', 3.71], ['de aarde', 9.81]]), h = H.n(1.0, 2.5, 2); const t = Math.sqrt(2 * h.v / plek[1]), tr = H.n(t, t, 3); const vg = h.v / tr.v, ve = 2 * vg, g = ve / tr.v;
        return { tekst: `Op ${plek[0]} laat een astronaut een hamer vallen van ${h.t} m hoogte. Na ${tr.t} s raakt de hamer de grond. Verwaarloos de luchtweerstand.<br>Bereken de valversnelling.`, antw: g, dim: 'a', sig: 2, eenheid: 'm s⁻²',
          valk: [[vg / tr.v, 'Je hebt <i>v</i><sub>gem</sub> als eindsnelheid gebruikt. Bij een val vanuit stilstand is <i>v</i><sub>eind</sub> = 2·<i>v</i><sub>gem</sub>.'], [h.v / tr.v, 'Dat is de gemiddelde snelheid, geen versnelling.']],
          uitleg: H.uitw(['<i>v</i><sub>begin</sub> = 0 m s⁻¹', `Δ<i>x</i> = ${h.t} m`, `Δ<i>t</i> = ${tr.t} s`], '<i>g</i>', [`<i>v</i><sub>gem</sub> = Δ<i>x</i>/Δ<i>t</i> = ${h.t} / ${tr.t} = ${H.f(vg, 3)} m s⁻¹`, `<i>v</i><sub>gem</sub> = (0 + <i>v</i><sub>eind</sub>)/2 → <i>v</i><sub>eind</sub> = 2 × ${H.f(vg, 3)} = ${H.f(ve, 3)} m s⁻¹`, `<i>g</i> = Δ<i>v</i>/Δ<i>t</i> = ${H.f(ve, 3)} / ${tr.t} = ${H.f(g, 3)} m s⁻²`]) }; } },
    { id: 'g-kogel', titel: 'Versnelling van een kogel in de loop', steun: ['b-a'], gen(H) {
        const L = H.n(0.50, 1.2, 2), v = H.kies([300, 400, 520, 600, 800]); const vg = v / 2, t = L.v / vg, a = v / t;
        return { tekst: `Een kogel wordt in een ${H.f(L.v * 100, 2)} cm lange loop eenparig versneld van 0 tot ${v} m s⁻¹.<br>Bereken de versnelling van de kogel.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
          valk: [[v / (L.v / v), 'Gebruik voor de tijd de gemiddelde snelheid, niet de eindsnelheid.']],
          uitleg: H.uitw([`<i>s</i> = ${H.f(L.v * 100, 2)} cm = ${L.t} m`, `<i>v</i><sub>begin</sub> = 0, <i>v</i><sub>eind</sub> = ${v} m s⁻¹`], '<i>a</i>', [`<i>v</i><sub>gem</sub> = (0 + ${v})/2 = ${vg} m s⁻¹`, `<i>t</i> = <i>s</i>/<i>v</i><sub>gem</sub> = ${L.t} / ${vg} = ${H.f(t, 3)} s`, `<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${v} / ${H.f(t, 3)} = ${H.f(a, 3)} m s⁻²`]) }; } },
    { id: 'g-optrekken', titel: 'Hoe lang versnelt een fietser over een bekende afstand?', steun: ['b-a'], gen(H) {
        const v = H.kies([36, 38, 40, 41, 43, 45]), s = H.int(60, 110); const vg = kmh(v) / 2, t = s / vg;
        const wat = H.kies(['t', 'a']);
        if (wat === 't') return { tekst: `Een wielrenner versnelt eenparig vanuit stilstand tot zijn topsnelheid van ${v} km h⁻¹. Die bereikt hij na ${s} m.<br>Bereken hoe lang hij versnelt.`, antw: t, dim: 't', sig: 2, eenheid: 's',
          valk: [[s / kmh(v), 'Gebruik de gemiddelde snelheid: (0 + <i>v</i><sub>eind</sub>)/2.'], [s / (v / 2), 'Reken km h⁻¹ om naar m s⁻¹.']],
          uitleg: H.uitw([`<i>v</i><sub>eind</sub> = ${v} km h⁻¹ = ${H.f(kmh(v), 3)} m s⁻¹`, `<i>s</i> = ${s} m`], '<i>t</i>', [`<i>v</i><sub>gem</sub> = ½<i>v</i><sub>eind</sub> = ${H.f(vg, 3)} m s⁻¹`, `<i>t</i> = <i>s</i>/<i>v</i><sub>gem</sub> = ${s} / ${H.f(vg, 3)} = ${H.f(t, 3)} s`]) };
        const a = kmh(v) / t;
        return { tekst: `Een wielrenner versnelt eenparig vanuit stilstand tot zijn topsnelheid van ${v} km h⁻¹. Die bereikt hij na ${s} m.<br>Bereken zijn versnelling.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
          uitleg: H.uitw([`<i>v</i><sub>eind</sub> = ${v} km h⁻¹ = ${H.f(kmh(v), 3)} m s⁻¹`, `<i>s</i> = ${s} m`], '<i>a</i>', [`<i>v</i><sub>gem</sub> = ½<i>v</i><sub>eind</sub> = ${H.f(vg, 3)} m s⁻¹`, `<i>t</i> = <i>s</i>/<i>v</i><sub>gem</sub> = ${s} / ${H.f(vg, 3)} = ${H.f(t, 3)} s`, `<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${H.f(kmh(v), 3)} / ${H.f(t, 3)} = ${H.f(a, 3)} m s⁻²`]) }; } },
    { id: 'g-val-s', titel: 'Hoe ver valt een knikker?', steun: ['b-val-v'], gen(H) {
        const t = H.n(0.30, 1.5, 2); const v = G * t.v, s = v / 2 * t.v;
        return { tekst: `Een knikker valt vanuit stilstand. Verwaarloos de luchtweerstand.<br>Bereken hoeveel meter de knikker in ${t.t} s valt.`, antw: s, dim: 'L', sig: 2, eenheid: 'm',
          valk: [[v * t.v, 'Je hebt de eindsnelheid gebruikt. Gebruik de gemiddelde snelheid.'], [G * t.v * t.v, 'Gebruik <i>v</i><sub>gem</sub> = ½<i>v</i><sub>eind</sub>.']],
          uitleg: H.uitw(['<i>v</i><sub>begin</sub> = 0', `Δ<i>t</i> = ${t.t} s`, '<i>g</i> = 9,81 m s⁻²'], '<i>s</i>', [`<i>v</i><sub>eind</sub> = <i>g</i>·Δ<i>t</i> = 9,81 × ${t.t} = ${H.f(v, 3)} m s⁻¹`, `<i>v</i><sub>gem</sub> = (0 + ${H.f(v, 3)})/2 = ${H.f(v / 2, 3)} m s⁻¹`, `<i>s</i> = <i>v</i><sub>gem</sub>·Δ<i>t</i> = ${H.f(v / 2, 3)} × ${t.t} = ${H.f(s, 3)} m`]) }; } },
    { id: 'g-tussen', titel: 'Vrije val: afstand tussen twee tijdstippen', steun: ['b-val-v'], gen(H) {
        const t1 = H.n(1.0, 2.5, 3), t2 = H.n(t1.v + 0.8, t1.v + 2.5, 3); const s = x => G * x * x / 2, d = s(t2.v) - s(t1.v);
        return { tekst: `Een steen valt vanuit stilstand van een hoge klif. Verwaarloos de luchtweerstand.<br>Bereken de afstand die de steen aflegt tussen <i>t</i> = ${t1.t} s en <i>t</i> = ${t2.t} s.`, antw: d, dim: 'L', sig: 3, eenheid: 'm',
          valk: [[s(t2.v), 'Dat is de afstand vanaf het begin. Trek de afstand tot <i>t</i>₁ eraf.']],
          uitleg: H.uitw(['<i>v</i><sub>begin</sub> = 0, <i>g</i> = 9,81 m s⁻²', `<i>t</i>₁ = ${t1.t} s, <i>t</i>₂ = ${t2.t} s`], 'Δ<i>x</i> tussen <i>t</i>₁ en <i>t</i>₂', [`Tot <i>t</i>₁: <i>v</i> = 9,81 × ${t1.t} = ${H.f(G * t1.v, 4)} m s⁻¹, <i>v</i><sub>gem</sub> = ${H.f(G * t1.v / 2, 4)} m s⁻¹, <i>s</i>₁ = ${H.f(G * t1.v / 2, 4)} × ${t1.t} = ${H.f(s(t1.v), 4)} m`, `Tot <i>t</i>₂: <i>v</i> = 9,81 × ${t2.t} = ${H.f(G * t2.v, 4)} m s⁻¹, <i>v</i><sub>gem</sub> = ${H.f(G * t2.v / 2, 4)} m s⁻¹, <i>s</i>₂ = ${H.f(G * t2.v / 2, 4)} × ${t2.t} = ${H.f(s(t2.v), 4)} m`, `Δ<i>x</i> = ${H.f(s(t2.v), 4)} − ${H.f(s(t1.v), 4)} = ${H.f(d, 4)} m`]) }; } },
    { id: 'g-half', titel: 'Valtijd met s = ½at² (formule gegeven)', steun: ['b-val-v'], gen(H) {
        const h = H.int(20, 60); const t = Math.sqrt(2 * h / G);
        return { tekst: `Een treintje in een pretpark valt ${h} m ‘recht naar beneden’ (vrije val, beginsnelheid 0).<br>Bereken hoe lang de val duurt. Gebruik <i>s</i> = ½<i>a</i><i>t</i>².`, antw: t, dim: 't', sig: 2, eenheid: 's',
          valk: [[2 * h / G, 'Vergeet de wortel niet: <i>t</i> = √(2<i>s</i>/<i>a</i>).'], [Math.sqrt(h / G), 'Let op de factor ½: <i>t</i> = √(2<i>s</i>/<i>a</i>).']],
          uitleg: H.uitw([`<i>s</i> = ${h} m`, '<i>a</i> = <i>g</i> = 9,81 m s⁻²'], '<i>t</i>', ['<i>s</i> = ½<i>a</i><i>t</i>² → <i>t</i> = √(2<i>s</i>/<i>a</i>)', `<i>t</i> = √(2 × ${h} / 9,81) = ${H.f(t, 3)} s`]) }; } },
    { id: 'g-remweg', titel: 'Maximale remtijd en remweg', steun: ['b-dt'], gen(H) {
        const vb = H.n(12, 18, 3), ve = H.kies([0.3, 0.5, 1.0]), a = H.kies([4.0, 5.0, 6.0]); const dt = (vb.v - ve) / a, s = (vb.v + ve) / 2 * dt;
        const wat = H.kies(['t', 's']);
        const tekst = `Een treintje in een achtbaan komt met ${vb.t} m s⁻¹ aan bij de remsectie en moet afremmen tot ${H.f(ve, 1)} m s⁻¹. De vertraging mag niet groter zijn dan ${H.f(a, 2)} m s⁻².<br>`;
        const ber = [`Δ<i>v</i> = ${H.f(ve, 1)} − ${vb.t} = ${H.f(ve - vb.v, 3)} m s⁻¹, <i>a</i> = −${H.f(a, 2)} m s⁻²`, `Δ<i>t</i> = Δ<i>v</i>/<i>a</i> = ${H.f(ve - vb.v, 3)} / −${H.f(a, 2)} = ${H.f(dt, 3)} s`];
        if (wat === 't') return { tekst: tekst + 'Bereken hoe lang het remmen minimaal duurt.', antw: dt, dim: 't', sig: 2, eenheid: 's', uitleg: H.uitw([`<i>v</i><sub>begin</sub> = ${vb.t} m s⁻¹, <i>v</i><sub>eind</sub> = ${H.f(ve, 1)} m s⁻¹`, `vertraging ${H.f(a, 2)} m s⁻²`], 'Δ<i>t</i>', ber) };
        return { tekst: tekst + 'Bereken hoe lang de remsectie minimaal moet zijn.', antw: s, dim: 'L', sig: 2, eenheid: 'm', valk: [[vb.v * dt, 'Gebruik de gemiddelde snelheid tijdens het remmen.']],
          uitleg: H.uitw([`<i>v</i><sub>begin</sub> = ${vb.t} m s⁻¹, <i>v</i><sub>eind</sub> = ${H.f(ve, 1)} m s⁻¹`, `vertraging ${H.f(a, 2)} m s⁻²`], '<i>s</i>', [...ber, `<i>v</i><sub>gem</sub> = (${vb.t} + ${H.f(ve, 1)})/2 = ${H.f((vb.v + ve) / 2, 3)} m s⁻¹`, `<i>s</i> = <i>v</i><sub>gem</sub>·Δ<i>t</i> = ${H.f((vb.v + ve) / 2, 3)} × ${H.f(dt, 3)} = ${H.f(s, 3)} m`]) }; } },
    { id: 'g-motor', titel: 'Remmende motorrijder: raaklijn en versnelling', steun: ['b-rem'], gen(H) {
        const v0 = H.kies([20, 24, 25, 30]), T = H.kies([4.0, 5.0, 6.0]); const a = v0 / T; const f = t => t < T ? v0 * t - a * t * t / 2 : v0 * T / 2; const ymax = Math.ceil(v0 * T / 2 / 10) * 10 + 10;
        const r = V.raak(f, 0, { x: [0, 8], y: [0, ymax] });
        const fig = V.diagram({ x: { max: 8, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: ymax, stap: 5, elke: 2, lab: 'x (m)' }, lijnen: [V.kromme(f, 0, 8, 160)], raak: r.seg });
        return { tekst: `Een motorrijder remt eenparig af tot stilstand. Het diagram geeft zijn plaats vanaf het moment van remmen; de raaklijn op <i>t</i> = 0 s is getekend.<br>Bepaal de versnelling tijdens het remmen. Let op het teken.`, fig, antw: -a, dim: 'a', sig: 2, eenheid: 'm s⁻²', marge: 0.08,
          valk: [[a, 'De snelheid neemt af: de versnelling is negatief.']],
          uitleg: H.uitw(['(<i>x</i>,<i>t</i>)-diagram met raaklijn op <i>t</i> = 0 s'], '<i>a</i>', [`Beginsnelheid uit de raaklijn: <i>v</i> = (Δ<i>x</i>/Δ<i>t</i>)<sub>raaklijn</sub> = ${H.f(r.seg[1][1], 3)} / ${H.f(r.seg[1][0], 3)} = ${H.f(v0, 2)} m s⁻¹`, `De grafiek wordt horizontaal (stilstand) op <i>t</i> = ${H.f(T, 2)} s`, `<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = (0 − ${v0}) / ${H.f(T, 2)} = ${H.f(-a, 3)} m s⁻²`, '<span class="let">Aflezen: je antwoord mag 8% afwijken.</span>']) }; } },
    /* VWO-EXTRA: lastiger dan havo (14 dec 2026); h4h1/bouw/bouw.py laat dit weg */
    { id: 'g-laatste', titel: 'Hoe lang duurt het laatste stuk van een val? (s = ½at² gegeven)', steun: ['b-val-v'], gen(H) {
        const h = H.int(20, 80), d = H.int(Math.round(h / 4), Math.round(h / 2)); const tt = Math.sqrt(2 * h / G), tb = Math.sqrt(2 * (h - d) / G), dt = tt - tb;
        return { tekst: `Een steen valt vanuit stilstand van een ${h} m hoge rots. Verwaarloos de luchtweerstand.<br>Bereken hoe lang de steen doet over de laatste ${d} m. Gebruik <i>s</i> = ½<i>a</i><i>t</i>².`, antw: dt, dim: 't', sig: 2, eenheid: 's',
          valk: [[Math.sqrt(2 * d / G), 'Zo reken je alsof de steen de laatste meters vanuit stilstand valt. Hij heeft dan al snelheid.'], [tt, 'Dat is de hele valtijd. Trek de tijd voor de eerste meters eraf.']],
          uitleg: H.uitw([`<i>h</i> = ${h} m, laatste ${d} m`, '<i>a</i> = <i>g</i> = 9,81 m s⁻²', '<i>s</i> = ½<i>a</i><i>t</i>² → <i>t</i> = √(2<i>s</i>/<i>a</i>)'], 'Δ<i>t</i> over de laatste meters', [`Hele val: <i>t</i> = √(2 × ${h} / 9,81) = ${H.f(tt, 3)} s`, `Eerste ${h - d} m: <i>t</i> = √(2 × ${h - d} / 9,81) = ${H.f(tb, 3)} s`, `Laatste ${d} m: Δ<i>t</i> = ${H.f(tt, 3)} − ${H.f(tb, 3)} = ${H.f(dt, 3)} s`]) }; } },
    { id: 'g-balkon', titel: 'Bal omhoog gegooid vanaf een balkon: hoe lang tot de grond?', steun: ['b-val-v'], gen(H) {
        const v0 = H.n(6.0, 14, 2), h0 = H.n(4.0, 12, 2); const tOp = v0.v / G, hTop = h0.v + v0.v / 2 * tOp, tVal = Math.sqrt(2 * hTop / G), T = tOp + tVal;
        return { tekst: `Iemand gooit een bal vanaf een balkon op ${h0.t} m hoogte recht omhoog met ${v0.t} m s⁻¹. De bal valt daarna langs het balkon op de grond. Verwaarloos de luchtweerstand.<br>Bereken hoe lang de bal in de lucht is. Gebruik voor het vallen <i>s</i> = ½<i>a</i><i>t</i>².`, antw: T, dim: 't', sig: 2, eenheid: 's',
          valk: [[2 * tOp, 'Zo kom je alleen terug op de hoogte van het balkon. De bal valt nog verder, tot de grond.'], [tVal, 'Tel de tijd omhoog ook mee.'], [tOp + Math.sqrt(2 * h0.v / G), 'Vanaf het hoogste punt valt de bal meer dan alleen de hoogte van het balkon.']],
          uitleg: H.uitw([`<i>v</i><sub>begin</sub> = ${v0.t} m s⁻¹ omhoog`, `<i>h</i><sub>balkon</sub> = ${h0.t} m`, '<i>g</i> = 9,81 m s⁻²'], 'totale tijd', [`Omhoog: Δ<i>t</i> = Δ<i>v</i>/<i>g</i> = ${v0.t} / 9,81 = ${H.f(tOp, 3)} s`, `Stijghoogte = <i>v</i><sub>gem</sub>·Δ<i>t</i> = ${H.f(v0.v / 2, 3)} × ${H.f(tOp, 3)} = ${H.f(hTop - h0.v, 3)} m, dus hoogste punt ${H.f(hTop, 3)} m boven de grond`, `Vallen: <i>t</i> = √(2<i>s</i>/<i>g</i>) = √(2 × ${H.f(hTop, 3)} / 9,81) = ${H.f(tVal, 3)} s`, `Totaal: ${H.f(tOp, 3)} + ${H.f(tVal, 3)} = ${H.f(T, 3)} s`]) }; } },
    /* /VWO-EXTRA */
  ]}
  ]
};
})();
