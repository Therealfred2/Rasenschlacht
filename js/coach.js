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
// ---------- Was hat heute funktioniert? ----------
let coachErfolg={};
const coachVergessen=()=>{coachErfolg={}};
const angreifer=()=>gameMode()?G.poss:"h";
// nach jedem Spielzug: Erfolg ist genug Raumgewinn für das Down
function coachMerke(yards,verlust){
 const pl=G.playdef;if(!pl?.concept)return;
 const togo=yd(G.n-G.fd),soll=G.dn==1?Math.min(4,togo):G.dn==2?togo*.6:togo,wert=verlust?-2:yards>=soll?1:-1;
 for(const k of[pl.concept,pl.type=="pass"?"#pass":"#lauf"]){
  const e=coachErfolg[angreifer()+k]||(coachErfolg[angreifer()+k]={n:0,summe:0});e.n++;e.summe+=wert}}
// -1 (ging immer schief) bis 1 (klappte immer), bei wenigen Versuchen nahe 0
const erfolg=k=>{const e=coachErfolg[angreifer()+k];return e?e.summe/(e.n+2):0};

// ---------- Wer ist worin stärker? ----------
// Durchschnitt eines Wertes über die Stammspieler, mit den Zu- und Abschlägen des Teams
function staerke(side,positionen,attrs){
 const team=side?TEAMS_D[G.teamD]:TEAMS_O[G.teamO],daten=team.frei?team.kader:{...side?DEFP:OFFP,...team.kader};let s=0,n=0;
 for(const pos of positionen)for(const id of Object.keys(daten).filter(k=>posVonPlatz(k)==pos))for(const a of attrs)
  if(daten[id].a[a]!=null){s+=intern(daten[id].a[a]+(team.alle||0)+(team.mod[pos]?.[a]||0));n++}
 return n?s/n:5}
// positiv = Vorteil der Offense; rush: positiv = der Pass Rush ist überlegen
const vergleich=()=>({
 lauf:staerke(0,["OL","RB"],["rbk","str"])-staerke(1,["DL","LB"],["rst","str"]),
 pass:staerke(0,["QB","WR"],["acc","cat","rte"])-staerke(1,["DB"],["cov"]),
 rush:staerke(1,["DL"],["prs"])-staerke(0,["OL"],["pbk"])});
// was der Coach dazu sagt; die Schwellen gleichen aus, dass die Werte nicht alle gleich skalieren
function befund(){
 const v=vergleich(),diff=v.lauf-v.pass;
 return{...v,vorteil:diff>1?"Lauf":diff<-1?"Pass":"",druck:v.rush>1}}

// die Lage aus Sicht der angreifenden Mannschaft
function lage(){
 const togo=yd(G.n-G.fd),ziel=yd(G.n),o=gameMode()?G.poss:"h";
 const schluss=gameMode()&&G.clock<=B.spiel.schlussPhase;
 const aufholen=drillMode()||schluss&&(G.quarter==2||G.quarter==4&&lead(o)<0);
 const halten=gameMode()&&G.quarter==4&&G.clock<=B.spiel.schlussPhase*1.5&&lead(o)>0;
 const text=[downText(),ziel<=5?"Goal Line":ziel<=20?"Red Zone":ziel>=90?"eigene Endzone":"",aufholen?"Uhr läuft ab":halten?"Führung halten":""].filter(Boolean).join(", ");
 const b=befund();
 return{togo,ziel,dn:G.dn,aufholen,halten,befund:b,
  text:[text,b.vorteil&&`Vorteil ${b.vorteil}`,b.druck&&"starker Pass Rush"].filter(Boolean).join(", ")}}

// Gewichte je Art: Lauf, kurzer, mittlerer, tiefer Pass
function artGewichte({togo,ziel,dn,aufholen,halten,befund}){
 let w=togo<=2?dn>=3?[6,3,0,0]:[6,2,1,2]:togo<=6?dn>=3?[1,5,3,0]:[4,4,2,1]:togo<=10?dn>=3?[0,2,6,1]:[3,3,3,2]:dn>=3?[0,1,4,4]:[1,2,4,3];
 if(ziel<=5)w=[5,3,1,0];
 if(aufholen)w=togo<=2?[2,3,1,1]:[0,3,4,2];
 if(halten)w=[8,2,0,0];
 if(ziel<=20)w[3]*=.3;                        // kein Platz für tiefe Routen
 if(ziel>=90){w[0]+=2;w[2]*=.5;w[3]=0}        // vor der eigenen Endzone nichts riskieren
 // Teamstärken und bisheriger Verlauf verschieben die Gewichte
 const lauf=(befund.vorteil=="Lauf"?1.5:befund.vorteil=="Pass"?.7:1)*(1+.6*(erfolg("#lauf")-erfolg("#pass")));
 w[0]*=clamp(lauf,.4,2);
 if(befund.vorteil=="Pass"){w[2]*=1.2;w[3]*=1.2}
 if(befund.druck){w[1]*=1.4;w[3]*=.6}        // schnell werfen statt lange warten
 return w}
