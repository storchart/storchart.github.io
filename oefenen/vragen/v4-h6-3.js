/* Individueel oefenen – VWO 4 · H6 Stoffen en materialen · §6.3 Elektrische en warmtegeleiding
   Bron: Polaris natuurkunde vwo 4, blz. 184–189 (opgaven 26–36). Gebruikt window.V4H6 uit v4-h6-1.js.
   Warmteweerstand R = d/λ (opg. 29) en de U-waarde P = U·A·ΔT (opg. 30) staan alleen in de opgaven: alleen in gevorderd, met de formule in de vraag. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const W = window.V4H6, fu = W.fu, sm = W.sigMin;
const PLAAT = ['glas', 'polystyreen', 'perspex', 'gips', 'baksteen', 'ijs'];
const Pw = (lam, A, dT, d) => lam * A * dT / d;

window.OEFENSETS['v4h6-3'] = {
  titel: '§6.3 Elektrische en warmtegeleiding',
  boek: 'Polaris vwo 4, §6.3 (blz. 184–185)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Warmtestroom P = λAΔT/d, warmtegeleidingscoëfficiënt, geleiding in metalen (metaalrooster, geleidingselektronen) en in zouten.',
    items: [
    { id: 't01', v: 'Wat is de warmtestroom?', o: ['De energie die per seconde door een stof gaat', 'De totale warmte die door een muur gaat', 'De temperatuur aan de warme kant', 'De snelheid van de moleculen'], a: 0, uitleg: 'De warmtestroom <i>P</i> is de energie per seconde, in J s⁻¹ = W.' },
    { id: 't02', v: 'Welke formule geldt voor de warmtestroom door een wand?', o: ['<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i>', '<i>P</i> = λ<i>d</i>Δ<i>T</i>/<i>A</i>', '<i>P</i> = <i>A</i>Δ<i>T</i>/(λ<i>d</i>)', '<i>P</i> = λΔ<i>T</i>/(<i>Ad</i>)'], a: 0, uitleg: '<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i>: groter bij grotere λ, <i>A</i> en Δ<i>T</i>; kleiner bij een dikkere wand.' },
    { id: 't03', v: 'Wat is de eenheid van de warmtegeleidingscoëfficiënt λ?', o: ['W m⁻¹ K⁻¹', 'J kg⁻¹ K⁻¹', 'W m² K', 'Ω m'], a: 0, fb: [null, 'Dat is de eenheid van de soortelijke warmte.', 'Reken na: λ = <i>Pd</i>/(<i>A</i>Δ<i>T</i>).', 'Dat is de eenheid van de soortelijke weerstand.'], uitleg: 'λ = <i>Pd</i>/(<i>A</i>Δ<i>T</i>): W · m / (m² · K) = W m⁻¹ K⁻¹.' },
    { id: 't04', v: 'Je wilt een zolder goed isoleren. Wat voor stof kies je?', o: ['Een stof met een kleine λ, flink dik', 'Een stof met een grote λ, zo dun mogelijk', 'Een stof met een grote λ, flink dik', 'Een metaal'], a: 0, uitleg: 'Hoe kleiner λ en hoe dikker de laag, hoe kleiner de warmtestroom.' },
    { id: 't05', v: 'De dikte van een isolatielaag wordt twee keer zo groot. Wat gebeurt er met de warmtestroom?', o: ['Die halveert', 'Die verdubbelt', 'Die wordt vier keer zo klein', 'Die blijft gelijk'], a: 0, uitleg: '<i>P</i> is omgekeerd evenredig met <i>d</i>.' },
    { id: 't06', v: 'Het temperatuurverschil tussen binnen en buiten wordt twee keer zo groot. Wat gebeurt er met de warmtestroom?', o: ['Die verdubbelt', 'Die halveert', 'Die wordt vier keer zo groot', 'Die blijft gelijk'], a: 0, uitleg: '<i>P</i> is recht evenredig met Δ<i>T</i>.' },
    { id: 't07', v: 'Een stof heeft een grote λ. Wat weet je dan meestal ook over de elektrische geleiding (bij metalen)?', o: ['Die is ook goed: de soortelijke weerstand is klein', 'Die is slecht: de soortelijke weerstand is groot', 'Daar zegt λ niets over', 'De stof is een isolator'], a: 0, uitleg: 'Bij metalen geldt: hoe beter de warmtegeleiding, hoe beter de elektrische geleiding (tabel 6.7).' },
    { id: 't08', v: 'Welk metaal uit tabel 6.7 geleidt zowel warmte als stroom het best?', o: ['Zilver', 'Koper', 'Aluminium', 'Goud'], a: 0, uitleg: 'Zilver: λ = 429 W m⁻¹ K⁻¹ (grootst) en ρ = 16·10⁻⁹ Ω m (kleinst).' },
    { id: 't09', v: 'Welk metaal uit tabel 6.7 geleidt warmte en stroom het slechtst?', o: ['Kwik', 'Lood', 'IJzer', 'Chroom'], a: 0, uitleg: 'Kwik: λ = 10,3 W m⁻¹ K⁻¹ en ρ = 960·10⁻⁹ Ω m.' },
    { id: 't10', v: 'Waaruit bestaat een metaal op microniveau?', o: ['Een rooster van positieve metaalionen met vrije elektronen ertussen', 'Een rooster van negatieve metaalionen met vrije protonen ertussen', 'Losse moleculen die langs elkaar bewegen', 'Een rooster van positieve en negatieve ionen om en om'], a: 0, fb: [null, 'De ionen zijn positief; de elektronen bewegen vrij.', 'Metaalatomen zitten in een rooster.', 'Dat is een ionrooster van een zout.'], uitleg: 'Een metaalrooster: positieve metaalionen, met geleidingselektronen die vrij door het rooster bewegen.' },
    { id: 't11', v: 'Hoe heten de elektronen die vrij door een metaalrooster bewegen?', o: ['Geleidingselektronen', 'Bindingselektronen', 'Valentie-ionen', 'Gaten'], a: 0, uitleg: 'Ze heten vrije elektronen of geleidingselektronen.' },
    { id: 't12', v: 'Waardoor geleidt een metaal elektrische stroom?', o: ['De geleidingselektronen nemen hun lading mee door het rooster', 'De metaalionen bewegen met hun lading door het rooster', 'De metaalionen gaan harder trillen en geven zo hun lading door', 'Er stromen protonen door het metaal'], a: 0, uitleg: 'Stroom is transport van lading: de vrije elektronen bewegen door het rooster.' },
    { id: 't13', v: 'Op welke twee manieren geleidt een metaal warmte?', o: ['Trillende metaalionen geven energie door via botsingen, en geleidingselektronen nemen energie mee', 'Verwarmd metaal stroomt naar de koude kant, en trillende metaalionen geven energie door', 'Alleen door straling', 'Trillende metaalionen verplaatsen zich naar de koude kant, en vrije elektronen blijven op hun plaats'], a: 0, uitleg: 'De ionen trillen harder waar het warmer is en botsen met buren; de geleidingselektronen nemen hun energie mee naar de koudere plaats.' },
    { id: 't14', v: 'Kunnen de positieve metaalionen van hun plaats in het rooster komen?', o: ['Nee, ze trillen alleen op hun plaats', 'Ja, ze bewegen net als de elektronen', 'Alleen bij stroom', 'Alleen in een zout'], a: 0, uitleg: 'De ionen trillen in het rooster maar komen niet van hun plaats.' },
    { id: 't15', v: 'Waaruit bestaat een zout zoals keukenzout?', o: ['Een ionrooster van positieve metaalionen en negatieve niet-metaalionen', 'Een metaalrooster van positieve metaalionen met vrije elektronen ertussen', 'Losse moleculen van een metaalatoom en een niet-metaalatoom', 'Alleen positieve ionen'], a: 0, uitleg: 'Een ionrooster: Na⁺ en Cl⁻ om en om (figuur 6.9).' },
    { id: 't16', v: 'Wanneer geleidt een zout wél stroom?', o: ['Als het gesmolten of opgelost is', 'Alleen in de vaste fase', 'Nooit', 'Alleen als het heel koud is'], a: 0, uitleg: 'In de vloeibare fase of opgelost in water kunnen de ionen bewegen en lading transporteren.' },
    { id: 't17', v: 'Welke ladingdragers zorgen voor de stroom in een zoutoplossing?', o: ['Positieve en negatieve ionen', 'Vrije elektronen tussen de ionen', 'Alleen de positieve ionen', 'Gaten'], a: 0, uitleg: 'In een zoutoplossing bewegen zowel positieve als negatieve ionen.' },
    { id: 't18', v: 'Wat is de eenheid van de warmtestroom?', o: ['W (= J s⁻¹)', 'J', 'J K⁻¹', 'W m⁻¹ K⁻¹'], a: 0, uitleg: 'Energie per seconde: J s⁻¹ = W.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'P = λAΔT/d invullen en omschrijven; E = Pt. λ zoek je op in BiNaS.',
    templates: [
    { id: 'b-P', titel: 'Warmtestroom door een raam', gen(H) {
        const A = H.n(0.50, 3.0, 2), d = H.n(3.0, 8.0, 2), Ti = H.int(18, 22), Tb = H.int(-5, 12), lam = W.VAST.glas.lam, P = Pw(lam.v, A.v, Ti - Tb, d.v * 1e-3);
        return { tekst: `Een raam van enkel glas heeft een oppervlakte van ${A.t} m² en is ${d.t} mm dik. Binnen is het ${Ti} °C, buiten ${W.graden(Tb)}.<br>Bereken de warmtestroom door het raam. Zoek λ van glas op in BiNaS tabel 10A.`, antw: P, dim: 'P', sig: sm(A, d, lam), eenheid: P > 2e3 ? 'kW' : 'W',
          valk: [[Pw(lam.v, A.v, Ti - Tb, d.v), 'Reken de dikte om naar m.'], [Pw(lam.v, A.v, Ti + Tb, d.v * 1e-3), 'Gebruik het temperatuurverschil.']],
          uitleg: H.uitw([`<i>A</i> = ${A.t} m², <i>d</i> = ${d.t} mm = ${H.f(d.v * 1e-3, d.s)} m`, `Δ<i>T</i> = ${Ti} − (${Tb}) = ${Ti - Tb} K`, 'λ = 0,93 W m⁻¹ K⁻¹ (BiNaS 10A)'], '<i>P</i>', [`<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = 0,93 × ${A.t} × ${Ti - Tb} / ${H.f(d.v * 1e-3, d.s)} = ${H.f(P, 3)} W`]) }; } },
    { id: 'b-Pstof', titel: 'Warmtestroom door een plaat', gen(H) {
        const s = W.stof(H, 'VAST', 'lam', PLAAT.filter(x => x !== 'glas')), A = H.n(0.20, 2.0, 2), d = H.n(1.0, 6.0, 2), dT = H.int(5, 25), P = Pw(s.w.v, A.v, dT, d.v * 1e-2);
        return { tekst: `Een plaat ${s.naam} van ${A.t} m² is ${d.t} cm dik. Het temperatuurverschil tussen de twee kanten is ${dT} °C.<br>Bereken de warmtestroom door de plaat. Zoek λ op in ${s.tab}.`, antw: P, dim: 'P', sig: sm(A, d, s.w), eenheid: P > 2e3 ? 'kW' : 'W',
          valk: [[Pw(s.w.v, A.v, dT, d.v), 'Reken cm om naar m.'], [s.w.v * d.v * 1e-2 * dT / A.v, 'Kijk goed welke grootheden in de teller en in de noemer staan.']],
          uitleg: H.uitw([`<i>A</i> = ${A.t} m², <i>d</i> = ${H.f(d.v * 1e-2, d.s)} m, Δ<i>T</i> = ${dT} K`, `λ = ${s.tekst} (${s.tab})`], '<i>P</i>', [`<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = ${s.w.t} × ${A.t} × ${dT} / ${H.f(d.v * 1e-2, d.s)} = ${H.f(P, 3)} W`]) }; } },
    { id: 'b-d', titel: 'Dikte van een isolatielaag', gen(H) {
        const lam = H.kies([0.035, 0.040, 0.025]), A = H.n(5.0, 30, 2), dT = H.int(10, 25), Pm = H.n(20, 120, 2), d = lam * A.v * dT / Pm.v;
        return { tekst: `Een wand van ${A.t} m² wordt geïsoleerd met isolatiemateriaal met λ = ${H.f(lam, 2)} W m⁻¹ K⁻¹. Bij een temperatuurverschil van ${dT} °C mag er hoogstens ${Pm.t} W door de isolatie gaan.<br>Bereken hoe dik de isolatielaag minstens moet zijn, in cm.`, antw: d, dim: 'L', sig: sm(A, Pm, 2), eenheid: 'cm',
          valk: [[Pm.v / (lam * A.v * dT), 'Schrijf de formule goed om: <i>d</i> = λ<i>A</i>Δ<i>T</i>/<i>P</i>.']],
          uitleg: H.uitw([`λ = ${H.f(lam, 2)} W m⁻¹ K⁻¹, <i>A</i> = ${A.t} m²`, `Δ<i>T</i> = ${dT} K, <i>P</i> = ${Pm.t} W`], '<i>d</i>', [`<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> → <i>d</i> = λ<i>A</i>Δ<i>T</i>/<i>P</i>`, `<i>d</i> = ${H.f(lam, 2)} × ${A.t} × ${dT} / ${Pm.t} = ${H.f(d, 3)} m = ${H.f(d * 100, 3)} cm`]) }; } },
    { id: 'b-lam', titel: 'λ bepalen uit een meting', gen(H) {
        const lam = H.kies([0.15, 0.22, 0.6, 1.3, 0.08]), A = H.n(0.10, 0.50, 2), d = H.n(1.0, 4.0, 2), dT = H.int(10, 30), P = H.n(Pw(lam, A.v, dT, d.v * 1e-2), Pw(lam, A.v, dT, d.v * 1e-2), 2), l = P.v * d.v * 1e-2 / (A.v * dT);
        return { tekst: `Door een plaat van ${A.t} m² en ${d.t} cm dik gaat een warmtestroom van ${P.t} W. Het temperatuurverschil tussen de twee kanten is ${dT} °C.<br>Bereken de warmtegeleidingscoëfficiënt van de plaat.`, antw: l, dim: 'lam', sig: sm(A, d, P), eenheid: 'W m⁻¹ K⁻¹',
          valk: [[P.v * d.v / (A.v * dT), 'Reken cm om naar m.'], [P.v / (A.v * dT * d.v * 1e-2), 'Vermenigvuldig met <i>d</i>: λ = <i>Pd</i>/(<i>A</i>Δ<i>T</i>).']],
          uitleg: H.uitw([`<i>P</i> = ${P.t} W, <i>A</i> = ${A.t} m², <i>d</i> = ${H.f(d.v * 1e-2, d.s)} m, Δ<i>T</i> = ${dT} K`], 'λ', [`λ = <i>Pd</i>/(<i>A</i>Δ<i>T</i>) = ${P.t} × ${H.f(d.v * 1e-2, d.s)} / (${A.t} × ${dT}) = ${H.f(l, 3)} W m⁻¹ K⁻¹`]) }; } },
    { id: 'b-dT', titel: 'Temperatuurverschil uit de warmtestroom', gen(H) {
        const s = W.stof(H, 'MET', 'lam', ['aluminium', 'koper', 'ijzer', 'zink', 'lood']), A = H.n(1.0, 5.0, 2), d = H.n(2.0, 8.0, 2), P = H.n(50, 900, 2), dT = P.v * d.v * 1e-3 / (s.w.v * A.v * 1e-4);
        if (dT > 60 || dT < 0.5) return this.gen(H);
        return { tekst: `Door een bodem van ${s.naam} van ${A.t} cm² en ${d.t} mm dik gaat een warmtestroom van ${P.t} W.<br>Bereken het temperatuurverschil tussen de onder- en bovenkant van de bodem. Zoek λ op in ${s.tab}.`, antw: dT, dim: 'temp', sig: sm(A, d, P, s.w), eenheid: 'K',
          valk: [[P.v * d.v * 1e-3 / (s.w.v * A.v), 'Reken cm² om naar m² (1 cm² = 10⁻⁴ m²).']],
          uitleg: H.uitw([`<i>A</i> = ${A.t} cm² = ${H.f(A.v * 1e-4, A.s)} m², <i>d</i> = ${H.f(d.v * 1e-3, d.s)} m, <i>P</i> = ${P.t} W`, `λ = ${s.tekst}`], 'Δ<i>T</i>', [`Δ<i>T</i> = <i>Pd</i>/(λ<i>A</i>) = ${P.t} × ${H.f(d.v * 1e-3, d.s)} / (${s.w.t} × ${H.f(A.v * 1e-4, A.s)}) = ${H.f(dT, 3)} K`]) }; } },
    { id: 'b-E', titel: 'Warmteverlies in een etmaal', gen(H) {
        const P = H.n(100, 900, 2), uur = H.kies([8, 12, 24]), E = P.v * uur * 3600;
        return { tekst: `Door de muren van een kamer gaat gemiddeld een warmtestroom van ${P.t} W naar buiten.<br>Bereken hoeveel warmte er in ${uur} uur door de muren verloren gaat, in MJ.`, antw: E, dim: 'E', sig: P.s, eenheid: 'MJ',
          valk: [[P.v * uur, 'Reken de uren om naar seconden.'], [P.v * uur * 60, '1 uur is 3600 s.']],
          uitleg: H.uitw([`<i>P</i> = ${P.t} W, <i>t</i> = ${uur} h = ${H.f(uur * 3600, 3)} s`], '<i>E</i>', [`<i>E</i> = <i>Pt</i> = ${P.t} × ${uur * 3600} = ${H.f(E, 3)} J = ${H.f(E / 1e6, 3)} MJ`]) }; } },
    { id: 'b-verh', titel: 'Welke plaat isoleert het best?', gen(H) {
        const kandidaten = ['polystyreen', 'perspex', 'gips', 'glas', 'baksteen'];
        const k = []; while (k.length < 3) { const n = H.kies(kandidaten); if (!k.includes(n)) k.push(n); }
        const dik = k.map(() => H.kies([0.20, 0.50, 1.0, 2.0, 5.0])), q = k.map((n, i) => W.VAST[n].lam.v / (dik[i] * 1e-2));
        const best = q.indexOf(Math.min(...q)); if (q.filter(x => Math.abs(x - q[best]) / q[best] < 0.15).length > 1) return this.gen(H);
        const o = [k[best]].concat(k.filter((_, i) => i !== best));
        return { mc: true, v: `Je kunt kiezen uit drie isolatieplaten van dezelfde oppervlakte:<br>${k.map((n, i) => `• ${n}, ${fu(dik[i], dik[i] < 1 ? 2 : 1)} cm dik`).join('<br>')}<br><b>Welke plaat geeft de kleinste warmtestroom?</b> Zoek λ op in BiNaS tabel 10A.`, o,
          uitleg: 'De warmtestroom is evenredig met λ/<i>d</i>. ' + k.map((n, i) => `${n}: ${W.VAST[n].lam.t} / ${fu(dik[i] * 1e-2, 4)} = ${H.f(q[i], 2)} W m⁻² K⁻¹`).join('; ') + `. De kleinste waarde heeft ${k[best]}.` }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Geleiding op macro- en microniveau verklaren; isoleren.',
    items: [
    { id: 'u01', type: 'twee', v: 'Op een koude dag is het binnen 20 °C en buiten 5 °C.<br><b>Welke kant op gaat de warmte door de muur?</b>', o1: ['Naar buiten', 'Naar binnen', 'Geen kant op'], a1: 0,
      o2: ['Warmte gaat altijd van een hoge naar een lagere temperatuur', 'Kou stroomt altijd van een lage naar een hoge temperatuur', 'Warmte stijgt altijd op en gaat dus nooit door een muur', 'Muren houden warmte tegen'], a2: 0, uitleg: 'Warmte stroomt van warm (binnen) naar koud (buiten). Er stroomt geen ‘kou’.' },
    { id: 'u02', type: 'twee', v: 'Je vergelijkt platen polystyreen, perspex en gips van dezelfde dikte.<br><b>Welke plaat beperkt de warmtestroom het meest?</b>', o1: ['Polystyreen', 'Perspex', 'Gips'], a1: 0,
      o2: ['Die heeft de kleinste warmtegeleidingscoëfficiënt', 'Die heeft de kleinste dichtheid, en dat bepaalt de warmtestroom', 'Die heeft de grootste soortelijke warmte', 'Die is doorzichtig'], a2: 0, fb2: [null, 'Het gaat om λ (BiNaS 10A), niet om de dichtheid.', 'De soortelijke warmte gaat over opwarmen, niet over doorlaten.', 'Doorzichtigheid zegt niets over geleiding.'], uitleg: 'Bij gelijke dikte bepaalt λ de warmtestroom: polystyreen 0,08, gips 1,3 en perspex 1,9 W m⁻¹ K⁻¹.' },
    { id: 'u03', v: 'Waarom geleidt kwik stroom en warmte veel slechter dan de andere metalen in tabel 6.7?', o: ['Kwik is vloeibaar: de atomen zitten niet zo dicht op elkaar in een rooster', 'Kwikatomen hebben geen elektronen in hun buitenste schil die vrij kunnen zijn', 'Kwik is een zout: de ionen zitten vast in een ionrooster', 'Kwik is te zwaar'], a: 0, uitleg: 'In de vloeibare fase zijn de atomen niet netjes in een rooster geordend: trillingen worden slechter doorgegeven.' },
    { id: 'u04', type: 'twee', v: 'Een stuk vast keukenzout zit in een stroomkring.<br><b>Geleidt het zout stroom?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De ionen zitten vast in het ionrooster en er zijn geen vrije elektronen', 'Zout heeft net als een metaal vrije elektronen tussen de ionen', 'Zout bestaat uit moleculen', 'De ionen kunnen ook in de vaste stof vrij door het rooster bewegen'], a2: 0, uitleg: 'In de vaste fase zitten de ionen vast. Pas gesmolten of opgelost kunnen ze bewegen.' },
    { id: 'u05', type: 'twee', v: 'Waarom geleiden metalen warmte zo goed?<br><b>Kies de belangrijkste reden.</b>', o1: ['Door de geleidingselektronen', 'Door stroming van het metaal', 'Door straling'], a1: 0,
      o2: ['De vrije elektronen nemen hun energie mee van warm naar koud', 'De metaalionen verplaatsen zich door het rooster naar de koude kant', 'Metalen zenden aan de warme kant veel infrarode straling uit', 'Metalen zetten veel uit'], a2: 0, uitleg: 'Naast de trillende ionen spelen de geleidingselektronen een belangrijke rol: zij verplaatsen zich en nemen energie mee.' },
    { id: 'u06', v: 'Waarom zijn pannen vaak van aluminium en stroomdraden van koper?', o: ['Beide metalen geleiden warmte én stroom goed', 'Beide metalen isoleren goed en zijn dus veilig', 'Beide metalen hebben een kleine dichtheid', 'Ze roesten niet'], a: 0, uitleg: 'Aluminium en koper hebben een grote λ en een kleine soortelijke weerstand.' },
    { id: 'u07', type: 'twee', v: 'In een houten berging staat een kachel. Het wordt buiten kouder.<br><b>Moet de kachel dan meer vermogen leveren om binnen dezelfde temperatuur te houden?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Het temperatuurverschil wordt groter, dus de warmtestroom naar buiten ook', 'Hout geleidt warmte beter als het koud is, dus λ wordt een stuk groter', 'De kachel wordt minder warm', 'Er dringt meer kou door het hout naar binnen, en die verwarmt de kachel'], a2: 0, uitleg: '<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i>: grotere Δ<i>T</i> → grotere warmtestroom. De kachel moet die aanvullen.' },
    { id: 'u08', v: 'Bij dubbel glas zit een dun metaallaagje op het glas. Wat doet dat?', o: ['Het weerkaatst warmtestraling, zodat er minder warmte door straling verloren gaat', 'Het geleidt de warmte beter, zodat de zon de kamer sneller kan verwarmen', 'Het maakt het glas sterker', 'Het houdt de stroming tussen de twee glasplaten tegen'], a: 0, uitleg: 'Het laagje werkt als spiegel voor infrarode straling.' },
    { id: 'u09', v: 'Een beer gaat in winterslaap. Zijn lichaamstemperatuur daalt een paar graden. Waarom verliest hij dan minder warmte?', o: ['Het temperatuurverschil met de omgeving wordt kleiner', 'Zijn vacht wordt dikker doordat hij stil ligt', 'Hij zendt geen straling meer uit', 'Zijn warmtegeleidingscoëfficiënt λ wordt groter'], a: 0, uitleg: '<i>P</i> is recht evenredig met Δ<i>T</i>: een lagere lichaamstemperatuur geeft een kleinere warmtestroom.' },
    { id: 'u10', type: 'twee', v: 'Een muur bestaat uit twee lagen achter elkaar. Er is een constante warmtestroom.<br><b>Is de warmtestroom door de binnenste laag even groot als door de buitenste?</b>', o1: ['Ja', 'Nee, door de binnenste laag gaat meer'], a1: 0,
      o2: ['Anders zou er tussen de lagen warmte ophopen', 'De binnenste laag is altijd warmer', 'Elke laag heeft zijn eigen warmtestroom', 'De buitenste laag houdt de warmte tegen'], a2: 0, uitleg: 'Alle warmte die door de ene laag gaat, gaat ook door de andere: anders zou de temperatuur tussen de lagen blijven stijgen.' },
    { id: 'u11', type: 'twee', v: 'Een muur bestaat uit twee even dikke lagen A en B. Over laag A staat een groter temperatuurverschil dan over laag B.<br><b>Welke laag geleidt warmte het best?</b>', o1: ['Laag B', 'Laag A'], a1: 0,
      o2: ['Door beide gaat dezelfde warmtestroom; een goede geleider heeft daarvoor maar een klein Δ<i>T</i> nodig', 'Een groot temperatuurverschil betekent dat er in die laag veel warmte stroomt: een goede geleider', 'Laag A wordt het warmst', 'De laag aan de warme kant krijgt de meeste warmte en geleidt daardoor altijd het best'], a2: 0, uitleg: 'Gelijke <i>P</i> en <i>d</i>: λΔ<i>T</i> is gelijk. Kleinere Δ<i>T</i> → grotere λ.' },
    { id: 'u12', v: 'Waarom voelt een metalen deurklink kouder aan dan een houten deur, terwijl ze even warm zijn?', o: ['Metaal geleidt warmte veel beter, zodat het snel warmte van je hand afvoert', 'Metaal is echt kouder, doordat het ’s nachts sneller afkoelt dan een houten deur', 'Hout straalt warmte uit', 'Metaal heeft een grotere soortelijke warmte en houdt de kou langer vast'], a: 0, uitleg: 'Metaal heeft een veel grotere λ: je hand verliest er sneller warmte aan. Je voelt de warmtestroom, niet de temperatuur.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meerdere wanden, warmteweerstand (formule gegeven), U-waarde, kas, lagen achter elkaar en geleidingselektronen.',
    templates: [
    { id: 'g-berging', titel: 'Kan de kachel het bijhouden?', steun: ['b-Pstof'], gen(H) {
        const l = H.kies([3.0, 4.0]), b = H.kies([2.0, 2.5, 3.0]), h = 2.5, d = H.kies([2.0, 3.0]), Ti = 15, Tb = H.kies([5, 7, 9]), lam = 0.40;
        const Adak = l * b, Awand = 2 * (l * h + b * h), P = lam * (Adak + Awand) * (Ti - Tb) / (d * 1e-2);
        return { tekst: `Een houten berging is ${fu(l, 1)} m lang, ${fu(b, 1)} m breed en 2,5 m hoog. De wanden en het dak zijn ${fu(d, 1)} cm dik; λ<sub>hout</sub> = 0,40 W m⁻¹ K⁻¹. Binnen is het ${Ti} °C, buiten ${Tb} °C. Door de vloer gaat geen warmte verloren.<br>Bereken het vermogen dat een kachel moet leveren om het binnen ${Ti} °C te houden.`, antw: P, dim: 'P', sig: 2, eenheid: 'kW',
          valk: [[lam * Adak * (Ti - Tb) / (d * 1e-2), 'Tel ook de vier wanden mee.'], [lam * (Adak + Awand / 2) * (Ti - Tb) / (d * 1e-2), 'Er zijn vier wanden: twee van ' + fu(l, 1) + ' × 2,5 m en twee van ' + fu(b, 1) + ' × 2,5 m.']],
          uitleg: H.uitw([`<i>A</i><sub>dak</sub> = ${fu(l, 1)} × ${fu(b, 1)} = ${fu(Adak, 1)} m²`, `<i>A</i><sub>wanden</sub> = 2 × (${fu(l, 1)} × 2,5 + ${fu(b, 1)} × 2,5) = ${fu(Awand, 1)} m²`, `<i>d</i> = ${H.f(d * 1e-2, 2)} m, Δ<i>T</i> = ${Ti - Tb} K`], '<i>P</i>', [`<i>A</i><sub>totaal</sub> = ${fu(Adak + Awand, 1)} m²`, `<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = 0,40 × ${fu(Adak + Awand, 1)} × ${Ti - Tb} / ${H.f(d * 1e-2, 2)} = ${H.f(P, 3)} W`]) }; } },
    { id: 'g-R', titel: 'Warmteweerstand van een spouwmuur', steun: ['b-Pstof'], gen(H) {
        const d = H.kies([8.0, 10, 12]), A = H.n(10, 30, 2), Ti = 20, Tb = H.int(0, 12), lb = 0.75, ll = 0.22, lg = 1.3, R = d * 1e-2 * (1 / lb + 1 / ll + 1 / lg), P = A.v * (Ti - Tb) / R;
        return { tekst: `Een buitenmuur bestaat uit drie lagen van elk ${fu(d, d < 10 ? 1 : 0)} cm: baksteen (λ = 0,75 W m⁻¹ K⁻¹), een spouw met bewegende lucht (λ = 0,22 W m⁻¹ K⁻¹) en gips (λ = 1,3 W m⁻¹ K⁻¹). Voor elke laag geldt <i>R</i> = <i>d</i>/λ; de warmteweerstanden van lagen achter elkaar mag je optellen. Voor de warmtestroom geldt <i>P</i> = <i>A</i>Δ<i>T</i>/<i>R</i>.<br>De muur is ${A.t} m², binnen is het ${Ti} °C en buiten ${Tb} °C. Bereken de warmtestroom door de muur.`, antw: P, dim: 'P', sig: 2, eenheid: 'W',
          valk: [[A.v * (Ti - Tb) / (d * 1e-2 / lb), 'Tel de warmteweerstanden van alle drie de lagen op.'], [A.v * (Ti - Tb) / (d * (1 / lb + 1 / ll + 1 / lg)), 'Reken de dikte om naar m.']],
          uitleg: H.uitw([`<i>d</i> = ${H.f(d * 1e-2, 2)} m per laag, <i>A</i> = ${A.t} m², Δ<i>T</i> = ${Ti - Tb} K`], '<i>P</i>', [`<i>R</i> = ${H.f(d * 1e-2, 2)}/0,75 + ${H.f(d * 1e-2, 2)}/0,22 + ${H.f(d * 1e-2, 2)}/1,3 = ${H.f(R, 3)} m² K W⁻¹`, `<i>P</i> = <i>A</i>Δ<i>T</i>/<i>R</i> = ${A.t} × ${Ti - Tb} / ${H.f(R, 3)} = ${H.f(P, 3)} W`]) }; } },
    { id: 'g-spouw', titel: 'Spouw vullen met isolatie', steun: ['b-Pstof'], gen(H) {
        const d = 8.0e-2, Ri = H.kies([1.5, 2.0, 2.5, 3.0]), R0 = d / 0.75 + d / 0.22 + d / 1.3, R1 = d / 0.75 + Ri + d / 1.3, af = (1 - R0 / R1) * 100;
        return { tekst: `Een muur bestaat uit baksteen (8,0 cm, λ = 0,75), een spouw met bewegende lucht (8,0 cm, λ = 0,22) en gips (8,0 cm, λ = 1,3), alle λ in W m⁻¹ K⁻¹. Voor elke laag is <i>R</i> = <i>d</i>/λ, en de <i>R</i>'s mag je optellen; <i>P</i> = <i>A</i>Δ<i>T</i>/<i>R</i>.<br>De spouw wordt gevuld met isolatiemateriaal met <i>R</i> = ${fu(Ri, 2)} m² K W⁻¹ (dat vervangt de lucht). Bereken met hoeveel procent de warmtestroom afneemt.`, antw: af, dim: 'pct', sig: 2, eenheid: '%', marge: 0.02,
          valk: [[R0 / R1 * 100, 'Dat is wat er overblijft; de afname is 100% min dat.'], [(1 - R0 / (R0 + Ri)) * 100, 'De isolatie vervangt de lucht: haal <i>R</i> van de spouwlucht eraf.']],
          uitleg: H.uitw(['<i>A</i> en Δ<i>T</i> blijven gelijk, dus <i>P</i> is omgekeerd evenredig met <i>R</i>'], 'afname van <i>P</i> in %', [`<i>R</i><sub>oud</sub> = 0,080/0,75 + 0,080/0,22 + 0,080/1,3 = ${H.f(R0, 3)} m² K W⁻¹`, `<i>R</i><sub>nieuw</sub> = 0,080/0,75 + ${fu(Ri, 2)} + 0,080/1,3 = ${H.f(R1, 3)} m² K W⁻¹`, `<i>P</i><sub>nieuw</sub>/<i>P</i><sub>oud</sub> = ${H.f(R0, 3)} / ${H.f(R1, 3)} = ${H.f(R0 / R1, 3)} → afname ${H.f(af, 3)}%`]) }; } },
    { id: 'g-U', titel: 'Dubbel of drievoudig glas terugverdienen', steun: ['b-E'], gen(H) {
        const A = H.n(0.8, 3.0, 2), U1 = 5.7, U2 = H.kies([0.5, 0.7, 1.1]), dT = 10, prijs = H.kies([0.20, 0.25, 0.30]), kosten = H.kies([60, 100, 150, 200]);
        const dP = (U1 - U2) * A.v * dT, E = kosten / prijs * 3.6e6, t = E / dP / 86400;
        return { tekst: `Voor ramen geldt <i>P</i> = <i>U</i>·<i>A</i>·Δ<i>T</i>, met <i>U</i> de U-waarde in W m⁻² K⁻¹. Enkel glas heeft <i>U</i> = 5,7 en het nieuwe glas <i>U</i> = ${fu(U2, 1)} W m⁻² K⁻¹. Een raam van ${A.t} m² wordt vervangen; dat kost € ${kosten}. Neem een gemiddeld temperatuurverschil van 10 °C, en 1 kWh kost € ${fu(prijs, 2)}.<br>Bereken na hoeveel dagen de besparing de kosten heeft terugverdiend.`, antw: t * 86400, dim: 't', sig: 2, eenheid: 'dag',
          valk: [[E / ((U1) * A.v * dT), 'Gebruik het verschil in warmtestroom tussen het oude en het nieuwe glas.']],
          uitleg: H.uitw([`<i>A</i> = ${A.t} m², Δ<i>T</i> = 10 K`, `kosten € ${kosten}, 1 kWh = € ${fu(prijs, 2)}`], '<i>t</i> in dagen', [`Δ<i>P</i> = (5,7 − ${fu(U2, 1)}) × ${A.t} × 10 = ${H.f(dP, 3)} W`, `<i>E</i> = ${kosten} / ${fu(prijs, 2)} = ${H.f(kosten / prijs, 3)} kWh = ${H.f(E, 3)} J`, `<i>t</i> = <i>E</i>/Δ<i>P</i> = ${H.f(E / dP, 3)} s = ${H.f(t, 3)} dagen`]) }; } },
    { id: 'g-kas', titel: 'Temperatuur in een glazen kas', steun: ['b-dT'], gen(H) {
        const l = H.kies([1.2, 1.5, 2.0]), b = H.kies([0.80, 1.0]), h = H.kies([0.60, 0.80]), d = H.kies([4.0, 6.0]), P = H.kies([200, 300, 400]), Tb = H.kies([5.0, 7.0, 10.0]);
        const A = l * b + 2 * l * h + 2 * b * h, dT = P * d * 1e-3 / (0.93 * A), Tk = Tb + dT;
        return { tekst: `Een kleine glazen kas is ${fu(l, 1)} m lang, ${fu(b, 2)} m breed en ${fu(h, 2)} m hoog. Het dak en de vier wanden zijn van glas van ${fu(d, 1)} mm dik; door de bodem gaat geen warmte verloren. Een kacheltje van ${P} W verwarmt de kas; buiten is het ${fu(Tb, 1)} °C.<br>Bereken de temperatuur in de kas als die constant is geworden. Zoek λ van glas op in BiNaS tabel 10A.`, antw: Tk, dim: 'tC', sig: 2, eenheid: '°C', marge: 0.02,
          valk: [[dT, 'Dat is het temperatuurverschil; tel de buitentemperatuur erbij op.'], [Tb + P * d * 1e-3 / (0.93 * l * b), 'Tel ook de vier wanden mee.']],
          uitleg: H.uitw([`<i>A</i> = ${fu(l, 1)} × ${fu(b, 2)} + 2 × ${fu(l, 1)} × ${fu(h, 2)} + 2 × ${fu(b, 2)} × ${fu(h, 2)} = ${H.f(A, 3)} m²`, `<i>d</i> = ${H.f(d * 1e-3, 2)} m, λ = 0,93 W m⁻¹ K⁻¹, <i>P</i> = ${P} W`], '<i>T</i><sub>kas</sub>', ['Constante temperatuur: de warmtestroom door het glas = vermogen kachel', `Δ<i>T</i> = <i>Pd</i>/(λ<i>A</i>) = ${P} × ${H.f(d * 1e-3, 2)} / (0,93 × ${H.f(A, 3)}) = ${H.f(dT, 3)} K`, `<i>T</i><sub>kas</sub> = ${fu(Tb, 1)} + ${H.f(dT, 3)} = ${H.f(Tk, 3)} °C`]) }; } },
    { id: 'g-lagen', titel: 'Twee lagen achter elkaar', steun: ['b-lam'], gen(H) {
        const lp = 0.035, Ti = H.kies([22, 25]), Tm = H.kies([16, 18]), Tb = H.kies([2, 4, 6]), lA = lp * (Ti - Tm) / (Tm - Tb);
        return { tekst: `Een wand bestaat uit twee even dikke lagen. Laag 1 is van polystyreenschuim met λ = 0,035 W m⁻¹ K⁻¹, laag 2 van een onbekende stof. Binnen is het ${Ti} °C, tussen de lagen ${Tm} °C en buiten ${Tb} °C. De warmtestroom is constant.<br>Bereken λ van de onbekende stof.`, antw: lA, dim: 'lam', sig: 2, eenheid: 'W m⁻¹ K⁻¹',
          valk: [[lp * (Tm - Tb) / (Ti - Tm), 'Je hebt de temperatuurverschillen omgedraaid: de stof met het kleinste Δ<i>T</i> geleidt het best.']],
          uitleg: H.uitw([`Δ<i>T</i><sub>1</sub> = ${Ti} − ${Tm} = ${Ti - Tm} K, Δ<i>T</i><sub>2</sub> = ${Tm} − ${Tb} = ${Tm - Tb} K`, 'λ<sub>1</sub> = 0,035 W m⁻¹ K⁻¹, <i>A</i> en <i>d</i> gelijk'], 'λ<sub>2</sub>', ['<i>P</i><sub>1</sub> = <i>P</i><sub>2</sub> → λ<sub>1</sub>Δ<i>T</i><sub>1</sub> = λ<sub>2</sub>Δ<i>T</i><sub>2</sub>', `λ<sub>2</sub> = 0,035 × ${Ti - Tm} / ${Tm - Tb} = ${H.f(lA, 3)} W m⁻¹ K⁻¹`]) }; } },
    /* VWO-EXTRA */
    { id: 'g-elek', titel: 'Geleidingselektronen per cm³', steun: ['b-E'], gen(H) {
        const k = H.kies([['magnesium', 24.3, 2], ['aluminium', 27.0, 3], ['koper', 63.5, 1], ['natrium', 23.0, 1], ['zink', 65.4, 2]]), rho = { magnesium: 1.74e3, aluminium: 2.70e3, koper: 8.96e3, natrium: 0.97e3, zink: 7.2e3 }[k[0]];
        const V = k[1] * 1e-3 / rho, n = W.NA / V * 1e-6 * k[2];
        return { tekst: `${k[1].toString().replace('.', ',')} g ${k[0]} bevat 6,02·10²³ atomen. Elk atoom levert ${k[2]} geleidingselektron${k[2] > 1 ? 'en' : ''}. De dichtheid van ${k[0]} is ${H.f(rho / 1e3, 3)}·10³ kg m⁻³ (BiNaS tabel 8).<br>Bereken het aantal geleidingselektronen per cm³.`, antw: n, dim: '-', sig: 3,
          valk: [[W.NA / V * k[2], 'Reken per cm³: 1 cm³ = 10⁻⁶ m³.'], [W.NA / V * 1e-6, 'Elk atoom levert ' + k[2] + ' elektronen.']],
          uitleg: H.uitw([`<i>m</i> = ${H.f(k[1] * 1e-3, 3)} kg bevat 6,02·10²³ atomen`, `ρ = ${H.f(rho, 3)} kg m⁻³, ${k[2]} elektron(en) per atoom`], 'aantal per cm³', [`<i>V</i> = <i>m</i>/ρ = ${H.f(V, 4)} m³ = ${H.f(V * 1e6, 4)} cm³`, `atomen per cm³ = 6,02·10²³ / ${H.f(V * 1e6, 4)} = ${H.f(W.NA / (V * 1e6), 4)}`, `elektronen per cm³ = ${k[2]} × ${H.f(W.NA / (V * 1e6), 4)} = ${H.f(n, 4)}`]) }; } },
    { id: 'g-vet', titel: 'Vet verbranden in de winterslaap', steun: ['b-E'], gen(H) {
        const P = H.n(150, 400, 2), dagen = H.kies([90, 100, 120, 150]), Ev = 33e6, m = P.v * dagen * 86400 / Ev;
        return { tekst: `Een beer verliest tijdens zijn winterslaap gemiddeld ${P.t} W aan warmte. Die warmte komt uit het verbranden van vet: 1 kg vet levert 33 MJ.<br>Bereken hoeveel kg vet de beer in ${dagen} dagen verbrandt.`, antw: m, dim: 'm', sig: 2, eenheid: 'kg',
          valk: [[P.v * dagen * 24 / Ev, 'Reken de dagen om naar seconden.'], [P.v * dagen * 86400 / 33, 'Reken MJ om naar J.']],
          uitleg: H.uitw([`<i>P</i> = ${P.t} W, <i>t</i> = ${dagen} × 24 × 3600 = ${H.f(dagen * 86400, 3)} s`, '33 MJ per kg vet'], '<i>m</i><sub>vet</sub>', [`<i>E</i> = <i>Pt</i> = ${P.t} × ${H.f(dagen * 86400, 3)} = ${H.f(P.v * dagen * 86400, 3)} J`, `<i>m</i> = ${H.f(P.v * dagen * 86400, 3)} / 33·10⁶ = ${H.f(m, 3)} kg`]) }; } },
    { id: 'g-vacht', titel: 'Vetlaag of vacht?', steun: ['b-lam'], gen(H) {
        const dv = H.kies([2.0, 3.0]), dh = H.kies([6.0, 7.0, 8.0]), Ti = 37, Tm = H.kies([35.0, 35.6, 36.0]), Tb = H.kies([0, 5, 10]), r = (Ti - Tm) / dv, q = (Tm - Tb) / dh, verh = q / r;
        return { tekst: `Een dier heeft onder zijn huid een vetlaag van ${fu(dv, 1)} mm en daarbuiten een vacht van ${fu(dh, 1)} mm. Binnen in het lichaam is het ${Ti} °C, tussen vet en vacht ${fu(Tm, 1)} °C en buiten ${Tb} °C. De warmtestroom door het vet is even groot als door de vacht (zelfde oppervlakte).<br>Bereken hoeveel keer zo groot λ<sub>vet</sub> is als λ<sub>vacht</sub>.`, antw: verh, dim: '-', sig: 2,
          valk: [[1 / verh, 'Je hebt de verhouding omgekeerd.'], [(Tm - Tb) / (Ti - Tm), 'Houd rekening met de verschillende diktes.']],
          uitleg: H.uitw([`vet: <i>d</i> = ${fu(dv, 1)} mm, Δ<i>T</i> = ${fu(Ti - Tm, 1)} K`, `vacht: <i>d</i> = ${fu(dh, 1)} mm, Δ<i>T</i> = ${fu(Tm - Tb, 1)} K`], 'λ<sub>vet</sub>/λ<sub>vacht</sub>', ['<i>P</i><sub>vet</sub> = <i>P</i><sub>vacht</sub> → λ<sub>vet</sub>Δ<i>T</i><sub>vet</sub>/<i>d</i><sub>vet</sub> = λ<sub>vacht</sub>Δ<i>T</i><sub>vacht</sub>/<i>d</i><sub>vacht</sub>', `λ<sub>vet</sub>/λ<sub>vacht</sub> = (${fu(Tm - Tb, 1)}/${fu(dh, 1)}) / (${fu(Ti - Tm, 1)}/${fu(dv, 1)}) = ${H.f(verh, 3)}`]) }; } }
    /* /VWO-EXTRA */
  ]}
  ]
};
W.schoon(window.OEFENSETS['v4h6-3']);
})();
