// Spiegeln: Aufstellung, Routen, Laufrichtung und Defense sind das genaue Gegenbild; niemand steht doppelt auf dem Feld.
// Dazu die Zeit ohne Huddle: je weiter der Letzte weg ist, desto länger.
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const f=await p.evaluate(()=>{still();computerSpielt();const chance={...B.cpuSpiegel};B.cpuSpiegel={offense:0,defense:0};const f=[],soll=(ok,t)=>{if(!ok&&!f.includes(t))f.push(t)},nah=(a,b)=>Math.abs(a-b)<.011;
 const bild=()=>G.pl.map(q=>({id:q.id,side:q.side,x:q.x,y:q.y,rush:!!q.rush,zone:q.zone&&q.zone.x,man:q.man?.id,wp:q.wp?.map(w=>w.x)}));
 const gegen=(a,b,was)=>{const ol=q=>q.side||q.id[0]!="O"?q.id:"OL"+(6-q.id[2]);soll(a.length==b.length,was+": Zahl");for(const q of a){const r=b.find(r=>r.side==q.side&&r.id==(was.startsWith("Tackle Over")||1?ol(q):q.id));
  soll(r&&nah(q.x,21-r.x)&&nah(q.y,r.y)&&q.rush==r.rush,was+": "+q.id);if(r&&q.zone!=null)soll(nah(q.zone,21-r.zone),was+": Zone "+q.id);soll(!r||q.man==r.man,was+": Mann "+q.id);if(r&&q.wp&&r.wp)soll(q.wp.every((x,i)=>nah(x,21-r.wp[i])),was+": Route "+q.id)}};
 // Offense: dieselbe Ansage der Defense, einmal so und einmal gespiegelt
 setMode("off");
 for(const pl of PLAYS)for(const dcall of["c3","man","blitz"]){const auf=an=>{newGame();if(an)spiegeln();soll(gespiegelt()==an,"Schalter");G.dcall=dcall;G.fd=26;startwert(7);choose(pl.id);const dir=pl.gaps&&dirOf(pl);lineUp();startOffense(pl,losY());return[bild(),dir]};
  const[a,da]=auf(false),[c,dc]=auf(true);gegen(a,c,FORM[0][pl.form][0]+" "+pl.concept);soll(!pl.gaps||pl.start==null&&pl.gaps.length%2==0||da+dc==pl.gaps.length-1,pl.concept+": Richtung")}
 // zweimal spiegeln ist wie gar nicht
 newGame();const pw=PLAYS.find(q=>q.concept=="counter");choose(pw.id);G.dirs[pw.id]=0;spiegeln();soll(dirOf(pw)==1,"gewählte Richtung");spiegeln();soll(dirOf(pw)==0&&!gespiegelt(),"zurück");
 // deine Defense, auch neben der Mitte
 setMode("def");for(const front of Object.keys(FRONTS))for(const cover of Object.keys(COVERS))for(const pressure of["none","cb","safety","zblitz","edge"]){
  G.off=G.nextOff=0;G.pl=[];const mitte=PLAYS.find(q=>q.form==11);G.pid=mitte.id;
  const auf=an=>{G.pl=[];line(0,[["QB",5,10],...OLINE]);G.dbluff=null;pickDefense({front,cover,pressure,spiegel:an});return bild()};
  const a=auf(false),c=auf(true);for(const q of a)if(q.side){const r=c.find(r=>r.side&&r.id==q.id);soll(nah(q.x,21-r.x)&&nah(q.y,r.y)&&(q.zone==null||nah(q.zone,21-r.zone)),"Defense "+front+" "+cover+" "+pressure+" "+q.id)}}
 G.dsel.spiegel=false;
 // der Computer: seine Offense im Spiegelbild, deine Defense stellt sich darauf ein
 for(let i=0;i<40;i++){const auf=an=>{B.cpuSpiegel.offense=an;startwert(50+i);setMode("def");startwert(50+i);setupDefense();soll(gespiegelt()==!!an,"Computer spiegelt nicht");startOffense(playById(G.pid),losY());return bild()};gegen(auf(0),auf(1),"Computer "+G.pid)}
 // und seine Defense gegen deine Offense
 setMode("off");for(const dcall of["c3","blitz","man"]){const auf=an=>{B.cpuSpiegel.defense=an;newGame();G.dcall=dcall;startwert(9);choose("4.zone");lineUp();return bild().filter(q=>q.side)};
  auf(0);soll(!defSpiegel(),"Defense ungespiegelt");auf(1);soll(defSpiegel(),"Defense gespiegelt")}
 B.cpuSpiegel=chance;soll(chance.offense>0&&chance.offense<1,"Chance");B.cpuSpiegel={offense:0,defense:0};
 // müde Spieler: niemand vertritt jemanden, obwohl er schon auf dem Feld steht
 setMode("game");kickoffGame();startPossession({poss:"h",n:28},"");
 FORM[0].forEach((fo,i)=>{for(const[id]of fo[1]){const k="0"+id+"|h";G.ruht={[k]:true};G.muede={[k]:95};choose(PLAYS.find(q=>q.form==i).id);const l=team(0).map(q=>q.key);soll(new Set(l).size==11,fo[0]+": doppelt, wenn "+id+" müde ist")}});
 for(const k in FRONTS)for(const[id]of FRONTS[k].list){const w="1"+id+"|a";G.ruht={[w]:true};G.muede={[w]:95};G.pl=[];line(1,FRONTS[k].list);soll(new Set(team(1).map(q=>q.key)).size==FRONTS[k].list.length,FRONTS[k].name+": doppelt, wenn "+id+" müde ist")}
 G.ruht={};G.muede={};
 // No Huddle: kurzer Lauf schneller als ein tiefer Ball
 const zeit=(d,runter)=>{startPossession({poss:"h",n:28},"");choose("7.slant");lineUp();for(const q of team(0)){q.y-=d;q.down=runter}return noHuddleZeit()};
 const nah0=zeit(1),weit=zeit(12);soll(nah0<weit-4&&nah0>=B.uhr.ohneHuddle.min&&weit<=B.uhr.ohneHuddle.max&&spikeZeit()<noHuddleZeit(),"No Huddle "+nah0+" und "+weit);
 return f});
console.log("Fehler",JSON.stringify(f.slice(0,25)),f.length,JSON.stringify(err.slice(0,3)));await b.close();process.exit(f.length||err.length?1:0)})();
