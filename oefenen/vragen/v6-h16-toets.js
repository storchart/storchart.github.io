/* Individueel oefenen – VWO 6 · H16 Quantummechanische modellen · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder), naar de Toetsvoorbereiding en de Examentraining van Polaris H16.
   Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V6H16, { HP, C, EL, ME, MA, niveaus, sci, k } = V;
const gH = '<i>h</i> = 6,626·10⁻³⁴ J s', gC = '<i>c</i> = 2,998·10⁸ m s⁻¹';
const FORM = 'Voor een deeltje in een oneindig diepe ééndimensionale energieput geldt <i>E</i><sub>n</sub> = <i>n</i>²<i>h</i>²/(8<i>mL</i>²).';
/* α-stralers met de energie van het α-deeltje (MeV, BiNaS 25A) */
const ALFA = [['Po-212', 8.78], ['Po-210', 5.30], ['Ra-226', 4.78], ['U-238', 4.20], ['Am-241', 5.49], ['Rn-222', 5.49]];

window.OEFENSETS['v6h16-toets'] = V.schoon({
  type: 'toets',
  titel: 'Toets hoofdstuk 16 – Quantummechanische modellen',
  boek: 'Polaris vwo 6, hoofdstuk 16',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en BiNaS bij de hand.',
  delen: [
    { par: 'v6h16-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v6h16-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v6h16-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v6h16-4', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-put', titel: 'Elektron in een put: uitgezonden foton', gen(H) {
        const L = H.n(0.80, 1.5, 2), Lm = L.v * 1e-9, E1 = HP * HP / (8 * ME * Lm * Lm), dE = 15 * E1, lam = HP * C / dE, sig = 2;
        return { tekst: `${FORM}<br>Een elektron bevindt zich in een oneindig diepe ééndimensionale energieput met een lengte van ${L.t} nm. Het elektron valt terug van de derde aangeslagen toestand naar de grondtoestand.<br>Bereken de golflengte van het uitgezonden foton.`, antw: lam, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`<i>L</i> = ${sci(Lm, 2)} m`, 'derde aangeslagen toestand: <i>n</i> = 4', '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg', gH, gC], 'λ', [`<i>E</i><sub>1</sub> = <i>h</i>²/(8<i>mL</i>²) = ${sci(E1, 3)} J = ${k(E1 / EL, 3)} eV`, `<i>E</i><sub>4</sub> = 16<i>E</i><sub>1</sub>, dus <i>E</i><sub>f</sub> = 15<i>E</i><sub>1</sub> = ${sci(dE, 3)} J`, `λ = <i>hc</i>/<i>E</i><sub>f</sub> = ${sci(lam, 3)} m`]),
          valk: [[HP * C / (8 * E1), 'De derde aangeslagen toestand is <i>n</i> = 4, niet <i>n</i> = 3.'], [HP * C / (16 * E1), 'Het foton heeft de energie van het verschil <i>E</i><sub>4</sub> − <i>E</i><sub>1</sub>.']] }; } },
    { id: 'c-alfa', titel: 'Debrogliegolflengte van een α-deeltje', gen(H) {
        const a = H.kies(ALFA), E = a[1] * 1.602e-13, lam = HP / Math.sqrt(2 * MA * E), sig = 3;
        return { tekst: `Een atoomkern van ${a[0]} vervalt doordat een α-deeltje door de energiebarrière van de kern tunnelt. Voor de debrogliegolflengte van het vrije α-deeltje geldt λ = <i>h</i>/√(2<i>mE</i><sub>k</sub>).<br>Bereken de debrogliegolflengte van het α-deeltje dat vrijkomt. Zoek de energie van het α-deeltje op in BiNaS tabel 25A en de massa in tabel 7B.`, antw: lam, dim: 'L', sig, eenheid: H.kies(['m', 'fm']), marge: 0.03,
          uitleg: H.uitw([`<i>E</i><sub>k</sub> = ${k(a[1], 2)} MeV = ${sci(E, 4)} J (BiNaS 25A)`, '<i>m</i><sub>α</sub> = 6,645·10⁻²⁷ kg (BiNaS 7B)', gH], 'λ', [`λ = 6,626·10⁻³⁴ / √(2 × 6,645·10⁻²⁷ × ${sci(E, 4)}) = ${sci(lam, 3)} m`]),
          valk: [[HP / Math.sqrt(2 * 1.6726e-27 * E), 'Gebruik de massa van het α-deeltje, niet van een proton.'], [HP / Math.sqrt(2 * MA * a[1] * 1.602e-19), 'MeV = 10⁶ eV.']] }; } },
    { id: 'c-inkt', titel: 'Kleurstof in een inktwisser', gen(H) {
        const lam = H.int(50, 65) * 10, Ef = HP * C / (lam * 1e-9), L = Math.sqrt(3 * HP * HP / (8 * ME * Ef)), sig = 3;
        return { tekst: `${FORM}<br>In een molecuul van een blauwe kleurstof kan één elektron vrij van links naar rechts bewegen: je kunt het molecuul opvatten als een oneindig diepe energieput. De overgang van de grondtoestand naar de eerste aangeslagen toestand komt overeen met de energie van een foton met een golflengte van ${lam} nm.<br>Bereken de lengte <i>L</i> van de energieput.`, antw: L, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`λ = ${lam}·10⁻⁹ m`, '<i>n</i> = 1 → <i>n</i> = 2', '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg', gH, gC], '<i>L</i>', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${sci(Ef, 4)} J`, `<i>E</i><sub>f</sub> = <i>E</i><sub>2</sub> − <i>E</i><sub>1</sub> = 3<i>h</i>²/(8<i>mL</i>²) → <i>L</i> = √(3<i>h</i>²/(8<i>mE</i><sub>f</sub>))`, `<i>L</i> = ${sci(L, 3)} m`]),
          valk: [[L / Math.sqrt(3), 'Het energieverschil is <i>E</i><sub>2</sub> − <i>E</i><sub>1</sub> = 3<i>E</i><sub>1</sub>.'], [L * 2 / Math.sqrt(3), 'Het energieverschil is <i>E</i><sub>2</sub> − <i>E</i><sub>1</sub>, niet <i>E</i><sub>2</sub>.']] }; } },
    { id: 'c-koper', titel: 'Röntgenfoton van koper', gen(H) {
        const E2 = -950, E1 = -9000, d = (E2 - E1) * EL, lam = HP * C / d, sig = 3;
        return { tekst: `In de figuur staat het vereenvoudigde energieniveauschema van een koperatoom (niet op schaal). Een elektron met hoofdquantumgetal 1 wordt weggeschoten. Het gat wordt opgevuld door een elektron met hoofdquantumgetal 2.<br>Bereken de golflengte van het foton dat daarbij wordt uitgezonden.`,
          fig: niveaus([[-9000, '−9000 eV', 'n = 1'], [-950, '−950 eV', 'n = 2'], [-40, '−40 eV', 'n = 3'], [-7.7, '−7,7 eV', 'n = 4'], [0, '0 eV', 'geïoniseerd']], { gelijk: true, pijl: [1, 0], as: 'E (eV)' }),
          antw: lam, dim: 'L', sig, eenheid: H.kies(['m', 'nm', 'pm']),
          uitleg: H.uitw(['<i>E</i><sub>2</sub> = −950 eV, <i>E</i><sub>1</sub> = −9000 eV', gH, gC], 'λ', [`Δ<i>E</i> = −950 − (−9000) = 8050 eV = ${sci(d, 4)} J`, `λ = <i>hc</i>/Δ<i>E</i> = ${sci(lam, 3)} m (röntgenstraling)`]),
          valk: [[HP * C / (9000 * EL), 'Gebruik het verschil tussen de twee niveaus.'], [HP * C / (9950 * EL), 'Let op de mintekens.']] }; } },
    { id: 'c-tunnel', titel: 'Tunnelkans van een elektron', gen(H) {
        const Ek = H.int(10, 40), dEp = H.int(10, 30), L = H.n(0.05, 0.20, 2), hb = HP / (2 * Math.PI), K = Math.sqrt(2 * ME * dEp * EL) / hb, T = Math.exp(-2 * K * L.v * 1e-9), sig = 2;
        if (T < 1e-5 || T > 0.3) return this.gen(H);
        return { tekst: `Voor de kans op tunnelen geldt <i>T</i> = e<sup>−2<i>KL</i></sup> met <i>K</i> = √(2<i>m</i>(<i>E</i><sub>p</sub> − <i>E</i><sub>k</sub>)/ħ²) en ħ = <i>h</i>/(2π).<br>Een elektron met een energie van ${Ek} eV nadert een energiebarrière van ${Ek + dEp} eV met een dikte van ${L.t} nm.<br>Bereken de kans dat het elektron door de barrière tunnelt (als getal).`, antw: T, dim: '-', sig, marge: 0.04,
          uitleg: H.uitw([`<i>E</i><sub>p</sub> − <i>E</i><sub>k</sub> = ${dEp} eV = ${sci(dEp * EL, 3)} J`, `<i>L</i> = ${sci(L.v * 1e-9, 2)} m`, '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg'], '<i>T</i>', [`<i>K</i> = √(2 × 9,109·10⁻³¹ × ${sci(dEp * EL, 3)}) / 1,055·10⁻³⁴ = ${sci(K, 3)} m⁻¹`, `<i>T</i> = e<sup>−2 × ${sci(K, 3)} × ${sci(L.v * 1e-9, 2)}</sup> = e<sup>−${k(2 * K * L.v * 1e-9, 3)}</sup> = ${sci(T, 3)}`]),
          valk: [[Math.exp(-2 * Math.sqrt(2 * ME * (Ek + dEp) * EL) / hb * L.v * 1e-9), 'Gebruik <i>E</i><sub>p</sub> − <i>E</i><sub>k</sub>.'], [Math.exp(-K * L.v * 1e-9), 'In de exponent staat 2<i>KL</i>.']] }; } },
    { id: 'c-heplus', punten: 3, titel: 'Lijn in het spectrum van He⁺', gen(H) {
        const par = H.kies([[3, 2], [4, 2], [4, 3], [5, 3], [2, 1]]), dE = 54.4 * (1 / par[1] ** 2 - 1 / par[0] ** 2), lam = HP * C / (dE * EL);
        const opt = [par, [par[0] + 1, par[1]], [par[0], par[1] === 1 ? 3 : par[1] - 1].sort((a, b) => b - a), [par[0] + 2, par[1]]].filter(p => p[0] > p[1] && p[1] >= 1);
        const txt = p => `Van <i>n</i> = ${p[0]} naar <i>n</i> = ${p[1]}`;
        return { mc: true, v: `Voor de energieniveaus van het heliumion He⁺ geldt <i>E</i><sub>n</sub> = −54,4/<i>n</i>² eV. In het spectrum van He⁺ ligt een lijn bij ${H.f(lam * 1e9, 4)} nm.<br><b>Bij welke overgang hoort deze lijn?</b>`,
          o: opt.map(txt).filter((x, i, a) => a.indexOf(x) === i),
          uitleg: `<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${H.f(dE, 3)} eV. Dat is −54,4/${par[0]}² − (−54,4/${par[1]}²): de overgang van <i>n</i> = ${par[0]} naar <i>n</i> = ${par[1]}.` }; } },
    { id: 'c-grafiet', punten: 2, titel: 'Grafiet: geleider of isolator?', gen(H) {
        return { mc: true, v: 'Grafiet bestaat net als diamant uit koolstofatomen (1s²2s²2p²). In grafiet gaat elk koolstofatoom maar drie covalente bindingen aan; tussen de lagen werken alleen vanderwaalskrachten.<br><b>Is grafiet een geleider of een isolator, en waarom?</b>',
          o: ['Een geleider: het vierde buitenste elektron zit niet in een binding en kan vrij bewegen', 'Een isolator: alle buitenste elektronen zitten in covalente bindingen', 'Een isolator: koolstof heeft een bandgap van 5 tot 10 eV, net als diamant', 'Een geleider: vanderwaalskrachten zorgen voor vrije elektronen'],
          uitleg: 'Elk koolstofatoom deelt maar drie van zijn vier buitenste elektronen. Het vierde elektron kan vrij bewegen: de band is niet volledig gevuld. Grafiet is een geleider (toetsvoorbereiding opdracht 4).' }; } },
    { id: 'c-zonnecel', titel: 'Zonnecel: grootste golflengte en stroom', gen(H) {
        const P = H.n(10, 80, 2), lam = H.int(50, 100) * 10, Nf = P.v * 1e-3 / (HP * C / (lam * 1e-9)), I = Nf * EL, sig = 2;
        return { tekst: `Een zonnecel van silicium (bandgap 1,10 eV) wordt beschenen met monochromatisch licht met een golflengte van ${lam} nm en een vermogen van ${P.t} mW. Neem aan dat elk foton één elektron naar de geleidingsband brengt en dat al die elektronen bijdragen aan de stroom.<br>Bereken de stroomsterkte.`, antw: I, dim: 'Ia', sig, eenheid: 'mA',
          uitleg: H.uitw([`<i>P</i> = ${P.t}·10⁻³ W`, `λ = ${lam}·10⁻⁹ m`, gH, gC, '<i>e</i> = 1,602·10⁻¹⁹ C'], '<i>I</i>', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${sci(HP * C / (lam * 1e-9), 3)} J = ${k(HP * C / (lam * 1e-9) / EL, 2)} eV (meer dan 1,10 eV, dus het lukt)`, `<i>N</i> = <i>P</i>/<i>E</i><sub>f</sub> = ${sci(Nf, 3)} s⁻¹`, `<i>I</i> = <i>Ne</i> = ${sci(I, 3)} A`]),
          valk: [[P.v * 1e-3 / (1.10 * EL) * EL, 'Deel door de energie van het foton, niet door de bandgap.']] }; } }
  ]
});
})();
