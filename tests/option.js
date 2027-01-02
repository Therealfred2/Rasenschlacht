// Triple Option und Toss: beide Entscheidungen, wer den Ball bekommt, keine Hänger, kein Sack, und beim Toss hat jeder Lineman einen Gegenspieler.
const {seite}=require('./helfer');
(async()=>{const{b,p,err}=await seite();
const fehler=await p.evaluate(()=>{still();startwert(8);const f=new Set,soll=(ok,t)=>{if(!ok)f.add(t)},pl=PLAYS.find(q=>q.option);
 soll(PLAYBOOKS.amt.off.includes(pl.form)&&!Object.entries(PLAYBOOKS).some(([k,v])=>k!="amt"&&v.off.includes(pl.form)),"Flexbone gehört nur den Amtsschimmeln");
 const z={geben:0,ziehen:0,pitch:0,selbst:0};
 for(let i=0;i<240;i++){setMode("off");newGame();G.dirs[pl.id]=i%2;setup();choose(pl.id);lineUp();snap();const o=G.option,fb=G.runner,qb=G.pl[0];
  soll(o&&fb.pos=="FB"&&o.pitch&&o.pitch.pos=="RB","Rollen");soll((o.pitch.x-10.5)*o.s<0,"Pitch-Back kommt von der falschen Seite");soll(!team(0).some(q=>q.target==o.key&&q.pos=="OL"),"Read-Verteidiger wird geblockt");
  const plan=i%3;let gelesen=false;
  const fertig=ablaufen(l=>{const t=l.map(x=>x[0]);
   if(/^Übergabe an/.test(t[0])){soll(l.length==2&&/schießt|bleibt|schwer/.test($("msg").textContent),"Text der ersten Frage: "+$("msg").textContent);gelesen=true;
    if(plan==0)return[,()=>{l[0][1]();z.geben++;soll(G.carrier==fb,"Übergabe geht nicht an den Fullback")}];return[,()=>{l[1][1]();z.ziehen++;soll(G.carrier==qb,"QB hat den Ball nicht")}]}
   if(/^Pitch auf/.test(t[0])){soll((o.pitch.x-qb.x)*o.s>0&&o.pitch.y>=qb.y-.1,"Pitch nach vorn oder innen");
    if(plan==1)return[,()=>{l[0][1]();z.pitch++;soll(G.carrier==o.pitch||G.lose,"Pitch kommt nicht an")}];return[,()=>{l[1][1]();z.selbst++;soll(G.carrier==qb,"QB behält den Ball nicht")}]}
   return l[rnd()*l.length|0]});
  soll(fertig,"hängt");soll(gelesen||G.lose||G.ausgang.fumble||G.t<=B.option.mesh+1,"keine Entscheidung: "+$("msg").textContent);
  soll(!G.ausgang.sack||!qb.down||G.carrier!=qb,"Lauf des QB zählt als Sack");soll(G.pl.every(q=>isFinite(q.x+q.y)),"Koordinaten")}
 soll(z.geben>60&&z.ziehen>120&&z.pitch>20&&z.selbst>20,"Zweige kommen zu selten vor: "+JSON.stringify(z));
 // du in der Defense, der Computer liest
 setMode("def");G.teamO="falken";buchWahl.off="amt";let fragen=0,zug=0;
 for(let i=0;i<600;i++){setupDefense();if(playById(G.pid).concept!="option")continue;zug++;snap();soll(ablaufen(l=>{if(/Fullback stoppen|Auf den QB/.test(l[0][0]))fragen++;return l[rnd()*l.length|0]}),"hängt in der Defense")}
 buchWahl.off="team";soll(zug>5&&fragen>=zug*.8,"Defense wird nicht gefragt: "+fragen+" von "+zug);
 // andere Spielzüge aus der Flexbone: der Fullback läuft in der Mitte
 setMode("off");newGame();const zone=PLAYS.find(q=>q.form==pl.form&&q.concept=="zone");choose(zone.id);soll(back().pos=="FB"&&!G.option,"Inside Zone der Flexbone");
 // Toss: nur ein Lineman zieht heraus, die anderen haben einen Gegenspieler
 for(const q of PLAYS.filter(q=>q.concept=="toss"))for(const d of[0,1]){newGame();G.dirs[q.id]=d;setup();choose(q.id);lineUp();snap();if(G.lose)continue;const ol=team(0).filter(o=>o.pos=="OL"),frei=ol.filter(o=>!o.target&&!o.pull).length,rush=team(1).filter(x=>x.rush).length;
  soll(ol.filter(o=>o.pull).length==1&&frei<=Math.max(0,4-rush),"Toss aus "+FORM[0][q.form][0]+": Lineman ohne Aufgabe")}
 return[...f].slice(0,12)});
console.log(fehler.join("\n")||"Option und Toss in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(fehler.length||err.length?1:0)})();
