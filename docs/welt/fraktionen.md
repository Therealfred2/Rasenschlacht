# Die acht Fraktionen

Falken, Rammböcke, Sturmvögel, Mauer, Jäger und Schatten gibt es schon im Spiel, bisher aber jeweils nur als Offense **oder** Defense. Neu sind Goldmacher und Amtsschimmel.

| Team | Fraktion | Stil | Im Spiel |
|---|---|---|---|
| Garde-Falken | Königliche Garde | ausgeglichen | Offense „Falken“, Defense „Ausgeglichen“ |
| Rammböcke | Hüttenwerker | Lauf, Kraft | Offense |
| Sturmvögel | Luftschiffer | Pass, Tempo | Offense |
| Die Mauer | Zuchthaus Eisenwall | gegen den Lauf | Defense |
| Die Jäger | Steuerfahndung | Pass Rush | Defense |
| Die Schatten | Geheimpolizei | Coverage | Defense |
| Goldmacher | Alchemistenclan | Risiko, große Spielzüge | neu |
| Amtsschimmel | Beamtenschaft | Übersicht, wenig Fehler | neu |

## Garde-Falken
**Fraktion:** Die Königliche Garde bewacht ein Schloss, dessen Bewohner niemand mehr sieht. Sie marschiert trotzdem täglich auf.
**Heimspiel:** der Exerzierplatz. Der Rasen wird mit dem Lineal geschnitten.
**Stärke:** keine Schwäche. **Schwäche:** keine Stärke, die ein Spiel allein entscheidet.
**Spruch:** „Befehl ist Befehl. Auch der falsche.“

## Rammböcke
**Fraktion:** Die Hüttenwerker schmieden die Rohre, durch die der Dampf der anderen fließt. Ihr eigenes Viertel, die Nordstadt, war schon dreimal kaltgestellt.
**Heimspiel:** die alte Gießhalle, die einzige warme Halle der Nordstadt.
**Stärke:** Lauf, Blocks, Gewicht. **Schwäche:** Pässe. Der QB wirft, wie man Kohle schaufelt.
**Spruch:** „Vier Versuche, drei Yards. Das reicht.“

## Sturmvögel
**Fraktion:** Die Luftschiffer sind die Einzigen, die noch die Sonne sehen. Das merkt man ihnen an, und sie erzählen es auch jedem.
**Heimspiel:** ein Landefeld mit Ankermast mitten in der Tribüne.
**Stärke:** Passspiel, schnelle und fangsichere Receiver. **Schwäche:** leicht, im Lauf harmlos.
**Spruch:** „Unten ist für andere.“

## Die Mauer
**Fraktion:** Das Zuchthaus Eisenwall. Der Direktor stellte eine Mannschaft auf, weil das Zuchthaus sonst keinen Dampf bekäme. Seither ist es der einzige Ort im Land, in den Leute im Winter freiwillig wollen. Wer Meister wird, bekommt ein Jahr erlassen. Manche haben schon mehr Titel als Jahre und bleiben für die anderen.
**Heimspiel:** der Gefängnishof. Auswärtsfans werden beim Einlass und beim Auslass gezählt.
**Stärke:** Run Stuffing, Kraft, Tackling. **Schwäche:** Coverage und Tempo.
**Spruch:** „Hier kommt keiner durch. Wir haben es selbst versucht.“

## Die Jäger
**Fraktion:** Die Königliche Steuerfahndung wird nach Köpfen bezahlt. Der gegnerische Quarterback zählt als Kopf.
**Heimspiel:** der Hof der Pfandkammer, zwischen beschlagnahmten Klavieren.
**Stärke:** Pass Rush, Tempo in der Front. **Schwäche:** Disziplin. Sie sind oft da, bevor der Bescheid zugestellt ist.
**Spruch:** „Sie haben da noch etwas offen.“

## Die Schatten
**Fraktion:** Das Stille Amt ist die Geheimpolizei und bestreitet, eine Mannschaft zu haben. Sie steht deshalb auf dem Spielplan als „– –“.
**Heimspiel:** wird den Gästen am Spieltag mitgeteilt.
**Stärke:** Coverage, hier Beschattung genannt. **Schwäche:** Tackling. Zugreifen ist eine andere Abteilung.
**Spruch:** keiner. Aber sie kennen Ihren.

## Goldmacher
**Fraktion:** Der Alchemistenclan, sieben zerstrittene Familien und ein gemeinsames Labor. Gold haben sie nie gemacht, dafür Leuchtfarbe, Backpulver und den Krater am Südufer. Ihre Stärkungsmittel sind erlaubt, solange der Eichmeister nicht weiß, was er misst.
**Heimspiel:** der Krater. Die Akustik ist hervorragend.
**Stärke:** Tempo, Wendigkeit, tiefe Pässe, Interceptions. **Schwäche:** Genauigkeit, Ballsicherheit, Disziplin.
**Spruch:** „Beim nächsten Versuch klappt es.“

## Amtsschimmel
**Fraktion:** Die Beamtenschaft verwaltet die Zuteilung und spielt selbst darum mit. Einen Interessenkonflikt hat sie geprüft und verneint.
**Heimspiel:** der Innenhof des Zentralarchivs. Vor dem Anpfiff wird eine Nummer gezogen.
**Stärke:** Übersicht, Konzentration, Disziplin. **Schwäche:** Tempo und Kraft. Alles dauert.
**Spruch:** „Das haben wir schon immer so gespielt.“

---

# Wertevorschläge für die fehlenden Hälften

**Noch nicht gemessen und nicht im Spiel.** Das Format entspricht `mod` in `js/daten.js`. In jeder Positionsgruppe heben sich Plus und Minus auf. Das heißt aber noch nicht, dass die Teams gleich stark sind, weil zum Beispiel Schnelligkeit mehr wert sein kann als Konzentration. Vor der Übernahme gehört jedes Team durch `tests/staerke.js`.

```js
// Offense
mauer:    {OL:{str:2,rbk:1,agi:-2,pbk:-1},RB:{str:2,spd:-2},QB:{kon:2,arm:-2},WR:{rbk:2,spd:-2}}
jaeger:   {OL:{agi:1,pas:-1},RB:{spd:2,kon:-2},QB:{rel:2,pas:-2},WR:{spd:1,kon:-1}}
schatten: {RB:{agi:1,str:-1},QB:{pas:2,arm:-2},WR:{rte:2,rbk:-2},TE:{rte:1,rbk:-1}}
gold:     {OL:{str:1,pas:-1},RB:{agi:2,kon:-2},QB:{arm:2,acc:-2},WR:{spd:2,kon:-2}}
amt:      {OL:{pas:2,str:-2},RB:{run:2,spd:-2},QB:{acc:2,arm:-2},WR:{kon:2,spd:-2}}

// Defense
rammer:   {DL:{str:2,rst:1,spd:-2,prs:-1},LB:{tck:2,cov:-2},DB:{tck:1,cov:-1}}
sturm:    {DL:{agi:1,str:-1},LB:{spd:1,cov:1,rst:-2},DB:{spd:2,cat:1,tck:-2,str:-1}}
gold:     {DL:{agi:2,dis:-2},LB:{spd:2,dis:-1,tck:-1},DB:{cat:2,cov:-2}}
amt:      {DL:{run:2,str:-2},LB:{dis:2,spd:-2},DB:{pas:2,spd:-2}}
```

Kicker, Punter und Gewichte sind noch offen.
