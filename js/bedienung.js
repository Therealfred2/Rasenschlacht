// BEDIENUNG: welche Knöpfe es in welcher Lage gibt. Wie ein Knopf aussieht, steht in anzeige.js und auswahl.js;
// in Node (tests/kern.js) sammelt btn() die Knöpfe nur, damit Tests und Messungen ohne Browser weiterspielen können.

function knoepfe(){
 if(G.phase=="ask")entscheidungen(G.options);
 if(gameMode()&&["setup","post","over"].includes(G.phase))return gameControls();
 if(stMode()&&G.phase!="ask")return ART[spielart()].knoepfe();
 if(G.phase=="pre"){if(defMode())defenseControls();else preSnapControls();leisteNachUnten()}
 if(drillMode()&&(G.phase=="post"||G.phase=="over"))return drillControls();
 if(G.phase=="post")btn(G.newDrive&&G.drive==4?"Ergebnis":G.newDrive?"Nächster Drive":"Nächster Spielzug",next,"go");
 if(G.phase=="over")btn("Neues Spiel",newGame,"go")}

// ---------- Ganzes Spiel ----------
function gameControls(){
 if(G.phase=="setup"){
  chips("Viertel",Object.entries(QUARTERS).map(([k,l])=>[l,spielSetup.qlen==k,()=>{spielSetup.qlen=+k;startGame()}]));
  if(laufspiel){hinweis(`Gegner: ${TEAMS_O[spielSetup.cpuO].name}`);return btn("Anstoß",kickoffGame,"go")}
  const waehle=(k,v)=>{spielSetup[k]=v;startGame()},tr=spielSetup.trainer.a,wer=tr||TEAMS_O[spielSetup.cpuO].buch;
  vereinswahl([["Dein Team","myO","myD","ich"],["Gegner","cpuO","cpuD","er"]],neu=>{Object.assign(spielSetup,neu);startGame()});
  if(wer)hinweis(`${trainerText(wer)} ${TRAINER[wer].stil}`);
  klappe("Anderer Trainer für den Gegner",()=>chips("",[[null,"Wie das Team"],...Object.entries(TRAINER).map(([k,t])=>[k,t.name])].map(([k,l])=>[l,tr==k,()=>{spielSetup.trainer.a=k;startGame()}])));
  klappe("Offense und Defense mischen",()=>{
   teamwahl([["Deine Offense","myO",TEAMS_O,spielSetup.myO],["Deine Defense","myD",TEAMS_D,spielSetup.myD]],waehle,"ich");
   teamwahl([["Offense des Gegners","cpuO",TEAMS_O,spielSetup.cpuO],["Defense des Gegners","cpuD",TEAMS_D,spielSetup.cpuD]],waehle,"er")});
  return btn("Anstoß",kickoffGame,"go")}
 if(G.phase=="over"&&laufspiel)return btn("Zur Auswertung",laufspielAuswerten,"go");
 if(G.phase=="over")return btn("Neues Spiel",()=>setMode("game"),"go");
 if(G.try=="h"){btn("Extrapunkt",extraPoint,"go");return btn("Two-Point Conversion",goForTwo)}
 if(G.try)return btn("Weiter",cpuTry,"go");
 if(G.plan)return btn("Weiter",()=>gameNext(),"go");
 const to=()=>{if(G.to.h)btn(`Timeout (${G.to.h})`,()=>gameNext("timeout"))};
 if(G.poss=="h"&&G.running){
  btn(`Huddle (${B.uhr.huddle} s)`,()=>gameNext("huddle"),"go");btn(`No Huddle (${noHuddleZeit()} s)`,()=>gameNext("hurry"));to();
  if(G.dn<4)btn(`Spike (${spikeZeit()} s, kostet 1 Down)`,gameSpike)}
 else if(G.running){btn("Weiter",()=>gameNext("huddle"),"go");to()}
 else btn("Nächster Spielzug",()=>gameNext("huddle"),"go")}

// ---------- Two-Minute Drill ----------
function drillControls(){
 if(G.phase=="over")return btn("Neuer Drill",()=>setMode("drill"),"go");
 if(G.running){
  btn(`Huddle (${B.uhr.huddle} s)`,()=>drillNext("huddle"),"go");
  btn(`No Huddle (${noHuddleZeit()} s)`,()=>drillNext("hurry"));
  if(G.timeouts)btn(`Timeout (${G.timeouts})`,()=>drillNext("timeout"));
  if(G.dn<4)btn(`Spike (${spikeZeit()} s, kostet 1 Down)`,spike);
 }else btn("Nächster Spielzug",()=>drillNext("huddle"),"go")}

