// AUFSTIEG: der Laufbahn-Modus. Ein eigenes Team ab K 1, Erfahrung nach jedem Spiel, Beförderung zwischen den Spielen.
// Gespeichert wird im Browser. Die Regeln (Grade, Preise, Grenzen, Erfahrung) stehen in laufbahn.js.

// was ein Skill tut, in einem Satz
const SKILLTEXT={
 lunge:"Wird langsamer müde.",aufsteher:"Ist schneller wieder auf den Beinen.",clutch:"Besser im 4. Viertel, wenn es knapp ist.",third:"Besser beim 3. und 4. Versuch.",twomin:"Besser in den letzten zwei Minuten einer Halbzeit.",kapitaen:"Hebt die Mentalität aller Mitspieler auf dem Feld.",
 juke:"Weicht dem Tackler mit einem Schritt aus.",truck:"Läuft den Tackler um.",stiff:"Hält den Gegner mit dem freien Arm weg.",wirbel:"Dreht sich aus dem Tackle. Misslingt es, kostet es Raum.",haende:"Verliert den Ball seltener.",redzone:"Besser auf den letzten 20 Yards vor der Endzone.",comeback:"Besser bei Rückstand in der zweiten Halbzeit.",
 spiral:"Wirft öfter enge Spiralen: schneller und leichter zu fangen.",quick:"Holt kürzer aus, Druck stört den Wurf weniger.",onrun:"Wirft genauer aus der Bewegung.",pocket:"Weicht manchmal einem sicheren Sack aus.",
 traffic:"Fängt besser, wenn ein Gegner ganz nah ist.",toetap:"Bringt an der Seitenlinie die Füße noch ins Feld.",highpoint:"Holt hohe Bälle im Sprung.",diving:"Wirft sich nach knapp verfehlten Bällen.",onehand:"Fängt manchmal trotz verlorenem Duell.",yac:"Nimmt nach dem Fang schneller Tempo auf.",
 rip:"Reißt sich mit Kraft am Blocker vorbei.",swim:"Kommt mit einem Armzug leichter am Blocker vorbei.",club:"Schlägt die Arme des Blockers weg und macht Druck.",spin:"Dreht sich am Blocker vorbei. Misslingt es, steht er fest.",shed:"Löst sich beim Lauf eher vom Block.",hechtpd:"Wirft sich nach dem Ball, der knapp außer Reichweite ist. Daneben liegt er.",deflect:"Fälscht Pässe an der Line ab.",
 drive:"Schiebt beim Laufblock weiter.",pull:"Blockt besser, wenn er zur Seite herausläuft.",second:"Lässt seinen Gegner stehen und nimmt sich einen Linebacker vor.",flach:"Legt Gegner öfter flach.",getlow:"Kommt im Block tiefer unter den Gegner.",
 anchor:"Steht fest gegen Kraft.",punch:"Stoppt Armtechniken früh.",mirror:"Bleibt vor schnellen Rushern.",cut:"Geht an die Beine: Der Rusher liegt oder ist frei.",
 swat:"Schlägt Pässe leichter weg.",loose:"Schlägt den gefangenen Ball wieder heraus.",ballhawk:"Fängt öfter selbst ab.",lockdown:"Sein Gegenspieler ist schwerer anzuspielen.",wrap:"Tackelt sicherer.",hecht:"Hechtet Läufern hinterher, die schon vorbei sind.",goalline:"Besser auf den letzten 5 Yards vor der eigenen Endzone.",hitstick:"Trifft hart ohne Abzug, der Ball geht öfter verloren.",
 retace:"Gefährlicher bei Returns, der erste Tackle geht oft daneben.",gunner:"Ist bei Kicks schneller beim Returner.",blockart:"Kommt öfter an Kicks heran.",ice:"Bleibt beim Kick unter Druck ruhig.",coffin:"Trifft mit dem Punt eher das Aus kurz vor der Endzone."};

