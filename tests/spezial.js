// Special-Teams-Skills: Ice in the Veins, Coffin Corner, Return Ace, Gunner, Block Artist.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 const punt=(spot=26,role="punt")=>{startwert(5);newGame();G.mode="st";Object.assign(stSetup,{role,kick:"weit",spot,punter:"P1"});startSpecial()};
 for(const k of["ice","coffin","retace","gunner","blockart"])soll(SKILL[k]&&SYM[k]&&Object.values(OFFP).concat(Object.values(DEFP)).some(q=>q.skills?.[k]),"fehlt: "+k);
 // Ice: nur unter Druck
 const k={a:{kge:8,kon:5},skills:{}},eis={a:{kge:8,kon:5},skills:{ice:1}};G.n=10;G.off=0;
 G.druck=false;soll(fgStreuung(k)==fgStreuung(eis),"Ice ohne Druck");G.druck=true;soll(fgStreuung(eis)<fgStreuung(k),"Ice unter Druck");
 // Coffin Corner: statt Touchback kurz vor die Endzone
 punt(14);let q=stPlayer("P1");q.a.pge=20;q.a.pst=10;q.skills={coffin:1};B.spezial.coffin.kante=1;G.phase="live";G.los=losY();kickPunt();
 soll(G.punt.land.y>ENDZONE&&G.punt.land.y<=ENDZONE+2.1,"Coffin Corner "+G.punt.land.y);
 // Gunner: schneller in der Deckung
 punt();const w=stPlayer("WR1"),sp=w.sp;w.skills={};punt();const ohne=stPlayer("WR1").sp;soll(sp>=ohne&&gunnerTempo,"Gunner");
 const g=stPlayer("WR2"),v=g.sp;g.skills={gunner:2};gunnerTempo();soll(g.sp>v*1.1,"Gunner Tempo");
 // Return Ace: erster Zugriff geht ins Leere
 punt(26,"return");const r=ret1();r.skills={retace:1};const run=r.a.run;returnAss(r);soll(r.entgleitet>0&&r.a.run>=run,"Return Ace");
 r.entgleitet=1;const d=team(1)[1]||G.pl.find(p=>p!=r);soll(tackle(d,r)===false&&d.down&&!r.entgleitet,"erster Tackle");
 // Block Artist: größere Reichweite, öfter frei durch
 punt(26,"return");for(const p of team(1)){p.rush=p.pos=="DL";p.skills={}}const dl=team(1).filter(p=>p.rush);dl[0].skills={blockart:3};
 soll(blockWeite(dl[0],1)>blockWeite(dl[1],1),"Reichweite");const n={a:0,b:0};for(let i=0;i<4000;i++){const x=freierRusher(.2);if(x==dl[0])n.a++;if(x==dl[1])n.b++}
 soll(n.a>n.b*2,"frei "+n.a+"/"+n.b);
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Special-Teams-Skills in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