function coachOffense(usable){
 const L=lage(),r=coachZufall(),w=artGewichte(L),kurz=L.togo<=2||L.ziel<=5,lang=L.togo>6&&!L.halten;
 // beim langen Weg zählt der Draw wie ein kurzer Pass: er kommt, wenn alle auf den Wurf warten
 const art=pl=>pl.draw&&L.togo>6&&!L.halten&&L.ziel>5?1:CATS.indexOf(pl.cat);
 const trick=pl=>pl.option?4:pl.reverse?kurz||L.halten||L.ziel>=90?.1:.4:pl.draw?kurz?.15:L.befund.druck?2:1:1;
 const passt=pl=>trick(pl)*(1+erfolg(pl.concept))*(kurz||L.halten?schwereForm(pl.form)?3:1:lang?weiteForm(pl.form)?2:1:1)*(pl.concept=="toss"&&(kurz||L.halten)?.3:1)*
  (L.aufholen&&["outs","sail","flood","comeback"].includes(pl.concept)?3:1); // an die Seitenlinie
 const picks=[];
 while(picks.length<3){
  const frei=PLAYS.filter(pl=>usable(pl.id)&&!picks.some(q=>q.id==pl.id));
  let pool=frei.filter(pl=>!picks.some(q=>q.concept==pl.concept)&&w[art(pl)]>0);
  if(!pool.length)pool=frei;
  if(!pool.length)break;
  const k=ziehe([0,1,2,3].filter(i=>pool.some(pl=>art(pl)==i)),i=>w[i]||.01,r);
  picks.push(ziehe(pool.filter(pl=>art(pl)==k),passt,r));
  w[k]*=.5}
 return picks.map(pl=>pl.id)}

// [Front, Deckung, Druck] je Lage
const DEF_PLAENE={
 goal:[["goal","c1","none"],["goal","c0","lb"],["goal","runfit","none"],["43o","runfit","none"],["43","c1","agap"],["42","c1","edge"]],
 kurz:[["43o","runfit","none"],["43u","c3","none"],["43","c1","agap"],["34","c1","lb"],["goal","c1","none"],["42","c1","edge"],["43","c3","safety"],["33","c1","agap"]],
 mittel:[["43","c3","none"],["42","c2","none"],["34","c1","edge"],["42","c3","lb"],["33","c6","none"],["43u","c2","none"],["42","c4","none"],["43o","c3","safety"],["34","c3","zblitz"],["dime","c1","cb"]],
 lang:[["42","c4","none"],["dime","c2man","none"],["33","c3","zblitz"],["dime","c4","none"],["33","c2man","spy"],["dime","c2","cb"],["42","c6","edge"],["34","c2","none"],["43","c4","none"]],
 prevent:[["prev","c4","none"],["dime","c4","none"],["dime","c2man","none"],["prev","c6","spy"]]};
// mit eigenem Buch: fehlende Fronts werden durch ähnliche ersetzt, die eigene Spezialität kommt dazu
function planMitBuch(plan,name){
 const buch=buchVon("def");if(!buch)return plan;
 const da=k=>buch.def.includes(k),art=k=>LEICHT.includes(k)?LEICHT:SCHWER,eigen=buch.def[buch.def.length-1];
 const l=plan.map(([f,c,p])=>[da(f)?f:buch.def.filter(k=>art(f).includes(k)&&k!="goal"&&k!="prev")[0]||buch.def[0],c,p]);
 if(art(eigen)==SCHWER?name!="lang"&&name!="prevent":name!="goal"&&name!="kurz")l.push([eigen,"c3","none"],[eigen,"c1","none"]);
 return l.filter((q,i)=>l.findIndex(x=>x.join()==q.join())==i)}
function coachDefense(){
 const L=lage(),r=coachZufall(),wr=G.pl.filter(p=>!p.side&&p.pos=="WR").length;
 const name=L.ziel<=5?"goal":L.aufholen&&L.ziel>30?"prevent":L.halten||L.togo<=2?"kurz":L.togo<=6?"mittel":"lang";
 const alle=planMitBuch(DEF_PLAENE[name],name),passend=alle.filter(p=>frontPasst(p[0],wr));
 let pool=[...(passend.length>=3?passend:alle)];const picks=[];
 // läuft der Gegner besser (Werte oder heutiger Verlauf), stehen Calls gegen den Lauf höher, sonst gegen den Pass
 const trend=(L.befund.vorteil=="Lauf"?.6:L.befund.vorteil=="Pass"?-.6:0)+erfolg("#lauf")-erfolg("#pass");
 const gegenLauf=q=>["runfit","c1"].includes(q[1])||["goal","43","43o","43u","46","52"].includes(q[0]),gegenPass=q=>["c4","c2man","c6","c2"].includes(q[1]);
 const passt=q=>clamp(1+trend*(gegenLauf(q)?1:gegenPass(q)?-1:0),.3,2.5);
 while(picks.length<3&&pool.length){
  const p=ziehe(pool,q=>passt(q)*(picks.some(x=>x[1]==q[1])?.3:1),r); // möglichst verschiedene Deckungen
  picks.push(p);pool=pool.filter(q=>q!=p)}
 return picks}
