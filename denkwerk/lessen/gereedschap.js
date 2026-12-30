// Denkwerk – gereedschap voor de lesbestanden in deze map. Laden vóór de lesbestanden.
// Schrijfwijze van vragen: zie denkwerk/HANDLEIDING.md, onderdeel Leerroute.
window.LES = {
  tabel: (kop, rijen) => `<div class="tabel"><table><tr>${kop.map(x => `<th>${x}</th>`).join('')}</tr>${rijen.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`,
  keuze: (vraag, opties, hints, uitw, extra) => ({ soort: 'keuze', vraag, opties, hints, uitw, ...extra }),                                    // goede optie vooraan
  getal: (vraag, links, antw, eh, hints, uitw, fout, extra) => ({ soort: 'getal', vraag, links, antw, eh, hints, uitw, fout, ...extra }),
  formule: (vraag, links, antw, hints, uitw, fout, extra) => ({ soort: 'formule', vraag, links, antw, hints, uitw, fout, ...extra }),
  // een les die al bij een ander thema staat: zelfde les, zelfde voortgang
  deel: id => window.DENKWERK.flatMap(t => t.lessen || []).find(l => l.id === id),
  // extra hulp bij de opgaven, en onthouden bij welk thema een les hoort (van)
  koppel(th, hulp) {
    th.lessen.forEach(l => { l.van = l.van || th.id; });
    th.opgaven.forEach(o => { const h = hulp[o.id]; if (!h) return; const { stappen, ...rest } = h; Object.assign(o, rest); stappen.forEach((s, i) => Object.assign(o.stappen[i], s)); });
  },
};
