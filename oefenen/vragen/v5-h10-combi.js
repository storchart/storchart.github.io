/* Individueel oefenen – Combineren VWO 5 · H10 Magnetische velden, sinds 16 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §10.1 + §10.2', '§10.1 t/m §10.3' en '§10.1 t/m §10.4' van; de engine verdeelt de paragrafen evenredig.
   Niveau zoals Rekenen – gevorderd. Zoals in de paragrafen: μ₀ en e zoekt de leerling op in BiNaS 7A; B = μ₀I/(2πr),
   B = μ₀NI/l en U_ind = N·ΔΦ/Δt staan in de vraag. Geen opgaven uit de toets (v5-h10-toets.js) hergebruikt.
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const MU0 = 1.2566e-6, EL = 1.602e-19, RAD = Math.PI / 180;
const FD = '<i>B</i> = μ₀·<i>I</i>/(2π<i>r</i>)', FS = '<i>B</i> = μ₀·<i>N</i>·<i>I</i>/<i>l</i>', FU = '<i>U</i><sub>ind</sub> = <i>N</i>·ΔΦ/Δ<i>t</i>';
const MU = 'Zoek μ₀ op in BiNaS tabel 7A.', EB = 'Zoek de lading op in BiNaS tabel 7A.';
const LET = t => `<span class="let">${t}</span>`;
/* aardmagnetisch veld in Nederland: B in µT (2 sig) en inclinatie in graden */
const aarde = H => ({ B: H.n(46, 52, 2), i: H.int(64, 69) });

const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §10.1 + §10.2: aardveld en elektromagneten ═══════════ */
add([1, 2], { id: 'k-draad-kompas-hoek', titel: 'Kompas onder een stroomdraad', gen(H) {
    const a = aarde(H), I = H.n(2.0, 20, 2), r = H.int(2, 15), Bh = a.B.v * 1e-6 * Math.cos(a.i * RAD), Bd = MU0 * I.v / (2 * Math.PI * r / 100), hoek = Math.atan(Bd / Bh) / RAD, sig = 2;
    return { tekst: `Een lange horizontale draad loopt van zuid naar noord. ${r} cm onder de draad ligt een kompas. Op die plek is het aardmagnetisch veld ${a.B.t} µT, met een inclinatie (hoek met de horizon) van ${a.i}°. Je zet een stroom van ${I.t} A door de draad. Voor de magnetische inductie rond een lange rechte draad geldt ${FD}. ${MU}<br>Bereken over hoeveel graden de kompasnaald draait.`, antw: hoek, dim: 'hoek', sig, eenheid: '°',
      uitleg: H.uitw([`<i>B</i><sub>aarde</sub> = ${a.B.t} µT, inclinatie ${a.i}°`, `<i>I</i> = ${I.t} A, <i>r</i> = ${H.f(r / 100, 2)} m`], 'draaiingshoek α', [`Het kompas voelt alleen de horizontale component: <i>B</i><sub>h</sub> = ${a.B.t} × cos ${a.i}° = ${H.f(Bh * 1e6, 3)} µT (naar het noorden)`, `Draad: <i>B</i> = 1,2566·10⁻⁶ × ${I.t} / (2π × ${H.f(r / 100, 2)}) = ${H.f(Bd * 1e6, 3)} µT (oost-west, loodrecht op <i>B</i><sub>h</sub>)`, `tan α = ${H.f(Bd * 1e6, 3)} / ${H.f(Bh * 1e6, 3)} → α = ${H.f(hoek, 3)}°`, LET('Gebruik niet het hele aardveld: de verticale component draait de naald niet.')]) }; } });

