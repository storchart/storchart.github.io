/* Individueel oefenen – VWO 5 · H11 Atoomfysica · §11.1 Elektromagnetisch spectrum
   Bron: Polaris natuurkunde vwo 5, hoofdstuk 11 (blz. 160–165), opgaven 1–12.
   Dit bestand definieert ook window.V5H11 (constanten, planckkromme, spectra en energieniveauschema's voor heel H11):
   laad het als eerste van H11.
   Keuze Sjoerd: BiNaS-waarden zoeken leerlingen zelf op (7e editie); de vraag noemt alleen de tabel
   (7A natuurconstanten, 7B deeltjesmassa's, 19B elektromagnetisch spectrum, 20 spectraalplaat, 21A waterstof, 21C ionisatie-energieën).
   Formules die alleen in de opgaven staan (I = σT⁴, Eₙ = −13,6/n²) zitten alleen in het rekenwerk en staan dan in de vraag. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
/* BiNaS 7A en 7B (7e editie) */
const C = 2.998e8, HP = 6.626e-34, EL = 1.602e-19, KW = 2.898e-3, SIG = 5.670e-8, KB = 1.381e-23, ME = 9.109e-31, NA = 6.022e23;
const T7A = 'BiNaS tabel 7A';

/* ── soorten straling (λ in m). Grenzen zoals in het boek (figuur 11.3) en BiNaS 19B; zichtbaar 400–760 nm ── */
const SOORTEN = ['radiogolven', 'microgolven', 'infrarode straling', 'zichtbaar licht', 'ultraviolette straling', 'röntgenstraling', 'gammastraling'];
function soortVan(l) {
  if (l >= 0.3) return 'radiogolven';
  if (l >= 1e-3) return 'microgolven';
  if (l >= 760e-9) return 'infrarode straling';
  if (l >= 400e-9) return 'zichtbaar licht';
  if (l >= 10e-9) return 'ultraviolette straling';
  if (l >= 1e-11) return 'röntgenstraling';
  return 'gammastraling';
}
/* een golflengte die duidelijk midden in een gebied ligt (niet op een grens) */
const MIDDEN = { 'radiogolven': [1, 500], 'microgolven': [0.003, 0.2], 'infrarode straling': [1.2e-6, 200e-6], 'zichtbaar licht': [420e-9, 720e-9], 'ultraviolette straling': [30e-9, 360e-9], 'röntgenstraling': [0.05e-9, 5e-9], 'gammastraling': [0.1e-12, 5e-12] };
function soortOpties(goed) {
  const buren = { 'röntgenstraling': 'gammastraling', 'gammastraling': 'röntgenstraling' };
  const rest = SOORTEN.filter(s => s !== goed).sort(() => Math.random() - 0.5);
  const i = SOORTEN.indexOf(goed), dicht = [SOORTEN[i - 1], SOORTEN[i + 1]].filter(Boolean);
  const af = [...new Set([...dicht, ...rest])].filter(s => s !== goed).slice(0, 3);
  return [goed, ...af].map(s => s.charAt(0).toUpperCase() + s.slice(1));
}

/* ── planckkromme (zwarte straler): I/Δλ in W m⁻² nm⁻¹, λ in nm ── */
const planck = (lnm, T) => { const l = lnm * 1e-9; return 2 * Math.PI * HP * C * C / (l ** 5 * (Math.exp(HP * C / (l * KB * T)) - 1)) * 1e-9; };
const planckOpp = (T, a, b) => { let s = 0; const d = 0.5; for (let l = a + d / 2; l < b; l += d) s += planck(l, T) * d; return s; };

