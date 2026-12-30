/* Individueel oefenen – Combineren VWO 6 · H15 Golven en deeltjes, sinds 17 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §15.1 + §15.2', '§15.1 t/m §15.3' en '§15.1 t/m §15.4' van; de engine verdeelt de paragrafen evenredig.
   Niveau zoals Rekenen – gevorderd. Zoals in H15: BiNaS 7A/7B/24 zoekt de leerling op; E_k,max = E_f − E_u, λ = h/√(2meU),
   p = h/λ, E_k = p²/2m, Heisenberg en R = 1,25·A^(1/3) fm staan in de vraag. Gebruikt window.V6H15 (UIT, tabel 24).
   Geen opgaven uit v6-h15-toets.js hergebruikt (tralie en liniaal, fotocel natrium, nikkel, atoomstructuur, waterstof, wit licht).
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const W = window.V6H15, HP = 6.626e-34, C = 2.998e8, EL = 1.602e-19, ME = 9.109e-31, MP = 1.6726e-27, rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
const UIT = W.UIT;
const B7 = 'Zoek de constanten op in BiNaS tabel 7A en 7B.';
const EKM = 'Voor de grootste kinetische energie van een vrijgemaakt elektron geldt <i>E</i><sub>k,max</sub> = <i>E</i><sub>f</sub> − <i>E</i><sub>u</sub>.';
const DB = 'Voor de debrogliegolflengte geldt λ = <i>h</i>/<i>p</i> = <i>h</i>/(<i>mv</i>).';
const HB = 'Voor de onbepaaldheid geldt Δ<i>x</i>·<i>m</i>Δ<i>v</i> ≥ <i>h</i>/4π.';
const LET = t => `<span class="let">${t}</span>`;
const kom = x => String(x).replace('.', ',');
const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §15.1 + §15.2 ═══════════ */
add([1, 2], { id: 'k-tralie-eV', titel: 'Fotonenergie van licht dat een tralie buigt', gen(H) {
    const N = H.kies([300, 500, 600]), lam = H.int(420, 680) * 1e-9, d = 1e-3 / N, a = deg(Math.asin(lam / d)), at = Math.round(a * 10) / 10, lr = d * Math.sin(rad(at)), E = HP * C / lr / EL;
    return { tekst: `Een laser schijnt op een tralie met ${N} lijnen per mm. Het eerste orde maximum ligt onder een hoek van ${kom(at.toFixed(1))}° met de rechtdoor-richting. ${B7}<br>Bereken de energie van een foton van dit licht in eV.`, antw: E * EL, dim: 'E', sig: 2, eenheid: 'eV',
      valk: [[HP * C / (d * Math.cos(rad(at))) , 'Gebruik <i>d</i> sin α = <i>n</i>λ (sinus, niet cosinus).'], [HP * C / lr, 'Dat is de energie in J; deel door <i>e</i> voor eV.']],
      uitleg: H.uitw([`<i>d</i> = 1/${N} mm = ${H.f(d, 3)} m, α = ${kom(at.toFixed(1))}°, <i>n</i> = 1`], '<i>E</i><sub>f</sub> in eV', [`λ = <i>d</i> sin α = ${H.f(d, 3)} × sin ${kom(at.toFixed(1))}° = ${H.f(lr, 3)} m`, `<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${H.f(HP * C / lr, 3)} J`, `${H.f(HP * C / lr, 3)} / 1,602·10⁻¹⁹ = ${H.f(E, 3)} eV`]) }; } });

