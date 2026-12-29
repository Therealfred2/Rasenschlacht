// FIELD GOAL und Extrapunkt (Testmodus und ganzes Spiel, G.kicking). Kein Timing: der Kick hängt allein an den Werten des Kickers.
const fgSetup={role:"kick",kicker:"K1",n:8.4,hash:0,front:"normal"};
const FG_DIST=[[6.4,"Extrapunkt 33"],[8.4,"38"],[11.2,"45"],[14,"52"],[16.4,"58"]]; // Kästchen bis zur Goal Line; Kickweite = Yards + 17
const FG_FRONTS={block:"Block rushen",normal:"Normal",fake:"Auf Fake achten"};
const FG_LINE=[["OL1",0,8],["OL2",0,9],["OL3",0,10],["OL4",0,11],["OL5",0,12],["TE1",0,7],["TE2",0,13],["FB",1,6],["WR1",1,14],["P1",2.8,10]];
const FG_DEF={
 block:[["DL1",-1,6.5],["DL2",-1,8.5],["DL3",-1,10],["DL4",-1,11.5],["DL5",-1,13.5],["LB1",-1,7.5],["LB3",-1,12.5],["DB1",-1,5],["DB2",-1,15],["LB2",-3,10],["DB3",-6,10]],
 normal:[["DL1",-1,7],["DL2",-1,9],["DL4",-1,11],["DL5",-1,13],["LB1",-2,8],["LB2",-2,10],["LB3",-2,12],["DB1",-1,3],["DB2",-1,17],["DB3",-6,7],["DB4",-6,13]],
 fake:[["DL1",-1,8],["DL2",-1,10],["DL4",-1,12],["LB1",-2,6],["LB2",-3,10],["LB3",-2,14],["DB1",-2,2],["DB2",-2,18],["DB3",-5,6],["DB4",-5,14],["DB5",-9,10]]};
const fgMode=()=>G.mode=="fg"||!!G.kicking;
const kickYards=()=>Math.round(yd(G.n)+17);
// Streuung am Tor (in Kästchen): wächst mit der Weite, sinkt mit der Genauigkeit; Winkel und Nervosität kommen dazu
function fgStreuung(k){const P=B.fg;
 return kickYards()*(P.streuung-k.a.acc*P.jeGenauigkeit)*(1+Math.abs(G.off)*P.winkel)*(1+(G.druck?Math.max(0,8-k.a.kon)*P.jeNerven:0))}
// Reichweite in Yards: Grundwert + Schusskraft + W10
const fgReichweite=(k,w)=>B.fg.weiteBasis+k.a.arm*B.fg.weiteJeKraft+w;
// Erfolgschance ohne Block
function fgChance(k){
 let weit=0;for(let w=1;w<=10;w++)if(fgReichweite(k,w)>=kickYards())weit+=.1;
 const s=fgStreuung(k),genau=s<=HASH?1:1-(1-HASH/s)**2;
 return Math.round(weit*genau*100)}
const kicker=()=>stPlayer(fgSetup.kicker);
const teamKicker=()=>TEAMS_O[G.teamO].kicker;

function startFg(){Object.assign(G,{st:{},note:""});newFg()}
function newFg(){
 clearInterval(timer);
 // im Spiel gelten der echte Ort und die echte Distanz, der Extrapunkt liegt fest
 const kicking=G.kicking,pat=kicking?G.pat:fgSetup.n==6.4,n=pat?6.4:kicking?G.n:fgSetup.n,
  off=kicking?(pat?0:G.off):fgSetup.hash*HASH,fd=kicking&&!pat?G.fd:Math.max(0,n-4),
  druck=!!kicking&&G.quarter%2==0&&G.clock<=B.spiel.schlussPhase&&Math.abs(lead("h"))<=8;
 neuerSpielzug();
 Object.assign(G,{kicking,pat,druck,phase:"pre",set:true,play:"fg",n,fd,dn:4,off,nextOff:0,pl:[],sel:null,aim:"normal",two:false,newDrive:false});
 paint(fgSetup.role=="kick");
 G.cpuFront=(r=>r<.2?"block":r<.9?"normal":"fake")(rnd());
 line(0,[...FG_LINE,[fgSetup.kicker,3.6,9]]);line(1,FG_DEF[fgSetup.role=="block"?fgSetup.front:G.cpuFront]);
 for(const p of G.pl)fillSkills(p);
 G.ball=stPlayer("OL3");
 const k=kicker(),was=G.pat?"Extrapunkt":`Field Goal aus ${kickYards()} Yards`;
 say(fgSetup.role=="kick"?`${was}. ${k.name} trifft etwa zu ${fgChance(k)} %, wenn niemand blockt.`:`Der Gegner versucht: ${was}. Wähle deine Aufstellung.`);render()}
