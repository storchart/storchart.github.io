/* Individueel oefenen – HAVO 4 · H6 Stoffen en materialen · Toets heel hoofdstuk
   Keuze Sjoerd (17 dec 2026): §6.4 Functionele materialen (schoolexamen) komt niet in de toets en niet in Gemengd oefenen
   (wel per paragraaf te oefenen). Daarom alleen delen uit §6.1–6.3 en zonder: ['h4h6-4'] (gebruikt door vragen/gemengd.js).
   Gecombineerde opgaven naar Polaris havo Toets A (wijnkoelstaaf), Toets B (waterkoker, bloedtransfusie) en de
   toetsvoorbereiding (pan in koud water, cola uit de tap, muur met twee lagen). Gebruikt window.V4H6. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const W = window.V4H6, fu = W.fu, CW = W.CW;
const RVS = W.ALL['roestvrij staal'];
const PI = Math.PI;

window.OEFENSETS['h4h6-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 6 – Stoffen en materialen',
  boek: 'Polaris havo 4, hoofdstuk 6 (§6.1–6.3)',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit §6.1 tot en met §6.3, en daarna gecombineerde opgaven. §6.4 zit niet in deze toets. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en BiNaS bij de hand.',
  zonder: ['h4h6-4'],
  delen: [
    { par: 'h4h6-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h6-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h6-3', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-staaf', titel: 'Wijnkoelstaaf: hoogte', punten: 4, gen(H) {
        const m = H.n(250, 350, 3), A = H.kies([1.5, 2.0, 2.5]), V = m.v * 1e-3 / RVS.rho.v, h = V / (A * 1e-4);
        return { tekst: `Een wijnkoelstaaf is een massieve cilinder van roestvrij staal met een grondvlak van ${fu(A, 1)} cm² en een massa van ${m.t} g.<br>Bereken de hoogte van de staaf in cm. Zoek de dichtheid op in BiNaS tabel 9.`, antw: h, dim: 'L', sig: 2, eenheid: 'cm',
          valk: [[V / (A * 1e-2), '1 cm² = 10⁻⁴ m².'], [m.v / RVS.rho.v / (A * 1e-4), 'Reken de massa om naar kg.']],
          uitleg: H.uitw([`<i>m</i> = ${H.f(m.v * 1e-3, m.s)} kg, <i>A</i> = ${fu(A, 1)} cm² = ${H.f(A * 1e-4, 2)} m²`, 'ρ = 7,8·10³ kg m⁻³ (BiNaS 9)'], '<i>h</i>', [`<i>V</i> = <i>m</i>/ρ = ${H.f(m.v * 1e-3, m.s)} / 7,8·10³ = ${H.f(V, 3)} m³`, `<i>V</i> = <i>A</i>·<i>h</i> → <i>h</i> = ${H.f(V, 3)} / ${H.f(A * 1e-4, 2)} = ${H.f(h, 3)} m = ${H.f(h * 100, 3)} cm`]) }; } },
    { id: 'c-staafQ', titel: 'Wijnkoelstaaf: opgenomen warmte', punten: 3, gen(H) {
        const m = H.n(250, 350, 3), Tv = H.kies([-18.0, -17.0, -20.0]), Te = H.kies([10.0, 12.0, 14.0]), Q = RVS.c.v * m.v * 1e-3 * (Te - Tv);
        return { tekst: `Een roestvrijstalen koelstaaf van ${m.t} g komt uit de vriezer (${W.graden(Tv)}) en wordt in een fles wijn gezet. Na een tijdje is de staaf ${fu(Te, 1)} °C.<br>Bereken hoeveel warmte de staaf heeft opgenomen. Zoek de soortelijke warmte op in BiNaS tabel 9.`, antw: Q, dim: 'E', sig: 2, eenheid: 'kJ',
          valk: [[RVS.c.v * m.v * 1e-3 * (Te + Tv), 'Δ<i>T</i> = ' + fu(Te, 1) + ' − (' + fu(Tv, 1) + ') = ' + fu(Te - Tv, 1) + ' K.'], [RVS.c.v * m.v * (Te - Tv), 'Reken de massa om naar kg.']],
          uitleg: H.uitw([`<i>m</i> = ${H.f(m.v * 1e-3, m.s)} kg`, `Δ<i>T</i> = ${fu(Te, 1)} − (${fu(Tv, 1)}) = ${fu(Te - Tv, 1)} K`, '<i>c</i> = 0,46·10³ J kg⁻¹ K⁻¹ (BiNaS 9)'], '<i>Q</i>', [`<i>Q</i> = <i>cm</i>Δ<i>T</i> = 0,46·10³ × ${H.f(m.v * 1e-3, m.s)} × ${fu(Te - Tv, 1)} = ${H.f(Q, 3)} J`]) }; } },
    { id: 'c-koker', titel: 'Waterkoker: rendement', punten: 4, gen(H) {
        const P = H.kies([1800, 2000, 2200]), t = H.kies([170, 180, 190, 200]), m = H.kies([0.80, 1.0, 1.2]), Tb = 18, eta = H.r(0.72, 0.86), Te = Math.round(Tb + eta * P * t / (CW * m));
        if (Te > 99) return this.gen(H);
        const Q = CW * m * (Te - Tb), E = P * t, e = Q / E;
        return { tekst: `Anne verwarmt ${fu(m, 1)} kg water van ${Tb} °C in een waterkoker van ${fu(P / 1000, 1)} kW. Na ${t} s is het water ${Te} °C (<i>c</i><sub>water</sub> = 4,18·10³ J kg⁻¹ K⁻¹). Voor het rendement geldt η = <i>Q</i><sub>opgenomen</sub>/<i>E</i><sub>toegevoerd</sub>.<br>Bereken het rendement van de waterkoker (als getal, niet in procent).`, antw: e, dim: '-', sig: 2, marge: 0.02,
          valk: [[E / Q, 'η = nuttig / toegevoerd: de opgenomen warmte gedeeld door de elektrische energie.'], [CW * m * Te / E, 'Gebruik de temperatuurstijging: ' + Te + ' − ' + Tb + ' = ' + (Te - Tb) + ' K.']],
          uitleg: H.uitw([`<i>P</i> = ${P} W, <i>t</i> = ${t} s`, `<i>m</i> = ${fu(m, 1)} kg, Δ<i>T</i> = ${Te} − ${Tb} = ${Te - Tb} K`], 'η', [`<i>E</i><sub>toe</sub> = <i>Pt</i> = ${P} × ${t} = ${H.f(E, 3)} J`, `<i>Q</i><sub>op</sub> = <i>cm</i>Δ<i>T</i> = 4,18·10³ × ${fu(m, 1)} × ${Te - Tb} = ${H.f(Q, 3)} J`, `η = ${H.f(Q, 3)} / ${H.f(E, 3)} = ${H.f(e, 3)}`]) }; } },
    { id: 'c-warmhoud', titel: 'Waterkoker: warm houden', punten: 3, gen(H) {
        const A = H.kies([0.060, 0.070, 0.080]), d = H.kies([4.0, 5.0, 6.0]), Tb = H.kies([18, 20, 22]), P = 0.93 * A * (100 - Tb) / (d * 1e-3);
        return { tekst: `Een glazen waterkoker houdt het water op 100 °C. Al het warmteverlies gaat door het glazen zijvlak: ${H.f(A, 2)} m² en ${fu(d, 1)} mm dik. Neem aan dat de binnenkant van het glas 100 °C is en de buitenkant ${Tb} °C.<br>Bereken het vermogen dat het verwarmingselement moet leveren om het water op 100 °C te houden. Zoek λ van glas op in BiNaS tabel 10A.`, antw: P, dim: 'P', sig: 2, eenheid: 'kW',
          valk: [[0.93 * A * (100 - Tb) / d, 'Reken mm om naar m.'], [0.93 * A * 100 / (d * 1e-3), 'Gebruik het temperatuurverschil: 100 − ' + Tb + ' = ' + (100 - Tb) + ' K.']],
          uitleg: H.uitw([`<i>A</i> = ${H.f(A, 2)} m², <i>d</i> = ${H.f(d * 1e-3, 2)} m`, `Δ<i>T</i> = 100 − ${Tb} = ${100 - Tb} K, λ = 0,93 W m⁻¹ K⁻¹`], '<i>P</i>', ['Constante temperatuur: het element levert evenveel als er weglekt.', `<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = 0,93 × ${H.f(A, 2)} × ${100 - Tb} / ${H.f(d * 1e-3, 2)} = ${H.f(P, 3)} W`]) }; } },
    { id: 'c-infuus', titel: 'Bloedtransfusie: debiet in mL per minuut', punten: 2, gen(H) {
        const n = H.kies([20, 30, 40, 45]), t = H.kies([10, 15, 20]), per = H.kies([15, 20]), Q = n / per / t;
        return { tekst: `Bij het begin van een bloedtransfusie krijgt een patiënt ${n} druppels plasma in ${t} minuten. 1 mL komt overeen met ${per} druppels.<br>Bereken het debiet in mL per minuut.`, antw: Q * 1e-6 / 60, dim: 'deb', sig: 2, eenheid: 'mL min⁻¹',
          valk: [[n * per / t * 1e-6 / 60, 'Deel het aantal druppels door ' + per + ' om het volume in mL te krijgen.'], [n / per * 1e-6 / 60, 'Deel ook door de tijd.']],
          uitleg: H.uitw([`${n} druppels, ${per} druppels per mL`, `Δ<i>t</i> = ${t} min`], '<i>Q</i>', [`Δ<i>V</i> = ${n} / ${per} = ${H.f(n / per, 3)} mL`, `<i>Q</i> = Δ<i>V</i>/Δ<i>t</i> = ${H.f(n / per, 3)} / ${t} = ${H.f(Q, 3)} mL min⁻¹`]) }; } },
    { id: 'c-infuusv', titel: 'Bloedtransfusie: snelheid in de buis', punten: 3, gen(H) {
        const Q = H.n(1.0, 3.0, 2), d = H.kies([2.0, 2.5, 3.0]), A = PI * (d * 1e-3 / 2) ** 2, v = Q.v * 1e-7 / A;
        return { tekst: `In een noodgeval stroomt het plasma met een debiet van ${Q.t}·10⁻⁷ m³ s⁻¹ door een transfusiebuis met een diameter van ${fu(d, 1)} mm.<br>Bereken de snelheid van het plasma in de buis.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[Q.v * 1e-7 / (PI * (d * 1e-3) ** 2), 'Gebruik de straal: <i>r</i> = ½<i>d</i>.'], [Q.v * 1e-7 / (PI * (d / 2) ** 2), 'Reken mm om naar m.']],
          uitleg: H.uitw([`<i>Q</i> = ${Q.t}·10⁻⁷ m³ s⁻¹`, `<i>r</i> = ½ × ${fu(d, 1)} mm = ${H.f(d * 1e-3 / 2, 3)} m`], '<i>v</i>', [`<i>A</i> = π<i>r</i>² = ${H.f(A, 3)} m²`, `<i>v</i> = <i>Q</i>/<i>A</i> = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'c-pan', titel: 'Hete pan in koud water', punten: 4, gen(H) {
        const mp = H.kies([1.5, 2.0, 2.5]), Tp = H.kies([20, 25, 30]), Tw = H.kies([4.0, 5.0]), Te = Tw + H.kies([2.0, 2.5, 3.0]), c = W.MET.ijzer.c.v, Qaf = c * mp * (Tp - Te), mw = Qaf / (CW * (Te - Tw));
        return { tekst: `Een ijzeren pan van ${fu(mp, 1)} kg en ${Tp} °C wordt gevuld met water van ${fu(Tw, 1)} °C. De eindtemperatuur van pan en water is ${fu(Te, 1)} °C. Er gaat geen warmte naar de omgeving (<i>c</i><sub>water</sub> = 4,18·10³ J kg⁻¹ K⁻¹, 1 L water = 1 kg).<br>Bereken hoeveel liter water er in de pan zit. Zoek de soortelijke warmte van ijzer op in BiNaS tabel 8.`, antw: mw * 1e-3, dim: 'V', sig: 2, eenheid: 'L',
          valk: [[c * mp * Tp / (CW * (Te - Tw)) * 1e-3, 'De pan koelt af tot ' + fu(Te, 1) + ' °C: Δ<i>T</i><sub>pan</sub> = ' + fu(Tp - Te, 1) + ' K.'], [c * mp * (Tp - Te) / (CW * Te) * 1e-3, 'Het water warmt op van ' + fu(Tw, 1) + ' naar ' + fu(Te, 1) + ' °C.']],
          uitleg: H.uitw([`pan: ${fu(mp, 1)} kg, ${Tp} → ${fu(Te, 1)} °C, <i>c</i> = 0,46·10³ J kg⁻¹ K⁻¹`, `water: ${fu(Tw, 1)} → ${fu(Te, 1)} °C`], '<i>V</i><sub>water</sub>', [`<i>Q</i><sub>af</sub> = 0,46·10³ × ${fu(mp, 1)} × ${fu(Tp - Te, 1)} = ${H.f(Qaf, 3)} J`, `<i>Q</i><sub>op</sub> = <i>Q</i><sub>af</sub> → <i>m</i> = ${H.f(Qaf, 3)} / (4,18·10³ × ${fu(Te - Tw, 1)}) = ${H.f(mw, 3)} kg`, `<i>V</i> = ${H.f(mw, 3)} L`]) }; } },
    { id: 'c-cola', titel: 'Cola uit de tap', punten: 3, gen(H) {
        const V = H.kies([200, 250, 300]), t = H.kies([4.0, 5.0, 6.0]), d = H.kies([0.60, 0.75, 0.90]), Q = V * 1e-6 / t, A = PI * (d * 1e-2 / 2) ** 2, v = Q / A;
        return { tekst: `Een glas van ${V} mL wordt in ${fu(t, 1)} s gevuld met cola uit een tap. De opening van de tap heeft een diameter van ${fu(d, 2)} cm.<br>Bereken de snelheid waarmee de cola uit de tap stroomt. Bereken eerst het debiet.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[Q / (PI * (d * 1e-2) ** 2), 'Gebruik de straal: <i>r</i> = ½<i>d</i>.'], [V * 1e-3 / t / A, '1 mL = 10⁻⁶ m³.']],
          uitleg: H.uitw([`Δ<i>V</i> = ${V} mL = ${H.f(V * 1e-6, 3)} m³, Δ<i>t</i> = ${fu(t, 1)} s`, `<i>r</i> = ${H.f(d * 1e-2 / 2, 3)} m`], '<i>v</i>', [`<i>Q</i> = Δ<i>V</i>/Δ<i>t</i> = ${H.f(Q, 3)} m³ s⁻¹`, `<i>A</i> = π<i>r</i>² = ${H.f(A, 3)} m²`, `<i>v</i> = <i>Q</i>/<i>A</i> = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'c-muur', titel: 'Muur met twee lagen', punten: 3, gen(H) {
        const lp = 0.035, Ti = H.kies([22, 25]), Tm = H.kies([17, 18, 19]), Tb = H.kies([2, 4, 5]), lq = lp * (Ti - Tm) / (Tm - Tb);
        return { tekst: `Een muur bestaat uit twee even dikke lagen: binnen polystyreen met λ = 0,035 W m⁻¹ K⁻¹ en buiten een laag van een onbekende stof. Binnen is het ${Ti} °C, tussen de lagen ${Tm} °C en buiten ${Tb} °C. De warmtestroom door beide lagen is even groot.<br>Bereken λ van de onbekende stof.`, antw: lq, dim: 'lam', sig: 2, eenheid: 'W m⁻¹ K⁻¹',
          valk: [[lp * (Tm - Tb) / (Ti - Tm), 'Over de laag met de grootste λ staat het kleinste temperatuurverschil.']],
          uitleg: H.uitw([`polystyreen: Δ<i>T</i> = ${Ti} − ${Tm} = ${Ti - Tm} K`, `onbekend: Δ<i>T</i> = ${Tm} − ${Tb} = ${Tm - Tb} K`], 'λ', ['<i>P</i> en <i>A</i> en <i>d</i> zijn gelijk → λ<sub>1</sub>Δ<i>T</i><sub>1</sub> = λ<sub>2</sub>Δ<i>T</i><sub>2</sub>', `λ = 0,035 × ${Ti - Tm} / ${Tm - Tb} = ${H.f(lq, 3)} W m⁻¹ K⁻¹`]) }; } }
  ]
};
W.schoon(window.OEFENSETS['h4h6-toets']);
})();
