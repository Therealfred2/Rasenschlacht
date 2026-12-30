// PASS: Wurfweite, nötiger Wurf, Ausholen, Flug und Ankunft, dazu die Entscheidung des Computer-QB.
const cover=r=>{const d=nearest(r,team(1).filter(free));return d?dist(r,d):99};
// Wurfweite in Yards, Höchstweite des QB und ob r überhaupt erreichbar ist
const wurfweite=r=>dist(G.pl[0],r)*2.5;
const hoechstweite=()=>B.pass.hoechstBasis+extern(G.pl[0].a.arm)*B.pass.hoechstJeArm;
const erreichbar=r=>wurfweite(r)<=hoechstweite();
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
 const unterwegs=dist(qb,G.qbStart)>3.5?1:0;
 return clamp(P.grundwurf+weite+deckung+lockdown+duel+druck+pocket+unterwegs-Math.round((r.a.cat-P.fangenNeutral)/2)-Math.round((genau-P.fangenNeutral)/2),P.min,P.max)}
function askPass(why){
 const list=team(0).filter(p=>p.route&&!p.down&&erreichbar(p)).map(p=>({p,k:need(p)})).sort((a,b)=>a.k-b.k);
 offCtl().pass(list,why)}
const throwAway=()=>(inc(G.pl[0],"Passversuche"),finish(`${G.pl[0].name} wirft den Ball weg.`,G.n));
// erst ausholen (Wurftempo), dann fliegt der Ball (Wurfgeschwindigkeit)
function throwTo(p,k){G.wind={p,k,left:Math.max(1,Math.round((11-G.pl[0].a.rel)*.8))};say(`${G.pl[0].name} holt aus: ${p.label}, braucht ${k}+.`);go()}
function launch(){
 const{p,k}=G.wind,qb=G.pl[0];G.wind=null;fx(qb,"throw");
 if(G.playdef.screen&&p.pos=="RB")for(const d of team(1))if(d.rush)d.stun=14;
 G.thrower=qb;inc(qb,"Passversuche");inc(p,"Ziele");
 const q=ballQualitaet(p),spiral=spirale(q),d=deflection(p,spiral);if(d){abgefaelscht(d);return true}
 G.air={p,k,q,spiral,x:qb.x,y:qb.y,to:p,age:0,left:Math.max(2,Math.ceil(dist(qb,p)/(.6+qb.a.arm*.11)*(spiral?B.ballart.spiralTempo:1)))};G.askBall=true}
function arrive(){
 const{p,k,q,spiral}=G.air,P=B.pass,W=B.ball,F=B.fangen,A=B.ballart,sicher=p.sicher,x=d10()+(sicher?F.sicherBonus:0)+(A.fang[q]||0)+(spiral?A.spiralFang:0);G.air=null;
 // niedrige Bälle sind kaum abzufangen, hohe und schlechte leichter, enge Spiralen schwerer
 const tief=q=="niedrig",intLeichter=(q=="hoch"||q=="schlecht"?1:0)-(spiral?1:0);
 const d=nearest(p,team(1).filter(free)),near=d&&dist(d,p)<W.reichweite,swat=near&&d.swat,loose=near&&d.loose;
 // ohne deine Wahl geht nur ein aufmerksamer Verteidiger auf den Ball
 const playBall=near&&!swat&&!loose&&(d.playBall||!d.secure&&!defMode()&&d.a.pas>=8);
 // wem das Ziel angekreidet wird: wer am Ball ist, sonst sein Manndecker, sonst der nächste in Reichweite
 const decker=near?d:team(1).find(o=>o.man==p)||(d&&dist(d,p)<P.zustaendig?d:null);
 if(decker)inc(decker,"Targets");
 let einhand=false;
 if(x>=k&&near){
  const def=d10()+d.a.cov+(playBall?W.aufDenBall:0)+(swat?W.aufDenBall+aktionsBonus(d,"swat"):0)+(q=="schlecht"?1:0),off=d10()+((p.a.cat+p.a.kon)/2)+W.vorteilFaenger+fangDuell(p,d,q);
  if(def>off){
   const hawk=skillStufe(d,"ballhawk");
   if(playBall&&!tief&&def-off>=W.abstandInt-hawk-intLeichter&&d10()+d.a.cat>=W.fangInt-2*hawk-intLeichter)return interception(d,`${d.label} fängt den Ball ab!`);
   einhand=kannAktion(p,"onehand")&&def-off<=F.einhandKnapp&&d10()+p.a.cat+aktionsBonus(p,"onehand")>=F.einhandAb;
   if(!einhand){G.thrower=null;inc(d,"Abgewehrt");fx(d,swat?"swat":"broke");return finish(`${d.label} schlägt den Ball weg.`,G.n)}
   fx(p,"onehand")}
  if(playBall)d.stun=W.freiNachFehler}
 if(x>=k){
  if(loose){
   if(d10()+d.a.str+aktionsBonus(d,"loose")>=F.looseAb+(sicher?F.looseSicher:0)){G.thrower=null;inc(d,"Abgewehrt");fx(d,"loose");return finish(`${d.label} schlägt ${p.label} den Ball beim Fang heraus.`,G.n)}
   d.stun=W.freiNachFehler}
  return gefangen(p,decker,einhand?`${p.label} fängt mit einer Hand!`:`${p.label} fängt (${x}, nötig ${k}+).`,sicher?`${p.label} sichert den Ball (${x}, nötig ${k}+).`:tief&&`${p.label} holt den Ball knapp über dem Rasen (${x}, nötig ${k}+).`)}
 // knapp daneben: wer hechten kann, holt ihn noch, liegt dann aber
 if(k-x<=F.diveKnapp&&kannAktion(p,"diving")&&d10()+p.a.cat+aktionsBonus(p,"diving")>=F.diveAb){fx(p,"diving");return gefangen(p,decker,"",`Diving Catch von ${p.label}!`)}
 G.thrower=null;
 if(playBall&&!tief&&d10()+d.a.cat>=W.fangIntFehlwurf)return interception(d,`${d.label} fängt den Fehlwurf ab!`);
 if(near&&!tief&&dist(d,p)<P.interceptAbstand&&x-(A.fang[q]||0)<=(q=="schlecht"?2:1)&&d10()+d.a.cat>=W.abprallInt)return interception(d,"Interception!");
 // knapp verfehlt und niemand dran: oft lag der Ball schon an den Händen
 if(!near&&!sicher&&x>=k-P.dropKnapp&&d10()+p.a.cat<=P.dropBis){inc(p,"Drops");return finish(`${p.label} lässt den Ball fallen (${x}, nötig ${k}+).`,G.n)}
 finish(`Pass unvollständig (${x}, nötig ${k}+).`,G.n)}
