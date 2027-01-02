// Messung: was beim Pass gegen jede Ansage passiert (Sack, Completion, INT, große Gewinne, Abwurfzeit). 1. und 10.
// Aufruf: node tests/messung/blitz.js [Spielzüge je Zeile] [Code vorher]
const{spiel}=require('../kern');(async()=>{const{b,p,err}=await spiel();if(process.argv[3])await p.evaluate(process.argv[3]);console.log(await p.evaluate(N=>{still();computerSpielt();const out=[];setMode("def");
 let c;const th=launch;launch=function(){c.wurf=G.t;c.weit=wurfweite(G.wind.p);return th()};
 const pool=PLAYS.filter(q=>[0,1,2,7,8,10].includes(q.form)&&q.type=="pass"&&q.cat!="Tiefer Pass");
 for(const[pressure,cover]of[["none","c3"],["none","c1"],["lb","c1"],["agap","c1"],["edge","c1"],["cb","c1"],["safety","c1"],["zblitz","c3"]]){
  startwert(5);const s={n:0,y:0,sack:0,komp:0,wurf:0,int:0,lauf:0,zehn:0,zwanzig:0,ky:0,t:0,weit:0,neg:0,druck:0,ly:0,inc:0,weg:0};
  for(let i=0;i<N;i++){G.teamO="falken";G.teamD="liga";G.dn=1;G.n=28;G.fd=24;G.nextOff=0;const alt=cpuPlay;cpuPlay=()=>pool[(i*7)%pool.length];setupDefense();cpuPlay=alt;pickDefense({front:[0,1,2].includes(pool[(i*7)%pool.length].form)?"43":"42",cover,pressure});snap();c={};const zahl=()=>team(0).reduce((a,q)=>a+(G.st[q.key]?.['Pässe komplett']||0),0),vor=zahl();ablaufen();
   const g=G.gain||0,a=G.ausgang,komp=zahl()>vor;s.n++;s.y+=g;if(g>=10)s.zehn++;if(g>=20)s.zwanzig++;if(g<0)s.neg++;
   if(a.sack)s.sack++;if(a.interception)s.int++;if(c.wurf){s.wurf++;s.t+=c.wurf;s.weit+=c.weit;if(komp){s.komp++;s.ky+=g}}else if(!a.sack){if(/wirft den Ball weg/.test(G.msg))s.weg++;else{s.lauf++;s.ly+=g}}if(c.wurf&&!komp&&!a.interception)s.inc++;if(G.hurried)s.druck++}
  const pc=(x,d=s.n)=>(100*x/Math.max(1,d)).toFixed(1).padStart(5);
  out.push(`${PRESSURES[pressure].name.padEnd(13)} ${COVERS[cover][0].padEnd(8)} Yds ${(s.y/s.n).toFixed(2).padStart(5)} | Sack ${pc(s.sack)} | gemerkter Druck ${pc(s.druck)} | geworfen ${pc(s.wurf)} komplett ${pc(s.komp,s.wurf)} INT ${pc(s.int,s.wurf)} Wurfweite ${(s.weit/s.wurf).toFixed(1)} nach Tick ${(s.t/s.wurf).toFixed(0)} | Yds/Fang ${(s.ky/s.komp).toFixed(1)} | 10+ ${pc(s.zehn)} 20+ ${pc(s.zwanzig)} | Verlust ${pc(s.neg)} | weggeworfen ${pc(s.weg)} | QB-Lauf ${pc(s.lauf)} mit ${(s.ly/s.lauf).toFixed(1)} Yds`)}
 return out.join("\n")},+process.argv[2]||2000),JSON.stringify(err.slice(0,3)));await b.close()})();
