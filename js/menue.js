// MENÜ: Startbildschirm und Pause, Kopfzeile, Entscheidungsknöpfe mit Schwierigkeit. Nur Bedienung, keine Regeln.

// ---------- Schwierigkeit ----------
// ab dieser Chance gilt die Stufe; das Wort steht dabei, weil nicht jeder Rot und Grün unterscheiden kann
const STUFE=[[.7,"leicht"],[.5,"mittel"],[.3,"schwer"],[0,"sehr schwer"]];
const schwierigkeit=chance=>STUFE.find(([ab])=>chance>=ab-1e-9)[1];
// ein Knopf je Möglichkeit: links was passiert, rechts der nötige Wurf und die Stufe
function entscheidungen(options){
 const mitWurf=options.filter(o=>o[2]?.wurf).length;
 // bei Läufen und Tackles sind die Chancen klein: Der beste Move wird zusätzlich markiert
 const moves=options.filter(o=>o[2]&&!o[2].wurf),beste=moves.length>1?moves.reduce((a,o)=>o[2].chance>a[2].chance+1e-9?o:a):null;
 options.forEach((o,i)=>{const[label,fn,d]=o;
  const[titel,...rest]=label.split(": "),info=d?.info??rest.join(": ");
  const b=btn("",()=>{fn();if(G.phase=="live")controls()});b.classList.add("wahl");b.setAttribute("aria-label",label+(d?`, ${schwierigkeit(d.chance)}`:"")+(o==beste?", beste Chance":""));
  const links=el("span",{className:"was"});links.append(el("b",{textContent:d?.titel??titel}));if(info)links.append(el("small",{textContent:info}));b.append(links);
  if(d){const s=schwierigkeit(d.chance);b.classList.add(s.replace(" ","-"));if(!d.wurf)b.classList.add("prozent");if(o==beste){b.classList.add("beste");links.querySelector("b").prepend("★ ")}
   const rechts=el("span",{className:"wurf"});rechts.append(el("b",{textContent:d.wurf??`${Math.round(d.chance*100)} %`}));rechts.append(el("small",{textContent:s}));b.append(rechts)}
  // bei ungerader Zahl bekommt der leichteste Pass die ganze Breite
  if(!i&&mitWurf%2)b.classList.add("voll")})}

// Farbreihe der Stufen: "blau" ist auch bei Rot-Grün-Schwäche gut zu trennen. Wird im Browser gemerkt.
const FARBREIHEN={gruen:"Grün bis Rot",blau:"Blau bis Rot"};
let farbreihe="gruen";try{const f=localStorage.getItem("rs-farben");if(FARBREIHEN[f])farbreihe=f}catch{}
function farbenSetzen(f){farbreihe=f;document.documentElement.dataset.farben=f;try{localStorage.setItem("rs-farben",f)}catch{}farbwahl()}
// Tempo ändert nur, wie schnell der Spielzug gezeigt wird (Millisekunden je Takt), nicht was passiert
const TEMPO={langsam:["Langsam",180],normal:["Normal",110],schnell:["Schnell",60]},ANSICHT={auto:"Wie am Gerät",light:"Hell",dark:"Dunkel"};
const KEGEL={an:"An",aus:"Aus"},einstellung={tempo:"normal",ansicht:"auto",kegel:"an"},ansichtVorher=document.documentElement.dataset.theme;
try{const e=JSON.parse(localStorage.getItem("rs-einstellung"))||{};if(TEMPO[e.tempo])einstellung.tempo=e.tempo;if(ANSICHT[e.ansicht])einstellung.ansicht=e.ansicht;if(KEGEL[e.kegel])einstellung.kegel=e.kegel}catch{}
function ansichtSetzen(){const d=document.documentElement.dataset,a=einstellung.ansicht;if(a!="auto")d.theme=a;else if(ansichtVorher)d.theme=ansichtVorher;else delete d.theme}
function einstellen(k,v){einstellung[k]=v;try{localStorage.setItem("rs-einstellung",JSON.stringify(einstellung))}catch{}ansichtSetzen();einstellungen()}
function einstellungen(){
 const box=$("wahlen");box.innerHTML="";
 for(const[k,titel,werte]of[["tempo","Tempo des Spielzugs",Object.entries(TEMPO).map(([w,t])=>[w,t[0]])],["ansicht","Ansicht",Object.entries(ANSICHT)],["kegel","Blickkegel des QB auf dem Feld",Object.entries(KEGEL)]]){
  const reihe=el("div",{className:"reiter"});reihe.setAttribute("role","group");reihe.setAttribute("aria-label",titel);
  for(const[w,text]of werte){const b=el("button",{type:"button",textContent:text});b.setAttribute("aria-pressed",w==einstellung[k]);b.onclick=()=>einstellen(k,w);reihe.append(b)}
  box.append(el("h3",{textContent:titel}),reihe)}}
