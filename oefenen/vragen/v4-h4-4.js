/* Individueel oefenen – VWO 4 · H4 Trillingen en golven · §4.4 Lopende golven
   Bron: Polaris natuurkunde vwo 4, blz. 122–127 (opgaven 32–42). Gebruikt window.V4H4 uit v4-h4-1.js.
   BiNaS zoekt de leerling zelf op (15A geluidssnelheid, 7A lichtsnelheid). De dopplerformule staat niet
   in de theorie: alleen in Rekenen – gevorderd, met de formule in de vraag (zoals in Toets B). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const W = window.V4H4, V = W.V, PI2 = W.TWEEPI;
const gered = x => x - Math.floor(x + 1e-9);
const temps = ['-20', '0', '20', '40'];

window.OEFENSETS['v4h4-4'] = {
  titel: '§4.4 Lopende golven',
  boek: 'Polaris vwo 4, §4.4 (blz. 122–123)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Lopende golf, transversaal en longitudinaal, golflengte, v = λf, faseverschil, (u,x)-diagram en dopplereffect.',
    items: [
    { id: 't01', v: 'Wat is een lopende golf?', o: ['Een trilling die wordt doorgegeven', 'Een voorwerp dat heen en weer beweegt', 'Water dat van de ene plek naar de andere stroomt', 'Een staande trilling in een snaar'], a: 0, uitleg: 'Een lopende golf is een trilling die wordt doorgegeven aan de omgeving.' },
    { id: 't02', v: 'Wat is een transversale golf?', o: ['Een golf waarbij de trilling loodrecht op de bewegingsrichting van de golf staat', 'Een golf waarbij de trilling in dezelfde richting is als de beweging van de golf', 'Een golf die loodrecht op een wand valt en daarna in dezelfde richting terugkaatst', 'Een golf die alleen in lucht bestaat'], a: 0, uitleg: 'Transversaal: trilling ⟂ voortplantingsrichting (bergen en dalen), zoals bij een watergolf.' },
    { id: 't03', v: 'Wat is een longitudinale golf?', o: ['Een golf waarbij de deeltjes heen en weer trillen in dezelfde richting als de golf', 'Een golf waarbij de deeltjes op en neer trillen, loodrecht op de richting van de golf', 'Een golf waarbij de deeltjes met de golf mee naar de overkant bewegen', 'Een golf in een gespannen touw'], a: 0, uitleg: 'Longitudinaal: trilling ∥ voortplantingsrichting (verdichtingen en verdunningen), zoals bij geluid.' },
    { id: 't04', v: 'Wat zie je bij een longitudinale golf?', o: ['Een opeenvolging van verdichtingen en verdunningen', 'Een opeenvolging van bergen en dalen loodrecht op de golf', 'Een opeenvolging van knopen en buiken', 'Cirkels die steeds groter worden'], a: 0, uitleg: 'Bij een geluidsgolf trilt de lucht heen en weer: verdichtingen en verdunningen.' },
    { id: 't05', v: 'Wat is de golflengte (λ)?', o: ['De lengte van één golf: de afstand die de golf in één trillingstijd aflegt', 'De lengte van een halve golf: de afstand van een berg tot het volgende dal', 'De afstand die de golf in één seconde aflegt door de tussenstof', 'De amplitude van de golf'], a: 0, fb: [null, 'Dat is een halve golflengte.', 'Dat is geen golflengte.', 'Dat is de maximale uitwijking.'], uitleg: 'In één trillingstijd legt de golf één golflengte af; bijvoorbeeld van berg tot berg.' },
    { id: 't06', v: 'Welke formule geeft de golfsnelheid?', o: ['<i>v</i> = λ<i>f</i> (of <i>v</i> = λ/<i>T</i>)', '<i>v</i> = λ/<i>f</i>', '<i>v</i> = <i>f</i>/λ', '<i>v</i> = λ<i>T</i>'], a: 0, uitleg: '<i>v</i> = λ/<i>T</i> = λ<i>f</i>.' },
    { id: 't07', v: 'Wat is de kop van een golf?', o: ['Het punt tot waar de golf op dat moment is gekomen', 'De hoogste berg van de golf op dat moment', 'De bron van de golf', 'Het punt van de golf dat op dat moment de grootste snelheid heeft'], a: 0, uitleg: 'De kop is het punt dat net begint te trillen (punt Q in figuur 4.13).' },
    { id: 't08', v: 'Hoe zie je in een momentopname van een golf in een koord hoe de bron begon te bewegen?', o: ['Aan de vorm vlak vóór de kop: een berg vóór de kop betekent dat de bron eerst omhoog ging', 'Aan de vorm vlak bij de bron: een berg bij de bron betekent dat de bron eerst omhoog ging', 'Aan de grootste uitwijking: zit die boven de evenwichtsstand, dan ging de bron eerst omhoog', 'Dat kun je niet zien'], a: 0, uitleg: 'Alle punten voeren na elkaar dezelfde trilling uit als de bron; de kop begint net, dus zoals de bron begon.' },
    { id: 't09', v: 'Wat is het faseverschil Δφ tussen twee punten van een golf?', o: ['Het aantal golflengtes (of perioden) dat tussen de twee punten zit', 'Het verschil in uitwijking tussen de twee punten op één tijdstip', 'De afstand tussen de twee punten, gemeten in meter', 'Het verschil in amplitude'], a: 0, uitleg: 'Δφ = Δ<i>x</i>/λ = Δ<i>t</i>/<i>T</i>.' },
    { id: 't10', v: 'Welke twee formules gelden voor het faseverschil?', o: ['Δφ = Δ<i>x</i>/λ en Δφ = Δ<i>t</i>/<i>T</i>', 'Δφ = λ/Δ<i>x</i> en Δφ = <i>T</i>/Δ<i>t</i>', 'Δφ = Δ<i>x</i> · λ en Δφ = Δ<i>t</i> · <i>T</i>', 'Δφ = Δ<i>x</i>/<i>T</i> en Δφ = Δ<i>t</i>/λ'], a: 0, uitleg: 'Afstand in golflengtes, of tijdsverschil in trillingstijden.' },
    { id: 't11', v: 'Wat is het verschil tussen een (<i>u</i>,<i>x</i>)-diagram en een (<i>u</i>,<i>t</i>)-diagram van een golf?', o: ['(<i>u</i>,<i>x</i>) is een momentopname van alle punten; (<i>u</i>,<i>t</i>) laat zien hoe één punt in de loop van de tijd beweegt', 'Er is geen verschil', '(<i>u</i>,<i>x</i>) hoort bij longitudinale golven, waarbij de deeltjes langs <i>x</i> trillen; (<i>u</i>,<i>t</i>) hoort bij transversale', '(<i>u</i>,<i>t</i>) is een momentopname van alle punten; (<i>u</i>,<i>x</i>) laat zien hoe één punt in de loop van de tijd beweegt'], a: 0, uitleg: 'In een (<i>u</i>,<i>x</i>)-diagram lees je λ af, in een (<i>u</i>,<i>t</i>)-diagram <i>T</i>.' },
    { id: 't12', v: 'Wat is het dopplereffect?', o: ['De waargenomen frequentie verandert doordat bron en waarnemer ten opzichte van elkaar bewegen', 'De waargenomen frequentie verandert doordat een golf terugkaatst tegen een stilstaande wand', 'De waargenomen amplitude neemt af doordat de golf zich over een groter oppervlak verdeelt', 'Een geluid klinkt harder als het dichterbij is'], a: 0, uitleg: 'Een naderende ambulance klinkt hoger, een wegrijdende lager.' },
    { id: 't13', v: 'Een ambulance met sirene komt op je af. Wat hoor je vergeleken met de echte toon van de sirene?', o: ['Een hogere toon', 'Een lagere toon', 'Dezelfde toon, maar harder', 'Dezelfde toon'], a: 0, uitleg: 'De golven worden aan de voorkant samengedrukt: kortere golflengte, hogere frequentie.' },
    { id: 't14', v: 'Waar hangt het dopplereffect van af?', o: ['Van de beweging van bron en waarnemer ten opzichte van elkaar', 'Alleen van de snelheid van de bron, niet van de waarnemer', 'Alleen van de snelheid van de waarnemer', 'Van de amplitude van het geluid en de afstand tot de bron'], a: 0, uitleg: 'Het maakt niet uit of de bron of de waarnemer beweegt: het gaat om de beweging ten opzichte van elkaar.' },
    { id: 't15', v: 'Een golf gaat van de ene stof naar een andere. Wat verandert er <b>niet</b>?', o: ['De frequentie', 'De golfsnelheid', 'De golflengte', 'Allemaal veranderen ze'], a: 0, uitleg: 'De frequentie wordt bepaald door de bron. Verandert <i>v</i>, dan verandert λ = <i>v</i>/<i>f</i>.' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Rekenen met v = λf, geluidssnelheid en lichtsnelheid opzoeken in BiNaS, faseverschil uit afstand of tijd.',
    templates: [
    { id: 'b-v', titel: 'Golfsnelheid', gen(H) {
        const l = H.n(0.20, 3.0, 2), f = H.n(0.50, 9.0, 2); const v = l.v * f.v;
        return { tekst: `In een touw loopt een golf met een golflengte van ${l.t} m en een frequentie van ${f.t} Hz.<br>Bereken de golfsnelheid.`, antw: v, dim: 'v', sig: Math.min(l.s, f.s), eenheid: 'm s⁻¹',
          valk: [[l.v / f.v, '<i>v</i> = λ<i>f</i>, niet λ/<i>f</i>.']],
          uitleg: H.uitw([`λ = ${l.t} m, <i>f</i> = ${f.t} Hz`], '<i>v</i>', [`<i>v</i> = λ<i>f</i> = ${l.t} × ${f.t} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'b-lambda', titel: 'Golflengte van geluid', gen(H) {
        const T = H.kies(temps), f = H.n(150, 4000, 2); const v = W.VLUCHT[T], l = v / f.v;
        return { tekst: `Een luidspreker zendt een toon uit met een frequentie van ${f.t} Hz. De temperatuur is ${W.graden(+T)}.<br>Bereken de golflengte. Zoek de geluidssnelheid op in ${W.T15A}.`, antw: l, dim: 'L', sig: Math.min(3, f.s), eenheid: l < 1 ? 'cm' : 'm',
          valk: [[343 / f.v, 'Let op de temperatuur: bij ' + W.graden(+T) + ' is de geluidssnelheid anders.'], [f.v / v, 'λ = <i>v</i>/<i>f</i>.']],
          uitleg: H.uitw([`<i>f</i> = ${f.t} Hz`, `${W.T15A}: lucht bij ${W.KELVIN(+T)} K → <i>v</i> = ${v} m s⁻¹`], 'λ', [`λ = <i>v</i>/<i>f</i> = ${v} / ${f.t} = ${H.f(l, 3)} m`]) }; } },
    { id: 'b-radio', titel: 'Frequentie van een radiogolf', gen(H) {
        const l = H.n(1.5, 500, 3); const f = W.C / l.v;
        return { tekst: `Een radiozender zendt golven uit met een golflengte van ${l.t} m. Radiogolven planten zich voort met de lichtsnelheid.<br>Bereken de frequentie. Zoek de lichtsnelheid op in BiNaS tabel 7A.`, antw: f, dim: 'f', sig: 3, eenheid: f > 1e8 ? 'MHz' : 'kHz',
          valk: [[l.v / W.C, '<i>f</i> = <i>c</i>/λ.']],
          uitleg: H.uitw([`λ = ${l.t} m`, '<i>c</i> = 3,00·10⁸ m s⁻¹ (BiNaS 7A)'], '<i>f</i>', [`<i>f</i> = <i>c</i>/λ = 3,00·10⁸ / ${l.t} = ${H.f(f, 3)} Hz`]) }; } },
    { id: 'b-dphix', titel: 'Faseverschil uit de afstand', gen(H) {
        const l = H.n(0.20, 2.0, 2), dx = H.n(0.30, 6.0, 2); const dp = dx.v / l.v;
        return { tekst: `Een golf heeft een golflengte van ${l.t} m. Twee punten liggen ${dx.t} m uit elkaar in de richting van de golf.<br>Bereken het faseverschil tussen de twee punten.`, antw: dp, dim: '-', sig: Math.min(l.s, dx.s),
          valk: [[l.v / dx.v, 'Δφ = Δ<i>x</i>/λ.'], [gered(dp), 'Dat is het gereduceerde faseverschil; gevraagd is het faseverschil.']],
          uitleg: H.uitw([`λ = ${l.t} m, Δ<i>x</i> = ${dx.t} m`], 'Δφ', [`Δφ = Δ<i>x</i>/λ = ${dx.t} / ${l.t} = ${H.f(dp, 3)}`]) }; } },
    { id: 'b-dphit', titel: 'Faseverschil uit het tijdsverschil', gen(H) {
        const f = H.n(2.0, 50, 2), dt = H.n(0.05, 2.0, 2); const dp = dt.v * f.v;
        return { tekst: `Een golf heeft een frequentie van ${f.t} Hz. Punt Q begint ${dt.t} s later te trillen dan punt P.<br>Bereken het faseverschil tussen P en Q.`, antw: dp, dim: '-', sig: Math.min(f.s, dt.s),
          valk: [[dt.v / f.v, 'Δφ = Δ<i>t</i>/<i>T</i> = Δ<i>t</i> · <i>f</i>.']],
          uitleg: H.uitw([`<i>f</i> = ${f.t} Hz, Δ<i>t</i> = ${dt.t} s`], 'Δφ', [`<i>T</i> = 1/<i>f</i> = ${H.f(1 / f.v, 3)} s`, `Δφ = Δ<i>t</i>/<i>T</i> = ${dt.t} / ${H.f(1 / f.v, 3)} = ${H.f(dp, 3)}`]) }; } },
    { id: 'b-gered', titel: 'Gereduceerd faseverschil', gen(H) {
        const n = H.int(1, 9), r = H.kies([0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 0.9]); const dp = n + r;
        return { tekst: `Twee punten op een golf liggen ${H.f(dp, 2)} golflengtes uit elkaar.<br>Hoe groot is het gereduceerde faseverschil?`, antw: r, dim: '-', sig: 1,
          valk: [[dp, 'Dat is het faseverschil. Trek de hele golflengtes eraf.']],
          uitleg: H.uitw([`Δ<i>x</i> = ${H.f(dp, 2)}λ`], 'Δφ<sub>r</sub>', [`Δφ = ${H.f(dp, 2)}`, `Δφ<sub>r</sub> = ${H.f(dp, 2)} − ${n} = ${H.f(r, 1)}`]) }; } },
    { id: 'b-lambdaaf', titel: 'Golflengte aflezen uit een (u,x)-diagram', gen(H) {
        const lam = H.kies([1.0, 1.5, 2.0, 2.5, 3.0]), n = H.kies([1.75, 2.25, 2.75]), A = H.kies([2, 3]); const xk = n * lam, xmax = Math.ceil(xk + 1);
        const fig = W.ux({ A, T: 1, lam, t: n, xmax, xstap: 0.25, xelke: 4, ystap: 0.5, yelke: 2, ymax: 4 });
        return { tekst: `Hiernaast zie je een momentopname van een golf in een koord.<br>Bepaal de golflengte.`, fig, antw: lam / 100, dim: 'L', sig: 2, eenheid: 'cm', marge: 0.04,
          valk: [[lam / 200, 'Van berg tot dal is een halve golflengte.'], [xk / 100, 'Dat is de afstand tot de kop, niet één golflengte.']],
          uitleg: H.uitw(['(<i>u</i>,<i>x</i>)-diagram'], 'λ', ['Eén golflengte: van berg tot berg (of van dal tot dal).', `Aflezen: λ = ${H.f(lam, 2)} cm`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Soorten golven, begin van de bron, bewegingsrichting van punten, faseverschil en dopplereffect.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een politiewagen met loeiende sirene rijdt langs je.<br><b>Hoe verandert de toon op het moment dat hij je passeert?</b>', o1: ['Van hoger naar lager', 'Van lager naar hoger', 'De toon blijft gelijk'], a1: 0,
      o2: ['Eerst nadert de bron (golven samengedrukt), daarna verwijdert hij zich (golven uitgerekt)', 'Eerst wordt het geluid harder en dus hoger, daarna wordt het geluid zachter en dus lager', 'Eerst duwt de wind het geluid naar je toe, daarna waait de wind het geluid van je af'], a2: 0, uitleg: 'Naderen: kortere λ, hogere <i>f</i>. Verwijderen: langere λ, lagere <i>f</i>.' },
    { id: 'u02', a: 0, gen(H) {
        const teken = H.kies([1, -1]), lam = 2, n = H.kies([1.75, 2.25, 2.5]);
        const fig = W.ux({ A: 2, T: 1, lam, t: n, teken, xmax: Math.ceil(n * lam + 1), xstap: 0.25, xelke: 4, ystap: 0.5, yelke: 2, ymax: 3, xlab: 'x (m)' });
        return { mc: true, v: 'Hiernaast zie je een momentopname van een golf die in een koord naar rechts loopt. De bron zit links (<i>x</i> = 0).<br><b>Hoe is de bron begonnen te bewegen?</b>', fig, o: teken > 0 ? ['Omhoog', 'Omlaag', 'Dat kun je niet zien', 'Naar rechts'] : ['Omlaag', 'Omhoog', 'Dat kun je niet zien', 'Naar rechts'],
          uitleg: `Kijk vlak vóór de kop: daar ${teken > 0 ? 'zit een berg' : 'zit een dal'}. De kop begint net te trillen en doet wat de bron in het begin deed: ${teken > 0 ? 'omhoog' : 'omlaag'}.` }; } },
    { id: 'u03', type: 'twee', v: 'Een golf loopt naar rechts door een koord. Punt P zit precies op de voorkant (rechterflank) van een berg, halverwege tussen top en evenwichtsstand.<br><b>Welke kant beweegt punt P op?</b>', o1: ['Omhoog', 'Omlaag', 'Naar rechts'], a1: 0,
      o2: ['De berg schuift naar rechts op, dus P komt straks hoger te liggen', 'Alle punten op een berg zijn al op het hoogste punt geweest en dalen', 'Punten in een koord bewegen met de golf mee, dus P gaat naar rechts'], a2: 0,
      fb2: [null, 'Alleen de punten aan de achterkant van de berg bewegen omlaag.', 'Bij een transversale golf trillen de punten loodrecht op de golfrichting.'], uitleg: 'Teken de golf een klein stukje verder naar rechts: P ligt dan hoger, dus beweegt omhoog.' },
    { id: 'u04', type: 'twee', v: 'Bij noisecancelling wordt omgevingsgeluid opgevangen en een halve trillingstijd vertraagd weer afgespeeld.<br><b>Waarom dooft het geluid dan uit?</b>', o1: ['De twee golven hebben een faseverschil van 0,5', 'Het vertraagde geluid is harder', 'Het vertraagde geluid heeft een andere frequentie'], a1: 0,
      o2: ['Waar de ene golf een berg heeft, heeft de andere een dal: ze heffen elkaar op', 'Een vertraagde golf heeft onderweg energie verloren en is dus altijd zwakker', 'Het oor hoort maar één golf tegelijk, en dat is de golf die het eerst aankomt'], a2: 0, uitleg: 'Δφ = 0,5: tegenfase. Bij gelijke amplitude is de som nul.' },
    { id: 'u05', type: 'twee', v: 'Noisecancelling werkt goed bij een laag, constant geluid (vliegtuig), maar niet bij spelende kinderen.<br><b>Waarom niet?</b>', o1: ['Het geluid verandert steeds van frequentie', 'Kinderen praten te zacht', 'Hoge tonen bestaan niet bij kinderen'], a1: 0,
      o2: ['Een vertraging van een halve trillingstijd past dan maar bij één frequentie tegelijk', 'Geluid van kinderen is longitudinaal, en alleen transversale golven doven elkaar uit', 'De microfoon kan geen hoge tonen opnemen, dus ook niet vertraagd afspelen'], a2: 0, uitleg: 'De vertraging is ½<i>T</i> van één frequentie; bij wisselende frequenties werkt dat niet.' },
    { id: 'u06', type: 'twee', v: 'Geluid gaat van lucht over in water. De geluidssnelheid in water is veel groter.<br><b>Wat gebeurt er met de golflengte?</b>', o1: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk'], a1: 0,
      o2: ['De frequentie blijft gelijk en λ = <i>v</i>/<i>f</i>', 'De frequentie wordt groter en λ blijft gelijk', 'De amplitude wordt kleiner'], a2: 0, uitleg: 'De bron bepaalt <i>f</i>; grotere <i>v</i> → grotere λ.' },
    { id: 'u07', type: 'twee', v: 'Een luidspreker zendt geluid uit. De amplitude van de conus is groter dan die van je trommelvlies.<br><b>Waardoor?</b>', o1: ['De energie van de golf verdeelt zich over een steeds groter oppervlak', 'Bij een grotere afstand tot de luidspreker neemt de frequentie af', 'De golflengte neemt onderweg af, en dan wordt de amplitude ook kleiner'], a1: 0,
      o2: ['Het geluid breidt zich in alle richtingen uit, dus per m² komt er minder energie aan', 'Het geluid wordt onderweg steeds lager, en bij een lagere toon hoort een kleinere amplitude', 'Het trommelvlies is kleiner dan de conus en trilt daardoor met een andere frequentie'], a2: 0, uitleg: 'Verder weg = minder energie per oppervlak = kleinere amplitude; de frequentie blijft gelijk.' },
    { id: 'u08', type: 'twee', v: 'Een steentje valt in water. Er wordt water naar beneden gedrukt en ernaast komt water omhoog.<br><b>Wat voor golf is een watergolf?</b>', o1: ['Een combinatie van transversaal en longitudinaal', 'Een zuiver transversale golf, met bergen en dalen', 'Zuiver longitudinaal'], a1: 0,
      o2: ['Het water beweegt op en neer én heen en weer in de richting van de golf', 'Water kan niet heen en weer bewegen, omdat de moleculen elkaar in de weg zitten', 'Het water beweegt alleen op en neer, loodrecht op de golf'], a2: 0, uitleg: 'Water is niet samendrukbaar en wordt opzij geduwd: de waterdeeltjes maken een draaibeweging.' },
    { id: 'u09', type: 'twee', v: 'Een straaljager vliegt sneller dan het geluid.<br><b>Wanneer hoor je hem?</b>', o1: ['Pas nadat hij al voorbij is', 'Voordat hij er is', 'Precies als hij boven je is'], a1: 0,
      o2: ['Het geluid komt achter het vliegtuig aan: alle golffronten liggen achter de bron', 'Geluid gaat door de lucht altijd sneller dan het vliegtuig en komt er dus vóór aan', 'Het dopplereffect maakt het geluid aan de voorkant sneller dan het vliegtuig'], a2: 0, uitleg: 'De bron is sneller dan zijn eigen golven; de cirkels liggen allemaal achter het vliegtuig.' },
    { id: 'u10', type: 'twee', v: 'Een bron die geluid maakt, beweegt steeds sneller. In een tekening zijn de golftoppen cirkels.<br><b>Hoe verandert het cirkelpatroon aan de voorkant?</b>', o1: ['De cirkels liggen dichter op elkaar', 'De cirkels liggen verder uit elkaar', 'Er verandert niets'], a1: 0,
      o2: ['De bron loopt zijn eigen golven achterna: kortere golflengte vóór de bron', 'Het geluid wordt aan de voorkant harder, en daardoor worden de cirkels groter', 'De frequentie waarmee de bron trilt neemt toe als de bron sneller beweegt'], a2: 0, uitleg: 'Vóór de bron worden de golven samengedrukt; bij de geluidssnelheid vallen ze samen.' },
    { id: 'u11', type: 'twee', v: 'Een geluidsgolf heeft een frequentie van 500 Hz. Je zit 3,50 m van de luidspreker.<br><b>Hangt het faseverschil tussen conus en trommelvlies af van de temperatuur?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['De geluidssnelheid en dus de golflengte hangen af van de temperatuur; Δφ = Δ<i>x</i>/λ', 'De frequentie van het geluid hangt af van de temperatuur, en Δφ = <i>f</i>·Δ<i>t</i>', 'Het faseverschil hangt alleen van de afstand af, en die is steeds 3,50 m'], a2: 0, uitleg: 'Andere temperatuur → andere <i>v</i> → andere λ → ander faseverschil.' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Faseverschil luidspreker–oor, golf in een koord, (u,t)-diagram van een punt, dopplerformule, aardbeving en geluidssnelheid meten.',
    templates: [
    { id: 'g-oor', titel: 'Faseverschil tussen luidspreker en oor', steun: ['b-lambda', 'b-dphix'], gen(H) {
        const T = H.kies(temps), f = H.n(200, 900, 2), d = H.n(1.5, 6.0, 3); const v = W.VLUCHT[T], l = v / f.v, dp = d.v / l, pr = gered(dp);
        if (pr < 0.05 || pr > 0.95) return this.gen(H);
        return { tekst: `Een luidspreker zendt een toon uit van ${f.t} Hz. Je zit op ${d.t} m afstand. De temperatuur is ${W.graden(+T)}.<br>Bereken het gereduceerde faseverschil tussen de conus van de luidspreker en je trommelvlies. Zoek de geluidssnelheid op in ${W.T15A}.`, antw: pr, dim: '-', sig: 2, marge: 0.04,
          valk: [[dp, 'Dat is het faseverschil; trek de hele golflengtes eraf.'], [gered(d.v * f.v / 343), 'Gebruik de geluidssnelheid bij ' + W.graden(+T) + '.']],
          uitleg: H.uitw([`<i>f</i> = ${f.t} Hz, Δ<i>x</i> = ${d.t} m`, `${W.T15A}: <i>v</i> = ${v} m s⁻¹ (${W.KELVIN(+T)} K)`], 'Δφ<sub>r</sub>', [`λ = <i>v</i>/<i>f</i> = ${v} / ${f.t} = ${H.f(l, 3)} m`, `Δφ = Δ<i>x</i>/λ = ${d.t} / ${H.f(l, 3)} = ${H.f(dp, 3)}`, `Δφ<sub>r</sub> = ${H.f(pr, 2)}`]) }; } },
    { id: 'g-koord', titel: 'Golf in een koord: frequentie uit een momentopname', steun: ['b-lambdaaf', 'b-v'], gen(H) {
        const lam = H.kies([0.20, 0.25, 0.40, 0.50]), n = H.kies([1.25, 1.5, 1.75, 2.25]), t = H.kies([0.25, 0.30, 0.35, 0.50]); const T = t / n, f = 1 / T, v = lam * f, xk = n * lam;
        const fig = W.ux({ A: 4, T, lam, t, xmax: Math.ceil((xk + 0.15) * 10) / 10, xstap: 0.05, xelke: 2, ystap: 1, yelke: 2, ymax: 6, xlab: 'x (m)' });
        return { tekst: `De linkerkant van een koord wordt op <i>t</i> = 0 s in trilling gebracht. Hiernaast zie je de stand van het koord op <i>t</i> = ${H.f(t, 2)} s.<br>Bereken de golfsnelheid.`, fig, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹', marge: 0.04,
          valk: [[lam / t, 'In ' + H.f(t, 2) + ' s heeft de golf ' + H.f(n, 3) + ' golflengtes afgelegd, niet één.']],
          uitleg: H.uitw([`stand op <i>t</i> = ${H.f(t, 2)} s`], '<i>v</i>', [`Aflezen: de kop is op <i>x</i> = ${H.f(xk, 3)} m`, `<i>v</i> = <i>x</i>/<i>t</i> = ${H.f(xk, 3)} / ${H.f(t, 2)} = ${H.f(v, 3)} m s⁻¹`, `(Of: ${H.f(n, 3)} golflengtes in ${H.f(t, 2)} s → <i>T</i> = ${H.f(T, 3)} s; λ = ${H.f(lam, 2)} m; <i>v</i> = λ/<i>T</i>.)`]) }; } },
    { id: 'g-punt', titel: 'Golfsnelheid uit het (u,t)-diagram van een punt', steun: ['b-v'], gen(H) {
        const t0 = H.kies([1.0, 1.5, 2.0]), T = H.kies([1.0, 1.5, 2.0]), d = H.kies([30, 40, 50, 60]); const v = d / 100 / t0, lam = v * T;
        const f = t => (t < t0 ? 0 : 4 * Math.sin(PI2 * (t - t0) / T));
        const fig = V.diagram({ x: { min: 0, max: 6, stap: 0.25, elke: 4, lab: 't (s)' }, y: { min: -5, max: 5, stap: 0.5, elke: 2, lab: 'u (cm)' }, lijnen: [V.kromme(f, 0, 6, 600)] });
        const wat = H.kies(['v', 'lam']);
        return { tekst: `Het uiteinde van een koord wordt op <i>t</i> = 0 s in trilling gebracht. Hiernaast staat het (<i>u</i>,<i>t</i>)-diagram van punt P, dat ${d} cm van de bron af ligt.<br>Bereken de ${wat === 'v' ? 'golfsnelheid' : 'golflengte'}.`, fig, antw: wat === 'v' ? v : lam, dim: wat === 'v' ? 'v' : 'L', sig: 2, eenheid: wat === 'v' ? 'm s⁻¹' : 'cm', marge: 0.04,
          valk: wat === 'v' ? [[d / 100 / T, 'Gebruik het moment waarop P begint te trillen, niet de trillingstijd.']] : [[d / 100 / t0, 'Dat is de golfsnelheid; λ = <i>vT</i>.']],
          uitleg: H.uitw([`afstand bron–P: ${d} cm`, '(<i>u</i>,<i>t</i>)-diagram van P'], wat === 'v' ? '<i>v</i>' : 'λ', [`P begint te trillen op <i>t</i> = ${H.f(t0, 2)} s`, `<i>v</i> = ${H.f(d / 100, 2)} / ${H.f(t0, 2)} = ${H.f(v, 3)} m s⁻¹`, ...(wat === 'lam' ? [`<i>T</i> = ${H.f(T, 2)} s (aflezen)`, `λ = <i>vT</i> = ${H.f(v, 3)} × ${H.f(T, 2)} = ${H.f(lam, 3)} m`] : [])]) }; } },
    { id: 'g-doppler', titel: 'Dopplereffect: rijdende bron', steun: ['b-lambda'], gen(H) {
        const fb = H.kies([375, 500, 440, 660]), vb = H.kies([60, 80, 90, 100, 110, 120]), nad = H.kies([true, false]); const v = 343, vbs = vb / 3.6, fw = fb * v / (nad ? v - vbs : v + vbs);
        return { tekst: `Een brandweerauto rijdt met ${vb} km h⁻¹ en zijn sirene heeft een toon van ${fb} Hz. Jij staat stil. De temperatuur is 20 °C.<br>Voor de waargenomen frequentie geldt: <i>f</i><sub>w</sub> = <i>f</i><sub>b</sub> · <i>v</i> / (<i>v</i> − <i>v</i><sub>b</sub>), met <i>v</i> de geluidssnelheid en <i>v</i><sub>b</sub> de snelheid van de bron <b>naar jou toe</b> (rijdt de bron van je af, dan is <i>v</i><sub>b</sub> negatief).<br>Bereken de frequentie die je hoort als de auto ${nad ? 'op je af komt' : 'van je af rijdt'}. Zoek de geluidssnelheid op in ${W.T15A}.`, antw: fw, dim: 'f', sig: 3, eenheid: 'Hz',
          valk: [[fb * v / (nad ? v + vbs : v - vbs), nad ? 'Een naderende bron geeft een hógere toon.' : 'Een bron die van je af rijdt, geeft een lágere toon: <i>v</i><sub>b</sub> is negatief.'], [fb * v / (nad ? v - vb : v + vb), 'Reken de snelheid om naar m s⁻¹.']],
          uitleg: H.uitw([`<i>f</i><sub>b</sub> = ${fb} Hz`, `<i>v</i><sub>b</sub> = ${nad ? '' : '−'}${vb} km h⁻¹ = ${nad ? '' : '−'}${H.f(vbs, 3)} m s⁻¹`, `${W.T15A}: <i>v</i> = 343 m s⁻¹`], '<i>f</i><sub>w</sub>', [`<i>f</i><sub>w</sub> = ${fb} × 343 / (343 ${nad ? '−' : '+'} ${H.f(vbs, 3)}) = ${H.f(fw, 4)} Hz`, nad ? '<span class="let">Naderen: hoger dan de echte toon.</span>' : '<span class="let">Verwijderen: lager dan de echte toon.</span>']) }; } },
    { id: 'g-dopplerw', titel: 'Dopplereffect: bewegende waarnemer', steun: ['b-v'], gen(H) {
        const fb = 440, vw = H.n(2.0, 8.0, 2), weg = H.kies([true, false]); const v = 343, fw = fb * (weg ? v - vw.v : v + vw.v) / v;
        return { tekst: `Een pianist speelt de a<sub>1</sub>. Een danser beweegt met ${vw.t} m s⁻¹ ${weg ? 'van de piano af' : 'naar de piano toe'}. De temperatuur is 20 °C.<br>Voor een bewegende waarnemer geldt: <i>f</i><sub>w</sub> = <i>f</i><sub>b</sub> · (<i>v</i> + <i>v</i><sub>w</sub>)/<i>v</i> als hij naar de bron toe beweegt en <i>f</i><sub>w</sub> = <i>f</i><sub>b</sub> · (<i>v</i> − <i>v</i><sub>w</sub>)/<i>v</i> als hij van de bron af beweegt.<br>Bereken de frequentie die de danser hoort. Zoek de frequentie van de a<sub>1</sub> op in ${W.T15C} en de geluidssnelheid in ${W.T15A}.`, antw: fw, dim: 'f', sig: 3, eenheid: 'Hz',
          valk: [[fb * (weg ? v + vw.v : v - vw.v) / v, weg ? 'Van de bron af: de toon wordt lager.' : 'Naar de bron toe: de toon wordt hoger.']],
          uitleg: H.uitw([`<i>f</i><sub>b</sub> = 440 Hz (${W.T15C})`, `<i>v</i><sub>w</sub> = ${vw.t} m s⁻¹, <i>v</i> = 343 m s⁻¹`], '<i>f</i><sub>w</sub>', [`<i>f</i><sub>w</sub> = 440 × (343 ${weg ? '−' : '+'} ${vw.t}) / 343 = ${H.f(fw, 4)} Hz`]) }; } },
    { id: 'g-meetv', titel: 'Geluidssnelheid meten met twee microfoons', steun: ['b-v'], gen(H) {
        const v = H.kies([259, 343, 965, 1484]), stof = { 259: 'koolstofdioxide', 343: 'lucht', 965: 'helium', 1484: 'water' }[v], d = H.n(0.80, 1.60, 3); const f = v / d.v;
        return { tekst: `Twee microfoons P en Q staan ${d.t} m uit elkaar op één lijn met een geluidsbron, in ${stof}. Je maakt de frequentie van de bron steeds hoger. Bij ${H.f(f, 3)} Hz is het gereduceerde faseverschil tussen P en Q voor het eerst weer 0 (het faseverschil is dan 1).<br>Bereken de geluidssnelheid.`, antw: v, dim: 'v', sig: 3, eenheid: 'm s⁻¹',
          valk: [[v / 2, 'Het faseverschil is 1: de afstand PQ is dan één hele golflengte.']],
          uitleg: H.uitw([`PQ = ${d.t} m`, `Δφ = 1 bij <i>f</i> = ${H.f(f, 3)} Hz`], '<i>v</i>', ['Δφ = Δ<i>x</i>/λ = 1 → λ = PQ', `<i>v</i> = λ<i>f</i> = ${d.t} × ${H.f(f, 3)} = ${H.f(v, 3)} m s⁻¹`]) }; } },
    /* VWO-EXTRA */
    { id: 'g-aardbeving', titel: 'Afstand tot een aardbeving', steun: ['b-v'], gen(H) {
        const vp = 6.0, vs = 3.5, dt = H.int(10, 60); const s = dt / (1 / vs - 1 / vp);
        return { tekst: `Bij een aardbeving ontstaan P-golven (longitudinaal, ${H.f(vp, 2)} km s⁻¹) en S-golven (transversaal, ${H.f(vs, 2)} km s⁻¹). Bij een meetstation komen de S-golven ${dt} s later aan dan de P-golven.<br>Bereken de afstand van het meetstation tot de beving.`, antw: s * 1000, dim: 'L', sig: 2, eenheid: 'km',
          valk: [[dt * vs * 1000, 'Je moet het tijdsverschil tussen beide golven gebruiken: <i>s</i>/<i>v</i><sub>S</sub> − <i>s</i>/<i>v</i><sub>P</sub> = Δ<i>t</i>.'], [dt * (vp - vs) * 1000, 'Het snelheidsverschil vermenigvuldigen met de tijd werkt niet: de golven lopen niet even lang.']],
          uitleg: H.uitw([`<i>v</i><sub>P</sub> = ${H.f(vp, 2)} km s⁻¹, <i>v</i><sub>S</sub> = ${H.f(vs, 2)} km s⁻¹`, `Δ<i>t</i> = ${dt} s`], '<i>s</i>', [`<i>t</i><sub>S</sub> − <i>t</i><sub>P</sub> = <i>s</i>/<i>v</i><sub>S</sub> − <i>s</i>/<i>v</i><sub>P</sub> = ${dt} s`, `<i>s</i> × (1/${H.f(vs, 2)} − 1/${H.f(vp, 2)}) = ${dt} → <i>s</i> × ${H.f(1 / vs - 1 / vp, 3)} = ${dt}`, `<i>s</i> = ${H.f(s, 3)} km`]) }; } },
    { id: 'g-diep', titel: 'Golven in ondiep water', steun: ['b-v'], gen(H) {
        const f = H.n(0.10, 0.40, 2), D = H.n(3.0, 25, 2); const v = Math.sqrt(W.G * D.v), l = v / f.v;
        return { tekst: `Voor golven in ondiep water geldt voor de golfsnelheid: <i>v</i> = √(<i>gD</i>), met <i>D</i> de waterdiepte. Een zeegolf met een frequentie van ${f.t} Hz komt in water van ${D.t} m diep.<br>Bereken de golflengte. Gebruik <i>g</i> = 9,81 m s⁻².`, antw: l, dim: 'L', sig: 2, eenheid: 'm',
          valk: [[v * f.v, 'λ = <i>v</i>/<i>f</i>, niet <i>v</i> · <i>f</i>.'], [W.G * D.v / f.v, 'Vergeet de wortel niet.']],
          uitleg: H.uitw([`<i>f</i> = ${f.t} Hz, <i>D</i> = ${D.t} m`, '<i>v</i> = √(<i>gD</i>)'], 'λ', [`<i>v</i> = √(9,81 × ${D.t}) = ${H.f(v, 3)} m s⁻¹`, `λ = <i>v</i>/<i>f</i> = ${H.f(v, 3)} / ${f.t} = ${H.f(l, 3)} m`]) }; } }
    /* /VWO-EXTRA */
  ]}
  ]
};
W.schoon(window.OEFENSETS['v4h4-4']);
})();
