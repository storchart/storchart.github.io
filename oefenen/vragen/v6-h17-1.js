/* Individueel oefenen – VWO 6 · H17 Modelleren · Les 1 Stap voor stap rekenen
   H17 heeft een eigen inrichting (keuze Sjoerd, 17 dec 2026): tabs Uitleg / CE-modellen / Zelf bouwen / Oefenen.
   Dit zijn de oefensets van de tab Oefenen. De uitleg staat in oefenen/modelleren/inhoud.js (tab Uitleg, les 1).
   Dit bestand definieert ook window.V6H17 (hulpfuncties) voor de andere H17-bestanden: laad het als eerste van H17,
   ná oefenen/modelleren/model.js (window.MODEL rekent de modellen door). */
window.OEFENSETS = window.OEFENSETS || {};
window.V6H17 = (function () {
  const M = () => window.MODEL;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  /* getal → tekst voor in een model (decimale komma, E-notatie) */
  const mt = x => String(+(+x).toPrecision(6)).replace('e+', 'E').replace('e', 'E').replace('.', ',');
  /* getal → tekst in de uitleg (komma, minteken) */
  const k = (x, d) => x.toFixed(d).replace('.', ',').replace('-', '−');
  const g = (x, s) => M().getal(x, s || 3);
  /* statische weergave van een model (twee kolommen, regelnummers) — werkt ook zonder model.js */
  function lijst(regels, start, o) {
    o = o || {};
    const kol = (kop, t) => `<div style="flex:1;min-width:210px"><div style="font-size:12px;opacity:.75;margin-bottom:3px">${kop}</div><pre style="margin:0;padding:8px 10px;background:#0d1117;color:#e6edf3;border:1px solid #30363d;border-radius:8px;font:13px/1.55 ui-monospace,Menlo,Consolas,monospace;white-space:pre;overflow-x:auto">${t.split('\n').map((r, i) => `<span style="opacity:.45">${String(i + 1).padStart(2)}</span>  ${esc(r)}`).join('\n')}</pre></div>`;
    return `<div style="display:flex;gap:12px;flex-wrap:wrap;margin:6px 0">${kol(o.kop1 || 'Modelregels', regels)}${start != null ? kol(o.kop2 || 'Startwaarden', start) : ''}</div>`;
  }
  const draai = (r, s, o) => { const x = M().draai(r, s, o); if (x.fout) throw new Error('H17-model: ' + (x.fout.message || x.fout)); return x; };
  /* een werkende modelleeromgeving in een vraag (figuur) */
  const omg = cfg => M().html(Object.assign({ stap: true }, cfg));
  /* tabel van de eerste iteraties (voor uitleg) */
  function tabel(r, namen, n, d) {
    let h = `<table style="border-collapse:collapse;margin:4px 0;font-size:14px"><tr><th style="padding:2px 10px;border-bottom:1px solid #555">iteratie</th>${namen.map(x => `<th style="padding:2px 10px;border-bottom:1px solid #555"><i>${x}</i></th>`).join('')}</tr>`;
    for (let i = 0; i <= Math.min(n, r.n - 1); i++) h += `<tr><td style="padding:2px 10px;text-align:center">${i === 0 ? 'start' : i}</td>${namen.map(x => `<td style="padding:2px 10px;text-align:right">${r.kol[x][i] == null ? '' : g(r.kol[x][i], d || 4)}</td>`).join('')}</tr>`;
    return h + '</table>';
  }
  /* valkuilen die (bijna) samenvallen met het antwoord weghalen */
  function schoon(par) {
    const wrap = t => { if (t._schoon) return; const gen = t.gen; t._schoon = true;
      t.gen = function (H) { const r = gen.call(this, H); if (r && r.valk && isFinite(r.antw)) r.valk = r.valk.filter(v => isFinite(v[0]) && Math.abs(v[0] - r.antw) > 0.04 * Math.abs(r.antw)); return r; }; };
    (par.sets || []).forEach(st => (st.templates || []).forEach(wrap));
    (par.combi || []).forEach(wrap);
    return par;
  }
  const LEES = 'Laat het model lopen. De uitkomst lees je af bij <b>Eindwaarden</b> of in de <b>Tabel</b>.';
  return { esc, mt, k, g, lijst, draai, omg, tabel, schoon, LEES };
})();

