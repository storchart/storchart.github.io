/* Individueel oefenen – Combineren VWO 5 · H11 Atoomfysica, sinds 16 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §11.1 + §11.2', '§11.1 t/m §11.3' en '§11.1 t/m §11.4' van; de engine verdeelt de paragrafen evenredig.
   Niveau zoals Rekenen – gevorderd. Zoals in de paragrafen: c, h, e en k_W zoekt de leerling op in BiNaS 7A, de niveaus van
   waterstof in BiNaS 21A. Gebruikt window.V5H11 (v5-h11-1.js). Geen opgaven uit de toets (v5-h11-toets.js) hergebruikt.
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const D = window.V5H11, C = D.C, HP = D.HP, EL = D.EL, KW = D.KW, T7A = D.T7A, HN = D.HBINAS;
const LET = t => `<span class="let">${t}</span>`;
const ZK = (...s) => `Zoek ${s.join(', ').replace(/, ([^,]*)$/, ' en $1')} op in ${T7A}.`;
const ev = x => x.toFixed(4).replace('.', ',').replace('-', '−');
const W21 = 'Zoek de energieniveaus van waterstof op in BiNaS tabel 21A.';

const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §11.1 + §11.2: spectrum en wet van Wien ═══════════ */
const VOORW = [
  { w: 'De kosmische achtergrondstraling', T: [2.6, 2.9], s: 'microgolven' },
  { w: 'Een mens', T: [305, 312], s: 'infrarode straling' },
  { w: 'Een kachelelement', T: [700, 1100], s: 'infrarode straling' },
  { w: 'Het oppervlak van een gele ster', T: [5200, 6500], s: 'zichtbaar licht' },
  { w: 'Het oppervlak van een blauwe superreus', T: [15000, 40000], s: 'ultraviolette straling' },
  { w: 'Gas in de corona van de zon', T: [1.0e6, 3.0e6], s: 'röntgenstraling' }];
add([1, 2], { id: 'k-wien-soort', titel: 'Soort straling bij de top van de planckkromme', gen(H) {
    const o = H.kies(VOORW), T = H.n(o.T[0], o.T[1], 2), l = KW / T.v;
    const Tt = T.v >= 1e4 ? H.f(T.v, 2) : String(T.t);
    return { mc: true, v: `${o.w} straalt als een zwarte straler met een temperatuur van ${Tt} K. ${ZK('<i>k</i><sub>W</sub>')} Gebruik BiNaS tabel 19B.<br><b>In welk deel van het spectrum ligt de top van de planckkromme?</b>`, o: D.soortOpties(o.s),
      uitleg: `Wien (§11.2): λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i> = 2,898·10⁻³ / ${Tt} = ${H.f(l, 3)} m. Volgens BiNaS 19B (§11.1) is dat <b>${o.s}</b>.` }; } });

add([1, 2], { id: 'k-wien-uit-f', titel: 'Temperatuur uit de frequentie van de top', gen(H) {
    const f = H.n(10, 900, 2), l = C / (f.v * 1e12), T = KW / l, sig = 2;
    return { tekst: `Van een voorwerp ligt de top van de planckkromme bij een frequentie van ${f.t} THz (1 THz = 10¹² Hz). ${ZK('<i>c</i>', '<i>k</i><sub>W</sub>')}<br>Bereken de temperatuur van het voorwerp.`, antw: T, dim: 'temp', sig, eenheid: 'K',
      uitleg: H.uitw([`<i>f</i> = ${f.t} THz = ${H.f(f.v * 1e12, 2)} Hz`], '<i>T</i>', [`λ = <i>c</i>/<i>f</i> = 2,998·10⁸ / ${H.f(f.v * 1e12, 2)} = ${H.f(l, 3)} m`, `<i>T</i> = <i>k</i><sub>W</sub>/λ<sub>max</sub> = 2,898·10⁻³ / ${H.f(l, 3)} = ${H.f(T, 3)} K`, LET('Wien gaat over de golflengte: reken de frequentie eerst om.')]) }; } });

