// BEWEGUNG: alles, was nach dem Snap passiert.

// zu Boden gehen; wer beweglich ist, steht schneller wieder auf (Ballträger und QB bleiben liegen)
function umwerfen(p,art){p.down=true;p.liegt=Math.max(6,Math.round(B.liegen[art]-p.a.agi*B.liegen.jeAgi+(p.gewicht-B.liegen.normalKg)*B.liegen.jeKg))}
// ---------- Snap ----------
function snap(){
 G.sel=G.hover=null;
 dropDisguise();offCtl().beforeSnap();
 const los=losY();
 Object.assign(G,{phase:"live",los});
 const qb=G.pl[0];G.ball=qb;G.qbStart={x:qb.x,y:qb.y};
 const pl=playById(G.pid);G.playdef=pl;G.n0=G.n;G.runner=back();
 G.gap=pl.gaps?fit(pl.gaps[dirOf(pl)][1]):null;G.pass=pl.type=="pass"||!!pl.draw; // der Draw sieht erst wie ein Pass aus
 if(pl.reverse)startReverse(los);
 startOffense(pl,los);
 // Play Action: wer auf den Fake hereinfällt, läuft erst nach vorn
 for(const d of team(1))d.bite=pl.fake&&!d.rush&&(d.pos=="LB"||d.aggressive)&&d10()+(G.runs>=2?B.playAction.bonusNachLaeufen:0)>((d.a.pas+d.a.dis)/2)?B.playAction.tickBiss:0;
 const cover=team(1).filter(p=>p.man);
 for(const d of team(1)){d.since=0;d.boost=0;d.turned=false;d.beat=null;d.move=d.rush?pickMove(d):null}
 // Zuteilung der O-Line: beim Pass und beim Lauf übernehmen die Tackles die äußersten Rusher
 if(G.pass||G.play=="run")assignProtection();
 for(const o of team(0))o.keep=G.play=="run"&&o.pos=="OL"?o.target:null;
 for(const o of team(0))o.confused=!G.pass&&d10()>o.a.run+2;
 const missed=centerReadsBlitz();
 if(pl.type=="toss")tossBlockers(los);
 const notes=pressCoverage(cover);
 coachZug++;say(missed?`${missed.label} übersieht den Blitz!`:notes[0]||"Snap!");badSnap();render();go()}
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
 G.carrier=G.ball=wr;G.gap=G.zielGap;wr.wp=null;
 // wer wenig Disziplin und Run Awareness hat, ist schon unterwegs in die falsche Richtung
 for(const d of team(1))if(!d.eng&&d10()+((d.a.dis+d.a.run)/2)<T.taeuschung)d.stun=Math.max(d.stun,T.stun);
 // die äußeren Linemen auf der neuen Seite ziehen mit nach außen
 const s=G.gap<10.5?-1:1,linie=team(0).filter(o=>o.pos=="OL"&&!o.eng).sort((a,b)=>(b.x-a.x)*s);
 for(const o of linie.slice(0,B.reverse.blocker))o.pull={x:G.gap-s,y:G.los};
 say("Reverse!");return false}
// Pulls und Routen
function startOffense(pl,los){
 const pull=pl.gaps?pulls(pl,G.gap):{};
 for(const p of team(0)){
  p.wp=null;p.route=null;p.pull=pull[p.id]??pull[p.pos];
  if(p.pull!=null)p.pull={x:p.pull,y:los+(p.pos=="OL"?.8:-.5)};
  if(G.pass&&!["QB","OL"].includes(p.pos)){
   const r=G.routes[p.id]||"Block";
   if(ROUTES[r]){const d=p.x<10.5?-1:1;p.route=r;p.wp=ROUTES[r](d).map(([a,b])=>({x:setX(p.x+a),y:setY(p.y+b)}))}}}}
// jeder Lineman bekommt einen Rusher, die Tackles die äußersten
function assignProtection(){
 const rush=team(1).filter(d=>d.rush).sort((a,b)=>a.x-b.x),ol=team(0).filter(o=>o.pos=="OL").sort((a,b)=>a.x-b.x),left=[...rush];
 for(const o of team(0))o.target=null;
 for(const o of[ol[0],ol[ol.length-1],...ol.slice(1,-1)]){
  const t=o==ol[0]?left[0]:o==ol[ol.length-1]?left[left.length-1]:nearest(o,left);
  if(t){o.target=t;left.splice(left.indexOf(t),1)}}}
