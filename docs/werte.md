# Die Spielerwerte

Alle Werte gehen von **1 bis 15** und messen Spieler **an anderen Profis**. Auch eine 1 ist ein Profisportler.

| Wert | Bedeutung |
|---|---|
| 1–3 | deutliche Schwäche |
| 4–6 | unterdurchschnittlich |
| 7–9 | Ligaschnitt |
| 10–12 | Stärke, fällt auf |
| 13–14 | Elite |
| 15 | der Beste der Liga |

## Physis (mit ungefähren echten Messwerten als Anker)

| Wert | Schnelligkeit: 40 Yards | Kraft: Bankdrücken 102 kg | Agilität: 3-Cone-Drill |
|---|---|---|---|
| 1 | 5,5 s | 10 Wiederholungen | 8,2 s |
| 8 | 4,8 s | 22 | 7,3 s |
| 15 | 4,3 s | 35 und mehr | 6,5 s |

Nur die Schnelligkeit wird im Spiel direkt aus der Zeit berechnet. Die Messwerte bei Kraft und Agilität dienen zur Einordnung.

## Was jeder Wert im Spiel bewirkt

| Wert | Wirkung |
|---|---|
| Schnelligkeit | Lauftempo, Speed Rush außen |
| Agilität | Juke, Edge Rush, Release gegen Press, schneller wieder auf den Beinen |
| Fußarbeit | Fänge an der Seitenlinie, Pass-Schutz gegen Speed Rusher, Bewegung des QB in der Pocket und Werfen im Laufen, scharfe Richtungswechsel in Route und Deckung |
| Ausdauer | wie schnell ein Spieler im Spiel müde wird |
| Kraft | Truck, Bull Rush, Schieben im Block, Ball herausschlagen beim harten Tackle |
| Fangen | Pässe fangen, Interceptions, sichere Punt- und Kick-Returns |
| Route Running | sich von der Deckung lösen |
| Tackling | den Ballträger zu Boden bringen |
| Coverage | am Receiver bleiben, Press, Bälle wegschlagen |
| Genauigkeit kurz / mittel / tief | nötiger Wurf beim Pass, getrennt nach Weite: unter 10, unter 32 und ab 32 Yards Flugweite |
| Wurfgeschwindigkeit | Flugzeit und Reichweite von Pässen |
| Wurftempo | wie schnell der Ball nach der Entscheidung wegkommt |
| Run Blocking | Blocks bei Läufen |
| Pass Blocking | den Pass Rush aufhalten |
| Pass Rush | an Blockern vorbei zum QB |
| Run Stuffing | Blocks bei Läufen abschütteln |
| Run Awareness | Läufe früh erkennen, Lücken sehen, den richtigen Gegner blocken |
| Pass Awareness | Deckung lesen, Druck und Blitz bemerken, auf den Ball reagieren |
| Konzentration | Ballsicherheit und Nerven (Fumbles, Fangen unter Druck, Kicks) |
| Disziplin | nicht auf Täuschungen hereinfallen, Position halten (später: Strafen) |

## Kicker und Punter

| Wert | Wirkung |
|---|---|
| Kickweite | Reichweite bei Field Goals, Weite beim Kickoff |
| Kickgenauigkeit | Streuung beim Field Goal, Kickoff ins Aus, Onside Kick |
| Puntweite | Länge des Punts |
| Puntplatzierung | weniger verzogene Punts, gezieltes Seitenaus |
| Hangtime | wie lange der Punt in der Luft ist, also wie weit die Deckung aufrückt |

## Umrechnung

Gewürfelt wird mit einem W10. Deshalb rechnet das Spiel jeden Wert an einer Stelle um (`intern()` in js/regeln.js): 8 entspricht 6, jeder Punkt zählt 0,6.

## Wurfdistanz

- Gezählt wird die Flugweite vom QB bis zum Ziel. Sie steht bei jedem Ziel mit dabei.
- Bis 5 Yards gibt es keinen Aufschlag, danach etwa +1 je 11 Yards. Ein starker Arm macht diese Stufen länger.
- Höchstweite: 25 Yards plus 2,5 je Armwert. Weiter entfernte Receiver werden nicht angeboten.

## Ausdauer

- Gilt im Ganzen Spiel und im Two-Minute Drill. Beim Üben sind alle frisch.
- Jeder Spielzug kostet Kraft, dazu gelaufene Strecke und Blocken. Schwere Spieler kostet er mehr.
- Erholung: mit Huddle mehr als bei No Huddle, extra bei Timeout und Viertelende, auf der Bank je Spielzug. Zur Halbzeit sind alle frisch.
- Unter 75 % Kraft sinken Physis, Technik, Blocking und Konzentration, bei leerem Akku um bis zu 3 Punkte (Schnelligkeit um 1,8).
- Unter 45 % Kraft zeigt ein Tropfen am Helm, dass der Spieler müde ist.

## Auswechslungen

- Ersatz gibt es für Quarterback, Running Back, Tight End, Receiver (1), Offensive Line (2), Defensive Line (2), Linebacker (1) und Defensive Back (1).
- Der Kader hat 43 Spieler: 21 Offense, 20 Defense, 1 Kicker, 1 Punter. Returns übernimmt der beste freie Receiver oder Defensive Back (Schnelligkeit, Agilität, Fangen).
- Automatisch: unter 40 % Kraft geht ein Spieler raus und kommt ab 65 % zurück. Für dein Team abschaltbar, der Computer wechselt immer selbst.
- Von Hand: vor dem Aufstellen den Spieler antippen, dann „Auswechseln“ oder „Zurück“.

## Computer-QB bei tiefen Spielzügen

Er wartet nach der ersten Frage noch 2 Sekunden auf eine Route ab 15 Yards und übersieht so lange die kurzen Ziele. Ein tiefes Ziel nimmt er ab einem Wurf von 6 oder leichter. Ohne Geduld bleiben Druck und die letzte Frage.

## Pass-Rush-Techniken

Bei jedem Duell im Passblock wählt der Rusher eine Handtechnik.

| Technik | Gruppe | Lohn | Preis, wenn klar verloren |
|---|---|---|---|
| Rip | Grundaktion | keiner | kurz festgehalten |
| Swim | Technik | kommt leichter durch | Pancake etwas früher möglich |
| Club | Technik | macht leichter Druck | lange aus dem Tritt |
| Spin | Spezialität, nur mit Skill | kommt deutlich leichter durch | Pancake früher, länger festgehalten |

