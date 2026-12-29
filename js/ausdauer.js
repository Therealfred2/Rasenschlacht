// AUSDAUER: wer viel läuft und blockt, wird müde und dadurch langsamer und schwächer.
// G.muede hält je Spieler (p.key) die Ermüdung von 0 (frisch) bis 100. Nur in Modi mit Spieluhr.
// diese Werte leiden unter Ermüdung
const MUEDE_WERTE=["spd","agi","str","rbk","pbk","prs","rst","tck","cat","rte","cov","kon"];
const ermuedung=key=>clocked()&&G.muede?.[key]||0;
// Abzug in Punkten (Skala 1-15): bis ab nichts, bei 100 der volle Abzug
const muedeMalus=m=>Math.max(0,m-B.muede.ab)/(100-B.muede.ab)*B.muede.malus;
// nach einem Spielzug: wer auf dem Feld stand, wird müder; alle anderen ruhen sich auf der Bank aus
function ermueden(){
 if(!clocked())return;
 const M=B.muede,neu=G.muede||={},feld=new Set(G.pl.map(p=>p.key));
 for(const k in neu)if(!feld.has(k))neu[k]=Math.max(0,neu[k]-M.bank);
 for(const p of G.pl){
  const zaeh=1.5-extern(p.a.aus)/16,schwer=1+Math.max(-.2,(p.gewicht-100)*M.jeKilo);
  neu[p.key]=Math.min(100,(neu[p.key]||0)+(M.basis+(p.arbeit||0))*zaeh*schwer)}}
// Pause für alle: sek Sekunden bis zum nächsten Spielzug
function erholen(sek){for(const k in G.muede)G.muede[k]=Math.max(0,G.muede[k]-sek*B.muede.jeSekunde)}
