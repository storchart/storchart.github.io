/* Individueel oefenen – HAVO 4 · H5 Radioactiviteit · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus 4 gecombineerde
   opgaven over het hele hoofdstuk (hieronder). Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf.
   Gebruikt window.H4H5 uit h4-h5-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, TS = K.TS;
window.OEFENSETS['h4h5-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 5 – Radioactiviteit',
  boek: 'Polaris havo 4, hoofdstuk 5',
  intro: 'Je krijgt <b>14 vragen</b>: van elke paragraaf een leg-uitvraag en een lastige rekenvraag, en daarna 4 gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en Binas bij de hand.',
  delen: [
    { par: 'h4h5-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h5-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h5-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h5-4', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'h4h5-5', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-dochter', titel: 'Samenstelling van de kern die ontstaat', gen(H) {
        const i = K.iso(H.kies(Object.keys(K.ISO).filter(k => K.ISO[k].s))), d = K.dochter(i), Nd = d.A - d.Z, wat = H.kies(['n', 'p']);
        const goed = wat === 'n' ? Nd : d.Z, kand = wat === 'n' ? [i.A - i.Z, d.A, i.s === 'α' ? Nd + 4 : Nd + 2, d.Z] : [i.Z, Nd, i.s === 'α' ? i.Z + 2 : i.Z - 1];
        return { mc: true, v: `${i.naam} (atoomnummer ${i.Z}) is een ${i.s}-straler.<br><b>Hoeveel ${wat === 'n' ? 'neutronen' : 'protonen'} heeft de kern die bij het verval ontstaat?</b>`, o: K.getalOpties(goed, kand),
          uitleg: `${K.vgl(i)}<br>Nieuwe kern: <i>Z</i> = ${d.Z}, <i>A</i> = ${d.A}, dus ${d.Z} protonen en <i>N</i> = ${d.A} − ${d.Z} = ${Nd} neutronen.` }; } },
    { id: 'c-helium', titel: 'Helium uit polonium-210', gen(H) {
        const mg = H.n(1.0, 9.0, 2), n = H.int(1, 3), m = 209.983, N0 = mg.v * 1e-6 / (m * K.U), dN = N0 * (1 - 1 / 2 ** n);
        return { tekst: `Een preparaat bevat ${mg.t} mg Po-210 (atoommassa 209,983 u). Po-210 is een α-straler met een halveringstijd van 138 dagen. Elk α-deeltje wordt uiteindelijk een heliumatoom.<br>Bereken hoeveel heliumatomen er na ${138 * n} dagen zijn ontstaan.`, antw: dN, dim: '-', sig: 2,
          valk: [[N0 / 2 ** n, 'Dat is het aantal Po-210-kernen dat nog over is, niet het aantal dat vervallen is.'], [N0, 'Niet alle kernen zijn vervallen.']],
          uitleg: H.uitw([`<i>m</i> = ${mg.t} mg = ${H.f(mg.v * 1e-6, 2)} kg, atoommassa 209,983 u`, `<i>t</i> = ${138 * n} dagen, <i>t</i>½ = 138 dagen`], 'aantal heliumatomen', [`<i>N</i>₀ = ${H.f(mg.v * 1e-6, 2)} / (209,983 × 1,66·10⁻²⁷) = ${H.f(N0, 3)}`, `<i>n</i> = ${n} → over: <i>N</i> = <i>N</i>₀ × (½)${K.sup(n)} = ${H.f(N0 / 2 ** n, 3)}`, `vervallen = ${H.f(N0, 3)} − ${H.f(N0 / 2 ** n, 3)} = ${H.f(dN, 3)}; elk verval levert één α-deeltje = één heliumatoom`]) }; } },
    { id: 'c-afval', titel: 'Vervallen kernen in een oude bron', gen(H) {
        const A0 = H.int(2, 9) * 10, n = H.int(1, 4), th = 5.3, dt = H.kies([1, 2, 5, 10]), A = A0 * 1e6 / 2 ** n, dN = A * dt * 60;
        return { tekst: `Een kobalt-60-bron (halveringstijd 5,3 jaar) had bij aankoop een activiteit van ${A0} MBq. De bron wordt na ${K.g(n * th)} jaar gebruikt.<br>Bereken hoeveel kernen er dan in ${dt} minu${dt === 1 ? 'ut' : 'ten'} vervallen.`, antw: dN, dim: '-', sig: 2,
          valk: [[A0 * 1e6 * dt * 60, 'Je bent vergeten dat de activiteit na verloop van tijd lager is.'], [A * dt, 'Reken de tijd om naar seconden.']],
          uitleg: H.uitw([`<i>A</i>₀ = ${A0} MBq, <i>t</i>½ = 5,3 jaar, <i>t</i> = ${K.g(n * th)} jaar`, `Δ<i>t</i> = ${dt} min = ${dt * 60} s`], 'Δ<i>N</i>', [`<i>n</i> = ${n} → <i>A</i> = ${A0} × (½)${K.sup(n)} = ${H.f(A / 1e6, 3)} MBq`, `Δ<i>N</i> = <i>A</i>·Δ<i>t</i> = ${H.f(A, 3)} × ${dt * 60} = ${H.f(dN, 3)}`]) }; } },
    { id: 'c-kobalt', titel: 'Fruit doorstralen met een oude bron', gen(H) {
        const dh = 12, nd = H.int(1, 3), nt = H.int(1, 3), p = 100 / 2 ** (nd + nt);
        return { tekst: `Fruit wordt doorstraald met de γ-straling van een kobalt-60-bron (halveringstijd 5,3 jaar). De halveringsdikte van fruit voor deze straling is 12 cm.<br>Bereken hoeveel procent van de intensiteit die een nieuwe bron aan de bovenkant van het fruit geeft, er na ${K.g(nt * 5.3)} jaar onderin een laag fruit van ${nd * dh} cm dik aankomt.`, antw: p, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[100 / 2 ** nd, 'Je bent het verval van de bron vergeten.'], [100 / 2 ** nt, 'Je bent de verzwakking door het fruit vergeten.']],
          uitleg: H.uitw([`<i>t</i> = ${K.g(nt * 5.3)} jaar, <i>t</i>½ = 5,3 jaar`, `<i>d</i> = ${nd * dh} cm, <i>d</i>½ = 12 cm`], 'percentage onderin', [`Bron: ${nt} halveringstijd${nt > 1 ? 'en' : ''} → (½)${K.sup(nt)} = ${K.g(100 / 2 ** nt)}%`, `Fruit: ${nd} halveringsdikte${nd > 1 ? 's' : ''} → nog eens × (½)${K.sup(nd)}`, `${K.g(100 / 2 ** nt)} × (½)${K.sup(nd)} = ${K.g(p)}%`]) }; } },
    { id: 'c-naald', titel: 'Straling door een loden naaldbeschermer', gen(H) {
        const A0 = H.int(2, 9) * 100, nt = H.int(1, 3), dh = H.kies([0.25, 0.30, 0.40]), nd = H.int(2, 4), f = A0 * 1e6 / 2 ** (nt + nd);
        return { tekst: `Een injectie met technetium-99m (γ-straler, halveringstijd 6,0 uur) heeft bij het klaarmaken een activiteit van ${A0} MBq. Bij elk verval ontstaat één γ-foton. De injectie wordt ${nt * 6} uur later toegediend; de naald zit dan in een loden beschermer van ${K.g(nd * dh)} mm. De halveringsdikte van lood voor deze straling is ${H.f(dh, 2)} mm.<br>Bereken hoeveel γ-fotonen per seconde er op het moment van toedienen door de beschermer heen komen.`, antw: f, dim: '-', sig: 2,
          valk: [[A0 * 1e6 / 2 ** nd, 'Je bent het verval van de technetium vergeten.'], [A0 * 1e6 / 2 ** nt, 'Je bent de afscherming door het lood vergeten.']],
          uitleg: H.uitw([`<i>A</i>₀ = ${A0} MBq, <i>t</i> = ${nt * 6} h, <i>t</i>½ = 6,0 h`, `<i>d</i> = ${K.g(nd * dh)} mm, <i>d</i>½ = ${H.f(dh, 2)} mm`], 'aantal fotonen per seconde', [`Activiteit bij toedienen: ${A0} × (½)${K.sup(nt)} = ${H.f(A0 / 2 ** nt, 3)} MBq = ${H.f(A0 * 1e6 / 2 ** nt, 3)} fotonen per seconde`, `Lood: <i>n</i> = ${K.g(nd * dh)} / ${H.f(dh, 2)} = ${nd} → × (½)${K.sup(nd)}`, `${H.f(A0 * 1e6 / 2 ** nt, 3)} × (½)${K.sup(nd)} = ${H.f(f, 3)} fotonen per seconde`]) }; } }
  ]
};
})();
