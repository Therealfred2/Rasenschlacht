// BEWEGUNG: wohin jeder nach dem Snap läuft, und der Takt des Spielzugs.

// ---------- Spieluhr ----------
function go(){G.phase="live";BILD.starte()}
// wie go(), zeigt vorher aber die Aufstellung beim Start
function anpfiff(){G.phase="live";render();go()}
function ask(text,options){G.phase="ask";BILD.halte();say(text);G.options=options;render()}
// ---------- Laufen ----------
function moveTo(p,t,f=1){const dx=t.x-p.x,dy=t.y-p.y,l=Math.hypot(dx,dy),s=Math.min(l,p.sp*f);
 if(l>.01){p.x=runX(p.x+dx/l*s);p.y=runY(p.y+dy/l*s)}}
// ---------- Gangarten ----------
// Wer den Ball trägt oder ihm nachläuft, hat Schwung: Er muss antreten, und scharfe Richtungswechsel kosten Tempo.
// p.gang: "lauf" (wendig), "sprint" oder "route"; rx, ry: Richtung des letzten Takts (messeTempo). tempo: weiterer Faktor
function laufe(p,t,gang,tempo=1){
 const W=B.gang,dx=t.x-p.x,dy=t.y-p.y,l=Math.hypot(dx,dy);if(l<.01)return;
 // wer den Spielzug vor sich hatte, stößt sich ab und läuft los, ohne sich zu drehen
 const frontal=p.gang=="seit",alt=clamp((p.v||0)/p.sp,0,frontal?B.deckgang.abstoss:1.2),grad=!frontal&&alt>.05&&p.rx!=null?Math.acos(clamp((dx*p.rx+dy*p.ry)/l,-1,1))*180/Math.PI:0;
 // auf der Route zählt Footwork für den Cut, und gutes Route Running nimmt mehr Tempo mit hindurch
 const R=gang=="route"&&B.route,frei=R?R.wendig+p.a.fus*R.jeFus:(W.wendig+p.a.agi*W.jeAgi)*(alt>W.lauf+.02?W.sprintWendig:1);
 let rest=grad<=frei?1:Math.max(0,1-(grad-frei)/(180-frei));if(R&&rest<1)rest+=(1-rest)*clamp(R.haelt+(p.a.rte-B.skala.mitteIntern)*R.jeRte,0,.8);
 p.gang=gang;moveTo(p,t,Math.min((W[gang]??1)*tempo,rest<1&&alt>.3?alt*rest:alt*rest+(R?R.antritt:W.antritt)+p.a.spr*W.jeSpr))}
// Wohin ein Spieler schaut (Bogenmaß, 0 = nach rechts, negativ = zur gegnerischen Endzone): wer läuft, in seine Richtung, sonst zum Ball
function blick(p){
 // der QB schaut beim Pass zu seinem Read
 const z=p==G.pl[0]&&!G.carrier&&aktuellerRead();if(z)return Math.atan2(z.y-p.y,z.x-p.x);
 if(p.gang!="seit"&&p.rx!=null&&(p.v||0)>p.sp*.2)return Math.atan2(p.ry,p.rx);
 const b=G.carrier||G.ball;return b&&b!=p?Math.atan2(b.y-p.y,b.x-p.x):p.side?Math.PI/2:-Math.PI/2}
// Deckung: Blick zum QB, also nur seitwärts, rückwärts oder nach vorn. Muss er weiter oder schneller mit (voll), dreht er erst die Hüfte
// und rennt dann wie jeder andere; d.gedreht: Rücken zum QB, d.dreht: so viele Takte dauert die Drehung noch
const drehDauer=d=>{const K=B.deckgang;return clamp(Math.round(K.dauer-((d.a.agi+d.a.fus)/2-B.skala.mitteIntern)*K.jeWert),1,10)};
function decke(d,t,voll){
 const K=B.deckgang,dx=t.x-d.x,dy=t.y-d.y,l=Math.hypot(dx,dy);
 if(!d.dreht&&!!voll!=!!d.gedreht&&(voll||l<K.zurueck)){d.dreht=drehDauer(d);if(!voll)d.gedreht=false}
 if(d.dreht){d.gang="seit";if(!--d.dreht&&voll)d.gedreht=true;if(l>.05)moveTo(d,t,K.drehTempo);return}
 if(l<.05)return;
 if(d.gedreht)return laufe(d,t,"sprint");
 const c=dy/l;d.gang="seit";moveTo(d,t,K.seit+(c>0?K.vor-K.seit:K.seit-K.rueck)*c)}