/* ── kleur bij een golflengte (nm), voor spectra ── */
function kleur(l) {
  let r = 0, g = 0, b = 0;
  if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; }
  else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else { r = 1; }
  const f = l < 420 ? 0.3 + 0.7 * (l - 380) / 40 : l > 700 ? 0.3 + 0.7 * (780 - l) / 80 : 1;
  const c = x => Math.round(255 * Math.max(0, Math.min(1, x * f)) ** 0.8);
  return `rgb(${c(r)},${c(g)},${c(b)})`;
}
/* spectrum 380–780 nm: soort 'continu' | 'emissie' | 'absorptie'; lijnen in nm */
let nr = 0;
function svgSpectrum(soort, lijnen = [], o = {}) {
  const W = 460, L = 20, R = 440, h = 46, X = l => L + (l - 380) / 400 * (R - L), id = 'v11s' + (++nr);
  let stops = ''; for (let l = 380; l <= 780; l += 20) stops += `<stop offset="${(l - 380) / 400}" stop-color="${kleur(l)}"/>`;
  let g = `<defs><linearGradient id="${id}">${stops}</linearGradient></defs>`;
  g += `<rect x="${L}" y="10" width="${R - L}" height="${h}" fill="${soort === 'emissie' ? '#000' : `url(#${id})`}"/>`;
  lijnen.forEach(l => { g += `<rect x="${X(l) - 1.5}" y="10" width="3" height="${h}" fill="${soort === 'emissie' ? kleur(l) : '#000'}"/>`; });
  for (let l = 400; l <= 750; l += 50) g += `<line x1="${X(l)}" x2="${X(l)}" y1="${10 + h}" y2="${16 + h}" stroke="#333"/><text x="${X(l)}" y="${30 + h}" font-size="12" text-anchor="middle">${l}</text>`;
  g += `<text x="${R}" y="${46 + h}" font-size="12" font-style="italic" text-anchor="end">λ (nm)</text>`;
  if (o.lab) g += `<text x="${L}" y="${46 + h}" font-size="13">${o.lab}</text>`;
  return `<svg viewBox="0 0 ${W} ${h + 52}" width="${W}">${g}</svg>`;
}

/* ── energieniveauschema ──
   niveaus: [{E: waarde in eV, lab: 'n = 1' (rechts), t: tekst bij de energie (links, standaard de waarde)}]
   pijlen: [{van: E, naar: E, lab: '1', k: kleur, x: 0..1}]  (omhoog = absorptie, omlaag = emissie)
   o.breuk: [Eonder, Eboven] → stuk van de as weggelaten (zoals in BiNaS) */
function svgNiveaus(niveaus, pijlen = [], o = {}) {
  const W = 360, Hh = o.hoog || 300, T = 24, B = Hh - 22, L = 92, R = 260, id = 'v11n' + (++nr);
  const Es = niveaus.map(n => n.E), lo = Math.min(...Es), hi = Math.max(...Es);
  let Y;
  if (o.breuk) {
    const [b1, b2] = o.breuk, onder = b1 - lo, boven = hi - b2, gap = 26, tot = B - T - gap;
    const k = tot / (onder + boven || 1);
    Y = E => E <= b1 ? B - (E - lo) * k : T + (hi - E) * k;
  } else Y = E => B - (E - lo) / (hi - lo || 1) * (B - T);
  let g = `<defs><marker id="${id}" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="9" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#333"/></marker></defs>`;
  g += `<line x1="${L - 18}" x2="${L - 18}" y1="${T - 12}" y2="${B + 4}" stroke="#333"/><text x="${L - 24}" y="${T - 12}" font-size="12" text-anchor="end" font-style="italic">E (eV)</text>`;
  if (o.breuk) { const y = Y(o.breuk[0]) - 13; g += `<path d="M${L - 26},${y + 4} l16,-6 M${L - 26},${y + 10} l16,-6" stroke="#333"/>`; }
  let vorige = -99;
  [...niveaus].sort((a, b) => b.E - a.E).forEach(n => { const y = Y(n.E), ty = Math.max(y, vorige + 13); vorige = ty;
    g += `<line x1="${L}" x2="${R}" y1="${y}" y2="${y}" stroke="#e8590c" stroke-width="2.5"/>`;
    if (ty - y > 1) g += `<line x1="${L - 28}" x2="${L - 2}" y1="${ty - 1}" y2="${y}" stroke="#c2410c" stroke-width=".7"/><line x1="${R + 2}" x2="${R + 6}" y1="${y}" y2="${ty - 1}" stroke="#555" stroke-width=".7"/>`;
    g += `<text x="${L - 30}" y="${ty + 4}" font-size="12" text-anchor="end" fill="#c2410c">${n.t ?? String(n.E).replace('.', ',').replace('-', '−')}</text>`;
    if (n.lab) g += `<text x="${R + 8}" y="${ty + 4}" font-size="12">${n.lab}</text>`; });
  pijlen.forEach((p, i) => { const x = L + (R - L) * (p.x ?? (0.15 + 0.7 * (i + 0.5) / pijlen.length)), y1 = Y(p.van), y2 = Y(p.naar), d = y2 > y1 ? -3 : 3;
    g += `<line x1="${x}" x2="${x}" y1="${y1}" y2="${y2 + d}" stroke="${p.k || '#333'}" stroke-width="2" marker-end="url(#${id})"/>`;
    if (p.lab) g += `<text x="${x + 5}" y="${(y1 + y2) / 2 + 4}" font-size="12" fill="${p.k || '#333'}">${p.lab}</text>`; });
  return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}">${g}</svg>`;
}
/* waterstof zoals in het boek (figuur 11.13): grondtoestand = 0 eV */
const HBOEK = [0, 10.2002, 12.0888, 12.7497, 13.0560, 13.2223, 13.3225];
/* waterstof zoals in BiNaS 21A: geïoniseerd = 0 eV */
const HBINAS = [-13.5950, -3.3948, -1.5062, -0.8453, -0.5390, -0.3743, -0.2750];
const HION = 13.5950;
function svgWaterstof(pijlen = [], binas = false, tot = 5) {
  const nv = (binas ? HBINAS : HBOEK).slice(0, tot).map((E, i) => ({ E, lab: 'n = ' + (i + 1), t: (binas ? E.toFixed(4) : E.toFixed(4)).replace('.', ',').replace('-', '−') }));
  nv.push({ E: binas ? 0 : HION, lab: 'n = ∞', t: (binas ? '0' : '13,5950') });
  return svgNiveaus(nv, pijlen.map(p => ({ ...p, van: (binas ? HBINAS : HBOEK)[p.van - 1] ?? (binas ? 0 : HION), naar: (binas ? HBINAS : HBOEK)[p.naar - 1] ?? (binas ? 0 : HION) })), { hoog: tot > 5 ? 380 : 340, breuk: binas ? [-13.6, -3.6] : [0, 9.8] });
}
const evNaarNm = E => HP * C / (E * EL) * 1e9;
const g4 = (x, n = 4) => x.toFixed(n).replace('.', ',');

window.V5H11 = { C, HP, EL, KW, SIG, KB, ME, NA, T7A, SOORTEN, soortVan, MIDDEN, soortOpties, planck, planckOpp, kleur, svgSpectrum, svgNiveaus, svgWaterstof, HBOEK, HBINAS, HION, evNaarNm, g4 };

const D = window.V5H11;
const GROOT = s => s.charAt(0).toUpperCase() + s.slice(1);

