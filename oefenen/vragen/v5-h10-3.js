/* Individueel oefenen – VWO 5 · H10 Magnetische velden · §10.3 De lorentzkracht
   Bron: Polaris natuurkunde vwo 5, blz. 144–149, opgaven 22–32. Gebruikt window.V5H10 (v5-h10-1.js).
   Cirkelbaan (r = mv/(Bq)) en Hall-spanning (U = Bvb) staan alleen in de opgaven: alleen in gevorderd, formule in de vraag. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const D = window.V5H10, EL = D.EL, ME = D.ME, MP = D.MP, G = D.G;
const DEELTJE = { proton: { q: 1, m: MP, s: '+', naam: 'proton' }, elektron: { q: -1, m: ME, s: '−', naam: 'elektron' } };
const GEEN = 'Er werkt geen lorentzkracht';
const vlak = ['r', 'l', 'o', 'n'];

window.OEFENSETS['v5h10-3'] = {
  titel: '§10.3 De lorentzkracht',
  boek: 'Polaris vwo 5, §10.3 (blz. 144–145)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Lorentzkracht op een stroomdraad en op een bewegend deeltje, de linkerhandregel, elektromotor en luidspreker.',
    items: [
    { id: 't01', v: 'Wat is de lorentzkracht?', o: ['De kracht die een magnetisch veld uitoefent op een stroomdraad of een bewegend geladen deeltje', 'De kracht die de noordpool van een magneet uitoefent op de zuidpool van een andere magneet', 'De kracht tussen twee geladen bolletjes', 'De kracht die een magnetisch veld uitoefent op een stilstaand stuk ijzer, nikkel of kobalt'], a: 0, uitleg: 'Een magnetisch veld oefent een kracht uit op een draad waar stroom door gaat: de lorentzkracht.' },
    { id: 't02', v: 'Welke richting heeft de lorentzkracht ten opzichte van het magnetisch veld?', o: ['Loodrecht op het veld', 'In de richting van het veld', 'Tegen het veld in', 'Naar de noordpool toe'], a: 0, fb: [null, 'Dan zou het staafje naar de noordpool gaan; het rolt opzij.', 'Nee.', 'Nee: hij staat loodrecht op het veld.'], uitleg: 'De lorentzkracht staat loodrecht op <i>B</i> én loodrecht op de stroom.' },
    { id: 't03', v: 'Met welke formule bereken je de lorentzkracht op een stroomdraad?', o: ['<i>F</i><sub>L</sub> = <i>BIl</i>', '<i>F</i><sub>L</sub> = <i>Bqv</i>', '<i>F</i><sub>L</sub> = <i>BI</i>/<i>l</i>', '<i>F</i><sub>L</sub> = <i>qE</i>'], a: 0, fb: [null, 'Dat is voor een bewegend deeltje.', 'Nee: <i>F</i> is evenredig met <i>l</i>.', 'Dat is de elektrische kracht.'], uitleg: '<i>F</i><sub>L</sub> = <i>B</i>·<i>I</i>·<i>l</i>.' },
    { id: 't04', v: 'Wat is <i>l</i> in <i>F</i><sub>L</sub> = <i>BIl</i>?', o: ['De lengte van het deel van de stroomdraad dat in het magnetisch veld ligt', 'De totale lengte van de stroomdraad in de schakeling, van pool tot pool', 'De afstand van de stroomdraad tot de dichtstbijzijnde pool van de magneet', 'De lengte van de magneet'], a: 0, uitleg: 'Alleen het stuk draad in het veld telt, in m.' },
    { id: 't05', v: 'Wanneer geldt <i>F</i><sub>L</sub> = <i>BIl</i>?', o: ['Alleen als <i>B</i> en <i>I</i> loodrecht op elkaar staan', 'Altijd', 'Alleen als <i>B</i> en <i>I</i> evenwijdig aan elkaar zijn', 'Alleen voor de windingen in een spoel'], a: 0, uitleg: 'De formule geldt alleen als <i>B</i> ⊥ <i>I</i>. Is de stroom evenwijdig aan <i>B</i>, dan is er geen lorentzkracht.' },
    { id: 't06', v: 'Wat stellen duim, wijsvinger en middelvinger voor bij de linkerhandregel?', o: ['Duim: <i>F</i><sub>L</sub>; wijsvinger: <i>B</i>; middelvinger: <i>I</i>', 'Duim: <i>I</i>; wijsvinger: <i>B</i>; middelvinger: <i>F</i><sub>L</sub>', 'Duim: <i>B</i>; wijsvinger: <i>F</i><sub>L</sub>; middelvinger: <i>I</i>', 'Duim: <i>F</i><sub>L</sub>; wijsvinger: <i>I</i>; middelvinger: <i>B</i>'], a: 0, uitleg: 'Duim = <i>F</i><sub>L</sub>, wijsvinger = <i>B</i>, middelvinger = <i>I</i> (figuur 10.11).' },
    { id: 't07', v: 'Welke energieomzetting vindt plaats in een elektromotor?', o: ['Elektrische energie → bewegingsenergie', 'Bewegingsenergie → elektrische energie', 'Elektrische energie → magnetische energie', 'Warmte → bewegingsenergie'], a: 0, fb: [null, 'Dat is een dynamo (§10.4).', 'Nee.', 'Nee.'], uitleg: 'Een stroomvoerende spoel in een magnetisch veld gaat draaien door de lorentzkracht.' },
    { id: 't08', v: 'Welk apparaat zet elektrische energie om in bewegingsenergie door lorentzkrachten op een spoel aan een conus?', o: ['Een luidspreker', 'Een microfoon', 'Een dynamo', 'Een kompas'], a: 0, uitleg: 'Een luidspreker.' },
    { id: 't09', v: 'Met welke formule bereken je de lorentzkracht op een bewegend geladen deeltje?', o: ['<i>F</i><sub>L</sub> = <i>Bqv</i>', '<i>F</i><sub>L</sub> = <i>BIl</i>', '<i>F</i><sub>L</sub> = <i>qv</i>/<i>B</i>', '<i>F</i><sub>L</sub> = ½<i>mv</i>²'], a: 0, uitleg: '<i>F</i><sub>L</sub> = <i>B</i>·<i>q</i>·<i>v</i> met <i>q</i> in C en <i>v</i> in m s⁻¹.' },
    { id: 't10', v: 'Wat is het gevolg van de lorentzkracht op een bewegend geladen deeltje?', o: ['De richting van het deeltje verandert', 'Het deeltje gaat sneller', 'Het deeltje staat stil', 'Het deeltje beweegt naar de noordpool'], a: 0, uitleg: 'De kracht staat loodrecht op de snelheid: het deeltje buigt af.' },
    { id: 't11', v: 'Hoe gebruik je de linkerhandregel bij een bewegend <b>positief</b> deeltje?', o: ['Middelvinger in de richting van de snelheid', 'Middelvinger tegen de snelheid in', 'Duim in de richting van de snelheid', 'Wijsvinger in de richting van de snelheid'], a: 0, uitleg: 'Bij een positief deeltje is de "stroom" in de richting van <i>v</i>.' },
    { id: 't12', v: 'Hoe gebruik je de linkerhandregel bij een bewegend <b>elektron</b>?', o: ['Middelvinger tegen de richting van de snelheid in', 'Middelvinger in de richting van de snelheid', 'Je gebruikt dan de rechterhand', 'Bij een elektron werkt geen lorentzkracht'], a: 0, uitleg: 'Een negatief deeltje: de stroomrichting is tegengesteld aan <i>v</i>.' },
    { id: 't13', v: 'Een staafje op twee rails rolt door de lorentzkracht naar links. Je draait de stroom om. Wat gebeurt er?', o: ['Het staafje rolt naar rechts', 'Het staafje rolt nog steeds naar links', 'Het staafje blijft liggen', 'Het staafje springt omhoog'], a: 0, uitleg: 'Stroom omdraaien = lorentzkracht omdraaien.' },
    { id: 't14', v: 'Waar werkt <b>geen</b> lorentzkracht op?', o: ['Op een neutron dat door een magnetisch veld beweegt', 'Op een elektron dat door een magnetisch veld beweegt', 'Op een stroomdraad loodrecht op het veld', 'Op een proton dat loodrecht op het veld beweegt'], a: 0, uitleg: 'Een neutron heeft geen lading: <i>q</i> = 0, dus <i>F</i><sub>L</sub> = 0. Ook γ-straling wordt niet afgebogen.' },
    { id: 't15', v: 'Een spoel van 500 windingen zit in een magnetisch veld. Hoe groot is de lorentzkracht op één zijde, vergeleken met één winding?', o: ['500 keer zo groot', 'Even groot', '500 keer zo klein', '250 keer zo groot'], a: 0, uitleg: 'Voorbeeld 2: de kracht op één winding × 500.' },
    { id: 't16', v: 'Wat is de eenheid tesla, uitgedrukt in SI-grondeenheden?', o: ['kg A⁻¹ s⁻²', 'kg m s⁻²', 'N A m', 'A m kg⁻¹'], a: 0, fb: [null, 'Dat is de newton.', 'Dat is een product, geen quotiënt: <i>B</i> = <i>F</i>/(<i>Il</i>).', 'Nee.'], uitleg: 'Opgave 24: <i>B</i> = <i>F</i>/(<i>Il</i>) → kg m s⁻²/(A m) = kg A⁻¹ s⁻².' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'F = BIl en F = Bqv invullen en omschrijven (lading en massa in BiNaS tabel 7A/7B), spoel met N windingen, en de linkerhandregel.',
    templates: [
    { id: 'b-BIl', titel: 'Lorentzkracht op een stroomdraad', gen(H) {
        const B = H.n(0.020, 0.50, 2), I = H.n(0.50, 15, 2), l = H.n(2.0, 25, 2), F = B.v * I.v * l.v * 1e-2;
        return { tekst: `Een draad ligt loodrecht op een homogeen magnetisch veld van ${B.t} T. Er ligt ${l.t} cm van de draad in het veld en er loopt ${I.t} A door.<br>Bereken de lorentzkracht op de draad.`, antw: F, dim: 'F', sig: 2, eenheid: 'mN',
          valk: [[B.v * I.v * l.v, 'Reken cm om naar m.']],
          uitleg: H.uitw([`<i>B</i> = ${B.t} T, <i>I</i> = ${I.t} A`, `<i>l</i> = ${l.t} cm = ${H.f(l.v * 1e-2, 2)} m`], '<i>F</i><sub>L</sub>', [`<i>F</i><sub>L</sub> = <i>BIl</i> = ${B.t} × ${I.t} × ${H.f(l.v * 1e-2, 2)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'b-BIl-B', titel: 'Magnetische inductie uit de lorentzkracht', gen(H) {
        const F = H.n(5.0, 90, 2), I = H.n(1.0, 12, 2), l = H.n(3.0, 20, 2), B = F.v * 1e-3 / (I.v * l.v * 1e-2);
        return { tekst: `Op een stroomdraad loodrecht op een homogeen magnetisch veld werkt een lorentzkracht van ${F.t} mN. Er loopt ${I.t} A door de draad en er ligt ${l.t} cm draad in het veld.<br>Bereken de magnetische inductie.`, antw: B, dim: 'Bm', sig: 2, eenheid: 'T',
          valk: [[F.v / (I.v * l.v), 'Reken mN om naar N en cm naar m.'], [F.v * 1e-3 * I.v * l.v * 1e-2, 'Omschrijven: <i>B</i> = <i>F</i>/(<i>Il</i>).']],
          uitleg: H.uitw([`<i>F</i><sub>L</sub> = ${H.f(F.v * 1e-3, 2)} N, <i>I</i> = ${I.t} A`, `<i>l</i> = ${H.f(l.v * 1e-2, 2)} m`], '<i>B</i>', [`<i>B</i> = <i>F</i><sub>L</sub>/(<i>Il</i>) = ${H.f(F.v * 1e-3, 2)} / (${I.t} × ${H.f(l.v * 1e-2, 2)}) = ${H.f(B, 3)} T`]) }; } },
    { id: 'b-wind', titel: 'Lorentzkracht op een spoel (voorbeeld 2)', gen(H) {
        const N = H.kies([50, 100, 200, 250, 400, 500]), B = H.n(0.050, 0.40, 2), I = H.n(0.20, 2.5, 2), l = H.n(2.0, 8.0, 2), F = N * B.v * I.v * l.v * 1e-2;
        return { tekst: `Een spoel in een elektromotor heeft ${N} windingen. Eén zijde van de spoel is ${l.t} cm lang en staat loodrecht op een magnetisch veld van ${B.t} T. Door de spoel loopt ${I.t} A.<br>Bereken de totale lorentzkracht op deze zijde van de spoel.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[B.v * I.v * l.v * 1e-2, 'Dat is voor één winding. Vermenigvuldig met het aantal windingen.']],
          uitleg: H.uitw([`<i>N</i> = ${N}, <i>B</i> = ${B.t} T, <i>I</i> = ${I.t} A`, `<i>l</i> = ${H.f(l.v * 1e-2, 2)} m`], '<i>F</i><sub>L</sub>', [`één winding: <i>F</i> = <i>BIl</i> = ${H.f(B.v * I.v * l.v * 1e-2, 3)} N`, `${N} windingen: <i>F</i><sub>L</sub> = ${N} × ${H.f(B.v * I.v * l.v * 1e-2, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'b-Bqv', titel: 'Lorentzkracht op een bewegend deeltje', gen(H) {
        const d = DEELTJE[H.kies(['proton', 'elektron'])], B = H.n(0.10, 1.5, 2), v = H.n(1.0, 9.0, 2), e = H.kies([5, 6, 7]), F = B.v * EL * v.v * 10 ** e;
        return { tekst: `Een ${d.naam} beweegt met ${v.t}·10${'⁵⁶⁷'[e - 5]} m s⁻¹ loodrecht op een magnetisch veld van ${B.t} T.<br>Bereken de lorentzkracht op het ${d.naam}. Zoek de lading op in BiNaS tabel 7A.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[B.v * v.v * 10 ** e, 'Vergeet de lading <i>e</i> = 1,602·10⁻¹⁹ C niet.']],
          uitleg: H.uitw([`<i>B</i> = ${B.t} T`, `<i>v</i> = ${H.f(v.v * 10 ** e, 2)} m s⁻¹`, '<i>q</i> = <i>e</i> = 1,602·10⁻¹⁹ C (BiNaS 7A)'], '<i>F</i><sub>L</sub>', [`<i>F</i><sub>L</sub> = <i>Bqv</i> = ${B.t} × 1,602·10⁻¹⁹ × ${H.f(v.v * 10 ** e, 2)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'b-Bqv-B', titel: 'Magnetische inductie uit de kracht op een proton (opgave 29)', gen(H) {
        const v = H.n(1.0, 9.0, 2), F = H.n(1.0, 9.0, 2), B = F.v * 1e-12 / (EL * v.v * 1e7);
        if (B < 0.05 || B > 5) return this.gen(H);
        return { tekst: `Een proton beweegt met ${v.t}·10⁷ m s⁻¹ loodrecht op een magnetisch veld. De lorentzkracht op het proton is ${F.t}·10⁻¹² N.<br>Bereken de magnetische inductie. Zoek de lading op in BiNaS tabel 7A.`, antw: B, dim: 'Bm', sig: 2, eenheid: 'T',
          valk: [[F.v * 1e-12 * EL * v.v * 1e7, 'Omschrijven: <i>B</i> = <i>F</i>/(<i>qv</i>).']],
          uitleg: H.uitw([`<i>F</i><sub>L</sub> = ${F.t}·10⁻¹² N`, `<i>v</i> = ${v.t}·10⁷ m s⁻¹`, '<i>q</i> = 1,602·10⁻¹⁹ C'], '<i>B</i>', [`<i>B</i> = <i>F</i><sub>L</sub>/(<i>qv</i>) = ${F.t}·10⁻¹² / (1,602·10⁻¹⁹ × ${v.t}·10⁷) = ${H.f(B, 3)} T`]) }; } },
    { id: 'b-lhr', titel: 'Linkerhandregel bij een stroomdraad', gen(H) {
        const vraagB = H.r(0, 1) < 0.3;
        if (vraagB) { const Ik = H.kies(Object.keys(D.RICHT)); let Fk; do { Fk = H.kies(Object.keys(D.RICHT)); } while (Fk === Ik || Fk === D.TEGEN[Ik]);
          const Bk = D.richtVan(D.kruis(D.RICHT[Fk], D.RICHT[Ik]));
          return { mc: true, v: 'Op een stroomdraad werkt een lorentzkracht. De tekening toont de richting van de stroom <i>I</i> en van de lorentzkracht <i>F</i><sub>L</sub>.<br><b>Welke richting heeft het magnetische veld?</b>', fig: D.svgRicht([{ d: Ik, lab: 'I', k: '#e8590c' }, { d: Fk, lab: 'F<tspan font-size="11" dy="4">L</tspan>', k: '#2b8a3e' }]), o: D.richtOpties(Bk),
            uitleg: `Linkerhand: duim langs <i>F</i><sub>L</sub> (${D.NAAM[Fk]}), middelvinger langs <i>I</i> (${D.NAAM[Ik]}). Je wijsvinger wijst dan <b>${D.NAAM[Bk]}</b>: dat is <i>B</i>.` }; }
        const Ik = H.kies(Object.keys(D.RICHT)); let Bk = H.kies(Object.keys(D.RICHT)); if (H.r(0, 1) < 0.85) while (Bk === Ik || Bk === D.TEGEN[Ik]) Bk = H.kies(Object.keys(D.RICHT));
        const goed = D.lorentz(Ik, Bk);
        return { mc: true, v: 'Een stroomdraad ligt in een magnetisch veld. De tekening toont de richting van de stroom <i>I</i> en van het magnetische veld <i>B</i>.<br><b>Welke richting heeft de lorentzkracht op de draad?</b>', fig: D.svgRicht([{ d: Ik, lab: 'I', k: '#e8590c' }, { d: Bk, lab: 'B', k: '#1c7ed6', veld: Ik !== 'u' && Ik !== 'i' }]), o: D.richtOpties(goed, GEEN, !!goed && H.r(0, 1) < 0.3),
          uitleg: goed ? `Linkerhand: wijsvinger langs <i>B</i> (${D.NAAM[Bk]}), middelvinger langs <i>I</i> (${D.NAAM[Ik]}). Je duim wijst dan <b>${D.NAAM[goed]}</b>.` : 'De stroom loopt evenwijdig aan het veld. Dan is er geen lorentzkracht.' }; } },
    { id: 'b-lhr-deeltje', titel: 'Linkerhandregel bij een bewegend deeltje', gen(H) {
        const soort = H.kies(['proton', 'proton', 'elektron', 'elektron', 'neutron']), vk = H.kies(vlak), Bk = H.kies(['u', 'i', 'u', 'i', ...vlak.filter(k => k !== vk && k !== D.TEGEN[vk])]);
        const teken = soort === 'proton' ? 1 : soort === 'elektron' ? -1 : 0, goed = teken ? D.lorentz(vk, Bk, teken) : null;
        return { mc: true, v: `Een ${soort} beweegt met snelheid <i>v</i> door een magnetisch veld <i>B</i> (zie de tekening).<br><b>Welke richting heeft de lorentzkracht op het ${soort} op dit moment?</b>`, fig: D.svgRicht([{ d: vk, lab: 'v', k: '#e8590c' }, { d: Bk, lab: 'B', k: '#1c7ed6' }], { deeltje: soort === 'proton' ? '+' : soort === 'elektron' ? '−' : '0' }), o: D.richtOpties(goed, GEEN, !!goed && H.r(0, 1) < 0.3),
          uitleg: !teken ? 'Een neutron heeft geen lading, dus <i>F</i><sub>L</sub> = <i>Bqv</i> = 0.' : `${teken > 0 ? 'Positief deeltje: middelvinger in de richting van <i>v</i>' : 'Elektron (negatief): middelvinger tegen <i>v</i> in, dus ' + D.NAAM[D.TEGEN[vk]]}; wijsvinger langs <i>B</i> (${D.NAAM[Bk]}). Je duim wijst <b>${D.NAAM[goed]}</b>.` }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Richting van de lorentzkracht, de elektromotor en commutator, luidspreker, straling in een magnetisch veld.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een stroomdraad ligt loodrecht op een magnetisch veld. Je draait zowel de magneet als de stroomrichting om.<br><b>Wat gebeurt er met de richting van de lorentzkracht?</b>', o1: ['Die blijft gelijk', 'Die draait om'], a1: 0,
      o2: ['Wijs- én middelvinger omdraaien laat de duim dezelfde kant op wijzen', 'Twee keer omdraaien geeft een kracht die twee keer zo groot is', 'Elke verandering draait de kracht om', 'De kracht wordt nul'], a2: 0,
      fb1: [null, 'Probeer het met je linkerhand: draai twee vingers om.'], fb2: [null, 'De grootte blijft gelijk.', 'Twee keer omdraaien heft elkaar op.', 'Nee.'], uitleg: 'Opgave 25b.' },
    { id: 'u02', type: 'twee', v: 'Is de lorentzkracht een aantrekkende of een afstotende kracht, zoals de elektrische kracht?<br><b>Wat past het best?</b>', o1: ['Geen van beide: het is een dwarse kracht', 'Een aantrekkende kracht, net als bij massa', 'Een afstotende kracht'], a1: 0,
      o2: ['Hij staat loodrecht op het veld en op de stroom, niet langs de verbindingslijn', 'Hij werkt langs de veldlijnen naar de noordpool van de magneet toe', 'Hij werkt van de noordpool af', 'Hij werkt in de richting van de stroom en versnelt de elektronen in de draad'], a2: 0,
      fb1: [null, 'Het staafje rolt opzij, niet naar de magneet.', 'Het staafje rolt opzij, niet van de magneet af.'], fb2: [null, 'Nee: loodrecht op het veld.', 'Nee.', 'Nee: loodrecht op de stroom.'], uitleg: 'Opgave 22.' },
    { id: 'u03', type: 'twee', v: 'Bij het radioactief verval van een stof gaan α-, β- en γ-straling door een magnetisch veld. α en β buigen af naar tegengestelde kanten.<br><b>Hoe gaat de γ-straling?</b>', o1: ['Rechtdoor', 'Ze buigt af, net als α'], a1: 0,
      o2: ['γ-straling heeft geen lading, dus er werkt geen lorentzkracht', 'γ-straling gaat met de lichtsnelheid en is te snel om af te buigen', 'γ-straling wordt teruggekaatst', 'γ-straling is negatief geladen, net als de elektronen van β'], a2: 0,
      fb1: [null, 'Waarop werkt de lorentzkracht?'], fb2: [null, 'Ook snelle geladen deeltjes buigen af.', 'Nee.', 'γ is elektromagnetische straling zonder lading.'], uitleg: 'Opgave 30b.' },
    { id: 'u04', type: 'twee', v: 'β-straling (elektronen) wordt in een magnetisch veld sterker afgebogen dan α-straling, terwijl de lading van α twee keer zo groot is.<br><b>Hoe kan dat?</b>', o1: ['Een β-deeltje is veel lichter', 'Een β-deeltje heeft meer lading'], a1: 0,
      o2: ['Een α-deeltje is veel zwaarder (en langzamer): dezelfde orde van kracht buigt de baan veel minder af', 'Een elektron is positief en wordt daardoor sterker door het magnetisch veld aangetrokken', 'Op een α-deeltje werkt geen lorentzkracht, omdat de lading van de protonen in de kern vastzit', 'Een α-deeltje beweegt evenwijdig aan het veld'], a2: 0,
      fb1: [null, 'De lading van α is juist groter.'], fb2: [null, 'Een elektron is negatief.', 'α heeft lading, dus wel.', 'Beide bewegen door hetzelfde veld.'], uitleg: 'Opgave 30d.' },
    { id: 'u05', type: 'twee', v: 'In een elektromotor met koolborstels draait een winding in een magnetisch veld.<br><b>Wat doet de commutator?</b>', o1: ['Hij draait de stroom in de winding steeds op het juiste moment om', 'Hij maakt het magnetische veld sterker als de motor sneller draait'], a1: 0,
      o2: ['Zo blijft de lorentzkracht de winding steeds dezelfde kant op laten draaien', 'Zo wordt de stroom in de winding steeds groter en gaat de motor sneller', 'Zo loopt er geen stroom meer als de winding evenwijdig aan het veld staat', 'Zo wordt de motor een dynamo'], a2: 0,
      fb1: [null, 'Het veld komt van de magneet.'], fb2: [null, 'De stroomsterkte verandert niet.', 'Er blijft stroom lopen.', 'Nee.'], uitleg: 'Opgave 28d: zonder ompolen zou de winding heen en weer gaan schommelen.' },
    { id: 'u06', type: 'twee', v: 'Je wilt een elektromotor een grotere kracht laten leveren.<br><b>Wat helpt?</b>', o1: ['Meer windingen of een grotere stroom', 'Langere aansluitdraden naar de bron'], a1: 0,
      o2: ['<i>F</i><sub>L</sub> = <i>BIl</i> per winding: groter <i>B</i>, <i>I</i>, <i>l</i> of meer windingen geeft een grotere kracht', '<i>F</i><sub>L</sub> = <i>BIl</i>: een langere aansluitdraad geeft een grotere <i>l</i> en dus meer kracht', 'Een kleinere stroom geeft minder weerstand in de draad, dus blijft er meer kracht over', 'De kracht hangt alleen van de magneet af'], a2: 0,
      fb1: [null, 'Alleen draad in het veld telt.'], fb2: [null, 'Alleen het deel in het veld telt.', 'Minder stroom is minder kracht.', 'Ook stroom en windingen tellen.'], uitleg: '<i>F</i><sub>L</sub> = <i>NBIl</i>.' },
    { id: 'u07', type: 'twee', v: 'Een elektron beweegt van links naar rechts door een verticaal magnetisch veld. De lorentzkracht wijst het papier uit.<br><b>Welke kant op lopen de veldlijnen?</b>', o1: ['Omlaag', 'Omhoog'], a1: 0,
      o2: ['Elektron: middelvinger naar links (tegen <i>v</i> in), duim het papier uit → wijsvinger omlaag', 'Elektron: middelvinger naar rechts (met <i>v</i> mee), duim het papier uit → wijsvinger omhoog', 'Veldlijnen lopen altijd omlaag', 'Bij een elektron gebruik je de rechterhand: duim naar rechts → vingers wijzen omhoog'], a2: 0,
      fb1: [null, 'Let op: een elektron is negatief.'], fb2: [null, 'Dat geldt voor een positief deeltje.', 'Nee.', 'Je gebruikt de linkerhand, met de stroom tegen <i>v</i> in.'], uitleg: 'Opgave 26.' },
    { id: 'u08', type: 'twee', v: 'Een geladen deeltje beweegt in een bellenvat in een spiraal. Door botsingen neemt zijn snelheid af.<br><b>Beweegt het naar de binnenkant of de buitenkant van de spiraal?</b>', o1: ['Naar de binnenkant', 'Naar de buitenkant'], a1: 0,
      o2: ['Hoe kleiner de snelheid, hoe kleiner de straal van de baan', 'Hoe kleiner de snelheid, hoe groter de straal', 'De lorentzkracht neemt toe als het deeltje afremt', 'De straal hangt niet van de snelheid af'], a2: 0,
      fb1: [null, 'Kijk naar <i>r</i> = <i>mv</i>/(<i>Bq</i>).'], fb2: [null, 'Andersom: <i>r</i> is evenredig met <i>v</i>.', 'De lorentzkracht wordt juist kleiner.', 'Wel: <i>r</i> ∝ <i>v</i>.'], uitleg: 'Opgave 31: <i>r</i> = <i>mv</i>/(<i>Bq</i>), dus de straal wordt steeds kleiner.' },
    { id: 'u09', type: 'twee', v: 'De lorentzkracht op een bewegend deeltje staat steeds loodrecht op de snelheid.<br><b>Wat gebeurt er met de grootte van de snelheid?</b>', o1: ['Die blijft gelijk', 'Die wordt groter', 'Die wordt kleiner'], a1: 0,
      o2: ['Een kracht loodrecht op de beweging verandert alleen de richting', 'Elke resulterende kracht op een deeltje maakt de snelheid groter', 'De lorentzkracht werkt de beweging tegen en remt het deeltje af', 'Het deeltje komt tot stilstand'], a2: 0,
      fb1: [null, 'Een kracht loodrecht op de beweging verricht geen arbeid.', 'Afremmen gebeurt door botsingen, niet door <i>B</i>.'], fb2: [null, 'Alleen een kracht langs de beweging verandert de snelheid.', 'Nee.', 'Nee.'], uitleg: 'Het gevolg van de lorentzkracht is dat de richting van het deeltje verandert (zoals bij een cirkelbaan).' },
    { id: 'u10', v: 'In een stappenmotor zit de permanente magneet aan de as en krijgen de spoelen om de beurt spanning. Hoe laat je de motor sneller draaien?', o: ['De spoelen sneller na elkaar spanning geven (hogere frequentie)', 'Alle spoelen tegelijk spanning geven, zodat er meer kracht is', 'De magneet op de as omdraaien, zodat de polen andersom zitten', 'De spoelen verwijderen'], a: 0, uitleg: 'Opgave 28g.' },
    { id: 'u11', v: 'In een Hall-sensor loopt een stroom door een strip in een magnetisch veld. Waardoor ontstaat er een spanning over de breedte van de strip?', o: ['De lorentzkracht duwt de elektronen naar één kant van de strip', 'De strip wordt aan één kant warmer, waardoor de weerstand daar stijgt', 'Het magnetische veld levert lading aan één kant van de strip', 'De elektronen worden afgeremd'], a: 0, uitleg: 'Opgave 32: aan de ene kant ontstaat negatieve, aan de andere kant positieve lading.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Luidspreker (opgave 27), model van een elektromotor, cirkelbaan van een deeltje, Hall-spanning, krachtmeting met een veer.',
    templates: [
    { id: 'g-luidspreker', titel: 'Lorentzkracht op de spoel van een luidspreker (opgave 27)', steun: ['b-wind'], gen(H) {
        const N = H.kies([40, 50, 60, 80, 100, 120]), d = H.n(2.0, 5.0, 2), I = H.n(0.20, 1.5, 2), B = H.n(0.15, 0.80, 2), l = N * Math.PI * d.v * 1e-2, F = B.v * I.v * l;
        return { tekst: `De spoel van een luidspreker heeft ${N} windingen met een diameter van ${d.t} cm. De spoel zit in een radiaal magnetisch veld van ${B.t} T, dat overal loodrecht op de draad staat. Er loopt ${I.t} A door de spoel.<br>Bereken de lorentzkracht op de spoel.`, antw: F, dim: 'F', sig: 2, eenheid: 'N',
          valk: [[B.v * I.v * Math.PI * d.v * 1e-2, 'Dat is voor één winding.'], [B.v * I.v * N * 2 * Math.PI * d.v * 1e-2, 'De omtrek is π<i>d</i>, niet 2π<i>d</i>.']],
          uitleg: H.uitw([`<i>N</i> = ${N}, <i>d</i> = ${H.f(d.v * 1e-2, 2)} m`, `<i>B</i> = ${B.t} T, <i>I</i> = ${I.t} A`], '<i>F</i><sub>L</sub>', [`<i>l</i> = <i>N</i>·π<i>d</i> = ${N} × π × ${H.f(d.v * 1e-2, 2)} = ${H.f(l, 3)} m`, `<i>F</i><sub>L</sub> = <i>BIl</i> = ${B.t} × ${I.t} × ${H.f(l, 3)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-motor', titel: 'Model van een elektromotor', steun: ['b-wind', 'b-BIl'], gen(H) {
        const N = H.kies([1, 1, 20, 50, 100]), a = H.n(2.0, 8.0, 2), I = H.n(0.50, 4.0, 2), B = H.n(0.050, 0.30, 2), F = N * B.v * I.v * a.v * 1e-2;
        return { tekst: `In een model van een elektromotor zit een vierkante ${N > 1 ? `spoel van ${N} windingen` : 'winding'} met zijden van ${a.t} cm in een homogeen magnetisch veld van ${B.t} T. De zijde AB staat loodrecht op het veld. Er loopt ${I.t} A door de ${N > 1 ? 'spoel' : 'winding'}.<br>Bereken de lorentzkracht op zijde AB.`, antw: F, dim: 'F', sig: 2, eenheid: 'mN',
          valk: [[4 * F, 'Alleen zijde AB: niet de hele omtrek.'], [F / N, 'Vermenigvuldig met het aantal windingen.']].filter(x => x[0] !== F),
          uitleg: H.uitw([`<i>N</i> = ${N}, <i>l</i> = ${H.f(a.v * 1e-2, 2)} m`, `<i>B</i> = ${B.t} T, <i>I</i> = ${I.t} A`], '<i>F</i><sub>L</sub> op AB', [`<i>F</i><sub>L</sub> = <i>N</i>·<i>BIl</i> = ${N} × ${B.t} × ${I.t} × ${H.f(a.v * 1e-2, 2)} = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-cirkel', titel: 'Straal van de cirkelbaan van een deeltje', steun: ['b-Bqv'], gen(H) {
        const d = DEELTJE[H.kies(['proton', 'elektron'])], B = d.q > 0 ? H.n(0.10, 1.5, 2) : H.n(0.50, 9.0, 2), v = H.n(1.0, 9.0, 2), e = d.q > 0 ? 6 : 6, vv = v.v * 10 ** e, Bv = d.q > 0 ? B.v : B.v * 1e-3, r = d.m * vv / (Bv * EL);
        return { tekst: `Een ${d.naam} beweegt met ${v.t}·10⁶ m s⁻¹ loodrecht op een homogeen magnetisch veld van ${B.t} ${d.q > 0 ? 'T' : 'mT'} en beschrijft een cirkelbaan. De lorentzkracht levert de middelpuntzoekende kracht: <i>F</i><sub>L</sub> = <i>mv</i>²/<i>r</i>.<br>Bereken de straal van de baan. Zoek massa en lading op in BiNaS tabel 7A en 7B.`, antw: r, dim: 'L', sig: 2, eenheid: d.q > 0 ? 'cm' : 'mm',
          valk: [[d.m * vv * vv / (Bv * EL), 'Na wegdelen van één factor <i>v</i>: <i>r</i> = <i>mv</i>/(<i>Bq</i>).'], [d.m * vv / (B.v * EL), 'Reken mT om naar T.']].filter(x => Math.abs(x[0] / r - 1) > 0.05),
          uitleg: H.uitw([`<i>v</i> = ${v.t}·10⁶ m s⁻¹, <i>B</i> = ${H.f(Bv, 2)} T`, `<i>m</i> = ${d.q > 0 ? '1,6726·10⁻²⁷' : '9,109·10⁻³¹'} kg (BiNaS 7B), <i>q</i> = 1,602·10⁻¹⁹ C`], '<i>r</i>', ['<i>Bqv</i> = <i>mv</i>²/<i>r</i> → <i>r</i> = <i>mv</i>/(<i>Bq</i>)', `<i>r</i> = ${d.q > 0 ? '1,6726·10⁻²⁷' : '9,109·10⁻³¹'} × ${v.t}·10⁶ / (${H.f(Bv, 2)} × 1,602·10⁻¹⁹) = ${H.f(r, 3)} m`]) }; } },
    { id: 'g-cirkel-v', titel: 'Snelheid uit de straal van de baan', steun: ['b-Bqv-B'], gen(H) {
        const B = H.n(0.10, 0.60, 2), r = H.n(5.0, 30, 2), v = B.v * EL * r.v * 1e-2 / MP;
        return { tekst: `Een proton beschrijft in een homogeen magnetisch veld van ${B.t} T een cirkelbaan met een straal van ${r.t} cm. De lorentzkracht levert de middelpuntzoekende kracht: <i>F</i><sub>L</sub> = <i>mv</i>²/<i>r</i>.<br>Bereken de snelheid van het proton. Zoek massa en lading op in BiNaS tabel 7A en 7B.`, antw: v, dim: 'v', sig: 2, eenheid: 'm s⁻¹',
          valk: [[B.v * EL * r.v / MP, 'Reken cm om naar m.']],
          uitleg: H.uitw([`<i>B</i> = ${B.t} T, <i>r</i> = ${H.f(r.v * 1e-2, 2)} m`, '<i>m</i><sub>p</sub> = 1,6726·10⁻²⁷ kg, <i>q</i> = 1,602·10⁻¹⁹ C'], '<i>v</i>', ['<i>Bqv</i> = <i>mv</i>²/<i>r</i> → <i>v</i> = <i>Bqr</i>/<i>m</i>', `<i>v</i> = ${B.t} × 1,602·10⁻¹⁹ × ${H.f(r.v * 1e-2, 2)} / 1,6726·10⁻²⁷ = ${H.f(v, 3)} m s⁻¹`]) }; } },
    { id: 'g-hall', titel: 'Hall-spanning (opgave 32)', steun: ['b-Bqv'], gen(H) {
        const B = H.n(0.10, 0.80, 2), v = H.n(0.50, 9.0, 2), b = H.n(2.0, 8.0, 2), U = B.v * v.v * 1e-3 * b.v * 1e-3;
        return { tekst: `In een Hall-sensor bewegen geleidingselektronen met een snelheid van ${v.t} mm s⁻¹ door een strip met een breedte van ${b.t} mm. De strip zit loodrecht in een magnetisch veld van ${B.t} T. Als de elektrische kracht en de lorentzkracht op de elektronen even groot zijn, geldt voor de Hall-spanning: <i>U</i><sub>Hall</sub> = <i>Bbv</i>.<br>Bereken de Hall-spanning.`, antw: U, dim: 'U', sig: 2, eenheid: 'µV',
          valk: [[B.v * v.v * b.v, 'Reken mm en mm s⁻¹ om naar m en m s⁻¹.']],
          uitleg: H.uitw([`<i>B</i> = ${B.t} T`, `<i>v</i> = ${H.f(v.v * 1e-3, 2)} m s⁻¹, <i>b</i> = ${H.f(b.v * 1e-3, 2)} m`], '<i>U</i><sub>Hall</sub>', [`<i>U</i><sub>Hall</sub> = <i>Bbv</i> = ${B.t} × ${H.f(b.v * 1e-3, 2)} × ${H.f(v.v * 1e-3, 2)} = ${H.f(U, 3)} V`]) }; } },
    { id: 'g-veer', titel: 'Extra uitrekking van een veer door de lorentzkracht', steun: ['b-BIl'], gen(H) {
        const m = H.n(40, 120, 2), u = H.n(4.0, 9.0, 2), B = H.n(2.0, 9.0, 2), I = H.n(1.0, 5.0, 2), l = H.n(4.0, 10, 2);
        const C = m.v * 1e-3 * G / (u.v * 1e-2), F = B.v * 1e-3 * I.v * l.v * 1e-2, du = F / C;
        return { tekst: `Een blokje met een geleider (totale massa ${m.t} g) hangt aan een veer en rekt die ${u.t} cm uit. Een stuk van ${l.t} cm van de geleider ligt horizontaal, loodrecht op een homogeen magnetisch veld van ${B.t} mT. Er gaat ${I.t} A door de geleider; de lorentzkracht wijst omlaag. Voor de veer geldt <i>F</i> = <i>C</i>·<i>u</i>.<br>Bereken hoeveel de veer extra uitrekt.`, antw: du, dim: 'L', sig: 2, eenheid: 'mm',
          valk: [[B.v * I.v * l.v * 1e-2 / C, 'Reken mT om naar T.']],
          uitleg: H.uitw([`<i>m</i> = ${H.f(m.v * 1e-3, 2)} kg, <i>u</i> = ${H.f(u.v * 1e-2, 2)} m`, `<i>B</i> = ${H.f(B.v * 1e-3, 2)} T, <i>I</i> = ${I.t} A, <i>l</i> = ${H.f(l.v * 1e-2, 2)} m`], 'Δ<i>u</i>', [`<i>C</i> = <i>mg</i>/<i>u</i> = ${H.f(m.v * 1e-3 * G, 3)} / ${H.f(u.v * 1e-2, 2)} = ${H.f(C, 3)} N m⁻¹`, `<i>F</i><sub>L</sub> = <i>BIl</i> = ${H.f(F, 3)} N`, `Δ<i>u</i> = <i>F</i><sub>L</sub>/<i>C</i> = ${H.f(du, 3)} m`]) }; } },
    { id: 'g-zweven', titel: 'Een draad laten zweven', steun: ['b-BIl-B'], gen(H) {
        const m = H.n(2.0, 20, 2), l = H.n(5.0, 20, 2), B = H.n(0.10, 0.60, 2), I = m.v * 1e-3 * G / (B.v * l.v * 1e-2);
        if (I > 50) return this.gen(H);
        return { tekst: `Een horizontaal koperen staafje van ${m.t} g en ${l.t} cm lang ligt helemaal in een horizontaal magnetisch veld van ${B.t} T, loodrecht op het veld.<br>Bereken hoe groot de stroom door het staafje moet zijn om het te laten zweven.`, antw: I, dim: 'Ia', sig: 2, eenheid: 'A',
          valk: [[m.v * G / (B.v * l.v * 1e-2), 'Reken g om naar kg.']],
          uitleg: H.uitw([`<i>m</i> = ${H.f(m.v * 1e-3, 2)} kg, <i>l</i> = ${H.f(l.v * 1e-2, 2)} m`, `<i>B</i> = ${B.t} T`], '<i>I</i>', ['Zweven: <i>F</i><sub>L</sub> = <i>F</i><sub>z</sub> → <i>BIl</i> = <i>mg</i>', `<i>I</i> = <i>mg</i>/(<i>Bl</i>) = ${H.f(m.v * 1e-3 * G, 3)} / (${B.t} × ${H.f(l.v * 1e-2, 2)}) = ${H.f(I, 3)} A`]) }; } }
  ]}
  ]
};
})();
