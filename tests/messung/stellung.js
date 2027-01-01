// Messung: Wie tief stehen die Linebacker vor dem Snap (Yards hinter der Line)?
// Aufruf: node tests/messung/stellung.js [Seite] [Versuche je Spielzug]
const {seite}=require('../helfer');
(async()=>{const{b,p,err}=await seite(process.argv[2]||'index.html');
console.log((await p.evaluate(N=>{still();startwert(5);const g={};
 const merke=k=>{for(const d of team(1))if(d.pos=="LB"&&!d.rush){const e=g[k]||=[];e.push(yd(losY()-d.y))}};
 for(let i=0;i<N;i++)for(const pl of PLAYS){newGame();setup();choose(pl.id);lineUp();merke("Computer "+G.look)}
 setMode("def");for(let i=0;i<N*10;i++)for(const front in FRONTS)for(const cover in COVERS){G.n=30;G.fd=26;G.dn=1;setupDefense();G.dbluff=null;pickDefense({front,cover,pressure:"none"});merke("Ansage "+COVERS[cover][0])}
 return Object.entries(g).map(([k,e])=>{e.sort((a,b)=>a-b);const q=x=>e[x*(e.length-1)|0].toFixed(1);return`${k.padEnd(22)} n=${String(e.length).padEnd(6)} Mittel ${(e.reduce((a,b)=>a+b)/e.length).toFixed(1)}  Median ${q(.5)}  größte Tiefe ${q(1)}  tiefer als 7 Yards ${(e.filter(x=>x>7).length/e.length*100).toFixed(0)} %`}).join("\n")},+process.argv[3]||4)),JSON.stringify(err.slice(0,3)));await b.close()})();
