/* Individueel oefenen – HAVO 5 · H10 Straling en het menselijk lichaam · §10.5 Effecten van bestraling en besmetting
   Bron: Polaris natuurkunde havo 5, blz. 150–155, opgaven 47–58.
   Dosis D = E/m (Gy), equivalente dosis H = w_R·D (Sv), effectieve totale lichaamsdosis (w_T·H), dosislimiet, bescherming.
   In het rekenwerk (keuze Sjoerd 9 dec 2026) ook de kwadratenwet en N = A·t. Weegfactoren en halveringsdiktes zoeken leerlingen op
   in BiNaS 27D-3 en 28F (7e editie: w_T long/maag/beenmerg 0,12; schildklier, lever, blaas … 0,05; huid 0,01). De dosislimiet staat in de theorie. */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
const K = window.H4H5, D = window.H5H10, EV = D.EV;
const ORG = Object.keys(D.WT);
const STR = ['α-straling', 'β-straling', 'γ-straling', 'röntgenstraling'];
const gyEh = x => x >= 0.1 ? 'Gy' : x >= 1e-4 ? 'mGy' : 'µGy';
const svEh = x => x >= 0.1 ? 'Sv' : x >= 1e-4 ? 'mSv' : 'µSv';
const fw = x => K.g(x);

