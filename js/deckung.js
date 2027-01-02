// DECKUNG: verteilt die Aufgaben der Defense. Eine Ansage ist {cover, pressure}.
// Jeder Verteidiger bekommt genau eine Aufgabe als Daten: rush, man, zone oder spy.

// die Ansagen der Computer-Defense im Offense-Modus
const CALL_SPEC={c2:{cover:"c2"},c3:{cover:"c3"},c4:{cover:"c4"},man:{cover:"man"},blitz:{cover:"man",pressure:"lb"},runfit:{cover:"runfit"}};

const lbList=list=>list.filter(d=>d.pos=="LB");
const mikeLast=list=>[...list].sort((a,b)=>(a.tag=="MIKE")-(b.tag=="MIKE"));
const byEdge=(a,b)=>Math.abs(b.x-10.5)-Math.abs(a.x-10.5);
// wer blitzt und von welcher Spalte aus
const PRESSURES={
 none:{name:"Kein Druck",pick:()=>[]},
 lb:{name:"LB Blitz",blitz:true,pick:rest=>mikeLast(lbList(rest)).slice(0,2).map(d=>[d,d.x])},
 agap:{name:"A-Gap Blitz",blitz:true,pick:rest=>[...lbList(rest)].sort((a,b)=>Math.abs(a.x-10.5)-Math.abs(b.x-10.5)).slice(0,2).sort((a,b)=>a.x-b.x).map((d,i)=>[d,i?11:10])},
 edge:{name:"Edge Blitz",blitz:true,pick:rest=>[...lbList(rest)].sort(byEdge).slice(0,1).map(d=>[d,d.x<10.5?5:16])},
 cb:{name:"Corner Blitz",blitz:true,pick:rest=>rest.filter(d=>d.tag=="CB").slice(0,1).map(d=>[d,4])},
 safety:{name:"Safety Blitz",blitz:true,pick:rest=>rest.filter(d=>d.tag=="SS"||d.tag=="FS").sort((a,b)=>(a.tag=="FS")-(b.tag=="FS")).slice(0,1).map(d=>[d,14])},
 zblitz:{name:"Zone Blitz",blitz:true,drop:true,pick:rest=>mikeLast(lbList(rest)).slice(0,2).map(d=>[d,d.x])},
 spy:{name:"QB Spy",pick:()=>[]}};

// so tief stehen Linebacker vor dem Snap; in ihre Zone laufen sie erst danach
function lbTiefe(){const S=B.stellung,weg=yd(G.n-(G.fd||0));
 return weg<=S.kurzAb?S.kurz:G.dn>=3&&weg>=S.langAb?S.lang:S.lb}
// Gespiegelt wird die ganze Ansage: erst das Feld umdrehen, wie gewohnt aufstellen, dann zurückdrehen
function imSpiegel(an,fn){
 if(!an)return fn();
 const um=()=>{G.off=-G.off;for(const p of G.pl){p.x=21-p.x;if(p.side){if(p.zone)p.zone={...p.zone,x:21-p.zone.x};if(p.flat!=null)p.flat=21-p.flat}}};
 um();fn();um()}
// Die Defense richtet sich nach der Seite der Offense; wer seine Ansage spiegelt, stellt sie andersherum dagegen
const defSpiegel=()=>gespiegelt()!=!!(defMode()?G.dsel?.spiegel:G.cpuDefSpiegel);
function assignDefense(spec){
 const los=losY(),cover=spec.cover,pressure=PRESSURES[spec.pressure||"none"];
 const put=(d,x,depth)=>{d.x=setX(x);d.y=setY(los-(d.pos=="LB"&&!d.rush?Math.min(depth,lbTiefe()):depth))};
 for(const d of team(1)){d.man=null;d.zone=null;d.flat=null;d.spy=false;d.aggressive=false;d.deep=d.corner=false;d.rush=d.pos=="DL"||!!G.front?.mit.includes(d.id)}
 let rest=team(1).filter(d=>!d.rush).sort((a,b)=>(a.pos=="LB")-(b.pos=="LB"));
 const drop=d=>{rest=rest.filter(v=>v!=d)};
 for(const[d,x]of pressure.pick(rest)){d.rush=true;put(d,x,1);drop(d)}
 if(spec.pressure=="spy"){
  const d=lbList(rest).find(d=>d.tag=="MIKE")||lbList(rest)[0];
  if(d){d.spy=true;put(d,10.5,3.5);drop(d)}}
 if(cover=="c2man"){ // zwei Safeties tief, bevor die Manndeckung verteilt wird
  const deep=rest.filter(d=>d.pos=="DB").sort((a,b)=>(b.tag!="CB")-(a.tag!="CB")).slice(0,2).sort((a,b)=>a.x-b.x);
  deep.forEach((d,i)=>{d.deep=true;d.zone={x:fit(i?15.5:5.5),y:setY(los-11)};put(d,d.zone.x,8);drop(d)})}
 // die erste passende Rolle gewinnt, bei Gleichstand der nähere Spieler
 const take=(x,roles)=>{
  const score=d=>{const k=roles.findIndex(g=>g.split(" ").includes(d.tag));return(k<0?9:k)*100+Math.abs(d.x-x)};
  const d=rest.reduce((a,b)=>!a||score(b)<score(a)?b:a,null);if(d)drop(d);return d};
 // Zone Blitz: der linke Defensive End fällt zurück und zählt als einer der Verteidiger unter den tiefen Zonen
 const end=pressure.drop&&team(1).filter(d=>d.pos=="DL").sort((a,b)=>a.x-b.x)[0];
 const zones=ZONES[cover=="runfit"?"c3":cover];
 if(zones)assignZones(zones,cover,take,put,()=>rest,end?1:0);else assignMan(take,put,()=>rest);
 if(cover=="c0")for(const d of team(1))if(!d.man&&!d.rush&&!d.spy){d.rush=true;d.zone=null;d.deep=false;put(d,d.x,1)}
 // mit Zonen nimmt er die linke Zone, in Manndeckung sichert er kurz links
 if(end){end.rush=false;end.zone={x:fit(zones?B.deckung.endZone:5),y:setY(los-3)}}
 if(cover=="runfit")runFit()}
