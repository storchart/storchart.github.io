/* Individueel oefenen – VWO 5 · H11 Atoomfysica · §11.4 Atoommodel van Bohr
   Bron: Polaris natuurkunde vwo 5, hoofdstuk 11 (blz. 178–183), opgaven 36–46.
   Gebruikt window.V5H11 (uit v5-h11-1.js). Eₙ = −13,6/n² (opgave 43) staat alleen in Rekenen – gevorderd, met de formule in de vraag.
   Energieniveauschema's: zoals in het boek (grondtoestand = 0 eV, figuur 11.13) én zoals in BiNaS 21A (geïoniseerd = 0 eV). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const D = window.V5H11, C = D.C, HP = D.HP, EL = D.EL, ME = D.ME, NA = D.NA, T7A = D.T7A, HB = D.HBOEK, HN = D.HBINAS;
const ZOEK = `Zoek <i>h</i>, <i>c</i> en <i>e</i> op in ${T7A}.`;
const g4 = D.g4, mn = x => g4(x).replace('-', '−');
const NAAMN = ['', 'grondtoestand (n = 1)', 'eerste aangeslagen toestand (n = 2)', 'tweede aangeslagen toestand (n = 3)', 'derde aangeslagen toestand (n = 4)', 'vierde aangeslagen toestand (n = 5)', 'vijfde aangeslagen toestand (n = 6)'];
/* elementen tot Z = 18 met schilverdeling (K, L, M) */
const EL18 = ['', 'waterstof', 'helium', 'lithium', 'beryllium', 'boor', 'koolstof', 'stikstof', 'zuurstof', 'fluor', 'neon', 'natrium', 'magnesium', 'aluminium', 'silicium', 'fosfor', 'zwavel', 'chloor', 'argon'];
const schillen = Z => [Math.min(Z, 2), Math.max(0, Math.min(Z - 2, 8)), Math.max(0, Z - 10)];
/* willekeurig atoom: niveaus in eV, grondtoestand 0 */
function nepAtoom(H) { const n = [0]; let E = H.n(2.0, 4.5, 3).v; n.push(E); for (let i = 0; i < 3; i++) { E += H.n(0.6, 2.0, 3).v; n.push(Math.round(E * 100) / 100); } return n.map(x => Math.round(x * 100) / 100); }

