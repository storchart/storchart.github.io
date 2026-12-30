/* Individueel oefenen – HAVO 4 · H4 Trillingen en golven · §4.1 Trillingen
   Bron: Polaris natuurkunde havo 4, blz. 110–115 (opgaven 1–12). Opbouw: zie oefenen/HANDLEIDING.md.
   HAVO-niveau: geen u = A sin(2πt/T), geen radialen, geen fase. Passende vragen en sjablonen komen uit vwo 4 H4
   (v4-h4-*.js) via H4H4.neem; daarnaast eigen havo-vragen (oscillogram met tijdbasis, getij, hangmat).
   Dit bestand definieert ook window.H4H4 (neem, NAAM, patroon): laad het ná v4-h4-*.js en vóór de andere h4-h4-bestanden. */
window.OEFENSETS = window.OEFENSETS || {};
window.H4H4 = (function () {
  const W = window.V4H4;
  /* verwijzingen naar figuren en opgaven uit het vwo-boek weghalen (nummers wijken af) */
  const ZONDER = s => typeof s === 'string' ? s.replace(/\s*\([^()]*(figuur|opgave)[^()]*\)/g, '').replace(/\s*\(stand \d\)/g, '') : s;
  function schoonObj(o) {
    if (!o || typeof o !== 'object') return o;
    ['v', 'uitleg', 'tekst'].forEach(k => { if (typeof o[k] === 'string') o[k] = ZONDER(o[k]); });
    ['fb', 'fb1', 'fb2', 'o', 'o1', 'o2'].forEach(k => { if (Array.isArray(o[k])) o[k] = o[k].map(ZONDER); });
    if (Array.isArray(o.valk)) o.valk = o.valk.map(v => [v[0], ZONDER(v[1])]);
    return o;
  }
  /* neem(par, set, ['id', ['id', {overschrijf}]]): vraag of sjabloon uit een vwo-set overnemen (kopie) */
  function neem(par, set, lijst) {
    const s = window.OEFENSETS[par].sets.find(x => x.id === set), bron = s.items || s.templates;
    return lijst.map(e => {
      const [id, o] = Array.isArray(e) ? e : [e, {}]; const it = bron.find(x => x.id === id);
      if (!it) throw new Error('H4H4.neem: ' + par + ' ' + set + ' ' + id);
      const k = schoonObj(Object.assign({}, it, o));
      if (it.gen && !o.gen) { const g0 = it.gen; k.gen = function (H) { return schoonObj(g0.call(this, H)); }; }
      return k;
    });
  }
  const NAAM = n => n === 1 ? 'grondtoon' : n === 2 ? 'eerste boventoon' : n === 3 ? 'tweede boventoon' : 'derde boventoon';
  /* patroon van knopen en buiken als tekst: snaar/open = met n buiken, half = n-de toon met één open uiteinde */
  function patroon(type, n) {
    if (type === 'snaar') { let p = 'K'; for (let i = 0; i < n; i++) p += ' B K'; return p; }
    if (type === 'open') { let p = 'B'; for (let i = 0; i < n; i++) p += ' K B'; return p; }
    let p = 'B'; for (let i = 1; i < 2 * n; i++) p += i % 2 ? ' K' : ' B'; return p;   /* half: open (B) → dicht (K) */
  }
  /* aantal halve (snaar/open) of kwart (half) golflengtes in de lengte, als tekst */
  const deel = (type, n) => type === 'half' ? { k: 2 * n - 1, d: 4, t: (2 * n - 1) + ' × ¼λ' } : { k: n, d: 2, t: n === 1 ? '½λ' : n === 2 ? 'λ' : n + ' × ½λ' };
  return { W, neem, NAAM, patroon, deel, ZONDER };
})();