function goFg(){G.phase="live";render();clearInterval(timer);timer=setInterval(()=>{fgTick();render(true)},110)}
function snapFg(fake){
 const front=fgSetup.role=="block"?fgSetup.front:G.cpuFront;
 if(fgSetup.role=="block")fake=!G.pat&&(!G.kicking||G.n-G.fd<=1.5)&&rnd()<B.fg.fakeChance;
 G.sel=G.hover=null;G.los=losY();
 for(const p of team(1))p.rush=p.pos=="DL"||p.y>G.los-1.5;
 if(fake)return fakeFg();
 if(rnd()<B.fg.frei[front]){const l=team(1).filter(p=>p.rush);G.frei=l[rnd()*l.length|0];G.frei.sp*=1.5}
 G.ball=stPlayer("P1");say("Snap zum Holder!");render();goFg()}
// Fake: der Holder läuft selbst
function fakeFg(){
 const h=stPlayer("P1");G.play="fake";G.gap=rnd()<.5?6.5:14.5;G.carrier=G.ball=h;G.run=true;
 say("Fake!");render();go()}
function fgTick(){
 G.t++;const holder=stPlayer("P1"),spot={x:holder.x,y:G.los+2.8},rusher=team(1).filter(p=>p.rush);
 for(const p of G.pl)if(p.stun>0)p.stun--;
 if(G.fg)return fgFlight();
 for(const r of rusher)if(!r.eng&&!r.stun)moveTo(r,spot,.8);
 for(const o of team(0).filter(p=>["OL","TE","FB","WR"].includes(p.pos))){
  const r=nearest(o,rusher.filter(r=>r!=G.frei&&(!r.eng||r.eng==o)&&dist(r,o)<3));
  if(r){if(!o.eng&&!o.stun)moveTo(o,{x:r.x,y:Math.max(r.y,G.los+.2)},1);holdUp(o,r,o.a.pbk,r.a.prs)}}
 if(G.t>=B.fg.kickTick)kickFg()}
function kickFg(){
 const k=kicker(),spot={x:stPlayer("P1").x,y:G.los+2.8};
 k.x=spot.x-.5;k.y=spot.y+.3;fx(k,"throw");
 inc(k,G.pat?"PAT Versuche":"FG Versuche");
 const r=nearest(spot,team(1).filter(free));
 if(G.frei&&dist(G.frei,spot)<B.fg.blockReichweite)return blockedFg(G.frei);
 if(r&&dist(r,spot)<.5)return blockedFg(r);
 const weite=fgReichweite(k,d10()),seite=(rnd()+rnd()-1)*fgStreuung(k),mitte=10.5-G.off,kurz=weite<kickYards();
 // zu kurze Bälle fallen vor dem Tor herunter
 const ziel={x:mitte+seite*(kurz?weite/kickYards():1),y:kurz?spot.y-weite/2.5:.15};
 G.fg={ziel,gut:!kurz&&Math.abs(seite)<HASH,kurz,seite};
 G.air={x:spot.x,y:spot.y,left:B.fg.flugTicks};G.ball=k;say("Der Ball ist in der Luft!")}
