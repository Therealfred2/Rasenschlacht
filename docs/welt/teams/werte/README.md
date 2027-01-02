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

**Stand:** Alle acht Teams sind aufeinander abgestimmt und vom Nutzer fürs Erste bestätigt (02.01.2027). Nachgemessen wird, wenn sich das Spiel spürbar ändert.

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

## Jeder gegen jeden

Gemessen am 02.01.2027 mit `liga.js`, echte Kader, Trainer und Playbooks. Alle Spalten außer der ersten stammen aus Zufallszahlen, die beim Abstimmen nicht benutzt wurden.

| Team | vorher (`210f1c0`, n=420, ±5) | abgestimmt (`210f1c0`, n=910, ±3) | abgestimmt (`0104a1e`, n=840, ±3) | mit Coverage (`cdf993f`, n=840, ±3) |
|---|---|---|---|---|
| Garde-Falken | 55 % | 60 % | 55 % | **50 %** |
| Rammböcke | 46 % | 47 % | 55 % | **52 %** |
| Die Schatten | 53 % | 56 % | 54 % | **49 %** |
| Sturmvögel | 87 % | 59 % | 53 % | **61 %** |
| Goldmacher | 64 % | 46 % | 47 % | **55 %** |
| Die Mauer | 24 % | 42 % | 47 % | **43 %** |
| Amtsschimmel | 45 % | 49 % | 46 % | **46 %** |
| Jäger | 25 % | 40 % | 44 % | **43 %** |

