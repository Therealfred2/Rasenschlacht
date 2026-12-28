// REGELN: Spielstand, Aufstellung, Downs, Punkte.

// ---------- Helfer ----------
const d10=()=>1+Math.random()*10|0;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const ENDZONE=4; // Kästchen pro Endzone
const setX=x=>clamp(x,.5,20.5),setY=y=>clamp(y,.5,47.5); // Aufstellung und Wege
const runX=x=>clamp(x,.4,20.6),runY=y=>clamp(y,.4,47.6); // Bewegung
const losY=()=>ENDZONE+G.n;
const yd=v=>Math.round(v*25)/10; // Kästchen in Yards, auf Zehntel
const fmt=v=>v.toLocaleString("de-DE",{minimumFractionDigits:1,maximumFractionDigits:1});
const signed=v=>(v>0?"+":"")+fmt(v);
const mark=n=>{const y=yd(n);return y==50?"Mittellinie":y>50?`eigene ${fmt(100-y)}`:`gegnerische ${fmt(y)}`};

let G,timer;
const say=m=>document.getElementById("msg").textContent=m;
const inc=(p,k,v=1)=>{const s=G.st[p.key]||={};s[k]=(s[k]||0)+v};
const team=side=>G.pl.filter(p=>p.side==side);
const free=p=>!p.down&&!p.eng;
const nearest=(a,list)=>list.reduce((b,p)=>!b||dist(a,p)<dist(a,b)?p:b,null);
const playById=id=>PLAYS.find(p=>p.id==id);
const dirOf=pl=>G.dirs?.[pl.id]??pl.start??(pl.gaps.length>>1);
const pulls=(pl,x)=>pl.pull?pl.pull(x):{};
const back=()=>G.pl.find(p=>p.side==0&&(p.pos=="RB"))||G.pl.find(p=>p.side==0&&p.pos=="FB");

// ---------- Spiel und Spielzugwahl ----------
function newGame(){
 clearInterval(timer);
 G={teamO:G?.teamO||"falken",teamD:G?.teamD||"liga",dirs:{},score:0,drive:1,n:30,dn:1,fd:26,st:{},book:{},runs:0,pid:"zone",dcall:"auto",sel:null};
 setup();say("Dein Ball. Wähle einen Spielzug.")}
function setup(){clearInterval(timer);G.phase="pre";G.set=false;G.def=null;G.read=null;G.bluff=null;G.pl=[];choose(G.pid)}
function choose(id){const pl=playById(id);G.pid=id;G.play=pl.type;G.routes={...pl.routes};
 if(!G.set){G.pl=[];line(0,FORM[0][pl.form][1]);G.ball=G.pl[0]}render()}

// ---------- Aufstellung ----------
function line(side,list){
 const los=losY();
 for(const[id,row,col]of list){
  const pos=id.replace(/\d/,""),data=(side?DEFP:OFFP)[id],a={...data.a};
  const mod=(side?TEAMS_D[G.teamD]:TEAMS_O[G.teamO]).mod[pos]||{};
  for(const k in mod)if(a[k]!=null)a[k]=clamp(a[k]+mod[k],1,10);
  const sp=B.tempo.basis+a.spd*B.tempo.jeSchnelligkeit+(side&&(pos=="LB"||pos=="DB")?B.tempo.bonusLbDb:0);
  G.pl.push({id,pos,side,key:side+id,a,name:data.name,nr:data.nr,label:`${data.role||pos} ${data.name}`,tag:data.role,
   sp,x:col+.5,y:setY(los+row+.5),down:false,stun:0,eng:null,wp:null,cool:0})}}
function pickCall(){const long=G.n-G.fd>3,r=Math.random();
 const pool=long?CALL_POOL.long:CALL_POOL.short;return pool[r*pool.length|0]}
function lineUp(){
 G.set=true;const form=playById(G.pid).form;
 G.def=Math.random()<.7?DEF_ANSWER[form]:Math.random()*FORM[1].length|0;line(1,FORM[1][G.def][1]);
 planDefense();assignDefense(G.look);edges();unstack();G.read=readDefense();
 say(`Defense: ${FORM[1][G.def][0]}. Snap, oder wechsle auf einen Spielzug mit gleicher Formation.`);render()}

