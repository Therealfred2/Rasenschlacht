// GANZES SPIEL: du spielst abwechselnd Offense und Defense gegen den Computer, mit vier Vierteln.
// G.poss: "h" = du hast den Ball, "a" = der Gegner. Das Feld zeigt immer die Angriffsrichtung nach oben.

const QUARTERS={180:"3 Minuten",300:"5 Minuten",480:"8 Minuten"};
let spielSetup={qlen:300,myO:"falken",myD:"liga",cpuO:"falken",cpuD:"liga"};
const gameMode=()=>G.mode=="game";
const clocked=()=>G.mode=="drill"||gameMode(); // Modi mit Spieluhr
const other=c=>c=="h"?"a":"h";
const lead=c=>G.pts[c]-G.pts[other(c)];
const lastTwo=()=>(G.quarter==2||G.quarter==4)&&G.clock<=B.spiel.schlussPhase;
const CLUB={h:{name:"Du",color:"#f28c28"},a:{name:"Gegner",color:"#4b3fa8"}};
function paint(mine){COLOR.offense=CLUB[mine?"h":"a"].color;COLOR.defense=CLUB[mine?"a":"h"].color}

function startGame(){
 Object.assign(G,{phase:"setup",pts:{h:0,a:0},to:{h:3,a:3},quarter:1,clock:spielSetup.qlen,running:false,huddle:true,plan:null,cpuKick:null,aim:"normal",pl:[],
  dstat:{plays:0,yards:0,sacks:0,turnovers:0,td:0},dsel:{front:"43",cover:"c3",pressure:"none"},dbluff:null,poss:"h",n:30,fd:26});
 G.teamO=spielSetup.myO;G.teamD=spielSetup.cpuD;paint(true);setup();G.phase="setup";
 say("Stell die Teams ein und starte mit dem Anstoß.");render()}
function kickoffGame(){
 G.first=rnd()<.5?"h":"a";
 startPossession({poss:G.first,n:30,off:0},`Münzwurf: ${G.first=="h"?"Du beginnst":"Der Gegner beginnt"} an der eigenen 25.`)}
// neuer Ballbesitz
function startPossession(plan,text){
 G.poss=plan.poss;G.n=clamp(plan.n,.8,39.96);G.dn=1;G.fd=Math.max(0,G.n-4);G.nextOff=plan.off||0;
 G.running=false;G.huddle=true;G.newDrive=false;G.plan=null;G.two=!!plan.two;G.try=null;G.sel=null;G.aim="normal";
 const mine=G.poss=="h";G.teamO=mine?spielSetup.myO:spielSetup.cpuO;G.teamD=mine?spielSetup.cpuD:spielSetup.myD;paint(mine);
 nextDown(text)}
// der nächste Versuch desselben Drives
function nextDown(text=""){
 G.cpuKick=null;if(G.two)G.fd=0;
 if(G.poss=="h"){
  G.aim=lastTwo()||G.quarter==4?lead("h")<0?"aus":lead("h")>0?"innen":"normal":"normal";
  setup();say(`${text} ${G.huddle?"Dein Ball. Wähle einen Spielzug.":"No Huddle: gleiche Formation."}`.trim())}
 else{
  G.aim=lastTwo()?lead("a")<0?"aus":lead("a")>0?"innen":"normal":"normal";
  setupDefense();
  const d=G.dn==4?cpuFourth():"go";
  if(d!="go"){G.cpuKick=d;G.phase="special";say(`${text} 4. Versuch: Der Gegner ${d=="punt"?"puntet":"versucht ein Field Goal"}.`.trim())}
  else say(`${text} ${$("msg").textContent}`.trim())}
 render()}
// 4th Down des Computers
function cpuFourth(){
 const togo=yd(G.n-G.fd),verzweifelt=G.quarter==4&&G.clock<=B.spiel.schlussPhase&&lead("a")<0;
 if(verzweifelt&&(lead("a")<-3||G.n>14))return"go";
 if(G.n<=14)return"fg";
 if(verzweifelt||togo<=1.5&&G.n<=22)return"go";
 return"punt"}
