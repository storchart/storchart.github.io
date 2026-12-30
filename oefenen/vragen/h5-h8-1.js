/* Individueel oefenen – HAVO 5 · H8 Energie · §8.1 Behoud van energie
   Bron: Polaris natuurkunde havo 5, blz. 64–69 (theorie blz. 64–65, opgaven 1–13).
   HAVO-niveau: de theorie van §8.1 is (zonder veerenergie en potentiële energie) gelijk aan vwo 5 §8.1; passende vragen en
   sjablonen komen uit v5-h8-1.js via H5H8.neem. Veerenergie ½Cu² staat bij havo niet in de theorie (alleen in de examentraining):
   alleen in Rekenen – gevorderd, met de formule in de vraag. Wet van behoud van energie als E_tot,in = E_tot,uit (zoals het havo-boek).
   Eigen havo-sommen: bal omhoog met luchtweerstand (voorbeeld 1), kogelstoten, stuiterbal in procenten, vallen met warmte.
   Dit bestand definieert ook window.H5H8 (neem, schoon, constanten): laad het ná v5-h8-*.js en vóór de andere h5-h8-bestanden. */
window.OEFENSETS = window.OEFENSETS || {};
window.H5H8 = (function () {
  const G = 9.81;
  /* verwijzingen naar figuren, opgaven en voorbeelden uit het vwo-boek weghalen (nummers wijken af) */
  const ZONDER = s => typeof s === 'string' ? s
    .replace(/\s*\((zie |vergelijk )?(figuur|opgave|voorbeeld)[^()]*\)/g, '')
    .replace(/\s*\([^()]*(figuur|opgave|voorbeeld) \d[^()]*\)/g, '')
    .replace(/Kijk naar voorbeeld \d+: ?/g, 'Kijk naar ').replace(/ΣE<sub>in<\/sub>/g, 'E<sub>tot,in</sub>').replace(/ΣE<sub>uit<\/sub>/g, 'E<sub>tot,uit</sub>') : s;
  function schoonObj(o) {
    if (!o || typeof o !== 'object') return o;
    ['v', 'uitleg', 'tekst', 'titel'].forEach(k => { if (typeof o[k] === 'string') o[k] = ZONDER(o[k]); });
    ['fb', 'fb1', 'fb2', 'o', 'o1', 'o2'].forEach(k => { if (Array.isArray(o[k])) o[k] = o[k].map(ZONDER); });
    if (Array.isArray(o.valk)) o.valk = o.valk.map(v => [v[0], ZONDER(v[1])]);
    return o;
  }
  /* neem(par, set, ['id', ['id', {overschrijf}]], vv): vraag of sjabloon uit een vwo-set overnemen (kopie); vv = voorvoegsel voor de id.
     Overschrijving 'voor' zet een zin vóór de gegenereerde vraag (bijv. een formule die bij havo niet in de theorie staat). */
  function neem(par, set, lijst, vv) {
    const s = window.OEFENSETS[par].sets.find(x => x.id === set), bron = s.items || s.templates;
    return lijst.map(e => {
      const [id, o] = Array.isArray(e) ? e : [e, {}]; const it = bron.find(x => x.id === id);
      if (!it) throw new Error('H5H8.neem: ' + par + ' ' + set + ' ' + id);
      const k = schoonObj(Object.assign({}, it, o));
      if (vv && !o.id) k.id = vv + id;
      delete k._schoon;
      if (it.gen && !o.gen) { const g0 = it.gen, voor = o.voor; delete k.voor; k.gen = function (H) { const g = schoonObj(g0.call(this, H)); if (voor && g) { if (g.tekst) g.tekst = voor + ' ' + g.tekst; else if (g.v) g.v = voor + ' ' + g.v; } return g; }; }
      return k;
    });
  }
  /* valkuilen die (bijna) samenvallen met het antwoord weghalen; 'steun' alleen naar basissjablonen die in deze paragraaf bestaan */
  function schoon(par) {
    const bas = ((par.sets || []).find(s => s.id === 'basis') || { templates: [] }).templates.map(t => t.id);
    const was = t => { if (t._schoon) return; const gen = t.gen; t._schoon = true;
      t.gen = function (H) { const g = gen.call(this, H); if (g && g.valk && isFinite(g.antw)) g.valk = g.valk.filter(v => isFinite(v[0]) && Math.abs(v[0] - g.antw) > 0.04 * Math.abs(g.antw)); return g; }; };
    (par.sets || []).forEach(st => (st.templates || []).forEach(t => { was(t); if (t.steun) { t.steun = t.steun.filter(x => bas.includes(x)); if (!t.steun.length) delete t.steun; } }));
    (par.combi || []).forEach(was);
    return par;
  }
  const VEER = 'Voor de veerenergie geldt <i>E</i><sub>v</sub> = ½<i>Cu</i>², met <i>C</i> de veerconstante in N m⁻¹ en <i>u</i> de uitrekking (of indrukking) in m.';
  /* stookwaarden BiNaS 7e editie, tabel 28B */
  const STOOK = {
    vast: { bruinkool: 21e6, hout: 16e6, steenkool: 29e6, turf: 11e6 },
    vloeibaar: { alcohol: 22e9, benzine: 33e9, gasolie: 36e9, spiritus: 18e9, stookolie: 40e9 },
    gas: { 'Gronings aardgas': 32e6, waterstof: 10.8e6, methaan: 35.8e6, propaan: 93.8e6 }
  };
  return { G, neem, ZONDER, schoon, VEER, STOOK };
})();