window.OEFENSETS['v5h11-1'] = {
  titel: '§11.1 Elektromagnetisch spectrum',
  boek: 'Polaris vwo 5, §11.1 (blz. 160–161)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Elektromagnetische golven, de golfformule en de soorten straling in het elektromagnetisch spectrum.',
    items: [
    { id: 't01', v: 'Waaruit bestaat elektromagnetische straling?', o: ['Uit wisselende elektrische en magnetische velden', 'Uit trillende moleculen die elkaar steeds aanstoten', 'Uit elektronen die met de lichtsnelheid bewegen', 'Uit wisselende zwaartekrachtvelden'], a: 0, fb: [null, 'Dat is geluid: dat heeft wel een tussenstof nodig.', 'Elektronen in een antenne wekken de golf op, maar de golf zelf bestaat uit velden.', 'Zwaartekracht speelt hier geen rol.'], uitleg: 'Elektromagnetische straling bestaat uit wisselende elektrische en magnetische velden; vandaar de naam.' },
    { id: 't02', v: 'Hoe staan het elektrische en het magnetische veld in een elektromagnetische golf ten opzichte van elkaar?', o: ['Loodrecht op elkaar', 'Evenwijdig aan elkaar', 'Tegengesteld gericht', 'Onder een hoek van 45°'], a: 0, uitleg: 'De wisselende velden staan loodrecht op elkaar en verspreiden zich in alle richtingen (figuur 11.2).' },
    { id: 't03', v: 'Waarom heeft een elektromagnetische golf geen tussenstof (medium) nodig?', o: ['Er trillen alleen elektrische en magnetische velden, geen deeltjes', 'Hij gaat zo snel dat de deeltjes geen tijd hebben om te trillen', 'De ruimte tussen de sterren is gevuld met een beetje gas als medium', 'Omdat de golflengte heel klein is'], a: 0, fb: [null, 'De snelheid is niet de reden.', 'In de ruimte is juist (bijna) geen lucht.', 'Ook radiogolven met een grote golflengte hebben geen tussenstof nodig.'], uitleg: 'Bij geluid trillen deeltjes; bij een elektromagnetische golf alleen velden. Die kunnen ook in vacuüm bestaan.' },
    { id: 't04', v: 'Hoe ontstaat een radiogolf bij een zendmast?', o: ['Een wisselstroom in de antenne wekt een wisselend magnetisch veld op, dat weer een wisselend elektrisch veld opwekt', 'Een wisselstroom in de antenne laat de lucht rond de mast trillen, en die trilling plant zich als golf voort', 'De antenne wordt heet en zendt warmtestraling uit', 'De wisselstroom schiet elektronen uit de antenne weg, die met grote snelheid naar de ontvanger vliegen'], a: 0, uitleg: 'Net als bij een spoel wekt de wisselstroom een wisselend magnetisch veld op; dat wekt een wisselend elektrisch veld op, enzovoort.' },
    { id: 't05', v: 'Hoe groot is de lichtsnelheid in vacuüm?', o: ['2,998·10⁸ m s⁻¹', '3,4·10² m s⁻¹', '2,998·10⁵ m s⁻¹', '6,626·10⁻³⁴ m s⁻¹'], a: 0, fb: [null, 'Dat is ongeveer de geluidssnelheid in lucht.', 'Dat is de lichtsnelheid in km s⁻¹, niet in m s⁻¹.', 'Dat is de constante van Planck (§11.3).'], uitleg: '<i>c</i> = 2,998·10⁸ m s⁻¹ (BiNaS tabel 7A).' },
    { id: 't06', v: 'Welke formule hoort bij de golfformule voor elektromagnetische straling?', o: ['<i>f</i> = <i>c</i>/λ', '<i>f</i> = λ/<i>c</i>', '<i>f</i> = <i>c</i>·λ', '<i>f</i> = 1/λ'], a: 0, fb: [null, 'Kijk naar de eenheden: m / (m s⁻¹) geeft s, geen Hz.', 'Dan krijg je m² s⁻¹.', 'De lichtsnelheid ontbreekt.'], uitleg: '<i>f</i> = <i>c</i>/λ, met <i>c</i> in m s⁻¹, λ in m en <i>f</i> in Hz.' },
    { id: 't07', v: 'In welke eenheden vul je de golfformule <i>f</i> = <i>c</i>/λ in?', o: ['<i>c</i> in m s⁻¹, λ in m, <i>f</i> in Hz', '<i>c</i> in km s⁻¹, λ in nm, <i>f</i> in Hz', '<i>c</i> in m s⁻¹, λ in nm, <i>f</i> in MHz', '<i>c</i> in m s⁻¹, λ in m, <i>f</i> in s'], a: 0, fb: [null, 'Reken altijd eerst om naar m en m s⁻¹.', 'nm moet je eerst omrekenen naar m.', 'Frequentie heeft de eenheid Hz (= s⁻¹), niet s.'], uitleg: 'Gebruik SI-eenheden: m s⁻¹, m en Hz.' },
    { id: 't08', v: 'Wat is bijzonder aan de snelheid van elektromagnetische golven in vacuüm?', o: ['Het is de grootste snelheid die in de natuur voorkomt', 'Hij is groter naarmate de frequentie van de golf hoger is', 'Hij is kleiner dan de geluidssnelheid', 'Hij is groter als de bron naar je toe beweegt'], a: 0, fb: [null, 'In vacuüm hebben alle soorten elektromagnetische straling dezelfde snelheid.', 'Licht is juist bijna een miljoen keer sneller dan geluid.', 'De snelheid is altijd <i>c</i>.'], uitleg: 'Niets gaat sneller dan licht in vacuüm.' },
    { id: 't09', v: 'Waarnaar is het elektromagnetisch spectrum ingedeeld?', o: ['Naar frequentie', 'Naar snelheid', 'Naar amplitude', 'Naar de grootte van de bron'], a: 0, fb: [null, 'Alle soorten hebben in vacuüm dezelfde snelheid.', 'De amplitude zegt iets over de intensiteit, niet over de soort.', 'De bron bepaalt de soort niet.'], uitleg: 'Het spectrum is ingedeeld naar frequentie (of golflengte).' },
    { id: 't10', v: 'Welke volgorde loopt van lage naar hoge frequentie?', o: ['Radiogolven – microgolven – infrarood – zichtbaar – ultraviolet – röntgen – gamma', 'Gamma – röntgen – ultraviolet – zichtbaar – infrarood – microgolven – radiogolven', 'Radiogolven – infrarood – microgolven – zichtbaar – röntgen – ultraviolet – gamma', 'Zichtbaar – infrarood – ultraviolet – radiogolven – röntgen – microgolven – gamma'], a: 0, fb: [null, 'Dat is van hoge naar lage frequentie.', 'Microgolven en infrarood, en ultraviolet en röntgen staan omgewisseld.', 'Kijk naar figuur 11.3.'], uitleg: 'Van lage naar hoge frequentie: radio, micro, infrarood, zichtbaar, ultraviolet, röntgen, gamma.' },
    { id: 't11', v: 'Tussen welke frequenties loopt het elektromagnetisch spectrum ongeveer?', o: ['Van 10³ Hz tot 10²⁴ Hz', 'Van 400 Hz tot 760 Hz', 'Van 10⁸ Hz tot 10¹⁰ Hz', 'Van 20 Hz tot 20 000 Hz'], a: 0, fb: [null, '400–760 is het zichtbare gebied, maar dan in nanometer.', 'Dat is alleen een deel van de radiogolven en microgolven.', 'Dat is het hoorbare gebied van geluid.'], uitleg: 'Van radiogolven (10³ Hz) tot gammastraling (10²⁴ Hz).' },
    { id: 't12', v: 'Tussen welke golflengtes ligt zichtbaar licht ongeveer?', o: ['400 nm en 760 nm', '400 m en 760 m', '10 nm en 400 nm', '760 nm en 1 mm'], a: 0, fb: [null, 'Dat zijn radiogolven.', 'Dat is ultraviolet.', 'Dat is infrarood.'], uitleg: 'Zichtbaar licht: van violet (≈ 400 nm) tot rood (≈ 760 nm).' },
    { id: 't13', v: 'Welke soort straling heeft de kleinste golflengte?', o: ['Gammastraling', 'Radiogolven', 'Ultraviolette straling', 'Infrarode straling'], a: 0, fb: [null, 'Radiogolven hebben juist de grootste golflengte.', 'Röntgen- en gammastraling hebben een nog kleinere golflengte.', 'Infrarood heeft een grotere golflengte dan zichtbaar licht.'], uitleg: 'Hoogste frequentie = kleinste golflengte: gammastraling.' },
    { id: 't14', v: 'Welke soort straling gebruikt een magnetron, wifi en bluetooth?', o: ['Microgolven', 'Radiogolven', 'Infrarode straling', 'Ultraviolette straling'], a: 0, uitleg: 'Microgolven, bijvoorbeeld 2,45 GHz in een magnetron. Microgolven kunnen brandwonden veroorzaken.' },
    { id: 't15', v: 'Welke straling nemen warmtecamera\'s waar?', o: ['Infrarode straling', 'Ultraviolette straling', 'Microgolven', 'Röntgenstraling'], a: 0, uitleg: 'Infrarode straling (warmtestraling) wordt door alle voorwerpen uitgezonden.' },
    { id: 't16', v: 'Welke straling kan DNA-schade veroorzaken en wordt in zonnebanken gebruikt?', o: ['Ultraviolette straling', 'Infrarode straling', 'Radiogolven', 'Microgolven'], a: 0, uitleg: 'Ultraviolette straling: je wordt er bruin van, je kunt er voorwerpen mee ontsmetten en het kan DNA-schade veroorzaken.' },
    { id: 't17', v: 'Welke straling komt vrij bij het verval van radioactieve stoffen?', o: ['Gammastraling', 'Röntgenstraling', 'Ultraviolette straling', 'Microgolven'], a: 0, uitleg: 'Gammastraling. Wordt gebruikt bij diagnoses en radiotherapie; bij kernafval vormt het het grootste probleem.' },
    { id: 't18', v: 'Waarvoor worden radiogolven gebruikt?', o: ['Voor communicatie: radio, radar, navigatie- en communicatiesatellieten', 'Voor verwarming: voedsel opwarmen, infraroodlampen en vloerverwarming', 'Voor onderzoek: botten zichtbaar maken en bagage controleren', 'Om voorwerpen te ontsmetten'], a: 0, fb: [null, 'Dat zijn microgolven (magnetron).', 'Dat is röntgenstraling.', 'Dat is ultraviolette straling.'], uitleg: 'Radiogolven worden gebruikt voor communicatie; ze hebben geen invloed op atomen en moleculen.' },
    { id: 't19', v: 'Welke straling gebruik je voor de bagagecheck op een vliegveld?', o: ['Röntgenstraling', 'Gammastraling', 'Microgolven', 'Infrarode straling'], a: 0, uitleg: 'Röntgenstraling: ook voor röntgenfoto\'s (hoofdstuk 12) en beveiliging op luchthavens.' },
    { id: 't20', v: 'In welke BiNaS-tabel vind je een overzicht van het elektromagnetisch spectrum met golflengtes en toepassingen?', o: ['Tabel 19B', 'Tabel 7A', 'Tabel 21C', 'Tabel 25A'], a: 0, fb: [null, 'Tabel 7A bevat natuurconstanten, zoals <i>c</i>.', 'Tabel 21C bevat ionisatie-energieën.', 'Tabel 25A is de isotopentabel.'], uitleg: 'BiNaS 19B: Elektromagnetisch spectrum, algemeen overzicht (19A: zichtbaar licht).' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'De golfformule f = c/λ en s = c·t, met omrekenen van nm, MHz en GHz. Zoek c op in BiNaS tabel 7A.',
    templates: [
    { id: 'b-f', titel: 'Frequentie berekenen uit de golflengte', gen(H) {
        const o = H.kies([{ eh: 'nm', a: 400, b: 750, f: 1e-9, w: 'Licht' }, { eh: 'm', a: 1.0, b: 9.0, f: 1, w: 'Een radiogolf' }, { eh: 'cm', a: 1.0, b: 30, f: 1e-2, w: 'Een microgolf' }, { eh: 'µm', a: 1.0, b: 50, f: 1e-6, w: 'Infrarode straling' }, { eh: 'nm', a: 100, b: 380, f: 1e-9, w: 'Ultraviolette straling' }]);
        const l = H.n(o.a, o.b, 3), lm = l.v * o.f, f = C / lm;
        return { tekst: `${o.w} heeft een golflengte van ${l.t} ${o.eh}. Zoek <i>c</i> op in ${T7A}.<br>Bereken de frequentie.`, antw: f, dim: 'f', sig: 3, eenheid: 'Hz',
          valk: [[C / l.v, `Je hebt de golflengte niet omgerekend van ${o.eh} naar m.`]],
          uitleg: H.uitw([`λ = ${l.t} ${o.eh} = ${H.f(lm, 3)} m`, '<i>c</i> = 2,998·10⁸ m s⁻¹'], '<i>f</i>', [`<i>f</i> = <i>c</i>/λ = 2,998·10⁸ / ${H.f(lm, 3)} = ${H.f(f, 4)} Hz`]) }; } },
    { id: 'b-l', titel: 'Golflengte berekenen uit de frequentie', gen(H) {
        const o = H.kies([{ eh: 'MHz', a: 88, b: 108, f: 1e6, w: 'Een FM-radiozender zendt uit op', u: 'm' }, { eh: 'GHz', a: 1.0, b: 9.9, f: 1e9, w: 'Een wifi-router of magnetron werkt op', u: 'cm' }, { eh: 'kHz', a: 150, b: 900, f: 1e3, w: 'Een AM-zender zendt uit op', u: 'm' }, { eh: 'MHz', a: 700, b: 990, f: 1e6, w: 'Een 5G-antenne zendt uit op', u: 'cm' }]);
        const fq = H.n(o.a, o.b, 3), f = fq.v * o.f, l = C / f;
        return { tekst: `${o.w} ${fq.t} ${o.eh}. Zoek <i>c</i> op in ${T7A}.<br>Bereken de golflengte.`, antw: l, dim: 'L', sig: 3, eenheid: o.u,
          uitleg: H.uitw([`<i>f</i> = ${fq.t} ${o.eh} = ${H.f(f, 3)} Hz`, '<i>c</i> = 2,998·10⁸ m s⁻¹'], 'λ', ['<i>f</i> = <i>c</i>/λ → λ = <i>c</i>/<i>f</i>', `λ = 2,998·10⁸ / ${H.f(f, 3)} = ${H.f(l, 4)} m`]) }; } },
    { id: 'b-l-nm', titel: 'Golflengte in nm uit een frequentie', gen(H) {
        const fq = H.n(4.0, 7.4, 3), f = fq.v * 1e14, l = C / f;
        return { tekst: `Licht heeft een frequentie van ${fq.t}·10¹⁴ Hz. Zoek <i>c</i> op in ${T7A}.<br>Bereken de golflengte.`, antw: l, dim: 'L', sig: 3, eenheid: 'nm',
          uitleg: H.uitw([`<i>f</i> = ${fq.t}·10¹⁴ Hz`], 'λ in nm', [`λ = <i>c</i>/<i>f</i> = 2,998·10⁸ / ${fq.t}·10¹⁴ = ${H.f(l, 4)} m = ${H.f(l * 1e9, 4)} nm`]) }; } },
    { id: 'b-tijd', titel: 'Hoe lang doet licht erover?', gen(H) {
        const o = H.kies([{ w: 'van de zon naar de aarde', s: [1.471, 1.521], e: 11, u: 's' }, { w: 'van de maan naar de aarde', s: [3.63, 4.06], e: 8, u: 's' }, { w: 'van een gps-satelliet naar je telefoon', s: [2.02, 2.60], e: 7, u: 'ms' }, { w: 'van een geostationaire satelliet naar de aarde', s: [3.58, 3.95], e: 7, u: 'ms' }]);
        const s = H.n(o.s[0], o.s[1], 3), sm = s.v * 10 ** o.e, t = sm / C;
        return { tekst: `De afstand ${o.w} is op een bepaald moment ${H.f(sm, 3)} m. Zoek <i>c</i> op in ${T7A}.<br>Bereken hoe lang het signaal erover doet.`, antw: t, dim: 't', sig: 3, eenheid: o.u,
          uitleg: H.uitw([`<i>s</i> = ${H.f(sm, 3)} m`, '<i>c</i> = 2,998·10⁸ m s⁻¹'], '<i>t</i>', ['<i>s</i> = <i>c</i>·<i>t</i> → <i>t</i> = <i>s</i>/<i>c</i>', `<i>t</i> = ${H.f(sm, 3)} / 2,998·10⁸ = ${H.f(t, 4)} s`]) }; } },
    { id: 'b-soort-l', titel: 'Soort straling bij een golflengte', gen(H) {
        const s = H.kies(D.SOORTEN), [a, b] = D.MIDDEN[s], l = Math.exp(Math.log(a) + Math.random() * Math.log(b / a));
        const [w, eh] = l >= 1 ? [l, 'm'] : l >= 1e-3 ? [l * 1e3, 'mm'] : l >= 1e-6 ? [l * 1e6, 'µm'] : l >= 1e-9 ? [l * 1e9, 'nm'] : [l * 1e12, 'pm'];
        return { mc: true, v: `Straling heeft een golflengte van ${H.f(w, 2)} ${eh}. Gebruik zo nodig BiNaS tabel 19B.<br><b>Welke soort straling is dit?</b>`, o: D.soortOpties(s),
          uitleg: `${H.f(w, 2)} ${eh} = ${H.f(l, 2)} m. Dat valt in het gebied van de <b>${s}</b>. Zichtbaar licht loopt van 400 nm tot 760 nm; kleinere golflengtes: ultraviolet, röntgen, gamma; grotere: infrarood, microgolven, radiogolven.` }; } },
    { id: 'b-soort-f', titel: 'Soort straling bij een frequentie', gen(H) {
        const s = H.kies(D.SOORTEN), [a, b] = D.MIDDEN[s], l = Math.exp(Math.log(a) + Math.random() * Math.log(b / a)), f = C / l;
        return { mc: true, v: `Straling heeft een frequentie van ${H.f(f, 2)} Hz. Zoek <i>c</i> op in ${T7A} en gebruik zo nodig BiNaS tabel 19B.<br><b>Welke soort straling is dit?</b>`, o: D.soortOpties(s),
          uitleg: `λ = <i>c</i>/<i>f</i> = 2,998·10⁸ / ${H.f(f, 2)} = ${H.f(l, 2)} m. Dat is <b>${s}</b>. Hoe hoger de frequentie, hoe kleiner de golflengte.` }; } }
    ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Eigenschappen en toepassingen van elektromagnetische straling, en hoe die straling ontstaat.',
    items: [
    { id: 'u01', type: 'twee', v: 'Astronauten op de maan kunnen elkaar zonder radio niet horen, maar wel zien.<br><b>Waardoor komt dat?</b>', o1: ['Licht heeft geen tussenstof nodig, geluid wel', 'Licht is veel sneller dan geluid', 'Op de maan is het voor geluid te koud'], a1: 0,
      o2: ['Een elektromagnetische golf bestaat uit trillende velden, geluid uit trillende deeltjes', 'Geluidsgolven worden door het felle zonlicht op de maan tegengehouden, licht zelf niet', 'In vacuüm gaat licht langzamer', 'De helm houdt trillingen van buiten tegen, terwijl licht door het vizier heen kan'], a2: 0,
      fb1: [null, 'Het gaat niet om de snelheid: geluid komt helemaal niet aan.', 'Geluid kan ook in koude lucht bestaan.'], fb2: [null, 'Licht en geluid hinderen elkaar niet.', 'In vacuüm is licht juist het snelst.', 'Ook zonder helm zou er in vacuüm geen geluid zijn.'], uitleg: 'Op de maan is (bijna) vacuüm. Geluid heeft deeltjes nodig die trillen, licht niet.' },
    { id: 'u02', type: 'twee', v: 'Een sonarsignaal van een schip doet 0,52 s over 400 m heen en 400 m terug.<br><b>Is sonar een elektromagnetische golf?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Een elektromagnetische golf doet over 800 m maar 2,7·10⁻⁶ s', 'Sonar gaat door water en dat kan licht niet', 'Sonar heeft een te kleine frequentie', 'De tijd is te kort voor een elektromagnetische golf'], a2: 0,
      fb2: [null, 'Licht gaat wel door water.', 'Ook radiogolven hebben een kleine frequentie.', 'De tijd is juist veel te lang.'], uitleg: '<i>t</i> = <i>s</i>/<i>c</i> = 800 / 3,0·10⁸ = 2,7·10⁻⁶ s. Sonar is veel langzamer: het is geluid.' },
    { id: 'u03', type: 'twee', v: 'De frequentie van een elektromagnetische golf wordt twee keer zo groot.<br><b>Wat gebeurt er met de golflengte?</b>', o1: ['Die wordt twee keer zo klein', 'Die wordt twee keer zo groot', 'Die blijft gelijk'], a1: 0,
      o2: ['<i>c</i> = <i>f</i>·λ is constant, dus <i>f</i> en λ zijn omgekeerd evenredig', 'Een hogere frequentie betekent dat de golf sneller gaat', 'De golflengte hangt alleen af van de bron', 'Frequentie en golflengte zijn recht evenredig'], a2: 0,
      fb2: [null, 'In vacuüm is de snelheid altijd <i>c</i>.', 'Ook de bron kan de lichtsnelheid niet veranderen.', 'Dan zou <i>c</i> = <i>f</i>/λ moeten gelden.'], uitleg: 'λ = <i>c</i>/<i>f</i>: bij een twee keer zo grote frequentie is de golflengte twee keer zo klein.' },
    { id: 'u04', type: 'twee', v: 'Voor 5G gebruikt men radiogolven met een hogere frequentie dan voor 4G. Het bereik van een 5G-antenne is kleiner.<br><b>Is het duurder om met 5G het hele land te bereiken?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Met een kleiner bereik per antenne heb je meer antennes nodig', 'Golven met een hogere frequentie zijn duurder om op te wekken', '5G-golven gaan langzamer', 'Een hogere frequentie geeft een grotere golflengte'], a2: 0,
      fb2: [null, 'Het gaat om het aantal antennes.', 'Alle radiogolven gaan met de lichtsnelheid.', 'Een hogere frequentie geeft juist een kleinere golflengte.'], uitleg: 'Kleinere cellen → meer antennes voor dezelfde oppervlakte.' },
    { id: 'u05', type: 'twee', v: 'Onderzeeboten communiceren met radiogolven van 80 Hz (golflengte 3,7·10⁶ m). Binnen één golflengte vindt nauwelijks demping plaats.<br><b>Waarom kiest men voor zo\'n lage frequentie?</b>', o1: ['De golven reiken heel ver', 'De golven bevatten veel energie', 'De golven gaan sneller'], a1: 0,
      o2: ['De golflengte is duizenden kilometers, dus over grote afstand is er weinig demping', 'Radiogolven met een lage frequentie gaan sneller door water, dus zijn ze er eerder', 'Bij een lage frequentie hoort een grotere amplitude, dus begint het signaal sterker', 'Lage frequenties worden niet door de atmosfeer geabsorbeerd'], a2: 0,
      fb2: [null, 'De snelheid hangt niet van de frequentie af.', 'De amplitude hangt niet van de frequentie af.', 'Het gaat hier om water, niet om de atmosfeer.'], uitleg: 'λ = 3750 km: over die afstand is er nauwelijks demping, dus het signaal komt heel ver.' },
    { id: 'u06', type: 'twee', v: 'De atmosfeer laat zichtbaar licht vrijwel volledig door, maar absorbeert straling met een golflengte kleiner dan 300 nm vrijwel helemaal.<br><b>Beschermt de atmosfeer ons zo tegen schadelijke straling?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Straling met een kleinere golflengte dan zichtbaar licht (ultraviolet, röntgen, gamma) is schadelijk', 'Zichtbaar licht is de schadelijkste straling, omdat we die van alle straling het sterkst waarnemen', 'Straling met een grote golflengte heeft de meeste energie, en die wordt door de atmosfeer geabsorbeerd', 'Alle elektromagnetische straling is even schadelijk'], a2: 0,
      fb2: [null, 'Zichtbaar licht komt juist door de atmosfeer heen.', 'Juist kleine golflengtes (hoge frequenties) zijn schadelijk.', 'Radiogolven hebben geen invloed op atomen en moleculen.'], uitleg: 'Ultraviolet, röntgen en gamma kunnen schade veroorzaken; de atmosfeer houdt die grotendeels tegen.' },
    { id: 'u07', type: 'twee', v: 'Gps-satellieten zenden signalen uit met een frequentie tussen 1 en 2 GHz (golflengte 15–30 cm). De atmosfeer absorbeert bij die golflengtes vrijwel niets.<br><b>Is de atmosfeer een probleem voor gps?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Bij 15–30 cm is de atmosferische absorptie bijna 0 %', 'Microgolven worden altijd volledig geabsorbeerd', 'De satellieten zijn te ver weg', 'Radiogolven worden door wolken tegengehouden'], a2: 0,
      fb2: [null, 'Bij deze golflengtes niet.', 'Afstand zorgt niet voor absorptie in de atmosfeer.', 'Deze golven gaan juist door wolken heen.'], uitleg: 'Bij deze golflengtes is de atmosferische absorptie bijna 0 %, dus de signalen komen aan.' },
    { id: 'u08', v: 'In een dipoolantenne loopt een wisselstroom. Wat gebeurt er met de richting van het magnetische en het elektrische veld rond de antenne?', o: ['Die keren voortdurend om, omdat de stroom steeds van richting verandert', 'Die blijven steeds gelijk', 'Alleen het magnetische veld keert om, want het hangt af van de stroom', 'Alleen het elektrische veld keert om, want het hangt af van de lading'], a: 0, fb: [null, 'Bij een wisselstroom verandert de stroomrichting steeds.', 'Het elektrische veld hangt af van het ladingsverschil, en dat keert ook om.', 'Het magnetische veld hangt af van de stroomrichting, en die keert ook om.'], uitleg: 'De stroom keert steeds om, dus het magnetische veld en het ladingsverschil (elektrisch veld) ook.' },
    { id: 'u09', v: 'Je mobiele telefoon werkt met radiogolven van ongeveer 1–3 GHz. Een bliksem zendt vooral straling uit van 1–100 kHz. Heeft je telefoon daar last van?', o: ['Nee, de frequenties liggen ver uit elkaar', 'Ja, alle elektromagnetische straling stoort elkaar', 'Ja, want bliksem zendt gammastraling uit', 'Nee, want bliksem zendt geen elektromagnetische straling uit'], a: 0, fb: [null, 'Alleen straling met (bijna) dezelfde frequentie stoort.', 'Bliksem zendt vooral straling met lage frequenties uit.', 'Een bliksem zendt wel elektromagnetische straling uit: de emp.'], uitleg: 'Het spectrum van de bliksem ligt bij kHz; de telefoon werkt bij GHz.' },
    { id: 'u10', type: 'twee', v: 'Radiogolven, licht en röntgenstraling komen uit de ruimte naar de aarde.<br><b>Komen ze tegelijk aan als ze tegelijk vertrekken bij een verre bron?</b>', o1: ['Ja', 'Nee, röntgen is sneller', 'Nee, radiogolven zijn sneller'], a1: 0,
      o2: ['In vacuüm hebben alle elektromagnetische golven dezelfde snelheid <i>c</i>', 'Straling met meer energie per foton gaat sneller door de ruimte', 'Straling met een grotere golflengte legt per trilling meer afstand af', 'Röntgenstraling wordt onderweg vertraagd'], a2: 0,
      fb1: [null, 'De snelheid hangt niet af van de frequentie.', 'De snelheid hangt niet af van de golflengte.'], fb2: [null, 'Energie per foton verandert de snelheid niet.', 'De golflengte verandert de snelheid niet.', 'In vacuüm gaat alles met <i>c</i>.'], uitleg: 'Alle soorten elektromagnetische straling gaan in vacuüm met 2,998·10⁸ m s⁻¹.' },
    { id: 'u11', v: 'Een antenne zendt het best uit als hij ongeveer een halve golflengte lang is. Welke antenne hoort bij de hoogste frequentie?', o: ['De kortste antenne', 'De langste antenne', 'Alle antennes even lang', 'Dat hangt af van de stroomsterkte'], a: 0, fb: [null, 'Een lange antenne hoort bij een grote golflengte en dus een lage frequentie.', 'De lengte bepaalt de golflengte.', 'De stroomsterkte bepaalt niet de frequentie.'], uitleg: 'Korte antenne → kleine golflengte → hoge frequentie (<i>f</i> = <i>c</i>/λ).' },
    { id: 'u12', type: 'twee', v: 'In een magnetron (2,45 GHz) warmt eten op. Ultraviolette straling kan DNA beschadigen.<br><b>Welke straling heeft de hoogste frequentie?</b>', o1: ['Ultraviolette straling', 'Microgolven'], a1: 0,
      o2: ['Ultraviolet heeft een kleinere golflengte dan zichtbaar licht en microgolven juist een grotere', 'Microgolven laten het eten opwarmen, dus trillen ze sneller en hebben ze de hoogste frequentie', 'Straling die je niet kunt zien heeft altijd een hogere frequentie dan straling die je wel ziet', 'GHz is de grootste eenheid'], a2: 0,
      fb2: [null, 'Opwarmen zegt niets over de frequentie.', 'Ook microgolven en radiogolven zie je niet.', 'Ultraviolet heeft een frequentie van ongeveer 10¹⁵ Hz = 10⁶ GHz.'], uitleg: 'Microgolven: ~10⁹–10¹¹ Hz. Ultraviolet: ~10¹⁵–10¹⁶ Hz.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Radar en sonar, nauwkeurigheid van gps, antennes, het aantal antennes voor een netwerk.',
    templates: [
    { id: 'g-radar', titel: 'Afstand met radar (heen en terug)', steun: ['b-tijd'], gen(H) {
        const t = H.n(20, 900, 2), s = C * t.v * 1e-6 / 2;
        return { tekst: `Een radar zendt een puls radiogolven uit. Die weerkaatst tegen een vliegtuig en komt ${t.t} µs na het uitzenden terug. Zoek <i>c</i> op in ${T7A}.<br>Bereken de afstand van het vliegtuig tot de radar.`, antw: s, dim: 'L', sig: 2, eenheid: 'km',
          valk: [[2 * s, 'De puls gaat heen én terug: deel de afstand door 2.']],
          uitleg: H.uitw([`<i>t</i> = ${t.t} µs = ${H.f(t.v * 1e-6, 2)} s (heen en terug)`], '<i>s</i>', [`totale weg: <i>c</i>·<i>t</i> = 2,998·10⁸ × ${H.f(t.v * 1e-6, 2)} = ${H.f(2 * s, 3)} m`, `afstand = ½ × ${H.f(2 * s, 3)} = ${H.f(s, 3)} m`]) }; } },
    { id: 'g-sonar', titel: 'Sonar of elektromagnetische golf? (opgave 5)', steun: ['b-tijd'], gen(H) {
        const d = H.n(150, 900, 2), v = 1.5e3, t = 2 * d.v / v, tem = 2 * d.v / C, r = t / tem;
        return { tekst: `Een sonarsignaal kaatst op een diepte van ${d.t} m tegen de bodem en is na ${H.f(t, 2)} s terug. Zoek <i>c</i> op in ${T7A}.<br>Bereken hoeveel keer zo lang het sonarsignaal erover doet als een elektromagnetische golf over dezelfde weg zou doen.`, antw: r, dim: '-', sig: 2, eenheid: '-', marge: 0.03,
          uitleg: H.uitw([`weg = 2 × ${d.t} = ${H.f(2 * d.v, 2)} m`, `<i>t</i><sub>sonar</sub> = ${H.f(t, 2)} s`], 'verhouding', [`<i>t</i><sub>EM</sub> = <i>s</i>/<i>c</i> = ${H.f(2 * d.v, 2)} / 2,998·10⁸ = ${H.f(tem, 3)} s`, `verhouding = ${H.f(t, 2)} / ${H.f(tem, 3)} = ${H.f(r, 3)}`, 'Sonar is dus geen elektromagnetische golf (het is geluid).']) }; } },
    { id: 'g-gps', titel: 'Nauwkeurigheid van een gps-meting (opgave 9)', steun: ['b-tijd'], gen(H) {
        const e = H.kies([9, 10, 11]), dt = 5 * 10 ** -(e + 1), ds = C * dt;
        return { tekst: `Een navigatieapparaat meet hoe lang een signaal van een satelliet erover doet. De meting heeft een onnauwkeurigheid van ±${H.f(dt, 1)} s. Zoek <i>c</i> op in ${T7A}.<br>Bereken de bijbehorende onnauwkeurigheid in de afstand.`, antw: ds, dim: 'L', sig: 2, eenheid: ds < 0.01 ? 'mm' : 'cm',
          uitleg: H.uitw([`Δ<i>t</i> = ${H.f(dt, 1)} s`], 'Δ<i>s</i>', [`Δ<i>s</i> = <i>c</i>·Δ<i>t</i> = 2,998·10⁸ × ${H.f(dt, 1)} = ${H.f(ds, 3)} m`]) }; } },
    { id: 'g-antenne', titel: 'Lengte van een dipoolantenne', steun: ['b-l'], gen(H) {
        const o = H.kies([{ w: 'een FM-zender van', eh: 'MHz', a: 88, b: 108, f: 1e6, u: 'cm' }, { w: 'een wifi-router van', eh: 'GHz', a: 2.4, b: 5.8, f: 1e9, u: 'cm' }, { w: 'een portofoon van', eh: 'MHz', a: 140, b: 470, f: 1e6, u: 'cm' }]);
        const fq = H.n(o.a, o.b, 3), l = C / (fq.v * o.f), L = l / 2;
        return { tekst: `Een dipoolantenne zendt het best uit als hij een halve golflengte lang is. De antenne is voor ${o.w} ${fq.t} ${o.eh}. Zoek <i>c</i> op in ${T7A}.<br>Bereken de lengte van de antenne.`, antw: L, dim: 'L', sig: 3, eenheid: o.u,
          valk: [[l, 'Dat is de hele golflengte; de antenne is een halve golflengte lang.']],
          uitleg: H.uitw([`<i>f</i> = ${fq.t} ${o.eh} = ${H.f(fq.v * o.f, 3)} Hz`], 'lengte antenne', [`λ = <i>c</i>/<i>f</i> = 2,998·10⁸ / ${H.f(fq.v * o.f, 3)} = ${H.f(l, 4)} m`, `lengte = ½λ = ${H.f(L, 4)} m`]) }; } },
    { id: 'g-cellen', titel: 'Aantal 5G-antennes (opgave 6)', steun: ['b-l'], gen(H) {
        const z = H.kies([200, 250, 300, 400]), p = H.kies([{ n: 'Groningen', A: 2960 }, { n: 'Utrecht', A: 1560 }, { n: 'Drenthe', A: 2680 }, { n: 'Zeeland', A: 2930 }, { n: 'Flevoland', A: 2410 }]);
        const Ac = (z / 1000) ** 2, N = p.A / Ac;
        return { tekst: `Een 5G-cel is ongeveer ${z} m bij ${z} m. De oppervlakte van de provincie ${p.n} is ${p.A} km².<br>Bereken hoeveel 5G-antennes nodig zijn voor de hele provincie.`, antw: N, dim: '-', sig: 2, eenheid: '-', marge: 0.03,
          uitleg: H.uitw([`cel: ${z} m × ${z} m`, `<i>A</i> = ${p.A} km²`], 'aantal antennes', [`oppervlakte cel = ${H.f(z / 1000, 2)} × ${H.f(z / 1000, 2)} = ${H.f(Ac, 2)} km²`, `aantal = ${p.A} / ${H.f(Ac, 2)} = ${H.f(N, 3)}`]) }; } },
    { id: 'g-golven', titel: 'Aantal golflengtes over een afstand', steun: ['b-l'], gen(H) {
        const fq = H.n(1.0, 9.0, 2), d = H.n(1.0, 9.0, 2), l = C / (fq.v * 1e9), N = d.v * 1e3 / l;
        return { tekst: `Een zender werkt met microgolven van ${fq.t} GHz. Het signaal gaat naar een ontvanger op ${d.t} km afstand. Zoek <i>c</i> op in ${T7A}.<br>Bereken hoeveel golflengtes er tussen zender en ontvanger passen.`, antw: N, dim: '-', sig: 2, eenheid: '-',
          uitleg: H.uitw([`<i>f</i> = ${fq.t}·10⁹ Hz`, `<i>d</i> = ${H.f(d.v * 1e3, 2)} m`], 'aantal golflengtes', [`λ = <i>c</i>/<i>f</i> = 2,998·10⁸ / ${fq.t}·10⁹ = ${H.f(l, 3)} m`, `aantal = ${H.f(d.v * 1e3, 2)} / ${H.f(l, 3)} = ${H.f(N, 3)}`]) }; } }
    ]}
  ]
};
})();
