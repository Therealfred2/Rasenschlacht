// Skill Hit Stick: kein Abzug beim harten Treffen, mehr Fumbles, kein Fallen nach vorn, auch der Computer nutzt ihn.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 startwert(7);newGame();setup();choose(PLAYS.find(x=>x.type=="run").id);lineUp();snap();
 const d=team(1).find(q=>q.pos=="LB"),c=G.runner,stick=n=>{d.skills={...d.skills,hitstick:n}};
 stick(0);const normal=tackleChance(d,c,null),hart=tackleChance(d,c,null,"hit");soll(hart<normal,"hartes Treffen ohne Skill nicht schwerer");
 soll(selbstStil(d)===undefined,"ohne Skill trifft der Computer hart");
 stick(1);soll(tackleChance(d,c,null,"hit")==normal,"mit Skill noch Abzug");soll(selbstStil(d)=="hit","Computer nutzt den Skill nicht");
 // Fumbles zählen: derselbe Tackle oft wiederholt
 const fumbles=n=>{stick(n);startwert(9);let z=0;const alt=window.fumble,fi=window.finish;window.fumble=()=>z++;window.finish=()=>{};
  for(let i=0;i<4000;i++){c.down=false;d.down=false;c.x=10;c.y=20;c.halt="normal";zuBoden(d,c,{style:"hit",mehr:0,wurf:""})}window.fumble=alt;window.finish=fi;return z};
 soll(fumbles(3)>fumbles(0)+80,"nicht mehr Fumbles");
 const fall=n=>{stick(n);const fi=window.finish;window.finish=()=>{};c.down=false;c.y=30;startwert(1);zuBoden(d,c,{style:"hit",mehr:100,wurf:""});window.finish=fi;return c.y};
 soll(fall(0)<30&&fall(1)==30,"fällt trotz Hit Stick nach vorn");
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Hit Stick in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