function cpuKickNow(){const k=G.cpuKick;G.cpuKick=null;G.t=0;if(k=="punt"){G.kicked=true;endDrive("Punt.")}else kick()}
function kneel(){G.t=20;G.carrier=null;G.gain=-1;finish("Der QB kniet ab.",G.n+.4)}
// wertet einen beendeten Spielzug aus
function gameOver(text){
 const secs=G.kicked?B.uhr.kick:Math.max(B.uhr.minSpielzug,Math.round(G.t/10));G.kicked=false;
 const holder=G.carrier||(G.pl[0]?.down?G.pl[0]:null),o=G.poss,d=other(o);
 G.clock=Math.max(0,G.clock-secs);
 let extra="";G.plan=null;
 if(G.two)return finishTry(/TOUCHDOWN/.test(text)?2:0);
 if(G.newDrive){
  G.running=false;
  const wechsel=(n,poss=d,off=0)=>({poss,n,off});
  // nach dem Touchdown kommt erst der Zusatzversuch, auch wenn die Uhr abgelaufen ist
  if(/TOUCHDOWN/.test(text)){G.pts[o]+=6;G.try=o;G.turnSpot=null;say(`${$("msg").textContent} ${o=="h"?"Extrapunkt oder Two-Point?":"Der Gegner ist beim Zusatzversuch."}`);return render()}
  if(/Field Goal ist gut/.test(text)){G.pts[o]+=3;G.plan=wechsel(30)}
  else if(/Safety/.test(text)){G.pts[d]+=2;G.plan=wechsel(26)}
  else if(/Punt/.test(text)){
   const weite=B.spiel.puntBasis+d10(),ziel=G.n-weite/2.5;
   extra=ziel<=0?` ${weite} Yards, Touchback.`:` ${weite} Yards.`;G.plan=wechsel(ziel<=0?32:40-ziel)}
  else if(/Interception/.test(text)){const spot=(G.turnSpot??G.n);G.plan=wechsel(spot<=.5?32:40-spot)}
  else G.plan=wechsel(40-G.n,d,G.nextOff?-G.nextOff:0); // Fumble, Downs, verschossenes Field Goal
  G.turnSpot=null}
 else G.running=!!holder&&!/ins Aus/.test(text)||/kniet/.test(text);
 endOfPlay(extra)}
// Viertelende und Hinweis, wie es weitergeht
function endOfPlay(extra){
 if(G.clock<=0){
  G.running=false;
  if(G.quarter==4){G.phase="over";const r=lead("h");say(`${$("msg").textContent}${extra} Spielende: ${G.pts.h}:${G.pts.a}. ${r>0?"Du gewinnst!":r<0?"Der Gegner gewinnt.":"Unentschieden."}`);return render()}
  G.quarter++;G.clock=spielSetup.qlen;
  if(G.quarter==3){G.to={h:3,a:3};G.plan={poss:other(G.first),n:30,off:0};extra+=" Halbzeit."}
  else extra+=" Viertelende."}
 else if(G.plan)extra+=G.plan.poss=="h"?" Du bekommst den Ball.":" Der Gegner bekommt den Ball.";
 else extra+=G.running?" Die Uhr läuft.":" Die Uhr steht.";
 say($("msg").textContent+extra);render()}
// Zusatzversuch: Extrapunkt wird gewürfelt, die Two-Point Conversion von der 2 gespielt
function extraPoint(){
 const x=d10(),gut=x>=B.spiel.patAb;say(gut?`Extrapunkt ist gut (${x}).`:`Extrapunkt vorbei (${x}).`);finishTry(gut?1:0)}
function goForTwo(){startPossession({poss:G.try,n:.8,two:true},"Two-Point Conversion von der 2.")}
function finishTry(points){
 const o=G.try||G.poss,two=G.two;G.try=null;G.two=false;G.pts[o]+=points;G.running=false;G.turnSpot=null;G.phase="post";
 G.plan={poss:other(o),n:30,off:0};
 endOfPlay(two?points?" Two-Point Conversion gelungen!":" Two-Point Conversion gescheitert.":"")}
// der Computer geht für zwei, wenn es den Rückstand auf einen Field Goal, Touchdown oder Ausgleich verkürzt
function cpuTry(){
 const d=lead("a");
 if(G.quarter==4&&[-2,-5,-10,1,5].includes(d))goForTwo();else extraPoint()}
