# Werkwijze escape rooms

Afspraken voor elke nieuwe escape room. Keuzes en het waarom: zie `../KEUZES.md`. Mappen en algemene techniek: zie `../STRUCTUUR.md`.
*(Bijgewerkt 6 dec 2026 voor de nieuwe mappenstructuur en tijd + paragrafen op het introductiescherm. Het docentwachtwoord staat in LEESMIJ op OneDrive.)*

## Opleveren

Per escape room:

1. **Website-versie** in `escaperooms/<id>.html` (id in kleine letters met koppeltekens, bijv. `vrije-val`).
2. **Privé, op OneDrive** in `Claude/Aangemaakte documenten Claude/Website/Escape rooms/<klas>/hfdst <nr>/`:
   - `Escape room <klas> H<nr> - <naam>.html` (origineel, zonder live scorebord)
   - `Docentenblad escape room <klas> H<nr> - <naam>.docx` (vertrouwelijk): kerngegevens (speeltijd, hints, live score, controlecode, archief, online link, verhaal), lesverloop, puntentelling, antwoorden met uitwerkingen en marges, aandachtspunten voor de nabespreking.
3. **Docenteninformatie escape rooms.docx** (OneDrive, map Escape rooms) bijwerken: tabel in hoofdstuk 2 (naam, klas en stof, link, kamers), puntentelling in hoofdstuk 5, mappen in hoofdstuk 7 en de datum "bijgewerkt". Sjoerd wil dat dit document altijd actueel is.

## Een nieuwe escape room toevoegen aan de site

1. Kopieer een bestaande escape room in `escaperooms/` als basis (bouw altijd voort op de versie in de GitHub-map: die bevat de koppeling met `live.js` en `docentmodus.js`).
2. Zet in de `<head>`: `<script src="../gedeeld/firebase-config.js"></script>` en `<script src="../gedeeld/onderdelen.js"></script>`
3. Onderaan, na het hoofdscript:
   ```html
   <script src="../gedeeld/docentmodus.js"></script>
   <script>window.ER_ROOM='<id>'</script>
   <script type="module" src="live.js"></script>
   ```
4. Voeg één regel toe in `gedeeld/onderdelen.js → escaperooms` (id, naam, niveau, onderwerp, icoon, **duur in seconden**, **paragrafen**). De startpagina, de docent-bekijkmodus en de keuzelijst in het docentendashboard nemen hem dan automatisch over.
   - `paragrafen`: lijst met de Polaris-paragrafen die in de room terugkomen, met titel zoals in `oefenen/vragen/` (bijv. `'§8.1 Energieomzettingen'`).
   - `live.js` zet **geplande tijd** (uit `duur`) en **paragrafen** automatisch bovenaan het introductiescherm (`#ovStart`). Niet zelf in de HTML zetten. Laad daarvoor in de `<head>` ook `<script src="../gedeeld/onderdelen.js"></script>`.
   - Noemt het verhaal in de HTML de speeltijd ("Jullie hebben 40 minuten")? Laat die gelijk lopen met `duur`.
5. **Schilderstijl (9 dec 2026):** zet `data-room="<id>"` op de `<html>`-tag en als laatste regel in de `<head>` `<link rel="stylesheet" href="schilderij.css">`. Lever een schilderij aan als `afbeeldingen/er-<id>-1600.webp` en `-900.webp` (16:9, webp kwaliteit ~80) en zet twee regels voor dat id in `escaperooms/schilderij.css` (bovenaan, ook in het @media-blok). De stylesheet maakt de kopbalk, tabbladen, knoppen en opdrachtvakken doorschijnend; de eigen tekening (gang, achtbaan, windpark, sterrenwacht) blijft.
6. **Klassenscherm (17 dec 2026):** lever twee extra schilderijen aan: `afbeeldingen/sb-<id>-1600/900.webp` (scorebord, rustig midden en bovenkant) en `afbeeldingen/fi-<id>-1600/900.webp` (finale, **zelfde beeldopbouw** als sb, want hij vloeit erin over). Zonder deze platen gebruikt het klassenscherm `er-<id>`. Thema-opmaak van de race staat in `docent/index.html` (`#ks[data-thema=<id>]`); zonder eigen blok krijgt een nieuwe room nog geen race-tekening, voeg dan een blok toe (kopie van een bestaand thema).
7. Testen (zie onder) → Sjoerd publiceert met GitHub Desktop.

