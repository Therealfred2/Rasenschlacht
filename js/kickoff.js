// KICKOFF (Testmodus und ganzes Spiel, G.kickingOff): Flug und Deckung hier, der Return läuft wie beim Punt (js/special.js).
// Die Rolle steht wie beim Punt in stSetup.role: "punt" = du kickst, "return" = du returnst.
const koSetup={role:"punt",kick:"tief",front:"return",kicker:"K1"};
const KO_KICKS={tief:"Tief",kurz:"Kurz und hoch",onside:"Onside"};
const KO_FRONTS={return:"Return aufbauen",hands:"Onside erwarten"};
const KO_COVER=[["OL1",-.5,1],["OL2",-.5,3],["OL3",-.5,5],["OL4",-.5,7],["OL5",-.5,8.5],["TE1",-.5,11.5],["TE2",-.5,13],["FB",-.5,15],["WR1",-.5,17],["WR2",-.5,19]];
const KO_RETURN={
 return:[["DL1",-5,4],["DL2",-5,7],["DL4",-5,10],["DL5",-5,13],["LB1",-5,16],["LB2",-13,6],["LB3",-13,14],["DB1",-17,8],["DB2",-17,12],["DB3",-10,10],["RET",-25,10]],
 hands:[["DB1",-4.5,3],["DB2",-4.5,6],["DB3",-4.5,9],["DB4",-4.5,11],["DB5",-4.5,14],["DB6",-4.5,17],["LB1",-7,5],["LB2",-7,10],["LB3",-7,15],["DL1",-12,10],["RET",-25,10]]};
const koKicker=()=>stPlayer(koSetup.kicker);

function startKo(){Object.assign(G,{st:{},note:""});newKo()}
function newKo(){
 clearInterval(timer);const kickingOff=G.kickingOff;neuerSpielzug();
 stSetup.role=koSetup.role;
 Object.assign(G,{kickingOff,phase:"pre",set:true,play:"ko",n:kickingOff||26,fd:0,dn:1,off:0,nextOff:0,pl:[],sel:null,aim:"normal",two:false,newDrive:false});
 paint(koSetup.role=="punt");
 G.cpuFront=rnd()<.9?"return":"hands";
 line(0,[...KO_COVER,[koSetup.kicker,1.2,10]]);line(1,KO_RETURN[koSetup.role=="return"?koSetup.front:G.cpuFront]);
 for(const p of G.pl)fillSkills(p);
 gunnerTempo();
 G.ball=koKicker();
 say(koSetup.role=="punt"?`Kickoff von der eigenen ${fmt(yd(40-G.n))}. Wähle deinen Kick.`:`Der Gegner kickt von seiner ${fmt(yd(40-G.n))}. Wähle deine Aufstellung.`);render()}
function kickoff(){
 // in der Schlussphase: wer zurückliegt, kickt onside, und der Führende rechnet damit
 const spaet=G.kickingOff&&G.quarter==4&&G.clock<=B.spiel.schlussPhase;
 if(spaet&&koSetup.role=="punt"&&lead("h")<0)G.cpuFront="hands";
 const front=koSetup.role=="return"?koSetup.front:G.cpuFront;
 // der Computer versucht den Onside Kick nur ab und zu
 G.kick=koSetup.role=="punt"?koSetup.kick:(r=>!G.kickingOff?r<.7?"tief":r<.92?"kurz":"onside":spaet&&lead("a")<0?"onside":r<.75?"tief":"kurz")(rnd());
 G.ko={front,call:null,flug:false};G.sel=G.hover=null;G.los=losY();
 say("Anlauf!");render();anpfiff()}
