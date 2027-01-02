# Die acht Teams ins Spiel übernehmen

Anleitung für die Koordination (#19, #29). Am Spielcode ist dafür noch nichts geändert, alles wurde nur in einer Kopie ausprobiert.

**Stand:** 02.01.2027, `main` `6addac5`. Die Kader hat der Nutzer fürs Erste bestätigt.

## Einbauen

1. `docs/welt/teams/werte/kader_spiel.js` als `js/kader.js` kopieren (48 KB).
2. In `index.html` direkt nach `js/laufbahn.js` einbinden.
3. In `tests/teams.js` die Schleife über alle Kombinationen anpassen: Teams mit `frei` nur mit sich selbst prüfen. Sonst ergibt Offense von A mit Defense von B 42 oder 44 Spieler.

   ```js
   if(!TEAMS_O[o].eigen&&!TEAMS_D[d].eigen&&(o==d||!TEAMS_O[o].frei&&!TEAMS_D[d].frei))try{
   ```

Damit stehen die acht Teams in allen Teamlisten, als `liga_falken`, `liga_rammer` und so weiter. Playbook und Trainer bringen sie über `buch` selbst mit: Spielt der Gegner Goldmacher, ruft Professor Quill die Spielzüge.

**In der Kopie geprüft:** Mit diesen drei Schritten laufen alle Tests aus `tests/alle.sh` durch. Das Anmelden dauert rund 16 ms.

## Was ich dazu vorschlage

- **Eine Auswahl statt zwei.** Bisher wählt man Offense und Defense getrennt. Für die Liga reicht „Dein Team“ und „Gegner“.
- **Die Ligateams zuerst, als Voreinstellung.** Zum Beispiel Garde-Falken gegen Rammböcke.
- **Die Testteams behalten, aber ausblenden.** `falken`, `liga`, `stars_kraft` und die anderen braucht es weiter für Tests und Messungen. In der Auswahl verwirren sie, weil es dann zwei Falken gibt.
- **Spruch und Stil des Trainers** beim Spielstart auch zeigen, wenn „Wie das Team“ eingestellt ist.
- **Spitznamen** stehen in `kader[id].spitz`. Auf dem Trikot steht der Name, der Spitzname passt ins Spielerprofil.

## Wenn sich die Kader ändern

```
node docs/welt/teams/werte/werte.js mauer      # für jedes geänderte Profil
node docs/welt/teams/werte/uebernahme.js
node docs/welt/teams/werte/liga.js 120 fest    # misst genau diese Werte
```

Danach `kader_spiel.js` wieder nach `js/kader.js` kopieren.