// Wo der Manndecker seinen Mann vermutet: Er sieht ihn mit Verzögerung und rechnet geradeaus weiter. Auf gerader Strecke stimmt das,
// nach einem Cut liegt er ein paar Takte daneben, länger gegen gutes Route Running, kürzer mit guter Coverage
const verzug=(d,m)=>{const K=B.deckgang;return clamp(Math.round(K.verzug+(m.a.rte-d.a.cov)*K.jeDuell),1,9)};
function vermutet(d,m){
 const n=verzug(d,m),h=m.spur?.[n-1];if(!h||!m.route)return m;
 return{x:runX(h.x+h.vx*n),y:h.y+h.vy*n,ry:h.ry,v:h.v,sp:m.sp}}
// Muss er mit? Der Receiver zieht tief an ihm vorbei, oder er ist schon zu weit weg. Gute Deckung ahnt es früher
const mussMit=(d,m,polster,weit)=>{const K=B.deckgang,p=polster+(d.a.cov-B.skala.mitteIntern)*K.jeCov;
 return m.ry<-.5&&(m.v||0)>m.sp*.5&&m.y-d.y<p||dist(d,m)>weit};
// Im Verkehr läuft der Ballträger, mit Platz sprintet er
const ballGang=c=>!team(1).some(d=>free(d)&&(dist(d,c)<B.gang.platz||d.y<c.y&&c.y-d.y<B.gang.voraus&&Math.abs(d.x-c.x)<B.gang.platz))?"sprint":"lauf";
// ---------- Offense ----------
// beste Laufrichtung: nach vorn, weg von freien Verteidigern
function steer(p){
 const foes=team(1).filter(free);let best,bv=-1e9;
 // Aus suchen erst nach Raumgewinn, wenn von vorn jemand kommt und die nähere Linie erreichbar ist
 const A=B.aus,aim=clocked()?G.aim:"normal",side=p.x+G.off<10.5?-1:1,linie=side<0?p.x+G.off:21-G.off-p.x;
 const zug=aim=="aus"&&p.y<G.los-1&&linie<A.weite&&foes.some(d=>d.y<p.y&&dist(p,d)<A.bedraengt)?A.suche:0;
 for(const a of[-75,-50,-25,0,25,50,75]){
  const r=a*Math.PI/180,q={x:p.x+Math.sin(r)*2,y:p.y-Math.cos(r)*2};
  const rand=q.x<1-G.off||q.x>20-G.off;
  let v=(p.y-q.y)*1.6-(aim=="innen"?(q.x<2-G.off||q.x>19-G.off?A.innen:0):zug?0:rand?A.scheu:0)+(q.x-p.x)*side*zug;
  for(const d of foes){const k=dist(q,d),R=1.8+p.a.run*.2;if(k<R)v-=(R-k)*1.3}
  if(v>bv){bv=v;best=q}}
 return best}
