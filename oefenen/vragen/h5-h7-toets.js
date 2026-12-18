/* Individueel oefenen – HAVO 5 · H7 Kracht en evenwicht · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde opgaven over het hele
   hoofdstuk (hieronder, naar Polaris havo Toets A: Titan RT (zwaartekracht, spankrachten in twee kabels, wallrunning),
   practicum hefboomwet (liniaal op de tafelrand), blobspringen; en de toetsvoorbereiding: noodstop met gordel, lamp aan twee
   draden, kogel optillen met een hefboom, kaakspier). Geen goniometrie (keuze Sjoerd).
   Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H5H7, G = K.G;
const Fz = '<i>F</i><sub>z</sub>', Fres = '<i>F</i><sub>res</sub>', Fs = '<i>F</i><sub>som</sub>';
const L = (v) => Math.hypot(v[0], v[1]);
const hok = (v) => `${Math.abs(v[0])} hokjes ${v[0] < 0 ? 'naar links' : 'naar rechts'} en ${Math.abs(v[1])} hokjes ${v[1] < 0 ? 'omlaag' : 'omhoog'}`;

window.OEFENSETS['h5h7-toets'] = K.schoon({
  type: 'toets',
  titel: 'Toets hoofdstuk 7 – Kracht en evenwicht',
  boek: 'Polaris havo 5, hoofdstuk 7',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine bij de hand.',
  delen: [
    { par: 'h5h7-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h5h7-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h5h7-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h5h7-4', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-brug', titel: 'Hangbrug: zwaartekracht op de constructie', punten: 2, gen(H) {
        const m = H.int(80, 160); const F = m * 1000 * G;
        return { tekst: `Een hangbrug voor bungeejumpers heeft een massa van ${m} ton.<br>Bereken de zwaartekracht op de brug.`, antw: F, dim: 'F', sig: 3, eenheid: 'kN',
          valk: [[m * G, '1 ton = 1000 kg.'], [m * 1000, 'Vermenigvuldig de massa nog met <i>g</i>.']],
          uitleg: H.uitw([`<i>m</i> = ${m} ton = ${m}·10³ kg`], Fz, [`${Fz} = <i>mg</i> = ${m}·10³ × 9,81 = ${H.f(F, 3)} N`]) }; } },
    { id: 'c-platform', titel: 'Platform aan twee kabels: spankracht', punten: 3, gen(H) {
        const n = H.int(4, 6), p = H.int(2, 4), q = H.int(1, n - 1); const A = [-p, q], B = [p, n - q], m = H.int(10, 40) * 100, Fzv = m * G, sch = Fzv / n, welk = H.int(0, 1), C = welk ? B : A, F = L(C) * sch;
        const S = [0, n], fig = K.tek({ s: 28, rooster: true, pijlen: [{ x: 0, y: 0, dx: A[0], dy: A[1], lab: '<i>F</i><sub>A</sub>', k: '#1c7ed6' }, { x: 0, y: 0, dx: B[0], dy: B[1], lab: '<i>F</i><sub>B</sub>', k: '#d6336c' }, { x: 0, y: 0, dx: 0, dy: n, lab: Fs, k: '#333' }, { x: 0, y: 0, dx: 0, dy: -n, lab: Fz, k: '#2b8a3e' }],
          lijnen: [{ x1: A[0], y1: A[1], x2: S[0], y2: S[1], k: '#e8590c' }, { x1: B[0], y1: B[1], x2: S[0], y2: S[1], k: '#e8590c' }, { x1: 0, y1: 0, x2: A[0] * 1.5, y2: A[1] * 1.5, k: '#999', lab: 'kabel A' }, { x1: 0, y1: 0, x2: B[0] * 1.3, y2: B[1] * 1.3, k: '#999', lab: 'kabel B' }] });
        return { tekst: `Een platform voor bungeejumpers (${m} kg) hangt stil aan twee staalkabels A en B. In de figuur is de zwaartekracht op het platform op schaal getekend, en de constructie waarmee de spankrachten langs de kabels zijn bepaald.<br>Bepaal de spankracht in kabel ${welk ? 'B' : 'A'}.`, fig, antw: F, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']), marge: 0.04,
          valk: [[Fzv / 2, 'De kabels hangen schuin: de spankracht is niet de helft van de zwaartekracht.'], [L(C), 'Bepaal eerst de krachtenschaal uit de zwaartekracht.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `${Fz} is ${n} hokjes`, `punt van <i>F</i><sub>${welk ? 'B' : 'A'}</sub>: ${hok(C)}`], `<i>F</i><sub>${welk ? 'B' : 'A'}</sub>`, [`${Fz} = ${m} × 9,81 = ${H.f(Fzv, 3)} N → 1 hokje ≙ ${H.f(sch, 3)} N`, `lengte = √(${Math.abs(C[0])}² + ${Math.abs(C[1])}²) = ${H.f(L(C), 3)} hokjes`, `<i>F</i><sub>${welk ? 'B' : 'A'}</sub> = ${H.f(L(C), 3)} × ${H.f(sch, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'c-wand', titel: 'Wallrunning: versnelling uit de constructie', punten: 4, gen(H) {
        const n = H.int(4, 6), T = [-H.int(2, 4), H.int(1, n - 2)], R = [T[0], T[1] - n], m = H.int(55, 85); if (L(R) < 1.5) return this.gen(H);
        const sch = m * G / n, F = L(R) * sch, a = F / m;
        const fig = K.tek({ s: 28, rooster: true, pijlen: [{ x: 0, y: 0, dx: T[0], dy: T[1], lab: '<i>F</i><sub>touw</sub>', k: '#1c7ed6' }, { x: 0, y: 0, dx: 0, dy: -n, lab: Fz, k: '#2b8a3e' }, { x: 0, y: 0, dx: R[0], dy: R[1], lab: Fres, k: '#333', lx: -6 }],
          lijnen: [{ x1: T[0], y1: T[1], x2: R[0], y2: R[1], k: '#e8590c' }, { x1: 0, y1: -n, x2: R[0], y2: R[1], k: '#e8590c' }] });
        return { tekst: `Bij wallrunning hangt iemand (${m} kg) aan een touw en loopt langs de schuine wand van een stuwdam. Vlak voordat hij de wand weer raakt, werken alleen de zwaartekracht en de kracht van het touw op hem. Beide krachten zijn op schaal getekend en de resulterende kracht is geconstrueerd.<br>Bepaal de versnelling van de persoon op dit moment.`, fig, antw: a, dim: 'a', sig: 2, marge: 0.04,
          valk: [[F, 'Dat is de resulterende kracht. Gebruik nog <i>F</i><sub>res</sub> = <i>ma</i>.'], [G, 'Ook de kracht van het touw telt mee.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `${Fz} is ${n} hokjes`, `punt van ${Fres}: ${hok(R)}`], '<i>a</i>', [`${Fz} = ${m} × 9,81 = ${H.f(m * G, 3)} N → 1 hokje ≙ ${H.f(sch, 3)} N`, `${Fres}: ${H.f(L(R), 3)} hokjes → ${Fres} = ${H.f(F, 3)} N`, `<i>a</i> = ${Fres}/<i>m</i> = ${H.f(F, 3)} / ${m} = ${H.f(a, 3)} m s⁻²`]) }; } },
    { id: 'c-liniaal', titel: 'Practicum hefboomwet: massa van de liniaal', punten: 4, gen(H) {
        const Lc = H.kies([30, 50]), mb = H.int(5, 30) * 2, p = H.n(Lc * 0.3, Lc * 0.45, 3); const rb = p.v - 1.0, rl = Lc / 2 - p.v, ml = mb * rb / rl;
        if (rl < 1.5) return this.gen(H);
        return { tekst: `Jim legt een metalen liniaal van ${Lc} cm over de rand van een tafel. Tegen het uiteinde bij 0 cm legt hij een blokje van ${mb} g dat 2,0 cm breed is. Hij verschuift de liniaal tot er net evenwicht is: de tafelrand staat dan bij ${p.t} cm. Het zwaartepunt van de liniaal ligt in het midden.<br>Bereken de massa van de liniaal.`, antw: ml / 1000, dim: 'm', sig: 2, eenheid: 'g',
          valk: [[mb * p.v / rl / 1000, 'Het zwaartepunt van het blokje ligt bij 1,0 cm.'], [mb * rl / rb / 1000, 'Je hebt de armen omgewisseld.']],
          uitleg: H.uitw([`<i>m</i><sub>blokje</sub> = ${mb} g (zwaartepunt bij 1,0 cm)`, `tafelrand bij ${p.t} cm, zwaartepunt liniaal bij ${Lc / 2} cm`], '<i>m</i><sub>liniaal</sub>', [`<i>r</i><sub>blokje</sub> = ${H.f(rb, 3)} cm, <i>r</i><sub>liniaal</sub> = ${H.f(rl, 3)} cm`, `<i>m</i><sub>liniaal</sub> = ${mb} × ${H.f(rb, 3)} / ${H.f(rl, 3)} = ${H.f(ml, 3)} g`]) }; } },
    { id: 'c-blob', titel: 'Blobspringen: kracht van de blob', punten: 3, gen(H) {
        const m = H.int(60, 90), a = H.n(120, 200, 3); const F = m * (a.v + G);
        return { tekst: `Bij blobspringen wordt een springer (${m} kg) door een met lucht gevulde zak omhoog gelanceerd. Tijdens de lancering heeft hij een gemiddelde versnelling van ${H.f(a.v, 3)} m s⁻² omhoog.<br>Bereken de gemiddelde kracht van de blob op de springer.`, antw: F, dim: 'F', sig: 2, eenheid: H.kies(['N', 'kN']),
          valk: [[m * a.v, 'Dat is de resulterende kracht. De blob moet ook de zwaartekracht overwinnen.'], [m * (a.v - G), 'De zwaartekracht werkt omlaag: tel hem op bij de resulterende kracht.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>a</i> = ${H.f(a.v, 3)} m s⁻² omhoog`], '<i>F</i><sub>blob</sub>', [`${Fres} = <i>ma</i> = ${m} × ${H.f(a.v, 3)} = ${H.f(m * a.v, 3)} N`, `${Fz} = ${m} × 9,81 = ${H.f(m * G, 3)} N`, `${Fres} = <i>F</i><sub>blob</sub> − ${Fz} → <i>F</i><sub>blob</sub> = ${H.f(F, 3)} N`]) }; } },
    { id: 'c-noodstop', titel: 'Noodstop: kracht van de gordel', punten: 3, gen(H) {
        const v1 = H.kies([100, 110, 120, 130]), v2 = H.kies([40, 50, 60, 70]), t = H.n(1.2, 2.5, 2), m = H.int(60, 95); const a = (v1 - v2) / 3.6 / t.v, F = m * a;
        return { tekst: `Een auto remt in ${t.t} s af van ${v1} km h⁻¹ tot ${v2} km h⁻¹. De bestuurder (${m} kg) wordt door de gordel tegengehouden.<br>Bereken de kracht die de bestuurder op de gordel uitoefent.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[m * (v1 - v2) / t.v, 'Reken km h⁻¹ om naar m s⁻¹ (delen door 3,6).'], [m * v1 / 3.6 / t.v, 'Gebruik de snelheidsverandering, niet de beginsnelheid.']],
          uitleg: H.uitw([`Δ<i>v</i> = ${v1 - v2} km h⁻¹ = ${H.f((v1 - v2) / 3.6, 3)} m s⁻¹`, `Δ<i>t</i> = ${t.t} s, <i>m</i> = ${m} kg`], 'kracht op de gordel', [`<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${H.f((v1 - v2) / 3.6, 3)} / ${t.t} = ${H.f(a, 3)} m s⁻²`, `${Fres} = <i>ma</i> = ${m} × ${H.f(a, 3)} = ${H.f(F, 3)} N (kracht van de gordel op de bestuurder)`, 'Derde wet: de bestuurder oefent een even grote kracht uit op de gordel.']) }; } },
    { id: 'c-kogel', titel: 'Kogel optillen met een hefboom', punten: 3, gen(H) {
        const m = H.int(15, 40), r1 = H.n(2.0, 4.0, 2), r2 = H.n(7.0, 12.0, 2); const F = m * G * r1.v / r2.v;
        return { tekst: `Met een balk als hefboom til je een kogel van ${m} kg op. In een tekening op schaal is de arm van de zwaartekracht op de kogel ${r1.t} cm en de arm van jouw kracht ${r2.t} cm. Beide krachten staan loodrecht op de balk.<br>Bereken de kracht die je moet uitoefenen.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[m * G * r2.v / r1.v, 'Je hebt de armen omgewisseld.'], [m * r1.v / r2.v, 'Reken eerst de zwaartekracht uit.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>r</i><sub>kogel</sub> = ${r1.t} cm, <i>r</i><sub>jij</sub> = ${r2.t} cm`], '<i>F</i>', [`${Fz} = ${m} × 9,81 = ${H.f(m * G, 3)} N`, `<i>F</i>·<i>r</i><sub>jij</sub> = ${Fz}·<i>r</i><sub>kogel</sub> → <i>F</i> = ${H.f(m * G, 3)} × ${r1.t} / ${r2.t} = ${H.f(F, 3)} N`]) }; } },
    { id: 'c-kaak', titel: 'Appel afbijten: kracht van de kaakspier', punten: 2, gen(H) {
        const Fa = H.int(8, 20) * 10, ra = H.n(3.5, 5.0, 2), rs = H.n(1.5, 2.5, 2); const F = Fa * ra.v / rs.v;
        return { tekst: `Bij het afbijten van een appel duwt de appel met ${Fa} N tegen je voortanden. De onderkaak draait om het kaakgewricht. In een tekening op schaal is de arm van de kracht van de appel ${ra.t} cm en de arm van de kaakspier ${rs.t} cm.<br>Bereken de kracht van de kaakspier.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[Fa * rs.v / ra.v, 'Je hebt de armen omgewisseld.'], [Fa, 'De armen zijn niet gelijk.']],
          uitleg: H.uitw([`<i>F</i><sub>appel</sub> = ${Fa} N, <i>r</i><sub>appel</sub> = ${ra.t} cm`, `<i>r</i><sub>spier</sub> = ${rs.t} cm`], '<i>F</i><sub>spier</sub>', [`<i>F</i><sub>spier</sub>·<i>r</i><sub>spier</sub> = <i>F</i><sub>appel</sub>·<i>r</i><sub>appel</sub> → <i>F</i><sub>spier</sub> = ${Fa} × ${ra.t} / ${rs.t} = ${H.f(F, 3)} N`]) }; } }
  ]
});
})();