add([1, 2], { id: 'k-tralie-fotocel', titel: 'Licht uit een tralie-meting op een fotocel', gen(H) {
    const m = H.kies(['cesium', 'rubidium', 'kalium', 'natrium', 'lithium']), Eu = UIT[m][1], N = H.kies([300, 500, 600]), l = H.n(1.00, 2.00, 3), x = H.n(0.20, 0.60, 2);
    const d = 1e-3 / N, a = Math.atan(x.v / l.v), lam = d * Math.sin(a), Ef = HP * C / lam / EL, Ek = Ef - Eu;
    if (Ek < 0.1 || lam < 380e-9 || lam > 700e-9) return this.gen(H);
    return { tekst: `Licht valt op een tralie met ${N} lijnen per mm. Op een scherm op ${l.t} m afstand ligt het eerste orde maximum ${x.t} m naast het midden. Hetzelfde licht valt op een fotocel met een kathode van ${m}. ${EKM} Zoek de uittree-energie op in BiNaS tabel 24.<br>Bereken <i>E</i><sub>k,max</sub> van de vrijgemaakte elektronen in eV.`, antw: Ek * EL, dim: 'E', sig: 2, eenheid: 'eV',
      valk: [[(HP * C / (d * x.v / l.v) / EL - Eu) * EL, 'Bereken eerst de hoek met tan α = <i>x</i>/<i>ℓ</i>, en gebruik dan sin α.'], [Ef * EL, 'Trek de uittree-energie er nog van af.']],
      uitleg: H.uitw([`<i>d</i> = ${H.f(d, 3)} m, <i>ℓ</i> = ${l.t} m, <i>x</i> = ${x.t} m`, `<i>E</i><sub>u</sub> = ${kom(Eu)} eV (${m}, BiNaS 24)`], '<i>E</i><sub>k,max</sub>', [`tan α = ${x.t}/${l.t} → α = ${H.f(deg(a), 3)}°`, `λ = <i>d</i> sin α = ${H.f(lam, 3)} m`, `<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${H.f(Ef * EL, 3)} J = ${H.f(Ef, 3)} eV`, `<i>E</i><sub>k,max</sub> = ${H.f(Ef, 3)} − ${kom(Eu)} = ${H.f(Ek, 3)} eV`]) }; } });

add([1, 2], { id: 'k-golf-deeltje', type: 'twee', v: 'Licht geeft een interferentiepatroon achter een tralie, en het maakt elektronen vrij uit een metaal.<br><b>Wat laten die twee proeven zien?</b>',
  o1: ['Interferentie laat het golfkarakter zien, het foto-elektrisch effect het deeltjeskarakter', 'Allebei het golfkarakter: een golf met genoeg amplitude kan ook elektronen losmaken', 'Interferentie laat het deeltjeskarakter zien, het foto-elektrisch effect het golfkarakter'], a1: 0,
  o2: ['Interferentie komt door weglengteverschillen; bij het foto-elektrisch effect geeft één foton <i>hf</i> aan één elektron', 'Bij beide proeven gaat het om de intensiteit: veel licht geeft een feller patroon en ook elektronen met meer energie', 'Golven kunnen geen elektronen vrijmaken en deeltjes geven geen patroon, dus kan maar één van de twee proeven kloppen'], a2: 0,
  fb1: [null, 'Het foto-elektrisch effect hangt af van de frequentie per foton, niet van de intensiteit: dat past niet bij een golf.', 'Een interferentiepatroon kun je alleen met golven verklaren.'],
  uitleg: 'Licht gedraagt zich als golf (interferentie, buiging) én als deeltje (fotonen met <i>E</i> = <i>hf</i>). Welk karakter je ziet, hangt af van de proef.' });

