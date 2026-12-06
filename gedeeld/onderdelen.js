// =====================================================================
// ALLE ONDERDELEN VAN DE SITE — het enige lijstje dat je hoeft bij te werken.
// De startpagina, de docent-bekijkmodus en het docentendashboard lezen dit.
//
// Nieuwe escape room?   → regel toevoegen bij escaperooms
// Nieuwe Beklimming-set? → regel toevoegen bij beklimming.sets
// Heel nieuw onderdeel? → blok toevoegen bij onderdelen (zie STRUCTUUR.md)
// Tijdelijk verbergen?  → actief: false
// =====================================================================
window.ONDERDELEN = {

  // Kaarten op de startpagina, in deze volgorde
  onderdelen: [
    { id: 'escaperooms', titel: 'Escape rooms', icoon: '🔒', kleur: '#3fb950', actief: true,
      tekst: 'Los de opdrachten op en ontsnap met je team',
      link: '#escaperooms' },               // #… = submenu op de startpagina
    { id: 'beklimming', titel: 'De Beklimming', icoon: '🏔️', kleur: '#e3b341', actief: true,
      tekst: 'Klim langs vijf kampen en scoor zoveel mogelijk punten',
      link: '#beklimming' },
    { id: 'oefenen', titel: 'Individueel oefenen', icoon: '🎯', kleur: '#58a6ff', actief: true,
      tekst: 'Oefen in je eigen tempo met je persoonlijke code',
      link: 'oefenen/',
      docent: { titel: 'Alle paragrafen en toetsen', tekst: 'Zonder leerlingcode; bij elke vraag het antwoord' } }
  ],

  // Escape rooms: id = bestandsnaam in escaperooms/ én de naam in Firebase (niet wijzigen!)
  escaperooms: [
    { id: 'lab-lockdown',     naam: 'Lab Lockdown',     niveau: 'HAVO · Hoofdstuk 5',  onderwerp: 'Ioniserende straling', icoon: '☢️', duur: 2400, actief: true },
    { id: 'vrije-val',        naam: 'De Vrije Val',     niveau: 'VWO · Hoofdstuk 8',   onderwerp: 'Arbeid en energie',    icoon: '🎢', duur: 2400, actief: true },
    { id: 'roodverschuiving', naam: 'Roodverschuiving', niveau: 'VWO · Hoofdstuk 14',  onderwerp: 'Astrofysica',          icoon: '🔭', duur: 1500, actief: true }
  ],

  // De Beklimming: id = bestandsnaam in beklimming/vragen/
  beklimming: {
    sets: [
      { id: 'v5-h8', titel: 'VWO · Hoofdstuk 8 – Arbeid en energie' }
    ]
  }
};
