// Jeder gegen jeden: die acht echten Kader mit ihren Trainern und Playbooks, ganze Spiele im Spielkern ohne Browser.
// Aufruf: node docs/welt/teams/werte/liga.js [Spiele je Paarung] [Teams wie falken,rammer] [Verzeichnis mit anderen Profilen] [gleich|fest] [nur=sturm] [saat=500000]
// "fest": die fertigen Werte aus *_spiel.tsv, so wie sie ins Spiel kommen; sonst wird jeder Kader alle zehn Spiele neu ausgewürfelt
// "nur=sturm": nur Paarungen mit diesem Team, gibt eine Zeile aus. "gleich": alle haben dieselben erzeugten Spieler, nur Trainer und Playbook unterscheiden sich
const path=require('path'),fs=require('fs'),wurzel=path.resolve(__dirname,'../../../..');
const{verteilt}=require(wurzel+'/tests/kern'),{laden,vorbereiten}=require('./profil');
const ALLE="sturm gold falken amt schatten rammer jaeger mauer".split(" ");
const FEST=process.argv.slice(2).filter(a=>!["gleich","fest"].includes(a)&&!a.includes("=")),N=+FEST[0]||100,T=FEST[1]&&FEST[1]!="alle"?FEST[1].split(","):ALLE,ORT=FEST[2]&&FEST[2]!="-"?FEST[2]:__dirname;
const GLEICH=process.argv.includes("gleich"),WURF=process.argv.includes("fest"),SAAT=+(process.argv.find(a=>a.startsWith("saat="))?.slice(5)||0),NUR=process.argv.find(a=>a.startsWith("nur="))?.slice(4).split(",");
// Schleife wie in tests/messung/trainer.js: h und a wählen beide wie der Computer
function block({x,y,px,py,seed,anzahl,gleich}){
 still();computerSpielt();startwert(seed);window.draw=()=>{};const huddle=B.uhr.huddle;
 if(gleich){for(const k of["x","y"])teamErzeugen(k,k,ligaGrade())}else for(const[k,p]of[["x",px],["y",py]])if(typeof p=="string"){kaderAnmelden(k,k,teamLesen(p).kader);TEAMS_O[k].frei=TEAMS_D[k].frei=true}else anlegen(k,p)
 const s={n:0,ab:0};for(const k of["x","y"])Object.assign(s,{[k+"sieg"]:0,[k+"pkt"]:0,[k+"lz"]:0,[k+"ly"]:0,[k+"pz"]:0,[k+"py"]:0});
 for(let g=0;g<anzahl;g++){const t=g%2,[H,A]=t?["y","x"]:["x","y"],buch={x,y};
  for(const k of["x","y"])TEAMS_O[k].buch=TEAMS_D[k].buch=buch[k];
  Object.assign(spielSetup,{myO:H,myD:H,cpuO:A,cpuD:A,trainer:{h:buch[H],a:buch[A]}});setMode("game");kickoffGame();let i=0;
  while(G.phase!="over"&&i++<2500){
   if(G.phase=="pre"){let pl=null;
    if(G.kickingOff)kickoff();else if(G.kicking)snapFg(false);else if(G.punting)snapPunt(false);
    else{if(G.poss=="h"){if(G.dn==4&&!G.two){const T=trainerVon("off"),w=yd(G.n-G.fd);if(!(w<=(T?.mut??1.5)&&G.n<=(T?.mut>2?26:22)||G.quarter==4&&lead("h")<0&&G.clock<120)){if(G.n<=16)startKick();else startPunt();continue}}
      choose(cpuPlay().id);lineUp()}
     else{const b=buchVon("def"),front=b?cpuFront(b):"43",call=pickCall(),T=trainerVon("def"),q=T?trainerSpec(T,call):CALL_SPEC[call],bl=T?trainerBluff(T,call):null;
      G.dbluff=null;pickDefense({front,cover:q.cover=="man"?"c1":q.cover,pressure:q.pressure||"none"});if(bl&&bluffOk(bl,G.dsel))pickBluff(bl)}
     pl=playById(G.pid);const k=G.poss=="h"?H:A;snap();ablaufen(l=>l[0]);const y=G.gain||0;if(pl.cat=="Lauf"){s[k+"lz"]++;s[k+"ly"]+=y}else{s[k+"pz"]++;s[k+"py"]+=y}continue}
    ablaufen(l=>l[0])}
   else{B.uhr.huddle=G.poss=="h"?(B.uhr.huddle=huddle,huddleZeit()):huddle;const w=weiter();B.uhr.huddle=huddle;if(!w)break}}
  if(G.phase!="over"){s.ab++;continue}
  const[a,b]=t?[G.pts.a,G.pts.h]:[G.pts.h,G.pts.a];s.n++;s.xpkt+=a;s.ypkt+=b;s.xsieg+=a>b?1:a==b?.5:0;s.ysieg+=b>a?1:a==b?.5:0}
 return s}
