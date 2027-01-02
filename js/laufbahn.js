// LAUFBAHN: Besoldungsgrade K 1 bis K 10, Archetypen, Aufstieg und der Generator für Spieler und Teams.
// Ein Anwärter (K 1) entsteht aus GRUND + Archetyp + Volk + etwas Streuung. Jede Beförderung bringt eine Skill-Stufe und drei Punkte.

const MAX_GRAD=10;
// punkte je Beförderung; niveau: Zuschlag auf jeden Startwert
const AUFSTIEG={punkte:3,niveau:0};
const DIENSTGRAD=["Anwärter","Kurier","Oberkurier","Hauptkurier","Kurier auf Lebenszeit"];
const dienstgrad=grad=>DIENSTGRAD[Math.ceil(grad/2)-1];
// Werte des durchschnittlichen Anwärters je Position. Der Schnitt liegt bei 7, die Kernwerte der Position darüber:
// das Passspiel ist auf gute Werfer, Fänger und Blocker abgestimmt und bricht sonst ein (tests/messung/laufbahn.js)
const GRUND={
 QB:{spd:5,agi:6,fus:7,spr:5,str:5,aus:8,acc:10,acm:9,acd:8,arm:9,rel:9,run:5,pas:10,kon:10,dis:8},
 RB:{spd:10,agi:9,fus:8,spr:7,str:8,aus:8,cat:7,rbk:5,pbk:5,rte:6,run:8,pas:5,kon:8,dis:7},
 FB:{spd:6,agi:5,fus:6,spr:6,str:10,aus:8,cat:5,rbk:9,pbk:8,rte:4,run:8,pas:6,kon:8,dis:8},
 TE:{spd:7,agi:6,fus:7,spr:8,str:9,aus:8,cat:8,rbk:8,pbk:7,rte:7,run:8,pas:8,kon:8,dis:8},
 WR:{spd:11,agi:9,fus:8,spr:9,str:5,aus:9,cat:9,rbk:5,rte:9,run:5,pas:8,kon:8,dis:7},
 OL:{spd:4,agi:5,fus:7,spr:4,str:11,aus:8,rbk:9,pbk:9,run:9,pas:8,kon:8,dis:8},
 DL:{spd:6,agi:6,fus:6,spr:6,str:10,aus:7,prs:7,rst:7,tck:7,run:7,pas:6,kon:7,dis:6,cov:1},
 LB:{spd:8,agi:7,fus:7,spr:7,str:8,aus:9,prs:6,rst:7,tck:8,cov:6,cat:5,run:7,pas:7,kon:7,dis:7},
 CB:{spd:10,agi:9,fus:9,spr:9,str:5,aus:9,cov:7,tck:5,cat:6,rst:4,run:5,pas:7,kon:7,dis:6},
 S:{spd:9,agi:8,fus:8,spr:9,str:7,aus:9,cov:7,tck:7,cat:6,rst:6,run:7,pas:7,kon:7,dis:7},
 K:{spd:5,agi:5,fus:6,spr:5,str:5,aus:8,kst:8,kge:8,kon:8,dis:8},
 P:{spd:5,agi:5,fus:6,spr:5,str:5,aus:8,cat:6,pbk:1,rbk:1,run:5,pas:5,pst:8,pge:7,hang:7,kon:8,dis:8}};
