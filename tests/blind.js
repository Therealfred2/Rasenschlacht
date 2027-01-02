// Blindside: toter Winkel, spätes Bemerken, Fumble-Zuschlag (addiert sich nicht mit Hit Stick), Meldung.
const {seite}=require('./helfer');
(async()=>{const {b,p,err}=await seite();
const out=await p.evaluate(()=>{still();const f=[],soll=(ok,was)=>{if(!ok)f.push(was)};
 const neu=()=>{startwert(3);newGame();setup();choose(PLAYS.find(x=>x.type=="pass").id);lineUp();snap();
  // ohne Blickkegel: hier geht es um den toten Winkel allein
  const qb=G.pl[0];G.reads=null;team(1).forEach((o,i)=>{o.x=1+i*.2;o.y=qb.y-12});return{qb,d:team(1)[0]}};
 const an=(s,dx,dy)=>{s.d.x=s.qb.x+dx;s.d.y=s.qb.y+dy};
 let s=neu();an(s,-1.5,0);soll(imTotenWinkel(s.qb,s.d),"links neben ihm nicht tot");an(s,1.5,0);soll(!imTotenWinkel(s.qb,s.d),"rechts tot");
 an(s,-.4,-3);soll(!imTotenWinkel(s.qb,s.d),"klar vor ihm tot");s.qb.hand="l";an(s,1.5,0);soll(imTotenWinkel(s.qb,s.d),"Linkshänder nicht gespiegelt");delete s.qb.hand;
 // Bemerken: rechts sofort, links erst später, mit mehr Awareness früher
 s=neu();an(s,1.2,0);soll(qbMerktDruck(),"rechts nicht bemerkt");
 const dauer=pas=>{const s=neu();s.qb.a.pas=pas;s.qb.skills={};an(s,-1,0);startwert(11);const t=G.t;while(!qbSieht(s.qb,s.d)&&G.t<t+80)G.t++;return G.t-t};
 soll(dauer(6)>8,"links sofort bemerkt");soll(dauer(10)<dauer(4),"Awareness hilft nicht");
 s=neu();an(s,-1,0);soll(!qbMerktDruck(),"toter Winkel sofort bemerkt");soll(blindTreffer(s.d,s.qb),"kein Blindside-Treffer");
 s.d.bemerkt=true;soll(!blindTreffer(s.d,s.qb),"bemerkt und trotzdem blind");s.d.bemerkt=false;G.carrier=s.qb;soll(!blindTreffer(s.d,s.qb),"Läufer-QB blind");
 // Schaut er zur blinden Seite, sieht er den Rusher dort sofort
 s=neu();an(s,-1,0);const r=team(0).find(o=>o.pos=="WR");r.x=s.qb.x-6;r.y=s.qb.y-2;G.reads=[r];r.read=1;G.t=0;
 soll(qbSieht(s.qb,s.d),"Blick zur blinden Seite sieht ihn nicht");
 // Sack aus dem toten Winkel: Meldung, Fumble-Zuschlag; Hit Stick kommt nicht obendrauf
 const quote=(blind,stick)=>{let n=0;const N=1500,merk=window.fumble,fi=window.finish,sa=window.say;window.fumble=()=>n++;window.finish=()=>{};window.say=()=>{};
  const s=neu();startwert(5);for(let i=0;i<N;i++){s.qb.down=false;s.qb.y=G.los+4;s.qb.halt="normal";s.qb.px=s.qb.x;s.qb.py=s.qb.y;an(s,blind?-.8:.8,0);s.d.bemerkt=false;s.d.skills=stick?{hitstick:1}:{};s.d.a.str=1;
   zuBoden(s.d,s.qb,{style:stick?"hit":undefined,mehr:0,wurf:""})}window.fumble=merk;window.finish=fi;window.say=sa;return n/N};
 const B0=B.blind.fumble,H0=B.hitstick.fumble;B.blind.fumble=.2;B.hitstick.fumble=.2;
 const ohne=quote(false,false),blind=quote(true,false),beides=quote(true,true);B.blind.fumble=B0;B.hitstick.fumble=H0;
 soll(blind>ohne+.1,`kein Zuschlag (${ohne} ${blind})`);soll(Math.abs(beides-blind)<.08,`addiert sich (${blind} ${beides})`);
 s=neu();s.qb.y=G.los+4;an(s,-.8,0);B.fumble.tackle=0;B.blind.fumble=0;G.phase="live";const texte=[],fi=window.finish;window.finish=t=>texte.push(t);zuBoden(s.d,s.qb,{mehr:0,wurf:""});window.finish=fi;
 soll(/^Blindside!/.test(texte[0]),"Meldung fehlt: "+texte[0]);
 return f});
console.log(out.length?"Fehler: "+out.join("; "):"Blindside in Ordnung",JSON.stringify(err.slice(0,3)));await b.close();process.exit(out.length||err.length?1:0)})();