Ohne Skill kostet eine Technik 1,5 Punkte im Duell. Stufe 1 hebt das auf, jede weitere bringt 0,7. Grundaktionen gewinnen 0,7 je Stufe. Vor dem Snap kann man in der Defense je Rusher eine Technik vorgeben.

Spieler mit Skills tragen kleine Abzeichen am Helm: weiß für Techniken, gold für Spezialitäten, grau für Grundaktionen. Gezeigt wird nur, was gerade zählt: vor dem Snap die Skills, die zu Spielzugart und Position passen (spielst du Defense, hängt das bei der Offense nicht vom unbekannten Spielzug ab), und bei einer Entscheidung die der Beteiligten. Alle Skills stehen weiter im Profil des Spielers.

## Statistik: Drops, YAC, Targets

- **Drop:** Ein verfehlter Pass zählt als Drop statt Fehlwurf, wenn höchstens 3 Würfelpunkte fehlten, kein Verteidiger in Reichweite war und W10 + Fangwert des Receivers nicht über 17 liegt. Am Ergebnis des Spielzugs ändert das nichts.
- **YAC:** Yards vom Fangpunkt bis zum Ende des Spielzugs.
- **Targets und Catches allowed:** gehen an den Verteidiger am Ball, sonst an den Manndecker, sonst an den nächsten innerhalb von 3 Kästchen (7,5 Yards). Ohne jemanden in der Nähe bekommt sie niemand.

## Offense-Techniken (Branch `skills-offense`)

**Blocker im Passschutz** wählen bei jedem Duell einen Konter. Lesen sie die Technik des Rushers (W10 + Pass-Awareness ab 14), nehmen sie den passenden.

| Konter | Gruppe | passt gegen |
|---|---|---|
| Anchor | Grundaktion | Rip, Bull Rush |
| Punch | Technik | Swim, Club |
| Mirror | Technik | Spin, Speed Rush, Inside |
| Cut Block | Spezialität | alles oder nichts: Rusher liegt, oder er ist frei durch |

**Ballträger:** Juke und Truck (Grundaktion), Stiff Arm (Technik: Kraft, aber höheres Fumble-Risiko bei hartem Tackle), Spin Move (Spezialität: am schwersten zu fassen, sonst ein halber Yard Verlust).

## Druck auf den QB (Anzeige)

Beim Passspielzug, solange der QB den Ball hat: rotes **!** (nötiger Wurf +1) oder **!!** (+2 oder mehr) beim QB, rote Pfeile bei den Verursachern (freier Verteidiger näher als 3 Kästchen, oder geblockter Rusher näher als 2, der die Tasche eindrückt). Die Anzeige nutzt dieselbe Rechnung wie der Wurf (`druckAuf` in `pass.js`).

## Fangen und Passverteidigung

**Sprungkraft** (1–15) entscheidet zusammen mit der Körpergröße, wer im Duell höher an den Ball kommt (höchstens ±1,5 auf den Wurf).

**Beim Pass**, wenn ein Verteidiger dran ist, wählt die Offense *Normal* oder *Sicher fangen* (+1, keine Drops, geht sofort zu Boden) und die Defense *Auf den Ball*, *Swat*, *Knock Loose* oder *Mann sichern*.

| Skill | Gruppe | Wirkung |
|---|---|---|
| Catch in Traffic | Technik | im Fangduell, wenn der Verteidiger ganz nah ist |
| High Point | Technik | im Fangduell, wenn etwas Abstand ist |
| Toe Tap | Technik | +2 je Stufe, um an der Seitenlinie die Füße im Feld zu halten |
| Diving Catch | Spezialität | rettet knapp verfehlte Bälle, der Receiver liegt danach |
| Einhand-Fang | Spezialität | fängt manchmal trotz knapp verlorenem Duell |
| Swat | Technik | schlägt leichter weg, fängt nie ab |
| Diving PD | Technik | Hechtsprung nach dem Ball, wenn er knapp außer Reichweite ist; daneben liegt er |
| Knock Loose | Technik | schlägt den gefangenen Ball wieder heraus |
| Deflection | Technik | Rusher in der Wurfbahn fälscht ab, auch geblockt; selten Interception |
| Ballhawk | Spezialität | höhere Interception-Chance |
| Lockdown | Spezialität | sein Gegenspieler in Manndeckung ist schwerer anzuspielen |

Ohne gelernte Technik gibt es den üblichen Abzug (`skills.ohne`). Zahlen: `B.fangen` in `js/balance.js`.

### Ballqualität und Tight Spiral

Beim Abwurf: W10 + Genauigkeit für die Weite, weniger für tiefe Würfe (−4), Druck und Werfen im Laufen. Bis 7 schlecht (−3 aufs Fangen), bis 10 ungenau (je zur Hälfte hoch oder niedrig), sonst gut. Hoch: Größe, Sprungkraft, High Point zählen doppelt, leichter abzufangen. Niedrig: −1, nicht abzufangen, keine Yards nach dem Fang. **Tight Spiral** (Technik, QB): schneller, +1 aufs Fangen, halb so oft abgefälscht, schwerer abzufangen. Zahlen: `B.ballart`.

**Quick Release** (↯, Technik, QB): holt ab Stufe I einen Tick kürzer aus, ein Punkt Druck verzieht den Ball nicht, und je Stufe merkt der QB den Druck etwas früher. Träger: Brandt I. Am nötigen Wurf ändert der Skill nichts; das war in der Messung viel zu stark (Sacks von 5,3 auf 1 %). Zahlen: `B.wirkung.quick`, gemessen mit `tests/messung/quick.js`.

### Rausrollen und On the Run

Bei jeder Passfrage kann der QB nach links oder rechts aus der Pocket rollen (einmal je Spielzug, nicht beim Screen). Er läuft `B.lauf.weit` Felder zur Seite, bricht ab, wenn ihm dort ein Rusher auf `abbruch` Felder entgegenkommt, und weicht draußen weiter aus. Nach `frage` Ticks wird neu gefragt.

Würfe aus der Bewegung kosten `abzug` (2) Punkte, gute Fußarbeit nimmt 1 davon. Ein Wurf quer über den Körper (mehr als `quer` Felder gegen die Laufrichtung) kostet `querAbzug` (2) dazu. **On the Run** (⇝, Technik, QB) nimmt je Stufe 1 vom Abzug und ab Stufe II je Stufe 1 vom Querwurf. Träger: Brandt I. Der Computer-QB rollt nur mit dem Skill, und nur unter Druck. Gemessen mit `tests/messung/rausrollen.js`.

### QB Slide

