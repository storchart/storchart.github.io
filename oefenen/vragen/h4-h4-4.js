/* Individueel oefenen – HAVO 4 · H4 Trillingen en golven · §4.4 Lopende golven
   Bron: Polaris natuurkunde havo 4, blz. 128–133 (opgaven 35–45). Gebruikt window.H4H4 en window.V4H4 (laad h4-h4-1.js eerder).
   HAVO-niveau: v = λ/T = λf, golf in een koord (kop, momentopname), elektromagnetische golven en lichtsnelheid.
   Geen faseverschil en geen dopplereffect (staan niet in het havo-boek). Geluidssnelheid zelf opzoeken in BiNaS 15A,
   lichtsnelheid in 7A. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H4, W = K.W, V = W.V, PI2 = W.TWEEPI;
const temps = ['0', '20', '40'];

window.OEFENSETS['h4h4-4'] = {
  titel: '§4.4 Lopende golven',
  boek: 'Polaris havo 4, §4.4 (blz. 128–129)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Lopende golf, transversaal en longitudinaal, golflengte, v = λf, kop van een golf, (u,x)-diagram en elektromagnetische golven.',
    items: K.neem('v4h4-4', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't06', 't07', 't08', 't11', 't15']).concat([
    { id: 'h01', v: 'Hoeveel golflengtes legt een golf af in één trillingstijd van de bron?', o: ['Eén golflengte', 'Een halve golflengte', 'Twee golflengtes', 'Dat hangt af van de amplitude'], a: 0, uitleg: 'In één trillingstijd ontstaat er één golf: de golf legt één golflengte af. Daarom <i>v</i> = λ/<i>T</i>.' },
    { id: 'h02', v: 'In een koord zijn 2,5 golflengtes te zien tussen de bron en de kop. Hoeveel trillingen heeft de bron uitgevoerd?', o: ['2,5', '5', '1,25', '2'], a: 0, uitleg: 'Elke trilling van de bron geeft één golflengte: 2,5 golflengtes = 2,5 trillingen.' },
    { id: 'h03', v: 'Wat is licht voor soort golf?', o: ['Een elektromagnetische golf', 'Een longitudinale geluidsgolf', 'Een watergolf', 'Een staande golf'], a: 0, uitleg: 'Licht is een elektromagnetische golf, net als radiogolven en microgolven.' },
    { id: 'h04', v: 'Wat is het grote verschil tussen elektromagnetische golven en geluidsgolven?', o: ['Elektromagnetische golven hebben geen tussenstof nodig', 'Geluidsgolven hebben geen tussenstof nodig', 'Elektromagnetische golven hebben geen frequentie', 'Geluidsgolven hebben geen golflengte'], a: 0, uitleg: 'Elektromagnetische golven bewegen ook door vacuüm. Geluid heeft lucht of een andere stof nodig.' },
    { id: 'h05', v: 'Hoe groot is de lichtsnelheid in vacuüm?', o: ['3,00·10⁸ m s⁻¹', '343 m s⁻¹', '3,00·10⁵ m s⁻¹', '3,00·10⁶ m s⁻¹'], a: 0, fb: [null, 'Dat is de geluidssnelheid in lucht bij 20 °C.', 'Dat is in km s⁻¹, niet in m s⁻¹.', 'Een factor 100 te klein.'], uitleg: '<i>c</i> = 3,00·10⁸ m s⁻¹ (BiNaS tabel 7A).' },
    { id: 'h06', v: 'Welke golven zijn <b>geen</b> elektromagnetische golven?', o: ['Geluidsgolven', 'Radiogolven', 'Microgolven', 'Lichtgolven'], a: 0, uitleg: 'Radiogolven, microgolven en licht zijn elektromagnetisch; geluid is een trilling van een stof.' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Rekenen met v = λf, geluidssnelheid en lichtsnelheid opzoeken in BiNaS, looptijd van geluid, golflengte aflezen.',
    templates: K.neem('v4h4-4', 'basis', ['b-v', 'b-lambda', 'b-radio', 'b-lambdaaf']).concat([
    { id: 'b-looptijd', titel: 'Hoe lang doet geluid over een afstand?', gen(H) {
        const T = H.kies(temps), s = H.n(2.0, 900, 3); const v = W.VLUCHT[T], t = s.v / v;
        return { tekst: `Je staat ${s.t} m van een geluidsbron. De temperatuur is ${W.graden(+T)}.<br>Bereken hoe lang het geluid erover doet om bij je te komen. Zoek de geluidssnelheid op in ${W.T15A}.`, antw: t, dim: 't', sig: 3, eenheid: t < 1 ? 'ms' : 's',
          valk: [[s.v * v, '<i>v</i> = <i>s</i>/<i>t</i> → <i>t</i> = <i>s</i>/<i>v</i>.'], [s.v / 343, 'Let op de temperatuur: bij ' + W.graden(+T) + ' is de geluidssnelheid anders.']],
          uitleg: H.uitw([`<i>s</i> = ${s.t} m`, `${W.T15A}: lucht bij ${W.KELVIN(+T)} K → <i>v</i> = ${v} m s⁻¹`], '<i>t</i>', [`<i>v</i> = <i>s</i>/<i>t</i> → <i>t</i> = <i>s</i>/<i>v</i> = ${s.t} / ${v} = ${H.f(t, 3)} s`]) }; } },
    { id: 'b-kop', titel: 'Hoe lang loopt de golf al?', gen(H) {
        const f = H.n(0.50, 8.0, 2), n = H.kies([1.25, 1.5, 1.75, 2.25, 2.5, 2.75, 3.5]); const T = 1 / f.v, t = n * T;
        return { tekst: `Een bron brengt een koord in trilling met een frequentie van ${f.t} Hz. Tussen de bron en de kop van de golf zie je ${String(n).replace('.', ',')} golflengtes.<br>Bereken hoe lang de bron al trilt.`, antw: t, dim: 't', sig: f.s, eenheid: 's',
          valk: [[n / T, 'Eerst <i>T</i> = 1/<i>f</i>; daarna <i>t</i> = aantal trillingen × <i>T</i>.'], [T, 'Dat is één trillingstijd.']],
          uitleg: H.uitw([`<i>f</i> = ${f.t} Hz`, `${String(n).replace('.', ',')} golflengtes = ${String(n).replace('.', ',')} trillingen`], '<i>t</i>', [`<i>T</i> = 1/<i>f</i> = ${H.f(T, 3)} s`, `<i>t</i> = ${String(n).replace('.', ',')} × ${H.f(T, 3)} = ${H.f(t, 3)} s`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Soorten golven, begin van de bron, bewegingsrichting van punten, geluid en licht, noisecancelling.',
    items: K.neem('v4h4-4', 'uitleg', ['u02', 'u03',
      ['u04', { o1: ['Het vertraagde geluid heeft een dal waar het gewone geluid een berg heeft', 'Het vertraagde geluid is harder en drukt het gewone geluid daardoor weg', 'Het vertraagde geluid heeft een andere frequentie dan het gewone geluid'], o2: ['Berg en dal heffen elkaar op, zodat je trommelvlies bijna niet beweegt', 'Een vertraagde golf heeft energie verloren en is altijd zwakker', 'Het oor hoort maar één golf tegelijk, en dat is altijd de sterkste van de twee'], uitleg: 'Een halve trillingstijd later is een berg een dal geworden. Bij gelijke amplitude heffen ze elkaar op.' }],
      'u05', 'u06', 'u07', 'u08']).concat([
    { id: 'h-onweer', type: 'twee', v: 'Bij onweer zie je de bliksem eerder dan dat je de donder hoort.<br><b>Waardoor?</b>', o1: ['Licht gaat veel sneller dan geluid', 'Geluid wordt onderweg tegengehouden', 'De donder ontstaat later dan de bliksem'], a1: 0,
      o2: ['Licht gaat met 3,00·10⁸ m s⁻¹, geluid met ongeveer 343 m s⁻¹', 'Licht heeft een veel grotere frequentie dan geluid en gaat daardoor sneller', 'Licht is een longitudinale golf'], a2: 0, uitleg: 'Bliksem en donder ontstaan tegelijk. Het licht is er (bijna) meteen, het geluid doet ongeveer 3 s over 1 km.' },
    { id: 'h-vacuum', type: 'twee', v: 'Een astronaut in de ruimte praat met zijn collega op aarde via de radio.<br><b>Kan hij ook gewoon roepen naar een collega die naast hem buiten het ruimtestation zweeft (zonder radio)?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Geluid heeft een tussenstof nodig en in de ruimte is vacuüm', 'Geluid gaat in de ruimte zo snel dat je oor het niet meer hoort', 'De golflengte van geluid is in vacuüm te groot voor je oor'], a2: 0, uitleg: 'Zonder lucht kan geluid zich niet voortplanten. Radiogolven zijn elektromagnetisch en gaan wél door vacuüm.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Golf in een koord, golfsnelheid uit het (u,t)-diagram van een punt, geluidssnelheid meten met twee microfoons en een ultrasone puls.',
    templates: K.neem('v4h4-4', 'gevorderd', [['g-koord', { steun: ['b-lambdaaf', 'b-v'] }], 'g-punt']).concat([
    { id: 'g-micro', titel: 'Geluidssnelheid meten met twee microfoons', steun: ['b-v'], gen(H) {
        const d = H.kies([40, 50, 60, 70, 80]), v = H.kies([330, 340, 345, 350]); const dt = d / 100 / v;
        const dtr = Math.round(dt * 1e4) / 10, vb = d / 100 / (dtr / 1000);
        return { tekst: `Twee microfoons staan op één lijn met een luidspreker; de tweede microfoon staat ${d} cm verder weg dan de eerste. Op het scherm zie je dat dezelfde piek de tweede microfoon ${H.f(dtr, 2)} ms later bereikt.<br>Bereken de geluidssnelheid.`, antw: vb, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[d / dtr, 'Reken cm om naar m en ms om naar s.'], [vb / 2, 'Het geluid hoeft de afstand maar één keer af te leggen.']],
          uitleg: H.uitw([`Δ<i>s</i> = ${d} cm = ${H.f(d / 100, 2)} m`, `Δ<i>t</i> = ${H.f(dtr, 2)} ms = ${H.f(dtr / 1000, 2)} s`], '<i>v</i>', [`<i>v</i> = Δ<i>s</i>/Δ<i>t</i> = ${H.f(d / 100, 2)} / ${H.f(dtr / 1000, 2)} = ${H.f(vb, 3)} m s⁻¹`]) }; } },
    { id: 'g-puls', titel: 'Ultrasone puls', steun: ['b-lambda'], gen(H) {
        const f = H.kies([25, 30, 40, 50]), tp = H.kies([200, 300, 500, 700, 800]), wat = H.kies(['n', 'lam']); const n = f * 1000 * tp * 1e-6, lam = 343 / (f * 1000);
        return { tekst: `Een parkeersensor zendt pulsjes ultrasoon geluid uit met een frequentie van ${f} kHz. Eén pulsje duurt ${tp} µs. De temperatuur is 20 °C.<br>${wat === 'n' ? 'Bereken hoeveel trillingen er in één pulsje zitten.' : `Bereken de golflengte van het geluid. Zoek de geluidssnelheid op in ${W.T15A}.`}`, antw: wat === 'n' ? n : lam, dim: wat === 'n' ? '-' : 'L', sig: 2, eenheid: wat === 'n' ? undefined : 'mm',
          valk: wat === 'n' ? [[n * 1000, 'Reken µs om naar s: 1 µs = 10⁻⁶ s.'], [tp / f, 'Aantal trillingen = <i>f</i> × <i>t</i>.']] : [[343 / f, 'Reken kHz om naar Hz.']],
          uitleg: wat === 'n' ? H.uitw([`<i>f</i> = ${f} kHz = ${f}·10³ Hz`, `<i>t</i> = ${tp} µs = ${tp}·10⁻⁶ s`], 'aantal trillingen', [`In 1 s: ${f}·10³ trillingen`, `In ${tp} µs: ${f}·10³ × ${tp}·10⁻⁶ = ${H.f(n, 3)} trillingen`]) : H.uitw([`<i>f</i> = ${f} kHz = ${f}·10³ Hz`, `${W.T15A}: <i>v</i> = 343 m s⁻¹ (293 K)`], 'λ', [`λ = <i>v</i>/<i>f</i> = 343 / ${f}·10³ = ${H.f(lam, 3)} m = ${H.f(lam * 1000, 3)} mm`]) }; } },
    { id: 'g-kopP', titel: 'Hoe lang trilt punt P al?', steun: ['b-kop'], gen(H) {
        const lam = H.kies([0.40, 0.50, 0.80, 1.0]), f = H.kies([1.0, 2.0, 2.5, 4.0]), nk = H.kies([2.25, 2.75, 3.25]), np = H.kies([0.75, 1.25, 1.5]);
        const xk = nk * lam, xp = xk - np * lam, T = 1 / f, tP = np * T;
        const fig = W.ux({ A: 3, T, lam, t: nk * T, xmax: Math.ceil((xk + 0.2) * 10) / 10, xstap: 0.05, xelke: 2, ystap: 1, yelke: 2, ymax: 5, xlab: 'x (m)', punten: [[xp, 3 * Math.sin(PI2 * (nk - xp / lam)), 'P']] });
        return { tekst: `De bron van een golf in een koord zit bij <i>x</i> = 0 en trilt met een frequentie van ${H.f(f, 2)} Hz. Hiernaast zie je een momentopname. Punt P ligt bij <i>x</i> = ${H.f(xp, 3)} m.<br>Bepaal hoe lang punt P al aan het trillen is.`, fig, antw: tP, dim: 't', sig: 2, eenheid: 's', marge: 0.05,
          valk: [[nk * T, 'Dat is hoe lang de bron al trilt. P begon pas te trillen toen de golf bij P aankwam.'], [(nk - np) * T, 'Dat is de tijd die de golf nodig had om P te bereiken.']],
          uitleg: H.uitw([`<i>f</i> = ${H.f(f, 2)} Hz`, 'momentopname'], 'hoe lang P al trilt', [`Aflezen: λ = ${H.f(lam, 2)} m, de kop zit bij <i>x</i> = ${H.f(xk, 3)} m`, `Tussen P en de kop: (${H.f(xk, 3)} − ${H.f(xp, 3)}) / ${H.f(lam, 2)} = ${H.f(np, 3)} golflengtes, dus P heeft ${H.f(np, 3)} trillingen gemaakt`, `<i>T</i> = 1/<i>f</i> = ${H.f(T, 3)} s → <i>t</i> = ${H.f(np, 3)} × ${H.f(T, 3)} = ${H.f(tP, 3)} s`]) }; } }
  ])}
  ]
};
W.schoon(window.OEFENSETS['h4h4-4']);
})();
