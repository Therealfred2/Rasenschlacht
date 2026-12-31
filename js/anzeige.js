// ANZEIGE: Spielfeld, Buttons, Playbook, Spielerprofil, Eingaben.
const $=i=>document.getElementById(i);
// Farben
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
  if(pl.reverse){const s=gx<10.5?1:-1;if(pos=="RB")path([[x,y],[X(10.5+s*3),66],[X(10.5+s*6),56]],"#ddd");if(id==(s>0?"WR2":"WR1"))path([[x,y],[X(10.5+s*3),66],[X(gx),52],[X(gx),24]],COLOR.qb)}
  else if(gx&&pos=="RB")path([[x,y],[X(gx),48],[X(gx),22]],COLOR.qb);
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
// ---------- Auswahl: Chips, Coach, Favoriten ----------
const loadFavs=()=>{try{return JSON.parse(localStorage.getItem("rs-fav"))||{off:[],def:[]}}catch{return{off:[],def:[]}}};
let favs=loadFavs();
function toggleFav(kind,key){
 const l=favs[kind],i=l.indexOf(key);if(i<0)l.push(key);else l.splice(i,1);
 try{localStorage.setItem("rs-fav",JSON.stringify(favs))}catch{}
 render()}
function chips(label,items){
 const row=el("div",{className:"chips"});row.append(el("span",{textContent:label}));
 for(const[text,on,fn]of items){const b=el("button",{className:"chip",textContent:text});b.setAttribute("aria-pressed",on);b.onclick=fn;row.append(b)}
 $("ctl").append(row);return row}
// fester Balken am unteren Rand mit dem gewählten Call
function snapBar(name,kind,key,buttons){
 const bar=el("div",{className:"bar"});
 for(const[text,fn,go]of buttons){const b=el("button",{className:"btn"+(go?" go":""),textContent:text});b.onclick=fn;bar.append(b)}
 bar.append(el("span",{textContent:name}));
 const star=el("button",{className:"btn",textContent:favs[kind].includes(key)?"★":"☆",title:"Favorit"});
 star.setAttribute("aria-label","Als Favorit merken");star.onclick=()=>toggleFav(kind,key);bar.append(star);
 $("ctl").append(bar)}
const playName=pl=>`${FORM[0][pl.form][0]}: ${pl.name}`;
function pickPlay(id){const pl=playById(id);G.oform=pl.form;choose(id)}
function pickFormation(form){
 G.oform=form;const l=PLAYS.filter(p=>p.form==form);
 choose((l.find(p=>p.cat==G.ofilter)||l[0]).id)}
function cards(){
 const form=playById(G.pid).form,row=el("div",{className:"book"});
 for(const pl of PLAYS)if(pl.form==form&&(!G.ofilter||pl.cat==G.ofilter))row.append(card(pl));
 $("ctl").append(row)}
function offenseBook(){
 const current=playById(G.pid),locked=G.set||clocked()&&!G.huddle,usable=id=>playById(id)&&(!locked||playById(id).form==current.form);
 const quick=(label,ids)=>{ids=ids.filter(usable);if(ids.length)chips(label,ids.map(id=>[playName(playById(id)),id==G.pid,()=>pickPlay(id)]))};
 quick(`Coach (${lage().text})`,coachOffense(usable));
 quick("★",favs.off);
 if(!locked)chips("Formation",FORM[0].map(([name],i)=>[name,i==current.form,()=>pickFormation(i)]));
 chips("Art",[[null,"Alle"],...CATS.map(c=>[c,c])].map(([c,text])=>[text,G.ofilter==c,()=>{G.ofilter=c;render()}]));
 cards()}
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
 if(G.set)readPanel();
 const pl=playById(G.pid),buttons=[G.set?["Snap!",snap,true]:["Aufstellen",lineUp,true]];
 if(G.dn==4&&!drillMode()&&!G.two)buttons.push(["Punt",()=>{if(gameMode())return startPunt();G.kicked=true;G.t=0;endDrive("Punt.")}]);
 if(gameMode()&&!G.two&&!G.set&&G.quarter%2==0&&lead("h")>0&&G.dn<4)buttons.push(["Abknien",kneel]);
 if(G.n<=18&&!G.two)buttons.push(["Field Goal",()=>gameMode()?startKick():kick()]);
 snapBar(playName(pl),"off",pl.id,buttons);
 if(pl.gaps)chips("Richtung",pl.gaps.map(([l],i)=>[l,i==dirOf(pl),()=>{G.dirs[pl.id]=i;render()}]));
 if(clocked())chips("Wechsel",[["automatisch",autoWechsel,()=>{autoWechsel=true;choose(G.pid)}],["von Hand",!autoWechsel,()=>{autoWechsel=false;choose(G.pid)}]]);
 if(clocked())chips("Läufer",Object.entries(AIMS).map(([k,l])=>[l,G.aim==k,()=>{G.aim=k;render()}]));
 offenseBook();
 if(G.set||gameMode())return;
 if(drillMode()&&G.clock==B.uhr.start)chips("Rückstand",Object.keys(SCENARIOS).map(k=>[k+" Punkte",drillDeficit==k,()=>{drillDeficit=+k;setMode("drill")}]));
 teamPicks();$("ctl").append(el("br",{}),"Defense: ");
 for(const[k,l]of[["auto","Computer wählt"],...Object.entries(CALLS),...Object.entries(BLUFFS)])btn(l,()=>{G.dcall=k;render()},G.dcall==k)}