add([1, 2], { id: 'k-draad-kompas-stroom', titel: 'Stroom uit de draaiing van een kompas', gen(H) {
    const a = aarde(H), hoek = H.int(10, 70), r = H.int(2, 15), Bh = a.B.v * 1e-6 * Math.cos(a.i * RAD), Bd = Bh * Math.tan(hoek * RAD), I = Bd * 2 * Math.PI * (r / 100) / MU0, sig = 2;
    return { tekst: `Een lange horizontale draad loopt van zuid naar noord. ${r} cm onder de draad ligt een kompas. Het aardmagnetisch veld is daar ${a.B.t} µT, met een inclinatie van ${a.i}°. Als er stroom door de draad loopt, draait de kompasnaald ${hoek}°. Voor de magnetische inductie rond een lange rechte draad geldt ${FD}. ${MU}<br>Bereken de stroomsterkte in de draad.`, antw: I, dim: 'Ia', sig, eenheid: 'A',
      uitleg: H.uitw([`<i>B</i><sub>aarde</sub> = ${a.B.t} µT, inclinatie ${a.i}°`, `α = ${hoek}°, <i>r</i> = ${H.f(r / 100, 2)} m`], '<i>I</i>', [`<i>B</i><sub>h</sub> = ${a.B.t} × cos ${a.i}° = ${H.f(Bh * 1e6, 3)} µT`, `<i>B</i><sub>draad</sub> = <i>B</i><sub>h</sub>·tan α = ${H.f(Bh * 1e6, 3)} × tan ${hoek}° = ${H.f(Bd * 1e6, 3)} µT`, `<i>I</i> = 2π<i>rB</i>/μ₀ = 2π × ${H.f(r / 100, 2)} × ${H.f(Bd, 3)} / 1,2566·10⁻⁶ = ${H.f(I, 3)} A`]) }; } });

add([1, 2], { id: 'k-spoel-opheffen', titel: 'Een spoel heft het aardveld op', gen(H) {
    const a = aarde(H), N = H.int(10, 60) * 10, l = H.int(20, 60), Bv = a.B.v * 1e-6 * Math.sin(a.i * RAD), I = Bv * (l / 100) / (MU0 * N), sig = 2;
    return { tekst: `Een lange spoel (${N} windingen, lengte ${l} cm) staat rechtop, met de as verticaal. Het aardmagnetisch veld is ${a.B.t} µT met een inclinatie van ${a.i}°. Je wilt dat de verticale component van het aardveld in de spoel precies wordt opgeheven. Voor een lange spoel geldt ${FS}. ${MU}<br>Bereken de stroomsterkte die daarvoor nodig is.`, antw: I, dim: 'Ia', sig, eenheid: 'mA',
      uitleg: H.uitw([`<i>B</i><sub>aarde</sub> = ${a.B.t} µT, inclinatie ${a.i}°`, `<i>N</i> = ${N}, <i>l</i> = ${H.f(l / 100, 2)} m`], '<i>I</i>', [`<i>B</i><sub>v</sub> = ${a.B.t} × sin ${a.i}° = ${H.f(Bv * 1e6, 3)} µT`, `Spoel: μ₀<i>NI</i>/<i>l</i> = <i>B</i><sub>v</sub> → <i>I</i> = <i>B</i><sub>v</sub><i>l</i>/(μ₀<i>N</i>) = ${H.f(Bv, 3)} × ${H.f(l / 100, 2)} / (1,2566·10⁻⁶ × ${N}) = ${H.f(I, 3)} A`]) }; } });

