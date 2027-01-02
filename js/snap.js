// SNAP: was beim Snap festgelegt wird, und die Übergaben an den Läufer.

// ---------- Snap ----------
function snap(){
 G.sel=G.hover=null;
 dropDisguise();offCtl().beforeSnap();
 const los=losY();
 Object.assign(G,{phase:"live",los});
 const qb=G.pl[0];G.ball=qb;G.qbStart={x:qb.x,y:qb.y};
 const pl=playById(G.pid);G.playdef=pl;G.schwer=receiver(pl.form)<=1;G.n0=G.n;G.runner=back();
 const ziel=pl.bubble||pl.screen;G.screenMann=typeof ziel=="string"?G.pl.find(p=>!p.side&&p.id==ziel):ziel?G.runner:null;
 G.gap=pl.gaps?fit(pl.gaps[dirOf(pl)][1]):null;G.pass=pl.type=="pass"||!!pl.draw; // der Draw sieht erst wie ein Pass aus
 if(pl.reverse)startReverse(los);
 startOffense(pl,los);
 leseReihenfolge(pl);
 if(pl.option)startOption(los);
 // Play Action: wer auf den Fake hereinfällt, läuft erst nach vorn
 for(const d of team(1))d.bite=pl.fake&&!d.rush&&(d.pos=="LB"||d.aggressive)&&d10()+(G.runs>=2?B.playAction.bonusNachLaeufen:0)>((d.a.pas+d.a.dis)/2)?B.playAction.tickBiss:0;
 const cover=team(1).filter(p=>p.man);
 for(const d of team(1)){d.since=0;d.boost=0;d.turned=false;d.beat=null;d.vorbei=false;d.irrt=null;d.gedreht=false;d.dreht=0;d.gang=null;d.move=d.rush?pickMove(d):null}
 // Zuteilung der O-Line: beim Pass und beim Lauf übernehmen die Tackles die äußersten Rusher
 if(pl.type=="toss")tossBlockers(los);
 assignProtection();
 for(const o of team(0))o.keep=!G.pass&&o.pos=="OL"?o.target:null;
 for(const o of team(0))o.confused=!G.pass&&d10()>o.a.run+2;
 const missed=centerReadsBlitz();
 const notes=pressCoverage(cover);
 coachZug++;say(missed?`${missed.label} übersieht den Blitz!`:notes[0]||"Snap!");badSnap();render();go()}
// Pulls und Routen
function startOffense(pl,los){
 const pull=pl.gaps?pulls(pl,G.gap):{};
 for(const p of team(0)){
  p.wp=null;p.route=null;p.chip=false;p.stepUp=null;p.roll=null;p.sieht=0;p.pull=pull[p.id]??pull[p.pos];
  if(p.pull!=null)p.pull={x:p.pull,y:los+(p.pos=="OL"?.8:-.5)};
  if(G.pass&&!["QB","OL"].includes(p.pos)){
   const r=G.routes[p.id]||"Block";
   if(r=="Chip"){p.route=r;p.chip=true}
   else if(ROUTES[r]){const d=aussenVon(p.x);p.route=r;p.wp=ROUTES[r](d).map(([a,b])=>({x:setX(p.x+a),y:setY(p.y+b)}))}}}}
// jeder Lineman bekommt einen Rusher, die Tackles die äußersten. Kommen mehr Rusher, als die Line blocken kann,
// wird von innen nach außen geblockt: frei bleibt, wer am weitesten vom Laufweg (beim Pass vom QB) weg ist
function assignProtection(){
 const rush=team(1).filter(d=>d.rush&&!ungeblockt(d)).sort((a,b)=>a.x-b.x),ol=team(0).filter(o=>o.pos=="OL"&&!(G.play=="toss"&&o.pull)).sort((a,b)=>a.x-b.x),left=[...rush];
 for(const o of team(0))o.target=null;
 if(rush.length>ol.length&&B.blockZuteilung[G.pass?"pass":"lauf"]){
  const mitte=G.pass?G.pl[0].x:G.gap??G.runner.x;
  while(left.length>ol.length)left.splice(left.indexOf([...left].sort((a,b)=>Math.abs(b.x-mitte)-Math.abs(a.x-mitte))[0]),1);
  ol.forEach((o,i)=>o.target=left[i]);return}
 for(const o of[ol[0],ol[ol.length-1],...ol.slice(1,-1)]){
  const t=o==ol[0]?left[0]:o==ol[ol.length-1]?left[left.length-1]:nearest(o,left);
  if(t){o.target=t;left.splice(left.indexOf(t),1)}}}
