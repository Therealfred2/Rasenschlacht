// DEFENSE-TESTMODUS: Defense-Playbook, deine Entscheidungen und die Computer-Offense.
const defMode=()=>G.mode=="def";
// base = Grundaufgaben (assignDefense), form = Index in FORM[1]
const DPLAYS=[
 {id:"runfit",name:"Run Fit 4-3",cat:"Gegen den Lauf",base:"c3",form:1,tip:"Linebacker und Strong Safety in der Box, schnell am Ball. WILL und Safety decken bei Bedarf die Flats. Anfällig für Play Action."},
 {id:"goal",name:"Goal Line",cat:"Gegen den Lauf",base:"man",form:0,tip:"Fünf Linemen, alle vorn. Für das letzte Yard."},
 {id:"d2",name:"Cover 2",cat:"Zone",base:"c2",form:1,tip:"Zwei tiefe Safeties, Flats besetzt."},
 {id:"d3",name:"Cover 3",cat:"Zone",base:"c3",form:1,tip:"Drei tiefe Zonen, solide gegen den Lauf."},
 {id:"d4",name:"Cover 4",cat:"Zone",base:"c4",form:3,tip:"Vier tiefe Zonen gegen lange Pässe."},
 {id:"prevent",name:"Prevent",cat:"Zone",base:"c4",form:5,tip:"Sieben Backs. Nichts Tiefes, kurz viel Platz."},
 {id:"c1",name:"Cover 1",cat:"Mann",base:"man",form:1,tip:"Manndeckung mit freiem Safety."},
 {id:"mnick",name:"Man Nickel",cat:"Mann",base:"man",form:3,tip:"Manndeckung mit fünftem Back gegen viele Receiver."},
 {id:"c2man",name:"2 Man Under",cat:"Mann",base:"man",form:3,halves:true,tip:"Zwei tiefe Safeties, darunter eng am Mann. Schwach gegen Läufe und den QB."},
 {id:"lbb",name:"LB Blitz",cat:"Druck",base:"blitz",form:1,tip:"Zwei Linebacker stürmen, der Rest spielt Mann."},
 {id:"zblitz",name:"Zone Blitz",cat:"Druck",base:"c3",form:1,zone:true,tip:"Zwei Linebacker stürmen, ein Defensive End fällt in die Zone."},
 {id:"c0",name:"Cover 0",cat:"Druck",base:"man",form:3,allOut:true,tip:"Alle Freien stürmen, kein tiefer Schutz."},
 {id:"spy",name:"QB Spy",cat:"Spezial",base:"man",form:1,spy:true,tip:"Ein Linebacker beschattet den QB."}];
const dplay=()=>DPLAYS.find(p=>p.id==G.dpid);

// ---------- Aufstellung ----------
function assignCard(card){
 const los=losY(),lbs=()=>team(1).filter(d=>d.pos=="LB");
 const rush=d=>{d.rush=true;d.man=d.zone=null;d.deep=d.corner=false;d.x=setX(d.x);d.y=setY(los-1)};
 assignDefense(card.base);
 if(card.halves){ // erst zwei Safeties nach hinten, dann die Manndeckung neu verteilen
  const deep=team(1).filter(d=>d.pos=="DB").sort((a,b)=>(b.tag!="CB")-(a.tag!="CB")).slice(0,2).sort((a,b)=>a.x-b.x);
  const others=G.pl.filter(p=>!deep.includes(p)),all=G.pl;G.pl=others;assignDefense("man");G.pl=all;
  deep.forEach((d,i)=>{d.man=null;d.rush=false;d.deep=true;d.zone={x:i?15.5:5.5,y:setY(los-11)};d.x=d.zone.x;d.y=setY(los-8)})}
 if(card.zone){
  for(const d of lbs().slice(0,2))rush(d);
  const end=team(1).filter(d=>d.pos=="DL").sort((a,b)=>a.x-b.x)[0];
  end.rush=false;end.zone={x:5,y:setY(los-3)}}
 if(card.allOut){const free=team(1).filter(d=>!d.man&&!d.rush);for(const d of free)rush(d)}
 if(card.spy){const d=lbs().find(d=>d.tag=="MIKE")||lbs()[0];if(d){d.spy=true;d.man=d.zone=null;d.x=10.5;d.y=setY(los-3.5)}}
 if(card.id=="runfit"){
  // Front Seven eng zusammen; WILL und Strong Safety gehen nur in die Flat, wenn dort jemand auftaucht
  const home=(d,x)=>{d.x=x;d.y=setY(los-3);d.zone={x,y:d.y};d.man=null;d.deep=d.corner=false;d.aggressive=true};
  lbs().sort((a,b)=>a.x-b.x).forEach((d,i)=>{home(d,7.5+i*3);if(d.tag=="WILL")d.flat=3});
  const ss=team(1).find(d=>d.tag=="SS");if(ss){home(ss,14.8);ss.y=ss.zone.y=setY(los-2.3);ss.flat=18}
  // die Corner stehen vor ihren Receivern, damit außen nicht zwei Backs nebeneinander stehen
  const xs=team(0).map(o=>o.x),outside=[Math.min(...xs),Math.max(...xs)];
  for(const d of team(1))if(d.corner){const x=outside[d.x<10.5?0:1];if(Math.abs(x-10.5)>6)d.x=x}}}