function offense(p){
 const qb=G.pl[0],c=G.carrier,pd=G.playdef;
 if(G.option&&!p.eng&&optionWeg(p))return;
 if(p==c&&!(G.reverser&&p==G.runner)){const gx=G.gap,aussen=G.playdef.reverse&&gx!=null&&Math.abs(p.x-gx)>2&&p.y>G.los;
  const t=aussen?{x:gx,y:Math.max(G.los+1.5,p.y-1)}:gx!=null&&p.y>G.los-1?{x:gx,y:G.los-2}:steer(p);laufe(p,t,ballGang(p),(1+(p.antritt>0&&p.antritt--?B.wirkung.yacTempo:0))*(p.halt=="fest"?B.halten.tempo:1));
  if(clocked()&&G.aim=="innen")p.x=clamp(p.x,.8-G.off,20.2-G.off);return}
 if(p.eng)return;
 if(p.pull){p.pulled=true;moveTo(p,p.pull,p.pos=="OL"?1.8:1.2);if(dist(p,p.pull)<.5)p.pull=null;return}
 if(G.reverser&&(p==G.reverser||p==G.runner))return moveTo(p,G.treff);
 if(pd.draw&&p==G.runner&&!c)return; // wartet auf den Ball
 if(pd.fake&&p==G.runner&&G.t<10)return moveTo(p,{x:qb.x,y:G.los+1});
 if(pd.screen&&p.pos=="OL"&&G.t>8&&!G.run)return moveTo(p,{x:G.screenMann.x+(p.x-10.5)*(G.screenMann.pos=="TE"?.6:1),y:G.los-.5},1.4);
 if(pd.screen&&p.pos=="OL"&&G.run)return block(p);
 // Bubble Screen: die übrigen Receiver stellen sich vor ihre Verteidiger, geblockt wird ab dem Fang
 if(pd.bubble&&p.pos=="WR"&&p!=G.screenMann&&!G.run){const d=nearest(p,team(1).filter(d=>free(d)&&d.pos!="DL"&&!d.rush&&d.y>G.los-7&&(d.man!=p||!team(1).some(e=>e.man==G.screenMann&&free(e)&&dist(e,p)<4))));if(d&&dist(p,d)>1)moveTo(p,d,1.1);else if(d)d.stun=Math.max(d.stun,1);return}
 if(p==qb){if(G.pass&&!c&&!G.air)dropBack(p);return}
 // der Läufer greift schon vor der Übergabe die Line an
 if(!G.pass&&p==G.runner&&!c){if(G.play=="run"&&!p.pull)return moveTo(p,{x:G.gap,y:G.los+1.5});
  return moveTo(p,G.play=="toss"?{x:clamp((G.gap??10.5),fit(3),fit(18)),y:G.los+5}:{x:qb.x,y:qb.y+.3})}
 if(p.chip&&!G.run)return chip(p);
 if(p.wp){if(G.run)return block(p);return runRoute(p)}
 block(p)}
// Chip: erst den Edge Rusher auf der eigenen Seite anstoßen, dann in die Route
function chip(p){
 const C=B.chip,seite=p.x<10.5?-1:1,d=nearest(p,team(1).filter(d=>d.rush&&d.edge&&!d.down&&(d.x-10.5)*seite>0));
 if(d&&G.t<=C.bis){
  // er wartet außen neben der Pocket, bis der Rusher herankommt
  moveTo(p,dist(p,d)<C.entgegen?d:{x:clamp(G.qbStart.x+seite*C.seite,1-G.off,20-G.off),y:G.qbStart.y-C.tiefe});if(dist(p,d)>C.reichweite)return;
  if(d10()+p.a.pbk+C.bonus>d10()+d.a.prs){if(d.eng)d.boost=-C.halt;else d.stun=Math.max(d.stun,C.halt);say(`${p.label} chippt ${d.label}.`)}}
 p.chip=false;p.wp=ROUTES.Chip(seite).map(([a,b])=>({x:setX(p.x+a),y:setY(p.y+b)}))}
const DOPPEL=["Slant-and-Go","Stop-and-Go","Post-Corner"];
function runRoute(p){
 const t=p.wp[0];
 // gute Receiver suchen nach der Route freien Raum
 if(!t&&!G.air&&p.a.pas>=7){const d=nearest(p,team(1).filter(free));if(d&&dist(p,d)<2.5)moveTo(p,{x:p.x*2-d.x,y:p.y},.5)}
 if(!t)return;
 laufe(p,t,"route");
 if(dist(p,t)<.3){p.wp.shift();
  // scharfer Haken: ein weniger wendiger Manndecker verliert Zeit
  // beim zweiten Haken einer Doppelbewegung ist der Verteidiger schon auf dem Weg zum ersten, je weniger Disziplin, desto länger
  if(p.wp.length){const finte=DOPPEL.includes(p.route)?B.deckgang.finte+(B.skala.mitteIntern-(nearest(p,team(1).filter(d=>d.man==p))?.a.dis??0))*B.deckgang.jeDis:0;
   for(const d of team(1))if(d.man==p)d.stun=Math.max(d.stun,Math.round(finte))}}}
