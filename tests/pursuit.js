// Pursuit: Verteidiger laufen dorthin, wo der Ballträger hinwill, nicht alle auf einen Haufen, und einer sichert ab.
const{kern}=require('./kern');
(async()=>{const{p}=await kern();
const f=await p.evaluate(()=>{still();computerSpielt();startwert(3);const f=[],soll=(ok,t)=>{if(!ok&&!f.includes(t))f.push(t)};
 const lage=()=>{setMode("off");newGame();choose(PLAYS.find(q=>q.concept=="zone"&&q.form==4).id);lineUp();snap();const c=G.runner;G.carrier=G.ball=c;G.run=true;G.pass=false;G.gap=null;G.t=40;for(const q of G.pl){q.eng=null;q.stun=0;q.cool=0;q.down=false}
  c.x=10;c.y=20;c.px=10-c.sp;c.py=20;return c};
 // er läuft nach rechts: wer rechts vorne steht, schneidet ihm den Weg ab
 let c=lage();const l=team(1);l.forEach((d,i)=>{d.x=3+i*1.5;d.y=6});const u=laufRichtung(c);soll(u.x>.3&&u.y<0,"Richtung: "+JSON.stringify(u));
 const d=l[0];d.x=17;d.y=15;d.a.run=10;const q=abfangen(d,c,u);soll(q.x>c.x+.5&&q.y<c.y,"kein Abfangpunkt vor dem Läufer");soll(dist(d,q)<=d.sp*q.t+B.verfolgen.arm+.01,"Abfangpunkt nicht erreichbar");
 const vor={x:d.x,y:d.y};pursue(d,c);const winkel=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);soll(Math.abs(winkel(vor,d)-winkel(vor,q))<Math.abs(winkel(vor,d)-winkel(vor,c)),"läuft dem Läufer hinterher statt zum Abfangpunkt");
 // Rollen: die Schnellsten greifen an, einer sichert ab, die anderen haben verschiedene Bahnen
 c=lage();team(1).forEach((d,i)=>{d.x=4+i*1.2;d.y=12+(i%3)*2});team(1)[10].y=5;const r=[...verfolgerRollen(c).values()];soll(r.length==11,"Rollen fehlen");soll(r.filter(o=>!o.bahn&&!o.tief).length==B.verfolgen.angreifer,"Zahl der Angreifer");soll(r.filter(o=>o.tief).length==1,"keiner sichert ab");soll(new Set(r.map(o=>o.bahn)).size>=3,"zu wenig verschiedene Bahnen");
 // der Letzte läuft nicht entgegen, solange der Läufer weit weg ist
 const t=team(1).find(d=>verfolgerRollen(c).get(d).tief),y=t.y;pursue(t,c);soll(t.y<=y+.001,"der Letzte läuft entgegen");
 // kein Spielzug hängt, keine kaputten Koordinaten, auch bei Returns
 for(const[m,los]of[["st",()=>snapPunt(false)],["ko",()=>kickoff()]])for(let i=0;i<40;i++){startwert(i+1);setMode(m);los();soll(ablaufen(),m+" hängt");soll(G.pl.every(q=>isFinite(q.x+q.y)),m+": Koordinaten")}
 return f});
console.log(f.join("\n")||"Pursuit in Ordnung");process.exit(f.length?1:0)})();
