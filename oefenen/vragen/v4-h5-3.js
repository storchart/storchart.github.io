/* Individueel oefenen – VWO 4 · H5 Radioactiviteit · §5.3 Halveringstijd
   Bron: Polaris natuurkunde vwo 4, blz. 150–155 (theorie blz. 150–151). Gebruikt window.H4H5 en window.V4H5.
   Vwo: N = N₀·(½)^(t/t½) staat in de theorie, dus ook niet-gehele aantallen halveringstijden (invullen in basis);
   tijd of halveringstijd terugrekenen met log in Rekenen – gevorderd (voorbeeld 4). In gevorderd zoekt de leerling
   de halveringstijd zelf op in BiNaS tabel 25A. K-Ar-datering (opgave 33) met de uitleg van K-vangst in de vraag. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, V = window.V4H5, BIN = V.BIN, TS = V.TS, EW = V.EW, fu = V.fu, LOG = V.LOG;
/* halveringstijden die in de vraag gegeven worden (basis): [naam, t½, eenheid, sign. cijfers] */
const TH = [['I-131', 8.0, 'dag', 2], ['Rn-222', 3.8, 'dag', 2], ['Co-60', 5.27, 'jaar', 3], ['Cs-137', 30, 'jaar', 2], ['Sr-90', 28, 'jaar', 2], ['P-32', 14.3, 'dag', 3], ['Na-24', 15.0, 'h', 3], ['Tc-99m', 6.0, 'h', 2], ['Po-210', 138, 'dag', 3], ['Ra-226', 1600, 'jaar', 2], ['C-14', 5730, 'jaar', 3], ['Mo-99', 66, 'h', 2], ['Rb-86', 18.6, 'dag', 3], ['Ir-192', 74, 'dag', 2], ['K-42', 12.4, 'h', 3]];
/* isotopen die de leerling in gevorderd opzoekt */
const ZOEK = ['I-131', 'Co-60', 'Sr-90', 'Cs-137', 'Rn-222', 'Na-24', 'P-32', 'Po-210', 'Ra-226', 'Tc-99m', 'Mo-99', 'Ir-192', 'H-3', 'Pb-210', 'Rb-86', 'Fe-59', 'Ca-45', 'Cr-51', 'I-123'];
const ew = e => EW[e];
/* niet-gehele t/t½ tussen 0,3 en 4,5, met een nette tijd */
function tijdNiet(H, th, s) {
  for (let k = 0; k < 50; k++) { const x = H.r ? H.r(0.3, 4.5) : 0.3 + Math.random() * 4.2; const t = +Number(x * th).toPrecision(2); const n = t / th; if (Math.abs(n - Math.round(n)) > 0.12 && t > 0) return t; }
  return +Number(1.5 * th).toPrecision(2);
}
const logRegels = (ratioTxt, ratio, x, wat) => [`${ratioTxt} = (½)<sup>${wat}</sup>`, `Neem links en rechts de logaritme: log ${fu(ratio, 4)} = ${wat} × log 0,5`, `${wat} = log ${fu(ratio, 4)} / log 0,5 = ${fu(x, 3)}`];

