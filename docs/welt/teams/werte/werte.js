// Erzeugt aus einem Kaderprofil (falken.tsv) mit der Laufbahn des Spiels die Werte und schreibt die Tabelle zum Laden.
// Aufruf: node docs/welt/teams/werte/werte.js falken [Spiele je Art] [voll,ohne,offense,defense,liga] [Runden für Yards]     schreibt falken_spiel.tsv, prüft und misst
// Jede Beförderung nimmt den nächsten erlaubten Wunsch-Skill. Punkte gehen bevorzugt in „Stark“, nie in „Schwach“.
const fs=require('fs'),path=require('path'),os=require('os'),wurzel=path.resolve(__dirname,'../../../..');
const {chromium,inDerSeite}=require(wurzel+'/tests/helfer');
const team=process.argv[2]||"falken",N=+process.argv[3]||0,SAAT=119;
const laden=team=>{const roh=fs.readFileSync(`${__dirname}/${team}.tsv`,'utf8').trim().split('\n').map(z=>z.split('\t')),kopf=roh[1];
 return{name:roh[0][1],profile:roh.slice(2).map(z=>Object.fromEntries(kopf.map((k,i)=>[k,z[i]||""])))}};
const{name,profile}=laden(team);
// läuft in der Seite
function vorbereiten(){
 const liste=(t,o)=>t.split(",").map(x=>x.trim()).filter(Boolean).map(n=>{const k=Object.keys(o).find(k=>(o[k].name||o[k])==n);if(!k)throw Error("unbekannt: "+n);return k});
 window.posVon=p=>{const r=p.Rolle;return({LT:"OL",LG:"OL",C:"OL",RG:"OL",RT:"OL",OT:"OL",OG:"OL",DE:"DL",DT:"DL",NT:"DL",WILL:"LB",MIKE:"LB",SAM:"LB",OLB:"LB",SS:"S",FS:"S",Nickel:"CB"})[r]||r};
 window.bauen=(p,{wuensche=true,r=rnd}={})=>{
  const pos=posVon(p),typ=Object.keys(ARCHETYP[pos]).find(k=>ARCHETYP[pos][k].name==p.Archetyp);if(!typ)throw Error(p.Name+": Archetyp "+p.Archetyp);
  const s=anwaerter(pos,{typ,volk:p.Volk,talent:+p.Talent,r}),offen=liste(p["Wunsch-Skills"],SKILL),stark=liste(p.Stark,ATTR),schwach=liste(p.Schwach,ATTR);
  for(const k of offen)if(!LERNBAR[pos].includes(k))throw Error(`${p.Name}: ${SKILL[k].name} kann ${pos} nicht lernen`);
  for(const k of[...stark,...schwach])if(!(k in s.a))throw Error(`${p.Name}: ${ATTR[k]} fehlt bei ${pos}`);
  while(s.grad<+p.Grad){
   if(!wuensche){befoerdern(s,vorschlag(s,r));continue}
   const i=offen.findIndex(k=>darfSkill(s,k)),skill=i<0?null:offen.splice(i,1)[0],werte={};let da=AUFSTIEG.punkte+(s.rest||0);
   for(let n=0;n<20&&da>0;n++){const l=Object.keys(s.a).filter(k=>!schwach.includes(k)&&s.a[k]+(werte[k]||0)<grenze(s,k)&&preis(s,k)<=da&&!(pos=="DL"&&k=="cov"));if(!l.length)break;
    const k=ziehe(l,k=>stark.includes(k)?10:typVon(s).stark.includes(k)?5:1,r);werte[k]=(werte[k]||0)+1;da-=preis(s,k)}
   befoerdern(s,{skill,werte})}
  s.uebrig=offen.map(k=>SKILL[k].name);s.stark=stark;s.schwach=schwach;return s};
 window.anlegen=(key,profile,opt)=>{const k={};for(const p of profile)if(p.Platz){const id=p.Platz=="K"?"K1":p.Platz=="P"?"P1":p.Platz,s=bauen(p,opt);k[id]={name:p.Name,nr:+p.Nr,role:grundSpieler(id).role,a:s.a,skills:s.skills,body:s.body,art:p.Archetyp,laufbahn:s}}
  const teil=d=>Object.fromEntries(Object.entries(k).filter(([id])=>istDefense(id)==d)),grad=d=>{const l=Object.entries(teil(d)).filter(([id])=>!ERSATZ.includes(id)&&!/^[KP]/.test(id));return l.reduce((a,[,p])=>a+p.laufbahn.grad,0)/l.length};
  TEAMS_O[key]={name:key,grad:grad(false),mod:{},kader:teil(false),kicker:"K1",punter:"P1"};TEAMS_D[key]={name:key,grad:grad(true),mod:{},kader:teil(true)};return[grad(false),grad(true)]}}