add([1, 2], { id: 'k-spijker', type: 'twee', v: 'Een ijzeren spijker hangt onder een elektromagneet (spoel met stroom). Je keert de stroomrichting in de spoel om.<br><b>Wat gebeurt er met de spijker?</b>',
  o1: ['Hij blijft hangen', 'Hij valt, want de polen zijn omgedraaid', 'Hij wordt afgestoten'], a1: 0,
  fb1: [null, 'De spijker is geen permanente magneet.', 'IJzer wordt door elke pool aangetrokken.'],
  o2: ['De polen van de spoel draaien om, maar door influentie richten de elementaire magneetjes van de spijker zich opnieuw', 'De polen van de spoel draaien om, maar de spijker houdt zijn oude magnetisme: nu staan er gelijke polen tegenover elkaar', 'De polen van de spoel draaien niet om: de stroomrichting heeft bij een spoel alleen invloed op de sterkte van het veld', 'De spijker is zelf geladen'], a2: 0,
  fb2: [null, 'Zacht ijzer verliest zijn magnetisme snel en wordt opnieuw gemagnetiseerd.', 'De polen draaien wél om.', 'Het gaat om magnetisme, niet om lading.'],
  uitleg: 'Omgekeerde stroom → omgekeerde polen van de spoel (§10.2). De spijker wordt door influentie steeds zó gemagnetiseerd dat er een tegengestelde pool naar de spoel wijst (§10.1): hij blijft aangetrokken.' });

/* ═══════════ §10.3 erbij: lorentzkracht ═══════════ */
add([1, 3], { id: 'k-kabel-aardveld', titel: 'Lorentzkracht van het aardveld op een kabel', gen(H) {
    const a = aarde(H), I = H.int(2, 20) * 100, l = H.int(10, 50) * 10, ns = H.kies([true, false]), sig = 2;
    const Bp = a.B.v * 1e-6 * (ns ? Math.sin(a.i * RAD) : 1), F = Bp * I * l;
    return { tekst: `Een horizontale hoogspanningskabel loopt van ${ns ? 'zuid naar noord' : 'west naar oost'}. Er loopt een stroom van ${I} A door. Het aardmagnetisch veld is ${a.B.t} µT met een inclinatie van ${a.i}° (de veldlijnen wijzen naar het noorden en schuin omlaag).<br>Bereken de grootte van de lorentzkracht op een stuk kabel van ${l} m tussen twee masten.`, antw: F, dim: 'F', sig, eenheid: 'N',
      uitleg: H.uitw([`<i>B</i> = ${a.B.t} µT, inclinatie ${a.i}°`, `<i>I</i> = ${I} A, <i>l</i> = ${l} m`], '<i>F</i><sub>L</sub>', (ns ? [`De horizontale component wijst langs de kabel en geeft geen kracht`, `Alleen de verticale component telt: <i>B</i><sub>v</sub> = ${a.B.t} × sin ${a.i}° = ${H.f(Bp * 1e6, 3)} µT`] : [`Beide componenten (noord en omlaag) staan loodrecht op een oost-west-kabel: het hele veld telt, <i>B</i><sub>⊥</sub> = ${a.B.t} µT`]).concat([`<i>F</i> = <i>B</i><sub>⊥</sub>·<i>I</i>·<i>l</i> = ${H.f(Bp, 3)} × ${I} × ${l} = ${H.f(F, 3)} N`])) }; } });

add([1, 3], { id: 'k-proton-aardveld', titel: 'Proton uit de ruimte in het aardveld', gen(H) {
    const a = aarde(H), v = H.n(1.0, 9.0, 2), Bh = a.B.v * 1e-6 * Math.cos(a.i * RAD), F = Bh * EL * v.v * 1e6, sig = 2;
    return { tekst: `Een proton uit de ruimte komt met ${v.t}·10⁶ m s⁻¹ <b>recht naar beneden</b> boven Nederland. Het aardmagnetisch veld is daar ${a.B.t} µT met een inclinatie van ${a.i}°. ${EB}<br>Bereken de grootte van de lorentzkracht op het proton.`, antw: F, dim: 'F', sig, eenheid: 'N',
      uitleg: H.uitw([`<i>B</i> = ${a.B.t} µT, inclinatie ${a.i}°`, `<i>v</i> = ${v.t}·10⁶ m s⁻¹, <i>q</i> = 1,602·10⁻¹⁹ C`], '<i>F</i><sub>L</sub>', [`De verticale component is evenwijdig aan <i>v</i> en geeft geen kracht`, `<i>B</i><sub>h</sub> = ${a.B.t} × cos ${a.i}° = ${H.f(Bh * 1e6, 3)} µT`, `<i>F</i> = <i>B</i><sub>h</sub>·<i>q</i>·<i>v</i> = ${H.f(Bh, 3)} × 1,602·10⁻¹⁹ × ${H.f(v.v * 1e6, 2)} = ${H.f(F, 3)} N`]) }; } });

