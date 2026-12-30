/* Individueel oefenen – HAVO 5 · H7 Kracht en evenwicht · §7.1 De wetten van Newton
   Bron: Polaris natuurkunde havo 5, blz. 36–41 (theorie blz. 36–37, opgaven 1–11).
   HAVO-niveau: de theorie van §7.1 is gelijk aan vwo 5 §7.1; passende vragen en sjablonen komen uit v5-h7-1.js via H5H7.neem
   (schuifwrijving F_w,s,max = f·F_N met de formule in de vraag; zonder ½ρCwAv², kv², G-krachten en de VWO-EXTRA-sommen). Daarnaast eigen havo-sommen
   (modeltrein, raket, stopafstand).
   Dit bestand definieert ook window.H5H7 (neem, tekeningen, constanten): laad het ná v5-h7-*.js en vóór de andere h5-h7-bestanden. */
window.OEFENSETS = window.OEFENSETS || {};
window.H5H7 = (function () {
  const V = window.V5H7;
  /* verwijzingen naar figuren, opgaven en voorbeelden uit het vwo-boek weghalen (nummers wijken af) */
  const ZONDER = s => typeof s === 'string' ? s
    .replace(/\s*\([^()]*(figuur|opgave|voorbeeld)[^()]*\)/g, '')
    .replace(/,? zoals in voorbeeld \d+/g, '').replace(/kop-staart: /g, '').replace(/\s*\(§\d[^()]*\)/g, '') : s;
  function schoonObj(o) {
    if (!o || typeof o !== 'object') return o;
    ['v', 'uitleg', 'tekst', 'titel'].forEach(k => { if (typeof o[k] === 'string') o[k] = ZONDER(o[k]); });
    ['fb', 'fb1', 'fb2', 'o', 'o1', 'o2'].forEach(k => { if (Array.isArray(o[k])) o[k] = o[k].map(ZONDER); });
    if (Array.isArray(o.valk)) o.valk = o.valk.map(v => [v[0], ZONDER(v[1])]);
    return o;
  }
  /* neem(par, set, ['id', ['id', {overschrijf}]], vv): vraag of sjabloon uit een vwo-set overnemen (kopie); vv = voorvoegsel voor de id.
     Overschrijving 'voor' zet een zin vóór de gegenereerde vraag (bijv. de formule voor F_z,∥). */
  function neem(par, set, lijst, vv) {
    const s = window.OEFENSETS[par].sets.find(x => x.id === set), bron = s.items || s.templates;
    return lijst.map(e => {
      const [id, o] = Array.isArray(e) ? e : [e, {}]; const it = bron.find(x => x.id === id);
      if (!it) throw new Error('H5H7.neem: ' + par + ' ' + set + ' ' + id);
      const k = schoonObj(Object.assign({}, it, o));
      if (vv && !o.id) k.id = vv + id;
      delete k._schoon;
      if (it.gen && !o.gen) { const g0 = it.gen, voor = o.voor; delete k.voor; k.gen = function (H) { const g = schoonObj(g0.call(this, H)); if (voor && g) { if (g.tekst) g.tekst = voor + ' ' + g.tekst; else if (g.v) g.v = voor + ' ' + g.v; } return g; }; }
      return k;
    });
  }
  const SCHAAL = [5, 10, 20, 25, 50, 100, 200, 250, 500];
  return { V, neem, ZONDER, schoon: V.schoon, tek: V.tek, helling: V.helling, G: V.G, rad: V.rad, deg: V.deg, SCHAAL };
})();

