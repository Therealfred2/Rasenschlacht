// SPECIAL TEAMS: Punt und Punt Return, als Testmodus und im ganzen Spiel (G.punting).
// Bis zum Fang läuft eine eigene Simulation. Beim Fang wird das Feld gedreht, damit das Return-Team wie eine
// Offense nach oben läuft und Blocks, Tackles, Jukes und Seitenaus aus dem normalen Spiel gelten.

const stSetup={punter:"P1",role:"punt",spot:26,kick:"weit",front:"return"};
const KICKS={weit:"Weit",hoch:"Hoch",aus:"Ins Aus"};
const FRONTS_ST={block:"Block rushen",return:"Return aufbauen",sicher:"Auf Fake achten"};
const PUNT_TEAM=[["P1",5.5,10],["FB",2.5,9],["OL1",0,8],["OL2",0,9],["OL3",0,10],["OL4",0,11],["OL5",0,12],["TE1",0,13],["TE2",0,7],["WR1",0,1],["WR2",0,19]];
const RETURN_TEAMS={
 block:[["DL1",-1,7],["DL2",-1,8.5],["DL3",-1,10],["DL4",-1,11.5],["DL5",-1,13],["LB1",-1,6],["LB3",-1,14],["DB1",-2,1],["DB2",-2,19],["LB2",-4,10],["RET",-17,10]],
 return:[["DL1",-1,8],["DL2",-1,10],["DL4",-1,12],["DL5",-1,14],["LB1",-5,7],["LB3",-5,13],["DB1",-2,1],["DB2",-2,19],["DB3",-9,6],["DB4",-9,14],["RET",-17,10]],
 sicher:[["DL1",-1,8],["DL2",-1,10],["DL4",-1,12],["LB1",-3,7],["LB2",-4,10],["LB3",-3,13],["DB1",-2,1],["DB2",-2,19],["DB3",-6,6],["DB4",-6,14],["RET",-17,10]]};
const stPlayer=id=>G.pl.find(p=>p.id==id);
const punterId=()=>G.mode=="st"?stSetup.punter:TEAMS_O[G.teamO].punter;
// Ort aus Sicht des Teams, das den Ball hat oder bekommt: eigene(n) in Worten, seite(n) für Sätze über den Gegner
const ort=(n,drueben,hueben)=>{const y=clamp(Math.round(yd(n)),1,99);return y==50?"":y>50?`${drueben} ${100-y}`:`${hueben} ${y}`};
const seite=n=>ort(n,"seiner","deiner")||"der Mittellinie";
const eigene=n=>ort(n,"eigenen","gegnerischen")||"Mittellinie";

function startSpecial(){Object.assign(G,{st:{},note:""});newPunt()}
function newPunt(){
 clearInterval(timer);
 // im Spiel gelten der echte Ort und die echte Distanz
 const spot=G.punting?G.n:stSetup.spot,fd=G.punting?G.fd:Math.max(0,spot-2);
 const punting=G.punting;neuerSpielzug();
 Object.assign(G,{punting,newDrive:false,phase:"pre",set:true,play:"punt",n:spot,fd,aim:"normal",two:false,dn:4,off:0,nextOff:0,pl:[],sel:null,t:0,playdef:{}});
 paint(stSetup.role=="punt");
 line(0,PUNT_TEAM);G.cpuFront=pickFront();line(1,RETURN_TEAMS[stSetup.role=="return"?stSetup.front:G.cpuFront]);
 for(const p of G.pl)fillSkills(p);
 gunnerTempo();
 G.ball=stPlayer("OL3");
 say(stSetup.role=="punt"?`4. Versuch an der ${eigene(G.n)}. Wähle deinen Punt.`:`Der Gegner puntet von ${seite(G.n)}. Wähle deine Aufstellung.`);render()}
// in den Special Teams blockt und tackelt jeder; fehlende Werte werden aus der Physis abgeleitet
const ST_TCK={WR:6,FB:6,TE:5,OL:4,P:3};
function fillSkills(p){const a=p.a,m=Math.round((a.str+a.agi)/2);
 p.a={rbk:m,pbk:m,rst:m,prs:m,tck:ST_TCK[p.pos]??5,cov:4,cat:4,rte:4,run:5,pas:5,kon:6,dis:6,...a}}
