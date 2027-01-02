# Kader als Spielwerte

Jedes Team der Liga hat hier ein **Profil**: eine Zeile je Spieler, ohne fertige Zahlen. Die Werte erzeugt das Spiel daraus mit der Laufbahn (`js/laufbahn.js`).

| Team | Profil | Zum Laden im Spiel |
|---|---|---|
| Garde-Falken | [falken.tsv](falken.tsv) | [falken_spiel.tsv](falken_spiel.tsv) |
| Rammböcke | [rammer.tsv](rammer.tsv) | [rammer_spiel.tsv](rammer_spiel.tsv) |
| Die Mauer | [mauer.tsv](mauer.tsv) | [mauer_spiel.tsv](mauer_spiel.tsv) |
| Amtsschimmel | [amt.tsv](amt.tsv) | [amt_spiel.tsv](amt_spiel.tsv) |
| Jäger | [jaeger.tsv](jaeger.tsv) | [jaeger_spiel.tsv](jaeger_spiel.tsv) |
| Goldmacher | [gold.tsv](gold.tsv) | [gold_spiel.tsv](gold_spiel.tsv) |
| Die Schatten | [schatten.tsv](schatten.tsv) | [schatten_spiel.tsv](schatten_spiel.tsv) |
| Sturmvögel | [sturm.tsv](sturm.tsv) | [sturm_spiel.tsv](sturm_spiel.tsv) |

Die Profile werden von Hand gepflegt. `werte.js` erzeugt daraus die Tabelle zum Laden, prüft und misst: `node docs/welt/teams/werte/werte.js falken 200 voll,buch:rammer`. Alle Messarten stehen im Skript. `liga.js` lässt alle acht mit ihren Trainern gegeneinander spielen: `node docs/welt/teams/werte/liga.js 120`. Gemeinsames steht in `profil.js`.

**Stand:** Die Garde-Falken sind als Muster bestätigt. Die Grade der acht Teams sind noch nicht aufeinander abgestimmt.

## Ziel der Abstimmung

**Festgelegt:** Jedes Team ist gleich gut spielbar. Gewählt wird nach Stil und Geschmack, die Schwierigkeit stellt man getrennt davon ein. Die Gegner passen sich nicht an das gewählte Team an.

1. Computer gegen Computer: jedes Team gewinnt im Schnitt 40 bis 60 %.
2. Danach spielt der Nutzer selbst mit sehr verschiedenen Teams, etwa Mauer, Goldmacher und Garde-Falken. Was sich zu leicht oder zu schwer anfühlt, wird nachgestellt.

## Die Spalten im Profil

- **Platz:** der Platz im Spiel. Alle 43 Spieler haben einen, auch WR8 oder DB10.
- **Rolle:** die Position aus dem Kader, zum Beispiel MIKE oder Nickel.
- **Volk:** Bei den drei Unbekannten der Schatten steht „Mensch“, weil das Spiel ein Volk braucht. Festgelegt ist damit nichts.
- **Archetyp, Talent, Grad:** wie in der Laufbahn. Köpfe stehen auf K 7 bis 9, Stammspieler auf K 4 bis 6, die Bank auf K 1 bis 3. Wer von der Bank regelmäßig spielt, kann K 4 haben.
- **Wunsch-Skills:** in der Reihenfolge, in der sie gelernt werden sollen, einer je Beförderung. Den ersten Skill gibt der Archetyp vor, er steht nicht in der Liste.
- **Stark, Schwach:** aus der Beschreibung im Kader, soweit es dafür einen Wert gibt. Bei Beförderungen gehen Punkte bevorzugt in „Stark“ und nie in „Schwach“.

Das Aktenzeichen hat keine Wirkung auf die Werte.

## Vorläufig: jeder gegen jeden mit Trainern

