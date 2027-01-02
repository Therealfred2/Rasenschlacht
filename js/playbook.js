// PLAYBOOKS: welches Team welche Formationen und Fronts hat. Teams verweisen mit "buch" darauf; ohne Buch gibt es alles.

// off = Nummern aus FORM[0], def = Schlüssel aus FRONTS; die letzte steht jeweils nur in diesem einen Buch
const PLAYBOOKS={
 falken:{name:"Garde-Falken",off:[7,3,4,5,6,8,13],def:["43","43o","42","33","goal","prev","tite"]},
 amt:{name:"Amtsschimmel",off:[4,7,2,3,5,8,20],def:["43","43u","42","33","goal","quarter","335"]},
 gold:{name:"Goldmacher",off:[11,10,9,8,7,14],def:["42","43","dime","goal","quarter","155"]},
 jaeger:{name:"Jäger",off:[6,5,7,2,4,15],def:["43","43o","42","goal","dime","wide9"]},
 mauer:{name:"Die Mauer",off:[1,4,0,12,2,7,16],def:["43","43o","43u","goal","42","34","52"]},
 rammer:{name:"Rammböcke",off:[0,2,1,12,3,6,17],def:["43","43o","goal","42","34","46"]},
 schatten:{name:"Die Schatten",off:[9,4,6,5,7,18],def:["42","dime","43","goal","quarter","326"]},
 sturm:{name:"Sturmvögel",off:[10,8,11,7,9,4,19],def:["42","dime","43","goal","quarter","prev","245"]}};
// Teams ohne Buch: du hast alles, der Computer bleibt bei den zwölf alten Formationen und sechs alten Fronts
const STANDARD_FORMEN=12;
// in den Übungen kann man ein fremdes Buch ausprobieren: "team" = das des Teams, "alle" = ohne Einschränkung
const buchWahl={off:"team",def:"team"};
function buchVon(seite){
 const w=gameMode()?trainerWahl(seite)||"team":buchWahl[seite];
 return PLAYBOOKS[w=="team"?(seite=="def"?TEAMS_D[G.teamD]:TEAMS_O[G.teamO]).buch:w]}
const receiver=form=>FORM[0][form][1].filter(([id])=>id.startsWith("WR")).length;
// Formationen, sortiert nach Zahl der Receiver
const formenListe=()=>[...(buchVon("off")?.off||FORM[0].keys())].sort((a,b)=>receiver(a)-receiver(b)||a-b);
const frontListe=()=>Object.keys(FRONTS).filter(k=>buchVon("def")?.def.includes(k)??true);
const formErlaubt=form=>buchVon("off")?.off.includes(form)??true;
// was der Computer in der Offense spielt
const cpuForm=form=>buchVon("off")?formErlaubt(form):form<STANDARD_FORMEN;
// schwere Formationen sind gut für kurze Wege, weite für lange
const schwereForm=form=>form<=3||form>=STANDARD_FORMEN&&receiver(form)<=1,weiteForm=form=>form>=STANDARD_FORMEN?receiver(form)>=3||form==13:form>=6;

// ---------- Defense ----------
const LEICHT=["dime","33","42","prev","335","155","326","245","quarter"],SCHWER=["goal","43","43o","43u","34","46","tite","wide9","52"];
// welche Fronts zur Aufstellung der Offense passen (nach Zahl der Receiver)
const frontPasst=(front,wr)=>wr>=4?LEICHT.includes(front):wr<=1?SCHWER.includes(front):true;
// der Computer mit eigenem Buch: meistens eine Front, die zur Formation und zum Weg passt
function cpuFront(buch){
 const wr=G.pl.filter(p=>!p.side&&p.pos=="WR").length,kurz=yd(G.n-(G.fd||0))<=2;
 const passend=buch.def.filter(k=>frontPasst(k,kurz&&wr<4?1:wr)&&(k!="goal"||kurz)&&(k!="prev"||G.dn>=3&&!kurz));
 const T=trainerVon("def"),schwer=T&&wr>1&&wr<4&&trainerSchwer(T)?buch.def.filter(k=>SCHWER.includes(k)&&(k!="goal"||kurz)):[];
 const l=schwer.length?schwer:rnd()<.85&&passend.length?passend:buch.def;return l[rnd()*l.length|0]}
// wer an der Line steht und wer von dort immer stürmt; bei einer Zahl wechselt es von Spielzug zu Spielzug
function frontSetzen(front){
 const an=Object.keys(front.linie||{}),n=front.mit;let mit=n||[];
 if(typeof n=="number"){const ab=(G.dn*3+Math.round(G.n*10))%an.length;mit=an.map((_,i)=>an[(i+ab)%an.length]).slice(0,n)}
 G.front={linie:front.linie||{},mit,weit:front.weit||0};G.noEdges=!!front.linie}
// nach dem Verteilen der Aufgaben: Linebacker an die Line, Ends nach außen, Linemen versetzt
function frontRuecken(front){
 const los=losY();
 for(const d of team(1)){const x=G.front.linie[d.id];d.vorn=x!=null&&!d.spy;if(d.vorn){d.x=setX(x);d.y=setY(los-1)}
  if(d.edge&&front.weit)d.x=setX(d.x+(d.x<10.5?-1:1)*front.weit);
  if(front.shift&&d.pos=="DL"&&!d.edge)d.x=setX(d.x+front.shift)}}
