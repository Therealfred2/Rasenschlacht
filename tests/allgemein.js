// Allgemeine Skills und Comeback Kid: wirken sie, und nur dann, wenn sie sollen?
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();startwert(4);const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 const zeichen=Object.values(SKILL).map(s=>s.sym);soll(new Set(zeichen).size==zeichen.length,"Zeichen doppelt: "+zeichen.filter((z,i)=>zeichen.indexOf(z)!=i));
 setMode("off");setup();lineUp();const wer=id=>G.pl.find(q=>q.id==id);
 soll(wer("OL3").kapitaen==1&&wer("DL1").kapitaen==1,"Kapitän Offense und Defense: "+wer("OL3").kapitaen+" "+wer("DL1").kapitaen);
 // ohne Kapitän auf dem Feld kein Bonus
 const merk=[OFFP.QB.skills,OFFP.FB.skills],mit=wer("OL3").a.kon;OFFP.QB.skills={};OFFP.FB.skills={};setup();
 soll(!wer("OL3").kapitaen&&wer("OL3").a.kon<mit,"ohne Kapitän");[OFFP.QB.skills,OFFP.FB.skills]=merk;
 // Stehaufmännchen und Sichere Hände
 const k=skills=>({a:{agi:6,kon:6},gewicht:105,skills});const liegen=s=>{const q=k(s);umwerfen(q,"pancake");return q.liegt};
 soll(liegen({aufsteher:2})<liegen({}),"steht schneller auf");soll(fumbleChance(k({haende:2}),"hit")<fumbleChance(k({}),"hit")*.6,"Sichere Hände");
 // Eisenlunge
 const muede=s=>{setMode("drill");setup();const q=wer("OL1");q.skills=s;q.arbeit=10;ermueden();return G.muede[q.key]};
 soll(muede({lunge:2})<muede({})*.75,"Eisenlunge");
 // Comeback Kid: nur bei Rückstand in der zweiten Halbzeit
 setMode("game");kickoffGame();ablaufen(l=>l[0]);
 const cb=(quarter,pts)=>{startPossession({poss:"h",n:30},"");Object.assign(G,{quarter,clock:300,pts});setup();return G.pl.find(q=>q.id=="QB").lage.includes("comeback")};
 soll(cb(3,{h:0,a:14}),"Rückstand im 3.");soll(!cb(2,{h:0,a:14}),"erste Halbzeit");soll(!cb(3,{h:14,a:0}),"Führung");
 // Special Teams haben ihren eigenen Kapitän
 setMode("st");for(const s of[0,1]){const t=G.pl.filter(q=>q.side==s),da=t.some(q=>q.skills?.kapitaen);soll(t.every(q=>!!q.kapitaen==da),"Special Teams Seite "+s)}soll(G.pl.some(q=>q.kapitaen),"Punt-Team mit Kapitän");
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Allgemeine Skills in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
