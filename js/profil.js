// PROFIL: die Karte zum angetippten Spieler mit Werten, Kraft und Knöpfen, dazu der Schweißtropfen.
const attrGroups=p=>GROUPS.map(([name,keys])=>{
 const w=p.zeigen||p.a,l=keys.filter(k=>w[k]!=null);
 return l.length?`<h3>${name}</h3><dl>${l.map(k=>`<dt>${ATTR[k]}</dt><dd>${w[k]}${k=="spd"?` <small>${sekunden40(w[k]).toFixed(1).replace(".",",")} s</small>`:""}</dd>`).join("")}</dl>`:""}).join("");
function profile(){
 const key=G.sel?.key||G.hover,p=G.pl.find(q=>q.key==key),box=$("info");
 box.hidden=!p||vy(p.y)<cam||vy(p.y)>cam+ROWS;if(box.hidden)return;
 box.innerHTML=`<b>#${p.nr} ${p.name}</b>, ${p.tag||p.pos}${p.move&&G.phase!="pre"?`, ${MOVES[p.move]}`:""}<div>${(p.groesse/100).toFixed(2).replace(".",",")} m · ${p.gewicht} kg</div>${clocked()?kraftBalken(p):""}${attrGroups(p)}${statLine(p)}`;
 if(G.sel?.key==p.key&&!defMode()&&G.phase=="pre"&&G.play=="pass"&&!p.side&&!["QB","OL"].includes(p.pos))box.append(routeButton(p));
 if(p.skills)box.insertAdjacentHTML("beforeend",`<div class="skills">${skillText(p)}</div>`);
 if(p.kapitaen)box.insertAdjacentHTML("beforeend",`<div>Kapitän auf dem Feld: Mentalität +${String(p.kapitaen).replace(".",",")}</div>`);
 if(p.lage?.length)box.insertAdjacentHTML("beforeend",`<div><b>Jetzt aktiv:</b> ${p.lage.map(k=>LAGE[k].name).join(", ")} (+${String(lagenBonus(p.skills,p.lage)).replace(".",",")})</div>`);
 if(G.sel?.key==p.key&&G.phase=="pre"&&(p.side?defMode()&&p.rush:!defMode()&&["OL","TE","FB","RB"].includes(p.pos))){
  const b=el("button",{className:"btn route",textContent:`Technik: ${SKILL[G.technik?.[p.key]]?.name||"automatisch"}`});
  b.onclick=()=>naechsteTechnik(p);box.append(b)}
 if(G.sel?.key==p.key&&wechselbar(p))box.append(wechselButton(p));
 placeBeside(box,p)}
// verbleibende Kraft in Prozent; die Werte darunter sind die ausgeruhten
function wechselButton(p){
 const[id,club]=p.stammKey.slice(1).split("|"),stamm=spielerDaten(id,club),ersatz=p.key!=p.stammKey;
 const b=el("button",{className:"btn route",textContent:ersatz?`Zurück: #${stamm.nr} ${stamm.name}`:"Auswechseln"});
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
function routeButton(p){
 const b=el("button",{className:"btn route",textContent:`Route ändern: ${G.routes[p.id]||"Block"}`});
 b.onclick=()=>{const k=Object.keys(ROUTES);G.routes[p.id]=k[(k.indexOf(G.routes[p.id]||"Block")+1)%k.length];render()};
 return b}
// Abzeichen am Helm: welche Techniken dieser Spieler gelernt hat. Vor dem Snap, sonst wäre es zu voll.
const ABZEICHEN={grund:"#cfd6dd",technik:"#ffffff",spezial:"#ffd23f"};
function abzeichen(g,p,x,y){
 const l=Object.keys(p.skills||{}).filter(k=>!LAGE[k]);if(!l.length||G.phase!="pre")return;
 const r=cell*.34;g.font=`bold ${Math.round(r*1.7)}px system-ui`;
 l.forEach((k,i)=>{const bx=x+(i-(l.length-1)/2)*r*2.1,by=y+aussen(p)*cell*.82;
  g.beginPath();g.arc(bx,by,r,0,7);g.fillStyle=ABZEICHEN[SKILL[k].gruppe];g.fill();g.strokeStyle="#10202e";g.lineWidth=1;g.stroke();
  g.fillStyle="#10202e";g.fillText(SYM[k],bx,by+.5)})}
