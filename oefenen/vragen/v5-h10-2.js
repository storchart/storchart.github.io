/* Individueel oefenen – VWO 5 · H10 Magnetische velden · §10.2 Elektromagneten
   Bron: Polaris natuurkunde vwo 5, blz. 138–143, opgaven 12–21. Gebruikt window.V5H10 (v5-h10-1.js).
   B = μ₀I/(2πr) en B = μ₀NI/l staan alleen in de opgaven: in het rekenwerk staat de formule in de vraag (voorstel 9 dec 2026). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const D = window.V5H10, MU0 = D.MU0;
const FD = '<i>B</i> = μ₀·<i>I</i>/(2π<i>r</i>)', FS = '<i>B</i> = μ₀·<i>N</i>·<i>I</i>/<i>l</i>';
const draadTxt = `Voor de magnetische inductie rond een lange rechte stroomdraad geldt ${FD}, met <i>r</i> de afstand tot de draad. Zoek μ₀ op in BiNaS tabel 7A.`;
const spoelTxt = `Voor de magnetische inductie in een lange spoel geldt ${FS}, met <i>N</i> het aantal windingen en <i>l</i> de lengte van de spoel. Zoek μ₀ op in BiNaS tabel 7A.`;

window.OEFENSETS['v5h10-2'] = {
  titel: '§10.2 Elektromagneten',
  boek: 'Polaris vwo 5, §10.2 (blz. 138–139)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'De spoel als magneet, waar de sterkte van afhangt, rechterhandregel bij spoel en stroomdraad, homogeen en inhomogeen veld, kruisje en punt.',
    items: [
    { id: 't01', v: 'Wat is een elektromagneet?', o: ['Een spoel waar een elektrische stroom doorheen gaat', 'Een draaiende magneet die in een spoel stroom opwekt', 'Een blijvende magneet die van zacht ijzer is gemaakt', 'Een geladen stuk metaal'], a: 0, uitleg: 'Een spoel waar stroom door gaat, meestal om een ijzeren kern.' },
    { id: 't02', v: 'Wat is een voordeel van een elektromagneet ten opzichte van een permanente magneet?', o: ['Je kunt hem aan- en uitzetten en de sterkte variëren', 'Hij blijft werken als de stroom wordt uitgeschakeld', 'Hij heeft geen polen', 'Hij trekt ook andere metalen aan, zoals aluminium'], a: 0, uitleg: 'Aan/uit en regelbare sterkte, zoals bij de kraan die oud ijzer optilt.' },
    { id: 't03', v: 'Hoe kun je de magnetische inductie in een spoel groter maken?', o: ['Meer windingen per cm, grotere stroom of een ijzeren kern', 'Een dikkere draad met minder windingen', 'De spoel langer maken met hetzelfde aantal windingen', 'De stroom kleiner maken'], a: 0, fb: [null, 'Minder windingen per cm geeft een zwakker veld.', 'Langer bij hetzelfde aantal windingen maakt het veld juist zwakker.', 'Andersom.'], uitleg: 'Meer windingen per cm, grotere stroomsterkte, kortere spoel (bij hetzelfde aantal windingen) en een ijzeren kern.' },
    { id: 't04', v: 'Een spoel wordt twee keer zo lang gemaakt, met hetzelfde aantal windingen en dezelfde stroom. Wat gebeurt er met de magnetische inductie?', o: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk', 'Die wordt nul'], a: 0, uitleg: 'Hoe korter de spoel met hetzelfde aantal windingen, hoe groter <i>B</i>. Langer dus kleiner.' },
    { id: 't05', v: 'Wat doet een ijzeren kern in een spoel?', o: ['Die vergroot de magnetische inductie', 'Die verkleint de magnetische inductie', 'Die verandert de richting van het veld', 'Die heeft geen invloed'], a: 0, uitleg: 'De kern wordt door influentie zelf een magneet en versterkt het veld.' },
    { id: 't06', v: 'Hoe groot is de magnetische inductie van een gewone permanente magneet meestal?', o: ['Minder dan 1 T', 'Enkele tientallen tesla', 'Ongeveer 4,8·10⁻⁵ T', 'Meer dan 100 T'], a: 0, fb: [null, 'Dat halen alleen de sterkste elektromagneten.', 'Dat is het aardveld.', 'Nee.'], uitleg: 'Meestal minder dan 1 T; de sterkste elektromagneten halen enkele tientallen tesla.' },
    { id: 't07', v: 'Wat geven je vingers en je duim aan bij de rechterhandregel voor een <b>spoel</b>?', o: ['Vingers: draairichting van de stroom; duim: richting van het veld in de spoel', 'Vingers: richting van het veld; duim: richting van de stroom', 'Duim: richting van de kracht; vingers: richting van het veld', 'Vingers: richting van de noordpool; duim: richting van de zuidpool'], a: 0, fb: [null, 'Dat is de regel voor een rechte stroomdraad.', 'Dat lijkt op de linkerhandregel (§10.3).', 'Nee.'], uitleg: 'Spoel: krul je vingers mee met de stroom; je duim wijst de richting van het veld in de spoel aan.' },
    { id: 't08', v: 'Waar zit de noordpool van een elektromagneet?', o: ['Aan de kant waar de veldlijnen de spoel uitkomen', 'Aan de kant waar de veldlijnen de spoel ingaan', 'Altijd aan de kant van de pluspool', 'Altijd links'], a: 0, uitleg: 'Waar de veldlijnen uit de magneet komen, zit de noordpool.' },
    { id: 't09', v: 'Wat gebeurt er met de polen van een elektromagneet als je de stroomrichting omdraait?', o: ['De polen draaien om', 'De polen blijven gelijk', 'De elektromagneet verliest zijn polen', 'Hij krijgt twee noordpolen'], a: 0, uitleg: 'De richting van het veld hangt af van de draairichting van de stroom.' },
    { id: 't10', v: 'Wanneer noem je een magnetisch veld homogeen?', o: ['Als de veldlijnen evenwijdig lopen op gelijke afstand: het veld is overal even sterk', 'Als het veld nul is', 'Als de veldlijnen gebogen zijn en overal dezelfde kromming hebben, zoals rond een draad', 'Als de veldlijnen van de noordpool naar de zuidpool lopen, zoals bij een staafmagneet'], a: 0, uitleg: 'Homogeen = overal even sterk en dezelfde richting, zoals in een elektromagneet.' },
    { id: 't11', v: 'Waar is het veld van een elektromagneet homogeen?', o: ['Binnen in de spoel', 'Buiten de spoel', 'Overal', 'Nergens'], a: 0, uitleg: 'In de spoel lopen de veldlijnen evenwijdig; buiten de spoel is het veld inhomogeen.' },
    { id: 't12', v: 'Welke vorm hebben de veldlijnen rond een rechte stroomdraad?', o: ['Concentrische cirkels rond de draad', 'Rechte lijnen van de draad af', 'Lijnen evenwijdig aan de draad', 'Lijnen van de pluspool naar de minpool'], a: 0, uitleg: 'Cirkels met de draad als middelpunt.' },
    { id: 't13', v: 'Wat geven je duim en vingers aan bij de rechterhandregel voor een <b>rechte stroomdraad</b>?', o: ['Duim: richting van de stroom; vingers: draairichting van het veld', 'Duim: richting van het veld; vingers: richting van de stroom', 'Duim: richting van de kracht', 'Vingers: richting van de elektronen'], a: 0, fb: [null, 'Dat is de regel voor een spoel.', 'Dat is de linkerhandregel.', 'De stroomrichting is de richting van positieve lading.'], uitleg: 'Pak de draad met je rechterhand vast met je duim in de stroomrichting; je vingers geven de draairichting van het veld.' },
    { id: 't14', v: 'Hoe teken je een veldlijn of stroom die loodrecht het papier <b>in</b> gaat?', o: ['Met een kruisje ⊗ (de achterkant van een pijl)', 'Met een punt ⊙ (de voorkant van een pijl)', 'Met een pijl naar boven', 'Met een stippellijn'], a: 0, uitleg: 'Kruisje = het papier in (je ziet de veren van de pijl); punt = het papier uit (je ziet de punt).' },
    { id: 't15', v: 'Wat stelt een punt ⊙ in een tekening voor?', o: ['Een veldlijn of stroom die loodrecht het papier uit komt', 'Een veldlijn of stroom die loodrecht het papier in gaat', 'Een plek waar twee velden elkaar opheffen (veld nul)', 'Een noordpool'], a: 0, uitleg: 'Punt = de voorkant van een pijl die naar je toe komt: het papier uit.' },
    { id: 't16', v: 'Hoe verandert de magnetische inductie als je verder van een stroomdraad af gaat?', o: ['Die wordt kleiner', 'Die wordt groter', 'Die blijft gelijk', 'Die verandert van richting'], a: 0, uitleg: 'Verder van de draad liggen de veldlijnen verder uit elkaar: <i>B</i> wordt kleiner.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'B rond een stroomdraad en in een spoel (formule staat in de vraag, μ₀ in BiNaS tabel 7A), lengte van de draad van een spoel, en de rechterhandregel.',
    templates: [
    { id: 'b-draad', titel: 'B rond een stroomdraad', gen(H) {
        const I = H.n(1.0, 25, 2), r = H.n(1.0, 9.0, 2), B = MU0 * I.v / (2 * Math.PI * r.v * 1e-3);
        return { tekst: `${draadTxt}<br>Door een lange draad loopt een stroom van ${I.t} A.<br>Bereken de magnetische inductie op ${r.t} mm van de draad.`, antw: B, dim: 'Bm', sig: 2, eenheid: 'mT',
          valk: [[MU0 * I.v / (2 * Math.PI * r.v), 'Reken mm om naar m.'], [MU0 * I.v / (r.v * 1e-3), 'Vergeet 2π niet.']],
          uitleg: H.uitw([`<i>I</i> = ${I.t} A`, `<i>r</i> = ${r.t} mm = ${H.f(r.v * 1e-3, 2)} m`, 'μ₀ = 1,2566·10⁻⁶ H m⁻¹ (BiNaS 7A)'], '<i>B</i>', [`<i>B</i> = μ₀<i>I</i>/(2π<i>r</i>) = 1,2566·10⁻⁶ × ${I.t} / (2π × ${H.f(r.v * 1e-3, 2)}) = ${H.f(B, 3)} T`]) }; } },
    { id: 'b-draad-I', titel: 'Stroomsterkte uit B rond een draad', gen(H) {
        const B = H.n(0.10, 5.0, 2), r = H.n(1.0, 9.0, 2), I = B.v * 1e-3 * 2 * Math.PI * r.v * 1e-2 / MU0;
        return { tekst: `${draadTxt}<br>Op ${r.t} cm van een lange stroomdraad is de magnetische inductie ${B.t} mT.<br>Bereken de stroomsterkte in de draad.`, antw: I, dim: 'Ia', sig: 2, eenheid: 'A',
          valk: [[B.v * 2 * Math.PI * r.v / MU0, 'Reken mT om naar T en cm naar m.']],
          uitleg: H.uitw([`<i>B</i> = ${B.t} mT = ${H.f(B.v * 1e-3, 2)} T`, `<i>r</i> = ${r.t} cm = ${H.f(r.v * 1e-2, 2)} m`, 'μ₀ = 1,2566·10⁻⁶ H m⁻¹'], '<i>I</i>', [`<i>I</i> = 2π<i>rB</i>/μ₀ = 2π × ${H.f(r.v * 1e-2, 2)} × ${H.f(B.v * 1e-3, 2)} / 1,2566·10⁻⁶ = ${H.f(I, 3)} A`]) }; } },
    { id: 'b-spoel', titel: 'B in een lange spoel', gen(H) {
        const N = H.kies([200, 250, 300, 400, 500, 600, 800, 1000, 1200, 1500]), I = H.n(0.20, 4.0, 2), l = H.n(8.0, 30, 2), B = MU0 * N * I.v / (l.v * 1e-2);
        return { tekst: `${spoelTxt}<br>Een spoel van ${l.t} cm lang heeft ${N} windingen. Er loopt een stroom van ${I.t} A door.<br>Bereken de magnetische inductie in de spoel.`, antw: B, dim: 'Bm', sig: 2, eenheid: 'mT',
          valk: [[MU0 * N * I.v / l.v, 'Reken cm om naar m.'], [MU0 * I.v / (l.v * 1e-2), 'Vergeet het aantal windingen niet.']],
          uitleg: H.uitw([`<i>N</i> = ${N}, <i>I</i> = ${I.t} A`, `<i>l</i> = ${l.t} cm = ${H.f(l.v * 1e-2, 2)} m`, 'μ₀ = 1,2566·10⁻⁶ H m⁻¹'], '<i>B</i>', [`<i>B</i> = μ₀<i>NI</i>/<i>l</i> = 1,2566·10⁻⁶ × ${N} × ${I.t} / ${H.f(l.v * 1e-2, 2)} = ${H.f(B, 3)} T`]) }; } },
    { id: 'b-spoel-N', titel: 'Aantal windingen uit B', gen(H) {
        const B = H.n(2.0, 20, 2), I = H.n(0.50, 3.0, 2), l = H.n(10, 30, 2), N = B.v * 1e-3 * l.v * 1e-2 / (MU0 * I.v);
        return { tekst: `${spoelTxt}<br>In een spoel van ${l.t} cm lang moet bij een stroom van ${I.t} A een magnetische inductie van ${B.t} mT ontstaan.<br>Bereken hoeveel windingen de spoel moet hebben.`, antw: N, dim: '-', sig: 2,
          valk: [[B.v * l.v / (MU0 * I.v), 'Reken mT om naar T en cm naar m.']],
          uitleg: H.uitw([`<i>B</i> = ${H.f(B.v * 1e-3, 2)} T, <i>I</i> = ${I.t} A`, `<i>l</i> = ${H.f(l.v * 1e-2, 2)} m`], '<i>N</i>', [`<i>N</i> = <i>Bl</i>/(μ₀<i>I</i>) = ${H.f(B.v * 1e-3, 2)} × ${H.f(l.v * 1e-2, 2)} / (1,2566·10⁻⁶ × ${I.t}) = ${H.f(N, 3)}`]) }; } },
    { id: 'b-draadlengte', titel: 'Lengte van de draad van een spoel (opgave 18)', gen(H) {
        const N = H.kies([200, 300, 400, 500, 800, 1000, 1500]), d = H.n(1.5, 6.0, 2), l = N * Math.PI * d.v * 1e-2;
        return { tekst: `Een spoel heeft ${N} windingen. Elke winding is een cirkel met een diameter van ${d.t} cm.<br>Bereken de lengte van de koperdraad.`, antw: l, dim: 'L', sig: 2, eenheid: 'm',
          valk: [[N * 2 * Math.PI * d.v * 1e-2, 'De omtrek is π<i>d</i> = 2π<i>r</i>; je hebt 2π<i>d</i> gebruikt.'], [N * Math.PI * (d.v / 2 * 1e-2) ** 2, 'Gevraagd is een lengte: gebruik de omtrek, niet de oppervlakte.']],
          uitleg: H.uitw([`<i>N</i> = ${N}`, `<i>d</i> = ${d.t} cm = ${H.f(d.v * 1e-2, 2)} m`], '<i>l</i><sub>draad</sub>', [`omtrek = π<i>d</i> = π × ${H.f(d.v * 1e-2, 2)} = ${H.f(Math.PI * d.v * 1e-2, 3)} m`, `<i>l</i> = ${N} × ${H.f(Math.PI * d.v * 1e-2, 3)} = ${H.f(l, 3)} m`]) }; } },
    { id: 'b-rhr-draad', titel: 'Rechterhandregel bij een stroomdraad', gen(H) {
        const Ik = H.kies(['u', 'i', 'u', 'i', 'r', 'l', 'o', 'n']), Pk = (Ik === 'u' || Ik === 'i') ? H.kies(['r', 'l', 'o', 'n']) : (Ik === 'r' || Ik === 'l') ? H.kies(['o', 'n']) : H.kies(['r', 'l']);
        const goed = D.draadVeld(Ik, Pk), loodr = Ik === 'u' || Ik === 'i';
        return { mc: true, v: `In de tekening loopt een stroom <i>I</i> door een lange rechte draad${loodr ? ' (loodrecht op het papier)' : ''}.<br><b>Welke richting heeft het magnetische veld van de draad in punt P?</b>`, fig: D.svgDraad(Ik, Pk), o: D.richtOpties(goed),
          uitleg: `Rechterhandregel: duim in de stroomrichting (${D.NAAM[Ik]}), je vingers krullen om de draad. In punt P (${D.NAAM[Pk]} van de draad) wijzen je vingers <b>${D.NAAM[goed]}</b>.` }; } },
    { id: 'b-rhr-spoel', titel: 'Rechterhandregel bij een spoel', gen(H) {
        const voor = H.kies(['o', 'n']), Nl = voor === 'o', vraagPool = H.r(0, 1) < 0.6;
        if (vraagPool) return { mc: true, v: `De tekening toont een spoel van opzij. Aan de voorkant van de windingen loopt de stroom ${voor === 'o' ? 'omhoog' : 'omlaag'}.<br><b>Waar zit de noordpool van de spoel?</b>`, fig: D.svgSpoel({ voor }),
          o: [Nl ? 'Links' : 'Rechts', Nl ? 'Rechts' : 'Links', 'Aan de bovenkant', 'Een spoel heeft geen noordpool'],
          uitleg: `Krul de vingers van je rechterhand mee met de stroom (aan de voorkant ${voor === 'o' ? 'omhoog' : 'omlaag'}). Je duim wijst dan naar ${Nl ? 'links' : 'rechts'}: dat is de richting van het veld in de spoel. Daar komen de veldlijnen uit: de noordpool zit ${Nl ? 'links' : 'rechts'}.` };
        const kant = H.kies(['links', 'rechts']), op = kant === 'links';
        return { mc: true, v: `Een horizontale spoel heeft zijn noordpool ${kant}.<br><b>Hoe loopt de stroom aan de voorkant van de windingen?</b>`, fig: D.svgSpoel({}),
          o: [op ? 'Omhoog' : 'Omlaag', op ? 'Omlaag' : 'Omhoog', 'Naar ' + kant, 'Dat kun je niet weten'],
          uitleg: `Het veld in de spoel wijst naar de noordpool, dus naar ${kant}. Duim van je rechterhand naar ${kant}: je vingers lopen aan de voorkant ${op ? 'omhoog' : 'omlaag'}.` }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'IJzeren kern, toepassingen van elektromagneten (deurmagneet, kraan, luidspreker), veld rond een draad en in een spoel, het magnetisch veld van de aarde.',
    items: [
    { id: 'u01', type: 'twee', v: 'Je zet een kern in een spoel om het veld sterker te maken.<br><b>Werkt een aluminium kern even goed als een ijzeren kern?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Aluminium heeft geen elementaire magneetjes die zich naar het veld richten', 'Aluminium geleidt stroom beter dan ijzer, dus het veld wordt juist sterker', 'Elke metalen kern bevat vrije elektronen en versterkt het veld even veel', 'Aluminium is lichter, dus sterker'], a2: 0,
      fb1: [null, 'Alleen ijzer, nikkel en kobalt worden zelf een magneet.'], fb2: [null, 'Geleiden is niet het punt.', 'Nee.', 'Massa doet er niet toe.'], uitleg: 'Opgave 13.' },
    { id: 'u02', type: 'twee', v: 'Branddeuren worden opengehouden met een magneet. Bij brand moeten ze vanzelf dichtgaan.<br><b>Welke magneet is daarvoor nodig?</b>', o1: ['Een elektromagneet', 'Een permanente magneet'], a1: 0,
      o2: ['De brandmelder onderbreekt de stroom; dan verdwijnt het veld en valt de deur dicht', 'Een elektromagneet is sterker', 'Een permanente magneet smelt bij de hoge temperatuur van een brand en laat dan los', 'Een elektromagneet blijft bij stroomuitval nog werken, zodat de deur rustig dichtgaat'], a2: 0,
      fb1: [null, 'Een permanente magneet kun je niet uitzetten.'], fb2: [null, 'Sterkte is niet het punt.', 'Daar wacht je niet op.', 'Zonder stroom geen veld.'], uitleg: 'Opgave 14.' },
    { id: 'u03', type: 'twee', v: 'De stroom door een elektromagneet wordt twee keer zo groot.<br><b>Wat gebeurt er met de magnetische inductie in de spoel?</b>', o1: ['Die wordt groter', 'Die blijft gelijk', 'Die wordt kleiner'], a1: 0,
      o2: ['Hoe groter de stroomsterkte, hoe groter <i>B</i>', 'Alleen het aantal windingen bepaalt <i>B</i>', 'Meer stroom geeft meer warmte, dus minder magnetisme', 'De polen draaien om, dus <i>B</i> wordt kleiner'], a2: 0,
      fb1: [null, 'De stroom is een van de factoren.', 'Andersom.'], fb2: [null, 'Ook de stroom telt.', 'Het veld wordt sterker.', 'Alleen bij omkeren van de richting.'], uitleg: '<i>B</i> hangt af van windingen per lengte, stroomsterkte en kern.' },
    { id: 'u04', type: 'twee', v: 'Een spoel wordt aangesloten op een batterij. Je draait de batterij om.<br><b>Wat gebeurt er met het magnetische veld?</b>', o1: ['Het draait om: de polen wisselen', 'Het blijft gelijk: de spoel is dezelfde', 'Het verdwijnt'], a1: 0,
      o2: ['De draairichting van de stroom draait om, dus volgens de rechterhandregel ook het veld', 'De wikkelrichting van de spoel bepaalt waar de polen zitten, niet de richting van de stroom', 'Een batterij kan maar in één richting stroom leveren', 'Alleen de sterkte van het veld verandert; de richting blijft in een spoel altijd dezelfde'], a2: 0,
      fb1: [null, 'De richting hangt af van de stroomrichting.', 'Er loopt nog steeds stroom.'], fb2: [null, 'De stroomrichting bepaalt de polen.', 'Omgedraaid levert hij stroom de andere kant op.', 'De sterkte blijft gelijk.'], uitleg: 'Stroom omkeren = polen omkeren.' },
    { id: 'u05', type: 'twee', v: 'Een kompasnaald ligt onder een horizontale draad die van zuid naar noord loopt. Je zet een grote stroom aan.<br><b>Draait de kompasnaald?</b>', o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Rond de draad ontstaat een cirkelvormig magnetisch veld; onder de draad staat dat veld dwars op de draad', 'Het magnetisch veld van de draad wijst in de richting van de stroom, en de naald stond al in die richting', 'Een kompasnaald reageert alleen op het aardveld, want dat is veel sterker dan het veld van een losse draad', 'Een draad heeft geen magnetisch veld'], a2: 0,
      fb1: [null, 'Rond elke stroomdraad is een magnetisch veld.'], fb2: [null, 'De veldlijnen zijn cirkels rond de draad, dus dwars op de draad.', 'Een kompas reageert op elk magnetisch veld.', 'Wel: dat ontdekte Ørsted.'], uitleg: 'Het veld onder de draad staat oost-west, dus de naald draait.' },
    { id: 'u06', type: 'twee', v: 'Een stroomdraad gaat loodrecht door een vel papier. Je zet twee kompasjes op 1 cm en op 5 cm van de draad.<br><b>Op welke plek is het veld van de draad het sterkst?</b>', o1: ['Op 1 cm', 'Op 5 cm', 'Overal even sterk'], a1: 0,
      o2: ['Dichter bij de draad liggen de veldlijnen dichter op elkaar', 'Verder weg zijn de cirkels groter, dus past daar meer veld in', 'Het veld rond een draad is homogeen', 'De stroom is overal in de draad even groot, dus het veld ook'], a2: 0,
      fb1: [null, 'Kijk naar de afstand tussen de veldlijnen.', 'Rond een draad is het veld niet homogeen.'], fb2: [null, 'Groter is niet sterker.', 'Het veld is inhomogeen.', 'Het veld hangt ook van de afstand af.'], uitleg: 'Opgave 17d.' },
    { id: 'u07', type: 'twee', v: 'In een luidspreker zit een spoel aan de conus, bij een permanente magneet. Door de spoel loopt het signaal van de versterker (wisselstroom).<br><b>Waarom gaat de conus trillen?</b>', o1: ['Het veld van de spoel wisselt steeds van richting', 'De permanente magneet trilt mee met de muziek'], a1: 0,
      o2: ['De spoel wordt afwisselend aangetrokken en afgestoten door de permanente magneet', 'De wisselstroom verwarmt de conus', 'De spoel trekt de conus afwisselend aan en laat hem los, want de conus is van ijzer', 'De permanente magneet wordt door de versterker afwisselend aan- en uitgezet'], a2: 0,
      fb1: [null, 'De permanente magneet zit vast.'], fb2: [null, 'Warmte maakt geen geluid.', 'De conus is van papier.', 'Een permanente magneet kun je niet uitzetten.'], uitleg: 'Opgave 19b.' },
    { id: 'u08', type: 'twee', v: 'Bij een luidspreker zit de lichte spoel aan de conus en de zware magneet vast.<br><b>Waarom niet andersom (de magneet laten trillen)?</b>', o1: ['De magneet is veel zwaarder', 'Dan klinkt het geluid lager'], a1: 0,
      o2: ['Om een grote massa snel te laten trillen zijn grotere krachten en dus meer energie nodig', 'Een magneet kan niet trillen, omdat de polen dan van plaats wisselen en het veld verdwijnt', 'Een spoel kan geen geluid maken', 'Een magneet die trilt verliest vrijwel meteen zijn magnetisme, zodat het geluid wegvalt'], a2: 0,
      fb1: [null, 'De toonhoogte hangt af van het signaal.'], fb2: [null, 'Dat kan wel, maar het kost veel energie.', 'De spoel maakt geen geluid, de conus wel.', 'Niet meteen.'], uitleg: 'Opgave 19c.' },
    { id: 'u09', type: 'twee', v: 'In de vloeibare ijzeren kern van de aarde beweegt elektrische lading mee met de draaiing.<br><b>Hoe ontstaat daardoor het aardmagnetisch veld?</b>', o1: ['Bewegende lading is een stroom, net als in een spoel', 'Een kern van ijzer is van zichzelf een sterke magneet'], a1: 0,
      o2: ['Een kringstroom wekt een magnetisch veld op, zoals de stroom in de windingen van een spoel', 'Het hete ijzer in de kern is een permanente magneet waarvan alle magneetjes gericht zijn', 'De zon magnetiseert de kern', 'De zwaartekracht perst de kern samen, en onder hoge druk ontstaat een magnetisch veld'], a2: 0,
      fb1: [null, 'Boven de curietemperatuur is ijzer geen permanente magneet.'], fb2: [null, 'Te heet: boven de curietemperatuur.', 'Nee.', 'Zwaartekracht en magnetisme zijn verschillend.'], uitleg: 'Opgave 20.' },
    { id: 'u10', v: 'Mars had vroeger een magnetisch veld, maar nu bijna niet meer. Wat is de meest waarschijnlijke oorzaak?', o: ['De vloeibare kern is gestold, dus er beweegt geen lading meer', 'Mars draait langzamer om de zon, dus is er minder inductie', 'Mars staat te ver van de zon om gemagnetiseerd te worden', 'Op Mars is geen ijzer'], a: 0, uitleg: 'Opgave 20c: zonder bewegende lading geen magnetisch veld.' },
    { id: 'u11', v: 'Waarom is het veld binnen een lange spoel homogeen?', o: ['De velden van alle windingen tellen op tot evenwijdige veldlijnen op gelijke afstand', 'De ijzeren kern in de spoel dwingt de veldlijnen om evenwijdig te gaan lopen', 'De stroom is in elke winding even groot, dus is er rondom de spoel overal hetzelfde veld', 'Binnen een spoel is geen veld'], a: 0, fb: [null, 'Ook zonder kern is het veld homogeen.', 'Dat is niet genoeg: buiten de spoel is de stroom ook gelijk.', 'Juist binnen is het veld sterk.'], uitleg: 'Binnen een lange spoel lopen de veldlijnen evenwijdig en op gelijke afstand.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Spoel op een spanningsbron (opgave 18), aardveld meten met een spoel (opgave 21), zeekabel, twee stroomdraden.',
    templates: [
    { id: 'g-spoel-U', titel: 'Spoel aangesloten op een spanningsbron (opgave 18)', steun: ['b-draadlengte', 'b-spoel'], gen(H) {
        const N = H.kies([500, 800, 1000, 1200]), d = H.n(3.0, 5.0, 2), dd = H.kies([0.20, 0.25, 0.30, 0.40]), l = H.n(10, 20, 2), U = H.n(3.0, 12, 2);
        const L = N * Math.PI * d.v * 1e-2, A = Math.PI * (dd * 1e-3 / 2) ** 2, R = 17e-9 * L / A, I = U.v / R, B = MU0 * N * I / (l.v * 1e-2);
        return { tekst: `${spoelTxt}<br>Een spoel van ${l.t} cm lang heeft ${N} windingen van koperdraad met een diameter van ${H.f(dd, 2)} mm. Elke winding heeft een diameter van ${d.t} cm. De spoel wordt aangesloten op ${U.t} V.<br>Bereken de magnetische inductie in de spoel. Zoek de soortelijke weerstand van koper op in BiNaS tabel 8.`, antw: B, dim: 'Bm', sig: 2, eenheid: 'mT',
          valk: [[MU0 * N * U.v / (17e-9 * L / (Math.PI * (dd * 1e-3) ** 2)) / (l.v * 1e-2), 'Gebruik de straal van de draad (<i>d</i>/2) in <i>A</i> = π<i>r</i>².']],
          uitleg: H.uitw([`<i>N</i> = ${N}, <i>d</i><sub>winding</sub> = ${H.f(d.v * 1e-2, 2)} m, <i>l</i> = ${H.f(l.v * 1e-2, 2)} m`, `<i>d</i><sub>draad</sub> = ${H.f(dd * 1e-3, 2)} m, <i>U</i> = ${U.t} V`, 'ρ<sub>koper</sub> = 17·10⁻⁹ Ω m (BiNaS 8)'], '<i>B</i>', [`<i>l</i><sub>draad</sub> = <i>N</i>·π<i>d</i> = ${H.f(L, 3)} m`, `<i>A</i> = π(<i>d</i>/2)² = ${H.f(A, 3)} m²`, `<i>R</i> = ρ<i>l</i>/<i>A</i> = ${H.f(R, 3)} Ω → <i>I</i> = <i>U</i>/<i>R</i> = ${H.f(I, 3)} A`, `<i>B</i> = μ₀<i>NI</i>/<i>l</i> = ${H.f(B, 3)} T`]) }; } },
    { id: 'g-aardveld', titel: 'Aardmagnetisch veld meten met een spoel (opgave 21)', steun: ['b-spoel'], gen(H) {
        const N = H.kies([40, 50, 60, 80, 100]), l = H.n(15, 30, 2), I = H.n(0.030, 0.090, 2), a = H.kies([30, 35, 40, 45, 50, 55, 60]);
        const Bs = MU0 * N * I.v / (l.v * 1e-2), Ba = Bs / Math.tan(a * Math.PI / 180);
        return { tekst: `${spoelTxt}<br>Een kompas ligt in een horizontale spoel die oost-west ligt, dus loodrecht op de kompasnaald. De spoel heeft ${N} windingen en is ${l.t} cm lang. Bij een stroom van ${I.t} A draait de kompasnaald ${a}° uit het noorden.<br>Bereken de horizontale component van het aardmagnetisch veld.`, antw: Ba, dim: 'Bm', sig: 2, eenheid: 'µT',
          valk: [[Bs * Math.tan(a * Math.PI / 180), 'tan α = <i>B</i><sub>spoel</sub>/<i>B</i><sub>aarde</sub>; je hebt de verhouding omgedraaid.'], [Bs, 'Alleen bij 45° zijn beide velden even groot.']],
          uitleg: H.uitw([`<i>N</i> = ${N}, <i>l</i> = ${H.f(l.v * 1e-2, 2)} m, <i>I</i> = ${I.t} A`, `α = ${a}°`], '<i>B</i><sub>h,aarde</sub>', [`<i>B</i><sub>spoel</sub> = μ₀<i>NI</i>/<i>l</i> = ${H.f(Bs, 3)} T (oost-west)`, 'De naald wijst langs het totale veld: tan α = <i>B</i><sub>spoel</sub>/<i>B</i><sub>aarde</sub>', `<i>B</i><sub>aarde</sub> = ${H.f(Bs, 3)} / tan ${a}° = ${H.f(Ba, 3)} T`]) }; } },
    { id: 'g-zeekabel', titel: 'Diameter van een zeekabel', steun: ['b-draad'], gen(H) {
        const I = H.n(800, 2000, 3), B = H.n(2.00, 6.00, 3), dia = 2 * MU0 * I.v / (2 * Math.PI * B.v * 1e-3);
        return { tekst: `${draadTxt}<br>Door een zeekabel loopt een stroom van ${I.t} A. Aan de buitenkant van de kabel (inclusief isolatie) is de magnetische inductie ${B.t} mT.<br>Bereken de diameter van de kabel.`, antw: dia, dim: 'L', sig: 3, eenheid: 'cm',
          valk: [[dia / 2, 'Dat is de straal. Gevraagd is de diameter.']],
          uitleg: H.uitw([`<i>I</i> = ${I.t} A`, `<i>B</i> = ${B.t} mT = ${H.f(B.v * 1e-3, 3)} T`], '<i>d</i>', [`<i>r</i> = μ₀<i>I</i>/(2π<i>B</i>) = 1,2566·10⁻⁶ × ${I.t} / (2π × ${H.f(B.v * 1e-3, 3)}) = ${H.f(dia / 2, 4)} m`, `<i>d</i> = 2<i>r</i> = ${H.f(dia, 4)} m`]) }; } },
    { id: 'g-aardafstand', titel: 'Waar is het veld van een draad even sterk als het aardveld?', steun: ['b-draad'], gen(H) {
        const I = H.n(2.0, 40, 2), Bh = H.n(1.6, 2.2, 2), r = MU0 * I.v / (2 * Math.PI * Bh.v * 1e-5);
        return { tekst: `${draadTxt}<br>Een kompas ligt onder een lange draad waar ${I.t} A door loopt. De horizontale component van het aardveld is ${Bh.t}·10⁻⁵ T.<br>Bereken op welke afstand van de draad het veld van de draad even sterk is als de horizontale component van het aardveld.`, antw: r, dim: 'L', sig: 2, eenheid: 'cm',
          valk: [[MU0 * I.v / (Bh.v * 1e-5), 'Vergeet 2π niet.']],
          uitleg: H.uitw([`<i>I</i> = ${I.t} A`, `<i>B</i> = ${Bh.t}·10⁻⁵ T`], '<i>r</i>', [`<i>r</i> = μ₀<i>I</i>/(2π<i>B</i>) = 1,2566·10⁻⁶ × ${I.t} / (2π × ${Bh.t}·10⁻⁵) = ${H.f(r, 3)} m`]) }; } },
    { id: 'g-tweedraden', titel: 'Twee evenwijdige stroomdraden', steun: ['b-draad', 'b-rhr-draad'], gen(H) {
        const I1 = H.n(5.0, 30, 2), I2 = H.n(5.0, 30, 2), d = H.n(4.0, 20, 2), zelfde = H.r(0, 1) < 0.5;
        if (Math.abs(I1.v - I2.v) / Math.max(I1.v, I2.v) < 0.25) return this.gen(H);
        const r = d.v * 1e-2 / 2, B1 = MU0 * I1.v / (2 * Math.PI * r), B2 = MU0 * I2.v / (2 * Math.PI * r), B = zelfde ? Math.abs(B1 - B2) : B1 + B2;
        return { tekst: `${draadTxt}<br>Twee lange evenwijdige draden liggen ${d.t} cm uit elkaar. Door de ene loopt ${I1.t} A, door de andere ${I2.t} A, ${zelfde ? 'in dezelfde richting' : 'in tegengestelde richting'}.<br>Bereken de magnetische inductie precies midden tussen de draden.`, antw: B, dim: 'Bm', sig: 2, eenheid: 'µT',
          valk: [[zelfde ? B1 + B2 : Math.abs(B1 - B2), zelfde ? 'Bij stromen in dezelfde richting zijn de velden in het midden tegengesteld: aftrekken.' : 'Bij tegengestelde stromen wijzen de velden in het midden dezelfde kant op: optellen.'], [B / 2, 'De afstand tot elke draad is de helft van de afstand tussen de draden.']],
          uitleg: H.uitw([`<i>I</i>₁ = ${I1.t} A, <i>I</i>₂ = ${I2.t} A (${zelfde ? 'zelfde richting' : 'tegengesteld'})`, `<i>r</i> = ${H.f(r, 2)} m tot elke draad`], '<i>B</i> in het midden', [`<i>B</i>₁ = μ₀<i>I</i>₁/(2π<i>r</i>) = ${H.f(B1, 3)} T; <i>B</i>₂ = ${H.f(B2, 3)} T`, zelfde ? 'Rechterhandregel: in het midden zijn de velden tegengesteld gericht → aftrekken' : 'Rechterhandregel: in het midden wijzen de velden dezelfde kant op → optellen', `<i>B</i> = ${H.f(B, 3)} T`]) }; } },
    { id: 'g-spoel-I', titel: 'Welke stroom geeft het gewenste veld?', steun: ['b-spoel'], gen(H) {
        const B = H.n(5.0, 40, 2), dl = H.kies([5, 8, 10, 12, 15, 20]), l = H.n(10, 25, 2), N = Math.round(dl * l.v), I = B.v * 1e-3 * l.v * 1e-2 / (MU0 * N);
        return { tekst: `${spoelTxt}<br>Een spoel van ${l.t} cm lang heeft ${dl} windingen per cm.<br>Bereken welke stroom er door de spoel moet lopen voor een magnetische inductie van ${B.t} mT.`, antw: I, dim: 'Ia', sig: 2, eenheid: 'A',
          valk: [[B.v * 1e-3 * l.v * 1e-2 / (MU0 * dl), 'Bereken eerst het totale aantal windingen: windingen per cm × lengte in cm.']],
          uitleg: H.uitw([`<i>B</i> = ${H.f(B.v * 1e-3, 2)} T, <i>l</i> = ${H.f(l.v * 1e-2, 2)} m`, `${dl} windingen per cm`], '<i>I</i>', [`<i>N</i> = ${dl} × ${l.t} = ${N}`, `<i>I</i> = <i>Bl</i>/(μ₀<i>N</i>) = ${H.f(B.v * 1e-3, 2)} × ${H.f(l.v * 1e-2, 2)} / (1,2566·10⁻⁶ × ${N}) = ${H.f(I, 3)} A`]) }; } }
  ]}
  ]
};
})();