add([1, 3], { id: 'k-elektron-noord', type: 'twee', v: 'Boven Nederland beweegt een elektron horizontaal naar het noorden.<br><b>Ondervindt het een lorentzkracht door het aardmagnetisch veld?</b>',
  o1: ['Ja', 'Nee'], a1: 0, fb1: [null, 'Kijk naar de richting van de veldlijnen van de aarde in Nederland.'],
  o2: ['De veldlijnen wijzen in Nederland schuin omlaag: de verticale component staat loodrecht op de snelheid', 'De veldlijnen wijzen naar het noorden: het elektron beweegt evenwijdig aan het veld, dus geen kracht', 'Een elektron heeft geen massa, dus geen kracht', 'De lorentzkracht werkt alleen op stroomdraden: op een los bewegend elektron werkt een elektrische kracht'], a2: 0,
  fb2: [null, 'Alleen de horizontale component wijst naar het noorden; er is ook een grote verticale component.', 'Het gaat om de lading, niet om de massa.', 'Ook bewegende geladen deeltjes: <i>F</i> = <i>Bqv</i>.'],
  uitleg: 'Het aardveld heeft in Nederland een inclinatie van ongeveer 67° (§10.1). De horizontale component is evenwijdig aan <i>v</i>, maar de verticale component staat er loodrecht op: <i>F</i><sub>L</sub> = <i>B</i><sub>v</sub><i>qv</i> (§10.3).' });

add([2, 3], { id: 'k-elektron-draad', titel: 'Elektron naast een stroomdraad', gen(H) {
    const I = H.n(2.0, 30, 2), r = H.n(1.0, 9.0, 2), v = H.n(1.0, 9.0, 2), B = MU0 * I.v / (2 * Math.PI * r.v / 1000), F = B * EL * v.v * 1e6, sig = 2;
    return { tekst: `Een elektron beweegt met ${v.t}·10⁶ m s⁻¹ evenwijdig aan een lange rechte draad, op ${r.t} mm van de draad. Door de draad loopt een stroom van ${I.t} A. Voor de magnetische inductie rond een lange rechte draad geldt ${FD}. ${MU} ${EB}<br>Bereken de grootte van de lorentzkracht op het elektron.`, antw: F, dim: 'F', sig, eenheid: 'N',
      uitleg: H.uitw([`<i>I</i> = ${I.t} A, <i>r</i> = ${H.f(r.v / 1000, 2)} m`, `<i>v</i> = ${v.t}·10⁶ m s⁻¹, <i>q</i> = 1,602·10⁻¹⁹ C`], '<i>F</i><sub>L</sub>', [`<i>B</i> = 1,2566·10⁻⁶ × ${I.t} / (2π × ${H.f(r.v / 1000, 2)}) = ${H.f(B, 3)} T`, `De veldlijnen zijn cirkels om de draad: ze staan loodrecht op <i>v</i>`, `<i>F</i> = <i>Bqv</i> = ${H.f(B, 3)} × 1,602·10⁻¹⁹ × ${H.f(v.v * 1e6, 2)} = ${H.f(F, 3)} N`]) }; } });

