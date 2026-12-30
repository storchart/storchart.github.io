/* Individueel oefenen – HAVO 5 · H10 Straling en het menselijk lichaam · §10.3 Echografie en röntgendiagnostiek
   Bron: Polaris natuurkunde havo 5, blz. 138–143, opgaven 23–36 en Toets A (bij de tandarts).
   Theorie zonder formules; in het rekenwerk (keuze Sjoerd 9 dec 2026): echo-afstand met s = vt (heen en terug), golflengte van ultrageluid,
   halveringsdikte en contrast (basis: hele aantallen halveringsdiktes, gevorderd ook niet-geheel). Het mAs-getal niet.
   BiNaS zoeken leerlingen zelf op: 15A (geluidssnelheid), 28F (halveringsdikte). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, D = window.H5H10;
const vg = x => D.VGEL[x], VT = Object.keys(D.VGEL);
const ET = ['0,05', '0,1', '1,0', '2,0', '5,0', '10'];
/* halveringsdikte uit BiNaS 28F; alleen combinaties die bij röntgen- of γ-straling in het lichaam passen */
const DHK = [['bot', 0], ['bot', 1], ['water', 0], ['water', 1], ['aluminium', 1], ['lood', 2], ['beton', 2], ['water', 2], ['bot', 2]];
const dhv = (st, i) => D.DH[st][i];
const fp = x => K.g(x);
/* echo-diagram: pieken bij de gegeven tijden (µs) */
function echoFig(H, tijden, tmax) {
  const W = 520, Hh = 200, L = 40, R = 500, B = 160, T = 20, X = t => L + t / tmax * (R - L);
  let g = '';
  for (let t = 0; t <= tmax + 1e-9; t += tmax / 20) { const x = X(t), k = Math.round(t / (tmax / 20)); g += `<line x1="${x}" x2="${x}" y1="${T}" y2="${B}" stroke="${k % 5 ? '#e6eaf0' : '#b8c2cf'}"/>`; if (k % 5 === 0) g += `<text x="${x}" y="${B + 18}" font-size="12" text-anchor="middle">${K.g(t).replace(/,0$/, '')}</text>`; }
  let p = `M${X(0)},${B}`; const pk = [[0, 120]].concat(tijden.map((t, i) => [t, 90 - i * 15]));
  for (let k = 0; k <= 600; k++) { const t = tmax * k / 600; let y = 0; pk.forEach(([t0, h]) => { const d = (t - t0) / (tmax / 120); y += h * Math.exp(-d * d) * Math.abs(Math.cos(d * 3)); }); p += ` L${X(t)},${B - Math.min(y, 130)}`; }
  return `<svg viewBox="0 0 ${W} ${Hh + 10}" width="${W}">${g}<line x1="${L}" x2="${R}" y1="${B}" y2="${B}" stroke="#333"/><line x1="${L}" x2="${L}" y1="${T}" y2="${B}" stroke="#333"/><path d="${p}" fill="none" stroke="#d6336c" stroke-width="2"/><text x="${R}" y="${B - 6}" font-size="13" font-style="italic" text-anchor="end">t (µs)</text><text x="${L + 6}" y="${T + 12}" font-size="12" font-style="italic">signaal</text></svg>`;
}

