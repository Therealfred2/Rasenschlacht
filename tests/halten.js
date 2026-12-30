// Ballhaltung: locker im freien Feld, fest im Gedränge, Disziplin entscheidet wie schnell. Aufruf: node tests/halten.js
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const r=await p.evaluate(()=>{still();startwert(41);computerSpielt();const fehler=[],soll=(ok,was)=>{if(!ok)fehler.push(was)},z={locker:0,normal:0,fest:0};
 for(let i=0;i<20;i++)for(const pl of PLAYS){newGame();setup();choose(pl.id);lineUp();snap();
  soll(ablaufen(undefined,()=>{const c=G.carrier;if(c&&c.halt)z[c.halt]++}),"hängt")}
 soll(z.locker&&z.normal&&z.fest,"eine Haltung kommt nie vor");
 // nachfassen: mit Disziplin schneller als ohne
 newGame();setup();choose(PLAYS[0].id);lineUp();snap();const c=G.pl[1],gegner=G.pl.filter(q=>q.side);
 gegner.forEach((q,i)=>{q.x=c.x+(i<2?1:12);q.y=c.y;q.down=false});
 const zeit=w=>{c.a.dis=c.a.kon=w;let t=0;for(let i=0;i<400;i++){c.halt="locker";while(c.halt!="fest"){halten(c);t++}}return t/400};
 const gut=zeit(10),schlecht=zeit(2);soll(gut<schlecht*.8,"Disziplin zählt kaum");
 c.halt="fest";soll(!kannAktion(c,"stiff")&&kannAktion(c,"juke"),"fest: Stiff Arm gesperrt, Juke nicht");
 gegner.forEach(q=>q.x=c.x+12);halten(c);soll(c.halt=="locker","im freien Feld nicht locker");
 c.sichert=true;halten(c);soll(c.halt=="fest","Ball sichern hält nicht");
 return{fehler,...z,ticksGut:+gut.toFixed(1),ticksSchlecht:+schlecht.toFixed(1)}});
console.log(JSON.stringify(r),JSON.stringify(err.slice(0,3)));await b.close();process.exit(r.fehler.length||err.length?1:0)})();