// art: voll | ohne (nur Archetyp, ohne Wünsche) | offense, defense (nur diese Hälfte vom Team, der Rest erzeugt) | liga (Gegenprobe)
// nur:QB, nur:RB+FB …: nur diese Positionen vom Team, der Rest erzeugt
// gegen:rammer: das andere echte Team | buch:rammer: dasselbe, jedes Team mit seinem Playbook
// tausch:rammer:QB+RB: gegen das echte Team, aber diese Positionen bekommen wir vom Gegner
// lauf40:falken: wie buch, aber unser Team läuft in 40 % der Fälle zusätzlich auf jeden Fall
// starqb, starqb-ohne: der Gegner hat immer einen Star als Quarterback 
// gleich, gleich-ohne: der Gegner hat auf jedem Platz denselben Grad wie wir | qb5: unser Quarterback nur auf K 5
function spielen({profile,seed,anzahl,art,gegner,buecher}){
 still();computerSpielt();startwert(seed);window.draw=()=>{};
 teamErzeugen("x","x",ligaGrade());const[XO,XD]=[TEAMS_O.x,TEAMS_D.x];if(art=="qb5")profile=profile.map(p=>p.Platz=="QB"?{...p,Grad:5,Talent:3,"Wunsch-Skills":""}:p);
 if(art!="liga")anlegen("x",profile,{wuensche:!art.endsWith("ohne")});
 if(art.startsWith("nur:")){const g=art.slice(4).split("+"),hat=id=>g.some(k=>id.replace(/\d/g,"")==k);for(const[T,X]of[[TEAMS_O,XO],[TEAMS_D,XD]])for(const id in X.kader)if(hat(id)&&T.x.kader[id])X.kader[id]=T.x.kader[id];TEAMS_O.x=XO;TEAMS_D.x=XD}
 if(art=="offense")TEAMS_D.x=XD;if(art=="defense")TEAMS_O.x=XO;const g=ligaGrade();if(art.startsWith("starqb")&&g.QB<7){const stars=Object.keys(g).filter(k=>g[k]>=7&&!istDefense(k)),k=stars[rnd()*stars.length|0];[g.QB,g[k]]=[g[k],g.QB]}
 if(art.startsWith("gleich"))for(const p of profile)if(p.Platz)g[p.Platz=="K"?"K1":p.Platz=="P"?"P1":p.Platz]=+p.Grad;
 teamErzeugen("y","y",g);if(gegner)anlegen("y",gegner);
 if(art.startsWith("tausch:"))for(const T of[TEAMS_O,TEAMS_D])for(const id in T.y.kader)if(art.split(":")[2].split("+").includes(id.replace(/\d/g,"")))T.x.kader[id]=T.y.kader[id];
 // der Computer ruft für uns mehr Läufe auf, nur in dieser Messung
 if(/^lauf\d/.test(art)){const alt=cpuPlay,anteil=+art.match(/\d+/)[0]/100;window.cpuPlay=()=>{const l=PLAYS.filter(p=>p.cat=="Lauf"&&cpuForm(p.form));return G.teamO=="x"&&!lastTwo()&&rnd()<anteil?l[rnd()*l.length|0]:alt()}}
 if(/^(buch|lauf\d+):/.test(art))["x","y"].forEach((k,i)=>{TEAMS_O[k].buch=TEAMS_D[k].buch=buecher[i]});const s={sieg:0,remis:0,px:0,py:0,n:0,ab:0,lz:0,ly:0,pz:0,pyd:0};
 for(let g=0;g<anzahl;g++){const t=g%2,[H,A]=t?["y","x"]:["x","y"];
  Object.assign(spielSetup,{myO:H,myD:H,cpuO:A,cpuD:A});setMode("game");kickoffGame();let i=0;
  while(G.phase!="over"&&i++<1500){
   if(G.phase=="pre"){
    if(G.kickingOff){if(G.poss=="h")koSetup.kick="tief";kickoff()}else if(G.kicking)snapFg(false);else if(G.punting)snapPunt(false);
    else{if(G.poss=="h"){if(G.dn==4&&!G.two&&yd(G.n-G.fd)>1.5){if(G.n>16&&!(G.quarter==4&&lead("h")<0)){startPunt();continue}if(G.n<=16){startKick();continue}}
      const form=playById(G.pid).form;let pl=cpuPlay();if(!G.huddle){const l=PLAYS.filter(q=>q.form==form);pl=l[rnd()*l.length|0]}choose(pl.id);lineUp()}
     else{const c=coachDefense()[0];if(c)pickDefense({front:c[0],cover:c[1],pressure:c[2]})}snap()}
    const zug=!G.kickingOff&&!G.kicking&&!G.punting&&G.teamO=="x"&&playById(G.pid);ablaufen(l=>l[0]);if(zug){const q=zug.type=="pass"?["pz","pyd"]:["lz","ly"];s[q[0]]++;s[q[1]]+=G.gain||0}}
   else{knoepfe();const l=[...document.querySelectorAll('#ctl .btn')];document.getElementById("ctl").innerHTML="";if(!l.length)break;l[0].click()}}
  if(G.phase!="over"){s.ab++;continue}
  const[px,py]=t?[G.pts.a,G.pts.h]:[G.pts.h,G.pts.a];s.n++;s.px+=px;s.py+=py;if(px>py)s.sieg++;else if(px==py)s.remis++}
 return s}
