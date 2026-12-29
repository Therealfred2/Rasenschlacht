// Sucht Stellschrauben in B, mit denen die normale Paarung möglichst nah an echtem Football liegt (Ziele unten).
// Ändert immer ein bis drei Werte und behält, was besser ist. Speichert den besten Stand und setzt dort fort.
// Aufruf: node tests/abstimmen.js <datei.json> [Sekunden]
const {seite}=require('./helfer'),fs=require('fs');
const RAUM={
 "tackle.reichweite":[.65,.75,.85,.95,1.05,1.15],"tackle.bonus":[1,2,3,4,5],"tackle.schubMax":[.2,.4,.6,.8],
 "laufblock.schubJePunkt":[.005,.008,.012,.016,.022],"laufblock.maxVor":[.04,.06,.09,.12],"laufblock.betaeubtNachNiederlage":[8,12,16,22,28],"laufblock.pancake":[7,8,9,10],
 "reaktion.lb":[3,6,9,12,15],"reaktion.db":[8,11,14,18],"tempo.k":[1.05,1.15,1.25,1.4,1.55],"toss.tickHandoff":[3,5,7,9],
 "rush.speedFaktor":[.45,.55,.65,.75],"rush.bullBasis":[.045,.055,.065,.075],"rush.insideTempo":[.045,.06,.07,.085],
 "pass.druckAbstand":[.6,.9,1.2,1.4,1.7],"pass.grundwurf":[1,2,3,4],"pass.tiefPlus":[1,2,3,4,5,6],"pass.mittelPlus":[0,1,2],"cpuQb.geduld":[0,9,18,27],"cpuQb.abschlag":[1,2,3],"cpuQb.tiefMut":[.3,.45,.6,.8,1],"ball.abstandInt":[1,3,5,7],"ball.fangInt":[11,13,15,17],"ball.vorteilFaenger":[0,1,2,3],"ball.aufDenBall":[2,3,4],"ball.fangIntFehlwurf":[13,15,17],"pass.mittelBis":[20,26,32],"pass.kurzBis":[10,15],"cpuQb.vorsicht":[1,2,3],"cpuQb.sockel":[4,6,10],"pass.frei":[5,8,11],"pass.stufe":[5,7,9,11,14],"cpuQb.wurf":[2,3,4,5,6],"juke.zurueck":[0,.2,.5]};
// [Ziel, zulässige Abweichung]
const ZIELE={yds:[4.3,.5],stopp:[22,5],lang:[11,2.5],komplett:[60,4],kurz:[70,5],mittel:[55,5],tief:[38,6],anteiltief:[15,6],ya:[7.3,.6],sack:[7,1.5],int:[2.5,.7]};
const fehler=m=>Object.entries(ZIELE).reduce((s,[k,[z,t]])=>s+((m[k]-z)/t)**2,0);

function messen([werte,N]){
 still();startwert(31);
 for(const[k,v]of Object.entries(werte)){const[a,b]=k.split(".");B[a][b]=v}
 Object.assign(HUMAN_OFF,{pass:CPU_OFF.pass,move:CPU_OFF.move});
 // Quote nach Wurfweite: kurz unter 10, mittel unter 20, sonst tief
 const zonen={kurz:[0,0],mittel:[0,0],tief:[0,0]},werfen=window.throwTo;let zone=null;
 window.throwTo=(p,k)=>{const y=(G.los-p.y)*2.5;zone=y<10?"kurz":y<20?"mittel":"tief";werfen(p,k)};
 const sum=k=>Object.values(G.st||{}).reduce((a,v)=>a+(v[k]||0),0),KEYS=["Passversuche","Pässe komplett","Passing Yards","Sacks kassiert","Interceptions"];
 let ln=0,y=0,stopp=0,lang=0,pn=0,att=0,comp=0,yds=0,sack=0,int=0;
 for(let i=0;i<N;i++)for(const pl of PLAYS){newGame();if(pl.gaps)G.dirs[pl.id]=i%pl.gaps.length;setup();choose(pl.id);lineUp();const v=KEYS.map(sum);zone=null;snap();ablaufen();
  if(pl.type=="pass"){const d=KEYS.map((k,i)=>sum(k)-v[i]);if(zone&&d[0]){zonen[zone][0]+=d[0];zonen[zone][1]+=d[1]}pn++;att+=d[0];comp+=d[1];yds+=d[2];sack+=d[3];int+=d[4]}else{const g=G.gain||0;ln++;y+=g;if(g<=0)stopp++;if(g>=10)lang++}}
 return{yds:y/ln,stopp:100*stopp/ln,lang:100*lang/ln,komplett:100*comp/att,ya:yds/att,sack:100*sack/pn,int:100*int/att,...Object.fromEntries(Object.entries(zonen).map(([k,[a,c]])=>[k,a?100*c/a:0])),anteiltief:100*zonen.tief[0]/Math.max(1,zonen.kurz[0]+zonen.mittel[0]+zonen.tief[0])}}

(async()=>{const DATEI=process.argv[2],ende=Date.now()+1000*(+process.argv[3]||500),{b,p}=await seite();
 const start=await p.evaluate(keys=>Object.fromEntries(keys.map(k=>{const[a,b]=k.split(".");return[k,B[a][b]]})),Object.keys(RAUM));
 await p.close();
 let best=fs.existsSync(DATEI)?JSON.parse(fs.readFileSync(DATEI,'utf8')):null,versuche=0;
 const probe=async werte=>{const x=await seite();const m=await x.p.evaluate(messen,[werte,24]);await x.b.close();return{werte,m,f:fehler(m)}};
 if(!best)best=await probe(start);
 const keys=Object.keys(RAUM),zufall=l=>l[Math.random()*l.length|0];
 await Promise.all([0,1].map(async()=>{while(Date.now()<ende){
  const werte={...best.werte};
  for(let n=1+(Math.random()*3|0);n>0;n--){const k=zufall(keys),l=RAUM[k];
   // meist ein Nachbarwert, manchmal ein beliebiger
   const i=l.reduce((a,v,j)=>Math.abs(v-werte[k])<Math.abs(l[a]-werte[k])?j:a,0);werte[k]=Math.random()<.7?l[Math.max(0,Math.min(l.length-1,i+(Math.random()<.5?-1:1)))]:zufall(l)}
  const r=await probe(werte);versuche++;if(r.f<best.f){best=r;fs.writeFileSync(DATEI,JSON.stringify(best))}}}));
 fs.writeFileSync(DATEI,JSON.stringify(best));await b.close();
 console.log(versuche,"Versuche, Fehler",best.f.toFixed(1),JSON.stringify(Object.fromEntries(Object.entries(best.m).map(([k,v])=>[k,+v.toFixed(1)]))));console.log(JSON.stringify(best.werte))})();
