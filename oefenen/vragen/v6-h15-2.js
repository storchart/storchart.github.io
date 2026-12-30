/* Individueel oefenen – VWO 6 · H15 Golven en deeltjes · §15.2 Interferentie van licht
   Bron: Polaris natuurkunde vwo 6, blz. 70–71 (theorie, voorbeeld 1) en opgaven 11–22, Toetsvoorbereiding 1.
   Gebruikt window.V6H15 uit v6-h15-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V6H15, { sci, k } = V;
const rad = x => x * Math.PI / 180, deg = x => x * 180 / Math.PI;
const fig = () => V.tralieFig({ l: 'ℓ', x: 'x' });

window.OEFENSETS['v6h15-2'] = V.schoon({
  titel: '§15.2 Interferentie van licht',
  boek: 'Polaris vwo 6, §15.2 (blz. 70–71)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Weglengteverschil, maxima en minima, tralie, tralieconstante, <i>d</i> sin α = <i>n</i>λ en de orde van een maximum.',
    items: [
    { id: 't01', v: 'Wat is het weglengteverschil Δ<i>l</i> voor een punt P op het scherm achter een dubbelspleet met spleten L₁ en L₂?', o: ['Δ<i>l</i> = |L₁P − L₂P|', 'Δ<i>l</i> = L₁P + L₂P', 'Δ<i>l</i> = de afstand tussen de spleten', 'Δ<i>l</i> = de afstand van de spleten tot het scherm'], a: 0, fb: [null, 'Het gaat om het verschil, niet om de som.', 'Dat is de spleetafstand <i>d</i>.', 'Dat is de afstand <i>ℓ</i>.'], uitleg: 'Het weglengteverschil is het verschil tussen de afstanden van beide spleten tot het punt: Δ<i>l</i> = |L₁P − L₂P|.' },
    { id: 't02', v: 'Wanneer ontstaat er een maximum op het scherm achter een dubbelspleet?', o: ['Als Δ<i>l</i> = <i>n</i>λ met <i>n</i> = 0, 1, 2, …', 'Als Δ<i>l</i> = (<i>n</i> + ½)λ', 'Als Δ<i>l</i> = ½λ', 'Als Δ<i>l</i> groter is dan de afstand tussen de spleten'], a: 0, fb: [null, 'Dat is de voorwaarde voor een minimum.', 'Bij een halve golflengte komen de golven in tegenfase aan.', 'Het weglengteverschil is nooit groter dan de spleetafstand.'], uitleg: 'Bij een weglengteverschil van een heel aantal golflengtes komen de golven in fase aan: een maximum. Δ<i>l</i> = <i>n</i>λ met <i>n</i> = 0, 1, 2, …' },
    { id: 't03', v: 'Wanneer ontstaat er een minimum?', o: ['Als Δ<i>l</i> = (<i>n</i> + ½)λ met <i>n</i> = 0, 1, 2, …', 'Als Δ<i>l</i> = <i>n</i>λ', 'Als Δ<i>l</i> = 0', 'Als Δ<i>l</i> = 2λ'], a: 0, fb: [null, 'Dat is de voorwaarde voor een maximum.', 'Dan is er een maximum (de nulde orde).', 'Een heel aantal golflengtes geeft een maximum.'], uitleg: 'Bij een weglengteverschil van een halve golflengte (of 1½, 2½ …) komen de golven in tegenfase aan en doven ze elkaar uit: Δ<i>l</i> = (<i>n</i> + ½)λ.' },
    { id: 't04', v: 'Hoe heten de lichte en donkere strepen in een interferentiepatroon ook wel?', o: ['Maxima en minima', 'Buiken en knopen', 'Spleten en krassen', 'Fotonen en golven'], a: 0, fb: [null, 'Buiken en knopen horen bij staande golven.', 'Dat zijn onderdelen van een tralie.', 'Dat zijn modellen voor licht.'], uitleg: 'De lichte strepen heten maxima, de donkere minima.' },
    { id: 't05', v: 'Wat is een tralie?', o: ['Een glasplaatje met een groot aantal evenwijdige krassen op gelijke afstand', 'Een ondoorzichtige plaat met twee smalle spleten op een kleine afstand', 'Een glazen prisma dat licht van verschillende kleuren verschillend breekt', 'Een lens die licht bundelt'], a: 0, fb: [null, 'Dat is een dubbelspleet.', 'Een prisma breekt licht; een tralie werkt met interferentie.', 'Een lens gebruikt breking.'], uitleg: 'Een tralie is meestal een glasplaatje met een groot aantal evenwijdige krassen op gelijke afstand. Een kras laat geen licht door, de spleten ertussen wel.' },
    { id: 't06', v: 'Waarom ontstaat er achter een tralie een interferentiepatroon?', o: ['Elke spleet werkt als lichtbron en al die bronnen zijn in fase', 'Elke kras kaatst het licht terug, en al die bundels vallen samen', 'Het glas tussen de krassen breekt het licht in verschillende kleuren', 'De krassen absorberen bepaalde golflengtes'], a: 0, fb: [null, 'Een kras laat juist geen licht door.', 'Dat is breking; een tralie werkt met interferentie.', 'De krassen houden het licht tegen, ze kiezen geen kleur.'], uitleg: 'Elke spleet werkt als lichtbron. Al die bronnen zijn in fase en interfereren, waardoor het licht alleen in een aantal richtingen versterkt wordt (figuur 15.8).' },
    { id: 't07', v: 'Wat is de tralieconstante <i>d</i>?', o: ['De afstand tussen twee opeenvolgende spleten', 'Het aantal krassen per mm', 'De afstand van de tralie tot het scherm', 'De breedte van de hele tralie'], a: 0, fb: [null, '<i>d</i> is het omgekeerde daarvan.', 'Dat is <i>ℓ</i>.', 'Het gaat om de afstand tussen twee spleten.'], uitleg: 'De tralieconstante <i>d</i> is de afstand tussen twee opeenvolgende spleten. Bij 500 krassen per mm is <i>d</i> = 1/500 mm = 0,002 mm.' },
    { id: 't08', v: 'Een tralie heeft 500 krassen per mm. Wat is de tralieconstante?', o: ['0,002 mm', '500 mm', '0,5 mm', '2 mm'], a: 0, fb: [null, 'Deel 1 mm door het aantal krassen.', '1/500 = 0,002, niet 0,5.', '1/500 mm is veel kleiner dan 2 mm.'], uitleg: '<i>d</i> = 1/500 mm = 0,002 mm = 2·10⁻⁶ m.' },
    { id: 't09', v: 'Welke formule geldt voor de richtingen waarin de lichtstralen achter een tralie elkaar versterken?', o: ['<i>d</i> sin α = <i>n</i>λ', '<i>d</i> tan α = <i>n</i>λ', '<i>d</i> cos α = <i>n</i>λ', 'sin α = <i>nd</i>/λ'], a: 0, fb: [null, 'Het weglengteverschil BB′ is <i>d</i> sin α.', 'Het weglengteverschil is <i>d</i> sin α.', 'Omgekeerd: sin α = <i>n</i>λ/<i>d</i>.'], uitleg: 'Het weglengteverschil tussen opeenvolgende stralen is <i>d</i> sin α (figuur 15.9). Versterking als dat <i>n</i>λ is: <i>d</i> sin α = <i>n</i>λ.' },
    { id: 't10', v: 'Wat betekent α in de formule <i>d</i> sin α = <i>n</i>λ?', o: ['De hoek waaronder versterking optreedt, gemeten vanaf de rechtdoorgaande bundel', 'De hoek tussen de tralie en het scherm, gemeten vanaf de tralie', 'De hoek waaronder de laserbundel op de tralie valt, gemeten vanaf de normaal', 'De hoek tussen twee krassen'], a: 0, fb: [null, 'Tralie en scherm staan evenwijdig.', 'Het licht valt loodrecht op de tralie.', 'Krassen lopen evenwijdig.'], uitleg: 'α is de hoek waaronder versterking optreedt, ten opzichte van de bundel die rechtdoor gaat (figuur 15.10).' },
    { id: 't11', v: 'Hoe heet de bundel die rechtdoor gaat (<i>n</i> = 0)?', o: ['De bundel van de nulde orde', 'De bundel van de eerste orde', 'Het minimum', 'De tralieconstante'], a: 0, fb: [null, 'De eerste orde hoort bij <i>n</i> = 1.', 'Rechtdoor is een maximum.', 'Dat is een afstand.'], uitleg: 'Bij <i>n</i> = 0 is α = 0°: de bundel gaat rechtdoor. Dat is de bundel van de nulde orde; op het scherm zie je het nulde orde maximum.' },
    { id: 't12', v: 'Hoe groot is het weglengteverschil tussen opeenvolgende lichtstralen bij de bundels van de tweede orde?', o: ['2λ', 'λ', '½λ', '0'], a: 0, fb: [null, 'Dat is de eerste orde.', 'Dat geeft een minimum.', 'Dat is de nulde orde.'], uitleg: 'Bij <i>n</i> = 2 horen de bundels van de tweede orde; het weglengteverschil tussen opeenvolgende stralen is steeds 2λ.' },
    { id: 't13', v: 'Met welke formule bereken je de hoek α uit de afstand <i>x</i> op het scherm en de afstand <i>ℓ</i> tot het scherm?', o: ['tan α = <i>x</i>/<i>ℓ</i>', 'sin α = <i>x</i>/<i>ℓ</i>', 'tan α = <i>ℓ</i>/<i>x</i>', 'cos α = <i>x</i>/<i>ℓ</i>'], a: 0, fb: [null, '<i>x</i> en <i>ℓ</i> zijn de rechthoekszijden: overstaand gedeeld door aanliggend.', 'Overstaand (<i>x</i>) gedeeld door aanliggend (<i>ℓ</i>).', 'Dan gebruik je de schuine zijde, maar die heb je niet.'], uitleg: '<i>x</i> (overstaande zijde) en <i>ℓ</i> (aanliggende zijde) vormen een rechthoekige driehoek: tan α = <i>x</i>/<i>ℓ</i> (voorbeeld 1).' },
    { id: 't14', v: 'Waarom mag je de lichtstralen van een tralie naar één punt op het scherm als evenwijdig beschouwen?', o: ['De afstand tussen de spleten is heel klein ten opzichte van de afstand tot het scherm', 'De tralie werkt als een lens en maakt alle lichtstralen naar het scherm evenwijdig', 'Laserlicht is altijd evenwijdig, ook nadat het door een smalle spleet is gegaan', 'Het scherm is gebogen'], a: 0, fb: [null, 'Er staat geen lens tussen tralie en scherm.', 'Het gaat om de stralen vanuit verschillende spleten naar één punt.', 'Het scherm is plat.'], uitleg: 'Omdat de tralieconstante erg klein is ten opzichte van de afstand tot het scherm, lopen de stralen naar één punt op het scherm vrijwel evenwijdig.' },
    { id: 't15', v: 'Waarvoor kun je een tralie gebruiken?', o: ['Om de golflengte van monochromatisch licht nauwkeurig te bepalen', 'Om de snelheid van monochromatisch licht nauwkeurig te bepalen', 'Om fotonen te tellen', 'Om de energie van losgeslagen elektronen nauwkeurig te meten'], a: 0, fb: [null, 'Daarvoor is een tralie niet bedoeld.', 'Een tralie toont het golfkarakter, niet afzonderlijke fotonen.', 'Dat doe je met een fotocel.'], uitleg: 'Met een tralie kun je de golflengte van monochromatisch licht, zoals dat van een laserpen, zeer nauwkeurig bepalen (voorbeeld 1).' },
    { id: 't16', v: 'Wat is monochromatisch licht?', o: ['Licht waarvan alle fotonen dezelfde frequentie en golflengte hebben', 'Licht waarin fotonen van alle kleuren even vaak voorkomen', 'Licht dat van één lamp komt en dus maar één richting heeft', 'Licht met een groot vermogen'], a: 0, fb: [null, 'Wit licht bestaat juist uit veel golflengtes.', 'Een lamp kan licht van veel kleuren geven.', 'Het vermogen zegt niets over de kleur.'], uitleg: 'Monochromatisch betekent letterlijk ‘één kleur’: alle fotonen hebben dezelfde frequentie en golflengte.' },
    { id: 't17', v: 'Geldt de formule <i>d</i> sin α = <i>n</i>λ ook voor een dubbelspleet?', o: ['Ja; <i>d</i> is dan de afstand tussen de twee spleten', 'Nee; die geldt alleen voor een tralie', 'Ja, maar dan is <i>d</i> de breedte van één spleet', 'Ja, maar alleen voor <i>n</i> = 0'], a: 0, fb: [null, 'Het weglengteverschil is bij een dubbelspleet hetzelfde: <i>d</i> sin α.', '<i>d</i> is de afstand tussen de spleten, niet de breedte van een spleet.', 'Hij geldt voor elke orde.'], uitleg: 'De formule geldt ook voor een dubbele spleet; <i>d</i> is dan de afstand tussen de twee spleten.' },
    { id: 't18', v: 'Waarin verschilt het patroon van een tralie van dat van een dubbelspleet?', o: ['Bij een tralie liggen de maxima verder uit elkaar en zijn ze scherper', 'Bij een tralie liggen de maxima dichter bij elkaar en zijn ze breder', 'Bij een tralie liggen alle maxima samen op één punt in het midden', 'Er is geen verschil'], a: 0, fb: [null, 'Een tralie geeft juist duidelijke maxima.', 'De maxima liggen in verschillende richtingen.', 'Er is wel een verschil: veel meer spleten.'], uitleg: 'Een tralie heeft veel spleten dicht bij elkaar: de maxima liggen verder uit elkaar en zijn scherper begrensd, met veel donker daartussen.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Tralieconstante, krassen per mm, tan α = <i>x</i>/<i>ℓ</i> en <i>d</i> sin α = <i>n</i>λ.',
    templates: [
    { id: 'b-d', titel: 'Tralieconstante uit het aantal krassen', gen(H) {
        const N = H.kies([80, 100, 200, 300, 400, 500, 600, 800, 1000, 1200]), d = 1e-3 / N, sig = 3;
        return { tekst: `Een tralie heeft ${N} krassen per mm.<br>Bereken de tralieconstante <i>d</i>.`, antw: d, dim: 'L', sig, eenheid: H.kies(['m', 'µm']),
          uitleg: H.uitw([`${N} krassen per mm`], '<i>d</i>', [`<i>d</i> = 1/${N} mm = ${sci(1 / N, 3)} mm = ${sci(d, 3)} m`]),
          valk: [[1 / N, 'Reken mm om naar m.'], [N * 1e-3, 'De tralieconstante is 1 gedeeld door het aantal krassen per mm.']] }; } },
    { id: 'b-krassen', titel: 'Aantal krassen per mm', gen(H) {
        const d = H.n(0.80, 9.5, 2), dm = d.v * 1e-6, N = 1e-3 / dm, sig = 2;
        return { tekst: `Een tralie heeft een tralieconstante van ${sci(dm, 2)} m.<br>Bereken hoeveel krassen per mm deze tralie heeft.`, antw: N, dim: '-', sig,
          uitleg: H.uitw([`<i>d</i> = ${sci(dm, 2)} m = ${sci(dm * 1e3, 2)} mm`], 'krassen per mm', [`aantal per mm = 1/<i>d</i> = 1 / ${sci(dm * 1e3, 2)} = ${H.f(N, 2)}`]),
          valk: [[1 / dm, 'Reken per mm, niet per meter.']] }; } },
    { id: 'b-hoek', titel: 'Hoek uit afstanden op het scherm', gen(H) {
        const l = H.n(30, 150, 3), x = H.n(1.5, 35, 3), a = deg(Math.atan(x.v / l.v)), sig = 3;
        return { tekst: `Het eerste orde maximum ligt op het scherm op ${x.t} cm van het nulde orde maximum. Het scherm staat ${l.t} cm achter de tralie (zie figuur). Gebruik de rekenmachine in graden.<br>Bereken de hoek α.`, fig: fig(), antw: a, dim: 'hoek', sig, eenheid: '°',
          uitleg: H.uitw([`<i>x</i> = ${x.t} cm, <i>ℓ</i> = ${l.t} cm`], 'α', [`tan α = <i>x</i>/<i>ℓ</i> = ${x.t} / ${l.t} = ${k(x.v / l.v, 4)}`, `α = ${k(a, 2)}°`]),
          valk: [[deg(Math.asin(Math.min(1, x.v / l.v))), 'Gebruik tan, want <i>x</i> en <i>ℓ</i> zijn de rechthoekszijden.'], [deg(Math.atan(l.v / x.v)), 'tan α = <i>x</i>/<i>ℓ</i>, niet <i>ℓ</i>/<i>x</i>.']] }; } },
    { id: 'b-lam', titel: 'Golflengte met <i>d</i> sin α = <i>n</i>λ', gen(H) {
        const N = H.kies([300, 400, 500, 600]), n = H.int(1, 2), lam = H.r(420, 680);
        const a = Number(deg(Math.asin(n * lam * 1e-9 * N * 1e3)).toFixed(1)), d = 1e-3 / N, l = d * Math.sin(rad(a)) / n, sig = 3;
        return { tekst: `Een tralie met ${N} krassen per mm wordt beschenen met laserlicht. Het maximum van de ${n === 1 ? 'eerste' : 'tweede'} orde ligt onder een hoek van ${k(a, 1)}°.<br>Bereken de golflengte van het licht.`, antw: l, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`<i>d</i> = 1/${N} mm = ${sci(d, 4)} m`, `<i>n</i> = ${n}, α = ${k(a, 1)}°`], 'λ', [`<i>d</i> sin α = <i>n</i>λ → λ = <i>d</i> sin α/<i>n</i> = ${sci(d, 4)} × sin ${k(a, 1)}° / ${n} = ${sci(l, 3)} m = ${H.f(l * 1e9, 3)} nm`]),
          valk: n === 2 ? [[l * 2, 'Deel door de orde <i>n</i> = 2.']] : [[d * Math.tan(rad(a)), 'Gebruik sin α, niet tan α.']] }; } },
    { id: 'b-alfa', titel: 'Hoek met <i>d</i> sin α = <i>n</i>λ', gen(H) {
        const N = H.kies([100, 200, 300, 500, 600, 800]), n = H.int(1, 3), l = H.n(400, 700, 3), s = n * l.v * 1e-9 * N * 1e3;
        if (s > 0.95) return this.gen(H);
        const a = deg(Math.asin(s)), sig = 3;
        return { tekst: `Licht met een golflengte van ${l.t} nm valt loodrecht op een tralie met ${N} krassen per mm. Gebruik de rekenmachine in graden.<br>Bereken de hoek waaronder het maximum van de ${['', 'eerste', 'tweede', 'derde'][n]} orde ligt.`, antw: a, dim: 'hoek', sig, eenheid: '°',
          uitleg: H.uitw([`λ = ${sci(l.v * 1e-9, 3)} m, <i>n</i> = ${n}`, `<i>d</i> = 1/${N} mm = ${sci(1e-3 / N, 3)} m`], 'α', [`sin α = <i>n</i>λ/<i>d</i> = ${n} × ${sci(l.v * 1e-9, 3)} / ${sci(1e-3 / N, 3)} = ${k(s, 4)}`, `α = ${k(a, 2)}°`]),
          valk: n > 1 ? [[deg(Math.asin(s / n)), 'Vul de orde <i>n</i> = ' + n + ' in.']] : [] }; } },
    { id: 'b-dd', titel: 'Tralieconstante uit de hoek', gen(H) {
        const l = H.n(400, 700, 3), n = H.int(1, 2), a = H.n(8, 50, 2), d = n * l.v * 1e-9 / Math.sin(rad(a.v)), sig = 2;
        return { tekst: `Licht met een golflengte van ${l.t} nm valt op een tralie. Het maximum van de ${n === 1 ? 'eerste' : 'tweede'} orde ligt onder een hoek van ${a.t}°.<br>Bereken de tralieconstante.`, antw: d, dim: 'L', sig, eenheid: H.kies(['m', 'µm']),
          uitleg: H.uitw([`λ = ${sci(l.v * 1e-9, 3)} m`, `<i>n</i> = ${n}, α = ${a.t}°`], '<i>d</i>', [`<i>d</i> = <i>n</i>λ/sin α = ${n} × ${sci(l.v * 1e-9, 3)} / sin ${a.t}° = ${sci(d, 3)} m`]),
          valk: [[n * l.v * 1e-9 * Math.sin(rad(a.v)), 'Deel door sin α in plaats van te vermenigvuldigen.']] }; } },
    { id: 'b-weg', titel: 'Weglengteverschil bij een maximum of minimum', gen(H) {
        const l = H.n(400, 700, 3), max = H.kies([true, false]), n = H.int(1, 4), dl = (max ? n : n + 0.5) * l.v * 1e-9, sig = 3;
        const naam = max ? `het maximum van de ${['', 'eerste', 'tweede', 'derde', 'vierde'][n]} orde` : `het ${['', 'tweede', 'derde', 'vierde', 'vijfde'][n]} minimum naast het nulde orde maximum`;
        return { tekst: `Monochromatisch licht met een golflengte van ${l.t} nm valt op een dubbelspleet.<br>Bereken het weglengteverschil voor ${naam}.`, antw: dl, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`λ = ${l.t} nm`], 'Δ<i>l</i>', [max ? `maximum: Δ<i>l</i> = <i>n</i>λ = ${n} × ${l.t} = ${H.f(dl * 1e9, 3)} nm` : `minimum: Δ<i>l</i> = (<i>n</i> + ½)λ met <i>n</i> = ${n} (het eerste minimum heeft <i>n</i> = 0)`, ...(max ? [] : [`Δ<i>l</i> = ${k(n + 0.5, 1)} × ${l.t} = ${H.f(dl * 1e9, 3)} nm`])]),
          valk: max ? [[(n + 0.5) * l.v * 1e-9, 'Bij een maximum is het weglengteverschil een heel aantal golflengtes.']] : [[n * l.v * 1e-9, 'Bij een minimum is het weglengteverschil (<i>n</i> + ½)λ.'], [(n + 1) * l.v * 1e-9, 'Bij een minimum is het weglengteverschil een heel aantal plus een halve golflengte.']] }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Hoe het patroon verandert met golflengte, aantal krassen en spleetafstand; wit licht en spectra; waarom een tralie scherpe maxima geeft.',
    items: [
    { id: 'u01', type: 'twee', v: 'Je vervangt een tralie door een tralie met meer krassen per mm. De laser blijft hetzelfde.<br><b>Wat gebeurt er met de afstand tussen de maxima op het scherm?</b>', o1: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk'], a1: 0,
      o2: ['<i>d</i> wordt kleiner, dus sin α = <i>n</i>λ/<i>d</i> wordt groter', '<i>d</i> wordt groter, dus sin α wordt kleiner', 'Met meer krassen gaat er minder licht door', 'De golflengte wordt kleiner'], a2: 0,
      fb1: [null, 'Meer krassen per mm betekent een kleinere <i>d</i>.', 'De hoek hangt af van <i>d</i>.'], fb2: [null, 'Meer krassen per mm geeft juist een kleinere <i>d</i>.', 'De hoeveelheid licht bepaalt de helderheid, niet de plaats.', 'De golflengte hangt van de laser af.'],
      uitleg: 'Meer krassen per mm → kleinere tralieconstante <i>d</i>. Uit sin α = <i>n</i>λ/<i>d</i> volgt een grotere hoek, dus liggen de maxima verder uit elkaar.' },
    { id: 'u02', type: 'twee', v: 'Je vervangt een rode laser door een groene laser. De tralie blijft hetzelfde.<br><b>Hoe verandert het patroon?</b>', o1: ['De maxima komen dichter bij elkaar', 'De maxima komen verder uit elkaar', 'Het patroon blijft gelijk'], a1: 0,
      o2: ['Groen licht heeft een kleinere golflengte, dus sin α = <i>n</i>λ/<i>d</i> wordt kleiner', 'Groen licht heeft meer energie per foton, dus sin α = <i>n</i>λ/<i>d</i> wordt groter', 'Groen licht heeft een grotere golflengte, dus sin α = <i>n</i>λ/<i>d</i> wordt groter', 'De hoek hangt alleen van de tralie af'], a2: 0,
      fb1: [null, 'Een kleinere golflengte geeft juist kleinere hoeken.', 'De hoek hangt ook van λ af.'], fb2: [null, 'De plaats volgt uit de golflengte, niet uit de fotonenergie.', 'Groen licht heeft een kleinere golflengte dan rood licht.', 'In sin α = <i>n</i>λ/<i>d</i> staat ook λ.'],
      uitleg: 'Groen licht heeft een kleinere golflengte dan rood licht. Met sin α = <i>n</i>λ/<i>d</i> worden de hoeken kleiner: de maxima komen dichter bij elkaar. Het nulde orde maximum blijft op zijn plaats.' },
    { id: 'u03', type: 'twee', v: 'Wit licht valt op een tralie.<br><b>Welke kleur heeft het nulde orde maximum?</b>', o1: ['Wit', 'Rood', 'Violet'], a1: 0,
      o2: ['Bij <i>n</i> = 0 is het weglengteverschil 0 voor elke golflengte, dus alle kleuren komen daar in fase aan', 'Rood licht buigt het minst af en komt daardoor altijd recht tegenover de tralie op het scherm terecht', 'Violet licht heeft de kleinste golflengte, en bij de kleinste λ hoort de kleinste hoek: die is hier 0°', 'De tralie houdt alle kleuren behalve wit tegen'], a2: 0,
      fb1: [null, 'Alle kleuren vallen samen in het nulde orde maximum.', 'Alle kleuren vallen samen in het nulde orde maximum.'], fb2: [null, 'Voor het nulde orde maximum maakt de golflengte niet uit.', 'Bij α = 0 maakt de golflengte niet uit.', 'Een tralie laat alle kleuren door.'],
      uitleg: 'In het nulde orde maximum is het weglengteverschil 0. Alle golflengtes komen daar in fase aan, dus het maximum blijft wit.' },
    { id: 'u04', type: 'twee', v: 'Wit licht valt op een tralie. Rond het eerste orde maximum zie je een spectrum.<br><b>Welke kleur ligt aan de buitenkant (het verst van het midden)?</b>', o1: ['Rood', 'Violet', 'Groen'], a1: 0,
      o2: ['Rood heeft de grootste golflengte, dus de grootste hoek α', 'Rood heeft de meeste energie per foton, dus de grootste hoek α', 'Rood licht wordt het minst afgebogen', 'Violet heeft de grootste golflengte, dus de grootste hoek α'], a2: 0,
      fb1: [null, 'Violet heeft de kleinste golflengte en ligt dus aan de binnenkant.', 'Groen ligt in het midden van het spectrum.'], fb2: [null, 'Rood heeft juist de minste energie per foton; het gaat om de golflengte.', 'Bij een tralie is het andersom dan bij een prisma.', 'Violet heeft de kleinste golflengte.'],
      uitleg: 'sin α = <i>n</i>λ/<i>d</i>: hoe groter de golflengte, hoe groter de hoek. Rood heeft de grootste golflengte en ligt dus aan de buitenkant van het spectrum.' },
    { id: 'u05', type: 'twee', v: 'Achter een tralie met wit licht plaats je een filter dat alleen licht van 650–700 nm doorlaat.<br><b>Wat zie je op het scherm?</b>', o1: ['Alleen rode maxima, ook het nulde orde maximum is rood', 'Een wit nulde orde maximum met aan weerszijden rode maxima', 'Niets meer'], a1: 0,
      o2: ['Alleen rode fotonen bereiken het scherm', 'Het filter verandert alleen de eerste orde', 'Een filter houdt al het licht tegen', 'Het nulde orde maximum is altijd wit'], a2: 0,
      fb1: [null, 'Het filter staat vóór het scherm: er komt geen ander licht meer door.', 'Rood licht komt wel door.'], fb2: [null, 'Het filter laat in alle richtingen alleen rood door.', 'Het filter laat rood licht door.', 'Alleen als alle kleuren erin zitten.'],
      uitleg: 'Alleen rode fotonen bereiken het scherm. Het nulde orde maximum wordt rood en van de spectra blijft alleen het rode deel over.' },
    { id: 'u06', type: 'twee', v: 'Je dekt de helft van een tralie af. De laserbundel valt nog steeds deels op de tralie.<br><b>Wat verandert er aan het patroon?</b>', o1: ['De maxima blijven op dezelfde plaats, maar worden minder fel', 'De maxima komen twee keer zo ver uit elkaar en worden breder', 'Het patroon verdwijnt en je ziet alleen nog één vlek'], a1: 0,
      o2: ['De tralieconstante verandert niet, alleen komt er minder licht door', 'Met de helft van de spleten wordt de tralieconstante <i>d</i> twee keer zo groot', 'Er zijn dan te weinig spleten over om nog interferentie te krijgen', 'De golflengte verandert'], a2: 0,
      fb1: [null, 'De afstand tussen de spleten verandert niet.', 'Met de helft van de spleten is er nog steeds interferentie.'], fb2: [null, '<i>d</i> is de afstand tussen twee spleten, en die blijft gelijk.', 'Ook met minder spleten is er interferentie.', 'De laser bepaalt de golflengte.'],
      uitleg: 'De tralieconstante blijft gelijk, dus de hoeken blijven gelijk. Er valt alleen minder licht op de tralie: de maxima worden minder fel.' },
    { id: 'u07', type: 'twee', v: 'Bij een tralie is in een bepaalde richting het weglengteverschil tussen naast elkaar liggende spleten 1,01λ in plaats van precies λ.<br><b>Wat zie je in die richting?</b>', o1: ['Volledige uitdoving', 'Een maximum, net iets minder fel', 'Een half zo fel maximum'], a1: 0,
      o2: ['Spleet 1 en spleet 51 verschillen dan ½λ; zo doven alle spleten elkaar twee aan twee uit', 'Een afwijking van 1% maakt bijna niets uit, dus het licht is hier nog bijna even fel', 'Alleen de twee buitenste spleten doen dan nog mee, dus je ziet een zwakke streep', 'Het licht gaat dan rechtdoor'], a2: 0,
      fb1: [null, 'Bij een tralie met veel spleten is het effect juist groot.', 'De bijdragen van de vele spleten heffen elkaar op.'], fb2: [null, 'Bij twee spleten wel, maar een tralie heeft honderden spleten.', 'Alle verlichte spleten doen mee.', 'De richting is niet rechtdoor.'],
      uitleg: 'Tussen de 1e en de 51e spleet is het verschil 50 × 0,01λ = ½λ: tegenfase. Zo doven spleet 2 en 52, 3 en 53, … elkaar ook uit. Alleen waar het verschil heel nauwkeurig 1,00λ is, ontstaat een maximum. Daarom zijn de maxima van een tralie zo scherp.' },
    { id: 'u08', type: 'twee', v: 'Bij een dubbelspleet geldt voor kleine hoeken <i>x</i> = λ<i>ℓ</i>/<i>d</i>. Je maakt <i>d</i> twee keer zo groot en <i>ℓ</i> twee keer zo klein.<br><b>Wat gebeurt er met de afstand <i>x</i> tussen de maxima?</b>', o1: ['Die wordt 4 keer zo klein', 'Die blijft gelijk', 'Die wordt 4 keer zo groot'], a1: 0,
      o2: ['<i>x</i> is recht evenredig met <i>ℓ</i> en omgekeerd evenredig met <i>d</i>: ½ × ½ = ¼', 'De twee veranderingen heffen elkaar op: 2 × ½ = 1, dus <i>x</i> blijft gelijk', '<i>x</i> is recht evenredig met <i>d</i> en met <i>ℓ</i>', '<i>x</i> is omgekeerd evenredig met <i>d</i> en hangt niet van <i>ℓ</i> af: ½ × 1 = ½'], a2: 0,
      fb1: [null, 'Beide veranderingen maken <i>x</i> kleiner.', 'Beide veranderingen maken <i>x</i> juist kleiner.'], fb2: [null, '<i>d</i> staat in de noemer: groter <i>d</i> geeft kleinere <i>x</i>. Beide werken dezelfde kant op.', '<i>d</i> staat in de noemer.', 'Ook <i>ℓ</i> staat in de formule.'],
      uitleg: '<i>x</i> = λ<i>ℓ</i>/<i>d</i>: <i>ℓ</i> half zo groot geeft <i>x</i> half zo groot, <i>d</i> twee keer zo groot ook. Samen: <i>x</i> wordt 4 keer zo klein.' },
    { id: 'u09', type: 'twee', v: 'De twee lichtbronnen L₁ en L₂ achter een dubbelspleet zenden licht in tegenfase uit in plaats van in fase.<br><b>Wat gebeurt er met het interferentiepatroon?</b>', o1: ['Maxima en minima wisselen van plaats', 'Het patroon blijft precies gelijk', 'Het patroon verdwijnt helemaal'], a1: 0,
      o2: ['Er komt een extra faseverschil van ½ bij: waar eerst versterking was, is nu uitdoving', 'Het weglengteverschil verandert niet, dus de plaatsen met versterking blijven ook gelijk', 'Licht dat in tegenfase wordt uitgezonden, dooft overal uit en kan dus niet interfereren', 'Het nulde orde maximum wordt twee keer zo fel'], a2: 0,
      fb1: [null, 'Het faseverschil van de bronnen telt ook mee.', 'Ook in tegenfase is er interferentie.'], fb2: [null, 'Het faseverschil van de bronnen telt ook mee.', 'Ook golven in tegenfase interfereren.', 'In het midden is het nu juist donker.'],
      uitleg: 'Bij bronnen in tegenfase komt er overal een faseverschil van ½ bij. Op plaatsen waar eerst een maximum was, ontstaat een minimum en andersom.' },
    { id: 'u10', v: 'Bij een tralie rekent de leerling sin α = <i>n</i>λ/<i>d</i> uit voor <i>n</i> = 3 en vindt 1,15.<br><b>Wat betekent dit?</b>', o: ['Er is geen maximum van de derde orde: een sinus kan niet groter zijn dan 1', 'Het maximum van de derde orde ligt onder een hoek van 90°', 'De leerling heeft een rekenfout gemaakt, want er zijn altijd drie ordes', 'Het maximum van de derde orde ligt achter de tralie'], a: 0, fb: [null, 'Bij 90° is sin α = 1, niet 1,15.', 'Het aantal ordes is beperkt door sin α ≤ 1.', 'Licht gaat niet terug door de tralie.'], uitleg: 'sin α kan hoogstens 1 zijn. Als <i>n</i>λ/<i>d</i> groter is dan 1, bestaat dat maximum niet. Zo bepaal je hoeveel maxima er op het scherm passen.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Golflengte uit een patroon op het scherm, afstand tussen maxima, aantal maxima, hoogste orde en wit licht.',
    templates: [
    { id: 'g-voorbeeld', titel: 'Golflengte van een laserpen', steun: ['b-hoek', 'b-lam'], gen(H) {
        const N = H.kies([300, 400, 500, 600]), lam = H.r(430, 680), l = H.n(30, 80, 3), n = H.int(1, 2);
        const s = n * lam * 1e-9 * N * 1e3; if (s > 0.9) return this.gen(H);
        const x = H.n(l.v * Math.tan(Math.asin(s)), l.v * Math.tan(Math.asin(s)), 3), a = Math.atan(x.v / l.v), d = 1e-3 / N, L = d * Math.sin(a) / n, sig = 3;
        return { tekst: `Je richt een laserpen op een tralie met ${N} krassen per mm. Het scherm staat ${l.t} cm achter de tralie. De afstand tussen het nulde orde maximum en het maximum van de ${n === 1 ? 'eerste' : 'tweede'} orde is ${x.t} cm.<br>Bereken de golflengte van het licht.`, fig: V.tralieFig({ n1: n === 1 ? 'n = 1' : 'n = 2' }), antw: L, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`<i>x</i> = ${x.t} cm, <i>ℓ</i> = ${l.t} cm, <i>n</i> = ${n}`, `<i>d</i> = 1/${N} mm = ${sci(d, 4)} m`], 'λ', [`tan α = <i>x</i>/<i>ℓ</i> = ${x.t}/${l.t} → α = ${k(deg(a), 2)}°`, `λ = <i>d</i> sin α/<i>n</i> = ${sci(d, 4)} × sin ${k(deg(a), 2)}° / ${n} = ${sci(L, 3)} m`]),
          valk: [[d * Math.tan(a) / n, 'Bereken eerst α met tan en gebruik daarna sin α in de tralieformule.'], ...(n === 2 ? [[L * 2, 'Deel door <i>n</i> = 2.']] : [])] }; } },
    { id: 'g-afstand', titel: 'Afstand tussen de twee eerste orde maxima', steun: ['b-alfa'], gen(H) {
        const N = H.kies([300, 500, 600, 800, 1000]), l = H.n(450, 750, 3), L = H.n(20, 150, 2), s = l.v * 1e-9 * N * 1e3;
        if (s > 0.85) return this.gen(H);
        const a = Math.asin(s), x = L.v * 1e-2 * Math.tan(a), sig = 2;
        return { tekst: `Een tralie met ${N} krassen per mm wordt loodrecht beschenen met licht van ${l.t} nm. Op ${L.t} cm achter de tralie staat een scherm.<br>Bereken de afstand tussen de twee maxima van de eerste orde (links en rechts van het midden).`, antw: 2 * x, dim: 'L', sig, eenheid: H.kies(['cm', 'm']),
          uitleg: H.uitw([`<i>d</i> = ${sci(1e-3 / N, 3)} m, λ = ${sci(l.v * 1e-9, 3)} m`, `<i>ℓ</i> = ${sci(L.v / 100, 2)} m`], 'afstand tussen beide maxima', [`sin α = λ/<i>d</i> = ${k(s, 4)} → α = ${k(deg(a), 2)}°`, `<i>x</i> = <i>ℓ</i> tan α = ${sci(L.v / 100, 2)} × tan ${k(deg(a), 2)}° = ${sci(x, 3)} m`, `afstand = 2<i>x</i> = ${sci(2 * x, 3)} m`]),
          valk: [[x, 'Gevraagd is de afstand tussen beide maxima: 2<i>x</i>.'], [2 * L.v * 1e-2 * s, 'Gebruik tan α om <i>x</i> te berekenen, niet sin α (de hoek is niet klein).']] }; } },
    { id: 'g-aantal', titel: 'Hoeveel maxima op het scherm?', steun: ['b-alfa'], gen(H) {
        const N = H.kies([300, 400, 500, 600, 800, 1000]), l = H.int(40, 72) * 10, r = 1e-3 / N / (l * 1e-9), nmax = Math.floor(r);
        if (r - nmax < 0.05 || nmax < 1 || nmax > 5) return this.gen(H);
        const tot = 2 * nmax + 1;
        return { mc: true, v: `Laserlicht met een golflengte van ${l} nm valt loodrecht op een tralie met ${N} krassen per mm. Achter de tralie staat een heel breed scherm.<br><b>Hoeveel maxima zijn er in totaal op het scherm (inclusief het nulde orde maximum)?</b>`,
          o: [...new Set([tot, nmax, tot + 2, tot - 2 > 0 ? tot - 2 : tot + 4, tot + 4, 2 * nmax])].filter(x => x > 0).slice(0, 4).map(String),
          uitleg: `<i>d</i> = 1/${N} mm = ${sci(1e-3 / N, 3)} m. sin α ≤ 1, dus <i>n</i> ≤ <i>d</i>/λ = ${sci(1e-3 / N, 3)} / ${l}·10⁻⁹ = ${k(r, 2)}. De hoogste orde is ${nmax}. Aan elke kant ${nmax} maxima plus het nulde orde maximum: 2 × ${nmax} + 1 = ${tot}.` }; } },
    { id: 'g-lammax', titel: 'Grootste golflengte voor een maximum van een orde', steun: ['b-lam'], gen(H) {
        const N = H.kies([400, 500, 600, 800, 1000, 1200]), n = H.int(2, 3), lmax = 1e-3 / N / n;
        if (lmax < 250e-9 || lmax > 1300e-9) return this.gen(H);
        const sig = 3;
        return { tekst: `Een tralie heeft ${N} krassen per mm.<br>Bereken de grootste golflengte die het licht mag hebben om nog een maximum van de ${n === 2 ? 'tweede' : 'derde'} orde op het scherm te krijgen.`, antw: lmax, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`<i>d</i> = 1/${N} mm = ${sci(1e-3 / N, 3)} m`, `<i>n</i> = ${n}`], 'λ<sub>max</sub>', ['De grootste hoek is 90°, dus sin α = 1', `<i>d</i> × 1 = <i>n</i>λ → λ = <i>d</i>/<i>n</i> = ${sci(1e-3 / N, 3)} / ${n} = ${sci(lmax, 3)} m`]),
          valk: [[1e-3 / N, 'Deel door de orde <i>n</i>.']] }; } },
    { id: 'g-wit', titel: 'Welke golflengtes versterken elkaar in punt S?', steun: ['b-weg'], gen(H) {
        const dl = H.kies([1800, 2000, 2100, 2400, 2700, 3000]);
        const goed = []; for (let n = 1; n < 12; n++) { const l = dl / n; if (l >= 380 && l <= 750) goed.push(Math.round(l)); }
        const fout = []; for (let n = 1; n < 12; n++) { const l = dl / (n + 0.5); if (l >= 380 && l <= 750) fout.push(Math.round(l)); }
        const g = goed.join(', ') + ' nm', f = fout.join(', ') + ' nm';
        const alt = goed.map(x => Math.round(x * 1.07)).join(', ') + ' nm';
        return { mc: true, v: `Wit licht (380–750 nm) valt op een dubbelspleet. Voor punt S op het scherm is het weglengteverschil L₁S − L₂S = ${dl} nm.<br><b>Voor welke golflengtes is er een maximum in S?</b>`,
          o: [g, f, alt, String(dl / 2) + ' nm'],
          uitleg: `Een maximum als Δ<i>l</i> = <i>n</i>λ, dus λ = ${dl}/<i>n</i>. Binnen 380–750 nm: ${goed.map(x => x + ' nm').join(', ')}. (Een minimum als λ = ${dl}/(<i>n</i> + ½): ${f}.)` }; } },
    /* VWO-EXTRA */
    { id: 'g-liniaal', titel: 'Krassen per mm uit een liniaal', steun: ['b-hoek', 'b-krassen'], gen(H) {
        const l = H.int(60, 68) * 10, n = H.int(3, 5), L = H.n(10, 20, 2), N = H.int(6, 14) * 10, d = 1e-3 / N;
        const s = n * l * 1e-9 / d; if (s > 0.6) return this.gen(H);
        const p0 = H.n(40, 46, 3), x = Math.round(L.v * Math.tan(Math.asin(s)) * 10) / 10, pn = p0.v + x;
        const a = Math.atan(x / L.v), dd = n * l * 1e-9 / Math.sin(a), Nn = 1e-3 / dd, sig = 2;
        return { tekst: `Een laser (λ = ${l} nm) schijnt op een tralie. Op een liniaal op ${L.t} cm achter de tralie ligt het nulde orde maximum bij ${p0.t} cm en het maximum van de ${['', '', '', 'derde', 'vierde', 'vijfde'][n]} orde bij ${H.f(pn, 3)} cm.<br>Bereken het aantal lijnen per mm van de tralie.`, antw: Nn, dim: '-', sig, marge: 0.04,
          uitleg: H.uitw([`<i>x</i> = ${H.f(pn, 3)} − ${p0.t} = ${H.f(x, 2)} cm, <i>ℓ</i> = ${L.t} cm`, `<i>n</i> = ${n}, λ = ${l}·10⁻⁹ m`], 'lijnen per mm', [`tan α = ${H.f(x, 2)}/${L.t} → α = ${k(deg(a), 1)}°`, `<i>d</i> = <i>n</i>λ/sin α = ${n} × ${l}·10⁻⁹ / sin ${k(deg(a), 1)}° = ${sci(dd, 3)} m`, `aantal per mm = 1/<i>d</i> = 1 / ${sci(dd * 1e3, 3)} mm = ${H.f(Nn, 2)}`]),
          valk: [[1 / dd, 'Reken om naar lijnen per mm.'], [Nn * n, 'Vul de juiste orde in.']] }; } },
    { id: 'g-led', titel: 'Golflengte met lens en tralie', steun: ['b-hoek', 'b-lam'], gen(H) {
        const N = H.kies([300, 400, 500, 600]), l = H.n(25, 35, 3), lam = H.r(450, 650), s = lam * 1e-9 * N * 1e3;
        const x = H.n(l.v * Math.tan(Math.asin(s)), l.v * Math.tan(Math.asin(s)), 2), a = Math.atan(x.v / l.v), L = 1e-3 / N * Math.sin(a), sig = 3;
        return { tekst: `Een lens maakt van het licht van een led een evenwijdige bundel die loodrecht op een tralie met ${N} krassen per mm valt. Een tweede lens beeldt elke evenwijdige bundel uit de tralie af in één punt op een scherm op ${l.t} cm van de lens. Het nulde orde maximum ligt in M, het eerste orde maximum van één golflengte in P, op ${x.t} cm van M. Je mag rekenen alsof de lichtstralen naar P door het midden van de lens gaan.<br>Bereken de golflengte van het licht dat in P scherp wordt afgebeeld.`, antw: L, dim: 'L', sig, eenheid: 'nm', marge: 0.03,
          uitleg: H.uitw([`MP = ${x.t} cm, <i>ℓ</i> = ${l.t} cm`, `<i>d</i> = ${sci(1e-3 / N, 3)} m, <i>n</i> = 1`], 'λ', [`tan α = ${x.t}/${l.t} → α = ${k(deg(a), 2)}°`, `λ = <i>d</i> sin α = ${sci(1e-3 / N, 3)} × sin ${k(deg(a), 2)}° = ${sci(L, 3)} m`]) }; } },
    { id: 'g-twee', titel: 'Rode en groene laser op één tralie', steun: ['b-alfa'], gen(H) {
        const N = H.kies([300, 400, 500, 600]), L = H.n(0.80, 2.0, 2), n = H.int(1, 2), r = H.int(63, 66) * 10, g = H.kies([520, 532, 543]);
        const sr = n * r * 1e-9 * N * 1e3, sg = n * g * 1e-9 * N * 1e3; if (sr > 0.85) return this.gen(H);
        const xr = L.v * Math.tan(Math.asin(sr)), xg = L.v * Math.tan(Math.asin(sg)), dx = xr - xg, sig = 2;
        return { tekst: `Een rode laser (${r} nm) en een groene laser (${g} nm) schijnen tegelijk loodrecht op een tralie met ${N} krassen per mm. Het scherm staat ${L.t} m achter de tralie.<br>Bereken de afstand tussen de rode en de groene stip van de ${n === 1 ? 'eerste' : 'tweede'} orde aan dezelfde kant van het midden.`, antw: dx, dim: 'L', sig, eenheid: H.kies(['cm', 'mm']),
          uitleg: H.uitw([`<i>d</i> = ${sci(1e-3 / N, 3)} m, <i>ℓ</i> = ${L.t} m, <i>n</i> = ${n}`], 'Δ<i>x</i>', [`rood: sin α = ${k(sr, 4)} → α = ${k(deg(Math.asin(sr)), 2)}° → <i>x</i> = <i>ℓ</i> tan α = ${sci(xr, 3)} m`, `groen: sin α = ${k(sg, 4)} → α = ${k(deg(Math.asin(sg)), 2)}° → <i>x</i> = ${sci(xg, 3)} m`, `Δ<i>x</i> = ${sci(dx, 3)} m`]),
          valk: [[L.v * (sr - sg), 'Gebruik tan α voor <i>x</i>, niet sin α.'], [xr + xg, 'Beide stippen liggen aan dezelfde kant: neem het verschil.']] }; } },
    { id: 'g-klein', titel: 'Dubbelspleet met kleine hoeken', steun: ['b-dd'], gen(H) {
        const l = H.n(500, 690, 3), L = H.n(1.5, 4.0, 2), dmm = H.n(0.15, 0.60, 2), x = l.v * 1e-9 * L.v / (dmm.v * 1e-3), w = H.int(5, 10), xs = H.n(w * x * 1e3, w * x * 1e3, 2), d = l.v * 1e-9 * L.v / (xs.v / w * 1e-3), sig = 2;
        return { tekst: `Licht van ${l.t} nm valt op een dubbelspleet. Op een scherm ${L.t} m achter de spleten meet je dat ${w + 1} lichte strepen naast elkaar samen ${xs.t} mm beslaan (van het midden van de eerste tot het midden van de laatste). Voor kleine hoeken geldt <i>x</i> = λ<i>ℓ</i>/<i>d</i>, met <i>x</i> de afstand tussen twee naast elkaar liggende maxima.<br>Bereken de afstand <i>d</i> tussen de spleten.`, antw: d, dim: 'L', sig, eenheid: 'mm',
          uitleg: H.uitw([`${w + 1} strepen = ${w} tussenafstanden → <i>x</i> = ${xs.t}/${w} = ${H.f(xs.v / w, 3)} mm`, `λ = ${sci(l.v * 1e-9, 3)} m, <i>ℓ</i> = ${L.t} m`], '<i>d</i>', [`<i>d</i> = λ<i>ℓ</i>/<i>x</i> = ${sci(l.v * 1e-9, 3)} × ${L.t} / ${sci(xs.v / w * 1e-3, 3)} = ${sci(d, 3)} m`]),
          valk: [[l.v * 1e-9 * L.v / (xs.v / (w + 1) * 1e-3), `${w + 1} strepen hebben ${w} tussenafstanden.`], [l.v * 1e-9 * L.v / (xs.v * 1e-3), 'Deel de totale afstand eerst door het aantal tussenafstanden.']] }; } }
    /* /VWO-EXTRA */
  ]}
  ]
});
})();