function farbwahl(){
 const box=$("farben");box.innerHTML="";
 for(const f in FARBREIHEN){const b=el("button",{type:"button",className:"btn"}),probe=el("span",{className:"probe"});probe.dataset.farben=f;
  for(const[,s]of STUFE)probe.append(el("i",{className:s.replace(" ","-")}));
  b.append(probe,el("span",{textContent:FARBREIHEN[f]}));b.setAttribute("aria-pressed",f==farbreihe);b.onclick=()=>farbenSetzen(f);box.append(b)}}

// ---------- Kopfzeile ----------
const kurz=text=>text.replace(/,0(?!\d)/g,"");
// {stand: [du, Gegner], oben, unten, timeouts}
function kopfDaten(){
 if(gameMode()){
  const mein=G.poss=="h",ort=mein?markGanz(G.n).replace("gegnerische","gegn."):markGanz(G.n).replace("eigene","seine").replace("gegnerische","deine");
  const was=G.phase=="setup"?"Neues Spiel":G.phase=="over"?"Spielende":G.kickingOff?"Kickoff":G.punting?"Punt":G.kicking?G.pat?"Extrapunkt":"Field Goal":G.try||G.two?"Zusatzversuch":`${mein?"":"Gegner: "}${downText()}, ${ort}`;
  return{stand:[G.pts.h,G.pts.a],oben:was,unten:`${G.quarter}. Viertel, ${clockText(clockNow())}${G.running?" läuft":""}`,timeouts:G.to.h}}
 if(stMode())return{oben:MODUSTEXT[G.mode][0],unten:kurz(ART[spielart()].status()).replace("Special Teams: ","")};
 const lage=`${downText()}, ${markGanz(G.n).replace("gegnerische","gegn.")}`;
 if(drillMode())return{oben:lage,unten:`${clockText(clockNow())}${G.running?" läuft":""}, Rückstand ${drillDeficit}${G.score?`, erzielt ${G.score}`:""}`,timeouts:G.timeouts};
 if(defMode()){const s=G.dstat;return{oben:lage,unten:kurz(`${s.plays} Spielzüge, Ø ${fmt(s.plays?s.yards/s.plays:0)} Yards, ${s.sacks} Sacks`)}}
 const live=(G.phase=="live"||G.phase=="ask")&&G.carrier;
 return{oben:lage,unten:live?kurz(`Aktuell ${signed(yd(G.n-(G.carrier.y-ENDZONE)))} Yards`):`Drive ${Math.min(4,G.drive)} von 4, ${G.score} Punkte`}}
function kopfzeile(){
 const k=kopfDaten(),box=$("s");box.innerHTML="";
 if(k.stand){const s=el("span",{className:"stand"});s.append(el("b",{className:"du",textContent:k.stand[0]})," : ",el("b",{className:"er",textContent:k.stand[1]}));s.setAttribute("aria-label",`Du ${k.stand[0]}, Gegner ${k.stand[1]}`);box.append(s)}
 const t=el("span",{className:"lage"});t.append(el("b",{textContent:k.oben}),el("span",{textContent:k.unten}));box.append(t);
 if(k.timeouts!=null){const o=el("span",{className:"auszeiten",title:`Noch ${k.timeouts} Timeouts`});o.setAttribute("role","img");o.setAttribute("aria-label",o.title);for(let i=0;i<3;i++)o.append(el("i",{className:i<k.timeouts?"da":""}));box.append(o)}}

// ---------- Start und Pause ----------
// ist etwas im Gang, das beim Wechseln verloren ginge?
const imGang=()=>gameMode()?!["setup","over"].includes(G.phase):drillMode()?G.phase!="over"&&(G.set||G.phase!="pre"||G.clock<B.uhr.start):false;
let angehalten=false,begonnen=false;
function menueAuf(){
 angehalten=G.phase=="live";if(angehalten)BILD.halte();
 $("wechsel").hidden=true;modeSwitch();statsPanel();$("weiter").hidden=!begonnen;$("weiterInfo").textContent=imGang()?(gameMode()?`${G.pts.h} : ${G.pts.a}, ${G.quarter}. Viertel, ${clockText(G.clock)}`:`Two-Minute Drill, ${clockText(G.clock)}`):MODI[G.mode||"off"][0];
 $("menue").hidden=false;$("spiel").inert=true;$("menue").scrollTop=0}
