# Trainerprofile

Vorlage für `js/trainer.js` (Issue #34): wie die Trainer der Liga ihre Spielzüge wählen, abgeleitet aus den [Figuren](figuren.md) und den Teamseiten. Die Koordination macht daraus die Zahlen.

**Stand:** Alles hier ist ein Vorschlag. Die Trainer und ihre Sprüche gibt es schon. Neu sind die Sätze zum Stil und der Spruch des Trainers der Schatten.

## Auf einen Blick

| Trainer | Stil beim Spielstart | Lauf | kurz | mittel | tief | Blitz | Täuschung |
|---|---|---|---|---|---|---|---|
| *ohne Profil, gemessen* | | 25 % | 24 % | 35 % | 16 % | 15 % | |
| *Mutter Grobe, gemessen* | Läuft, bis du müde bist. | 62 % | 16 % | 14 % | 7 % | 18 % | |
| *Oberst von Trott, gemessen* | Kurze Pässe nach der Uhr, alles geordnet. | 27 % | 37 % | 32 % | 4 % | 9 % | |
| Amtsrat Zapf | Vier Yards, abgeheftet. Der Nächste, bitte. | 38 % | 38 % | 22 % | 2 % | 6 % | 3 % |
| Direktor Lauterbach | Lässt sich Zeit. Am liebsten deine. | 50 % | 28 % | 15 % | 7 % | 7 % | 5 % |
| Obervollstrecker Zink | Täuscht links, kassiert rechts, blitzt immer. | 42 % | 33 % | 15 % | 10 % | 40 % | 15 % |
| Professor Quill | Alles oder nichts. Meistens beides. | 12 % | 20 % | 28 % | 40 % | 35 % | 35 % |
| Kapitänin Wolkenstein | Wirft tief und sieht alles von oben. | 15 % | 20 % | 33 % | 32 % | 15 % | 20 % |
| Der Trainer | Nichts ist, wonach es aussieht. | 33 % | 22 % | 27 % | 18 % | 12 % | 60 % |

Die Zahlen der sechs sind **Zielwerte** über ein ganzes Spiel, keine Faktoren. Die gemessenen stammen aus `tests/messung/trainer.js` gegen den neutralen Coach, je 200 Spiele, `main` `a08f4f1`.

| Trainer | Sturheit (0 lernt, 1 stur) | 4. Versuch ausspielen bis | Two-Point ohne Not | Schneller Pass gegen erkannten Blitz | Tempo |
|---|---|---|---|---|---|
| Zapf | 0,8 | ½ Yard | nie | selten | langsam |
| Lauterbach | 0,7 | 1 Yard | nie | manchmal | sehr langsam |
| Zink | 0,6 | 1½ Yards | nie | oft | schnell |
| Quill | 0,4 | 4 Yards | jedes zweite Mal | selten | schnell |
| Wolkenstein | 0,2 | 3 Yards | manchmal | manchmal | schnell |
| Der Trainer | 0 | 2 Yards | manchmal | oft | wechselt |

Zum Vergleich: Grobe 1 und 2½ Yards, Trott 0,3 und 1½ Yards.

## Amtsrat Theophil Zapf · Amtsschimmel

*„Die Auszeit ist beantragt. Bitte spielen Sie weiter.“*

**Stil:** Vier Yards, abgeheftet. Der Nächste, bitte.

- **Offense:** Inside Zone (`zone`), Hitches (`hitch`), Curl und Flat (`curlflat`). Fast nie tief, große Spielzüge sind im Haushalt nicht vorgesehen.
- **Formationen:** Shotgun Doubles (7) und Ace (4). Die Flexbone (20) gelegentlich bei kurzen Wegen, die Triple Option ist schließlich ein Formular mit zwei Durchschlägen.
- **Defense:** Cover 3, dann Cover 2. Kaum Blitz, und wenn, dann LB Blitz. Keine Täuschung, das wäre eine Falschangabe.
- **Charakter:** Stur, denn Änderungen am Spielplan müssen drei Tage vorher beantragt sein. Sehr vorsichtig: Ein 4. Versuch ist für den Punt vorgesehen.
- **Schwachstelle:** Kaum Druck. Wer seinem Quarterback Zeit gibt, findet eine Lücke. Liegt er zurück, holt er nicht auf.

## Direktor Quirin Lauterbach · Die Mauer

*„Lassen Sie sich Zeit. Sie haben ja welche.“*

**Stil:** Lässt sich Zeit. Am liebsten deine.

- **Offense:** Inside Zone (`zone`), Power (`power`), Curl und Flat (`curlflat`). Ab und zu Play Action, damit überhaupt jemand nach hinten sieht.
- **Formationen:** Jumbo (1) und Ace (4). Curl und Flat gibt es nur aus Ace, Strong I (2) und Shotgun Doubles (7).
- **Defense:** Run Fit und Cover 3. Selten Blitz (LB). Hinein kommt hier keiner, hinaus auch nicht.
- **Charakter:** Ziemlich stur, aber nicht ganz, er rechnet oft nach. Vorsichtig. Führt er, läuft er die Uhr herunter.
- **Schwachstelle:** Play Action und schnelle Receiver außen. Wer früh zwei Touchdowns führt, hat fast gewonnen, denn schnell punkten hat die Mauer nie geübt.

## Obervollstrecker Balduin Zink · Die Jäger

*„Der Quarterback ist zur Zahlung fällig.“*

**Stil:** Täuscht links, kassiert rechts, blitzt immer.

- **Offense:** Counter (`counter`), Toss Sweep (`toss`), Screen (`screen`). Dazu Draw und Bubble Screen, aus kurzen Pässen soll viel werden.
- **Formationen:** Pistol (6) und Twins (5). Den Counter gibt es aus Twins und Shotgun Doubles (7), den Screen aus Pistol und Shotgun Doubles. Die Wing-T (15) bei kurzen Wegen.
- **Defense:** Manndeckung und die meisten Blitze der Liga: vor allem Edge Blitz, dann LB Blitz. Selten Cover 3.
- **Charakter:** In der Defense stur. Bezahlt wird nach Sacks, also blitzt er weiter, auch wenn es nicht klappt. In der Offense stellt er um. Beim 4. Versuch rechnet er, was ein Fehlschlag kostet.
- **Schwachstelle:** Draws, Screens und schnelle Slants. Seine Leute sind dann schon am Ball vorbei.

## Professor Emerentia Quill · Goldmacher

*„Interessant. Noch einmal, aber mit mehr.“*

**Stil:** Alles oder nichts. Meistens beides.

- **Offense:** Slant-and-Go (`sluggo`), Stop-and-Go (`stopgo`), Four Verticals (`verts`). Lauf nur, um zu sehen, was passiert.
- **Formationen:** Empty (11) und Spread (10). Die Quads (14) als Versuchsaufbau.
- **Defense:** Manndeckung ohne Absicherung, Corner Blitz und Safety Blitz, oft als getarnter Blitz. Zone nur zum Vergleich.
- **Charakter:** Sie lernt, aber auf ihre Art: Was misslingt, probiert sie erst noch einmal. Sehr mutig, ein 4. Versuch heißt schon so.
- **Schwachstelle:** Ruhe. Zwei tiefe Safeties nehmen ihr die langen Bälle, schnelle kurze Pässe schlagen ihre Blitze. Drei misslungene Versuche nacheinander sind keine Seltenheit.

## Kapitänin Leocadie Wolkenstein · Sturmvögel

*„Helme auf, ich habe eine Idee.“*

**Stil:** Wirft tief und sieht alles von oben.

- **Offense:** Four Verticals (`verts`), Post und Go (`shot`), Deep Crossers (`cross`).
- **Formationen:** Spread (10) und Trips (8). Die Wide Split Spread (19), wenn das Feld noch breiter sein soll.
- **Defense:** Cover 4, dann Cover 2. Dazu hin und wieder ein Edge Blitz, am liebsten bei 3. und lang.
- **Charakter:** Lernt schnell, denn vom Luftschiff aus sieht sie jede Aufstellung. Nur der Trainer der Schatten ist schneller. Mutig. Die Spielzüge fallen in Metallkapseln vom Himmel, gewartet wird nicht.
- **Schwachstelle:** Schwere Läufe durch die Mitte. In der Offense früher Druck auf den Quarterback und die letzten fünf Yards, wo nach hinten kein Platz mehr ist.

Quill und Wolkenstein werfen beide tief, sollen sich aber verschieden anfühlen: Quill über Doppelbewegungen und mit viel Risiko in der Defense, Wolkenstein über weite Räume und mit sicherer Deckung dahinter.

## Der Trainer · Die Schatten

*„Ich war heute nicht hier. Weitermachen.“* (neu, bisher hatte er keinen Spruch)

**Stil:** Nichts ist, wonach es aussieht.

- **Offense:** Play Action (`pa`), Play Action Corner (`boot`), Mesh (`mesh`). Dazu ehrliche Läufe, denn ohne sie fällt niemand auf die falschen herein. Der Reverse darf öfter kommen als bei allen anderen.
- **Formationen:** Ace (4) und Bunch (9). Play Action gibt es nur aus Ace, Pistol (6), Twins (5) und Diamond (18), Mesh nur aus Bunch und Shotgun Doubles (7). Wenn möglich gleichmäßig mischen, damit die Formation nichts verrät.
- **Defense:** Cover 4 und Manndeckung, in mehr als der Hälfte der Fälle getarnt. Wenige Blitze, dann Safety oder Corner.
- **Charakter:** Lernt sofort, er hat die Akte des Gegners schon gelesen. Mut mittel, Fake Punts über dem Schnitt.
- **Schwachstelle:** Der ehrliche Lauf. In der Defense ist Tackeln eine andere Abteilung. In der Offense fehlt die Kraft, wenn der Gegner auf keine Täuschung hereinfällt.
- **Anzeige:** Als Name steht „Der Trainer“. Mehr ist nicht bekannt.

## Passen Grobe und Trott zu den Figuren?

**Mutter Grobe: ja.** Immer derselbe Lauf, keine Umstellung, A-Gap Blitz und Run Fit entsprechen der Teamseite. Dass Play Action stark gewichtet ist, passt zu Seite vier in ihrem Spielbuch.

**Oberst von Trott: ja, mit drei Anregungen.**

- **Screens:** Die Falken werfen sehr oft auf die Running Backs. `screen` fehlt bei ihren Lieblingsspielzügen.
- **Täuschung:** Arslan ändert die Deckung notfalls in letzter Sekunde. Dazu passt etwas mehr als 15 %, etwa 25 %.
- **Anrede:** Beim Spielstart passt „Oberst von Trott“ gut. Bei Grobe bitte immer „Mutter Grobe“, so nennt sie jeder.

## Was der Code dafür noch nicht kann

1. **Tempo je Trainer.** Der Computer braucht für jeden Huddle gleich lange. Für Lauterbach ist die Uhr aber der halbe Spielplan.
2. **Sturheit getrennt für Offense und Defense.** Nötig nur für Zink. Ohne das: 0,6 für beide.
3. **Cover 0 und 2 Man Under in den Ansagen.** Beides gibt es als Deckung, `trainerCall` ruft es aber nicht. Gedacht ist Cover 0 für Quill, 2 Man Under für die Schatten.
4. **Art der Täuschung.** Quill tarnt Blitze (`hidden`), die Schatten ihre Deckung (`shell`), Zink zeigt Blitze (`show`).
5. **Fake Punt je Trainer**, für die Schatten und Quill.

Nichts davon ist Voraussetzung. Punkt 1 würde man im Spiel am meisten merken.

**Zu den Teamseiten:** Dort steht bei Rammböcken und Mauer „Dive“ als typischer Spielzug. Den gibt es im Spiel nicht, am nächsten kommt Inside Zone.