// Beim Lauf stellt sich ein Blocker zwischen seinen Gegner und den Läufer, statt dem Gegner hinterherzulaufen
function blockWinkel(p,t){
 const c=G.carrier||!G.pass&&G.runner,W=B.gang.blockWinkel;if(!c||!W||dist(p,t)<1.2)return t;
 const l=dist(c,t)||1,k=Math.min(l*.5,dist(p,t)*W);return{x:t.x+(c.x-t.x)/l*k,y:t.y+(c.y-t.y)/l*k}}
// Pass Protection: Der Lineman schaut seinen Rusher an und gleitet (Kick Slide). Nach vorn geht es schnell, seitwärts und rückwärts
// hängt das Tempo an Agility und Footwork. Ist der Rusher schon vorbei, dreht er sich um und rennt hinterher
function gleite(o,t,d,tempo){
 const qb=G.pl[0],S=B.gleiten;if(d&&dist(d,qb)<dist(o,qb)-S.vorbei){o.gang=null;return moveTo(o,t,tempo)}
 const dx=t.x-o.x,dy=t.y-o.y,l=Math.hypot(dx,dy);if(l<.01)return;
 const bx=(d?d.x:o.x)-qb.x,by=(d?d.y:o.y-1)-qb.y,b=Math.hypot(bx,by)||1,c=(dx*bx+dy*by)/(l*b),quer=S.quer+((o.a.agi+o.a.fus)/2-B.skala.mitteIntern)*S.jeWert;
 o.gang="seit";moveTo(o,t,tempo*(quer+(1-quer)*Math.max(0,c)))}
function block(p){
 const c=G.carrier,qb=G.pl[0],protect=protecting();
 // beim Lauf bleibt der Lineman an seinem Gegenspieler
 if(!G.pass&&p.keep&&free(p.keep)&&p.keep.cool<=G.t){p.target=p.keep;moveTo(p,p.keep);if(dist(p,p.keep)<1)engage(p,p.keep);return}
 let list=team(1).filter(d=>free(d)&&!ungeblockt(d)&&d.cool<=G.t&&(!protect||d.rush&&!(d.hidden>G.t)));
 if(c&&c.pos!="QB"&&!G.pass)list=list.filter(d=>d.y<c.y+1.5);
 const taken=new Set(team(0).filter(o=>o!=p&&o.target&&!o.eng).map(o=>o.target));
 const mine=protect&&p.target&&list.includes(p.target)?p.target:null;
 const t=mine||nearest(p,list.filter(d=>p.confused||!taken.has(d)))||nearest(p,list);p.target=t;
 if(!t){
  if(!protect)return moveTo(p,{x:p.x,y:p.y-1},.7);
  const h=nearest(p,team(1).filter(d=>d.rush&&d.eng));if(h&&dist(p,h)<6)moveTo(p,{x:(h.x+p.x)/2,y:Math.max(h.y,p.y)},.6);return}
 if(protect)gleite(p,{x:(t.x*2+qb.x)/3,y:Math.max(G.los+.5,(t.y*2+qb.y)/3)},t,1);else moveTo(p,blockWinkel(p,t));
 if(dist(p,t)<1)engage(p,t)}
