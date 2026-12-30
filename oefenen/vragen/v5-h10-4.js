/* Individueel oefenen – VWO 5 · H10 Magnetische velden · §10.4 Inductie
   Bron: Polaris natuurkunde vwo 5, blz. 150–155, opgaven 33–44. Gebruikt window.V5H10 (v5-h10-1.js).
   De theorie noemt alleen U_ind ∝ N en U_ind ∝ dΦ/dt; U_ind = N·ΔΦ/Δt staat alleen in gevorderd, met de formule in de vraag. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const D = window.V5H10;
const FU = 'Voor de (gemiddelde) inductiespanning geldt <i>U</i><sub>ind</sub> = <i>N</i>·ΔΦ/Δ<i>t</i>.';
/* (Φ,t)-diagram met rechte stukken; pts = [[t, Φ]] in ms en 10⁻⁴ Wb */
function fluxFig(H, pts) {
  return H.svgGrafiek({ x: { max: 8, stap: 0.5, elke: 2, lab: 't (ms)' }, y: { max: 8, stap: 0.5, elke: 2, lab: 'Φ (10⁻⁴ Wb)' }, lijnen: [pts] });
}
function fluxPunten(H) {
  const p = [[0, H.int(0, 8)]]; for (let t = 2; t <= 8; t += 2) { let y; do { y = H.int(0, 8); } while (Math.abs(y - p[p.length - 1][1]) > 6); p.push([t, y]); }
  if (p.every((q, i) => !i || q[1] === p[i - 1][1])) return fluxPunten(H);
  return p;
}
function kiesStuk(H, p) { const s = p.map((q, i) => i).filter(i => i > 0 && p[i][1] !== p[i - 1][1]); return H.kies(s); }

