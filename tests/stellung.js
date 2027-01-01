// Linebacker stehen vor dem Snap 4 bis 6 Yards tief, freie Blitzer laufen nicht erst nach außen, der Down steht in ganzen Yards da.
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const fehler=await p.evaluate(()=>{still();computerSpielt();startwert(8);const f=new Set;
 const tief=wo=>{for(const d of team(1))if(d.pos=="LB"&&!d.rush){const y=yd(losY()-d.y);if(y<2||y>6.1)f.add(`${wo}: ${d.label} steht ${y} Yards tief`);if(d.deep)f.add(`${wo}: ${d.label} spielt tief`)}};
 for(let i=0;i<4;i++)for(const pl of PLAYS){newGame();setup();choose(pl.id);lineUp();tief("Computer "+G.look)}
 setMode("def");
 for(const front in FRONTS)for(const cover in COVERS)for(const pressure in PRESSURES)for(const dn of[1,3]){G.n=30;G.fd=26;G.dn=dn;setupDefense();G.dbluff=null;pickDefense({front,cover,pressure});tief([front,cover,pressure].join(" "))}
 for(let i=0;i<60;i++){G.n=30;G.fd=26;G.dn=1;do setupDefense();while(G.play!="pass");G.dbluff=null;pickDefense({front:"43",cover:"c1",pressure:"cb"});snap();
  const d=team(1).find(d=>d.rush&&d.pos!="DL"),x0=d.x,s=d.x<10.5?-1:1;let aus=0;ablaufen(l=>l[0],()=>{if(!d.eng&&!G.air&&!G.carrier&&G.phase=="live")aus=Math.max(aus,(d.x-x0)*s)});
  if(aus>.5)f.add(`Corner Blitz läuft ${(aus*2.5).toFixed(1)} Yards nach außen`)}
 for(const[dn,weg,soll]of[[1,10,"1. & 10"],[2,7.4,"2. & 7"],[3,9.2,"3. & Long (9)"],[3,6.4,"3. & 6"],[4,.3,"4. & Inches"],[4,.6,"4. & 1"]]){G.dn=dn;G.fd=20;G.n=20+weg/2.5;if(downText()!=soll)f.add(`${downText()} statt ${soll}`)}
 G.fd=0;G.dn=2;G.n=1;if(downText()!="2. & Goal")f.add(downText());
 return[...f].slice(0,12)});
console.log(fehler.join("\n")||"Stellung in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(fehler.length||err.length?1:0)})();
