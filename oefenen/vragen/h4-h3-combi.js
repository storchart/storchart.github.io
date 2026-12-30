/* Individueel oefenen – Combi-oefenen H3 Kracht en beweging (HAVO 4 én VWO 4), sinds 16 dec 2026
   Keuze Sjoerd: Gemengd oefenen krijgt een submenu met 'Alles door elkaar' en de stappen §3.1 + §3.2, §3.1 t/m §3.3,
   §3.1 t/m §3.4 en §3.1 t/m §3.5. Elke opgave hier combineert de stof uit minstens twee paragrafen ('echte combi'),
   pars = de paragrafen die je nodig hebt. gemengd.js maakt er per stap een set van; de engine verdeelt de paragrafen
   evenredig (bij 4 paragrafen elk 25 %). VWO 4 krijgt dezelfde situaties, maar lastiger (extra stap, omgekeerd rekenen,
   ½ρC<sub>w</sub>Av² met ρ uit BiNaS tabel 12) en twee eigen opgaven. Geen opgaven uit de toets (h4-h3-toets.js) hergebruiken.
   Formules uit de opgaven (kv², f·F_N) staan in de vraag, zoals in de paragraafbestanden.
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const G = 9.81, RHO = 1.293;   // RHO: BiNaS tabel 12, lucht (alleen VWO)
const F = s => `<i>F</i><sub>${s}</sub>`;
const BINAS = ' Zoek de dichtheid van lucht op in BiNaS (tabel 12).';

function maak(vwo) {
  const L = [];
  const add = (pars, o) => { o.pars = pars; L.push(o); };

  /* ═══════════ §3.1 + §3.2: veren, zwaartekracht en evenwicht ═══════════ */
  add([1, 2], { id: 'k-tafelveer', titel: 'Blok op tafel aan een veer', gen(H) {
      const m = H.n(1.5, 4.0, 2), C = H.int(8, 20) * 10, Fz = m.v * G, u = H.int(3, Math.floor(Fz / C * 100 * 0.8)) / 100;
      if (u < 0.03) return this.gen(H);
      const FN = Fz - C * u;
      if (!vwo) return { tekst: `Een blok van ${m.t} kg ligt op een tafel. Aan de bovenkant zit een veer met een veerconstante van ${C} N m⁻¹. Je trekt de veer recht omhoog, zodat hij ${Math.round(u * 100)} cm is uitgerekt. Het blok blijft op de tafel liggen.<br>Bereken de normaalkracht van de tafel op het blok.`, antw: FN, dim: 'F', sig: 2, eenheid: 'N',
        uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>C</i> = ${C} N m⁻¹, <i>u</i> = ${Math.round(u * 100)} cm = ${H.f(u, 2)} m`], F('N'), [`${F('v')} = <i>Cu</i> = ${C} × ${H.f(u, 2)} = ${H.f(C * u, 3)} N (omhoog)`, `${F('z')} = <i>mg</i> = ${m.t} × 9,81 = ${H.f(Fz, 3)} N (omlaag)`, `Evenwicht: ${F('N')} + ${F('v')} = ${F('z')}`, `${F('N')} = ${H.f(Fz, 3)} − ${H.f(C * u, 3)} = ${H.f(FN, 3)} N`]) };
      return { tekst: `Een blok van ${m.t} kg ligt op een tafel. Aan de bovenkant zit een veer met een veerconstante van ${C} N m⁻¹. Je trekt de veer recht omhoog, zodat hij ${Math.round(u * 100)} cm is uitgerekt. Het blok blijft nog op de tafel liggen.<br>Bereken hoeveel centimeter je de veer <b>nog verder</b> moet uitrekken om het blok net van de tafel te laten loskomen.`, antw: FN / C, dim: 'L', sig: 2, eenheid: 'cm',
        uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>C</i> = ${C} N m⁻¹, <i>u</i> = ${Math.round(u * 100)} cm`], 'extra uitrekking Δ<i>u</i>', [`${F('z')} = <i>mg</i> = ${m.t} × 9,81 = ${H.f(Fz, 3)} N`, `Het blok komt los als ${F('N')} = 0, dus als ${F('v')} = ${F('z')} = ${H.f(Fz, 3)} N`, `<i>u</i> = ${F('v')}/<i>C</i> = ${H.f(Fz, 3)} / ${C} = ${H.f(Fz / C, 3)} m = ${H.f(Fz / C * 100, 3)} cm`, `Δ<i>u</i> = ${H.f(Fz / C * 100, 3)} − ${Math.round(u * 100)} = ${H.f(FN / C * 100, 3)} cm`]) };
    } });

  add([1, 2], { id: 'k-veertest', titel: 'Veer ijken en dan een slee trekken', gen(H) {
      const mg = H.int(10, 40) * 10, u1 = H.n(2.0, 6.0, 2), u2 = H.n(5.0, 15, 2); const C = mg / 1000 * G / (u1.v / 100), Fw = C * u2.v / 100;
      if (!vwo) return { tekst: `Hang je een massa van ${mg} g aan een veer, dan rekt de veer ${u1.t} cm uit. Met dezelfde veer trek je een slee met <b>constante snelheid</b> over de sneeuw. De veer is dan ${u2.t} cm uitgerekt.<br>Bereken de weerstandskracht op de slee.`, antw: Fw, dim: 'F', sig: 2, eenheid: 'N',
        uitleg: H.uitw([`<i>m</i> = ${mg} g = ${H.f(mg / 1000, 2)} kg, <i>u</i><sub>1</sub> = ${u1.t} cm`, `<i>u</i><sub>2</sub> = ${u2.t} cm`], F('w'), [`Bij het hangende blokje is er evenwicht: ${F('v')} = ${F('z')} = ${H.f(mg / 1000, 2)} × 9,81 = ${H.f(mg / 1000 * G, 3)} N`, `<i>C</i> = ${F('v')}/<i>u</i> = ${H.f(mg / 1000 * G, 3)} / ${H.f(u1.v / 100, 2)} = ${H.f(C, 3)} N m⁻¹`, `Constante snelheid → ${F('res')} = 0 → ${F('w')} = ${F('v')} = <i>Cu</i><sub>2</sub>`, `${F('w')} = ${H.f(C, 3)} × ${H.f(u2.v / 100, 2)} = ${H.f(Fw, 3)} N`]) };
      const l0 = H.n(8.0, 15, 2), l1 = l0.v + u1.v, l2 = l0.v + u2.v;
      return { tekst: `Een veer is zonder belasting ${l0.t} cm lang. Hang je er een massa van ${mg} g aan, dan is de veer ${H.f(l1, 3)} cm lang. Met dezelfde veer trek je een slee met <b>constante snelheid</b> over de sneeuw. De veer is dan ${H.f(l2, 3)} cm lang.<br>Bereken de weerstandskracht op de slee.`, antw: Fw, dim: 'F', sig: 2, eenheid: 'N',
        uitleg: H.uitw([`<i>l</i><sub>0</sub> = ${l0.t} cm, <i>l</i><sub>1</sub> = ${H.f(l1, 3)} cm, <i>m</i> = ${mg} g`, `<i>l</i><sub>2</sub> = ${H.f(l2, 3)} cm`], F('w'), [`<i>u</i><sub>1</sub> = ${H.f(l1, 3)} − ${l0.t} = ${H.f(u1.v, 2)} cm; ${F('v')} = ${F('z')} = ${H.f(mg / 1000, 2)} × 9,81 = ${H.f(mg / 1000 * G, 3)} N`, `<i>C</i> = ${H.f(mg / 1000 * G, 3)} / ${H.f(u1.v / 100, 2)} = ${H.f(C, 3)} N m⁻¹`, `<i>u</i><sub>2</sub> = ${H.f(l2, 3)} − ${l0.t} = ${H.f(u2.v, 3)} cm`, `Constante snelheid → ${F('w')} = ${F('v')} = ${H.f(C, 3)} × ${H.f(u2.v / 100, 3)} = ${H.f(Fw, 3)} N`, '<span class="let">Reken eerst de lengte om naar de uitrekking.</span>']) };
    } });

  add([1, 2], { id: 'k-plank', titel: 'Plank aan twee veren', gen(H) {
      const mp = H.n(2.0, 6.0, 2), ml = H.n(3.0, 12, 2), C = H.int(15, 40) * 10; const Fz = (mp.v + ml.v) * G, u = Fz / 2 / C;
      if (!vwo) return { tekst: `Een plank van ${mp.t} kg hangt horizontaal aan twee gelijke veren naast elkaar (veerconstante ${C} N m⁻¹ per veer). Op de plank staat een pot van ${ml.t} kg in het midden.<br>Bereken de uitrekking van elke veer.`, antw: u, dim: 'L', sig: 2, eenheid: 'cm',
        uitleg: H.uitw([`<i>m</i> = ${mp.t} + ${ml.t} = ${H.f(mp.v + ml.v, 3)} kg`, `<i>C</i> = ${C} N m⁻¹ per veer, 2 veren`], '<i>u</i>', [`${F('z')} = <i>mg</i> = ${H.f(mp.v + ml.v, 3)} × 9,81 = ${H.f(Fz, 3)} N`, `Evenwicht: de twee veren dragen samen ${H.f(Fz, 3)} N, elk ${H.f(Fz / 2, 3)} N`, `<i>u</i> = ${F('v')}/<i>C</i> = ${H.f(Fz / 2, 3)} / ${C} = ${H.f(u, 3)} m = ${H.f(u * 100, 3)} cm`]) };
      const du = ml.v * G / 2 / C;
      return { tekst: `Een plank hangt horizontaal aan twee gelijke veren naast elkaar. Zet je een pot van ${ml.t} kg in het midden op de plank, dan zakt de plank nog ${H.f(du * 100, 2)} cm verder.<br>Bereken de veerconstante van één veer.`, antw: C, dim: 'C', sig: 2, eenheid: H.kies(['N m⁻¹', 'kN m⁻¹']),
        uitleg: H.uitw([`<i>m</i><sub>pot</sub> = ${ml.t} kg`, `Δ<i>u</i> = ${H.f(du * 100, 2)} cm per veer`], '<i>C</i>', [`Extra zwaartekracht: Δ${F('z')} = ${ml.t} × 9,81 = ${H.f(ml.v * G, 3)} N`, `Evenwicht: elke veer levert ${H.f(ml.v * G / 2, 3)} N extra`, `<i>C</i> = Δ${F('v')}/Δ<i>u</i> = ${H.f(ml.v * G / 2, 3)} / ${H.f(du, 2)} = ${H.f(C, 3)} N m⁻¹`, '<span class="let">De massa van de plank heb je niet nodig: je kijkt alleen naar de extra uitrekking.</span>']) };
    } });

  add([1, 2], { id: 'k-schaal', titel: 'Krachtenschaal: lamp aan een veer', gen(H) {
      const s = H.kies([2, 5, 10]), Lp = H.n(2.0, 6.0, 2), C = H.int(10, 40) * 10; const Fv = Lp.v * s, m = Fv / G, u = Fv / C;
      if (!vwo) return { tekst: `Een lamp hangt stil aan een veer. In een tekening is de veerkracht op de lamp getekend als een pijl van ${Lp.t} cm. De krachtenschaal is 1 cm ≙ ${s} N.<br>Bereken de massa van de lamp.`, antw: m, dim: 'm', sig: 2, eenheid: H.kies(['kg', 'g']),
        uitleg: H.uitw([`pijl ${Lp.t} cm, 1 cm ≙ ${s} N`], '<i>m</i>', [`${F('v')} = ${Lp.t} × ${s} = ${H.f(Fv, 3)} N`, `Evenwicht: ${F('z')} = ${F('v')} = ${H.f(Fv, 3)} N`, `<i>m</i> = ${F('z')}/<i>g</i> = ${H.f(Fv, 3)} / 9,81 = ${H.f(m, 3)} kg`]) };
      return { tekst: `Een lamp hangt stil aan een veer met een veerconstante van ${C} N m⁻¹. In een tekening is de <b>zwaartekracht</b> op de lamp getekend als een pijl van ${Lp.t} cm. De krachtenschaal is 1 cm ≙ ${s} N.<br>Bereken de uitrekking van de veer.`, antw: u, dim: 'L', sig: 2, eenheid: 'cm',
        uitleg: H.uitw([`pijl ${Lp.t} cm, 1 cm ≙ ${s} N`, `<i>C</i> = ${C} N m⁻¹`], '<i>u</i>', [`${F('z')} = ${Lp.t} × ${s} = ${H.f(Fv, 3)} N`, `Evenwicht: ${F('v')} = ${F('z')} = ${H.f(Fv, 3)} N`, `<i>u</i> = ${F('v')}/<i>C</i> = ${H.f(Fv, 3)} / ${C} = ${H.f(u, 3)} m = ${H.f(u * 100, 3)} cm`, '<span class="let">De pijllengte is niet de uitrekking: reken eerst om naar newton.</span>']) };
    } });

  add([1, 2], { id: 'k-drukveer', titel: 'Blok op een ingedrukte veer', gen(H) {
      const m = H.n(0.50, 2.5, 2), Fh = H.int(4, 20), C = H.int(20, 80) * 10; const u = (m.v * G + Fh) / C;
      if (!vwo) return { tekst: `Een blok van ${m.t} kg ligt stil op een rechtopstaande veer (veerconstante ${C} N m⁻¹). Je drukt met je hand met een kracht van ${Fh} N recht omlaag op het blok.<br>Bereken hoeveel de veer is ingedrukt.`, antw: u, dim: 'L', sig: 2, eenheid: 'cm',
        uitleg: H.uitw([`<i>m</i> = ${m.t} kg, ${F('hand')} = ${Fh} N`, `<i>C</i> = ${C} N m⁻¹`], '<i>u</i>', [`${F('z')} = ${m.t} × 9,81 = ${H.f(m.v * G, 3)} N`, `Evenwicht: ${F('v')} = ${F('z')} + ${F('hand')} = ${H.f(m.v * G, 3)} + ${Fh} = ${H.f(m.v * G + Fh, 3)} N`, `<i>u</i> = ${F('v')}/<i>C</i> = ${H.f(m.v * G + Fh, 3)} / ${C} = ${H.f(u, 3)} m = ${H.f(u * 100, 3)} cm`]) };
      const l0 = H.n(10, 20, 2), l = l0.v - u * 100;
      if (l < 3) return this.gen(H);
      return { tekst: `Een rechtopstaande veer (veerconstante ${C} N m⁻¹) is zonder belasting ${l0.t} cm lang. Je legt er een blok van ${m.t} kg op en drukt met je hand recht omlaag, zodat de veer nog ${H.f(l, 3)} cm lang is.<br>Bereken met welke kracht je hand op het blok drukt.`, antw: Fh, dim: 'F', sig: 2, eenheid: 'N',
        uitleg: H.uitw([`<i>l</i><sub>0</sub> = ${l0.t} cm, <i>l</i> = ${H.f(l, 3)} cm, <i>m</i> = ${m.t} kg`, `<i>C</i> = ${C} N m⁻¹`], F('hand'), [`<i>u</i> = ${l0.t} − ${H.f(l, 3)} = ${H.f(u * 100, 3)} cm, ${F('v')} = ${C} × ${H.f(u, 3)} = ${H.f(m.v * G + Fh, 3)} N`, `${F('z')} = ${m.t} × 9,81 = ${H.f(m.v * G, 3)} N`, `Evenwicht: ${F('hand')} = ${F('v')} − ${F('z')} = ${H.f(Fh, 3)} N`]) };
    } });

  add([1, 2], { id: 'k-mc-hang', titel: 'Krachten op een hangend blok', gen(H) {
      const m = H.n(0.20, 3.0, 2), Fz = m.v * G, t = x => H.f(x, 2) + ' N';
      return { mc: true, v: `Een blok van ${m.t} kg hangt stil aan een veer.<br><b>Hoe groot zijn de zwaartekracht en de veerkracht op het blok?</b>`,
        o: [`${F('z')} = ${t(Fz)} en ${F('v')} = ${t(Fz)}`, `${F('z')} = ${t(Fz)} en ${F('v')} = 0 N`, `${F('z')} = ${m.t} N en ${F('v')} = ${m.t} N`, `${F('z')} = ${t(Fz)} en ${F('v')} = ${t(2 * Fz)}`],
        fb: [null, 'De veer is uitgerekt en trekt dus aan het blok.', 'Massa (kg) is geen kracht: vermenigvuldig met <i>g</i>.', 'Het blok hangt stil: de krachten zijn in evenwicht.'],
        uitleg: `${F('z')} = <i>mg</i> = ${m.t} × 9,81 = ${t(Fz)} (§3.1). Het blok hangt stil, dus ${F('res')} = 0 en de veerkracht is even groot: ${t(Fz)} omhoog (§3.2).` };
    } });

  add([1, 2], { id: 'k-u-twee', type: 'twee', v: 'Een blok hangt stil aan een veer. Je hangt er een tweede, even zwaar blok onder. Beide blokken hangen daarna weer stil.<br><b>Wordt de uitrekking van de veer twee keer zo groot?</b>',
    o1: ['Ja', 'Nee'], a1: 0, fb1: [null, 'Kijk naar de zwaartekracht én naar evenwicht.'],
    o2: ['De zwaartekracht verdubbelt, dus in evenwicht de veerkracht ook; bij gelijke <i>C</i> verdubbelt <i>u</i>', 'De veerkracht blijft gelijk en de veerconstante wordt twee keer zo groot; daardoor verdubbelt ook <i>u</i>', 'De veer wordt door het extra blok slapper; bij een kleinere <i>C</i> wordt <i>u</i> meer dan twee keer zo groot', 'De resulterende kracht wordt twee keer zo groot'], a2: 0,
    fb2: [null, 'De veerconstante hoort bij de veer en verandert niet.', 'Binnen de wet van Hooke is <i>F</i><sub>v</sub> recht evenredig met <i>u</i>.', 'De blokken hangen stil: <i>F</i><sub>res</sub> = 0.'],
    uitleg: 'Evenwicht: <i>F</i><sub>v</sub> = <i>F</i><sub>z</sub>. Met twee blokken is <i>F</i><sub>z</sub> twee keer zo groot, dus ook <i>F</i><sub>v</sub> = <i>Cu</i>. <i>C</i> blijft gelijk, dus <i>u</i> wordt twee keer zo groot.' });

  add([1, 2], { id: 'k-boekstapel', type: 'twee', v: 'Een boek ligt stil op tafel. Je legt er een tweede boek bovenop.<br><b>Wordt de normaalkracht van de tafel op het onderste boek groter?</b>',
    o1: ['Ja', 'Nee'], a1: 0, fb1: [null, 'Het onderste boek blijft in evenwicht, maar er drukt nu meer op.'],
    o2: ['De tafel moet nu de zwaartekracht op beide boeken compenseren om evenwicht te houden', 'De normaalkracht is altijd gelijk aan de zwaartekracht op het onderste boek', 'De massa van het onderste boek wordt groter', 'De normaalkracht hangt alleen af van de tafel'], a2: 0,
    fb2: [null, 'Dat geldt alleen als er niets anders op het boek drukt.', 'De massa van een boek verandert niet.', 'De normaalkracht past zich aan zodat er evenwicht is.'],
    uitleg: 'Neem beide boeken samen: ze liggen stil, dus <i>F</i><sub>N</sub> = <i>F</i><sub>z,totaal</sub> = (<i>m</i><sub>1</sub> + <i>m</i><sub>2</sub>)·<i>g</i>. De normaalkracht wordt dus groter.' });

  /* ═══════════ + §3.3: de tweede wet van Newton ═══════════ */
  add([1, 2, 3], { id: 'k-veerkar', titel: 'Karretje getrokken met een veer', gen(H) {
      const m = H.n(0.50, 2.0, 2), C = H.int(10, 40) * 10, u = H.n(2.0, 8.0, 2), Fw = H.n(0.20, 1.5, 2); const Fv = C * u.v / 100, a = (Fv - Fw.v) / m.v;
      if (a < 0.3 || a > 4) return this.gen(H);
      if (!vwo) return { tekst: `Je trekt een karretje van ${m.t} kg vooruit met een veer (veerconstante ${C} N m⁻¹). De veer is ${u.t} cm uitgerekt. De weerstandskracht op het karretje is ${Fw.t} N.<br>Bereken de versnelling van het karretje.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
        uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>C</i> = ${C} N m⁻¹, <i>u</i> = ${u.t} cm`, `${F('w')} = ${Fw.t} N`], '<i>a</i>', [`${F('v')} = <i>Cu</i> = ${C} × ${H.f(u.v / 100, 2)} = ${H.f(Fv, 3)} N`, `${F('res')} = ${H.f(Fv, 3)} − ${Fw.t} = ${H.f(Fv - Fw.v, 3)} N`, `<i>a</i> = ${F('res')}/<i>m</i> = ${H.f(Fv - Fw.v, 3)} / ${m.t} = ${H.f(a, 3)} m s⁻²`]) };
      const v = H.n(1.0, 3.0, 2), t = v.v / a, mg = Math.round(m.v * 1000);
      return { tekst: `Je trekt een karretje van ${mg} g vanuit stilstand vooruit met een veer (veerconstante ${C} N m⁻¹). Je houdt de veer steeds ${u.t} cm uitgerekt. De weerstandskracht op het karretje is ${Fw.t} N.<br>Bereken hoelang het duurt tot het karretje een snelheid van ${v.t} m s⁻¹ heeft.`, antw: t, dim: 't', sig: 2, eenheid: 's',
        uitleg: H.uitw([`<i>m</i> = ${mg} g = ${H.f(m.v, 3)} kg, <i>C</i> = ${C} N m⁻¹, <i>u</i> = ${u.t} cm`, `${F('w')} = ${Fw.t} N, Δ<i>v</i> = ${v.t} m s⁻¹`], 'Δ<i>t</i>', [`${F('v')} = <i>Cu</i> = ${C} × ${H.f(u.v / 100, 2)} = ${H.f(Fv, 3)} N`, `${F('res')} = ${H.f(Fv, 3)} − ${Fw.t} = ${H.f(Fv - Fw.v, 3)} N`, `<i>a</i> = ${H.f(Fv - Fw.v, 3)} / ${H.f(m.v, 3)} = ${H.f(a, 3)} m s⁻²`, `Δ<i>t</i> = Δ<i>v</i>/<i>a</i> = ${v.t} / ${H.f(a, 3)} = ${H.f(t, 3)} s`]) };
    } });

  add([1, 3], { id: 'k-luchtkar', titel: 'Karretje op een luchtkussenbaan', gen(H) {
      const m = H.n(0.20, 0.80, 2), C = H.int(5, 30) * 10, u = H.n(1.0, 5.0, 2); const Fv = C * u.v / 100, a = Fv / m.v;
      if (a > 6 || a < 0.4) return this.gen(H);
      if (!vwo) return { tekst: `Een karretje van ${m.t} kg staat op een luchtkussenbaan (zonder wrijving). Je trekt het horizontaal met een veer (veerconstante ${C} N m⁻¹) die ${u.t} cm is uitgerekt.<br>Bereken de versnelling van het karretje.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
        uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>C</i> = ${C} N m⁻¹, <i>u</i> = ${u.t} cm = ${H.f(u.v / 100, 2)} m`], '<i>a</i>', [`${F('v')} = <i>Cu</i> = ${C} × ${H.f(u.v / 100, 2)} = ${H.f(Fv, 3)} N`, `Zonder wrijving is ${F('res')} = ${F('v')}`, `<i>a</i> = ${F('res')}/<i>m</i> = ${H.f(Fv, 3)} / ${m.t} = ${H.f(a, 3)} m s⁻²`]) };
      const aa = H.n(a * 0.95, a * 1.05, 2), mm = Fv / aa.v;
      return { tekst: `Een karretje staat op een luchtkussenbaan (zonder wrijving). Je trekt het horizontaal met een veer (veerconstante ${C} N m⁻¹) die ${u.t} cm is uitgerekt. Het karretje versnelt dan met ${aa.t} m s⁻².<br>Bereken de massa van het karretje in gram.`, antw: mm, dim: 'm', sig: 2, eenheid: 'g',
        uitleg: H.uitw([`<i>C</i> = ${C} N m⁻¹, <i>u</i> = ${u.t} cm`, `<i>a</i> = ${aa.t} m s⁻²`], '<i>m</i>', [`${F('v')} = <i>Cu</i> = ${C} × ${H.f(u.v / 100, 2)} = ${H.f(Fv, 3)} N = ${F('res')}`, `<i>m</i> = ${F('res')}/<i>a</i> = ${H.f(Fv, 3)} / ${aa.t} = ${H.f(mm, 3)} kg = ${H.f(mm * 1000, 3)} g`]) };
    } });

  add([1, 3], { id: 'k-schaalres', titel: 'Resulterende kracht uit een krachtenschaal', gen(H) {
      const s = H.kies([50, 100, 200, 500]), Lp = H.n(2.0, 6.0, 2), m = H.int(4, 20) * 10; const Fr = Lp.v * s, a = Fr / m;
      if (a > 4 || a < 0.5) return this.gen(H);
      if (!vwo) return { tekst: `In een tekening is de resulterende kracht op een scooter met berijder (samen ${m} kg) getekend als een pijl van ${Lp.t} cm. De krachtenschaal is 1 cm ≙ ${s} N.<br>Bereken de versnelling.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
        uitleg: H.uitw([`pijl ${Lp.t} cm, 1 cm ≙ ${s} N`, `<i>m</i> = ${m} kg`], '<i>a</i>', [`${F('res')} = ${Lp.t} × ${s} = ${H.f(Fr, 3)} N`, `<i>a</i> = ${F('res')}/<i>m</i> = ${H.f(Fr, 3)} / ${m} = ${H.f(a, 3)} m s⁻²`]) };
      const t = H.n(2.0, 5.0, 2), dv = a * t.v * 3.6;
      return { tekst: `In een tekening is de resulterende kracht op een scooter met berijder (samen ${m} kg) getekend als een pijl van ${Lp.t} cm in de bewegingsrichting. De krachtenschaal is 1 cm ≙ ${s} N. Deze kracht werkt ${t.t} s lang.<br>Bereken hoeveel de snelheid toeneemt, in km h⁻¹.`, antw: dv / 3.6, dim: 'v', sig: 2, eenheid: 'km h⁻¹',
        uitleg: H.uitw([`pijl ${Lp.t} cm, 1 cm ≙ ${s} N`, `<i>m</i> = ${m} kg, Δ<i>t</i> = ${t.t} s`], 'Δ<i>v</i>', [`${F('res')} = ${Lp.t} × ${s} = ${H.f(Fr, 3)} N`, `<i>a</i> = ${H.f(Fr, 3)} / ${m} = ${H.f(a, 3)} m s⁻²`, `Δ<i>v</i> = <i>a</i>Δ<i>t</i> = ${H.f(a, 3)} × ${t.t} = ${H.f(a * t.v, 3)} m s⁻¹ = ${H.f(dv, 3)} km h⁻¹`]) };
    } });

  add([1, 2, 3], { id: 'k-hijs', titel: 'Bouwkraan hijst een pallet', gen(H) {
      const m = H.int(4, 15) * 100, v = H.n(0.8, 2.5, 2), t = H.n(2.0, 6.0, 2); const a = v.v / t.v;
      const rem = vwo && H.r(0, 1) < 0.5, Fs = m * (G + (rem ? -a : a));
      const mt = vwo ? `${H.f(m / 1000, 2)} ton` : `${m} kg`;
      return { tekst: rem
          ? `Een bouwkraan hijst een pallet stenen van ${mt} omhoog met ${v.t} m s⁻¹. Bovenaan remt de pallet eenparig af en staat na ${t.t} s stil. Verwaarloos de luchtweerstand.<br>Bereken de spankracht in de kabel tijdens het afremmen.`
          : `Een bouwkraan hijst een pallet stenen van ${mt} vanuit stilstand omhoog. In ${t.t} s neemt de snelheid eenparig toe tot ${v.t} m s⁻¹. Verwaarloos de luchtweerstand.<br>Bereken de spankracht in de kabel tijdens het versnellen.`,
        antw: Fs, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
        uitleg: H.uitw([`<i>m</i> = ${mt}${vwo ? ` = ${m} kg` : ''}`, `Δ<i>v</i> = ${v.t} m s⁻¹, Δ<i>t</i> = ${t.t} s`], F('s'), [`<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${v.t} / ${t.t} = ${H.f(a, 3)} m s⁻²`, `${F('res')} = <i>ma</i> = ${m} × ${H.f(a, 3)} = ${H.f(m * a, 3)} N ${rem ? '(omlaag, want de pallet remt af)' : '(omhoog)'}`, `${F('z')} = <i>mg</i> = ${m} × 9,81 = ${H.f(m * G, 4)} N`, rem ? `${F('s')} = ${F('z')} − ${F('res')} = ${H.f(m * G, 4)} − ${H.f(m * a, 3)} = ${H.f(Fs, 4)} N` : `${F('s')} = ${F('z')} + ${F('res')} = ${H.f(m * G, 4)} + ${H.f(m * a, 3)} = ${H.f(Fs, 4)} N`]) };
    } });

  add([1, 2, 3], { id: 'k-vuurpijl', titel: 'Vuurpijl bij de start', gen(H) {
      const mg = H.int(8, 30) * 10, Fst = H.n(mg / 1000 * G * 2, mg / 1000 * G * 6, 2), t = H.n(0.20, 0.80, 2); const m = mg / 1000, a = (Fst.v - m * G) / m, v = a * t.v;
      if (!vwo) return { tekst: `Een vuurpijl van ${mg} g gaat recht omhoog. De stuwkracht is ${Fst.t} N. Verwaarloos de luchtweerstand en de massa van het verbrande kruit.<br>Bereken de versnelling van de vuurpijl bij de start.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
        uitleg: H.uitw([`<i>m</i> = ${mg} g = ${H.f(m, 2)} kg`, `${F('stuw')} = ${Fst.t} N`], '<i>a</i>', [`${F('z')} = ${H.f(m, 2)} × 9,81 = ${H.f(m * G, 3)} N`, `${F('res')} = ${Fst.t} − ${H.f(m * G, 3)} = ${H.f(Fst.v - m * G, 3)} N`, `<i>a</i> = ${F('res')}/<i>m</i> = ${H.f(Fst.v - m * G, 3)} / ${H.f(m, 2)} = ${H.f(a, 3)} m s⁻²`, '<span class="let">Vergeet de zwaartekracht niet: die werkt de stuwkracht tegen.</span>']) };
      return { tekst: `Een vuurpijl van ${mg} g gaat recht omhoog. De stuwkracht is ${Fst.t} N en werkt ${t.t} s lang. Verwaarloos de luchtweerstand en de massa van het verbrande kruit.<br>Bereken de snelheid van de vuurpijl op het moment dat de stuwkracht stopt. Geef je antwoord in km h⁻¹.`, antw: v, dim: 'v', sig: 2, eenheid: 'km h⁻¹',
        uitleg: H.uitw([`<i>m</i> = ${mg} g = ${H.f(m, 2)} kg`, `${F('stuw')} = ${Fst.t} N, Δ<i>t</i> = ${t.t} s`], '<i>v</i>', [`${F('z')} = ${H.f(m, 2)} × 9,81 = ${H.f(m * G, 3)} N`, `${F('res')} = ${Fst.t} − ${H.f(m * G, 3)} = ${H.f(Fst.v - m * G, 3)} N`, `<i>a</i> = ${H.f(Fst.v - m * G, 3)} / ${H.f(m, 2)} = ${H.f(a, 3)} m s⁻²`, `<i>v</i> = <i>a</i>·Δ<i>t</i> = ${H.f(a, 3)} × ${t.t} = ${H.f(v, 3)} m s⁻¹ = ${H.f(v * 3.6, 3)} km h⁻¹`]) };
    } });

  add([2, 3], { id: 'k-aanhanger', titel: 'Kracht op de trekhaak', gen(H) {
      if (!vwo) {
        const ma = H.int(4, 12) * 50, v = H.kies([36, 45, 54, 72]), t = H.int(8, 20), Fw = H.int(8, 30) * 10; const a = v / 3.6 / t, Fh = ma * a + Fw;
        return { tekst: `Een auto met aanhanger trekt eenparig op van 0 tot ${v} km h⁻¹ in ${t} s. De aanhanger heeft een massa van ${ma} kg. Op de aanhanger werkt een weerstandskracht van ${Fw} N.<br>Bereken de kracht van de trekhaak op de aanhanger.`, antw: Fh, dim: 'F', sig: 2, eenheid: 'N',
          uitleg: H.uitw([`<i>m</i><sub>aanhanger</sub> = ${ma} kg, ${F('w')} = ${Fw} N`, `Δ<i>v</i> = ${v} km h⁻¹ = ${H.f(v / 3.6, 3)} m s⁻¹, Δ<i>t</i> = ${t} s`], F('haak'), [`<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${H.f(v / 3.6, 3)} / ${t} = ${H.f(a, 3)} m s⁻²`, `${F('res')} op de aanhanger = <i>ma</i> = ${ma} × ${H.f(a, 3)} = ${H.f(ma * a, 3)} N`, `${F('res')} = ${F('haak')} − ${F('w')} → ${F('haak')} = ${H.f(ma * a, 3)} + ${Fw} = ${H.f(Fh, 3)} N`]) };
      }
      const m1 = H.int(10, 16) * 100, m2 = H.int(4, 12) * 50, Fm = H.n(2.0, 4.5, 2), Fw1 = H.int(20, 50) * 10, Fw2 = H.int(8, 25) * 10; const a = (Fm.v * 1000 - Fw1 - Fw2) / (m1 + m2), Fh = m2 * a + Fw2;
      if (a < 0.3) return this.gen(H);
      return { tekst: `Een auto (${m1} kg) trekt een aanhanger (${m2} kg). De motorkracht is ${Fm.t} kN. De weerstandskracht op de auto is ${Fw1} N en op de aanhanger ${Fw2} N.<br>Bereken de kracht van de trekhaak op de aanhanger.`, antw: Fh, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
        uitleg: H.uitw([`<i>m</i><sub>auto</sub> = ${m1} kg, <i>m</i><sub>aanhanger</sub> = ${m2} kg`, `${F('motor')} = ${Fm.t} kN, ${F('w,auto')} = ${Fw1} N, ${F('w,aanh')} = ${Fw2} N`], F('haak'), [`Geheel: ${F('res')} = ${H.f(Fm.v * 1000, 3)} − ${Fw1} − ${Fw2} = ${H.f(Fm.v * 1000 - Fw1 - Fw2, 3)} N`, `<i>a</i> = ${F('res')}/<i>m</i><sub>tot</sub> = ${H.f(Fm.v * 1000 - Fw1 - Fw2, 3)} / ${m1 + m2} = ${H.f(a, 3)} m s⁻²`, `Aanhanger: ${F('haak')} − ${F('w,aanh')} = <i>m</i><sub>aanh</sub>·<i>a</i> = ${m2} × ${H.f(a, 3)} = ${H.f(m2 * a, 3)} N`, `${F('haak')} = ${H.f(m2 * a, 3)} + ${Fw2} = ${H.f(Fh, 3)} N`]) };
    } });

  add([2, 3], { id: 'k-vtfases', titel: '(<i>v</i>,<i>t</i>)-diagram: motorkracht in twee fasen', gen(H) {
      const m = H.int(8, 16) * 100, v1 = H.kies([10, 12, 14, 16]), dv = H.kies([4, 6, 8]), t1 = H.kies([4, 6, 8]), t2 = t1 + H.kies([6, 8, 10]), Fw = H.int(30, 70) * 10;
      const a = dv / (t2 - t1), Fm = m * a + Fw, km = vwo, f = km ? 3.6 : 1, tm = t2 + 4;
      const fig = H.svgGrafiek({ x: { max: tm, stap: 1, lab: 't (s)', elke: 2 }, y: { max: km ? 108 : 30, stap: km ? 3.6 : 1, lab: km ? 'v (km/h)' : 'v (m/s)', elke: km ? 5 : 5 }, lijnen: [[[0, v1 * f], [t1, v1 * f], [t2, (v1 + dv) * f], [tm, (v1 + dv) * f]]] });
      const fase = vwo && H.r(0, 1) < 0.35 ? 1 : 2, ant = fase === 1 ? Fw : Fm;
      return { tekst: `Het diagram hoort bij een auto van ${m} kg. De weerstandskracht op de auto is steeds ${Fw} N.<br>Bepaal de motorkracht ${fase === 1 ? `tussen <i>t</i> = 0 en <i>t</i> = ${t1} s` : `tussen <i>t</i> = ${t1} s en <i>t</i> = ${t2} s`}.`, fig, antw: ant, dim: 'F', sig: 2, eenheid: 'N',
        uitleg: H.uitw([`(<i>v</i>,<i>t</i>)-diagram`, `<i>m</i> = ${m} kg, ${F('w')} = ${Fw} N`], F('motor'), fase === 1
          ? [`Tussen 0 en ${t1} s is de snelheid constant → ${F('res')} = 0 (eerste wet)`, `${F('motor')} = ${F('w')} = ${Fw} N`, '<span class="let">Constante snelheid betekent niet dat de motor niets doet.</span>']
          : [`<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${km ? `(${H.f((v1 + dv) * 3.6, 3)} − ${H.f(v1 * 3.6, 3)}) km h⁻¹ = ${dv} m s⁻¹; ${dv}` : `(${v1 + dv} − ${v1})`} / ${t2 - t1} = ${H.f(a, 3)} m s⁻²`, `${F('res')} = <i>ma</i> = ${m} × ${H.f(a, 3)} = ${H.f(m * a, 3)} N`, `${F('motor')} = ${F('res')} + ${F('w')} = ${H.f(m * a, 3)} + ${Fw} = ${H.f(Fm, 3)} N`]) };
    } });

  add([1, 2, 3], { id: 'k-veerrek', titel: 'Hoe ver rekt de veer uit bij versnellen?', gen(H) {
      const m = H.n(0.40, 1.5, 2), a = H.n(0.50, 2.5, 2), Fw = H.n(0.20, 1.0, 2), C = H.int(10, 40) * 10; const Fv = m.v * a.v + Fw.v, u = Fv / C;
      if (!vwo) return { tekst: `Je trekt een blok van ${m.t} kg met een veer (veerconstante ${C} N m⁻¹) over een tafel. Het blok versnelt met ${a.t} m s⁻². De weerstandskracht op het blok is ${Fw.t} N.<br>Bereken de uitrekking van de veer.`, antw: u, dim: 'L', sig: 2, eenheid: 'cm',
        uitleg: H.uitw([`<i>m</i> = ${m.t} kg, <i>a</i> = ${a.t} m s⁻²`, `${F('w')} = ${Fw.t} N, <i>C</i> = ${C} N m⁻¹`], '<i>u</i>', [`${F('res')} = <i>ma</i> = ${m.t} × ${a.t} = ${H.f(m.v * a.v, 3)} N`, `${F('v')} = ${F('res')} + ${F('w')} = ${H.f(m.v * a.v, 3)} + ${Fw.t} = ${H.f(Fv, 3)} N`, `<i>u</i> = ${F('v')}/<i>C</i> = ${H.f(Fv, 3)} / ${C} = ${H.f(u, 3)} m = ${H.f(u * 100, 3)} cm`]) };
      const v = H.n(3.0, 9.0, 2), t = v.v / 3.6 / a.v, mg = Math.round(m.v * 1000);
      return { tekst: `Je trekt een blok van ${mg} g met een veer (veerconstante ${C} N m⁻¹) over een tafel. Het blok versnelt eenparig van 0 tot ${v.t} km h⁻¹ in ${H.f(t, 3)} s. De weerstandskracht op het blok is ${Fw.t} N.<br>Bereken de uitrekking van de veer.`, antw: u, dim: 'L', sig: 2, eenheid: H.kies(['cm', 'mm']),
        uitleg: H.uitw([`<i>m</i> = ${mg} g = ${H.f(m.v, 3)} kg, Δ<i>v</i> = ${v.t} km h⁻¹ = ${H.f(v.v / 3.6, 3)} m s⁻¹, Δ<i>t</i> = ${H.f(t, 3)} s`, `${F('w')} = ${Fw.t} N, <i>C</i> = ${C} N m⁻¹`], '<i>u</i>', [`<i>a</i> = ${H.f(v.v / 3.6, 3)} / ${H.f(t, 3)} = ${H.f(a.v, 3)} m s⁻²`, `${F('res')} = <i>ma</i> = ${H.f(m.v, 3)} × ${H.f(a.v, 3)} = ${H.f(m.v * a.v, 3)} N`, `${F('v')} = ${F('res')} + ${F('w')} = ${H.f(Fv, 3)} N`, `<i>u</i> = ${H.f(Fv, 3)} / ${C} = ${H.f(u, 3)} m = ${H.f(u * 100, 3)} cm`]) };
    } });

  add([2, 3], { id: 'k-mc-lift', titel: 'Spankracht in de liftkabel', gen(H) {
      const fase = H.kies(['constant', 'op', 'rem']);
      const txt = { constant: 'met constante snelheid omhoog', op: 'omhoog en trekt op (de snelheid neemt toe)', rem: 'omhoog en remt af om bij een verdieping te stoppen' }[fase];
      const goed = { constant: 'even groot als', op: 'groter dan', rem: 'kleiner dan' }[fase];
      const alle = ['even groot als', 'groter dan', 'kleiner dan'];
      return { mc: true, v: `Een lift gaat ${txt}.<br><b>Hoe groot is de spankracht in de kabel vergeleken met de zwaartekracht op de lift?</b>`,
        o: [`De spankracht is ${goed} de zwaartekracht`, ...alle.filter(x => x !== goed).map(x => `De spankracht is ${x} de zwaartekracht`), 'De spankracht is nul, want de kabel beweegt mee'],
        uitleg: fase === 'constant' ? 'Constante snelheid → <i>F</i><sub>res</sub> = 0 (eerste wet), dus <i>F</i><sub>s</sub> = <i>F</i><sub>z</sub>.' : fase === 'op' ? 'De snelheid omhoog neemt toe: <i>a</i> en dus <i>F</i><sub>res</sub> = <i>ma</i> wijzen omhoog (tweede wet), dus <i>F</i><sub>s</sub> &gt; <i>F</i><sub>z</sub>.' : 'De lift remt af terwijl hij omhoog gaat: <i>a</i> en <i>F</i><sub>res</sub> wijzen omlaag, dus <i>F</i><sub>s</sub> &lt; <i>F</i><sub>z</sub>.' };
    } });

  /* ═══════════ + §3.4: de derde wet van Newton ═══════════ */
  add([1, 3, 4], { id: 'k-liftweeg', titel: 'Weegschaal in een remmende lift', gen(H) {
      const m = H.int(45, 85), v = H.n(1.5, 4.0, 2), t = H.n(1.5, 4.0, 2), omlaag = H.r(0, 1) < 0.5; const a = v.v / t.v;
      const Fg = m * (G + (omlaag ? a : -a)), aflees = Fg / G;   // omlaag remmen: a omhoog → zwaarder; omhoog remmen: a omlaag → lichter
      if (!vwo) return { tekst: `Iemand van ${m} kg staat in een lift op een weegschaal. De lift gaat <b>${omlaag ? 'omlaag' : 'omhoog'}</b> met ${v.t} m s⁻¹ en remt dan eenparig af tot stilstand in ${t.t} s. De weegschaal geeft de kracht op de weegschaal aan als 'massa' in kg (dus kracht gedeeld door 9,81).<br>Bereken wat de weegschaal aangeeft tijdens het afremmen.`, antw: aflees, dim: 'm', sig: 2, eenheid: 'kg',
        uitleg: H.uitw([`<i>m</i> = ${m} kg`, `Δ<i>v</i> = ${v.t} m s⁻¹, Δ<i>t</i> = ${t.t} s, lift gaat ${omlaag ? 'omlaag' : 'omhoog'}`], 'aflezing weegschaal', [`<i>a</i> = ${v.t} / ${t.t} = ${H.f(a, 3)} m s⁻², gericht ${omlaag ? 'omhoog' : 'omlaag'} (tegen de beweging in)`, `${F('res')} = <i>ma</i> = ${m} × ${H.f(a, 3)} = ${H.f(m * a, 3)} N; ${F('z')} = ${H.f(m * G, 3)} N`, `${F('N')} = ${F('z')} ${omlaag ? '+' : '−'} ${F('res')} = ${H.f(Fg, 3)} N`, `Derde wet: gewicht op de weegschaal = ${F('N')} = ${H.f(Fg, 3)} N → aflezing ${H.f(Fg, 3)} / 9,81 = ${H.f(aflees, 3)} kg`]) };
      return { tekst: `Iemand van ${m} kg staat in een lift op een weegschaal. De lift gaat <b>${omlaag ? 'omlaag' : 'omhoog'}</b> met ${v.t} m s⁻¹ en remt dan eenparig af tot stilstand. Tijdens het afremmen geeft de weegschaal ${H.f(aflees, 3)} kg aan. (De weegschaal deelt de kracht op de weegschaal door 9,81.)<br>Bereken hoelang het afremmen duurt.`, antw: t.v, dim: 't', sig: 2, eenheid: 's',
        uitleg: H.uitw([`<i>m</i> = ${m} kg, aflezing ${H.f(aflees, 3)} kg`, `<i>v</i> = ${v.t} m s⁻¹, lift gaat ${omlaag ? 'omlaag' : 'omhoog'}`], 'Δ<i>t</i>', [`Gewicht = ${H.f(aflees, 3)} × 9,81 = ${H.f(Fg, 3)} N; derde wet: ${F('N')} = ${H.f(Fg, 3)} N`, `${F('z')} = ${m} × 9,81 = ${H.f(m * G, 3)} N → ${F('res')} = |${F('N')} − ${F('z')}| = ${H.f(Math.abs(Fg - m * G), 3)} N`, `<i>a</i> = ${F('res')}/<i>m</i> = ${H.f(Math.abs(Fg - m * G), 3)} / ${m} = ${H.f(a, 3)} m s⁻²`, `Δ<i>t</i> = Δ<i>v</i>/<i>a</i> = ${v.t} / ${H.f(a, 3)} = ${H.f(t.v, 3)} s`]) };
    } });

  add([1, 3, 4], { id: 'k-karveer', titel: 'Twee karretjes met een veer ertussen', gen(H) {
      const m1 = H.n(0.40, 1.0, 2), m2 = H.n(1.2, 3.0, 2), C = H.int(20, 80) * 10, u = H.n(1.5, 5.0, 2); const Fv = C * u.v / 100;
      const vraag = vwo ? 'ratio' : H.kies(['1', '2']);
      if (vraag !== 'ratio') { const m = vraag === '1' ? m1 : m2, a = Fv / m.v;
        return { tekst: `Tussen twee karretjes zit een ingedrukte veer (veerconstante ${C} N m⁻¹), ${u.t} cm ingedrukt. Karretje A heeft een massa van ${m1.t} kg, karretje B ${m2.t} kg. Je laat beide karretjes tegelijk los. Verwaarloos de weerstand.<br>Bereken de versnelling van karretje ${vraag === '1' ? 'A' : 'B'} direct na het loslaten.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
          uitleg: H.uitw([`<i>C</i> = ${C} N m⁻¹, <i>u</i> = ${u.t} cm`, `<i>m</i><sub>${vraag === '1' ? 'A' : 'B'}</sub> = ${m.t} kg`], '<i>a</i>', [`${F('v')} = <i>Cu</i> = ${C} × ${H.f(u.v / 100, 3)} = ${H.f(Fv, 3)} N`, `Derde wet: de veer duwt even hard op A als op B: ${H.f(Fv, 3)} N`, `<i>a</i> = <i>F</i>/<i>m</i> = ${H.f(Fv, 3)} / ${m.t} = ${H.f(a, 3)} m s⁻²`]) }; }
      const aA = H.n(Fv / m1.v * 0.9, Fv / m1.v * 1.1, 2), Fa = m1.v * aA.v, Cb = Fa / (u.v / 100), aB = Fa / m2.v;
      return { tekst: `Tussen twee karretjes zit een veer, ${u.t} cm ingedrukt. Karretje A heeft een massa van ${Math.round(m1.v * 1000)} g, karretje B ${m2.t} kg. Je laat beide karretjes tegelijk los. Direct na het loslaten is de versnelling van A ${aA.t} m s⁻². Verwaarloos de weerstand.<br>Bereken de veerconstante van de veer.`, antw: Cb, dim: 'C', sig: 2, eenheid: 'N m⁻¹',
        uitleg: H.uitw([`<i>m</i><sub>A</sub> = ${Math.round(m1.v * 1000)} g = ${H.f(m1.v, 3)} kg, <i>a</i><sub>A</sub> = ${aA.t} m s⁻²`, `<i>u</i> = ${u.t} cm`], '<i>C</i>', [`<i>F</i> op A = <i>m</i><sub>A</sub><i>a</i><sub>A</sub> = ${H.f(m1.v, 3)} × ${aA.t} = ${H.f(Fa, 3)} N`, `Dat is de veerkracht (op B werkt even hard, derde wet: <i>a</i><sub>B</sub> = ${H.f(aB, 2)} m s⁻²)`, `<i>C</i> = ${F('v')}/<i>u</i> = ${H.f(Fa, 3)} / ${H.f(u.v / 100, 3)} = ${H.f(Cb, 3)} N m⁻¹`, '<span class="let">De massa van B heb je niet nodig.</span>']) };
    } });

  add([3, 4], { id: 'k-schaatsduw', titel: 'Schaatsers duwen elkaar weg', gen(H) {
      const mA = H.int(45, 90), mB = H.int(30, 75), Fd = H.int(8, 30) * 10, t = H.n(0.30, 0.90, 2); const vA = Fd / mA * t.v, vB = Fd / mB * t.v;
      if (!vwo) return { tekst: `Schaatser A (${mA} kg) en schaatser B (${mB} kg) staan stil op het ijs. A duwt B ${t.t} s lang weg met een constante kracht van ${Fd} N. Verwaarloos de wrijving.<br>Bereken de snelheid van schaatser A direct na het duwen.`, antw: vA, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
        uitleg: H.uitw([`<i>m</i><sub>A</sub> = ${mA} kg, <i>F</i> = ${Fd} N`, `Δ<i>t</i> = ${t.t} s`], '<i>v</i><sub>A</sub>', [`Derde wet: B duwt even hard terug op A: ${Fd} N`, `<i>a</i><sub>A</sub> = ${Fd} / ${mA} = ${H.f(Fd / mA, 3)} m s⁻²`, `<i>v</i><sub>A</sub> = <i>a</i>Δ<i>t</i> = ${H.f(Fd / mA, 3)} × ${t.t} = ${H.f(vA, 3)} m s⁻¹`, '<span class="let">Ook A krijgt snelheid, ook al duwt A zelf.</span>']) };
      return { tekst: `Schaatser A (${mA} kg) en schaatser B (${mB} kg) staan stil op het ijs. A duwt B ${t.t} s lang weg met een constante kracht. Direct daarna heeft B een snelheid van ${H.f(vB, 2)} m s⁻¹. Verwaarloos de wrijving.<br>Bereken de snelheid van schaatser A direct na het duwen.`, antw: vB * mB / mA, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
        uitleg: H.uitw([`<i>m</i><sub>A</sub> = ${mA} kg, <i>m</i><sub>B</sub> = ${mB} kg`, `<i>v</i><sub>B</sub> = ${H.f(vB, 2)} m s⁻¹, Δ<i>t</i> = ${t.t} s`], '<i>v</i><sub>A</sub>', [`<i>a</i><sub>B</sub> = ${H.f(vB, 2)} / ${t.t} = ${H.f(vB / t.v, 3)} m s⁻²`, `<i>F</i> = <i>m</i><sub>B</sub><i>a</i><sub>B</sub> = ${mB} × ${H.f(vB / t.v, 3)} = ${H.f(mB * vB / t.v, 3)} N`, `Derde wet: even grote kracht op A → <i>a</i><sub>A</sub> = ${H.f(mB * vB / t.v, 3)} / ${mA} = ${H.f(mB * vB / t.v / mA, 3)} m s⁻²`, `<i>v</i><sub>A</sub> = ${H.f(mB * vB / t.v / mA, 3)} × ${t.t} = ${H.f(vB * mB / mA, 3)} m s⁻¹`]) };
    } });

  add([1, 2, 4], { id: 'k-boekhand', titel: 'Hand drukt op een boek', gen(H) {
      const m1 = H.n(0.40, 1.5, 2), Fh = H.int(3, 15);
      if (!vwo) { const Fg = m1.v * G + Fh;
        return { tekst: `Een boek van ${m1.t} kg ligt op tafel. Je drukt met je hand met een kracht van ${Fh} N recht omlaag op het boek.<br>Bereken de kracht die het boek op de tafel uitoefent (het gewicht).`, antw: Fg, dim: 'F', sig: 2, eenheid: 'N',
          uitleg: H.uitw([`<i>m</i> = ${m1.t} kg, ${F('hand')} = ${Fh} N`], F('gewicht'), [`${F('z')} = ${m1.t} × 9,81 = ${H.f(m1.v * G, 3)} N`, `Evenwicht van het boek: ${F('N')} = ${F('z')} + ${F('hand')} = ${H.f(Fg, 3)} N`, `Derde wet: het boek drukt even hard op de tafel: ${F('gewicht')} = ${H.f(Fg, 3)} N`]) }; }
      const m2 = H.n(0.60, 2.0, 2), Fb = m1.v * G + Fh;
      return { tekst: `Op tafel ligt boek B (${m2.t} kg). Daarop ligt boek A (${m1.t} kg). Je drukt met je hand met een kracht van ${Fh} N recht omlaag op boek A.<br>Bereken de kracht die boek B op boek A uitoefent.`, antw: Fb, dim: 'F', sig: 2, eenheid: 'N',
        uitleg: H.uitw([`<i>m</i><sub>A</sub> = ${m1.t} kg, <i>m</i><sub>B</sub> = ${m2.t} kg`, `${F('hand')} = ${Fh} N`], F('BA'), [`Kijk alleen naar boek A: ${F('z,A')} = ${m1.t} × 9,81 = ${H.f(m1.v * G, 3)} N`, `Evenwicht van A: ${F('BA')} = ${F('z,A')} + ${F('hand')} = ${H.f(m1.v * G, 3)} + ${Fh} = ${H.f(Fb, 3)} N`, `(Derde wet: A drukt even hard op B. De massa van B doet hier niet mee.)`]) };
    } });

  add([1, 2, 4], { id: 'k-magneet', titel: 'Magneet aan een veer boven een weegschaal', gen(H) {
      const m1 = H.n(0.30, 0.90, 2), m2 = H.n(0.10, 0.40, 2), C = H.int(20, 60) * 10, Fm = H.n(0.5, Math.min(m1.v * G * 0.8, 4), 2); const u = (m2.v * G + Fm.v) / C, Fw = m1.v * G - Fm.v, aflees = Fw / G;
      return { tekst: `Op een weegschaal ligt een ijzeren blok van ${vwo ? Math.round(m1.v * 1000) + ' g' : m1.t + ' kg'}. Er vlak boven hangt een magneet van ${vwo ? Math.round(m2.v * 1000) + ' g' : m2.t + ' kg'} aan een veer (veerconstante ${C} N m⁻¹). De veer is ${H.f(u * 100, 3)} cm uitgerekt. De magneet en het blok raken elkaar niet. De weegschaal deelt de kracht op de weegschaal door 9,81 en geeft de uitkomst in gram.<br>Bereken wat de weegschaal aangeeft.`, antw: aflees, dim: 'm', sig: 2, eenheid: 'g', marge: 0.03,
        uitleg: H.uitw([`<i>m</i><sub>blok</sub> = ${H.f(m1.v, 2)} kg, <i>m</i><sub>magneet</sub> = ${H.f(m2.v, 2)} kg`, `<i>C</i> = ${C} N m⁻¹, <i>u</i> = ${H.f(u * 100, 3)} cm`], 'aflezing weegschaal', [`${F('v')} = <i>Cu</i> = ${C} × ${H.f(u, 3)} = ${H.f(C * u, 3)} N`, `Evenwicht magneet: ${F('magn')} = ${F('v')} − ${F('z,magneet')} = ${H.f(C * u, 3)} − ${H.f(m2.v * G, 3)} = ${H.f(Fm.v, 3)} N (het blok trekt de magneet omlaag)`, `Derde wet: de magneet trekt het blok met ${H.f(Fm.v, 3)} N omhoog`, `Evenwicht blok: ${F('N')} = ${H.f(m1.v * G, 3)} − ${H.f(Fm.v, 3)} = ${H.f(Fw, 3)} N = kracht op de weegschaal`, `Aflezing: ${H.f(Fw, 3)} / 9,81 = ${H.f(aflees, 3)} kg = ${H.f(aflees * 1000, 3)} g`]) };
    } });

  add([1, 2, 4], { id: 'k-mc-paar', titel: 'Krachtenpaar of evenwicht?', gen(H) {
      const paar = H.r(0, 1) < 0.5;
      return { mc: true, v: `Een lamp hangt stil aan een veer aan het plafond.<br><b>${paar ? 'Welke kracht vormt samen met de veerkracht op de lamp een krachtenpaar (actie en reactie)?' : 'Welke kracht heft de veerkracht op de lamp op, zodat de lamp in evenwicht is?'}</b>`,
        o: paar ? ['De kracht van de lamp op de veer', 'De zwaartekracht op de lamp', 'De kracht van het plafond op de veer', 'De normaalkracht op de lamp']
                : ['De zwaartekracht op de lamp', 'De kracht van de lamp op de veer', 'De kracht van het plafond op de veer', 'De spankracht in het plafond'],
        fb: paar ? [null, 'Die heft de veerkracht op (evenwicht, §3.2), maar werkt op hetzelfde voorwerp: geen krachtenpaar.', 'Die werkt op de veer, maar komt van het plafond, niet van de lamp.', 'De lamp ligt niet op een ondergrond.']
                 : [null, 'Die werkt op de veer, niet op de lamp. Krachten op verschillende voorwerpen heffen elkaar niet op.', 'Die werkt op de veer, niet op de lamp.', 'Die werkt niet op de lamp.'],
        uitleg: 'Op de lamp werken twee krachten: de veerkracht (omhoog) en de zwaartekracht (omlaag). Die heffen elkaar op: evenwicht (§3.2). Het krachtenpaar van de veerkracht op de lamp is de kracht van de lamp op de veer: even groot, tegengesteld, op een ander voorwerp (§3.4).' };
    } });

  add([3, 4], { id: 'k-botsing', type: 'twee', v: 'Een zware vrachtwagen botst op een kleine personenauto.<br><b>Is de kracht van de vrachtwagen op de auto groter dan de kracht van de auto op de vrachtwagen?</b>',
    o1: ['Nee', 'Ja'], a1: 0, fb1: [null, 'Denk aan de derde wet van Newton.'],
    o2: ['Het is een krachtenpaar, dus even groot; de auto versnelt wel meer, want zijn massa is kleiner', 'De auto krijgt de grootste versnelling, en bij een grotere versnelling hoort altijd een grotere kracht', 'De vrachtwagen heeft meer massa en oefent dus een grotere kracht uit', 'Het is een krachtenpaar, dus even groot; daardoor krijgen beide voertuigen ook dezelfde versnelling'], a2: 0,
    fb2: [null, 'Een grotere versnelling komt door de kleinere massa, niet door een grotere kracht.', 'Massa bepaalt niet hoe groot de kracht in een krachtenpaar is.', 'Gelijke krachten, maar verschillende massa: verschillende versnelling (<i>F</i><sub>res</sub> = <i>ma</i>).'],
    uitleg: 'Derde wet: <i>F</i><sub>AB</sub> = −<i>F</i><sub>BA</sub>, dus even grote krachten. Tweede wet: <i>a</i> = <i>F</i>/<i>m</i>, dus de lichte auto krijgt een veel grotere versnelling dan de vrachtwagen.' });

  /* ═══════════ + §3.5: weerstandskrachten ═══════════ */
  add([1, 2, 5], { id: 'k-kastveer', titel: 'Kast met een veer aan het schuiven krijgen', gen(H) {
      const m = H.int(15, 50), f = H.kies([0.30, 0.35, 0.40, 0.45, 0.50]), C = H.int(4, 12) * 500; const Fmax = f * m * G, u = Fmax / C;
      if (!vwo) return { tekst: `Je trekt horizontaal met een veer (veerconstante ${C} N m⁻¹) aan een kast van ${m} kg. Voor de maximale schuifwrijvingskracht geldt ${F('w,s,max')} = <i>f</i>·${F('N')} met <i>f</i> = ${H.f(f, 2)}.<br>Bereken hoe ver de veer minstens uitgerekt moet zijn voordat de kast gaat schuiven.`, antw: u, dim: 'L', sig: 2, eenheid: 'cm',
        uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>f</i> = ${H.f(f, 2)}`, `<i>C</i> = ${C} N m⁻¹`], '<i>u</i>', [`${F('N')} = ${F('z')} = ${m} × 9,81 = ${H.f(m * G, 3)} N (evenwicht verticaal)`, `${F('w,s,max')} = ${H.f(f, 2)} × ${H.f(m * G, 3)} = ${H.f(Fmax, 3)} N`, `De kast schuift als ${F('v')} &gt; ${F('w,s,max')}: <i>u</i> = ${H.f(Fmax, 3)} / ${C} = ${H.f(u, 3)} m = ${H.f(u * 100, 3)} cm`]) };
      return { tekst: `Je trekt horizontaal met een veer (veerconstante ${H.f(C / 1000, 2)} kN m⁻¹) aan een kast van ${m} kg. De kast begint net te schuiven als de veer ${H.f(u * 100, 2)} cm is uitgerekt. Voor de maximale schuifwrijvingskracht geldt ${F('w,s,max')} = <i>f</i>·${F('N')}.<br>Bereken <i>f</i>.`, antw: f, dim: '-', sig: 2, marge: 0.03,
        uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>C</i> = ${C} N m⁻¹`, `<i>u</i> = ${H.f(u * 100, 2)} cm`], '<i>f</i>', [`${F('v')} = <i>Cu</i> = ${C} × ${H.f(u, 2)} = ${H.f(Fmax, 3)} N = ${F('w,s,max')}`, `${F('N')} = ${F('z')} = ${m} × 9,81 = ${H.f(m * G, 3)} N`, `<i>f</i> = ${F('w,s,max')}/${F('N')} = ${H.f(Fmax, 3)} / ${H.f(m * G, 3)} = ${H.f(f, 3)}`]) };
    } });

  add([2, 3, 5], { id: 'k-kastduw', titel: 'Kast duwen en loslaten', gen(H) {
      const m = H.int(20, 60), f = H.kies([0.25, 0.30, 0.35, 0.40]), t = H.n(1.0, 3.0, 2), Fw = f * m * G, Fd = Math.round((Fw + m * H.r(0.3, 1.2)) / 10) * 10; const a = (Fd - Fw) / m, v = a * t.v, tstop = v / (f * G);
      if (Fd - Fw < 10 || a > 1.5) return this.gen(H);
      if (!vwo) return { tekst: `Je duwt een kast van ${m} kg vanuit stilstand ${t.t} s lang met een horizontale kracht van ${Fd} N over de vloer. Voor de schuifwrijvingskracht geldt ${F('w,s')} = <i>f</i>·${F('N')} met <i>f</i> = ${H.f(f, 2)}.<br>Bereken de snelheid van de kast na ${t.t} s.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
        uitleg: H.uitw([`<i>m</i> = ${m} kg, ${F('duw')} = ${Fd} N, <i>f</i> = ${H.f(f, 2)}`, `Δ<i>t</i> = ${t.t} s`], '<i>v</i>', [`${F('N')} = ${m} × 9,81 = ${H.f(m * G, 3)} N → ${F('w,s')} = ${H.f(f, 2)} × ${H.f(m * G, 3)} = ${H.f(Fw, 3)} N`, `${F('res')} = ${Fd} − ${H.f(Fw, 3)} = ${H.f(Fd - Fw, 3)} N`, `<i>a</i> = ${H.f(Fd - Fw, 3)} / ${m} = ${H.f(a, 3)} m s⁻²`, `<i>v</i> = <i>a</i>Δ<i>t</i> = ${H.f(a, 3)} × ${t.t} = ${H.f(v, 3)} m s⁻¹`]) };
      return { tekst: `Je duwt een kast van ${m} kg vanuit stilstand ${t.t} s lang met een horizontale kracht van ${Fd} N over de vloer. Daarna laat je de kast los. Voor de schuifwrijvingskracht geldt ${F('w,s')} = <i>f</i>·${F('N')} met <i>f</i> = ${H.f(f, 2)}.<br>Bereken hoelang de kast na het loslaten nog doorschuift.`, antw: tstop, dim: 't', sig: 2, eenheid: 's',
        uitleg: H.uitw([`<i>m</i> = ${m} kg, ${F('duw')} = ${Fd} N, <i>f</i> = ${H.f(f, 2)}`, `Δ<i>t</i><sub>duwen</sub> = ${t.t} s`], 'Δ<i>t</i><sub>uitschuiven</sub>', [`${F('w,s')} = ${H.f(f, 2)} × ${m} × 9,81 = ${H.f(Fw, 3)} N`, `Duwen: <i>a</i> = (${Fd} − ${H.f(Fw, 3)}) / ${m} = ${H.f(a, 3)} m s⁻² → <i>v</i> = ${H.f(a, 3)} × ${t.t} = ${H.f(v, 3)} m s⁻¹`, `Na loslaten: alleen ${F('w,s')} → vertraging ${H.f(Fw, 3)} / ${m} = ${H.f(f * G, 3)} m s⁻²`, `Δ<i>t</i> = ${H.f(v, 3)} / ${H.f(f * G, 3)} = ${H.f(tstop, 3)} s`]) };
    } });

  add([1, 2, 5], { id: 'k-eindsnel', titel: 'Eindsnelheid van een parachutist', gen(H) {
      const mp = H.int(55, 90), mu = H.int(8, 20);
      if (!vwo) { const k = H.n(12, 30, 2), v = Math.sqrt((mp + mu) * G / k.v);
        return { tekst: `Een parachutist (${mp} kg) met uitrusting (${mu} kg) daalt met geopende parachute. Voor de luchtweerstandskracht geldt ${F('w,l')} = <i>kv</i>² met <i>k</i> = ${k.t} kg m⁻¹.<br>Bereken de constante snelheid waarmee de parachutist uiteindelijk daalt.`, antw: v, dim: 'v', sig: 2, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
          uitleg: H.uitw([`<i>m</i> = ${mp} + ${mu} = ${mp + mu} kg`, `<i>k</i> = ${k.t} kg m⁻¹`], '<i>v</i>', [`${F('z')} = ${mp + mu} × 9,81 = ${H.f((mp + mu) * G, 3)} N`, `Constante snelheid → ${F('res')} = 0 → ${F('w,l')} = ${F('z')}`, `<i>v</i> = √(${F('w,l')}/<i>k</i>) = √(${H.f((mp + mu) * G, 3)} / ${k.t}) = ${H.f(v, 3)} m s⁻¹ = ${H.f(v * 3.6, 3)} km h⁻¹`]) }; }
      const Cw = H.n(1.2, 1.5, 2), A = H.n(20, 35, 2), v = Math.sqrt(2 * (mp + mu) * G / (RHO * Cw.v * A.v));
      return { tekst: `Een parachutist (${mp} kg) met uitrusting (${mu} kg) daalt met geopende parachute. De parachute heeft een frontaal oppervlak van ${A.t} m² en een <i>C</i><sub>w</sub>-waarde van ${Cw.t}.${BINAS}<br>Bereken de constante snelheid waarmee de parachutist uiteindelijk daalt.`, antw: v, dim: 'v', sig: 2, eenheid: H.kies(['m s⁻¹', 'km h⁻¹']),
        uitleg: H.uitw([`<i>m</i> = ${mp} + ${mu} = ${mp + mu} kg`, `<i>C</i><sub>w</sub> = ${Cw.t}, <i>A</i> = ${A.t} m², <i>ρ</i> = 1,293 kg m⁻³ (BiNaS tabel 12)`], '<i>v</i>', [`${F('z')} = ${mp + mu} × 9,81 = ${H.f((mp + mu) * G, 3)} N`, `Constante snelheid → ${F('w,l')} = ${F('z')} = ½<i>ρC</i><sub>w</sub><i>Av</i>²`, `<i>v</i> = √(2 × ${H.f((mp + mu) * G, 3)} / (1,293 × ${Cw.t} × ${A.t})) = ${H.f(v, 3)} m s⁻¹ = ${H.f(v * 3.6, 3)} km h⁻¹`]) };
    } });

  add([1, 3, 5], { id: 'k-parava', titel: 'Versnelling van een vallende parachutist', gen(H) {
      const m = H.int(70, 100);
      if (!vwo) { const k = H.n(0.20, 0.30, 2), ve = Math.sqrt(m * G / k.v), v = H.int(Math.round(ve * 0.35), Math.round(ve * 0.85)), Fl = k.v * v * v, a = (m * G - Fl) / m;
        return { tekst: `Een parachutist van ${m} kg (met uitrusting) valt met nog gesloten parachute. Voor de luchtweerstandskracht geldt ${F('w,l')} = <i>kv</i>² met <i>k</i> = ${k.t} kg m⁻¹.<br>Bereken de versnelling van de parachutist op het moment dat zijn snelheid ${v} m s⁻¹ is.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>k</i> = ${k.t} kg m⁻¹`, `<i>v</i> = ${v} m s⁻¹`], '<i>a</i>', [`${F('w,l')} = <i>kv</i>² = ${k.t} × ${v}² = ${H.f(Fl, 3)} N`, `${F('z')} = ${m} × 9,81 = ${H.f(m * G, 3)} N`, `${F('res')} = ${H.f(m * G, 3)} − ${H.f(Fl, 3)} = ${H.f(m * G - Fl, 3)} N (omlaag)`, `<i>a</i> = ${H.f(m * G - Fl, 3)} / ${m} = ${H.f(a, 3)} m s⁻²`]) }; }
      const Cw = H.n(0.70, 1.0, 2), A = H.n(0.50, 0.80, 2), ve = Math.sqrt(2 * m * G / (RHO * Cw.v * A.v)), vk = H.int(Math.round(ve * 3.6 * 0.4 / 10), Math.round(ve * 3.6 * 0.85 / 10)) * 10, v = vk / 3.6, Fl = 0.5 * RHO * Cw.v * A.v * v * v, a = (m * G - Fl) / m;
      if (a < 1) return this.gen(H);
      return { tekst: `Een parachutist van ${m} kg (met uitrusting) valt met nog gesloten parachute. Zijn frontaal oppervlak is ${A.t} m² en zijn <i>C</i><sub>w</sub>-waarde ${Cw.t}.${BINAS}<br>Bereken de versnelling van de parachutist op het moment dat zijn snelheid ${vk} km h⁻¹ is.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
        uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>C</i><sub>w</sub> = ${Cw.t}, <i>A</i> = ${A.t} m², <i>ρ</i> = 1,293 kg m⁻³`, `<i>v</i> = ${vk} km h⁻¹ = ${H.f(v, 3)} m s⁻¹`], '<i>a</i>', [`${F('w,l')} = ½ × 1,293 × ${Cw.t} × ${A.t} × ${H.f(v, 3)}² = ${H.f(Fl, 3)} N`, `${F('z')} = ${m} × 9,81 = ${H.f(m * G, 3)} N`, `${F('res')} = ${H.f(m * G, 3)} − ${H.f(Fl, 3)} = ${H.f(m * G - Fl, 3)} N (omlaag)`, `<i>a</i> = ${H.f(m * G - Fl, 3)} / ${m} = ${H.f(a, 3)} m s⁻²`]) };
    } });

  add([2, 3, 5], { id: 'k-autolucht', titel: 'Auto: versnelling bij hoge snelheid', gen(H) {
      const m = H.int(9, 16) * 100, vk = H.kies([60, 80, 90, 100, 110]), v = vk / 3.6, Fr = H.int(15, 35) * 10, Fm = H.n(1.2, 3.0, 2);
      let Fl, geg, stap;
      if (!vwo) { const k = H.n(0.30, 0.45, 2); Fl = k.v * v * v; geg = `<i>k</i> = ${k.t} kg m⁻¹`; stap = `${F('w,l')} = <i>kv</i>² = ${k.t} × ${H.f(v, 3)}² = ${H.f(Fl, 3)} N`;
        var tekstL = `Voor de luchtweerstandskracht geldt ${F('w,l')} = <i>kv</i>² met <i>k</i> = ${k.t} kg m⁻¹.`; }
      else { const Cw = H.n(0.28, 0.36, 2), A = H.n(2.0, 2.6, 2); Fl = 0.5 * RHO * Cw.v * A.v * v * v; geg = `<i>C</i><sub>w</sub> = ${Cw.t}, <i>A</i> = ${A.t} m², <i>ρ</i> = 1,293 kg m⁻³`; stap = `${F('w,l')} = ½ × 1,293 × ${Cw.t} × ${A.t} × ${H.f(v, 3)}² = ${H.f(Fl, 3)} N`;
        var tekstL = `De auto heeft een <i>C</i><sub>w</sub>-waarde van ${Cw.t} en een frontaal oppervlak van ${A.t} m².${BINAS}`; }
      const a = (Fm.v * 1000 - Fr - Fl) / m;
      if (a < 0.2) return this.gen(H);
      return { tekst: `Een auto van ${m} kg rijdt ${vk} km h⁻¹ en versnelt met een motorkracht van ${Fm.t} kN. De rolweerstandskracht is ${Fr} N. ${tekstL}<br>Bereken de versnelling van de auto op dat moment.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
        uitleg: H.uitw([`<i>m</i> = ${m} kg, ${F('motor')} = ${Fm.t} kN, ${F('w,r')} = ${Fr} N`, `<i>v</i> = ${vk} km h⁻¹ = ${H.f(v, 3)} m s⁻¹, ${geg}`], '<i>a</i>', [stap, `${F('res')} = ${H.f(Fm.v * 1000, 3)} − ${Fr} − ${H.f(Fl, 3)} = ${H.f(Fm.v * 1000 - Fr - Fl, 3)} N`, `<i>a</i> = ${H.f(Fm.v * 1000 - Fr - Fl, 3)} / ${m} = ${H.f(a, 3)} m s⁻²`, '<span class="let">Reken de snelheid eerst om naar m s⁻¹.</span>']) };
    } });

  add([1, 2, 3, 5], { id: 'k-sleetrek', titel: 'Slee trekken met een touw', gen(H) {
      const m = H.int(25, 60), f = H.kies([0.05, 0.08, 0.10, 0.12]), a = H.n(0.30, 1.2, 2); const Fw = f * m * G, Fs = m * a.v + Fw;
      if (!vwo) return { tekst: `Je trekt een slee met een kind erop (samen ${m} kg) met een horizontaal touw over de sneeuw. De slee versnelt met ${a.t} m s⁻². Voor de schuifwrijvingskracht geldt ${F('w,s')} = <i>f</i>·${F('N')} met <i>f</i> = ${H.f(f, 2)}.<br>Bereken de spankracht in het touw.`, antw: Fs, dim: 'F', sig: 2, eenheid: 'N',
        uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>a</i> = ${a.t} m s⁻²`, `<i>f</i> = ${H.f(f, 2)}`], F('s'), [`${F('N')} = ${F('z')} = ${m} × 9,81 = ${H.f(m * G, 3)} N`, `${F('w,s')} = ${H.f(f, 2)} × ${H.f(m * G, 3)} = ${H.f(Fw, 3)} N`, `${F('res')} = <i>ma</i> = ${m} × ${a.t} = ${H.f(m * a.v, 3)} N`, `${F('s')} = ${F('res')} + ${F('w,s')} = ${H.f(Fs, 3)} N`]) };
      const Fs2 = H.int(Math.ceil((Fw + 15) / 5), Math.ceil((Fw + 60) / 5)) * 5, a2 = (Fs2 - Fw) / m, vk = H.kies([5, 6, 8, 10]), t = vk / 3.6 / a2;
      return { tekst: `Je trekt een slee met een kind erop (samen ${m} kg) vanuit stilstand met een horizontaal touw over de sneeuw. De spankracht in het touw is ${Fs2} N. Voor de schuifwrijvingskracht geldt ${F('w,s')} = <i>f</i>·${F('N')} met <i>f</i> = ${H.f(f, 2)}.<br>Bereken na hoeveel seconden de slee een snelheid van ${vk} km h⁻¹ heeft.`, antw: t, dim: 't', sig: 2, eenheid: 's',
        uitleg: H.uitw([`<i>m</i> = ${m} kg, ${F('s')} = ${Fs2} N, <i>f</i> = ${H.f(f, 2)}`, `Δ<i>v</i> = ${vk} km h⁻¹ = ${H.f(vk / 3.6, 3)} m s⁻¹`], 'Δ<i>t</i>', [`${F('w,s')} = ${H.f(f, 2)} × ${m} × 9,81 = ${H.f(Fw, 3)} N`, `${F('res')} = ${Fs2} − ${H.f(Fw, 3)} = ${H.f(Fs2 - Fw, 3)} N → <i>a</i> = ${H.f(Fs2 - Fw, 3)} / ${m} = ${H.f(a2, 3)} m s⁻²`, `Δ<i>t</i> = ${H.f(vk / 3.6, 3)} / ${H.f(a2, 3)} = ${H.f(t, 3)} s`]) };
    } });

  add([1, 2, 3, 5], { id: 'k-krat', titel: 'Krat in een remmende vrachtwagen', gen(H) {
      const mk = H.int(20, 80), f = H.kies([0.30, 0.35, 0.40, 0.45, 0.50]), amax = f * G;
      if (!vwo) return { tekst: `In de laadbak van een vrachtwagen staat een losse krat van ${mk} kg. Voor de maximale schuifwrijvingskracht op de krat geldt ${F('w,s,max')} = <i>f</i>·${F('N')} met <i>f</i> = ${H.f(f, 2)}. De vrachtwagen remt af.<br>Bereken de grootste vertraging die de vrachtwagen mag hebben zonder dat de krat gaat schuiven.`, antw: amax, dim: 'a', sig: 2, eenheid: 'm s⁻²',
        uitleg: H.uitw([`<i>m</i> = ${mk} kg, <i>f</i> = ${H.f(f, 2)}`], '<i>a</i><sub>max</sub>', [`${F('N')} = ${F('z')} = ${mk} × 9,81 = ${H.f(mk * G, 3)} N`, `${F('w,s,max')} = ${H.f(f, 2)} × ${H.f(mk * G, 3)} = ${H.f(f * mk * G, 3)} N`, `Alleen de wrijving kan de krat afremmen: ${F('res')} ≤ ${H.f(f * mk * G, 3)} N`, `<i>a</i><sub>max</sub> = ${H.f(f * mk * G, 3)} / ${mk} = ${H.f(amax, 3)} m s⁻²`]) };
      const vk = H.kies([50, 60, 70, 80, 90]), t = vk / 3.6 / amax;
      return { tekst: `In de laadbak van een vrachtwagen staat een losse krat van ${mk} kg. Voor de maximale schuifwrijvingskracht op de krat geldt ${F('w,s,max')} = <i>f</i>·${F('N')} met <i>f</i> = ${H.f(f, 2)}. De vrachtwagen rijdt ${vk} km h⁻¹ en remt eenparig af tot stilstand.<br>Bereken hoelang het afremmen minstens moet duren zodat de krat niet gaat schuiven.`, antw: t, dim: 't', sig: 2, eenheid: 's',
        uitleg: H.uitw([`<i>m</i> = ${mk} kg, <i>f</i> = ${H.f(f, 2)}`, `Δ<i>v</i> = ${vk} km h⁻¹ = ${H.f(vk / 3.6, 3)} m s⁻¹`], 'Δ<i>t</i><sub>min</sub>', [`${F('w,s,max')} = <i>f</i>·<i>mg</i> = ${H.f(f, 2)} × ${mk} × 9,81 = ${H.f(f * mk * G, 3)} N`, `<i>a</i><sub>max</sub> = ${F('w,s,max')}/<i>m</i> = ${H.f(amax, 3)} m s⁻² (de massa valt weg)`, `Δ<i>t</i> = Δ<i>v</i>/<i>a</i><sub>max</sub> = ${H.f(vk / 3.6, 3)} / ${H.f(amax, 3)} = ${H.f(t, 3)} s`]) };
    } });

  add(vwo ? [1, 2, 3, 4, 5] : [3, 4, 5], { id: 'k-uitglijden', titel: 'Afzetten tegen de boarding en uitglijden', gen(H) {
      const m = H.int(40, 80), Fd = H.int(15, 40) * 10, t = H.n(0.30, 0.80, 2); const v = Fd / m * t.v;
      if (!vwo) { const Fw = H.int(4, 15); const ts = v / (Fw / m);
        return { tekst: `Een schaatser van ${m} kg staat stil en zet zich ${t.t} s lang af tegen de boarding met een kracht van ${Fd} N. Daarna glijdt hij uit. Tijdens het uitglijden is de wrijvingskracht ${Fw} N. Verwaarloos de wrijving tijdens het afzetten.<br>Bereken hoelang de schaatser uitglijdt tot hij stilstaat.`, antw: ts, dim: 't', sig: 2, eenheid: 's',
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>F</i> = ${Fd} N, Δ<i>t</i> = ${t.t} s`, `${F('w')} = ${Fw} N`], 'Δ<i>t</i><sub>uitglijden</sub>', [`Derde wet: de boarding duwt met ${Fd} N op de schaatser → <i>a</i> = ${Fd} / ${m} = ${H.f(Fd / m, 3)} m s⁻²`, `<i>v</i> = ${H.f(Fd / m, 3)} × ${t.t} = ${H.f(v, 3)} m s⁻¹`, `Uitglijden: <i>a</i> = ${Fw} / ${m} = ${H.f(Fw / m, 3)} m s⁻² (vertraging)`, `Δ<i>t</i> = ${H.f(v, 3)} / ${H.f(Fw / m, 3)} = ${H.f(ts, 3)} s`]) }; }
      const f = H.kies([0.010, 0.012, 0.015, 0.020]), ts = v / (f * G);
      return { tekst: `Een schaatser van ${m} kg staat stil en zet zich ${t.t} s lang af tegen de boarding met een kracht van ${Fd} N. Daarna glijdt hij uit. Voor de wrijvingskracht tijdens het uitglijden geldt ${F('w')} = <i>f</i>·${F('N')} met <i>f</i> = ${H.f(f, 2)}. Verwaarloos de wrijving tijdens het afzetten.<br>Bereken hoelang de schaatser uitglijdt tot hij stilstaat.`, antw: ts, dim: 't', sig: 2, eenheid: 's',
        uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>F</i> = ${Fd} N, Δ<i>t</i> = ${t.t} s`, `<i>f</i> = ${H.f(f, 2)}`], 'Δ<i>t</i><sub>uitglijden</sub>', [`Derde wet: de boarding duwt met ${Fd} N op de schaatser → <i>a</i> = ${Fd} / ${m} = ${H.f(Fd / m, 3)} m s⁻²`, `<i>v</i> = ${H.f(Fd / m, 3)} × ${t.t} = ${H.f(v, 3)} m s⁻¹`, `${F('w')} = ${H.f(f, 2)} × ${m} × 9,81 = ${H.f(f * m * G, 3)} N → vertraging ${H.f(f * G, 3)} m s⁻²`, `Δ<i>t</i> = ${H.f(v, 3)} / ${H.f(f * G, 3)} = ${H.f(ts, 3)} s`]) };
    } });

  add([2, 5], { id: 'k-fiets2v', titel: 'Trapkracht bij een andere constante snelheid', gen(H) {
      const Fr = H.int(5, 12), v1 = H.kies([15, 18, 20, 24]), v2 = H.kies([25, 27, 30, 32, 36]), Ft1 = H.int(Fr + 8, Fr + 30); const Fl1 = Ft1 - Fr, Fl2 = Fl1 * (v2 / v1) ** 2, Ft2 = Fr + Fl2;
      if (!vwo) return { tekst: `Een fietser rijdt met een constante snelheid van ${v1} km h⁻¹. Zijn trapkracht is dan ${Ft1} N. De rolweerstandskracht is ${Fr} N en hangt niet af van de snelheid. De luchtweerstandskracht is evenredig met <i>v</i>².<br>Bereken de trapkracht als de fietser met een constante snelheid van ${v2} km h⁻¹ rijdt.`, antw: Ft2, dim: 'F', sig: 2, eenheid: 'N',
        uitleg: H.uitw([`<i>v</i><sub>1</sub> = ${v1} km h⁻¹, ${F('trap,1')} = ${Ft1} N, ${F('w,r')} = ${Fr} N`, `<i>v</i><sub>2</sub> = ${v2} km h⁻¹`], F('trap,2'), [`Constante snelheid → ${F('trap')} = ${F('w,r')} + ${F('w,l')}, dus ${F('w,l,1')} = ${Ft1} − ${Fr} = ${Fl1} N`, `${F('w,l,2')} = ${Fl1} × (${v2}/${v1})² = ${H.f(Fl2, 3)} N`, `${F('trap,2')} = ${Fr} + ${H.f(Fl2, 3)} = ${H.f(Ft2, 3)} N`, '<span class="let">Alleen de luchtweerstand gaat met het kwadraat; de rolweerstand blijft gelijk.</span>']) };
      const Ftmax = H.int(Math.round(Ft1 * 1.4), Math.round(Ft1 * 2.6)), vmax = v1 * Math.sqrt((Ftmax - Fr) / Fl1);
      return { tekst: `Een fietser rijdt met een constante snelheid van ${v1} km h⁻¹. Zijn trapkracht is dan ${Ft1} N. De rolweerstandskracht is ${Fr} N en hangt niet af van de snelheid. De luchtweerstandskracht is evenredig met <i>v</i>². De fietser kan maximaal een trapkracht van ${Ftmax} N leveren.<br>Bereken zijn maximale snelheid in km h⁻¹.`, antw: vmax / 3.6, dim: 'v', sig: 2, eenheid: 'km h⁻¹',
        uitleg: H.uitw([`<i>v</i><sub>1</sub> = ${v1} km h⁻¹, ${F('trap,1')} = ${Ft1} N, ${F('w,r')} = ${Fr} N`, `${F('trap,max')} = ${Ftmax} N`], '<i>v</i><sub>max</sub>', [`Constante snelheid: ${F('w,l,1')} = ${Ft1} − ${Fr} = ${Fl1} N`, `Bij <i>v</i><sub>max</sub>: ${F('w,l')} = ${Ftmax} − ${Fr} = ${Ftmax - Fr} N`, `(<i>v</i><sub>max</sub>/${v1})² = ${Ftmax - Fr}/${Fl1} → <i>v</i><sub>max</sub> = ${v1} × √${H.f((Ftmax - Fr) / Fl1, 3)} = ${H.f(vmax, 3)} km h⁻¹`]) };
    } });

  add([2, 5], { id: 'k-meergas', type: 'twee', v: 'Een auto rijdt met constante snelheid op een rechte weg. De bestuurder geeft meer gas. Even later rijdt de auto weer met constante snelheid, maar sneller dan eerst.<br><b>Is de motorkracht nu groter dan bij de eerste constante snelheid?</b>',
    o1: ['Ja', 'Nee'], a1: 0, fb1: [null, 'Bij beide snelheden is er evenwicht, maar de weerstand is niet even groot.'],
    o2: ['De motorkracht is gelijk aan de weerstandskrachten, en de luchtweerstand is bij een hogere snelheid groter', 'De resulterende kracht is bij constante snelheid niet nul, en die is groter naarmate de auto harder rijdt', 'Om sneller te gaan is altijd een resulterende kracht nodig, ook bij constante snelheid', 'De motorkracht is gelijk aan de weerstandskrachten, en die zijn bij elke constante snelheid even groot'], a2: 0,
    fb2: [null, 'Bij constante snelheid is <i>F</i><sub>res</sub> altijd 0.', 'Alleen om de snelheid te <b>veranderen</b> is een resulterende kracht nodig.', 'De luchtweerstand neemt kwadratisch toe met de snelheid.'],
    uitleg: 'Constante snelheid → <i>F</i><sub>res</sub> = 0 → <i>F</i><sub>motor</sub> = <i>F</i><sub>w,r</sub> + <i>F</i><sub>w,l</sub> (§3.2). Bij een hogere snelheid is <i>F</i><sub>w,l</sub> groter (§3.5), dus ook de motorkracht.' });

  add([4, 5], { id: 'k-reactie-lucht', v: 'Een parachutist daalt met constante snelheid. De lucht oefent een luchtweerstandskracht omhoog op hem uit.<br><b>Welke kracht is de reactiekracht (het krachtenpaar) van deze luchtweerstandskracht?</b>',
    o: ['De kracht van de parachutist op de lucht, omlaag', 'De zwaartekracht op de parachutist, omlaag', 'De kracht van de parachutist op de lucht, omhoog', 'Er is geen reactiekracht, want de snelheid is constant'], a: 0,
    fb: [null, 'Die is even groot (evenwicht), maar werkt op hetzelfde voorwerp en komt van de aarde: geen krachtenpaar.', 'De reactiekracht is tegengesteld gericht.', 'Bij elke kracht hoort een reactiekracht, ook bij constante snelheid.'],
    uitleg: 'Krachtenpaar: de lucht duwt op de parachutist (omhoog), de parachutist duwt op de lucht (omlaag). Dat de luchtweerstand even groot is als de zwaartekracht, komt door evenwicht, niet door de derde wet.' });

  /* ═══════════ alleen VWO: twee lastigere systemen ═══════════ */
  if (vwo) {
    add([1, 2, 3, 5], { id: 'k-katrol', titel: 'Blok op tafel met een hangend gewicht', gen(H) {
        const m1 = H.n(0.80, 2.5, 2), m2 = H.n(0.30, 1.2, 2), f = H.kies([0.15, 0.20, 0.25, 0.30]); const Fw = f * m1.v * G, a = (m2.v * G - Fw) / (m1.v + m2.v);
        if (a < 0.4) return this.gen(H);
        const vraag = H.kies(['a', 'Fs']), Fs = m2.v * (G - a);
        return { tekst: `Blok A (${m1.t} kg) ligt op een tafel. Een touw loopt van A horizontaal over een katrol aan de rand van de tafel naar blok B (${m2.t} kg), dat vrij hangt. Voor de schuifwrijvingskracht op A geldt ${F('w,s')} = <i>f</i>·${F('N')} met <i>f</i> = ${H.f(f, 2)}. Verwaarloos de massa van touw en katrol. Je laat de blokken los.<br>Bereken ${vraag === 'a' ? 'de versnelling van de blokken' : 'de spankracht in het touw'}.`, antw: vraag === 'a' ? a : Fs, dim: vraag === 'a' ? 'a' : 'F', sig: 2, eenheid: vraag === 'a' ? 'm s⁻²' : 'N',
          uitleg: H.uitw([`<i>m</i><sub>A</sub> = ${m1.t} kg, <i>m</i><sub>B</sub> = ${m2.t} kg`, `<i>f</i> = ${H.f(f, 2)}`], vraag === 'a' ? '<i>a</i>' : F('s'), [`${F('w,s')} = ${H.f(f, 2)} × ${m1.t} × 9,81 = ${H.f(Fw, 3)} N; ${F('z,B')} = ${m2.t} × 9,81 = ${H.f(m2.v * G, 3)} N`, `Beide blokken samen: ${F('res')} = ${H.f(m2.v * G, 3)} − ${H.f(Fw, 3)} = ${H.f(m2.v * G - Fw, 3)} N`, `<i>a</i> = ${H.f(m2.v * G - Fw, 3)} / (${m1.t} + ${m2.t}) = ${H.f(a, 3)} m s⁻²`].concat(vraag === 'Fs' ? [`Blok B: ${F('z,B')} − ${F('s')} = <i>m</i><sub>B</sub><i>a</i> → ${F('s')} = ${H.f(m2.v * G, 3)} − ${m2.t} × ${H.f(a, 3)} = ${H.f(Fs, 3)} N`] : [])) };
      } });
    add([2, 3, 4], { id: 'k-koppeling', titel: 'Locomotief met twee wagons', gen(H) {
        const ml = H.int(60, 90), mw = H.int(20, 45), Fm = H.int(80, 200), Fw = H.int(2, 6); const mt = ml + 2 * mw, a = (Fm - 3 * Fw) / mt, Fk = mw * a + Fw;
        if (a < 0.2) return this.gen(H);
        return { tekst: `Een locomotief (${ml} ton) trekt twee gelijke wagons (elk ${mw} ton). De trekkracht van de locomotief is ${Fm} kN. Op de locomotief en op elke wagon werkt een weerstandskracht van ${Fw} kN.<br>Bereken de kracht in de koppeling tussen de eerste en de tweede wagon.`, antw: Fk * 1000, dim: 'F', sig: 2, eenheid: 'kN',
          uitleg: H.uitw([`<i>m</i><sub>loc</sub> = ${ml} ton, <i>m</i><sub>wagon</sub> = ${mw} ton (×2)`, `${F('trek')} = ${Fm} kN, ${F('w')} = ${Fw} kN per voertuig`], F('koppeling'), [`Hele trein: ${F('res')} = ${Fm} − 3 × ${Fw} = ${Fm - 3 * Fw} kN, <i>m</i> = ${mt} ton`, `<i>a</i> = ${H.f((Fm - 3 * Fw) * 1000, 3)} / ${H.f(mt * 1000, 3)} = ${H.f(a, 3)} m s⁻²`, `Laatste wagon: ${F('koppeling')} − ${F('w')} = <i>m</i><sub>wagon</sub><i>a</i> = ${mw * 1000} × ${H.f(a, 3)} = ${H.f(mw * 1000 * a, 3)} N`, `${F('koppeling')} = ${H.f(mw * 1000 * a, 3)} + ${Fw * 1000} = ${H.f(Fk * 1000, 3)} N (de eerste wagon trekt even hard terug: derde wet)`]) };
      } });
  }
  return L;
}

window.COMBI.h4h3 = maak(false);
window.COMBI.v4h3 = maak(true);
})();
