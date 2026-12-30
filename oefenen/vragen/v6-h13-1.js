/* Individueel oefenen – VWO 6 · H13 Gravitatie · §13.1 Zonnestelsel
   Bron: Polaris natuurkunde vwo 6, blz. 8–9 (theorie) en opgaven 1–13.
   Dit bestand definieert ook window.V6H13 (constanten, BiNaS-gegevens, figuren) voor de andere H13-bestanden: laad het als eerste van H13.
   BiNaS-waarden (7e editie) zoekt de leerling zelf op: tabel 5 (AE, lichtjaar, parsec, jaar), 7A (G, c), 31 (zonnestelsel), 32C (zon), 32D (Melkweg). */
window.OEFENSETS = window.OEFENSETS || {};
window.V6H13 = (function () {
  const G = 6.674e-11, C = 2.998e8, AE = 1.496e11, LJ = 9.461e15, PC = 3.086e16, JR = 3.156e7, D = 86400;
  const MZON = 1.9884e30, RZON = 6.957e8;
  /* BiNaS 7e editie, tabel 31: baanstraal r (m), omlooptijd T (s), straal R (m), massa M (kg), g (m s⁻²), ontsnappingssnelheid vo (m s⁻¹), om = centrale hemellichaam */
  const P = {
    Mercurius: { r: 0.0579e12, T: 87.97 * D, Tt: '87,97 d', R: 2.440e6, M: 0.330e24, g: 3.7, vo: 4.2e3, om: 'zon', s: 'planeet' },
    Venus: { r: 0.1082e12, T: 224.7 * D, Tt: '224,7 d', R: 6.052e6, M: 4.87e24, g: 8.87, vo: 10.4e3, om: 'zon', s: 'planeet' },
    Aarde: { r: 0.1496e12, T: 365.256 * D, Tt: '365,256 d', R: 6.371e6, M: 5.972e24, g: 9.81, vo: 11.2e3, om: 'zon', s: 'planeet' },
    Maan: { r: 384.4e6, T: 27.32 * D, Tt: '27,32 d', R: 1.738e6, M: 0.0735e24, g: 1.62, vo: 2.38e3, om: 'aarde', s: 'maan' },
    Mars: { r: 0.228e12, T: 687.0 * D, Tt: '687,0 d', R: 3.390e6, M: 0.642e24, g: 3.7, vo: 5.0e3, om: 'zon', s: 'planeet' },
    Phobos: { r: 9.37e6, T: 0.319 * D, Tt: '0,319 d', om: 'Mars', s: 'maan' },
    Deimos: { r: 23.5e6, T: 1.262 * D, Tt: '1,262 d', om: 'Mars', s: 'maan' },
    Jupiter: { r: 0.7783e12, T: 11.86 * JR, Tt: '11,86 y', R: 69.91e6, M: 1900e24, g: 24.9, vo: 60e3, om: 'zon', s: 'planeet' },
    Io: { r: 421.8e6, T: 1.769 * D, Tt: '1,769 d', R: 1.822e6, M: 0.089e24, om: 'Jupiter', s: 'maan' },
    Europa: { r: 670.9e6, T: 3.551 * D, Tt: '3,551 d', R: 1.568e6, M: 0.048e24, om: 'Jupiter', s: 'maan' },
    Ganymedes: { r: 1070e6, T: 7.155 * D, Tt: '7,155 d', R: 2.631e6, M: 0.148e24, om: 'Jupiter', s: 'maan' },
    Callisto: { r: 1883e6, T: 16.689 * D, Tt: '16,689 d', R: 2.410e6, M: 0.1076e24, om: 'Jupiter', s: 'maan' },
    Saturnus: { r: 1.427e12, T: 29.45 * JR, Tt: '29,45 y', R: 58.2e6, M: 568e24, g: 11.2, vo: 36.1e3, om: 'zon', s: 'planeet' },
    Uranus: { r: 2.871e12, T: 84.02 * JR, Tt: '84,02 y', R: 25.4e6, M: 86.8e24, g: 8.9, vo: 21.4e3, om: 'zon', s: 'planeet' },
    Neptunus: { r: 4.498e12, T: 164.8 * JR, Tt: '164,8 y', R: 24.6e6, M: 102.4e24, g: 11.2, vo: 23.6e3, om: 'zon', s: 'planeet' },
    Pluto: { r: 5.91e12, T: 247.9 * JR, Tt: '247,9 y', R: 1.15e6, M: 0.0131e24, om: 'zon', s: 'dwergplaneet' },
    Ceres: { r: 0.414e12, T: 4.600 * JR, Tt: '4,600 y', R: 0.476e6, M: 9.5e20, om: 'zon', s: 'dwergplaneet' }
  };
  const MASSA = { zon: MZON, aarde: P.Aarde.M, Mars: P.Mars.M, Jupiter: P.Jupiter.M };
  const PLANETEN = ['Mercurius', 'Venus', 'Mars', 'Jupiter', 'Saturnus', 'Uranus', 'Neptunus'];
  const MET_RM = Object.keys(P).filter(k => P[k].R && P[k].M);           // hemellichamen met straal en massa
  const MANEN_J = ['Io', 'Europa', 'Ganymedes', 'Callisto'];
  const naamVan = k => ({ Aarde: 'de aarde', Maan: 'de maan' })[k] || k;
  const Naam = k => ({ Aarde: 'De aarde', Maan: 'De maan' })[k] || k;
  const omNaam = k => ({ zon: 'de zon', aarde: 'de aarde' })[k] || k;
  const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  /* getal in s significante cijfers; vanaf 10³ en onder 10⁻² als a·10ⁿ */
  function sci(x, s) {
    if (x === 0) return '0';
    const neg = x < 0; x = Math.abs(x);
    let e = Math.floor(Math.log10(x)); let m = Number((x / 10 ** e).toPrecision(s));
    if (m >= 10) { m /= 10; e += 1; }
    let t;
    if (e >= 3 || e <= -3) t = m.toFixed(s - 1).replace('.', ',') + '·10' + String(e).split('').map(c => SUP[c]).join('');
    else t = x.toFixed(Math.max(0, s - 1 - e)).replace('.', ',');
    return (neg ? '−' : '') + t;
  }
  const k = (x, d) => x.toFixed(d).replace('.', ',').replace('-', '−');
  const GT = '6,674·10⁻¹¹';
  /* valkuilen die (bijna) samenvallen met het antwoord weghalen */
  function schoon(par) {
    const wrap = t => { if (t._schoon) return; const gen = t.gen; t._schoon = true;
      t.gen = function (H) { const g = gen.call(this, H); if (g && g.valk && isFinite(g.antw)) g.valk = g.valk.filter(v => isFinite(v[0]) && Math.abs(v[0] - g.antw) > 0.04 * Math.abs(g.antw)); return g; }; };
    (par.sets || []).forEach(st => (st.templates || []).forEach(wrap));
    (par.combi || []).forEach(wrap);
    return par;
  }
  /* maanfasen: zon rechts, aarde in het midden, maan op hoek a (0 = rechts, 90 = boven), van bovenaf gezien (zoals figuur 13.2) */
  function maanFig(a, letters) {
    const W = 440, Hh = 300, cx = 210, cy = 150, R = 105, rm = 17, re = 30;
    let g = `<rect width="${W}" height="${Hh}" fill="#fff"/>`;
    for (let i = 0; i < 4; i++) { const y = 70 + i * 52; g += `<line x1="${W - 10}" y1="${y}" x2="${W - 60}" y2="${y}" stroke="#e0a100" stroke-width="2"/><polygon points="${W - 60},${y - 5} ${W - 60},${y + 5} ${W - 70},${y}" fill="#e0a100"/>`; }
    g += `<text x="${W - 40}" y="40" font-size="13" text-anchor="middle" fill="#a06a00">zonlicht</text>`;
    g += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#999" stroke-dasharray="5 4"/>`;
    g += `<circle cx="${cx}" cy="${cy}" r="${re}" fill="#4a7fc1"/><path d="M ${cx} ${cy - re} A ${re} ${re} 0 0 0 ${cx} ${cy + re} Z" fill="#1d3557"/><text x="${cx}" y="${cy + re + 16}" font-size="13" text-anchor="middle">aarde</text>`;
    g += `<path d="M ${cx + R * 0.7} ${cy - R * 0.72} A ${R} ${R} 0 0 0 ${cx + R * 0.2} ${cy - R * 0.98}" fill="none" stroke="#555" stroke-width="1.5"/><polygon points="${cx + R * 0.2},${cy - R * 0.98} ${cx + R * 0.32},${cy - R * 1.04} ${cx + R * 0.3},${cy - R * 0.9}" fill="#555"/>`;
    const tek = (hoek, lab, act) => { const x = cx + R * Math.cos(hoek * Math.PI / 180), y = cy - R * Math.sin(hoek * Math.PI / 180);
      return `<circle cx="${x}" cy="${y}" r="${rm}" fill="#333"/><path d="M ${x} ${y - rm} A ${rm} ${rm} 0 0 1 ${x} ${y + rm} Z" fill="#f1d27a"/>${act ? `<circle cx="${x}" cy="${y}" r="${rm + 5}" fill="none" stroke="#d9480f" stroke-width="3"/>` : ''}${lab ? `<text x="${x + (Math.cos(hoek * Math.PI / 180) >= -0.1 ? 1 : -1) * (rm + 12)}" y="${y - rm - 4}" font-size="15" font-weight="bold" text-anchor="middle">${lab}</text>` : ''}`; };
    if (letters) letters.forEach(([h, l]) => g += tek(h, l, false)); else g += tek(a, '', true);
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}">${g}</svg>`;
  }
  return { G, C, AE, LJ, PC, JR, D, MZON, RZON, P, MASSA, PLANETEN, MET_RM, MANEN_J, naamVan, Naam, omNaam, sci, k, GT, schoon, maanFig };
})();