// ---------- Defense ----------
function defense(d){
 if(d.eng||optionWartet(d))return;
 const c=G.carrier,qb=G.pl[0],R=B.reaktion;
 const react=(d.pos=="DL"?0:Math.max(0,(d.pos=="LB"?R.lb:R.db)+(7-d.a.run)*R.jeRunAwareness-(G.schwer?R.schwer:0)))*(d.aggressive?.4:1);
 if(d.attack){if(c&&dist(d,c)<3||dist(d,d.attack)<.4)d.attack=null;else return moveTo(d,d.attack,1.1)}
 if(d.spy&&!(c&&c!=qb)&&!G.air)return moveTo(d,c==qb?c:{x:qb.x,y:G.los-2.5},.95);
 if(d.bite>G.t&&!c&&!G.air)return moveTo(d,{x:d.x,y:G.los-.5});
 // Manndeckung: wer einen anderen deckt, schaut auf seinen Mann und merkt erst später, dass der Ball woanders gefangen wurde
 const abgewandt=d.man&&d.man.route&&c&&c!=qb&&c!=d.man&&G.pass&&G.t<G.caught+10+R.manRuecken;
 if(c&&!abgewandt&&(G.t>react+(G.caught||0)||d.rush||G.pass&&!(G.t<G.caught+(G.playdef.screen?28:c==qb?B.scramble.merken:G.playdef.bubble?B.screen.bubbleSpaet:0))))return pursue(d,c);
 if(d.rush){const t=G.pass&&d.move?aim(d):qb;if(G.pass)d.since++;return moveTo(d,dist(d,qb)<3?qb:t)}
 // wer dem QB den Rücken zudreht, merkt den Wurf später, außer er geht zu seinem Mann
 if(G.air&&G.air.age>(10-d.a.pas)/2+(d.gedreht&&d.man!=G.air.to?B.deckgang.blind:0))return laufe(d,G.air.to,"sprint");
 // wer einen Mann im Backfield deckt, läuft nicht durch die Line, sondern wartet davor, bis er herauskommt
 // bleibt sein Mann zum Blocken zurück, wird der Manndecker frei und sichert die Mitte gegen Slants und Crosser
 if(d.man&&G.pass&&!d.man.route&&!d.man.chip&&G.t>=R.freiNach)return decke(d,{x:10.5+(d.x-10.5)*.3,y:G.los-R.freiTiefe},false);
 if(d.man){const m=vermutet(d,d.man),K=B.deckgang;return decke(d,{x:m.x,y:Math.min(m.y-1.2,G.los-R.manWartet)},m.y<G.los+1&&mussMit(d,m,K.polster,K.weit))}
 if(d.zone)playZone(d)}
// ---------- Pursuit ----------
// Wohin will der Ballträger? Erst durch seine Lücke, danach nach vorn, je nachdem, wohin er gerade läuft
function laufRichtung(c){
 const V=B.verfolgen,gx=!G.pass&&G.gap!=null&&c.y>G.los-1?G.gap:null;let x,y;
 if(gx!=null){x=gx-c.x;y=G.los-2-c.y}
 else{const vx=c.x-(c.px??c.x),vy=c.y-(c.py??c.y),l=Math.hypot(vx,vy)||1;x=vx/l*V.schwung;y=vy/l*V.schwung-(1-V.schwung)}
 const l=Math.hypot(x,y)||1;return{x:x/l,y:y/l}}
// Der früheste Punkt auf diesem Weg, den d rechtzeitig erreicht; holt er ihn nicht ein, ein Punkt weit voraus
function abfangen(d,c,u){
 const V=B.verfolgen;let q=c;
 for(let t=1;t<=V.voraus;t++){q={x:runX(c.x+u.x*c.sp*t),y:c.y+u.y*c.sp*t,t};if(dist(d,q)<=d.sp*t+V.arm)break}
 return q}
// Rollen aller freien Verteidiger, einmal je Takt: die Schnellsten am Abfangpunkt greifen an, der Tiefste sichert ab,
// alle anderen halten eine eigene Bahn innen oder außen daneben, damit ein verpasster Tackle nicht alle schlägt
function verfolgerRollen(c){
 const r=G.verfolger;if(r&&r.t==G.t&&r.c==c)return r.rollen;
 const V=B.verfolgen,u=laufRichtung(c),l=team(1).filter(free).map(d=>({d,q:abfangen(d,c,u)})).sort((a,b)=>a.q.t-b.q.t||dist(a.d,c)-dist(b.d,c)),rollen=new Map(),n={"-1":0,1:0};
 const tief=l.slice(V.angreifer).filter(e=>e.d.y<c.y-V.polster).sort((a,b)=>a.d.y-b.d.y)[0];
 l.forEach((e,i)=>{const s=e.d.x<e.q.x?-1:1;rollen.set(e.d,{q:e.q,bahn:i<V.angreifer||e==tief?0:s*V.bahn*Math.min(++n[s],V.bahnen),tief:e==tief})});
 G.verfolger={t:G.t,c,rollen};return rollen}
