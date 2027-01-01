// Prüft den Kader: 43 Spieler, Returner, Ersatz-QB und eigene Spieler einer Einheit.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();startwert(3);const f=[];
 const ids=[...Object.keys(OFFP).filter(k=>!/^[PK]\d/.test(k)),...Object.keys(DEFP)];
 if(ids.length+2!=43)f.push("Kader "+(ids.length+2));
 for(const id of ids)if(!BODY[id])f.push("ohne Körper "+id);
 const nr=ids.map(id=>(OFFP[id]||DEFP[id]).nr);const doppelt=nr.filter((n,i)=>nr.indexOf(n)!=i);
 // Returns: in jeder Aufstellung ein Receiver oder DB, der nicht schon auf dem Feld steht
 const returner=[];
 for(const front of Object.keys(FRONTS_ST)){Object.assign(stSetup,{role:"return",front});setMode("st");
  const r=G.pl.find(q=>q.id=="RET"),k=G.pl.map(q=>q.key);returner.push(front+": "+r.name);
  if(!/^[01](WR|DB)/.test(r.key)||new Set(k).size!=k.length||G.pl.length!=22)f.push("Returner "+front+" "+r.key)}
 // Ersatz-QB springt ein
 const side=0;
 const bank=BANK[side].QB;if(bank?.[0]!="QB2")f.push("kein Ersatz-QB");
 // eigene Spieler: die Einheit bringt ihren QB mit, die andere bleibt beim Grundkader
 TEAMS_O.probe={name:"Probe",kicker:"K1",punter:"P1",mod:{},kader:{QB:{...OFFP.QB,name:"Eigen",nr:1,body:[200,120]}}};
 setMode("off");G.teamO="probe";setup();const q=G.pl.find(q=>q.id=="QB");
 if(q.name!="Eigen"||q.gewicht!=120||G.pl.find(q=>q.id=="RB").name!=OFFP.RB.name)f.push("eigener Spieler "+q.name);
 return{f,doppelt,returner}});
console.log(out.returner.join(", "));if(out.doppelt.length)console.log("Nummern doppelt:",out.doppelt.join(" "));
console.log(out.f.length?"Fehler: "+out.f.join("; "):"Kader in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.f.length||err.length?1:0)})();
