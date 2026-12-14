/* Individueel oefenen – VWO 4 · H1 Beweging · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder, naar Polaris Toets A/B en de toetsvoorbereiding). Gebruikt window.V4H1 uit v4-h1-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V4H1;
const G = 9.81;
const kmh = v => v / 3.6;
window.OEFENSETS['v4h1-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 1 – Beweging',
  boek: 'Polaris vwo 4, hoofdstuk 1',
  intro: 'Je krijgt leg-uitvragen en lastige rekenvragen uit alle paragrafen, en daarna gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine bij de hand.',
  delen: [
    { par: 'v4h1-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h1-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h1-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h1-4', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v4h1-5', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-wielren', titel: 'Wedstrijdje wielrennen', punten: 4, gen(H) {
        const L = 1100, vW = H.kies([42, 43, 44]), tW = H.kies([14, 15, 16]), vT = vW - H.kies([2, 3]), sT = H.kies([70, 74, 78]);
        const tWtot = tW + (L - kmh(vW) / 2 * tW) / kmh(vW), tTv = sT / (kmh(vT) / 2), tTtot = tTv + (L - sT) / kmh(vT); const d = tTtot - tWtot;
        if (d < 1) return this.gen(H);
        return { tekst: `Wout en Ties fietsen allebei ${L} m over een rechte weg, vanuit stilstand. Wout versnelt eenparig tot zijn topsnelheid van ${vW} km h⁻¹; die bereikt hij na ${tW} s. Ties versnelt eenparig tot ${vT} km h⁻¹; die bereikt hij na ${sT} m. Daarna houden ze allebei hun topsnelheid vast.<br>Bereken met hoeveel seconden voorsprong Wout wint.`, antw: d, dim: 't', sig: 2, eenheid: 's', marge: 0.06,
          uitleg: H.uitw([`Wout: ${vW} km h⁻¹ = ${H.f(kmh(vW), 3)} m s⁻¹ na ${tW} s`, `Ties: ${vT} km h⁻¹ = ${H.f(kmh(vT), 3)} m s⁻¹ na ${sT} m`], 'tijdsverschil', [
            `Wout: <i>s</i><sub>versn</sub> = ½ × ${H.f(kmh(vW), 3)} × ${tW} = ${H.f(kmh(vW) / 2 * tW, 3)} m; rest ${H.f(L - kmh(vW) / 2 * tW, 4)} m in ${H.f((L - kmh(vW) / 2 * tW) / kmh(vW), 3)} s; totaal ${H.f(tWtot, 4)} s`,
            `Ties: <i>t</i><sub>versn</sub> = ${sT} / ${H.f(kmh(vT) / 2, 3)} = ${H.f(tTv, 3)} s; rest ${L - sT} m in ${H.f((L - sT) / kmh(vT), 3)} s; totaal ${H.f(tTtot, 4)} s`,
            `Verschil: ${H.f(tTtot, 4)} − ${H.f(tWtot, 4)} = ${H.f(d, 2)} s`]) }; } },
    { id: 'c-voetbal', titel: 'Hoe lang is een recht omhoog getrapte bal in de lucht?', punten: 4, gen(H) {
        const h = H.n(2.0, 6.0, 2); const t1 = Math.sqrt(2 * h.v / G), T = 2 * t1;
        return { tekst: `Een voetbal wordt recht omhoog getrapt en komt ${h.t} m hoog. Verwaarloos de luchtweerstand; omhoog en omlaag duren even lang.<br>Bereken hoe lang de bal in de lucht is (tot hij weer op de grond is).`, antw: T, dim: 't', sig: 2, eenheid: 's',
          valk: [[t1, 'Dat is alleen het vallen (of alleen het stijgen). De bal gaat omhoog én omlaag.']],
          uitleg: H.uitw([`<i>h</i> = ${h.t} m`, '<i>g</i> = 9,81 m s⁻²'], 'totale tijd', ['Bekijk het vallen vanuit het hoogste punt: <i>v</i><sub>begin</sub> = 0', '(1) <i>g</i> = <i>v</i><sub>eind</sub>/Δ<i>t</i>; (2) <i>h</i> = <i>v</i><sub>gem</sub>·Δ<i>t</i> = ½<i>v</i><sub>eind</sub>·Δ<i>t</i>', `Combineren: <i>h</i> = ½<i>g</i>(Δ<i>t</i>)² → Δ<i>t</i> = √(2<i>h</i>/<i>g</i>) = √(2 × ${h.t} / 9,81) = ${H.f(t1, 3)} s`, `Omhoog duurt even lang: totaal 2 × ${H.f(t1, 3)} = ${H.f(T, 3)} s`]) }; } },
    { id: 'c-sprint', titel: 'Eindtijd van een sprinter op de 100 m', punten: 4, gen(H) {
        const vm = H.n(11.0, 12.0, 3), tau = H.kies([1.0, 1.2]), T = 4.0; const f = t => vm.v * (1 - Math.exp(-t / tau)); const s4 = vm.v * (T - tau * (1 - Math.exp(-T / tau))); const v4 = f(T); const tot = T + (100 - s4) / v4;
        const p = V.kromme(t => t <= T ? f(t) : v4, 0, 10, 200);
        const fig = V.diagram({ x: { max: 10, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 14, stap: 1, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [p], vul: [{ p: V.kromme(f, 0, T) }] });
        return { tekst: `Het (<i>v</i>,<i>t</i>)-diagram hoort bij een sprinter op de 100 m. Na <i>t</i> = 4,0 s loopt hij met constante snelheid.<br>Bepaal zijn eindtijd.`, fig, antw: tot, dim: 't', sig: 2, eenheid: 's', marge: 0.03,
          uitleg: H.uitw(['(<i>v</i>,<i>t</i>)-diagram', '100 m'], 'eindtijd', [`Afstand in de eerste 4,0 s = oppervlakte (hokjes tellen, 1 hokje = 0,5 m): ≈ ${H.f(s4, 3)} m`, `Daarna constant ${H.f(v4, 3)} m s⁻¹: (100 − ${H.f(s4, 3)}) / ${H.f(v4, 3)} = ${H.f((100 - s4) / v4, 3)} s`, `Eindtijd: 4,0 + ${H.f((100 - s4) / v4, 3)} = ${H.f(tot, 3)} s`]) }; } },
    { id: 'c-startbaan', titel: 'Afgebroken start: is de baan lang genoeg?', punten: 4, gen(H) {
        const v1 = H.kies([250, 280, 300]), t1 = H.kies([30, 35, 40]), t2 = H.kies([25, 30]); const s = kmh(v1) * t1 / 2 + kmh(v1) * t2 / 2;
        const kn = [[0, 0], [t1, v1], [t1 + t2, 0], [80, 0]];
        const fig = V.diagram({ x: { max: 80, stap: 2, elke: 5, lab: 't (s)' }, y: { max: 320, stap: 20, elke: 2, lab: 'v (km h⁻¹)' }, lijnen: [kn] });
        return { tekst: `Een vliegtuig versnelt op de startbaan, maar de piloot breekt de start af en remt tot stilstand. Het diagram geeft de snelheid.<br>Bepaal hoeveel meter baan het vliegtuig nodig heeft.`, fig, antw: s, dim: 'L', sig: 2, eenheid: 'm', marge: 0.03,
          valk: [[v1 * (t1 + t2) / 2, 'Reken km h⁻¹ om naar m s⁻¹ voordat je de oppervlakte berekent.']],
          uitleg: H.uitw([`<i>v</i><sub>max</sub> = ${v1} km h⁻¹ = ${H.f(kmh(v1), 3)} m s⁻¹`], '<i>s</i> = oppervlakte', [`Driehoek 1: ½ × ${t1} × ${H.f(kmh(v1), 3)} = ${H.f(kmh(v1) * t1 / 2, 3)} m`, `Driehoek 2: ½ × ${t2} × ${H.f(kmh(v1), 3)} = ${H.f(kmh(v1) * t2 / 2, 3)} m`, `Totaal: ${H.f(s, 3)} m`]) }; } },
    { id: 'c-inhalen', titel: 'Een vrachtwagen inhalen', punten: 4, gen(H) {
        const vb = 50, ve = H.kies([80, 90]), a = H.kies([1.0, 1.2, 1.5]); const t = kmh(ve - vb) / a, sa = (kmh(vb) + kmh(ve)) / 2 * t, sv = kmh(vb) * t, d = sa - sv;
        return { tekst: `Een auto rijdt met ${vb} km h⁻¹ achter een vrachtwagen die ook ${vb} km h⁻¹ rijdt. De auto gaat inhalen en versnelt eenparig met ${H.f(a, 2)} m s⁻² tot ${ve} km h⁻¹.<br>Bereken hoeveel meter de auto tijdens het versnellen méér aflegt dan de vrachtwagen.`, antw: d, dim: 'L', sig: 2, eenheid: 'm',
          valk: [[sa, 'Dat is de afstand van de auto zelf. Trek de afstand van de vrachtwagen eraf.']],
          uitleg: H.uitw([`<i>v</i><sub>begin</sub> = ${vb} km h⁻¹ = ${H.f(kmh(vb), 3)} m s⁻¹, <i>v</i><sub>eind</sub> = ${ve} km h⁻¹ = ${H.f(kmh(ve), 3)} m s⁻¹`, `<i>a</i> = ${H.f(a, 2)} m s⁻²`], 'verschil in afstand', [`Δ<i>t</i> = Δ<i>v</i>/<i>a</i> = ${H.f(kmh(ve - vb), 3)} / ${H.f(a, 2)} = ${H.f(t, 3)} s`, `Auto: <i>v</i><sub>gem</sub> = ${H.f((kmh(vb) + kmh(ve)) / 2, 3)} m s⁻¹, <i>s</i> = ${H.f(sa, 3)} m`, `Vrachtwagen: <i>s</i> = ${H.f(kmh(vb), 3)} × ${H.f(t, 3)} = ${H.f(sv, 3)} m`, `Verschil: ${H.f(d, 3)} m`]) }; } },
    { id: 'c-lift', titel: 'Liftrit: vertraging en remafstand', punten: 3, gen(H) {
        const v = H.kies([4.0, 5.0, 6.0]), t1 = H.kies([2.0, 2.5]), t2 = t1 + H.kies([5, 6]), t3 = t2 + H.kies([1.5, 2.0, 2.5]);
        const kn = [[0, 0], [t1, v], [t2, v], [t3, 0], [14, 0]]; const a = -v / (t3 - t2);
        const fig = V.diagram({ x: { max: 14, stap: 0.5, elke: 2, lab: 't (s)' }, y: { max: 7, stap: 0.5, elke: 2, lab: 'v (m s⁻¹)' }, lijnen: [kn] });
        return { tekst: 'Het diagram geeft de snelheid van een lift die omhoog gaat.<br>Bepaal de versnelling van de lift tijdens het afremmen. Let op het teken.', fig, antw: a, dim: 'a', sig: 2, eenheid: 'm s⁻²', marge: 0.03,
          valk: [[-a, 'De lift remt af: de versnelling is negatief.']],
          uitleg: H.uitw([`afremmen van <i>t</i> = ${H.f(t2, 2)} s tot ${H.f(t3, 2)} s`], '<i>a</i>', [`Δ<i>v</i> = 0 − ${H.f(v, 2)} = −${H.f(v, 2)} m s⁻¹, Δ<i>t</i> = ${H.f(t3 - t2, 2)} s`, `<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${H.f(a, 3)} m s⁻²`]) }; } }
  ]
};
})();
