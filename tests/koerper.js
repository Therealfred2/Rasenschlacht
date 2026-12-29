// Hat jeder Spieler Größe und Gewicht? Wie wirkt die Wucht bei den Tackles? Aufruf: node tests/koerper.js [Versuche]
const {seite}=require('./helfer');
(async()=>{const N=+process.argv[2]||40,{b,p,err}=await seite();
const out=await p.evaluate(N=>{still();startwert(8);
 const fehlt=[...Object.keys(OFFP),...Object.keys(DEFP)].filter(id=>!BODY[id]),w=[],mehr=[],org=tackle;
 window.tackle=(d,c,...r)=>{const m=wucht(c)-wucht(d);w.push(wucht(c));mehr.push(m);return org(d,c,...r)};
 for(const pl of PLAYS)for(let k=0;k<N;k++){newGame();setup();choose(pl.id);lineUp();snap();ablaufen();}
 const s=a=>[.1,.5,.9].map(q=>[...a].sort((x,y)=>x-y)[a.length*q|0].toFixed(1)).join(" / ");
 return{fehlt,tackles:w.length,wucht:s(w),unterschied:s(mehr)}},N);
console.log("Ohne Werte:",JSON.stringify(out.fehlt),"| Tackles",out.tackles,"| Wucht Läufer",out.wucht,"| Läufer minus Verteidiger",out.unterschied,JSON.stringify(err.slice(0,3)));await b.close();process.exit(err.length||out.fehlt.length?1:0)})();
