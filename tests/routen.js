// Routen: kein Receiver läuft nach einem Cut weit zurück (Wegpunkte sind relativ zum Start, nicht zum letzten Punkt).
const {spiel}=require('./kern');
(async()=>{const {b,p,err}=await spiel();
const f=await p.evaluate(()=>{const f=[];
 for(const [name,r] of Object.entries(ROUTES))if(r&&name!="Chip")for(const d of [-1,1]){let tief=0;
  for(const [,y] of r(d)){if(y-tief>2)f.push(`${name} läuft ${(y-tief)*2.5} Yards zurück`);tief=Math.min(tief,y)}}
 return [...new Set(f)]});
console.log(f.length||err.length?"FEHLER "+f.concat(err).join("; "):"Routen in Ordnung");await b.close();process.exit(f.length||err.length?1:0)})();