(function () {
const K = window.H4H4, W = K.W, V = W.V;

window.OEFENSETS['h4h4-1'] = {
  titel: '§4.1 Trillingen',
  boek: 'Polaris havo 4, §4.1 (blz. 110–111)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Trilling, evenwichtsstand, uitwijking, amplitude, trillingstijd, frequentie, (u,t)-diagram, ECG en oscillogram.',
    items: K.neem('v4h4-1', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't06', 't07', 't08', 't09', 't10', 't12', 't13', 't14', 't18']).concat([
    { id: 'h01', v: 'De tijdbasis van een oscilloscoop staat op 5 ms/div. Wat betekent dat?', o: ['Eén hokje (div) op het scherm stelt een tijdsduur van 5 ms voor', 'Eén trilling op het scherm heeft een trillingstijd van 5 ms', 'Het scherm laat 5 trillingen zien', 'Eén hokje (div) op het scherm stelt een spanning van 5 mV voor'], a: 0, fb: [null, 'De tijdbasis zegt alleen hoeveel tijd één hokje is; de trillingstijd moet je nog aflezen.', 'Het aantal trillingen op het scherm hangt af van de toon.', 'Dat is de verticale instelling (spanning per hokje).'], uitleg: '5 ms/div: één hokje horizontaal = 5 ms. Tel hoeveel hokjes één (of meer) trillingen beslaan.' },
    { id: 'h02', v: 'Wat staat er in een oscillogram op de verticale as?', o: ['De spanning die de microfoon afgeeft', 'De frequentie', 'De tijd', 'De golflengte'], a: 0, uitleg: 'Een oscillogram is een grafiek van de spanning (van de microfoon) tegen de tijd.' },
    { id: 'h03', v: 'Een toon wordt harder, maar niet hoger. Wat verandert er in het oscillogram?', o: ['De pieken worden hoger (grotere amplitude)', 'De pieken komen dichter bij elkaar (kleinere <i>T</i>)', 'De pieken komen verder uit elkaar te liggen (grotere <i>T</i>)', 'Er verandert niets'], a: 0, fb: [null, 'Dan wordt de toon hoger (grotere frequentie).', 'Dan wordt de toon lager.', 'De amplitude verandert wel.'], uitleg: 'Harder = grotere amplitude. Hoger = grotere frequentie (pieken dichter bij elkaar).' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Frequentie en trillingstijd omrekenen, aflezen uit een (u,t)-diagram of oscillogram, halve trilling.',
    templates: K.neem('v4h4-1', 'basis', ['b-f', 'b-T', 'b-aantal', 'b-afT', 'b-afA', 'b-half']).concat([
    { id: 'b-osc', titel: 'Frequentie uit een oscillogram met tijdbasis', gen(H) {
        const [Td, n] = H.kies([[2, 5], [2.5, 4], [4, 2.5], [5, 2], [1.25, 8]]), tb = H.kies([0.05, 0.1, 0.2, 0.5, 1, 2, 5]);
        const fig = W.ut({ A: 2.5, T: Td, tmax: 10, tstap: 0.2, telke: 5, ystap: 0.5, yelke: 2, ymax: 3.5, ylab: 'U (div)', xlab: 'tijd (div)' });
        const T = Td * tb / 1000, f = 1 / T;
        return { tekst: `Hiernaast zie je het oscillogram van een toon. De tijdbasis staat op ${String(tb).replace('.', ',')} ms/div.<br>Bepaal de frequentie van de toon. Lees af over meerdere trillingen.`, fig, antw: f, dim: 'f', sig: 2, eenheid: f >= 1000 ? 'kHz' : 'Hz', marge: 0.04,
          valk: [[1 / (Td * tb), 'Reken ms om naar s: 1 ms = 10⁻³ s.'], [1 / (T / Td), 'Eén trilling beslaat meer dan één hokje: tel de hokjes per trilling.']],
          uitleg: H.uitw([`tijdbasis ${String(tb).replace('.', ',')} ms/div`], '<i>f</i>', [`Aflezen: ${String(n).replace('.', ',')} trillingen in 10 div → 1 trilling = ${H.f(Td, 3)} div`, `<i>T</i> = ${H.f(Td, 3)} × ${String(tb).replace('.', ',')} ms = ${H.f(T * 1000, 3)} ms = ${H.f(T, 3)} s`, `<i>f</i> = 1/<i>T</i> = ${H.f(f, 3)} Hz`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Trillingen herkennen, oscillogrammen vergelijken, amplitude en frequentie, demping.',
    items: K.neem('v4h4-1', 'uitleg', ['u02', 'u03', 'u04', ['u06', { uitleg: 'Periodieke beweging heen en weer rond een evenwichtsstand → trilling.' }], 'u08', 'u09', 'u11']).concat([
    { id: 'h-ecg', type: 'twee', v: 'Bij een ECG is de positieve uitwijking veel groter dan de negatieve uitwijking.<br><b>Is het ECG het (<i>u</i>,<i>t</i>)-diagram van een trilling rond een evenwichtsstand?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Bij een trilling rond een evenwichtsstand zijn de uitwijkingen naar boven en naar beneden even groot', 'Bij een trilling moet het patroon zich herhalen, en bij een ECG is elke hartslag totaal verschillend', 'Een hart trekt alleen samen en kan niet trillen, dus er is ook geen patroon dat zich herhaalt'], a2: 0,
      fb2: [null, 'Het patroon herhaalt zich wel.', 'Het hart beweegt wel periodiek.'], uitleg: 'Een ECG meet de elektrische pulsjes, niet de uitwijking van de hartspier. Omdat boven en onder niet even groot zijn, is er geen evenwichtsstand.' },
    { id: 'h-hangmat', type: 'twee', v: 'Een baby ligt in een hangmat die heen en weer schommelt. Je telt hoe vaak de hangmat door de laagste stand gaat.<br><b>Hoe vaak gaat de hangmat in één trilling door de laagste stand?</b>', o1: ['2 keer', '1 keer', '4 keer'], a1: 0,
      o2: ['Eén keer op de heenweg en één keer op de terugweg', 'De laagste stand is het begin van de trilling', 'Een trilling heeft vier kwarten'], a2: 0,
      fb1: [null, 'Op de terugweg gaat de hangmat er nog een keer doorheen.', 'In een trilling komt de hangmat 2 keer in een uiterste stand en 2 keer in de laagste stand.'], uitleg: 'Evenwichtsstand → uiterste stand → terug door de evenwichtsstand → andere uiterste stand → evenwichtsstand: 2 keer door de laagste stand per trilling.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Hartslag uit een ECG, afgelegde weg van een stemvork, getij, hangmat, oscillogram met amplitude en schommelschip.',
    templates: K.neem('v4h4-1', 'gevorderd', ['g-ecg', 'g-stemvork', 'g-schip']).concat([
    { id: 'g-getijh', titel: 'Eb en vloed: amplitude en frequentie', steun: ['b-f'], gen(H) {
        const dh = H.n(2.0, 5.5, 2), thl = H.int(360, 385), wat = H.kies(['A', 'f']);
        const A = dh.v / 2, T = 2 * thl * 60, f = 1 / T;
        return { tekst: `In een getijdengebied is het hoogteverschil tussen hoogwater en laagwater ${dh.t} m. Van hoogwater tot laagwater duurt ${thl} minuten. Beschouw het rijzen en dalen van het water als een trilling.<br>Bereken ${wat === 'A' ? 'de amplitude' : 'de frequentie'} van deze trilling.`, antw: wat === 'A' ? A : f, dim: wat === 'A' ? 'L' : 'f', sig: wat === 'A' ? 2 : 3, eenheid: wat === 'A' ? 'm' : 'Hz',
          valk: wat === 'A' ? [[dh.v, 'Het hoogteverschil is 2 × de amplitude.']] : [[1 / (thl * 60), 'Van hoogwater naar laagwater is een halve trilling.'], [1 / (2 * thl), 'Reken de tijd om naar seconde.']],
          uitleg: H.uitw([`hoogteverschil ${dh.t} m`, `hoogwater → laagwater: ${thl} min`], wat === 'A' ? '<i>A</i>' : '<i>f</i>', wat === 'A' ? [`Het hoogteverschil is van de ene uiterste stand naar de andere: 2<i>A</i>`, `<i>A</i> = ${dh.t} / 2 = ${H.f(A, 3)} m`] : [`Hoog → laag is een halve trilling: ½<i>T</i> = ${thl} min`, `<i>T</i> = ${2 * thl} min = ${2 * thl} × 60 = ${H.f(T, 4)} s`, `<i>f</i> = 1/<i>T</i> = ${H.f(f, 3)} Hz`]) }; } },
    { id: 'g-hangmat', titel: 'Frequentie van een schommelende hangmat', steun: ['b-aantal'], gen(H) {
        const n = H.kies([30, 36, 40, 44, 48, 50]), t = H.kies([60, 90, 120]); const tr = n / 2, f = tr / t;
        return { tekst: `Een hangmat schommelt heen en weer. In ${t} s gaat de hangmat ${n} keer door de laagste stand.<br>Bereken de frequentie van de trilling.`, antw: f, dim: 'f', sig: 2, eenheid: 'Hz',
          valk: [[n / t, 'Per trilling gaat de hangmat 2 keer door de laagste stand.'], [t / tr, 'Dat is de trillingstijd.']],
          uitleg: H.uitw([`${n} keer door de laagste stand in ${t} s`], '<i>f</i>', ['Per trilling gaat de hangmat 2 keer door de laagste stand.', `Aantal trillingen = ${n} / 2 = ${tr}`, `<i>T</i> = ${t} / ${tr} = ${H.f(t / tr, 3)} s`, `<i>f</i> = 1/<i>T</i> = ${H.f(f, 3)} Hz`]) }; } },
    { id: 'g-oscA', titel: 'Oscillogram: frequentie en amplitude', steun: ['b-afA'], gen(H) {
        const [Td, n] = H.kies([[2, 5], [2.5, 4], [4, 2.5], [5, 2]]), tb = H.kies([0.5, 1, 2, 5]), Ad = H.kies([1.5, 2, 2.5, 3]), vd = H.kies([2, 5, 10, 20]), wat = H.kies(['f', 'A']);
        const fig = W.ut({ A: Ad, T: Td, tmax: 10, tstap: 0.2, telke: 5, ystap: 0.5, yelke: 2, ymax: 4, ylab: 'U (div)', xlab: 'tijd (div)' });
        const T = Td * tb / 1000, f = 1 / T, A = Ad * vd / 1000;
        return { tekst: `Een microfoon is aangesloten op een oscilloscoop. De tijdbasis staat op ${tb} ms/div, de verticale gevoeligheid op ${vd} mV/div. Hiernaast zie je het oscillogram.<br>Bepaal ${wat === 'f' ? 'de frequentie van de toon' : 'de amplitude van de spanning'}.`, fig, antw: wat === 'f' ? f : A, dim: wat === 'f' ? 'f' : 'U', sig: 2, eenheid: wat === 'f' ? 'Hz' : 'mV', marge: 0.05,
          valk: wat === 'f' ? [[1 / (Td * tb), 'Reken ms om naar s.']] : [[2 * A, 'De amplitude is de helft van de afstand tussen top en dal.'], [Ad / 1000, 'Vermenigvuldig het aantal hokjes met ' + vd + ' mV/div.']],
          uitleg: H.uitw([`tijdbasis ${tb} ms/div`, `${vd} mV/div`], wat === 'f' ? '<i>f</i>' : '<i>A</i>', wat === 'f' ? [`Aflezen: ${String(n).replace('.', ',')} trillingen in 10 div → <i>T</i> = ${H.f(Td, 2)} div`, `<i>T</i> = ${H.f(Td, 2)} × ${tb} ms = ${H.f(T * 1000, 3)} ms`, `<i>f</i> = 1/<i>T</i> = ${H.f(f, 3)} Hz`] : [`Aflezen: de top ligt ${H.f(Ad, 2)} div boven het midden`, `<i>A</i> = ${H.f(Ad, 2)} × ${vd} = ${H.f(Ad * vd, 3)} mV`]) }; } }
  ])}
  ]
};
W.schoon(window.OEFENSETS['h4h4-1']);
})();