// Gunner: schneller in der Deckung, auch noch beim Return
const gunnerTempo=()=>{for(const p of team(0))p.sp*=1+skillStufe(p,"gunner")*B.spezial.gunner.tempo};
// Block Artist: kommt von weiter weg noch an den Ball
const blockWeite=(d,basis)=>basis+skillStufe(d,"blockart")*B.spezial.blockart.weite;
// wer ungeblockt durchkommt: mit Block Artist häufiger, und dann eher er selbst
function freierRusher(grund){
 const l=team(1).filter(p=>p.rush),w=l.map(d=>1+skillStufe(d,"blockart"));
 if(rnd()>=grund+Math.max(0,...l.map(d=>skillStufe(d,"blockart")))*B.spezial.blockart.frei)return null;
 let r=rnd()*w.reduce((a,b)=>a+b,0);return l.find((d,i)=>(r-=w[i])<=0)||null}
const kickBlocker=(spot,basis)=>team(1).find(d=>free(d)&&dist(d,spot)<blockWeite(d,basis));
// Return Ace: mehr Übersicht, und der erste Tackle rutscht leichter ab
function returnAss(ret){
 const s=skillStufe(ret,"retace"),A=B.spezial.retace;if(!s)return;
 ret.entgleitet=s*A.entgleiten;for(const k of["run","kon"])ret.a[k]=clamp(ret.a[k]+s*A.auge,1,10);fx(ret,"retace")}
function pickFront(){const r=rnd();return r<.25?"block":r<.85?"return":"sicher"}
// „Nächster Punt“ startet ohne Modus-Wechsel: newPunt muss alles vom letzten Punt zurücksetzen

// ---------- Im ganzen Spiel ----------
function startPunt(text=""){
 G.punting=true;stSetup.role=G.poss=="h"?"punt":"return";newPunt();
 if(text){say(`${text} ${$("msg").textContent}`);render()}}
// wertet den Punt aus: Punkte, Uhr und wer als Nächstes wo den Ball hat
function puntDone(){
 const o=G.poss,d=other(o),r=G.puntResult,m=$("msg").textContent,ball=(poss,n,off=0)=>({poss,n,off});
 const secs=B.uhr.kick+(G.flipped||G.play=="fake"?Math.max(0,Math.round((G.t-(G.flipped?30:0))/10)):0);
 G.clock=Math.max(0,G.clock-secs);G.running=false;G.newDrive=false;G.plan=null;G.kicked=false;
 const touchdown=wer=>{G.pts[wer]+=6;G.try=wer;say(`${m} ${wer=="h"?"Extrapunkt oder Two-Point?":"Der Gegner ist beim Zusatzversuch."}`);render()};
 if(r.fake){
  if(r.td)return touchdown(o);
  if(r.safety){G.pts[d]+=2;G.plan={kickoff:o,n:32}}
  else G.plan=r.first?ball(o,G.n,G.nextOff):ball(d,40-G.n,G.nextOff?-G.nextOff:0)}
 else{
  if(r.td)return touchdown(d);
  if(r.behalten)G.plan=ball(o,r.n,r.off);
  else if(r.safety){G.pts[o]+=2;G.plan={kickoff:d,n:32}}
  else G.plan=r.fumble?r.n<=.5?ball(o,32):ball(o,40-r.n,r.off):ball(d,r.n,r.off)} // in der Endzone gesichert oder hindurch: Touchback
 endOfPlay("")}

// ---------- Snap ----------
function snapPunt(fake){
 // nahe der gegnerischen Endzone puntet der Computer hoch oder ins Aus
 G.kick=stSetup.role=="punt"?stSetup.kick:(r=>G.punting&&G.n<=22?r<.5?"aus":"hoch":r<.55?"weit":r<.85?"hoch":"aus")(rnd());
 if(stSetup.role=="return")fake=(!G.punting||G.n-G.fd<=1.5)&&rnd()<B.st.fakeChance;
 G.sel=G.hover=null;G.los=losY();
 for(const p of G.pl){p.eng=null;p.target=null;p.stun=0;p.cool=0;p.next=0;p.pull=null;p.wp=null;p.route=null;p.man=null;p.zone=null;p.rush=false;p.move=null}
 const rusher=stSetup.role=="return"?stSetup.front:null;
 for(const p of team(1))p.rush=p.pos=="DL"||p.pos=="LB"&&p.y>G.los-1.5;
 if(fake)return fakePunt();
 // ab und zu bleibt ein Rusher ungeblockt
 G.frei=freierRusher(B.st.frei[rusher||G.cpuFront]);if(G.frei)G.frei.sp*=1.35;
 G.carrier=null;G.ball=stPlayer("P1");say("Snap zum Punter!");render();anpfiff()}