/* ═══════════ … + §15.3 ═══════════ */
add([1, 3], { id: 'k-foto-debroglie', titel: 'Debrogliegolflengte van een foto-elektron', gen(H) {
    const m = H.kies(['cesium', 'kalium', 'natrium', 'zink', 'koper']), Eu = UIT[m][1], lam = H.int(150, 400) * 1e-9, Ef = HP * C / lam / EL, Ek = Ef - Eu;
    if (Ek < 0.2) return this.gen(H);
    const v = Math.sqrt(2 * Ek * EL / ME), ld = HP / (ME * v);
    return { tekst: `Licht met een golflengte van ${Math.round(lam * 1e9)} nm valt op ${m}. ${EKM} ${DB} ${B7} Zoek de uittree-energie op in BiNaS tabel 24.<br>Bereken de debrogliegolflengte van de snelste vrijgemaakte elektronen.`, antw: ld, dim: 'L', sig: 2, eenheid: 'nm',
      valk: [[lam, 'Dat is de golflengte van het licht, niet van het elektron.'], [HP / (ME * Math.sqrt(2 * Ef * EL / ME)), 'Trek eerst de uittree-energie af.']],
      uitleg: H.uitw([`λ<sub>licht</sub> = ${Math.round(lam * 1e9)} nm`, `<i>E</i><sub>u</sub> = ${kom(Eu)} eV`], 'λ<sub>elektron</sub>', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${H.f(Ef, 3)} eV → <i>E</i><sub>k,max</sub> = ${H.f(Ef, 3)} − ${kom(Eu)} = ${H.f(Ek, 3)} eV = ${H.f(Ek * EL, 3)} J`, `<i>v</i> = √(2<i>E</i><sub>k</sub>/<i>m</i>) = ${H.f(v, 3)} m s⁻¹`, `λ = <i>h</i>/(<i>mv</i>) = ${H.f(ld, 3)} m`]) }; } });

add([1, 3], { id: 'k-foton-vs-elektron', titel: 'Foton en elektron met dezelfde golflengte', gen(H) {
    const lam = H.kies([0.10, 0.20, 0.50, 1.0, 2.0]) * 1e-9, Ef = HP * C / lam, v = HP / (ME * lam), Ek = 0.5 * ME * v * v, r = Ef / Ek;
    return { tekst: `Een foton en een elektron hebben allebei een golflengte van ${kom(lam * 1e9)} nm. ${DB} ${B7}<br>Bereken hoeveel keer zo groot de energie van het foton is als de kinetische energie van het elektron.`, antw: r, dim: '-', sig: 2,
      valk: [[1 / r, 'Je hebt de verhouding omgedraaid.']],
      uitleg: H.uitw([`λ = ${H.f(lam, 2)} m`], '<i>E</i><sub>f</sub>/<i>E</i><sub>k</sub>', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${H.f(Ef, 3)} J`, `<i>v</i> = <i>h</i>/(<i>m</i>λ) = ${H.f(v, 3)} m s⁻¹ → <i>E</i><sub>k</sub> = ½<i>mv</i>² = ${H.f(Ek, 3)} J`, `${H.f(Ef, 3)} / ${H.f(Ek, 3)} = ${H.f(r, 3)}`]) }; } });

/* ═══════════ … + §15.4 ═══════════ */
add([1, 4], { id: 'k-foton-impuls-elektron', titel: 'Elektron met de impuls van een foton', gen(H) {
    const lam = H.int(100, 700) * 1e-9, p = HP / lam, Ek = p * p / (2 * ME) / EL;
    return { tekst: `Een foton heeft een golflengte van ${Math.round(lam * 1e9)} nm. Voor de impuls van een foton geldt <i>p</i> = <i>h</i>/λ. Een elektron heeft dezelfde impuls; voor zijn kinetische energie geldt <i>E</i><sub>k</sub> = <i>p</i>²/2<i>m</i>. ${B7}<br>Bereken de kinetische energie van het elektron in eV.`, antw: Ek * EL, dim: 'E', sig: 2, eenheid: 'eV',
      valk: [[HP * C / lam, 'Dat is de energie van het foton. Het elektron heeft dezelfde impuls, niet dezelfde energie.']],
      uitleg: H.uitw([`λ = ${Math.round(lam * 1e9)} nm`, '<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg'], '<i>E</i><sub>k</sub> in eV', [`<i>p</i> = <i>h</i>/λ = ${H.f(p, 3)} kg m s⁻¹`, `<i>E</i><sub>k</sub> = <i>p</i>²/2<i>m</i> = ${H.f(Ek * EL, 3)} J = ${H.f(Ek, 3)} eV`]) }; } });

