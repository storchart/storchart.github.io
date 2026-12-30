/* Individueel oefenen – VWO 5 · H10 Magnetische velden · §10.1 Magneten
   Bron: Polaris natuurkunde vwo 5, hoofdstuk 10 (blz. 132–137), opgaven 1–11.
   Dit bestand definieert ook window.V5H10 (constanten, richtingen en tekeningen voor heel H10): laad het als eerste van H10.
   Keuze Sjoerd: BiNaS-waarden zoeken leerlingen zelf op (7e editie); de vraag noemt alleen de tabel
   (7A natuurconstanten, 7B massa's van deeltjes, 8 gegevens van metalen). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
/* BiNaS 7A, 7B, 8 (7e editie) */
const MU0 = 1.2566e-6, EL = 1.602e-19, ME = 9.109e-31, MP = 1.6726e-27, G = 9.81;
const METAAL = { koper: { rho: 8.96e3, r: 17e-9 }, aluminium: { rho: 2.70e3, r: 27e-9 }, ijzer: { rho: 7.87e3, r: 105e-9 }, zilver: { rho: 10.50e3, r: 16e-9 } };

/* ── richtingen: x = naar rechts, y = omhoog, z = het papier uit ── */
const RICHT = { r: [1, 0, 0], l: [-1, 0, 0], o: [0, 1, 0], n: [0, -1, 0], u: [0, 0, 1], i: [0, 0, -1] };
const NAAM = { r: 'naar rechts', l: 'naar links', o: 'omhoog', n: 'omlaag', u: 'het papier uit', i: 'het papier in' };
const TEGEN = { r: 'l', l: 'r', o: 'n', n: 'o', u: 'i', i: 'u' };
const kruis = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function richtVan(v) { for (const k in RICHT) { const R = RICHT[k]; if (R.every((x, j) => x === Math.sign(v[j]))) return k; } return null; }
/* lorentzkracht: richting van (teken·I) × B; null = geen kracht (I evenwijdig aan B) */
const lorentz = (Ik, Bk, teken = 1) => richtVan(kruis(RICHT[Ik], RICHT[Bk]).map(x => x * teken));
/* veld van een rechte stroomdraad in punt P (P ligt in richting Pk vanaf de draad) */
const draadVeld = (Ik, Pk) => richtVan(kruis(RICHT[Ik], RICHT[Pk]));
const hoofd = s => s.charAt(0).toUpperCase() + s.slice(1);
/* meerkeuze-opties voor een richting: goede eerst; afleiders: tegengesteld, dan loodrecht; 'geen' = geen kracht/veld */
function richtOpties(goed, geenTekst, metGeen) {
  const tekst = k => k ? hoofd(NAAM[k]) : geenTekst;
  if (!goed) { const ks = Object.keys(RICHT).sort(() => Math.random() - 0.5).slice(0, 3); return [geenTekst, ...ks.map(tekst)]; }
  const rest = Object.keys(RICHT).filter(k => k !== goed && k !== TEGEN[goed]).sort(() => Math.random() - 0.5);
  const af = [TEGEN[goed], ...rest].slice(0, metGeen && geenTekst ? 2 : 3).map(tekst);
  if (metGeen && geenTekst) af.push(geenTekst);
  return [tekst(goed), ...af];
}

