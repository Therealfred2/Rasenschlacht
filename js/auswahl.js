// AUSWAHL: Spielzug, Formation und Defense vor dem Snap, Favoriten, Teams und Einstellungen der Übungen.

// Skizze eines Spielzugs
function sketch(pl){
 const c=el("canvas",{width:252,height:168}),g=c.getContext("2d");g.scale(2,2);
 g.fillStyle="#3f7d46";g.fillRect(0,0,126,84);g.fillStyle=COLOR.line;g.fillRect(0,42,126,1.5);
 // gespiegelt: dieselbe Zeichnung, umgedreht
 const um=gespiegelt(),richtung=um&&pl.gaps?pl.gaps.length-1-dirOf(pl):pl.gaps&&dirOf(pl);if(um){g.translate(126,0);g.scale(-1,1)}
 const X=c=>3+c*6,Y=r=>46+r*5,path=(pts,col)=>{g.strokeStyle=col;g.lineWidth=1.5;g.beginPath();pts.forEach(([x,y],i)=>g[i?"lineTo":"moveTo"](x,y));g.stroke()};
 const ziele=[];
 for(const[id,row,col]of FORM[0][pl.form][1]){
  const pos=id.replace(/\d/,""),x=X(col),y=Y(row);
  const r=pl.routes?.[id]||pl.routes?.[pos];
  if(r&&ROUTES[r]){const d=col<10?-1:1;if(pl.type=="pass")ziele.push([id,x,y]);path([[x,y],...ROUTES[r](d).map(([a,b])=>[x+a*6,y+b*2])],"#fff")}
  const gx=pl.gaps&&pl.gaps[richtung][1],pu=gx&&(pulls(pl,gx)[id]??pulls(pl,gx)[pos]);
  if(pu)path([[x,y],[X(pu),48],[X(pu),36]],COLOR.qb);
  if(pl.reverse){const s=gx<10.5?1:-1;if(pos=="RB")path([[x,y],[X(10.5+s*3),66],[X(10.5+s*6),56]],"#ddd");if(id==(s>0?"WR2":"WR1"))path([[x,y],[X(10.5+s*3),66],[X(gx),52],[X(gx),24]],COLOR.qb)}
  else if(pl.option){const s=gx<10.5?-1:1;if(id=="QB")path([[x,y],[X(10.5+s*5),52],[X(10.5+s*6),26]],"#fff");if(id==(s>0?"RB2":"RB"))path([[x,y],[X(10.5),64],[X(10.5+s*7.5),58],[X(10.5+s*8.3),28]],"#ddd");if(id=="FB")path([[x,y],[X(gx),48],[X(gx),22]],COLOR.qb)}
  else if(gx&&id==(FORM[0][pl.form][2]||"RB"))path([[x,y],[X(gx),48],[X(gx),22]],COLOR.qb);
  g.beginPath();g.arc(x,y,2.8,0,7);g.fillStyle=pos=="QB"?COLOR.qb:COLOR.offense;g.fill()}
 // Reihenfolge der Reads unter den Receivern
 g.setTransform(2,0,0,2,0,0);g.font="bold 9px system-ui";g.textAlign="center";g.textBaseline="middle";g.lineWidth=2.5;g.strokeStyle=COLOR.ink;g.fillStyle="#fff";
 lesefolge(pl.concept,ziele,z=>z[0],z=>z[1],3+FORM[0][pl.form][1].find(([id])=>id=="QB")[2]*6).forEach(([,x,y],i)=>{const px=um?126-x:x,py=Math.min(78,y+8.5);g.strokeText(i+1,px,py);g.fillText(i+1,px,py)});
 return c}
// eine Karte je Spielzug; mit "breit" steht das Bild links und die Formation im Namen
function card(pl,breit){
 const b=el("button",{className:"card"+(breit?" breit":"")}),s=G.book[pl.id],t=el("span",{className:"text"});b.setAttribute("aria-pressed",pl.id==G.pid);
 t.append(el("b",{textContent:breit?playName(pl):pl.name}),el("span",{textContent:pl.tip}));
 if(s)t.append(el("small",{textContent:`${s.n}× gespielt, Ø ${fmt(s.y/s.n)} Yards`}));
 b.append(sketch(pl),t);b.onclick=()=>pickPlay(pl.id);return b}