// gibt den Center zurück, wenn er blitzende Linebacker übersieht
function centerReadsBlitz(){
 const center=team(0).find(o=>o.id=="OL3"),late=team(1).filter(d=>d.rush&&d.pos=="LB");
 const missed=G.pass&&late.length&&d10()>center.a.pas-2-(G.bluff=="hidden"?B.bluff.centerMalus:0);
 for(const d of team(1))d.hidden=0;
 if(missed)for(const d of late)d.hidden=10;
 return missed?center:null}
function tossBlockers(los){
 const x=G.gap,side=x<10.5?-1:1,line=team(0).filter(o=>o.pos=="OL").sort((a,b)=>(b.x-a.x)*side);
 line[0].pull={x,y:los-.5}}
// DB direkt vor dem Receiver
function pressCoverage(cover){
 const notes=[],P=B.press;
 for(const d of cover)if(d.man&&dist(d,d.man)<P.reichweite){
  const a=d10()+d.a.cov,b=d10()+d.man.a.agi;
  if(a>b+P.vorsprung){d.man.stun=P.dauer;notes.push(`${d.man.label} wird an der Line aufgehalten.`)}
  else if(b>a+P.vorsprung){d.stun=P.dauer;notes.push(`${d.man.label} ist an der Line frei durch.`)}}
 return notes}
function go(){G.phase="live";clearInterval(timer);timer=setInterval(()=>{takt()();render(true)},110)}
// wie go(), zeigt vorher aber die Aufstellung beim Start
function anpfiff(){G.phase="live";render();go()}
function ask(text,options){G.phase="ask";clearInterval(timer);say(text);G.options=options;render()}

// ---------- Laufen ----------
function moveTo(p,t,f=1){const dx=t.x-p.x,dy=t.y-p.y,l=Math.hypot(dx,dy),s=Math.min(l,p.sp*f);
 if(l>.01){p.x=runX(p.x+dx/l*s);p.y=runY(p.y+dy/l*s)}}

// ---------- Pass Rush ----------
function pickMove(d,not){
 const w=d.edge?{speed:d.a.spd+d.a.agi,bull:d.a.str+2,inside:d.a.pas+2}:{bull:d.a.str*2,inside:d.a.pas+d.a.agi};delete w[not];
 let r=rnd()*Object.values(w).reduce((a,b)=>a+b,0);
 for(const[k,v]of Object.entries(w))if((r-=v)<=0)return k;
 return"bull"}
// wohin ein Pass Rusher gerade will
function aim(d){const qb=G.pl[0],side=d.x<qb.x?-1:1;
 if(d.move=="speed"){if(d.y>qb.y-1.2)d.turned=true;return d.turned?qb:{x:clamp(qb.x+side*5,1-G.off,20-G.off),y:qb.y-.3}}
 if(d.move=="inside")return d.since<B.rush.insideNach?{x:clamp(d.x+side*3,1-G.off,20-G.off),y:d.y+3}:{x:qb.x+side*.8,y:qb.y};
 return qb}

