/* Individueel oefenen – VWO 5 · H8 Energie · §8.4 Vermogen
   Bron: Polaris natuurkunde vwo 5, blz. 88–89. Opbouw en sjabloonformaat: zie v5-h8-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const rad = d => d * Math.PI / 180;
window.OEFENSETS['v5h8-4'] = {
  titel: '§8.4 Vermogen',
  boek: 'Polaris vwo 5, §8.4 (blz. 88–89)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Begrippen, formules en eenheden die letterlijk in de tekst staan.',
    items: [
    { id: 't01', v: 'Wat is vermogen?', o: ['De arbeid die per seconde wordt verricht', 'De totale arbeid die een kracht verricht', 'De kracht die per seconde wordt uitgeoefend', 'De energie per meter'], a: 0, uitleg: 'Vermogen is arbeid (of omgezette energie) per seconde.' },
    { id: 't02', v: 'Met welke formule bereken je het vermogen?', o: ['<i>P</i> = <i>W</i>/<i>t</i> = <i>E</i>/<i>t</i>', '<i>P</i> = <i>Wt</i>', '<i>P</i> = <i>t</i>/<i>E</i>', '<i>P</i> = <i>Fs</i>'], a: 0, uitleg: '<i>P</i> = <i>W</i>/<i>t</i> = <i>E</i>/<i>t</i>.' },
    { id: 't03', v: 'Wat is de eenheid van vermogen?', o: ['watt (W)', 'joule (J)', 'newton (N)', 'kilowattuur (kWh)'], a: 0, uitleg: 'Vermogen in watt: 1 W = 1 J s⁻¹. kWh is een eenheid van energie!' },
    { id: 't04', v: 'Welke formule voor vermogen geldt bij een constante snelheid?', o: ['<i>P</i> = <i>Fv</i>', '<i>P</i> = <i>F</i>/<i>v</i>', '<i>P</i> = ½<i>Fv</i>²', '<i>P</i> = <i>mv</i>'], a: 0, uitleg: '<i>P</i> = <i>Fs</i>/<i>t</i> en <i>s</i>/<i>t</i> = <i>v</i>, dus <i>P</i> = <i>Fv</i>.' },
    { id: 't05', v: 'Een trein rijdt met constante snelheid. Hoe groot is de motorkracht?', o: ['Even groot als de weerstandskrachten', 'Groter dan de weerstandskrachten', 'Nul', 'Even groot als de zwaartekracht'], a: 0, uitleg: 'Constante snelheid → <i>F</i><sub>res</sub> = 0 → <i>F</i><sub>motor</sub> = <i>F</i><sub>w</sub>.' },
    { id: 't06', v: 'Een wielrenner fietst met constante snelheid een berg op. Waaraan is de arbeid van zijn spierkracht gelijk?', o: ['Aan de toename van de zwaarte-energie plus de vrijgekomen warmte', 'Aan de toename van de kinetische energie plus de zwaarte-energie', 'Alleen aan de warmte', 'Aan nul, want bij een constante snelheid verandert <i>E</i><sub>k</sub> niet'], a: 0, uitleg: 'ΔE<sub>k</sub> = 0, dus <i>W</i><sub>spier</sub> = ΔE<sub>z</sub> + Q.' },
    { id: 't07', v: 'In welke eenheid moet je de tijd invullen in <i>P</i> = <i>E</i>/<i>t</i> om watt te krijgen?', o: ['seconde', 'minuut', 'uur', 'maakt niet uit'], a: 0, uitleg: 'Watt = joule per seconde.' },
    { id: 't08', v: 'In welke eenheid moet de snelheid in <i>P</i> = <i>Fv</i> om watt te krijgen?', o: ['m s⁻¹', 'km h⁻¹', 'm s⁻²', 'km s⁻¹'], a: 0, uitleg: 'N × m s⁻¹ = J s⁻¹ = W.' },
    { id: 't09', v: 'Hoeveel joule is 1 kWh?', o: ['3,6·10⁶ J', '1000 J', '3600 J', '3,6·10³ J'], a: 0, uitleg: '1 kWh = 1000 W × 3600 s = 3,6·10⁶ J.' },
    { id: 't10', v: 'Wat is kWh voor een grootheid?', o: ['Energie', 'Vermogen', 'Kracht', 'Tijd'], a: 0, uitleg: 'kWh = vermogen × tijd = energie.' },
    { id: 't11', v: 'Bij constante snelheid: hoe verhoudt het vermogen van de motorkracht zich tot dat van de weerstandskrachten?', o: ['Ze zijn even groot', 'Het motorvermogen is groter', 'Het motorvermogen is kleiner', 'Het vermogen van de weerstand is nul'], a: 0, uitleg: 'Even grote krachten bij dezelfde snelheid: even groot vermogen.' },
    { id: 't12', v: 'Hoeveel watt is 1 kW?', o: ['1000 W', '100 W', '3600 W', '10⁶ W'], a: 0, uitleg: 'kilo = 10³.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eén formule invullen of omschrijven, met omrekenen van eenheden.',
    templates: [
    { id: 'b-pet', titel: '<i>P</i> = <i>E</i>/<i>t</i>', gen(H) {
        const o = H.kies([{ wie: 'Een waterkoker zet {E} kJ om in {t} min.', E: [200, 600], t: [2, 5], tu: 'min', Ef: 1e3 }, { wie: 'Een lamp verbruikt {E} kJ in {t} h.', E: [50, 500], t: [1, 8], tu: 'h', Ef: 1e3 }, { wie: 'Een sprinter verricht {E} J arbeid in {t} s.', E: [5000, 15000], t: [9.8, 12], tu: 's', Ef: 1 }]);
        const E = H.n(o.E[0], o.E[1], 2), t = H.n(o.t[0], o.t[1], 2); const ts = t.v * ({ s: 1, min: 60, h: 3600 })[o.tu], P = E.v * o.Ef / ts, sig = 2;
        return { tekst: o.wie.replace('{E}', E.t).replace('{t}', t.t) + '<br>Bereken het vermogen.', antw: P, dim: 'P', sig, eenheid: P > 2000 ? 'kW' : 'W',
          uitleg: H.uitw([`<i>E</i> = ${E.t} ${o.Ef === 1 ? 'J' : 'kJ = ' + H.f(E.v * 1e3, 2) + ' J'}`, `<i>t</i> = ${t.t} ${o.tu}${o.tu !== 's' ? ' = ' + H.f(ts, 3) + ' s' : ''}`], '<i>P</i>', [`<i>P</i> = <i>E</i>/<i>t</i> = ${H.f(E.v * o.Ef, 2)} / ${H.f(ts, 3)} = ${H.f(P, 3)} W`]) }; } },
    { id: 'b-ept', titel: '<i>E</i> = <i>Pt</i> (kWh)', gen(H) {
        const P = H.n(500, 3000, 2), t = H.n(10, 90, 2), variant = H.kies(['J', 'kWh']); const E = P.v * t.v * 60, sig = 2;
        return { tekst: `Een stofzuiger met een vermogen van ${P.t} W staat ${t.t} minuten aan.<br>Bereken hoeveel elektrische energie hij gebruikt.`, antw: E, dim: 'E', sig, eenheid: variant === 'kWh' ? 'kWh' : 'kJ',
          uitleg: H.uitw([`<i>P</i> = ${P.t} W`, `<i>t</i> = ${t.t} min = ${H.f(t.v * 60, 2)} s`], '<i>E</i>', [`<i>E</i> = <i>Pt</i> = ${P.t} × ${H.f(t.v * 60, 2)} = ${H.f(E, 3)} J`].concat(variant === 'kWh' ? [`In kWh: ${H.f(P.v / 1000, 2)} kW × ${H.f(t.v / 60, 3)} h = ${H.f(E / 3.6e6, 3)} kWh`] : [])) }; } },
    { id: 'b-t', titel: '<i>t</i> uit <i>P</i> en <i>E</i>', gen(H) {
        const P = H.n(200, 2000, 2), E = H.n(P.v * 30, P.v * 600, 2); const t = E.v / P.v, sig = 2;
        return { tekst: `Een motor met een vermogen van ${P.t} W moet ${E.t} J arbeid verrichten.<br>Bereken hoe lang dat duurt.`, antw: t, dim: 't', sig, eenheid: H.kies(['s', 'min']),
          uitleg: H.uitw([`<i>P</i> = ${P.t} W`, `<i>W</i> = ${E.t} J`], '<i>t</i>', [`<i>t</i> = <i>W</i>/<i>P</i> = ${E.t} / ${P.t} = ${H.f(t, 3)} s`]) }; } },
    { id: 'b-pfv', titel: '<i>P</i> = <i>Fv</i>', gen(H) {
        const o = H.kies([{ wie: 'Een auto', F: [400, 900], v: [80, 130] }, { wie: 'Een wielrenner', F: [15, 40], v: [25, 45] }, { wie: 'Een vrachtschip', F: [5e4, 2e5], v: [10, 25] }]);
        const F = H.n(o.F[0], o.F[1], 2), v = H.n(o.v[0], o.v[1], 2); const vs = v.v / 3.6, P = F.v * vs, sig = 2;
        return { tekst: `${o.wie} rijdt met een constante snelheid van ${v.t} km h⁻¹. De totale weerstandskracht is ${F.t} N.<br>Bereken het vermogen van de motor (of spierkracht).`, antw: P, dim: 'P', sig, eenheid: P > 5000 ? 'kW' : 'W',
          uitleg: H.uitw([`<i>F</i><sub>w</sub> = ${F.t} N = <i>F</i><sub>motor</sub> (constante snelheid)`, `<i>v</i> = ${v.t} km h⁻¹ = ${H.f(vs, 3)} m s⁻¹`], '<i>P</i>', [`<i>P</i> = <i>Fv</i> = ${F.t} × ${H.f(vs, 3)} = ${H.f(P, 3)} W`]) }; } },
    { id: 'b-f', titel: '<i>F</i> uit <i>P</i> en <i>v</i>', gen(H) {
        const P = H.n(20, 150, 2), v = H.n(60, 130, 2); const vs = v.v / 3.6, F = P.v * 1000 / vs, sig = 2;
        return { tekst: `Een auto rijdt met een constante snelheid van ${v.t} km h⁻¹. De motor levert daarbij een vermogen van ${P.t} kW.<br>Bereken de totale weerstandskracht.`, antw: F, dim: 'F', sig, eenheid: H.kies(['N', 'kN']),
          uitleg: H.uitw([`<i>P</i> = ${P.t} kW = ${H.f(P.v * 1000, 2)} W`, `<i>v</i> = ${H.f(vs, 3)} m s⁻¹`], '<i>F</i>', ['<i>P</i> = <i>Fv</i> → <i>F</i> = <i>P</i>/<i>v</i>', `<i>F</i> = ${H.f(P.v * 1000, 2)} / ${H.f(vs, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'b-v', titel: '<i>v</i> uit <i>P</i> en <i>F</i>', gen(H) {
        const m = H.n(200, 2000, 2), P = H.n(2.0, 12, 2); const F = m.v * 9.81, v = P.v * 1000 / F, sig = 2;
        return { tekst: `Een hijskraan takelt een last van ${m.t} kg met constante snelheid omhoog. Het vermogen van de kraan is ${P.t} kW.<br>Bereken de snelheid waarmee de last omhooggaat.`, antw: v, dim: 'v', sig, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg → <i>F</i> = <i>F</i><sub>z</sub> = ${H.f(F, 3)} N`, `<i>P</i> = ${P.t} kW`], '<i>v</i>', [`<i>v</i> = <i>P</i>/<i>F</i> = ${H.f(P.v * 1000, 2)} / ${H.f(F, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Redeneren: kies het goede antwoord én de goede reden.',
    items: [
    { id: 'u01', type: 'twee', v: 'Anna loopt een trap op, Bram rent dezelfde trap op. Ze zijn even zwaar.<br><b>Wie verricht de meeste arbeid?</b>', o1: ['Anna', 'Bram', 'Evenveel'], a1: 2,
      o2: ['Ze worden allebei evenveel hoger gebracht: <i>W</i> = <i>mgh</i>', 'Bram gaat sneller, dus levert hij meer kracht en arbeid', 'Anna doet er langer over, dus verricht ze meer arbeid', 'Arbeid hangt af van het vermogen'], a2: 0,
      fb2: [null, 'Sneller betekent meer vermogen, niet meer arbeid.', 'Langer doen betekent minder vermogen, niet meer arbeid.', 'Andersom: vermogen hangt af van arbeid en tijd.'], uitleg: 'Zelfde massa, zelfde hoogte → zelfde arbeid. Bram levert wel een groter vermogen.' },
    { id: 'u02', v: 'Zelfde trap. Wie levert het grootste vermogen?', o: ['Bram, die rent', 'Anna, die loopt', 'Even groot', 'Dat kun je niet zeggen'], a: 0, fb: [null, 'Zelfde arbeid in minder tijd → groter vermogen.', '<i>P</i> = <i>W</i>/<i>t</i>.', 'Je weet genoeg: de arbeid is gelijk, de tijd niet.'], uitleg: '<i>P</i> = <i>W</i>/<i>t</i>: dezelfde arbeid in kortere tijd.' },
    { id: 'u03', type: 'twee', v: 'Een auto rijdt met constante snelheid. Stel dat de weerstandskracht niet van de snelheid afhangt. De auto gaat twee keer zo snel rijden.<br><b>Wat gebeurt er met het benodigde motorvermogen?</b>', o1: ['2× zo groot', '4× zo groot', 'Gelijk'], a1: 0,
      o2: ['<i>P</i> = <i>Fv</i> en <i>F</i> blijft gelijk', '<i>P</i> = ½<i>mv</i>²', 'Bij constante snelheid is het vermogen nul', 'De kracht wordt 2× zo groot'], a2: 0,
      fb2: [null, 'Dat is de formule voor kinetische energie, niet voor vermogen.', 'De motor moet de weerstand blijven overwinnen.', 'In deze vraag hangt <i>F</i> niet van <i>v</i> af.'], uitleg: '<i>P</i> = <i>Fv</i> met <i>F</i> constant: <i>P</i> evenredig met <i>v</i>.' },
    { id: 'u04', type: 'twee', v: 'In werkelijkheid is de luchtweerstand ongeveer evenredig met <i>v</i>². Een fietser wil twee keer zo snel fietsen.<br><b>Hoeveel keer zoveel vermogen is (voor de luchtweerstand) nodig?</b>', o1: ['2×', '4×', '8×'], a1: 2,
      o2: ['<i>F</i> wordt 4× zo groot en <i>v</i> 2× zo groot, dus <i>P</i> = <i>Fv</i> wordt 8×', 'Het vermogen is evenredig met de kracht, en die wordt 4×', 'Het vermogen is evenredig met de snelheid, en die wordt 2×', 'E<sub>k</sub> wordt 4× zo groot'], a2: 0,
      fb2: [null, 'Ook de snelheid verandert.', 'Ook de kracht verandert.', 'Het gaat om vermogen, niet om kinetische energie.'], uitleg: '<i>P</i> = <i>Fv</i> ∝ <i>v</i>²·<i>v</i> = <i>v</i>³. 2³ = 8.' },
    { id: 'u05', v: 'Op je energierekening staat 3200 kWh. Wat is dat?', o: ['De hoeveelheid energie die je hebt gebruikt', 'Het vermogen van alle apparaten in je huis', 'Het gemiddelde vermogen dat je per uur gebruikt', 'De stroomsterkte'], a: 0, fb: [null, 'kWh = kW × h is energie.', 'Vermogen × tijd is energie.', 'Stroom is in ampère.'], uitleg: 'kWh is een eenheid van energie: 3200 kWh = 1,15·10¹⁰ J.' },
    { id: 'u06', type: 'twee', v: 'Een wielrenner beklimt een berg met constante snelheid.<br><b>Waarom is het vermogen van zijn spierkracht niet nul, terwijl ΔE<sub>k</sub> = 0?</b>', o1: ['Het vermogen is wél nul', 'Het vermogen is niet nul'], a1: 1,
      o2: ['De spierkracht zorgt voor toename van E<sub>z</sub> en voor warmte; die energie wordt per seconde omgezet', 'De som van alle arbeid is 0 J, dus de arbeid die elke kracht apart verricht is ook 0 J', 'Hij gaat op de berg langzaam, dus het vermogen is wel klein maar net niet nul', 'Omdat hij versnelt'], a2: 0,
      fb1: [null, 'Σ<i>W</i> = 0 betekent niet dat de spierkracht geen arbeid verricht.'], fb2: [null, 'De zwaartekracht en weerstand verrichten negatieve arbeid; de spierkracht positieve.', 'Het gaat om waaróm, niet om hoe groot.', 'De snelheid is constant.'], uitleg: '<i>W</i><sub>spier</sub> + <i>W</i><sub>z</sub> + <i>W</i><sub>w</sub> = 0 → <i>W</i><sub>spier</sub> = ΔE<sub>z</sub> + Q &gt; 0.' },
    { id: 'u07', v: 'Een lift (zonder wrijving) brengt mensen met constante snelheid omhoog. De motor levert 6,0 kW. Wat gebeurt er met de snelheid als er twee keer zoveel massa in de lift staat en het vermogen hetzelfde blijft?', o: ['De snelheid wordt de helft', 'De snelheid verdubbelt', 'De snelheid blijft gelijk', 'De lift staat stil'], a: 0, fb: [null, 'Andersom: <i>v</i> = <i>P</i>/<i>F</i>.', '<i>F</i> = <i>mg</i> verdubbelt.', 'Met 6,0 kW kan de motor nog steeds iets omhoog brengen.'], uitleg: '<i>v</i> = <i>P</i>/(<i>mg</i>): 2× zoveel massa → halve snelheid.' },
    { id: 'u08', v: 'Welke combinatie levert hetzelfde vermogen als 100 W?', o: ['200 J per 2 s', '100 J per 2 s', '50 N bij 1 m s⁻²', '1 kWh per uur'], a: 0, fb: [null, 'Dat is 50 W.', 'Vermogen is <i>F</i>·<i>v</i>, niet <i>F</i>·<i>a</i>.', '1 kWh per uur = 1000 W.'], uitleg: '200 J / 2 s = 100 J s⁻¹ = 100 W.' },
    { id: 'u09', type: 'twee', v: 'Een sprinter levert bij de start een groter vermogen dan halverwege, terwijl zijn trapkracht kleiner wordt naarmate hij sneller gaat.<br><b>Kan zijn vermogen halverwege toch groot zijn?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['<i>P</i> = <i>Fv</i>: een kleinere kracht bij een grotere snelheid kan hetzelfde vermogen geven', 'Een kleinere kracht verricht minder arbeid en geeft dus altijd een kleiner vermogen', 'Vermogen hangt alleen van de tijd af', 'Halverwege versnelt hij niet meer, en zonder versnelling wordt er geen arbeid verricht'], a2: 0,
      fb2: [null, 'Kijk naar beide factoren in <i>P</i> = <i>Fv</i>.', 'Vermogen is arbeid per tijd, en arbeid hangt van kracht en afstand af.', 'Dat maakt voor de redenering niet uit.'], uitleg: '<i>P</i> = <i>Fv</i>: als <i>v</i> stijgt terwijl <i>F</i> daalt, kan <i>P</i> gelijk blijven of zelfs stijgen.' },
    { id: 'u10', v: 'Wat stelt de oppervlakte onder een (<i>P</i>,<i>t</i>)-diagram voor?', o: ['De omgezette energie', 'De kracht', 'De snelheid', 'Het rendement'], a: 0, fb: [null, 'Vermogen × tijd is geen kracht.', 'Vermogen × tijd is geen snelheid.', 'Rendement heeft geen eenheid.'], uitleg: '<i>P</i> × <i>t</i> = <i>E</i>.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meerdere denkstappen, diagrammen en tabellen.',
    templates: [
    { id: 'g-tourmalet', titel: 'Klimmen (voorbeeld 5)', steun: ['b-pet'], gen(H) {
        const m = H.n(60, 80, 2), s = H.n(10, 20, 3), a = H.kies([3.5, 4.4, 5.2, 6.0, 7.3]), t = H.n(45, 90, 2), Ww = H.n(100, 250, 3);
        const Fz = m.v * 9.81, Wz = Fz * s.v * 1000 * Math.cos(rad(90 + a)), Wsp = -Wz + Ww.v * 1000, P = Wsp / (t.v * 60), sig = 2;
        return { tekst: `Een fietser (${m.t} kg, inclusief fiets) beklimt met constante snelheid een col in ${t.t} min. De route is ${s.t} km lang, met een gemiddelde stijgingshoek van ${H.f(a, 2)}°. De wrijvingsarbeid tijdens de klim is −${Ww.t} kJ.<br>Bereken het gemiddelde vermogen waarmee de fietser klimt.`, antw: P, dim: 'P', sig, eenheid: 'W',
          uitleg: H.uitw([`<i>F</i><sub>z</sub> = ${H.f(Fz, 3)} N, α = 90° + ${H.f(a, 2)}°`, `<i>s</i> = ${s.t} km = ${H.f(s.v * 1000, 3)} m`, `<i>t</i> = ${t.t} min = ${H.f(t.v * 60, 3)} s`], '<i>P</i>',
            [`<i>W</i>(<i>F</i><sub>z</sub>) = ${H.f(Fz, 3)} × ${H.f(s.v * 1000, 3)} × cos ${H.f(90 + a, 3)}° = ${H.f(Wz, 3)} J`, `Σ<i>W</i> = 0 → <i>W</i><sub>spier</sub> = ${H.f(-Wz, 3)} + ${H.f(Ww.v * 1000, 3)} = ${H.f(Wsp, 3)} J`, `<i>P</i> = <i>W</i>/<i>t</i> = ${H.f(Wsp, 3)} / ${H.f(t.v * 60, 3)} = ${H.f(P, 3)} W`]) }; } },
    { id: 'g-trap', titel: 'Trap oprennen', steun: ['b-pet'], gen(H) {
        const m = H.n(50, 85, 2), n = H.int(12, 30), h = H.n(16, 19, 2), t = H.n(3.0, 9.0, 2); const hh = n * h.v / 100, P = m.v * 9.81 * hh / t.v, sig = 2;
        return { tekst: `Een leerling (${m.t} kg) rent een trap op met ${n} treden van elk ${h.t} cm hoog. Dat duurt ${t.t} s.<br>Bereken het vermogen dat hij minimaal levert.`, antw: P, dim: 'P', sig, eenheid: 'W',
          uitleg: H.uitw([`<i>h</i> = ${n} × ${h.t} cm = ${H.f(hh, 3)} m`, `<i>m</i> = ${m.t} kg, <i>t</i> = ${t.t} s`], '<i>P</i>', [`<i>W</i> = <i>mgh</i> = ${m.t} × 9,81 × ${H.f(hh, 3)} = ${H.f(m.v * 9.81 * hh, 3)} J`, `<i>P</i> = <i>W</i>/<i>t</i> = ${H.f(P, 3)} W`]) }; } },
    { id: 'g-pt', titel: '(P,t)-diagram: energie', steun: ['b-ept'], gen(H) {
        const Pm = H.kies([20, 30, 40, 50]), t1 = H.kies([5, 10]), t2 = t1 + H.kies([15, 20, 25]), t3 = t2 + H.kies([5, 10]);
        const E = (0.5 * Pm * t1 + Pm * (t2 - t1) + 0.5 * Pm * (t3 - t2)) * 1000, sig = 2;
        const fig = H.svgGrafiek({ x: { max: 50, stap: 2.5, lab: 't (s)', elke: 4 }, y: { max: 60, stap: 5, lab: 'P (kW)', elke: 2 }, lijnen: [[[0, 0], [t1, Pm], [t2, Pm], [t3, 0]]], vul: t3 });
        return { tekst: `Een elektromotor van een liftinstallatie levert het vermogen dat in het diagram staat.<br>Bepaal hoeveel energie de motor in totaal levert.`, fig, antw: E, dim: 'E', sig, eenheid: H.kies(['kJ', 'MJ']),
          uitleg: H.uitw(['(<i>P</i>,<i>t</i>)-diagram'], '<i>E</i>', ['<i>E</i> = oppervlakte onder de grafiek', `= ½·${Pm}·${t1} + ${Pm}·${t2 - t1} + ½·${Pm}·${t3 - t2} = ${H.f(E / 1000, 3)} kJ`]) }; } },
    { id: 'g-snelweg', titel: 'Vermogen en weerstand bij twee snelheden', steun: ['b-pfv'], gen(H) {
        const k = H.r(0.30, 0.45), v1 = H.n(80, 100, 2), v2 = H.n(110, 130, 2), Fr = H.n(150, 250, 2);
        const F1 = Fr.v + k * (v1.v / 3.6) ** 2, F2 = Fr.v + k * (v2.v / 3.6) ** 2; const P1 = F1 * v1.v / 3.6, P2 = F2 * v2.v / 3.6; const F1r = H.n(F1, F1, 2), F2r = H.n(F2, F2, 2);
        const dP = F2r.v * v2.v / 3.6 - F1r.v * v1.v / 3.6, sig = 2;
        const fig = `<table class="tab"><tr><th><i>v</i> (km h⁻¹)</th><th><i>F</i><sub>w,totaal</sub> (N)</th></tr><tr><td>${v1.t}</td><td>${F1r.t}</td></tr><tr><td>${v2.t}</td><td>${F2r.t}</td></tr></table>`;
        return { tekst: `In de tabel staat de totale weerstandskracht op een auto bij twee constante snelheden.<br>Bereken hoeveel groter het motorvermogen moet zijn bij ${v2.t} km h⁻¹ dan bij ${v1.t} km h⁻¹.`, fig, antw: dP, dim: 'P', sig, eenheid: 'kW',
          uitleg: H.uitw(['tabel'], 'Δ<i>P</i>', [`<i>P</i><sub>1</sub> = ${F1r.t} × ${H.f(v1.v / 3.6, 3)} = ${H.f(F1r.v * v1.v / 3.6, 3)} W`, `<i>P</i><sub>2</sub> = ${F2r.t} × ${H.f(v2.v / 3.6, 3)} = ${H.f(F2r.v * v2.v / 3.6, 3)} W`, `Δ<i>P</i> = ${H.f(dP, 3)} W`]) }; } },
    { id: 'g-waterpomp', titel: 'Pomp: water omhoog', steun: ['b-pet'], gen(H) {
        const V = H.n(100, 900, 2), h = H.n(3.0, 25, 2), t = H.n(2.0, 10, 2); const m = V.v, P = m * 9.81 * h.v / (t.v * 60), sig = 2;
        return { tekst: `Een pomp pompt ${V.t} liter water per ${t.t} minuten ${h.t} m omhoog. 1,0 liter water heeft een massa van 1,0 kg. Verwaarloos de snelheid van het water en alle verliezen.<br>Bereken het vermogen van de pomp.`, antw: P, dim: 'P', sig, eenheid: 'W',
          uitleg: H.uitw([`<i>m</i> = ${V.t} kg per ${t.t} min = ${H.f(t.v * 60, 2)} s`, `<i>h</i> = ${h.t} m`], '<i>P</i>', [`<i>E</i><sub>z</sub> = <i>mgh</i> = ${V.t} × 9,81 × ${h.t} = ${H.f(m * 9.81 * h.v, 3)} J`, `<i>P</i> = <i>E</i>/<i>t</i> = ${H.f(P, 3)} W`]) }; } },
    { id: 'g-et', titel: '(E,t)-diagram: steilheid', steun: ['b-pet'], gen(H) {
        const P = H.kies([1.5, 2.0, 2.5, 3.0, 4.0]), T = 40; const pts = [[0, 0], [T, P * T]];
        const fig = H.svgGrafiek({ x: { max: 50, stap: 2.5, lab: 't (s)', elke: 4 }, y: { max: 200, stap: 10, lab: 'E (kJ)', elke: 5 }, lijnen: [pts] });
        return { tekst: `Het diagram toont de energie die een waterkoker in de loop van de tijd omzet.<br>Bepaal het vermogen van de waterkoker.`, fig, antw: P * 1000, dim: 'P', sig: 2, eenheid: H.kies(['W', 'kW']), marge: 0.04,
          uitleg: H.uitw(['(<i>E</i>,<i>t</i>)-diagram: rechte lijn'], '<i>P</i>', ['<i>P</i> = steilheid = Δ<i>E</i>/Δ<i>t</i>', `= ${H.f(P * T, 3)} kJ / ${T} s = ${H.f(P, 2)} kW`]) }; } }
  ]}
  ]
};
})();
