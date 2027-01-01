// Messung: Wie gut laufen die Formationen (gegen die neutrale Defense) und wie gut halten die Fronts (gegen die neutrale Offense)?
// Aufruf: node tests/messung/formationen.js [Seite] [Versuche je Spielzug]
const {seite}=require('../helfer');
(async()=>{const{b,p,err}=await seite(process.argv[2]||'index.html');
console.log(await p.evaluate(N=>{still();computerSpielt();const KEYS=["Passversuche","Pässe komplett","Passing Yards","Sacks kassiert"],sum=k=>Object.values(G.st||{}).reduce((a,v)=>a+(v[k]||0),0);
 const neu=()=>({r:0,ry:0,rn:0,p:0,py:0,a:0,c:0,s:0}),zeile=(n,g)=>`${n.padEnd(20)} Lauf ${(g.ry/(g.r||1)).toFixed(1)} (<=0 ${(g.rn/(g.r||1)*100).toFixed(0)} %)   Pass komplett ${(g.c/(g.a||1)*100).toFixed(0)} %, ${(g.py/(g.p||1)).toFixed(1)} je Spielzug, Sack ${(g.s/(g.p||1)*100).toFixed(1)} %   n=${g.r+g.p}`;
 const spiele=(g,pl)=>{const v=KEYS.map(sum);snap();ablaufen();const[a,c,,s]=KEYS.map((k,i)=>sum(k)-v[i]),y=G.gain||0;if(pl.type=="pass"){g.p++;g.py+=y;g.a+=a;g.c+=c;g.s+=s}else{g.r++;g.ry+=y;if(y<=0)g.rn++}};
 const out=["Offense"];startwert(41);
 FORM[0].forEach(([name],form)=>{const g=neu(),l=PLAYS.filter(q=>q.form==form&&!q.reverse);for(const pl of l)for(let i=0;i<N*(pl.type=="pass"?1:3);i++){newGame();if(pl.gaps)G.dirs[pl.id]=i%pl.gaps.length;setup();choose(pl.id);lineUp();spiele(g,pl)}out.push(zeile(name,g))});
 out.push("Defense");setMode("def");startwert(42);
 for(const front in FRONTS){const g=neu();for(const[cover,pressure]of[["c3","none"],["c1","none"],["c2","none"],["c4","none"]])for(let i=0;i<N*25;i++){G.n=30;G.fd=26;G.dn=1+i%3;setupDefense();G.dbluff=null;pickDefense({front,cover,pressure});spiele(g,playById(G.pid))}out.push(zeile(FRONTS[front].name,g))}
 return out.join("\n")},+process.argv[3]||12),JSON.stringify(err.slice(0,3)));await b.close()})();