add([2, 3], { id: 'k-draad-in-spoel', titel: 'Draad dwars door een spoel', gen(H) {
    const N = H.int(20, 100) * 10, l = H.int(20, 60), I1 = H.n(0.50, 5.0, 2), I2 = H.n(1.0, 10, 2), dw = H.int(3, 10), B = MU0 * N * I1.v / (l / 100), F = B * I2.v * dw / 100, sig = 2;
    return { tekst: `Een lange spoel heeft ${N} windingen, een lengte van ${l} cm en een diameter van ${dw} cm. Door de spoel loopt ${I1.t} A. Dwars door het midden van de spoel, loodrecht op de as, loopt een rechte draad met een stroom van ${I2.t} A. Voor een lange spoel geldt ${FS}. ${MU}<br>Bereken de lorentzkracht op het stuk draad binnen de spoel.`, antw: F, dim: 'F', sig, eenheid: 'mN',
      uitleg: H.uitw([`<i>N</i> = ${N}, <i>l</i> = ${H.f(l / 100, 2)} m, <i>I</i><sub>spoel</sub> = ${I1.t} A`, `<i>I</i><sub>draad</sub> = ${I2.t} A, lengte in het veld = ${H.f(dw / 100, 2)} m`], '<i>F</i><sub>L</sub>', [`<i>B</i> = μ₀<i>NI</i>/<i>l</i> = 1,2566·10⁻⁶ × ${N} × ${I1.t} / ${H.f(l / 100, 2)} = ${H.f(B, 3)} T`, `Het veld is homogeen en loopt langs de as, dus loodrecht op de draad`, `<i>F</i> = <i>BIl</i> = ${H.f(B, 3)} × ${I2.t} × ${H.f(dw / 100, 2)} = ${H.f(F, 3)} N`, LET('Voor <i>l</i> in <i>F</i> = <i>BIl</i> gebruik je het stuk draad in het veld: de diameter van de spoel.')]) }; } });

add([2, 3], { id: 'k-twee-draden', type: 'twee', v: 'Twee lange evenwijdige draden hangen naast elkaar. Door beide loopt een stroom in <b>dezelfde</b> richting.<br><b>Wat doen de draden?</b>',
  o1: ['Ze trekken elkaar aan', 'Ze stoten elkaar af', 'Er werkt geen kracht tussen de draden'], a1: 0,
  fb1: [null, 'Gebruik de rechterhandregel en dan de linkerhandregel.', 'Elke draad zit in het veld van de andere.'],
  o2: ['Draad 1 maakt een veld rond zich; de linkerhandregel geeft voor draad 2 daarin een kracht naar draad 1', 'Draad 1 maakt een veld rond zich; gelijke stromen stoten elkaar daarin af, net als gelijke ladingen', 'De velden van beide draden zijn even sterk en heffen elkaar overal op; er blijft dus geen kracht over', 'Stroomdraden zijn ongeladen, dus er werkt geen kracht'], a2: 0,
  fb2: [null, 'Bij stromen is het andersom: gelijke richting trekt aan.', 'Alleen tussen de draden zijn de velden tegengesteld; bij de andere draad niet.', 'De lorentzkracht werkt op stroom, niet op lading.'],
  uitleg: 'Het veld van draad 1 (§10.2) staat bij draad 2 loodrecht op de stroom. De linkerhandregel (§10.3) geeft een kracht naar draad 1. Andersom ook: de draden trekken elkaar aan.' });

