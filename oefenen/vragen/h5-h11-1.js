/* Individueel oefenen – HAVO 5 · H11 Zonnestelsel en heelal · §11.1 Zonnestelsel
   Bron: Polaris natuurkunde havo 5, blz. 160–165 (theorie blz. 160–161, opgaven 1–15).
   HAVO-niveau: de theorie van §11.1 is gelijk aan vwo 6 §13.1; passende vragen en sjablonen komen uit v6-h13-1.js via H5H11.neem
   (geen AE, geen VWO-EXTRA-sommen). Daarnaast eigen havo-vragen (wereldbeelden, planeten aan de hemel, Venus, Curiosity).
   BiNaS (7e editie) zoekt de leerling zelf op: tabel 31 (zonnestelsel), 32C (zon), 7A (c).
   Dit bestand definieert ook window.H5H11 (neem, schoon, constanten): laad het ná v6-h13-*.js en v6-h14-*.js en vóór de andere h5-h11-bestanden. */
window.OEFENSETS = window.OEFENSETS || {};
window.H5H11 = (function () {
  const V = window.V6H13;
  /* verwijzingen naar figuren, opgaven en voorbeelden uit het vwo-boek weghalen (nummers wijken af); havo-boek kent geen 'planckkromme' */
  const ZONDER = s => typeof s === 'string' ? s
    .replace(/\s*\([^()]*(figuur|opgave|voorbeeld)[^()]*\)/g, '')
    .replace(/,? zoals in voorbeeld \d+/g, '')
    .replace(/\s*\(§1[3-6][^()]*\)/g, '').replace(/Kijk naar figuur 1[3-6]\.\d+: /g, '')
    .replace(/gravitatieversnelling/g, 'valversnelling').replace(/Gravitatieversnelling/g, 'Valversnelling')
    .replace(/radiale snelheid/g, 'snelheid').replace(/planckkromme/g, 'stralingskromme').replace(/Planckkromme/g, 'Stralingskromme') : s;
  function schoonObj(o) {
    if (!o || typeof o !== 'object') return o;
    ['v', 'uitleg', 'tekst', 'titel'].forEach(k => { if (typeof o[k] === 'string') o[k] = ZONDER(o[k]); });
    ['fb', 'fb1', 'fb2', 'o', 'o1', 'o2'].forEach(k => { if (Array.isArray(o[k])) o[k] = o[k].map(ZONDER); });
    if (Array.isArray(o.valk)) o.valk = o.valk.map(v => [v[0], ZONDER(v[1])]);
    return o;
  }
  /* neem(par, set, ['id', ['id', {overschrijf}]], vv): vraag of sjabloon uit een vwo-set overnemen (kopie); vv = voorvoegsel voor de id */
  function neem(par, set, lijst, vv) {
    const s = window.OEFENSETS[par].sets.find(x => x.id === set), bron = s.items || s.templates;
    return lijst.map(e => {
      const [id, o] = Array.isArray(e) ? e : [e, {}]; const it = bron.find(x => x.id === id);
      if (!it) throw new Error('H5H11.neem: ' + par + ' ' + set + ' ' + id);
      const k = schoonObj(Object.assign({}, it, o));
      if (vv && !o.id) k.id = vv + id;
      delete k._schoon;
      /* o.voor: tekst die vóór de gegenereerde vraag komt (bijv. een formule die het havo-boek alleen bij de opgave geeft) */
      if (it.gen && !o.gen) { const g0 = it.gen, voor = o.voor; delete k.voor; k.gen = function (H) { const g = schoonObj(g0.call(this, H)); if (voor && g) { if (g.tekst) g.tekst = voor + ' ' + g.tekst; else if (g.v) g.v = voor + ' ' + g.v; } return g; }; }
      return k;
    });
  }
  const KW = 2.898e-3, LJ = V.LJ, C = V.C, JR = V.JR;
  const KWT = '(<i>k</i><sub>W</sub> = 2,90·10⁻³ m K)';
  const LJT = '1 lichtjaar = 9,461·10¹⁵ m';
  /* lichtjaar in km met n significante cijfers, als tekst */
  return { V, neem, ZONDER, schoon: V.schoon, sci: V.sci, k: V.k, P: V.P, G: V.G, KW, KWT, LJ, LJT, C, JR, MZON: V.MZON, RZON: V.RZON };
})();

