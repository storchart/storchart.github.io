/* Individueel oefenen – Gemengd oefenen per hoofdstuk (sinds 8 dec 2026)
   Maakt automatisch voor elk hoofdstuk met een toetsbestand (<hoofdstuk>-toets) een set '<hoofdstuk>-gemengd'.
   Daarin: Theorie, Leg uit en Rekenen – gevorderd uit alle paragrafen van dat hoofdstuk, afwisselend.
   De vragen zelf staan in de paragraafbestanden; hier worden ze alleen verzameld.
   Vraag-id in de gemengde set = '<paragraaf>:<vraag-id>' (bijv. 'h4h3-2:u04'); it.bron = {k, set, id} wijst naar het origineel.
   Paragrafen in T.zonder (in het toetsbestand) doen niet mee, bijv. VWO 4 H6 zonder §6.4 en §6.5 (keuze Sjoerd, 15 dec 2026).
   Combineren (16 dec 2026): zie window.COMBI hieronder (extra set in de paragrafen, niet in Gemengd oefenen).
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
    /* Combineren (sinds 16 dec 2026, keuze Sjoerd): staat er in window.COMBI[hoofdstuk] een lijst met combi-opgaven, dan krijgt
       elke paragraaf vanaf de tweede een vijfde set 'combi' (na Rekenen – gevorderd): 'Combineren §x.1 + §x.2', '… t/m §x.n'.
       Elke opgave heeft pars: [paragraafnummers]; de set van paragraaf n bevat de opgaven met alleen paragrafen ≤ n (en > 1 paragraaf).
       De set gaat open zodra Theorie en Rekenen – basis van die paragraaf beheerst zijn (opentNa). De engine verdeelt de
       paragrafen evenredig (kiesItem). Combi-opgaven komen niet in Gemengd oefenen (alleen theorie/uitleg/gevorderd). */
    const C = (window.COMBI || {})[hk];
    if (C) {
      const nrs = pars.map(k => parseInt(k.split('-').pop())), lab = n => (O[hk + '-' + n].titel.match(/^§\S+/) || ['§' + n])[0];
      nrs.slice(1).forEach(n => {
        const P = O[hk + '-' + n], lijst = C.filter(it => Math.max(...it.pars) <= n && it.pars.length > 1);
        if (lijst.length < 3 || P.sets.some(st => st.id === 'combi')) return;
        const tot = nrs.filter(x => x <= n), deel = tot.length === 2 ? lab(tot[0]) + ' + ' + lab(tot[1]) : lab(tot[0]) + ' t/m ' + lab(n);
        P.sets.push({ id: 'combi', naam: 'Combineren ' + deel, ic: '🔗', combi: tot, opentNa: ['theorie', 'basis'],
          info: 'Opgaven waarin je de stof uit ' + (tot.length === 2 ? lab(tot[0]) + ' en ' + lab(tot[1]) : lab(tot[0]) + ' t/m ' + lab(n)) + ' combineert. Elke paragraaf komt evenveel aan bod.',
          items: lijst.filter(it => !it.gen), templates: lijst.filter(it => it.gen) });
      });
    }
  });
})();
