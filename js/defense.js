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
 const front=FRONTS[sel.front];frontSetzen(front);
 imSpiegel(gespiegelt()!=!!sel.spiegel,()=>{line(1,front.list);assignDefense(spec);edges();frontRuecken(front);unstack()})}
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

// ---------- Computer-Offense ----------
function cpuPlay(){
 const trainer=trainerVon("off");if(trainer)return trainerPlay(trainer);
 const togo=yd(G.n-G.fd),r=rnd(),any=cat=>{
  // wer die Triple Option im Buch hat, baut sein Laufspiel darauf auf
  const option=cat=="Lauf"&&buchVon("off")&&PLAYS.find(p=>p.option&&cpuForm(p.form));if(option&&rnd()<B.option.cpu)return option;
  const l=PLAYS.filter(p=>p.cat==cat&&cpuForm(p.form));return l[rnd()*l.length|0]};
 if(gameMode()&&lastTwo()&&lead("a")<0)return any(CATS[r<.3?1:r<.75?2:3]); // spät zurück: werfen
 if(gameMode()&&G.quarter==4&&lead("a")>0&&r<.6)return any("Lauf"); // Führung verwalten
 if(togo<=3)return any(r<.7?"Lauf":"Kurzer Pass");
 if(togo>=8)return any(CATS[r<.15?0:r<.4?1:r<.8?2:3]);
 return any(CATS[r<.45?0:r<.75?1:2])}
// vor dem Snap: die Offense stellt sich auf, du siehst nur das Personal
function setupDefense(){
 BILD.halte();neuerSpielzug();G.off=G.nextOff;G.phase="pre";G.set=true;G.pl=[];
 if(!frontListe().includes(G.dsel.front))G.dsel.front=frontListe()[0];
 const pl=cpuPlay();G.pid=pl.id;G.play=pl.type;G.routes={...pl.routes};
 if(pl.gaps)G.dirs[pl.id]=rnd()*pl.gaps.length|0;
 G.cpuSpiegel=rnd()<B.cpuSpiegel.offense;line(0,aufstellung(pl.id));G.ball=G.pl[0];placeDefense();
 say(`Gegner: ${FORM[0][pl.form][0]}. Wähle deine Defense und starte mit „Snap!“.`);render()}
// Gegen einen vermeintlichen Blitz wechselt der QB manchmal auf einen schnellen Pass
function cpuAudible(){
 if(!blitzing(G.lookSpec)||rnd()>(trainerVon("off")?.audible??.5))return;
 const form=playById(G.pid).form,quick=PLAYS.find(p=>p.form==form&&p.cat=="Kurzer Pass");
 if(quick){G.pid=quick.id;G.play=quick.type;G.routes={...quick.routes}}}

// ---------- Deine Entscheidungen ----------
function askGap(){
 const lb=team(1).filter(d=>d.pos=="LB"&&!d.rush),d=lb.find(d=>d.tag=="MIKE")||lb[0];
 if(!d)return false;
 const attack=x=>()=>{if(x!=null){d.attack={x,y:G.los-.3};d.man=null}go()};
 ask(`Lauf! Wo greift #${d.nr} ${d.name} an?`,[["Links",attack(7.5)],["Mitte",attack(10.5)],["Rechts",attack(13.5)],["Abwarten",attack(null)]]);return true}
function countDefense(){
 const s=G.dstat,a=G.ausgang;s.plays++;s.yards+=G.gain||0;
 if(a.sack)s.sacks++;
 if(a.interception||a.fumble)s.turnovers++;
 if(a.td)s.td++}
function startDefense(){G.dstat={plays:0,yards:0,sacks:0,turnovers:0,td:0};G.dsel={front:"43",cover:"c3",pressure:"none"};G.dbluff=null;setupDefense()}