// ---------- Team ----------
// {name, spiele, siege, remis, kader: {Platz: {name, nr, role, volk..., s (Laufbahn mit ep)}}}
let laufteam=null;
const LAUF_KEY="rs-laufbahn",POSKURZ={OL:"OL",CB:"CB",S:"S"};
function laufteamAnmelden(){
 if(!laufteam){delete TEAMS_O.laufbahn;delete TEAMS_D.laufbahn;return}
 const k=Object.fromEntries(Object.entries(laufteam.kader).map(([id,p])=>[id,{name:p.name,nr:p.nr,role:p.role,a:p.s.a,skills:p.s.skills,body:p.s.body,art:typVon(p.s).name,laufbahn:p.s}]));
 kaderAnmelden("laufbahn",laufteam.name,k)}
function laufSpeichern(){laufteamAnmelden();try{laufteam?localStorage.setItem(LAUF_KEY,JSON.stringify(laufteam)):localStorage.removeItem(LAUF_KEY)}catch{}}
function laufteamGruenden(name,r=rnd){
 const kader={},namen=new Set;
 for(const[id,p]of Object.entries(kaderErzeugen(1,r)))kader[id]={name:spielerName(p.laufbahn.volk,namen,r),nr:p.nr,role:p.role,s:{...p.laufbahn,ep:0}};
 laufteam={name:sauber(name)||"Anwärter",spiele:0,siege:0,remis:0,kader};laufSpeichern()}
try{const t=JSON.parse(localStorage.getItem(LAUF_KEY));if(t?.kader&&Object.keys(PLATZ).every(id=>t.kader[id]?.s?.pos)){
 // Teams von vor dem 02.01.2027 können Namen haben, die es nicht mehr gibt (siehe NAMEN)
 const namen=new Set(Object.values(t.kader).map(p=>p.name));for(const p of Object.values(t.kader))if(/^(Birken|Buchen)/.test(p.name))p.name=spielerName("Elf",namen);
 laufteam=t;laufteamAnmelden()}}catch{laufteam=null}
const laufLeute=()=>Object.entries(laufteam.kader).map(([id,p])=>({id,...p}));
const bereit=p=>p.s.grad<MAX_GRAD&&p.s.ep>=bedarf(p.s.grad);
const fortschritt=p=>p.s.grad>=MAX_GRAD?1:Math.min(1,p.s.ep/bedarf(p.s.grad));
const teamGrad=()=>{const l=laufLeute().filter(p=>!ERSATZ.includes(p.id)&&!/^[KP]/.test(p.id));return l.reduce((a,p)=>a+p.s.grad,0)/l.length};

// ---------- Spiel ----------
let laufspiel=false,laufVorher=null,letztesSpiel=null;
const LAUF_GEGNER={gleich:["Gleich stark","Ein Team mit eurem Durchschnitt"],liga:["Ligateam","Stars, Stammspieler und Ersatz: viel stärker als Anwärter"]};
function laufspielStarten(art){
 const grad=clamp(Math.round(teamGrad()),1,MAX_GRAD);
 setMode("game");laufVorher={...spielSetup};
 teamErzeugen("laufgegner",art=="liga"?"Ligateam":`Nachbarn, K ${grad}`,art=="liga"?ligaGrade():grad);
 Object.assign(spielSetup,{myO:"laufbahn",myD:"laufbahn",cpuO:"laufgegner",cpuD:"laufgegner",trainer:{h:null,a:null}});laufspiel=true;
 laufbahnZu();startGame()}
// zurück zu den Teams, die vorher eingestellt waren
function laufspielEnde(){
 if(!laufspiel)return;laufspiel=false;G.teamO="falken";G.teamD="liga";
 if(laufVorher)Object.assign(spielSetup,{...laufVorher,qlen:spielSetup.qlen});laufVorher=null;delete TEAMS_O.laufgegner;delete TEAMS_D.laufgegner}
// Erfahrung gutschreiben; st: Statistik des Spiels
function erfahrungGeben(st,seite="h"){
 const gewinn={};
 for(const def of[false,true]){
  const ids=Object.keys(PLATZ).filter(id=>istDefense(id)==def),s=id=>st[(def?1:0)+id+"|"+seite]||{},alle=Math.max(1,...ids.map(id=>s(id)["Einsätze"]||0));
  for(const id of ids){const p=laufteam.kader[id],n=erfahrung(p.s.pos,s(id),(s(id)["Einsätze"]||0)/alle,spielSetup.qlen);gewinn[id]=n;if(p.s.grad<MAX_GRAD)p.s.ep+=n}}
 return gewinn}
