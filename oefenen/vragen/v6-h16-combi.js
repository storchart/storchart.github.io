/* Individueel oefenen – Combineren VWO 6 · H16 Quantummechanische modellen, sinds 17 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §16.1 + §16.2', '§16.1 t/m §16.3' en '§16.1 t/m §16.4' van; de engine verdeelt de paragrafen evenredig.
   Niveau zoals Rekenen – gevorderd. Zoals in H16: E_n = n²h²/(8mL²) en E_n = −13,6/n² eV staan in de vraag; BiNaS 7A/7B
   zoekt de leerling zelf op. Gebruikt window.V6H16 (constanten).
   Geen opgaven uit v6-h16-toets.js hergebruikt (put-foton, α-deeltje, inktwisser, röntgen koper, tunnelkans, He⁺, grafiet, zonnecel).
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const V = window.V6H16, HP = V.HP, C = V.C, EL = V.EL, ME = V.ME;
const FORM = 'Voor een deeltje in een oneindig diepe energieput geldt <i>E</i><sub>n</sub> = <i>n</i>²<i>h</i>²/(8<i>mL</i>²).';
const HFORM = 'Voor de energieniveaus van het waterstofatoom geldt <i>E</i><sub>n</sub> = −13,6/<i>n</i>² eV.';
const B7 = 'Zoek de constanten op in BiNaS tabel 7A en 7B.';
const kom = x => String(x).replace('.', ',');
const EH = n => 13.6 / (n * n);
const GAP = { 'silicium (Si)': 1.10, 'germanium (Ge)': 0.72, 'cadmiumtelluride (CdTe)': 1.58, 'zinkselenide (ZnSe)': 2.70, 'cadmiumsulfide (CdS)': 2.42, 'zinksulfide (ZnS)': 3.60 };
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §16.1 + §16.2 ═══════════ */
add([1, 2], { id: 'k-put-ionisatie', titel: 'Put met de energie van een waterstofniveau', gen(H) {
    const n = H.int(1, 3), E = EH(n) * EL, Lp = HP / Math.sqrt(8 * ME * E);
    return { tekst: `${FORM} ${HFORM} ${B7}<br>Een elektron zit in de grondtoestand van een oneindig diepe energieput. Zijn energie is even groot als de ionisatie-energie van een waterstofatoom met het elektron in de toestand <i>n</i> = ${n}.<br>Bereken de lengte van de put.`, antw: Lp, dim: 'L', sig: 2, eenheid: 'nm',
      valk: (n > 1 ? [[HP / Math.sqrt(8 * ME * 13.6 * EL), `De ionisatie-energie vanuit <i>n</i> = ${n} is 13,6/${n}² eV, niet 13,6 eV.`]] : []).concat([[Lp * Lp, 'Neem nog de wortel.']]),
      uitleg: H.uitw([`<i>n</i> = ${n} → <i>E</i><sub>ion</sub> = 13,6/${n}² = ${H.f(EH(n), 3)} eV = ${H.f(E, 3)} J`, '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg'], '<i>L</i>', [`<i>E</i><sub>1</sub> = <i>h</i>²/(8<i>mL</i>²) → <i>L</i> = <i>h</i>/√(8<i>mE</i>)`, `<i>L</i> = 6,626·10⁻³⁴ / √(8 × 9,109·10⁻³¹ × ${H.f(E, 3)}) = ${H.f(Lp, 3)} m`]) }; } });

