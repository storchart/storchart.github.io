/* Individueel oefenen – Combineren HAVO 5 · H10 Straling en het menselijk lichaam, sinds 17 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §10.1 + §10.2' … '§10.1 t/m §10.5' van; de engine verdeelt de paragrafen evenredig.
   HAVO-niveau (keuze Sjoerd 17 dec 2026: havo lichter dan vwo): hoogstens drie korte stappen, tussenstap genoemd, alleen hele
   aantallen halveringsdiktes/-tijden. BiNaS-waarden zoekt de leerling op zoals in H10 (keuze 9 dec 2026: 7A, 27D-3, 28F);
   halveringsdiktes van schorten en tijden van medische isotopen staan in de vraag. Gebruikt window.H5H10 (DH, DH_E).
   Geen opgaven uit h5-h10-toets.js hergebruikt (tandarts, dosislimiet, koper-67, tracer en afstand, α-straler).
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const W = window.H5H10, HP = 6.626e-34, C = 2.998e8, EV = 1.602e-19;
const B7 = 'Zoek <i>h</i> en <i>c</i> op in BiNaS tabel 7A.';
const kom = x => String(x).replace('.', ',');
const SUP = n => String(n).replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).replace('-', '⁻');
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §10.1 + §10.2 ═══════════ */
add([1, 2], { id: 'k-blad-fotonen', titel: 'Fotonen die een blad opvangt', gen(H) {
    const lam = H.int(430, 680), I = H.kies([100, 200, 300, 500]), A = H.int(10, 60), t = H.kies([1, 10, 60]);
    const E = I * A * 1e-4 * t, Ef = HP * C / (lam * 1e-9), N = E / Ef;
    return { tekst: `Op een blad van ${A} cm² valt licht met een golflengte van ${lam} nm en een intensiteit van ${I} W m⁻². Het blad absorbeert al het licht. ${B7}<br>Bereken hoeveel fotonen het blad in ${t} s absorbeert. Bereken eerst de energie die het blad opvangt en de energie van één foton.`, antw: N, dim: '-', sig: 2,
      valk: [[N * 1e4, 'Reken cm² om naar m²: 1 cm² = 1·10⁻⁴ m².'], [N / t, `Dat is het aantal per seconde; het gaat om ${t} s.`]].filter(v => v[0] !== N),
      uitleg: H.uitw([`<i>A</i> = ${A} cm² = ${H.f(A * 1e-4, 2)} m², intensiteit ${I} W m⁻²`, `λ = ${lam} nm, <i>t</i> = ${t} s`], '<i>N</i>', [`<i>E</i> = <i>I</i>·<i>A</i>·<i>t</i> = ${I} × ${H.f(A * 1e-4, 2)} × ${t} = ${H.f(E, 3)} J`, `<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${H.f(Ef, 3)} J`, `<i>N</i> = ${H.f(E, 3)} / ${H.f(Ef, 3)} = ${H.f(N, 3)}`]) }; } });

add([1, 2], { id: 'k-zender-fotonen', titel: 'Fotonen van een radiozender', gen(H) {
    const P = H.kies([10, 25, 50, 100]), f = H.n(88, 108, 3), N = P * 1e3 / (HP * f.v * 1e6);
    return { tekst: `Een radiozender zendt met een vermogen van ${P} kW uit op een frequentie van ${f.t} MHz. ${B7}<br>Bereken hoeveel fotonen de zender per seconde uitzendt. Bereken eerst de energie van één foton.`, antw: N, dim: '-', sig: 2,
      valk: [[P / (HP * f.v * 1e6), 'Reken kW om naar W.'], [N * 1e6, 'Reken MHz om naar Hz.']],
      uitleg: H.uitw([`<i>P</i> = ${P} kW = ${P * 1000} W`, `<i>f</i> = ${f.t} MHz = ${H.f(f.v * 1e6, 3)} Hz`], '<i>N</i> per seconde', [`<i>E</i><sub>f</sub> = <i>hf</i> = 6,626·10⁻³⁴ × ${H.f(f.v * 1e6, 3)} = ${H.f(HP * f.v * 1e6, 3)} J`, `<i>N</i> = ${P * 1000} / ${H.f(HP * f.v * 1e6, 3)} = ${H.f(N, 3)} per seconde`]) }; } });

