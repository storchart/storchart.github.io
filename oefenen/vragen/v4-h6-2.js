/* Individueel oefenen – VWO 4 · H6 Stoffen en materialen · §6.2 Warmte
   Bron: Polaris natuurkunde vwo 4, blz. 178–183 (opgaven 12–25). Gebruikt window.V4H6 uit v4-h6-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const W = window.V4H6, fu = W.fu, sm = W.sigMin, CW = W.CW;
const MET = ['aluminium', 'ijzer', 'koper', 'lood', 'zilver', 'goud', 'zink', 'nikkel', 'tin', 'magnesium'];
const VL = ['alcohol', 'glycerol', 'olijfolie', 'petroleum', 'aceton', 'methanol'];

window.OEFENSETS['v4h6-2'] = {
  titel: '§6.2 Warmte',
  boek: 'Polaris vwo 4, §6.2 (blz. 178–179)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Warmtetransport (straling, geleiding, stroming), Q_op = Q_af, soortelijke warmte, warmtecapaciteit en rendement.',
    items: [
    { id: 't01', v: 'Welke kant op verplaatst warmte zich altijd?', o: ['Van een hoge naar een lagere temperatuur', 'Van een lage naar een hogere temperatuur', 'Van boven naar beneden', 'Van een grote naar een kleine massa'], a: 0, uitleg: 'Warmte gaat altijd van warm naar koud.' },
    { id: 't02', v: 'Wat zijn de drie vormen van warmtetransport?', o: ['Straling, geleiding en stroming', 'Straling, verdamping en stroming', 'Geleiding, isolatie en straling', 'Stroming, condensatie en geleiding'], a: 0, uitleg: 'Straling, geleiding en stroming (figuur 6.4: een pan op het vuur).' },
    { id: 't03', v: 'Hoe heet de warmtestraling die alle voorwerpen uitzenden?', o: ['Infrarode straling', 'Ultraviolette straling', 'Röntgenstraling', 'Gammastraling'], a: 0, uitleg: 'Alle voorwerpen zenden infrarode straling uit; hoe hoger de temperatuur, hoe meer.' },
    { id: 't04', v: 'Hoe verplaatst warmte zich door een metalen lepel?', o: ['Door geleiding: trillende atomen botsen tegen hun buren', 'Door stroming van het metaal', 'Alleen door straling', 'Doordat de atomen naar het koude eind bewegen'], a: 0, uitleg: 'Geleiding: de atomen aan de warme kant trillen harder en botsen tegen de koudere atomen.' },
    { id: 't05', v: 'In welke stoffen verplaatst warmte zich vooral door <b>stroming</b>?', o: ['In vloeistoffen en gassen', 'In metalen', 'In vaste stoffen zoals hout', 'Alleen in vacuüm'], a: 0, uitleg: 'Opgewarmde vloeistof of gas zet uit, krijgt een kleinere dichtheid en stijgt op: er ontstaat een circulatie.' },
    { id: 't06', v: 'Waarom stroomt verwarmd water onder in een pan omhoog?', o: ['De dichtheid onderin wordt kleiner dan bovenin', 'Warm water is zwaarder', 'De bodem duwt het water omhoog', 'Het water gaat koken'], a: 0, uitleg: 'Verwarmd water zet uit: kleinere dichtheid → het stijgt, het koudere water zakt.' },
    { id: 't07', v: 'Twee stoffen wisselen warmte uit zonder verlies aan de omgeving. Wat geldt dan?', o: ['<i>Q</i><sub>op</sub> = <i>Q</i><sub>af</sub>', '<i>Q</i><sub>op</sub> > <i>Q</i><sub>af</sub>', '<i>Q</i><sub>op</sub> + <i>Q</i><sub>af</sub> = 0 en beide stoffen krijgen dezelfde Δ<i>T</i>', 'De temperaturen worden opgeteld'], a: 0, uitleg: 'Alle warmte die de ene stof afstaat, neemt de andere op: <i>Q</i><sub>op</sub> = <i>Q</i><sub>af</sub>.' },
    { id: 't08', v: 'Wat is de soortelijke warmte van een stof?', o: ['De warmte die nodig is om 1 kg van de stof 1 °C warmer te maken', 'De warmte die een voorwerp bevat', 'De temperatuur waarbij de stof smelt', 'De warmte om een voorwerp 1 °C warmer te maken'], a: 0, fb: [null, 'Warmte is energie die stroomt, geen inhoud.', 'Dat is het smeltpunt.', 'Dat is de warmtecapaciteit van een voorwerp.'], uitleg: 'c = warmte per kg per K. Voor water: 4180 J om 1 kg 1 °C warmer te maken.' },
    { id: 't09', v: 'Hoe groot is de soortelijke warmte van water?', o: ['4,18·10³ J kg⁻¹ K⁻¹', '4,18 J kg⁻¹ K⁻¹', '0,418·10³ J kg⁻¹ K⁻¹', '334·10³ J kg⁻¹ K⁻¹'], a: 0, uitleg: 'Om 1 kg water 1 °C warmer te maken is 4180 J nodig.' },
    { id: 't10', v: 'Met welke formule bereken je de warmte die nodig is om een stof te verwarmen?', o: ['<i>Q</i> = <i>cm</i>Δ<i>T</i>', '<i>Q</i> = <i>c</i>Δ<i>T</i>/<i>m</i>', '<i>Q</i> = <i>mc</i>/Δ<i>T</i>', '<i>Q</i> = <i>C</i>Δ<i>T</i>/<i>m</i>'], a: 0, uitleg: '<i>Q</i> = <i>cm</i>Δ<i>T</i>: recht evenredig met de massa en de temperatuurstijging.' },
    { id: 't11', v: 'Wat is de eenheid van de soortelijke warmte?', o: ['J kg⁻¹ K⁻¹', 'J K⁻¹', 'J kg⁻¹', 'W m⁻¹ K⁻¹'], a: 0, fb: [null, 'Dat is de eenheid van de warmtecapaciteit <i>C</i>.', 'Dan mis je de kelvin.', 'Dat is de eenheid van de warmtegeleidingscoëfficiënt.'], uitleg: '<i>c</i> = <i>Q</i>/(<i>m</i>Δ<i>T</i>) in J kg⁻¹ K⁻¹.' },
    { id: 't12', v: 'Waarom reken je bij een <b>voorwerp</b> met de warmtecapaciteit en niet met de soortelijke warmte?', o: ['Een voorwerp bestaat vaak uit verschillende stoffen', 'Een voorwerp heeft geen massa', 'De soortelijke warmte geldt alleen voor vloeistoffen', 'Een voorwerp wordt niet warm'], a: 0, uitleg: 'Een voorwerp (pan, kopje, waterkoker) bestaat vaak uit meerdere stoffen; daarom gebruik je <i>Q</i> = <i>C</i>Δ<i>T</i>.' },
    { id: 't13', v: 'Wat is de eenheid van de warmtecapaciteit <i>C</i>?', o: ['J K⁻¹', 'J kg⁻¹ K⁻¹', 'J', 'K J⁻¹'], a: 0, uitleg: '<i>C</i> = <i>Q</i>/Δ<i>T</i> in J K⁻¹.' },
    { id: 't14', v: 'Wat is het rendement?', o: ['De verhouding tussen de nuttige energie en de toegevoerde energie', 'De verhouding tussen de verloren en de nuttige energie', 'De energie die verloren gaat', 'Het vermogen van een apparaat'], a: 0, uitleg: 'η = <i>E</i><sub>nuttig</sub>/<i>E</i><sub>in</sub> = <i>P</i><sub>nuttig</sub>/<i>P</i><sub>in</sub>.' },
    { id: 't15', v: 'Waarom mag je het rendement ook uitrekenen met vermogens?', o: ['Omdat <i>E</i> = <i>Pt</i> en de tijd in teller en noemer gelijk is', 'Omdat vermogen en energie hetzelfde zijn', 'Omdat warmte geen energie is', 'Dat mag alleen bij elektromotoren'], a: 0, uitleg: '<i>E</i> = <i>Pt</i>: η = <i>P</i><sub>nuttig</sub><i>t</i>/(<i>P</i><sub>in</sub><i>t</i>) = <i>P</i><sub>nuttig</sub>/<i>P</i><sub>in</sub>.' },
    { id: 't16', v: 'Een elektromotor zet elektrische energie om in beweging en warmte. Welk deel is hier nuttig?', o: ['De beweging', 'De warmte', 'Beide', 'Geen van beide'], a: 0, uitleg: 'Bij een elektromotor is de beweging nuttig; de warmte is verlies (figuur 6.5).' },
    { id: 't17', v: 'Hoe schrijf je het rendement als percentage?', o: ['η = <i>E</i><sub>nuttig</sub>/<i>E</i><sub>in</sub> × 100%', 'η = <i>E</i><sub>in</sub>/<i>E</i><sub>nuttig</sub> × 100%', 'η = (<i>E</i><sub>in</sub> − <i>E</i><sub>nuttig</sub>) × 100%', 'η = <i>E</i><sub>nuttig</sub> × 100%'], a: 0, uitleg: 'Vermenigvuldig de verhouding met 100%.' },
    { id: 't18', v: 'Hoeveel warmte komt er vrij als 1 kg water 1 °C afkoelt?', o: ['4,18·10³ J', '4,18 J', '1 J', 'Er komt geen warmte vrij bij afkoelen'], a: 0, uitleg: 'Afkoelen geeft dezelfde hoeveelheid warmte af als nodig was voor opwarmen: 4,18·10³ J.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Q = cmΔT, Q = CΔT, E = Pt en η = E_nuttig/E_in. Soortelijke warmte zoek je op in BiNaS (water: 4,18·10³ J kg⁻¹ K⁻¹).',
    templates: [
    { id: 'b-Q', titel: 'Warmte om water te verwarmen', gen(H) {
        const m = H.n(100, 900, 2), Tb = H.int(10, 25), Te = H.int(40, 95), Q = CW * m.v * 1e-3 * (Te - Tb);
        return { tekst: `Je verwarmt ${m.t} g water van ${Tb} °C tot ${Te} °C. De soortelijke warmte van water is 4,18·10³ J kg⁻¹ K⁻¹.<br>Bereken hoeveel warmte het water opneemt.`, antw: Q, dim: 'E', sig: sm(m, 3), eenheid: 'kJ',
          valk: [[CW * m.v * (Te - Tb), 'Reken de massa om naar kg.'], [CW * m.v * 1e-3 * Te, 'Gebruik de temperatuurstijging Δ<i>T</i> = ' + (Te - Tb) + ' K.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v * 1e-3, m.s)} kg`, `Δ<i>T</i> = ${Te} − ${Tb} = ${Te - Tb} K`, '<i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹'], '<i>Q</i>', [`<i>Q</i> = <i>cm</i>Δ<i>T</i> = 4,18·10³ × ${H.f(m.v * 1e-3, m.s)} × ${Te - Tb} = ${H.f(Q, 3)} J = ${H.f(Q / 1e3, 3)} kJ`]) }; } },
    { id: 'b-Qmet', titel: 'Warmte die een metaal afstaat', gen(H) {
        const s = W.stof(H, 'MET', 'c', MET), m = H.n(0.20, 3.0, 2), Tb = H.int(60, 200), Te = H.int(15, 30), Q = s.w.v * m.v * (Tb - Te);
        return { tekst: `Een blok ${s.naam} van ${m.t} kg koelt af van ${Tb} °C tot ${Te} °C.<br>Bereken hoeveel warmte het blok afstaat. Zoek de soortelijke warmte op in ${s.tab}.`, antw: Q, dim: 'E', sig: sm(m, s.w), eenheid: 'kJ',
          valk: [[s.w.v * m.v * Tb, 'Gebruik het temperatuurverschil.'], [s.w.v * m.v * (Tb - Te + 273), 'Een temperatuurverschil in °C is gelijk aan dat in K.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg, Δ<i>T</i> = ${Tb} − ${Te} = ${Tb - Te} K`, `<i>c</i> = ${s.tekst} (${s.tab})`], '<i>Q</i><sub>af</sub>', [`<i>Q</i> = <i>cm</i>Δ<i>T</i> = ${s.w.t} × ${m.t} × ${Tb - Te} = ${H.f(Q, 3)} J`]) }; } },
    { id: 'b-c', titel: 'Soortelijke warmte uit een meting', gen(H) {
        const m = H.n(0.20, 2.0, 2), dT = H.int(5, 40), c = H.kies([880, 460, 387, 129, 2430, 1650]), Q = H.n(c * m.v * dT, c * m.v * dT, 2), cc = Q.v / (m.v * dT);
        return { tekst: `Om ${m.t} kg van een onbekende stof ${dT} °C warmer te maken is ${H.f(Q.v, 2)} J nodig.<br>Bereken de soortelijke warmte van de stof.`, antw: cc, dim: 'cw', sig: sm(m, Q), eenheid: 'J kg⁻¹ K⁻¹',
          valk: [[Q.v * m.v / dT, 'Deel door de massa en door Δ<i>T</i>.'], [Q.v / dT, 'Je moet ook door de massa delen.']],
          uitleg: H.uitw([`<i>Q</i> = ${H.f(Q.v, 2)} J, <i>m</i> = ${m.t} kg, Δ<i>T</i> = ${dT} K`], '<i>c</i>', [`<i>Q</i> = <i>cm</i>Δ<i>T</i> → <i>c</i> = <i>Q</i>/(<i>m</i>Δ<i>T</i>)`, `<i>c</i> = ${H.f(Q.v, 2)} / (${m.t} × ${dT}) = ${H.f(cc, 3)} J kg⁻¹ K⁻¹`]) }; } },
    { id: 'b-dT', titel: 'Temperatuurstijging uit de warmte', gen(H) {
        const s = W.stof(H, 'VLOEI', 'c', VL), m = H.n(0.10, 1.5, 2), Q = H.n(2, 60, 2), dT = Q.v * 1e3 / (s.w.v * m.v);
        if (dT > 80) return this.gen(H);
        return { tekst: `Aan ${m.t} kg ${s.naam} wordt ${Q.t} kJ warmte toegevoerd.<br>Bereken de temperatuurstijging in K. Zoek de soortelijke warmte op in ${s.tab}.`, antw: dT, dim: 'temp', sig: sm(m, Q, s.w), eenheid: 'K',
          valk: [[Q.v / (s.w.v * m.v), 'Reken kJ om naar J.'], [Q.v * 1e3 / (CW * m.v), 'Gebruik de soortelijke warmte van ' + s.naam + ', niet die van water.']],
          uitleg: H.uitw([`<i>Q</i> = ${Q.t} kJ = ${H.f(Q.v * 1e3, Q.s)} J, <i>m</i> = ${m.t} kg`, `<i>c</i> = ${s.tekst} (${s.tab})`], 'Δ<i>T</i>', [`Δ<i>T</i> = <i>Q</i>/(<i>cm</i>) = ${H.f(Q.v * 1e3, Q.s)} / (${s.w.t} × ${m.t}) = ${H.f(dT, 3)} K`]) }; } },
    { id: 'b-C', titel: 'Rekenen met de warmtecapaciteit', gen(H) {
        const C = H.n(40, 900, 2), dT = H.int(10, 70), Q = C.v * dT;
        return { tekst: `Een pan heeft een warmtecapaciteit van ${C.t} J K⁻¹. De pan wordt ${dT} °C warmer.<br>Bereken hoeveel warmte de pan opneemt.`, antw: Q, dim: 'E', sig: sm(C, 2), eenheid: Q > 2e4 ? 'kJ' : 'J',
          valk: [[C.v / dT, 'Vermenigvuldig: <i>Q</i> = <i>C</i>Δ<i>T</i>.'], [C.v * (dT + 273), 'Een temperatuurstijging in °C is gelijk aan die in K.']],
          uitleg: H.uitw([`<i>C</i> = ${C.t} J K⁻¹, Δ<i>T</i> = ${dT} K`], '<i>Q</i>', [`<i>Q</i> = <i>C</i>Δ<i>T</i> = ${C.t} × ${dT} = ${H.f(Q, 3)} J`]) }; } },
    { id: 'b-Cbep', titel: 'Warmtecapaciteit uit een meting', gen(H) {
        const Q = H.n(2.0, 30, 2), dT = H.int(10, 60), C = Q.v * 1e3 / dT;
        return { tekst: `Een kopje neemt ${Q.t} kJ warmte op en wordt daardoor ${dT} °C warmer.<br>Bereken de warmtecapaciteit van het kopje.`, antw: C, dim: 'Cw', sig: Q.s, eenheid: 'J K⁻¹',
          valk: [[Q.v / dT, 'Reken kJ om naar J.'], [Q.v * 1e3 * dT, 'Deel door Δ<i>T</i>.']],
          uitleg: H.uitw([`<i>Q</i> = ${Q.t} kJ = ${H.f(Q.v * 1e3, Q.s)} J, Δ<i>T</i> = ${dT} K`], '<i>C</i>', [`<i>C</i> = <i>Q</i>/Δ<i>T</i> = ${H.f(Q.v * 1e3, Q.s)} / ${dT} = ${H.f(C, 3)} J K⁻¹`]) }; } },
    { id: 'b-eta', titel: 'Rendement berekenen', gen(H) {
        const Pin = H.kies([500, 800, 1200, 1500, 2000, 2200]), t = H.n(2.0, 8.0, 2), eta = H.r(0.55, 0.92), Q = H.n(Pin * t.v * 60 * eta, Pin * t.v * 60 * eta, 3), e = Q.v / (Pin * t.v * 60);
        return { tekst: `Een waterkoker van ${Pin} W staat ${t.t} minuten aan. Het water neemt in die tijd ${H.f(Q.v, 3)} J warmte op.<br>Bereken het rendement in procent.`, antw: e * 100, dim: 'pct', sig: sm(t, 3), eenheid: '%',
          valk: [[Pin * t.v * 60 / Q.v * 100, 'Rendement = nuttig / toegevoerd.'], [Q.v / (Pin * t.v) * 100, 'Reken de minuten om naar seconden.']],
          uitleg: H.uitw([`<i>P</i> = ${Pin} W, <i>t</i> = ${t.t} min = ${H.f(t.v * 60, t.s)} s`, `<i>Q</i><sub>op</sub> = ${H.f(Q.v, 3)} J`], 'η', [`<i>E</i><sub>in</sub> = <i>Pt</i> = ${Pin} × ${H.f(t.v * 60, t.s)} = ${H.f(Pin * t.v * 60, 3)} J`, `η = <i>E</i><sub>nuttig</sub>/<i>E</i><sub>in</sub> × 100% = ${H.f(Q.v, 3)} / ${H.f(Pin * t.v * 60, 3)} × 100% = ${H.f(e * 100, 3)}%`]) }; } },
    { id: 'b-Ein', titel: 'Toegevoerde energie bij een rendement', gen(H) {
        const m = H.kies([60, 80, 90, 100, 120]), Tb = H.kies([10, 12, 15]), Te = H.kies([38, 40, 42]), eta = H.kies([0.75, 0.80, 0.85, 0.90, 0.95]), Q = m * CW * (Te - Tb), E = Q / eta;
        return { tekst: `Een boiler met een rendement van ${fu(eta, 2)} warmt ${m} kg douchewater op van ${Tb} °C naar ${Te} °C (<i>c</i><sub>water</sub> = 4,18·10³ J kg⁻¹ K⁻¹).<br>Bereken de energie die de boiler daarvoor gebruikt, in MJ.`, antw: E, dim: 'E', sig: 2, eenheid: 'MJ',
          valk: [[Q, 'Dat is de nuttige energie; de boiler gebruikt meer: <i>E</i><sub>in</sub> = <i>E</i><sub>nuttig</sub>/η.'], [Q * eta, 'Deel door het rendement in plaats van te vermenigvuldigen.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, Δ<i>T</i> = ${Te - Tb} K, η = ${fu(eta, 2)}`, '<i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹'], '<i>E</i><sub>in</sub>', [`<i>Q</i> = <i>cm</i>Δ<i>T</i> = 4,18·10³ × ${m} × ${Te - Tb} = ${H.f(Q, 3)} J`, `η = <i>E</i><sub>nuttig</sub>/<i>E</i><sub>in</sub> → <i>E</i><sub>in</sub> = ${H.f(Q, 3)} / ${fu(eta, 2)} = ${H.f(E, 3)} J = ${H.f(E / 1e6, 3)} MJ`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Warmtetransport, warmte en temperatuur, mengen en rendement verklaren.',
    items: [
    { id: 'u01', type: 'twee', v: 'Je brandt je hand aan een hete pan.<br><b>Welke vorm van warmtetransport is dat vooral?</b>', o1: ['Geleiding', 'Stroming', 'Straling'], a1: 0,
      o2: ['De snel trillende moleculen van de pan laten de moleculen van je hand harder meetrillen', 'Er stroomt warme lucht van de pan naar je hand', 'De pan zendt infrarode straling uit die je hand verbrandt', 'Warme moleculen van de pan bewegen je hand in'], a2: 0, uitleg: 'Bij aanraken gaat de warmte door geleiding: botsende, trillende moleculen geven bewegingsenergie door.' },
    { id: 'u02', type: 'twee', v: 'Zendt een pan met kokende aardappels straling uit?<br><b>Kies het antwoord en de reden.</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Alle voorwerpen zenden infrarode straling uit, en hoe warmer hoe meer', 'Alleen gloeiende voorwerpen zenden straling uit', 'Straling ontstaat alleen bij een vlam', 'Alleen de zon zendt warmtestraling uit'], a2: 0, uitleg: 'Elk voorwerp zendt infrarode straling uit; een hete pan meer dan een koude.' },
    { id: 'u03', v: 'Wat is het verschil tussen warmte en temperatuur?', o: ['Warmte is energie die wordt overgedragen; temperatuur is een maat voor de bewegingsenergie van de moleculen', 'Er is geen verschil', 'Temperatuur is energie, warmte is een maat voor snelheid', 'Warmte meet je in °C, temperatuur in J'], a: 0, uitleg: 'Warmte (J) is energie die van warm naar koud stroomt. Temperatuur (K of °C) is een maat voor de gemiddelde bewegingsenergie van de moleculen.' },
    { id: 'u04', v: 'Je mengt warm en koud water. Waardoor ontstaat er één eindtemperatuur?', o: ['De snelle moleculen botsen met de langzame en geven bewegingsenergie door tot de verdeling overal gelijk is', 'Het koude water stijgt op', 'Het warme water verdampt', 'De moleculen worden even groot'], a: 0, uitleg: 'Door botsingen wordt bewegingsenergie overgedragen. Uiteindelijk is de gemiddelde bewegingsenergie (de temperatuur) overal gelijk.' },
    { id: 'u05', type: 'twee', v: 'Je giet 100 g water van 60 °C bij 100 g alcohol van 20 °C (zonder warmteverlies).<br><b>Is de eindtemperatuur hoger of lager dan 40 °C?</b>', o1: ['Hoger', 'Lager', 'Precies 40 °C'], a1: 0,
      o2: ['Alcohol heeft een kleinere soortelijke warmte: het warmt meer op dan het water afkoelt', 'Alcohol heeft een grotere soortelijke warmte', 'Bij gelijke massa ligt de eindtemperatuur altijd in het midden', 'Alcohol verdampt'], a2: 0, fb2: [null, 'Kijk in BiNaS 11: <i>c</i><sub>alcohol</sub> = 2,43·10³, <i>c</i><sub>water</sub> = 4,18·10³ J kg⁻¹ K⁻¹.', 'Dat geldt alleen bij dezelfde stof.', 'Je mag verdampen hier verwaarlozen.'], uitleg: 'Met water bij water zou het 40 °C worden. <i>c</i><sub>alcohol</sub> < <i>c</i><sub>water</sub>: als het water 1 °C afkoelt, warmt de alcohol meer dan 1 °C op. De eindtemperatuur ligt boven 40 °C.' },
    { id: 'u06', type: 'twee', v: 'Je wilt je koffie zo lang mogelijk warm houden en drinkt hem pas later.<br><b>Kun je de koude melk er beter meteen of pas later in doen?</b>', o1: ['Meteen', 'Later', 'Dat maakt niet uit'], a1: 0,
      o2: ['Het temperatuurverschil met de omgeving wordt kleiner, dus de koffie verliest minder warmte', 'Melk isoleert de koffie', 'De melk wordt later warmer', 'Koude melk houdt warmte vast'], a2: 0, uitleg: 'Het warmteverlies is groter bij een groter temperatuurverschil met de omgeving. Met melk erin is de koffie minder heet en verliest hij langzamer warmte.' },
    { id: 'u07', v: 'Je verwarmt water met een dompelaar die onderin het glas hangt. Waardoor wordt al het water warm?', o: ['Stroming: het verwarmde water krijgt een kleinere dichtheid en stijgt, koud water zakt naar de dompelaar', 'Straling van de dompelaar bereikt al het water tegelijk', 'Geleiding door het glas', 'Warm water zakt naar beneden'], a: 0, uitleg: 'Er ontstaat een stroming (circulatie): warm water stijgt op, koud water zakt.' },
    { id: 'u08', type: 'twee', v: 'Een heteluchtballon stijgt op als de lucht erin verwarmd wordt.<br><b>Wat verandert er in de ballon?</b>', o1: ['De dichtheid van de lucht neemt af', 'De massa van de lucht neemt toe', 'De dichtheid van de lucht neemt toe'], a1: 0,
      o2: ['De moleculen bewegen sneller, de lucht zet uit en er past minder lucht in de ballon', 'Warme moleculen zijn lichter', 'Warme lucht bevat minder zuurstof', 'De ballon trekt de lucht omhoog'], a2: 0, uitleg: 'De lucht zet uit: minder massa per volume. Is de ballon als geheel minder dicht dan de buitenlucht, dan stijgt hij.' },
    { id: 'u09', type: 'twee', v: 'Een dompelaar zet alle elektrische energie om in warmte. Toch is het rendement voor het opwarmen van het water kleiner dan 1.<br><b>Hoe kan dat?</b>', o1: ['Niet alle warmte gaat naar het water', 'Er gaat energie verloren', 'Het rendement is toch 1'], a1: 0,
      o2: ['Ook het glas, de dompelaar zelf en de omgeving worden warm', 'Er wordt energie vernietigd', 'Warmte is geen energie', 'De stroomdraden kosten geen energie'], a2: 0, uitleg: 'De warmte gaat ook naar het glas, de omgeving en de draden. Alleen de warmte die het water opneemt, is nuttig.' },
    { id: 'u10', type: 'twee', v: 'Een warmtepomp levert 3 J warmte aan het huis voor elke 1 J elektrische energie. Het ‘rendement’ is dus 3.<br><b>Is dat in strijd met de wet van behoud van energie?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De pomp haalt de meeste warmte uit de omgeving (bodem, water of lucht)', 'Energie kan ontstaan in een pomp', 'Warmte telt niet mee als energie', 'Het rendement is altijd kleiner dan 1, dus het klopt niet'], a2: 0, uitleg: 'De warmtepomp verplaatst warmte uit de omgeving naar het huis. De elektrische energie is alleen nodig om die warmte te verplaatsen.' },
    { id: 'u11', v: 'Twee blokken van 1 kg, één van aluminium en één van lood, krijgen evenveel warmte. Welk blok wordt het warmst?', o: ['Lood: dat heeft de kleinste soortelijke warmte', 'Aluminium: dat geleidt beter', 'Ze worden even warm', 'Lood: dat heeft de grootste dichtheid'], a: 0, fb: [null, 'De warmtegeleiding bepaalt hoe snel, niet hoeveel.', 'Kijk naar <i>c</i> in BiNaS 8.', 'De dichtheid doet er niet toe; het gaat om <i>c</i>.'], uitleg: 'Δ<i>T</i> = <i>Q</i>/(<i>cm</i>). <i>c</i><sub>lood</sub> = 0,128·10³ is veel kleiner dan <i>c</i><sub>aluminium</sub> = 0,88·10³ J kg⁻¹ K⁻¹.' },
    { id: 'u12', v: 'Je meet de soortelijke warmte van koper door een heet blokje in koud water te doen. Er gaat warmte verloren aan de omgeving. Wordt je uitkomst te groot of te klein?', o: ['Te klein: het water warmt minder op, dus je denkt dat het koper minder warmte afstond', 'Te groot: het water warmt meer op', 'Dat maakt niets uit', 'Te groot: de omgeving geeft warmte aan het koper'], a: 0, uitleg: 'Door verlies neemt het water minder warmte op. Je rekent dan met een te kleine <i>Q</i>, en vindt een te kleine <i>c</i><sub>koper</sub>.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Warmte-uitwisseling (Q_op = Q_af), mengen, voorwerp plus inhoud, rendement en vermogen.',
    templates: [
    { id: 'g-meng', titel: 'Eindtemperatuur na mengen', steun: ['b-Q'], gen(H) {
        const m1 = H.n(100, 400, 2), T1 = H.int(60, 90), m2 = H.n(100, 400, 2), T2 = H.int(10, 25), Te = (m1.v * T1 + m2.v * T2) / (m1.v + m2.v);
        return { tekst: `Je giet ${m1.t} g water van ${T1} °C bij ${m2.t} g water van ${T2} °C. Er gaat geen warmte verloren.<br>Bereken de eindtemperatuur.`, antw: Te, dim: 'tC', sig: Te >= 10 ? 2 : 1, eenheid: '°C', marge: 0.03,
          valk: [[(T1 + T2) / 2, 'Het gemiddelde geldt alleen bij gelijke massa\'s.']],
          uitleg: H.uitw([`warm: <i>m</i> = ${m1.t} g, <i>T</i> = ${T1} °C`, `koud: <i>m</i> = ${m2.t} g, <i>T</i> = ${T2} °C`], '<i>T</i><sub>eind</sub>', ['<i>Q</i><sub>af</sub> = <i>Q</i><sub>op</sub> → <i>cm</i><sub>1</sub>(<i>T</i><sub>1</sub> − <i>T</i><sub>e</sub>) = <i>cm</i><sub>2</sub>(<i>T</i><sub>e</sub> − <i>T</i><sub>2</sub>); <i>c</i> valt weg', `${m1.t} × (${T1} − <i>T</i><sub>e</sub>) = ${m2.t} × (<i>T</i><sub>e</sub> − ${T2})`, `<i>T</i><sub>e</sub> = (${m1.t} × ${T1} + ${m2.t} × ${T2}) / (${m1.t} + ${m2.t}) = ${H.f(Te, 3)} °C`]) }; } },
    { id: 'g-melk', titel: 'Begintemperatuur van de melk', steun: ['b-dT'], gen(H) {
        const mk = H.kies([100, 120, 150, 200]), Tk = H.kies([80, 85, 90]), Te = Tk - H.kies([4, 5, 6]), mm = H.kies([8.0, 10, 12, 15]), cm = 3900, Q = CW * mk * 1e-3 * (Tk - Te), dT = Q / (cm * mm * 1e-3), Tm = Te - dT;
        if (Tm < 2 || Tm > 25) return this.gen(H);
        return { tekst: `In ${mk} g koffie van ${Tk} °C doe je ${H.f(mm, 2)} g melk. De eindtemperatuur is ${Te} °C. Neem voor koffie <i>c</i> = 4,18·10³ J kg⁻¹ K⁻¹ en voor melk <i>c</i> = 3,9·10³ J kg⁻¹ K⁻¹. Verwaarloos het kopje en de omgeving.<br>Bereken de temperatuur die de melk had.`, antw: Tm, dim: 'tC', sig: 2, eenheid: '°C', marge: 0.05,
          valk: [[dT, 'Dat is de temperatuurstijging van de melk; trek die af van de eindtemperatuur.'], [Te + dT, 'De melk was kouder dan de eindtemperatuur.']],
          uitleg: H.uitw([`koffie: ${mk} g, ${Tk} → ${Te} °C`, `melk: ${H.f(mm, 2)} g, <i>c</i> = 3,9·10³ J kg⁻¹ K⁻¹`], '<i>T</i><sub>melk</sub>', [`<i>Q</i><sub>af</sub> = 4,18·10³ × ${H.f(mk * 1e-3, 3)} × ${Tk - Te} = ${H.f(Q, 3)} J`, `<i>Q</i><sub>op</sub> = <i>Q</i><sub>af</sub> → Δ<i>T</i><sub>melk</sub> = ${H.f(Q, 3)} / (3,9·10³ × ${H.f(mm * 1e-3, 2)}) = ${H.f(dT, 3)} K`, `<i>T</i><sub>melk</sub> = ${Te} − ${H.f(dT, 3)} = ${H.f(Tm, 2)} °C`]) }; } },
    { id: 'g-c', titel: 'Soortelijke warmte van een metaalblokje', steun: ['b-c'], gen(H) {
        const s = W.stof(H, 'MET', 'c', ['koper', 'aluminium', 'ijzer', 'zink', 'nikkel']), mb = H.n(80, 250, 3), V = H.kies([100, 150, 200]), Tw = 20.0;
        const Te0 = (s.w.v * mb.v * 100 + CW * V * Tw) / (s.w.v * mb.v + CW * V), Te = Math.round(Te0 * 10) / 10, c = CW * V * 1e-3 * (Te - Tw) / (mb.v * 1e-3 * (100 - Te));
        if (Te - Tw < 3) return this.gen(H);
        return { tekst: `Een blokje metaal van ${mb.t} g wordt in kokend water tot 100 °C verwarmd. Daarna gaat het in ${V} mL water van 20,0 °C in een thermoskan. De eindtemperatuur wordt ${fu(Te, 1)} °C. Verwaarloos warmte naar de thermoskan en de omgeving.<br>Bereken de soortelijke warmte van het metaal.`, antw: c, dim: 'cw', sig: 2, eenheid: 'J kg⁻¹ K⁻¹', marge: 0.03,
          valk: [[CW * V * 1e-3 * (Te - Tw) / (mb.v * 1e-3 * Te), 'Het metaal koelt af van 100 °C tot de eindtemperatuur.']],
          uitleg: H.uitw([`water: ${V} g, Δ<i>T</i> = ${fu(Te, 1)} − 20,0 = ${fu(Te - Tw, 1)} K`, `metaal: ${mb.t} g, Δ<i>T</i> = 100 − ${fu(Te, 1)} = ${fu(100 - Te, 1)} K`], '<i>c</i><sub>metaal</sub>', [`<i>Q</i><sub>op</sub> = 4,18·10³ × ${H.f(V * 1e-3, 3)} × ${fu(Te - Tw, 1)} = ${H.f(CW * V * 1e-3 * (Te - Tw), 3)} J`, `<i>Q</i><sub>af</sub> = <i>Q</i><sub>op</sub> → <i>c</i> = ${H.f(CW * V * 1e-3 * (Te - Tw), 3)} / (${H.f(mb.v * 1e-3, 3)} × ${fu(100 - Te, 1)}) = ${H.f(c, 3)} J kg⁻¹ K⁻¹`, `(Dat past bij ${s.naam}: ${s.tekst}.)`]) }; } },
    { id: 'g-dompel', titel: 'Dompelaar in een glas water', steun: ['b-Q'], gen(H) {
        const P = H.kies([300, 400, 500, 600]), t = H.n(1.0, 3.0, 2), m = H.n(150, 400, 2), C = H.kies([40, 60, 80]), E = P * t.v * 60, dT = E / (m.v * 1e-3 * CW + C);
        return { tekst: `Een dompelaar van ${P} W verwarmt ${t.t} minuten lang ${m.t} g water in een glas met een warmtecapaciteit van ${C} J K⁻¹ (<i>c</i><sub>water</sub> = 4,18·10³ J kg⁻¹ K⁻¹). Alle energie gaat naar het water en het glas.<br>Bereken de temperatuurstijging in K.`, antw: dT, dim: 'temp', sig: 2, eenheid: 'K',
          valk: [[E / (m.v * 1e-3 * CW), 'Vergeet het glas niet: <i>E</i> = (<i>mc</i> + <i>C</i>)Δ<i>T</i>.'], [P * t.v / (m.v * 1e-3 * CW + C), 'Reken de minuten om naar seconden.']],
          uitleg: H.uitw([`<i>P</i> = ${P} W, <i>t</i> = ${t.t} min = ${H.f(t.v * 60, t.s)} s`, `<i>m</i> = ${H.f(m.v * 1e-3, m.s)} kg, <i>C</i><sub>glas</sub> = ${C} J K⁻¹`], 'Δ<i>T</i>', [`<i>E</i> = <i>Pt</i> = ${P} × ${H.f(t.v * 60, t.s)} = ${H.f(E, 3)} J`, `<i>E</i> = <i>Q</i><sub>water</sub> + <i>Q</i><sub>glas</sub> = (<i>mc</i> + <i>C</i>)Δ<i>T</i>`, `Δ<i>T</i> = ${H.f(E, 3)} / (${H.f(m.v * 1e-3, m.s)} × 4,18·10³ + ${C}) = ${H.f(dT, 3)} K`]) }; } },
    { id: 'g-koker', titel: 'Vermogen van een waterkoker', steun: ['b-Ein'], gen(H) {
        const V = H.n(0.50, 1.7, 2), Tb = H.int(12, 20), eta = H.kies([0.80, 0.85, 0.90]), t = H.n(2.5, 6.0, 2), Q = CW * V.v * (100 - Tb), P = Q / eta / (t.v * 60);
        return { tekst: `Je brengt ${V.t} L water van ${Tb} °C aan de kook in een waterkoker met een rendement van ${fu(eta, 2)}. Na ${t.t} min kookt het water (<i>c</i><sub>water</sub> = 4,18·10³ J kg⁻¹ K⁻¹, 1 L water = 1 kg).<br>Bereken het elektrisch vermogen van de waterkoker.`, antw: P, dim: 'P', sig: 2, eenheid: 'kW',
          valk: [[Q / (t.v * 60), 'Dat is het nuttige vermogen; deel ook door het rendement.'], [Q * eta / (t.v * 60), 'Deel door het rendement.'], [Q / eta / t.v, 'Reken de minuten om naar seconden.']],
          uitleg: H.uitw([`<i>m</i> = ${H.f(V.v, V.s)} kg, Δ<i>T</i> = 100 − ${Tb} = ${100 - Tb} K`, `η = ${fu(eta, 2)}, <i>t</i> = ${H.f(t.v * 60, t.s)} s`], '<i>P</i>', [`<i>Q</i> = 4,18·10³ × ${H.f(V.v, V.s)} × ${100 - Tb} = ${H.f(Q, 3)} J`, `<i>E</i><sub>in</sub> = <i>Q</i>/η = ${H.f(Q / eta, 3)} J`, `<i>P</i> = <i>E</i>/<i>t</i> = ${H.f(Q / eta, 3)} / ${H.f(t.v * 60, t.s)} = ${H.f(P, 3)} W`]) }; } },
    { id: 'g-pan', titel: 'Warmtecapaciteit van een pan', steun: ['b-C'], gen(H) {
        const mc = H.n(80, 200, 2), ms = H.n(100, 400, 2), Cu = W.MET.koper.c, St = W.ALL['roestvrij staal'].c, C = Cu.v * mc.v * 1e-3 + St.v * ms.v * 1e-3;
        return { tekst: `Een pan bestaat uit een koperen bodem van ${mc.t} g en een roestvrijstalen rest van ${ms.t} g.<br>Bereken de warmtecapaciteit van de pan. Zoek de soortelijke warmte van koper op in BiNaS tabel 8 en die van roestvrij staal in tabel 9.`, antw: C, dim: 'Cw', sig: 2, eenheid: 'J K⁻¹',
          valk: [[Cu.v * mc.v + St.v * ms.v, 'Reken de massa\'s om naar kg.'], [(Cu.v + St.v) * (mc.v + ms.v) * 1e-3 / 2, 'Reken elk deel apart: <i>C</i> = <i>c</i><sub>1</sub><i>m</i><sub>1</sub> + <i>c</i><sub>2</sub><i>m</i><sub>2</sub>.']],
          uitleg: H.uitw([`<i>m</i><sub>koper</sub> = ${H.f(mc.v * 1e-3, mc.s)} kg, <i>c</i> = 0,387·10³ J kg⁻¹ K⁻¹`, `<i>m</i><sub>staal</sub> = ${H.f(ms.v * 1e-3, ms.s)} kg, <i>c</i> = 0,46·10³ J kg⁻¹ K⁻¹`], '<i>C</i>', [`<i>C</i> = <i>c</i><sub>koper</sub><i>m</i><sub>koper</sub> + <i>c</i><sub>staal</sub><i>m</i><sub>staal</sub>`, `<i>C</i> = 387 × ${H.f(mc.v * 1e-3, mc.s)} + 460 × ${H.f(ms.v * 1e-3, ms.s)} = ${H.f(C, 3)} J K⁻¹`]) }; } },
    /* VWO-EXTRA */
    { id: 'g-olie', titel: 'Olie en water mengen', steun: ['b-dT'], gen(H) {
        const s = W.stof(H, 'VLOEI', 'c', ['olijfolie', 'glycerol', 'alcohol', 'petroleum']), m1 = H.n(20, 60, 2), T1 = H.int(30, 45), m2 = H.n(60, 150, 2), T2 = H.int(60, 80);
        const a = s.w.v * m1.v, b = CW * m2.v, Te = (a * T1 + b * T2) / (a + b);
        return { tekst: `Je giet ${m1.t} g ${s.naam} van ${T1} °C bij ${m2.t} g water van ${T2} °C (<i>c</i><sub>water</sub> = 4,18·10³ J kg⁻¹ K⁻¹). Er gaat geen warmte verloren.<br>Bereken de eindtemperatuur. Zoek de soortelijke warmte van ${s.naam} op in ${s.tab}.`, antw: Te, dim: 'tC', sig: 2, eenheid: '°C', marge: 0.02,
          valk: [[(m1.v * T1 + m2.v * T2) / (m1.v + m2.v), 'De soortelijke warmtes zijn verschillend: die vallen niet weg.']],
          uitleg: H.uitw([`${s.naam}: ${m1.t} g, ${T1} °C, <i>c</i> = ${s.tekst}`, `water: ${m2.t} g, ${T2} °C`], '<i>T</i><sub>e</sub>', [`<i>Q</i><sub>af,water</sub> = <i>Q</i><sub>op,${s.naam}</sub>`, `4,18·10³ × ${H.f(m2.v * 1e-3, m2.s)} × (${T2} − <i>T</i><sub>e</sub>) = ${s.w.t} × ${H.f(m1.v * 1e-3, m1.s)} × (<i>T</i><sub>e</sub> − ${T1})`, `${H.f(b * 1e-3, 3)} × (${T2} − <i>T</i><sub>e</sub>) = ${H.f(a * 1e-3, 3)} × (<i>T</i><sub>e</sub> − ${T1}) → <i>T</i><sub>e</sub> = ${H.f(Te, 3)} °C`]) }; } },
    { id: 'g-panwater', titel: 'Koud water in een warme pan', steun: ['b-C'], gen(H) {
        const C = H.n(60, 150, 3), Tp = 20, mw = H.n(150, 300, 2), Tw = H.kies([4.0, 5.0, 6.0]), Te = (C.v * Tp + CW * mw.v * 1e-3 * Tw) / (C.v + CW * mw.v * 1e-3);
        return { tekst: `Een pan van 20 °C heeft een warmtecapaciteit van ${C.t} J K⁻¹. Je giet er ${mw.t} g water van ${fu(Tw, 1)} °C in (<i>c</i><sub>water</sub> = 4,18·10³ J kg⁻¹ K⁻¹). Verwaarloos de omgeving.<br>Bereken de eindtemperatuur.`, antw: Te, dim: 'tC', sig: 2, eenheid: '°C', marge: 0.02,
          valk: [[(Tp + Tw) / 2, 'De pan en het water hebben niet dezelfde warmtecapaciteit.']],
          uitleg: H.uitw([`pan: <i>C</i> = ${C.t} J K⁻¹, 20 °C`, `water: ${H.f(mw.v * 1e-3, mw.s)} kg, ${fu(Tw, 1)} °C`], '<i>T</i><sub>e</sub>', [`<i>Q</i><sub>af</sub> = <i>C</i>(20 − <i>T</i><sub>e</sub>) = <i>Q</i><sub>op</sub> = <i>cm</i>(<i>T</i><sub>e</sub> − ${fu(Tw, 1)})`, `${C.t} × (20 − <i>T</i><sub>e</sub>) = ${H.f(CW * mw.v * 1e-3, 3)} × (<i>T</i><sub>e</sub> − ${fu(Tw, 1)})`, `<i>T</i><sub>e</sub> = ${H.f(Te, 3)} °C`]) }; } },
    { id: 'g-magnetron', titel: 'Melk in de magnetron', steun: ['b-C'], gen(H) {
        const V = H.kies([150, 200, 250]), mg = H.kies([50, 80, 100]), P = H.kies([600, 800, 900]), Tb = H.kies([6, 8, 10]), Te = H.kies([60, 65, 70]), C = 3900 * V * 1.03e-3 + 800 * mg * 1e-3, t = C * (Te - Tb) / P;
        return { tekst: `Je verwarmt een glas met ${V} mL melk in een magnetron van ${P} W van ${Tb} °C tot ${Te} °C. Gegevens: ρ<sub>melk</sub> = 1,03·10³ kg m⁻³, <i>c</i><sub>melk</sub> = 3,9·10³ J kg⁻¹ K⁻¹; het glas heeft een massa van ${mg} g en <i>c</i><sub>glas</sub> = 0,8·10³ J kg⁻¹ K⁻¹. Neem aan dat alle energie naar de melk en het glas gaat.<br>Bereken hoe lang dat duurt.`, antw: t, dim: 't', sig: 2, eenheid: 's',
          valk: [[3900 * V * 1.03e-3 * (Te - Tb) / P, 'Ook het glas warmt op.']],
          uitleg: H.uitw([`<i>m</i><sub>melk</sub> = ρ<i>V</i> = 1,03·10³ × ${H.f(V * 1e-6, 3)} = ${H.f(V * 1.03e-3, 3)} kg`, `<i>m</i><sub>glas</sub> = ${H.f(mg * 1e-3, 2)} kg, Δ<i>T</i> = ${Te - Tb} K, <i>P</i> = ${P} W`], '<i>t</i>', [`<i>C</i> = 3,9·10³ × ${H.f(V * 1.03e-3, 3)} + 0,8·10³ × ${H.f(mg * 1e-3, 2)} = ${H.f(C, 3)} J K⁻¹`, `<i>Q</i> = <i>C</i>Δ<i>T</i> = ${H.f(C * (Te - Tb), 3)} J`, `<i>t</i> = <i>Q</i>/<i>P</i> = ${H.f(t, 3)} s`]) }; } },
    { id: 'g-asfalt', titel: 'Zon op het asfalt', steun: ['b-dT'], gen(H) {
        const I = H.kies([400, 500, 600, 700]), d = H.n(10, 20, 2), r = W.VAST.asfalt, c = W.VAST.asfalt.c, m = r.rho.v * d.v * 0.01, E = I * 3600, dT = E / (c.v * m);
        return { tekst: `Op een zonnige dag valt er ${I} W zonlicht op elke m² asfalt. Neem aan dat het asfalt alle energie opneemt en vasthoudt. De asfaltlaag is ${d.t} cm dik.<br>Bereken hoeveel graden de temperatuur van het asfalt in één uur stijgt. Zoek de dichtheid en de soortelijke warmte van asfalt op in BiNaS tabel 10A.`, antw: dT, dim: 'temp', sig: 2, eenheid: 'K',
          valk: [[I * 60 / (c.v * m), 'Eén uur is 3600 s.'], [E / (c.v * r.rho.v * d.v), 'Reken de dikte om naar m.']],
          uitleg: H.uitw([`per m²: <i>V</i> = 1,0 × ${H.f(d.v * 0.01, d.s)} = ${H.f(d.v * 0.01, d.s)} m³`, 'ρ = 1,2·10³ kg m⁻³, <i>c</i> = 0,92·10³ J kg⁻¹ K⁻¹ (BiNaS 10A)'], 'Δ<i>T</i> in 1 uur', [`<i>m</i> = ρ<i>V</i> = ${H.f(m, 3)} kg`, `<i>E</i> = <i>Pt</i> = ${I} × 3600 = ${H.f(E, 3)} J`, `Δ<i>T</i> = <i>E</i>/(<i>cm</i>) = ${H.f(E, 3)} / (920 × ${H.f(m, 3)}) = ${H.f(dT, 3)} K`]) }; } }
    /* /VWO-EXTRA */
  ]}
  ]
};
W.schoon(window.OEFENSETS['v4h6-2']);
})();
