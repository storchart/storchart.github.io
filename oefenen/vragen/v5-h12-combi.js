/* Individueel oefenen – Combineren VWO 5 · H12 Medische beeldvorming, sinds 17 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §12.1 + §12.2', '§12.1 t/m §12.3' en '§12.1 t/m §12.4' van; de engine verdeelt de paragrafen evenredig.
   Niveau zoals Rekenen – gevorderd. Zoals in H12: f = γB en ΔE = γhB (γ = 42,57 MHz T⁻¹) staan in de vraag; h, c en e zoekt
   de leerling op (BiNaS 7A); halveringstijden en -diktes staan in de vraag (die zijn hier niet het doel). Halveren met (½)ⁿ.
   Geen opgaven uit v5-h12-toets.js hergebruikt (MRI-frequentie, neutron, boor-10, radium, badge, samarium, laagjes).
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const HP = 6.626e-34, C = 2.998e8, EL = 1.602e-19, KEV = 1.602e-16, GAM = 42.57e6;
const GT = 'Voor de frequentie geldt <i>f</i> = γ<i>B</i> met γ = 42,57 MHz T⁻¹.';
const B7 = 'Zoek de constanten op in BiNaS tabel 7A.';
const LET = t => `<span class="let">${t}</span>`;
const kom = x => String(x).replace('.', ',');
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §12.1 + §12.2 ═══════════ */
add([1, 2], { id: 'k-rontgen-rf', titel: 'Röntgenfoton tegenover RF-foton', gen(H) {
    const E = H.kies([30, 40, 50, 60, 80, 100]), B = H.kies([0.50, 1.0, 1.5, 3.0, 7.0]), Erf = HP * GAM * B, r = E * KEV / Erf;
    return { tekst: `Bij een röntgenfoto gebruik je fotonen van ${E} keV. Een MRI-scanner werkt met een magneetveld van ${kom(B.toFixed(1))} T. ${GT} ${B7}<br>Bereken hoeveel keer zo groot de energie van het röntgenfoton is als die van het RF-foton.`, antw: r, dim: '-', sig: 2,
      valk: [[E * EL / Erf, 'Het gaat om keV: vermenigvuldig ook met 1000.']],
      uitleg: H.uitw([`<i>E</i><sub>r</sub> = ${E} keV = ${H.f(E * KEV, 3)} J`, `<i>B</i> = ${kom(B.toFixed(1))} T, γ = 42,57·10⁶ Hz T⁻¹, <i>h</i> = 6,626·10⁻³⁴ J s`], 'verhouding', [`<i>f</i> = γ<i>B</i> = ${H.f(GAM * B, 3)} Hz`, `<i>E</i><sub>RF</sub> = <i>hf</i> = ${H.f(Erf, 3)} J`, `${H.f(E * KEV, 3)} / ${H.f(Erf, 3)} = ${H.f(r, 3)}`, LET('Een RF-foton heeft veel te weinig energie om te ioniseren.')]) }; } });

add([1, 2], { id: 'k-golflengtes', titel: 'Golflengte van ultrageluid en van de RF-puls', gen(H) {
    const fu = H.kies([2.0, 3.0, 3.5, 5.0, 7.5]), v = 1540, B = H.kies([1.0, 1.5, 3.0]), lu = v / (fu * 1e6), lr = C / (GAM * B), r = lr / lu;
    return { tekst: `Een echoapparaat zendt ultrageluid van ${kom(fu.toFixed(1))} MHz uit; de geluidssnelheid in zacht weefsel is 1540 m s⁻¹. Een MRI-scanner werkt met ${kom(B.toFixed(1))} T. ${GT} Zoek de lichtsnelheid op in BiNaS tabel 7A.<br>Bereken hoeveel keer zo groot de golflengte van de RF-puls (in vacuüm) is als die van het ultrageluid.`, antw: r, dim: '-', sig: 2,
      valk: [[1 / r, 'Je hebt de verhouding omgedraaid.']],
      uitleg: H.uitw([`ultrageluid: <i>f</i> = ${kom(fu.toFixed(1))} MHz, <i>v</i> = 1540 m s⁻¹`, `RF: <i>B</i> = ${kom(B.toFixed(1))} T, <i>c</i> = 2,998·10⁸ m s⁻¹`], 'verhouding', [`λ<sub>echo</sub> = <i>v</i>/<i>f</i> = 1540 / ${H.f(fu * 1e6, 2)} = ${H.f(lu, 3)} m`, `<i>f</i><sub>RF</sub> = γ<i>B</i> = ${H.f(GAM * B, 3)} Hz → λ<sub>RF</sub> = <i>c</i>/<i>f</i> = ${H.f(lr, 3)} m`, `${H.f(lr, 3)} / ${H.f(lu, 3)} = ${H.f(r, 3)}`]) }; } });