/* ═══════════ §10.4 erbij: inductie ═══════════ */
add([1, 4], { id: 'k-ring-omdraaien', titel: 'Een spoel omdraaien in het aardveld', gen(H) {
    const a = aarde(H), N = H.int(5, 40) * 10, d = H.int(10, 40), t = H.n(0.10, 0.50, 2), A = Math.PI * (d / 200) ** 2, Bv = a.B.v * 1e-6 * Math.sin(a.i * RAD), dPhi = 2 * Bv * A, U = N * dPhi / t.v, sig = 2;
    return { tekst: `Een platte spoel met ${N} windingen en een diameter van ${d} cm ligt plat op tafel. Het aardmagnetisch veld is ${a.B.t} µT met een inclinatie van ${a.i}°. Je draait de spoel in ${t.t} s om (ondersteboven). Voor de gemiddelde inductiespanning geldt ${FU}.<br>Bereken de gemiddelde inductiespanning.`, antw: U, dim: 'U', sig, eenheid: H.kies(['mV', 'µV']),
      uitleg: H.uitw([`<i>B</i> = ${a.B.t} µT, inclinatie ${a.i}°`, `<i>N</i> = ${N}, <i>A</i> = π × (${H.f(d / 200, 2)})² = ${H.f(A, 3)} m², Δ<i>t</i> = ${t.t} s`], '<i>U</i><sub>ind</sub>', [`Door een liggende spoel gaat alleen de verticale component: <i>B</i><sub>v</sub> = ${a.B.t} × sin ${a.i}° = ${H.f(Bv * 1e6, 3)} µT`, `Φ = <i>B</i><sub>v</sub><i>A</i> = ${H.f(Bv * A, 3)} Wb; na omdraaien −Φ, dus ΔΦ = 2Φ = ${H.f(dPhi, 3)} Wb`, `<i>U</i> = ${N} × ${H.f(dPhi, 3)} / ${t.t} = ${H.f(U, 3)} V`, LET('Omdraaien keert de flux om: de verandering is 2Φ.')]) }; } });

add([1, 4], { id: 'k-spoel-kwartslag', titel: 'Een staande spoel een kwartslag draaien', gen(H) {
    const a = aarde(H), N = H.int(10, 50) * 10, z = H.int(10, 30), t = H.n(0.10, 0.80, 2), A = (z / 100) ** 2, Bh = a.B.v * 1e-6 * Math.cos(a.i * RAD), U = N * Bh * A / t.v, sig = 2;
    return { tekst: `Een vierkante spoel (${N} windingen, zijde ${z} cm) staat rechtop, met zijn vlak loodrecht op de noord-zuidrichting. Het aardmagnetisch veld is ${a.B.t} µT met een inclinatie van ${a.i}°. Je draait de spoel in ${t.t} s een kwartslag om een verticale as, zodat het vlak van de spoel noord-zuid staat. Voor de gemiddelde inductiespanning geldt ${FU}.<br>Bereken de gemiddelde inductiespanning.`, antw: U, dim: 'U', sig, eenheid: H.kies(['mV', 'µV']),
      uitleg: H.uitw([`<i>B</i> = ${a.B.t} µT, inclinatie ${a.i}°`, `<i>N</i> = ${N}, <i>A</i> = ${H.f(A, 3)} m², Δ<i>t</i> = ${t.t} s`], '<i>U</i><sub>ind</sub>', [`Door een staande spoel gaat alleen de horizontale component: <i>B</i><sub>h</sub> = ${a.B.t} × cos ${a.i}° = ${H.f(Bh * 1e6, 3)} µT`, `Begin: Φ = <i>B</i><sub>h</sub><i>A</i> = ${H.f(Bh * A, 3)} Wb; eind: Φ = 0 (veld langs het vlak)`, `<i>U</i> = ${N} × ${H.f(Bh * A, 3)} / ${t.t} = ${H.f(U, 3)} V`]) }; } });

