// Step-up des QB bei Druck von außen, Chip-and-release des RB, Hinweis auf Rückpässe.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 const start=concept=>{startwert(3);newGame();setup();choose(PLAYS.find(pl=>pl.concept==concept&&pl.form==8).id);lineUp();snap();G.t=12;return G.pl[0]};
 const edge=qb=>{for(const d of team(1)){d.x=19;d.y=2;d.stun=0;d.down=false;d.eng=null}const e=team(1).find(d=>d.edge&&d.rush);e.x=qb.x-2.5;e.y=qb.y;e.vorbei=false;return e};
 // Druck von außen, Mitte frei: nach vorn, der Edge Rusher läuft vorbei
 let qb=start("hitch");qb.a={...qb.a,pas:20};let e=edge(qb);const y=qb.y;
 for(let i=0;i<14;i++)dropBack(qb);soll(qb.stepUp&&qb.y<y-1.2,"rückt nicht nach vorn "+(y-qb.y));soll(e.vorbei&&e.stun>0,"Rusher läuft nicht vorbei");
 // Mitte zu: kein Step-up
 qb=start("hitch");qb.a={...qb.a,pas:20};edge(qb);const m=team(1).find(d=>d.rush&&!d.edge);m.x=qb.x;m.y=qb.y-1.6;dropBack(qb);soll(!qb.stepUp,"Step-up trotz Druck von innen");
 // ohne Awareness merkt er es nicht
 qb=start("hitch");qb.a={...qb.a,pas:0};edge(qb);dropBack(qb);soll(!qb.stepUp,"Step-up ohne Awareness");
 // Chip: beim Chippen nicht anspielbar, danach in der Route
 qb=start("chiphitch");const rb=back();soll(rb.chip&&rb.route=="Chip"&&!rb.wp,"RB chippt nicht");
 const liste=()=>{let l;const alt=offCtl().pass;const c=offCtl(),o=c.pass;c.pass=x=>{l=x};askPass("?");c.pass=o;return l};
 soll(!liste().some(o=>o.p==rb),"beim Chip anspielbar");
 G.t=B.chip.bis+1;chip(rb);soll(!rb.chip&&rb.wp?.length==2,"keine Route nach dem Chip");soll(liste().some(o=>o.p==rb),"danach nicht anspielbar");
 // steht er hinter dem QB, warnt die Auswahl
 G.phase="live";rb.y=qb.y+1;HUMAN_OFF.pass(liste(),"Wohin?");soll(G.options.some(o=>o[0].startsWith("RB")&&/Rückpass!/.test(o[0]))&&!G.options.some(o=>o[0].startsWith("WR")&&/Rückpass!/.test(o[0])),"Hinweis Rückpass "+G.options.map(o=>o[0]).join("|"));
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Step-up und Chip in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