(function () {
const V = window.V6H17, { mt, k, g, lijst, draai, omg, tabel, LEES } = V;

window.OEFENSETS['v6h17-1'] = V.schoon({
  titel: 'Les 1 · Stap voor stap rekenen',
  boek: 'tab Uitleg, les 1 (en Polaris vwo 6, §17.2)',
  sets: [

  /* ═══════════ 1 · BEGRIPPEN ═══════════ */
  { id: 'theorie', naam: 'Begrippen', ic: '📖', info: 'Numeriek model, startwaarden, modelregels, iteratie, tijdstap dt en de betekenis van "=" in een modelregel.',
    items: [
    { id: 't01', v: 'Waarom gebruik je een numeriek model in plaats van een formule als <i>x</i> = ½<i>at</i>²?', o: ['Omdat de versnelling niet constant is, zodat er geen eenvoudige formule bestaat', 'Omdat een model altijd nauwkeuriger is dan een formule, ook bij constante versnelling', 'Omdat je met een model geen eenheden nodig hebt', 'Omdat een formule alleen werkt bij een beweging omhoog en niet bij een val'], a: 0, fb: [null, 'Bij een constante versnelling is de formule juist exact; het model is dan een benadering.', 'Ook in een model hebben grootheden eenheden.', 'De formule werkt in elke richting, maar alleen bij een constante versnelling.'], uitleg: 'Formules als <i>x</i> = ½<i>at</i>² gelden alleen bij een constante versnelling. Verandert de versnelling (luchtweerstand, een raket die lichter wordt), dan rekent een numeriek model in kleine stapjes de beweging door.' },
    { id: 't02', v: 'Wat zijn <b>startwaarden</b>?', o: ['Waarden die één keer aan het begin worden ingelezen: beginwaarden en constanten', 'Waarden die in elke iteratie opnieuw worden uitgerekend en daarna opgeslagen', 'De uitkomsten aan het eind van het model', 'Waarden die het model na de eerste iteratie heeft berekend: de eerste uitkomsten'], a: 0, fb: [null, 'Dat zijn de modelregels.', 'Dat zijn de eindwaarden.', 'De eerste iteratie gebruikt de startwaarden, maar berekent zelf nieuwe waarden.'], uitleg: 'Startwaarden worden één keer ingelezen: de beginwaarden (zoals <i>t</i> = 0, <i>v</i> = 0) en de constanten (zoals <i>m</i>, <i>g</i>, <i>dt</i>).' },
    { id: 't03', v: 'Wat zijn <b>modelregels</b>?', o: ['Regels die steeds opnieuw van boven naar beneden worden uitgevoerd', 'Regels die alleen één keer aan het begin van het model worden uitgevoerd', 'De natuurkundige wetten die bij het model horen', 'Regels die vastleggen hoe de grafiek met de uitkomsten wordt getekend'], a: 0, fb: [null, 'Dat zijn de startwaarden.', 'De modelregels gebruiken die wetten wel, maar het zijn rekenopdrachten.', 'De grafiek wordt getekend uit de uitkomsten.'], uitleg: 'Modelregels worden in elke stap opnieuw uitgevoerd, van boven naar beneden.' },
    { id: 't04', v: 'Wat is één <b>iteratie</b>?', o: ['Eén keer alle modelregels uitvoeren', 'Eén modelregel uitvoeren', 'Het inlezen van de startwaarden', 'Het hele model van begin tot eind laten lopen'], a: 0, fb: [null, 'Eén iteratie is alle regels één keer.', 'Dat gebeurt maar één keer, vóór de eerste iteratie.', 'Dat zijn alle iteraties samen.'], uitleg: 'Eén iteratie is één keer alle modelregels van boven naar beneden uitvoeren. Bij een tijdmodel schuift de klok dan één stapje <i>dt</i> op.' },
    { id: 't05', v: 'Wat betekent het "="-teken in de modelregel <code>v = v + a*dt</code>?', o: ['"wordt": de nieuwe v wordt de oude v plus a·dt', '"is gelijk aan", zoals in een vergelijking', '"ongeveer gelijk aan"', '"is kleiner dan"'], a: 0, fb: [null, 'Als vergelijking zou er volgen dat a·dt = 0. Het is een opdracht.', 'Het is een opdracht, geen benadering.', 'Dat is het teken &lt;.'], uitleg: 'In een modelregel betekent "=" "wordt". Links staat de nieuwe waarde, rechts wordt met de oude waarde gerekend.' },
    { id: 't06', v: 'Wat stelt <i>dt</i> voor in een model?', o: ['De tijdstap: hoeveel de tijd in één iteratie toeneemt', 'De totale tijd: hoelang de beweging in het echt duurt', 'De verandering van de snelheid in één iteratie', 'De tijd tot het model stopt'], a: 0, fb: [null, 'De totale tijd is de eindwaarde van <i>t</i>.', 'Dat is <i>dv</i> = <i>a</i>·<i>dt</i>.', 'Die volgt uit de stopvoorwaarde.'], uitleg: '<i>dt</i> is de tijdstap: in elke iteratie gaat de klok <i>dt</i> verder (<code>t = t + dt</code>).' },
    { id: 't07', v: 'Wat gebeurt er als je <i>dt</i> kleiner maakt?', o: ['Het model wordt nauwkeuriger, maar heeft meer iteraties nodig', 'Het model wordt minder nauwkeurig, maar is wel sneller klaar', 'Het model stopt eerder, want er passen minder stappen in', 'De eindwaarden veranderen helemaal niet'], a: 0, fb: [null, 'Kleinere stapjes zijn juist nauwkeuriger.', 'De eindtijd hangt af van de natuurkunde, niet van <i>dt</i>.', 'De uitkomsten veranderen iets: ze komen dichter bij de echte waarde.'], uitleg: 'Binnen één stapje <i>dt</i> doet het model alsof alles constant is. Hoe kleiner <i>dt</i>, hoe kleiner die fout. Maar er zijn dan meer iteraties nodig.' },
    { id: 't08', v: 'Welke modelregel zorgt ervoor dat de klok in een tijdmodel loopt?', o: ['<code>t = t + dt</code>', '<code>dt = dt + t</code>', '<code>t = dt</code>', '<code>t = 0</code>'], a: 0, fb: [null, 'De tijdstap blijft gelijk; de tijd neemt toe.', 'Dan zou <i>t</i> steeds gelijk blijven aan één stapje.', 'Dat is een startwaarde.'], uitleg: 'Met <code>t = t + dt</code> wordt in elke iteratie de tijd een stapje <i>dt</i> groter.' },
    { id: 't09', v: 'Een grootheid wordt in modelregel 3 gebruikt, maar heeft geen startwaarde en wordt in regel 1 en 2 niet berekend. Wat gebeurt er?', o: ['Het model kan niet rekenen: de grootheid heeft nog geen waarde', 'Het model neemt voor die grootheid automatisch de waarde 0 en rekent door', 'Het model slaat regel 3 over en gaat verder met de volgende regel', 'Het model rekent de grootheid zelf uit'], a: 0, fb: [null, 'Een model vult niets zelf in.', 'Een model voert alle regels uit.', 'Een model rekent alleen wat er staat.'], uitleg: 'Elke grootheid die rechts van "=" staat, moet al een waarde hebben: een startwaarde, of hij is in een eerdere modelregel berekend.' },
    { id: 't10', v: 'In een model staat geen enkele modelregel waarin <i>v</i> verandert. Wat weet je dan over <i>v</i>?', o: ['<i>v</i> is constant: hij houdt zijn startwaarde', '<i>v</i> is nul: het voorwerp staat steeds stil', '<i>v</i> neemt gelijkmatig toe vanaf de startwaarde', 'Dat kun je niet weten'], a: 0, fb: [null, '<i>v</i> houdt zijn startwaarde, en die hoeft niet nul te zijn.', 'Daarvoor zou een regel als <code>v = v + a*dt</code> nodig zijn.', 'Je kunt het wel weten: zonder regel blijft de waarde gelijk.'], uitleg: 'Wordt een grootheid in geen enkele modelregel veranderd, dan houdt hij zijn startwaarde (zoals de snelheid in de Ruimtelift-opgave).' },
    { id: 't11', v: 'Doet de volgorde van de modelregels ertoe?', o: ['Ja: een regel rekent met de waarden die op dat moment bekend zijn', 'Nee: de computer voert alle regels tegelijk uit', 'Nee, alleen de startwaarden moeten in de goede volgorde staan', 'Alleen als er een Als … Dan in het model staat'], a: 0, fb: [null, 'De regels worden één voor één, van boven naar beneden, uitgevoerd.', 'Startwaarden worden ook van boven naar beneden gelezen, maar het geldt juist voor de modelregels.', 'Het geldt voor elk model.'], uitleg: 'De regels worden van boven naar beneden uitgevoerd. Staat <code>x = x + v*dt</code> vóór <code>v = v + a*dt</code>, dan rekent het model met de oude <i>v</i>; staat hij erna, dan met de nieuwe.' }
  ]},

  /* ═══════════ 2 · DOORREKENEN ═══════════ */
  { id: 'basis', naam: 'Doorrekenen', ic: '🧮', info: 'Een paar iteraties met de hand doorrekenen, zoals het model het doet. Daarna weet je precies wat een model doet.',
    templates: [
    { id: 'b-xn', titel: 'Auto trekt op: x na een paar iteraties', gen(H) {
        const a = H.kies([1.5, 2.0, 2.5, 3.0, 4.0]), dt = H.kies([0.5, 1.0, 0.2]), n = H.int(3, 4);
        const R = `v = v + a*dt\nx = x + v*dt\nt = t + dt`, S = `t = 0\nx = 0\nv = 0\na = ${mt(a)}\ndt = ${mt(dt)}`, r = draai(R + `\nAls t > ${mt(n * dt - dt / 2)} Dan Stop EindAls`, S);
        const x = r.kol.x[n];
        return { tekst: `Een auto trekt op vanuit stilstand. Hieronder staat het model.${lijst(R, S)}Reken met de hand ${n} iteraties door, precies zoals het model het doet.<br>Bereken <i>x</i> na ${n} iteraties.`, antw: x, dim: 'L', sig: 3, eenheid: 'm',
          uitleg: `<p>Per iteratie eerst de nieuwe <i>v</i>, dan rekent regel 2 met die <b>nieuwe</b> <i>v</i>:</p>${tabel(r, ['t', 'v', 'x'], n)}<p>Na ${n} iteraties is <i>x</i> = {{ANTW}}. (Met de formule ½<i>at</i>² zou je ${g(0.5 * a * (n * dt) ** 2, 3)} m vinden: het model wijkt af door de grote <i>dt</i>.)</p>`,
          valk: [[0.5 * a * (n * dt) ** 2, 'Je gebruikte de formule ½<i>at</i>². Het model rekent anders: in regel 2 gebruikt het de nieuwe <i>v</i> voor het hele stapje.'], [r.kol.x[n - 1], `Dat is <i>x</i> na ${n - 1} iteraties.`]] }; } },
    { id: 'b-vn', titel: 'Snelheid na een aantal iteraties', gen(H) {
        const v0 = H.kies([2, 4, 5, 8, 10]), a = H.kies([0.5, 1.2, 1.5, 2.5, -0.5]), dt = H.kies([0.1, 0.2, 0.5]), n = H.kies([20, 25, 40, 50]);
        const v = v0 + n * a * dt;
        return { tekst: `In een model staan onder andere de modelregels <code>v = v + a*dt</code> en <code>t = t + dt</code>. De startwaarden zijn <i>v</i> = ${mt(v0)} m s⁻¹, <i>a</i> = ${mt(a)} m s⁻² en <i>dt</i> = ${mt(dt)} s. <i>a</i> verandert niet.<br>Bereken <i>v</i> na ${n} iteraties.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          uitleg: `<p>Elke iteratie komt er <i>a</i>·<i>dt</i> = ${mt(a)} × ${mt(dt)} = ${mt(a * dt)} m s⁻¹ bij.</p><p><i>v</i> = ${mt(v0)} + ${n} × ${mt(a * dt)} = {{ANTW}}</p>`,
          valk: [[v0 + a * dt, 'Dat is na één iteratie.'], [n * a * dt, 'Vergeet de startwaarde van <i>v</i> niet.']] }; } },
    { id: 'b-nit', titel: 'Aantal iteraties', gen(H) {
        const T = H.kies([5, 8, 12, 20, 30, 45]), dt = H.kies([0.01, 0.02, 0.05, 0.001]);
        return { tekst: `Een model rekent een beweging door van <i>t</i> = 0 tot <i>t</i> = ${T} s met een tijdstap <i>dt</i> = ${mt(dt)} s.<br>Bereken hoeveel iteraties het model daarvoor uitvoert.`, antw: T / dt, dim: '-', sig: 2,
          uitleg: `<p>Elke iteratie gaat de tijd <i>dt</i> verder. Aantal iteraties = ${T} / ${mt(dt)} = {{ANTW}}.</p>`,
          valk: [[T * dt, 'Deel de tijd door de tijdstap.']] }; } },
    { id: 'b-omgekeerd', titel: 'Regels in een andere volgorde', gen(H) {
        const a = H.kies([2.0, 3.0, 4.0]), dt = H.kies([0.5, 1.0]), n = 3;
        const R = `x = x + v*dt\nv = v + a*dt\nt = t + dt`, S = `t = 0\nx = 0\nv = 0\na = ${mt(a)}\ndt = ${mt(dt)}`, r = draai(R + `\nAls t > ${mt(n * dt - dt / 2)} Dan Stop EindAls`, S);
        const goed = draai(`v = v + a*dt\nx = x + v*dt\nt = t + dt\nAls t > ${mt(n * dt - dt / 2)} Dan Stop EindAls`, S);
        return { tekst: `In dit model staat de regel voor <i>x</i> vóór de regel voor <i>v</i>.${lijst(R, S)}Bereken <i>x</i> na ${n} iteraties.`, antw: r.kol.x[n], dim: 'L', sig: 3, eenheid: 'm',
          uitleg: `<p>Regel 1 rekent nu met de <b>oude</b> <i>v</i> (van vóór regel 2):</p>${tabel(r, ['t', 'x', 'v'], n)}<p>Na ${n} iteraties is <i>x</i> = {{ANTW}}. In de gewone volgorde zou het ${g(goed.kol.x[n], 3)} m zijn: de volgorde doet ertoe.</p>`,
          valk: [[goed.kol.x[n], 'Let op de volgorde: regel 1 gebruikt de oude <i>v</i>.'], [0.5 * a * (n * dt) ** 2, 'Reken zoals het model, niet met de formule.']] }; } }
  ]},

  /* ═══════════ 3 · MODEL LEZEN ═══════════ */
  { id: 'uitleg', naam: 'Model lezen', ic: '💡', info: 'Een model lezen en voorspellen wat het doet: startwaarden of modelregels, de rol van dt en de volgorde.',
    items: [
    { id: 'u01', type: 'twee', v: `Een leerling maakt een model van een vallende steen.${lijst('v = v + g*dt\nh = h - v*dt\nt = t + dt', 't = 0\nh = 20\nv = 0\ng = 9,81\ndt = 0,01')}<b>Hij maakt <i>dt</i> tien keer zo klein. Wat gebeurt er met de valtijd die het model geeft?</b>`, o1: ['Die verandert bijna niet', 'Die wordt tien keer zo klein', 'Die wordt tien keer zo groot', 'Die wordt nul'], a1: 0,
      o2: ['<i>dt</i> is alleen de stapgrootte; de natuurkunde verandert niet', 'Elke iteratie duurt korter, dus de val ook', 'Er zijn tien keer zo veel iteraties nodig, dus de val duurt langer', 'Met een kleine <i>dt</i> beweegt de steen niet'], a2: 0,
      fb1: [null, 'De steen valt even snel; alleen de stapjes worden kleiner.', 'Er zijn wel meer stapjes, maar elk stapje is korter.', 'De steen valt nog steeds 20 m.'], fb2: [null, 'Er zijn meer, maar kortere stapjes.', 'Meer iteraties, maar elke iteratie is ook korter: de tijd blijft gelijk.', 'Ook kleine stapjes tellen op.'],
      uitleg: 'Met een kleinere <i>dt</i> rekent het model nauwkeuriger, maar de steen valt even snel: de valtijd verandert alleen een heel klein beetje (hij komt dichter bij de echte waarde).' },
    { id: 'u02', type: 'twee', v: `Bekijk dit model.${lijst('v = v + a*dt\nx = x + v*dt', 'x = 0\nv = 0\na = 2\ndt = 0,1')}<b>Je wilt een (<i>x</i>,<i>t</i>)-grafiek. Kan dat met dit model?</b>`, o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Er staat geen regel t = t + dt en geen startwaarde voor t', 'De versnelling is constant, dus is er geen (<i>x</i>,<i>t</i>)-grafiek te maken', 'Er staat geen stopvoorwaarde in, dus het model geeft niets', 'dt is te groot'], a2: 0,
      fb1: [null, 'Kijk welke grootheden er in het model voorkomen.'], fb2: [null, 'Ook bij constante <i>a</i> kun je een (<i>x</i>,<i>t</i>)-grafiek maken.', 'Een stopvoorwaarde is handig, maar dat is niet waarom de grafiek niet kan.', 'Ook met een grote <i>dt</i> kun je een grafiek maken.'],
      uitleg: 'In het model komt <i>t</i> niet voor. Voeg de startwaarde <code>t = 0</code> en de modelregel <code>t = t + dt</code> toe; dan kun je <i>x</i> tegen <i>t</i> uitzetten.' },
    { id: 'u03', type: 'twee', v: `In een model staat de regel <code>m = 1200</code> bij de modelregels in plaats van bij de startwaarden.<br><b>Maakt dat uit voor de uitkomst?</b>`, o1: ['Nee', 'Ja, het model geeft een andere uitkomst', 'Ja, het model geeft een foutmelding'], a1: 0,
      o2: ['m krijgt elke iteratie opnieuw dezelfde waarde', 'm wordt dan elke iteratie 1200 groter', 'Een constante mag niet bij de modelregels staan', 'Het model weet dan niet wat m is'], a2: 0,
      fb1: [null, 'Wat doet de regel in elke iteratie?', 'Het model kan de regel gewoon uitvoeren.'], fb2: [null, 'Er staat geen <i>m</i> + … : de waarde wordt alleen opnieuw ingesteld.', 'Het mag wel; het is alleen onnodig werk.', 'De regel geeft <i>m</i> juist een waarde.'],
      uitleg: 'De regel zet <i>m</i> elke iteratie op 1200. Dat geeft dezelfde uitkomst, maar het hoort bij de startwaarden: daar wordt hij één keer ingelezen. Let op: als <i>m</i> in het model moet veranderen (een raket verbruikt brandstof), mag de regel <code>m = …</code> met een vaste waarde juist niet bij de modelregels staan.' },
    { id: 'u04', type: 'twee', v: `Een model van een optrekkende auto gebruikt <i>dt</i> = 1,0 s. De versnelling is constant. Na 3,0 s geeft het model <i>x</i> = 12 m, terwijl de formule ½<i>at</i>² 9,0 m geeft.<br><b>Hoe komt het model dichter bij 9,0 m?</b>`, o1: ['Door dt kleiner te maken', 'Door dt groter te maken', 'Door de startwaarde van x te veranderen', 'Dat kan niet'], a1: 0,
      o2: ['Binnen een stapje doet het model alsof v constant is; dat klopt beter als het stapje klein is', 'Met een grotere dt zijn er minder stapjes en dus minder afrondingsfouten in de uitkomst', 'Het model en de formule beschrijven een andere beweging', 'De formule ½<i>at</i>² klopt niet als je de beweging ook met een numeriek model uitrekent'], a2: 0,
      fb1: [null, 'Grotere stapjes geven een grotere fout.', 'De startwaarde is goed: de auto begint bij <i>x</i> = 0.', 'Het kan wel.'], fb2: [null, 'Het probleem zit in de grootte van de stapjes, niet in afronden.', 'Het is dezelfde beweging; het model benadert hem.', 'De formule is exact bij constante <i>a</i>.'],
      uitleg: 'Het model neemt per stapje de (nieuwe) snelheid als constant. Bij een grote <i>dt</i> geeft dat een te grote verplaatsing. Met <i>dt</i> = 0,01 s is het verschil met de formule heel klein.' },
    { id: 'u05', v: `Welke regel hoort bij de <b>startwaarden</b>, en niet bij de modelregels?`, o: ['<code>g = 9,81</code>', '<code>v = v + a*dt</code>', '<code>Fres = Fz - Fw</code>', '<code>t = t + dt</code>'], a: 0, fb: [null, 'Deze regel moet elke iteratie opnieuw: <i>v</i> verandert.', 'Als <i>F</i><sub>w</sub> verandert, moet <i>F</i><sub>res</sub> elke iteratie opnieuw.', 'De klok moet elke iteratie verder.'], uitleg: '<i>g</i> is een constante: die lees je één keer in bij de startwaarden. Regels waarin iets verandert, staan bij de modelregels.' }
  ]},

  /* ═══════════ 4 · ZELF MODELLEREN ═══════════ */
  { id: 'gevorderd', naam: 'Zelf modelleren', ic: '🛠️', info: 'Je werkt met een echt model: je laat het lopen, past het aan en leest de uitkomst af.',
    templates: [
    { id: 'g-dt', titel: 'Kleinere tijdstap', punten: 2, gen(H) {
        const a = H.kies([1.5, 2.0, 2.5, 3.0]), T = H.kies([4, 5, 6, 8]);
        const R = `v = v + a*dt\nx = x + v*dt\nt = t + dt\nAls t > ${T} - dt/2 Dan Stop EindAls`, S = `t = 0\nx = 0\nv = 0\na = ${mt(a)}\ndt = 1`;
        const r = draai(R, S.replace('dt = 1', 'dt = 0,001'));
        return { tekst: `Hieronder staat een model van een auto die optrekt met een constante versnelling. Het model stopt op <i>t</i> = ${T} s.<br>De tijdstap is nu 1 s. Verander <i>dt</i> in 0,001 s en laat het model lopen.<br>Hoe groot is <i>x</i> aan het eind?`, fig: omg({ titel: 'Auto trekt op', regels: R, start: S, x: 't', y: ['x'], eenheden: { t: 's', x: 'm', v: 'm s⁻¹' } }), antw: r.eind.x, dim: 'L', sig: 3, eenheid: 'm',
          uitleg: `<p>Met <i>dt</i> = 0,001 s geeft het model <i>x</i> = {{ANTW}}. Dat is bijna gelijk aan ½<i>at</i>² = ½ × ${mt(a)} × ${T}² = ${g(0.5 * a * T * T, 3)} m. Met <i>dt</i> = 1 s gaf het model ${g(draai(R, S).eind.x, 3)} m.</p>`,
          valk: [[draai(R, S).eind.x, 'Dat is de uitkomst met <i>dt</i> = 1 s. Verander de startwaarde van <i>dt</i>.']] }; } },
    { id: 'g-regel', titel: 'Een regel aanvullen', punten: 3, gen(H) {
        const v0 = H.kies([12, 15, 18, 20, 25]), a = H.kies([-1.5, -2.0, -2.5, -3.0]), T = H.kies([3, 4, 5]);
        const R = `v = v + a*dt\n…\nt = t + dt\nAls t > ${T} Dan Stop EindAls`, S = `t = 0\nx = 0\nv = ${v0}\na = ${mt(a)}\ndt = 0,01`;
        const r = draai(R.replace('…', 'x = x + v*dt'), S);
        return { tekst: `Een auto remt af vanaf ${v0} m s⁻¹ met een constante vertraging. In het model hieronder ontbreekt regel 2: de regel waarmee de afgelegde afstand <i>x</i> wordt berekend.<br>Vul regel 2 aan en laat het model lopen.<br>Hoeveel meter heeft de auto afgelegd als het model stopt?`, fig: omg({ titel: 'Auto remt', regels: R, start: S, x: 't', y: ['v'], eenheden: { t: 's', x: 'm', v: 'm s⁻¹' } }), antw: r.eind.x, dim: 'L', sig: 3, eenheid: 'm',
          uitleg: `<p>Regel 2 is <code>x = x + v*dt</code>: in elk stapje komt er <i>v</i>·<i>dt</i> bij. Het model geeft dan <i>x</i> = {{ANTW}}.</p><p>Controle met de formule: <i>x</i> = <i>v</i><sub>0</sub><i>t</i> + ½<i>at</i>² ≈ ${g(v0 * r.eind.t + 0.5 * a * r.eind.t ** 2, 3)} m.</p>`,
          valk: [[v0 * T, 'De auto remt: de snelheid neemt af.']] }; } }
  ]}
  ]
});
})();