function modeSwitch(){
 $("mode").innerHTML="";
 for(const[mode,[label]]of Object.entries(MODI)){
  const b=el("button",{className:"btn",textContent:label});b.setAttribute("aria-pressed",(G.mode||"off")==mode);b.onclick=()=>{if((G.mode||"off")!=mode)setMode(mode)};$("mode").append(b)}
 const t=el("button",{className:"btn",textContent:"Teams …"});t.onclick=teamsUmschalten;$("mode").append(t)}
function defenseControls(){
 const s=G.dsel,key=[s.front,s.cover,s.pressure].join("|"),toSel=([front,cover,pressure])=>({front,cover,pressure});
 snapBar(defName(s),"def",key,[["Snap!",snap,true]]);
 chips("Bluff",[[null,"keiner"],...Object.entries(BLUFFS)].filter(([k])=>!k||bluffOk(k,s)).map(([k,l])=>[l,G.dbluff==k,()=>pickBluff(k)]));
 const quick=(label,list)=>{if(list.length)chips(label,list.map(v=>[defName(toSel(v)),v.join("|")==key,()=>pickDefense(toSel(v))]))};
 quick(`Coach (${lage().text})`,coachDefense());
 quick("★",favs.def.map(k=>k.split("|")).filter(([f,c,p])=>FRONTS[f]&&COVERS[c]&&PRESSURES[p]));
 $("ctl").append(dsketch(s),el("p",{className:"hint",textContent:COVERS[s.cover][1]}));
 chips("Front",Object.entries(FRONTS).map(([k,v])=>[v.name,s.front==k,()=>pickDefense({front:k})]));
 chips("Deckung",Object.entries(COVERS).map(([k,v])=>[v[0],s.cover==k,()=>pickDefense({cover:k})]));
 chips("Druck",Object.entries(PRESSURES).map(([k,v])=>[v.name,s.pressure==k,()=>pickDefense({pressure:k})]));
 if(gameMode())return;
 for(const[label,key2,list]of[["Deine Defense","teamD",TEAMS_D],["Gegner","teamO",TEAMS_O]]){
  const l=el("label",{className:"pick",textContent:label+" "}),sel=el("select",{id:key2});
  for(const k in list)sel.add(new Option(list[k].name,k,false,k==G[key2]));
  sel.onchange=()=>{G[key2]=sel.value;setupDefense()};l.append(sel);$("ctl").append(l)}}
function controls(){
 modeSwitch();$("ctl").innerHTML="";
 if(G.phase=="ask")G.options.forEach(([l,f])=>btn(l,f));
 if(gameMode()&&["setup","post","over"].includes(G.phase))return gameControls();
 if(stMode()&&G.phase!="ask")return ART[spielart()].knoepfe();
 if(G.phase=="pre"){if(defMode())defenseControls();else preSnapControls();const bar=$("ctl").querySelector(".bar");$("ctl").append(bar)}
 if(drillMode()&&(G.phase=="post"||G.phase=="over"))return drillControls();
 if(G.phase=="post")btn(G.newDrive&&G.drive==4?"Ergebnis":G.newDrive?"Nächster Drive":"Nächster Spielzug",next,"go");
 if(G.phase=="over")btn("Neues Spiel",newGame,"go")}

