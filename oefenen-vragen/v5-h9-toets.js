/* Individueel oefenen – VWO 5 · H9 Elektrische velden · Toets heel hoofdstuk
   Per paragraaf 1 leg-uitvraag + 1 lastige rekenvraag (uit de paragraafbestanden), plus gecombineerde
   opgaven over het hele hoofdstuk (hieronder). Geen feedback tijdens de toets; aan het eind een overzicht per paragraaf. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const E0 = 1.602e-19, FC = 8.99e9, ME = 9.109e-31, MP = 1.673e-27, MA = 6.645e-27;
window.OEFENSETS['v5h9-toets'] = {
  type: 'toets',
  titel: 'Toets hoofdstuk 9 – Elektrische velden',
  boek: 'Polaris vwo 5, hoofdstuk 9',
  intro: 'Je krijgt <b>12 vragen</b>: van elke paragraaf een leg-uitvraag en een lastige rekenvraag, en daarna 4 gecombineerde opgaven over het hele hoofdstuk. Je ziet pas aan het eind wat goed en fout was, met per paragraaf je score en alle uitwerkingen. Houd je boek dicht en je rekenmachine en Binas bij de hand.',
  delen: [
    { par: 'v5h9-1', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h9-2', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h9-3', uit: { uitleg: 1, gevorderd: 1 } },
    { par: 'v5h9-4', uit: { uitleg: 1, gevorderd: 1 } }
  ],
  nCombi: 4,
  combiNaam: 'Gecombineerde opgaven',
  combi: [
    { id: 'c-millikan', titel: 'Proef van Millikan', gen(H) {
        const v = H.n(0.20, 0.80, 2), d = H.n(4.0, 6.0, 2), n = H.int(2, 8); const eta = 18e-6, rho = 920;
        const r = Math.sqrt(4.5 * eta * v.v * 1e-3 / (rho * 9.81)), m = rho * 4 / 3 * Math.PI * r ** 3, Ur = m * 9.81 * d.v * 1e-3 / (n * E0); const U = H.n(Ur, Ur, 3);
        const q = m * 9.81 * d.v * 1e-3 / U.v, nn = q / E0;
        return { tekst: `Bij de proef van Millikan zakt een oliedruppeltje (ρ = 920 kg m⁻³) zonder elektrisch veld met een constante snelheid van ${v.t} mm s⁻¹. Voor de straal geldt dan <i>r</i> = √(4,5η<i>v</i>/(ρ<i>g</i>)) met η = 18·10⁻⁶ Pa s. Daarna wordt de spanning over de platen (afstand ${d.t} mm) ingesteld op ${U.t} V; de druppel blijft dan zweven.<br>Bereken hoeveel elektronen de druppel heeft verloren.`, antw: nn, dim: '-', sig: 1,
          uitleg: H.uitw([`<i>v</i> = ${H.f(v.v * 1e-3, 2)} m s⁻¹, η = 18·10⁻⁶ Pa s, ρ = 920 kg m⁻³`, `<i>d</i> = ${H.f(d.v * 1e-3, 2)} m, <i>U</i> = ${U.t} V`], 'aantal elektronen', [`<i>r</i> = √(4,5 × 18·10⁻⁶ × ${H.f(v.v * 1e-3, 2)} / (920 × 9,81)) = ${H.f(r, 3)} m`, `<i>m</i> = ρ·⁴⁄₃π<i>r</i>³ = ${H.f(m, 3)} kg`, `Zweven: <i>q</i>·<i>U</i>/<i>d</i> = <i>mg</i> → <i>q</i> = <i>mgd</i>/<i>U</i> = ${H.f(q, 3)} C`, `<i>n</i> = <i>q</i>/<i>e</i> = ${H.f(nn, 3)} ≈ ${Math.round(nn)}`]) }; } },
    { id: 'c-kanon-afbuig', titel: 'Elektronenkanon en afbuiging', gen(H) {
        const Ua = H.n(0.50, 2.5, 2), L = H.n(4.0, 6.0, 2), d = H.n(1.5, 2.5, 2), U = H.n(20, 80, 2);
        const v0 = Math.sqrt(2 * E0 * Ua.v * 1e3 / ME), t = L.v / 100 / v0, a = E0 * U.v / (d.v / 100) / ME, vy = a * t, hoek = Math.atan(vy / v0) * 180 / Math.PI, sig = 2;
        if (0.5 * a * t * t > d.v / 200) return this.gen(H);
        return { tekst: `In een kathodestraalbuis worden elektronen vanuit stilstand versneld door een spanning van ${Ua.t} kV. Daarna gaan ze horizontaal midden tussen twee condensatorplaten door: lengte ${L.t} cm, plaatafstand ${d.t} cm, spanning ${U.t} V (<i>m</i><sub>e</sub> = 9,109·10⁻³¹ kg).<br>Bereken de hoek waaronder de elektronen de condensator verlaten.`, antw: hoek, dim: 'hoek', sig, eenheid: '°',
          uitleg: H.uitw([`<i>U</i><sub>a</sub> = ${H.f(Ua.v * 1e3, 2)} V`, `<i>L</i> = ${H.f(L.v / 100, 2)} m, <i>d</i> = ${H.f(d.v / 100, 2)} m, <i>U</i> = ${U.t} V`], 'α', [`½<i>mv</i>² = <i>eU</i><sub>a</sub> → <i>v</i><sub>x</sub> = ${H.f(v0, 3)} m s⁻¹`, `<i>t</i> = <i>L</i>/<i>v</i><sub>x</sub> = ${H.f(t, 3)} s`, `<i>a</i> = <i>eU</i>/(<i>md</i>) = ${H.f(a, 3)} m s⁻²`, `<i>v</i><sub>y</sub> = <i>at</i> = ${H.f(vy, 3)} m s⁻¹ → tan α = <i>v</i><sub>y</sub>/<i>v</i><sub>x</sub> → α = ${H.f(hoek, 3)}°`]) }; } },
    { id: 'c-rutherford', titel: 'Alfadeeltje naar een goudkern', gen(H) {
        const rmin = H.n(2.0, 6.0, 2); const Q = 79 * E0, q = 2 * E0, E = FC * q * Q / (rmin.v * 1e-14), sig = 2;
        return { tekst: `Bij de proef van Rutherford gaat een alfadeeltje (lading +2<i>e</i>) recht op een goudkern (lading +79<i>e</i>) af. Het komt van zeer ver weg en nadert het middelpunt van de kern tot op ${rmin.t}·10⁻¹⁴ m; daar staat het even stil. Voor de elektrische energie van twee ladingen geldt E<sub>el</sub> = <i>fqQ</i>/<i>r</i> (<i>f</i> = 8,99·10⁹ N m² C⁻²). Verwaarloos de beweging van de goudkern.<br>Bereken de kinetische energie die het alfadeeltje had toen het nog ver weg was.`, antw: E, dim: 'E', sig, eenheid: 'MeV',
          uitleg: H.uitw([`<i>q</i> = 2<i>e</i> = ${H.f(q, 4)} C, <i>Q</i> = 79<i>e</i> = ${H.f(Q, 4)} C`, `<i>r</i><sub>min</sub> = ${H.f(rmin.v * 1e-14, 2)} m`], 'E<sub>k</sub>', ['Ver weg: E<sub>el</sub> ≈ 0. In het keerpunt: E<sub>k</sub> = 0.', `E<sub>k,begin</sub> = E<sub>el,keerpunt</sub> = <i>fqQ</i>/<i>r</i> = ${H.f(E, 3)} J`, `= ${H.f(E / E0 / 1e6, 3)} MeV`]) }; } },
    { id: 'c-slinger', titel: 'Bolletje tegen een condensatorplaat', gen(H) {
        const U = H.n(100, 300, 2), d = H.n(5.0, 10, 2), q = H.n(0.10, 0.40, 2), a = H.kies([10, 12, 15, 18]);
        const E = U.v / (d.v / 100), F = q.v * 1e-6 * E, m = F / (9.81 * Math.tan(a * Math.PI / 180)), sig = 2;
        return { tekst: `Een condensator met plaatafstand ${d.t} cm is aangesloten op ${U.t} V. Een aluminium bolletje aan een kunststof draadje raakt de positieve plaat en neemt daarbij ${q.t} µC lading op. Het wordt afgestoten en hangt dan stil, waarbij het draadje een hoek van ${a}° met de verticaal maakt.<br>Bereken de massa van het bolletje.`, antw: m, dim: 'm', sig, eenheid: 'g',
          uitleg: H.uitw([`<i>U</i> = ${U.t} V, <i>d</i> = ${H.f(d.v / 100, 2)} m`, `<i>q</i> = ${H.f(q.v * 1e-6, 2)} C, α = ${a}°`], '<i>m</i>', [`<i>E</i> = <i>U</i>/<i>d</i> = ${H.f(E, 3)} V m⁻¹`, `<i>F</i><sub>el</sub> = <i>qE</i> = ${H.f(F, 3)} N`, `tan α = <i>F</i><sub>el</sub>/(<i>mg</i>) → <i>m</i> = ${H.f(F, 3)} / (9,81 × tan ${a}°) = ${H.f(m, 3)} kg`]) }; } },
    { id: 'c-linac-tumor', titel: 'Protonen voor tumorbestraling', gen(H) {
        const U = H.n(50, 150, 2), Eein = H.n(50, 150, 2); const N = Math.ceil(Eein.v * 1e3 / U.v); const Ek = N * U.v * 1e3 * E0, v = Math.sqrt(2 * Ek / MP), sig = 2;
        return { tekst: `Voor protonentherapie worden protonen (<i>m</i><sub>p</sub> = 1,673·10⁻²⁷ kg) in een lineaire versneller versneld met een spanning van ${U.t} kV tussen de buisjes. Er is minstens ${Eein.t} MeV nodig. De beginsnelheid is te verwaarlozen. Het proton wordt dus ${N} keer versneld.<br>Bereken de snelheid waarmee de protonen de versneller verlaten. (Je mag niet-relativistisch rekenen.)`, antw: v, dim: 'v', sig, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`<i>U</i> = ${U.t} kV, ${N} versnellingen`], '<i>v</i>', [`Controle: ${Eein.t} MeV / ${U.t} keV = ${H.f(Eein.v * 1e3 / U.v, 3)} → afgerond naar boven: ${N} versnellingen`, `E<sub>k</sub> = ${N} × ${U.t} keV = ${H.f(N * U.v / 1e3, 3)} MeV = ${H.f(Ek, 3)} J`, `<i>v</i> = √(2E<sub>k</sub>/<i>m</i>) = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'c-ballon-veld', titel: 'Veldsterkte bij twee ladingen', gen(H) {
        const q1 = H.n(5.0, 20, 2), q2 = H.n(5.0, 20, 2), r1 = H.kies([3, 4, 5]), r2 = H.kies([3, 4, 5]), qt = H.n(1.0, 5.0, 2);
        const E1 = FC * q1.v * 1e-9 / (r1 / 100) ** 2, E2 = FC * q2.v * 1e-9 / (r2 / 100) ** 2, E = Math.hypot(E1, E2), F = E * qt.v * 1e-9, sig = 2;
        return { tekst: `Op ${r1},0 cm links van punt P ligt een lading van +${q1.t} nC; op ${r2},0 cm recht onder P ligt een lading van +${q2.t} nC (<i>E</i> = <i>fQ</i>/<i>r</i>², <i>f</i> = 8,99·10⁹ N m² C⁻²). In P wordt een kleine lading van −${qt.t} nC gelegd.<br>Bereken de grootte van de elektrische kracht op deze lading.`, antw: F, dim: 'F', sig, eenheid: 'mN',
          uitleg: H.uitw([`<i>r</i><sub>1</sub> = ${H.f(r1 / 100, 2)} m, <i>r</i><sub>2</sub> = ${H.f(r2 / 100, 2)} m`], '<i>F</i>', [`<i>E</i><sub>1</sub> = ${H.f(E1, 3)} N C⁻¹ (naar rechts), <i>E</i><sub>2</sub> = ${H.f(E2, 3)} N C⁻¹ (omhoog)`, `<i>E</i> = √(<i>E</i><sub>1</sub>² + <i>E</i><sub>2</sub>²) = ${H.f(E, 3)} N C⁻¹`, `<i>F</i> = |<i>q</i>|·<i>E</i> = ${H.f(F, 3)} N (tegen het veld in, want <i>q</i> is negatief)`]) }; } }
  ]
};
})();
