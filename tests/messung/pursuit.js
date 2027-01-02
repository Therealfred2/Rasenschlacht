// Messung: Wie verfolgt die Defense den Ballträger? Läufe und Pässe aus allen Formationen gegen vier Fronts.
// Rudel: freie Verteidiger im Umkreis von 2 Feldern (5 Yards) beim Ende des Spielzugs, und wie viele nie über 6 Felder wegkamen.
// dahinter: Anteil der Takte nach 5 Yards Raumgewinn, in denen kein freier Verteidiger mehr zwischen Ballträger und Endzone steht.
// Aufruf: node tests/messung/pursuit.js [Durchgänge] [Code vorher]
const {verteilt}=require('../kern');
function block({seed,art}){
 still();computerSpielt();startwert(seed);setMode("def");const z={n:0,y:0,neg:0,v4:0,v10:0,v20:0,td:0,rudel:0,dreck:0,takte:0,hinter:0,abstand:0,am:0};
 const pool=PLAYS.filter(p=>p.form<12&&(art=="lauf"?p.type!="pass":art=="kurz"?p.cat=="Kurzer Pass":p.cat=="Mittlerer Pass"||p.cat=="Tiefer Pass"));
 for(let i=0;i<pool.length;i++){G.teamO="falken";G.teamD="liga";G.dn=1;G.n=30;G.fd=26;G.nextOff=0;const alt=cpuPlay;cpuPlay=()=>pool[i];setupDefense();cpuPlay=alt;if(pool[i].gaps)G.dirs[pool[i].id]=seed%pool[i].gaps.length;
  pickDefense({front:["43","43o","42","34"][(i+seed)%4],cover:["c3","c1","c2","c4"][(i+(seed>>2))%4],pressure:"none"});snap();
  ablaufen(undefined,()=>{const c=G.carrier;if(c&&c!=G.pl[0]&&c.y<G.los-2){z.takte++;if(!team(1).some(d=>!d.down&&d.y<c.y))z.hinter++}});
  const c=G.carrier;if(!c||c==G.pl[0])continue;const y=G.gain||0;z.n++;z.y+=y;if(y<=0)z.neg++;if(y>=4)z.v4++;if(y>=10)z.v10++;if(y>=20)z.v20++;if(G.ausgang.td)z.td++;
  const l=team(1).map(d=>dist(d,c)).sort((a,b)=>a-b);z.rudel+=l.filter(x=>x<2).length;if(l.filter(x=>x<2).length>=4)z.dreck++;z.abstand+=l[3];z.am++}
 return z}
(async()=>{const N=+process.argv[2]||24,ARTEN=["lauf","kurz","lang"],erg={},jobs=ARTEN.flatMap(art=>Array.from({length:N},(_,i)=>({art,seed:i+1})));
 const{err}=await verteilt(jobs,block,{vor:process.argv[3]||"",fertig(s,j){const e=erg[j.art]||={};for(const k in s)e[k]=(e[k]||0)+s[k]}});
 for(const a of ARTEN){const e=erg[a],p=k=>(100*e[k]/e.n).toFixed(0)+" %";console.log(`${{lauf:"Läufe",kurz:"Kurze Pässe (Fang)",lang:"Mittel und tief (Fang)"}[a].padEnd(23)} Ø ${(e.y/e.n).toFixed(1).padStart(4)}  <=0 ${p("neg")}  4+ ${p("v4")}  10+ ${p("v10")}  20+ ${p("v20")}  TD ${(100*e.td/e.n).toFixed(1)} %  Rudel ${(e.rudel/e.n).toFixed(2)}  4 und mehr ${p("dreck")}  4. Verteidiger ${(e.abstand/e.n).toFixed(1)} Felder  niemand davor ${(100*e.hinter/(e.takte||1)).toFixed(0)} %  n=${e.n}`)}
 console.log(JSON.stringify(err.slice(0,2)))})();
