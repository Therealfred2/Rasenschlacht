// Messung: Jedes Playbook gegen jedes andere, mit gleich starken Spielern. Ganze Drives, beide Seiten spielt der Computer.
// Aufruf: node tests/messung/playbooks.js [Seite] [Spielzüge je Paarung]
const {seite}=require('../helfer');
(async()=>{const{b,p,err}=await seite(process.argv[2]||'index.html');
console.log(await p.evaluate(N=>{still();computerSpielt();const K=Object.keys(PLAYBOOKS),neu=()=>({n:0,y:0,fd:0,dr:0}),off={},def={},eigen={},eigenD={};let wer,gegen;startwert(5);setMode("def");
 for(const o of K)for(const d of K){buchWahl.off=o;buchWahl.def=d;let dn=1,rest=10,n=30;for(let i=0;i<N;i++){
   G.dn=dn;G.n=n;G.fd=Math.max(0,n-rest/2.5);G.nextOff=0;setupDefense();const pl=playById(G.pid),front=cpuFront(PLAYBOOKS[d]);
   const q=CALL_SPEC[pickCall()];G.dbluff=null;pickDefense({front,cover:q.cover=="man"?"c1":q.cover,pressure:q.pressure||"none"});snap();ablaufen();const y=G.gain||0,weg=G.ausgang.interception||G.ausgang.fumble;
   const l=[off[o]||=neu(),def[d]||=neu()];if(pl.form==PLAYBOOKS[o].off.at(-1))l.push(eigen[o]||=neu());if(front==PLAYBOOKS[d].def.at(-1))l.push(eigenD[d]||=neu());
   const neuFd=y>=rest;for(const z of l){z.n++;z.y+=y;if(neuFd)z.fd++;if(dn==1&&rest==10)z.dr++}
   if(weg||G.ausgang.td||n-y/2.5<2){dn=1;rest=10;n=30}else if(neuFd){dn=1;rest=10;n-=y/2.5}else if(++dn>4){dn=1;rest=10;n=30}else{rest-=y;n-=y/2.5;if(n>38){dn=1;rest=10;n=30}}}}
 const z=(k,g)=>g?`${(g.y/g.n).toFixed(1)} Yards, First Down ${(g.fd/g.n*100).toFixed(0)} %`:"–";
 return["Playbook        Offense gesamt                 davon eigene Formation         | Defense gesamt (zugelassen)   davon eigene Front",...K.map(k=>PLAYBOOKS[k].name.padEnd(15)+z(k,off[k]).padEnd(31)+(z(k,eigen[k])+" n="+(eigen[k]?.n||0)).padEnd(38)+"| "+z(k,def[k]).padEnd(30)+z(k,eigenD[k])+" n="+(eigenD[k]?.n||0))].join("\n")},+process.argv[3]||120),JSON.stringify(err.slice(0,3)));await b.close()})();