Läuft der QB jenseits der Line of Scrimmage und will ihn jemand tackeln, kann er rutschen: Der Spielzug endet an dieser Stelle, ohne Tackle, ohne Fumble und ohne Fallen nach vorn; die Uhr läuft weiter. Der Computer-QB rutscht, wenn das First Down geschafft ist oder mehr als `B.slide.weit` Yards fehlen, aber nie `B.slide.endzone` Yards vor der Endzone oder beim 4. Versuch vor dem First Down. Gemessen mit `tests/messung/slide.js`.

## Moves

Jeder neue Tackle-Versuch erlaubt einen Move. Jeder weitere im selben Spielzug hat 1 Abzug mehr (`B.tackle.jeWeitererMove`).

Tackles, Moves und Techniken kosten Ausdauer, Spezialitäten am meisten (`B.muede`).

**Hit Stick** (✺, Technik, Linebacker und Safeties): Hartes Treffen kostet keinen Abzug mehr, je Stufe kommen 1,5 Prozentpunkte Fumble-Chance dazu (mal Ballhaltung, Sichere Hände mindert sie), und der Ballträger fällt nicht mehr nach vorn. Wer ihn hat, trifft auch als Computer und beim Sack hart. Träger: Keller und Schulz I. Zahlen: `B.hitstick`, gemessen mit `tests/messung/hitstick.js`.

## Positions-Skills

Ohne den Skill ändert sich nichts. Zahlen: `B.wirkung`.

| Skill | Gruppe | Wirkung je Stufe |
|---|---|---|
| YAC Attack | Technik | nach dem Fang ein Antritt, der erste Tackle wird schwerer (nicht bei Sicher fangen und niedrigem Ball) |
| Pocket Presence | Spezialität | 25 % Chance, einmal je Spielzug dem Sack auszuweichen; merkt eher, wann ein Step-up geht |
| Shed | Technik | löst sich beim Lauf eher vom Block |
| Wrap Up | Technik | Bonus beim Tackle |

## Laufblock-Skills
Wie die Positions-Skills: ohne den Skill ändert sich nichts. Zahlen: `B.wirkung`.

| Skill | Gruppe | Wirkung je Stufe |
|---|---|---|
| Drive Block | Technik | schiebt beim gewonnenen Laufblock deutlich weiter |
| Pull Lead | Technik | Bonus im Block, nachdem er gepullt ist |
| Second Level | Technik | 25 % Chance, den D-Liner stehen zu lassen und einen Linebacker zu nehmen (einmal je Spielzug) |
| Pancake | Spezialität | der Gegner liegt schon bei knapperem Sieg flach |

## Blitz gegen den Pass

Mehr als vier Rusher sind ein Blitz. Der Computer-QB erkennt das je nach Pass Awareness (`B.cpuQb.heissAb`) und nimmt dann schwerere Würfe, unter Druck auch den gewagten tiefen Ball (`wagnis`). In den Blitz hinein läuft er nur durch eine echte Lücke. Beim Zone Blitz verteilen sich die kurzen Zonen über die ganze Breite und reagieren schneller. Wer die Deckung nicht liest, trifft schwerer in enge Fenster (`B.deckung`). Gemessen mit `tests/messung/blitz.js`.

## Manndeckung

Der Manndecker eines Backs wartet `B.reaktion.manWartet` Felder vor der Line. Wer einen anderen Receiver deckt, schaut auf seinen Mann und merkt erst nach `manRuecken` Takten, dass der Ball woanders gefangen wurde. Gemessen mit `tests/messung/manndeckung.js`.

## Blickkegel und Progression

Der Blick wandert in einem Zug von einer Seite des Felds zur anderen, Backs kommen zuletzt. Auf welcher Seite er anfängt, steht je Konzept in `LESE_START` (`js/daten.js`). Der QB schaut auf Read 1 und geht nach der ersten Frage alle paar Takte weiter, mit höherer Pass Awareness schneller (`B.blick.dauer`, `jePas`). Beim Screen bleibt er auf seinem Mann. Der Kegel ist je nach Pass Awareness 50° bis 110° breit. Der Wurf zum aktuellen Read ist um 1 leichter, am Rand daneben um 1 schwerer, weit daneben um 2. Ein Receiver an der Line oder dahinter (die Notlösung) kostet höchstens 1. Wer in den Kegel gerät, den bemerkt er auch auf der blinden Seite. Gemessen mit `tests/messung/blick.js`.

## Blinde Seite

Die blinde Seite liegt gegenüber der Wurfhand. Bisher werfen alle rechts, also links vom QB; das Feld `hand` ist vorgesehen. Im toten Winkel ist, wer mehr als `B.blind.seit` Felder zu dieser Seite steht und nicht klar vor ihm. Rechts und vorn bemerkt der QB Druck sofort, von dort erst nach `B.blind.verzug` Ticks: je Punkt Pass Awareness weniger (`jePas`), Pocket Presence hilft auch. Trifft ihn ein Verteidiger von dort, bevor er ihn bemerkt hat, steigt die Fumble-Chance um `B.blind.fumble`. Hit Stick und Blindside addieren sich nicht, es zählt der größere Zuschlag. Die Meldung beginnt dann mit „Blindside!“. Gemessen mit `tests/messung/blind.js`.

## Diving PD

Kommt der Ball an und steht kein Verteidiger in Reichweite (`B.ball.reichweite`), aber einer knapp dahinter (`B.hechtpd.weite`, aus dem Sprint etwas mehr), kann er sich nach dem Ball werfen. Das zählt nur, wenn der Pass sonst gefangen würde: Gelingt es, ist er unvollständig, eine Interception gibt es daraus nicht. Gesprungen ist gesprungen: Er liegt in jedem Fall, bei Misserfolg hat der Receiver freie Bahn. Die Chance hängt an Abstand, Coverage, Sprungkraft, Tempo und dem Skill *Diving PD* (Technik, ohne Skill mit Abzug). In der Defense fragt das Spiel bei der Ankunft, der Computer springt ab `B.hechtpd.cpuAb` und in der Endzone immer. Gemessen mit `tests/messung/hechtpd.js`.

## Diving Tackle
Technik: jeder, ohne Skill mit Abzug (`B.skills.ohne`). Möglich, wenn der Ballträger knapp außer Reichweite ist und davonzieht,
einmal je Verteidiger und Spielzug. Gelingt er, liegt der Läufer; sonst liegt der Verteidiger. In der Defense entscheidest du,
der Computer hechtet mit Skill oder als letzter Mann. Zahlen: `B.dive`.

