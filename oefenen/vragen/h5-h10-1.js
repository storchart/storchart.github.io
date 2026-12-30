/* Individueel oefenen – HAVO 5 · H10 Straling en het menselijk lichaam · §10.1 Het elektromagnetisch spectrum
   Bron: Polaris natuurkunde havo 5, hoofdstuk 10 (blz. 126–131), opgaven 1–12.
   Dit bestand definieert ook window.H5H10 (gegevens voor heel H10): laad het als eerste van H10, ná H5 van havo 4 (gebruikt window.H4H5).
   Keuze Sjoerd (9 dec 2026): BiNaS-waarden (constanten, weegfactoren, halveringsdiktes, halveringstijden, geluidssnelheden)
   zoeken leerlingen zelf op; de vraag noemt alleen de tabel. Alle waarden hieronder komen uit BiNaS 7e editie. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5;
/* BiNaS 7A */
const HP = 6.626e-34, C = 2.998e8, EV = 1.602e-19, ME = 9.109e-31;
/* soort straling (BiNaS 19B, ruim binnen de grenzen gekozen): [naam, λmin, λmax] */
const SOORT = [['radiogolven', 1, 1000], ['infrarode straling', 1.5e-6, 8e-6], ['zichtbaar licht', 420e-9, 720e-9], ['ultraviolette straling', 120e-9, 370e-9], ['röntgenstraling', 0.02e-9, 0.8e-9], ['gammastraling', 0.1e-12, 5e-12]];
/* medische isotopen uit BiNaS 25A: t = [halveringstijd, eenheid], s = verval, g = zendt γ uit */
const MED = {
  'Tc-99m': { t: [6.0, 'h'], s: 'γ', g: true }, 'I-123': { t: [13.2, 'h'], s: 'K-vangst', g: true }, 'I-125': { t: [59, 'dag'], s: 'K-vangst', g: true },
  'I-128': { t: [25.0, 'min'], s: 'β', g: true }, 'I-131': { t: [8.0, 'dag'], s: 'β', g: true }, 'Mo-99': { t: [65.9, 'h'], s: 'β', g: true },
  'Xe-133': { t: [5.2, 'dag'], s: 'β', g: true }, 'Co-60': { t: [5.27, 'jaar'], s: 'β', g: true }, 'Sr-89': { t: [51, 'dag'], s: 'β', g: true },
  'Sr-90': { t: [28, 'jaar'], s: 'β', g: false }, 'Y-90': { t: [64, 'h'], s: 'β', g: true }, 'Ca-45': { t: [163, 'dag'], s: 'β', g: false },
  'Ca-47': { t: [4.54, 'dag'], s: 'β', g: true }, 'P-32': { t: [14.3, 'dag'], s: 'β', g: false }, 'K-42': { t: [12.4, 'h'], s: 'β', g: true },
  'Fe-59': { t: [45, 'dag'], s: 'β', g: true }, 'Na-24': { t: [14.96, 'h'], s: 'β', g: true }, 'N-16': { t: [7.13, 's'], s: 'β', g: true },
  'Ga-67': { t: [3.26, 'dag'], s: 'K-vangst', g: true }, 'In-111': { t: [2.8, 'dag'], s: 'K-vangst', g: true }, 'Ba-140': { t: [12.8, 'dag'], s: 'β', g: true },
  'Cs-137': { t: [30, 'jaar'], s: 'β', g: true }, 'Ra-223': { t: [11.2, 'dag'], s: 'α', g: true }, 'Ni-63': { t: [100, 'jaar'], s: 'β', g: false }
};
/* BiNaS 27D-3 */
const WR = { 'α-straling': 20, 'β-straling': 1, 'γ-straling': 1, 'röntgenstraling': 1 };
const WT = { huid: 0.01, blaas: 0.05, lever: 0.05, schildklier: 0.05, nieren: 0.05, hersenen: 0.05, borst: 0.05, longen: 0.12, maag: 0.12, 'rode beenmerg': 0.12, 'dikke darm': 0.12 };
/* BiNaS 28F: halveringsdikte in cm bij E (MeV) */
const DH_E = [0.05, 0.1, 1.0, 2.0, 5.0, 10];
const DH = { water: [3.08, 4.1, 9.8, 14.1, 22.9, 31.2], aluminium: [0.70, 1.51, 4.2, 6.0, 9.0, 11.1], beton: [0.75, 1.66, 4.6, 6.6, 10.2, 12.8], bot: [1.08, 2.07, 5.6, 7.9, 12.6, 16.6], ijzer: [0.049, 0.24, 1.5, 2.1, 2.8, 2.9], lood: [0.0079, 0.0106, 0.86, 1.34, 1.44, 1.23] };
/* BiNaS 15A (mens, 310 K) – alleen eenduidige waarden */
const VGEL = { bloed: 1.58e3, hersenen: 1.56e3, vruchtwater: 1.53e3, 'glasvocht van het oog': 1.53e3 };
const sigV = x => { const t = String(x).replace('.', '').replace(/^0+/, ''); return t.length; };
const pot = x => { const e = Math.floor(Math.log10(x)); return { m: x / 10 ** e, e }; };
const tijdTxt = (v, e) => K.g(v) + ' ' + ({ h: 'h', dag: 'd', jaar: 'jaar', min: 'min', s: 's' })[e];
window.H5H10 = { HP, C, EV, ME, SOORT, MED, WR, WT, DH, DH_E, VGEL, sigV, pot, tijdTxt };

