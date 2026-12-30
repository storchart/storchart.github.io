/* Individueel oefenen – Combineren VWO 6 · H14 Astrofysica, sinds 16 dec 2026
   Standaard voor alle hoofdstukken (keuze Sjoerd, zie oefenen/HANDLEIDING.md §3 'Combineren'). Elke opgave combineert de stof
   uit minstens twee paragrafen ('echte combi'); pars = de paragrafen die je nodig hebt. gemengd.js maakt er de sets
   'Combineren §14.1 + §14.2', '§14.1 t/m §14.3' en '§14.1 t/m §14.4' van; de engine verdeelt de paragrafen evenredig.
   Niveau zoals Rekenen – gevorderd. Constanten staan in de vraag (zoals in de paragraafbestanden van H14). Geen magnitudes.
   Geen opgaven uit de toets (v6-h14-toets.js) hergebruikt. Antwoorden worden berekend uit de getoonde (afgeronde) getallen.
   LET OP: laden vóór gemengd.js (in index.html én docent.html). */
window.COMBI = window.COMBI || {};
(function () {
const KW = 2.90e-3, SB = 5.670e-8, C = 3.00e8, PZON = 3.83e26, RZON = 6.96e8, MZON = 1.989e30, LJ = 9.461e15, PC = 3.086e16,
  MPC = 3.086e22, JR = 3.156e7, U = 1.66054e-27, UMEV = 931.494, MEVJ = 1.602e-13, HA = 656.28;
const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
/* getal in s significante cijfers, vanaf 10³ en onder 10⁻² als a·10ⁿ */
function sci(x, s) {
  if (x === 0) return '0';
  let e = Math.floor(Math.log10(Math.abs(x))); let m = Number((x / 10 ** e).toPrecision(s));
  if (Math.abs(m) >= 10) { m /= 10; e += 1 }
  if (e >= 3 || e <= -3) return m.toFixed(s - 1).replace('.', ',') + '·10' + String(e).split('').map(c => SUP[c]).join('');
  const d = Math.max(0, s - 1 - e); return (x).toFixed(d).replace('.', ',');
}
const k = (x, d) => x.toFixed(d).replace('.', ',').replace('-', '−');
const rs = (x, s) => Number(x.toPrecision(s));               // afronden op s significante cijfers
const KWT = '<i>k</i><sub>W</sub> = 2,90·10⁻³ m K', SBT = 'σ = 5,670·10⁻⁸ W m⁻² K⁻⁴', CT = '<i>c</i> = 3,00·10⁸ m s⁻¹',
  RZT = '<i>R</i><sub>zon</sub> = 6,96·10⁸ m', PZT = '<i>P</i><sub>zon</sub> = 3,83·10²⁶ W', MZT = '<i>M</i><sub>zon</sub> = 1,989·10³⁰ kg',
  LJT = '1 lichtjaar = 9,461·10¹⁵ m', MPCT = '1 Mpc = 3,086·10²² m';
const geg = a => ' (' + a.join(', ') + ')';
const LET = t => `<span class="let">${t}</span>`;

const L = [];
const add = (pars, o) => { o.pars = pars; L.push(o); };

/* ═══════════ §14.1 + §14.2: wet van Wien, spectra en dopplereffect ═══════════ */
add([1, 2], { id: 'k-wien-rood-T', titel: 'Verschoven planckkromme: temperatuur', gen(H) {
    const v = H.n(1.50, 6.00, 3), T0 = H.n(4000, 12000, 3).v, lw = rs(KW / T0 * (1 + v.v * 1e7 / C) * 1e9, 4);
    const l0 = lw / (1 + v.v * 1e7 / C), T = KW / (l0 * 1e-9), sig = 3;
    return { tekst: `Een ver sterrenstelsel beweegt met ${v.t}·10⁴ km s⁻¹ van ons af. Van een heldere ster in dat stelsel meet je de top van de planckkromme bij ${k(lw, 1)} nm.${geg([KWT, CT])}<br>Bereken de effectieve temperatuur van de ster.`, antw: T, dim: 'temp', sig, eenheid: 'K',
      uitleg: H.uitw([`<i>v</i><sub>r</sub> = ${v.t}·10⁴ km s⁻¹ = ${sci(v.v * 1e7, 3)} m s⁻¹`, `λ<sub>gemeten</sub> = ${k(lw, 1)} nm`], '<i>T</i>', [`Dopplereffect: λ<sub>gemeten</sub> = λ<sub>max</sub>(1 + <i>v</i><sub>r</sub>/<i>c</i>) = λ<sub>max</sub> × ${H.f(1 + v.v * 1e7 / C, 4)}`, `λ<sub>max</sub> = ${k(lw, 1)} / ${H.f(1 + v.v * 1e7 / C, 4)} = ${H.f(l0, 4)} nm`, `Wien: <i>T</i> = <i>k</i><sub>W</sub>/λ<sub>max</sub> = 2,90·10⁻³ / ${sci(l0 * 1e-9, 4)} = ${sci(T, 4)} K`, LET('De gemeten top is door de roodverschuiving verschoven: reken eerst terug naar de golflengte die de ster uitzendt.')]) }; } });

add([1, 2], { id: 'k-wien-rood-afstand', titel: 'Verschoven planckkromme: afstand van een sterrenstelsel', gen(H) {
    const T = H.n(4500, 9500, 3), v0 = H.r(1.0, 5.0) * 1e7, l0 = KW / T.v * 1e9, lw = rs(l0 * (1 + v0 / C), 4), h0 = H.int(67, 74);
    const l0r = rs(l0, 4), v = C * (lw - l0r) / l0r, d = (v / 1e3) / h0 * MPC, mpc = H.kies([true, false]), sig = 2;
    return { tekst: `Een ster in een ver sterrenstelsel heeft volgens zijn spectraaltype een effectieve temperatuur van ${sci(T.v, 3)} K. Je meet de top van zijn planckkromme bij ${k(lw, 1)} nm. De hubbleconstante is ${h0} km s⁻¹ Mpc⁻¹.${geg([KWT, CT, MPCT, LJT])}<br>Bereken de afstand tot het sterrenstelsel${mpc ? ' in Mpc' : ' in lichtjaar'}.`, antw: d, dim: 'L', sig, eenheid: mpc ? 'Mpc' : 'lichtjaar',
      uitleg: H.uitw([`<i>T</i> = ${sci(T.v, 3)} K, λ<sub>gemeten</sub> = ${k(lw, 1)} nm`, `<i>H</i><sub>0</sub> = ${h0} km s⁻¹ Mpc⁻¹`], '<i>d</i>', [`Wien: λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i> = 2,90·10⁻³ / ${sci(T.v, 3)} = ${H.f(l0r, 4)} nm (uitgezonden)`, `Doppler: <i>v</i><sub>r</sub> = <i>c</i>·Δλ/λ = 3,00·10⁸ × (${k(lw, 1)} − ${H.f(l0r, 4)}) / ${H.f(l0r, 4)} = ${sci(v, 3)} m s⁻¹ = ${sci(v / 1e3, 3)} km s⁻¹`, `Hubble: <i>d</i> = <i>v</i>/<i>H</i><sub>0</sub> = ${sci(v / 1e3, 3)} / ${h0} = ${H.f(v / 1e3 / h0, 3)} Mpc`].concat(mpc ? [] : [`<i>d</i> = ${H.f(v / 1e3 / h0, 3)} × 3,086·10²² / 9,461·10¹⁵ = ${sci(d / LJ, 3)} lichtjaar`])) }; } });

add([1, 2], { id: 'k-kleur-doppler', type: 'twee', v: 'Een ster ziet er blauwwit uit. Een leerling zegt: "Die ster beweegt naar ons toe, want het licht is naar blauw verschoven."<br><b>Klopt dat?</b>',
  o1: ['Nee', 'Ja'], a1: 0, fb1: [null, 'De kleur van een ster zegt iets over iets anders dan de beweging.'],
  o2: ['De kleur komt door de temperatuur (wet van Wien); de dopplerverschuiving is daarvoor veel te klein', 'Blauwverschuiving maakt elke golflengte kleiner; daardoor ziet elke ster die nadert er voor ons blauw uit', 'Alleen sterren die naar ons toe bewegen zien er blauw uit', 'De kleur hangt af van de afstand tot de aarde (wet van Hubble); sterren die dichtbij staan zijn blauw'], a2: 0,
  fb2: [null, 'Bij <i>v</i> = 30 km s⁻¹ is Δλ/λ = 10⁻⁴: dat zie je niet aan de kleur.', 'Ook sterren die van ons af bewegen kunnen blauwwit zijn: ze zijn dan heet.', 'Afstand verandert de intensiteit, niet de kleur.'],
  uitleg: 'Een blauwwitte ster is heet: de top van de planckkromme ligt bij een korte golflengte (§14.1). De dopplerverschuiving (§14.2) is bij sterren in de Melkweg maar Δλ/λ = <i>v</i>/<i>c</i> ≈ 10⁻⁴: die meet je alleen aan de spectraallijnen, niet aan de kleur.' });

add([1, 2], { id: 'k-absorptie-rood', type: 'twee', v: 'In het spectrum van een ster zie je donkere lijnen met hetzelfde patroon als de lijnen van waterstof in het laboratorium, maar elke lijn ligt iets verder naar het rood.<br><b>Wat kun je hieruit concluderen?</b>',
  o1: ['Er zit waterstof in de buitenlaag van de ster en de ster beweegt van ons af', 'Er zit geen waterstof in de ster, want de lijnen liggen niet op de goede plek', 'Er zit waterstof in de ster en de ster beweegt naar ons toe', 'De ster is koeler dan de zon'], a1: 0,
  fb1: [null, 'Het patroon (de verhoudingen) van de lijnen verraadt het element, ook als alles iets verschoven is.', 'Naar het rood = grotere golflengte.', 'De plaats van de lijnen zegt niets over de temperatuur.'],
  o2: ['Het patroon hoort bij waterstof; een verschuiving naar grotere golflengte betekent een snelheid van ons af', 'Absorptielijnen ontstaan in de kern van de ster', 'Het patroon hoort bij waterstof; een verschuiving naar het rood betekent dat het gas van de ster koel is', 'Een ander patroon hoort bij een ander element; de ster bevat dus geen waterstof maar een zwaarder element'], a2: 0,
  fb2: [null, 'Absorptielijnen ontstaan in de koelere gaslaag om de ster.', 'De plek van de top van de planckkromme zegt iets over de temperatuur, niet de verschuiving van lijnen.', 'Alle lijnen schuiven met dezelfde factor (1 + <i>v</i>/<i>c</i>) op: het patroon blijft herkenbaar.'],
  uitleg: 'Gas in de buitenlaag absorbeert de golflengtes die bij waterstof horen (§14.1). Liggen alle lijnen met dezelfde factor naar het rood, dan beweegt de ster van ons af (dopplereffect, §14.2).' });

/* ═══════════ §14.3 erbij: stralingsvermogen en kwadratenwet ═══════════ */
add([1, 3], { id: 'k-massaverlies', titel: 'Massaverlies van een ster per seconde', gen(H) {
    const T = H.n(4000, 20000, 3), f = H.n(0.50, 20, 2), R = f.v * RZON, P = SB * 4 * Math.PI * R * R * T.v ** 4, dm = P / (C * C), sig = 2;
    return { tekst: `Een ster heeft een effectieve temperatuur van ${sci(T.v, 3)} K en een straal van ${f.t} <i>R</i><sub>zon</sub>. De energie die de ster uitstraalt, komt uit kernfusie.${geg([SBT, RZT, CT])}<br>Bereken hoeveel kilogram massa de ster elke seconde kwijtraakt doordat hij straalt.`, antw: dm, dim: 'm', sig, eenheid: 'kg',
      uitleg: H.uitw([`<i>T</i> = ${sci(T.v, 3)} K`, `<i>R</i> = ${f.t} × 6,96·10⁸ = ${H.f(R, 3)} m`], 'Δ<i>m</i> per seconde', [`<i>P</i> = σ·4π<i>R</i>²·<i>T</i>⁴ = 5,670·10⁻⁸ × 4π × (${H.f(R, 3)})² × (${sci(T.v, 3)})⁴ = ${H.f(P, 3)} W`, `In 1 s straalt de ster <i>E</i> = ${H.f(P, 3)} J uit`, `<i>E</i> = <i>mc</i>² → Δ<i>m</i> = <i>E</i>/<i>c</i>² = ${H.f(P, 3)} / (3,00·10⁸)² = ${H.f(dm, 3)} kg`]) }; } });

add([1, 3], { id: 'k-fusies', titel: 'Aantal fusiereacties per seconde', gen(H) {
    const Ie = H.int(-10, -7), I = H.n(1.0, 9.9, 2), d = H.n(4.0, 90, 2), dmU = 0.02650, sig = 2;
    const Iv = I.v * 10 ** Ie, r = d.v * LJ, P = Iv * 4 * Math.PI * r * r, EM = dmU * UMEV, EJ = EM * MEVJ, N = P / EJ;
    return { tekst: `Op aarde meet je van een ster een intensiteit van ${I.t}·10${String(Ie).split('').map(c => SUP[c]).join('')} W m⁻². De ster staat op ${d.t} lichtjaar. Al zijn energie komt uit de fusie 4 ¹H → ⁴He + 2 e⁺; daarbij is het massadefect 0,02650 u.${geg([LJT, '1 u ≙ 931,5 MeV', '1 MeV = 1,602·10⁻¹³ J'])}<br>Bereken hoeveel van deze fusiereacties er per seconde in de ster plaatsvinden.`, antw: N, dim: '-', sig,
      uitleg: H.uitw([`<i>I</i> = ${I.t}·10${String(Ie).split('').map(c => SUP[c]).join('')} W m⁻²`, `<i>r</i> = ${d.t} × 9,461·10¹⁵ = ${H.f(r, 3)} m, Δ<i>m</i> = 0,02650 u`], 'aantal reacties per seconde', [`<i>P</i> = <i>I</i>·4π<i>r</i>² = ${H.f(P, 3)} W`, `Per reactie: <i>E</i> = 0,02650 × 931,5 = ${H.f(EM, 3)} MeV = ${H.f(EJ, 3)} J`, `<i>N</i> = <i>P</i>/<i>E</i> = ${H.f(P, 3)} / ${H.f(EJ, 3)} = ${H.f(N, 3)} per seconde`]) }; } });

add([1, 3], { id: 'k-wien-verhouding', titel: 'Vermogens vergelijken met de planckkromme', gen(H) {
    const lA = H.int(30, 120) * 5, lB = H.int(30, 120) * 5, f = H.n(0.20, 50, 2);
    if (Math.abs(lA - lB) < 60) return this.gen(H);
    const q = f.v * f.v * (lA / lB) ** 4, sig = 2;
    return { tekst: `De planckkromme van ster A heeft zijn top bij ${lA} nm, die van ster B bij ${lB} nm. De straal van ster B is ${f.t} keer zo groot als de straal van ster A.<br>Bereken hoeveel keer zo groot het stralingsvermogen van ster B is als dat van ster A (<i>P</i><sub>B</sub>/<i>P</i><sub>A</sub>).`, antw: q, dim: '-', sig,
      uitleg: H.uitw([`λ<sub>A</sub> = ${lA} nm, λ<sub>B</sub> = ${lB} nm`, `<i>R</i><sub>B</sub>/<i>R</i><sub>A</sub> = ${f.t}`], '<i>P</i><sub>B</sub>/<i>P</i><sub>A</sub>', [`Wien: <i>T</i> = <i>k</i><sub>W</sub>/λ → <i>T</i><sub>B</sub>/<i>T</i><sub>A</sub> = λ<sub>A</sub>/λ<sub>B</sub> = ${lA}/${lB} = ${H.f(lA / lB, 4)}`, `<i>P</i> = σ·4π<i>R</i>²·<i>T</i>⁴ → <i>P</i><sub>B</sub>/<i>P</i><sub>A</sub> = (<i>R</i><sub>B</sub>/<i>R</i><sub>A</sub>)² × (<i>T</i><sub>B</sub>/<i>T</i><sub>A</sub>)⁴`, `= ${f.t}² × ${H.f(lA / lB, 4)}⁴ = ${H.f(q, 3)}`, LET('Je hoeft <i>k</i><sub>W</sub> en σ niet in te vullen: ze vallen weg in de verhouding.')]) }; } });

add([2, 3], { id: 'k-supernova-I', titel: 'Supernova in een ver sterrenstelsel', gen(H) {
    const v0 = H.r(0.6, 4.0) * 1e7, lw = rs(HA * (1 + v0 / C), 5), h0 = H.int(67, 74), p = H.n(2.0, 9.0, 2);
    const v = C * (lw - HA) / HA, d = (v / 1e3) / h0 * MPC, P = p.v * 1e9 * PZON, I = P / (4 * Math.PI * d * d), sig = 2;
    return { tekst: `In een ver sterrenstelsel ontploft een supernova met een stralingsvermogen van ${p.t}·10⁹ <i>P</i><sub>zon</sub>. In het spectrum van het sterrenstelsel ligt de Hα-lijn van waterstof bij ${k(lw, 1)} nm; in het laboratorium is dat 656,28 nm. De hubbleconstante is ${h0} km s⁻¹ Mpc⁻¹.${geg([CT, PZT, MPCT])}<br>Bereken de intensiteit van de straling van de supernova op aarde.`, antw: I, dim: 'I', sig, eenheid: 'W m⁻²',
      uitleg: H.uitw([`λ = ${k(lw, 1)} nm, λ<sub>0</sub> = 656,28 nm, <i>H</i><sub>0</sub> = ${h0} km s⁻¹ Mpc⁻¹`, `<i>P</i> = ${p.t}·10⁹ × 3,83·10²⁶ = ${H.f(P, 3)} W`], '<i>I</i>', [`<i>v</i><sub>r</sub> = <i>c</i>·Δλ/λ<sub>0</sub> = 3,00·10⁸ × ${k(lw - HA, 2)} / 656,28 = ${sci(v, 3)} m s⁻¹`, `<i>d</i> = <i>v</i>/<i>H</i><sub>0</sub> = ${sci(v / 1e3, 3)} / ${h0} = ${H.f(v / 1e3 / h0, 3)} Mpc = ${H.f(d, 3)} m`, `<i>I</i> = <i>P</i>/(4π<i>d</i>²) = ${H.f(P, 3)} / (4π × (${H.f(d, 3)})²) = ${H.f(I, 3)} W m⁻²`]) }; } });

add([2, 3], { id: 'k-rotatie-P', titel: 'Vermogen van een draaiende ster', gen(H) {
    const vr = H.n(20, 250, 2), Td = H.n(0.50, 6.0, 2), T = H.n(6000, 20000, 3), sig = 2;
    const dl = rs(2 * HA * vr.v * 1e3 / C, 2), v = C * (dl / 2) / HA, R = v * Td.v * 86400 / (2 * Math.PI), P = SB * 4 * Math.PI * R * R * T.v ** 4;
    return { tekst: `We kijken van opzij naar een draaiende ster. De Hα-lijn (656,28 nm) is door de draaiing verbreed: het verschil tussen de kleinste en de grootste golflengte in de lijn is ${k(dl, dl < 1 ? 2 : 1)} nm. De ster draait in ${Td.t} dag om zijn as en heeft een effectieve temperatuur van ${sci(T.v, 3)} K.${geg([CT, SBT])}<br>Bereken het stralingsvermogen van de ster.`, antw: P, dim: 'P', sig, eenheid: 'W',
      uitleg: H.uitw([`breedte ${k(dl, dl < 1 ? 2 : 1)} nm, λ<sub>0</sub> = 656,28 nm`, `<i>T</i><sub>rot</sub> = ${Td.t} dag = ${H.f(Td.v * 86400, 3)} s, <i>T</i><sub>eff</sub> = ${sci(T.v, 3)} K`], '<i>P</i>', [`De ene rand komt naar ons toe, de andere gaat van ons af: Δλ = ½ × ${k(dl, dl < 1 ? 2 : 1)} = ${H.f(dl / 2, 3)} nm`, `<i>v</i> = <i>c</i>·Δλ/λ<sub>0</sub> = 3,00·10⁸ × ${H.f(dl / 2, 3)} / 656,28 = ${H.f(v, 3)} m s⁻¹`, `<i>R</i> = <i>vT</i>/(2π) = ${H.f(v, 3)} × ${H.f(Td.v * 86400, 3)} / 2π = ${H.f(R, 3)} m`, `<i>P</i> = σ·4π<i>R</i>²·<i>T</i>⁴ = ${H.f(P, 3)} W`]) }; } });

add([2, 3], { id: 'k-twee-stelsels', type: 'twee', v: 'In twee sterrenstelsels ontploft een supernova van hetzelfde type, dus met hetzelfde stralingsvermogen. De roodverschuiving van stelsel B is twee keer zo groot als die van stelsel A.<br><b>Hoe groot is de intensiteit van supernova B op aarde vergeleken met die van A?</b>',
  o1: ['4 keer zo klein', '2 keer zo klein', 'Even groot', '4 keer zo groot'], a1: 0,
  fb1: [null, 'De afstand wordt 2×, maar de intensiteit hangt af van het kwadraat van de afstand.', 'Het vermogen is gelijk, maar de afstand niet.', 'Verder weg betekent een kleinere intensiteit.'],
  o2: ['2× zo grote roodverschuiving → 2× zo grote snelheid → (Hubble) 2× zo grote afstand, en <i>I</i> = <i>P</i>/(4π<i>r</i>²)', '2× zo grote roodverschuiving → 2× zo grote golflengte → de fotonen hebben 2× zo weinig energie, dus <i>I</i> ook', 'De snelheid heeft niets met de afstand te maken', '2× zo grote roodverschuiving → 2× zo grote afstand, en bij 2× zo grote afstand is de intensiteit half zo groot'], a2: 0,
  fb2: [null, 'Hier gaat het om de afstand, niet om de verschuiving zelf.', 'Volgens de wet van Hubble is <i>v</i> = <i>H</i><sub>0</sub><i>d</i>.', 'Kwadratenwet: 2× zo ver → 2² = 4× zo klein.'],
  uitleg: 'Δλ/λ = <i>v</i>/<i>c</i>: dubbele verschuiving → dubbele snelheid (§14.2). Wet van Hubble: dubbele snelheid → dubbele afstand. Kwadratenwet (§14.3): <i>I</i> wordt 2² = 4 keer zo klein.' });

/* ═══════════ §14.4 erbij: HR-diagram, levensloop, eindstadia ═══════════ */
const HEREAC = [
  { tekst: 'tot koolstof', kern: 'koolstof-12-kern', reactie: '3 ⁴₂He → ¹²₆C', dm: 3 * 4.002603 - 12.000000, l: '3 × 4,002603 − 12,000000', nHe: 3 },
  { tekst: 'en koolstof tot zuurstof', kern: 'zuurstof-16-kern uit koolstof en helium', reactie: '¹²₆C + ⁴₂He → ¹⁶₈O', dm: 12.000000 + 4.002603 - 15.994915, l: '12,000000 + 4,002603 − 15,994915', nHe: 1 }];
add([1, 4], { id: 'k-reus-helium', titel: 'Heliumfusie in een rode reus', gen(H) {
    const r = H.kies([HEREAC[0], HEREAC[0], HEREAC[1]]), vr = H.kies(r.nHe === 3 ? ['MeV', 'J', 'kg'] : ['MeV', 'J']);
    const EM = r.dm * UMEV, EJ = r.dm * U * C * C, ekg = EJ / (r.nHe * 4.002603 * U), sig = 3;
    const vraag = vr === 'kg' ? 'Bereken hoeveel energie er vrijkomt per kilogram helium dat zo wordt omgezet.' : `Bereken de energie die vrijkomt bij de vorming van één ${r.kern}${vr === 'J' ? ' in joule' : ''}.`;
    const pre = r.nHe === 3 ? 'Een ster heeft de hoofdreeks verlaten en is een rode reus geworden. In de kern fuseert nu helium tot koolstof.' : `In de kern van een rode reus fuseert helium ${r.tekst}: ${r.reactie}.`;
    return { tekst: `${pre} Atoommassa's: ⁴He = 4,002603 u, ¹²C = 12,000000 u, ¹⁶O = 15,994915 u.${geg(['1 u = 1,66054·10⁻²⁷ kg ≙ 931,494 MeV', CT])}<br>${vraag}`, antw: vr === 'MeV' ? EM * MEVJ : vr === 'J' ? EJ : ekg, dim: vr === 'kg' ? 'ed' : 'E', sig, eenheid: vr === 'MeV' ? 'MeV' : vr === 'J' ? 'J' : 'MJ kg⁻¹',
      uitleg: H.uitw([`${r.reactie} (atoommassa's: het aantal elektronen is links en rechts gelijk)`], vr === 'kg' ? '<i>E</i> per kg' : '<i>E</i>', [`Δ<i>m</i> = ${r.l} = ${k(r.dm, 6)} u`].concat(vr === 'MeV' ? [`<i>E</i> = ${k(r.dm, 6)} × 931,494 = ${H.f(EM, 4)} MeV`] : [`Δ<i>m</i> = ${k(r.dm, 6)} × 1,66054·10⁻²⁷ = ${H.f(r.dm * U, 4)} kg`, `<i>E</i> = Δ<i>m</i>·<i>c</i>² = ${H.f(r.dm * U, 4)} × (3,00·10⁸)² = ${H.f(EJ, 4)} J`]).concat(vr === 'kg' ? [`Massa helium per reactie: 3 × 4,002603 u = ${H.f(3 * 4.002603 * U, 4)} kg`, `<i>E</i> per kg = ${H.f(EJ, 4)} / ${H.f(3 * 4.002603 * U, 4)} = ${H.f(ekg, 4)} J kg⁻¹`] : []).concat(r.nHe === 3 ? [LET('In een rode reus fuseren drie heliumkernen tot één koolstofkern.')] : [])) }; } });

add([1, 4], { id: 'k-reus-kleur', type: 'twee', v: 'Een rode reus heeft een veel groter stralingsvermogen dan de zon, maar een lagere effectieve temperatuur.<br><b>Waar ligt de top van de planckkromme van de rode reus vergeleken met die van de zon?</b>',
  o1: ['Bij een grotere golflengte', 'Bij een kleinere golflengte', 'Bij dezelfde golflengte'], a1: 0,
  fb1: [null, 'Een groter vermogen betekent niet dat de top naar het blauw schuift.', 'De plaats van de top hangt alleen af van de temperatuur.'],
  o2: ['λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i>, en de rode reus is koeler; het grote vermogen komt door het grote oppervlak', 'Een groter vermogen betekent meer energie per foton, dus de top schuift naar een kortere golflengte', 'Het totale stralingsvermogen bepaalt de plaats van de top, en dat is bij de rode reus veel groter', 'Een rode reus zendt geen zichtbaar licht uit'], a2: 0,
  fb2: [null, 'Een groter vermogen maakt de kromme hoger, niet verschoven.', 'De plaats van de top hangt alleen van <i>T</i> af.', 'Hij zendt wel zichtbaar licht uit, vooral rood.'],
  uitleg: 'λ<sub>max</sub> = <i>k</i><sub>W</sub>/<i>T</i> (§14.1): koeler → top bij grotere golflengte. Een rode reus staat in het HR-diagram rechtsboven (§14.4): koel maar heel groot, dus een groot vermogen.' });

const JAREN = [{ w: 'De Krabnevel', j: 1054 }, { w: 'Het restant van de supernova van Tycho', j: 1572 }, { w: 'Het restant van de supernova van Kepler', j: 1604 }, { w: 'Het restant van supernova SN 1006', j: 1006 }];
add([2, 4], { id: 'k-nevel-doppler', titel: 'Supernovarest: straal uit het dopplereffect', gen(H) {
    const o = H.kies(JAREN), v0 = H.int(10, 60) * 100, nu = 2020, sig = 2;
    const l1 = rs(HA * (1 - v0 * 1e3 / C), 5), l2 = rs(HA * (1 + v0 * 1e3 / C), 5), v = C * ((l2 - l1) / 2) / HA, t = (nu - o.j) * JR, s = v * t, inPc = H.kies([true, false]);
    return { tekst: `${o.w} is ontstaan bij een supernova in het jaar ${o.j}. In ${nu} zie je in het spectrum uit het midden van de nevel de Hα-lijn (656,28 nm) dubbel: één keer bij ${k(l1, 1)} nm en één keer bij ${k(l2, 1)} nm. Het gas aan de voorkant komt naar ons toe, het gas aan de achterkant gaat van ons af.${geg([CT, '1 jaar = 3,156·10⁷ s', inPc ? '1 pc = 3,086·10¹⁶ m' : LJT])}<br>Bereken de straal van de nevel in ${nu}${inPc ? ' in parsec' : ' in lichtjaar'}. Neem aan dat de nevel steeds even snel uitdijde.`, antw: s, dim: 'L', sig, eenheid: inPc ? 'pc' : 'lichtjaar',
      uitleg: H.uitw([`λ<sub>1</sub> = ${k(l1, 1)} nm, λ<sub>2</sub> = ${k(l2, 1)} nm, λ<sub>0</sub> = 656,28 nm`, `<i>t</i> = ${nu} − ${o.j} = ${nu - o.j} jaar = ${H.f(t, 3)} s`], '<i>r</i>', [`Elke lijn is ½ × (${k(l2, 1)} − ${k(l1, 1)}) = ${H.f((l2 - l1) / 2, 3)} nm verschoven`, `<i>v</i> = <i>c</i>·Δλ/λ<sub>0</sub> = 3,00·10⁸ × ${H.f((l2 - l1) / 2, 3)} / 656,28 = ${H.f(v, 3)} m s⁻¹`, `<i>r</i> = <i>v</i>·<i>t</i> = ${H.f(v, 3)} × ${H.f(t, 3)} = ${H.f(s, 3)} m`, inPc ? `= ${H.f(s / PC, 3)} pc` : `= ${H.f(s / LJ, 3)} lichtjaar`]) }; } });

add([2, 4], { id: 'k-rotatie-dichtheid', titel: 'Dichtheid van een draaiende ster', gen(H) {
    const wd = H.kies([false, false, true]);
    const Tr = wd ? H.n(2.0, 30, 2) : H.n(0.50, 5.0, 2), m = wd ? H.n(0.50, 1.2, 2) : H.n(0.80, 8.0, 2), sig = 2;
    const R0 = wd ? H.r(5e6, 1.5e7) : H.r(0.8, 8) * RZON, v0 = 2 * Math.PI * R0 / (Tr.v * (wd ? 60 : 86400));
    const dl = rs(2 * HA * v0 / C, 2), v = C * (dl / 2) / HA, T = Tr.v * (wd ? 60 : 86400), R = v * T / (2 * Math.PI), M = m.v * MZON, rho = M / (4 / 3 * Math.PI * R ** 3);
    const dlt = k(dl, dl < 1 ? 2 : dl < 10 ? 1 : 0);
    return { tekst: `We kijken van opzij naar een draaiende ${wd ? 'witte dwerg' : 'ster'} met een massa van ${m.t} <i>M</i><sub>zon</sub>. De Hα-lijn (656,28 nm) is door de draaiing verbreed: het verschil tussen de kleinste en de grootste golflengte in de lijn is ${dlt} nm. De ${wd ? 'witte dwerg' : 'ster'} draait in ${Tr.t} ${wd ? 'minuten' : 'dag'} om zijn as.${geg([CT, MZT])}<br>Bereken de gemiddelde dichtheid van de ${wd ? 'witte dwerg' : 'ster'}.`, antw: rho, dim: 'rho', sig, eenheid: 'kg m⁻³',
      uitleg: H.uitw([`breedte ${dlt} nm, λ<sub>0</sub> = 656,28 nm`, `<i>T</i> = ${Tr.t} ${wd ? 'min' : 'dag'} = ${H.f(T, 3)} s, <i>M</i> = ${m.t} × 1,989·10³⁰ = ${H.f(M, 3)} kg`], 'ρ', [`Elke rand is ${H.f(dl / 2, 3)} nm verschoven: <i>v</i> = 3,00·10⁸ × ${H.f(dl / 2, 3)} / 656,28 = ${H.f(v, 3)} m s⁻¹`, `<i>R</i> = <i>vT</i>/(2π) = ${H.f(R, 3)} m`, `<i>V</i> = ⁴⁄₃π<i>R</i>³ = ${H.f(4 / 3 * Math.PI * R ** 3, 3)} m³`, `ρ = <i>M</i>/<i>V</i> = ${H.f(rho, 3)} kg m⁻³`]) }; } });

add([3, 4], { id: 'k-hr-afstand', titel: 'Afstand uit het HR-diagram en de intensiteit', gen(H) {
    const lp = rs(H.r(-1.5, 4.5), 2), lj = H.kies([true, false]), sig = 2, P = 10 ** lp * PZON, r0 = H.r(10, 3000) * LJ;
    const Iv = rs(P / (4 * Math.PI * r0 * r0), 2), Ie = Math.floor(Math.log10(Iv)), I = { t: k(Iv / 10 ** Ie, 1) }, r = Math.sqrt(P / (4 * Math.PI * Iv));
    return { tekst: `In het HR-diagram lees je voor een hoofdreeksster af: log(<i>P</i>/<i>P</i><sub>zon</sub>) = ${k(lp, 1)}. Op aarde meet je van deze ster een intensiteit van ${I.t}·10${String(Ie).split('').map(c => SUP[c]).join('')} W m⁻².${geg([PZT, lj ? LJT : '1 pc = 3,086·10¹⁶ m'])}<br>Bereken de afstand tot de ster${lj ? ' in lichtjaar' : ' in parsec'}.`, antw: r, dim: 'L', sig, eenheid: lj ? 'lichtjaar' : 'pc',
      uitleg: H.uitw([`log(<i>P</i>/<i>P</i><sub>zon</sub>) = ${k(lp, 1)}`, `<i>I</i> = ${I.t}·10${String(Ie).split('').map(c => SUP[c]).join('')} W m⁻²`], '<i>r</i>', [`<i>P</i>/<i>P</i><sub>zon</sub> = 10<sup>${k(lp, 1)}</sup> = ${H.f(10 ** lp, 3)} → <i>P</i> = ${H.f(P, 3)} W`, `<i>I</i> = <i>P</i>/(4π<i>r</i>²) → <i>r</i> = √(<i>P</i>/(4π<i>I</i>)) = ${H.f(r, 3)} m`, lj ? `= ${H.f(r / LJ, 3)} lichtjaar` : `= ${H.f(r / PC, 3)} pc`]) }; } });

add([3, 4], { id: 'k-wd-dichtheid', titel: 'Dichtheid van een witte dwerg uit het HR-diagram', gen(H) {
    const lt = rs(H.r(3.95, 4.45), 3), lp = rs(H.r(-3.5, -1.5), 2), m = H.n(0.50, 1.2, 2), sig = 2;
    const T = 10 ** lt, P = 10 ** lp * PZON, R = Math.sqrt(P / (SB * 4 * Math.PI * T ** 4)), M = m.v * MZON, rho = M / (4 / 3 * Math.PI * R ** 3);
    return { tekst: `In het HR-diagram lees je voor een witte dwerg af: log(<i>T</i><sub>eff</sub>) = ${k(lt, 2)} en log(<i>P</i>/<i>P</i><sub>zon</sub>) = ${k(lp, 1)}. De massa van de witte dwerg is ${m.t} <i>M</i><sub>zon</sub>.${geg([SBT, PZT, MZT])}<br>Bereken de gemiddelde dichtheid van de witte dwerg.`, antw: rho, dim: 'rho', sig, eenheid: 'kg m⁻³',
      uitleg: H.uitw([`<i>T</i> = 10<sup>${k(lt, 2)}</sup> = ${sci(T, 3)} K`, `<i>P</i> = 10<sup>${k(lp, 1)}</sup> × 3,83·10²⁶ = ${H.f(P, 3)} W, <i>M</i> = ${H.f(M, 3)} kg`], 'ρ', [`<i>P</i> = σ·4π<i>R</i>²·<i>T</i>⁴ → <i>R</i> = √(<i>P</i>/(4πσ<i>T</i>⁴)) = ${H.f(R, 3)} m`, `<i>V</i> = ⁴⁄₃π<i>R</i>³ = ${H.f(4 / 3 * Math.PI * R ** 3, 3)} m³`, `ρ = <i>M</i>/<i>V</i> = ${H.f(rho, 3)} kg m⁻³`]) }; } });

add([1, 3, 4], { id: 'k-neutronenster-P', titel: 'Vermogen van een neutronenster', gen(H) {
    const m = H.n(1.2, 2.0, 2), re = H.n(2.0, 8.0, 2), l = H.n(0.50, 5.0, 2), sig = 2;
    const M = m.v * MZON, rho = re.v * 1e17, R = Math.cbrt(M / (4 / 3 * Math.PI * rho)), T = KW / (l.v * 1e-9), P = SB * 4 * Math.PI * R * R * T ** 4;
    return { tekst: `Een neutronenster heeft een massa van ${m.t} <i>M</i><sub>zon</sub> en een gemiddelde dichtheid van ${re.t}·10¹⁷ kg m⁻³. De top van zijn planckkromme ligt bij ${l.t} nm (röntgenstraling).${geg([MZT, KWT, SBT])}<br>Bereken het stralingsvermogen van de neutronenster.`, antw: P, dim: 'P', sig, eenheid: 'W',
      uitleg: H.uitw([`<i>M</i> = ${m.t} × 1,989·10³⁰ = ${H.f(M, 3)} kg, ρ = ${re.t}·10¹⁷ kg m⁻³`, `λ<sub>max</sub> = ${l.t} nm`], '<i>P</i>', [`<i>V</i> = <i>M</i>/ρ = ${H.f(M / rho, 3)} m³ → <i>R</i> = ∛(3<i>V</i>/(4π)) = ${H.f(R, 3)} m`, `Wien: <i>T</i> = 2,90·10⁻³ / ${sci(l.v * 1e-9, 2)} = ${sci(T, 3)} K`, `<i>P</i> = σ·4π<i>R</i>²·<i>T</i>⁴ = ${H.f(P, 3)} W`]) }; } });

add([2, 3, 4], { id: 'k-supernova-log', titel: 'Supernova: plaats in het HR-diagram', gen(H) {
    const v0 = H.r(0.6, 4.0) * 1e7, lw = rs(HA * (1 + v0 / C), 5), h0 = H.int(67, 74);
    const v = C * (lw - HA) / HA, d = (v / 1e3) / h0 * MPC, Iv = rs(10 ** H.r(8.5, 10) * PZON / (4 * Math.PI * d * d), 2), P = Iv * 4 * Math.PI * d * d, lp = Math.log10(P / PZON);
    const Ie = Math.floor(Math.log10(Iv)), I = { t: k(Iv / 10 ** Ie, 1) };
    return { tekst: `In een ver sterrenstelsel ontploft een supernova. Op aarde meet je een intensiteit van ${I.t}·10${String(Ie).split('').map(c => SUP[c]).join('')} W m⁻². In het spectrum van het sterrenstelsel ligt de Hα-lijn bij ${k(lw, 1)} nm (in het laboratorium 656,28 nm). De hubbleconstante is ${h0} km s⁻¹ Mpc⁻¹.${geg([CT, MPCT, PZT])}<br>Bereken log(<i>P</i>/<i>P</i><sub>zon</sub>) van de supernova, de waarde voor de verticale as van het HR-diagram.`, antw: lp, dim: '-', sig: 3, marge: 0.004,
      uitleg: H.uitw([`λ = ${k(lw, 1)} nm, <i>H</i><sub>0</sub> = ${h0} km s⁻¹ Mpc⁻¹`, `<i>I</i> = ${I.t}·10${String(Ie).split('').map(c => SUP[c]).join('')} W m⁻²`], 'log(<i>P</i>/<i>P</i><sub>zon</sub>)', [`<i>v</i> = 3,00·10⁸ × ${k(lw - HA, 2)} / 656,28 = ${sci(v, 3)} m s⁻¹`, `<i>d</i> = <i>v</i>/<i>H</i><sub>0</sub> = ${H.f(v / 1e3 / h0, 3)} Mpc = ${H.f(d, 3)} m`, `<i>P</i> = <i>I</i>·4π<i>d</i>² = ${H.f(P, 3)} W`, `log(${H.f(P, 3)} / 3,83·10²⁶) = log(${H.f(P / PZON, 3)}) = ${k(lp, 3)}`]) }; } });

window.COMBI.v6h14 = L;
})();
