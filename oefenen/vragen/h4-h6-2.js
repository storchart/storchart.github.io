/* Individueel oefenen – HAVO 4 · H6 Stoffen en materialen · §6.2 Warmtetransport
   Bron: Polaris natuurkunde havo 4, blz. 184–189 (opgaven 17–29). Opbouw: zie oefenen/HANDLEIDING.md.
   HAVO-niveau: straling, geleiding, stroming, isolatie en de warmtestroom P = λAΔT/d. λ zoekt de leerling op in BiNaS (8, 10A, 11).
   De U-waarde (opg. 26) alleen in gevorderd met uitleg in de vraag. Geen warmteweerstand en geen elektrische geleiding (vwo).
   Gebruikt window.H4H6 uit h4-h6-1.js (vragen uit v4-h6-2.js en v4-h6-3.js). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H6, W = K.W, fu = W.fu, sm = W.sigMin;

window.OEFENSETS['h4h6-2'] = {
  titel: '§6.2 Warmtetransport',
  boek: 'Polaris havo 4, §6.2 (blz. 184–185)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Straling, geleiding en stroming, isolatie, warmtestroom P = λAΔT/d en de warmtegeleidingscoëfficiënt.',
    items: K.neem('v4h6-2', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't06'])
    .concat(K.neem('v4h6-3', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't06', 't18'], 'l-'))
    .concat([
    { id: 'h01', v: 'Wat is een isolator?', o: ['Een stof die warmte slecht geleidt', 'Een stof die warmte goed geleidt', 'Een stof die veel warmte opneemt', 'Een stof die infrarode straling uitzendt'], a: 0, uitleg: 'Isolatoren (piepschuim, glaswol, stilstaande lucht) geleiden warmte slecht: ze hebben een kleine λ.' },
    { id: 'h02', v: 'Waarom zit in glaswol lucht <b>ingesloten</b>?', o: ['Lucht geleidt slecht, en ingesloten lucht kan niet stromen', 'Lucht geleidt warmte heel goed', 'Lucht houdt infrarode straling tegen', 'Lucht maakt de wol lichter, verder doet het niets'], a: 0, uitleg: 'Lucht is een goede isolator zolang hij niet kan stromen. In glaswol en piepschuim zit de lucht in kleine ruimtes opgesloten.' },
    { id: 'h03', v: 'Onder een vloer zit isolatiefolie die aan de onderkant is aangebracht. Welke vorm van warmtetransport gaat de folie vooral tegen?', o: ['Straling: de folie weerkaatst de warmtestraling', 'Stroming', 'Geleiding', 'Verdamping'], a: 0, uitleg: 'Het glimmende folie reflecteert warmtestraling terug.' },
    { id: 'h04', v: 'Welke vormen van warmtetransport gaat dubbel glas vooral tegen?', o: ['Geleiding en stroming, door de stilstaande lucht tussen de ruiten', 'Alleen straling', 'Alleen stroming, doordat de wind niet door twee ruiten heen kan', 'Straling en geleiding, door het dikkere glas van de twee ruiten'], a: 0, uitleg: 'De stilstaande lucht (of het gas) tussen de ruiten geleidt slecht en kan niet stromen.' },
    { id: 'h05', v: 'Wat betekent λ = 0,60 W m⁻¹ K⁻¹ voor een bakstenen muur?', o: ['Door 1 m² muur van 1 m dik gaat 0,60 J per seconde bij 1 K temperatuurverschil', 'Door 1 m² muur van 0,60 m dik gaat 1 J per seconde bij 1 K temperatuurverschil', 'De muur laat 0,60 % van de warmte door', 'Door 1 m² muur gaat 0,60 J per seconde bij 1 K verschil, wat de dikte ook is'], a: 0, fb: [null, 'λ is een stofeigenschap, geen dikte.', 'λ is geen percentage.', 'De warmtestroom hangt ook van de dikte en het temperatuurverschil af.'], uitleg: 'λ is de warmtestroom door 1 m² van 1 m dik bij 1 K temperatuurverschil.' },
    { id: 'h06', v: 'De oppervlakte van een raam wordt twee keer zo groot. Wat gebeurt er met de warmtestroom (verder alles gelijk)?', o: ['Die wordt twee keer zo groot', 'Die wordt twee keer zo klein', 'Die wordt vier keer zo groot', 'Die blijft gelijk'], a: 0, uitleg: '<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i>: <i>P</i> is recht evenredig met <i>A</i>.' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'P = λAΔT/d invullen en omschrijven; E = Pt. λ zoek je op in BiNaS (glas, polystyreen, baksteen e.d. in tabel 10A).',
    templates: K.neem('v4h6-3', 'basis', ['b-P', 'b-Pstof', 'b-d', 'b-lam', 'b-dT', 'b-E', 'b-verh'])
  },

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Vormen van warmtetransport herkennen, isoleren, de warmtestroom en lagen achter elkaar.',
    items: K.neem('v4h6-2', 'uitleg', ['u01', 'u02', 'u07', 'u08'])
    .concat(K.neem('v4h6-3', 'uitleg', ['u01', 'u02', 'u07', 'u08', 'u09', 'u10', 'u11', 'u12'], 'l-'))
    .concat([
    { id: 'h-vorm', v: 'Je ontspant in een infraroodsauna. Hoe krijg je vooral de warmte?', o: ['Straling', 'Geleiding', 'Stroming', 'Verdamping'], a: 0, uitleg: 'Een infraroodsauna verwarmt je met infrarode straling.' },
    { id: 'h-cv', v: 'Het warme water gaat van de cv-ketel of warmtepomp naar de radiatoren. Welke vorm van warmtetransport is dat?', o: ['Stroming', 'Geleiding', 'Straling', 'Isolatie'], a: 0, uitleg: 'Het warme water stroomt door de buizen naar de radiatoren en neemt de warmte mee: stroming.' },
    { id: 'h-camera', type: 'twee', v: 'Een infraroodcamera laat een flat zien. Eén raam is veel donkerder (kouder) dan de andere.<br><b>Kun je zeker weten dat daar niemand thuis is?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Het raam kan ook extra goed geïsoleerd zijn, of de verwarming staat uit terwijl iemand thuis is', 'Een koud raam betekent altijd dat de verwarming uit is, en dat doe je alleen als je niet thuis bent', 'Een infraroodcamera ziet mensen door de muur en het raam heen, dus je zou ze anders zien lopen', 'Ramen zenden geen straling uit'], a2: 0, uitleg: 'Het raam zendt minder infrarode straling uit, maar dat kan meer oorzaken hebben: goede isolatie of een uitgezette verwarming.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meer stappen: een hele berging, een kas, U-waarde (uitleg in de vraag), twee lagen achter elkaar, vet verbranden.',
    templates: K.neem('v4h6-3', 'gevorderd', [['g-berging', { steun: ['b-P'] }], ['g-U', { steun: ['b-E'] }], ['g-kas', { steun: ['b-dT'] }], ['g-lagen', { steun: ['b-lam'] }], ['g-vet', { steun: ['b-E'] }]]).concat([
    { id: 'g-ramen', titel: 'Vermogen voor een kas met veel ruiten', steun: ['b-P'], gen(H) {
        const n = H.kies([200, 500, 800, 1200, 1500]), a = H.kies([0.50, 0.60, 0.80]), b = H.kies([0.90, 1.0, 1.2]), d = H.kies([4.0, 5.0, 6.0, 8.0]), Ti = H.kies([22, 25, 28]), Tb = H.kies([5, 8, 10, 12, 15]);
        const A = a * b, P = 0.93 * A * (Ti - Tb) / (d * 1e-3) * n;
        return { tekst: `Een kas bestaat uit ${n} glasplaten van ${fu(a * 100, 0)} cm × ${fu(b * 100, 0)} cm, elk ${fu(d, 1)} mm dik. Binnen moet het ${Ti} °C blijven, buiten is het ${Tb} °C. Neem aan dat alle warmte door het glas verdwijnt.<br>Bereken het vermogen dat de verwarming minimaal moet leveren, in kW. Zoek λ van glas op in BiNaS tabel 10A. Bereken eerst de warmtestroom door één plaat.`, antw: P, dim: 'P', sig: 2, eenheid: 'kW',
          valk: [[P / n, 'Dat is de warmtestroom door één plaat; vermenigvuldig met het aantal platen.'], [P * 1e-3, 'Reken mm om naar m.'], [P * 1e4, 'Reken cm om naar m.']],
          uitleg: H.uitw([`<i>A</i> = ${fu(a, 2)} × ${fu(b, 2)} = ${H.f(A, 3)} m², <i>d</i> = ${H.f(d * 1e-3, 2)} m`, `Δ<i>T</i> = ${Ti} − ${Tb} = ${Ti - Tb} K, λ = 0,93 W m⁻¹ K⁻¹ (BiNaS 10A)`], '<i>P</i>', [`<i>P</i><sub>1 plaat</sub> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = 0,93 × ${H.f(A, 3)} × ${Ti - Tb} / ${H.f(d * 1e-3, 2)} = ${H.f(P / n, 3)} W`, `<i>P</i> = ${n} × ${H.f(P / n, 3)} = ${H.f(P, 3)} W = ${H.f(P / 1e3, 3)} kW`]) }; } },
    { id: 'g-materiaal', titel: 'Van welk materiaal is de plaat?', steun: ['b-lam'], gen(H) {
        const kand = [['polystyreen', 0.08], ['glas', 0.93], ['baksteen', 0.6], ['gips', 1.3], ['perspex', 1.9]];
        const [naam, lam] = H.kies(kand), A = H.kies([2.0, 4.0, 6.0, 8.0]), d = H.kies([1.0, 2.0, 5.0, 10]), dT = H.kies([5.0, 8.0, 10, 15]), P = lam * A * dT / (d * 1e-2);
        const andere = kand.filter(k => k[0] !== naam).map(k => k[0]);
        return { mc: true, v: `Een plaat van ${fu(A, 1)} m² en ${fu(d, 1)} cm dik laat per seconde ${H.f(P, 2)} J warmte door. Het temperatuurverschil tussen de twee kanten is ${fu(dT, 1)} °C.<br>Bereken λ en zoek in BiNaS tabel 10A op van welk materiaal de plaat is.`,
          o: [naam].concat(andere.slice(0, 3)),
          uitleg: H.uitw([`<i>P</i> = ${H.f(P, 2)} W, <i>A</i> = ${fu(A, 1)} m²`, `<i>d</i> = ${H.f(d * 1e-2, 2)} m, Δ<i>T</i> = ${fu(dT, 1)} K`], 'λ en het materiaal', [`λ = <i>Pd</i>/(<i>A</i>Δ<i>T</i>) = ${H.f(P, 2)} × ${H.f(d * 1e-2, 2)} / (${fu(A, 1)} × ${fu(dT, 1)}) = ${H.f(lam, 2)} W m⁻¹ K⁻¹`, `In BiNaS 10A hoort die waarde bij ${naam}.`]).replace('{{ANTW}}', `De plaat is van ${naam}.`) }; } },
    { id: 'g-raamdag', titel: 'Warmteverlies door een raam per dag', steun: ['b-E'], gen(H) {
        const A = H.n(1.0, 3.0, 2), d = H.kies([4.0, 5.0, 6.0]), dT = H.kies([8, 10, 12, 15]), P = 0.93 * A.v * dT / (d * 1e-3), E = P * 24 * 3600;
        return { tekst: `Een raam van enkel glas heeft een oppervlakte van ${A.t} m² en is ${fu(d, 1)} mm dik. Het gemiddelde temperatuurverschil tussen binnen en buiten is ${dT} °C.<br>Bereken hoeveel warmte er in één etmaal (24 uur) door het raam verdwijnt, in MJ. Zoek λ van glas op in BiNaS tabel 10A. Bereken eerst de warmtestroom.`, antw: E, dim: 'E', sig: 2, eenheid: 'MJ',
          valk: [[P * 24, 'Reken de uren om naar seconden.'], [P, 'Dat is de warmtestroom; vermenigvuldig met de tijd in s.']],
          uitleg: H.uitw([`<i>A</i> = ${A.t} m², <i>d</i> = ${H.f(d * 1e-3, 2)} m, Δ<i>T</i> = ${dT} K`, 'λ = 0,93 W m⁻¹ K⁻¹, <i>t</i> = 24 × 3600 = 86 400 s'], '<i>E</i>', [`<i>P</i> = λ<i>A</i>Δ<i>T</i>/<i>d</i> = 0,93 × ${A.t} × ${dT} / ${H.f(d * 1e-3, 2)} = ${H.f(P, 3)} W`, `<i>E</i> = <i>Pt</i> = ${H.f(P, 3)} × 86 400 = ${H.f(E, 3)} J = ${H.f(E / 1e6, 3)} MJ`]) }; } }
  ])}
  ]
};
W.schoon(window.OEFENSETS['h4h6-2']);
})();