// ---------- Bausteine: Favoriten, Reiter, Auswahlknöpfe ----------
const loadFavs=()=>{try{return JSON.parse(localStorage.getItem("rs-fav"))||{off:[],def:[]}}catch{return{off:[],def:[]}}};
let favs=loadFavs();
function toggleFav(kind,key){
 const l=favs[kind],i=l.indexOf(key);if(i<0)l.push(key);else l.splice(i,1);
 try{localStorage.setItem("rs-fav",JSON.stringify(favs))}catch{}
 render()}
const hinweis=text=>$("ctl").append(el("p",{className:"hint",textContent:text}));
// Überschrift mit Auswahlknöpfen; items: [Text, gewählt?, Funktion]. art: "" umbrechen, "raster" zwei Spalten
function chips(label,items,art=""){
 const box=el("div",{className:"chips "+art}),row=el("div",{});if(label)box.append(el("b",{textContent:label}));
 for(const[text,on,fn]of items){const b=el("button",{className:"chip",textContent:text});b.setAttribute("aria-pressed",on);b.onclick=fn;row.append(b)}
 box.append(row);$("ctl").append(box);
 return box}
// Reiter gelten je Seite und bleiben über die Spielzüge hinweg stehen
const reiterJetzt={off:"Coach",def:"Coach"};
function reiter(seite,namen){
 const box=el("div",{className:"reiter"});
 for(const n of namen){const b=el("button",{textContent:n});b.setAttribute("aria-pressed",n==reiterJetzt[seite]);b.onclick=()=>{reiterJetzt[seite]=n;render()};box.append(b)}
 $("ctl").append(box);return reiterJetzt[seite]}
// aufklappbarer Bereich, der beim Neuzeichnen offen bleibt; füllen() hängt wie üblich an #ctl an
const offen={};
function klappe(titel,fuellen){
 const d=el("details",{className:"klappe",open:!!offen[titel]}),vorher=$("ctl").children.length;d.append(el("summary",{textContent:titel}));
 d.ontoggle=()=>{offen[titel]=d.open};fuellen();d.append(...[...$("ctl").children].slice(vorher));$("ctl").append(d)}
// die acht Teams der Liga (js/kader.js); für ganze Spiele wählt man ein Team mit Offense und Defense, dazu die eigenen
const istLiga=k=>k.startsWith("liga_");
function vereinswahl(ganz,setzen){
 const teams=Object.fromEntries(Object.keys(TEAMS_O).filter(k=>TEAMS_D[k]&&(istLiga(k)||TEAMS_O[k].eigen)).map(k=>[k,TEAMS_O[k]]));
 for(const[titel,o,d,klasse]of ganz){
  const eins=spielSetup[o]==spielSetup[d]&&teams[spielSetup[o]];
  teamwahl([[titel,o,eins?teams:{"":{name:"gemischt (siehe unten)"},...teams},eins?spielSetup[o]:""]],(k,v)=>{if(v)setzen({[o]:v,[d]:v})},klasse)}}
// Teamauswahl; list: [Beschriftung, id, Teams, gewählt], setzen(id, Wert)
function teamwahl(liste,setzen,klasse=""){
 const box=el("div",{className:"teamwahl "+klasse});
 for(const[label,id,teams,wert]of liste){
  const l=el("label",{className:"pick"}),sel=el("select",{id});l.append(el("span",{textContent:label}),sel);
  const neu=k=>new Option(teams[k].name,k,false,k==wert),gruppen=teams==TEAMS_O||teams==TEAMS_D?[["Liga",istLiga],["Eigene Teams",k=>teams[k].eigen],["Testteams",k=>!istLiga(k)&&!teams[k].eigen]]:null;
  if(gruppen)for(const[titel,passt]of gruppen){const l=Object.keys(teams).filter(passt);if(l.length){const g=el("optgroup",{label:titel});g.append(...l.map(neu));sel.append(g)}}
  else for(const k in teams)sel.add(neu(k));
  sel.onchange=()=>setzen(id,sel.value);box.append(l)}
 $("ctl").append(box);return box}
