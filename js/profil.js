// PROFIL: die Karte zum angetippten Spieler mit Werten, Kraft und Knöpfen, dazu der Schweißtropfen.
const attrGroups=p=>GROUPS.map(([name,keys])=>{
 const w=p.zeigen||p.a,l=keys.filter(k=>w[k]!=null);
 return l.length?`<h3>${name}</h3><dl>${l.map(k=>`<dt>${ATTR[k]}</dt><dd>${w[k]}${k=="spd"?` <small>${sekunden40(w[k]).toFixed(1).replace(".",",")} s</small>`:""}</dd>`).join("")}</dl>`:""}).join("");
const POSNAME={QB:"Quarterback",RB:"Running Back",FB:"Fullback",TE:"Tight End",WR:"Wide Receiver",OL:"Offensive Line",DL:"Defensive Line",LB:"Linebacker",CB:"Cornerback",S:"Safety",DB:"Defensive Back",K:"Kicker",P:"Punter"};
const komma=v=>String(v).replace(".",",");
const koerperText=p=>`${POSNAME[p.pos]||p.pos}, ${komma((p.groesse/100).toFixed(2))} m, ${p.gewicht} kg`;
// Werte als Balken, die besten hervorgehoben
const werteBalken=p=>{const w=p.zeigen||p.a;return GROUPS.map(([name,keys])=>{
 const l=keys.filter(k=>w[k]!=null);
 return l.length?`<h3>${name}</h3>${l.map(k=>`<div class="wert${w[k]>=10?" stark":""}"><span>${ATTR[k]}${k=="spd"?` <small>${komma(sekunden40(w[k]).toFixed(1))} s</small>`:""}</span><i><b style="width:${clamp(w[k]/15*100,0,100)}%"></b></i><b>${komma(w[k])}</b></div>`).join("")}`:""}).join("")};
const skillKarten=p=>(p.kapitaen?`<p>Kapitän auf dem Feld: Mentalität +${komma(p.kapitaen)}</p>`:"")+(p.lage?.length?`<p><b>Jetzt aktiv:</b> ${p.lage.map(k=>LAGE[k].name).join(", ")} (+${komma(lagenBonus(p.skills,p.lage))})</p>`:"")+
 (Object.entries(p.skills||{}).map(([k,s])=>`<div class="skill"><i class="${SKILL[k].gruppe}">${SYM[k]}</i><span><b>${SKILL[k].name} ${"I".repeat(s)}</b><small>${GRUPPEN_NAME[SKILL[k].gruppe]}</small></span></div>`).join("")||"<p>Keine besonderen Skills.</p>");
