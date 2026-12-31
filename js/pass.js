// PASS: der Wurf. Weite, Druck, nötiger Wurf, Ballqualität, Deflection, Abwurf und die Entscheidung des Computer-QB.
const cover=r=>{const d=nearest(r,team(1).filter(free));return d?dist(r,d):99};
// Wurfweite in Yards, Höchstweite des QB und ob r überhaupt erreichbar ist
const wurfweite=r=>dist(G.pl[0],r)*2.5;
const hoechstweite=()=>B.pass.hoechstBasis+extern(G.pl[0].a.arm)*B.pass.hoechstJeArm;
const erreichbar=r=>wurfweite(r)<=hoechstweite();
// wer nach vorn in den Wurf steigen kann, gibt dem Ball mehr Zip; nicht, wenn schon einer direkt an ihm dran ist
const mitZip=()=>{const qb=G.pl[0];return!!qb.stepUp&&qb.tiefe-qb.y>=B.stepUp.zipAb&&druckAuf().druck<2};
// weit aus der Pocket geworfen kostet; wer gute Fußarbeit hat, steht trotzdem sauber
const imLauf=()=>dist(G.pl[0],G.qbStart)>3.5&&G.pl[0].a.fus<B.fuss.wurfImLauf;
// Abzug auf einen Wurf zu r aus der Bewegung; wer gerade erst abgedriftet ist, verliert höchstens 1
const querWurf=r=>{const qb=G.pl[0];return!!qb.roll&&(r.x-qb.x)*qb.roll.seite<-B.lauf.quer};
function laufAbzug(r){
 const qb=G.pl[0],Q=B.lauf,s=skillStufe(qb,"onrun");
 if(!qb.roll)return imLauf()&&!s?1:0;
 return Math.max(0,Q.abzug-s-(qb.a.fus>=B.fuss.wurfImLauf?1:0))+(querWurf(r)?Math.max(0,Q.querAbzug-Math.max(0,s-1)):0)}
// Rausrollen: der QB verlässt die Pocket nach links (-1) oder rechts (1) und wird unterwegs neu gefragt
function rollAus(seite){
 const qb=G.pl[0],Q=B.lauf;
 qb.roll={x:clamp(qb.x+seite*Q.weit,1-G.off,20-G.off),y:G.los+Q.tiefe,seite,ab:G.t};qb.stepUp=null;G.hurried=false;
 say(`${qb.name} rollt nach ${seite<0?"links":"rechts"} raus.`);go()}
// weg vom nächsten freien Rusher, bei Gleichstand zur breiteren Seite
const rollSeite=()=>{const qb=G.pl[0],r=nearest(qb,team(1).filter(d=>d.rush&&!d.down));return r&&Math.abs(r.x-qb.x)>.3?(r.x<qb.x?1:-1):qb.x+G.off<10.5?1:-1};
// Quick Release: kürzer ausholen, Druck verzieht den Ball weniger, und der QB merkt ihn früher
const quick=()=>skillStufe(G.pl[0],"quick");
// Druck auf den QB: freie Verteidiger in seiner Nähe und Rusher, die ihm die Tasche eindrücken
function druckAuf(){
 const qb=G.pl[0],frei=team(1).filter(d=>free(d)&&dist(d,qb)<3),eng=team(1).filter(d=>d.rush&&d.eng&&dist(d,qb)<2);
 return{druck:frei.some(d=>dist(d,qb)<1.5)?2:frei.length?1:0,pocket:eng.length?1:0,leute:[...frei,...eng]}}
// nötiger Wurf für einen Pass auf r: Weite (ein stärkerer Arm macht die Stufen länger), Deckung, Druck und die Genauigkeit für diese Weite
function need(r){
 const qb=G.pl[0],c=cover(r),P=B.pass,{druck,pocket}=druckAuf();
 const d=nearest(r,team(1).filter(free)),duel=c<3&&d?Math.round((d.a.cov-r.a.rte)/3):0;
 const yards=wurfweite(r),weite=Math.round(Math.max(0,yards-P.frei)/(P.stufe+(qb.a.arm-B.skala.mitteIntern)*P.stufeJeArm))+(yards<P.kurzBis?0:yards<P.mittelBis?P.mittelPlus:P.tiefPlus);
 const genau=yards<P.kurzBis?qb.a.acc:yards<P.mittelBis?qb.a.acm:qb.a.acd;
 const deckung=c<1.4?2:c<3?1:0,lockdown=d&&d.man==r&&c<3?skillStufe(d,"lockdown"):0;
 return clamp(P.grundwurf+weite+deckung+lockdown+duel+druck+pocket+laufAbzug(r)-Math.round((r.a.cat-P.fangenNeutral)/2)-Math.round((genau-P.fangenNeutral)/2),P.min,P.max)}
function askPass(why){
 const list=team(0).filter(p=>p.route&&!p.chip&&!p.down&&erreichbar(p)).map(p=>({p,k:need(p)})).sort((a,b)=>a.k-b.k);
 offCtl().pass(list,why)}
const throwAway=()=>(inc(G.pl[0],"Passversuche"),finish(`${G.pl[0].name} wirft den Ball weg.`,G.n));
// Wie der Ball kommt: W10 + Genauigkeit für diese Weite, weniger für weite Würfe, Druck und Werfen im Laufen
function ballQualitaet(p){
 const qb=G.pl[0],F=B.ballart,P=B.pass,yards=wurfweite(p),i=yards<P.kurzBis?0:yards<P.mittelBis?1:2,{druck,pocket}=druckAuf();
 const w=d10()+[qb.a.acc,qb.a.acm,qb.a.acd][i]-F.weite[i]-Math.max(0,druck+pocket-(quick()?1:0))-laufAbzug(p);
 return w<=F.schlechtBis?"schlecht":w<=F.ungenauBis?(rnd()<.5?"hoch":"niedrig"):null}