function fgFlight(){
 const a=G.air,z=G.fg.ziel;a.x+=(z.x-a.x)/a.left;a.y+=(z.y-a.y)/a.left;
 if(--a.left>0)return;
 const k=kicker(),pat=G.pat,{gut,kurz,seite}=G.fg,weite=kickYards();
 if(gut){inc(k,pat?"PAT gut":"FG gut");if(!pat)hoch(k,"FG Lang",weite)}
 const art=pat?"Extrapunkt":`Field Goal aus ${weite} Yards`;
 const test=!pat&&!G.kicking?` Der Gegner bekäme den Ball an seiner ${fmt(Math.max(20,yd(G.n)+7))}.`:"";
 endFg(gut?`${art} ist gut!`:`${art} ${kurz?"ist zu kurz":seite<0?"geht links vorbei":"geht rechts vorbei"}.${test}`)}
function blockedFg(r){
 const k=kicker();inc(r,"Geblockte Kicks");inc(k,"Geblockt");fx(r,"shed");G.air=null;
 G.fg={geblockt:true};endFg(`${r.label} blockt den Kick!`)}
function endFg(text){clearInterval(timer);G.phase="post";say(text);
 if(G.kicking)return kickDone();
 render()}
// ---------- Im ganzen Spiel ----------
function startKick(pat){
 G.kicking=true;G.pat=!!pat;fgSetup.role=G.poss=="h"?"kick":"block";fgSetup.kicker=teamKicker();newFg()}
// Punkte, Uhr und Ballbesitz nach einem Kick (Fakes wertet puntDone aus)
function kickDone(){
 const o=G.poss,d=other(o),{gut,geblockt}=G.fg,m=$("msg").textContent;
 if(G.pat)return finishTry(gut?1:0);
 G.clock=Math.max(0,G.clock-B.uhr.kick);G.running=false;G.newDrive=false;G.kicked=false;
 // Ort des Kicks aus Sicht des Gegners
 const ort=40-(G.n+2.8);
 if(gut){G.pts[o]+=3;G.plan={poss:d,n:30,off:0}}
 else if(geblockt&&d10()>=B.fg.blockTdAb){
  G.pts[d]+=6;G.try=d;say(`${m} TOUCHDOWN nach dem Block! ${d=="h"?"Extrapunkt oder Two-Point?":"Der Gegner ist beim Zusatzversuch."}`);return render()}
 // Fehlschuss: Ball am Kickpunkt, mindestens aber an der eigenen 20; nach einem Block am Kickpunkt
 else G.plan={poss:d,n:geblockt?ort:Math.min(32,ort),off:-G.off};
 endOfPlay("")}
function fgControls(){
 if(G.phase=="post")return btn("Nächster Kick",newFg,"go");
 if(G.phase!="pre")return;
 const set=(k,v)=>()=>{fgSetup[k]=v;newFg()};
 if(!G.kicking){chips("Rolle",[["Du kickst",fgSetup.role=="kick",set("role","kick")],["Du blockst",fgSetup.role=="block",set("role","block")]]);
 chips("Weite",FG_DIST.map(([n,l])=>[l,fgSetup.n==n,set("n",n)]));
 chips("Ball",[[-1,"linke Hashmark"],[0,"Mitte"],[1,"rechte Hashmark"]].map(([h,l])=>[l,fgSetup.hash==h,set("hash",h)]));
 chips("Kicker",["K1","K2","K3"].map(id=>[`${OFFP[id].name} (${OFFP[id].art})`,fgSetup.kicker==id,set("kicker",id)]))}
 if(fgSetup.role=="kick"){btn("Kick!",()=>snapFg(false),"go");if(!G.pat)btn("Fake: laufen",()=>snapFg(true));
  if(G.kicking&&!G.pat)btn("Zurück zum Playbook",()=>{G.kicking=false;nextDown()})}
 else{chips("Aufstellung",Object.entries(FG_FRONTS).map(([k,l])=>[l,fgSetup.front==k,set("front",k)]));btn("Snap!",()=>snapFg(false),"go")}}
const fgStatus=()=>`Special Teams: ${fgSetup.role=="kick"?"Du kickst":"Du blockst"}, ${G.pat?"Extrapunkt":`Field Goal aus ${kickYards()} Yards`}.`;