// ---------- Spielfeld ----------
const cv=$("cv"),ROWS=28;let cam=0,cell=20;
// Beim Punt Return rechnet das Spiel mit gedrehtem Feld; die Ansicht dreht es zurück, damit nichts umspringt
const vx=x=>G.flipped?21-x:x,vy=y=>G.flipped?48-y:y;
const X=x=>(vx(x)+G.off)*cell,Y=y=>(vy(y)-cam)*cell;
const playerFont=()=>`bold ${Math.max(8,cell*.45)}px system-ui`;
function draw(){
 const w=cv.clientWidth||360,r=window.devicePixelRatio||1;cell=w/21;
 if(cv.width!=Math.round(w*r)){cv.width=Math.round(w*r);cv.height=Math.round(cell*ROWS*r);cv.style.height=cell*ROWS+"px"}
 const g=cv.getContext("2d");g.setTransform(r,0,0,r,0,0);
 const focus=G.air||(G.phase=="pre"?{y:G.play=="ko"?losY()-9:losY()}:G.carrier||G.ball);
 // die Kamera fährt während des Spielzugs mit, statt zu springen
 const ziel=clamp(vy(focus.y)-(G.flipped?11:17),0,48-ROWS);
 cam=stMode()&&G.phase!="pre"?cam+clamp(ziel-cam,-.7,.7):ziel;
 drawField(g,w);
 if(!defMode()&&G.phase=="pre"&&G.play=="pass")drawRoutes(g);
 drawRunPath(g);
 g.textAlign="center";g.textBaseline="middle";g.font=playerFont();
 for(const p of G.pl)helmet(g,p,X(p.x),Y(p.y));
 for(const p of G.pl)if(p.muede>=B.muede.zeigen&&!p.down){const dr=druckJetzt(),n=G.phase=="pre"?Object.keys(p.skills||{}).length:(symbol(p)?1:0)+(dr&&(p==G.pl[0]||dr.leute.includes(p))?1:0);tropfen(g,X(p.x)+(n?cell*(n*.36+.4):0),Y(p.y),aussen(p))}
 for(const p of G.pl)abzeichen(g,p,X(p.x),Y(p.y));
 drawSymbols(g);
 drawHaltung(g);
 drawLage(g);
 if(G.air)drawBall(g);
 if(G.lose)drawLose(g);
 g.textBaseline="alphabetic"}
function drawField(g,w){
 // der Rasen selbst wird nie gedreht; nur die Farben der Endzonen folgen den Teams
 const zeile=y=>(y-cam)*cell,oben=G.flipped?COLOR.offense:COLOR.defense,unten=G.flipped?COLOR.defense:COLOR.offense;
 for(let i=0;i<48;i+=2){g.fillStyle=i<4?oben:i>=44?unten:i%4?"#46894e":"#3f7d46";g.fillRect(0,zeile(i),w,cell*2+1)}
 g.fillStyle="#ffffff66";
 for(let i=4;i<=44;i+=4){g.fillRect(0,zeile(i),w,1);g.font="bold 11px system-ui";g.textAlign="left";const v=(i-4)*2.5;if(v&&v<100)g.fillText(Math.min(v,100-v),4,zeile(i)-3)}
 // Hashmarks im Abstand eines Yards (0,4 Kästchen), NFL-Maß: je 1,23 Kästchen neben der Mitte; dazu Striche an den Seitenlinien
 g.fillStyle="#ffffff99";
 for(let v=1;v<100;v++){const y=zeile(4+v*.4)-.5;for(const x of[9.27,11.73])g.fillRect(x*cell-cell*.2,y,cell*.4,1);g.fillRect(0,y,cell*.25,1);g.fillRect(w-cell*.25,y,cell*.25,1)}
 // Torstangen an beiden Enden, so breit wie der Abstand der Hashmarks zueinander
 g.fillStyle="#ffd23f";
 for(const[y,d]of[[zeile(0)+2,1],[zeile(48)-5,-1]]){g.fillRect((10.5-HASH)*cell,y,2*HASH*cell,3);for(const x of[10.5-HASH,10.5+HASH]){g.beginPath();g.arc(x*cell,y+1.5,cell*.22,0,7);g.fill()}}
 const bar=(y,c)=>{g.fillStyle=c;g.fillRect(0,Y(y)-1.5,w,3)};bar(losY(),COLOR.line);if(G.fd)bar(ENDZONE+G.fd,COLOR.qb)}