// Aufgaben und Plätze für die gewählte Karte; bei einem Bluff zeigt die Defense etwas anderes
function placeDefense(){
 const card=dplay(),bluff=G.dbluff;
 G.def=card.form;G.pl=G.pl.filter(p=>p.side==0);line(1,FORM[1][card.form][1]);
 G.bluff=bluff;G.call=card.base;G.look=bluff=="show"?"blitz":bluff=="hidden"?"c2":bluff=="shell"?(card.base=="c2"?"c3":"c2"):null;
 if(G.look)assignDefense(G.look);else assignCard(card);
 edges();unstack()}
// gleiche Plätze, echte Aufgaben
function revealCard(){
 if(!G.bluff)return;
 const spots=team(1).map(d=>[d.x,d.y]);assignCard(dplay());edges();
 team(1).forEach((d,i)=>{[d.x,d.y]=spots[i]})}
function pickCard(id){G.dpid=id;const base=dplay().base;
 if(G.dbluff=="hidden"&&base!="blitz"&&!dplay().zone||G.dbluff=="show"&&base=="blitz"||G.dbluff=="shell"&&base=="blitz")G.dbluff=null;
 placeDefense();render()}
function pickBluff(b){G.dbluff=b;placeDefense();render()}

// ---------- Skizze einer Karte gegen die aktuelle Aufstellung ----------
// Gelb = Rush, Linie = Manndeckung, Fläche = Zone,
// gestrichelt = Spy oder Flat bei Bedarf
function cardPlayers(card){
 const keep=G.pl;G.pl=keep.filter(p=>p.side==0);
 line(1,FORM[1][card.form][1]);assignCard(card);edges();unstack();
 const all=G.pl;G.pl=keep;return all}
function dsketch(card){
 const all=cardPlayers(card),qb=all[0],los=losY();
 const c=el("canvas",{width:252,height:168}),g=c.getContext("2d");g.scale(2,2);
 g.fillStyle="#3f7d46";g.fillRect(0,0,126,84);g.fillStyle=COLOR.line;g.fillRect(0,62,126,1.5);
 const px=x=>x*6,py=y=>Math.max(5,62+(y-los)*4.6);
 const path=(a,b,col,dash)=>{g.strokeStyle=col;g.lineWidth=1.3;g.setLineDash(dash||[]);g.beginPath();g.moveTo(px(a.x),py(a.y));g.lineTo(px(b.x),py(b.y));g.stroke();g.setLineDash([])};
 const dot=(p,col,r)=>{g.beginPath();g.arc(px(p.x),py(p.y),r,0,7);g.fillStyle=col;g.fill()};
 const defense=all.filter(p=>p.side==1);
 for(const d of defense)if(d.zone&&Math.hypot(d.zone.x-d.x,d.zone.y-d.y)>.5){g.beginPath();g.ellipse(px(d.zone.x),py(d.zone.y),d.deep?15:11,d.deep?8:6,0,0,7);g.fillStyle=d.deep?"#62b6ff66":"#ffffff33";g.fill();path(d,d.zone,"#ffffff99")}
 for(const d of defense){
  if(d.man)path(d,d.man,"#fff");
  if(d.flat!=null)path(d,{x:d.flat,y:los-2},"#fff",[3,2]);
  if(d.spy)path(d,qb,COLOR.qb,[3,2]);
  if(d.rush){const end={x:d.x+(qb.x-d.x)*.4,y:los+1};path(d,end,COLOR.qb);dot(end,COLOR.qb,1.6)}}
 for(const p of all.filter(p=>p.side==0))dot(p,COLOR.offense,2.2);
 for(const d of defense){dot(d,COLOR.defense,3.2);g.strokeStyle="#fff";g.lineWidth=.8;g.stroke()}
 return c}