// ---------- Blockduelle ----------
function engage(o,d){o.eng=d;d.eng=o;o.next=G.t+4}
function release(o,d){o.eng=d.eng=null}
const protecting=()=>G.pass&&!G.run;
// Helfer in der Nähe bringen einen Teil ihres Blockwerts ein
const blockHelp=(o,d,radius,attr)=>team(0).filter(h=>h!=o&&free(h)&&dist(h,d)<radius).map(h=>h.a[attr]>>2).sort((a,b)=>b-a).slice(0,2).reduce((a,b)=>a+b,0);
// Bewegung eines Paares pro Tick
function drive(o){
 const d=o.eng,qb=G.pl[0],R=B.rush;
 const push=(p,dx,dy)=>{p.x=runX(p.x+dx);p.y=runY(p.y+dy)};
 if(!protecting()){ // Lauf: der Stärkere arbeitet sich langsam durch
  const L=B.laufblock,v=clamp((o.a.rbk+o.a.str-d.a.rst-d.a.str)*L.schubJePunkt*B.werte.laufblock+(o.gewicht-d.gewicht)*L.schubJeKg+skillStufe(o,"drive")*B.wirkung.driveSchub,L.maxZurueck,L.maxVor),dx=d.x-o.x,dy=d.y-o.y,l=Math.hypot(dx,dy)||1;
  push(o,dx/l*v,dy/l*v);push(d,dx/l*v,dy/l*v);return}
 d.since++;
 if(d.since==R.insideNach&&d.move=="inside"&&d10()+d.a.pas>d10()+o.a.pas+1){
  release(o,d);d.beat=o;o.stun=6;d.cool=G.t+6;fx(d,"shed");say(`${d.label} geht innen vorbei!`);return}
 if(d.since>R.moveWechselNach){d.move=pickMove(d,d.move);d.since=0;d.turned=false}
 let v=d.move=="speed"?d.sp*(R.speedFaktor+(d.a.spd+d.a.agi-o.a.agi-o.a.pbk)*R.speedJePunkt)
  :d.move=="bull"?R.bullBasis+(d.gewicht-o.gewicht)*R.bullJeKg+(d.a.str-o.a.str)*R.bullJeKraft+(d.a.prs-o.a.pbk)*R.bullJeRush:R.insideTempo;
 v=clamp(v,R.minTempo,R.maxTempo);
 if(d.boost>0){v*=1.8;d.boost--}else if(d.boost<0){v=0;d.boost++}
 const t=aim(d),dx=t.x-d.x,dy=t.y-d.y,l=Math.hypot(dx,dy)||1;
 if(dist(d,qb)>1.4)push(d,dx/l*v,dy/l*v); // näher kommt er erst, wenn er sich löst
 const qx=qb.x-d.x,qy=qb.y-d.y,q=Math.hypot(qx,qy)||1;
 moveTo(o,{x:d.x+qx/q*.85,y:d.y+qy/q*.85},1.15);
 if(dist(o,d)>R.abgehaengtAb){release(o,d);d.beat=o;o.stun=5;d.cool=G.t+6;d.turned=true;fx(d,"shed");say(`${d.label} ist außen herum!`)}}
// Wucht: Gewicht mal aktuelles Tempo
const wucht=p=>p.gewicht*(p.v||0);
// Wer weggeschoben wird, rutscht Stück für Stück (höchstens B.schub.jeTick), statt zu springen
function schieben(p,x,y){const s=p.schub||={x:0,y:0};s.x+=x;s.y+=y;const l=Math.hypot(s.x,s.y),k=l>B.schub.max?B.schub.max/l:1;s.x*=k;s.y*=k}
function rutschen(p){const s=p.schub;if(!s)return;const l=Math.hypot(s.x,s.y),k=Math.min(1,B.schub.jeTick/(l||1));
 p.x=runX(p.x+s.x*k);p.y=runY(p.y+s.y*k);s.x*=1-k;s.y*=1-k;if(Math.hypot(s.x,s.y)<.01)p.schub=null}
// Schwung: wie schnell er gerade ist, gemessen an seinem Höchsttempo (0 = steht, 1 = Sprint). Zählt für jeden Sprung
const schwung=p=>clamp((p.v||0)/p.sp,0,1);
// gedämpfter Spielerwert für Laufblock und Tackle
const damped=(v,weight)=>B.werte.mitte+(v-B.werte.mitte)*weight;
const blockValue=v=>damped(v,B.werte.laufblock),tackleValue=v=>damped(v,B.werte.tackle);
const roll=v=>v.toLocaleString("de-DE",{maximumFractionDigits:1});
// Würfelwurf eines Duells
function contest(o){if(protecting())passContest(o);else runContest(o)}
function passContest(o){
 const d=o.eng,P=B.passblock,help=blockHelp(o,d,1.6,"pbk"),k=waehleAktion(d,o),A=AKTIONEN[k],c=waehleKonter(o,d,k);
 anstrengen(d,B.muede.technik[A.gruppe]);anstrengen(o,B.muede.technik[KONTER[c].gruppe]);
 if(c=="cut"){o.next=G.t+P.abstandWurf;return cutBlock(o,d)}
 const x=d10()+o.a.pbk+help+konterBonus(o,d,k,c),y=d10()+d.a.prs+aktionsBonus(d,k)+vorteil(d,o,k)+B.skills.ausgleich,m=x-y;o.next=G.t+P.abstandWurf;fx(d,k);
 if(m<=P.durchbruch+A.durch*B.skills.leichter){release(o,d);d.beat=o;o.stun=P.betaeubtNachDurchbruch;d.cool=G.t+P.betaeubtNachDurchbruch;d.turned=true;say(`${d.label} ist mit ${A.name} durch!`)}
 else if(m<=P.druck+A.druck*B.skills.leichter)d.boost=5;
 else if(m>=P.pancake-A.kipp*B.skills.leichter){release(o,d);umwerfen(d,"pancake");inc(o,"Pancakes");fx(o,"pancake");say(`Pancake! ${o.label} legt ${d.label} flach.`)}
 else if(m>=P.anker){d.boost=-A.halt;schieben(d,0,-.35)}}