add([1, 2], { id: 'k-H-foton-put', titel: 'Waterstoffoton geabsorbeerd in een put', gen(H) {
    const nf = H.int(1, 2), ni = H.int(nf + 1, 5), dE = (EH(nf) - EH(ni)) * EL, E1 = dE / 3, Lp = HP / Math.sqrt(8 * ME * E1);
    return { tekst: `${FORM} ${HFORM} ${B7}<br>Een waterstofatoom valt terug van <i>n</i> = ${ni} naar <i>n</i> = ${nf}. Het uitgezonden foton wordt geabsorbeerd door een elektron in de grondtoestand van een oneindig diepe energieput. Het elektron komt daardoor precies in de eerste aangeslagen toestand.<br>Bereken de lengte van de put.`, antw: Lp, dim: 'L', sig: 2, eenheid: 'nm',
      valk: [[HP / Math.sqrt(8 * ME * dE), 'Het foton overbrugt <i>E</i><sub>2</sub> − <i>E</i><sub>1</sub> = 3<i>E</i><sub>1</sub>, niet <i>E</i><sub>1</sub>.'], [HP / Math.sqrt(8 * ME * dE / 4), 'Het foton levert het verschil <i>E</i><sub>2</sub> − <i>E</i><sub>1</sub> = 3<i>E</i><sub>1</sub>, niet <i>E</i><sub>2</sub> = 4<i>E</i><sub>1</sub>.']],
      uitleg: H.uitw([`waterstof: <i>n</i> = ${ni} → <i>n</i> = ${nf}`, 'put: <i>n</i> = 1 → <i>n</i> = 2'], '<i>L</i>', [`<i>E</i><sub>f</sub> = 13,6/${nf}² − 13,6/${ni}² = ${H.f(dE / EL, 3)} eV = ${H.f(dE, 3)} J`, `In de put: <i>E</i><sub>2</sub> − <i>E</i><sub>1</sub> = 4<i>E</i><sub>1</sub> − <i>E</i><sub>1</sub> = 3<i>E</i><sub>1</sub> → <i>E</i><sub>1</sub> = ${H.f(E1, 3)} J`, `<i>L</i> = <i>h</i>/√(8<i>mE</i><sub>1</sub>) = ${H.f(Lp, 3)} m`]) }; } });

add([1, 2], { id: 'k-niveau-afstand', type: 'twee', v: 'Vergelijk de energieniveaus van een deeltje in een oneindig diepe energieput met die van het waterstofatoom.<br><b>Hoe verandert de afstand tussen twee opeenvolgende niveaus als <i>n</i> groter wordt?</b>',
  o1: ['In de put wordt die groter, bij waterstof kleiner', 'Bij beide wordt die groter', 'Bij beide wordt die kleiner', 'In de put wordt die kleiner, bij waterstof groter'], a1: 0,
  o2: ['In de put is <i>E</i> evenredig met <i>n</i>², bij waterstof is <i>E</i> = −13,6/<i>n</i>² eV en dat nadert 0', 'In de put is <i>E</i> evenredig met 1/<i>n</i>², bij waterstof met <i>n</i>²; alleen bij de put nadert <i>E</i> 0', 'In beide modellen is <i>E</i> evenredig met <i>n</i>, dus de afstand blijft bij beide gelijk'], a2: 0,
  fb1: [null, 'Bij waterstof kruipen de niveaus naar 0 eV toe.', 'In de put geldt <i>E</i> ∼ <i>n</i>²: de niveaus lopen steeds verder uiteen.', 'Je hebt de modellen omgedraaid.'],
  uitleg: 'Put: <i>E</i><sub>n</sub> ∼ <i>n</i>², dus <i>E</i><sub>n+1</sub> − <i>E</i><sub>n</sub> = (2<i>n</i> + 1)<i>E</i><sub>1</sub> wordt groter. Waterstof: <i>E</i><sub>n</sub> = −13,6/<i>n</i>² eV, de niveaus liggen steeds dichter bij 0 eV en bij elkaar.' });

/* ═══════════ … + §16.3 ═══════════ */
add([1, 3], { id: 'k-psi-orbitaal', type: 'twee', v: 'Bij een deeltje in een oneindig diepe energieput teken je Ψ². Bij een atoom teken je een elektronenwolk (orbitaal).<br><b>Wat geven die twee allebei weer?</b>',
  o1: ['De kans om het elektron op een bepaalde plek aan te treffen', 'De vaste baan waarlangs het elektron door het atoom beweegt', 'De energie die het elektron op een bepaalde plek heeft', 'De lading van de kern'], a1: 0,
  o2: ['Ψ² is in beide modellen de waarschijnlijkheidsverdeling: het elektron heeft geen vaste baan', 'Het elektron draait in beide modellen in een vaste cirkelbaan, zoals Bohr had bedacht', 'Ψ is in beide modellen de energie van het elektron, en Ψ² de kans op die energie'], a2: 0,
  fb1: [null, 'Een vaste baan is het model van Bohr; de quantummechanica kent geen banen.', 'De energie hoort bij de hele toestand, niet bij een plek.', 'Het gaat over het elektron, niet over de kern.'],
  uitleg: 'In beide gevallen is Ψ² de waarschijnlijkheidsverdeling. De elektronenwolk is een driedimensionaal beeld van Ψ²: waar de wolk dicht is, is de kans groot om het elektron aan te treffen.' });