function drawRoutes(g){
 g.strokeStyle="#ffffffaa";g.setLineDash([4,3]);g.lineWidth=1.5;
 for(const p of team(0)){
  const f=ROUTES[G.routes[p.id]];if(!f||["QB","OL"].includes(p.pos))continue;
  g.beginPath();g.moveTo(X(p.x),Y(p.y));for(const[a,b]of f(p.x<10.5?-1:1))g.lineTo(X(setX(p.x+a)),Y(p.y+b));g.stroke()}
 g.setLineDash([])}
// Pfeil für die gewählte Laufrichtung
function drawRunPath(g){
 const pd=playById(G.pid),rb=!defMode()&&!stMode()&&G.phase=="pre"&&pd.gaps&&back();
 if(!rb)return;
 const gx=X(fit(pd.gaps[dirOf(pd)][1])),top=Y(losY()-3.5),pts=[[X(rb.x),Y(rb.y)],[gx,Y(losY()+1)],[gx,top]];
 g.strokeStyle=COLOR.qb;g.lineWidth=2.5;g.beginPath();pts.forEach(([x,y],i)=>g[i?"lineTo":"moveTo"](x,y));
 g.moveTo(gx-5,top+6);g.lineTo(gx,top);g.lineTo(gx+5,top+6);g.stroke()}
// Druck wird nur gezeigt, solange der QB beim Passspielzug den Ball hat
function druckJetzt(){
 if(!(G.pass&&!G.playdef.draw&&!G.carrier&&!G.air&&(G.phase=="live"||G.phase=="ask")&&!G.pl[0].down))return null;
 const d=druckAuf();return d.leute.length?d:null}
// Rote Zeichen: "!" oder "!!" beim QB, ein Pfeil zum QB bei jedem, der Druck macht
function drawDruck(g,d){
 if(!d)return;const qb=G.pl[0],r=cell*.4;
 for(const p of[qb,...d.leute]){
  const x=X(p.x)+(symbol(p)?cell*.42:0),y=Y(p.y)+aussen(p)*cell*.95;
  g.fillStyle="#d81e2c";g.strokeStyle="#fff";g.lineWidth=1.5;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.fillStyle="#fff";
  if(p==qb){g.font=`bold ${cell*.6}px system-ui`;g.fillText(d.druck+d.pocket>1?"!!":"!",x,y+.5)}
  else{g.save();g.translate(x,y);g.rotate(Math.atan2(Y(qb.y)-Y(p.y),X(qb.x)-X(p.x)));g.beginPath();g.moveTo(r*.8,0);g.lineTo(-r*.5,-r*.45);g.lineTo(-r*.5,r*.45);g.closePath();g.fill();g.restore()}}
 g.font=`bold ${Math.max(8,cell*.42)}px system-ui`}
function drawSymbols(g){
 const druck=druckJetzt();
 for(const p of G.pl){
  const f=symbol(p);if(!f)continue;const x=X(p.x)-(druck&&druck.leute.includes(p)?cell*.42:0),y=Y(p.y)+aussen(p)*cell*.95;
  g.fillStyle="#fff";g.strokeStyle=COLOR.ink;g.lineWidth=1;g.beginPath();g.arc(x,y,cell*.38,0,7);g.fill();g.stroke();
  g.fillStyle=COLOR.ink;g.font=`bold ${cell*.55}px system-ui`;g.fillText(f,x,y+.5);g.font=`bold ${Math.max(8,cell*.42)}px system-ui`}
 drawDruck(g,druck)}