add([1, 2], { id: 'k-niet-ioniserend', type: 'twee', v: 'Bij welke twee technieken krijgt de patiënt <b>geen</b> dosis ioniserende straling?',
  o1: ['Echografie en MRI', 'Röntgenfoto en CT-scan', 'MRI en CT-scan'], a1: 0,
  o2: ['Geluid is geen straling, en RF-fotonen hebben veel te weinig energie om te ioniseren', 'Bij die technieken is de belichtingstijd zo kort dat er geen dosis is', 'De magneetvelden van de apparaten houden alle ioniserende straling bij de patiënt weg'], a2: 0,
  fb1: [null, 'Röntgen- en CT-scans gebruiken röntgenstraling: die ioniseert.', 'Een CT-scan gebruikt röntgenstraling.'],
  uitleg: 'Echografie werkt met ultrageluid, MRI met een magneetveld en RF-pulsen (fotonenergie ~10⁻⁷ eV). Röntgen en CT gebruiken fotonen van tientallen keV: ioniserend.' });

/* ═══════════ … + §12.3 ═══════════ */
add([1, 3], { id: 'k-pet-ontsnappen', titel: 'PET: komen beide fotonen uit het lichaam?', gen(H) {
    const x = H.kies([16, 20, 24, 30]), dh = H.kies([6.0, 7.0, 7.5]), n = x / dh, p = Math.pow(0.5, n) * 100;
    return { tekst: `Bij een PET-scan ontstaan bij een annihilatie in het midden van een lichaam van ${x} cm dik twee fotonen van 511 keV, die in tegengestelde richting vertrekken. De halveringsdikte van weefsel voor deze fotonen is ${kom(dh.toFixed(1))} cm.<br>Bereken hoeveel procent van de annihilaties een signaal geeft doordat <b>beide</b> fotonen het lichaam verlaten zonder geabsorbeerd te worden.`, antw: p, dim: 'pct', sig: 2, eenheid: '%',
      valk: [[Math.pow(0.5, n / 2) * 100, 'Dat is de kans voor één foton. Beide fotonen moeten eruit: vermenigvuldig de kansen.'], [Math.pow(0.5, 2 * n) * 100, 'Elk foton legt maar de halve dikte af.']],
      uitleg: H.uitw([`dikte ${x} cm, annihilatie in het midden`, `<i>d</i>½ = ${kom(dh.toFixed(1))} cm`], 'percentage', [`Elk foton gaat door ${x / 2} cm: <i>n</i> = ${x / 2} / ${kom(dh.toFixed(1))} = ${H.f(n / 2, 3)} halveringsdiktes`, `Kans per foton: (½)^${H.f(n / 2, 3)} = ${H.f(Math.pow(0.5, n / 2), 3)}`, `Beide: ${H.f(Math.pow(0.5, n / 2), 3)}² = ${H.f(p / 100, 3)} = ${H.f(p, 3)}%`]) }; } });

add([1, 3], { id: 'k-tracer-detector', titel: 'Fotonen van een tracer door weefsel naar de detector', gen(H) {
    const A0 = H.kies([200, 400, 500, 800]), t = H.kies([3, 6, 9, 12]), x = H.kies([5, 8, 10, 12]), dh = 4.6, fr = H.kies([1.0, 2.0, 5.0]);
    const A = A0 * Math.pow(0.5, t / 6.0), Ndet = A * 1e6 * fr / 100 * Math.pow(0.5, x / dh);
    return { tekst: `Een patiënt krijgt ${A0} MBq technetium-99m ingespoten (halveringstijd 6,0 h). Elk verval geeft één γ-foton van 140 keV; ${kom(fr.toFixed(1))}% daarvan gaat in de richting van de detector. Voor die fotonen moet ${x} cm weefsel worden doorlopen; de halveringsdikte is 4,6 cm.<br>Bereken hoeveel fotonen per seconde de detector bereiken, ${t} uur na de injectie.`, antw: Ndet, dim: '-', sig: 2,
      valk: [[A0 * 1e6 * fr / 100 * Math.pow(0.5, x / dh), 'De activiteit is na ' + t + ' uur afgenomen.'], [A * 1e6 * fr / 100, 'Een deel van de fotonen wordt in het weefsel geabsorbeerd.']],
      uitleg: H.uitw([`<i>A</i>₀ = ${A0} MBq, <i>t</i>½ = 6,0 h, <i>t</i> = ${t} h`, `${kom(fr.toFixed(1))}% richting detector, ${x} cm weefsel, <i>d</i>½ = 4,6 cm`], 'fotonen per seconde', [`<i>A</i> = ${A0} × (½)^(${t}/6,0) = ${H.f(A, 3)} MBq`, `Richting detector: ${H.f(A * 1e6, 3)} × ${H.f(fr / 100, 2)} = ${H.f(A * 1e6 * fr / 100, 3)} per s`, `Door het weefsel: × (½)^(${x}/4,6) = × ${H.f(Math.pow(0.5, x / dh), 3)}`, `${H.f(Ndet, 3)} fotonen per seconde`]) }; } });

