// Messung: Wie offen ist ein Receiver je Route gegen wendige und steife Manndecker? Ohne Pass Rush und ohne Wurf, eins gegen eins.
// Zahl: Felder Abstand beim besten Moment zwischen Takt 10 und 32 (Mittel), dahinter der Anteil der Takte mit mehr als 1,4 Feldern,
// zuletzt: wie tief der Verteidiger im schlechtesten Moment noch vor ihm steht (negativ = überlaufen).
// Aufruf: node tests/messung/coverage.js [Durchgänge] [Code vorher] [wr: statt des Corners wechselt der Receiver (Footwork, Route Running)]
const{spiel}=require('../kern');(async()=>{const{b,p,err}=await spiel();if(process.argv[3])await p.evaluate(process.argv[3]);
console.log(await p.evaluate(N=>{still();computerSpielt();setMode("def");const out=[],wer=N.wer,R=["Go","Post","Corner","Slant","Out","Curl","Comeback","Dig","Cross","Slant-and-Go","Stop-and-Go"];
 const th=launch;
 for(const r of R){const z=[];for(const[name,w]of[["steif",3],["mittel",6],["wendig",9]]){let best=0,offen=0,tief=0,n=0,takte=0;startwert(4);
  for(let i=0;i<N.n;i++){const pl=PLAYS.find(q=>q.id=="10.shot"),alt=cpuPlay;G.nextOff=0;G.n=34;G.fd=30;G.dn=1;cpuPlay=()=>pl;setupDefense();cpuPlay=alt;G.routes={WR1:r,WR2:"Hitch",WR3:"Hitch",WR4:"Hitch",RB:"Block"};pickDefense({front:"dime",cover:"c1",pressure:"none",spiegel:false});snap();
   const m=team(0).find(q=>q.id=="WR1"),d=team(1).find(q=>q.man==m);if(!d)continue;if(wer=="wr")m.a.fus=m.a.rte=w;else d.a.agi=d.a.fus=w;for(const q of team(1))if(q.rush)q.down=true,q.liegt=0;let mx=0,vor=9;
   G.pass=true;for(let t=0;t<32;t++){G.t++;jederZug(q=>{if(q==G.pl[0])return;(q.side?defense:offense)(q)},3);messeTempo();if(t>=10){const k=dist(m,d);mx=Math.max(mx,k);vor=Math.min(vor,m.y-d.y);takte++;if(k>1.4)offen++}}best+=mx;tief+=vor;n++}
  z.push(`${wer=="wr"?{steif:"roh",mittel:"mittel",wendig:"sauber"}[name]:name} ${(best/n).toFixed(1)} ${(100*offen/takte).toFixed(0).padStart(2)} % ${(tief/n).toFixed(1).padStart(4)}`)}out.push(r.padEnd(14)+z.join("   "))}
 return out.join("\n")},{n:+process.argv[2]||200,wer:process.argv[4]||"cb"}),JSON.stringify(err.slice(0,2)));await b.close()})();