/* ── tekeningen (witte achtergrond, zoals alle figuren in Oefenen) ── */
let nr = 0;
const pijlDef = (id, k) => `<marker id="${id}" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${k}"/></marker>`;
function symbool(x, y, d, k, lab) {
  const s = d === 'u' ? `<circle cx="${x}" cy="${y}" r="4" fill="${k}"/>` : `<line x1="${x - 9}" y1="${y - 9}" x2="${x + 9}" y2="${y + 9}" stroke="${k}" stroke-width="2.5"/><line x1="${x - 9}" y1="${y + 9}" x2="${x + 9}" y2="${y - 9}" stroke="${k}" stroke-width="2.5"/>`;
  return `<circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="${k}" stroke-width="2.5"/>${s}` + (lab ? `<text x="${x + 18}" y="${y - 14}" font-size="16" font-style="italic" fill="${k}">${lab}</text>` : '');
}
/* vectoren vanuit één punt; items: [{d:'r', lab:'B', k:'#1c7ed6'}]; in/uit het papier als ⊙/⊗ */
function svgRicht(items, o = {}) {
  const W = 300, Hh = 230, cx = 150, cy = 115; let g = '', defs = '';
  /* een veld (B) loodrecht op het papier tekenen we als raster van kleine ⊙/⊗, zoals in het boek */
  const veldRaster = it => { let r = ''; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = 45 + i * 70, y = 40 + j * 75; if (Math.abs(x - cx) < 40 && Math.abs(y - cy) < 40) continue; if (items.some(a => { const R = RICHT[a.d]; return R[2] === 0 && (R[0] ? Math.abs(y - cy) < 30 && (x - cx) * R[0] > 0 : Math.abs(x - cx) < 40 && (cy - y) * R[1] > 0); })) continue;
      r += it.d === 'u' ? `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${it.k}" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="2.5" fill="${it.k}"/>` : `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${it.k}" stroke-width="1.8"/><line x1="${x - 6}" y1="${y - 6}" x2="${x + 6}" y2="${y + 6}" stroke="${it.k}" stroke-width="1.8"/><line x1="${x - 6}" y1="${y + 6}" x2="${x + 6}" y2="${y - 6}" stroke="${it.k}" stroke-width="1.8"/>`; }
    return r + `<text x="10" y="${Hh - 8}" font-size="15" fill="${it.k}"><tspan font-style="italic">${it.lab}</tspan> ${it.d === 'u' ? 'het papier uit' : 'het papier in'}</text>`; };
  const isVeld = it => (it.d === 'u' || it.d === 'i') && (it.veld || o.deeltje);
  const loodr = items.filter(it => (it.d === 'u' || it.d === 'i') && !isVeld(it)), assen = [];
  items.forEach((it, n) => {
    if (isVeld(it)) { g = veldRaster(it) + g; return; }
    if (it.d === 'u' || it.d === 'i') { const x = cx + (loodr.length > 1 ? (loodr.indexOf(it) ? 45 : -45) : 0); g += symbool(x, cy, it.d, it.k, it.lab); return; }
    const R = RICHT[it.d], id = 'v10p' + (++nr); defs += pijlDef(id, it.k);
    const as = R[0] ? 'x' : 'y', sch = assen.filter(a => a === as).length * 16; assen.push(as);
    const px = as === 'y' ? sch : 0, py = as === 'x' ? sch : 0, start = loodr.length ? 22 : 0;
    const st0 = o.deeltje ? 12 : start, x1 = cx + R[0] * st0 + px, y1 = cy - R[1] * st0 + py, x2 = cx + R[0] * 88 + px, y2 = cy - R[1] * 88 + py;
    g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${it.k}" stroke-width="3" marker-end="url(#${id})"/>`;
    g += `<text x="${x2 + (R[0] ? R[0] * 8 : 10)}" y="${y2 + (R[1] ? -R[1] * 14 : -8) + 5}" font-size="16" font-style="italic" fill="${it.k}" text-anchor="${R[0] < 0 ? 'end' : 'start'}">${it.lab}</text>`;
  });
  if (o.deeltje) g += `<circle cx="${cx}" cy="${cy}" r="9" fill="#ffe8cc" stroke="#e8590c" stroke-width="2"/><text x="${cx}" y="${cy + 5}" font-size="14" text-anchor="middle">${o.deeltje}</text>`;
  if (o.onder) g += `<text x="${cx}" y="${Hh - 8}" font-size="13" text-anchor="middle" fill="#555">${o.onder}</text>`;
  return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}"><defs>${defs}</defs>${g}</svg>`;
}
/* rechte stroomdraad (Ik) met punt P in richting Pk */
function svgDraad(Ik, Pk) {
  const W = 300, Hh = 220, cx = 150, cy = 110, k = '#e8590c', id = 'v10p' + (++nr); let g = '';
  if (Ik === 'u' || Ik === 'i') g += symbool(cx, cy, Ik, k, 'I');
  else { const R = RICHT[Ik]; g += `<defs>${pijlDef(id, k)}</defs><line x1="${cx - R[0] * 130 - (R[1] ? 0 : 0)}" y1="${cy + R[1] * 100}" x2="${cx + R[0] * 130}" y2="${cy - R[1] * 100}" stroke="#b87333" stroke-width="6"/><line x1="${cx - R[0] * 30}" y1="${cy + R[1] * 30}" x2="${cx + R[0] * 40}" y2="${cy - R[1] * 40}" stroke="${k}" stroke-width="3" marker-end="url(#${id})"/><text x="${cx + R[0] * 44 + (R[1] ? 10 : 0)}" y="${cy - R[1] * 44 + (R[0] ? -10 : 5)}" font-size="16" font-style="italic" fill="${k}">I</text>`; }
  const P = RICHT[Pk], px = cx + P[0] * 80, py = cy - P[1] * 75;
  g += `<circle cx="${px}" cy="${py}" r="5" fill="#1c7ed6"/><text x="${px + 9}" y="${py - 8}" font-size="15" fill="#1c7ed6">P</text>`;
  return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}">${g}</svg>`;
}
/* horizontale spoel (zijaanzicht); voor = 'o'/'n' stroomrichting aan de voorkant; magneet = {kant:'l'|'r', pool:'N'|'Z', beweging:'naar'|'weg'} */
function svgSpoel(o = {}) {
  const W = 420, Hh = 200, cy = 95; let g = '', defs = '';
  const x0 = o.magneet ? (o.magneet.kant === 'l' ? 190 : 70) : 120;
  for (let i = 0; i < 7; i++) { const x = x0 + i * 22; g += `<path d="M${x},${cy - 45} A10,45 0 0 0 ${x},${cy + 45}" fill="none" stroke="#b87333" stroke-width="3"/><path d="M${x},${cy - 45} A10,45 0 0 1 ${x},${cy + 45}" fill="none" stroke="#d9a066" stroke-width="2" stroke-dasharray="4 4"/>`; }
  if (o.voor) { const id = 'v10p' + (++nr), x = x0 + 3 * 22 - 10, up = o.voor === 'o'; defs += pijlDef(id, '#e8590c');
    g += `<line x1="${x}" y1="${up ? cy + 25 : cy - 25}" x2="${x}" y2="${up ? cy - 25 : cy + 25}" stroke="#e8590c" stroke-width="3" marker-end="url(#${id})"/><text x="${x - 8}" y="${cy + 70}" font-size="13" fill="#e8590c" text-anchor="middle">stroom aan de voorkant</text>`; }
  if (o.magneet) { const m = o.magneet, links = m.kant === 'l', mx = links ? 30 : 270, ander = m.pool === 'N' ? 'Z' : 'N', id = 'v10p' + (++nr);
    const binnen = links ? [mx + 60, mx + 120] : [mx, mx + 60], buiten = links ? [mx, mx + 60] : [mx + 60, mx + 120];
    const kl = p => p === 'N' ? '#e03131' : '#1c7ed6';
    g += `<rect x="${binnen[0]}" y="${cy - 14}" width="60" height="28" fill="${kl(m.pool)}"/><text x="${binnen[0] + 30}" y="${cy + 6}" font-size="16" fill="#fff" text-anchor="middle">${m.pool}</text>`;
    g += `<rect x="${buiten[0]}" y="${cy - 14}" width="60" height="28" fill="${kl(ander)}"/><text x="${buiten[0] + 30}" y="${cy + 6}" font-size="16" fill="#fff" text-anchor="middle">${ander}</text>`;
    const naarRechts = (links && m.beweging === 'naar') || (!links && m.beweging === 'weg'); defs += pijlDef(id, '#2b8a3e');
    g += `<line x1="${mx + (naarRechts ? 20 : 100)}" y1="${cy - 28}" x2="${mx + (naarRechts ? 100 : 20)}" y2="${cy - 28}" stroke="#2b8a3e" stroke-width="3" marker-end="url(#${id})"/><text x="${mx + 60}" y="${cy - 46}" font-size="13" fill="#2b8a3e" text-anchor="middle">beweging</text>`; }
  g += `<text x="12" y="${Hh - 10}" font-size="13" fill="#555">links</text><text x="${W - 12}" y="${Hh - 10}" font-size="13" fill="#555" text-anchor="end">rechts</text>`;
  return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}"><defs>${defs}</defs>${g}</svg>`;
}
const graden = r => r * 180 / Math.PI, rad = d => d * Math.PI / 180;
window.V5H10 = { MU0, EL, ME, MP, G, METAAL, RICHT, NAAM, TEGEN, kruis, richtVan, lorentz, draadVeld, richtOpties, hoofd, svgRicht, svgDraad, svgSpoel, symbool, graden, rad };