// leuchtendes Zeichen schräg am Helm: ein Situations-Skill wirkt gerade
function drawLage(g){
 for(const p of G.pl){
  if(!p.lage?.length)continue;const r=cell*.33;
  p.lage.forEach((k,i)=>{const x=X(p.x)+cell*.62+i*r*1.7,y=Y(p.y)-aussen(p)*cell*.42;
   g.save();g.shadowColor="#ffd23f";g.shadowBlur=cell*.7;g.fillStyle="#ffd23f";g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fill();g.restore();
   g.strokeStyle=COLOR.ink;g.lineWidth=1;g.stroke();g.fillStyle=COLOR.ink;g.font=`bold ${Math.round(r*1.7)}px system-ui`;g.fillText(SYM[k],x,y+.5)})}
 g.font=`bold ${Math.max(8,cell*.42)}px system-ui`}
function drawBall(g){
 g.beginPath();g.ellipse(X(G.air.x),Y(G.air.y),cell*.35,cell*.22,-.7,0,7);g.fillStyle="#7a3f17";g.fill();g.strokeStyle="#fff";g.lineWidth=1.5;g.stroke();
 // Zeichen am Ball: wie er kommt, und ob er als enge Spirale fliegt
 const l=[G.air.q&&[G.air.q,G.air.q=="schlecht"?"#d81e2c":"#fff"],G.air.spiral&&["spiral","#ffd23f"]].filter(Boolean),r=cell*.34;
 l.forEach(([k,farbe],i)=>{const x=X(G.air.x)+cell*.6+i*r*2.1,y=Y(G.air.y)-cell*.4;
  g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=farbe;g.fill();g.strokeStyle=COLOR.ink;g.lineWidth=1;g.stroke();
  g.fillStyle=k=="schlecht"?"#fff":COLOR.ink;g.font=`bold ${Math.round(r*1.6)}px system-ui`;g.fillText(SYM[k],x,y+.5)});
 g.font=`bold ${Math.max(8,cell*.42)}px system-ui`}
// wie der Ballträger den Ball hält: locker weit vom Körper (rot umrandet), normal am Arm, fest mitten am Körper
function drawHaltung(g){
 const c=G.carrier;if(!c||G.phase=="pre"||G.air||G.lose||c.down)return;
 const h=c.halt||"normal",dir=(c.side?-1:1)*(G.flipped?-1:1),[dx,dy]={locker:[.85,.25],normal:[.45,.45],fest:[0,.5]}[h];
 g.beginPath();g.ellipse(X(c.x)+dir*dx*cell,Y(c.y)+dy*cell,cell*.26,cell*.17,-.7*dir,0,7);
 g.fillStyle="#7a3f17";g.fill();g.strokeStyle=h=="locker"?"#ff5a4a":"#fff";g.lineWidth=1.3;g.stroke()}
// der freie Ball hüpft und bekommt einen Ring, damit man ihn im Gedränge findet
function drawLose(g){
 const b=G.lose,x=X(b.x),y=Y(b.y),h=Math.abs(Math.sin(b.t*1.3))*cell*.25*(Math.hypot(b.vx,b.vy)>.05?1:0);
 g.beginPath();g.arc(x,y,cell*.6,0,7);g.strokeStyle="#ffd23f";g.lineWidth=2.5;g.stroke();
 g.beginPath();g.ellipse(x,y-h,cell*.38,cell*.24,b.t*.9,0,7);g.fillStyle="#7a3f17";g.fill();g.strokeStyle="#fff";g.lineWidth=1.5;g.stroke()}
// Seitenansicht: Offense blickt nach rechts, Defense nach links
function helmet(g,p,x,y){
 const r=cell*.56,dir=(p.side?-1:1)*(G.flipped?-1:1),ring=p==G.sel?"#fff":p==G.carrier||p==G.ball&&!G.air&&!G.carrier?COLOR.qb:null;
 g.save();g.translate(x,y);if(p.down){g.rotate(dir*1.7);g.globalAlpha=.55}
 if(ring){g.beginPath();g.arc(0,0,r*1.2,0,7);g.strokeStyle=ring;g.lineWidth=2.5;g.stroke()}
 g.scale(dir,1);
 // Schale
 g.beginPath();g.moveTo(r*.45,r*.72);g.lineTo(-r*.35,r*.78);
 g.bezierCurveTo(-r*1.2,r*.5,-r*1.2,-r*.95,0,-r*.95);g.bezierCurveTo(r*.7,-r*.95,r*1.0,-r*.45,r*.95,-r*.05);
 g.lineTo(r*.3,r*.1);g.closePath();
 const farbe=p.side?COLOR.defense:COLOR.offense,schrift=farbe==CLUB.a.color?"#fff":"#1c1003";
 g.fillStyle=farbe;g.fill();g.strokeStyle=schrift;g.lineWidth=1;g.stroke();
 // Gesichtsgitter
 g.beginPath();g.moveTo(r*.55,r*.05);g.lineTo(r*1.12,r*.2);g.lineTo(r*1.02,r*.72);g.lineTo(r*.45,r*.72);g.moveTo(r*.45,r*.42);g.lineTo(r*1.08,r*.45);
 g.strokeStyle="#e6e9ee";g.lineWidth=1.6;g.stroke();g.scale(dir,1);
 g.fillStyle=schrift;if(!p.down)g.fillText(p.nr,-dir*r*.12,-r*.22);
 g.restore()}
