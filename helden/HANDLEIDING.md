# Ken je helden – handleiding

Snelquiz: portret → kies naam + ontdekking (4 opties elk), 60 seconden, reeksbonus.

## Bestanden
- `index.html` – beginscherm met Oefenen (alle helden bekijken/overhoren), Spelen (ranglijst zonder naam; nieuwe nummer 1 → oorkonde), Klassenduel (lescode). Docent-bekijkmodus (`?docent=1`): ranglijst mét controlecodes, overzicht van alle helden, proefspelen zonder opslaan.
- `helden.js` – de lijst met helden. Hier voeg je helden toe.
- Klassenduel bedienen: `docent/` › tab **Ken je helden** (lescode maken, ronde starten/stoppen, nieuwe ronde, podium).

## Een held toevoegen
1. Zoek het portret op Wikimedia Commons; alleen publiek domein of vrije licentie. Neem de bestandsnaam (zonder `File:`).
2. Voeg een regel toe aan `helden.js` met een nieuwe, vaste `id` (nooit hernoemen).
3. `ontdekking` kort houden (past op een knop) en de naam niet weggeven (niet "wet van Ohm", wel "U = I · R").
4. Minimaal 7 helden nodig (1 goed + 3 + 3 afleiders).

## Score
50 per goede naam, 50 per goede ontdekking. Beide goed: reeks +1 en bonus 25 × (reeks − 1), max. 100. Fout: reeks naar 0. Maximum in Firebase-regels: 5000.

## Firebase
- `helden/scores/{id}`: score, goed, datum, uid (anoniem). Elke gespeelde ronde, geen naam. Controlecode op de oorkonde = laatste 6 tekens van {id}. Een item kan niet worden overschreven.
- `helden/lessen/{les}/meta`: owner, status (wacht/loopt/klaar), duur (s), ronde, startAt.
- `helden/lessen/{les}/spelers/{uid}`: naam, score, goed, fout, reeks, ronde, klaar.
- In een klassenduel krijgt iedereen dezelfde volgorde (willekeur met zaadje lescode + ronde).