add([1, 2], { id: 'k-uv-ster-kleur', type: 'twee', v: 'De top van de planckkromme van een ster ligt in het ultraviolet.<br><b>Welke kleur heeft de ster voor ons oog?</b>',
  o1: ['Blauwwit', 'Rood', 'Onzichtbaar: we zien hem niet', 'Violet'], a1: 0,
  fb1: [null, 'Een rode ster heeft zijn top in het infrarood.', 'Een planckkromme is breed: er zit ook veel zichtbaar licht in.', 'Het oog mengt alle kleuren; blauw is wel het sterkst.'],
  o2: ['In het zichtbare gebied is de intensiteit het grootst aan de blauwe kant, maar alle kleuren zijn aanwezig', 'Je ogen zien alleen de golflengte waar de top van de planckkromme ligt; de rest van de straling is te zwak', 'Ultraviolet licht ziet er violet uit', 'Een ster met een top in het ultraviolet zendt geen rood of geel licht uit, alleen nog blauw en violet licht'], a2: 0,
  fb2: [null, 'Je ziet het hele zichtbare deel van de kromme.', 'Ultraviolet kan het oog niet zien.', 'Ze zenden wél rood uit, alleen minder dan blauw.'],
  uitleg: 'Wien (§11.2): heel heet → top bij kleine golflengte, hier in het UV (§11.1). Het zichtbare stuk van de kromme loopt dan op naar blauw: samen zien we blauwwit.' });

/* ═══════════ §11.3 erbij: fotonen ═══════════ */
add([1, 3], { id: 'k-zender-fotonen', titel: 'Fotonen van een zender', gen(H) {
    const o = H.kies([{ w: 'Een radiozender', f: [88, 108], u: 'MHz', x: 1e6, P: [10, 100], pu: 'kW', px: 1e3 }, { w: 'Een wifi-router', f: [2.4, 5.8], u: 'GHz', x: 1e9, P: [50, 200], pu: 'mW', px: 1e-3 }, { w: 'Een magnetron', f: [2.40, 2.50], u: 'GHz', x: 1e9, P: [600, 1000], pu: 'W', px: 1 }]);
    const f = H.n(o.f[0], o.f[1], 3), P = H.n(o.P[0], o.P[1], 2), Ef = HP * f.v * o.x, N = P.v * o.px / Ef, sig = 2;
    return { tekst: `${o.w} zendt een vermogen van ${P.t} ${o.pu} uit bij een frequentie van ${f.t} ${o.u}. ${ZK('<i>h</i>')}<br>Bereken hoeveel fotonen er per seconde worden uitgezonden.`, antw: N, dim: '-', sig,
      uitleg: H.uitw([`<i>P</i> = ${P.t} ${o.pu} = ${H.f(P.v * o.px, 2)} W`, `<i>f</i> = ${f.t} ${o.u} = ${H.f(f.v * o.x, 3)} Hz`], 'aantal fotonen per seconde', [`<i>E</i><sub>foton</sub> = <i>hf</i> = 6,626·10⁻³⁴ × ${H.f(f.v * o.x, 3)} = ${H.f(Ef, 3)} J`, `<i>n</i> = <i>P</i>/<i>E</i><sub>foton</sub> = ${H.f(P.v * o.px, 2)} / ${H.f(Ef, 3)} = ${H.f(N, 3)} per seconde`]) }; } });

add([1, 3], { id: 'k-21cm', titel: 'De 21-cm-lijn van waterstof', gen(H) {
    const l = 21.11, vraag = H.kies(['eV', 'f']), lt = '21,11', lm = l / 100, f = C / lm, E = HP * f, sig = 3;
    return { tekst: `Koud waterstofgas tussen de sterren zendt straling uit met een golflengte van ${lt} cm. Radiotelescopen meten die straling. ${ZK('<i>c</i>', '<i>h</i>', '<i>e</i>')}<br>Bereken ${vraag === 'eV' ? 'de energie van één foton in eV' : 'de frequentie van deze straling'}.`, antw: vraag === 'eV' ? E : f, dim: vraag === 'eV' ? 'E' : 'f', sig, eenheid: vraag === 'eV' ? 'eV' : 'MHz',
      uitleg: H.uitw([`λ = ${lt} cm = ${H.f(lm, 4)} m`], vraag === 'eV' ? '<i>E</i><sub>foton</sub>' : '<i>f</i>', [`<i>f</i> = <i>c</i>/λ = 2,998·10⁸ / ${H.f(lm, 4)} = ${H.f(f, 4)} Hz`].concat(vraag === 'eV' ? [`<i>E</i> = <i>hf</i> = 6,626·10⁻³⁴ × ${H.f(f, 4)} = ${H.f(E, 3)} J`, `<i>E</i> = ${H.f(E, 3)} / 1,602·10⁻¹⁹ = ${H.f(E / EL, 3)} eV`, LET('Zo weinig energie: het verschil tussen twee heel dicht bij elkaar liggende niveaus.')] : [])) }; } });

