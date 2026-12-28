// ANZEIGE: Spielfeld, Buttons, Playbook, Spielerprofil, Eingaben.
const $=i=>document.getElementById(i);
const COLOR={offense:"#f28c28",defense:"#4b3fa8",qb:"#ffe14d",line:"#62b6ff",ink:"#15261b"};

// ---------- Buttons und Playbook ----------
function btn(label,fn,on){const b=document.createElement("button");b.className="btn"+(on=="go"?" go":"");b.textContent=label;
 if(typeof on=="boolean")b.setAttribute("aria-pressed",on);b.onclick=fn;$("ctl").append(b);return b}
const el=(tag,props)=>Object.assign(document.createElement(tag),props);
// Skizze eines Spielzugs
function sketch(pl){
 const c=el("canvas",{width:252,height:168}),g=c.getContext("2d");g.scale(2,2);
 g.fillStyle="#3f7d46";g.fillRect(0,0,126,84);g.fillStyle=COLOR.line;g.fillRect(0,42,126,1.5);
 const X=c=>3+c*6,Y=r=>46+r*5,path=(pts,col)=>{g.strokeStyle=col;g.lineWidth=1.5;g.beginPath();pts.forEach(([x,y],i)=>g[i?"lineTo":"moveTo"](x,y));g.stroke()};
 for(const[id,row,col]of FORM[0][pl.form][1]){
  const pos=id.replace(/\d/,""),x=X(col),y=Y(row);
  const r=pl.routes?.[id]||pl.routes?.[pos];
  if(r&&ROUTES[r]){const d=col<10?-1:1;path([[x,y],...ROUTES[r](d).map(([a,b])=>[x+a*6,y+b*2])],"#fff")}
  const gx=pl.gaps&&pl.gaps[dirOf(pl)][1],pu=gx&&(pulls(pl,gx)[id]??pulls(pl,gx)[pos]);
  if(pu)path([[x,y],[X(pu),48],[X(pu),36]],COLOR.qb);
  if(gx&&pos=="RB")path([[x,y],[X(gx),48],[X(gx),22]],COLOR.qb);
  g.beginPath();g.arc(x,y,2.8,0,7);g.fillStyle=pos=="QB"?COLOR.qb:COLOR.offense;g.fill()}
 return c}
function card(pl){
 const b=el("button",{className:"card"}),s=G.book[pl.id];b.setAttribute("aria-pressed",pl.id==G.pid);
 b.append(sketch(pl),el("b",{textContent:pl.name}),
  el("small",{textContent:s?`${s.n}× gespielt, Ø ${fmt(s.y/s.n)} Yards`:"noch nicht gespielt"}),
  el("span",{className:"tip",id:"tip-"+pl.id,role:"tooltip",textContent:pl.tip}));
 b.setAttribute("aria-describedby","tip-"+pl.id);
 if(G.tipOff==pl.id)b.classList.add("closed");
 // zweiter Klick auf die gewählte Karte blendet die Beschreibung aus
 b.onclick=()=>{G.tipOff=pl.id==G.pid&&G.tipOff!=pl.id?pl.id:null;choose(pl.id)};
 b.onpointerleave=e=>{if(e.pointerType=="mouse"&&G.tipOff==pl.id){G.tipOff=null;b.classList.remove("closed")}};
 return b}
// nach dem Aufstellen nur noch Spielzüge mit gleicher Formation
function cards(){
 const from=playById(G.pid).form;let cat,row;
 for(const pl of PLAYS){
  if(G.set&&pl.form!=from)continue;
  if(pl.cat!=cat){cat=pl.cat;row=el("div",{className:"book"});$("ctl").append(el("h2",{textContent:cat}),row)}
  row.append(card(pl))}}
function teamPicks(){
 for(const[label,key,list]of[["Dein Team","teamO",TEAMS_O],["Gegner","teamD",TEAMS_D]]){
  const l=el("label",{className:"pick",textContent:label+" "}),sel=el("select",{id:key});
  for(const k in list)sel.add(new Option(list[k].name,k,false,k==G[key]));
  sel.onchange=()=>{G[key]=sel.value;setup()};l.append(sel);$("ctl").append(l)}}