## Schwung beim Springen
`schwung` = aktuelles Tempo im Verhältnis zum Höchsttempo (0 = steht, 1 = Sprint).
- Diving Tackle: aus dem Sprint größere Reichweite (`B.dive.weiteSchwung`) und bessere Chance (`B.dive.schwung`).
- Sprung zum Ball: wer mehr Schwung hat als sein Gegenspieler, ist im Vorteil (`B.fangen.schwung`).
- Diving Catch: aus dem Lauf leichter, aus dem Stand schwerer (`B.fangen.diveSchwung`).

Deflections an der Line bleiben davon unberührt.

## Bewegung
- Block-Schub verteilt sich auf mehrere Ticks (`B.schub`), niemand springt mehr.
- Verfolger halten auf die vorausberechnete Position zu; nur der Nächste geht direkt drauf, die anderen halten Spuren daneben (`B.verfolgen`).
- Mitspieler ohne Block halten 1,05 Kästchen Abstand.
- Positionen ohne `rbk`, `pbk`, `prs` oder `rst` rechnen mit `B.ohneWert`.

## Freier Ball (Fumble)
`js/ball.js`, Zahlen in `B.lose`. Auslöser: hartes Tackle (deine Defense), verwackelter Toss, misslungene Reverse-Übergabe.
- Der Ball springt und rollt, alle laufen hin; wer das Würfeln mit Run Awareness und Konzentration verliert, reagiert später.
- Wer am Ball ist: Konzentration + Kraft + W10 entscheidet das Gerangel, dann W10 + Konzentration zum Festhalten.
- Auslöser außerdem: jedes normale Tackle mit kleiner Chance (`B.fumble`, beim Sack deutlich höher, beim sicheren Umklammern halb) und schlechte Snaps (Shotgun 1,2 %, Pistol 0,9 %, Center 0,3 %).
- Ohne Gegner in der Nähe (`platz`) wird der Ball aufgehoben und gelaufen, sonst wirft sich der Spieler drauf.
- Offense sichert: nächster Versuch vom Fundort. Defense sichert oder trägt ihn zurück: Ballbesitz wechselt. Erreicht sie die Goal Line, sind es 6 Punkte.
- Seitenaus: die Offense behält den Ball. Durch die gegnerische Endzone: Touchback.
- Beim Punt- und Kickoff-Return wirft sich jeder drauf, es gibt keinen zweiten Rücklauf.

## Ballhaltung
Zahlen: `B.halten`. Das Spiel wählt selbst, je nach freien Gegnern in der Nähe.

| Haltung | wann | Fumble-Faktor | Folge |
|---|---|---|---|
| locker | kein Gegner in der Nähe | 2 (von hinten 3) | volles Tempo |
| normal | ein Gegner in der Nähe | 1 | – |
| fest | zwei Gegner dicht dran | 0,4 | etwas langsamer, kein Stiff Arm und kein Spin Move |

Lockern geht sofort, Nachfassen hängt an Disziplin und Konzentration. Der QB hält den Ball beim Ausholen offen.
Beim Tackle kannst du „Ball sichern“ wählen: kein Move, dafür fest bis zum Ende des Spielzugs. Der Computer tut das mit Führung im letzten Viertel.

## Eigene Teams
**Freie Aufteilung:** Mit genau 43 Spielern teilt ein Team seine Plätze selbst auf, zum Beispiel RB3, WR7, LB6 oder DB10 statt TE3 oder DL7. Dann kommt niemand aus dem Grundkader. Steht ein Platz in der Formation, den das Team nicht hat, springt der nächste derselben Position ein, sonst die ähnlichste (`AUSHILFE` in js/regeln.js). Zusätzliche Plätze sitzen auf der Bank. Mindestens nötig: 1 QB, 1 RB, 1 TE, 4 WR, 5 OL, 5 DL, 3 LB, 6 DB, K und P. Mit weniger als 43 Zeilen füllt wie bisher der Grundkader auf.

**Weitere Spalten** (alle freiwillig): Spitzname, Rolle (MIKE, Nickel …) sowie Volk, Archetyp, Talent und Grad. Die letzten vier gehören zusammen; nur mit ihnen hat das Team einen Teamgrad.

Unter „Teams …“ lässt sich jedes Team als Tabelle anzeigen, kopieren oder speichern, ändern und wieder laden.
Die Tabelle hat drei Kopfzeilen (Team, Niveau Offense, Niveau Defense) und eine Zeile je Spieler (43 Plätze, `K` und `P` sind Kicker und Punter).

- Werte: ganze Zahlen von 1 bis 15. Größe 120–230 cm, Gewicht 60–200 kg, Nummer 0–99.
- Skills: Namen mit Stufe 1 bis 3, durch Komma getrennt, zum Beispiel `Juke 2, Cut Block 1`.
- Niveau (−5 bis 5): Aufschlag auf alle Werte wie bei All-Stars und Amateuren. Es wirkt gegen den Gegner abgeschwächt (`B.staerke`).
- Leere Zellen und fehlende Zeilen kommen aus dem Grundkader.
- Gespeichert wird im Browser (`localStorage`). Zur Sicherung die Datei aufheben.

## Situations-Skills
Sie wirken nur in ihrer Lage und zeigen dann ein leuchtendes Zeichen am Helm. In Special Teams wirken sie nicht.
↺ Comeback Kid wirkt für die Offense bei Rückstand in der zweiten Halbzeit und im Drill.

| Skill | wirkt | für |
|---|---|---|
| ♛ Clutch | 4. Viertel, höchstens 8 Punkte Abstand | beide Seiten |
| ③ Third Down | 3. und 4. Down | beide Seiten |
| ◈ Red Zone | Ball höchstens 20 Yards vor der Endzone | Offense |
| ⊓ Goal Line Stand | Ball höchstens 5 Yards vor der Endzone | Defense |
| ◷ Two-Minute | letzte 2 Minuten einer Halbzeit und im Drill | beide Seiten |

Je Stufe +0,5 auf Technik-, Block- und Mentalitätswerte und Agilität (nicht auf Schnelligkeit), zusammen höchstens +1,5 (`B.lage`).
Kleine Boni reichen: Ab +2 auf einen guten Receiver sprang die Quote für ein First Down bei 3. und 10 im Test von 25 % auf 40 %, weil der Computer-QB dann viel früher wirft.

## Allgemeine Skills
Zahlen in `B.allgemein`, Werte je Stufe.

| Skill | Wirkung |
|---|---|
| ♥ Eisenlunge | 15 % weniger Ermüdung |
| ↟ Stehaufmännchen | 20 % kürzer am Boden |
| ◍ Sichere Hände | 25 % weniger Fumbles, schwerer herauszuschlagen |
| Ⓒ Kapitän | Mentalität (Awareness, Konzentration, Disziplin) aller Mitspieler +0,5, solange er spielt |