function pursue(d,c){
 const V=B.verfolgen,o=verfolgerRollen(c).get(d);if(!o)return laufe(d,c,"sprint");
 // wer wenig Disziplin hat, schießt in Laufrichtung über die Lücke hinaus
 const over=!G.pass&&d.pos!="DL"&&c.y>G.los-1&&G.gap!=null?Math.sign(G.gap-c.x)*Math.max(0,8-d.a.dis)*B.reaktion.overpursuit:0;
 if(o.tief)return laufe(d,{x:o.q.x,y:Math.min(d.y,c.y-V.polster)},"lauf");
 // wie gut er den Winkel nimmt, hängt an der Run Awareness; aus der Nähe geht jeder direkt drauf
 const w=dist(d,c)<V.nah?0:clamp(V.winkel+(d.a.run-B.skala.mitteIntern)*V.jeAwareness+(d.irrt??=(rnd()*2-1)*V.irrtum),0,1.3);
 laufe(d,{x:c.x+(o.q.x-c.x)*w+over+o.bahn,y:c.y+(o.q.y-c.y)*w},dist(d,c)<B.gang.zugriff&&d.y<c.y?"lauf":"sprint")}
function playZone(d){
 const rec=team(0).filter(o=>o.route);
 // Flat bei Bedarf: erst wenn eine kurze Route nach außen erkannt ist
 if(d.flat!=null){
  const out=G.t>13-d.a.pas&&rec.find(o=>["Flat","Swing","Screen","Out","Chip"].includes(o.route)&&(d.flat<10.5?o.x<8:o.x>13)&&o.y>G.los-7);
  return moveTo(d,out?{x:out.x,y:out.y-.8}:d.zone,.93)}
 const deepest=()=>rec.filter(o=>Math.abs(o.x-d.zone.x)<4.5).sort((a,b)=>a.y-b.y)[0];
 const K=B.deckgang;
 if(d.corner){const t=deepest();return decke(d,{x:t?(t.x+d.zone.x)/2:d.zone.x,y:t?Math.min(d.startY,t.y-2):d.startY},t&&mussMit(d,t,K.polsterTief,K.weitTief))}
 if(d.deep){const t=deepest();return decke(d,t?{x:(t.x+d.zone.x)/2,y:Math.min(d.zone.y,t.y-2.5)}:d.zone,t&&t.y-d.y<K.polsterTief+1&&mussMit(d,t,K.polsterTief,99))}
 const loose=(7-d.a.dis)*.05,t=nearest(d.zone,rec.filter(o=>dist(o,d.zone)<(G.spec?.pressure=="zblitz"?B.deckung.zonenWeit:4.5)+loose*8));
 moveTo(d,t?{x:t.x*(.8+loose)+d.zone.x*(.2-loose),y:t.y*(.8+loose)+d.zone.y*(.2-loose)-.6}:d.zone,G.spec?.pressure=="zblitz"?B.deckung.zonenTempo:.85)}
// ---------- Takt ----------
// jeder, der steht und nicht benommen ist, macht seinen Zug; wer lag, ist nach dem Aufstehen kurz (pause) ohne Aktion
function jederZug(zug,pause){
 for(const p of G.pl){p.px=p.x;p.py=p.y}
 for(const p of G.pl){if(p.liegt>0&&!--p.liegt){p.down=false;p.cool=G.t+pause}
  if(p.stun>0){p.stun--;continue}if(!p.down)zug(p)}}