add([1, 3], { id: 'k-pauli-put', titel: 'Totale energie van elektronen in een put', gen(H) {
    const N = H.kies([4, 6, 8, 10]), Ln = H.n(0.50, 2.0, 2), E1 = HP * HP / (8 * ME * (Ln.v * 1e-9) ** 2), h = N / 2;
    let s = 0; for (let n = 1; n <= h; n++) s += n * n;
    let s1 = 0; for (let n = 1; n <= N; n++) s1 += n * n;
    const Et = 2 * s * E1;
    return { tekst: `${FORM} ${B7}<br>In een oneindig diepe energieput met een lengte van ${Ln.t} nm zitten ${N} elektronen. Het systeem is in de toestand met de laagste totale energie. Houd rekening met het uitsluitingsprincipe van Pauli; de elektronen beïnvloeden elkaar verder niet.<br>Bereken de totale energie van de elektronen in eV.`, antw: Et, dim: 'E', sig: 2, eenheid: 'eV',
      valk: [[N * E1, 'Volgens Pauli kunnen niet alle elektronen in <i>n</i> = 1: per niveau passen er 2 (spin omhoog en omlaag).'], [s1 * E1, 'Per niveau passen 2 elektronen, met tegengestelde spin.']],
      uitleg: H.uitw([`<i>L</i> = ${Ln.t} nm, ${N} elektronen`, 'Pauli: per niveau 2 elektronen (spin omhoog en omlaag)'], '<i>E</i><sub>tot</sub>', [`<i>E</i><sub>1</sub> = <i>h</i>²/(8<i>mL</i>²) = ${H.f(E1, 3)} J = ${H.f(E1 / EL, 3)} eV`, `De niveaus <i>n</i> = 1 t/m ${h} zijn elk met 2 elektronen gevuld`, `<i>E</i><sub>tot</sub> = 2 × (${Array.from({ length: h }, (_, i) => (i + 1) + '²').join(' + ')}) × <i>E</i><sub>1</sub> = ${2 * s} × ${H.f(E1 / EL, 3)} = ${H.f(Et / EL, 3)} eV`]) }; } });

/* ═══════════ … + §16.4 ═══════════ */
add([1, 4], { id: 'k-put-bandgap', titel: 'Put met een overgang zo groot als de bandgap', gen(H) {
    const m = H.kies(Object.keys(GAP)), Eg = GAP[m], E1 = Eg * EL / 3, Lp = HP / Math.sqrt(8 * ME * E1);
    return { tekst: `${FORM} ${B7}<br>Een elektron in een oneindig diepe energieput valt terug van de eerste aangeslagen toestand naar de grondtoestand. Het uitgezonden foton heeft precies genoeg energie om in ${m} een elektron van de valentieband naar de geleidingsband te brengen. De bandgap van ${m} is ${kom(Eg.toFixed(2))} eV.<br>Bereken de lengte van de put.`, antw: Lp, dim: 'L', sig: 2, eenheid: 'nm',
      valk: [[HP / Math.sqrt(8 * ME * Eg * EL), 'Het foton heeft de energie <i>E</i><sub>2</sub> − <i>E</i><sub>1</sub> = 3<i>E</i><sub>1</sub>.'], [HP / Math.sqrt(8 * ME * Eg * EL / 4), '<i>E</i><sub>2</sub> − <i>E</i><sub>1</sub> = 4<i>E</i><sub>1</sub> − <i>E</i><sub>1</sub> = 3<i>E</i><sub>1</sub>.']],
      uitleg: H.uitw([`<i>E</i><sub>gap</sub> = ${kom(Eg.toFixed(2))} eV = ${H.f(Eg * EL, 3)} J`, 'put: <i>n</i> = 2 → <i>n</i> = 1'], '<i>L</i>', ['<i>E</i><sub>f</sub> = <i>E</i><sub>2</sub> − <i>E</i><sub>1</sub> = 3<i>E</i><sub>1</sub> = <i>E</i><sub>gap</sub>', `<i>E</i><sub>1</sub> = ${H.f(E1, 3)} J`, `<i>L</i> = <i>h</i>/√(8<i>mE</i><sub>1</sub>) = ${H.f(Lp, 3)} m`]) }; } });

