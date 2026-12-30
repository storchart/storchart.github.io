/* Individueel oefenen – VWO 6 · H16 Quantummechanische modellen · §16.3 Quantummechanisch atoommodel
   Bron: Polaris natuurkunde vwo 6, blz. 104–105 (theorie) en opgaven 26–37.
   Elektronenconfiguraties in de volgorde van figuur 16.13 (4s vóór 3d), alleen atomen zonder uitzondering (geen Cr en Cu).
   Magnetisch quantumgetal en spinquantumgetal (opg. 34) alleen in Leg uit en gevorderd, met de uitleg in de vraag.
   He⁺ met E = −54,4/n² eV (opg. 37) alleen in gevorderd met de formule in de vraag. Opg. 36 (P(r) differentiëren) eruit. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V6H16, { HP, C, EL, HT, CT, niveaus, sci, k } = V;
const gH = '<i>h</i> = ' + HT + ' (BiNaS 7A)', gC = '<i>c</i> = ' + CT + ' (BiNaS 7A)';
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const sup = n => String(n).split('').map(c => SUP[c]).join('');
const ORB = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6], ['4s', 2], ['3d', 10], ['4p', 6], ['5s', 2], ['4d', 10], ['5p', 6]];
/* configuratie voor N elektronen; opties: {fout: 'sla4s'} vult 3d vóór 4s */
function conf(N, fout) {
  const ord = fout === 'sla4s' ? ORB.filter(o => o[0] !== '4s').slice(0, 6).concat([['4s', 2]], ORB.filter(o => o[0] !== '4s').slice(6)) : ORB;
  const r = []; let n = N;
  for (const [o, max] of ord) { if (n <= 0) break; const z = Math.min(n, max); r.push(o + sup(z)); n -= z; }
  return r.join('');
}
/* foute configuratie zonder het uitsluitingsprincipe: p-orbitaal met 8 */
function confPauli(N) {
  const r = []; let n = N;
  for (const [o, max0] of ORB) { if (n <= 0) break; const max = o[1] === 'p' ? 8 : max0; const z = Math.min(n, max); r.push(o + sup(z)); n -= z; }
  return r.join('');
}
const EL_ = { 1: 'waterstof', 2: 'helium', 3: 'lithium', 4: 'beryllium', 5: 'boor', 6: 'koolstof', 7: 'stikstof', 8: 'zuurstof', 9: 'fluor', 10: 'neon', 11: 'natrium', 12: 'magnesium', 13: 'aluminium', 14: 'silicium', 15: 'fosfor', 16: 'zwavel', 17: 'chloor', 18: 'argon', 19: 'kalium', 20: 'calcium', 21: 'scandium', 22: 'titaan', 23: 'vanadium', 25: 'mangaan', 26: 'ijzer', 27: 'kobalt', 28: 'nikkel', 30: 'zink', 31: 'gallium', 32: 'germanium', 33: 'arseen', 34: 'seleen', 35: 'broom', 36: 'krypton' };
const ZS = Object.keys(EL_).map(Number);
const IONEN = [['Na⁺', 11, -1], ['Mg²⁺', 12, -2], ['Al³⁺', 13, -3], ['K⁺', 19, -1], ['Ca²⁺', 20, -2], ['F⁻', 9, 1], ['Cl⁻', 17, 1], ['O²⁻', 8, 2], ['S²⁻', 16, 2], ['Li⁺', 3, -1], ['Br⁻', 35, 1]];
const LET = ['s', 'p', 'd', 'f', 'g'];
const uniek = a => a.filter((x, i) => a.indexOf(x) === i);
/* natrium (afbeelding B, opgave 35): energieniveaus in eV */
const NA = [['3s', -5.14], ['3p', -3.04], ['4s', -1.95], ['3d', -1.52], ['4p', -1.39]];
const naFig = () => niveaus(NA.map(x => [x[1], k(x[1], 2) + ' eV', x[0]]).concat([[0, '0 eV', 'geïoniseerd']]), { min: -5.6, max: 0.3, as: 'E' });
const HEFORM = 'Voor de energieniveaus van het heliumion He⁺ geldt <i>E</i><sub>n</sub> = −54,4/<i>n</i>² eV.';

