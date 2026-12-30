/* Individueel oefenen – VWO 6 · H17 Modelleren · Les 6 Model en meting
   Uitleg: tab Uitleg, les 6 (oefenen/modelleren/inhoud.js). Gebruikt window.V6H17 uit v6-h17-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V6H17, { mt, g, lijst, draai, omg } = V;

window.OEFENSETS['v6h17-6'] = V.schoon({
  titel: 'Les 6 · Model en meting',
  boek: 'tab Uitleg, les 6 (en Polaris vwo 6, §17.5)',
  sets: [

  { id: 'theorie', naam: 'Begrippen', ic: '📖', info: 'Model en meting vergelijken, parameters aanpassen, een model uitbreiden en de grenzen van een model.',
    items: [
    { id: 't01', v: 'Wat doe je als de modelgrafiek niet goed past bij de meetpunten?', o: ['Je past een parameter aan (zoals k of F<sub>rol</sub>) of breidt het model uit', 'Je past de meetpunten zo aan dat ze op de lijn van het model liggen', 'Je maakt dt groter', 'Je laat de meetpunten weg die niet op de modelgrafiek liggen'], a: 0, fb: [null, 'Metingen verander je niet om ze passend te maken.', 'Dat maakt het model alleen minder nauwkeurig.', 'Dat is geen eerlijke vergelijking.'], uitleg: 'Je verandert het model, niet de meting: eerst de waarden van de parameters, en als dat niet genoeg is, voeg je een effect toe (bijvoorbeeld rolweerstand).' },
    { id: 't02', v: 'Wat is een <b>parameter</b> in een model?', o: ['Een constante bij de startwaarden die je kunt aanpassen, zoals k of m', 'Een grootheid in de modelregels die in elke iteratie verandert, zoals v', 'De voorwaarde bij de modelregels waardoor het model stopt', 'De naam van de grafiek'], a: 0, fb: [null, 'Dat is een variabele zoals <i>v</i> of <i>x</i>.', 'Dat is een voorwaarde.', 'Dat is een opschrift.'], uitleg: 'Parameters zijn constanten in het model (<i>k</i>, <i>m</i>, <i>C</i>, <i>F</i><sub>rol</sub>). Door ze te variëren laat je het model zo goed mogelijk bij de metingen passen.' },
    { id: 't03', v: 'Een model past aan het begin goed bij de metingen, maar bij lage snelheid daalt de gemeten snelheid sneller dan het model. Wat ontbreekt waarschijnlijk in het model?', o: ['Een kracht die niet van de snelheid afhangt, zoals rolweerstand', 'Een luchtweerstand die ook bij lage snelheid nog heel groot is', 'Een kleinere massa', 'Een kleinere tijdstap dt aan het einde van de beweging'], a: 0, fb: [null, 'Een grotere <i>k</i> verandert vooral het begin, bij hoge snelheid.', 'Een andere massa verandert de hele grafiek.', '<i>dt</i> verandert de vorm nauwelijks.'], uitleg: 'Bij lage snelheid is <i>k</i>·<i>v</i>² klein. Remt de echte auto dan toch nog flink af, dan is er een kracht die niet van <i>v</i> afhangt: de rolweerstand (CE 2018-I).' },
    { id: 't04', v: 'Je vergroot <i>k</i> in een uitrijmodel. Welk deel van de (v,t)-grafiek verandert het meest?', o: ['Het begin, bij hoge snelheid', 'Het eind, bij lage snelheid', 'Alle delen evenveel', 'Geen enkel deel'], a: 0, fb: [null, 'Bij lage snelheid is <i>k</i>·<i>v</i>² klein.', '<i>k</i>·<i>v</i>² hangt sterk af van <i>v</i>.', '<i>k</i> zit in de luchtweerstand.'], uitleg: 'De luchtweerstand <i>k</i>·<i>v</i>² is groot bij hoge snelheid: daar zie je het effect van <i>k</i> het meest.' },
    { id: 't05', v: 'Hoe bepaal je uit een (v,t)-grafiek van een model de afgelegde afstand?', o: ['De oppervlakte onder de grafiek, of x in het model meenemen', 'De helling van de raaklijn aan de grafiek op het eindtijdstip', 'De hoogste waarde van v, keer de totale tijd', 'De eindwaarde van t'], a: 0, fb: [null, 'De helling is de versnelling.', 'Dat is de beginsnelheid.', 'Dat is de tijd.'], uitleg: 'De oppervlakte onder een (<i>v</i>,<i>t</i>)-grafiek is de verplaatsing. In het model is dat de regel <code>x = x + v*dt</code>: die telt precies die oppervlakte op.' },
    { id: 't06', v: 'Wanneer is een model "goed"?', o: ['Als de uitkomsten binnen de meetonzekerheid overeenkomen met de metingen', 'Als het model zonder foutmeldingen tot de stopvoorwaarde doorrekent', 'Als er zo veel mogelijk krachten en modelregels in het model staan', 'Als dt zo klein mogelijk is'], a: 0, fb: [null, 'Een model zonder fouten kan nog steeds de verkeerde natuurkunde bevatten.', 'Meer regels is niet beter.', 'Een kleine <i>dt</i> helpt, maar zegt niets over de natuurkunde.'], uitleg: 'Een model is bruikbaar als het binnen de meetnauwkeurigheid hetzelfde geeft als de metingen. Daarna kun je het gebruiken om te voorspellen.' }
  ]},

  { id: 'basis', naam: 'Doorrekenen', ic: '🧮', info: 'Parameters uit metingen halen en modeluitkomsten aflezen en controleren.',
    templates: [
    { id: 'b-k', titel: 'k uit de beginvertraging', gen(H) {
        const m = H.kies([1200, 1400, 1500]), v = H.kies([30, 33, 35]), a = H.n(0.30, 0.50, 2), Fr = H.kies([0, 150, 200]);
        const k = (m * a.v - Fr) / (v * v);
        return { tekst: `Een auto (${m} kg) rijdt uit vanaf ${v} m s⁻¹. Uit de raaklijn aan de gemeten (v,t)-grafiek op <i>t</i> = 0 volgt een vertraging van ${a.t} m s⁻². ${Fr ? `De rolweerstand is ${Fr} N.` : 'De rolweerstand verwaarloos je.'} In het model is <i>F</i><sub>lucht</sub> = <i>k</i>·<i>v</i>².<br>Bereken de waarde van <i>k</i> die je in het model moet zetten. Geef je antwoord in kg m⁻¹.`, antw: k, dim: '-', sig: 2,
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>v</i> = ${v} m s⁻¹`, `<i>a</i> = ${a.t} m s⁻²`, `<i>F</i><sub>rol</sub> = ${Fr} N`], '<i>k</i>', [`<i>F</i><sub>res</sub> = <i>m</i>·<i>a</i> = ${m} × ${a.t} = ${g(m * a.v, 3)} N`, `<i>F</i><sub>lucht</sub> = ${g(m * a.v, 3)} − ${Fr} = ${g(m * a.v - Fr, 3)} N`, `<i>k</i> = <i>F</i><sub>lucht</sub>/<i>v</i>² = ${g(m * a.v - Fr, 3)} / ${v}² (kg m⁻¹)`]),
          valk: [[m * a.v / (v * v), Fr ? 'Trek eerst de rolweerstand af.' : 'Controleer je berekening.'], [(m * a.v - Fr) / v, 'Deel door <i>v</i>².']] }; } },
    { id: 'b-afstand', titel: 'Afstand uit een (v,t)-grafiek', gen(H) {
        const v0 = H.kies([20, 25, 30]), T = H.kies([40, 50, 60, 80]);
        const x = 0.5 * v0 * T;
        return { tekst: `Een vereenvoudigd model van een remmende trein geeft een (v,t)-grafiek die een rechte lijn is, van ${v0} m s⁻¹ op <i>t</i> = 0 tot 0 m s⁻¹ op <i>t</i> = ${T} s.<br>Hoe groot is de remweg die het model geeft?`, antw: x, dim: 'L', sig: 2, eenheid: 'm',
          uitleg: `<p>De remweg is de oppervlakte onder de (v,t)-grafiek: een driehoek. <i>x</i> = ½ × ${v0} × ${T} = {{ANTW}}.</p>`,
          valk: [[v0 * T, 'Het is een driehoek: neem de helft.']] }; } }
  ]},

  { id: 'uitleg', naam: 'Model lezen', ic: '💡', info: 'Model en meting vergelijken en conclusies trekken.',
    items: [
    { id: 'u01', type: 'twee', v: `Een model van een vallende koffiefilter geeft een eindsnelheid van 1,6 m s⁻¹. De meting geeft 1,2 m s⁻¹.<br><b>Hoe moet je k in het model aanpassen?</b>`, o1: ['Groter maken', 'Kleiner maken', 'Niet: de massa moet anders'], a1: 0,
      o2: ['v<sub>eind</sub> = √(mg/k): een grotere k geeft een kleinere eindsnelheid', 'v<sub>eind</sub> = √(mg/k): een kleinere k geeft een kleinere eindsnelheid', 'v<sub>eind</sub> hangt alleen van m en g af, dus k aanpassen helpt niet', 'De meting is fout'], a2: 0,
      fb1: [null, 'Moet de eindsnelheid groter of kleiner worden?', 'De massa is gegeven; <i>k</i> is de onbekende parameter.'], fb2: [null, 'Kleinere <i>k</i> geeft minder weerstand.', '<i>k</i> staat in de formule voor de eindsnelheid.', 'Ga ervan uit dat de meting klopt.'],
      uitleg: 'Het model valt te snel. Meer luchtweerstand nodig: <i>k</i> groter. Omdat <i>v</i><sub>eind</sub> ∝ 1/√<i>k</i>, moet <i>k</i> (1,6/1,2)² = 1,8 keer zo groot.' },
    { id: 'u02', type: 'twee', v: `Bij twee proeven met dezelfde auto zie je dat de uitrijtijd bij harde tegenwind korter is.<br><b>Hoe breid je het model het eenvoudigst uit?</b>`, o1: ['In Flucht de snelheid ten opzichte van de lucht gebruiken', 'De massa m van de auto groter maken bij harde tegenwind', 'De rolweerstand F<sub>rol</sub> weglaten uit het model', 'dt kleiner maken'], a1: 0,
      o2: ['De luchtweerstand hangt af van de snelheid ten opzichte van de lucht: Flucht = k*(v + vwind)^2', 'Tegenwind drukt de auto harder op de weg: de massa m in het model moet daarom groter worden', 'Bij tegenwind wordt de auto een beetje opgetild: er is dan geen rolweerstand meer', 'Een kleinere dt modelleert wind'], a2: 0,
      fb1: [null, 'De auto wordt niet zwaarder.', 'De rolweerstand blijft.', '<i>dt</i> verandert de natuurkunde niet.'], fb2: [null, 'De massa verandert niet.', 'De banden rollen nog steeds.', 'Wind is een fysisch effect.'],
      uitleg: 'Luchtweerstand hangt af van de snelheid ten opzichte van de lucht. Bij tegenwind: <code>Flucht = k*(v + vwind)^2</code>.' },
    { id: 'u03', type: 'twee', v: `Een model met alleen <i>F</i><sub>lucht</sub> = <i>k</i>·<i>v</i>² voorspelt dat een uitrijdende auto nooit helemaal stil komt te staan.<br><b>Klopt die voorspelling met de werkelijkheid?</b>`, o1: ['Nee', 'Ja'], a1: 0,
      o2: ['In werkelijkheid is er ook rolweerstand, die niet afneemt als v klein wordt', 'In werkelijkheid rolt een auto inderdaad altijd met een heel kleine v verder', 'In werkelijkheid wordt de luchtweerstand juist groter als v klein wordt', 'Het model is goed, alleen dt is te groot'], a2: 0,
      fb1: [null, 'Een uitrijdende auto staat na een tijdje stil.'], fb2: [null, 'Echte auto’s komen tot stilstand.', 'Juist kleiner.', 'Met een kleinere <i>dt</i> blijft het probleem.'],
      uitleg: 'Met alleen <i>k</i>·<i>v</i>² wordt de remkracht steeds kleiner en komt de auto nooit stil. Door de rolweerstand (constant) komt hij wel tot stilstand. Dit is een grens van het eenvoudige model.' }
  ]},

  { id: 'gevorderd', naam: 'Zelf modelleren', ic: '🛠️', info: 'Een parameter zoeken zodat het model bij de metingen past.',
    templates: [
    { id: 'g-fit', titel: 'Model bij een meting laten passen', punten: 3, gen(H) {
        const m = H.kies([0.0030, 0.0040, 0.0050]), ve = H.kies([1.0, 1.2, 1.4, 1.6]), k = m * 9.81 / (ve * ve), h0 = 2.0;
        const R = `Fz = m*g\nFw = k*v^2\nFres = Fz - Fw\na = Fres/m\nv = v + a*dt\nh = h - v*dt\nt = t + dt\nAls h < 0 Dan Stop EindAls`, S = `t = 0\nh = ${mt(h0)}\nv = 0\nm = ${mt(m)}\ng = 9,81\nk = 0,0010\ndt = 0,0005`;
        const ref = draai(R, S.replace('k = 0,0010', 'k = ' + mt(k)));
        const tt = [], vv = []; for (let i = 0; i < ref.n; i += Math.max(1, Math.floor(ref.n / 9))) { tt.push(+ref.kol.t[i].toFixed(3)); vv.push(+(ref.kol.v[i] * (1 + 0.02 * Math.sin(7 * i))).toFixed(2)); }
        return { tekst: `Een koffiefilter (${mt(m * 1000)} g) valt van ${mt(h0)} m hoogte. De meetpunten van de snelheid staan in de grafiek. Zet in de grafiek <i>v</i> aan.<br>Pas <i>k</i> met de schuifregelaar of bij de startwaarden aan tot het model bij de metingen past.<br>Welke waarde van <i>k</i> past het best? Geef je antwoord in kg m⁻¹.`, fig: omg({ titel: 'Vallende koffiefilter', regels: R, start: S, x: 't', y: ['v'], eenheden: { t: 's', h: 'm', v: 'm s⁻¹' }, meet: { x: tt, y: vv, naam: 'metingen' }, schuiven: [{ n: 'k', min: 0.0005, max: 0.05, stap: 0.0005 }] }), antw: k, dim: '-', sig: 2, marge: 0.08,
          uitleg: `<p>Het model past als de eindsnelheid ${mt(ve)} m s⁻¹ is. Dat kun je ook uitrekenen: <i>k</i> = <i>mg</i>/<i>v</i>² = ${mt(m)} × 9,81 / ${mt(ve)}² = {{ANTW}}.</p>`,
          valk: [[m * 9.81 / ve, 'Deel door <i>v</i>², niet door <i>v</i>.']] }; } }
  ]}
  ]
});
})();