window.OEFENSETS['v5h11-4'] = {
  titel: '§11.4 Atoommodel van Bohr',
  boek: 'Polaris vwo 5, §11.4 (blz. 178–179)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Atoommodel van Bohr, schillen, energietoestanden, energieniveauschema, ionisatie-energie en E = |Eₘ − Eₙ|.',
    items: [
    { id: 't01', v: 'Hoe zag Rutherford het atoom?', o: ['Een positief geladen kern met elektronen die eromheen cirkelen', 'Een bol positieve lading met elektronen erin, als rozijnen in een cake', 'Elektronen alleen in vaste schillen met een vaste energie', 'Een neutrale kern zonder elektronen'], a: 0, fb: [null, 'Dat is het oudere model van Thomson.', 'Dat is juist wat Bohr eraan toevoegde.', 'Het atoom heeft wel elektronen.'], uitleg: 'Rutherford: positieve kern met cirkelende elektronen. Zijn model kon het lijnenspectrum niet verklaren.' },
    { id: 't02', v: 'Wat kon het atoommodel van Bohr wél verklaren en dat van Rutherford niet?', o: ['Het ontstaan van een lijnenspectrum', 'Het bestaan van een kleine atoomkern', 'De negatieve lading van elektronen', 'Radioactief verval'], a: 0, uitleg: 'Bohr: elektronen in schillen met vaste energieniveaus → vaste fotonenergieën → lijnen.' },
    { id: 't03', v: 'Hoe heten de schillen van binnen naar buiten?', o: ['K, L, M, N, …', 'A, B, C, D, …', 'S, P, D, F, …', '1, 2, 3, 4 en daarna K'], a: 0, uitleg: 'Vanaf de kern: K, L, M, N, … met hoofdquantumgetal <i>n</i> = 1, 2, 3, 4, …' },
    { id: 't04', v: 'Hoeveel elektronen passen er maximaal in de K-, L- en M-schil?', o: ['2, 8 en 18', '2, 8 en 8', '1, 2 en 3', '8, 8 en 18'], a: 0, uitleg: 'K: 2, L: 8, M: 18 (figuur 11.12).' },
    { id: 't05', v: 'Welke schil heeft de hoogste energie?', o: ['De schil die het verst van de kern ligt', 'De K-schil', 'De schil met de meeste elektronen', 'Alle schillen hebben dezelfde energie'], a: 0, uitleg: 'Hoe verder de schil van de kern, hoe hoger het energieniveau.' },
    { id: 't06', v: 'Wanneer bevindt een atoom zich in de grondtoestand?', o: ['Als de elektronen in de laagst mogelijke energieniveaus zitten', 'Als alle schillen helemaal met elektronen gevuld zijn', 'Als het atoom geen elektronen heeft', 'Als het atoom net een foton met genoeg energie heeft geabsorbeerd'], a: 0, uitleg: 'Bijvoorbeeld zuurstof in de grondtoestand: 2 elektronen in de K-schil en 6 in de L-schil.' },
    { id: 't07', v: 'Wat moet gelden voor een foton dat een elektron naar een hogere schil brengt?', o: ['De fotonenergie is precies het verschil tussen de twee energieniveaus', 'De fotonenergie is minstens even groot als de ionisatie-energie', 'Elk foton is goed, als het maar zichtbaar licht is', 'De fotonenergie is precies de helft van het verschil tussen de niveaus'], a: 0, uitleg: 'Bij absorptie moet de fotonenergie precies passen bij het verschil tussen de energieniveaus.' },
    { id: 't08', v: 'Wat gebeurt er als een elektron terugvalt naar een lagere schil?', o: ['Er wordt een foton uitgezonden met als energie het verschil tussen de schillen', 'Er wordt een foton geabsorbeerd met als energie het verschil tussen de schillen', 'Het atoom wordt geïoniseerd en het elektron verlaat het atoom met die energie', 'Het elektron verlaat het atoom'], a: 0, uitleg: 'Emissie: <i>E</i><sub>f</sub> = |<i>E</i><sub>m</sub> − <i>E</i><sub>n</sub>|.' },
    { id: 't09', v: 'Welke formule geeft de energie van het foton bij een overgang van toestand <i>m</i> naar toestand <i>n</i>?', o: ['<i>E</i><sub>f</sub> = |<i>E</i><sub>m</sub> − <i>E</i><sub>n</sub>|', '<i>E</i><sub>f</sub> = <i>E</i><sub>m</sub> + <i>E</i><sub>n</sub>', '<i>E</i><sub>f</sub> = <i>E</i><sub>m</sub>·<i>E</i><sub>n</sub>', '<i>E</i><sub>f</sub> = <i>E</i><sub>m</sub>/<i>E</i><sub>n</sub>'], a: 0, uitleg: 'Het verschil van de twee energieniveaus (absoluut, dus altijd positief).' },
    { id: 't10', v: 'Wat is het hoofdquantumgetal <i>n</i> van de L-schil?', o: ['<i>n</i> = 2', '<i>n</i> = 1', '<i>n</i> = 3', '<i>n</i> = 0'], a: 0, uitleg: 'K: <i>n</i> = 1, L: <i>n</i> = 2, M: <i>n</i> = 3.' },
    { id: 't11', v: 'Wat is de ionisatie-energie van een atoom?', o: ['De energie die nodig is om het atoom vanuit de grondtoestand te ioniseren', 'De energie van een foton dat het atoom uitzendt', 'De energie van de grondtoestand', 'De energie die vrijkomt als een elektron terugvalt naar de K-schil'], a: 0, uitleg: 'Ionisatie-energie: nodig om een elektron vanuit de grondtoestand helemaal los te maken.' },
    { id: 't12', v: 'Hoe groot is de ionisatie-energie van waterstof?', o: ['13,6 eV', '10,2 eV', '3,4 eV', '1,6 eV'], a: 0, fb: [null, 'Dat is de energie naar de eerste aangeslagen toestand.', 'Dat is de ionisatie-energie vanuit <i>n</i> = 2.', 'Dat is geen waarde uit het schema.'], uitleg: '13,6 eV (BiNaS 21A en 21C).' },
    { id: 't13', v: 'Hoeveel energie is nodig om een waterstofatoom van de grondtoestand naar de eerste aangeslagen toestand te brengen?', o: ['10,2 eV', '13,6 eV', '3,4 eV', '1,9 eV'], a: 0, uitleg: `Uit het energieniveauschema (figuur 11.13): 10,2002 eV.<br>${D.svgWaterstof([{ van: 1, naar: 2, lab: '10,2 eV' }], false, 4)}` },
    { id: 't14', v: 'In het boek heeft de grondtoestand van waterstof 0 eV. In BiNaS 21A is dat −13,6 eV. Welke energie heeft de geïoniseerde toestand in BiNaS 21A?', o: ['0 eV', '13,6 eV', '−13,6 eV', '−3,4 eV'], a: 0, uitleg: 'Je mag het nulpunt kiezen. In BiNaS: geïoniseerd = 0 eV, grondtoestand −13,6 eV. Het verschil (13,6 eV) blijft hetzelfde.' },
    { id: 't15', v: 'Wat geeft een pijl omhoog in een energieniveauschema aan?', o: ['Absorptie', 'Emissie', 'Ionisatie altijd', 'Een foton met negatieve energie'], a: 0, uitleg: 'Pijl omhoog = absorptie, pijl omlaag = emissie.' },
    { id: 't16', v: 'Wat bepaalt om welke soort straling het gaat bij een uitgezonden foton?', o: ['De energie van het foton (het verschil tussen de energieniveaus)', 'Het aantal elektronen in het atoom dat het foton uitzendt', 'De temperatuur van het atoom', 'De snelheid van het foton (hoe sneller, hoe meer energie)'], a: 0, uitleg: 'Groot energieverschil → kleine golflengte (bijv. uv); klein verschil → grote golflengte (bijv. infrarood).' },
    { id: 't17', v: 'Hoe heet het atoom of deeltje als er een elektron helemaal los is gemaakt?', o: ['Een ion', 'Een isotoop', 'Een foton', 'Een aangeslagen atoom'], a: 0, uitleg: 'Het atoom is dan geïoniseerd: het is een (positief) ion geworden.' },
    { id: 't18', v: 'Waar vind je de ionisatie-energieën van alle elementen voor elektron 1, 2, 3 …?', o: ['BiNaS tabel 21C', 'BiNaS tabel 7A', 'BiNaS tabel 19B', 'BiNaS tabel 25A'], a: 0, uitleg: 'BiNaS 21C: ionisatie-energieën in eV.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Energieniveauschema van waterstof aflezen: E = |Eₘ − Eₙ|, golflengte van een lijn, ionisatie-energie, elektronen per schil.',
    templates: [
    { id: 'b-dE', titel: 'Energie van het foton uit het schema', gen(H) {
        const bin = H.r(0, 1) < 0.4, m = H.int(2, 5), n = H.int(1, m - 1), E = Math.abs(HB[m - 1] - HB[n - 1]), op = H.r(0, 1) < 0.5;
        const [van, naar] = op ? [n, m] : [m, n];
        return { tekst: `Hieronder staat het energieniveauschema van waterstof${bin ? ' zoals in BiNaS tabel 21A' : ''}. Het atoom gaat van de ${NAAMN[van]} naar de ${NAAMN[naar]}.<br>Bereken de energie van het foton dat daarbij ${op ? 'wordt geabsorbeerd' : 'wordt uitgezonden'}.`, fig: D.svgWaterstof([], bin, 5), antw: E * EL, dim: 'E', sig: 4, eenheid: 'eV', marge: 0.005,
          uitleg: H.uitw([`<i>E</i><sub>${van}</sub> = ${mn((bin ? HN : HB)[van - 1])} eV`, `<i>E</i><sub>${naar}</sub> = ${mn((bin ? HN : HB)[naar - 1])} eV`], '<i>E</i><sub>f</sub>', [`<i>E</i><sub>f</sub> = |<i>E</i><sub>m</sub> − <i>E</i><sub>n</sub>| = |${mn((bin ? HN : HB)[naar - 1])} − ${mn((bin ? HN : HB)[van - 1])}| = ${g4(E)} eV`]) }; } },
    { id: 'b-lijn', titel: 'Golflengte van een lijn (voorbeeld 4)', gen(H) {
        const m = H.int(3, 6), n = H.kies([1, 2, 2, 2, 3].filter(x => x < m)), E = HB[m - 1] - HB[n - 1], l = HP * C / (E * EL);
        return { tekst: `Een waterstofatoom valt terug van <i>n</i> = ${m} naar <i>n</i> = ${n}. Gebruik het energieniveauschema hieronder. ${ZOEK}<br>Bereken de golflengte van het uitgezonden foton.`, fig: D.svgWaterstof([], false, 6), antw: l, dim: 'L', sig: 3, eenheid: 'nm',
          valk: [[HP * C / E, 'Reken de energie eerst om van eV naar J.']],
          uitleg: H.uitw([`<i>E</i><sub>${m}</sub> = ${g4(HB[m - 1])} eV, <i>E</i><sub>${n}</sub> = ${g4(HB[n - 1])} eV`], 'λ', [`<i>E</i><sub>f</sub> = ${g4(HB[m - 1])} − ${g4(HB[n - 1])} = ${g4(E)} eV = ${H.f(E * EL, 4)} J`, `λ = <i>hc</i>/<i>E</i><sub>f</sub> = 6,626·10⁻³⁴ × 2,998·10⁸ / ${H.f(E * EL, 4)} = ${H.f(l, 4)} m`]) }; } },
    { id: 'b-ion', titel: 'Ioniseren vanuit een aangeslagen toestand', gen(H) {
        const n = H.int(1, 4), bin = H.r(0, 1) < 0.5, E = -HN[n - 1];
        return { tekst: `Hieronder staat het energieniveauschema van waterstof${bin ? ' zoals in BiNaS 21A' : ' zoals in het boek'}. Het atoom is in de ${NAAMN[n]}.<br>Bereken hoeveel energie nodig is om het atoom vanuit deze toestand te ioniseren.`, fig: D.svgWaterstof([], bin, 5), antw: E * EL, dim: 'E', sig: 4, eenheid: 'eV', marge: 0.005,
          uitleg: H.uitw([bin ? `<i>E</i><sub>${n}</sub> = ${mn(HN[n - 1])} eV, geïoniseerd: 0 eV` : `<i>E</i><sub>${n}</sub> = ${g4(HB[n - 1])} eV, geïoniseerd: 13,5950 eV`], '<i>E</i><sub>ion</sub>', [bin ? `<i>E</i> = 0 − (${mn(HN[n - 1])}) = ${g4(E)} eV` : `<i>E</i> = 13,5950 − ${g4(HB[n - 1])} = ${g4(E)} eV`]) }; } },
    { id: 'b-schil', titel: 'Elektronen per schil', gen(H) {
        const Z = H.int(3, 18), s = schillen(Z), welk = s[2] ? H.int(0, 2) : H.int(0, 1), nm = ['K', 'L', 'M'][welk];
        const opties = [...new Set([s[welk], ...[1, 2, 3, 4, 5, 6, 7, 8].filter(x => x !== s[welk]).sort(() => Math.random() - 0.5)])].slice(0, 4).map(String);
        return { mc: true, v: `Een ${EL18[Z]}atoom (<i>Z</i> = ${Z}) is in de grondtoestand.<br><b>Hoeveel elektronen zitten er in de ${nm}-schil?</b>`, o: opties,
          uitleg: `${EL18[Z]}: ${Z} elektronen. Vul van binnen naar buiten: K max. 2, L max. 8, dan M. Verdeling: K = ${s[0]}, L = ${s[1]}${s[2] ? ', M = ' + s[2] : ''}. In de ${nm}-schil: <b>${s[welk]}</b>.` }; } },
    { id: 'b-f-overgang', titel: 'Frequentie bij een overgang', gen(H) {
        const m = H.int(2, 5), E = HB[m - 1], f = E * EL / HP;
        return { tekst: `Een waterstofatoom gaat van de grondtoestand naar <i>n</i> = ${m} (zie het schema). Zoek <i>h</i> en <i>e</i> op in ${T7A}.<br>Bereken de frequentie van het geabsorbeerde foton.`, fig: D.svgWaterstof([], false, 5), antw: f, dim: 'f', sig: 3, eenheid: 'Hz',
          uitleg: H.uitw([`<i>E</i><sub>f</sub> = ${g4(E)} − 0 = ${g4(E)} eV = ${H.f(E * EL, 4)} J`], '<i>f</i>', [`<i>f</i> = <i>E</i><sub>f</sub>/<i>h</i> = ${H.f(E * EL, 4)} / 6,626·10⁻³⁴ = ${H.f(f, 4)} Hz`]) }; } }
    ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Absorptie en emissie verklaren met het model van Bohr, ionisatie en energieniveauschema\'s.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een foton met een energie van 11,0 eV treft een waterstofatoom in de grondtoestand.<br><b>Wordt het foton geabsorbeerd?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['11,0 eV past bij geen enkele overgang (10,20 eV of 12,09 eV wel)', 'Elk foton met meer dan 10,20 eV wordt door het atoom geabsorbeerd', 'Waterstof absorbeert alleen zichtbaar licht', '11,0 eV is meer dan de ionisatie-energie, dus het atoom ioniseert'], a2: 0,
      fb2: [null, 'De energie moet precies passen.', 'Vanuit de grondtoestand absorbeert waterstof juist uv.', 'De ionisatie-energie is 13,6 eV.'], uitleg: 'Alleen fotonen met precies het verschil tussen twee niveaus worden geabsorbeerd.' },
    { id: 'u02', type: 'twee', v: 'Een foton met een energie van 15,0 eV treft een waterstofatoom in de grondtoestand.<br><b>Kan het foton het atoom ioniseren?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['15,0 eV is meer dan 13,6 eV; de rest krijgt het losse elektron als bewegingsenergie', '15,0 eV is te veel: de energie moet precies gelijk zijn aan de ionisatie-energie van 13,6 eV', 'Fotonen kunnen atomen nooit ioniseren', 'Voor het losmaken is minstens 2 × 13,6 = 27,2 eV nodig, want ook het proton krijgt energie'], a2: 0,
      fb2: [null, 'Boven de ionisatiegrens kan het elektron elke kinetische energie hebben.', 'Uv- en röntgenfotonen ioniseren juist.', 'De ionisatie-energie van waterstof is 13,6 eV.'], uitleg: 'Boven het ionisatieniveau zijn geen vaste niveaus meer: het elektron neemt de rest mee als kinetische energie.' },
    { id: 'u03', type: 'twee', v: 'De lymanreeks bestaat uit alle overgangen in waterstof naar de grondtoestand.<br><b>Liggen die lijnen in het zichtbare gebied?</b>', o1: ['Nee, in het ultraviolet', 'Ja', 'Nee, in het infrarood'], a1: 0,
      o2: ['De kleinste fotonenergie is 10,2 eV: λ = 122 nm, kleiner dan 400 nm', 'Overgangen naar de grondtoestand geven altijd rood licht', 'De energieverschillen zijn kleiner dan 1 eV', 'De grondtoestand heeft energie 0, dus de fotonen ook'], a2: 0,
      fb1: [null, 'Reken de kleinste fotonenergie om naar een golflengte.', 'Grote energie hoort bij kleine golflengte.'], fb2: [null, 'Rood licht hoort bij ongeveer 1,9 eV.', 'Kijk naar het schema: minstens 10,2 eV.', 'Het gaat om het verschil tussen twee niveaus.'], uitleg: 'Zelfs de kleinste lymanovergang (10,2 eV) geeft ultraviolet. De zichtbare lijnen (balmerreeks) gaan naar <i>n</i> = 2.' },
    { id: 'u04', type: 'twee', v: 'Om het tweede elektron van een heliumatoom los te maken is 54,4 eV nodig; voor het eerste 24,6 eV.<br><b>Waarom kost het tweede elektron meer energie?</b>', o1: ['Het wordt sterker door de kern aangetrokken', 'Het tweede elektron zit verder van de kern'], a1: 0,
      o2: ['Het He⁺-ion is positief: het overgebleven elektron wordt niet meer afgeschermd en sterker gebonden', 'Het tweede elektron heeft een grotere massa, dus kost het meer energie om het in beweging te krijgen', 'Het eerste elektron zat in een hogere schil, verder van de kern, en was daardoor zwakker gebonden', 'Je moet het eerste elektron eerst terugzetten'], a2: 0,
      fb2: [null, 'Alle elektronen hebben dezelfde massa.', 'Bij helium zitten beide elektronen in de K-schil.', 'Het eerste elektron blijft weg.'], uitleg: 'Na het eerste elektron is er een positief ion: het tweede elektron wordt sterker aangetrokken.' },
    { id: 'u05', type: 'twee', v: 'Een heliumatoom heeft twee elektronen. In de grondtoestand zitten die in de K-schil.<br><b>Kan een heliumatoom een elektron in de M-schil hebben?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['In een aangeslagen toestand kan een elektron in een hogere (lege) schil zitten', 'De M-schil bestaat bij helium niet, omdat een heliumatoom maar twee elektronen heeft', 'Helium heeft altijd 18 elektronen in de M-schil', 'Alleen ionen hebben elektronen in de M-schil, omdat zij extra elektronen hebben'], a2: 0,
      fb2: [null, 'Buiten de gevulde schillen zijn er altijd lege schillen.', 'Helium heeft maar 2 elektronen.', 'Ook gewone atomen kunnen aangeslagen zijn.'], uitleg: 'Na absorptie van de juiste energie kan een elektron in een lege, hogere schil komen.' },
    { id: 'u06', v: 'Hoeveel verschillende fotonen kan een atoom maximaal uitzenden als het vanuit <i>n</i> = 4 (in stappen) terugvalt naar de grondtoestand?', o: ['6', '3', '4', '10'], a: 0, fb: [null, 'Ook overgangen die niveaus overslaan tellen mee.', 'Tel alle paren niveaus.', 'Dat hoort bij <i>n</i> = 5.'], uitleg: `Overgangen tussen 4 niveaus: 4→3, 4→2, 4→1, 3→2, 3→1, 2→1 = 6 lijnen.<br>${D.svgNiveaus([{ E: 0, lab: 'n = 1' }, { E: 10.2, lab: 'n = 2' }, { E: 12.09, lab: 'n = 3' }, { E: 12.75, lab: 'n = 4' }], [{ van: 12.75, naar: 12.09 }, { van: 12.75, naar: 10.2 }, { van: 12.75, naar: 0 }, { van: 12.09, naar: 10.2 }, { van: 12.09, naar: 0 }, { van: 10.2, naar: 0 }], { hoog: 260, breuk: [0, 9.8] })}` },
    { id: 'u07', type: 'twee', v: 'Bij een overgang van <i>n</i> = 3 naar <i>n</i> = 1 en een overgang van <i>n</i> = 3 naar <i>n</i> = 2 wordt een foton uitgezonden.<br><b>Welk foton heeft de grootste golflengte?</b>', o1: ['Bij 3 → 2', 'Bij 3 → 1'], a1: 0,
      o2: ['Een kleiner energieverschil geeft een grotere golflengte', 'Een groter energieverschil geeft een grotere golflengte', 'Een grotere sprong geeft een langere golf', 'De golflengte hangt alleen af van het eindniveau'], a2: 0,
      fb2: [null, 'λ = <i>hc</i>/<i>E</i>: omgekeerd evenredig.', 'Het is andersom.', 'Het gaat om het verschil tussen begin- en eindniveau.'], uitleg: '3→2: 1,89 eV (656 nm, rood). 3→1: 12,09 eV (103 nm, uv).' },
    { id: 'u08', type: 'twee', v: 'Een O²⁻-ion heeft dezelfde elektronenverdeling als een neonatoom (2 in K, 8 in L).<br><b>Gedragen ze zich toch anders?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De kern van zuurstof heeft 8 protonen, die van neon 10: andere lading en andere energieniveaus', 'Een O²⁻-ion heeft twee elektronen meer dan een neonatoom, en die zitten in een hogere schil', 'Neon heeft geen L-schil', 'Een ion heeft geen energieniveaus meer, omdat het elektronen heeft opgenomen uit een ander atoom'], a2: 0,
      fb2: [null, 'Beide hebben 10 elektronen.', 'Neon heeft een volle L-schil.', 'Ook ionen hebben energieniveaus.'], uitleg: 'Zelfde elektronen, andere kern: O²⁻ is negatief geladen, neon is neutraal.' },
    { id: 'u09', type: 'twee', v: 'Een koud waterstofgas staat in het licht van een felle lamp. Alle atomen zijn in de grondtoestand.<br><b>Zie je in het absorptiespectrum de rode lijn van 656 nm?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['656 nm hoort bij 3 → 2; atomen in de grondtoestand kunnen alleen overgangen vanaf n = 1 maken', 'Een gas van waterstof absorbeert alleen ultraviolet, ook als de atomen in een aangeslagen toestand zijn', 'Rood licht wordt altijd doorgelaten', '656 nm hoort bij de ionisatie van waterstof; daarvoor is de lamp niet fel genoeg'], a2: 0,
      fb2: [null, 'Waterstof in <i>n</i> = 2 absorbeert wél zichtbaar licht.', 'Het hangt af van de begintoestand.', 'Ionisatie vraagt 13,6 eV.'], uitleg: 'Absorptie vanuit de grondtoestand vraagt minstens 10,2 eV (uv). Voor 656 nm moeten atomen al in <i>n</i> = 2 zitten.' },
    { id: 'u10', type: 'twee', v: 'Een energieniveauschema kun je tekenen met de grondtoestand op 0 eV (boek) of met de geïoniseerde toestand op 0 eV (BiNaS).<br><b>Krijg je met beide schema\'s dezelfde golflengte voor een lijn?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Alleen het verschil tussen twee niveaus telt, en dat is in beide schema\'s gelijk', 'In BiNaS zijn de energieën negatief, dus wordt de berekende golflengte dat ook', 'BiNaS gebruikt een andere eenheid voor de energie, dus komt er een andere golflengte uit', 'In BiNaS horen er andere atomen bij'], a2: 0,
      fb2: [null, 'Het verschil is positief; een golflengte is nooit negatief.', 'Beide gebruiken eV.', 'Het gaat om hetzelfde atoom.'], uitleg: 'Je verschuift alleen het nulpunt: alle verschillen blijven gelijk.' },
    { id: 'u11', type: 'twee', v: 'Na absorptie van een foton gaat een atoom van de grondtoestand naar de tweede aangeslagen toestand. Het valt in twee stappen terug.<br><b>Is de som van de energieën van de twee uitgezonden fotonen gelijk aan die van het geabsorbeerde foton?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Energiebehoud: het atoom eindigt weer in de grondtoestand', 'Bij elke overgang gaat energie verloren als warmte', 'Twee fotonen hebben samen altijd meer energie', 'Uitgezonden fotonen hebben altijd de helft van de energie'], a2: 0,
      fb2: [null, 'Bij een overgang gaat alle energie in het foton.', 'Energie kan niet uit het niets ontstaan.', 'Dat geldt alleen als de stappen even groot zijn.'], uitleg: '<i>E</i><sub>3→1</sub> = <i>E</i><sub>3→2</sub> + <i>E</i><sub>2→1</sub>. Let op: optellen mag met energieën, niet met golflengtes.' },
    { id: 'u12', type: 'twee', v: 'In een gasontladingsbuis met kwikdamp botsen vrije elektronen tegen kwikatomen. De ionisatie-energie van kwik is 10,4 eV.<br><b>Kan een elektron met een kinetische energie van 12 eV een kwikatoom ioniseren?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De kinetische energie is groter dan de ionisatie-energie', 'Alleen fotonen kunnen een atoom ioniseren, elektronen niet', 'De kinetische energie moet precies gelijk zijn aan 10,4 eV', 'Elektronen stoten atomen alleen af'], a2: 0,
      fb2: [null, 'Ook botsende elektronen kunnen energie overdragen.', 'Bij ionisatie mag er energie over zijn.', 'Bij een botsing wordt wel energie overgedragen.'], uitleg: '12 eV > 10,4 eV: het elektron kan bij de botsing genoeg energie overdragen.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Uit een golflengte de overgang bepalen, Eₙ = −13,6/n² (formule in de vraag), cascades, ionisatie door botsing en per mol.',
    templates: [
    { id: 'g-welke-n', titel: 'Na absorptie: welke toestand? (opgave 38b)', steun: ['b-lijn'], gen(H) {
        const m = H.int(2, 6), E = HB[m - 1], l = HP * C / (E * EL) * 1e9, lr = Math.round(l * 10) / 10;
        return { mc: true, v: `Een waterstofatoom in de grondtoestand absorbeert een foton met een golflengte van ${String(lr).replace('.', ',')} nm. Gebruik het energieniveauschema. ${ZOEK}<br><b>In welke toestand komt het atoom?</b>`, fig: D.svgWaterstof([], false, 6),
          o: [`<i>n</i> = ${m}`, ...[2, 3, 4, 5, 6, 7].filter(x => x !== m).sort(() => Math.random() - 0.5).slice(0, 3).map(x => `<i>n</i> = ${x}`)],
          uitleg: `<i>E</i><sub>f</sub> = <i>hc</i>/λ = 6,626·10⁻³⁴ × 2,998·10⁸ / ${H.f(lr * 1e-9, 4)} = ${H.f(E * EL, 4)} J = ${g4(E, 2)} eV. In het schema hoort dat bij de overgang 0 → ${g4(E)} eV: <b><i>n</i> = ${m}</b>.` }; } },
    { id: 'g-welke-overgang', titel: 'Welke overgang hoort bij deze lijn? (opgave 38c)', steun: ['b-lijn'], gen(H) {
        const paren = []; for (let m = 2; m <= 6; m++) for (let n = 1; n < m; n++) paren.push([m, n]);
        const [m, n] = H.kies(paren), E = HB[m - 1] - HB[n - 1], l = Math.round(HP * C / (E * EL) * 1e9);
        const af = paren.filter(p => !(p[0] === m && p[1] === n)).sort((a, b) => Math.abs(a[0] - m) + Math.abs(a[1] - n) - Math.abs(b[0] - m) - Math.abs(b[1] - n) + (Math.random() - 0.5) * 2).slice(0, 3);
        return { mc: true, v: `In het emissiespectrum van waterstof zit een lijn bij ${l} nm. Gebruik het energieniveauschema. ${ZOEK}<br><b>Bij welke overgang hoort deze lijn?</b>`, fig: D.svgWaterstof([], false, 6),
          o: [[m, n], ...af].map(([a, b]) => `Van <i>n</i> = ${a} naar <i>n</i> = ${b}`),
          uitleg: `<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${H.f(HP * C / (l * 1e-9), 4)} J = ${g4(E, 2)} eV. Zoek twee niveaus met dit verschil: ${g4(HB[m - 1])} − ${g4(HB[n - 1])} = ${g4(E)} eV → <b>van <i>n</i> = ${m} naar <i>n</i> = ${n}</b>.` }; } },
    { id: 'g-bohr', titel: 'Formule van Bohr: <i>E</i><sub>n</sub> = −13,6/<i>n</i>² (opgave 43)', steun: ['b-dE'], gen(H) {
        const m = H.int(2, 7), n = H.int(1, Math.min(3, m - 1)), E = 13.6 * (1 / n ** 2 - 1 / m ** 2), l = HP * C / (E * EL), vraagL = H.r(0, 1) < 0.6;
        const stap = [`<i>E</i><sub>${m}</sub> = −13,6/${m}² = ${H.f(-13.6 / m ** 2, 3)} eV`, `<i>E</i><sub>${n}</sub> = −13,6/${n}² = ${H.f(-13.6 / n ** 2, 3)} eV`, `<i>E</i><sub>f</sub> = |${H.f(-13.6 / m ** 2, 3)} − (${H.f(-13.6 / n ** 2, 3)})| = ${H.f(E, 4)} eV`];
        if (vraagL) return { tekst: `Bohr beschreef de energieniveaus van waterstof met <i>E</i><sub>n</sub> = −13,6/<i>n</i>² (in eV). Een waterstofatoom valt terug van <i>n</i> = ${m} naar <i>n</i> = ${n}. ${ZOEK}<br>Bereken de golflengte van het uitgezonden foton.`, antw: l, dim: 'L', sig: 3, eenheid: 'nm',
          uitleg: H.uitw(['<i>E</i><sub>n</sub> = −13,6/<i>n</i>²', `van <i>n</i> = ${m} naar <i>n</i> = ${n}`], 'λ', [...stap, `λ = <i>hc</i>/<i>E</i><sub>f</sub> = 6,626·10⁻³⁴ × 2,998·10⁸ / (${H.f(E, 4)} × 1,602·10⁻¹⁹) = ${H.f(l, 4)} m`]) };
        return { tekst: `Bohr beschreef de energieniveaus van waterstof met <i>E</i><sub>n</sub> = −13,6/<i>n</i>² (in eV). Een elektron gaat van <i>n</i> = ${n} naar <i>n</i> = ${m}.<br>Bereken hoeveel energie dat kost.`, antw: E * EL, dim: 'E', sig: 3, eenheid: 'eV',
          uitleg: H.uitw(['<i>E</i><sub>n</sub> = −13,6/<i>n</i>²'], 'Δ<i>E</i>', stap) }; } },
    { id: 'g-cascade', titel: 'Twee fotonen: de onbekende golflengte (toetsvoorbereiding 4)', steun: ['b-lijn'], gen(H) {
        const n = nepAtoom(H), top = H.int(3, 4), mid = H.int(1, top - 1), Etop = n[top], Emid = n[mid], l1 = HP * C / ((Etop) * EL), l2 = HP * C / ((Emid) * EL), lx = HP * C / ((Etop - Emid) * EL);
        const l1r = Math.round(l1 * 1e9), l2r = Math.round(l2 * 1e9), lxr = 1 / (1 / l1r - 1 / l2r) * 1e-9;
        return { tekst: `Een atoom absorbeert vanuit de grondtoestand een foton van ${l1r} nm. Daarna valt het in twee stappen terug naar de grondtoestand. Het foton van de tweede stap heeft een golflengte van ${l2r} nm. ${ZOEK}<br>Bereken de golflengte van het foton van de eerste stap.`,
          fig: D.svgNiveaus(n.map(E => ({ E, t: '' })), [{ van: 0, naar: Etop, lab: l1r + ' nm', x: 0.15 }, { van: Etop, naar: Emid, lab: 'λ?', x: 0.5 }, { van: Emid, naar: 0, lab: l2r + ' nm', x: 0.8 }], { hoog: 260 }),
          antw: lxr, dim: 'L', sig: 3, eenheid: 'nm',
          valk: [[(l2r - l1r) * 1e-9, 'Golflengtes mag je niet aftrekken: reken met energieën.']],
          uitleg: H.uitw([`λ<sub>abs</sub> = ${l1r} nm, λ₂ = ${l2r} nm`], 'λ₁', [`<i>E</i><sub>abs</sub> = <i>hc</i>/λ = ${H.f(HP * C / (l1r * 1e-9), 4)} J`, `<i>E</i>₂ = <i>hc</i>/λ₂ = ${H.f(HP * C / (l2r * 1e-9), 4)} J`, `<i>E</i>₁ = <i>E</i><sub>abs</sub> − <i>E</i>₂ = ${H.f(HP * C / (l1r * 1e-9) - HP * C / (l2r * 1e-9), 4)} J`, `λ₁ = <i>hc</i>/<i>E</i>₁ = ${H.f(lxr, 4)} m`]) }; } },
    { id: 'g-botsing', titel: 'Minimale snelheid van een elektron om te ioniseren (opgave 46)', steun: ['b-ion'], gen(H) {
        const o = H.kies([{ n: 'kwik', E: 10.44 }, { n: 'neon', E: 21.57 }, { n: 'natrium', E: 5.14 }, { n: 'argon', E: 15.76 }, { n: 'waterstof', E: 13.60 }]), v = Math.sqrt(2 * o.E * EL / ME);
        return { tekst: `In een gasontladingsbuis botsen vrije elektronen tegen ${o.n}atomen. Zoek de ionisatie-energie van ${o.n} op in BiNaS tabel 21C en de massa van het elektron in BiNaS tabel 7B (en <i>e</i> in ${T7A}).<br>Bereken de snelheid die een elektron minimaal moet hebben om een ${o.n}atoom te ioniseren.`, antw: v, dim: 'v', sig: 3, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`<i>E</i><sub>ion</sub> = ${H.f(o.E, 4)} eV = ${H.f(o.E * EL, 4)} J`, '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg'], '<i>v</i>', ['½<i>mv</i>² = <i>E</i><sub>ion</sub> → <i>v</i> = √(2<i>E</i>/<i>m</i>)', `<i>v</i> = √(2 × ${H.f(o.E * EL, 4)} / 9,109·10⁻³¹) = ${H.f(v, 4)} m s⁻¹`]) }; } },
    { id: 'g-mol', titel: 'Een mol atomen ioniseren (opgave 42)', steun: ['b-ion'], gen(H) {
        const o = H.kies([{ n: 'waterstofatomen', E: 13.60 }, { n: 'heliumatomen', E: 24.59 }, { n: 'natriumatomen', E: 5.14 }, { n: 'lithiumatomen', E: 5.39 }]), mol = H.kies([0.50, 1.0, 2.0, 0.25]), E = mol * NA * o.E * EL;
        return { tekst: `Je hebt ${H.f(mol, 2)} mol ${o.n} in de grondtoestand. Zoek de ionisatie-energie op in BiNaS tabel 21C en de constante van Avogadro en <i>e</i> in ${T7A}.<br>Bereken hoeveel energie nodig is om alle atomen één keer te ioniseren.`, antw: E, dim: 'E', sig: 2, eenheid: 'MJ',
          uitleg: H.uitw([`<i>n</i> = ${H.f(mol, 2)} mol`, `<i>E</i><sub>ion</sub> = ${H.f(o.E, 4)} eV`], '<i>E</i>', [`aantal atomen: ${H.f(mol, 2)} × 6,022·10²³ = ${H.f(mol * NA, 3)}`, `per atoom: ${H.f(o.E, 4)} × 1,602·10⁻¹⁹ = ${H.f(o.E * EL, 4)} J`, `<i>E</i> = ${H.f(mol * NA, 3)} × ${H.f(o.E * EL, 4)} = ${H.f(E, 3)} J`]) }; } },
    { id: 'g-zichtbaar', titel: 'Welke overgang geeft zichtbaar licht? (opgave 46b)', steun: ['b-lijn'], gen(H) {
        const n = [0, 4.66, 4.86, 6.69, 7.68, 7.90], par = [[3, 0], [4, 0], [5, 0], [5, 1], [4, 1], [3, 1], [5, 3], [4, 3]].map(([a, b], i) => ({ nr: i + 1, a, b, E: n[a] - n[b] }));
        par.forEach(p => { p.l = HP * C / (p.E * EL) * 1e9; });
        const zicht = par.filter(p => p.l >= 400 && p.l <= 760), goed = H.kies(zicht), anders = par.filter(p => p.l < 400 || p.l > 760).sort(() => Math.random() - 0.5).slice(0, 3);
        return { mc: true, v: `Hieronder zie je een deel van het energieniveauschema van kwik (grondtoestand 0 eV) met genummerde overgangen. ${ZOEK}<br><b>Bij welke overgang wordt zichtbaar licht uitgezonden?</b>`,
          fig: D.svgNiveaus(n.map(E => ({ E })), par.map((p, i) => ({ van: n[p.a], naar: n[p.b], lab: String(p.nr), x: 0.08 + i * 0.12 })), { hoog: 380, breuk: [0, 4.4] }),
          o: [goed, ...anders].map(p => `Overgang ${p.nr}`),
          uitleg: `Zichtbaar licht: 400–760 nm, dus fotonenergie tussen 1,63 eV en 3,10 eV. Overgang ${goed.nr}: ${H.f(goed.E, 3)} eV → λ = ${Math.round(goed.l)} nm. ${anders.map(p => `Overgang ${p.nr}: ${H.f(p.E, 3)} eV (${Math.round(p.l)} nm)`).join('; ')}.` }; } }
    ]}
  ]
};
})();
