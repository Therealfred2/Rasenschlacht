# Rasenschlacht Live

| Datei | Inhalt |
|---|---|
| js/daten.js | Spieler, Teams, Formationen, Spielzüge, Deckungen |
| js/balance.js | Stellschrauben (Tempo, Blocks, Tackles, Pässe) |
| js/spielzug.js | Was nur für einen Spielzug gilt, zurückgesetzt an einer Stelle |
| js/spielart.js | Modi und Spielarten: welcher Takt, welche Knöpfe, welche Statuszeile |
| js/regeln.js | Spielstand, Aufstellung, Downs, Punkte |
| js/deckung.js | Aufgaben der Defense: Deckungen und Druck |
| js/steuerung.js | Wer welche Seite steuert (Mensch oder Computer) |
| js/bewegung.js | alles nach dem Snap |
| js/defense.js | Defense-Testmodus und Computer-Offense |
| js/drill.js | Two-Minute Drill mit Spieluhr |
| js/spiel.js | Ganzes Spiel: Ballwechsel, Viertel, Uhr |
| js/special.js | Special Teams: Punt und Punt Return (Testmodus und ganzes Spiel) |
| js/fieldgoal.js | Field Goal und Extrapunkt (Testmodus und ganzes Spiel) |
| js/kickoff.js | Kickoff und Kickoff Return (Testmodus und Spiel) |
| js/coach.js | Vorschläge des Coaches für Offense und Defense |
| js/statistik.js | Spielerstatistik nach Kategorien |
| js/zufall.js | die eine Zufallsquelle mit Startwert |
| js/anzeige.js | Feld, Playbook, Profil, Eingaben |

    python3 build.py ziel.html                 # eine Datei zum Veröffentlichen
    node tests/verhalten.js index.html | diff tests/vorher.txt -   # Spielverhalten unverändert?
    node tests/anzeige.js alt.html neu.html    # Aussehen unverändert?
    node tests/profil.js index.html            # Profil verdeckt keinen Spieler?
    node tests/defense.js                      # alle Defense-Kombinationen ohne Hänger?
    node tests/bluff.js                        # Bluffs ohne Sprünge, echte Deckung?
    node tests/drill.js                        # Two-Minute Drills ohne Hänger? Wie oft ins Aus?
    node tests/zufall.js                       # gleicher Startwert = gleiches Spiel?
    node tests/spielzug.js                     # ist jedes Feld in G als bleibend oder je Spielzug eingeordnet?
    node tests/fieldgoal.js                    # angezeigte Chance = gemessene Trefferquote?
    node tests/kickoff.js                      # Kickoffs ohne Hänger? Feldposition je Kick
    node tests/koerper.js                      # hat jeder Größe und Gewicht? Wucht bei den Tackles
    node tests/coach.js                        # passen die Vorschläge des Coaches zur Lage?
    node tests/nfl.js                          # wie nah ist die normale Paarung an NFL-Werten?
    node tests/trick.js                        # Draw und Reverse im Vergleich zu Zone und Toss

Gemeinsames der Tests (Seite öffnen, Spielzug ablaufen lassen) steht in tests/helfer.js.
    node tests/staerke.js 1000 1000           # Werte mit All-Star- und Amateur-Teams (rund 1,5 Stunden, setzt nach Abbruch fort)
    node tests/spiel.js                        # ganze Spiele ohne Hänger?
    node tests/special.js                      # Punts ohne Hänger? Ergebnisse je Punt-Art

Nach gewollten Regeländerungen die Referenz neu schreiben:
`node tests/verhalten.js index.html > tests/vorher.txt`

In `zugversion/` liegt die ältere Zug-um-Zug-Version (eine Datei, wird nicht mehr weiterentwickelt).

Was die Spielerwerte bedeuten: [docs/werte.md](docs/werte.md)