// Symbole: kurz nach einer Aktion, bei Rushern solange sie ihren Move ausführen
// Zeichen am Helm und am Ball; die der Skills stehen bei den Skills (skills.js)
const SYM={hoch:"▲",niedrig:"▼",schlecht:"✕",speed:"»",bull:"▲",inside:"↩",shed:"!",pancake:"✸",broke:"✱",tackle:"✕",throw:"➶",catch:"✓",pull:"⇢",...Object.fromEntries(Object.entries(SKILL).map(([k,s])=>[k,s.sym]))};
const fx=(p,k)=>p.fx={k,until:(G.t||0)+9};
function symbol(p){if(G.phase=="pre")return;if(p.fx&&p.fx.until>G.t)return SYM[p.fx.k];if(p.down)return;
 if(p.pull)return SYM.pull;if(p.side&&G.pass&&p.move&&!G.air&&!G.carrier)return SYM[p.move]}

// ---------- Aktualisieren und Eingaben ----------
const drillStatus=()=>`${clockText(clockNow())}${G.running?" läuft":""} · Rückstand ${drillDeficit}${G.score?`, erzielt ${G.score}`:""} · Timeouts ${G.timeouts} · ${G.dn}. & ${G.fd?fmt(yd(G.n-G.fd)):"Goal"}, Ball: ${mark(G.n)}.`;
const defStatus=()=>{const s=G.dstat;return `Defense: ${G.dn}. & ${G.fd?fmt(yd(G.n-G.fd)):"Goal"}, Ball: ${mark(G.n)}. Spielzüge ${s.plays}, Ø zugelassen ${fmt(s.plays?s.yards/s.plays:0)}, Sacks ${s.sacks}, Turnovers ${s.turnovers}, TD ${s.td}.`};
const offStatus=()=>{const live=(G.phase=="live"||G.phase=="ask")&&G.carrier;return `${G.score} Punkte. Drive ${G.drive}/4. ${G.dn}. & ${G.fd?fmt(yd(G.n-G.fd)):"Goal"}, Ball: ${mark(G.n)}.`+(live?` Aktuell ${signed(yd(G.n-(G.carrier.y-ENDZONE)))} Yards.`:"")};
// Schlussphase: rote Spielstandzeile; das Banner zur Warnung bleibt bis zum nächsten Snap oder bis man es antippt
function schlussAnzeige(){
 const b=$("warnung");if(G.phase=="live")G.warnung=false;
 $("s").classList.toggle("schluss",drillMode()||gameMode()&&G.phase!="over"&&lastTwo());
 b.hidden=!(gameMode()&&G.warnung);
 if(!b.hidden){b.lastElementChild.textContent=`${G.quarter}. Viertel · ${clockText(G.clock)} · Die Uhr steht`;b.onclick=()=>{G.warnung=false;b.hidden=true}}}
const statusText=()=>gameMode()?gameStatus():stMode()?ART[spielart()].status():drillMode()?drillStatus():defMode()?defStatus():offStatus();
function render(ticking){
 $("s").textContent=statusText();schlussAnzeige();
 draw();if(!ticking||G.phase!="live"){controls();statsPanel()}profile()}
const fieldPoint=e=>{const b=cv.getBoundingClientRect();return{x:vx((e.clientX-b.left)/cell-G.off),y:vy((e.clientY-b.top)/cell+cam)}};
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