window.OEFENSETS['v4h5-3'] = {
  titel: '§5.3 Halveringstijd',
  boek: 'Polaris vwo 4, §5.3 (blz. 150–151)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Vervalkromme, halveringstijd en de formule N = N₀·(½)^(t/t½), ook met de logaritme.',
    items: V.neem('h4h5-3', 'theorie', ['t01', 't02', 't03', 't04', 't05',
      ['t06', { v: 'Welke formule geeft het aantal kernen op tijdstip <i>t</i>?', o: ['<i>N</i> = <i>N</i>₀·(½)<sup><i>t</i>/<i>t</i>½</sup>', '<i>N</i> = <i>N</i>₀ − ½·<i>t</i>/<i>t</i>½', '<i>N</i> = <i>N</i>₀·½·<i>t</i>/<i>t</i>½', '<i>N</i> = <i>N</i>₀·(½)<sup><i>t</i>½/<i>t</i></sup>'], fb: [null, 'Het is geen rechte lijn.', 'Elke halveringstijd halveert opnieuw.', 'De exponent is andersom.'], uitleg: '<i>N</i> = <i>N</i>₀·(½)<sup><i>t</i>/<i>t</i>½</sup>. Bij <i>t</i> = <i>t</i>½ is de exponent 1: de helft is over.' }],
      ['t07', { v: 'In welke eenheid vul je <i>t</i> in bij <i>N</i> = <i>N</i>₀·(½)<sup><i>t</i>/<i>t</i>½</sup>?', o: ['In dezelfde eenheid als <i>t</i>½ (bijvoorbeeld allebei in dagen)', 'Altijd in seconden, want dat is de SI-eenheid van tijd', 'Altijd in jaren', 'In uren, ook als <i>t</i><sub>½</sub> in dagen is gegeven'], fb: [null, 'Dat mag, maar dan ook <i>t</i>½ in seconden. Het gaat om de verhouding.', 'Niet nodig.', 'Niet nodig.'], uitleg: 'Alleen de verhouding <i>t</i>/<i>t</i>½ telt: neem beide in dezelfde eenheid.' }],
      ['t08', { v: 'Wat betekent <i>N</i>₀ in <i>N</i> = <i>N</i>₀·(½)<sup><i>t</i>/<i>t</i>½</sup>?' }], 't09', 't10', 't11', 't12', 't13', 't14', 't15', 't16'], { beta: true }).concat([
    { id: 't17', v: 'Hoeveel procent van een radioactieve stof is er nog over na een <b>halve</b> halveringstijd?', o: ['71%', '75%', '50%', '25%'], a: 0, fb: [null, 'Dat zou gelden als de kromme een rechte lijn was.', 'Dat is na een hele halveringstijd.', 'Dat is na twee halveringstijden.'], uitleg: '<i>N</i> = 100 × (½)<sup>0,5</sup> = 70,7%.' },
    { id: 't18', v: 'Je weet hoeveel procent er over is en wilt de tijd berekenen. <b>Hoe haal je <i>t</i> uit de exponent?</b>', o: ['Neem links en rechts de logaritme', 'Deel links en rechts door ½', 'Neem links en rechts de vierkantswortel', 'Vermenigvuldig met <i>t</i>½'], a: 0, uitleg: 'log(<i>N</i>/<i>N</i>₀) = (<i>t</i>/<i>t</i>½)·log ½ → <i>t</i> = <i>t</i>½ · log(<i>N</i>/<i>N</i>₀) / log ½.' },
    { id: 't19', v: 'Welke regel gebruik je om de exponent naar voren te halen?', o: ['log(<i>a</i><sup><i>x</i></sup>) = <i>x</i>·log <i>a</i>', 'log(<i>a</i><sup><i>x</i></sup>) = log <i>a</i> + log <i>x</i>', 'log(<i>a</i><sup><i>x</i></sup>) = <i>a</i>·log <i>x</i>', 'log(<i>a</i><sup><i>x</i></sup>) = (log <i>a</i>)<sup><i>x</i></sup>'], a: 0, uitleg: 'Bijvoorbeeld log(½)<sup><i>t</i>/30</sup> = (<i>t</i>/30)·log ½ (voorbeeld in het boek).' }
  ])},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'N = N₀·(½)^(t/t½) invullen, ook als t geen geheel aantal halveringstijden is; halveringstijd aflezen uit een vervalkromme.',
    templates: V.neem('h4h5-3', 'basis', ['b-over', 'b-tijd', 'b-th', 'b-aflezen'], { beta: true }).concat([
    { id: 'b-formule', titel: 'Hoeveel is er over? (formule invullen)', gen(H) {
        const [nm, th, e, s] = H.kies(TH), t = tijdNiet(H, th, s), m0 = H.kies([[H.int(2, 20) * 10, 'g', 'm', 1e-3], [H.int(2, 20) * 10, 'mg', 'm', 1e-6], [100, '%', 'pct', 1]]);
        const N = m0[0] * Math.pow(0.5, t / th);
        return { tekst: `Je hebt ${m0[1] === '%' ? 'een hoeveelheid' : m0[0] + ' ' + m0[1]} ${nm}. De halveringstijd van ${nm} is ${H.f(th, s)} ${ew(e)}.<br>Bereken ${m0[1] === '%' ? 'hoeveel procent' : 'hoeveel ' + nm} er na ${K.g(t)} ${ew(e)} nog over is.`, antw: m0[2] === 'pct' ? N : N * m0[3], dim: m0[2], sig: 2, eenheid: m0[1],
          valk: [[(m0[0] - N) * (m0[2] === 'pct' ? 1 : m0[3]), 'Dat is wat er vervallen is.'], [m0[0] * (1 - 0.5 * t / th) * (m0[2] === 'pct' ? 1 : m0[3]), 'Je hebt gerekend alsof de kromme een rechte lijn is. Gebruik (½)<sup><i>t</i>/<i>t</i>½</sup>.']],
          uitleg: H.uitw([`<i>N</i>₀ = ${m0[0]} ${m0[1]}`, `<i>t</i>½ = ${H.f(th, s)} ${ew(e)}, <i>t</i> = ${K.g(t)} ${ew(e)}`], '<i>N</i>', [`<i>N</i> = <i>N</i>₀·(½)<sup><i>t</i>/<i>t</i>½</sup> = ${m0[0]} × ${V.macht(K.g(t), H.f(th, s))} = ${H.f(N, 3)} ${m0[1]}`]) }; } },
    { id: 'b-procent', titel: 'Hoeveel procent is er vervallen? (formule invullen)', gen(H) {
        const [nm, th, e, s] = H.kies(TH), t = tijdNiet(H, th, s), over = 100 * Math.pow(0.5, t / th), weg = 100 - over;
        return { tekst: `De halveringstijd van ${nm} is ${H.f(th, s)} ${ew(e)}.<br>Bereken hoeveel procent van de kernen ${nm} er na ${K.g(t)} ${ew(e)} <b>vervallen</b> is.`, antw: weg, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[over, 'Dat is het percentage dat nog over is.']],
          uitleg: H.uitw([`<i>t</i>½ = ${H.f(th, s)} ${ew(e)}, <i>t</i> = ${K.g(t)} ${ew(e)}`], 'percentage vervallen', [`over: <i>N</i> = 100% × ${V.macht(K.g(t), H.f(th, s))} = ${H.f(over, 3)}%`, `vervallen: 100 − ${H.f(over, 3)} = ${H.f(weg, 3)}%`]) }; } },
    { id: 'b-begin', titel: 'Hoeveel was er eerst? (formule omschrijven)', gen(H) {
        const [nm, th, e, s] = H.kies(TH), t = tijdNiet(H, th, s), N = H.n(1.0, 9.0, 2), mg = H.kies(['mg', 'g']), f = Math.pow(0.5, t / th), N0 = N.v / f;
        return { tekst: `Een preparaat bevat nu ${N.t} ${mg} ${nm} (halveringstijd ${H.f(th, s)} ${ew(e)}).<br>Bereken hoeveel ${nm} het preparaat ${K.g(t)} ${ew(e)} geleden bevatte.`, antw: N0 * (mg === 'g' ? 1e-3 : 1e-6), dim: 'm', sig: 2, eenheid: mg,
          valk: [[N.v * f * (mg === 'g' ? 1e-3 : 1e-6), 'Terug in de tijd moet je delen door (½)<sup><i>t</i>/<i>t</i>½</sup>, niet vermenigvuldigen.']],
          uitleg: H.uitw([`<i>N</i> = ${N.t} ${mg} (nu)`, `<i>t</i> = ${K.g(t)} ${ew(e)}, <i>t</i>½ = ${H.f(th, s)} ${ew(e)}`], '<i>N</i>₀', [`<i>N</i> = <i>N</i>₀·(½)<sup><i>t</i>/<i>t</i>½</sup> → <i>N</i>₀ = <i>N</i> / (½)<sup><i>t</i>/<i>t</i>½</sup>`, `(½)<sup>${K.g(t)}/${H.f(th, s)}</sup> = ${fu(f, 4)}`, `<i>N</i>₀ = ${N.t} / ${fu(f, 4)} = ${H.f(N0, 3)} ${mg}`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Waarom daalt een vervalkromme steeds minder snel? Ouderdomsbepaling met C-14 en met kalium-argon, vervalkrommen van dochterkernen.',
    items: V.neem('h4h5-3', 'uitleg', ['u01', 'u02', 'u03', 'u04', 'u05', 'u06',
      ['u07', { uitleg: 'Po-210 stijgt eerst en daalt dan. Pb-206 stijgt steeds; Bi-210 daalt steeds. Bij het maximum ontstaat er per seconde evenveel Po-210 als er vervalt.' }], 'u08', 'u09', 'u10', 'u11', 'u12'], { beta: true }).concat([
    /* VWO-EXTRA */
    { id: 'u13', type: 'twee', v: 'Kalium-40 (<i>t</i>½ = 1,28·10⁹ jaar) vervalt voor 11% door K-vangst tot het gas argon-40. (Bij K-vangst vangt de kern een elektron uit de binnenste schil; een proton wordt dan een neutron.) Uit de verhouding Ar-40 : K-40 in gesteente bepaal je de ouderdom.<br><b>Kun je met deze methode een houten kom van 3000 jaar oud dateren?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['In 3000 jaar vervalt zo weinig K-40 dat de hoeveelheid argon niet te meten is', 'Hout bevat geen kalium, dus er is in de kom ook nooit K-40 aanwezig geweest', 'Argon is een gas en ontsnapt altijd', 'De halveringstijd van K-40 is zo klein dat er na 3000 jaar niets over is'], a2: 0,
      fb1: [null, 'Vergelijk 3000 jaar met 1,28·10⁹ jaar.'], fb2: [null, 'Hout bevat wel kalium, maar daar gaat het niet om.', 'In gesteente blijft het argon opgesloten.', 'Juist veel te groot.'], uitleg: '3000 jaar is maar 2·10⁻⁶ halveringstijd: er is vrijwel niets vervallen. Voor zulke ouderdommen gebruik je C-14.' },
    { id: 'u14', type: 'twee', v: 'Van een radioactieve stof is na 30 dagen nog 20% over. Na 60 dagen meet je opnieuw.<br><b>Hoeveel procent is er dan over?</b>', o1: ['4%', '0%', '10%', '40%'], a1: 0,
      o2: ['In elke 30 dagen blijft 20% over van wat er was: 20% van 20% = 4%', 'In 30 dagen verdwijnt 80%, dus na 60 dagen is alles weg', 'Het percentage dat over is halveert', 'Na twee keer zo lang is het twee keer zoveel'], a2: 0,
      fb1: [null, 'Er blijft altijd wat over.', 'Dan halveer je, maar het is geen halveringstijd.', 'Het neemt af.'], fb2: [null, 'Het verval is geen rechte lijn.', 'Alleen per halveringstijd halveert het.', 'Nee.'], uitleg: '(0,20)² = 0,04: bij elke gelijke tijdstap blijft dezelfde fractie over.' },
    { id: 'u15', v: 'Bij een stof is na 1,0 dag nog 70,7% over. <b>Hoe groot is de halveringstijd?</b>', o: ['2,0 dagen', '1,4 dagen', '0,71 dagen', '1,0 dag'], a: 0, fb: [null, 'Reken (½)<sup>1/1,4</sup> na.', 'Dan zou er na 1,0 dag minder dan 50% over zijn.', 'Dan zou er 50% over zijn.'], uitleg: '(½)<sup>0,5</sup> = 0,707: 1,0 dag is een halve halveringstijd, dus <i>t</i>½ = 2,0 dagen.' }
    /* /VWO-EXTRA */
  ])},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Tijd en halveringstijd berekenen met de logaritme, ouderdom met C-14 en kalium-argon; halveringstijden zelf opzoeken in BiNaS 25A.',
    templates: V.neem('h4h5-3', 'gevorderd', ['g-kromme', 'g-kernen'], { beta: true }).concat([
    { id: 'g-log', titel: 'Na hoeveel tijd? (met de logaritme)', steun: ['b-formule', 'b-tijd'], gen(H) {
        const nm = H.kies(ZOEK), [, th, e, tht] = BIN[nm], p = H.kies([H.n(2.0, 9.5, 2).v, H.n(11, 95, 2).v]);
        const x = LOG(p / 100) / LOG(0.5); if (Math.abs(x - Math.round(x)) < 0.1) return this.gen(H);
        const t = x * th;
        return { tekst: `Bereken na hoeveel tijd het aantal kernen ${nm} is afgenomen tot ${K.g(p)}% van het oorspronkelijke aantal. Zoek de halveringstijd op in BiNaS tabel 25A.`, antw: t * TS[e], dim: 't', sig: 2, eenheid: e,
          valk: [[(1 - p / 100) * 2 * th * TS[e], 'Je hebt gerekend alsof de kromme een rechte lijn is.'], [th / x * TS[e], 'Vermenigvuldig met de halveringstijd, niet delen.']],
          uitleg: H.uitw([`<i>N</i>₀ = 100%, <i>N</i> = ${K.g(p)}%`, `<i>t</i>½ = ${tht} (BiNaS 25A)`], '<i>t</i>', logRegels(`${K.g(p)}/100`, p / 100, x, '<i>t</i>/<i>t</i>½').concat([`<i>t</i> = ${fu(x, 3)} × ${tht.replace(/ \w+$/, '')} = ${H.f(t, 3)} ${ew(e)}`])) }; } },
    { id: 'g-c14', titel: 'Ouderdom met de C-14-methode (met de logaritme)', steun: ['b-formule'], gen(H) {
        const p = H.n(12, 95, 2), x = LOG(p.v / 100) / LOG(0.5), t = x * 5730, wat = H.kies([0, 1, 2]);
        const tekst = [`In hout van een oude vaas is het C-14-gehalte ${p.t}% van dat in levend hout.`, `Koraal bevat nog ${p.t}% van de oorspronkelijke hoeveelheid C-14.`, `In een stuk bot uit een grot is nog ${p.t}% van het C-14 over dat er in het levende dier zat.`][wat];
        return { tekst: tekst + '<br>Bereken de ouderdom. Zoek de halveringstijd van C-14 op in BiNaS tabel 25A.', antw: t * TS.jaar, dim: 't', sig: 2, eenheid: 'jaar',
          valk: [[(1 - p.v / 100) * 2 * 5730 * TS.jaar, 'Je hebt gerekend alsof de kromme een rechte lijn is.']],
          uitleg: H.uitw([`<i>N</i> = ${p.t}% van <i>N</i>₀`, '<i>t</i>½ = 5730 y (BiNaS 25A)'], '<i>t</i>', logRegels(`${p.t}/100`, p.v / 100, x, '<i>t</i>/<i>t</i>½').concat([`<i>t</i> = ${fu(x, 3)} × 5730 = ${H.f(t, 3)} jaar`])) }; } },
    { id: 'g-thlog', titel: 'Halveringstijd uit twee metingen (met de logaritme)', steun: ['b-th'], gen(H) {
        const e = H.kies(['h', 'dag', 'min']), N0 = H.int(20, 40), N = H.int(4, N0 - 6), tt = H.kies([H.int(5, 40), H.int(5, 40) * 2]);
        const x = LOG(N / N0) / LOG(0.5); if (Math.abs(x - Math.round(x)) < 0.1) return this.gen(H);
        const th = tt / x;
        return { tekst: `Op <i>t</i> = 0 bevat een preparaat ${N0}·10⁵ radioactieve kernen. Na ${tt} ${ew(e)} zijn er nog ${N}·10⁵ over.<br>Bereken de halveringstijd.`, antw: th * TS[e], dim: 't', sig: 2, eenheid: e,
          valk: [[tt * x * TS[e], 'Je hebt vermenigvuldigd in plaats van gedeeld.'], [tt / 2 * TS[e], 'Er is niet precies de helft over.']],
          uitleg: H.uitw([`<i>N</i>₀ = ${N0}·10⁵, <i>N</i> = ${N}·10⁵`, `<i>t</i> = ${tt} ${ew(e)}`], '<i>t</i>½', logRegels(`${N}/${N0}`, N / N0, x, `${tt}/<i>t</i>½`).concat([`<i>t</i>½ = ${tt} / ${fu(x, 3)} = ${H.f(th, 3)} ${ew(e)}`])) }; } },
    { id: 'g-begin', titel: 'Hoeveel had je eerder? (halveringstijd opzoeken)', steun: ['b-begin'], gen(H) {
        const nm = H.kies(ZOEK.filter(n => BIN[n][2] !== 'jaar')), [, th, e, tht] = BIN[nm], t = tijdNiet(H, th, 2), N = H.n(10, 90, 2), f = Math.pow(0.5, t / th);
        return { tekst: `Een vat bevat nu ${N.t} g ${nm}.<br>Bereken hoeveel gram ${nm} het vat ${K.g(t)} ${ew(e)} eerder bevatte. Zoek de halveringstijd op in BiNaS tabel 25A.`, antw: N.v / f * 1e-3, dim: 'm', sig: 2, eenheid: 'g',
          valk: [[N.v * f * 1e-3, 'Terug in de tijd wordt de hoeveelheid groter: deel door (½)<sup><i>t</i>/<i>t</i>½</sup>.']],
          uitleg: H.uitw([`<i>N</i> = ${N.t} g`, `<i>t</i> = ${K.g(t)} ${ew(e)}, <i>t</i>½ = ${tht} (BiNaS 25A)`], '<i>N</i>₀', [`${N.t} = <i>N</i>₀ × ${V.macht(K.g(t), tht.replace(/ \w+$/, ''))} = <i>N</i>₀ × ${fu(f, 4)}`, `<i>N</i>₀ = ${N.t} / ${fu(f, 4)} = ${H.f(N.v / f, 3)} g`]) }; } },
    /* VWO-EXTRA */
    { id: 'g-kar', titel: 'Ouderdom van gesteente met kalium-argon', steun: ['b-procent'], gen(H) {
        const tg = H.n(0.50, 4.0, 2), x = tg.v * 1e9 / 1.28e9, f = Math.pow(0.5, x), r = 0.11 * (1 - f) / f;
        return { tekst: `Kalium-40 vervalt voor 89% door β⁻-verval tot Ca-40 en voor 11% door <b>K-vangst</b> tot Ar-40: de kern vangt een elektron uit de binnenste schil, waardoor een proton een neutron wordt. Het argon blijft in het gesteente opgesloten. Bij het ontstaan bevatte het gesteente geen argon.<br>Een gesteente is ${tg.t}·10⁹ jaar oud. Bereken de verhouding (aantal Ar-40-kernen) : (aantal K-40-kernen) nu. Zoek de halveringstijd van K-40 op in BiNaS tabel 25A.`, antw: r, dim: '-', sig: 2,
          valk: [[(1 - f) / f, 'Maar 11% van het vervallen kalium wordt argon.'], [0.11 * (1 - f), 'Deel door het aantal K-40-kernen dat nog over is, niet door het begin.'], [0.11 * f / (1 - f), 'Je hebt de verhouding omgedraaid.']],
          uitleg: H.uitw([`<i>t</i> = ${tg.t}·10⁹ jaar, <i>t</i>½ = 1,28·10⁹ y (BiNaS 25A)`, '11% van het vervallen K-40 wordt Ar-40'], 'Ar-40 : K-40', [`Fractie K-40 over: (½)<sup>${tg.t}/1,28</sup> = ${fu(f, 4)}`, `Fractie vervallen: 1 − ${fu(f, 4)} = ${fu(1 - f, 4)}`, `Fractie Ar-40: 0,11 × ${fu(1 - f, 4)} = ${fu(0.11 * (1 - f), 4)}`, `Ar-40 : K-40 = ${fu(0.11 * (1 - f), 4)} / ${fu(f, 4)} = ${H.f(r, 3)}`]) }; } },
    { id: 'g-uraan', titel: 'Percentage U-235 in het verleden', steun: ['b-begin'], gen(H) {
        const tg = H.kies([0.50, 1.0, 1.5, 2.0, 2.5, 3.0]), t = tg * 1e9, a = 0.72 * Math.pow(2, t / 7.04e8), b = 99.274 * Math.pow(2, t / 4.46e9), p = a / (a + b) * 100;
        return { tekst: `Uraan in de aardkorst bestaat nu voor 0,72% uit U-235 en voor 99,274% uit U-238 (de rest kun je verwaarlozen).<br>Bereken hoeveel procent van het uraan ${H.f(tg, 2)}·10⁹ jaar geleden U-235 was. Zoek de halveringstijden op in BiNaS tabel 25A.`, antw: p, dim: 'pct', sig: 2, eenheid: '%',
          valk: [[0.72 * Math.pow(2, t / 7.04e8), 'Ook de hoeveelheid U-238 was vroeger groter.'], [0.72, 'U-235 vervalt sneller dan U-238: vroeger was er naar verhouding meer.']],
          uitleg: H.uitw(['nu: 0,72% U-235 en 99,274% U-238', `<i>t</i> = ${H.f(tg, 2)}·10⁹ jaar; <i>t</i>½ = 7,04·10⁸ y (U-235) en 4,46·10⁹ y (U-238) (BiNaS 25A)`], 'percentage U-235 toen', [`U-235 toen: 0,72 / (½)<sup>${H.f(tg, 2)}·10⁹/7,04·10⁸</sup> = ${fu(a, 3)}`, `U-238 toen: 99,274 / (½)<sup>${H.f(tg, 2)}·10⁹/4,46·10⁹</sup> = ${fu(b, 2)}`, `percentage U-235 = ${fu(a, 3)} / (${fu(a, 3)} + ${fu(b, 2)}) × 100% = ${H.f(p, 3)}%`]) }; } }
    /* /VWO-EXTRA */
  ])}
  ]
};
})();