// gibt den Center zurück, wenn er blitzende Linebacker übersieht
function centerReadsBlitz(){
 const center=team(0).find(o=>o.id=="OL3"),late=team(1).filter(d=>d.rush&&d.pos=="LB"&&!d.vorn);
 const missed=G.pass&&late.length&&d10()>center.a.pas-2-(G.bluff=="hidden"?B.bluff.centerMalus:0);
 for(const d of team(1))d.hidden=0;
 if(missed)for(const d of late)d.hidden=10;
 return missed?center:null}
function tossBlockers(los){
 const x=G.gap,side=x<10.5?-1:1,line=team(0).filter(o=>o.pos=="OL").sort((a,b)=>(b.x-a.x)*side);
 const wer=B.toss.pull;if(wer!=null)line[wer].pull={x,y:los-.5}}
// DB direkt vor dem Receiver
function pressCoverage(cover){
 const notes=[],P=B.press;
 for(const d of cover)if(d.man&&dist(d,d.man)<P.reichweite){
  const a=d10()+d.a.cov,b=d10()+d.man.a.agi;
  if(a>b+P.vorsprung){d.man.stun=P.dauer;notes.push(`${d.man.label} wird an der Line aufgehalten.`)}
  else if(b>a+P.vorsprung){d.stun=P.dauer;notes.push(`${d.man.label} ist an der Line frei durch.`)}}
 return notes}
// ---------- Übergaben ----------
// Übergabe an den Läufer; true, wenn der Spielzug dabei endet
function handOff(){
 const T=B.toss;
 if(G.carrier||G.option||G.t!=(G.playdef.draw?B.draw.tick:G.play=="toss"?T.tickToss:T.tickHandoff))return false;
 const r=G.runner,qb=G.pl[0];
 if(G.play=="toss"&&d10()+((qb.a.kon+r.a.kon)/2)<=T.fumbleBis){fumble(r,"Der Toss wackelt!");return true}
 if(G.playdef.draw){
  // Linebacker und Backs waren in der Passdeckung, ungeduldige Rusher sind schon vorbei
  G.pass=false;G.caught=G.t-B.draw.lese;
  for(const d of team(1))if(d.rush&&!d.eng&&d10()+d.a.run<B.draw.erkennen)d.stun=Math.max(d.stun,B.draw.stun);
  say("Draw!")}
 if(G.play=="toss")for(const d of team(1))if(d.pos=="DL"&&!d.edge&&d10()+d.a.run<T.merken)d.stun=Math.max(d.stun,T.stun);
 G.carrier=G.ball=r;G.run=true;return defCtl().handOff()}
// Reverse: zuerst geht alles zur falschen Seite; der Receiver von der Zielseite gegenüber holt den Ball ab
function startReverse(los){
 const seite=G.gap<10.5?1:-1; // von hier kommt der Receiver
 G.reverser=team(0).filter(p=>p.pos=="WR"&&(p.x-10.5)*seite>0).sort((a,b)=>Math.abs(a.x-10.5)-Math.abs(b.x-10.5))[0]||null;
 if(!G.reverser)return;
 G.zielGap=G.gap;G.gap=fit(10.5+seite*6);G.treff={x:fit(10.5+seite*B.reverse.treffX),y:los+B.reverse.treffY}}
// die Übergabe an den Receiver; true, wenn der Spielzug dabei endet
function reverseHandOff(){
 const T=B.reverse,rb=G.runner,wr=G.reverser;
 if(G.carrier!=rb||G.t<T.fruehestens)return false;
 if(dist(rb,wr)>T.reichweite){if(G.t>=T.abbruch)G.reverser=null;return false} // der Receiver kommt nicht an: der RB läuft selbst
 G.reverser=null;
 if(d10()+((rb.a.kon+wr.a.kon)/2)<=T.fumbleBis){fumble(rb,"Die Übergabe beim Reverse misslingt!");return true}
 G.carrier=G.ball=wr;G.gap=G.zielGap;wr.wp=null;wr.antritt=T.antritt; // er ist schon in vollem Lauf
 // wer wenig Disziplin und Run Awareness hat, ist schon unterwegs in die falsche Richtung
 for(const d of team(1))if(d10()+((d.a.dis+d.a.run)/2)<T.taeuschung){if(!d.eng)d.stun=Math.max(d.stun,T.stun);else d.cool=Math.max(d.cool,G.t+T.imBlock),d.stun=Math.max(d.stun,T.imBlock)}
 // die äußeren Linemen auf der neuen Seite ziehen mit nach außen
 const s=G.gap<10.5?-1:1,linie=team(0).filter(o=>o.pos=="OL"&&!o.eng).sort((a,b)=>(b.x-a.x)*s);
 for(const o of linie.slice(0,B.reverse.blocker))o.pull={x:G.gap-s,y:G.los};
 say("Reverse!");return false}