window.OEFENSETS['h5h10-3'] = {
  titel: '§10.3 Echografie en röntgendiagnostiek',
  boek: 'Polaris havo 5, §10.3 (blz. 138–139)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Diagnostiek, echografie met ultrageluid, de transducer, röntgenopnames en de CT-scan.',
    items: [
    { id: 't01', v: 'Wat is diagnostiek?', o: ['Onderzoek om de oorzaak van een ziekte vast te stellen', 'Behandeling om een tumor te laten verdwijnen', 'Het maken van medicijnen', 'Maatregelen om je tegen straling te beschermen'], a: 0, fb: [null, 'Dat is therapie.', 'Nee.', 'Nee.'], uitleg: 'Bij diagnostiek willen artsen in het lichaam kunnen kijken.' },
    { id: 't02', v: 'Waarvan maakt echografie gebruik?', o: ['Ultrageluid', 'Röntgenstraling', 'Gammastraling', 'Infrarode straling'], a: 0, uitleg: 'Echografie: ultrageluid, geen EM-straling.' },
    { id: 't03', v: 'Wat is ultrageluid?', o: ['Geluid met een frequentie boven 20 kHz', 'Geluid met een frequentie onder 20 Hz', 'Heel hard geluid', 'EM-straling met een hoge frequentie'], a: 0, fb: [null, 'Dat is infrageluid.', 'Het gaat om de frequentie, niet de geluidssterkte.', 'Het is geluid, geen EM-straling.'], uitleg: 'Boven de gehoorgrens (20 kHz): niet hoorbaar.' },
    { id: 't04', v: 'Waardoor ontstaat een echo bij echografie?', o: ['Op het grensvlak tussen twee stoffen kaatst een deel van het geluid terug', 'Het geluid wordt in het weefsel geabsorbeerd en komt later weer vrij', 'Het weefsel gaat meetrillen en zendt daarna zelf geluid uit', 'Het geluid wordt omgezet in licht'], a: 0, uitleg: 'Verschillende stoffen hebben verschillende voortplantingssnelheden; bij elk grensvlak kaatst een deel terug.' },
    { id: 't05', v: 'Wat doet een transducer?', o: ['Hij zendt ultrageluid uit en ontvangt de echo\'s', 'Hij zendt röntgenstraling uit en ontvangt de rest', 'Hij verwarmt het weefsel en meet de temperatuur', 'Hij maakt de foto zwart'], a: 0, uitleg: 'Figuur 10.6: de transducer wordt op de huid gedrukt.' },
    { id: 't06', v: 'Wat gebruikt het echoapparaat om de afstand tot een grensvlak te bepalen?', o: ['De tijd tussen het uitzenden van de golf en het ontvangen van de echo', 'Het verschil in frequentie tussen de uitgezonden golf en de echo', 'De kleur van het weefsel', 'De intensiteit van de straling die door het weefsel wordt doorgelaten'], a: 0, uitleg: 'Met de geluidssnelheid in het weefsel volgt de afstand (heen en terug).' },
    { id: 't07', v: 'Wie stelt bij echografie uit alle echo\'s een beeld samen?', o: ['Een computer', 'De transducer zelf', 'De fotografische plaat', 'De arts met de hand'], a: 0, uitleg: 'De computer berekent uit alle echotijden een beeld.' },
    { id: 't08', v: 'Waar hangt het af van hoeveel röntgenstraling een weefsel absorbeert?', o: ['Van de frequentie van de straling en de dichtheid van het weefsel', 'Van de kleur van het weefsel en de hoeveelheid licht op de huid', 'Alleen van de temperatuur', 'Van de geluidssnelheid in het weefsel en de frequentie van de echo'], a: 0, uitleg: 'Hoe dichter het weefsel, hoe meer absorptie.' },
    { id: 't09', v: 'Welk weefsel absorbeert de meeste röntgenstraling?', o: ['Bot', 'Spieren', 'Vet', 'Longweefsel'], a: 0, uitleg: 'Bot heeft de grootste dichtheid.' },
    { id: 't10', v: 'Hoe zie je bot op een röntgenopname?', o: ['Licht', 'Donker', 'Onzichtbaar', 'Rood'], a: 0, fb: [null, 'Waar veel straling doorgaat, wordt de plaat zwart.', 'Bot houdt juist veel tegen.', 'Nee.'], uitleg: 'Straling die doorgaat maakt de plaat zwart; bot houdt veel tegen en is dus licht.' },
    { id: 't11', v: 'Wat betekent CT?', o: ['Computertomografie', 'Contrasttechniek', 'Celtherapie', 'Computer-transducer'], a: 0, uitleg: 'Bij een CT-scan wordt het lichaam plakje voor plakje gescand met röntgenstraling.' },
    { id: 't12', v: 'Hoe werkt een CT-scan?', o: ['Een röntgenbuis draait rond het lichaam; detectoren aan de andere kant meten de doorgelaten straling', 'Een transducer draait rond het lichaam; de computer maakt uit de teruggekaatste golven een beeld', 'De patiënt krijgt een radioactieve stof toegediend; detectoren rondom meten de straling die vrijkomt', 'Er wordt één röntgenfoto van voren gemaakt'], a: 0, fb: [null, 'Dat is echografie.', 'Dat is nucleaire diagnostiek (§10.4).', 'Dat is een gewone röntgenfoto.'], uitleg: 'Figuur 10.8: uit metingen rondom berekent een computer de ligging van absorberende weefsels.' },
    { id: 't13', v: 'Wat is het voordeel van een CT-scan ten opzichte van een röntgenfoto?', o: ['Een veel gedetailleerder beeld', 'Minder straling', 'Er wordt geen röntgenstraling gebruikt', 'Het is goedkoper en sneller'], a: 0, uitleg: 'Meer detail, maar ook meer straling.' },
    { id: 't14', v: 'Wat is het nadeel van een CT-scan?', o: ['De patiënt ontvangt veel meer straling, bij de longen 50 tot 800 keer zoveel als bij een röntgenfoto', 'Het beeld is minder scherp dan dat van een röntgenfoto, waardoor kleine tumoren niet te zien zijn', 'Je ziet alleen zacht weefsel en geen botten, zodat er ook altijd een röntgenfoto nodig is', 'De patiënt hoort het ultrageluid'], a: 0, uitleg: 'CT-scan van de longen: 50–800 keer meer straling dan een röntgenfoto.' },
    { id: 't15', v: 'Welke beeldvormingstechniek gebruikt <b>geen</b> ioniserende straling?', o: ['Echografie', 'Röntgenfoto', 'CT-scan', 'Alle drie gebruiken ioniserende straling'], a: 0, uitleg: 'Echografie gebruikt geluid.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Echo: afstand en tijd met s = vt (heen en terug), golflengte van ultrageluid, doorgelaten straling na een geheel aantal halveringsdiktes. BiNaS 15A en 28F.',
    templates: [
    { id: 'b-diep', titel: 'Diepte van een grensvlak uit de echotijd', gen(H) {
        const st = H.kies(VT), v = vg(st), t = H.n(15, 180, 2), d = v * t.v * 1e-6 / 2;
        return { tekst: `Bij een echo zendt de transducer een puls ultrageluid uit in ${st}. De echo van een grensvlak komt na ${t.t} µs terug.<br>Bereken hoe diep het grensvlak ligt. Zoek de geluidssnelheid op in BiNaS tabel 15A.`, antw: d, dim: 'L', sig: 2, eenheid: 'cm',
          valk: [[2 * d, 'Het geluid gaat heen én terug: deel door 2.']],
          uitleg: H.uitw([`<i>t</i> = ${t.t} µs = ${t.t}·10⁻⁶ s`, `<i>v</i> = ${H.f(v, 3)} m s⁻¹ (${st}, BiNaS 15A)`], '<i>d</i>', [`<i>s</i> = <i>vt</i> = ${H.f(v, 3)} × ${t.t}·10⁻⁶ = ${H.f(2 * d, 3)} m`, `heen en terug: <i>d</i> = <i>s</i>/2 = ${H.f(d, 3)} m`]) }; } },
    { id: 'b-tijd', titel: 'Echotijd uit de diepte', gen(H) {
        const st = H.kies(VT), v = vg(st), d = H.n(1.0, 12, 2), t = 2 * d.v * 0.01 / v;
        return { tekst: `Een grensvlak ligt ${d.t} cm diep in ${st}.<br>Bereken na hoeveel tijd de transducer de echo ontvangt. Zoek de geluidssnelheid op in BiNaS tabel 15A.`, antw: t, dim: 't', sig: 2, eenheid: 'µs',
          valk: [[t / 2, 'Het geluid gaat heen én terug.']],
          uitleg: H.uitw([`<i>d</i> = ${d.t} cm, dus <i>s</i> = 2<i>d</i> = ${H.f(2 * d.v * 0.01, 2)} m`, `<i>v</i> = ${H.f(v, 3)} m s⁻¹ (BiNaS 15A)`], '<i>t</i>', [`<i>t</i> = <i>s</i>/<i>v</i> = ${H.f(2 * d.v * 0.01, 2)} / ${H.f(v, 3)} = ${H.f(t, 3)} s`]) }; } },
    { id: 'b-lam', titel: 'Golflengte van ultrageluid (opgave 30)', gen(H) {
        const st = H.kies(VT), v = vg(st), f = H.n(1.0, 15, 2), lam = v / (f.v * 1e6);
        return { tekst: `Een transducer zendt ultrageluid uit met een frequentie van ${f.t} MHz in ${st}.<br>Bereken de golflengte. Zoek de geluidssnelheid op in BiNaS tabel 15A.`, antw: lam, dim: 'L', sig: 2, eenheid: 'mm',
          valk: [[D.C / (f.v * 1e6), 'Ultrageluid is geluid: gebruik de geluidssnelheid, niet de lichtsnelheid.']],
          uitleg: H.uitw([`<i>f</i> = ${f.t} MHz = ${f.t}·10⁶ Hz`, `<i>v</i> = ${H.f(v, 3)} m s⁻¹ (BiNaS 15A)`], 'λ', [`<i>v</i> = <i>f</i>λ → λ = <i>v</i>/<i>f</i> = ${H.f(v, 3)} / ${f.t}·10⁶ = ${H.f(lam, 3)} m`]) }; } },
    { id: 'b-door', titel: 'Doorgelaten röntgenstraling (geheel aantal halveringsdiktes)', gen(H) {
        const [st, i] = H.kies(DHK), dh = dhv(st, i), n = H.int(1, 4), d = n * dh, eh = dh < 0.1 ? 'mm' : 'cm', f = eh === 'mm' ? 10 : 1;
        return { tekst: `Straling met een fotonenergie van ${ET[i]} MeV valt op een laag ${st} van ${fp(d * f)} ${eh}.<br>Bereken hoeveel procent van de straling wordt doorgelaten. Zoek de halveringsdikte op in BiNaS tabel 28F.`, antw: 100 / 2 ** n, dim: 'pct', sig: 3, eenheid: '%',
          valk: [[100 - 100 / 2 ** n, 'Dat is het percentage dat wordt tegengehouden.']],
          uitleg: H.uitw([`<i>d</i> = ${fp(d * f)} ${eh}`, `<i>d</i>½ = ${fp(dh)} cm (${st}, ${ET[i]} MeV, BiNaS 28F)`], 'percentage doorgelaten', [`<i>n</i> = <i>d</i>/<i>d</i>½ = ${fp(d)} / ${fp(dh)} = ${n}`, `doorgelaten = 100% × (½)${K.sup(n)} = ${K.g(100 / 2 ** n)}%`]) }; } },
    { id: 'b-lagen', titel: 'Straling door meerdere lagen (opgave 34)', gen(H) {
        const p = [H.int(5, 9) * 10, H.int(2, 6) * 10, H.int(90, 98)], door = p[0] * p[1] * p[2] / 1e4;
        return { tekst: `Röntgenstraling gaat door drie lagen. De eerste laag laat ${p[0]}% door, de tweede ${p[1]}% en de derde ${p[2]}%.<br>Bereken hoeveel procent van de straling door alle drie de lagen heen komt.`, antw: door, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[p[0] + p[1] + p[2] - 200, 'Percentages vermenigvuldig je, je trekt ze niet af.'], [100 - door, 'Dat is het percentage dat wordt tegengehouden.']],
          uitleg: H.uitw([`${p[0]}%, ${p[1]}% en ${p[2]}% doorgelaten`], 'percentage doorgelaten', [`${H.f(p[0] / 100, 2)} × ${H.f(p[1] / 100, 2)} × ${H.f(p[2] / 100, 2)} = ${H.f(door / 100, 3)}`, `doorgelaten: ${H.f(door, 3)}%`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Welke techniek kies je, waarom pulsen, waarom bot licht is op een foto, contrast en halveringsdikte, CT tegenover röntgenfoto.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een zwangere vrouw krijgt een echo en geen röntgenfoto.<br><b>Waarom?</b>', o1: ['Echografie is veiliger voor het kind', 'Een echo laat de botten scherper zien'], a1: 0,
      o2: ['Ultrageluid is niet ioniserend, röntgenstraling wel', 'Röntgenstraling kan niet door vruchtwater', 'Ultrageluid gaat sneller', 'Röntgenstraling heeft een kleinere frequentie'], a2: 0,
      fb1: [null, 'Een röntgenfoto is juist scherper; het gaat om de veiligheid.'], fb2: [null, 'Dat kan wel.', 'Nee: geluid is veel langzamer.', 'Andersom, en daar gaat het niet om.'], uitleg: 'Opgave 29: röntgenstraling ioniseert en kan cellen beschadigen.' },
    { id: 'u02', type: 'twee', v: 'De transducer zendt geen continu geluid uit, maar korte pulsen.<br><b>Waarom?</b>', o1: ['Om de echotijd te kunnen meten', 'Om het weefsel te laten afkoelen'], a1: 0,
      o2: ['Bij een korte puls weet je wanneer hij vertrok, zodat je de echo aan een vertrektijd kunt koppelen', 'Korte pulsen gaan sneller door weefsel dan continu geluid, zodat de echo eerder bij de transducer terug is', 'Continu geluid is hoorbaar', 'Pulsen worden beter door het weefsel geabsorbeerd, zodat er geen storende echo\'s meer terugkomen'], a2: 0,
      fb1: [null, 'Er is een meettechnische reden.'], fb2: [null, 'De snelheid hangt van het weefsel af.', 'Ultrageluid is nooit hoorbaar.', 'Absorptie is juist niet gewenst.'], uitleg: 'Opgave 24b.' },
    { id: 'u03', type: 'twee', v: 'Een tumor ligt achter het borstbeen.<br><b>Welke techniek is het meest geschikt om hem te zien?</b>', o1: ['Een CT-scan', 'Een gewone röntgenfoto'], a1: 0,
      o2: ['De röntgenbuis draait rond het lichaam, dus vanuit sommige hoeken ligt de tumor niet achter het bot', 'Een CT-scan gebruikt geen röntgenstraling maar geluid, en dat gaat makkelijker door het borstbeen', 'Bij een CT-scan is de fotonenergie zo groot dat het bot alle straling doorlaat en niet te zien is', 'Een röntgenfoto kan niet door bot'], a2: 0,
      fb1: [null, 'Op een gewone foto absorbeert het borstbeen de straling.'], fb2: [null, 'Wel.', 'Nee.', 'Een deel gaat er wel door, maar het borstbeen verbergt de tumor.'], uitleg: 'Opgave 25.' },
    { id: 'u04', type: 'twee', v: 'Op een röntgenfoto van een kies is een metalen apparaatje witter dan de kies.<br><b>Heeft het metaal een grotere of een kleinere halveringsdikte dan de kies?</b>', o1: ['Een kleinere', 'Een grotere'], a1: 0,
      o2: ['Witter betekent dat het meer straling absorbeert; dat hoort bij een kleinere halveringsdikte', 'Witter betekent dat het metaal meer straling doorlaat; dat hoort bij een grotere dikte', 'Witter betekent dat het meer straling absorbeert; dat hoort bij een grotere halveringsdikte', 'De kleur zegt niets over de halveringsdikte'], a2: 0,
      fb1: [null, 'Waar veel straling doorkomt, wordt de foto zwart.'], fb2: [null, 'Andersom.', 'Andersom.', 'Wel.'], uitleg: 'Opgave 26c.' },
    { id: 'u05', type: 'twee', v: 'Glazuur heeft een halveringsdikte van 0,24 mm, tandbeen 0,16 mm. Een tand is 1,92 mm dik.<br><b>Geeft dit veel contrast op de röntgenfoto?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Na 8 en 12 halveringen wordt bij allebei bijna niets meer doorgelaten: het verschil is heel klein', 'De halveringsdikte van glazuur is anderhalf keer zo groot, dus er is ook een groot verschil op de foto', 'Contrast hangt alleen af van de kleur', 'Tandbeen heeft een kleinere halveringsdikte en absorbeert dus niets, terwijl glazuur alles tegenhoudt'], a2: 0,
      fb1: [null, 'Reken uit hoeveel er doorkomt.'], fb2: [null, 'Dat zegt de leerling in de toets, maar het aantal halveringen telt.', 'Nee.', 'Tandbeen absorbeert juist het meest.'], uitleg: 'Toets A: het contrast hangt ook af van het aantal halveringen.' },
    { id: 'u06', type: 'twee', v: 'Bij een lagere fotonenergie is het verschil in halveringsdikte tussen twee weefsels groter.<br><b>Moet de energie omhoog of omlaag voor meer contrast?</b>', o1: ['Omlaag', 'Omhoog'], a1: 0,
      o2: ['Een groter verschil in halveringsdikte geeft een groter verschil in doorgelaten straling', 'Straling met een hogere energie gaat makkelijker door weefsel en geeft altijd een scherper beeld', 'De energie heeft geen invloed op het contrast', 'Bij een hogere energie wordt er meer geabsorbeerd, dus worden beide weefsels helemaal wit'], a2: 0,
      fb1: [null, 'Bij hogere energie lijken de weefsels meer op elkaar.'], fb2: [null, 'Nee.', 'Wel.', 'Nee: dan gaat juist meer door.'], uitleg: 'Toets A (bij de tandarts).' },
    { id: 'u07', type: 'twee', v: 'Een arts wil een rugwervel nauwkeurig en in de diepte bekijken.<br><b>Welke techniek kiest hij?</b>', o1: ['CT-scan', 'Echografie', 'Röntgenfoto'], a1: 0,
      o2: ['Een CT-scan geeft een gedetailleerd beeld in plakjes, ook in de diepte', 'Echografie geeft het beste beeld van botten, omdat bot het geluid doorlaat', 'Een röntgenfoto van voren laat ook zien hoe diep de wervel precies ligt', 'Een CT-scan gebruikt geen straling'], a2: 0,
      fb1: [null, 'Geluid dringt slecht door bot.', 'Een röntgenfoto geeft geen diepte.'], fb2: [null, 'Bot kaatst geluid bijna helemaal terug.', 'Een foto is 2D.', 'Wel: röntgenstraling.'], uitleg: 'Opgave 35c.' },
    { id: 'u08', v: 'Een blaas is te klein. <b>Welke techniek past het best?</b>', o: ['Echografie', 'Röntgenfoto', 'CT-scan', 'Gammacamera'], a: 0, uitleg: 'Opgave 35a: vocht en zacht weefsel → echo, zonder ioniserende straling.' },
    { id: 'u09', v: 'Waarom is tandvlees niet zichtbaar op een röntgenfoto van het gebit?', o: ['Zacht weefsel laat de röntgenstraling bijna helemaal door', 'Tandvlees absorbeert alle röntgenstraling die erop valt', 'Tandvlees is doorzichtig voor licht', 'Tandvlees kaatst de röntgenstraling terug naar de buis'], a: 0, uitleg: 'Opgave 26a.' },
    { id: 'u10', v: 'Waarom ontvangt een patiënt bij een CT-scan veel meer straling dan bij een röntgenfoto?', o: ['Er worden rondom het lichaam heel veel opnames gemaakt, plakje voor plakje', 'De röntgenfotonen van een CT-scan hebben veel meer energie dan die van een foto', 'Een CT-scan werkt met gammastraling in plaats van met röntgenstraling', 'De patiënt ligt dichter bij de bron'], a: 0, uitleg: 'Opgave 28a.' },
    { id: 'u11', v: 'Wat is <b>geen</b> verschil tussen röntgenstraling en ultrageluid?', o: ['Beide zijn golven met een frequentie en een golflengte', 'Röntgenstraling beweegt met de lichtsnelheid, ultrageluid met de geluidssnelheid', 'Röntgenstraling is ioniserend, ultrageluid niet', 'Röntgenstraling kan door vacuüm, ultrageluid niet'], a: 0, uitleg: 'Opgave 36c.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Dikte van een laag uit een echodiagram, tijdsverschil voor diepteverschil, contrast tussen weefsels, niet-geheel aantal halveringsdiktes.',
    templates: [
    { id: 'g-echo', titel: 'Dikte van een laag uit een echodiagram (opgave 36)', steun: ['b-diep'], gen(H) {
        const st = H.kies(VT), v = vg(st), t1 = H.int(4, 10) * 2, dt = H.int(3, 10) * 2, t2 = t1 + dt, d = v * dt * 1e-6 / 2, tmax = 40;
        return { tekst: `Het diagram toont het signaal van de transducer: de uitgezonden puls bij <i>t</i> = 0 en de echo's van de voor- en achterkant van een laag ${st}.<br>Bepaal de dikte van de laag. Zoek de geluidssnelheid op in BiNaS tabel 15A.`, fig: echoFig(H, [t1, t2], tmax), antw: d, dim: 'L', sig: 2, eenheid: 'mm', marge: 0.05,
          valk: [[2 * d, 'Heen en terug: deel door 2.'], [v * t2 * 1e-6 / 2, 'Dat is de diepte van de achterkant. Gebruik het tijdsverschil tussen de twee echo\'s.']],
          uitleg: H.uitw([`echo's bij ${t1} µs en ${t2} µs → Δ<i>t</i> = ${dt} µs`, `<i>v</i> = ${H.f(v, 3)} m s⁻¹ (BiNaS 15A)`], 'dikte <i>d</i>', [`<i>s</i> = <i>v</i>Δ<i>t</i> = ${H.f(v, 3)} × ${dt}·10⁻⁶ = ${H.f(2 * d, 3)} m`, `<i>d</i> = <i>s</i>/2 = ${H.f(d, 3)} m`, '<span class="let">Aflezen: je antwoord mag 5% afwijken.</span>']) }; } },
    { id: 'g-res', titel: 'Hoe klein is het tijdsverschil? (opgave 30b)', steun: ['b-tijd'], gen(H) {
        const st = H.kies(VT), v = vg(st), dd = H.kies([0.50, 1.0, 2.0]), dt = 2 * dd * 1e-3 / v;
        return { tekst: `Twee grensvlakken in ${st} liggen ${fp(dd)} mm achter elkaar.<br>Bereken hoe groot het verschil in echotijd is. Zoek de geluidssnelheid op in BiNaS tabel 15A.`, antw: dt, dim: 't', sig: 2, eenheid: 'µs',
          valk: [[dt / 2, 'Het extra stuk wordt heen én terug afgelegd.']],
          uitleg: H.uitw([`Δ<i>d</i> = ${fp(dd)} mm, extra weg = 2 × ${fp(dd)} = ${fp(2 * dd)} mm`, `<i>v</i> = ${H.f(v, 3)} m s⁻¹ (BiNaS 15A)`], 'Δ<i>t</i>', [`Δ<i>t</i> = ${H.f(2 * dd * 1e-3, 2)} / ${H.f(v, 3)} = ${H.f(dt, 3)} s`]) }; } },
    { id: 'g-contrast', titel: 'Verschil in doorgelaten straling (toets: bij de tandarts)', steun: ['b-door'], gen(H) {
        const p = H.kies([[0.24, 0.16, 1.92], [0.30, 0.20, 1.20], [0.25, 0.15, 1.50], [0.40, 0.25, 2.00]]), dA = H.kies([p[2], p[2] * 0.75]), nA = dA / p[0], nB = dA / p[1], IA = 100 * 0.5 ** nA, IB = 100 * 0.5 ** nB, ver = IA - IB;
        return { tekst: `Een tand is ${H.f(dA, 3)} mm dik. Voor de gebruikte röntgenstraling is de halveringsdikte van glazuur ${H.f(p[0], 2)} mm en van tandbeen ${H.f(p[1], 2)} mm.<br>Bereken het verschil (in procentpunt) tussen het percentage straling dat door ${H.f(dA, 3)} mm glazuur gaat en het percentage dat door ${H.f(dA, 3)} mm tandbeen gaat.`, antw: ver, dim: 'pct', sig: 2, eenheid: '%',
          uitleg: H.uitw([`<i>d</i> = ${H.f(dA, 3)} mm`, `<i>d</i>½: glazuur ${H.f(p[0], 2)} mm, tandbeen ${H.f(p[1], 2)} mm`], 'verschil in doorgelaten straling', [`glazuur: <i>n</i> = ${H.f(dA, 3)} / ${H.f(p[0], 2)} = ${H.f(nA, 3)} → 100 × (½)<sup>${H.f(nA, 3)}</sup> = ${H.f(IA, 3)}%`, `tandbeen: <i>n</i> = ${H.f(dA, 3)} / ${H.f(p[1], 2)} = ${H.f(nB, 3)} → 100 × (½)<sup>${H.f(nB, 3)}</sup> = ${H.f(IB, 3)}%`, `verschil: ${H.f(IA, 3)} − ${H.f(IB, 3)} = ${H.f(ver, 3)}%`]) }; } },
    { id: 'g-nietgeheel', titel: 'Doorgelaten straling bij een niet-geheel aantal halveringsdiktes', steun: ['b-door'], gen(H) {
        const [st, i] = H.kies(DHK), dh = dhv(st, i), n = H.r(0.6, 4.4), d = H.n(n * dh, n * dh, 2), nn = d.v / dh, I = 100 * 0.5 ** nn, eh = dh < 0.1 ? 'mm' : 'cm', f = eh === 'mm' ? 10 : 1;
        if (Math.abs(nn - Math.round(nn)) < 0.15) return this.gen(H);
        return { tekst: `Straling met een fotonenergie van ${ET[i]} MeV valt op een laag ${st} van ${H.f(d.v * f, 2)} ${eh}.<br>Bereken hoeveel procent van de straling wordt doorgelaten. Zoek de halveringsdikte op in BiNaS tabel 28F.`, antw: I, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[100 - I, 'Dat is het percentage dat wordt tegengehouden.']],
          uitleg: H.uitw([`<i>d</i> = ${H.f(d.v * f, 2)} ${eh}`, `<i>d</i>½ = ${fp(dh)} cm (BiNaS 28F)`], 'percentage doorgelaten', [`<i>n</i> = <i>d</i>/<i>d</i>½ = ${H.f(d.v, 2)} / ${fp(dh)} = ${H.f(nn, 3)}`, `doorgelaten = 100% × (½)<sup>${H.f(nn, 3)}</sup> = ${H.f(I, 3)}%`]) }; } },
    { id: 'g-bot', titel: 'Röntgenstraling door weefsel en bot', steun: ['b-door'], gen(H) {
        const i = H.kies([0, 1]), dw = D.DH.water[i], db = D.DH.bot[i], w = H.n(2.0, 8.0, 2), b = H.n(1.0, 4.0, 2), n = w.v / dw + b.v / db, I = 100 * 0.5 ** n;
        return { tekst: `Röntgenstraling met een fotonenergie van ${ET[i]} MeV gaat door een arm: in totaal ${w.t} cm zacht weefsel en ${b.t} cm bot. Zacht weefsel gedraagt zich voor röntgenstraling als water.<br>Bereken hoeveel procent van de straling door de arm komt. Zoek de halveringsdiktes op in BiNaS tabel 28F.`, antw: I, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[100 - I, 'Dat is het percentage dat wordt tegengehouden.']],
          uitleg: H.uitw([`weefsel (water): <i>d</i> = ${w.t} cm, <i>d</i>½ = ${fp(dw)} cm`, `bot: <i>d</i> = ${b.t} cm, <i>d</i>½ = ${fp(db)} cm (BiNaS 28F)`], 'percentage doorgelaten', [`<i>n</i> = ${w.t}/${fp(dw)} + ${b.t}/${fp(db)} = ${H.f(w.v / dw, 3)} + ${H.f(b.v / db, 3)} = ${H.f(n, 3)}`, `doorgelaten = 100% × (½)<sup>${H.f(n, 3)}</sup> = ${H.f(I, 3)}%`]) }; } }
  ]}
  ]
};
})();
