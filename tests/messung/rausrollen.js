// Messung: Rausrollen und On the Run. Aufruf: node tests/messung/rausrollen.js . [Versuche] [nie|cpu|immer] [Stufe] [Werte als JSON]
const {seite}=require('../helfer');
(async()=>{const{b,p,err}=await seite();
console.log(await p.evaluate(([N,art,L,T])=>{still();computerSpielt();if(T)Object.assign(B.lauf,JSON.parse(T));const g={n:0,y:0,fd:0,sack:0,int:0,komp:0,roll:0,lauf:0};
 if(art=="nie")B.cpuQb.rollen=99;
 const cp=window.cpuPass;if(art=="immer")window.cpuPass=function(l,last,pr){if(!G.pl[0].roll&&!G.playdef.screen)return rollAus(rollSeite());return cp(l,last,pr)};
 PLAYS.filter(pl=>pl.type=="pass").forEach(pl=>{const h=[...pl.id].reduce((a,x)=>a*31+x.charCodeAt(0)|0,7)>>>0;for(let i=0;i<N;i++){startwert(h%100000+i);newGame();setup();choose(pl.id);lineUp();
   const qb=G.pl[0];qb.skills={...qb.skills,onrun:L};snap();if(!ablaufen(x=>x[0]))continue;
   g.n++;g.y+=G.gain||0;const a=G.ausgang;if(a.first||a.td)g.fd++;if(a.sack)g.sack++;if(a.interception)g.int++;
   if(G.pl.some(q=>G.st[q.key]?.["Pässe komplett"]))g.komp++;if(G.pl[0].roll)g.roll++;if(G.carrier==G.pl[0])g.lauf++}});
 const pc=x=>(x/g.n*100).toFixed(2)+"%";
 return`${art} Stufe ${L}: n=${g.n} Yds ${(g.y/g.n).toFixed(2)} First/TD ${pc(g.fd)} komplett ${pc(g.komp)} Sack ${pc(g.sack)} INT ${pc(g.int)} rausgerollt ${pc(g.roll)} QB läuft ${pc(g.lauf)}`},[+process.argv[3]||100,process.argv[4]||"cpu",+process.argv[5]||0,process.argv[6]||""]),JSON.stringify(err.slice(0,3)));await b.close()})();