// plus/minus: Abweichung vom Grund; stark: kostet beim Aufstieg 1 Punkt statt 2 und reicht höher; skills: empfohlen, der erste ist der Start
const ARCHETYP={
 QB:{stratege:{name:"Stratege",plus:{pas:2,acc:1,kon:1},minus:{arm:1,spd:2,acd:1},stark:["pas","acc","acm","kon","dis"],skills:["pocket","quick","clutch","twomin","kapitaen","third"]},
  kanone:{name:"Kanonenarm",plus:{arm:3,acd:2},minus:{acc:1,pas:1,agi:2},stark:["arm","acd","acm","str","rel"],skills:["spiral","quick","comeback","pocket"]},
  laeufer:{name:"Läufer",plus:{spd:4,agi:2,fus:1},minus:{acd:2,pas:1},stark:["spd","agi","acc","acm","rel"],skills:["onrun","wirbel","comeback","haende"]}},
 RB:{brecher:{name:"Brecher",plus:{str:3,kon:1},minus:{spd:2,cat:2},stark:["str","run","kon","aus"],kg:10,skills:["stiff","haende","redzone","lunge"]},
  flitzer:{name:"Flitzer",plus:{spd:2,agi:2},minus:{str:2,pbk:1,kon:1},stark:["spd","agi","fus","run"],kg:-6,skills:["wirbel","yac","retace","comeback"]},
  faenger:{name:"Fänger",plus:{cat:3,rte:3},minus:{str:2,run:2,rbk:1},stark:["cat","rte","agi","pas"],kg:-4,skills:["yac","toetap","third","haende"]}},
 FB:{vorblocker:{name:"Vorblocker",plus:{rbk:2,str:1},minus:{cat:2,rte:1},stark:["rbk","pbk","str","run"],kg:4,skills:["pull","flach","drive","getlow"]},
  allrounder:{name:"Allrounder",plus:{cat:2,agi:1,rte:1},minus:{rbk:2,str:1},stark:["cat","run","rbk","pbk","kon"],kg:-4,skills:["stiff","pull","haende","redzone"]}},
 TE:{blocker:{name:"Blocker",plus:{rbk:2,pbk:2,str:2},minus:{spd:2,cat:1,rte:2},stark:["rbk","pbk","str","run"],kg:6,skills:["drive","flach","punch","getlow"]},
  faenger:{name:"Fänger",plus:{cat:2,rte:2,spd:1},minus:{rbk:2,pbk:2,str:1},stark:["cat","rte","spr","pas","kon"],kg:-6,skills:["traffic","highpoint","redzone","toetap"]},
  allrounder:{name:"Allrounder",plus:{},minus:{},stark:["cat","rbk","rte","pbk","run"],skills:["stiff","traffic","drive","kapitaen"]}},
 WR:{sprinter:{name:"Sprinter",plus:{spd:3},minus:{rte:2,str:1},stark:["spd","agi","cat","aus"],kg:-4,skills:["yac","retace","diving","wirbel"]},
  routen:{name:"Routenläufer",plus:{rte:3,fus:2,agi:1},minus:{spd:2,spr:2,str:1},stark:["rte","fus","agi","pas","kon"],skills:["toetap","third","yac","haende"]},
  luft:{name:"Luftkämpfer",plus:{spr:2,str:3,cat:1},minus:{spd:2,agi:2,rte:1},stark:["cat","spr","str","kon"],kg:10,cm:8,skills:["highpoint","traffic","onehand","redzone"]}},
 OL:{raeumer:{name:"Räumer",plus:{rbk:2,str:2},minus:{pbk:2,fus:2},stark:["rbk","str","run"],kg:8,skills:["drive","flach","getlow","second"]},
  beschuetzer:{name:"Beschützer",plus:{pbk:2,fus:2},minus:{rbk:2,str:1},stark:["pbk","fus","pas","agi"],kg:-4,skills:["mirror","anchor","punch","cut"]},
  techniker:{name:"Techniker",plus:{run:2,pas:2,kon:1},minus:{str:2},stark:["run","pas","kon","rbk","pbk"],skills:["punch","pull","second","kapitaen"]}},
 DL:{bollwerk:{name:"Bollwerk",plus:{rst:2,str:2},minus:{spd:2,prs:2,agi:2},stark:["rst","str","tck","run"],kg:16,skills:["shed","rip","goalline","getlow"]},
  edge:{name:"Edge Rusher",plus:{spd:3,agi:3,prs:2,fus:2},minus:{str:3,rst:2},stark:["prs","spd","agi","fus"],kg:-16,skills:["swim","spin","third","lunge"]},
  durch:{name:"Durchbrecher",plus:{prs:2,agi:1},minus:{rst:1,aus:1},stark:["prs","str","agi","tck"],skills:["club","rip","deflect","swim"]}},
 LB:{aufraeumer:{name:"Aufräumer",plus:{rst:2,tck:2,run:1,str:1},minus:{cov:2,spd:1,agi:1},stark:["tck","rst","run","str"],kg:4,skills:["wrap","shed","hitstick","goalline"]},
  blitzer:{name:"Blitzer",plus:{prs:3,spd:1,str:1},minus:{cov:2,pas:1,dis:1},stark:["prs","spd","str","agi"],skills:["rip","club","spin","hitstick"]},
  abdecker:{name:"Abdecker",plus:{cov:3,agi:1,cat:1,pas:1},minus:{rst:2,str:2},stark:["cov","pas","agi","tck"],kg:-6,skills:["swat","third","ballhawk","hecht","hechtpd"]},
  allrounder:{name:"Allrounder",plus:{},minus:{},stark:["tck","run","pas","cov","rst"],skills:["wrap","kapitaen","swat","hecht"]}},
 CB:{mann:{name:"Manndecker",plus:{cov:2,agi:1},minus:{cat:2},stark:["cov","agi","fus","spd"],skills:["lockdown","swat","third","clutch"]},
  dieb:{name:"Balldieb",plus:{cat:3,pas:2},minus:{cov:1,dis:2,tck:1},stark:["cat","pas","spr","cov"],skills:["ballhawk","swat","retace","haende"]},
  allrounder:{name:"Allrounder",plus:{tck:1},minus:{},stark:["cov","tck","pas","spd","kon"],skills:["swat","wrap","gunner","hecht"]}},
 S:{box:{name:"Box-Safety",plus:{tck:2,rst:2,str:2},minus:{cov:2,cat:2,spd:1},stark:["tck","rst","run","str"],kg:6,skills:["hitstick","wrap","goalline","loose"]},
  libero:{name:"Libero",plus:{pas:2,cov:2,cat:1},minus:{rst:2,str:2},stark:["pas","cov","cat","spd"],kg:-3,skills:["ballhawk","hecht","third","swat","hechtpd"]},
  allrounder:{name:"Allrounder",plus:{},minus:{},stark:["cov","tck","pas","run","dis"],skills:["wrap","swat","hecht","kapitaen"]}},
 K:{kraft:{name:"Kraft",plus:{kst:3},minus:{kge:3},stark:["kst","str","kon"],skills:["ice"]},praezise:{name:"Präzision",plus:{kge:3},minus:{kst:2},stark:["kge","kon","dis"],skills:["ice"]}},
 P:{kraft:{name:"Kraft",plus:{pst:3},minus:{pge:2},stark:["pst","hang","str"],skills:["coffin"]},praezise:{name:"Präzision",plus:{pge:3,hang:1},minus:{pst:2},stark:["pge","hang","kon"],skills:["coffin"]}}};
