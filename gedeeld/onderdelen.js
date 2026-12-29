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
  // plaatje = geschilderde illustratie op de kaart (afbeeldingen/kaart-<id>.webp); icoon wordt niet meer getoond
  onderdelen: [
    { id: 'escaperooms', titel: 'Escape rooms', icoon: '🔒', kleur: '#3fb950', actief: true,
      plaatje: 'afbeeldingen/kaart-escaperooms.webp',
      tekst: 'Los de opdrachten op en ontsnap met je team',
      link: '#escaperooms' },               // #… = submenu op de startpagina
    { id: 'beklimming', titel: 'De Beklimming', icoon: '🏔️', kleur: '#e3b341', actief: true,
      plaatje: 'afbeeldingen/kaart-beklimming.webp',
      tekst: 'Klim langs vijf kampen en scoor zoveel mogelijk punten',
      link: '#beklimming' },
    { id: 'oefenen', titel: 'Individueel oefenen', icoon: '🎯', kleur: '#58a6ff', actief: true,
      plaatje: 'afbeeldingen/kaart-oefenen.webp',
      tekst: 'Oefen in je eigen tempo met je persoonlijke code',
      link: 'oefenen/',
      docent: { titel: 'Alle paragrafen en toetsen', tekst: 'Zonder leerlingcode; bij elke vraag het antwoord' } },
    { id: 'helden', titel: 'Ken je helden', icoon: '🦸', kleur: '#f778ba', actief: true,
      plaatje: 'afbeeldingen/kaart-helden.webp',
      tekst: 'Herken natuurkundigen en hun ontdekkingen en kom op de ranglijst',
      link: 'helden/',
      docent: { titel: 'Alle helden en proefspelen', tekst: 'Portret, naam en ontdekking; klassenduel start je in het dashboard' } },
    { id: 'denkwerk', titel: 'Denkwerk', icoon: '', kleur: '#D98276', actief: true,
      plaatje: 'afbeeldingen/kaart-denkwerk.webp',
      tekst: 'Ontdek met wiskunde waar de formules vandaan komen',
      link: 'denkwerk/',
      docent: { titel: 'Alle thema\'s en opgaven', tekst: 'Alle stappen open, met uitwerkingen' } }
  ],

  // Escape rooms: id = bestandsnaam in escaperooms/ én de naam in Firebase (niet wijzigen!)
  // duur = speeltijd op de klok in seconden; paragrafen = Polaris-paragrafen die in de room terugkomen.
  // Beide staan ook op het introductiescherm van de escape room (via escaperooms/live.js).
  escaperooms: [
    { id: 'lab-lockdown',     naam: 'Lab Lockdown',     niveau: 'HAVO · Hoofdstuk 5',  onderwerp: 'Ioniserende straling', icoon: '☢️', duur: 2400, actief: true,
      paragrafen: ['§5.1 Het atoommodel', '§5.2 Radioactief verval', '§5.3 Halveringstijd', '§5.4 Activiteit', '§5.5 Doordringend vermogen en dracht'] },
    { id: 'vrije-val',        naam: 'De Vrije Val',     niveau: 'VWO · Hoofdstuk 8',   onderwerp: 'Arbeid en energie',    icoon: '🎢', duur: 2400, actief: true,
      paragrafen: ['§8.1 Energieomzettingen', '§8.2 Arbeid en energieomzetting', '§8.3 De wet van arbeid en kinetische energie'] },
    { id: 'roodverschuiving', naam: 'Roodverschuiving', niveau: 'VWO · Hoofdstuk 14',  onderwerp: 'Astrofysica',          icoon: '🔭', duur: 1800, actief: true,
      paragrafen: ['§14.1 Energie van sterren', '§14.2 Dopplereffect'] },
    { id: 'black-out',        naam: 'Black-out',        niveau: 'VWO · Hoofdstuk 8',   onderwerp: 'Vermogen en rendement', icoon: '⚡', duur: 1800, actief: true,
      paragrafen: ['§8.1 Energieomzettingen', '§8.2 Arbeid en energieomzetting', '§8.3 De wet van arbeid en kinetische energie', '§8.4 Vermogen', '§8.5 Rendement en chemische energie'] }
  ],

  // De Beklimming: id = bestandsnaam in beklimming/vragen/
  beklimming: {
    sets: [
      { id: 'v5-h8', titel: 'VWO · Hoofdstuk 8 – Arbeid en energie' }
    ]
  }
};
