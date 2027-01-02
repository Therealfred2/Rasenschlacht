// Messung zum Blickkegel: alle Passspielzüge gegen gemischte Deckungen, für schwache, mittlere und starke Pass Awareness des QB.
// Dazu, welcher Read angeworfen wird. Aufruf: node tests/messung/blick.js [Spielzüge je Zeile] [Code vorher]
const{spiel}=require('../kern');(async()=>{const{b,p,err}=await spiel();if(process.argv[3])await p.evaluate(process.argv[3]);console.log(await p.evaluate(([N,PAS])=>{still();computerSpielt();const out=[];setMode("def");
 let c;const th=launch;launch=function(){const{p,k}=G.wind;c.wurf=G.t;c.read=p.read||0;c.k=k;return th()};
 const pool=PLAYS.filter(q=>q.type=="pass");
 const LAGEN=[["c1","none"],["c2","none"],["c3","none"],["c4","none"],["c3","none"],["c1","lb"],["c3","zblitz"],["c1","edge"]];
 for(const pas of PAS)for(const art of["alle","Kurzer Pass","Mittlerer Pass","Tiefer Pass"]){
  const l=art=="alle"?pool:pool.filter(q=>q.cat==art);startwert(7);const s={n:0,y:0,sack:0,wurf:0,komp:0,int:0,k:0,reads:[0,0,0,0],ky:[0,0,0,0],rw:[0,0,0,0]};
  for(let i=0;i<N;i++){G.teamO="falken";G.teamD="liga";G.dn=1;G.n=28;G.fd=24;G.nextOff=0;const q=l[(i*7)%l.length],alt=cpuPlay;cpuPlay=()=>q;setupDefense();cpuPlay=alt;const[cover,pressure]=LAGEN[i%LAGEN.length];pickDefense({front:[0,1,2].includes(q.form)?"43":"42",cover,pressure});G.pl[0].a.pas=pas;snap();c={};const zahl=()=>team(0).reduce((a,q)=>a+(G.st[q.key]?.['Pässe komplett']||0),0),vor=zahl();ablaufen();
   const g=G.gain||0,komp=zahl()>vor;s.n++;s.y+=g;if(G.ausgang.sack)s.sack++;if(G.ausgang.interception)s.int++;if(c.wurf){s.wurf++;s.k+=c.k;if(komp)s.komp++;const r=Math.min(c.read,3);if(r){s.reads[r]++;s.ky[r]+=g;if(komp)s.rw[r]++}}}
  const pc=(x,d=s.n)=>(100*x/Math.max(1,d)).toFixed(1).padStart(5);
  out.push(`PA ${String(pas).padStart(2)} ${art.padEnd(14)} Yds ${(s.y/s.n).toFixed(2).padStart(5)} | Sack ${pc(s.sack)} | geworfen ${pc(s.wurf)} komplett ${pc(s.komp,s.wurf)} INT ${pc(s.int,s.wurf)} braucht ${(s.k/s.wurf).toFixed(2)}`+(s.reads[1]?` | Read 1/2/3+ ${[1,2,3].map(r=>pc(s.reads[r],s.wurf).trim()).join("/")} %, Yds ${[1,2,3].map(r=>(s.ky[r]/Math.max(1,s.reads[r])).toFixed(1)).join("/")}, komplett ${[1,2,3].map(r=>pc(s.rw[r],s.reads[r]).trim()).join("/")}`:""))}
 return out.join("\n")},[+process.argv[2]||2000,(process.argv[4]||"4,8,13").split(",").map(Number)]),JSON.stringify(err.slice(0,3)));await b.close()})();