add([2, 4], { id: 'k-draad-winding', titel: 'Stroom uitschakelen naast een winding', gen(H) {
    const I = H.n(5.0, 50, 2), r = H.int(5, 20), z = H.n(1.0, 3.0, 2), N = H.int(10, 100) * 10, t = H.n(1.0, 9.0, 2), B = MU0 * I.v / (2 * Math.PI * r / 100), A = (z.v / 100) ** 2, U = N * B * A / (t.v / 1000), sig = 2;
    return { tekst: `Een klein vierkant spoeltje (${N} windingen, zijde ${z.t} cm) ligt naast een lange rechte draad, op ${r} cm afstand. Het vlak van het spoeltje en de draad liggen in hetzelfde vlak. Door de draad loopt ${I.t} A. Je schakelt de stroom in ${t.t} ms uit. Voor de draad geldt ${FD}; het veld is over het kleine spoeltje vrijwel constant. Voor de inductiespanning geldt ${FU}. ${MU}<br>Bereken de gemiddelde inductiespanning over het spoeltje.`, antw: U, dim: 'U', sig, eenheid: 'mV',
      uitleg: H.uitw([`<i>I</i> = ${I.t} A, <i>r</i> = ${H.f(r / 100, 2)} m`, `<i>N</i> = ${N}, <i>A</i> = ${H.f(A, 3)} m², Δ<i>t</i> = ${H.f(t.v / 1000, 2)} s`], '<i>U</i><sub>ind</sub>', [`<i>B</i> = 1,2566·10⁻⁶ × ${I.t} / (2π × ${H.f(r / 100, 2)}) = ${H.f(B, 3)} T (loodrecht op het vlak)`, `Φ = <i>BA</i> = ${H.f(B * A, 3)} Wb → 0, dus ΔΦ = ${H.f(B * A, 3)} Wb`, `<i>U</i> = ${N} × ${H.f(B * A, 3)} / ${H.f(t.v / 1000, 2)} = ${H.f(U, 3)} V`]) }; } });

add([2, 4], { id: 'k-springende-ring', type: 'twee', v: 'Om de bovenkant van een rechtopstaande spoel met ijzeren kern ligt een losse aluminium ring. Je schakelt de stroom door de spoel in.<br><b>Wat doet de ring?</b>',
  o1: ['Hij springt omhoog', 'Hij wordt naar beneden getrokken', 'Er gebeurt niets, want aluminium is niet magnetisch'], a1: 0,
  fb1: [null, 'De inductiestroom werkt de verandering tegen.', 'Er ontstaat wél een inductiestroom in de ring.'],
  o2: ['De flux door de ring neemt toe; de inductiestroom werkt dat tegen, met een gelijke pool tegenover de spoel', 'De spoel wordt een elektromagneet; die trekt metalen zoals aluminium aan, dus wordt de ring vastgehouden', 'De flux door de ring neemt toe; de inductiestroom versterkt dat, met een ongelijke pool tegenover de spoel', 'Een ring zonder stroombron kan geen magneet worden'], a2: 0,
  fb2: [null, 'Aluminium is geen ferromagnetisch metaal.', 'Het is andersom: de inductiestroom werkt de verandering tegen.', 'De inductiestroom maakt de ring wél tijdelijk tot een magneet.'],
  uitleg: 'Inschakelen: het veld van de spoel (§10.2) groeit, dus de flux door de ring neemt toe. De inductiestroom (§10.4) maakt een veld dat de toename tegenwerkt: de ring wordt een magneet met een gelijke pool tegenover de spoel en wordt afgestoten.' });

add([3, 4], { id: 'k-staaf-rails', titel: 'Staaf over rails in een magnetisch veld', gen(H) {
    const B = H.n(0.10, 0.80, 2), l = H.int(10, 50), v = H.n(0.50, 5.0, 2), R = H.n(0.20, 5.0, 2), U = B.v * (l / 100) * v.v, I = U / R.v, F = B.v * I * (l / 100), vraag = H.kies(['F', 'F', 'I']), sig = 2;
    return { tekst: `Een metalen staaf ligt dwars over twee evenwijdige horizontale rails die ${l} cm uit elkaar liggen. Er staat een verticaal homogeen magnetisch veld van ${B.t} T. De rails zijn aan één kant verbonden door een weerstand van ${R.t} Ω; de rest van de kring heeft geen weerstand. Je trekt de staaf met een constante snelheid van ${v.t} m s⁻¹ over de rails. Voor de inductiespanning geldt ${FU}.<br>Bereken ${vraag === 'F' ? 'de lorentzkracht die de staaf afremt' : 'de inductiestroom'}.`, antw: vraag === 'F' ? F : I, dim: vraag === 'F' ? 'F' : 'Ia', sig, eenheid: vraag === 'F' ? 'mN' : 'mA',
      uitleg: H.uitw([`<i>B</i> = ${B.t} T, <i>l</i> = ${H.f(l / 100, 2)} m, <i>v</i> = ${v.t} m s⁻¹`, `<i>R</i> = ${R.t} Ω, <i>N</i> = 1`], vraag === 'F' ? '<i>F</i><sub>L</sub>' : '<i>I</i>', [`In 1 s groeit het oppervlak van de kring met <i>l</i>·<i>v</i>: ΔΦ/Δ<i>t</i> = <i>B</i>·<i>l</i>·<i>v</i> = ${B.t} × ${H.f(l / 100, 2)} × ${v.t} = ${H.f(U, 3)} Wb s⁻¹`, `<i>U</i><sub>ind</sub> = ${H.f(U, 3)} V`, `<i>I</i> = <i>U</i>/<i>R</i> = ${H.f(U, 3)} / ${R.t} = ${H.f(I, 3)} A`].concat(vraag === 'F' ? [`<i>F</i> = <i>BIl</i> = ${B.t} × ${H.f(I, 3)} × ${H.f(l / 100, 2)} = ${H.f(F, 3)} N (tegen de beweging in)`] : [])) }; } });

