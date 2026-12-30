/* Individueel oefenen – VWO 5 · H12 Medische beeldvorming · §12.2 MRI
   Bron: Polaris natuurkunde vwo 5, blz. 194–199, opgaven 14–25 en Toets A (MRI).
   De theorie heeft geen formules. In het rekenwerk (alleen met de formule en γ in de vraag): f = γB en ΔE = γhB
   (opgave 20, toets). De spoelformule van opgave 21 niet. Relaxatietijd = tijd waarin 63% is teruggeklapt (aflezen).
   Gebruikt window.V5H12 (v5-h12-1.js) en window.V4H1.diagram. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V5H12, HP = V.HP, C = V.C, EL = V.EL, GAM = V.GAM;
const diagram = window.V4H1.diagram;
const GTXT = 'γ = 42,57 MHz T⁻¹';
const fFormule = `Voor waterstofkernen geldt <i>f</i> = γ·<i>B</i> met ${GTXT} (<i>f</i> = resonantiefrequentie van de RF-puls, <i>B</i> = sterkte van het magnetische veld).`;
const eFormule = `Het energieverschil tussen de parallelle en de antiparallelle toestand is Δ<i>E</i> = γ·<i>h</i>·<i>B</i> met ${GTXT}.`;
/* relaxatie: teruggeklapt (%) = 100·(1 − e^(−t/T)); overschot (%) = 100·e^(−t/T) */
const krom = (T, tmax, f) => { const p = []; for (let k = 0; k <= 160; k++) { const t = tmax * k / 160; p.push([t, f(t, T)]); } return p; };
const terug = (t, T) => 100 * (1 - Math.exp(-t / T)), over = (t, T) => 100 * Math.exp(-t / T);
const WEEFSEL = [['vet', 250], ['witte stof', 600], ['lever', 500], ['spier', 900], ['grijze stof', 950], ['bloed', 1350], ['water', 2000]];

