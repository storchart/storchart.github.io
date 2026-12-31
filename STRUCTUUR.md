# Structuur van storchart.github.io

Website met lesmateriaal natuurkunde (Walburg College, H4–V6), gehost op GitHub Pages.
Backend: Firebase Realtime Database, project `storchart-escaperoom` (Europa). Leerlingpagina's loggen anoniem in; de docentpagina's (`docent/`, `oefenen/docent.html`) met het docentaccount (e-mail + wachtwoord, `gedeeld/docentlogin.js`). De regels geven alleen de UID van dat account toegang tot het docentdeel (lessen maken/starten, spelerslijsten lezen, oefen-omgeving, codes, opruimen).

## Lees ook

- `KEUZES.md`: bewuste keuzes van Sjoerd en openstaande wensen (**lees dit vóór je iets verandert**)
- `escaperooms/WERKWIJZE.md`: een nieuwe escape room maken
- `oefenen/HANDLEIDING.md`: een nieuw hoofdstuk toevoegen aan Individueel oefenen
- `helden/HANDLEIDING.md`: Ken je helden (helden toevoegen)
- `denkwerk/HANDLEIDING.md`: Denkwerk (opgaven en thema's toevoegen)
- `_prive/`: privénotities; staat in `.gitignore`, komt nooit online

## Mappen

```
index.html                ← startpagina; kaarten komen uit gedeeld/onderdelen.js
afbeeldingen/             ← afbeeldingen van de site zelf: lucht/landschap (startpagina), kaart-<id>.webp (illustratie per onderdeel),
                            oefenen-<onderwerp>-1600/900.webp (achtergrond per hoofdstuk in Oefenen)
gedeeld/lettertype/       ← Andika (woff2), lettertype van de startpagina, en Source Sans 3 (docentdashboard Oefenen, licentie OFL); lokaal, dus geen Google Fonts (AVG)
gedeeld/
  onderdelen.js           ← HET lijstje van alle onderdelen, escape rooms en Beklimming-sets
  firebase-config.js      ← Firebase-instellingen + bibliotheekversie, op één plek
  docentmodus.js          ← docentwachtwoord + bekijkmodus (?docent=1) voor alle onderdelen
  docentlogin.js          ← inlogscherm docentaccount (Firebase e-mail + wachtwoord) voor docent/ en oefenen/docent.html
escaperooms/
  live.js                 ← gedeelde live-sessie (lescode, klok, scorebord) voor alle escape rooms
  lab-lockdown.html, vrije-val.html, roodverschuiving.html, black-out.html
beklimming/
  index.html              ← het spel
  vragen/<set>.js         ← één bestand per vragenset
oefenen/
  index.html              ← leerlingkant (persoonlijke code)
  docent.html             ← docentdashboard oefenen (eigen wachtwoord; namen uit lokale namenlijst; tabbladen Overzicht/Voortgang/Plannen/Klas beheren)
  vragen/<paragraaf>.js
  modelleren/model.js     ← modelleeromgeving (VWO 6 H17): rekent tekstmodellen door (Als/Dan/EindAls, Stop), editor, grafiek, tabel, stap voor stap; ook in vragen via MODEL.html(cfg)
  modelleren/inhoud.js    ← VWO 6 H17: tabs Uitleg / CE-modellen / Zelf bouwen (lessen, CE-opgaven, bouwopdrachten); de tab Oefenen zijn de gewone sets
  modelleren/ce/*.webp    ← examenpagina's en correctievoorschriften van de CE-opgaven vwo 2016–2026 met een computermodel
  vragen/gemengd.js       ← maakt per hoofdstuk automatisch 'Gemengd oefenen' (altijd als laatste laden)
  vragen/h4-h3-combi.js   ← combi-opgaven H3 (havo + vwo) voor de set Combineren in §3.2–3.5 (vóór gemengd.js laden)
  vragen/<hoofdstuk>-combi.js ← zo ook voor de andere hoofdstukken (nu v6-h14-combi.js, v5-h9-combi.js, v5-h10-combi.js, v5-h11-combi.js, v4-h2-combi.js, v4-h1-combi.js, v5-h8-combi.js, v5-h7-combi.js, v5-h12-combi.js, v4-h4-combi.js, v4-h5-combi.js, v4-h6-combi.js, v6-h13-combi.js, v6-h15-combi.js, v6-h16-combi.js, h4-h1-combi.js, h4-h2-combi.js, h4-h4-combi.js, h4-h5-combi.js, h4-h6-combi.js, h4-h9-combi.js, h5-h10-combi.js, h5-h11-combi.js, h5-h7-combi.js, h5-h8-combi.js); stand: oefenen/HANDLEIDING.md §3
helden/
  index.html              ← Ken je helden: oefenen, snelquiz met ranglijst + oorkonde, klassenduel, docentoverzicht
  helden.js               ← de lijst met helden (portret, naam, ontdekking)
  HANDLEIDING.md          ← helden toevoegen, hoe het spel werkt
denkwerk/
  index.html              ← Denkwerk: uitdaging, natuurkunde met wiskunde (zelfde code als Oefenen, of zonder code)
  formule.js              ← formules van leerlingen lezen, tonen en vergelijken
  uitleg.js               ← wiskundige uitleg per vaardigheid (knop bij elke opgave)
  tekeningen.js           ← tekeningen en verstelbare grafieken bij de uitleg
  opgaven/<thema>.js      ← afgeleide.js, integraal.js, logaritme.js, differentiaalvergelijking.js, complex.js, fourier.js; ook geladen in oefenen/docent.html
  lessen/<thema>.js       ← leerroute bij een thema (introductie, instaptest, lessen, naslag); zelfde zes namen als opgaven/; ook geladen in oefenen/docent.html
  lessen/gereedschap.js   ← hulpfuncties voor de lessen, vóór de lesbestanden laden
  oefenen/<thema>.js      ← extra oefenen aan het einde van een les: sjablonen met wisselende getallen (gereedschap.js eerst laden)
  HANDLEIDING.md          ← opgaven en thema's toevoegen
docent/
  index.html              ← docentendashboard escape rooms + Beklimming + klassenduel Ken je helden;
                            Klassenscherm escape rooms (beamer, thema per room, platen afbeeldingen/sb-<id> en fi-<id>)
  nettest.html            ← test of Firebase werkt op het schoolnetwerk
_sjabloon/                ← startpunt voor een nieuw onderdeel (niet online: map begint met _)
firebase-regels.json      ← beveiligingsregels; na wijziging handmatig in Firebase-console plakken
*.html in de hoofdmap     ← alleen doorverwijzingen vanaf oude adressen (mogen na dit schooljaar weg)
_prive/                   ← privénotities, alleen lokaal (in .gitignore)
verwijderen/              ← overbodige bestanden; Sjoerd gooit deze map zelf weg (in .gitignore)
```

## Afspraken

1. **Elk onderdeel heeft een eigen map.** Paden binnen een onderdeel zijn relatief (`vragen/…`), naar gedeelde code via `../gedeeld/…`, terug naar de start via `../`.
2. **Firebase-config nooit kopiëren.** Laad in de `<head>`: `<script src="../gedeeld/firebase-config.js"></script>` en gebruik `window.FIREBASE_CONFIG` en `window.FIREBASE_V`.
3. **Lijsten staan alleen in `gedeeld/onderdelen.js`.** Startpagina, docent-bekijkmodus en docentendashboard lezen daaruit. Niet opnieuw hardcoderen in een pagina.
4. **Docent-bekijkmodus:** elke pagina ondersteunt `?docent=1` → niets opslaan, geen klok, antwoorden zichtbaar. Laad `../gedeeld/docentmodus.js` als laatste script.
5. **Firebase-data per onderdeel onder een eigen hoofdtak** met de onderdeel-id als naam:
   - `escaperooms/{room}/{les}/{uid}`, `sessies/{room}/{les}`, `escaperooms-lessen/{les}`
   - `beklimming/{les}/meta|spelers|cmd`
   - `oefenen/codes|voortgang|docent` (langdurige leerlingvoortgang — niet verplaatsen!). **Geen leerlingnamen in Firebase:** de koppeling code → naam staat alleen in Sjoerds namenlijst (Excel/CSV), die `oefenen/docent.html` lokaal inleest; de regels weigeren `docent/…/codes/<code>/n` (14 dec 2026)
   - `oefenen/voortgang/<code>/denkwerk`: voortgang van Denkwerk (zelfde code, geen eigen hoofdtak, dus geen extra regels)
   - `helden/scores/{id}` (ranglijst: score + datum, geen naam) en `helden/lessen/{les}/meta|spelers`
   - nieuw onderdeel: `{onderdeel}/{les}/spelers/{uid}` + eigen blok in `firebase-regels.json`
6. **Openbare repository:** leerlinggegevens (namen, codes met voortgang) mogen **nooit** openbaar worden. Antwoorden van oefenmateriaal zijn geen groot probleem (geen toetsen). Privénotities in `_prive/`.
7. **Ids niet hernoemen** (escape room-id's, set-id's, Firebase-paden): daar hangen opgeslagen data en lopende lessen aan.
8. Nederlands in alle teksten; donkere huisstijl (`#0d1117` achtergrond, kaarten `#161b22`). Uitzondering: `oefenen/docent.html` is licht en formeel (achtergrond `#f5f6f8`, kaarten `#fff`, accent `#2b5797`, lettertype Source Sans 3; keuze Sjoerd 29 dec 2026).

## Een nieuw onderdeel toevoegen

| Wat | Stappen |
|---|---|
| Nieuwe escape room | HTML in `escaperooms/` (kopie van een bestaande, met `window.ER_ROOM='<id>'`) + regel in `onderdelen.js → escaperooms` |
| Nieuwe Beklimming-set | `beklimming/vragen/<id>.js` + regel in `onderdelen.js → beklimming.sets` |
| Nieuwe oefenparagraaf | `oefenen/vragen/<id>.js` + `<script src>` in `oefenen/index.html` én `oefenen/docent.html` (boven `gemengd.js`); nieuw hoofdstuk ook een blok `<hoofdstuk>-gemengd` in `NIVEAUS` |
| Heel nieuw onderdeel | kopieer `_sjabloon/` naar `<id>/`, zet `ONDERDEEL='<id>'`, blok in `onderdelen.js → onderdelen`, en (als het opslaat) regels in `firebase-regels.json` + Firebase-console |
