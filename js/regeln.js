// REGELN: Spielstand, Aufstellung, Downs, Punkte.

// ---------- Helfer ----------
const d10=()=>1+rnd()*10|0;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const ENDZONE=4; // Kästchen pro Endzone
// Gerechnet wird immer mit dem Ball in der Mitte (10,5). G.off ist der Versatz des Balls zur Feldmitte,
// die Seitenlinien liegen deshalb bei -G.off und 21-G.off.
const HASH=1.23; // Abstand der Hashmarks zur Mitte
const setX=x=>clamp(x,.5-G.off,20.5-G.off),setY=y=>clamp(y,.5,47.5); // Aufstellung und Wege
const runX=x=>clamp(x,.4-G.off,20.6-G.off),runY=y=>clamp(y,.4,47.6); // Bewegung
// Aufstellungsspalte an die Feldseite anpassen: innen bleibt alles, außen rückt es zusammen oder auseinander
const fit=x=>x<5.5?x*(5.5+G.off)/5.5-G.off:x>15.5?15.5+(x-15.5)*(5.5-G.off)/5.5:x;
const inBounds=x=>x>.6-G.off&&x<20.4-G.off;
const seitlich=x=>clamp(x+G.off-10.5,-HASH,HASH); // seitliche Lage des Balls für den nächsten Snap: höchstens an der Hashmark
const losY=()=>ENDZONE+G.n;
const yd=v=>Math.round(v*25)/10; // Kästchen in Yards, auf Zehntel
const fmt=v=>v.toLocaleString("de-DE",{minimumFractionDigits:1,maximumFractionDigits:1});
const signed=v=>(v>0?"+":"")+fmt(v);
const mark=n=>{const y=yd(n);return y==50?"Mittellinie":y>50?`eigene ${fmt(100-y)}`:`gegnerische ${fmt(y)}`};
// Anzeige in ganzen Yards; gerechnet wird weiter genau
const markGanz=n=>{const y=clamp(Math.round(yd(n)),1,99);return y==50?"Mittellinie":y>50?`eigene ${100-y}`:`gegnerische ${y}`};
// „4. & Inches“ unter einem halben Yard, „3. & Long (9)“ beim 3. und 4. Versuch ab 7 Yards
function downText(){
 if(!G.fd)return`${G.dn}. & Goal`;
 const weg=yd(G.n-G.fd),ganz=Math.round(weg);
 return`${G.dn}. & ${weg<.5?"Inches":G.dn>=3&&ganz>=7?`Long (${ganz})`:ganz}`}

const inc=(p,k,v=1)=>{const s=G.st[p.key]||={};s[k]=(s[k]||0)+v};
const hoch=(p,k,v)=>{const s=G.st[p.key]||={};s[k]=Math.max(s[k]??v,v)};
const team=side=>G.pl.filter(p=>p.side==side);
const free=p=>!p.down&&!p.eng;
const nearest=(a,list)=>list.reduce((b,p)=>!b||dist(a,p)<dist(a,b)?p:b,null);
const playById=id=>PLAYS.find(p=>p.id==id);
// Spiegeln: links und rechts getauscht. Deine Offense behält die Wahl, bis du sie zurücknimmst;
// der Computer entscheidet bei jedem Spielzug neu (G.cpuSpiegel: seine Offense, G.cpuDefSpiegel: seine Defense)
const gespiegelt=()=>!!(defMode()?G.cpuSpiegel:G.spiegel);
const dirOf=pl=>G.dirs?.[pl.id]??(d=>gespiegelt()?pl.gaps.length-1-d:d)(pl.start??(pl.gaps.length>>1));
// die Aufstellung der Offense: gespiegelt tauschen alle die Seite, nur die Linemen behalten ihre (Tackle Over: der andere Tackle wechselt)
const aufstellung=id=>{const l=FORM[0][playById(id).form][1];return gespiegelt()?l.map(([id,row,col])=>[id.replace(/^OL(\d)$/,(_,n)=>"OL"+(6-n)),row,20-col]):l};
// wohin eine Route nach außen läuft; wer genau in der Mitte steht, läuft nach rechts, gespiegelt nach links
const aussenVon=x=>x<10.5||x<10.51&&gespiegelt()?-1:1;
function spiegeln(){
 G.spiegel=!G.spiegel;for(const id in G.dirs){const pl=playById(id);if(pl?.gaps)G.dirs[id]=pl.gaps.length-1-G.dirs[id]}
 choose(G.pid)}