// ---------- Computer-Offense ----------
function cpuPlay(){
 const togo=yd(G.n-G.fd),r=Math.random(),any=cats=>{const l=PLAYS.filter(p=>cats.includes(p.cat));return l[Math.random()*l.length|0]};
 if(togo<=3)return any(r<.7?["Lauf"]:["Kurzer Pass"]);
 if(togo>=8)return any(r<.15?["Lauf"]:r<.4?["Kurzer Pass"]:r<.8?["Mittlerer Pass"]:["Tiefer Pass"]);
 return any(r<.45?["Lauf"]:r<.75?["Kurzer Pass"]:["Mittlerer Pass"])}
// vor dem Snap: die Offense stellt sich auf, du siehst nur das Personal
function setupDefense(){
 clearInterval(timer);G.phase="pre";G.set=true;G.read=null;G.pl=[];
 const pl=cpuPlay();G.pid=pl.id;G.play=pl.type;G.routes={...pl.routes};
 if(pl.gaps)G.dirs[pl.id]=Math.random()*pl.gaps.length|0;
 line(0,FORM[0][pl.form][1]);G.ball=G.pl[0];placeDefense();
 say(`Gegner: ${FORM[0][pl.form][0]}. Wähle deine Defense und starte mit „Snap!“.`);render()}
// Gegen einen vermeintlichen Blitz wechselt der QB manchmal auf einen schnellen Pass
function cpuAudible(){
 if((G.look||G.call)!="blitz"&&!dplay().allOut||Math.random()>.5)return;
 const form=playById(G.pid).form,quick=PLAYS.find(p=>p.form==form&&p.cat=="Kurzer Pass");
 if(quick){G.pid=quick.id;G.play=quick.type;G.routes={...quick.routes}}}
function cpuPass(list,last,pressed){
 const value=({p,k})=>(11-k)*(4+Math.min(14,Math.max(0,G.los-p.y)+4));
 const best=[...list].sort((a,b)=>value(b)-value(a))[0];
 if(best&&(best.k<=(pressed?6:5)||last&&best.k<=7))return throwTo(best.p,best.k);
 if(last&&Math.random()<.6)return finish(`${G.pl[0].name} wirft den Ball weg.`,G.n);
 if(!best||pressed&&Math.random()<.4){G.carrier=G.pl[0];G.run=true;G.caught=G.t-12;say("Der QB läuft!")}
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
function askTackle(d,c){
 const move=c.a.agi>=c.a.str?"juke":"truck";
 ask(`#${d.nr} ${d.name} stellt ${c.label}!`,[["Sicher umklammern",()=>{if(!tackle(d,c,move,"wrap"))go()}],["Hart treffen: Fumble möglich, leichter zu verfehlen",()=>{if(!tackle(d,c,move,"hit"))go()}]])}
function countDefense(text){
 const s=G.dstat;s.plays++;s.yards+=G.gain||0;
 if(/sackt/.test(text))s.sacks++;
 if(/Interception|Fumble/.test(text))s.turnovers++;
 if(/TOUCHDOWN/.test(text))s.td++}
function setMode(mode){
 clearInterval(timer);newGame();G.mode=mode;
 if(mode=="def"){G.dstat={plays:0,yards:0,sacks:0,turnovers:0,td:0};G.dpid="d3";G.dbluff=null;setupDefense()}else render()}
