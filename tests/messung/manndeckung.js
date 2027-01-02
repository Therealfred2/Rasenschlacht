// Messung: woher Yards und Verluste gegen Cover 1 und Cover 3 ohne Blitz kommen, je Route des Ziels. 1. und 10.
// Aufruf: node tests/messung/manndeckung.js [Spielzüge je Zeile] [Code vorher]
const{spiel}=require('../kern');(async()=>{const{b,p,err}=await spiel();if(process.argv[3])await p.evaluate(process.argv[3]);console.log(await p.evaluate(N=>{still();computerSpielt();const out=[];setMode("def");
 let c;const th=launch;launch=function(){const{p,k}=G.wind;c.ziel=p;c.route=p.routeName||p.route;c.pos=p.pos;c.wurfTiefe=(G.los-p.y)*2.5;c.k=k;const d=nearest(p,team(1).filter(free));c.frei=d?dist(p,d):9;return th()};
 const pool=PLAYS.filter(q=>[0,1,2,7,8,10].includes(q.form)&&q.type=="pass"&&q.cat!="Tiefer Pass");
 for(const[cover]of[["c1"],["c3"]]){startwert(5);const R={};let all=0,n=0;
  for(let i=0;i<N;i++){G.teamO="falken";G.teamD="liga";G.dn=1;G.n=28;G.fd=24;G.nextOff=0;const q=pool[(i*7)%pool.length],alt=cpuPlay;cpuPlay=()=>q;setupDefense();cpuPlay=alt;pickDefense({front:q.form<3?"43":"42",cover,pressure:"none"});snap();c={};const zahl=()=>team(0).reduce((a,q)=>a+(G.st[q.key]?.['Pässe komplett']||0),0),vor=zahl();ablaufen();
   const g=G.gain||0,komp=zahl()>vor;n++;all+=g;
   const key=c.ziel?`${c.pos} ${c.wurfTiefe<0?"hinter Line":c.wurfTiefe<5?"0-5":c.wurfTiefe<12?"5-12":"12+"}`:G.ausgang.sack?"Sack":"Lauf/Abwurf";
   const r=R[key]??={n:0,w:0,k:0,y:0,neg:0,frei:0,kk:0,sum:0};r.n++;r.sum+=g;if(g<0)r.neg++;if(c.ziel){r.w++;r.frei+=c.frei;r.kk+=c.k;if(komp){r.k++;r.y+=g}}}
  out.push(`${cover}: ${(all/n).toFixed(2)} Yds je Spielzug`);
  for(const[key,r]of Object.entries(R).sort((a,b)=>b[1].n-a[1].n))out.push(`  ${key.padEnd(16)} Anteil ${(100*r.n/n).toFixed(1).padStart(5)} % | Beitrag ${(r.sum/n).toFixed(2).padStart(6)} | komplett ${(100*r.k/Math.max(1,r.w)).toFixed(0).padStart(3)} % | Yds/Fang ${(r.y/Math.max(1,r.k)).toFixed(1).padStart(5)} | Verlust ${(100*r.neg/r.n).toFixed(0).padStart(3)} % | Abstand ${(r.frei/Math.max(1,r.w)).toFixed(1)} braucht ${(r.kk/Math.max(1,r.w)).toFixed(1)}`)}
 return out.join("\n")},+process.argv[2]||2000),JSON.stringify(err.slice(0,3)));await b.close()})();