function menueZu(){
 begonnen=true;$("menue").hidden=true;$("spiel").inert=false;$("teams").hidden=true;
 if(angehalten&&G.phase=="live")go();angehalten=false;render();scrollTo(0,0)}
// das erste ganze Spiel beginnt mit zwei Teams der Liga, außer es ist schon etwas anderes eingestellt
let ligaGewaehlt=false;
function ligaStart(){
 const S=spielSetup;if(ligaGewaehlt)return;ligaGewaehlt=true;
 if(S.myO=="falken"&&S.myD=="liga"&&S.cpuO=="falken"&&S.cpuD=="liga")Object.assign(S,{myO:"liga_falken",myD:"liga_falken",cpuO:"liga_rammer",cpuD:"liga_rammer"})}
function waehleModus(mode){
 if(begonnen&&(G.mode||"off")==mode&&!(gameMode()&&G.phase=="over"))return menueZu();
 const los=()=>{angehalten=false;if(mode=="game")ligaStart();if((G.mode||"off")!=mode||begonnen)setMode(mode);menueZu()};
 if(!imGang())return los();
 // laufendes Spiel: erst fragen
 $("wechselText").textContent=gameMode()?`Dein Spiel steht ${G.pts.h} : ${G.pts.a} im ${G.quarter}. Viertel. Beim Wechsel zu „${MODI[mode][0]}“ geht es verloren.`:`Dein Two-Minute Drill läuft noch. Beim Wechsel zu „${MODI[mode][0]}“ geht er verloren.`;
 $("wechselJa").onclick=los;$("wechselNein").onclick=()=>{$("wechsel").hidden=true};
 $("wechsel").hidden=false;$("wechsel").scrollIntoView({block:"center"});$("wechselNein").focus()}
// Hauptmodi groß, Übungen klein
const MODUSTEXT={game:["Ganzes Spiel","Vier Viertel, Offense und Defense"],drill:["Two-Minute Drill","Aufholen gegen die Uhr"],off:["Offense"],def:["Defense"],ko:["Kickoff"],st:["Punt"],fg:["Field Goal"]};
function modeSwitch(){
 const box=$("mode");box.innerHTML="";
 const knopf=(mode,klasse,ziel)=>{const[titel,info]=MODUSTEXT[mode],b=el("button",{type:"button",className:"btn "+klasse});b.append(el("b",{textContent:titel}));if(info)b.append(el("small",{textContent:info}));
  b.setAttribute("aria-pressed",begonnen&&(G.mode||"off")==mode);b.onclick=()=>waehleModus(mode);ziel.append(b)};
 knopf("game","gross spiel",box);knopf("drill","gross",box);const lb=el("button",{type:"button",className:"btn gross"});lb.append(el("b",{textContent:"Laufbahn (Test)"}),el("small",{textContent:laufteam?`${laufteam.name}, ${laufteam.spiele} ${laufteam.spiele==1?"Spiel":"Spiele"}`:"Ein eigenes Team von K 1 an aufbauen"}));lb.onclick=()=>laufbahnAuf();box.append(lb);
 box.append(el("h2",{textContent:"Üben"}));
 const ueben=el("div",{className:"ueben"});for(const m of["off","def","ko","st","fg"])knopf(m,"klein",ueben);
 const t=el("button",{type:"button",className:"btn klein",textContent:"Teams …"});t.onclick=teamsUmschalten;ueben.append(t);box.append(ueben)}

// ---------- Knöpfe unten sammeln ----------
// alles, was den Spielzug weiterbringt, liegt in einer Leiste am unteren Rand
function aktionsleiste(){
 const ctl=$("ctl");$("spiel").className=G.phase;ctl.className=G.phase=="ask"?"frage":G.phase=="pre"||G.phase=="setup"?"auswahl":"weiter";
 if(ctl.querySelector(".bar"))return;
 const l=[...ctl.children].filter(x=>x.matches(".btn"));if(!l.length)return;
 const leiste=el("div",{className:"aktionen"});leiste.append(...l);ctl.append(leiste)}
// neuer Abschnitt des Spielzugs: wieder nach oben, damit das Feld zu sehen ist
let abschnitt="";
function nachOben(){
 const jetzt=[G.mode,G.phase=="ask"?"live":G.phase,!!G.set,G.poss].join();
 if(jetzt!=abschnitt&&$("menue").hidden)scrollTo(0,0);abschnitt=jetzt}
addEventListener("keydown",e=>{if(e.key=="Escape"&&begonnen&&!$("menue").hidden)menueZu()});
