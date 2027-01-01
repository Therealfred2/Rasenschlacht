// Gezählt werden nur die zwölf ursprünglichen Formationen, damit die Zahlen mit früheren vergleichbar bleiben (neue: messung/formationen.js).
// Gemeinsame Messung für nfl.js und abstimmen.js: spielt jeden Spielzug der Falken gegen die Liga N-mal (1. & 10),
// die Entscheidungen trifft die Computerlogik. Läuft in der Seite: page.evaluate(messen,{N,aenderung,geduld}).
function messen({N,aenderung={},geduld=false}){
 still();startwert(31);
 const misch=(z,q)=>{for(const k in q)if(typeof q[k]=="object"&&!Array.isArray(q[k]))misch(z[k],q[k]);else z[k]=q[k]};misch(B,aenderung);
 computerSpielt();
 // geduldig: die erste Gelegenheit ohne Druck wird abgewartet
 if(geduld)HUMAN_OFF.pass=(list,why)=>G.t<G.playdef.first+B.pass.frageAlle&&!why.startsWith("Druck")?go():CPU_OFF.pass(list,why);
 // Zonen wie in der NFL nach der Tiefe ab der Line of Scrimmage: kurz unter 10 Yards, mittel unter 20, sonst tief
 const zonen={kurz:[0,0],mittel:[0,0],tief:[0,0]},ankunft=window.arrive;let zone=null;
 // gemessen wird dort, wo der Ball ankommt (wie die Air Yards der NFL), nicht wo der Receiver beim Abwurf steht
 window.arrive=()=>{const y=(G.los-G.air.p.y)*2.5;zone=y<10?"kurz":y<20?"mittel":"tief";ankunft()};
 const KEYS=["Passversuche","Pässe komplett","Passing Yards","Sacks kassiert","Interceptions"];
 const sum=k=>Object.values(G.st||{}).reduce((a,v)=>a+(v[k]||0),0);
 const cats={};let haenger=0;
 for(let i=0;i<N;i++)for(const pl of PLAYS.filter(q=>q.form<12&&!q.bubble&&q.concept!="tescreen")){
  const c=cats[pl.cat]||={n:0,y:0,null:0,lang:0,att:0,comp:0,yds:0,sack:0,int:0,scramble:0};
  newGame();if(pl.gaps)G.dirs[pl.id]=i%pl.gaps.length;setup();choose(pl.id);lineUp();
  const v=KEYS.map(sum);zone=null;snap();if(!ablaufen())haenger++;
  const[att,comp,yds,sack,int]=KEYS.map((k,i)=>sum(k)-v[i]),y=G.gain||0;
  if(zone&&att){zonen[zone][0]+=att;zonen[zone][1]+=comp}
  c.n++;c.y+=y;if(y<=0)c.null++;if(y>=10)c.lang++;c.att+=att;c.comp+=comp;c.yds+=yds;c.sack+=sack;c.int+=int;
  if(pl.type=="pass"&&!att&&!sack)c.scramble++}
 // alle Passspielzüge zusammen
 const pass={n:0,y:0,null:0,lang:0,att:0,comp:0,yds:0,sack:0,int:0,scramble:0};
 for(const[k,c]of Object.entries(cats))if(k!="Lauf")for(const m in pass)pass[m]+=c[m];
 return{cats,pass,lauf:cats.Lauf,zonen,haenger}}
module.exports={messen};