// Fake: der Personal Protector läuft selbst
function fakePunt(){
 const fb=stPlayer("FB");G.play="fake";G.gap=rnd()<.5?7.5:13.5;G.carrier=G.ball=fb;G.run=true;G.caught=0;
 say("Fake Punt!");render();go()}

// ---------- Protektion und Deckung ----------
// zwei Gegner beschäftigen sich; der Angreifer gewinnt mit einem Würfelduell die Bahn
function holdUp(blocker,runner,a,b){
 if(!blocker.eng&&!runner.eng&&!blocker.stun&&runner.cool<=G.t&&dist(blocker,runner)<1){engage(blocker,runner);blocker.next=G.t+B.st.duellAlle}
 if(blocker.eng==runner&&G.t>=blocker.next){
  blocker.next=G.t+B.st.duellAlle;
  // wer am Blocker vorbei will: Block Artist beim Rush, Gunner in der Deckung
  const art=runner.side?"blockart":"gunner",plus=skillStufe(runner,art)*B.spezial[art].duell;
  if(d10()+b+plus>d10()+a+B.st.blockBonus){release(blocker,runner);blocker.stun=8;runner.cool=G.t+8}}}
function puntTick(){
 G.t++;const P=B.st,punter=stPlayer("P1"),ret=stPlayer("RET"),kicked=!!G.punt;
 const blocker=team(0).filter(p=>["OL","TE","FB"].includes(p.pos)),gunner=team(0).filter(p=>p.pos=="WR");
 const rusher=team(1).filter(p=>p.rush),jammer=team(1).filter(p=>p.pos=="DB"&&p.id<"DB3");
 for(const p of G.pl)if(p.stun>0)p.stun--;
 // bis der Ball weg ist: rushen und schützen
 for(const r of rusher)if(!r.eng&&!r.stun&&!kicked)moveTo(r,punter);
 for(const o of blocker){const r=nearest(o,rusher.filter(r=>r!=G.frei&&(!r.eng||r.eng==o)));
  if(!kicked&&r){if(!o.eng&&!o.stun)moveTo(o,{x:r.x,y:Math.max(r.y,G.los+.2)},1.1);holdUp(o,r,o.a.pbk,r.a.prs)}}
 gunner.forEach((g,i)=>{const j=jammer.find(j=>j.id=="DB"+(i+1));if(j)holdUp(j,g,j.a.cov,g.a.agi)});
 if(kicked){
  for(const o of blocker)if(o.eng&&team(1).includes(o.eng))release(o,o.eng);
  moveTo(ret,G.punt.land);
  for(const p of team(0))if(!p.eng&&!p.stun&&p!=punter){const lane=p.x-10.5;
   moveTo(p,p.pos=="WR"||dist(p,G.punt.land)<6?G.punt.land:{x:10.5+lane*1.4,y:G.punt.land.y},p.pos=="OL"?.85:1)}
  // Return-Blocker stellen sich den Verfolgern in den Weg
  for(const p of team(1))if(p!=ret&&!p.eng&&!p.stun&&!jammer.includes(p)){
   const c=nearest(p,team(0).filter(q=>q!=punter&&!q.eng&&dist(q,p)<6));
   if(c){moveTo(p,c,.9);holdUp(p,c,p.a.rst,c.a.agi)}else moveTo(p,{x:p.x,y:G.punt.land.y+3},.8)}
  const a=G.air;a.age++;a.x+=(G.punt.land.x-a.x)/a.left;a.y+=(G.punt.land.y-a.y)/a.left;a.left--;
  if(G.punt.call==null&&a.left<=P.fairFrage&&!G.punt.aus){G.punt.call="return";if(callCatch())return}
  if(a.left<=0)return landPunt();
  return}
 if(G.t>=P.kickTick)kickPunt()}
