// COACH: drei Vorschläge, passend zu Down, Distanz, Feldposition, Spielstand und Uhr, dazu etwas Abwechslung.
// Der Zufall hier hängt nur an der Lage (nicht an rnd()): gleiche Ansicht, gleiche Vorschläge, und das Spiel bleibt nachspielbar.
let coachZug=0; // zählt die Snaps, damit dieselbe Lage nicht immer dasselbe ergibt
function coachZufall(){
 let h=2166136261;for(const c of[coachZug,G.mode,G.dn,G.n,G.fd,G.quarter,G.clock,G.drive].join("|"))h=Math.imul(h^c.charCodeAt(0),16777619);
 return()=>{h=Math.imul(h^h>>>15,2246822507)+0x6d2b79f5|0;return((h^h>>>13)>>>0)/4294967296}}
// Liste mit Gewichten: eines ziehen
function ziehe(liste,gewicht,r){
 let x=r()*liste.reduce((a,e)=>a+gewicht(e),0);
 for(const e of liste)if((x-=gewicht(e))<0)return e;
 return liste[liste.length-1]}
// die Lage aus Sicht der angreifenden Mannschaft
function lage(){
 const togo=yd(G.n-G.fd),ziel=yd(G.n),o=gameMode()?G.poss:"h";
 const schluss=gameMode()&&G.clock<=B.spiel.schlussPhase;
 const aufholen=drillMode()||schluss&&(G.quarter==2||G.quarter==4&&lead(o)<0);
 const halten=gameMode()&&G.quarter==4&&G.clock<=B.spiel.schlussPhase*1.5&&lead(o)>0;
 const text=[`${G.dn}. & ${G.fd?Math.max(1,Math.round(togo)):"Goal"}`,ziel<=5?"Goal Line":ziel<=20?"Red Zone":ziel>=90?"eigene Endzone":"",aufholen?"Uhr läuft ab":halten?"Führung halten":""].filter(Boolean).join(", ");
 return{togo,ziel,dn:G.dn,aufholen,halten,text}}

// Gewichte je Art: Lauf, kurzer, mittlerer, tiefer Pass
function artGewichte({togo,ziel,dn,aufholen,halten}){
 let w=togo<=2?dn>=3?[6,3,0,0]:[6,2,1,2]:togo<=6?dn>=3?[1,5,3,0]:[4,4,2,1]:togo<=10?dn>=3?[0,2,6,1]:[3,3,3,2]:dn>=3?[0,1,4,4]:[1,2,4,3];
 if(ziel<=5)w=[5,3,1,0];
 if(aufholen)w=togo<=2?[2,3,1,1]:[0,3,4,2];
 if(halten)w=[8,2,0,0];
 if(ziel<=20)w[3]*=.3;                        // kein Platz für tiefe Routen
 if(ziel>=90){w[0]+=2;w[2]*=.5;w[3]=0}        // vor der eigenen Endzone nichts riskieren
 return w}
function coachOffense(usable){
 const L=lage(),r=coachZufall(),w=artGewichte(L),kurz=L.togo<=2||L.ziel<=5,lang=L.togo>6&&!L.halten;
 const passt=pl=>(kurz||L.halten?pl.form<=3?3:1:lang?pl.form>=6?2:1:1)*(pl.concept=="toss"&&(kurz||L.halten)?.3:1)*
  (L.aufholen&&["outs","sail","flood","comeback"].includes(pl.concept)?3:1); // an die Seitenlinie
 const picks=[];
 while(picks.length<3){
  const frei=PLAYS.filter(pl=>usable(pl.id)&&!picks.some(q=>q.id==pl.id));
  let pool=frei.filter(pl=>!picks.some(q=>q.concept==pl.concept)&&w[CATS.indexOf(pl.cat)]>0);
  if(!pool.length)pool=frei;
  if(!pool.length)break;
  const cat=ziehe(CATS.filter(c=>pool.some(pl=>pl.cat==c)),c=>w[CATS.indexOf(c)]||.01,r);
  picks.push(ziehe(pool.filter(pl=>pl.cat==cat),passt,r));
  w[CATS.indexOf(cat)]*=.5}
 return picks.map(pl=>pl.id)}

// [Front, Deckung, Druck] je Lage
const DEF_PLAENE={
 goal:[["goal","c1","none"],["goal","c0","lb"],["goal","runfit","none"],["43o","runfit","none"],["43","c1","agap"],["42","c1","edge"]],
 kurz:[["43o","runfit","none"],["43u","c3","none"],["43","c1","agap"],["34","c1","lb"],["goal","c1","none"],["42","c1","edge"],["43","c3","safety"],["33","c1","agap"]],
 mittel:[["43","c3","none"],["42","c2","none"],["34","c1","edge"],["42","c3","lb"],["33","c6","none"],["43u","c2","none"],["42","c4","none"],["43o","c3","safety"],["34","c3","zblitz"],["dime","c1","cb"]],
 lang:[["42","c4","none"],["dime","c2man","none"],["33","c3","zblitz"],["dime","c4","none"],["33","c2man","spy"],["dime","c2","cb"],["42","c6","edge"],["34","c2","none"],["43","c4","none"]],
 prevent:[["prev","c4","none"],["dime","c4","none"],["dime","c2man","none"],["prev","c6","spy"]]};
// welche Fronts zur Aufstellung der Offense passen (nach Zahl der Receiver)
const frontPasst=(front,wr)=>wr>=4?["dime","33","42","prev"].includes(front):wr<=1?["goal","43","43o","43u","34"].includes(front):true;
function coachDefense(){
 const L=lage(),r=coachZufall(),wr=G.pl.filter(p=>!p.side&&p.pos=="WR").length;
 const name=L.ziel<=5?"goal":L.aufholen&&L.ziel>30?"prevent":L.halten||L.togo<=2?"kurz":L.togo<=6?"mittel":"lang";
 const alle=DEF_PLAENE[name],passend=alle.filter(p=>frontPasst(p[0],wr));
 let pool=[...(passend.length>=3?passend:alle)];const picks=[];
 while(picks.length<3&&pool.length){
  const p=ziehe(pool,q=>picks.some(x=>x[1]==q[1])?.3:1,r); // möglichst verschiedene Deckungen
  picks.push(p);pool=pool.filter(q=>q!=p)}
 return picks}
