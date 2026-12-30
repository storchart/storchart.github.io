/* Individueel oefenen – HAVO 4 · H2 Elektriciteit · §2.4 Serie- en parallelschakelingen
   Bron: Polaris natuurkunde havo 4, blz. 60–65. Gebruikt window.H4H2 uit h4-h2-1.js (schakelschema's). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const S = window.H4H2;
/* aantal significante cijfers van een geheel getal dat uit optellen ontstaat (zoals sigInt in h4-h3-2.js) */
const sigInt = x => String(Math.round(Math.abs(x))).replace(/0+$/, '').length || 1;
const WR = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
const R3 = () => { const a = WR.slice(); const r = []; for (let i = 0; i < 3; i++) r.push(a.splice(Math.floor(Math.random() * a.length), 1)[0]); return r; };
const sub = ['₁', '₂', '₃', '₄'];
const lampPunten = (Imax, U0, Umax) => { const p = []; for (let i = 0; i <= 60; i++) { const U = Umax * i / 60; p.push([U, Imax * Math.tanh(U / U0)]); } return p; };

window.OEFENSETS['h4h2-4'] = {
  titel: '§2.4 Serie- en parallelschakelingen',
  boek: 'Polaris havo 4, §2.4 (blz. 60–61)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Eigenschappen van serie- en parallelschakelingen: stroom, spanning en totale weerstand.',
    items: [
    { id: 't01', v: 'Wat is een serieschakeling?', o: ['Een schakeling met maar één stroomkring waarin de bron en alle componenten zitten', 'Een schakeling waarin elke component een eigen stroomkring met de bron vormt', 'Een schakeling met meer dan één spanningsbron', 'Een schakeling zonder stroommeter'], a: 0, fb: [null, 'Dat is een parallelschakeling.', 'Nee.', 'Nee.'], uitleg: 'Serie: één stroomkring, de componenten zitten achter elkaar.' },
    { id: 't02', v: 'Wat geldt voor de stroomsterkte in een serieschakeling?', o: ['Die is in elke component even groot', 'Die verdeelt zich over de componenten', 'Die is het grootst in de grootste weerstand', 'Die neemt af na elke component'], a: 0, fb: [null, 'Dat is stroomdeling (parallel).', 'Nee, overal gelijk.', 'Stroom raakt niet op.'], uitleg: 'Serie: <i>I</i> = <i>I</i><sub>1</sub> = <i>I</i><sub>2</sub> = <i>I</i><sub>3</sub>.' },
    { id: 't03', v: 'Wat geldt voor de spanning in een serieschakeling?', o: ['<i>U</i><sub>tot</sub> = <i>U</i><sub>1</sub> + <i>U</i><sub>2</sub> + <i>U</i><sub>3</sub>', '<i>U</i><sub>tot</sub> = <i>U</i><sub>1</sub> = <i>U</i><sub>2</sub> = <i>U</i><sub>3</sub>', '1/<i>U</i><sub>tot</sub> = 1/<i>U</i><sub>1</sub> + 1/<i>U</i><sub>2</sub>', 'De spanning is overal nul'], a: 0, fb: [null, 'Dat geldt parallel.', 'Zo’n formule bestaat niet voor spanning.', 'Nee.'], uitleg: 'Serie: de totale spanning verdeelt zich over de componenten (spanningsdeling).' },
    { id: 't04', v: 'Hoe heet het verdelen van de totale spanning over componenten in serie?', o: ['Spanningsdeling', 'Stroomdeling', 'Spanningsbron', 'Weerstandsdeling'], a: 0, uitleg: 'Spanningsdeling: <i>U</i><sub>tot</sub> = <i>U</i><sub>1</sub> + <i>U</i><sub>2</sub> + …' },
    { id: 't05', v: 'Hoe bereken je de totale weerstand van weerstanden in serie?', o: ['<i>R</i><sub>tot</sub> = <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> + <i>R</i><sub>3</sub>', '1/<i>R</i><sub>tot</sub> = 1/<i>R</i><sub>1</sub> + 1/<i>R</i><sub>2</sub> + 1/<i>R</i><sub>3</sub>', '<i>R</i><sub>tot</sub> = <i>R</i><sub>1</sub> · <i>R</i><sub>2</sub> · <i>R</i><sub>3</sub>', '<i>R</i><sub>tot</sub> is gelijk aan de kleinste weerstand'], a: 0, fb: [null, 'Dat geldt parallel.', 'Nee.', 'Nee.'], uitleg: 'Serie: weerstanden optellen.' },
    { id: 't06', v: 'Hoe verhouden de spanningen in een serieschakeling zich?', o: ['Ze zijn recht evenredig met de weerstanden', 'Ze zijn omgekeerd evenredig met de weerstanden', 'Ze zijn allemaal even groot', 'Ze zijn evenredig met de stroomsterktes'], a: 0, fb: [null, 'Dat geldt voor stromen in een parallelschakeling.', 'Alleen als de weerstanden gelijk zijn.', 'De stroom is overal gelijk.'], uitleg: 'Serie: <i>U</i> = <i>IR</i> met dezelfde <i>I</i>: grotere weerstand → grotere spanning.' },
    { id: 't07', v: 'Wat is een parallelschakeling?', o: ['Een schakeling waarin elke component een eigen stroomkring met de bron vormt', 'Een schakeling waarin alle componenten samen één stroomkring met de bron vormen', 'Een schakeling waarin componenten achter elkaar zitten', 'Een schakeling waarin twee spanningsbronnen naast elkaar zijn aangesloten'], a: 0, uitleg: 'Parallel: elke component is apart op de bron aangesloten.' },
    { id: 't08', v: 'Wat geldt voor de spanning in een parallelschakeling?', o: ['Over elke component staat de totale spanning', 'De spanning verdeelt zich over de componenten', 'De spanning is het grootst over de grootste weerstand', 'De spanning is omgekeerd evenredig met de weerstand'], a: 0, uitleg: 'Parallel: <i>U</i><sub>tot</sub> = <i>U</i><sub>1</sub> = <i>U</i><sub>2</sub> = <i>U</i><sub>3</sub>.' },
    { id: 't09', v: 'Wat geldt voor de stroomsterkte in een parallelschakeling?', o: ['<i>I</i><sub>tot</sub> = <i>I</i><sub>1</sub> + <i>I</i><sub>2</sub> + <i>I</i><sub>3</sub>', '<i>I</i><sub>tot</sub> = <i>I</i><sub>1</sub> = <i>I</i><sub>2</sub> = <i>I</i><sub>3</sub>', '<i>I</i><sub>tot</sub> is de kleinste van de stromen', '1/<i>I</i><sub>tot</sub> = 1/<i>I</i><sub>1</sub> + 1/<i>I</i><sub>2</sub>'], a: 0, fb: [null, 'Dat geldt in serie.', 'Nee: de totale stroom is de som.', 'Nee.'], uitleg: 'Parallel: de totale stroom verdeelt zich (stroomdeling).' },
    { id: 't10', v: 'Hoe heet het verdelen van de totale stroom over parallel geschakelde componenten?', o: ['Stroomdeling', 'Spanningsdeling', 'Stroomkring', 'Ladingsdeling'], a: 0, uitleg: 'Stroomdeling: <i>I</i><sub>tot</sub> = <i>I</i><sub>1</sub> + <i>I</i><sub>2</sub> + …' },
    { id: 't11', v: 'Hoe bereken je de totale weerstand van weerstanden parallel?', o: ['1/<i>R</i><sub>tot</sub> = 1/<i>R</i><sub>1</sub> + 1/<i>R</i><sub>2</sub> + 1/<i>R</i><sub>3</sub>', '<i>R</i><sub>tot</sub> = <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> + <i>R</i><sub>3</sub>', '<i>R</i><sub>tot</sub> = 1/<i>R</i><sub>1</sub> + 1/<i>R</i><sub>2</sub> + 1/<i>R</i><sub>3</sub>', '<i>R</i><sub>tot</sub> = (<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub>)/2'], a: 0, fb: [null, 'Dat geldt in serie.', 'Vergeet niet om aan het eind nog 1 gedeeld door te doen.', 'Nee.'], uitleg: 'Parallel: 1/<i>R</i><sub>tot</sub> = som van 1/<i>R</i>. Daarna nog omkeren: <i>R</i><sub>tot</sub> = 1/(…).' },
    { id: 't12', v: 'Hoe verhouden de stroomsterktes in een parallelschakeling zich?', o: ['Ze zijn omgekeerd evenredig met de weerstanden', 'Ze zijn recht evenredig met de weerstanden', 'Ze zijn allemaal even groot', 'Ze hangen niet van de weerstanden af'], a: 0, uitleg: 'Parallel: <i>I</i> = <i>U</i>/<i>R</i> met dezelfde <i>U</i>: kleinere weerstand → grotere stroom.' },
    { id: 't13', v: 'Hoe groot is de totale weerstand van een parallelschakeling vergeleken met de afzonderlijke weerstanden?', o: ['Kleiner dan de kleinste weerstand', 'Groter dan de grootste weerstand', 'Gelijk aan het gemiddelde', 'Tussen de kleinste en de grootste in'], a: 0, fb: [null, 'Dat geldt in serie.', 'Nee.', 'Nee: elke extra tak maakt het voor de stroom makkelijker.'], uitleg: 'Parallel: elke extra weg maakt de totale weerstand kleiner, kleiner dan de kleinste.' },
    { id: 't14', v: 'Hoe groot is de totale weerstand van een serieschakeling vergeleken met de afzonderlijke weerstanden?', o: ['Groter dan de grootste weerstand', 'Kleiner dan de kleinste weerstand', 'Gelijk aan de grootste weerstand', 'Gelijk aan het gemiddelde'], a: 0, uitleg: 'Serie: optellen, dus groter dan elk van de weerstanden.' },
    { id: 't15', v: 'Hoe zijn de apparaten in een huis op het lichtnet aangesloten?', o: ['Parallel', 'In serie', 'Gemengd', 'Afwisselend in serie en parallel'], a: 0, uitleg: 'Parallel: elk apparaat krijgt 230 V en werkt los van de andere.' },
    { id: 't16', v: 'Hoe vind je de spanning over één weerstand in een serieschakeling (voorbeeld 6)?', o: ['Eerst <i>R</i><sub>tot</sub>, dan <i>I</i> = <i>U</i><sub>tot</sub>/<i>R</i><sub>tot</sub>, dan <i>U</i> = <i>I</i>·<i>R</i>', 'Gewoon <i>U</i> = <i>U</i><sub>tot</sub>', '<i>U</i> = <i>U</i><sub>tot</sub> gedeeld door het aantal weerstanden', '<i>U</i> = <i>R</i>/<i>U</i><sub>tot</sub>'], a: 0, fb: [null, 'Dat geldt parallel.', 'Alleen als de weerstanden gelijk zijn.', 'Nee.'], uitleg: 'Wet van Ohm meerdere keren toepassen: op het geheel en daarna op het onderdeel.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Totale weerstand, stroom en spanning in één serie- of parallelschakeling.',
    templates: [
    { id: 'b-Rs', titel: '<i>R</i><sub>tot</sub> in serie', gen(H) {
        const r = R3(), n = H.kies([2, 3]); const rr = r.slice(0, n), R = rr.reduce((a, b) => a + b, 0);
        const fig = S.schema({ t: 'ser', e: rr.map((x, i) => ({ t: 'R', l: x + ' Ω', n: 'R' + sub[i] })) }, { bron: '' });
        return { tekst: `${n} weerstanden (${rr.map(x => x + ' Ω').join(', ')}) staan in serie.<br>Bereken de totale weerstand.`, fig, antw: R, dim: 'R', sig: sigInt(R), marge: 0.01, eenheid: 'Ω',
          uitleg: H.uitw(rr.map((x, i) => `<i>R</i>${sub[i]} = ${x} Ω`), '<i>R</i><sub>tot</sub>', [`Serie: <i>R</i><sub>tot</sub> = ${rr.join(' + ')} = ${R} Ω`]) }; } },
    { id: 'b-Rp', titel: '<i>R</i><sub>tot</sub> parallel', gen(H) {
        const r = R3(), n = H.kies([2, 2, 3]); const rr = r.slice(0, n), R = S.par(...rr);
        const fig = S.schema({ t: 'par', e: rr.map((x, i) => ({ t: 'R', l: x + ' Ω', n: 'R' + sub[i] })) }, { bron: '' });
        return { tekst: `${n} weerstanden (${rr.map(x => x + ' Ω').join(', ')}) staan parallel.<br>Bereken de totale weerstand.`, fig, antw: R, dim: 'R', sig: 2, eenheid: 'Ω',
          valk: [[1 / R, 'Je vergat de laatste stap: je hebt 1/<i>R</i><sub>tot</sub> uitgerekend. Doe nog 1 gedeeld door je uitkomst.'], [rr.reduce((a, b) => a + b, 0), 'Dat is de serieformule. Parallel geldt 1/<i>R</i><sub>tot</sub> = 1/<i>R</i>₁ + 1/<i>R</i>₂ + …']],
          uitleg: H.uitw(rr.map((x, i) => `<i>R</i>${sub[i]} = ${x} Ω`), '<i>R</i><sub>tot</sub>', [`Parallel: 1/<i>R</i><sub>tot</sub> = ${rr.map(x => '1/' + x).join(' + ')} = ${H.f(1 / R, 3)} Ω⁻¹`, `<i>R</i><sub>tot</sub> = 1/${H.f(1 / R, 3)} = ${H.f(R, 3)} Ω`]) }; } },
    { id: 'b-Is', titel: 'Stroom in een serieschakeling', gen(H) {
        const r = R3(), U = H.kies([4.5, 6.0, 9.0, 12]); const R = r[0] + r[1] + r[2], I = U / R;
        const fig = S.schema({ t: 'ser', e: r.map((x, i) => ({ t: 'R', l: x + ' Ω', n: 'R' + sub[i] })) }, { bron: H.f(U, 2) + ' V' });
        return { tekst: `Drie weerstanden staan in serie op een spanningsbron van ${H.f(U, 2)} V.<br>Bereken de stroomsterkte.`, fig, antw: I, dim: 'Ia', sig: 2, eenheid: H.kies(['A', 'mA']),
          uitleg: H.uitw([r.map((x, i) => `<i>R</i>${sub[i]} = ${x} Ω`).join(', '), `<i>U</i><sub>tot</sub> = ${H.f(U, 2)} V`], '<i>I</i>', [`<i>R</i><sub>tot</sub> = ${r.join(' + ')} = ${R} Ω`, `<i>I</i> = <i>U</i><sub>tot</sub>/<i>R</i><sub>tot</sub> = ${H.f(U, 2)} / ${R} = ${H.f(I, 3)} A`]) }; } },
    { id: 'b-Udeel', titel: 'Spanning over één weerstand in serie (voorbeeld 6)', gen(H) {
        const r = R3(), U = H.kies([4.5, 6.0, 9.0, 12, 24]), k = H.int(0, 2); const R = r[0] + r[1] + r[2], I = U / R, Uk = I * r[k];
        const fig = S.schema({ t: 'ser', e: r.map((x, i) => ({ t: 'R', l: x + ' Ω', n: 'R' + sub[i] })) }, { bron: H.f(U, 2) + ' V' });
        return { tekst: `Drie koolweerstanden staan in serie op ${H.f(U, 2)} V (zie schema).<br>Bereken de spanning over de weerstand van ${r[k]} Ω.`, fig, antw: Uk, dim: 'U', sig: 2, eenheid: 'V',
          uitleg: H.uitw([r.map((x, i) => `<i>R</i>${sub[i]} = ${x} Ω`).join(', '), `<i>U</i><sub>tot</sub> = ${H.f(U, 2)} V`], `<i>U</i> over ${r[k]} Ω`, [`<i>R</i><sub>tot</sub> = ${R} Ω`, `<i>I</i> = ${H.f(U, 2)} / ${R} = ${H.f(I, 3)} A`, `<i>U</i> = <i>IR</i> = ${H.f(I, 3)} × ${r[k]} = ${H.f(Uk, 3)} V`, `(of met verhoudingen: <i>U</i> = ${r[k]}/${R} × ${H.f(U, 2)})`]) }; } },
    { id: 'b-Ip', titel: 'Totale stroom in een parallelschakeling', gen(H) {
        const r = R3().slice(0, 2), U = H.kies([4.5, 5.0, 6.0, 9.0, 12]); const I1 = U / r[0], I2 = U / r[1], I = I1 + I2;
        const fig = S.schema({ t: 'par', e: r.map((x, i) => ({ t: 'R', l: x + ' Ω', n: 'R' + sub[i] })) }, { bron: H.f(U, 2) + ' V', onder: [{ t: 'A' }] });
        return { tekst: `Twee weerstanden van ${r[0]} Ω en ${r[1]} Ω staan parallel op ${H.f(U, 2)} V.<br>Bereken de stroomsterkte die de stroommeter aangeeft.`, fig, antw: I, dim: 'Ia', sig: 2, eenheid: 'A',
          uitleg: H.uitw([`<i>R</i>₁ = ${r[0]} Ω, <i>R</i>₂ = ${r[1]} Ω`, `<i>U</i> = ${H.f(U, 2)} V over elke weerstand`], '<i>I</i><sub>tot</sub>', [`<i>I</i>₁ = <i>U</i>/<i>R</i>₁ = ${H.f(U, 2)} / ${r[0]} = ${H.f(I1, 3)} A`, `<i>I</i>₂ = ${H.f(U, 2)} / ${r[1]} = ${H.f(I2, 3)} A`, `<i>I</i><sub>tot</sub> = <i>I</i>₁ + <i>I</i>₂ = ${H.f(I, 3)} A`]) }; } },
    { id: 'b-Itak', titel: 'Stroom door één tak', gen(H) {
        const r = R3(), U = H.kies([3.0, 4.5, 6.0, 9.0, 12]), k = H.int(0, 2); const I = U / r[k];
        const fig = S.schema({ t: 'par', e: r.map((x, i) => ({ t: 'R', l: x + ' Ω', n: 'R' + sub[i] })) }, { bron: H.f(U, 2) + ' V' });
        return { tekst: `Drie weerstanden staan parallel op een spanningsbron van ${H.f(U, 2)} V (zie schema).<br>Bereken de stroomsterkte door de weerstand van ${r[k]} Ω.`, fig, antw: I, dim: 'Ia', sig: 2, eenheid: H.kies(['A', 'mA']),
          valk: [[U / (r[0] + r[1] + r[2]), 'Je rekende alsof de weerstanden in serie staan. Parallel staat over elke weerstand de volle spanning.'], [U / 3 / r[k], 'Parallel wordt de spanning niet verdeeld: over elke tak staat de volle ' + H.f(U, 2) + ' V.']],
          uitleg: H.uitw([`<i>R</i> = ${r[k]} Ω`, `parallel: <i>U</i> = ${H.f(U, 2)} V over elke tak`], '<i>I</i>', [`<i>I</i> = <i>U</i>/<i>R</i> = ${H.f(U, 2)} / ${r[k]} = ${H.f(I, 3)} A`]) }; } },
    { id: 'b-Rx', titel: 'Onbekende weerstand parallel (voorbeeld 7)', gen(H) {
        const R1 = H.kies([24, 30, 36, 47]), R2 = H.kies([36, 56, 68, 82]), Rx = H.kies([20, 33, 39, 54, 100]), U = H.kies([5.0, 6.0, 9.0]); const It = U / S.par(R1, R2, Rx), Itr = H.n(It, It, 2), Rt = U / Itr.v, inv = 1 / Rt - 1 / R1 - 1 / R2;
        if (inv < 0.25 / Rt) return this.gen(H);
        const Rw = 1 / inv;
        return { tekst: `Drie weerstanden staan parallel op ${H.f(U, 2)} V: ${R1} Ω, ${R2} Ω en een onbekende weerstand. De totale stroomsterkte is ${Itr.t} A.<br>Bereken de onbekende weerstand.`, antw: Rw, dim: 'R', sig: 2, eenheid: 'Ω', marge: 0.04,
          uitleg: H.uitw([`<i>R</i>₁ = ${R1} Ω, <i>R</i>₂ = ${R2} Ω`, `<i>U</i> = ${H.f(U, 2)} V, <i>I</i><sub>tot</sub> = ${Itr.t} A`], '<i>R</i>₃', [`<i>R</i><sub>tot</sub> = <i>U</i>/<i>I</i><sub>tot</sub> = ${H.f(U, 2)} / ${Itr.t} = ${H.f(Rt, 4)} Ω`, `1/<i>R</i>₃ = 1/${H.f(Rt, 4)} − 1/${R1} − 1/${R2} = ${H.f(inv, 3)} Ω⁻¹`, `<i>R</i>₃ = ${H.f(Rw, 3)} Ω`, '<span class="let">Reken tussendoor niet af: kleine afrondingen geven hier al snel een paar procent verschil.</span>']) }; } },
    { id: 'b-gelijk', titel: 'Gelijke lampjes parallel', gen(H) {
        const n = H.kies([2, 3, 4, 5]), Rl = H.kies([12, 15, 18, 24, 30, 36]); const Rt = Rl / n;
        return { tekst: `${n} gelijke lampjes, elk met een weerstand van ${Rl} Ω, staan parallel.<br>Bereken de totale weerstand.`, antw: Rt, dim: 'R', sig: 2, eenheid: 'Ω',
          uitleg: H.uitw([`${n} × ${Rl} Ω parallel`], '<i>R</i><sub>tot</sub>', [`1/<i>R</i><sub>tot</sub> = ${n} × 1/${Rl} = ${n}/${Rl}`, `<i>R</i><sub>tot</sub> = ${Rl}/${n} = ${H.f(Rt, 3)} Ω`, '<span class="let">n gelijke weerstanden parallel: <i>R</i><sub>tot</sub> = <i>R</i>/n.</span>']) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Redeneren over spanningsdeling, stroomdeling, kapotte lampjes en een regelbare weerstand.',
    items: [
    { id: 'u01', type: 'twee', v: 'Twee weerstanden van 100 Ω en 300 Ω staan in serie op 10 V.<br><b>Over welke weerstand staat de grootste spanning?</b>', o1: ['Over 300 Ω', 'Over 100 Ω', 'Over beide even groot'], a1: 0,
      o2: ['Door beide loopt dezelfde stroom, dus <i>U</i> = <i>IR</i> is het grootst bij de grootste <i>R</i>', 'Over de kleinste weerstand, want daar gaat de stroom het makkelijkst doorheen', 'In serie staat over elke component de volle spanning', 'De stroom door 300 Ω is groter dan die door 100 Ω, dus de spanning ook'], a2: 0,
      fb1: [null, 'Kijk naar <i>U</i> = <i>IR</i> met gelijke <i>I</i>.', 'Dat geldt parallel.'], fb2: [null, 'In serie is de stroom gelijk.', 'Dat geldt parallel.', 'In serie is de stroom overal gelijk.'], uitleg: 'Serie: spanningen evenredig met de weerstanden. 300 Ω krijgt 7,5 V, 100 Ω krijgt 2,5 V.' },
    { id: 'u02', type: 'twee', v: 'Twee weerstanden van 25 Ω en 50 Ω staan parallel op 5,0 V.<br><b>Door welke weerstand loopt de grootste stroom?</b>', o1: ['Door 25 Ω', 'Door 50 Ω', 'Door beide even groot'], a1: 0,
      o2: ['Over beide staat 5,0 V, dus <i>I</i> = <i>U</i>/<i>R</i> is het grootst bij de kleinste <i>R</i>', 'De grootste weerstand trekt de meeste stroom, want <i>P</i> = <i>I</i>²<i>R</i>', 'De stroom is in de hele schakeling gelijk, dus ook door 25 Ω en 50 Ω', 'De spanning over 25 Ω is groter'], a2: 0,
      fb1: [null, 'Kijk naar <i>I</i> = <i>U</i>/<i>R</i>.', 'Dat geldt in serie.'], fb2: [null, 'Andersom.', 'Dat geldt in serie.', 'Parallel staat over elke tak dezelfde spanning.'], uitleg: 'Parallel: stromen omgekeerd evenredig met de weerstanden. 25 Ω: 0,20 A; 50 Ω: 0,10 A.' },
    { id: 'u03', type: 'twee', v: 'Je zet een weerstand van 10 Ω parallel aan een weerstand van 1000 Ω.<br><b>Hoe groot is de totale weerstand ongeveer?</b>', o1: ['Iets kleiner dan 10 Ω', 'Ongeveer 505 Ω', '1010 Ω', 'Iets groter dan 1000 Ω'], a1: 0,
      o2: ['Parallel is de totale weerstand altijd kleiner dan de kleinste weerstand', 'Parallel ligt de totale weerstand midden tussen de twee waarden in', 'Parallel tel je de weerstanden op', 'De grootste weerstand bepaalt hoe groot de totale weerstand is'], a2: 0,
      fb1: [null, 'Het gemiddelde klopt niet.', 'Dat is serie.', 'Nee.'], fb2: [null, 'Nee.', 'Dat is serie.', 'Juist de kleinste bepaalt het meest.'], uitleg: '1/<i>R</i> = 1/10 + 1/1000 = 0,101 → <i>R</i> = 9,9 Ω.' },
    { id: 'u04', type: 'twee', v: 'Op een prikkabel (230 V) branden lampjes parallel. Je prikt er een extra lampje bij.<br><b>Wat gebeurt er met de andere lampjes?</b>', o1: ['Ze blijven even fel branden', 'Ze gaan minder fel branden', 'Ze gaan feller branden'], a1: 0,
      o2: ['Over elk lampje blijft 230 V staan, dus de stroom erdoor verandert niet', 'De stroom wordt over meer lampjes verdeeld, dus elk lampje krijgt minder', 'De 230 V wordt over meer lampjes verdeeld, dus de rest brandt zwakker', 'Het extra lampje neemt spanning weg'], a2: 0,
      fb1: [null, 'Parallel krijgt elk lampje de volle spanning.', 'Nee.'], fb2: [null, 'De bron levert gewoon meer stroom.', 'Dat gebeurt in serie.', 'Parallel niet.'], uitleg: 'Parallel: elk lampje heeft een eigen kring met 230 V. Er komt alleen extra stroom bij.' },
    { id: 'u05', type: 'twee', v: 'Je prikt een extra lampje parallel op een prikkabel.<br><b>Wat gebeurt er met de totale weerstand van de schakeling?</b>', o1: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk'], a1: 0,
      o2: ['Er komt een extra weg bij voor de stroom: de totale stroom neemt toe bij dezelfde spanning', 'Er komt een weerstand bij de schakeling bij, dus wordt de totale weerstand ook groter', 'Elk lampje heeft dezelfde weerstand, dus blijft de totale weerstand van de kabel gelijk', 'De spanning wordt kleiner'], a2: 0,
      fb1: [null, 'Dat geldt in serie.', 'De totale stroom verandert wel.'], fb2: [null, 'Dat geldt in serie.', 'Het aantal takken verandert.', 'Nee.'], uitleg: '<i>I</i><sub>tot</sub> neemt toe, <i>U</i> blijft 230 V → <i>R</i><sub>tot</sub> = <i>U</i>/<i>I</i><sub>tot</sub> neemt af.' },
    { id: 'u06', type: 'twee', v: 'Drie gelijke lampjes staan parallel op een batterij. Het middelste lampje gaat kapot.<br><b>Wat gebeurt er met de stroom die de batterij levert?</b>', o1: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk'], a1: 0,
      o2: ['Er loopt geen stroom meer door de kapotte tak; de andere stromen veranderen niet', 'De stroom van het kapotte lampje gaat nu door de andere twee lampjes heen lopen', 'De batterij levert altijd dezelfde stroom, hoeveel lampjes er ook op aangesloten zijn', 'De spanning van de batterij wordt kleiner'], a2: 0,
      fb1: [null, 'Er valt een tak weg.', 'Er valt een tak weg.'], fb2: [null, 'De andere lampjes houden dezelfde spanning en dus dezelfde stroom.', 'Nee, dat hangt van de schakeling af.', 'De spanning blijft (ongeveer) gelijk.'], uitleg: 'Twee takken over: <i>I</i><sub>tot</sub> = 2/3 van eerst. Over de andere lampjes staat nog steeds dezelfde spanning.' },
    { id: 'u07', type: 'twee', v: 'Drie lampjes staan <b>in serie</b>. Eén lampje gaat kapot.<br><b>Wat gebeurt er met de andere lampjes?</b>', o1: ['Ze gaan uit', 'Ze branden feller', 'Ze branden even fel'], a1: 0,
      o2: ['Er is maar één stroomkring; die is nu onderbroken', 'Er staat nu meer spanning over de andere lampjes', 'De andere lampjes krijgen de stroom van het kapotte lampje', 'Elk lampje heeft een eigen kring'], a2: 0,
      fb1: [null, 'Er loopt helemaal geen stroom meer.', 'De kring is onderbroken.'], fb2: [null, 'Er loopt geen stroom meer.', 'Nee.', 'Dat is parallel.'], uitleg: 'Serie: één kring. Onderbroken → geen stroom → alle lampjes uit.' },
    { id: 'u08', type: 'twee', v: 'Een ledlampje brandt normaal op 1,6 V. Je wilt het aansluiten op een batterij van 4,5 V met een extra weerstand.<br><b>Hoe schakel je die weerstand?</b>', o1: ['In serie met het ledlampje', 'Parallel aan het ledlampje'], a1: 0,
      o2: ['In serie verdeelt de spanning zich: de weerstand neemt 2,9 V voor zijn rekening', 'Parallel deelt de spanning zich: de led krijgt 1,6 V en de weerstand 2,9 V', 'Parallel gaat een deel van de stroom door de weerstand en brandt de led op 1,6 V', 'De weerstand maakt de spanning van de batterij kleiner'], a2: 0,
      fb1: [null, 'Parallel staat er nog steeds 4,5 V over de led.'], fb2: [null, 'Parallel staat over beide de volle spanning.', 'Parallel verandert de spanning over de led niet.', 'De batterij blijft 4,5 V.'], uitleg: 'Spanningsdeling in serie: 4,5 V = 1,6 V (led) + 2,9 V (weerstand).' },
    { id: 'u09', type: 'twee', v: 'In de keuken zijn een magnetron en een koelkast op het lichtnet (230 V) aangesloten.<br><b>Hoe zijn ze geschakeld?</b>', o1: ['Parallel', 'In serie'], a1: 0,
      o2: ['Beide moeten 230 V krijgen en los van elkaar aan en uit kunnen', 'In serie krijgt elk apparaat 230 V en kunnen ze allebei tegelijk aan', 'Parallel loopt er door beide apparaten altijd precies dezelfde stroom', 'Zo is de totale weerstand het grootst'], a2: 0,
      fb1: [null, 'Dan zou de koelkast uitgaan als de magnetron uit staat.'], fb2: [null, 'In serie wordt de spanning verdeeld.', 'Nee: de stromen verschillen.', 'Parallel is de totale weerstand juist kleiner.'], uitleg: 'Parallel: elk apparaat krijgt de volle netspanning en werkt onafhankelijk.' },
    { id: 'u10', type: 'twee', v: 'Over een weerstand in serie met een lampje staat 2,0 V; de bron levert 6,0 V.<br><b>Hoe groot is de spanning over het lampje?</b>', o1: ['4,0 V', '6,0 V', '2,0 V', '8,0 V'], a1: 0,
      o2: ['In serie geldt <i>U</i><sub>tot</sub> = <i>U</i><sub>1</sub> + <i>U</i><sub>2</sub>', 'In serie is de spanning overal gelijk', 'De spanningen worden vermenigvuldigd', 'De spanning van de bron telt op bij die over de weerstand'], a2: 0,
      fb1: [null, 'Dan blijft er niets over voor de weerstand.', 'Dat geldt alleen als ze gelijk zijn.', 'Je moet aftrekken.'], fb2: [null, 'Dat geldt parallel.', 'Nee.', 'Nee: de bronspanning wordt verdeeld.'], uitleg: '6,0 = 2,0 + <i>U</i><sub>lampje</sub> → <i>U</i><sub>lampje</sub> = 4,0 V.' },
    { id: 'u11', type: 'twee', v: 'Een lampje is aangesloten tussen uiteinde A van een regelbare weerstand en de schuif. De bron (20 V) staat over de hele regelbare weerstand A–B.<br><b>Naar welke kant schuif je om het lampje zo zwak mogelijk te laten branden?</b>', o1: ['Helemaal naar A', 'Helemaal naar B', 'Precies in het midden'], a1: 0,
      o2: ['Dan staat er (bijna) geen spanning tussen A en de schuif, en dus over het lampje', 'Dan loopt de stroom door de hele regelbare weerstand en daarna pas door het lampje', 'Dan is de weerstand van het lampje zelf het grootst, zodat er minder stroom loopt', 'Dan krijgt het lampje de helft van de spanning'], a2: 0,
      fb1: [null, 'Dan staat het lampje over bijna de hele weerstand: de meeste spanning.', 'Dan krijgt het lampje ongeveer de helft.'], fb2: [null, 'Het gaat om het stuk tussen A en de schuif.', 'De weerstand van het lampje verandert hierdoor niet.', 'Dat is in het midden.'], uitleg: 'Het lampje staat parallel aan het stuk A–schuif. Hoe kleiner dat stuk, hoe kleiner de spanning over het lampje (spanningsdeling).' },
    { id: 'u12', type: 'twee', v: 'Zelfde schakeling: lampje tussen A en de schuif, 20 V over A–B. Je wilt precies 10 V over het lampje.<br><b>Waar moet de schuif staan?</b>', o1: ['Iets rechts van het midden (naar B)', 'Precies in het midden', 'Iets links van het midden (naar A)'], a1: 0,
      o2: ['Met het lampje parallel wordt blok A kleiner dan deel A alleen, dus deel A moet groter zijn dan deel B', 'In het midden is de weerstand van A gelijk aan die van B, dus krijgt elk deel precies 10 V, ook met het lampje', 'Het lampje neemt zelf geen spanning weg en heeft dus geen invloed op hoe A en B de 20 V verdelen', 'Links van het midden is deel A groter'], a2: 0,
      fb1: [null, 'Met het lampje erbij is het blok A + lampje kleiner dan deel B.', 'Dan krijgt het lampje minder dan 10 V.'], fb2: [null, 'Het lampje staat parallel aan deel A en verlaagt die weerstand.', 'Juist wel: parallel verlaagt het de weerstand van dat stuk.', 'Andersom: naar A wordt deel A kleiner.'], uitleg: 'Parallel aan het lampje wordt het blok A kleiner dan deel A. Voor 10 V moet dat blok even groot zijn als deel B, dus moet deel A groter zijn: schuif iets naar B.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Voorschakelweerstand, zekering, achterruitverwarming, onbekende weerstand, (I,U)-diagram.',
    templates: [
    { id: 'g-led', titel: 'Extra weerstand voor een ledlampje (opgave 45)', steun: ['b-Udeel'], gen(H) {
        const Ul = H.kies([1.6, 1.8, 2.0, 2.2]), I = H.kies([15, 18, 20, 25, 30]), Ub = H.kies([4.5, 5.0, 6.0, 9.0]); const R = (Ub - Ul) / (I / 1000);
        return { tekst: `Een ledlampje brandt normaal als de spanning erover ${H.f(Ul, 2)} V is; de stroomsterkte is dan ${I} mA. Je wilt het lampje aansluiten op een batterij van ${H.f(Ub, 2)} V met een extra weerstand in serie.<br>Bereken de waarde van de extra weerstand.`, antw: R, dim: 'R', sig: 2, eenheid: 'Ω',
          valk: [[Ub / (I / 1000), 'Je rekende met de spanning van de batterij. Over de weerstand staat alleen wat er overblijft: ' + H.f(Ub, 2) + ' − ' + H.f(Ul, 2) + ' V.'], [Ul / (I / 1000), 'Dat is de weerstand van het ledlampje zelf.']],
          uitleg: H.uitw([`<i>U</i><sub>led</sub> = ${H.f(Ul, 2)} V, <i>I</i> = ${I} mA = ${H.f(I / 1000, 2)} A`, `<i>U</i><sub>bron</sub> = ${H.f(Ub, 2)} V`], '<i>R</i>', [`Serie: <i>U</i><sub>R</sub> = ${H.f(Ub, 2)} − ${H.f(Ul, 2)} = ${H.f(Ub - Ul, 2)} V`, `In serie is de stroom gelijk: <i>I</i> = ${H.f(I / 1000, 2)} A`, `<i>R</i> = <i>U</i><sub>R</sub>/<i>I</i> = ${H.f(Ub - Ul, 2)} / ${H.f(I / 1000, 2)} = ${H.f(R, 3)} Ω`]) }; } },
    { id: 'g-zekering', titel: 'Slaat de zekering door? (opgave 47)', steun: ['b-Ip'], gen(H) {
        const Rk = H.kies([25, 29, 33, 40]), Im = H.n(4.0, 9.0, 2), extra = H.kies([['een waterkoker', 8.7], ['een broodrooster', 3.9], null]); const Ik = 230 / Rk; let It = Ik + Im.v; let tx = '';
        if (extra) { It += extra[1]; tx = ` en door ${extra[0]} ${H.f(extra[1], 2)} A`; }
        return { tekst: `In de keuken staan een koelkast (weerstand ${Rk} Ω) en een magnetron parallel op het lichtnet (230 V). Door de magnetron loopt ${Im.t} A${tx}. De zekering schakelt uit boven 16 A.<br>Bereken de totale stroomsterkte als alles tegelijk aan staat.`, antw: It, dim: 'Ia', sig: 2, eenheid: 'A',
          uitleg: H.uitw([`<i>U</i> = 230 V, <i>R</i><sub>koelkast</sub> = ${Rk} Ω`, `<i>I</i><sub>magnetron</sub> = ${Im.t} A${extra ? `, <i>I</i> = ${H.f(extra[1], 2)} A` : ''}`], '<i>I</i><sub>tot</sub>', [`<i>I</i><sub>koelkast</sub> = 230 / ${Rk} = ${H.f(Ik, 3)} A`, `<i>I</i><sub>tot</sub> = ${H.f(Ik, 3)} + ${Im.t}${extra ? ' + ' + H.f(extra[1], 2) : ''} = ${H.f(It, 3)} A`, It > 16 ? 'Dat is meer dan 16 A: de zekering schakelt uit.' : 'Dat is minder dan 16 A: de zekering blijft aan.']) }; } },
    { id: 'g-ruit', titel: 'Achterruitverwarming (opgave 46)', steun: ['b-gelijk'], gen(H) {
        const n = H.kies([6, 8, 10]), d = H.kies([0.20, 0.25, 0.30]), l = H.kies([0.80, 1.0, 1.2]); const A = Math.PI * (d / 2 * 1e-3) ** 2, R1 = 1.1e-6 * l / A, Rt = R1 / n, I = 12 / Rt;
        const wat = H.kies(['I', 'E']);
        const st = [`<i>A</i> = π<i>r</i>² = π × (${H.f(d / 2 * 1e-3, 3)})² = ${H.f(A, 3)} m²`, `<i>R</i><sub>draad</sub> = ρ<i>l</i>/<i>A</i> = 1,1·10⁻⁶ × ${H.f(l, 2)} / ${H.f(A, 3)} = ${H.f(R1, 3)} Ω`, `${n} draden parallel: <i>R</i><sub>tot</sub> = ${H.f(R1, 3)} / ${n} = ${H.f(Rt, 3)} Ω`, `<i>I</i><sub>tot</sub> = 12 / ${H.f(Rt, 3)} = ${H.f(I, 3)} A`];
        const geg = [`${n} parallelle nichroomdraden, <i>l</i> = ${H.f(l, 2)} m, <i>d</i> = ${H.f(d, 2)} mm`, 'ρ<sub>nichroom</sub> = 1,1·10⁻⁶ Ω m, <i>U</i> = 12 V'];
        if (wat === 'I') return { tekst: `De achterruitverwarming van een auto bestaat uit ${n} parallelle draden van nichroom, elk ${H.f(l, 2)} m lang met een diameter van ${H.f(d, 2)} mm. De verwarming is aangesloten op de accu van 12 V.<br>Bereken de totale stroomsterkte door de achterruitverwarming. (ρ<sub>nichroom</sub> = 1,1·10⁻⁶ Ω m)`, antw: I, dim: 'Ia', sig: 2, eenheid: 'A',
          uitleg: H.uitw(geg, '<i>I</i><sub>tot</sub>', st) };
        return { tekst: `De achterruitverwarming van een auto bestaat uit ${n} parallelle draden van nichroom, elk ${H.f(l, 2)} m lang met een diameter van ${H.f(d, 2)} mm. De verwarming is aangesloten op de accu van 12 V.<br>Bereken hoeveel elektrische energie er per seconde in de verwarming wordt omgezet. (ρ<sub>nichroom</sub> = 1,1·10⁻⁶ Ω m)`, antw: 12 * I, dim: 'E', sig: 2, eenheid: 'J',
          uitleg: H.uitw(geg, 'Δ<i>E</i> per seconde', st.concat([`Per seconde: <i>Q</i> = ${H.f(I, 3)} C, Δ<i>E</i> = <i>U</i>·<i>Q</i> = 12 × ${H.f(I, 3)} = ${H.f(12 * I, 3)} J`])) }; } },
    { id: 'g-onbekend', titel: 'Derde weerstand erbij (opgave 44)', steun: ['b-Ip', 'b-Rx'], gen(H) {
        const R1 = H.kies([20, 25, 30]), R2 = H.kies([40, 50, 60]), U = H.kies([5.0, 6.0]), Rx = H.kies([30, 40, 47, 56, 68]); const It = U / R1 + U / R2 + U / Rx, Itr = H.n(It, It, 2); const Ix = Itr.v - U / R1 - U / R2;
        if (Ix < 0.25 * Itr.v) return this.gen(H);
        const Rw = U / Ix;
        return { tekst: `Twee weerstanden van ${R1} Ω en ${R2} Ω staan parallel op ${H.f(U, 2)} V. Er wordt een derde, onbekende weerstand parallel bij geschakeld. De totale stroomsterkte is dan ${Itr.t} A.<br>Bereken de onbekende weerstand.`, antw: Rw, dim: 'R', sig: 2, eenheid: 'Ω', marge: 0.04,
          uitleg: H.uitw([`<i>R</i>₁ = ${R1} Ω, <i>R</i>₂ = ${R2} Ω, <i>U</i> = ${H.f(U, 2)} V`, `<i>I</i><sub>tot</sub> = ${Itr.t} A`], '<i>R</i>₃', [`<i>I</i>₁ = ${H.f(U, 2)} / ${R1} = ${H.f(U / R1, 3)} A, <i>I</i>₂ = ${H.f(U, 2)} / ${R2} = ${H.f(U / R2, 3)} A`, `<i>I</i>₃ = ${Itr.t} − ${H.f(U / R1, 3)} − ${H.f(U / R2, 3)} = ${H.f(Ix, 3)} A`, `<i>R</i>₃ = <i>U</i>/<i>I</i>₃ = ${H.f(U, 2)} / ${H.f(Ix, 3)} = ${H.f(Rw, 3)} Ω`]) }; } },
    { id: 'g-lampjes', titel: 'Weerstand van één lampje uit de stroommeter (opgave 41)', steun: ['b-gelijk'], gen(H) {
        const n = H.kies([2, 3, 4]), U = H.kies([4.5, 6.0, 9.0]), I = H.int(24, 60) * 10; const Rt = U / (I / 1000), Rl = Rt * n;
        const fig = S.schema({ t: 'par', e: Array.from({ length: n }, () => ({ t: 'L' })) }, { bron: H.f(U, 2) + ' V', onder: [{ t: 'A', l: I + ' mA' }] });
        return { tekst: `In de schakeling staan ${n} gelijke lampjes parallel op ${H.f(U, 2)} V. De stroommeter geeft ${I} mA aan.<br>Bereken de weerstand van één lampje.`, fig, antw: Rl, dim: 'R', sig: 2, eenheid: 'Ω',
          valk: [[Rt, 'Dat is de totale weerstand van alle lampjes samen. Eén lampje heeft een ' + n + ' keer zo grote weerstand.']],
          uitleg: H.uitw([`<i>U</i> = ${H.f(U, 2)} V, <i>I</i><sub>tot</sub> = ${I} mA = ${H.f(I / 1000, 2)} A`, `${n} gelijke lampjes parallel`], '<i>R</i><sub>lampje</sub>', [`<i>R</i><sub>tot</sub> = ${H.f(U, 2)} / ${H.f(I / 1000, 2)} = ${H.f(Rt, 3)} Ω`, `<i>R</i><sub>lampje</sub> = ${n} × ${H.f(Rt, 3)} = ${H.f(Rl, 3)} Ω`, `(of: per lampje <i>I</i> = ${H.f(I / n, 3)} mA, <i>R</i> = ${H.f(U, 2)} / ${H.f(I / n / 1000, 3)})`]) }; } },
    { id: 'g-min', titel: 'Kleinste totale weerstand (opgave 48)', steun: ['b-Rp'], gen(H) {
        const a = H.kies([[4.0, 6.0, 8.0, 10], [2.0, 5.0, 10, 20], [3.0, 6.0, 9.0, 12], [10, 15, 22, 33]]); const R = S.par(...a);
        return { tekst: `Je hebt vier weerstanden: ${a.map(x => H.f(x, 2) + ' Ω').join(', ')}.<br>Bereken de kleinste totale weerstand die je met deze vier weerstanden kunt maken.`, antw: R, dim: 'R', sig: 2, eenheid: 'Ω',
          valk: [[a.reduce((p, q) => p + q, 0), 'Dat is de grootste totale weerstand (alles in serie). De kleinste krijg je met alles parallel.'], [1 / R, 'Je vergat de laatste stap: 1 gedeeld door je uitkomst.']],
          uitleg: H.uitw([a.map(x => H.f(x, 2) + ' Ω').join(', ')], 'kleinste <i>R</i><sub>tot</sub>', ['De kleinste totale weerstand krijg je als alle weerstanden parallel staan', `1/<i>R</i><sub>tot</sub> = ${a.map(x => '1/' + H.f(x, 2)).join(' + ')} = ${H.f(1 / R, 3)}`, `<i>R</i><sub>tot</sub> = ${H.f(R, 3)} Ω`]) }; } },
    { id: 'g-diag', titel: 'Lampje en weerstand parallel uit een diagram (opgave 49)', steun: ['b-Ip'], gen(H) {
        const Imax = H.kies([46, 48, 50]), U0 = H.kies([2.4, 2.6]), Rr = H.kies([110, 125]); const lamp = lampPunten(Imax, U0, 5.5);
        const o = { x: { max: 5.5, stap: 0.25, lab: 'U (V)', elke: 4 }, y: { max: 55, stap: 2.5, lab: 'I (mA)', elke: 4 } };
        let fig = H.svgGrafiek(Object.assign({ lijnen: [lamp, [[0, 0], [5.5, 5500 / Rr]]] }, o));
        fig = S.labels(fig, o, [[1.2, Imax * Math.tanh(1.2 / U0) + 3, 'lampje', '#d6336c'], [3.6, 3600 / Rr - 6, 'weerstand', '#1c7ed6']]);
        const U = H.kies([2.0, 3.0, 4.0, 5.0]); const Il = Imax * Math.tanh(U / U0), Iw = U * 1000 / Rr, It = Il + Iw;
        return { tekst: `In het diagram staan de (<i>I</i>,<i>U</i>)-grafieken van een lampje en een ohmse weerstand. Ze worden <b>parallel</b> aangesloten op een spanningsbron van ${H.f(U, 2)} V.<br>Bepaal de totale stroomsterkte die de bron levert.`, fig, antw: It / 1000, dim: 'Ia', sig: 2, eenheid: 'mA', marge: 0.05,
          uitleg: H.uitw(['(<i>I</i>,<i>U</i>)-diagram', `parallel: over beide ${H.f(U, 2)} V`], '<i>I</i><sub>tot</sub>', [`Aflezen bij ${H.f(U, 2)} V: <i>I</i><sub>lampje</sub> ≈ ${H.f(Il, 2)} mA en <i>I</i><sub>weerstand</sub> ≈ ${H.f(Iw, 2)} mA`, `<i>I</i><sub>tot</sub> = ${H.f(Il, 2)} + ${H.f(Iw, 2)} = ${H.f(It, 3)} mA`, '<span class="let">Aflezen: je antwoord mag 5% afwijken.</span>']) }; } },
    { id: 'g-deken', titel: 'Elektrische deken met drie standen (opgave 51)', steun: ['b-Rs', 'b-gelijk'], gen(H) {
        const R = H.kies([480, 529, 575, 610]), stand = H.kies(['I', 'II', 'III']);
        const Rt = stand === 'I' ? 2 * R : stand === 'II' ? R : R / 2, I = 230 / Rt;
        const besch = { I: 'In stand I staan de twee draden in serie.', II: 'In stand II is maar één draad aangesloten.', III: 'In stand III staan de twee draden parallel.' }[stand];
        const st = stand === 'I' ? `<i>R</i><sub>tot</sub> = ${R} + ${R} = ${2 * R} Ω` : stand === 'II' ? `<i>R</i><sub>tot</sub> = ${R} Ω` : `<i>R</i><sub>tot</sub> = ${R}/2 = ${H.f(R / 2, 4)} Ω`;
        return { tekst: `In een elektrische deken zitten twee even lange verwarmingsdraden, elk met een weerstand van ${R} Ω. De deken is aangesloten op 230 V. ${besch}<br>Bereken de stroomsterkte door de deken in stand ${stand}.`, antw: I, dim: 'Ia', sig: 2, eenheid: H.kies(['A', 'mA']),
          uitleg: H.uitw([`<i>R</i><sub>draad</sub> = ${R} Ω`, '<i>U</i> = 230 V', besch], '<i>I</i>', [st, `<i>I</i> = 230 / ${H.f(Rt, 4)} = ${H.f(I, 3)} A`]) }; } }
  ]}
  ]
};
})();
