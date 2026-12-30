// Pass-Rush-Techniken: Gruppen, Stufen, Vorgabe. Und wie oft jede Technik durchkommt. Aufruf: node tests/skills.js
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const r=await p.evaluate(()=>{still();startwert(12);const fehler=[],soll=(ok,was)=>{if(!ok)fehler.push(was)},S=B.skills;
 const ohne={skills:{}},mit=s=>({skills:{swim:s,spin:s}});
 soll(!kannAktion(ohne,"spin")&&kannAktion(mit(1),"spin")&&kannAktion(ohne,"swim"),"Gruppen");
 soll(aktionsBonus(ohne,"swim")==-S.ohne&&aktionsBonus(mit(1),"swim")==0&&aktionsBonus(mit(3),"swim")==2*S.jeStufe&&aktionsBonus(ohne,"rip")==0,"Stufen");
 Object.assign(HUMAN_OFF,{pass:CPU_OFF.pass,move:CPU_OFF.move,catchWahl:CPU_OFF.catchWahl});
 const z={};let letzte;const duell=window.passContest;window.passContest=o=>{const d=o.eng;duell(o);if(d.beat==o&&!o.eng)z[letzte]=(z[letzte]||0)+1};
 const wahl={},w=window.waehleAktion;window.waehleAktion=(d,o)=>{const k=w(d,o);letzte=AKTIONEN[k].name;soll(kannAktion(d,k),"unerlaubte Aktion");wahl[AKTIONEN[k].name]=(wahl[AKTIONEN[k].name]||0)+1;return k};
 for(let i=0;i<20;i++)for(const pl of PLAYS.filter(q=>q.type=="pass")){newGame();setup();choose(pl.id);lineUp();snap();ablaufen()}
 const d={key:"x",skills:{},a:G.pl[0].a};G.technik={x:"spin"};soll(w(d,d)!="spin","Vorgabe ohne Skill");G.technik={x:"swim"};soll(w(d,d)=="swim","Vorgabe");
 // Konter und Ballträger-Moves
 soll(konterPasst("punch","swim",{})&&konterPasst("anchor","club",{move:"bull"})&&!konterPasst("punch","spin",{move:"bull"}),"Konter passen");
 const stark={skills:{},a:{str:14,agi:5}},flink={skills:{},a:{str:5,agi:12}},kuenstler={skills:{wirbel:2},a:{str:5,agi:12}};
 soll(besterMove(stark)=="truck"&&besterMove(flink)=="juke"&&besterMove(kuenstler)=="wirbel","bester Move");
 soll(!kannAktion(flink,"wirbel")&&!kannAktion(flink,"cut")&&kannAktion(flink,"stiff"),"Gruppen Offense");
 return{fehler,wahl,quote:Object.fromEntries(Object.entries(wahl).map(([k,n])=>[k,(100*(z[k]||0)/n).toFixed(1)+" % durch"]))}});
console.log(JSON.stringify(r),JSON.stringify(err.slice(0,3)));await b.close();process.exit(r.fehler.length||err.length?1:0)})();