/* ═══════════ … + §12.4 ═══════════ */
add([1, 4], { id: 'k-rontgen-dosis-lagen', titel: 'Dosis van een röntgenfoto door absorptie in een laag', gen(H) {
    const N0 = H.n(2.0, 9.0, 2), E = H.kies([40, 50, 60, 70]), x = H.kies([2.0, 3.0, 4.0, 5.0]), dh = H.kies([2.5, 3.0, 3.5]), m = H.n(0.50, 3.0, 2);
    const fa = 1 - Math.pow(0.5, x / dh), Eabs = N0.v * 1e10 * fa * E * KEV, D = Eabs / m.v;
    return { tekst: `Bij een röntgenfoto vallen ${N0.t}·10¹⁰ fotonen van ${E} keV op een stuk weefsel van ${kom(x.toFixed(1))} cm dik met een massa van ${m.t} kg. De halveringsdikte van het weefsel is ${kom(dh.toFixed(1))} cm. Röntgenstraling heeft stralingsweegfactor 1.<br>Bereken de equivalente dosis die het weefsel ontvangt.`, antw: D, dim: 'Dsv', sig: 2, eenheid: H.kies(['mSv', 'µSv']),
      valk: [[N0.v * 1e10 * Math.pow(0.5, x / dh) * E * KEV / m.v, 'Dat is de energie van de fotonen die er <b>doorheen</b> gaan. Je hebt het geabsorbeerde deel nodig.'], [N0.v * 1e10 * E * KEV / m.v, 'Niet alle fotonen worden geabsorbeerd.']],
      uitleg: H.uitw([`<i>N</i> = ${N0.t}·10¹⁰ fotonen van ${E} keV = ${H.f(E * KEV, 3)} J`, `<i>d</i> = ${kom(x.toFixed(1))} cm, <i>d</i>½ = ${kom(dh.toFixed(1))} cm, <i>m</i> = ${m.t} kg, <i>w</i><sub>R</sub> = 1`], '<i>H</i>', [`Doorgelaten: (½)^(${kom(x.toFixed(1))}/${kom(dh.toFixed(1))}) = ${H.f(1 - fa, 3)} → geabsorbeerd: ${H.f(fa, 3)}`, `<i>E</i> = ${H.f(fa, 3)} × ${N0.t}·10¹⁰ × ${H.f(E * KEV, 3)} = ${H.f(Eabs, 3)} J`, `<i>D</i> = <i>E</i>/<i>m</i> = ${H.f(D, 3)} Gy → <i>H</i> = <i>w</i><sub>R</sub><i>D</i> = ${H.f(D, 3)} Sv`]) }; } });

add([1, 4], { id: 'k-ct-fotonen', titel: 'Hoeveel fotonen geeft een CT-scan?', gen(H) {
    const Dm = H.n(5.0, 20, 2), m = H.n(10, 30, 2), E = H.kies([60, 70, 80, 100]), N = Dm.v * 1e-3 * m.v / (E * KEV);
    return { tekst: `Bij een CT-scan van de buik ontvangt ${m.t} kg weefsel een geabsorbeerde dosis van ${Dm.t} mGy. De gemiddelde energie van de geabsorbeerde röntgenfotonen is ${E} keV. ${B7}<br>Bereken hoeveel fotonen het weefsel heeft geabsorbeerd.`, antw: N, dim: '-', sig: 2,
      valk: [[Dm.v * m.v / (E * KEV), 'Reken mGy om naar Gy.'], [Dm.v * 1e-3 * m.v / (E * EL), 'Het gaat om keV: vermenigvuldig ook met 1000.']],
      uitleg: H.uitw([`<i>D</i> = ${Dm.t} mGy, <i>m</i> = ${m.t} kg`, `<i>E</i><sub>f</sub> = ${E} keV = ${H.f(E * KEV, 3)} J`], '<i>N</i>', [`<i>E</i> = <i>D</i>·<i>m</i> = ${H.f(Dm.v * 1e-3, 2)} × ${m.t} = ${H.f(Dm.v * 1e-3 * m.v, 3)} J`, `<i>N</i> = <i>E</i>/<i>E</i><sub>f</sub> = ${H.f(N, 3)}`]) }; } });