function runContest(o){
 const d=o.eng,L=B.laufblock,help=blockHelp(o,d,1.4,"rbk");
 const x=d10()+blockValue(o.a.rbk)+help+(o.pulled?skillStufe(o,"pull")*B.wirkung.pull:0),y=d10()+blockValue(d.a.rst)+skillStufe(d,"shed")*B.wirkung.shed,m=Math.abs(x-y),win=x>y?o:d,lose=x>y?d:o;
 o.next=G.t+L.abstandWurf;
 if(m<L.patt)return;
 if(m>=L.pancake-(win==o?skillStufe(o,"flach")*B.wirkung.flach:0)){release(o,d);umwerfen(lose,"pancake");inc(win,"Pancakes");fx(win,"pancake");say(`Pancake! ${win.label} legt ${lose.label} flach (${roll(x)}:${roll(y)}).`);return}
 if(win==d){release(o,d);o.stun=L.betaeubtNachNiederlage;d.cool=G.t+L.betaeubtNachNiederlage;return}
 if(weiterZumLinebacker(o,d))return;
 const k=(1+(win==o?skillStufe(o,"drive")*B.wirkung.drive:0))*(m<L.grossAb?L.schiebenKlein:L.schiebenGross)*clamp(1+(win.a.str-lose.a.str)*.1*B.werte.laufblock+(win.gewicht-lose.gewicht)*L.kJeKg,.5,1.6),dx=d.x-o.x,dy=d.y-o.y,l=Math.hypot(dx,dy)||1;
 for(const p of[o,d])schieben(p,dx/l*k,dy/l*k)}

// Second Level: der Blocker lässt den gewonnenen Gegner stehen und nimmt sich einen Linebacker vor
function weiterZumLinebacker(o,d){
 const s=skillStufe(o,"second");if(!s||o.zweite||d.pos!="DL"||rnd()>=s*B.wirkung.second)return false;
 const lb=nearest(o,team(1).filter(x=>x.pos=="LB"&&free(x)&&dist(o,x)<B.wirkung.secondWeite));if(!lb)return false;
 o.zweite=true;release(o,d);d.stun=B.wirkung.secondHalt;d.cool=G.t+B.wirkung.secondHalt+3;o.target=o.keep=lb;fx(o,"second");say(`${o.label} klettert zum Linebacker ${lb.label}.`);return true}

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
 if(p==c&&!(G.reverser&&p==G.runner)){const gx=G.gap,aussen=G.playdef.reverse&&gx!=null&&Math.abs(p.x-gx)>2&&p.y>G.los;
  const t=aussen?{x:gx,y:Math.max(G.los+1.5,p.y-1)}:gx!=null&&p.y>G.los-1?{x:gx,y:G.los-2}:steer(p);moveTo(p,t,.95+(p.antritt>0&&p.antritt--?B.wirkung.yacTempo:0));
  if(clocked()&&G.aim=="innen")p.x=clamp(p.x,.8-G.off,20.2-G.off);return}
 if(p.eng)return;
 if(p.pull){p.pulled=true;moveTo(p,p.pull,p.pos=="OL"?1.8:1.2);if(dist(p,p.pull)<.5)p.pull=null;return}
 if(G.reverser&&(p==G.reverser||p==G.runner))return moveTo(p,G.treff);
 if(pd.draw&&p==G.runner&&!c)return; // wartet auf den Ball
 if(pd.fake&&p==G.runner&&G.t<10)return moveTo(p,{x:qb.x,y:G.los+1});
 if(pd.screen&&p.pos=="OL"&&G.t>8&&!G.run)return moveTo(p,{x:G.runner.x+(p.x-10.5),y:G.los-.5},1.4);
 if(pd.screen&&p.pos=="OL"&&G.run)return block(p);
 if(p==qb){if(G.pass&&!c&&!G.air)dropBack(p);return}
 // der Läufer greift schon vor der Übergabe die Line an
 if(!G.pass&&p==G.runner&&!c){if(G.play=="run"&&!p.pull)return moveTo(p,{x:G.gap,y:G.los+1.5});
  return moveTo(p,G.play=="toss"?{x:clamp((G.gap??10.5),fit(3),fit(18)),y:G.los+5}:{x:qb.x,y:qb.y+.3})}
 if(p.wp){if(G.run)return block(p);return runRoute(p)}
 block(p)}
