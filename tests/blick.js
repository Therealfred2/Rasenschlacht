// Blickkegel und Progression: Reihenfolge der Reads, Weiterschauen, Aufschlag außerhalb des Kegels, Screen, Anzeige.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 // jeder Passspielzug hat Reads, und jeder Eintrag passt zu einem Konzept
 for(const[k,c]of Object.entries(CONCEPTS))if(c.type=="pass")soll(READS[k],"keine Reads: "+k);
 const spiel=(concept,pas=8)=>{startwert(4);newGame();const pl=PLAYS.find(q=>q.concept==concept&&q.form==(concept=="smash"?7:PLAYS.find(x=>x.concept==concept).form));G.dcall="c3";choose(pl.id);G.pl[0].a.pas=pas;lineUp();G.pl[0].a.pas=pas;snap();return pl};
 spiel("smash");soll(G.reads.length>=3&&G.reads.every((p,i)=>p.read==i+1),"Reads nicht nummeriert");soll(G.reads[0].id=="WR3","Smash: erster Read ist "+G.reads[0].id);
 G.t=0;soll(aktuellerRead()==G.reads[0],"vor der ersten Frage nicht Read 1");
 G.t=G.playdef.first+leseDauer(G.pl[0]);soll(aktuellerRead()==G.reads[1],"er geht nicht zu Read 2");
 G.t=500;soll(aktuellerRead()==G.reads.at(-1),"er bleibt nicht beim letzten");
 soll(leseDauer({a:{pas:13}})<leseDauer({a:{pas:4}}),"Tempo hängt nicht an der Pass Awareness");
 soll(kegelHalb({a:{pas:1}})==25&&kegelHalb({a:{pas:15}})==55,"Kegelbreite");
 G.t=0;const qb=G.pl[0],z=aktuellerRead(),w=Math.atan2(z.y-qb.y,z.x-qb.x),bei=g=>({x:qb.x+Math.cos(w+g*Math.PI/180)*8,y:qb.y+Math.sin(w+g*Math.PI/180)*8});
 const halb=kegelHalb(qb);
 soll(blickAbzug(z)==-B.blick.frei,"aktueller Read nicht leichter");soll(blickAbzug(bei(halb-5))==0,"im Kegel Aufschlag");
 soll(blickAbzug(bei(halb+10))==B.blick.randMalus,"am Rand");soll(blickAbzug(bei(halb+B.blick.rand+10))==B.blick.weitMalus,"weit daneben");
 soll(blickAbzug({...bei(halb+B.blick.rand+10),y:G.los+2})==B.blick.kurz,"Notlösung hinter der Line zu teuer");
 soll(Math.abs(blick(qb)-w)<1e-9,"der QB schaut nicht zum Read");
 const pl=spiel("screen");G.t=pl.first+60;soll(aktuellerRead()==G.screenMann,"Screen: Blick nicht auf dem Mann");
 // Läufe haben keine Reads
 spiel("zone");soll(!aktuellerRead(),"Lauf mit Read");
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Blickkegel in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
