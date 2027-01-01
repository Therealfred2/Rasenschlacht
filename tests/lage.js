// Situations-Skills: wirken nur in ihrer Lage, nur auf ihrer Seite, nie in Special Teams.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 const auf=(dn,n)=>{setMode("off");Object.assign(G,{dn,n,fd:Math.max(0,n-4)});setup();lineUp()};
 const aktiv=id=>G.pl.find(q=>q.id==id)?.lage||[],alle=()=>G.pl.flatMap(q=>q.lage||[]);
 auf(1,30);soll(!alle().length,"1. Down im Mittelfeld: "+alle());
 const rb=G.pl.find(q=>q.id=="RB").a.str,wr=G.pl.find(q=>q.id=="WR2")?.a.cat;
 auf(3,30);soll(alle().includes("third")&&!alle().includes("redzone"),"Third Down");
 auf(1,7);soll(aktiv("RB").includes("redzone")&&!alle().includes("goalline"),"Red Zone bei 17,5 Yards");
 soll(G.pl.find(q=>q.id=="RB").a.str>rb,"Bonus wirkt");
 auf(1,2);soll(alle().includes("goalline")&&G.pl.filter(q=>q.lage.includes("goalline")).every(q=>q.side==1),"Goal Line nur Defense");
 soll(G.pl.filter(q=>q.lage.includes("redzone")).every(q=>q.side==0),"Red Zone nur Offense");
 // Clutch und Two-Minute hängen an Uhr, Viertel und Stand
 setMode("game");kickoffGame();ablaufen(l=>l[0]);
 const spiel=(quarter,clock,pts)=>{startPossession({poss:"h",n:30},"");Object.assign(G,{quarter,clock,pts});setup();lineUp();return alle()};
 let l=spiel(1,300,{h:0,a:0});soll(!l.includes("clutch")&&!l.includes("twomin"),"1. Viertel: "+l);
 l=spiel(2,100,{h:0,a:0});soll(l.includes("twomin")&&!l.includes("clutch"),"Ende 2. Viertel: "+l);
 l=spiel(4,250,{h:7,a:14});soll(l.includes("clutch")&&!l.includes("twomin"),"knapp im 4.: "+l);
 l=spiel(4,250,{h:0,a:21});soll(!l.includes("clutch"),"nicht knapp");
 setMode("drill");setup();lineUp();soll(alle().includes("twomin")&&alle().includes("clutch"),"Drill: "+alle());
 for(const mode of["st","fg","ko"]){setMode(mode);soll(!alle().length,"Special Teams "+mode)}
 return f});
// Zeichen ansehen: 3. Down kurz vor der Endzone
await p.evaluate(()=>{window.render=null});await p.reload();
await p.setViewportSize({width:420,height:900});
await p.evaluate(()=>{setMode("off");Object.assign(G,{dn:3,n:2,fd:0});setup();lineUp();render()});
await p.locator("#field").screenshot({path:process.argv[2]||require('os').tmpdir()+"/lage.png"});
console.log(out.length?"Fehler: "+out.join("; "):"Situations-Skills in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