Vom Kapitän zählt je Seite nur der höchste. Offense, Defense und Special Teams ergeben sich daraus, wer gerade auf dem Feld steht.

## Fangen: zu Boden, fallen lassen, Rückpass

- Wer beim Fang zu Boden geht (sicher gefangen, tiefer Ball, Diving Catch), ist erst down, wenn ihn ein Verteidiger in Tackle-Reichweite berührt. Sonst steht er auf (`B.liegen.fang`, Agilität, Gewicht, Stehaufmännchen) und läuft weiter.
- Fallen lassen: nur wenn er mindestens `B.fangen.lassenAbYards` hinter der Line zu Boden ginge und sofort berührt würde. Der Computer lässt dann immer fallen.
- Rückpass (Fangpunkt mehr als `B.fangen.rueckAb` Felder hinter dem Werfer): Wird er nicht gefangen, ist der Ball ein freier Ball. Zurzeit hat kein Spielzug im Playbook einen Rückpass.

## Step-up und Chip

- Step-up: Kommt ein Edge Rusher von außen auf die Tiefe des QB und ist die Mitte frei, rückt der QB `B.stepUp.weit` Felder nach vorn. Ob er es merkt, hängt an Pass Awareness und Pocket Presence. Rusher, die dann hinter ihm sind, laufen vorbei.
- Zip: Wirft er aus dem Step-up (mindestens `B.stepUp.zipAb` vorgerückt, kein Verteidiger direkt an ihm), fliegt der Ball um den Faktor `B.stepUp.zip` schneller.
- Chip (Route `Chip`): Der RB wartet neben der Pocket, stößt den Edge Rusher auf seiner Seite an (Pass Block gegen Pass Rush) und läuft dann flach raus. Währenddessen ist er nicht anspielbar.
- Steht ein Receiver hinter dem QB, steht „Rückpass!“ an der Wurfoption.
- Spielzüge: „Chip und Hitches“ (kurz), „Chip Smash“ (mittel).

## Quick Slant

Route `Quick Slant`: 3,5 Yards Antritt, dann schräg nach innen. Der Spielzug „Quick Slants“ fragt den Wurf schon bei `first: 6` ab. Der ältere `Slant` bleibt als längere Variante (5 Yards Antritt).

## Special-Teams-Skills

Nur mit Skill, Werte in `B.spezial`, Angaben je Stufe. Alle Testteams haben dieselben Träger.

| Skill | Träger | Wirkung |
|---|---|---|
| Ice in the Veins | alle Kicker | unter Druck (knappe Schlussphase) halbe Nervosität und 5 % weniger Streuung |
| Coffin Corner | alle Punter | trifft das Aus eher; ein Ball, der in die Endzone ginge, bleibt zu 20 % kurz davor |
| Return Ace | Petit (WR3) | erster Tackle geht zu 35 % ins Leere; +1 Run Awareness und Konzentration beim Return; wird eher Returner |
| Gunner | Sommer (WR1), Moreau (TE2) | in der Deckung 7 % schneller, kommt leichter am Jammer vorbei |
| Block Artist | Voigt (DL5), Santos (LB3) | kommt öfter ungeblockt durch und reicht weiter an den Kick |

Messskripte: `tests/messung/special.js`, `tests/messung/pass.js`.

## Fußarbeit

Zahlen in `B.fuss`. Fängt ein Receiver näher als `nah` Felder an der Seitenlinie, würfelt er W10 + Fußarbeit (+`toeTap` je Stufe) gegen `noetig` (direkt auf der Linie `schwerer` mehr); sonst ist der Pass unvollständig. Gemessen mit `tests/messung/seite.js`: rund 9 % der Fänge sind an der Linie, davon misslingt etwa jeder fünfte.

## Hebel und Get Low

Im Block (Laufblock, Schieben, Bull Rush) bekommt der Kleinere je cm Unterschied `B.hebel.jeCm` Würfelpunkte, höchstens `hoechst`. **Get Low** (▽, Technik) legt je Stufe `getLow` dazu, und bei Kleineren noch bis `getLowDeckel` mehr. Träger: Kraus (C) und Tanaka (NT). Teams dürfen Spieler ab 120 cm haben. Gemessen mit `tests/messung/hebel.js`.

## Masse im Block

Gegenstück zum Hebel: Wiegt jemand mehr als das `B.masse.ab`-fache seines Gegenübers, bekommt er im Blockduell (Laufblock, Bull Rush) `(Gewichtsverhältnis − ab) × faktor` Würfelpunkte, höchstens `hoechst`. Unterhalb der Schwelle (etwa Lineman gegen Linebacker) ändert sich nichts. Leichte Zwerge verlieren dadurch einen großen Teil ihres Hebelvorteils. Gemessen mit `tests/messung/zwerge.js`.

## Besoldungsgrade und Archetypen

Erfahrung steht im Besoldungsgrad von K 1 bis K 10 (js/laufbahn.js).

