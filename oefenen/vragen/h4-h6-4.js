/* Individueel oefenen – HAVO 4 · H6 Stoffen en materialen · §6.4 Functionele materialen (schoolexamen)
   Bron: Polaris natuurkunde havo 4, blz. 196–201 (opgaven 40–50). Opbouw: zie oefenen/HANDLEIDING.md.
   Keuze Sjoerd (17 dec 2026): §6.4 is los te oefenen, maar doet niet mee in Gemengd oefenen, de toets en Combineren.
   HAVO-niveau: materialen, composiet, treksterkte (F/A in Pa, staat in de havo-theorie), transparant aluminium, koolstof (diamant, grafiet,
   grafeen, buckyball), allotropen, atoombinding. Geen piëzo-elektrisch effect (vwo) en geen elasticiteitsmodulus (opg. 47c).
   Gebruikt window.H4H6 uit h4-h6-1.js (vragen uit v4-h6-5.js). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H6, W = K.W, fu = W.fu, sm = W.sigMin;
const TREK = 'De treksterkte is de grootste kracht per m² doorsnede die een materiaal kan hebben voordat het breekt: treksterkte = <i>F</i><sub>max</sub>/<i>A</i> (in Pa = N m⁻²).';

window.OEFENSETS['h4h6-4'] = {
  titel: '§6.4 Functionele materialen',
  boek: 'Polaris havo 4, §6.4 (blz. 196–197)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Materialen en legeringen, kunststof, composiet en treksterkte, transparant aluminium, diamant, grafiet, grafeen, buckyball en allotropen.',
    items: K.neem('v4h6-5', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't06', 't07', 't08', 't09', 't10', 't11', 't12', 't13', 't14', 't15', 't16']).concat([
    { id: 'h01', v: 'Wat is een composiet?', o: ['Een kunststof die versterkt is met lange vezels, zoals glasvezel of carbonvezel', 'Een metaal dat versterkt is met een ander metaal, zoals brons of roestvrij staal', 'Een stof die uit één soort atomen bestaat', 'Een kunststof die je kunt smelten en recyclen, zoals het plastic van flessen'], a: 0, fb: [null, 'Dat is een legering.', 'Dat is bijvoorbeeld diamant of grafiet.', 'Dat heeft niets met vezels te maken.'], uitleg: 'Een composiet is een met vezels versterkte kunststof, te vergelijken met gewapend beton (beton met ijzeren staven).' },
    { id: 'h02', v: 'Wat is de treksterkte van een materiaal?', o: ['De grootste kracht per m² doorsnede die het materiaal kan hebben voordat het breekt', 'De kracht die nodig is om 1 m van het materiaal precies 1 cm verder uit te rekken', 'De massa per m³', 'De hardheid van het materiaal, gemeten met een kras op een stuk glas'], a: 0, fb: [null, 'Het gaat om de kracht waarbij het breekt, per m² doorsnede.', 'Dat is de dichtheid.', 'Dat is de hardheid.'], uitleg: 'Treksterkte = <i>F</i><sub>max</sub>/<i>A</i>: de kracht die je maximaal op een doorsnede van 1 m² kunt uitoefenen.' },
    { id: 'h03', v: 'Wat is de eenheid van treksterkte?', o: ['N m⁻² = Pa', 'N', 'N m', 'kg m⁻³'], a: 0, uitleg: 'Kracht gedeeld door oppervlakte: N/m² = N m⁻² = Pa (pascal).' },
    { id: 'h04', v: 'Waarvoor worden composieten veel gebruikt?', o: ['In de vliegtuigbouw, ruimtevaart, racefietsen en drones', 'In spouwmuren, dubbel glas en thermosflessen, als isolatie', 'In stroomdraden, stekkers en stopcontacten', 'Als potloodstift'], a: 0, uitleg: 'Composieten zijn sterk en licht: vliegtuigen, ruimtevaart, scheepvaart, drones, formule 1-auto’s en racefietsen.' },
    { id: 'h05', v: 'Wat is een atoombinding (covalente binding)?', o: ['Een binding tussen twee atomen door een gemeenschappelijk elektronenpaar', 'Een binding tussen twee moleculen die elkaar met de vanderwaalskracht aantrekken', 'Een binding tussen een positief ion en een negatief ion in een rooster', 'Een binding tussen twee moleculen'], a: 0, uitleg: 'Twee buuratomen delen een elektronenpaar: dat is een atoombinding.' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'ρ = m/V met platen, laagjes en g cm⁻³; treksterkte = F/A.',
    templates: K.neem('v4h6-5', 'basis', ['b-om', 'b-deur', 'b-h', 'b-papier', 'b-volume', 'b-staal']).concat([
    { id: 'b-trek', titel: 'Grootste kracht uit de treksterkte', gen(H) {
        const ts = H.n(2.0, 9.0, 2), mac = H.kies([7, 8]), A = H.n(1.0, 20, 2), F = ts.v * 10 ** mac * A.v * 1e-6;
        return { tekst: `${TREK}<br>Een draad heeft een treksterkte van ${ts.t}·10${mac === 7 ? '⁷' : '⁸'} Pa en een doorsnede van ${A.t} mm².<br>Bereken de grootste kracht waarmee je aan de draad kunt trekken.`, antw: F, dim: 'F', sig: sm(ts, A), eenheid: F >= 1e4 ? 'kN' : 'N',
          valk: [[ts.v * 10 ** mac * A.v, 'Reken mm² om naar m² (1 mm² = 10⁻⁶ m²).'], [ts.v * 10 ** mac / (A.v * 1e-6), '<i>F</i> = treksterkte × <i>A</i>.']],
          uitleg: H.uitw([`treksterkte = ${ts.t}·10${mac === 7 ? '⁷' : '⁸'} Pa`, `<i>A</i> = ${A.t} mm² = ${H.f(A.v * 1e-6, A.s)} m²`], '<i>F</i><sub>max</sub>', [`treksterkte = <i>F</i><sub>max</sub>/<i>A</i> → <i>F</i><sub>max</sub> = treksterkte × <i>A</i>`, `<i>F</i><sub>max</sub> = ${H.f(ts.v * 10 ** mac, ts.s)} × ${H.f(A.v * 1e-6, A.s)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'b-treks', titel: 'Treksterkte uit een meting', gen(H) {
        const F = H.n(100, 900, 2), A = H.n(0.50, 5.0, 2), ts = F.v / (A.v * 1e-6);
        return { tekst: `${TREK}<br>Een staafje met een doorsnede van ${A.t} mm² breekt bij een trekkracht van ${F.t} N.<br>Bereken de treksterkte van het materiaal.`, antw: ts, dim: 'pr', sig: sm(F, A), eenheid: ts >= 1e9 ? 'GPa' : 'MPa',
          valk: [[F.v / A.v, 'Reken mm² om naar m².'], [F.v * A.v * 1e-6, 'Treksterkte = <i>F</i>/<i>A</i>: delen.']],
          uitleg: H.uitw([`<i>F</i><sub>max</sub> = ${F.t} N`, `<i>A</i> = ${A.t} mm² = ${H.f(A.v * 1e-6, A.s)} m²`], 'treksterkte', [`treksterkte = <i>F</i><sub>max</sub>/<i>A</i> = ${F.t} / ${H.f(A.v * 1e-6, A.s)} = ${H.f(ts, 3)} Pa`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Eigenschappen van materialen verklaren uit hun structuur.',
    items: K.neem('v4h6-5', 'uitleg', ['u01', 'u02', 'u03', 'u04', 'u05', 'u06', 'u07', 'u10']).concat([
    { id: 'h-diamant', type: 'twee', v: 'Diamant en grafiet bestaan allebei uit koolstofatomen.<br><b>Welke van de twee geleidt elektrische stroom?</b>', o1: ['Grafiet', 'Diamant', 'Allebei'], a1: 0,
      o2: ['Bij grafiet blijft per atoom één elektron ongebonden; bij diamant zitten alle vier in een binding', 'Grafiet is zachter dan diamant; in een zachte stof kunnen de atomen makkelijker gaan stromen', 'Diamant is doorzichtig; een stof die licht doorlaat, laat ook elektronen makkelijk door', 'Grafiet bevat metaalatomen'], a2: 0, uitleg: 'In diamant vormt elk atoom vier atoombindingen: geen vrije elektronen. In grafiet vormt elk atoom er drie: het vierde elektron is vrij en geleidt.' },
    { id: 'h-vezel', type: 'twee', v: 'Een polsstok is gemaakt van kunststof met carbonvezels.<br><b>Hoe moeten de vezels lopen?</b>', o1: ['In de lengterichting van de stok', 'Dwars op de lengterichting van de stok', 'Dat maakt niet uit'], a1: 0,
      o2: ['De stok wordt in de lengterichting belast: daar moeten de vezels de kracht opvangen', 'De stok wordt bij het buigen dikker: dwarse vezels houden de stok licht en dun', 'De stok wordt bij het buigen warm: de vezels voeren de warmte naar de uiteinden af', 'Vezels maken de stok doorzichtig'], a2: 0, uitleg: 'De vezels versterken het materiaal in de richting waarin ze lopen. Bij een polsstok is dat de lengterichting.' },
    { id: 'h-sterkte', v: 'Een carbonframe en een aluminium frame zijn even dik. Carbon heeft een veel grotere treksterkte. Wat betekent dat?', o: ['Het carbonframe kan een grotere kracht hebben voordat het breekt', 'Het carbonframe is zwaarder, want een sterker materiaal is altijd zwaarder', 'Het carbonframe geleidt beter', 'Het aluminium frame kan minder ver buigen en breekt daardoor nooit'], a: 0, uitleg: 'Treksterkte = <i>F</i><sub>max</sub>/<i>A</i>: bij dezelfde doorsnede kan carbon een grotere kracht hebben.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meer stappen: materialen vergelijken, treksterkte, laagjes grafeen, dichtheid van een ring of een nanolaagje.',
    templates: K.neem('v4h6-5', 'gevorderd', [['g-deur', { steun: ['b-deur'] }], ['g-nano', { steun: ['b-trek'] }], ['g-braeon', { steun: ['b-trek'] }], ['g-lagen', { steun: ['b-h'] }], ['g-film', { steun: ['b-volume'] }], ['g-ring', { steun: ['b-volume'] }]]).concat([
    { id: 'g-hoeveel', titel: 'Hoeveel keer sterker?', steun: ['b-treks'], gen(H) {
        const [a, ta] = H.kies([['aluminium', 310e6], ['staal', 500e6], ['koper', 220e6]]), [b, tb] = H.kies([['carbonvezel', 2390e6], ['een nanobuisje', 50e9], ['kevlar', 3600e6]]);
        const F = H.n(100, 900, 2), A = F.v / ta;
        return { tekst: `${TREK}<br>Een staaf ${a} (treksterkte ${H.f(ta, 2)} Pa) breekt bij ${F.t} N. Je maakt een staaf met dezelfde doorsnede van ${b} (treksterkte ${H.f(tb, 3)} Pa).<br>Bereken bij welke kracht de staaf van ${b} breekt. Bereken eerst de doorsnede.`, antw: F.v * tb / ta, dim: 'F', sig: 2, eenheid: F.v * tb / ta >= 1e4 ? 'kN' : 'N',
          valk: [[F.v * ta / tb, 'De sterkere stof breekt bij een grotere kracht.']],
          uitleg: H.uitw([`${a}: <i>F</i> = ${F.t} N, treksterkte = ${H.f(ta, 2)} Pa`, `${b}: treksterkte = ${H.f(tb, 3)} Pa`], '<i>F</i><sub>max</sub>', [`<i>A</i> = <i>F</i>/treksterkte = ${F.t} / ${H.f(ta, 2)} = ${H.f(A, 3)} m²`, `<i>F</i><sub>max</sub> = ${H.f(tb, 3)} × ${H.f(A, 3)} = ${H.f(F.v * tb / ta, 3)} N`]) }; } }
  ])}
  ]
};
W.schoon(window.OEFENSETS['h4h6-4']);
})();
