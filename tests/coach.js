// Passen die Vorschläge des Coaches zur Lage, und wechseln sie? Aufruf: node tests/coach.js
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));
const out=await p.evaluate(()=>{window.setInterval=()=>1;window.clearInterval=()=>{};window.render=()=>{};
 setMode("off");setup();
 const zeilen=[],fehler=[],lagen=[["1. & 10",1,26,22],["3. & 1",3,26,25.6],["3. & 15",3,26,20],["2. & 5",2,26,24],["Goal Line",2,1.5,0],["eigene Endzone",1,37,33]];
 for(const[name,dn,n,fd]of lagen){Object.assign(G,{dn,n,fd});const arten={},plays=new Set();
  for(coachZug=0;coachZug<200;coachZug++){const ids=coachOffense(()=>true);if(new Set(ids).size!=3)fehler.push(name+": keine drei Vorschläge");
   for(const id of ids){const pl=playById(id);plays.add(id);arten[pl.cat]=(arten[pl.cat]||0)+1}
   if(JSON.stringify(ids)!=JSON.stringify(coachOffense(()=>true)))fehler.push(name+": springt beim Neuzeichnen")}
  zeilen.push(`${name.padEnd(15)} ${CATS.map(c=>c+" "+Math.round((arten[c]||0)/6)+"%").join(", ")} | ${plays.size} verschiedene Spielzüge`);
  if((name=="Goal Line"||name=="eigene Endzone")&&arten["Tiefer Pass"])fehler.push(name+": tiefer Pass vorgeschlagen");
  if(name=="3. & 15"&&[...plays].some(id=>playById(id).type!="pass"&&!playById(id).draw))fehler.push(name+": Lauf außer Draw vorgeschlagen")}
 // lernt er? Nach zehn gelungenen Läufen und zehn verunglückten Pässen mehr Läufe, und umgekehrt
 Object.assign(G,{dn:1,n:26,fd:22});
 const anteil=()=>{let l=0;for(coachZug=0;coachZug<400;coachZug++)for(const id of coachOffense(()=>true))if(playById(id).cat=="Lauf")l++;return Math.round(l/12)};
 const lernen=(lauf,pass)=>{coachVergessen();for(let i=0;i<10;i++)for(const[id,y]of[["0.zone",lauf],["7.slant",pass]]){G.playdef=playById(id);coachMerke(y)}return anteil()};
 const gut=lernen(9,0),schlecht=lernen(0,9);coachVergessen();const neutral=anteil();
 zeilen.push(`Läufe 1. & 10: nach gutem Laufspiel ${gut} %, ohne Verlauf ${neutral} %, nach gutem Passspiel ${schlecht} %`);
 if(!(gut>neutral&&neutral>schlecht))fehler.push("lernt nicht");
 for(const[o,d]of[["falken","liga"],["rammer","liga"],["sturm","liga"],["falken","mauer"],["falken","jaeger"],["falken","schatten"]]){G.teamO=o;G.teamD=d;zeilen.push(`${o} gegen ${d}: ${lage().text}`)}
 G.teamO="falken";G.teamD="liga";
 setMode("def");
 for(const[name,dn,n,fd]of lagen){Object.assign(G,{dn,n,fd});const s=new Set();
  for(coachZug=0;coachZug<200;coachZug++)for(const v of coachDefense()){s.add(v.join("|"));if(!FRONTS[v[0]]||!COVERS[v[1]]||!PRESSURES[v[2]])fehler.push("unbekannt "+v)}
  zeilen.push(`Defense ${name.padEnd(15)} ${s.size} verschiedene Calls`)}
 return{zeilen,fehler:[...new Set(fehler)]}});
console.log(out.zeilen.join("\n"));console.log("Fehler",JSON.stringify(out.fehler),JSON.stringify(err.slice(0,3)));await b.close();process.exit(err.length||out.fehler.length?1:0)})();
