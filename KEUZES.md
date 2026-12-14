# Keuzes en wensen – storchart.github.io

Bewuste keuzes van Sjoerd en wensen die nog openstaan. **Lees dit vóór je iets verandert:** wat hier staat is geen toeval maar een besluit. Wil je ervan afwijken, leg het dan eerst aan Sjoerd voor.
Hoe je iets bouwt staat in de handleidingen per onderdeel (zie onderaan). Privénotities staan in `_prive/` (niet op GitHub).

*Samengesteld op 6 dec 2026 uit de projecten Escape Room, Individueel oefenen en Bergbeklimmen.*

---

## Algemeen

- **Doelgroep en doel.** Lesmateriaal natuurkunde voor H4, V5 en V6 (Walburg College).
- **Vier onderdelen, meer volgen:** Escape rooms, De Beklimming, Individueel oefenen, Ken je helden (sinds 7 dec 2026).
- **Escape rooms en De Beklimming alleen in de les**, altijd met een lescode uit het docentendashboard. Leerlingen kunnen ze nooit alleen spelen. Individueel oefenen is wél zelfstandig (persoonlijke code).
- **Labels op de site:** niveau, hoofdstuk en onderwerp, bijv. *"HAVO · Hoofdstuk 5 – Ioniserende straling: Lab Lockdown"*. Achter de tegel "De Beklimming" heet een set naar de stof (*"VWO · Hoofdstuk 8 – Arbeid en energie"*), niet nog eens "Beklimming".
- **Eén docentwachtwoord voor alles** (escape rooms, Beklimming, Oefenen-bekijkmodus), alleen in te voeren **op de leerlingsite** (startpagina › Docent). Geen aparte docentensite. In de code staat alleen de SHA-256-hash (`gedeeld/docentmodus.js`). Uitzondering: het dashboard van Individueel oefenen heeft bewust een eigen wachtwoord (daarmee worden de leerlingnamen versleuteld).
- **Docent-bekijkmodus** (`?docent=1`): alles open, alle antwoorden zichtbaar, geen klok, niets opgeslagen of verstuurd. Elk nieuw onderdeel moet dit ondersteunen.
- **Openbaar vs. privé (6 dec 2026).** De repository is openbaar. **Leerlinggegevens mogen nooit openbaar worden** (AVG): geen namen, codes met voortgang of andere leerlingdata in deze map. Antwoorden en het docentwachtwoord van het oefenmateriaal zijn géén groot probleem: het is oefenmateriaal, geen toetsen. Netjes houden mag (docentenbladen en Docenteninformatie escape rooms.docx staan op OneDrive: `Claude/Aangemaakte documenten Claude/Website/`), maar het is geen harde eis.
- **Geen dubbele kopieën:** de GitHub-map is de enige werkversie van de websitebestanden (besloten 5 dec 2026).
- **Publiceren:** Claude zet bestanden in de map; Sjoerd doet zelf Commit + Push in GitHub Desktop. Claude pusht niet. Gewijzigde `firebase-regels.json` plakt Sjoerd zelf in de Firebase-console.
- **Mappen per onderdeel** (6 dec 2026); oude adressen in de hoofdmap blijven als doorverwijzing bestaan.
- **Opmaak (8 dec 2026): geschilderde kinderboekstijl.** Startpagina = geschilderde nachtlucht (maan, Saturnus) en landschap (telescoop, boeken, lantaarn) met de titel in het lettertype Andika en vier sterk doorschijnende matglazen kaarten (2 × 2, geen felle kleuren, witte tekst), elk met een geschilderde illustratie (deur, berg, bliksempot, Einstein). Tekst is echte HTML, niet ingebakken. **Geen emoji/symbolen bij onderdelen** (niet in titels, tabbladen, menukaarten); illustraties op de kaarten horen wél bij het ontwerp. `icoon` in `onderdelen.js` en `ic` in Oefenen blijven staan maar worden niet getoond. Emoji binnen de spellen zelf zijn nog niet aangepast.
- - **Kleur en fade (9 dec 2026):** vakken blijven grijs/doorschijnend, maar met een **fade** (verloop van iets dekkender linksboven naar doorschijnend rechtsonder), op de hele site. De blokken *Herhaal vandaag* en *Ga verder* in Oefenen hebben de zachte kleur **#D98276** (rand, knop en lichte tint) i.p.v. fel blauw/groen.
- - **Potloodschets (9 dec 2026):** alle klikbare vakken (grijs en #D98276) houden kleur en felheid, maar krijgen een geschetste potloodrand en lichte arcering die bij de schilderijen past: voorpagina, Oefenen en escape rooms. Bestanden: afbeeldingen/potlood-rand.png, potlood-rand-roze.png, potlood-arcering.webp (via border-image en een extra achtergrondlaag).
**Achtergrond per hoofdstuk in Oefenen (8 dec 2026):** elektriciteit-schilderij (lamp, accu, schakelaar) achter de paragraaf-, set- en vraagschermen van HAVO H2. HAVO H9 Elektriciteit 2 heeft het schilderij met huis, zonnepanelen, laadpaal, windmolens en stuwdam (`oefenen-energietransitie`). **Knoppen daarop van sterk doorschijnend matglas (± 20 % wit, wazig) met witte tekst, geen felle kleuren** (ook op de hoofdstukpagina; Sjoerd wilde ze 'echt veel doorzichtiger' dan lichtgrijs). VWO H14 Astrofysica heeft het schilderij met telescoop, sterrenstelsel en prisma (`oefenen-astrofysica`). Alle andere schermen van Oefenen (inloggen, niveau- en hoofdstukkeuze, hoofdstukken zonder eigen schilderij) hebben de overzichtsplaat met alle onderwerpen (`oefenen-algemeen`). HAVO H3 Kracht en beweging heeft het schilderij met Newton-wieg, katrol, blok op helling en veer (`oefenen-kracht`); VWO 4 H3 Kracht en beweging gebruikt hetzelfde schilderij (14 dec 2026). HAVO H5 Radioactiviteit heeft het schilderij met de gloeiende kluis en de kerncentrale (`oefenen-radioactiviteit`). VWO H9 Elektrische velden heeft het schilderij met Van de Graaff, condensatorplaten en voltmeter (`oefenen-velden`). Algemene vaardigheden (havo en vwo) heeft het schilderij met het bureau, grafiekpapier, rekenmachine en passer (`oefenen-vaardigheden`). VWO H8 Energie heeft de achtbaan (`oefenen-energie`, met extra donker waas omdat het druk is). HAVO 5 H10 Straling en het menselijk lichaam heeft het schilderij van Sjoerd met röntgenschermen, CT-scanner en α/β/γ/X (`oefenen-straling`, ook met extra donker waas). VWO 5 H10 Magnetische velden heeft het schilderij van Sjoerd met de jongen bij de spoel, het kompas en het ijzervijlsel (`oefenen-magnetisme`, 9 dec 2026). VWO 5 H11 Atoomfysica heeft het schilderij van Sjoerd met het kind met cape, het atoom, de planckkrommen en het lijnenspectrum (`oefenen-atoomfysica`, 9 dec 2026). VWO 5 H12 Medische beeldvorming gebruikt hetzelfde schilderij als havo H10 (`oefenen-straling`, 14 dec 2026). VWO 4 H2 Elektriciteit heeft het schilderij van Sjoerd met het kind met cape, een serie- en een parallelschakeling met lampjes en een gloeiende weerstand (`oefenen-schakelingen`, 9 dec 2026). Op de startpagina hebben de submenu's een eigen schilderij over het hele scherm: escape rooms = stenen deur met slot (`escaperooms`), De Beklimming = berg met bordjes langs het pad (`beklimming`). De escape rooms zelf (9 dec 2026): elk een eigen schilderij over het hele scherm (Lab Lockdown = loden kluisdeur, De Vrije Val = kermis met vrijevaltoren, Black-out = kind met zaklamp bij schakelkast, Roodverschuiving = sterrenwacht met spectrum) via `escaperooms/schilderij.css`; kopbalk, tabbladen en knoppen doorschijnend glas, opdrachtvakken donker matglas, titel in Andika/goud. De eigen voortgangstekening van elke room, spelregels en scorebord zijn ongewijzigd. HAVO H2 heeft een eigen hoofdstukpagina in schilderstijl (ontwerp Sjoerd): eigen achtergrond (jongen met cape, maan, lamp en batterij), titel 'HAVO 4 / Hoofdstuk 2 – Elektriciteit' in goud, en een geschilderde illustratie per paragraafknop (`BLOKPLAATJES`, `afbeeldingen/blok-<sleutel>.webp`). Toevoegen: `ACHTERGRONDEN` in `oefenen/index.html`. Het wip-schilderij (kind op boeken tegen rots, `afbeeldingen/voorpagina-*.webp`) wordt nu niet gebruikt; kandidaat voor Kracht en beweging.
- **Inhoud** komt uit Polaris (OneDrive `Claude/Boeken/Documenten Polaris/`) en BiNaS 7e editie.

## Escape rooms

- **Live sessie:** alle teams loggen eerst in (teamnaam + lescode) en wachten; de docent start de klok voor iedereen tegelijk. Tijd op → toegang dicht, eindscherm met eindscore en **bemoedigende woorden**. Dashboard toont daarna een **podium** (nr. 1 bovenaan met confetti, nr. 2 en 3 in de spotlights).
- **Eindscherm na afloop (8 dec 2026):** blijft tijdens de les terugkomen (ook na herladen), maar **20 minuten nadat de klok op 0 had moeten staan** begint het apparaat vanzelf opnieuw met het startscherm, zodat een volgende les niet blijft hangen op "De tijd is om!". Scores staan dan al in Firebase/dashboard.
- **Score om groepen te vergelijken:** sneller, minder hints en minder fouten = meer punten. 50 per opdracht, +25 als in één keer goed, 100 − 25 per hint, 5 per minuut over (alleen bij ontsnappen).
- **Lesuur van 50 min:** 40 min op de klok, 4 hints (+2 min per hint), fout antwoord = 20 s blokkade. Kortere variant: 5 min intro + 30 min spelen, ca. 10 opdrachten, 3 hints van +1 min.
- **Hoeveelheid werk (bijgesteld 2 dec):** Lab Lockdown was in de helft van de tijd klaar → vanaf nu **1,5 × zoveel werk** (ca. 16–17 opdrachten in 40 min). Lab Lockdown zelf blijft zoals hij is.
- **BiNaS opzoeken (standaard):** gegevens die in BiNaS staan zoeken leerlingen zelf op; noem alleen de tabel. Reken daar extra tijd voor (Roodverschuiving: 10 opdrachten met opzoeken in 25 min was te krap). Let op: tabel 25A geeft atoommassa's **inclusief elektronen**.
- **Opbouw:** kamers per paragraaf, daarna een eindopdracht die gegevens uit de kamers combineert. Opdrachten die op elkaar voortbouwen **onder elkaar** als Stap 1, 2, … (niet naast elkaar).
- **Introductiescherm** toont de geplande tijd en de Polaris-paragrafen die in de room terugkomen (6 dec 2026; gegevens in `gedeeld/onderdelen.js`).
- Optioneel een **introductievideo** (~40 s, gemaakt met een andere AI-tool).
- Per escape room een **docentenblad (Word)** op OneDrive, en het overzicht *Docenteninformatie escape rooms.docx* moet **altijd actueel** blijven.

## De Beklimming

- Klassikaal oefenspel voor in de les, 30 min standaard, vijf kampen (Basiskamp → Top) met oplopende punten; **strafpunten** bij fout.
- Volgend niveau na **3 goed op rij**; vraagtypen o.a. meerkeuze, rekenen en "bepaal"-vragen (aflezen uit diagram).
- Speelvorm teams (één laptop per team) of solo; de docent volgt alles live in het dashboard.

## Individueel oefenen

- **Hoofddoel: leerlingen met een achterstand of die moeite hebben met natuurkunde.** Goede/gemiddelde leerlingen hebben genoeg aan les en boek. Alle keuzes (hulp, pauzes, feedback) volgen hieruit.
- Leerling logt in met een **persoonlijke code**, komt later terug en gaat verder waar hij was. Docent volgt **over dagen en weken** (niet per minuut).
- **De site kijkt alles zelf na; nog geen open vragen.** Open "leg uit"-vragen komen er met **zelf nakijken** (zie wensen).
- Na inloggen **niveaukeuze HAVO/VWO**; elke leerling ziet al het oefenmateriaal; **alle paragrafen zijn meteen open**.
- **Per paragraaf vier sets:** Theorie · Rekenen – basis · Leg uit (meerkeuze/tweetraps) · Rekenen – gevorderd. **5 op rij goed** → aanmoedigen naar de volgende set.
- **Theorie: 3 fout → 4 minuten pauze** om het boek te bestuderen (niet bij herhaalvragen en Gemengd oefenen).
- **Voorbeeldsommen (8 dec 2026):** bij Rekenen – basis en Rekenen – gevorderd kan de leerling **optioneel** een voorbeeldsom bekijken: eerst alleen de som, na een klik het antwoord met de uitwerking (zelfde type, andere getallen). De eerste keer in zo'n set wordt het aangeboden (*Voorbeeldsom bekijken* / *Meteen oefenen*); daarna staat er een knop bij elke som. Telt niet mee voor goed/fout. Niet bij herhaalvragen, Gemengd oefenen en de toets.
- **Herhalen: "beheerst" → "stevig beheerst" (8 dec 2026, successive relearning).** Na 5 op rij is een set *beheerst* en gaat de volgende set open (zoals eerder). Op een **latere dag** komen er 2 herhaalvragen uit die set: beide goed → *stevig beheerst*; daarna komt de set na **7** en na **21 dagen** nog eens terug. Eén fout → morgen nog eens; beide fout → *herhaling nodig* (3 op rij goed halen, daarna weer bevestigen op een latere dag). Knop **Herhaal vandaag** in het menu (alle paragrafen, max. 5 sets = 10 vragen per keer); bij het openen van een paragraaf eerst de herhaalvragen van die paragraaf. Sets die vóór 8 dec al beheerst waren, blijven beheerst en komen één keer ter controle terug.
- **Gemengd oefenen (8 dec 2026):** per hoofdstuk een blok tussen de laatste paragraaf en de toets. Theorie, Leg uit en Rekenen – gevorderd uit **alle paragrafen afwisselend**, mét feedback, uitwerkingen, hints en vergelijkbare vraag. **10 op rij** goed → felicitatie, daarna kan de leerling doorgaan. Geen leespauze, geen voorbeeldsommen.
- **Formules die het boek bij de opgave geeft (14 dec 2026):** geeft Polaris een formule (of constante zoals γ) in de tekst van een opgave, dan staat die formule ook in de oefenvraag. Vaste keuze voor alle hoofdstukken.
- **Formules die niet in de theorie staan (9 dec 2026):** staat een formule alleen in de opgaven en niet in de theorietekst van het boek, dan geeft de vraag de formule (alleen in het rekenwerk, niet in Theorie). BiNaS-waarden zoekt de leerling wel zelf op; de vraag noemt dan alleen de tabel.
- **Rekenvraag fout** → uitwerking + een **"vergelijkbare vraag"** (nooit "dezelfde vraag") met andere getallen. Significante cijfers worden gegeven, marge 2 %, eenheid kiezen uit 4 wisselende opties.
- **"Heel hoofdstuk" = oefentoets (8 dec 2026):** gemengde reeks van **± 25 punten**, punten per vraag zoals in de echte toetsen (Polaris-correctievoorschriften: denkstappen samengevoegd), niet per denkstap zoals in de werkbladen. Tijdsindicatie **25 punten per uur** (≈ 60 min); de klok start als de leerling start en is **alleen een indicatie** (bij 0 oranje, doorwerken mag). Punten alleen bij een helemaal goed antwoord. Aan het eind punten per paragraaf, gebruikte tijd en alle uitwerkingen.
- **Bijspijkerplan (8 dec 2026):** de docent kiest via een geleid menu: HAVO/VWO → hoofdstuk → per paragraaf hele paragraaf of losse sets, Gemengd oefenen en de oefentoets (meerdere hoofdstukken mogelijk). Daarna **voor wie**: één of meer leerlingen tegelijk (knop *📌 Bijspijkerplan* in de balk of bij een leerling). Gekozen sets staan voor die leerling **meteen open**. Leerling ziet het plan per hoofdstuk bovenaan het menu.
- **Nooit "examenniveau" of "examen"** in teksten voor leerlingen of in het dashboard.
- **Algemene vaardigheden** als aparte sets; havo-versie zonder sos-cas-toa en zonder "rechte lijn maken".
- **Dashboard:** alle VWO- en HAVO-leerlingen erin, nooit-actieve leerlingen verbergen, klas verwijderen kan, voortgang wissen kan **alleen per leerling** (code, bijspijkerplan, meldingen en uitgezette sets blijven; besloten 6 dec 2026), **actieve minuten per dag** per leerling (echt bezig, niet alleen laptop open).
- **Stoppen-knop** met overzicht: tijd vandaag en recente dagen, waar de leerling gegroeid is, waar hij op moet letten, en aanmoediging om terug te komen.
- **Stofkeuzes per hoofdstuk:** zie `oefenen/HANDLEIDING.md` (bijv. H14 zonder magnitudes; H5 alleen hele halveringstijden, geen geigerteller; H10: BiNaS-waarden zelf opzoeken, mAs-getal eruit; V5 H10: formules die alleen in de opgaven staan alleen in het rekenwerk, met de formule in de vraag; V5 H11: I = σT⁴ en Eₙ = −13,6/n² alleen in gevorderd met de formule in de vraag, tralieformule eruit, energieniveauschema's zowel zoals in het boek als zoals in BiNaS 21A; VWO 4 H2: e en ρ zelf opzoeken, capaciteit en kWh alleen in het rekenwerk met uitleg in de vraag, P = I²R alleen in gevorderd met de formule in de vraag, geleidbaarheid en driftsnelheid eruit; VWO 4 H1 Beweging: route via <i>v</i><sub>gem</sub> = (<i>v</i><sub>begin</sub> + <i>v</i><sub>eind</sub>)/2, <i>s</i> = ½<i>at</i>² alleen in gevorderd met de formule in de vraag, raaklijnen getekend in de figuur, Pythagoras voor snelheden eruit; VWO 4 H3 Kracht en beweging: luchtweerstand met ½ρC<sub>w</sub>Av², ρ<sub>lucht</sub> en g<sub>maan</sub> in gevorderd zelf opzoeken, opwaartse kracht alleen in de toets met formule, Rekenen – gevorderd net wat lastiger dan havo; VWO 5 H12 Medische beeldvorming: gebouwd uit havo H10 met MRI erbij, f = γB en ΔE = γhB met γ in de vraag, spoelformule en mAs eruit, halveringen met log in gevorderd, Rekenen – gevorderd net wat lastiger dan havo).

## Ken je helden

- **Snelquiz (gekozen 6 dec 2026):** portret tonen, leerling kiest de naam én de ontdekking uit telkens 4 opties. 60 seconden. 50 punten per goed onderdeel; beide goed = reeks, met reeksbonus 25/50/75/100.
- **Drie onderdelen op het beginscherm (7 dec 2026):** *Oefenen* (rustig alle helden bekijken: portret, naam, ontdekking; antwoorden verbergen om jezelf te overhoren), *Spelen* (zelfstandig, zonder naam) en *Klassenduel* (docent maakt lescode in het dashboard, start rondes; iedereen krijgt dezelfde portretten; bijnaam; podium na afloop).
- **Ranglijst op het beginscherm: alleen punten, aantal goed en datum, géén naam** (7 dec 2026). Elke gespeelde ronde telt mee; top 20.
- **Winnen = nieuwe nummer 1 van de ranglijst:** groot in beeld, met een oorkonde (PNG) om te downloaden. De naam typt de leerling alleen op de oorkonde (niet opgeslagen). Oorkonde laten zien aan de docent = eervolle plek in de klas. Controle: de docent vergelijkt de controlecode op de oorkonde met de ranglijst in de docent-bekijkmodus (codes alleen daar zichtbaar).
- **Eén set van 23 helden** (incl. Curie, Meitner, Noether en Huygens, Lorentz, Kamerlingh Onnes). Ontdekkingen staan op de knoppen zonder de naam weg te geven (dus niet "wet van Ohm"). Per held is de eenheid al vastgelegd voor een eventuele moeilijke set.
- **Portretten** van Wikimedia Commons (publiek domein), rechtstreeks gelinkt (niet in de repository).
- Na een fout antwoord: juiste naam + ontdekking + één zin uitleg; aan het eind een lijstje "Deze helden ken je nog niet goed".

---

## Openstaande wensen en punten

| Onderdeel | Wat | Stand |
|---|---|---|
| Escape rooms | Roodverschuiving: Dopplerspectrograaf-opdrachten als **Stap 1–4 onder elkaar** zetten (i.p.v. naast elkaar). | Nog niet gedaan. (Speeltijd 30 min en max. 1000 punten zijn op 6 dec 2026 doorgevoerd.) |
| Oefenen | **Open "leg uit"-vragen met zelf nakijken:** leerling schrijft eerst zelf een uitleg, ziet dan het modelantwoord met 2–3 punten waaraan het moet voldoen, vinkt zelf aan welke hij had, daarna een vergelijkbare meerkeuzevraag als controle. Optioneel: docent leest steekproefsgewijs mee in het dashboard. (Afgevallen: nakijken door AI vanwege AVG/kosten/foute feedback; alles zelf nakijken als docent vanwege tijd.) | Voorkeur van Sjoerd; nog niet gebouwd. Eerst kiezen voor welke sets/paragrafen. |
| Alle | AVG / beveiliging: verbeterpunten voor docentendashboard en De Beklimming. | **Geparkeerd** door Sjoerd (6 dec 2026); niet zelf oppakken. Notities in `_prive/AVG-en-beveiliging.md`. |
| Alle | **Nieuwe opmaak zonder 'AI-uitstraling'** (minder emoji, eigen karakter). Museumstijl (donker, perkament, messing, schreefletter, zalen) is op 8 dec 2026 bekeken en **afgewezen**; Sjoerd zoekt zelf verder naar alternatieven. 8 dec 2026: eerste stap gezet (voorpagina-afbeelding, symbolen bij onderdelen weg). | Bezig; verdere opmaak volgt van Sjoerd. |
| Ken je helden | Moeilijke set (bijv. eenheid als extra vraag of hint), eventueel ranglijst per maand/klas. | Nog niet besloten. |
| Oefenen | Meer hoofdstukken toevoegen (volgens `oefenen/HANDLEIDING.md`). | Doorlopend. |

## Handleidingen per onderdeel

- `STRUCTUUR.md`: mappen en technische afspraken voor de hele site
- `escaperooms/WERKWIJZE.md`: een nieuwe escape room maken
- `oefenen/HANDLEIDING.md`: een nieuw hoofdstuk toevoegen aan Individueel oefenen
- `helden/HANDLEIDING.md`: Ken je helden
