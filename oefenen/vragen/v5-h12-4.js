/* Individueel oefenen – VWO 5 · H12 Medische beeldvorming · §12.4 Effecten van bestraling en besmetting
   Bron: Polaris natuurkunde vwo 5, blz. 206–213, opgaven 35–46 en toetsvoorbereiding 5.
   Dosis D = E/m (Gy), equivalente dosis H = w_R·D (Sv), effectieve totale lichaamsdosis, dosislimiet, bescherming.
   Theorie en de meeste sjablonen zijn gelijk aan havo 5 §10.5 en worden daaruit overgenomen; extra lastige vwo-sjablonen hieronder.
   Formules die het boek bij de opgave geeft, staan ook hier in de vraag (keuze Sjoerd 14 dec 2026). Gebruikt window.V5H12. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, D = window.H5H10, V = window.V5H12, EL = V.EL, neem = V.neem;
const svEh = x => x >= 0.1 ? 'Sv' : x >= 1e-4 ? 'mSv' : 'µSv';
const lg = Math.log10, fw = x => K.g(x);
const MEV = 1.602e-13;

window.OEFENSETS['v5h12-4'] = {
  titel: '§12.4 Effecten van bestraling en besmetting',
  boek: 'Polaris vwo 5, §12.4 (blz. 206–207)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Schade door ioniserende straling, achtergrondstraling, bestraling en besmetting, dosis, equivalente dosis, effectieve totale lichaamsdosis, dosislimiet en bescherming.',
    items: neem('h5h10-5', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't06', 't07', 't08', 't09', 't10', 't11', 't12', 't13', 't14', 't15', 't16', 't17', 't18',
      ['t19', { uitleg: 'De kwadratenwet (figuur 12.15).' }], 't20', ['t21', { uitleg: 'Figuur 12.14: gedragen door radiologisch medewerkers.' }]]).concat([
    { id: 't22', v: 'Waarom is ioniserende straling bij de behandeling van tumoren juist een voordeel?', o: ['De straling doodt het tumorweefsel', 'De straling maakt de tumor zichtbaar', 'De straling verkleint de dosis', 'De straling maakt de tumor radioactief'], a: 0, uitleg: 'Therapeutisch gebruik: het beschadigende effect is dan gewenst.' }
  ])},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'D = E/m, H = w<sub>R</sub>·D, effectieve dosis met w<sub>T</sub>, de kwadratenwet, de dosislimiet en een loodschort met een geheel aantal halveringsdiktes. BiNaS 27D-3 en 28F.',
    templates: neem('h5h10-5', 'basis', ['b-D', 'b-H', 'b-E', 'b-eff', 'b-kwadraat', ['b-limiet', { titel: 'Hoeveel opnames binnen de dosislimiet?' }]]).concat([
    { id: 'b-twee', titel: 'Effectieve totale lichaamsdosis van twee organen (opgave 43)', gen(H) {
        const o = H.kies([['slokdarm', 0.05, 'maag', 0.12], ['schildklier', 0.05, 'longen', 0.12], ['lever', 0.05, 'dikke darm', 0.12], ['blaas', 0.05, 'rode beenmerg', 0.12]]), d1 = H.n(0.10, 2.0, 2), d2 = H.n(0.50, 3.0, 2), E = (d1.v * o[1] + d2.v * o[3]) * 1e-3;
        return { tekst: `Iemand heeft voedsel gegeten met een β-straler. Daardoor krijgt de ${o[0]} een dosis van ${d1.t} mGy en de ${o[2]} een dosis van ${d2.t} mGy.<br>Bereken de effectieve totale lichaamsdosis. Zoek de weegfactoren op in BiNaS tabel 27D-3.`, antw: E, dim: 'Dsv', sig: 2, eenheid: 'mSv',
          valk: [[(d1.v + d2.v) * 1e-3, 'Vermenigvuldig elke dosis eerst met de weegfactor <i>w</i><sub>T</sub> van dat orgaan.']],
          uitleg: H.uitw([`${o[0]}: ${d1.t} mGy, <i>w</i><sub>T</sub> = ${fw(o[1])}; ${o[2]}: ${d2.t} mGy, <i>w</i><sub>T</sub> = ${fw(o[3])} (BiNaS 27D-3)`, '<i>w</i><sub>R</sub> = 1 (β-straling)'], 'effectieve totale lichaamsdosis', [`${d1.t} × ${fw(o[1])} + ${d2.t} × ${fw(o[3])} = ${H.f(E * 1e3, 3)} mSv`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Bestraling of besmetting, α buiten en in het lichaam, weegfactoren, bescherming, dosislimiet, dracht en halveringsdikte.',
    items: neem('h5h10-5', 'uitleg', ['u01', 'u02', 'u03', ['u04', { uitleg: 'Kwadratenwet: ¼ van de intensiteit bij 2 keer de afstand.' }], ['u05', { fb2: [null, 'Dat is voor wie beroepsmatig met straling werkt.', 'Dat kan wel.', 'Nee.'] }], ['u06', { uitleg: '§12.4: altijd aanwezig, maar niet schadelijk.' }], 'u07', 'u08', ['u09', { uitleg: 'Opgave 36b: bij γ spreek je van halveringsdikte.' }], 'u10']).concat([
    { id: 'u11', type: 'twee', v: 'De γ-straling van een bron krijgt een grotere energie.<br><b>Wordt de halveringsdikte van lood groter of kleiner?</b>', o1: ['Groter', 'Kleiner'], a1: 0,
      o2: ['Straling met meer energie dringt verder door voordat de intensiteit is gehalveerd', 'Straling met meer energie heeft meer botsingen en wordt dus sneller geabsorbeerd', 'De halveringsdikte hangt alleen van de stof af en niet van de energie', 'Lood wordt door de straling dunner'], a2: 0,
      fb1: [null, 'Meer energie: moeilijker tegen te houden.'], fb2: [null, 'Andersom.', 'Ook van de energie (BiNaS 28F).', 'Nee.'], uitleg: 'Opgave 36c en 44e: voor energierijkere straling is een dikker schort nodig.' },
    { id: 'u12', type: 'twee', v: 'Bij een berekening van de dosis door een α-straler in de longen is alleen de straling van die stof zelf meegenomen.<br><b>Is de werkelijke dosis groter of kleiner?</b>', o1: ['Groter', 'Kleiner'], a1: 0,
      o2: ['De dochterkernen zijn ook radioactief en zenden ook straling uit', 'Een deel van de α-straling verlaat het lichaam zonder energie af te geven', 'De halveringstijd wordt in het lichaam groter door de temperatuur', 'α-straling heeft een weegfactor kleiner dan 1'], a2: 0,
      fb1: [null, 'Wat gebeurt er met de kern na het verval?'], fb2: [null, 'α-straling komt de longen niet uit.', 'Nee.', 'Hij is 20.'], uitleg: 'Opgave 45c en toetsvoorbereiding 3c.' },
    { id: 'u13', type: 'twee', v: 'Een 5G-netwerk gebruikt frequenties tot ongeveer 26 GHz.<br><b>Is deze straling ioniserend?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De frequentie is veel kleiner dan die van uv-straling, de grens voor ioniseren', 'Alle EM-straling is ioniserend, ook als de frequentie kleiner is dan van licht', 'Een frequentie van meer dan 1 GHz is altijd groot genoeg om te ioniseren', 'Het hangt alleen af van het vermogen van de zender'], a2: 0,
      fb1: [null, 'Vergelijk met uv-straling (ongeveer 10¹⁶ Hz).'], fb2: [null, 'Nee: radiogolven en licht niet.', '26 GHz is laag vergeleken met uv.', 'Of straling ioniseert, hangt af van de energie per foton.'], uitleg: 'Opgave 40.' },
    { id: 'u14', type: 'twee', v: 'Bij een behandeling van een bottumor met osmium-193 komt zowel β- als γ-straling vrij.<br><b>Welke straling draagt het meest bij aan de behandeling?</b>', o1: ['β-straling', 'γ-straling'], a1: 0,
      o2: ['β-deeltjes hebben een kleine dracht en geven hun energie af in de tumor; γ-straling gaat er grotendeels uit', 'γ-fotonen hebben altijd de meeste energie en geven die helemaal af in het weefsel van de tumor', 'β-straling dringt het verst door', 'γ-straling heeft een grotere weegfactor dan β-straling en geeft daardoor in de tumor de meeste schade'], a2: 0,
      fb1: [null, 'Welke straling blijft in de tumor?'], fb2: [null, 'Hier hebben de β-deeltjes juist meer energie.', 'Andersom.', 'Beide hebben <i>w</i><sub>R</sub> = 1.'], uitleg: 'Opgave 42c.' },
    { id: 'u15', type: 'twee', v: 'Bij een neutronendetector moeten neutronen worden ingevangen in een laagje materiaal.<br><b>Moet het laagje dikker of dunner zijn dan de dracht van de neutronen?</b>', o1: ['Dikker', 'Dunner'], a1: 0,
      o2: ['De dracht is hoe diep de deeltjes binnendringen; is het laagje dunner, dan gaan ze erdoorheen', 'Een dun laagje vangt meer neutronen, omdat ze in een dik laagje al aan het oppervlak terugkaatsen', 'De dracht zegt alleen hoe ver neutronen in lucht komen en niets over invangen in een vaste stof', 'Neutronen hebben geen dracht'], a2: 0,
      fb1: [null, 'Dan gaan de neutronen er doorheen.'], fb2: [null, 'Nee.', 'Wel.', 'Nee.'], uitleg: 'Toets A vraag 8.' },
    { id: 'u16', v: 'Waarom rekenen ziekenhuizen bij een bestraling van een tumor in Gy en niet in Sv?', o: ['Ze willen weten hoeveel joule per kg tumor nodig is', 'Gy is een nauwkeurigere eenheid dan Sv, met meer decimalen', 'Sv geldt alleen voor röntgenstraling van buiten', 'In Gy zijn de getallen kleiner'], a: 0, uitleg: 'Opgave 42d.' }
  ])},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Effectieve dosis in stappen, van activiteit naar dosis, dosislimiet, loodschort ook met log, bestralingstijd van een tumor, fotonen per seconde, werkuren binnen de dosislimiet.',
    templates: neem('h5h10-5', 'gevorderd', [['g-vb5', { titel: 'Effectieve totale lichaamsdosis in stappen' }], ['g-bron', { titel: 'Van activiteit naar equivalente dosis (opgave 39e en 44f)' }], ['g-PtD', { titel: 'Dosis uit stralingsvermogen en tijd (opgave 38)' }], ['g-jaar', { titel: 'Wordt de dosislimiet overschreden?' }], ['g-massa', { titel: 'Massa van een orgaan uit de dosis (opgave 45)' }], ['g-schort', { titel: 'Hoe dik moet het loodschort zijn? (geheel aantal)' }]]).concat([
    { id: 'g-schortlog', titel: 'Loodschort bij een niet-geheel aantal halveringsdiktes (opgave 37 en 44)', steun: ['b-kwadraat'], gen(H) {
        const k = H.kies([['lood', 0, 0.05], ['lood', 1, 0.1], ['aluminium', 1, 0.1], ['beton', 2, 1.0]]), dh = D.DH[k[0]][k[1]], p = H.kies([75, 80, 85, 90, 95, 99]), door = (100 - p) / 100, n = lg(door) / lg(0.5), d = n * dh;
        if (Math.abs(n - Math.round(n)) < 0.08) return this.gen(H);
        return { tekst: `Een scherm van ${k[0]} moet ${p}% van de straling (fotonenergie ${fw(k[2])} MeV) tegenhouden.<br>Bereken hoe dik het scherm minstens moet zijn. Zoek de halveringsdikte op in BiNaS tabel 28F.`, antw: d * 0.01, dim: 'L', sig: 2, eenheid: d < 0.1 ? 'mm' : 'cm',
          valk: [[lg(p / 100) / lg(0.5) * dh * 0.01, `${p}% moet worden <b>tegengehouden</b>, dus ${100 - p}% mag erdoor.`]],
          uitleg: H.uitw([`doorgelaten: ${100 - p}%`, `<i>d</i>½ = ${fw(dh)} cm (${k[0]}, ${fw(k[2])} MeV, BiNaS 28F)`], '<i>d</i>', [`(½)ⁿ = ${H.f(door, 2)} → <i>n</i> = log ${H.f(door, 2)} / log 0,5 = ${H.f(n, 3)}`, `<i>d</i> = <i>n</i>·<i>d</i>½ = ${H.f(n, 3)} × ${fw(dh)} = ${H.f(d, 3)} cm`]) }; } },
    { id: 'g-tumor', titel: 'Hoelang moet een tumor bestraald worden? (opgave 41)', steun: ['b-E'], gen(H) {
        const r = H.n(0.50, 1.5, 2), Hd = H.n(2.0, 6.0, 2), Nf = H.n(2.0, 9.0, 2), Ef = H.kies([1.2, 1.3, 2.5]);
        const Vt = 4 / 3 * Math.PI * (r.v * 0.01) ** 3, m = 998 * Vt, E = Hd.v * m, P = Nf.v * 1e7 * Ef * MEV, t = E / P;
        return { tekst: `Een bolvormige tumor met een straal van ${r.t} cm heeft dezelfde dichtheid als water (998 kg m⁻³). Om de tumor te vernietigen is een equivalente dosis van ${Hd.t} Sv nodig. Per seconde absorbeert de tumor ${Nf.t}·10⁷ γ-fotonen van elk ${fw(Ef)} MeV. Voor het volume van een bol geldt <i>V</i> = ⁴⁄₃π<i>r</i>³.<br>Bereken hoelang de tumor minimaal bestraald moet worden.`, antw: t, dim: 't', sig: 2, eenheid: t > 300 ? 'min' : 's',
          valk: [[t * 1e6, 'Reken de straal om naar m.'], [Hd.v * Vt / P, 'Bereken eerst de massa: <i>m</i> = ρ<i>V</i>.']],
          uitleg: H.uitw([`<i>r</i> = ${r.t} cm = ${H.f(r.v * 0.01, 2)} m; ρ = 998 kg m⁻³; <i>H</i> = ${Hd.t} Sv, <i>w</i><sub>R</sub> = 1`, `${Nf.t}·10⁷ fotonen per s van ${fw(Ef)} MeV = ${H.f(Ef * MEV, 3)} J`], '<i>t</i>', [`<i>V</i> = ⁴⁄₃π<i>r</i>³ = ${H.f(Vt, 3)} m³ → <i>m</i> = ρ<i>V</i> = ${H.f(m, 3)} kg`, `<i>D</i> = <i>H</i>/<i>w</i><sub>R</sub> = ${Hd.t} Gy → <i>E</i> = <i>D</i>·<i>m</i> = ${H.f(E, 3)} J`, `per seconde: ${Nf.t}·10⁷ × ${H.f(Ef * MEV, 3)} = ${H.f(P, 3)} J`, `<i>t</i> = ${H.f(E, 3)} / ${H.f(P, 3)} = ${H.f(t, 3)} s`]) }; } },
    { id: 'g-fotonen', titel: 'Hoeveel fotonen per seconde? (toets: neutronendetector)', steun: ['b-E'], gen(H) {
        const a = H.kies([1.0, 2.0, 3.0]), b = H.kies([1.0, 2.0]), rho = H.n(2.5, 7.5, 3), Dv = H.kies([50, 100, 200, 500]), Eg = H.n(0.50, 8.0, 3), uur = H.kies([10, 24, 50, 100]);
        const m = a * a * b * rho.v * 1e-3, E = Dv * m, N = E / (Eg.v * MEV), n = N / (uur * 3600);
        return { tekst: `Een kristal van ${fw(a)} × ${fw(a)} × ${fw(b)} cm met een dichtheid van ${rho.t} g cm⁻³ wordt ${uur} uur lang bestraald met γ-fotonen van ${Eg.t} MeV. Het kristal ontvangt in totaal een dosis van ${Dv} Gy; neem aan dat alle fotonen worden geabsorbeerd.<br>Bereken hoeveel fotonen er per seconde op het kristal vallen.`, antw: n, dim: '-', sig: 2, marge: 0.02,
          valk: [[n * 1e3, 'Reken de massa om naar kg.'], [N, 'Dat is het totale aantal fotonen; deel nog door de tijd in seconden.']],
          uitleg: H.uitw([`<i>V</i> = ${fw(a * a * b)} cm³, ρ = ${rho.t} g cm⁻³`, `<i>D</i> = ${Dv} Gy; <i>E</i><sub>f</sub> = ${Eg.t} MeV = ${H.f(Eg.v * MEV, 3)} J; <i>t</i> = ${uur} h = ${uur * 3600} s`], 'fotonen per seconde', [`<i>m</i> = ρ<i>V</i> = ${H.f(m * 1e3, 3)} g = ${H.f(m, 3)} kg`, `<i>E</i> = <i>D</i>·<i>m</i> = ${Dv} × ${H.f(m, 3)} = ${H.f(E, 3)} J`, `<i>N</i> = ${H.f(E, 3)} / ${H.f(Eg.v * MEV, 3)} = ${H.f(N, 3)} fotonen`, `per seconde: ${H.f(N, 3)} / ${uur * 3600} = ${H.f(n, 3)}`]) }; } },
    { id: 'g-uren', titel: 'Hoeveel uur per jaar mag een onderzoeker werken? (opgave 46)', steun: ['b-kwadraat', 'b-E'], gen(H) {
        const P = H.n(2.0, 9.0, 2), A = 0.60, r = H.n(1.0, 3.0, 2), pa = 50, m = H.n(60, 90, 2), lim = 20e-3;
        const frac = A / (4 * Math.PI * r.v ** 2), Pin = P.v * 1e-5 * frac * pa / 100, E = lim * m.v, t = E / Pin / 3600;
        return { tekst: `Een bron zendt naar alle kanten γ-straling uit met een totaal vermogen van ${P.t}·10⁻⁵ W. Een onderzoeker (${m.t} kg) staat op ${r.t} m afstand; zijn lichaam vangt de straling op met een oppervlakte van 0,60 m² en absorbeert ${pa}% daarvan. Voor de oppervlakte van een bol geldt <i>A</i> = 4π<i>r</i>². De dosislimiet is 20 mSv per jaar.<br>Bereken hoeveel uur per jaar de onderzoeker hier mag werken.`, antw: t * 3600, dim: 't', sig: 2, eenheid: 'h',
          valk: [[t * 3600 * pa / 100, `Het lichaam absorbeert maar ${pa}% van de straling die het bereikt.`], [t * 3600 * 4 * Math.PI, 'Gebruik de oppervlakte van de hele bol, 4π<i>r</i>².']],
          uitleg: H.uitw([`<i>P</i> = ${P.t}·10⁻⁵ W; <i>r</i> = ${r.t} m; 0,60 m²; ${pa}% geabsorbeerd`, `<i>m</i> = ${m.t} kg; <i>H</i> = 20 mSv, <i>w</i><sub>R</sub> = 1`], '<i>t</i> in uur', [`deel dat de onderzoeker bereikt: 0,60 / (4π × ${r.t}²) = ${H.f(frac, 3)}`, `geabsorbeerd vermogen: ${P.t}·10⁻⁵ × ${H.f(frac, 3)} × 0,${pa} = ${H.f(Pin, 3)} W`, `<i>E</i> = <i>D</i>·<i>m</i> = 0,020 × ${m.t} = ${H.f(E, 3)} J`, `<i>t</i> = <i>E</i>/<i>P</i> = ${H.f(E / Pin, 3)} s = ${H.f(t, 3)} h`]) }; } }
  ])}
  ]
};
})();