function laufspielAuswerten(){
 const{h,a}=G.pts;laufteam.spiele++;if(h>a)laufteam.siege++;else if(h==a)laufteam.remis++;
 letztesSpiel={h,a,ep:erfahrungGeben(G.st)};laufSpeichern();setMode("off");laufbahnAuf("liste")}

// ---------- Ansichten ----------
let laufSicht="team",laufWahl=null; // laufWahl: {id, reiter, skill, werte}
function laufbahnAuf(sicht="team"){laufSicht=laufteam?sicht:"neu";$("menue").hidden=true;$("spiel").inert=true;$("laufbahn").hidden=false;laufZeichnen()}
function laufbahnZu(){$("laufbahn").hidden=true;$("spiel").inert=false;menueZu()}
function laufGehe(sicht){laufSicht=sicht;laufZeichnen();$("laufbahn").scrollTop=0}
const ROEMISCH=n=>"I".repeat(n),volkPos=p=>`${p.role||p.s.pos}, ${typVon(p.s).name}`;
const knopf=(titel,fn,klasse="",info)=>{const b=el("button",{type:"button",className:"btn "+klasse});b.append(el("b",{textContent:titel}));if(info)b.append(el("small",{textContent:info}));b.onclick=fn;return b};
function laufKopf(p,zurueck){
 const k=el("div",{className:"wer"});k.append(el("b",{textContent:p.nr}));
 const t=el("span",{});t.append(el("strong",{textContent:p.name}),el("small",{textContent:`${typVon(p.s).name}, K ${p.s.grad} wird K ${p.s.grad+1}`}));
 const z=el("button",{type:"button",className:"zu",innerHTML:'<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>'});z.setAttribute("aria-label","Zurück");z.onclick=zurueck;
 k.append(t,z);return k}
function laufZeichnen(){
 const box=$("laufbahn"),innen=el("div",{className:"sicht-"+laufSicht}),fuss=el("div",{className:"lauffuss"}),oben=box.querySelector(".rollt")?.scrollTop||0;
 LAUFSICHT[laufSicht](innen,fuss);box.innerHTML="";if(fuss.children.length)innen.append(fuss);box.append(innen);
 const rollt=box.querySelector(".rollt");if(rollt&&laufZeichnen.letzte==laufSicht+laufWahl?.reiter)rollt.scrollTop=oben;laufZeichnen.letzte=laufSicht+laufWahl?.reiter}
