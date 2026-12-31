// Rausrollen und Skill On the Run: Abzüge, Querwurf, Weg des QB, Frage unterwegs.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 const neu=()=>{startwert(11);newGame();setup();choose(PLAYS.find(x=>x.type=="pass"&&!x.screen).id);lineUp();snap();return G.pl[0]};
 let qb=neu();const r=team(0).find(x=>x.route),setze=n=>{qb.skills={...qb.skills,onrun:n}};
 setze(0);soll(laufAbzug(r)==0,"Abzug im Stand");
 qb.a.fus=5;qb.roll={seite:1,x:qb.x+5,y:qb.y};r.x=qb.x+4;soll(laufAbzug(r)==2,"Abzug ohne Skill und ohne Füße");
 setze(1);soll(laufAbzug(r)==1,"Stufe I");setze(2);soll(laufAbzug(r)==0,"Stufe II");
 r.x=qb.x-6;soll(querWurf(r),"Querwurf nicht erkannt");setze(0);soll(laufAbzug(r)==4,"Querwurf ohne Skill");setze(3);soll(laufAbzug(r)==0,"Querwurf Stufe III");
 qb=neu();const x=qb.x;G.phase="live";rollAus(1);soll(qb.roll&&qb.roll.x>x,"kein Ziel rechts");
 let gefragt=0;ablaufen(l=>{if(qb.roll.gefragt)gefragt++;return l.find(o=>o[0]=="Warten")||l[0]});soll(gefragt>0||G.phase!="live","unterwegs nicht gefragt");
 qb=neu();soll(!qb.roll,"Rausrollen nicht zurückgesetzt");
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Rausrollen in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