(async()=>{const P=Object.fromEntries(T.map(t=>{const p=laden(t,ORT);if(WURF)p.profile=fs.readFileSync(`${ORT}/${t}_spiel.tsv`,"utf8");return[t,p]})),jobs=[],Q={},S=Object.fromEntries(T.map(t=>[t,{}]));
 T.forEach((x,i)=>T.slice(i+1).forEach((y,j)=>{if(!NUR||NUR.includes(x)||NUR.includes(y))for(let k=0;k<Math.ceil(N/10);k++)jobs.push({x,y,px:P[x].profile,py:P[y].profile,seed:SAAT+1000*(i*10+j)+k+1,anzahl:10,gleich:GLEICH})}));
 let ab=0;const{err}=await verteilt(jobs,block,{vor:`(${vorbereiten})()`,fertig(s,j){ab+=s.ab;const q=Q[j.x+":"+j.y]||={n:0,s:0};q.n+=s.n;q.s+=s.xsieg;
  for(const[k,t,g]of[["x",j.x,"y"],["y",j.y,"x"]]){const z=S[t];for(const f of["sieg","pkt","lz","ly","pz","py"])z[f]=(z[f]||0)+s[k+f];z.n=(z.n||0)+s.n;z.geg=(z.geg||0)+s[g+"pkt"]}}});
 const quote=(a,b)=>Q[a+":"+b]?100*Q[a+":"+b].s/Q[a+":"+b].n:100-100*Q[b+":"+a].s/Q[b+":"+a].n,ges=t=>100*S[t].sieg/S[t].n,O=[...T].sort((a,b)=>ges(b)-ges(a)),k=(x,n=1)=>x.toFixed(n).replace(".",",");
 if(NUR){for(const t of NUR){const z=S[t];console.log(`${P[t].name}: ${ges(t).toFixed(1)} % ±${(98/Math.sqrt(z.n)).toFixed(0)}, ${k(z.pkt/z.n)} : ${k(z.geg/z.n)}, Lauf ${k(z.ly/z.lz)}, Pass ${k(z.py/z.pz)}, n=${z.n}${err.length?" FEHLER "+err[0]:""}`)}process.exit(err.length?1:0)}
 console.log(`| | ${O.map(t=>P[t].name).join(" | ")} | **Schnitt** |\n|---|${"---|".repeat(O.length+1)}`);
 for(const t of O)console.log(`| **${P[t].name}** | ${O.map(g=>g==t?"–":quote(t,g).toFixed(0)).join(" | ")} | **${ges(t).toFixed(0)} %** |`);
 console.log(`\n| Team | Punkte je Spiel | Läufe | Yards je Lauf | Yards je Pass |\n|---|---|---|---|---|`);
 for(const t of O){const z=S[t];console.log(`| ${P[t].name} | ${k(z.pkt/z.n)} : ${k(z.geg/z.n)} | ${(100*z.lz/(z.lz+z.pz)).toFixed(0)} % | ${k(z.ly/z.lz)} | ${k(z.py/z.pz)} |`)}
 const n=S[T[0]].n;console.log(`\n${n} Spiele je Team (±${(98/Math.sqrt(n)).toFixed(1)}), je Paarung ${n/(T.length-1)} (bis ±${(98/Math.sqrt(n/(T.length-1))).toFixed(0)}), abgebrochen ${ab}`);
 if(err.length)console.log("FEHLER",err.slice(0,3));process.exit(err.length?1:0)})().catch(e=>{console.error(e.stack.slice(0,800));process.exit(1)});
