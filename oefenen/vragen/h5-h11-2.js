/* Individueel oefenen – HAVO 5 · H11 Zonnestelsel en heelal · §11.2 Waarnemen van de ruimte
   Bron: Polaris natuurkunde havo 5, blz. 166–171 (theorie blz. 166–167, voorbeeld 1, opgaven 16–29).
   Wet van Wien (k_W staat in de havo-theorie, dus in de vraag), lichtjaar, gravitatiewet van Newton en g = GM/r² (voorbeeld 1).
   Vragen en sjablonen uit v6-h14-1.js (Wien) en v6-h13-1/2.js (lichtjaar, gravitatie) via H5H11.neem, zonder de vwo-stof
   (geen gravitatieversnelling a_g, geen getijdenberekening, geen Stefan-Boltzmann). BiNaS zelf opzoeken: 5, 7A, 31, 32C. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H5H11, { P, G, sci, k, KW, KWT } = K;

window.OEFENSETS['h5h11-2'] = K.schoon({
  titel: '§11.2 Waarnemen van de ruimte',
  boek: 'Polaris havo 5, §11.2 (blz. 166–167)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Temperatuur en kleur van sterren, wet van Wien, lichtjaar, gravitatiewet van Newton en de valversnelling.',
    items: K.neem('v6h14-1', 'theorie', ['t09',
      ['t10', { v: 'In figuur 11.7 van het boek staat het spectrum van de straling van sterren. Wat staat daarin uitgezet?', o: ['De intensiteit van de uitgezonden straling tegen de golflengte', 'De golflengte van de uitgezonden straling tegen de tijd', 'De intensiteit van de straling tegen de afstand tot de ster', 'De energie tegen de tijd'], uitleg: 'In het spectrum van de uitgezonden straling staat de intensiteit uitgezet tegen de golflengte. Een ster zendt straling met veel golflengtes uit.' }],
      ['t11', { v: 'Hoe verschuift de piek in het spectrum van een ster als de ster heter is?', fb: [null, 'Bij een hetere ster ligt de piek bij een kleinere golflengte.', 'De top ligt bij λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i>.', 'Er is altijd een piek.'] }],
      't12', 't13', 't14', 't15', 't16'])
    .concat(K.neem('v6h13-1', 'theorie', ['t24'], 'l-'))
    .concat(K.neem('v6h13-2', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't06', 't07', 't08', 't09', 't10', 't13', 't16'], 'n-'))
    .concat([
    { id: 'h01', v: 'Waarom kijk je terug in de tijd als je naar een verre ster kijkt?', o: ['Het licht is lang onderweg geweest; je ziet de ster zoals hij was toen het licht vertrok', 'Verre sterren bewegen veel langzamer dan de aarde; daardoor loopt de tijd daar achter', 'Het licht wordt onderweg ouder en roder', 'Verre sterren zijn altijd veel ouder dan de zon; hun licht is daardoor ook ouder en zwakker'], a: 0, uitleg: 'Licht van een ster op 497 lichtjaar is 497 jaar onderweg. Hoe verder je kijkt, hoe verder je terugkijkt in de tijd.' },
    { id: 'h02', v: 'Waar hangt de kleur van een ster van af?', o: ['Van de temperatuur aan het oppervlak', 'Van de afstand tot de aarde', 'Van de massa van de planeten eromheen', 'Van de grootte van de ster'], a: 0, uitleg: 'De kleur hangt af van de (effectieve) temperatuur aan het oppervlak: rode sterren zijn koeler, blauwe sterren heter.' },
    { id: 'h03', v: 'Hoe heet de aantrekkingskracht tussen de zon en de aarde?', o: ['Gravitatiekracht', 'Middelpuntvliedende kracht', 'Elektrische kracht', 'Lorentzkracht'], a: 0, uitleg: 'De aantrekkingskracht tussen alles wat massa heeft, heet gravitatiekracht (bij de aarde ook zwaartekracht).' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Wet van Wien, lichtjaar en lichttijd, gravitatiekracht en valversnelling.',
    templates: K.neem('v6h14-1', 'basis', ['b-wien-l', 'b-wien-T', 'b-wien-C'])
    .concat(K.neem('v6h13-1', 'basis', ['b-lj-m', 'b-lichttijd', 'b-lichtdag']))
    .concat(K.neem('v6h13-2', 'basis', ['b-Fg', 'b-Fg-hemel', 'b-g', 'b-Fz']))
  },

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Temperatuur en kleur, terugkijken in de tijd, radiotelescopen, gravitatiekracht en afstand.',
    items: K.neem('v6h14-1', 'uitleg', ['u01', 'u02', 'u03', 'u04', 'u12'])
    .concat(K.neem('v6h13-2', 'uitleg', ['u01', 'u02', 'u03', 'u04',
      ['u05', { o2: ['Op 400 km hoogte is de gravitatiekracht nog bijna even groot; het ISS en de astronauten vallen samen rond de aarde', 'Boven de dampkring is er geen lucht en dus ook geen zwaartekracht; daardoor blijft alles in het ISS op zijn plaats zweven', 'Op 400 km hoogte heft de gravitatiekracht van de maan die van de aarde precies op; daardoor is de resultante nul', 'Het ISS schermt de gravitatiekracht af'], uitleg: 'Op 400 km hoogte is de afstand tot het middelpunt van de aarde maar ongeveer 6 % groter dan aan het oppervlak: de gravitatiekracht is nog ongeveer 89 % van die op aarde. De astronauten en het ISS vallen samen rond de aarde; daardoor zweven ze.' }],
      ['u07', { uitleg: 'Bij <i>mg</i> = <i>GmM</i>/<i>r</i>² valt <i>m</i> weg: <i>g</i> = <i>GM</i>/<i>r</i>² hangt alleen af van de massa en de straal van de maan. Zonder lucht vallen hamer en veer dus even snel.' }],
      'u10'], 'n-'))
    .concat([
    { id: 'h-supernova', type: 'twee', v: 'Betelgeuze staat op 497 lichtjaar van de aarde. Stel dat Betelgeuze vandaag ontploft als supernova.<br><b>Wanneer zien we dat op aarde?</b>', o1: ['Over 497 jaar', 'Meteen', 'Over 497 dagen'], a1: 0,
      o2: ['Een lichtjaar is de afstand die het licht in een jaar aflegt, dus het licht is 497 jaar onderweg', 'Licht gaat zo snel dat het geen tijd nodig heeft, dus we zien de ontploffing op hetzelfde moment', 'Een lichtjaar is de tijd die het licht nodig heeft om één jaar te reizen', 'Een lichtjaar is de afstand die het licht in een dag aflegt, dus het licht is 497 dagen onderweg'], a2: 0,
      fb1: [null, 'Het licht heeft tijd nodig om de afstand af te leggen.', 'Een lichtjaar is de afstand die het licht in een jaar aflegt, niet in een dag.'], fb2: [null, 'Licht heeft een eindige snelheid: 3,00·10⁸ m s⁻¹.', 'Een lichtjaar is een afstand, geen tijd.', 'Licht legt in een jaar één lichtjaar af.'],
      uitleg: 'Het licht van Betelgeuze doet 497 jaar over de reis naar de aarde. Het kan dus ook dat Betelgeuze al ontploft is en we dat nog niet zien.' },
    { id: 'h-rigel', type: 'twee', v: 'Rigel A staat bijna twee keer zo ver van de aarde als Betelgeuze. Toch horen beide sterren bij het sterrenbeeld Orion.<br><b>Kan dat?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Een sterrenbeeld is een groepje sterren dat je in dezelfde richting ziet; de afstanden kunnen heel verschillend zijn', 'Een sterrenbeeld is een groep sterren die door gravitatie bij elkaar blijft; ze staan dus altijd ongeveer even ver weg', 'Een sterrenbeeld verandert doordat sterren bewegen; Rigel A beweegt naar Betelgeuze toe en hoort er daardoor straks bij', 'Het sterrenbeeld is alleen vanaf Rigel A te zien'], a2: 0,
      fb1: [null, 'Je ziet aan de hemel alleen de richting van een ster, niet de afstand.'], fb2: [null, 'De afstanden in Orion verschillen honderden lichtjaren.', 'Dat verklaart niet waarom ze in één sterrenbeeld staan.', 'Het sterrenbeeld zie je juist vanaf de aarde.'],
      uitleg: 'Aan de hemel zie je alleen in welke richting een ster staat. Sterren in hetzelfde sterrenbeeld staan in ongeveer dezelfde richting, maar kunnen op heel verschillende afstanden staan.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Temperatuur uit een stralingskromme, soort straling, radiotelescopen, gravitatiekracht van de maan, zwaartekracht op Mars en in het ISS.',
    templates: K.neem('v6h14-1', 'gevorderd', [['g-wien-afl', { titel: 'Spectrum aflezen → temperatuur' }], 'g-gebied', 'g-radio'])
    .concat(K.neem('v6h13-2', 'gevorderd', ['g-maan-boven']))
    .concat([
    { id: 'g-mars-kraan', titel: 'Zwaartekracht op een Marslander', steun: ['b-g'], gen(H) {
        const m = H.n(2.0, 4.5, 2), g = G * P.Mars.M / P.Mars.R ** 2, F = m.v * 1e3 * g, sig = 2;
        return { tekst: `Een ‘kraan’ met een Marsrover eraan hangt boven het oppervlak van Mars. De massa van kraan en rover samen is ${m.t}·10³ kg.<br>Bereken de zwaartekracht op kraan en rover. Bereken eerst de valversnelling op Mars met <i>g</i> = <i>GM</i>/<i>r</i>². Zoek de gegevens op in BiNaS tabel 7A en 31.`, antw: F, dim: 'F', sig, eenheid: H.kies(['N', 'kN']),
          valk: [[m.v * 1e3 * 9.81, 'Op Mars is de valversnelling niet 9,81 m s⁻².'], [m.v * g, 'Reken de massa om naar kg: ·10³.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t}·10³ kg`, '<i>M</i><sub>Mars</sub> = 0,642·10²⁴ kg, <i>r</i><sub>Mars</sub> = 3,390·10⁶ m (BiNaS 31)', '<i>G</i> = 6,674·10⁻¹¹ N m² kg⁻²'], '<i>F</i><sub>z</sub>', [`<i>g</i> = <i>GM</i>/<i>r</i>² = 6,674·10⁻¹¹ × 0,642·10²⁴ / (3,390·10⁶)² = ${H.f(g, 3)} m s⁻²`, `<i>F</i><sub>z</sub> = <i>mg</i> = ${sci(m.v * 1e3, 2)} × ${H.f(g, 3)} = ${sci(F, 3)} N`]) }; } },
    { id: 'g-iss-pct', titel: 'Hoeveel procent kleiner in het ruimtestation?', steun: ['b-Fg'], gen(H) {
        const h = H.int(35, 45) * 10, R = P.Aarde.R, r = R + h * 1e3, f = (R / r) ** 2, pct = (1 - f) * 100, sig = 2;
        return { tekst: `Een ruimtestation beweegt op ${h} km hoogte boven het aardoppervlak. De gravitatiekracht van de aarde is omgekeerd evenredig met het kwadraat van de afstand tot het middelpunt van de aarde.<br>Bereken hoeveel procent de gravitatiekracht op een astronaut daar kleiner is dan op het aardoppervlak. Zoek de straal van de aarde op in BiNaS tabel 31.`, antw: pct, dim: 'pct', sig, eenheid: '%', marge: 0.03,
          valk: [[f * 100, 'Dat is hoeveel procent er nog over is; gevraagd is hoeveel procent kleiner.'], [(1 - R / r) * 100, 'De kracht is omgekeerd evenredig met het kwadraat van de afstand.']],
          uitleg: H.uitw([`<i>R</i><sub>aarde</sub> = 6,371·10⁶ m`, `<i>h</i> = ${h} km`], 'afname in %', [`<i>r</i> = 6,371·10⁶ + ${h}·10³ = ${sci(r, 4)} m`, `<i>F</i><sub>ISS</sub>/<i>F</i><sub>aarde</sub> = (<i>R</i>/<i>r</i>)² = (6,371·10⁶ / ${sci(r, 4)})² = ${H.f(f, 3)}`, `afname: (1 − ${H.f(f, 3)}) × 100% = ${H.f(pct, 2)}%`]) }; } },
    { id: 'g-factor', titel: 'Kracht van de zon op een verre planeet', steun: ['b-Fg-hemel'], gen(H) {
        const [n, fr, fm] = H.kies([['Neptunus', 30, 17], ['Uranus', 19, 15], ['Mars', 1.5, 0.11], ['Mercurius', 0.39, 0.055]]), x = fr * fr / fm, sig = 2, kt = v => String(v).replace('.', ',');
        return { tekst: `De afstand van ${n} tot de zon is ${kt(fr)} keer zo groot als die van de aarde tot de zon. De massa van ${n} is ${kt(fm)} keer zo groot als de massa van de aarde.<br>Bereken hoeveel keer zo klein de gravitatiekracht van de zon op ${n} is als die op de aarde.`, antw: x, dim: '-', sig,
          valk: [[fr / fm, 'De kracht is omgekeerd evenredig met het kwadraat van de afstand.'], [fm / (fr * fr), 'Dat is de verhouding andersom: hoeveel keer zo groot.']],
          uitleg: H.uitw([`afstand × ${kt(fr)}`, `massa × ${kt(fm)}`], 'hoeveel keer zo klein', [`<i>F</i><sub>g</sub> = <i>G</i>·<i>mM</i>/<i>r</i>²: de massa ${kt(fm)}× → kracht ${kt(fm)}× zo groot`, `de afstand ${kt(fr)}× → kracht ${H.f(fr * fr, 3)}× zo klein`, `samen: ${H.f(fr * fr, 3)} / ${kt(fm)} = ${H.f(x, 3)} keer zo klein`]) }; } }
  ])}
  ]
});
})();