## Wat de escape room zelf moet leveren (koppeling met live.js en docentmodus.js)

- Startscherm met veld **Lescode** en knop **Inloggen** (`startb`) die `window.__LIVE.join(team, lescode)` aanroept (zonder `window.__LIVE`: melding, niet starten).
- `window.__ER()` → `{les, team, start, end, hints, wrong, solved, total, doors, ndoors, score, tampered, pen, limit, locked, joined}`
- `window.__ERC` → `{join(t,l), begin(startLocal), lock(reden), reset(), preview()}`. `preview()`: `S=fresh();S.team='Docent';S.start=Date.now();S.room=0;`, overlays sluiten (ovStart, ovIntro, ovEnd, video pauzeren), render, tick.
- `window.__ERshow(id)` (antwoord als tekst) en `window.__ERq(id)` (vraagobject, voor de hint).
- `save` begint met `if(window.__PREVIEW)return;` · `const fin=window.__PREVIEW||allRooms();` · `if(!window.__PREVIEW&&S.cool[id]>now)` (geen blokkade in bekijkmodus).
- In `check()` en bij hints: niets doen als `S.locked`.
- In `score()`: `const real=S.start?((S.end||(S.locked?S.start+LIMIT*1000:Date.now()))-S.start)/1000:null;`
- In boot: `if(S.start&&!S.les)S=fresh();if(S.joined&&!S.start){render();tick();setInterval(tick,1000);return}`
- Docentpaneel: `$('pinb').onclick=async()=>{ if(!(window.__pwOk&&await window.__pwOk($('pin').value))){$('pin').value='';return} … };`
- Elk `<article>` in `#room` bevat `<p class="msg" id="m<id>">` (daar zet docentmodus.js de antwoordknop onder).

## Lesverloop met sessies (zit in live.js en docent/index.html)

- Docent maakt in het docentendashboard een lescode → `escaperooms-lessen/<les>` en `sessies/<room>/<les>` (state `lobby`).
- Teams vullen teamnaam + lescode in → wachtscherm ("x teams ingelogd"). Onbekende of afgelopen lescode = geweigerd.
- Docent klikt Start → `running`, start = servertijd + 4 s (aftellen 3-2-1), alle klokken synchroon.
- Tijd op (of eigen klok op door hint-strafminuten) of docent klikt Nu beëindigen → team afgesloten, eindscherm met eindscore en bemoedigende woorden. Geen tijdbonus als een team niet ontsnapt is.
- Dashboard: "De tijd is om!" en na 5 s het podium (3 → 2 → 1, confetti voor nr. 1). Lescode daarna gesloten.
- Volgende les op hetzelfde apparaat: na 20 min na afloop start de escape room vanzelf opnieuw met het startscherm. Ingelogd maar nooit gestart en de lescode is gesloten → ook direct terug naar het startscherm. Binnen die 20 min: knop *Nieuwe escape room starten op dit apparaat* (2× klikken) op het eindscherm.
- Starten/stoppen alleen op het apparaat dat de lescode maakte. Herladen tijdens het spel kan; laatkomers mogen meedoen zolang de tijd loopt.
- Firebase: teams schrijven naar `escaperooms/<room>/<les>/<uid>`, alleen de velden uit `firebase-regels.json` (score ≤ 2000), tot 2 minuten na het einde.

## Standaardopzet