// fester Balken am unteren Rand mit dem gewählten Call
function snapBar(name,kind,key,buttons,spiegel){
 const bar=el("div",{className:"bar"});
 for(const[text,fn,go]of buttons){const b=el("button",{className:"btn"+(go?" go":""),textContent:text});if(go)b.append(el("small",{textContent:name}));b.onclick=fn;bar.append(b)}
 const star=el("button",{className:"btn stern",textContent:favs[kind].includes(key)?"★":"☆",title:"Favorit"});
 star.setAttribute("aria-label","Als Favorit merken");star.onclick=()=>toggleFav(kind,key);bar.append(star);
 if(spiegel){const[an,fn]=spiegel,b=el("button",{className:"btn stern spiegel",textContent:"⇄",title:"Spiegeln"});b.setAttribute("aria-label","Links und rechts tauschen");b.setAttribute("aria-pressed",an);b.onclick=fn;bar.append(b)}
 $("ctl").append(bar)}

// fremde Playbooks ausprobieren, nur in den Übungen
const buecher=(liste,neu)=>teamwahl(liste.map(([text,seite])=>[text,seite,{team:{name:"wie das Team"},alle:{name:"ohne Einschränkung"},...PLAYBOOKS},buchWahl[seite]]),(seite,v)=>{buchWahl[seite]=v;neu()});

// ---------- Offense ----------
const playName=pl=>`${FORM[0][pl.form][0]}: ${pl.name}`;
function pickPlay(id){const pl=playById(id);G.oform=pl.form;choose(id)}
function pickFormation(form){
 G.oform=form;const l=PLAYS.filter(p=>p.form==form);
 choose((l.find(p=>p.cat==G.ofilter)||l[0]).id)}
function karten(ids,breit){
 const row=el("div",{className:breit?"liste":"book"});row.append(...ids.map(id=>card(playById(id),breit)));$("ctl").append(row)}
// Formation: Liste in voller Breite, mit den Pfeilen blättert man zur vorigen und nächsten
function formationWahl(jetzt){
 const box=el("div",{className:"formation"}),sel=el("select",{}),liste=formenListe(),n=liste.length,da=Math.max(0,liste.indexOf(jetzt));sel.setAttribute("aria-label","Formation");
 for(const i of liste)sel.add(new Option(FORM[0][i][0],i,false,i==jetzt));sel.onchange=()=>pickFormation(+sel.value);
 const pfeil=(text,name,d)=>{const b=el("button",{type:"button",textContent:text});b.setAttribute("aria-label",name);b.onclick=()=>pickFormation(liste[(da+d+n)%n]);return b};
 box.append(pfeil("‹","Vorige Formation",-1),sel,pfeil("›","Nächste Formation",1));$("ctl").append(box)}
function offenseBook(){
 // nach dem Aufstellen und ohne Huddle bleibt die Formation, wie sie ist
 const current=playById(G.pid),locked=G.set||clocked()&&!G.huddle,usable=id=>playById(id)&&formErlaubt(playById(id).form)&&(!locked||playById(id).form==current.form);
 const r=reiter("off",["Coach","Favoriten","Alle"]);
 if(r=="Coach"){hinweis(`${lage().text}. Der Coach schlägt vor:`);return karten(coachOffense(usable),true)}
 if(r=="Favoriten"){
  const l=favs.off.filter(usable);if(l.length)return karten(l,true);
  return hinweis(favs.off.length?"Keiner deiner Favoriten passt zu dieser Formation.":"Noch keine Favoriten. Der Stern unten links merkt sich den gewählten Spielzug.")}
 if(!locked)formationWahl(current.form);
 chips("",[[null,"Alle"],...CATS.map(c=>[c,c.replace("Mittlerer","Mittel").replace(/(er)? Pass$/,"")])].map(([c,text])=>[text,G.ofilter==c,()=>{G.ofilter=c;render()}]),"arten");
 const l=PLAYS.filter(pl=>pl.form==current.form&&(!G.ofilter||pl.cat==G.ofilter));
 if(l.length)karten(l.map(pl=>pl.id));else hinweis("In dieser Formation gibt es keinen Spielzug dieser Art.")}
