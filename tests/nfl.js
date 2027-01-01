// Wie nah ist die normale Paarung (Falken gegen Liga, 1. & 10) an echtem Football? Entscheidungen trifft die Computerlogik.
// Aufruf: node tests/nfl.js [Versuche je Spielzug] [Änderungen an B als JSON] [geduldig]
const {seite}=require('./helfer'),{messen}=require('./messen');
(async()=>{const N=+process.argv[2]||150,aenderung=process.argv[3]||'{}',geduld=!!process.argv[4],{b,p,err}=await seite();
const r=await p.evaluate(messen,{N,aenderung:JSON.parse(aenderung),geduld});
const pc=(a,b)=>(100*a/b).toFixed(1)+" %",f=v=>v.toFixed(1),{pass:alle,lauf,zonen}=r;
for(const[k,c]of Object.entries(r.cats))if(k!="Lauf")
 console.log(`${k.padEnd(14)} komplett ${pc(c.comp,c.att)}, Yds/Versuch ${f(c.yds/c.att)}, Sack ${pc(c.sack,c.n)}, INT ${pc(c.int,c.att)}, QB läuft ${pc(c.scramble,c.n)}`);
console.log(`PASS gesamt    komplett ${pc(alle.comp,alle.att)} (NFL ~64), Yds/Versuch ${f(alle.yds/alle.att)} (~7,0), Sack ${pc(alle.sack,alle.n)} (~7), INT ${pc(alle.int,alle.att)} (~2,3), QB läuft ${pc(alle.scramble,alle.n)} (~6)`);
console.log(`LAUF           Yards ${f(lauf.y/lauf.n)} (~4,3), <=0 ${pc(lauf.null,lauf.n)} (~18), 10+ ${pc(lauf.lang,lauf.n)} (~11)`);
const tiefe=zonen.kurz[0]+zonen.mittel[0]+zonen.tief[0];
console.log("Nach Weite     "+Object.entries(zonen).map(([k,[a,c]])=>`${k} ${pc(c,a)} (${a})`).join(", ")+" (NFL ~72 / ~58 / ~38), tief sind "+pc(zonen.tief[0],tiefe)+" der Würfe (NFL ~12 %)");
console.log("Hänger",r.haenger,JSON.stringify(err.slice(0,3)));await b.close();process.exit(err.length||r.haenger?1:0)})();