add([1, 2], { id: 'k-ioniseren-foton', type: 'twee', v: 'Een felle lamp met zichtbaar licht geeft veel meer stralingsenergie per seconde dan een zwakke röntgenbron.<br><b>Welke straling kan atomen ioniseren?</b>',
  o1: ['Alleen de röntgenstraling', 'Alleen het licht van de felle lamp', 'Allebei'], a1: 0,
  o2: ['Ioniseren hangt af van de energie per foton, <i>E</i> = <i>hf</i>; röntgenfotonen hebben een veel hogere frequentie', 'Ioniseren hangt af van de totale energie per seconde, <i>P</i> = <i>E</i>/<i>t</i>; de lamp heeft een veel groter vermogen', 'Zichtbaar licht bestaat ook uit fotonen, en elk foton dat op een atoom valt, maakt een elektron los'], a2: 0,
  fb1: [null, 'Eén foton moet genoeg energie hebben om een elektron los te maken.', 'Fotonen van zichtbaar licht hebben te weinig energie.'],
  uitleg: 'Eén foton maakt één elektron los, en daarvoor moet dat foton genoeg energie hebben. <i>E</i><sub>f</sub> = <i>hf</i>: röntgenfotonen hebben duizenden keren meer energie dan fotonen van zichtbaar licht. Veel zwakke fotonen samen ioniseren niet.' });

