# Rasenschlacht

**American Football im Dampfzeitalter.**

Im Königreich Kesselmark hat alles seine Ordnung: Jeder Antrag braucht einen Stempel, jeder Stempel einen Antrag. Nur auf dem Rasen geht es anders zu. Dort treten acht Bezirke gegeneinander an, mit Menschen, Orks, Elfen und Zwergen, viel Dampf und noch mehr Schnurrbärten.

Rasenschlacht ist ein Footballspiel für den Browser:

- **Offense und Defense** mit Formationen, Spielzügen und Deckungen
- **Ganze Spiele** mit Vierteln und Spieluhr oder ein schneller **Two-Minute Drill**
- **Special Teams:** Kickoff, Punt, Field Goal und Extrapunkt
- **Spieler mit eigenen Werten und Skills**, die im Lauf des Spiels ermüden
- **Eigene Teams** als Tabelle exportieren und laden

Das Spiel ist in Entwicklung. Werte und Regeln können sich noch ändern.
# Rasenschlacht Live

| Datei | Inhalt |
|---|---|
| js/schnittstelle.js | Verbindung zwischen Spiellogik und Anzeige: `BILD`, `say`, `render` |
| js/daten.js | Spieler, Teams, Formationen, Spielzüge, Deckungen |
| js/playbook.js | Playbooks der Teams: wer welche Formationen und Fronts hat |
| js/balance.js | Stellschrauben (Tempo, Blocks, Tackles, Pässe) |
| js/spielzug.js | Was nur für einen Spielzug gilt, zurückgesetzt an einer Stelle |
| js/spielart.js | Modi und Spielarten: welcher Takt, welche Knöpfe, welche Statuszeile |
| js/ausdauer.js | Ermüdung und Erholung |
| js/regeln.js | Spielstand, Aufstellung, Downs, Punkte |
| js/deckung.js | Aufgaben der Defense: Deckungen und Druck |
| js/steuerung.js | Wer welche Seite steuert (Mensch oder Computer) |
| js/bewegung.js | wohin jeder läuft, Takt des Spielzugs |
| js/snap.js | Snap, Hand Off, Reverse |
| js/block.js | Pass Rush und Blockduelle |
| js/tackle.js | Tackle, Diving Tackle, Umwerfen |
| js/ball.js | freier Ball und Rücklauf |
| js/skills.js | Alle Skills mit Gruppen, Stufen und Zeichen |
| js/pass.js | Der Wurf: Weite, Druck, Ballqualität, Deflection, Computer-QB |
| js/qb.js | Der QB in der Pocket: Ausweichen, Step-up, Rausrollen |
| js/fangen.js | Die Ankunft: Wahl beider Seiten, Duell, Fang, Interception |
| js/defense.js | Defense-Testmodus und Computer-Offense |
| js/drill.js | Two-Minute Drill mit Spieluhr |
| js/spiel.js | Ganzes Spiel: Ballwechsel, Viertel, Uhr |
| js/special.js | Special Teams: Punt und Punt Return (Testmodus und ganzes Spiel) |
| js/fieldgoal.js | Field Goal und Extrapunkt (Testmodus und ganzes Spiel) |
| js/kickoff.js | Kickoff und Kickoff Return (Testmodus und Spiel) |
| js/coach.js | Vorschläge des Coaches für Offense und Defense |
| js/statistik.js | Spielerstatistik nach Kategorien |
| js/zufall.js | die eine Zufallsquelle mit Startwert |
| js/profil.js | Spielerprofil mit Werten, Kraft und Knöpfen |
| js/abzeichen.js | Welche Skill-Zeichen am Helm gezeigt werden |
| js/laufbahn.js | Besoldungsgrade, Archetypen, Aufstieg, Generator für Spieler und Teams |
| js/kader.js | Die acht Teams der Liga als Tabellen, erzeugt auf dem Branch `welt`, nicht von Hand ändern |
| js/trainer.js | Trainerprofile: wie Computerteams ihre Spielzüge wählen |
| js/option.js | Triple Option: Read, Ziehen oder Übergeben, Pitch |
| js/aufstieg.js | Laufbahn-Modus: eigenes Team, Erfahrung nach dem Spiel, Beförderung |
| js/teams.js | Eigene Teams: als Tabelle exportieren und laden |
| js/bedienung.js | Welche Knöpfe es in welcher Lage gibt |
| js/menue.js | Startmenü und Pause, Kopfzeile, Entscheidungen nach Schwierigkeit, Einstellungen |
| js/auswahl.js | Playbook, Formation, Defense und Teams vor dem Snap |
| js/farben.js | Trikots der acht Teams und wer gegen wen was trägt |
| js/anzeige.js | Feld und Eingaben |

**Spiellogik und Anzeige sind getrennt.** Nur `farben`, `statistik`, `profil`, `abzeichen`, `menue`, `auswahl` und `anzeige` gehören zur Anzeige und dürfen die Seite anfassen. Alle anderen Dateien melden sich nur über `js/schnittstelle.js`:

- `say(text)` setzt die Meldung, sie steht in `G.msg`. Anhängen: ``say(`${G.msg} mehr`)``, nie aus der Seite lesen.
- `render()` lässt zeichnen, `BILD.starte()` und `BILD.halte()` steuern die Uhr des Spielzugs.
- Neue Knöpfe kommen nach `js/bedienung.js`, ihr Aussehen nach `js/auswahl.js` oder `js/anzeige.js`.

`tests/node.js` prüft das und vergleicht den Kern in Node Zug für Zug mit dem Browser. Messskripte laufen ohne Browser: `spiel()` und `verteilt()` in `tests/kern.js`.

    python3 build.py ziel.html        # eine Datei zum Veröffentlichen
    bash tests/alle.sh                # alle schnellen Tests
    bash tests/vergleich.sh [Commit]  # Spielverhalten und Aussehen gegenüber einem früheren Stand

Balance (dauert länger):

    node tests/messung/pass.js                  # Wirkung einzelner Mechaniken, je Thema eine Datei in tests/messung/
    node tests/nfl.js                           # wie nah ist die normale Paarung an NFL-Werten?
    node tests/abstimmen.js best.json 1800      # sucht bessere Stellschrauben
    node tests/staerke.js 1000 1000 lauf.jsonl  # All-Star- und Amateur-Teams (Stunden, setzt nach Abbruch fort)

Jeder Test sagt in seinem Kopf, was er prüft. Gemeinsames steht in tests/helfer.js und tests/messen.js.

In `zugversion/` liegt die ältere Zug-um-Zug-Version (eine Datei, wird nicht mehr weiterentwickelt).

Was die Spielerwerte bedeuten: [docs/werte.md](docs/werte.md)