add([1, 3], { id: 'k-uv-radio', type: 'twee', v: 'Een radiozender zendt veel meer vermogen uit dan een UV-lamp. Toch kan UV-straling de huid beschadigen en de radiostraling niet.<br><b>Waardoor komt dat?</b>',
  o1: ['Elk UV-foton heeft veel meer energie', 'De UV-lamp zendt meer fotonen uit', 'Radiostraling gaat door de huid heen zonder iets te doen, omdat het geen elektromagnetische straling is'], a1: 0,
  fb1: [null, 'De radiozender zendt juist veel meer fotonen uit.', 'Radiogolven zijn wél elektromagnetische straling.'],
  o2: ['<i>E</i> = <i>hf</i>: UV heeft een veel hogere frequentie, zodat één foton een molecuul kan beschadigen', 'UV komt van dichtbij: het vermogen per m² bepaalt de schade, en dat is bij een radiozender op afstand klein', '<i>E</i> = <i>hf</i>: UV heeft een veel grotere golflengte, zodat elk foton meer moleculen tegelijk kan raken', 'Radiostraling wordt door de lucht tegengehouden'], a2: 0,
  fb2: [null, 'Het gaat om de energie per foton, niet om het totale vermogen.', 'UV heeft juist een kleinere golflengte.', 'Radiostraling komt gewoon bij ons aan.'],
  uitleg: 'UV heeft een veel hogere frequentie dan radiogolven (§11.1). De energie per foton is <i>E</i> = <i>hf</i> (§11.3): één UV-foton kan een binding in een molecuul breken, één radiofoton niet, hoeveel het er ook zijn.' });

add([2, 3], { id: 'k-gloeidraad-foton', titel: 'Foton bij de top van een gloeidraad', gen(H) {
    const T = H.n(2200, 3200, 3), l = KW / T.v, E = HP * C / l, sig = 3;
    return { tekst: `De gloeidraad van een lamp heeft een temperatuur van ${H.f(T.v, 3)} K. ${ZK('<i>k</i><sub>W</sub>', '<i>h</i>', '<i>c</i>', '<i>e</i>')}<br>Bereken de energie in eV van een foton met de golflengte waarbij de lamp de meeste straling uitzendt.`, antw: E, dim: 'E', sig, eenheid: 'eV',
      uitleg: H.uitw([`<i>T</i> = ${H.f(T.v, 3)} K`], '<i>E</i><sub>foton</sub> in eV', [`λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i> = 2,898·10⁻³ / ${H.f(T.v, 3)} = ${H.f(l, 4)} m`, `<i>E</i> = <i>hc</i>/λ = 6,626·10⁻³⁴ × 2,998·10⁸ / ${H.f(l, 4)} = ${H.f(E, 4)} J`, `<i>E</i> = ${H.f(E, 4)} / 1,602·10⁻¹⁹ = ${H.f(E / EL, 4)} eV`]) }; } });

