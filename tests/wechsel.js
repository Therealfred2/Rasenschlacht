// Werden erschöpfte Spieler gewechselt, kommen erholt zurück und sammeln eigene Werte? Aufruf: node tests/wechsel.js
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const out=await p.evaluate(()=>{window.setInterval=()=>1;window.clearInterval=()=>{};startwert(8);const fehler=[],soll=(ok,was)=>{if(!ok)fehler.push(was)};
 const auf=id=>G.pl.find(q=>q.id==id&&!q.side),nrn=()=>G.pl.map(q=>q.side+"-"+q.nr);
 setMode("game");kickoffGame();ablaufen(l=>l[0]);startPossession({poss:"h",n:30},"");
 G.muede={"0OL1|h":70,"0OL2|h":70,"0OL3|h":70,"0RB|h":70};bankStand();setup();
 soll(auf("OL1").nr==70&&auf("OL2").nr==68&&auf("OL3").nr==55,"zwei Ersatzleute, der dritte bleibt");soll(auf("RB").nr==28,"Ersatz-Back");
 soll(new Set(nrn()).size==nrn().length,"niemand doppelt");soll(auf("OL1").tag=="LT","der Ersatz übernimmt die Rolle");
 G.muede["0RB|h"]=45;bankStand();setup();soll(auf("RB").nr==28,"noch nicht erholt genug");
 G.muede["0RB|h"]=20;bankStand();setup();soll(auf("RB").nr==22,"erholt zurück");
 wechsleHand(auf("RB"));soll(auf("RB").nr==28,"von Hand raus");wechsleHand(auf("RB"));soll(auf("RB").nr==22,"von Hand zurück");
 G.hand={};autoWechsel=false;setup();soll(auf("OL1").nr==72,"ohne Automatik bleibt der Stamm");autoWechsel=true;
 // Ersatzleute sammeln unter eigenem Namen
 setup();choose("4.zone");lineUp();snap();ablaufen(l=>l[0]);statsPanel();inc(auf("OL1"),"Pancakes");statsPanel();soll(document.getElementById("statsBody").textContent.includes("Haas"),"Statistik des Ersatzmanns");
 // Üben kennt keine Wechsel
 setMode("off");setup();soll(auf("OL1").nr==72,"Üben mit Stammspielern");
 // Punts zählen für den Punter des Teams
 setMode("st");soll(G.pl.find(q=>q.id=="P1").key.slice(1)==punterId(),"Punter-Schlüssel");
 return fehler});
console.log("Fehler:",JSON.stringify(out),JSON.stringify(err));await b.close();process.exit(out.length||err.length?1:0)})();