add([1, 4], { id: 'k-quantumdot', type: 'twee', v: 'In een heel klein kristalletje van een halfgeleider (een quantumdot) zit een elektron opgesloten, net als in een energieput. Het kristalletje wordt nog kleiner gemaakt.<br><b>Hoe verandert de kleur van het licht dat het uitzendt?</b>',
  o1: ['Meer naar blauw (kleinere golflengte)', 'Meer naar rood (grotere golflengte)', 'De kleur verandert niet'], a1: 0,
  o2: ['Een kleinere put geeft grotere energieverschillen (<i>E</i> ∼ 1/<i>L</i>²), dus fotonen met meer energie', 'Een kleinere put geeft kleinere energieverschillen (<i>E</i> ∼ <i>L</i>²), dus fotonen met minder energie', 'De energie van de fotonen hangt alleen af van de bandgap van het materiaal, niet van de grootte'], a2: 0,
  fb1: [null, 'Kijk waar <i>L</i> in de formule voor <i>E</i><sub>n</sub> staat.', 'De grootte van de put bepaalt mee hoe groot de energieverschillen zijn.'],
  uitleg: 'In een kleinere put zijn alle energieën groter (<i>E</i> ∼ 1/<i>L</i>²), dus ook de energieverschillen. Fotonen met meer energie hebben een kleinere golflengte: het licht verschuift naar blauw.' });

/* ═══════════ §16.2 + §16.3 ═══════════ */
add([2, 3], { id: 'k-H-orbitaal-lijn', titel: 'Spectraallijn bij een overgang tussen orbitalen', gen(H) {
    const nf = H.int(1, 2), ni = H.int(nf + 1, 6), dE = (EH(nf) - EH(ni)) * EL, lam = HP * C / dE;
    return { tekst: `${HFORM} ${B7}<br>In een waterstofatoom valt het elektron terug van een ${ni}p-orbitaal naar de ${nf}s-orbitaal.<br>Bereken de golflengte van het uitgezonden foton.`, antw: lam, dim: 'L', sig: 3, eenheid: 'nm',
      valk: [[HP * C / (EH(ni) * EL), 'Het foton heeft de energie van het verschil tussen de twee niveaus.'], [HP * C / (dE / EL), 'Reken de energie eerst om naar joule.']],
      uitleg: H.uitw([`${ni}p → hoofdquantumgetal <i>n</i> = ${ni}`, `${nf}s → <i>n</i> = ${nf}`], 'λ', [`Bij waterstof hangt de energie alleen af van <i>n</i>`, `Δ<i>E</i> = 13,6/${nf}² − 13,6/${ni}² = ${H.f(dE / EL, 4)} eV = ${H.f(dE, 4)} J`, `λ = <i>hc</i>/Δ<i>E</i> = ${H.f(lam, 4)} m`]) }; } });

add([2, 3], { id: 'k-H-toestanden', titel: 'Aantal toestanden bij een energie van waterstof', gen(H) {
    const n = H.int(2, 5), E = EH(n);
    return { tekst: `${HFORM}<br>Een elektron in een waterstofatoom heeft een energie van −${H.f(E, 3)} eV.<br>Hoeveel verschillende toestanden (combinaties van quantumgetallen, inclusief de spin) heeft het elektron bij deze energie?`, antw: 2 * n * n, dim: '-', sig: 2,
      valk: [[n * n, 'Vergeet de spin niet: elke orbitaal kan 2 elektronen bevatten.'], [2 * n, 'Tel per waarde van <i>l</i> alle orbitalen: s = 1, p = 3, d = 5, f = 7.']],
      uitleg: H.uitw([`<i>E</i> = −${H.f(E, 3)} eV`], 'aantal toestanden', [`−13,6/<i>n</i>² = −${H.f(E, 3)} → <i>n</i> = ${n}`, `<i>l</i> = 0 t/m ${n - 1}: ${['1 (s)', '3 (p)', '5 (d)', '7 (f)', '9 (g)'].slice(0, n).join(' + ')} = ${n * n} orbitalen`, `Met 2 spinrichtingen: 2 × ${n * n} = ${2 * n * n} toestanden`]) }; } });

