/* Individueel oefenen – VWO 6 · H14 Astrofysica · §14.1 Energie van sterren
   Bron: Polaris natuurkunde vwo 6, blz. 36–41. Opbouw en sjabloonformaat: zie v5-h8-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const KW = 2.90e-3, U = 1.66054e-27, UMEV = 931.494, C = 2.998e8, ME = 0.000549, EV = 1.602e-19;
const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
/* getal in s significante cijfers, vanaf 10³ en onder 10⁻² als a·10ⁿ */
function sci(x, s) {
  if (x === 0) return '0';
  let e = Math.floor(Math.log10(Math.abs(x))); let m = Number((x / 10 ** e).toPrecision(s));
  if (Math.abs(m) >= 10) { m /= 10; e += 1 }
  if (e >= 3 || e <= -3) return m.toFixed(s - 1).replace('.', ',') + '·10' + String(e).split('').map(c => SUP[c]).join('');
  const d = Math.max(0, s - 1 - e); return (x).toFixed(d).replace('.', ',');
}
const KWT = '(<i>k</i><sub>W</sub> = 2,90·10⁻³ m K)';
/* atoommassa's (u) */
const M = { H1: 1.007825, H2: 2.014102, He3: 3.016029, He4: 4.002603, Be8: 8.005305, C12: 12.000000, O16: 15.994915, Ne20: 19.992440, Mg24: 23.985042, Si28: 27.976927, Fe56: 55.934942 };
const fu = x => String(x.toFixed(6)).replace('.', ',');
/* reacties: links/rechts als [aantal, atoom]; pos = aantal positronen; dmE = elektronencorrectie in me */
const REACTIES = [
  { naam: '4 ¹₁H → ⁴₂He + 2 ⁰₊₁e', l: [[4, 'H1']], r: [[1, 'He4']], pos: 2, corr: 4, tekst: 'vier waterstofkernen fuseren tot een heliumkern en twee positronen', kort: 'waterstoffusie' },
  { naam: '¹₁H + ¹₁H → ²₁H + ⁰₊₁e', l: [[2, 'H1']], r: [[1, 'H2']], pos: 1, corr: 2, tekst: 'twee waterstofkernen fuseren tot een deuteriumkern en een positron', kort: 'eerste stap van de waterstoffusie' },
  { naam: '¹₁H + ²₁H → ³₂He', l: [[1, 'H1'], [1, 'H2']], r: [[1, 'He3']], pos: 0, corr: 0, tekst: 'een waterstofkern en een deuteriumkern fuseren tot een helium-3-kern', kort: 'tweede stap van de waterstoffusie' },
  { naam: '2 ³₂He → ⁴₂He + 2 ¹₁H', l: [[2, 'He3']], r: [[1, 'He4'], [2, 'H1']], pos: 0, corr: 0, tekst: 'twee helium-3-kernen fuseren tot een helium-4-kern en twee waterstofkernen', kort: 'derde stap van de waterstoffusie' },
  { naam: '⁴₂He + ⁸₄Be → ¹²₆C', l: [[1, 'He4'], [1, 'Be8']], r: [[1, 'C12']], pos: 0, corr: 0, tekst: 'een heliumkern en een beryllium-8-kern fuseren tot een koolstof-12-kern', kort: 'heliumfusie' },
  { naam: '¹²₆C + ⁴₂He → ¹⁶₈O', l: [[1, 'C12'], [1, 'He4']], r: [[1, 'O16']], pos: 0, corr: 0, tekst: 'een koolstof-12-kern en een heliumkern fuseren tot een zuurstof-16-kern', kort: 'vorming van zuurstof' },
  { naam: '2 ¹²₆C → ²⁰₁₀Ne + ⁴₂He', l: [[2, 'C12']], r: [[1, 'Ne20'], [1, 'He4']], pos: 0, corr: 0, tekst: 'twee koolstof-12-kernen fuseren tot een neon-20-kern en een heliumkern', kort: 'koolstoffusie' },
  { naam: '2 ¹²₆C → ²⁴₁₂Mg', l: [[2, 'C12']], r: [[1, 'Mg24']], pos: 0, corr: 0, tekst: 'twee koolstof-12-kernen fuseren tot een magnesium-24-kern', kort: 'koolstoffusie' },
  { naam: '2 ²⁸₁₄Si → ⁵⁶₂₆Fe + 2 ⁰₊₁e', l: [[2, 'Si28']], r: [[1, 'Fe56']], pos: 2, corr: 4, tekst: 'twee silicium-28-kernen fuseren tot een ijzer-56-kern en twee positronen', kort: 'siliciumfusie' }
];
const NAAMVAN = { H1: '¹H', H2: '²H', He3: '³He', He4: '⁴He', Be8: '⁸Be', C12: '¹²C', O16: '¹⁶O', Ne20: '²⁰Ne', Mg24: '²⁴Mg', Si28: '²⁸Si', Fe56: '⁵⁶Fe' };
const som = kant => kant.reduce((s, [n, a]) => s + n * M[a], 0);
const dmVan = R => som(R.l) - som(R.r) - R.corr * ME;
const massaTekst = R => { const set = [...new Set([...R.l, ...R.r].map(x => x[1]))]; return set.map(a => `<i>m</i>(${NAAMVAN[a]}) = ${fu(M[a])} u`).join('<br>') + (R.pos ? '<br><i>m</i><sub>e</sub> = 0,000549 u' : ''); };
const dmStap = R => {
  const kant = k => k.map(([n, a]) => (n > 1 ? n + ' × ' : '') + fu(M[a])).join(' + ');
  if (R.pos) return `Links zitten in de atomen ${R.corr - R.pos} elektronen meer dan rechts en er ontstaan ${R.pos} positron${R.pos > 1 ? 'en' : ''}: trek ${R.corr} × <i>m</i><sub>e</sub> af.<br>Δ<i>m</i> = ${kant(R.l)} − ${kant(R.r)} − ${R.corr} × 0,000549 = ${dmVan(R).toFixed(6).replace('.', ',')} u`;
  return `Links en rechts evenveel elektronen: je mag met atoommassa's rekenen.<br>Δ<i>m</i> = ${kant(R.l)} − (${kant(R.r)}) = ${dmVan(R).toFixed(6).replace('.', ',')} u`;
};
/* planckkromme, genormeerd op top = 10 */
function planck(T, lmax) { const p = []; const f = l => 1 / (l ** 5 * (Math.exp(0.014388 / (l * T)) - 1)); const top = f(KW / T);
  for (let l = 20; l <= lmax; l += lmax / 200) { p.push([l, 10 * f(l * 1e-9) / top]) } return p; }
