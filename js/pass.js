// PASS: der Wurf. Weite, Druck, nötiger Wurf, Ballqualität, Deflection, Abwurf und die Entscheidung des Computer-QB.
const cover=r=>{const d=nearest(r,team(1).filter(free));return d?dist(r,d):99};
// Wurfweite in Yards, Höchstweite des QB und ob r überhaupt erreichbar ist
const wurfweite=r=>dist(G.pl[0],r)*2.5;
const hoechstweite=()=>B.pass.hoechstBasis+extern(G.pl[0].a.arm)*B.pass.hoechstJeArm;
const erreichbar=r=>wurfweite(r)<=hoechstweite();
// Druck auf den QB: freie Verteidiger in seiner Nähe und Rusher, die ihm die Tasche eindrücken
function druckAuf(){
 const qb=G.pl[0],frei=team(1).filter(d=>free(d)&&dist(d,qb)<3),eng=team(1).filter(d=>d.rush&&d.eng&&dist(d,qb)<B.pass.pocketAb);
 return{druck:frei.some(d=>dist(d,qb)<1.5)?2:frei.length?1:0,pocket:eng.length?1:0,leute:[...frei,...eng]}}
// Läuft r tief und der Verteidiger kommt nicht mehr vor ihn, ist auch enge Deckung keine: 1 = gleichauf, 2 = vorbei
function ueberlaufen(r,d){
 if(!d?.gedreht||!(r.ry<-.5)||(r.v||0)<r.sp*.5)return 0;
 const vor=r.y-d.y,K=B.deckgang;return vor<K.vorbei?2:vor<K.gleichauf?1:0}
// nötiger Wurf für einen Pass auf r: Weite (ein stärkerer Arm macht die Stufen länger), Deckung, Druck und die Genauigkeit für diese Weite
function need(r){
 const qb=G.pl[0],c=cover(r),P=B.pass,{druck,pocket}=druckAuf();
 const d=nearest(r,team(1).filter(free)),duel=c<3&&d?Math.round((d.a.cov-r.a.rte)/3):0;
 const yards=wurfweite(r),weite=Math.round(Math.max(0,yards-P.frei)/(P.stufe+(qb.a.arm-B.skala.mitteIntern)*P.stufeJeArm))+(yards<P.kurzBis?0:yards<P.mittelBis?P.mittelPlus:P.tiefPlus);
 const genau=yards<P.kurzBis?qb.a.acc:yards<P.mittelBis?qb.a.acm:qb.a.acd;
 const deckung=Math.max(0,(c<1.4?2:c<3?1:0)-(c<3?ueberlaufen(r,d):0)),lockdown=d&&d.man==r&&c<3?skillStufe(d,"lockdown"):0;
 // Zone Blitz: er rechnet mit Manndeckung und freien Räumen. Wer das nicht durchschaut (W10 gegen Pass Awareness), trifft es schwerer
 const zb=G.spec?.pressure=="zblitz"&&c<B.deckung.fensterBis;if(zb)qb.liest??=d10()+B.deckung.liestAb<=qb.a.pas;
 const ueberrascht=zb&&!qb.liest?B.deckung.ueberrascht:0;
 return clamp(P.grundwurf+weite+deckung+ueberrascht+lockdown+duel+druck+pocket+laufAbzug(r)+blickAbzug(r)-Math.round((r.a.cat-P.fangenNeutral)/2)-Math.round((genau-P.fangenNeutral)/2),P.min,P.max)}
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
 if(G.playdef.screen&&p==G.screenMann)for(const d of team(1))if(d.rush)d.stun=14;
 G.thrower=qb;inc(qb,"Passversuche");inc(p,"Ziele");
 const q=ballQualitaet(p),spiral=spirale(q),d=deflection(p,spiral);if(d){abgefaelscht(d,p);return true}
 G.air={p,k,q,spiral,x:qb.x,y:qb.y,to:p,age:0,left:Math.max(2,Math.ceil(dist(qb,p)/(.6+qb.a.arm*.11)*(spiral?B.ballart.spiralTempo:1)/(mitZip()?B.stepUp.zip:1))),zip:mitZip()};G.askBall=true}
// ---------- Computer-QB ----------
function cpuPass(list,last,pressed){
 const Q=B.cpuQb,T=Q.tiefSpiel,tiefSpiel=G.playdef.cat=="Tiefer Pass",weit=p=>(G.los-p.y)*2.5;
 const value=({p,k})=>(nachHinten(p,G.pl[0].y)?Q.rueckScheu:1)*(weit(p)<15||tiefSpiel?1:Q.tiefMut)*((11-k)/10)**Q.vorsicht*(Q.sockel+Math.min(tiefSpiel?T.deckel:12,Math.max(0,G.los-p.y)));
 // Geduld: früh im Spielzug und ohne Druck nimmt er nur, was deutlich leichter ist
 // gegen mehr als vier Rusher weiß er: der Ball muss schnell weg
 // Das sieht nicht jeder: je Spielzug einmal W10 gegen Pass Awareness
 const blitz=team(1).filter(d=>d.rush).length>4,qb=G.pl[0];if(blitz)qb.heiss??=d10()+Q.heissAb<=qb.a.pas;
 const heiss=blitz&&qb.heiss?Q.heiss:0;
 const grenze=pressed?Q.druck+heiss:last?Math.max(Q.zuletzt,Q.wurf):Q.wurf-Q.abschlag+heiss;
 // bei tiefen Spielzügen lässt er den tiefen Routen erst Zeit und übersieht so lange die kurzen
 const hofft=tiefSpiel&&!pressed&&!last&&G.t<G.playdef.first+T.warte;
 // gegen den Blitz wagt er unter Druck auch den schweren tiefen Ball: hinten fehlt Hilfe
 const gut=o=>tiefSpiel&&weit(o.p)>=T.ab&&o.k<=T.wurf||!hofft&&o.k<=grenze||pressed&&blitz&&weit(o.p)>=T.ab&&o.k<=Q.druck+Q.wagnis;
 // erst die machbaren Würfe aussuchen, davon den wertvollsten
 const best=list.filter(gut).sort((a,b)=>value(b)-value(a))[0];
 if(best)return throwTo(best.p,best.k);
 if(last&&d10()<=G.pl[0].a.pas)return throwAway();
 // unter Druck ohne gutes Ziel rollt ein wacher QB mit On the Run aus der Pocket
 if(pressed&&!G.pl[0].roll&&!G.playdef.screen&&skillStufe(G.pl[0],"onrun")&&d10()+Q.rollen<=G.pl[0].a.pas)return rollAus(rollSeite());
 const flink=beweglich(G.pl[0]),los=!pressed&&flink>0&&!G.playdef.screen&&gasse().platz>=Q.laufPlatz&&rnd()<flink*Q.laufLust;
 // in den Blitz hinein läuft er nur, wenn wirklich eine Lücke da ist
 const raus=pressed&&rnd()<.4+Math.max(0,flink)*Q.laufDruck&&(!blitz||gasse().platz>=Q.laufPlatz);
 if(!list.length||los||raus)qbLaeuft();
 return go()}
// wie viel beweglicher als der Durchschnitt der QB ist (0 = Durchschnitt)
const beweglich=qb=>(qb.a.spd+qb.a.agi)/2-B.skala.mitteIntern;