add([2, 3], { id: 'k-2s-2p', type: 'twee', v: 'Een elektron in een waterstofatoom zit in de 2s-orbitaal of in een 2p-orbitaal.<br><b>Wat is de energie van het elektron in een 2p-orbitaal?</b>',
  o1: ['−3,40 eV, net als in de 2s-orbitaal', 'Iets meer dan −3,40 eV, want p ligt hoger dan s', '−13,6 eV', '−1,51 eV'], a1: 0,
  o2: ['Bij waterstof hangt de energie alleen af van het hoofdquantumgetal <i>n</i>: −13,6/2² = −3,40 eV', 'Het nevenquantumgetal <i>l</i> = 1 bepaalt de energie van een p-orbitaal: −13,6/1² = −13,6 eV', 'Een p-orbitaal hoort altijd bij het hoofdquantumgetal <i>n</i> = 3: −13,6/3² = −1,51 eV'], a2: 0,
  fb1: [null, 'Bij waterstof (één elektron) maakt <i>l</i> voor de energie niet uit.', 'Dat is de grondtoestand <i>n</i> = 1.', 'Dat is <i>n</i> = 3.'],
  uitleg: 'Bij waterstof is <i>E</i><sub>n</sub> = −13,6/<i>n</i>² eV. De 2s- en 2p-orbitalen hebben allebei <i>n</i> = 2, dus <i>E</i> = −3,40 eV. Het nevenquantumgetal bepaalt de vorm van de orbitaal.' });

/* ═══════════ §16.2 + §16.4 ═══════════ */
add([2, 4], { id: 'k-H-lijn-halfgeleider', titel: 'Waterstoflicht op een halfgeleider', gen(H) {
    const ni = H.int(3, 6), m = H.kies(Object.keys(GAP)), Eg = GAP[m], Ef = EH(2) - EH(ni), w = Ef - Eg;
    if (w < 0.1) return this.gen(H);
    return { tekst: `${HFORM}<br>Licht van waterstof, uitgezonden bij de overgang van <i>n</i> = ${ni} naar <i>n</i> = 2, valt op ${m}. De bandgap van ${m} is ${kom(Eg.toFixed(2))} eV. Een foton brengt een elektron van de bovenkant van de valentieband naar de geleidingsband; de energie die het foton meer heeft dan de bandgap, wordt omgezet in warmte.<br>Bereken hoeveel energie per foton in warmte wordt omgezet, in eV.`, antw: w * EL, dim: 'E', sig: 2, eenheid: 'eV',
      valk: (EH(ni) - Eg > 0.05 ? [[(EH(ni) - Eg) * EL, `Het foton heeft de energie 13,6/2² − 13,6/${ni}², niet 13,6/${ni}².`]] : []).concat([[Ef * EL, 'Trek de bandgap er nog van af.']]),
      uitleg: H.uitw([`waterstof: <i>n</i> = ${ni} → <i>n</i> = 2`, `<i>E</i><sub>gap</sub> = ${kom(Eg.toFixed(2))} eV`], '<i>E</i><sub>warmte</sub>', [`<i>E</i><sub>f</sub> = 13,6/2² − 13,6/${ni}² = ${H.f(Ef, 3)} eV`, `<i>E</i><sub>warmte</sub> = ${H.f(Ef, 3)} − ${kom(Eg.toFixed(2))} = ${H.f(w, 3)} eV`]) }; } });

add([2, 4], { id: 'k-tunnel-isolator', type: 'twee', v: 'Tussen twee metalen draden zit een heel dun laagje oxide. Dat oxide is een isolator. Toch loopt er een kleine stroom als je een spanning aanlegt.<br><b>Hoe komen de elektronen door het oxide?</b>',
  o1: ['Ze tunnelen door het laagje', 'Ze worden naar de geleidingsband van het oxide getild', 'Het oxide wordt bij een kleine spanning een geleider'], a1: 0,
  o2: ['De bandgap van het oxide vormt een eindige barrière; bij een dun laagje is de tunnelkans niet nul', 'De elektronen krijgen van de spanning genoeg energie om over de bandgap van het oxide heen te springen', 'In een dunne isolator is de geleidingsband half gevuld, zodat elektronen er gewoon door kunnen stromen'], a2: 0,
  fb1: [null, 'Bij een kleine spanning hebben de elektronen veel te weinig energie om over de bandgap heen te komen.', 'Een isolator blijft een isolator: de stroom is juist heel klein.'],
  uitleg: 'Voor de elektronen in het metaal is de isolator een energiebarrière: ze hebben te weinig energie om de geleidingsband van het oxide te bereiken. Omdat de barrière eindig hoog en heel dun is, kunnen ze er met een kleine kans doorheen tunnelen.' });