// was eine Position überhaupt lernen kann
const JEDER=["lunge","aufsteher","clutch","third","twomin","kapitaen"],TRAEGER=["juke","truck","stiff","wirbel","haende","redzone","comeback"],FAENGT=["traffic","toetap","highpoint","diving","onehand","yac"],
 RUSH=["rip","swim","club","spin","shed","deflect"],BLOCKT=["drive","pull","second","flach","getlow"],PASSBLOCK=["anchor","punch","mirror","cut"],DECKT=["swat","loose","hechtpd","ballhawk","lockdown"],STOPPT=["wrap","hecht","goalline"];
const LERNBAR={QB:[...JEDER,"spiral","quick","onrun","pocket","haende","redzone","comeback","juke","wirbel"],RB:[...JEDER,...TRAEGER,...FAENGT,"retace"],FB:[...JEDER,...TRAEGER,...BLOCKT,"yac"],
 TE:[...JEDER,...TRAEGER,...FAENGT,...BLOCKT,...PASSBLOCK,"gunner"],WR:[...JEDER,...TRAEGER,...FAENGT,"retace","gunner"],OL:[...JEDER,...BLOCKT,...PASSBLOCK],
 DL:[...JEDER,...RUSH,"wrap","goalline","getlow","blockart"],LB:[...JEDER,...RUSH,...DECKT,...STOPPT,"hitstick","blockart","gunner"],
 CB:[...JEDER,...DECKT,...STOPPT,"retace","gunner","haende"],S:[...JEDER,...DECKT,...STOPPT,"hitstick","retace","gunner","blockart"],K:["ice",...JEDER],P:["coffin",...JEDER]};