// niemand steht verdeckt unter einem Mitspieler
function unstack(){
 const d=team(1);
 for(let pass=0;pass<4;pass++)for(let i=0;i<d.length;i++)for(let j=i+1;j<d.length;j++){
  const a=d[i],b=d[j];if(dist(a,b)>=.9)continue;
  const k=(1-Math.abs(a.x-b.x))/2,side=a.x<=b.x?1:-1;a.x=setX(a.x-side*k);b.x=setX(b.x+side*k)}}
// Was der QB vor dem Snap erkennt. Box und Safeties sind sichtbar, die Deckung ist eine Einschätzung.
function readDefense(){
 const R=B.read,los=losY(),depth=d=>los-d.y,inside=d=>d.x>=5&&d.x<=16;
 const box=team(1).filter(d=>depth(d)<=R.boxTiefe&&inside(d));
 const sure=clamp(G.pl[0].a.pas*R.jePunkt-R.abzug-(G.bluff?B.bluff.tarnung:0),R.min,R.max);
 return{left:box.filter(d=>d.x<10.5).length,right:box.filter(d=>d.x>=10.5).length,
  deep:team(1).filter(d=>depth(d)>=R.tiefAb).length,
  blitz:team(1).filter(d=>d.pos!="DL"&&depth(d)<=R.anDerLine&&inside(d)),
  // wer nicht durchschaut, glaubt der Show
  guess:Math.random()<sure?G.call:G.bluff?G.look:MISREAD[G.call]}}

// G.call wird gespielt, G.look ist das, was vor dem Snap zu sehen ist
function planDefense(){
 const P=B.bluff,any=list=>list[Math.random()*list.length|0],covers=["c2","c3","c4","man"];
 let bluff=BLUFFS[G.dcall]?G.dcall:null,call=G.dcall;
 if(G.dcall=="auto"){
  call=pickCall();
  if(Math.random()<P.chance)bluff=call=="blitz"?"hidden":Math.random()<P.anteilShowBlitz?"show":"shell"}
 else if(bluff)call=bluff=="hidden"?"blitz":any(covers);
 G.bluff=bluff;G.call=call;
 G.look=bluff=="show"?"blitz":bluff?any(covers.filter(c=>c!=call)):call}
// Beim Snap: echte Aufgaben verteilen, aber jeder startet dort, wo er sich gezeigt hat
function dropDisguise(){
 if(!G.bluff)return;
 const spots=team(1).map(d=>[d.x,d.y]);
 assignDefense(G.call);edges();
 team(1).forEach((d,i)=>{[d.x,d.y]=spots[i]})}

// Aufgaben und Startplätze der Defense
function assignDefense(call){
 const los=losY(),put=(d,x,depth)=>{d.x=setX(x);d.y=setY(los-depth)};
 let rest=team(1).filter(d=>d.pos!="DL").sort((a,b)=>(a.pos=="LB")-(b.pos=="LB"));
 for(const d of team(1)){d.man=null;d.zone=null;d.flat=null;d.deep=d.corner=false;d.rush=d.pos=="DL"}
 if(call=="blitz"){
  const blitzers=rest.filter(d=>d.pos=="LB").sort((a,b)=>(a.tag=="MIKE")-(b.tag=="MIKE")).slice(0,2);
  for(const d of blitzers){d.rush=true;put(d,d.x,1);rest=rest.filter(x=>x!=d)}}
 // die erste passende Rolle gewinnt, bei Gleichstand der nähere Spieler
 const take=(x,roles)=>{
  const score=d=>{const k=roles.findIndex(g=>g.split(" ").includes(d.tag));return(k<0?9:k)*100+Math.abs(d.x-x)};
  const d=rest.reduce((a,b)=>!a||score(b)<score(a)?b:a,null);if(d)rest=rest.filter(v=>v!=d);return d};
 if(ZONES[call])return assignZones(call,take,put,()=>rest);
 assignMan(take,put,()=>rest)}
// übrige Verteidiger nebeneinander um die Mitte verteilen
const spread=(list,place)=>list.forEach((d,i)=>place(d,10.5+(i-(list.length-1)/2)*4));
function assignZones(call,take,put,rest){
 const los=losY(),outer=x=>x<5||x>16;
 const forCb=z=>outer(z[0])&&(z[2]||call=="c2"),prio=z=>forCb(z)?0:z[2]?1:2;
 for(const zone of[...ZONES[call]].sort((a,b)=>prio(a)-prio(b))){
  const[x,depth,deep]=zone,d=take(x,forCb(zone)?["CB"]:deep?["FS","SS","CB"]:["MIKE WILL SAM","SS","CB"]);
  if(!d)break;
  d.deep=!!deep;d.zone={x,y:setY(los-depth)};d.corner=d.deep&&(x<5||x>16);
  put(d,x,d.corner?3:deep?6:depth);d.startY=d.y}
 spread(rest(),(d,x)=>{d.zone={x,y:setY(los-7)};put(d,x,7)})}