// QB weicht in der Pocket aus
function dropBack(p){
 const r=nearest(p,team(1).filter(d=>free(d)&&d.rush));
 let t={x:G.qbStart.x,y:Math.max(G.qbStart.y,G.los+4)};
 if(team(1).some(d=>d.edge&&d.turned&&dist(d,p)<4))t.y=Math.max(G.los+2.5,t.y-1.8);
 if(r&&dist(r,p)<3)t={x:clamp(p.x+(p.x>=r.x?3:-3),1-G.off,20-G.off),y:p.y};
 moveTo(p,t)}
function runRoute(p){
 const t=p.wp[0];
 // gute Receiver suchen nach der Route freien Raum
 if(!t&&!G.air&&p.a.pas>=7){const d=nearest(p,team(1).filter(free));if(d&&dist(p,d)<2.5)moveTo(p,{x:p.x*2-d.x,y:p.y},.5)}
 if(!t)return;
 moveTo(p,t);
 if(dist(p,t)<.3){p.wp.shift();
  // scharfer Haken: ein weniger wendiger Manndecker verliert Zeit
  if(p.wp.length)for(const d of team(1))if(d.man==p)d.stun=Math.max(d.stun,Math.round((p.a.rte-d.a.cov)*1.2))}}
function block(p){
 const c=G.carrier,qb=G.pl[0],protect=protecting();
 // beim Lauf bleibt der Lineman an seinem Gegenspieler
 if(!G.pass&&p.keep&&free(p.keep)&&p.keep.cool<=G.t){p.target=p.keep;moveTo(p,p.keep);if(dist(p,p.keep)<1)engage(p,p.keep);return}
 let list=team(1).filter(d=>free(d)&&d.cool<=G.t&&(!protect||d.rush&&!(d.hidden>G.t)));
 if(c&&c.pos!="QB"&&!G.pass)list=list.filter(d=>d.y<c.y+1.5);
 const taken=new Set(team(0).filter(o=>o!=p&&o.target&&!o.eng).map(o=>o.target));
 const mine=protect&&p.target&&list.includes(p.target)?p.target:null;
 const t=mine||nearest(p,list.filter(d=>p.confused||!taken.has(d)))||nearest(p,list);p.target=t;
 if(!t){
  if(!protect)return moveTo(p,{x:p.x,y:p.y-1},.7);
  const h=nearest(p,team(1).filter(d=>d.rush&&d.eng));if(h&&dist(p,h)<6)moveTo(p,{x:(h.x+p.x)/2,y:Math.max(h.y,p.y)},.6);return}
 moveTo(p,protect?{x:(t.x*2+qb.x)/3,y:Math.max(G.los+.5,(t.y*2+qb.y)/3)}:t);
 if(dist(p,t)<1)engage(p,t)}

// ---------- Defense ----------
function defense(d){
 if(d.eng)return;
 const c=G.carrier,qb=G.pl[0],R=B.reaktion;
 const react=(d.pos=="DL"?0:(d.pos=="LB"?R.lb:R.db)+(7-d.a.run)*R.jeRunAwareness)*(d.aggressive?.4:1);
 if(d.attack){if(c&&dist(d,c)<3||dist(d,d.attack)<.4)d.attack=null;else return moveTo(d,d.attack,1.1)}
 if(d.spy&&!(c&&c!=qb)&&!G.air)return moveTo(d,c==qb?c:{x:qb.x,y:G.los-2.5},.95);
 if(d.bite>G.t&&!c&&!G.air)return moveTo(d,{x:d.x,y:G.los-.5});
 if(c&&(G.t>react+(G.caught||0)||d.rush||G.pass&&!(G.playdef.screen&&G.t<G.caught+28)))return pursue(d,c);
 if(d.rush){const t=G.pass&&d.move?aim(d):qb;if(G.pass)d.since++;return moveTo(d,dist(d,qb)<3?qb:t)}
 if(G.air&&G.air.age>(10-d.a.pas)/2)return moveTo(d,G.air.to,.9);
 if(d.man){const m=d.man;return moveTo(d,{x:m.x,y:m.y-1.2},.93)}
 if(d.zone)playZone(d)}
