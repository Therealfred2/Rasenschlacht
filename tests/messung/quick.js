// Messung: Quick Release Stufe 0 bis 3 über alle Passspielzüge. Aufruf: node tests/messung/quick.js . [Versuche] [Stufe] [Werte als JSON]
const {seite}=require('../helfer');
(async()=>{const{b,p,err}=await seite();
console.log(await p.evaluate(([N,L,T])=>{still();if(T)Object.assign(B.wirkung.quick,JSON.parse(T));computerSpielt();const g={n:0,y:0,fd:0,sack:0,aus:0,int:0,komp:0,abg:0,wuerfe:0,hol:0};
 const th=window.throwTo;window.throwTo=function(q,k){const r=th(q,k);if(G.wind){g.wuerfe++;g.hol+=G.wind.left}return r};
 PLAYS.filter(pl=>pl.type=="pass").forEach(pl=>{const h=[...pl.id].reduce((a,x)=>a*31+x.charCodeAt(0)|0,7)>>>0;for(let i=0;i<N;i++){startwert(h%100000+i);newGame();setup();choose(pl.id);lineUp();
   const qb=G.pl[0];qb.skills={...qb.skills,quick:L};snap();if(!ablaufen(x=>x[0]))continue;
   g.n++;g.y+=G.gain||0;const a=G.ausgang;if(a.first||a.td)g.fd++;if(a.sack){g.sack++;if(G.wind)g.aus++}if(a.interception)g.int++;
   if(G.pl.some(q=>G.st[q.key]?.["Pässe komplett"]))g.komp++;if(G.pl.some(q=>G.st[q.key]?.["Abgewehrt"]))g.abg++}});
 const pc=x=>(x/g.n*100).toFixed(2)+"%";
 return`Stufe ${L}: n=${g.n} Ausholen ${(g.hol/g.wuerfe).toFixed(2)} Ticks | Yds ${(g.y/g.n).toFixed(2)} First/TD ${pc(g.fd)} komplett ${pc(g.komp)} Sack ${pc(g.sack)} davon beim Ausholen ${pc(g.aus)} INT ${pc(g.int)} abgewehrt ${pc(g.abg)}`},[+process.argv[3]||150,+process.argv[4]||0,process.argv[5]||""]),JSON.stringify(err.slice(0,3)));await b.close()})();