window.OEFENSETS['v5h12-2'] = {
  titel: '§12.2 MRI',
  boek: 'Polaris vwo 5, §12.2 (blz. 194–195)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'De MRI-scanner, waterstofkernen als magneetjes, parallel en antiparallel, de RF-puls en resonantiefrequentie, het MRI-signaal, gradiëntspoelen en de relaxatietijd.',
    items: [
    { id: 't01', v: 'Waarvoor staat MRI?', o: ['Magnetic Resonance Imaging', 'Medical Radiation Imaging', 'Magnetic Röntgen Inspection', 'Multiple Radio Images'], a: 0, uitleg: 'Een MRI-scanner maakt met magnetische velden een 3D-beeld van het inwendige van een lichaamsdeel.' },
    { id: 't02', v: 'Wat is een belangrijk voordeel van MRI ten opzichte van röntgenstraling?', o: ['De magnetische velden beschadigen het levende weefsel niet', 'Een MRI-scan is veel sneller klaar dan een röntgenfoto', 'MRI laat botten beter zien doordat bot veel water bevat', 'Voor MRI is geen computer nodig'], a: 0, uitleg: 'Er wordt geen ioniserende straling gebruikt.' },
    { id: 't03', v: 'In welke richting staat het sterke magnetische veld <i>B</i><sub>MRI</sub> in de scanner?', o: ['In de lengterichting van de patiënt', 'Loodrecht op de patiënt, van boven naar beneden', 'Het draait rond de patiënt', 'Het heeft geen vaste richting'], a: 0, uitleg: 'Figuur 12.6: de patiënt ligt in een spoel; het veld staat in de richting van de patiënt.' },
    { id: 't04', v: 'Waarom moet de spoel van een MRI-scanner supergeleidend zijn?', o: ['Er is zo\'n sterke stroom nodig dat een gewone spoel dat niet aankan', 'De spoel moet de patiënt koelen, en dat kan alleen bij heel lage temperatuur', 'Alleen een supergeleidende spoel kan de RF-pulsen ontvangen', 'Zodat er geen magnetisch veld ontstaat'], a: 0, uitleg: 'Een supergeleider heeft geen weerstand.' },
    { id: 't05', v: 'Tot welke temperatuur wordt de spoel van een MRI-scanner gekoeld?', o: ['8 K', '8 °C', '−8 °C', '80 K'], a: 0, uitleg: '8 K = −265 °C: om supergeleidend te zijn moet de temperatuur extreem laag zijn.' },
    { id: 't06', v: 'Wat doen de RF-spoelen?', o: ['Ze zenden RF-pulsen uit en ontvangen ze', 'Ze maken het sterke magnetische hoofdveld', 'Ze koelen de supergeleidende spoel', 'Ze zenden röntgenstraling uit'], a: 0, uitleg: 'RF-pulsen hebben een frequentie in het radiogolvengebied.' },
    { id: 't07', v: 'Hoe gedragen waterstofkernen (protonen) zich in het lichaam zonder magnetisch veld?', o: ['Als kleine magneetjes die in willekeurige richtingen staan', 'Als magneetjes die allemaal dezelfde kant op wijzen', 'Ze zijn niet magnetisch', 'Ze zenden voortdurend radiogolven uit'], a: 0, uitleg: 'Er is dan geen netto magnetisch veld van de kernen (figuur 12.7).' },
    { id: 't08', v: 'Wat gebeurt er met de waterstofkernen in het sterke veld van de MRI-scanner?', o: ['De meeste gaan parallel aan het veld staan, een deel antiparallel', 'Ze gaan allemaal antiparallel aan het veld staan', 'Ze gaan in cirkels rond de veldlijnen draaien, zoals planeten rond de zon', 'Er verandert niets'], a: 0, uitleg: 'Daardoor ontstaat een netto magnetisch veld in de richting van <i>B</i><sub>MRI</sub>.' },
    { id: 't09', v: 'Welke toestand heeft de laagste energie?', o: ['Parallel aan <i>B</i><sub>MRI</sub>', 'Antiparallel aan <i>B</i><sub>MRI</sub>', 'Beide hebben dezelfde energie', 'Loodrecht op <i>B</i><sub>MRI</sub>'], a: 0, uitleg: 'De twee standen horen bij twee energietoestanden; parallel is de lagere.' },
    { id: 't10', v: 'Wat doet een RF-puls met de juiste frequentie?', o: ['Een deel van de parallelle kernen absorbeert de energie en klapt om naar antiparallel', 'Een deel van de parallelle kernen neemt de puls op en wordt daardoor radioactief', 'Alle kernen nemen energie op en gaan daardoor in willekeurige richtingen staan', 'Hij verwarmt de supergeleidende spoel'], a: 0, uitleg: 'De frequentie (dus de fotonenergie) moet precies passen bij het energieverschil.' },
    { id: 't11', v: 'Hoe heet de frequentie waarbij de kernen de energie van de RF-puls absorberen?', o: ['Resonantiefrequentie', 'Relaxatiefrequentie', 'Grensfrequentie', 'Halveringsfrequentie'], a: 0, uitleg: 'Voor waterstofkernen ligt die in het gebied van de radiogolven: vandaar RF (radiofrequent).' },
    { id: 't12', v: 'Hoe ontstaat het MRI-signaal?', o: ['De kernen klappen terug, het netto magnetische veld verandert en dat wekt een spanning op in de RF-spoelen', 'De kernen klappen terug, zenden daarbij röntgenstraling uit en een ring van detectoren vangt die op', 'De RF-puls kaatst terug op de grensvlakken in het weefsel en de RF-spoelen meten de looptijd van de echo', 'De supergeleidende spoel meet de temperatuur van het weefsel'], a: 0, uitleg: 'Fluxverandering in de RF-spoelen → inductiespanning: dat is het MRI-signaal.' },
    { id: 't13', v: 'Wat doen de gradiëntspoelen?', o: ['Ze laten de sterkte van het magnetische veld van plaats tot plaats verschillen', 'Ze maken het magnetische veld op elke plaats in de scanner precies even sterk', 'Ze zenden de RF-pulsen uit en vangen het signaal van de kernen op', 'Ze koelen de patiënt'], a: 0, uitleg: 'Het veld neemt af in drie richtingen: één langs het hoofdveld en twee loodrecht daarop.' },
    { id: 't14', v: 'Waarom kun je dankzij de gradiëntspoelen een specifiek gebied scannen?', o: ['De resonantiefrequentie hangt af van de veldsterkte, dus elke plaats heeft een eigen resonantiefrequentie', 'De gradiëntspoelen houden de RF-puls tegen, zodat die alleen in het gekozen gebied het weefsel bereikt', 'Het magnetische veld is door de gradiëntspoelen alleen in één plakje aanwezig en daarbuiten overal nul', 'De patiënt wordt telkens opgeschoven'], a: 0, uitleg: 'Met verschillende frequenties wek je resonanties op verschillende plaatsen op.' },
    { id: 't15', v: 'Wat is de relaxatietijd?', o: ['De tijd waarin 63% van de omgeklapte kernen is teruggeklapt naar de parallelle toestand', 'De tijd waarin 50% van de omgeklapte kernen is teruggeklapt naar de parallelle toestand', 'De duur van de RF-puls', 'De tijd waarin alle omgeklapte kernen zijn teruggeklapt naar de parallelle toestand'], a: 0, fb: [null, 'Het is 63%, niet 50%.', 'Nee.', 'Ze klappen niet allemaal tegelijk terug.'], uitleg: 'De relaxatietijd is in de orde van ms tot s.' },
    { id: 't16', v: 'Waar hangt de relaxatietijd van af?', o: ['Van het soort weefsel waarin de kernen zitten', 'Alleen van de sterkte van de RF-puls', 'Van de temperatuur van de supergeleidende spoel', 'Van de massa van de patiënt'], a: 0, uitleg: 'De computer koppelt de relaxatietijd aan het soort molecuul en kleurt het beeld.' },
    { id: 't17', v: 'Waarin is een MRI-scan vooral beter dan een CT-scan?', o: ['Verschillen tussen zachte weefsels', 'Het afbeelden van botten', 'De snelheid van de scan', 'Het meten van de stofwisseling'], a: 0, uitleg: 'Op MRI-scans zijn veel meer verschillen te zien, vooral tussen zachte weefsels.' },
    { id: 't18', v: 'In welke richtingen kan de computer bij een MRI-scan een doorsnede maken?', o: ['In elke richting', 'Alleen loodrecht op de patiënt', 'Alleen in de lengterichting', 'Alleen van voren'], a: 0, uitleg: 'Met de gegevens over soort en plaats van het weefsel kan elke doorsnede worden gemaakt (figuur 12.8).' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Resonantiefrequentie f = γB (formule in de vraag), veldsterkte uit de frequentie, energieverschil ΔE = γhB, golflengte van de RF-puls, relaxatietijd aflezen. BiNaS 7A.',
    templates: [
    { id: 'b-f', titel: 'Resonantiefrequentie uit de veldsterkte (opgave 20)', gen(H) {
        const B = H.kies([0.50, 1.0, 1.5, 3.0, 7.0, 9.4, 12]), sig = B >= 10 ? 2 : 2, f = GAM * B;
        return { tekst: `${fFormule}<br>Een MRI-scanner heeft een magnetisch veld van ${H.f(B, 2)} T.<br>Bereken de frequentie van de RF-puls.`, antw: f, dim: 'f', sig, eenheid: 'MHz',
          valk: [[f / 1e6, 'γ is 42,57·10⁶ Hz T⁻¹: reken MHz om.']],
          uitleg: H.uitw([`<i>B</i> = ${H.f(B, 2)} T`, `${GTXT} = 42,57·10⁶ Hz T⁻¹`], '<i>f</i>', [`<i>f</i> = γ·<i>B</i> = 42,57 × ${H.f(B, 2)} = ${H.f(f / 1e6, 4)} MHz`]) }; } },
    { id: 'b-B', titel: 'Veldsterkte uit de resonantiefrequentie', gen(H) {
        const f = H.n(20, 520, 3), B = f.v * 1e6 / GAM;
        return { tekst: `${fFormule}<br>In een MRI-scanner resoneren de waterstofkernen bij een RF-puls van ${f.t} MHz.<br>Bereken de sterkte van het magnetische veld.`, antw: B, dim: 'Bm', sig: 3, eenheid: 'T',
          valk: [[f.v * 1e6 * GAM, 'Uit <i>f</i> = γ<i>B</i> volgt <i>B</i> = <i>f</i>/γ.']],
          uitleg: H.uitw([`<i>f</i> = ${f.t} MHz`, GTXT], '<i>B</i>', [`<i>B</i> = <i>f</i>/γ = ${f.t} / 42,57 = ${H.f(B, 3)} T`]) }; } },
    { id: 'b-dE', titel: 'Energieverschil tussen parallel en antiparallel (toets)', gen(H) {
        const B = H.n(0.50, 9.0, 2), E = GAM * HP * B.v;
        return { tekst: `${eFormule}<br>Bereken Δ<i>E</i> in joule voor een MRI-scanner met <i>B</i> = ${B.t} T. Zoek <i>h</i> op in BiNaS tabel 7A.`, antw: E, dim: 'E', sig: 2, eenheid: 'J',
          valk: [[E / 1e6, 'γ = 42,57 MHz T⁻¹ = 42,57·10⁶ Hz T⁻¹.']],
          uitleg: H.uitw([`<i>B</i> = ${B.t} T, γ = 42,57·10⁶ Hz T⁻¹`, '<i>h</i> = 6,626·10⁻³⁴ J s (BiNaS 7A)'], 'Δ<i>E</i>', [`Δ<i>E</i> = γ·<i>h</i>·<i>B</i> = 42,57·10⁶ × 6,626·10⁻³⁴ × ${B.t} = ${H.f(E, 3)} J`]) }; } },
    { id: 'b-lam', titel: 'Golflengte van de RF-puls', gen(H) {
        const f = H.n(20, 520, 3), lam = C / (f.v * 1e6);
        return { tekst: `Een RF-puls van een MRI-scanner heeft een frequentie van ${f.t} MHz.<br>Bereken de golflengte. Zoek de lichtsnelheid op in BiNaS tabel 7A.`, antw: lam, dim: 'L', sig: 3, eenheid: 'm',
          valk: [[C / f.v, 'Reken MHz om naar Hz.']],
          uitleg: H.uitw([`<i>f</i> = ${f.t} MHz = ${f.t}·10⁶ Hz`, '<i>c</i> = 2,998·10⁸ m s⁻¹ (BiNaS 7A)'], 'λ', [`λ = <i>c</i>/<i>f</i> = 2,998·10⁸ / ${f.t}·10⁶ = ${H.f(lam, 3)} m`]) }; } },
    { id: 'b-relax', titel: 'Relaxatietijd aflezen (opgave 17)', gen(H) {
        const [naam, T] = H.kies(WEEFSEL.filter(w => w[1] <= 1000)), tmax = T <= 500 ? 1000 : 2000, stap = tmax / 20;
        const fig = diagram({ x: { max: tmax, stap, elke: 5, lab: 't (ms)' }, y: { max: 100, stap: 5, elke: 2, lab: 'teruggeklapt (%)' }, lijnen: [{ p: krom(T, tmax, terug), kl: '#d6336c' }] });
        return { tekst: `Het diagram toont welk percentage van de omgeklapte waterstofkernen in ${naam} na het uitschakelen van de RF-puls is teruggeklapt.<br>Bepaal de relaxatietijd van ${naam}.`, fig, antw: T * 1e-3, dim: 't', sig: 2, eenheid: 'ms', marge: 0.08,
          valk: [[T * Math.LN2 * 1e-3, 'Dat is de tijd waarin de helft is teruggeklapt. De relaxatietijd hoort bij 63%.']],
          uitleg: H.uitw(['relaxatietijd: 63% teruggeklapt'], '<i>T</i>', [`Lees af waar de kromme 63% bereikt: <i>t</i> ≈ ${T} ms`, '<span class="let">Aflezen: je antwoord mag 8% afwijken.</span>']) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Waarom geen metaal, sterker veld en frequentie, resonantie op één plaats, relaxatietijd en weefsel, het MRI-signaal, MRI of CT.',
    items: [
    { id: 'u01', type: 'twee', v: 'Iemand met een haarspeld van ijzer wil een MRI-scan laten maken.<br><b>Mag de haarspeld mee de scanner in?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['IJzer wordt door het sterke magnetische veld aangetrokken; het hele voorwerp vliegt de scanner in', 'IJzer zendt in een sterk magnetisch veld zelf radiogolven uit, en die verstoren het beeld van de scanner', 'IJzer wordt in een MRI-scanner radioactief en geeft daarna nog een tijd straling af aan de huid', 'De haarspeld houdt de röntgenstraling tegen'], a2: 0,
      fb1: [null, 'Denk aan het sterke magnetische veld.'], fb2: [null, 'Nee.', 'Een MRI gebruikt geen ioniserende straling.', 'Een MRI gebruikt geen röntgenstraling.'], uitleg: 'Opgave 18: geen voorwerpen met ijzer, nikkel of kobalt.' },
    { id: 'u02', type: 'twee', v: 'Katoen bevat ook waterstofatomen.<br><b>Wordt een katoenen shirt in de MRI-scanner aangetrokken?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Alleen de waterstofkernen richten zich; het katoen zelf is niet ferromagnetisch', 'Waterstofkernen zijn niet magnetisch, dus het veld heeft er geen enkele invloed op', 'Het veld is binnen de scanner nul', 'Katoen isoleert en houdt daardoor het magnetische veld van de scanner tegen'], a2: 0,
      fb1: [null, 'De kernen richten zich, maar het voorwerp wordt niet aangetrokken.'], fb2: [null, 'Ze gedragen zich juist als kleine magneetjes.', 'Nee: daar is het veld juist sterk.', 'Nee.'], uitleg: 'Opgave 18c: bij ijzer, nikkel en kobalt wordt het hele voorwerp aangetrokken.' },
    { id: 'u03', type: 'twee', v: 'Een nieuwe MRI-scanner heeft een sterker magnetisch veld.<br><b>Moet de frequentie van de RF-puls hoger of lager zijn?</b>', o1: ['Hoger', 'Lager', 'Gelijk'], a1: 0,
      o2: ['De energieniveaus liggen verder uit elkaar, dus de fotonen moeten meer energie hebben: <i>E</i> = <i>hf</i>', 'Een sterker veld vertraagt de kernen, dus de fotonen hoeven minder energie te hebben: <i>E</i> = <i>hf</i>', 'De frequentie hangt alleen van het soort weefsel af, dus die verandert niet met de veldsterkte', 'Een sterker veld laat de kernen sneller terugklappen'], a2: 0,
      fb1: [null, 'Meer energieverschil vraagt meer fotonenergie.', 'Het energieverschil hangt van het veld af.'], fb2: [null, 'Nee.', 'Het weefsel bepaalt de relaxatietijd, niet de resonantiefrequentie.', 'Daar gaat het niet om.'], uitleg: 'Opgave 15c.' },
    { id: 'u04', type: 'twee', v: 'Met een MRI-scanner wil je alleen een signaal uit een klein gebied van het lichaam.<br><b>Hoe kan dat?</b>', o1: ['Het veld laten variëren met gradiëntspoelen', 'De rest van de patiënt afschermen met lood'], a1: 0,
      o2: ['Dan hoort bij elke plaats een andere resonantiefrequentie; alleen waar <i>f</i> past, klappen kernen om', 'Lood houdt de radiogolven buiten het gekozen gebied tegen, dus daar klappen geen kernen om', 'Dan is het magnetische veld alleen in dat gebied aanwezig en staan de andere kernen niet gericht', 'Dan wordt de relaxatietijd overal gelijk'], a2: 0,
      fb1: [null, 'Lood is voor röntgen- en gammastraling.'], fb2: [null, 'Nee.', 'Het veld is overal, maar niet overal even sterk.', 'De relaxatietijd hangt van het weefsel af.'], uitleg: 'Toets A vraag 3 en opgave 14d.' },
    { id: 'u05', type: 'twee', v: 'Iemand heeft twee keer zoveel vetweefsel als een ander.<br><b>Is de relaxatietijd van zijn vetweefsel anders?</b>', o1: ['Nee', 'Ja, groter', 'Ja, kleiner'], a1: 0,
      o2: ['De relaxatietijd is een eigenschap van het weefsel; alleen het aantal kernen (de signaalsterkte) is groter', 'Meer vet geeft meer omgeklapte kernen, dus duurt het ook langer voordat 63% daarvan is teruggeklapt', 'Meer vet geeft een sterker veld', 'De relaxatietijd hangt af van de massa van de patiënt, en die is bij iemand met meer vet groter'], a2: 0,
      fb1: [null, 'Kijk naar de definitie: het gaat om 63% van de kernen.', 'Kijk naar de definitie: het gaat om 63% van de kernen.'], fb2: [null, 'Het percentage dat per tijd terugklapt blijft gelijk.', 'Nee.', 'Nee.'], uitleg: 'Opgave 17b.' },
    { id: 'u06', type: 'twee', v: 'Na een RF-puls ontstaat in de RF-spoelen een spanning.<br><b>Waardoor?</b>', o1: ['Door inductie', 'Door de stroom in de supergeleidende spoel'], a1: 0,
      o2: ['De kernen klappen terug, het netto magnetische veld verandert en dus ook de flux door de RF-spoelen', 'De kernen klappen terug en geven daarbij elektronen af, die door de RF-spoelen gaan stromen', 'Het hoofdveld wordt na elke puls uitgezet, en daardoor verandert de flux door de RF-spoelen', 'De patiënt beweegt in het veld'], a2: 0,
      fb1: [null, 'Die stroom is constant.'], fb2: [null, 'Nee.', 'Het hoofdveld blijft aan.', 'Ook als de patiënt stil ligt, is er een signaal.'], uitleg: 'Opgave 17c.' },
    { id: 'u07', type: 'twee', v: 'Een MRI-ruimte is bekleed met geleidende platen.<br><b>Waarom?</b>', o1: ['Om radiogolven van buiten tegen te houden', 'Om de röntgenstraling binnen te houden'], a1: 0,
      o2: ['De ruimte werkt als een kooi van Faraday: radiogolven van buiten zouden de metingen verstoren', 'De platen versterken het magnetische veld in de ruimte, zodat er een kleinere stroom nodig is', 'De platen houden de ioniserende straling van de scanner tegen, zodat het personeel veilig is', 'De platen koelen de magneet'], a2: 0,
      fb1: [null, 'Een MRI gebruikt geen röntgenstraling.'], fb2: [null, 'Nee.', 'Een MRI maakt geen ioniserende straling.', 'Nee.'], uitleg: 'Opgave 20c en 22.' },
    { id: 'u08', type: 'twee', v: 'Na een RF-puls klappen de kernen in vet sneller terug dan in de lever. Op een later tijdstip is het overschot aan antiparallelle kernen in de lever nog groter, maar het signaal uit de lever is dan zwakker dan uit het vet.<br><b>Hoe kan dat?</b>', o1: ['Het signaal hangt af van hoeveel kernen per seconde terugklappen', 'Het signaal hangt af van het aantal antiparallelle kernen'], a1: 0,
      o2: ['Het signaal hangt af van de verandering per seconde: hoe steiler de kromme, hoe sterker het signaal', 'Lever bevat geen waterstof', 'Vet heeft een grotere relaxatietijd, dus op dat tijdstip zijn er in het vet nog meer kernen antiparallel', 'Het signaal komt van de kernen die antiparallel blijven staan, en dat zijn er in de lever minder'], a2: 0,
      fb1: [null, 'Dan zou de lever het sterkste signaal geven.'], fb2: [null, 'Wel.', 'Vet klapt juist sneller terug: kleinere relaxatietijd.', 'Het signaal ontstaat bij het terugklappen.'], uitleg: 'Toets A vraag 5: inductiespanning is evenredig met de fluxverandering per seconde.' },
    { id: 'u09', type: 'twee', v: 'Een arts wil vooral het signaal van vetweefsel zien.<br><b>Is het verstandig om regelmatig een nieuwe RF-puls te geven?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Na elke puls klapt vet eerst snel terug: dan is het vetsignaal steeds weer sterk vergeleken met de rest', 'Elke puls maakt het vet radioactief', 'Na elke puls klapt het andere weefsel juist sneller terug, zodat daarna alleen het vet nog signaal geeft', 'Meer pulsen achter elkaar verkleinen de relaxatietijd van vet, waardoor het signaal steeds sterker wordt'], a2: 0,
      fb1: [null, 'Kijk naar het begin van de kromme van vet.'], fb2: [null, 'Nee.', 'Andersom.', 'De relaxatietijd is een eigenschap van het weefsel.'], uitleg: 'Toets A vraag 6.' },
    { id: 'u10', v: 'Op welke foto zie je de weke delen van de hersenen het best?', o: ['Op een MRI-scan', 'Op een röntgenfoto', 'Op een CT-scan zonder contrast', 'Op alle drie even goed'], a: 0, uitleg: 'Opgave 16: MRI laat verschillen tussen zachte weefsels goed zien.' },
    { id: 'u11', v: 'Waarom wacht men na het inspuiten van contrastvloeistof even met de MRI-scan?', o: ['De vloeistof moet zich eerst goed over het weefsel verspreiden', 'De vloeistof moet eerst afkoelen tot de lichaamstemperatuur', 'De vloeistof moet in het lichaam eerst radioactief worden', 'Het magnetische veld moet eerst opbouwen'], a: 0, uitleg: 'Opgave 19b.' },
    { id: 'u12', v: 'Een heel kleine tumor in bot is op een MRI-scan nog niet te zien. <b>Waarom niet?</b>', o: ['De relaxatietijd wijkt te weinig af: er is te weinig tumorweefsel voor contrast', 'De radiogolven en het magnetische veld van een MRI-scanner gaan niet door bot heen', 'Tumorweefsel bevat geen waterstof, dus er zijn geen kernen die kunnen omklappen', 'De RF-puls wordt door bot tegengehouden'], a: 0, uitleg: 'Opgave 24b.' },
    { id: 'u13', v: 'Waarom kan het signaal van een radiozender in theorie waterstofkernen laten omklappen, maar gebeurt dat in de praktijk niet?', o: ['Het signaal is daarvoor veel te zwak', 'Radiogolven hebben een te hoge frequentie', 'Radiogolven zijn ioniserend', 'Waterstofkernen absorberen geen radiogolven'], a: 0, uitleg: 'Opgave 20c.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Toon aan dat de RF-puls uit radiogolven bestaat, relaxatietijd uit een overschotdiagram, plaats en dikte van het gescande plakje bij een gradiëntveld, golflengte uit de veldsterkte.',
    templates: [
    { id: 'g-eV', titel: 'Energie van een RF-foton in eV (toets)', steun: ['b-dE'], gen(H) {
        const B = H.kies([1.5, 3.0, 7.0]), E = GAM * HP * B;
        return { tekst: `${eFormule}<br>Een MRI-scanner heeft een hoofdveld van ${H.f(B, 2)} T.<br>Bereken Δ<i>E</i> in eV. Zoek de constanten op in BiNaS tabel 7A. (Met BiNaS tabel 19B kun je daarna nagaan dat het om radiogolven gaat.)`, antw: E, dim: 'E', sig: 2, eenheid: 'eV',
          valk: [[E / 1e6, 'γ = 42,57·10⁶ Hz T⁻¹.']],
          uitleg: H.uitw([`<i>B</i> = ${H.f(B, 2)} T, γ = 42,57·10⁶ Hz T⁻¹`, '<i>h</i> = 6,626·10⁻³⁴ J s; 1 eV = 1,602·10⁻¹⁹ J (BiNaS 7A)'], 'Δ<i>E</i> in eV', [`Δ<i>E</i> = γ<i>hB</i> = 42,57·10⁶ × 6,626·10⁻³⁴ × ${H.f(B, 2)} = ${H.f(E, 3)} J`, `= ${H.f(E, 3)} / 1,602·10⁻¹⁹ = ${H.f(E / EL, 3)} eV`, `Dat is (BiNaS 19B) het gebied van de radiogolven.`]) }; } },
    { id: 'g-relax', titel: 'Relaxatietijd uit een overschotdiagram (toets)', steun: ['b-relax'], gen(H) {
        const ws = H.kies([[WEEFSEL[0], WEEFSEL[2]], [WEEFSEL[0], WEEFSEL[1]], [WEEFSEL[2], WEEFSEL[3]], [WEEFSEL[1], WEEFSEL[3]]]), tmax = 2000, w = H.kies(ws);
        const fig = diagram({ x: { max: tmax, stap: 100, elke: 5, lab: 't (ms)' }, y: { max: 100, stap: 5, elke: 2, lab: 'overschot antiparallel (%)' }, lijnen: ws.map((x, i) => ({ p: krom(x[1], tmax, over), kl: ['#d6336c', '#1c7ed6'][i], naam: x[0] })) });
        return { tekst: `Op <i>t</i> = 0 is een RF-puls gegeven. Het diagram toont voor ${ws[0][0]} en ${ws[1][0]} welk percentage van het overschot aan antiparallelle kernen er nog is. De relaxatietijd is de tijd waarin 63% van de extra antiparallelle kernen is teruggeklapt.<br>Bepaal de relaxatietijd van ${w[0]}.`, fig, antw: w[1] * 1e-3, dim: 't', sig: 2, eenheid: 'ms', marge: 0.08,
          valk: [[-w[1] * Math.log(0.63) * 1e-3, 'Na de relaxatietijd is 63% teruggeklapt, dus nog 37% over. Lees af bij 37%, niet bij 63%.'], [w[1] * Math.LN2 * 1e-3, 'Dat is de tijd waarin de helft is teruggeklapt.']],
          uitleg: H.uitw(['63% teruggeklapt → nog 100 − 63 = 37% overschot'], '<i>T</i> van ' + w[0], [`Lees af waar de kromme van ${w[0]} bij 37% is: <i>t</i> ≈ ${w[1]} ms`, '<span class="let">Aflezen: je antwoord mag 8% afwijken.</span>']) }; } },
    { id: 'g-plaats', titel: 'Waar ontstaat resonantie in een gradiëntveld?', steun: ['b-B'], gen(H) {
        const B0 = H.kies([1.5, 3.0]), G = H.kies([10, 20, 25, 40]), x = H.int(5, 45) * (H.int(0, 1) ? 1 : -1) / 100, f = GAM * (B0 + G * 1e-3 * x), ft = H.f(f / 1e6, 6), fr = parseFloat(ft.replace(',', '.')) * 1e6, xr = (fr / GAM - B0) / (G * 1e-3);
        return { tekst: `${fFormule}<br>In het midden van een MRI-scanner is het veld ${H.f(B0, 2)} T. Een gradiëntspoel laat het veld in de lengterichting toenemen met ${G} mT per meter (naar het hoofd positief, naar de voeten negatief). De RF-puls heeft een frequentie van ${ft} MHz.<br>Bereken op welke afstand van het midden de kernen resoneren (in cm; een negatief antwoord betekent richting de voeten).`, antw: xr, dim: 'L', sig: 2, eenheid: 'cm', marge: 0.03,
          valk: [[-xr, 'Let op het teken: is het veld daar sterker of zwakker dan in het midden?']],
          uitleg: H.uitw([`<i>f</i> = ${ft} MHz; ${GTXT}`, `<i>B</i>₀ = ${H.f(B0, 2)} T; gradiënt ${G} mT m⁻¹`], '<i>x</i>', [`<i>B</i> = <i>f</i>/γ = ${ft} / 42,57 = ${H.f(fr / GAM, 6)} T`, `Δ<i>B</i> = ${H.f(fr / GAM, 6)} − ${H.f(B0, 2)} = ${H.f(fr / GAM - B0, 3)} T`, `<i>x</i> = Δ<i>B</i> / gradiënt = ${H.f(fr / GAM - B0, 3)} / ${H.f(G * 1e-3, 2)} = ${H.f(xr, 3)} m`]) }; } },
    { id: 'g-plakje', titel: 'Dikte van het gescande plakje', steun: ['b-B'], gen(H) {
        const df = H.kies([1.0, 2.0, 3.0, 4.0, 5.0]), G = H.kies([10, 20, 25, 40]), dB = df * 1e3 / GAM, dx = dB / (G * 1e-3);
        return { tekst: `${fFormule}<br>Een RF-puls bevat frequenties in een band van ${H.f(df, 2)} kHz breed. Een gradiëntspoel laat het veld in de lengterichting van de patiënt toenemen met ${G} mT per meter.<br>Bereken hoe dik het plakje is waarin kernen resoneren.`, antw: dx, dim: 'L', sig: 2, eenheid: 'mm',
          valk: [[df / GAM / (G * 1e-3), 'Reken kHz om naar Hz.'], [dB / G, 'Reken mT om naar T.']],
          uitleg: H.uitw([`Δ<i>f</i> = ${H.f(df, 2)} kHz = ${H.f(df * 1e3, 2)} Hz; ${GTXT}`, `gradiënt ${G} mT m⁻¹ = ${H.f(G * 1e-3, 2)} T m⁻¹`], 'dikte Δ<i>x</i>', [`Δ<i>B</i> = Δ<i>f</i>/γ = ${H.f(df * 1e3, 2)} / 42,57·10⁶ = ${H.f(dB, 3)} T`, `Δ<i>x</i> = Δ<i>B</i> / gradiënt = ${H.f(dB, 3)} / ${H.f(G * 1e-3, 2)} = ${H.f(dx, 3)} m`]) }; } },
    { id: 'g-lamB', titel: 'Golflengte van de RF-puls uit de veldsterkte', steun: ['b-f', 'b-lam'], gen(H) {
        const B = H.n(0.50, 12, 2), f = GAM * B.v, lam = C / f;
        return { tekst: `${fFormule}<br>Een MRI-scanner heeft een veld van ${B.t} T.<br>Bereken de golflengte van de RF-puls. Zoek de lichtsnelheid op in BiNaS tabel 7A.`, antw: lam, dim: 'L', sig: 2, eenheid: 'm',
          valk: [[C / (f / 1e6), 'γ = 42,57·10⁶ Hz T⁻¹: reken MHz om naar Hz.']],
          uitleg: H.uitw([`<i>B</i> = ${B.t} T; ${GTXT}`, '<i>c</i> = 2,998·10⁸ m s⁻¹ (BiNaS 7A)'], 'λ', [`<i>f</i> = γ<i>B</i> = 42,57·10⁶ × ${B.t} = ${H.f(f, 3)} Hz`, `λ = <i>c</i>/<i>f</i> = 2,998·10⁸ / ${H.f(f, 3)} = ${H.f(lam, 3)} m`]) }; } },
    { id: 'g-verhoog', titel: 'Van 1,5 T naar 3,0 T: hoeveel meer fotonenergie?', steun: ['b-dE'], gen(H) {
        const B1 = H.kies([0.50, 1.0, 1.5]), B2 = H.kies([3.0, 7.0, 9.4]), d = GAM * HP * (B2 - B1);
        return { tekst: `${eFormule}<br>Een ziekenhuis vervangt een MRI-scanner van ${H.f(B1, 2)} T door een scanner van ${H.f(B2, 2)} T.<br>Bereken hoeveel joule de energie van een RF-foton daardoor toeneemt. Zoek <i>h</i> op in BiNaS tabel 7A.`, antw: d, dim: 'E', sig: 2, eenheid: 'J',
          valk: [[GAM * HP * B2, 'Dat is de nieuwe fotonenergie; gevraagd is de toename.']],
          uitleg: H.uitw([`<i>B</i>₁ = ${H.f(B1, 2)} T, <i>B</i>₂ = ${H.f(B2, 2)} T`, `γ = 42,57·10⁶ Hz T⁻¹; <i>h</i> = 6,626·10⁻³⁴ J s`], 'toename van Δ<i>E</i>', [`Δ<i>E</i>₂ − Δ<i>E</i>₁ = γ<i>h</i>(<i>B</i>₂ − <i>B</i>₁) = 42,57·10⁶ × 6,626·10⁻³⁴ × ${H.f(B2 - B1, 2)} = ${H.f(d, 3)} J`]) }; } }
  ]}
  ]
};
})();