add([1, 4], { id: 'k-schort-energie', type: 'twee', v: 'Een loodschort dat bij een gewone röntgenfoto goed beschermt, wordt gebruikt bij een onderzoek met fotonen van veel hogere energie.<br><b>Beschermt het schort dan even goed?</b>',
  o1: ['Nee, er gaat een groter deel doorheen', 'Ja, lood houdt alle straling tegen', 'Ja, want het schort is even dik'], a1: 0,
  o2: ['Bij hogere fotonenergie is de halveringsdikte groter, dus het schort is minder halveringsdiktes dik', 'Fotonen met een hogere energie worden sterker geabsorbeerd, dus het schort houdt juist meer tegen', 'De halveringsdikte hangt alleen af van het materiaal, dus het schort houdt evenveel tegen als eerst'], a2: 0,
  fb2: [null, 'Juist andersom: ze dringen dieper door.', 'Ook de fotonenergie telt mee (BiNaS 28F).'],
  uitleg: 'De halveringsdikte neemt toe met de fotonenergie. Hetzelfde schort is dan minder halveringsdiktes dik, dus er komt meer straling door en de patiënt of medewerker krijgt een grotere dosis.' });

/* ═══════════ §12.2 + §12.3 / §12.4 ═══════════ */
add([2, 3], { id: 'k-pet-rf', titel: 'PET-foton tegenover RF-foton', gen(H) {
    const B = H.kies([0.50, 1.0, 1.5, 3.0, 7.0]), Erf = HP * GAM * B, r = 511 * KEV / Erf;
    return { tekst: `In een PET-MRI-scanner worden twee soorten fotonen gebruikt: annihilatiefotonen van 511 keV en RF-fotonen bij een veldsterkte van ${kom(B.toFixed(1))} T. ${GT} ${B7}<br>Bereken hoeveel keer zo groot de energie van een annihilatiefoton is.`, antw: r, dim: '-', sig: 2,
      valk: [[511 * EL / Erf, 'Het gaat om keV: vermenigvuldig ook met 1000.'], [1022 * KEV / Erf, 'Bij een annihilatie ontstaan twee fotonen van elk 511 keV; vergelijk één foton.']],
      uitleg: H.uitw(['<i>E</i><sub>PET</sub> = 511 keV = ' + H.f(511 * KEV, 3) + ' J', `<i>B</i> = ${kom(B.toFixed(1))} T`], 'verhouding', [`<i>E</i><sub>RF</sub> = <i>h</i>γ<i>B</i> = 6,626·10⁻³⁴ × 42,57·10⁶ × ${kom(B.toFixed(1))} = ${H.f(Erf, 3)} J`, `${H.f(511 * KEV, 3)} / ${H.f(Erf, 3)} = ${H.f(r, 3)}`]) }; } });

add([2, 3], { id: 'k-mri-pet-wat', type: 'twee', v: 'Een arts wil zien welke delen van een tumor actief zijn (veel glucose opnemen), en daarnaast de vorm van de tumor scherp in beeld hebben.<br><b>Welke combinatie van scans past daarbij?</b>',
  o1: ['PET voor de activiteit, MRI voor de vorm', 'MRI voor de activiteit, PET voor de vorm', 'Alleen een MRI-scan'], a1: 0,
  o2: ['Een PET-tracer hoopt zich op waar veel stofwisseling is; MRI geeft een scherp beeld van zacht weefsel', 'MRI meet de radioactiviteit van de tumor waar veel stofwisseling is; PET geeft een scherp beeld van de vorm', 'PET geeft van alle technieken het scherpste beeld van zacht weefsel; MRI is alleen nodig voor botten'], a2: 0,
  fb1: [null, 'MRI laat de waterstofkernen zien, niet de stofwisseling.', 'MRI laat niet zien waar de glucose wordt opgenomen.'],
  uitleg: 'Bij PET zit de positronstraler aan glucose: veel signaal = veel stofwisseling. MRI geeft een gedetailleerd beeld van zacht weefsel, maar zegt weinig over de activiteit. Daarom worden ze vaak gecombineerd.' });