// ---------- Punt ----------
function puntControls(){
 if(G.phase=="post"&&!G.punting)return btn("Nächster Punt",newPunt,"go");
 if(G.phase!="pre")return;
 const set=(k,v)=>()=>{stSetup[k]=v;newPunt()};
 if(!G.punting){chips("Rolle",[["Du puntest",stSetup.role=="punt",set("role","punt")],["Du returnst",stSetup.role=="return",set("role","return")]]);
 chips("Ball",[[32,"eigene 20"],[26,"eigene 35"],[20,"Mittellinie"]].map(([n,l])=>[l,stSetup.spot==n,set("spot",n)]))}
 if(stSetup.role=="punt"){
  if(!G.punting)chips("Punter",["P1","P2","P3"].map(id=>[`${spielerDaten(id).name} (${spielerDaten(id).art})`,stSetup.punter==id,set("punter",id)]));
  chips("Punt",Object.entries(KICKS).map(([k,l])=>[l,stSetup.kick==k,()=>{stSetup.kick=k;render()}]));
  btn("Punt!",()=>snapPunt(false),"go");btn("Fake: laufen",()=>snapPunt(true));
  if(G.punting)btn("Zurück zum Playbook",()=>{G.punting=false;nextDown()})}
 else{
  chips("Aufstellung",Object.entries(FRONTS_ST).map(([k,l])=>[l,stSetup.front==k,set("front",k)]));
  btn("Snap!",()=>snapPunt(false),"go")}}

// ---------- Field Goal ----------
function fgControls(){
 if(G.phase=="post")return btn("Nächster Kick",newFg,"go");
 if(G.phase!="pre")return;
 const set=(k,v)=>()=>{fgSetup[k]=v;newFg()};
 if(!G.kicking){chips("Rolle",[["Du kickst",fgSetup.role=="kick",set("role","kick")],["Du blockst",fgSetup.role=="block",set("role","block")]]);
 chips("Weite",FG_DIST.map(([n,l])=>[l,fgSetup.n==n,set("n",n)]));
 chips("Ball",[[-1,"linke Hashmark"],[0,"Mitte"],[1,"rechte Hashmark"]].map(([h,l])=>[l,fgSetup.hash==h,set("hash",h)]));
 chips("Kicker",["K1","K2","K3"].map(id=>[`${spielerDaten(id).name} (${spielerDaten(id).art})`,fgSetup.kicker==id,set("kicker",id)]))}
 if(fgSetup.role=="kick"){btn("Kick!",()=>snapFg(false),"go");if(!G.pat)btn("Fake: laufen",()=>snapFg(true));
  if(G.kicking&&!G.pat)btn("Zurück zum Playbook",()=>{G.kicking=false;nextDown()})}
 else{chips("Aufstellung",Object.entries(FG_FRONTS).map(([k,l])=>[l,fgSetup.front==k,set("front",k)]));btn("Snap!",()=>snapFg(false),"go")}}

// ---------- Kickoff ----------
function koControls(){
 if(G.phase=="post"&&!G.kickingOff)return btn("Nächster Kickoff",newKo,"go");
 if(G.phase!="pre")return;
 const set=(k,v)=>()=>{koSetup[k]=v;newKo()};
 if(!G.kickingOff)chips("Rolle",[["Du kickst",koSetup.role=="punt",set("role","punt")],["Du returnst",koSetup.role=="return",set("role","return")]]);
 if(koSetup.role=="punt"){
  chips("Kick",Object.entries(KO_KICKS).map(([k,l])=>[l,koSetup.kick==k,()=>{koSetup.kick=k;render()}]));
  if(!G.kickingOff)chips("Kicker",["K1","K2","K3"].map(id=>[`${spielerDaten(id).name} (${spielerDaten(id).art})`,koSetup.kicker==id,set("kicker",id)]));
  btn("Kickoff!",kickoff,"go")}
 else{chips("Aufstellung",Object.entries(KO_FRONTS).map(([k,l])=>[l,koSetup.front==k,set("front",k)]));btn("Bereit!",kickoff,"go")}}
