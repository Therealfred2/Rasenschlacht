// Fangen: down erst bei Berührung, fallen lassen hinter der Line, nicht gefangene Rückpässe sind freie Bälle.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 const msg=()=>document.getElementById("msg").textContent;
 // Spielzug starten und alle Verteidiger weit wegstellen; r ist der Receiver an (x,y)
 const start=(y,abstand)=>{startwert(7);newGame();setup();choose(PLAYS.find(pl=>pl.type=="pass").id);lineUp();snap();
  const r=G.pl.find(q=>q.id=="WR1");r.skills={};r.x=8;r.y=y??G.los-6;G.thrower=G.pl[0];
  for(const d of team(1)){d.x=19;d.y=2}const d=team(1)[0];if(abstand!=null){d.x=r.x+abstand;d.y=r.y;d.down=false;d.stun=0}return[r,d]};
 // beim Fang zu Boden, niemand da: er steht wieder auf und der Spielzug läuft weiter
 let[r,d]=start();gefangen(r,null,"x","Er fängt tief.");
 soll(G.phase!="post"&&r.down&&r.liegend,"läuft weiter: "+msg());
 const y=r.y;let n=0;while(r.down&&n++<60){for(const q of team(1)){q.x=19;q.y=2}tick()}
 soll(!r.down&&n>3&&n<40,"steht wieder auf nach "+n);tick();soll(!r.liegend,"läuft");
 // ein Gegner direkt dran: sofort vorbei
 [r,d]=start(null,.6);gefangen(r,null,"x","Er fängt tief.");soll(G.phase=="post"&&/berührt/.test(msg()),"sofort berührt: "+msg());
 // ein Gegner kommt an den liegenden Receiver heran
 [r,d]=start();gefangen(r,null,"x","Er fängt tief.");d.x=r.x+.5;d.y=r.y;tick();soll(G.phase=="post"&&/berührt/.test(msg()),"später berührt: "+msg());
 // Vorwärtspass nicht gefangen: tot. Rückpass nicht gefangen: freier Ball
 const ankunft=(r,k)=>{const qb=G.pl[0];G.air={p:r,k,q:null,spiral:false,x:qb.x,y:qb.y,to:r,age:0,left:1};G.ball=G.air;arrive()};
 [r]=start();ankunft(r,99);soll(G.phase=="post"&&!G.lose&&/unvollständig/.test(msg()),"vorwärts: "+msg());
 [r]=start();r.y=G.pl[0].y+2;ankunft(r,99);soll(G.lose&&G.lose.y==r.y&&/Rückpass/.test(msg()),"Rückpass: "+msg());
 ablaufen(l=>l[0]);soll(G.phase=="post","freier Ball endet: "+msg());
 // hinter der Line zu Boden und sofort berührt: fangen oder fallen lassen
 const hinterLine=abstand=>{const[r,d]=start(null,null);r.y=G.los+1;G.pl[0].y=G.los+4;d.x=r.x+abstand;d.y=r.y;d.down=false;d.stun=0;return r};
 r=hinterLine(.6);const n0=G.n;let gefragt=0;const fragen=()=>fangenOderLassen(r,()=>{gefragt++;G.thrower=G.pl[0];gefangen(r,null,"x","Er fängt tief.")});
 fragen();soll(G.phase=="ask"&&G.options.length==2&&!gefragt,"keine Frage: "+msg());
 if(G.phase=="ask"){G.options[1][1]();soll(G.phase=="post"&&/fallen/.test(msg())&&G.n==n0&&G.carrier!=r,"fallen lassen: "+msg())}
 r=hinterLine(.6);fragen();G.options[0][1]();soll(gefragt==1&&G.phase=="post"&&/berührt/.test(msg())&&G.n>n0,"fangen mit Verlust: "+msg());
 // ohne Gegner in Reichweite, vor der Line oder beim Fang im Stehen keine Frage
 r=hinterLine(1.3);gefragt=0;fragen();soll(gefragt==1&&G.phase!="ask","Frage ohne Gegner");
 [r,d]=start(null,.6);gefragt=0;fragen();soll(gefragt==1,"Frage vor der Line");
 r=hinterLine(.6);ankunft(r,0);soll(G.phase!="ask"||/ginge/.test(msg()),"Frage beim Fang im Stehen: "+msg());
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Fangregeln in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