add([1, 4], { id: 'k-een-foton', type: 'twee', v: 'Je laat licht zo zwak op een dubbelspleet vallen dat er steeds maar één foton tegelijk onderweg is. Na lange tijd zie je toch een interferentiepatroon.<br><b>Hoe verklaar je dat?</b>',
  o1: ['De golffunctie van elk foton geeft de kans op elke plek; veel fotonen vullen die kansverdeling', 'De fotonen blijven achter de spleten hangen en botsen daar later tegen elkaar, wat strepen geeft', 'Er gaan door toeval toch steeds twee fotonen tegelijk door de spleten, en die interfereren'], a1: 0,
  o2: ['Ψ² is groot bij de maxima en nul bij de minima', 'Elk foton splitst in twee halve fotonen', 'Het patroon ontstaat pas als je de lamp feller zet'], a2: 0,
  fb1: [null, 'Er is steeds maar één foton onderweg.', 'Dat is uitgesloten bij deze proef.'],
  uitleg: 'Waar een foton terechtkomt is toeval; de kans wordt bepaald door Ψ². Elk foton gaat "door beide spleten" als golf en komt als deeltje op één plek aan. Na veel fotonen zie je het patroon van Ψ².' });

/* ═══════════ §15.2 + … ═══════════ */
add([2, 3], { id: 'k-elektron-kristal', titel: 'Elektronen op een kristal als tralie', gen(H) {
    const U = H.kies([50, 80, 100, 150, 200]), d = H.kies([0.20, 0.25, 0.30, 0.35]) * 1e-9, lam = HP / Math.sqrt(2 * ME * EL * U), a = deg(Math.asin(lam / d));
    return { tekst: `Elektronen worden versneld met een spanning van ${U} V. Voor hun golflengte geldt λ = <i>h</i>/√(2<i>meU</i>). Ze vallen op een kristal waarvan de atoomrijen zich gedragen als een tralie met <i>d</i> = ${kom(d * 1e9)} nm. ${B7}<br>Bereken de hoek van het eerste orde maximum.`, antw: a, dim: 'hoek', sig: 2, eenheid: '°',
      valk: [[deg(Math.atan(lam / d)), 'Gebruik <i>d</i> sin α = <i>n</i>λ.']],
      uitleg: H.uitw([`<i>U</i> = ${U} V, <i>d</i> = ${H.f(d, 2)} m`], 'α', [`λ = <i>h</i>/√(2<i>meU</i>) = 6,626·10⁻³⁴ / √(2 × 9,109·10⁻³¹ × 1,602·10⁻¹⁹ × ${U}) = ${H.f(lam, 3)} m`, `sin α = λ/<i>d</i> = ${H.f(lam / d, 3)} → α = ${H.f(a, 3)}°`]) }; } });

add([2, 3], { id: 'k-elektron-interferentie', type: 'twee', v: 'Een bundel elektronen gaat door een dun kristal. Op het scherm ontstaan ringen, net als bij licht door een tralie.<br><b>Wat laat dat zien?</b>',
  o1: ['Elektronen hebben een golfkarakter', 'Elektronen zijn eigenlijk fotonen', 'Het kristal zendt zelf licht uit'], a1: 0,
  o2: ['Interferentie kan alleen bij golven; de golflengte is λ = <i>h</i>/<i>p</i>', 'Elektronen botsen als deeltjes terug tegen de atomen in het kristal', 'Het scherm laat alleen licht zien, dus elektronen worden daar fotonen'], a2: 0,
  fb1: [null, 'Elektronen hebben massa en lading.', 'De ringen komen van de elektronen.'],
  uitleg: 'Het patroon van maxima en minima ontstaat door interferentie van de debrogliegolven van de elektronen aan de regelmatige atoomrijen; het kristal werkt als een tralie (Davisson en Germer).' });