/* ═══════════ §16.3 + §16.4 ═══════════ */
add([3, 4], { id: 'k-gallium-dotering', type: 'twee', v: 'Silicium (1s²2s²2p⁶3s²3p²) wordt gedoteerd met een klein beetje gallium (1s²2s²2p⁶3s²3p⁶4s²3d¹⁰4p¹).<br><b>Wat voor halfgeleider ontstaat er?</b>',
  o1: ['Een p-type halfgeleider', 'Een n-type halfgeleider', 'Een isolator'], a1: 0,
  o2: ['Gallium heeft 3 elektronen in de buitenste schil, silicium 4: bij elk galliumatoom ontstaat een gat', 'Gallium heeft 5 elektronen in de buitenste schil, silicium 4: elk galliumatoom geeft een vrij elektron', 'Gallium heeft een volle buitenste schil: de atomen nemen geen elektronen op en staan er ook geen af'], a2: 0,
  fb1: [null, 'Tel de elektronen in de buitenste schil (4s en 4p) van gallium.', 'Doteren maakt een halfgeleider juist beter geleidend.'],
  uitleg: 'Gallium heeft in de buitenste schil 4s²4p¹: 3 elektronen. Silicium heeft er 4 (3s²3p²). Op de plek van een galliumatoom ontbreekt een elektron voor de binding: er ontstaat een gat. Gaten zijn positieve ladingsdragers: p-type.' });

add([3, 4], { id: 'k-natrium-band', type: 'twee', v: 'Natrium heeft de elektronenconfiguratie 1s²2s²2p⁶3s¹. In een natriumkristal vormen de 3s-niveaus van alle atomen samen een energieband.<br><b>Is natrium een geleider of een isolator?</b>',
  o1: ['Een geleider', 'Een isolator', 'Een halfgeleider'], a1: 0,
  o2: ['De 3s-band heeft plaats voor 2 elektronen per atoom, maar er is er maar 1: de band is half gevuld', 'De 3s-band heeft plaats voor 1 elektron per atoom, en dat is er ook: de band is helemaal gevuld', 'Tussen de 3s-band en de 3p-band zit een grote bandgap, waar de elektronen niet overheen kunnen komen'], a2: 0,
  fb1: [null, 'Kijk hoe vol de 3s-band is.', 'Een halfgeleider heeft een volle valentieband en een kleine bandgap.'],
  uitleg: 'Een s-orbitaal kan 2 elektronen bevatten (Pauli), dus de 3s-band heeft 2<i>N</i> plaatsen bij <i>N</i> atomen. Natrium levert er maar <i>N</i>: de band is half gevuld. De elektronen kunnen dan makkelijk naar een iets hoger niveau in dezelfde band: natrium geleidt.' });

add([3, 4], { id: 'k-band-plaatsen', titel: 'Aantal plaatsen in een energieband', gen(H) {
    const el = H.kies([['natrium', 22.99], ['magnesium', 24.31], ['aluminium', 26.98]]), orb = H.kies([['3s', 2], ['3p', 6]]), m = H.n(1.0, 9.0, 2);
    const N = m.v / el[1] * 6.022e23, ant = orb[1] * N;
    return { tekst: `Een kristal ${el[0]} heeft een massa van ${m.t} g. De molaire massa van ${el[0]} is ${kom(el[1].toFixed(2))} g mol⁻¹ en de constante van Avogadro is 6,022·10²³ mol⁻¹. In het kristal vormen de ${orb[0]}-orbitalen van alle atomen samen de ${orb[0]}-band.<br>Bereken hoeveel elektronen er maximaal in de ${orb[0]}-band passen.`, antw: ant, dim: '-', sig: 2,
      valk: [[N, `Per atoom past er meer dan één elektron in de ${orb[0]}-band: tel de orbitalen en de spin.`], [(orb[1] === 2 ? 6 : 2) * N, orb[1] === 2 ? 'Een s-subschil kan 2 elektronen bevatten, een p-subschil 6.' : 'Een p-subschil heeft 3 orbitalen met elk 2 elektronen: 6 per atoom.'], ].concat(orb[1] === 6 ? [[3 * N, 'Vergeet de spin niet: per orbitaal passen 2 elektronen.']] : []),
      uitleg: H.uitw([`<i>m</i> = ${m.t} g, <i>M</i> = ${kom(el[1].toFixed(2))} g mol⁻¹`], 'aantal plaatsen', [`<i>N</i> = ${m.t} / ${kom(el[1].toFixed(2))} × 6,022·10²³ = ${H.f(N, 3)} atomen`, `Een ${orb[0]}-subschil heeft ${orb[1] / 2} orbita${orb[1] === 2 ? 'al' : 'len'} met elk 2 elektronen: ${orb[1]} per atoom`, `${orb[1]} × ${H.f(N, 3)} = ${H.f(ant, 3)} elektronen`]) }; } });

window.COMBI.v6h16 = L;
})();
