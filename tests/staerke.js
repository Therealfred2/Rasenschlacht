// Wie verändern sich die Werte mit starken und schwachen Teams?
// Je Paarung: jeder Spielzug viele Male (1. & 10, zufällige Entscheidungen) und viele ganze Spiele, in denen beide Seiten diese Paarung sind.
// Läuft in Blöcken und speichert jeden Block sofort, ein Abbruch verliert nichts: erneut starten setzt fort.
// Aufruf: node tests/staerke.js [Versuche je Spielzug] [Spiele je Paarung] [Ergebnisdatei]
const {chromium}=require('playwright'),path=require('path'),fs=require('fs'),os=require('os');
const PAARE=[["falken","liga"],["stars_kraft","liga"],["stars_tempo","liga"],["falken","stars_kraft"],["falken","stars_tempo"],
 ["stars_kraft","stars_tempo"],["stars_tempo","stars_kraft"],["stars_kraft","stars_kraft"],["stars_tempo","stars_tempo"],["amateure","liga"],["falken","amateure"]];
const N=+(process.argv[2]??1000),SPIELE=+(process.argv[3]??1000),DATEI=process.argv[4]||path.join(os.tmpdir(),'staerke.jsonl'),BLOCK_N=100,BLOCK_S=50;

// läuft im Browser: ein Block, liefert Summen und Quadratsummen je Messgröße
function block({o,d,art,anzahl,seed}){
 window.setInterval=()=>1;window.clearInterval=()=>{};startwert(seed);
 // Oberfläche nur dann aufbauen, wenn ein Knopf gebraucht wird: sie kostet sonst über 90 % der Zeit
 const zeichnen=window.render;window.draw=()=>{};window.render=()=>{};
 const pick=l=>l[rnd()*l.length|0],s={},add=(k,v,w=1)=>{const e=s[k]||(s[k]=[0,0,0,0,0]);e[0]+=v;e[1]+=w;e[2]+=v*v;e[3]+=w*w;e[4]+=v*w};
 const play=()=>{let i=0;while((G.phase=="live"||G.phase=="ask")&&i++<900){if(G.phase=="ask")pick(G.options)[1]();else tick()}if(i>=900)add("haenger",1)};
 const summe=(k,c)=>Object.entries(G.st||{}).reduce((a,[key,v])=>a+(!c||key.endsWith(c)?v[k]||0:0),0);
 const KEYS=["Passversuche","Pässe komplett","Passing Yards","Sacks kassiert","Interceptions","Fumbles","Pancakes","TFL"];
 if(art=="zuege"){
  const msg=document.getElementById("msg");
  for(let n=0;n<anzahl;n++)for(const pl of PLAYS){newGame();G.teamO=o;G.teamD=d;if(pl.gaps)G.dirs[pl.id]=(seed+n)%pl.gaps.length;setup();choose(pl.id);lineUp();
   const vor=KEYS.map(k=>summe(k));snap();play();const[att,comp,yds,sack,int,fum,pan,tfl]=KEYS.map((k,i)=>summe(k)-vor[i]);
   const td=/TOUCHDOWN/.test(msg.textContent)?1:0;
   add("td",td);add("fum",fum);add("pancake",pan);
   if(pl.type=="pass"){add("sack",sack);add("comp",comp,att);add("ya",yds,att);add("int",int,att)}
   else{const y=G.gain||0;add("lauf",y);add("stopp",y<=0?1:0);add("lang",y>=10?1:0);add("tfl",tfl)}}}
 else{
  Object.assign(spielSetup,{myO:o,cpuD:d,cpuO:o,myD:d});
  for(let g=0;g<anzahl;g++){setMode("game");kickoffGame();let i=0,zuege=0;
   const lauf=(f)=>{let t=0;while((G.phase=="live"||G.phase=="ask")&&t++<900){if(G.phase=="ask")pick(G.options)[1]();else f()}if(t>=900)add("haenger",1)};
   while(G.phase!="over"&&i++<2000){
    if(G.kickingOff&&G.phase=="pre"){if(G.poss=="h")koSetup.kick=pick(["tief","tief","kurz"]);kickoff();lauf(()=>G.flipped?tick():koTick())}
    else if(G.kicking&&G.phase=="pre"){snapFg(false);lauf(()=>G.play=="fake"?tick():fgTick())}
    else if(G.punting&&G.phase=="pre"){snapPunt(false);lauf(()=>G.flipped||G.play=="fake"?tick():puntTick())}
    else if(G.phase=="pre"){
     if(G.poss=="h"){const form=playById(G.pid).form;choose(pick(PLAYS.filter(q=>G.huddle||q.form==form)).id);
      if(G.dn==4&&G.n>16&&G.quarter<4){startPunt();continue}if(G.dn==4&&G.n<=16){startKick();continue}lineUp()}
     zuege++;snap();play()}
    else{zeichnen();const l=[...document.querySelectorAll('#ctl .btn')];if(!l.length)break;pick(l).click()}}
   if(G.phase!="over"){add("abbruch",1);continue}
   // beide Seiten sind dieselbe Paarung: alle Werte je Team
   add("punkte",(G.pts.h+G.pts.a)/2);add("zuege",zuege/2);
   add("passyds",summe("Passing Yards")/2);add("laufyds",summe("Rushing Yards")/2);
   add("ballverlust",(summe("Interceptions")+summe("Fumbles"))/2);add("punts",summe("Punts")/2);
   add("koreturn",summe("KO Return Yards"),summe("KO Returns"));add("puntreturn",summe("Return Yards"),summe("Returns"));
   add("netto",summe("Netto Yards"),summe("Punts"))}}
 return s}

