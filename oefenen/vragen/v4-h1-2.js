/* Individueel oefenen – VWO 4 · H1 Beweging · §1.2 Rekenen aan snelheid
   Bron: Polaris natuurkunde vwo 4, blz. 14–15 (opgaven 9–21, toetsvoorbereiding 6 en 8). Gebruikt window.V4H1 uit v4-h1-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V4H1;
const kmh = v => v / 3.6;

window.OEFENSETS['v4h1-2'] = {
  titel: '§1.2 Rekenen aan snelheid',
  boek: 'Polaris vwo 4, §1.2 (blz. 14–15)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Verplaatsing en tijdsverschil, gemiddelde snelheid, eenparige beweging en de gemiddelde snelheid bij een eenparig versnelde beweging.',
    items: [
    { id: 't01', v: 'Hoe bereken je de verplaatsing Δ<i>x</i> van plaats <i>x</i>₁ naar plaats <i>x</i>₂?', o: ['Δ<i>x</i> = <i>x</i>₂ − <i>x</i>₁', 'Δ<i>x</i> = <i>x</i>₁ − <i>x</i>₂', 'Δ<i>x</i> = <i>x</i>₁ + <i>x</i>₂', 'Δ<i>x</i> = <i>x</i>₂ / <i>x</i>₁'], a: 0, uitleg: 'Verplaatsing = eindplaats min beginplaats: Δ<i>x</i> = <i>x</i>₂ − <i>x</i>₁.' },
    { id: 't02', v: 'Hoe bereken je het tijdsverschil Δ<i>t</i>?', o: ['Δ<i>t</i> = <i>t</i>₂ − <i>t</i>₁', 'Δ<i>t</i> = <i>t</i>₁ − <i>t</i>₂', 'Δ<i>t</i> = <i>t</i>₁ + <i>t</i>₂', 'Δ<i>t</i> = <i>t</i>₂ · <i>t</i>₁'], a: 0, uitleg: 'Δ<i>t</i> = <i>t</i>₂ − <i>t</i>₁. Kies je <i>t</i>₁ = 0, dan is Δ<i>t</i> gelijk aan de tijdsduur <i>t</i>.' },
    { id: 't03', v: 'Wat is de formule voor de gemiddelde snelheid?', o: ['<i>v</i><sub>gem</sub> = Δ<i>x</i>/Δ<i>t</i>', '<i>v</i><sub>gem</sub> = Δ<i>t</i>/Δ<i>x</i>', '<i>v</i><sub>gem</sub> = Δ<i>x</i>·Δ<i>t</i>', '<i>v</i><sub>gem</sub> = Δ<i>v</i>/Δ<i>t</i>'], a: 0, fb: [null, 'Omgekeerd: verplaatsing gedeeld door tijd.', 'Delen, niet vermenigvuldigen.', 'Dat is de versnelling (§1.4).'], uitleg: '<i>v</i><sub>gem</sub> = Δ<i>x</i>/Δ<i>t</i> of <i>v</i><sub>gem</sub> = <i>s</i>/<i>t</i>.' },
    { id: 't04', v: 'Wanneer is de verplaatsing gelijk aan de afgelegde afstand <i>s</i>?', o: ['Bij een rechtlijnige beweging (zonder terug te gaan)', 'Altijd, want het zijn twee namen voor dezelfde grootheid', 'Alleen als de snelheid constant is', 'Nooit'], a: 0, uitleg: 'Bij een rechtlijnige beweging is de verplaatsing gelijk aan de afgelegde afstand <i>s</i>.' },
    { id: 't05', v: 'In welke eenheid druk je de gemiddelde snelheid uit in de formule <i>v</i><sub>gem</sub> = Δ<i>x</i>/Δ<i>t</i> (SI)?', o: ['m s⁻¹', 'km h⁻¹', 'm s⁻²', 's m⁻¹'], a: 0, uitleg: 'Δ<i>x</i> in m en Δ<i>t</i> in s geeft <i>v</i> in m s⁻¹ (meter per seconde).' },
    { id: 't06', v: 'Welke formule gebruik je bij een eenparig rechtlijnige beweging?', o: ['<i>s</i> = <i>v</i>·<i>t</i>', '<i>s</i> = <i>v</i>/<i>t</i>', '<i>s</i> = ½<i>v</i>·<i>t</i>', '<i>v</i> = <i>s</i>·<i>t</i>'], a: 0, uitleg: 'Bij constante snelheid: <i>v</i> = <i>s</i>/<i>t</i>, ofwel <i>s</i> = <i>v</i>·<i>t</i>.' },
    { id: 't07', v: 'Waarom geldt bij een eenparig rechtlijnige beweging <i>v</i> = <i>v</i><sub>gem</sub>?', o: ['De snelheid is op elk tijdstip hetzelfde', 'De beweging is rechtlijnig', 'De tijd begint bij 0', 'De verplaatsing is gelijk aan de afstand'], a: 0, uitleg: 'Constante snelheid: de snelheid op elk tijdstip is gelijk aan de gemiddelde snelheid.' },
    { id: 't08', v: 'Met welke formule bereken je de gemiddelde snelheid bij een eenparig versnelde beweging?', o: ['<i>v</i><sub>gem</sub> = (<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2', '<i>v</i><sub>gem</sub> = <i>v</i><sub>eind</sub> − <i>v</i><sub>begin</sub>', '<i>v</i><sub>gem</sub> = <i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>', '<i>v</i><sub>gem</sub> = (<i>v</i><sub>eind</sub> − <i>v</i><sub>begin</sub>)/2'], a: 0, uitleg: 'Bij eenparig versneld (of vertraagd) is de gemiddelde snelheid het gemiddelde van begin- en eindsnelheid (figuur 1.6).' },
    { id: 't09', v: 'Wanneer mag je <i>v</i><sub>gem</sub> = (<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2 gebruiken?', o: ['Alleen als de snelheid eenparig verandert', 'Bij elke beweging waarvan je begin- en eindsnelheid kent', 'Alleen als de beginsnelheid 0 is', 'Alleen bij een beweging met constante snelheid'], a: 0, fb: [null, 'Bij een niet-eenparige beweging klopt dit niet.', 'De beginsnelheid mag elke waarde hebben.', 'Dan heb je de formule niet nodig.'], uitleg: 'Alleen bij een eenparig versnelde of eenparig vertraagde beweging.' },
    { id: 't10', v: 'Een steen valt vanuit stilstand en heeft na 3,0 s een snelheid van 30 m s⁻¹. Hoe groot is de gemiddelde snelheid?', o: ['15 m s⁻¹', '30 m s⁻¹', '10 m s⁻¹', '90 m s⁻¹'], a: 0, uitleg: '<i>v</i><sub>gem</sub> = (0 + 30)/2 = 15 m s⁻¹ (voorbeeld 2).' },
    { id: 't11', v: 'Hoe reken je een snelheid in km h⁻¹ om naar m s⁻¹?', o: ['Delen door 3,6', 'Vermenigvuldigen met 3,6', 'Delen door 60', 'Vermenigvuldigen met 1000'], a: 0, uitleg: '1 km h⁻¹ = 1000 m / 3600 s = 1/3,6 m s⁻¹. Dus delen door 3,6.' },
    { id: 't12', v: 'Hoeveel is 20 m s⁻¹ in km h⁻¹?', o: ['72 km h⁻¹', '5,6 km h⁻¹', '20 km h⁻¹', '1200 km h⁻¹'], a: 0, uitleg: '20 × 3,6 = 72 km h⁻¹.' },
    { id: 't13', v: 'Hoe bereken je de afgelegde afstand als je de gemiddelde snelheid en de tijd weet?', o: ['<i>s</i> = <i>v</i><sub>gem</sub>·<i>t</i>', '<i>s</i> = <i>v</i><sub>gem</sub>/<i>t</i>', '<i>s</i> = <i>t</i>/<i>v</i><sub>gem</sub>', '<i>s</i> = ½<i>v</i><sub>gem</sub>·<i>t</i>'], a: 0, fb: [null, null, null, 'Het halveren zit al in <i>v</i><sub>gem</sub>.'], uitleg: '<i>v</i><sub>gem</sub> = <i>s</i>/<i>t</i> → <i>s</i> = <i>v</i><sub>gem</sub>·<i>t</i>.' },
    { id: 't14', v: 'Bij een trajectcontrole wordt de tijd gemeten tussen twee meetpunten. Welke snelheid wordt zo bepaald?', o: ['De gemiddelde snelheid', 'De hoogste snelheid', 'De snelheid bij het tweede meetpunt', 'De snelheid op een tijdstip'], a: 0, uitleg: 'Afstand tussen de meetpunten gedeeld door de tijd: de gemiddelde snelheid op dat traject.' },
    { id: 't15', v: 'Hoeveel uur is 2 h 15 min?', o: ['2,25 h', '2,15 h', '2,5 h', '135 h'], a: 0, uitleg: '15 min = 15/60 h = 0,25 h, dus 2,25 h.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Omrekenen van km h⁻¹ en m s⁻¹, rekenen met v = s/t en met v_gem = (v_begin + v_eind)/2.',
    templates: [
    { id: 'b-omreken', titel: 'Omrekenen km h⁻¹ ↔ m s⁻¹', gen(H) {
        if (Math.random() < 0.5) { const v = H.n(18, 130, 2); return { tekst: `Een auto rijdt ${v.t} km h⁻¹.<br>Reken deze snelheid om naar m s⁻¹.`, antw: kmh(v.v), dim: 'v', sig: 2, eenheid: 'm s⁻¹', valk: [[v.v * 3.6, 'Je hebt vermenigvuldigd met 3,6. Van km h⁻¹ naar m s⁻¹ deel je door 3,6.']],
          uitleg: H.uitw([`<i>v</i> = ${v.t} km h⁻¹`], '<i>v</i> in m s⁻¹', [`<i>v</i> = ${v.t} / 3,6 = ${H.f(kmh(v.v), 3)} m s⁻¹`]) }; }
        const v = H.n(2.0, 35, 2); return { tekst: `Een hardloper heeft een snelheid van ${v.t} m s⁻¹.<br>Reken deze snelheid om naar km h⁻¹.`, antw: v.v, dim: 'v', sig: 2, eenheid: 'km h⁻¹', valk: [[v.v / 3.6 / 3.6, 'Je hebt gedeeld door 3,6. Van m s⁻¹ naar km h⁻¹ vermenigvuldig je met 3,6.']],
          uitleg: H.uitw([`<i>v</i> = ${v.t} m s⁻¹`], '<i>v</i> in km h⁻¹', [`<i>v</i> = ${v.t} × 3,6 = ${H.f(v.v * 3.6, 3)} km h⁻¹`]) }; } },
    { id: 'b-vst', titel: 'Rekenen met v = s/t', gen(H) {
        const wat = H.kies(['v', 's', 't']);
        if (wat === 'v') { const s = H.n(40, 320, 2), u = H.int(1, 3), m = H.kies([10, 15, 20, 30, 40, 45]); const t = u + m / 60, v = s.v / t;
          return { tekst: `Een bus rijdt ${s.t} km in ${u} h en ${m} min.<br>Bereken de gemiddelde snelheid.`, antw: kmh(v), dim: 'v', sig: 2, eenheid: 'km h⁻¹', valk: [[kmh(s.v / (u + m / 100)), `${m} min is niet 0,${m} h maar ${m}/60 h.`]],
            uitleg: H.uitw([`<i>s</i> = ${s.t} km`, `<i>t</i> = ${u} h ${m} min = ${H.f(t, 3)} h`], '<i>v</i><sub>gem</sub> in km h⁻¹', [`<i>v</i><sub>gem</sub> = <i>s</i>/<i>t</i> = ${s.t} / ${H.f(t, 3)} = ${H.f(v, 3)} km h⁻¹`]) }; }
        if (wat === 's') { const v = H.kies([80, 90, 95, 98, 100, 110, 120]), u = H.int(1, 3), m = H.kies([12, 20, 24, 36, 40, 48]); const t = u + m / 60, s = v * t;
          return { tekst: `Een auto rijdt ${u} h en ${m} min met een gemiddelde snelheid van ${v} km h⁻¹.<br>Bereken de afstand die de auto aflegt.`, antw: s * 1000, dim: 'L', sig: 2, eenheid: 'km', valk: [[v * (u + m / 100) * 1000, `${m} min is niet 0,${m} h maar ${m}/60 h.`]],
            uitleg: H.uitw([`<i>v</i><sub>gem</sub> = ${v} km h⁻¹`, `Δ<i>t</i> = ${u} h ${m} min = ${H.f(t, 3)} h`], 'Δ<i>x</i> in km', [`<i>v</i><sub>gem</sub> = Δ<i>x</i>/Δ<i>t</i> → Δ<i>x</i> = <i>v</i><sub>gem</sub>·Δ<i>t</i> = ${v} × ${H.f(t, 3)} = ${H.f(s, 3)} km`]) }; }
        const s = H.n(2.0, 12, 2), v = H.n(3.0, 9.0, 2); const t = s.v * 1000 / v.v;
        return { tekst: `Een hardloper loopt ${s.t} km met een gemiddelde snelheid van ${v.t} m s⁻¹.<br>Bereken hoeveel minuten hij erover doet.`, antw: t, dim: 't', sig: 2, eenheid: 'min',
          uitleg: H.uitw([`Δ<i>x</i> = ${s.t} km = ${H.f(s.v * 1000, 2)} m`, `<i>v</i><sub>gem</sub> = ${v.t} m s⁻¹`], 'Δ<i>t</i> in min', [`Δ<i>t</i> = Δ<i>x</i>/<i>v</i><sub>gem</sub> = ${H.f(s.v * 1000, 2)} / ${v.t} = ${H.f(t, 3)} s`, `${H.f(t, 3)} s / 60 = ${H.f(t / 60, 3)} min`]) }; } },
    { id: 'b-x1x2', titel: 'Gemiddelde snelheid uit twee plaatsen en tijdstippen', gen(H) {
        const t1 = H.n(1.0, 9.0, 2), dt = H.n(2.0, 9.0, 2), x1 = H.int(5, 40), terug = Math.random() < 0.4; const dx = terug ? -H.int(3, Math.min(x1 - 1, 20)) : H.int(5, 40); const x2 = x1 + dx, t2 = t1.v + dt.v;
        const v = dx / dt.v;
        return { tekst: `Een kind in een kabelbaan is op <i>t</i> = ${t1.t} s op <i>x</i> = ${x1} m en op <i>t</i> = ${H.f(t2, 3)} s op <i>x</i> = ${x2} m.<br>Bereken de gemiddelde snelheid in dat tijdsinterval.${terug ? ' Let op het teken.' : ''}`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[-v, 'Let op het teken: Δ<i>x</i> = <i>x</i>₂ − <i>x</i>₁.'], [x2 / t2, 'Je hebt <i>x</i>/<i>t</i> genomen. Gebruik de verschillen Δ<i>x</i> en Δ<i>t</i>.']],
          uitleg: H.uitw([`<i>t</i>₁ = ${t1.t} s; <i>t</i>₂ = ${H.f(t2, 3)} s`, `<i>x</i>₁ = ${x1} m; <i>x</i>₂ = ${x2} m`], '<i>v</i><sub>gem</sub>', [`Δ<i>x</i> = ${x2} − ${x1} = ${dx} m`, `Δ<i>t</i> = ${H.f(t2, 3)} − ${t1.t} = ${dt.t} s`, `<i>v</i><sub>gem</sub> = Δ<i>x</i>/Δ<i>t</i> = ${dx} / ${dt.t} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'b-vbe', titel: 'Afstand bij een eenparig versnelde beweging', gen(H) {
        const vb = H.kies([0, 0, H.int(2, 10)]), ve = vb + H.int(5, 25), t = H.n(2.0, 9.0, 2); const vg = (vb + ve) / 2, s = vg * t.v;
        return { tekst: `Een skateboarder versnelt eenparig van ${vb} m s⁻¹ naar ${ve} m s⁻¹ in ${t.t} s.<br>Bereken de afstand die hij in die tijd aflegt.`, antw: s, dim: 'L', sig: 2, eenheid: 'm',
          valk: [[ve * t.v, 'Je hebt de eindsnelheid gebruikt. Gebruik de gemiddelde snelheid.'], [(ve - vb) / 2 * t.v, 'De gemiddelde snelheid is (<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2, met een plus.']],
          uitleg: H.uitw([`<i>v</i><sub>begin</sub> = ${vb} m s⁻¹, <i>v</i><sub>eind</sub> = ${ve} m s⁻¹`, `<i>t</i> = ${t.t} s`], '<i>s</i>', [`<i>v</i><sub>gem</sub> = (<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2 = (${vb} + ${ve})/2 = ${H.f(vg, 3)} m s⁻¹`, `<i>s</i> = <i>v</i><sub>gem</sub>·<i>t</i> = ${H.f(vg, 3)} × ${t.t} = ${H.f(s, 3)} m`]) }; } },
    { id: 'b-rem-vgem', titel: 'Gemiddelde snelheid bij eenparig remmen (km h⁻¹)', gen(H) {
        const vb = H.kies([50, 60, 70, 80, 90, 100, 120]), ve = H.kies([0, 0, 20, 30]); const vg = (vb + ve) / 2;
        return { tekst: `Een auto remt eenparig af van ${vb} km h⁻¹ tot ${ve} km h⁻¹.<br>Bereken de gemiddelde snelheid tijdens het remmen in m s⁻¹.`, antw: kmh(vg), dim: 'v', sig: 2, eenheid: 'm s⁻¹', valk: [[kmh(vb - ve), 'Je hebt het verschil genomen. Gemiddelde: (<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2.']],
          uitleg: H.uitw([`<i>v</i><sub>begin</sub> = ${vb} km h⁻¹, <i>v</i><sub>eind</sub> = ${ve} km h⁻¹`], '<i>v</i><sub>gem</sub> in m s⁻¹', [`<i>v</i><sub>gem</sub> = (${vb} + ${ve})/2 = ${H.f(vg, 3)} km h⁻¹`, `${H.f(vg, 3)} / 3,6 = ${H.f(kmh(vg), 3)} m s⁻¹`]) }; } },
    { id: 'b-strobo', titel: 'Snelheid uit een stroboscopische foto', gen(H) {
        const d = H.n(2.0, 9.0, 2), f = H.kies([10, 20, 25, 40, 50]); const dt = 1 / f, v = d.v / 100 / dt;
        return { tekst: `Op een stroboscopische foto van een rollende knikker liggen de opnames steeds ${d.t} cm uit elkaar. De lamp flitst ${f} keer per seconde.<br>Bereken de snelheid van de knikker.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', valk: [[d.v / 100 * dt, 'Je hebt vermenigvuldigd met de tijd. Snelheid = afstand / tijd.']],
          uitleg: H.uitw([`<i>s</i> = ${d.t} cm = ${H.f(d.v / 100, 2)} m per flits`, `${f} flitsen per seconde → <i>t</i> = 1/${f} = ${H.f(dt, 2)} s tussen twee flitsen`], '<i>v</i>', [`<i>v</i> = <i>s</i>/<i>t</i> = ${H.f(d.v / 100, 2)} / ${H.f(dt, 2)} = ${H.f(v, 3)} m s⁻¹`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Gemiddelde snelheid en maximale snelheid, stroming, wanneer (v_begin + v_eind)/2 geldt.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een metro mag op een traject van 8,0 km maximaal 80 km h⁻¹ rijden. De dienstregeling eist dat hij er 6,0 min over doet.<br><b>Lukt dat?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Je hebt gemiddeld 80 km h⁻¹ nodig, en door optrekken en afremmen ligt het gemiddelde altijd onder de maximale snelheid', 'Met 80 km h⁻¹ doe je precies 6,0 min over 8,0 km; optrekken en afremmen gebeurt binnen diezelfde tijd en kost dus niets extra', '80 km h⁻¹ is te snel voor een metro op een kort traject, dus de maximale snelheid wordt onderweg nooit gehaald'], a2: 0,
      fb1: [null, 'Reken de benodigde gemiddelde snelheid uit: 8,0 km / 0,10 h.'], uitleg: '8,0 km / 0,10 h = 80 km h⁻¹ gemiddeld. Dat kan alleen als je de hele tijd 80 km h⁻¹ rijdt, ook bij het wegrijden en stoppen.' },
    { id: 'u02', type: 'twee', v: 'Twee zwemmers zwemmen even snel ten opzichte van het water. Zwemmer A zwemt 50 m stroomafwaarts en dan terug, zwemmer B 50 m in stilstaand water en terug.<br><b>Wie is het eerst terug?</b>', o1: ['Zwemmer B', 'Zwemmer A', 'Ze zijn even snel'], a1: 0,
      o2: ['A zwemt de terugweg tegen de stroom in en is daar langer mee bezig dan hij heenweg winst had', 'De stroom heft zichzelf op: de tijd die A heen wint met de stroom mee, verliest hij terug precies weer', 'A heeft de stroom mee en is dus sneller'], a2: 0,
      fb2: [null, 'De winst en het verlies duren niet even lang: de langzame terugweg duurt langer.', 'Alleen op de heenweg.'], uitleg: 'A heeft op de terugweg een kleinere snelheid en houdt die ook langer vol. Zijn gemiddelde snelheid over heen en terug is daardoor kleiner dan die van B.' },
    { id: 'u03', type: 'twee', v: 'Je fietst 10 km heen met 20 km h⁻¹ en 10 km terug met 10 km h⁻¹ (tegenwind).<br><b>Is je gemiddelde snelheid over de hele rit 15 km h⁻¹?</b>', o1: ['Nee, minder', 'Ja', 'Nee, meer'], a1: 0,
      o2: ['Je fietst langer met 10 km h⁻¹ dan met 20 km h⁻¹', 'Het gemiddelde van de snelheden is (20 + 10)/2 = 15 km h⁻¹', 'Op de terugweg ben je sneller moe door de tegenwind'], a2: 0,
      fb2: [null, '(<i>v</i><sub>1</sub> + <i>v</i><sub>2</sub>)/2 mag alleen bij een eenparig versnelde beweging.'], uitleg: 'Heen 0,5 h, terug 1,0 h: <i>v</i><sub>gem</sub> = 20 km / 1,5 h = 13 km h⁻¹.' },
    { id: 'u04', type: 'twee', v: 'Een auto rijdt een bocht door en trekt daarna met wisselend gas op.<br><b>Mag je hier de gemiddelde snelheid berekenen met (<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Die formule geldt alleen als de snelheid eenparig verandert', 'Die formule geldt alleen als de beginsnelheid 0 is', 'Die formule geldt alleen bij een rechte weg'], a2: 0, uitleg: 'Alleen bij een eenparig versnelde of vertraagde beweging is <i>v</i><sub>gem</sub> = (<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2.' },
    { id: 'u05', type: 'twee', v: 'Een auto remt eenparig af. Iemand verdubbelt de beginsnelheid en de remtijd wordt daardoor ook twee keer zo lang.<br><b>Hoeveel keer zo lang wordt de remweg?</b>', o1: ['4 keer', '2 keer', '8 keer'], a1: 0,
      o2: ['<i>v</i><sub>gem</sub> wordt 2× zo groot en de tijd ook 2× zo lang: <i>s</i> = <i>v</i><sub>gem</sub>·<i>t</i> wordt 4×', 'Twee keer zo hard is twee keer zo ver: <i>s</i> is evenredig met <i>v</i><sub>begin</sub>', 'De remweg hangt alleen van de tijd af, en die is twee keer zo lang'], a2: 0, uitleg: '<i>v</i><sub>gem</sub> = ½<i>v</i><sub>begin</sub> wordt 2× zo groot en <i>t</i> 2× zo groot, dus <i>s</i> = <i>v</i><sub>gem</sub>·<i>t</i> wordt 2 × 2 = 4 keer zo groot (opgave 18).' },
    { id: 'u06', type: 'twee', v: 'Een boot vaart 80 km de rivier af en daarna weer terug. Een vriend zegt: ‘De stroomsnelheid maakt voor de totale tijd niet uit: wat je heen wint, verlies je terug.’<br><b>Heeft de vriend gelijk?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Als de stroom even snel is als de boot, kom je stroomopwaarts zelfs nooit terug', 'Ja, want heen en terug heffen elkaar op: de gemiddelde snelheid blijft de vaarsnelheid', 'Nee, want stroomafwaarts ga je langzamer doordat het water tegenwerkt'], a2: 0, uitleg: 'Tegen de stroom in ben je langer onderweg dan je met de stroom mee wint (toetsvoorbereiding 6c).' },
    { id: 'u07', type: 'twee', v: 'Twee treinen rijden op parallelle sporen naar elkaar toe met 80 km h⁻¹ en 150 km h⁻¹.<br><b>Met welke snelheid wordt de afstand tussen de treinen kleiner?</b>', o1: ['230 km h⁻¹', '70 km h⁻¹', '150 km h⁻¹'], a1: 0,
      o2: ['Beide treinen verkleinen elk uur de afstand met hun eigen snelheid; dat telt op', 'Je trekt de snelheden van elkaar af, omdat de treinen in tegengestelde richting rijden', 'Alleen de snelste trein telt, want die legt de meeste kilometers af'], a2: 0, uitleg: 'Naar elkaar toe: de snelheden tellen op (toetsvoorbereiding 8). Rijden ze dezelfde kant op, dan trek je ze af.' },
    { id: 'u08', type: 'twee', v: 'Een vallende bal heeft een beginsnelheid van 0 m s⁻¹ en versnelt eenparig.<br><b>Hoe groot is de gemiddelde snelheid vergeleken met de eindsnelheid?</b>', o1: ['De helft', 'Even groot', 'Twee keer zo groot'], a1: 0,
      o2: ['<i>v</i><sub>gem</sub> = (0 + <i>v</i><sub>eind</sub>)/2', 'Een vallende bal heeft een constante snelheid', 'De bal versnelt, dus het gemiddelde is groter'], a2: 0, uitleg: 'Bij eenparig versneld vanuit stilstand: <i>v</i><sub>gem</sub> = ½<i>v</i><sub>eind</sub>.' },
    { id: 'u09', type: 'twee', v: 'Een zwemster steekt een rivier over en zwemt daarbij recht naar de overkant (loodrecht op de stroom).<br><b>Waar komt ze aan?</b>', o1: ['Stroomafwaarts van het punt recht tegenover haar', 'Precies recht tegenover haar, op de andere oever', 'Stroomopwaarts'], a1: 0,
      o2: ['Zolang ze in het water is, neemt de stroom haar mee', 'De stroom verandert alleen haar snelheid, niet haar plaats', 'Ze zwemt loodrecht, dus de stroom heeft geen invloed'], a2: 0, uitleg: 'Ze wordt de hele oversteektijd meegevoerd: Δ<i>x</i><sub>stroom</sub> = <i>v</i><sub>stroom</sub>·<i>t</i><sub>oversteek</sub> (opgave 19c).' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Meerdere stappen: dienstregeling en trajectcontrole, remweg, stroming, tegemoetkomen en inhalen, heen en terug.',
    templates: [
    { id: 'g-rest', titel: 'Welke gemiddelde snelheid is nodig voor de rest?', steun: ['b-vst'], gen(H) {
        if (Math.random() < 0.5) { /* trein, opgave 15b */
          const L = H.kies([7.0, 8.0, 9.0, 10]), T = H.kies([6.0, 7.0, 8.0]), d1 = H.kies([2.0, 2.5, 3.0]), v1 = H.kies([40, 45, 50]); const t1 = d1 / v1 * 60, rest = T - t1, v2 = (L - d1) / (rest / 60);
          if (rest <= 0.5 || v2 > 200) return this.gen(H);
          return { tekst: `Een metro moet volgens de dienstregeling ${H.f(L, 2)} km in ${H.f(T, 2)} min afleggen. De eerste ${H.f(d1, 2)} km rijdt hij met een gemiddelde snelheid van ${v1} km h⁻¹.<br>Bereken de gemiddelde snelheid die hij op de rest van het traject moet halen.`, antw: kmh(v2), dim: 'v', sig: 2, eenheid: 'km h⁻¹',
            valk: [[kmh(L / (T / 60)), 'Dat is de gemiddelde snelheid over het hele traject.']],
            uitleg: H.uitw([`traject ${H.f(L, 2)} km in ${H.f(T, 2)} min`, `eerste ${H.f(d1, 2)} km met ${v1} km h⁻¹`], '<i>v</i><sub>gem</sub> op de rest', [`Tijd eerste deel: Δ<i>t</i> = ${H.f(d1, 2)}/${v1} = ${H.f(d1 / v1, 3)} h = ${H.f(t1, 3)} min`, `Over: ${H.f(T, 2)} − ${H.f(t1, 3)} = ${H.f(rest, 3)} min = ${H.f(rest / 60, 3)} h voor ${H.f(L - d1, 2)} km`, `<i>v</i><sub>gem</sub> = ${H.f(L - d1, 2)} / ${H.f(rest / 60, 3)} = ${H.f(v2, 3)} km h⁻¹`]) }; }
        const L = H.kies([8.0, 10, 12]), vmax = H.kies([80, 100]), d1 = H.kies([4.0, 5.0, 6.0]), t1 = H.kies([2.0, 2.5, 3.0]); const T = L / vmax * 60, rest = T - t1, v2 = (L - d1) / (rest / 60);
        if (rest <= 0.5 || v2 >= vmax * 1.2 || v2 < 20) return this.gen(H);
        return { tekst: `Op een traject van ${H.f(L, 2)} km met trajectcontrole is de maximumsnelheid ${vmax} km h⁻¹. Een automobilist rijdt de eerste ${H.f(d1, 2)} km in ${H.f(t1, 2)} min.<br>Bereken hoe groot zijn gemiddelde snelheid op de rest van het traject maximaal mag zijn zonder bekeuring.`, antw: kmh(v2), dim: 'v', sig: 2, eenheid: 'km h⁻¹',
          uitleg: H.uitw([`traject ${H.f(L, 2)} km, max. ${vmax} km h⁻¹`, `eerste ${H.f(d1, 2)} km in ${H.f(t1, 2)} min`], '<i>v</i><sub>gem</sub> op de rest', [`Minimale tijd voor het hele traject: Δ<i>t</i> = ${H.f(L, 2)}/${vmax} = ${H.f(L / vmax, 3)} h = ${H.f(T, 3)} min`, `Over: ${H.f(T, 3)} − ${H.f(t1, 2)} = ${H.f(rest, 3)} min = ${H.f(rest / 60, 3)} h voor ${H.f(L - d1, 2)} km`, `<i>v</i><sub>gem</sub> = ${H.f(L - d1, 2)} / ${H.f(rest / 60, 3)} = ${H.f(v2, 3)} km h⁻¹`]) }; } },
    { id: 'g-remweg', titel: 'Remweg bij eenparig afremmen', steun: ['b-vbe'], gen(H) {
        const v = H.kies([50, 60, 72, 80, 90, 100, 108, 120]), t = H.n(2.5, 7.0, 2); const vg = kmh(v) / 2, s = vg * t.v;
        return { tekst: `Een auto rijdt ${v} km h⁻¹ en remt eenparig af tot stilstand. Het remmen duurt ${t.t} s.<br>Bereken de remweg.`, antw: s, dim: 'L', sig: 2, eenheid: 'm',
          valk: [[kmh(v) * t.v, 'Je hebt de beginsnelheid gebruikt. Bij eenparig remmen is <i>v</i><sub>gem</sub> = (<i>v</i><sub>begin</sub> + 0)/2.'], [v / 2 * t.v, 'Reken eerst km h⁻¹ om naar m s⁻¹.']],
          uitleg: H.uitw([`<i>v</i><sub>begin</sub> = ${v} km h⁻¹ = ${H.f(kmh(v), 3)} m s⁻¹, <i>v</i><sub>eind</sub> = 0`, `<i>t</i> = ${t.t} s`], '<i>s</i><sub>rem</sub>', [`<i>v</i><sub>gem</sub> = (${H.f(kmh(v), 3)} + 0)/2 = ${H.f(vg, 3)} m s⁻¹`, `<i>s</i> = <i>v</i><sub>gem</sub>·<i>t</i> = ${H.f(vg, 3)} × ${t.t} = ${H.f(s, 3)} m`]) }; } },
    { id: 'g-stroom', titel: 'Stroomsnelheid van een rivier', steun: ['b-vst'], gen(H) {
        const s = H.kies([40, 60, 80]), vb = H.kies([4.0, 5.0, 6.0]), vs = H.n(1.5, 5.0, 2); const t = s / (vb + vs.v), u = Math.floor(t), m = Math.round((t - u) * 60), tt = u + m / 60, vsw = s / tt - vb;
        if (m === 0 || m === 60) return this.gen(H);
        return { tekst: `Een rondvaartboot vaart ten opzichte van het water met ${H.f(vb, 2)} km h⁻¹. Hij vaart ${s} km stroomafwaarts en doet daar ${u} h en ${m} min over.<br>Bereken de stroomsnelheid van de rivier.`, antw: kmh(vsw), dim: 'v', sig: 2, eenheid: 'km h⁻¹',
          valk: [[kmh(s / tt), 'Dat is de snelheid van de boot ten opzichte van de kant. Trek de eigen snelheid van de boot eraf.']],
          uitleg: H.uitw([`<i>s</i> = ${s} km, <i>t</i> = ${u} h ${m} min = ${H.f(tt, 3)} h`, `<i>v</i><sub>boot</sub> = ${H.f(vb, 2)} km h⁻¹ (ten opzichte van het water)`], '<i>v</i><sub>stroom</sub>', [`Snelheid ten opzichte van de kant: <i>v</i><sub>gem</sub> = ${s} / ${H.f(tt, 3)} = ${H.f(s / tt, 3)} km h⁻¹`, 'Stroomafwaarts tellen de snelheden op: <i>v</i><sub>gem</sub> = <i>v</i><sub>boot</sub> + <i>v</i><sub>stroom</sub>', `<i>v</i><sub>stroom</sub> = ${H.f(s / tt, 3)} − ${H.f(vb, 2)} = ${H.f(vsw, 3)} km h⁻¹`]) }; } },
    { id: 'g-tegemoet', titel: 'Twee treinen komen elkaar tegemoet', gen(H) {
        const D = H.kies([60, 80, 100, 120]), v1 = H.kies([80, 90, 100]), v2 = H.kies([120, 140, 150, 160]); const t = D / (v1 + v2), s1 = v1 * t;
        const wat = H.kies(['s', 't']);
        const tekst = `Een stoptrein en een intercity vertrekken tegelijk uit twee steden die ${D} km uit elkaar liggen en rijden over parallelle sporen naar elkaar toe. De stoptrein rijdt gemiddeld ${v1} km h⁻¹, de intercity ${v2} km h⁻¹.<br>`;
        const ber = [`De afstand wordt elk uur ${v1} + ${v2} = ${v1 + v2} km kleiner.`, `Δ<i>t</i> = ${D} / ${v1 + v2} = ${H.f(t, 3)} h`];
        if (wat === 't') return { tekst: tekst + 'Bereken na hoeveel minuten ze elkaar passeren.', antw: t * 3600, dim: 't', sig: 2, eenheid: 'min', valk: [[D / (v2 - v1) * 3600, 'Naar elkaar toe: de snelheden tellen op.']],
          uitleg: H.uitw([`afstand ${D} km`, `<i>v</i>₁ = ${v1} km h⁻¹, <i>v</i>₂ = ${v2} km h⁻¹`], 'Δ<i>t</i> in min', [...ber, `${H.f(t, 3)} × 60 = ${H.f(t * 60, 3)} min`]) };
        return { tekst: tekst + 'Bereken hoeveel kilometer de stoptrein heeft afgelegd als ze elkaar passeren.', antw: s1 * 1000, dim: 'L', sig: 2, eenheid: 'km', valk: [[D / 2 * 1000, 'Ze ontmoeten elkaar niet halverwege: de intercity rijdt harder.']],
          uitleg: H.uitw([`afstand ${D} km`, `<i>v</i>₁ = ${v1} km h⁻¹, <i>v</i>₂ = ${v2} km h⁻¹`], '<i>s</i> van de stoptrein', [...ber, `<i>s</i> = <i>v</i>₁·Δ<i>t</i> = ${v1} × ${H.f(t, 3)} = ${H.f(s1, 3)} km`]) }; } },
    { id: 'g-inhalen', titel: 'Inhalen met een voorsprong', gen(H) {
        const d = H.kies([100, 150, 200, 250, 300]), v1 = H.n(4.0, 6.0, 2), v2 = H.n(7.0, 10, 2); const t = d / (v2.v - v1.v), s2 = v2.v * t;
        const wat = H.kies(['t', 's']);
        const tekst = `Een hardloper loopt met ${v1.t} m s⁻¹. Een fietser die ${d} m achter hem rijdt, fietst in dezelfde richting met ${v2.t} m s⁻¹.<br>`;
        const ber = [`Elke seconde loopt de fietser ${v2.t} − ${v1.t} = ${H.f(v2.v - v1.v, 2)} m in.`, `Δ<i>t</i> = ${d} / ${H.f(v2.v - v1.v, 2)} = ${H.f(t, 3)} s`];
        if (wat === 't') return { tekst: tekst + 'Bereken na hoeveel seconden de fietser de hardloper inhaalt.', antw: t, dim: 't', sig: 2, eenheid: 's', valk: [[d / (v1.v + v2.v), 'Ze gaan dezelfde kant op: trek de snelheden van elkaar af.']],
          uitleg: H.uitw([`voorsprong ${d} m`, `<i>v</i><sub>loper</sub> = ${v1.t} m s⁻¹, <i>v</i><sub>fiets</sub> = ${v2.t} m s⁻¹`], 'Δ<i>t</i>', ber) };
        return { tekst: tekst + 'Bereken hoeveel meter de fietser aflegt tot hij de hardloper inhaalt.', antw: s2, dim: 'L', sig: 2, eenheid: 'm', valk: [[v1.v * t, 'Dat is de afstand van de hardloper.']],
          uitleg: H.uitw([`voorsprong ${d} m`, `<i>v</i><sub>loper</sub> = ${v1.t} m s⁻¹, <i>v</i><sub>fiets</sub> = ${v2.t} m s⁻¹`], '<i>s</i> van de fietser', [...ber, `<i>s</i> = ${v2.t} × ${H.f(t, 3)} = ${H.f(s2, 3)} m`]) }; } },
    { id: 'g-oversteek', titel: 'Een rivier overzwemmen met stroming', gen(H) {
        const b = H.kies([40, 50, 60, 80]), vz = H.n(0.60, 1.2, 2), vs = H.n(0.20, 0.80, 2); const t = b / vz.v, dx = vs.v * t;
        return { tekst: `Een zwemster steekt een ${b} m brede rivier over. Ze zwemt loodrecht op de oever met ${vz.t} m s⁻¹ ten opzichte van het water. Het water stroomt met ${vs.t} m s⁻¹.<br>Bereken hoeveel meter stroomafwaarts ze aan de overkant aankomt.`, antw: dx, dim: 'L', sig: 2, eenheid: 'm',
          uitleg: H.uitw([`breedte ${b} m, <i>v</i><sub>zwem</sub> = ${vz.t} m s⁻¹`, `<i>v</i><sub>stroom</sub> = ${vs.t} m s⁻¹`], 'Δ<i>x</i> stroomafwaarts', [`Oversteektijd: Δ<i>t</i> = ${b} / ${vz.t} = ${H.f(t, 3)} s`, `In die tijd neemt de stroom haar mee: Δ<i>x</i> = ${vs.t} × ${H.f(t, 3)} = ${H.f(dx, 3)} m`]) }; } },
    { id: 'g-heenterug', titel: 'Gemiddelde snelheid heen en terug', steun: ['b-vst'], gen(H) {
        const s = H.kies([10, 12, 15, 20]), v1 = H.kies([20, 24, 25, 30]), v2 = H.kies([10, 12, 15]); const t = s / v1 + s / v2, vg = 2 * s / t;
        return { tekst: `Je fietst ${s} km naar een vriend met een gemiddelde snelheid van ${v1} km h⁻¹ (wind mee) en dezelfde weg terug met ${v2} km h⁻¹ (wind tegen).<br>Bereken de gemiddelde snelheid over de hele rit.`, antw: kmh(vg), dim: 'v', sig: 2, eenheid: 'km h⁻¹',
          valk: [[kmh((v1 + v2) / 2), '(<i>v</i>₁ + <i>v</i>₂)/2 mag hier niet: je fietst langer met de lage snelheid. Bereken de totale tijd.']],
          uitleg: H.uitw([`heen ${s} km met ${v1} km h⁻¹`, `terug ${s} km met ${v2} km h⁻¹`], '<i>v</i><sub>gem</sub> hele rit', [`<i>t</i><sub>heen</sub> = ${s}/${v1} = ${H.f(s / v1, 3)} h; <i>t</i><sub>terug</sub> = ${s}/${v2} = ${H.f(s / v2, 3)} h`, `<i>v</i><sub>gem</sub> = ${2 * s} / ${H.f(t, 3)} = ${H.f(vg, 3)} km h⁻¹`]) }; } },
    { id: 'g-strobo', titel: 'Tijd tussen de flitsen van een stroboscoop', steun: ['b-strobo'], gen(H) {
        const v = H.n(3.0, 9.0, 2), n = H.kies([3, 4, 5]), d = H.n(0.30, 0.90, 2); const t = d.v / v.v / n;
        return { tekst: `Op een stroboscopische foto van een vallende bal is de bal ${n + 1} keer te zien. Tussen de eerste en de laatste opname heeft de bal ${d.t} m afgelegd met een gemiddelde snelheid van ${v.t} m s⁻¹.<br>Bereken de tijd tussen twee flitsen.`, antw: t, dim: 't', sig: 2, eenheid: H.kies(['s', 'ms']),
          valk: [[d.v / v.v / (n + 1), `${n + 1} opnames betekent ${n} tussenpozen.`], [d.v / v.v, 'Dat is de tijd tussen de eerste en de laatste opname.']],
          uitleg: H.uitw([`<i>s</i> = ${d.t} m, <i>v</i><sub>gem</sub> = ${v.t} m s⁻¹`, `${n + 1} opnames = ${n} tussenpozen`], 'tijd tussen twee flitsen', [`<i>t</i><sub>totaal</sub> = <i>s</i>/<i>v</i><sub>gem</sub> = ${d.t} / ${v.t} = ${H.f(d.v / v.v, 3)} s`, `per tussenpoos: ${H.f(d.v / v.v, 3)} / ${n} = ${H.f(t, 3)} s`]) }; } },
    /* VWO-EXTRA: lastiger dan havo (14 dec 2026); h4h1/bouw/bouw.py laat dit weg */
    { id: 'g-politie', titel: 'Politieauto zet de achtervolging in', steun: ['b-vbe'], gen(H) {
        const v = H.kies([90, 100, 108, 115, 120, 126]), a = H.kies([2.5, 3.0, 3.5, 4.0]); const t = 2 * kmh(v) / a, s = kmh(v) * t;
        const wat = H.kies(['t', 's']);
        const tekst = `Een auto rijdt met een constante snelheid van ${v} km h⁻¹ langs een stilstaande politieauto. Op dat moment zet de politieauto de achtervolging in: hij versnelt eenparig met ${H.f(a, 2)} m s⁻² (neem aan dat hij blijft versnellen).<br>`;
        const ber = [`De politieauto haalt in als beide dezelfde afstand in dezelfde tijd hebben afgelegd: dan is <i>v</i><sub>gem,politie</sub> = <i>v</i><sub>auto</sub> = ${H.f(kmh(v), 3)} m s⁻¹`, `<i>v</i><sub>gem</sub> = (0 + <i>v</i><sub>eind</sub>)/2 → <i>v</i><sub>eind</sub> = 2 × ${H.f(kmh(v), 3)} = ${H.f(2 * kmh(v), 3)} m s⁻¹`, `Δ<i>t</i> = Δ<i>v</i>/<i>a</i> = ${H.f(2 * kmh(v), 3)} / ${H.f(a, 2)} = ${H.f(t, 3)} s`];
        const geg = [`<i>v</i><sub>auto</sub> = ${v} km h⁻¹ = ${H.f(kmh(v), 3)} m s⁻¹`, `<i>a</i> = ${H.f(a, 2)} m s⁻², <i>v</i><sub>begin</sub> = 0`];
        if (wat === 't') return { tekst: tekst + 'Bereken na hoeveel seconden de politieauto de auto inhaalt.', antw: t, dim: 't', sig: 2, eenheid: 's',
          valk: [[kmh(v) / a, 'Dan rijdt de politie even hard als de auto, maar ligt hij nog achter. Inhalen gebeurt pas als de gemiddelde snelheid gelijk is.'], [2 * v / a, 'Reken km h⁻¹ om naar m s⁻¹.']], uitleg: H.uitw(geg, 'Δ<i>t</i>', ber) };
        return { tekst: tekst + 'Bereken hoeveel meter de politieauto heeft afgelegd als hij de auto inhaalt.', antw: s, dim: 'L', sig: 2, eenheid: 'm',
          valk: [[s / 4, 'Dan rijdt de politie even hard als de auto, maar ligt hij nog achter.']], uitleg: H.uitw(geg, '<i>s</i>', [...ber, `<i>s</i> = <i>v</i><sub>auto</sub>·Δ<i>t</i> = ${H.f(kmh(v), 3)} × ${H.f(t, 3)} = ${H.f(s, 3)} m`]) }; } },
    { id: 'g-rit', titel: 'Gemiddelde snelheid van een treinrit met optrekken en remmen', steun: ['b-vbe'], gen(H) {
        const v = H.kies([108, 126, 144, 160]), t1 = H.int(40, 90), t2 = H.n(4.0, 12, 2), t3 = H.int(30, 70);
        const s1 = kmh(v) / 2 * t1, s2 = kmh(v) * t2.v * 60, s3 = kmh(v) / 2 * t3, T = t1 + t2.v * 60 + t3, vg = (s1 + s2 + s3) / T;
        return { tekst: `Een trein trekt eenparig op en bereikt na ${t1} s zijn snelheid van ${v} km h⁻¹. Daarna rijdt hij ${t2.t} min met die snelheid en remt dan in ${t3} s eenparig af tot stilstand.<br>Bereken de gemiddelde snelheid over de hele rit in km h⁻¹.`, antw: vg, dim: 'v', sig: 2, eenheid: 'km h⁻¹',
          valk: [[kmh(v), 'Tijdens optrekken en remmen rijdt de trein langzamer: de gemiddelde snelheid is kleiner dan de topsnelheid.'], [kmh(v) * (2 / 3), 'Bereken per stuk de afstand en deel de totale afstand door de totale tijd.']],
          uitleg: H.uitw([`<i>v</i> = ${v} km h⁻¹ = ${H.f(kmh(v), 3)} m s⁻¹`, `optrekken ${t1} s, constant ${t2.t} min = ${H.f(t2.v * 60, 3)} s, remmen ${t3} s`], '<i>v</i><sub>gem</sub>', [`Optrekken: <i>s</i>₁ = ½ × ${H.f(kmh(v), 3)} × ${t1} = ${H.f(s1, 3)} m`, `Constant: <i>s</i>₂ = ${H.f(kmh(v), 3)} × ${H.f(t2.v * 60, 3)} = ${H.f(s2, 3)} m`, `Remmen: <i>s</i>₃ = ½ × ${H.f(kmh(v), 3)} × ${t3} = ${H.f(s3, 3)} m`, `<i>v</i><sub>gem</sub> = ${H.f(s1 + s2 + s3, 4)} / ${H.f(T, 4)} = ${H.f(vg, 3)} m s⁻¹ = ${H.f(vg * 3.6, 3)} km h⁻¹`]) }; } },
    /* /VWO-EXTRA */
  ]}
  ]
};
})();
