// Abzeichen am Helm: nur was zur Lage passt, und ohne den Call der Gegenseite zu verraten.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 const auf=type=>{startwert(3);newGame();setup();choose(PLAYS.find(x=>x.type==type).id);lineUp()};
 const alle=()=>Object.keys(SKILL).filter(k=>!LAGE[k]),liste=q=>{q.skills=Object.fromEntries(alle().map(k=>[k,1]));return abzeichenListe(q)};
 auf("pass");const qb=G.pl[0],ol=team(0).find(q=>q.pos=="OL"),db=team(1).find(q=>!["DL","LB"].includes(q.pos));
 soll(liste(qb).includes("onrun")&&!liste(qb).includes("juke"),"QB beim Pass");
 soll(liste(ol).includes("anchor")&&!liste(ol).includes("drive"),"Line beim Pass");
 soll(liste(db).includes("swat")&&!liste(db).includes("rip"),"DB beim Pass");
 auf("run");const rb=team(0).find(q=>q.pos=="RB"||q.pos=="FB"),linie=team(0).find(q=>q.pos=="OL");
 soll(liste(G.pl[0]).length==0,"QB beim Lauf");
 soll(liste(rb).includes("juke")&&!liste(rb).includes("drive"),"Läufer");
 soll(liste(linie).includes("drive")&&!liste(linie).includes("anchor"),"Line beim Lauf");
 // du spielst Defense: die Zeichen der Offense hängen nicht am Spielzug
 G.mode="def";const zeigen=type=>{auf(type);G.mode="def";return liste(team(0).find(q=>q.pos=="OL")).join()};
 soll(zeigen("run")==zeigen("pass"),"Zeichen verraten den Spielzug");
 G.mode="off";auf("pass");snap();soll(liste(G.pl[0]).length==0,"Abzeichen während des Laufens");
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Abzeichen in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
