// SPIELART: was du spielst (Modus, G.mode) und was gerade auf dem Feld passiert (Spielart) werden nur hier zusammengeführt.
// Neue Spielart: in spielart() erkennen und in ART eintragen. Neuer Modus: in MODI eintragen.

// "down" ist ein normaler Versuch, alles andere sind Special Teams
const spielart=()=>G.mode=="ko"||G.kickingOff?"kickoff":G.mode=="fg"||G.kicking?"fg":G.mode=="st"||G.punting?"punt":"down";
const stMode=()=>spielart()!="down";

// je Special-Teams-Art: Takt, solange der Kick läuft, Knöpfe und Statuszeile
const ART={
 punt:{takt:()=>puntTick,knoepfe:()=>puntControls(),status:()=>stStatus()},
 kickoff:{takt:()=>koTick,knoepfe:()=>koControls(),status:()=>koStatus()},
 fg:{takt:()=>fgTick,knoepfe:()=>fgControls(),status:()=>fgStatus()}};
// die Funktion, die das Spiel um einen Schritt weiterrechnet; nach dem Fang (Feld gedreht) und beim Fake gelten die normalen Regeln
const takt=()=>!stMode()||G.flipped||G.play=="fake"?tick:ART[spielart()].takt();

// Reihenfolge wie die Knöpfe oben
const MODI={
 game:["Ganzes Spiel",()=>startGame()],
 off:["Offense üben",()=>render()],
 def:["Defense üben",()=>startDefense()],
 drill:["Two-Minute Drill",()=>startDrill()],
 st:["Punt testen",()=>startSpecial()],
 fg:["Field Goal testen",()=>startFg()],
 ko:["Kickoff testen",()=>startKo()]};
function setMode(mode){clearInterval(timer);laufspielEnde();newGame();paint(true);coachVergessen();G.mode=mode;MODI[mode][1]()}