- **Anwärter (K 1):** Startwerte der Position, dazu Archetyp, Volk (höchstens 1 Punkt je Wert) und etwas Streuung. Der Schnitt liegt bei etwa 7, die Kernwerte der Position darüber. Ein Skill auf Stufe I.
- **Beförderung:** eine Skill-Stufe und 3 Punkte, beides frei wählbar. Stärken des Archetyps kosten 1 Punkt, alle anderen Werte, Schnelligkeit und Sprungkraft 2. Übrige Punkte bleiben erhalten.
- **Grenzen:** Talent 1 bis 5 bestimmt, wie weit ein Wert steigen kann. Schnelligkeit und Sprungkraft steigen im ganzen Leben um höchstens 2. Skill-Stufe II gibt es ab K 3, Stufe III ab K 6, den Kapitän ab K 5.
- **Teamgrad:** Durchschnitt der Grade, gewichtet nach `GEWICHT` in js/laufbahn.js, also danach, was ein Star auf dem Platz bringt. Gemessen mit `tests/messung/positionen.js` (500 Spiele je Platz, K 10 statt K 5, Punkte je Spiel, ±0,8): QB +4,0; ganze OL +3,2; TE1 +3,0; WR3 +2,2; WR1 +1,7; DT zusammen +1,8; DE zusammen +1,2; RB +0,7; Safetys +0,7. FB, LB, CB, WR2, WR4, K und P liegen im Rauschen.
- **Stars der Ligateams:** zu 87 % der Quarterback, sonst verteilt wie die Köpfe der acht Teams (`STERN`).
- **QB-Typen** auf K 9 gegen einen zufälligen Typ: Stratege 47 %, Kanonenarm 58 %, Läufer 49 % (vorher 28 %), je 500 Spiele, ±4.
- **Dämpfung:** Treffen Teams mit verschiedenem Teamgrad aufeinander, gleicht das Spiel einen Teil aus (`B.staerke.jeGrad`), ähnlich wie bei den All-Star-Teams.
- **Erfahrung:** Jeder im Kader bekommt je Spiel 5 Punkte, bis zu 35 für den Einsatz und bis zu 25 für gute Aktionen (`ERFAHRUNG` in js/laufbahn.js). Gemessen mit `tests/messung/erfahrung.js`: Die festen Stammspieler (auch WR1 bis WR3 und LB1 bis LB3) bekommen im Schnitt 40 bis 50, Ersatzleute 7 bis 30. WR4 (17), LB4 (8) und TE2 (27) stehen selten auf dem Feld und liegen bei den Ersatzleuten. Für LB, WR, TE und FB zählt der Einsatz schon bei weniger Spielzügen voll (`vollPos`). Die erste Beförderung kostet 80, jede weitere 30 mehr.
- **Laufbahn (Test):** eigenes Team ab K 1 mit Beförderungen zwischen den Spielen (js/aufstieg.js), gespeichert im Browser.
- **Timeouts des Computers:** vor der Halbzeit in der letzten Minute mit eigenem Ball (nicht tief in der eigenen Hälfte und nicht vor einem Punt) und vor deinem 3. oder 4. Versuch, wenn noch mindestens 40 s bleiben und du nicht in Field-Goal-Nähe bist; am Spielende bei Rückstand (`B.spiel`). Gemessen mit `tests/messung/timeouts.js`, 200 Spiele: 2. Viertel 0 → 1,15 Timeouts je Spiel, letzte zwei Minuten vor der Halbzeit 1,5 → 2,0 Punkte für den Computer, Siegquote unverändert 70 %.
- **No Huddle:** 8 Sekunden zum Aufstellen, dazu der Weg des Letzten von seinem Platz nach dem Spielzug bis zu seinem Platz an der neuen Line of Scrimmage, im Trab (45 % seines Tempos). Meist 13 bis 16 Sekunden, nach langen Spielzügen um 20, höchstens 25. Der Spike geht 6 Sekunden schneller. Gilt auch für den Computer und den Two-Minute Drill (`B.uhr.ohneHuddle`).
- **Spieldauer:** 3, 5, 8 oder 15 Minuten je Viertel. Mit 15 Minuten kommen zwei gleich starke Teams auf rund 147 Spielzüge und 32 Punkte zusammen. Die Erfahrung in der Laufbahn hängt nicht von der Dauer ab: Der Bonus für gute Aktionen wird auf 5 Minuten umgerechnet.
- **Spiegeln:** ⇄ tauscht links und rechts für den ganzen Spielzug (Aufstellung, Routen, Laufrichtung) oder für die ganze Ansage der Defense. Die Linemen behalten ihre Seite. Der Computer spiegelt in Offense und Defense jeden zweiten Spielzug (`B.cpuSpiegel`). Die Front richtet sich immer nach der starken Seite der Offense, eine gespiegelte Ansage steht andersherum.

## Triple Option und Toss

Triple Option (js/option.js, Zahlen in `B.option`), nur aus der Flexbone der Amtsschimmel. Der äußere Verteidiger auf der gewählten Seite wird nicht geblockt.

- **Read:** Geht er nach innen, lohnt sich das Ziehen, bleibt er außen, die Übergabe an den Fullback. Ob der QB ihn richtig liest, hängt an seiner Run Awareness; sonst steht dort „schwer zu lesen“. Verteidiger mit wenig Disziplin gehen öfter auf den Ersten.
- **Pitch:** Stellt ein Verteidiger den QB, pitcht er oder läuft weiter (höchstens zweimal gefragt). Ein Verteidiger dicht am QB macht den Pitch unsicherer.
- **Defense:** Du entscheidest für den freien Verteidiger, der Computer würfelt.
- Gemessen mit `tests/messung/option.js`, 1.800 Versuche: Ø 4,5 Yards; Übergabe 4,3, Pitch 5,8 (19 % über 10 Yards), QB 3,3. Geraten statt gelesen 2,5, immer falsch gelesen 0,5.

Toss: Ein Tackle zieht heraus, die übrigen Linemen haben wie bei anderen Läufen feste Gegenspieler (fehlte bis 01.01.2027, dadurch kam ein Defensive Tackle ungeblockt durch). Innere Linemen der Defense merken den Toss bei W10 + Run Awareness unter `B.toss.merken` erst `stun` Takte später. I-Formation vorher Ø −1,1 Yards, jetzt 5,0; je Formation 3,8 bis 6,0.

## Der QB läuft selbst

Zahlen in `B.scramble` und `B.cpuQb`. Der QB sucht sich die beste Lücke an der Line, darf auch hinter der Line ausweichen, und die Passdeckung merkt es erst nach `merken` Takten. Der Computer läuft umso eher, je beweglicher sein QB ist, und slidet mit einem beweglichen QB nicht mehr nur wegen eines weiten Wegs. Ein Läufer auf K 9 kommt damit auf rund 3 bis 4 Yards je Lauf (vorher 1,0).

## Die acht Teams der Liga

Kader in `js/kader.js`, erzeugt auf dem Branch `welt` aus den Profilen der Welt (Anleitung: `docs/welt/teams/werte/uebernahme.md` dort). Playbook und Trainer kommen über `buch` mit. Ganze Spiele beginnen mit Garde-Falken gegen Rammböcke. Die alten Testteams stehen weiter unter „Offense und Defense mischen“ und in den Übungen.

Siegquoten jeder gegen jeden (`tests/messung/trainer.js` mit `liga_…`, 350 Spiele je Team, ±5): Goldmacher 55, Amtsschimmel 55, Die Mauer 53, Rammböcke 52, Garde-Falken 50, Die Schatten 48, Sturmvögel 46, Jäger 42 %.

**Farben** (`js/farben.js`, aus `docs/welt/uniformen.md`): Jedes Team trägt seine Hauptfarbe. Sind sich beide zu ähnlich, wechselt der Gegner zur Zweitfarbe, und erst wenn das nicht reicht, dein Team. Ähnlich wird auch für Rot- und Grünblinde gerechnet (`ABSTAND.team`). Der Rand am Helm trennt dunkle und rasenähnliche Farben vom Feld. In 44 von 64 Paarungen tragen beide ihre Hauptfarbe. Ohne Ligateam bleibt es bei Orange und Violett.