window.OEFENSETS['v6h16-3'] = V.schoon({
  titel: '§16.3 Quantummechanisch atoommodel',
  boek: 'Polaris vwo 6, §16.3 (blz. 104–105)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Atoommodel van Bohr, elektronenwolk en orbitaal, hoofd- en nevenquantumgetal, s- en p-orbitalen, spin, het uitsluitingsprincipe van Pauli en de elektronenconfiguratie.',
    items: [
    { id: 't01', v: 'Wat kon Niels Bohr met zijn atoommodel verklaren?', o: ['De energieniveaus en het lijnenspectrum van het waterstofatoom', 'De energieniveaus en de lijnenspectra van alle atoomsoorten', 'De geleidbaarheid van vaste stoffen', 'De halveringstijd en het tunnelen van α-deeltjes uit een kern'], a: 0, fb: [null, 'Bij andere atoomsoorten schoot het model tekort.', 'Daarvoor is de bandentheorie (§16.4) nodig.', 'Dat volgt uit de quantummechanica (§16.2).'], uitleg: 'Met het model van Bohr kon hij de energieniveaus van het waterstofatoom berekenen en daarmee het lijnenspectrum verklaren. Bij andere atoomsoorten en bij geleiding schiet het model tekort.' },
    { id: 't02', v: 'Hoe beweegt een elektron in een atoom volgens de quantummechanica?', o: ['Niet in vaste banen: het gedraagt zich als een golf die over de ruimte van het atoom is uitgespreid', 'In vaste cirkelbanen om de kern: het gedraagt zich als een puntlading met een vaste straal en snelheid', 'In ellipsbanen zoals planeten', 'Het beweegt niet: het staat stil op een vaste plek naast de kern, waar de krachten elkaar opheffen'], a: 0, fb: [null, 'Vaste banen horen bij het model van Bohr.', 'Dat is een klassiek model zoals het zonnestelsel.', 'Een elektron heeft geen precieze positie.'], uitleg: 'Volgens de quantummechanica beweegt het elektron niet in vaste banen, maar gedraagt het zich als een golf die over de ruimte van het atoom is uitgespreid. Het heeft geen precieze positie.' },
    { id: 't03', v: 'Hoe stel je het atoom in de quantummechanica voor?', o: ['Als een kern met daaromheen een ‘wolk’ van elektronen', 'Als een kern met elektronen in vaste schillen op een vaste afstand', 'Als een bol positieve lading met elektronen erin, zoals rozijnen in een pudding', 'Als een kern zonder elektronen'], a: 0, fb: [null, 'Vaste schillen horen bij Bohr.', 'Dat is het oude model van Thomson.', 'Een neutraal atoom heeft wel elektronen.'], uitleg: 'Het atoom wordt voorgesteld als een kern met daaromheen een wolk van elektronen. De dichtheid van de wolk geeft de kans om het elektron aan te treffen.' },
    { id: 't04', v: 'Wat geeft de waarschijnlijkheidsverdeling Ψ² van een elektron in een atoom aan?', o: ['Hoe groot de kans per volume-eenheid is om het elektron aan te treffen', 'Hoe de baan van het elektron om de kern loopt, van binnen naar buiten', 'Hoe groot de snelheid van het elektron op een bepaalde plaats is', 'De lading van de kern'], a: 0, fb: [null, 'Een elektron heeft geen vaste baan.', 'Ψ² gaat over de plaats.', 'Ψ² gaat over het elektron.'], uitleg: 'Bij elke golffunctie Ψ hoort een waarschijnlijkheidsverdeling Ψ²: de kans per volume-eenheid om het elektron aan te treffen.' },
    { id: 't05', v: 'Wat is een orbitaal?', o: ['Het gebied rondom de kern waar de kans 90% is om het elektron aan te treffen', 'De vaste cirkelbaan waarin een elektron met constante snelheid om de kern beweegt', 'Het gebied rondom de kern waar de kans 0% is om het elektron aan te treffen', 'De kern van het atoom'], a: 0, fb: [null, 'Vaste banen bestaan in de quantummechanica niet.', 'Juist het gebied waar het elektron meestal is.', 'De orbitaal ligt rond de kern.'], uitleg: 'Het gebied rondom de atoomkern waar de kans 90% is om het elektron aan te treffen, heet de orbitaal (figuur 16.10).' },
    { id: 't06', v: 'Wat zijn de twee belangrijkste quantumgetallen?', o: ['Het hoofdquantumgetal <i>n</i> en het nevenquantumgetal <i>l</i>', 'Het atoomnummer <i>Z</i> en het massagetal <i>A</i> van het atoom', 'De spin en de lading', 'De golflengte λ en de frequentie <i>f</i> van het elektron'], a: 0, fb: [null, 'Die horen bij de kern.', 'De spin is een ander quantumgetal; lading niet.', 'Dat zijn eigenschappen van golven.'], uitleg: 'De toestand van een elektron geef je weer met quantumgetallen. De twee belangrijkste zijn het hoofdquantumgetal <i>n</i> en het nevenquantumgetal <i>l</i>.' },
    { id: 't07', v: 'Waarmee hangt het hoofdquantumgetal <i>n</i> samen?', o: ['Met de energietoestand en de grootte van de orbitaal', 'Met de vorm en de richting van de orbitaal in de ruimte', 'Met de spin: de draairichting van het elektron', 'Met het aantal protonen'], a: 0, fb: [null, 'De vorm hangt samen met <i>l</i>.', 'Dat is de spin.', 'Dat is het atoomnummer.'], uitleg: 'Bij een grotere <i>n</i> hoort een hogere energietoestand. De grootte van de orbitaal hangt af van <i>n</i> (figuur 16.11).' },
    { id: 't08', v: 'Welke waarden kan het nevenquantumgetal <i>l</i> hebben?', o: ['De gehele waarden van 0 tot en met <i>n</i> − 1', 'De gehele waarden van 1 tot en met <i>n</i>', 'Alleen +½ en −½', 'De gehele waarden van −<i>n</i> tot +<i>n</i>'], a: 0, fb: [null, '<i>l</i> begint bij 0.', 'Dat zijn de waarden van de spin.', 'Negatieve waarden horen bij het magnetisch quantumgetal.'], uitleg: '<i>l</i> heeft gehele waarden van 0 tot en met <i>n</i> − 1. Bij <i>n</i> = 3 dus 0, 1 en 2.' },
    { id: 't09', v: 'Welke vorm heeft een orbitaal met <i>l</i> = 0, en met welke letter geef je die aan?', o: ['Bolvormig, s', 'Haltervormig, p', 'Bolvormig, p', 'Haltervormig, s'], a: 0, fb: [null, 'Haltervormig hoort bij <i>l</i> = 1.', 'Bij <i>l</i> = 0 hoort de letter s.', 'Haltervormig is de p-orbitaal.'], uitleg: 'Voor <i>l</i> = 0 is de orbitaal bolvormig: de s-orbitaal. Voor <i>l</i> = 1 is hij haltervormig: de p-orbitaal (figuur 16.12).' },
    { id: 't10', v: 'Hoe noteer je de orbitaal van een elektron met <i>n</i> = 2 en <i>l</i> = 1?', o: ['2p', '1p', '2s', '1s'], a: 0, fb: [null, 'Het getal is het hoofdquantumgetal <i>n</i> = 2.', '<i>l</i> = 1 hoort bij de letter p.', '1s hoort bij <i>n</i> = 1 en <i>l</i> = 0.'], uitleg: 'Je schrijft eerst <i>n</i> en dan de letter van <i>l</i> (0 = s, 1 = p, 2 = d, 3 = f): 2p.' },
    { id: 't11', v: 'Hoeveel ruimtelijke oriëntaties heeft de p-orbitaal?', o: ['3', '1', '5', '7'], a: 0, fb: [null, 'Eén oriëntatie heeft de bolsymmetrische s-orbitaal.', 'Vijf oriëntaties heeft de d-orbitaal.', 'Zeven oriëntaties heeft de f-orbitaal.'], uitleg: 'De p-orbitaal heeft drie oriëntaties, loodrecht op elkaar: p<sub>x</sub>, p<sub>y</sub> en p<sub>z</sub>. De d-orbitaal heeft er vijf en de f-orbitaal zeven.' },
    { id: 't12', v: 'Welke twee waarden kan de spin van een elektron hebben?', o: ['+½ en −½', '0 en 1', '+1 en −1', '1 en 2'], a: 0, fb: [null, 'Dat zijn geen spinwaarden.', 'Dat kunnen waarden van het magnetisch quantumgetal zijn.', 'Dat zijn waarden van <i>n</i>.'], uitleg: 'Een eigenschap van elektronen heet spin. De spin kan twee waarden hebben: +½ of −½.' },
    { id: 't13', v: 'Wat zegt het uitsluitingsprincipe van Pauli?', o: ['In iedere orbitaal kunnen maximaal twee elektronen zitten, met een tegengestelde spin', 'In ieder atoom kunnen maximaal twee elektronen met dezelfde energie voorkomen', 'Een elektron kan niet tegelijk een golf en een deeltje zijn', 'In iedere orbitaal kunnen maximaal acht elektronen zitten, met dezelfde spin'], a: 0, fb: [null, 'Een atoom kan veel elektronen hebben.', 'Dat is de golf-deeltjedualiteit, en die geldt juist wel.', 'Acht is een volle schil met s en p samen, niet één orbitaal.'], uitleg: 'Het uitsluitingsprincipe van Pauli (pauliverbod): in iedere orbitaal kunnen maximaal twee elektronen zitten, met tegengestelde spin.' },
    { id: 't14', v: 'Hoeveel elektronen passen er in de d-orbitaal?', o: ['10', '6', '2', '14'], a: 0, fb: [null, 'Zes elektronen passen in de p-orbitaal.', 'Twee elektronen passen in de s-orbitaal.', 'Veertien passen in de f-orbitaal.'], uitleg: 'De d-orbitaal heeft vijf ruimtelijke oriëntaties met elk twee elektronen: 5 × 2 = 10.' },
    { id: 't15', v: 'Welke orbitaal wordt bij grotere atomen eerder gevuld: 4s of 3d?', o: ['4s, want die heeft een lagere energie dan 3d', '3d, want <i>n</i> = 3 heeft een lagere energie dan <i>n</i> = 4', 'Ze worden tegelijk gevuld', '3d, want die heeft meer plaatsen dan 4s'], a: 0, fb: [null, 'Vanaf <i>n</i> = 3 overlappen de energieniveaus.', 'De orbitalen worden op volgorde van energie gevuld.', 'Het aantal plaatsen bepaalt de volgorde niet.'], uitleg: 'Vanaf <i>n</i> = 3 overlappen de energieniveaus: de 4s-orbitaal heeft een lagere energie dan de 3d-orbitaal en wordt dus eerder gevuld (figuur 16.13).' },
    { id: 't16', v: 'Wat is de elektronenconfiguratie van een atoom?', o: ['De verdeling van de elektronen over de orbitalen', 'Het aantal elektronen in het atoom', 'De plaats van de kern in het atoom', 'De volgorde van de energieniveaus van de kern'], a: 0, fb: [null, 'Het aantal is het atoomnummer (bij een neutraal atoom).', 'Daar gaat het niet om.', 'Het gaat om de elektronen.'], uitleg: 'De orbitalen worden in volgorde van toenemende energie opgevuld met elektronen. De verdeling van de elektronen over de orbitalen heet de elektronenconfiguratie.' },
    { id: 't17', v: 'Waarom hebben bij grotere atomen de orbitalen met dezelfde <i>n</i> niet allemaal dezelfde energie?', o: ['De elektronen beïnvloeden elkaar, waardoor de energieniveaus vanaf <i>n</i> = 2 gesplitst zijn', 'De kern wordt zwaarder en trekt harder, waardoor <i>n</i> van sommige elektronen verandert', 'De orbitalen lopen bij grote atomen in elkaar over, zodat er geen niveaus meer zijn', 'Ze hebben wel allemaal dezelfde energie'], a: 0, fb: [null, '<i>n</i> blijft hetzelfde.', 'Alle atomen hebben orbitalen.', 'Alleen bij waterstof hebben orbitalen met dezelfde <i>n</i> dezelfde energie.'], uitleg: 'In het waterstofatoom hoort bij elke <i>n</i> één energieniveau. Bij grotere atomen beïnvloeden de elektronen elkaar en zijn de niveaus vanaf <i>n</i> = 2 gesplitst (2s en 2p, 3s, 3p en 3d …).' }
  ]},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Quantumgetallen en orbitalen, elektronenconfiguraties van atomen en ionen, en de golflengte van een spectraallijn.',
    templates: [
    { id: 'b-l', titel: 'Mogelijke waarden van l', gen(H) {
        const n = H.int(2, 5), rij = m => Array.from({ length: m }, (_, i) => i).join(', ');
        return { mc: true, v: `<b>Welke waarden kan het nevenquantumgetal <i>l</i> hebben als <i>n</i> = ${n}?</b>`,
          o: uniek([rij(n), rij(n + 1), Array.from({ length: n }, (_, i) => i + 1).join(', '), Array.from({ length: 2 * n + 1 }, (_, i) => i - n).join(', ')]),
          uitleg: `<i>l</i> heeft de gehele waarden van 0 tot en met <i>n</i> − 1 = ${n - 1}: ${rij(n)}.` }; } },
    { id: 'b-naam', titel: 'Naam van de orbitaal', gen(H) {
        const n = H.int(1, 5), l = H.int(0, Math.min(3, n - 1)), goed = n + LET[l];
        return { mc: true, v: `<b>Welke orbitaal duid je aan met <i>n</i> = ${n} en <i>l</i> = ${l}?</b>`,
          o: uniek([goed, n + LET[(l + 1) % 4], (l + 1) + LET[l], n + LET[Math.max(0, l - 1)] === goed ? (n + 1) + LET[l] : n + LET[Math.max(0, l - 1)], (n + 1) + LET[l]]).slice(0, 4),
          uitleg: `Eerst het hoofdquantumgetal <i>n</i> = ${n}, dan de letter bij <i>l</i> (0 = s, 1 = p, 2 = d, 3 = f): ${goed}.` }; } },
    { id: 'b-max', titel: 'Hoeveel elektronen passen erin?', gen(H) {
        const l = H.int(0, 4), m = 2 * (2 * l + 1), n = l + H.int(1, 2);
        return { tekst: `In een s-orbitaal is één ruimtelijke oriëntatie mogelijk, in een p-orbitaal drie, in een d-orbitaal vijf. Bij elke volgende letter komen er twee oriëntaties bij.<br>Bereken hoeveel elektronen er maximaal passen in de ${n}${LET[l]}-orbitaal (<i>l</i> = ${l}).`, antw: m, dim: '-', sig: String(m).length, marge: 0.01,
          uitleg: H.uitw([`<i>l</i> = ${l}: ${2 * l + 1} oriëntatie${l ? 's' : ''}`, 'Pauli: 2 elektronen per oriëntatie (spin +½ en −½)'], 'maximaal aantal elektronen', [`${2 * l + 1} × 2 = ${m}`]),
          valk: [[2 * l + 1, 'In elke oriëntatie passen twee elektronen met tegengestelde spin.'], [2 * (2 * l + 3), 'Bij <i>l</i> = ' + l + ' horen ' + (2 * l + 1) + ' oriëntaties.']] }; } },
    { id: 'b-conf', titel: 'Elektronenconfiguratie van een atoom', gen(H) {
        const Z = H.kies(ZS.filter(z => z >= 5)), goed = conf(Z);
        const fout = uniek([conf(Z + 1), conf(Z - 1), Z > 18 ? conf(Z, 'sla4s') : confPauli(Z), confPauli(Z), conf(Z + 2)]).filter(x => x !== goed).slice(0, 3);
        return { mc: true, v: `Een ${EL_[Z]}atoom heeft ${Z} elektronen. Gebruik de volgorde van de orbitalen in figuur 16.13 (1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, …).<br><b>Wat is de elektronenconfiguratie van ${EL_[Z]} in de grondtoestand?</b>`,
          o: [goed, ...fout],
          uitleg: `${EL_[Z]} heeft atoomnummer ${Z}, dus ${Z} elektronen. Vul de orbitalen in volgorde van toenemende energie: s maximaal 2, p maximaal 6, d maximaal 10. Dat geeft ${goed}.` }; } },
    { id: 'b-ion', titel: 'Elektronenconfiguratie van een ion', gen(H) {
        const ion = H.kies(IONEN), N = ion[1] + ion[2], goed = conf(N);
        return { mc: true, v: `${EL_[ion[1]][0].toUpperCase() + EL_[ion[1]].slice(1)} heeft atoomnummer ${ion[1]}.<br><b>Wat is de elektronenconfiguratie van het ion ${ion[0]}?</b>`,
          o: uniek([goed, conf(ion[1]), conf(ion[1] - ion[2]), conf(N + 1), conf(N - 1)]).slice(0, 4),
          uitleg: `Het ion ${ion[0]} heeft ${ion[2] > 0 ? ion[2] + ' elektron' + (ion[2] > 1 ? 'en' : '') + ' meer' : -ion[2] + ' elektron' + (ion[2] < -1 ? 'en' : '') + ' minder'} dan het atoom: ${ion[1]} ${ion[2] > 0 ? '+' : '−'} ${Math.abs(ion[2])} = ${N} elektronen. Dat geeft ${goed}.` }; } },
    { id: 'b-lijn', titel: 'Golflengte van een spectraallijn', gen(H) {
        const dE = H.n(1.0, 4.0, 3), lam = HP * C / (dE.v * EL), sig = 3;
        return { tekst: `In een atoom valt een elektron terug van een hoger naar een lager energieniveau. Het energieverschil tussen de twee niveaus is ${dE.t} eV.<br>Bereken de golflengte van de bijbehorende emissielijn.`, antw: lam, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`Δ<i>E</i> = ${dE.t} eV = ${sci(dE.v * EL, 3)} J`, gH, gC], 'λ', [`λ = <i>hc</i>/Δ<i>E</i> = 6,626·10⁻³⁴ × 2,998·10⁸ / ${sci(dE.v * EL, 3)} = ${sci(lam, 3)} m`]),
          valk: [[HP * C / dE.v, 'Reken de energie eerst om naar joule.']] }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Bohr tegenover de quantummechanica, de kans in de kern, spin, Pauli, vierde quantumgetal, ionen en He⁺.',
    items: [
    { id: 'u01', v: 'Wat is <b>klassiek</b> aan het atoommodel van Bohr?', o: ['Het elektron draait in een cirkelbaan om de kern, met de elektrische kracht als middelpuntzoekende kracht', 'De energie van het elektron is gequantiseerd: het atoom zendt fotonen uit met een vaste energie per overgang', 'Het elektron is een staande golf op de cirkel om de kern: er past een geheel aantal golflengtes op de omtrek', 'Het elektron kan door een barrière tunnelen'], a: 0, fb: [null, 'Dat is juist het quantumidee in het model van Bohr.', 'Dat is het quantummechanische model.', 'Tunnelen is een quantumverschijnsel.'], uitleg: 'Klassiek: het elektron draait als een deeltje in een vaste baan om de kern. Quantum: alleen bepaalde banen (energieën) zijn toegestaan. In het quantummechanische model zijn er geen vaste banen, maar orbitalen.' },
    { id: 'u02', type: 'twee', v: 'Rutherford vergeleek het waterstofatoom met een microzonnestelsel: een puntlading in een baan om de kern.<br><b>Kan zo’n atoom stabiel bestaan volgens de klassieke natuurkunde?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Een afbuigend elektron zendt straling uit, verliest energie en zou op de kern vallen', 'De zwaartekracht van de kern is te klein om het elektron vast te houden, dus vliegt het weg', 'Het elektron zou uit het atoom vliegen', 'Een baan om de kern is altijd stabiel, net als de baan van een planeet om de zon'], a2: 0,
      fb1: [null, 'Kijk naar wat een versneld geladen deeltje doet.'], fb2: [null, 'Het gaat om de elektrische kracht, niet om de zwaartekracht.', 'Het elektron verliest juist energie.', 'Planeten zijn niet geladen; een elektron wel.'],
      uitleg: 'Volgens het elektromagnetisme zendt een afbuigend elektron straling uit. Het verliest energie en zou op de kern vallen. Een vaste baan is ook in strijd met de onbepaaldheidsrelatie van Heisenberg (opdracht 30).' },
    { id: 'u03', type: 'twee', v: 'De waarschijnlijkheidsverdeling Ψ² van het elektron in de grondtoestand van waterstof heeft een piek in het midden, bij de kern.<br><b>Is de kans groot om het elektron <i>in</i> de kern aan te treffen?</b>', o1: ['Nee, die is erg klein', 'Ja, daar is de kans het grootst', 'De kans is precies nul'], a1: 0,
      o2: ['Ψ² is de kans per volume-eenheid, en het volume van de kern is heel klein', 'Een elektron wordt door de kern afgestoten en kan er daardoor niet in komen', 'In de kern is Ψ² nul', 'Waar Ψ² het grootst is, is de totale kans ook altijd het grootst: in de kern'], a2: 0,
      fb1: [null, 'Let op: het gaat om de kans per volume-eenheid.', 'Ψ² is in het midden juist het grootst, dus niet nul.'], fb2: [null, 'De kern trekt het elektron aan.', 'Ψ² heeft daar juist een piek.', 'De totale kans is Ψ² maal het volume.'],
      uitleg: 'Ψ² is de kans <i>per volume-eenheid</i>. De kern is zo klein dat de kans om het elektron in de kern aan te treffen erg klein is, ondanks de piek (opdracht 32).' },
    { id: 'u04', v: 'Waarom is de kans om een elektron in een 2p-orbitaal in de kern aan te treffen nul?', o: ['De halters van een p-orbitaal raken elkaar in de kern: daar is Ψ = 0', 'Een 2p-elektron heeft te weinig energie om bij de kern in de buurt te komen', 'De positieve kern stoot p-elektronen af: daar is de kracht oneindig', 'Een p-orbitaal ligt altijd buiten het atoom'], a: 0, fb: [null, 'Het gaat om de vorm van de orbitaal, niet om de energie.', 'De kern trekt elektronen aan.', 'De p-orbitaal ligt rondom de kern.'], uitleg: 'Een p-orbitaal is haltervormig: in het midden, bij de kern, heeft de golffunctie een knoop. Daar is Ψ² nul (opdracht 31).' },
    { id: 'u05', v: 'Vroeger dacht men dat de spin van een elektron kwam doordat het elektron om zijn eigen as draait. Waarom is dat idee losgelaten?', o: ['In de quantummechanica is een elektron geen bolletje op een vaste plaats; spin is een quantumeigenschap', 'Metingen lieten zien dat alle elektronen stilstaan; spin is de richting waarin het atoom als geheel draait', 'Een elektron heeft geen massa en kan daardoor niet om een as draaien; spin is een ander woord voor lading', 'Spin bestaat niet'], a: 0, fb: [null, 'De draairichting is niet het punt.', 'Een elektron heeft wel massa.', 'Spin bestaat wel: +½ of −½.'], uitleg: 'Een elektron gedraagt zich als een golf die over het atoom is uitgespreid; een draaiend bolletje past daar niet bij. Spin is een eigenschap met alleen de waarden +½ of −½ (opdracht 28).' },
    { id: 'u06', type: 'twee', v: 'Bij kalium (19 elektronen) zijn na 3p nog 1 elektron over.<br><b>In welke orbitaal komt dat elektron?</b>', o1: ['4s', '3d', '4p'], a1: 0,
      o2: ['De 4s-orbitaal heeft een lagere energie dan de 3d-orbitaal', 'Na 3p komt altijd 3d, want de schil met <i>n</i> = 3 is nog niet vol', 'De 3d-orbitaal is al vol', 'De 4p-orbitaal heeft een lagere energie dan de 4s-orbitaal'], a2: 0,
      fb1: [null, 'Kijk naar figuur 16.13: welke heeft de lagere energie?', '4p ligt hoger dan 4s.'], fb2: [null, 'Orbitalen worden op volgorde van energie gevuld, niet op <i>n</i>.', 'Bij kalium is 3d nog leeg.', '4p ligt boven 4s en 3d.'],
      uitleg: 'Orbitalen worden in volgorde van toenemende energie gevuld. De 4s-orbitaal heeft een lagere energie dan 3d. K: 1s²2s²2p⁶3s²3p⁶4s¹.' },
    { id: 'u07', type: 'twee', v: 'Het Na⁺-ion heeft dezelfde elektronenconfiguratie als een ander atoom.<br><b>Welk atoom is dat?</b>', o1: ['Neon', 'Magnesium', 'Natrium', 'Argon'], a1: 0,
      o2: ['Na⁺ heeft 11 − 1 = 10 elektronen, net als neon', 'Na⁺ heeft 11 + 1 = 12 elektronen, net als magnesium', 'Een ion heeft dezelfde elektronen als het atoom', 'Na⁺ heeft een volle derde schil'], a2: 0,
      fb1: [null, 'Een positief ion heeft juist minder elektronen.', 'Na⁺ heeft een elektron minder dan natrium.', 'Argon heeft 18 elektronen.'], fb2: [null, 'Een positief ion heeft een elektron afgestaan.', 'Een ion heeft meer of minder elektronen dan het atoom.', 'Het 3s-elektron is juist weg.'],
      uitleg: 'Natrium heeft 11 elektronen; Na⁺ heeft er 10: 1s²2s²2p⁶. Dat is de configuratie van neon (opdracht 33f).' },
    { id: 'u08', v: 'Naast <i>n</i> en <i>l</i> is er het magnetisch quantumgetal <i>m</i><sub>l</sub> (gehele waarden van −<i>l</i> tot +<i>l</i>) en het spinquantumgetal <i>m</i><sub>s</sub> (+½ of −½). Elke toestand van een elektron heeft vier unieke quantumgetallen. Hoeveel verschillende toestanden kan een elektron met <i>n</i> = 3 hebben?', o: ['18', '9', '6', '3'], a: 0, fb: [null, 'Dat zijn de combinaties van <i>l</i> en <i>m</i><sub>l</sub>; vergeet de spin niet.', 'Dat zijn de toestanden met <i>l</i> = 1.', 'Dat zijn de waarden van <i>l</i>.'], uitleg: '<i>l</i> = 0: <i>m</i><sub>l</sub> = 0 (1); <i>l</i> = 1: −1, 0, 1 (3); <i>l</i> = 2: −2 … 2 (5). Samen 9, en elk met twee spins: 18 toestanden (opdracht 34).' },
    { id: 'u09', v: 'Twee elektronen in hetzelfde atoom hebben dezelfde waarden van <i>n</i>, <i>l</i> en <i>m</i><sub>l</sub> (magnetisch quantumgetal). Wat moet er dan verschillen?', o: ['De spin: de ene +½, de andere −½', 'Hun lading', 'Hun massa', 'Niets: ze mogen ook helemaal gelijk zijn'], a: 0, fb: [null, 'Alle elektronen hebben dezelfde lading.', 'Alle elektronen hebben dezelfde massa.', 'Volgens Pauli kunnen twee elektronen niet alle quantumgetallen gelijk hebben.'], uitleg: 'Volgens het uitsluitingsprincipe van Pauli hebben twee elektronen in één atoom nooit dezelfde vier quantumgetallen. Bij dezelfde orbitaal (<i>n</i>, <i>l</i>, <i>m</i><sub>l</sub>) verschilt de spin.' },
    { id: 'u10', type: 'twee', v: 'Het heliumion He⁺ heeft één elektron, net als waterstof, maar de kern heeft twee keer zoveel lading.<br><b>Hoe liggen de energieniveaus van He⁺ ten opzichte van die van waterstof?</b>', o1: ['Lager: het elektron is sterker gebonden', 'Hoger: het elektron is zwakker gebonden', 'Precies gelijk'], a1: 0,
      o2: ['De grotere kernlading trekt het elektron sterker aan', 'Helium is zwaarder, dus heeft het meer kinetische energie', 'Het aantal elektronen is gelijk, dus de energie ook', 'Twee protonen stoten het elektron af'], a2: 0,
      fb1: [null, 'Een grotere kernlading trekt sterker.', 'De kernlading verschilt.'], fb2: [null, 'Het gaat om de aantrekking door de kern.', 'Ook de kernlading telt mee.', 'Protonen trekken elektronen aan.'],
      uitleg: 'De kern van He⁺ heeft lading +2<i>e</i>. Het elektron wordt sterker aangetrokken: de niveaus liggen lager (een factor 4: <i>E</i><sub>n</sub> = −54,4/<i>n</i>² eV, opdracht 37).' },
    { id: 'u11', v: 'In het spectrum van natrium liggen twee gele lijnen heel dicht bij elkaar (589,00 en 589,59 nm). Hoe komt dat?', o: ['Een van de energieniveaus (3p) is gesplitst in twee niveaus die heel dicht bij elkaar liggen', 'Natrium bestaat uit twee isotopen, en elke isotoop zendt zijn eigen gele spectraallijn uit', 'Het licht wordt door een tralie gesplitst', 'Er vallen tegelijk twee elektronen terug, die elk een foton met een iets andere energie krijgen'], a: 0, fb: [null, 'Een atoom heeft één kern.', 'Het gaat om het spectrum dat het atoom uitzendt.', 'Elk foton komt van één elektron dat terugvalt.'], uitleg: 'De twee lijnen horen bij de overgang 3p → 3s. Het 3p-niveau is gesplitst in twee niveaus die heel dicht bij elkaar liggen (opdracht 35).' }
  ]},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Toestanden tellen, energieniveaus van natrium, de natriumdoublet, het heliumion en welk atoom bij een configuratie hoort.',
    templates: [
    { id: 'g-toestand', titel: 'Aantal toestanden tellen', steun: ['b-max'], gen(H) {
        const n = H.int(2, 5), tot = 2 * n * n;
        return { tekst: `Een elektron in een atoom heeft vier quantumgetallen: <i>n</i>; <i>l</i> = 0 … <i>n</i> − 1; het magnetisch quantumgetal <i>m</i><sub>l</sub> met de gehele waarden van −<i>l</i> tot +<i>l</i>; en het spinquantumgetal <i>m</i><sub>s</sub> = +½ of −½. Geen twee elektronen hebben dezelfde vier quantumgetallen.<br>Bereken hoeveel elektronen er maximaal kunnen zitten in de toestanden met <i>n</i> = ${n}.`, antw: tot, dim: '-', sig: String(tot).length, marge: 0.01,
          uitleg: H.uitw([`<i>n</i> = ${n}`, `<i>l</i> = 0 t/m ${n - 1}`], 'aantal toestanden', [Array.from({ length: n }, (_, l) => `<i>l</i> = ${l}: ${2 * l + 1} waarde${l ? 'n' : ''} van <i>m</i><sub>l</sub>`).join('; '), `samen ${n * n} orbitalen, elk met 2 spins: ${n * n} × 2 = ${tot}`]),
          valk: [[n * n, 'Vergeet de twee spinwaarden niet.'], [2 * (2 * (n - 1) + 1), 'Tel alle waarden van <i>l</i> mee, niet alleen de grootste.']] }; } },
    { id: 'g-natrium', titel: 'Emissielijn van natrium', steun: ['b-lijn'], gen(H) {
        const par = H.kies([[1, 0], [2, 1], [4, 0], [3, 1], [2, 0], [4, 2]]), a = NA[par[0]], b = NA[par[1]], dE = (a[1] - b[1]) * EL, lam = HP * C / dE, sig = 3;
        return { tekst: `In de figuur zie je een deel van het energieniveauschema van natrium. Een elektron valt terug van het ${a[0]}-niveau naar het ${b[0]}-niveau.<br>Bereken de golflengte van het uitgezonden licht.`, fig: naFig(), antw: lam, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`${a[0]}: ${k(a[1], 2)} eV, ${b[0]}: ${k(b[1], 2)} eV`, gH, gC], 'λ', [`Δ<i>E</i> = ${k(a[1], 2)} − (${k(b[1], 2)}) = ${k(a[1] - b[1], 2)} eV = ${sci(dE, 3)} J`, `λ = <i>hc</i>/Δ<i>E</i> = ${sci(lam, 3)} m`]),
          valk: [[HP * C / (-b[1] * EL), 'Gebruik het verschil tussen de twee niveaus.']] }; } },
    { id: 'g-ionNa', titel: 'Ioniseren vanuit een aangeslagen toestand', steun: ['b-lijn'], gen(H) {
        const a = H.kies(NA.slice(1)), lam = HP * C / (-a[1] * EL), sig = 3;
        return { tekst: `In de figuur zie je een deel van het energieniveauschema van natrium. Het buitenste elektron zit in het ${a[0]}-niveau.<br>Bereken de grootste golflengte die een foton mag hebben om het atoom vanuit deze toestand te ioniseren.`, fig: naFig(), antw: lam, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`${a[0]}: ${k(a[1], 2)} eV`, 'geïoniseerd: 0 eV', gH, gC], 'λ<sub>max</sub>', [`Nodig: ${k(-a[1], 2)} eV = ${sci(-a[1] * EL, 3)} J`, `λ = <i>hc</i>/<i>E</i> = ${sci(lam, 3)} m`]),
          valk: [[HP * C / (5.14 * EL), 'Het elektron zit niet in de grondtoestand 3s.']] }; } },
    { id: 'g-doublet', titel: 'Twee lijnen dicht bij elkaar', steun: ['b-lijn'], gen(H) {
        const l1 = Math.round(H.r(580, 600) * 100) / 100, l2 = Math.round((l1 + H.r(0.3, 0.9)) * 100) / 100;
        const E1 = HP * C / (l1 * 1e-9), E2 = HP * C / (l2 * 1e-9), d = E1 - E2, sig = 2;
        return { tekst: `In een emissiespectrum liggen twee lijnen dicht bij elkaar, bij ${k(l1, 2)} nm en ${k(l2, 2)} nm. Ze ontstaan doordat een energieniveau in twee niveaus is gesplitst.<br>Bereken hoeveel de twee gesplitste energieniveaus in energie verschillen.`, antw: d, dim: 'E', sig, eenheid: H.kies(['eV', 'J']), marge: 0.03,
          uitleg: H.uitw([`λ₁ = ${k(l1, 2)}·10⁻⁹ m, λ₂ = ${k(l2, 2)}·10⁻⁹ m`, gH, gC], 'Δ<i>E</i>', [`<i>E</i>₁ = <i>hc</i>/λ₁ = ${sci(E1, 6)} J = ${k(E1 / EL, 5)} eV`, `<i>E</i>₂ = <i>hc</i>/λ₂ = ${sci(E2, 6)} J = ${k(E2 / EL, 5)} eV`, `Δ<i>E</i> = ${k(E1 / EL, 5)} − ${k(E2 / EL, 5)} = ${sci(d / EL, 3)} eV`]),
          valk: [[HP * C / ((l2 - l1) * 1e-9), 'Je mag niet <i>hc</i>/Δλ nemen: reken beide energieën uit en trek ze af.']] }; } },
    { id: 'g-heplus', titel: 'Spectraallijn van het heliumion', steun: ['b-lijn'], gen(H) {
        const nf = H.int(1, 3), ni = H.int(nf + 1, nf + 3), dE = 54.4 * (1 / (nf * nf) - 1 / (ni * ni)), lam = HP * C / (dE * EL), sig = 3;
        return { tekst: `${HEFORM}<br>Een He⁺-ion valt terug van <i>n</i> = ${ni} naar <i>n</i> = ${nf}.<br>Bereken de golflengte van het uitgezonden foton.`, antw: lam, dim: 'L', sig, eenheid: 'nm',
          uitleg: H.uitw([`<i>n</i> = ${ni} → <i>n</i> = ${nf}`, gH, gC], 'λ', [`Δ<i>E</i> = −54,4/${ni}² − (−54,4/${nf}²) = ${H.f(dE, 3)} eV = ${sci(dE * EL, 3)} J`, `λ = <i>hc</i>/Δ<i>E</i> = ${sci(lam, 3)} m`]),
          valk: [[lam * 4, 'Gebruik 54,4 eV voor He⁺, niet 13,6 eV.']] }; } },
    /* VWO-EXTRA */
    { id: 'g-welk', titel: 'Welk deeltje hoort bij deze configuratie?', gen(H) {
        const ion = H.kies(IONEN), N = ion[1] + ion[2], cf = conf(N);
        const kand = ZS.filter(z => z === N);
        const atoom = kand.length ? EL_[N] : null; if (!atoom) return this.gen(H);
        return { mc: true, v: `De configuratie ${cf} hoort bij een neutraal atoom en ook bij een ion.<br><b>Welke combinatie klopt?</b>`,
          o: uniek([atoom, EL_[ion[1]], EL_[N + 1] || 'rubidium', EL_[N - 1] || 'broom', EL_[N + 2] || 'strontium'].filter(Boolean)).slice(0, 4).map(x => x + ' en ' + ion[0]),
          uitleg: `${cf} bevat ${N} elektronen. Het neutrale atoom met ${N} elektronen is ${atoom}. ${ion[0]} heeft ${ion[1]} ${ion[2] > 0 ? '+' : '−'} ${Math.abs(ion[2])} = ${N} elektronen.` }; } },
    { id: 'g-heion', titel: 'Ionisatie-energie van He⁺ uit een aangeslagen toestand', steun: ['b-lijn'], gen(H) {
        const n = H.int(2, 4), E = 54.4 / (n * n), lam = HP * C / (E * EL), vraag = H.kies(['E', 'lam']), sig = 3;
        return { tekst: `${HEFORM}<br>Een He⁺-ion is in de toestand <i>n</i> = ${n}.<br>${vraag === 'E' ? 'Bereken de energie die minstens nodig is om het tweede elektron ook te verwijderen.' : 'Bereken de grootste golflengte van een foton dat het ion vanuit deze toestand kan ioniseren.'}`, antw: vraag === 'E' ? E * EL : lam, dim: vraag === 'E' ? 'E' : 'L', sig, eenheid: vraag === 'E' ? 'eV' : 'nm',
          uitleg: H.uitw([`<i>n</i> = ${n}`, 'geïoniseerd: 0 eV'].concat(vraag === 'E' ? [] : [gH, gC]), vraag === 'E' ? '<i>E</i>' : 'λ<sub>max</sub>', [`<i>E</i><sub>${n}</sub> = −54,4/${n}² = ${H.f(-E, 3)} eV, dus nodig: ${H.f(E, 3)} eV`].concat(vraag === 'E' ? [] : [`λ = <i>hc</i>/<i>E</i> = ${sci(lam, 3)} m`])),
          valk: vraag === 'E' ? [[54.4 * EL, 'Het ion is niet in de grondtoestand.'], [13.6 / (n * n) * EL, 'Gebruik 54,4 eV voor He⁺.']] : [[HP * C / (54.4 * EL), 'Het ion is niet in de grondtoestand.']] }; } }
    /* /VWO-EXTRA */
  ]}
  ]
});
})();