const balken=p=>{const i=el("i",{className:"ep"}),b=el("b",{});b.style.width=fortschritt(p)*100+"%";i.append(b);return i};
const LAUFSICHT={
 neu(box,fuss){
  box.append(el("h1",{textContent:"Ein eigenes Team"}),el("p",{textContent:"43 Anwärter, alle auf K 1. Nach jedem Spiel bekommen sie Erfahrung und steigen auf."}));
  const l=el("label",{className:"feld",textContent:"Name des Teams"}),e=el("input",{type:"text",maxLength:24,value:"Anwärter"});l.append(e);box.append(l);
  fuss.append(knopf("Team gründen",()=>{laufteamGruenden(e.value);laufGehe("team")},"go"),knopf("Zurück",laufMenue))},
 team(box,fuss){
  const n=laufLeute().filter(bereit).length,T=laufteam,nieder=T.spiele-T.siege-T.remis;
  box.append(el("h1",{textContent:T.name}),el("p",{textContent:`${T.siege} Siege, ${T.remis} Unentschieden, ${nieder} Niederlagen. Stammspieler im Schnitt K ${komma(teamGrad().toFixed(1))}.`}));
  if(n)box.append(knopf(n==1?"Eine Beförderung":`${n} Beförderungen`,()=>laufGehe("liste"),"gross gelb","Skill und Werte wählen"));
  box.append(el("h2",{textContent:"Nächstes Spiel"}));
  for(const[k,[t,i]]of Object.entries(LAUF_GEGNER))box.append(knopf(t,()=>laufspielStarten(k),"gross",i));
  for(const[titel,def]of[["Offense",false],["Defense",true]]){
   const d=el("details",{className:"kader"});d.append(el("summary",{textContent:titel}));
   for(const p of laufLeute().filter(p=>istDefense(p.id)==def)){const z=el("div",{className:"mann"}),t=el("span",{});t.append(el("b",{textContent:`${p.nr} ${p.name}`}),el("small",{textContent:volkPos(p)}));z.append(t,balken(p),el("b",{textContent:"K "+p.s.grad}));d.append(z)}
   box.append(d)}
  const weg=knopf("Team auflösen",()=>{if(weg.dataset.sicher){laufteam=null;letztesSpiel=null;laufSpeichern();laufGehe("neu")}else{weg.dataset.sicher=1;weg.querySelector("b").textContent="Wirklich auflösen? Das lässt sich nicht zurücknehmen."}},"leise");box.append(weg);
  fuss.append(knopf("Zum Menü",laufMenue))},
 liste(box,fuss){
  const l=laufLeute().filter(bereit),bald=laufLeute().filter(p=>!bereit(p)&&p.s.grad<MAX_GRAD).sort((a,b)=>fortschritt(b)-fortschritt(a)).slice(0,5),s=letztesSpiel;
  if(s){const p=el("p",{className:"endstand"});p.append("Endstand ",el("b",{className:"du",textContent:s.h})," : ",el("b",{className:"er",textContent:s.a}));box.append(p)}
  box.append(el("h1",{textContent:l.length?l.length==1?"Eine Beförderung":`${l.length} Beförderungen`:"Keine Beförderung"}));
  for(const p of l){const b=el("button",{type:"button",className:"kandidat"}),t=el("span",{}),g=el("span",{className:"grad"});t.append(el("strong",{textContent:p.name}),el("small",{textContent:volkPos(p)}));g.append(el("strong",{textContent:"K "+(p.s.grad+1)}),el("small",{textContent:dienstgrad(p.s.grad+1)}));
   b.append(el("b",{textContent:p.nr}),t,g);b.onclick=()=>laufBefoerdern(p.id);box.append(b)}
  if(bald.length){box.append(el("h2",{textContent:"Kurz davor"}));for(const p of bald){const z=el("div",{className:"mann"}),t=el("span",{});t.append(el("b",{textContent:`${p.nr} ${p.name}`}),el("small",{textContent:s?.ep[p.id]?`+${s.ep[p.id]} Erfahrung`:volkPos(p)}));z.append(t,balken(p),el("b",{textContent:"K "+(p.s.grad+1)}));box.append(z)}}
  if(l.length)fuss.append(knopf("Alle nach Empfehlung",()=>{const n=alleBefoerdern();laufSpeichern();laufWahl={fertig:n};laufGehe("sammel")}));
  fuss.append(knopf(l.length?"Später entscheiden":"Zum Team",()=>laufGehe("team"),l.length?"leise":"go"))},
 sammel(box,fuss){
  box.append(el("h1",{textContent:"Alle befördert"}));
  for(const{p,neu}of laufWahl.fertig){const z=el("div",{className:"mann lang"}),t=el("span",{});t.append(el("b",{textContent:`${p.nr} ${p.name}`}),el("small",{textContent:neu}));z.append(t,el("b",{textContent:"K "+p.s.grad}));box.append(z)}
  fuss.append(knopf("Zum Team",()=>laufGehe("team"),"go"))},
 skill(box,fuss){
  const p=laufteam.kader[laufWahl.id],s=p.s,W=laufWahl,gut=empfohleneSkills(s),alle=LERNBAR[s.pos].filter(k=>darfSkill(s,k));
  box.append(laufKopf(p,()=>laufGehe("liste")),el("h2",{textContent:"Wähle einen Skill"}));
  const r=el("div",{className:"reiter"});for(const n of["Empfohlen","Alle"]){const b=el("button",{type:"button",textContent:n});b.setAttribute("aria-pressed",W.reiter==n);b.onclick=()=>{W.reiter=n;laufZeichnen()};r.append(b)}box.append(r);
  const l=el("div",{className:"rollt"}),liste=W.reiter=="Empfohlen"?gut:[...gut,...alle.filter(k=>!gut.includes(k))];
  if(!liste.length)l.append(el("p",{textContent:"Hier ist nichts mehr offen. Unter „Alle“ steht, was er sonst noch lernen kann."}));
  for(const k of liste){const hat=s.skills[k]||0,b=el("button",{type:"button",className:"skill"}),t=el("span",{});b.setAttribute("aria-pressed",W.skill==k);
   t.append(el("b",{textContent:(W.reiter=="Alle"&&gut.includes(k)?"★ ":"")+SKILL[k].name}),el("small",{textContent:SKILLTEXT[k]}));
   b.append(el("i",{className:SKILL[k].gruppe,textContent:SYM[k]}),t,el("strong",{textContent:hat?`${ROEMISCH(hat)} → ${ROEMISCH(hat+1)}`:"neu: I"}));b.onclick=()=>{W.skill=k;laufZeichnen()};l.append(b)}
  box.append(l);
  fuss.append(knopf("Weiter zu den Werten",()=>laufGehe("werte"),"go",W.skill?`${SKILL[W.skill].name} ${ROEMISCH((s.skills[W.skill]||0)+1)}`:"ohne neuen Skill"))},
 werte(box,fuss){
  const p=laufteam.kader[laufWahl.id],s=p.s,W=laufWahl,da=AUFSTIEG.punkte+(s.rest||0),rest=da-Object.entries(W.werte).reduce((a,[k,n])=>a+n*preis(s,k),0);
  const kopf=el("div",{className:"punkte"}),links=el("span",{}),pkt=el("span",{className:"perlen"});links.append(el("h2",{textContent:`Verteile ${da} Punkte`}),pkt);for(let i=0;i<da;i++)pkt.append(el("i",{className:i<rest?"da":""}));pkt.setAttribute("role","img");pkt.setAttribute("aria-label",`${rest} Punkte übrig`);
  kopf.append(links,knopf("Empfehlung",()=>{W.werte=werteVorschlag(s);laufZeichnen()}));box.append(laufKopf(p,()=>laufGehe("skill")),kopf);
  const l=el("div",{className:"rollt"}),stark=Object.keys(s.a).filter(k=>preis(s,k)==1),sonst=Object.keys(s.a).filter(k=>preis(s,k)!=1&&!(s.pos=="DL"&&k=="cov"));
  for(const[titel,was,ks]of[["★ Stärken, empfohlen","je 1 Punkt",stark],["Alle übrigen","je 2 Punkte",sonst]]){
   const h=el("div",{className:"zwischen"});h.append(el("b",{textContent:titel}),el("span",{textContent:was}));l.append(h);
   for(const k of ks){const n=W.werte[k]||0,v=s.a[k]+n,max=grenze(s,k),kann=v<max&&rest>=preis(s,k),z=el("div",{className:"wertzeile"}),t=el("span",{});t.append(el("b",{textContent:ATTR[k]}),el("small",{textContent:v>=max?"Grenze erreicht":"bis "+max}));
    const dreh=(text,d,geht,name)=>{const b=el("button",{type:"button",textContent:text,disabled:!geht,className:d>0&&preis(s,k)==1?"stark":""});b.setAttribute("aria-label",`${ATTR[k]} ${name}`);b.onclick=()=>{W.werte[k]=n+d;if(!W.werte[k])delete W.werte[k];laufZeichnen()};return b};
    z.append(t,dreh("−",-1,n>0,"senken"),el("strong",{className:n?"neu":"",textContent:v}),dreh("+",1,kann,"erhöhen"));l.append(z)}}
  box.append(l);
  fuss.append(knopf("Befördern",()=>{W.vorher={skills:{...s.skills},a:{...s.a}};befoerdernMitEp(p,{skill:W.skill,werte:W.werte});laufSpeichern();laufGehe("urkunde")},"go",rest?`${rest} ${rest==1?"Punkt bleibt":"Punkte bleiben"} für das nächste Mal`:"Alle Punkte verteilt"))},
 urkunde(box,fuss){
  const p=laufteam.kader[laufWahl.id],s=p.s,W=laufWahl,u=el("div",{className:"papier"}),kopf=el("div",{className:"kopfzeile"});
  kopf.append(el("span",{textContent:"Königliche Kurierschule Nr. 4"}),el("h1",{textContent:"Beförderung"}));
  const wer=el("div",{className:"wer"}),t=el("span",{});t.append(el("strong",{textContent:p.name}),el("small",{textContent:`ist ab sofort ${dienstgrad(s.grad)}, K ${s.grad}.`}));wer.append(el("b",{textContent:p.nr}),t);u.append(kopf,wer);
  const zeile=(a,b)=>{const z=el("div",{className:"aenderung"});z.append(el("span",{textContent:a}),el("strong",{textContent:b}));u.append(z)};
  if(W.skill)zeile(SKILL[W.skill].name,W.vorher.skills[W.skill]?`${ROEMISCH(W.vorher.skills[W.skill])} → ${ROEMISCH(s.skills[W.skill])}`:"neu: I");
  for(const k in W.werte)zeile(ATTR[k],`${W.vorher.a[k]} → ${s.a[k]}`);
  u.append(el("p",{textContent:"Die Bezüge bleiben unverändert."}),el("div",{className:"stempel",textContent:"Genehmigt"}));box.append(u);
  const rest=laufLeute().filter(bereit);
  if(rest.length)fuss.append(knopf("Nächster: "+rest[0].name,()=>laufBefoerdern(rest[0].id),"go",rest.length==1?"noch eine Beförderung":`noch ${rest.length} Beförderungen`),knopf("Zur Liste",()=>laufGehe("liste")));
  else fuss.append(knopf("Zum Team",()=>laufGehe("team"),"go"))}};
