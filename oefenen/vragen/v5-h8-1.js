/* Individueel oefenen – VWO 5 · H8 Energie · §8.1 Energieomzettingen
   Bron: Polaris natuurkunde vwo 5, blz. 70–75.

   Opbouw: vier sets
   1. theorie    – meerkeuze, letterlijk uit de tekst (begrippen, formules, eenheden)
   2. basis      – eenvoudige rekenvragen: één formule, wel omrekenen (sjablonen met willekeurige waarden)
   3. uitleg     – 'leg uit': tweetrapsvragen (antwoord + reden) en 'wat gebeurt er als'-vragen
   4. gevorderd  – lastige rekenvragen met diagrammen/tabellen en meerdere denkstappen

   Rekensjabloon: gen(H) geeft { tekst, fig?, antw (in SI), dim, sig, eenheid (de juiste eenheid in het keuzemenu), uitleg }.
   H = hulpfuncties uit oefenen.html (H.n, H.kies, H.f, H.uitw, ...).
   'steun' = basissjablonen die ingezet worden als een leerling twee keer achter elkaar vastloopt op een lastige vraag. */
window.OEFENSETS = window.OEFENSETS || {};
window.OEFENSETS['v5h8-1'] = {
  titel: '§8.1 Energieomzettingen',
  boek: 'Polaris vwo 5, §8.1 (blz. 70–71)',
  sets: [

  /* ═══════════════════ 1 · THEORIE ═══════════════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', type: 'mc',
    info: 'Begrippen, formules en eenheden die letterlijk in de tekst staan.',
    items: [
    { id: 't01', v: 'Wat is de eenheid van energie?', o: ['joule (J)', 'watt (W)', 'newton (N)', 'kilowatt (kW)'], a: 0,
      uitleg: 'De eenheid van energie is de joule (J).' },
    { id: 't02', v: 'Met welke formule bereken je de kinetische energie?', o: ['E<sub>k</sub> = ½<i>mv</i>²', 'E<sub>k</sub> = <i>mv</i>²', 'E<sub>k</sub> = ½<i>mv</i>', 'E<sub>k</sub> = <i>mgh</i>'], a: 0,
      uitleg: 'E<sub>k</sub> = ½<i>mv</i>²: de snelheid staat in het kwadraat en er staat een ½ voor.' },
    { id: 't03', v: 'Met welke formule bereken je de zwaarte-energie?', o: ['E<sub>z</sub> = <i>mgh</i>', 'E<sub>z</sub> = ½<i>mgh</i>', 'E<sub>z</sub> = <i>mg</i>/<i>h</i>', 'E<sub>z</sub> = ½<i>mh</i>²'], a: 0,
      uitleg: 'E<sub>z</sub> = <i>mgh</i>, met <i>g</i> = 9,81 m s⁻².' },
    { id: 't04', v: 'Met welke formule bereken je de veerenergie?', o: ['E<sub>v</sub> = ½<i>Cu</i>²', 'E<sub>v</sub> = <i>Cu</i>²', 'E<sub>v</sub> = ½<i>Cu</i>', 'E<sub>v</sub> = ½<i>mu</i>²'], a: 0,
      uitleg: 'E<sub>v</sub> = ½<i>Cu</i>², met <i>C</i> de veerconstante en <i>u</i> de uitrekking.' },
    { id: 't05', v: 'Wat is de eenheid van de veerconstante <i>C</i>?', o: ['N m⁻¹', 'N m', 'N', 'J m'], a: 0,
      uitleg: 'De veerconstante heeft de eenheid N m⁻¹ (newton per meter).' },
    { id: 't06', v: 'Waar staat de <i>u</i> voor in de formule voor veerenergie?', o: ['De uitrekking van de veer', 'De lengte van de veer', 'De snelheid van de veer', 'De massa aan de veer'], a: 0,
      uitleg: '<i>u</i> is de uitrekking in m: hoeveel langer de veer is dan in rust. Niet de totale lengte!' },
    { id: 't07', v: 'Welke waarde en eenheid heeft de valversnelling <i>g</i> in de formule E<sub>z</sub> = <i>mgh</i>?', o: ['9,81 m s⁻²', '9,81 m s⁻¹', '98,1 m s⁻²', '1,00 m s⁻²'], a: 0,
      uitleg: '<i>g</i> = 9,81 m s⁻².' },
    { id: 't08', v: 'Wat is <b>potentiële</b> energie volgens de tekst?', o: ['Energie die in een voorwerp is opgeslagen als gevolg van de plaats waar het voorwerp zich bevindt', 'Energie die een voorwerp heeft doordat het met een bepaalde snelheid ten opzichte van de grond beweegt', 'Energie die als warmte vrijkomt door weerstandskrachten', 'Energie die in brandstoffen en accu’s is opgeslagen en bij een chemische reactie vrijkomt'], a: 0,
      uitleg: 'Potentiële energie is opgeslagen energie door de plaats (of toestand) van een voorwerp, zoals zwaarte-energie.' },
    { id: 't09', v: 'Welke twee voorbeelden van potentiële energie noemt de tekst?', o: ['Zwaarte-energie en veerenergie', 'Kinetische energie en zwaarte-energie', 'Chemische energie en warmte', 'Veerenergie en kinetische energie'], a: 0,
      uitleg: 'Zwaarte-energie en veerenergie zijn allebei opgeslagen (potentiële) energie.' },
    { id: 't10', v: 'Van welke grootheden hangt de kinetische energie af?', o: ['Massa en snelheid', 'Massa en hoogte', 'Alleen de snelheid', 'Snelheid en hoogte'], a: 0,
      uitleg: 'E<sub>k</sub> = ½<i>mv</i>²: massa en snelheid.' },
    { id: 't11', v: 'Van welke grootheden van het voorwerp hangt de zwaarte-energie af?', o: ['Massa en hoogte', 'Alleen de hoogte', 'Massa en snelheid', 'Hoogte en snelheid'], a: 0,
      uitleg: 'E<sub>z</sub> = <i>mgh</i>: de massa en de hoogte (g is een constante).' },
    { id: 't12', v: 'Waarvan hangt de veerenergie af?', o: ['De uitrekking en de veerconstante', 'De massa en de uitrekking', 'Alleen de uitrekking', 'De lengte van de veer en de massa'], a: 0,
      uitleg: 'E<sub>v</sub> = ½<i>Cu</i>²: hoe groter de uitrekking en hoe groter de veerconstante, hoe meer veerenergie.' },
    { id: 't13', v: 'Welk symbool hoort bij chemische energie?', o: ['E<sub>ch</sub>', 'Q', 'E<sub>k</sub>', 'E<sub>c</sub>'], a: 0,
      uitleg: 'Chemische energie: E<sub>ch</sub>.' },
    { id: 't14', v: 'Welk symbool hoort bij warmte?', o: ['Q', 'W', 'E<sub>w</sub>', 'T'], a: 0,
      uitleg: 'Warmte geef je aan met Q.' },
    { id: 't15', v: 'Hoe schrijf je de wet van behoud van energie als formule?', o: ['ΣE<sub>in</sub> = ΣE<sub>uit</sub>', 'ΣE<sub>in</sub> > ΣE<sub>uit</sub>', 'E<sub>k</sub> = E<sub>z</sub>', 'ΣE<sub>in</sub> + ΣE<sub>uit</sub> = 0'], a: 0,
      uitleg: 'ΣE<sub>in</sub> = ΣE<sub>uit</sub>: de som van alle energie vóór de omzetting is gelijk aan de som erna.' },
    { id: 't16', v: 'Wat zegt de wet van behoud van energie?', o: ['Er komt nooit energie bij en er verdwijnt nooit energie', 'Bij elke omzetting gaat een deel van de energie verloren', 'De kinetische energie van een voorwerp blijft altijd gelijk', 'Energie kan alleen omgezet worden in warmte'], a: 0,
      uitleg: 'Energie wordt alleen omgezet in andere vormen; de totale hoeveelheid blijft gelijk.' },
    { id: 't17', v: 'In welke energievormen zet een lamp elektrische energie om?', o: ['Stralingsenergie en warmte', 'Kinetische energie en warmte', 'Chemische energie en stralingsenergie', 'Alleen stralingsenergie'], a: 0,
      uitleg: 'In een lamp wordt elektrische energie omgezet in stralingsenergie en warmte.' },
    { id: 't18', v: 'In welke energievormen wordt chemische energie in een voertuig omgezet?', o: ['Warmte en bewegingsenergie', 'Zwaarte-energie en veerenergie', 'Stralingsenergie en warmte', 'Alleen bewegingsenergie'], a: 0,
      uitleg: 'In voertuigen wordt chemische energie omgezet in warmte en bewegingsenergie.' },
    { id: 't19', v: 'Een karretje van een achtbaan gaat naar beneden. In welke vormen wordt de zwaarte-energie omgezet?', o: ['Kinetische energie en warmte', 'Alleen kinetische energie', 'Veerenergie en warmte', 'Chemische energie'], a: 0,
      uitleg: 'Naar beneden: E<sub>z</sub> → E<sub>k</sub> + Q. De warmte ontstaat door weerstandskrachten.' },
    { id: 't20', v: 'Waardoor ontstaat er warmte tijdens een rit in de achtbaan?', o: ['Door de weerstandskrachten van de baan', 'Doordat de zwaarte-energie verdwijnt', 'Doordat de snelheid toeneemt', 'Door de chemische energie van de karretjes'], a: 0,
      uitleg: 'De weerstandskrachten zorgen dat bewegingsenergie gedeeltelijk wordt omgezet in warmte.' },
    { id: 't21', v: 'Wat is een ander woord voor kinetische energie?', o: ['Bewegingsenergie', 'Zwaarte-energie', 'Stralingsenergie', 'Potentiële energie'], a: 0,
      uitleg: 'Alles wat snelheid heeft, bezit bewegingsenergie = kinetische energie.' },
    { id: 't22', v: 'Waarin is volgens de tekst chemische energie opgeslagen?', o: ['In brandstoffen en accu’s', 'In een uitgerekte veer', 'In water in een stuwmeer', 'In een bewegende auto'], a: 0,
      uitleg: 'Chemische energie zit in brandstoffen en accu’s.' },
    { id: 't23', v: 'Welke eenheid moet de snelheid hebben als je de formule E<sub>k</sub> = ½<i>mv</i>² gebruikt?', o: ['m s⁻¹', 'km h⁻¹', 'm s⁻²', 'm'], a: 0,
      uitleg: 'Gebruik altijd m s⁻¹. Een snelheid in km h⁻¹ deel je eerst door 3,6.' },
    { id: 't24', v: 'Waarom heeft water in een stuwmeer zwaarte-energie?', o: ['Omdat het veel hoger staat dan in het dal', 'Omdat het water in het meer langzaam stroomt', 'Omdat het warm is', 'Omdat het water als een veer tegen de dam duwt'], a: 0,
      uitleg: 'Het water heeft zwaarte-energie doordat het hoog staat: E<sub>z</sub> = <i>mgh</i>.' }
  ]},

  /* ═══════════════════ 2 · REKENEN BASIS ═══════════════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', type: 'reken',
    info: 'Eén formule invullen of omschrijven, met omrekenen van eenheden.',
    templates: [
    { id: 'b-ek', titel: 'E<sub>k</sub> berekenen', gen(H) {
        const o = H.kies([
          { wie: 'Een fietser met fiets', m: [70, 110, 2, 'kg'], v: [12, 30, 2, 'kmh'] },
          { wie: 'Een tennisbal', m: [55, 60, 2, 'g'], v: [20, 50, 2, 'ms'] },
          { wie: 'Een auto', m: [800, 1600, 2, 'kg'], v: [30, 120, 2, 'kmh'] },
          { wie: 'Een hockeybal', m: [150, 170, 3, 'g'], v: [10, 30, 2, 'ms'] },
          { wie: 'Een hardloper', m: [55, 85, 2, 'kg'], v: [3.0, 8.0, 2, 'ms'] } ]);
        const m = H.n(o.m[0], o.m[1], o.m[2]), v = H.n(o.v[0], o.v[1], o.v[2]);
        const mk = o.m[3] === 'g' ? m.v / 1000 : m.v, vs = o.v[3] === 'kmh' ? v.v / 3.6 : v.v;
        const E = 0.5 * mk * vs * vs, sig = Math.min(m.s, v.s), eh = E > 2e4 ? 'kJ' : 'J';
        return { tekst: `${o.wie} heeft een massa van ${m.t} ${o.m[3]} en een snelheid van ${v.t} ${o.v[3] === 'kmh' ? 'km h⁻¹' : 'm s⁻¹'}.<br>Bereken de kinetische energie.`,
          antw: E, dim: 'E', sig, eenheid: eh,
          uitleg: H.uitw([`<i>m</i> = ${m.t} ${o.m[3]}${o.m[3] === 'g' ? ' = ' + H.f(mk, m.s) + ' kg' : ''}`, `<i>v</i> = ${v.t} ${o.v[3] === 'kmh' ? 'km h⁻¹ = ' + H.f(vs, v.s + 1) + ' m s⁻¹' : 'm s⁻¹'}`],
            'E<sub>k</sub>', [`E<sub>k</sub> = ½<i>mv</i>² = ½ × ${H.f(mk, m.s)} × ${H.f(vs, v.s + 1)}² = ${H.f(E, sig + 1)} J`], E, sig, eh) }; } },

    { id: 'b-v', titel: '<i>v</i> uit E<sub>k</sub>', gen(H) {
        const o = H.kies([{ wie: 'Een scooter met berijder', m: [120, 180, 2], E: [5e3, 2e4, 2] }, { wie: 'Een voetbal', m: [0.40, 0.45, 2], E: [50, 400, 2] }, { wie: 'Een vrachtwagen', m: [8000, 30000, 2], E: [5e5, 3e6, 2] }, { wie: 'Een skeeleraar', m: [50, 90, 2], E: [800, 3000, 2] }]);
        const m = H.n(o.m[0], o.m[1], o.m[2]), E = H.n(o.E[0], o.E[1], o.E[2]);
        const v = Math.sqrt(2 * E.v / m.v), sig = Math.min(m.s, E.s), eh = H.kies(['m s⁻¹', 'm s⁻¹', 'km h⁻¹']);
        return { tekst: `${o.wie} heeft een massa van ${m.t} kg en een kinetische energie van ${E.t} J.<br>Bereken de snelheid.`,
          antw: v, dim: 'v', sig, eenheid: eh,
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `E<sub>k</sub> = ${E.t} J`], '<i>v</i>',
            [`E<sub>k</sub> = ½<i>mv</i>² → <i>v</i> = √(2E<sub>k</sub>/<i>m</i>)`, `<i>v</i> = √(2 × ${E.t} / ${m.t}) = ${H.f(v, sig + 1)} m s⁻¹`].concat(eh === 'km h⁻¹' ? [`${H.f(v, sig + 1)} × 3,6 = ${H.f(v * 3.6, sig + 1)} km h⁻¹`] : []), v, sig, eh) }; } },

    { id: 'b-mk', titel: '<i>m</i> uit E<sub>k</sub>', gen(H) {
        const o = H.kies([{ wie: 'Een golfbal', v: [40, 70, 2], m: [0.044, 0.047, 2], eh: 'g' }, { wie: 'Een kogelstoter gooit een kogel; de kogel', v: [10, 14, 2], m: [4, 7.3, 2], eh: 'kg' }, { wie: 'Een zwaluw', v: [8, 20, 2], m: [0.017, 0.022, 2], eh: 'g' }, { wie: 'Een paard', v: [5, 15, 2], m: [400, 700, 2], eh: 'kg' }]);
        const v = H.n(o.v[0], o.v[1], o.v[2]), m0 = H.n(o.m[0], o.m[1], o.m[2]);
        const E = H.n(0.5 * m0.v * v.v * v.v, 0.5 * m0.v * v.v * v.v, 2);
        const m = 2 * E.v / (v.v * v.v), sig = Math.min(v.s, E.s);
        return { tekst: `${o.wie} heeft een snelheid van ${v.t} m s⁻¹ en een kinetische energie van ${E.t} J.<br>Bereken de massa.`,
          antw: m, dim: 'm', sig, eenheid: o.eh,
          uitleg: H.uitw([`<i>v</i> = ${v.t} m s⁻¹`, `E<sub>k</sub> = ${E.t} J`], '<i>m</i>',
            [`E<sub>k</sub> = ½<i>mv</i>² → <i>m</i> = 2E<sub>k</sub>/<i>v</i>²`, `<i>m</i> = 2 × ${E.t} / ${v.t}² = ${H.f(m, sig + 1)} kg`].concat(o.eh === 'g' ? [`= ${H.f(m * 1000, sig + 1)} g`] : []), m, sig, o.eh) }; } },

    { id: 'b-ez', titel: 'E<sub>z</sub> berekenen', gen(H) {
        const o = H.kies([{ wie: 'Een bloempot', m: [1.5, 6, 2, 'kg'], h: [2, 12, 2, 'm'] }, { wie: 'Een appel', m: [120, 250, 2, 'g'], h: [150, 450, 2, 'cm'] }, { wie: 'Een klimmer', m: [55, 90, 2, 'kg'], h: [8, 40, 2, 'm'] }, { wie: 'Een pakket van een drone', m: [500, 2500, 2, 'g'], h: [20, 80, 2, 'm'] }]);
        const m = H.n(o.m[0], o.m[1], o.m[2]), h = H.n(o.h[0], o.h[1], o.h[2]);
        const mk = o.m[3] === 'g' ? m.v / 1000 : m.v, hm = o.h[3] === 'cm' ? h.v / 100 : h.v;
        const E = mk * 9.81 * hm, sig = Math.min(m.s, h.s), eh = E > 2e4 ? 'kJ' : 'J';
        return { tekst: `${o.wie} met een massa van ${m.t} ${o.m[3]} bevindt zich ${h.t} ${o.h[3]} boven de grond (<i>g</i> = 9,81 m s⁻²).<br>Bereken de zwaarte-energie ten opzichte van de grond.`,
          antw: E, dim: 'E', sig, eenheid: eh,
          uitleg: H.uitw([`<i>m</i> = ${m.t} ${o.m[3]}${o.m[3] === 'g' ? ' = ' + H.f(mk, m.s) + ' kg' : ''}`, `<i>h</i> = ${h.t} ${o.h[3]}${o.h[3] === 'cm' ? ' = ' + H.f(hm, h.s) + ' m' : ''}`, '<i>g</i> = 9,81 m s⁻²'],
            'E<sub>z</sub>', [`E<sub>z</sub> = <i>mgh</i> = ${H.f(mk, m.s)} × 9,81 × ${H.f(hm, h.s)} = ${H.f(E, sig + 1)} J`], E, sig, eh) }; } },

    { id: 'b-h', titel: '<i>h</i> uit E<sub>z</sub>', gen(H) {
        const o = H.kies([{ wie: 'Een boek', m: [0.4, 1.5, 2], h: [0.8, 2.2] }, { wie: 'Een parachutist', m: [60, 95, 2], h: [800, 3500] }, { wie: 'Een bal', m: [0.40, 0.60, 2], h: [1.5, 6] }, { wie: 'Een lift met inzittenden', m: [600, 1200, 2], h: [10, 60] }]);
        const m = H.n(o.m[0], o.m[1], o.m[2]); const E = H.n(m.v * 9.81 * o.h[0], m.v * 9.81 * o.h[1], H.kies([2, 3]));
        const h = E.v / (m.v * 9.81), sig = Math.min(m.s, E.s, 3), eh = h < 1 ? H.kies(['cm', 'm']) : h > 1000 ? H.kies(['m', 'km']) : 'm';
        return { tekst: `${o.wie} heeft een massa van ${m.t} kg en een zwaarte-energie van ${E.t} J ten opzichte van de grond. Gebruik <i>g</i> = 9,81 m s⁻².<br>Bereken de hoogte.`,
          antw: h, dim: 'L', sig, eenheid: eh,
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `E<sub>z</sub> = ${E.t} J`, '<i>g</i> = 9,81 m s⁻²'], '<i>h</i>',
            [`E<sub>z</sub> = <i>mgh</i> → <i>h</i> = E<sub>z</sub> / (<i>mg</i>)`, `<i>h</i> = ${E.t} / (${m.t} × 9,81) = ${H.f(h, sig + 1)} m`], h, sig, eh) }; } },

    { id: 'b-mz', titel: '<i>m</i> uit E<sub>z</sub>', gen(H) {
        const h = H.n(2, 30, 2), m0 = H.kies([[0.2, 2, 'g'], [5, 80, 'kg']]); const mr = H.r(m0[0], m0[1]);
        const E = H.n(mr * 9.81 * h.v, mr * 9.81 * h.v, H.kies([2, 3])); const m = E.v / (9.81 * h.v), sig = Math.min(h.s, E.s);
        return { tekst: `Een voorwerp ligt ${h.t} m boven de grond en heeft daar een zwaarte-energie van ${E.t} J (<i>g</i> = 9,81 m s⁻²).<br>Bereken de massa van het voorwerp.`,
          antw: m, dim: 'm', sig, eenheid: m0[2],
          uitleg: H.uitw([`<i>h</i> = ${h.t} m`, `E<sub>z</sub> = ${E.t} J`, '<i>g</i> = 9,81 m s⁻²'], '<i>m</i>', [`<i>m</i> = E<sub>z</sub> / (<i>gh</i>) = ${E.t} / (9,81 × ${h.t}) = ${H.f(m, sig + 1)} kg`].concat(m0[2] === 'g' ? [`= ${H.f(m * 1000, sig + 1)} g`] : []), m, sig, m0[2]) }; } },

    { id: 'b-ev', titel: 'E<sub>v</sub> berekenen', gen(H) {
        const o = H.kies([{ wie: 'Een veer in een speelgoedpistool', C: [150, 600, 2], u: [2.0, 6.0, 2, 'cm'] }, { wie: 'Een trampoline (als veer)', C: [2000, 6000, 2], u: [20, 60, 2, 'cm'] }, { wie: 'Een veer in een pen', C: [50, 200, 2], u: [3.0, 9.0, 2, 'mm'] }, { wie: 'Een boog', C: [180, 400, 2], u: [0.30, 0.60, 2, 'm'] }]);
        const C = H.n(o.C[0], o.C[1], o.C[2]), u = H.n(o.u[0], o.u[1], o.u[2]);
        const um = u.v / ({ cm: 100, mm: 1000, m: 1 })[o.u[3]], E = 0.5 * C.v * um * um, sig = Math.min(C.s, u.s), eh = E < 0.1 ? 'mJ' : 'J';
        return { tekst: `${o.wie} heeft een veerconstante van ${C.t} N m⁻¹ en wordt ${u.t} ${o.u[3]} ingedrukt of uitgerekt.<br>Bereken de veerenergie.`,
          antw: E, dim: 'E', sig, eenheid: eh,
          uitleg: H.uitw([`<i>C</i> = ${C.t} N m⁻¹`, `<i>u</i> = ${u.t} ${o.u[3]}${o.u[3] !== 'm' ? ' = ' + H.f(um, u.s) + ' m' : ''}`], 'E<sub>v</sub>',
            [`E<sub>v</sub> = ½<i>Cu</i>² = ½ × ${C.t} × ${H.f(um, u.s)}² = ${H.f(E, sig + 1)} J`], E, sig, eh) }; } },

    { id: 'b-u', titel: '<i>u</i> uit E<sub>v</sub>', gen(H) {
        const C = H.n(100, 900, 2), ur = H.r(0.02, 0.15); const E = H.n(0.5 * C.v * ur * ur, 0.5 * C.v * ur * ur, 2);
        const u = Math.sqrt(2 * E.v / C.v), sig = Math.min(C.s, E.s), eh = H.kies(['cm', 'cm', 'm', 'mm']);
        return { tekst: `Een veer met een veerconstante van ${C.t} N m⁻¹ heeft ${E.t} J veerenergie.<br>Bereken de uitrekking van de veer.`,
          antw: u, dim: 'L', sig, eenheid: eh,
          uitleg: H.uitw([`<i>C</i> = ${C.t} N m⁻¹`, `E<sub>v</sub> = ${E.t} J`], '<i>u</i>', [`E<sub>v</sub> = ½<i>Cu</i>² → <i>u</i> = √(2E<sub>v</sub>/<i>C</i>)`, `<i>u</i> = √(2 × ${E.t} / ${C.t}) = ${H.f(u, sig + 1)} m`], u, sig, eh) }; } },

    { id: 'b-c', titel: '<i>C</i> uit E<sub>v</sub>', gen(H) {
        const u = H.n(2.0, 12, 2), Cr = H.r(100, 1500); const um = u.v / 100; const E = H.n(0.5 * Cr * um * um, 0.5 * Cr * um * um, 2);
        const C = 2 * E.v / (um * um), sig = Math.min(u.s, E.s);
        return { tekst: `Een veer wordt ${u.t} cm uitgerekt. Er is dan ${E.t} J veerenergie in de veer opgeslagen.<br>Bereken de veerconstante.`,
          antw: C, dim: 'C', sig, eenheid: 'N m⁻¹',
          uitleg: H.uitw([`<i>u</i> = ${u.t} cm = ${H.f(um, u.s)} m`, `E<sub>v</sub> = ${E.t} J`], '<i>C</i>', [`E<sub>v</sub> = ½<i>Cu</i>² → <i>C</i> = 2E<sub>v</sub>/<i>u</i>²`, `<i>C</i> = 2 × ${E.t} / ${H.f(um, u.s)}² = ${H.f(C, sig + 1)} N m⁻¹`], C, sig, 'N m⁻¹') }; } },

    { id: 'b-q', titel: 'Warmte bij remmen', gen(H) {
        const o = H.kies([{ wie: 'Een auto', m: [900, 1600, 2], v: [30, 100, 2] }, { wie: 'Een fietser (met fiets)', m: [70, 110, 2], v: [15, 30, 2] }, { wie: 'Een trein', m: [1.0e5, 4.0e5, 2], v: [60, 140, 2] }]);
        const m = H.n(o.m[0], o.m[1], o.m[2]), v = H.n(o.v[0], o.v[1], o.v[2]); const vs = v.v / 3.6;
        const Q = 0.5 * m.v * vs * vs, sig = Math.min(m.s, v.s), eh = Q > 1e6 ? 'MJ' : 'kJ';
        return { tekst: `${o.wie} met een massa van ${m.t} kg rijdt ${v.t} km h⁻¹ en remt af tot stilstand. Alle bewegingsenergie wordt daarbij omgezet in warmte.<br>Bereken hoeveel warmte er vrijkomt.`,
          antw: Q, dim: 'E', sig, eenheid: eh,
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>v</i> = ${v.t} km h⁻¹ = ${H.f(vs, v.s + 1)} m s⁻¹`], 'Q', [`Alle E<sub>k</sub> wordt warmte: Q = E<sub>k</sub> = ½<i>mv</i>²`, `Q = ½ × ${m.t} × ${H.f(vs, v.s + 1)}² = ${H.f(Q, sig + 1)} J`], Q, sig, eh) }; } }
  ]},

  /* ═══════════════════ 3 · LEG UIT ═══════════════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', type: 'mc',
    info: 'Redeneren: kies het goede antwoord én de goede reden.',
    items: [
    { id: 'u01', v: 'Een karretje rijdt twee keer zo snel als eerst. De massa blijft gelijk. Wat gebeurt er met de kinetische energie?', o: ['Die wordt 4× zo groot', 'Die wordt 2× zo groot', 'Die blijft gelijk', 'Die wordt √2× zo groot'], a: 0,
      fb: [null, 'De snelheid staat in het kwadraat: (2)² = 4.', 'E<sub>k</sub> hangt wél van de snelheid af.', 'Je hebt de wortel genomen, maar v staat in het kwadraat: 2² = 4.'],
      uitleg: 'E<sub>k</sub> = ½<i>mv</i>². Als <i>v</i> 2× zo groot wordt, wordt <i>v</i>² 2² = 4× zo groot.' },
    { id: 'u02', v: 'Een vrachtwagen is twee keer zo zwaar als een andere vrachtwagen en rijdt even snel. Hoe verhouden de kinetische energieën zich?', o: ['De zware heeft 2× zoveel', 'De zware heeft 4× zoveel', 'Ze hebben evenveel', 'De zware heeft √2× zoveel'], a: 0,
      fb: [null, 'Alleen de snelheid staat in het kwadraat, de massa niet.', 'E<sub>k</sub> is evenredig met de massa.', 'E<sub>k</sub> is recht evenredig met <i>m</i>.'],
      uitleg: 'E<sub>k</sub> = ½<i>mv</i>²: <i>m</i> 2× zo groot → E<sub>k</sub> 2× zo groot.' },
    { id: 'u03', v: 'Je tilt een doos naar een plank die 3× zo hoog is als de eerste plank. Wat gebeurt er met de zwaarte-energie (t.o.v. de vloer)?', o: ['3× zo groot', '9× zo groot', 'Gelijk', '√3× zo groot'], a: 0,
      fb: [null, 'De hoogte staat niet in het kwadraat in E<sub>z</sub> = <i>mgh</i>.', 'E<sub>z</sub> hangt af van de hoogte.', 'E<sub>z</sub> is recht evenredig met <i>h</i>.'],
      uitleg: 'E<sub>z</sub> = <i>mgh</i> is recht evenredig met <i>h</i>: 3× zo hoog → 3× zoveel zwaarte-energie.' },
    { id: 'u04', v: 'Je rekt een veer twee keer zo ver uit. Wat gebeurt er met de veerenergie?', o: ['4× zo groot', '2× zo groot', 'Gelijk, want het is dezelfde veer', '½× zo groot'], a: 0,
      fb: [null, 'De uitrekking staat in het kwadraat.', 'De veerconstante blijft gelijk, maar de uitrekking verandert.', 'Meer uitrekken geeft juist meer energie.'],
      uitleg: 'E<sub>v</sub> = ½<i>Cu</i>²: <i>u</i> 2× zo groot → <i>u</i>² 4× zo groot.' },
    { id: 'u05', v: 'Twee veren worden even ver uitgerekt. Veer B heeft een twee keer zo grote veerconstante als veer A. Welke veer heeft de meeste veerenergie?', o: ['Veer B, 2× zoveel als A', 'Veer B, 4× zoveel als A', 'Ze hebben evenveel', 'Veer A, want die is slapper'], a: 0,
      fb: [null, 'Alleen <i>u</i> staat in het kwadraat, <i>C</i> niet.', 'E<sub>v</sub> hangt ook af van <i>C</i>.', 'Een stuggere veer slaat bij dezelfde uitrekking méér energie op.'],
      uitleg: 'E<sub>v</sub> = ½<i>Cu</i>² is recht evenredig met <i>C</i>.' },
    { id: 'u06', v: 'Een steen valt zonder luchtweerstand van een hoogte <i>h</i>. Je laat hem nu vallen van 4<i>h</i>. Wat gebeurt er met de snelheid vlak boven de grond?', o: ['2× zo groot', '4× zo groot', '16× zo groot', 'Gelijk'], a: 0,
      fb: [null, 'E<sub>k</sub> wordt 4× zo groot, maar <i>v</i> staat in het kwadraat: v wordt √4 = 2× zo groot.', 'Je hebt gekwadrateerd in plaats van de wortel genomen.', 'Van grotere hoogte is er meer zwaarte-energie, dus meer E<sub>k</sub>.'],
      uitleg: '<i>mgh</i> = ½<i>mv</i>² → <i>v</i> = √(2<i>gh</i>). 4× zo hoog → √4 = 2× zo snel.' },
    { id: 'u07', type: 'twee', v: 'Een zware en een lichte bal worden tegelijk van 2,0 m hoogte losgelaten. Er is geen luchtweerstand.<br><b>Welke bal heeft vlak boven de grond de grootste snelheid?</b>',
      o1: ['De zware bal', 'De lichte bal', 'Ze zijn even snel'], a1: 2,
      o2: ['In <i>mgh</i> = ½<i>mv</i>² valt de massa weg: <i>v</i> = √(2<i>gh</i>)', 'De zware bal heeft meer zwaarte-energie, dus ook meer snelheid', 'Op de zware bal werkt een grotere zwaartekracht, dus versnelt hij meer', 'De lichte bal heeft minder massa en komt daardoor sneller op gang'], a2: 0,
      fb2: [null, 'De zware bal heeft wel meer E<sub>z</sub>, maar heeft die ook nodig voor dezelfde snelheid: E<sub>k</sub> is ook evenredig met <i>m</i>.', 'Grotere zwaartekracht, maar ook grotere massa om te versnellen: dat compenseert precies.', 'Zonder luchtweerstand speelt de massa geen rol.'],
      uitleg: 'E<sub>z</sub> = E<sub>k</sub> → <i>mgh</i> = ½<i>mv</i>² → <i>v</i> = √(2<i>gh</i>). De massa valt weg: beide ballen zijn even snel.' },
    { id: 'u08', type: 'twee', v: 'Een stuiterbal wordt losgelaten en stuitert. Na de stuit komt hij minder hoog dan het punt waar hij werd losgelaten.<br><b>Is dit in strijd met de wet van behoud van energie?</b>',
      o1: ['Ja', 'Nee'], a1: 1,
      o2: ['Een deel van de energie wordt omgezet in warmte (bij het indeuken en door luchtweerstand)', 'Een deel van de energie verdwijnt bij de botsing met de grond, dus is er daarna minder energie', 'De zwaarte-energie wordt veerenergie die na de stuit in de ingedeukte bal opgeslagen blijft', 'De bal verliest massa bij de stuit'], a2: 0,
      fb2: [null, 'Energie verdwijnt nooit: dat is precies de wet van behoud van energie.', 'De veerenergie wordt bij het uitdeuken weer omgezet in kinetische energie; alleen een deel wordt warmte.', 'De massa blijft gelijk.'],
      uitleg: 'De totale energie blijft gelijk, maar een deel wordt omgezet in warmte. Er blijft minder over voor zwaarte-energie, dus de bal komt minder hoog.' },
    { id: 'u09', type: 'twee', v: 'Bij een achtbaan ligt de tweede top altijd lager dan de eerste top.<br><b>Kan een achtbaan zonder aandrijving over een tweede top die even hoog is als de eerste?</b>',
      o1: ['Ja', 'Nee'], a1: 1,
      o2: ['Door de weerstandskrachten wordt een deel van de energie warmte, dus is er te weinig energie voor dezelfde hoogte', 'De zwaarte-energie van de eerste top verdwijnt tijdens de afdaling, dus moet het karretje onderaan met nieuwe energie beginnen', 'Het karretje wordt lichter tijdens de rit', 'De kinetische energie is onderaan kleiner dan de zwaarte-energie bovenaan was, omdat het karretje onderweg massa kwijtraakt'], a2: 0,
      fb2: [null, 'Energie verdwijnt niet; ze wordt omgezet.', 'De massa blijft gelijk.', 'Onderaan is de kinetische energie juist het grootst.'],
      uitleg: 'E<sub>z,1</sub> = E<sub>z,2</sub> + E<sub>k</sub> + Q. Omdat Q > 0, is E<sub>z,2</sub> kleiner: de tweede top moet lager liggen.' },
    { id: 'u10', type: 'twee', v: 'Een noordpool en een zuidpool van twee magneten trekken elkaar aan. Als je ze loslaat, schieten ze naar elkaar toe.<br><b>Is magnetische energie een vorm van potentiële energie?</b>',
      o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De energie is opgeslagen door de plaats van de magneten ten opzichte van elkaar', 'De magneten bewegen naar elkaar toe, dus de energie is een vorm van bewegingsenergie', 'De energie komt vrij als warmte', 'Alleen zwaarte-energie en veerenergie hangen af van de plaats en zijn dus potentieel'], a2: 0,
      fb2: [null, 'Ze bewegen pas ná het loslaten; vóór het loslaten is de energie opgeslagen.', 'De energie wordt eerst omgezet in kinetische energie.', 'De tekst noemt dit als voorbeelden, maar de definitie is breder.'],
      uitleg: 'Potentiële energie is opgeslagen energie door de plaats. Net als bij zwaarte-energie wordt de opgeslagen energie omgezet in kinetische energie als je loslaat.' },
    { id: 'u11', type: 'twee', v: 'Twee magneten die elkaar aantrekken (N bij Z) komen dichter bij elkaar.<br><b>Wat gebeurt er met de magnetische energie?</b>',
      o1: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk'], a1: 1,
      o2: ['Bij het naar elkaar toe bewegen wordt magnetische energie omgezet in kinetische energie', 'De aantrekkende kracht wordt groter als ze dichterbij komen, dus de magnetische energie ook', 'Magnetische energie hangt af van de sterkte van de magneten en niet van hun onderlinge afstand', 'De magneten worden zwakker als ze bewegen'], a2: 0,
      fb2: [null, 'Een grotere kracht betekent niet meer opgeslagen energie. Vergelijk met vallen: de zwaartekracht trekt omlaag en E<sub>z</sub> neemt af.', 'Dan zouden ze niet vanzelf naar elkaar toe bewegen.', 'De magneten blijven even sterk.'],
      uitleg: 'Vergelijk met een vallende steen: de steen beweegt in de richting van de kracht en E<sub>z</sub> neemt af. De magneten bewegen naar elkaar toe en de magnetische energie neemt af.' },
    { id: 'u12', type: 'twee', v: 'Een treintje rijdt door een looping (zie opgave 10 in je boek). Ineke beweert: de <b>voorste</b> wagon gaat met een grotere snelheid door het hoogste punt dan de <b>middelste</b> wagon.<br><b>Heeft Ineke gelijk?</b>',
      o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Met de voorste wagon bovenin zit het zwaartepunt van de trein lager dan met de middelste bovenin; dan is er meer <i>E</i><sub>k</sub>', 'De voorste wagon wordt door de rest van de trein omhoog geduwd en krijgt daardoor extra kinetische energie in het hoogste punt', 'Alle wagons hebben bovenin dezelfde hoogte en dus dezelfde zwaarte-energie, dus gaan ze daar met dezelfde snelheid doorheen', 'De voorste wagon heeft de minste luchtweerstand'], a2: 0,
      fb2: [null, 'De wagons zitten aan elkaar vast en hebben steeds dezelfde snelheid. Het gaat om het zwaartepunt van de hele trein.', 'Kijk naar de hele trein: wanneer is de zwaarte-energie van de hele trein het grootst?', 'Luchtweerstand verwaarlozen we hier; het verschil komt door het zwaartepunt.'],
      uitleg: 'De hele trein heeft één snelheid. Die is het kleinst als het zwaartepunt het hoogst is: als de middelste wagon bovenin zit. Als de voorste wagon bovenin is, zit het zwaartepunt lager → meer E<sub>k</sub> → grotere snelheid.' },
    { id: 'u13', type: 'twee', v: 'Zelfde looping. Rob beweert: de <b>achterste</b> wagon gaat met een grotere snelheid door het hoogste punt dan de <b>middelste</b> wagon.<br><b>Heeft Rob gelijk?</b>',
      o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Als de achterste wagon bovenin is, zit het zwaartepunt van de trein lager dan als de middelste bovenin is', 'De achterste wagon komt als laatste boven en heeft door de voorste wagons al de meeste vaart opgebouwd', 'De achterste wagon heeft door de weerstand onderweg de meeste energie verloren en gaat juist het langzaamst', 'Alle wagons hebben dezelfde snelheid bovenin'], a2: 0,
      fb2: [null, 'Alle wagons hebben op elk moment dezelfde snelheid; het gaat om de stand van de hele trein.', 'Over één looping is het effect van weerstand klein; het verschil komt door het zwaartepunt.', 'Op hetzelfde moment wel, maar niet op verschillende momenten in de looping.'],
      uitleg: 'De trein is het langzaamst als het zwaartepunt het hoogst is (middelste wagon bovenin). Als de achterste wagon bovenin is, ligt het zwaartepunt lager → de trein is sneller.' },
    { id: 'u14', type: 'twee', v: 'Je trekt de pees van een boog verder naar achteren.<br><b>Wat gebeurt er met de snelheid van de pijl bij het loslaten?</b>',
      o1: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk'], a1: 0,
      o2: ['Er is meer veerenergie opgeslagen, die wordt omgezet in meer kinetische energie', 'De pijl ligt verder naar achteren en krijgt daardoor meer zwaarte-energie mee', 'De veerconstante van de boog wordt groter als je de pees verder naar achteren trekt', 'De pijl heeft een langere aanloop en versnelt daardoor langer'], a2: 0,
      fb2: [null, 'De hoogte verandert nauwelijks; het gaat om veerenergie.', 'De veerconstante is een eigenschap van de boog en blijft gelijk; de uitrekking verandert.', 'Redeneer met energie: E<sub>v</sub> → E<sub>k</sub>.'],
      uitleg: 'E<sub>v</sub> = ½<i>Cu</i>²: grotere <i>u</i> → meer E<sub>v</sub> → meer E<sub>k</sub> → grotere snelheid.' },
    { id: 'u15', v: 'Een fietser remt af tot stilstand. Welke energieomzetting vindt plaats?', o: ['Kinetische energie → warmte', 'Chemische energie → kinetische energie', 'Kinetische energie → zwaarte-energie', 'Warmte → kinetische energie'], a: 0,
      fb: [null, 'Dat gebeurt bij het trappen, niet bij het remmen.', 'De fietser gaat niet omhoog.', 'Andersom: de remmen worden warm.'],
      uitleg: 'Door de wrijving in de remmen wordt de bewegingsenergie omgezet in warmte.' },
    { id: 'u16', type: 'twee', v: 'Een auto rijdt met <b>constante snelheid</b> een helling af en remt daarbij voortdurend.<br><b>Welke energieomzetting vindt plaats?</b>',
      o1: ['Zwaarte-energie → warmte', 'Zwaarte-energie → kinetische energie', 'Kinetische energie → warmte', 'Kinetische energie → zwaarte-energie'], a1: 0,
      o2: ['De snelheid is constant, dus E<sub>k</sub> verandert niet; de afname van E<sub>z</sub> wordt helemaal warmte', 'Bij een helling naar beneden wordt <i>E</i><sub>z</sub> altijd omgezet in <i>E</i><sub>k</sub>, ook als de auto daarbij remt', 'De auto remt voortdurend, dus de kinetische energie neemt af en wordt omgezet in warmte', 'De auto gaat omlaag, dus E<sub>z</sub> neemt toe'], a2: 0,
      fb1: [null, 'Dan zou de snelheid toenemen, maar die is constant.', 'E<sub>k</sub> blijft gelijk, want de snelheid is constant.', 'De auto gaat naar beneden, dus E<sub>z</sub> neemt af.'],
      fb2: [null, 'Alleen als er geen weerstand is.', 'E<sub>k</sub> neemt niet af: de snelheid is constant.', 'Lager = minder E<sub>z</sub>.'],
      uitleg: 'ΣE<sub>in</sub> = ΣE<sub>uit</sub>: E<sub>k</sub> blijft gelijk, dus de afname van E<sub>z</sub> = de warmte Q.' },
    { id: 'u17', type: 'twee', v: 'Een bal wordt recht omhoog gegooid (geen luchtweerstand).<br><b>Hoe groot is de kinetische energie in het hoogste punt?</b>',
      o1: ['Nul', 'Maximaal', 'Gelijk aan de kinetische energie bij het loslaten'], a1: 0,
      o2: ['In het hoogste punt is de snelheid 0, alle E<sub>k</sub> is omgezet in E<sub>z</sub>', 'In het hoogste punt is <i>E</i><sub>z</sub> het grootst, en dus ook <i>E</i><sub>k</sub>', 'De energie blijft behouden, dus <i>E</i><sub>k</sub> is overal even groot als onderaan', 'De zwaartekracht is in het hoogste punt nul'], a2: 0,
      fb2: [null, 'De totale energie is overal even groot; de verdeling verandert.', 'De totale energie blijft behouden, niet de kinetische energie.', 'De zwaartekracht werkt altijd.'],
      uitleg: 'Bij recht omhoog is <i>v</i> = 0 in het hoogste punt, dus E<sub>k</sub> = 0. Alle energie is dan zwaarte-energie.' },
    { id: 'u18', v: 'Een karretje rolt van een helling. De eerste keer is de baan glad, de tweede keer zit er veel wrijving. Hoe is de snelheid onderaan de tweede keer?', o: ['Kleiner', 'Groter', 'Gelijk', 'Dat hangt van de massa af'], a: 0,
      fb: [null, 'Wrijving zet energie om in warmte; er blijft minder voor E<sub>k</sub>.', 'De hoogte is gelijk, maar er gaat meer energie naar warmte.', 'De massa valt weg; het verschil komt door de warmte.'],
      uitleg: 'E<sub>z</sub> = E<sub>k</sub> + Q. Meer wrijving → grotere Q → kleinere E<sub>k</sub> → kleinere snelheid.' },
    { id: 'u19', v: 'Een speelgoedraketje wordt met een veer recht omhoog geschoten. Je drukt de veer twee keer zo ver in. Hoe hoog komt het raketje nu (zonder luchtweerstand)?', o: ['4× zo hoog', '2× zo hoog', '√2× zo hoog', 'Even hoog'], a: 0,
      fb: [null, 'E<sub>v</sub> hangt af van <i>u</i>², en E<sub>z</sub> = <i>mgh</i> is evenredig met <i>h</i>.', 'Je hebt de wortel genomen, maar <i>h</i> is evenredig met E<sub>v</sub>, dus met <i>u</i>².', 'Meer veerenergie geeft meer zwaarte-energie bovenin.'],
      uitleg: '½<i>Cu</i>² = <i>mgh</i> → <i>h</i> is evenredig met <i>u</i>². 2× zo ver indrukken → 4× zo hoog.' },
    { id: 'u20', v: 'Een voorwerp valt zonder luchtweerstand. Halverwege de val is…', o: ['de helft van de zwaarte-energie omgezet in kinetische energie', 'de snelheid precies de helft van de snelheid vlak boven de grond', 'alle zwaarte-energie van het begin omgezet in kinetische energie', 'de kinetische energie nog nul'], a: 0,
      fb: [null, 'Halverwege is E<sub>k</sub> de helft van de eind-E<sub>k</sub>; omdat <i>v</i> in het kwadraat staat, is <i>v</i> dan ≈ 0,71× de eindsnelheid.', 'Dat is pas onderaan zo.', 'Het voorwerp heeft halverwege al snelheid.'],
      uitleg: 'Halverwege is de helft van de hoogte "gebruikt": ΔE<sub>z</sub> = ½E<sub>z,begin</sub> = E<sub>k</sub>.' }
  ]},

  /* ═══════════════════ 4 · REKENEN GEVORDERD ═══════════════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', type: 'reken',
    info: 'Meerdere denkstappen, diagrammen en tabellen.',
    templates: [
    { id: 'g-val', titel: 'Vrije val: eindsnelheid', steun: ['b-ez', 'b-v'], gen(H) {
        const o = H.kies([{ wie: 'Een dakpan', m: [2.0, 4.0, 2, 'kg'] }, { wie: 'Een kastanje', m: [8, 20, 2, 'g'] }, { wie: 'Een duiker springt van een duikplank; hij', m: [55, 85, 2, 'kg'] }]);
        const m = H.n(o.m[0], o.m[1], o.m[2]), h = H.n(2.0, 15, 2); const v = Math.sqrt(2 * 9.81 * h.v), sig = Math.min(h.s, 3), eh = H.kies(['m s⁻¹', 'km h⁻¹']);
        return { tekst: `${o.wie} (massa ${m.t} ${o.m[3]}) valt vanuit stilstand ${h.t} m naar beneden. Verwaarloos de luchtweerstand.<br>Bereken de snelheid vlak voordat hij de grond (of het water) raakt.`,
          antw: v, dim: 'v', sig, eenheid: eh,
          uitleg: H.uitw([`<i>h</i> = ${h.t} m`, `<i>m</i> = ${m.t} ${o.m[3]} (valt weg)`], '<i>v</i>',
            ['Alle E<sub>z</sub> wordt E<sub>k</sub>: <i>mgh</i> = ½<i>mv</i>² → <i>v</i> = √(2<i>gh</i>)', `<i>v</i> = √(2 × 9,81 × ${h.t}) = ${H.f(v, sig + 1)} m s⁻¹`].concat(eh === 'km h⁻¹' ? [`× 3,6 = ${H.f(v * 3.6, sig + 1)} km h⁻¹`] : []), v, sig, eh) }; } },

    { id: 'g-achtbaan', titel: 'Achtbaan: warmte', steun: ['b-ez', 'b-ek'], gen(H) {
        const m = H.n(1500, 4000, 2), h = H.n(20, 45, 2); const vmax = Math.sqrt(2 * 9.81 * h.v); const v = H.n(0.70 * vmax, 0.92 * vmax, 2);
        const Ez = m.v * 9.81 * h.v, Ek = 0.5 * m.v * v.v * v.v, Q = Ez - Ek, sig = Math.min(m.s, h.s, v.s);
        return { tekst: `De karretjes van een achtbaan dalen vanuit stilstand over een verticale afstand van ${h.t} m. De massa van de karretjes met passagiers is ${m.t} kg. Beneden is de snelheid ${v.t} m s⁻¹.<br>Bereken hoeveel warmte er tijdens de daling vrijkomt door de weerstandskrachten.`,
          antw: Q, dim: 'E', sig, eenheid: 'kJ',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>h</i> = ${h.t} m`, `<i>v</i> = ${v.t} m s⁻¹`], 'Q',
            ['ΣE<sub>in</sub> = ΣE<sub>uit</sub> → E<sub>z</sub> = E<sub>k</sub> + Q → Q = <i>mgh</i> − ½<i>mv</i>²', `E<sub>z</sub> = ${m.t} × 9,81 × ${h.t} = ${H.f(Ez, 4)} J`, `E<sub>k</sub> = ½ × ${m.t} × ${v.t}² = ${H.f(Ek, 4)} J`, `Q = ${H.f(Ez, 4)} − ${H.f(Ek, 4)} = ${H.f(Q, sig + 1)} J`], Q, sig, 'kJ') }; } },

    { id: 'g-helling', titel: 'Helling in procenten', steun: ['b-ez', 'b-v'], gen(H) {
        const p = H.int(6, 15), s = H.n(200, 900, 2); const h = p / 100 * s.v; const v = Math.sqrt(2 * 9.81 * h), sig = Math.min(s.s, 3), eh = H.kies(['m s⁻¹', 'km h⁻¹']);
        return { tekst: `Een weg heeft een helling van ${p}%: de hoogte verandert ${p} m per 100 m langs de weg. Een skeeleraar rolt vanuit stilstand ${s.t} m langs deze weg naar beneden. Verwaarloos alle weerstandskrachten.<br>Bereken de snelheid onderaan.`,
          fig: H.svgHelling(p),
          antw: v, dim: 'v', sig, eenheid: eh,
          uitleg: H.uitw([`helling = ${p}%`, `<i>s</i> = ${s.t} m`], '<i>v</i>',
            [`Hoogteverschil: <i>h</i> = ${p}/100 × ${s.t} = ${H.f(h, sig + 1)} m`, '<i>mgh</i> = ½<i>mv</i>² → <i>v</i> = √(2<i>gh</i>)', `<i>v</i> = √(2 × 9,81 × ${H.f(h, sig + 1)}) = ${H.f(v, sig + 1)} m s⁻¹`].concat(eh === 'km h⁻¹' ? [`× 3,6 = ${H.f(v * 3.6, sig + 1)} km h⁻¹`] : []), v, sig, eh) }; } },

    { id: 'g-veer-omhoog', titel: 'Veer schiet omhoog', steun: ['b-ev', 'b-h'], gen(H) {
        const C = H.n(200, 800, 2), u = H.n(2.0, 6.0, 2), m = H.n(10, 40, 2); const um = u.v / 100, mk = m.v / 1000;
        const h = 0.5 * C.v * um * um / (mk * 9.81), sig = Math.min(C.s, u.s, m.s), eh = H.kies(['m', 'cm']);
        return { tekst: `In een speelgoedlanceerder zit een veer met een veerconstante van ${C.t} N m⁻¹. De veer wordt ${u.t} cm ingedrukt. Daarmee wordt een balletje van ${m.t} g recht omhoog geschoten. Verwaarloos de luchtweerstand en de massa van de veer.<br>Bereken hoe hoog het balletje boven het lanceerpunt komt.`,
          antw: h, dim: 'L', sig, eenheid: eh,
          uitleg: H.uitw([`<i>C</i> = ${C.t} N m⁻¹`, `<i>u</i> = ${u.t} cm = ${H.f(um, u.s)} m`, `<i>m</i> = ${m.t} g = ${H.f(mk, m.s)} kg`], '<i>h</i>',
            ['E<sub>v</sub> = E<sub>z</sub> → ½<i>Cu</i>² = <i>mgh</i>', `E<sub>v</sub> = ½ × ${C.t} × ${H.f(um, u.s)}² = ${H.f(0.5 * C.v * um * um, sig + 1)} J`, `<i>h</i> = E<sub>v</sub> / (<i>mg</i>) = ${H.f(0.5 * C.v * um * um, sig + 1)} / (${H.f(mk, m.s)} × 9,81) = ${H.f(h, sig + 1)} m`], h, sig, eh) }; } },

    { id: 'g-stuiter-c', titel: 'Stuiterbal: veerconstante', steun: ['b-ez', 'b-c'], gen(H) {
        const m = H.n(10, 60, 2), h = H.n(1.0, 3.0, 2), u = H.n(3.0, 8.0, 2); const mk = m.v / 1000, um = u.v / 1000;
        const E = mk * 9.81 * h.v, C = 2 * E / (um * um), sig = Math.min(m.s, h.s, u.s);
        return { tekst: `Een stuiterbal van ${m.t} g valt van ${h.t} m hoogte op de grond. Bij het neerkomen wordt de bal ${u.t} mm ingedeukt. Neem aan dat alle zwaarte-energie wordt omgezet in veerenergie op het moment dat de bal maximaal is ingedeukt.<br>Bereken de veerconstante van de bal.`,
          antw: C, dim: 'C', sig, eenheid: 'N m⁻¹',
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(mk, m.s)} kg`, `<i>h</i> = ${h.t} m`, `<i>u</i> = ${u.t} mm = ${H.f(um, u.s)} m`], '<i>C</i>',
            ['E<sub>z</sub> = E<sub>v</sub> → <i>mgh</i> = ½<i>Cu</i>² → <i>C</i> = 2<i>mgh</i>/<i>u</i>²', `E<sub>z</sub> = ${H.f(mk, m.s)} × 9,81 × ${h.t} = ${H.f(E, sig + 1)} J`, `<i>C</i> = 2 × ${H.f(E, sig + 1)} / ${H.f(um, u.s)}² = ${H.f(C, sig + 1)} N m⁻¹`], C, sig, 'N m⁻¹') }; } },

    { id: 'g-grafiek', titel: 'Stuiterbal: (h,t)-diagram', steun: ['b-ez'], gen(H) {
        const h0 = H.kies([1.6, 1.8, 2.0, 2.2, 2.4]); const f = H.r(0.60, 0.80); const h1 = Math.round(h0 * f * 10) / 10, h2 = Math.round(h1 * f * 10) / 10;
        const m = H.n(20, 80, 2); const variant = H.kies(['pct', 'Q']);
        const fig = H.svgStuiter([h0, h1, h2]);
        if (variant === 'pct') {
          const p = (1 - h1 / h0) * 100;
          return { tekst: `In het diagram zie je de hoogte van een stuiterbal (${m.t} g) als functie van de tijd. Lees de maximale hoogtes af.<br>Bereken hoeveel procent van de energie bij de <b>eerste</b> stuit wordt omgezet in warmte.`,
            fig, antw: p, dim: 'pct', sig: 2, eenheid: '%',
            uitleg: H.uitw([`<i>h</i><sub>0</sub> = ${H.f(h0, 2)} m (afgelezen)`, `<i>h</i><sub>1</sub> = ${H.f(h1, 2)} m (afgelezen)`], 'percentage omgezet in warmte',
              ['In de hoogste punten is alle energie zwaarte-energie, en E<sub>z</sub> is evenredig met <i>h</i>', `Over na de stuit: ${H.f(h1, 2)} / ${H.f(h0, 2)} × 100% = ${H.f(h1 / h0 * 100, 3)}%`, `Omgezet in warmte: 100% − ${H.f(h1 / h0 * 100, 3)}% = ${H.f(p, 3)}%`], p, 2, '%') };
        }
        const mk = m.v / 1000, Q = mk * 9.81 * (h0 - h1);
        return { tekst: `In het diagram zie je de hoogte van een stuiterbal met een massa van ${m.t} g als functie van de tijd. Lees de maximale hoogtes af.<br>Bereken hoeveel warmte er bij de <b>eerste</b> stuit ontstaat.`,
          fig, antw: Q, dim: 'E', sig: 2, eenheid: H.kies(['J', 'mJ']),
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(mk, m.s)} kg`, `<i>h</i><sub>0</sub> = ${H.f(h0, 2)} m, <i>h</i><sub>1</sub> = ${H.f(h1, 2)} m (afgelezen)`], 'Q',
            ['Q = afname van de zwaarte-energie tussen de twee hoogste punten', `Q = <i>mg</i>(<i>h</i><sub>0</sub> − <i>h</i><sub>1</sub>) = ${H.f(mk, m.s)} × 9,81 × (${H.f(h0, 2)} − ${H.f(h1, 2)}) = ${H.f(Q, 3)} J`], Q, 2, null) }; } },

    { id: 'g-staaf', titel: 'Energiediagram: glijbaan', steun: ['b-v'], gen(H) {
        const stap = H.kies([100, 200]); const Ez = stap * H.int(10, 16); const Q = stap * H.int(2, 6); const m = H.n(20, 60, 2);
        const Ek = Ez - Q, v = Math.sqrt(2 * Ek / m.v), sig = 2;
        return { tekst: `Een kind (${m.t} kg) glijdt vanuit stilstand van een glijbaan. Het staafdiagram laat de zwaarte-energie bovenaan (t.o.v. de onderkant) en de warmte die tijdens het glijden ontstaat zien.<br>Bereken de snelheid van het kind onderaan de glijbaan.`,
          fig: H.svgStaaf([['E<tspan dy="4" font-size="10">z</tspan><tspan dy="-4"> boven</tspan>', Ez], ['Q', Q]], stap),
          antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
          uitleg: H.uitw([`E<sub>z</sub> = ${Ez} J (afgelezen)`, `Q = ${Q} J (afgelezen)`, `<i>m</i> = ${m.t} kg`], '<i>v</i>',
            ['E<sub>z</sub> = E<sub>k</sub> + Q → E<sub>k</sub> = E<sub>z</sub> − Q', `E<sub>k</sub> = ${Ez} − ${Q} = ${Ek} J`, `<i>v</i> = √(2E<sub>k</sub>/<i>m</i>) = √(2 × ${Ek} / ${m.t}) = ${H.f(v, 3)} m s⁻¹`], v, sig, null) }; } },

    { id: 'g-tabel', titel: 'Tabel: achtbaan zonder wrijving', steun: ['b-ez', 'b-v'], gen(H) {
        const hA = H.n(30, 50, 2), vA = H.n(1.0, 4.0, 2), hB = H.n(2, 10, 2), hC = H.n(12, 0.8 * hA.v, 2);
        const vB = Math.sqrt(vA.v * vA.v + 2 * 9.81 * (hA.v - hB.v)), vC = Math.sqrt(vA.v * vA.v + 2 * 9.81 * (hA.v - hC.v));
        const vraag = H.kies(['B', 'C']), v = vraag === 'B' ? vB : vC, hX = vraag === 'B' ? hB : hC, sig = Math.min(hA.s, vA.s, hX.s);
        const rij = (p, h, vv) => `<tr><td>${p}</td><td>${h}</td><td>${vv}</td></tr>`;
        const fig = `<table class="tab"><tr><th>punt</th><th><i>h</i> (m)</th><th><i>v</i> (m s⁻¹)</th></tr>${rij('A (top)', hA.t, vA.t)}${rij('B (dal)', hB.t, vraag === 'B' ? '?' : '…')}${rij('C (heuvel)', hC.t, vraag === 'C' ? '?' : '…')}</table>`;
        return { tekst: `Een karretje van een achtbaan passeert achtereenvolgens de punten A, B en C. In de tabel staan de hoogtes en de snelheid in A. Verwaarloos alle weerstandskrachten. De massa van het karretje is niet gegeven.<br>Bereken de snelheid in punt ${vraag}.`,
          fig, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
          uitleg: H.uitw([`<i>h</i><sub>A</sub> = ${hA.t} m, <i>v</i><sub>A</sub> = ${vA.t} m s⁻¹`, `<i>h</i><sub>${vraag}</sub> = ${hX.t} m`], `<i>v</i><sub>${vraag}</sub>`,
            [`E<sub>z,A</sub> + E<sub>k,A</sub> = E<sub>z,${vraag}</sub> + E<sub>k,${vraag}</sub>`, `<i>mgh</i><sub>A</sub> + ½<i>mv</i><sub>A</sub>² = <i>mgh</i><sub>${vraag}</sub> + ½<i>mv</i><sub>${vraag}</sub>² → de massa valt weg`, `<i>v</i><sub>${vraag}</sub> = √(<i>v</i><sub>A</sub>² + 2<i>g</i>(<i>h</i><sub>A</sub> − <i>h</i><sub>${vraag}</sub>))`, `<i>v</i><sub>${vraag}</sub> = √(${vA.t}² + 2 × 9,81 × (${hA.t} − ${hX.t})) = ${H.f(v, sig + 1)} m s⁻¹`], v, sig, null) }; } },

    { id: 'g-fiets-rem', titel: 'Afremmen: warmte', steun: ['b-ek'], gen(H) {
        const m = H.n(70, 110, 2), v1 = H.n(25, 40, 2), v2 = H.n(8, 0.6 * v1.v, 2); const a = v1.v / 3.6, b = v2.v / 3.6;
        const Q = 0.5 * m.v * (a * a - b * b), sig = Math.min(m.s, v1.s, v2.s);
        return { tekst: `Een wielrenner (samen met fiets ${m.t} kg) rijdt ${v1.t} km h⁻¹. Hij remt af tot ${v2.t} km h⁻¹ op een horizontale weg.<br>Bereken hoeveel warmte er bij het remmen ontstaat.`,
          antw: Q, dim: 'E', sig, eenheid: H.kies(['J', 'kJ']),
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>v</i><sub>1</sub> = ${v1.t} km h⁻¹ = ${H.f(a, 3)} m s⁻¹`, `<i>v</i><sub>2</sub> = ${v2.t} km h⁻¹ = ${H.f(b, 3)} m s⁻¹`], 'Q',
            ['E<sub>k,1</sub> = E<sub>k,2</sub> + Q → Q = ½<i>mv</i><sub>1</sub>² − ½<i>mv</i><sub>2</sub>²', `Q = ½ × ${m.t} × ${H.f(a, 3)}² − ½ × ${m.t} × ${H.f(b, 3)}² = ${H.f(Q, sig + 1)} J`, '<span class="let">Let op: niet eerst de snelheden aftrekken! ½<i>m</i>(<i>v</i><sub>1</sub> − <i>v</i><sub>2</sub>)² is fout.</span>'], Q, sig, null) }; } },

    { id: 'g-bungee', titel: 'Bungeejump: veerconstante', steun: ['b-ez', 'b-c'], gen(H) {
        const m = H.n(55, 95, 2), L = H.n(15, 30, 2), u = H.n(8, 20, 2); const h = L.v + u.v;
        const C = 2 * m.v * 9.81 * h / (u.v * u.v), sig = Math.min(m.s, L.s, u.s);
        return { tekst: `Een bungeespringer (${m.t} kg) springt vanuit stilstand van een brug. Het elastiek is ${L.t} m lang en begint pas uit te rekken als hij ${L.t} m gevallen is. In het laagste punt is het elastiek ${u.t} m uitgerekt en is zijn snelheid 0. Verwaarloos de luchtweerstand.<br>Bereken de veerconstante van het elastiek.`,
          fig: H.svgBungee(),
          antw: C, dim: 'C', sig, eenheid: 'N m⁻¹',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `lengte elastiek = ${L.t} m`, `<i>u</i> = ${u.t} m`], '<i>C</i>',
            [`Totale daling: <i>h</i> = ${L.t} + ${u.t} = ${H.f(h, 3)} m`, 'In het laagste punt is alle E<sub>z</sub> omgezet in E<sub>v</sub> (<i>v</i> = 0): <i>mgh</i> = ½<i>Cu</i>²', `<i>C</i> = 2<i>mgh</i>/<i>u</i>² = 2 × ${m.t} × 9,81 × ${H.f(h, 3)} / ${u.t}² = ${H.f(C, sig + 1)} N m⁻¹`, '<span class="let">Let op: de hoogte is de hele val, dus lengte + uitrekking.</span>'], C, sig, 'N m⁻¹') }; } },

    { id: 'g-pijl', titel: 'Boog en pijl', steun: ['b-ev', 'b-v'], gen(H) {
        const C = H.n(150, 350, 2), u = H.n(35, 60, 2), m = H.n(20, 40, 2); const um = u.v / 100, mk = m.v / 1000;
        const E = 0.5 * C.v * um * um, v = Math.sqrt(2 * E / mk), sig = Math.min(C.s, u.s, m.s);
        return { tekst: `Een boogschutter trekt de pees ${u.t} cm naar achteren. De boog gedraagt zich als een veer met <i>C</i> = ${C.t} N m⁻¹. De pijl heeft een massa van ${m.t} g. Neem aan dat alle veerenergie wordt omgezet in kinetische energie van de pijl.<br>Bereken de snelheid van de pijl.`,
          antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
          uitleg: H.uitw([`<i>C</i> = ${C.t} N m⁻¹`, `<i>u</i> = ${u.t} cm = ${H.f(um, u.s)} m`, `<i>m</i> = ${m.t} g = ${H.f(mk, m.s)} kg`], '<i>v</i>',
            ['E<sub>v</sub> = E<sub>k</sub>', `E<sub>v</sub> = ½ × ${C.t} × ${H.f(um, u.s)}² = ${H.f(E, sig + 1)} J`, `<i>v</i> = √(2E<sub>k</sub>/<i>m</i>) = √(2 × ${H.f(E, sig + 1)} / ${H.f(mk, m.s)}) = ${H.f(v, sig + 1)} m s⁻¹`], v, sig, null) }; } },

    { id: 'g-looping', titel: 'Looping: minimale hoogte', steun: ['b-h'], gen(H) {
        const v = H.n(60, 110, 3); const vs = v.v / 3.6, h = vs * vs / (2 * 9.81), sig = v.s;
        return { tekst: `Een treintje van een achtbaan rijdt vanuit stilstand vanaf een hoogte <i>h</i> boven punt A langs een helling naar beneden. In punt A, het begin van een looping, moet het treintje een snelheid van ${v.t} km h⁻¹ hebben. Verwaarloos de weerstandskrachten.<br>Bereken hoe groot de hoogte <i>h</i> boven punt A minimaal moet zijn.`,
          antw: h, dim: 'L', sig, eenheid: 'm',
          uitleg: H.uitw([`<i>v</i> = ${v.t} km h⁻¹ = ${H.f(vs, sig + 1)} m s⁻¹`], '<i>h</i>',
            ['<i>mgh</i> = ½<i>mv</i>² → <i>h</i> = <i>v</i>²/(2<i>g</i>)', `<i>h</i> = ${H.f(vs, sig + 1)}² / (2 × 9,81) = ${H.f(h, sig + 1)} m`], h, sig, 'm') }; } }
  ]}
  ]
};