function kickPunt(){
 const punter=stPlayer("P1"),r=kickBlocker(punter,B.st.blockReichweite);
 if(r)return blockedPunt(r);
 const a=punter.a,k=G.kick,wurf=d10(),shank=wurf+a.pge<B.st.shankUnter;
 let yards=k=="weit"?29+a.pst*2+wurf*1.3:k=="hoch"?23+a.pst*2+wurf:17+a.pst*2+wurf*1.4;
 if(shank)yards=18+wurf;
 const eck=skillStufe(punter,"coffin"),E=B.spezial.coffin,aus=k=="aus"&&!shank&&d10()+a.pge+eck*E.aus>=B.st.ausAb;
 const x=aus?(punter.x<10.5?.3:20.7):clamp(10.5+(rnd()-.5)*(k=="aus"?15:11),1,20);
 let y=G.los-yards/2.5;
 // Coffin Corner: statt in die Endzone kurz davor
 const ecke=y<ENDZONE+.4&&!shank&&eck&&rnd()<eck*E.kante;
 if(ecke){y=ENDZONE+.4+rnd()*E.breite;yards=(G.los-y)*2.5}
 const hang=Math.round(((k=="hoch"?B.st.hangHoch:k=="weit"?B.st.hangWeit:B.st.hangAus)+(a.hang-B.skala.mitteIntern)*B.st.jeHang)*(shank?.6:1));
 G.punt={land:{x,y},yards,aus,call:null,spot:G.n};
 G.air={p:ret1(),to:{x,y},x:punter.x,y:punter.y,age:0,left:hang};G.ball=punter;fx(punter,"throw");inc(punter,"Punts");
 if(ecke)fx(punter,"coffin");
 say(shank?"Der Punt ist dem Punter über den Spann gerutscht!":`Punt! ${KICKS[k]}${ecke?", auf die Coffin Corner":""}.`)}
const ret1=()=>stPlayer("RET");
// Entscheidung des Returners, kurz bevor der Ball kommt; true, wenn eine Frage offen ist
function callCatch(){
 const ret=ret1(),land=G.punt.land,near=team(0).filter(p=>!p.eng&&dist(p,land)<B.st.bedraengt).length;
 if(stSetup.role=="return"){
  const set=c=>()=>{G.punt.call=c;anpfiff()};
  ask(`Der Ball kommt an der eigenen ${fmt(yd(land.y-ENDZONE))} runter, ${near} Verfolger in der Nähe.`,[["Return",set("return")],["Fair Catch",set("fair")],["Rollen lassen",set("roll")]]);return true}
 G.punt.call=land.y<ENDZONE+4?"roll":near?"fair":"return";return false}
function landPunt(){
 const{land,aus,call}=G.punt,ret=ret1(),punter=stPlayer("P1"),P=B.st;G.air=null;
 if(land.y<ENDZONE)return deadPunt("Touchback.",32,{touchback:true});
 const n=40-(land.y-ENDZONE); // Abstand des Return-Teams zur gegnerischen Endzone
 if(aus)return deadPunt("Der Punt geht ins Aus.",n,{x:land.x});
 if(call=="roll"){
  const y=land.y-(d10()-3)*.6;
  const eck=skillStufe(punter,"coffin");
  if(y<ENDZONE&&eck&&rnd()<eck*B.spezial.coffin.kante)return deadPunt("Der Ball bleibt kurz vor der Endzone liegen.",39.6,{x:land.x});
  return y<ENDZONE?deadPunt("Der Ball rollt in die Endzone, Touchback.",32,{touchback:true}):deadPunt("Der Ball bleibt liegen.",40-(y-ENDZONE),{x:land.x})}
 ret.x=land.x;ret.y=land.y;G.ball=ret;
 const cover=team(0).filter(free),near=nearest(ret,cover),bedraengt=near&&dist(near,ret)<1.8;
 const sicher=d10()+((ret.a.cat+ret.a.kon)/2)+skillStufe(ret,"retace")*B.spezial.retace.auge>=P.fangAb+(bedraengt&&call!="fair"?P.fangBedraengt:0);
 if(!sicher){
  if(near&&dist(near,ret)<3){fx(ret,"broke");return deadPunt(`Muff! ${near.label} sichert den Ball für das Punt-Team.`,40-(land.y-ENDZONE),{behalten:true,x:land.x})}
  ret.stun=8}
 fx(ret,"catch");
 if(call=="fair")return deadPunt("Fair Catch.",n,{x:land.x});
 startReturn(sicher)}
// Punter-Statistik, wenn der Ball tot ist. n = Abstand des Return-Teams zur Endzone, in die es läuft.
// Netto: vom Snap-Punkt bis dort, wo das Return-Team beginnt (ein Touchback zieht 20 Yards ab).
function recordPunt(n,{returned,touchback}={}){
 const p=stPlayer("P1"),spot=G.punt.spot,netto=yd(spot+n-40);
 // Brutto ohne Return: bis zum toten Ball; beim Touchback bis zur Goal Line
 if(!returned)G.punt.yards=touchback?yd(spot):netto;
 const brutto=Math.round(G.punt.yards*10)/10;
 inc(p,"Punt Yards",brutto);inc(p,"Netto Yards",netto);hoch(p,"Punt Lang",brutto);
 if(touchback)inc(p,"Touchbacks");else if(n>32)inc(p,"Inside 20")}