**Alle acht Teams liegen im Ziel von 40 bis 60 %,** die Sturmvögel zuletzt mit 61 % genau an der Grenze. Nachgestellt wird dafür nichts, denn die höhere Sackquote (#37) wird tiefe Pässe voraussichtlich erschweren. Auffällige Paarungen auf `cdf993f`: Sturmvögel gegen Goldmacher 80 %, gegen Die Schatten 78 %, aber nur 36 % gegen die Rammböcke und 38 % gegen die Jäger.

Einzelheiten auf `0104a1e` (mit dem neuen Bewegungsmodell, #41 Schritt 1), je Paarung 120 Spiele (bis ±9):

| | Garde-Falken | Rammböcke | Die Schatten | Sturmvögel | Goldmacher | Die Mauer | Amtsschimmel | Jäger | **Schnitt** |
|---|---|---|---|---|---|---|---|---|---|
| **Garde-Falken** | – | 55 | 45 | 47 | 51 | 60 | 55 | 70 | **55 %** |
| **Rammböcke** | 45 | – | 48 | 58 | 57 | 60 | 58 | 56 | **55 %** |
| **Die Schatten** | 55 | 52 | – | 42 | 56 | 55 | 55 | 67 | **54 %** |
| **Sturmvögel** | 53 | 42 | 58 | – | 69 | 55 | 52 | 39 | **53 %** |
| **Goldmacher** | 49 | 43 | 44 | 31 | – | 53 | 63 | 47 | **47 %** |
| **Die Mauer** | 40 | 40 | 45 | 45 | 47 | – | 52 | 59 | **47 %** |
| **Amtsschimmel** | 45 | 42 | 45 | 48 | 37 | 48 | – | 53 | **46 %** |
| **Jäger** | 30 | 44 | 33 | 61 | 53 | 41 | 47 | – | **44 %** |

| Team | Punkte je Spiel | Läufe | Yards je Lauf | Yards je Pass |
|---|---|---|---|---|
| Garde-Falken | 9,8 : 8,6 | 27 % | 4,6 | 6,0 |
| Rammböcke | 11,1 : 9,7 | 61 % | 7,1 | 4,5 |
| Die Schatten | 9,2 : 8,9 | 33 % | 4,4 | 5,8 |
| Sturmvögel | 11,5 : 10,7 | 19 % | 3,5 | 6,5 |
| Goldmacher | 16,5 : 17,2 | 10 % | 5,0 | 7,3 |
| Die Mauer | 9,1 : 10,1 | 49 % | 4,9 | 6,4 |
| Amtsschimmel | 7,5 : 8,6 | 38 % | 4,8 | 5,5 |
| Jäger | 11,9 : 12,7 | 39 % | 6,1 | 6,8 |

### Was beim Abstimmen gewirkt hat

- **Quarterback und Receiver zusammen.** Mit dem Passspiel der Falken fielen die Sturmvögel von 87 auf 63 %. Mit den Receivern der Sturmvögel stieg die Mauer von 24 auf 38 %.
- **Ein anspielbarer Tight End.** Mit dem Tight End der Falken stieg die Mauer um rund 9 Punkte. Moreau ist deshalb jetzt Allrounder statt reiner Blocker.
- **Talent und Schwerpunkte statt Grade.** Ein höherer Grad allein bringt wenig, weil das Spiel dem Team mit dem höheren Teamgrad etwas abzieht (`staerkePlus`).
- **Das Volk macht fast keinen Unterschied.** Alle Sturmvögel als Menschen: 85 %. Alle Spieler der Mauer als Menschen: 20 %.

### Was sich geändert hat

- **Sturmvögel:** Falkenhayn und Sommer K 8 und Talent 4, Falkenhayn ungenauer bei kurzen und mittleren Pässen. Die Line, Segebrecht und Windholt auf K 4 und Talent 2.
- **Goldmacher:** Petit K 8, Zunder und Petit Talent 4. Zunder ungenauer bei kurzen und mittleren Pässen.
- **Garde-Falken:** Arslan K 8, Falk und Lindner K 7. Brandt bleibt K 9, aber mit Talent 4. Mehrere Stammspieler einen Grad oder ein Talent niedriger.
- **Die Mauer:** Sperling K 9 und Talent 5. Receiver und Deckung K 5 bis 6 und Talent 4.
- **Jäger:** Pfennig und Lorenz K 9 und Talent 5. Receiver und Deckung K 5 bis 6. Line und Front K 4, aber Talent 4.
- **Rammböcke, Amtsschimmel, Die Schatten:** unverändert.

## Die fertigen Werte fürs Spiel

Ins Spiel kommt **eine** feste Fassung jedes Kaders, während `liga.js` sonst alle zehn Spiele neu würfelt. Das macht viel aus (je Team 840 Spiele, ±3, `main` `cdf993f`, die letzten beiden Spalten 770 Spiele mit Schritt 3 des Bewegungsmodells):

| Team | erster Wurf | typischster Wurf | mit Ziel, `cdf993f` | dasselbe, `6addac5` | so im Spiel, `6addac5` |
|---|---|---|---|---|---|
| Rammböcke | 37 % | 53 % | 56 % | 44 % | **46 %** |
| Die Mauer | 33 % | 38 % | 53 % | 55 % | **55 %** |
| Garde-Falken | 62 % | 51 % | 52 % | 58 % | **54 %** |
| Goldmacher | 49 % | 49 % | 51 % | 41 % | **55 %** |
| Die Schatten | 64 % | 58 % | 48 % | 50 % | **52 %** |
| Jäger | 52 % | 39 % | 47 % | 58 % | **45 %** |
| Amtsschimmel | 49 % | 50 % | 47 % | 48 % | **47 %** |
| Sturmvögel | 54 % | 63 % | 46 % | 46 % | **47 %** |

- **Typischster Wurf:** Von 300 Würfen je Spieler gilt der, der dem Durchschnitt am nächsten liegt.
- **Wurf in der ersten Zeile des Profils:** verschiebt dieses Ziel zum Abstimmen, in Punkten je Wert. Die Mauer hat +1, die Jäger +0,4, die Goldmacher +0,2, die Garde-Falken −0,3, Die Schatten −0,4 und die Sturmvögel −0,55. Schon 0,3 Punkte können rund zehn Prozentpunkte ausmachen. Grade, Talente und Skills bleiben gleich.
- **Anders als beim Teamgrad gleicht das Spiel diese Verschiebung nicht aus.** Zum Nachstellen ist das die beste Schraube.

Wie die Teams eingebaut werden, steht in [uebernahme.md](uebernahme.md).

## Kommt die Beschreibung heraus?

Verglichen mit Spielern derselben Position und desselben Grades, je 100 Durchgänge. „Stark“ liegt je nach Team in 92 bis 99 % der Fälle über dem Schnitt, „Schwach“ in 86 bis 95 % darunter. Einzelne Schwächen zeigen sich kaum, weil der Archetyp oder das Volk dagegenarbeitet: Ausdauer bei Zwergen, Disziplin bei einigen auf niedrigem Grad.

## Skill-Ideen, die es noch nicht gibt

- **Snap-Rhythmus** (Feilner, Leisegang): Der Center bestimmt den Takt, der Gegner springt eher ins Abseits.
- **Umstellen** (Arslan, Dreyer): Der MIKE korrigiert vor dem Snap eine Aufgabe der eigenen Defense.
