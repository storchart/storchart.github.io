/* Individueel oefenen – Gemengd oefenen per hoofdstuk (sinds 8 dec 2026)
   Maakt automatisch voor elk hoofdstuk met een toetsbestand (<hoofdstuk>-toets) een set '<hoofdstuk>-gemengd'.
   Daarin: Theorie, Leg uit en Rekenen – gevorderd uit alle paragrafen van dat hoofdstuk, afwisselend.
   De vragen zelf staan in de paragraafbestanden; hier worden ze alleen verzameld.
   Vraag-id in de gemengde set = '<paragraaf>:<vraag-id>' (bijv. 'h4h3-2:u04'); it.bron = {k, set, id} wijst naar het origineel.
   Paragrafen in T.zonder (in het toetsbestand) doen niet mee, bijv. VWO 4 H6 zonder §6.4 en §6.5 (keuze Sjoerd, 15 dec 2026).
   LET OP: dit bestand als LAATSTE vragenbestand laden (in index.html én docent.html). */
window.OEFENSETS = window.OEFENSETS || {};
(function () {
  const O = window.OEFENSETS, SOORTEN = ['theorie', 'uitleg', 'gevorderd'];
  Object.keys(O).filter(k => O[k].type === 'toets' && /-toets$/.test(k)).forEach(tk => {
    const hk = tk.replace(/-toets$/, ''), T = O[tk];
    const pars = Object.keys(O).filter(k => k.startsWith(hk + '-') && /-\d+$/.test(k) && O[k].sets && !(T.zonder || []).includes(k)).sort((a, b) => parseInt(a.split('-').pop()) - parseInt(b.split('-').pop()));
    const items = [], templates = [];
    pars.forEach(k => O[k].sets.filter(st => SOORTEN.includes(st.id)).forEach(st => {
      const kopie = it => Object.assign({}, it, { id: k + ':' + it.id, bron: { k, set: st.id, id: it.id }, steun: undefined });
      (st.items || []).forEach(it => items.push(kopie(it)));
      (st.templates || []).forEach(it => templates.push(kopie(it)));
    }));
    if (!items.length && !templates.length) return;
    O[hk + '-gemengd'] = {
      type: 'gemengd',
      titel: (T.titel || hk).replace(/^Toets/, 'Gemengd oefenen'),
      boek: T.boek || '',
      pars,
      sets: [{ id: 'gemengd', naam: 'Gemengd oefenen', ic: '⇄', info: 'Theorie, Leg uit en Rekenen – gevorderd uit alle paragrafen door elkaar.', items, templates }]
    };
  });
})();