add([2, 4], { id: 'k-rf-fotonen', titel: 'Hoeveel RF-fotonen neemt een patiënt op?', gen(H) {
    const P = H.kies([20, 50, 100, 150]), t = H.kies([10, 15, 20, 30]), B = H.kies([1.5, 3.0]), Erf = HP * GAM * B, N = P * t * 60 / Erf;
    return { tekst: `Tijdens een MRI-scan van ${t} minuten bij ${kom(B.toFixed(1))} T neemt het lichaam van de patiënt gemiddeld ${P} W aan RF-energie op (dat geeft een lichte opwarming, geen ioniserende dosis). ${GT} ${B7}<br>Bereken hoeveel RF-fotonen het lichaam in totaal opneemt.`, antw: N, dim: '-', sig: 2,
      valk: [[P * t / Erf, 'Reken de tijd om naar seconden.']],
      uitleg: H.uitw([`<i>P</i> = ${P} W, <i>t</i> = ${t} min = ${t * 60} s`, `<i>B</i> = ${kom(B.toFixed(1))} T`], '<i>N</i>', [`<i>E</i> = <i>Pt</i> = ${P} × ${t * 60} = ${H.f(P * t * 60, 3)} J`, `<i>E</i><sub>f</sub> = <i>h</i>γ<i>B</i> = ${H.f(Erf, 3)} J`, `<i>N</i> = ${H.f(P * t * 60, 3)} / ${H.f(Erf, 3)} = ${H.f(N, 3)}`]) }; } });

add([2, 4], { id: 'k-mri-dosis', type: 'twee', v: 'Een patiënt krijgt in een jaar tien MRI-scans.<br><b>Telt dat mee voor zijn effectieve dosis door ioniserende straling?</b>',
  o1: ['Nee', 'Ja, elke scan geeft een paar mSv', 'Ja, maar alleen bij een sterk magneetveld'], a1: 0,
  o2: ['RF-fotonen zijn niet ioniserend: ze kunnen geen elektronen uit atomen maken', 'Het magneetveld houdt alle ioniserende straling binnen de wand van de scanner', 'Na elke scan is de straling weer verdwenen, dus die telt niet op tot een dosis'], a2: 0,
  fb1: [null, 'Dat geldt voor een CT-scan, niet voor MRI.', 'Ook bij een sterk veld zijn de RF-fotonen niet ioniserend.'],
  uitleg: 'De dosis in Sv gaat over ioniserende straling. De fotonen bij MRI hebben een energie van ~10⁻⁷ eV, veel te weinig om te ioniseren (daarvoor is ~10 eV nodig).' });

/* ═══════════ §12.3 + §12.4 ═══════════ */
add([3, 4], { id: 'k-tracer-dosis', titel: 'Dosis door een technetium-tracer', gen(H) {
    const A0 = H.kies([200, 300, 400, 600, 800]), fa = H.kies([30, 40, 50]), m = H.kies([50, 60, 70, 80]);
    const th = 6.0 * 3600, N = A0 * 1e6 * th / Math.LN2, E = N * fa / 100 * 140 * KEV, Hs = E / m;
    return { tekst: `Een patiënt (${m} kg) krijgt ${A0} MBq technetium-99m (halveringstijd 6,0 h) ingespoten. De stof vervalt helemaal in het lichaam. Bij elk verval ontstaat één γ-foton van 140 keV; ${fa}% van die fotonen wordt in het lichaam geabsorbeerd. Voor het aantal kernen geldt <i>A</i> = ln(2)·<i>N</i>/<i>t</i>½. Stralingsweegfactor 1.<br>Bereken de equivalente dosis die de patiënt ontvangt (gemiddeld over het lichaam).`, antw: Hs, dim: 'Dsv', sig: 2, eenheid: 'mSv',
      valk: [[Hs / (fa / 100), 'Maar ' + fa + '% van de fotonen wordt geabsorbeerd.'], [Hs * 60, 'Reken de halveringstijd om naar seconden.']],
      uitleg: H.uitw([`<i>A</i> = ${A0} MBq, <i>t</i>½ = 6,0 h = ${H.f(th, 3)} s`, `<i>E</i><sub>f</sub> = 140 keV, ${fa}% geabsorbeerd, <i>m</i> = ${m} kg`], '<i>H</i>', [`<i>N</i> = <i>At</i>½/ln 2 = ${H.f(A0 * 1e6, 3)} × ${H.f(th, 3)} / 0,693 = ${H.f(N, 3)} kernen`, `<i>E</i> = ${H.f(fa / 100, 2)} × ${H.f(N, 3)} × ${H.f(140 * KEV, 3)} = ${H.f(E, 3)} J`, `<i>H</i> = <i>w</i><sub>R</sub>·<i>E</i>/<i>m</i> = ${H.f(E, 3)} / ${m} = ${H.f(Hs, 3)} Sv`]) }; } });