add([2, 4], { id: 'k-spleet-hoek', titel: 'Spleetbreedte en spreiding van fotonen', gen(H) {
    const lam = H.int(450, 650) * 1e-9, dx = H.kies([1, 2, 5, 10, 20]) * 1e-6, p = HP / lam, dp = HP / (4 * Math.PI * dx), r = dp / p;
    return { tekst: `Licht van ${Math.round(lam * 1e9)} nm gaat door een spleet van ${dx * 1e6} µm breed. De plaatsonbepaaldheid in de breedterichting is dan Δ<i>x</i> = de spleetbreedte. Voor de impuls van een foton geldt <i>p</i> = <i>h</i>/λ; voor de onbepaaldheid Δ<i>x</i>·Δ<i>p</i> ≥ <i>h</i>/4π.<br>Bereken de minimale verhouding Δ<i>p</i><sub>x</sub>/<i>p</i> (een maat voor hoe sterk de bundel uitwaaiert).`, antw: r, dim: '-', sig: 2,
      valk: [[1 / r, 'Je hebt de verhouding omgedraaid.'], [r * 4 * Math.PI, 'Vergeet 4π niet: Δ<i>p</i> ≥ <i>h</i>/(4πΔ<i>x</i>).']],
      uitleg: H.uitw([`λ = ${Math.round(lam * 1e9)} nm, Δ<i>x</i> = ${dx * 1e6} µm`], 'Δ<i>p</i>/<i>p</i>', [`<i>p</i> = <i>h</i>/λ = ${H.f(p, 3)} kg m s⁻¹`, `Δ<i>p</i> = <i>h</i>/(4πΔ<i>x</i>) = ${H.f(dp, 3)} kg m s⁻¹`, `Δ<i>p</i>/<i>p</i> = λ/(4πΔ<i>x</i>) = ${H.f(r, 3)}`, LET('Smallere spleet → grotere spreiding: hetzelfde als bij buiging van een golf.')]) }; } });

add([2, 4], { id: 'k-smalle-spleet', type: 'twee', v: 'Je maakt de spleet waar elektronen doorheen gaan steeds smaller.<br><b>Wat gebeurt er met het patroon op het scherm?</b>',
  o1: ['Het wordt breder', 'Het wordt smaller', 'Het blijft gelijk'], a1: 0,
  o2: ['Kleinere Δ<i>x</i> geeft volgens Heisenberg een grotere Δ<i>p</i><sub>x</sub>: de elektronen waaieren verder uit', 'Er gaan minder elektronen door de spleet, dus het patroon op het scherm wordt smaller', 'De golflengte van de elektronen wordt in een smalle spleet kleiner, dus minder buiging'], a2: 0,
  fb1: [null, 'Je zou dat verwachten bij kogeltjes, niet bij golven.', 'De spleet beïnvloedt de spreiding.'],
  uitleg: 'Een smallere spleet legt de plaats nauwkeuriger vast. Dan moet de impuls in de breedterichting onbepaalder worden (Δ<i>x</i>·Δ<i>p</i> ≥ <i>h</i>/4π): het buigingspatroon wordt breder.' });

/* ═══════════ §15.3 + §15.4 ═══════════ */
add([3, 4], { id: 'k-elektron-U-dx', titel: 'Plaatsonbepaaldheid van een versneld elektron', gen(H) {
    const U = H.kies([10, 50, 100, 500, 1000]), pct = H.kies([0.1, 0.5, 1.0, 2.0]), v = Math.sqrt(2 * EL * U / ME), dv = v * pct / 100, dx = HP / (4 * Math.PI * ME * dv);
    return { tekst: `Een elektron wordt vanuit stilstand versneld met ${U} V. De snelheid is bekend met een onbepaaldheid van ${kom(pct)}%. ${HB} ${B7}<br>Bereken de minimale onbepaaldheid in de plaats van het elektron.`, antw: dx, dim: 'L', sig: 2, eenheid: 'nm',
      valk: [[HP / (4 * Math.PI * ME * v), 'Gebruik de onbepaaldheid Δ<i>v</i> (' + kom(pct) + '% van <i>v</i>), niet <i>v</i> zelf.'], [HP / (ME * dv), 'Vergeet 4π niet.']],
      uitleg: H.uitw([`<i>U</i> = ${U} V, Δ<i>v</i> = ${kom(pct)}% van <i>v</i>`], 'Δ<i>x</i>', [`<i>eU</i> = ½<i>mv</i>² → <i>v</i> = √(2<i>eU</i>/<i>m</i>) = ${H.f(v, 3)} m s⁻¹`, `Δ<i>v</i> = ${H.f(dv, 3)} m s⁻¹`, `Δ<i>x</i> ≥ <i>h</i>/(4π<i>m</i>Δ<i>v</i>) = ${H.f(dx, 3)} m`]) }; } });