## Trainer

Ein Coach für alle Computerteams, je Team ein Profil (`TRAINER` in js/trainer.js, gleicher Schlüssel wie das Playbook): Mischung aus Lauf und Pass, Lieblingsspielzüge, Sturheit, Mut beim 4. Versuch, Deckungen und Blitze. Alle acht Teams haben eines, die Liga spielt neutral. Beim Spielstart lässt sich ein Trainer samt Playbook frei wählen.

- **Sturheit:** 0 = stellt um, 1 = bleibt beim Plan. Ein lernender Trainer ruft gegen ein Laufteam öfter Run Fit und schwere Fronts, auch gegen dich.
- **Täuschung:** `bluff` wie oft, `zeigt` Anteil Show Blitz, `tarnt` wie oft ein Blitz getarnt ist. Die Schatten verschleiern 60 %, Zapf 3 %, Zink tarnt nie einen Blitz.
- **Manndeckung:** `mann` verteilt „Mann“ auf Cover 1, Cover 0 (Quill) und 2 Man Under (Schatten).
- **Tempo:** Sekunden je Huddle, bei Rückstand die kürzere, bei Führung die längere Zeit. Lauterbach 32 bis 40, Zapf 34 bis 36, Zink 24 bis 28, Quill und Wolkenstein 22 bis 26, die Schatten 22 bis 38, sonst 30.
- **Fake Punt:** Quill doppelt, die Schatten zweieinhalbmal so oft.

Jeder gegen jeden mit gleichen Spielern (`tests/messung/trainer.js`, 630 Spiele je Trainer, ±4 Punkte):

| Trainer | Siege | Lauf | kurz | mittel | tief | Blitz | Täuschung |
|---|---|---|---|---|---|---|---|
| Mutter Grobe | 51 % | 62 % | 17 % | 15 % | 7 % | 19 % | 10 % |
| Oberst von Trott | 47 % | 26 % | 36 % | 33 % | 4 % | 10 % | 25 % |
| Amtsrat Zapf | 47 % | 38 % | 39 % | 22 % | 2 % | 5 % | 3 % |
| Direktor Lauterbach | 50 % | 49 % | 29 % | 15 % | 7 % | 8 % | 5 % |
| Obervollstrecker Zink | 53 % | 39 % | 36 % | 15 % | 9 % | 36 % | 10 % |
| Professor Quill | 51 % | 12 % | 22 % | 28 % | 38 % | 40 % | 28 % |
| Kapitänin Wolkenstein | 47 % | 17 % | 22 % | 30 % | 31 % | 13 % | 21 % |
| Der Trainer | 53 % | 33 % | 23 % | 27 % | 17 % | 10 % | 61 % |

Die Anteile der Schatten stammen aus Spielen gegen den neutralen Coach. Ändert sich eine Deckung oder ein Blitz, müssen alle acht neu gemessen werden.

## Blitz, schwere Formationen, Reverse

- **Blockzuteilung** (`B.blockZuteilung`): Kommen mehr Rusher als Linemen, bleibt der frei, der am weitesten vom Laufweg oder QB entfernt ist. Vorher blieb der Linebacker mitten in der Lücke frei.
- **Manndeckung auf einen Back** (`B.reaktion.manWartet`): Der Verteidiger wartet vor der Line, statt ins Backfield zu rennen.
- Läufe aus weiten Formationen gegen den A-Gap Blitz: −3,9 → 0,5 Yards (`tests/messung/druck.js`). Blitze mit Cover 1 sind gegen den Pass weiter sehr stark (1 bis 3 Yards), Zone Blitz sehr schwach (8 bis 10).
- **Schwere Formationen** (höchstens ein Receiver): Die Defense erwartet den Lauf, blockt besser dagegen (`B.laufblock.erwartet`) und reagiert früher (`B.reaktion.schwer`). Ø 6,2 → 4,8 Yards.
- **Reverse:** Der Receiver ist nach der Übergabe schneller (`antritt`), die Täuschung wirkt auch auf geblockte Verteidiger (`imBlock`). Ø 1,6 → 4,4 Yards, gut ein Drittel der Versuche ohne Raumgewinn.

## Gangarten (Schritt 1: Ballträger und Pursuit)

Werte in `B.gang`, Code in `laufe()` (js/bewegung.js). Wer den Ball trägt oder ihm nachläuft, hat Schwung:

- **Sprint** 100 %, **Lauf** 78 % des Höchsttempos. Der Ballträger sprintet, sobald im Umkreis und voraus niemand frei ist. Verfolger sprinten und bremsen kurz vor dem Tackle ab.
- **Antritt:** Aus dem Stand dauert es einige Takte bis zum vollen Tempo, mit viel Sprungkraft weniger.
- **Cuts:** Bis 35° + 5° je Punkt Agility kosten sie nichts, im Sprint nur bis zu 60 % davon. Schärfere Wechsel kosten Tempo, eine Kehrtwende alles.
- **Blickrichtung:** `blick(p)` in Bogenmaß. Wer läuft, schaut in seine Richtung, sonst zum Ball. Gedacht als Grundlage für den Vision Cone (#12).
- **Blocker** stellen sich beim Lauf zwischen ihren Gegner und den Läufer (`blockWinkel`).
- **Offenes Feld:** Ist ab 7,5 Yards hinter der Line kein zweiter Verteidiger nah, sitzt ein Tackle deutlich seltener (`B.tackle.offen`).
- **Winkel:** Jeder Verteidiger schätzt den Abfangpunkt je Spielzug etwas falsch ein (`B.verfolgen.irrtum`).
- **Kickoff Returns** haben eigene Tempowerte in `B.ko`, Punt Returns behalten die in `B.st`.

Vorher → jetzt: Läufe über 20 Yards 0,8 → 2,3 %, Fänge über 20 Yards rund 10 → 11,5 %, Pässe 6,0 → 6,6 Yards je Versuch, Läufe im Ligamix 4,4 Yards (NFL 4,3), Kickoff Returns 20 → 27 Yards. Messungen: `tests/messung/lauf.js`, `returns.js`, `pursuit.js`, `tests/nfl.js`.

## Coverage (Gangarten, Schritt 2)

Werte in `B.deckgang`, Code in `decke()` und `mussMit()` (js/bewegung.js). Gilt für Manndeckung und tiefe wie kurze Zonen.

- **Blick zum QB:** Ein Verteidiger läuft zuerst nur seitwärts (85 %), rückwärts (70 %) oder nach vorn (100 %). Aus dieser Haltung stößt er sich sofort zum Ball ab.
- **Hüftdrehung:** Kommt der Receiver tief an ihm vorbei (`polster`) oder ist er zu weit weg, dreht der Verteidiger sich um und rennt mit. Das dauert 5 Takte, je Punkt Agility und Footwork rund 1 Takt weniger oder mehr. Gute Coverage dreht früher.
- **Rücken zum QB:** Er sieht den Wurf erst später, außer der Ball geht zu seinem Mann. Für ein Comeback oder nach einem kurzen Fang muss er erst bremsen.
- **Doppelbewegungen** (Slant-and-Go, Stop-and-Go, Post-Corner) halten ihn kurz fest, bei wenig Disziplin länger.
- **Überlaufen:** Ist der Receiver tief gleichauf oder vorbei, wird der Wurf trotz kurzem Abstand leichter (`ueberlaufen()` in js/pass.js).
- **Anzeige:** Spitze am Helm der Deckung, gelb = Blick zum QB, weiß = umgedreht.

Vorher stand jeder Manndecker bei fast jeder Route 1,2 Felder vor dem Receiver, egal wie wendig er war. Jetzt (`tests/messung/coverage.js`, schlechtester Moment, negativ = überlaufen): Go steif 0,2, wendig 0,9 Felder; Slant-and-Go steif −0,5, wendig 1,0; Comeback und Dig öffnen sich gegen steife Corner deutlich länger.

## Routen (Gangarten, Schritt 4)

- **Antritt:** Receiver brauchen zwei bis drei Takte bis zum vollen Tempo (`B.route.antritt`).
- **Cuts:** Bis 30° + 6° je Punkt Footwork kosten nichts. Darüber geht Tempo verloren, gutes Route Running behält mehr davon.
- **Verzögerung:** Der Manndecker sieht seinen Mann rund 3 bis 4 Takte verspätet und rechnet geradeaus weiter (`vermutet()`). Auf gerader Strecke stimmt das, nach einem Cut liegt er daneben. Mehr Route Running als Coverage verlängert das, umgekehrt verkürzt es sich. Das ersetzt die frühere Pause des Verteidigers beim Haken.

Abstand im besten Moment in Feldern, rohe und saubere Receiver (`node tests/messung/coverage.js 200 0 wr`): vorher Curl 1,4 und 1,4, Comeback 1,4 und 1,4. Jetzt Curl 1,5 und 3,2, Comeback 1,5 und 3,5, Dig 1,6 und 2,3. Zusammen mit dem Vision Cone (#12) nachgestellt:

- **Freier Manndecker:** Bleibt sein Mann zum Blocken zurück, geht der Verteidiger ab Takt 5 in die Mitte, 8 Felder tief (`B.reaktion.freiNach`, `freiTiefe`). Vorher stand beim LB und A-Gap Blitz niemand tief, ein Slant brachte dort im Schnitt 26 Yards, jetzt 13.
- **Beim Fang:** Wer schon am Receiver dran ist, hat vier Takte lang keinen Abzug fürs offene Feld (`B.tackle.nachFang`).
- **Computer-QB:** Gegen den Blitz wirft er keine schwereren Bälle mehr als sonst (`B.cpuQb.heiss` 0 statt 1).

Ligawerte: 64,3 % komplett, 7,1 Yards je Versuch, Sacks 7,1 %, INT 1,2 %, Lauf 4,5 Yards. Blitze mit Cover 1 lassen 6,1 bis 6,7 Yards zu (vorher mit dem Vision Cone allein bis 9), Sacks dabei 4 bis 9 %.

## Pass Protection und Ausdauer (Gangarten, Schritt 3)

- **Kick Slide:** Ein Lineman schaut seinen Rusher an und gleitet. Nach vorn volles Tempo, seitwärts und rückwärts 62 %, je Punkt Agility und Footwork 6 Punkte mehr oder weniger (`B.gleiten`, `gleite()` in js/bewegung.js). Ist der Rusher vorbei, dreht er sich um und rennt hinterher.
- **Edge Rush:** Der Bogen außen herum ist enger (`B.rush.bogen` 2,2 statt 5 Felder). Vorher kam kein Edge Rusher je außen herum an.
- **Bull und Inside Rush** schieben stärker, ein geschlagener Lineman braucht 8 statt 7 Takte.
- **Wurf:** Die freie Weite ohne Aufschlag ist 6,5 statt 8 Yards, weil die Pocket sauberer ist.
- **Ausdauer:** Sprinten kostet 25 % mehr, Gleiten 20 % weniger als normales Laufen (`B.muede.sprint`, `seit`). Im Schnitt werden alle gleich müde wie vorher.

Speed Rush, freier Rusher am QB bis Takt 25 (`tests/messung/protection.js`): steife Line 34 %, mittlere 22 %, wendige 15 %. Vorher in allen Fällen 20 %. Ligawerte (`tests/nfl.js`): 64,1 % komplett, 6,6 Yards je Versuch, Sacks 3,2 → 6,5 %, Lauf 4,4 Yards.

## Pursuit

Zahlen in `B.verfolgen`, Code in js/bewegung.js. Die Verteidiger laufen nicht mehr dorthin, wo der Ballträger ist, sondern dorthin, wo er hinwill.

- **Abfangpunkt:** Aus seinem Weg (erst die Lücke, dann nach vorn und in Laufrichtung) rechnet jeder den frühesten Punkt aus, den er rechtzeitig erreicht. Wie genau er ihn trifft, hängt an der Run Awareness. Unter `nah` Feldern geht jeder direkt drauf.
- **Rollen:** Die vier Schnellsten greifen an, der Tiefste bleibt als Absicherung `polster` Felder vor dem Läufer, alle anderen halten eine eigene Bahn innen oder außen.
- Gemessen mit `tests/messung/pursuit.js`, rund 4.500 Spielzüge, vorher → jetzt: freie Verteidiger im Umkreis von 5 Yards am Ende eines Laufs 3,4 → 2,8; vier oder mehr 43 → 25 %; niemand mehr vor dem Läufer 9 → 0 %. Läufe Ø 5,1 → 5,1 Yards, mittlere und tiefe Fänge 10,9 → 10,0.
- Kickoff Return 20,7 → 20,0 Yards, Punt Return 11,4 → 10,8.

Ein Ballgewinn der Defense in der Endzone, die die Offense verteidigt, ist ein Touchdown, auch wenn sich der Verteidiger nur darauf wirft, bei einer Interception und bei einem Fumble des Returners (`defTouchdown` in js/ball.js).
