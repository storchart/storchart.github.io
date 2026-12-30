/* Individueel oefenen – HAVO 4 · H5 Radioactiviteit · §5.3 Halveringstijd
   Bron: Polaris natuurkunde havo 4, blz. 156–161. Gebruikt window.H4H5 uit h4-h5-1.js.
   Altijd een geheel aantal halveringstijden (n afgerond op een geheel getal), zoals in het boek. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, nuc = K.nuc;
/* isotopen met een 'nette' halveringstijd voor rekenvragen: [naam, t½, eenheid (EH), sign. cijfers van t½] */
const TH = [['I-131', 8.0, 'dag', 2], ['Rn-222', 3.8, 'dag', 2], ['Co-60', 5.3, 'jaar', 2], ['Cs-137', 30, 'jaar', 2], ['Sr-90', 29, 'jaar', 2], ['P-32', 14, 'dag', 2], ['Na-24', 15, 'h', 2], ['Tc-99m', 6.0, 'h', 2], ['Po-210', 138, 'dag', 3], ['Ra-226', 1600, 'jaar', 2], ['C-14', 5730, 'jaar', 3], ['Mo-99', 66, 'h', 2], ['Au-198', 2.7, 'dag', 2], ['Rn-220', 56, 's', 2], ['Po-218', 3.1, 'min', 2], ['Th-227', 18.7, 'dag', 3], ['Ir-192', 74, 'dag', 2], ['K-43', 22, 'h', 2]];
const EW = { jaar: 'jaar', dag: 'dagen', h: 'uur', min: 'minuten', s: 'seconden' };
const halveer = (x0, n) => { const s = []; let x = x0; for (let k = 0; k < n; k++) { const y = x / 2; s.push(y); x = y; } return s; };
/* een aflees-kromme: t½ = k·stap, x-as 25 stappen */
function aflees(H, eenh, ylab) {
  const s = H.kies([1, 2, 4, 5, 10, 20]), k = H.int(2, 6), th = k * s;
  const fig = K.kromme(H, { y0: 100, xh: th, x: { max: 25 * s, stap: s, lab: 'tijd (' + eenh + ')', elke: 5 }, y: { max: 100, stap: 5, lab: ylab || 'aantal kernen (%)', elke: 2 } });
  return { th, fig, s };
}

