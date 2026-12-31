// Hebel und Masse im Block, Skill Get Low, Import kleiner Spieler.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 const s=(cm,stufe)=>({groesse:cm,skills:stufe?{getlow:stufe}:{}});
 soll(hebel(s(190),s(190))==0&&hebel(s(198),s(188))==0,"ohne Unterschied kein Hebel");
 soll(hebel(s(180),s(195))>0&&hebel(s(135),s(195))>hebel(s(180),s(195)),"Kleinere haben keinen Hebel");soll(hebel(s(120),s(230))==B.hebel.hoechst,"Deckel");
 soll(hebel(s(190,1),s(190))>0,"Get Low ohne Größenunterschied");soll(hebel(s(180,1),s(195))-hebel(s(180),s(195))>hebel(s(190,1),s(190)),"Get Low nicht stärker, wenn kleiner");
 const g=kg=>({gewicht:kg});
 soll(masse(g(140),g(140))==0&&masse(g(140),g(110))==0,"Masse wirkt schon bei Lineman gegen Linebacker");
 soll(masse(g(70),g(140))==0,"Leichtere bekommen Massebonus");
 soll(masse(g(140),g(90))>0&&masse(g(140),g(70))>masse(g(140),g(90)),"Masse wächst nicht mit dem Verhältnis");
 soll(masse(g(200),g(50))==B.masse.hoechst,"Deckel Masse");
 const t=cm=>"Team\tZwerge\nPlatz\tName\tGröße\nQB\tGrim\t"+cm;
 soll(teamLesen(t(125)).kader.QB.body[0]==125,"125 cm abgelehnt");let nein=false;try{teamLesen(t(110))}catch(e){nein=true}soll(nein,"110 cm angenommen");
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Hebel, Masse und Get Low in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
