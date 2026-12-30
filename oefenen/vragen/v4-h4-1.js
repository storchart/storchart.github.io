/* Individueel oefenen – VWO 4 · H4 Trillingen en golven · §4.1 Trillingen
   Bron: Polaris natuurkunde vwo 4, blz. 104–109 (opgaven 1–9). Opbouw: zie oefenen/HANDLEIDING.md.
   Dit bestand definieert ook window.V4H4 (sinusdiagrammen, golf in een koord, staande golven, buizen,
   frequentiespectrum, BiNaS 15A en 15C): laad het als eerste van V4 H4, ná v4-h1-1.js (window.V4H1). */
window.OEFENSETS = window.OEFENSETS || {};
window.V4H4 = (function () {
  const V = window.V4H1;
  const G = 9.81, C = 3.00e8, TWEEPI = 2 * Math.PI;
  /* BiNaS 15A: geluidssnelheid in lucht (m s⁻¹) bij temperatuur in °C (tabel geeft kelvin) */
  const VLUCHT = { '-40': 307, '-20': 319, '0': 332, '20': 343, '40': 354, '60': 365 };
  const T15A = 'BiNaS tabel 15A';
  /* BiNaS 15C: frequenties (Hz) van de witte toetsen, evenredig zwevende stemming */
  const TOON = { c: 130.81, d: 146.83, e: 164.81, f: 174.61, g: 196.00, a: 220.00, b: 246.94,
    c1: 261.63, d1: 293.66, e1: 329.63, f1: 349.23, g1: 392.00, a1: 440.00, b1: 493.88,
    c2: 523.25, d2: 587.33, e2: 659.26, f2: 698.46, g2: 783.99, a2: 880.00, b2: 987.77, c3: 1046.50 };
  const T15C = 'BiNaS tabel 15C';
  const toonNaam = k => k.replace(/(\d)/, '<sub>$1</sub>');
  const graden = c => (c < 0 ? '−' + (-c) : c) + ' °C';
  const KELVIN = c => c + 273;
  /* sinus met fase op t = 0 (in trillingen) */
  const sin = (A, T, f0) => t => A * Math.sin(TWEEPI * (t / T + (f0 || 0)));
  /* (u,t)-diagram: o = {A, T, f0, tmax, tstap, telke, ystap, yelke, ymax, ylab, xlab, extra:[lijnen], raak, punten, demp} */
  function ut(o) {
    const f = o.demp ? (t => sin(o.A, o.T, o.f0)(t) * Math.exp(-t / o.demp)) : sin(o.A, o.T, o.f0);
    const ym = o.ymax || o.A * 1.25;
    const lijnen = [{ p: V.kromme(f, 0, o.tmax, 400), kl: '#d6336c' }].concat(o.extra || []);
    return V.diagram({ w: o.w, h: o.h, x: { min: 0, max: o.tmax, stap: o.tstap, elke: o.telke || 5, lab: o.xlab || 't (s)' },
      y: { min: -ym, max: ym, stap: o.ystap, elke: o.yelke || 5, lab: o.ylab || 'u (cm)' }, lijnen, raak: o.raak, punten: o.punten, tekst: o.tekst });
  }
  /* golf in een koord op tijdstip t: bron in x = 0 begint op t = 0 omhoog (of omlaag met teken −1) */
  function golfU(A, T, lam, t, teken) { const s = teken || 1; return x => { const ph = t / T - x / lam; return ph < 0 ? 0 : s * A * Math.sin(TWEEPI * ph); }; }
  function ux(o) {
    const f = golfU(o.A, o.T, o.lam, o.t, o.teken), ym = o.ymax || o.A * 1.3;
    return V.diagram({ w: o.w, h: o.h, x: { min: 0, max: o.xmax, stap: o.xstap, elke: o.xelke || 5, lab: o.xlab || 'x (cm)' },
      y: { min: -ym, max: ym, stap: o.ystap, elke: o.yelke || 5, lab: o.ylab || 'u (cm)' }, lijnen: [{ p: V.kromme(f, 0, o.xmax, 500), kl: '#d6336c' }], punten: o.punten });
  }
  /* staande golf in een snaar met n buiken, uiteinden knopen; letters K/B eronder */
  function snaar(n, o) {
    o = o || {}; const W = 460, Hh = 150, L = 30, R = W - 30, M = 70, A = 40; let g = '';
    const X = s => L + s * (R - L);
    const pad = (sg) => { let p = ''; for (let i = 0; i <= 200; i++) { const s = i / 200; p += (i ? ' L' : 'M') + X(s).toFixed(1) + ',' + (M - sg * A * Math.sin(Math.PI * n * s)).toFixed(1); } return p; };
    g += `<path d="${pad(1)}" fill="none" stroke="#d6336c" stroke-width="2.5"/><path d="${pad(-1)}" fill="none" stroke="#d6336c" stroke-width="2" stroke-dasharray="6 4"/>`;
    g += `<line x1="${L}" x2="${R}" y1="${M}" y2="${M}" stroke="#bbb"/><rect x="${L - 8}" y="${M - 25}" width="8" height="50" fill="#555"/><rect x="${R}" y="${M - 25}" width="8" height="50" fill="#555"/>`;
    if (!o.geenLetters) for (let k = 0; k <= 2 * n; k++) g += `<text x="${X(k / (2 * n))}" y="${M + A + 26}" font-size="14" font-weight="bold" text-anchor="middle" fill="${k % 2 ? '#1c7ed6' : '#333'}">${k % 2 ? 'B' : 'K'}</text>`;
    if (o.lengte) g += `<text x="${(L + R) / 2}" y="16" font-size="13" text-anchor="middle">${o.lengte}</text>`;
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}">${g}</svg>`;
  }
  /* buis met letters: type 'half' (links open, rechts dicht) of 'open'; letters op afstand ¼λ */
  function buis(type, n, o) {
    o = o || {}; const W = 460, Hh = 110, L = 30, R = W - 30, T = 30, B = 80; let g = '';
    const kwart = type === 'half' ? 2 * n - 1 : 2 * n, X = i => L + 18 + i * (R - L - 36) / kwart;
    g += `<line x1="${L}" x2="${R}" y1="${T}" y2="${T}" stroke="#555" stroke-width="3"/><line x1="${L}" x2="${R}" y1="${B}" y2="${B}" stroke="#555" stroke-width="3"/>`;
    if (type === 'half') g += `<line x1="${R}" x2="${R}" y1="${T}" y2="${B}" stroke="#555" stroke-width="5"/>`;
    if (!o.geenLetters) for (let i = 0; i <= kwart; i++) g += `<text x="${X(i)}" y="${(T + B) / 2 + 5}" font-size="15" font-weight="bold" text-anchor="middle" fill="${i % 2 ? '#333' : '#1c7ed6'}">${i % 2 ? 'K' : 'B'}</text>`;
    if (o.lengte) g += `<text x="${(L + R) / 2}" y="${Hh - 6}" font-size="13" text-anchor="middle">${o.lengte}</text>`;
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}">${g}</svg>`;
  }
  /* frequentiespectrum: staven [[f, hoogte 0..1]], fmax, stap van de as */
  function spectrum(staven, fmax, stap) {
    const W = 520, Hh = 230, L = 40, R = W - 20, T = 20, B = Hh - 40; let g = '';
    const X = f => L + f / fmax * (R - L);
    for (let f = 0; f <= fmax + 1e-9; f += stap) { g += `<line x1="${X(f)}" x2="${X(f)}" y1="${T}" y2="${B}" stroke="#e6eaf0"/><text x="${X(f)}" y="${B + 18}" font-size="12" text-anchor="middle">${Math.round(f)}</text>`; }
    for (let i = 1; i <= 5; i++) g += `<line x1="${L}" x2="${R}" y1="${B - i * (B - T) / 5}" y2="${B - i * (B - T) / 5}" stroke="#eef1f5"/>`;
    staven.forEach(([f, h]) => g += `<line x1="${X(f)}" x2="${X(f)}" y1="${B}" y2="${B - h * (B - T)}" stroke="#e8590c" stroke-width="5"/>`);
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}">${g}<line x1="${L}" x2="${R}" y1="${B}" y2="${B}" stroke="#333"/><line x1="${L}" x2="${L}" y1="${T}" y2="${B}" stroke="#333"/><text x="${R}" y="${Hh - 4}" font-size="13" font-style="italic" text-anchor="end">f (Hz)</text><text x="${L + 6}" y="${T + 10}" font-size="12" font-style="italic">geluidssterkte</text></svg>`;
  }
  /* nette trillingstijden voor diagrammen: [T, tmax, stap, elke] */
  const RASTER_MS = [[0.4, 2.0, 0.1, 5], [0.5, 3.0, 0.1, 5], [0.8, 4.0, 0.2, 5], [1.0, 5.0, 0.2, 5], [1.2, 6.0, 0.2, 5], [1.6, 8.0, 0.4, 5], [2.0, 10, 0.5, 4], [2.5, 10, 0.5, 4], [4.0, 20, 1, 5], [5.0, 20, 1, 5]];
  /* valkuilen die (bijna) samenvallen met het antwoord weglaten */
  function schoon(par) {
    (par.sets || [{ templates: par.combi }]).forEach(st => (st.templates || []).forEach(t => { const org = t.gen; t.gen = function (H) { const g = org.call(this, H);
      if (g && g.valk && isFinite(g.antw)) g.valk = g.valk.filter(v => Math.abs(v[0] - g.antw) > 0.04 * Math.abs(g.antw)); return g; }; }));
    return par;
  }
  return { schoon, V, G, C, TWEEPI, VLUCHT, T15A, TOON, T15C, toonNaam, graden, KELVIN, sin, ut, golfU, ux, snaar, buis, spectrum, RASTER_MS };
})();