(function () {
const K = window.H5H11, { P, G, sci, k } = K;

window.OEFENSETS['h5h11-1'] = K.schoon({
  titel: '§11.1 Zonnestelsel',
  boek: 'Polaris havo 5, §11.1 (blz. 160–161)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Planeten, kometen en meteoren, maanfasen, de hemelbaan, jaargetijden, de Poolster en wereldbeelden.',
    items: K.neem('v6h13-1', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't06', 't07', 't08', 't09', 't10', 't11', 't12', 't13', 't14', 't15', 't16', 't17', 't18', 't19', 't20', 't21', 't22', ['t26', { v: 'In welke tabel van BiNaS vind je gegevens van de planeten en hun manen (baanstraal, omlooptijd, massa)?' }]]).concat([
    { id: 'h01', v: 'Wat is het geocentrisch wereldbeeld?', o: ['De aarde staat in het midden; zon, maan en planeten draaien om de aarde', 'De zon staat in het midden; de planeten draaien om de zon', 'De Poolster staat in het midden; alle sterren draaien eromheen', 'De maan staat in het midden'], a: 0, fb: [null, 'Dat is het heliocentrisch wereldbeeld.', 'De sterrenhemel lijkt om de Poolster te draaien, maar dat is geen wereldbeeld.', 'Dat heeft niemand ooit gedacht.'], uitleg: 'Geo = aarde. In het geocentrisch wereldbeeld uit de oudheid draaien alle hemellichamen om de aarde.' },
    { id: 'h02', v: 'Wat is het heliocentrisch wereldbeeld?', o: ['De aarde en de andere planeten draaien om de zon en de maan draait om de aarde', 'De zon, de maan en alle planeten draaien om de aarde, die in het midden stilstaat', 'De zon en de maan draaien om de aarde en de andere planeten draaien om de zon', 'De zon draait om de Melkweg en de aarde staat stil'], a: 0, uitleg: 'Helios = zon. Het heliocentrisch wereldbeeld verklaart de waarnemingen aan de hemel (zoals het teruglopen van Mars) beter dan het geocentrische.' },
    { id: 'h03', v: 'Hoeveel van de acht planeten hebben één of meer manen?', o: ['Zes', 'Acht', 'Twee', 'Alleen de aarde'], a: 0, uitleg: 'Zes van de acht planeten hebben één of meer manen; alleen Mercurius en Venus hebben er geen.' },
    { id: 'h04', v: 'Waarom zie je de maan, terwijl de maan zelf geen licht uitzendt?', o: ['De maan weerkaatst het zonlicht dat erop valt', 'De maan gloeit doordat hij heet is', 'De aarde verlicht de maan', 'Het licht komt van de sterren achter de maan'], a: 0, uitleg: 'De maan zendt zelf geen licht uit. Je ziet alleen het deel dat door de zon verlicht wordt: daardoor zijn er maanfasen.' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Schaalmodel, afstand tussen planeten, tijdopname van de sterrenhemel, maanfasen.',
    templates: K.neem('v6h13-1', 'basis', ['b-schaal', 'b-sterren', 'b-maan', 'b-fase', 'b-kant']).concat([
    { id: 'b-afstand', titel: 'Kleinste afstand tussen twee planeten', gen(H) {
        const [a, b] = H.kies([['Aarde', 'Mars'], ['Venus', 'Aarde'], ['Aarde', 'Jupiter'], ['Mercurius', 'Venus'], ['Mars', 'Jupiter'], ['Aarde', 'Saturnus']]);
        const d = P[b].r - P[a].r, sig = 3, km = H.kies([true, false]);
        return { tekst: `Neem aan dat ${K.V.naamVan(a)} en ${K.V.naamVan(b)} in cirkelbanen om de zon bewegen. Zoek de baanstralen op in BiNaS tabel 31.<br>Bereken de kleinste afstand tussen ${K.V.naamVan(a)} en ${K.V.naamVan(b)}.`, antw: d, dim: 'L', sig, eenheid: km ? 'km' : 'm',
          valk: [[P[b].r + P[a].r, 'De kleinste afstand is als beide planeten aan dezelfde kant van de zon staan: trek de baanstralen van elkaar af.']],
          uitleg: H.uitw([`<i>r</i><sub>${a === 'Aarde' ? 'aarde' : a}</sub> = ${sci(P[a].r, 4)} m`, `<i>r</i><sub>${b === 'Aarde' ? 'aarde' : b}</sub> = ${sci(P[b].r, 4)} m`], 'kleinste afstand', ['Beide planeten staan aan dezelfde kant van de zon op één lijn.', `<i>d</i> = ${sci(P[b].r, 4)} − ${sci(P[a].r, 4)} = ${sci(d, 3)} m${km ? ` = ${sci(d / 1000, 3)} km` : ''}`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Jaargetijden, maanfasen, verduisteringen, kometen, de Poolster en de schijnbare beweging aan de hemel.',
    items: K.neem('v6h13-1', 'uitleg', ['u01', 'u02', 'u03', 'u04', 'u05', 'u06', 'u07', 'u08', 'u09', 'u10', 'u11', 'u12', 'u13', 'u14']).concat([
    { id: 'h-noord', type: 'twee', v: 'Je kijkt vanuit Nederland ’s nachts naar het noorden.<br><b>Kun je daar een planeet zien staan?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Planeten volgen ongeveer dezelfde hemelbaan als de zon, en die ligt vanuit Nederland in het zuiden', 'Planeten weerkaatsen zonlicht en zijn dus alleen overdag te zien, als de zon boven de horizon staat', 'In het noorden staat altijd de maan in de weg', 'Planeten draaien in een jaar om de Poolster heen, en die staat vanuit Nederland in het noorden'], a2: 0,
      fb1: [null, 'De planeten bewegen ongeveer in het vlak van de ecliptica, net als de zon.'], fb2: [null, 'Je ziet planeten juist ’s nachts, net als sterren.', 'De maan volgt ook de hemelbaan in het zuiden.', 'Alleen de sterren lijken om de Poolster te draaien.'],
      uitleg: 'De planeten liggen ongeveer in het vlak van de ecliptica en volgen dezelfde hemelbaan als de zon. Vanuit het noordelijk halfrond ligt die baan in het zuiden: aan de noordelijke hemel zie je geen planeten.' },
    { id: 'h-venus', type: 'twee', v: 'Venus wordt vaak de Avondster of Ochtendster genoemd.<br><b>Is Venus een ster?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Venus is een planeet: ze zendt zelf geen licht uit maar weerkaatst zonlicht', 'Venus is een ster: ze geeft zelf licht, net als de zon, maar veel zwakker', 'Venus is een ster: ze staat verder weg dan de meeste andere sterren', 'Venus is een komeet'], a2: 0,
      fb1: [null, 'Ons zonnestelsel bevat maar één ster: de zon.'], fb2: [null, 'Alleen sterren zenden zelf licht uit; Venus niet.', 'Venus is na de maan het dichtstbijzijnde hemellichaam aan de nachthemel.', 'Venus draait in een bijna cirkelvormige baan om de zon.'],
      uitleg: 'Venus is een planeet (de tweede vanaf de zon). Ze is zo helder doordat ze dichtbij staat en veel zonlicht weerkaatst. De enige ster in ons zonnestelsel is de zon.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Reistijden en snelheden naar planeten, radiosignalen, schaalmodellen en de maan die later opkomt.',
    templates: K.neem('v6h13-1', 'gevorderd', [['g-mars', { steun: ['b-afstand'] }], ['g-signaal', { steun: ['b-afstand'] }], 'g-schaal-bol', 'g-maanop']).concat([
    { id: 'g-curiosity', titel: 'Gemiddelde snelheid van een Marsreis', steun: ['b-afstand'], gen(H) {
        const s = H.int(450, 600), d = H.int(220, 280), v = s * 1e9 / (d * 86400), sig = 3;
        return { tekst: `Een raket met een Marsrover legt op weg naar Mars ${s} miljoen kilometer af in ${d} dagen.<br>Bereken de gemiddelde snelheid van de raket.`, antw: v, dim: 'v', sig, eenheid: H.kies(['m s⁻¹', 'km s⁻¹', 'km h⁻¹']),
          valk: [[s * 1e6 / (d * 86400), '1 miljoen km = 10⁶ km = 10⁹ m.'], [s * 1e9 / d, 'Reken de dagen om naar seconden.']],
          uitleg: H.uitw([`<i>s</i> = ${s} miljoen km = ${s}·10⁶ km = ${sci(s * 1e9, 3)} m`, `<i>t</i> = ${d} dagen = ${d} × 24 × 3600 = ${sci(d * 86400, 3)} s`], '<i>v</i>', [`<i>v</i> = <i>s</i>/<i>t</i> = ${sci(s * 1e9, 3)} / ${sci(d * 86400, 3)} = ${sci(v, 3)} m s⁻¹`]) }; } }
  ])}
  ]
});
})();