window.OEFENSETS['v5h10-4'] = {
  titel: '§10.4 Inductie',
  boek: 'Polaris vwo 5, §10.4 (blz. 150–151)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Inductie, inductiespanning en -stroom, magnetische flux, richting van de inductiestroom, dynamo en microfoon.',
    items: [
    { id: 't01', v: 'Wat is inductie?', o: ['Het opwekken van een elektrische spanning in een spoel door een veranderend magnetisch veld', 'Het opwekken van een magnetisch veld in een spoel door er een elektrische stroom door te sturen', 'Het magnetisch maken van ijzer door een magneet', 'Het afbuigen van een bewegend geladen deeltje in een magnetisch veld door de lorentzkracht'], a: 0, fb: [null, 'Dat is een elektromagneet.', 'Dat is magnetische influentie.', 'Dat is de lorentzkracht.'], uitleg: 'Een bewegende magneet bij een spoel wekt een spanning op: inductie.' },
    { id: 't02', v: 'Hoe heet de stroom die door inductie ontstaat als de kring gesloten is?', o: ['Inductiestroom', 'Inductiespanning', 'Kringstroom van de magneet', 'Lorentzstroom'], a: 0, uitleg: 'Inductiespanning; is de kring gesloten, dan loopt er een inductiestroom.' },
    { id: 't03', v: 'Wat is de magnetische flux Φ door een oppervlak?', o: ['Een maat voor het aantal veldlijnen door dat oppervlak', 'De sterkte van het magnetische veld in één punt daarvan', 'De kracht van het veld op een draad', 'De snelheid waarmee het veld in het oppervlak verandert'], a: 0, fb: [null, 'Dat is <i>B</i>.', 'Dat is de lorentzkracht.', 'Dat is ΔΦ/Δ<i>t</i>.'], uitleg: 'Φ is een maat voor het aantal veldlijnen door een oppervlak.' },
    { id: 't04', v: 'Wat is de eenheid van magnetische flux?', o: ['Weber (Wb)', 'Tesla (T)', 'Volt (V)', 'Henry (H)'], a: 0, uitleg: 'Φ in weber (Wb).' },
    { id: 't05', v: 'Met welke formule bereken je de flux?', o: ['Φ = <i>B</i><sub>⊥</sub>·<i>A</i>', 'Φ = <i>B</i>/<i>A</i>', 'Φ = <i>B</i>·<i>I</i>·<i>l</i>', 'Φ = <i>N</i>·<i>B</i>'], a: 0, uitleg: 'Φ = <i>B</i><sub>⊥</sub>·<i>A</i>: de component van <i>B</i> loodrecht op het oppervlak keer de oppervlakte.' },
    { id: 't06', v: 'Wat is <i>B</i><sub>⊥</sub> in Φ = <i>B</i><sub>⊥</sub><i>A</i>?', o: ['De component van de magnetische inductie loodrecht op het oppervlak', 'De component van de magnetische inductie evenwijdig aan het oppervlak', 'De totale magnetische inductie, ongeacht de stand van het oppervlak', 'De inductie van de aarde'], a: 0, uitleg: 'Alleen de component loodrecht op het oppervlak telt.' },
    { id: 't07', v: 'Een magneet ligt stil voor een spoel. Wordt er een spanning opgewekt?', o: ['Nee, alleen als de flux verandert', 'Ja, zolang de magneet er ligt', 'Ja, maar heel klein', 'Alleen als de spoel een ijzeren kern heeft'], a: 0, uitleg: 'Pas als de flux verandert, ontstaat er een inductiespanning.' },
    { id: 't08', v: 'Waarmee is de inductiespanning recht evenredig?', o: ['Met het aantal windingen en met de fluxverandering per seconde', 'Met de grootte van de flux en met het aantal windingen', 'Alleen met de sterkte van de magneet', 'Met de weerstand van de spoel en met de fluxverandering'], a: 0, fb: [null, 'Een grote, constante flux geeft geen spanning.', 'Ook windingen en snelheid tellen.', 'Nee.'], uitleg: '<i>U</i><sub>ind</sub> ∝ <i>N</i> en <i>U</i><sub>ind</sub> ∝ dΦ/d<i>t</i>.' },
    { id: 't09', v: 'Wat is de eenheid van de fluxverandering dΦ/d<i>t</i>?', o: ['Wb s⁻¹', 'Wb', 'T s⁻¹', 'V s'], a: 0, uitleg: 'Fluxverandering per seconde: Wb s⁻¹ (en dat is hetzelfde als V).' },
    { id: 't10', v: 'Een magneet valt door een spoel met een lampje. Waarom valt hij langzamer dan door een spoel zonder lampje (open kring)?', o: ['De inductiestroom wekt een tegenwerkend magnetisch veld op dat de magneet afremt', 'De gloeidraad van het lampje wordt zelf magnetisch en trekt de magneet aan', 'De spoel met lampje is zwaarder', 'Het lampje zet een deel van de zwaartekracht op de magneet om in licht en warmte'], a: 0, uitleg: 'Alleen in een gesloten kring loopt een inductiestroom, en die remt de magneet af.' },
    { id: 't11', v: 'De noordpool van een magneet nadert een spoel. Welke pool ontstaat aan die kant van de spoel?', o: ['Een noordpool', 'Een zuidpool', 'Geen pool', 'Dat hangt van de windingen af'], a: 0, uitleg: 'De inductiestroom werkt de beweging tegen: een noordpool stoot de naderende noordpool af.' },
    { id: 't12', v: 'Een magneet valt helemaal door een lange spoel met een lampje. Hoe vaak flitst het lampje?', o: ['Twee keer: bij het ingaan en bij het uitgaan', 'Eén keer, als de magneet in het midden is', 'Continu, zolang de magneet valt', 'Niet'], a: 0, uitleg: 'Als de magneet helemaal in de spoel zit, verandert de flux niet.' },
    { id: 't13', v: 'Welke energieomzetting vindt plaats bij het opwekken van een inductiestroom?', o: ['Bewegingsenergie → elektrische energie', 'Elektrische energie → bewegingsenergie', 'Magnetische energie → warmte', 'Chemische energie → elektrische energie'], a: 0, uitleg: 'Bijvoorbeeld in een dynamo of microfoon.' },
    { id: 't14', v: 'In een dynamo draait een winding in een homogeen magnetisch veld. Wanneer is de flux door de winding nul?', o: ['Als de winding evenwijdig aan de veldlijnen staat', 'Als de winding loodrecht op de veldlijnen staat', 'Als de stroom maximaal is', 'Nooit'], a: 0, uitleg: 'Evenwijdig: er gaan geen veldlijnen door de winding. Loodrecht: de flux is maximaal.' },
    { id: 't15', v: 'Waarom levert een dynamo een wisselspanning?', o: ['Tijdens het draaien neemt de flux afwisselend toe en af', 'De polen van de magneet wisselen bij elke omwenteling om', 'De sleepcontacten wisselen van plaats', 'De weerstand van het lampje wordt afwisselend groter en kleiner'], a: 0, uitleg: 'Toe- en afnemende flux → de spanning wisselt steeds van richting.' },
    { id: 't16', v: 'Hoe werkt een (dynamische) microfoon?', o: ['Een spoeltje trilt om een magneet; de flux verandert en er ontstaat een wisselspanning', 'Het geluid laadt een metalen plaatje op, dat zijn lading daarna aan de versterker afgeeft', 'De magneet zendt geluid uit', 'Het geluid drukt een draad in elkaar, waardoor zijn weerstand en de stroom veranderen'], a: 0, uitleg: 'Microfoon: trillend spoeltje → wisselspanning met dezelfde frequentie als het geluid.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Flux uitrekenen (Φ = B⊥A, ook schuin), fluxverandering per seconde, aflezen uit een (Φ,t)-diagram, toerental en frequentie, richting van de inductiestroom.',
    templates: [
    { id: 'b-flux', titel: 'Flux door een winding', gen(H) {
        const B = H.n(0.010, 0.50, 2), d = H.n(1.0, 9.0, 2), A = Math.PI * (d.v * 1e-2 / 2) ** 2, F = B.v * A;
        return { tekst: `Een cirkelvormige winding met een diameter van ${d.t} cm staat loodrecht op een homogeen magnetisch veld van ${B.t} T.<br>Bereken de magnetische flux door de winding.`, antw: F, dim: 'Phi', sig: 2, eenheid: 'Wb',
          valk: [[B.v * Math.PI * (d.v * 1e-2) ** 2, 'Gebruik de straal: <i>r</i> = <i>d</i>/2.'], [B.v * Math.PI * (d.v / 2) ** 2, 'Reken cm om naar m.']],
          uitleg: H.uitw([`<i>B</i> = ${B.t} T`, `<i>d</i> = ${d.t} cm → <i>r</i> = ${H.f(d.v * 1e-2 / 2, 2)} m`], 'Φ', [`<i>A</i> = π<i>r</i>² = ${H.f(A, 3)} m²`, `Φ = <i>BA</i> = ${B.t} × ${H.f(A, 3)} = ${H.f(F, 3)} Wb`]) }; } },
    { id: 'b-flux-schuin', titel: 'Flux bij schuine veldlijnen (opgave 33)', gen(H) {
        const B = H.n(0.050, 0.50, 2), a = H.n(5.0, 40, 2), b = H.n(5.0, 40, 2), al = H.kies([20, 25, 30, 35, 40, 45, 50, 60]), A = a.v * b.v * 1e-4, F = B.v * A * Math.cos(al * Math.PI / 180);
        return { tekst: `Een rechthoekige winding van ${a.t} cm bij ${b.t} cm staat in een homogeen magnetisch veld van ${B.t} T. De veldlijnen maken een hoek van ${al}° met de loodlijn op de winding (dus met <i>B</i><sub>⊥</sub>).<br>Bereken de flux door de winding.`, antw: F, dim: 'Phi', sig: 2, eenheid: 'mWb',
          valk: [[B.v * A * Math.sin(al * Math.PI / 180), 'De hoek is met de loodlijn gegeven: <i>B</i><sub>⊥</sub> = <i>B</i>·cos α.'], [B.v * A, 'Alleen de component loodrecht op het oppervlak telt.']],
          uitleg: H.uitw([`<i>B</i> = ${B.t} T, α = ${al}°`, `<i>A</i> = ${H.f(a.v * 1e-2, 2)} × ${H.f(b.v * 1e-2, 2)} = ${H.f(A, 3)} m²`], 'Φ', [`<i>B</i><sub>⊥</sub> = <i>B</i>·cos α = ${H.f(B.v * Math.cos(al * Math.PI / 180), 3)} T`, `Φ = <i>B</i><sub>⊥</sub><i>A</i> = ${H.f(F, 3)} Wb`]) }; } },
    { id: 'b-B-flux', titel: 'Magnetische inductie uit de flux', gen(H) {
        const F = H.n(0.50, 9.0, 2), A = H.n(10, 90, 2), B = F.v * 1e-3 / (A.v * 1e-4);
        return { tekst: `Door een winding met een oppervlakte van ${A.t} cm² gaat een flux van ${F.t} mWb. Het veld staat loodrecht op de winding.<br>Bereken de magnetische inductie.`, antw: B, dim: 'Bm', sig: 2, eenheid: 'T',
          valk: [[F.v * 1e-3 / (A.v * 1e-2), '1 cm² = 10⁻⁴ m², niet 10⁻² m².']],
          uitleg: H.uitw([`Φ = ${H.f(F.v * 1e-3, 2)} Wb`, `<i>A</i> = ${A.t} cm² = ${H.f(A.v * 1e-4, 2)} m²`], '<i>B</i>', [`<i>B</i> = Φ/<i>A</i> = ${H.f(F.v * 1e-3, 2)} / ${H.f(A.v * 1e-4, 2)} = ${H.f(B, 3)} T`]) }; } },
    { id: 'b-dPhi', titel: 'Gemiddelde fluxverandering per seconde', gen(H) {
        const F1 = H.n(1.0, 9.0, 2), f = H.r(0, 1) < 0.5 ? 0 : H.r(0.1, 0.6), F2 = f ? H.n(F1.v * f, F1.v * f, 2).v : 0, dt = H.n(0.020, 0.50, 2), r = Math.abs(F2 - F1.v) * 1e-4 / dt.v;
        return { tekst: `De flux door een spoel ${f ? `neemt in ${dt.t} s af van ${F1.t}·10⁻⁴ Wb tot ${H.f(F2, 2)}·10⁻⁴ Wb` : `verdwijnt in ${dt.t} s helemaal; eerst was hij ${F1.t}·10⁻⁴ Wb`}.<br>Bereken de grootte van de gemiddelde fluxverandering per seconde.`, antw: r, dim: 'dPhi', sig: 2, eenheid: 'Wb s⁻¹',
          valk: [[Math.abs(F2 - F1.v) * 1e-4 * dt.v, 'Delen door Δ<i>t</i>, niet vermenigvuldigen.']],
          uitleg: H.uitw([`Φ<sub>begin</sub> = ${F1.t}·10⁻⁴ Wb, Φ<sub>eind</sub> = ${H.f(F2, 2)}·10⁻⁴ Wb`, `Δ<i>t</i> = ${dt.t} s`], 'ΔΦ/Δ<i>t</i>', [`ΔΦ = ${H.f(Math.abs(F2 - F1.v) * 1e-4, 3)} Wb`, `ΔΦ/Δ<i>t</i> = ${H.f(Math.abs(F2 - F1.v) * 1e-4, 3)} / ${dt.t} = ${H.f(r, 3)} Wb s⁻¹`]) }; } },
    { id: 'b-grafiek', titel: 'Fluxverandering aflezen uit een diagram', gen(H) {
        const p = fluxPunten(H), i = kiesStuk(H, p), r = Math.abs(p[i][1] - p[i - 1][1]) * 1e-4 / 2e-3;
        return { tekst: `Het diagram toont de flux door een spoel als functie van de tijd.<br>Bepaal de grootte van de fluxverandering per seconde tussen <i>t</i> = ${p[i - 1][0]} ms en <i>t</i> = ${p[i][0]} ms.`, fig: fluxFig(H, p), antw: r, dim: 'dPhi', sig: 2, eenheid: 'Wb s⁻¹', marge: 0.03,
          valk: [[r * 1e3, 'Reken ms om naar s.'], [r / 10, 'Let op de factor 10⁻⁴ op de verticale as.']],
          uitleg: H.uitw([`Φ: van ${p[i - 1][1]}·10⁻⁴ Wb naar ${p[i][1]}·10⁻⁴ Wb`, `Δ<i>t</i> = 2 ms = 2·10⁻³ s`], 'ΔΦ/Δ<i>t</i>', [`ΔΦ = ${Math.abs(p[i][1] - p[i - 1][1])}·10⁻⁴ Wb`, `ΔΦ/Δ<i>t</i> = ${Math.abs(p[i][1] - p[i - 1][1])}·10⁻⁴ / 2·10⁻³ = ${H.f(r, 3)} Wb s⁻¹ (de helling van de grafiek)`]) }; } },
    { id: 'b-toeren', titel: 'Toerental van een generator (opgave 41)', gen(H) {
        const f = H.kies([25, 50, 60, 100, 120, 400]), tpm = f * 60;
        return { tekst: `Een generator met één draaiende magneet levert een wisselspanning van ${f} Hz. Per omwenteling van de magneet ontstaat één volledige trilling.<br>Bereken hoeveel toeren per minuut de magneet maakt.`, antw: tpm, dim: '-', sig: 2,
          valk: [[f, 'Dat is per seconde. Reken om naar per minuut.']],
          uitleg: H.uitw([`<i>f</i> = ${f} Hz = ${f} omwentelingen per seconde`], 'toeren per minuut', [`${f} × 60 = ${tpm} toeren per minuut`]) }; } },
    { id: 'b-lenz', titel: 'Richting van de inductiestroom: welke pool?', gen(H) {
        const kant = H.kies(['l', 'r']), pool = H.kies(['N', 'Z']), stil = H.r(0, 1) < 0.12, bew = H.kies(['naar', 'weg']), ander = pool === 'N' ? 'Z' : 'N';
        const kantTxt = kant === 'l' ? 'links' : 'rechts', naamP = p => p === 'N' ? 'Een noordpool' : 'Een zuidpool';
        if (stil) return { mc: true, v: `Een magneet ligt stil ${kantTxt} van een spoel met een lampje, met de ${pool === 'N' ? 'noordpool' : 'zuidpool'} naar de spoel.<br><b>Welke pool ontstaat er aan de ${kantTxt}kant van de spoel?</b>`, fig: D.svgSpoel({ magneet: { kant, pool, beweging: 'naar' } }).replace(/<line[^>]*stroke="#2b8a3e"[^>]*\/><text[^>]*>beweging<\/text>/, ''),
          o: ['Geen: er loopt geen inductiestroom', naamP(pool), naamP(ander), 'Afwisselend een noord- en een zuidpool'], uitleg: 'De flux verandert niet, dus er is geen inductiespanning en geen inductiestroom.' };
        const goed = bew === 'naar' ? pool : ander;
        return { mc: true, v: `De ${pool === 'N' ? 'noordpool' : 'zuidpool'} van een magneet ${bew === 'naar' ? 'nadert' : 'verwijdert zich van'} een spoel met een lampje (zie de tekening; de magneet is ${kantTxt}).<br><b>Welke pool ontstaat er door de inductiestroom aan de ${kantTxt}kant van de spoel?</b>`, fig: D.svgSpoel({ magneet: { kant, pool, beweging: bew } }),
          o: [naamP(goed), naamP(goed === 'N' ? 'Z' : 'N'), 'Geen: er loopt geen inductiestroom', 'Aan beide kanten een ' + (goed === 'N' ? 'noordpool' : 'zuidpool')],
          uitleg: `De inductiestroom werkt de beweging tegen. ${bew === 'naar' ? `De ${pool === 'N' ? 'noordpool' : 'zuidpool'} nadert, dus de spoel stoot af: aan die kant ontstaat ook een ${pool === 'N' ? 'noordpool' : 'zuidpool'}.` : `De ${pool === 'N' ? 'noordpool' : 'zuidpool'} gaat weg, dus de spoel trekt aan: aan die kant ontstaat een ${goed === 'N' ? 'noordpool' : 'zuidpool'}.`}` }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Behoud van energie, richting van de inductiestroom, magneet in een buis, inductiekookplaat, dynamo, microfoon, schudlamp, transformator.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een magneet beweegt naar een spoel met een lampje. Het lampje brandt.<br><b>Waar komt de elektrische energie vandaan?</b>', o1: ['Uit de bewegingsenergie van de magneet', 'Uit het magnetische veld, dat zwakker wordt'], a1: 0,
      o2: ['Behoud van energie: de inductiestroom remt de magneet af, dus kost het beweging', 'Een magneet levert energie zolang hij magnetisch is, en wordt daarbij langzaam zwakker', 'De spoel maakt nieuwe energie zodra er veldlijnen door de windingen gaan', 'Het lampje haalt energie uit de lucht'], a2: 0,
      fb1: [null, 'Een magneet raakt niet leeg door inductie.'], fb2: [null, 'Een stilliggende magneet levert niets.', 'Energie ontstaat niet uit het niets.', 'Nee.'], uitleg: 'Opgave 33a: zonder beweging geen spanning.' },
    { id: 'u02', type: 'twee', v: 'Je beweegt een magneet sneller naar een spoel toe.<br><b>Wat gebeurt er met de inductiestroom?</b>', o1: ['Die wordt groter', 'Die blijft gelijk', 'Die wordt kleiner'], a1: 0,
      o2: ['De flux verandert sneller, dus de inductiespanning is groter', 'Bij een hogere snelheid is de flux zelf groter, dus de stroom ook', 'De stroom hangt alleen van de magneet af', 'De beweging duurt korter, dus gaat er minder lading door de spoel'], a2: 0,
      fb1: [null, 'Wat gebeurt er met dΦ/d<i>t</i>?', 'Nee.'], fb2: [null, 'Het gaat om de verandering per seconde, niet om de flux zelf.', 'Ook de snelheid telt.', 'De spanning is juist groter, alleen korter.'], uitleg: 'Opgave 34e: <i>U</i><sub>ind</sub> ∝ dΦ/d<i>t</i>.' },
    { id: 'u03', type: 'twee', v: 'Een sterke magneet valt door een verticale koperen buis.<br><b>Valt hij even snel als een zwakke magneet?</b>', o1: ['Nee, langzamer', 'Ja', 'Nee, sneller'], a1: 0,
      o2: ['Een sterkere magneet geeft een grotere fluxverandering en dus grotere kringstromen die hem afremmen', 'Een sterke magneet is zwaarder, dus werkt er een grotere zwaartekracht op en valt hij juist sneller', 'Alle voorwerpen vallen even snel', 'Koper wordt door een sterke magneet aangetrokken, dus blijft hij tegen de wand van de buis hangen'], a2: 0,
      fb1: [null, 'In vacuüm wel, maar hier spelen kringstromen.', 'Hij wordt juist meer afgeremd.'], fb2: [null, 'Het gaat niet om de massa.', 'Niet als er een remmende kracht is.', 'Koper wordt niet aangetrokken door een stilstaande magneet.'], uitleg: 'Opgave 35c.' },
    { id: 'u04', type: 'twee', v: 'Je laat tegelijk magneten vallen door even grote buizen van pvc, aluminium en koper.<br><b>Welke magneet is het eerst beneden?</b>', o1: ['Die in de pvc-buis', 'Die in de koperen buis', 'Ze zijn tegelijk beneden'], a1: 0,
      o2: ['Pvc geleidt niet, dus er ontstaan geen kringstromen die afremmen', 'Koper heeft de kleinste soortelijke weerstand, dus de magneet valt daar het snelst', 'De buizen zijn even groot, dus de valtijd is gelijk', 'Pvc is het lichtst'], a2: 0,
      fb1: [null, 'In koper zijn de kringstromen juist het grootst.', 'Het materiaal maakt uit.'], fb2: [null, 'Kleine weerstand → grote kringstromen → sterke rem.', 'Nee.', 'De buis valt niet.'], uitleg: 'Opgave 35e: pvc het snelst, dan aluminium, koper het langzaamst.' },
    { id: 'u05', type: 'twee', v: 'Een magneet hangt vlak bij een metalen ring. Je trekt de magneet snel weg.<br><b>Wat doet de ring?</b>', o1: ['Hij beweegt mee naar de magneet toe', 'Hij beweegt van de magneet weg'], a1: 0,
      o2: ['De inductiestroom werkt de afname van de flux tegen: het veld van de ring trekt de magneet aan', 'De inductiestroom werkt het veld van de magneet altijd tegen: de ring wordt altijd afgestoten', 'De ring wordt door de magneet blijvend gemagnetiseerd en krijgt een eigen noord- en zuidpool', 'De ring wordt warm en zet uit'], a2: 0,
      fb1: [null, 'De flux neemt af; wat doet de inductiestroom daartegen?'], fb2: [null, 'Alleen bij een naderende magneet.', 'Nee.', 'Dat speelt geen rol.'], uitleg: 'Opgave 36c.' },
    { id: 'u06', type: 'twee', v: 'Een inductiekookplaat werkt niet goed met een koperen pan.<br><b>Hoe komt dat?</b>', o1: ['Koper versterkt het wisselende veld niet', 'Koper geleidt de wisselstroom niet goed'], a1: 0,
      o2: ['IJzer versterkt het veld, waardoor de fluxveranderingen en de kringstromen in de bodem veel groter zijn', 'Koper is te zwaar', 'Koper smelt al bij een lage temperatuur, dus schakelt de kookplaat het wisselende veld vanzelf uit', 'Koper stoot het wisselende veld helemaal af, zodat er geen veldlijnen in de bodem van de pan komen'], a2: 0,
      fb1: [null, 'Koper geleidt juist heel goed.'], fb2: [null, 'Massa speelt geen rol.', 'Nee.', 'Nee.'], uitleg: 'Opgave 37c.' },
    { id: 'u07', type: 'twee', v: 'In de grafiek van de flux van een draaiende winding is de flux op sommige momenten nul. Juist dan is de inductiespanning maximaal.<br><b>Hoe kan dat?</b>', o1: ['Dan verandert de flux het snelst', 'Dan is de flux zelf het grootst'], a1: 0,
      o2: ['De inductiespanning hangt af van de helling van de (Φ,<i>t</i>)-grafiek, niet van de flux zelf', 'De inductiespanning is maximaal omdat de weerstand van de winding bij flux nul ook nul is', 'Bij flux nul gaan er juist de meeste veldlijnen door de winding, dus is de spanning groot', 'De spanning is altijd maximaal bij de kleinste flux'], a2: 0,
      fb1: [null, 'De flux is dan juist nul.'], fb2: [null, 'De weerstand verandert niet.', 'Andersom: er gaan dan geen veldlijnen door.', 'Het gaat om de helling.'], uitleg: 'Opgave 38: de raaklijn is daar het steilst.' },
    { id: 'u08', type: 'twee', v: 'Een microfoon moet zoveel mogelijk spanning afgeven.<br><b>Wat helpt?</b>', o1: ['Een spoel met meer windingen en een sterkere magneet', 'Een spoel met minder windingen en een lichtere magneet'], a1: 0,
      o2: ['<i>U</i><sub>ind</sub> is evenredig met <i>N</i> en met de fluxverandering; een sterkere magneet geeft een grotere fluxverandering', 'Minder windingen geven een kleinere weerstand; volgens de wet van Ohm is de spanning dan juist groter', 'De spanning hangt alleen van het geluid af', 'Een zwakkere magneet remt het spoeltje minder af, zodat het sneller trilt en meer spanning afgeeft'], a2: 0,
      fb1: [null, '<i>U</i><sub>ind</sub> ∝ <i>N</i>.'], fb2: [null, 'Spanning is evenredig met <i>N</i>.', 'Ook de microfoon zelf telt.', 'Bij een microfoon trilt de spoel, niet de magneet.'], uitleg: 'Opgave 39b.' },
    { id: 'u09', type: 'twee', v: 'In een schudlamp gaat een magneet door een vaste spoel heen.<br><b>Krijg je bij één keer erdoor een positieve en een negatieve spanningspiek?</b>', o1: ['Ja', 'Nee, alleen een positieve'], a1: 0,
      o2: ['Bij het naderen neemt de flux toe en bij het weggaan neemt hij af: de spanning keert om', 'De magneet draait halverwege in de spoel om, zodat de andere pool voorop gaat: de spanning keert om', 'De spoel levert de positieve piek en de lamp levert daarna de negatieve piek weer terug', 'In het midden van de spoel is de flux nul'], a2: 0,
      fb1: [null, 'Wat doet de flux bij het weggaan?'], fb2: [null, 'De magneet draait niet.', 'Nee.', 'In het midden is de flux juist groot (maar constant).'], uitleg: 'Opgave 43a.' },
    { id: 'u10', type: 'twee', v: 'Je beweegt de magneet in een schudlamp twee keer zo langzaam door de spoel.<br><b>Wat gebeurt er met de spanningspiek?</b>', o1: ['Die wordt lager en duurt langer', 'Die wordt hoger en duurt korter', 'Die blijft even hoog en even lang'], a1: 0,
      o2: ['De flux verandert even veel, maar in twee keer zoveel tijd', 'De flux door de spoel wordt bij die snelheid twee keer zo klein', 'Langzamer bewegen geeft meer windingen', 'De spanning hangt alleen van de magneet en de windingen af'], a2: 0,
      fb1: [null, 'Dat zou bij sneller bewegen gebeuren.', 'Nee: <i>U</i><sub>ind</sub> ∝ dΦ/d<i>t</i>.'], fb2: [null, 'De flux zelf blijft gelijk; de verandering per seconde halveert.', 'Nee.', 'Wel.'], uitleg: 'Opgave 43b.' },
    { id: 'u11', v: 'Een elektromotor en een generator lijken op elkaar. Wat is het wezenlijke verschil?', o: ['Een motor zet elektrische energie om in bewegingsenergie, een generator andersom', 'Een generator heeft wel een spoel maar geen magneet, een motor heeft ze allebei', 'Een motor werkt op gelijkspanning, een generator kan alleen wisselspanning maken', 'Er is geen verschil'], a: 0, uitleg: 'Opgave 42: een elektrische auto gebruikt de motor bij het remmen als generator.' },
    { id: 'u12', v: 'Bij een transformator gaat er wisselstroom door de primaire spoel. Waarom ontstaat er een spanning in de secundaire spoel?', o: ['Het wisselende veld geeft een veranderende flux door de secundaire spoel', 'De stroom loopt via de geleidende ijzeren kern naar de secundaire spoel', 'De secundaire spoel is een permanente magneet', 'De lorentzkracht duwt de elektronen van de ene spoel naar de andere'], a: 0, uitleg: 'Toetsvoorbereiding 6: inductie. Met gelijkstroom werkt het niet: dan verandert de flux niet.' },
    { id: 'u13', v: 'Een aardlekschakelaar meet het verschil tussen de stroom in de fasedraad en de nuldraad met een detectiespoel. Hoe maak je hem gevoeliger?', o: ['Meer windingen op de detectiespoel', 'Minder windingen op de detectiespoel', 'Een koperen ring in plaats van een ijzeren ring', 'Een dikkere fasedraad'], a: 0, uitleg: 'Opgave 44: <i>U</i><sub>ind</sub> ∝ <i>N</i>, dus bij dezelfde kleine fluxverandering een grotere spanning.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Inductiespanning met U = N·ΔΦ/Δt (formule in de vraag): generator, veranderend veld, draaiende winding, magneet weg bij een ring, (Φ,t)-diagram.',
    templates: [
    { id: 'g-gen', titel: 'Maximale spanning van een generator (opgave 41)', steun: ['b-dPhi'], gen(H) {
        const N = H.kies([500, 800, 1000, 1500, 2000, 2500]), r = H.n(0.050, 0.50, 3), U = N * r.v;
        return { tekst: `${FU}<br>Een generator heeft spoelen met samen ${N} windingen. De maximale fluxverandering door de spoelen is ${r.t} Wb s⁻¹.<br>Bereken de maximale spanning die de generator levert.`, antw: U, dim: 'U', sig: 3, eenheid: 'V',
          uitleg: H.uitw([`<i>N</i> = ${N}`, `ΔΦ/Δ<i>t</i> = ${r.t} Wb s⁻¹`], '<i>U</i><sub>max</sub>', [`<i>U</i> = <i>N</i>·ΔΦ/Δ<i>t</i> = ${N} × ${r.t} = ${H.f(U, 4)} V`]) }; } },
    { id: 'g-veld', titel: 'Spanning door een veranderend magnetisch veld', steun: ['b-flux', 'b-dPhi'], gen(H) {
        const N = H.kies([50, 100, 200, 250, 400, 500]), d = H.n(2.0, 8.0, 2), B1 = H.n(0.10, 0.80, 2), dt = H.n(0.050, 0.80, 2), A = Math.PI * (d.v * 1e-2 / 2) ** 2, U = N * B1.v * A / dt.v;
        return { tekst: `${FU}<br>Een spoel van ${N} windingen met een diameter van ${d.t} cm staat loodrecht op een magnetisch veld van ${B1.t} T. Het veld wordt in ${dt.t} s gelijkmatig uitgeschakeld.<br>Bereken de inductiespanning over de spoel.`, antw: U, dim: 'U', sig: 2, eenheid: 'V',
          valk: [[U / N, 'Vergeet het aantal windingen niet.'], [U * 4, 'Gebruik de straal: <i>r</i> = <i>d</i>/2.']],
          uitleg: H.uitw([`<i>N</i> = ${N}, <i>r</i> = ${H.f(d.v * 1e-2 / 2, 2)} m`, `<i>B</i>: ${B1.t} T → 0 T in ${dt.t} s`], '<i>U</i><sub>ind</sub>', [`<i>A</i> = π<i>r</i>² = ${H.f(A, 3)} m²`, `ΔΦ = Δ<i>B</i>·<i>A</i> = ${B1.t} × ${H.f(A, 3)} = ${H.f(B1.v * A, 3)} Wb`, `<i>U</i> = <i>N</i>·ΔΦ/Δ<i>t</i> = ${N} × ${H.f(B1.v * A, 3)} / ${dt.t} = ${H.f(U, 3)} V`]) }; } },
    { id: 'g-draai', titel: 'Kwartslag draaien in een magnetisch veld', steun: ['b-flux'], gen(H) {
        const N = H.kies([20, 50, 100, 200]), a = H.n(4.0, 15, 2), B = H.n(0.050, 0.50, 2), dt = H.n(0.010, 0.20, 2), A = (a.v * 1e-2) ** 2, U = N * B.v * A / dt.v;
        return { tekst: `${FU}<br>Een vierkante spoel van ${N} windingen met zijden van ${a.t} cm staat evenwijdig aan een homogeen magnetisch veld van ${B.t} T. In ${dt.t} s draait hij een kwartslag, zodat hij loodrecht op het veld staat.<br>Bereken de gemiddelde inductiespanning.`, antw: U, dim: 'U', sig: 2, eenheid: 'V',
          valk: [[U / N, 'Vermenigvuldig met het aantal windingen.']],
          uitleg: H.uitw([`<i>N</i> = ${N}, <i>A</i> = ${H.f(a.v * 1e-2, 2)}² = ${H.f(A, 3)} m²`, `<i>B</i> = ${B.t} T, Δ<i>t</i> = ${dt.t} s`], '<i>U</i><sub>ind</sub>', ['Begin: evenwijdig → Φ = 0; eind: loodrecht → Φ = <i>BA</i>', `ΔΦ = ${B.t} × ${H.f(A, 3)} = ${H.f(B.v * A, 3)} Wb`, `<i>U</i> = <i>N</i>·ΔΦ/Δ<i>t</i> = ${N} × ${H.f(B.v * A, 3)} / ${dt.t} = ${H.f(U, 3)} V`]) }; } },
    { id: 'g-ring', titel: 'Magneet bij een ring wegtrekken (opgave 36)', steun: ['b-flux', 'b-dPhi'], gen(H) {
        const B = H.n(0.010, 0.080, 2), d = H.n(2.0, 6.0, 2), dt = H.n(0.050, 0.50, 2), A = Math.PI * (d.v * 1e-2 / 2) ** 2, U = B.v * A / dt.v;
        return { tekst: `${FU}<br>Een magneet zorgt bij een metalen ring (één winding, diameter ${d.t} cm) voor een magnetische inductie van ${B.t} T loodrecht op de ring. Je trekt de magneet in ${dt.t} s weg, zodat de flux door de ring nul wordt.<br>Bereken de gemiddelde inductiespanning in de ring.`, antw: U, dim: 'U', sig: 2, eenheid: 'mV',
          valk: [[B.v * Math.PI * (d.v * 1e-2) ** 2 / dt.v, 'Gebruik de straal in <i>A</i> = π<i>r</i>².']],
          uitleg: H.uitw([`<i>B</i> = ${B.t} T, <i>r</i> = ${H.f(d.v * 1e-2 / 2, 2)} m`, `Δ<i>t</i> = ${dt.t} s, <i>N</i> = 1`], '<i>U</i><sub>ind</sub>', [`Φ = <i>B</i>·π<i>r</i>² = ${H.f(B.v * A, 3)} Wb`, `<i>U</i> = 1 × ${H.f(B.v * A, 3)} / ${dt.t} = ${H.f(U, 3)} V`]) }; } },
    { id: 'g-grafiek', titel: 'Inductiespanning uit een (Φ,t)-diagram', steun: ['b-grafiek'], gen(H) {
        const p = fluxPunten(H), i = kiesStuk(H, p), N = H.kies([20, 50, 100, 150, 200]), r = Math.abs(p[i][1] - p[i - 1][1]) * 1e-4 / 2e-3, U = N * r;
        return { tekst: `${FU}<br>Het diagram toont de flux door een spoel van ${N} windingen.<br>Bepaal de grootte van de inductiespanning tussen <i>t</i> = ${p[i - 1][0]} ms en <i>t</i> = ${p[i][0]} ms.`, fig: fluxFig(H, p), antw: U, dim: 'U', sig: 2, eenheid: 'V', marge: 0.03,
          valk: [[r, 'Vermenigvuldig met het aantal windingen.'], [N * Math.abs(p[i][1]) * 1e-4 / 2e-3, 'Gebruik de verandering van de flux, niet de flux zelf.']].filter(x => Math.abs(x[0] / U - 1) > 0.05),
          uitleg: H.uitw([`ΔΦ = ${p[i][1]} − ${p[i - 1][1]} = ${p[i][1] - p[i - 1][1]}·10⁻⁴ Wb`, 'Δ<i>t</i> = 2·10⁻³ s', `<i>N</i> = ${N}`], '<i>U</i><sub>ind</sub>', [`ΔΦ/Δ<i>t</i> = ${H.f(r, 3)} Wb s⁻¹`, `<i>U</i> = <i>N</i>·ΔΦ/Δ<i>t</i> = ${N} × ${H.f(r, 3)} = ${H.f(U, 3)} V`]) }; } },
    { id: 'g-windingen', titel: 'Hoeveel windingen zijn nodig?', steun: ['b-dPhi'], gen(H) {
        const U = H.n(1.5, 24, 2), F = H.n(1.0, 9.0, 2), dt = H.n(0.010, 0.10, 2), N = U.v * dt.v / (F.v * 1e-4);
        if (N < 10 || N > 5000) return this.gen(H);
        return { tekst: `${FU}<br>Bij een fietsdynamo verandert de flux door de spoel in ${dt.t} s met ${F.t}·10⁻⁴ Wb. De dynamo moet gemiddeld ${U.t} V leveren.<br>Bereken hoeveel windingen de spoel minstens moet hebben.`, antw: N, dim: '-', sig: 2,
          valk: [[U.v / (F.v * 1e-4 * dt.v), 'ΔΦ/Δ<i>t</i>: delen door de tijd.']],
          uitleg: H.uitw([`<i>U</i> = ${U.t} V`, `ΔΦ = ${F.t}·10⁻⁴ Wb, Δ<i>t</i> = ${dt.t} s`], '<i>N</i>', [`ΔΦ/Δ<i>t</i> = ${H.f(F.v * 1e-4 / dt.v, 3)} Wb s⁻¹`, `<i>N</i> = <i>U</i>/(ΔΦ/Δ<i>t</i>) = ${U.t} / ${H.f(F.v * 1e-4 / dt.v, 3)} = ${H.f(N, 3)}`]) }; } }
  ]}
  ]
};
})();