(function () {
const K = window.H5H8, G = K.G;
const Ek = '<i>E</i><sub>k</sub>', Ez = '<i>E</i><sub>z</sub>', Ev = '<i>E</i><sub>v</sub>';

window.OEFENSETS['h5h8-1'] = K.schoon({
  titel: '§8.1 Behoud van energie',
  boek: 'Polaris havo 5, §8.1 (blz. 64–65)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', type: 'mc', info: 'Energievormen, kinetische energie, zwaarte-energie en de wet van behoud van energie.',
    items: K.neem('v5h8-1', 'theorie', ['t01', 't02', 't03', 't07', 't10', 't11', 't13', 't14',
      ['t15', { o: ['<i>E</i><sub>tot,in</sub> = <i>E</i><sub>tot,uit</sub>', '<i>E</i><sub>tot,in</sub> > <i>E</i><sub>tot,uit</sub>', '<i>E</i><sub>k</sub> = <i>E</i><sub>z</sub>', '<i>E</i><sub>tot,in</sub> + <i>E</i><sub>tot,uit</sub> = 0'],
        uitleg: '<i>E</i><sub>tot,in</sub> = <i>E</i><sub>tot,uit</sub>: de totale energie vóór de omzetting is gelijk aan de totale energie na de omzetting.' }],
      't16', 't17', 't18', 't19', 't20', 't21', 't22', 't23', 't24']).concat([
    { id: 'h01', v: 'Welke energie gebruiken elektrische apparaten volgens de tekst?', o: ['Elektrische energie', 'Chemische energie', 'Zwaarte-energie', 'Stralingsenergie'], a: 0,
      uitleg: 'Elektrische apparaten gebruiken elektrische energie; een lamp zet die om in stralingsenergie en warmte.' },
    { id: 'h02', v: 'Een bal wordt met snelheid <i>v</i><sub>begin</sub> omhooggegooid en komt weer op de grond. Er is luchtweerstand. Hoe is <i>v</i><sub>eind</sub> vergeleken met <i>v</i><sub>begin</sub>?', o: ['Kleiner, want er is warmte ontstaan', 'Even groot, want energie blijft behouden', 'Groter, want de bal valt van grote hoogte', 'Kleiner, want er is zwaarte-energie verdwenen'], a: 0,
      fb: [null, 'De totale energie blijft gelijk, maar een deel is warmte geworden.', 'Bovenaan heeft de bal hooguit de energie waarmee hij begon.', 'Energie verdwijnt nooit; ze wordt omgezet in warmte.'],
      uitleg: 'Door de luchtweerstand ontstaat warmte. Er blijft minder kinetische energie over: <i>v</i><sub>eind</sub> < <i>v</i><sub>begin</sub>.' },
    { id: 'h03', v: 'Een bal valt van hoogte <i>h</i> naar de grond (positie 2 → 3) met luchtweerstand. Welke energievergelijking hoort daarbij?', o: ['<i>mgh</i> = ½<i>mv</i>²<sub>eind</sub> + <i>Q</i>', '<i>mgh</i> + <i>Q</i> = ½<i>mv</i>²<sub>eind</sub>', '<i>mgh</i> = ½<i>mv</i>²<sub>eind</sub>', '½<i>mv</i>²<sub>eind</sub> = <i>Q</i>'], a: 0,
      fb: [null, 'De warmte ontstaat tijdens de val: die hoort aan de kant van de energie ná de omzetting.', 'Dan vergeet je de warmte door de luchtweerstand.', 'De zwaarte-energie aan het begin ontbreekt.'],
      uitleg: '<i>E</i><sub>z</sub> = <i>E</i><sub>k</sub> + <i>Q</i> → <i>mgh</i> = ½<i>mv</i>²<sub>eind</sub> + <i>Q</i>.' },
    { id: 'h04', v: 'Welke van deze energievormen is <b>geen</b> mechanische energie?', o: ['Warmte', 'Kinetische energie', 'Zwaarte-energie', 'Veerenergie'], a: 0,
      uitleg: 'Kinetische energie, zwaarte-energie en veerenergie zijn mechanische energie. Warmte, elektrische en chemische energie niet.' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eén stap: <i>E</i><sub>k</sub> = ½<i>mv</i>², <i>E</i><sub>z</sub> = <i>mgh</i> en warmte bij afremmen.',
    templates: K.neem('v5h8-1', 'basis', ['b-ek', 'b-v', 'b-mk', 'b-ez', 'b-h', 'b-mz', 'b-q']).concat([
    { id: 'b-ekkmh', titel: '<i>E</i><sub>k</sub> met km h⁻¹', gen(H) {
        const v = H.int(12, 40), m = H.int(55, 110); const vs = v / 3.6, E = 0.5 * m * vs * vs;
        return { tekst: `Een fietser (samen met de fiets ${m} kg) rijdt ${v} km h⁻¹.<br>Bereken de kinetische energie.`, antw: E, dim: 'E', sig: 2, eenheid: H.kies(['J', 'kJ']),
          valk: [[0.5 * m * v * v, 'Reken de snelheid eerst om naar m s⁻¹ (delen door 3,6).'], [m * vs * vs, 'Vergeet de ½ niet.'], [0.5 * m * vs, 'De snelheid staat in het kwadraat.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>v</i> = ${v} km h⁻¹ = ${v}/3,6 = ${H.f(vs, 3)} m s⁻¹`], Ek, [`${Ek} = ½<i>mv</i>² = ½ × ${m} × ${H.f(vs, 3)}² = ${H.f(E, 3)} J`]) }; } },
    { id: 'b-ezg', titel: '<i>E</i><sub>z</sub> met massa in gram', gen(H) {
        const m = H.int(40, 900), h = H.n(1.2, 12, 2); const E = m / 1000 * G * h.v;
        return { tekst: `Een vogel van ${m} g zit op een tak, ${h.t} m boven de grond.<br>Bereken de zwaarte-energie van de vogel ten opzichte van de grond.`, antw: E, dim: 'E', sig: 2, eenheid: 'J',
          valk: [[m * G * h.v, 'Reken de massa om naar kg: ' + m + ' g = ' + H.f(m / 1000, 3) + ' kg.'], [m / 1000 * h.v, 'Vermenigvuldig ook met <i>g</i> = 9,81 m s⁻².']],
          uitleg: H.uitw([`<i>m</i> = ${m} g = ${H.f(m / 1000, 3)} kg`, `<i>h</i> = ${h.t} m`, '<i>g</i> = 9,81 m s⁻²'], Ez, [`${Ez} = <i>mgh</i> = ${H.f(m / 1000, 3)} × 9,81 × ${h.t} = ${H.f(E, 3)} J`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', type: 'mc', info: 'Wat gebeurt er met de energie als massa, snelheid of hoogte verandert, en waar blijft de energie?',
    items: K.neem('v5h8-1', 'uitleg', ['u01', 'u02', 'u03', 'u06', 'u07', 'u08', 'u09', 'u10', 'u11', 'u15', 'u16', 'u17', 'u18', 'u20']).concat([
    { id: 'h-berg', type: 'twee', v: 'Een wandelaar staat boven op een berg. Even later staat hij in het dal.<br><b>Waar heeft hij de meeste zwaarte-energie?</b>', o1: ['Op de berg', 'In het dal'], a1: 0,
      o2: ['De zwaarte-energie is recht evenredig met de hoogte', 'In het dal heeft hij meer snelheid gehad', 'De zwaarte-energie hangt alleen van de massa af', 'Op de berg is de valversnelling groter'], a2: 0,
      fb1: [null, 'Kijk naar <i>E</i><sub>z</sub> = <i>mgh</i>.'], fb2: [null, 'Snelheid hoort bij kinetische energie.', 'Ook de hoogte telt mee: <i>E</i><sub>z</sub> = <i>mgh</i>.', '<i>g</i> is (vrijwel) overal 9,81 m s⁻².'],
      uitleg: '<i>E</i><sub>z</sub> = <i>mgh</i>: bij dezelfde massa geldt hoe hoger, hoe meer zwaarte-energie.' },
    { id: 'h-kogel', type: 'twee', v: 'Een kogelstoter laat de kogel op 1,9 m hoogte los. De kogel komt even later op de grond.<br><b>Is de snelheid bij het neerkomen groter dan bij het loslaten?</b> (Verwaarloos de luchtweerstand.)', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Bij het loslaten heeft de kogel kinetische én zwaarte-energie; onderaan is alles kinetische energie', 'De kogel verliest tijdens de vlucht massa, en bij dezelfde energie hoort dan een grotere snelheid', 'De zwaarte-energie wordt omgezet in warmte', 'De energie blijft behouden, dus de kinetische energie en de snelheid blijven de hele vlucht gelijk'], a2: 0,
      fb1: [null, 'Denk aan de zwaarte-energie die de kogel op 1,9 m hoogte nog heeft.'], fb2: [null, 'De massa verandert niet.', 'Zonder luchtweerstand ontstaat er geen warmte.', 'De totale energie blijft gelijk, maar de verdeling verandert.'],
      uitleg: 'Bij het loslaten: <i>E</i><sub>tot</sub> = <i>E</i><sub>k</sub> + <i>E</i><sub>z</sub>. Bij het neerkomen is <i>E</i><sub>z</sub> = 0, dus <i>E</i><sub>k</sub> is groter: de snelheid is groter.' },
    { id: 'h-stuiter', type: 'twee', v: 'Een stuiterbal valt op de grond en wordt even ingedeukt.<br><b>In welke energievorm is de kinetische energie op het moment van de grootste indeuking omgezet?</b>', o1: ['Veerenergie (en een beetje warmte)', 'Zwaarte-energie (en wat warmte)'], a1: 0,
      o2: ['De bal is dan even stil en ingedrukt, zoals een veer', 'De bal is dan op zijn laagste punt en heeft geen energie', 'De bal heeft dan de grootste snelheid van de hele val', 'De bal is dan gewichtloos'], a2: 0,
      fb1: [null, 'Op het laagste punt is de zwaarte-energie juist het kleinst.'], fb2: [null, 'Het gaat om de vorm van de bal, niet om de hoogte.', 'Op dat moment staat de bal even stil.', 'Dat speelt hier geen rol.'],
      uitleg: 'Bij het indeuken wordt kinetische energie omgezet in veerenergie (en wat warmte). Bij het uitdeuken wordt de veerenergie weer kinetische energie.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🚀', info: 'Meerdere stappen met de wet van behoud van energie: vallen, achtbanen, warmte, diagrammen; veerenergie met de formule in de vraag.',
    templates: K.neem('v5h8-1', 'gevorderd', ['g-val', 'g-achtbaan', 'g-helling', 'g-grafiek', 'g-staaf', 'g-tabel', 'g-fiets-rem',
      ['g-veer-omhoog', { voor: K.VEER }], ['g-pijl', { voor: K.VEER }]]).concat([
    { id: 'g-bal-omhoog', titel: 'Bal omhoog met luchtweerstand: warmte', steun: ['b-ekkmh', 'b-ez'], gen(H) {
        const m = H.int(300, 600), v = H.int(30, 50), h = H.n(2.5, 4.5, 2); const vs = v / 3.6, Ekb = 0.5 * m / 1000 * vs * vs, Ezh = m / 1000 * G * h.v, Q = Ekb - Ezh;
        if (Q < 0.15 * Ekb) return this.gen(H);
        return { tekst: `Een bal van ${m} g wordt met een snelheid van ${v} km h⁻¹ recht omhoog geschoten. Door de luchtweerstand bereikt hij een hoogte van ${h.t} m.<br>Bereken hoeveel warmte er tijdens de beweging omhoog ontstaat.`, antw: Q, dim: 'E', sig: 2, eenheid: 'J',
          valk: [[Ekb, 'Dat is de kinetische energie bij de start. Een deel daarvan wordt zwaarte-energie.'], [Ezh, 'Dat is de zwaarte-energie in het hoogste punt.'], [0.5 * m / 1000 * v * v - Ezh, 'Reken de snelheid om naar m s⁻¹.']],
          uitleg: H.uitw([`<i>m</i> = ${m} g = ${H.f(m / 1000, 3)} kg`, `<i>v</i><sub>begin</sub> = ${v} km h⁻¹ = ${H.f(vs, 3)} m s⁻¹`, `<i>h</i> = ${h.t} m`], '<i>Q</i>', [`<i>E</i><sub>tot,in</sub> = <i>E</i><sub>tot,uit</sub> → ${Ek} = ${Ez} + <i>Q</i>`, `${Ek} = ½ × ${H.f(m / 1000, 3)} × ${H.f(vs, 3)}² = ${H.f(Ekb, 3)} J`, `${Ez} = ${H.f(m / 1000, 3)} × 9,81 × ${h.t} = ${H.f(Ezh, 3)} J`, `<i>Q</i> = ${H.f(Ekb, 3)} − ${H.f(Ezh, 3)} = ${H.f(Q, 3)} J`]) }; } },
    { id: 'g-kogel', titel: 'Kogelstoten: snelheid bij het neerkomen', steun: ['b-ek', 'b-v'], gen(H) {
        const m = H.kies([4.00, 5.00, 6.00, 7.26]), h = H.n(1.8, 2.2, 2), v0 = H.n(10, 14, 2); const E0 = 0.5 * m * v0.v * v0.v + m * G * h.v, v = Math.sqrt(2 * E0 / m);
        return { tekst: `Een kogelstoter stoot een kogel van ${H.f(m, 3)} kg weg. Bij het loslaten is de kogel ${h.t} m boven de grond en heeft hij een snelheid van ${v0.t} m s⁻¹. Verwaarloos de luchtweerstand.<br>Bereken de snelheid waarmee de kogel op de grond komt.`, antw: v, dim: 'v', sig: 2,
          valk: [[v0.v, 'Bij het neerkomen is ook de zwaarte-energie omgezet in kinetische energie.'], [Math.sqrt(2 * G * h.v), 'De kogel had bij het loslaten al kinetische energie.']],
          uitleg: H.uitw([`<i>m</i> = ${H.f(m, 3)} kg`, `<i>h</i> = ${h.t} m`, `<i>v</i><sub>begin</sub> = ${v0.t} m s⁻¹`], '<i>v</i><sub>eind</sub>', [`<i>E</i><sub>tot,in</sub> = ${Ek} + ${Ez} = ½ × ${H.f(m, 3)} × ${v0.t}² + ${H.f(m, 3)} × 9,81 × ${h.t} = ${H.f(E0, 3)} J`, `onderaan is alles kinetische energie: ½<i>mv</i>² = ${H.f(E0, 3)} J`, `<i>v</i> = √(2 × ${H.f(E0, 3)} / ${H.f(m, 3)}) = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-stuiter-pct', titel: 'Stuiterbal: percentage warmte', steun: ['b-ez'], gen(H) {
        const m = H.int(10, 60), h0 = H.n(1.5, 2.5, 2), f = H.r(0.55, 0.8); const h1 = Math.round(h0.v * f * 100) / 100, p = (h0.v - h1) / h0.v * 100;
        return { tekst: `Een stuiterbal van ${m} g wordt losgelaten op ${h0.t} m hoogte. Na de eerste stuit komt hij tot ${H.f(h1, 3)} m.<br>Bereken hoeveel procent van de energie bij de stuit is omgezet in warmte.`, antw: p, dim: 'pct', sig: 2,
          valk: [[h1 / h0.v * 100, 'Dat is het deel dat over is. Gevraagd is het deel dat warmte is geworden.']],
          uitleg: H.uitw([`<i>m</i> = ${m} g = ${H.f(m / 1000, 3)} kg`, `<i>h</i><sub>0</sub> = ${h0.t} m, <i>h</i><sub>1</sub> = ${H.f(h1, 3)} m`], 'percentage warmte', [`${Ez},0 = ${H.f(m / 1000, 3)} × 9,81 × ${h0.t} = ${H.f(m / 1000 * G * h0.v, 3)} J`, `${Ez},1 = ${H.f(m / 1000, 3)} × 9,81 × ${H.f(h1, 3)} = ${H.f(m / 1000 * G * h1, 3)} J`, `<i>Q</i> = verschil = ${H.f(m / 1000 * G * (h0.v - h1), 3)} J → ${H.f(m / 1000 * G * (h0.v - h1), 3)} / ${H.f(m / 1000 * G * h0.v, 3)} × 100% = ${H.f(p, 3)}%`, '(Omdat <i>m</i> en <i>g</i> wegvallen, kan het ook met de hoogtes: (<i>h</i><sub>0</sub> − <i>h</i><sub>1</sub>)/<i>h</i><sub>0</sub> × 100%.)']) }; } },
    { id: 'g-steen-water', titel: 'Steen in het water: snelheid met warmte', steun: ['b-ez', 'b-v'], gen(H) {
        const m = H.n(0.20, 0.80, 2), h = H.int(8, 25), Q = H.n(2, 15, 2); const Ezv = m.v * G * h, E = Ezv - Q.v, v = Math.sqrt(2 * E / m.v);
        if (E < 0.4 * Ezv) return this.gen(H);
        return { tekst: `Je laat een steen van ${m.t} kg vanaf een brug ${h} m naar beneden vallen. Door de luchtweerstand ontstaat tijdens de val ${Q.t} J warmte.<br>Bereken de snelheid waarmee de steen het water raakt.`, antw: v, dim: 'v', sig: 2,
          valk: [[Math.sqrt(2 * G * h), 'Dat is de snelheid zonder luchtweerstand. Trek eerst de warmte van de energie af.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>h</i> = ${h} m`, `<i>Q</i> = ${Q.t} J`], '<i>v</i>', [`${Ez} = ${Ek} + <i>Q</i> → ${Ek} = ${Ez} − <i>Q</i>`, `${Ez} = ${m.t} × 9,81 × ${h} = ${H.f(Ezv, 3)} J → ${Ek} = ${H.f(Ezv, 3)} − ${Q.t} = ${H.f(E, 3)} J`, `<i>v</i> = √(2${Ek}/<i>m</i>) = √(2 × ${H.f(E, 3)} / ${m.t}) = ${H.f(v, 3)} m s⁻¹`]) }; } }
  ])}
  ]
});
})();