// [Schlüssel, Überschrift, Faktor (100 = Prozent)]
const SPALTEN={"Einzelne Spielzüge":[["lauf","Lauf Yds",1],["stopp","Lauf <=0 %",100],["lang","Lauf 10+ %",100],["tfl","TFL %",100],["comp","Pass komplett %",100],["ya","Yds/Versuch",1],["sack","Sack %",100],["int","INT %",100],["fum","Fumble %",100],["td","TD %",100],["pancake","Pancakes/Zug",1]],
 "Ganze Spiele (je Team)":[["punkte","Punkte",1],["zuege","Spielzüge",1],["passyds","Pass-Yards",1],["laufyds","Lauf-Yards",1],["ballverlust","Ballverluste",1],["punts","Punts",1],["netto","Punt netto Ø",1],["koreturn","KO-Return Ø",1],["puntreturn","Punt-Return Ø",1]]};
// Wert und halbe Breite des 95-%-Bereichs (Verhältnisschätzer)
function wert([x,w,xx,ww,xw],f){const m=x/w;return[m*f,1.96*Math.sqrt(Math.max(0,xx-2*m*xw+m*m*ww))/w*f]}
function bericht(){
 const sum={};
 for(const zeile of fs.readFileSync(DATEI,'utf8').trim().split('\n')){const r=JSON.parse(zeile),p=sum[r.paar]||(sum[r.paar]={});
  for(const[k,e]of Object.entries(r.s)){const z=p[k]||(p[k]=[0,0,0,0,0]);e.forEach((v,i)=>z[i]+=v)}}
 const zahl=v=>v.toFixed(Math.abs(v)<10?2:1).replace(".",",");
 for(const[titel,cols]of Object.entries(SPALTEN)){
  console.log(`\n### ${titel}\n| Offense vs Defense | ${cols.map(c=>c[1]).join(" | ")} |\n|${"---|".repeat(cols.length+1)}`);
  for(const[o,d]of PAARE){const p=sum[o+" vs "+d];if(!p)continue;
   console.log(`| ${o} vs ${d} | ${cols.map(([k,,f])=>{const e=p[k];if(!e||!e[1])return"0";const[m,h]=wert(e,f);return`${zahl(m)} ±${zahl(h)}`}).join(" | ")} |`)}}
 for(const k of["haenger","abbruch"]){const n=Object.values(sum).reduce((a,p)=>a+(p[k]?.[0]||0),0);console.log(`${k}: ${n}`)}}

(async()=>{
 const fertig=new Set(fs.existsSync(DATEI)?fs.readFileSync(DATEI,'utf8').trim().split('\n').filter(Boolean).map(z=>JSON.parse(z).id):[]),jobs=[];
 // abwechselnd über alle Paarungen, damit auch ein Zwischenstand vergleichbar ist
 for(let i=0;i*BLOCK_N<N||i*BLOCK_S<SPIELE;i++)for(const[k,[o,d]]of PAARE.entries())for(const[art,ziel,groesse]of[["zuege",N,BLOCK_N],["spiele",SPIELE,BLOCK_S]])
  if(i*groesse<ziel)jobs.push({id:`${o} ${d} ${art} ${i}`,o,d,art,anzahl:Math.min(groesse,ziel-i*groesse),seed:1000+i*97+k*13});
 const offen=jobs.filter(j=>!fertig.has(j.id)),b=await chromium.launch(),err=[];let da=jobs.length-offen.length;
 await Promise.all(Array.from({length:os.cpus().length},async()=>{
  while(offen.length){const j=offen.shift(),p=await b.newPage();p.on('pageerror',e=>err.push(e.message));
   await p.goto('file://'+path.resolve(__dirname,'../index.html'));
   const s=await p.evaluate(block,j);fs.appendFileSync(DATEI,JSON.stringify({id:j.id,paar:j.o+" vs "+j.d,s})+'\n');await p.close();
   if(++da%20==0||da==jobs.length)console.error(`${da}/${jobs.length} Blöcke, ${new Date().toISOString().slice(11,19)}`)}}));
 await b.close();bericht();if(err.length)console.log("Fehler:",err.slice(0,3))})();
