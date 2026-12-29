// TWO-MINUTE DRILL: Offense gegen die Uhr. Gerechnet wird in Sekunden.

const SCENARIOS={2:"2 Punkte zurück: ein Field Goal gewinnt",3:"3 Punkte zurück: Field Goal gleicht aus, Touchdown gewinnt",6:"6 Punkte zurück: du brauchst den Touchdown"};
const AIMS={aus:"Aus suchen",normal:"Normal",innen:"Im Feld bleiben"};
let drillDeficit=3;
const drillMode=()=>G.mode=="drill";
const clockText=s=>{s=Math.max(0,Math.ceil(s));return`${s/60|0}:${String(s%60).padStart(2,"0")}`};
// während des Spielzugs läuft die Anzeige mit (10 Ticks = 1 Sekunde)
const clockNow=()=>G.clock-(G.phase=="live"||G.phase=="ask"?G.t/10:0);
function startDrill(){
 setup();Object.assign(G,{clock:B.uhr.start,timeouts:3,running:false,huddle:true,muede:{},ruht:{},hand:{},result:null,aim:"aus"});
 say(`${SCENARIOS[drillDeficit]}. ${clockText(G.clock)} auf der Uhr, 3 Timeouts.`);render()}
function drillResult(){
 const d=G.score-drillDeficit;
 G.result=d>0?"Gewonnen!":d==0?"Ausgleich, es geht in die Verlängerung.":"Verloren.";
 G.phase="over";G.running=false;return G.result}
// nach jedem Spielzug: Zeit abziehen, Uhr stoppen oder weiterlaufen lassen
function drillOver(text){
 const secs=G.kicked?B.uhr.kick:Math.max(B.uhr.minSpielzug,Math.round(G.t/10));
 const holder=G.carrier||(G.pl[0]?.down?G.pl[0]:null);
 G.clock=Math.max(0,G.clock-secs);G.kicked=false;
 G.running=!!holder&&!/ins Aus|TOUCHDOWN/.test(text);
 const ende=G.newDrive||G.clock<=0;
 say(`${$("msg").textContent} ${ende?drillResult():G.running?"Die Uhr läuft.":"Die Uhr steht."}`);render()}
// Wie es weitergeht, solange die Uhr läuft
function drillNext(choice){
 if(choice=="timeout"){G.timeouts--;G.running=false}
 else if(G.running)G.clock=Math.max(0,G.clock-(choice=="hurry"?B.uhr.noHuddle:B.uhr.huddle));
 G.huddle=choice!="hurry";
 if(G.clock<=0){drillResult();say(`Die Zeit ist abgelaufen. ${G.result}`);return render()}
 erholen((choice=="hurry"?B.uhr.noHuddle:B.uhr.huddle)+(choice=="timeout"?B.muede.timeout:0));
 const stopped=!G.running;setup();
 say(`${choice=="timeout"?"Timeout. ":""}${G.huddle?"Wähle einen Spielzug.":"No Huddle: gleiche Formation."}${stopped?" Die Uhr steht.":""}`);render()}
function spike(){
 G.clock=Math.max(0,G.clock-B.uhr.spike);G.dn++;G.running=false;
 if(G.clock<=0){drillResult();say(`Die Zeit ist abgelaufen. ${G.result}`);return render()}
 setup();G.huddle=false;say("Spike. Die Uhr steht.");render()}
function drillControls(){
 if(G.phase=="over")return btn("Neuer Drill",()=>setMode("drill"),"go");
 if(G.running){
  btn(`No Huddle (${B.uhr.noHuddle} s)`,()=>drillNext("hurry"),"go");
  btn(`Huddle (${B.uhr.huddle} s)`,()=>drillNext("huddle"));
  if(G.timeouts)btn(`Timeout (${G.timeouts})`,()=>drillNext("timeout"));
  if(G.dn<4)btn(`Spike (${B.uhr.spike} s, kostet 1 Down)`,spike);
 }else btn("Nächster Spielzug",()=>drillNext("huddle"),"go")}
