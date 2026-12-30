/* Individueel oefenen – VWO 6 · H17 Modelleren · Les 2 Stoppen en Als … Dan
   Uitleg: tab Uitleg, les 2 (oefenen/modelleren/inhoud.js). Gebruikt window.V6H17 uit v6-h17-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V6H17, { mt, g, lijst, draai, omg, tabel } = V;

window.OEFENSETS['v6h17-2'] = V.schoon({
  titel: 'Les 2 · Stoppen en Als … Dan',
  boek: 'tab Uitleg, les 2 (en Polaris vwo 6, §17.3)',
  sets: [

  { id: 'theorie', naam: 'Begrippen', ic: '📖', info: 'Stopvoorwaarde, Als … Dan … Anders … EindAls, EN en OF.',
    items: [
    { id: 't01', v: 'Wat is een <b>stopvoorwaarde</b>?', o: ['Een voorwaarde in de modelregels: als die waar is, stopt het model', 'De laatste startwaarde: die geeft aan hoeveel iteraties het model doet', 'De waarde van t waarbij de grafiek op het scherm ophoudt', 'Een foutmelding van het model'], a: 0, fb: [null, 'Een stopvoorwaarde staat bij de modelregels.', 'Het model bepaalt zelf wanneer het stopt, met de stopvoorwaarde.', 'Een stopvoorwaarde is een bewuste opdracht.'], uitleg: 'Met <code>Als … Dan Stop EindAls</code> stopt het model zodra de voorwaarde waar is, bijvoorbeeld <code>Als h &lt; 0 Dan Stop EindAls</code>.' },
    { id: 't02', v: 'Een bal valt. Welke stopvoorwaarde is het best om het model te laten stoppen als de bal de grond (<i>h</i> = 0) raakt?', o: ['<code>Als h &lt; 0 Dan Stop EindAls</code>', '<code>Als h = 0 Dan Stop EindAls</code>', '<code>Als h &gt; 0 Dan Stop EindAls</code>', '<code>Als v = 0 Dan Stop EindAls</code>'], a: 0, fb: [null, 'Het model springt met stapjes; <i>h</i> wordt bijna nooit precies 0. Het model stopt dan nooit.', 'Dan stopt het model meteen: aan het begin is <i>h</i> al groter dan 0.', 'De snelheid is niet 0 als de bal de grond raakt.'], uitleg: 'Gebruik &lt; of &gt;, nooit =. Het model springt met stapjes <i>dt</i> en komt bijna nooit precies op 0 uit.' },
    { id: 't03', v: 'Waarvoor dient <code>EindAls</code>?', o: ['Het sluit een Als-blok af', 'Het stopt het model', 'Het geeft het eind van de startwaarden aan', 'Het herhaalt het Als-blok'], a: 0, fb: [null, 'Stoppen doe je met Stop.', 'Startwaarden hebben geen afsluiting nodig.', 'Herhalen gebeurt vanzelf in elke iteratie.'], uitleg: 'Elke <b>Als</b> sluit je af met <b>EindAls</b>. Alles tussen <b>Dan</b> en <b>EindAls</b> wordt alleen uitgevoerd als de voorwaarde waar is.' },
    { id: 't04', v: 'Wat doet het model met de regels tussen <b>Anders</b> en <b>EindAls</b>?', o: ['Die worden uitgevoerd als de voorwaarde níet waar is', 'Die worden altijd uitgevoerd', 'Die worden nooit uitgevoerd', 'Die worden alleen in de eerste iteratie uitgevoerd'], a: 0, fb: [null, 'Alleen als de voorwaarde onwaar is.', 'Ze worden uitgevoerd als de voorwaarde onwaar is.', 'Ze worden in elke iteratie bekeken.'], uitleg: '<code>Als … Dan A Anders B EindAls</code>: is de voorwaarde waar, dan A; anders B.' },
    { id: 't05', v: 'Wanneer is <code>h &lt; 40 EN v &lt; 0</code> waar?', o: ['Als h kleiner is dan 40 én v negatief is', 'Als h kleiner is dan 40 of v negatief is', 'Alleen als h precies 40 is', 'Als h groter is dan 40 en v positief'], a: 0, fb: [null, 'Dat is OF.', 'Met &lt; is het niet "precies".', 'Dan zijn beide voorwaarden juist onwaar.'], uitleg: 'Met EN moeten beide voorwaarden waar zijn; met OF is één van de twee genoeg.' },
    { id: 't06', v: 'Een vuurpijl stijgt en daalt. Hij moet ontploffen op de terugweg, op 40 m hoogte (omhoog is positief). Welke stopvoorwaarde klopt?', o: ['<code>Als h &lt; 40 EN v &lt; 0 Dan Stop EindAls</code>', '<code>Als h &lt; 40 Dan Stop EindAls</code>', '<code>Als h &gt; 40 Dan Stop EindAls</code>', '<code>Als h &lt; 40 OF v &lt; 0 Dan Stop EindAls</code>'], a: 0, fb: [null, 'Aan het begin is <i>h</i> ook kleiner dan 40: het model stopt dan meteen.', 'Dan stopt hij op de heenweg.', 'Aan het begin is <i>h</i> &lt; 40 al waar: het model stopt meteen.'], uitleg: 'Je hebt twee voorwaarden nodig: onder 40 m én op de terugweg (<i>v</i> &lt; 0).' },
    { id: 't07', v: 'Waarvoor gebruik je een Als … Dan … Anders-blok behalve om te stoppen?', o: ['Om de situatie halverwege te laten veranderen, zoals een motor die uitgaat', 'Om startwaarden in te lezen die pas later in het model nodig zijn', 'Om de grafiek te tekenen', 'Om het model minder iteraties te laten doen, zodat het sneller rekent'], a: 0, fb: [null, 'Startwaarden worden één keer ingelezen, zonder voorwaarde.', 'De grafiek staat los van het model.', 'Een Als-blok kost juist een beetje extra rekenwerk.'], uitleg: 'Met Als … Dan … Anders kun je bijvoorbeeld de motorkracht na 2 s op 0 zetten, of een parachute laten opengaan.' },
    { id: 't08', v: 'Een model heeft als stopvoorwaarde <code>Als v &lt; 0 Dan Stop EindAls</code>. De startwaarde is <i>v</i> = 0 en de auto trekt op. Wat gebeurt er?', o: ['Het model stopt nooit vanzelf', 'Het model stopt meteen', 'Het model stopt als de auto stilstaat', 'Het model geeft een foutmelding'], a: 0, fb: [null, '<i>v</i> = 0 is niet kleiner dan 0.', 'Dan zou <i>v</i> eerst weer naar 0 moeten gaan, en dan nog onder 0.', 'Een voorwaarde die nooit waar wordt, is geen fout.'], uitleg: 'De auto trekt op, dus <i>v</i> wordt alleen maar groter. De voorwaarde <i>v</i> &lt; 0 wordt nooit waar en het model stopt pas na het maximale aantal iteraties.' }
  ]},

  { id: 'basis', naam: 'Doorrekenen', ic: '🧮', info: 'Uitrekenen wanneer een model stopt en wat een Als-blok doet.',
    templates: [
    { id: 'b-nstop', titel: 'Na hoeveel iteraties stopt het model?', gen(H) {
        const dt = H.kies([0.5, 0.25]), a = H.kies([-1, -2, -4]), n0 = H.int(6, 16), v0 = -a * dt * n0;
        const R = `v = v + a*dt\nt = t + dt\nAls v <= 0 Dan Stop EindAls`, S = `t = 0\nv = ${mt(v0)}\na = ${mt(a)}\ndt = ${mt(dt)}`;
        return { tekst: `Een karretje remt af. Bekijk het model.${lijst(R, S)}Na hoeveel iteraties stopt het model?`, antw: n0, dim: '-', sig: 2,
          uitleg: `<p>Per iteratie neemt <i>v</i> af met |<i>a</i>|·<i>dt</i> = ${mt(-a * dt)} m s⁻¹. Van ${mt(v0)} naar 0 duurt dat ${mt(v0)} / ${mt(-a * dt)} = {{ANTW}} iteraties. Bij die iteratie is <i>v</i> ≤ 0 en stopt het model (op <i>t</i> = ${mt(n0 * dt)} s).</p>`,
          valk: [[n0 * dt, 'Dat is de tijd waarop het model stopt, niet het aantal iteraties.'], [n0 + 1, 'Bij <code>v &lt;= 0</code> telt <i>v</i> = 0 al mee.']] }; } },
    { id: 'b-tstop', titel: 'Tijdstip waarop het model stopt', gen(H) {
        const dt = H.kies([0.5, 0.25]), a = H.kies([-1, -2, -4]), n0 = H.int(8, 20), v0 = +(-a * dt * n0).toFixed(6);
        const R = `v = v + a*dt\nt = t + dt\nAls v < 0 Dan Stop EindAls`, S = `t = 0\nv = ${mt(v0)}\na = ${mt(a)}\ndt = ${mt(dt)}`;
        const r = draai(R, S);
        return { tekst: `Bekijk het model.${lijst(R, S)}Let op: de stopvoorwaarde is <code>v &lt; 0</code> (niet ≤).<br>Op welk tijdstip <i>t</i> stopt het model?`, antw: r.eind.t, dim: 't', sig: 2, eenheid: 's',
          uitleg: `<p>Na ${n0} iteraties is <i>v</i> precies 0 (op <i>t</i> = ${mt(n0 * dt)} s). Dat is niet kleiner dan 0, dus het model rekent nog één iteratie: <i>v</i> = ${mt(a * dt)} m s⁻¹ en <i>t</i> = {{ANTW}}.</p>`,
          valk: [[n0 * dt, 'Bij <i>v</i> = 0 is <code>v &lt; 0</code> nog niet waar: het model rekent nog één stap.']] }; } },
    { id: 'b-als', titel: 'Wat doet het Als-blok?', gen(H) {
        const m = H.kies([0.50, 0.80, 1.2, 2.0]), Fm = H.kies([20, 30, 40, 60]), tm = H.kies([1.5, 2.0, 2.5]), t = H.kies([tm - 0.5, tm + 0.5, tm + 1.0]);
        const gg = 9.81, Fmot = t < tm ? Fm : 0, a = (Fmot - m * gg) / m;
        const R = `Als t < ${mt(tm)} Dan\n  Fmotor = ${Fm}\nAnders\n  Fmotor = 0\nEindAls\nFz = m*g\nFres = Fmotor - Fz\na = Fres/m\nv = v + a*dt\nh = h + v*dt\nt = t + dt`;
        return { tekst: `Een raketje (${mt(m)} kg) wordt omhoog geschoten. Omhoog is positief.${lijst(R, `t = 0\nh = 0\nv = 0\nm = ${mt(m)}\ng = 9,81\ndt = 0,01`)}Bereken de versnelling <i>a</i> die het model berekent op het moment dat <i>t</i> = ${mt(t)} s.`, antw: a, dim: 'a', sig: 3, eenheid: 'm s⁻²',
          uitleg: `<p>Op <i>t</i> = ${mt(t)} s is <i>t</i> ${t < tm ? '&lt;' : '&gt;'} ${mt(tm)}, dus <i>F</i><sub>motor</sub> = ${Fmot} N.</p><p><i>F</i><sub>z</sub> = ${mt(m)} × 9,81 = ${g(m * gg, 3)} N; <i>F</i><sub>res</sub> = ${Fmot} − ${g(m * gg, 3)} = ${g(Fmot - m * gg, 3)} N</p><p><i>a</i> = <i>F</i><sub>res</sub>/<i>m</i> = {{ANTW}}</p>`,
          valk: [[(t < tm ? 0 : Fm) / m - gg, 'Kijk goed of de motor op dit tijdstip aan of uit staat.'], [Fmot / m, 'Vergeet de zwaartekracht niet.']] }; } }
  ]},

  { id: 'uitleg', naam: 'Model lezen', ic: '💡', info: 'Een stopvoorwaarde beoordelen, Als … Dan lezen en het gedrag van een model voorspellen.',
    items: [
    { id: 'u01', type: 'twee', v: `Een leerling laat een auto uitrijden tot stilstand met de stopvoorwaarde <code>Als v = 0 Dan Stop EindAls</code>.<br><b>Werkt dat?</b>`, o1: ['Nee, het model stopt (vrijwel) nooit', 'Ja, het model stopt als de auto stilstaat', 'Nee, het model stopt meteen'], a1: 0,
      o2: ['v springt in stapjes langs 0 en wordt bijna nooit precies 0', 'v is aan het begin al 0, dus het model stopt meteen', 'Een model kan in een voorwaarde alleen &lt; of &gt; gebruiken en geen =', 'v wordt nooit kleiner dan de startwaarde'], a2: 0,
      fb1: [null, 'Wordt <i>v</i> precies 0?', 'Aan het begin rijdt de auto.'], fb2: [null, 'De auto rijdt aan het begin.', 'Het mag wel, maar het werkt hier niet.', 'De auto remt: <i>v</i> neemt af.'],
      uitleg: 'De snelheid neemt per stap een beetje af en springt dan van een kleine positieve waarde naar een kleine negatieve waarde. Precies 0 komt (bijna) nooit voor. Gebruik <code>v &lt;= 0</code> of <code>v &lt; 0</code>.' },
    { id: 'u02', type: 'twee', v: `Bekijk dit stukje model van een parachutist.${lijst('Als t > 15 Dan\n  k = 35\nAnders\n  k = 0,24\nEindAls\nFw = k*v^2', null)}<b>Wat gebeurt er op t = 15 s?</b>`, o1: ['De parachute gaat open', 'De parachutist landt', 'Het model stopt', 'De parachutist springt uit het vliegtuig'], a1: 0,
      o2: ['k wordt veel groter, dus de luchtweerstand ook', 'k wordt 0, dus er is geen luchtweerstand meer', 'Er staat Stop in het Als-blok', 'Fw wordt 15 N'], a2: 0,
      fb1: [null, 'Landen zou een stopvoorwaarde op de hoogte zijn.', 'Er staat geen Stop.', 'De sprong begint op <i>t</i> = 0.'], fb2: [null, '<i>k</i> wordt juist groter.', 'Er staat geen Stop in het blok.', '<i>F</i><sub>w</sub> = <i>k</i>·<i>v</i>², niet 15 N.'],
      uitleg: 'Na 15 s wordt <i>k</i> 35 in plaats van 0,24: de luchtweerstand neemt sterk toe. Zo modelleer je het opengaan van de parachute.' },
    { id: 'u03', type: 'twee', v: `Een bal wordt omhoog gegooid vanaf de grond (omhoog positief). Het model heeft als stopvoorwaarde <code>Als h &lt; 0 Dan Stop EindAls</code> en de startwaarde <code>h = 0</code>.<br><b>Wat doet het model?</b>`, o1: ['Het stopt als de bal terug op de grond is', 'Het stopt meteen, na de eerste iteratie', 'Het stopt als de bal in het hoogste punt is', 'Het stopt nooit'], a1: 0,
      o2: ['h is aan het begin 0, niet kleiner dan 0; pas bij de landing wordt h negatief', 'h is aan het begin al kleiner dan 0, want de bal ligt dan nog op de grond', 'In het hoogste punt is v = 0 en daarna wordt v negatief, dus dan stopt het', 'h wordt nooit negatief'], a2: 0,
      fb1: [null, 'Is <i>h</i> = 0 kleiner dan 0?', 'Daarvoor zou de voorwaarde over <i>v</i> moeten gaan.', 'De bal komt terug, dus <i>h</i> wordt wel negatief.'], fb2: [null, '0 is niet kleiner dan 0.', 'Dat heeft met <i>v</i> te maken, niet met deze voorwaarde.', 'Na de landing rekent het model nog één stap: dan is <i>h</i> net negatief.'],
      uitleg: 'Aan het begin is <i>h</i> = 0: de voorwaarde <i>h</i> &lt; 0 is onwaar. De bal gaat omhoog en komt terug. Zodra <i>h</i> net onder 0 komt, stopt het model.' },
    { id: 'u04', v: 'Een lift moet stoppen als hij hoger dan 50 m is <b>of</b> als hij langer dan 20 s onderweg is. Welke stopvoorwaarde klopt?', o: ['<code>Als h &gt; 50 OF t &gt; 20 Dan Stop EindAls</code>', '<code>Als h &gt; 50 EN t &gt; 20 Dan Stop EindAls</code>', '<code>Als h &lt; 50 OF t &lt; 20 Dan Stop EindAls</code>', '<code>Als h = 50 OF t = 20 Dan Stop EindAls</code>'], a: 0, fb: [null, 'Met EN moeten beide tegelijk waar zijn.', 'Dan stopt het model meteen.', 'Gebruik geen =: het model komt er bijna nooit precies op uit.'], uitleg: 'Eén van de twee is genoeg, dus OF. En gebruik &gt; in plaats van =.' }
  ]},

  { id: 'gevorderd', naam: 'Zelf modelleren', ic: '🛠️', info: 'Een stopvoorwaarde toevoegen of aanpassen en de uitkomst aflezen.',
    templates: [
    { id: 'g-max', titel: 'Hoogste punt van een vuurpijl', punten: 3, gen(H) {
        const m = H.kies([0.40, 0.50, 0.60]), Fm = H.kies([10, 12, 15]), tm = H.kies([1.5, 2.0, 2.5]);
        const R = `Als t < ${mt(tm)} Dan\n  Fmotor = ${Fm}\nAnders\n  Fmotor = 0\nEindAls\nFz = m*g\nFres = Fmotor - Fz\na = Fres/m\nv = v + a*dt\nh = h + v*dt\nt = t + dt\n…`, S = `t = 0\nh = 0\nv = 0\nm = ${mt(m)}\ng = 9,81\ndt = 0,001`;
        const r = draai(R.replace('…', 'Als v < 0 Dan Stop EindAls'), S);
        return { tekst: `Een vuurpijl van ${mt(m)} kg krijgt ${mt(tm)} s lang een motorkracht van ${Fm} N. Er is geen luchtweerstand.<br>Maak regel 12 af met een stopvoorwaarde die het model laat stoppen in het hoogste punt. Laat het model lopen.<br>Hoe hoog komt de vuurpijl?`, fig: omg({ titel: 'Vuurpijl', regels: R, start: S, x: 't', y: ['h'], eenheden: { t: 's', h: 'm', v: 'm s⁻¹', a: 'm s⁻²' } }), antw: r.eind.h, dim: 'L', sig: 3, eenheid: 'm',
          uitleg: `<p>In het hoogste punt wordt <i>v</i> negatief: <code>Als v &lt; 0 Dan Stop EindAls</code>. Het model geeft dan <i>h</i> = {{ANTW}} (op <i>t</i> = ${g(r.eind.t, 3)} s).</p>`,
          valk: [[draai(R.replace('…', 'Als t > ' + mt(tm) + ' Dan Stop EindAls'), S).eind.h, 'Dat is de hoogte als de motor uitgaat. Daarna stijgt de pijl nog verder.']] }; } },
    { id: 'g-ontploffen', titel: 'Ontploffen op de terugweg', punten: 3, gen(H) {
        const v0 = H.kies([30, 35, 40, 45]), hx = H.kies([20, 25, 30]);
        const R = `Fz = m*g\na = -Fz/m\nv = v + a*dt\nh = h + v*dt\nt = t + dt\nAls h < ${hx} Dan Stop EindAls`, S = `t = 0\nh = 0\nv = ${v0}\nm = 0,20\ng = 9,81\ndt = 0,001`;
        const r = draai(R.replace(`Als h < ${hx}`, `Als h < ${hx} EN v < 0`), S);
        return { tekst: `Een vuurwerkbal wordt met ${v0} m s⁻¹ recht omhoog geschoten. Hij moet ontploffen als hij op de <b>terugweg</b> ${hx} m hoog is. De stopvoorwaarde in regel 6 klopt nog niet: laat het model lopen en zie wat er gebeurt.<br>Verbeter regel 6. Op welk tijdstip ontploft de bal?`, fig: omg({ titel: 'Vuurwerkbal', regels: R, start: S, x: 't', y: ['h'], eenheden: { t: 's', h: 'm', v: 'm s⁻¹' } }), antw: r.eind.t, dim: 't', sig: 3, eenheid: 's',
          uitleg: `<p>Met alleen <code>h &lt; ${hx}</code> stopt het model meteen, want aan het begin is <i>h</i> = 0. De goede regel is <code>Als h &lt; ${hx} EN v &lt; 0 Dan Stop EindAls</code>. Het model stopt dan op <i>t</i> = {{ANTW}}.</p>`,
          valk: [[draai(R.replace(`Als h < ${hx}`, `Als h > ${hx}`), S).eind.t, 'Dat is op de heenweg. De bal moet op de terugweg ontploffen.']] }; } }
  ]}
  ]
});
})();