(function () {
const V = window.V6H13, { G, C, AE, LJ, P, sci, k } = V;
const FASEN = [[0, 'nieuwe maan'], [90, 'eerste kwartier'], [180, 'volle maan'], [270, 'laatste kwartier']];
const ZICHT = { 0: 'Je ziet de maan niet: de verlichte kant is van de aarde af gericht.', 90: 'De rechterhelft is verlicht.', 180: 'De hele kant naar de aarde toe is verlicht.', 270: 'De linkerhelft is verlicht.' };

window.OEFENSETS['v6h13-1'] = V.schoon({
  titel: '§13.1 Zonnestelsel',
  boek: 'Polaris vwo 6, §13.1 (blz. 8–9)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Planeten, ecliptica, kometen, meteoren, maanfasen, hemelbaan, jaargetijden, Poolster, AE en lichtjaar.',
    items: [
    { id: 't01', v: 'Waardoor wisselen dag en nacht elkaar af?', o: ['De aarde draait in 24 uur eenmaal om haar eigen as', 'De aarde draait in 24 uur eenmaal om de zon', 'De zon draait in 24 uur eenmaal om de aarde', 'De maan schuift elke nacht voor de zon'], a: 0, fb: [null, 'Eén ronde om de zon duurt een jaar, niet een dag.', 'In het heliocentrische beeld draait de aarde, niet de zon om de aarde.', 'De maan heeft niets met dag en nacht te maken.'], uitleg: 'De aarde draait in 24 uur eenmaal om haar as. Daardoor wisselen dag en nacht elkaar af.' },
    { id: 't02', v: 'Hoeveel planeten bewegen er in een baan om de zon?', o: ['8', '9', '7', '12'], a: 0, fb: [null, 'Pluto is sinds 2006 een dwergplaneet, geen planeet.', 'Behalve de aarde zijn er nog zeven planeten: samen acht.', 'Dat zijn er te veel; tel de manen niet mee.'], uitleg: 'Behalve de aarde bewegen er nog zeven planeten om de zon: in totaal acht.' },
    { id: 't03', v: 'Hoe heet het vlak waarin de banen van de planeten (ongeveer) liggen?', o: ['De ecliptica', 'De hemelbaan', 'De evenaar', 'De baanstraal'], a: 0, fb: [null, 'De hemelbaan is de baan die de zon aan de hemel lijkt te beschrijven.', 'De evenaar is een cirkel op de aarde.', 'De baanstraal is een afstand, geen vlak.'], uitleg: 'Het vlak waarin de banen van de planeten liggen, heet de ecliptica.' },
    { id: 't04', v: 'Welke vier planeten zijn de aardse planeten?', o: ['Mercurius, Venus, aarde en Mars', 'Jupiter, Saturnus, Uranus en Neptunus', 'Venus, aarde, Mars en Jupiter', 'Mercurius, Venus, Mars en Pluto'], a: 0, fb: [null, 'Dat zijn de gasreuzen.', 'Jupiter is een gasreus.', 'Pluto is geen planeet, en de aarde hoort er zelf ook bij.'], uitleg: 'De vier planeten die het dichtst bij de zon staan, zijn de aardse planeten: klein en met een rotsachtig oppervlak.' },
    { id: 't05', v: 'Wat is kenmerkend voor de gasreuzen?', o: ['Ze zijn heel groot, bestaan vooral uit gas en zijn erg koud', 'Ze zijn klein, hebben een rotsachtig oppervlak en zijn koud', 'Ze zijn heel groot, staan het dichtst bij de zon en zijn heet', 'Ze hebben geen manen'], a: 0, fb: [null, 'Dat zijn de aardse planeten.', 'De gasreuzen staan juist het verst weg.', 'De gasreuzen hebben juist veel manen.'], uitleg: 'Jupiter, Saturnus, Uranus en Neptunus zijn heel groot, bestaan voornamelijk uit gas en het is er heel koud.' },
    { id: 't06', v: 'In welke richting bewegen de planeten om de zon, van bovenaf gezien?', o: ['Tegen de wijzers van de klok in', 'Met de wijzers van de klok mee', 'Sommige met, sommige tegen de klok in', 'Ze staan stil; alleen de zon draait'], a: 0, fb: [null, 'Het is precies andersom.', 'Alle planeten bewegen in dezelfde richting.', 'De planeten bewegen in banen om de zon.'], uitleg: 'Van bovenaf gezien bewegen alle planeten tegen de wijzers van de klok in, ongeveer in hetzelfde vlak.' },
    { id: 't07', v: 'Wat is een komeet?', o: ['Een relatief klein hemellichaam van ijs en steen in een langgerekte baan om de zon', 'Een relatief klein stuk steen dat in de dampkring van de aarde verbrandt en oplicht', 'Een kleine planeet van gesteente in een cirkelbaan tussen Mars en Jupiter', 'Een ster die snel langs de hemel beweegt'], a: 0, fb: [null, 'Dat is een meteoor.', 'Een komeet heeft juist een langgerekte baan.', 'Een komeet hoort bij ons zonnestelsel; het is geen ster.'], uitleg: 'Kometen komen uit de rand van het zonnestelsel, bestaan uit ijs en steen en bewegen in een langgerekte baan om de zon.' },
    { id: 't08', v: 'Hoe ontstaat de gasstaart van een komeet?', o: ['Dicht bij de zon smelt het ijs en verdampt het water; de zonnewind blaast dat weg', 'Dicht bij de zon verbrandt de komeet in de dampkring van de zon; de rook blijft hangen', 'De komeet laat een spoor van uitlaatgassen achter', 'Dicht bij de zon weerkaatst het zonlicht op het ijs; je ziet het licht in de baan'], a: 0, fb: [null, 'De komeet komt niet in de zon; de verdamping gebeurt al eerder.', 'Een komeet heeft geen motor.', 'Je ziet echt materiaal (gas en stof), geen weerkaatsing van de baan.'], uitleg: 'Als een komeet dicht bij de zon komt, smelt het ijs tot water dat verdampt. De zonnewind blaast dat gas weg: de gasstaart.' },
    { id: 't09', v: 'Wat is het verschil tussen een meteoor en een meteoriet?', o: ['Een meteoriet is groot genoeg om de aarde te bereiken; een meteoor verbrandt in de atmosfeer', 'Een meteoor is groot genoeg om de aarde te bereiken; een meteoriet verbrandt in de atmosfeer', 'Een meteoriet is een stuk van een komeet; een meteoor is een kleine planeet om de zon', 'Er is geen verschil'], a: 0, fb: [null, 'Het is precies andersom.', 'Kometen en planeten zijn iets anders.', 'Er is wel een verschil: bereikt hij de grond of niet.'], uitleg: 'Meteoren (vallende sterren) verbranden in de atmosfeer. Is de steen groot genoeg om de aarde te bereiken, dan heet hij een meteoriet.' },
    { id: 't10', v: 'Waarom zien we altijd dezelfde kant van de maan?', o: ['De maan is steeds met dezelfde kant naar de aarde gericht', 'De maan draait niet om haar as en ook niet om de aarde', 'De achterkant van de maan wordt nooit door de zon verlicht', 'De aarde draait niet om haar as'], a: 0, fb: [null, 'De maan beweegt wel in een baan om de aarde.', 'De achterkant wordt bij nieuwe maan juist verlicht.', 'De aarde draait wel om haar as.'], uitleg: 'De maan beweegt om de aarde en is steeds met dezelfde kant naar de aarde gericht.' },
    { id: 't11', v: 'Waar staat de maan bij nieuwe maan?', o: ['Tussen de zon en de aarde', 'Achter de aarde, aan de kant weg van de zon', 'Achter de zon', 'Precies boven de noordpool'], a: 0, fb: [null, 'Dan is het volle maan.', 'De maan draait om de aarde, niet om de zon heen.', 'De maan beweegt in (bijna) hetzelfde vlak als de aarde om de zon.'], uitleg: 'Bij nieuwe maan staat de maan tussen de zon en de aarde. De achterkant is verlicht, dus je ziet de maan niet.' },
    { id: 't12', v: 'Welke kant van de maan is verlicht bij het eerste kwartier (gezien vanaf Nederland)?', o: ['De rechterkant', 'De linkerkant', 'De hele maan', 'Niets'], a: 0, fb: [null, 'Dat is het laatste kwartier.', 'Dat is volle maan.', 'Dat is nieuwe maan.'], uitleg: 'Na iets meer dan een week is het halve maan met de rechterkant verlicht: het eerste kwartier.' },
    { id: 't13', v: 'Wanneer komt de volle maan op?', o: ['Als de zon ondergaat', 'Als de zon opkomt', 'Om 12 uur ’s middags', 'Om middernacht'], a: 0, fb: [null, 'Dan gaat de volle maan juist onder.', 'Dan staat de volle maan onder de horizon.', 'Om middernacht staat de volle maan het hoogst.'], uitleg: 'Bij volle maan staat de maan tegenover de zon. De maan komt dan op als de zon ondergaat.' },
    { id: 't14', v: 'Hoe lang duurt het van nieuwe maan tot de volgende nieuwe maan?', o: ['Ongeveer 29,5 dagen', 'Precies 30 dagen', 'Ongeveer 7 dagen', '24 uur'], a: 0, fb: [null, 'Het is niet precies een maand van 30 dagen.', 'Na een week is het pas eerste kwartier.', 'In 24 uur draait de aarde om haar as.'], uitleg: 'De tijd tussen twee nieuwe manen is ongeveer 29,5 dagen.' },
    { id: 't15', v: 'Wat is de hemelbaan?', o: ['De baan die de zon (of de maan of een planeet) aan de hemel lijkt te beschrijven', 'De baan die de aarde (of een andere planeet) in een jaar om de zon beschrijft', 'Het platte vlak waarin alle planeten van ons zonnestelsel om de zon bewegen', 'De afstand van de zon tot een planeet'], a: 0, fb: [null, 'Dat is de baan in de ruimte, niet aan de hemel.', 'Dat is de ecliptica.', 'Dat is de baanstraal.'], uitleg: 'De hemelbaan is de baan die de zon aan de hemel beschrijft (figuur 13.3). Maan en planeten volgen ongeveer dezelfde hemelbaan.' },
    { id: 't16', v: 'Waarom komt de zon ’s ochtends in oostelijke richting op?', o: ['De aarde draait in oostelijke richting om haar as', 'De zon beweegt van oost naar west om de aarde', 'De aarde draait in westelijke richting om haar as', 'De aardas staat schuin'], a: 0, fb: [null, 'De beweging van de zon aan de hemel is schijnbaar.', 'Dan zou de zon in het westen opkomen.', 'De scheve aardas verklaart de jaargetijden, niet het opkomen in het oosten.'], uitleg: 'De schijnbare beweging van de zon aan de hemel ontstaat doordat de aarde in oostelijke richting om haar as draait.' },
    { id: 't17', v: 'Waardoor ontstaan de jaargetijden?', o: ['Door de vaste hellingshoek die de aardas met de ecliptica maakt', 'Doordat de afstand tussen aarde en zon in de loop van het jaar sterk verandert', 'Doordat de zon in de zomer meer straling uitzendt', 'Doordat de maan in de winter tussen aarde en zon staat'], a: 0, fb: [null, 'Een veelgemaakte fout: de afstand verandert maar een paar procent, en in onze winter staat de aarde juist het dichtst bij de zon.', 'Het vermogen van de zon is (vrijwel) constant.', 'De maan heeft niets met de jaargetijden te maken.'], uitleg: 'De aardas maakt een vaste hellingshoek met de ecliptica. In onze zomer is het noordelijk halfrond naar de zon gericht, in onze winter het zuidelijk halfrond (figuur 13.4).' },
    { id: 't18', v: 'Welke hoek maakt het vlak van de maanbaan ongeveer met de ecliptica?', o: ['5°', '0°', '23,5°', '90°'], a: 0, fb: [null, 'Dan zou de hemelbaan van de maan precies samenvallen met die van de zon.', '23,5° is de scheefstand van de aardas.', 'Dan zou de maan over de polen gaan.'], uitleg: 'Het vlak van de maanbaan maakt een hoek van ongeveer 5° met de ecliptica. Daardoor valt de hemelbaan van de maan niet precies samen met die van de zon.' },
    { id: 't19', v: 'Waarom werden planeten in de oudheid zwerfsterren genoemd?', o: ['Hun plaats verandert ten opzichte van de sterrenhemel', 'Ze bewegen elke nacht in een grote cirkel om de Poolster', 'Ze zijn alleen af en toe zichtbaar', 'Ze geven zelf licht, net als sterren, maar veel zwakker'], a: 0, fb: [null, 'Dat doen alle sterren schijnbaar.', 'Veel planeten zijn juist vaak goed zichtbaar.', 'Planeten geven zelf geen licht; ze weerkaatsen zonlicht.'], uitleg: 'De plaats van de planeten verandert ten opzichte van de sterrenhemel. Het Griekse planètoi betekent zwervers.' },
    { id: 't20', v: 'Je kijkt ’s nachts naar het zuiden. Hoe lijken de sterren te bewegen?', o: ['Van links naar rechts', 'Van rechts naar links', 'Van boven naar beneden', 'Ze staan stil'], a: 0, fb: [null, 'Het is andersom: van oost (links) naar west (rechts), net als de zon.', 'Sterren komen op in het oosten en gaan onder in het westen.', 'Door de draaiing van de aarde lijken ze wel te bewegen.'], uitleg: 'Doordat de aarde om haar as draait, bewegen de sterren in het zuiden van links naar rechts (van oost naar west).' },
    { id: 't21', v: 'Waarom staat de Poolster vrijwel stil aan de hemel?', o: ['Hij staat in het verlengde van de aardas', 'Hij staat het dichtst bij de aarde', 'Hij draait met dezelfde snelheid mee als de aarde', 'Hij is de helderste ster'], a: 0, fb: [null, 'De dichtstbijzijnde ster (na de zon) is Proxima Centauri.', 'Sterren draaien niet mee met de aarde.', 'Helderheid heeft er niets mee te maken.'], uitleg: 'De Poolster staat in het verlengde van de aardas. De hele sterrenhemel lijkt daarom om de Poolster te draaien.' },
    { id: 't22', v: 'In welke richting lijken de sterren van de noordelijke sterrenhemel om de Poolster te draaien?', o: ['Tegen de wijzers van de klok in', 'Met de wijzers van de klok mee', 'Ze draaien niet', 'Elke ster in een andere richting'], a: 0, fb: [null, 'Kijk naar figuur 13.5: het is andersom.', 'Op een tijdopname zie je cirkelbogen, dus ze draaien wel.', 'De hele sterrenhemel draait als één geheel.'], uitleg: 'De sterren draaien schijnbaar tegen de wijzers van de klok in om de Poolster (figuur 13.5).' },
    { id: 't23', v: 'Wat is de astronomische eenheid (AE)?', o: ['De gemiddelde afstand tussen de aarde en de zon', 'De afstand die het licht in een jaar aflegt', 'De afstand tussen de zon en Neptunus', 'De straal van de zon'], a: 0, fb: [null, 'Dat is een lichtjaar.', 'Neptunus staat ongeveer 30 AE van de zon.', 'De straal van de zon is veel kleiner.'], uitleg: 'De astronomische eenheid is de gemiddelde afstand aarde–zon: 1 AE = 1,496·10¹¹ m (BiNaS tabel 5).' },
    { id: 't24', v: 'Wat is een lichtjaar?', o: ['Een afstand: de afstand die het licht in een jaar aflegt', 'Een tijd: de tijd die het licht van de zon nodig heeft', 'Een tijd: één jaar op een andere planeet', 'Een eenheid van lichtsterkte'], a: 0, fb: [null, 'Een lichtjaar is geen tijd maar een afstand.', 'Een lichtjaar is geen tijd maar een afstand.', 'Een lichtjaar is een afstand.'], uitleg: 'Een lichtjaar is de afstand die het licht in een jaar aflegt: 9,461·10¹⁵ m (BiNaS tabel 5).' },
    { id: 't25', v: 'Wat is de baanstraal van een planeet?', o: ['De afstand tussen de zwaartepunten van de zon en de planeet', 'De straal van de planeet zelf', 'De afstand tussen het oppervlak van de zon en dat van de planeet', 'De lengte van de baan om de zon'], a: 0, fb: [null, 'Dat is de straal van de planeet.', 'Je meet van zwaartepunt tot zwaartepunt.', 'Dat is de omtrek 2π<i>r</i>.'], uitleg: 'De baanstraal is de afstand tussen de zwaartepunten van de zon en een planeet (of van een planeet en een maan).' },
    { id: 't26', v: 'In welke tabel van BiNaS vind je de baanstralen en omlooptijden van planeten en manen?', o: ['Tabel 31 (Zonnestelsel)', 'Tabel 7A (Natuurconstanten)', 'Tabel 32B (Sterren)', 'Tabel 5 (Omrekeningsfactoren)'], a: 0, fb: [null, 'Daar staan constanten zoals <i>G</i> en <i>c</i>.', 'Daar staan sterren, geen planeten.', 'Daar staan de AE en het lichtjaar.'], uitleg: 'BiNaS tabel 31 geeft per planeet en maan o.a. de baanstraal, omlooptijd, straal en massa.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Omrekenen met AE, lichtjaar en lichttijd, schaalmodel, draaien van sterrenhemel en maan.',
    templates: [
    { id: 'b-ae', titel: 'Baanstraal in AE', gen(H) {
        const n = H.kies(['Mercurius', 'Venus', 'Mars', 'Jupiter', 'Saturnus', 'Uranus', 'Neptunus', 'Pluto', 'Ceres']), p = P[n], x = p.r / AE, sig = 3;
        return { tekst: `Hoeveel astronomische eenheden staat ${n} gemiddeld van de zon? Zoek de baanstraal op in BiNaS tabel 31 en de AE in tabel 5.`, antw: x, dim: '-', sig,
          uitleg: H.uitw([`<i>r</i> = ${sci(p.r, 3)} m (BiNaS 31)`, '1 AE = 1,496·10¹¹ m (BiNaS 5)'], '<i>r</i> in AE', [`<i>r</i> = ${sci(p.r, 3)} / 1,496·10¹¹ = ${k(x, 3)} AE`]),
          valk: [[p.r / LJ, 'Je hebt door een lichtjaar gedeeld in plaats van door de AE.']] }; } },
    { id: 'b-lj-m', titel: 'Lichtjaar naar meter', gen(H) {
        const d = H.n(2.0, 95, 2), x = d.v * LJ, sig = 2;
        return { tekst: `Een ster staat op ${d.t} lichtjaar van de aarde. Zoek de waarde van een lichtjaar op in BiNaS tabel 5.<br>Bereken deze afstand in meter.`, antw: x, dim: 'L', sig, eenheid: 'm',
          uitleg: H.uitw([`<i>d</i> = ${d.t} lichtjaar`, '1 lichtjaar = 9,461·10¹⁵ m (BiNaS 5)'], '<i>d</i> in m', [`<i>d</i> = ${d.t} × 9,461·10¹⁵ = ${sci(x, 3)} m`]) }; } },
    { id: 'b-m-ae', titel: 'Meter naar AE', gen(H) {
        const a = H.n(1.0, 9.9, 2), e = H.int(11, 13), x = a.v * 10 ** e, sig = 2;
        return { tekst: `Een ruimtesonde is ${a.t}·10${String(e).split('').map(c => ({ 1: '¹', 2: '²', 3: '³' })[c]).join('')} m van de zon verwijderd.<br>Bereken deze afstand in astronomische eenheden (AE in BiNaS tabel 5).`, antw: x / AE, dim: '-', sig,
          uitleg: H.uitw([`<i>d</i> = ${sci(x, 2)} m`, '1 AE = 1,496·10¹¹ m'], '<i>d</i> in AE', [`<i>d</i> = ${sci(x, 2)} / 1,496·10¹¹ = ${sci(x / AE, 3)} AE`]) }; } },
    { id: 'b-lichttijd', titel: 'Hoe lang doet het zonlicht erover?', gen(H) {
        const n = H.kies(['Mercurius', 'Venus', 'Aarde', 'Mars', 'Jupiter', 'Saturnus']), p = P[n], t = p.r / C, sig = 3;
        return { tekst: `Bereken hoeveel minuten het licht van de zon nodig heeft om ${V.naamVan(n)} te bereiken. Zoek de baanstraal op in BiNaS tabel 31 en de lichtsnelheid in tabel 7A.`, antw: t, dim: 't', sig, eenheid: 'min',
          uitleg: H.uitw([`<i>r</i> = ${sci(p.r, 3)} m (BiNaS 31)`, '<i>c</i> = 2,998·10⁸ m s⁻¹'], '<i>t</i> in minuten', [`<i>t</i> = <i>r</i>/<i>c</i> = ${sci(p.r, 3)} / 2,998·10⁸ = ${H.f(t, 4)} s`, `<i>t</i> = ${H.f(t, 4)} / 60 = ${H.f(t / 60, 3)} min`]),
          valk: [[t * 60, 'Je hebt met 60 vermenigvuldigd in plaats van gedeeld.']] }; } },
    { id: 'b-lichtdag', titel: 'Lichtuur of lichtdag naar meter', gen(H) {
        const soort = H.kies([['lichtuur', 3600], ['lichtdag', 86400], ['lichtminuut', 60]]), n = H.n(1.5, 30, 2), x = n.v * soort[1] * C, sig = 2;
        return { tekst: `Een lichtjaar is de afstand die het licht in een jaar aflegt. Op dezelfde manier is een ${soort[0]} de afstand die het licht in één ${soort[0].replace('licht', '')} aflegt.<br>Bereken hoeveel meter ${n.t} ${soort[0]} is (<i>c</i> in BiNaS tabel 7A).`, antw: x, dim: 'L', sig, eenheid: 'm',
          uitleg: H.uitw([`${n.t} ${soort[0]}`, `1 ${soort[0].replace('licht', '')} = ${soort[1]} s`, '<i>c</i> = 2,998·10⁸ m s⁻¹'], '<i>d</i> in m', [`<i>t</i> = ${n.t} × ${soort[1]} = ${H.f(n.v * soort[1], 3)} s`, `<i>d</i> = <i>ct</i> = 2,998·10⁸ × ${H.f(n.v * soort[1], 3)} = ${sci(x, 3)} m`]) }; } },
    { id: 'b-schaal', titel: 'Schaalmodel van het zonnestelsel', gen(H) {
        const L = H.kies([500, 800, 1000, 1500, 2000, 3000]), n = H.kies(['Venus', 'Aarde', 'Mars', 'Jupiter', 'Saturnus']), f = P.Neptunus.r / L, x = P[n].r / f, sig = 2;
        return { tekst: `In een schaalmodel van het zonnestelsel staat Neptunus op ${L} m van de zon.<br>Bereken op welke afstand van de zon ${V.naamVan(n)} in dit model staat. Zoek de baanstralen op in BiNaS tabel 31.`, antw: x, dim: 'L', sig, eenheid: 'm',
          uitleg: H.uitw([`<i>r</i><sub>Neptunus</sub> = 4,498·10¹² m`, `<i>r</i><sub>${n}</sub> = ${sci(P[n].r, 3)} m`, `model: Neptunus op ${L} m`], `afstand van ${n} in het model`, [`schaal: 4,498·10¹² / ${L} = ${sci(f, 3)} (1 m in het model is ${sci(f, 3)} m echt)`, `${sci(P[n].r, 3)} / ${sci(f, 3)} = ${H.f(x, 3)} m`]) }; } },
    { id: 'b-sterren', titel: 'Tijdopname van de sterrenhemel', gen(H) {
        const hoek = H.kies([7.5, 10, 15, 20, 22.5, 30, 37.5, 45, 60, 75, 90]), t = hoek / 360 * 24 * 3600, sig = 2;
        return { tekst: `Op een tijdopname van de noordelijke sterrenhemel (zoals figuur 13.5) beschrijft elke ster een cirkelboog van ${k(hoek, hoek % 1 ? 1 : 0)}° om de Poolster. In 24 uur draait de sterrenhemel (schijnbaar) precies één keer rond.<br>Bereken hoe lang de sluiter van de camera open stond.`, antw: t, dim: 't', sig, eenheid: H.kies(['h', 'min']),
          uitleg: H.uitw([`hoek = ${k(hoek, hoek % 1 ? 1 : 0)}°`, '360° in 24 h'], '<i>t</i>', [`${k(hoek, hoek % 1 ? 1 : 0)}° / 360° = ${k(hoek / 360, 4)} deel van een ronde`, `<i>t</i> = ${k(hoek / 360, 4)} × 24 h = ${k(hoek / 360 * 24, 3)} h = ${H.f(t / 60, 3)} min`]),
          valk: [[hoek * 3600, 'De sterrenhemel draait 15° per uur, niet 1° per uur.']] }; } },
    { id: 'b-maan', titel: 'Hoeveel schuift de maan op?', gen(H) {
        const n = H.int(2, 6), hoek = n * 360 / 29.5, sig = 2;
        return { tekst: `De tijd tussen twee nieuwe manen is 29,5 dagen. In die tijd draait de maan (ten opzichte van de lijn aarde–zon) 360° om de aarde.<br>Bereken hoeveel graden de maan in ${n} dagen opschuift.`, antw: hoek, dim: 'hoek', sig, eenheid: '°',
          uitleg: H.uitw(['360° in 29,5 dagen', `${n} dagen`], 'hoek', [`per dag: 360 / 29,5 = 12,2°`, `in ${n} dagen: ${n} × 12,2 = ${H.f(hoek, 3)}°`]) }; } },
    { id: 'b-fase', titel: 'Maanfase in de figuur', gen(H) {
        const i = H.int(0, 3), [a, naam] = FASEN[i];
        return { mc: true, v: `De figuur toont de aarde en de baan van de maan van bovenaf gezien (zoals figuur 13.2). Het zonlicht komt van rechts. De omcirkelde maan is de stand van de maan.<br><b>Welke maanfase zie je vanaf de aarde?</b>`, fig: V.maanFig(a), o: [naam, ...FASEN.filter((f, j) => j !== i).map(f => f[1])],
          uitleg: `De maan staat ${a === 0 ? 'tussen de zon en de aarde' : a === 180 ? 'aan de kant van de aarde weg van de zon' : a === 90 ? 'een kwart ronde verder (tegen de klok in) dan bij nieuwe maan' : 'driekwart ronde verder dan bij nieuwe maan'}: dat is ${naam}. ${ZICHT[a]}` }; } },
    { id: 'b-kant', titel: 'Welke kant is verlicht?', gen(H) {
        const a = H.kies([90, 270]), goed = a === 90 ? 'De rechterhelft' : 'De linkerhelft';
        return { mc: true, v: `De figuur toont de aarde en de baan van de maan van bovenaf gezien. Het zonlicht komt van rechts.<br><b>Welk deel van de omcirkelde maan zie je vanaf Nederland verlicht?</b>`, fig: V.maanFig(a), o: [goed, a === 90 ? 'De linkerhelft' : 'De rechterhelft', 'De hele maan', 'Niets: je ziet de maan niet'],
          uitleg: a === 90 ? 'Dit is het eerste kwartier: de rechterkant van de maan is verlicht.' : 'Dit is het laatste kwartier: de linkerkant van de maan is verlicht.' }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Jaargetijden, maanfasen, verduisteringen, kometen, Poolster en de schijnbare beweging aan de hemel.',
    items: [
    { id: 'u01', type: 'twee', v: 'Iemand zegt: “In de zomer is het warmer omdat de aarde dan dichter bij de zon staat.”<br><b>Klopt dat?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De jaargetijden ontstaan door de schuine stand van de aardas; in onze winter staat de aarde zelfs dichter bij de zon', 'De aarde beweegt in een ellips om de zon; in onze zomer staat ze het dichtst bij de zon en krijgt ze de meeste straling', 'De zon zendt niet het hele jaar evenveel straling uit; in onze zomer is dat meer dan in onze winter', 'In de zomer staat de maan niet tussen de zon en de aarde'], a2: 0,
      fb1: [null, 'De afstand verandert maar weinig en het dichtste punt valt begin januari (BiNaS 32C: perihelium rond 4 januari).'], fb2: [null, 'Het perihelium (dichtste punt) is rond 4 januari, dus in onze winter.', 'Het vermogen van de zon is vrijwel constant.', 'De maan speelt geen rol bij de jaargetijden.'],
      uitleg: 'De aardas maakt een vaste hoek met de ecliptica. In juni is het noordelijk halfrond naar de zon gericht: de zon staat hoog en de dagen zijn lang. De afstand tot de zon is daarvoor niet de oorzaak.' },
    { id: 'u02', type: 'twee', v: 'Het is volle maan.<br><b>Wanneer komt de maan op?</b>', o1: ['Bij zonsondergang', 'Bij zonsopkomst', 'Om 12 uur ’s middags'], a1: 0,
      o2: ['De maan staat dan tegenover de zon', 'De maan staat dan tussen de zon en de aarde', 'De maan draait even snel om de aarde als de aarde om haar as', 'De maan geeft bij volle maan zelf licht'], a2: 0,
      fb1: [null, 'Bij zonsopkomst gaat de volle maan juist onder.', 'Dan staat de volle maan onder de horizon.'], fb2: [null, 'Dat is nieuwe maan.', 'Dan zou de maan stilstaan aan de hemel.', 'De maan geeft nooit zelf licht.'],
      uitleg: 'Bij volle maan staan zon, aarde en maan op een lijn met de aarde in het midden. Gaat de zon onder in het westen, dan komt de maan op in het oosten.' },
    { id: 'u03', type: 'twee', v: '<b>Bij welke maanfase kan een maansverduistering optreden?</b>', o1: ['Bij volle maan', 'Bij nieuwe maan', 'Bij het eerste kwartier'], a1: 0,
      o2: ['De aarde moet tussen de zon en de maan staan om schaduw op de maan te werpen', 'De maan moet tussen de zon en de aarde staan om schaduw op de aarde te werpen', 'De maan moet half verlicht zijn', 'De maan moet het dichtst bij de aarde staan, zodat de schaduw groot genoeg is'], a2: 0,
      fb1: [null, 'Bij nieuwe maan kan juist een zonsverduistering optreden.', 'Dan staan zon, aarde en maan niet op een lijn.'], fb2: [null, 'Dan valt de schaduw van de maan op de aarde: een zonsverduistering.', 'Dan staan ze niet op één lijn.', 'De afstand bepaalt niet of er schaduw op de maan valt.'],
      uitleg: 'Bij een maansverduistering valt de schaduw van de aarde op de maan. Daarvoor moet de aarde tussen zon en maan staan: volle maan.' },
    { id: 'u04', type: 'twee', v: 'Het is elke maand nieuwe maan, maar een zonsverduistering is zeldzaam.<br><b>Wat is de verklaring?</b>', o1: ['Het vlak van de maanbaan maakt een hoek met de ecliptica', 'De maan is meestal te klein om de zon helemaal te bedekken', 'De maan draait niet in een cirkel maar in een ellips'], a1: 0,
      o2: ['Meestal staat de maan dan net boven of onder de lijn aarde–zon, zodat de schaduw de aarde mist', 'De zon is veel groter dan de maan, dus de maan kan de zon alleen bedekken als ze heel dichtbij staat', 'Bij nieuwe maan staat de maan meestal achter de aarde, zodat haar schaduw de andere kant op valt', 'De maan heeft geen schaduw'], a2: 0,
      fb1: [null, 'De maan kan de zon wel bedekken: zon en maan lijken even groot.', 'Ook bij een cirkelbaan blijft het probleem: de maanbaan staat schuin.'], fb2: [null, 'Toch kan de maan de zon precies bedekken.', 'Dat is bij volle maan.', 'Elk voorwerp in het zonlicht werpt een schaduw.'],
      uitleg: 'De maanbaan maakt een hoek van ongeveer 5° met de ecliptica. Alleen als de maan bij nieuwe maan precies in het vlak van de ecliptica staat, valt haar schaduw op de aarde.' },
    { id: 'u05', type: 'twee', v: 'Een komeet beweegt naar de zon toe en daarna weer van de zon af.<br><b>In welke richting wijst de gasstaart als de komeet van de zon af beweegt?</b>', o1: ['Van de zon af (vóór de komeet uit)', 'Naar de zon toe (achter de komeet aan)', 'Loodrecht op de baan'], a1: 0,
      o2: ['De zonnewind blaast het gas altijd van de zon weg', 'De staart sleept altijd achter de komeet aan, zoals rook achter een trein', 'De gravitatiekracht van de zon trekt de staart naar zich toe', 'De staart wijst altijd in de bewegingsrichting'], a2: 0,
      fb1: [null, 'In de ruimte is er geen lucht die de staart naar achteren drukt.', 'De richting volgt uit de zonnewind.'], fb2: [null, 'In de ruimte is er geen luchtweerstand; de zonnewind bepaalt de richting.', 'Het gas wordt juist weggeblazen.', 'Bij het naderen van de zon wijst de staart juist naar achteren.'],
      uitleg: 'De gasstaart ontstaat doordat de zonnewind het verdampte water van de zon wegblaast. De staart wijst dus altijd van de zon af, ook als de komeet van de zon af beweegt.' },
    { id: 'u06', type: 'twee', v: 'Je staat op de noordpool.<br><b>Waar zie je de Poolster?</b>', o1: ['Recht boven je', 'Aan de horizon', 'Je ziet hem niet'], a1: 0,
      o2: ['De Poolster staat in het verlengde van de aardas', 'De Poolster staat altijd boven de evenaar', 'Vanaf de noordpool kijk je altijd naar het zuiden', 'De Poolster draait mee met de aarde'], a2: 0,
      fb1: [null, 'Aan de horizon zie je hem als je op de evenaar staat.', 'De Poolster is vanaf het noordelijk halfrond juist goed te zien.'], fb2: [null, 'Dan zou hij op de evenaar recht boven je staan.', 'Op de noordpool is elke richting zuid, maar dat verklaart de stand van de Poolster niet.', 'Sterren draaien niet mee met de aarde.'],
      uitleg: 'De Poolster staat in het verlengde van de aardas. Op de noordpool staat hij dus recht boven je; in Nederland op ongeveer 52° boven de horizon.' },
    { id: 'u07', type: 'twee', v: 'Je kijkt twee heldere avonden achter elkaar op hetzelfde tijdstip naar de maan.<br><b>Hoe is de maan verschoven ten opzichte van de vorige avond?</b>', o1: ['Een stukje naar het oosten (naar links als je naar het zuiden kijkt)', 'Een stukje naar het westen (naar rechts als je naar het zuiden kijkt)', 'Hij staat op precies dezelfde plaats'], a1: 0,
      o2: ['De maan beweegt in dezelfde richting om de aarde als waarin de aarde draait', 'De maan beweegt tegen de draairichting van de aarde in om de aarde', 'De maan staat stil ten opzichte van de sterren', 'De aarde draait elke dag iets langzamer'], a2: 0,
      fb1: [null, 'Binnen één nacht beweegt de maan wel naar rechts, maar van dag tot dag schuift hij naar links.', 'De maan beweegt in ongeveer 29,5 dagen een hele ronde, dus 12° per dag.'], fb2: [null, 'Van bovenaf gezien bewegen aarde en maan allebei tegen de klok in.', 'De maan beweegt wel ten opzichte van de sterren.', 'De draaiing van de aarde is constant.'],
      uitleg: 'De maan beweegt in dezelfde richting om de aarde als waarin de aarde draait. Op hetzelfde tijdstip staat de maan daardoor elke dag ongeveer 12° verder naar het oosten (figuur 13.2).' },
    { id: 'u08', type: 'twee', v: 'Je ziet ’s ochtends vroeg in het zuiden een halve maan waarvan de linkerkant verlicht is.<br><b>Welke maanfase is dit?</b>', o1: ['Laatste kwartier', 'Eerste kwartier', 'Volle maan'], a1: 0,
      o2: ['Bij het laatste kwartier is de linkerkant verlicht; de zon staat dan in het oosten (net op)', 'Bij het eerste kwartier is de linkerkant verlicht; de zon staat dan in het westen (bijna onder)', 'De verlichte kant wijst altijd naar het westen, dus dit kan alleen het eerste kwartier zijn', 'Bij een halve maan staat de maan tussen aarde en zon'], a2: 0,
      fb1: [null, 'Bij het eerste kwartier is de rechterkant verlicht.', 'Bij volle maan is de hele maan verlicht.'], fb2: [null, 'Bij het eerste kwartier is de rechterkant verlicht.', 'De verlichte kant wijst naar de zon, en die staat ’s ochtends in het oosten.', 'Dat is nieuwe maan.'],
      uitleg: 'Een halve maan met de linkerkant verlicht is het laatste kwartier. De verlichte kant wijst naar de zon; die is ’s ochtends in het oosten (links als je naar het zuiden kijkt) opgekomen.' },
    { id: 'u09', type: 'twee', v: 'Mars lijkt aan de hemel soms een tijdje terug te bewegen ten opzichte van de sterren (retrograde beweging).<br><b>Hoe ontstaat dat?</b>', o1: ['De aarde haalt Mars in', 'Mars draait een tijdje in tegengestelde richting om de zon', 'Mars remt af door de gravitatiekracht van Jupiter'], a1: 0,
      o2: ['De aarde heeft een kortere omlooptijd dan Mars en beweegt er aan de binnenkant langs', 'Mars heeft een kortere omlooptijd dan de aarde en beweegt aan de binnenkant langs ons', 'Mars beweegt in een ellips en loopt daarin een klein deel van het jaar echt achteruit', 'De maan staat soms voor Mars'], a2: 0,
      fb1: [null, 'Planeten keren nooit om in hun baan.', 'De gravitatiekracht van Jupiter is daarvoor veel te klein.'], fb2: [null, 'Mars heeft juist een langere omlooptijd (687 dagen, BiNaS 31).', 'Ook een ellipsbaan gaat steeds dezelfde kant op.', 'De maan verklaart dit niet.'],
      uitleg: 'De aarde (365 dagen) beweegt sneller om de zon dan Mars (687 dagen). Als de aarde Mars inhaalt, lijkt Mars ten opzichte van de verre sterren even terug te bewegen. Het heliocentrische wereldbeeld verklaart dit eenvoudig.' },
    { id: 'u10', type: 'twee', v: 'Op het zuidelijk halfrond kijk je naar het noorden om de maan te zien.<br><b>Welke kant van de maan is daar bij het eerste kwartier verlicht?</b>', o1: ['De linkerkant', 'De rechterkant', 'De bovenkant'], a1: 0,
      o2: ['Je kijkt de andere kant op, dus je ziet de maan ondersteboven ten opzichte van Nederland', 'De maan draait op het zuidelijk halfrond de andere kant op, dus de fasen zijn omgewisseld', 'Op het zuidelijk halfrond komt de zon in het westen op en verlicht dan de andere kant', 'Het zuidelijk halfrond is van de zon af gekeerd'], a2: 0,
      fb1: [null, 'Dat is wat je in Nederland ziet.', 'Op de evenaar kan de onderkant verlicht zijn, maar op het zuidelijk halfrond is het links.'], fb2: [null, 'De maan draait overal op aarde in dezelfde richting.', 'Ook daar komt de zon in het oosten op.', 'Dat verklaart niet welke kant verlicht is.'],
      uitleg: 'Op het zuidelijk halfrond kijk je naar het noorden: je ziet de maan als het ware 180° gedraaid. Bij het eerste kwartier is daar de linkerkant verlicht.' },
    { id: 'u11', type: 'twee', v: 'De meteorenzwerm van de Perseïden is elk jaar rond 12 augustus te zien.<br><b>Waarom steeds rond dezelfde datum?</b>', o1: ['De aarde komt dan door dezelfde stofwolk in haar baan', 'De stofwolk draait in een jaar mee met de aarde', 'In augustus staat de zon het hoogst'], a1: 0,
      o2: ['De stofwolk blijft ongeveer op dezelfde plaats, en de aarde komt daar elk jaar op hetzelfde moment langs', 'De meteoren komen van de maan, en die staat elk jaar rond 12 augustus het dichtst bij de aarde', 'In de zomer is de dampkring dikker', 'De zon stoot elk jaar in augustus een stofwolk uit, die na een paar dagen bij de aarde aankomt'], a2: 0,
      fb1: [null, 'Dan zou je de meteoren het hele jaar zien.', 'De stand van de zon heeft er niets mee te maken.'], fb2: [null, 'Meteoren komen van stof en stenen in de ruimte, vaak achtergelaten door kometen.', 'De dikte van de dampkring verandert niet per seizoen.', 'De zon stoot geen stenen uit.'],
      uitleg: 'Een komeet laat een spoor van stof achter. Die stofwolk blijft ongeveer op dezelfde plaats. De aarde komt elk jaar rond dezelfde datum door die wolk: dan zie je veel meteoren.' },
    { id: 'u12', type: 'twee', v: 'Op 21 december staat de zon in Nederland ’s middags laag in het zuiden.<br><b>Waar komt de zon die dag op?</b>', o1: ['In het zuidoosten', 'In het noordoosten', 'Precies in het oosten'], a1: 0,
      o2: ['In de winter is de hemelbaan van de zon kort en laag (figuur 13.3)', 'In de winter draait de aarde de andere kant op', 'In de winter komt de zon altijd precies in het oosten op', 'In de winter staat de aarde verder van de zon'], a2: 0,
      fb1: [null, 'In het noordoosten komt de zon op in de zomer.', 'Precies in het oosten komt de zon op in het begin van de lente en de herfst.'], fb2: [null, 'De aarde draait altijd dezelfde kant op.', 'Dat geldt alleen in het begin van de lente en de herfst.', 'De afstand tot de zon verklaart dit niet (en is in december juist kleiner).'],
      uitleg: 'In de winter beschrijft de zon een korte, lage hemelbaan: opkomen in het zuidoosten, ondergaan in het zuidwesten (figuur 13.3). De dagen zijn dan kort.' },
    { id: 'u13', type: 'twee', v: 'Rond 21 juni gaat de zon op de noordpool niet onder.<br><b>Hoe komt dat?</b>', o1: ['Het noordelijk halfrond is dan naar de zon gericht', 'De aarde staat dan in haar baan het dichtst bij de zon', 'De aarde draait dan een paar dagen niet om haar as'], a1: 0,
      o2: ['De aardas staat schuin; de noordpool blijft tijdens de hele draaiing in het zonlicht', 'De aarde staat in juni dichter bij de zon, zodat de hele aarde dan verlicht wordt', 'De noordpool ligt op de evenaar van de zon', 'In juni draait de aarde langzamer om haar as, dus de zon blijft langer aan de hemel'], a2: 0,
      fb1: [null, 'In juni staat de aarde juist het verst weg (aphelium rond 4 juli).', 'De aarde draait altijd om haar as.'], fb2: [null, 'De zon verandert niet van grootte.', 'Dat bestaat niet.', 'De draaisnelheid van de aarde is constant.'],
      uitleg: 'Door de schuine stand van de aardas is het noordelijk halfrond in juni naar de zon gericht. De noordpool draait dan rond zonder in de schaduw te komen: 24 uur licht.' },
    { id: 'u14', type: 'twee', v: 'De staart van een komeet bestaat uit gas én stof. De stofstaart is vaak gebogen en blijft achter de gasstaart.<br><b>Wat is de beste verklaring?</b>', o1: ['Stof is veel trager (heeft meer massa) dan gas', 'Stof wordt sterker door de zonnewind weggeblazen', 'Stof verdampt sneller dan ijs'], a1: 0,
      o2: ['De zonnewind verandert de beweging van zware stofdeeltjes minder snel dan die van gasdeeltjes', 'Stof is lichter dan gas en wordt daardoor door de zonnewind veel sneller weggeblazen dan gas', 'De zon trekt met haar gravitatie het stof naar zich toe, maar op gas werkt geen gravitatie', 'Stof geeft zelf licht'], a2: 0,
      fb1: [null, 'Dan zou de stofstaart juist recht en voorop liggen.', 'Stof verdampt niet; het ijs verdampt en neemt stof mee.'], fb2: [null, 'Stofdeeltjes hebben juist veel meer massa.', 'Dan zou de staart naar de zon wijzen.', 'Stof weerkaatst zonlicht; het geeft zelf geen licht.'],
      uitleg: 'Stofdeeltjes hebben veel meer massa dan gasdeeltjes en zijn dus trager. Ze worden minder snel weggeblazen en blijven achter in de baan: een gebogen stofstaart.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Afstanden tussen planeten, reistijden, signaaltijden, schaalmodellen en de draaiing van maan en sterrenhemel.',
    templates: [
    { id: 'g-mars', titel: 'Reis naar Mars', steun: ['b-ae'], gen(H) {
        const mnd = H.kies([6, 7, 8, 9]), d = P.Mars.r - P.Aarde.r, t = mnd * 30.5 * 86400, v = d / t, sig = 2;
        return { tekst: `Een ruimtesonde reist van de aarde naar Mars. Neem aan dat de sonde de kortste afstand tussen de banen aflegt (cirkelbanen, aarde en Mars aan dezelfde kant van de zon). De reis duurt ${mnd} maanden (1 maand = 30,5 dagen).<br>Bereken de gemiddelde snelheid van de sonde. Zoek de baanstralen op in BiNaS tabel 31.`, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
          uitleg: H.uitw(['<i>r</i><sub>Mars</sub> = 0,228·10¹² m', '<i>r</i><sub>aarde</sub> = 0,1496·10¹² m', `<i>t</i> = ${mnd} × 30,5 dagen`], '<i>v</i>', [`kortste afstand: 0,228·10¹² − 0,1496·10¹² = ${sci(d, 3)} m`, `<i>t</i> = ${mnd} × 30,5 × 24 × 3600 = ${sci(t, 3)} s`, `<i>v</i> = <i>s</i>/<i>t</i> = ${sci(d, 3)} / ${sci(t, 3)} = ${sci(v, 3)} m s⁻¹`]),
          valk: [[(P.Mars.r + P.Aarde.r) / t, 'Je hebt de baanstralen opgeteld: dat is de grootste afstand, niet de kortste.'], [P.Mars.r / t, 'De sonde vertrekt vanaf de aarde, niet vanaf de zon.']] }; } },
    { id: 'g-signaal', titel: 'Radiosignaal heen en terug', steun: ['b-lichttijd'], gen(H) {
        const n = H.kies(['Mars', 'Venus', 'Jupiter', 'Saturnus']), dicht = H.kies([true, false]), d = dicht ? Math.abs(P[n].r - P.Aarde.r) : P[n].r + P.Aarde.r, t = 2 * d / C, sig = 2;
        return { tekst: `Een radiosignaal (snelheid <i>c</i>) wordt van de aarde naar een sonde bij ${n} gestuurd. De sonde stuurt meteen een antwoord terug. ${n} en de aarde staan ${dicht ? 'zo dicht mogelijk bij elkaar' : 'zo ver mogelijk uit elkaar (aan weerszijden van de zon)'}; neem cirkelbanen aan.<br>Bereken hoe lang het duurt voordat het antwoord op aarde is. Gebruik BiNaS tabel 31 en 7A.`, antw: t, dim: 't', sig, eenheid: 'min',
          uitleg: H.uitw([`<i>r</i><sub>${n}</sub> = ${sci(P[n].r, 3)} m`, '<i>r</i><sub>aarde</sub> = 0,1496·10¹² m', '<i>c</i> = 2,998·10⁸ m s⁻¹'], '<i>t</i> heen en terug', [`afstand: ${dicht ? `${sci(Math.max(P[n].r, P.Aarde.r), 4)} − ${sci(Math.min(P[n].r, P.Aarde.r), 4)}` : `${sci(P[n].r, 4)} + 0,1496·10¹²`} = ${sci(d, 3)} m`, `heen en terug: 2 × ${sci(d, 3)} = ${sci(2 * d, 3)} m`, `<i>t</i> = ${sci(2 * d, 3)} / 2,998·10⁸ = ${H.f(t, 3)} s = ${H.f(t / 60, 3)} min`]),
          valk: [[t / 2, 'Het signaal moet heen én terug.'], [2 * (dicht ? P[n].r + P.Aarde.r : Math.abs(P[n].r - P.Aarde.r)) / C, dicht ? 'Zo dicht mogelijk bij elkaar: trek de baanstralen van elkaar af.' : 'Aan weerszijden van de zon: tel de baanstralen op.']] }; } },
    { id: 'g-schaal-bol', titel: 'Hoe groot in het schaalmodel?', steun: ['b-schaal'], gen(H) {
        const L = H.kies([1000, 2000, 3000, 4500]), wie = H.kies([['de aarde', P.Aarde.R], ['de zon', V.RZON], ['Jupiter', P.Jupiter.R], ['de maan', P.Maan.R]]), f = P.Neptunus.r / L, dm = 2 * wie[1] / f, sig = 2;
        return { tekst: `In een schaalmodel van het zonnestelsel staat Neptunus op ${L} m van de zon. Alle afmetingen in het model hebben dezelfde schaal.<br>Bereken de diameter van ${wie[0]} in dit model. Zoek de gegevens op in BiNaS tabel 31 en 32C.`, antw: dm, dim: 'L', sig, eenheid: wie[0] === 'de zon' ? 'cm' : 'mm',
          uitleg: H.uitw(['<i>r</i><sub>Neptunus</sub> = 4,498·10¹² m', `<i>R</i> van ${wie[0]} = ${sci(wie[1], 4)} m`], 'diameter in het model', [`schaal: 4,498·10¹² / ${L} = ${sci(f, 3)}`, `diameter: 2 × ${sci(wie[1], 4)} = ${sci(2 * wie[1], 4)} m`, `in het model: ${sci(2 * wie[1], 4)} / ${sci(f, 3)} = ${sci(dm, 3)} m`]),
          valk: [[wie[1] / f, 'Je hebt de straal berekend; de diameter is twee keer zo groot.']] }; } },
    { id: 'g-maanop', titel: 'Hoeveel later komt de maan op?', steun: ['b-maan'], gen(H) {
        const n = H.int(1, 4), hoek = n * 360 / 29.5, t = hoek / 15 * 3600, sig = 2;
        return { tekst: `De maan schuift elke dag een stukje op ten opzichte van de zon (de tijd tussen twee nieuwe manen is 29,5 dagen). De draaiing van de aarde laat de hemel 360° in 24 uur draaien.<br>Bereken hoeveel later de maan opkomt na ${n === 1 ? 'één dag' : n + ' dagen'}.`, antw: t, dim: 't', sig, eenheid: H.kies(['min', 'h']),
          uitleg: H.uitw(['360° in 29,5 d (maan)', '360° in 24 h (hemel)'], 'tijdverschil', [`de maan schuift ${n} × 360/29,5 = ${H.f(hoek, 3)}° op`, `de hemel draait 360/24 = 15° per uur`, `<i>t</i> = ${H.f(hoek, 3)} / 15 = ${H.f(hoek / 15, 3)} h = ${H.f(t / 60, 3)} min`]),
          valk: [[hoek * 60, 'De hemel draait 15° per uur (0,25° per minuut), niet 1° per minuut.']] }; } },
    { id: 'g-sterrendag', titel: 'Sterren komen elke dag eerder op', steun: ['b-sterren'], gen(H) {
        const n = H.kies([7, 10, 14, 30, 60, 91]), dt = n * 24 * 60 / 365.256, sig = 2;
        return { tekst: `Doordat de aarde om de zon draait, moet de aarde per jaar één keer extra om haar as draaien voordat de sterren weer op dezelfde plaats staan. Een bepaalde ster komt daardoor elke dag iets eerder op dan de dag ervoor (één jaar = 365,256 dagen).<br>Bereken hoeveel minuten eerder de ster na ${n} dagen opkomt.`, antw: dt * 60, dim: 't', sig, eenheid: 'min',
          uitleg: H.uitw(['één extra omwenteling per 365,256 dagen', `${n} dagen`], 'tijdverschil', [`per dag: 24 h / 365,256 = 0,0657 h = 3,94 min`, `na ${n} dagen: ${n} × 3,94 = ${H.f(dt, 3)} min`]),
          valk: [[n * 4 * 3600, 'Reken het tijdverschil per dag om naar minuten, niet naar uren.']] }; } },
    { id: 'g-lichtuur', titel: 'Baanstraal in lichturen', steun: ['b-lichtdag'], gen(H) {
        const n = H.kies(['Jupiter', 'Saturnus', 'Uranus', 'Neptunus', 'Pluto']), t = P[n].r / C, sig = 3;
        return { tekst: `Hoeveel lichtuur is de baanstraal van ${n}? Een lichtuur is de afstand die het licht in één uur aflegt. Gebruik BiNaS tabel 31 en 7A.`, antw: t / 3600, dim: '-', sig,
          uitleg: H.uitw([`<i>r</i> = ${sci(P[n].r, 3)} m`, '<i>c</i> = 2,998·10⁸ m s⁻¹'], '<i>r</i> in lichturen', [`1 lichtuur = 2,998·10⁸ × 3600 = 1,079·10¹² m`, `${sci(P[n].r, 3)} / 1,079·10¹² = ${k(t / 3600, 2)} lichtuur`]),
          valk: [[t / 60, 'Een uur heeft 3600 s; je hebt door 60 gedeeld.']] }; } },
    /* VWO-EXTRA */
    { id: 'g-lichtjaar-zelf', titel: 'Een lichtjaar in AE', steun: ['b-lj-m'], gen(H) {
        const wat = H.kies(['AE', 'pc']), x = wat === 'AE' ? LJ / AE : V.PC / LJ, sig = 3;
        return { tekst: wat === 'AE' ? 'Bereken hoeveel astronomische eenheden één lichtjaar is (BiNaS tabel 5).' : 'Bereken hoeveel lichtjaar één parsec is (BiNaS tabel 5).', antw: x, dim: '-', sig,
          uitleg: H.uitw(['1 lichtjaar = 9,461·10¹⁵ m', wat === 'AE' ? '1 AE = 1,496·10¹¹ m' : '1 pc = 3,086·10¹⁶ m'], wat === 'AE' ? 'aantal AE in een lichtjaar' : 'aantal lichtjaar in een parsec', [wat === 'AE' ? `9,461·10¹⁵ / 1,496·10¹¹ = ${H.f(x, 4)}` : `3,086·10¹⁶ / 9,461·10¹⁵ = ${H.f(x, 4)}`]),
          valk: [[1 / x, 'Je hebt de deling omgedraaid.']] }; } },
    { id: 'g-proxima', titel: 'Hoe lang onderweg naar een ster?', steun: ['b-lj-m'], gen(H) {
        const d = H.n(4.2, 12, 2), v = H.n(15, 60, 2), t = d.v * LJ / (v.v * 1000) / V.JR, sig = 2;
        return { tekst: `Een ruimtesonde vliegt met een constante snelheid van ${v.t} km s⁻¹ naar een ster op ${d.t} lichtjaar afstand.<br>Bereken hoeveel jaar de reis duurt. Zoek het lichtjaar en het jaar op in BiNaS tabel 5.`, antw: t * V.JR, dim: 't', sig, eenheid: 'jaar',
          uitleg: H.uitw([`<i>d</i> = ${d.t} lichtjaar = ${sci(d.v * LJ, 3)} m`, `<i>v</i> = ${v.t} km s⁻¹ = ${sci(v.v * 1000, 2)} m s⁻¹`], '<i>t</i> in jaar', [`<i>t</i> = <i>s</i>/<i>v</i> = ${sci(d.v * LJ, 3)} / ${sci(v.v * 1000, 2)} = ${sci(t * V.JR, 3)} s`, `<i>t</i> = ${sci(t * V.JR, 3)} / 3,156·10⁷ = ${sci(t, 3)} jaar`]),
          valk: [[t * 1000, 'Reken km s⁻¹ om naar m s⁻¹ (× 1000).']] }; } },
    { id: 'g-inhaal', titel: 'Wanneer staat Mars weer zo dichtbij?', steun: ['b-ae'], gen(H) {
        const n = H.kies(['Mars', 'Jupiter', 'Saturnus']), Ta = 365.256, Tp = P[n].T / 86400, t = 1 / (1 / Ta - 1 / Tp), sig = 3;
        return { tekst: `De aarde haalt ${n} regelmatig in; dan staan ze zo dicht mogelijk bij elkaar. De aarde draait per dag 360°/365,256 om de zon, ${n} 360°/<i>T</i>. Tussen twee keer inhalen loopt de aarde precies één ronde (360°) uit.<br>Bereken na hoeveel dagen de aarde ${n} opnieuw inhaalt. Zoek de omlooptijd van ${n} op in BiNaS tabel 31.`, antw: t * 86400, dim: 't', sig, eenheid: 'dag',
          uitleg: H.uitw(['<i>T</i><sub>aarde</sub> = 365,256 d', `<i>T</i><sub>${n}</sub> = ${P[n].Tt}${/y/.test(P[n].Tt) ? ` = ${H.f(Tp, 4)} d` : ''}`], '<i>t</i> tussen twee keer inhalen', [`aarde: ${k(360 / Ta, 4)}° per dag; ${n}: ${k(360 / Tp, 4)}° per dag`, `verschil: ${k(360 / Ta - 360 / Tp, 4)}° per dag`, `<i>t</i> = 360 / ${k(360 / Ta - 360 / Tp, 4)} = ${H.f(t, 3)} dagen`]),
          valk: [[Tp * 86400, 'Dat is de omlooptijd van de planeet; de aarde moet een ronde uitlopen.']] }; } }
    /* /VWO-EXTRA */
  ]}
  ]
});
})();