// Völker sind Neigungen: höchstens ein Punkt je Wert, dazu Körpermaße
const VOLK={Mensch:{plus:[],minus:[],cm:0,kg:1},Zwerg:{plus:["str","aus"],minus:["spd","spr"],cm:-38,kg:.93},Elf:{plus:["agi","fus"],minus:["str","aus"],cm:3,kg:.92},Ork:{plus:["str","run"],minus:["agi","dis"],cm:4,kg:1.06}};
const KOERPER={QB:[189,99],RB:[180,97],FB:[185,112],TE:[195,115],WR:[185,90],OL:[195,142],DL:[192,133],LB:[189,111],CB:[182,87],S:[184,93],K:[183,88],P:[188,97]};
// Talent 1 bis 5 bestimmt, wie weit ein Wert steigen kann. Tempo und Sprungkraft lassen sich kaum lernen
const TALENT={1:{stark:10,sonst:8},2:{stark:11,sonst:9},3:{stark:12,sonst:10},4:{stark:14,sonst:11},5:{stark:15,sonst:12}},ANGEBOREN={spd:2,spr:2};

const typVon=s=>ARCHETYP[s.pos][s.typ];
const grenze=(s,k)=>{const T=TALENT[s.talent],h=typVon(s).stark.includes(k)?T.stark:T.sonst;return Math.min(15,Math.max(s.start[k],ANGEBOREN[k]?Math.min(s.start[k]+ANGEBOREN[k],Math.max(h,s.start[k])):h))};
const preis=(s,k)=>typVon(s).stark.includes(k)&&!ANGEBOREN[k]?1:2;
// Stufe II gibt es ab K 3, Stufe III ab K 6, den Kapitän ab K 5
const darfSkill=(s,k,grad=s.grad+1)=>{const n=(s.skills[k]||0)+1;return LERNBAR[s.pos].includes(k)&&n<=3&&(n<2||grad>=3)&&(n<3||grad>=6)&&(k!="kapitaen"||grad>=5)};
const empfohleneSkills=s=>typVon(s).skills.filter(k=>darfSkill(s,k));
const empfohleneWerte=s=>typVon(s).stark.filter(k=>s.a[k]<grenze(s,k));

// Beförderung: frei gewählter Skill und frei verteilte Punkte {Wert: wie oft}; wirft einen Fehler, wenn es nicht erlaubt ist
function befoerdern(s,{skill,werte={}}){
 if(s.grad>=MAX_GRAD)throw Error("Höher als K 10 geht es nicht.");
 if(skill&&!darfSkill(s,skill))throw Error(`${SKILL[skill]?.name||skill} geht hier nicht.`);
 const kosten=Object.entries(werte).reduce((a,[k,n])=>a+n*preis(s,k),0),da=AUFSTIEG.punkte+(s.rest||0);
 if(kosten>da)throw Error(`Das kostet ${kosten} Punkte, du hast ${da}.`);
 for(const[k,n]of Object.entries(werte))if(!(k in s.a)||n<0||s.a[k]+n>grenze(s,k))throw Error(`${ATTR[k]||k} kann nicht so weit steigen.`);
 for(const[k,n]of Object.entries(werte))s.a[k]+=n;
 if(skill)s.skills[skill]=(s.skills[skill]||0)+1;
 s.grad++;s.rest=da-kosten;return s}
// Vorschlag für eine Beförderung, auch für die Computerteams: meist die Stärken des Archetyps
function vorschlag(s,r=rnd){
 const werte={};let da=AUFSTIEG.punkte+(s.rest||0);
 for(let i=0;i<20&&da>0;i++){
  const l=Object.keys(s.a).filter(k=>s.a[k]+(werte[k]||0)<grenze(s,k)&&preis(s,k)<=da&&!(s.pos=="DL"&&k=="cov"));
  if(!l.length)break;
  const k=ziehe(l,k=>typVon(s).stark.includes(k)?5:1,r);werte[k]=(werte[k]||0)+1;da-=preis(s,k)}
 const gut=empfohleneSkills(s),alle=LERNBAR[s.pos].filter(k=>darfSkill(s,k)),l=gut.length&&r()<.8?gut:alle;
 // angefangene Skills eher ausbauen als immer neue anfangen
 return{skill:l.length?ziehe(l,k=>1+(s.skills[k]||0),r):null,werte}}