// nach dem Zug: wie schnell war jeder, und was hat es gekostet
function messeTempo(){for(const p of G.pl){const dx=p.x-p.px,dy=p.y-p.py;p.v=Math.hypot(dx,dy);if(p.v>.01){p.rx=dx/p.v;p.ry=dy/p.v}if(p.route){(p.spur||=[]).unshift({x:p.x,y:p.y,vx:dx,vy:dy,ry:p.ry,v:p.v});p.spur.length=Math.min(p.spur.length,9)}p.arbeit+=p.v*B.muede.jeWeg*(p.gang=="sprint"||p.gang=="route"?B.muede.sprint:p.gang=="seit"?B.muede.seit:1)+(p.eng?B.muede.jeBlock:0)}}
function tick(){
 G.t++;const qb=G.pl[0];
 if(G.lose)return loseTick();
 if(G.zurueck)return zurueckTick();
 if(G.wind&&--G.wind.left<=0&&launch())return;
 if(G.playdef.screen&&G.t==9)for(const o of team(0))if(o.pos=="OL"&&o.eng){o.eng.cool=0;release(o,o.eng)}
 if((!G.pass||G.playdef.draw&&!G.carrier)&&handOff())return;
 if(G.reverser&&reverseHandOff())return;
 if(G.option&&optionTakt())return;
 if(G.askBall){G.askBall=false;const o=offCtl().catchWahl(),d=defCtl().throwInAir();if(o||d)return}
 jederZug(p=>(p.side?defense:offense)(p),3);
 for(const o of team(0))if(o.eng)drive(o);
 for(const o of team(0))if(o.eng&&G.t>=o.next)contest(o);
 for(const p of G.pl)rutschen(p);
 separate();
 messeTempo();
 if(G.air){const a=G.air;a.age++;a.x+=(a.to.x-a.x)/a.left;a.y+=(a.to.y-a.y)/a.left;if(--a.left<=0&&!defCtl().hechtPD())arrive();return}
 const c=G.carrier,holder=c||qb;
 if(c)halten(c);
 if(c&&c.y<ENDZONE)return touchdown();
 if(c&&!inBounds(c.x)){G.ausgang.insAus=true;return finish(`${c.label} geht ins Aus.`,c.y-ENDZONE)}
 // wer beim Fang zu Boden ging und nicht berührt wird, steht wieder auf
 if(c?.liegend){if(c.down){if(beruehrt(c,`${c.label} liegt noch.`))return}else{c.liegend=false;say(`${c.label} steht auf und läuft weiter!`)}}
 // vor dem Tackle: was der QB bis jetzt wahrgenommen hat
 const druck=G.pass&&!c&&qbMerktDruck();
 if(!c?.liegend&&tackleAttempts(c,holder))return;
 if(G.pass&&!c&&!G.wind&&!G.playdef.draw){
  const P=B.pass,first=G.playdef.first;
  if(druck&&!G.hurried&&G.t>4){G.hurried=true;return askPass("Druck auf den QB!")}
  if(qb.roll&&!qb.roll.gefragt&&G.t>=qb.roll.ab+B.lauf.frage){qb.roll.gefragt=true;return askPass("Der QB ist rausgerollt.")}
  if(G.t>=first&&(G.t-first)%P.frageAlle==0)return askPass(G.t<first+P.letzteFrage?"Wohin mit dem Ball?":"Jetzt oder nie!")}
 // die Zeit läuft nur, solange noch niemand mit dem Ball unterwegs ist; notTicks fängt Endlosläufe ab
 if(G.t>(G.carrier?B.notTicks:B.maxTicks)){
  // der QB hält den Ball zu lange: mit guter Pass Awareness wirft er ihn noch weg, sonst wird er gesackt
  if(G.pass&&!c&&!G.air){if(d10()<=qb.a.pas)return throwAway();G.pl[0].down=true;G.ausgang.sack=true;inc(qb,"Sacks kassiert");return finish(`${qb.name} wird gesackt.`,qb.y-ENDZONE)}
  finish("Der Spielzug ist tot.",holder.y-ENDZONE)}}
// Spieler schieben sich auseinander
function separate(){
 for(let i=0;i<G.pl.length;i++)for(let j=i+1;j<G.pl.length;j++){
  const a=G.pl[i],b=G.pl[j];
  if(a.down||b.down||a.eng==b||a==G.carrier||b==G.carrier)continue;
  // Mitspieler ohne Block halten mehr Abstand, damit die Helme nicht übereinander liegen
  const l=dist(a,b),min=a.side==b.side&&!a.eng&&!b.eng?B.verfolgen.abstand:.8;
  if(l<min&&l>.01){const k=(min-l)/2/l,dx=(b.x-a.x)*k,dy=(b.y-a.y)*k;a.x=runX(a.x-dx);a.y-=dy;b.x=runX(b.x+dx);b.y+=dy}}}