function pursue(d,c){
 // wer wenig Disziplin hat, schießt in Laufrichtung über die Lücke hinaus
 const over=!G.pass&&d.pos!="DL"&&c.y>G.los-1&&G.gap!=null?Math.sign(G.gap-c.x)*Math.max(0,8-d.a.dis)*B.reaktion.overpursuit:0;
 // Vorhalten: dorthin, wo der Läufer gleich ist
 const V=B.verfolgen,l=dist(d,c),t=Math.min(l/d.sp,V.vorhaltTicks)*V.vorhalt,vx=clamp(c.x-(c.px??c.x),-c.sp,c.sp),vy=clamp(c.y-(c.py??c.y),-c.sp,c.sp);
 // nur der Nächste geht direkt drauf, die anderen halten auf ihrer Seite eine Spur daneben, je näher, desto enger
 const seite=d.x<c.x?-1:1,davor=team(1).filter(e=>e!=d&&free(e)&&dist(e,c)<l);
 const spur=davor.length?seite*Math.min(1+davor.filter(e=>(e.x<c.x?-1:1)==seite).length,3)*V.spur*clamp((l-V.ab)/3,0,1):0;
 moveTo(d,{x:c.x+vx*t+over+spur,y:c.y+vy*t-(d.y<c.y-2?V.tiefe:0)})}
function playZone(d){
 const rec=team(0).filter(o=>o.route);
 // Flat bei Bedarf: erst wenn eine kurze Route nach außen erkannt ist
 if(d.flat!=null){
  const out=G.t>13-d.a.pas&&rec.find(o=>["Flat","Swing","Screen","Out"].includes(o.route)&&(d.flat<10.5?o.x<8:o.x>13)&&o.y>G.los-7);
  return moveTo(d,out?{x:out.x,y:out.y-.8}:d.zone,.93)}
 const deepest=()=>rec.filter(o=>Math.abs(o.x-d.zone.x)<4.5).sort((a,b)=>a.y-b.y)[0];
 if(d.corner){const t=deepest();return moveTo(d,{x:t?(t.x+d.zone.x)/2:d.zone.x,y:t?Math.min(d.startY,t.y-2):d.startY},.95)}
 if(d.deep){const t=deepest();return moveTo(d,t?{x:(t.x+d.zone.x)/2,y:Math.min(d.zone.y,t.y-2.5)}:d.zone,.95)}
 const loose=(7-d.a.dis)*.05,t=nearest(d.zone,rec.filter(o=>dist(o,d.zone)<4.5+loose*8));
 moveTo(d,t?{x:t.x*(.8+loose)+d.zone.x*(.2-loose),y:t.y*(.8+loose)+d.zone.y*(.2-loose)-.6}:d.zone,.85)}

// ---------- Takt ----------
function tick(){
 G.t++;const qb=G.pl[0];
 if(G.lose)return loseTick();
 if(G.zurueck)return zurueckTick();
 if(G.wind&&--G.wind.left<=0&&launch())return;
 if(G.playdef.screen&&G.t==9)for(const o of team(0))if(o.pos=="OL"&&o.eng){o.eng.cool=0;release(o,o.eng)}
 if((!G.pass||G.playdef.draw&&!G.carrier)&&handOff())return;
 if(G.reverser&&reverseHandOff())return;
 if(G.askBall){G.askBall=false;const o=offCtl().catchWahl(),d=defCtl().throwInAir();if(o||d)return}
 for(const p of G.pl){p.px=p.x;p.py=p.y}
 for(const p of G.pl){if(p.liegt>0&&!--p.liegt){p.down=false;p.cool=G.t+3}
  if(p.stun>0){p.stun--;continue}if(!p.down)(p.side?defense:offense)(p)}
 for(const o of team(0))if(o.eng)drive(o);
 for(const o of team(0))if(o.eng&&G.t>=o.next)contest(o);
 for(const p of G.pl)rutschen(p);
 separate();
 for(const p of G.pl){p.v=Math.hypot(p.x-p.px,p.y-p.py);p.arbeit+=p.v*B.muede.jeWeg+(p.eng?B.muede.jeBlock:0)}
 if(G.air){const a=G.air;a.age++;a.x+=(a.to.x-a.x)/a.left;a.y+=(a.to.y-a.y)/a.left;if(--a.left<=0)arrive();return}
 const c=G.carrier,holder=c||qb;
 if(c&&c.y<ENDZONE)return touchdown();
 if(c&&!inBounds(c.x))return finish(`${c.label} geht ins Aus.`,c.y-ENDZONE);
 if(tackleAttempts(c,holder))return;
 if(G.pass&&!c&&!G.wind&&!G.playdef.draw){
  const P=B.pass,h=cover(qb),first=G.playdef.first;
  if(h<P.druckAbstand+qb.a.pas*P.druckJeAwareness&&!G.hurried&&G.t>4){G.hurried=true;return askPass("Druck auf den QB!")}
  if(G.t>=first&&(G.t-first)%P.frageAlle==0)return askPass(G.t<first+P.letzteFrage?"Wohin mit dem Ball?":"Jetzt oder nie!")}
 // die Zeit läuft nur, solange noch niemand mit dem Ball unterwegs ist; notTicks fängt Endlosläufe ab
 if(G.t>(G.carrier?B.notTicks:B.maxTicks)){
  // der QB hält den Ball zu lange: mit guter Pass Awareness wirft er ihn noch weg, sonst wird er gesackt
  if(G.pass&&!c&&!G.air){if(d10()<=qb.a.pas)return throwAway();G.pl[0].down=true;inc(qb,"Sacks kassiert");return finish(`${qb.name} wird gesackt.`,qb.y-ENDZONE)}
  finish("Der Spielzug ist tot.",holder.y-ENDZONE)}}