(function () {
const K = window.H5H7, G = K.G;
const Fres = '<i>F</i><sub>res</sub>', Fz = '<i>F</i><sub>z</sub>';

window.OEFENSETS['h5h7-1'] = K.schoon({
  titel: '§7.1 De wetten van Newton',
  boek: 'Polaris havo 5, §7.1 (blz. 36–37)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Resulterende kracht, de drie wetten van Newton, traagheid, gewicht, normaalkracht en gewichtloosheid.',
    items: K.neem('v5h7-1', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't06', 't07', 't08', 't09', 't10', 'n2-t07', 'n2-t09', 'n3-t01', 'n3-t03', 'n3-t04', 'n3-t06', 'n4-t04', 'n4-t05', 'n4-t07', 'n4-t08']).concat([
    { id: 'h01', v: 'Wanneer is een voorwerp in krachtenevenwicht?', o: ['Als de resulterende kracht op het voorwerp 0 N is', 'Als er geen krachten op het voorwerp werken', 'Als alle krachten op het voorwerp even groot zijn', 'Alleen als het voorwerp stilstaat'], a: 0, fb: [null, 'Er mogen best krachten werken, als ze elkaar maar opheffen.', 'Ook de richtingen moeten kloppen: samen moeten ze 0 N geven.', 'Een voorwerp dat met constante snelheid rechtdoor beweegt, is ook in evenwicht.'], uitleg: 'Krachtenevenwicht: <i>F</i><sub>res</sub> = 0 N. Het voorwerp staat dan stil of beweegt met constante snelheid rechtdoor.' },
    { id: 'h02', v: 'Welke formule gebruik je voor de versnelling bij een eenparig versnelde beweging?', o: ['<i>a</i> = Δ<i>v</i>/Δ<i>t</i>', '<i>a</i> = Δ<i>s</i>/Δ<i>t</i>', '<i>a</i> = <i>v</i>·<i>t</i>', '<i>a</i> = <i>m</i>/<i>F</i>'], a: 0, fb: [null, 'Δ<i>s</i>/Δ<i>t</i> is de (gemiddelde) snelheid.', 'Dat geeft geen versnelling.', 'Uit <i>F</i><sub>res</sub> = <i>ma</i> volgt <i>a</i> = <i>F</i><sub>res</sub>/<i>m</i>.'], uitleg: 'De versnelling is de snelheidsverandering per seconde: <i>a</i> = Δ<i>v</i>/Δ<i>t</i> (in m s⁻²).' },
    { id: 'h03', v: 'Hoe heet de kracht die een ondergrond loodrecht op een voorwerp uitoefent?', o: ['De normaalkracht', 'Het gewicht', 'De zwaartekracht', 'De reactiekracht van de aarde'], a: 0, fb: [null, 'Het gewicht is de kracht van het voorwerp op de ondergrond.', 'De zwaartekracht is de kracht van de aarde op het voorwerp.', 'De aarde trekt aan het voorwerp; de ondergrond duwt ertegen.'], uitleg: 'De normaalkracht <i>F</i><sub>N</sub> werkt loodrecht op de ondergrond en vormt een krachtenpaar met het gewicht.' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eén stap: <i>F</i><sub>res</sub> = <i>ma</i>, <i>a</i> = Δ<i>v</i>/Δ<i>t</i>, het gewicht en schuifwrijving.',
    templates: K.neem('v5h7-1', 'basis', ['b-a', 'b-avt', 'b-rem', 'b-gewicht', 'b-pass', 'b-wrijf', 'b-spier', 'b-raak']).concat([
    { id: 'b-wagon', titel: 'Modeltrein: kracht op de wagons', gen(H) {
        const ml = H.n(0.80, 1.50, 3), mw = H.int(10, 30) * 10, a = H.n(0.15, 0.45, 2); const F = mw / 1000 * a.v;
        return { tekst: `Een locomotief van een modelspoorbaan (${ml.t} kg) trekt twee wagons met samen een massa van ${mw} g. De trein trekt op met een versnelling van ${a.t} m s⁻².<br>Bereken de kracht die de locomotief op de wagons uitoefent.`, antw: F, dim: 'F', sig: 2, eenheid: H.kies(['N', 'mN']),
          valk: [[(ml.v + mw / 1000) * a.v, 'Dat is de kracht op de hele trein. Op de wagons hoef je alleen hun eigen massa te versnellen.'], [mw * a.v, 'Reken de massa om naar kg: ' + mw + ' g = ' + H.f(mw / 1000, 3) + ' kg.']],
          uitleg: H.uitw([`<i>m</i><sub>wagons</sub> = ${mw} g = ${H.f(mw / 1000, 3)} kg`, `<i>a</i> = ${a.t} m s⁻²`], 'kracht van de locomotief op de wagons', ['De wagons hebben dezelfde versnelling als de locomotief.', `<i>F</i> = <i>m</i><sub>wagons</sub>·<i>a</i> = ${H.f(mw / 1000, 3)} × ${a.t} = ${H.f(F, 3)} N`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Traagheid, actie en reactie, krachtenparen, evenwicht en gewichtloosheid.',
    items: K.neem('v5h7-1', 'uitleg', ['u01', 'u02', 'u03', 'u04', 'u05', 'u07', 'u08', 'n2-u04', 'n2-u09', 'n3-u02', 'n3-u06', 'n4-u01', 'n4-u02', 'n4-u04', 'n4-u10', 'n4-u11']).concat([
    { id: 'h-bootje', type: 'twee', v: 'Je springt vanuit een roeibootje naar de kant. Het bootje schiet naar achteren.<br><b>Schiet een veel zwaardere boot net zo ver naar achteren?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De kracht op de boot is even groot, maar door de grotere massa is de versnelling veel kleiner', 'Een zware boot heeft zoveel traagheid dat er geen reactiekracht op werkt en hij dus blijft liggen', 'De kracht op een zware boot is groter, dus de versnelling is ook groter en hij gaat juist verder', 'De kracht op de boot hangt af van de massa van de boot'], a2: 0,
      fb1: [null, 'Kijk naar <i>F</i><sub>res</sub> = <i>ma</i>: bij dezelfde kracht hangt de versnelling af van de massa.'], fb2: [null, 'De reactiekracht is er altijd: de derde wet geldt voor elk voorwerp.', 'Je zet je met dezelfde kracht af, dus de kracht op de boot is even groot.', 'De kracht is de reactie op jouw afzet; die hangt af van hoe hard jij je afzet.'],
      uitleg: 'Jouw voet duwt de boot naar achteren (actie), de boot duwt jou naar voren (reactie). Bij dezelfde kracht is <i>a</i> = <i>F</i>/<i>m</i> voor een zware boot veel kleiner: die beweegt nauwelijks.' },
    { id: 'h-raket', type: 'twee', v: 'Een raket stoot met grote snelheid verbrandingsgassen naar achteren uit.<br><b>Heeft de raket lucht nodig om zich tegen af te zetten?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De raket duwt de gassen naar achteren; de gassen duwen de raket even hard naar voren', 'De raket duwt met de gassen tegen de lucht achter zich; die lucht duwt de raket naar voren', 'In de ruimte is geen lucht om tegen af te zetten; de motor werkt daar dus niet', 'De zwaartekracht duwt de raket omhoog'], a2: 0,
      fb1: [null, 'Raketten werken ook in de lege ruimte.'], fb2: [null, 'Het krachtenpaar zit tussen de raket en de gassen, niet tussen de gassen en de lucht.', 'Juist in de ruimte werkt een raketmotor goed.', 'De zwaartekracht werkt omlaag.'],
      uitleg: 'Derde wet: de raket oefent een kracht op de gassen uit naar achteren (actie); de gassen oefenen een even grote kracht op de raket uit naar voren (reactie). Daar is geen lucht voor nodig.' },
    { id: 'h-kistval', type: 'twee', v: 'Een kist valt van een tafel. Verwaarloos de luchtweerstand.<br><b>Werkt er tijdens de val een normaalkracht op de kist?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De kist drukt op geen enkele ondergrond, dus er is geen gewicht en geen normaalkracht', 'De kist beweegt steeds sneller naar beneden, dus de normaalkracht wordt juist groter', 'De normaalkracht verandert in de zwaartekracht', 'De tafel heeft de kist losgelaten, maar de reactiekracht blijft tijdens de val nog werken'], a2: 0,
      fb1: [null, 'Een normaalkracht kan alleen een ondergrond leveren.'], fb2: [null, 'Er is geen ondergrond meer om tegen te duwen.', 'Het zijn twee verschillende krachten.', 'De kist raakt de tafel niet meer.'],
      uitleg: 'Tijdens de val werkt alleen de zwaartekracht. De kist oefent geen kracht op een ondergrond uit: hij is gewichtloos, en er is geen normaalkracht.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: '(<i>v</i>,<i>t</i>)-diagrammen, schuifwrijving, raket, valtoren, veer en stopafstand.',
    templates: K.neem('v5h7-1', 'gevorderd', [['g-fietsvt', { steun: ['b-spier'] }], ['g-sprintf', { steun: ['b-wrijf'] }], ['g-remweg', { steun: ['b-wrijf'] }], ['g-valtoren', { steun: ['b-avt'] }], ['g-veer', { steun: ['b-gewicht'] }]]).concat([
    { id: 'g-raket', titel: 'Raket bij de start: stuwkracht', steun: ['b-a'], gen(H) {
        const m = H.int(50, 75) * 10, dv = H.int(20, 45) * 10, t = H.int(10, 20); const a = dv / t, F = m * 1000 * (a + G);
        return { tekst: `Een raket heeft bij de start een massa van ${m} ton. In de eerste ${t} s neemt de snelheid eenparig toe van 0 tot ${dv} m s⁻¹. De raket gaat recht omhoog; verwaarloos de luchtweerstand.<br>Bereken de stuwkracht van de motoren tijdens deze eerste ${t} s.`, antw: F, dim: 'F', sig: 2, eenheid: 'kN',
          valk: [[m * 1000 * a, 'Dat is de resulterende kracht. De stuwkracht moet ook de zwaartekracht overwinnen.'], [m * 1000 * (a - G), 'De zwaartekracht werkt tegen de stuwkracht in: tel hem op bij de resulterende kracht.'], [m * (a + G), '1 ton = 1000 kg.']],
          uitleg: H.uitw([`<i>m</i> = ${m} ton = ${m}·10³ kg`, `Δ<i>v</i> = ${dv} m s⁻¹, Δ<i>t</i> = ${t} s`], '<i>F</i><sub>stuw</sub>', [`<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${dv} / ${t} = ${H.f(a, 3)} m s⁻²`, `${Fres} = <i>ma</i> = ${m}·10³ × ${H.f(a, 3)} = ${H.f(m * 1000 * a, 3)} N`, `${Fz} = <i>mg</i> = ${m}·10³ × 9,81 = ${H.f(m * 1000 * G, 3)} N`, `${Fres} = <i>F</i><sub>stuw</sub> − ${Fz} → <i>F</i><sub>stuw</sub> = ${H.f(m * 1000 * a, 3)} + ${H.f(m * 1000 * G, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-stop', titel: 'Stopafstand bij een lagere maximumsnelheid', steun: ['b-avt'], gen(H) {
        const v1 = H.kies([50, 60, 80]), v2 = H.kies([30, 40]), a = H.n(4.5, 7.5, 2), tr = H.kies([0.7, 0.8, 1.0]);
        const s = v => v / 3.6 * tr + (v / 3.6) * (v / 3.6) / (2 * a.v), f = s(v1) / s(v2);
        const br = v => { const u = v / 3.6, t = u / a.v; return [u, t, u / 2 * t]; }, [u1, t1, r1] = br(v1), [u2, t2, r2] = br(v2);
        return { tekst: `In woonwijken wordt de maximumsnelheid vaak verlaagd van ${v1} km h⁻¹ naar ${v2} km h⁻¹. Een auto remt eenparig vertraagd met ${a.t} m s⁻². De reactietijd van de bestuurder is ${H.f(tr, 1)} s; in die tijd rijdt de auto met constante snelheid door.<br>De stopafstand = reactieafstand + remweg.<br>Bereken met welke factor de stopafstand kleiner wordt.`, antw: f, dim: '-', sig: 2, marge: 0.03,
          valk: [[v1 / v2, 'De stopafstand is niet evenredig met de snelheid: de remweg groeit veel sneller.'], [(v1 / v2) ** 2, 'Vergeet de reactieafstand niet.']],
          uitleg: H.uitw([`<i>v</i> = ${v1} km h⁻¹ = ${H.f(u1, 3)} m s⁻¹ en ${v2} km h⁻¹ = ${H.f(u2, 3)} m s⁻¹`, `<i>a</i> = ${a.t} m s⁻², <i>t</i><sub>reactie</sub> = ${H.f(tr, 1)} s`], 'factor', [`${v1} km h⁻¹: reactieafstand = ${H.f(u1, 3)} × ${H.f(tr, 1)} = ${H.f(u1 * tr, 3)} m; remtijd = ${H.f(u1, 3)} / ${a.t} = ${H.f(t1, 3)} s; remweg = <i>v</i><sub>gem</sub>·<i>t</i> = ${H.f(u1 / 2, 3)} × ${H.f(t1, 3)} = ${H.f(r1, 3)} m; stopafstand = ${H.f(s(v1), 3)} m`, `${v2} km h⁻¹: reactieafstand = ${H.f(u2 * tr, 3)} m; remtijd = ${H.f(t2, 3)} s; remweg = ${H.f(r2, 3)} m; stopafstand = ${H.f(s(v2), 3)} m`, `factor = ${H.f(s(v1), 3)} / ${H.f(s(v2), 3)} = ${H.f(f, 3)}`]) }; } },
    { id: 'g-trein', titel: 'Modeltrein: kracht van de rails op de locomotief', steun: ['b-wagon'], gen(H) {
        const ml = H.n(0.80, 1.50, 3), mw = H.int(10, 30) * 10, v = H.n(0.30, 0.90, 2), t = H.n(1.5, 4.0, 2); const a = v.v / t.v, F = (ml.v + mw / 1000) * a;
        return { tekst: `Een locomotief van een modelspoorbaan (${ml.t} kg) trekt wagons met samen een massa van ${mw} g. De trein trekt vanuit stilstand eenparig op en heeft na ${t.t} s een snelheid van ${v.t} m s⁻¹. Verwaarloos de weerstandskrachten.<br>Bereken de kracht die de rails op de locomotief uitoefenen.`, antw: F, dim: 'F', sig: 2, eenheid: H.kies(['N', 'mN']),
          valk: [[ml.v * a, 'De rails moeten de hele trein versnellen: tel de massa van de wagons mee.'], [mw / 1000 * a, 'Dat is de kracht op de wagons alleen.'], [(ml.v + mw) * a, 'Reken de massa van de wagons om naar kg.']],
          uitleg: H.uitw([`<i>m</i> = ${ml.t} + ${H.f(mw / 1000, 3)} = ${H.f(ml.v + mw / 1000, 3)} kg`, `Δ<i>v</i> = ${v.t} m s⁻¹, Δ<i>t</i> = ${t.t} s`], 'kracht van de rails op de locomotief', [`<i>a</i> = Δ<i>v</i>/Δ<i>t</i> = ${v.t} / ${t.t} = ${H.f(a, 3)} m s⁻²`, `De kracht van de rails is de resulterende kracht op de hele trein: ${Fres} = <i>ma</i> = ${H.f(ml.v + mw / 1000, 3)} × ${H.f(a, 3)} = ${H.f(F, 3)} N`]) }; } }
  ])}
  ]
});
})();
