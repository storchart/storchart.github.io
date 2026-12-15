/* Individueel oefenen – VWO 5 · H7 Kracht en evenwicht · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven naar Toets A (handboog, buigzaamheid, katapultsprong) en de toetsvoorbereiding (touwen, onderzeeër, fietser, skiester). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const T = window.V5H7, G = T.G, rad = T.rad, deg = T.deg, V = window.V4H1;
window.OEFENSETS['v5h7-toets'] = T.schoon({
  type: 'toets',
  titel: 'Toets hoofdstuk 7 – Kracht en evenwicht',
  boek: 'Polaris vwo 5, hoofdstuk 7',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine (op graden) en Binas bij de hand.',
  delen: [
    { par: 'v5h7-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h7-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h7-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h7-4', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-handboog', titel: 'Handboog: spierkracht op de draad', punten: 3, gen(H) {
        const Fs = H.n(40, 70, 3), a = H.n(8, 25, 3); const F = 2 * Fs.v * Math.sin(rad(a.v));
        return { tekst: `Pieter spant een handboog door met zijn hand horizontaal aan het midden van de draad te trekken. De draad loopt vanaf zijn hand naar het bovenste en naar het onderste uiteinde van de boog; beide helften maken een hoek α = ${a.t}° met de verticaal. Een krachtmeter in de draad geeft een spankracht van ${Fs.t} N aan. De draad is in evenwicht.<br>Bereken de spierkracht die Pieter op de draad uitoefent.`,
          fig: T.tek({ s: 30, lijnen: [{ x1: 0, y1: 0, x2: 5 * Math.tan(rad(a.v)), y2: 5, k: '#333', streep: false, dik: 2 }, { x1: 0, y1: 0, x2: 5 * Math.tan(rad(a.v)), y2: -5, k: '#333', streep: false, dik: 2 }, { x1: 5 * Math.tan(rad(a.v)), y1: 5.3, x2: 5 * Math.tan(rad(a.v)), y2: -5.3, k: '#8d6e63', streep: false, dik: 5 }, { x1: 0, y1: 0, x2: 0, y2: 3, k: '#aaa' }], pijlen: [{ x: 0, y: 0, dx: -3, dy: 0, lab: '<i>F</i><sub>spier</sub>', k: '#d6336c' }], bogen: [{ x: 0, y: 0, r: 2.2, van: 90 - a.v, tot: 90, lab: 'α', rl: 0.6 }] }),
          antw: F, dim: 'F', sig: 3, eenheid: 'N',
          valk: [[Fs.v * Math.sin(rad(a.v)), 'Beide helften van de draad trekken aan de hand: keer 2.'], [2 * Fs.v * Math.cos(rad(a.v)), 'α is de hoek met de verticaal: de horizontale component is <i>F</i> sin α.']],
          uitleg: H.uitw([`<i>F</i><sub>span</sub> = ${Fs.t} N, α = ${a.t}° met de verticaal`], '<i>F</i><sub>spier</sub>', [`horizontale component per helft: <i>F</i><sub>span</sub> sin α = ${Fs.t} × sin ${a.t}° = ${H.f(Fs.v * Math.sin(rad(a.v)), 4)} N`, `twee helften: <i>F</i><sub>spier</sub> = 2 × ${H.f(Fs.v * Math.sin(rad(a.v)), 4)} = ${H.f(F, 4)} N`]) }; } },
    { id: 'c-buig', titel: 'Buigzaamheid van bamboe', punten: 3, gen(H) {
        const b = H.int(40, 80), K = H.n(3.0, 8.0, 2), dy = H.n(5.0, 15, 2); const F = 48 * K.v * dy.v / 100 / (b / 100) ** 3;
        return { tekst: `Een stuk bamboe ligt op twee steunpunten die ${b} cm uit elkaar liggen. In het midden wordt het omlaag gedrukt met een kracht <i>F</i>. Voor de doorbuiging geldt Δ<i>y</i> = <i>F</i>·<i>b</i>³/(48<i>K</i>), met <i>b</i> de afstand tussen de steunpunten en <i>K</i> de buigzaamheid. Voor dit bamboe is <i>K</i> = ${K.t} N m². De doorbuiging is ${dy.t} cm.<br>Bereken de kracht <i>F</i>.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[48 * K.v * dy.v / b ** 3, 'Reken <i>b</i> en Δ<i>y</i> eerst om naar meter.'], [48 * K.v * dy.v / 100 / (b / 100), 'Let op: <i>b</i> staat tot de derde macht.']],
          uitleg: H.uitw([`<i>b</i> = ${b} cm = ${H.f(b / 100, 2)} m, Δ<i>y</i> = ${dy.t} cm = ${H.f(dy.v / 100, 2)} m`, `<i>K</i> = ${K.t} N m²`], '<i>F</i>', ['<i>F</i> = 48<i>K</i>Δ<i>y</i>/<i>b</i>³', `<i>F</i> = 48 × ${K.t} × ${H.f(dy.v / 100, 2)} / ${H.f(b / 100, 2)}³ = ${H.f(F, 3)} N`]) }; } },
    { id: 'c-eenheidK', titel: 'Eenheid van de buigzaamheid', punten: 2, gen(H) {
        return { mc: true, v: 'Voor de doorbuiging van een staaf geldt Δ<i>y</i> = <i>F</i>·<i>b</i>³/(48<i>K</i>), met Δ<i>y</i> en <i>b</i> in m en <i>F</i> in N.<br>Wat is de eenheid van de buigzaamheid <i>K</i>?', o: ['N m²', 'N m⁻²', 'N m³', 'N m'], uitleg: '<i>K</i> = <i>F</i>·<i>b</i>³/(48Δ<i>y</i>) → [<i>K</i>] = N × m³/m = N m². Het getal 48 heeft geen eenheid.' }; } },
    { id: 'c-katapult', titel: 'Katapultsprong: netto kracht bij de start', punten: 4, gen(H) {
        const m = H.int(70, 100), vmax = H.int(18, 26), tau = H.kies([0.40, 0.45, 0.50, 0.55]); const f = t => vmax * (1 - Math.exp(-t / tau));
        const r = V.raak(f, 0, { x: [0, 1], y: [0, vmax + 4] }), a = r.seg[1][1] / r.seg[1][0], F = m * a;
        const fig = V.diagram({ x: { max: 1, stap: 0.05, elke: 2, lab: 't (s)' }, y: { max: vmax + 4, stap: 1, elke: 5, lab: 'v (m s⁻¹)' }, lijnen: [V.kromme(f, 0, 1)], raak: r.seg });
        return { tekst: `Een man (${m} kg) wordt met een grote katapult gelanceerd. Het (<i>v</i>,<i>t</i>)-diagram toont zijn snelheid vanaf de lancering op <i>t</i> = 0 s; de raaklijn op <i>t</i> = 0 s is getekend.<br>Bepaal de netto (resulterende) kracht op de man op <i>t</i> = 0 s.`, fig, antw: F, dim: 'F', sig: 2, eenheid: 'kN', marge: 0.08,
          valk: [[a, 'Dat is de versnelling; vermenigvuldig nog met de massa.'], [m * G, 'Dat is de zwaartekracht.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `raaklijn door (0 s; 0 m s⁻¹) en (${H.f(r.seg[1][0], 2)} s; ${H.f(r.seg[1][1], 2)} m s⁻¹)`], '<i>F</i><sub>res</sub>', [`<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${H.f(r.seg[1][1], 2)} / ${H.f(r.seg[1][0], 2)} = ${H.f(a, 3)} m s⁻² (= ${H.f(a / G, 2)}<i>g</i>)`, `<i>F</i><sub>res</sub> = <i>ma</i> = ${m} × ${H.f(a, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'c-touwen', titel: 'Drie touwen in evenwicht', punten: 4, gen(H) {
        const th1 = H.int(160, 175), th2 = H.int(35, 60), th3 = -H.int(55, 80), F1 = H.int(8, 15) * 100, welk = H.int(0, 1);
        const c = d => Math.cos(rad(d)), s = d => Math.sin(rad(d)), det = c(th2) * s(th3) - c(th3) * s(th2);
        const F2 = (-F1 * c(th1) * s(th3) + F1 * s(th1) * c(th3)) / det, F3 = (-F1 * s(th1) * c(th2) + F1 * c(th1) * s(th2)) / det;
        if (F2 <= 100 || F3 <= 100) return this.gen(H);
        const sc = 3.4 / Math.max(F1, F2, F3), pijl = (F, th, lab, k) => ({ x: 0, y: 0, dx: F * sc * c(th), dy: F * sc * s(th), lab, k });
        return { tekst: `Drie touwen zijn aan elkaar geknoopt en strak gespannen; de knoop is in evenwicht. Touw 1 maakt een hoek van ${180 - th1}° met de horizontaal (naar links omhoog), touw 2 een hoek van ${th2}° (naar rechts omhoog) en touw 3 een hoek van ${-th3}° (naar rechts omlaag). De spankracht in touw 1 is ${F1} N.<br>Bereken de spankracht in touw ${welk ? 3 : 2}. <i>Tip:</i> stel het evenwicht op in horizontale en verticale richting.`,
          fig: T.tek({ s: 34, pijlen: [pijl(F1, th1, '<i>F</i><sub>1</sub>', '#d6336c'), pijl(F2, th2, '<i>F</i><sub>2</sub>', '#1c7ed6'), pijl(F3, th3, '<i>F</i><sub>3</sub>', '#2b8a3e')], lijnen: [{ x1: -3.6, y1: 0, x2: 3.6, y2: 0, k: '#bbb' }] }),
          antw: welk ? F3 : F2, dim: 'F', sig: 2, eenheid: 'N', marge: 0.02,
          valk: [[welk ? F2 : F3, `Dat is de spankracht in touw ${welk ? 2 : 3}.`]],
          uitleg: H.uitw([`<i>F</i><sub>1</sub> = ${F1} N onder ${180 - th1}° (links omhoog)`, `touw 2: ${th2}° rechts omhoog; touw 3: ${-th3}° rechts omlaag`], `<i>F</i><sub>${welk ? 3 : 2}</sub>`, [`horizontaal: <i>F</i><sub>2</sub> cos ${th2}° + <i>F</i><sub>3</sub> cos ${-th3}° = ${F1} cos ${180 - th1}° = ${H.f(-F1 * c(th1), 4)} N`, `verticaal: <i>F</i><sub>2</sub> sin ${th2}° + ${F1} sin ${180 - th1}° = <i>F</i><sub>3</sub> sin ${-th3}°`, `oplossen (twee vergelijkingen, twee onbekenden): <i>F</i><sub>2</sub> = ${H.f(F2, 3)} N en <i>F</i><sub>3</sub> = ${H.f(F3, 3)} N`]) }; } },
    { id: 'c-onderzeeer', titel: 'Onderzeeër: zinken met gevulde ballasttanks', punten: 4, gen(H) {
        const m = H.n(5.0, 7.0, 2), L = H.int(100, 120), r = H.n(4.5, 5.5, 2), Vt = H.int(30, 45) * 100, p = H.kies([60, 70, 80, 90]), rho = 0.999e3;
        const mw = rho * p / 100 * Vt, Vtot = Math.PI * r.v * r.v * L, Fd = rho * Vtot * G, Fzv = (m.v * 1e6 + mw) * G, a = (Fzv - Fd) / (m.v * 1e6 + mw);
        if (a < 0.1) return this.gen(H);
        return { tekst: `Een onderzeeër heeft (met lege ballasttanks) een massa van ${m.t}·10⁶ kg. Beschouw hem als een cilinder met een lengte van ${L} m en een straal van ${r.t} m. De ballasttanks (samen ${Vt} m³) zijn voor ${p}% gevuld met water (<i>ρ</i> = 0,999·10³ kg m⁻³). De onderzeeër is helemaal onder water. Voor de opwaartse kracht geldt <i>F</i><sub>drijf</sub> = <i>ρVg</i>, met <i>V</i> het volume onder water. Verwaarloos de weerstand van het water.<br>Bereken de versnelling waarmee de onderzeeër zinkt.`, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²',
          valk: [[(Fzv - Fd) / (m.v * 1e6), 'Het water in de tanks moet ook versneld worden: deel door de totale massa.'], [(m.v * 1e6 * G - Fd) / (m.v * 1e6), 'Tel de massa van het water in de ballasttanks mee.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t}·10⁶ kg, <i>l</i> = ${L} m, <i>r</i> = ${r.t} m`, `ballast: ${p}% van ${Vt} m³`], '<i>a</i>', [`<i>m</i><sub>water</sub> = 0,999·10³ × ${H.f(p / 100, 2)} × ${Vt} = ${H.f(mw, 3)} kg`, `${'<i>F</i><sub>z</sub>'} = (${m.t}·10⁶ + ${H.f(mw, 3)}) × 9,81 = ${H.f(Fzv, 4)} N`, `<i>V</i> = π<i>r</i>²<i>l</i> = ${H.f(Vtot, 4)} m³ → <i>F</i><sub>drijf</sub> = ${H.f(Fd, 4)} N`, `<i>F</i><sub>res</sub> = ${H.f(Fzv - Fd, 3)} N → <i>a</i> = <i>F</i><sub>res</sub>/<i>m</i><sub>tot</sub> = ${H.f(a, 3)} m s⁻²`]) }; } },
    { id: 'c-fietser', titel: 'Fietser op een helling: twee keer zo snel', punten: 4, gen(H) {
        const m = H.int(70, 95), p = H.kies([5, 6, 8, 10]), Fl0 = H.int(10, 20), Fr = H.int(8, 14); const sa = p / 100, F2 = m * G * sa + 4 * Fl0 + Fr;
        return { tekst: `Een wielrenner (met fiets ${m} kg) fietst met constante snelheid een helling op; per 100 m langs de weg stijgt hij ${p} m. De luchtweerstandskracht is ${Fl0} N en de rolweerstandskracht ${Fr} N. Daarna fietst hij met een twee keer zo grote constante snelheid dezelfde helling op. De luchtweerstandskracht is evenredig met <i>v</i>²; de rolweerstand hangt niet van de snelheid af.<br>Bereken de trapkracht (voortstuwende kracht) bij de grotere snelheid.`, antw: F2, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[m * G * sa + 2 * Fl0 + Fr, 'De luchtweerstand is evenredig met <i>v</i>²: vier keer zo groot.'], [2 * (m * G * sa + Fl0 + Fr), 'Alleen de luchtweerstand hangt van de snelheid af.'], [m * G * sa + 4 * (Fl0 + Fr), 'De rolweerstand blijft gelijk.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, sin α = ${H.f(sa, 2)}`, `<i>F</i><sub>w,l</sub> = ${Fl0} N, <i>F</i><sub>w,r</sub> = ${Fr} N`], '<i>F</i><sub>trap</sub> bij 2<i>v</i>', [`<i>F</i><sub>z,∥</sub> = <i>mg</i> sin α = ${m} × 9,81 × ${H.f(sa, 2)} = ${H.f(m * G * sa, 3)} N`, `2× zo snel → <i>F</i><sub>w,l</sub> = 4 × ${Fl0} = ${4 * Fl0} N`, `<i>F</i><sub>trap</sub> = ${H.f(m * G * sa, 3)} + ${4 * Fl0} + ${Fr} = ${H.f(F2, 3)} N`]) }; } },
    { id: 'c-skiester', titel: 'Skiester: remkracht op een vlak stuk', punten: 4, gen(H) {
        const m = H.int(30, 60), Fs = H.int(10, 25), k = H.kies([0.8, 1.0, 1.2]), v = H.int(15, 30), a = H.n(1.5, 3.5, 2); const vs = v / 3.6, Fl0 = k * vs * vs, Frem = m * a.v - Fl0 - Fs;
        if (Frem < 5) return this.gen(H);
        return { tekst: `Een meisje (${m} kg) skiet op een vlak stuk en begint te remmen. Op dat moment is haar snelheid ${v} km h⁻¹ en is haar vertraging ${a.t} m s⁻². De schuifwrijvingskracht is ${Fs} N en voor de luchtweerstandskracht geldt <i>F</i><sub>w,l</sub> = ${H.f(k, 2)}<i>v</i>² (<i>v</i> in m s⁻¹).<br>Bereken de remkracht op dat moment.`, antw: Frem, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[m * a.v, 'Dat is de resulterende kracht. Ook de wrijving en de luchtweerstand remmen af.'], [m * a.v - k * v * v - Fs, 'Reken de snelheid eerst om naar m s⁻¹.'], [m * a.v - Fl0, 'Vergeet de schuifwrijving niet.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>a</i> = ${a.t} m s⁻² (vertraging)`, `<i>v</i> = ${v} km h⁻¹ = ${H.f(vs, 3)} m s⁻¹, <i>F</i><sub>w,s</sub> = ${Fs} N`], '<i>F</i><sub>rem</sub>', [`<i>F</i><sub>w,l</sub> = ${H.f(k, 2)} × ${H.f(vs, 3)}² = ${H.f(Fl0, 3)} N`, `<i>F</i><sub>res</sub> = <i>ma</i> = ${m} × ${a.t} = ${H.f(m * a.v, 3)} N`, `<i>F</i><sub>rem</sub> = <i>F</i><sub>res</sub> − <i>F</i><sub>w,l</sub> − <i>F</i><sub>w,s</sub> = ${H.f(m * a.v, 3)} − ${H.f(Fl0, 3)} − ${Fs} = ${H.f(Frem, 3)} N`]) }; } },
    { id: 'c-klep', titel: 'Klep in een kraan: kracht van het water', punten: 3, gen(H) {
        const A0 = H.int(30, 60), al = H.int(30, 60), v = H.n(4.0, 9.0, 2); const A = A0 * Math.cos(rad(al)) / 1e4, F = 550 * A * v.v * v.v;
        return { tekst: `In een kraan staat een klep met een oppervlakte van ${A0} cm². De klep staat onder een hoek α = ${al}° met de stand waarin de kraan dicht is, zodat het loodrechte oppervlak <i>A</i> = <i>A</i><sub>klep</sub> cos α is. Het water stroomt met ${v.t} m s⁻¹ langs de klep. Voor de kracht van het water in de stromingsrichting geldt <i>F</i><sub>w,x</sub> = 550<i>Av</i>² (<i>A</i> in m², <i>v</i> in m s⁻¹).<br>Bereken <i>F</i><sub>w,x</sub>.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[550 * A0 / 1e4 * v.v * v.v, 'Gebruik het loodrechte oppervlak <i>A</i><sub>klep</sub> cos α.'], [550 * A0 * Math.cos(rad(al)) / 100 * v.v * v.v, '1 cm² = 10⁻⁴ m².']],
          uitleg: H.uitw([`<i>A</i><sub>klep</sub> = ${A0} cm², α = ${al}°`, `<i>v</i> = ${v.t} m s⁻¹`], '<i>F</i><sub>w,x</sub>', [`<i>A</i> = ${A0} × cos ${al}° = ${H.f(A0 * Math.cos(rad(al)), 3)} cm² = ${H.f(A, 3)} m²`, `<i>F</i><sub>w,x</sub> = 550 × ${H.f(A, 3)} × ${v.t}² = ${H.f(F, 3)} N`]) }; } }
  ]
});
})();