add([3, 4], { id: 'k-jodium-schildklier', titel: 'Dosis in de schildklier door jodium-131', gen(H) {
    const A0 = H.kies([2.0, 4.0, 5.0, 8.0]), m = H.kies([15, 20, 25]), dagen = H.kies([4, 8, 16]), Eb = 0.19;
    const th = 8.0 * 86400, N0 = A0 * 1e6 * th / Math.LN2, Nv = N0 * (1 - Math.pow(0.5, dagen / 8.0)), E = Nv * Eb * 1.602e-13, D = E / (m / 1000);
    return { tekst: `In de schildklier (${m} g) van een patiënt zit ${kom(A0.toFixed(1))} MBq jodium-131 (halveringstijd 8,0 dagen). Bij elk verval wordt gemiddeld 0,19 MeV aan β-energie in de schildklier geabsorbeerd. Voor het aantal kernen geldt <i>A</i> = ln(2)·<i>N</i>/<i>t</i>½.<br>Bereken de geabsorbeerde dosis in de schildklier in de eerste ${dagen} dagen.`, antw: D, dim: 'Dg', sig: 2, eenheid: 'Gy',
      valk: [[N0 * Eb * 1.602e-13 / (m / 1000), 'Dat is de dosis als álle kernen vervallen. In ' + dagen + ' dagen vervalt maar een deel.'], [Nv * Eb * 1.602e-13 / m, 'Reken de massa om naar kg.']],
      uitleg: H.uitw([`<i>A</i>₀ = ${kom(A0.toFixed(1))} MBq, <i>t</i>½ = 8,0 d = ${H.f(th, 3)} s`, `<i>E</i> per verval = 0,19 MeV, <i>m</i> = ${m} g`], '<i>D</i>', [`<i>N</i>₀ = <i>A</i>₀<i>t</i>½/ln 2 = ${H.f(N0, 3)}`, `Over na ${dagen} d: (½)^(${dagen}/8,0) = ${H.f(Math.pow(0.5, dagen / 8.0), 3)} → vervallen: ${H.f(Nv, 3)} kernen`, `<i>E</i> = ${H.f(Nv, 3)} × 0,19 × 1,602·10⁻¹³ = ${H.f(E, 3)} J`, `<i>D</i> = <i>E</i>/<i>m</i> = ${H.f(E, 3)} / ${H.f(m / 1000, 2)} = ${H.f(D, 3)} Gy`]) }; } });

add([3, 4], { id: 'k-besmet-tracer', type: 'twee', v: 'Een patiënt heeft een PET-tracer ingespoten gekregen en gaat daarna naar huis.<br><b>Is de patiënt besmet of bestraald?</b>',
  o1: ['Besmet', 'Alleen bestraald', 'Geen van beide'], a1: 0,
  o2: ['De radioactieve stof zit ín het lichaam en blijft straling uitzenden tot hij vervallen of uit het lichaam is', 'De patiënt is van buitenaf bestraald door de scanner; zodra de scan klaar is, is alle straling meteen weg', 'De stof is ingespoten en dus geen besmetting; je bent pas besmet als er radioactieve stof op je huid zit'], a2: 0,
  fb1: [null, 'Bestraling stopt zodra de bron weg is; deze bron zit in de patiënt.', 'Er zit nog een radioactieve stof in het lichaam.'],
  uitleg: 'Besmetting: de radioactieve stof zit op of in het lichaam. Bij een tracer gaat de bestraling (van binnenuit) door tot de stof vervallen is; daarom zijn korte halveringstijden gekozen.' });

window.COMBI.v5h12 = L;
})();