const callName=()=>defMode()?defName({...G.dsel}):CALLS[G.call];
const pulls=(pl,x)=>pl.pull?pl.pull(x):{};
const back=()=>G.pl.find(p=>p.side==0&&p.id==FORM[0][playById(G.pid).form][2])||G.pl.find(p=>p.side==0&&(p.pos=="RB"))||G.pl.find(p=>p.side==0&&p.pos=="FB");

// ---------- Spiel und Spielzugwahl ----------
function newGame(){
 BILD.halte();
 G={msg:G?.msg??"",off:0,nextOff:0,teamO:G?.teamO||"falken",teamD:G?.teamD||"liga",dirs:{},score:0,drive:1,n:30,dn:1,fd:26,st:{},book:{},runs:0,pid:"4.zone",oform:4,ofilter:null,dcall:"auto",sel:null};
 setup();say("Dein Ball. Wähle einen Spielzug.")}
function setup(){BILD.halte();neuerSpielzug();G.off=G.nextOff;G.phase="pre";G.set=false;G.pl=[];
 // die alte Formation steht nicht im Playbook: mit der ersten aus dem Buch anfangen
 if(!formErlaubt(playById(G.pid).form))G.pid=PLAYS.find(p=>p.form==buchVon("off").off[0]).id;
 choose(G.pid)}
function choose(id){const pl=playById(id);G.pid=id;G.play=pl.type;G.routes={...pl.routes};
 if(!G.set){G.pl=[];line(0,aufstellung(id));G.ball=G.pl[0]}render()}

// ---------- Aufstellung ----------
// Ein Verein hat eine Offense- und eine Defense-Einheit. Jede darf eigene Spieler mitbringen
// (team.kader, je Spieler optional mit body:[Größe,Gewicht]); was fehlt, kommt aus dem Grundkader.
const istDefense=id=>/^(DL|LB|DB)/.test(id);
const einheiten=verein=>G.mode!="game"||!verein?[TEAMS_O[G.teamO],TEAMS_D[G.teamD]]:
 verein=="h"?[TEAMS_O[spielSetup.myO],TEAMS_D[spielSetup.myD]]:[TEAMS_O[spielSetup.cpuO],TEAMS_D[spielSetup.cpuD]];
const einheit=(id,verein)=>einheiten(verein)[istDefense(id)?1:0];
// Ein freies Team (team.frei) teilt seine 43 Plätze selbst auf und bekommt niemanden aus dem Grundkader.
const spielerDaten=(id,verein)=>einheit(id,verein).kader?.[id]||(istDefense(id)?DEFP:OFFP)[id]||grundSpieler(vorlage(id));
// Plätze, die es im Kader einer Einheit gibt (def: Defense), ohne Kicker und Punter
const kaderPlaetze=(def,verein)=>{const t=einheiten(verein)[def?1:0],g=def?DEFP:OFFP;return[...new Set([...t.frei?[]:Object.keys(g),...Object.keys(t.kader||{})])].filter(id=>!/^[KP]\d/.test(id)&&istDefense(id)==def)};
// Wer auf einem Platz steht, den das Team nicht besetzt hat: erst dieselbe Position, dann die ähnlichste
const AUSHILFE={QB:["QB","RB"],RB:["RB","FB","WR"],FB:["FB","TE","RB"],TE:["TE","FB","WR"],WR:["WR","TE","RB"],OL:["OL","TE"],DL:["DL","LB"],LB:["LB","DL","DB"],DB:["DB","LB"]};
const posVonPlatz=id=>id.replace(/\d+/,"");
function aushilfe(id,verein,belegt){
 const def=istDefense(id),t=einheiten(verein)[def?1:0];if(!t.frei||t.kader[id]||/^[KP]\d/.test(id))return id;
 const l=kaderPlaetze(def,verein).filter(k=>!belegt.has(k));
 for(const pos of AUSHILFE[posVonPlatz(id)]){const k=l.filter(k=>posVonPlatz(k)==pos).sort((a,b)=>(+a.slice(2)||1)-(+b.slice(2)||1))[0];if(k)return k}
 return l[0]||id}
