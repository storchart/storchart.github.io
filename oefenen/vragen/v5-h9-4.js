/* Individueel oefenen – VWO 5 · H9 Elektrische velden · §9.4 Energie en versnellen
   Bron: Polaris natuurkunde vwo 5, blz. 122–127. Opbouw en sjabloonformaat: zie v5-h8-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const E0 = 1.602e-19, ME = 9.109e-31, MP = 1.673e-27, MA = 6.645e-27;
const DEELTJES = [{ n: 'elektron', q: 1, m: ME, mt: '9,109·10⁻³¹ kg' }, { n: 'proton', q: 1, m: MP, mt: '1,673·10⁻²⁷ kg' }, { n: 'alfadeeltje', q: 2, m: MA, mt: '6,645·10⁻²⁷ kg' }];
const SUPX = n => String(n).split('').map(c => ({ '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' })[c]).join('');
/* elektron door een condensator (afbuiging) */
function svgAfbuig(L, d) {
  return `<svg viewBox="0 0 440 190" width="440"><rect x="120" y="30" width="200" height="14" fill="#e8590c"/><text x="110" y="42" font-size="14" text-anchor="end">+</text><rect x="120" y="140" width="200" height="14" fill="#adb5bd"/><text x="110" y="152" font-size="14" text-anchor="end">−</text>`
    + `<path d="M20,92 L120,92 Q260,92 320,62 L410,22" fill="none" stroke="#1c7ed6" stroke-width="2.5"/><line x1="320" y1="92" x2="420" y2="92" stroke="#adb5bd" stroke-dasharray="5 4"/><circle cx="20" cy="92" r="6" fill="#1c7ed6"/><text x="20" y="80" font-size="13" text-anchor="middle">e⁻</text>`
    + `<line x1="120" y1="175" x2="320" y2="175" stroke="#333"/><line x1="120" y1="169" x2="120" y2="181" stroke="#333"/><line x1="320" y1="169" x2="320" y2="181" stroke="#333"/><text x="220" y="171" font-size="13" text-anchor="middle">${L}</text><text x="336" y="100" font-size="13">${d}</text></svg>`;
}
/* lineaire versneller */
function svgLinac(n) {
  let g = '', x = 20, w = 22;
  for (let i = 0; i < n; i++) { g += `<rect x="${x}" y="40" width="${w}" height="26" rx="10" fill="${i % 2 ? '#dee2e6' : '#ffe8cc'}" stroke="#868e96"/><text x="${x + w / 2}" y="58" font-size="13" text-anchor="middle">${i % 2 ? '−' : '+'}</text><text x="${x + w / 2}" y="84" font-size="11" text-anchor="middle">${i + 1}</text>`; x += w + 12; w *= 1.22 }
  return `<svg viewBox="0 0 ${x + 20} 100" width="${Math.min(520, x + 20)}"><line x1="0" y1="53" x2="${x + 20}" y2="53" stroke="#1c7ed6" stroke-dasharray="4 3"/>${g}<text x="6" y="30" font-size="12">p⁺ →</text></svg>`;
}
window.OEFENSETS['v5h9-4'] = {
  titel: '§9.4 Energie en versnellen',
  boek: 'Polaris vwo 5, §9.4 (blz. 122–123)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Elektronvolt, ΔE<sub>k</sub> = <i>qU</i>, röntgenbuis en lineaire versneller.',
    items: [
    { id: 't01', v: 'Een lading versnelt in een elektrisch veld. Welke formule geeft het verband tussen de kinetische en de elektrische energie?', o: ['ΔE<sub>k</sub> = −ΔE<sub>el</sub>', 'ΔE<sub>k</sub> = ΔE<sub>el</sub>', 'E<sub>k</sub> = E<sub>el</sub>·<i>q</i>', 'ΔE<sub>k</sub> = 0'], a: 0, uitleg: 'De toename van E<sub>k</sub> is gelijk aan de afname van E<sub>el</sub>.' },
    { id: 't02', v: 'Wat betekent het minteken in ΔE<sub>k</sub> = −ΔE<sub>el</sub>?', o: ['Dat het om een afname van de elektrische energie gaat', 'Dat de lading van het versnelde deeltje negatief is', 'Dat het om een afname van de kinetische energie gaat', 'Dat de spanning negatief is'], a: 0, uitleg: 'E<sub>el</sub> neemt af terwijl E<sub>k</sub> toeneemt. Bij het rekenen gaat het om de grootte: ΔE<sub>k</sub> = <i>qU</i>.' },
    { id: 't03', v: 'Met welke formule bereken je de toename van de kinetische energie van een lading die een spanning <i>U</i> doorloopt?', o: ['ΔE<sub>k</sub> = <i>qU</i>', 'ΔE<sub>k</sub> = ½<i>qU</i>²', 'ΔE<sub>k</sub> = <i>q</i>/<i>U</i>', 'ΔE<sub>k</sub> = <i>qE</i>'], a: 0, uitleg: 'ΔE<sub>k</sub> = <i>qU</i>.' },
    { id: 't04', v: 'Wat is een elektronvolt (eV)?', o: ['De kinetische energie die een elektron krijgt als het een spanning van 1 V doorloopt', 'De elektrische spanning die één elektron opwekt op een afstand van één meter', 'De lading van één elektron als het een spanning van precies 1 V doorloopt', 'Eén volt per elektron'], a: 0, fb: [null, 'eV is een energie-eenheid, geen spanning.', 'Dat is <i>e</i> in coulomb.', 'eV is een energie-eenheid.'], uitleg: '1 eV = 1 <i>e</i> × 1 V: een eenheid van energie.' },
    { id: 't05', v: 'Hoeveel joule is 1 eV?', o: ['1,602·10⁻¹⁹ J', '1 J', '9,11·10⁻³¹ J', '6,022·10²³ J'], a: 0, uitleg: '1 eV = 1,602·10⁻¹⁹ C × 1 V = 1,602·10⁻¹⁹ J.' },
    { id: 't06', v: 'Een elektron wordt versneld door een spanning van 100 V. Hoeveel kinetische energie krijgt het?', o: ['100 eV', '1 eV', '100 J', '1,602·10⁻¹⁹ eV'], a: 0, uitleg: 'Lading 1 <i>e</i> × 100 V = 100 eV.' },
    { id: 't07', v: 'Een alfadeeltje (lading 2<i>e</i>) doorloopt een spanning van 100 V. Hoeveel energie krijgt het?', o: ['200 eV', '100 eV', '50 eV', '400 eV'], a: 0, uitleg: '2 <i>e</i> × 100 V = 200 eV.' },
    { id: 't08', v: 'Waar komen de elektronen in een röntgenbuis vrij?', o: ['Bij de kathode', 'Bij de anode', 'In het lood', 'In de glazen wand'], a: 0, uitleg: 'Elektronen komen vrij bij de (verhitte) kathode en worden versneld naar de anode.' },
    { id: 't09', v: 'Wat gebeurt er met de kinetische energie van de elektronen als ze in de anode van een röntgenbuis afremmen?', o: ['Die wordt (deels) omgezet in stralingsenergie: röntgenstraling', 'Die wordt weer omgezet in elektrische energie van de anode', 'Die verdwijnt', 'Die wordt omgezet in chemische energie van het anodemetaal'], a: 0, uitleg: 'E<sub>k</sub> → röntgenstraling (en vooral warmte).' },
    { id: 't10', v: 'Waaruit bestaat een lineaire deeltjesversneller?', o: ['Uit een serie holle, cilindervormige metalen buisjes achter elkaar', 'Uit twee grote condensatorplaten met een zeer hoge gelijkspanning', 'Uit een ringvormige buis met magneten die het deeltje rondsturen', 'Uit één lange metalen staaf'], a: 0, uitleg: 'Holle metalen buisjes achter elkaar, aangesloten op een wisselspanning.' },
    { id: 't11', v: 'Waar wordt een geladen deeltje in een lineaire versneller versneld?', o: ['In de ruimte tussen de buisjes', 'In de buisjes', 'Alleen in het eerste buisje', 'Aan het eind van de versneller'], a: 0, uitleg: 'Tussen de buisjes staat een spanning: daar is een elektrisch veld.' },
    { id: 't12', v: 'Waarom is er in een buisje van een lineaire versneller geen elektrisch veld?', o: ['Een metalen ruimte schermt het veld af (kooi van Faraday)', 'De buisjes zijn ongeladen, want ze zijn niet aangesloten', 'Er staat geen spanning op de buisjes', 'Het deeltje beweegt te snel om er nog een veld te merken'], a: 0, uitleg: 'Binnen een metalen ruimte is geen elektrisch veld: kooi van Faraday. De snelheid is daar constant.' },
    { id: 't13', v: 'Waarom is elk volgend buisje van een lineaire versneller langer?', o: ['Het deeltje is sneller en moet even lang in elk buisje blijven', 'Er moet in elk volgend buisje meer lading worden opgeslagen', 'Het veld in de buisjes wordt zwakker en moet langer werken', 'Om de spanning te verhogen'], a: 0, uitleg: 'De wisselspanning heeft een vaste frequentie: bij grotere snelheid is een langer buisje nodig voor dezelfde tijd.' },
    { id: 't14', v: 'Met wat voor spanning zijn de buisjes van een lineaire versneller verbonden?', o: ['Een wisselspanning met een vaste frequentie', 'Een gelijkspanning van enkele honderden volt', 'Een spanning die per buisje steeds hoger is', 'Geen spanning'], a: 0, uitleg: 'Een wisselspanning: de buisjes wisselen steeds van polariteit.' },
    { id: 't15', v: 'Hoeveel eV is 1 MeV?', o: ['10⁶ eV', '10³ eV', '10⁹ eV', '1,602·10⁻¹³ eV'], a: 0, fb: [null, 'Dat is keV.', 'Dat is GeV.', 'Dat is 1 MeV in joule, niet in eV.'], uitleg: 'mega = 10⁶. 1 MeV = 1,602·10⁻¹³ J.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Rekenen met eV en J, ΔE<sub>k</sub> = <i>qU</i> en ½<i>mv</i>².',
    templates: [
    { id: 'b-eVJ', titel: 'eV ↔ J', gen(H) {
        const r = H.kies(['eV>J', 'keV>J', 'MeV>J', 'J>MeV', 'J>keV']);
        if (r === 'J>MeV' || r === 'J>keV') { const x = H.n(1.0, 9.9, 3), ex = r === 'J>MeV' ? -13 : -16; const J = x.v * 10 ** ex;
          return { tekst: `Reken ${x.t}·10${SUPX(ex)} J om in ${r.slice(2)}.`, antw: J, dim: 'E', sig: 3, eenheid: r.slice(2),
            uitleg: H.uitw([`<i>E</i> = ${x.t}·10${SUPX(ex)} J`, '1 eV = 1,602·10⁻¹⁹ J'], `<i>E</i> in ${r.slice(2)}`, [`${H.f(J, 3)} / 1,602·10⁻¹⁹ = ${H.f(J / E0, 3)} eV`, `= ${H.f(J / E0 / (r === 'J>MeV' ? 1e6 : 1e3), 3)} ${r.slice(2)}`]) }; }
        const p = r.split('>')[0], f = ({ eV: 1, keV: 1e3, MeV: 1e6 })[p]; const x = H.n(1.0, 99, 3), J = x.v * f * E0;
        return { tekst: `Reken ${x.t} ${p} om in joule.`, antw: J, dim: 'E', sig: 3, eenheid: 'J',
          uitleg: H.uitw([`<i>E</i> = ${x.t} ${p} = ${H.f(x.v * f, 3)} eV`, '1 eV = 1,602·10⁻¹⁹ J'], '<i>E</i> in J', [`<i>E</i> = ${H.f(x.v * f, 3)} × 1,602·10⁻¹⁹ = ${H.f(J, 3)} J`]) }; } },
    { id: 'b-qU', titel: 'ΔE<sub>k</sub> = <i>qU</i>', gen(H) {
        const d = H.kies(DEELTJES), U = H.n(1.0, 9.9, 3), p = H.kies(['kV', 'V']); const Uv = U.v * (p === 'kV' ? 1e3 : 1), Ek = d.q * E0 * Uv, inJ = H.kies([true, false]);
        return { tekst: `Een ${d.n} (lading ${d.q === 1 ? '' : '2'}<i>e</i>) wordt vanuit stilstand versneld door een spanning van ${U.t} ${p}.<br>Bereken de kinetische energie die het krijgt${inJ ? ' in joule' : ' in elektronvolt'}.`, antw: Ek, dim: 'E', sig: 3, eenheid: inJ ? 'J' : (Uv * d.q >= 1000 ? 'keV' : 'eV'),
          uitleg: H.uitw([`<i>q</i> = ${d.q === 1 ? '' : '2'}<i>e</i>`, `<i>U</i> = ${H.f(Uv, 3)} V`], 'ΔE<sub>k</sub>', [`ΔE<sub>k</sub> = <i>qU</i> = ${d.q} × ${H.f(Uv, 3)} = ${H.f(d.q * Uv, 3)} eV`, `= ${H.f(d.q * Uv, 3)} × 1,602·10⁻¹⁹ = ${H.f(Ek, 3)} J`]) }; } },
    { id: 'b-U', titel: 'Spanning uit de energie', gen(H) {
        const d = H.kies(DEELTJES), E = H.n(10, 900, 2), p = H.kies(['keV', 'eV']); const Ev = E.v * (p === 'keV' ? 1e3 : 1), U = Ev / d.q, sig = 2;
        return { tekst: `Een ${d.n} (lading ${d.q === 1 ? '' : '2'}<i>e</i>) heeft na versnellen vanuit stilstand een kinetische energie van ${E.t} ${p}.<br>Bereken de spanning waardoor het is versneld.`, antw: U, dim: 'U', sig, eenheid: U >= 1000 ? 'kV' : 'V',
          uitleg: H.uitw([`E<sub>k</sub> = ${H.f(Ev, 2)} eV`, `<i>q</i> = ${d.q} <i>e</i>`], '<i>U</i>', [`<i>U</i> = E<sub>k</sub>/<i>q</i> = ${H.f(Ev, 2)} eV / ${d.q} <i>e</i> = ${H.f(U, 3)} V`]) }; } },
    { id: 'b-v', titel: 'Snelheid uit E<sub>k</sub>', gen(H) {
        const d = H.kies(DEELTJES.slice(0, 2)), E = H.n(d.n === 'elektron' ? 0.10 : 10, d.n === 'elektron' ? 5.0 : 900, 2), p = d.n === 'elektron' ? 'keV' : 'keV'; const J = E.v * 1e3 * E0, v = Math.sqrt(2 * J / d.m), sig = 2;
        return { tekst: `Een ${d.n} (<i>m</i> = ${d.mt}) heeft een kinetische energie van ${E.t} ${p}.<br>Bereken de snelheid van het ${d.n === 'elektron' ? 'elektron' : 'proton'}.`, antw: v, dim: 'v', sig, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`E<sub>k</sub> = ${E.t} keV = ${H.f(J, 3)} J`, `<i>m</i> = ${d.mt}`], '<i>v</i>', ['E<sub>k</sub> = ½<i>mv</i>² → <i>v</i> = √(2E<sub>k</sub>/<i>m</i>)', `<i>v</i> = √(2 × ${H.f(J, 3)} / ${H.f(d.m, 4)}) = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'b-Ek', titel: 'E<sub>k</sub> in eV uit de snelheid', gen(H) {
        const d = H.kies(DEELTJES.slice(0, 2)), v = H.n(1.0, 9.9, 2), ex = d.n === 'elektron' ? 6 : 5; const vv = v.v * 10 ** ex, J = 0.5 * d.m * vv * vv, sig = 2;
        return { tekst: `Een ${d.n} (<i>m</i> = ${d.mt}) heeft een snelheid van ${v.t}·10${SUPX(ex)} m s⁻¹.<br>Bereken de kinetische energie in elektronvolt.`, antw: J, dim: 'E', sig, eenheid: J / E0 >= 1000 ? 'keV' : 'eV',
          uitleg: H.uitw([`<i>v</i> = ${H.f(vv, 2)} m s⁻¹`, `<i>m</i> = ${d.mt}`], 'E<sub>k</sub> in eV', [`E<sub>k</sub> = ½<i>mv</i>² = ${H.f(J, 3)} J`, `= ${H.f(J, 3)} / 1,602·10⁻¹⁹ = ${H.f(J / E0, 3)} eV`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Versnellen met spanning, röntgenbuis en lineaire versneller.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een proton en een elektron worden vanuit stilstand door dezelfde spanning versneld (in tegengestelde richting).<br><b>Welk deeltje krijgt de meeste kinetische energie?</b>', o1: ['Even veel', 'Het elektron', 'Het proton'], a1: 0,
      o2: ['ΔE<sub>k</sub> = <i>qU</i>, en beide hebben een lading van (grootte) <i>e</i>', 'Het elektron is lichter, dus krijgt het meer energie', 'Het proton is zwaarder, dus meer energie', 'Het elektron krijgt de grootste snelheid, dus de meeste energie'], a2: 0,
      fb2: [null, 'De massa staat niet in ΔE<sub>k</sub> = <i>qU</i>.', 'De massa staat niet in ΔE<sub>k</sub> = <i>qU</i>.', 'Grotere snelheid bij kleinere massa kan dezelfde energie geven.'], uitleg: 'Zelfde |<i>q</i>|, zelfde <i>U</i> → zelfde energie. Het elektron wordt wel veel sneller.' },
    { id: 'u02', type: 'twee', v: 'Een alfadeeltje en een proton doorlopen vanuit stilstand dezelfde spanning.<br><b>Hoe verhoudt de kinetische energie van het alfadeeltje zich tot die van het proton?</b>', o1: ['2× zo groot', '4× zo groot', 'Even groot'], a1: 0,
      o2: ['Het alfadeeltje heeft lading 2<i>e</i>', 'Het alfadeeltje is 4× zo zwaar', 'Beide zijn positief geladen', 'Het alfadeeltje bestaat uit twee protonen en twee neutronen, dus 4×'], a2: 0,
      fb2: [null, 'De massa staat niet in ΔE<sub>k</sub> = <i>qU</i>.', 'Het gaat om de grootte van de lading.', 'Neutronen hebben geen lading.'], uitleg: 'ΔE<sub>k</sub> = <i>qU</i> met <i>q</i> = 2<i>e</i>.' },
    { id: 'u03', type: 'twee', v: 'In een elektronenkanon verdubbel je de spanning tussen kathode en anode.<br><b>Wat gebeurt er met de eindsnelheid van de elektronen?</b>', o1: ['√2× zo groot', '2× zo groot', '4× zo groot'], a1: 0,
      o2: ['E<sub>k</sub> = <i>qU</i> verdubbelt, en E<sub>k</sub> = ½<i>mv</i>², dus <i>v</i> ∝ √<i>U</i>', 'Spanning en snelheid zijn recht evenredig', 'De energie wordt 4× zo groot', 'De kracht verdubbelt, dus de snelheid ook'], a2: 0,
      fb2: [null, 'Kijk naar het kwadraat in ½<i>mv</i>².', 'E<sub>k</sub> = <i>qU</i> verdubbelt, niet verviervoudigt.', 'Ook de energie hangt alleen van <i>U</i> af, niet van de kracht alleen.'], uitleg: '2× E<sub>k</sub> → <i>v</i>² 2× → <i>v</i> √2× ≈ 1,41×.' },
    { id: 'u04', type: 'twee', v: 'Je verdubbelt de afstand tussen kathode en anode, bij dezelfde spanning.<br><b>Wat gebeurt er met de eindsnelheid van de elektronen?</b>', o1: ['Die blijft gelijk', 'Die halveert', 'Die verdubbelt'], a1: 0,
      o2: ['ΔE<sub>k</sub> = <i>qU</i> hangt niet van de afstand af', 'Een groter traject betekent meer versnelling', 'De veldsterkte halveert, dus de snelheid ook', 'Het elektron doet er langer over'], a2: 0,
      fb2: [null, 'De kracht wordt kleiner (<i>E</i> = <i>U</i>/<i>d</i>), maar werkt over een grotere afstand.', 'De kracht halveert, maar de afstand verdubbelt: <i>F</i>·<i>s</i> blijft gelijk.', 'Langer doen verandert de energie niet.'], uitleg: '<i>W</i> = <i>F</i>·<i>s</i> = <i>qE</i>·<i>d</i> = <i>qU</i>: onafhankelijk van <i>d</i>.' },
    { id: 'u05', type: 'twee', v: 'De buisjes van een lineaire versneller zijn aangesloten op een wisselspanning.<br><b>Waarom geen gelijkspanning?</b>', o1: ['Het deeltje moet bij elke spleet opnieuw versneld worden', 'Bij wisselspanning is het veld in de buisjes sterker'], a1: 0,
      o2: ['Als het deeltje in een buisje zit, moet de polariteit omdraaien zodat het volgende buisje weer aantrekt', 'Bij gelijkspanning gaat het deeltje zo snel dat het de buisjes mist en tegen de wand van de buis botst', 'Een wisselspanning geeft een sterker veld', 'In de buisjes moet het deeltje eerst even afremmen, zodat het bij de volgende spleet kan versnellen'], a2: 0,
      fb2: [null, 'Bij gelijkspanning zou het deeltje bij de volgende spleet juist worden afgeremd.', 'De amplitude bepaalt de sterkte, niet het wisselen.', 'In de buisjes is geen veld.'], uitleg: 'Met gelijkspanning zou elke tweede spleet het deeltje afremmen; door om te polen wordt het steeds versneld.' },
    { id: 'u06', type: 'twee', v: 'De frequentie van de wisselspanning van een lineaire versneller is constant.<br><b>Waarom worden de buisjes steeds langer?</b>', o1: ['Het deeltje moet steeds een halve periode in een buisje zitten', 'Het deeltje remt in elk buisje af en heeft daardoor meer tijd nodig'], a1: 0,
      o2: ['Na elke spleet is het deeltje sneller, dus legt het in dezelfde tijd een grotere afstand af', 'In een langer buisje werkt de elektrische kracht langer, dus krijgt het deeltje meer energie', 'Het veld in de buisjes wordt steeds zwakker, dus duurt het versnellen in elk buisje langer', 'Er moet meer ruimte zijn voor de lading'], a2: 0,
      fb2: [null, 'In de buisjes is er geen versnelling.', 'In de buisjes is geen veld.', 'Het gaat om de tijd die het deeltje erin zit.'], uitleg: '<i>L</i> = <i>v</i>·½<i>T</i>: grotere <i>v</i> → langer buisje.' },
    { id: 'u07', v: 'Een proton bevindt zich in een buisje van een lineaire versneller. Wat gebeurt er met zijn snelheid?', o: ['Die blijft constant', 'Die neemt toe door het veld', 'Die neemt af', 'Die wordt nul'], a: 0, fb: [null, 'In het buisje is geen veld: geen kracht.', 'In het buisje is geen veld: geen kracht.', 'Het proton vliegt gewoon door.'], uitleg: 'Kooi van Faraday: geen veld, geen kracht → constante snelheid.' },
    { id: 'u08', type: 'twee', v: 'Je verhoogt de versnelspanning van een röntgenbuis.<br><b>Wat verandert er aan de röntgenstraling?</b>', o1: ['De fotonen krijgen meer energie (hardere straling)', 'Er komen meer fotonen met dezelfde energie'], a1: 0,
      o2: ['Elk elektron krijgt meer kinetische energie die het kan omzetten in een foton', 'De kathode zendt meer elektronen uit, dus ontstaan er meer fotonen per seconde', 'De anode wordt heter en een hetere anode zendt fotonen met meer energie uit', 'De stroom wordt kleiner'], a2: 0,
      fb2: [null, 'Het aantal elektronen hangt af van de gloeispanning.', 'Dat is een bijeffect, niet de verandering van de straling.', 'Dat bepaalt de energie per foton niet.'], uitleg: 'ΔE<sub>k</sub> = <i>eU</i> groter → fotonen met meer energie, kleinere golflengte.' },
    { id: 'u09', type: 'twee', v: 'Je verhoogt de gloeispanning van de kathode van een röntgenbuis (de versnelspanning blijft gelijk).<br><b>Wat verandert er aan de röntgenstraling?</b>', o1: ['Er komen meer fotonen; de energie per foton blijft gelijk', 'De fotonen krijgen meer energie; het aantal blijft gelijk'], a1: 0,
      o2: ['De kathode wordt heter en zendt meer elektronen uit; elk elektron doorloopt nog steeds dezelfde spanning', 'Een hogere gloeispanning versnelt de elektronen meer, zodat ze met een hogere snelheid op de anode botsen', 'De anode wordt heter', 'De golflengte van de straling wordt kleiner, want de elektronen vertrekken met meer energie uit de draad'], a2: 0,
      fb2: [null, 'De gloeispanning zorgt alleen voor het vrijmaken, niet voor het versnellen.', 'Dat verklaart het niet.', 'De golflengte hangt van de versnelspanning af.'], uitleg: 'Meer elektronen per seconde → intensere straling, zelfde fotonenergie.' },
    { id: 'u10', type: 'twee', v: 'Een alfadeeltje en een proton komen met dezelfde snelheid in hetzelfde homogene veld, in de richting van de veldlijnen.<br><b>Welk deeltje krijgt de grootste versnelling?</b>', o1: ['Het proton', 'Het alfadeeltje', 'Even groot'], a1: 0,
      o2: ['<i>a</i> = <i>qE</i>/<i>m</i>: het alfadeeltje heeft 2× de lading maar 4× de massa', 'Het alfadeeltje heeft de grootste lading, dus de grootste versnelling', 'Zelfde veld, zelfde versnelling', 'Het proton is positief'], a2: 0,
      fb2: [null, 'Het ondervindt wel de grootste kracht, maar is ook veel zwaarder.', 'De versnelling hangt ook van de massa af.', 'Beide zijn positief.'], uitleg: 'Alfa: 2<i>e</i>/4<i>m</i><sub>p</sub> = ½ × <i>e</i>/<i>m</i><sub>p</sub>. Het proton versnelt twee keer zo sterk.' },
    { id: 'u11', type: 'twee', v: 'J.J. Thomson verhoogde de spanning tussen kathode en anode van zijn kathodestraalbuis, terwijl de spanning over de condensatorplaten gelijk bleef.<br><b>Wat gebeurde er met de afbuiging van de straal tussen de platen?</b>', o1: ['Die werd kleiner', 'Die werd groter', 'Die bleef gelijk'], a1: 0,
      o2: ['De elektronen gaan sneller en zijn korter tussen de platen, zodat ze minder lang zijwaarts versnellen', 'De spanning over de platen blijft gelijk, maar de kracht op snellere elektronen wordt kleiner', 'De elektronen worden zwaarder', 'Snellere elektronen verliezen onderweg een deel van hun lading, zodat er minder kracht op werkt'], a2: 0,
      fb2: [null, 'De kracht <i>eE</i> blijft gelijk.', 'Bij deze snelheden verandert de massa niet merkbaar.', 'De lading is altijd <i>e</i>.'], uitleg: 'Zelfde zijwaartse kracht, kortere tijd → kleinere zijwaartse snelheid → minder afbuiging.' },
    { id: 'u12', v: 'Thomson draaide de spanning over de condensatorplaten om. Wat zag hij?', o: ['De straal boog de andere kant op', 'De straal boog niet meer af', 'De straal boog even sterk dezelfde kant op', 'De straal verdween'], a: 0, fb: [null, 'Er is nog steeds een veld.', 'Het veld is omgedraaid, dus ook de kracht.', 'De elektronen gaan nog steeds door de buis.'], uitleg: 'Omgekeerd veld → omgekeerde kracht → afbuiging naar de andere kant.' },
    { id: 'u13', type: 'twee', v: 'Een elektron komt horizontaal tussen twee horizontale condensatorplaten binnen.<br><b>Verandert de horizontale snelheid van het elektron tussen de platen?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De elektrische kracht staat loodrecht op de platen, dus verticaal', 'De elektrische kracht werkt in de bewegingsrichting van het elektron', 'Tussen de platen is geen veld, alleen aan de randen van de platen', 'Het elektron remt af door de lucht'], a2: 0,
      fb2: [null, 'Het veld staat loodrecht op de platen.', 'Er is wel een veld: daardoor buigt het af.', 'In de buis is vacuüm.'], uitleg: 'Alleen de verticale snelheid verandert; de horizontale blijft gelijk (zoals bij een horizontale worp).' },
    { id: 'u14', type: 'twee', v: 'Het elektron verlaat de condensator onder een hoek.<br><b>Is zijn snelheid groter dan bij binnenkomst?</b>', o1: ['Ja', 'Nee, de snelheid is gelijk gebleven'], a1: 0,
      o2: ['Er is een verticale snelheid bijgekomen; de horizontale is gelijk, dus de totale snelheid is groter', 'Alleen de richting is veranderd: een kracht tussen de platen kan een elektron niet sneller maken', 'Het elektron is door de platen afgeremd: een deel van de horizontale snelheid is verticaal geworden', 'Een hoek verandert de snelheid niet'], a2: 0,
      fb2: [null, 'De elektrische kracht verricht arbeid: E<sub>k</sub> neemt toe.', 'Er werkt geen kracht tegen de beweging in.', 'Kijk naar de componenten van de snelheid.'], uitleg: '<i>v</i> = √(<i>v</i><sub>x</sub>² + <i>v</i><sub>y</sub>²) &gt; <i>v</i><sub>x</sub>.' },
    { id: 'u15', type: 'twee', v: 'Elektronen worden gebruikt om oppervlakkige tumoren te bestralen. In het lichaam worden ze afgeremd.<br><b>Wanneer staan ze de meeste energie af?</b>', o1: ['Als hun snelheid hoog is', 'Als hun snelheid laag is'], a1: 0,
      o2: ['Bij hoge snelheid hebben ze veel kinetische energie om af te geven', 'Langzame elektronen zijn langer in het weefsel en botsen daar harder', 'Snelle elektronen hebben meer lading en ioniseren daardoor sterker', 'Bij lage snelheid is de massa groter'], a2: 0,
      fb2: [null, 'Langzame elektronen hebben weinig energie over.', 'De lading is altijd <i>e</i>.', 'Bij deze snelheden verandert de massa niet merkbaar.'], uitleg: 'E<sub>k</sub> = ½<i>mv</i>²: de meeste energie zit in de snelle elektronen, aan het begin van hun pad. Ze komen daardoor niet diep.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Lineaire versneller, röntgenbuis, afbuigen en afremmen.',
    templates: [
    { id: 'g-linac', titel: 'Snelheid in een buisje (voorbeeld 5)', steun: ['b-qU', 'b-v'], gen(H) {
        const n = H.int(3, 12), U = H.n(2.0, 20, 2); const Ek = (n - 1) * U.v * 1e3 * E0, v = Math.sqrt(2 * Ek / MP), sig = 2;
        return { tekst: `Een proton komt met een verwaarloosbare snelheid het eerste buisje van een lineaire deeltjesversneller binnen. De wisselspanning tussen de buisjes is ${U.t} kV (<i>m</i><sub>p</sub> = 1,673·10⁻²⁷ kg).<br>Bereken de snelheid van het proton in het ${n}e buisje.`, fig: svgLinac(Math.min(n, 9)), antw: v, dim: 'v', sig, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`<i>U</i> = ${U.t} kV, <i>q</i> = <i>e</i>`, '<i>m</i><sub>p</sub> = 1,673·10⁻²⁷ kg'], '<i>v</i>', [`Tot het ${n}e buisje is het proton ${n - 1}× versneld.`, `ΔE<sub>k</sub> = ${n - 1} × ${U.t} keV = ${H.f((n - 1) * U.v, 3)} keV = ${H.f(Ek, 3)} J`, `<i>v</i> = √(2E<sub>k</sub>/<i>m</i>) = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-linac-U', titel: 'Spanning uit de snelheid in een buisje', steun: ['b-Ek', 'b-U'], gen(H) {
        const n = H.int(5, 15), v = H.n(2.0, 6.0, 2); const Ek = 0.5 * MP * (v.v * 1e6) ** 2, U = Ek / E0 / (n - 1), sig = 2;
        return { tekst: `In het ${n}e buisje van een lineaire versneller heeft een proton een snelheid van ${v.t}·10⁶ m s⁻¹. De beginsnelheid in het eerste buisje is te verwaarlozen (<i>m</i><sub>p</sub> = 1,673·10⁻²⁷ kg).<br>Bereken de spanning tussen de buisjes.`, antw: U, dim: 'U', sig, eenheid: 'kV',
          uitleg: H.uitw([`<i>v</i> = ${H.f(v.v * 1e6, 2)} m s⁻¹`, `${n - 1} versnellingen`], '<i>U</i>', [`E<sub>k</sub> = ½<i>mv</i>² = ${H.f(Ek, 3)} J = ${H.f(Ek / E0, 3)} eV`, `Per spleet: ${H.f(Ek / E0, 3)} / ${n - 1} = ${H.f(U, 3)} eV → <i>U</i> = ${H.f(U, 3)} V`]) }; } },
    { id: 'g-linac-L', titel: 'Lengte van een buisje', steun: ['b-v'], gen(H) {
        const n = H.int(4, 15), U = H.n(20, 90, 2), f = H.kies([50, 100, 200, 352]); const v = Math.sqrt(2 * (n - 1) * U.v * 1e3 * E0 / MP), L = v / (2 * f * 1e6), sig = 2;
        return { tekst: `In een lineaire versneller worden protonen (<i>m</i><sub>p</sub> = 1,673·10⁻²⁷ kg) versneld met een wisselspanning van ${U.t} kV en een frequentie van ${f} MHz. De beginsnelheid in het eerste buisje is te verwaarlozen. Een proton zit steeds een halve periode in een buisje.<br>Bereken de lengte van het ${n}e buisje.`, antw: L, dim: 'L', sig, eenheid: 'cm',
          uitleg: H.uitw([`<i>U</i> = ${U.t} kV, <i>f</i> = ${f}·10⁶ Hz`, `${n - 1} versnellingen tot buisje ${n}`], '<i>L</i>', [`E<sub>k</sub> = ${n - 1} × ${U.t} keV = ${H.f((n - 1) * U.v * 1e3 * E0, 3)} J`, `<i>v</i> = √(2E<sub>k</sub>/<i>m</i>) = ${H.f(v, 3)} m s⁻¹`, `<i>t</i> = ½<i>T</i> = 1/(2<i>f</i>) = ${H.f(1 / (2 * f * 1e6), 3)} s`, `<i>L</i> = <i>v</i>·<i>t</i> = ${H.f(L, 3)} m`]) }; } },
    { id: 'g-rontgen-v', titel: 'Röntgenbuis: snelheid bij de anode', steun: ['b-qU', 'b-v'], gen(H) {
        const U = H.n(2.0, 9.0, 2); const v = Math.sqrt(2 * E0 * U.v * 1e3 / ME), sig = 2;
        return { tekst: `Een röntgenbuis heeft een versnelspanning van ${U.t} kV. De elektronen verlaten de kathode met een verwaarloosbare snelheid (<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg).<br>Bereken de snelheid van de elektronen als ze de anode raken.`, antw: v, dim: 'v', sig, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`<i>U</i> = ${H.f(U.v * 1e3, 2)} V`, '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg'], '<i>v</i>', [`E<sub>k</sub> = <i>eU</i> = 1,602·10⁻¹⁹ × ${H.f(U.v * 1e3, 2)} = ${H.f(E0 * U.v * 1e3, 3)} J`, `<i>v</i> = √(2E<sub>k</sub>/<i>m</i>) = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-rontgen-U', titel: 'Röntgenbuis: spanning uit de snelheid', steun: ['b-Ek', 'b-U'], gen(H) {
        const v = H.n(2.0, 7.0, 2); const U = 0.5 * ME * (v.v * 1e7) ** 2 / E0, sig = 2;
        return { tekst: `In een röntgenbuis bereiken de elektronen de anode met een snelheid van ${v.t}·10⁷ m s⁻¹. Hun beginsnelheid is te verwaarlozen (<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg).<br>Bereken de spanning tussen anode en kathode.`, antw: U, dim: 'U', sig, eenheid: 'kV',
          uitleg: H.uitw([`<i>v</i> = ${H.f(v.v * 1e7, 2)} m s⁻¹`], '<i>U</i>', [`E<sub>k</sub> = ½<i>mv</i>² = ${H.f(0.5 * ME * (v.v * 1e7) ** 2, 3)} J`, `<i>U</i> = E<sub>k</sub>/<i>e</i> = ${H.f(U, 3)} V`]) }; } },
    { id: 'g-foton', titel: 'Röntgenfoton: golflengte', steun: ['b-qU'], gen(H) {
        const U = H.n(10, 120, 2); const E = E0 * U.v * 1e3, lam = 6.626e-34 * 2.998e8 / E, sig = 2;
        return { tekst: `Een röntgenbuis heeft een versnelspanning van ${U.t} kV. Een elektron dat op de anode botst, zet al zijn kinetische energie om in één röntgenfoton. Voor de fotonenergie geldt <i>E</i> = <i>hc</i>/λ (<i>h</i> = 6,626·10⁻³⁴ J s, <i>c</i> = 2,998·10⁸ m s⁻¹).<br>Bereken de golflengte van dit foton.`, antw: lam, dim: 'L', sig, eenheid: 'pm',
          uitleg: H.uitw([`<i>U</i> = ${H.f(U.v * 1e3, 2)} V`], 'λ', [`<i>E</i> = <i>eU</i> = ${H.f(E, 3)} J`, `λ = <i>hc</i>/<i>E</i> = 6,626·10⁻³⁴ × 2,998·10⁸ / ${H.f(E, 3)} = ${H.f(lam, 3)} m`]) }; } },
    { id: 'g-afbuig', titel: 'Afbuiging tussen condensatorplaten', steun: ['b-v'], gen(H) {
        const v0 = H.n(1.5, 4.0, 2), L = H.n(4.0, 8.0, 2), d = H.n(1.5, 3.0, 2), U = H.n(50, 300, 2);
        const t = L.v / 100 / (v0.v * 1e7), a = E0 * U.v / (d.v / 100) / ME, vy = a * t, hoek = Math.atan(vy / (v0.v * 1e7)) * 180 / Math.PI, y = 0.5 * a * t * t, sig = 2;
        if (y > d.v / 100 / 2) return this.gen(H);
        return { tekst: `Een elektron komt met een snelheid van ${v0.t}·10⁷ m s⁻¹ horizontaal midden tussen twee condensatorplaten binnen. De platen zijn ${L.t} cm lang en staan ${d.t} cm uit elkaar; de spanning is ${U.t} V (<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg).<br>Bereken de hoek waaronder het elektron de condensator verlaat.`, fig: svgAfbuig(`${L.t} cm`, `${d.t} cm`), antw: hoek, dim: 'hoek', sig, eenheid: '°',
          uitleg: H.uitw([`<i>v</i><sub>x</sub> = ${H.f(v0.v * 1e7, 2)} m s⁻¹, <i>L</i> = ${H.f(L.v / 100, 2)} m`, `<i>U</i> = ${U.t} V, <i>d</i> = ${H.f(d.v / 100, 2)} m`], 'hoek α', [`<i>t</i> = <i>L</i>/<i>v</i><sub>x</sub> = ${H.f(t, 3)} s`, `<i>E</i> = <i>U</i>/<i>d</i> = ${H.f(U.v / (d.v / 100), 3)} V m⁻¹ → <i>a</i> = <i>eE</i>/<i>m</i> = ${H.f(a, 3)} m s⁻²`, `<i>v</i><sub>y</sub> = <i>at</i> = ${H.f(vy, 3)} m s⁻¹`, `tan α = <i>v</i><sub>y</sub>/<i>v</i><sub>x</sub> → α = ${H.f(hoek, 3)}°`]) }; } },
    { id: 'g-afrem', titel: 'Afremmen in een tegenveld', steun: ['b-Ek', 'b-qU'], gen(H) {
        const v0 = H.n(5.0, 9.9, 2), U = H.n(20, 150, 2); const Ek0 = 0.5 * ME * (v0.v * 1e6) ** 2, Ek1 = Ek0 - E0 * U.v; if (Ek1 <= 0.15 * Ek0) return this.gen(H);
        const v1 = Math.sqrt(2 * Ek1 / ME), sig = 2;
        return { tekst: `Elektronen worden met een snelheid van ${v0.t}·10⁶ m s⁻¹ door een gaatje in de kathode in het veld van een condensator geschoten, richting de anode. Het veld remt de elektronen af. De spanning over de platen is ${U.t} V (<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg).<br>Bereken de snelheid waarmee de elektronen de anode bereiken.`, antw: v1, dim: 'v', sig, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`<i>v</i><sub>0</sub> = ${H.f(v0.v * 1e6, 2)} m s⁻¹`, `<i>U</i> = ${U.t} V (afremmend)`], '<i>v</i><sub>e</sub>', [`E<sub>k,begin</sub> = ½<i>mv</i>² = ${H.f(Ek0, 3)} J`, `Afname: <i>eU</i> = ${H.f(E0 * U.v, 3)} J`, `E<sub>k,eind</sub> = ${H.f(Ek1, 3)} J → <i>v</i> = ${H.f(v1, 3)} m s⁻¹`]) }; } }
  ]}
  ]
};
})();