let profilReiter="Werte",profilStand="";
// Angetippt: Blatt am unteren Rand mit Reitern. Mit der Maus darüber: kleine Karte neben dem Spieler.
function profile(){
 const key=G.sel?.key||G.hover,p=G.pl.find(q=>q.key==key),box=$("info");
 box.hidden=!p||vy(p.y)<cam||vy(p.y)>cam+ROWS;if(box.hidden){profilStand="";return}
 const fest=G.sel?.key==p.key;box.className=fest?"blatt":"";
 if(!fest){
  profilStand="";box.style.height="";box.style.width="";
  box.innerHTML=`<b>#${p.nr} ${p.name}</b>, ${koerperText(p)}${clocked()?kraftBalken(p):""}${attrGroups(p)}${p.skills?`<div class="skills">${skillText(p)}</div>`:""}`;return placeBeside(box,p)}
 const inhalt=profilReiter=="Werte"?(clocked()?kraftBalken(p):"")+werteBalken(p):profilReiter=="Skills"?skillKarten(p):statLine(p);
 const zusatz=[p.move&&G.phase!="pre"&&MOVES[p.move]].filter(Boolean).join(", ");
 // nur neu aufbauen, wenn sich etwas geändert hat: sonst gingen im laufenden Spielzug Tipps und Wischposition verloren
 const stand=[p.key,G.phase,profilReiter,inhalt,zusatz,G.routes?.[p.id],G.technik?.[p.key],wechselbar(p)].join("|");
 if(stand!=profilStand){
  const gleich=profilStand.startsWith(p.key+"|"+G.phase+"|"+profilReiter+"|"),oben=gleich?box.querySelector(".inhalt")?.scrollTop||0:0;profilStand=stand;
  box.innerHTML=`<div class="wer ${p.side!=(defMode()?1:0)?"er":""}"><b>${p.nr}</b><span><strong>${p.name}</strong><small>${koerperText(p)}${zusatz?`, ${zusatz}`:""}</small></span><button type="button" class="zu" aria-label="Profil schließen"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`;
  box.querySelector(".zu").onclick=()=>{G.sel=G.hover=null;render(G.phase=="live")};
  const leiste=el("div",{className:"reiter"});
  for(const n of["Werte","Skills","Statistik"]){const b=el("button",{type:"button",textContent:n});b.setAttribute("aria-pressed",n==profilReiter);b.onclick=()=>{profilReiter=n;profile()};leiste.append(b)}
  const innen=el("div",{className:"inhalt",innerHTML:inhalt}),fuss=el("div",{className:"fuss"});box.append(leiste,innen);
  if(!defMode()&&G.phase=="pre"&&G.play=="pass"&&!p.side&&!["QB","OL"].includes(p.pos))fuss.append(routenWahl(p));
  if(G.phase=="pre"&&(p.side?defMode()&&p.rush:!defMode()&&["OL","TE","FB","RB"].includes(p.pos))){
   const b=el("button",{type:"button",textContent:`Technik: ${SKILL[G.technik?.[p.key]]?.name||"automatisch"}`});b.onclick=()=>naechsteTechnik(p);fuss.append(b)}
  if(wechselbar(p))fuss.append(wechselButton(p));
  if(fuss.children.length)box.append(fuss);
  innen.scrollTop=oben}
 // höchstens bis unter den Spieler, damit er immer zu sehen ist
 const m=$("spiel").getBoundingClientRect(),c=cv.getBoundingClientRect(),h=fensterHoehe(),unter=c.top+Y(p.y)+cell*1.4;
 box.style.left=m.left+"px";box.style.top="auto";box.style.width=m.width+"px";
 box.style.height=Math.max(200,Math.min(460,h-Math.max(unter,56)))+"px"}
// verbleibende Kraft in Prozent; die Werte darunter sind die ausgeruhten
function wechselButton(p){
 const[id,club]=p.stammKey.slice(1).split("|"),stamm=spielerDaten(id,club),ersatz=p.key!=p.stammKey;
 const b=el("button",{type:"button",textContent:ersatz?`Zurück: #${stamm.nr} ${stamm.name}`:"Auswechseln"});
 b.onclick=()=>wechsleHand(p);return b}
const kraftBalken=p=>`<div class="kraft">Kraft ${100-Math.round(p.muede)} %${muedeMalus(p.muede)>=.5?` · Werte −${muedeMalus(p.muede).toFixed(1).replace(".",",")}`:""}<i><b style="width:${100-p.muede}%"></b></i></div>`;
// Wohin Zeichen am Helm gehören, immer weg von der Line: Offense unten (+1), Defense oben (-1)
const aussen=p=>(p.side?-1:1)*(G.flipped?-1:1);
// Schweißtropfen neben den anderen Zeichen: dieser Spieler ist müde
function tropfen(g,x,y,d){const r=cell*.56,ty=y+d*r*1.35;g.beginPath();g.moveTo(x,ty-r*.6);g.quadraticCurveTo(x+r*.55,ty+r*.15,x,ty+r*.3);g.quadraticCurveTo(x-r*.55,ty+r*.15,x,ty-r*.6);
 g.fillStyle="#7fd4ff";g.fill();g.strokeStyle="#0b3a5c";g.lineWidth=1.2;g.stroke()}
// Das Profil darf den Spieler nie verdecken: darunter oder darüber, sonst seitlich, sonst unter ihm über den Feldrand hinaus
function placeBeside(box,p){
 const x=X(p.x),y=Y(p.y)+cv.offsetTop,gap=cell*1.4,w=box.offsetWidth,h=box.offsetHeight;
 const bottom=cv.offsetTop+cv.clientHeight,maxLeft=Math.max(0,cv.clientWidth-w);
 let left=clamp(x-w/2,0,maxLeft),top;
 if(y+gap+h<=bottom)top=y+gap;
 else if(y-gap-h>=0)top=y-gap-h;
 else if(x+gap+w<=cv.clientWidth){left=x+gap;top=clamp(y-h/2,0,Math.max(0,bottom-h))}
 else if(x-gap-w>=0){left=x-gap-w;top=clamp(y-h/2,0,Math.max(0,bottom-h))}
 else top=y+gap;
 box.style.left=left+"px";box.style.top=top+"px"}
