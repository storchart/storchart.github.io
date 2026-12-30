/* Individueel oefenen – VWO 5 · H11 Atoomfysica · §11.3 Emissie- en absorptiespectra
   Bron: Polaris natuurkunde vwo 5, hoofdstuk 11 (blz. 172–177), opgaven 25–35.
   Gebruikt window.V5H11 (uit v5-h11-1.js). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const D = window.V5H11, C = D.C, HP = D.HP, EL = D.EL, T7A = D.T7A;
const ZOEK = `Zoek <i>h</i>, <i>c</i> en <i>e</i> op in ${T7A}.`;
const GROOT = s => s.charAt(0).toUpperCase() + s.slice(1);
/* bekende lijnen (nm) voor tekeningen: natrium, waterstof (Balmer), kwik (BiNaS 20) */
const NA_L = [589.0, 589.6], H_L = [410, 434, 486, 656], HG_L = [405, 436, 546, 577, 579];

window.OEFENSETS['v5h11-3'] = {
  titel: '§11.3 Emissie- en absorptiespectra',
  boek: 'Polaris vwo 5, §11.3 (blz. 172–173)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Lijnenspectrum, grondtoestand en aangeslagen toestand, absorptie en emissie, fotonen en E = hf, absorptiespectrum en fraunhoferlijnen.',
    items: [
    { id: 't01', v: 'Wat is een lijnenspectrum?', o: ['Een spectrum dat uit afzonderlijke lijnen bestaat', 'Een spectrum dat doorloopt van rood tot violet', 'Een planckkromme met een scherpe top', 'Een spectrum zonder kleuren'], a: 0, fb: [null, 'Dat is een continu spectrum.', 'Een planckkromme hoort bij een continu spectrum.', 'De lijnen hebben juist elk hun eigen kleur.'], uitleg: 'Een lijnenspectrum bestaat uit losse spectraallijnen; het komt van lichtgevende gassen uit losse atomen of ionen.' },
    { id: 't02', v: 'Waar komt een lijnenspectrum vandaan?', o: ['Van lichtgevende gassen die uit losse atomen of ionen bestaan', 'Van een gloeiende vaste stof, zoals de draad in een gloeilamp', 'Van een gas onder zeer hoge druk, zoals het binnenste van een ster', 'Van vloeibaar ijzer'], a: 0, fb: [null, 'Die geeft een continu spectrum.', 'Dat geeft een continu spectrum.', 'Dat geeft een continu spectrum.'], uitleg: 'Losse atomen in een gas (lage druk) geven een lijnenspectrum.' },
    { id: 't03', v: 'Waarom kun je aan een lijnenspectrum de atoomsoort herkennen?', o: ['Elke atoomsoort heeft een karakteristiek lijnenspectrum', 'Elke atoomsoort gaat bij een andere temperatuur licht geven', 'Hoe zwaarder het atoom, hoe meer lijnen er te zien zijn', 'Elk atoom zendt één kleur uit'], a: 0, uitleg: 'De energietoestanden zijn voor ieder soort atoom uniek, dus ook de spectraallijnen.' },
    { id: 't04', v: 'Hoe heet de laagste energietoestand van een atoom?', o: ['De grondtoestand', 'De aangeslagen toestand', 'De geïoniseerde toestand', 'De nultoestand'], a: 0, uitleg: 'De laagste energietoestand is de grondtoestand.' },
    { id: 't05', v: 'Wat is een aangeslagen toestand?', o: ['Een hogere energietoestand van het atoom', 'De laagste energietoestand van het atoom', 'Een atoom dat een elektron kwijt is', 'Een atoom dat een foton heeft uitgezonden'], a: 0, fb: [null, 'Dat is de grondtoestand.', 'Dat is een ion.', 'Na uitzenden valt het atoom juist terug naar een lagere toestand.'], uitleg: 'Een hogere energietoestand heet een aangeslagen toestand. Een atoom blijft daar nooit lang in.' },
    { id: 't06', v: 'Hoe heet het opnemen van energie door een atoom?', o: ['Absorptie', 'Emissie', 'Ionisatie', 'Reflectie'], a: 0, uitleg: 'Opnemen = absorptie; uitzenden = emissie.' },
    { id: 't07', v: 'Hoe heet het uitzenden van straling door een atoom?', o: ['Emissie', 'Absorptie', 'Excitatie', 'Transmissie'], a: 0, uitleg: 'Emissie. Het lijnenspectrum dat zo ontstaat, heet een emissiespectrum.' },
    { id: 't08', v: 'Hoe worden in een gasontladingslamp de atomen in een aangeslagen toestand gebracht?', o: ['Versnelde elektronen botsen tegen de gasatomen', 'Het glas van de lamp verwarmt de gasatomen', 'De atomen absorberen geluid', 'De gasatomen worden sterk samengeperst'], a: 0, uitleg: 'Door de hoge spanning worden elektronen versneld; die botsen tegen de gasatomen.' },
    { id: 't09', v: 'Wat gebeurt er als een atoom uit een aangeslagen toestand terugvalt?', o: ['Het zendt energie uit als straling met een bepaalde golflengte', 'Het neemt energie op uit straling met een bepaalde golflengte', 'Het staat een elektron af en blijft achter als positief ion', 'Er gebeurt niets'], a: 0, uitleg: 'Bij elke stap terug wordt een foton uitgezonden met een bepaalde golflengte: een lijn in het lijnenspectrum.' },
    { id: 't10', v: 'Wat is een foton?', o: ['Een energiepakketje van straling', 'Een deeltje in de atoomkern', 'Een negatief geladen deeltje', 'Een lichtgevend atoom'], a: 0, uitleg: 'Atomen kunnen stralingsenergie alleen in pakketjes opnemen of uitzenden: fotonen.' },
    { id: 't11', v: 'Welke formule geeft de energie van een foton?', o: ['<i>E</i><sub>f</sub> = <i>hf</i> = <i>hc</i>/λ', '<i>E</i><sub>f</sub> = <i>hλ</i>', '<i>E</i><sub>f</sub> = <i>h</i>/<i>f</i>', '<i>E</i><sub>f</sub> = <i>mc</i>²'], a: 0, fb: [null, 'Een grotere golflengte geeft juist minder energie.', 'Een hogere frequentie geeft juist meer energie.', 'Dat is het verband tussen massa en energie.'], uitleg: '<i>E</i><sub>f</sub> = <i>hf</i> = <i>hc</i>/λ.' },
    { id: 't12', v: 'Hoe groot is de constante van Planck?', o: ['6,626·10⁻³⁴ J s', '6,626·10³⁴ J s', '2,998·10⁸ J s', '1,602·10⁻¹⁹ J s'], a: 0, fb: [null, 'Het is een heel klein getal.', 'Dat is de lichtsnelheid in m s⁻¹.', 'Dat is het elementaire ladingsquantum (in C).'], uitleg: '<i>h</i> = 6,626·10⁻³⁴ J s (BiNaS tabel 7A).' },
    { id: 't13', v: 'Hoeveel joule is 1 eV?', o: ['1,602·10⁻¹⁹ J', '6,626·10⁻³⁴ J', '1 J', '1,602·10¹⁹ J'], a: 0, uitleg: '1 eV = 1,602·10⁻¹⁹ J: de energie die een elektron krijgt bij een spanning van 1 V.' },
    { id: 't14', v: 'Hoe hangt de energie van een foton af van de golflengte?', o: ['Hoe kleiner de golflengte, hoe groter de energie', 'Hoe groter de golflengte, hoe groter de energie', 'De energie hangt niet af van de golflengte', 'De energie is evenredig met λ²'], a: 0, uitleg: '<i>E</i><sub>f</sub> = <i>hc</i>/λ: omgekeerd evenredig.' },
    { id: 't15', v: 'Waarmee meet je een spectrum?', o: ['Met een spectroscoop', 'Met een thermometer', 'Met een voltmeter', 'Met een microscoop'], a: 0, uitleg: 'Een spectroscoop bevat een prisma (of tralie) dat het licht splitst.' },
    { id: 't16', v: 'Wat is een absorptiespectrum?', o: ['Een continu spectrum met donkere lijnen', 'Een zwart spectrum met heldere lijnen', 'Een spectrum met alleen infrarood', 'Een continu spectrum zonder lijnen'], a: 0, fb: [null, 'Dat is een emissiespectrum.', 'Het gaat om zichtbare donkere lijnen in een kleurenband.', 'Dat is een continu spectrum.'], uitleg: 'Wit licht gaat door een gas; het gas absorbeert bepaalde golflengtes: donkere lijnen in het continue spectrum.' },
    { id: 't17', v: 'Waar liggen de donkere lijnen in het absorptiespectrum van een gas?', o: ['Op dezelfde plaats als de lijnen in het emissiespectrum van datzelfde gas', 'Precies tussen twee opeenvolgende lijnen van het emissiespectrum in', 'Bij golflengtes die twee keer zo groot zijn als in het emissiespectrum', 'Op willekeurige plaatsen'], a: 0, uitleg: 'Een gas absorbeert alleen de fotonen die het zelf kan uitzenden.' },
    { id: 't18', v: 'Waarom absorbeert een gas alleen fotonen die het zelf ook kan uitzenden?', o: ['Bij dezelfde overgang tussen twee energietoestanden hoort dezelfde fotonenergie', 'Een koud gas heeft te weinig energie om ook andere fotonen te kunnen absorberen', 'Omdat fotonen niet van richting veranderen', 'Het gas weerkaatst de andere fotonen, zodat ze in het spectrum zichtbaar blijven'], a: 0, uitleg: 'Absorptie van grond- naar eerste aangeslagen toestand vraagt even veel energie als er vrijkomt bij terugvallen.' },
    { id: 't19', v: 'Wat zijn fraunhoferlijnen?', o: ['Donkere lijnen in het spectrum van de zon', 'Heldere lijnen in het spectrum van een gaslamp', 'De toppen van planckkrommen', 'Lijnen in het spectrum van een laser'], a: 0, uitleg: 'De lijnen in het absorptiespectrum van de atmosfeer van de zon heten fraunhoferlijnen.' },
    { id: 't20', v: 'Hoe ontstaat het absorptiespectrum van de zon?', o: ['Straling uit diepere, hetere lagen gaat door de koelere gasvormige atmosfeer van de zon', 'De moleculen in de aardse lucht zenden licht uit dat zich met het zonlicht vermengt', 'De zon is een vaste stof', 'De maan en de planeten houden een deel van de golflengtes in het zonlicht tegen'], a: 0, uitleg: 'De koelere atmosfeer van de zon absorbeert bepaalde golflengtes: kenmerkend voor de atoomsoorten daarin.' },
    { id: 't21', v: 'In welke richting meet je het emissiespectrum van een gas waar wit licht doorheen schijnt?', o: ['Dwars op de lichtbundel, opzij van het gas', 'Recht in de lichtbundel, achter het gas', 'Recht in de lichtbron, vóór het gas', 'Dat kan niet'], a: 0, uitleg: 'Het gas zendt in alle richtingen uit: opzij meet je het emissiespectrum, recht achter het gas het absorptiespectrum (figuur 11.9).' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'De energie van een foton: E = hf = hc/λ, in J en in eV.',
    templates: [
    { id: 'b-hf', titel: 'Fotonenergie uit de frequentie', gen(H) {
        const f = H.n(1.0, 9.9, 3), e = H.kies([14, 15]), fv = f.v * 10 ** e, E = HP * fv;
        return { tekst: `Een foton heeft een frequentie van ${f.t}·10${e === 14 ? '¹⁴' : '¹⁵'} Hz. Zoek <i>h</i> op in ${T7A}.<br>Bereken de energie van het foton.`, antw: E, dim: 'E', sig: 3, eenheid: 'J',
          uitleg: H.uitw([`<i>f</i> = ${H.f(fv, 3)} Hz`, '<i>h</i> = 6,626·10⁻³⁴ J s'], '<i>E</i><sub>f</sub>', [`<i>E</i><sub>f</sub> = <i>hf</i> = 6,626·10⁻³⁴ × ${H.f(fv, 3)} = ${H.f(E, 4)} J`]) }; } },
    { id: 'b-hcl', titel: 'Fotonenergie uit de golflengte (in J)', gen(H) {
        const l = H.n(380, 780, 3), E = HP * C / (l.v * 1e-9);
        return { tekst: `Licht heeft een golflengte van ${l.t} nm. Zoek <i>h</i> en <i>c</i> op in ${T7A}.<br>Bereken de energie van één foton.`, antw: E, dim: 'E', sig: 3, eenheid: 'J',
          valk: [[HP * C / l.v, 'Reken de golflengte eerst om naar m.']],
          uitleg: H.uitw([`λ = ${l.t} nm = ${H.f(l.v * 1e-9, 3)} m`], '<i>E</i><sub>f</sub>', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = 6,626·10⁻³⁴ × 2,998·10⁸ / ${H.f(l.v * 1e-9, 3)} = ${H.f(E, 4)} J`]) }; } },
    { id: 'b-eV', titel: 'Fotonenergie in eV', gen(H) {
        const o = H.kies([{ w: 'Ultraviolette straling', a: 100, b: 380, eh: 'nm', f: 1e-9 }, { w: 'Licht', a: 400, b: 750, eh: 'nm', f: 1e-9 }, { w: 'Röntgenstraling', a: 0.10, b: 9.0, eh: 'nm', f: 1e-9 }, { w: 'Infrarode straling', a: 1.0, b: 9.0, eh: 'µm', f: 1e-6 }]);
        const l = H.n(o.a, o.b, 3), E = HP * C / (l.v * o.f);
        return { tekst: `${o.w} heeft een golflengte van ${l.t} ${o.eh}. ${ZOEK}<br>Bereken de energie van één foton in eV.`, antw: E, dim: 'E', sig: 3, eenheid: 'eV',
          uitleg: H.uitw([`λ = ${l.t} ${o.eh} = ${H.f(l.v * o.f, 3)} m`], '<i>E</i><sub>f</sub> in eV', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = 6,626·10⁻³⁴ × 2,998·10⁸ / ${H.f(l.v * o.f, 3)} = ${H.f(E, 4)} J`, `in eV: ${H.f(E, 4)} / 1,602·10⁻¹⁹ = ${H.f(E / EL, 4)} eV`]) }; } },
    { id: 'b-l-eV', titel: 'Golflengte uit de fotonenergie', gen(H) {
        const E = H.n(1.60, 3.20, 3), l = HP * C / (E.v * EL);
        return { tekst: `Een atoom zendt een foton uit met een energie van ${E.t} eV. ${ZOEK}<br>Bereken de golflengte van het foton.`, antw: l, dim: 'L', sig: 3, eenheid: 'nm',
          valk: [[HP * C / E.v, 'Reken de energie eerst om van eV naar J.']],
          uitleg: H.uitw([`<i>E</i><sub>f</sub> = ${E.t} eV = ${E.t} × 1,602·10⁻¹⁹ = ${H.f(E.v * EL, 4)} J`], 'λ', ['<i>E</i><sub>f</sub> = <i>hc</i>/λ → λ = <i>hc</i>/<i>E</i><sub>f</sub>', `λ = 6,626·10⁻³⁴ × 2,998·10⁸ / ${H.f(E.v * EL, 4)} = ${H.f(l, 4)} m`]) }; } },
    { id: 'b-f-E', titel: 'Frequentie uit de fotonenergie', gen(H) {
        const E = H.n(1.0, 9.9, 3), Ej = E.v * 1e-19, f = Ej / HP;
        return { tekst: `Een foton heeft een energie van ${E.t}·10⁻¹⁹ J. Zoek <i>h</i> op in ${T7A}.<br>Bereken de frequentie.`, antw: f, dim: 'f', sig: 3, eenheid: 'Hz',
          uitleg: H.uitw([`<i>E</i><sub>f</sub> = ${E.t}·10⁻¹⁹ J`], '<i>f</i>', ['<i>E</i><sub>f</sub> = <i>hf</i> → <i>f</i> = <i>E</i><sub>f</sub>/<i>h</i>', `<i>f</i> = ${E.t}·10⁻¹⁹ / 6,626·10⁻³⁴ = ${H.f(f, 4)} Hz`]) }; } },
    { id: 'b-J-eV', titel: 'Omrekenen tussen J en eV', gen(H) {
        if (H.r(0, 1) < 0.5) { const E = H.n(1.0, 9.9, 3), Ej = E.v * 1e-19;
          return { tekst: `Een foton heeft een energie van ${E.t}·10⁻¹⁹ J. Zoek <i>e</i> op in ${T7A}.<br>Hoeveel eV is dat?`, antw: Ej, dim: 'E', sig: 3, eenheid: 'eV',
            uitleg: H.uitw([`<i>E</i> = ${E.t}·10⁻¹⁹ J`, '1 eV = 1,602·10⁻¹⁹ J'], '<i>E</i> in eV', [`${E.t}·10⁻¹⁹ / 1,602·10⁻¹⁹ = ${H.f(Ej / EL, 4)} eV`]) }; }
        const E = H.n(1.0, 15, 3), Ej = E.v * EL;
        return { tekst: `Een foton heeft een energie van ${E.t} eV. Zoek <i>e</i> op in ${T7A}.<br>Hoeveel joule is dat?`, antw: Ej, dim: 'E', sig: 3, eenheid: 'J',
          uitleg: H.uitw([`<i>E</i> = ${E.t} eV`, '1 eV = 1,602·10⁻¹⁹ J'], '<i>E</i> in J', [`${E.t} × 1,602·10⁻¹⁹ = ${H.f(Ej, 4)} J`]) }; } }
    ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Soorten spectra herkennen en verklaren op atomair niveau, fotonen en fluorescentie.',
    items: [
    { id: 'u01', v: `Welk soort spectrum zie je hieronder?<br>${D.svgSpectrum('emissie', HG_L)}`, o: ['Een emissiespectrum (lijnenspectrum)', 'Een absorptiespectrum van een gas', 'Een continu spectrum van een gas', 'Een planckkromme'], a: 0, fb: [null, 'Een absorptiespectrum heeft donkere lijnen in een kleurenband.', 'Een continu spectrum loopt door zonder lijnen.', 'Een planckkromme is een grafiek, geen spectrum.'], uitleg: 'Heldere lijnen op een zwarte achtergrond: een emissiespectrum van een lichtgevend gas.' },
    { id: 'u02', v: `Welk soort spectrum zie je hieronder?<br>${D.svgSpectrum('absorptie', H_L)}`, o: ['Een absorptiespectrum', 'Een emissiespectrum', 'Een continu spectrum', 'Een spectrum van een laser'], a: 0, fb: [null, 'Een emissiespectrum heeft heldere lijnen op zwart.', 'Er zitten donkere lijnen in.', 'Een laser geeft één lijn.'], uitleg: 'Een continu spectrum met donkere lijnen: een absorptiespectrum.' },
    { id: 'u03', type: 'twee', v: 'Je kijkt met een spectroscoop naar de zon.<br><b>Welk soort spectrum zie je?</b>', o1: ['Een absorptiespectrum', 'Een emissiespectrum', 'Een continu spectrum zonder lijnen'], a1: 0,
      o2: ['Het licht van de hete binnenlagen gaat door de koelere atmosfeer van de zon, die bepaalde golflengtes absorbeert', 'De zon is een heet gas, en een gas zendt alleen losse lijnen uit die bij de atoomsoorten in de zon horen', 'De zon is zo heet dat alle lijnen in elkaar overlopen, zodat er een onafgebroken reeks kleuren overblijft', 'De aardse atmosfeer zendt de lijnen uit'], a2: 0,
      fb2: [null, 'De zon is een gas onder hoge druk: dat geeft een continu spectrum, met absorptielijnen erin.', 'De lijnen zijn juist goed zichtbaar: fraunhoferlijnen.', 'De lijnen zijn donker: er wordt licht weggenomen, niet uitgezonden.'], uitleg: 'Zonnespectrum = absorptiespectrum met fraunhoferlijnen.' },
    { id: 'u04', type: 'twee', v: 'Een gloeilamp, gesmolten ijzer en een tl-buis.<br><b>Welke geeft een lijnenspectrum?</b>', o1: ['De tl-buis', 'De gloeilamp', 'Het gesmolten ijzer'], a1: 0,
      o2: ['In de tl-buis zit een gas van losse atomen', 'Een tl-buis is de koelste lichtbron', 'Een vloeistof geeft altijd lijnen', 'Een gloeidraad bestaat uit losse atomen'], a2: 0,
      fb2: [null, 'De temperatuur is niet de reden.', 'Vloeistoffen geven een continu spectrum.', 'In een vaste stof zitten de atomen dicht op elkaar: een continu spectrum.'], uitleg: 'Gas van losse atomen (lage druk) → lijnenspectrum. Gloeidraad en vloeibaar ijzer → continu spectrum.' },
    { id: 'u05', type: 'twee', v: 'Een felle lamp schijnt door een gas. Opzij van het gas meet je het emissiespectrum.<br><b>Is dat emissiespectrum sterker of zwakker dan het licht van de lamp recht door het gas?</b>', o1: ['Veel zwakker', 'Veel sterker', 'Even sterk'], a1: 0,
      o2: ['Het gas zendt de geabsorbeerde energie in alle richtingen uit; maar een klein deel gaat naar jouw meetapparaat', 'Het gas is opzij even dik als in de lichtbundel, maar het absorbeert daar veel meer van het licht van de lamp', 'Het gas zendt opzij ook het continue spectrum uit', 'Opzij is het gas heter dan in de lichtbundel zelf, en een heter gas zendt veel feller licht uit dan de lamp'], a2: 0,
      fb2: [null, 'Het gas absorbeert alleen licht dat erdoor gaat.', 'Het continue licht gaat rechtdoor, niet opzij.', 'De temperatuur is overal gelijk.'], uitleg: 'De energie wordt over alle richtingen verdeeld; in één richting komt maar weinig aan.' },
    { id: 'u06', type: 'twee', v: 'Een rode laser (633 nm) en een blauwe laser (450 nm) hebben hetzelfde lichtvermogen.<br><b>Welke laser zendt per seconde de meeste fotonen uit?</b>', o1: ['De rode laser', 'De blauwe laser', 'Even veel'], a1: 0,
      o2: ['Een rood foton heeft minder energie, dus zijn er meer nodig voor hetzelfde vermogen', 'Rood licht heeft een grotere golflengte, dus meer energie per foton en minder fotonen', 'Blauw licht gaat sneller', 'Bij hetzelfde vermogen is het aantal fotonen per seconde ook altijd hetzelfde'], a2: 0,
      fb2: [null, 'Grotere golflengte betekent juist minder energie per foton.', 'In vacuüm hebben ze dezelfde snelheid.', 'Het aantal hangt af van de energie per foton.'], uitleg: '<i>N</i> = <i>P</i>/<i>E</i><sub>f</sub> en <i>E</i><sub>f</sub> = <i>hc</i>/λ: rode fotonen hebben minder energie, dus zijn er meer.' },
    { id: 'u07', type: 'twee', v: 'Bij fluorescentie absorbeert een stof een uv-foton van 254 nm en zendt twee fotonen uit.<br><b>Hebben de uitgezonden fotonen een grotere of kleinere golflengte dan 254 nm?</b>', o1: ['Groter', 'Kleiner', 'Ook 254 nm'], a1: 0,
      o2: ['De energie van het uv-foton wordt verdeeld over twee fotonen, die elk minder energie hebben', 'Twee fotonen hebben samen meer energie dan één foton, dus is hun golflengte kleiner', 'Fluorescentie maakt fotonen sneller', 'De golflengte blijft bij absorberen en weer uitzenden gelijk, alleen het aantal verandert'], a2: 0,
      fb2: [null, 'Energie blijft behouden: samen hebben ze evenveel.', 'Alle fotonen gaan met de lichtsnelheid.', 'Hier worden twee fotonen met minder energie uitgezonden.'], uitleg: 'Minder energie per foton → grotere golflengte (<i>E</i> = <i>hc</i>/λ).' },
    { id: 'u08', type: 'twee', v: 'Een fluorescerende stof zendt zichtbaar licht uit na absorptie van uv.<br><b>Werkt dat ook als de stof een infrarood foton absorbeert?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Een infrarood foton heeft te weinig energie voor een zichtbaar foton', 'Infrarode straling wordt door een fluorescerende stof altijd weerkaatst', 'Infrarood heeft een te kleine golflengte voor zichtbaar licht', 'Zichtbaar licht ontstaat alleen bij verhitting'], a2: 0,
      fb2: [null, 'Infrarood wordt wel geabsorbeerd (warmte).', 'Infrarood heeft juist een grotere golflengte.', 'Het gaat hier om energie per foton.'], uitleg: 'Een uitgezonden foton kan nooit meer energie hebben dan het geabsorbeerde foton.' },
    { id: 'u09', type: 'twee', v: 'Helium is eerder in het spectrum van de zon ontdekt dan op aarde.<br><b>Hoe kan dat?</b>', o1: ['Men vond onbekende absorptielijnen in het zonnespectrum', 'Men zag op de zon helium verbranden tot andere stoffen'], a1: 0,
      o2: ['De lijnen pasten bij geen enkele bekende atoomsoort, dus het moest een nieuwe zijn', 'Helium zendt alleen op de zon licht uit, op aarde blijft het gas altijd donker', 'Helium kun je alleen bij een hoge temperatuur zien, en die is er alleen op de zon', 'De zon bestaat alleen uit helium'], a2: 0,
      fb2: [null, 'Helium zendt ook op aarde licht uit in een gasontladingsbuis.', 'Daarvoor heb je niet per se een hoge temperatuur nodig.', 'De zon bestaat vooral uit waterstof.'], uitleg: 'Elke atoomsoort heeft een eigen lijnenspectrum: onbekende lijnen → onbekend element.' },
    { id: 'u10', type: 'twee', v: 'De zon staat laag aan de hemel. Sommige absorptielijnen in het zonnespectrum zijn dan veel duidelijker.<br><b>Hoe komt dat?</b>', o1: ['Het licht gaat door een dikkere laag aardatmosfeer', 'De zon staat \'s avonds verder van de aarde af'], a1: 0,
      o2: ['Gassen in de aardatmosfeer (zuurstof, waterdamp) absorberen dan meer', 'De zon zendt aan het eind van de dag minder verschillende lijnen uit', 'De atmosfeer zendt meer licht uit', 'De lijnen verschuiven door de draaiing van de aarde naar het rood'], a2: 0,
      fb2: [null, 'De zon verandert niet per dagdeel.', 'Absorptielijnen zijn donker: er wordt licht weggenomen.', 'Het gaat om de dikte van de laag.'], uitleg: 'Een langere weg door de aardatmosfeer → meer absorptie door de gassen daarin. Heliumlijnen (van de zon zelf) worden niet sterker.' },
    { id: 'u11', type: 'twee', v: 'Bij een totale zonsverduistering zie je alleen de gasvormige chromosfeer van de zon.<br><b>Welk spectrum zie je dan?</b>', o1: ['Een emissiespectrum', 'Een absorptiespectrum', 'Een continu spectrum'], a1: 0,
      o2: ['Er is geen fel licht van achteren meer; je ziet alleen wat het gas zelf uitzendt', 'De maan absorbeert bepaalde golflengtes, zodat er donkere lijnen overblijven', 'Zonder de fotosfeer is er geen licht dat het gas in de chromosfeer kan uitzenden', 'De chromosfeer is een vaste stof'], a2: 0,
      fb2: [null, 'De maan houdt alle golflengtes tegen.', 'De chromosfeer zendt zelf licht uit.', 'De chromosfeer is een gas.'], uitleg: 'Je kijkt "opzij" naar het gas, zonder lichtbron erachter: emissielijnen.' },
    { id: 'u12', type: 'twee', v: 'Een natriumlamp en een kwiklamp geven verschillende lijnenspectra.<br><b>Waardoor komt dat?</b>', o1: ['Er zitten andere atoomsoorten in', 'De lampen hebben een ander vermogen'], a1: 0,
      o2: ['Elke atoomsoort heeft eigen energietoestanden en dus eigen fotonenergieën', 'De lamp met het grootste vermogen geeft de meeste en de felste lijnen', 'De lampen hebben een andere temperatuur, en die bepaalt de kleur', 'Het glas van de lamp kleurt het licht'], a2: 0,
      fb2: [null, 'Het vermogen verandert de plaats van de lijnen niet.', 'De plaats van de lijnen hangt niet af van de temperatuur.', 'Het glas laat vrijwel alles door.'], uitleg: 'Andere energietoestanden → andere fotonenergieën → andere golflengtes.' },
    { id: 'u13', type: 'twee', v: 'In het spectrum van kwik is de lijn bij 254 nm (uv) veel feller dan de zichtbare lijnen.<br><b>Kun je die lijn zien?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['254 nm is ultraviolet: ons oog is daar niet gevoelig voor', 'De lijn is het felst, en feller licht kun je beter zien', '254 nm is infrarood: dat voel je alleen als warmte', 'Kwik zendt geen uv uit'], a2: 0,
      fb2: [null, 'Het gaat om de golflengte, niet om de intensiteit.', '254 nm is kleiner dan 400 nm: ultraviolet.', 'Kwik zendt wel uv uit, daarom gebruik je het in uv-lampen.'], uitleg: 'Zichtbaar licht ligt tussen 400 en 760 nm.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Aantal fotonen per seconde, fluorescentie, soort straling bij een fotonenergie en spectraallijnen vergelijken.',
    templates: [
    { id: 'g-laser', titel: 'Aantal fotonen per seconde (opgave 28)', steun: ['b-hcl'], gen(H) {
        const o = H.kies([{ w: 'Een rode laser', l: [630, 660] }, { w: 'Een groene laserpointer', l: [520, 535] }, { w: 'Een blauwe laser', l: [440, 470] }]);
        const l = H.n(o.l[0], o.l[1], 3), P = H.n(0.10, 5.0, 2), E = HP * C / (l.v * 1e-9), N = P.v * 1e-3 / E;
        return { tekst: `${o.w} heeft een golflengte van ${l.t} nm en een lichtvermogen van ${P.t} mW. Zoek <i>h</i> en <i>c</i> op in ${T7A}.<br>Bereken hoeveel fotonen de laser per seconde uitzendt.`, antw: N, dim: 'H', sig: 2, eenheid: 's⁻¹',
          valk: [[P.v / E, 'Reken het vermogen om van mW naar W.']],
          uitleg: H.uitw([`λ = ${l.t} nm = ${H.f(l.v * 1e-9, 3)} m`, `<i>P</i> = ${P.t} mW = ${H.f(P.v * 1e-3, 2)} W`], 'aantal fotonen per seconde', [`<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${H.f(E, 4)} J`, `per seconde wordt ${H.f(P.v * 1e-3, 2)} J uitgezonden`, `<i>N</i> = ${H.f(P.v * 1e-3, 2)} / ${H.f(E, 4)} = ${H.f(N, 3)} fotonen per seconde`]) }; } },
    { id: 'g-fluor', titel: 'Fluorescentie: het tweede foton (opgave 34)', steun: ['b-eV'], gen(H) {
        const l0 = H.kies([185, 254, 265, 280]), l1 = H.n(420, 620, 3), E0 = HP * C / (l0 * 1e-9), E1 = HP * C / (l1.v * 1e-9), l2 = HP * C / (E0 - E1);
        return { tekst: `Een fluorescerende stof absorbeert een uv-foton van ${l0} nm en zendt daarna twee fotonen uit. Eén foton heeft een golflengte van ${l1.t} nm. ${ZOEK}<br>Bereken de golflengte van het andere foton.`, antw: l2, dim: 'L', sig: 3, eenheid: 'nm',
          valk: [[(l0 * 1e-9) * (l1.v * 1e-9) / (l1.v * 1e-9 + l0 * 1e-9), 'Je mag golflengtes niet optellen of aftrekken: werk met energieën.'], [(l1.v - l0) * 1e-9, 'Je mag golflengtes niet aftrekken: werk met energieën.']],
          uitleg: H.uitw([`λ<sub>uv</sub> = ${l0} nm`, `λ₁ = ${l1.t} nm`], 'λ₂', [`<i>E</i><sub>uv</sub> = <i>hc</i>/λ = ${H.f(E0, 4)} J`, `<i>E</i>₁ = <i>hc</i>/λ₁ = ${H.f(E1, 4)} J`, `<i>E</i>₂ = ${H.f(E0, 4)} − ${H.f(E1, 4)} = ${H.f(E0 - E1, 4)} J`, `λ₂ = <i>hc</i>/<i>E</i>₂ = ${H.f(l2, 4)} m`]) }; } },
    { id: 'g-soort', titel: 'Welke straling hoort bij deze fotonenergie?', steun: ['b-l-eV'], gen(H) {
        const s = H.kies(['infrarode straling', 'zichtbaar licht', 'ultraviolette straling', 'röntgenstraling', 'gammastraling']), [a, b] = D.MIDDEN[s], l = Math.exp(Math.log(a) + Math.random() * Math.log(b / a)), E = HP * C / l / EL;
        const Et = E >= 1e5 ? H.f(E / 1e6, 2) + ' MeV' : E >= 1e3 ? H.f(E / 1e3, 2) + ' keV' : H.f(E, 2) + ' eV';
        return { mc: true, v: `Een foton heeft een energie van ${Et}. ${ZOEK} Gebruik zo nodig BiNaS tabel 19B.<br><b>Welke soort straling is dit?</b>`, o: D.soortOpties(s),
          uitleg: `λ = <i>hc</i>/<i>E</i> = 6,626·10⁻³⁴ × 2,998·10⁸ / (${Et.replace(' ', ' ')} in J) = ${H.f(l, 2)} m. Dat is <b>${s}</b>.` }; } },
    { id: 'g-verhouding', titel: 'Twee lijnen: verhouding van de aantallen fotonen (opgave 31)', steun: ['b-hcl'], gen(H) {
        const l1 = H.n(700, 800, 3), l2 = H.n(880, 1000, 3), r = l2.v / l1.v;
        return { tekst: `In het spectrum van een xenonlamp zijn twee lijnen even fel (even groot vermogen): bij ${l1.t} nm en bij ${l2.t} nm.<br>Bereken hoeveel keer zo veel fotonen per seconde er bij ${l2.t} nm worden uitgezonden als bij ${l1.t} nm.`, antw: r, dim: '-', sig: 3, marge: 0.01,
          valk: [[1 / r, 'Omgekeerd: bij de grotere golflengte is de energie per foton kleiner, dus zijn er méér fotonen.']],
          uitleg: H.uitw([`λ₁ = ${l1.t} nm, λ₂ = ${l2.t} nm`, '<i>P</i>₁ = <i>P</i>₂'], '<i>N</i>₂/<i>N</i>₁', ['<i>N</i> = <i>P</i>/<i>E</i><sub>f</sub> = <i>P</i>λ/(<i>hc</i>), dus <i>N</i> is evenredig met λ', `<i>N</i>₂/<i>N</i>₁ = λ₂/λ₁ = ${l2.t} / ${l1.t} = ${H.f(r, 4)}`]) }; } },
    { id: 'g-lamp', titel: 'Fotonen uit een lamp', steun: ['b-hcl'], gen(H) {
        const P = H.kies([5.0, 8.0, 10, 12, 15]), eta = H.n(8, 40, 2), l = H.n(540, 600, 3), Pl = P * eta.v / 100, E = HP * C / (l.v * 1e-9), N = Pl / E;
        return { tekst: `Een lamp van ${H.f(P, 2)} W zet ${eta.t} % van de elektrische energie om in licht. Neem aan dat al het licht een golflengte van ${l.t} nm heeft. Zoek <i>h</i> en <i>c</i> op in ${T7A}.<br>Bereken hoeveel fotonen de lamp per seconde uitzendt.`, antw: N, dim: 'H', sig: 2, eenheid: 's⁻¹',
          valk: [[P / E, 'Je vergat het rendement: alleen ' + eta.t + ' % wordt licht.']],
          uitleg: H.uitw([`<i>P</i> = ${H.f(P, 2)} W, η = ${eta.t} %`, `λ = ${l.t} nm`], '<i>N</i> per seconde', [`<i>P</i><sub>licht</sub> = ${H.f(eta.v / 100, 2)} × ${H.f(P, 2)} = ${H.f(Pl, 3)} W`, `<i>E</i><sub>f</sub> = <i>hc</i>/λ = ${H.f(E, 4)} J`, `<i>N</i> = ${H.f(Pl, 3)} / ${H.f(E, 4)} = ${H.f(N, 3)} per seconde`]) }; } },
    { id: 'g-natrium', titel: 'Energieverschil van de twee natriumlijnen', steun: ['b-eV'], gen(H) {
        const o = H.kies([{ n: 'natrium', a: 589.0, b: 589.6 }, { n: 'natrium', a: 588.995, b: 589.592 }, { n: 'kwik', a: 577.0, b: 579.1 }]);
        const dE = HP * C * (1 / (o.a * 1e-9) - 1 / (o.b * 1e-9)) / EL;
        return { tekst: `Het spectrum van ${o.n} heeft twee lijnen vlak naast elkaar: bij ${String(o.a).replace('.', ',')} nm en bij ${String(o.b).replace('.', ',')} nm. ${ZOEK}<br>Bereken het verschil in energie tussen de fotonen van deze twee lijnen in eV.`, antw: dE * EL, dim: 'E', sig: 2, eenheid: 'eV', marge: 0.03,
          uitleg: H.uitw([`λ₁ = ${String(o.a).replace('.', ',')} nm, λ₂ = ${String(o.b).replace('.', ',')} nm`], 'Δ<i>E</i>', [`<i>E</i>₁ = <i>hc</i>/λ₁ = ${D.g4(HP * C / (o.a * 1e-9) / EL, 5)} eV`, `<i>E</i>₂ = <i>hc</i>/λ₂ = ${D.g4(HP * C / (o.b * 1e-9) / EL, 5)} eV`, `Δ<i>E</i> = ${H.f(dE, 3)} eV`]) }; } }
    ]}
  ]
};
})();
