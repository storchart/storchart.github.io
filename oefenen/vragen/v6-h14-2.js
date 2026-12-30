/* Individueel oefenen – VWO 6 · H14 Astrofysica · §14.2 Dopplereffect
   Bron: Polaris natuurkunde vwo 6, blz. 42–47. Opbouw en sjabloonformaat: zie v5-h8-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const C = 3.00e8, G = 6.674e-11, PC = 3.086e16, LJ = 9.461e15, JR = 3.156e7, RZON = 6.96e8;
const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
function sci(x, s) {
  if (x === 0) return '0';
  let e = Math.floor(Math.log10(Math.abs(x))); let m = Number((x / 10 ** e).toPrecision(s));
  if (Math.abs(m) >= 10) { m /= 10; e += 1 }
  if (e >= 3 || e <= -3) return m.toFixed(s - 1).replace('.', ',') + '·10' + String(e).split('').map(c => SUP[c]).join('');
  const d = Math.max(0, s - 1 - e); return (x).toFixed(d).replace('.', ',');
}
const k = (x, d) => x.toFixed(d).replace('.', ',');
const CT = '(<i>c</i> = 3,00·10⁸ m s⁻¹)';
const LIJNEN = [{ el: 'waterstof (Hα)', l: 656.28 }, { el: 'waterstof (Hβ)', l: 486.13 }, { el: 'natrium', l: 589.00 }, { el: 'calcium', l: 393.37 }, { el: 'ijzer', l: 589.19 }, { el: 'magnesium', l: 518.36 }];
const BALMER = [656.28, 486.13, 434.05, 410.17];

window.OEFENSETS['v6h14-2'] = {
  titel: '§14.2 Dopplereffect',
  boek: 'Polaris vwo 6, §14.2 (blz. 42–43)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Rood- en blauwverschuiving, radiale snelheid, uitdijend heelal en oerknal.',
    items: [
    { id: 't01', v: 'Wat zie je in het absorptiespectrum van een ster die ten opzichte van de aarde beweegt?', o: ['Hetzelfde lijnenpatroon, maar alle lijnen iets verschoven', 'Andere lijnen dan bij een stilstaande ster', 'Alleen een continu spectrum zonder lijnen', 'De lijnen worden dikker, maar blijven op hun plaats'], a: 0, uitleg: 'Het patroon van de lijnen blijft herkenbaar; alle lijnen zijn iets verschoven: het dopplereffect.' },
    { id: 't02', v: 'Een ster beweegt van ons af. Hoe heet de verschuiving van de lijnen in zijn spectrum?', o: ['Roodverschuiving', 'Blauwverschuiving', 'Wienverschuiving', 'Fraunhoferverschuiving'], a: 0, uitleg: 'Van ons af → lijnen naar grotere golflengte → roodverschuiving.' },
    { id: 't03', v: 'Wat betekent roodverschuiving?', o: ['De lijnen zijn verschoven naar grotere golflengtes', 'De lijnen zijn verschoven naar kleinere golflengtes', 'De ster is roder van kleur, dus koeler', 'De lijnen zijn rood gekleurd'], a: 0, fb: [null, 'Dat is blauwverschuiving.', 'Het gaat om verschuiving van lijnen, niet om de temperatuur.', 'Het gaat om de plaats van de lijnen.'], uitleg: 'Roodverschuiving: Δλ > 0, naar de rode (langgolvige) kant.' },
    { id: 't04', v: 'Een ster vertoont blauwverschuiving. Wat weet je dan?', o: ['De ster beweegt naar ons toe', 'De ster beweegt van ons af', 'De ster is heel heet', 'De ster draait niet om zijn as'], a: 0, uitleg: 'Blauwverschuiving: kleinere golflengtes, de ster komt naar ons toe.' },
    { id: 't05', v: 'Wat is de radiale snelheid van een ster?', o: ['De component van de snelheid in de richting van de aarde of van de aarde af', 'De component van de snelheid loodrecht op de kijkrichting vanaf de aarde', 'De snelheid waarmee de rand van de ster om de eigen as van de ster draait', 'De snelheid van het licht van de ster'], a: 0, fb: [null, 'Dat is de transversale snelheid.', 'Dat is de rotatiesnelheid.', 'Licht gaat altijd met <i>c</i>.'], uitleg: 'Radiaal = langs de verbindingslijn aarde–ster.' },
    { id: 't06', v: 'Welke snelheidscomponent kun je met het dopplereffect <u>niet</u> bepalen?', o: ['De snelheid loodrecht op de kijkrichting (transversaal)', 'De snelheid van de ster recht naar ons toe (radiaal)', 'De snelheid van de ster recht van ons af (radiaal)', 'De radiale snelheid'], a: 0, uitleg: 'Een beweging loodrecht op de kijkrichting geeft geen dopplerverschuiving.' },
    { id: 't07', v: 'Welke formule geeft de radiale snelheid uit de dopplerverschuiving?', o: ['<i>v</i> = (Δλ/λ)·<i>c</i>', '<i>v</i> = (λ/Δλ)·<i>c</i>', '<i>v</i> = Δλ·<i>c</i>', '<i>v</i> = <i>c</i>/λ'], a: 0, fb: [null, 'Dan wordt <i>v</i> groter dan <i>c</i>.', 'De eenheid klopt niet: m·m s⁻¹.', 'Dat is de frequentie.'], uitleg: '<i>v</i> = (Δλ/λ)·<i>c</i>.' },
    { id: 't08', v: 'Wanneer mag je de formule <i>v</i> = (Δλ/λ)·<i>c</i> gebruiken?', o: ['Als de radiale snelheid veel kleiner is dan de lichtsnelheid', 'Als er sprake is van roodverschuiving, dus van ons af', 'Alleen voor waterstoflijnen', 'Als de ster niet om haar eigen as draait of deel is van een dubbelster'], a: 0, uitleg: 'De formule is een benadering voor <i>v</i> ≪ <i>c</i>.' },
    { id: 't09', v: 'Wat is Δλ in de dopplerformule?', o: ['De gemeten golflengte min de golflengte van een stilstaande bron', 'De breedte van een spectraallijn', 'De golflengte van de piek van de planckkromme', 'Het verschil tussen twee spectraallijnen van hetzelfde atoom'], a: 0, uitleg: 'Δλ = λ<sub>gemeten</sub> − λ<sub>rust</sub>.' },
    { id: 't10', v: 'Moeten Δλ en λ in de dopplerformule in meter staan?', o: ['Nee, als ze maar in dezelfde eenheid staan', 'Ja, want <i>c</i> staat in meter per seconde', 'Nee, Δλ moet in nm staan en λ in m', 'Ja, anders klopt <i>c</i> niet'], a: 0, uitleg: 'Δλ/λ heeft geen eenheid: nm/nm mag ook. <i>v</i> krijgt de eenheid van <i>c</i>.' },
    { id: 't11', v: 'Een ster heeft een radiale snelheid <i>v</i><sub>r</sub> en een transversale snelheid <i>v</i><sub>t</sub>. Hoe bereken je de snelheid <i>v</i>?', o: ['<i>v</i> = √(<i>v</i><sub>r</sub>² + <i>v</i><sub>t</sub>²)', '<i>v</i> = <i>v</i><sub>r</sub> + <i>v</i><sub>t</sub>', '<i>v</i> = <i>v</i><sub>r</sub> − <i>v</i><sub>t</sub>', '<i>v</i> = <i>v</i><sub>r</sub>·<i>v</i><sub>t</sub>'], a: 0, uitleg: 'De componenten staan loodrecht op elkaar: Pythagoras.' },
    { id: 't12', v: 'Wat ontdekte Edwin Hubble met het dopplereffect?', o: ['Vrijwel alle sterrenstelsels bewegen van ons af', 'Vrijwel alle sterrenstelsels bewegen naar ons toe', 'Sterrenstelsels staan stil', 'Alleen nabije sterrenstelsels bewegen'], a: 0, uitleg: 'Overal roodverschuiving: de stelsels bewegen van ons af.' },
    { id: 't13', v: 'Hoe hangt de radiale snelheid van een sterrenstelsel af van zijn afstand (figuur 14.8)?', o: ['Hoe verder weg, hoe groter de snelheid', 'Hoe verder weg, hoe kleiner de snelheid', 'De snelheid is overal even groot', 'Er is geen verband'], a: 0, uitleg: 'Het diagram is een rechte lijn door de oorsprong: <i>v</i> is recht evenredig met de afstand.' },
    { id: 't14', v: 'Staat de aarde in het middelpunt van het uitdijende heelal?', o: ['Nee, vanuit elk punt zie je dezelfde roodverschuiving', 'Ja, want alle sterrenstelsels bewegen van ons af', 'Ja, want de Melkweg staat stil', 'Nee, de zon staat in het middelpunt van de uitdijing'], a: 0, uitleg: 'Ballonmodel: elk punt op de ballon ziet alle andere punten van zich af bewegen.' },
    { id: 't15', v: 'Hoe heet het moment waarop het heelal volgens de theorie begon?', o: ['De oerknal (big bang)', 'De supernova', 'De heliumflits', 'De inflatie van Hubble'], a: 0, uitleg: 'De oerknal.' },
    { id: 't16', v: 'Hoe lang geleden vond de oerknal plaats?', o: ['13,7 miljard jaar', '4,6 miljard jaar', '380 000 jaar', '137 miljoen jaar'], a: 0, fb: [null, 'Dat is ongeveer de leeftijd van de zon.', 'Na zoveel jaar werd de achtergrondstraling uitgezonden.', 'Veel te kort.'], uitleg: '13,7 miljard jaar.' },
    { id: 't17', v: 'Wat ontstond er bij de oerknal?', o: ['De ruimte én de tijd', 'Alleen de sterren', 'Alleen de materie in de bestaande ruimte', 'Alleen het licht'], a: 0, uitleg: 'Bij de oerknal ontstond niet alleen de ruimte, maar ook de tijd.' },
    { id: 't18', v: 'De achtergrondstraling werd 380 000 jaar na de oerknal uitgezonden bij 3·10³ K. Waarom meten we nu een temperatuur van 3 K?', o: ['Door de uitdijing is de golflengte veel groter geworden', 'De straling heeft onderweg energie aan sterren afgegeven', 'Het heelal is toen bevroren', 'De meetinstrumenten zijn niet gevoelig genoeg'], a: 0, uitleg: 'Door de uitdijing (dopplereffect) is de golflengte groter; volgens Wien hoort daar 3 K bij.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'De dopplerformule invullen en omschrijven; Pythagoras; wet van Hubble.',
    templates: [
    { id: 'b-v', titel: 'Radiale snelheid uit de verschuiving', gen(H) {
        const L = H.kies(LIJNEN), di = H.int(20, 300) * H.kies([1, -1]), dl = di / 100, lm = L.l + dl, v = Math.abs(dl) / L.l * C, sig = Math.abs(di) >= 100 ? 3 : 2;
        return { tekst: `Een absorptielijn van ${L.el} heeft bij een stilstaande bron een golflengte van ${k(L.l, 2)} nm. In het spectrum van een ster meet je deze lijn bij ${k(lm, 2)} nm. ${CT}<br>Bereken de radiale snelheid van de ster.`, antw: v, dim: 'v', sig, eenheid: 'km s⁻¹', teken: 'beide',
          uitleg: H.uitw([`λ = ${k(L.l, 2)} nm`, `λ<sub>gemeten</sub> = ${k(lm, 2)} nm`], '<i>v</i>', [`Δλ = ${k(lm, 2)} − ${k(L.l, 2)} = ${k(dl, 2)} nm (${dl > 0 ? 'roodverschuiving: van ons af' : 'blauwverschuiving: naar ons toe'})`, `<i>v</i> = (Δλ/λ)·<i>c</i> = ${k(Math.abs(dl), 2)} / ${k(L.l, 2)} × 3,00·10⁸ = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'b-dl', titel: 'Verschuiving uit de snelheid', gen(H) {
        const L = H.kies(LIJNEN), v = H.n(10, 500, 2), dl = v.v * 1e3 / C * L.l, sig = 2;
        return { tekst: `Een ster beweegt met een radiale snelheid van ${v.t} km s⁻¹ van ons af. ${CT}<br>Bereken hoeveel de lijn van ${L.el} (${k(L.l, 2)} nm) in het spectrum verschoven is.`, antw: dl * 1e-9, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`<i>v</i> = ${v.t} km s⁻¹ = ${H.f(v.v * 1e3, 2)} m s⁻¹`, `λ = ${k(L.l, 2)} nm`], 'Δλ', ['<i>v</i> = (Δλ/λ)·<i>c</i> → Δλ = <i>v</i>λ/<i>c</i>', `Δλ = ${H.f(v.v * 1e3, 2)} × ${k(L.l, 2)} / 3,00·10⁸ = ${H.f(dl, 3)} nm`]) }; } },
    { id: 'b-v2', titel: 'Dopplerformule met Δλ in pm', gen(H) {
        const L = H.kies(LIJNEN), dl = H.n(2.0, 90, 2), v = dl.v * 1e-12 / (L.l * 1e-9) * C, sig = 2;
        return { tekst: `De lijn van ${L.el} (${k(L.l, 2)} nm) is in het spectrum van een ster ${dl.t} pm naar het blauw verschoven. ${CT}<br>Bereken de radiale snelheid van de ster.`, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']), teken: 'beide',
          uitleg: H.uitw([`Δλ = ${dl.t} pm = ${H.f(dl.v * 1e-12, 2)} m`, `λ = ${H.f(L.l * 1e-9, 5)} m`], '<i>v</i>', [`<i>v</i> = (Δλ/λ)·<i>c</i> = ${H.f(dl.v * 1e-12, 2)} / ${H.f(L.l * 1e-9, 5)} × 3,00·10⁸ = ${H.f(v, 3)} m s⁻¹ (naar ons toe)`]) }; } },
    { id: 'b-pyth', titel: 'Snelheid uit radiale en transversale snelheid', gen(H) {
        const vr = H.n(10, 90, 2), vt = H.n(10, 90, 2), v = Math.hypot(vr.v, vt.v), sig = 2;
        return { tekst: `Van een ster is de radiale snelheid ${vr.t} km s⁻¹ en de transversale snelheid ${vt.t} km s⁻¹.<br>Bereken de snelheid van de ster.`, antw: v * 1e3, dim: 'v', sig, eenheid: 'km s⁻¹',
          uitleg: H.uitw([`<i>v</i><sub>r</sub> = ${vr.t} km s⁻¹`, `<i>v</i><sub>t</sub> = ${vt.t} km s⁻¹`], '<i>v</i>', [`<i>v</i> = √(${vr.t}² + ${vt.t}²) = ${H.f(v, 3)} km s⁻¹`]) }; } },
    { id: 'b-hubble', titel: 'Wet van Hubble: snelheid uit afstand', gen(H) {
        const s = H.n(1.0, 9.0, 2), ex = H.kies([23, 24]), H0 = 2.3e-18, v = H0 * s.v * 10 ** ex, sig = 2;
        return { tekst: `Volgens de wet van Hubble is de radiale snelheid van een sterrenstelsel recht evenredig met de afstand: <i>v</i> = <i>H</i><sub>0</sub>·<i>s</i>, met <i>H</i><sub>0</sub> = 2,3·10⁻¹⁸ s⁻¹.<br>Een sterrenstelsel staat op ${s.t}·10${String(ex).split('').map(c => SUP[c]).join('')} m afstand. Bereken de radiale snelheid.`, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹']),
          uitleg: H.uitw([`<i>s</i> = ${s.t}·10${String(ex).split('').map(c => SUP[c]).join('')} m`, '<i>H</i><sub>0</sub> = 2,3·10⁻¹⁸ s⁻¹'], '<i>v</i>', [`<i>v</i> = 2,3·10⁻¹⁸ × ${sci(s.v * 10 ** ex, 2)} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'b-leeftijd', titel: 'Ouderdom van het heelal: <i>t</i> = 1/<i>H</i><sub>0</sub>', gen(H) {
        const H0 = H.n(2.0, 2.6, 2), t = 1 / (H0.v * 1e-18), sig = 2;
        return { tekst: `Als het heelal altijd met constante snelheid is uitgedijd, geldt voor de ouderdom <i>t</i> = 1/<i>H</i><sub>0</sub>. Een meting geeft <i>H</i><sub>0</sub> = ${H0.t}·10⁻¹⁸ s⁻¹. (1 jaar = 3,156·10⁷ s)<br>Bereken de ouderdom van het heelal.`, antw: t, dim: 't', sig, eenheid: 'jaar',
          uitleg: H.uitw([`<i>H</i><sub>0</sub> = ${H0.t}·10⁻¹⁸ s⁻¹`], '<i>t</i> in jaar', [`<i>t</i> = 1 / ${H0.t}·10⁻¹⁸ = ${H.f(t, 3)} s`, `= ${H.f(t, 3)} / 3,156·10⁷ = ${H.f(t / JR, 3)} jaar`]) }; } }
    ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Richting van de beweging, rotatie, dubbelsterren, exoplaneten en het uitdijend heelal.',
    items: [
    { id: 'u01', type: 'twee', v: 'De waterstoflijn van 656,28 nm meet je in het spectrum van een ster bij 655,90 nm.<br><b>Hoe beweegt de ster?</b>', o1: ['Naar ons toe', 'Van ons af', 'Hij staat stil'], a1: 0,
      o2: ['De golflengte is kleiner geworden: blauwverschuiving', 'De golflengte is kleiner geworden: roodverschuiving', 'Een kleinere golflengte betekent een koelere ster', 'Een verschuiving zegt alleen iets over de temperatuur'], a2: 0,
      fb2: [null, 'Roodverschuiving is juist naar grotere golflengte.', 'De plaats van een lijn zegt niets over de temperatuur.', 'Verschuiving van lijnen → beweging.'], uitleg: 'Δλ < 0 → blauwverschuiving → de ster komt naar ons toe.' },
    { id: 'u02', type: 'twee', v: 'Een ster beweegt met grote snelheid precies loodrecht op de kijkrichting.<br><b>Meet je een dopplerverschuiving?</b>', o1: ['Nee', 'Ja, roodverschuiving', 'Ja, blauwverschuiving'], a1: 0,
      o2: ['De radiale snelheid is nul; alleen die geeft een dopplereffect', 'Een grote snelheid geeft een grote verschuiving, in welke richting ook', 'Loodrecht bewegen betekent weggaan van ons, dus roodverschuiving', 'Het dopplereffect geldt alleen voor geluid'], a2: 0,
      fb2: [null, 'Alleen de component langs de kijklijn telt.', 'Er is geen afstandsverandering langs de kijklijn.', 'Het treedt ook bij licht op.'], uitleg: 'Met het dopplereffect meet je alleen de radiale snelheid.' },
    { id: 'u03', type: 'twee', v: 'Van een roterende ster zijn de absorptielijnen breder dan van een niet-roterende ster.<br><b>Waardoor?</b>', o1: ['Door de rotatie', 'Doordat de ster heter is', 'Doordat de ster groter is'], a1: 0,
      o2: ['Eén rand draait naar ons toe (blauw), de andere van ons af (rood)', 'Een snel draaiende ster is warmer en heeft daardoor bredere lijnen', 'Een draaiende ster zendt meer licht uit', 'De atomen trillen mee met de rotatie, waardoor de lijn heen en weer gaat'], a2: 0,
      fb2: [null, 'De temperatuur bepaalt niet de breedte van een lijn.', 'Meer licht maakt een lijn niet breder.', 'Het gaat om dopplerverschuiving van verschillende delen.'], uitleg: 'De ene kant geeft blauwverschuiving, de andere roodverschuiving: de lijn wordt uitgesmeerd.' },
    { id: 'u04', type: 'twee', v: 'Een verbrede natriumlijn loopt van 589,296 tot 589,452 nm. In rust is de golflengte 589,428 nm.<br><b>Beweegt de ster als geheel naar ons toe of van ons af?</b>', o1: ['Naar ons toe', 'Van ons af'], a1: 0,
      o2: ['Het midden van de lijn (589,374 nm) ligt bij een kleinere golflengte dan in rust', 'De rechterrand van de lijn (589,452 nm) ligt bij een grotere golflengte dan in rust', 'De lijn is breder dan in rust, en verbreding hoort bij een ster die dichterbij komt', 'De linkerrand ligt bij een kleinere golflengte'], a2: 0,
      fb2: [null, 'De randen komen van de rotatie; voor de beweging van de ster kijk je naar het midden.', 'Breedte zegt iets over de rotatie, niet over de richting.', 'De randen komen van de rotatie.'], uitleg: 'Midden = (589,296 + 589,452)/2 = 589,374 nm < 589,428 nm → blauwverschuiving.' },
    { id: 'u05', type: 'twee', v: 'Met een telescoop zie je dat een ster een dubbelster is, maar je meet geen dopplerverschuiving van de lijnen.<br><b>Hoe ligt het baanvlak?</b>', o1: ['Loodrecht op de kijkrichting', 'Evenwijdig aan de kijkrichting', 'Dat maakt niet uit'], a1: 0,
      o2: ['Dan hebben de sterren nooit een radiale snelheid', 'Dan bewegen de sterren niet', 'Dan heffen de verschuivingen van beide sterren elkaar precies op', 'Dubbelsterren geven nooit een dopplereffect'], a2: 0,
      fb2: [null, 'Ze bewegen wel, maar niet naar ons toe of van ons af.', 'De lijnen van beide sterren zijn afzonderlijk zichtbaar; die heffen elkaar niet op.', 'Bij een ander baanvlak meet je juist wel verschuiving.'], uitleg: 'Baanvlak loodrecht op de kijkrichting → alleen transversale snelheid → geen dopplerverschuiving.' },
    { id: 'u06', type: 'twee', v: 'In het spectrum van een dubbelster splitst één lijn zich periodiek in twee lijnen.<br><b>Waardoor?</b>', o1: ['De ene ster beweegt naar ons toe terwijl de andere van ons af beweegt', 'De ene ster bestaat vooral uit waterstof, de andere vooral uit helium', 'De ene ster is steeds heter op het moment dat de andere afkoelt'], a1: 0,
      o2: ['De ene ster geeft blauwverschuiving en de andere tegelijk roodverschuiving', 'De sterren bestaan uit andere stoffen en zenden dus andere golflengtes uit', 'Eén ster is heter dan de andere en verschuift daardoor zijn lijnen naar blauw', 'De lijnen splitsen door de zwaartekracht'], a2: 0,
      fb2: [null, 'Het is dezelfde lijn van hetzelfde atoom.', 'Temperatuur verschuift lijnen niet.', 'Het gaat om beweging.'], uitleg: 'Ze draaien om een gemeenschappelijk middelpunt; hun radiale snelheden zijn tegengesteld.' },
    { id: 'u07', type: 'twee', v: 'Sterrenstelsel A staat twee keer zo ver weg als sterrenstelsel B.<br><b>Welk stelsel heeft de grootste roodverschuiving?</b>', o1: ['A', 'B', 'Even groot'], a1: 0,
      o2: ['De radiale snelheid is recht evenredig met de afstand', 'Het licht van A is langer onderweg en wordt door ouderdom roder', 'Verder weg staan oudere en dus koelere, rodere sterren', 'Dichterbij bewegen stelsels sneller'], a2: 0,
      fb2: [null, 'Het gaat om de snelheid, niet om de ouderdom van het licht.', 'De afstand zegt niets over de temperatuur.', 'Het is juist andersom.'], uitleg: 'Wet van Hubble: <i>v</i> = <i>H</i><sub>0</sub>·<i>s</i>. Twee keer zo ver → twee keer zo snel → twee keer zo grote Δλ/λ.' },
    { id: 'u08', type: 'twee', v: 'Alle sterrenstelsels bewegen van ons af.<br><b>Betekent dit dat de Melkweg in het middelpunt van het heelal ligt?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Vanuit elk sterrenstelsel zie je alle andere stelsels van je af bewegen', 'Alles beweegt van ons af, en dat kan alleen als wij in het midden staan', 'De zon is het middelpunt', 'Alleen de Melkweg staat stil, alle andere sterrenstelsels bewegen'], a2: 0,
      fb2: [null, 'Ballonmodel: elk punt ziet hetzelfde.', 'De zon is een gewone ster in de Melkweg.', 'Ook de Melkweg beweegt.'], uitleg: 'Het heelal dijt overal uit; er is geen middelpunt.' },
    { id: 'u09', type: 'twee', v: 'Een sterrenkundige meet een grotere waarde van de hubbleconstante <i>H</i><sub>0</sub>.<br><b>Wordt de geschatte ouderdom van het heelal groter of kleiner?</b>', o1: ['Kleiner', 'Groter', 'Blijft gelijk'], a1: 0,
      o2: ['<i>t</i> = 1/<i>H</i><sub>0</sub>: snellere uitdijing betekent dat alles minder lang geleden bij elkaar was', 'Een grotere uitdijing betekent een groter heelal, en dat heeft er langer over gedaan', 'De ouderdom hangt niet af van de uitdijing', '<i>t</i> = <i>H</i><sub>0</sub>: een grotere waarde van de constante betekent ook een grotere tijd'], a2: 0,
      fb2: [null, 'Groter is niet ouder: kijk naar <i>t</i> = <i>s</i>/<i>v</i>.', 'Juist wel.', 'Kijk naar de eenheid: <i>H</i><sub>0</sub> is in s⁻¹.'], uitleg: '<i>t</i> = <i>s</i>/<i>v</i> = 1/<i>H</i><sub>0</sub>.' },
    { id: 'u10', type: 'twee', v: 'Bij roodverschuiving wordt de golflengte groter.<br><b>Wat gebeurt er met de frequentie van het licht?</b>', o1: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk'], a1: 0,
      o2: ['<i>c</i> = <i>f</i>·λ en <i>c</i> is constant', 'Een grotere golflengte geeft een grotere frequentie', 'De lichtsnelheid neemt toe', 'Alleen de golflengte verandert'], a2: 0,
      fb2: [null, 'Ze zijn omgekeerd evenredig.', 'Licht gaat altijd met <i>c</i>.', 'Bij gelijke <i>c</i> verandert <i>f</i> mee.'], uitleg: '<i>f</i> = <i>c</i>/λ: grotere λ → kleinere <i>f</i>.' },
    { id: 'u11', type: 'twee', v: 'Een ster heeft een exoplaneet en maakt daardoor een schommelende beweging.<br><b>Ontdek je zo vooral zware of lichte planeten?</b>', o1: ['Zware', 'Lichte'], a1: 0,
      o2: ['Ster en planeet draaien om een gemeenschappelijk zwaartepunt; een zware planeet laat de ster meer bewegen', 'Lichte planeten draaien veel sneller om de ster, dus geven ze een grotere dopplerverschuiving in haar licht', 'Zware planeten zijn groter en weerkaatsen meer sterlicht, zodat je ze met een telescoop beter kunt zien', 'Lichte planeten blokkeren meer licht'], a2: 0,
      fb2: [null, 'Het gaat om de beweging van de ster, niet van de planeet.', 'Het gaat niet om weerkaatst licht, maar om dopplerverschuiving van de ster.', 'Hier gaat het om schommelen, niet om blokkeren.'], uitleg: 'Hoe zwaarder de planeet, hoe verder het zwaartepunt van de ster af ligt en hoe groter de radiale snelheid van de ster.' },
    { id: 'u12', type: 'twee', v: 'Je wilt een exoplaneet vinden via de schommeling van zijn ster.<br><b>Hoe moet het baanvlak liggen?</b>', o1: ['Niet loodrecht op de kijkrichting; het liefst er langs', 'Precies loodrecht op de kijkrichting, als een cirkel', 'Dat maakt niet uit'], a1: 0,
      o2: ['Alleen dan heeft de ster een radiale snelheid ten opzichte van de aarde', 'Alleen dan zie je de planeet tijdens de hele baan naast de ster staan', 'Dan is de ster het felst', 'Het dopplereffect meet de snelheid van de ster dwars op de kijkrichting'], a2: 0,
      fb2: [null, 'Je ziet de planeet niet; je meet de ster.', 'De helderheid doet er niet toe.', 'Het meet juist de radiale snelheid.'], uitleg: 'Baanvlak (bijna) in de kijkrichting → grootste radiale snelheid van de ster → meetbare verschuiving.' },
    { id: 'u13', type: 'twee', v: 'De achtergrondstraling werd uitgezonden toen het heelal 3·10³ K was. Nu meten we straling die past bij 3 K.<br><b>Hoe is de golflengte van de piek veranderd?</b>', o1: ['Ongeveer 1000× zo groot', 'Ongeveer 1000× zo klein', 'Gelijk gebleven'], a1: 0,
      o2: ['λ<sub>max</sub>·<i>T</i> is constant en door de uitdijing is de straling roodverschoven', 'De straling heeft onderweg energie gewonnen, dus is de golflengte kleiner', 'λ<sub>max</sub> en <i>T</i> zijn recht evenredig: lagere <i>T</i> geeft kleinere λ<sub>max</sub>', 'Golflengtes veranderen nooit onderweg'], a2: 0,
      fb2: [null, 'Ze heeft juist energie verloren (lagere temperatuur).', 'Ze zijn omgekeerd evenredig.', 'Door de uitdijing veranderen ze wel.'], uitleg: '<i>T</i> 1000× kleiner → λ<sub>max</sub> 1000× groter (van ≈1 µm naar ≈1 mm).' },
    { id: 'u14', type: 'twee', v: 'Op het zonnespectrum van de evenaar zie je schuine lijnen en verticale lijnen.<br><b>Welke lijnen komen van de aardatmosfeer?</b>', o1: ['De verticale', 'De schuine'], a1: 0,
      o2: ['De aardatmosfeer draait niet mee met de zon, dus geeft geen dopplerverschuiving', 'De aardatmosfeer draait met de aarde mee, en die beweging geeft juist schuine lijnen', 'De zon geeft geen absorptielijnen', 'Verticale lijnen hebben geen dopplerverschuiving, dus komen ze uit de kern van de zon'], a2: 0,
      fb2: [null, 'De atmosfeer beweegt niet ten opzichte van de spectroscoop.', 'De zon heeft juist veel absorptielijnen.', 'Juist de zon draait: zijn randen geven verschuiving.'], uitleg: 'De bovenkant van de zon draait van ons af, de onderkant naar ons toe → schuine lijnen. De atmosfeer geeft niet-verschoven, verticale lijnen.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Spectraallijn herkennen, rotatie, verbrede lijnen, dubbelsterren en het hubblediagram.',
    templates: [
    { id: 'g-waterstof', titel: 'Waterstoflijn herkennen (voorbeeld 2)', steun: ['b-v'], gen(H) {
        const l0 = H.kies(BALMER), v = H.n(300, 3000, 2).v * H.kies([1, -1]), lm = Number((l0 * (1 + v * 1e3 / C)).toFixed(1)), dl = lm - l0, vv = Math.abs(dl) / l0 * C, sig = Math.abs(dl) >= 1 ? 3 : 2;
        if (Math.abs(dl) < 0.3) return this.gen(H);
        return { tekst: `In het spectrum van een ster meet je een waterstoflijn bij ${k(lm, 1)} nm. Bij een stilstaande bron zendt waterstof (zichtbaar) uit bij 410,17 nm, 434,05 nm, 486,13 nm en 656,28 nm. ${CT}<br>Bereken de radiale snelheid van de ster.`, antw: vv, dim: 'v', sig, eenheid: 'km s⁻¹', teken: 'beide',
          uitleg: H.uitw([`λ<sub>gemeten</sub> = ${k(lm, 1)} nm`], '<i>v</i>', [`De dichtstbijzijnde waterstoflijn is ${k(l0, 2)} nm`, `Δλ = ${k(lm, 1)} − ${k(l0, 2)} = ${k(dl, 2)} nm (${dl > 0 ? 'van ons af' : 'naar ons toe'})`, `<i>v</i> = ${k(Math.abs(dl), 2)} / ${k(l0, 2)} × 3,00·10⁸ = ${H.f(vv, 3)} m s⁻¹`]) }; } },
    { id: 'g-rotatie', titel: 'Omlooptijd van een ster om zijn as', steun: ['b-v2'], gen(H) {
        const zon = H.kies([true, false]), l0 = H.kies([589.19, 656.28, 589.00]), dl = H.n(zon ? 3.5 : 20, zon ? 4.8 : 90, 2), fR = zon ? 1 : H.n(1.2, 4.0, 2).v, R = fR * RZON;
        const v = dl.v * 1e-12 / (l0 * 1e-9) * C, T = 2 * Math.PI * R / v, sig = 2;
        return { tekst: `Je meet het spectrum van de rand van ${zon ? 'de zon' : `een ster met een straal die ${H.f(fR, 2)} keer zo groot is als die van de zon`} die naar ons toe draait. De lijn van ${k(l0, 2)} nm is daar ${dl.t} pm naar het blauw verschoven ten opzichte van het midden van de ster. (<i>R</i><sub>zon</sub> = 6,96·10⁸ m) ${CT}<br>Bereken de omlooptijd van de evenaar van ${zon ? 'de zon' : 'de ster'}.`, antw: T, dim: 't', sig, eenheid: 'dag',
          uitleg: H.uitw([`Δλ = ${H.f(dl.v * 1e-12, 2)} m, λ = ${H.f(l0 * 1e-9, 5)} m`, `<i>R</i> = ${H.f(R, 3)} m`], '<i>T</i> in dagen', [`<i>v</i> = (Δλ/λ)·<i>c</i> = ${H.f(v, 3)} m s⁻¹`, `<i>v</i> = 2π<i>R</i>/<i>T</i> → <i>T</i> = 2π × ${H.f(R, 3)} / ${H.f(v, 3)} = ${H.f(T, 3)} s`, `= ${H.f(T / 86400, 3)} dagen`]) }; } },
    { id: 'g-breed-rand', titel: 'Verbrede lijn: snelheid van de rand', steun: ['b-v2'], gen(H) {
        const l0 = H.kies([589.428, 656.280, 486.133]), vr = H.n(5, 60, 2).v * H.kies([1, -1]), vrand = H.n(20, 90, 2).v;
        const mid = l0 * (1 + vr * 1e3 / C), w = l0 * vrand * 1e3 / C, a = Number((mid - w).toFixed(3)), b = Number((mid + w).toFixed(3)), m2 = (a + b) / 2, hw = (b - a) / 2, v = hw / m2 * C, sig = 2;
        return { tekst: `Door rotatie loopt een absorptielijn van een ster van ${k(a, 3)} nm tot ${k(b, 3)} nm. In rust heeft deze lijn een golflengte van ${k(l0, 3)} nm. ${CT}<br>Bereken de snelheid van de rand van de ster (ten opzichte van het midden van de ster).`, antw: v, dim: 'v', sig, eenheid: 'km s⁻¹',
          uitleg: H.uitw([`λ van ${k(a, 3)} tot ${k(b, 3)} nm`], '<i>v</i><sub>rand</sub>', [`Midden van de lijn: (${k(a, 3)} + ${k(b, 3)})/2 = ${k(m2, 3)} nm (beweging van de ster als geheel)`, `Δλ van de rand t.o.v. het midden: ${k(b, 3)} − ${k(m2, 3)} = ${k(hw, 3)} nm`, `<i>v</i> = ${k(hw, 3)} / ${k(m2, 3)} × 3,00·10⁸ = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-breed-radiaal', titel: 'Verbrede lijn: radiale snelheid van de ster', steun: ['b-v'], gen(H) {
        const l0 = H.kies([589.428, 656.280, 486.133]), vr = H.n(10, 80, 2).v * H.kies([1, -1]), vrand = H.n(20, 90, 2).v;
        const mid = l0 * (1 + vr * 1e3 / C), w = l0 * vrand * 1e3 / C, a = Number((mid - w).toFixed(3)), b = Number((mid + w).toFixed(3)), m2 = (a + b) / 2, d = m2 - l0, v = Math.abs(d) / l0 * C, sig = 2;
        if (Math.abs(d) < 0.008) return this.gen(H);
        return { tekst: `Door rotatie loopt een absorptielijn van een ster van ${k(a, 3)} nm tot ${k(b, 3)} nm. In rust heeft deze lijn een golflengte van ${k(l0, 3)} nm. ${CT}<br>Bereken de radiale snelheid van de ster als geheel.`, antw: v, dim: 'v', sig, eenheid: 'km s⁻¹', marge: 0.03, teken: 'beide',
          uitleg: H.uitw([`λ van ${k(a, 3)} tot ${k(b, 3)} nm`, `λ<sub>rust</sub> = ${k(l0, 3)} nm`], '<i>v</i>', [`Midden van de lijn: (${k(a, 3)} + ${k(b, 3)})/2 = ${k(m2, 4)} nm`, `Δλ = ${k(m2, 4)} − ${k(l0, 3)} = ${k(d, 4)} nm (${d > 0 ? 'van ons af' : 'naar ons toe'})`, `<i>v</i> = ${k(Math.abs(d), 4)} / ${k(l0, 3)} × 3,00·10⁸ = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-dubbel', titel: 'Dubbelster: massa van de sterren', steun: ['b-v'], gen(H) {
        const v = H.n(40, 150, 2), T = H.n(5.0, 40, 2), Ts = T.v * 86400, r = v.v * 1e3 * Ts / (2 * Math.PI), m = 4 * (v.v * 1e3) ** 2 * r / G, sig = 2;
        return { tekst: `Twee even zware sterren draaien in cirkelbanen om hun gemeenschappelijke middelpunt, dat precies tussen de sterren in ligt. Het baanvlak ligt in de kijkrichting. Uit het dopplereffect blijkt dat de maximale radiale snelheid van elke ster ${v.t} km s⁻¹ is. De omlooptijd is ${T.t} dagen. (<i>G</i> = 6,674·10⁻¹¹ N m² kg⁻²)<br>Bereken de massa van één ster.`, antw: m, dim: 'm', sig, eenheid: 'kg',
          uitleg: H.uitw([`<i>v</i> = ${H.f(v.v * 1e3, 2)} m s⁻¹`, `<i>T</i> = ${T.t} × 86400 = ${H.f(Ts, 3)} s`], '<i>m</i>', [`Baanstraal: <i>r</i> = <i>vT</i>/(2π) = ${H.f(r, 3)} m; onderlinge afstand <i>d</i> = 2<i>r</i> = ${H.f(2 * r, 3)} m`, '<i>F</i><sub>mpz</sub> = <i>F</i><sub>g</sub>: <i>mv</i>²/<i>r</i> = <i>Gm</i>²/<i>d</i>² → <i>m</i> = <i>v</i>²<i>d</i>²/(<i>Gr</i>) = 4<i>v</i>²<i>r</i>/<i>G</i>', `<i>m</i> = 4 × (${H.f(v.v * 1e3, 2)})² × ${H.f(r, 3)} / 6,674·10⁻¹¹ = ${H.f(m, 3)} kg`]) }; } },
    { id: 'g-H0-diagram', titel: 'Hubblediagram: hubbleconstante bepalen', steun: ['b-hubble'], gen(H) {
        const H0 = H.kies([2.0, 2.2, 2.25, 2.4, 2.5]) * 1e-18, xmax = 40, sl = H0 * 1e24 / 1e6, sig = 2;
        const pts = [3, 6, 9, 14, 20, 27, 33, 38].map(x => [x, Math.max(0.5, sl * x * (1 + H.r(-0.06, 0.06)))]);
        const fig = H.svgGrafiek({ x: { max: xmax, stap: 1, lab: 'afstand (10²⁴ m)', elke: 5 }, y: { max: 100, stap: 2, lab: 'v (10⁶ m s⁻¹)', elke: 5 }, lijnen: [[[0, 0], [40, sl * 40]]], punten: pts });
        return { tekst: 'In het diagram is de radiale snelheid van een aantal sterrenstelsels uitgezet tegen hun afstand, met de best passende lijn.<br>Bepaal de hubbleconstante <i>H</i><sub>0</sub> (de helling van de lijn).', fig, antw: H0, dim: 'H', sig, eenheid: 's⁻¹', marge: 0.06,
          uitleg: H.uitw(['hubblediagram'], '<i>H</i><sub>0</sub>', [`Lees een punt ver op de lijn af: bij 40·10²⁴ m is <i>v</i> = ${H.f(sl * 40, 3)}·10⁶ m s⁻¹`, `<i>H</i><sub>0</sub> = <i>v</i>/<i>s</i> = ${H.f(sl * 40 * 1e6, 3)} / 4,0·10²⁵ = ${H.f(H0, 3)} s⁻¹`]) }; } },
    { id: 'g-ouderdom-diagram', titel: 'Hubblediagram: ouderdom van het heelal', steun: ['b-leeftijd'], gen(H) {
        const H0 = H.kies([2.0, 2.2, 2.25, 2.4, 2.5]) * 1e-18, sl = H0 * 1e24 / 1e6, t = 1 / H0, sig = 2;
        const fig = H.svgGrafiek({ x: { max: 40, stap: 1, lab: 'afstand (10²⁴ m)', elke: 5 }, y: { max: 100, stap: 2, lab: 'v (10⁶ m s⁻¹)', elke: 5 }, lijnen: [[[0, 0], [40, sl * 40]]] });
        return { tekst: 'Het diagram toont de wet van Hubble: de radiale snelheid van sterrenstelsels tegen hun afstand. Neem aan dat de uitdijing altijd met constante snelheid is gegaan, zodat <i>t</i> = <i>s</i>/<i>v</i>. (1 jaar = 3,156·10⁷ s)<br>Bepaal de ouderdom van het heelal.', fig, antw: t, dim: 't', sig, eenheid: 'jaar', marge: 0.06,
          uitleg: H.uitw(['hubblediagram'], '<i>t</i> in jaar', [`Aflezen: bij 40·10²⁴ m is <i>v</i> = ${H.f(sl * 40, 3)}·10⁶ m s⁻¹`, `<i>t</i> = <i>s</i>/<i>v</i> = 4,0·10²⁵ / ${H.f(sl * 40 * 1e6, 3)} = ${H.f(t, 3)} s`, `= ${H.f(t / JR, 3)} jaar`]) }; } },
    { id: 'g-afstand', titel: 'Afstand van een sterrenstelsel uit de roodverschuiving', steun: ['b-v', 'b-hubble'], gen(H) {
        const v = H.n(1500, 20000, 2).v, dl = Number((656.28 * v * 1e3 / C).toFixed(1)), vv = dl / 656.28 * C, H0 = 2.3e-18, s = vv / H0, sig = 2;
        return { tekst: `In het spectrum van een sterrenstelsel is de Hα-lijn van waterstof (656,28 nm) ${k(dl, 1)} nm naar het rood verschoven. De hubbleconstante is 2,3·10⁻¹⁸ s⁻¹. ${CT} (1 lichtjaar = 9,461·10¹⁵ m)<br>Bereken de afstand tot het sterrenstelsel.`, antw: s, dim: 'L', sig, eenheid: 'lichtjaar',
          uitleg: H.uitw([`Δλ = ${k(dl, 1)} nm, λ = 656,28 nm`, '<i>H</i><sub>0</sub> = 2,3·10⁻¹⁸ s⁻¹'], '<i>s</i> in lichtjaar', [`<i>v</i> = ${k(dl, 1)} / 656,28 × 3,00·10⁸ = ${H.f(vv, 3)} m s⁻¹`, `<i>s</i> = <i>v</i>/<i>H</i><sub>0</sub> = ${H.f(vv, 3)} / 2,3·10⁻¹⁸ = ${H.f(s, 3)} m`, `= ${H.f(s, 3)} / 9,461·10¹⁵ = ${H.f(s / LJ, 3)} lichtjaar`]) }; } },
    { id: 'g-H0-eenheid', titel: 'Hubbleconstante omrekenen', steun: ['b-hubble'], gen(H) {
        const naarSI = H.kies([true, false]);
        if (naarSI) { const h = H.n(65, 75, 2), si = h.v * 1e3 / (1e6 * PC), sig = 2;
          return { tekst: `De hubbleconstante wordt vaak gegeven als <i>H</i><sub>0</sub> = ${h.t} km s⁻¹ Mpc⁻¹. (1 pc = 3,086·10¹⁶ m)<br>Reken <i>H</i><sub>0</sub> om naar s⁻¹.`, antw: si, dim: 'H', sig, eenheid: 's⁻¹',
            uitleg: H.uitw([`<i>H</i><sub>0</sub> = ${h.t} km s⁻¹ Mpc⁻¹`], '<i>H</i><sub>0</sub> in s⁻¹', [`${h.t} km s⁻¹ = ${H.f(h.v * 1e3, 2)} m s⁻¹`, `1 Mpc = 10⁶ × 3,086·10¹⁶ = 3,086·10²² m`, `<i>H</i><sub>0</sub> = ${H.f(h.v * 1e3, 2)} / 3,086·10²² = ${H.f(si, 3)} s⁻¹`]) }; }
        const h = H.n(2.1, 2.5, 2), km = h.v * 1e-18 * 1e6 * PC / 1e3, sig = 2;
        return { tekst: `Uit een hubblediagram volgt <i>H</i><sub>0</sub> = ${h.t}·10⁻¹⁸ s⁻¹. (1 pc = 3,086·10¹⁶ m)<br>Reken <i>H</i><sub>0</sub> om naar km s⁻¹ Mpc⁻¹.`, antw: h.v * 1e-18, dim: 'H', sig, eenheid: 'km s⁻¹ Mpc⁻¹',
          uitleg: H.uitw([`<i>H</i><sub>0</sub> = ${h.t}·10⁻¹⁸ s⁻¹ (= m s⁻¹ per m)`], '<i>H</i><sub>0</sub> in km s⁻¹ Mpc⁻¹', ['Per Mpc: vermenigvuldig met 3,086·10²² m', `${h.t}·10⁻¹⁸ × 3,086·10²² = ${H.f(km * 1e3, 3)} m s⁻¹ per Mpc`, `= ${H.f(km, 3)} km s⁻¹ Mpc⁻¹`]) }; } }
    ]}
  ]
};
})();