function koTick(){
 G.t++;const P=B.ko,k=koKicker(),ret=ret1();
 for(const p of G.pl)if(p.stun>0)p.stun--;
 if(!G.ko.flug){if(G.t>=P.anlauf)koKick();else moveTo(k,{x:10.5,y:G.los},.8);return}
 const land=G.ko.land,cover=team(0),front=team(1).filter(p=>p!=ret),onside=G.kick=="onside";
 if(onside){for(const p of G.pl)if(!p.stun&&dist(p,land)<7)moveTo(p,land,.8)}
 else{
  moveTo(ret,{x:land.x,y:Math.min(land.y,43)});
  for(const p of cover)if(!p.eng&&!p.stun){const lane=10.5+(p.x-10.5);
   if(p==k)moveTo(p,{x:10.5,y:G.los-6},.6);else moveTo(p,dist(p,land)<7?land:{x:lane,y:land.y},P.deckungImFlug)}
  for(const p of front)if(!p.eng&&!p.stun){
   const c=nearest(p,cover.filter(q=>q!=k&&!q.eng&&dist(q,p)<5));
   if(c){moveTo(p,c,.9);holdUp(p,c,p.a.rst,c.a.agi)}else moveTo(p,{x:p.x,y:Math.min(p.y,land.y+8)},.8)}}
 const a=G.air;a.age++;a.x+=(land.x-a.x)/a.left;a.y+=(land.y-a.y)/a.left;a.left--;
 if(!onside&&G.ko.call==null&&a.left<=B.st.fairFrage&&!G.ko.aus){G.ko.call="return";if(koFrage())return}
 if(a.left<=0)koLand()}
function koKick(){
 const P=B.ko,k=koKicker(),art=G.kick,wurf=d10();
 k.x=10.5;k.y=G.los+.2;fx(k,"throw");inc(k,"Kickoffs");
 let yards,flug,x=clamp(10.5+(rnd()-.5)*10,1.5,19.5),aus=false;
 if(art=="onside"){yards=11+wurf*.4;flug=P.flugOnside;x=rnd()<.5?3+rnd()*3:15+rnd()*3}
 else{
  yards=art=="tief"?P.tiefBasis+k.a.kst*P.jeKraft+wurf*1.5:P.kurzBasis+k.a.kst+wurf*.8;
  flug=art=="tief"?P.flugTief:P.flugKurz;
  if(d10()+k.a.kge<P.ausUnter){aus=true;x=rnd()<.5?.3:20.7}}
 G.ko={...G.ko,flug:true,aus,yards:Math.round(yards*10)/10,land:{x,y:G.los-yards/2.5}};
 G.air={p:ret1(),x:k.x,y:k.y,age:0,left:flug};G.ball=k;say(art=="onside"?"Onside Kick!":`Kickoff! ${KO_KICKS[art]}.`)}
// Entscheidung des Returners kurz bevor der Ball kommt; true, wenn eine Frage offen ist
function koFrage(){
 const land=G.ko.land,drin=land.y<ENDZONE;if(land.y<0)return false;
 if(koSetup.role=="return"){
  const set=c=>()=>{G.ko.call=c;anpfiff()};
  ask(drin?"Der Ball kommt in deiner Endzone runter.":`Der Ball kommt an der eigenen ${fmt(yd(land.y-ENDZONE))} runter.`,
   [["Return",set("return")],drin?["Abknien: Touchback an die 25",set("knie")]:["Fair Catch",set("fair")]]);return true}
 const near=team(0).filter(p=>!p.eng&&dist(p,land)<B.st.bedraengt).length;
 G.ko.call=drin?(land.y>ENDZONE-1.5&&!near?"return":"knie"):near?"fair":"return";return false}
function koLand(){
 const{land,aus,call}=G.ko,k=koKicker(),ret=ret1();G.air=null;
 if(G.kick=="onside")return onsideBall();
 if(aus)return koDead("Der Kickoff geht ins Aus.",24,{x:land.x});
 if(land.y<0||call=="knie"){inc(k,"KO Touchbacks");return koDead("Touchback.",30)}
 ret.x=land.x;ret.y=land.y;G.ball=ret;
 const near=nearest(ret,team(0).filter(free)),sicher=d10()+((ret.a.cat+ret.a.kon)/2)+skillStufe(ret,"retace")*B.spezial.retace.auge>=B.st.fangAb;
 if(!sicher){
  if(near&&dist(near,ret)<3){fx(ret,"broke");return koDead(`Muff! ${near.label} sichert den Ball für das Kickoff-Team.`,Math.max(.4,land.y-ENDZONE),{behalten:true,x:land.x})}
  ret.stun=8}
 fx(ret,"catch");
 if(call=="fair")return koDead("Fair Catch.",40-(land.y-ENDZONE),{x:land.x});
 startReturn()}
