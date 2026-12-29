// DEFENSE-TESTMODUS: Baukasten aus Front, Deckung und Druck, deine Entscheidungen, Computer-Offense.

// ---------- Ansage zusammensetzen ----------
const defName=s=>[FRONTS[s.front].name,COVERS[s.cover][0],...(s.pressure=="none"?[]:[PRESSURES[s.pressure].name])].join(", ");
const blitzing=s=>!!PRESSURES[s.pressure||"none"].blitz||s.cover=="c0";
// welche Bluffs zu einer Ansage passen
const bluffOk=(k,s)=>k=="hidden"?blitzing(s):!blitzing(s);
// was ein Bluff vor dem Snap zeigt
function disguise(spec,bluff){
 if(bluff=="show")return{cover:spec.cover,pressure:"lb"};
 if(bluff=="hidden")return{cover:spec.cover=="c0"?"c2":spec.cover,pressure:"none"};
 if(bluff=="shell")return{cover:spec.cover=="c2"?"c3":"c2",pressure:spec.pressure};
 return spec}
// stellt die Front auf und verteilt die Aufgaben
function alignDefense(sel,spec){
 const front=FRONTS[sel.front];G.noEdges=!!front.olb;
 line(1,front.list);assignDefense(spec);edges();
 const los=losY();
 if(front.olb)for(const d of team(1))if((d.id=="LB1"||d.id=="LB4")&&!d.spy){d.x=d.id=="LB1"?5.8:15.2;d.y=setY(los-1)}
 if(front.shift)for(const d of team(1))if(d.pos=="DL"&&!d.edge)d.x=setX(d.x+front.shift);
 unstack()}
function placeDefense(){
 const s=G.dsel,spec={cover:s.cover,pressure:s.pressure},bluff=G.dbluff;
 G.pl=G.pl.filter(p=>p.side==0);
 G.bluff=bluff;G.spec=spec;G.lookSpec=disguise(spec,bluff);G.call=spec.cover;
 alignDefense(s,G.lookSpec)}
function pickDefense(change){
 Object.assign(G.dsel,change);
 if(G.dbluff&&!bluffOk(G.dbluff,G.dsel))G.dbluff=null;
 placeDefense();render()}
function pickBluff(b){G.dbluff=b;placeDefense();render()}

// ---------- Skizze der Ansage gegen die aktuelle Aufstellung ----------
// Gelb = Rush, Linie = Manndeckung, Fläche = Zone, gestrichelt = Spy oder Flat bei Bedarf
function dsketch(sel){
 const keep=G.pl,edgesOff=G.noEdges;G.pl=keep.filter(p=>p.side==0);
 alignDefense(sel,{cover:sel.cover,pressure:sel.pressure});
 const all=G.pl,qb=all[0],los=losY();G.pl=keep;G.noEdges=edgesOff;
 const c=el("canvas",{width:504,height:300,className:"preview"}),g=c.getContext("2d");g.scale(2,2);
 g.fillStyle="#3f7d46";g.fillRect(0,0,252,150);g.fillStyle=COLOR.line;g.fillRect(0,112,252,2);
 const px=x=>(x+G.off)*12,py=y=>Math.max(8,112+(y-los)*8.5);
 const path=(a,b,col,dash)=>{g.strokeStyle=col;g.lineWidth=1.8;g.setLineDash(dash||[]);g.beginPath();g.moveTo(px(a.x),py(a.y));g.lineTo(px(b.x),py(b.y));g.stroke();g.setLineDash([])};
 const dot=(p,col,r)=>{g.beginPath();g.arc(px(p.x),py(p.y),r,0,7);g.fillStyle=col;g.fill()};
 const defense=all.filter(p=>p.side==1);
 for(const d of defense)if(d.zone&&Math.hypot(d.zone.x-d.x,d.zone.y-d.y)>.5){g.beginPath();g.ellipse(px(d.zone.x),py(d.zone.y),d.deep?28:20,d.deep?13:10,0,0,7);g.fillStyle=d.deep?"#62b6ff66":"#ffffff33";g.fill();path(d,d.zone,"#ffffff99")}
 for(const d of defense){
  if(d.man)path(d,d.man,"#fff");
  if(d.flat!=null)path(d,{x:d.flat,y:los-2},"#fff",[5,3]);
  if(d.spy)path(d,qb,COLOR.qb,[5,3]);
  if(d.rush){const end={x:d.x+(qb.x-d.x)*.4,y:los+.8};path(d,end,COLOR.qb);dot(end,COLOR.qb,2.5)}}
 for(const p of all.filter(p=>p.side==0))dot(p,COLOR.offense,4);
 for(const d of defense){dot(d,COLOR.defense,5.5);g.strokeStyle="#fff";g.lineWidth=1;g.stroke()}
 return c}

