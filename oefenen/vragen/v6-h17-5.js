/* Individueel oefenen – VWO 6 · H17 Modelleren · Les 5 Andere systemen
   Uitleg: tab Uitleg, les 5 (oefenen/modelleren/inhoud.js). Gebruikt window.V6H17 uit v6-h17-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V6H17, { mt, g, lijst, draai, omg } = V;

window.OEFENSETS['v6h17-5'] = V.schoon({
  titel: 'Les 5 · Andere systemen',
  boek: 'tab Uitleg, les 5 (en Polaris vwo 6, §17.3–17.4)',
  sets: [

  { id: 'theorie', naam: 'Begrippen', ic: '📖', info: 'Massa-veersysteem, energie in een model, gravitatie, radioactief verval, afkoelen en grafische modellen.',
    items: [
    { id: 't01', v: 'Welke modelregel hoort bij de veerkracht van een massa-veersysteem (uitwijking <i>u</i>)?', o: ['<code>Fveer = -C*u</code>', '<code>Fveer = C*u^2</code>', '<code>Fveer = C/u</code>', '<code>Fveer = m*g</code>'], a: 0, fb: [null, 'De wet van Hooke is lineair.', 'Dan zou de kracht oneindig worden bij <i>u</i> = 0.', 'Dat is de zwaartekracht.'], uitleg: 'Wet van Hooke: <i>F</i> = −<i>C</i>·<i>u</i>. Het minteken: de veer trekt terug naar de evenwichtsstand.' },
    { id: 't02', v: 'Hoe bereken je de veerenergie in een model?', o: ['<code>Ev = 0,5*C*u^2</code>', '<code>Ev = C*u</code>', '<code>Ev = 0,5*m*v^2</code>', '<code>Ev = m*g*h</code>'], a: 0, fb: [null, 'Dat is de veerkracht (zonder minteken).', 'Dat is de kinetische energie.', 'Dat is zwaarte-energie.'], uitleg: '<i>E</i><sub>veer</sub> = ½<i>C</i><i>u</i>². Tel je <i>E</i><sub>k</sub> en <i>E</i><sub>veer</sub> op, dan kun je controleren of de energie behouden blijft.' },
    { id: 't03', v: 'In een model van een massa-veersysteem zonder demping neemt de totale energie langzaam toe. Wat is de oorzaak?', o: ['De tijdstap dt is te groot', 'De veer is te stijf', 'De massa is te klein', 'Er is wrijving'], a: 0, fb: [null, 'Een stijvere veer trilt sneller, maar de energie hoort gelijk te blijven.', 'De massa bepaalt de trillingstijd, niet of de energie behouden is.', 'Wrijving zou de energie juist laten afnemen.'], uitleg: 'Een numeriek model maakt per stap een kleine fout. Bij een te grote <i>dt</i> stapelt die fout zich op en lijkt de energie te veranderen. Een kleinere <i>dt</i> helpt.' },
    { id: 't04', v: 'Welke modelregel beschrijft radioactief verval?', o: ['<code>dN = -lambda*N*dt</code> en <code>N = N + dN</code>', '<code>N = N - dt</code>', '<code>N = N*2</code>', '<code>N = lambda*t</code>'], a: 0, fb: [null, 'Dan zou elke stap evenveel kernen vervallen.', 'Het aantal kernen neemt af.', 'Dat is geen modelregel met een verandering.'], uitleg: 'Het aantal kernen dat per tijdstap vervalt is evenredig met <i>N</i>: <i>dN</i> = −λ<i>N</i>·<i>dt</i>.' },
    { id: 't05', v: 'Koffie koelt af: per seconde daalt de temperatuur evenredig met het verschil met de kamertemperatuur. Hoe ziet de (T,t)-grafiek eruit?', o: ['Eerst snel dalend, daarna steeds langzamer naar de kamertemperatuur', 'Een rechte dalende lijn die stopt bij de kamertemperatuur', 'Dalend tot 0 °C', 'Eerst langzaam dalend, daarna steeds sneller naar de kamertemperatuur'], a: 0, fb: [null, 'Het verschil wordt kleiner, dus het afkoelen gaat langzamer.', 'Onder de kamertemperatuur komt de koffie niet.', 'Het is precies andersom.'], uitleg: 'Hoe kleiner het temperatuurverschil, hoe langzamer het afkoelt. De grafiek nadert de kamertemperatuur.' },
    { id: 't06', v: 'In een model van een satelliet staat <code>a = G*M/r^2</code>. Waarom staan er daarna regels met <code>ax = -a*x/r</code> en <code>ay = -a*y/r</code>?', o: ['De gravitatie wijst naar het middelpunt; zo splits je hem in x en y', 'Uit de versnelling in x en y volgt meteen de snelheid in de baan', 'De massa van de satelliet verandert; zo splits je m in x en y', 'Om de baan te laten stoppen'], a: 0, fb: [null, 'Die volgt pas uit <i>a</i><sub>x</sub> en <i>a</i><sub>y</sub>.', 'De massa blijft gelijk.', 'Dit heeft niets met stoppen te maken.'], uitleg: 'De versnelling wijst naar de aarde. De richting naar het middelpunt is (−<i>x</i>, −<i>y</i>)/<i>r</i>, zo krijg je de componenten.' },
    { id: 't07', v: 'Wat is een <b>grafisch model</b>?', o: ['Een model dat je bouwt uit symbolen (voorraden, stromen, hulpgrootheden) en pijlen', 'Een grafiek waarin je de uitkomsten van een tekstmodel tegen de tijd uitzet', 'Een tekening op schaal van de situatie met alle krachten als pijlen erin', 'Een model zonder getallen'], a: 0, fb: [null, 'Een grafiek is de uitkomst, niet het model.', 'Een schets helpt, maar is geen model.', 'Ook een grafisch model heeft startwaarden.'], uitleg: 'In een grafisch model staan voorraadgrootheden (rechthoeken), stroomgrootheden (pijlen met kraantje), hulpgrootheden (cirkels) en relatiepijlen. De computer maakt er zelf de modelregels van.' },
    { id: 't08', v: 'In een grafisch model is <i>v</i> een voorraadgrootheid. Welke grootheid is dan de stroomgrootheid die <i>v</i> verandert?', o: ['a', 'x', 'F<sub>res</sub>', 't'], a: 0, fb: [null, '<i>x</i> verandert door <i>v</i>, niet andersom.', '<i>F</i><sub>res</sub> bepaalt <i>a</i>; <i>a</i> verandert <i>v</i>.', '<i>t</i> loopt vanzelf mee.'], uitleg: '<i>v</i> = <i>v</i> + <i>a</i>·<i>dt</i>: de stroom naar de voorraad <i>v</i> is <i>a</i>. Zo is <i>v</i> zelf de stroom naar de voorraad <i>x</i>.' },
    { id: 't09', v: 'In een model is niet de tijd <i>t</i> maar de afgelegde weg <i>s</i> de grootheid die per stap toeneemt (<code>s = s + ds</code>). Mag dat?', o: ['Ja, een model mag elke grootheid in stapjes laten toenemen', 'Nee, de tijd moet in elk model altijd de stapgrootheid zijn', 'Ja, maar alleen als er geen krachten in het model staan', 'Alleen in een grafisch model'], a: 0, fb: [null, 'Dat hoeft niet: het model kiest zelf zijn "klok".', 'Ook met krachten kan het.', 'Het kan in elk model.'], uitleg: 'Een model hoeft niet in de tijd te stappen. In de Phobos-opgave (CE 2026-II) neemt de afstand <i>s</i> per stap toe.' }
  ]},

  { id: 'basis', naam: 'Doorrekenen', ic: '🧮', info: 'Eén of twee iteraties met de hand bij een veer, verval of afkoelen.',
    templates: [
    { id: 'b-veer', titel: 'Massa-veersysteem: één iteratie', gen(H) {
        const m = H.kies([0.20, 0.50, 0.80]), C = H.kies([10, 20, 40]), u = H.kies([0.050, 0.080, 0.10]), dt = H.kies([0.01, 0.02]);
        const a = -C * u / m, v = a * dt;
        return { tekst: `Een blokje aan een veer wordt ${mt(u * 100)} cm uitgetrokken en losgelaten.${lijst('F = -C*u\na = F/m\nv = v + a*dt\nu = u + v*dt\nt = t + dt', `t = 0\nu = ${mt(u)}\nv = 0\nm = ${mt(m)}\nC = ${C}\ndt = ${mt(dt)}`)}Bereken <i>v</i> na de eerste iteratie.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`<i>u</i> = ${mt(u)} m`, `<i>C</i> = ${C} N m⁻¹`, `<i>m</i> = ${mt(m)} kg`, `<i>dt</i> = ${mt(dt)} s`], '<i>v</i> na één iteratie', [`<i>F</i> = −${C} × ${mt(u)} = ${g(-C * u, 3)} N`, `<i>a</i> = ${g(-C * u, 3)} / ${mt(m)} = ${g(a, 3)} m s⁻²`, `<i>v</i> = 0 + ${g(a, 3)} × ${mt(dt)}`]),
          valk: [[-v, 'Let op het minteken: de veer trekt terug.'], [a, 'Vermenigvuldig nog met <i>dt</i>.']] }; } },
    { id: 'b-verval', titel: 'Verval: twee iteraties', gen(H) {
        const N0 = H.kies([1.0e6, 5.0e6, 2.0e8]), lam = H.kies([0.050, 0.10, 0.20]), dt = H.kies([1, 0.5]);
        const r = draai('dN = -lambda*N*dt\nN = N + dN\nt = t + dt\nAls t > ' + mt(1.5 * dt) + ' Dan Stop EindAls', `t = 0\nN = ${mt(N0)}\nlambda = ${mt(lam)}\ndt = ${mt(dt)}`);
        return { tekst: `Een model van radioactief verval:${lijst('dN = -lambda*N*dt\nN = N + dN\nt = t + dt', `t = 0\nN = ${g(N0, 2)}\nlambda = ${mt(lam)} (s⁻¹)\ndt = ${mt(dt)} (s)`)}Bereken <i>N</i> na twee iteraties.`, antw: r.eind.N, dim: '-', sig: 3,
          uitleg: `<p>Iteratie 1: <i>dN</i> = −${mt(lam)} × ${g(N0, 3)} × ${mt(dt)} = ${g(-lam * N0 * dt, 3)}; <i>N</i> = ${g(N0 * (1 - lam * dt), 4)}</p><p>Iteratie 2: <i>dN</i> = −${mt(lam)} × ${g(N0 * (1 - lam * dt), 4)} × ${mt(dt)}; <i>N</i> = {{ANTW}}</p>`,
          valk: [[N0 * (1 - 2 * lam * dt), 'In de tweede iteratie is <i>N</i> al kleiner geworden: reken met de nieuwe <i>N</i>.'], [N0 * Math.exp(-2 * lam * dt), 'Reken zoals het model, niet met de exacte formule.']] }; } },
    { id: 'b-koffie', titel: 'Afkoelen: één iteratie', gen(H) {
        const T = H.kies([80, 85, 90]), To = H.kies([18, 20, 22]), c = H.kies([0.0020, 0.0030, 0.0050]), dt = H.kies([10, 20, 30]);
        const Tn = T - c * (T - To) * dt;
        return { tekst: `Een model van afkoelende koffie:${lijst('dT = -c*(T - Tomg)*dt\nT = T + dT\nt = t + dt', `t = 0\nT = ${T}\nTomg = ${To}\nc = ${mt(c)}\ndt = ${dt}`)}<i>T</i> is in °C en <i>t</i> in s. Bereken <i>T</i> na de eerste iteratie.`, antw: Tn, dim: 'tC', sig: 3, eenheid: '°C',
          uitleg: `<p><i>dT</i> = −${mt(c)} × (${T} − ${To}) × ${dt} = ${g(-c * (T - To) * dt, 3)} °C</p><p><i>T</i> = ${T} + (${g(-c * (T - To) * dt, 3)}) = {{ANTW}}</p>`,
          valk: [[T - c * T * dt, 'Het gaat om het verschil met de kamertemperatuur.']] }; } }
  ]},

  { id: 'uitleg', naam: 'Model lezen', ic: '💡', info: 'Uitkomsten van modellen van trillingen, banen en verval beoordelen.',
    items: [
    { id: 'u01', type: 'twee', v: `In een model van een massa-veersysteem wordt de massa vier keer zo groot gemaakt.<br><b>Wat gebeurt er met de trillingstijd in de (u,t)-grafiek?</b>`, o1: ['Die wordt 2 keer zo groot', 'Die wordt 4 keer zo groot', 'Die wordt 2 keer zo klein', 'Die blijft gelijk'], a1: 0,
      o2: ['T = 2π√(m/C)', 'T = 2πm/C', 'Een grotere massa trilt sneller', 'De trillingstijd hangt alleen van C af'], a2: 0,
      fb1: [null, 'Let op de wortel.', 'Een zwaarder blokje trilt langzamer.', '<i>m</i> staat in de formule.'], fb2: [null, 'Er staat een wortel in de formule.', 'Juist langzamer.', 'Ook <i>m</i> doet mee.'],
      uitleg: '<i>T</i> = 2π√(<i>m</i>/<i>C</i>). Vier keer zo veel massa geeft √4 = 2 keer zo grote trillingstijd. Het model laat dat zien zonder dat de formule erin staat.' },
    { id: 'u02', type: 'twee', v: `Aan een model van een massa-veersysteem wordt de regel <code>Fw = b*v</code> toegevoegd en <code>F = -C*u - Fw</code>.<br><b>Wat zie je in de (u,t)-grafiek?</b>`, o1: ['Een trilling waarvan de amplitude afneemt', 'Een trilling met steeds grotere amplitude', 'Een trilling met een kortere trillingstijd en dezelfde amplitude', 'Een rechte lijn'], a1: 0,
      o2: ['Fw werkt tegen de snelheid in en haalt energie uit het systeem', 'Fw duwt mee met de beweging en voegt energie toe aan het systeem', 'b maakt de veer stijver, waardoor de massa sneller gaat trillen', 'Fw is altijd nul'], a2: 0,
      fb1: [null, 'Een wrijvingskracht voegt geen energie toe.', 'Demping verandert vooral de amplitude.', 'Hij trilt nog steeds.'], fb2: [null, 'Het minteken zorgt dat hij tegenwerkt.', '<i>b</i> hoort bij de wrijving, niet bij de veer.', 'Alleen als <i>v</i> = 0 is.'],
      uitleg: 'De wrijvingskracht −<i>b</i>·<i>v</i> werkt tegen de beweging in. Er gaat energie verloren: een gedempte trilling.' },
    { id: 'u03', type: 'twee', v: `Een model van een satelliet geeft een baan die bij elke omloop een beetje groter wordt, terwijl het een cirkelbaan zou moeten zijn.<br><b>Wat kun je het best doen?</b>`, o1: ['dt kleiner maken', 'De massa van de aarde groter maken', 'Een stopvoorwaarde toevoegen', 'G weglaten'], a1: 0,
      o2: ['De fout per stap is dan kleiner', 'Dan trekt de aarde harder', 'Dan stopt het model eerder', 'G is niet nodig in een model'], a2: 0,
      fb1: [null, 'Dan klopt de natuurkunde niet meer.', 'Dat verandert niets aan de vorm van de baan.', 'Zonder <i>G</i> klopt de kracht niet.'], fb2: [null, 'De echte aarde verandert niet.', 'Eerder stoppen maakt de fout niet kleiner.', '<i>G</i> is wel nodig.'],
      uitleg: 'Het groeien van de baan is een rekenfout die zich per stap opstapelt. Met een kleinere <i>dt</i> wordt die fout kleiner.' }
  ]},

  { id: 'gevorderd', naam: 'Zelf modelleren', ic: '🛠️', info: 'Een model van een trilling of afkoeling laten lopen en een uitkomst bepalen.',
    templates: [
    { id: 'g-T', titel: 'Trillingstijd uit het model', punten: 3, gen(H) {
        const m = H.kies([0.25, 0.40, 0.60, 1.0]), C = H.kies([15, 25, 40]);
        const R = `F = -C*u\na = F/m\nv = v + a*dt\nu = u + v*dt\nt = t + dt\n…`, S = `t = 0\nu = 0,10\nv = 0\nm = ${mt(m)}\nC = ${C}\ndt = 0,0001`;
        const T = 2 * Math.PI * Math.sqrt(m / C);
        return { tekst: `Een blokje (${mt(m)} kg) hangt aan een veer met <i>C</i> = ${C} N m⁻¹. Het wordt 10 cm uitgetrokken en losgelaten.<br>Regel 6 moet de stopvoorwaarde worden: laat het model stoppen zodra het blokje in de andere uiterste stand omkeert (dan wordt <i>v</i> positief). Laat het model lopen.<br>Bepaal de trillingstijd.`, fig: omg({ titel: 'Massa-veersysteem', regels: R, start: S, x: 't', y: ['u'], eenheden: { t: 's', u: 'm', v: 'm s⁻¹' } }), antw: T, dim: 't', sig: 2, eenheid: 's',
          uitleg: `<p>Regel 6: <code>Als v &gt; 0 Dan Stop EindAls</code>. Het blokje gaat van de ene uiterste stand naar de andere: dat is een halve trilling. Het model stopt op <i>t</i> = ${g(T / 2, 3)} s, dus <i>T</i> = 2 × ${g(T / 2, 3)} = {{ANTW}}. Dat klopt met <i>T</i> = 2π√(<i>m</i>/<i>C</i>).</p>`,
          valk: [[T / 2, 'Dat is een halve trilling.'], [2 * Math.PI * m / C, 'Vergeet de wortel niet.']] }; } },
    { id: 'g-koffie', titel: 'Wanneer is de koffie drinkbaar?', punten: 3, gen(H) {
        const T0 = H.kies([80, 85, 90]), Td = H.kies([55, 60]), c = H.kies([0.0010, 0.0012, 0.0015]);
        const R = `dT = -c*(T - Tomg)*dt\nT = T + dT\nt = t + dt\n…`, S = `t = 0\nT = ${T0}\nTomg = 20\nc = ${mt(c)}\ndt = 1`;
        const r = draai(R.replace('…', `Als T < ${Td} Dan Stop EindAls`), S);
        return { tekst: `Koffie van ${T0} °C koelt af in een kamer van 20 °C. Je wilt weten wanneer de koffie ${Td} °C is.<br>Maak regel 4 (de stopvoorwaarde) en laat het model lopen. Na hoeveel <b>seconden</b> is de koffie ${Td} °C?`, fig: omg({ titel: 'Afkoelende koffie', regels: R, start: S, x: 't', y: ['T'], eenheden: { t: 's', T: '°C' } }), antw: r.eind.t, dim: 't', sig: 2, eenheid: 's',
          uitleg: `<p>Regel 4: <code>Als T &lt; ${Td} Dan Stop EindAls</code>. Het model stopt op <i>t</i> = {{ANTW}} (${g(r.eind.t / 60, 2)} min).</p>`,
          valk: [[r.eind.t / 60, 'Geef het antwoord in seconden.']] }; } }
  ]}
  ]
});
})();