// ---------- Erfahrung ----------
// Je Spiel: jeder im Kader bekommt etwas, das meiste bringt der Einsatz (Anteil an den Spielzügen seiner Seite),
// gute Aktionen geben einen Bonus. Die Gewichte sind so gemessen, dass alle Positionen etwa gleich schnell steigen (tests/messung/erfahrung.js).
const ERFAHRUNG={dabei:5,einsatz:35,voll:.7,vollPos:{LB:.45,WR:.5,TE:.45,FB:.35},bonusMax:25, // voll: ab diesem Anteil zählt der Einsatz ganz; vollPos: für Positionen, die öfter draußen sind
 line:3,basis:80,jeGrad:30, // für die nächste Beförderung: basis + jeGrad * (Grad - 1)
 bonus:{"Pass TD":5,"Passing Yards":.04,"INT geworfen":-3,"Rushing Yards":.12,"Rush TD":5,"Receiving Yards":.15,"Rec TD":5,"Fänge":1.5,"Pancakes":1.5,"Sacks zugelassen":-3,
  "Tackles":2,"TFL":2,"Sacks":5,"Interceptions":8,"FF":5,"FR":4,"Abgewehrt":2,"Def TD":8,"Return TD":8,"FG gut":4,"PAT gut":1,"Inside 20":3,"Punts":1,"Fumbles":-3}};
const bedarf=grad=>ERFAHRUNG.basis+ERFAHRUNG.jeGrad*(grad-1);
// st: Statistik des Spielers in diesem Spiel; anteil: seine Spielzüge durch die seiner Seite; viertel: Sekunden je Viertel.
// Der Bonus wird auf Viertel von 5 Minuten umgerechnet: Die Spieldauer ändert nicht, wie schnell man aufsteigt.
function erfahrung(pos,st={},anteil=0,viertel=300){
 const E=ERFAHRUNG;let bonus=0;
 for(const k in E.bonus)bonus+=(st[k]||0)*E.bonus[k]*300/viertel;
 if(pos=="OL")bonus+=anteil*E.line; // saubere Arbeit in der Line steht in keiner Statistik
 if(pos=="K"||pos=="P")anteil=.7;       // stehen nur bei Kicks auf dem Feld
 return Math.round(E.dabei+E.einsatz*Math.min(1,anteil/(E.vollPos[pos]||E.voll))+clamp(bonus,0,E.bonusMax))}

// ---------- Generator ----------
function anwaerter(pos,{typ,volk="Mensch",talent,r=rnd}={}){
 const typen=Object.keys(ARCHETYP[pos]);typ??=typen[r()*typen.length|0];talent??=ziehe([1,2,3,4,5],t=>[,2,4,3,1.2,.4][t],r);
 const A=ARCHETYP[pos][typ],V=VOLK[volk],a={};
 for(const[k,v]of Object.entries(GRUND[pos])){const streuung=pos=="DL"&&k=="cov"?0:[-1,0,0,0,1][r()*5|0];
  a[k]=clamp(v+(pos=="DL"&&k=="cov"?0:AUFSTIEG.niveau)+(A.plus[k]||0)-(A.minus[k]||0)+V.plus.includes(k)-V.minus.includes(k)+streuung,1,12)}
 const[cm,kg]=KOERPER[pos],n=()=>r()+r()-1;
 return{pos,typ,volk,talent,grad:1,rest:0,a,start:{...a},skills:{[A.skills[0]]:1},body:[Math.round(cm+V.cm+(A.cm||0)+n()*5),Math.round((kg+(A.kg||0))*V.kg+n()*6)]}}
