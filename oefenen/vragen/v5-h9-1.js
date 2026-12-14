/* Individueel oefenen – VWO 5 · H9 Elektrische velden · §9.1 Elektrische lading
   Bron: Polaris natuurkunde vwo 5, blz. 104–109. Opbouw en sjabloonformaat: zie v5-h8-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const E0 = 1.602e-19;
/* twee (of drie) bolletjes met lading, ware afmeting niet van belang */
function svgBollen(lab, verbind) {
  const n = lab.length, W = 140 * n + 40;
  let g = '';
  lab.forEach((t, i) => { const x = 90 + i * 140; g += `<circle cx="${x}" cy="70" r="42" fill="#ffe8cc" stroke="#e8590c" stroke-width="2"/><text x="${x}" y="76" font-size="16" text-anchor="middle" font-weight="bold">${String.fromCharCode(65 + i)}</text><text x="${x}" y="135" font-size="14" text-anchor="middle">${t}</text>` });
  if (verbind) g += `<path d="M132,70 C160,40 190,100 ${90 + 140 - 42},70" fill="none" stroke="#b8860b" stroke-width="3"/><text x="160" y="35" font-size="12" text-anchor="middle">koperdraad</text>`;
  return `<svg viewBox="0 0 ${W} 150" width="${W}">${g}</svg>`;
}
window.OEFENSETS['v5h9-1'] = {
  titel: '§9.1 Elektrische lading',
  boek: 'Polaris vwo 5, §9.1 (blz. 104–108)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Begrippen, symbolen en eenheden die letterlijk in de tekst staan.',
    items: [
    { id: 't01', v: 'Hoe ontstaat statische elektriciteit, bijvoorbeeld bij het kammen van haar met een borstel?', o: ['Door wrijving springen er elektronen over van het ene voorwerp naar het andere', 'Door wrijving ontstaan er nieuwe elektronen', 'Door wrijving springen er protonen over', 'Door warmte worden de atomen geladen'], a: 0, fb: [null, 'Lading ontstaat niet uit het niets: elektronen worden alleen verplaatst.', 'Protonen zitten vast in de atoomkern.', 'Het gaat om wrijving, niet om temperatuur.'], uitleg: 'Door wrijving springen elektronen over: het ene voorwerp krijgt een overschot, het andere een tekort.' },
    { id: 't02', v: 'De borstel krijgt een overschot aan elektronen. Hoe is de borstel dan geladen?', o: ['Negatief', 'Positief', 'Neutraal', 'Dat hangt van het materiaal af'], a: 0, uitleg: 'Elektronen zijn negatief: een overschot geeft een negatieve lading.' },
    { id: 't03', v: 'Hoe is een voorwerp geladen dat een <b>tekort</b> aan elektronen heeft?', o: ['Positief', 'Negatief', 'Neutraal', 'Dat kun je niet zeggen'], a: 0, uitleg: 'Een tekort aan (negatieve) elektronen: er blijft meer positieve lading over.' },
    { id: 't04', v: 'Wat doen twee <b>gelijke</b> ladingen met elkaar?', o: ['Ze stoten elkaar af', 'Ze trekken elkaar aan', 'Ze oefenen geen kracht uit', 'Ze heffen elkaar op'], a: 0, uitleg: 'Gelijke ladingen stoten elkaar af, tegengestelde ladingen trekken elkaar aan.' },
    { id: 't05', v: 'Wat is het symbool voor lading?', o: ['<i>Q</i> of <i>q</i>', '<i>L</i>', '<i>C</i>', '<i>e</i>'], a: 0, fb: [null, '<i>L</i> wordt niet gebruikt voor lading.', 'C is de eenheid (coulomb), niet het symbool.', '<i>e</i> is het elementaire ladingsquantum: de lading van één elektron.'], uitleg: 'Symbool <i>Q</i> of <i>q</i>, eenheid coulomb (C).' },
    { id: 't06', v: 'Wat is de eenheid van lading?', o: ['coulomb (C)', 'volt (V)', 'ampère (A)', 'elektronvolt (eV)'], a: 0, uitleg: 'Lading meet je in coulomb (C).' },
    { id: 't07', v: 'Wat is het <i>elementaire ladingsquantum</i> <i>e</i>?', o: ['De kleinst mogelijke lading in de natuur: de grootte van de lading van één elektron', 'De lading van één atoom', 'De lading van 1 mol elektronen', 'De grootste lading die een deeltje kan hebben'], a: 0, uitleg: 'Eén elektron heeft lading −<i>e</i>. Kleiner komt in de natuur niet voor.' },
    { id: 't08', v: 'Hoe groot is de lading van één elektron (in grootte)?', o: ['1,602·10⁻¹⁹ C', '9,11·10⁻³¹ C', '1,602·10¹⁹ C', '6,022·10²³ C'], a: 0, fb: [null, 'Dat is de massa van een elektron in kg.', 'Let op het minteken in de exponent.', 'Dat is het getal van Avogadro.'], uitleg: '<i>e</i> = 1,602·10⁻¹⁹ C.' },
    { id: 't09', v: 'Waarom is een metaal een elektrische geleider?', o: ['Het bevat vrije elektronen die zich tussen de ionen kunnen bewegen', 'De ionen in het metaalrooster kunnen vrij bewegen', 'Metalen zijn altijd geladen', 'Metalen bevatten geen elektronen'], a: 0, fb: [null, 'De ionen zitten vast in het rooster; de elektronen bewegen.', 'Een metaal is meestal neutraal.', 'Juist de vrije elektronen maken het een geleider.'], uitleg: 'Vrije elektronen kunnen negatieve lading door het metaal verplaatsen.' },
    { id: 't10', v: 'Waarom is rubber een isolator?', o: ['Rubber bevat geen vrije elektronen', 'Rubber kan geen elektronen opnemen', 'Rubber is altijd neutraal', 'Rubber bevat alleen protonen'], a: 0, fb: [null, 'Een ballon kan juist wél elektronen opnemen, maar ze kunnen zich niet verplaatsen.', 'Een opgewreven ballon is geladen.', 'Rubber bevat gewoon elektronen, alleen geen vrije.'], uitleg: 'De lading kan zich in rubber niet verplaatsen: geen vrije elektronen.' },
    { id: 't11', v: 'Waarvoor gebruik je een elektroscoop?', o: ['Om lading aan te tonen', 'Om spanning te maken', 'Om stroom te meten in ampère', 'Om elektronen te tellen'], a: 0, uitleg: 'Met een elektroscoop toon je lading aan: de stripjes gaan uit elkaar.' },
    { id: 't12', v: 'Waarom gaan de metalen stripjes van een geladen elektroscoop uit elkaar?', o: ['Ze hebben dezelfde soort lading en stoten elkaar af', 'Ze hebben tegengestelde lading', 'Ze worden warm en zetten uit', 'Ze worden door de knop aangetrokken'], a: 0, uitleg: 'Beide stripjes krijgen dezelfde lading → afstoting.' },
    { id: 't13', v: 'Wat gebeurt er met de stripjes van een elektroscoop als de lading op de stripjes groter wordt?', o: ['Ze gaan verder uit elkaar', 'Ze gaan naar elkaar toe', 'Er verandert niets', 'Ze worden neutraal'], a: 0, uitleg: 'Hoe groter de lading, hoe verder de stripjes uit elkaar gaan.' },
    { id: 't14', v: 'Wat is <i>elektrische influentie</i>?', o: ['Het verschuiven van lading in een voorwerp door een geladen voorwerp in de buurt', 'Het overspringen van elektronen door wrijving', 'Een ontlading tussen wolk en aarde', 'Het meten van lading met een elektroscoop'], a: 0, uitleg: 'Influentie = verschuiving van lading in een voorwerp.' },
    { id: 't15', v: 'Een negatief geladen ballon trekt ongeladen papiersnippers aan. Waarom is de aantrekkende kracht groter dan de afstotende?', o: ['De positieve kant van de snippers ligt dichter bij de ballon', 'De snippers zijn positief geladen', 'De ballon heeft meer lading dan de snippers', 'De zwaartekracht helpt mee'], a: 0, fb: [null, 'De snippers zijn als geheel ongeladen.', 'Dat verklaart niet waarom aantrekking wint.', 'De zwaartekracht trekt de snippers juist omlaag.'], uitleg: 'Door influentie wordt de kant naar de ballon positief. Die kant ligt dichterbij, dus de aantrekking wint.' },
    { id: 't16', v: 'Hoe is de onderkant van een onweerswolk meestal geladen?', o: ['Negatief', 'Positief', 'Neutraal', 'Afwisselend positief en negatief'], a: 0, uitleg: 'De onderkant is meestal negatief; door influentie wordt het aardoppervlak eronder positief.' },
    { id: 't17', v: 'Wanneer is er sprake van een elektrische stroom?', o: ['Als lading beweegt', 'Als een voorwerp geladen is', 'Als er een spanning is', 'Als twee ladingen elkaar afstoten'], a: 0, fb: [null, 'Een geladen voorwerp kan stilstaan: dan is er geen stroom.', 'Spanning is de oorzaak; stroom is bewegende lading.', 'Kracht is nog geen stroom.'], uitleg: 'Bewegende lading = elektrische stroom.' },
    { id: 't18', v: 'Je verbindt twee geladen voorwerpen met een koperdraad. Hoe lang loopt er een stroom?', o: ['Tot de spanning tussen beide voorwerpen nul is', 'Tot beide voorwerpen ongeladen zijn', 'Eén seconde', 'Er loopt geen stroom, want koper is een isolator'], a: 0, fb: [null, 'De voorwerpen hoeven niet ongeladen te worden, alleen de spanning wordt nul.', 'Het hangt niet van een vaste tijd af.', 'Koper is juist een goede geleider.'], uitleg: 'De stroom loopt tot de spanning tussen de voorwerpen nul is.' },
    { id: 't19', v: 'Wat noem je het stromen van lading van een onweerswolk naar de aarde?', o: ['Ontladen', 'Influentie', 'Opladen', 'Isoleren'], a: 0, uitleg: 'Bij voldoende spanning stroomt negatieve lading naar de aarde: ontladen (bliksem).' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Rekenen met lading en elementaire ladingen, met omrekenen van nC, pC en µC.',
    templates: [
    { id: 'b-n', titel: 'Aantal elektronen uit de lading', gen(H) {
        const o = H.kies([{ p: 'nC', f: 1e-9, r: [1.0, 9.0] }, { p: 'pC', f: 1e-12, r: [10, 90] }, { p: 'µC', f: 1e-6, r: [0.10, 0.90] }]);
        const Q = H.n(o.r[0], o.r[1], 2), pos = H.kies([true, false]); const n = Q.v * o.f / E0, sig = 2;
        return { tekst: `Een metalen voorwerp heeft een lading van ${pos ? '+' : '−'}${Q.t} ${o.p}.<br>Bereken hoeveel elektronen het voorwerp ${pos ? 'te weinig' : 'te veel'} heeft.`, antw: n, dim: '-', sig,
          uitleg: H.uitw([`<i>Q</i> = ${pos ? '+' : '−'}${Q.t} ${o.p} = ${pos ? '' : '−'}${H.f(Q.v * o.f, 2)} C`, `<i>e</i> = 1,602·10⁻¹⁹ C`], `aantal elektronen <i>n</i>`, [`${pos ? 'Positief: elektronentekort' : 'Negatief: elektronenoverschot'}`, `<i>n</i> = <i>Q</i>/<i>e</i> = ${H.f(Q.v * o.f, 2)} / 1,602·10⁻¹⁹ = ${H.f(n, 3)}`]) }; } },
    { id: 'b-q', titel: 'Lading uit het aantal elektronen', gen(H) {
        const n = H.n(1.0, 9.9, 2), ex = H.int(9, 12); const N = n.v * 10 ** ex, Q = N * E0, sig = 2;
        const eh = Q < 1e-9 ? 'pC' : Q < 1e-6 ? 'nC' : 'µC';
        return { tekst: `Een ballon heeft na het wrijven ${H.f(N, 2)} elektronen te veel.<br>Bereken de lading van de ballon.`, antw: -Q, dim: 'Q', sig, eenheid: eh, tekenUitleg: 'Een overschot aan elektronen geeft een negatieve lading.',
          uitleg: H.uitw([`<i>n</i> = ${H.f(N, 2)}`, '<i>e</i> = 1,602·10⁻¹⁹ C'], '<i>Q</i>', ['Een overschot aan elektronen: de ballon is negatief geladen.', `<i>Q</i> = −<i>n</i>·<i>e</i> = −${H.f(N, 2)} × 1,602·10⁻¹⁹ = −${H.f(Q, 3)} C`]) }; } },
    { id: 'b-verdeel', titel: 'Lading verdelen over twee gelijke bollen', gen(H) {
        const p = H.kies([{ eh: 'nC', f: 1e-9 }, { eh: 'pC', f: 1e-12 }]);
        let Q1 = H.n(2.0, 9.5, 2), Q2 = H.n(-4.0, 8.0, 2); if (Math.abs(Q2.v) < 0.5 || Q1.v + Q2.v <= 0.3) return this.gen(H);
        const Qe = (Q1.v + Q2.v) / 2, sig = 2;
        const s2 = (Q2.v > 0 ? '+' : '−') + H.f(Math.abs(Q2.v), 2);
        return { tekst: `Twee even grote metalen bollen A en B hebben een lading van +${Q1.t} ${p.eh} en ${s2} ${p.eh}. Je verbindt ze met een koperdraad.<br>Bereken de lading op bol A na het verbinden.`, fig: svgBollen([`+${Q1.t} ${p.eh}`, `${s2} ${p.eh}`], true), antw: Qe * p.f, dim: 'Q', sig, eenheid: p.eh,
          uitleg: H.uitw([`<i>Q</i><sub>A</sub> = +${Q1.t} ${p.eh}`, `<i>Q</i><sub>B</sub> = ${s2} ${p.eh}`], '<i>Q</i><sub>A</sub> na verbinden', ['De bollen zijn even groot: de totale lading verdeelt zich gelijk.', `<i>Q</i> = (${Q1.t} + ${H.f(Q2.v, 2)}) / 2 = ${H.f(Qe, 3)} ${p.eh}`]) }; } },
    { id: 'b-verplaatst', titel: 'Hoeveel lading is verplaatst?', gen(H) {
        const Q1 = H.n(1.0, 5.0, 2), Q2 = H.n(5.5, 9.5, 2); const Qe = (Q1.v + Q2.v) / 2, dQ = Qe - Q1.v, sig = 2;
        return { tekst: `Twee even grote metalen bolletjes hebben een lading van +${Q1.t} pC (bolletje 1) en +${Q2.t} pC (bolletje 2). Je verbindt ze geleidend.<br>Bereken hoeveel lading er van het ene naar het andere bolletje is verplaatst.`, antw: dQ * 1e-12, dim: 'Q', sig, eenheid: 'pC',
          uitleg: H.uitw([`<i>Q</i><sub>1</sub> = +${Q1.t} pC`, `<i>Q</i><sub>2</sub> = +${Q2.t} pC`], 'Δ<i>Q</i>', [`Na verbinden: (${Q1.t} + ${Q2.t}) / 2 = ${H.f(Qe, 3)} pC op elk bolletje`, `Δ<i>Q</i> = ${H.f(Qe, 3)} − ${Q1.t} = ${H.f(dQ, 3)} pC`]) }; } },
    { id: 'b-sigma', titel: 'Ladingsdichtheid σ = <i>Q</i>/<i>A</i>', gen(H) {
        const r = H.n(4.0, 20, 2), Q = H.n(5.0, 50, 2); const A = 4 * Math.PI * (r.v / 100) ** 2, s = Q.v * 1e-9 / A, sig = 2;
        return { tekst: `Een metalen bol met een straal van ${r.t} cm heeft een lading van +${Q.t} nC. De lading verdeelt zich over het oppervlak. Voor de oppervlakte van een bol geldt <i>A</i> = 4π<i>r</i>².<br>Bereken de ladingsdichtheid σ (lading per m²).`, antw: s, dim: 'sig', sig, eenheid: 'C m⁻²',
          uitleg: H.uitw([`<i>r</i> = ${r.t} cm = ${H.f(r.v / 100, 2)} m`, `<i>Q</i> = ${Q.t} nC = ${H.f(Q.v * 1e-9, 2)} C`], 'σ', [`<i>A</i> = 4π<i>r</i>² = 4π × ${H.f(r.v / 100, 2)}² = ${H.f(A, 3)} m²`, `σ = <i>Q</i>/<i>A</i> = ${H.f(Q.v * 1e-9, 2)} / ${H.f(A, 3)} = ${H.f(s, 3)} C m⁻²`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Redeneren: kies het goede antwoord én de goede reden.',
    items: [
    { id: 'u01', type: 'twee', v: 'De stripjes van een elektroscoop staan uit elkaar.<br><b>Kun je aan de elektroscoop zien of hij positief of negatief geladen is?</b>', o1: ['Ja', 'Nee'], a1: 1,
      o2: ['Bij positieve én bij negatieve lading hebben beide stripjes dezelfde lading en stoten ze elkaar af', 'Bij positieve lading gaan de stripjes verder uit elkaar', 'Bij negatieve lading trekken de stripjes elkaar aan', 'Een elektroscoop kan alleen negatieve lading aantonen'], a2: 0,
      fb2: [null, 'De uitslag hangt af van de hoeveelheid lading, niet van het teken.', 'Gelijke ladingen stoten altijd af.', 'Een elektroscoop toont beide soorten lading aan.'], uitleg: 'Je ziet alleen dát er lading is (en ongeveer hoeveel), niet welk teken.' },
    { id: 'u02', type: 'twee', v: 'Je houdt een positief geladen staaf vlak bij de knop van een <b>ongeladen</b> elektroscoop. Je raakt de knop niet aan.<br><b>Gaan de stripjes uit elkaar?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Door influentie gaan vrije elektronen naar de knop; de stripjes houden een positieve lading over', 'Er springen elektronen van de staaf naar de knop', 'Er springen protonen van de staaf naar de stripjes', 'De elektroscoop blijft ongeladen, dus er gebeurt niets'], a2: 0,
      fb1: [null, 'Ook zonder aanraken verschuift er lading: influentie.'], fb2: [null, 'Je raakt de knop niet aan: er gaat geen lading over.', 'Protonen verplaatsen zich niet.', 'Als geheel ongeladen, maar de lading wordt wél verschoven.'], uitleg: 'Influentie: elektronen naar de knop, de stripjes worden positief en stoten elkaar af.' },
    { id: 'u03', type: 'twee', v: 'Een aluminium bolletje aan een nylon draadje beweegt naar een positief geladen staaf toe. Iemand zegt: "Het bolletje was dus negatief geladen."<br><b>Heeft hij gelijk?</b>', o1: ['Ja', 'Nee, dat kun je hier niet uit concluderen'], a1: 1,
      o2: ['Ook een ongeladen bolletje wordt door influentie aangetrokken', 'Een positief bolletje wordt ook aangetrokken', 'Alleen negatieve ladingen worden door positieve staven aangetrokken', 'Aluminium is een isolator'], a2: 0,
      fb2: [null, 'Gelijke ladingen stoten elkaar af.', 'Ook neutrale voorwerpen worden aangetrokken (influentie).', 'Aluminium is een metaal: een geleider.'], uitleg: 'Negatief of ongeladen: in beide gevallen beweegt het bolletje naar de staaf.' },
    { id: 'u04', v: 'Je raakt de knop van een positief geladen elektroscoop aan met een <b>ongeladen</b> metalen bolletje aan een plastic staafje. Wat gebeurt er met de stripjes?', o: ['Ze gaan iets naar elkaar toe', 'Ze gaan verder uit elkaar', 'Ze vallen helemaal tegen elkaar', 'Er verandert niets'], a: 0,
      fb: [null, 'Er komt geen lading bij; een deel gaat juist naar het bolletje.', 'Niet alle lading verdwijnt: de elektroscoop blijft geladen.', 'Het bolletje is een geleider en neemt een deel van de lading over.'], uitleg: 'De lading verdeelt zich over elektroscoop en bolletje: minder lading op de stripjes.' },
    { id: 'u05', type: 'twee', v: 'Een pvc-buis kun je opladen door er met een doek over te wrijven terwijl je hem vasthoudt. Met een metalen buis lukt dat niet.<br><b>Waar zit de lading op de pvc-buis na het wrijven?</b>', o1: ['Alleen op de plek waar je hebt gewreven', 'Verdeeld over de hele buis', 'In je hand'], a1: 0,
      o2: ['Pvc is een isolator: de lading kan zich niet verplaatsen', 'Pvc is een geleider: de lading verspreidt zich', 'De lading stroomt via je hand naar de aarde', 'Lading zit altijd in het midden'], a2: 0,
      fb2: [null, 'Pvc heeft geen vrije elektronen.', 'Dat gebeurt bij de metalen buis, niet bij pvc.', 'Lading in een geleider zit juist aan het oppervlak.'], uitleg: 'In een isolator blijft de lading zitten waar hij is ontstaan. Bij een metaal stroomt de lading via je hand weg.' },
    { id: 'u06', type: 'twee', v: 'Een metalen voorwerp krijgt een positieve lading.<br><b>Wat is er gebeurd?</b>', o1: ['Er zijn elektronen afgehaald', 'Er zijn protonen bijgekomen', 'Er zijn elektronen bijgekomen'], a1: 0,
      o2: ['Alleen elektronen kunnen zich verplaatsen; protonen zitten vast in de kern', 'Protonen zijn positief, dus erbij geeft plus', 'Meer elektronen geeft een positieve lading', 'Lading ontstaat door wrijving uit het niets'], a2: 0,
      fb2: [null, 'Protonen zitten vast in de atoomkern en verplaatsen zich niet.', 'Elektronen zijn negatief.', 'Lading wordt alleen verplaatst, niet gemaakt.'], uitleg: 'Positief = elektronentekort.' },
    { id: 'u07', type: 'twee', v: 'Een plukje watten wordt aangetrokken door de positief geladen kap van een Van de Graaff-generator. Het blijft even plakken en vliegt er dan vanaf.<br><b>Waarom vliegt het watje weg?</b>', o1: ['Het watje is nu positief geladen', 'Het watje is nu negatief geladen', 'Het watje is ongeladen'], a1: 0,
      o2: ['Er zijn elektronen van het watje naar de kap gegaan; gelijke ladingen stoten af', 'De kap heeft protonen aan het watje gegeven', 'Influentie stopt na een tijdje', 'De luchtstroom blaast het weg'], a2: 0,
      fb2: [null, 'Protonen verplaatsen zich niet.', 'Influentie stopt niet; het watje is nu echt geladen.', 'Het gaat om elektrische krachten.'], uitleg: 'Bij contact geeft het watje elektronen af aan de kap → watje positief → afstoting.' },
    { id: 'u08', v: 'Een klein ongeladen aluminium bolletje hangt tussen een positieve en een negatieve plaat. Het raakt de positieve plaat. Wat gebeurt er daarna?', o: ['Het bolletje wordt positief en beweegt naar de negatieve plaat', 'Het bolletje blijft aan de positieve plaat plakken', 'Het bolletje wordt negatief en blijft hangen', 'Het bolletje wordt ongeladen en hangt stil'], a: 0,
      fb: [null, 'Na contact heeft het dezelfde lading als de plaat: afstoting.', 'Het bolletje geeft elektronen af, het wordt positief.', 'Het krijgt lading van de plaat.'], uitleg: 'Na contact positief → afgestoten door de positieve plaat en aangetrokken door de negatieve. Daar herhaalt het zich: het bolletje pendelt.' },
    { id: 'u09', type: 'twee', v: 'Je zit in een auto en de bliksem slaat in.<br><b>Ben je veilig?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De lading verplaatst zich via de metalen buitenkant van de auto, niet door de binnenruimte', 'De rubberen banden isoleren de auto', 'In de auto is het droog', 'De bliksem kan een auto niet raken'], a2: 0,
      fb2: [null, 'Een paar cm rubber houdt een bliksemontlading niet tegen.', 'Dat is niet de reden.', 'Een auto kan wel degelijk geraakt worden.'], uitleg: 'Lading in een geleider zit aan het oppervlak: de metalen buitenkant voert de lading af.' },
    { id: 'u10', type: 'twee', v: 'Een opgewreven ballon buigt een dunne waterstraal af.<br><b>Wordt de straal ook naar de ballon toe gebogen als de ballon positief in plaats van negatief geladen is?</b>', o1: ['Ja', 'Nee, dan buigt hij weg'], a1: 0,
      o2: ['Door influentie keert de tegengestelde kant van de watermoleculen zich naar de ballon; die ligt dichterbij', 'Water is altijd negatief geladen', 'Water is altijd positief geladen', 'De zwaartekracht bepaalt de richting'], a2: 0,
      fb2: [null, 'Water is als geheel ongeladen.', 'Water is als geheel ongeladen.', 'De zwaartekracht verklaart de afbuiging naar opzij niet.'], uitleg: 'Altijd aantrekking: de tegengestelde kant ligt dichterbij en wordt sterker aangetrokken.' },
    { id: 'u11', type: 'twee', v: 'Twee even grote metalen bolletjes hebben een lading van +3,8 pC (bolletje 1) en +5,2 pC (bolletje 2). Je verbindt ze geleidend.<br><b>In welke richting stromen de elektronen?</b>', o1: ['Van 1 naar 2', 'Van 2 naar 1', 'Er stromen geen elektronen'], a1: 0,
      o2: ['Bolletje 1 moet positiever worden (naar +4,5 pC), dus het verliest elektronen', 'Elektronen stromen altijd van de grootste naar de kleinste lading', 'Bolletje 2 moet minder positief worden, dus het verliest elektronen', 'Beide zijn positief, dus er is geen spanning'], a2: 0,
      fb1: [null, 'Kijk welk bolletje positiever wordt.', 'Er is wel spanning: de ladingen zijn verschillend.'], fb2: [null, 'Elektronen zijn negatief: kijk wat er met de lading van elk bolletje gebeurt.', 'Minder positief worden betekent elektronen erbij krijgen.', 'Ze hebben verschillende ladingen, dus er is wel spanning.'], uitleg: 'Na verbinden +4,5 pC op elk. Bolletje 1: +3,8 → +4,5, dus elektronen eraf. Ze gaan van 1 naar 2.' },
    { id: 'u12', type: 'twee', v: 'Bij onweer in het open veld is het verstandig om gehurkt te gaan zitten.<br><b>Waarom?</b>', o1: ['Om zo klein (laag) mogelijk te zijn', 'Om warm te blijven'], a1: 0,
      o2: ['Door influentie wordt een hoog punt onder de wolk sterk positief geladen; daar slaat de bliksem het eerst in', 'De bliksem ziet je dan niet', 'Hurkend ben je een isolator', 'Liggend op de grond ben je geladen'], a2: 0,
      fb2: [null, 'Het gaat om lading, niet om zien.', 'Je lichaam blijft een geleider.', 'Het gaat erom dat je niet het hoogste punt bent.'], uitleg: 'Het hoogste punt krijgt door influentie de grootste tegengestelde lading: de bliksem zoekt dat punt.' },
    { id: 'u13', v: 'Je stapt uit een auto en krijgt een schok als je de deur aanraakt. Wat is er na de schok met jou aan de hand?', o: ['Je bent niet meer geladen: de lading is via jou naar de aarde gegaan', 'Je bent nu positief geladen', 'Je bent nu negatief geladen', 'Je bent nu even een isolator'], a: 0,
      fb: [null, 'Je lichaam geleidt de lading naar de aarde.', 'Je lichaam geleidt de lading naar de aarde.', 'Je lichaam blijft een geleider.'], uitleg: 'Je lichaam is een geleider: de lading stroomt door je heen naar de aarde.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meerdere denkstappen: lading verdelen, tellen van elektronen, ladingsdichtheid.',
    templates: [
    { id: 'g-voorbeeld1', titel: 'Elektronen die overstromen (voorbeeld 1)', steun: ['b-verplaatst', 'b-n'], gen(H) {
        const Q1 = H.n(1.0, 5.0, 2), Q2 = H.n(5.5, 9.5, 2); const Qe = (Q1.v + Q2.v) / 2, dQ = (Qe - Q1.v) * 1e-12, n = dQ / E0, sig = 2;
        return { tekst: `Twee even grote metalen bolletjes hebben een lading van +${Q1.t} pC (bolletje 1) en +${Q2.t} pC (bolletje 2). Je verbindt ze geleidend.<br>Bereken hoeveel elektronen er van het ene naar het andere bolletje stromen.`, fig: svgBollen([`+${Q1.t} pC`, `+${Q2.t} pC`], true), antw: n, dim: '-', sig,
          uitleg: H.uitw([`<i>Q</i><sub>1</sub> = +${Q1.t} pC, <i>Q</i><sub>2</sub> = +${Q2.t} pC`], 'aantal elektronen', [`Na verbinden: (${Q1.t} + ${Q2.t}) / 2 = ${H.f(Qe, 3)} pC op elk bolletje`, `Verplaatst: ${H.f(Qe, 3)} − ${Q1.t} = ${H.f(Qe - Q1.v, 3)} pC = ${H.f(dQ, 3)} C`, `<i>n</i> = ${H.f(dQ, 3)} / 1,602·10⁻¹⁹ = ${H.f(n, 3)}`, 'Bolletje 1 wordt positiever: de elektronen stromen van 1 naar 2.']) }; } },
    { id: 'g-tegengesteld', titel: 'Tegengestelde lading opheffen', steun: ['b-n'], gen(H) {
        const Q = H.n(0.050, 0.90, 2); const n = Q.v * 1e-6 / E0, sig = 2;
        return { tekst: `Twee even grote koperen bollen op een isolerende voet hebben een lading van +${Q.t} µC en −${Q.t} µC. Je verbindt ze met een koperdraad.<br>Bereken hoeveel elektronen er door de draad stromen.`, fig: svgBollen([`+${Q.t} µC`, `−${Q.t} µC`], true), antw: n, dim: '-', sig,
          uitleg: H.uitw([`<i>Q</i> = ±${Q.t} µC = ±${H.f(Q.v * 1e-6, 2)} C`], 'aantal elektronen', ['Na verbinden zijn beide bollen ongeladen (0 + 0).', `Er gaat dus ${H.f(Q.v * 1e-6, 2)} C lading van de negatieve naar de positieve bol.`, `<i>n</i> = ${H.f(Q.v * 1e-6, 2)} / 1,602·10⁻¹⁹ = ${H.f(n, 3)}`]) }; } },
    { id: 'g-drie', titel: 'Drie bollen na elkaar aanraken', steun: ['b-verdeel'], gen(H) {
        const QA = H.n(4.0, 12, 2), QC = H.n(-6.0, 3.0, 2); if (Math.abs(QC.v) < 0.5) return this.gen(H);
        const QB1 = QA.v / 2, QC2 = (QB1 + QC.v) / 2, sig = 2; if (Math.abs(QC2) < 0.3) return this.gen(H);
        const sC = (QC.v > 0 ? '+' : '−') + H.f(Math.abs(QC.v), 2);
        return { tekst: `Drie even grote metalen bollen A, B en C staan op isolerende voetjes. A heeft een lading van +${QA.t} nC, B is ongeladen en C heeft ${sC} nC. Je laat eerst A en B elkaar raken en haalt ze weer uit elkaar. Daarna laat je B en C elkaar raken.<br>Bereken de grootte van de lading op C aan het eind.`, fig: svgBollen([`+${QA.t} nC`, '0 nC', `${sC} nC`], false), antw: Math.abs(QC2) * 1e-9, dim: 'Q', sig, eenheid: 'nC',
          uitleg: H.uitw([`<i>Q</i><sub>A</sub> = +${QA.t} nC, <i>Q</i><sub>B</sub> = 0, <i>Q</i><sub>C</sub> = ${sC} nC`], '<i>Q</i><sub>C</sub> aan het eind', [`A en B: (${QA.t} + 0) / 2 = ${H.f(QB1, 3)} nC elk`, `B en C: (${H.f(QB1, 3)} + ${H.f(QC.v, 2)}) / 2 = ${H.f(QC2, 3)} nC elk`, `De grootte van de lading op C is ${H.f(Math.abs(QC2), 3)} nC (${QC2 > 0 ? 'positief' : 'negatief'}).`]) }; } },
    { id: 'g-mol', titel: 'Alle geleidingselektronen eraf', steun: ['b-q'], gen(H) {
        const o = H.kies([{ s: 'koper', M: 63.55 }, { s: 'aluminium', M: 26.98 }, { s: 'zilver', M: 107.9 }]); const m = H.n(5.0, 50, 2);
        const mol = m.v / o.M, N = mol * 6.022e23, Q = N * E0, sig = 2;
        return { tekst: `Stel dat elk atoom in een blokje ${o.s} van ${m.t} g één geleidingselektron kwijtraakt.<br>Bereken de lading die het blokje dan krijgt. Gebruik: molaire massa ${o.s} = ${H.f(o.M, 4)} g mol⁻¹ en <i>N</i><sub>A</sub> = 6,022·10²³ mol⁻¹.`, antw: Q, dim: 'Q', sig, eenheid: 'C',
          uitleg: H.uitw([`<i>m</i> = ${m.t} g, <i>M</i> = ${H.f(o.M, 4)} g mol⁻¹`, '<i>N</i><sub>A</sub> = 6,022·10²³ mol⁻¹'], '<i>Q</i>', [`aantal mol = ${m.t} / ${H.f(o.M, 4)} = ${H.f(mol, 3)} mol`, `aantal atomen = ${H.f(mol, 3)} × 6,022·10²³ = ${H.f(N, 3)}`, `<i>Q</i> = ${H.f(N, 3)} × 1,602·10⁻¹⁹ = ${H.f(Q, 3)} C`]) }; } },
    { id: 'g-sigma', titel: 'Ladingsdichtheid na verbinden', steun: ['b-sigma'], gen(H) {
        const r1 = H.n(8.0, 15, 2), r2 = H.n(3.0, 7.0, 2), Q = H.n(10, 30, 2);
        const A1 = 4 * Math.PI * (r1.v / 100) ** 2, A2 = 4 * Math.PI * (r2.v / 100) ** 2, s = 2 * Q.v * 1e-9 / (A1 + A2), sig = 2;
        return { tekst: `Twee metalen bollen hebben elk een lading van +${Q.t} nC. De ene bol heeft een straal van ${r1.t} cm, de andere van ${r2.t} cm. Je verbindt ze geleidend. De elektronen verdelen zich zo dat de ladingsdichtheid σ (lading per m²) op beide bollen gelijk wordt. <i>A</i><sub>bol</sub> = 4π<i>r</i>².<br>Bereken de ladingsdichtheid na het verbinden.`, antw: s, dim: 'sig', sig, eenheid: 'C m⁻²',
          uitleg: H.uitw([`<i>Q</i><sub>tot</sub> = 2 × ${Q.t} nC = ${H.f(2 * Q.v * 1e-9, 2)} C`, `<i>r</i><sub>1</sub> = ${H.f(r1.v / 100, 2)} m, <i>r</i><sub>2</sub> = ${H.f(r2.v / 100, 2)} m`], 'σ', [`<i>A</i><sub>tot</sub> = 4π(${H.f(r1.v / 100, 2)}² + ${H.f(r2.v / 100, 2)}²) = ${H.f(A1 + A2, 3)} m²`, `σ = <i>Q</i><sub>tot</sub>/<i>A</i><sub>tot</sub> = ${H.f(s, 3)} C m⁻²`]) }; } },
    { id: 'g-sigma-n', titel: 'Elektronen die wisselen tussen ongelijke bollen', steun: ['b-sigma', 'b-n'], gen(H) {
        const r1 = H.n(8.0, 15, 2), r2 = H.n(3.0, 7.0, 2), Q = H.n(10, 30, 2);
        const A1 = 4 * Math.PI * (r1.v / 100) ** 2, A2 = 4 * Math.PI * (r2.v / 100) ** 2, s = 2 * Q.v * 1e-9 / (A1 + A2), Q1n = s * A1, dQ = Q1n - Q.v * 1e-9, n = dQ / E0, sig = 2;
        return { tekst: `Twee metalen bollen hebben elk een lading van +${Q.t} nC. De grote bol heeft een straal van ${r1.t} cm, de kleine van ${r2.t} cm. Je verbindt ze geleidend; daarna is de ladingsdichtheid σ op beide bollen gelijk (<i>A</i><sub>bol</sub> = 4π<i>r</i>²).<br>Bereken hoeveel elektronen er van bol zijn gewisseld.`, antw: n, dim: '-', sig,
          uitleg: H.uitw([`<i>Q</i> = ${Q.t} nC per bol`, `<i>r</i><sub>1</sub> = ${H.f(r1.v / 100, 2)} m, <i>r</i><sub>2</sub> = ${H.f(r2.v / 100, 2)} m`], 'aantal elektronen', [`σ = 2<i>Q</i> / (<i>A</i><sub>1</sub> + <i>A</i><sub>2</sub>) = ${H.f(s, 3)} C m⁻²`, `Lading grote bol daarna: σ·<i>A</i><sub>1</sub> = ${H.f(Q1n, 3)} C`, `Δ<i>Q</i> = ${H.f(Q1n, 3)} − ${H.f(Q.v * 1e-9, 2)} = ${H.f(dQ, 3)} C`, `<i>n</i> = Δ<i>Q</i>/<i>e</i> = ${H.f(n, 3)} (van de grote naar de kleine bol)`]) }; } },
    { id: 'g-millikan', titel: 'Welke waarde heeft het ladingsquantum?', steun: ['b-n'], gen(H) {
        const ns = []; while (ns.length < 4) { const k = H.int(3, 12); if (!ns.includes(k)) ns.push(k) } ns.sort((a, b) => a - b);
        if (ns.every(k => k % 2 === 0)) return this.gen(H);
        const rij = ns.map(k => (k * 1.602 * (1 + (Math.random() - 0.5) * 0.01)));
        const fig = `<table class="tab"><tr><th>druppel</th><th><i>q</i> (10⁻¹⁹ C)</th></tr>${rij.map((q, i) => `<tr><td>${i + 1}</td><td>${H.f(q, 3)}</td></tr>`).join('')}</table>`;
        return { mc: true, v: 'Bij een proef zoals die van Millikan zijn de ladingen van vier oliedruppeltjes gemeten (zie tabel).<br>Welke conclusie past bij deze metingen?', fig,
          o: ['Alle ladingen zijn (ongeveer) een geheel veelvoud van 1,6·10⁻¹⁹ C', `Alle ladingen zijn een veelvoud van ${H.f(rij[0], 2)}·10⁻¹⁹ C`, 'Alle ladingen zijn een veelvoud van 3,2·10⁻¹⁹ C', 'De lading kan elke willekeurige waarde hebben'],
          fb: [null, 'De kleinste gemeten lading hoeft niet de kleinste lading in de natuur te zijn: deel de andere ladingen er eens door.', 'Niet alle ladingen zijn deelbaar door 3,2·10⁻¹⁹ C.', 'Alle waarden zijn veelvouden van één kleinste lading.'],
          uitleg: `Deel elke lading door 1,602·10⁻¹⁹ C: ${rij.map((q, i) => H.f(q / 1.602, 2)).join(', ')}, steeds (bijna) een geheel getal (${ns.join(', ')} elementaire ladingen).` }; } }
  ]}
  ]
};
})();
