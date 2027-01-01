// Skill Quick Release: kürzer ausholen, Ball unter Druck genauer, nötiger Wurf unverändert.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 newGame();setup();choose(PLAYS.find(x=>x.type=="pass").id);lineUp();snap();
 const qb=G.pl[0],setze=n=>{qb.skills={...qb.skills,quick:n}};
 qb.a.rel=7;setze(0);const lang=ausholen();setze(1);const kurz=ausholen();setze(3);
 soll(kurz==lang-1&&ausholen()==kurz,"Ausholen nicht genau einen Tick kürzer");qb.a.rel=10;soll(ausholen()>=1,"Ausholen unter 1 Tick");
 // ein freier Verteidiger direkt am QB
 const d=team(1)[0];d.x=qb.x+1;d.y=qb.y;d.eng=null;d.down=false;d.stun=0;
 const r=team(0).find(x=>x.route),wurf=n=>{setze(n);return need(r)};
 soll(wurf(0)==wurf(3),"nötiger Wurf ändert sich");
 const schlecht=n=>{setze(n);startwert(5);let s=0;for(let i=0;i<2000;i++)if(ballQualitaet(r)=="schlecht")s++;return s};
 soll(schlecht(1)<schlecht(0),"Ball unter Druck nicht besser");
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Quick Release in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
