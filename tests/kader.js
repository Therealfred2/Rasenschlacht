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
 // Freie Aufteilung: die Kader der acht Teams, gegen alle Formationen und Fronts; niemand doppelt, niemand aus dem Grundkader
 const A={falken:[2,3,1,3,7,7,6,5,7],amt:[2,2,1,3,6,7,7,5,8],gold:[3,2,1,2,7,7,6,5,8],jaeger:[2,3,1,2,5,8,7,7,6],mauer:[2,2,1,3,5,7,8,6,7],rammer:[2,2,2,4,5,7,6,5,8],schatten:[2,2,1,3,6,7,6,4,10],sturm:[2,2,1,2,8,7,6,5,8]};
 const fremd=new Set([...Object.values(OFFP),...Object.values(DEFP)].map(q=>q.a));computerSpielt();
 for(const[t,z]of Object.entries(A)){
  const plaetze=aufteilen(Object.fromEntries(["QB","RB","FB","TE","WR","OL","DL","LB","DB"].map((k,i)=>[k,z[i]]))),soll=(ok,was)=>{if(!ok)f.push(t+": "+was)};
  soll(plaetze.length==43,"Summe "+plaetze.length);teamErzeugen("bau",t,ligaGrade(rnd,plaetze),rnd,plaetze);
  // als Tabelle speichern und laden
  const g=teamAnmelden(teamText("bau","bau",t)),k="eigen:"+t;soll(g.frei&&Object.keys(g.kader).length==43&&!g.fehlen.length,"Tabelle unvollständig");
  const a=TEAMS_D.bau.kader.LB2,c=g.kader.LB2;soll(JSON.stringify([a.a,a.skills,a.body,a.laufbahn.grad,a.laufbahn.typ,a.laufbahn.pos,a.laufbahn.volk,a.laufbahn.talent])==JSON.stringify([c.a,c.skills,c.body,c.laufbahn.grad,c.laufbahn.typ,c.laufbahn.pos,c.laufbahn.volk,c.laufbahn.talent]),"Laufbahn geht verloren");
  for(const s of["DB3","DB1"])soll(g.kader[s].laufbahn.pos==TEAMS_D.bau.kader[s].laufbahn.pos,"Cornerback und Safety verwechselt");
  soll(TEAMS_O[k].grad&&Math.abs(TEAMS_O[k].grad-TEAMS_O.bau.grad)<1e-9,"Teamgrad fehlt");
  const namen=new Set(Object.values(g.kader).map(q=>q.name)),pruefe=was=>{for(const s of[0,1]){const l=G.pl.filter(q=>q.side==s);soll(l.length==11&&new Set(l.map(q=>q.key)).size==11,was+": doppelt oder zu wenige");soll(l.every(q=>namen.has(q.name)),was+": Fremder im Team: "+l.filter(q=>!namen.has(q.name)).map(q=>q.id+" "+q.name));soll(l.every(q=>Object.values(q.a).every(isFinite)&&isFinite(q.gewicht+q.sp)),was+": Werte fehlen")}};
  setMode("off");G.teamO=G.teamD=k;
  for(let i=0;i<FORM[0].length;i++){newGame();choose(PLAYS.find(q=>q.form==i).id);lineUp();pruefe(FORM[0][i][0])}
  setMode("def");G.teamO=G.teamD=k;for(const front in FRONTS){setupDefense();pickDefense({front,cover:"c3",pressure:"none"});pruefe(FRONTS[front].name)}
  for(const role of["punt","return"]){Object.assign(stSetup,{role});setMode("st");G.teamO=G.teamD=k;newPunt();pruefe("Punt")}
  // ein ganzes Spiel mit Auswechslungen; die Bank nutzt auch die zusätzlichen Plätze
  Object.assign(spielSetup,{myO:k,myD:k,cpuO:k,cpuD:k});setMode("game");kickoffGame();let i=0;const dabei=new Set;
  while(G.phase!="over"&&i++<1500){if(G.phase=="pre"){if(G.kickingOff)kickoff();else if(G.kicking)snapFg(false);else if(G.punting)snapPunt(false);else{if(G.poss=="h"){choose(cpuPlay().id);lineUp()}pruefe("Spiel");snap()}for(const q of G.pl)dabei.add(q.key.slice(1).split("|")[0]);ablaufen(x=>x[0])}else{$("ctl").innerHTML="";knoepfe();document.querySelector("#ctl .btn").click()}}
  soll(G.phase=="over","Spiel hängt");if(t=="schatten")soll(dabei.has("DB9")||dabei.has("DB10"),"zusätzliche DBs spielen nie");if(t=="sturm")soll(dabei.has("WR7")||dabei.has("WR8"),"zusätzliche WRs spielen nie");
  setMode("off");teamLoeschen(t)}
 f.splice(12);
 // zu viele oder zu wenige
 for(const[z,wort]of[[[2,3,1,3,7,7,6,5,8],"erlaubt sind 43"],[[2,3,1,3,7,11,6,2,6],"Zu wenige LB"]]){const pl=aufteilen(Object.fromEntries(["QB","RB","FB","TE","WR","OL","DL","LB","DB"].map((k,i)=>[k,z[i]])));teamErzeugen("bau","b",5,rnd,pl);try{teamLesen(teamText("bau","bau","b"));f.push("kein Fehler: "+wort)}catch(e){if(!e.message.includes(wort))f.push(wort+" -> "+e.message)}}
 return{f,doppelt,returner}});
console.log(out.returner.join(", "));if(out.doppelt.length)console.log("Nummern doppelt:",out.doppelt.join(" "));
console.log(out.f.length?"Fehler: "+out.f.join("; "):"Kader in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.f.length||err.length?1:0)})();