// ---------- Computer-Offense ----------
function cpuPlay(){
 const togo=yd(G.n-G.fd),r=rnd(),any=cat=>{const l=PLAYS.filter(p=>p.cat==cat);return l[rnd()*l.length|0]};
 if(gameMode()&&lastTwo()&&lead("a")<0)return any(CATS[r<.3?1:r<.75?2:3]); // spät zurück: werfen
 if(gameMode()&&G.quarter==4&&lead("a")>0&&r<.6)return any("Lauf"); // Führung verwalten
 if(togo<=3)return any(r<.7?"Lauf":"Kurzer Pass");
 if(togo>=8)return any(CATS[r<.15?0:r<.4?1:r<.8?2:3]);
 return any(CATS[r<.45?0:r<.75?1:2])}
// vor dem Snap: die Offense stellt sich auf, du siehst nur das Personal
function setupDefense(){
 clearInterval(timer);neuerSpielzug();G.off=G.nextOff;G.phase="pre";G.set=true;G.pl=[];
 const pl=cpuPlay();G.pid=pl.id;G.play=pl.type;G.routes={...pl.routes};
 if(pl.gaps)G.dirs[pl.id]=rnd()*pl.gaps.length|0;
 line(0,FORM[0][pl.form][1]);G.ball=G.pl[0];placeDefense();
 say(`Gegner: ${FORM[0][pl.form][0]}. Wähle deine Defense und starte mit „Snap!“.`);render()}
// Gegen einen vermeintlichen Blitz wechselt der QB manchmal auf einen schnellen Pass
function cpuAudible(){
 if(!blitzing(G.lookSpec)||rnd()>.5)return;
 const form=playById(G.pid).form,quick=PLAYS.find(p=>p.form==form&&p.cat=="Kurzer Pass");
 if(quick){G.pid=quick.id;G.play=quick.type;G.routes={...quick.routes}}}
function cpuPass(list,last,pressed){
 const value=({p,k})=>((G.los-p.y)*2.5<15?1:B.cpuQb.tiefMut)*((11-k)/10)**B.cpuQb.vorsicht*(B.cpuQb.sockel+Math.min(12,Math.max(0,G.los-p.y)));
 const Q=B.cpuQb;
 // Geduld: früh im Spielzug und ohne Druck nimmt er nur, was deutlich leichter ist
 const wartet=!pressed&&G.t<G.playdef.first+Q.geduld?Q.abschlag:0;
 const grenze=pressed?Q.druck:last?Math.max(Q.zuletzt,Q.wurf):Q.wurf-wartet;
 // erst die machbaren Würfe aussuchen, davon den wertvollsten
 const best=list.filter(o=>o.k<=grenze).sort((a,b)=>value(b)-value(a))[0];
 if(best)return throwTo(best.p,best.k);
 if(last&&d10()<=G.pl[0].a.pas)return throwAway();
 if(!list.length||pressed&&rnd()<.4){G.carrier=G.pl[0];G.run=true;G.caught=G.t-12;say("Der QB läuft!")}
 return go()}

// ---------- Deine Entscheidungen ----------
function askGap(){
 const lb=team(1).filter(d=>d.pos=="LB"&&!d.rush),d=lb.find(d=>d.tag=="MIKE")||lb[0];
 if(!d)return false;
 const attack=x=>()=>{if(x!=null){d.attack={x,y:G.los-.3};d.man=null}go()};
 ask(`Lauf! Wo greift #${d.nr} ${d.name} an?`,[["Links",attack(7.5)],["Mitte",attack(10.5)],["Rechts",attack(13.5)],["Abwarten",attack(null)]]);return true}
function askBall(){
 const p=G.air.to,d=nearest(p,team(1).filter(free));
 if(!d||dist(d,p)>B.ball.reichweite+1)return false;
 ask(`Pass auf ${p.label}! Was macht #${d.nr} ${d.name}?`,[["Auf den Ball: Interception möglich, Fänger sonst frei",()=>{d.playBall=true;go()}],["Mann sichern: sicherer Tackle nach dem Fang",()=>{d.secure=true;go()}]]);return true}
function countDefense(text){
 const s=G.dstat;s.plays++;s.yards+=G.gain||0;
 if(/sackt/.test(text))s.sacks++;
 if(/Interception|Fumble/.test(text))s.turnovers++;
 if(/TOUCHDOWN/.test(text))s.td++}
function startDefense(){G.dstat={plays:0,yards:0,sacks:0,turnovers:0,td:0};G.dsel={front:"43",cover:"c3",pressure:"none"};G.dbluff=null;setupDefense()}