function spielerAufGrad(pos,grad,opt={}){const s=anwaerter(pos,opt);while(s.grad<grad)befoerdern(s,vorschlag(s,opt.r));return s}
// Plätze im Kader: Position und welche Archetypen dort passen
const PLATZ={QB:["QB"],QB2:["QB"],RB:["RB"],RB2:["RB"],FB:["FB"],TE1:["TE",["allrounder","faenger"]],TE2:["TE",["blocker"]],TE3:["TE"],WR1:["WR",["sprinter","luft"]],WR2:["WR",["routen","luft"]],WR3:["WR",["routen","sprinter"]],WR4:["WR",["luft"]],WR5:["WR"],WR6:["WR"],
 OL1:["OL",["beschuetzer"]],OL2:["OL",["raeumer"]],OL3:["OL",["techniker"]],OL4:["OL",["raeumer"]],OL5:["OL",["beschuetzer","raeumer"]],OL6:["OL",["beschuetzer"]],OL7:["OL",["raeumer"]],
 DL1:["DL",["edge"]],DL2:["DL",["bollwerk"]],DL3:["DL",["durch"]],DL4:["DL",["edge"]],DL5:["DL",["bollwerk"]],DL6:["DL",["edge"]],DL7:["DL",["durch","bollwerk"]],
 LB1:["LB",["abdecker"]],LB2:["LB",["aufraeumer","allrounder"]],LB3:["LB",["aufraeumer"]],LB4:["LB",["blitzer"]],LB5:["LB",["allrounder"]],
 DB1:["CB",["mann"]],DB2:["CB",["dieb","mann"]],DB3:["S",["box"]],DB4:["S",["libero"]],DB5:["CB",["allrounder","mann"]],DB6:["CB"],DB7:["S",["allrounder"]],DB8:["CB"],K1:["K"],P1:["P"]};
const ERSATZ=["QB2","RB2","TE3","WR5","WR6","OL6","OL7","DL5","DL6","DL7","LB5","DB6","DB7","DB8"];
const STERN={QB:.3,RB:3,FB:1,TE1:2.5,TE2:.3,WR1:2.5,WR2:2,WR3:1.5,WR4:.2,OL1:1,OL2:.5,OL3:1,OL4:.8,OL5:1};
// Ligateam: drei Stars je Hälfte auf K 7 bis 9, Stammspieler K 4 bis 6, Ersatz K 1 bis 3
function ligaGrade(r=rnd,plaetze=Object.keys(PLATZ)){
 const g={},zieh=(a,b)=>a+(r()*(b-a+1)|0);
 for(const p of plaetze)g[p]=ERSATZ.includes(p)||!PLATZ[p]?zieh(1,3):zieh(4,6);
 // wo die Stars stehen: fast immer auf QB, sonst verteilt wie die Köpfe der acht Teams in docs/welt/teams
 for(const def of[false,true]){const l=plaetze.filter(p=>PLATZ[p]&&istDefense(p)==def&&!ERSATZ.includes(p)&&!/^[KP]/.test(p));
  for(let i=0;i<3;i++){const p=!def&&!i&&r()<.87?"QB":ziehe(l,p=>STERN[p]??1,r);g[p]=zieh(7,9);l.splice(l.indexOf(p),1)}}
 return g}
// Plätze zu einer Aufteilung wie {QB:2,RB:3,FB:1,TE:3,WR:7,OL:7,DL:6,LB:5,DB:7}; Kicker und Punter kommen dazu
const aufteilen=zahlen=>[...Object.entries(zahlen).flatMap(([pos,n])=>Array.from({length:n},(_,i)=>["QB","RB","FB"].includes(pos)&&!i?pos:pos+(i+1))),"K1","P1"];
// grade: eine Zahl für alle oder je Platz; liefert einen Kader wie beim Import
function kaderErzeugen(grade,r=rnd,plaetze=Object.keys(PLATZ)){
 const kader={};
 for(const platz of plaetze){
  const[pos,typen]=PLATZ[platz]||[PLATZ[vorlage(platz)][0]];
  const grad=typeof grade=="number"?grade:grade[platz],basis=grundSpieler(vorlage(platz));
  const s=spielerAufGrad(pos,grad,{typ:typen&&typen[r()*typen.length|0],r,talent:grad>=7?4+(r()<.35):undefined,volk:ziehe(Object.keys(VOLK),v=>({Mensch:5,Ork:2,Zwerg:1.3,Elf:1.7})[v],r)});
  kader[platz]={name:basis.name,nr:basis.nr,role:PLATZ[platz]?basis.role:"",a:s.a,skills:s.skills,body:s.body,art:typVon(s).name,laufbahn:s}}
 return kader}