function readPanel(){
 const r=G.read,qb=G.pl[0],box=el("div",{className:"read"});
 const line=text=>box.append(el("div",{textContent:text}));
 box.append(el("b",{textContent:`${qb.name} liest (Pass Awareness ${qb.a.pas})`}));
 line(`Box: ${r.left} links, ${r.right} rechts. Tiefe Verteidiger: ${r.deep}.`);
 line(r.blitz.length?`An der Line: ${r.blitz.map(d=>`#${d.nr} ${d.name}`).join(", ")}.`:"Kein Linebacker an der Line.");
 line(`Vermutung: ${CALLS[r.guess]}.`);
 $("ctl").append(box)}
function preSnapControls(){
 const br=()=>$("ctl").append(document.createElement("br"));
 if(G.set)readPanel();
 if(!G.set)btn("Aufstellen",lineUp,"go");else btn("Snap!",snap,"go");
 if(G.dn==4)btn("Punt",()=>endDrive("Punt."));
 if(G.n<=18)btn("Field Goal",kick);
 const run=playById(G.pid);
 if(run.gaps){br();$("ctl").append("Richtung: ");run.gaps.forEach(([l],i)=>btn(l,()=>{G.dirs[run.id]=i;render()},i==dirOf(run)))}
 cards();
 if(G.set)return;
 teamPicks();br();$("ctl").append("Defense: ");
 for(const[k,l]of[["auto","Computer wählt"],...Object.entries(CALLS),...Object.entries(BLUFFS)])btn(l,()=>{G.dcall=k;render()},G.dcall==k)}
function modeSwitch(){
 $("mode").innerHTML="";
 for(const[mode,label]of[["off","Offense spielen"],["def","Defense testen"]]){
  const b=el("button",{className:"btn",textContent:label});b.setAttribute("aria-pressed",(G.mode||"off")==mode);b.onclick=()=>{if((G.mode||"off")!=mode)setMode(mode)};$("mode").append(b)}}
function defenseControls(){
 btn("Snap!",snap,"go");
 $("ctl").append(el("br",{}),"Bluff: ");
 const card=dplay(),ok={show:card.base!="blitz",hidden:card.base=="blitz"||!!card.zone,shell:card.base!="blitz"};
 for(const[k,l]of[[null,"keiner"],...Object.entries(BLUFFS)])if(!k||ok[k])btn(l,()=>pickBluff(k),G.dbluff==k);
 let cat,row;
 for(const pl of DPLAYS){
  if(pl.cat!=cat){cat=pl.cat;row=el("div",{className:"book"});$("ctl").append(el("h2",{textContent:cat}),row)}
  const b=el("button",{className:"card"});b.setAttribute("aria-pressed",pl.id==G.dpid);
  b.append(dsketch(pl),el("b",{textContent:pl.name}),el("small",{textContent:FORM[1][pl.form][0]}),el("span",{className:"tip",role:"tooltip",textContent:pl.tip}));
  b.onclick=()=>pickCard(pl.id);row.append(b)}
 for(const[label,key,list]of[["Deine Defense","teamD",TEAMS_D],["Gegner","teamO",TEAMS_O]]){
  const l=el("label",{className:"pick",textContent:label+" "}),sel=el("select",{id:key});
  for(const k in list)sel.add(new Option(list[k].name,k,false,k==G[key]));
  sel.onchange=()=>{G[key]=sel.value;setupDefense()};l.append(sel);$("ctl").append(l)}}
function controls(){
 modeSwitch();$("ctl").innerHTML="";
 if(G.phase=="ask")G.options.forEach(([l,f])=>btn(l,f));
 if(G.phase=="pre"){if(defMode())defenseControls();else preSnapControls()}
 if(G.phase=="post")btn(G.newDrive&&G.drive==4?"Ergebnis":G.newDrive?"Nächster Drive":"Nächster Spielzug",next,"go");
 if(G.phase=="over")btn("Neues Spiel",newGame,"go")}

// ---------- Spielfeld ----------
const cv=$("cv"),ROWS=28;let cam=0,cell=20;
const X=x=>x*cell,Y=y=>(y-cam)*cell;
const playerFont=()=>`bold ${Math.max(8,cell*.45)}px system-ui`;
function draw(){
 const w=cv.clientWidth||360,r=window.devicePixelRatio||1;cell=w/21;
 if(cv.width!=Math.round(w*r)){cv.width=Math.round(w*r);cv.height=Math.round(cell*ROWS*r);cv.style.height=cell*ROWS+"px"}
 const g=cv.getContext("2d");g.setTransform(r,0,0,r,0,0);
 const focus=G.air||(G.phase=="pre"?{y:losY()}:G.carrier||G.ball);
 cam=clamp(focus.y-17,0,48-ROWS);
 drawField(g,w);
 if(!defMode()&&G.phase=="pre"&&G.play=="pass")drawRoutes(g);
 drawRunPath(g);
 g.textAlign="center";g.textBaseline="middle";g.font=playerFont();
 for(const p of G.pl)helmet(g,p,X(p.x),Y(p.y));
 drawSymbols(g);
 if(G.air)drawBall(g);
 g.textBaseline="alphabetic"}
function drawField(g,w){
 for(let i=0;i<48;i+=2){g.fillStyle=i<4?COLOR.defense:i>=44?COLOR.offense:i%4?"#46894e":"#3f7d46";g.fillRect(0,Y(i),w,cell*2+1)}
 g.fillStyle="#ffffff66";
 for(let i=4;i<=44;i+=4){g.fillRect(0,Y(i),w,1);g.font="bold 11px system-ui";g.textAlign="left";const v=(i-4)*2.5;if(v&&v<100)g.fillText(Math.min(v,100-v),4,Y(i)-3)}
 const bar=(y,c)=>{g.fillStyle=c;g.fillRect(0,Y(y)-1.5,w,3)};bar(losY(),COLOR.line);if(G.fd)bar(ENDZONE+G.fd,COLOR.qb)}
function drawRoutes(g){
 g.strokeStyle="#ffffffaa";g.setLineDash([4,3]);g.lineWidth=1.5;
 for(const p of team(0)){
  const f=ROUTES[G.routes[p.id]];if(!f||["QB","OL"].includes(p.pos))continue;
  g.beginPath();g.moveTo(X(p.x),Y(p.y));for(const[a,b]of f(p.x<10.5?-1:1))g.lineTo(X(setX(p.x+a)),Y(p.y+b));g.stroke()}
 g.setLineDash([])}
// Pfeil für die gewählte Laufrichtung
function drawRunPath(g){
 const pd=playById(G.pid),rb=!defMode()&&G.phase=="pre"&&pd.gaps&&back();
 if(!rb)return;
 const gx=X(pd.gaps[dirOf(pd)][1]),top=Y(losY()-3.5),pts=[[X(rb.x),Y(rb.y)],[gx,Y(losY()+1)],[gx,top]];
 g.strokeStyle=COLOR.qb;g.lineWidth=2.5;g.beginPath();pts.forEach(([x,y],i)=>g[i?"lineTo":"moveTo"](x,y));
 g.moveTo(gx-5,top+6);g.lineTo(gx,top);g.lineTo(gx+5,top+6);g.stroke()}
function drawSymbols(g){
 for(const p of G.pl){
  const f=symbol(p);if(!f)continue;const x=X(p.x),y=Y(p.y)-cell*.95;
  g.fillStyle="#fff";g.strokeStyle=COLOR.ink;g.lineWidth=1;g.beginPath();g.arc(x,y,cell*.38,0,7);g.fill();g.stroke();
  g.fillStyle=COLOR.ink;g.font=`bold ${cell*.55}px system-ui`;g.fillText(f,x,y+.5);g.font=`bold ${Math.max(8,cell*.42)}px system-ui`}}
function drawBall(g){
 g.beginPath();g.ellipse(X(G.air.x),Y(G.air.y),cell*.35,cell*.22,-.7,0,7);g.fillStyle="#7a3f17";g.fill();g.strokeStyle="#fff";g.lineWidth=1.5;g.stroke()}
// Seitenansicht: Offense blickt nach rechts, Defense nach links
function helmet(g,p,x,y){
 const r=cell*.56,dir=p.side?-1:1,ring=p==G.sel?"#fff":p==G.carrier||p==G.ball&&!G.air&&!G.carrier?COLOR.qb:null;
 g.save();g.translate(x,y);if(p.down){g.rotate(dir*1.7);g.globalAlpha=.55}
 if(ring){g.beginPath();g.arc(0,0,r*1.2,0,7);g.strokeStyle=ring;g.lineWidth=2.5;g.stroke()}
 g.scale(dir,1);
 // Schale
 g.beginPath();g.moveTo(r*.45,r*.72);g.lineTo(-r*.35,r*.78);
 g.bezierCurveTo(-r*1.2,r*.5,-r*1.2,-r*.95,0,-r*.95);g.bezierCurveTo(r*.7,-r*.95,r*1.0,-r*.45,r*.95,-r*.05);
 g.lineTo(r*.3,r*.1);g.closePath();
 g.fillStyle=p.side?COLOR.defense:COLOR.offense;g.fill();g.strokeStyle=p.side?"#fff":"#1c1003";g.lineWidth=1;g.stroke();
 // Gesichtsgitter
 g.beginPath();g.moveTo(r*.55,r*.05);g.lineTo(r*1.12,r*.2);g.lineTo(r*1.02,r*.72);g.lineTo(r*.45,r*.72);g.moveTo(r*.45,r*.42);g.lineTo(r*1.08,r*.45);
 g.strokeStyle="#e6e9ee";g.lineWidth=1.6;g.stroke();g.scale(dir,1);
 g.fillStyle=p.side?"#fff":"#1c1003";if(!p.down)g.fillText(p.nr,-dir*r*.12,-r*.22);g.restore()}
// Symbole: kurz nach einer Aktion, bei Rushern solange sie ihren Move ausführen
const SYM={speed:"»",bull:"▲",inside:"↩",shed:"!",pancake:"✸",juke:"↝",truck:"▲",broke:"✱",tackle:"✕",throw:"➶",catch:"✓",pull:"⇢"};
const fx=(p,k)=>p.fx={k,until:(G.t||0)+9};
function symbol(p){if(G.phase=="pre")return;if(p.fx&&p.fx.until>G.t)return SYM[p.fx.k];if(p.down)return;
 if(p.pull)return SYM.pull;if(p.side&&G.pass&&p.move&&!G.air&&!G.carrier)return SYM[p.move]}

// ---------- Spielerprofil ----------
function statLine(p){
 const s=G.st[p.key]||{},rows=Object.entries(s).map(([k,v])=>`${k} ${/Yards/.test(k)?fmt(v):v}`);
 if(s.Carries)rows.push("YPC "+fmt((s["Rushing Yards"]||0)/s.Carries));
 return rows.join(", ")||"Noch keine Stats."}
const attrGroups=p=>GROUPS.map(([name,keys])=>{
 const l=keys.filter(k=>p.a[k]!=null);
 return l.length?`<h3>${name}</h3><dl>${l.map(k=>`<dt>${ATTR[k]}</dt><dd>${p.a[k]}</dd>`).join("")}</dl>`:""}).join("");
function profile(){
 const key=G.sel?.key||G.hover,p=G.pl.find(q=>q.key==key),box=$("info");
 box.hidden=!p||p.y<cam||p.y>cam+ROWS;if(box.hidden)return;
 box.innerHTML=`<b>#${p.nr} ${p.name}</b>, ${p.tag||p.pos}${p.move&&G.phase!="pre"?`, ${MOVES[p.move]}`:""}${attrGroups(p)}<br>${statLine(p)}`;
 if(G.sel?.key==p.key&&!defMode()&&G.phase=="pre"&&G.play=="pass"&&!p.side&&!["QB","OL"].includes(p.pos))box.append(routeButton(p));
 placeBeside(box,p)}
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
function routeButton(p){
 const b=el("button",{className:"btn route",textContent:`Route ändern: ${G.routes[p.id]||"Block"}`});
 b.onclick=()=>{const k=Object.keys(ROUTES);G.routes[p.id]=k[(k.indexOf(G.routes[p.id]||"Block")+1)%k.length];render()};
 return b}

// ---------- Aktualisieren und Eingaben ----------
function render(ticking){
 const live=(G.phase=="live"||G.phase=="ask")&&G.carrier;
 $("s").textContent=`${G.score} Punkte. Drive ${G.drive}/4. ${G.dn}. & ${G.fd?fmt(yd(G.n-G.fd)):"Goal"}, Ball: ${mark(G.n)}.`+(live?` Aktuell ${signed(yd(G.n-(G.carrier.y-ENDZONE)))} Yards.`:"");
 if(defMode()){const s=G.dstat;$("s").textContent=`Defense-Test: ${G.dn}. & ${G.fd?fmt(yd(G.n-G.fd)):"Goal"}, Ball: ${mark(G.n)}. Spielzüge ${s.plays}, Ø zugelassen ${fmt(s.plays?s.yards/s.plays:0)}, Sacks ${s.sacks}, Turnovers ${s.turnovers}, TD ${s.td}.`}
 draw();if(!ticking||G.phase!="live")controls();profile()}
const fieldPoint=e=>{const b=cv.getBoundingClientRect();return{x:(e.clientX-b.left)/cell,y:(e.clientY-b.top)/cell+cam}};
cv.onclick=e=>{const q=fieldPoint(e),p=nearest(q,G.pl);
 if(!p||dist(p,q)>1.2)return;
 // erneuter Klick schließt, auch solange die Maus noch darüber steht
 if(G.sel?.key==p.key){G.sel=G.hover=null;G.closed=p.key}else{G.sel=p;G.closed=null}
 render(G.phase=="live")};
// Maus: Profil beim Überfahren
cv.onpointermove=e=>{if(e.pointerType!="mouse")return;const q=fieldPoint(e),p=nearest(q,G.pl),k=p&&dist(p,q)<=.8?p.key:null;
 if(k!=G.closed)G.closed=null;else if(k)return;
 if(k!=G.hover){G.hover=k;profile()}};
cv.onpointerleave=()=>{G.hover=null;profile()};
addEventListener("resize",()=>draw());
newGame();