// Eine enge Spirale: öfter mit Skill, nie bei einem schlechten Wurf
const spirale=q=>q!="schlecht"&&rnd()<B.ballart.spirale[skillStufe(G.pl[0],"spiral")];
// Ein Rusher in der Wurfbahn bekommt die Hände an den Ball, auch wenn er geblockt wird
function deflection(p,spiral){
 const qb=G.pl[0],F=B.fangen,lx=p.x-qb.x,ly=p.y-qb.y,l=Math.hypot(lx,ly)||1;
 return team(1).find(d=>{
  if(!d.rush||d.down)return false;
  const vor=((d.x-qb.x)*lx+(d.y-qb.y)*ly)/l,seit=Math.abs((d.x-qb.x)*ly-(d.y-qb.y)*lx)/l;
  if(vor<.3||vor>F.deflWeit||seit>F.deflBreit)return false;
  return rnd()<clamp(F.deflBasis+(d.a.spr-6)*F.deflJeSprung+(d.groesse-192)*F.deflJeCm+aktionsBonus(d,"deflect")*F.deflJeStufe,0,F.deflMax)*(spiral?.5:1)})}
// Meist fällt der Ball zu Boden, selten fängt ihn ein anderer Verteidiger in der Nähe
function abgefaelscht(d,p){
 const F=B.fangen,m=nearest(d,team(1).filter(o=>o!=d&&free(o)));G.thrower=null;fx(d,"deflect");inc(d,"Abgewehrt");
 if(m&&dist(m,d)<F.abprallWeit&&rnd()<F.deflInt&&d10()+m.a.cat>=B.ball.fangInt)return interception(m,`${d.label} fälscht ab, ${m.label} fängt den Ball!`);
 const text=`${d.label} fälscht den Pass an der Line ab.`;
 nachHinten(p,G.pl[0].y)?rueckpassFrei(p,text):finish(text,G.n)}
// erst ausholen (Wurftempo), dann fliegt der Ball (Wurfgeschwindigkeit)
const ausholen=()=>Math.max(1,Math.round((11-G.pl[0].a.rel)*.8)-(quick()?B.wirkung.quick.ticks:0));
function throwTo(p,k){G.wind={p,k,left:ausholen()};say(`${G.pl[0].name} holt aus: ${p.label}, braucht ${k}+.`);go()}
function launch(){
 const{p,k}=G.wind,qb=G.pl[0];G.wind=null;fx(qb,"throw");
 if(G.playdef.screen&&p.pos=="RB")for(const d of team(1))if(d.rush)d.stun=14;
 G.thrower=qb;inc(qb,"Passversuche");inc(p,"Ziele");
 const q=ballQualitaet(p),spiral=spirale(q),d=deflection(p,spiral);if(d){abgefaelscht(d,p);return true}
 G.air={p,k,q,spiral,x:qb.x,y:qb.y,to:p,age:0,left:Math.max(2,Math.ceil(dist(qb,p)/(.6+qb.a.arm*.11)*(spiral?B.ballart.spiralTempo:1)/(mitZip()?B.stepUp.zip:1))),zip:mitZip()};G.askBall=true}
// ---------- Computer-QB ----------
function cpuPass(list,last,pressed){
 const Q=B.cpuQb,T=Q.tiefSpiel,tiefSpiel=G.playdef.cat=="Tiefer Pass",weit=p=>(G.los-p.y)*2.5;
 const value=({p,k})=>(nachHinten(p,G.pl[0].y)?Q.rueckScheu:1)*(weit(p)<15||tiefSpiel?1:Q.tiefMut)*((11-k)/10)**Q.vorsicht*(Q.sockel+Math.min(tiefSpiel?T.deckel:12,Math.max(0,G.los-p.y)));
 // Geduld: früh im Spielzug und ohne Druck nimmt er nur, was deutlich leichter ist
 const grenze=pressed?Q.druck:last?Math.max(Q.zuletzt,Q.wurf):Q.wurf-Q.abschlag;
 // bei tiefen Spielzügen lässt er den tiefen Routen erst Zeit und übersieht so lange die kurzen
 const hofft=tiefSpiel&&!pressed&&!last&&G.t<G.playdef.first+T.warte;
 const gut=o=>tiefSpiel&&weit(o.p)>=T.ab&&o.k<=T.wurf||!hofft&&o.k<=grenze;
 // erst die machbaren Würfe aussuchen, davon den wertvollsten
 const best=list.filter(gut).sort((a,b)=>value(b)-value(a))[0];
 if(best)return throwTo(best.p,best.k);
 if(last&&d10()<=G.pl[0].a.pas)return throwAway();
 // unter Druck ohne gutes Ziel rollt ein wacher QB mit On the Run aus der Pocket
 if(pressed&&!G.pl[0].roll&&!G.playdef.screen&&skillStufe(G.pl[0],"onrun")&&d10()+Q.rollen<=G.pl[0].a.pas)return rollAus(rollSeite());
 if(!list.length||pressed&&rnd()<.4){G.carrier=G.pl[0];G.run=true;G.caught=G.t-12;say("Der QB läuft!")}
 return go()}
