// SPIELZUG: alles, was nur für einen Spielzug gilt, wird hier und nur hier zurückgesetzt.
// Neues Feld in G, das einen Spielzug nicht überleben soll? Hier eintragen (tests/spielzug.js prüft das).
const SPIELZUG=()=>({
 // vor dem Snap
 read:null,bluff:null,
 // während des Spielzugs
 t:0,caught:0,carrier:null,air:null,wind:null,run:false,pass:false,gap:null,moves:0,thrower:null,hurried:false,askBall:false,
 qbStart:null,playdef:{},runner:null,screenMann:null,options:null,
 // Progression: die Receiver in der Reihenfolge, in der der QB sie ansieht (js/blick.js)
 reads:null,
 // Ausgang: was passiert ist. Punkte, Ballbesitz, Uhr und Zähler richten sich nur hiernach, nie nach dem angezeigten Text.
 // td: Touchdown des Ballträgers, defTd: der Defense, first: First Down, downs: Turnover on Downs, fumble: verlorener Fumble
 ausgang:{td:false,defTd:false,safety:false,first:false,downs:false,interception:false,fumble:false,insAus:false,kniet:false,sack:false,slide:false},
 gain:0,n0:null,turnSpot:null,turnOff:0,kicked:false,lose:null,zurueck:null,
 // Punt und Return
 punting:false,punt:null,puntResult:null,flipped:false,returnStart:0,kick:null,cpuFront:null,frei:null,
 // Field Goal
 fg:null,kicking:false,pat:false,druck:false,
 // Kickoff; kickingOff: im Spiel der Abstand des Kicks zur Goal Line (26 = eigene 35), sonst false
 ko:null,kickingOff:false,
 // Reverse: der Receiver, der übernimmt, Treffpunkt und Zielseite
 reverser:null,treff:null,zielGap:null,
 // Triple Option (js/option.js)
 option:null,
 // schwere Formation (höchstens ein Receiver): die Defense erwartet den Lauf
 schwer:false,
 // Rollen der Verfolger im laufenden Takt (js/bewegung.js)
 verfolger:null});
const neuerSpielzug=()=>Object.assign(G,SPIELZUG());