/* ═══════════ … + §10.3 ═══════════ */
add([1, 3], { id: 'k-rontgen-water', titel: 'Röntgenstraling door water', gen(H) {
    const i = H.kies([0, 1]), E = W.DH_E[i] * 1e3, lam = HP * C / (E * 1e3 * EV), dh = W.DH.water[i], n = H.int(1, 3), p = 100 / 2 ** n;
    return { tekst: `Röntgenstraling heeft een golflengte van ${H.f(lam * 1e9, 3)} nm. Een bundel gaat door ${kom(+(n * dh).toFixed(2))} cm water. ${B7}<br>Bereken hoeveel procent van de straling er doorheen komt. Bereken eerst de fotonenergie in keV en zoek dan de halveringsdikte van water op in BiNaS tabel 28F.`, antw: p, dim: 'pct', sig: 2, eenheid: '%',
      valk: [[100 / 2 ** (n * dh / W.DH.water[1 - i]), 'Je hebt de halveringsdikte bij de verkeerde fotonenergie gebruikt.'], [100 - p, 'Dat is het deel dat wordt tegengehouden.']].filter(v => Math.abs(v[0] - p) > 0.01 * p),
      uitleg: H.uitw([`λ = ${H.f(lam * 1e9, 3)} nm`, `<i>d</i> = ${kom(+(n * dh).toFixed(2))} cm water`], 'doorgelaten deel', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${H.f(E * 1e3 * EV, 3)} J = ${E} keV`, `BiNaS 28F: halveringsdikte water bij ${kom(E / 1000)} MeV = ${kom(dh)} cm`, `${kom(+(n * dh).toFixed(2))} / ${kom(dh)} = ${n} halveringsdikte${n > 1 ? 's' : ''} → 100% × (½)${SUP(n)} = ${H.f(p, 3)}%`]) }; } });

add([1, 3], { id: 'k-harde-rontgen', type: 'twee', v: 'Een röntgenbuis wordt zo ingesteld dat de fotonen meer energie hebben (kleinere golflengte).<br><b>Wat gebeurt er met de halveringsdikte van bot voor deze straling?</b>',
  o1: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk'], a1: 0,
  o2: ['Fotonen met meer energie dringen verder door: er is meer materiaal nodig om de helft tegen te houden', 'Fotonen met meer energie worden sneller geabsorbeerd: er is minder materiaal nodig om de helft te stoppen', 'De halveringsdikte hangt alleen af van het materiaal: voor bot is die bij elke fotonenergie even groot'], a2: 0,
  fb1: [null, 'Kijk in BiNaS tabel 28F hoe de halveringsdikte verandert bij hogere energie.', 'De halveringsdikte hangt ook af van de fotonenergie.'],
  uitleg: 'In BiNaS tabel 28F zie je dat de halveringsdikte toeneemt met de fotonenergie (in het gebied van röntgenstraling). Hardere straling dringt verder door en geeft minder contrast tussen bot en weefsel.' });

/* ═══════════ … + §10.4 ═══════════ */
add([1, 4], { id: 'k-tc-vermogen', titel: 'Stralingsvermogen van een Tc-99m-bron', gen(H) {
    const A = H.n(100, 900, 2), E = 140, P = A.v * 1e6 * E * 1e3 * EV;
    return { tekst: `Een bron met technetium-99m heeft een activiteit van ${A.t} MBq. Bij elk verval komt een γ-foton van ${E} keV vrij.<br>Bereken hoeveel stralingsenergie per seconde de bron uitzendt. Reken eerst de fotonenergie om naar joule.`, antw: P, dim: 'P', sig: 2, eenheid: H.kies(['W', 'mW']),
      valk: [[A.v * E * 1e3 * EV, 'Reken MBq om naar Bq.'], [A.v * 1e6 * E * EV, 'Reken keV om naar eV: 1 keV = 1000 eV.']],
      uitleg: H.uitw([`<i>A</i> = ${A.t} MBq = ${H.f(A.v * 1e6, 2)} Bq`, `<i>E</i><sub>f</sub> = ${E} keV`], 'energie per seconde', [`<i>E</i><sub>f</sub> = ${E}·10³ × 1,602·10⁻¹⁹ = ${H.f(E * 1e3 * EV, 3)} J`, `per seconde: ${H.f(A.v * 1e6, 2)} × ${H.f(E * 1e3 * EV, 3)} = ${H.f(P, 3)} J s⁻¹ = ${H.f(P, 3)} W`]) }; } });

add([1, 4], { id: 'k-gamma-rontgen', type: 'twee', v: 'Bij nucleaire geneeskunde meet een camera γ-straling uit het lichaam. Bij een röntgenfoto gaat röntgenstraling door het lichaam.<br><b>Wat is het belangrijkste verschil tussen deze twee soorten straling?</b>',
  o1: ['Waar ze ontstaan: γ-straling in een atoomkern, röntgenstraling buiten de kern', 'Waaruit ze bestaan: γ-straling uit geladen deeltjes, röntgenstraling uit golven', 'Hoe snel ze gaan: alleen röntgenstraling gaat met de lichtsnelheid'], a1: 0,
  o2: ['Beide zijn elektromagnetische straling; de γ-fotonen komen uit kernen van de stof die in het lichaam zit', 'γ-straling bestaat uit heliumkernen die uit de tracer komen; röntgenstraling is elektromagnetische straling', 'Beide zijn elektromagnetische straling; de röntgenfotonen komen uit kernen van een radioactieve stof in de buis'], a2: 0,
  fb1: [null, 'Beide zijn elektromagnetische straling (fotonen).', 'Ook γ-straling is elektromagnetische straling.'],
  uitleg: 'γ-straling en röntgenstraling zijn allebei elektromagnetische straling met fotonen van hoge energie. γ-straling komt uit een atoomkern (hier van de tracer in het lichaam), röntgenstraling ontstaat in een röntgenbuis, buiten de kern.' });

/* ═══════════ … + §10.5 ═══════════ */
add([1, 5], { id: 'k-dosis-fotonen', titel: 'Dosis uit het aantal geabsorbeerde fotonen', gen(H) {
    const Ek = H.kies([30, 50, 80, 100]), Ne = H.int(2, 9), ex = H.int(9, 11), m = H.n(0.50, 5.0, 2), E = Ne * 10 ** ex * Ek * 1e3 * EV, D = E / m.v;
    return { tekst: `Een stuk weefsel van ${m.t} kg absorbeert ${Ne},0·10${SUP(ex)} röntgenfotonen van ${Ek} keV.<br>Bereken de dosis. Bereken eerst de totale geabsorbeerde energie in joule.`, antw: D, dim: 'Dg', sig: 2, eenheid: H.kies(['mGy', 'µGy']),
      valk: [[D / 1000, 'Reken keV om naar eV: 1 keV = 1000 eV.'], [E * m.v, 'Dosis = energie gedeeld door massa.']],
      uitleg: H.uitw([`<i>N</i> = ${Ne},0·10${SUP(ex)}, <i>E</i><sub>f</sub> = ${Ek} keV`, `<i>m</i> = ${m.t} kg`], '<i>D</i>', [`<i>E</i> = ${Ne},0·10${SUP(ex)} × ${Ek}·10³ × 1,602·10⁻¹⁹ = ${H.f(E, 3)} J`, `<i>D</i> = <i>E</i>/<i>m</i> = ${H.f(E, 3)} / ${m.t} = ${H.f(D, 3)} Gy`]) }; } });

/* ═══════════ §10.2 + §10.3 ═══════════ */
add([2, 3], { id: 'k-bundel-door-bot', titel: 'Vermogen achter een laag bot', gen(H) {
    const I = H.n(2.0, 9.0, 2), A = H.int(10, 50), n = H.int(1, 3), dh = H.kies([0.8, 1.1, 1.5, 2.1]), P0 = I.v * A * 1e-4, P = P0 / 2 ** n;
    return { tekst: `Een röntgenbundel met een intensiteit van ${I.t} W m⁻² valt loodrecht op ${A} cm² huid boven een bot. De bundel gaat door ${kom(+(n * dh).toFixed(1))} cm bot met een halveringsdikte van ${kom(dh)} cm (weefsel verwaarlozen).<br>Bereken het vermogen dat achter het bot overblijft. Bereken eerst het vermogen dat op het bot valt.`, antw: P, dim: 'P', sig: 2, eenheid: 'mW',
      valk: [[P0, 'Het bot houdt ook een deel tegen.'], [P * 1e4, 'Reken cm² om naar m².']],
      uitleg: H.uitw([`<i>I</i> = ${I.t} W m⁻², <i>A</i> = ${A} cm² = ${H.f(A * 1e-4, 2)} m²`, `bot = ${n} halveringsdikte${n > 1 ? 's' : ''}`], '<i>P</i>', [`<i>P</i> = <i>I</i>·<i>A</i> = ${I.t} × ${H.f(A * 1e-4, 2)} = ${H.f(P0, 3)} W`, `achter het bot: ${H.f(P0, 3)} × (½)${SUP(n)} = ${H.f(P, 3)} W`]) }; } });

add([2, 3], { id: 'k-echo-veilig', type: 'twee', v: 'Bij een zwangere vrouw maakt de arts een echo en geen röntgenfoto.<br><b>Waarom is echografie veiliger voor het ongeboren kind?</b>',
  o1: ['Ultrageluid is geen ioniserende straling', 'Ultrageluid heeft een kleinere halveringsdikte', 'Een echo duurt korter'], a1: 0,
  o2: ['Ultrageluid is een trilling van moleculen; het maakt geen elektronen los en beschadigt dus geen DNA', 'Ultrageluid bestaat uit fotonen met heel weinig energie; die worden al door de huid van de moeder gestopt', 'Röntgenstraling dringt niet door weefsel; daardoor blijft alle energie bij het ongeboren kind achter'], a2: 0,
  fb1: [null, 'Het gaat om het soort straling, niet om de doordringing.', 'De duur is niet het belangrijkste verschil.'],
  uitleg: 'Ultrageluid is geluid: een drukgolf in het weefsel. Het ioniseert geen atomen. Röntgenfotonen hebben genoeg energie om te ioniseren en kunnen zo cellen en DNA beschadigen.' });

add([2, 4], { id: 'k-camera-fotonen', titel: 'Fotonen op een gammacamera', gen(H) {
    const A = H.n(100, 800, 2), fr = H.kies([0.5, 1.0, 2.0]), n = H.int(1, 3), t = H.kies([6.0]), N = A.v * 1e6 / 2 ** n * fr / 100;
    return { tekst: `Een patiënt krijgt technetium-99m (halveringstijd 6,0 uur) met een activiteit van ${A.t} MBq. Bij elk verval ontstaat één γ-foton. ${kom(fr.toFixed(1))}% van de fotonen bereikt de gammacamera.<br>Bereken hoeveel fotonen per seconde de camera ${n * t} uur na het inspuiten opvangt. Bereken eerst de activiteit op dat moment.`, antw: N, dim: '-', sig: 2,
      valk: [[A.v * 1e6 * fr / 100, 'De activiteit is na die tijd kleiner geworden.'], [A.v * 1e6 / 2 ** n, `Maar ${kom(fr.toFixed(1))}% bereikt de camera.`]],
      uitleg: H.uitw([`<i>A</i>₀ = ${A.t} MBq, <i>t</i>½ = 6,0 h`, `<i>t</i> = ${n * t} h = ${n} halveringstijd${n > 1 ? 'en' : ''}`], 'fotonen per seconde', [`<i>A</i> = ${A.t} × (½)${SUP(n)} = ${H.f(A.v / 2 ** n, 3)} MBq = ${H.f(A.v * 1e6 / 2 ** n, 3)} fotonen per seconde`, `naar de camera: × ${kom(fr / 100)} = ${H.f(N, 3)} per seconde`]) }; } });

add([3, 4], { id: 'k-bron-binnen', type: 'twee', v: 'Bij een röntgenfoto zit de bron buiten het lichaam, bij een botscan met een tracer zit de bron in het lichaam.<br><b>Waarom gebruikt men voor een tracer een γ-straler en geen α- of β-straler?</b>',
  o1: ['γ-straling komt het lichaam uit en kan buiten het lichaam gemeten worden', 'γ-straling heeft de kortste halveringstijd en is dus het snelst weg uit het lichaam', 'α- en β-straling worden door de camera zelf tegengehouden'], a1: 0,
  o2: ['γ-straling heeft een grote halveringsdikte; α en β worden al in het weefsel geabsorbeerd', 'γ-straling ioniseert het meest, waardoor de camera een sterk signaal krijgt van elk foton', 'α- en β-straling hebben geen energie als ze uit de kern komen en zijn daardoor niet te meten'], a2: 0,
  fb1: [null, 'De halveringstijd hangt af van de stof, niet van de soort straling.', 'Ze bereiken de camera niet eens: ze worden al in het lichaam geabsorbeerd.'],
  uitleg: 'Een tracer moet van buitenaf zichtbaar zijn. γ-straling dringt ver door weefsel en komt het lichaam uit. α- en β-deeltjes worden binnen een paar mm of cm geabsorbeerd en geven daar alleen een extra dosis.' });

/* ═══════════ §10.2 + §10.5 ═══════════ */
add([2, 5], { id: 'k-bundel-dosis', titel: 'Dosis van een bestraling', gen(H) {
    const I = H.n(1.0, 9.0, 2), A = H.int(20, 100), t = H.kies([0.5, 1.0, 2.0]), fr = H.kies([20, 40, 50]), m = H.n(0.20, 2.0, 2);
    const E = I.v * A * 1e-4 * t * fr / 100, D = E / m.v;
    return { tekst: `Een bundel röntgenstraling met een intensiteit van ${I.t} W m⁻² valt ${kom(t)} s lang op ${A} cm² huid. ${fr}% van de energie wordt geabsorbeerd in ${m.t} kg weefsel.<br>Bereken de dosis. Bereken eerst de energie die het weefsel absorbeert.`, antw: D, dim: 'Dg', sig: 2, eenheid: 'mGy',
      valk: [[D * 100 / fr, `Maar ${fr}% van de energie wordt geabsorbeerd.`], [D * 1e4, 'Reken cm² om naar m².']],
      uitleg: H.uitw([`<i>I</i> = ${I.t} W m⁻², <i>A</i> = ${H.f(A * 1e-4, 2)} m², <i>t</i> = ${kom(t)} s`, `${fr}% geabsorbeerd, <i>m</i> = ${m.t} kg`], '<i>D</i>', [`<i>E</i> = <i>I</i>·<i>A</i>·<i>t</i> × ${kom(fr / 100)} = ${H.f(E, 3)} J`, `<i>D</i> = <i>E</i>/<i>m</i> = ${H.f(E, 3)} / ${m.t} = ${H.f(D, 3)} Gy`]) }; } });

/* ═══════════ §10.3 + §10.4 ═══════════ */
add([3, 4], { id: 'k-schort-later', titel: 'Bron achter een loodschort, een tijd later', gen(H) {
    const n1 = H.int(1, 3), n2 = H.int(1, 3), dh = H.kies([0.25, 0.30, 0.40]), th = H.kies([[6.0, 'uur'], [8.0, 'dagen'], [13, 'uur']]), p = 100 / 2 ** (n1 + n2);
    return { tekst: `Een verpleegkundige staat bij een patiënt met een radioactieve tracer (halveringstijd ${kom(th[0])} ${th[1]}). Ze draagt een schort van ${kom(+(n1 * dh).toFixed(2))} mm lood met een halveringsdikte van ${kom(dh)} mm voor deze straling. Zonder schort, direct na het inspuiten, is de stralingsintensiteit 100%.<br>Bereken hoeveel procent zij met schort nog ontvangt, ${kom(+(n2 * th[0]).toFixed(1))} ${th[1]} na het inspuiten. Bepaal eerst hoe vaak er gehalveerd wordt door het schort en door het verval.`, antw: p, dim: 'pct', sig: 2, eenheid: '%',
      valk: [[100 / 2 ** n1, 'Ook de tracer wordt zwakker door verval.'], [100 / 2 ** n2, 'Ook het schort houdt straling tegen.']],
      uitleg: H.uitw([`schort: ${n1} halveringsdikte${n1 > 1 ? 's' : ''}`, `tijd: ${n2} halveringstijd${n2 > 1 ? 'en' : ''}`], 'percentage', [`In totaal ${n1 + n2} keer halveren`, `100% × (½)${SUP(n1 + n2)} = ${H.f(p, 3)}%`]) }; } });

/* ═══════════ §10.3 + §10.5 ═══════════ */
add([3, 5], { id: 'k-schort-dosis', titel: 'Dosis met een loodschort', gen(H) {
    const Hz = H.n(0.20, 2.0, 2), n = H.int(2, 4), dh = H.kies([0.25, 0.30]), Hm = Hz.v / 2 ** n, per = H.kies([50, 100, 200]);
    return { tekst: `Een röntgenlaborant zou zonder schort per jaar een equivalente dosis van ${Hz.t} mSv krijgen. Ze draagt een schort van ${kom(+(n * dh).toFixed(2))} mm lood; de halveringsdikte van lood is voor deze straling ${kom(dh)} mm.<br>Bereken de equivalente dosis per jaar met schort. Bepaal eerst hoeveel halveringsdiktes het schort dik is.`, antw: Hm * 1e-3, dim: 'Dsv', sig: 2, eenheid: 'mSv',
      valk: [[Hz.v * 1e-3 / n, 'Elke halveringsdikte halveert de straling: deel door 2 tot de macht het aantal halveringsdiktes.'], [Hz.v * 1e-3 / 2, 'Het schort is meer dan één halveringsdikte dik.']],
      uitleg: H.uitw([`zonder schort: ${Hz.t} mSv`, `schort: ${kom(+(n * dh).toFixed(2))} mm = ${n} halveringsdiktes`], '<i>H</i>', [`<i>H</i> = ${Hz.t} × (½)${SUP(n)} = ${H.f(Hm, 3)} mSv`]) }; } });

/* ═══════════ §10.4 + §10.5 ═══════════ */
add([4, 5], { id: 'k-beta-orgaan', titel: 'Dosis door een β-straler in een orgaan', gen(H) {
    const A = H.n(1.0, 9.0, 2), E = H.kies([0.20, 0.30, 0.50]), t = H.kies([1, 2, 5]), m = H.n(0.10, 1.5, 2);
    const Ea = A.v * 1e6 * t * 60 * E * 1e6 * EV, D = Ea / m.v, Hd = D;
    return { tekst: `In een orgaan van ${m.t} kg zit een β-straler met een activiteit van ${A.t} MBq. Elk β-deeltje geeft gemiddeld ${kom(E)} MeV aan het orgaan af. Neem aan dat de activiteit in ${t} minuten niet verandert. Zoek de stralingsweegfactor op in BiNaS tabel 27D-3.<br>Bereken de equivalente dosis die het orgaan in ${t} minuten krijgt. Bereken eerst de geabsorbeerde energie.`, antw: Hd, dim: 'Dsv', sig: 2, eenheid: H.kies(['mSv', 'Sv']),
      valk: [[Hd / 60, 'Reken minuten om naar seconden.'], [Hd * 20, 'Voor β-straling is de stralingsweegfactor 1.']],
      uitleg: H.uitw([`<i>A</i> = ${A.t} MBq, <i>t</i> = ${t} min = ${t * 60} s`, `<i>E</i> = ${kom(E)} MeV per deeltje, <i>m</i> = ${m.t} kg`, '<i>w</i><sub>R</sub> = 1 (β)'], '<i>H</i>', [`aantal deeltjes: ${H.f(A.v * 1e6, 2)} × ${t * 60} = ${H.f(A.v * 1e6 * t * 60, 3)}`, `<i>E</i> = ${H.f(A.v * 1e6 * t * 60, 3)} × ${kom(E)}·10⁶ × 1,602·10⁻¹⁹ = ${H.f(Ea, 3)} J`, `<i>D</i> = ${H.f(Ea, 3)} / ${m.t} = ${H.f(D, 3)} Gy → <i>H</i> = 1 × <i>D</i> = ${H.f(Hd, 3)} Sv`]) }; } });

add([4, 5], { id: 'k-tc-kort', type: 'twee', v: 'Voor een scan krijgt een patiënt technetium-99m (halveringstijd 6,0 uur, zendt alleen γ-straling uit) in plaats van een stof met een halveringstijd van een paar jaar.<br><b>Waarom is dat beter voor de patiënt?</b>',
  o1: ['De patiënt krijgt een kleinere dosis', 'De straling dringt minder ver door', 'De scan duurt dan langer'], a1: 0,
  o2: ['De activiteit is na een dag bijna weg, en γ-straling ioniseert weinig per cm weefsel', 'Bij een korte halveringstijd hebben de fotonen minder energie, en die ioniseren niet', 'Hoe langer de halveringstijd, hoe lager de activiteit, dus hoe vager het beeld van de camera'], a2: 0,
  fb1: [null, 'γ-straling dringt juist ver door; daardoor kan de camera hem buiten het lichaam meten.', 'De scan zelf duurt maar kort.'],
  uitleg: 'Na 24 uur (4 halveringstijden) is nog maar 1/16 van de Tc-99m over: de bestraling stopt snel. γ-straling heeft een klein ioniserend vermogen en komt grotendeels het lichaam uit, zodat de camera hem kan meten. Zo blijft de dosis klein.' });

window.COMBI.h5h10 = L;
})();
