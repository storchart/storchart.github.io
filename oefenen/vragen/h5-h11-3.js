/* Individueel oefenen – HAVO 5 · H11 Zonnestelsel en heelal · §11.3 Bewegen in de ruimte
   Bron: Polaris natuurkunde havo 5, blz. 172–177 (theorie blz. 172–173, voorbeeld 2, opgaven 30–42).
   v = 2πr/T, F_mpz = mv²/r, F_g = F_mpz (v = √(GM/r), voorbeeld 2) en de geostationaire baan. De derde wet van Kepler
   (opgave 37, 40d) alleen in Rekenen – gevorderd met de formule in de vraag. Vragen en sjablonen uit v6-h13-3.js via H5H11.neem,
   zonder de vwo-stof (geen omgekeerde Kepler-sommen in de basis, geen bocht met f·F_N, geen zwart gat). BiNaS zelf opzoeken: 7A, 31, 32C. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H5H11, { P, G, sci, k } = K;

window.OEFENSETS['h5h11-3'] = K.schoon({
  titel: '§11.3 Bewegen in de ruimte',
  boek: 'Polaris havo 5, §11.3 (blz. 172–173)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Baansnelheid en omlooptijd, middelpuntzoekende kracht, gravitatiekracht als middelpuntzoekende kracht, geostationaire baan.',
    items: K.neem('v6h13-3', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't06', 't07', 't08', 't09', 't10', 't11', 't12', 't13', 't14', 't15', 't16'])
  },

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'v = 2πr/T, middelpuntzoekende kracht, v = √(GM/r), snelheid door de draaiing van de aarde.',
    templates: K.neem('v6h13-3', 'basis', ['b-v', 'b-T', 'b-F', 'b-v-uit-F', 'b-vbaan', 'b-satv', 'b-draai'])
  },

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Touw breekt, bocht op ijzel, satellieten in dezelfde of een hogere baan, geostationair boven Nederland, exoplaneten.',
    items: K.neem('v6h13-3', 'uitleg', ['u01', 'u02', 'u03', 'u04', 'u05', 'u07', 'u08', 'u10']).concat([
    { id: 'h-ellips', type: 'twee', v: 'De maan beweegt in een ellips om de aarde. De afstand tot de aarde varieert tussen 363 104 km en 405 696 km.<br><b>Waar is de baansnelheid van de maan het grootst?</b>', o1: ['Op de kleinste afstand', 'Op de grootste afstand', 'Overal even groot'], a1: 0,
      o2: ['Op weg naar de aarde trekt de gravitatiekracht de maan een beetje in de bewegingsrichting: ze versnelt', 'Ver van de aarde is de gravitatiekracht op de maan groter, en daardoor heeft ze daar ook een grotere snelheid', 'De gravitatiekracht staat overal in de baan loodrecht op de snelheid, dus de maan gaat overal even snel', 'De maan heeft geen gravitatiekracht nodig'], a2: 0,
      fb1: [null, 'Op weg naar het verste punt remt de gravitatiekracht de maan juist af.', 'Bij een ellips staat de gravitatiekracht niet overal loodrecht op de snelheid.'], fb2: [null, 'Dichterbij is de gravitatiekracht juist groter.', 'Dat geldt alleen bij een cirkelbaan.', 'Zonder gravitatiekracht zou de maan rechtdoor gaan.'],
      uitleg: 'In een ellips staat de gravitatiekracht niet overal loodrecht op de snelheid. Op weg naar de aarde toe versnelt de maan, op weg van de aarde af remt hij af. Op de kleinste afstand is de snelheid dus het grootst (net als bij een komeet dicht bij de zon).' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Jaar op een planeet, satellieten, massa van een planeet, rotonde, geostationaire satelliet, exoplaneet met de derde wet van Kepler.',
    templates: K.neem('v6h13-3', 'gevorderd', ['g-jaar', 'g-satT', 'g-omlopen', 'g-massa', 'g-exo']).concat([
    { id: 'g-rotonde', titel: 'Auto op een rotonde', steun: ['b-F'], gen(H) {
        const m = H.int(9, 18) * 100, v = H.int(25, 50), r = H.int(15, 45), vs = v / 3.6, F = m * vs * vs / r, sig = 2;
        return { tekst: `Een auto met een massa van ${m} kg rijdt met een constante snelheid van ${v} km h⁻¹ over een rotonde. De cirkelbaan van de auto heeft een straal van ${r} m.<br>Bereken de middelpuntzoekende kracht op de auto.`, antw: F, dim: 'F', sig, eenheid: H.kies(['N', 'kN']),
          valk: [[m * v * v / r, 'Reken km h⁻¹ eerst om naar m s⁻¹: deel door 3,6.'], [m * vs / r, 'De snelheid staat in het kwadraat.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>v</i> = ${v} km h⁻¹ = ${H.f(vs, 3)} m s⁻¹`, `<i>r</i> = ${r} m`], '<i>F</i><sub>mpz</sub>', [`<i>F</i><sub>mpz</sub> = <i>mv</i>²/<i>r</i> = ${m} × ${H.f(vs, 3)}² / ${r} = ${sci(F, 3)} N`]) }; } },
    { id: 'g-geo', titel: 'Snelheid van een geostationaire satelliet', steun: ['b-v'], gen(H) {
        const R = P.Aarde.R, h = 35786e3, r = R + h, T = (23 * 60 + 56) * 60 + 4, v = 2 * Math.PI * r / T, wat = H.kies(['v', 'afstand']), sig = 3;
        if (wat === 'afstand') { const n = H.kies([1, 2, 7]), s = v * 86400 * n;
          return { tekst: `Een geostationaire satelliet staat 35 786 km boven het aardoppervlak en draait in 23 h 56 min 4 s één keer rond. Zoek de straal van de aarde op in BiNaS tabel 31.<br>Bereken hoeveel kilometer de satelliet in ${n === 1 ? 'één etmaal (24 h)' : n + ' etmalen'} aflegt. Bereken eerst de baansnelheid.`, antw: s, dim: 'L', sig, eenheid: 'km',
            valk: [[2 * Math.PI * h / T * 86400 * n, 'De baanstraal is de afstand tot het middelpunt van de aarde: tel de straal van de aarde op.']],
            uitleg: H.uitw(['<i>R</i><sub>aarde</sub> = 6,371·10⁶ m, <i>h</i> = 35 786 km', '<i>T</i> = 23 h 56 min 4 s = 86 164 s'], '<i>s</i>', [`<i>r</i> = 6,371·10⁶ + 35,786·10⁶ = ${sci(r, 4)} m`, `<i>v</i> = 2π<i>r</i>/<i>T</i> = 2π × ${sci(r, 4)} / 86 164 = ${sci(v, 4)} m s⁻¹`, `<i>s</i> = <i>vt</i> = ${sci(v, 4)} × ${86400 * n} = ${sci(s, 3)} m = ${sci(s / 1000, 3)} km`]) }; }
        return { tekst: `Een geostationaire satelliet staat 35 786 km boven het aardoppervlak en draait in 23 h 56 min 4 s één keer rond. Zoek de straal van de aarde op in BiNaS tabel 31.<br>Bereken de baansnelheid van de satelliet.`, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
          valk: [[2 * Math.PI * h / T, 'De baanstraal is de afstand tot het middelpunt van de aarde: tel de straal van de aarde op.'], [2 * Math.PI * r / 86400, 'De omlooptijd is 23 h 56 min 4 s, niet precies 24 h.']],
          uitleg: H.uitw(['<i>R</i><sub>aarde</sub> = 6,371·10⁶ m, <i>h</i> = 35 786 km', '<i>T</i> = 23 h 56 min 4 s = 86 164 s'], '<i>v</i>', [`<i>r</i> = 6,371·10⁶ + 35,786·10⁶ = ${sci(r, 4)} m`, `<i>v</i> = 2π<i>r</i>/<i>T</i> = 2π × ${sci(r, 4)} / 86 164 = ${sci(v, 3)} m s⁻¹`]) }; } }
  ])}
  ]
});
})();
