// Ballverlust in der eigenen Endzone: Touchdown für die Defense, sichert die Offense selbst, ist es eine Safety.
const{kern}=require('./kern');
(async()=>{const{p}=await kern();
const f=await p.evaluate(()=>{still();computerSpielt();const f=[],soll=(ok,t)=>{if(!ok)f.push(t)};
 const holt=p=>{p.x=G.lose.x;p.y=G.lose.y;p.down=false;sichern(p,G.lose)};
 const los=(poss,n)=>{startwert(5);setMode("game");kickoffGame();startPossession({poss,n},"");choose(PLAYS.find(q=>q.concept=="slant").id);if(poss=="h")lineUp();snap();G.phase="live"};
 for(const poss of["h","a"]){const d=poss=="h"?"a":"h",ecke=()=>{const qb=G.pl[0];qb.y=45.5;qb.x=10;return qb};
  // im Gedränge: er wirft sich darauf
  los(poss,38.5);let qb=ecke(),v=team(1)[0];G.lose={x:10,y:45.5,y0:45.5,vx:0,vy:0,t:9,von:qb};team(0)[1].x=10.3;team(0)[1].y=45.5;team(0)[1].down=false;holt(v);
  soll(G.pts[d]==6&&G.pts[poss]==0&&G.try==d,poss+": Strip Sack im Gedränge "+JSON.stringify(G.pts)+" "+G.msg);
  // frei aufgehoben
  los(poss,38.5);qb=ecke();v=team(1)[0];for(const q of team(0))q.x=1;G.lose={x:10,y:45.5,y0:45.5,vx:0,vy:0,t:9,von:qb};holt(v);if(G.phase=="live")takt()();soll(G.pts[d]==6&&G.try==d,poss+": frei aufgehoben "+JSON.stringify(G.pts));
  // die Offense sichert selbst
  los(poss,38.5);qb=ecke();const o=team(0)[2];for(const q of team(1))if(q!=v){q.x=10.2;q.y=45.5}G.lose={x:10,y:45.5,y0:45.5,vx:0,vy:0,t:9,von:qb};holt(o);soll(G.pts[d]==2&&G.pts[poss]==0,poss+": Safety "+JSON.stringify(G.pts)+" "+G.msg);
  // knapp davor: nur Ballbesitz
  los(poss,38.5);qb=ecke();v=team(1)[0];for(const q of team(0)){q.x=10.2;q.y=43}G.lose={x:10,y:43,y0:43,vx:0,vy:0,t:9,von:qb};holt(v);soll(G.pts[d]==0&&G.plan?.poss==d&&G.plan.n<=1.1,poss+": vor der Linie "+JSON.stringify([G.pts,G.plan]));
  // Interception in der Endzone
  los(poss,38.5);ecke();v=team(1)[0];v.y=45;interception(v,"");soll(G.pts[d]==6&&G.try==d,poss+": Interception "+JSON.stringify(G.pts));
  los(poss,30);v=team(1)[0];v.y=30;interception(v,"");soll(G.pts[d]==0&&G.plan?.poss==d,poss+": normale Interception");
  // Returner verliert den Ball in der eigenen Endzone, das kickende Team sichert ihn
  for(const art of["kickoff","punt"]){startwert(9);setMode("game");kickoffGame();if(art=="kickoff"){startKickoff(poss,"");G.ko={yards:60};}else{startPossession({poss,n:25},"");startPunt();G.punt={yards:50}}
   G.ball=ret1();if(!ret1())continue;startReturn();const ret=G.carrier;ret.y=45;v=team(1)[0];for(const q of team(0))if(q!=ret){q.x=10.2;q.y=45}G.lose={x:10,y:45,y0:45,vx:0,vy:0,t:9,von:ret};holt(v);
   soll(G.pts[poss]==6&&G.try==poss,`${poss}: Return-Fumble ${art} `+JSON.stringify(G.pts)+" "+G.msg)}}
 return f});
console.log(f.join("\n")||"Endzone in Ordnung");process.exit(f.length?1:0)})();