window.OEFENSETS['h4h5-3'] = {
  titel: '§5.3 Halveringstijd',
  boek: 'Polaris havo 4, §5.3 (blz. 156–157)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Vervalkromme, halveringstijd en de formule N = N₀·(½)ⁿ.',
    items: [
    { id: 't01', v: 'Wat is een vervalkromme?', o: ['De grafiek van het aantal radioactieve kernen tegen de tijd', 'De grafiek van de activiteit tegen het aantal kernen', 'De baan van een α-deeltje', 'Een grafiek van de halveringstijd tegen de tijd'], a: 0, uitleg: 'Vervalkromme: aantal kernen (of percentage) uitgezet tegen de tijd (figuur 5.10).' },
    { id: 't02', v: 'Wat is de halveringstijd?', o: ['De tijd waarin de helft van de radioactieve kernen vervalt', 'De helft van de tijd waarin alle kernen vervallen', 'De tijd tot alle kernen vervallen zijn', 'De tijd waarin de straling half zo sterk door een stof gaat'], a: 0, fb: [null, 'Alle kernen vervallen duurt in principe oneindig lang.', 'Er blijft altijd wat over.', 'Dat lijkt op de halveringsdikte.'], uitleg: 'Na elke halveringstijd is de helft van de (overgebleven) stof vervallen.' },
    { id: 't03', v: 'Hangt de halveringstijd af van de hoeveelheid stof?', o: ['Nee, het is een stofeigenschap van de isotoop', 'Ja, hoe meer stof, hoe langer het verval duurt', 'Ja, hoe meer stof, hoe korter de halveringstijd', 'Ja, en ook van de temperatuur'], a: 0, uitleg: 'De halveringstijd is een stofeigenschap: elke isotoop heeft zijn eigen halveringstijd.' },
    { id: 't04', v: 'Welk deel van de oorspronkelijke stof is er nog over na 2 halveringstijden?', o: ['25%', '50%', '0%', '12,5%'], a: 0, fb: [null, 'Dat is na één halveringstijd.', 'Er blijft altijd wat over.', 'Dat is na drie.'], uitleg: '½ × ½ = ¼ = 25%.' },
    { id: 't05', v: 'Welk deel is er nog over na 3 halveringstijden?', o: ['12,5%', '25%', '33%', '6,25%'], a: 0, uitleg: '(½)³ = ⅛ = 12,5%.' },
    { id: 't06', v: 'Welke formule geeft het aantal kernen na <i>n</i> halveringstijden?', o: ['<i>N</i> = <i>N</i>₀·(½)ⁿ', '<i>N</i> = <i>N</i>₀ − ½<i>n</i>', '<i>N</i> = <i>N</i>₀·½·<i>n</i>', '<i>N</i> = <i>N</i>₀/(2<i>n</i>)'], a: 0, fb: [null, 'Het is geen rechte lijn.', 'Elke halveringstijd halveert opnieuw.', 'Bij <i>n</i> = 3 zou dat ⅙ geven in plaats van ⅛.'], uitleg: '<i>N</i> = <i>N</i>₀·(½)ⁿ.' },
    { id: 't07', v: 'Hoe bereken je het aantal halveringstijden <i>n</i>?', o: ['<i>n</i> = <i>t</i> / <i>t</i>½', '<i>n</i> = <i>t</i>½ / <i>t</i>', '<i>n</i> = <i>t</i> × <i>t</i>½', '<i>n</i> = <i>t</i> − <i>t</i>½'], a: 0, uitleg: '<i>n</i> = <i>t</i>/<i>t</i>½ (afgerond op een geheel getal), dus <i>t</i> = <i>n</i>·<i>t</i>½.' },
    { id: 't08', v: 'Wat betekent <i>N</i>₀ in <i>N</i> = <i>N</i>₀·(½)ⁿ?', o: ['Het aantal kernen op <i>t</i> = 0 s (of 100%)', 'Het aantal kernen dat vervallen is', 'Het aantal kernen na één halveringstijd', 'Het aantal neutronen'], a: 0, uitleg: '<i>N</i>₀: aantal kernen op het begintijdstip.' },
    { id: 't09', v: 'Wat mag je in plaats van aantallen kernen ook invullen voor <i>N</i> en <i>N</i>₀?', o: ['De massa van de radioactieve stof (of een percentage)', 'De halveringstijd van de stof (in seconden of jaren)', 'Het massagetal', 'De activiteit van een andere stof met dezelfde massa'], a: 0, uitleg: 'Tip uit het boek: ook de massa van de radioactieve stof mag (en percentages).' },
    { id: 't10', v: 'Een radioactieve stof vervalt snel. Is de halveringstijd dan groot of klein?', o: ['Klein', 'Groot', 'Dat hangt van de hoeveelheid af'], a: 0, uitleg: 'Snel verval → binnen korte tijd is de helft weg → kleine halveringstijd.' },
    { id: 't11', v: 'Waarom neemt een vervalkromme in het begin sneller af dan later?', o: ['In het begin zijn er meer kernen die kunnen vervallen', 'In het begin is de halveringstijd kleiner dan aan het eind', 'Later koelt de stof af, en daardoor wordt hij stabieler', 'De kernen worden later zwaarder'], a: 0, fb: [null, 'De halveringstijd is constant.', 'Temperatuur doet niets.', 'Nee.'], uitleg: 'Per halveringstijd verdwijnt de helft van wat er is: in het begin is dat een groot aantal, later een klein aantal.' },
    { id: 't12', v: 'Hoeveel procent van een radioactieve stof is er <b>verdwenen</b> na 2 halveringstijden?', o: ['75%', '25%', '50%', '100%'], a: 0, fb: [null, 'Dat is wat er over is.', 'Dat is na één halveringstijd.', 'Er blijft altijd wat over.'], uitleg: 'Over: 25%, dus verdwenen: 75%.' },
    { id: 't13', v: 'Waar zoek je de halveringstijd van een isotoop op?', o: ['In de isotopentabel van je tabellenboek', 'In het periodiek systeem', 'Die bereken je uit het massagetal', 'Op de verpakking'], a: 0, uitleg: 'De halveringstijden staan in de isotopentabel.' },
    { id: 't14', v: 'Hoe lees je de halveringstijd af in een vervalkromme?', o: ['Zoek de tijd waarop het aantal kernen de helft is van de beginwaarde', 'Zoek de tijd waarop de kromme de tijdas raakt en deel die door twee', 'Deel de laatste tijd op de as door 2', 'Lees de tijd af waarop nog 25% van de beginwaarde over is'], a: 0, uitleg: 'Begin 100% → lees de tijd af bij 50%. Ook: van 50% naar 25% duurt weer één halveringstijd.' },
    { id: 't15', v: 'De halveringstijd van jood-131 is 8 dagen. Wat is er na 16 dagen over van 100 g?', o: ['25 g', '50 g', '0 g', '12,5 g'], a: 0, uitleg: '16 dagen = 2 halveringstijden → 100 × ¼ = 25 g.' },
    { id: 't16', v: 'Zijn de halveringstijden van alle isotopen ongeveer even groot?', o: ['Nee, ze lopen enorm uiteen (van fracties van een seconde tot miljarden jaren)', 'Ja, ongeveer 8 dagen', 'Ja, isotopen van hetzelfde element hebben ongeveer dezelfde halveringstijd', 'Ja, alle α-stralers hebben een korte en alle β-stralers een lange halveringstijd'], a: 0, uitleg: 'Bij thorium alleen al: 22 minuten (Th-233) tot 1,4·10¹⁰ jaar (Th-232) (figuur 5.11).' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'N = N₀·(½)ⁿ met een geheel aantal halveringstijden; de halveringstijd aflezen uit een vervalkromme.',
    templates: [
    { id: 'b-over', titel: 'Hoeveel is er over?', gen(H) {
        const [nm, th, e, s] = H.kies(TH), n = H.int(1, 5), t = n * th, m0 = H.kies([[H.int(2, 20) * 10, 'g', 'm', 1e-3], [H.int(2, 20) * 10, 'mg', 'm', 1e-6], [100, '%', 'pct', 1]]);
        const N = m0[0] / 2 ** n, sig = 3;
        const tekst = `Je hebt ${m0[1] === '%' ? 'een hoeveelheid' : m0[0] + ' ' + m0[1]} ${nm}. De halveringstijd van ${nm} is ${H.f(th, s)} ${EW[e]}.<br>Bereken ${m0[1] === '%' ? 'hoeveel procent' : 'hoeveel ' + nm} er na ${K.g(t)} ${EW[e]} nog over is.`;
        return { tekst, antw: m0[2] === 'pct' ? N : N * m0[3], dim: m0[2], sig, eenheid: m0[1],
          valk: m0[2] === 'pct' ? [[100 - N, 'Dat is het percentage dat vervallen is, niet wat er over is.'], [100 / (2 * n), 'Je hebt gedeeld door 2<i>n</i> in plaats van <i>n</i> keer te halveren.']] : [[(m0[0] - N) * m0[3], 'Dat is de hoeveelheid die vervallen is.'], [m0[0] / (2 * n) * m0[3], 'Je hebt gedeeld door 2<i>n</i> in plaats van <i>n</i> keer te halveren.']],
          uitleg: H.uitw([`<i>N</i>₀ = ${m0[0]} ${m0[1]}`, `<i>t</i>½ = ${H.f(th, s)} ${EW[e]}, <i>t</i> = ${K.g(t)} ${EW[e]}`], '<i>N</i>', [`<i>n</i> = <i>t</i>/<i>t</i>½ = ${K.g(t)} / ${H.f(th, s)} = ${n}`, `<i>N</i> = <i>N</i>₀·(½)ⁿ = ${m0[0]} × (½)${K.sup(n)} = ${H.f(N, sig + 1)} ${m0[1]}`]) }; } },
    { id: 'b-tijd', titel: 'Na hoeveel tijd?', gen(H) {
        const [nm, th, e, s] = H.kies(TH), n = H.int(1, 5), mode = H.kies(['pct', 'massa']);
        const m0 = H.int(4, 20) * 10, N = mode === 'pct' ? 100 / 2 ** n : m0 / 2 ** n, t = n * th;
        const tekst = mode === 'pct' ? `De halveringstijd van ${nm} is ${H.f(th, s)} ${EW[e]}.<br>Bereken na hoeveel tijd het aantal kernen ${nm} is afgenomen tot ${K.g(N)}%.` : `Een flesje bevat ${m0} g ${nm}. De halveringstijd is ${H.f(th, s)} ${EW[e]}.<br>Bereken na hoeveel tijd er nog ${K.g(N)} g ${nm} over is.`;
        return { tekst, antw: t * K.TS[e], dim: 't', sig: s, eenheid: e,
          valk: [[(n + 1) * th * K.TS[e], 'Tel nog eens hoe vaak je moet halveren.'], [(n - 1) * th * K.TS[e], 'Tel nog eens hoe vaak je moet halveren.'], [th / n * K.TS[e], 'Vermenigvuldig de halveringstijd met <i>n</i>.']],
          uitleg: H.uitw([mode === 'pct' ? `<i>N</i>₀ = 100%, <i>N</i> = ${K.g(N)}%` : `<i>N</i>₀ = ${m0} g, <i>N</i> = ${K.g(N)} g`, `<i>t</i>½ = ${H.f(th, s)} ${EW[e]}`], '<i>t</i>', [`${K.g(N)} / ${mode === 'pct' ? 100 : m0} = ${H.f(N / (mode === 'pct' ? 100 : m0), 4)} = (½)ⁿ → <i>n</i> = ${n}`, `<i>t</i> = <i>n</i>·<i>t</i>½ = ${n} × ${H.f(th, s)} = ${K.g(t)} ${EW[e]}`]) }; } },
    { id: 'b-th', titel: 'Halveringstijd berekenen', gen(H) {
        const e = H.kies(['dag', 'h', 'min', 'jaar']), th = H.kies([2.0, 3.0, 4.0, 5.0, 6.0, 8.0, 12, 15, 20, 25]), n = H.int(2, 5), t = n * th, m0 = H.int(4, 20) * 10, N = m0 / 2 ** n;
        return { tekst: `Van een radioactieve isotoop is ${m0} mg aanwezig. Na ${K.g(t)} ${EW[e]} is er nog ${K.g(N)} mg over.<br>Bereken de halveringstijd van deze isotoop.`, antw: th * K.TS[e], dim: 't', sig: 2, eenheid: e,
          valk: [[t * K.TS[e] / (n + 1), 'Tel nog eens hoe vaak de hoeveelheid gehalveerd is.'], [t * K.TS[e] / (n - 1), 'Tel nog eens hoe vaak de hoeveelheid gehalveerd is.']],
          uitleg: H.uitw([`<i>N</i>₀ = ${m0} mg, <i>N</i> = ${K.g(N)} mg`, `<i>t</i> = ${K.g(t)} ${EW[e]}`], '<i>t</i>½', [`${halveer(m0, n).map(x => K.g(x)).join(' → ')}: <i>n</i> = ${n}`, `<i>t</i>½ = <i>t</i>/<i>n</i> = ${K.g(t)} / ${n} = ${H.f(th, 2)} ${EW[e]}`]) }; } },
    { id: 'b-weg', titel: 'Hoeveel procent is vervallen?', gen(H) {
        const [nm, th, e, s] = H.kies(TH), n = H.int(1, 5), t = n * th, over = 100 / 2 ** n, weg = 100 - over;
        return { tekst: `De halveringstijd van ${nm} is ${H.f(th, s)} ${EW[e]}.<br>Bereken hoeveel procent van de kernen ${nm} er na ${K.g(t)} ${EW[e]} <b>vervallen</b> is.`, antw: weg, dim: 'pct', sig: 3, eenheid: '%',
          valk: [[over, 'Dat is het percentage dat nog over is. Gevraagd is wat er vervallen is.']],
          uitleg: H.uitw([`<i>t</i>½ = ${H.f(th, s)} ${EW[e]}, <i>t</i> = ${K.g(t)} ${EW[e]}`], 'percentage vervallen', [`<i>n</i> = ${K.g(t)} / ${H.f(th, s)} = ${n}`, `over: <i>N</i> = 100 × (½)${K.sup(n)} = ${K.g(over)}%`, `vervallen: 100 − ${K.g(over)} = ${K.g(weg)}%`]) }; } },
    { id: 'b-aflezen', titel: 'Halveringstijd aflezen uit een vervalkromme', gen(H) {
        const e = H.kies(['dag', 'h', 'min', 's', 'jaar']), A = aflees(H, e === 'h' ? 'uur' : e);
        return { tekst: 'Het diagram toont de vervalkromme van een radioactieve isotoop.<br>Bepaal de halveringstijd.', fig: A.fig, antw: A.th * K.TS[e], dim: 't', sig: 2, eenheid: e, marge: 0.05,
          uitleg: H.uitw(['vervalkromme, begin 100%'], '<i>t</i>½', [`Lees de tijd af waarbij nog 50% over is: <i>t</i> = ${A.th} ${EW[e]}`, `Controle: bij 25% hoort ${2 * A.th} ${EW[e]} (twee halveringstijden).`, '<span class="let">Aflezen: je antwoord mag 5% afwijken.</span>']) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Waarom daalt een vervalkromme steeds minder snel? Ouderdomsbepaling met C-14, vervalkrommen van dochterkernen.',
    items: [
    { id: 'u01', type: 'twee', v: 'In een pot zit 100 g jood-131 (halveringstijd 8 dagen).<br><b>Is er na 4 dagen meer of minder dan 75 g over?</b>', o1: ['Minder dan 75 g', 'Meer dan 75 g', 'Precies 75 g'], a1: 0,
      o2: ['In het begin vervalt de stof het snelst: in de eerste 4 dagen vervalt meer dan de helft van de 50 g', 'Na een halve halveringstijd is de helft van de helft vervallen, dus er is precies 25 g verdwenen', 'Het verval komt langzaam op gang en gaat later sneller: in de eerste 4 dagen vervalt minder dan 25 g', 'Na 4 dagen is precies een kwart vervallen'], a2: 0,
      fb1: [null, 'Wanneer vervalt er het meest: in het begin of later?', 'Dat zou gelden als de kromme een rechte lijn was.'], fb2: [null, 'Dat is de gedachte van een rechte lijn.', 'Andersom.', 'Dat geldt voor een rechte lijn.'], uitleg: 'De kromme is in het begin het steilst: na 4 dagen is al meer dan 25 g vervallen (er is 71 g over).' },
    { id: 'u02', type: 'twee', v: 'Van een radioactieve stof is na 10 min nog 75% over.<br><b>Hoe groot is de halveringstijd?</b>', o1: ['Meer dan 20 min', 'Precies 20 min', 'Minder dan 20 min', '5 min'], a1: 0,
      o2: ['Van 100% naar 75% gaat sneller dan van 75% naar 50%; dat tweede stuk duurt langer dan 10 min', 'Elke 10 min verdwijnt er 25% van de beginhoeveelheid, dus na 2 × 10 = 20 min is precies 50% weg', 'Na 10 min is een kwart weg, en dat is de helft van 50%, dus de halveringstijd is de helft van 10 min', 'De kromme wordt in het begin steeds steiler'], a2: 0,
      fb1: [null, 'Dan zou de kromme een rechte lijn zijn.', 'Het verval wordt juist trager.', 'Na 5 min zou er nog maar 50% over zijn.'], fb2: [null, 'Het verval gaat steeds langzamer.', 'Nee.', 'Andersom.'], uitleg: 'Het eerste kwart vervalt het snelst. Van 75% naar 50% duurt langer dan 10 min: <i>t</i>½ > 20 min.' },
    { id: 'u03', type: 'twee', v: 'In de atmosfeer blijft het percentage C-14 ongeveer constant, terwijl C-14 toch vervalt.<br><b>Hoe kan dat?</b>', o1: ['Er wordt steeds nieuw C-14 gemaakt', 'C-14 vervalt niet in de lucht', 'Het verval is te langzaam om te merken'], a1: 0,
      o2: ['Neutronen uit de kosmische straling maken uit N-14 voortdurend nieuw C-14', 'C-14 is in de lucht stabiel en gaat pas vervallen als een plant het opneemt', 'De halveringstijd van 5730 jaar is oneindig lang', 'Planten maken bij de fotosynthese nieuw C-14 uit C-12 en geven dat af'], a2: 0,
      fb1: [null, 'Radioactief verval gebeurt overal.', 'Over lange tijd merk je het wel.'], fb2: [null, 'Nee.', 'Nee.', 'Planten nemen C-14 op, ze maken het niet.'], uitleg: 'Aanmaak (kosmische straling op stikstof) en verval houden elkaar in evenwicht.' },
    { id: 'u04', type: 'twee', v: 'In een levende boom is het percentage C-14 gelijk aan dat in de atmosfeer. In hout van een oude vaas is het lager.<br><b>Waardoor?</b>', o1: ['Na de dood komt er geen nieuw C-14 meer bij, terwijl het wel vervalt', 'Oud hout lekt C-14 naar de lucht, terwijl het C-12 in het hout blijft', 'In de tijd dat de vaas werd gemaakt, zat er nog geen C-14 in de lucht'], a1: 0,
      o2: ['Een levend organisme neemt steeds koolstof op; daarna niet meer', 'C-14 is een gas dat na de dood langzaam uit het hout verdampt', 'Hout neemt C-12 op', 'De halveringstijd van C-14 is in dood hout korter dan in levend'], a2: 0,
      fb1: [null, 'Nee.', 'Het percentage in de atmosfeer was ongeveer hetzelfde.'], fb2: [null, 'Nee.', 'Na de dood neemt het hout niets meer op.', 'De halveringstijd is overal gelijk.'], uitleg: 'Daarom kun je de ouderdom bepalen: 50% van het atmosferische percentage → 5730 jaar oud.' },
    { id: 'u05', type: 'twee', v: 'Het eerste leven op aarde ontstond ongeveer 3,7 miljard jaar geleden.<br><b>Kun je de ouderdom bepalen met de C-14-methode?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Na zoveel halveringstijden (meer dan 600 keer 5730 jaar) is er geen meetbaar C-14 meer over', 'In die tijd zat er nog geen C-14 in de lucht, dus heeft het oudste leven dat nooit opgenomen', 'C-14 bestaat pas sinds 5730 jaar', 'De halveringstijd van C-14 is te groot: in 3,7 miljard jaar is er nauwelijks iets vervallen'], a2: 0,
      fb1: [null, 'Reken uit hoeveel halveringstijden dat zijn.'], fb2: [null, 'Het bevatte wel C-14.', 'Nee.', 'Juist te klein.'], uitleg: 'De C-14-methode werkt tot enkele tienduizenden jaren; daarna is er te weinig C-14 over.' },
    { id: 'u06', type: 'twee', v: 'Uraan in de aarde: U-235 (halveringstijd 7·10⁸ jaar) en U-238 (4,5·10⁹ jaar). Nu is 0,72% U-235.<br><b>Was het percentage U-235 bij het ontstaan van de aarde hoger of lager?</b>', o1: ['Hoger', 'Lager', 'Hetzelfde'], a1: 0,
      o2: ['U-235 vervalt veel sneller dan U-238, dus er is relatief meer U-235 verdwenen', 'U-238 heeft meer neutronen en vervalt daardoor sneller dan U-235', 'Isotopen van hetzelfde element vervallen even snel, dus het percentage is gelijk', 'U-235 wordt bijgemaakt'], a2: 0,
      fb1: [null, 'Welke van de twee vervalt sneller?', 'De halveringstijden verschillen.'], fb2: [null, 'Kijk naar de halveringstijden.', 'Nee: halveringstijd is per isotoop verschillend.', 'Nee.'], uitleg: 'Kleinere halveringstijd → sneller verdwenen. Vroeger was het percentage U-235 hoger.' },
    { id: 'u07', type: 'twee', v: 'Bi-210 vervalt tot Po-210, dat weer vervalt tot het stabiele Pb-206. Je zet het aantal kernen Po-210 uit tegen de tijd (begin: geen Po-210).<br><b>Hoe ziet de grafiek van Po-210 eruit?</b>', o1: ['Eerst stijgend, daarna dalend', 'De hele tijd dalend', 'De hele tijd stijgend'], a1: 0,
      o2: ['Eerst ontstaat er snel Po-210 uit Bi-210; als het Bi-210 op is, vervalt het Po-210', 'Po-210 is ook radioactief, dus het is een vervalkromme met dezelfde vorm als die van Bi-210', 'Po-210 is stabiel', 'Po-210 kan pas gaan vervallen als al het Bi-210 op is; tot die tijd blijft het gelijk'], a2: 0,
      fb1: [null, 'Er is in het begin geen Po-210.', 'Po-210 is radioactief.'], fb2: [null, 'Het begint bij nul.', 'Po-210 vervalt tot lood.', 'Het vervalt altijd.'], uitleg: 'Zie afbeelding B bij opgave 38: Po-210 stijgt eerst en daalt dan. Pb-206 stijgt steeds; Bi-210 daalt steeds.' },
    { id: 'u08', type: 'twee', v: 'Iemand zegt: ‘Na twee halveringstijden is alle radioactieve stof verdwenen.’<br><b>Klopt dat?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Na elke halveringstijd halveert wat er over is: na twee is er nog 25%', 'Na elke halveringstijd is de helft weg: twee keer de helft is het geheel', 'Na twee halveringstijden is er 25% verdwenen en is er nog 75% over', 'De halveringstijd wordt steeds kleiner'], a2: 0,
      fb1: [null, '½ + ½ = 1 klopt hier niet.'], fb2: [null, 'Je halveert telkens de rest.', '75% is vervallen.', 'Die is constant.'], uitleg: '100% → 50% → 25%. Er blijft altijd wat over.' },
    { id: 'u09', v: 'Je verwarmt een radioactief preparaat. <b>Wat gebeurt er met de halveringstijd?</b>', o: ['Die blijft gelijk', 'Die wordt kleiner', 'Die wordt groter', 'Die wordt nul'], a: 0, fb: [null, 'Verval is een kerneigenschap en hangt niet af van temperatuur.', 'Nee.', 'Nee.'], uitleg: 'De halveringstijd is een stofeigenschap van de isotoop.' },
    { id: 'u10', v: 'Je hebt 10 g en 80 g van dezelfde radioactieve isotoop. <b>Hoe verhouden de halveringstijden zich?</b>', o: ['Ze zijn gelijk', 'Bij 80 g is hij 8 keer zo groot', 'Bij 80 g is hij 8 keer zo klein', 'Bij 80 g is hij 3 keer zo groot'], a: 0, uitleg: 'De halveringstijd hangt niet af van de hoeveelheid.' },
    { id: 'u11', v: 'Een mengsel van twee isotopen met een sterk verschillende halveringstijd. <b>Wat geldt voor de vervalkromme van het mengsel?</b>', o: ['De tijd om te halveren wordt steeds groter: geen constante halveringstijd', 'Je krijgt een vervalkromme met het gemiddelde van de twee halveringstijden', 'De halveringstijd is steeds die van de isotoop die het snelst vervalt', 'Het blijft een gewone vervalkromme'], a: 0, fb: [null, 'Eerst domineert de snelle, later de trage isotoop.', 'Alleen in het begin lijkt dat zo.', 'Niet met een constante halveringstijd.'], uitleg: 'Eerst verdwijnt de kortlevende isotoop snel, daarna blijft de langlevende over: de ‘halveringstijd’ loopt op (opgave 42c).' },
    { id: 'u12', v: 'Een isotoop met een korte halveringstijd (bijv. Po-218, 3 min) komt toch in de natuur voor. <b>Hoe kan dat?</b>', o: ['Hij ontstaat steeds opnieuw in een vervalreeks van een langlevende isotoop', 'Hij is pas kortgeleden ontstaan en is nog niet begonnen met vervallen', 'In de natuur vervalt hij langzamer dan in een laboratorium op aarde', 'Hij is eigenlijk stabiel'], a: 0, uitleg: 'Bijvoorbeeld U-238 → … → Ra-226 → Rn-222 → Po-218: zolang er uraan is, ontstaat er Po-218.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Terugrekenen in de tijd, ouderdomsbepaling met C-14, vervalkrommen aflezen en combineren met massa en aantal kernen.',
    templates: [
    { id: 'g-terug', titel: 'Hoe lang geleden? (opgave 36)', steun: ['b-tijd'], gen(H) {
        const [nm, th, e, s] = H.kies(TH.filter(x => x[0] !== 'C-14')), n = H.int(2, 5), N = H.n(1.0, 9.0, 2), N0 = N.v * 2 ** n, t = n * th;
        return { tekst: `Je hebt nu ${N.t} g ${nm}. Een tijd geleden had je ${H.f(N0, 3)} g van deze isotoop. De halveringstijd van ${nm} is ${H.f(th, s)} ${EW[e]}.<br>Bereken hoe lang dat geleden is.`, antw: t * K.TS[e], dim: 't', sig: s, eenheid: e,
          valk: [[th / n * K.TS[e], 'Vermenigvuldig de halveringstijd met het aantal halveringstijden.']],
          uitleg: H.uitw([`<i>N</i>₀ = ${H.f(N0, 3)} g (toen), <i>N</i> = ${N.t} g (nu)`, `<i>t</i>½ = ${H.f(th, s)} ${EW[e]}`], '<i>t</i>', [`${N.t} / ${H.f(N0, 3)} = ${H.f(1 / 2 ** n, 4)} = (½)ⁿ → <i>n</i> = ${n}`, `<i>t</i> = ${n} × ${H.f(th, s)} = ${K.g(t)} ${EW[e]}`]) }; } },
    { id: 'g-begin', titel: 'Hoeveel was er in het begin?', steun: ['b-over'], gen(H) {
        const [nm, th, e, s] = H.kies(TH), n = H.int(2, 5), N = H.n(1.0, 9.9, 2), N0 = N.v * 2 ** n, t = n * th, mg = H.kies(['mg', 'g']);
        return { tekst: `Een preparaat bevat nu ${N.t} ${mg} ${nm} (halveringstijd ${H.f(th, s)} ${EW[e]}).<br>Bereken hoeveel ${nm} het preparaat ${K.g(t)} ${EW[e]} geleden bevatte.`, antw: N0 * (mg === 'g' ? 1e-3 : 1e-6), dim: 'm', sig: 2, eenheid: mg,
          valk: [[N.v / 2 ** n * (mg === 'g' ? 1e-3 : 1e-6), 'Je hebt gehalveerd; terug in de tijd moet je juist verdubbelen.']],
          uitleg: H.uitw([`<i>N</i> = ${N.t} ${mg} (nu)`, `<i>t</i> = ${K.g(t)} ${EW[e]}, <i>t</i>½ = ${H.f(th, s)} ${EW[e]}`], '<i>N</i>₀', [`<i>n</i> = ${K.g(t)} / ${H.f(th, s)} = ${n}`, `<i>N</i> = <i>N</i>₀·(½)ⁿ → <i>N</i>₀ = <i>N</i> × 2ⁿ = ${N.t} × ${2 ** n} = ${H.f(N0, 3)} ${mg}`]) }; } },
    { id: 'g-c14', titel: 'Ouderdom met de C-14-methode', steun: ['b-tijd'], gen(H) {
        const n = H.int(1, 5), p = 100 / 2 ** n, t = n * 5730, wat = H.kies([0, 1]);
        const tekst = wat ? `In organisch materiaal uit een graf is het C-14-percentage ${K.g(p)}% van het C-14-percentage in de atmosfeer. De halveringstijd van C-14 is 5730 jaar.<br>Bereken de ouderdom van het materiaal.` : `Een levend stuk hout van 1,0 g geeft een bepaalde hoeveelheid C-14. In een even groot stuk hout uit een oude boot zit ${K.g(p)}% van die hoeveelheid C-14. De halveringstijd van C-14 is 5730 jaar.<br>Bereken hoe oud het hout van de boot is.`;
        return { tekst, antw: t * K.TS.jaar, dim: 't', sig: 3, eenheid: 'jaar',
          valk: [[(n + 1) * 5730 * K.TS.jaar, 'Tel nog eens hoe vaak je moet halveren.']],
          uitleg: H.uitw([`<i>N</i>₀ = 100%, <i>N</i> = ${K.g(p)}%`, '<i>t</i>½ = 5730 jaar'], '<i>t</i>', [`${K.g(p)}/100 = ${H.f(p / 100, 4)} = (½)ⁿ → <i>n</i> = ${n}`, `<i>t</i> = ${n} × 5730 = ${t} jaar`]) }; } },
    { id: 'g-kromme', titel: 'Vervalkromme aflezen en doorrekenen', steun: ['b-aflezen', 'b-over'], gen(H) {
        const e = H.kies(['dag', 'h', 'min']), A = aflees(H, e === 'h' ? 'uur' : e), m0 = H.int(2, 20) * 10, n = H.int(3, 6), t = n * A.th, N = m0 / 2 ** n;
        return { tekst: `Het diagram toont de vervalkromme van een radioactieve isotoop. Je hebt op <i>t</i> = 0 ${m0} mg van deze isotoop.<br>Bepaal met het diagram de halveringstijd en bereken hoeveel mg er na ${t} ${EW[e]} nog over is.`, fig: A.fig, antw: N * 1e-6, dim: 'm', sig: 3, eenheid: 'mg',
          valk: [[m0 * (1 - 1 / 2 ** n) * 1e-6, 'Dat is de hoeveelheid die vervallen is.']],
          uitleg: H.uitw([`<i>N</i>₀ = ${m0} mg`, `<i>t</i> = ${t} ${EW[e]}`], '<i>N</i>', [`Aflezen bij 50%: <i>t</i>½ = ${A.th} ${EW[e]}`, `<i>n</i> = ${t} / ${A.th} = ${n}`, `<i>N</i> = ${m0} × (½)${K.sup(n)} = ${K.g(N)} mg`]) }; } },
    { id: 'g-kernen', titel: 'Aantal kernen uit de massa, na een aantal halveringstijden', steun: ['b-over'], gen(H) {
        const nm = H.kies(['I-131', 'Sr-90', 'Cs-137', 'Po-210', 'Co-60', 'Rn-222', 'Mo-99']), i = K.iso(nm), th = TH.find(x => x[0] === nm), n = H.int(1, 4), mg = H.n(1.0, 9.0, 2);
        const N0 = mg.v * 1e-6 / (i.m * K.U), N = N0 / 2 ** n, t = n * th[1];
        return { tekst: `Een bron bevat ${mg.t} mg ${nm} (atoommassa ${String(i.m.toFixed(3)).replace('.', ',')} u, halveringstijd ${H.f(th[1], th[3])} ${EW[th[2]]}).<br>Bereken hoeveel kernen ${nm} er na ${K.g(t)} ${EW[th[2]]} nog over zijn.`, antw: N, dim: '-', sig: 2,
          valk: [[N0, 'Dat is het aantal kernen op <i>t</i> = 0.'], [N * 1000, 'Let op: mg = 10⁻⁶ kg.'], [N / 1000, 'Let op: mg = 10⁻⁶ kg.']],
          uitleg: H.uitw([`<i>m</i> = ${mg.t} mg = ${H.f(mg.v * 1e-6, 2)} kg`, `atoommassa = ${String(i.m.toFixed(3)).replace('.', ',')} u`, `<i>t</i>½ = ${H.f(th[1], th[3])} ${EW[th[2]]}, <i>t</i> = ${K.g(t)} ${EW[th[2]]}`], '<i>N</i>', [`<i>m</i><sub>atoom</sub> = ${String(i.m.toFixed(3)).replace('.', ',')} × 1,66·10⁻²⁷ = ${H.f(i.m * K.U, 3)} kg`, `<i>N</i>₀ = ${H.f(mg.v * 1e-6, 2)} / ${H.f(i.m * K.U, 3)} = ${H.f(N0, 3)}`, `<i>n</i> = ${n} → <i>N</i> = ${H.f(N0, 3)} × (½)${K.sup(n)} = ${H.f(N, 3)}`]) }; } },
    { id: 'g-percentage', titel: 'Percentage in een materiaal (opgave 34)', steun: ['b-aflezen', 'b-tijd'], gen(H) {
        const A = aflees(H, '10⁵ jaar'), p0 = H.kies([0.15, 0.24, 0.32, 0.40, 0.80]), n = H.int(2, 4), p = p0 / 2 ** n;
        return { tekst: `Het diagram toont de vervalkromme van een radioactieve isotoop (tijd in 10⁵ jaar). Een gesteente bevat ${String(p0).replace('.', ',')}% van deze isotoop.<br>Bepaal met het diagram na hoeveel jaar dit percentage is afgenomen tot ${K.g(p)}%.`, fig: A.fig, antw: n * A.th * 1e5 * K.TS.jaar, dim: 't', sig: 2, eenheid: 'jaar', marge: 0.05,
          uitleg: H.uitw([`${String(p0).replace('.', ',')}% → ${K.g(p)}%`], '<i>t</i>', [`Aflezen bij 50%: <i>t</i>½ = ${A.th}·10⁵ jaar`, `${K.g(p)} / ${String(p0).replace('.', ',')} = ${H.f(1 / 2 ** n, 4)} = (½)ⁿ → <i>n</i> = ${n}`, `<i>t</i> = ${n} × ${A.th}·10⁵ = ${K.g(n * A.th * 1e5)} jaar`]) }; } }
  ]}
  ]
};
})();
