// Die Offense-Spezialität der Amtsschimmel (Flexbone) fehlt noch, siehe Issue #32.
// Playbooks: Formationen und Fronts sind vollständig, jedes Team hat eine eigene, Computer und Coach halten sich ans Buch.
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const fehler=await p.evaluate(()=>{still();computerSpielt();startwert(21);const f=new Set,soll=(ok,t)=>{if(!ok)f.add(t)};
 FORM[0].forEach(([name,l],i)=>{const ids=l.map(x=>x[0]);soll(ids.length==11&&new Set(ids).size==11,name+": nicht elf Spieler");soll(ids.every(x=>OFFP[x]),name+": unbekannter Spieler");
  soll(l.every((a,j)=>l.every((c,k)=>k<=j||Math.hypot(a[1]-c[1],a[2]-c[2])>=.9)),name+": Spieler stehen aufeinander");soll(l.filter(x=>x[1]==0).length>=7,name+": weniger als sieben an der Line");
  const arten=new Set(PLAYS.filter(q=>q.form==i).map(q=>q.cat));soll(arten.size>=3,name+": zu wenig Auswahl")});
 for(const[k,v]of Object.entries(FRONTS)){const ids=v.list.map(x=>x[0]);soll(ids.length==11&&new Set(ids).size==11&&ids.every(x=>DEFP[x]),v.name+": nicht elf Spieler");soll(LEICHT.includes(k)!=SCHWER.includes(k),v.name+": nicht eingeordnet")}
 const B=Object.entries(PLAYBOOKS);
 for(const[k,v]of B){soll(v.off.length>=6&&v.off.length<=8&&v.off.some(weiteForm)&&v.def.length>=6,k+": Umfang");soll(v.def.every(x=>FRONTS[x])&&v.off.every(x=>FORM[0][x]),k+": unbekannt");
  for(const s of k=="amt"?["def"]:["off","def"]){const e=v[s][v[s].length-1];soll(B.every(([q,w])=>q==k||!w[s].includes(e)),k+": Spezialität steht auch in einem anderen Buch")}
  soll(v.def.includes("goal")&&v.def.some(x=>LEICHT.includes(x)&&x!="prev"),k+": Defense ohne Antwort")
  // Mensch in der Offense, Computer in der Defense
  buchWahl.off=buchWahl.def=k;newGame();soll(v.off.includes(playById(G.pid).form),k+": Startformation");soll(formenListe().length==v.off.length,k+": Liste");
  const namen=new Set(v.def.map(x=>FRONTS[x].name));
  for(let i=0;i<60;i++){setup();choose(PLAYS.filter(q=>v.off.includes(q.form))[i*7%PLAYS.filter(q=>v.off.includes(q.form)).length].id);lineUp();const n=$("msg").textContent.match(/Defense: (.*?)\. Snap/)?.[1];soll(namen.has(n),k+": Computer stellt "+n);soll(team(1).length==11,k+": Defense unvollständig");snap();soll(ablaufen(),k+": hängt")}
  for(const[dn,weg]of[[1,10],[3,1],[3,12]]){G.phase="pre";G.set=false;G.dn=dn;G.n=20;G.fd=20-weg/2.5;setup();for(const c of coachDefense())soll(v.def.includes(c[0]),k+": Coach schlägt "+c[0]+" vor")}
  setMode("def");for(let i=0;i<60;i++){G.n=30;G.fd=26;G.dn=1+i%3;setupDefense();soll(v.off.includes(playById(G.pid).form),k+": Computer spielt fremde Formation");soll(v.def.includes(G.dsel.front),k+": fremde Front");snap();soll(ablaufen(),k+": hängt (Defense)")}}
 buchWahl.off=buchWahl.def="team";setMode("off");G.teamO="falken";G.teamD="liga";newGame();soll(formenListe().length==FORM[0].length,"ohne Buch nicht alles");
 setMode("def");G.teamO="rammer";G.teamD="schatten";for(let i=0;i<40;i++){setupDefense();soll(PLAYBOOKS.rammer.off.includes(playById(G.pid).form),"Rammböcke spielen ihr Buch nicht")}
 return[...f].slice(0,15)});
console.log(fehler.join("\n")||"Playbooks in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(fehler.length||err.length?1:0)})();
