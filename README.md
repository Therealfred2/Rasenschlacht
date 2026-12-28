# Rasenschlacht Live

| Datei | Inhalt |
|---|---|
| js/daten.js | Spieler, Teams, Formationen, Spielzüge, Deckungen |
| js/balance.js | Stellschrauben (Tempo, Blocks, Tackles, Pässe) |
| js/regeln.js | Spielstand, Aufstellung, Downs, Punkte |
| js/bewegung.js | alles nach dem Snap |
| js/defense.js | Defense-Testmodus und Computer-Offense |
| js/anzeige.js | Feld, Playbook, Profil, Eingaben |

    python3 build.py ziel.html                 # eine Datei zum Veröffentlichen
    node tests/verhalten.js index.html | diff tests/vorher.txt -   # Spielverhalten unverändert?
    node tests/anzeige.js alt.html neu.html    # Aussehen unverändert?
    node tests/profil.js index.html            # Profil verdeckt keinen Spieler?
    node tests/defense.js                      # alle Defense-Karten ohne Hänger?
    node tests/bluff.js                        # Bluffs ohne Sprünge, echte Deckung?

Nach gewollten Regeländerungen die Referenz neu schreiben:
`node tests/verhalten.js index.html > tests/vorher.txt`

In `zugversion/` liegt die ältere Zug-um-Zug-Version (eine Datei, wird nicht mehr weiterentwickelt).