// Returns übernimmt der schnellste, wendigste und fangsicherste Receiver oder Defensive Back,
// der nicht schon in der Aufstellung steht und nicht erschöpft ist
function besterReturner(list,verein){
 const belegt=new Set([...list.map(e=>e[0]),...G.pl.filter(p=>p.side).map(p=>p.key.slice(1).split("|")[0])]);
 const club=verein.slice(1),frei=[...kaderPlaetze(false,club),...kaderPlaetze(true,club)].filter(id=>/^(WR|DB)/.test(id)&&!belegt.has(id));
 const wert=id=>{const a=spielerDaten(id,verein.slice(1)).a,m=einheit(id,verein.slice(1)).mod[posVonPlatz(id)]||{};
  return["spd","agi","cat"].reduce((s,k)=>s+a[k]+(m[k]||0),0)+(spielerDaten(id,verein.slice(1)).skills?.retace||0)*B.spezial.retace.wahl};
 const frisch=frei.filter(id=>!draussen((istDefense(id)?1:0)+id+verein,verein));
 return(frisch.length?frisch:frei).sort((a,b)=>wert(b)-wert(a))[0]}
 // Spielerwert (1 bis 15) in den Wert umrechnen, mit dem gewürfelt wird, und zurück
const intern=v=>clamp(B.skala.mitteIntern+(v-B.skala.mitte)*B.skala.schritt,1,10);
const extern=a=>B.skala.mitte+(a-B.skala.mitteIntern)/B.skala.schritt;
// Zeit über 40 Yards zu einem Schnelligkeitswert
const sekunden40=v=>{const[langsam,mitte,schnell]=B.tempo.zeit;return v<=8?langsam+(mitte-langsam)*(v-1)/7:mitte+(schnell-mitte)*(v-8)/7};
// Aufschlag, mit dem ein Team wirklich spielt: gleich starke Gegner heben sich auf
function staerkePlus(side){
 const o=TEAMS_O[G.teamO].alle||0,d=TEAMS_D[G.teamD].alle||0,h=(side?d-o:o-d)/2,S=B.staerke;
 // Besoldungsgrade: dem erfahreneren Team wird ein Teil seines Vorsprungs abgezogen, dem anderen gutgeschrieben
 const go=TEAMS_O[G.teamO].grad,gd=TEAMS_D[G.teamD].grad,g=go&&gd?(side?go-gd:gd-go)/2*S.jeGrad:0;
 return h*S.team/(1+Math.abs(h)*S.flach)+g}
function line(side,list){
 const los=losY(),vorher=G.pl.length;
 for(const[id,row,col]of list){
  const pos=posVonPlatz(id),platz=id=="P1"?punterId():id,verein=G.mode=="game"?"|"+(side?other(G.poss):G.poss):"";
  const club=verein.slice(1),stamm=id=="RET"?id:aushilfe(platz,club,new Set([...list.map(e=>e[0]),...G.pl.slice(vorher).map(p=>p.key.slice(1).split("|")[0])]));
  const wer=id=="RET"?besterReturner(list,verein):vertreter(side,stamm,verein,pos,list.map(e=>e[0])),data=spielerDaten(wer,club),a={...data.a};
  const team=einheit(wer,club),mod=team.mod[posVonPlatz(wer)]||{},rel=staerkePlus(side),zeigen={...a};
  // zeigen: die Werte des Spielers fürs Profil; a: womit er gegen diesen Gegner rechnet
  // der Schlüssel hängt an der Einheit, nicht an der Feldseite: ein Receiver bleibt auch als Returner derselbe
  const key=(istDefense(wer)?1:0)+wer+verein,muede=ermuedung(key),malus=muedeMalus(muede);
  const lage=lagenAktiv(data.skills,side),extra=lagenBonus(data.skills,lage);
  for(const k in a){const m=mod[k]||0;zeigen[k]=clamp(a[k]+m+(team.alle||0),1,15);
   a[k]=intern(a[k]+m+rel*(k=="spd"?B.staerke.tempo:1)+(LAGE_WERTE.includes(k)?extra:0)-(MUEDE_WERTE.includes(k)?malus*(k=="spd"?B.muede.tempo:1):0))}
  // nicht jede Position hat jeden Blockwert; wer doch in die Lage kommt, ist darin schwach
  a.fus??=a.agi;
  for(const k of["rbk","pbk","prs","rst","tck"])a[k]??=intern(B.ohneWert);
  const sp=B.tempo.k/sekunden40(extern(a.spd))+(side&&(pos=="LB"||pos=="DB")?B.tempo.bonusLbDb:0);
  const[groesse,gewicht]=data.body||BODY[vorlage(wer)],rolle=id=="RET"?"KR":spielerDaten(stamm,club).role;
  G.pl.push({id,pos,side,stammKey:side+(id=="RET"?wer:stamm)+verein,groesse,gewicht:gewicht+(mod.kg||0),key,muede,arbeit:0,a,zeigen,name:data.name,spitz:data.spitz,nr:data.nr,label:`${rolle||pos} ${data.name}`,tag:rolle,
   skills:data.skills,laufbahn:data.laufbahn,lage,sp,x:fit(col+.5),y:setY(los+row+.5),down:false,stun:0,eng:null,wp:null,cool:0})}
 kapitaen(G.pl.slice(vorher))}
