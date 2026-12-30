/* Individueel oefenen – VWO 5 · H8 Energie · §8.5 Rendement en chemische energie
   Bron: Polaris natuurkunde vwo 5, blz. 94–95. Stookwaarden staan steeds in de vraag (tabellenboek kan per editie iets verschillen).
   Opbouw en sjabloonformaat: zie v5-h8-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
window.OEFENSETS['v5h8-5'] = {
  titel: '§8.5 Rendement en chemische energie',
  boek: 'Polaris vwo 5, §8.5 (blz. 94–95)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Begrippen, formules en eenheden die letterlijk in de tekst staan.',
    items: [
    { id: 't01', v: 'Wat is het rendement?', o: ['De verhouding tussen de nuttige energie en de toegevoerde energie', 'De verhouding tussen de toegevoerde en de nuttige energie', 'De nuttige energie min de toegevoerde energie', 'De warmte die vrijkomt'], a: 0, uitleg: 'η = E<sub>nuttig</sub>/E<sub>in</sub>.' },
    { id: 't02', v: 'Welk symbool hoort bij rendement?', o: ['η (èta)', 'ρ (rho)', 'α (alfa)', 'μ (mu)'], a: 0, uitleg: 'Rendement: η, spreek uit ‘èta’.' },
    { id: 't03', v: 'Welke eenheid heeft rendement?', o: ['Geen eenheid', 'joule', 'watt', 'J s⁻¹'], a: 0, uitleg: 'Een verhouding van twee energieën: geen eenheid (eventueel × 100%).' },
    { id: 't04', v: 'Met welke formule bereken je het rendement met vermogens?', o: ['η = <i>P</i><sub>nuttig</sub>/<i>P</i><sub>in</sub>', 'η = <i>P</i><sub>in</sub>/<i>P</i><sub>nuttig</sub>', 'η = <i>P</i><sub>nuttig</sub>·<i>P</i><sub>in</sub>', 'η = <i>P</i><sub>in</sub> − <i>P</i><sub>nuttig</sub>'], a: 0, uitleg: 'Omdat <i>E</i> = <i>Pt</i>, geldt ook η = <i>P</i><sub>nuttig</sub>/<i>P</i><sub>in</sub>.' },
    { id: 't05', v: 'Hoe maak je van een rendement een percentage?', o: ['Vermenigvuldigen met 100%', 'Delen door 100', 'Er 1 van aftrekken', 'Vermenigvuldigen met 1000'], a: 0, uitleg: 'Bijv. 0,85 × 100% = 85%.' },
    { id: 't06', v: 'Wat is de stookwaarde van een brandstof?', o: ['De chemische energie die per kg of per m³ brandstof vrijkomt bij verbranding', 'De temperatuur in °C waarbij 1 kg of 1 m³ van de brandstof vanzelf gaat branden', 'Het deel van de chemische energie dat bij verbranding nuttig wordt gebruikt', 'De massa van 1 m³ brandstof'], a: 0, uitleg: 'Stookwaarde = vrijkomende chemische energie per kg (<i>r</i><sub>m</sub>) of per m³ (<i>r</i><sub>V</sub>).' },
    { id: 't07', v: 'Welke formule gebruik je voor de chemische energie van een gas of vloeistof?', o: ['E<sub>ch</sub> = <i>r</i><sub>V</sub><i>V</i>', 'E<sub>ch</sub> = <i>r</i><sub>m</sub><i>m</i>', 'E<sub>ch</sub> = <i>r</i><sub>V</sub>/<i>V</i>', 'E<sub>ch</sub> = <i>mgh</i>'], a: 0, uitleg: 'Gassen en vloeistoffen: per volume. Vaste stoffen: per massa.' },
    { id: 't08', v: 'Welke formule gebruik je voor de chemische energie van een <b>vaste</b> brandstof?', o: ['E<sub>ch</sub> = <i>r</i><sub>m</sub><i>m</i>', 'E<sub>ch</sub> = <i>r</i><sub>V</sub><i>V</i>', 'E<sub>ch</sub> = <i>r</i><sub>m</sub>/<i>m</i>', 'E<sub>ch</sub> = ½<i>mv</i>²'], a: 0, uitleg: 'Vaste brandstoffen: E<sub>ch</sub> = <i>r</i><sub>m</sub><i>m</i>.' },
    { id: 't09', v: 'Wat is de eenheid van <i>r</i><sub>V</sub>?', o: ['J m⁻³', 'J kg⁻¹', 'J m³', 'kg m⁻³'], a: 0, uitleg: '<i>r</i><sub>V</sub>: joule per kubieke meter.' },
    { id: 't10', v: 'Wat is de eenheid van <i>r</i><sub>m</sub>?', o: ['J kg⁻¹', 'J m⁻³', 'kg J⁻¹', 'J kg'], a: 0, uitleg: '<i>r</i><sub>m</sub>: joule per kilogram.' },
    { id: 't11', v: 'Bij welke omstandigheden gelden de stookwaarden van gassen in het tabellenboek?', o: ['Bij 0 °C en de standaarddruk <i>p</i><sub>0</sub>', 'Bij 20 °C (kamertemperatuur) en 1 bar', 'Bij elke temperatuur', 'Bij het kookpunt van het gas en <i>p</i><sub>0</sub>'], a: 0, uitleg: 'Gassen: bij 0 °C en <i>p</i><sub>0</sub> (gemiddelde luchtdruk op zeeniveau).' },
    { id: 't12', v: 'Wat is de energietransitie?', o: ['De overgang van fossiele brandstoffen naar duurzame energiebronnen', 'Het omzetten van chemische energie in elektrische energie in een centrale', 'Het opladen van een accu', 'De overgang van auto’s op benzine naar auto’s op diesel of aardgas'], a: 0, uitleg: 'Energietransitie: van fossiel naar duurzaam.' },
    { id: 't13', v: 'Wat ontstaat er bij een brandstofcel op waterstof?', o: ['Water (en elektrische energie)', 'CO₂', 'Benzine', 'Waterstof'], a: 0, uitleg: 'Waterstof + zuurstof → water. Er komt geen CO₂ vrij.' },
    { id: 't14', v: 'Hoe groot is volgens de tekst het rendement van een brandstofcel, vergeleken met een benzinemotor?', o: ['80–90% tegenover ongeveer 30%', '30% tegenover 80–90%', 'Beide ongeveer 50%', '100% tegenover 30%'], a: 0, uitleg: 'Brandstofcel 80–90%, benzinemotor ongeveer 30%.' },
    { id: 't15', v: 'Wat is een nadeel van waterstof als brandstof volgens de tekst?', o: ['De stookwaarde is kleiner dan die van benzine en het maken en samenpersen kost energie', 'Bij de reactie met zuurstof komt veel CO₂ vrij, zodat het voor het klimaat weinig uitmaakt', 'Het rendement van een brandstofcel is veel lager dan het rendement van een benzinemotor', 'Het is een vaste stof'], a: 0, uitleg: 'Kleinere stookwaarde; maken en samenpersen kost energie.' },
    { id: 't16', v: 'Welk broeikasgas ontstaat bij de verbranding van fossiele brandstoffen?', o: ['Koolstofdioxide (CO₂)', 'Waterstof (H₂)', 'Zuurstof (O₂)', 'Stikstof (N₂)'], a: 0, uitleg: 'CO₂ versterkt het broeikaseffect.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eén formule invullen of omschrijven, met omrekenen van eenheden.',
    templates: [
    { id: 'b-eta', titel: 'η berekenen', gen(H) {
        const o = H.kies([{ t: 'Een lamp krijgt {in} J elektrische energie toegevoerd en zendt {n} J licht uit.', i: [500, 2000], r: [0.05, 0.4] }, { t: 'Een elektromotor gebruikt {in} J en verricht {n} J nuttige arbeid.', i: [2000, 9000], r: [0.6, 0.92] }, { t: 'Een generator krijgt {in} J kinetische energie en levert {n} J elektrische energie.', i: [1e4, 9e4], r: [0.7, 0.95] }]);
        const Ein = H.n(o.i[0], o.i[1], 2), En = H.n(Ein.v * o.r[0], Ein.v * o.r[1], 2); const eta = En.v / Ein.v * 100, sig = 2;
        return { tekst: o.t.replace('{in}', Ein.t).replace('{n}', En.t) + '<br>Bereken het rendement in procent.', antw: eta, dim: 'pct', sig, eenheid: '%',
          uitleg: H.uitw([`E<sub>in</sub> = ${Ein.t} J`, `E<sub>nuttig</sub> = ${En.t} J`], 'η', [`η = E<sub>nuttig</sub>/E<sub>in</sub> × 100% = ${En.t} / ${Ein.t} × 100% = ${H.f(eta, 3)}%`]) }; } },
    { id: 'b-ein', titel: 'E<sub>in</sub> uit η', gen(H) {
        const En = H.n(200, 5000, 2), e = H.kies([25, 30, 35, 40, 85, 90, 95]); const Ein = En.v / (e / 100), sig = 2;
        return { tekst: `Een apparaat met een rendement van ${e}% levert ${En.t} kJ nuttige energie.<br>Bereken hoeveel energie er moet worden toegevoerd.`, antw: Ein * 1000, dim: 'E', sig, eenheid: H.kies(['kJ', 'MJ']),
          uitleg: H.uitw([`η = ${e}% = ${H.f(e / 100, 2)}`, `E<sub>nuttig</sub> = ${En.t} kJ`], 'E<sub>in</sub>', ['η = E<sub>n</sub>/E<sub>in</sub> → E<sub>in</sub> = E<sub>n</sub>/η', `E<sub>in</sub> = ${En.t} / ${H.f(e / 100, 2)} = ${H.f(Ein, 3)} kJ`]) }; } },
    { id: 'b-rv', titel: 'E<sub>ch</sub> = <i>r</i><sub>V</sub><i>V</i>', gen(H) {
        const o = H.kies([{ n: 'benzine', r: '33·10⁹', rv: 33e9, V: [5, 60, 'L'] }, { n: 'dieselolie', r: '36·10⁹', rv: 36e9, V: [10, 80, 'L'] }, { n: '(Gronings) aardgas', r: '32·10⁶', rv: 32e6, V: [1.0, 8.0, 'm³'] }]);
        const V = H.n(o.V[0], o.V[1], 2); const Vm = o.V[2] === 'L' ? V.v / 1000 : V.v, E = o.rv * Vm, sig = 2;
        return { tekst: `Bereken hoeveel chemische energie er in ${V.t} ${o.V[2]} ${o.n} zit. Stookwaarde: <i>r</i><sub>V</sub> = ${o.r} J m⁻³.`, antw: E, dim: 'E', sig, eenheid: 'MJ',
          uitleg: H.uitw([`<i>V</i> = ${V.t} ${o.V[2]}${o.V[2] === 'L' ? ' = ' + H.f(Vm, 2) + ' m³' : ''}`, `<i>r</i><sub>V</sub> = ${o.r} J m⁻³`], 'E<sub>ch</sub>', [`E<sub>ch</sub> = <i>r</i><sub>V</sub><i>V</i> = ${o.r} × ${H.f(Vm, 2)} = ${H.f(E, 3)} J`, '<span class="let">Let op: 1 L = 1 dm³ = 10⁻³ m³.</span>']) }; } },
    { id: 'b-rm', titel: 'E<sub>ch</sub> = <i>r</i><sub>m</sub><i>m</i>', gen(H) {
        const o = H.kies([{ n: 'steenkool', r: '29·10⁶', rm: 29e6, m: [1, 50, 'kg'] }, { n: 'hout', r: '16·10⁶', rm: 16e6, m: [2, 30, 'kg'] }, { n: 'chips (voedingswaarde)', r: '22·10⁶', rm: 22e6, m: [100, 300, 'g'] }]);
        const m = H.n(o.m[0], o.m[1], 2); const mk = o.m[2] === 'g' ? m.v / 1000 : m.v, E = o.rm * mk, sig = 2;
        return { tekst: `Bereken hoeveel chemische energie er in ${m.t} ${o.m[2]} ${o.n} zit. Gebruik <i>r</i><sub>m</sub> = ${o.r} J kg⁻¹.`, antw: E, dim: 'E', sig, eenheid: H.kies(['MJ', 'kJ']),
          uitleg: H.uitw([`<i>m</i> = ${m.t} ${o.m[2]}${o.m[2] === 'g' ? ' = ' + H.f(mk, 2) + ' kg' : ''}`, `<i>r</i><sub>m</sub> = ${o.r} J kg⁻¹`], 'E<sub>ch</sub>', [`E<sub>ch</sub> = <i>r</i><sub>m</sub><i>m</i> = ${o.r} × ${H.f(mk, 2)} = ${H.f(E, 3)} J`]) }; } },
    { id: 'b-pn', titel: '<i>P</i><sub>nuttig</sub> uit η', gen(H) {
        const Pin = H.n(0.5, 5.0, 2), e = H.kies([60, 70, 75, 80, 85, 90]); const Pn = Pin.v * 1000 * e / 100, sig = 2;
        return { tekst: `Een elektromotor neemt ${Pin.t} kW elektrisch vermogen op. Het rendement is ${e}%.<br>Bereken het nuttige vermogen.`, antw: Pn, dim: 'P', sig, eenheid: H.kies(['W', 'kW']),
          uitleg: H.uitw([`<i>P</i><sub>in</sub> = ${Pin.t} kW`, `η = ${H.f(e / 100, 2)}`], '<i>P</i><sub>nuttig</sub>', [`<i>P</i><sub>n</sub> = η·<i>P</i><sub>in</sub> = ${H.f(e / 100, 2)} × ${H.f(Pin.v * 1000, 2)} = ${H.f(Pn, 3)} W`]) }; } },
    { id: 'b-keten', titel: 'Totaal rendement', gen(H) {
        const e1 = H.kies([80, 85, 90, 92, 95]), e2 = H.kies([30, 40, 85, 88, 90]); const e = e1 * e2 / 100, sig = 2;
        return { tekst: `Bij het opladen van een accu is het rendement ${e1}%. Bij het ontladen (rijden) is het rendement ${e2}%.<br>Bereken het totale rendement.`, antw: e, dim: 'pct', sig, eenheid: '%',
          uitleg: H.uitw([`η<sub>1</sub> = ${e1}%, η<sub>2</sub> = ${e2}%`], 'η<sub>totaal</sub>', ['η<sub>totaal</sub> = η<sub>1</sub> × η<sub>2</sub>', `= ${H.f(e1 / 100, 2)} × ${H.f(e2 / 100, 2)} = ${H.f(e / 100, 3)} = ${H.f(e, 3)}%`, '<span class="let">Niet optellen of aftrekken, maar vermenigvuldigen!</span>']) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Redeneren: kies het goede antwoord én de goede reden.',
    items: [
    { id: 'u01', type: 'twee', v: 'Kan een apparaat een rendement van meer dan 100% hebben?', o1: ['Ja', 'Nee'], a1: 1,
      o2: ['Dan zou er meer nuttige energie uitkomen dan er in gaat: in strijd met de wet van behoud van energie', 'Er ontstaat altijd minstens evenveel warmte als nuttige energie, dus komt het rendement nooit boven 50%', 'Er ontstaat altijd precies evenveel warmte als nuttige energie', 'Alleen elektrische apparaten hebben een rendement, en die komen door warmteverlies niet verder dan 90%'], a2: 0,
      fb2: [null, 'Een elektromotor kan wel 90% halen.', 'De verhouding tussen nuttig en warmte verschilt per apparaat.', 'Elke energieomzetting heeft een rendement.'], uitleg: 'E<sub>nuttig</sub> ≤ E<sub>in</sub>, dus η ≤ 100%.' },
    { id: 'u02', v: 'Bij een gloeilamp is het licht de nuttige energie. Waar gaat de rest van de elektrische energie heen?', o: ['Warmte', 'Chemische energie', 'Kinetische energie', 'Die verdwijnt'], a: 0, fb: [null, 'Er wordt niets opgeslagen.', 'De lamp beweegt niet.', 'Energie verdwijnt nooit.'], uitleg: 'De niet-nuttige energie is vrijwel altijd warmte.' },
    { id: 'u03', type: 'twee', v: 'Een elektrische auto: laden heeft η = 85%, rijden η = 90%.<br><b>Hoe groot is het totale rendement?</b>', o1: ['Ongeveer 77%', '87,5%', '175%', '5%'], a1: 0,
      o2: ['Van de toegevoerde energie blijft na de eerste stap 85% over, en daarvan wordt 90% nuttig: 0,85 × 0,90', 'Beide stappen tellen even zwaar mee, dus je neemt het gemiddelde van de twee: (0,85 + 0,90) / 2', 'Je telt de rendementen op', 'Bij elke stap gaat er iets verloren, dus je trekt de rendementen van elkaar af: 0,90 − 0,85'], a2: 0,
      fb2: [null, 'Gemiddelde geeft 87,5%, maar je verliest bij elke stap.', 'Dan kom je boven de 100%.', 'Het verschil heeft geen betekenis.'], uitleg: 'η = 0,85 × 0,90 = 0,765 ≈ 77%.' },
    { id: 'u04', type: 'twee', v: 'Een elektrische auto kan met de motor als dynamo de accu laden tijdens het remmen.<br><b>Wat gebeurt er met het rendement van de auto?</b>', o1: ['Het wordt groter', 'Het wordt kleiner', 'Het blijft gelijk'], a1: 0,
      o2: ['Een deel van de kinetische energie wordt weer chemische energie in plaats van warmte', 'De auto gaat door het laden langzamer rijden en gebruikt daardoor minder energie', 'De accu wordt zwaarder', 'Bij het laden ontstaat extra warmte, die het interieur en de accu op temperatuur houdt'], a2: 0,
      fb2: [null, 'Het gaat om energie, niet om snelheid.', 'De massa verandert niet.', 'Juist minder warmte.'], uitleg: 'Minder energie gaat verloren als warmte in de remmen, dus voor dezelfde rit is minder energie uit de accu nodig.' },
    { id: 'u05', v: 'Waarom gebruik je bij vaste brandstoffen geen <i>r</i><sub>V</sub>?', o: ['Het volume van een vaste brandstof (brokken, korrels) is niet eenduidig; de massa wel', 'Vaste stoffen hebben geen eigen volume, omdat de moleculen op een vaste plaats zitten', 'Vaste brandstoffen branden niet', 'De waarde <i>r</i><sub>V</sub> geldt alleen bij 0 °C en een vaste brandstof is altijd warmer'], a: 0, fb: [null, 'Ze hebben wel een volume, maar met lucht ertussen is dat lastig te bepalen.', 'Ze branden prima.', 'Dat is niet de reden.'], uitleg: 'Bij steenkool of hout weeg je de brandstof: <i>r</i><sub>m</sub>.' },
    { id: 'u06', type: 'twee', v: 'In de winter rijdt een elektrische auto veel minder ver op een volle accu dan in de zomer.<br><b>Wat is een belangrijke oorzaak?</b>', o1: ['Energie voor de verwarming van het interieur komt ook uit de accu', 'De accu is door de kou zwaarder, zodat de auto meer energie vraagt'], a1: 0,
      o2: ['Een benzinemotor gebruikt zijn eigen restwarmte, maar een efficiënte elektromotor maakt weinig restwarmte', 'Elektrische energie bevriest bij lage temperatuur, terwijl benzine bij die temperatuur vloeibaar blijft', 'De luchtweerstand is in de winter kleiner, waardoor de motor minder efficiënt draait dan in de zomer', 'De banden zijn harder'], a2: 0,
      fb2: [null, 'Onzin: energie bevriest niet.', 'Kouder lucht is iets dichter: de weerstand is eerder groter.', 'Dat is niet de hoofdoorzaak.'], uitleg: 'De verwarming kost accu-energie; bij een benzineauto is er ‘gratis’ restwarmte door het lage rendement.' },
    { id: 'u07', v: 'Een cv-ketel heeft een rendement van 95%. Wat is hier de nuttige energie?', o: ['De warmte die het water opneemt', 'De chemische energie van het aardgas', 'De warmte die door de schoorsteen verdwijnt', 'De elektrische energie van de pomp'], a: 0, fb: [null, 'Dat is de toegevoerde energie.', 'Dat is juist de niet-nuttige energie.', 'Die is hier niet bedoeld.'], uitleg: 'Nuttig = warmte in het water; toegevoerd = chemische energie van het gas.' },
    { id: 'u08', type: 'twee', v: 'Is een auto op waterstof (met brandstofcel) helemaal klimaatneutraal?', o1: ['Ja, altijd', 'Niet per se'], a1: 1,
      o2: ['Er komt geen CO₂ uit de auto, maar het maken en samenpersen van waterstof kost energie die mogelijk fossiel is opgewekt', 'Er komt wel CO₂ uit de uitlaat, want in de brandstofcel reageert de waterstof met zuurstof en koolstof uit de lucht', 'De brandstofcel heeft een laag rendement', 'Waterstof is net als aardgas een fossiele brandstof die uit de grond wordt gehaald en bij gebruik in de cel opraakt'], a2: 0,
      fb2: [null, 'Uit de uitlaat komt alleen water.', 'Het rendement is juist hoog (80–90%).', 'Waterstof wordt gemaakt, bijvoorbeeld uit water of aardgas.'], uitleg: 'Klimaatneutraal alleen als de waterstof met duurzame energie gemaakt is.' },
    { id: 'u09', v: 'Een motor heeft een rendement van 25%. Hoeveel chemische energie is nodig voor 100 J nuttige arbeid?', o: ['400 J', '125 J', '25 J', '75 J'], a: 0, fb: [null, '100 + 25% is niet de bedoeling: E<sub>in</sub> = E<sub>n</sub>/η.', 'Dat is 25% van 100 J.', 'Dat is de warmte als er 100 J in zou gaan.'], uitleg: 'E<sub>in</sub> = 100 / 0,25 = 400 J.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meerdere denkstappen, diagrammen en tabellen.',
    templates: [
    { id: 'g-benzineauto', titel: 'Benzineauto: kracht', steun: ['b-rv', 'b-eta'], gen(H) {
        const L = H.n(4.0, 7.5, 2), e = H.kies([25, 28, 30, 32]); const E = 33e9 * L.v / 1000 * e / 100, F = E / 1e5, sig = 2;
        return { tekst: `Een auto op benzine verbruikt ${L.t} L per 100 km bij constante snelheid. Het rendement van de motor is ${e}%. Stookwaarde benzine: 33·10⁹ J m⁻³.<br>Bereken de gemiddelde kracht die de motor levert.`, antw: F, dim: 'F', sig, eenheid: 'N',
          uitleg: H.uitw([`<i>V</i> = ${L.t} L = ${H.f(L.v / 1000, 2)} m³ per 100 km`, `η = ${H.f(e / 100, 2)}`], '<i>F</i>', [`E<sub>ch</sub> = 33·10⁹ × ${H.f(L.v / 1000, 2)} = ${H.f(33e9 * L.v / 1000, 3)} J`, `E<sub>nuttig</sub> = ${H.f(e / 100, 2)} × ${H.f(33e9 * L.v / 1000, 3)} = ${H.f(E, 3)} J`, `<i>W</i> = <i>Fs</i> → <i>F</i> = ${H.f(E, 3)} / 1,00·10⁵ = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-douche', titel: 'Douche: aardgas', steun: ['b-ein', 'b-rv'], gen(H) {
        const V = H.n(20, 60, 2), T1 = H.int(10, 16), T2 = H.int(36, 42), e = H.kies([90, 95, 97]); const Q = 4.18e3 * V.v * (T2 - T1), Ein = Q / (e / 100), Vg = Ein / 32e6 * 1000, sig = 2;
        return { tekst: `Je neemt een douche. De cv-ketel (rendement ${e}%) verwarmt ${V.t} L water van ${T1} °C naar ${T2} °C. Voor water geldt <i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹ en 1 L water heeft een massa van 1,0 kg. Stookwaarde (Gronings) aardgas: 32·10⁶ J m⁻³.<br>Bereken hoeveel liter aardgas je voor deze douchebeurt gebruikt.`, antw: Vg / 1000, dim: 'V', sig, eenheid: 'L',
          uitleg: H.uitw([`<i>m</i> = ${V.t} kg, Δ<i>T</i> = ${T2 - T1} K`, `η = ${H.f(e / 100, 2)}`], '<i>V</i><sub>gas</sub>', [`Q = <i>cm</i>Δ<i>T</i> = 4,18·10³ × ${V.t} × ${T2 - T1} = ${H.f(Q, 3)} J (nuttig)`, `E<sub>in</sub> = Q/η = ${H.f(Ein, 3)} J`, `<i>V</i> = E<sub>in</sub>/<i>r</i><sub>V</sub> = ${H.f(Ein, 3)} / 32·10⁶ = ${H.f(Vg / 1000, 3)} m³ = ${H.f(Vg, 3)} L`]) }; } },
    { id: 'g-eauto', titel: 'Elektrische auto: actieradius (voorbeeld 7)', steun: ['b-ein'], gen(H) {
        const acc = H.kies([40, 50, 60, 75]), e = H.kies([80, 85, 90]), per = H.kies([14, 15, 16, 18, 20]); const r = acc * e / 100 / per * 100, sig = 2;
        return { tekst: `De volle accu van een elektrische auto bevat ${acc} kWh. Het rendement van de elektromotor is ${e}%. Per 100 km is ${per} kWh nuttige energie nodig.<br>Bereken hoeveel km de auto op een volle accu kan rijden.`, antw: r * 1000, dim: 'L', sig, eenheid: 'km',
          uitleg: H.uitw([`E<sub>accu</sub> = ${acc} kWh, η = ${H.f(e / 100, 2)}`, `${per} kWh nuttig per 100 km`], '<i>s</i>', [`E<sub>nuttig</sub> = ${H.f(e / 100, 2)} × ${acc} = ${H.f(acc * e / 100, 3)} kWh`, `<i>s</i> = ${H.f(acc * e / 100, 3)} / ${per} × 100 km = ${H.f(r, 3)} km`]) }; } },
    { id: 'g-centrale', titel: 'Kolencentrale: kolen per uur', steun: ['b-ein', 'b-rm'], gen(H) {
        const P = H.n(400, 1200, 2), e = H.kies([35, 38, 40, 42, 45]); const Pin = P.v * 1e6 / (e / 100), m = Pin * 3600 / 29e6 / 1000, sig = 2;
        return { tekst: `Een kolencentrale levert een elektrisch vermogen van ${P.t} MW. Het rendement is ${e}%. Stookwaarde steenkool: 29·10⁶ J kg⁻¹.<br>Bereken hoeveel ton steenkool de centrale per uur verbrandt (1 ton = 1000 kg).`, antw: m * 1000, dim: 'm', sig, eenheid: 'kg',
          uitleg: H.uitw([`<i>P</i><sub>nuttig</sub> = ${P.t} MW, η = ${H.f(e / 100, 2)}`, '<i>t</i> = 1 h = 3600 s'], '<i>m</i>', [`<i>P</i><sub>in</sub> = ${P.t}·10⁶ / ${H.f(e / 100, 2)} = ${H.f(Pin, 3)} W`, `E<sub>in</sub> = <i>P</i><sub>in</sub><i>t</i> = ${H.f(Pin * 3600, 3)} J`, `<i>m</i> = E<sub>in</sub>/<i>r</i><sub>m</sub> = ${H.f(Pin * 3600 / 29e6, 3)} kg = ${H.f(m, 3)} ton`, '<span class="let">Kies in het menu kg; reken je antwoord dus om naar kg.</span>']) }; } },
    { id: 'g-waterkracht', titel: 'Waterkrachtcentrale', steun: ['b-pn'], gen(H) {
        const Q = H.n(50, 400, 2), h = H.n(20, 120, 2), e = H.kies([80, 85, 88, 90]); const P = Q.v * 1000 * 9.81 * h.v * e / 100, sig = 2;
        return { tekst: `Door de turbines van een stuwdam stroomt ${Q.t} m³ water per seconde. Het water valt ${h.t} m. De centrale zet de zwaarte-energie met een rendement van ${e}% om in elektrische energie. 1 m³ water heeft een massa van 1,0·10³ kg.<br>Bereken het elektrische vermogen van de centrale.`, antw: P, dim: 'P', sig, eenheid: 'kW',
          uitleg: H.uitw([`${Q.t} m³ s⁻¹ = ${H.f(Q.v * 1000, 2)} kg per seconde`, `<i>h</i> = ${h.t} m, η = ${H.f(e / 100, 2)}`], '<i>P</i><sub>el</sub>', [`<i>P</i><sub>in</sub> = <i>mgh</i> per seconde = ${H.f(Q.v * 1000, 2)} × 9,81 × ${h.t} = ${H.f(Q.v * 1000 * 9.81 * h.v, 3)} W`, `<i>P</i><sub>el</sub> = η·<i>P</i><sub>in</sub> = ${H.f(P, 3)} W`]) }; } },
    { id: 'g-ebike', titel: 'E-bike: Wh en kracht', steun: ['b-pn'], gen(H) {
        const Wh = H.kies([400, 500, 625, 750]), e = H.kies([75, 80, 85]), F = H.n(15, 35, 2); const s = Wh * 3600 * e / 100 / F.v, sig = 2;
        return { tekst: `De accu van een e-bike bevat ${Wh} Wh. De motor heeft een rendement van ${e}% en levert een constante kracht van ${F.t} N (de fietser trapt niet mee).<br>Bereken hoe ver je op een volle accu kunt fietsen.`, antw: s, dim: 'L', sig, eenheid: 'km',
          uitleg: H.uitw([`E = ${Wh} Wh = ${Wh} × 3600 = ${H.f(Wh * 3600, 3)} J`, `η = ${H.f(e / 100, 2)}, <i>F</i> = ${F.t} N`], '<i>s</i>', [`E<sub>nuttig</sub> = ${H.f(e / 100, 2)} × ${H.f(Wh * 3600, 3)} = ${H.f(Wh * 3600 * e / 100, 3)} J`, `<i>s</i> = <i>W</i>/<i>F</i> = ${H.f(s, 3)} m = ${H.f(s / 1000, 3)} km`]) }; } }
  ]}
  ]
};