// Yards je Lauf und je Passspielzug aus 1. & 10 gegen erzeugte Defenses; ohne Profil spielt eine erzeugte Offense
function yards({profile,seed,anzahl}){
 still();computerSpielt();startwert(seed);const e={run:[0,0,0],pass:[0,0,0]};
 if(profile)anlegen("x",profile);
 for(let i=0;i<anzahl;i++){if(!profile)teamErzeugen("x","x",ligaGrade());teamErzeugen("y","y",ligaGrade());
  for(const pl of PLAYS.filter(q=>q.form<12)){newGame();G.teamO="x";G.teamD="y";if(pl.gaps)G.dirs[pl.id]=i%pl.gaps.length;setup();choose(pl.id);lineUp();snap();if(!ablaufen())continue;
   const z=e[pl.type=="pass"?"pass":"run"],y=G.gain||0;z[0]++;z[1]+=y;z[2]+=y*y}}
 return e}
(async()=>{const b=await chromium.launch(),err=[];
 const neu=async()=>{const p=await b.newPage();p.on('pageerror',e=>err.push(e.message));await p.goto('file://'+wurzel+'/index.html');await p.evaluate(inDerSeite);await p.evaluate(vorbereiten);return p};
 const p=await neu();
 const e=await p.evaluate(({profile,name,SAAT})=>{still();startwert(SAAT);const grad=anlegen("welt",profile);let text=teamText("welt","welt",name).split("\n");
  // Plätze, die das Team nicht besetzt, füllt das Spiel selbst aus dem Grundkader
  const da=new Set(profile.map(p=>p.Platz));text=text.filter((z,i)=>i<4||da.has(z.split("\t")[0])).join("\n");
  const t=teamLesen(text),uebrig=[],treffer={};
  // Vergleich: derselbe Grad und dieselbe Position, Archetyp zufällig
  const schnitt={},mittel=(pos,g,k)=>{const q=pos+g;if(!schnitt[q]){const l=Array.from({length:300},()=>spielerAufGrad(pos,g));schnitt[q]=Object.fromEntries(Object.keys(l[0].a).map(k=>[k,l.reduce((a,s)=>a+s.a[k],0)/300]))}return schnitt[q][k]};
  const einzel={};
  for(const wuensche of[false,true]){let sj=0,sn=0,wj=0,wn=0;for(const p of profile)for(let i=0;i<100;i++){const s=bauen(p,{wuensche});if(wuensche&&!i&&s.uebrig.length)uebrig.push(p.Name+": "+s.uebrig);
    for(const k of s.stark){const ok=s.a[k]>mittel(s.pos,s.grad,k);sn++;sj+=ok;if(wuensche)(einzel[p.Name+" stark "+ATTR[k]]||=[0])[0]+=ok}
    for(const k of s.schwach){const ok=s.a[k]<mittel(s.pos,s.grad,k);wn++;wj+=ok;if(wuensche)(einzel[p.Name+" schwach "+ATTR[k]]||=[0])[0]+=ok}}
   treffer[wuensche?"mit Wünschen":"nur Archetyp"]=[sj/sn,wj/wn]}
  const liga=[0,0];for(let i=0;i<300;i++){teamErzeugen("l","l",ligaGrade());liga[0]+=TEAMS_O.l.grad/300;liga[1]+=TEAMS_D.l.grad/300}
  return{text,fehlen:t.fehlen,uebrig,treffer,grad,liga,niedrig:Object.entries(einzel).filter(([,v])=>v[0]<70)}},{profile,name,SAAT});
 fs.writeFileSync(`${__dirname}/${team}_spiel.tsv`,e.text+"\n");
 const pz=x=>(x*100).toFixed(0)+" %",ohne=profile.filter(q=>!q.Platz).map(q=>q.Name);
 console.log(`${name}: ${profile.length} Spieler, geladen ohne Fehler. Unbesetzt: ${e.fehlen.join(", ")||"nichts"}. Ohne Platz: ${ohne.join(", ")||"niemand"}`);
 console.log("Nicht erfüllte Skill-Wünsche:",e.uebrig.join("; ")||"keine");
 for(const[k,[s,w]]of Object.entries(e.treffer))console.log(`${k}: „Stark“ über dem Schnitt ${pz(s)}, „Schwach“ darunter ${pz(w)}`);
 console.log("Unter 70 %:",e.niedrig.map(([k,v])=>`${k} ${v[0]} %`).join("; ")||"nichts");
 console.log(`Durchschnittsgrad der Stammspieler: Offense ${e.grad[0].toFixed(1)} (Liga ${e.liga[0].toFixed(1)}), Defense ${e.grad[1].toFixed(1)} (Liga ${e.liga[1].toFixed(1)})`);
 await p.close();
 if(N){const arten=(process.argv[4]||"voll,liga").split(","),jobs=arten.flatMap(art=>Array.from({length:Math.ceil(N/10)},(_,i)=>({art,profile,seed:i+1,anzahl:10,...(/^(gegen|buch|tausch|lauf\d+):/.test(art)?{gegner:laden(art.split(":")[1]).profile,buecher:[team,art.split(":")[1]]}:{})}))),erg={};
  await Promise.all(Array.from({length:os.cpus().length},async()=>{let j;while(j=jobs.shift()){const q=await neu(),r=await q.evaluate(spielen,j).catch(x=>(err.push(x.message.slice(0,300)),null));await q.close();const s=erg[j.art]||={};if(r)for(const k in r)s[k]=(s[k]||0)+r[k]}}));
  for(const art of arten){const s=erg[art],q=(s.sieg+s.remis/2)/s.n;console.log(`Gegner ${/:/.test(art)&&!/^nur/.test(art)?art:"erzeugt, "+art}: gewinnt ${pz(q)} ±${(196*Math.sqrt(q*(1-q)/s.n)).toFixed(0)}, Punkte ${(s.px/s.n).toFixed(1)} : ${(s.py/s.n).toFixed(1)}, n=${s.n}, abgebrochen ${s.ab}. Eigene Züge: ${pz(s.lz/(s.lz+s.pz))} Läufe (${(s.ly/s.lz).toFixed(1)} Yards), Pässe ${(s.pyd/s.pz).toFixed(1)} Yards`)}}
 if(process.argv[5]){for(const[was,pr]of[[name,profile],["erzeugt",null]]){const l=await Promise.all(Array.from({length:os.cpus().length},async(_,i)=>{const q=await neu(),r=await q.evaluate(yards,{profile:pr,seed:i+1,anzahl:+process.argv[5]}).catch(x=>(err.push(x.message.slice(0,300)),null));await q.close();return r}));
  const t=k=>{const[n,y,yy]=[0,1,2].map(j=>l.reduce((a,x)=>a+(x?.[k][j]||0),0)),m=y/n;return`${m.toFixed(2)} ±${(1.96*Math.sqrt((yy/n-m*m)/n)).toFixed(2)} (n=${n})`};console.log(`Yards, Offense ${was}: Lauf ${t("run")}, Pass ${t("pass")}`)}}
 if(err.length)console.log("FEHLER",err.slice(0,3));await b.close();process.exit(err.length?1:0)})().catch(e=>{console.error(e.message.slice(0,600));process.exit(1)});