function assignMan(take,put,rest){
 const los=losY();
 const targets=team(0).filter(o=>!["QB","OL"].includes(o.pos)).sort((a,b)=>(b.pos=="WR")-(a.pos=="WR")||Math.abs(b.x-10.5)-Math.abs(a.x-10.5));
 for(const o of targets){
  const d=take(o.x,o.pos=="WR"?["CB","SS","WILL","MIKE SAM","FS"]:o.pos=="TE"?["SS","SAM","MIKE WILL","CB","FS"]:["WILL","MIKE SAM","SS","CB","FS"]);
  if(!d)break;d.man=o;put(d,o.x,o.pos=="WR"?2:3.5)}
 spread(rest(),(d,x)=>{d.deep=true;d.zone={x,y:setY(los-11)};put(d,x,9)})}
// die äußeren Linemen stehen als Defensive Ends neben den Tackles
function edges(){
 const dl=team(1).filter(d=>d.pos=="DL").sort((a,b)=>a.x-b.x);
 const off=team(0).filter(o=>Math.abs(o.y-(losY()+.5))<.1&&["OL","TE"].includes(o.pos)).map(o=>o.x);
 if(dl.length<3)return;
 const l=dl[0],r=dl[dl.length-1];
 l.x=setX(Math.min(...off)-1.6);r.x=setX(Math.max(...off)+1.6);
 for(const d of[l,r]){d.edge=true;d.tag="DE";d.label=`DE ${d.name}`}}

// ---------- Ende eines Spielzugs ----------
function credit(g){const c=G.carrier;if(!c)return;
 if(G.thrower){inc(G.thrower,"Passing Yards",g);inc(c,"Receiving Yards",g)}else{inc(c,"Carries");inc(c,"Rushing Yards",g)}}
function over(text){clearInterval(timer);G.phase="post";
 if(defMode())countDefense(text);
 if(G.n0!=null){const b=G.book[G.pid]||={n:0,y:0};b.n++;b.y+=G.gain||0;if(G.play!="pass")G.runs++;G.n0=null}
 say(`${text} (Defense: ${CALLS[G.call]}${G.bluff?", "+BLUFFS[G.bluff]:""})`);render()}
function finish(text,spot){
 const n=Math.max(.04,Math.round(spot*25)/25),gain=G.n-n;credit(yd(gain));G.gain=yd(gain);
 if(n>39.98)return endDrive(`${text} Safety.`,-2);
 G.n=n;
 if(n<=G.fd+.01){G.dn=1;G.fd=Math.max(0,n-4);return over(`${text} ${signed(yd(gain))} Yards, First Down!`)}
 if(G.dn==4)return endDrive(`${text} Turnover on Downs.`);
 G.dn++;over(`${text} ${signed(yd(gain))} Yards.`)}
function touchdown(){G.gain=yd(G.n);credit(yd(G.n));inc(G.carrier,"Touchdowns");endDrive(`TOUCHDOWN durch ${G.carrier.label}!`,7)}
function endDrive(text,points=0){G.score+=points;G.newDrive=true;over(text+(points>0?` +${points} Punkte.`:""))}
function next(){
 if(defMode()){if(G.newDrive){G.newDrive=false;G.n=30;G.dn=1;G.fd=26}return setupDefense()}
 if(G.newDrive){G.newDrive=false;
  if(G.drive==4){G.phase="over";say(`Ende. ${G.score} Punkte aus 4 Drives.`);return render()}
  G.drive++;G.n=30;G.dn=1;G.fd=26}
 setup();say("Wähle einen Spielzug.")}
function kick(){const x=d10(),k=clamp(Math.ceil(G.n/2)+1,3,10);
 if(x>=k)endDrive(`Field Goal ist gut (${x}).`,3);else endDrive(`Field Goal vorbei (${x}, nötig ${k}+).`)}