// alle Routen zur Auswahl statt eine nach der anderen durchzutippen
function routenWahl(p){
 const l=el("label",{textContent:"Route"}),sel=el("select",{}),jetzt=G.routes[p.id]||"Block";
 for(const k in ROUTES)sel.add(new Option(k,k,false,k==jetzt));
 sel.onchange=()=>{G.routes[p.id]=sel.value;render()};l.append(sel);return l}
// Abzeichen am Helm: nur die Techniken, die gerade zählen. Alle Skills eines Spielers stehen weiter in seinem Profil.
const ABZEICHEN={grund:"#cfd6dd",technik:"#ffffff",spezial:"#ffd23f"};
const WURF_SKILLS=[...Object.keys(WURF),"pocket"],FANG_SKILLS=[...Object.keys(FANG),"yac"],LAUF_SKILLS=[...Object.keys(LAUFMOVES),"haende"];
// vor dem Snap: was in diesem Spielzug auf dieser Position gebraucht werden kann. art: "pass", "run" oder beides,
// wenn man den Spielzug nicht kennen darf (du spielst Defense). Die Defense richtet sich nur nach der Position,
// sonst würde man an den Zeichen ihren Call ablesen.
function skillsNachAufgabe(p,art){
 if(p.side){const vorn=p.pos=="DL"||p.pos=="LB";return[
  ...art.includes("pass")?[...vorn?Object.keys(AKTIONEN):[],...p.pos=="DL"?[]:Object.keys(PASSD)]:[],
  ...p.pos=="DL"?[]:["hitstick"],
  ...art.includes("run")?["shed","wrap","hecht",...p.pos=="DL"?["getlow"]:[]]:[]]}
 if(p.pos=="QB")return art.includes("pass")?WURF_SKILLS:[];
 const laeufer=art.includes("run")&&(p.pos=="RB"||p.pos=="FB");
 return[
  ...art.includes("pass")?[...p.route?FANG_SKILLS:[],...p.route&&p.pos!="RB"?[]:Object.keys(KONTER)]:[],
  ...art.includes("run")?laeufer?LAUF_SKILLS:Object.keys(LAUFBLOCK):[]]}
// Special Teams: die Spezialitäten, dazu die Moves des Returners und das Tackling der Deckung
const skillsSpecial=p=>[...Object.keys(SPEZIAL),...p.id=="RET"?[...LAUF_SKILLS,...Object.keys(FANG)]:["wrap","hecht","hitstick"]];
// wenn das Spiel auf eine Entscheidung wartet: wer ist beteiligt, und womit
function skillsBeiFrage(p){
 if(G.air)return p==G.air.p?FANG_SKILLS:p.side&&dist(p,G.air.p)<3?Object.keys(PASSD):[];
 const c=G.carrier;
 if(c)return p==c?LAUF_SKILLS:p.side!=c.side&&!p.down&&dist(p,c)<2?["wrap","hecht","shed","hitstick"]:[];
 if(!G.pass)return[];
 return p==G.pl[0]?WURF_SKILLS:!p.side&&p.route&&!p.down?FANG_SKILLS:[]}
function abzeichenListe(p){
 if(G.phase!="pre"&&G.phase!="ask")return[];
 const nur=G.phase=="ask"?skillsBeiFrage(p):stMode()?skillsSpecial(p):skillsNachAufgabe(p,defMode()?["pass","run"]:[playById(G.pid).type=="pass"?"pass":"run"]);
 return Object.keys(p.skills||{}).filter(k=>!LAGE[k]&&nur.includes(k))}
function abzeichen(g,p,x,y){
 const l=abzeichenListe(p);if(!l.length)return;
 // während der Frage sitzen sie weiter außen, damit die Zeichen der Aktion frei bleiben
 const r=cell*.34,ab=G.phase=="ask"?1.6:.82;g.font=`bold ${Math.round(r*1.7)}px system-ui`;
 l.forEach((k,i)=>{const bx=x+(i-(l.length-1)/2)*r*2.1,by=y+aussen(p)*cell*ab;
  g.beginPath();g.arc(bx,by,r,0,7);g.fillStyle=ABZEICHEN[SKILL[k].gruppe];g.fill();g.strokeStyle="#10202e";g.lineWidth=1;g.stroke();
  g.fillStyle="#10202e";g.fillText(SYM[k],bx,by+.5)})}