const lamTxt = (H, l) => l >= 1 ? H.f(l, 3) + ' m' : l >= 1e-6 ? H.f(l * 1e6, 3) + ' µm' : l >= 1e-9 ? H.f(l * 1e9, 3) + ' nm' : H.f(l * 1e12, 3) + ' pm';
const F_EH = [['Hz', 1], ['kHz', 1e3], ['MHz', 1e6], ['GHz', 1e9]];

window.OEFENSETS['h5h10-1'] = {
  titel: '§10.1 Het elektromagnetisch spectrum',
  boek: 'Polaris havo 5, §10.1 (blz. 126–127)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Soorten EM-straling en hun toepassingen, lichtsnelheid, c = fλ, fotonen, E<sub>f</sub> = hf en de elektronvolt.',
    items: [
    { id: 't01', v: 'Wat is elektromagnetische straling?', o: ['Straling die bestaat uit elektromagnetische golven, zoals licht, uv en röntgenstraling', 'Straling die uitsluitend uit de kernen van radioactieve stoffen komt, zoals α en β', 'Geluid met een heel hoge frequentie', 'Straling die bestaat uit een stroom van snelle elektronen, zoals bij een bliksem'], a: 0, fb: [null, 'Dat is alleen gammastraling (en α en β, maar die zijn geen EM-straling).', 'Geluid is geen EM-straling.', 'Dat is β-straling of een elektronenbundel.'], uitleg: 'Radiogolven, microgolven, infrarood, zichtbaar licht, uv, röntgen- en gammastraling zijn allemaal EM-golven.' },
    { id: 't02', v: 'Wat bepaalt om welke soort EM-straling het gaat?', o: ['De frequentie', 'De snelheid', 'De richting', 'De bron'], a: 0, fb: [null, 'In vacuüm hebben alle EM-golven dezelfde snelheid.', 'Nee.', 'Verschillende bronnen kunnen dezelfde straling uitzenden.'], uitleg: 'De frequentie (of de golflengte) bepaalt de soort straling en de toepassing.' },
    { id: 't03', v: 'Welke rij staat in volgorde van <b>toenemende</b> frequentie?', o: ['radiogolven – infrarood – zichtbaar licht – uv – röntgen – gamma', 'gamma – röntgen – uv – zichtbaar licht – infrarood – radiogolven', 'radiogolven – uv – zichtbaar licht – infrarood – röntgen – gamma', 'infrarood – radiogolven – zichtbaar licht – uv – gamma – röntgen'], a: 0, fb: [null, 'Dat is afnemende frequentie.', 'uv en infrarood staan aan verschillende kanten van zichtbaar licht.', 'Radiogolven hebben de kleinste frequentie.'], uitleg: 'Figuur 10.1: van radiogolven (laag) naar gammastraling (hoog).' },
    { id: 't04', v: 'Waarvoor worden radiogolven gebruikt?', o: ['Voor communicatie: radio, radar en satellieten', 'Voor beelden: röntgenfoto\'s en CT-scans', 'Om voorwerpen te ontsmetten', 'Voor warmtebeelden: camera\'s en nachtkijkers'], a: 0, fb: [null, 'Dat is röntgenstraling.', 'Dat is uv.', 'Dat is infrarood.'], uitleg: 'Radiogolven hebben geen invloed op atomen en moleculen, dus geen effect op het lichaam.' },
    { id: 't05', v: 'Welke straling kan brandwonden veroorzaken en wordt gebruikt in de magnetron en bij wifi?', o: ['Microgolven', 'Radiogolven', 'Gammastraling', 'Ultraviolette straling'], a: 0, uitleg: 'Microgolven: magnetron, wifi, bluetooth.' },
    { id: 't06', v: 'Welke straling wordt door <b>alle</b> voorwerpen uitgezonden en wordt gebruikt bij warmtecamera\'s?', o: ['Infrarode straling', 'Ultraviolette straling', 'Röntgenstraling', 'Microgolven'], a: 0, uitleg: 'Ir (warmtestraling) verwarmt de huid, maar veroorzaakt geen zonnebrand.' },
    { id: 't07', v: 'Welke straling veroorzaakt zonnebrand en kan DNA-schade geven?', o: ['Ultraviolette straling', 'Infrarode straling', 'Zichtbaar licht', 'Radiogolven'], a: 0, fb: [null, 'Ir verwarmt, maar geeft geen zonnebrand.', 'Zichtbaar licht verwarmt alleen.', 'Radiogolven hebben geen effect op het lichaam.'], uitleg: 'Uv: zonnebrand, zonnebanken, ontsmetten, huidtumoren.' },
    { id: 't08', v: 'Waarom wordt röntgenstraling gebruikt voor foto\'s van het lichaam?', o: ['Omdat ze menselijk weefsel kan passeren', 'Omdat ze niet schadelijk is', 'Omdat ze zichtbaar is', 'Omdat ze vrijkomt bij radioactief verval'], a: 0, fb: [null, 'Ze is wel schadelijk.', 'Ze is niet zichtbaar.', 'Dat is gammastraling.'], uitleg: 'Röntgenstraling gaat door weefsel heen; botten houden meer tegen.' },
    { id: 't09', v: 'Waar komt gammastraling vrij en waarvoor wordt ze in de geneeskunde gebruikt?', o: ['Bij het verval van radioactieve stoffen; voor diagnoses en radiotherapie', 'Bij het afremmen van elektronen in een röntgenbuis; voor foto\'s van botten', 'Bij het opwarmen van stoffen in een magnetron; om weefsel te verwarmen', 'In een magnetron; om voedsel op te warmen'], a: 0, uitleg: 'Gammastraling komt vrij bij radioactief verval.' },
    { id: 't10', v: 'Wat is het verschil tussen EM-golven en geluidsgolven?', o: ['EM-golven hebben geen tussenstof (medium) nodig, geluid wel', 'Geluid gaat in elke tussenstof (medium) sneller dan EM-golven', 'EM-golven hebben geen frequentie', 'Geluid kan ook door vacuüm, EM-golven hebben een medium nodig'], a: 0, fb: [null, 'Licht is veel sneller.', 'EM-golven hebben wel een frequentie.', 'Andersom.'], uitleg: 'Daardoor bereikt zonnestraling de aarde door het vacuüm van de ruimte.' },
    { id: 't11', v: 'Hoe groot is de lichtsnelheid in vacuüm?', o: ['2,998·10⁸ m s⁻¹', '3,43·10² m s⁻¹', '2,998·10⁵ m s⁻¹', 'Dat hangt af van de frequentie'], a: 0, fb: [null, 'Dat is de geluidssnelheid in lucht.', 'Dat is in km s⁻¹.', 'Alle EM-golven hebben in vacuüm dezelfde snelheid.'], uitleg: '<i>c</i> = 2,998·10⁸ m s⁻¹ (BiNaS tabel 7A): de grootste snelheid in de natuur.' },
    { id: 't12', v: 'Welke formule geeft het verband tussen lichtsnelheid, frequentie en golflengte?', o: ['<i>c</i> = <i>f</i>λ', '<i>c</i> = <i>f</i>/λ', '<i>c</i> = λ/<i>f</i>', '<i>E</i> = <i>hf</i>'], a: 0, uitleg: '<i>c</i> = <i>f</i>λ met <i>c</i> in m s⁻¹, <i>f</i> in Hz en λ in m.' },
    { id: 't13', v: 'Wat gebeurt er met de golflengte als de frequentie van EM-straling twee keer zo groot wordt?', o: ['De golflengte wordt twee keer zo klein', 'De golflengte wordt twee keer zo groot', 'De golflengte blijft gelijk', 'De golflengte wordt vier keer zo klein'], a: 0, uitleg: '<i>c</i> = <i>f</i>λ met <i>c</i> constant: <i>f</i> en λ zijn omgekeerd evenredig.' },
    { id: 't14', v: 'Wat is een foton?', o: ['Een energiepakketje van EM-straling', 'Een deeltje in de atoomkern', 'Een elektron dat met de lichtsnelheid beweegt', 'Een golf in een tussenstof'], a: 0, fb: [null, 'Dat zijn protonen en neutronen.', 'Een foton is geen elektron.', 'Nee.'], uitleg: 'EM-straling gedraagt zich ook als een stroom deeltjes: fotonen.' },
    { id: 't15', v: 'Welke formule geeft de energie van een foton?', o: ['<i>E</i><sub>f</sub> = <i>hf</i>', '<i>E</i><sub>f</sub> = <i>h</i>/<i>f</i>', '<i>E</i><sub>f</sub> = <i>hc</i>', '<i>E</i><sub>f</sub> = ½<i>mv</i>²'], a: 0, uitleg: '<i>E</i><sub>f</sub> = <i>hf</i> met <i>h</i> de constante van Planck.' },
    { id: 't16', v: 'Wat is de constante van Planck?', o: ['<i>h</i> = 6,626·10⁻³⁴ J s', '<i>h</i> = 1,602·10⁻¹⁹ J', '<i>h</i> = 2,998·10⁸ m s⁻¹', '<i>h</i> = 6,626·10³⁴ J s⁻¹'], a: 0, fb: [null, 'Dat is 1 eV in J.', 'Dat is de lichtsnelheid.', 'Let op het teken van de macht en de eenheid.'], uitleg: '<i>h</i> = 6,626·10⁻³⁴ J s (BiNaS tabel 7A).' },
    { id: 't17', v: 'Welke straling heeft fotonen met de meeste energie?', o: ['Gammastraling', 'Radiogolven', 'Infrarode straling', 'Zichtbaar licht'], a: 0, uitleg: 'Hoe hoger de frequentie, hoe groter <i>E</i><sub>f</sub> = <i>hf</i>.' },
    { id: 't18', v: 'Hoeveel joule is 1 elektronvolt (eV)?', o: ['1,602·10⁻¹⁹ J', '6,626·10⁻³⁴ J', '1,602·10¹⁹ J', '1000 J'], a: 0, fb: [null, 'Dat is de constante van Planck.', 'Let op het teken van de macht.', 'Nee.'], uitleg: '1 eV = 1,602·10⁻¹⁹ J: een kleine eenheid, handig voor fotonen.' },
    { id: 't19', v: 'Je rekent een energie in joule om naar elektronvolt. Wat doe je?', o: ['Delen door 1,602·10⁻¹⁹', 'Vermenigvuldigen met 1,602·10⁻¹⁹', 'Delen door 6,626·10⁻³⁴', 'Vermenigvuldigen met 1000'], a: 0, uitleg: '<i>E</i>(eV) = <i>E</i>(J) / 1,602·10⁻¹⁹ (voorbeeld 1).' },
    { id: 't20', v: 'Wat is de lichtsnelheid in een stof zoals water of glas, vergeleken met die in vacuüm?', o: ['Kleiner', 'Groter', 'Even groot'], a: 0, uitleg: 'De lichtsnelheid in vacuüm is de grootst mogelijke snelheid; in stoffen is ze kleiner.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'c = fλ en E<sub>f</sub> = hf, met omrekenen van MHz, GHz, nm en eV. Zoek <i>c</i>, <i>h</i> en 1 eV op in BiNaS tabel 7A.',
    templates: [
    { id: 'b-f', titel: 'Frequentie uit de golflengte', gen(H) {
        const k = H.kies([['nm', 1e-9, 380, 750, 'licht'], ['nm', 1e-9, 120, 370, 'uv-straling'], ['µm', 1e-6, 1.5, 9.0, 'infrarode straling'], ['m', 1, 1.5, 9.5, 'een radiozender'], ['cm', 1e-2, 3.0, 12, 'een radar']]), l = H.n(k[2], k[3], 3), lam = l.v * k[1], f = C / lam;
        return { tekst: `De golflengte van ${k[4]} is ${l.t} ${k[0]}.<br>Bereken de frequentie.`, antw: f, dim: 'f', sig: 3, eenheid: 'Hz',
          valk: [[lam / C, 'Je deelde λ door <i>c</i>. Uit <i>c</i> = <i>f</i>λ volgt <i>f</i> = <i>c</i>/λ.'], [C / l.v, `Reken eerst ${k[0]} om naar m.`]],
          uitleg: H.uitw([`λ = ${l.t} ${k[0]} = ${H.f(lam, 3)} m`, '<i>c</i> = 2,998·10⁸ m s⁻¹ (BiNaS 7A)'], '<i>f</i>', [`<i>c</i> = <i>f</i>λ → <i>f</i> = <i>c</i>/λ = 2,998·10⁸ / ${H.f(lam, 3)} = ${H.f(f, 4)} Hz`]) }; } },
    { id: 'b-lam', titel: 'Golflengte uit de frequentie', gen(H) {
        const k = H.kies([['MHz', 1e6, 87.5, 108, 'een FM-radiozender', 'm'], ['GHz', 1e9, 1.0, 5.5, 'een wifi-router of gsm', 'cm'], ['kHz', 1e3, 530, 1600, 'een middengolfzender', 'm'], ['Hz', 1, 5.0e14, 7.5e14, 'een led', 'nm']]),
          fv = k[1] === 1 ? H.n(k[2] / 1e14, k[3] / 1e14, 2) : H.n(k[2], k[3], 3), f = (k[1] === 1 ? fv.v * 1e14 : fv.v * k[1]), lam = C / f, ft = k[1] === 1 ? fv.t + '·10¹⁴' : fv.t;
        return { tekst: `${k[4][0].toUpperCase() + k[4].slice(1)} zendt straling uit met een frequentie van ${ft} ${k[0]}.<br>Bereken de golflengte.`, antw: lam, dim: 'L', sig: fv.s, eenheid: k[5],
          valk: [[f / C, 'Uit <i>c</i> = <i>f</i>λ volgt λ = <i>c</i>/<i>f</i>.']],
          uitleg: H.uitw([`<i>f</i> = ${ft} ${k[0]} = ${H.f(f, 3)} Hz`, '<i>c</i> = 2,998·10⁸ m s⁻¹ (BiNaS 7A)'], 'λ', [`λ = <i>c</i>/<i>f</i> = 2,998·10⁸ / ${H.f(f, 3)} = ${H.f(lam, 4)} m`]) }; } },
    { id: 'b-Ef', titel: 'Energie van een foton uit de frequentie', gen(H) {
        const m = H.n(1.0, 9.9, 2), e = H.kies([14, 15, 16, 17, 18, 19]), f = m.v * 10 ** e, E = HP * f;
        return { tekst: `Straling heeft een frequentie van ${m.t}·10${K.sup(e)} Hz.<br>Bereken de energie van één foton in joule.`, antw: E, dim: 'E', sig: 2, eenheid: 'J',
          valk: [[HP / f, 'Gebruik <i>E</i><sub>f</sub> = <i>hf</i>: vermenigvuldigen.']],
          uitleg: H.uitw([`<i>f</i> = ${m.t}·10${K.sup(e)} Hz`, '<i>h</i> = 6,626·10⁻³⁴ J s (BiNaS 7A)'], '<i>E</i><sub>f</sub>', [`<i>E</i><sub>f</sub> = <i>hf</i> = 6,626·10⁻³⁴ × ${m.t}·10${K.sup(e)} = ${H.f(E, 3)} J`]) }; } },
    { id: 'b-eV', titel: 'Fotonenergie in eV (voorbeeld 1)', gen(H) {
        const m = H.n(1.0, 9.9, 2), e = H.kies([15, 16, 17, 18, 19]), f = m.v * 10 ** e, E = HP * f, eh = E / EV > 2000 ? 'keV' : 'eV';
        return { tekst: `De straling van een apparaat heeft een frequentie van ${m.t}·10${K.sup(e)} Hz.<br>Bereken de energie van de fotonen in ${eh}.`, antw: E, dim: 'E', sig: 2, eenheid: eh,
          uitleg: H.uitw([`<i>f</i> = ${m.t}·10${K.sup(e)} Hz`, '<i>h</i> = 6,626·10⁻³⁴ J s; 1 eV = 1,602·10⁻¹⁹ J (BiNaS 7A)'], `<i>E</i><sub>f</sub> in ${eh}`, [`<i>E</i><sub>f</sub> = <i>hf</i> = 6,626·10⁻³⁴ × ${m.t}·10${K.sup(e)} = ${H.f(E, 3)} J`, `<i>E</i><sub>f</sub> = ${H.f(E, 3)} / 1,602·10⁻¹⁹ = ${H.f(E / EV, 3)} eV${eh === 'keV' ? ' = ' + H.f(E / EV / 1000, 3) + ' keV' : ''}`]) }; } },
    { id: 'b-om', titel: 'Omrekenen tussen J en eV', gen(H) {
        if (H.r(0, 1) < 0.5) { const v = H.n(1.0, 99, 3), eh = H.kies(['eV', 'keV', 'MeV']), f = { eV: 1, keV: 1e3, MeV: 1e6 }[eh], E = v.v * f * EV;
          return { tekst: `Een foton heeft een energie van ${v.t} ${eh}.<br>Reken deze energie om naar joule.`, antw: E, dim: 'E', sig: 3, eenheid: 'J',
            uitleg: H.uitw([`<i>E</i> = ${v.t} ${eh}${f > 1 ? ' = ' + H.f(v.v * f, 3) + ' eV' : ''}`, '1 eV = 1,602·10⁻¹⁹ J (BiNaS 7A)'], '<i>E</i> in J', [`<i>E</i> = ${H.f(v.v * f, 3)} × 1,602·10⁻¹⁹ = ${H.f(E, 4)} J`]) }; }
        const m = H.n(1.0, 9.9, 2), e = H.kies([-19, -18, -17, -16, -15, -14]), E = m.v * 10 ** e;
        return { tekst: `Een foton heeft een energie van ${m.t}·10${K.sup(e)} J.<br>Reken deze energie om naar elektronvolt.`, antw: E, dim: 'E', sig: 2, eenheid: E / EV >= 1e4 ? 'keV' : 'eV',
          uitleg: H.uitw([`<i>E</i> = ${m.t}·10${K.sup(e)} J`, '1 eV = 1,602·10⁻¹⁹ J (BiNaS 7A)'], '<i>E</i> in eV', [`<i>E</i> = ${m.t}·10${K.sup(e)} / 1,602·10⁻¹⁹ = ${H.f(E / EV, 3)} eV`]) }; } },
    { id: 'b-soort', titel: 'Welke soort straling?', gen(H) {
        const i = H.int(0, SOORT.length - 1), s = SOORT[i], lam = Math.exp(Math.log(s[1]) + H.r(0, 1) * (Math.log(s[2]) - Math.log(s[1]))), f = C / lam, p = pot(f), mt = H.f(p.m, 2);
        const fout = SOORT.filter((x, j) => j !== i).map(x => x[0]);
        return { mc: true, v: `EM-straling heeft een frequentie van ${mt}·10${K.sup(p.e)} Hz.<br><b>Welke soort straling is dit?</b> Gebruik BiNaS tabel 19B.`, o: K.opties(s[0], H.kies([fout, fout.slice().reverse()])),
          uitleg: `λ = <i>c</i>/<i>f</i> = 2,998·10⁸ / ${mt}·10${K.sup(p.e)} = ${lamTxt(H, lam)}. Volgens BiNaS tabel 19B is dat ${s[0]}.` }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Golflengte, frequentie en fotonenergie vergelijken, licht tegenover geluid, en toepassingen.',
    items: [
    { id: 'u01', type: 'twee', v: 'Röntgenstraling en gammastraling lijken op elkaar.<br><b>Welke heeft de grootste golflengte?</b>', o1: ['Röntgenstraling', 'Gammastraling', 'Ze zijn gelijk'], a1: 0,
      o2: ['Röntgenstraling heeft een kleinere frequentie, en bij gelijke <i>c</i> hoort daar een grotere golflengte bij', 'Gammastraling heeft meer energie per foton, en bij meer energie hoort ook een grotere golflengte', 'Alle EM-golven hebben dezelfde golflengte', 'Röntgenstraling gaat sneller dan gammastraling, en bij gelijke frequentie geeft dat een grotere golflengte'], a2: 0,
      fb1: [null, 'Gamma heeft de grootste frequentie.', 'Ze liggen op verschillende plaatsen in het spectrum.'], fb2: [null, 'Meer energie hoort bij een kleinere golflengte.', 'Nee: alleen de snelheid is gelijk.', 'In vacuüm gaan ze even snel.'], uitleg: '<i>c</i> = <i>f</i>λ: hoe kleiner <i>f</i>, hoe groter λ.' },
    { id: 'u02', type: 'twee', v: 'Op de maan staat een astronaut naast een ontploffing. Een astronaut verderop ziet de lichtflits wel, maar hoort niets.<br><b>Hoe komt dat?</b>', o1: ['Licht gaat door vacuüm, geluid niet', 'Het geluid is op die afstand te zacht'], a1: 0,
      o2: ['EM-golven hebben geen tussenstof nodig; geluidsgolven wel', 'Geluid gaat sneller dan licht en is al voorbij', 'Licht heeft meer energie dan geluid', 'Op de maan is de geluidssnelheid nul omdat het koud is'], a2: 0,
      fb1: [null, 'Ook een hard geluid hoor je daar niet.'], fb2: [null, 'Geluid is veel langzamer.', 'Daar gaat het niet om.', 'Er is geen lucht, dat is het punt.'], uitleg: 'Zonder lucht (vacuüm) kan geluid zich niet voortplanten; licht wel.' },
    { id: 'u03', type: 'twee', v: 'Blauw licht heeft een kleinere golflengte dan rood licht.<br><b>Welke fotonen hebben de meeste energie?</b>', o1: ['Blauwe', 'Rode', 'Ze zijn gelijk'], a1: 0,
      o2: ['Kleinere golflengte → grotere frequentie → grotere <i>E</i><sub>f</sub> = <i>hf</i>', 'Grotere golflengte → meer energie', 'Alle fotonen van zichtbaar licht hebben dezelfde energie', 'Rood licht voelt warmer, dus meer energie'], a2: 0,
      fb1: [null, 'Rood heeft de kleinste frequentie.', 'De energie hangt van de frequentie af.'], fb2: [null, 'Andersom.', 'Nee.', 'Warmte-gevoel zegt niets over de fotonenergie.'], uitleg: '<i>E</i><sub>f</sub> = <i>hf</i> = <i>hc</i>/λ.' },
    { id: 'u04', type: 'twee', v: 'Een sonar zendt een signaal uit naar de bodem op 400 m diepte. De echo komt na 0,52 s terug.<br><b>Gebruikt de sonar EM-golven?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De snelheid is 2 × 400 / 0,52 ≈ 1,5·10³ m s⁻¹, veel kleiner dan de lichtsnelheid', 'Alle signalen onder water zijn EM-golven', 'De snelheid is 400/0,52 = 770 m s⁻¹, dat is de lichtsnelheid in water', 'EM-golven kaatsen niet terug'], a2: 0,
      fb1: [null, 'Reken de snelheid uit en vergelijk.'], fb2: [null, 'Nee: sonar gebruikt geluid.', 'Het signaal gaat heen én terug, en licht is veel sneller.', 'Radar laat zien dat het wel kan.'], uitleg: 'Opgave 11: de sonar gebruikt geluidsgolven (ongeveer de geluidssnelheid in water).' },
    { id: 'u05', type: 'twee', v: 'Licht gaat van lucht naar water. De frequentie blijft hetzelfde.<br><b>Wat gebeurt er met de golflengte?</b>', o1: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk'], a1: 0,
      o2: ['De lichtsnelheid in water is kleiner, en λ = <i>c</i>/<i>f</i>', 'De lichtsnelheid in water is groter', 'De golflengte hangt alleen van de frequentie af', 'De fotonen verliezen energie in water'], a2: 0,
      fb1: [null, 'Is de lichtsnelheid in water groter of kleiner?', 'λ = <i>c</i>/<i>f</i> en <i>c</i> verandert.'], fb2: [null, 'Andersom.', 'Ook de snelheid telt.', 'De frequentie (en dus de energie) blijft gelijk.'], uitleg: 'Opgave 6: in stoffen is de lichtsnelheid kleiner, dus bij gelijke <i>f</i> ook λ.' },
    { id: 'u06', type: 'twee', v: 'Twee radiozenders dicht bij elkaar gebruiken dezelfde frequentie.<br><b>Is dat een probleem?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De signalen gaan elkaar storen: je hoort ze door elkaar', 'De zenders gebruiken samen te veel vermogen', 'De golven heffen elkaar altijd volledig op', 'Radiogolven van dezelfde frequentie gaan langzamer'], a2: 0,
      fb1: [null, 'Wat hoor je dan op die frequentie?'], fb2: [null, 'Daar gaat het niet om.', 'Niet altijd volledig.', 'De snelheid blijft gelijk.'], uitleg: 'Opgave 3d: de signalen interfereren.' },
    { id: 'u07', type: 'twee', v: 'Een radarsysteem gebruikt straling met een frequentie van 3,0 GHz en een met 10 GHz.<br><b>Welke heeft de kleinste golflengte?</b>', o1: ['10 GHz', '3,0 GHz'], a1: 0,
      o2: ['λ = <i>c</i>/<i>f</i>: een grotere frequentie geeft een kleinere golflengte', 'Een grotere frequentie geeft een grotere golflengte', 'Radar met een hogere frequentie gaat sneller', 'De golflengte is bij radar altijd 1 m'], a2: 0,
      fb1: [null, 'Reken λ = <i>c</i>/<i>f</i> uit.'], fb2: [null, 'Andersom.', 'Alle EM-golven gaan even snel.', 'Nee.'], uitleg: 'Opgave 8b: 10 GHz → 0,030 m, 3,0 GHz → 0,10 m.' },
    { id: 'u08', v: 'Waarom kan zonlicht de aarde bereiken, maar het geluid van explosies op de zon niet?', o: ['Licht heeft geen tussenstof nodig; tussen zon en aarde is vacuüm', 'Geluid is te zwak', 'Het geluid wordt door de dampkring van de aarde tegengehouden', 'Licht is veel sneller dan geluid; het geluid is nog onderweg'], a: 0, fb: [null, 'Het geluid is wel hard, maar kan niet door vacuüm.', 'Het komt niet eens tot de dampkring.', 'Dat is waar, maar dat is niet de reden.'], uitleg: 'EM-golven planten zich voort door vacuüm, geluidsgolven niet.' },
    { id: 'u09', v: 'Een foton van uv-straling en een foton van infrarode straling. <b>Welke uitspraak klopt?</b>', o: ['Het uv-foton heeft meer energie en een kleinere golflengte', 'Het uv-foton heeft meer energie en een grotere golflengte', 'Het ir-foton heeft meer energie, want ir is warmtestraling', 'Ze hebben dezelfde energie, want ze gaan even snel'], a: 0, fb: [null, 'Meer energie hoort bij een kleinere golflengte.', 'Warmte-effect is niet hetzelfde als fotonenergie.', 'Dezelfde snelheid, verschillende frequentie.'], uitleg: 'Uv: grotere <i>f</i>, kleinere λ, grotere <i>E</i><sub>f</sub>.' },
    { id: 'u10', v: 'Waarom geven natuurkundigen de energie van fotonen vaak in eV en niet in J?', o: ['Fotonenergieën zijn in joule heel kleine getallen; de eV is een handigere, kleine eenheid', 'Een eV is een grotere eenheid dan een joule, dus krijg je in eV veel kleinere getallen', 'Fotonen hebben geen energie in joule', 'De eV is de SI-eenheid van energie, terwijl de joule alleen in de mechanica wordt gebruikt'], a: 0, fb: [null, '1 eV = 1,602·10⁻¹⁹ J: veel kleiner.', 'Fotonen hebben wel energie in joule.', 'De SI-eenheid is de joule.'], uitleg: 'Zichtbaar licht: een paar eV in plaats van ongeveer 10⁻¹⁹ J.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Formules combineren: E<sub>f</sub> uit λ, λ uit E<sub>f</sub> in eV, aantal fotonen per seconde, looptijd van signalen.',
    templates: [
    { id: 'g-Elam', titel: 'Fotonenergie uit de golflengte', steun: ['b-f', 'b-Ef'], gen(H) {
        const k = H.kies([['nm', 1e-9, 380, 750, 'licht'], ['nm', 1e-9, 120, 370, 'uv-straling'], ['pm', 1e-12, 10, 99, 'röntgenstraling']]), l = H.n(k[2], k[3], 3), lam = l.v * k[1], f = C / lam, E = HP * f, eh = E / EV > 2000 ? 'keV' : 'eV';
        return { tekst: `De golflengte van ${k[4]} is ${l.t} ${k[0]}.<br>Bereken de energie van één foton in ${eh}.`, antw: E, dim: 'E', sig: 3, eenheid: eh,
          valk: [[HP * lam / C, 'Je deelde λ door <i>c</i>: <i>f</i> = <i>c</i>/λ.']],
          uitleg: H.uitw([`λ = ${l.t} ${k[0]} = ${H.f(lam, 3)} m`, '<i>c</i>, <i>h</i> en 1 eV uit BiNaS 7A'], `<i>E</i><sub>f</sub> in ${eh}`, [`<i>f</i> = <i>c</i>/λ = 2,998·10⁸ / ${H.f(lam, 3)} = ${H.f(f, 4)} Hz`, `<i>E</i><sub>f</sub> = <i>hf</i> = 6,626·10⁻³⁴ × ${H.f(f, 4)} = ${H.f(E, 4)} J`, `<i>E</i><sub>f</sub> = ${H.f(E, 4)} / 1,602·10⁻¹⁹ = ${H.f(E / EV, 4)} eV`, '(Of in één keer: <i>E</i><sub>f</sub> = <i>hc</i>/λ.)']) }; } },
    { id: 'g-lamE', titel: 'Golflengte uit de fotonenergie', steun: ['b-om', 'b-lam'], gen(H) {
        const k = H.kies([['eV', 1, 1.8, 3.2, 'nm'], ['eV', 1, 4.0, 9.0, 'nm'], ['keV', 1e3, 20, 120, 'pm']]), v = H.n(k[2], k[3], 2), E = v.v * k[1] * EV, f = E / HP, lam = C / f;
        return { tekst: `Fotonen hebben een energie van ${v.t} ${k[0]}.<br>Bereken de golflengte van deze straling.`, antw: lam, dim: 'L', sig: 2, eenheid: k[4],
          uitleg: H.uitw([`<i>E</i><sub>f</sub> = ${v.t} ${k[0]} = ${H.f(E, 3)} J`, '<i>c</i>, <i>h</i> en 1 eV uit BiNaS 7A'], 'λ', [`<i>f</i> = <i>E</i><sub>f</sub>/<i>h</i> = ${H.f(E, 3)} / 6,626·10⁻³⁴ = ${H.f(f, 3)} Hz`, `λ = <i>c</i>/<i>f</i> = 2,998·10⁸ / ${H.f(f, 3)} = ${H.f(lam, 3)} m`]) }; } },
    { id: 'g-aantal', titel: 'Aantal fotonen per seconde (opgave 5 en 9)', steun: ['b-Ef'], gen(H) {
        const k = H.kies([['een laserpen', 'nm', 1e-9, 520, 660, [1.0, 5.0], 'mW', 1e-3], ['een uv-lamp', 'nm', 1e-9, 250, 370, [5.0, 40], 'W', 1], ['een lamp', 'nm', 1e-9, 450, 650, [2.0, 9.0], 'W', 1]]),
          l = H.n(k[3], k[4], 3), lam = l.v * k[2], P = H.n(k[5][0], k[5][1], 2), Ef = HP * C / lam, N = P.v * k[7] / Ef;
        return { tekst: `${k[0][0].toUpperCase() + k[0].slice(1)} zendt per seconde ${P.t} ${k[6]} aan stralingsvermogen uit, met een golflengte van ${l.t} ${k[1]}.<br>Bereken hoeveel fotonen er per seconde worden uitgezonden.`, antw: N, dim: '-', sig: 2,
          valk: [[P.v / Ef, `Reken ${k[6]} om naar W.`]],
          uitleg: H.uitw([`<i>P</i> = ${P.t} ${k[6]} = ${H.f(P.v * k[7], 2)} W, dus ${H.f(P.v * k[7], 2)} J per seconde`, `λ = ${H.f(lam, 3)} m`], 'aantal fotonen per seconde', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = 6,626·10⁻³⁴ × 2,998·10⁸ / ${H.f(lam, 3)} = ${H.f(Ef, 3)} J`, `aantal = ${H.f(P.v * k[7], 2)} / ${H.f(Ef, 3)} = ${H.f(N, 3)}`]) }; } },
    { id: 'g-radar', titel: 'Radar en echo (opgave 8)', steun: ['b-lam'], gen(H) {
        const d = H.n(1.5, 25, 2), t = 2 * d.v * 1e3 / C;
        return { tekst: `Een radar op een schip zendt een puls uit naar een ander schip op ${d.t} km afstand. De puls kaatst terug en wordt weer ontvangen.<br>Bereken de tijd tussen uitzenden en ontvangen.`, antw: t, dim: 't', sig: 2, eenheid: 'µs',
          valk: [[d.v * 1e3 / C, 'De puls gaat heen én terug.']],
          uitleg: H.uitw([`<i>d</i> = ${d.t} km = ${H.f(d.v * 1e3, 2)} m`, '<i>c</i> = 2,998·10⁸ m s⁻¹'], '<i>t</i>', [`afgelegde afstand: <i>s</i> = 2<i>d</i> = ${H.f(2 * d.v * 1e3, 2)} m`, `<i>t</i> = <i>s</i>/<i>c</i> = ${H.f(2 * d.v * 1e3, 2)} / 2,998·10⁸ = ${H.f(t, 3)} s`]) }; } },
    { id: 'g-afstand', titel: 'Afstand uit de looptijd (opgave 1 en 7)', steun: [], gen(H) {
        const k = H.kies([['Een GPS-satelliet stuurt een signaal naar een ontvanger op aarde. Het signaal doet er', 0.060, 0.080, 'ms', 1e-3, 'km'], ['Het licht van de zon doet er', 495, 505, 's', 1, 'km'], ['Een radarsignaal naar een vliegtuig en terug doet er', 80, 400, 'µs', 1e-6, 'km']]),
          t = H.n(k[1], k[2], 3), echo = k[0].startsWith('Een radar'), s = C * t.v * k[4] / (echo ? 2 : 1);
        return { tekst: `${k[0]} ${t.t} ${k[3]} over.<br>Bereken de afstand${echo ? ' van de radar tot het vliegtuig' : ''}.`, antw: s, dim: 'L', sig: 3, eenheid: k[5],
          valk: echo ? [[2 * s, 'Het signaal gaat heen én terug.']] : [],
          uitleg: H.uitw([`<i>t</i> = ${t.t} ${k[3]} = ${H.f(t.v * k[4], 3)} s`, '<i>c</i> = 2,998·10⁸ m s⁻¹'], '<i>d</i>', [`<i>s</i> = <i>ct</i> = 2,998·10⁸ × ${H.f(t.v * k[4], 3)} = ${H.f(C * t.v * k[4], 4)} m`].concat(echo ? [`heen en terug: <i>d</i> = <i>s</i>/2 = ${H.f(s, 4)} m`] : [])) }; } },
    { id: 'g-gem', titel: 'Gemiddelde fotonenergie van een led (opgave 9)', steun: ['b-Ef'], gen(H) {
        const pr = H.kies([[36, 24, 40], [30, 30, 40], [25, 35, 40], [40, 20, 40]]), lb = 440e-9, lg = 540e-9, lr = 660e-9;
        const Eb = HP * C / lb, Eg = HP * C / lg, Er = HP * C / lr, Egem = (pr[0] * Eb + pr[1] * Eg + pr[2] * Er) / 100;
        return { tekst: `Een witte led zendt fotonen uit van drie kleuren: ${pr[0]}% blauw (440 nm), ${pr[1]}% groen (540 nm) en ${pr[2]}% rood (660 nm).<br>Bereken de gemiddelde energie van een foton.`, antw: Egem, dim: 'E', sig: 2, eenheid: 'J',
          uitleg: H.uitw(['λ = 440, 540 en 660 nm', `percentages: ${pr.join('%, ')}%`], '<i>E</i><sub>gem</sub>', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ: blauw ${H.f(Eb, 3)} J, groen ${H.f(Eg, 3)} J, rood ${H.f(Er, 3)} J`, `<i>E</i><sub>gem</sub> = ${H.f(pr[0] / 100, 2)} × ${H.f(Eb, 3)} + ${H.f(pr[1] / 100, 2)} × ${H.f(Eg, 3)} + ${H.f(pr[2] / 100, 2)} × ${H.f(Er, 3)} = ${H.f(Egem, 3)} J`]) }; } }
  ]}
  ]
};
})();
