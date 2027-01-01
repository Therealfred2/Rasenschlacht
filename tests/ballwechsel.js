// Liegt der Ball nach jedem Ballwechsel dort, wo der Spielzug endete (für den Gegner gespiegelt, Touchbacks in der Mitte)? Aufruf: node tests/ballwechsel.js
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const r=await p.evaluate(()=>{still();startwert(11);computerSpielt();const fehler=[],soll=(ok,was)=>{if(!ok)fehler.push(was)},z={downs:0,links:0,rechts:0,fake:0,ueben:0,interception:0,fumble:0,touchback:0,puntTot:0,puntReturn:0,puntFumble:0,muff:0,kickReturn:0,kickFumble:0,kickTouchback:0,onside:0,returnTouchback:0};
 const laeufe=PLAYS.filter(q=>q.gaps),soller=()=>{const c=G.carrier;return-clamp(c.x+G.off-10.5,-HASH,HASH)};
 // im ganzen Spiel
 for(let i=0;i<500;i++){
  setMode("game");kickoffGame();ablaufen();G.kickingOff=false;startPossession({poss:i%4<2?"h":"a",n:30,off:[-HASH,0,HASH][i%3]},"");
  if(G.poss=="h"){choose(laeufe[i%laeufe.length].id);G.dn=4;G.fd=5;lineUp()}else{G.dn=4;G.fd=5}
  snap();soll(ablaufen(),"hängt");
  if(!/Turnover on Downs/.test($("msg").textContent)||!G.carrier)continue;
  const wer=other(G.poss),off=soller();z.downs++;if(off<-.5)z.links++;if(off>.5)z.rechts++;
  if(!G.plan||G.plan.poss!=wer){soll(!G.clock||G.quarter>1,"kein Ballwechsel");continue}
  soll(Math.abs(G.plan.off-off)<1e-9,`Ball bei ${G.plan.off} statt ${off}`);
  gameNext();soll(G.poss==wer&&Math.abs(G.off-off)<1e-9,"die nächste Aufstellung steht falsch")}
 // gescheiterter Fake Punt
 for(let i=0;i<120;i++){
  setMode("game");kickoffGame();ablaufen();G.kickingOff=false;startPossession({poss:"h",n:30},"");Object.assign(G,{dn:4,fd:5});startPunt();snapPunt(true);soll(ablaufen(),"Fake hängt");
  const x=G.puntResult;if(!x?.fake||x.first||x.td||x.safety||!G.carrier||G.turnSpot!=null||!G.plan)continue;
  z.fake++;soll(Math.abs(G.plan.off-soller())<1e-9,`Fake: Ball bei ${G.plan.off} statt ${soller()}`)}
 // beim Üben beginnt ein neuer Drive weiter in der Mitte
 for(let i=0;i<60;i++){setMode("off");choose(laeufe[i%laeufe.length].id);G.dn=4;G.fd=5;lineUp();snap();ablaufen();
  if(G.newDrive){z.ueben++;next();soll(G.off==0,"neuer Drive beim Üben nicht in der Mitte")}}
 // Interceptions und verlorene Fumbles; der Ort kommt hier vom Spieler am Ball, nicht aus dem Ergebnis des Spiels
 const hash=x=>clamp(x+G.off-10.5,-HASH,HASH),gleich=(ist,soller,was)=>soll(Math.abs(ist-soller)<1e-9,`${was}: Ball bei ${ist} statt ${soller}`),tackle0=B.fumble.tackle,int0={...B.ball},fang0=B.st.fangAb,paesse=PLAYS.filter(q=>q.cat!="Lauf");
 const danach=(was)=>{const p=G.plan;if(!p||p.kickoff)return;gameNext();soll(G.poss==p.poss&&Math.abs(G.off-(p.off||0))<1e-9,was+": die nächste Aufstellung steht falsch")};
 // Fumbles, Interceptions und fallen gelassene Kicks kommen hier absichtlich oft vor
 for(let i=0;i<900;i++){const wurf=i%2;B.fumble.tackle=wurf?tackle0:.3;Object.assign(B.ball,wurf?{abstandInt:-20,fangInt:-20,abprallInt:-20,fangIntFehlwurf:-20}:int0);
  setMode("game");kickoffGame();ablaufen();G.kickingOff=false;startPossession({poss:"h",n:i%3?24:6,off:[-HASH,0,HASH][i%3]},"");
  choose((wurf?paesse:PLAYS)[i%(wurf?paesse:PLAYS).length].id);lineUp();snap();let am=null;
  soll(ablaufen(undefined,()=>{am=G.zurueck?G.carrier:G.ball}),"hängt");const t=$("msg").textContent;if(!G.plan||G.plan.kickoff||G.plan.poss!="a")continue;
  if(/Interception!/.test(t)){const d=G.pl.find(q=>q.side&&q.fx?.k=="catch");if(!d)continue;const tb=d.y-ENDZONE<=.5;tb?z.touchback++:z.interception++;gleich(G.plan.off,tb?0:-hash(d.x),"Interception");danach("Interception")}
  else if(/Fumble!/.test(t)){const tb=/Touchback/.test(t)||am.y-ENDZONE<=.5;tb?z.touchback++:z.fumble++;gleich(G.plan.off,tb?0:-hash(am.x),"Fumble");danach("Fumble")}}
 // Punts und Kickoffs: tot, gefangen, zurückgetragen, fallen gelassen
 Object.assign(B.ball,int0);B.fumble.tackle=.3;
 for(let i=0;i<900;i++)for(const art of["punt","ko"]){
  setMode("game");kickoffGame();ablaufen();G.kickingOff=false;B.st.fangAb=i%4?fang0:99;
  if(art=="punt"){startPossession({poss:"h",n:i%2?30:18},"");Object.assign(G,{dn:4,fd:5});startPunt();stSetup.kick=["weit","hoch","aus"][i%3];snapPunt(false)}else{startKickoff("h");koSetup.kick=["tief","kurz","onside"][i%3];kickoff()}
  soll(ablaufen(undefined,()=>{const l=(G.punt||G.ko)?.land;if(l&&!G.flipped&&!(i%4)){const q=team(0).find(q=>q.pos=="LB"||q.pos=="WR"||q.pos=="TE");Object.assign(q,{x:l.x+.8,y:l.y+.5,eng:null,down:false})}}),art+" hängt");const t=$("msg").textContent,p=G.plan,off=p?.off||0;if(!p||p.kickoff||/geblockt|blockt/.test(t))continue;
  const land=(G.punt||G.ko).land;
  if(/Touchback/.test(t)){art=="punt"?z.touchback++:z.kickTouchback++;gleich(off,0,art+" Touchback")}
  else if(G.flipped&&/Fumble!/.test(t)){z[art=="punt"?"puntFumble":"kickFumble"]++;soll(p.poss=="h",art+": falscher Ballbesitz");gleich(off,-hash(G.ball.x),art+" Fumble")}
  else if(G.flipped){z[art=="punt"?"puntReturn":"kickReturn"]++;gleich(off,hash(G.carrier.x),art+" Return")}
  else{const eigen=p.poss=="h";/Muff/.test(t)?z.muff++:/Onside/.test(t)?z.onside++:z.puntTot++;gleich(off,eigen?hash(land.x):-hash(land.x),art+" tot")}
  danach(art)}
 // der Returner verliert den Ball durch die gegnerische Endzone: Touchback an der eigenen 20 des Teams, das gekickt hat
 for(let i=0;i<80;i++)for(const art of["punt","ko"]){
  setMode("game");kickoffGame();ablaufen();G.kickingOff=false;
  if(art=="punt"){startPossession({poss:"h",n:30},"");Object.assign(G,{dn:4,fd:5});startPunt();snapPunt(false)}else{startKickoff("h");koSetup.kick="tief";kickoff()}
  let weg=false;ablaufen(undefined,()=>{const c=G.carrier;if(!weg&&G.flipped&&c&&!G.lose){weg=true;c.y=4.6;umwerfen(c,"tackle");fumble(c,"Test.");Object.assign(G.lose,{x:c.x+3,vy:-1.5})}});
  if(!/durch die Endzone/.test($("msg").textContent)||!G.plan)continue;
  z.returnTouchback++;soll(G.plan.poss=="h"&&G.plan.n==32&&!G.plan.off,`${art}: Touchback nach Return-Fumble bei ${JSON.stringify(G.plan)}`)}
 B.fumble.tackle=tackle0;B.st.fangAb=fang0;
 for(const k in z)soll(z[k]>0,"nie vorgekommen: "+k);
 return{fehler:[...new Set(fehler)].slice(0,6),...z}});
console.log(JSON.stringify(r),JSON.stringify(err.slice(0,3)));await b.close();process.exit(r.fehler.length||err.length?1:0)})();
