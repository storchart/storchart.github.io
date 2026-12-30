/* Individueel oefenen – HAVO 5 · H8 Energie · §8.2 Arbeid en energie
   Bron: Polaris natuurkunde havo 5, blz. 70–75 (theorie blz. 70–71, opgaven 14–24).
   HAVO-niveau: arbeid W = Fs (kracht in de richting van de verplaatsing), wrijvingsarbeid (negatief) en W_tot = ΔE_k.
   Passende vragen en sjablonen komen uit v5-h8-2.js en v5-h8-3.js via H5H8.neem (prefix a- en b- tegen dubbele ids).
   Lichter dan vwo: geen W = Fs cos α, geen vector/scalar, geen oppervlakte onder een (F,s)-grafiek.
   De gemiddelde veerkracht (½F_eind bij een gelijkmatig toenemende kracht) alleen in Rekenen – gevorderd, met uitleg in de vraag.
   Eigen havo-sommen: optillen, inhalen (voorbeeld 3), takel, elastiek, katapult. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H5H8, G = K.G;
const Ek = '<i>E</i><sub>k</sub>', Ww = '<i>W</i><sub>w</sub>', Wtot = '<i>W</i><sub>tot</sub>', Fw = '<i>F</i><sub>w</sub>';
const GEM = 'De kracht neemt gelijkmatig toe van 0 N tot de eindwaarde. De gemiddelde kracht is dan de helft van de eindwaarde.';

window.OEFENSETS['h5h8-2'] = K.schoon({
  titel: '§8.2 Arbeid en energie',
  boek: 'Polaris havo 5, §8.2 (blz. 70–71)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', type: 'mc', info: 'Arbeid, wrijvingsarbeid en het verband tussen de totale arbeid en de verandering van de kinetische energie.',
    items: K.neem('v5h8-2', 'theorie', ['t01', 't02', 't03', 't04', 't05', 't06', 't07', 't08', 't09', 't10', 't16'], 'a-')
      .concat(K.neem('v5h8-3', 'theorie', ['t11', 't12'], 'b-')).concat([
    { id: 'h01', v: 'Welke formule geeft het verband tussen de totale arbeid en de kinetische energie?', o: ['<i>W</i><sub>tot</sub> = Δ<i>E</i><sub>k</sub> = ½<i>mv</i>²<sub>eind</sub> − ½<i>mv</i>²<sub>begin</sub>', '<i>W</i><sub>tot</sub> = <i>E</i><sub>k,begin</sub> − <i>E</i><sub>k,eind</sub>', '<i>W</i><sub>tot</sub> = Δ<i>E</i><sub>k</sub> = ½<i>m</i>(<i>v</i><sub>eind</sub> − <i>v</i><sub>begin</sub>)²', '<i>W</i><sub>tot</sub> = <i>F</i><sub>motor</sub>·<i>s</i>'], a: 0,
      fb: [null, 'De zwaarte-energie komt in deze formule niet voor.', 'Je moet eerst de kwadraten nemen en dan aftrekken, niet andersom.', 'De totale arbeid is de som van de arbeid van álle krachten, ook van de weerstandskrachten.'],
      uitleg: '<i>W</i><sub>tot</sub> = Δ<i>E</i><sub>k</sub> = ½<i>mv</i>²<sub>eind</sub> − ½<i>mv</i>²<sub>begin</sub>.' },
    { id: 'h02', v: 'Wat is de totale arbeid op een auto die optrekt?', o: ['De som van de arbeid van de motorkracht en de wrijvingsarbeid', 'Alleen de arbeid van de motorkracht', 'Alleen de wrijvingsarbeid', 'Het verschil tussen de kinetische energie en de warmte'], a: 0,
      uitleg: 'De totale arbeid is de som van de arbeid van alle krachten: <i>W</i><sub>tot</sub> = <i>W</i><sub>motor</sub> + <i>W</i><sub>w</sub> (en <i>W</i><sub>w</sub> is negatief).' },
    { id: 'h03', v: 'Een auto rijdt met constante snelheid. Hoe groot is de wrijvingsarbeid vergeleken met de arbeid van de motorkracht?', o: ['Even groot, maar negatief', 'Even groot en ook positief', 'Groter', 'Nul'], a: 0,
      uitleg: 'Bij constante snelheid is Δ<i>E</i><sub>k</sub> = 0, dus <i>W</i><sub>tot</sub> = 0: <i>W</i><sub>w</sub> = −<i>W</i><sub>motor</sub>.' }
  ])},

  /* ═══════════ 2 · REKENEN – BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Eén stap: <i>W</i> = <i>Fs</i>, wrijvingsarbeid, Δ<i>E</i><sub>k</sub> en de totale arbeid.',
    templates: K.neem('v5h8-2', 'basis', ['b-w', 'b-f', 'b-s', ['b-ww', { mogNeg: true }], 'b-q'])
      .concat(K.neem('v5h8-3', 'basis', [['b-dek', { mogNeg: true }], 'b-som', 'b-veind'])).concat([
    { id: 'b-til', titel: 'Arbeid bij optillen', gen(H) {
        const m = H.n(4, 25, 2), h = H.int(30, 150); const F = m.v * G, W = F * h / 100;
        return { tekst: `Je tilt een koffer van ${m.t} kg met constante snelheid ${h} cm omhoog.<br>Bereken de arbeid die je spierkracht verricht.`, antw: W, dim: 'E', sig: 2, eenheid: 'J',
          valk: [[m.v * h / 100, 'De kracht is de zwaartekracht: <i>F</i> = <i>mg</i>, niet de massa.'], [F * h, 'Reken de afstand om naar meter.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, `<i>s</i> = ${h} cm = ${H.f(h / 100, 3)} m`], '<i>W</i>', ['Bij constante snelheid is je spierkracht even groot als de zwaartekracht.', `<i>F</i> = <i>mg</i> = ${m.t} × 9,81 = ${H.f(F, 3)} N`, `<i>W</i> = <i>Fs</i> = ${H.f(F, 3)} × ${H.f(h / 100, 3)} = ${H.f(W, 3)} J`]) }; } }
  ])},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', type: 'mc', info: 'Wanneer verricht een kracht (positieve of negatieve) arbeid, en waar blijft die arbeid?',
    items: K.neem('v5h8-2', 'uitleg', ['u01', 'u03', 'u04', 'u05', 'u09', 'u11', 'u12'], 'a-')
      .concat(K.neem('v5h8-3', 'uitleg', ['u02', 'u04', 'u05', 'u08', 'u09', 'u10'], 'b-')).concat([
    { id: 'h-takel', type: 'twee', v: 'Met een takel til je een zware kist op. Je moet daarvoor 4 m touw inhalen om de kist 1 m op te tillen.<br><b>Verricht je met de takel minder arbeid dan zonder takel?</b> (Verwaarloos wrijving.)', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De kracht wordt 4× zo klein, maar de afstand 4× zo groot: <i>W</i> = <i>Fs</i> blijft gelijk', 'De kracht wordt 4× zo klein en de hoogte blijft 1 m: <i>W</i> = <i>Fs</i> wordt 4× zo klein', 'De takel levert zelf een deel van de energie, dus jij verricht minder arbeid', 'De kist wordt lichter door de takel'], a2: 0,
      fb1: [null, 'Kijk naar <i>W</i> = <i>Fs</i>: wat gebeurt er met de afstand?'], fb2: [null, 'De afstand waarover je trekt wordt groter.', 'Een takel levert geen energie; hij verdeelt de kracht.', 'De zwaartekracht op de kist verandert niet.'],
      uitleg: 'Met de takel is je kracht 4× zo klein, maar je trekt over een 4× zo grote afstand. De arbeid <i>W</i> = <i>Fs</i> is gelijk aan de toename van de zwaarte-energie van de kist.' },
    { id: 'h-koffer', type: 'twee', v: 'Je houdt een koffer 10 minuten stil voor je uit.<br><b>Verricht je spierkracht arbeid op de koffer?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De koffer verplaatst niet: <i>s</i> = 0, dus <i>W</i> = 0', 'Je wordt er moe van, dus er wordt arbeid op de koffer verricht', 'De zwaartekracht verricht arbeid, dus jij ook', 'Je kracht is groter dan de zwaartekracht'], a2: 0,
      fb1: [null, 'Kijk naar <i>W</i> = <i>Fs</i>: hoe groot is de verplaatsing?'], fb2: [null, 'Je spieren zetten wel chemische energie om in warmte, maar op de koffer wordt geen arbeid verricht.', 'Ook de zwaartekracht verricht geen arbeid: de koffer beweegt niet.', 'Bij stilhouden zijn de krachten even groot.'],
      uitleg: 'Arbeid = kracht × verplaatsing. Zonder verplaatsing is <i>W</i> = 0, ook al is stilhouden vermoeiend.' },
    { id: 'h-trap', type: 'twee', v: 'Je loopt een trap op en daarna weer naar beneden.<br><b>Is de arbeid van je spierkracht samen nul?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Je zwaarte-energie is gelijk gebleven, maar er is (bij omhoog én omlaag) warmte ontstaan', 'Omhoog is de arbeid positief en omlaag even groot maar negatief, dus samen is het precies nul', 'Bij het omlaag lopen krijgen je spieren de zwaarte-energie weer terug als chemische energie', 'De zwaarte-energie is na afloop groter'], a2: 0,
      fb1: [null, 'Denk aan de warmte die je lichaam produceert.'], fb2: [null, 'Je zwaarte-energie heft elkaar op, maar de warmte niet.', 'Je spieren kunnen geen energie terugwinnen.', 'Je staat weer op dezelfde hoogte.'],
      uitleg: 'Netto is er geen verandering van zwaarte-energie, maar je spieren hebben omhoog én omlaag energie omgezet in warmte.' }
  ])},

  /* ═══════════ 4 · REKENEN – GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🚀', info: 'Meerdere stappen: <i>W</i><sub>tot</sub> = Δ<i>E</i><sub>k</sub> met motorkracht en wrijving, remmen, hijsen en veren.',
    templates: K.neem('v5h8-2', 'gevorderd', ['g-fiets', 'g-rem', 'g-kraan'], 'a-')
      .concat(K.neem('v5h8-3', 'gevorderd', ['g-kogel-hout'], 'b-'))
      .concat(K.neem('v5h8-2', 'basis', [['b-veer', { titel: 'Veer uitrekken: gemiddelde kracht', voor: GEM }]], 'a-')).concat([
    { id: 'g-inhalen', titel: 'Inhalen: gemiddelde weerstandskracht', steun: ['b-w', 'b-dek'], gen(H) {
        const v1 = H.kies([60, 70, 80]), v2 = v1 + H.kies([20, 30]), s = H.int(15, 35) * 10, m = H.int(9, 16) * 100; const a1 = v1 / 3.6, a2 = v2 / 3.6, dE = 0.5 * m * (a2 * a2 - a1 * a1);
        const Fm = Math.round((dE / s) * H.r(1.15, 1.6) / 50) * 50, F = (Fm * s - dE) / s;
        if (F < 40) return this.gen(H);
        return { tekst: `Een auto (${m} kg) trekt bij het inhalen op van ${v1} km h⁻¹ naar ${v2} km h⁻¹ over een afstand van ${s} m. De motor levert daarbij een gemiddelde kracht van ${Fm} N.<br>Bereken de gemiddelde weerstandskracht tijdens het optrekken.`, antw: F, dim: 'F', sig: 2,
          valk: [[dE / s, 'Dat is de resulterende kracht. De motorkracht moet daarnaast ook de weerstand overwinnen.'], [Fm, 'Dat is de motorkracht.']],
          uitleg: H.uitw([`<i>v</i><sub>begin</sub> = ${v1} km h⁻¹ = ${H.f(a1, 3)} m s⁻¹, <i>v</i><sub>eind</sub> = ${v2} km h⁻¹ = ${H.f(a2, 3)} m s⁻¹`, `<i>m</i> = ${m} kg, <i>s</i> = ${s} m`, `<i>F</i><sub>motor</sub> = ${Fm} N`], Fw, [`${Wtot} = Δ${Ek} → <i>F</i><sub>motor</sub>·<i>s</i> − ${Fw}·<i>s</i> = ½<i>m</i>(<i>v</i>²<sub>eind</sub> − <i>v</i>²<sub>begin</sub>)`, `Δ${Ek} = ½ × ${m} × (${H.f(a2, 3)}² − ${H.f(a1, 3)}²) = ${H.f(dE, 3)} J`, `<i>F</i><sub>motor</sub>·<i>s</i> = ${Fm} × ${s} = ${H.f(Fm * s, 3)} J`, `${Fw} = (${H.f(Fm * s, 3)} − ${H.f(dE, 3)}) / ${s} = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-takel', titel: 'Takel: kracht op het touw', steun: ['b-til'], gen(H) {
        const n = H.kies([2, 4, 6]), m = H.int(30, 120), h = H.n(0.8, 2.5, 2); const W = m * G * h.v, F = W / (n * h.v);
        return { tekst: `Met een takel til je een blok van ${m} kg met constante snelheid ${h.t} m op. Het blok hangt aan ${n} touwen van de takel, dus om het blok ${h.t} m op te tillen haal je ${n} × ${h.t} m touw in. Verwaarloos de wrijving en de massa van de takel.<br>Bereken de kracht waarmee je aan het touw trekt. Bereken eerst de arbeid die nodig is.`, antw: F, dim: 'F', sig: 2,
          valk: [[m * G, 'Dat is de kracht zonder takel. Met de takel trek je over een grotere afstand.'], [W, 'Dat is de arbeid. Deel nog door de afstand touw die je inhaalt.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg, <i>h</i> = ${h.t} m`, `ingehaald touw: <i>s</i> = ${n} × ${h.t} = ${H.f(n * h.v, 3)} m`], '<i>F</i>', [`<i>W</i> = <i>mgh</i> = ${m} × 9,81 × ${h.t} = ${H.f(W, 3)} J`, `<i>W</i> = <i>Fs</i> → <i>F</i> = ${H.f(W, 3)} / ${H.f(n * h.v, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-elastiek', titel: 'Elastiek: snelheid na het wegschieten', steun: ['b-w', 'b-veind'], gen(H) {
        const F = H.n(2.0, 12, 2), u = H.int(5, 15), m = H.n(3, 25, 2); const W = 0.5 * F.v * u / 100, v = Math.sqrt(2 * W / (m.v / 1000));
        return { tekst: `${GEM}<br>Je rekt een elastiek ${u} cm uit; de kracht is dan ${F.t} N. Je schiet er een propje van ${m.t} g mee weg. Alle arbeid van de veerkracht wordt kinetische energie van het propje.<br>Bereken de snelheid van het propje.`, antw: v, dim: 'v', sig: 2,
          valk: [[Math.sqrt(2 * F.v * u / 100 / (m.v / 1000)), 'De kracht was niet de hele tijd ' + F.t + ' N: gebruik de gemiddelde kracht.'], [Math.sqrt(2 * W / m.v), 'Reken de massa om naar kg.']],
          uitleg: H.uitw([`<i>F</i><sub>eind</sub> = ${F.t} N → <i>F</i><sub>gem</sub> = ${H.f(F.v / 2, 3)} N`, `<i>s</i> = ${u} cm = ${H.f(u / 100, 3)} m`, `<i>m</i> = ${m.t} g = ${H.f(m.v / 1000, 3)} kg`], '<i>v</i>', [`<i>W</i> = <i>F</i><sub>gem</sub>·<i>s</i> = ${H.f(F.v / 2, 3)} × ${H.f(u / 100, 3)} = ${H.f(W, 3)} J`, `<i>W</i> = Δ${Ek} = ½<i>mv</i>² → <i>v</i> = √(2 × ${H.f(W, 3)} / ${H.f(m.v / 1000, 3)}) = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-uitrollen', titel: 'Uitrollen: wrijvingskracht', steun: ['b-dek'], gen(H) {
        const v = H.int(10, 25), m = H.int(55, 90), s = H.int(15, 60); const vs = v / 3.6, F = 0.5 * m * vs * vs / s;
        return { tekst: `Een skeeleraar (${m} kg) rijdt ${v} km h⁻¹ en houdt op met afzetten. Na ${s} m staat hij stil.<br>Bereken de gemiddelde wrijvingskracht op de skeeleraar.`, antw: F, dim: 'F', sig: 2,
          valk: [[0.5 * m * v * v / s, 'Reken de snelheid om naar m s⁻¹.'], [m * vs * vs / s, 'Vergeet de ½ in ½<i>mv</i>² niet.']],
          uitleg: H.uitw([`<i>m</i> = ${m} kg`, `<i>v</i><sub>begin</sub> = ${v} km h⁻¹ = ${H.f(vs, 3)} m s⁻¹, <i>v</i><sub>eind</sub> = 0`, `<i>s</i> = ${s} m`], Fw, [`${Ww} = Δ${Ek} → −${Fw}·<i>s</i> = 0 − ½<i>mv</i>²`, `½<i>mv</i>² = ½ × ${m} × ${H.f(vs, 3)}² = ${H.f(0.5 * m * vs * vs, 3)} J`, `${Fw} = ${H.f(0.5 * m * vs * vs, 3)} / ${s} = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-scooter', titel: 'Scooter trekt op: snelheid met wrijving', steun: ['b-w', 'b-veind'], gen(H) {
        const Fm = H.int(10, 30) * 10, F2 = H.int(2, 8) * 10, s = H.int(5, 15) * 10, m = H.int(12, 20) * 10; const W = (Fm - F2) * s, v = Math.sqrt(2 * W / m);
        if (F2 >= Fm * 0.6) return this.gen(H);
        return { tekst: `Een scooter met berijder (${m} kg) trekt vanuit stilstand op. Over ${s} m is de motorkracht ${Fm} N en de wrijvingskracht ${F2} N.<br>Bereken de snelheid na ${s} m.`, antw: v, dim: 'v', sig: 2,
          valk: [[Math.sqrt(2 * Fm * s / m), 'Dat is de snelheid zonder wrijving. De wrijvingsarbeid is negatief.']],
          uitleg: H.uitw([`<i>F</i><sub>motor</sub> = ${Fm} N, ${Fw} = ${F2} N`, `<i>s</i> = ${s} m, <i>m</i> = ${m} kg, <i>v</i><sub>begin</sub> = 0`], '<i>v</i><sub>eind</sub>', [`${Wtot} = ${Fm} × ${s} − ${F2} × ${s} = ${H.f(W, 3)} J`, `${Wtot} = Δ${Ek} = ½<i>mv</i>² → <i>v</i> = √(2 × ${H.f(W, 3)} / ${m}) = ${H.f(v, 3)} m s⁻¹`]) }; } }
  ])}
  ]
});
})();
