// Diving PD: wer darf, was passiert bei Erfolg und Fehlschlag, Frage an den Menschen in der Defense.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};const R=B.ball.reichweite;
 // Ball in der Luft, ein Verteidiger im Abstand l, alle anderen weit weg
 const lage=(l,mode="off")=>{startwert(7);newGame();setup();choose(PLAYS.find(x=>x.type=="pass").id);lineUp();snap();G.mode=mode;if(mode=="def"){startDefense();lineUp();snap()}
  const p=team(0).find(x=>x.pos=="WR"),d=team(1).find(x=>x.pos=="CB"||x.pos=="DB");p.x=5;p.y=G.los-5;
  team(1).forEach((o,i)=>{o.x=15+i*.3;o.y=G.los-1});d.x=p.x+l;d.y=p.y;d.v=0;G.phase="live";G.thrower=G.pl[0];
  G.air={p,k:-20,q:null,spiral:false,x:p.x,y:p.y+4,to:p,age:0,left:1};return{p,d}};
 let s=lage(R-.2);soll(!hechtPDKandidat(),"Hechtsprung trotz Reichweite");
 s=lage(R+2);soll(!hechtPDKandidat(),"Hechtsprung viel zu weit");
 s=lage(R+.4);soll(hechtPDKandidat()==s.d,"kein Kandidat");
 const ungeuebt=(s.d.skills={},hechtPDChance(s.d));s.d.skills={hechtpd:2};soll(hechtPDChance(s.d)>ungeuebt,"Skill hilft nicht");
 s=lage(R+.4);s.d.hechtPD=1;arrive();soll(s.d.down&&G.phase!="live"&&!G.carrier,"Erfolg: Pass nicht tot");soll((G.st[s.d.key]?.Abgewehrt||0)==1,"Abgewehrt fehlt");
 soll(!G.ausgang.interception,"INT aus dem Hechtsprung");
 s=lage(R+.4);s.d.hechtPD=1e-9;arrive();soll(s.d.down&&G.carrier==s.p&&G.phase=="live","Fehlschlag: Receiver läuft nicht weiter");soll(!s.d.hechtPD,"Absicht bleibt stehen");
 // du in der Defense: Frage bei der Ankunft, mit Chance am Knopf
 s=lage(R+.4,"def");soll(defMode(),"kein Defense-Modus");tick();soll(G.phase=="ask"&&G.air,"keine Frage");
 soll(G.options?.[0]?.[2]?.chance>0,"Chance fehlt am Knopf");G.options[1][1]();soll(!G.air&&!s.d.down&&G.carrier==s.p,"Stehenbleiben falsch");
 s=lage(R+.4,"def");tick();G.options[0][1]();soll(!G.air&&s.d.down,"Hechten falsch");
 // der Computer: nur wenn die Chance reicht
 s=lage(R+.4);const ab=B.hechtpd.cpuAb;B.hechtpd.cpuAb=2;cpuHechtPD();soll(!s.d.hechtPD,"Computer trotz zu kleiner Chance");
 B.hechtpd.cpuAb=0;cpuHechtPD();soll(s.d.hechtPD>0,"Computer hechtet nicht");B.hechtpd.cpuAb=ab;
 soll(LERNBAR.CB.includes("hechtpd"),"nicht lernbar");
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Diving PD in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