const GEBIED = l => l < 400e-9 ? 0 : l < 750e-9 ? 1 : l < 1e-3 ? 2 : 3;
const GEBIEDNAAM = ['ultraviolet', 'zichtbaar licht', 'infrarood', 'radiogolven (microgolven)'];

window.OEFENSETS['v6h14-1'] = {
  titel: '§14.1 Energie van sterren',
  boek: 'Polaris vwo 6, §14.1 (blz. 36–37)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Kernfusie, massadefect, E = mc², planckkromme, wet van Wien en absorptiespectra.',
    items: [
    { id: 't01', v: 'Waar komt de energie van een ster vandaan?', o: ['Kernfusie in de kern van de ster', 'Verbranding van waterstof met zuurstof', 'Kernsplijting van zware elementen', 'Radioactief verval in de buitenlaag'], a: 0, fb: [null, 'Verbranding is een chemische reactie; die levert veel te weinig energie.', 'Bij sterren gaat het om het samensmelten van lichte kernen.', 'De energie ontstaat in de kern, niet in de buitenlaag.'], uitleg: 'In de kern fuseren waterstofkernen tot helium. Daarbij wordt massa omgezet in energie.' },
    { id: 't02', v: 'Welke reactievergelijking hoort bij de totale kernfusiereactie in de zon?', o: ['4 ¹₁H → ⁴₂He + 2 ⁰₊₁e', '4 ¹₁H → ⁴₂He + 2 ⁰₋₁e', '2 ¹₁H → ⁴₂He', '4 ¹₁H → ⁴₂He + 2 ¹₀n'], a: 0, fb: [null, 'Ladingsbehoud: links +4, rechts +2. Er moeten dus twee positieve deeltjes bij.', 'Klopt niet met het massagetal: links 2, rechts 4.', 'Neutronen hebben geen lading: links +4, rechts +2.'], uitleg: 'Vier protonen worden één heliumkern (2 protonen, 2 neutronen) plus twee positronen.' },
    { id: 't03', v: 'Wat is het massadefect bij een kernreactie?', o: ['Het verschil tussen de massa vóór en ná de reactie', 'De massa van de deeltjes die bij de reactie vrijkomen', 'De massa van de elektronen in de atomen', 'De massa die je vergeet in je berekening'], a: 0, uitleg: 'Massadefect Δ<i>m</i> = massa vóór − massa ná. Die massa is omgezet in energie.' },
    { id: 't04', v: 'Welke formule geeft het verband tussen massa en energie?', o: ['<i>E</i> = <i>mc</i>²', '<i>E</i> = ½<i>mc</i>²', '<i>E</i> = <i>mc</i>', '<i>E</i> = <i>mgh</i>'], a: 0, fb: [null, 'Dat lijkt op kinetische energie; die is het niet.', 'De lichtsnelheid staat in het kwadraat.', 'Dat is zwaarte-energie.'], uitleg: 'Einstein: <i>E</i> = <i>mc</i>², met <i>m</i> het massadefect in kg.' },
    { id: 't05', v: 'In welke eenheden vul je <i>E</i> = <i>mc</i>² in?', o: ['<i>E</i> in J, <i>m</i> in kg, <i>c</i> in m s⁻¹', '<i>E</i> in MeV, <i>m</i> in u, <i>c</i> in m s⁻¹', '<i>E</i> in J, <i>m</i> in u, <i>c</i> in km s⁻¹', '<i>E</i> in eV, <i>m</i> in g, <i>c</i> in m s⁻¹'], a: 0, fb: [null, 'Met u en MeV mag het alleen via 1 u ≙ 931,494 MeV, niet met <i>c</i> invullen.', 'Gebruik SI-eenheden.', 'Gebruik SI-eenheden.'], uitleg: 'SI: J, kg en m s⁻¹.' },
    { id: 't06', v: 'Met hoeveel energie komt een massa van 1 u overeen?', o: ['931,494 MeV', '1,66054·10⁻²⁷ J', '1,602·10⁻¹⁹ J', '0,511 MeV'], a: 0, fb: [null, 'Dat is de massa van 1 u in kg, geen energie.', 'Dat is 1 eV in joule.', 'Dat is de energie van de massa van een elektron.'], uitleg: '1 u = 1,66054·10⁻²⁷ kg ≙ 931,494 MeV.' },
    { id: 't07', v: 'In je tabellenboek staan atoommassa\'s. Waarom moet je bij de fusie 4 ¹H → ⁴He + 2 e⁺ opletten?', o: ['De atoommassa\'s bevatten ook de massa van de elektronen', 'De atoommassa\'s zijn in kg gegeven', 'De atoommassa\'s gelden alleen voor stabiele atomen', 'De atoommassa\'s bevatten ook de massa van de positronen'], a: 0, uitleg: 'In een ster zijn de kernen los van de elektronen. Trek dus de elektronmassa\'s af om kernmassa\'s te krijgen (voorbeeld 1).' },
    { id: 't08', v: 'Waarom vindt kernfusie in een ster plaats?', o: ['De temperatuur is zo hoog dat de kernen zeer grote kinetische energieën hebben', 'De vrije elektronen trekken de kernen van alle kanten zo sterk naar elkaar toe', 'De kernen zijn bij die temperatuur neutraal, zodat ze elkaar niet meer afstoten', 'Er is in de ster geen zwaartekracht'], a: 0, fb: [null, 'Bij die temperatuur zijn de elektronen al los van de kernen.', 'Kernen zijn positief en stoten elkaar af; daarom is er juist zoveel energie nodig.', 'De zwaartekracht zorgt juist voor de hoge druk.'], uitleg: 'Temperatuur, dichtheid en druk zijn extreem hoog; de kernen botsen met zoveel energie dat ze kunnen fuseren.' },
    { id: 't09', v: 'Wat is de effectieve temperatuur van een ster?', o: ['De temperatuur aan het oppervlak van de ster', 'De temperatuur in de kern van de ster', 'De gemiddelde temperatuur van de hele ster', 'De temperatuur die nodig is voor kernfusie'], a: 0, uitleg: 'De oppervlaktetemperatuur kun je meten; die noem je de effectieve temperatuur.' },
    { id: 't10', v: 'Wat staat er in een planckkromme uitgezet?', o: ['De intensiteit per nm tegen de golflengte', 'De golflengte tegen de temperatuur', 'De intensiteit tegen de afstand tot de ster', 'De energie tegen de tijd'], a: 0, uitleg: 'Een planckkromme toont de intensiteit van de uitgezonden straling per nm (<i>I</i>/Δλ) als functie van de golflengte.' },
    { id: 't11', v: 'Hoe verschuift de piek van de planckkromme als de ster heter is?', o: ['Naar een kleinere golflengte', 'Naar een grotere golflengte', 'De piek blijft op dezelfde golflengte', 'De piek verdwijnt'], a: 0, fb: [null, 'Kijk naar figuur 14.3: de piek van 6500 K ligt links van die van 4000 K.', 'De top ligt bij λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i>.', 'Er is altijd een piek.'], uitleg: 'Wet van Wien: λ<sub>max</sub>·<i>T</i> = constant. Hogere <i>T</i> → kleinere λ<sub>max</sub>.' },
    { id: 't12', v: 'Welke formule is de wet van Wien?', o: ['λ<sub>max</sub>·<i>T</i> = <i>k</i><sub>W</sub>', 'λ<sub>max</sub> = <i>k</i><sub>W</sub>·<i>T</i>', '<i>P</i> = σ<i>AT</i>⁴', 'λ<sub>max</sub>·<i>f</i> = <i>c</i>'], a: 0, fb: [null, 'Dan zou een hetere ster een grotere golflengte hebben.', 'Dat is de wet van Stefan-Boltzmann (§14.3).', 'Dat is het verband tussen golflengte, frequentie en lichtsnelheid.'], uitleg: 'λ<sub>max</sub>·<i>T</i> = <i>k</i><sub>W</sub>.' },
    { id: 't13', v: 'Hoe groot is de constante van Wien?', o: ['2,90·10⁻³ m K', '5,670·10⁻⁸ W m⁻² K⁻⁴', '2,90·10⁻³ m K⁻¹', '6,63·10⁻³⁴ J s'], a: 0, fb: [null, 'Dat is de constante van Stefan-Boltzmann.', 'Kijk naar de eenheid: λ·<i>T</i> geeft m·K.', 'Dat is de constante van Planck.'], uitleg: '<i>k</i><sub>W</sub> = 2,90·10⁻³ m K.' },
    { id: 't14', v: 'In welke eenheid vul je de temperatuur in bij de wet van Wien?', o: ['K', '°C', '°F', 'Dat maakt niet uit'], a: 0, uitleg: 'Altijd in kelvin; reken °C om met <i>T</i> = <i>t</i> + 273.' },
    { id: 't15', v: 'Betelgeuze is roodachtig en Rigel A blauwachtig. Welke ster heeft de hoogste effectieve temperatuur?', o: ['Rigel A', 'Betelgeuze', 'Ze zijn even heet', 'Dat kun je aan de kleur niet zien'], a: 0, fb: [null, 'Rood is bij sterren juist koeler: de piek ligt bij grote golflengte.', 'De kleur verschilt, dus de temperatuur ook.', 'Wel: de kleur hangt af van de plaats van de piek.'], uitleg: 'Piek in het ultraviolet → kleine λ<sub>max</sub> → hoge <i>T</i>.' },
    { id: 't16', v: 'Bij welke golflengte ligt de piek in het spectrum van de zon ongeveer?', o: ['500 nm', '100 nm', '1000 nm', '5000 nm'], a: 0, uitleg: 'Ongeveer 500 nm, midden in het zichtbare gebied: wit licht.' },
    { id: 't17', v: 'Wat is een absorptiespectrum?', o: ['Een continu spectrum met donkere lijnen', 'Een spectrum met alleen een paar heldere lijnen', 'Een spectrum zonder kleuren', 'Een spectrum met alleen infrarood'], a: 0, fb: [null, 'Dat is een emissiespectrum (lijnenspectrum).', 'Het continue spectrum is er wel.', 'Het hele spectrum is aanwezig, met lijnen eruit.'], uitleg: 'Een absorptiespectrum is een continu spectrum waarin donkere lijnen ontbreken.' },
    { id: 't18', v: 'Hoe heten de donkere lijnen in het spectrum van een ster?', o: ['Fraunhoferlijnen', 'Planckkrommen', 'Emissielijnen', 'Spectraallijnen van Wien'], a: 0, uitleg: 'Fraunhoferlijnen.' },
    { id: 't19', v: 'Hoe ontstaan de fraunhoferlijnen?', o: ['Atomen in de buitenlaag (fotosfeer) van de ster absorberen straling van bepaalde golflengtes', 'Atomen in de kern van de ster zenden bij de kernfusie straling van bepaalde golflengtes uit', 'De dampkring van de aarde zendt licht uit', 'Het licht wordt in de telescoop gebroken, waardoor er donkere strepen tussen de kleuren komen'], a: 0, uitleg: 'De atoomsoorten in de fotosfeer absorberen golflengtes die kenmerkend zijn voor die atoomsoort.' },
    { id: 't20', v: 'Wat kun je afleiden uit de plaats van de fraunhoferlijnen?', o: ['Welke atoomsoorten in de buitenlaag van de ster zitten', 'Hoe hoog de effectieve temperatuur van de ster is', 'Hoe groot de afstand van de ster tot de aarde is', 'De massa van de ster'], a: 0, fb: [null, 'De temperatuur haal je uit de piek van het continue spectrum.', 'Dat haal je niet uit de lijnen.', 'Dat haal je niet uit de lijnen.'], uitleg: 'De plaats van de lijnen → samenstelling; de intensiteit van de lijnen → concentratie.' },
    { id: 't21', v: 'Een fraunhoferlijn met een golflengte van 656,28 nm wijst op de aanwezigheid van …', o: ['waterstof', 'helium', 'natrium', 'zuurstof'], a: 0, uitleg: '656,28 nm is een bekende waterstoflijn (Hα).' },
    { id: 't22', v: 'Wat zegt de intensiteit van een fraunhoferlijn?', o: ['Iets over de concentratie van die atoomsoort', 'Iets over de temperatuur in de kern', 'Iets over de snelheid van de ster', 'Niets'], a: 0, uitleg: 'Hoe sterker de absorptie, hoe meer van die atoomsoort.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eén formule: wet van Wien of E = mc² (met omrekenen van u, MeV, nm, °C).',
    templates: [
    { id: 'b-wien-l', titel: 'Wet van Wien: λ<sub>max</sub> berekenen', gen(H) {
        const T = H.n(2500, 30000, 2), l = KW / T.v, eh = l < 1e-6 ? 'nm' : 'µm', sig = 2;
        return { tekst: `Een ster heeft een effectieve temperatuur van ${sci(T.v, 2)} K. ${KWT}<br>Bereken de golflengte waarbij de ster de meeste straling uitzendt.`, antw: l, dim: 'L', sig, eenheid: eh,
          uitleg: H.uitw([`<i>T</i> = ${sci(T.v, 2)} K`, '<i>k</i><sub>W</sub> = 2,90·10⁻³ m K'], 'λ<sub>max</sub>', ['λ<sub>max</sub>·<i>T</i> = <i>k</i><sub>W</sub> → λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i>', `λ<sub>max</sub> = 2,90·10⁻³ / ${sci(T.v, 2)} = ${H.f(l, 3)} m`, eh === 'nm' ? `= ${H.f(l * 1e9, 3)} nm` : `= ${H.f(l * 1e6, 3)} µm`]) }; } },
    { id: 'b-wien-T', titel: 'Wet van Wien: temperatuur berekenen', gen(H) {
        const l = H.n(120, 1100, 3), T = KW / (l.v * 1e-9), sig = 3;
        return { tekst: `De planckkromme van een ster heeft zijn top bij ${l.t} nm. ${KWT}<br>Bereken de effectieve temperatuur van de ster.`, antw: T, dim: 'temp', sig, eenheid: 'K',
          uitleg: H.uitw([`λ<sub>max</sub> = ${l.t} nm = ${H.f(l.v * 1e-9, 3)} m`], '<i>T</i>', ['<i>T</i> = <i>k</i><sub>W</sub>/λ<sub>max</sub>', `<i>T</i> = 2,90·10⁻³ / ${H.f(l.v * 1e-9, 3)} = ${sci(T, 4)} K`]) }; } },
    { id: 'b-wien-C', titel: 'Wet van Wien met °C', gen(H) {
        const o = H.kies([{ w: 'De huid van een mens', t: [31, 37] }, { w: 'Een kopje thee', t: [60, 90] }, { w: 'Een kookplaat', t: [250, 450] }, { w: 'Lava', t: [900, 1200] }, { w: 'De gloeidraad van een lamp', t: [2200, 2700] }, { w: 'Het oppervlak van Venus', t: [440, 470] }]);
        const tc = H.int(o.t[0], o.t[1]), T = tc + 273, l = KW / T, sig = 3, eh = l > 1e-6 ? 'µm' : 'nm';
        return { tekst: `${o.w} heeft een temperatuur van ${tc} °C. ${KWT}<br>Bereken bij welke golflengte de uitgezonden straling de grootste intensiteit heeft.`, antw: l, dim: 'L', sig, eenheid: eh,
          valk: [[KW / tc, 'Je vulde de temperatuur in °C in. Reken eerst om naar kelvin: <i>T</i> = <i>t</i> + 273.']],
          uitleg: H.uitw([`<i>T</i> = ${tc} + 273 = ${T} K`], 'λ<sub>max</sub>', ['λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i>', `λ<sub>max</sub> = 2,90·10⁻³ / ${T} = ${H.f(l, 3)} m`]) }; } },
    { id: 'b-u-MeV', titel: 'Massadefect in u → energie in MeV', gen(H) {
        const dm = H.n(0.0010, 0.0300, 3), E = dm.v * UMEV * 1.602e-13, sig = 3;
        return { tekst: `Bij een kernreactie is het massadefect ${H.f(dm.v, 3)} u. (1 u ≙ 931,494 MeV)<br>Bereken de energie die vrijkomt.`, antw: E, dim: 'E', sig, eenheid: 'MeV',
          uitleg: H.uitw([`Δ<i>m</i> = ${H.f(dm.v, 3)} u`, '1 u ≙ 931,494 MeV'], '<i>E</i> in MeV', [`<i>E</i> = ${H.f(dm.v, 3)} × 931,494 = ${H.f(dm.v * UMEV, 4)} MeV`]) }; } },
    { id: 'b-u-J', titel: 'Massadefect in u → energie in J', gen(H) {
        const dm = H.n(0.0010, 0.0300, 3), m = dm.v * U, E = m * C * C, sig = 3;
        return { tekst: `Bij een kernreactie is het massadefect ${H.f(dm.v, 3)} u. (1 u = 1,66054·10⁻²⁷ kg, <i>c</i> = 2,998·10⁸ m s⁻¹)<br>Bereken de energie die vrijkomt.`, antw: E, dim: 'E', sig, eenheid: 'J',
          uitleg: H.uitw([`Δ<i>m</i> = ${H.f(dm.v, 3)} u`], '<i>E</i> in J', [`Δ<i>m</i> = ${H.f(dm.v, 3)} × 1,66054·10⁻²⁷ = ${H.f(m, 4)} kg`, `<i>E</i> = <i>mc</i>² = ${H.f(m, 4)} × (2,998·10⁸)² = ${H.f(E, 4)} J`]) }; } },
    { id: 'b-E-dm', titel: 'Energie → massadefect', gen(H) {
        const E = H.n(1.0, 30, 3), dm = E.v / UMEV * U, sig = 3;
        return { tekst: `Bij een fusiereactie komt ${E.t} MeV vrij. (1 u ≙ 931,494 MeV, 1 u = 1,66054·10⁻²⁷ kg)<br>Bereken het massadefect.`, antw: dm, dim: 'm', sig, eenheid: 'u',
          uitleg: H.uitw([`<i>E</i> = ${E.t} MeV`], 'Δ<i>m</i>', [`Δ<i>m</i> = ${E.t} / 931,494 = ${H.f(E.v / UMEV, 4)} u`]) }; } },
    { id: 'b-Emc2', titel: '<i>E</i> = <i>mc</i>² met kg', gen(H) {
        const mm = H.n(1.0, 9.9, 2), ex = H.int(-30, -28), m = mm.v * 10 ** ex, E = m * C * C, sig = 2;
        return { tekst: `Bij één fusiereactie is het massadefect ${sci(m, 2)} kg. (<i>c</i> = 2,998·10⁸ m s⁻¹)<br>Bereken de energie die bij deze reactie vrijkomt.`, antw: E, dim: 'E', sig, eenheid: 'J',
          uitleg: H.uitw([`Δ<i>m</i> = ${sci(m, 2)} kg`], '<i>E</i>', [`<i>E</i> = <i>mc</i>² = ${sci(m, 2)} × (2,998·10⁸)² = ${H.f(E, 3)} J`]) }; } }
    ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Kernfusie, kleur en temperatuur van sterren, spectra.',
    items: [
    { id: 'u01', type: 'twee', v: 'De piek in het spectrum van ster A ligt bij 400 nm, die van ster B bij 800 nm.<br><b>Welke ster heeft de hoogste effectieve temperatuur?</b>', o1: ['Ster A', 'Ster B', 'Even heet'], a1: 0,
      o2: ['λ<sub>max</sub>·<i>T</i> is constant: kleinere λ<sub>max</sub> hoort bij hogere <i>T</i>', 'Een grotere golflengte hoort bij meer energie', 'Rood licht is warmer dan blauw licht', 'De piek zegt niets over de temperatuur'], a2: 0,
      fb2: [null, 'Juist kortere golflengtes horen bij meer energie per foton.', 'Bij sterren is het omgekeerd: rood = koeler.', 'De piek bepaalt via Wien juist de temperatuur.'], uitleg: 'Wien: <i>T</i> = <i>k</i><sub>W</sub>/λ<sub>max</sub>. Ster A is twee keer zo heet als ster B.' },
    { id: 'u02', v: 'De effectieve temperatuur van een ster verdubbelt. Wat gebeurt er met λ<sub>max</sub>?', o: ['Die wordt 2× zo klein', 'Die wordt 2× zo groot', 'Die wordt 16× zo klein', 'Die blijft gelijk'], a: 0, fb: [null, 'λ<sub>max</sub> en <i>T</i> zijn omgekeerd evenredig.', 'De factor 16 (= 2⁴) hoort bij het vermogen (§14.3).', 'λ<sub>max</sub>·<i>T</i> = constant.'], uitleg: 'λ<sub>max</sub>·<i>T</i> = constant: omgekeerd evenredig.' },
    { id: 'u03', type: 'twee', v: 'Mars is een rode planeet.<br><b>Kun je met de wet van Wien uit die rode kleur de temperatuur van Mars bepalen?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Het rode licht is weerkaatst zonlicht; het wordt niet door Mars zelf uitgezonden', 'Mars staat te ver van ons af om de golflengte van de piek nauwkeurig te kunnen meten', 'De wet van Wien geldt alleen voor sterren in de hoofdreeks, niet voor planeten', 'Rood licht heeft geen piek'], a2: 0,
      fb2: [null, 'Afstand speelt geen rol bij de plaats van de piek.', 'De wet van Wien geldt voor elke (zwarte) straler.', 'Het gaat erom waar het licht vandaan komt.'], uitleg: 'De bodem absorbeert blauw zonlicht en weerkaatst rood. Die kleur ontstaat niet door de temperatuur van Mars.' },
    { id: 'u04', type: 'twee', v: 'Het spectrum van Venus heeft een piek in het zichtbare gebied en een piek in het infrarood.<br><b>Waar komt de piek in het zichtbare gebied vandaan?</b>', o1: ['Van de zon', 'Van Venus zelf'], a1: 0,
      o2: ['Venus is daar veel te koud voor; het is door Venus weerkaatst zonlicht', 'Venus is door het broeikaseffect zo heet dat het zelf licht uitzendt', 'Venus heeft een dikke dampkring, die zelf zichtbaar licht uitzendt', 'Alle planeten zenden zichtbaar licht uit'], a2: 0,
      fb2: [null, 'Venus is ongeveer 720 K; de zon 5800 K.', 'Een dampkring maakt Venus niet heet genoeg voor zichtbaar licht.', 'Bij ~700 K ligt de piek in het infrarood.'], uitleg: 'Venus (≈720 K) straalt zelf in het infrarood. De zichtbare piek is weerkaatst zonlicht.' },
    { id: 'u05', type: 'twee', v: 'Bij de fusie 4 ¹H → ⁴He + 2 e⁺ vergelijk je de massa vóór en ná de reactie.<br><b>Is de massa ná de reactie kleiner dan vóór de reactie?</b>', o1: ['Ja', 'Nee, massa blijft altijd behouden'], a1: 0,
      o2: ['Het massadefect is omgezet in energie (<i>E</i> = <i>mc</i>²)', 'Er ontsnappen deeltjes uit de ster', 'De heliumkern is kleiner dan vier protonen samen', 'Positronen hebben een negatieve massa'], a2: 0,
      fb2: [null, 'Het massaverschil zit niet in ontsnappende deeltjes.', 'Het gaat om massa, niet om grootte.', 'Positronen hebben een gewone (positieve) massa.'], uitleg: 'Massa kan worden omgezet in energie: het massadefect levert de energie van de ster.' },
    { id: 'u06', type: 'twee', v: 'Je berekent het massadefect van 4 ¹H → ⁴He + 2 e⁺ met de atoommassa\'s uit je tabellenboek zonder correctie.<br><b>Is je uitkomst goed?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Links zitten 4 elektronen in de atomen, rechts maar 2; je moet de elektronmassa\'s corrigeren', 'Links en rechts staan evenveel deeltjes, dus vallen de elektronmassa\'s tegen elkaar weg', 'De positronen hebben een positieve lading, dus je moet hun massa juist bij de linkerkant optellen', 'Je moet in kg rekenen, niet in u'], a2: 0,
      fb2: [null, 'Alleen als links en rechts evenveel elektronen zitten.', 'De positronen horen er juist bij.', 'Rekenen in u mag prima.'], uitleg: 'Δ<i>m</i> = 4<i>m</i>(¹H) − <i>m</i>(⁴He) − 4<i>m</i><sub>e</sub>: twee elektronen te veel links en twee positronen rechts.' },
    { id: 'u07', type: 'twee', v: 'Bij de reactie 2 ⁴He → ⁸Be is het massadefect negatief.<br><b>Wat betekent dat?</b>', o1: ['Er is energie nodig voor deze reactie', 'Er komt energie vrij bij deze reactie', 'De reactie gaat heel erg langzaam'], a1: 0,
      o2: ['De massa na de reactie is groter dan ervoor; dat verschil moet als energie worden toegevoerd', 'De massa na de reactie is kleiner dan ervoor; dat verschil komt als energie vrij', 'Twee heliumkernen verdwijnen en er komt één kern voor terug, dus er is massa verloren gegaan', 'Beryllium is lichter dan helium'], a2: 0,
      fb2: [null, 'Het bestaat wel: de massa neemt dan toe.', 'Ze worden samen één berylliumkern.', 'Een ⁸Be-kern is zwaarder dan twee ⁴He-kernen.'], uitleg: 'Massa neemt toe → energie nodig. Daarom valt ⁸Be ook snel weer uiteen in twee heliumkernen.' },
    { id: 'u08', type: 'twee', v: 'In de grafiek van de bindingsenergie per kerndeeltje ligt de top bij ijzer (Fe-56).<br><b>Kan een gewone ster door fusie elementen maken die zwaarder zijn dan ijzer?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Na ijzer neemt de bindingsenergie per kerndeeltje af: fusie kost dan energie', 'IJzer is radioactief en vervalt al voordat er een zwaardere kern kan ontstaan', 'Er is geen ijzer in sterren', 'Zware kernen zijn te groot om door de elektronenwolken heen te kunnen botsen'], a2: 0,
      fb2: [null, 'Fe-56 is juist zeer stabiel.', 'IJzer ontstaat wel in zware sterren.', 'Het gaat om energie, niet om grootte.'], uitleg: 'Tot ijzer levert fusie energie op. Zwaardere elementen ontstaan pas bij een supernova.' },
    { id: 'u09', type: 'twee', v: 'Een spectrum bevat een continu deel en een aantal scherpe, hoge pieken omhoog.<br><b>Wat zijn die pieken?</b>', o1: ['Emissielijnen', 'Absorptielijnen', 'Fraunhoferlijnen'], a1: 0,
      o2: ['Bij die golflengtes is er juist méér licht: aangeslagen atomen zenden straling uit', 'Bij die golflengtes wordt er licht geabsorbeerd door de atomen in de fotosfeer', 'Het zijn de toppen van de planckkrommen van verschillende lagen in de ster', 'Pieken ontstaan door het dopplereffect'], a2: 0,
      fb2: [null, 'Absorptie geeft een dip, geen piek.', 'Een planckkromme is breed, geen scherpe piek.', 'Het dopplereffect verschuift lijnen alleen.'], uitleg: 'Een scherpe piek omhoog is een emissielijn. Fraunhoferlijnen zijn donkere absorptielijnen.' },
    { id: 'u10', type: 'twee', v: 'Een exoplaneet zonder atmosfeer schuift voor zijn ster langs.<br><b>Verandert de vorm van het sterspectrum (afgezien van de totale hoeveelheid licht)?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Zonder atmosfeer worden er geen extra golflengtes geabsorbeerd', 'De planeet zendt zelf licht uit dat bij het sterlicht komt', 'De planeet weerkaatst alleen blauw licht', 'De planeet beweegt, dus verschuiven de lijnen van de ster'], a2: 0,
      fb2: [null, 'Een planeet is veel te koud voor zichtbaar licht.', 'Het gaat om licht dat door de planeet heen of langs gaat.', 'Er is geen dopplerverschuiving door het blokkeren.'], uitleg: 'Alleen een atmosfeer absorbeert specifieke golflengtes. Zonder atmosfeer wordt van alle golflengtes even veel geblokkeerd.' },
    { id: 'u11', type: 'twee', v: 'Een astronoom kijkt alleen naar het continue deel van een sterspectrum.<br><b>Welke eigenschap van de ster kan hij daaruit bepalen?</b>', o1: ['De effectieve temperatuur', 'De samenstelling van de buitenlaag', 'De samenstelling van de kern'], a1: 0,
      o2: ['De plaats van de piek geeft via de wet van Wien de temperatuur', 'De donkere lijnen in het continue deel geven de temperatuur', 'De kleur van de lijnen geeft de samenstelling', 'Het continue deel komt uit de kern en geeft de kerntemperatuur'], a2: 0,
      fb2: [null, 'Lijnen geven de samenstelling, niet de temperatuur.', 'Voor samenstelling heb je de lijnen nodig.', 'De straling komt van het oppervlak.'], uitleg: 'Continu spectrum → temperatuur (Wien). Lijnen → samenstelling buitenlaag.' },
    { id: 'u12', type: 'twee', v: 'Radiotelescopen zijn gevoelig voor radiogolven.<br><b>Waarom kun je radiogolven op aarde goed waarnemen?</b>', o1: ['Ze gaan vrijwel ongehinderd door de atmosfeer en de bewolking', 'Ze worden door de atmosfeer versterkt voordat ze aankomen', 'Ze hebben een korte golflengte en veel energie per foton'], a1: 0,
      o2: ['De atmosfeer absorbeert radiogolven nauwelijks', 'Radiogolven hebben veel energie per foton', 'Radiogolven komen alleen van heel hete sterren', 'De zon zendt geen radiogolven uit'], a2: 0,
      fb2: [null, 'Radiofotonen hebben juist weinig energie.', 'Radiogolven horen bij lage temperaturen.', 'Ook de zon zendt radiogolven uit.'], uitleg: 'Radiogolven passeren atmosfeer, wolken en interstellair stof.' },
    { id: 'u13', type: 'twee', v: 'De zon bestaat voor ongeveer 70% uit waterstof. Je berekent de levensduur alsof álle waterstof fuseert.<br><b>Is de werkelijke levensduur langer of korter dan je uitkomst?</b>', o1: ['Korter', 'Langer'], a1: 0,
      o2: ['Alleen in de kern zijn druk en temperatuur hoog genoeg voor fusie', 'De zon straalt steeds minder vermogen uit naarmate ze ouder wordt', 'Helium fuseert ook en levert daarna nog een keer evenveel energie', 'Massa wordt tijdens het fuseren groter'], a2: 0,
      fb2: [null, 'Dat zou de levensduur juist verlengen.', 'Dat speelt pas aan het eind; het verklaart het grote verschil niet.', 'De massa neemt juist af.'], uitleg: 'De buitenlagen fuseren niet; slechts een deel van de waterstof wordt omgezet.' },
    { id: 'u14', v: 'Bij welke stap van de waterstoffusie komt de meeste energie vrij?', o: ['Bij de stap met het grootste massadefect', 'Bij de eerste stap', 'Bij de stap met de meeste deeltjes', 'Bij de stap waarbij positronen ontstaan'], a: 0, fb: [null, 'Kijk naar het massadefect, niet naar de volgorde.', 'Het aantal deeltjes bepaalt het niet.', 'Positronen zeggen niets over de hoeveelheid energie.'], uitleg: '<i>E</i> = Δ<i>m</i>·<i>c</i>²: het grootste massadefect geeft de meeste energie.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Massadefect met atoommassa\'s, energie per kg, levensduur, planckkrommen aflezen.',
    templates: [
    { id: 'g-reactie', titel: 'Energie van een fusiereactie (voorbeeld 1)', steun: ['b-u-MeV'], gen(H) {
        const R = H.kies(REACTIES), dm = dmVan(R), MeV = H.kies([true, false]); const E = dm * UMEV * 1.602e-13, sig = 3;
        return { tekst: `In een ster vindt de volgende fusiereactie plaats: ${R.tekst}:<br><span style="font-size:1.1em">${R.naam}</span><br>Atoommassa's: <br>${massaTekst(R)}<br>(1 u ≙ 931,494 MeV${MeV ? '' : ', 1 eV = 1,602·10⁻¹⁹ J'})<br>Bereken de energie die bij één reactie vrijkomt.`, antw: E, dim: 'E', sig, eenheid: MeV ? 'MeV' : 'J',
          uitleg: H.uitw([massaTekst(R)], '<i>E</i>', [dmStap(R), `<i>E</i> = ${dm.toFixed(6).replace('.', ',')} × 931,494 = ${H.f(dm * UMEV, 4)} MeV`].concat(MeV ? [] : [`= ${H.f(dm * UMEV, 4)} × 1,602·10⁻¹³ = ${H.f(E, 4)} J`])) }; } },
    { id: 'g-perkg', titel: 'Energie per kilogram brandstof', steun: ['b-u-J'], gen(H) {
        const he = H.kies([false, true]); const m = H.n(0.50, 9.0, 3);
        const dm = he ? 3 * M.He4 - M.C12 : 4 * M.H1 - M.He4 - 4 * ME, mr = he ? 3 * M.He4 : 4 * M.H1, N = m.v / (mr * U), Er = dm * U * C * C, E = N * Er, sig = 3;
        const sto = he ? 'helium' : 'waterstof', reac = he ? '3 ⁴₂He → ¹²₆C (massadefect 0,007809 u)' : '4 ¹₁H → ⁴₂He + 2 ⁰₊₁e (massadefect 0,026501 u)';
        return { tekst: `In een ster wordt ${m.t} kg ${sto} omgezet volgens ${reac}. De atoommassa van ${he ? '⁴He is 4,002603 u' : '¹H is 1,007825 u'}. (1 u = 1,66054·10⁻²⁷ kg, <i>c</i> = 2,998·10⁸ m s⁻¹)<br>Bereken hoeveel energie hierbij vrijkomt.`, antw: E, dim: 'E', sig, eenheid: 'J',
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `Δ<i>m</i> per reactie = ${dm.toFixed(6).replace('.', ',')} u`], '<i>E</i>', [`Massa per reactie: ${he ? '3 × 4,002603' : '4 × 1,007825'} = ${mr.toFixed(6).replace('.', ',')} u = ${H.f(mr * U, 4)} kg`, `Aantal reacties: <i>N</i> = ${m.t} / ${H.f(mr * U, 4)} = ${H.f(N, 4)}`, `Per reactie: <i>E</i> = ${H.f(dm * U, 4)} × (2,998·10⁸)² = ${H.f(Er, 4)} J`, `Totaal: ${H.f(N, 4)} × ${H.f(Er, 4)} = ${H.f(E, 4)} J`]) }; } },
    { id: 'g-procent', titel: 'Procentuele afname van de massa', steun: ['b-u-MeV'], gen(H) {
        const R = H.kies(REACTIES.filter(r => !r.pos && dmVan(r) > 0.003).concat([REACTIES[0]])), dm = dmVan(R), mv = R.pos ? 4 * (M.H1 - ME) : som(R.l), p = dm / mv * 100, sig = 3;
        return { tekst: `Bij ${R.kort} geldt: ${R.naam}.<br>Atoommassa's:<br>${massaTekst(R)}<br>Bereken met hoeveel procent de massa afneemt bij deze reactie.${R.pos ? ' Reken met kernmassa\'s.' : ''}`, antw: p, dim: 'pct', sig, eenheid: '%',
          uitleg: H.uitw([massaTekst(R)], 'afname in %', [dmStap(R), R.pos ? `Massa vóór (kernen): 4 × (1,007825 − 0,000549) = ${mv.toFixed(6).replace('.', ',')} u` : `Massa vóór: ${mv.toFixed(6).replace('.', ',')} u`, `${dm.toFixed(6).replace('.', ',')} / ${mv.toFixed(6).replace('.', ',')} × 100% = ${H.f(p, 4)}%`]) }; } },
    { id: 'g-levensduur', titel: 'Hoe lang kan een ster stralen?', steun: ['b-Emc2'], gen(H) {
        const Mm = H.n(1.5, 4.0, 2), fH = H.kies([70, 72, 74]), fk = H.kies([10, 12, 15]), P = H.n(2.0, 9.0, 2), Ekg = 5.91e14;
        const Ms = Mm.v * 1e30, mH = Ms * fH / 100 * fk / 100, E = mH * Ekg, t = E / (P.v * 1e26), sig = 2;
        return { tekst: `Een ster heeft een massa van ${Mm.t}·10³⁰ kg en bestaat voor ${fH}% uit waterstof. Alleen in de kern, ${fk}% van de waterstof, vindt fusie plaats. Bij de omzetting van 1,00 kg waterstof in helium komt 5,91·10¹⁴ J vrij. De ster straalt een vermogen uit van ${P.t}·10²⁶ W.<br>Bereken hoe lang de ster kan stralen met deze waterstof. (1 jaar = 3,156·10⁷ s)`, antw: t, dim: 't', sig, eenheid: 'jaar',
          uitleg: H.uitw([`<i>M</i> = ${Mm.t}·10³⁰ kg`, `<i>P</i> = ${P.t}·10²⁶ W`], '<i>t</i> in jaar', [`Waterstof die fuseert: ${Mm.t}·10³⁰ × ${fH / 100} × ${fk / 100} = ${H.f(mH, 3)} kg`, `<i>E</i> = ${H.f(mH, 3)} × 5,91·10¹⁴ = ${H.f(E, 3)} J`, `<i>t</i> = <i>E</i>/<i>P</i> = ${H.f(E, 3)} / ${P.t}·10²⁶ = ${H.f(t, 3)} s`, `= ${H.f(t / 3.156e7, 3)} jaar`]) }; } },
    { id: 'g-wien-afl', titel: 'Planckkromme aflezen → temperatuur', steun: ['b-wien-T'], gen(H) {
        const lp = H.kies([300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800, 900, 1000]), T = KW / (lp * 1e-9), xmax = lp <= 500 ? 1500 : 2500, sig = 2;
        const fig = H.svgGrafiek({ x: { max: xmax, stap: 50, lab: 'λ (nm)', elke: xmax === 1500 ? 6 : 10 }, y: { max: 12, stap: 0.5, lab: 'I/Δλ (relatief)', elke: 4 }, lijnen: [planck(T, xmax)] });
        return { tekst: `In het diagram zie je de planckkromme van een ster. ${KWT}<br>Bepaal de effectieve temperatuur van de ster.`, fig, antw: T, dim: 'temp', sig, eenheid: 'K', marge: 0.07,
          uitleg: H.uitw(['planckkromme'], '<i>T</i>', [`Aflezen: de top ligt bij λ<sub>max</sub> = ${lp} nm = ${H.f(lp * 1e-9, 2)} m`, `<i>T</i> = <i>k</i><sub>W</sub>/λ<sub>max</sub> = 2,90·10⁻³ / ${H.f(lp * 1e-9, 2)} = ${sci(T, 3)} K`]) }; } },
    { id: 'g-gebied', titel: 'Welke soort straling?', steun: ['b-wien-l'], gen(H) {
        const o = H.kies([{ w: 'de rode superreus Betelgeuze', T: 3600 }, { w: 'de blauwe ster Rigel A', T: 10500 }, { w: 'de witte dwerg Sirius B', T: 24800 }, { w: 'de kosmische achtergrondstraling', T: 2.7 }, { w: 'de planeet Venus', T: 720 }, { w: 'het oppervlak van de aarde', T: 288 }, { w: 'de ster Spica', T: 22400 }, { w: 'de zon', T: 5780 }, { w: 'een protoplanetaire schijf', T: 1000 }]);
        const l = KW / o.T, g = GEBIED(l); const o2 = [GEBIEDNAAM[g], ...GEBIEDNAAM.filter((_, i) => i !== g)];
        return { mc: true, v: `De effectieve temperatuur van ${o.w} is ${sci(o.T, o.T < 10 ? 2 : 3)} K. ${KWT}<br>In welk gebied ligt de top van de uitgezonden straling? (Zichtbaar licht: 400–750 nm; radiogolven vanaf 1 mm.)`, o: o2,
          uitleg: `λ<sub>max</sub> = 2,90·10⁻³ / ${sci(o.T, 3)} = ${H.f(l, 3)} m → ${GEBIEDNAAM[g]}.` }; } },
    { id: 'g-radio', titel: 'Radiotelescoop: hoogste temperatuur', steun: ['b-wien-T'], gen(H) {
        const lm = H.n(1.0, 9.0, 2), mm = H.kies([true, false]), l = lm.v * (mm ? 1e-3 : 1e-2), T = KW / l, sig = 2;
        return { tekst: `Een radiotelescoop kan golflengtes vanaf ${lm.t} ${mm ? 'mm' : 'cm'} waarnemen. ${KWT}<br>Bereken de hoogste temperatuur van een hemellichaam waarvan de top van de planckkromme nog door deze telescoop wordt waargenomen.`, antw: T, dim: 'temp', sig, eenheid: 'K',
          uitleg: H.uitw([`λ<sub>min</sub> = ${lm.t} ${mm ? 'mm' : 'cm'} = ${H.f(l, 2)} m`], '<i>T</i><sub>max</sub>', ['Kleinste golflengte → hoogste temperatuur', `<i>T</i> = <i>k</i><sub>W</sub>/λ = 2,90·10⁻³ / ${H.f(l, 2)} = ${H.f(T, 3)} K`]) }; } },
    { id: 'g-twee', titel: 'Twee sterren vergelijken', steun: ['b-wien-l', 'b-wien-T'], gen(H) {
        const TA = H.n(4000, 9000, 3), dl = H.n(50, 300, 3), lA = KW / TA.v, lB = lA + dl.v * 1e-9, TB = KW / lB, sig = 3;
        return { tekst: `Ster A heeft een effectieve temperatuur van ${sci(TA.v, 3)} K. De top van de planckkromme van ster B ligt ${dl.t} nm verder naar het rood dan die van ster A. ${KWT}<br>Bereken de effectieve temperatuur van ster B.`, antw: TB, dim: 'temp', sig, eenheid: 'K',
          uitleg: H.uitw([`<i>T</i><sub>A</sub> = ${sci(TA.v, 3)} K`, `Δλ = ${dl.t} nm`], '<i>T</i><sub>B</sub>', [`λ<sub>A</sub> = 2,90·10⁻³ / ${sci(TA.v, 3)} = ${H.f(lA * 1e9, 4)} nm`, `λ<sub>B</sub> = ${H.f(lA * 1e9, 4)} + ${dl.t} = ${H.f(lB * 1e9, 4)} nm`, `<i>T</i><sub>B</sub> = 2,90·10⁻³ / ${H.f(lB, 4)} = ${sci(TB, 4)} K`]) }; } }
    ]}
  ]
};
})();