function onsideBall(){
 const{land,front}=G.ko,k=koKicker(),wir=rnd()<B.ko.onside[front]+(k.a.kge-7)*.02;
 const p=nearest(land,team(wir?0:1));p.x=land.x;p.y=land.y;G.ball=p;fx(p,"catch");
 const ort=land.y-ENDZONE;
 if(wir){inc(k,"Onside geholt");return koDead(`${p.label} holt den Onside Kick!`,ort,{behalten:true,x:land.x})}
 koDead(`${p.label} sichert den Onside Kick.`,40-ort,{x:land.x})}
// Ball tot: n = Abstand der Mannschaft, die jetzt den Ball hat, zu ihrer Ziel-Endzone, x = Spalte (ohne Angabe Feldmitte)
function koDead(text,n,{behalten,x}={}){
 clearInterval(timer);G.phase="post";G.air=null;
 G.puntResult={n,behalten:!!behalten,off:x==null?0:behalten?seitlich(x):-seitlich(x)};
 say(`${text} ${behalten?"Das Kickoff-Team":"Das Return-Team"} beginnt an der ${eigene(n)}.`);
 if(G.kickingOff)return koDone(0);
 render()}
// Ende eines Returns (von stOver aufgerufen)
function koReturnEnde(msg){
 const c=G.carrier,y=c?yd(G.returnStart-c.y):0,{td,safety,fumble}=G.ausgang;
 if(c){inc(c,"KO Returns");inc(c,"KO Return Yards",y)}
 // in der eigenen Endzone gestoppt ist ein Touchback, keine Safety
 const n=td?0:safety?30:c?c.y-ENDZONE:G.n;
 G.puntResult={n,td,fumble,off:fumble?-G.turnOff:c&&!safety?seitlich(c.x):0};
 say(`${safety?"Touchback.":msg} Kickoff ${fmt(G.ko.yards)} Yards, Return ${fmt(y)} Yards.`);
 if(G.kickingOff)return koDone(Math.max(1,Math.round((G.t-30)/10)));
 render()}
// im Spiel: n = Abstand des Kicks zur Goal Line, nach einer Safety 32 (eigene 20)
function startKickoff(k,text="",n=26){
 const mine=k=="h";
 Object.assign(G,{poss:k,kickingOff:n,punting:false,kicking:false,plan:null,try:null,two:false,running:false,huddle:true,newDrive:false});
 G.teamO=mine?spielSetup.myO:spielSetup.cpuO;G.teamD=mine?spielSetup.cpuD:spielSetup.myD;
 koSetup.role=mine?"punt":"return";koSetup.kicker=teamKicker();newKo();
 say(`${text} ${$("msg").textContent}`.trim());render()}
// Uhr, Punkte und Ballbesitz nach dem Kickoff; ohne Return läuft keine Zeit ab
function koDone(secs){
 const o=G.poss,d=other(o),x=G.puntResult,ball=(poss,n)=>({poss,n,off:x.off||0});
 G.clock=Math.max(0,G.clock-secs);G.running=false;G.kicked=false;G.plan=null;
 if(x.td&&!x.behalten){G.pts[d]+=6;G.try=d;say(`${$("msg").textContent} ${d=="h"?"Extrapunkt oder Two-Point?":"Der Gegner ist beim Zusatzversuch."}`);return render()}
 G.plan=x.behalten?ball(o,x.n):x.fumble?x.n<=.5?{poss:o,n:32,off:0}:ball(o,40-x.n):ball(d,x.n);
 endOfPlay("")}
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
const koStatus=()=>`Special Teams: ${koSetup.role=="punt"?"Du kickst":"Du returnst"}, Kickoff.${G.flipped&&G.carrier&&(G.phase=="live"||G.phase=="ask")?` Return ${fmt(yd(G.returnStart-G.carrier.y))} Yards.`:""}`;
