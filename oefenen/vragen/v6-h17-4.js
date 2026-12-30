/* Individueel oefenen – VWO 6 · H17 Modelleren · Les 4 Bewegen in twee richtingen
   Uitleg: tab Uitleg, les 4 (oefenen/modelleren/inhoud.js). Gebruikt window.V6H17 uit v6-h17-1.js. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V6H17, { mt, g, lijst, draai, omg } = V;
const rad = d => d * Math.PI / 180;
const WORP = `vx = vx + ax*dt\nvy = vy + ay*dt\nx = x + vx*dt\ny = y + vy*dt\nt = t + dt\nAls y < 0 Dan Stop EindAls`;

window.OEFENSETS['v6h17-4'] = V.schoon({
  titel: 'Les 4 · Bewegen in twee richtingen',
  boek: 'tab Uitleg, les 4 (en Polaris vwo 6, §17.3)',
  sets: [

  { id: 'theorie', naam: 'Begrippen', ic: '📖', info: 'x- en y-richting apart, beginsnelheid ontbinden, luchtweerstand ontbinden en de baan.',
    items: [
    { id: 't01', v: 'Hoe modelleer je een worp?', o: ['De x- en de y-richting elk met een eigen snelheid, versnelling en plaats', 'Alleen de grootte van de snelheid, met één versnelling langs de baan', 'Alleen de y-richting, want alleen daar werkt de zwaartekracht op de bal', 'Met één regel v = v + g*dt'], a: 0, fb: [null, 'Dan weet je niet waar het voorwerp is.', 'Ook in de x-richting beweegt het voorwerp.', 'Dat geeft alleen een rechte beweging.'], uitleg: 'Je splitst de beweging: <i>v</i><sub>x</sub>, <i>a</i><sub>x</sub>, <i>x</i> en <i>v</i><sub>y</sub>, <i>a</i><sub>y</sub>, <i>y</i>. Elke richting heeft zijn eigen modelregels.' },
    { id: 't02', v: 'Een bal wordt schuin weggegooid met snelheid <i>v</i><sub>0</sub> onder een hoek α met de grond. Wat zijn de startwaarden van <i>v</i><sub>x</sub> en <i>v</i><sub>y</sub>?', o: ['v<sub>x</sub> = v<sub>0</sub>·cos α en v<sub>y</sub> = v<sub>0</sub>·sin α', 'v<sub>x</sub> = v<sub>0</sub>·sin α en v<sub>y</sub> = v<sub>0</sub>·cos α', 'v<sub>x</sub> = v<sub>y</sub> = v<sub>0</sub>', 'v<sub>x</sub> = v<sub>0</sub> en v<sub>y</sub> = 0'], a: 0, fb: [null, 'De hoek is ten opzichte van de grond (x-richting): daar hoort cos bij.', 'Dan zou de snelheid √2 keer te groot zijn.', 'Dat is een horizontale worp.'], uitleg: 'Bij een hoek α met de horizontaal: <i>v</i><sub>x</sub> = <i>v</i><sub>0</sub> cos α (aanliggend) en <i>v</i><sub>y</sub> = <i>v</i><sub>0</sub> sin α (overstaand).' },
    { id: 't03', v: 'Er is geen luchtweerstand. Wat geldt dan voor <i>v</i><sub>x</sub> tijdens een worp?', o: ['v<sub>x</sub> is constant', 'v<sub>x</sub> neemt af', 'v<sub>x</sub> neemt toe', 'v<sub>x</sub> is nul in het hoogste punt'], a: 0, fb: [null, 'In de x-richting werkt dan geen kracht.', 'Er werkt geen kracht in de x-richting.', 'In het hoogste punt is <i>v</i><sub>y</sub> = 0, niet <i>v</i><sub>x</sub>.'], uitleg: 'Zonder luchtweerstand werkt alleen de zwaartekracht, en die is verticaal. Dus <i>a</i><sub>x</sub> = 0 en <i>v</i><sub>x</sub> blijft gelijk.' },
    { id: 't04', v: 'Wat is in het hoogste punt van een worp gelijk aan nul?', o: ['v<sub>y</sub>', 'v<sub>x</sub>', 'de snelheid v', 'de versnelling'], a: 0, fb: [null, '<i>v</i><sub>x</sub> blijft (bijna) gelijk.', 'Het voorwerp beweegt nog horizontaal.', 'De zwaartekracht werkt altijd.'], uitleg: 'In het hoogste punt gaat het voorwerp niet meer omhoog en nog niet omlaag: <i>v</i><sub>y</sub> = 0. <i>v</i><sub>x</sub> is niet nul.' },
    { id: 't05', v: 'Hoe bereken je in een model de grootte van de snelheid uit <i>v</i><sub>x</sub> en <i>v</i><sub>y</sub>?', o: ['<code>v = sqrt(vx^2 + vy^2)</code>', '<code>v = vx + vy</code>', '<code>v = vx*vy</code>', '<code>v = sqrt(vx + vy)</code>'], a: 0, fb: [null, 'Snelheden staan loodrecht op elkaar: gebruik Pythagoras.', 'Gebruik Pythagoras.', 'Kwadrateer eerst.'], uitleg: 'Met Pythagoras: <i>v</i> = √(<i>v</i><sub>x</sub>² + <i>v</i><sub>y</sub>²).' },
    { id: 't06', v: 'De luchtweerstand <i>F</i><sub>w</sub> werkt tegen de snelheid in. Hoe groot is de x-component?', o: ['F<sub>w,x</sub> = F<sub>w</sub>·v<sub>x</sub>/v', 'F<sub>w,x</sub> = F<sub>w</sub>·v<sub>y</sub>/v', 'F<sub>w,x</sub> = F<sub>w</sub>', 'F<sub>w,x</sub> = k·v<sub>x</sub>'], a: 0, fb: [null, 'Dat is de y-component.', 'Dan zou ook F<sub>w,y</sub> = F<sub>w</sub> zijn: samen te groot.', 'De luchtweerstand hangt af van de totale snelheid, in het kwadraat.'], uitleg: 'De luchtweerstand ligt langs de snelheid. De verhouding <i>v</i><sub>x</sub>/<i>v</i> = cos α geeft het deel in de x-richting: <i>F</i><sub>w,x</sub> = <i>F</i><sub>w</sub>·<i>v</i><sub>x</sub>/<i>v</i>.' },
    { id: 't07', v: 'Welke grafiek laat de <b>baan</b> van een worp zien?', o: ['y tegen x', 'y tegen t', 'v tegen t', 'x tegen t'], a: 0, fb: [null, 'Dat is de hoogte in de tijd, niet de vorm van de baan.', 'Dat is een snelheidsgrafiek.', 'Dat is de horizontale plaats in de tijd.'], uitleg: 'De baan zie je als je <i>y</i> uitzet tegen <i>x</i>: zo ziet de worp eruit van opzij.' }
  ]},

  { id: 'basis', naam: 'Doorrekenen', ic: '🧮', info: 'Beginsnelheid ontbinden en de componenten van de luchtweerstand.',
    templates: [
    { id: 'b-ontbind', titel: 'Startwaarden vx en vy', gen(H) {
        const v0 = H.n(8, 30, 2), a = H.kies([25, 30, 35, 40, 50, 60]), welke = H.kies(['x', 'y']);
        const w = welke === 'x' ? v0.v * Math.cos(rad(a)) : v0.v * Math.sin(rad(a));
        return { tekst: `Een kogel wordt weggeschoten met ${v0.t} m s⁻¹ onder een hoek van ${a}° met de grond. In het model moet je de startwaarde van <i>v</i><sub>${welke}</sub> invullen.<br>Bereken <i>v</i><sub>${welke}</sub> aan het begin.`, antw: w, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          uitleg: H.uitw([`<i>v</i><sub>0</sub> = ${v0.t} m s⁻¹`, `α = ${a}°`], `<i>v</i><sub>${welke}</sub>`, [welke === 'x' ? `<i>v</i><sub>x</sub> = <i>v</i><sub>0</sub>·cos α = ${v0.t} × cos ${a}°` : `<i>v</i><sub>y</sub> = <i>v</i><sub>0</sub>·sin α = ${v0.t} × sin ${a}°`]),
          valk: [[welke === 'x' ? v0.v * Math.sin(rad(a)) : v0.v * Math.cos(rad(a)), 'Verwissel sin en cos niet: bij de hoek met de grond hoort cos bij de x-richting.']] }; } },
    { id: 'b-fwx', titel: 'Component van de luchtweerstand', gen(H) {
        const vx = H.n(8, 20, 2), vy = H.n(-12, 12, 2), k = H.kies([0.0020, 0.0050, 0.010]), welke = H.kies(['x', 'y']);
        if (Math.abs(vy.v) < 2) vy.v = 5, vy.t = '5,0';
        const v = Math.hypot(vx.v, vy.v), Fw = k * v * v, c = Fw * (welke === 'x' ? vx.v : vy.v) / v;
        return { tekst: `In een model van een worp staan de regels:${lijst('v = sqrt(vx^2 + vy^2)\nFw = k*v^2\nFwx = Fw*(vx/v)\nFwy = Fw*(vy/v)', null)}Op een bepaald moment is <i>v</i><sub>x</sub> = ${vx.t} m s⁻¹ en <i>v</i><sub>y</sub> = ${vy.t} m s⁻¹. Verder is <i>k</i> = ${mt(k)} kg m⁻¹.<br>Bereken F<sub>w${welke}</sub>.`, antw: c, dim: 'F', sig: 2, eenheid: 'N',
          uitleg: H.uitw([`<i>v</i><sub>x</sub> = ${vx.t} m s⁻¹, <i>v</i><sub>y</sub> = ${vy.t} m s⁻¹`, `<i>k</i> = ${mt(k)} kg m⁻¹`], `F<sub>w${welke}</sub>`, [`<i>v</i> = √(${vx.t}² + ${vy.t}²) = ${g(v, 3)} m s⁻¹`, `<i>F</i><sub>w</sub> = ${mt(k)} × ${g(v, 3)}² = ${g(Fw, 3)} N`, `F<sub>w${welke}</sub> = ${g(Fw, 3)} × (${welke === 'x' ? vx.t : vy.t} / ${g(v, 3)})`]),
          valk: [[k * (welke === 'x' ? vx.v : vy.v) ** 2 * Math.sign(welke === 'x' ? vx.v : vy.v), 'Gebruik de totale snelheid in <i>k</i>·<i>v</i>² en neem daarvan het deel in de goede richting.'], [Fw, 'Dat is de hele luchtweerstand, niet de component.']] }; } },
    { id: 'b-tijd', titel: 'Hoogste punt zonder luchtweerstand', gen(H) {
        const v0 = H.n(10, 25, 2), a = H.kies([30, 40, 45, 55, 60]), vy = v0.v * Math.sin(rad(a)), t = vy / 9.81;
        return { tekst: `Een bal wordt onder een hoek van ${a}° met ${v0.t} m s⁻¹ weggegooid. Er is geen luchtweerstand. Een model van deze worp stopt met <code>Als vy &lt; 0 Dan Stop EindAls</code>.<br>Bereken op welk tijdstip het model ongeveer stopt.`, antw: t, dim: 't', sig: 2, eenheid: 's',
          uitleg: H.uitw([`<i>v</i><sub>0</sub> = ${v0.t} m s⁻¹, α = ${a}°`, '<i>g</i> = 9,81 m s⁻²'], '<i>t</i>', [`Het model stopt in het hoogste punt, waar <i>v</i><sub>y</sub> = 0`, `<i>v</i><sub>y,0</sub> = ${v0.t} × sin ${a}° = ${g(vy, 3)} m s⁻¹`, `<i>t</i> = <i>v</i><sub>y,0</sub>/<i>g</i> = ${g(vy, 3)} / 9,81`]),
          valk: [[2 * t, 'Het model stopt al in het hoogste punt, niet bij de landing.'], [v0.v / 9.81, 'Gebruik alleen de verticale component.']] }; } }
  ]},

  { id: 'uitleg', naam: 'Model lezen', ic: '💡', info: 'Een tweedimensionaal model lezen en fouten opsporen.',
    items: [
    { id: 'u01', type: 'twee', v: `Een leerling modelleert een kogel zonder luchtweerstand.${lijst(WORP, 'x = 0\ny = 2,0\nvx = 12\nvy = 9,0\nax = 0\nay = 9,81\nt = 0\ndt = 0,01')}<b>Wat gaat er mis?</b>`, o1: ['De kogel blijft stijgen', 'De kogel valt meteen', 'De kogel beweegt alleen verticaal', 'Niets'], a1: 0,
      o2: ['ay moet −9,81 zijn, omdat omhoog positief is', 'ax moet 9,81 zijn, omdat de bal vooruit gaat', 'vx moet 0 zijn', 'De stopvoorwaarde moet y &gt; 0 zijn'], a2: 0,
      fb1: [null, '<i>v</i><sub>y</sub> is aan het begin positief.', '<i>v</i><sub>x</sub> = 12 m s⁻¹.', 'Kijk naar het teken van <i>a</i><sub>y</sub>.'], fb2: [null, 'In de x-richting werkt geen kracht.', 'Dan beweegt hij niet vooruit.', 'Dan stopt het model meteen.'],
      uitleg: 'Met <i>y</i> omhoog positief moet <i>a</i><sub>y</sub> = −9,81 m s⁻² zijn. Nu versnelt de kogel omhoog en komt hij nooit terug.' },
    { id: 'u02', type: 'twee', v: `Bij een worp met luchtweerstand staat in het model <code>Fwy = Fw*(vy/v)</code> en <code>ay = (-Fz - Fwy)/m</code>.<br><b>Werkt de luchtweerstand ook goed als de kogel daalt (vy &lt; 0)?</b>`, o1: ['Ja', 'Nee'], a1: 0,
      o2: ['Fwy wordt dan negatief, dus −Fwy wijst omhoog: tegen de beweging in', 'Fwy blijft positief, dus −Fwy wijst omlaag: met de beweging mee', 'Bij het dalen is vy negatief, en dan is er geen luchtweerstand in y', 'Fz verandert van teken'], a2: 0,
      fb1: [null, 'Kijk naar het teken van <i>v</i><sub>y</sub>/<i>v</i>.'], fb2: [null, '<i>v</i><sub>y</sub>/<i>v</i> is negatief bij dalen.', 'Luchtweerstand werkt altijd als er snelheid is.', '<i>F</i><sub>z</sub> wijst altijd omlaag.'],
      uitleg: 'Door de factor <i>v</i><sub>y</sub>/<i>v</i> heeft <i>F</i><sub>wy</sub> vanzelf het teken van <i>v</i><sub>y</sub>. Met −<i>F</i><sub>wy</sub> werkt hij altijd tegen de beweging in. Teken() is hier dus niet nodig.' },
    { id: 'u03', type: 'twee', v: `Een kogelstoter stoot met en zonder luchtweerstand (zelfde <i>v</i><sub>0</sub> en hoek).<br><b>Hoe verandert de baan door de luchtweerstand?</b>`, o1: ['Lager en korter, en na de top steiler omlaag', 'Hoger en verder, en na de top minder steil', 'Even lang, maar lager en symmetrisch', 'Er verandert niets'], a1: 0,
      o2: ['vx neemt af, dus het tweede deel van de baan is korter dan het eerste', 'De luchtweerstand duwt de kogel omhoog, dus hij blijft langer in de lucht', 'Luchtweerstand werkt alleen verticaal, dus vx blijft de hele baan gelijk', 'Een zware kogel heeft geen luchtweerstand'], a2: 0,
      fb1: [null, 'Luchtweerstand remt af.', 'Ook horizontaal wordt de kogel afgeremd.', 'Hij is klein bij een zware kogel, maar niet nul.'], fb2: [null, 'Hij werkt tegen de beweging in.', 'Hij werkt in beide richtingen.', 'Ook een zware kogel ondervindt weerstand.'],
      uitleg: 'De luchtweerstand remt <i>v</i><sub>x</sub> af. De top komt lager en de baan wordt asymmetrisch: na de top valt de kogel steiler naar beneden.' }
  ]},

  { id: 'gevorderd', naam: 'Zelf modelleren', ic: '🛠️', info: 'Een worpmodel instellen en de afstand of hoogte aflezen.',
    templates: [
    { id: 'g-afstand', titel: 'Hoe ver komt de kogel?', punten: 3, gen(H) {
        const v0 = H.kies([11, 12, 13, 14]), a = H.kies([35, 38, 40, 42, 45]), h0 = H.kies([1.8, 2.0, 2.2]);
        const R = `ax = 0\nay = -g\n` + WORP, S = `t = 0\ndt = 0,001\ng = 9,81\nv0 = …\nhoek = …\nvx = v0*cos(hoek)\nvy = v0*sin(hoek)\nx = 0\ny = ${mt(h0)}`;
        const r = draai(R, S.replace('v0 = …', 'v0 = ' + v0).replace('hoek = …', 'hoek = ' + a));
        return { tekst: `Een kogelstoter stoot de kogel vanaf ${mt(h0)} m hoogte weg met ${v0} m s⁻¹ onder een hoek van ${a}°. De luchtweerstand verwaarloos je.<br>Vul de startwaarden in, laat het model lopen en bepaal de stootafstand <i>x</i>.`, fig: omg({ titel: 'Kogelstoten', regels: R, start: S, x: 'x', y: ['y'], eenheden: { x: 'm', y: 'm', t: 's' }, as: { xmin: 0, ymin: 0 } }), antw: r.eind.x, dim: 'L', sig: 3, eenheid: 'm',
          uitleg: `<p>Startwaarden <code>v0 = ${v0}</code> en <code>hoek = ${a}</code> (in graden). Het model stopt als <i>y</i> &lt; 0 en geeft <i>x</i> = {{ANTW}}.</p>`,
          valk: [[v0 * v0 * Math.sin(rad(2 * a)) / 9.81, 'Dat is de afstand als de kogel vanaf de grond zou vertrekken. Hij begint op ' + mt(h0) + ' m.']] }; } },
    { id: 'g-lucht', titel: 'Worp met luchtweerstand', punten: 3, gen(H) {
        const v0 = H.kies([20, 25, 30]), a = H.kies([30, 40, 50]), k = H.kies([0.0010, 0.0015, 0.0020]), m = H.kies([0.15, 0.20]);
        const R = `v = sqrt(vx^2 + vy^2)\nFw = k*v^2\nFwx = Fw*(vx/v)\nFwy = …\nax = -Fwx/m\nay = (-Fz - Fwy)/m\n` + WORP, S = `t = 0\ndt = 0,001\nm = ${mt(m)}\ng = 9,81\nFz = m*g\nk = ${mt(k)}\nvx = ${v0}*cos(${a})\nvy = ${v0}*sin(${a})\nx = 0\ny = 0`;
        const r = draai(R.replace('…', 'Fw*(vy/v)'), S);
        return { tekst: `Een bal (${mt(m)} kg) wordt vanaf de grond met ${v0} m s⁻¹ onder ${a}° weggeschoten. Er is luchtweerstand.<br>Maak regel 4 af en laat het model lopen. Hoe ver komt de bal?`, fig: omg({ titel: 'Worp met luchtweerstand', regels: R, start: S, x: 'x', y: ['y'], eenheden: { x: 'm', y: 'm', t: 's' }, as: { xmin: 0, ymin: 0 } }), antw: r.eind.x, dim: 'L', sig: 3, eenheid: 'm',
          uitleg: `<p>Regel 4: <code>Fwy = Fw*(vy/v)</code>. Het model geeft <i>x</i> = {{ANTW}}. Zonder luchtweerstand zou het ${g(v0 * v0 * Math.sin(rad(2 * a)) / 9.81, 3)} m zijn.</p>`,
          valk: [[v0 * v0 * Math.sin(rad(2 * a)) / 9.81, 'Dat is zonder luchtweerstand.']] }; } }
  ]}
  ]
});
})();
