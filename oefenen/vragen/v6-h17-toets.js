/* Individueel oefenen – VWO 6 · H17 Modelleren · Toets heel hoofdstuk
   Per les 1 vraag uit Model lezen + 1 uit Zelf modelleren, plus grote opgaven (hieronder) in de stijl van de
   CE-modelopgaven: een situatie, een model dat je moet afmaken en laten lopen, en een uitkomst.
   Geen feedback tijdens de toets; aan het eind een overzicht per les.
   Let op: gemengd.js maakt hieruit ook 'v6h17-gemengd'. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const V = window.V6H17, { mt, g, draai, omg } = V;

window.OEFENSETS['v6h17-toets'] = V.schoon({
  type: 'toets',
  titel: 'Toets hoofdstuk 17 – Modelleren',
  boek: 'tabs Uitleg en CE-modellen',
  intro: 'Je krijgt vragen over het lezen van modellen en opdrachten waarin je zelf een model afmaakt en laat lopen. Daarna volgen grote opgaven zoals op het CE. Je ziet pas aan het eind wat goed en fout was. Houd je rekenmachine en BiNaS bij de hand.',
  delen: [1, 2, 3, 4, 5, 6].map(n => ({ par: 'v6h17-' + n, uit: { uitleg: 1, gevorderd: 1 } })),
  nCombi: 3,
  combiNaam: 'Grote opgaven',
  combi: [
    { id: 'c-parachute', titel: 'Parachutesprong', punten: 4, gen(H) {
        const m = H.kies([75, 85, 95]), tp = H.kies([8, 10, 12]), h0 = H.kies([1000, 1200, 1500]);
        const R = `Als t > ${tp} Dan\n  k = …\nAnders\n  k = 0,24\nEindAls\nFz = m*g\nFw = k*v^2\nFres = Fz - Fw\na = Fres/m\nv = v + a*dt\nh = h - v*dt\nt = t + dt\n…`, S = `t = 0\nh = ${h0}\nv = 0\nm = ${m}\ng = 9,81\ndt = 0,01`;
        const ve = 5.0, kp = m * 9.81 / (ve * ve);
        const r = draai(R.replace('k = …', 'k = ' + mt(+kp.toPrecision(3))).replace(/…$/, 'Als h < 0 Dan Stop EindAls'), S);
        return { tekst: `Een parachutist (${m} kg, met uitrusting) springt op ${h0} m hoogte uit een vliegtuig. Omlaag is positief. Na ${tp} s gaat de parachute open. Met open parachute is de eindsnelheid 5,0 m s⁻¹.<br>Bereken eerst de waarde van <i>k</i> met open parachute en vul die in regel 2 in. Maak de stopvoorwaarde in regel 13 af en laat het model lopen.<br>Hoe lang duurt de sprong, vanaf het vliegtuig tot de grond?`, fig: omg({ titel: 'Parachutesprong', regels: R, start: S, x: 't', y: ['v'], eenheden: { t: 's', v: 'm s⁻¹', h: 'm', a: 'm s⁻²' } }), antw: r.eind.t, dim: 't', sig: 2, eenheid: 's',
          uitleg: `<p><i>k</i> met parachute: bij de eindsnelheid is <i>kv</i>² = <i>mg</i>, dus <i>k</i> = ${m} × 9,81 / 5,0² = ${g(kp, 3)} kg m⁻¹.</p><p>Stopvoorwaarde: <code>Als h &lt; 0 Dan Stop EindAls</code>.</p><p>Het model stopt op <i>t</i> = {{ANTW}}.</p>`,
          valk: [[tp + h0 / 5.0, 'De parachutist valt na het opengaan niet de hele hoogte met 5,0 m s⁻¹: in de vrije val heeft hij al een stuk afgelegd.']] }; } },
    { id: 'c-basket', titel: 'Vrije worp', punten: 3, gen(H) {
        const v0 = H.kies([7.0, 7.2, 7.4]), a = H.kies([50, 52, 55]), h0 = H.kies([2.0, 2.1, 2.2]);
        const R = `ax = 0\nay = -g\nvx = vx + ax*dt\nvy = vy + ay*dt\nx = x + vx*dt\ny = y + vy*dt\nt = t + dt\n…`, S = `t = 0\ndt = 0,001\ng = 9,81\nx = 0\ny = ${mt(h0)}\nvx = …\nvy = …`;
        const r = draai(R.replace('…', 'Als y < 3,05 EN vy < 0 Dan Stop EindAls'), S.replace('vx = …', `vx = ${v0}*cos(${a})`).replace('vy = …', `vy = ${v0}*sin(${a})`));
        return { tekst: `Een basketballer gooit de bal vanaf ${mt(h0)} m hoogte met ${mt(v0)} m s⁻¹ onder een hoek van ${a}° met de horizontaal. De ring hangt op 3,05 m. Luchtweerstand verwaarloos je.<br>Vul de startwaarden van <i>v</i><sub>x</sub> en <i>v</i><sub>y</sub> in. Maak de stopvoorwaarde: het model moet stoppen als de bal <b>dalend</b> de hoogte van de ring passeert. Laat het model lopen.<br>Op welke horizontale afstand van de werper passeert de bal dalend de hoogte van de ring?`, fig: omg({ titel: 'Vrije worp', regels: R, start: S, x: 'x', y: ['y'], eenheden: { x: 'm', y: 'm', t: 's' } }), antw: r.eind.x, dim: 'L', sig: 3, eenheid: 'm',
          uitleg: `<p><code>vx = ${mt(v0)}*cos(${a})</code> en <code>vy = ${mt(v0)}*sin(${a})</code>; stopvoorwaarde <code>Als y &lt; 3,05 EN vy &lt; 0 Dan Stop EindAls</code> (zoals in CE 2022-I). Het model geeft <i>x</i> = {{ANTW}}.</p>`,
          valk: [[draai(R.replace('…', 'Als y > 3,05 Dan Stop EindAls'), S.replace('vx = …', `vx = ${v0}*cos(${a})`).replace('vy = …', `vy = ${v0}*sin(${a})`)).eind.x, 'Dat is waar de bal stijgend de hoogte van de ring passeert.']] }; } },
    { id: 'c-auto', titel: 'Optrekken tot 100 km/h', punten: 4, gen(H) {
        const m = H.kies([1100, 1250, 1400]), Fm = H.kies([2500, 3000, 3500]), k = H.kies([0.35, 0.40]), Fr = H.kies([150, 200]);
        const R = `Flucht = k*v^2\nFres = …\na = Fres/m\nv = v + a*dt\nx = x + v*dt\nt = t + dt\n…`, S = `t = 0\nx = 0\nv = 0\nm = ${m}\nFmotor = ${Fm}\nk = ${mt(k)}\nFrol = ${Fr}\ndt = 0,01`;
        const r = draai(R.replace('Fres = …', 'Fres = Fmotor - Flucht - Frol').replace(/…$/, 'Als v > 100/3,6 Dan Stop EindAls'), S);
        return { tekst: `Een auto (${m} kg) trekt op vanuit stilstand met een constante motorkracht van ${Fm} N. De luchtweerstand is <i>k</i>·<i>v</i>² en de rolweerstand ${Fr} N.<br>Maak regel 2 en de stopvoorwaarde (bij 100 km h⁻¹) af en laat het model lopen.<br>Hoe lang duurt het optrekken tot 100 km h⁻¹?`, fig: omg({ titel: 'Optrekken', regels: R, start: S, x: 't', y: ['v'], eenheden: { t: 's', x: 'm', v: 'm s⁻¹' } }), antw: r.eind.t, dim: 't', sig: 2, eenheid: 's',
          uitleg: `<p>Regel 2: <code>Fres = Fmotor - Flucht - Frol</code>. Stopvoorwaarde: <code>Als v &gt; 100/3,6 Dan Stop EindAls</code> (100 km h⁻¹ = 27,8 m s⁻¹). Het model stopt op <i>t</i> = {{ANTW}}.</p>`,
          valk: [[(100 / 3.6) * m / Fm, 'Je rekende zonder weerstand. Reken met het model.']] }; } }
  ]
});
})();