// Teamgrad: Durchschnitt der Grade, gewichtet danach, was ein Star auf diesem Platz ausmacht (gemessen mit tests/messung/positionen.js).
// Ohne Grad (Spieler aus einer alten Tabelle) bleibt es bei keinem Ausgleich.
// Zahl = ungefähr so viele Punkte je Spiel bringen fünf Grade mehr; was im Rauschen lag (±0,8), steht klein darin.
const GEWICHT={QB:4,RB:1,FB:.3,TE1:3,TE2:.5,WR1:1.6,WR2:.8,WR3:1.8,WR4:.3,OL1:.7,OL2:.7,OL3:.7,OL4:.7,OL5:.7,
 DL1:.6,DL2:.9,DL3:.9,DL4:.6,LB1:.3,LB2:.3,LB3:.3,DB1:.3,DB2:.3,DB3:.4,DB4:.4,DB5:.2};
function teamGradVon(kader,def){
 let summe=0,g=0;
 for(const id of Object.keys(GEWICHT))if(istDefense(id)==def){const p=kader[id];if(!p)continue;if(!p.laufbahn)return;summe+=GEWICHT[id]*p.laufbahn.grad;g+=GEWICHT[id]}
 return g?summe/g:undefined}
// Kader in beide Auswahllisten stellen. Der Teamgrad dämpft danach den Unterschied (B.staerke.jeGrad)
function kaderAnmelden(key,name,k){
 const teil=def=>Object.fromEntries(Object.entries(k).filter(([id])=>istDefense(id)==def));
 TEAMS_O[key]={name,grad:teamGradVon(k,false),mod:{},kader:teil(false),kicker:"K1",punter:"P1"};TEAMS_D[key]={name,grad:teamGradVon(k,true),mod:{},kader:teil(true)}}
function teamErzeugen(key,name,grade,r=rnd,plaetze){
 const k=kaderErzeugen(grade,r,plaetze),namen=new Set;for(const id in k)k[id].name=spielerName(k[id].laufbahn.volk,namen,r);
 kaderAnmelden(key,name,k);if(plaetze)TEAMS_O[key].frei=TEAMS_D[key].frei=true;return k}
// Namen nach Volk (vorläufig, bis die Namen aus der Welt da sind): Zwerge nach Werkstatt und Sippe, Elfen nach verlorenen Wäldern, Orks nach Vorfahren
// Kein „Birken“ und kein „Buchen“: daraus würden mit „au“ oder „wald“ Namen von Konzentrationslagern.
const NAMEN={Mensch:"Albrecht Bachmann Conrad Dietrich Ebert Fechner Gerlach Hartwig Hübner Jahnke Kessler Krüger Lorenz Marx Naumann Otto Pohl Rademacher Reinhardt Sander Schilling Seifert Thiele Ullrich Vetter Wagner Winkler Zeidler Nowicki Kowalski Jurek Adler Moretti Costa Yildiz Kaplan Horvat Novak Petrov Lindqvist Okoye Mensah Becker Brehm Dorn Engel Falke Graf".split(" "),
 Zwerg:["Stoll Hark Kupp Nagel Zang Gruben Hamm Kett Ess Bolz".split(" "),"brand ner inger hauer mann stein".split(" ")],
 Elf:["Erlen Linden Ulmen Eschen Farn Moos Tannen Weiden Hasel Ahorn".split(" "),"au holt ruh hain grund bruch tal".split(" ")],
 Ork:["Mur Had Tor Gor Bral Ush Kar Dur Ror Vag".split(" "),"rok da gul nak mar zag vek".split(" ")]};
function spielerName(volk,schon,r=rnd){
 const L=NAMEN[volk],zieh=l=>l[r()*l.length|0];let n;
 for(let i=0;i<200;i++){n=volk=="Mensch"?zieh(L):zieh(L[0])+zieh(L[1]);if(!schon.has(n))break}
 schon.add(n);return n}
// gespeicherte eigene Teams (js/teams.js), erst hier, weil sie Archetypen brauchen
try{for(const text of JSON.parse(localStorage.getItem("rs-teams"))||[])try{teamAnmelden(text)}catch{}}catch{}
