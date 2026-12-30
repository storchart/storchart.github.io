/* Individueel oefenen – VWO 4 · H6 Stoffen en materialen · §6.4 Halfgeleiders
   Bron: Polaris natuurkunde vwo 4, blz. 190–195 (opgaven 37–48). Gebruikt window.V4H6 uit v4-h6-1.js.
   Keuze Sjoerd (15 dec 2026): §6.4 kun je oefenen, maar zit niet in Gemengd oefenen en de toets (zie v4-h6-toets.js: zonder). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const W = window.V4H6, fu = W.fu, sm = W.sigMin;
const RSI = 625; /* BiNaS 10A: soortelijke weerstand silicium in Ω m */

window.OEFENSETS['v4h6-4'] = {
  titel: '§6.4 Halfgeleiders',
  boek: 'Polaris vwo 4, §6.4 (blz. 190–191)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Halfgeleiders, elektronen en gaten, n-type en p-type, diode met grenslaag en drempelspanning, led en zonnecel.',
    items: [
    { id: 't01', v: 'Wat is een halfgeleider?', o: ['Een stof waarin een beperkt aantal elektronen vrij door het rooster kan bewegen', 'Een metaal waarin alle bindingselektronen vrij door het rooster kunnen bewegen', 'Een isolator waarin geen enkel elektron vrij door het rooster kan bewegen', 'Een stof die alleen warmte geleidt'], a: 0, uitleg: 'Bij metalen bewegen veel elektronen vrij, bij isolatoren geen. Bij halfgeleiders een beperkt aantal.' },
    { id: 't02', v: 'Welke twee stoffen zijn voorbeelden van halfgeleiders?', o: ['Silicium en germanium', 'Koper en zilver', 'Glas en rubber', 'Fosfor en borium'], a: 0, uitleg: 'Silicium en germanium; ze worden gebruikt in NTC-weerstanden, diodes en transistoren.' },
    { id: 't03', v: 'Hoeveel bindingselektronen heeft een siliciumatoom?', o: ['4', '3', '5', '8'], a: 0, uitleg: 'Silicium heeft vier bindingselektronen; elk vormt een atoombinding met een buuratoom.' },
    { id: 't04', v: 'Waardoor wordt de binding tussen twee siliciumatomen gevormd?', o: ['Een elektronenpaar: van elk atoom één bindingselektron', 'Een vrij elektron dat tussen de twee atomen beweegt', 'Een gat', 'De vanderwaalskracht: de atomen trekken elkaar zwak aan'], a: 0, uitleg: 'Een atoombinding = een gedeeld elektronenpaar.' },
    { id: 't05', v: 'Wat ontstaat er als een elektron loskomt uit een binding in silicium?', o: ['Een vrij elektron en een gat bij het atoom', 'Alleen een vrij elektron; het atoom blijft gelijk', 'Een positief ion dat vrij door het rooster beweegt', 'Een nieuw siliciumatoom'], a: 0, uitleg: 'Het elektron beweegt vrij door het rooster en laat een ‘gat’ achter.' },
    { id: 't06', v: 'Hoe verplaatsen de gaten zich door het rooster?', o: ['Een elektron van een ander atoom vult het gat, zodat daar een nieuw gat ontstaat: tegengesteld aan de elektronen', 'De atomen met een gat schuiven door het rooster en nemen het gat mee: in dezelfde richting als de elektronen', 'Een vrij elektron vult het gat en maakt het daarna op dezelfde plaats weer leeg: de gaten blijven op hun plaats', 'De atoomkernen verschuiven'], a: 0, uitleg: 'Elektronen springen van gat naar gat; je kunt ook zeggen dat positieve gaten in tegengestelde richting bewegen.' },
    { id: 't07', v: 'Wat krijg je als je fosfor toevoegt aan silicium?', o: ['Een n-type halfgeleider', 'Een p-type halfgeleider', 'Een isolator', 'Een metaal'], a: 0, uitleg: 'Fosfor heeft vijf bindingselektronen: één extra vrij elektron per fosforatoom → n-type (negatief).' },
    { id: 't08', v: 'Wat krijg je als je boor toevoegt aan silicium?', o: ['Een p-type halfgeleider', 'Een n-type halfgeleider', 'Een diode', 'Een geleider zonder gaten'], a: 0, uitleg: 'Boor heeft drie bindingselektronen: een tekort aan elektronen = een overschot aan positieve gaten → p-type.' },
    { id: 't09', v: 'Hoeveel bindingselektronen heeft fosfor?', o: ['5', '3', '4', '6'], a: 0, uitleg: 'Fosfor: vijf, één meer dan silicium.' },
    { id: 't10', v: 'Waaruit bestaat een diode?', o: ['Een p-type en een n-type halfgeleider tegen elkaar', 'Twee n-type halfgeleiders tegen elkaar', 'Een metaal en een p-type halfgeleider tegen elkaar', 'Alleen zuiver silicium'], a: 0, uitleg: 'Een diode = p-type + n-type halfgeleider (figuur 6.13).' },
    { id: 't11', v: 'Wat is de grenslaag in een diode?', o: ['Een isolerende laag zonder vrije elektronen of gaten waar het p-type en n-type elkaar raken', 'Een geleidende laag van metaal waar het p-type en het n-type aan elkaar zijn gesoldeerd', 'De laag waar het licht ontstaat', 'Een laag met extra veel vrije elektronen en gaten waar het p-type en n-type elkaar raken'], a: 0, uitleg: 'Elektronen uit het n-type vullen gaten in het p-type: er ontstaat een isolerende grenslaag.' },
    { id: 't12', v: 'Hoe groot is de drempelspanning van een siliciumdiode?', o: ['0,7 V', '1,5 V', '0,07 V', '7 V'], a: 0, uitleg: 'Bij silicium staat er 0,7 V over de grenslaag: de drempelspanning.' },
    { id: 't13', v: 'Wanneer staat een diode in de doorlaatrichting?', o: ['Als de positieve pool met het p-type verbonden is', 'Als de positieve pool met het n-type verbonden is', 'Als er geen spanning op staat', 'Als de grenslaag breder wordt'], a: 0, uitleg: 'Plus aan p-type: de grenslaag wordt smaller en verdwijnt vanaf 0,7 V; er loopt stroom.' },
    { id: 't14', v: 'Wat gebeurt er met de grenslaag als de diode in de sperrichting staat?', o: ['Die wordt breder en er loopt geen stroom', 'Die verdwijnt en er loopt een grote stroom', 'Die blijft even breed en er loopt geen stroom', 'Die geeft licht'], a: 0, uitleg: 'Plus aan n-type: elektronen en gaten worden van de grenslaag weggetrokken; die wordt breder.' },
    { id: 't15', v: 'Wat is een led?', o: ['Een diode die licht geeft als elektronen gaten opvullen', 'Een diode die een gloeidraad verhit tot die licht geeft', 'Een zonnecel', 'Een weerstand die kleiner wordt als er licht op valt'], a: 0, uitleg: 'Light emitting diode: bij het opvullen van gaten verliezen de elektronen energie in de vorm van licht.' },
    { id: 't16', v: 'Wat ontstaat er in de grenslaag van een zonnecel als er licht op valt?', o: ['Een elektron-gatpaar', 'Een positief ion', 'Een extra fosforatoom', 'Een vrij proton'], a: 0, uitleg: 'Door de energie van de straling ontstaat een elektron-gatpaar; het elektron gaat naar het n-type, het gat naar het p-type.' },
    { id: 't17', v: 'Welke energieomzetting vindt plaats in een zonnecel?', o: ['Stralingsenergie → elektrische energie', 'Elektrische energie → stralingsenergie', 'Warmte → stralingsenergie', 'Chemische energie → elektrische energie'], a: 0, uitleg: 'Een zonnecel werkt als spanningsbron die stralingsenergie omzet in elektrische energie.' },
    { id: 't18', v: 'Hoe heet een weerstand waarvan de weerstand afneemt als de temperatuur stijgt?', o: ['NTC', 'PTC', 'LDR', 'Led'], a: 0, uitleg: 'NTC = negatieve temperatuurcoëfficiënt; zuiver silicium gedraagt zich zo.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Verhoudingen van soortelijke weerstand, dotering, zonnecellen in serie, energie in kWh en de drempelspanning van 0,7 V.',
    templates: [
    { id: 'b-verh', titel: 'Hoeveel keer beter geleidt een metaal?', gen(H) {
        const s = W.stof(H, 'MET', 'rE', ['ijzer', 'koper', 'aluminium', 'zilver', 'lood', 'zink']), f = RSI / s.w.v;
        return { tekst: `Hoeveel keer zo goed geleidt een stukje ${s.naam} als een identiek stukje silicium? Zoek de soortelijke weerstand van ${s.naam} op in BiNaS tabel 8 en die van silicium in tabel 10A.`, antw: f, dim: '-', sig: 2,
          valk: [[s.w.v / RSI, 'Je hebt de verhouding omgekeerd.'], [RSI / (s.w.v * 1e9), 'Let op de 10⁻⁹ bij de metalen.']],
          uitleg: H.uitw([`ρ<sub>${s.naam}</sub> = ${s.tekst}`, 'ρ<sub>silicium</sub> = 625 Ω m (BiNaS 10A)'], 'verhouding', ['Bij gelijke afmetingen is <i>R</i> evenredig met ρ, en geleidt het ' + s.naam + ' zoveel keer beter als ρ kleiner is.', `625 / ${s.w.t} = ${H.f(f, 3)}`]) }; } },
    { id: 'b-dot', titel: 'Extra vrije elektronen door doteren', gen(H) {
        const n = H.kies([4.5e22, 5.0e22]), per = H.kies([1e5, 1e6, 1e7]), x = n / per;
        return { tekst: `In een halfgeleider zitten ${H.f(n, 2)} atomen per cm³. Per ${H.f(per, 1).replace('1·', '')} atomen wordt er één fosforatoom toegevoegd, dat één vrij elektron oplevert.<br>Bereken hoeveel vrije elektronen er per cm³ bij komen.`, antw: x, dim: '-', sig: 2,
          valk: [[n * per, 'Deel het aantal atomen door ' + H.f(per, 1) + '.']],
          uitleg: H.uitw([`${H.f(n, 2)} atomen per cm³`, `1 op de ${H.f(per, 1)} atomen is fosfor`], 'extra vrije elektronen per cm³', [`${H.f(n, 2)} / ${H.f(per, 1)} = ${H.f(x, 2)}`]) }; } },
    { id: 'b-serie', titel: 'Zonnecellen in serie', gen(H) {
        const n = H.kies([36, 48, 60, 72]), U = H.n(0.48, 0.60, 2), Ut = n * U.v;
        return { tekst: `Een zonnepaneel bestaat uit ${n} zonnecellen in serie. Elke cel levert ${U.t} V.<br>Bereken de spanning van het paneel.`, antw: Ut, dim: 'U', sig: U.s, eenheid: 'V',
          valk: [[U.v, 'Bij serieschakeling tel je de spanningen op.']],
          uitleg: H.uitw([`${n} cellen in serie, ${U.t} V per cel`], '<i>U</i><sub>tot</sub>', [`<i>U</i><sub>tot</sub> = ${n} × ${U.t} = ${H.f(Ut, 3)} V`]) }; } },
    { id: 'b-kWh', titel: 'Energie van een zonnepaneel', gen(H) {
        const P = H.kies([250, 300, 350, 400]), u = H.n(3.0, 9.0, 2), E = P * u.v * 3600;
        return { tekst: `Een zonnepaneel levert gemiddeld ${P} W, ${u.t} uur per dag.<br>Bereken hoeveel energie het paneel per dag levert, in kWh.`, antw: E, dim: 'E', sig: u.s, eenheid: 'kWh',
          valk: [[P * u.v * 3600 * 1000, 'Reken W om naar kW.']],
          uitleg: H.uitw([`<i>P</i> = ${P} W = ${H.f(P / 1000, 2)} kW`, `<i>t</i> = ${u.t} h`], '<i>E</i>', [`<i>E</i> = <i>Pt</i> = ${H.f(P / 1000, 2)} × ${u.t} = ${H.f(P * u.v / 1000, 3)} kWh`]) }; } },
    { id: 'b-diode', titel: 'Stroom door diode en weerstand', gen(H) {
        const U = H.n(2.0, 12, 2), R = H.kies([10, 22, 47, 100, 220, 470]), I = (U.v - 0.7) / R;
        return { tekst: `Een siliciumdiode staat in de doorlaatrichting in serie met een weerstand van ${R} Ω op een spanning van ${U.t} V. Over de diode staat de drempelspanning van 0,7 V.<br>Bereken de stroomsterkte.`, antw: I, dim: 'Ia', sig: 2, eenheid: 'mA',
          valk: [[U.v / R, 'Over de diode staat 0,7 V; over de weerstand staat de rest.']],
          uitleg: H.uitw([`<i>U</i><sub>bron</sub> = ${U.t} V, <i>U</i><sub>diode</sub> = 0,7 V`, `<i>R</i> = ${R} Ω`], '<i>I</i>', [`<i>U</i><sub>R</sub> = ${U.t} − 0,7 = ${H.f(U.v - 0.7, 3)} V`, `<i>I</i> = <i>U</i><sub>R</sub>/<i>R</i> = ${H.f(U.v - 0.7, 3)} / ${R} = ${H.f(I, 3)} A`]) }; } },
    { id: 'b-sper', titel: 'Diode in de sperrichting', gen(H) {
        const U = H.n(3.0, 9.0, 2), R = H.kies([47, 100, 220]), sper = H.kies([true, false]);
        const goed = sper ? '0 mA' : `${H.f((U.v - 0.7) / R * 1000, 2)} mA`;
        const o = sper ? ['0 mA', `${H.f((U.v - 0.7) / R * 1000, 2)} mA`, `${H.f(U.v / R * 1000, 2)} mA`, `${H.f(0.7 / R * 1000, 2)} mA`] : [goed, '0 mA', `${H.f(U.v / R * 1000, 2)} mA`, `${H.f(0.7 / R * 1000, 2)} mA`];
        return { mc: true, v: `Een siliciumdiode staat in serie met een weerstand van ${R} Ω op een spanningsbron van ${U.t} V. De pluspool van de bron is verbonden met de <b>${sper ? 'n' : 'p'}-kant</b> van de diode.<br><b>Hoe groot is de stroomsterkte?</b>`, o,
          uitleg: sper ? 'Pluspool aan het n-type: de diode staat in de sperrichting. De grenslaag wordt breder en er loopt geen stroom.' : `Pluspool aan het p-type: doorlaatrichting. Over de diode staat 0,7 V, dus <i>I</i> = (${U.t} − 0,7) / ${R} = ${goed}.` }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Doteren, diode in doorlaat- en sperrichting, led, zonnecel en NTC verklaren.',
    items: [
    { id: 'u01', type: 'twee', v: 'Aan silicium wordt arseen toegevoegd. Arseen staat in dezelfde groep als fosfor.<br><b>Wat voor halfgeleider krijg je?</b>', o1: ['Een n-type', 'Een p-type'], a1: 0,
      o2: ['Arseen heeft net als fosfor vijf bindingselektronen: er komt een vrij elektron bij', 'Arseen heeft drie bindingselektronen, één minder dan silicium: er ontstaat een gat', 'Arseen is een metaal en geeft dus al zijn elektronen af aan het rooster', 'Arseen vult gaten op'], a2: 0, uitleg: 'Elementen in dezelfde groep hebben evenveel bindingselektronen: vijf → overschot aan elektronen → n-type.' },
    { id: 'u02', type: 'twee', v: 'Zuiver silicium wordt opgewarmd.<br><b>Wat gebeurt er met het aantal gaten?</b>', o1: ['Dat neemt toe', 'Dat neemt af', 'Dat blijft gelijk'], a1: 0,
      o2: ['Meer elektronen krijgen genoeg energie om los te komen, en elk laat een gat achter', 'Bij hogere temperatuur bewegen de elektronen sneller en vullen ze de gaten sneller op', 'De atomen trillen harder en komen dichter bij elkaar, waardoor gaten sluiten', 'Er komen fosforatomen bij'], a2: 0, uitleg: 'Hoe warmer, hoe meer elektron-gatparen. Daarom daalt de weerstand: silicium gedraagt zich als een NTC.' },
    { id: 'u03', v: 'De weerstand van silicium neemt af als de temperatuur stijgt. Wat is silicium dan?', o: ['Een NTC', 'Een PTC', 'Een LDR', 'Een metaal'], a: 0, uitleg: 'Negatieve temperatuurcoëfficiënt: de weerstand daalt bij stijgende temperatuur.' },
    { id: 'u04', type: 'twee', v: 'Een led staat zo in een kring dat de pluspool van de bron verbonden is met het n-type.<br><b>Geeft de led licht?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De led staat in de sperrichting: de grenslaag wordt breder en er loopt geen stroom', 'De led staat onder spanning, en een led geeft altijd licht als er spanning op staat', 'De elektronen in het n-type worden naar de grenslaag geduwd en vullen daar de gaten', 'Er loopt stroom, maar te weinig voor licht'], a2: 0, uitleg: 'Pluspool aan het n-type = sperrichting: geen stroom, dus geen licht.' },
    { id: 'u05', type: 'twee', v: 'Een diode staat in de sperrichting.<br><b>Wat gebeurt er met de grenslaag als je de spanning inschakelt?</b>', o1: ['Die wordt breder', 'Die wordt smaller', 'Die verdwijnt'], a1: 0,
      o2: ['De pluspool trekt de elektronen uit het n-type weg en de minpool de gaten uit het p-type', 'De pluspool duwt de elektronen in het n-type en de gaten in het p-type naar de grenslaag toe', 'De drempelspanning wordt groter', 'De spanning maakt in de grenslaag nieuwe elektron-gatparen, die daar blijven zitten'], a2: 0, uitleg: 'In de sperrichting worden de vrije ladingdragers van de grenslaag weggetrokken: de isolerende grenslaag wordt breder.' },
    { id: 'u06', v: 'Waarom kun je geen diode maken van lood of tin, terwijl die in dezelfde groep staan als silicium?', o: ['Het zijn metalen met heel veel vrije elektronen; doteren heeft dan geen zin', 'Ze hebben geen bindingselektronen, dus er kan ook geen gat ontstaan', 'De atomen zijn te zwaar om er fosfor of borium tussen te kunnen zetten', 'Ze smelten te makkelijk'], a: 0, uitleg: 'Lood en tin geleiden al heel goed door hun vele vrije elektronen. Een paar extra elektronen of gaten maken geen verschil.' },
    { id: 'u07', v: 'Waarom is een led zuiniger dan een gloeilamp?', o: ['De elektronen geven hun energie direct af als licht, er ontstaat weinig warmte', 'Een led werkt op spanning en heeft daarom geen stroom nodig om licht te geven', 'Een led heeft een hogere spanning en dus een kleiner vermogen nodig', 'Een led werkt op zonne-energie'], a: 0, uitleg: 'In een led verliezen elektronen energie als licht bij het opvullen van gaten; een gloeilamp maakt vooral warmte.' },
    { id: 'u08', type: 'twee', v: 'Een zonnecel wordt aangesloten op een lampje. Er valt licht op.<br><b>Welke kant op beweegt het elektron van een elektron-gatpaar?</b>', o1: ['Naar het n-type', 'Naar het p-type'], a1: 0,
      o2: ['Door de spanning over de grenslaag: de n-kant van de grenslaag is positief', 'Elektronen worden in een halfgeleider altijd naar de gaten in het p-type getrokken', 'Het gat trekt het elektron mee', 'De fotonen van het licht duwen het elektron in hun eigen richting verder'], a2: 0, uitleg: 'De n-kant van de grenslaag is positief geladen: het elektron gaat naar het n-type, het gat naar het p-type. Via het lampje loopt een stroom.' },
    { id: 'u09', v: 'Een fotodiode staat in de sperrichting. Er valt meer licht op. Wat gebeurt er met de (kleine) stroom?', o: ['Die neemt toe: er ontstaan meer elektron-gatparen in de grenslaag', 'Die neemt af: het licht vult de gaten in de grenslaag op', 'Die blijft nul: in de sperrichting kan er nooit stroom lopen', 'De diode gaat licht geven'], a: 0, uitleg: 'Meer licht → meer elektron-gatparen in de grenslaag → grotere stroom.' },
    { id: 'u10', type: 'twee', v: 'Een led en een NTC staan in serie. Bij lage temperatuur brandt de led niet, bij hoge temperatuur wel.<br><b>Hoe komt dat?</b>', o1: ['Bij hoge temperatuur is de weerstand van de NTC klein', 'Bij hoge temperatuur is de weerstand van de NTC groot'], a1: 0,
      o2: ['Dan staat er minder spanning over de NTC en genoeg (meer dan de drempelspanning) over de led', 'Dan wordt de weerstand van de NTC groter en staat er meer spanning over de NTC en over de led', 'De led wordt dan zelf warm, en een warme led heeft geen drempelspanning meer nodig', 'De NTC geeft zelf licht'], a2: 0, uitleg: 'NTC warm → kleine weerstand → kleine spanning over de NTC → de spanning over de led komt boven de drempelspanning.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Geleidbaarheid na doteren, zonnepanelen voor een huis, led met voorschakelweerstand en NTC-schakeling.',
    templates: [
    { id: 'g-factor', titel: 'Geleidbaarheid na doteren', steun: ['b-dot'], gen(H) {
        const n = 4.5e22, v0 = H.kies([2.0e13, 1.5e13, 2.4e13]), per = H.kies([1e5, 1e6, 1e7]), x = n / per, f = (x + v0) / v0;
        return { tekst: `Zuiver germanium bevat ${H.f(n, 2)} atomen per cm³ en ${H.f(v0, 2)} vrije elektronen per cm³. Per ${H.f(per, 1).replace('1·', '')} germaniumatomen wordt één arseenatoom toegevoegd; elk arseenatoom levert één vrij elektron.<br>Bereken met welke factor de geleidbaarheid toeneemt. Neem aan dat de geleidbaarheid evenredig is met het aantal vrije elektronen.`, antw: f, dim: '-', sig: 2,
          valk: [[x, 'Dat is het aantal extra elektronen; deel door het aantal dat er al was.']],
          uitleg: H.uitw([`${H.f(n, 2)} atomen per cm³, ${H.f(v0, 2)} vrije elektronen per cm³`, `1 arseenatoom per ${H.f(per, 1)} atomen`], 'factor', [`extra elektronen: ${H.f(n, 2)} / ${H.f(per, 1)} = ${H.f(x, 2)} per cm³`, `factor = (${H.f(x, 2)} + ${H.f(v0, 2)}) / ${H.f(v0, 2)} = ${H.f(f, 3)}`]) }; } },
    { id: 'g-panelen', titel: 'Hoeveel zonnepanelen?', steun: ['b-kWh'], gen(H) {
        const P = H.kies([300, 350, 400]), u = H.kies([2.5, 3.0, 3.5]), verbr = H.kies([2500, 2800, 3200, 3500]), Ejaar = P / 1000 * u * 365, n = Math.ceil(verbr / Ejaar);
        const o = [String(n), String(n - 1), String(n + 1), String(Math.round(verbr / (P / 1000 * u)))];
        return { mc: true, v: `Een zonnepaneel levert ${P} W, gemiddeld over het jaar ${fu(u, 1)} uur per dag. Een huishouden verbruikt ${verbr} kWh per jaar.<br><b>Hoeveel panelen zijn er minstens nodig om het jaarverbruik op te wekken?</b>`, o: [...new Set(o)],
          uitleg: `Per paneel per jaar: <i>E</i> = <i>Pt</i> = ${fu(P / 1000, 2)} kW × ${fu(u, 1)} h × 365 = ${fu(Ejaar, 0)} kWh. Aantal = ${verbr} / ${fu(Ejaar, 0)} = ${fu(verbr / Ejaar, 2)} → afronden naar boven: ${n} panelen.` }; } },
    { id: 'g-voorschakel', titel: 'Voorschakelweerstand voor een led', steun: ['b-diode'], gen(H) {
        const Ub = H.kies([5.0, 9.0, 12]), Ul = H.kies([1.8, 2.0, 2.1, 3.2]), I = H.kies([10, 15, 20, 25]), R = (Ub - Ul) / (I * 1e-3);
        return { tekst: `Een led moet op een batterij van ${fu(Ub, Ub < 10 ? 1 : 0)} V branden. Over de led staat dan ${fu(Ul, 1)} V en er mag ${I} mA door. Daarom komt er een weerstand in serie.<br>Bereken de waarde van die weerstand.`, antw: R, dim: 'R', sig: 2, eenheid: 'Ω',
          valk: [[Ub / (I * 1e-3), 'Over de weerstand staat niet de hele bronspanning: trek de spanning over de led eraf.'], [(Ub - Ul) / I, 'Reken mA om naar A.']],
          uitleg: H.uitw([`<i>U</i><sub>bron</sub> = ${fu(Ub, 1)} V, <i>U</i><sub>led</sub> = ${fu(Ul, 1)} V`, `<i>I</i> = ${I} mA = ${H.f(I * 1e-3, 2)} A`], '<i>R</i>', [`Serie: <i>U</i><sub>R</sub> = ${fu(Ub, 1)} − ${fu(Ul, 1)} = ${fu(Ub - Ul, 1)} V`, `<i>R</i> = <i>U</i><sub>R</sub>/<i>I</i> = ${fu(Ub - Ul, 1)} / ${H.f(I * 1e-3, 2)} = ${H.f(R, 3)} Ω`]) }; } },
    { id: 'g-ntc', titel: 'Led parallel aan een regelbare weerstand', steun: ['b-diode'], gen(H) {
        const Ub = 5.0, Rn = H.kies([400, 500, 600, 800]), Il = H.kies([1.0, 1.5, 2.0]), Ul = 1.5, In = (Ub - Ul) / Rn, Ir = In - Il * 1e-3, R = Ul / Ir;
        if (Ir <= 0.5e-3) return this.gen(H);
        return { tekst: `Een NTC (${Rn} Ω bij 20 °C) staat in serie met een led op 5,0 V. Parallel aan de led staat een regelbare weerstand <i>R</i>. Bij 20 °C staat er 1,5 V over de led en gaat er ${fu(Il, 1)} mA door de led.<br>Bereken op welke waarde <i>R</i> is ingesteld.`, antw: R, dim: 'R', sig: 2, eenheid: 'Ω',
          valk: [[Ul / In, 'Niet alle stroom gaat door <i>R</i>: trek de stroom door de led eraf.'], [Ub / Ir, 'Over <i>R</i> staat dezelfde spanning als over de led (parallel).']],
          uitleg: H.uitw([`<i>U</i><sub>bron</sub> = 5,0 V, <i>R</i><sub>NTC</sub> = ${Rn} Ω`, `<i>U</i><sub>led</sub> = <i>U</i><sub>R</sub> = 1,5 V, <i>I</i><sub>led</sub> = ${fu(Il, 1)} mA`], '<i>R</i>', [`<i>U</i><sub>NTC</sub> = 5,0 − 1,5 = 3,5 V → <i>I</i><sub>NTC</sub> = 3,5 / ${Rn} = ${H.f(In * 1e3, 3)} mA`, `<i>I</i><sub>R</sub> = ${H.f(In * 1e3, 3)} − ${fu(Il, 1)} = ${H.f(Ir * 1e3, 3)} mA`, `<i>R</i> = 1,5 / ${H.f(Ir, 3)} = ${H.f(R, 3)} Ω`]) }; } },
    { id: 'g-zon', titel: 'Stroom uit een zonnepaneel', steun: ['b-serie'], gen(H) {
        const n = H.kies([60, 72]), U = H.kies([0.50, 0.52, 0.55]), P = H.kies([300, 350, 400]), I = P / (n * U);
        return { tekst: `Een zonnepaneel heeft ${n} zonnecellen van ${fu(U, 2)} V in serie en levert in de volle zon ${P} W.<br>Bereken de stroomsterkte die het paneel dan levert.`, antw: I, dim: 'Ia', sig: 2, eenheid: 'A',
          valk: [[P / U, 'Bereken eerst de spanning van het hele paneel.']],
          uitleg: H.uitw([`${n} cellen × ${fu(U, 2)} V`, `<i>P</i> = ${P} W`], '<i>I</i>', [`<i>U</i> = ${n} × ${fu(U, 2)} = ${H.f(n * U, 3)} V`, `<i>P</i> = <i>UI</i> → <i>I</i> = ${P} / ${H.f(n * U, 3)} = ${H.f(I, 3)} A`]) }; } },
    /* VWO-EXTRA */
    { id: 'g-ijzerSi', titel: 'Even grote weerstand', steun: ['b-verh'], gen(H) {
        const l = H.n(1.0, 5.0, 2), Asi = H.n(1.0, 9.0, 2);
        const Rsi = RSI * l.v * 1e-2 / (Asi.v * 1e-6), Lfe = Rsi * 1e-6 / W.MET.ijzer.rE.v;
        return { tekst: `Een staafje zuiver silicium is ${l.t} cm lang en heeft een doorsnede van ${Asi.t} mm². Voor de weerstand geldt <i>R</i> = ρ<i>l</i>/<i>A</i>.<br>Bereken hoe lang een ijzerdraad met een doorsnede van 1,0 mm² moet zijn om dezelfde weerstand te hebben. Zoek ρ op in BiNaS tabel 8 en 10A.`, antw: Lfe, dim: 'L', sig: 2, eenheid: 'km',
          valk: [[RSI * l.v / (Asi.v * 1e-6) * 1e-6 / W.MET.ijzer.rE.v, 'Reken cm om naar m.']],
          uitleg: H.uitw([`silicium: ρ = 625 Ω m, <i>l</i> = ${H.f(l.v * 1e-2, l.s)} m, <i>A</i> = ${H.f(Asi.v * 1e-6, Asi.s)} m²`, 'ijzer: ρ = 105·10⁻⁹ Ω m, <i>A</i> = 1,0·10⁻⁶ m²'], '<i>l</i><sub>ijzer</sub>', [`<i>R</i> = 625 × ${H.f(l.v * 1e-2, l.s)} / ${H.f(Asi.v * 1e-6, Asi.s)} = ${H.f(Rsi, 3)} Ω`, `<i>l</i> = <i>RA</i>/ρ = ${H.f(Rsi, 3)} × 1,0·10⁻⁶ / 105·10⁻⁹ = ${H.f(Lfe, 3)} m = ${H.f(Lfe / 1000, 3)} km`]) }; } },
    { id: 'g-diodeU', titel: 'Welke spanning hoort bij de stroom?', steun: ['b-diode'], gen(H) {
        const R = H.kies([10, 22, 47, 100]), I = H.n(20, 90, 2), U = 0.7 + I.v * 1e-3 * R;
        return { tekst: `Een ideale siliciumdiode (stroom pas vanaf 0,7 V, daarna staat er steeds 0,7 V over) staat in de doorlaatrichting in serie met een weerstand van ${R} Ω. Er loopt een stroom van ${I.t} mA.<br>Bereken de spanning van de bron.`, antw: U, dim: 'U', sig: 2, eenheid: 'V',
          valk: [[I.v * 1e-3 * R, 'Tel de 0,7 V over de diode erbij op.'], [I.v * R + 0.7, 'Reken mA om naar A.']],
          uitleg: H.uitw([`<i>I</i> = ${I.t} mA = ${H.f(I.v * 1e-3, I.s)} A, <i>R</i> = ${R} Ω`, '<i>U</i><sub>diode</sub> = 0,7 V'], '<i>U</i><sub>bron</sub>', [`<i>U</i><sub>R</sub> = <i>IR</i> = ${H.f(I.v * 1e-3, I.s)} × ${R} = ${H.f(I.v * 1e-3 * R, 3)} V`, `<i>U</i><sub>bron</sub> = 0,7 + ${H.f(I.v * 1e-3 * R, 3)} = ${H.f(U, 3)} V`]) }; } }
    /* /VWO-EXTRA */
  ]}
  ]
};
W.schoon(window.OEFENSETS['v4h6-4']);
})();