// weiter zum nächsten Spielzug; choice: hurry, huddle, timeout
function gameNext(choice){
 let text="";
 if(G.plan)return startPossession(G.plan,"");
 const mine=G.poss=="h";
 if(choice=="timeout"){G.to.h--;G.running=false;text="Timeout."}
 else if(G.running){
  // liegt der Computer spät zurück, hält er mit Timeouts die Uhr an
  if(mine&&G.quarter==4&&G.clock<=B.spiel.schlussPhase&&lead("a")<0&&G.to.a){G.to.a--;G.running=false;text="Der Gegner nimmt ein Timeout."}
  else{
   const s=mine?(choice=="hurry"?B.uhr.noHuddle:B.uhr.huddle):lastTwo()&&lead("a")<0?B.uhr.noHuddle:B.uhr.huddle;
   G.clock-=s;
   if(G.clock<=0)return clockOut()}}
 G.huddle=choice!="hurry";nextDown(text)}
// die Uhr läuft zwischen zwei Spielzügen ab
function clockOut(){
 G.running=false;
 if(G.quarter==4){G.clock=0;G.phase="over";const r=lead("h");say(`Die Zeit ist abgelaufen. ${G.pts.h}:${G.pts.a}. ${r>0?"Du gewinnst!":r<0?"Der Gegner gewinnt.":"Unentschieden."}`);return render()}
 G.quarter++;G.clock=spielSetup.qlen;
 if(G.quarter==3){G.to={h:3,a:3};return startPossession({poss:other(G.first),n:30,off:0},"Halbzeit.")}
 G.huddle=true;nextDown("Viertelende.")}
function gameSpike(){
 G.clock-=B.uhr.spike;G.dn++;G.running=false;
 if(G.clock<=0)return clockOut();
 G.huddle=false;nextDown("Spike. Die Uhr steht.")}
function gameControls(){
 if(G.phase=="setup"){
  chips("Viertel",Object.entries(QUARTERS).map(([k,l])=>[l,spielSetup.qlen==k,()=>{spielSetup.qlen=+k;startGame()}]));
  for(const[label,key,list]of[["Deine Offense","myO",TEAMS_O],["Deine Defense","myD",TEAMS_D],["Gegner Offense","cpuO",TEAMS_O],["Gegner Defense","cpuD",TEAMS_D]]){
   const l=el("label",{className:"pick",textContent:label+" "}),sel=el("select",{id:key});
   for(const k in list)sel.add(new Option(list[k].name,k,false,k==spielSetup[key]));
   sel.onchange=()=>{spielSetup[key]=sel.value;startGame()};l.append(sel);$("ctl").append(l,el("br",{}))}
  return btn("Anstoß",kickoffGame,"go")}
 if(G.phase=="over")return btn("Neues Spiel",()=>setMode("game"),"go");
 if(G.phase=="special")return btn("Weiter",cpuKickNow,"go");
 if(G.try=="h"){btn("Extrapunkt",extraPoint,"go");return btn("Two-Point Conversion",goForTwo)}
 if(G.try)return btn("Weiter",cpuTry,"go");
 if(G.plan)return btn("Weiter",()=>gameNext(),"go");
 const to=()=>{if(G.to.h)btn(`Timeout (${G.to.h})`,()=>gameNext("timeout"))};
 if(G.poss=="h"&&G.running){
  btn(`No Huddle (${B.uhr.noHuddle} s)`,()=>gameNext("hurry"),"go");btn(`Huddle (${B.uhr.huddle} s)`,()=>gameNext("huddle"));to();
  if(G.dn<4)btn(`Spike (${B.uhr.spike} s, kostet 1 Down)`,gameSpike)}
 else if(G.running){btn("Weiter",()=>gameNext("huddle"),"go");to()}
 else btn("Nächster Spielzug",()=>gameNext("huddle"),"go")}
function gameStatus(){
 const time=clockText(clockNow()),down=`${G.dn}. & ${G.fd?fmt(yd(G.n-G.fd)):"Goal"}`,ball=mark(G.n);
 return`Du ${G.pts.h} : ${G.pts.a} Gegner · Q${G.quarter} ${time}${G.running?" läuft":""} · Timeouts ${G.to.h}:${G.to.a}`+
  (G.phase=="setup"?"":` · ${G.poss=="h"?"Dein Ball":"Gegner am Ball"}: ${down}, ${G.poss=="h"?ball:ball.replace("eigene","seine")}.`)}
