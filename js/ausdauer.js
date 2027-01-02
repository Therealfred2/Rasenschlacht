// AUSDAUER: wer viel läuft und blockt, wird müde und dadurch langsamer und schwächer.
// G.muede hält je Spieler (p.key) die Ermüdung von 0 (frisch) bis 100. Nur in Modi mit Spieluhr.
// diese Werte leiden unter Ermüdung
const MUEDE_WERTE=["spd","agi","fus","spr","str","rbk","pbk","prs","rst","tck","cat","rte","cov","kon"];
const ermuedung=key=>clocked()&&G.muede?.[key]||0;
// Abzug in Punkten (Skala 1-15): bis ab nichts, bei 100 der volle Abzug
const muedeMalus=m=>Math.max(0,m-B.muede.ab)/(100-B.muede.ab)*B.muede.malus;
// Tackles, Moves und Techniken kosten zusätzlich Kraft (Beträge in B.muede)
const anstrengen=(p,menge)=>p.arbeit+=menge;
// nach einem Spielzug: wer auf dem Feld stand, wird müder; alle anderen ruhen sich auf der Bank aus
function ermueden(){
 if(!clocked())return;
 const M=B.muede,neu=G.muede||={},feld=new Set(G.pl.map(p=>p.key));
 for(const k in neu)if(!feld.has(k))neu[k]=Math.max(0,neu[k]-M.bank);
 for(const p of G.pl){
  if(gameMode())inc(p,"Einsätze");
  const zaeh=1.5-extern(p.a.aus)/16,schwer=1+Math.max(-.2,(p.gewicht-100)*M.jeKilo);
  neu[p.key]=Math.min(100,(neu[p.key]||0)+(M.basis+(p.arbeit||0))*zaeh*schwer*(1-skillStufe(p,"lunge")*B.allgemein.lunge))}
 bankStand()}
// Pause für alle: sek Sekunden bis zum nächsten Spielzug
function erholen(sek){for(const k in G.muede)G.muede[k]=Math.max(0,G.muede[k]-sek*B.muede.jeSekunde);bankStand()}

// ---------- Auswechslungen ----------
// Ersatzleute je Position (Offense, Defense); Fullback, Kicker und Punter haben keine
const BANK=[{QB:["QB2"],RB:["RB2"],TE:["TE3"],WR:["WR6"],OL:["OL6","OL7"]},{DL:["DL6","DL7"],LB:["LB5"],DB:["DB8"]}];
// die Bank eines Teams: die übliche, dazu alle weiteren Plätze dieser Position; ein freies Team nur mit eigenen Leuten
function bankVon(side,pos,verein){
 const t=einheiten(verein)[side],basis=BANK[side][pos]||[];if(!t.kader)return basis;
 const mehr=Object.keys(t.kader).filter(id=>posVonPlatz(id)==pos&&!PLAETZE.includes(id)&&!/^[KP]/.test(id));
 return[...basis,...mehr].filter(id=>!t.frei||t.kader[id])}
let autoWechsel=true; // für dein Team; der Computer wechselt immer selbst
// wer erschöpft ist, geht raus und kommt erst erholt zurück (G.ruht); G.hand: von Hand entschieden
function bankStand(){
 const M=B.muede,ruht=G.ruht||={};
 for(const k in G.muede){if(G.muede[k]>=M.raus)ruht[k]=true;else if(G.muede[k]<=M.rein)delete ruht[k]}}
const mitAutomatik=verein=>verein=="|a"||autoWechsel;
const draussen=(key,verein)=>clocked()&&(G.hand?.[key]??!!(mitAutomatik(verein)&&G.ruht?.[key]));
// wer anstelle von stamm aufläuft; aufstellung: wer in dieser Formation schon einen eigenen Platz hat, kann niemanden vertreten
function vertreter(side,stamm,verein,pos,aufstellung=[]){
 if(!draussen(side+stamm+verein,verein))return stamm;
 const frei=bankVon(side,pos,verein.slice(1)).filter(b=>!aufstellung.includes(b)&&!G.pl.some(p=>p.key==side+b+verein)&&!draussen(side+b+verein,verein));
 return frei.sort((a,b)=>ermuedung(side+a+verein)-ermuedung(side+b+verein))[0]||stamm}
// Wechsel von Hand aus dem Spielerprofil; die neue Aufstellung erscheint sofort
function wechsleHand(p){
 const hand=G.hand||={};hand[p.stammKey]=p.key==p.stammKey; // Stammspieler raus, oder zurück aufs Feld
 G.sel=G.hover=null;
 if(defMode())pickDefense(G.dsel);else choose(G.pid);render()}
// darf dieser Spieler jetzt gewechselt werden? (dein Team, vor dem Aufstellen, Ersatz vorhanden)
const wechselbar=p=>clocked()&&G.phase=="pre"&&!G.set&&p.side==(defMode()?1:0)&&(p.key!=p.stammKey||bankVon(p.side,p.pos,p.stammKey.split("|")[1]).some(b=>!G.pl.some(q=>q.key==p.side+b+"|"+p.stammKey.split("|")[1])))
