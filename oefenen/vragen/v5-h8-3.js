/* Individueel oefenen – VWO 5 · H8 Energie · §8.3 De wet van arbeid en kinetische energie
   Bron: Polaris natuurkunde vwo 5, blz. 82–83. Opbouw en sjabloonformaat: zie v5-h8-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const rad = d => d * Math.PI / 180;
window.OEFENSETS['v5h8-3'] = {
  titel: '§8.3 De wet van arbeid en kinetische energie',
  boek: 'Polaris vwo 5, §8.3 (blz. 82–83)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Begrippen, formules en eenheden die letterlijk in de tekst staan.',
    items: [
    { id: 't01', v: 'Wat is een vector?', o: ['Een grootheid met een grootte én een richting', 'Een grootheid met alleen een grootte', 'Een grootheid zonder eenheid', 'Een kracht die loodrecht op de beweging staat'], a: 0, uitleg: 'Vectoren hebben een grootte en een richting, zoals kracht, snelheid en verplaatsing.' },
    { id: 't02', v: 'Wat is een scalar?', o: ['Een grootheid met alleen een grootte, zonder richting', 'Een grootheid met een grootte én een richting, zoals kracht', 'Een grootheid met een richting die altijd positief is', 'Een vector die nul is'], a: 0, uitleg: 'Scalars hebben wel een grootte maar geen richting, zoals energie en arbeid.' },
    { id: 't03', v: 'Welke van deze grootheden is een <b>scalar</b>?', o: ['Arbeid', 'Kracht', 'Snelheid', 'Verplaatsing'], a: 0, uitleg: 'Energie en arbeid zijn scalars; kracht, snelheid en verplaatsing zijn vectoren.' },
    { id: 't04', v: 'Welke van deze grootheden is een <b>vector</b>?', o: ['Verplaatsing', 'Energie', 'Arbeid', 'Massa'], a: 0, uitleg: 'Verplaatsing heeft een richting: vector.' },
    { id: 't05', v: 'Welke formule geldt voor de arbeid als kracht en verplaatsing niet dezelfde richting hebben?', o: ['<i>W</i> = <i>Fs</i> cos α', '<i>W</i> = <i>Fs</i> sin α', '<i>W</i> = <i>Fs</i> tan α', '<i>W</i> = <i>Fs</i> / cos α'], a: 0, uitleg: '<i>W</i> = <i>Fs</i> cos α, met α de hoek tussen de richting van de kracht en de verplaatsing.' },
    { id: 't06', v: 'Wat is α in <i>W</i> = <i>Fs</i> cos α?', o: ['De hoek tussen de richting van de kracht en de verplaatsing', 'De hellingshoek van de weg waarover het voorwerp beweegt', 'De hoek tussen de richting van de kracht en de horizontaal', 'De hoek tussen de kracht en de zwaartekracht'], a: 0, uitleg: 'α is de hoek tussen kracht en verplaatsing (die is níet altijd de hellingshoek!).' },
    { id: 't07', v: 'Hoeveel arbeid verricht een kracht die loodrecht op de verplaatsing staat?', o: ['Nul', 'Maximaal', 'Negatief', '<i>F</i>·<i>s</i>'], a: 0, uitleg: 'cos 90° = 0, dus <i>W</i> = 0. Een loodrechte kracht verandert alleen de richting van de snelheid.' },
    { id: 't08', v: 'Hoe groot is de hoek tussen een weerstandskracht en de verplaatsing?', o: ['180°', '0°', '90°', '45°'], a: 0, uitleg: 'Weerstandskrachten zijn altijd tegengesteld aan de snelheid: α = 180°, cos 180° = −1.' },
    { id: 't09', v: 'Hoe luidt de wet van arbeid en kinetische energie?', o: ['Σ<i>W</i> = ΔE<sub>k</sub>', 'Σ<i>W</i> = E<sub>z</sub>', '<i>W</i> = <i>Fs</i>', 'ΣE<sub>in</sub> = ΣE<sub>uit</sub>'], a: 0, uitleg: 'De som van de arbeid van alle krachten is gelijk aan de verandering van de kinetische energie.' },
    { id: 't10', v: 'Hoe schrijf je ΔE<sub>k</sub> uit?', o: ['½<i>mv</i><sub>eind</sub>² − ½<i>mv</i><sub>begin</sub>²', '½<i>m</i>(<i>v</i><sub>eind</sub> − <i>v</i><sub>begin</sub>)²', '½<i>mv</i><sub>begin</sub>² − ½<i>mv</i><sub>eind</sub>²', '<i>m</i>(<i>v</i><sub>eind</sub> − <i>v</i><sub>begin</sub>)'], a: 0, uitleg: 'ΔE<sub>k</sub> = E<sub>k,eind</sub> − E<sub>k,begin</sub>. Eerst kwadrateren, dan aftrekken!' },
    { id: 't11', v: 'De som van de arbeid op een voorwerp is negatief. Wat gebeurt er met de kinetische energie?', o: ['Die neemt af', 'Die neemt toe', 'Die blijft gelijk', 'Die wordt nul'], a: 0, uitleg: 'Σ<i>W</i> &lt; 0 → ΔE<sub>k</sub> &lt; 0: de snelheid neemt af.' },
    { id: 't12', v: 'Een voorwerp beweegt met constante snelheid. Hoe groot is de som van de arbeid?', o: ['0 J', 'Positief', 'Negatief', 'Gelijk aan de kinetische energie'], a: 0, uitleg: 'Constante snelheid → resulterende kracht 0 N → Σ<i>W</i> = 0 J.' },
    { id: 't13', v: 'Waarom mag je de arbeid van verschillende krachten gewoon optellen?', o: ['Arbeid is een scalar', 'Alle krachten hebben dezelfde richting', 'Arbeid is altijd positief', 'Krachten zijn scalars'], a: 0, uitleg: 'Arbeid heeft geen richting, dus je telt de waarden (met hun teken) gewoon op.' },
    { id: 't14', v: 'Een komeet beweegt om de zon. Welk deel van de aantrekkingskracht verandert de grootte van de snelheid?', o: ['De component in de bewegingsrichting', 'De component loodrecht op de bewegingsrichting', 'Beide componenten', 'Geen van beide'], a: 0, uitleg: 'Alleen <i>F</i><sub>1</sub>, de component langs de beweging, verricht arbeid en verandert de grootte van de snelheid.' },
    { id: 't15', v: 'Wat is cos 0°?', o: ['1', '0', '−1', '½'], a: 0, uitleg: 'cos 0° = 1: dan krijg je weer <i>W</i> = <i>Fs</i>.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eén formule invullen of omschrijven, met omrekenen van eenheden.',
    templates: [
    { id: 'b-cos', titel: '<i>W</i> = <i>Fs</i> cos α', gen(H) {
        const F = H.n(20, 300, 2), s = H.n(5.0, 80, 2), a = H.kies([20, 25, 30, 35, 40, 45, 50, 60]); const W = F.v * s.v * Math.cos(rad(a)), sig = 2;
        return { tekst: `Je trekt een slee met een kracht van ${F.t} N aan een touw. Het touw maakt een hoek van ${a}° met de grond. De slee wordt ${s.t} m horizontaal verplaatst.<br>Bereken de arbeid die je verricht.`, antw: W, dim: 'E', sig, eenheid: H.kies(['J', 'kJ']),
          uitleg: H.uitw([`<i>F</i> = ${F.t} N, <i>s</i> = ${s.t} m`, `α = ${a}°`], '<i>W</i>', [`<i>W</i> = <i>Fs</i> cos α = ${F.t} × ${s.t} × cos ${a}° = ${H.f(W, 3)} J`]) }; } },
    { id: 'b-dek', titel: 'ΔE<sub>k</sub> berekenen', gen(H) {
        const m = H.n(50, 1500, 2), v1 = H.n(2.0, 15, 2), v2 = H.n(v1.v * 1.2, v1.v * 2.5, 2); const ver = H.kies([1, -1]); const [vb, ve] = ver > 0 ? [v1, v2] : [v2, v1];
        const dE = 0.5 * m.v * (ve.v * ve.v - vb.v * vb.v), sig = 2;
        return { tekst: `Een voorwerp met een massa van ${m.t} kg ${ver > 0 ? 'versnelt' : 'vertraagt'} van ${vb.t} m s⁻¹ naar ${ve.t} m s⁻¹.<br>Bereken de verandering van de kinetische energie (met het juiste teken).`, antw: dE, dim: 'E', sig, eenheid: Math.abs(dE) > 2e4 ? 'kJ' : 'J',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>v</i><sub>begin</sub> = ${vb.t} m s⁻¹, <i>v</i><sub>eind</sub> = ${ve.t} m s⁻¹`], 'ΔE<sub>k</sub>', [`ΔE<sub>k</sub> = ½<i>mv</i><sub>eind</sub>² − ½<i>mv</i><sub>begin</sub>²`, `= ½ × ${m.t} × ${ve.t}² − ½ × ${m.t} × ${vb.t}² = ${H.f(dE, 3)} J`]) }; } },
    { id: 'b-som', titel: 'Σ<i>W</i> optellen', gen(H) {
        const W1 = H.n(2000, 9000, 2), W2 = H.n(500, W1.v * 0.8, 2), W3 = H.n(0, 0, 1); const S = W1.v - W2.v, sig = 2;
        return { tekst: `Op een fietser werken drie krachten. Tijdens een stuk rit verricht de spierkracht ${W1.t} J arbeid, de weerstandskrachten −${W2.t} J en de normaalkracht 0 J.<br>Bereken de verandering van de kinetische energie.`, antw: S, dim: 'E', sig, eenheid: H.kies(['J', 'kJ']),
          uitleg: H.uitw([`<i>W</i><sub>spier</sub> = ${W1.t} J, <i>W</i><sub>w</sub> = −${W2.t} J, <i>W</i><sub>N</sub> = 0 J`], 'ΔE<sub>k</sub>', [`ΔE<sub>k</sub> = Σ<i>W</i> = ${W1.t} − ${W2.t} + 0 = ${H.f(S, 3)} J`]) }; } },
    { id: 'b-wz-helling', titel: 'Arbeid zwaartekracht op helling', gen(H) {
        const m = H.n(50, 100, 2), s = H.n(20, 200, 2), b = H.kies([5, 8, 10, 12, 15, 20, 25]); const a = 90 - b; const W = m.v * 9.81 * s.v * Math.cos(rad(a)), sig = 2;
        return { tekst: `Een skiër (${m.t} kg) glijdt ${s.t} m langs een helling naar beneden. De helling maakt een hoek van ${b}° met de horizontaal.<br>Bereken de arbeid die de zwaartekracht verricht.`, antw: W, dim: 'E', sig, eenheid: 'kJ',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg → <i>F</i><sub>z</sub> = ${H.f(m.v * 9.81, 3)} N`, `<i>s</i> = ${s.t} m, hellingshoek ${b}°`], '<i>W</i><sub>z</sub>', [`Hoek tussen <i>F</i><sub>z</sub> (recht omlaag) en de verplaatsing: α = 90° − ${b}° = ${a}°`, `<i>W</i> = <i>F</i><sub>z</sub><i>s</i> cos α = ${H.f(m.v * 9.81, 3)} × ${s.t} × cos ${a}° = ${H.f(W, 3)} J`, '<span class="let">Controle: dit is gelijk aan <i>mgh</i> met <i>h</i> = <i>s</i> sin ' + b + '°.</span>']) }; } },
    { id: 'b-veind', titel: '<i>v</i><sub>eind</sub> uit Σ<i>W</i>', gen(H) {
        const m = H.n(50, 1200, 2), vb = H.n(0, 0, 1), SW = H.n(m.v * 5, m.v * 80, 2); const v = Math.sqrt(2 * SW.v / m.v), sig = 2;
        return { tekst: `Op een voorwerp van ${m.t} kg dat stilstaat, wordt in totaal ${SW.t} J arbeid verricht (som van alle krachten).<br>Bereken de snelheid daarna.`, antw: v, dim: 'v', sig, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>v</i><sub>begin</sub> = 0`, `Σ<i>W</i> = ${SW.t} J`], '<i>v</i><sub>eind</sub>', ['Σ<i>W</i> = ½<i>mv</i><sub>eind</sub>² − 0', `<i>v</i> = √(2 × ${SW.t} / ${m.t}) = ${H.f(v, 3)} m s⁻¹`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Redeneren: kies het goede antwoord én de goede reden.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een satelliet draait met constante snelheid in een cirkelbaan om de aarde.<br><b>Verricht de zwaartekracht arbeid op de satelliet?</b>', o1: ['Ja', 'Nee'], a1: 1,
      o2: ['De zwaartekracht staat steeds loodrecht op de bewegingsrichting (cos 90° = 0)', 'Buiten de dampkring werkt er geen zwaartekracht meer op de satelliet (<i>F</i><sub>z</sub> = 0)', 'De satelliet beweegt niet', 'De zwaartekracht is op die hoogte zo klein dat de arbeid te verwaarlozen is'], a2: 0,
      fb2: [null, 'Er is wel zwaartekracht: die houdt de satelliet juist in zijn baan.', 'De satelliet beweegt wel.', 'De grootte doet er niet toe; de richting wel.'], uitleg: 'Een kracht loodrecht op de verplaatsing verricht geen arbeid; de grootte van de snelheid blijft gelijk.' },
    { id: 'u02', type: 'twee', v: 'Je draagt een zware tas en loopt met constante snelheid over een vlakke vloer.<br><b>Verricht de kracht waarmee je de tas omhoog houdt arbeid op de tas?</b>', o1: ['Ja', 'Nee'], a1: 1,
      o2: ['De kracht staat loodrecht op de verplaatsing', 'De tas is te licht', 'Je wordt er moe van, dus je verricht er arbeid op', 'De tas beweegt niet ten opzichte van je hand'], a2: 0,
      fb2: [null, 'De massa maakt niet uit.', 'Moe worden betekent niet dat je arbeid op de tas verricht.', 'De tas beweegt wel, horizontaal.'], uitleg: 'Je houdkracht wijst omhoog, de verplaatsing is horizontaal: α = 90°, <i>W</i> = 0.' },
    { id: 'u03', v: 'Je trekt een slee met een touw. Het touw maakt eerst 30° en daarna 60° met de grond; de kracht en de afstand blijven gelijk. Wat gebeurt er met de arbeid?', o: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk', 'Die wordt nul'], a: 0, fb: [null, 'cos 60° is kleiner dan cos 30°.', 'De hoek telt mee via cos α.', 'Pas bij 90° wordt het nul.'], uitleg: 'cos 60° = 0,50 &lt; cos 30° = 0,87: een kleinere component in de bewegingsrichting.' },
    { id: 'u04', type: 'twee', v: 'Een auto rijdt met constante snelheid over de snelweg. De motorkracht verricht positieve arbeid.<br><b>Hoe groot is de som van de arbeid op de auto?</b>', o1: ['Positief', 'Nul', 'Negatief'], a1: 1,
      o2: ['De snelheid is constant, dus ΔE<sub>k</sub> = 0 en dus Σ<i>W</i> = 0', 'De motor verricht arbeid, dus Σ<i>W</i> is positief', 'De weerstandskrachten winnen het altijd', 'Arbeid kun je niet optellen'], a2: 0,
      fb2: [null, 'De weerstandskrachten verrichten even grote negatieve arbeid.', 'Dan zou de auto afremmen.', 'Arbeid is een scalar: je mag optellen.'], uitleg: 'Σ<i>W</i> = ΔE<sub>k</sub> = 0: <i>W</i><sub>motor</sub> = −<i>W</i><sub>w</sub>.' },
    { id: 'u05', v: 'Een bal wordt omhoog gegooid. Welk teken heeft de arbeid van de zwaartekracht tijdens het omhoog gaan?', o: ['Negatief', 'Positief', 'Nul', 'Afwisselend'], a: 0, fb: [null, 'De zwaartekracht wijst omlaag, de bal gaat omhoog.', 'Er is wel een component langs de beweging.', 'Tijdens het omhoog gaan blijft het teken gelijk.'], uitleg: 'α = 180° → <i>W</i> &lt; 0: de kinetische energie neemt af.' },
    { id: 'u06', type: 'twee', v: 'Een komeet nadert de zon (vergelijk figuur 8.5).<br><b>Wat gebeurt er met de snelheid van de komeet?</b>', o1: ['Die neemt toe', 'Die neemt af', 'Die blijft gelijk'], a1: 0,
      o2: ['De component van de aantrekkingskracht langs de beweging verricht positieve arbeid', 'De aantrekkingskracht van de zon staat steeds loodrecht op de baan van de komeet', 'Er is geen wrijving in de ruimte, dus blijft de snelheid van de komeet steeds gelijk', 'De komeet verliest massa'], a2: 0,
      fb2: [null, 'Alleen bij een cirkelbaan; bij een ellips heeft de kracht ook een component langs de beweging.', 'Geen wrijving, maar wél arbeid van de zwaartekracht.', 'Dat speelt hier geen rol.'], uitleg: 'Bij het naderen wijst <i>F</i><sub>1</sub> mee met de beweging → Σ<i>W</i> &gt; 0 → ΔE<sub>k</sub> &gt; 0.' },
    { id: 'u07', type: 'twee', v: 'Op een skiër werken de zwaartekracht, de normaalkracht en de weerstandskracht. Hij versnelt.<br><b>Welke van deze krachten verricht géén arbeid?</b>', o1: ['De normaalkracht', 'De zwaartekracht', 'De weerstandskracht'], a1: 0,
      o2: ['Die staat loodrecht op de helling, dus loodrecht op de verplaatsing', 'Die is het kleinst en kan de skiër daardoor niet in beweging brengen', 'Die wijst omhoog, terwijl de skiër juist naar beneden beweegt', 'Die werkt alleen als de skiër stilstaat'], a2: 0,
      fb2: [null, 'Ook een kleine kracht kan arbeid verrichten.', 'Omhoog wijzen is niet het punt: het gaat om de hoek met de verplaatsing.', 'De normaalkracht werkt de hele tijd.'], uitleg: 'α(<i>F</i><sub>N</sub>) = 90° → <i>W</i> = 0 (zie voorbeeld 4).' },
    { id: 'u08', v: 'Waar zit de fout? ΔE<sub>k</sub> = ½ × 80 × (10 − 4)² = 1440 J', o: ['Je moet eerst kwadrateren en dan aftrekken: ½·80·10² − ½·80·4²', 'De ½ hoort er niet: het verschil in energie is 80·10² − 80·4²', 'Je moet de snelheden eerst optellen en dan pas kwadrateren', 'Er zit geen fout in'], a: 0, fb: [null, 'De ½ hoort er wel.', 'Het is een verschil, geen som.', '½·80·(10² − 4²) = 3360 J, niet 1440 J.'], uitleg: 'ΔE<sub>k</sub> = ½<i>m</i>(<i>v</i><sub>e</sub>² − <i>v</i><sub>b</sub>²) = ½·80·(100 − 16) = 3360 J.' },
    { id: 'u09', type: 'twee', v: 'Twee identieke auto’s remmen met dezelfde remkracht. Auto A rijdt 50 km/h, auto B 100 km/h.<br><b>Hoe verhoudt de remweg van B zich tot die van A?</b>', o1: ['2× zo lang', '4× zo lang', 'Even lang'], a1: 1,
      o2: ['<i>F</i><sub>rem</sub><i>s</i> = ½<i>mv</i>², dus <i>s</i> is evenredig met <i>v</i>²', 'B is twee keer zo snel, dus heeft hij twee keer zo lang nodig', 'Dezelfde remkracht geeft dezelfde remweg', 'B heeft meer massa'], a2: 0,
      fb2: [null, 'De remweg is evenredig met E<sub>k</sub>, en die met <i>v</i>².', 'De remweg hangt ook van de snelheid af.', 'De auto’s zijn identiek.'], uitleg: '2× zo snel → 4× zoveel E<sub>k</sub> → 4× zo lange remweg.' },
    { id: 'u10', v: 'Een lift gaat met constante snelheid omhoog. De spankracht verricht +30 kJ arbeid. Hoeveel arbeid verricht de zwaartekracht (zonder wrijving)?', o: ['−30 kJ', '+30 kJ', '0 kJ', '−60 kJ'], a: 0, fb: [null, 'De zwaartekracht wijst omlaag en de lift gaat omhoog.', 'Dan zou de lift versnellen.', 'Σ<i>W</i> moet 0 zijn.'], uitleg: 'Constante snelheid → Σ<i>W</i> = 0 → <i>W</i><sub>z</sub> = −30 kJ.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meerdere denkstappen, diagrammen en tabellen.',
    templates: [
    { id: 'g-skier', titel: 'Skiër (voorbeeld 4)', steun: ['b-wz-helling', 'b-veind'], gen(H) {
        const m = H.n(60, 95, 2), b = H.kies([20, 25, 30]), Fw = H.n(150, 350, 2), s = H.n(50, 150, 2), vb = H.n(5, 20, 2); const a = 90 - b;
        const Fz = m.v * 9.81, Wz = Fz * s.v * Math.cos(rad(a)), Ww = -Fw.v * s.v, SW = Wz + Ww; const vbs = vb.v / 3.6; const ve2 = vbs * vbs + 2 * SW / m.v;
        if (ve2 <= 0) return this.gen(H); const ve = Math.sqrt(ve2), sig = 2;
        return { tekst: `Een skiër met een massa van ${m.t} kg skiet een helling af die een hoek van ${b}° met de horizontaal maakt. De gemiddelde weerstandskracht is ${Fw.t} N. Bovenaan heeft hij een snelheid van ${vb.t} km h⁻¹.<br>Bereken zijn snelheid als hij ${s.t} m verder is.`, antw: ve, dim: 'v', sig, eenheid: 'km h⁻¹',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg → <i>F</i><sub>z</sub> = ${H.f(Fz, 3)} N`, `α(<i>F</i><sub>z</sub>) = 90° − ${b}° = ${a}°`, `<i>F</i><sub>w</sub> = ${Fw.t} N, <i>s</i> = ${s.t} m`, `<i>v</i><sub>begin</sub> = ${vb.t} km h⁻¹ = ${H.f(vbs, 3)} m s⁻¹`], '<i>v</i><sub>eind</sub>',
            [`<i>W</i>(<i>F</i><sub>N</sub>) = 0 (α = 90°)`, `<i>W</i>(<i>F</i><sub>z</sub>) = ${H.f(Fz, 3)} × ${s.t} × cos ${a}° = ${H.f(Wz, 3)} J`, `<i>W</i>(<i>F</i><sub>w</sub>) = ${Fw.t} × ${s.t} × cos 180° = ${H.f(Ww, 3)} J`, `Σ<i>W</i> = ${H.f(SW, 3)} J = ½<i>m</i>(<i>v</i><sub>e</sub>² − <i>v</i><sub>b</sub>²)`, `<i>v</i><sub>e</sub> = √(${H.f(vbs, 3)}² + 2 × ${H.f(SW, 3)} / ${m.t}) = ${H.f(ve, 3)} m s⁻¹ = ${H.f(ve * 3.6, 3)} km h⁻¹`]) }; } },
    { id: 'g-slee', titel: 'Slee trekken onder een hoek', steun: ['b-cos', 'b-veind'], gen(H) {
        const m = H.n(15, 40, 2), F = H.n(60, 150, 2), a = H.kies([20, 30, 35, 40]), Fw = H.n(10, 0.5 * F.v * Math.cos(rad(a)), 2), s = H.n(10, 40, 2);
        const SW = F.v * s.v * Math.cos(rad(a)) - Fw.v * s.v, v = Math.sqrt(2 * SW / m.v), sig = 2;
        return { tekst: `Een kind (op een slee samen ${m.t} kg) wordt vanuit stilstand voortgetrokken met een kracht van ${F.t} N. Het touw maakt een hoek van ${a}° met de grond. De wrijvingskracht is ${Fw.t} N.<br>Bereken de snelheid na ${s.t} m.`, antw: v, dim: 'v', sig, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>v</i><sub>begin</sub> = 0`, `<i>F</i> = ${F.t} N onder ${a}°, <i>F</i><sub>w</sub> = ${Fw.t} N`, `<i>s</i> = ${s.t} m`], '<i>v</i>',
            [`<i>W</i><sub>trek</sub> = ${F.t} × ${s.t} × cos ${a}° = ${H.f(F.v * s.v * Math.cos(rad(a)), 3)} J`, `<i>W</i><sub>w</sub> = −${Fw.t} × ${s.t} = ${H.f(-Fw.v * s.v, 3)} J`, '<i>W</i><sub>z</sub> = <i>W</i><sub>N</sub> = 0 (loodrecht)', `Σ<i>W</i> = ${H.f(SW, 3)} J = ½<i>mv</i>² → <i>v</i> = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-kogel-hout', titel: 'Gemiddelde remkracht', steun: ['b-dek'], gen(H) {
        const o = H.kies([{ wie: 'Een pijl', m: [20, 35, 'g'], v: [50, 80], d: [4, 9, 'cm'] }, { wie: 'Een hamerkop', m: [400, 700, 'g'], v: [4, 8], d: [1.0, 2.5, 'cm'] }]);
        const m = H.n(o.m[0], o.m[1], 2), v = H.n(o.v[0], o.v[1], 2), d = H.n(o.d[0], o.d[1], 2); const mk = m.v / 1000, dm = d.v / 100; const F = 0.5 * mk * v.v * v.v / dm, sig = 2;
        const wie = o.wie;
        return { tekst: `${wie} (${m.t} g) treft met ${v.t} m s⁻¹ een houten blok en dringt ${d.t} cm diep in het hout tot hij stilstaat.<br>Bereken de gemiddelde kracht die het hout op ${wie === 'Een pijl' ? 'de pijl' : 'de hamerkop'} uitoefent.`, antw: F, dim: 'F', sig, eenheid: H.kies(['N', 'kN']),
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(mk, 2)} kg`, `<i>v</i><sub>begin</sub> = ${v.t} m s⁻¹, <i>v</i><sub>eind</sub> = 0`, `<i>s</i> = ${d.t} cm = ${H.f(dm, 2)} m`], '<i>F</i>', ['Σ<i>W</i> = ΔE<sub>k</sub> → −<i>Fs</i> = 0 − ½<i>mv</i>²', `<i>F</i> = ½ × ${H.f(mk, 2)} × ${v.t}² / ${H.f(dm, 2)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-helling-wrijving', titel: 'Helling op met wrijving', steun: ['b-wz-helling', 'b-dek'], gen(H) {
        const m = H.n(800, 1400, 2), b = H.kies([3, 4, 5, 6, 8]), vb = H.n(60, 100, 2), Fw = H.n(400, 900, 2);
        const vbs = vb.v / 3.6; const perm = m.v * 9.81 * Math.sin(rad(b)) + Fw.v; const s = 0.5 * m.v * vbs * vbs / perm, sig = 2;
        return { tekst: `Een auto (${m.t} kg) rijdt met ${vb.t} km h⁻¹ een helling van ${b}° op. De bestuurder geeft geen gas meer (motorkracht 0 N). De weerstandskracht is gemiddeld ${Fw.t} N.<br>Bereken hoe ver de auto nog langs de helling omhoog rolt.`, antw: s, dim: 'L', sig, eenheid: 'm',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>v</i> = ${H.f(vbs, 3)} m s⁻¹`, `helling ${b}°, <i>F</i><sub>w</sub> = ${Fw.t} N`], '<i>s</i>',
            [`<i>W</i><sub>z</sub> = <i>F</i><sub>z</sub><i>s</i> cos(90° + ${b}°) = −<i>mgs</i> sin ${b}°`, '<i>W</i><sub>w</sub> = −<i>F</i><sub>w</sub><i>s</i>', `Σ<i>W</i> = ΔE<sub>k</sub> → −(${H.f(m.v * 9.81 * Math.sin(rad(b)), 3)} + ${Fw.t})·<i>s</i> = 0 − ½ × ${m.t} × ${H.f(vbs, 3)}²`, `<i>s</i> = ${H.f(0.5 * m.v * vbs * vbs, 3)} / ${H.f(perm, 3)} = ${H.f(s, 3)} m`]) }; } },
    { id: 'g-tabel', titel: 'Tabel met krachten', steun: ['b-som', 'b-veind'], gen(H) {
        const m = H.n(60, 90, 2), s = H.n(20, 60, 2), F1 = H.n(150, 300, 2), F2 = H.n(40, 120, 2), a1 = H.kies([0, 10, 20]), vb = H.n(2, 6, 2);
        const W1 = F1.v * s.v * Math.cos(rad(a1)), W2 = -F2.v * s.v, SW = W1 + W2, ve = Math.sqrt(vb.v * vb.v + 2 * SW / m.v), sig = 2;
        const fig = `<table class="tab"><tr><th>kracht</th><th>grootte (N)</th><th>hoek met verplaatsing</th></tr><tr><td>trekkracht kabel</td><td>${F1.t}</td><td>${a1}°</td></tr><tr><td>wrijving</td><td>${F2.t}</td><td>180°</td></tr><tr><td>zwaartekracht</td><td>${H.f(m.v * 9.81, 3)}</td><td>90°</td></tr><tr><td>normaalkracht</td><td>${H.f(m.v * 9.81, 3)}</td><td>90°</td></tr></table>`;
        return { tekst: `Een waterskiër (${m.t} kg) wordt over vlak water voortgetrokken. In de tabel staan de krachten op hem. Zijn beginsnelheid is ${vb.t} m s⁻¹.<br>Bereken zijn snelheid na ${s.t} m.`, fig, antw: ve, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
          uitleg: H.uitw([`tabel`, `<i>s</i> = ${s.t} m, <i>v</i><sub>b</sub> = ${vb.t} m s⁻¹`], '<i>v</i><sub>e</sub>', [`<i>W</i><sub>trek</sub> = ${F1.t} × ${s.t} × cos ${a1}° = ${H.f(W1, 3)} J`, `<i>W</i><sub>w</sub> = −${F2.t} × ${s.t} = ${H.f(W2, 3)} J; <i>W</i><sub>z</sub> = <i>W</i><sub>N</sub> = 0`, `Σ<i>W</i> = ${H.f(SW, 3)} J`, `<i>v</i><sub>e</sub> = √(${vb.t}² + 2 × ${H.f(SW, 3)} / ${m.t}) = ${H.f(ve, 3)} m s⁻¹`]) }; } }
  ]}
  ]
};
})();