// Der Fang zählt. liegt: Text, wenn er dabei zu Boden geht und der Spielzug hier endet
function gefangen(p,decker,text,liegt){
 inc(G.thrower,"Pässe komplett");inc(p,"Fänge");G.carrier=G.ball=p;p.fang=Math.max(0,p.y-ENDZONE);if(decker)inc(decker,"Catches allowed");G.run=true;G.caught=G.t-10;p.wp=null;
 if(!liegt){if(!p.fx||p.fx.until<=G.t)fx(p,"catch");return say(text)}
 if(p.y<ENDZONE)return touchdown();
 p.down=true;finish(liegt,p.y-ENDZONE)}
function interception(d,text){G.turnSpot=d.y-ENDZONE;G.thrower=null;inc(d,"Interceptions");coachMerke(0,true);inc(G.pl[0],"INT geworfen");fx(d,"catch");return endDrive(`Interception! ${text.replace("Interception!","")}`.trim())}

// ---------- Computer-QB ----------
function cpuPass(list,last,pressed){
 const Q=B.cpuQb,T=Q.tiefSpiel,tiefSpiel=G.playdef.cat=="Tiefer Pass",weit=p=>(G.los-p.y)*2.5;
 const value=({p,k})=>(weit(p)<15||tiefSpiel?1:Q.tiefMut)*((11-k)/10)**Q.vorsicht*(Q.sockel+Math.min(tiefSpiel?T.deckel:12,Math.max(0,G.los-p.y)));
 // Geduld: früh im Spielzug und ohne Druck nimmt er nur, was deutlich leichter ist
 const grenze=pressed?Q.druck:last?Math.max(Q.zuletzt,Q.wurf):Q.wurf-Q.abschlag;
 // bei tiefen Spielzügen lässt er den tiefen Routen erst Zeit und übersieht so lange die kurzen
 const hofft=tiefSpiel&&!pressed&&!last&&G.t<G.playdef.first+T.warte;
 const gut=o=>tiefSpiel&&weit(o.p)>=T.ab&&o.k<=T.wurf||!hofft&&o.k<=grenze;
 // erst die machbaren Würfe aussuchen, davon den wertvollsten
 const best=list.filter(gut).sort((a,b)=>value(b)-value(a))[0];
 if(best)return throwTo(best.p,best.k);
 if(last&&d10()<=G.pl[0].a.pas)return throwAway();
 if(!list.length||pressed&&rnd()<.4){G.carrier=G.pl[0];G.run=true;G.caught=G.t-12;say("Der QB läuft!")}
 return go()}