add([3, 4], { id: 'k-luidspreker-microfoon', type: 'twee', v: 'Je sluit een luidspreker aan op een gevoelige spanningsmeter en praat ertegen.<br><b>Meet je een spanning?</b>',
  o1: ['Ja', 'Nee'], a1: 0, fb1: [null, 'Denk aan wat er met de spoel van de luidspreker gebeurt.'],
  o2: ['Het geluid laat de spoel trillen in het veld van de magneet; de flux verandert, dus ontstaat er inductiespanning', 'De lorentzkracht op de spoel maakt een spanning', 'Een luidspreker zet alleen elektrische energie om in geluid; zonder stroom door de spoel gebeurt er dus helemaal niets', 'De magneet in de luidspreker levert zelf een wisselspanning; het geluid van je stem maakt die alleen wat groter'], a2: 0,
  fb2: [null, 'De lorentzkracht hoort bij de luidspreker als je er stroom door stuurt; hier gaat het andersom.', 'Zonder stroom kan de spoel wél bewegen, door het geluid.', 'Een stilstaande magneet geeft geen veranderende flux.'],
  uitleg: 'Een luidspreker zet stroom om in beweging via de lorentzkracht (§10.3). Andersom werkt hij als microfoon: de bewegende spoel in het magneetveld geeft een veranderende flux en dus een inductiespanning (§10.4).' });

add([3, 4], { id: 'k-magneet-buis', type: 'twee', v: 'Je laat een sterke magneet vallen door een koperen buis en door een even lange plastic buis.<br><b>Wat zie je?</b>',
  o1: ['In de koperen buis valt hij veel langzamer', 'In beide buizen valt hij even snel', 'In de koperen buis valt hij veel sneller'], a1: 0,
  fb1: [null, 'Koper is niet magnetisch, maar er gebeurt wel iets.', 'Er werkt juist een remmende kracht.'],
  o2: ['De vallende magneet wekt inductiestromen op in het koper; die oefenen een remmende kracht uit op de magneet', 'Koper is een metaal en trekt de magneet aan; daardoor schuurt de magneet langs de wand en wordt hij afgeremd', 'Plastic is ruwer dan koper; in de plastic buis wordt de magneet daardoor afgeremd door wrijving met de wand', 'De zwaartekracht is in een koperen buis kleiner'], a2: 0,
  fb2: [null, 'Koper is niet ferromagnetisch.', 'Wrijving is in beide buizen klein.', 'De zwaartekracht is overal gelijk.'],
  uitleg: 'Inductie (§10.4): de flux door elke ring van het koper verandert, dus er lopen inductiestromen. Op die stromen werkt in het veld van de magneet een lorentzkracht (§10.3); de magneet ondervindt een even grote kracht omhoog. In plastic lopen geen stromen.' });

window.COMBI.v5h10 = L;
})();