- **Lesuur van 50 min:** 40 min op de klok, 4 hints (elk +2 min), fout antwoord = 20 s blokkade.
- **Kortere variant:** 5 min intro + 30 min op de klok, ca. 10 opdrachten, 3 hints van +1 min, tijdbonus max. 150.
- **Hoeveelheid werk:** ca. 16–17 opdrachten in 40 minuten (1,5 × de oorspronkelijke inschatting). Schat de tijd per opdracht ongeveer een derde korter in dan je denkt, maar reken extra tijd bij opzoeken in BiNaS.
- **Opbouw:** kamers per paragraaf, daarna een eindopdracht die gegevens uit de kamers combineert. Opdrachten die op elkaar voortbouwen onder elkaar als Stap 1, 2, … Techniek: geef de opdracht `wide:1,stap:n` (zie black-out.html en roodverschuiving.html).
- **Puntentelling:** 50 per opdracht, +25 als in één keer goed, 100 − 25 per hint, 5 per minuut binnen de tijd (echte speeltijd, alleen bij ontsnappen). Vermeld het juiste maximum in escape room, docentenblad en Word-overzicht.
- **Live score** rechtsboven naast klok en hints (inclusief aflopende tijdbonus).
- **Na afronden:** eindscherm blijft terugkomen (tot 20 min nadat de klok op 0 had moeten staan; daarna wist `live.js` de lokale stand en staat het startscherm met lescode weer klaar voor de volgende les, `NA_AFLOOP` in `live.js`; 8 dec 2026), vaste balk met eindscore, controlecode (bij teamnaam + score), eindscore in archief op het apparaat, aangepaste opgeslagen gegevens worden gemarkeerd.
- **Docentpaneel** in elke escape room met het (gedeelde) docentwachtwoord: antwoorden, tussenstand, archief, controlecode nakijken, voortgang wissen.
- **BiNaS (7e editie):** leerlingen zoeken gegevens zelf op, alleen de tabel noemen. Controleer waarden en tabelnummers in `Claude/BiNaS/Binas-7e-editie.pdf` (OneDrive, gescand). Tabel 25A = atoommassa's inclusief elektronen. Alleen gegevens die niet (nauwkeurig genoeg) in BiNaS staan zelf geven.
- **Introductievideo** optioneel (~40 s MP4, ingebouwd in de HTML).

## Testen

1. Bekijkmodus (`?docent=1`): alle kamers open, alle antwoorden zichtbaar en zonder "niet beschikbaar".
2. Met een nepteam: lescode maken in het docentendashboard, inloggen, starten, opdracht oplossen, beëindigen, podium. Daarna lokale voortgang wissen.
3. `docent/nettest.html` als je twijfelt aan de verbinding.

## Overzicht

| Klas | Stof | Naam | id | Speeltijd | Ervaring |
|---|---|---|---|---|---|
| H4 | H5 Radioactiviteit §5.1–5.5 | Lab Lockdown | `lab-lockdown` | 40 min | Klaar in de helft van de tijd; blijft zo |
| V5 | H8 Energie §8.1–8.3 | De Vrije Val | `vrije-val` | 40 min | |
| V6 | H14 Astrofysica §14.1–14.2 | Roodverschuiving | `roodverschuiving` | 30 min (max. 1000 punten) | Eerst 25 min: met 10 opdrachten en BiNaS was niemand op tijd klaar; op 6 dec 2026 naar 30 min |
| V5 | H8 Energie §8.1–8.5, nadruk §8.4–8.5 | Black-out | `black-out` | 30 min, 11 opdrachten, 3 hints van +1 min (max. 1075 punten) | Nieuw (6 dec 2026); BiNaS tabel 28B (stookwaarden) |

## Vervallen (niet terugbrengen)

- Scores via Microsoft Forms + Excel → live scorebord met Firebase.
- Eigen Firebase-module per escape room → `live.js` (4 dec 2026).
- Pincode per escape room → één docentwachtwoord via `docentmodus.js` (5 dec 2026).
- Websitebestanden op OneDrive → alleen de GitHub-map (5 dec 2026).
- Alles plat in de hoofdmap → mappen per onderdeel (6 dec 2026).