Stand: `main` `f380964`, 02.01.2027, gemessen mit `liga.js`. **Nur zur Orientierung:** Cover 1 ohne Blitz wird noch geändert (#40), danach gilt eine neue Messung. Je Paarung 120 Spiele (bis ±9), je Team 840 (±3).

| | Sturmvögel | Goldmacher | Garde-Falken | Die Schatten | Amtsschimmel | Rammböcke | Die Mauer | Jäger | **Schnitt** |
|---|---|---|---|---|---|---|---|---|---|
| **Sturmvögel** | – | 76 | 76 | 83 | 86 | 86 | 96 | 95 | **85 %** |
| **Goldmacher** | 24 | – | 69 | 64 | 75 | 75 | 90 | 93 | **70 %** |
| **Garde-Falken** | 24 | 31 | – | 53 | 63 | 66 | 79 | 78 | **56 %** |
| **Die Schatten** | 17 | 36 | 47 | – | 54 | 57 | 77 | 69 | **51 %** |
| **Amtsschimmel** | 14 | 25 | 37 | 46 | – | 51 | 70 | 83 | **47 %** |
| **Rammböcke** | 14 | 25 | 34 | 43 | 49 | – | 77 | 75 | **45 %** |
| **Die Mauer** | 4 | 10 | 21 | 23 | 30 | 23 | – | 56 | **24 %** |
| **Jäger** | 5 | 7 | 22 | 31 | 17 | 25 | 44 | – | **21 %** |

| Team | Punkte je Spiel | Läufe | Yards je Lauf | Yards je Pass |
|---|---|---|---|---|
| Sturmvögel | 18,6 : 6,4 | 22 % | 4,2 | 8,9 |
| Goldmacher | 18,2 : 11,4 | 13 % | 5,1 | 8,1 |
| Garde-Falken | 8,9 : 7,4 | 27 % | 4,9 | 5,5 |
| Die Schatten | 7,2 : 8,3 | 33 % | 4,5 | 5,0 |
| Amtsschimmel | 6,6 : 8,4 | 38 % | 4,9 | 5,0 |
| Rammböcke | 7,6 : 9,4 | 58 % | 6,2 | 3,5 |
| Die Mauer | 4,3 : 12,0 | 45 % | 5,4 | 2,8 |
| Jäger | 5,0 : 13,0 | 36 % | 5,7 | 3,5 |

**Gegenprobe:** dieselben Trainer und Playbooks, aber alle mit zufällig erzeugten, gleich guten Spielern (420 Spiele je Team, ±5): Rammböcke 61 %, Die Mauer 58 %, Die Schatten 52 %, Garde-Falken 49 %, Goldmacher 46 %, Jäger 45 %, Amtsschimmel 45 %, Sturmvögel 44 %.

- **Der große Abstand kommt von den Kadern,** nicht von den Trainern: 21 bis 85 % mit den echten Spielern, 44 bis 61 % mit gleich guten.
- **Zum Abstimmen zuerst:** Sturmvögel und Goldmacher schwächer, Mauer und Jäger stärker, vor allem im Passspiel auf beiden Seiten.
- **Laufen lohnt sich jetzt mehr.** Mit Mutter Grobe laufen die Rammböcke bei 58 % ihrer Züge und gewinnen 45 statt 39 %.

## Überholt: jeder gegen jeden ohne Trainer

Stand: `main` `57fc33d`, 02.01.2027. Alle mit ihrem Playbook, je Paarung 200 Spiele (bis zu ±7). Siegquote der Zeile gegen die Spalte, Unentschieden zählen halb.

| | Sturmvögel | Goldmacher | Garde-Falken | Amtsschimmel | Die Schatten | Rammböcke | Jäger | Die Mauer | **Schnitt** |
|---|---|---|---|---|---|---|---|---|---|
| **Sturmvögel** | – | 72 | 63 | 75 | 82 | 84 | 80 | 95 | **79 %** |
| **Goldmacher** | 28 | – | 56 | 62 | 66 | 78 | 82 | 92 | **66 %** |
| **Garde-Falken** | 37 | 44 | – | 56 | 56 | 70 | 81 | 82 | **61 %** |
| **Amtsschimmel** | 25 | 38 | 44 | – | 47 | 65 | 74 | 80 | **53 %** |
| **Die Schatten** | 18 | 34 | 44 | 53 | – | 66 | 58 | 84 | **51 %** |
| **Rammböcke** | 16 | 22 | 30 | 35 | 34 | – | 63 | 71 | **39 %** |
| **Jäger** | 20 | 18 | 19 | 26 | 42 | 37 | – | 64 | **32 %** |
| **Die Mauer** | 5 | 8 | 18 | 20 | 16 | 29 | 36 | – | **19 %** |

Gegenprobe erzeugt gegen erzeugt: 50 % ±5 (n=400).

| Team | Punkte je Spiel | gegen erzeugte Ligateams | Yards je Lauf | Yards je Pass |
|---|---|---|---|---|
| Sturmvögel | 14,8 : 5,6 | 80 % ±6 | 3,5 | 7,4 |
| Goldmacher | 14,4 : 9,3 | 72 % ±6 | 4,4 | 7,7 |
| Garde-Falken | 9,8 : 6,8 | 71 % ±6 | 4,2 | 5,9 |
| Amtsschimmel | 8,6 : 7,8 | 60 % ±7 | 3,7 | 5,6 |
| Die Schatten | 7,1 : 7,2 | 54 % ±7 | 4,3 | 4,6 |
| Rammböcke | 7,3 : 10,9 | 44 % ±7 | 7,2 | 4,5 |
| Jäger | 6,3 : 10,7 | 40 % ±7 | 5,8 | 4,3 |
| Die Mauer | 3,5 : 13,7 | 32 % ±6 | 4,5 | 3,1 |

Die Yards stammen aus den Spielen gegen erzeugte Ligateams.

- **Das Passspiel entscheidet.** Die Reihenfolge der Tabelle folgt fast genau den Yards je Pass.
- **Ein starkes Laufspiel gleicht das nicht aus.** Die Rammböcke haben mit 7,2 Yards je Lauf den besten Lauf der Liga und stehen auf Platz sechs. Alle Teams laufen nur bei 22 bis 27 % ihrer Züge, weil der Computer für jedes Team dieselbe Mischung aufruft.
- **Der Teamgrad sagt die Reihenfolge schlecht voraus.** Die Mauer hat mit 5,7 und 5,8 fast Ligaschnitt (6,1 und 5,7) und gewinnt trotzdem nur 19 %.
- **Die Spannweite ist zu groß.** Zwischen 19 und 79 % liegt mehr, als eine spannende Liga verträgt. Abgestimmt wird, wenn das Laufspiel überarbeitet ist (Laufanteil je Team, Wishbone), sonst müsste man es zweimal tun.

## Kommt die Beschreibung heraus?

Verglichen mit Spielern derselben Position und desselben Grades, je 100 Durchgänge. „Stark“ liegt je nach Team in 93 bis 98 % der Fälle über dem Schnitt, „Schwach“ in 88 bis 95 % darunter. Einzelne Schwächen zeigen sich kaum, weil der Archetyp oder das Volk dagegenarbeitet: Ausdauer bei Zwergen, Disziplin bei einigen auf niedrigem Grad.

## Skill-Ideen, die es noch nicht gibt

- **Snap-Rhythmus** (Feilner, Leisegang): Der Center bestimmt den Takt, der Gegner springt eher ins Abseits.
- **Umstellen** (Arslan, Dreyer): Der MIKE korrigiert vor dem Snap eine Aufgabe der eigenen Defense.