add([2, 3], { id: 'k-straler-fotonen', titel: 'Aantal fotonen van een warmtebron', gen(H) {
    const T = H.n(600, 1500, 3), P = H.n(0.50, 3.0, 2), l = KW / T.v, Ef = HP * C / l, N = P.v * 1e3 / Ef, sig = 2;
    return { tekst: `Een kachelelement van ${H.f(T.v, 3)} K straalt een vermogen van ${P.t} kW uit. Neem aan dat alle fotonen de golflengte hebben waarbij de planckkromme zijn top heeft. ${ZK('<i>k</i><sub>W</sub>', '<i>h</i>', '<i>c</i>')}<br>Bereken hoeveel fotonen het element per seconde uitzendt.`, antw: N, dim: '-', sig,
      uitleg: H.uitw([`<i>T</i> = ${H.f(T.v, 3)} K`, `<i>P</i> = ${P.t} kW = ${H.f(P.v * 1e3, 2)} W`], 'aantal fotonen per seconde', [`λ<sub>max</sub> = 2,898·10⁻³ / ${H.f(T.v, 3)} = ${H.f(l, 3)} m`, `<i>E</i><sub>foton</sub> = <i>hc</i>/λ = ${H.f(Ef, 3)} J`, `<i>n</i> = <i>P</i>/<i>E</i><sub>foton</sub> = ${H.f(P.v * 1e3, 2)} / ${H.f(Ef, 3)} = ${H.f(N, 3)} per seconde`]) }; } });

add([2, 3], { id: 'k-natriumgas', type: 'twee', v: 'Wit licht van een gloeilamp gaat door een buis met koel natriumgas. Daarna valt het licht op een spectroscoop.<br><b>Wat zie je?</b>',
  o1: ['Een continu spectrum met donkere lijnen bij 589 nm', 'Alleen twee gele lijnen', 'Een continu spectrum zonder lijnen', 'Een continu spectrum met heldere gele lijnen erbij'], a1: 0,
  fb1: [null, 'Dat is een emissiespectrum van heet natriumgas.', 'Het gas doet wel iets met het licht.', 'Koel gas absorbeert; het zendt niet extra uit in jouw richting.'],
  o2: ['De gloeidraad geeft een continu spectrum; natriumatomen absorberen alleen fotonen met de energie van een overgang', 'De gloeidraad geeft een continu spectrum; natriumgas laat daarvan alleen het gele licht door en absorbeert alle andere kleuren', 'Koel gas zendt zelf licht uit', 'De gloeidraad geeft een lijnenspectrum; het natriumgas voegt daar zijn eigen gele lijnen aan toe, omdat het licht uitzendt'], a2: 0,
  fb2: [null, 'Het gas laat alle andere kleuren gewoon door.', 'Koel gas absorbeert; heet gas zendt uit.', 'Een gloeiende vaste stof geeft een continu spectrum.'],
  uitleg: 'Een gloeidraad is een (bijna) zwarte straler met een continu spectrum (§11.2). Natriumatomen absorberen alleen fotonen van 589 nm; die worden in alle richtingen opnieuw uitgezonden, dus in de bundel ontbreken ze: een absorptiespectrum (§11.3).' });

/* ═══════════ §11.4 erbij: model van Bohr ═══════════ */
const DEEL = [[1, 'ultraviolette straling'], [2, 'zichtbaar licht'], [3, 'infrarode straling'], [4, 'infrarode straling']];
add([1, 4], { id: 'k-overgang-gebied', titel: 'In welk deel van het spectrum ligt de lijn?', gen(H) {
    const [n, s0] = H.kies(DEEL), m = H.int(n + 1, n === 2 ? 5 : 7), dE = HN[m - 1] - HN[n - 1], l = HP * C / (dE * EL);
    const s = D.soortVan ? D.soortVan(l) : s0;
    return { mc: true, v: `In een waterstofatoom valt het elektron terug van n = ${m} naar n = ${n}. ${W21} ${ZK('<i>h</i>', '<i>c</i>', '<i>e</i>')}<br><b>In welk deel van het spectrum ligt de lijn die daarbij ontstaat?</b>`, o: D.soortOpties(s),
      uitleg: `Δ<i>E</i> = ${ev(HN[m - 1])} − (${ev(HN[n - 1])}) = ${ev(dE)} eV (§11.4) = ${H.f(dE * EL, 3)} J. λ = <i>hc</i>/Δ<i>E</i> = ${H.f(l * 1e9, 3)} nm: dat is <b>${s}</b> (BiNaS 19B, §11.1).` }; } });