window.OEFENSETS['h5h10-5'] = {
  titel: '§10.5 Effecten van bestraling en besmetting',
  boek: 'Polaris havo 5, §10.5 (blz. 150–151)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Schade door ioniserende straling, achtergrondstraling, bestraling en besmetting, dosis, equivalente dosis, effectieve totale lichaamsdosis, dosislimiet en bescherming.',
    items: [
    { id: 't01', v: 'Wat kan er gebeuren bij veel ionisaties in het lichaam?', o: ['Cellen gaan dood en weefsel raakt beschadigd', 'Het weefsel wordt zelf radioactief en gaat stralen', 'Er ontstaat ultrageluid', 'De cellen gaan zich juist langzamer delen'], a: 0, uitleg: 'Ook DNA in een celkern kan beschadigd raken.' },
    { id: 't02', v: 'Waarom verhoogt DNA-schade de kans op tumoren?', o: ['Bij meer schade kan het DNA zich in beschadigde vorm vermenigvuldigen', 'Beschadigd DNA wordt zelf radioactief en bestraalt de cellen ernaast', 'DNA-schade maakt cellen ongevoelig voor straling', 'Elke beschadiging van het DNA groeit vanzelf uit tot een nieuwe tumor'], a: 0, uitleg: 'Lichte schade herstelt het DNA zelf.' },
    { id: 't03', v: 'Wat is achtergrondstraling?', o: ['Ioniserende straling van radioactieve stoffen uit de aarde en uit de ruimte', 'Ioniserende straling die uit röntgenapparaten in ziekenhuizen weglekt', 'Niet-ioniserende straling van wifi, telefoons en zendmasten in de omgeving', 'Straling die alleen in kerncentrales voorkomt'], a: 0, uitleg: 'Altijd aanwezig, maar niet schadelijk: de ontvangen hoeveelheid is zeer laag.' },
    { id: 't04', v: 'Hoe heet de straling uit de ruimte?', o: ['Kosmische straling', 'Achtergrondstraling', 'Zonnestraling', 'Gammastraling'], a: 0, uitleg: 'Kosmische straling is een deel van de achtergrondstraling.' },
    { id: 't05', v: 'Wat is bestraling?', o: ['Je ontvangt straling van een bron buiten je lichaam; als de bron weg is, stopt het', 'Er zit een radioactieve stof in of op je lichaam; die blijft straling uitzenden', 'Je wordt door straling van buiten zelf radioactief en zendt daarna straling uit', 'Je krijgt een tracer toegediend'], a: 0, fb: [null, 'Dat is besmetting.', 'Bij bestraling word je niet radioactief.', 'Dan ben je besmet.'], uitleg: 'Zodra de bron uit de buurt is of de röntgenbuis uit staat, stopt de bestraling.' },
    { id: 't06', v: 'Wat is besmetting?', o: ['Er komt een radioactieve stof op of in je lichaam terecht', 'Er komt röntgenstraling op je lichaam van een bron vlakbij', 'Er komt kosmische straling uit de ruimte op je lichaam', 'Je draagt een dosimeter'], a: 0, uitleg: 'Je wordt bestraald zolang de bron actief is: ook na een behandeling met een tracer.' },
    { id: 't07', v: 'Wat is de dosis <i>D</i>?', o: ['De geabsorbeerde stralingsenergie per kg weefsel', 'De energie van één foton', 'Het aantal kernen dat per seconde in weefsel vervalt', 'De totale geabsorbeerde stralingsenergie in joule'], a: 0, uitleg: '<i>D</i> = <i>E</i>/<i>m</i>.' },
    { id: 't08', v: 'In welke eenheid druk je de dosis uit?', o: ['gray (Gy)', 'sievert (Sv)', 'becquerel (Bq)', 'joule (J)'], a: 0, fb: [null, 'Dat is de equivalente dosis.', 'Dat is activiteit.', 'Dat is energie.'], uitleg: '1 Gy = 1 J kg⁻¹.' },
    { id: 't09', v: 'Welke formule hoort bij de dosis?', o: ['<i>D</i> = <i>E</i>/<i>m</i>', '<i>D</i> = <i>E</i>·<i>m</i>', '<i>D</i> = <i>m</i>/<i>E</i>', '<i>D</i> = <i>w</i><sub>R</sub>·<i>H</i>'], a: 0, uitleg: '<i>E</i> in J, <i>m</i> = massa van het absorberende weefsel in kg.' },
    { id: 't10', v: 'Waarom is er naast de dosis ook een <i>equivalente</i> dosis?', o: ['De schade hangt ook af van de soort straling', 'De schade hangt ook af van de massa van het weefsel', 'De dosis is te moeilijk te meten', 'De dosis geldt alleen voor α- en β-straling'], a: 0, uitleg: 'α-straling geeft bij dezelfde dosis meer schade dan γ-straling.' },
    { id: 't11', v: 'Welke formule hoort bij de equivalente dosis?', o: ['<i>H</i> = <i>w</i><sub>R</sub>·<i>D</i>', '<i>H</i> = <i>D</i>/<i>w</i><sub>R</sub>', '<i>H</i> = <i>w</i><sub>R</sub>·<i>E</i>', '<i>H</i> = <i>E</i>/<i>m</i>'], a: 0, uitleg: '<i>H</i> in sievert (Sv), <i>w</i><sub>R</sub> = stralingsweegfactor (BiNaS tabel 27D-3).' },
    { id: 't12', v: 'In welke eenheid druk je de equivalente dosis uit?', o: ['sievert (Sv)', 'gray (Gy)', 'becquerel (Bq)', 'watt (W)'], a: 0, uitleg: '<i>H</i> = <i>w</i><sub>R</sub>·<i>D</i> in Sv.' },
    { id: 't13', v: 'Waar vind je de stralingsweegfactor <i>w</i><sub>R</sub>?', o: ['In het tabellenboek (BiNaS tabel 27D-3)', 'Op de dosimeter van de laborant', 'In de isotopentabel (BiNaS tabel 25)', 'Die is altijd 1'], a: 0, uitleg: 'Bijvoorbeeld α: 20; β, γ en röntgen: 1.' },
    { id: 't14', v: 'Wat is de effectieve lichaamsdosis van een orgaan?', o: ['De equivalente dosis vermenigvuldigd met de weegfactor <i>w</i><sub>T</sub> van dat orgaan', 'De geabsorbeerde energie gedeeld door de massa van dat orgaan in kg', 'De equivalente dosis gedeeld door de stralingsweegfactor <i>w</i><sub>R</sub>', 'De dosis per jaar'], a: 0, uitleg: 'Het effect hangt ook af van het type weefsel dat wordt bestraald.' },
    { id: 't15', v: 'Wat is de effectieve totale lichaamsdosis?', o: ['De som van de effectieve lichaamsdoses van alle bestraalde organen', 'De effectieve lichaamsdosis van het orgaan dat het meest is bestraald', 'De som van de equivalente doses gedeeld door het aantal organen', 'De achtergrondstraling per jaar'], a: 0, uitleg: 'Bij bestraling van het hele lichaam is ze gelijk aan de equivalente dosis: alle weegfactoren samen zijn 1.' },
    { id: 't16', v: 'Wat is de dosislimiet voor een gewoon lid van de bevolking in Nederland?', o: ['1 mSv per jaar', '20 mSv per jaar', '1 Sv per jaar', '50 mSv per jaar'], a: 0, fb: [null, 'Dat geldt voor wie beroepsmatig met straling werkt.', 'Veel te hoog.', 'Nee.'], uitleg: 'Een wettelijke grens aan de effectieve totale lichaamsdosis per jaar.' },
    { id: 't17', v: 'Wat is de dosislimiet voor volwassenen die beroepsmatig met ioniserende straling werken?', o: ['20 mSv per jaar', '1 mSv per jaar', '200 mSv per jaar', 'Er is geen limiet'], a: 0, uitleg: 'Voor patiënten die onderzocht of behandeld worden, gelden de limieten niet.' },
    { id: 't18', v: 'Welke drie manieren zijn er om je te beschermen tegen straling?', o: ['Blootstellingstijd beperken, afstand houden en afschermen', 'Afstand houden, zonnecrème gebruiken en een dosimeter dragen', 'Een dosimeter dragen, afschermen en regelmatig eten en drinken', 'Alleen afschermen werkt'], a: 0, uitleg: 'Tijd, afstand en afscherming.' },
    { id: 't19', v: 'Je gaat twee keer zo ver van een γ-bron staan. Wat gebeurt er met de intensiteit?', o: ['Die wordt vier keer zo klein', 'Die wordt twee keer zo klein', 'Die blijft gelijk', 'Die wordt acht keer zo klein'], a: 0, uitleg: 'De kwadratenwet (figuur 10.13).' },
    { id: 't20', v: 'Waarvan hangt af hoe goed een laag γ- of röntgenstraling tegenhoudt?', o: ['Van de dikte en de halveringsdikte van de afschermende stof', 'Alleen van de kleur van de stof', 'Van de dracht van de γ-straling en de dikte van de stof', 'Van de activiteit van de bron en de soort straling'], a: 0, uitleg: 'Halveringsdiktes staan in BiNaS tabel 28F; α en β dringen niet verder dan hun dracht.' },
    { id: 't21', v: 'Wat houdt een dosimeter bij?', o: ['De equivalente dosis die het lichaam van de drager heeft ontvangen', 'De activiteit van de bronnen in de ruimte waar de drager werkt', 'De halveringstijd van de stoffen waarmee de drager heeft gewerkt', 'De temperatuur van het lichaam'], a: 0, uitleg: 'Figuur 10.12: gedragen door radiologisch medewerkers.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'D = E/m, H = w<sub>R</sub>·D, effectieve dosis met w<sub>T</sub>, de kwadratenwet en de dosislimiet. Zoek weegfactoren op in BiNaS tabel 27D-3.',
    templates: [
    { id: 'b-D', titel: 'Dosis uit energie en massa', gen(H) {
        const k = H.kies([['mJ', 1e-3, 0.5, 9.0], ['µJ', 1e-6, 20, 900], ['J', 1, 0.010, 0.090]]), E = H.n(k[2], k[3], 2), mk = H.kies([[H.n(50, 95, 2), 'kg', 1, 'Een persoon met een massa van'], [H.n(150, 900, 2), 'g', 1e-3, 'Een orgaan met een massa van']]), m = mk[0].v * mk[2], Dv = E.v * k[1] / m;
        return { tekst: `${mk[3]} ${mk[0].t} ${mk[1]} absorbeert ${E.t} ${k[0]} stralingsenergie.<br>Bereken de dosis.`, antw: Dv, dim: 'Dg', sig: 2, eenheid: gyEh(Dv),
          valk: [[E.v * k[1] * m, 'Dosis = energie gedeeld door massa.'], [E.v * k[1] / mk[0].v, 'Reken de massa om naar kg.']],
          uitleg: H.uitw([`<i>E</i> = ${E.t} ${k[0]} = ${H.f(E.v * k[1], 2)} J`, `<i>m</i> = ${mk[0].t} ${mk[1]} = ${H.f(m, 2)} kg`], '<i>D</i>', [`<i>D</i> = <i>E</i>/<i>m</i> = ${H.f(E.v * k[1], 2)} / ${H.f(m, 2)} = ${H.f(Dv, 3)} Gy`]) }; } },
    { id: 'b-H', titel: 'Equivalente dosis', gen(H) {
        const s = H.kies(STR), wr = D.WR[s], Dv = H.n(0.10, 9.0, 2), f = H.kies([[1e-3, 'mGy'], [1e-6, 'µGy']]), Hv = wr * Dv.v * f[0];
        return { tekst: `Weefsel krijgt een dosis van ${Dv.t} ${f[1]} door ${s}.<br>Bereken de equivalente dosis. Zoek de stralingsweegfactor op in BiNaS tabel 27D-3.`, antw: Hv, dim: 'Dsv', sig: 2, eenheid: svEh(Hv),
          valk: s === 'α-straling' ? [[Dv.v * f[0], 'Voor α-straling is de weegfactor niet 1.'], [Dv.v * f[0] / 20, 'Vermenigvuldig met <i>w</i><sub>R</sub>, niet delen.']] : [],
          uitleg: H.uitw([`<i>D</i> = ${Dv.t} ${f[1]}`, `<i>w</i><sub>R</sub> = ${wr} (${s}, BiNaS 27D-3)`], '<i>H</i>', [`<i>H</i> = <i>w</i><sub>R</sub>·<i>D</i> = ${wr} × ${Dv.t} ${f[1]} = ${H.f(Hv / f[0], 3)} ${f[1] === 'mGy' ? 'mSv' : 'µSv'}`]) }; } },
    { id: 'b-E', titel: 'Geabsorbeerde energie uit de dosis', gen(H) {
        const Dv = H.n(0.20, 9.0, 2), m = H.n(0.20, 3.0, 2), E = Dv.v * 1e-3 * m.v;
        return { tekst: `Een orgaan van ${m.t} kg krijgt een dosis van ${Dv.t} mGy.<br>Bereken hoeveel stralingsenergie het orgaan heeft geabsorbeerd.`, antw: E, dim: 'E', sig: 2, eenheid: 'mJ',
          valk: [[Dv.v * 1e-3 / m.v, 'Uit <i>D</i> = <i>E</i>/<i>m</i> volgt <i>E</i> = <i>D</i>·<i>m</i>.']],
          uitleg: H.uitw([`<i>D</i> = ${Dv.t} mGy = ${H.f(Dv.v * 1e-3, 2)} Gy`, `<i>m</i> = ${m.t} kg`], '<i>E</i>', [`<i>E</i> = <i>D</i>·<i>m</i> = ${H.f(Dv.v * 1e-3, 2)} × ${m.t} = ${H.f(E, 3)} J`]) }; } },
    { id: 'b-eff', titel: 'Effectieve lichaamsdosis van één orgaan', gen(H) {
        const o = H.kies(ORG), wt = D.WT[o], Hv = H.n(0.5, 50, 2), E = wt * Hv.v * 1e-3;
        return { tekst: `Bij een onderzoek wordt alleen één orgaan bestraald: ${o}. Dat orgaan krijgt een equivalente dosis van ${Hv.t} mSv.<br>Bereken de effectieve totale lichaamsdosis. Zoek de weegfactor op in BiNaS tabel 27D-3.`, antw: E, dim: 'Dsv', sig: 2, eenheid: svEh(E),
          valk: [[Hv.v * 1e-3, 'Vermenigvuldig nog met de weegfactor <i>w</i><sub>T</sub> van het orgaan.']],
          uitleg: H.uitw([`<i>H</i> = ${Hv.t} mSv`, `<i>w</i><sub>T</sub> = ${String(wt).replace('.', ',')} (${o}, BiNaS 27D-3)`], 'effectieve totale lichaamsdosis', [`<i>w</i><sub>T</sub>·<i>H</i> = ${String(wt).replace('.', ',')} × ${Hv.t} = ${H.f(E * 1e3, 3)} mSv`]) }; } },
    { id: 'b-kwadraat', titel: 'Kwadratenwet', gen(H) {
        const r1 = H.kies([1.0, 1.5, 2.0, 3.0]), f = H.kies([2, 3, 4, 5]), I1 = H.n(20, 90, 2), I2 = I1.v / f ** 2;
        return { tekst: `Op ${H.f(r1, 2)} m van een γ-bron is de intensiteit van de straling ${I1.t} µW m⁻². Je gaat op ${H.f(r1 * f, 2)} m afstand staan.<br>Bereken de intensiteit op die afstand.`, antw: I2 * 1e-6, dim: 'I', sig: 2, eenheid: 'µW m⁻²',
          valk: [[I1.v / f * 1e-6, 'De intensiteit neemt af met het kwadraat van de afstand.']],
          uitleg: H.uitw([`<i>r</i>₁ = ${H.f(r1, 2)} m, <i>I</i>₁ = ${I1.t} µW m⁻²`, `<i>r</i>₂ = ${H.f(r1 * f, 2)} m`], '<i>I</i>₂', [`de afstand wordt ${f} keer zo groot`, `de intensiteit wordt ${f}² = ${f * f} keer zo klein: ${I1.t} / ${f * f} = ${H.f(I2, 3)} µW m⁻²`]) }; } },
    { id: 'b-limiet', titel: 'Hoeveel opnames binnen de dosislimiet? (toets)', gen(H) {
        const k = H.kies([['een röntgenfoto van het gebit', 0.010, 0.020], ['een röntgenfoto van de borstkas', 0.020, 0.10], ['een röntgenfoto van een arm', 0.0010, 0.0050]]), d = H.n(k[1], k[2], 2), n = Math.floor(1 / d.v);
        return { tekst: `Bij ${k[0]} ontvang je een effectieve dosis van ${d.t} mSv. Stel dat de dosislimiet voor leden van de bevolking ook voor deze opnames zou gelden.<br>Bereken hoeveel van deze opnames je per jaar dan maximaal zou mogen krijgen.`, antw: n, dim: '-', sig: String(n).length, marge: 0.0001,
          uitleg: H.uitw([`per opname ${d.t} mSv`, 'dosislimiet: 1 mSv per jaar'], 'aantal opnames', [`1 / ${d.t} = ${H.f(1 / d.v, 4)}`, `naar beneden afronden: maximaal ${n} opnames`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Bestraling of besmetting, α buiten en in het lichaam, weegfactoren, bescherming en de dosislimiet.',
    items: [
    { id: 'u01', type: 'twee', v: 'Een laborant maakt een röntgenfoto en loopt daarna de kamer uit.<br><b>Is de laborant besmet?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Er is alleen bestraling: als de röntgenbuis uit staat, stopt de straling', 'Röntgenstraling maakt het lichaam van de laborant een klein beetje radioactief', 'Hij is besmet tot de straling uitgewerkt is', 'Röntgenstraling blijft nog een tijd in de kamer en op de kleding hangen'], a2: 0,
      fb1: [null, 'Komt er een radioactieve stof op of in zijn lichaam?'], fb2: [null, 'Nee.', 'Er is geen radioactieve stof.', 'Nee: fotonen worden geabsorbeerd of gaan door.'], uitleg: 'Bestraling stopt zodra de bron uit is of weg is.' },
    { id: 'u02', type: 'twee', v: 'Een α-bron buiten het lichaam is weinig gevaarlijk, maar een α-straler die je inademt wel.<br><b>Hoe komt dat?</b>', o1: ['Ingeademd geeft hij zijn energie direct af aan het weefsel', 'Door de warmte in het lichaam zendt hij meer straling uit'], a1: 0,
      o2: ['Buiten het lichaam houdt de huid α tegen; binnenin ioniseert α sterk in een klein stukje weefsel', 'In het lichaam wordt α-straling omgezet in γ-straling, die een veel groter doordringend vermogen heeft', 'De halveringstijd is door de lichaamswarmte veel korter, zodat alle energie in korte tijd vrijkomt', 'α-straling gaat dwars door de huid'], a2: 0,
      fb1: [null, 'De activiteit hangt niet af van waar de bron is.'], fb2: [null, 'Nee.', 'Nee.', 'Nee: de dracht is heel klein.'], uitleg: 'Bij besmetting met een α-straler wordt het weefsel van binnenuit getroffen.' },
    { id: 'u03', type: 'twee', v: 'Twee stukjes weefsel krijgen dezelfde dosis: het ene door α-straling, het andere door γ-straling.<br><b>Welk weefsel heeft de grootste equivalente dosis?</b>', o1: ['Het weefsel dat α-straling kreeg', 'Het weefsel dat γ-straling kreeg', 'Ze zijn gelijk'], a1: 0,
      o2: ['De stralingsweegfactor van α is 20, die van γ is 1', 'γ-straling dringt dieper door', 'Bij dezelfde dosis is de schade altijd gelijk', 'α-straling heeft een kleinere massa'], a2: 0,
      fb1: [null, 'Kijk naar <i>w</i><sub>R</sub>.', 'De equivalente dosis houdt rekening met de soort straling.'], fb2: [null, 'Dat is niet de reden.', 'Daarom bestaat de equivalente dosis juist.', 'Nee.'], uitleg: '<i>H</i> = <i>w</i><sub>R</sub>·<i>D</i>.' },
    { id: 'u04', type: 'twee', v: 'Een loodschort houdt 75% van de röntgenstraling tegen. Je kunt ook verder van de buis gaan staan.<br><b>Hoeveel keer zo ver moet je staan om zonder schort hetzelfde effect te hebben?</b>', o1: ['2 keer zo ver', '4 keer zo ver', '75% verder'], a1: 0,
      o2: ['Er komt 25% = ¼ door; ¼ van de intensiteit krijg je bij 2 keer de afstand (kwadratenwet)', 'Er komt 25% = ¼ door; ¼ van de intensiteit krijg je bij 4 keer de afstand (evenredig)', 'Röntgenstraling heeft geen dracht, dus de afstand heeft geen invloed op de intensiteit', 'De intensiteit hangt alleen van de tijd af'], a2: 0,
      fb1: [null, 'Kwadratenwet: 4 keer zo ver geeft 16 keer zo klein.', 'Nee.'], fb2: [null, 'Nee: met het kwadraat.', 'Wel.', 'Ook van de afstand.'], uitleg: 'Opgave 51d.' },
    { id: 'u05', type: 'twee', v: 'Een patiënt krijgt voor een CT-scan meer dan 1 mSv.<br><b>Is dat in strijd met de wet?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Voor patiënten die onderzocht of behandeld worden, gelden de dosislimieten niet', 'De limiet is voor iedereen 20 mSv per jaar, dus daar blijft de patiënt onder', 'Bij een CT-scan is de stralingsdosis in de praktijk nooit hoger dan 1 mSv', 'De limiet geldt alleen voor kinderen'], a2: 0,
      fb1: [null, 'Voor wie geldt de dosislimiet?'], fb2: [null, 'Dat is voor wie beroepsmatig met straling werkt.', 'Dat kan wel (BiNaS 29).', 'Nee.'], uitleg: 'Het nut van de diagnose weegt op tegen het risico.' },
    { id: 'u06', type: 'twee', v: 'Iemand zegt: "Achtergrondstraling is ioniserend, dus het is gevaarlijk dat we die altijd ontvangen."<br><b>Klopt dat?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['De ontvangen hoeveelheid is zeer laag; lichte DNA-schade herstelt zich', 'Achtergrondstraling is niet ioniserend en kan dus geen DNA beschadigen', 'Kosmische straling bereikt de aarde niet', 'Achtergrondstraling komt alleen voor in de buurt van een kerncentrale'], a2: 0,
      fb1: [null, 'Het gaat om de hoeveelheid.'], fb2: [null, 'Wel ioniserend.', 'Wel, deels.', 'Nee: overal.'], uitleg: '§10.5: altijd aanwezig, maar niet schadelijk.' },
    { id: 'u07', type: 'twee', v: 'Het hele lichaam krijgt gelijkmatig een equivalente dosis van 2 mSv.<br><b>Hoe groot is de effectieve totale lichaamsdosis?</b>', o1: ['2 mSv', 'Minder dan 2 mSv', 'Meer dan 2 mSv'], a1: 0,
      o2: ['Alle weegfactoren <i>w</i><sub>T</sub> samen zijn 1', 'Je telt de equivalente doses van alle organen op', 'De weegfactoren zijn allemaal kleiner dan 1', 'De huid heeft weegfactor 0,01'], a2: 0,
      fb1: [null, 'Tel de bijdragen van alle organen op.', 'Nee.'], fb2: [null, 'Dan kom je veel te hoog uit: je moet eerst met <i>w</i><sub>T</sub> vermenigvuldigen.', 'Dat geldt voor elk orgaan apart, maar samen is het 1.', 'Dat is één orgaan.'], uitleg: 'Bij bestraling van het hele lichaam is de effectieve totale lichaamsdosis gelijk aan de equivalente dosis.' },
    { id: 'u08', v: 'Waarom is de dosis een betere maat voor schade dan de totale geabsorbeerde energie?', o: ['Dezelfde energie in een klein orgaan geeft meer schade dan in een groot lichaam', 'De geabsorbeerde energie kun je bij een mens niet meten, de dosis in Gy wel', 'De dosis houdt rekening met de soort straling en de totale energie doet dat niet', 'De dosis is altijd groter'], a: 0, uitleg: '<i>D</i> = <i>E</i>/<i>m</i>: energie per kg weefsel.' },
    { id: 'u09', v: 'Waarom heeft gammastraling geen dracht?', o: ['γ-fotonen worden geleidelijk geabsorbeerd; er komt altijd een deel door', 'γ-fotonen worden in geen enkele stof geabsorbeerd en gaan altijd door', 'γ-straling heeft geen energie', 'γ-fotonen worden in lucht al na ongeveer één meter helemaal gestopt'], a: 0, uitleg: 'Opgave 50b: bij γ spreek je van halveringsdikte.' },
    { id: 'u10', v: 'Waarom krijgt een röntgenlaborant een dosimeter, en een patiënt niet?', o: ['Voor de laborant geldt een dosislimiet van 20 mSv per jaar die bewaakt moet worden', 'Patiënten ontvangen bij een röntgenfoto geen straling, omdat ze maar kort stilliggen', 'De dosimeter houdt een deel van de straling tegen, en de laborant is er vaker bij', 'Dosimeters werken alleen bij volwassenen'], a: 0, uitleg: 'Voor patiënten geldt de limiet niet; voor beroepsmatig blootgestelden wel.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Van energie naar effectieve dosis (voorbeeld 5), van activiteit naar dosis, wordt de dosislimiet overschreden, kwadratenwet en afscherming.',
    templates: [
    { id: 'g-vb5', titel: 'Effectieve totale lichaamsdosis (voorbeeld 5)', steun: ['b-D', 'b-H', 'b-eff'], gen(H) {
        const o = H.kies(ORG), s = H.kies(STR), wr = D.WR[s], wt = D.WT[o], m = H.n(150, 1500, 2), E = H.n(0.5, 50, 2), Dv = E.v * 1e-3 / (m.v * 1e-3), Hv = wr * Dv, Ef = wt * Hv;
        return { tekst: `Bij een behandeling wordt ${m.t} g weefsel (${o}) bestraald met ${s}. Het weefsel absorbeert ${E.t} mJ.<br>Bereken de effectieve totale lichaamsdosis. Zoek de weegfactoren op in BiNaS tabel 27D-3.`, antw: Ef, dim: 'Dsv', sig: 2, eenheid: svEh(Ef),
          valk: [[Hv, 'Dat is de equivalente dosis. Vermenigvuldig nog met <i>w</i><sub>T</sub>.'], [wt * Dv, 'Vergeet de stralingsweegfactor <i>w</i><sub>R</sub> niet.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} g = ${H.f(m.v * 1e-3, 2)} kg; <i>E</i> = ${E.t} mJ`, `<i>w</i><sub>R</sub> = ${wr} (${s}); <i>w</i><sub>T</sub> = ${fw(wt)} (${o}) (BiNaS 27D-3)`], 'effectieve totale lichaamsdosis', [`<i>D</i> = <i>E</i>/<i>m</i> = ${H.f(E.v * 1e-3, 2)} / ${H.f(m.v * 1e-3, 2)} = ${H.f(Dv, 3)} Gy`, `<i>H</i> = <i>w</i><sub>R</sub>·<i>D</i> = ${wr} × ${H.f(Dv, 3)} = ${H.f(Hv, 3)} Sv`, `effectief: ${fw(wt)} × ${H.f(Hv, 3)} = ${H.f(Ef, 3)} Sv`]) }; } },
    { id: 'g-bron', titel: 'Van activiteit naar equivalente dosis (opgave 52 en 55)', steun: ['b-D', 'b-H'], gen(H) {
        const k = H.kies([['β-straling', 0.20, 1.5], ['α-straling', 4.0, 6.0]]), wr = D.WR[k[0]], A = H.n(1.0, 9.0, 2), Ed = H.n(k[1], k[2], 2), tm = H.kies([5, 10, 15, 30]), m = H.n(0.10, 2.0, 2);
        const N = A.v * 1e3 * tm * 60, E = N * Ed.v * 1.602e-13, Dv = E / m.v, Hv = wr * Dv;
        return { tekst: `Een bron met een activiteit van ${A.t} kBq zendt ${k[0]} uit; elk deeltje heeft een energie van ${Ed.t} MeV. Weefsel van ${m.t} kg absorbeert gedurende ${tm} minuten alle uitgezonden deeltjes. De activiteit verandert in die tijd niet.<br>Bereken de equivalente dosis. Zoek de stralingsweegfactor op in BiNaS tabel 27D-3.`, antw: Hv, dim: 'Dsv', sig: 2, eenheid: svEh(Hv),
          valk: [[Hv / 60, 'Reken de tijd om naar seconden.'], [Dv, 'Dat is de dosis in Gy. Vermenigvuldig nog met <i>w</i><sub>R</sub>.']],
          uitleg: H.uitw([`<i>A</i> = ${A.t} kBq = ${H.f(A.v * 1e3, 2)} Bq; <i>t</i> = ${tm} min = ${tm * 60} s`, `<i>E</i><sub>deeltje</sub> = ${Ed.t} MeV = ${H.f(Ed.v * 1.602e-13, 3)} J; <i>m</i> = ${m.t} kg; <i>w</i><sub>R</sub> = ${wr}`], '<i>H</i>', [`<i>N</i> = <i>A</i>·<i>t</i> = ${H.f(A.v * 1e3, 2)} × ${tm * 60} = ${H.f(N, 3)} deeltjes`, `<i>E</i> = ${H.f(N, 3)} × ${H.f(Ed.v * 1.602e-13, 3)} = ${H.f(E, 3)} J`, `<i>D</i> = <i>E</i>/<i>m</i> = ${H.f(Dv, 3)} Gy`, `<i>H</i> = ${wr} × ${H.f(Dv, 3)} = ${H.f(Hv, 3)} Sv`]) }; } },
    { id: 'g-PtD', titel: 'Dosis uit stralingsvermogen en tijd (opgave 53)', steun: ['b-D'], gen(H) {
        const P = H.n(0.10, 0.90, 2), t = H.kies([10, 20, 30, 60]), m = H.n(2.0, 9.0, 2), o = H.kies(['longen', 'maag', 'rode beenmerg', 'lever']), wt = D.WT[o], Dv = P.v * 1e-3 * t / m.v, Ef = wt * Dv;
        return { tekst: `Bij een onderzoek absorbeert een deel van het lichaam (${o}, massa ${m.t} kg) gedurende ${t} s röntgenstraling met een vermogen van ${P.t} mW.<br>Bereken de effectieve totale lichaamsdosis. Zoek de weegfactoren op in BiNaS tabel 27D-3.`, antw: Ef, dim: 'Dsv', sig: 2, eenheid: svEh(Ef),
          valk: [[Dv, 'Vermenigvuldig nog met de weegfactor <i>w</i><sub>T</sub> van het orgaan.'], [wt * P.v * t / m.v, 'Reken mW om naar W.']],
          uitleg: H.uitw([`<i>P</i> = ${P.t} mW = ${H.f(P.v * 1e-3, 2)} W, <i>t</i> = ${t} s, <i>m</i> = ${m.t} kg`, `<i>w</i><sub>R</sub> = 1 (röntgen); <i>w</i><sub>T</sub> = ${fw(wt)} (${o}) (BiNaS 27D-3)`], 'effectieve totale lichaamsdosis', [`<i>E</i> = <i>P</i>·<i>t</i> = ${H.f(P.v * 1e-3, 2)} × ${t} = ${H.f(P.v * 1e-3 * t, 3)} J`, `<i>D</i> = <i>E</i>/<i>m</i> = ${H.f(Dv, 3)} Gy; <i>H</i> = 1 × <i>D</i> = ${H.f(Dv, 3)} Sv`, `effectief: ${fw(wt)} × ${H.f(Dv, 3)} = ${H.f(Ef, 3)} Sv`]) }; } },
    { id: 'g-jaar', titel: 'Wordt de dosislimiet overschreden? (opgave 56 en 58)', steun: ['b-D', 'b-H'], gen(H) {
        const n = H.n(1.0, 9.0, 2), Ek = H.kies([10, 20, 50, 100]), uur = H.kies([1.0, 2.0, 4.0, 8.0]), dagen = H.kies([200, 220, 250]), m = H.n(50, 90, 2);
        const N = n.v * 1e4 * uur * 3600 * dagen, E = N * Ek * 1.602e-16, Hv = E / m.v;
        return { tekst: `Een medewerker (${m.t} kg) staat bij een apparaat dat röntgenstraling lekt. Zijn hele lichaam absorbeert ${n.t}·10⁴ fotonen per seconde van ${Ek} keV. Hij werkt er ${H.f(uur, 2)} uur per dag, ${dagen} dagen per jaar.<br>Bereken de equivalente dosis per jaar (en vergelijk met de dosislimiet van 20 mSv voor wie beroepsmatig met straling werkt).`, antw: Hv, dim: 'Dsv', sig: 2, eenheid: svEh(Hv),
          valk: [[Hv / 1e3, 'Reken keV om naar J: 1 keV = 1,602·10⁻¹⁶ J.']],
          uitleg: H.uitw([`${n.t}·10⁴ fotonen per s van ${Ek} keV = ${H.f(Ek * 1.602e-16, 3)} J`, `<i>t</i> = ${H.f(uur, 2)} h × ${dagen} = ${H.f(uur * 3600 * dagen, 3)} s; <i>m</i> = ${m.t} kg; <i>w</i><sub>R</sub> = 1`], '<i>H</i> per jaar', [`<i>N</i> = ${n.t}·10⁴ × ${H.f(uur * 3600 * dagen, 3)} = ${H.f(N, 3)}`, `<i>E</i> = ${H.f(N, 3)} × ${H.f(Ek * 1.602e-16, 3)} = ${H.f(E, 3)} J`, `<i>D</i> = <i>E</i>/<i>m</i> = ${H.f(Hv, 3)} Gy → <i>H</i> = 1 × <i>D</i> = ${H.f(Hv, 3)} Sv`, Hv > 0.020 ? 'Dat is meer dan 20 mSv: de limiet wordt overschreden.' : 'Dat is minder dan 20 mSv: de limiet wordt niet overschreden.']) }; } },
    { id: 'g-massa', titel: 'Massa van een orgaan uit de dosis (opgave 57)', steun: ['b-E'], gen(H) {
        const N = H.n(1.0, 9.0, 2), Ed = H.n(5.0, 9.9, 2), Dv = H.n(1.0, 9.9, 2), E = N.v * 1e9 * Ed.v * 1e-13, m = E / (Dv.v * 1e-4);
        if (m < 0.2 || m > 5) return this.gen(H);
        return { tekst: `Een longtumor wordt bestraald met α-deeltjes. De longen absorberen ${N.t}·10⁹ α-deeltjes van elk ${Ed.t}·10⁻¹³ J. De dosis is ${Dv.t}·10⁻⁴ Gy.<br>Bereken de massa van de longen.`, antw: m, dim: 'm', sig: 2, eenheid: 'kg',
          valk: [[Dv.v * 1e-4 / E, 'Uit <i>D</i> = <i>E</i>/<i>m</i> volgt <i>m</i> = <i>E</i>/<i>D</i>.']],
          uitleg: H.uitw([`<i>N</i> = ${N.t}·10⁹, <i>E</i><sub>deeltje</sub> = ${Ed.t}·10⁻¹³ J`, `<i>D</i> = ${Dv.t}·10⁻⁴ Gy`], '<i>m</i>', [`<i>E</i> = ${N.t}·10⁹ × ${Ed.t}·10⁻¹³ = ${H.f(E, 3)} J`, `<i>m</i> = <i>E</i>/<i>D</i> = ${H.f(E, 3)} / ${Dv.t}·10⁻⁴ = ${H.f(m, 3)} kg`]) }; } },
    { id: 'g-schort', titel: 'Hoe dik moet het loodschort zijn? (opgave 51 en 56)', steun: ['b-kwadraat'], gen(H) {
        const i = H.kies([0, 1]), dh = D.DH.lood[i], n = H.int(2, 5), door = 100 / 2 ** n, tegen = 100 - door;
        return { tekst: `Een loodschort moet ${K.g(tegen)}% van de röntgenstraling (fotonenergie ${i ? '0,1' : '0,05'} MeV) tegenhouden.<br>Bereken hoe dik het lood minstens moet zijn. Zoek de halveringsdikte op in BiNaS tabel 28F.`, antw: n * dh * 0.01, dim: 'L', sig: 2, eenheid: 'mm',
          valk: [[(n - 1) * dh * 0.01, 'Tel nog eens hoe vaak je moet halveren.']],
          uitleg: H.uitw([`tegengehouden ${K.g(tegen)}% → doorgelaten ${K.g(door)}%`, `<i>d</i>½ = ${fw(dh)} cm (lood, BiNaS 28F)`], '<i>d</i>', [`${K.g(door)}% = 100% × (½)ⁿ → <i>n</i> = ${n}`, `<i>d</i> = ${n} × ${fw(dh)} = ${K.g(n * dh)} cm = ${K.g(n * dh * 10)} mm`]) }; } }
  ]}
  ]
};
})();