// Ball tot: n = Abstand des neuen Offense-Teams zur Endzone, x = Spalte, in der er liegt (ohne Angabe Feldmitte).
// off im Ergebnis ist immer aus Sicht der Mannschaft, die jetzt den Ball hat
function deadPunt(text,n,{behalten,touchback,x}={}){
 clearInterval(timer);G.phase="post";G.air=null;
 recordPunt(n,{touchback});
 const wer=behalten?"Das Punt-Team":"Das Return-Team";
 say(`${text} Punt ${fmt(Math.max(0,G.punt.yards))} Yards. ${wer} beginnt an der ${eigene(behalten?40-n:n)}.`);
 G.puntResult={n:behalten?40-n:n,behalten:!!behalten,off:x==null?0:behalten?seitlich(x):-seitlich(x)};
 if(G.punting)return puntDone();
 render()}
function blockedPunt(r){
 inc(r,"Geblockte Punts");fx(r,"shed");clearInterval(timer);G.phase="post";
 const spot=stPlayer("P1").y-ENDZONE,td=d10()>=B.st.blockTdAb,p=stPlayer("P1");
 inc(p,"Punts");inc(p,"Geblockt");inc(p,"Netto Yards",yd(G.n+(td?0:clamp(40-spot,1,39))-40));
 say(`${r.label} blockt den Punt! ${td?"TOUCHDOWN für das Return-Team!":`Das Return-Team übernimmt an der ${eigene(clamp(40-spot,1,39))}.`}`);
 G.puntResult={n:clamp(40-spot,1,39),td};
 if(G.punting)return puntDone();
 render()}

// ---------- Return ----------
// Feld um 180 Grad drehen und die Seiten tauschen
function flipField(){
 for(const p of G.pl){p.x=21-p.x;p.y=48-p.y;p.side=1-p.side;p.eng=null;p.target=null;p.man=null;p.zone=null;p.rush=false;p.flat=null;p.spy=false;p.aggressive=false;p.deep=false;p.attack=null;p.pull=null;p.route=null;p.wp=null;p.confused=false;p.playBall=false}
 G.flipped=true;paint(stSetup.role=="return")}
function startReturn(){
 const ret=ret1();flipField();
 for(const p of G.pl){p.cool=0;p.next=0;p.stun=Math.min(p.stun,4);p.sp*=p==ret?B.st.returnerTempo:p.side?B.st.deckungTempo:1} // die Uhr des Spielzugs beginnt neu
 G.pl=[ret,...G.pl.filter(p=>p!=ret)];
 Object.assign(G,{carrier:ret,ball:ret,run:true,moves:0,gap:null,pass:false,t:30,caught:0,los:ret.y,n:ret.y-ENDZONE,fd:0,dn:1,n0:null,returnStart:ret.y});
 returnAss(ret);say(`${ret.label} fängt und läuft los!`);render();go()}
// Ende eines Returns oder Fakes (ersetzt die normale Down-Auswertung)
function stOver(text){
 clearInterval(timer);G.phase="post";
 const msg=text.replace(/ \+\d+ Punkte\./,"").replace(/ [+-]?[\d,]+ Yards(, First Down!|\.)/,"").replace(" Turnover on Downs.","");
 if(G.play=="fake"){
  const{td,first,safety}=G.ausgang,erreicht=td||first;
  G.puntResult={fake:true,first:erreicht,td,safety};
  say(`${msg} ${erreicht?"Der Fake klappt, First Down!":"Der Fake scheitert."}`)}
 else if(G.ko)return koReturnEnde(msg);
 else{
  const c=G.carrier,y=c?yd(G.returnStart-c.y):0,{td,safety,fumble}=G.ausgang;
  if(c){inc(c,"Returns");inc(c,"Return Yards",y)}
  recordPunt(td?0:c?c.y-ENDZONE:G.n,{returned:true});
  G.puntResult={n:td?0:c?c.y-ENDZONE:G.n,td,fumble,safety,off:fumble?-G.turnOff:c?seitlich(c.x):0};
  say(`${msg} Punt ${fmt(G.punt.yards)} Yards, Return ${fmt(y)} Yards.`)}
 if(G.punting||G.kicking)return puntDone();
 render()}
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
const stStatus=()=>`Special Teams: ${stSetup.role=="punt"?"Du puntest":"Du returnst"}, Punt von der ${eigene(stSetup.spot)}.${G.flipped&&G.carrier&&(G.phase=="live"||G.phase=="ask")?` Return ${fmt(yd(G.returnStart-G.carrier.y))} Yards.`:""}`;