add([1, 4], { id: 'k-geen-rontgen', type: 'twee', v: 'Een gasontladingsbuis met waterstof zendt zichtbaar licht, ultraviolet en infrarood uit.<br><b>Kan zo\'n buis ook röntgenstraling uitzenden door overgangen in de waterstofatomen?</b>',
  o1: ['Nee', 'Ja, als je de spanning maar hoog genoeg maakt'], a1: 0, fb1: [null, 'Ook bij een hoge spanning blijven de energieniveaus van waterstof dezelfde.'],
  o2: ['De grootste sprong in waterstof is 13,6 eV (91 nm, ultraviolet), en röntgenfotonen hebben duizenden eV', 'Röntgenstraling ontstaat alleen in de kern van een atoom; bij waterstof is dat één proton, en dat kan niet vervallen', 'Waterstof heeft maar één elektron en dus maar één energieniveau; er zijn dus geen overgangen met genoeg energie', 'Röntgenstraling is geen elektromagnetische straling'], a2: 0,
  fb2: [null, 'Röntgenstraling ontstaat bij het afremmen van snelle elektronen of in diepe schillen van zware atomen.', 'Waterstof heeft veel energieniveaus.', 'Röntgenstraling is wél elektromagnetisch.'],
  uitleg: 'Het grootste energieverschil in waterstof is de ionisatie-energie, 13,6 eV (§11.4). λ = <i>hc</i>/<i>E</i> ≈ 91 nm: ultraviolet. Röntgenstraling (§11.1) heeft een golflengte van rond 1 nm en fotonen van ongeveer 1 keV of meer.' });

add([2, 4], { id: 'k-straler-lijn', titel: 'Zwarte straler met de top bij een waterstoflijn', gen(H) {
    const n = H.kies([2, 2, 3]), m = H.int(n + 1, n + 3), dE = HN[m - 1] - HN[n - 1], l = HP * C / (dE * EL), T = KW / l, sig = 3;
    return { tekst: `In waterstof ontstaat een spectraallijn bij de overgang van n = ${m} naar n = ${n}. ${W21} ${ZK('<i>h</i>', '<i>c</i>', '<i>e</i>', '<i>k</i><sub>W</sub>')}<br>Bereken de temperatuur van een zwarte straler waarvan de planckkromme zijn top bij de golflengte van deze lijn heeft.`, antw: T, dim: 'temp', sig, eenheid: 'K',
      uitleg: H.uitw([`<i>E</i><sub>${m}</sub> = ${ev(HN[m - 1])} eV, <i>E</i><sub>${n}</sub> = ${ev(HN[n - 1])} eV`], '<i>T</i>', [`Δ<i>E</i> = ${ev(dE)} eV = ${H.f(dE * EL, 4)} J`, `λ = <i>hc</i>/Δ<i>E</i> = ${H.f(l, 4)} m`, `<i>T</i> = <i>k</i><sub>W</sub>/λ = 2,898·10⁻³ / ${H.f(l, 4)} = ${H.f(T, 4)} K`]) }; } });

add([2, 4], { id: 'k-gloei-gas', type: 'twee', v: 'Een gloeilamp geeft een continu spectrum, een gasontladingslamp een lijnenspectrum.<br><b>Waardoor komt dat verschil?</b>',
  o1: ['In de gloeidraad zitten de atomen dicht op elkaar, in het gas zijn ze vrij', 'De gloeidraad is veel heter dan het gas en zendt daardoor alle kleuren uit', 'In het gas zitten geen elektronen, in de vaste gloeidraad zitten er heel veel', 'De gloeilamp heeft een glazen bol'], a1: 0,
  fb1: [null, 'Een gasontladingslamp kan ook heet zijn; het gaat om iets anders.', 'In het gas worden elektronen juist aangeslagen.', 'Ook een gasontladingslamp heeft glas.'],
  o2: ['Vrije atomen hebben vaste energieniveaus; in een vaste stof beïnvloeden de atomen elkaar en zijn alle energieën mogelijk', 'Elk heet voorwerp zendt een lijnenspectrum uit; in een vaste stof zijn de lijnen alleen veel feller en lijken ze samen te vallen', 'Glas filtert de lijnen weg', 'In een gas kunnen de elektronen alle energieën hebben; in een vaste stof zitten ze vast en zijn alleen vaste energieën mogelijk'], a2: 0,
  fb2: [null, 'Een heet vast voorwerp geeft juist een continu spectrum.', 'Glas laat zichtbaar licht door.', 'Juist in vrije atomen zijn de energieën vastgelegd.'],
  uitleg: 'Een gloeiende vaste stof is een (bijna) zwarte straler: een continue planckkromme (§11.2). In een gas zijn de atomen vrij; volgens het model van Bohr (§11.4) passen daar alleen overgangen tussen vaste niveaus bij: losse lijnen.' });