add([3, 4], { id: 'k-kern-proton', titel: 'Proton met een golflengte zo groot als de kern', gen(H) {
    const A = H.kies([12, 16, 27, 56, 108, 208]), R = 1.25e-15 * Math.cbrt(A), lam = 2 * R, p = HP / lam, Ek = p * p / (2 * MP) / EL / 1e6;
    return { tekst: `Voor de straal van een kern met massagetal <i>A</i> geldt <i>R</i> = 1,25·<i>A</i><sup>1/3</sup> fm. Een proton heeft een debrogliegolflengte gelijk aan de diameter van een kern met <i>A</i> = ${A}. Gebruik <i>p</i> = <i>h</i>/λ en <i>E</i><sub>k</sub> = <i>p</i>²/2<i>m</i>. ${B7}<br>Bereken de kinetische energie van het proton in MeV.`, antw: Ek * 1.602e-13, dim: 'E', sig: 2, eenheid: 'MeV',
      valk: [[(HP / R) ** 2 / (2 * MP), 'De golflengte is de diameter, 2<i>R</i>.'], [(HP / lam) ** 2 / (2 * ME), 'Gebruik de massa van het proton (BiNaS 7B).']],
      uitleg: H.uitw([`<i>A</i> = ${A}`, '<i>m</i><sub>p</sub> = 1,6726·10⁻²⁷ kg'], '<i>E</i><sub>k</sub>', [`<i>R</i> = 1,25 × ${A}<sup>1/3</sup> = ${H.f(R * 1e15, 3)} fm → λ = 2<i>R</i> = ${H.f(lam, 3)} m`, `<i>p</i> = <i>h</i>/λ = ${H.f(p, 3)} kg m s⁻¹`, `<i>E</i><sub>k</sub> = <i>p</i>²/2<i>m</i> = ${H.f(Ek * 1.602e-13, 3)} J = ${H.f(Ek, 3)} MeV`]) }; } });

add([3, 4], { id: 'k-zwaar-golf', type: 'twee', v: 'Een elektron en een proton hebben dezelfde snelheid.<br><b>Welk deeltje laat het duidelijkst golfgedrag zien (bijvoorbeeld bij een tralie)?</b>',
  o1: ['Het elektron', 'Het proton', 'Ze zijn gelijk'], a1: 0,
  o2: ['λ = <i>h</i>/(<i>mv</i>): het lichtere elektron heeft de grotere golflengte', 'Het proton heeft lading +<i>e</i>, en alleen positieve deeltjes buigen', 'λ = <i>h</i>/(<i>mv</i>): het zwaardere proton heeft de grotere golflengte'], a2: 0,
  fb1: [null, 'Bij dezelfde snelheid heeft het proton een 1836 keer zo grote impuls.', 'De massa verschilt.'],
  uitleg: 'De debrogliegolflengte λ = <i>h</i>/(<i>mv</i>) is bij gelijke snelheid omgekeerd evenredig met de massa. Een grotere golflengte geeft grotere buigingshoeken: duidelijker golfgedrag.' });

window.COMBI.v6h15 = L;
})();