function readPanel(){
 const r=G.read,qb=G.pl[0],box=el("div",{className:"read"});
 const line=text=>box.append(el("div",{textContent:text}));
 box.append(el("b",{textContent:`${qb.name} liest (Pass Awareness ${qb.a.pas})`}));
 line(`Box: ${r.left} links, ${r.right} rechts. Tiefe Verteidiger: ${r.deep}.`);
 line(r.blitz.length?`An der Line: ${r.blitz.map(d=>`#${d.nr} ${d.name}`).join(", ")}.`:"Kein Linebacker an der Line.");
 line(`Vermutung: ${CALLS[r.guess]}.`);
 $("ctl").append(box)}
function preSnapControls(){
 if(G.set)readPanel();
 const pl=playById(G.pid),buttons=[G.set?["Snap!",snap,true]:["Aufstellen",lineUp,true]];
 if(G.dn==4&&!drillMode()&&!G.two)buttons.push(["Punt",()=>{if(gameMode())return startPunt();G.kicked=true;G.t=0;endDrive("Punt.")}]);
 if(gameMode()&&!G.two&&!G.set&&G.quarter%2==0&&lead("h")>0&&G.dn<4)buttons.push(["Abknien",kneel]);
 if(G.n<=18&&!G.two)buttons.push(["Field Goal",()=>gameMode()?startKick():kick()]);
 snapBar(playName(pl)+(G.spiegel?", gespiegelt":""),"off",pl.id,buttons,!G.set&&!(clocked()&&!G.huddle)&&[!!G.spiegel,spiegeln]);
 if(pl.gaps)chips("",pl.gaps.map(([l],i)=>[l,i==dirOf(pl),()=>{G.dirs[pl.id]=i;render()}]));
 offenseBook();
 if(clocked())klappe("Läufer und Auswechseln",()=>{
  chips("Der Läufer",Object.entries(AIMS).map(([k,l])=>[l,G.aim==k,()=>{G.aim=k;render()}]));
  chips("Auswechseln",[["automatisch",autoWechsel,()=>{autoWechsel=true;choose(G.pid)}],["von Hand",!autoWechsel,()=>{autoWechsel=false;choose(G.pid)}]])});
 if(G.set||gameMode())return;
 klappe("Übung einrichten",()=>{
  if(drillMode()&&G.clock==B.uhr.start)chips("Rückstand",Object.keys(SCENARIOS).map(k=>[k+" Punkte",drillDeficit==k,()=>{drillDeficit=+k;setMode("drill")}]));
  teamwahl([["Dein Team","teamO",TEAMS_O,G.teamO],["Gegner","teamD",TEAMS_D,G.teamD]],(k,v)=>{G[k]=v;setup()});
  buecher([["Dein Playbook","off"],["Playbook des Gegners","def"]],setup);
  $("ctl").append(el("b",{textContent:"Defense des Gegners"}));
  for(const[k,l]of[["auto","Computer wählt"],...Object.entries(CALLS),...Object.entries(BLUFFS)])btn(l,()=>{G.dcall=k;render()},G.dcall==k)})}

// ---------- Defense ----------
function defenseControls(){
 const s=G.dsel,key=[s.front,s.cover,s.pressure].join("|"),toSel=([front,cover,pressure])=>({front,cover,pressure});
 snapBar(defName(s)+(s.spiegel?", gespiegelt":""),"def",key,[["Snap!",snap,true]],[!!s.spiegel,()=>pickDefense({spiegel:!s.spiegel})]);
 const ansagen=list=>chips("",list.map(v=>[defName(toSel(v)),v.join("|")==key,()=>pickDefense(toSel(v))]),"spalte");
 const r=reiter("def",["Coach","Front","Deckung","Druck","Bluff"]);
 if(r=="Coach"){
  hinweis(`${lage().text}. Der Coach schlägt vor:`);ansagen(coachDefense());
  const l=favs.def.map(k=>k.split("|")).filter(([f,c,p])=>frontListe().includes(f)&&COVERS[c]&&PRESSURES[p]);if(l.length){hinweis("Deine Favoriten:");ansagen(l)}}
 if(r=="Front")chips("",frontListe().map(k=>[FRONTS[k].name,s.front==k,()=>pickDefense({front:k})]),"raster");
 if(r=="Deckung")chips("",Object.entries(COVERS).map(([k,v])=>[v[0],s.cover==k,()=>pickDefense({cover:k})]),"raster");
 if(r=="Druck")chips("",Object.entries(PRESSURES).map(([k,v])=>[v.name,s.pressure==k,()=>pickDefense({pressure:k})]),"raster");
 if(r=="Bluff")chips("",[[null,"keiner"],...Object.entries(BLUFFS)].filter(([k])=>!k||bluffOk(k,s)).map(([k,l])=>[l,G.dbluff==k,()=>pickBluff(k)]),"raster");
 $("ctl").append(dsketch(s));hinweis(`${COVERS[s.cover][0]}: ${COVERS[s.cover][1]}`);
 if(gameMode())return;
 klappe("Übung einrichten",()=>{teamwahl([["Deine Defense","teamD",TEAMS_D,G.teamD],["Gegner","teamO",TEAMS_O,G.teamO]],(k,v)=>{G[k]=v;setupDefense()});
  buecher([["Dein Playbook","def"],["Playbook des Gegners","off"]],setupDefense)})}

// ---------- Skizze der Ansage gegen die aktuelle Aufstellung ----------
// Gelb = Rush, Linie = Manndeckung, Fläche = Zone, gestrichelt = Spy oder Flat bei Bedarf
function dsketch(sel){
 const keep=G.pl,edgesOff=G.noEdges,frontVorher=G.front;G.pl=keep.filter(p=>p.side==0);
 alignDefense(sel,{cover:sel.cover,pressure:sel.pressure});
 const all=G.pl,qb=all[0],los=losY();G.pl=keep;G.noEdges=edgesOff;G.front=frontVorher;
 const c=el("canvas",{width:504,height:300,className:"preview"}),g=c.getContext("2d");g.scale(2,2);
 g.fillStyle="#3f7d46";g.fillRect(0,0,252,150);g.fillStyle=COLOR.line;g.fillRect(0,112,252,2);
 const px=x=>(x+G.off)*12,py=y=>Math.max(8,112+(y-los)*8.5);
 const path=(a,b,col,dash)=>{g.strokeStyle=col;g.lineWidth=1.8;g.setLineDash(dash||[]);g.beginPath();g.moveTo(px(a.x),py(a.y));g.lineTo(px(b.x),py(b.y));g.stroke();g.setLineDash([])};
 const dot=(p,col,r)=>{g.beginPath();g.arc(px(p.x),py(p.y),r,0,7);g.fillStyle=col;g.fill()};
 const defense=all.filter(p=>p.side==1);
 for(const d of defense)if(d.zone&&Math.hypot(d.zone.x-d.x,d.zone.y-d.y)>.5){g.beginPath();g.ellipse(px(d.zone.x),py(d.zone.y),d.deep?28:20,d.deep?13:10,0,0,7);g.fillStyle=d.deep?"#62b6ff66":"#ffffff33";g.fill();path(d,d.zone,"#ffffff99")}
 for(const d of defense){
  if(d.man)path(d,d.man,"#fff");
  if(d.flat!=null)path(d,{x:d.flat,y:los-2},"#fff",[5,3]);
  if(d.spy)path(d,qb,COLOR.qb,[5,3]);
  if(d.rush){const end={x:d.x+(qb.x-d.x)*.4,y:los+.8};path(d,end,COLOR.qb);dot(end,COLOR.qb,2.5)}}
 for(const p of all.filter(p=>p.side==0))dot(p,COLOR.offense,4);
 for(const d of defense){dot(d,COLOR.defense,5.5);g.strokeStyle="#fff";g.lineWidth=1;g.stroke()}
 return c}
