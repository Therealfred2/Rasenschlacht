// Blickkegel und Progression: Reihenfolge der Reads, Weiterschauen, Aufschlag außerhalb des Kegels, Screen, Anzeige.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 // jeder Passspielzug hat Reads, und jeder Eintrag passt zu einem Konzept
 for(const k in LESE_START)soll(CONCEPTS[k]?.type=="pass","Lesestart ohne Passspielzug: "+k);
 const spiel=(concept,pas=8)=>{startwert(4);newGame();const pl=PLAYS.find(q=>q.concept==concept&&q.form==(concept=="smash"?7:PLAYS.find(x=>x.concept==concept).form));G.dcall="c3";choose(pl.id);G.pl[0].a.pas=pas;lineUp();G.pl[0].a.pas=pas;snap();return pl};
 spiel("smash");soll(G.reads.length>=3&&G.reads.every((p,i)=>p.read==i+1),"Reads nicht nummeriert");// der Blick wandert in eine Richtung, Backs zuletzt; Smash fängt links an, Yankee rechts
 const zug=()=>{const l=G.reads.filter(p=>!/^(RB|FB)/.test(p.id));return l.every((p,i)=>!i||(p.x-l[i-1].x)*(l.at(-1).x-l[0].x)>0)&&G.reads.slice(l.length).every(p=>/^(RB|FB)/.test(p.id))};
 soll(zug()&&G.reads[0].x<G.pl[0].x,"Smash: "+G.reads.map(p=>p.id));
 {startwert(4);newGame();G.dcall="c3";choose(PLAYS.find(q=>q.concept=="yankee"&&q.form==3).id);lineUp();snap();const l=G.reads.map(p=>p.id).join();soll(l=="WR2,TE1,WR1","Yankee: "+l)}
 for(const pl of PLAYS.filter(q=>q.type=="pass"&&!q.screen&&!q.bubble)){startwert(4);newGame();G.dcall="c3";choose(pl.id);lineUp();snap();if(!zug()){f.push(pl.id+": "+G.reads.map(p=>p.id));break}}
 spiel("smash");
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