// Übergabe an den Läufer; true, wenn der Spielzug dabei endet
function handOff(){
 const T=B.toss;
 if(G.carrier||G.t!=(G.playdef.draw?B.draw.tick:G.play=="toss"?T.tickToss:T.tickHandoff))return false;
 const r=G.runner,qb=G.pl[0];
 if(G.play=="toss"&&d10()+((qb.a.kon+r.a.kon)/2)<=T.fumbleBis){fumble(r,"Der Toss wackelt!");return true}
 if(G.playdef.draw){
  // Linebacker und Backs waren in der Passdeckung, ungeduldige Rusher sind schon vorbei
  G.pass=false;G.caught=G.t-B.draw.lese;
  for(const d of team(1))if(d.rush&&!d.eng&&d10()+d.a.run<B.draw.erkennen)d.stun=Math.max(d.stun,B.draw.stun);
  say("Draw!")}
 G.carrier=G.ball=r;G.run=true;return defCtl().handOff()}
// Spieler schieben sich auseinander
function separate(){
 for(let i=0;i<G.pl.length;i++)for(let j=i+1;j<G.pl.length;j++){
  const a=G.pl[i],b=G.pl[j];
  if(a.down||b.down||a.eng==b||a==G.carrier||b==G.carrier)continue;
  // Mitspieler ohne Block halten mehr Abstand, damit die Helme nicht übereinander liegen
  const l=dist(a,b),min=a.side==b.side&&!a.eng&&!b.eng?B.verfolgen.abstand:.8;
  if(l<min&&l>.01){const k=(min-l)/2/l,dx=(b.x-a.x)*k,dy=(b.y-a.y)*k;a.x=runX(a.x-dx);a.y-=dy;b.x=runX(b.x+dx);b.y+=dy}}}

// ---------- Tackle ----------
// true, wenn gerade eine Frage offen ist oder der Spielzug vorbei ist
function tackleAttempts(c,holder){
 for(const d of team(1)){
  if(G.lose)return true;
  if(d.down||d.stun||d.eng||d.cool>G.t)continue;
  if(dist(d,holder)>B.tackle.reichweite){if(c&&kannHechten(d,c)&&hechten(d,c))return true;continue}
  if(c&&!(c==G.pl[0]&&c.y>=G.los&&!stMode())){duel(d,c);return true}
  if(holder==G.pl[0]&&holder.y>=G.los&&entwischt(holder,d))continue;
  if(tackle(d,holder)||G.lose)return true}
 return false}
// Diving Tackle: der Läufer ist knapp außer Reichweite und zieht davon. Einmal je Verteidiger und Spielzug
function kannHechten(d,c){
 if(d.gehechtet||c==G.pl[0]&&c.y>=G.los&&!stMode())return false;
 const l=dist(d,c);
 return l<=B.dive.weite+schwung(d)*B.dive.weiteSchwung+skillStufe(d,"hecht")*B.dive.jeStufe&&l>Math.hypot(c.px-d.px,c.py-d.py)+.05}
