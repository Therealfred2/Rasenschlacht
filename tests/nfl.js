// Wie nah ist die normale Paarung (Falken gegen Liga, 1. & 10) an echtem Football? Entscheidungen trifft die Computerlogik.
// Aufruf: node tests/nfl.js [Versuche je Spielzug] [Änderungen an B als JSON] [geduldig]
const {seite}=require('./helfer');
(async()=>{const N=+process.argv[2]||150,aenderung=process.argv[3]||'{}',geduld=!!process.argv[4],{b,p,err}=await seite();
const r=await p.evaluate(([N,aenderung,geduld])=>{still();startwert(31);
 const misch=(z,q)=>{for(const k in q)if(typeof q[k]=="object"&&!Array.isArray(q[k]))misch(z[k],q[k]);else z[k]=q[k]};misch(B,JSON.parse(aenderung));
 Object.assign(HUMAN_OFF,{pass:CPU_OFF.pass,move:CPU_OFF.move});
 // Quote nach Wurfweite: kurz unter 10, mittel unter 20, sonst tief
 const zonen={kurz:[0,0],mittel:[0,0],tief:[0,0]},werfen=window.throwTo;let zone=null;
 window.throwTo=(p,k)=>{const y=(G.los-p.y)*2.5;zone=y<10?"kurz":y<20?"mittel":"tief";werfen(p,k)};
 // geduldig: die erste Gelegenheit ohne Druck wird abgewartet
 if(geduld)HUMAN_OFF.pass=(list,why)=>G.t<G.playdef.first+B.pass.frageAlle&&!why.startsWith("Druck")?go():CPU_OFF.pass(list,why);
 const sum=k=>Object.values(G.st||{}).reduce((a,v)=>a+(v[k]||0),0),KEYS=["Passversuche","Pässe komplett","Passing Yards","Sacks kassiert","Interceptions"];
 const cats={};let haenger=0;
 for(const pl of PLAYS){const c=cats[pl.cat]||={n:0,y:0,null:0,lang:0,att:0,comp:0,yds:0,sack:0,int:0,scramble:0};
  for(let i=0;i<N;i++){newGame();if(pl.gaps)G.dirs[pl.id]=i%pl.gaps.length;setup();choose(pl.id);lineUp();const v=KEYS.map(sum);zone=null;snap();if(!ablaufen())haenger++;
   const[att,comp,yds,sack,int]=KEYS.map((k,i)=>sum(k)-v[i]),y=G.gain||0;
   if(zone&&att){zonen[zone][0]+=att;zonen[zone][1]+=comp}
   c.n++;c.y+=y;if(y<=0)c.null++;if(y>=10)c.lang++;c.att+=att;c.comp+=comp;c.yds+=yds;c.sack+=sack;c.int+=int;if(pl.type=="pass"&&!att&&!sack)c.scramble++}}
 return{cats,haenger,zonen}},[N,aenderung,geduld]);
const pc=(a,b)=>(100*a/b).toFixed(1)+" %",f=v=>v.toFixed(1),alle={n:0,y:0,null:0,lang:0,att:0,comp:0,yds:0,sack:0,int:0,scramble:0},lauf=r.cats.Lauf;
for(const[k,c]of Object.entries(r.cats)){if(k=="Lauf")continue;for(const m in alle)alle[m]+=c[m];
 console.log(`${k.padEnd(14)} komplett ${pc(c.comp,c.att)}, Yds/Versuch ${f(c.yds/c.att)}, Sack ${pc(c.sack,c.n)}, INT ${pc(c.int,c.att)}, QB läuft ${pc(c.scramble,c.n)}`)}
console.log(`PASS gesamt    komplett ${pc(alle.comp,alle.att)} (NFL ~64), Yds/Versuch ${f(alle.yds/alle.att)} (~7,0), Sack ${pc(alle.sack,alle.n)} (~7), INT ${pc(alle.int,alle.att)} (~2,3), QB läuft ${pc(alle.scramble,alle.n)} (~6)`);
console.log(`LAUF           Yards ${f(lauf.y/lauf.n)} (~4,3), <=0 ${pc(lauf.null,lauf.n)} (~18), 10+ ${pc(lauf.lang,lauf.n)} (~11)`);
console.log("Nach Weite     "+Object.entries(r.zonen).map(([k,[a,c]])=>`${k} ${pc(c,a)} (${a})`).join(", ")+" (NFL ~72 / ~58 / ~38), tief sind "+pc(r.zonen.tief[1]*0+r.zonen.tief[0],r.zonen.kurz[0]+r.zonen.mittel[0]+r.zonen.tief[0])+" der Würfe (NFL ~12 %)");
console.log("Hänger",r.haenger,JSON.stringify(err.slice(0,3)));await b.close();process.exit(err.length||r.haenger?1:0)})();