window.OEFENSETS['v5h10-1'] = {
  titel: '§10.1 Magneten',
  boek: 'Polaris vwo 5, §10.1 (blz. 132–133)',
  sets: [

  /* ═══════════ 1 · THEORIE ═══════════ */
  { id: 'theorie', naam: 'Theorie', ic: '📖', info: 'Polen, magnetisch veld en veldlijnen, magnetische inductie, elementaire magneetjes, influentie en het aardmagnetisch veld.',
    items: [
    { id: 't01', v: 'Op welke stoffen werkt een magnetische kracht?', o: ['Alleen op een beperkt aantal metalen, zoals ijzer, nikkel en kobalt', 'Op alle metalen, zoals ijzer, koper en aluminium, maar niet op plastic', 'Op alle stoffen die elektrische stroom geleiden, ook op zout water', 'Alleen op ijzer'], a: 0, fb: [null, 'Aluminium en koper worden niet aangetrokken.', 'Koper geleidt goed, maar wordt niet aangetrokken.', 'Ook nikkel en kobalt.'], uitleg: 'Magnetische krachten werken alleen op een beperkt aantal metalen, zoals ijzer, nikkel en kobalt.' },
    { id: 't02', v: 'Hoeveel polen heeft een magneet?', o: ['Altijd twee: een noordpool en een zuidpool', 'Eén: een noordpool óf een zuidpool', 'Dat hangt af van de vorm van de magneet', 'Vier: aan elke kant twee'], a: 0, uitleg: 'Een magneet heeft altijd een noordpool en een zuidpool, in welke vorm dan ook.' },
    { id: 't03', v: 'Twee magneten worden met hun noordpolen naar elkaar toe gehouden. Wat gebeurt er?', o: ['Ze stoten elkaar af', 'Ze trekken elkaar aan', 'Er gebeurt niets', 'Ze worden allebei zwakker'], a: 0, uitleg: 'Gelijke polen stoten elkaar af; ongelijke polen trekken elkaar aan.' },
    { id: 't04', v: 'Waar zijn de magnetische krachten van een staafmagneet het sterkst?', o: ['Bij de polen', 'In het midden van de magneet', 'Overal even sterk', 'Ver van de magneet af'], a: 0, uitleg: 'Bij de polen. Daar zie je ook het meeste ijzerpoeder.' },
    { id: 't05', v: 'Wat is het magnetisch veld van een magneet?', o: ['Het gebied rond de magneet waar de magnetische kracht werkt', 'De lijnen die van de noordpool naar de zuidpool zijn getekend', 'Het ijzerpoeder rond de magneet', 'De ruimte binnen in de magneet, tussen de noord- en zuidpool'], a: 0, uitleg: 'Het magnetische veld is het gebied rond de magneet waar de magnetische kracht werkt. Je maakt het zichtbaar met ijzerpoeder.' },
    { id: 't06', v: 'Hoe is de richting van het magnetische veld in een punt vastgelegd?', o: ['Als de richting die de noordpool van een naaldmagneetje (kompasnaald) aanwijst', 'Als de richting die de zuidpool van een naaldmagneetje (kompasnaald) aanwijst', 'Als de richting van de magneet af, bij de noordpool en ook bij de zuidpool', 'Altijd naar het geografische noorden'], a: 0, fb: [null, 'Het is precies andersom.', 'Bij een zuidpool lopen de veldlijnen de magneet in.', 'Dat geldt alleen ver van andere magneten.'], uitleg: 'De richting van de veldlijnen is de richting die de noordpool van een naaldmagneetje aanwijst.' },
    { id: 't07', v: 'Hoe lopen de magnetische veldlijnen buiten een staafmagneet?', o: ['Van de noordpool naar de zuidpool', 'Van de zuidpool naar de noordpool', 'Van het midden naar beide polen', 'Ze lopen in rechte lijnen van de magneet weg'], a: 0, uitleg: 'Buiten de magneet lopen de veldlijnen van noord naar zuid. Met een pijl in de veldlijn geef je de richting aan.' },
    { id: 't08', v: 'Hoe zie je aan de veldlijnen waar het magnetische veld sterk is?', o: ['De veldlijnen liggen daar dicht bij elkaar', 'De veldlijnen zijn daar met dikkere lijnen getekend', 'De veldlijnen lopen daar recht', 'De veldlijnen lopen daar recht en evenwijdig'], a: 0, uitleg: 'Hoe dichter de veldlijnen bij elkaar lopen, des te sterker het magnetische veld.' },
    { id: 't09', v: 'Waarom kunnen magnetische veldlijnen elkaar nooit snijden?', o: ['De magnetische kracht heeft in elk punt maar één richting: die van de raaklijn aan de veldlijn', 'Veldlijnen van dezelfde magneet stoten elkaar af, net als twee polen met dezelfde naam', 'Omdat er tussen de veldlijnen geen veld is', 'Dat kunnen ze wel, namelijk in een punt waar de velden van twee magneten even sterk zijn'], a: 0, fb: [null, 'Veldlijnen zijn een tekening, geen voorwerpen.', 'Ook tussen de getekende lijnen is er veld.', 'Ook bij twee magneten snijden ze elkaar niet.'], uitleg: 'In een snijpunt zou het veld twee richtingen hebben. De kracht heeft maar één richting: die van de raaklijn.' },
    { id: 't10', v: 'Hoe heet de grootheid die de grootte en richting van het magnetische veld aangeeft, en wat is de eenheid?', o: ['De magnetische inductie <i>B</i>, in tesla (T)', 'De magnetische kracht <i>F</i>, in newton (N)', 'De magnetische flux Φ, in tesla (T)', 'De veldsterkte <i>E</i>, in N C⁻¹'], a: 0, fb: [null, 'De kracht hangt ook af van het voorwerp.', 'De flux heeft de eenheid weber.', 'Dat is het elektrisch veld.'], uitleg: 'De magnetische inductie <i>B</i> in tesla (T), ook wel de magnetische fluxdichtheid.' },
    { id: 't11', v: 'Welke andere naam wordt gebruikt voor de magnetische inductie?', o: ['Magnetische fluxdichtheid', 'Magnetische influentie', 'Magnetische flux', 'Magnetische kracht'], a: 0, fb: [null, 'Influentie is iets anders: ijzer wordt zelf een magneet.', 'Flux is <i>B</i> × oppervlakte (§10.4).', 'De kracht is iets anders.'], uitleg: 'Magnetische inductie = magnetische fluxdichtheid.' },
    { id: 't12', v: 'Je breekt een staafmagneet doormidden. Wat houd je over?', o: ['Twee magneten, elk met een noordpool en een zuidpool', 'Een losse noordpool en een losse zuidpool, elk half zo sterk', 'Twee stukken ijzer zonder magnetisme', 'Eén kortere magneet en één gewoon stuk ijzer'], a: 0, uitleg: 'Elke helft heeft weer twee polen. Dat kun je herhalen tot op atomair niveau.' },
    { id: 't13', v: 'Wat is een elementair magneetje?', o: ['Een ijzeratoom dat zich gedraagt als een heel klein magneetje', 'Een klein stukje dat van de punt van een kompasnaald is afgebroken', 'Een korreltje ijzerpoeder', 'Een elektron dat op afstand in een baan om de magneet heen draait'], a: 0, uitleg: 'Elk ijzeratoom gedraagt zich als een heel klein magneetje: een elementair magneetje.' },
    { id: 't14', v: 'Waarom heeft een gewoon stuk ijzer aan de buitenkant geen magnetisch effect?', o: ['De gebiedjes met gelijkgerichte elementaire magneetjes wijzen allemaal in verschillende richtingen', 'In gewoon ijzer zitten geen elementaire magneetjes; die ontstaan pas als er een magneet in de buurt komt', 'De elementaire magneetjes wijzen wel allemaal dezelfde kant op, maar ze zijn in gewoon ijzer te zwak', 'Gewoon ijzer heeft maar één pool'], a: 0, fb: [null, 'Die zitten er wel in.', 'Elk magneetje is even sterk.', 'Nee.'], uitleg: 'In elk gebiedje wijzen miljoenen magneetjes dezelfde kant op, maar de gebiedjes wijzen alle kanten op.' },
    { id: 't15', v: 'Hoe heet het verschijnsel dat een stuk ijzer zelf een magneet wordt als er een magneet in de buurt komt?', o: ['Magnetische influentie', 'Magnetische inductie', 'Elektromagnetisme', 'Magnetische flux'], a: 0, fb: [null, 'Inductie is de naam van de grootheid <i>B</i> (en in §10.4 van het opwekken van spanning).', 'Dat gaat over stroom.', 'Dat is <i>B</i>·<i>A</i>.'], uitleg: 'Magnetische influentie: de elementaire magneetjes richten zich naar het veld van de magneet.' },
    { id: 't16', v: 'Wat gebeurt er met een stuk ijzer als je de magneet weer weghaalt?', o: ['De elementaire magneetjes gaan weer in verschillende richtingen staan; de magnetische kracht verdwijnt', 'De elementaire magneetjes blijven allemaal in dezelfde richting staan; het ijzer blijft altijd een magneet', 'Het ijzer wordt een zuidpool', 'De elementaire magneetjes draaien allemaal om, waardoor het ijzer de magneet vanaf dan afstoot'], a: 0, uitleg: 'Bij gewoon ijzer verdwijnt het magnetisme weer.' },
    { id: 't17', v: 'Wat is een permanente magneet?', o: ['Een magneet waarbij de elementaire magneetjes langdurig in dezelfde richting blijven staan', 'Een magneet die sterk blijft zolang er een elektrische stroom door de windingen loopt', 'Een magneet van ijzer die je niet kunt breken', 'Elk stuk ijzer waarin de elementaire magneetjes zich richten zolang er een magneet bij is'], a: 0, fb: [null, 'Dat is een elektromagneet (§10.2).', 'Breken kan wel: dan krijg je twee magneten.', 'Dat is influentie, en die verdwijnt weer.'], uitleg: 'Bij een permanente magneet blijven de elementaire magneetjes langdurig gericht.' },
    { id: 't18', v: 'Welke magnetische pool ligt in de buurt van de geografische Noordpool?', o: ['Een magnetische zuidpool', 'Een magnetische noordpool', 'Geen pool: de aarde heeft geen polen', 'Afwisselend een noord- en een zuidpool'], a: 0, fb: [null, 'De noordpool van de kompasnaald wordt erdoor aangetrokken, dus…', 'De aarde is zelf ook een magneet.', 'Dat wisselt alleen over miljoenen jaren.'], uitleg: 'De noordpool van een kompasnaald wijst naar het noorden. Daar ligt dus een magnetische zuidpool.' },
    { id: 't19', v: 'Hoe groot is de sterkte van het aardmagnetisch veld in Nederland?', o: ['4,8·10⁻⁵ T', '4,8·10⁻² T', '4,8 T', '9,81 T'], a: 0, uitleg: '<i>B</i><sub>aarde</sub> = 4,8·10⁻⁵ T in Nederland. Dat is erg zwak.' },
    { id: 't20', v: 'Hoe staat het aardmagnetisch veld in Nederland gericht?', o: ['Schuin de grond in', 'Horizontaal naar het noorden', 'Loodrecht de grond in', 'Schuin de lucht in'], a: 0, uitleg: 'Schuin de grond in. Hoe noordelijker, hoe groter de hoek met het aardoppervlak.' },
    { id: 't21', v: 'Waarom is een kompas vlak bij de Noordpool onbruikbaar?', o: ['De veldlijnen gaan daar loodrecht de grond in, dus er is geen horizontale component', 'Het aardmagnetisch veld is daar te zwak om een kompasnaald te laten draaien', 'Het is daar te koud voor een kompas', 'Er is daar geen magnetisch veld meer, omdat alle veldlijnen bij de pool ophouden'], a: 0, fb: [null, 'Het veld is daar juist sterk.', 'De temperatuur doet er niet toe.', 'Er is daar juist een sterk veld.'], uitleg: 'Een kompasnaald richt zich op de horizontale component. Bij de Noordpool is die nul.' }
  ]},

  /* ═══════════ 2 · REKENEN BASIS ═══════════ */
  { id: 'basis', naam: 'Rekenen – basis', ic: '🧮', info: 'Horizontale en verticale component van het aardmagnetisch veld (Pythagoras en goniometrie), magnetische kracht bij een tilmagneet, tesla omrekenen.',
    templates: [
    { id: 'b-vert', titel: 'Verticale component van het aardmagnetisch veld', gen(H) {
        const B = H.n(4.4, 5.8, 2), Bh = H.n(1.5, 2.6, 2), Bv = Math.sqrt(B.v ** 2 - Bh.v ** 2) * 1e-5;
        return { tekst: `Op een plek is de magnetische inductie van de aarde ${B.t}·10⁻⁵ T. De horizontale component is ${Bh.t}·10⁻⁵ T.<br>Bereken de verticale component.`, antw: Bv, dim: 'Bm', sig: 2, eenheid: 'µT',
          valk: [[(B.v - Bh.v) * 1e-5, 'Componenten mag je niet zomaar aftrekken: ze staan loodrecht op elkaar. Gebruik Pythagoras.']],
          uitleg: H.uitw([`<i>B</i> = ${B.t}·10⁻⁵ T`, `<i>B</i><sub>h</sub> = ${Bh.t}·10⁻⁵ T`], '<i>B</i><sub>v</sub>', ['<i>B</i>² = <i>B</i><sub>h</sub>² + <i>B</i><sub>v</sub>² (de componenten staan loodrecht op elkaar)', `<i>B</i><sub>v</sub> = √(${B.t}² − ${Bh.t}²)·10⁻⁵ = ${H.f(Bv, 3)} T = ${H.f(Bv * 1e6, 3)} µT`]) }; } },
    { id: 'b-tot', titel: 'Totale magnetische inductie uit de componenten', gen(H) {
        const Bh = H.n(1.2, 2.6, 2), Bv = H.n(3.0, 5.2, 2), B = Math.hypot(Bh.v, Bv.v) * 1e-5;
        return { tekst: `Van het aardmagnetisch veld op een plek is de horizontale component ${Bh.t}·10⁻⁵ T en de verticale component ${Bv.t}·10⁻⁵ T.<br>Bereken de grootte van de magnetische inductie.`, antw: B, dim: 'Bm', sig: 2, eenheid: 'T',
          valk: [[(Bh.v + Bv.v) * 1e-5, 'De componenten staan loodrecht op elkaar: gebruik Pythagoras, niet optellen.']],
          uitleg: H.uitw([`<i>B</i><sub>h</sub> = ${Bh.t}·10⁻⁵ T`, `<i>B</i><sub>v</sub> = ${Bv.t}·10⁻⁵ T`], '<i>B</i>', [`<i>B</i> = √(<i>B</i><sub>h</sub>² + <i>B</i><sub>v</sub>²) = √(${Bh.t}² + ${Bv.t}²)·10⁻⁵ = ${H.f(B, 3)} T`]) }; } },
    { id: 'b-hoek', titel: 'Hoek met de horizon (inclinatie)', gen(H) {
        const B = H.n(4.4, 5.8, 2), Bh = H.n(1.2, 2.8, 2), a = Math.acos(Bh.v / B.v) * 180 / Math.PI;
        return { tekst: `Op een plek is de magnetische inductie van de aarde ${B.t}·10⁻⁵ T, met een horizontale component van ${Bh.t}·10⁻⁵ T.<br>Bereken de hoek die het magnetische veld maakt met de horizon.`, antw: a, dim: 'hoek', sig: 2, eenheid: '°',
          valk: [[90 - a, 'Dat is de hoek met de verticaal. De horizontale component ligt aan de hoek met de horizon: gebruik cos.']],
          uitleg: H.uitw([`<i>B</i> = ${B.t}·10⁻⁵ T`, `<i>B</i><sub>h</sub> = ${Bh.t}·10⁻⁵ T`], 'α', ['cos α = <i>B</i><sub>h</sub>/<i>B</i> (aanliggende zijde / schuine zijde)', `cos α = ${Bh.t} / ${B.t} = ${H.f(Bh.v / B.v, 3)} → α = ${H.f(a, 3)}°`]) }; } },
    { id: 'b-hor', titel: 'Horizontale component uit de hoek', gen(H) {
        const B = H.n(4.4, 5.8, 2), a = H.int(50, 75), Bh = B.v * Math.cos(a * Math.PI / 180) * 1e-5;
        return { tekst: `Op een plek is de magnetische inductie van de aarde ${B.t}·10⁻⁵ T. Het veld maakt een hoek van ${a}° met de horizon.<br>Bereken de horizontale component, waarop een kompasnaald zich richt.`, antw: Bh, dim: 'Bm', sig: 2, eenheid: 'µT',
          valk: [[B.v * Math.sin(a * Math.PI / 180) * 1e-5, 'Dat is de verticale component. Horizontaal = <i>B</i>·cos α.']],
          uitleg: H.uitw([`<i>B</i> = ${B.t}·10⁻⁵ T`, `α = ${a}°`], '<i>B</i><sub>h</sub>', [`<i>B</i><sub>h</sub> = <i>B</i>·cos α = ${B.t}·10⁻⁵ × cos ${a}° = ${H.f(Bh, 3)} T = ${H.f(Bh * 1e6, 3)} µT`]) }; } },
    { id: 'b-til', titel: 'Kracht van een tilmagneet (opgave 6)', gen(H) {
        const m = H.n(120, 950, 2), F = m.v * G;
        return { tekst: `Met een sterke neodymiummagneet kun je een ijzeren voorwerp met een massa van ${m.t} kg net uit het water tillen (verwaarloos de opwaartse kracht).<br>Bereken hoe groot de magnetische kracht op het voorwerp minstens is.`, antw: F, dim: 'F', sig: 2, eenheid: 'kN',
          valk: [[m.v, 'Massa is geen kracht: <i>F</i><sub>z</sub> = <i>mg</i>.']],
          uitleg: H.uitw([`<i>m</i> = ${m.t} kg`, '<i>g</i> = 9,81 m s⁻²'], '<i>F</i><sub>mag</sub>', ['Net optillen: <i>F</i><sub>mag</sub> = <i>F</i><sub>z</sub>', `<i>F</i><sub>z</sub> = <i>mg</i> = ${m.t} × 9,81 = ${H.f(F, 3)} N`]) }; } },
    { id: 'b-keer', titel: 'Hoeveel keer sterker dan het aardveld?', gen(H) {
        const B = H.n(5, 900, 2), n = B.v * 1e-3 / 4.8e-5;
        return { tekst: `Een magneet heeft vlak bij zijn pool een magnetische inductie van ${B.t} mT. Het aardmagnetisch veld in Nederland is 4,8·10⁻⁵ T.<br>Bereken hoeveel keer zo sterk het veld van de magneet daar is.`, antw: n, dim: '-', sig: 2,
          valk: [[B.v / 4.8e-5, 'Reken mT eerst om naar T: 1 mT = 10⁻³ T.']],
          uitleg: H.uitw([`<i>B</i><sub>magneet</sub> = ${B.t} mT = ${H.f(B.v * 1e-3, 2)} T`, '<i>B</i><sub>aarde</sub> = 4,8·10⁻⁵ T'], 'verhouding', [`${H.f(B.v * 1e-3, 2)} / 4,8·10⁻⁵ = ${H.f(n, 3)}`]) }; } }
  ]},

  /* ═══════════ 3 · LEG UIT ═══════════ */
  { id: 'uitleg', naam: 'Leg uit', ic: '💡', info: 'Elementaire magneetjes, influentie, veldlijnen tussen twee magneten, verhitten, het aardmagnetisch veld en het kompas.',
    items: [
    { id: 'u01', type: 'twee', v: 'Je hangt drie paperclips onder elkaar aan een magneet. Dan houd je de bovenste vast en trek je de magneet weg. De onderste twee blijven nog even hangen.<br><b>Hoe komt dat?</b>', o1: ['De paperclips zijn even zelf magneetjes', 'De paperclips plakken aan elkaar door kleefkracht'], a1: 0,
      o2: ['Door influentie zijn de elementaire magneetjes gericht; dat blijft nog even zo nadat de magneet weg is', 'De magneet werkt ook op grotere afstand nog even door, omdat het veld tijd nodig heeft om te verdwijnen', 'IJzer is altijd magnetisch', 'Er zit nog lading op de paperclips, die pas na een paar seconden via je hand naar de aarde is weggelopen'], a2: 0,
      fb1: [null, 'Kleefkracht speelt geen rol.'], fb2: [null, 'De magneet is al weg.', 'Dan zouden paperclips altijd aan elkaar blijven hangen.', 'Het gaat om magnetisme, niet om lading.'], uitleg: 'Opgave 5: influentie, en de magneetjes blijven nog even geordend.' },
    { id: 'u02', type: 'twee', v: 'Een magneet valt vaak op de grond.<br><b>Wat gebeurt er met de sterkte van de magneet?</b>', o1: ['Die wordt kleiner', 'Die blijft gelijk', 'Die wordt groter'], a1: 0,
      o2: ['Door de klappen raakt de ordening van de elementaire magneetjes verstoord', 'Bij elke klap breken er aan het oppervlak elementaire magneetjes af', 'De polen worden door de klap omgedraaid', 'Een magneet is van ijzer, en de atomen in ijzer veranderen niet door een klap'], a2: 0,
      fb1: [null, 'Wat doen schokken met de ordening?', 'Schokken maken de ordening niet beter.'], fb2: [null, 'Er gaat niets verloren; de richtingen raken in de war.', 'Nee: de magneetjes gaan alle kanten op staan.', 'Op microniveau verandert er wel iets.'], uitleg: 'Opgave 2b.' },
    { id: 'u03', type: 'twee', v: 'Je legt een ijzeren plaatje tegen de polen van een hoefijzermagneet als je hem opbergt.<br><b>Waarom?</b>', o1: ['Zo blijft de magneet langer sterk', 'Zo kan de magneet geen lading verliezen'], a1: 0,
      o2: ['De magneetjes in het plaatje richten zich naar het veld en houden zo de magneetjes in de magneet gericht', 'Het plaatje schermt het magnetisch veld helemaal af, zodat andere magneten in de buurt er geen last van hebben', 'Het plaatje voert de lading af', 'Het plaatje verbindt de twee polen, zodat er een stroom kan lopen die van de magneet een elektromagneet maakt'], a2: 0,
      fb1: [null, 'Het gaat om het magnetisme zelf.'], fb2: [null, 'Het plaatje versterkt het veld juist.', 'Er is geen lading.', 'Er loopt geen stroom.'], uitleg: 'Opgave 2d.' },
    { id: 'u04', type: 'twee', v: 'Op een vel papier met ijzerpoeder liggen twee staafmagneten. Tussen de magneten lopen de veldlijnen van elkaar weg; precies in het midden ligt bijna geen ijzerpoeder.<br><b>Hoe liggen de magneten?</b>', o1: ['Met gelijke polen naar elkaar toe', 'Met ongelijke polen naar elkaar toe'], a1: 0,
      o2: ['De veldlijnen lopen niet van de ene magneet naar de andere, en in het midden heffen de velden elkaar op', 'Bij ongelijke polen stoten de veldlijnen elkaar af, en daardoor blijft er in het midden een lege plek over', 'Bijna geen ijzerpoeder betekent een sterk veld dat het poeder wegtrekt, en dat hoort bij ongelijke polen', 'Je kunt de polen niet uit veldlijnen afleiden'], a2: 0,
      fb1: [null, 'Dan zouden de veldlijnen van de ene pool naar de andere lopen.'], fb2: [null, 'Bij ongelijke polen lopen ze juist van de een naar de ander.', 'Juist bij gelijke polen is het veld in het midden nul.', 'De vorm van de veldlijnen zegt wel iets.'], uitleg: 'Opgave 3: in het midden is <i>B</i> = 0 T, want de velden zijn daar even groot en tegengesteld.' },
    { id: 'u05', type: 'twee', v: 'Je verhit een permanente magneet tot ruim boven de curietemperatuur en laat hem afkoelen.<br><b>Is hij daarna nog een sterke magneet?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Door de warmte trillen de atomen zo sterk dat de magneetjes alle kanten op gaan staan; bij afkoelen blijven ze zo', 'De elementaire magneetjes smelten door de hitte, en bij het afkoelen ontstaan er geen nieuwe in het ijzer', 'Warmte haalt de polen uit de magneet', 'Bij het afkoelen richten de elementaire magneetjes zich vanzelf weer op elkaar, zodat alles weer dezelfde kant op wijst'], a2: 0,
      fb1: [null, 'Wat doet het trillen met de ordening?'], fb2: [null, 'Het ijzer smelt pas bij een veel hogere temperatuur.', 'Polen zijn geen losse deeltjes.', 'Zonder extern veld blijven ze wanordelijk.'], uitleg: 'Opgave 8: alleen in een sterk extern veld kun je de magneet opnieuw magnetiseren.' },
    { id: 'u06', type: 'twee', v: 'Een aluminium staafje ligt naast een sterke magneet.<br><b>Wordt het aangetrokken?</b>', o1: ['Nee', 'Ja'], a1: 0,
      o2: ['Aluminium heeft geen elementaire magneetjes die zich kunnen richten; alleen ijzer, nikkel en kobalt', 'Aluminium is een metaal en heeft vrije elektronen, dus trekt een magneet het net als ijzer aan', 'Aluminium wordt afgestoten', 'Aluminium geleidt stroom heel goed, en een magneet trekt alle stoffen aan die stroom geleiden'], a2: 0,
      fb1: [null, 'Niet alle metalen worden aangetrokken.'], fb2: [null, 'Alleen een paar metalen.', 'Er gebeurt (vrijwel) niets.', 'Geleiden heeft er niets mee te maken.'], uitleg: 'Opgave 13b.' },
    { id: 'u07', type: 'twee', v: 'Je vergelijkt de magnetische inductie van het aardveld bij de Noordpool en in Nederland.<br><b>Waar is <i>B</i> het grootst?</b>', o1: ['Bij de Noordpool', 'In Nederland', 'Overal even groot'], a1: 0,
      o2: ['Daar komen de veldlijnen samen: ze liggen daar dichter bij elkaar', 'Daar is het kouder, en kou maakt de magneetjes in de aarde sterker', 'In Nederland wonen meer mensen met magneten', 'De aarde is één grote magneet, dus het aardveld is overal even sterk'], a2: 0,
      fb1: [null, 'Kijk waar de veldlijnen samenkomen.', 'Kijk naar de dichtheid van de veldlijnen.'], fb2: [null, 'Temperatuur doet er niet toe.', 'Nee.', 'Nee: de dichtheid van de veldlijnen verschilt.'], uitleg: 'Opgave 7a.' },
    { id: 'u08', type: 'twee', v: 'Je gaat met een kompasnaald die rond een horizontale as kan draaien van Nederland naar het noorden.<br><b>Wat gebeurt er met de hoek tussen de naald en de horizon?</b>', o1: ['Die wordt groter', 'Die wordt kleiner', 'Die blijft gelijk'], a1: 0,
      o2: ['Hoe noordelijker, hoe steiler de veldlijnen de grond in gaan; bij de Noordpool loodrecht', 'Hoe noordelijker, hoe vlakker de veldlijnen lopen; bij de Noordpool precies horizontaal', 'Het aardveld loopt overal van zuid naar noord en is dus op elke plek horizontaal', 'Het aardveld is overal even steil'], a2: 0,
      fb1: [null, 'Denk aan de figuur van het aardmagnetisch veld.', 'Bij de evenaar is de hoek 0°, bij de pool 90°.'], fb2: [null, 'Andersom.', 'Alleen bij de evenaar.', 'Nee.'], uitleg: 'Opgave 4: bij de Noordpool ongeveer 90°, bij de evenaar 0°, in Nederland ongeveer 65°.' },
    { id: 'u09', type: 'twee', v: 'Je meet met een kompas vlak bij een ijzeren radiator een andere richting dan midden in de kamer.<br><b>Hoe komt dat?</b>', o1: ['De radiator is zelf een (zwakke) magneet geworden', 'De radiator is warm en stoot het kompas af'], a1: 0,
      o2: ['Door influentie zijn de elementaire magneetjes in de radiator gericht; de radiator vervormt het veld in de buurt', 'Door de warmte van de radiator gaan de magneetjes in de kompasnaald sterker trillen, zodat de naald een andere kant op wijst', 'Er loopt stroom door de radiator', 'De radiator schermt het aardmagnetisch veld helemaal af, zodat de naald in elke richting kan blijven staan'], a2: 0,
      fb1: [null, 'Het effect is er ook als de radiator koud is.'], fb2: [null, 'Warmte maakt magnetisme juist zwakker.', 'Een radiator voert water, geen stroom.', 'Afschermen zou de naald willekeurig laten staan.'], uitleg: 'Opgave 9.' },
    { id: 'u10', v: 'Een kompas wijst in Nederland niet precies naar de geografische Noordpool. Wat is de oorzaak?', o: ['De magnetische zuidpool van de aarde valt niet samen met de geografische Noordpool', 'Het kompas is niet goed geijkt: een goed kompas wijst precies naar het geografische noorden', 'Het aardmagnetisch veld loopt in Nederland schuin de grond in in plaats van horizontaal', 'De aarde draait'], a: 0, fb: [null, 'Ook een perfect kompas wijkt af.', 'Dat bepaalt de hoek met de horizon, niet de richting op de kaart.', 'De draaiing veroorzaakt het veld niet direct.'], uitleg: 'Opgave 10: de afwijking heet de declinatie.' },
    { id: 'u11', v: 'Uit gesteente bij de oceaanbodem blijkt dat het aardmagnetisch veld vroeger andersom lag. Waaraan zie je dat?', o: ['Er zijn stroken gesteente waarin de ijzerhoudende mineralen tegengesteld gericht staan', 'Er zijn stroken gesteente die warmer zijn dan de rest, doordat het veld daar sterker was', 'Er ligt daar meer ijzer', 'Er zijn stroken gesteente waarin helemaal geen ijzerhoudende mineralen meer voorkomen'], a: 0, uitleg: 'Opgave 11: bij het ontstaan richten de mineralen zich naar het veld van dat moment.' }
  ]},

  /* ═══════════ 4 · REKENEN GEVORDERD ═══════════ */
  { id: 'gevorderd', naam: 'Rekenen – gevorderd', ic: '🏔️', info: 'Aardmagnetisch veld ontbinden, kompasnaald in twee velden, tilmagneet met een ijzeren blok (BiNaS tabel 8).',
    templates: [
    { id: 'g-vert', titel: 'Verticale component uit B en de hoek (opgave 7)', steun: ['b-hor'], gen(H) {
        const B = H.n(4.4, 5.8, 2), a = H.int(55, 75), Bv = B.v * Math.sin(a * Math.PI / 180) * 1e-5;
        return { tekst: `Het aardmagnetisch veld heeft op een plek een sterkte van ${B.t}·10⁻⁵ T en maakt een hoek van ${a}° met de horizon.<br>Bereken de verticale component van de magnetische inductie.`, antw: Bv, dim: 'Bm', sig: 2, eenheid: 'µT',
          valk: [[B.v * Math.cos(a * Math.PI / 180) * 1e-5, 'Dat is de horizontale component. De verticale component ligt tegenover de hoek: sin.']],
          uitleg: H.uitw([`<i>B</i> = ${B.t}·10⁻⁵ T`, `α = ${a}° (met de horizon)`], '<i>B</i><sub>v</sub>', ['Teken <i>B</i> als schuine zijde, <i>B</i><sub>h</sub> horizontaal en <i>B</i><sub>v</sub> verticaal.', `<i>B</i><sub>v</sub> = <i>B</i>·sin α = ${B.t}·10⁻⁵ × sin ${a}° = ${H.f(Bv, 3)} T`]) }; } },
    { id: 'g-kompas', titel: 'Kompasnaald tussen aardveld en magneet', steun: ['b-hoek'], gen(H) {
        const Bh = H.n(1.6, 2.2, 2), Bm = H.n(1.0, 4.0, 2), a = Math.atan(Bm.v / Bh.v) * 180 / Math.PI;
        return { tekst: `Een kompas ligt op tafel. De horizontale component van het aardmagnetisch veld is ${Bh.t}·10⁻⁵ T, naar het noorden. Een magneet aan de oostkant geeft op de plek van het kompas een extra horizontaal veld van ${Bm.t}·10⁻⁵ T, naar het oosten.<br>Bereken over hoeveel graden de kompasnaald draait ten opzichte van het noorden.`, antw: a, dim: 'hoek', sig: 2, eenheid: '°',
          valk: [[90 - a, 'Dat is de hoek met het oosten. Gevraagd is de draaiing vanaf het noorden.'], [Math.atan(Bh.v / Bm.v) * 180 / Math.PI, 'Je hebt de componenten omgewisseld.']],
          uitleg: H.uitw([`<i>B</i><sub>h,aarde</sub> = ${Bh.t}·10⁻⁵ T (noord)`, `<i>B</i><sub>magneet</sub> = ${Bm.t}·10⁻⁵ T (oost)`], 'hoek α met het noorden', ['De naald wijst in de richting van het totale veld; de twee velden staan loodrecht op elkaar.', `tan α = <i>B</i><sub>magneet</sub>/<i>B</i><sub>h,aarde</sub> = ${Bm.t}/${Bh.t} = ${H.f(Bm.v / Bh.v, 3)}`, `α = ${H.f(a, 3)}°`]) }; } },
    { id: 'g-kompas-B', titel: 'Veld van een magneet uit de draaiing van een kompas', steun: ['b-hor'], gen(H) {
        const Bh = H.n(1.6, 2.2, 2), a = H.int(15, 70), Bm = Bh.v * Math.tan(a * Math.PI / 180) * 1e-5;
        return { tekst: `De horizontale component van het aardmagnetisch veld is ${Bh.t}·10⁻⁵ T. Je legt een magneet ten oosten van een kompas, zodat het veld van de magneet op die plek naar het oosten wijst. De kompasnaald draait ${a}° van het noorden naar het oosten.<br>Bereken de magnetische inductie van de magneet op de plek van het kompas.`, antw: Bm, dim: 'Bm', sig: 2, eenheid: 'µT',
          valk: [[Bh.v / Math.tan(a * Math.PI / 180) * 1e-5, 'tan α = overstaande/aanliggende: het veld van de magneet staat tegenover α.'], [Bh.v * Math.sin(a * Math.PI / 180) * 1e-5, 'De velden staan loodrecht; gebruik tan, niet sin.']],
          uitleg: H.uitw([`<i>B</i><sub>h,aarde</sub> = ${Bh.t}·10⁻⁵ T`, `α = ${a}°`], '<i>B</i><sub>magneet</sub>', ['tan α = <i>B</i><sub>magneet</sub>/<i>B</i><sub>h,aarde</sub>', `<i>B</i><sub>magneet</sub> = ${Bh.t}·10⁻⁵ × tan ${a}° = ${H.f(Bm, 3)} T`]) }; } },
    { id: 'g-blok', titel: 'Tilmagneet met een ijzeren blok', steun: ['b-til'], gen(H) {
        const a = H.n(10, 40, 2), b = H.n(10, 40, 2), c = H.n(5.0, 20, 2), V = a.v * b.v * c.v * 1e-6, m = METAAL.ijzer.rho * V, F = m * G;
        return { tekst: `Een elektromagneet tilt een massief ijzeren blok op van ${a.t} cm × ${b.t} cm × ${c.t} cm.<br>Bereken hoe groot de magnetische kracht minstens moet zijn. Zoek de dichtheid van ijzer op in BiNaS tabel 8.`, antw: F, dim: 'F', sig: 2, eenheid: 'kN',
          valk: [[m, 'Dat is de massa. Bereken de zwaartekracht.'], [a.v * b.v * c.v * METAAL.ijzer.rho * G, 'Reken cm³ om naar m³: 1 cm³ = 10⁻⁶ m³.']],
          uitleg: H.uitw([`<i>V</i> = ${a.t} × ${b.t} × ${c.t} cm³`, 'ρ<sub>ijzer</sub> = 7,87·10³ kg m⁻³ (BiNaS 8)'], '<i>F</i><sub>mag</sub>', [`<i>V</i> = ${H.f(a.v * b.v * c.v, 3)} cm³ = ${H.f(V, 3)} m³`, `<i>m</i> = ρ<i>V</i> = 7,87·10³ × ${H.f(V, 3)} = ${H.f(m, 3)} kg`, `<i>F</i><sub>mag</sub> = <i>F</i><sub>z</sub> = <i>mg</i> = ${H.f(m, 3)} × 9,81 = ${H.f(F, 3)} N`]) }; } },
    { id: 'g-compB', titel: 'Hoek en totaal uit twee componenten', steun: ['b-tot'], gen(H) {
        const Bh = H.n(1.2, 2.6, 2), Bv = H.n(3.0, 5.2, 2), a = Math.atan(Bv.v / Bh.v) * 180 / Math.PI;
        return { tekst: `Op een plek is de horizontale component van het aardmagnetisch veld ${Bh.t}·10⁻⁵ T en de verticale component ${Bv.t}·10⁻⁵ T.<br>Bereken de hoek tussen het magnetische veld en het aardoppervlak.`, antw: a, dim: 'hoek', sig: 2, eenheid: '°',
          valk: [[90 - a, 'Dat is de hoek met de verticaal.']],
          uitleg: H.uitw([`<i>B</i><sub>h</sub> = ${Bh.t}·10⁻⁵ T`, `<i>B</i><sub>v</sub> = ${Bv.t}·10⁻⁵ T`], 'α', ['tan α = <i>B</i><sub>v</sub>/<i>B</i><sub>h</sub>', `tan α = ${Bv.t}/${Bh.t} = ${H.f(Bv.v / Bh.v, 3)} → α = ${H.f(a, 3)}°`]) }; } }
  ]}
  ]
};
})();