// true, wenn eine Frage offen ist oder der Spielzug vorbei ist
function hechten(d,c){
 const los=()=>{d.gehechtet=true;return tackle(d,c,null,null,true)};
 return defCtl().dive(d,c,los)}
// Pocket Presence: der QB spürt den Rusher und weicht einmal je Spielzug aus
function entwischt(qb,d){
 const s=skillStufe(qb,"pocket");if(!s||!G.pass||qb.entwischt||rnd()>=s*B.wirkung.pocket)return false;
 qb.entwischt=true;anstrengen(qb,B.muede.einsatz);qb.x=setX(qb.x+(qb.x>=d.x?1.3:-1.3));d.cool=G.t+10;fx(qb,"pocket");say(`${qb.label} weicht ${d.label} in der Pocket aus!`);return true}
// auch beim normalen Tackle geht selten der Ball verloren: öfter beim Sack und beim Truck, seltener bei sicherem Umklammern
function fumbleChance(c,style,sack){const F=B.fumble;
 return F.tackle*Math.max(.3,1+(F.mitte-c.a.kon)*F.jeKon)*(sack?F.sack:1)*(style=="wrap"?F.wrap:1)}
// true, wenn der Spielzug vorbei ist
function tackle(d,c,move,style,hecht){
 anstrengen(d,hecht?B.muede.einsatz:B.muede.tackle);if(hecht)fx(d,"hecht");if(move){fx(c,move);anstrengen(c,B.muede.move[LAUFMOVES[move].gruppe])}
 const qbHinten=()=>c==G.pl[0]&&c.y>G.los&&!stMode(),x=d10()+tackleValue(d.a.tck)+(hecht?aktionsBonus(d,"hecht")+schwung(d)*B.dive.schwung-B.dive.malus:skillStufe(d,"wrap")*B.wirkung.wrap),run=move?LAUFMOVES[move].wert(c):((c.a.str||5)+(c.a.agi||5))/2,y=d10()+tackleValue(run)-1+(move?aktionsBonus(c,move):0)+(c.frisch||0)*B.wirkung.yacTackle-(move?G.moves++*B.tackle.jeWeitererMove:0);c.frisch=0;
 if(move=="juke"||move=="wirbel"){c.x=setX(c.x+(c.x>=d.x?1:-1))}
 const hit=B.hit[style]||0,T=B.tackle,mehr=wucht(c)-wucht(d),anlauf=clamp(mehr*T.jeWucht,-T.wuchtMax,T.wuchtMax)*(move=="truck"?2:1);
 if(x+T.bonus+hit+(d.secure?B.ball.sichern:0)>=y+anlauf){
  fx(d,hecht?"hecht":"tackle");inc(d,"Tackles");c.down=true;if(move=="truck")c.y-=B.tackle.truckSchub;if(move=="wirbel")c.y+=B.tackle.wirbelVerlust;
  // mit mehr Wucht fällt der Ballträger noch nach vorn (nicht beim Sack)
  if(!qbHinten())c.y-=clamp(mehr*T.jeSchub,0,T.schubMax);
  if(c.y<ENDZONE){touchdown();return true}
  if(qbHinten()){inc(d,"Sacks");inc(c,"Sacks kassiert");if(d.beat)inc(d.beat,"Sacks zugelassen")}
  else if(c.y>G.los)inc(d,"TFL");
  if(style=="hit"&&d10()+d.a.str-c.a.kon+(move=="stiff"?B.tackle.stiffFumble:0)>=B.hit.fumbleAb||rnd()<fumbleChance(c,style,qbHinten())){inc(d,"FF");umwerfen(c,"tackle");fumble(c,`${d.label} schlägt ${c.label} den Ball heraus!`);d.cool=G.t+2;return false}
  finish(`${d.label} ${qbHinten()?"sackt":hecht?"holt mit einem Hechtsprung":"tackelt"} ${c.label}${hecht&&!qbHinten()?" von den Beinen":""} (${roll(x)}:${roll(y)}).`,c.y-ENDZONE);return true}
 if(!move&&!hecht)fx(c,"broke");
 umwerfen(d,"tackle");say(hecht?`${d.label} hechtet ins Leere (${roll(x)}:${roll(y)}).`:`${c.label} bricht das Tackle (${roll(y)}:${roll(x)}).`);if(move){go()}return false}
