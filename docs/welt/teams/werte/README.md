# Kader als Spielwerte

Jedes Team bekommt hier ein **Profil**: eine Zeile je Spieler, ohne fertige Zahlen. Die Werte erzeugt das Spiel daraus mit der Laufbahn (`js/laufbahn.js`). Bisher gibt es als Muster die [Garde-Falken](falken.tsv).

| Datei | Inhalt |
|---|---|
| `falken.tsv` | das Profil, von Hand gepflegt |
| `falken_spiel.tsv` | daraus erzeugt, lässt sich im Spiel unter „Teams“ laden |
| `werte.js` | erzeugt die Tabelle, prüft und misst: `node docs/welt/teams/werte/werte.js falken 200` |

## Die Spalten im Profil

- **Platz:** der Platz im Spiel. Leer heißt, dass es dort keinen passenden gibt.
- **Rolle:** die Position aus dem Kader, zum Beispiel MIKE oder Nickel.
- **Archetyp, Talent, Grad:** wie in der Laufbahn. Köpfe stehen auf K 7 bis 9, Stammspieler auf K 4 bis 6, die Bank auf K 1 bis 3. Die vier Spieler der Bank, die im Spiel einen Stammplatz haben, stehen auf K 4.
- **Wunsch-Skills:** in der Reihenfolge, in der sie gelernt werden sollen, einer je Beförderung. Den ersten Skill gibt der Archetyp vor, er steht nicht in der Liste.
- **Stark, Schwach:** aus der Beschreibung im Kader. Bei Beförderungen gehen Punkte bevorzugt in „Stark“ und nie in „Schwach“.

Das Aktenzeichen hat keine Wirkung auf die Werte.

## Gemessen an den Garde-Falken

Stand: `main` `9ec195e`, 01.01.2027.

**Kommt die Beschreibung heraus?** Verglichen mit Spielern derselben Position und desselben Grades, je 100 Durchgänge:

| | „Stark“ über dem Schnitt | „Schwach“ darunter |
|---|---|---|
| nur Archetyp, Volk, Talent | 89 % | 81 % |
| dazu Stark und Schwach | 96 % | 93 % |

**Wie stark ist das Team?** Siegquote, Unentschieden zählen halb. Danach wurden noch die Angaben für Kaya und Reitmeier leicht angepasst:

| Falken gegen | Siegquote | Punkte | Spiele |
|---|---|---|---|
| erzeugte Ligateams | 89 % ±4 | 15,9 : 3,4 | 200 |
| erzeugte Ligateams mit Star-Quarterback | 83 % ±4 | 15,1 : 4,9 | 300 |
| erzeugte Teams mit denselben Graden auf denselben Plätzen | 65 % ±4 | 12,4 : 7,6 | 500 |
| dasselbe, aber Falken ohne Stark und Schwach | 65 % ±4 | 11,8 : 7,8 | 500 |
| *Gegenprobe: erzeugt gegen erzeugt* | 51 % ±7 | 7,7 : 7,4 | 200 |

Nur eine Gruppe von den Falken, der Rest erzeugt, je 400 Spiele, ±5: QB 66 %, RB und FB 62 %, TE 60 %, LB 57 %, K und P 56 %, OL 55 %, WR 53 %.

- **Entscheidend ist, wo die Stars stehen.** Bei den Falken sind es QB, RB und TE. Erzeugte Teams verteilen ihre Stars zufällig, auch auf Fullback und Guard, wo sie weniger bewirken.
- **Der Durchschnittsgrad zeigt das nicht.** Er ist fast gleich (5,4 gegen 5,6), deshalb gleicht das Spiel den Unterschied auch nicht aus.
- **Die Wünsche machen das Team nicht stärker,** nur unterscheidbarer.
- **Für die echte Liga sagt das noch wenig.** Sieben der acht Teams haben einen Kopf als Quarterback. Ob die Falken zu stark sind, zeigt sich erst gegen das zweite echte Team.

## Was das Spiel dafür noch braucht

1. **Freie Aufteilung der 43 Plätze.** Das Spiel kennt genau 2 QB, 3 RB/FB, 3 TE, 6 WR, 7 OL, 7 DL, 5 LB und 8 DB. Die Kader sind je Team anders verteilt. Bei den Falken finden Paradeis und Stufinger keinen Platz, DL7 und DB8 bleiben leer und kommen aus dem Grundkader.
2. **Spitznamen** haben in der Tabelle keine Spalte.

## Skill-Ideen, die es noch nicht gibt

- **Snap-Rhythmus** (Feilner): Der Center bestimmt den Takt, der Gegner springt eher ins Abseits.
- **Umstellen** (Arslan): Der MIKE korrigiert vor dem Snap eine Aufgabe der eigenen Defense.
