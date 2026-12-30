// Denkwerk – extra oefenen: gereedschap voor de sjablonen in deze map. Laden vóór de andere bestanden in deze map.
// Een sjabloon is een functie die bij elke aanroep een nieuwe vraag maakt. Zie denkwerk/HANDLEIDING.md, onderdeel Extra oefenen.
window.OEF = (() => {
  const voorraad = {}, F = window.FORMULE;
  const kies = (...a) => a[Math.floor(Math.random() * a.length)];                                    // willekeurig uit een rijtje
  const van = (a, b, s = 1) => +(a + s * Math.floor(Math.random() * (Math.round((b - a) / s) + 1))).toFixed(6);   // getal van a tot en met b, in stappen van s
  const n = (x, sig = 3) => String(+(+x).toPrecision(sig)).replace('.', ',').replace('-', '−');       // getal netjes: komma, echt minteken
  const pm = (x, sig) => (x < 0 ? '− ' : '+ ') + n(Math.abs(x), sig);                                 // + 3 of − 3
  // mini-opmaak (1_t_ wordt _t_): _x_ schuin, ^{…} boven, ~{…} onder, **…** vet
  const mk = t => t.replace(/(^|[^\d,])1·?(?=_[A-Za-z]_)/g, '$1').replace(/\^\{(.*?)\}/g, '<sup>$1</sup>').replace(/~\{(.*?)\}/g, '<sub>$1</sub>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/_([A-Za-zαλωρφ]+)_/g, '<i>$1</i>');
  const getal = (vraag, links, antw, eh, hints, uitw, fout = [], x) => ({ soort: 'getal', vraag, links, antw, eh, hints, uitw, fout, ...x });
  const formule = (vraag, links, antw, vars, hints, uitw, fout = [], x) => ({ soort: 'formule', vraag, links, antw, vars, hints, uitw, fout, ...x });
  const keuze = (vraag, opties, hints, uitw, x) => ({ soort: 'keuze', vraag, opties, hints, uitw, ...x });   // goede optie vooraan
  function maak(id, niveau, vorige) {
    const L = voorraad[id][niveau]; let i;
    do i = Math.floor(Math.random() * L.length); while (L.length > 1 && i === vorige);
    let q; do q = L[i](); while (q.over);   // over: deze getallen geven geen bruikbare vraag, trek opnieuw
    ['vraag', 'links', 'uitw', 'eh'].forEach(k => { if (q[k]) q[k] = mk(q[k]); });
    q.hints = q.hints.map(mk); if (q.opties) q.opties = q.opties.map(mk);
    // foute antwoorden die bij deze getallen toevallig (bijna) goed zijn, tellen niet als fout
    if (q.soort === 'getal') q.fout = q.fout.filter(([a]) => isFinite(a) && Math.abs(a - q.antw) > .03 * Math.abs(q.antw));
    if (q.soort === 'formule') { const goed = F.lees(q.antw, q.vars); q.fout = q.fout.filter(([a]) => !F.gelijk(F.lees(a, q.vars), goed, q.vars)); }
    if (q.fout) q.fout = q.fout.map(([a, t]) => [a, mk(t)]);
    q.nr = i; return q;
  }
  return { voorraad, maak, les(id, niveaus) { voorraad[id] = niveaus; }, kies, van, n, pm, getal, formule, keuze };
})();
