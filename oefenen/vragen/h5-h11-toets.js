/* Individueel oefenen – HAVO 5 · H11 Zonnestelsel en heelal · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde opgaven over het hele
   hoofdstuk (hieronder, naar Polaris havo Toets A: Bellatrix en de superaarde GJ1214b, en de toetsvoorbereiding: satelliet om een
   planetoïde, ster S2 om het zwarte gat, Andromeda, uitdijend heelal en oerknal). Dopplerformule met de formule in de vraag.
   Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H5H11, { P, G, sci, k, KW, LJ, C, JR, RZON, MZON } = K;
const D = 86400;

window.OEFENSETS['h5h11-toets'] = K.schoon({
  type: 'toets',
  titel: 'Toets hoofdstuk 11 – Zonnestelsel en heelal',
  boek: 'Polaris havo 5, hoofdstuk 11',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en BiNaS bij de hand.',
  delen: [
    { par: 'h5h11-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h5h11-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h5h11-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h5h11-4', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-bellatrix-km', titel: 'Bellatrix: afstand in kilometer', punten: 2, gen(H) {
        const d = H.n(150, 450, 5), x = d.v * LJ / 1000;
        return { tekst: `De ster Bellatrix in het sterrenbeeld Orion staat op ${d.t} lichtjaar van de aarde.<br>Bereken deze afstand in kilometer. Zoek de waarde van een lichtjaar op in BiNaS tabel 5.`, antw: x * 1000, dim: 'L', sig: 4, eenheid: 'km', marge: 0.01,
          valk: [[d.v * LJ, 'Reken meter om naar kilometer.']],
          uitleg: H.uitw([`<i>d</i> = ${d.t} lichtjaar`, '1 lichtjaar = 9,461·10¹⁵ m (BiNaS 5)'], '<i>d</i> in km', [`<i>d</i> = ${d.t} × 9,461·10¹⁵ = ${sci(x * 1000, 4)} m = ${sci(x, 4)} km`]) }; } },
    { id: 'c-bellatrix-T', titel: 'Bellatrix: temperatuur', punten: 3, gen(H) {
        const l = H.int(110, 160), T = KW / (l * 1e-9);
        return { tekst: `Het continue spectrum van de ster Bellatrix heeft een maximale intensiteit bij een golflengte van ${l} nm.<br>Bereken de temperatuur aan het oppervlak van Bellatrix. Zoek de constante van Wien op in BiNaS tabel 7A.`, antw: T, dim: 'temp', sig: 3, eenheid: 'K',
          valk: [[KW / l, 'Reken nm om naar m.'], [T - 273, 'Gevraagd is de temperatuur in kelvin.']],
          uitleg: H.uitw([`λ<sub>max</sub> = ${l} nm = ${l}·10⁻⁹ m`, '<i>k</i><sub>W</sub> = 2,898·10⁻³ m K'], '<i>T</i>', ['λ<sub>max</sub>·<i>T</i> = <i>k</i><sub>W</sub>', `<i>T</i> = 2,898·10⁻³ / ${l}·10⁻⁹ = ${sci(T, 3)} K`]) }; } },
    { id: 'c-bellatrix-v', titel: 'Bellatrix: snelheid uit de roodverschuiving', punten: 3, gen(H) {
        const l0 = 667.82, dl = H.int(3, 9) / 100, lm = l0 + dl, v = dl / l0 * C;
        return { tekst: `In het spectrum van een ster ligt een heliumlijn bij ${k(lm, 2)} nm. Op aarde ligt deze lijn bij ${k(l0, 2)} nm. Voor de snelheid <i>v</i> waarmee de ster van ons af beweegt geldt: <i>v</i>/<i>c</i> = Δλ/λ, met λ de golflengte op aarde.<br>Bereken de snelheid van de ster in km s⁻¹. Zoek <i>c</i> op in BiNaS tabel 7A.`, antw: v, dim: 'v', sig: 2, eenheid: 'km s⁻¹',
          valk: [[lm / l0 * C, 'Δλ is het verschil tussen beide golflengtes.']],
          uitleg: H.uitw([`λ<sub>ster</sub> = ${k(lm, 2)} nm, λ = ${k(l0, 2)} nm`, '<i>c</i> = 2,998·10⁸ m s⁻¹'], '<i>v</i>', [`Δλ = ${k(lm, 2)} − ${k(l0, 2)} = ${k(dl, 2)} nm`, `<i>v</i> = <i>c</i>·Δλ/λ = 2,998·10⁸ × ${k(dl, 2)} / ${k(l0, 2)} = ${sci(v, 3)} m s⁻¹ = ${H.f(v / 1000, 2)} km s⁻¹`]) }; } },
    { id: 'c-bellatrix-rot', titel: 'Bellatrix: draaiing om de eigen as', punten: 3, gen(H) {
        const v = H.int(40, 70), f = H.n(4.0, 7.0, 3), R = f.v * RZON, T = 2 * Math.PI * R / (v * 1e3);
        return { tekst: `Een ster draait om haar eigen as. Op de evenaar van de ster is de snelheid ${v} km s⁻¹. De straal van de ster is ${f.t} keer zo groot als de straal van de zon.<br>Bereken hoeveel dagen de ster over één omwenteling doet. Zoek de straal van de zon op in BiNaS tabel 32C.`, antw: T, dim: 't', sig: 2, eenheid: 'dag',
          valk: [[2 * Math.PI * R / v, 'Reken km s⁻¹ om naar m s⁻¹.'], [Math.PI * R / (v * 1e3), 'De omtrek is 2π<i>r</i>.']],
          uitleg: H.uitw([`<i>v</i> = ${v} km s⁻¹ = ${v}·10³ m s⁻¹`, `<i>R</i> = ${f.t} × 6,957·10⁸ = ${sci(R, 3)} m`], '<i>T</i> in dagen', [`<i>v</i> = 2π<i>r</i>/<i>T</i> → <i>T</i> = 2π<i>r</i>/<i>v</i> = 2π × ${sci(R, 3)} / ${v}·10³ = ${sci(T, 3)} s`, `= ${sci(T, 3)} / 86 400 = ${H.f(T / D, 2)} dagen`]) }; } },
    { id: 'c-gj-straal', titel: 'Superaarde: straal van de planeet', punten: 3, gen(H) {
        const A = H.n(5.0, 8.0, 4), pct = H.n(1.20, 1.80, 3), Ap = A.v * 1e16 * pct.v / 100, r = Math.sqrt(Ap / Math.PI), x = r / P.Aarde.R;
        return { tekst: `Een exoplaneet schuift voor zijn ster langs. Het cirkelvormige aanzicht van de ster heeft een oppervlakte van ${A.t}·10¹⁶ m². Tijdens de bedekking wordt ${pct.t}% daarvan afgedekt door het cirkelvormige aanzicht van de planeet.<br>Bereken hoeveel keer zo groot de straal van de planeet is als de straal van de aarde (6,371·10⁶ m).`, antw: x, dim: '-', sig: 3,
          valk: [[Ap / P.Aarde.R ** 2, 'De oppervlakte van een cirkel is π<i>r</i>²: neem eerst de wortel.']],
          uitleg: H.uitw([`<i>A</i><sub>ster</sub> = ${A.t}·10¹⁶ m²`, `afgedekt: ${pct.t}%`], '<i>r</i><sub>planeet</sub>/<i>r</i><sub>aarde</sub>', [`<i>A</i><sub>planeet</sub> = ${pct.t}/100 × ${A.t}·10¹⁶ = ${sci(Ap, 3)} m²`, `<i>A</i> = π<i>r</i>² → <i>r</i> = √(${sci(Ap, 3)}/π) = ${sci(r, 3)} m`, `${sci(r, 3)} / 6,371·10⁶ = ${H.f(x, 3)}`]) }; } },
    { id: 'c-gj-g', titel: 'Superaarde: valversnelling', punten: 4, gen(H) {
        const fm = H.n(4.0, 9.0, 3), fr = H.n(1.8, 2.9, 3), M = fm.v * P.Aarde.M, r = fr.v * P.Aarde.R, g = G * M / r ** 2;
        return { tekst: `Een exoplaneet heeft een massa die ${fm.t} keer zo groot is als die van de aarde en een straal die ${fr.t} keer zo groot is als die van de aarde.<br>Bereken de valversnelling aan het oppervlak van de exoplaneet. Zoek de gegevens van de aarde op in BiNaS tabel 31 en <i>G</i> in tabel 7A.`, antw: g, dim: 'a', sig: 3, eenheid: 'm s⁻²',
          valk: [[G * M / r, 'Kwadrateer de straal.'], [9.81 * fm.v / fr.v, 'De valversnelling is omgekeerd evenredig met het kwadraat van de straal.']],
          uitleg: H.uitw([`<i>M</i> = ${fm.t} × 5,972·10²⁴ = ${sci(M, 3)} kg`, `<i>r</i> = ${fr.t} × 6,371·10⁶ = ${sci(r, 3)} m`], '<i>g</i>', ['<i>mg</i> = <i>GmM</i>/<i>r</i>² → <i>g</i> = <i>GM</i>/<i>r</i>²', `<i>g</i> = 6,674·10⁻¹¹ × ${sci(M, 3)} / (${sci(r, 3)})² = ${H.f(g, 3)} m s⁻²`]) }; } },
    { id: 'c-planetoide-v', titel: 'Satelliet om een planetoïde: baansnelheid', punten: 2, gen(H) {
        const r = H.int(15, 40), T = H.int(30, 70), v = 2 * Math.PI * r * 1e3 / (T * 3600), M = v * v * r * 1e3 / G;
        return { tekst: `Een satelliet beweegt om een planetoïde op een afstand van ${r} km en met een omlooptijd van ${T} uur.<br>Bereken de baansnelheid van de satelliet.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[2 * Math.PI * r / (T * 3600), 'Reken km om naar m.']],
          uitleg: H.uitw([`<i>r</i> = ${r} km = ${r}·10³ m`, `<i>T</i> = ${T} h = ${T * 3600} s`], '<i>v</i>', [`<i>v</i> = 2π<i>r</i>/<i>T</i> = 2π × ${r}·10³ / ${T * 3600} = ${H.f(v, 3)} m s⁻¹`]) };
      } },
    { id: 'c-planetoide-M', titel: 'Satelliet om een planetoïde: massa', punten: 4, gen(H) {
        const r = H.int(15, 40), T = H.int(30, 70), v = 2 * Math.PI * r * 1e3 / (T * 3600), M = v * v * r * 1e3 / G;
        return { tekst: `Een satelliet beweegt in een cirkelbaan om een planetoïde op een afstand van ${r} km en met een omlooptijd van ${T} uur.<br>Bereken de massa van de planetoïde. Bereken eerst de baansnelheid en gebruik daarna <i>F</i><sub>g</sub> = <i>F</i><sub>mpz</sub>. Zoek <i>G</i> op in BiNaS tabel 7A.`, antw: M, dim: 'm', sig: 2, eenheid: 'kg',
          valk: [[v * v * r / G, 'Reken km om naar m.']],
          uitleg: H.uitw([`<i>r</i> = ${r}·10³ m`, `<i>T</i> = ${T * 3600} s`], '<i>M</i>', [`<i>v</i> = 2π<i>r</i>/<i>T</i> = ${H.f(v, 3)} m s⁻¹`, '<i>GmM</i>/<i>r</i>² = <i>mv</i>²/<i>r</i> → <i>M</i> = <i>v</i>²<i>r</i>/<i>G</i>', `<i>M</i> = ${H.f(v, 3)}² × ${r}·10³ / 6,674·10⁻¹¹ = ${sci(M, 3)} kg`]) }; } },
    { id: 'c-s2-r', titel: 'De ster S2: baanstraal', punten: 2, gen(H) {
        const ld = H.n(4.5, 6.0, 2), Tj = H.n(14, 17, 3), r = ld.v * C * D, T = Tj.v * JR, v = 2 * Math.PI * r / T;
        return { tekst: `De ster S2 draait om het zwarte gat in het centrum van de Melkweg. De baanstraal is ${ld.t} lichtdagen. Een lichtdag is de afstand die het licht in één dag aflegt.<br>Bereken de baanstraal in meter. Zoek <i>c</i> op in BiNaS tabel 7A.`, antw: r, dim: 'L', sig: 2, eenheid: 'm',
          valk: [[ld.v * C * 3600, 'Een dag heeft 24 × 3600 s.']],
          uitleg: H.uitw([`${ld.t} lichtdag`, '<i>c</i> = 2,998·10⁸ m s⁻¹', '1 dag = 86 400 s'], '<i>r</i>', [`<i>r</i> = <i>c</i>·<i>t</i> = 2,998·10⁸ × ${ld.t} × 86 400 = ${sci(r, 3)} m`]) };
      } },
    { id: 'c-s2-v', titel: 'De ster S2: baansnelheid', punten: 3, gen(H) {
        const ld = H.n(4.5, 6.0, 2), Tj = H.n(14, 17, 3), r = ld.v * C * D, T = Tj.v * JR, v = 2 * Math.PI * r / T;
        return { tekst: `De ster S2 draait in een (bijna) cirkelvormige baan om het zwarte gat in het centrum van de Melkweg. De baanstraal is ${ld.t} lichtdagen (de afstand die het licht in één dag aflegt) en de omlooptijd is ${Tj.t} jaar (1 jaar = 3,156·10⁷ s).<br>Bereken de baansnelheid van S2. Bereken eerst de baanstraal in meter (<i>c</i> in BiNaS tabel 7A).`, antw: v, dim: 'v', sig: 2, eenheid: 'km s⁻¹',
          uitleg: H.uitw([`<i>r</i> = ${ld.t} lichtdag`, `<i>T</i> = ${Tj.t} jaar = ${sci(T, 3)} s`], '<i>v</i>', [`<i>r</i> = 2,998·10⁸ × ${ld.t} × 86 400 = ${sci(r, 3)} m`, `<i>v</i> = 2π<i>r</i>/<i>T</i> = 2π × ${sci(r, 3)} / ${sci(T, 3)} = ${sci(v, 3)} m s⁻¹ = ${sci(v / 1000, 3)} km s⁻¹`]) }; } },
    { id: 'c-andromeda', titel: 'Melkweg en Andromeda botsen', punten: 3, gen(H) {
        const d = H.n(2.3, 2.6, 2), v = H.int(250, 300), t = d.v * 1e22 / (v * 1e3);
        return { tekst: `De Andromedanevel staat op ${d.t}·10²² m van de Melkweg. Door de onderlinge zwaartekracht bewegen de twee sterrenstelsels met ${v} km s⁻¹ naar elkaar toe. Neem aan dat de snelheid constant blijft (1 jaar = 3,156·10⁷ s).<br>Bereken over hoeveel jaar de stelsels botsen.`, antw: t, dim: 't', sig: 2, eenheid: 'jaar',
          valk: [[d.v * 1e22 / v, 'Reken km s⁻¹ om naar m s⁻¹.']],
          uitleg: H.uitw([`<i>d</i> = ${d.t}·10²² m`, `<i>v</i> = ${v}·10³ m s⁻¹`], '<i>t</i> in jaar', [`<i>t</i> = <i>d</i>/<i>v</i> = ${d.t}·10²² / ${v}·10³ = ${sci(t, 3)} s`, `= ${sci(t, 3)} / 3,156·10⁷ = ${sci(t / JR, 3)} jaar`]) }; } },
    { id: 'c-heelal', titel: 'Uitdijend heelal en oerknal', punten: 1, gen(H) {
        const S = H.kies([
          { v: 'Welke uitspraak over het uitdijende heelal is <b>niet</b> juist?', o: ['Onze Melkweg zit in het midden van het heelal', 'Hoe verder een sterrenstelsel weg staat, hoe sneller het van ons af beweegt', 'In welke richting je ook kijkt, de verre sterrenstelsels bewegen van ons af', 'Er komt steeds meer ruimte in het heelal'], u: 'Vanuit elk sterrenstelsel zie je alle andere stelsels van je af bewegen (ballonmodel): de Melkweg is niet het middelpunt.' },
          { v: 'Welke uitspraak over de oerknal is <b>niet</b> juist?', o: ['Bij de oerknal zijn sterrenstelsels ontploft', 'De big bang is hetzelfde als de oerknal', 'Bij de oerknal zijn ruimte en tijd ontstaan', 'De oerknal was ongeveer 13,7 miljard jaar geleden'], u: 'Bij de oerknal begon alles vanuit één punt; er waren toen nog geen sterrenstelsels.' }]);
        return { mc: true, v: S.v, o: S.o, uitleg: S.u }; } }
  ]
});
})();
