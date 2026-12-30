/* Individueel oefenen – VWO 4 · H5 Radioactiviteit · §5.5 Doordringend vermogen en dracht
   Bron: Polaris natuurkunde vwo 4, blz. 162–167 (theorie blz. 162–163). Gebruikt window.H4H5 en window.V4H5.
   Vwo: I = I₀·(½)^(d/d½) staat in de theorie: ook niet-gehele aantallen halveringsdiktes (basis) en dikte of
   halveringsdikte terugrekenen met log (gevorderd, voorbeeld 6). Dracht en ionisatiekromme alleen in Leg uit; de geigerteller niet. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, V = window.V4H5, fu = V.fu, LOG = V.LOG;
const DH = [['beton voor deze γ-straling', 10, 'cm', 2], ['aluminium voor deze γ-straling', 4.2, 'cm', 2], ['lood voor deze γ-straling', 1.4, 'cm', 2], ['ijzer voor deze γ-straling', 2.5, 'cm', 2], ['water voor deze γ-straling', 18, 'cm', 2], ['lood voor deze röntgenstraling', 0.16, 'mm', 2], ['bot voor deze röntgenstraling', 2.0, 'cm', 2], ['weefsel voor deze röntgenstraling', 4.0, 'cm', 2], ['beton voor deze γ-straling', 12.8, 'cm', 3], ['hafnium voor γ-straling van 1,0 MeV', 1.3, 'cm', 2]];
const LF = { cm: 0.01, mm: 0.001 };
function dikteNiet(H, dh) {
  for (let k = 0; k < 50; k++) { const d = +Number(H.r(0.3, 4.5) * dh).toPrecision(2), n = d / dh; if (Math.abs(n - Math.round(n)) > 0.12) return d; }
  return +Number(1.5 * dh).toPrecision(2);
}
const logRegels = (ratioTxt, ratio, x, wat) => [`${ratioTxt} = (½)<sup>${wat}</sup>`, `Neem links en rechts de logaritme: log ${fu(ratio, 4)} = ${wat} × log 0,5`, `${wat} = log ${fu(ratio, 4)} / log 0,5 = ${fu(x, 3)}`];

window.OEFENSETS['v4h5-5'] = {
  titel: '§5.5 Doordringend vermogen en dracht',
  boek: 'Polaris vwo 4, §5.5 (blz. 162–163)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Doordringend vermogen, halveringsdikte, I = I₀·(½)^(d/d½) en dracht van α- en β-deeltjes.',
    items: V.neem('h4h5-5', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't06', 't07', 't08', 't09',
      ['t10', { o: ['<i>I</i> = <i>I</i>₀·(½)<sup><i>d</i>/<i>d</i>½</sup>', '<i>I</i> = <i>I</i>₀ − ½·<i>d</i>/<i>d</i>½', '<i>I</i> = <i>I</i>₀·<i>d</i>/<i>d</i>½', '<i>I</i> = <i>I</i>₀·(½)<sup><i>d</i>½/<i>d</i></sup>'], uitleg: '<i>I</i> = <i>I</i>₀·(½)<sup><i>d</i>/<i>d</i>½</sup>; <i>I</i> en <i>I</i>₀ in W m⁻² of in procent.' }],
      ['t11', { v: 'Wat stelt <i>d</i>/<i>d</i>½ in de exponent van <i>I</i> = <i>I</i>₀·(½)<sup><i>d</i>/<i>d</i>½</sup> voor?', o: ['Het aantal halveringsdiktes', 'De dikte in cm', 'Het percentage dat wordt doorgelaten', 'De intensiteit'], uitleg: 'Dikte van de laag gedeeld door de halveringsdikte: zo vaak wordt de intensiteit gehalveerd (dat mag ook een niet-geheel getal zijn).' }],
      't12', 't13', 't14',
      ['t15', { v: 'Hoe ver komen de α-deeltjes uit het voorbeeld in het boek in lucht?' }], 't16', 't17', 't18']).concat([
    { id: 't19', v: 'Je wilt de dikte berekenen waarbij 80% van de straling wordt tegengehouden. <b>Welk getal vul je in voor <i>I</i> als <i>I</i>₀ = 100%?</b>', o: ['20%', '80%', '50%', '0,80'], a: 0, fb: [null, 'Dat wordt tegengehouden; <i>I</i> is wat er doorgaat.', 'Dat hoort bij één halveringsdikte.', 'Dat is weer het tegengehouden deel.'], uitleg: '<i>I</i> is de doorgelaten intensiteit: 100 − 80 = 20%. Daarna los je <i>d</i> op met de logaritme.' }
  ])},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'I = I₀·(½)^(d/d½) invullen, ook bij een niet-geheel aantal halveringsdiktes; dikte en halveringsdikte; d½ aflezen.',
    templates: V.neem('h4h5-5', 'basis', ['b-I', 'b-d', 'b-dh', 'b-tegen', 'b-aflezen']).concat([
    { id: 'b-I2', titel: 'Doorgelaten intensiteit (formule invullen)', gen(H) {
        const [st, dh, e, s] = H.kies(DH), d = dikteNiet(H, dh), I0 = H.kies([[H.int(4, 40) * 10, 'W m⁻²', 'I'], [100, '%', 'pct']]), I = I0[0] * Math.pow(0.5, d / dh);
        return { tekst: `De halveringsdikte van ${st} is ${H.f(dh, s)} ${e}. Op een laag van ${K.g(d)} ${e} valt straling met een intensiteit van ${I0[0]} ${I0[1]}.<br>Bereken de intensiteit van de doorgelaten straling.`, antw: I, dim: I0[2], sig: 2, eenheid: I0[1],
          valk: [[I0[0] - I, 'Dat is wat er tegengehouden wordt.'], [I0[0] * (1 - 0.5 * d / dh), 'Je hebt gerekend alsof de kromme een rechte lijn is.']],
          uitleg: H.uitw([`<i>I</i>₀ = ${I0[0]} ${I0[1]}`, `<i>d</i> = ${K.g(d)} ${e}, <i>d</i>½ = ${H.f(dh, s)} ${e}`], '<i>I</i>', [`<i>I</i> = <i>I</i>₀·(½)<sup><i>d</i>/<i>d</i>½</sup> = ${I0[0]} × ${V.macht(K.g(d), H.f(dh, s))} = ${H.f(I, 3)} ${I0[1]}`]) }; } },
    { id: 'b-tegen2', titel: 'Hoeveel procent wordt tegengehouden? (formule invullen)', gen(H) {
        const [st, dh, e, s] = H.kies(DH), d = dikteNiet(H, dh), door = 100 * Math.pow(0.5, d / dh);
        return { tekst: `De halveringsdikte van ${st} is ${H.f(dh, s)} ${e}.<br>Bereken hoeveel procent van de straling een laag van ${K.g(d)} ${e} <b>tegenhoudt</b>.`, antw: 100 - door, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[door, 'Dat is het percentage dat wordt doorgelaten.']],
          uitleg: H.uitw([`<i>d</i> = ${K.g(d)} ${e}, <i>d</i>½ = ${H.f(dh, s)} ${e}`], 'percentage tegengehouden', [`doorgelaten: 100% × ${V.macht(K.g(d), H.f(dh, s))} = ${H.f(door, 3)}%`, `tegengehouden: 100 − ${H.f(door, 3)} = ${H.f(100 - door, 3)}%`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Doordringend en ioniserend vermogen, halveringsdikte, dracht en de ionisatie langs het spoor van een α-deeltje.',
    items: V.neem('h4h5-5', 'uitleg', ['u01', 'u02', 'u03', 'u04', 'u05', 'u06', 'u07', 'u08', 'u09', 'u10', 'u11', 'u12', 'u13']).concat([
    /* VWO-EXTRA */
    { id: 'u14', type: 'twee', v: 'Eén aluminium plaatje houdt 5% van de γ-straling tegen.<br><b>Houden vijf van zulke plaatjes samen 25% tegen?</b>', o1: ['Nee, minder dan 25%', 'Ja, precies 25%', 'Nee, meer dan 25%'], a1: 0,
      o2: ['Elk volgend plaatje houdt 5% tegen van wat er nog over is, en dat wordt steeds minder', 'Elk plaatje houdt 5% van de oorspronkelijke straling tegen, dus vijf plaatjes 5 × 5% = 25%', 'Het eerste plaatje houdt alle zwakke straling tegen; de rest gaat door alle andere heen', 'Vijf plaatjes vormen één halveringsdikte'], a2: 0,
      fb1: [null, 'Dat zou gelden als elk plaatje 5% van het begin tegenhield.', 'Juist minder.'], fb2: [null, 'Nee, van wat er nog over is.', 'Nee.', 'Dat volgt hier niet uit.'], uitleg: 'Doorgelaten: 0,95⁵ = 0,774, dus 22,6% tegengehouden: minder dan 25%.' }
    /* /VWO-EXTRA */
  ])},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Dikte en halveringsdikte berekenen met de logaritme, meerdere lagen, intensiteit uit vermogen en oppervlakte, voldoet een muur aan een eis?',
    templates: V.neem('h4h5-5', 'gevorderd', ['g-lagen', 'g-plaat', 'g-graf', 'g-eis', 'g-vergelijk']).concat([
    { id: 'g-dlog', titel: 'Welke dikte is nodig? (met de logaritme)', steun: ['b-d', 'b-I2'], gen(H) {
        const P = H.kies([['aluminium', 4.2, 'cm', 2, 'γ-straling'], ['beton', 12.8, 'cm', 3, 'γ-straling'], ['lood', 0.40, 'mm', 2, 'de γ-straling van technetium-99m'], ['lood', 1.4, 'cm', 2, 'γ-straling'], ['water', 18, 'cm', 2, 'γ-straling'], ['aluminium', 4.2, 'cm', 2, 'γ-straling']]);
        const tegen = H.kies([75, 80, 85, 90, 95, 98, 99.0, 99.5]), door = 100 - tegen, x = LOG(door / 100) / LOG(0.5); if (Math.abs(x - Math.round(x)) < 0.08) return this.gen(H);
        const d = x * P[1];
        return { tekst: `De halveringsdikte van ${P[0]} voor ${P[4]} is ${H.f(P[1], P[3])} ${P[2]}.<br>Bereken hoe dik het ${P[0]} moet zijn om ${K.g(tegen)}% van de straling tegen te houden.`, antw: d * LF[P[2]], dim: 'L', sig: 2, eenheid: P[2],
          valk: [[LOG(tegen / 100) / LOG(0.5) * P[1] * LF[P[2]], 'Vul voor <i>I</i> het percentage in dat wordt doorgelaten, niet wat wordt tegengehouden.'], [tegen / 50 * P[1] * LF[P[2]], 'Je hebt gerekend alsof de kromme een rechte lijn is.']],
          uitleg: H.uitw([`${K.g(tegen)}% tegengehouden → <i>I</i> = ${K.g(door)}% doorgelaten`, `<i>d</i>½ = ${H.f(P[1], P[3])} ${P[2]}`], '<i>d</i>', logRegels(`${K.g(door)}/100`, door / 100, x, '<i>d</i>/<i>d</i>½').concat([`<i>d</i> = ${fu(x, 3)} × ${H.f(P[1], P[3])} = ${H.f(d, 3)} ${P[2]}`])) }; } },
    { id: 'g-dhlog', titel: 'Halveringsdikte uit een meting (met de logaritme)', steun: ['b-dh'], gen(H) {
        const d = H.n(1.0, 6.0, 2), I0 = H.int(20, 90), dh = H.kies([0.8, 1.1, 1.3, 1.6, 2.2, 2.9]), I = Math.round(I0 * Math.pow(0.5, d.v / dh) * 10) / 10;
        if (I < 1) return this.gen(H);
        const x = LOG(I / I0) / LOG(0.5), DHc = d.v / x, mode = H.kies(['door', 'abs']);
        const geg = mode === 'door' ? `Achter de laag is de intensiteit nog ${fu(I, 1)} W m⁻².` : `De laag absorbeert ${fu(I0 - I, 1)} W m⁻² van de straling.`;
        return { tekst: `Een bundel γ-straling met een intensiteit van ${I0} W m⁻² valt op een laag metaal van ${d.t} cm. ${geg}<br>Bereken de halveringsdikte van het metaal voor deze straling.`, antw: DHc * 0.01, dim: 'L', sig: 2, eenheid: 'cm',
          valk: mode === 'abs' ? [[d.v / (LOG((I0 - I) / I0) / LOG(0.5)) * 0.01, 'Vul voor <i>I</i> de doorgelaten intensiteit in, niet wat geabsorbeerd wordt.']] : [[d.v * x * 0.01, 'Je hebt vermenigvuldigd in plaats van gedeeld.']],
          uitleg: H.uitw([`<i>I</i>₀ = ${I0} W m⁻², <i>d</i> = ${d.t} cm`, mode === 'door' ? `<i>I</i> = ${fu(I, 1)} W m⁻²` : `doorgelaten: <i>I</i> = ${I0} − ${fu(I0 - I, 1)} = ${fu(I, 1)} W m⁻²`], '<i>d</i>½', logRegels(`${fu(I, 1)}/${I0}`, I / I0, x, `${d.t}/<i>d</i>½`).concat([`<i>d</i>½ = ${d.t} / ${fu(x, 3)} = ${H.f(DHc, 3)} cm`])) }; } },
    /* VWO-EXTRA */
    { id: 'g-bot', titel: 'Hoe dik is het bot?', steun: ['b-I2'], gen(H) {
        const dh = H.kies([[2.0, 'bot'], [4.0, 'weefsel'], [1.3, 'tand']]), door = H.int(15, 45), x = LOG(door / 100) / LOG(0.5); if (Math.abs(x - Math.round(x)) < 0.08) return this.gen(H);
        return { tekst: `Op een röntgenfoto zie je dat ${dh[1]} ${100 - door}% van de röntgenstraling tegenhoudt. De halveringsdikte van ${dh[1]} voor deze straling is ${H.f(dh[0], 2)} cm.<br>Bereken de dikte van het ${dh[1]}.`, antw: x * dh[0] * 0.01, dim: 'L', sig: 2, eenheid: 'cm',
          valk: [[LOG((100 - door) / 100) / LOG(0.5) * dh[0] * 0.01, 'Vul voor <i>I</i> het doorgelaten percentage in.']],
          uitleg: H.uitw([`${100 - door}% tegengehouden → ${door}% doorgelaten`, `<i>d</i>½ = ${H.f(dh[0], 2)} cm`], '<i>d</i>', logRegels(`${door}/100`, door / 100, x, '<i>d</i>/<i>d</i>½').concat([`<i>d</i> = ${fu(x, 3)} × ${H.f(dh[0], 2)} = ${H.f(x * dh[0], 3)} cm`])) }; } },
    { id: 'g-lagen2', titel: 'Weefsel en bot samen', steun: ['b-I2'], gen(H) {
        const dw = H.n(2.0, 6.0, 2), db = H.n(1.0, 4.0, 2), door = 100 * Math.pow(0.5, dw.v / 4.0 + db.v / 2.0);
        return { tekst: `Röntgenstraling gaat door ${dw.t} cm weefsel (halveringsdikte 4,0 cm) en daarna door ${db.t} cm bot (halveringsdikte 2,0 cm).<br>Bereken hoeveel procent van de straling er aan de andere kant uitkomt.`, antw: door, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[100 * Math.pow(0.5, (dw.v + db.v) / 3.0), 'Reken elke laag met zijn eigen halveringsdikte.'], [100 - door, 'Dat is het percentage dat wordt tegengehouden.']],
          uitleg: H.uitw([`weefsel: <i>d</i> = ${dw.t} cm, <i>d</i>½ = 4,0 cm`, `bot: <i>d</i> = ${db.t} cm, <i>d</i>½ = 2,0 cm`], 'percentage doorgelaten', [`na het weefsel: 100% × ${V.macht(dw.t, '4,0')} = ${H.f(100 * Math.pow(0.5, dw.v / 4), 3)}%`, `na het bot: ${H.f(100 * Math.pow(0.5, dw.v / 4), 3)}% × ${V.macht(db.t, '2,0')} = ${H.f(door, 3)}%`]) }; } }
    /* /VWO-EXTRA */
  ])}
  ]
};
})();
