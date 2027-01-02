// Messung: Pass Protection gegen vier Rusher, je Beweglichkeit der O-Line und Art des Rush. Ohne Wurf, der QB bleibt in der Pocket.
// Zahl: Anteil der Spielzüge, in denen bis Takt 25 ein freier Rusher auf 1,5 Felder am QB ist, dahinter wie viele davon außen herum kamen.
// Aufruf: node tests/messung/protection.js [Durchgänge] [Code vorher]
const{spiel}=require('../kern');(async()=>{const{b,p,err}=await spiel();if(process.argv[3])await p.evaluate(process.argv[3]);
console.log(await p.evaluate(N=>{still();computerSpielt();setMode("def");const out=[],pm=pickMove;
 for(const move of["speed","bull","inside","gemischt"]){const z=[];for(const[name,w]of[["steif",2],["mittel",5],["wendig",8]]){let da=0,aussen=0;startwert(7);pickMove=(d,n)=>move=="gemischt"?pm(d,n):move=="speed"&&!d.edge?"bull":move;
  for(let i=0;i<N;i++){const pl=PLAYS.find(q=>q.id=="7.verts"),alt=cpuPlay;G.nextOff=0;G.n=32;G.fd=28;G.dn=1;cpuPlay=()=>pl;setupDefense();cpuPlay=alt;pickDefense({front:"42",cover:"c4",pressure:"none",spiegel:false});
   for(const o of team(0))if(o.pos=="OL")o.a.agi=o.a.fus=w;snap();let t=0;
   while(G.t<25&&G.phase=="live"){G.t++;jederZug(q=>(q.side?defense:offense)(q),3);for(const o of team(0))if(o.eng)drive(o);for(const o of team(0))if(o.eng&&G.t>=o.next)contest(o);for(const q of G.pl)rutschen(q);messeTempo();
    const d=team(1).find(d=>d.rush&&free(d)&&dist(d,G.pl[0])<1.5);if(d){da++;if(d.edge)aussen++;break}}}
  z.push(`${name} ${(100*da/N).toFixed(0).padStart(3)} % (Edge ${(100*aussen/N).toFixed(0).padStart(2)})`)}out.push(move.padEnd(10)+z.join("   "))}
 pickMove=pm;return out.join("\n")},+process.argv[2]||300),JSON.stringify(err.slice(0,2)));await b.close()})();