function pickCall(){const T=trainerVon("def");if(T)return trainerCall(T);
 const long=G.n-G.fd>3,r=rnd();
 const pool=long?CALL_POOL.long:CALL_POOL.short;return pool[r*pool.length|0]}
function lineUp(){
 G.set=true;const form=playById(G.pid).form;
 const buch=buchVon("def");let front,name;
 if(buch){front=FRONTS[cpuFront(buch)];name=front.name}
 else{const nr=rnd()<.7?DEF_ANSWER[form]:rnd()*FORM[1].length|0;front={list:FORM[1][nr][1]};name=FORM[1][nr][0]}
 frontSetzen(front);planDefense();G.cpuDefSpiegel=rnd()<B.cpuSpiegel.defense;
 imSpiegel(defSpiegel(),()=>{line(1,front.list);assignDefense(G.lookSpec);edges();frontRuecken(front);unstack()});G.read=readDefense();
 say(`Defense: ${name}. Snap, oder wechsle auf einen Spielzug mit gleicher Formation.`);render()}

// niemand steht verdeckt unter einem Mitspieler
function unstack(){
 const d=team(1);
 for(let pass=0;pass<4;pass++)for(let i=0;i<d.length;i++)for(let j=i+1;j<d.length;j++){
  const a=d[i],b=d[j];if(dist(a,b)>=.9)continue;
  const k=(1-Math.abs(a.x-b.x))/2,side=a.x<=b.x?1:-1;a.x=setX(a.x-side*k);b.x=setX(b.x+side*k)}}
// Was der QB vor dem Snap erkennt. Box und Safeties sind sichtbar, die Deckung ist eine Einschätzung.
function readDefense(){
 const R=B.read,los=losY(),depth=d=>los-d.y,inside=d=>d.x>=5&&d.x<=16;
 const box=team(1).filter(d=>depth(d)<=R.boxTiefe&&inside(d));
 const sure=clamp(G.pl[0].a.pas*R.jePunkt-R.abzug-(G.bluff?B.bluff.tarnung:0),R.min,R.max);
 return{left:box.filter(d=>d.x<10.5).length,right:box.filter(d=>d.x>=10.5).length,
  deep:team(1).filter(d=>depth(d)>=R.tiefAb).length,
  blitz:team(1).filter(d=>d.pos!="DL"&&depth(d)<=R.anDerLine&&inside(d)),
  // wer nicht durchschaut, glaubt der Show
  guess:rnd()<sure?G.call:G.bluff?G.look:MISREAD[G.call]}}

// G.call wird gespielt, G.look ist das, was vor dem Snap zu sehen ist
function planDefense(){
 const P=B.bluff,any=list=>list[rnd()*list.length|0],covers=["c2","c3","c4","man"];
 let bluff=BLUFFS[G.dcall]?G.dcall:null,call=G.dcall;
 if(G.dcall=="auto"){
  call=pickCall();
  const T=trainerVon("def");
  if(T)bluff=trainerBluff(T,call);
  else if(rnd()<P.chance)bluff=call=="blitz"?"hidden":rnd()<P.anteilShowBlitz?"show":"shell"}
 else if(bluff)call=bluff=="hidden"?"blitz":any(covers);
 G.bluff=bluff;G.call=call;
 G.look=bluff=="show"?"blitz":bluff?any(covers.filter(c=>c!=call)):call;
 const T=G.dcall=="auto"&&trainerVon("def");
 G.spec=T?trainerSpec(T,G.call):CALL_SPEC[G.call];G.lookSpec=bluff?CALL_SPEC[G.look]:G.spec}
// Beim Snap: echte Aufgaben verteilen, aber jeder startet dort, wo er sich gezeigt hat
function dropDisguise(){
 if(!G.bluff)return;
 const spots=team(1).map(d=>[d.x,d.y]);
 imSpiegel(defSpiegel(),()=>{assignDefense(G.spec);edges()});
 team(1).forEach((d,i)=>{[d.x,d.y]=spots[i]})}

