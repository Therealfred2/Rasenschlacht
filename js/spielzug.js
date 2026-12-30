// SPIELZUG: alles, was nur für einen Spielzug gilt, wird hier und nur hier zurückgesetzt.
// Neues Feld in G, das einen Spielzug nicht überleben soll? Hier eintragen (tests/spielzug.js prüft das).
const SPIELZUG=()=>({
 // vor dem Snap
 def:null,read:null,bluff:null,
 // während des Spielzugs
 t:0,caught:0,carrier:null,air:null,wind:null,run:false,pass:false,gap:null,moves:0,thrower:null,hurried:false,askBall:false,
 qbStart:null,playdef:{},runner:null,options:null,
 // Ergebnis, das nach dem Spielzug ausgewertet wird
 gain:0,n0:null,turnSpot:null,kicked:false,lose:null,zurueck:null,ballVon:null,
 // Punt und Return
 punting:false,punt:null,puntResult:null,flipped:false,returnStart:0,kick:null,cpuFront:null,frei:null,
 // Field Goal
 fg:null,kicking:false,pat:false,druck:false,
 // Kickoff; kickingOff: im Spiel der Abstand des Kicks zur Goal Line (26 = eigene 35), sonst false
 ko:null,kickingOff:false,
 // Reverse: der Receiver, der übernimmt, Treffpunkt und Zielseite
 reverser:null,treff:null,zielGap:null});
const neuerSpielzug=()=>Object.assign(G,SPIELZUG());