function laufMenue(){$("laufbahn").hidden=true;$("spiel").inert=false;menueAuf()}
function laufBefoerdern(id){const s=laufteam.kader[id].s;laufWahl={id,reiter:"Empfohlen",skill:empfohleneSkills(s)[0]||LERNBAR[s.pos].find(k=>darfSkill(s,k))||null,werte:{}};laufGehe("skill")}
// die Empfehlung im Dialog: immer dieselbe, der Reihe nach die Stärken, die noch am weitesten von ihrer Grenze weg sind
function werteVorschlag(s){
 const werte={};let da=AUFSTIEG.punkte+(s.rest||0);
 while(da>0){const frei=k=>grenze(s,k)-s.a[k]-(werte[k]||0),l=Object.keys(s.a).filter(k=>frei(k)>0&&preis(s,k)<=da&&!(s.pos=="DL"&&k=="cov"));if(!l.length)break;
  const k=l.sort((a,b)=>preis(s,a)-preis(s,b)||(werte[a]||0)-(werte[b]||0)||frei(b)-frei(a))[0];werte[k]=(werte[k]||0)+1;da-=preis(s,k)}
 return werte}
function befoerdernMitEp(p,wahl){const kosten=bedarf(p.s.grad);befoerdern(p.s,wahl);p.s.ep-=kosten}
function alleBefoerdern(){
 const fertig=[];
 for(const id in laufteam.kader){const p=laufteam.kader[id];let neu=[];
  while(bereit(p)){const skill=empfohleneSkills(p.s)[0]||LERNBAR[p.s.pos].find(k=>darfSkill(p.s,k))||null,werte=werteVorschlag(p.s);befoerdernMitEp(p,{skill,werte});
   neu.push([...skill?[`${SKILL[skill].name} ${ROEMISCH(p.s.skills[skill])}`]:[],...Object.entries(werte).map(([k,n])=>`${ATTR[k]} +${n}`)].join(", "))}
  if(neu.length)fertig.push({p,neu:neu.join("; ")})}
 return fertig}
