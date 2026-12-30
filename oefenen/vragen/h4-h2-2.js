/* Individueel oefenen – HAVO 4 · H2 Elektriciteit · §2.2 De wet van Ohm
   Bron: Polaris natuurkunde havo 4, blz. 48–53. Gebruikt window.H4H2 uit h4-h2-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const E = 1.602e-19;
const S = window.H4H2;
/* (I,U)-kromme van een lampje: I = Imax·tanh(U/U0); helling in de oorsprong = Imax/U0 → R(0) = U0/Imax */
const lampPunten = (Imax, U0, Umax) => { const p = []; for (let i = 0; i <= 60; i++) { const U = Umax * i / 60; p.push([U, Imax * Math.tanh(U / U0)]); } return p; };

window.OEFENSETS['h4h2-2'] = {
  titel: '§2.2 De wet van Ohm',
  boek: 'Polaris havo 4, §2.2 (blz. 48–49)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Weerstand, U = IR, ohmse en niet-ohmse weerstanden, (I,U)-diagram.',
    items: [
    { id: 't01', v: 'Wat betekent het dat een apparaat een <b>kleine</b> weerstand heeft?', o: ['De stroom gaat er gemakkelijk doorheen', 'De stroom gaat er moeilijk doorheen', 'Er staat weinig spanning over', 'Het apparaat zet weinig energie om'], a: 0, fb: [null, 'Dat is een grote weerstand.', 'De spanning hangt van de bron af.', 'Bij gelijke spanning zet het juist meer energie om (meer stroom).'], uitleg: 'Een kleine weerstand laat de stroom gemakkelijk door: bij dezelfde spanning loopt er een grote stroom.' },
    { id: 't02', v: 'Met welk symbool geef je de grootheid weerstand aan?', o: ['<i>R</i>', '<i>W</i>', '<i>Ω</i>', '<i>U</i>'], a: 0, fb: [null, 'W is de eenheid watt.', 'Ω is de eenheid, niet het symbool van de grootheid.', 'U is de spanning.'], uitleg: 'Weerstand: symbool <i>R</i>, eenheid ohm (Ω).' },
    { id: 't03', v: 'Wat is de eenheid van weerstand?', o: ['ohm (Ω)', 'volt (V)', 'ampère (A)', 'watt (W)'], a: 0, uitleg: 'De eenheid van weerstand is de ohm, Ω.' },
    { id: 't04', v: 'Welke formule geeft het verband tussen spanning, stroomsterkte en weerstand?', o: ['<i>U</i> = <i>I</i>·<i>R</i>', '<i>U</i> = <i>I</i>/<i>R</i>', '<i>U</i> = <i>R</i>/<i>I</i>', '<i>R</i> = <i>U</i>·<i>I</i>'], a: 0, fb: [null, 'Dan zou de spanning kleiner worden bij een grotere weerstand.', 'Omgedraaid.', 'Dat geeft geen weerstand.'], uitleg: '<i>U</i> = <i>IR</i> met <i>U</i> in V, <i>I</i> in A en <i>R</i> in Ω.' },
    { id: 't05', v: 'Hoe bereken je de weerstand als je <i>U</i> en <i>I</i> weet?', o: ['<i>R</i> = <i>U</i>/<i>I</i>', '<i>R</i> = <i>I</i>/<i>U</i>', '<i>R</i> = <i>U</i>·<i>I</i>', '<i>R</i> = <i>U</i> − <i>I</i>'], a: 0, uitleg: '<i>U</i> = <i>IR</i> → <i>R</i> = <i>U</i>/<i>I</i>.' },
    { id: 't06', v: 'Hoe bereken je de stroomsterkte als je <i>U</i> en <i>R</i> weet?', o: ['<i>I</i> = <i>U</i>/<i>R</i>', '<i>I</i> = <i>R</i>/<i>U</i>', '<i>I</i> = <i>U</i>·<i>R</i>', '<i>I</i> = <i>Q</i>·<i>R</i>'], a: 0, uitleg: '<i>U</i> = <i>IR</i> → <i>I</i> = <i>U</i>/<i>R</i>.' },
    { id: 't07', v: 'Wat zegt de wet van Ohm?', o: ['Bij een constante weerstand is de stroomsterkte recht evenredig met de spanning', 'De weerstand van een component is altijd constant, welke spanning er ook op staat', 'Bij een constante weerstand is de stroomsterkte omgekeerd evenredig met de spanning', 'De spanning is overal in de kring gelijk'], a: 0, fb: [null, 'Niet elke component heeft een constante weerstand (lampje).', 'Juist recht evenredig.', 'Dat is iets anders.'], uitleg: 'Wet van Ohm: is <i>R</i> constant, dan zijn <i>U</i> en <i>I</i> recht evenredig.' },
    { id: 't08', v: 'Wat is een ohmse weerstand?', o: ['Een component waarvan de weerstand constant is', 'Een component met een weerstand van 1 Ω', 'Een component waarvan de weerstand toeneemt met de spanning', 'Elke component in een stroomkring'], a: 0, uitleg: 'Ohmse weerstand: <i>R</i> blijft gelijk, ook als de spanning verandert (bijvoorbeeld een koolweerstand).' },
    { id: 't09', v: 'Hoe ziet de grafiek van een ohmse weerstand eruit in een (<i>I</i>,<i>U</i>)-diagram?', o: ['Een rechte lijn door de oorsprong', 'Een kromme lijn die steeds vlakker wordt', 'Een horizontale lijn', 'Een rechte lijn die niet door de oorsprong gaat'], a: 0, fb: [null, 'Dat is een lampje (niet-ohms).', 'Dan zou de stroom niet van de spanning afhangen.', 'Bij 0 V loopt er geen stroom.'], uitleg: 'Recht evenredig verband → rechte lijn door (0,0).' },
    { id: 't10', v: 'Welke component is <b>geen</b> ohmse weerstand?', o: ['Een gloeilampje', 'Een koolweerstand', 'Een ohmse weerstand van 100 Ω', 'Een weerstand waarvan de grafiek recht door de oorsprong gaat'], a: 0, uitleg: 'De weerstand van een lampje neemt toe als de spanning (en temperatuur) toeneemt: niet-ohms.' },
    { id: 't11', v: 'Wat zet je in een (<i>I</i>,<i>U</i>)-diagram langs de verticale as?', o: ['De stroomsterkte <i>I</i>', 'De spanning <i>U</i>', 'De weerstand <i>R</i>', 'De tijd <i>t</i>'], a: 0, uitleg: '(<i>I</i>,<i>U</i>)-diagram: <i>I</i> verticaal, <i>U</i> horizontaal.' },
    { id: 't12', v: 'Bij een lampje lees je af: 1,0 V → 0,15 A en 2,0 V → 0,225 A. Wat concludeer je?', o: ['De weerstand van het lampje is groter geworden', 'De weerstand van het lampje is kleiner geworden', 'Het lampje is een ohmse weerstand', 'De weerstand is gelijk gebleven'], a: 0, fb: [null, 'Reken <i>R</i> = <i>U</i>/<i>I</i> bij beide uit.', 'De spanning verdubbelt, de stroom niet: niet-ohms.', 'Reken het na: 6,7 Ω en 8,9 Ω.'], uitleg: '<i>R</i> = 1,0/0,15 = 6,7 Ω en <i>R</i> = 2,0/0,225 = 8,9 Ω: de weerstand is groter geworden.' },
    { id: 't13', v: 'Wat betekent ‘recht evenredig’ voor spanning en stroomsterkte?', o: ['Wordt de spanning 2× zo groot, dan wordt de stroomsterkte ook 2× zo groot', 'Wordt de spanning 2× zo groot, dan wordt de stroomsterkte 2× zo klein', 'Spanning en stroomsterkte zijn altijd even groot', 'De stroomsterkte verandert niet'], a: 0, uitleg: 'Recht evenredig: <i>I</i>/<i>U</i> is constant; ×2 bij de ene geeft ×2 bij de andere.' },
    { id: 't14', v: 'Een schemerlamp en een bouwlamp branden op 230 V. De bouwlamp geeft veel meer licht. Wat weet je dan?', o: ['De bouwlamp heeft een kleinere weerstand', 'De bouwlamp heeft een grotere weerstand', 'Beide lampen hebben dezelfde weerstand', 'Door de schemerlamp loopt meer stroom'], a: 0, uitleg: 'Door de bouwlamp loopt een grotere stroom bij dezelfde spanning: <i>R</i> = <i>U</i>/<i>I</i> is kleiner.' },
    { id: 't15', v: 'Wat is 1 Ω in andere eenheden?', o: ['1 V A⁻¹', '1 A V⁻¹', '1 V·A', '1 J C⁻¹'], a: 0, uitleg: '<i>R</i> = <i>U</i>/<i>I</i>: 1 Ω = 1 V/A = 1 V A⁻¹.' },
    { id: 't16', v: 'Twee ohmse weerstanden staan in één (<i>I</i>,<i>U</i>)-diagram. Welke heeft de kleinste weerstand?', o: ['De weerstand met de steilste lijn', 'De weerstand met de minst steile lijn', 'De weerstand waarvan de lijn het langst is', 'Dat kun je niet zien'], a: 0, fb: [null, 'Een vlakke lijn: weinig stroom per volt, dus grote weerstand.', 'De lengte van de lijn zegt niets.', 'Je kunt het wel zien aan de steilheid.'], uitleg: 'Steiler = meer stroom bij dezelfde spanning = kleinere weerstand.' },
    { id: 't17', v: 'Welk woord hoort bij een component waarvan de grafiek in een (<i>I</i>,<i>U</i>)-diagram <b>geen</b> rechte lijn is?', o: ['Niet-ohmse weerstand', 'Ohmse weerstand', 'Koolweerstand', 'Spanningsbron'], a: 0, uitleg: 'Geen rechte lijn door de oorsprong → de weerstand is niet constant → niet-ohms.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'U = IR invullen of omschrijven, met mA, kΩ, kV en MV.',
    templates: [
    { id: 'b-R', titel: '<i>R</i> uit <i>U</i> en <i>I</i> (mA)', gen(H) {
        const U = H.n(1.5, 12, 2), I = H.n(10, 90, 2); const R = U.v / (I.v / 1000), sig = Math.min(U.s, I.s);
        return { tekst: `Een ledlampje brandt op een spanning van ${U.t} V. De stroomsterkte is ${I.t} mA.<br>Bereken de weerstand van het ledlampje.`, antw: R, dim: 'R', sig, eenheid: 'Ω',
          uitleg: H.uitw([`<i>U</i> = ${U.t} V`, `<i>I</i> = ${I.t} mA = ${H.f(I.v / 1000, I.s)} A`], '<i>R</i>', [`<i>U</i> = <i>IR</i> → <i>R</i> = <i>U</i>/<i>I</i>`, `<i>R</i> = ${U.t} / ${H.f(I.v / 1000, I.s)} = ${H.f(R, 4)} Ω`, '<span class="let">Let op: mA omrekenen naar A.</span>']) }; } },
    { id: 'b-I', titel: '<i>I</i> uit <i>U</i> en <i>R</i>', gen(H) {
        const U = H.n(1.5, 24, 2), R = H.n(5.0, 90, 2); const I = U.v / R.v, sig = Math.min(U.s, R.s);
        return { tekst: `Een ohmse weerstand van ${R.t} Ω is aangesloten op ${U.t} V.<br>Bereken de stroomsterkte door de weerstand.`, antw: I, dim: 'Ia', sig, eenheid: I < 0.5 ? H.kies(['A', 'mA']) : 'A',
          uitleg: H.uitw([`<i>U</i> = ${U.t} V`, `<i>R</i> = ${R.t} Ω`], '<i>I</i>', ['<i>I</i> = <i>U</i>/<i>R</i>', `<i>I</i> = ${U.t} / ${R.t} = ${H.f(I, 4)} A`]) }; } },
    { id: 'b-U', titel: '<i>U</i> uit <i>I</i> en <i>R</i>', gen(H) {
        const I = H.n(0.10, 2.5, 2), R = H.n(2.0, 60, 2); const U = I.v * R.v, sig = Math.min(I.s, R.s);
        return { tekst: `Door een weerstand van ${R.t} Ω loopt een stroom van ${I.t} A.<br>Bereken de spanning over de weerstand.`, antw: U, dim: 'U', sig, eenheid: 'V',
          uitleg: H.uitw([`<i>I</i> = ${I.t} A`, `<i>R</i> = ${R.t} Ω`], '<i>U</i>', [`<i>U</i> = <i>IR</i> = ${I.t} × ${R.t} = ${H.f(U, 4)} V`]) }; } },
    { id: 'b-kOhm', titel: 'Met mA en kΩ', gen(H) {
        const I = H.n(0.50, 9.0, 2), R = H.n(1.0, 47, 2); const U = I.v / 1000 * R.v * 1000, sig = Math.min(I.s, R.s);
        return { tekst: `Door een weerstand van ${R.t} kΩ loopt een stroom van ${I.t} mA.<br>Bereken de spanning over de weerstand.`, antw: U, dim: 'U', sig, eenheid: 'V',
          uitleg: H.uitw([`<i>I</i> = ${I.t} mA = ${H.f(I.v / 1000, I.s)} A`, `<i>R</i> = ${R.t} kΩ = ${H.f(R.v * 1000, R.s)} Ω`], '<i>U</i>', [`<i>U</i> = <i>IR</i> = ${H.f(I.v / 1000, I.s)} × ${H.f(R.v * 1000, R.s)} = ${H.f(U, 4)} V`, '<span class="let">m = 10⁻³ en k = 10³: die heffen elkaar hier op.</span>']) }; } },
    { id: 'b-kV', titel: 'Weerstand met kV en mA (opgave 16)', gen(H) {
        const U = H.n(1.0, 9.5, 2), I = H.n(20, 95, 2); const R = U.v * 1000 / (I.v / 1000), sig = Math.min(U.s, I.s);
        return { tekst: `Over een weerstand staat een spanning van ${U.t} kV. De stroomsterkte is ${I.t} mA.<br>Bereken de weerstand.`, antw: R, dim: 'R', sig, eenheid: 'kΩ',
          uitleg: H.uitw([`<i>U</i> = ${U.t} kV = ${H.f(U.v * 1000, U.s)} V`, `<i>I</i> = ${I.t} mA = ${H.f(I.v / 1000, I.s)} A`], '<i>R</i>', [`<i>R</i> = <i>U</i>/<i>I</i> = ${H.f(U.v * 1000, U.s)} / ${H.f(I.v / 1000, I.s)} = ${H.f(R, 4)} Ω`]) }; } },
    { id: 'b-I-kOhm', titel: 'Stroom met kΩ (opgave 16)', gen(H) {
        const U = H.n(2.0, 30, 2), R = H.n(1.0, 33, 2); const I = U.v / (R.v * 1000), sig = Math.min(U.s, R.s);
        return { tekst: `Een weerstand van ${R.t} kΩ is aangesloten op ${U.t} V.<br>Bereken de stroomsterkte.`, antw: I, dim: 'Ia', sig, eenheid: 'mA',
          uitleg: H.uitw([`<i>U</i> = ${U.t} V`, `<i>R</i> = ${R.t} kΩ = ${H.f(R.v * 1000, R.s)} Ω`], '<i>I</i>', [`<i>I</i> = <i>U</i>/<i>R</i> = ${U.t} / ${H.f(R.v * 1000, R.s)} = ${H.f(I, 4)} A`]) }; } },
    { id: 'b-even', titel: 'Ohmse weerstand bij een andere spanning (opgave 17)', gen(H) {
        const U1 = H.kies([4.0, 5.0, 6.0, 8.0, 10, 12]), I1 = H.int(10, 60), f = H.kies([0.5, 1.5, 2, 3, 0.25]); const U2 = U1 * f, I2 = I1 * f;
        return { tekst: `Een ohmse weerstand is aangesloten op ${H.f(U1, 2)} V. De stroomsterkte is dan ${I1} mA.<br>Bereken de stroomsterkte als de spanning ${H.f(U2, 2)} V is.`, antw: I2 / 1000, dim: 'Ia', sig: 2, eenheid: 'mA',
          uitleg: H.uitw([`<i>U</i><sub>1</sub> = ${H.f(U1, 2)} V, <i>I</i><sub>1</sub> = ${I1} mA`, `<i>U</i><sub>2</sub> = ${H.f(U2, 2)} V`], '<i>I</i><sub>2</sub>', [`Ohmse weerstand: <i>I</i> is recht evenredig met <i>U</i>`, `<i>U</i> wordt ${H.f(U2, 2)}/${H.f(U1, 2)} = ${String(f).replace('.', ',')} keer zo groot`, `<i>I</i><sub>2</sub> = ${String(f).replace('.', ',')} × ${I1} = ${H.f(I2, 3)} mA`, `(of: <i>R</i> = ${H.f(U1, 2)}/${H.f(I1 / 1000, 2)} = ${H.f(U1 / (I1 / 1000), 3)} Ω en <i>I</i><sub>2</sub> = <i>U</i><sub>2</sub>/<i>R</i>)`]) }; } },
    { id: 'b-diag', titel: 'Weerstand uit een (<i>I</i>,<i>U</i>)-diagram', gen(H) {
        const R = H.kies([10, 12.5, 16, 20, 25, 40, 50]); const Umax = 5, pts = [[0, 0], [Umax, Umax / R]];
        const fig = H.svgGrafiek({ x: { max: 5, stap: 0.25, lab: 'U (V)', elke: 4 }, y: { max: 0.5, stap: 0.025, lab: 'I (A)', elke: 4 }, lijnen: [pts] });
        return { tekst: 'Het (<i>I</i>,<i>U</i>)-diagram hoort bij een ohmse weerstand.<br>Bepaal de weerstand.', fig, antw: R, dim: 'R', sig: 2, eenheid: 'Ω', marge: 0.04,
          uitleg: H.uitw(['(<i>I</i>,<i>U</i>)-diagram'], '<i>R</i>', [`Lees een punt af op de lijn, bijvoorbeeld <i>U</i> = 5,0 V en <i>I</i> = ${H.f(5 / R, 2)} A`, `<i>R</i> = <i>U</i>/<i>I</i> = 5,0 / ${H.f(5 / R, 2)} = ${H.f(R, 3)} Ω`, '<span class="let">Kies een punt ver weg op de lijn: dan lees je het nauwkeurigst af.</span>']) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Redeneren met U = IR en met (I,U)-diagrammen.',
    items: [
    { id: 'u01', type: 'twee', v: 'De spanning over een ohmse weerstand wordt twee keer zo groot.<br><b>Wat gebeurt er met de stroomsterkte?</b>', o1: ['Die wordt twee keer zo groot', 'Die blijft gelijk', 'Die wordt twee keer zo klein', 'Die wordt vier keer zo groot'], a1: 0,
      o2: ['<i>R</i> is constant, dus <i>I</i> = <i>U</i>/<i>R</i> is recht evenredig met <i>U</i>', '<i>R</i> wordt ook 2× zo groot, dus <i>I</i> = <i>U</i>/<i>R</i> blijft gelijk', 'Een grotere spanning remt de stroom af', 'In de formule staat <i>U</i>², dus de stroom wordt 4×'], a2: 0,
      fb1: [null, 'De spanning duwt de lading harder rond.', 'Juist groter.', 'Er staat geen kwadraat in <i>U</i> = <i>IR</i>.'], fb2: [null, 'Bij een ohmse weerstand blijft <i>R</i> gelijk.', 'Nee.', 'Nee, <i>U</i> = <i>IR</i>.'], uitleg: 'Ohmse weerstand: <i>R</i> constant → <i>U</i> × 2 geeft <i>I</i> × 2.' },
    { id: 'u02', type: 'twee', v: 'In een (<i>I</i>,<i>U</i>)-diagram staan component P (een kromme lijn die steeds vlakker wordt) en component Q (een rechte lijn door de oorsprong).<br><b>Welke component is een ohmse weerstand?</b>', o1: ['Q', 'P', 'Allebei', 'Geen van beide'], a1: 0,
      o2: ['Alleen bij Q is <i>I</i> recht evenredig met <i>U</i>: <i>R</i> is constant', 'P heeft bij lage spanning de grootste stroom', 'Een kromme lijn betekent een constante weerstand', 'Bij beide neemt de stroom toe met de spanning'], a2: 0,
      fb1: [null, 'Bij P verandert <i>U</i>/<i>I</i>.', 'P is niet recht.', 'Q is wel ohms.'], fb2: [null, 'Dat zegt niets over een constante weerstand.', 'Juist niet.', 'Toenemen is niet genoeg: het moet recht evenredig zijn.'], uitleg: 'Ohmse weerstand ↔ rechte lijn door de oorsprong.' },
    { id: 'u03', type: 'twee', v: 'De (<i>I</i>,<i>U</i>)-grafiek van een lampje wordt bij hogere spanning steeds minder steil.<br><b>Wat gebeurt er met de weerstand van het lampje?</b>', o1: ['Die neemt toe', 'Die neemt af', 'Die blijft gelijk'], a1: 0,
      o2: ['Per volt extra komt er steeds minder stroom bij: <i>U</i>/<i>I</i> wordt groter', 'Een minder steile lijn betekent meer stroom', 'De stroom neemt nog steeds toe, dus de weerstand neemt af', 'De weerstand van een lampje is altijd constant'], a2: 0,
      fb1: [null, 'Reken <i>U</i>/<i>I</i> bij twee punten uit.', 'Het is geen rechte lijn.'], fb2: [null, 'Minder steil is juist minder extra stroom.', 'Het gaat om de verhouding <i>U</i>/<i>I</i>.', 'Een lampje is niet-ohms.'], uitleg: 'De gloeidraad wordt heter: de weerstand neemt toe. Daardoor buigt de grafiek af.' },
    { id: 'u04', type: 'twee', v: 'Bij een spanning van 2,0 V loopt er door lampje P meer stroom dan door weerstand Q.<br><b>Welke heeft bij 2,0 V de kleinste weerstand?</b>', o1: ['Lampje P', 'Weerstand Q', 'Ze zijn gelijk'], a1: 0,
      o2: ['<i>R</i> = <i>U</i>/<i>I</i>: bij dezelfde <i>U</i> hoort een grotere <i>I</i> bij een kleinere <i>R</i>', 'Een lampje heeft altijd een grotere weerstand', 'Meer stroom betekent meer weerstand', 'Een ohmse weerstand heeft altijd de kleinste weerstand'], a2: 0,
      fb1: [null, 'Door Q loopt juist minder stroom.', 'De stromen verschillen.'], fb2: [null, 'Dat hangt van de spanning af.', 'Juist andersom.', 'Nee.'], uitleg: 'Gelijke spanning, grotere stroom → kleinere weerstand.' },
    { id: 'u05', type: 'twee', v: 'Een ohmse weerstand heeft bij 5,0 V een weerstand van 200 Ω.<br><b>Hoe groot is de weerstand bij een spanning van 0 V?</b>', o1: ['200 Ω', '0 Ω', 'Oneindig groot', 'Dat kun je niet weten'], a1: 0,
      o2: ['De weerstand van een ohmse weerstand is altijd hetzelfde', 'Zonder spanning loopt er geen stroom en is er geen weerstand', 'Zonder stroom is <i>R</i> = <i>U</i>/<i>I</i> = 0/0, en dat is onbekend', 'Bij 0 V geleidt de weerstand niet'], a2: 0,
      fb1: [null, 'De weerstand is een eigenschap van de component.', 'Er is geen reden voor.', 'Bij een ohmse weerstand weet je het wel.'], fb2: [null, 'De weerstand blijft een eigenschap van de component.', 'Voor een ohmse weerstand gebruik je de helling van de lijn.', 'Hij geleidt wel; er is alleen geen spanning.'], uitleg: 'Ohms = constante weerstand: ook bij 0 V is de weerstand 200 Ω (helling van de lijn).' },
    { id: 'u06', type: 'twee', v: 'Een lampje: 0,9 V → 81 mA en 2,7 V → 180 mA.<br><b>Is het lampje een ohmse weerstand?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De spanning wordt 3 keer zo groot, de stroom niet', 'De stroom neemt toe als de spanning toeneemt', 'Er zijn maar twee metingen, dus je kunt niets zeggen', 'Een lampje is altijd ohms'], a2: 0,
      fb1: [null, 'Kijk naar de verhouding: 180/81 is geen 3.'], fb2: [null, 'Toenemen is niet genoeg: het moet recht evenredig zijn.', 'Twee metingen zijn hier al genoeg.', 'Juist niet.'], uitleg: 'Recht evenredig zou betekenen: 3 × 81 = 243 mA bij 2,7 V. Het is maar 180 mA: niet-ohms.' },
    { id: 'u07', type: 'twee', v: 'Een led laat bij een spanning onder 1,0 V bijna geen stroom door.<br><b>Wat weet je dan van de weerstand van de led bij die spanning?</b>', o1: ['Die is heel groot', 'Die is heel klein', 'Die is nul'], a1: 0,
      o2: ['<i>R</i> = <i>U</i>/<i>I</i> met een heel kleine <i>I</i> geeft een grote <i>R</i>', 'Bij een kleine stroom hoort een kleine weerstand', 'Zonder stroom is er geen weerstand', 'Een led heeft altijd een kleine weerstand'], a2: 0,
      fb1: [null, 'Weinig stroom betekent juist veel weerstand.', 'Er staat wel spanning over.'], fb2: [null, 'Andersom.', 'Er staat wel spanning over, dus <i>U</i>/<i>I</i> is groot.', 'Alleen boven de drempelspanning.'], uitleg: 'Spanning wel, stroom bijna niet → <i>R</i> = <i>U</i>/<i>I</i> is heel groot.' },
    { id: 'u08', type: 'twee', v: 'Boven 1,5 V schiet de stroom door een led steil omhoog.<br><b>Wat gebeurt er met de weerstand als de spanning boven 1,5 V nog verder toeneemt?</b>', o1: ['Die neemt af', 'Die neemt toe', 'Die blijft gelijk'], a1: 0,
      o2: ['De stroom neemt veel sterker toe dan de spanning', 'Een steile grafiek betekent een grote weerstand', 'Een led is een ohmse weerstand', 'De spanning neemt sneller toe dan de stroom'], a2: 0,
      fb1: [null, 'Kijk naar <i>U</i>/<i>I</i>.', 'Het is geen rechte lijn door de oorsprong.'], fb2: [null, 'Steil in een (<i>I</i>,<i>U</i>)-diagram = kleine weerstand.', 'Nee.', 'Juist andersom.'], uitleg: '<i>U</i>/<i>I</i> wordt steeds kleiner: de weerstand van de led neemt af.' },
    { id: 'u09', type: 'twee', v: 'De spanning over een gloeilampje wordt verhoogd.<br><b>Geeft elk elektron in het lampje dan meer of minder energie af?</b>', o1: ['Meer', 'Minder', 'Evenveel'], a1: 0,
      o2: ['Spanning = energie per lading: een hogere spanning geeft meer energie per elektron', 'Bij een grotere weerstand gaan de elektronen langzamer en geven ze minder energie af', 'Er gaan meer elektronen door het lampje, dus elk elektron geeft minder energie af', 'De energie per elektron hangt niet van de spanning af'], a2: 0,
      fb1: [null, 'Kijk naar <i>U</i> = Δ<i>E</i>/<i>Q</i>.', 'De spanning is veranderd.'], fb2: [null, 'Het gaat om energie per lading.', 'De energie wordt niet ‘verdeeld’.', 'Juist wel.'], uitleg: '<i>U</i> = Δ<i>E</i>/<i>Q</i>: meer spanning betekent meer energie per coulomb, dus ook per elektron.' },
    { id: 'u10', type: 'twee', v: 'Een lampje en een ohmse weerstand hebben bij 5,0 V dezelfde stroomsterkte. Je verlaagt de spanning naar 2,0 V.<br><b>Door welke loopt dan de grootste stroom?</b>', o1: ['Het lampje', 'De ohmse weerstand', 'Ze zijn gelijk'], a1: 0,
      o2: ['Bij lagere spanning is de gloeidraad kouder: het lampje heeft dan een kleinere weerstand', 'Bij lagere spanning neemt de weerstand van het lampje toe, dus loopt er minder stroom door', 'Als de stromen bij 5,0 V gelijk zijn, dan zijn ze bij elke andere spanning ook gelijk', 'Een ohmse weerstand heeft altijd meer stroom'], a2: 0,
      fb1: [null, 'De weerstand van het lampje verandert.', 'Alleen bij 5,0 V zijn ze gelijk.'], fb2: [null, 'Andersom: de weerstand neemt af.', 'Alleen bij dat ene punt.', 'Nee.'], uitleg: 'De (<i>I</i>,<i>U</i>)-kromme van het lampje ligt bij lage spanning boven de rechte lijn van de weerstand.' },
    { id: 'u11', v: 'Bij welk (<i>I</i>,<i>U</i>)-diagram hoort een component waarvan de weerstand <b>afneemt</b> als de spanning toeneemt?', o: ['Een grafiek die steeds steiler wordt', 'Een grafiek die steeds vlakker wordt', 'Een rechte lijn door de oorsprong', 'Een horizontale lijn'], a: 0, fb: [null, 'Dat hoort bij een toenemende weerstand (zoals een lampje).', 'Dat is een constante weerstand.', 'Dan verandert de stroom niet.'], uitleg: 'Steeds steiler: per volt komt er steeds meer stroom bij → <i>U</i>/<i>I</i> wordt kleiner.' },
    { id: 'u12', type: 'twee', v: 'Direct na het inschakelen van een gloeilampje is de stroomsterkte veel groter dan even later.<br><b>Wat gebeurt er met de weerstand vlak na het inschakelen?</b>', o1: ['Die neemt toe', 'Die neemt af', 'Die blijft gelijk'], a1: 0,
      o2: ['De draad warmt op; een warmere gloeidraad heeft een grotere weerstand', 'De stroom neemt af, dus de spanning en daarmee de weerstand ook', 'Het lampje raakt ‘vol’ met lading en laat daarna minder stroom door', 'De weerstand van een lampje is constant'], a2: 0,
      fb1: [null, 'Minder stroom bij dezelfde spanning is juist meer weerstand.', 'De stroom verandert, dus <i>R</i> ook.'], fb2: [null, 'De bron blijft dezelfde spanning leveren.', 'Stroom hoopt zich niet op.', 'Een lampje is niet-ohms.'], uitleg: 'Koude draad → kleine weerstand → grote stroom. De draad wordt heet, <i>R</i> neemt toe, de stroom neemt af.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Aflezen in (I,U)-diagrammen, raaklijn, energie en elektronen.',
    templates: [
    { id: 'g-PQ', titel: 'Weerstand van een lampje uit een diagram (opgave 18)', steun: ['b-R'], gen(H) {
        const Imax = H.kies([0.26, 0.28, 0.30]), U0 = H.kies([1.0, 1.2, 1.4]), RQ = H.kies([20, 25]); const P = lampPunten(Imax, U0, 4);
        const o = { x: { max: 4, stap: 0.2, lab: 'U (V)', elke: 5 }, y: { max: 0.4, stap: 0.02, lab: 'I (A)', elke: 5 } };
        let fig = H.svgGrafiek(Object.assign({ lijnen: [P, [[0, 0], [4, 4 / RQ]]] }, o));
        fig = S.labels(fig, o, [[1.0, Imax * Math.tanh(1.0 / U0) + 0.02, 'P', '#d6336c'], [3.4, 3.4 / RQ - 0.035, 'Q', '#1c7ed6']]);
        const U = H.kies([1.0, 2.0, 3.0]), I = Imax * Math.tanh(U / U0), R = U / I;
        return { tekst: `In het (<i>I</i>,<i>U</i>)-diagram staan component P en component Q.<br>Bepaal de weerstand van component <b>P</b> bij een spanning van ${H.f(U, 2)} V.`, fig, antw: R, dim: 'R', sig: 2, eenheid: 'Ω', marge: 0.06,
          uitleg: H.uitw(['(<i>I</i>,<i>U</i>)-diagram', `<i>U</i> = ${H.f(U, 2)} V`], '<i>R</i><sub>P</sub>', [`Aflezen bij ${H.f(U, 2)} V: <i>I</i> ≈ ${H.f(I, 2)} A`, `<i>R</i> = <i>U</i>/<i>I</i> = ${H.f(U, 2)} / ${H.f(I, 2)} = ${H.f(R, 3)} Ω`, '<span class="let">Aflezen: je antwoord mag 6% afwijken.</span>']) }; } },
    { id: 'g-extra', titel: 'Ohmse weerstand buiten het diagram (opgave 18d)', steun: ['b-diag', 'b-I'], gen(H) {
        const RQ = H.kies([16, 20, 25, 40]), U = H.kies([8.0, 10, 12, 15]); const I = U / RQ;
        const o = { x: { max: 4, stap: 0.2, lab: 'U (V)', elke: 5 }, y: { max: 0.4, stap: 0.02, lab: 'I (A)', elke: 5 } };
        const fig = H.svgGrafiek(Object.assign({ lijnen: [[[0, 0], [4, 4 / RQ]]] }, o));
        return { tekst: `Het diagram hoort bij een ohmse weerstand en loopt tot 4,0 V.<br>Bepaal de stroomsterkte als de spanning ${H.f(U, 2)} V is.`, fig, antw: I, dim: 'Ia', sig: 2, eenheid: H.kies(['A', 'mA']), marge: 0.04,
          uitleg: H.uitw(['(<i>I</i>,<i>U</i>)-diagram', `<i>U</i> = ${H.f(U, 2)} V`], '<i>I</i>', [`Aflezen: bij 4,0 V is <i>I</i> = ${H.f(4 / RQ, 2)} A, dus <i>R</i> = 4,0 / ${H.f(4 / RQ, 2)} = ${H.f(RQ, 2)} Ω`, `<i>I</i> = <i>U</i>/<i>R</i> = ${H.f(U, 2)} / ${H.f(RQ, 2)} = ${H.f(I, 3)} A`, '(of: de spanning wordt ' + H.f(U / 4, 2) + ' keer zo groot, de stroom ook)']) }; } },
    { id: 'g-raak', titel: 'Weerstand bij 0 V met een raaklijn (opgave 21)', steun: ['b-R'], gen(H) {
        const R0 = H.kies([20, 25, 40, 50]), Imax = H.kies([0.46, 0.48]); const U0 = R0 * Imax, Ue = R0 === 20 ? 8 : R0 === 25 ? 10 : R0 === 40 ? 16 : 20, Ie = Ue / R0;
        const o = { x: { max: 30, stap: 1, lab: 'U (V)', elke: 5 }, y: { max: 0.5, stap: 0.025, lab: 'I (A)', elke: 2 } };
        const fig = H.svgGrafiek(Object.assign({ lijnen: [lampPunten(Imax, U0, 30)], raak: [[0, 0], [Ue, Ie]] }, o));
        return { tekst: 'Het (<i>I</i>,<i>U</i>)-diagram hoort bij een lampje. Bij 0 V kun je <i>R</i> = <i>U</i>/<i>I</i> niet uitrekenen. Daarom is in de oorsprong een raaklijn getekend (groen gestippeld).<br>Bepaal met de raaklijn de weerstand van het lampje bij <i>U</i> = 0 V.', fig, antw: R0, dim: 'R', sig: 2, eenheid: 'Ω', marge: 0.05,
          uitleg: H.uitw(['(<i>I</i>,<i>U</i>)-diagram met raaklijn in (0,0)'], '<i>R</i> bij 0 V', [`Kies een punt op de raaklijn: <i>U</i> = ${Ue} V, <i>I</i> = ${H.f(Ie, 2)} A`, `<i>R</i> = Δ<i>U</i>/Δ<i>I</i> = ${Ue} / ${H.f(Ie, 2)} = ${H.f(R0, 2)} Ω`, '<span class="let">Let op: neem een punt op de raaklijn, niet op de kromme.</span>']) }; } },
    { id: 'g-led', titel: 'Weerstand van een led (opgave 22)', steun: ['b-R'], gen(H) {
        const Ud = H.kies([1.5, 1.6, 1.7, 1.8]); const k = H.kies([20, 25]); const f = U => U <= Ud - 0.2 ? 0.02 * U / (Ud - 0.2) * 0.1 : 0.002 + k * (U - (Ud - 0.2)) ** 2;
        const pts = []; for (let i = 0; i <= 100; i++) { const U = 2.5 * i / 100; const I = f(U); if (I > 5) break; pts.push([U, I]); }
        const Uv = H.kies([Ud, Ud + 0.1]), I = f(Uv), R = Uv / (I / 1000);
        if (I < 0.6 || I > 4.8) return this.gen(H);
        const fig = H.svgGrafiek({ x: { max: 2.5, stap: 0.1, lab: 'U (V)', elke: 5 }, y: { max: 5, stap: 0.2, lab: 'I (mA)', elke: 5 }, lijnen: [pts] });
        return { tekst: `Het diagram is het (<i>I</i>,<i>U</i>)-diagram van een led.<br>Bepaal de weerstand van de led als de spanning ${H.f(Uv, 2)} V is.`, fig, antw: R, dim: 'R', sig: 2, eenheid: H.kies(['Ω', 'kΩ']), marge: 0.08,
          uitleg: H.uitw(['(<i>I</i>,<i>U</i>)-diagram', `<i>U</i> = ${H.f(Uv, 2)} V`], '<i>R</i>', [`Aflezen: <i>I</i> ≈ ${H.f(I, 2)} mA = ${H.f(I / 1000, 2)} A`, `<i>R</i> = <i>U</i>/<i>I</i> = ${H.f(Uv, 2)} / ${H.f(I / 1000, 2)} = ${H.f(R, 3)} Ω`, '<span class="let">Aflezen: je antwoord mag 8% afwijken.</span>']) }; } },
    { id: 'g-Eps', titel: 'Energie per seconde in een weerstand (opgave 23)', steun: ['b-I'], gen(H) {
        const U = H.n(3.0, 24, 2), R = H.n(5.0, 80, 2), t = H.kies([1, 60, 600]); const I = U.v / R.v, dE = U.v * I * t, sig = Math.min(U.s, R.s);
        const tt = t === 1 ? 'per seconde' : t === 60 ? 'in 1,0 minuut' : 'in 10 minuten';
        return { tekst: `Een koolweerstand van ${R.t} Ω is aangesloten op ${U.t} V.<br>Bereken hoeveel elektrische energie er ${tt} in de weerstand wordt omgezet.`, antw: dE, dim: 'E', sig, eenheid: dE > 1500 ? H.kies(['J', 'kJ']) : 'J',
          uitleg: H.uitw([`<i>U</i> = ${U.t} V`, `<i>R</i> = ${R.t} Ω`, `<i>t</i> = ${t} s`], 'Δ<i>E</i>', [`<i>I</i> = <i>U</i>/<i>R</i> = ${U.t} / ${R.t} = ${H.f(I, 3)} A`, `<i>Q</i> = <i>I</i>·<i>t</i> = ${H.f(I, 3)} × ${t} = ${H.f(I * t, 3)} C`, `Δ<i>E</i> = <i>U</i>·<i>Q</i> = ${U.t} × ${H.f(I * t, 3)} = ${H.f(dE, 3)} J`]) }; } },
    { id: 'g-elek', titel: 'Elektronen per seconde door een weerstand', steun: ['b-I'], gen(H) {
        const R = H.n(3.3, 68, 2), U = H.n(1.5, 12, 2); const I = U.v / R.v, n = I / E, sig = Math.min(R.s, U.s);
        return { tekst: `Een koolweerstand van ${R.t} Ω is aangesloten op een spanning van ${U.t} V.<br>Bereken hoeveel elektronen er per seconde door de weerstand stromen.`, antw: n, dim: '-', sig,
          uitleg: H.uitw([`<i>R</i> = ${R.t} Ω`, `<i>U</i> = ${U.t} V`, '<i>e</i> = 1,602·10⁻¹⁹ C'], 'aantal elektronen per seconde', [`<i>I</i> = <i>U</i>/<i>R</i> = ${U.t} / ${R.t} = ${H.f(I, 3)} A`, `Per seconde: <i>Q</i> = ${H.f(I, 3)} C`, `aantal = ${H.f(I, 3)} / 1,602·10⁻¹⁹ = ${H.f(n, 3)}`]) }; } },
    { id: 'g-inschakel', titel: 'Lampje en weerstand na het inschakelen (opgave 24)', steun: ['b-U'], gen(H) {
        const Ub = 6.0, R = 2.0, Ieind = H.kies([0.08, 0.09, 0.10]), Ib = H.kies([0.35, 0.36, 0.38]), tau = H.kies([0.003, 0.004, 0.005]);
        const f = t => Ieind + (Ib - Ieind) * Math.exp(-t / tau); const pts = []; for (let i = 0; i <= 100; i++) { const t = 0.05 * i / 100; pts.push([t, f(t)]); }
        const tv = H.kies([0, 0.010, 0.015, 0.020, 0.030]), I = f(tv), wat = tv === 0 ? 'R' : H.kies(['R', 'L']);
        const fig = H.svgGrafiek({ x: { max: 0.05, stap: 0.0025, lab: 't (s)', elke: 4 }, y: { max: 0.4, stap: 0.025, lab: 'I (A)', elke: 2 }, lijnen: [pts] });
        const UR = I * R, UL = Ub - UR;
        if (wat === 'R') return { tekst: `Een lampje staat in serie met een ohmse weerstand van 2,0 Ω op een spanningsbron van 6,0 V. Op <i>t</i> = 0 s wordt de schakelaar gesloten. Het diagram geeft de stroomsterkte.<br>Bepaal de spanning over de <b>weerstand</b> op <i>t</i> = ${H.f(tv, 2)} s.`, fig, antw: UR, dim: 'U', sig: 2, eenheid: 'V', marge: 0.06,
          uitleg: H.uitw(['<i>R</i> = 2,0 Ω', `(<i>I</i>,<i>t</i>)-diagram, <i>t</i> = ${H.f(tv, 2)} s`], '<i>U</i><sub>R</sub>', [`Aflezen: <i>I</i> ≈ ${H.f(I, 2)} A`, `<i>U</i><sub>R</sub> = <i>IR</i> = ${H.f(I, 2)} × 2,0 = ${H.f(UR, 3)} V`, '<span class="let">In serie gaat dezelfde stroom door lampje en weerstand.</span>']) };
        return { tekst: `Een lampje staat in serie met een ohmse weerstand van 2,0 Ω op een spanningsbron van 6,0 V. Op <i>t</i> = 0 s wordt de schakelaar gesloten. Het diagram geeft de stroomsterkte. De spanning van de bron wordt verdeeld over de weerstand en het lampje.<br>Bepaal de spanning over het <b>lampje</b> op <i>t</i> = ${H.f(tv, 2)} s.`, fig, antw: UL, dim: 'U', sig: 2, eenheid: 'V', marge: 0.04,
          uitleg: H.uitw(['<i>U</i><sub>bron</sub> = 6,0 V, <i>R</i> = 2,0 Ω', `(<i>I</i>,<i>t</i>)-diagram, <i>t</i> = ${H.f(tv, 2)} s`], '<i>U</i><sub>lampje</sub>', [`Aflezen: <i>I</i> ≈ ${H.f(I, 2)} A`, `<i>U</i><sub>R</sub> = <i>IR</i> = ${H.f(I, 2)} × 2,0 = ${H.f(UR, 2)} V`, `<i>U</i><sub>lampje</sub> = 6,0 − ${H.f(UR, 2)} = ${H.f(UL, 3)} V`]) }; } },
    { id: 'g-tabel', titel: 'Is het een ohmse weerstand? (voorbeeld 4)', gen(H) {
        const ohms = H.kies([true, false]); const R = H.kies([22, 33, 47, 68]); const Us = [0.9, 1.9, 2.7, 4.0, 4.8];
        const Is = Us.map(U => ohms ? U / R * 1000 : 160 * Math.tanh(U / 2.2) * 1.6);
        const tab = `<table class="tab"><tr><th><i>U</i> (V)</th>${Us.map(u => `<td>${H.f(u, 2)}</td>`).join('')}</tr><tr><th><i>I</i> (mA)</th>${Is.map(i => `<td>${Math.round(i)}</td>`).join('')}</tr></table>`;
        const R1 = Us[0] / (Is[0] / 1000), R2 = Us[4] / (Is[4] / 1000);
        return { mc: true, v: 'Hieronder staan metingen aan een component.<br><b>Is de component een ohmse weerstand?</b>', fig: tab,
          o: ohms ? ['Ja: <i>U</i>/<i>I</i> is bij elke meting (vrijwel) gelijk', 'Nee: de stroom neemt toe als de spanning toeneemt', 'Nee: de weerstand neemt toe', 'Dat kun je zonder grafiek niet bepalen'] : ['Nee: <i>U</i>/<i>I</i> wordt groter bij een hogere spanning', 'Ja: de stroom neemt toe als de spanning toeneemt', 'Ja: <i>U</i>/<i>I</i> is overal gelijk', 'Dat kun je zonder grafiek niet bepalen'],
          uitleg: `Reken <i>R</i> = <i>U</i>/<i>I</i> uit bij de eerste en de laatste meting: ${H.f(Us[0], 2)} / ${H.f(Is[0] / 1000, 2)} = ${H.f(R1, 2)} Ω en ${H.f(Us[4], 2)} / ${H.f(Is[4] / 1000, 2)} = ${H.f(R2, 2)} Ω. ${ohms ? 'Gelijk: ohmse weerstand.' : 'De weerstand neemt toe: geen ohmse weerstand.'}` }; } }
  ]}
  ]
};
})();
