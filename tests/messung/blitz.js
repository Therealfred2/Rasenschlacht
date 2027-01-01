// Messung: Welchen Weg nimmt ein Blitzer zum QB? Seiten: Weg nach außen über den Startpunkt hinaus, Umweg gegenüber der Luftlinie.
// Der QB wirft hier nie, damit man den ganzen Weg sieht; Sacks und Yards gelten deshalb nur im Vergleich zweier Seiten.
// Aufruf: node tests/messung/blitz.js [Seite] [Versuche je Druck]
const {seite}=require('../helfer');
(async()=>{const{b,p,err}=await seite(process.argv[2]||'index.html');
console.log((await p.evaluate(N=>{still();computerSpielt();CPU_OFF.pass=()=>go();B.maxTicks=60;B.pass.letzteFrage=99;setMode("def");const out=[];
 for(const pressure of["none","cb","safety","edge","lb","agap"]){const s={n:0,aus:0,weg:0,wegN:0,da:0,zeit:0,auf:0,sack:0,y:0,nah:0,nahN:0};startwert(77);
  for(let i=0;i<N;i++){G.n=30;G.fd=26;G.dn=1;G.nextOff=0;do setupDefense();while(G.play!="pass"||playById(G.pid).draw||playById(G.pid).screen);G.dbluff=null;pickDefense({front:"43",cover:"c1",pressure});
   const z=team(1).filter(d=>d.rush&&d.pos!="DL"),sa=G.dstat.sacks;snap();const m=z.map(d=>({d,x0:d.x,y0:d.y,px:d.x,py:d.y,l:0,aus:0,fertig:false}));let warf=false;
   ablaufen(l=>l[0],()=>{const qb=G.pl[0];if(!warf&&(G.air||G.run||G.carrier||G.phase=='post')){warf=true;for(const q of m){s.nah+=dist(q.d,qb);s.nahN++}}if(warf)return;for(const q of m){if(q.fertig)continue;q.l+=Math.hypot(q.d.x-q.px,q.d.y-q.py);q.px=q.d.x;q.py=q.d.y;
     const sgn=q.x0<10.5?-1:1;q.aus=Math.max(q.aus,(q.d.x-q.x0)*sgn);if(q.d.eng){q.fertig=true;s.auf++}
     else if(dist(q.d,qb)<1.5){q.fertig=true;s.da++;s.zeit+=G.t;s.weg+=q.l/Math.max(.1,Math.hypot(q.d.x-q.x0,q.d.y-q.y0))}}});
   s.n++;s.y+=G.gain||0;s.sack+=G.dstat.sacks-sa;s.b=(s.b||0)+m.length;for(const q of m)s.aus+=q.aus}
  const B1=s.b||1;out.push(`${PRESSURES[pressure].name.padEnd(14)} nach außen ${(s.aus/B1*2.5).toFixed(1)} Yards, kommt frei an ${(s.da/B1*100).toFixed(0)} % nach ${(s.zeit/(s.da||1)).toFixed(1)} Ticks (Weg ${(s.weg/(s.da||1)).toFixed(2)}× Luftlinie), beim Abwurf ${(s.nah/(s.nahN||1)*2.5).toFixed(1)} Yards vom QB, aufgenommen ${(s.auf/B1*100).toFixed(0)} %, Sacks ${(s.sack/s.n*100).toFixed(1)} %, Ø ${(s.y/s.n).toFixed(1)} Yards`)}
 return out.join("\n")},+process.argv[3]||600)),JSON.stringify(err.slice(0,3)));await b.close()})();