// die äußeren Linemen stehen als Defensive Ends neben den Tackles
function edges(){
 const dl=team(1).filter(d=>d.pos=="DL").sort((a,b)=>a.x-b.x);
 const off=team(0).filter(o=>Math.abs(o.y-(losY()+.5))<.1&&["OL","TE"].includes(o.pos)).map(o=>o.x);
 if(dl.length<3||G.noEdges)return;
 const l=dl[0],r=dl[dl.length-1];
 l.x=setX(Math.min(...off)-1.6);r.x=setX(Math.max(...off)+1.6);
 for(const d of[l,r]){d.edge=true;d.tag="DE";d.label=`DE ${d.name}`}}

// ---------- Ende eines Spielzugs ----------
function credit(g){const c=G.carrier;if(!c)return;
 if(c==G.pl[0]&&c.down&&c.y>G.los&&!G.option)return; // ein Sack ist kein Lauf
 coachMerke(g);
 if(G.thrower){inc(G.thrower,"Passing Yards",g);hoch(G.thrower,"Pass Lang",g);inc(c,"Receiving Yards",g);hoch(c,"Fang Lang",g);if(c.fang!=null)inc(c,"YAC",Math.round((g-yd(G.n-c.fang))*10)/10)}
 else{inc(c,"Carries");inc(c,"Rushing Yards",g);hoch(c,"Lauf Lang",g)}}
function over(text){G.lose=G.zurueck=null;BILD.halte();G.phase="post";
 ermueden();
 if(stMode())return stOver(text);
 if(defMode())countDefense();
 if(G.n0!=null){const b=G.book[G.pid]||={n:0,y:0};b.n++;b.y+=G.gain||0;if(G.play!="pass")G.runs++;G.n0=null}
 say(`${text} (Defense: ${callName()}${G.bluff?", "+BLUFFS[G.bluff]:""})`);
 if(G.mode=="drill")return drillOver();
 if(G.mode=="game")return gameOver();
 render()}
function finish(text,spot){
 const n=Math.max(.04,Math.round(spot*25)/25),gain=G.n-n;
 // der nächste Ball liegt auf Höhe des Ballträgers, höchstens an der Hashmark; ohne Ballträger (unvollständig) bleibt er liegen
 const holder=G.carrier||(G.pl[0]?.down?G.pl[0]:null);
 if(holder)G.nextOff=seitlich(holder.x);if(!stMode()||G.play=="fake")credit(yd(gain));G.gain=yd(gain);
 if(n>39.98){G.ausgang.safety=true;return endDrive(`${text} Safety.`,-2)}
 G.n=n;
 if(n<=G.fd+.01){G.ausgang.first=true;G.dn=1;G.fd=Math.max(0,n-4);return over(`${text} ${signed(yd(gain))} Yards, First Down!`)}
 if(G.dn==4){G.ausgang.downs=true;return endDrive(`${text} Turnover on Downs.`,0,G.nextOff)} // der Gegner beginnt dort, wo der Spielzug endete
 G.dn++;over(`${text} ${signed(yd(gain))} Yards.`)}
function touchdown(){G.ausgang.td=true;G.gain=yd(G.n);if(!stMode()||G.play=="fake")credit(yd(G.n));inc(G.carrier,G.flipped?"Return TD":G.thrower?"Rec TD":"Rush TD");if(G.thrower)inc(G.thrower,"Pass TD");endDrive(`TOUCHDOWN durch ${G.carrier.label}!`,7)}
// off: seitliche Lage des Balls für den nächsten Ballbesitz, sonst liegt er in der Mitte
function endDrive(text,points=0,off=0){G.nextOff=off;G.score+=points;G.newDrive=true;over(text+(points>0?` +${points} Punkte.`:""))}
function next(){
 if(defMode()){if(G.newDrive){G.newDrive=false;G.nextOff=0;G.n=30;G.dn=1;G.fd=26}return setupDefense()}
 if(G.newDrive){G.newDrive=false;G.nextOff=0;
  if(G.drive==4){G.phase="over";say(`Ende. ${G.score} Punkte aus 4 Drives.`);return render()}
  G.drive++;G.n=30;G.dn=1;G.fd=26}
 setup();say("Wähle einen Spielzug.")}
function kick(){G.kicked=true;const x=d10(),k=clamp(Math.ceil(G.n/3),2,9);
 if(x>=k)endDrive(`Field Goal ist gut (${x}).`,3);else endDrive(`Field Goal vorbei (${x}, nötig ${k}+).`)}