// übrige Verteidiger nebeneinander um die Mitte verteilen
const spread=(list,place)=>list.forEach((d,i)=>place(d,10.5+(i-(list.length-1)/2)*4));
// tief spielen nur Defensive Backs: sind es zu wenige, teilen sie sich das Feld hinten neu auf
const TIEF_ERSATZ={1:[10.5],2:[5,16],3:[3.5,10.5,17.5]};
// bleiben weniger Verteidiger für die kurzen Zonen als vorgesehen, teilen sie sich die ganze Breite
const KURZ_ERSATZ={1:[10.5],2:[6,15],3:[4.5,10.5,16.5]};
function assignZones(alle,cover,take,put,rest,extra=0){
 const dbs=rest().filter(d=>d.pos=="DB").length,tief=alle.filter(z=>z[2]);
 const hinten=dbs<tief.length?(TIEF_ERSATZ[dbs]||[]).map(x=>[x,11,1]):tief,eng=dbs<tief.length+2;
 let kurz=alle.filter(z=>!z[2]);const frei=rest().length-hinten.length+extra;
 if(frei<kurz.length&&KURZ_ERSATZ[frei])kurz=KURZ_ERSATZ[frei].map(x=>[x,4.5]);
 // die linke davon ist schon vom zurückfallenden End besetzt
 if(extra&&kurz.length)kurz=[...kurz].sort((a,b)=>a[0]-b[0]).slice(1);
 const zones=[...hinten,...kurz];
 const los=losY(),outer=x=>x<5||x>16;
 // stehen fast alle Receiver auf einer Seite (Quads), rücken die Zonen dorthin
 const fang=team(0).filter(o=>["WR","TE"].includes(o.pos)),mehr=fang.filter(o=>o.x>12).length-fang.filter(o=>o.x<9).length,zug=Math.abs(mehr)>=3?Math.sign(mehr)*B.stellung.ueberladen:0;
 const forCb=z=>outer(z[0])&&(z[2]||cover=="c2"),prio=z=>eng&&z[2]?-1:forCb(z)?0:z[2]?1:2;
 for(const zone of[...zones].sort((a,b)=>prio(a)-prio(b))){
  const[mitte,depth,deep]=zone,x=clamp(mitte+zug*(deep?.5:1),2,19),d=take(x,forCb(zone)?deep?["CB","SS","FS"]:["CB","WILL SAM","SS"]:deep?["FS","SS","CB"]:["MIKE WILL SAM ILB","OLB","SS","CB"]);
  if(!d)break;
  d.deep=!!deep;d.zone={x:fit(x),y:setY(los-depth)};d.corner=d.deep&&outer(x);
  put(d,fit(x),d.corner?3:deep?6:depth);d.startY=d.y}
 spread(rest(),(d,x)=>{d.zone={x,y:setY(los-7)};put(d,x,7)})}
function assignMan(take,put,rest){
 const los=losY();
 const targets=team(0).filter(o=>!["QB","OL"].includes(o.pos)).sort((a,b)=>(b.pos=="WR")-(a.pos=="WR")||Math.abs(b.x-10.5)-Math.abs(a.x-10.5));
 for(const o of targets){
  const d=take(o.x,o.pos=="WR"?["CB","SS","WILL","MIKE SAM ILB","FS","OLB"]:o.pos=="TE"?["SS","SAM","MIKE WILL ILB","CB","FS","OLB"]:["WILL","MIKE SAM ILB","SS","CB","FS","OLB"]);
  if(!d)break;d.man=o;put(d,o.x,o.pos=="WR"?2:3.5)}
 // übrige Linebacker sichern die kurze Mitte, tief steht nur ein Safety
 spread(rest(),(d,x)=>{d.deep=d.pos!="LB";d.zone={x,y:setY(los-(d.deep?11:B.stellung.loch))};put(d,x,9)})}
// Front Seven eng zusammen; WILL und Strong Safety gehen nur in die Flat, wenn dort jemand auftaucht
function runFit(){
 const los=losY();
 const home=(d,x,depth)=>{d.x=setX(x);d.y=setY(los-depth);d.zone={x:d.x,y:d.y};d.man=null;d.deep=d.corner=false;d.aggressive=true};
 lbList(team(1)).filter(d=>!d.rush&&!d.spy).sort((a,b)=>a.x-b.x).forEach((d,i)=>{home(d,7.5+i*3,lbTiefe());if(d.tag=="WILL")d.flat=fit(3)});
 const ss=team(1).find(d=>d.tag=="SS"&&!d.rush);if(ss){home(ss,14.8,2.3);ss.flat=fit(18)}
 // die Corner stehen vor ihren Receivern, damit außen nicht zwei Backs nebeneinander stehen
 const xs=team(0).map(o=>o.x),outside=[Math.min(...xs),Math.max(...xs)];
 for(const d of team(1))if(d.corner){const x=outside[d.x<10.5?0:1];if(Math.abs(x-10.5)>6)d.x=x}}