(function () {
const W = window.V4H4, V = W.V, PI2 = W.TWEEPI;
const rad = '<span class="let">Zet je rekenmachine op radialen (rad).</span>';

window.OEFENSETS['v4h4-1'] = {
  titel: '§4.1 Trillingen',
  boek: 'Polaris vwo 4, §4.1 (blz. 104–105)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Trilling, evenwichtsstand, uitwijking, amplitude, trillingstijd, frequentie, (u,t)-diagram, ECG, harmonische trilling en u = A sin(2πt/T).',
    items: [
    { id: 't01', v: 'Wat is een trilling?', o: ['Een periodieke beweging heen en weer rond een evenwichtsstand', 'Elke beweging die snel gaat', 'Een beweging in een rechte lijn met constante snelheid', 'Een beweging die steeds langzamer gaat'], a: 0, uitleg: 'Bij een trilling beweegt een voorwerp periodiek heen en weer rond een evenwichtsstand.' },
    { id: 't02', v: 'Wat is de uitwijking (<i>u</i>) van een trilling?', o: ['De afstand tot de evenwichtsstand', 'De grootste afstand tot de evenwichtsstand', 'De afstand tussen de twee uiterste standen', 'De afgelegde weg tijdens één trilling'], a: 0, fb: [null, 'Dat is de amplitude.', 'Dat is twee keer de amplitude.', 'Dat is 4<i>A</i>.'], uitleg: 'De uitwijking is de afstand tot de evenwichtsstand op een bepaald moment.' },
    { id: 't03', v: 'Wat is de amplitude (<i>A</i>) van een trilling?', o: ['De maximale uitwijking', 'De afstand tussen de hoogste en de laagste stand', 'Het aantal trillingen per seconde', 'De tijd van één trilling'], a: 0, fb: [null, 'Dat is 2<i>A</i>: de amplitude is de helft daarvan.', 'Dat is de frequentie.', 'Dat is de trillingstijd.'], uitleg: 'De amplitude is de maximale uitwijking, gemeten vanaf de evenwichtsstand (afstand OP of OQ in figuur 4.1).' },
    { id: 't04', v: 'Wat is de trillingstijd of periode (<i>T</i>)?', o: ['De tijd van een volledige trilling: via beide uiterste standen terug naar de evenwichtsstand', 'De tijd van een halve trilling: van de evenwichtsstand via één uiterste stand weer terug', 'De tijd die nodig is om van de ene uiterste stand naar de andere uiterste stand te gaan', 'Het aantal trillingen per seconde'], a: 0, fb: [null, 'Dat is maar een kwart trilling.', 'Dat is een halve trilling.', 'Dat is de frequentie.'], uitleg: 'Eén volledige trilling: evenwichtsstand → uiterste stand → andere uiterste stand → evenwichtsstand.' },
    { id: 't05', v: 'Wat is de frequentie (<i>f</i>)?', o: ['Het aantal trillingen per seconde', 'De tijd van één volledige trilling', 'De maximale uitwijking van de trilling', 'De snelheid van de trilling'], a: 0, uitleg: 'De frequentie is het aantal trillingen per seconde, in hertz (Hz).' },
    { id: 't06', v: 'In welke eenheid druk je de frequentie uit?', o: ['Hertz (Hz)', 'Seconde (s)', 'Meter (m)', 'Newton per meter (N m⁻¹)'], a: 0, uitleg: '1 Hz = 1 trilling per seconde = 1 s⁻¹.' },
    { id: 't07', v: 'Welke formule geeft het verband tussen frequentie en trillingstijd?', o: ['<i>f</i> = 1/<i>T</i>', '<i>f</i> = <i>T</i>', '<i>f</i> = 2π<i>T</i>', '<i>f</i> = <i>T</i>/2'], a: 0, uitleg: '<i>f</i> = 1/<i>T</i>, met <i>f</i> in Hz en <i>T</i> in s.' },
    { id: 't08', v: 'Een liniaal trilt aan de rand van een tafel. Je maakt het vrije deel korter. Wat gebeurt er met de frequentie?', o: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk', 'Die wordt nul'], a: 0, uitleg: 'Een korte liniaal trilt sneller: kleinere trillingstijd, dus grotere frequentie (figuur 4.1).' },
    { id: 't09', v: 'Hoe heet een diagram waarin de uitwijking tegen de tijd is uitgezet?', o: ['Een uitwijking-tijddiagram of (<i>u</i>,<i>t</i>)-diagram', 'Een plaats-tijddiagram of (<i>x</i>,<i>t</i>)-diagram', 'Een frequentiespectrum of (<i>u</i>,<i>f</i>)-diagram', 'Een (<i>u</i>,<i>x</i>)-diagram'], a: 0, uitleg: 'Uitwijking verticaal, tijd horizontaal: het (<i>u</i>,<i>t</i>)-diagram.' },
    { id: 't10', v: 'Wat is een elektrocardiogram (ECG)?', o: ['Een grafiek van de elektrische spanning die het hart aanstuurt, tegen de tijd', 'Een grafiek van de bloeddruk in de slagaders bij het hart, uitgezet tegen de tijd', 'Een foto van het hart', 'Een geluidsopname van de hartslag'], a: 0, uitleg: 'Elektroden op de huid meten de elektrische pulsjes die het hart aansturen. Het ECG zet die spanning uit tegen de tijd.' },
    { id: 't11', v: 'Wanneer heet een trilling harmonisch?', o: ['Als het (<i>u</i>,<i>t</i>)-diagram de vorm van een sinusfunctie heeft', 'Als het patroon zich na elke trillingstijd precies herhaalt', 'Als de amplitude van de trilling steeds kleiner wordt', 'Als de trilling een mooie toon geeft'], a: 0, fb: [null, 'Elke trilling herhaalt zich; het gaat om de sinusvorm.', 'Dat is een gedempte trilling.', 'Het gaat om de vorm van de grafiek.'], uitleg: 'Een harmonische trilling heeft een sinusvormig (<i>u</i>,<i>t</i>)-diagram. Een ECG is periodiek maar niet harmonisch.' },
    { id: 't12', v: 'Hoe heet het (<i>u</i>,<i>t</i>)-diagram van een toon op een oscilloscoop of computer?', o: ['Een oscillogram', 'Een elektrocardiogram', 'Een spectrum', 'Een seismogram'], a: 0, uitleg: 'Met een oscillogram bepaal je de frequentie van een toon en zie je hoe hard hij is.' },
    { id: 't13', v: 'Twee tonen hebben dezelfde frequentie. De ene klinkt harder. Wat is het verschil in het oscillogram?', o: ['De harde toon heeft een grotere amplitude', 'De harde toon heeft een kleinere trillingstijd', 'De harde toon heeft een grotere frequentie', 'Er is geen verschil te zien'], a: 0, uitleg: 'Hoe groter de amplitude, hoe harder de toon. De frequentie bepaalt de toonhoogte.' },
    { id: 't14', v: 'Welke toon heeft de kleinste trillingstijd?', o: ['Een hoge toon', 'Een lage toon', 'Een harde toon', 'Een zachte toon'], a: 0, uitleg: 'Een hoge toon heeft een grote frequentie, dus een kleine trillingstijd (<i>T</i> = 1/<i>f</i>).' },
    { id: 't15', v: 'Welke formule geeft de uitwijking van een harmonische trilling?', o: ['<i>u</i> = <i>A</i> sin(2π<i>t</i>/<i>T</i>)', '<i>u</i> = <i>A</i> sin(<i>t</i>/<i>T</i>)', '<i>u</i> = <i>A</i>·2π<i>t</i>/<i>T</i>', '<i>u</i> = sin(2π<i>A</i>/<i>T</i>)'], a: 0, uitleg: '<i>u</i> = <i>A</i> sin(2π<i>t</i>/<i>T</i>), met <i>u</i> en <i>A</i> in m, <i>t</i> en <i>T</i> in s.' },
    { id: 't16', v: 'Waar moet je op letten als je rekent met <i>u</i> = <i>A</i> sin(2π<i>t</i>/<i>T</i>)?', o: ['Je rekenmachine moet op radialen (rad) staan', 'Je rekenmachine moet op graden (deg) staan', '<i>t</i> moet altijd kleiner zijn dan de trillingstijd <i>T</i>', '<i>A</i> moet in cm'], a: 0, fb: [null, 'In graden krijg je een verkeerde uitkomst: 2π is hier een hoek in radialen.', 'De formule werkt voor elk tijdstip.', 'Je mag elke lengte-eenheid gebruiken; <i>u</i> krijgt dan dezelfde eenheid.'], uitleg: 'De hoek 2π<i>t</i>/<i>T</i> is in radialen: een hele trilling = 2π rad = 360°.' },
    { id: 't17', v: 'Hoeveel graden is 2π radialen?', o: ['360°', '180°', '57,3°', '90°'], a: 0, fb: [null, 'Dat is π rad.', 'Dat is 1 rad.', 'Dat is ½π rad.'], uitleg: 'Een hele cirkel: 360° = 2π rad. 1 rad ≈ 57,3°: de hoek waarbij de booglengte gelijk is aan de straal (figuur 4.5).' },
    { id: 't18', v: 'Hoe lang duurt het voordat een trillend voorwerp van de hoogste naar de laagste stand gaat?', o: ['Een halve trillingstijd', 'Een hele trillingstijd', 'Een kwart trillingstijd', 'Dat hangt af van de amplitude'], a: 0, uitleg: 'Van de ene uiterste stand naar de andere is een halve trilling: ½<i>T</i>.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Frequentie en trillingstijd omrekenen, aflezen uit een (u,t)-diagram en de uitwijking berekenen met u = A sin(2πt/T).',
    templates: [
    { id: 'b-f', titel: 'Frequentie uit de trillingstijd', gen(H) {
        const T = H.n(0.80, 9.5, 2), ms = H.kies([true, false]); const Ts = ms ? T.v / 1000 : T.v, f = 1 / Ts;
        const wat = ms ? H.kies(['De conus van een luidspreker', 'Een stemvork', 'De vleugel van een insect']) : H.kies(['Een schommel', 'Een massa aan een veer', 'Een boei op de golven']);
        return { tekst: `${wat} trilt met een trillingstijd van ${T.t} ${ms ? 'ms' : 's'}.<br>Bereken de frequentie.`, antw: f, dim: 'f', sig: T.s, eenheid: 'Hz',
          valk: [[ms ? 1 / T.v : 1000 / T.v, ms ? 'Reken de trillingstijd eerst om naar seconde: 1 ms = 10⁻³ s.' : 'Let op de eenheden.']],
          uitleg: H.uitw([`<i>T</i> = ${T.t} ${ms ? 'ms = ' + H.f(Ts, T.s) + ' s' : 's'}`], '<i>f</i>', [`<i>f</i> = 1/<i>T</i> = 1 / ${H.f(Ts, T.s)} = ${H.f(f, 3)} Hz`]) }; } },
    { id: 'b-T', titel: 'Trillingstijd uit de frequentie', gen(H) {
        const k = H.kies([true, false]); const f = k ? H.n(1.2, 9.5, 2) : H.n(120, 950, 2); const fHz = k ? f.v * 1000 : f.v, T = 1 / fHz;
        return { tekst: `Een toon heeft een frequentie van ${f.t} ${k ? 'kHz' : 'Hz'}.<br>Bereken de trillingstijd.`, antw: T, dim: 't', sig: f.s, eenheid: 'ms',
          valk: [[k ? 1 / f.v : 1000 / f.v, 'Let op de omrekening van kHz en ms.']],
          uitleg: H.uitw([`<i>f</i> = ${f.t} ${k ? 'kHz = ' + H.f(fHz, f.s) + ' Hz' : 'Hz'}`], '<i>T</i>', [`<i>T</i> = 1/<i>f</i> = 1 / ${H.f(fHz, f.s)} = ${H.f(T, 3)} s = ${H.f(T * 1000, 3)} ms`]) }; } },
    { id: 'b-aantal', titel: 'Frequentie uit een aantal trillingen', gen(H) {
        const n = H.kies([2.5, 2.75, 3.25, 4.5, 5, 7.5, 10, 12.5]), t = H.n(0.40, 6.0, 2); const T = t.v / n, f = 1 / T;
        return { tekst: `Een trillend voorwerp voert ${H.f(n, n < 10 && n % 1 ? 3 : 2).replace(/,?0+$/, '')} trillingen uit in ${t.t} s.<br>Bereken de frequentie.`, antw: f, dim: 'f', sig: t.s, eenheid: 'Hz',
          valk: [[T, 'Dat is de trillingstijd. Gevraagd is de frequentie: <i>f</i> = 1/<i>T</i>.']],
          uitleg: H.uitw([`${String(n).replace('.', ',')} trillingen in ${t.t} s`], '<i>f</i>', [`<i>T</i> = ${t.t} / ${String(n).replace('.', ',')} = ${H.f(T, 3)} s`, `<i>f</i> = 1/<i>T</i> = ${H.f(f, 3)} Hz`, '<span class="let">Of meteen: <i>f</i> = aantal trillingen / tijd.</span>']) }; } },
    { id: 'b-afT', titel: 'Trillingstijd en frequentie aflezen', gen(H) {
        const [T, tmax, st, el] = H.kies(W.RASTER_MS), A = H.kies([2, 3, 4]), f0 = H.kies([0, 0.25, 0.5, 0.75]), ms = H.kies([true, false]);
        const fig = W.ut({ A, T, f0, tmax, tstap: st, telke: el, ystap: 0.5, yelke: 2, ylab: 'u (mm)', xlab: ms ? 't (ms)' : 't (s)' });
        const n = Math.round(tmax / T), Ts = ms ? T / 1000 : T, f = 1 / Ts;
        return { tekst: `Hiernaast zie je het (<i>u</i>,<i>t</i>)-diagram van een trilling.<br>Bepaal de frequentie. Lees zo nauwkeurig mogelijk af over meerdere trillingen.`, fig, antw: f, dim: 'f', sig: 2, eenheid: 'Hz', marge: 0.04,
          valk: [[ms ? 1 / T : 1000 / T, 'Let op: de tijd staat in ' + (ms ? 'ms' : 's') + '.'], [1 / (2 * Ts), 'Een hele trilling is van top tot top, niet van top tot dal.']],
          uitleg: H.uitw(['(<i>u</i>,<i>t</i>)-diagram'], '<i>f</i>', [`Aflezen: ${n} trillingen in ${H.f(tmax, 2)} ${ms ? 'ms' : 's'}`, `<i>T</i> = ${H.f(tmax, 2)} / ${n} = ${H.f(T, 2)} ${ms ? 'ms = ' + H.f(Ts, 2) + ' s' : 's'}`, `<i>f</i> = 1/<i>T</i> = ${H.f(f, 3)} Hz`]) }; } },
    { id: 'b-afA', titel: 'Amplitude aflezen', gen(H) {
        const [T, tmax, st, el] = H.kies(W.RASTER_MS), A = H.kies([1.5, 2, 2.5, 3, 3.5, 4]), f0 = H.kies([0, 0.25, 0.5, 0.75]);
        const fig = W.ut({ A, T, f0, tmax, tstap: st, telke: el, ystap: 0.5, yelke: 2, ymax: 5, ylab: 'u (cm)' });
        return { tekst: `Hiernaast zie je het (<i>u</i>,<i>t</i>)-diagram van een trillende massa.<br>Bepaal de amplitude.`, fig, antw: A / 100, dim: 'L', sig: 2, eenheid: 'cm',
          valk: [[2 * A / 100, 'Dat is de afstand tussen de hoogste en de laagste stand: de amplitude is de helft daarvan.']],
          uitleg: H.uitw(['(<i>u</i>,<i>t</i>)-diagram'], '<i>A</i>', ['De amplitude is de maximale uitwijking vanaf de evenwichtsstand (<i>u</i> = 0).', `Aflezen: <i>A</i> = ${H.f(A, 2)} cm`]) }; } },
    { id: 'b-uit', titel: 'Uitwijking met u = A sin(2πt/T)', mogNeg: true, gen(H) {
        const A = H.n(1.0, 6.0, 2), T = H.n(0.20, 2.5, 2), t = H.n(0.05, 3.0, 2); const u = A.v * Math.sin(PI2 * t.v / T.v);
        if (Math.abs(u) < 0.15 * A.v) return this.gen(H);
        return { tekst: `Een massa trilt harmonisch met een amplitude van ${A.t} cm en een trillingstijd van ${T.t} s. Op <i>t</i> = 0 s gaat de massa vanuit de evenwichtsstand omhoog.<br>Bereken de uitwijking op <i>t</i> = ${t.t} s. ${rad}`, antw: u / 100, dim: 'L', sig: 2, eenheid: 'cm',
          valk: [[A.v * Math.sin(PI2 * t.v / T.v * Math.PI / 180) / 100, 'Je rekenmachine stond op graden. Zet hem op radialen.']],
          tekenUitleg: 'Een negatieve uitwijking betekent: onder de evenwichtsstand.',
          uitleg: H.uitw([`<i>A</i> = ${A.t} cm, <i>T</i> = ${T.t} s, <i>t</i> = ${t.t} s`], '<i>u</i>', [`<i>u</i> = <i>A</i> sin(2π<i>t</i>/<i>T</i>) = ${A.t} × sin(2π × ${t.t} / ${T.t})`, `= ${A.t} × sin(${H.f(PI2 * t.v / T.v, 3)} rad) = ${H.f(u, 3)} cm`, u < 0 ? '<span class="let">Negatief: de massa is onder de evenwichtsstand.</span>' : '']) }; } },
    { id: 'b-half', titel: 'Van de hoogste naar de laagste stand', gen(H) {
        const f = H.n(150, 950, 2); const t = 0.5 / f.v;
        return { tekst: `De vleugels van een mug bewegen met een frequentie van ${f.t} Hz.<br>Bereken de tijd waarin een vleugel van de hoogste naar de laagste stand beweegt.`, antw: t, dim: 't', sig: f.s, eenheid: 'ms',
          valk: [[1 / f.v, 'Dat is een hele trillingstijd. Van hoogste naar laagste stand is een halve trilling.'], [0.25 / f.v, 'Van hoogste naar laagste stand is een halve trilling, geen kwart.']],
          uitleg: H.uitw([`<i>f</i> = ${f.t} Hz`], 'tijd van hoogste naar laagste stand', [`<i>T</i> = 1/<i>f</i> = ${H.f(1 / f.v, 3)} s`, `Hoogste → laagste stand = ½<i>T</i> = ${H.f(t, 3)} s = ${H.f(t * 1000, 3)} ms`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Trillingen herkennen, harmonisch of niet, oscillogrammen vergelijken, amplitude en frequentie.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een ECG laat een patroon zien dat zich steeds herhaalt, maar dat er niet uitziet als een sinus.<br><b>Is de beweging van het hart een harmonische trilling?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Het (<i>u</i>,<i>t</i>)-diagram is niet sinusvormig', 'Het patroon herhaalt zich niet', 'Het hart beweegt niet rond een evenwichtsstand', 'Een hart trilt altijd harmonisch'], a2: 0,
      fb2: [null, 'Het patroon herhaalt zich wel; daarom is het een trilling.', 'Het hart beweegt wel rond een evenwichtsstand.', 'Juist niet: kijk naar de vorm.'], uitleg: 'Periodiek rond een evenwichtsstand → trilling. Niet sinusvormig → niet harmonisch.' },
    { id: 'u02', a: 0, gen(H) {
        const T1 = H.kies([1, 1.25, 2]), A1 = H.kies([2, 3, 4]); const opties = [['hogere frequentie en grotere amplitude', T1 / 2, A1 * 1.5 > 5 ? 5 : A1 + 1], ['lagere frequentie en grotere amplitude', T1 * 2, A1 + 1 > 5 ? 5 : A1 + 1], ['hogere frequentie en kleinere amplitude', T1 / 2, A1 - 1], ['lagere frequentie en kleinere amplitude', T1 * 2, A1 - 1]];
        const k = H.int(0, 3), [naam, T2, A2] = opties[k];
        const fig = W.ut({ A: A1, T: T1, tmax: 5, tstap: 0.25, telke: 4, ystap: 0.5, yelke: 2, ymax: 6, ylab: 'u (mm)', xlab: 't (ms)', extra: [{ p: V.kromme(W.sin(A2, T2), 0, 5, 400), kl: '#1c7ed6', streep: true }] });
        return { mc: true, v: 'In het oscillogram zie je twee tonen: de rode (doorgetrokken) en de blauwe (gestreept).<br><b>Wat geldt voor de blauwe toon vergeleken met de rode?</b>', fig, o: ['De blauwe toon is ' + (A2 > A1 ? 'harder' : 'zachter') + ' en ' + (T2 < T1 ? 'hoger' : 'lager'), 'De blauwe toon is ' + (A2 > A1 ? 'zachter' : 'harder') + ' en ' + (T2 < T1 ? 'hoger' : 'lager'), 'De blauwe toon is ' + (A2 > A1 ? 'harder' : 'zachter') + ' en ' + (T2 < T1 ? 'lager' : 'hoger'), 'De blauwe toon is ' + (A2 > A1 ? 'zachter' : 'harder') + ' en ' + (T2 < T1 ? 'lager' : 'hoger')],
          uitleg: `De blauwe toon heeft een ${naam}. Grotere amplitude = hardere toon; kleinere trillingstijd = hogere frequentie = hogere toon.` }; } },
    { id: 'u03', type: 'twee', v: 'Een stemvork van 440 Hz wordt aangeslagen. Door de luchtweerstand wordt de amplitude steeds kleiner.<br><b>Wat gebeurt er met de frequentie?</b>', o1: ['Die blijft 440 Hz', 'Die wordt kleiner', 'Die wordt groter'], a1: 0,
      o2: ['De stemvork trilt altijd met zijn eigenfrequentie; de amplitude bepaalt alleen hoe hard je hem hoort', 'Een kleinere amplitude betekent een lagere toon: hoe minder de stemvork uitwijkt, hoe kleiner de frequentie', 'De uiteinden leggen een kleinere afstand af en zijn daardoor eerder klaar, dus de frequentie wordt groter'], a2: 0,
      fb2: [null, 'Amplitude en frequentie zijn onafhankelijk: de toon wordt zachter, niet lager.', 'Ze leggen een kleinere afstand af, maar ook langzamer: de trillingstijd blijft gelijk.'], uitleg: 'De toon wordt zachter (kleinere amplitude), maar niet lager.' },
    { id: 'u04', type: 'twee', v: 'Een massa trilt met amplitude <i>A</i>.<br><b>Welke afstand legt de massa af in één trillingstijd?</b>', o1: ['4<i>A</i>', '2<i>A</i>', '<i>A</i>', '0'], a1: 0,
      o2: ['Evenwicht → boven (<i>A</i>) → evenwicht (<i>A</i>) → onder (<i>A</i>) → evenwicht (<i>A</i>)', 'Van de hoogste stand (<i>A</i>) naar de laagste stand (−<i>A</i>) is 2<i>A</i>', 'De massa komt terug op dezelfde plek, dus de afstanden heffen elkaar op'], a2: 0,
      fb1: [null, 'Dat is maar een halve trilling.', 'Dat is een kwart trilling.', 'Dat is de verplaatsing, niet de afgelegde weg.'], uitleg: 'In één trilling legt de massa 4 keer de amplitude af.' },
    { id: 'u05', type: 'twee', v: 'Een leerling rekent <i>u</i> = 3,0 sin(2π × 0,15 / 0,60) uit en krijgt 0,0822 cm. Het antwoord moet 3,0 cm zijn.<br><b>Wat ging er mis?</b>', o1: ['De rekenmachine stond op graden', 'De amplitude is verkeerd ingevuld', 'De tijd moet in ms'], a1: 0,
      o2: ['2π<i>t</i>/<i>T</i> is een hoek in radialen; op <i>t</i> = ¼<i>T</i> is sin(½π) = 1', 'De sinus van een hoek in graden is altijd kleiner dan 0,1', 'Je moet bij een trilling de tijd in ms en de uitwijking in cm invullen'], a2: 0, uitleg: 'Op <i>t</i> = ¼<i>T</i> is de hoek ½π rad (= 90°), dus <i>u</i> = <i>A</i>. In graden-stand reken je sin(½π °) uit: veel te klein.' },
    { id: 'u06', type: 'twee', v: 'Een schip in een pretpark schommelt heen en weer. Het (<i>u</i>,<i>t</i>)-diagram van het midden van het schip is een sinus met een amplitude van 6 m.<br><b>Is dit een trilling?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Het schip beweegt periodiek heen en weer rond een evenwichtsstand', 'Het schip beweegt snel, en elke snelle beweging is een trilling', 'Het schip maakt een cirkelbeweging, en dat is geen trilling', 'Alleen kleine voorwerpen kunnen trillen'], a2: 0, uitleg: 'Periodieke beweging rond een evenwichtsstand → trilling. Sinusvormig → zelfs harmonisch.' },
    { id: 'u07', type: 'twee', v: 'Het getij bij Saeftinghe kun je beschrijven met <i>u</i> = 2,4 sin(0,505 × <i>t</i>), met <i>u</i> in m en <i>t</i> in uur.<br><b>Wat stelt het getal 0,505 voor?</b>', o1: ['2π/<i>T</i>, met <i>T</i> in uur', 'De frequentie in Hz', 'De amplitude in m'], a1: 0,
      o2: ['Vergelijk met <i>u</i> = <i>A</i> sin(2π<i>t</i>/<i>T</i>): 2π/<i>T</i> = 0,505, dus <i>T</i> = 12,4 uur', 'Het is de tijd in uren: eb en vloed duren samen 0,505 uur', 'De amplitude staat altijd binnen de haakjes, dus <i>A</i> = 0,505 m'], a2: 0,
      fb1: [null, 'Dan zou <i>t</i> in s moeten en ontbreekt 2π.', 'De amplitude is 2,4 m.'], uitleg: '2π/<i>T</i> = 0,505 → <i>T</i> = 2π/0,505 = 12,4 uur (2 × 373 minuten).' },
    { id: 'u08', type: 'twee', v: 'Een liniaal steekt eerst 30 cm over de rand van de tafel uit en daarna 15 cm.<br><b>Hoe verandert de trillingstijd als je de korte liniaal laat trillen?</b>', o1: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk'], a1: 0,
      o2: ['De korte liniaal trilt vaker per seconde, dus de frequentie is groter', 'Een korte liniaal heeft een grotere amplitude', 'De trillingstijd hangt alleen af van hoe hard je hem aanslaat'], a2: 0, uitleg: 'Korter → sneller trillen → grotere <i>f</i> → kleinere <i>T</i> = 1/<i>f</i>.' },
    { id: 'u09', type: 'twee', v: 'Een stemvork trilt 5,0 s na het aanslaan. De amplitude neemt in die tijd af.<br><b>Waardoor is de amplitude niet constant?</b>', o1: ['Door de luchtweerstand', 'Doordat de frequentie afneemt', 'Doordat de zwaartekracht verandert'], a1: 0,
      o2: ['De luchtweerstand werkt de beweging steeds tegen, waardoor de trillingsenergie afneemt', 'De stemvork trilt steeds langzamer, en bij een kleinere frequentie hoort een kleinere amplitude', 'De stemvork wordt door het trillen warm en zet uit, waardoor hij stijver wordt'], a2: 0, uitleg: 'De wrijving met de lucht neemt energie weg: de trilling dempt uit, de frequentie blijft gelijk.' },
    { id: 'u10', a: 0, gen(H) {
        const ks = [['sinus', t => Math.sin(PI2 * t / 2.5), 'harmonisch'], ['blok', t => (Math.sin(PI2 * t / 2.5) >= 0 ? 0.8 : -0.8), 'niet harmonisch'], ['zaag', t => ((t / 2.5) % 1) * 1.6 - 0.8, 'niet harmonisch'], ['ecg', t => { const p = (t / 2.5) % 1; return p < 0.08 ? 0.9 * Math.sin(Math.PI * p / 0.08) : p < 0.16 ? -0.3 * Math.sin(Math.PI * (p - 0.08) / 0.08) : 0.15 * Math.sin(PI2 * p) * (p > 0.5 ? 1 : 0); }, 'niet harmonisch']];
        const k = H.kies(ks), fig = V.diagram({ w: 420, h: 220, x: { max: 10, stap: 0.5, elke: 100, lab: 't' }, y: { min: -1, max: 1, stap: 0.25, elke: 100, lab: 'u' }, lijnen: [V.kromme(k[1], 0, 10, 600)] });
        const harm = k[2] === 'harmonisch';
        return { mc: true, v: 'Hiernaast zie je het (<i>u</i>,<i>t</i>)-diagram van een trilling.<br><b>Is dit een harmonische trilling?</b>', fig, o: harm ? ['Ja, de grafiek is sinusvormig', 'Nee, de grafiek herhaalt zich niet', 'Nee, een harmonische trilling heeft scherpe pieken', 'Dat kun je aan het diagram niet zien'] : ['Nee, de grafiek is niet sinusvormig', 'Ja, de grafiek herhaalt zich', 'Ja, de grafiek gaat rond <i>u</i> = 0 op en neer', 'Dat kun je aan het diagram niet zien'],
          uitleg: 'Harmonisch = sinusvormig (<i>u</i>,<i>t</i>)-diagram. Herhalen alleen is niet genoeg: dan is het wel een trilling, maar niet per se harmonisch.' }; } },
    { id: 'u11', type: 'twee', v: 'Een mug maakt een zoemtoon van 750 Hz. Een grote hommel klapt met een frequentie van 150 Hz.<br><b>Welk insect maakt de hoogste toon?</b>', o1: ['De mug', 'De hommel', 'Ze maken dezelfde toon'], a1: 0,
      o2: ['De toonhoogte hangt af van de frequentie: hoe groter <i>f</i>, hoe hoger de toon', 'Een groot insect maakt een harder geluid en dus een hogere toon', 'De toonhoogte hangt af van de amplitude'], a2: 0, uitleg: 'Toonhoogte ↔ frequentie; geluidssterkte ↔ amplitude.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Uitwijking uit een diagram, getij, ECG, afgelegde weg van een stemvork, snelheid van een vleugeltip en tijdstippen bij een gegeven uitwijking.',
    templates: [
    { id: 'g-uitdiagram', titel: 'Uitwijking berekenen uit een diagram', steun: ['b-afT', 'b-uit'], mogNeg: true, gen(H) {
        const [T, tmax, st, el] = H.kies(W.RASTER_MS.slice(0, 7)), A = H.kies([1.5, 2, 2.5, 3, 3.5]); const n = Math.round(tmax / T);
        const t = Math.round(H.r(0.1, 0.9) * tmax * 100) / 100, u = A * Math.sin(PI2 * t / T);
        if (Math.abs(u) < 0.2 * A) return this.gen(H);
        const fig = W.ut({ A, T, tmax, tstap: st, telke: el, ystap: 0.5, yelke: 2, ymax: 4, ylab: 'u (mm)', xlab: 't (ms)' });
        return { tekst: `Hiernaast zie je het oscillogram van een toon.<br>Bereken de uitwijking op <i>t</i> = ${H.f(t, t < 1 ? 2 : 3)} ms. Bepaal eerst de amplitude en de trillingstijd. ${rad}`, fig, antw: u / 1000, dim: 'L', sig: 2, eenheid: 'mm', marge: 0.04,
          valk: [[A * Math.sin(PI2 * t / T * Math.PI / 180) / 1000, 'Je rekenmachine stond op graden. Zet hem op radialen.']],
          uitleg: H.uitw(['oscillogram'], `<i>u</i> op <i>t</i> = ${H.f(t, 3)} ms`, [`Aflezen: <i>A</i> = ${H.f(A, 2)} mm`, `${n} trillingen in ${H.f(tmax, 2)} ms → <i>T</i> = ${H.f(T, 2)} ms`, `<i>u</i> = ${H.f(A, 2)} × sin(2π × ${H.f(t, 3)} / ${H.f(T, 2)}) = ${H.f(u, 3)} mm`, '<span class="let">Controleer met het diagram: de uitwijking moet ongeveer kloppen.</span>']) }; } },
    { id: 'g-getij', titel: 'Hoogte van het water bij eb en vloed', steun: ['b-uit'], mogNeg: true, gen(H) {
        const dh = H.n(3.0, 5.5, 2), thl = H.int(360, 385), nap = H.kies([-0.25, -0.15, 0.10, 0.20]), uur = H.int(2, 11), min = H.kies([0, 15, 30, 45]);
        const A = dh.v / 2, T = 2 * thl / 60, tt = uur + min / 60, h = nap + A * Math.sin(PI2 * tt / T);
        return { tekst: `Bij een getijdengebied is het hoogteverschil tussen hoog- en laagwater ${dh.t} m. De tijd tussen hoogwater en laagwater is ${thl} minuten. Beschouw de verticale beweging van het water als een harmonische trilling.<br>Om 8.00 uur staat het water precies tussen hoog- en laagwater in en het stijgt. Het water staat dan ${nap < 0 ? H.f(-nap * 100, 2) + ' cm onder' : H.f(nap * 100, 2) + ' cm boven'} het NAP-niveau.<br>Bereken hoe hoog het water om ${8 + uur}.${min ? min : '00'} uur staat ten opzichte van NAP. ${rad}`, antw: h, dim: 'L', sig: 2, eenheid: 'm', marge: 0.03,
          valk: [[A * Math.sin(PI2 * tt / T), 'Dat is de uitwijking ten opzichte van de evenwichtsstand. Tel de hoogte van de evenwichtsstand ten opzichte van NAP erbij op.'], [nap + dh.v * Math.sin(PI2 * tt / T), 'De amplitude is de helft van het hoogteverschil.'], [nap + A * Math.sin(PI2 * tt / (thl / 60)), 'Van hoog- naar laagwater is een halve trillingstijd.']],
          tekenUitleg: 'Negatief betekent: onder NAP.',
          uitleg: H.uitw([`hoogteverschil ${dh.t} m`, `hoogwater → laagwater: ${thl} min`, `evenwichtsstand: ${H.f(nap, 2)} m t.o.v. NAP`], `hoogte om ${8 + uur}.${min ? min : '00'} uur`, [`<i>A</i> = ${dh.t} / 2 = ${H.f(A, 3)} m`, `½<i>T</i> = ${thl} min → <i>T</i> = ${2 * thl} min = ${H.f(T, 3)} uur`, `<i>t</i> = ${H.f(tt, 3)} uur na 8.00 uur`, `<i>u</i> = ${H.f(A, 3)} × sin(2π × ${H.f(tt, 3)} / ${H.f(T, 3)}) = ${H.f(A * Math.sin(PI2 * tt / T), 3)} m`, `hoogte = ${H.f(nap, 2)} + (${H.f(A * Math.sin(PI2 * tt / T), 3)}) = ${H.f(h, 3)} m t.o.v. NAP`]) }; } },
    { id: 'g-ecg', titel: 'Hartslag uit een ECG', steun: ['b-aantal'], gen(H) {
        const vp = H.kies([25, 50]), hok = 5, n = H.int(3, 6), hart = H.int(55, 110); const T = 60 / hart, hokjes = Math.round(n * T * vp / hok * 2) / 2, Tr = hokjes * hok / vp / n, f = 1 / Tr;
        return { tekst: `Bij een ECG wordt het papier met een snelheid van ${vp} mm s⁻¹ onder de pen door getrokken. Eén groot hokje is ${hok} mm. Je ziet dat ${n} hartslagen samen ${H.f(hokjes, 3).replace(/,0$/, '')} grote hokjes beslaan.<br>Bereken de frequentie waarmee het hart slaat.`, antw: f, dim: 'f', sig: 2, eenheid: 'Hz',
          valk: [[1 / (hokjes * hok / vp), 'Deel de tijd nog door het aantal hartslagen.'], [Tr, 'Dat is de trillingstijd.']],
          uitleg: H.uitw([`papiersnelheid ${vp} mm s⁻¹, 1 hokje = ${hok} mm`, `${n} slagen in ${H.f(hokjes, 3)} hokjes`], '<i>f</i>', [`Eén hokje duurt ${hok} / ${vp} = ${H.f(hok / vp, 2)} s`, `${n}<i>T</i> = ${H.f(hokjes, 3)} × ${H.f(hok / vp, 2)} = ${H.f(hokjes * hok / vp, 3)} s → <i>T</i> = ${H.f(Tr, 3)} s`, `<i>f</i> = 1/<i>T</i> = ${H.f(f, 3)} Hz (dat is ${Math.round(f * 60)} slagen per minuut)`]) }; } },
    { id: 'g-stemvork', titel: 'Afgelegde weg van een stemvork', steun: ['b-T'], gen(H) {
        const f = H.kies([256, 384, 440, 512]), A = H.n(0.15, 0.40, 2), t = H.n(3.0, 8.0, 2); const n = f * t.v, s = n * 4 * A.v / 1000;
        return { tekst: `Een stemvork met een frequentie van ${f} Hz trilt ${t.t} s als je hem aanslaat. De gemiddelde amplitude van een uiteinde is ${A.t} mm.<br>Bereken de totale afstand die één uiteinde na de aanslag aflegt.`, antw: s, dim: 'L', sig: 2, eenheid: 'm',
          valk: [[n * 2 * A.v / 1000, 'In één trilling legt het uiteinde 4<i>A</i> af, niet 2<i>A</i>.'], [n * A.v / 1000, 'In één trilling legt het uiteinde 4<i>A</i> af, niet <i>A</i>.']],
          uitleg: H.uitw([`<i>f</i> = ${f} Hz, <i>t</i> = ${t.t} s`, `<i>A</i> = ${A.t} mm`], '<i>s</i>', [`Aantal trillingen = <i>f</i> × <i>t</i> = ${f} × ${t.t} = ${H.f(n, 3)}`, `Per trilling: 4<i>A</i> = ${H.f(4 * A.v, 2)} mm`, `<i>s</i> = ${H.f(n, 3)} × ${H.f(4 * A.v, 2)} = ${H.f(s * 1000, 3)} mm = ${H.f(s, 3)} m`]) }; } },
    { id: 'g-kolibrie', titel: 'Snelheid van een vleugeltip', steun: ['b-T'], gen(H) {
        const f = H.int(40, 90), A = H.n(5.0, 9.0, 2), fac = 1.5; const T = 1 / f, vg = 4 * A.v / 100 / T, vm = fac * vg;
        return { tekst: `Een kolibrie hangt stil voor een bloem. Je hoort een zoemtoon van ${f} Hz door het trillen van de vleugels. De amplitude van de vleugeltip is ${A.t} cm.<br>De maximale snelheid van de vleugeltip is ongeveer anderhalf keer de gemiddelde snelheid.<br>Bereken de maximale snelheid van de vleugeltip.`, antw: vm, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[vg, 'Dat is de gemiddelde snelheid. De maximale snelheid is 1,5 keer zo groot.'], [fac * 2 * A.v / 100 * f, 'In één trilling legt de tip 4<i>A</i> af.']],
          uitleg: H.uitw([`<i>f</i> = ${f} Hz, <i>A</i> = ${A.t} cm`, '<i>v</i><sub>max</sub> ≈ 1,5 × <i>v</i><sub>gem</sub>'], '<i>v</i><sub>max</sub>', [`<i>T</i> = 1/<i>f</i> = ${H.f(T, 3)} s`, `In één trilling: 4<i>A</i> = ${H.f(4 * A.v, 2)} cm = ${H.f(4 * A.v / 100, 2)} m`, `<i>v</i><sub>gem</sub> = ${H.f(4 * A.v / 100, 2)} / ${H.f(T, 3)} = ${H.f(vg, 3)} m s⁻¹`, `<i>v</i><sub>max</sub> = 1,5 × ${H.f(vg, 3)} = ${H.f(vm, 3)} m s⁻¹`]) }; } },
    { id: 'g-wanneer', titel: 'Wanneer is de uitwijking voor het eerst …?', steun: ['b-uit'], gen(H) {
        const A = H.n(2.0, 6.0, 2), T = H.n(0.40, 3.0, 2), r = H.kies([0.3, 0.4, 0.5, 0.6, 0.7, 0.8]); const u = Math.round(r * A.v * 10) / 10, t = T.v / PI2 * Math.asin(u / A.v);
        return { tekst: `Een massa trilt harmonisch met een amplitude van ${A.t} cm en een trillingstijd van ${T.t} s. Op <i>t</i> = 0 s gaat de massa vanuit de evenwichtsstand omhoog.<br>Bereken op welk tijdstip de uitwijking voor het eerst ${H.f(u, 2)} cm is. ${rad}`, antw: t, dim: 't', sig: 2, eenheid: 's',
          valk: [[T.v / 360 * Math.asin(u / A.v) * 180 / Math.PI, 'Je rekende met graden. Zet je rekenmachine op radialen.'], [T.v / 2 - t, 'Dat is de tweede keer (op de terugweg naar beneden).']],
          uitleg: H.uitw([`<i>A</i> = ${A.t} cm, <i>T</i> = ${T.t} s`, `<i>u</i> = ${H.f(u, 2)} cm`], '<i>t</i>', [`${H.f(u, 2)} = ${A.t} × sin(2π<i>t</i> / ${T.t})`, `sin(2π<i>t</i>/<i>T</i>) = ${H.f(u, 2)} / ${A.t} = ${H.f(u / A.v, 3)}`, `2π<i>t</i>/<i>T</i> = sin⁻¹(${H.f(u / A.v, 3)}) = ${H.f(Math.asin(u / A.v), 3)} rad`, `<i>t</i> = ${H.f(Math.asin(u / A.v), 3)} × ${T.t} / 2π = ${H.f(t, 3)} s`]) }; } },
    { id: 'g-schip', titel: 'Frequentie van een schommelschip', steun: ['b-aantal'], gen(H) {
        const T = H.kies([4, 5, 6, 8]), A = H.kies([4, 5, 6]), tmax = T * 2;
        const fig = W.ut({ A, T, tmax, tstap: 0.5, telke: 2, ystap: 0.5, yelke: 2, ymax: 8, ylab: 'u (m)' });
        const t1 = H.kies([1.5, 1.75]) * T, f = 1 / T;
        return { tekst: `In een pretpark schommelt een schip heen en weer. Hiernaast staat het (<i>u</i>,<i>t</i>)-diagram van het midden van het schip.<br>Bepaal de frequentie van de trilling.`, fig, antw: f, dim: 'f', sig: 2, eenheid: 'Hz', marge: 0.04,
          valk: [[T, 'Dat is de trillingstijd.'], [2 / T, 'Een hele trilling is van top tot top.']],
          uitleg: H.uitw(['(<i>u</i>,<i>t</i>)-diagram'], '<i>f</i>', [`Aflezen: 2 trillingen in ${tmax} s → <i>T</i> = ${T} s`, `<i>f</i> = 1/<i>T</i> = ${H.f(f, 3)} Hz`]) }; } },
    /* VWO-EXTRA */
    { id: 'g-tweetonen', titel: 'Hoe vaak vallen twee tonen samen?', steun: ['b-T'], gen(H) {
        const f1 = H.kies([200, 300, 400, 500]), k = H.kies([[3, 2], [4, 3], [5, 4], [5, 3]]); const f2 = f1 * k[0] / k[1], T = k[1] / f1;
        return { tekst: `Twee tonen beginnen op <i>t</i> = 0 s allebei in de evenwichtsstand, omhoog. De ene toon heeft een frequentie van ${f1} Hz, de andere ${H.f(f2, 3)} Hz.<br>Bereken na hoeveel tijd ze voor het eerst weer allebei tegelijk vanuit de evenwichtsstand omhoog gaan.`, antw: T, dim: 't', sig: 2, eenheid: 'ms',
          valk: [[1 / f1, 'Dan heeft alleen de eerste toon een hele trilling gemaakt.'], [1 / f2, 'Dan heeft alleen de tweede toon een hele trilling gemaakt.']],
          uitleg: H.uitw([`<i>f</i>₁ = ${f1} Hz, <i>f</i>₂ = ${H.f(f2, 3)} Hz`], '<i>t</i>', [`<i>T</i>₁ = 1/${f1} = ${H.f(1000 / f1, 3)} ms; <i>T</i>₂ = 1/${H.f(f2, 3)} = ${H.f(1000 / f2, 3)} ms`, `Beide tonen moeten een geheel aantal trillingen hebben gemaakt: <i>f</i>₂/<i>f</i>₁ = ${k[0]}/${k[1]}`, `Na ${k[1]} trillingen van toon 1 en ${k[0]} trillingen van toon 2: <i>t</i> = ${k[1]} × ${H.f(1000 / f1, 3)} = ${H.f(T * 1000, 3)} ms`]) }; } }
    /* /VWO-EXTRA */
  ]}
  ]
};
W.schoon(window.OEFENSETS['v4h4-1']);
})();