add([3, 4], { id: 'k-halfa-fotonen', titel: 'Fotonen in de Hα-lijn', gen(H) {
    const P = H.n(0.10, 5.0, 2), m = H.kies([3, 3, 4]), dE = HN[m - 1] - HN[1], N = P.v * 1e-3 / (dE * EL), sig = 2;
    const naam = m === 3 ? 'Hα' : 'Hβ';
    return { tekst: `Een waterstoflamp zendt een vermogen van ${P.t} mW uit in de ${naam}-lijn: de overgang van n = ${m} naar n = 2. ${W21} ${ZK('<i>e</i>')}<br>Bereken hoeveel fotonen de lamp per seconde in deze lijn uitzendt.`, antw: N, dim: '-', sig,
      uitleg: H.uitw([`<i>P</i> = ${P.t} mW = ${H.f(P.v * 1e-3, 2)} W`, `<i>E</i><sub>${m}</sub> = ${ev(HN[m - 1])} eV, <i>E</i><sub>2</sub> = ${ev(HN[1])} eV`], 'aantal fotonen per seconde', [`<i>E</i><sub>foton</sub> = Δ<i>E</i> = ${ev(dE)} eV = ${H.f(dE * EL, 4)} J`, `<i>n</i> = <i>P</i>/<i>E</i><sub>foton</sub> = ${H.f(P.v * 1e-3, 2)} / ${H.f(dE * EL, 4)} = ${H.f(N, 3)} per seconde`]) }; } });

add([3, 4], { id: 'k-fraunhofer', type: 'twee', v: 'In het spectrum van de zon zitten donkere lijnen (fraunhoferlijnen).<br><b>Hoe ontstaan die?</b>',
  o1: ['Atomen in de koelere buitenlaag van de zon absorberen bepaalde golflengtes', 'Die golflengtes worden bij de kernfusie in de kern van de zon niet gemaakt', 'De dampkring van de aarde absorbeert ze allemaal', 'Het zijn donkere plekken op het oppervlak van de zon waar het kouder is'], a1: 0,
  fb1: [null, 'De kern maakt een continu spectrum.', 'Een paar lijnen komen van de dampkring, maar de meeste van de zon zelf.', 'Het gaat om golflengtes, niet om plekken op de zon.'],
  o2: ['Een foton wordt alleen geabsorbeerd als zijn energie precies past bij het verschil tussen twee energieniveaus', 'Een foton wordt altijd geabsorbeerd als het genoeg energie heeft om een elektron een niveau hoger te krijgen', 'Geabsorbeerde fotonen verdwijnen voor altijd', 'De lijnen ontstaan door de wet van Wien: bij de temperatuur van de zon horen bepaalde golflengtes niet'], a2: 0,
  fb2: [null, 'Alleen fotonen die precies passen.', 'Ze worden weer uitgezonden, maar in alle richtingen.', 'Wien gaat over de top van het continue spectrum.'],
  uitleg: 'Model van Bohr (§11.4): een atoom absorbeert alleen fotonen met <i>E</i> = <i>E</i><sub>m</sub> − <i>E</i><sub>n</sub>. Het weer uitgezonden licht gaat alle kanten op, dus in onze richting ontbreekt die golflengte: een absorptiespectrum (§11.3).' });

window.COMBI.v5h11 = L;
})();
