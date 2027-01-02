// ---------- Freier Ball (Fumble) ----------
// Der Ball liegt auf dem Feld und springt weiter; wer ihn sichert oder aufhebt, hat Ballbesitz (B.lose)
const eigeneLinie=()=>48-ENDZONE; // die Goal Line, die die Offense im Rücken hat
function fumble(c,text){
 const L=B.lose;
 G.lose={x:c.x,y:c.y,vx:(rnd()-.5)*L.sprung,vy:(rnd()-.5)*L.sprung,t:0,von:c,y0:c.y};
 inc(c,"Fumbles");fx(c,"loose");
 for(const o of team(0))if(o.eng)release(o,o.eng);
 // wer Awareness hat, merkt es sofort
 for(const p of G.pl){p.pull=null;p.cool=0;if(p!=c&&d10()+((p.a.run+p.a.kon)/2|0)<L.merken)p.stun=Math.max(p.stun,L.spaet)}
 if(!c.down){c.stun=Math.max(c.stun,L.verdutzt)}
 G.carrier=null;G.ball=G.lose;G.run=true;G.pass=false;G.reverser=null;
 say(`${text} Der Ball ist frei!`)}
// Misslungener Snap: aus Shotgun und Pistol öfter als direkt unter dem Center (B.fumble.snap)
function badSnap(){
 const qb=G.pl[0],F=B.fumble,tiefe=qb.y-G.los,art=tiefe>=F.shotgunAb?"shotgun":tiefe>=F.pistolAb?"pistol":"center";
 const c=team(0).filter(p=>p.pos=="OL").sort((a,b)=>Math.abs(a.x-qb.x)-Math.abs(b.x-qb.x))[0];
 if(rnd()>=F.snap[art]*Math.max(.3,1+(F.mitte*2-c.a.kon-qb.a.kon)/2*F.jeKon))return;
 fumble(qb,art=="center"?"Die Ballübergabe vom Center misslingt!":`Schlechter Snap von ${c.label}!`);
 // der Ball rutscht am QB vorbei nach hinten; er selbst ist gleich wieder dabei
 const b=G.lose;b.y=b.y0=runY(qb.y+(art=="center"?.3:1));b.vy=Math.abs(b.vy)*(art=="center"?.3:1);qb.stun=art=="center"?1:3}
// Ball verspringt, weil ihn keiner festhalten konnte
function abprallen(b){const L=B.lose;b.vx=(rnd()-.5)*L.sprung*2;b.vy=(rnd()-.5)*L.sprung*2}
function loseTick(){
 const b=G.lose,L=B.lose;b.t++;
 jederZug(p=>moveTo(p,b),2);
 b.x+=b.vx;b.y+=b.vy;b.vx*=L.rollt;b.vy*=L.rollt;
 for(const p of G.pl)rutschen(p);
 separate();
 messeTempo();
 if(!inBounds(b.x)||b.y<.4||b.y>47.6)return loseAus(b);
 if(b.t<L.frei)return;
 let dran=G.pl.filter(p=>!p.down&&!p.stun&&p.cool<=G.t&&dist(p,b)<=L.reichweite);
 if(!dran.length&&b.t>L.ende)dran=[nearest(b,G.pl)];
 if(!dran.length)return;
 // Gerangel: die beste Kombination aus Würfel, Konzentration und Kraft kommt an den Ball
 const p=dran.map(p=>[p,d10()+(p.a.kon+p.a.str)/2]).sort((a,z)=>z[1]-a[1])[0][0];
 if(d10()+p.a.kon<L.greifen&&b.t<=L.ende){p.cool=G.t+L.daneben;abprallen(b);return say(`${p.label} bekommt den Ball nicht zu fassen!`)}
 sichern(p,b)}
function sichern(p,b){
 const eigener=p.side==b.von.side,gegnerNah=G.pl.some(q=>q.side!=p.side&&!q.down&&dist(q,p)<B.lose.platz);
 // aufheben nur mit Platz; in der gegnerischen Endzone oder im Gedränge wirft er sich drauf
 const lauf=!gegnerNah&&!stMode()&&(eigener||p.y>=ENDZONE);
 p.x=b.x;p.y=b.y;p.cool=0;G.lose=null;G.ball=p;
 if(!eigener)inc(p,"FR");
 if(eigener){
  G.carrier=p;
  if(lauf){p.antritt=0;G.moves=0;return say(`${p.label} hebt den Ball auf und läuft!`)}
  p.down=true;
  // beim Return zählt die Strecke weiter für den Returner
  if(stMode()){b.von.y=p.y;G.carrier=G.ball=b.von}
  if(p.y<ENDZONE)return touchdown();
  return finish(`${p.label} sichert den freien Ball.`,p.y-ENDZONE)}
 if(p.y>=eigeneLinie()){p.down=true;return defTouchdown(p,`Fumble! ${p.label} sichert den Ball in der Endzone: Touchdown für die Defense!`,b.von)}
 if(lauf){G.carrier=p;G.zurueck={von:b.von,start:p.y};return say(`${p.label} hebt den Ball auf und läuft zurück!`)}
 p.down=true;verloren(p,p.y,`Fumble! ${p.label} sichert den Ball.`,b.von)}
// Die Defense hat den Ball in der Endzone, die die Offense verteidigt
function defTouchdown(p,text,von){inc(p,"Def TD");G.ausgang.defTd=true;return verloren(p,eigeneLinie(),text,von)}
// Ballbesitz wechselt: y = wo der Ball tot ist
function verloren(p,y,text,von=G.zurueck?.von){
 G.lose=G.zurueck=null;G.ausgang.fumble=true;
 G.turnSpot=y-ENDZONE;G.turnOff=seitlich(p.x);
 // bei Returns rechnet die Special-Teams-Auswertung mit dem Ort, an dem der Ballträger steht
 if(stMode()&&von){von.y=y;G.carrier=von}else G.carrier=p;
 return endDrive(text)}
function loseAus(b){
 const von=b.von;G.lose=null;
 if(b.y<=ENDZONE)return verloren(von,ENDZONE,"Fumble! Der Ball geht durch die Endzone: Touchback.",von)
 // nach vorn ins Aus zählt nur bis zur Stelle des Fumbles
 const y=Math.max(b.y,b.y0);G.carrier=G.ball=von;von.x=b.x;von.y=y;
 G.ausgang.insAus=true;return finish("Der freie Ball geht ins Aus.",y-ENDZONE)}
// ---------- Rücklauf der Defense ----------
// Wer macht was (B.ruecklauf): die nächsten Verfolger greifen an, die letzten Leute vor der Goal Line sichern ab,
// alle anderen halten eine eigene Bahn neben dem Ballträger. Jeder Mitspieler nimmt sich einen eigenen Verfolger vor
function ruecklaufRollen(c){
 const R=B.ruecklauf,steht=q=>!q.down&&q!=c,jaeger=G.pl.filter(q=>q.side!=c.side&&steht(q)).sort((a,b)=>dist(a,c)-dist(b,c));
 const frei=G.pl.filter(q=>q.side==c.side&&steht(q)),blockt=new Map();
 for(const g of jaeger){const p=nearest(g,frei);if(!p)break;blockt.set(p,g);frei.splice(frei.indexOf(p),1)}
 const hinten=jaeger.filter(q=>q.y>c.y+R.absichernAb).sort((a,b)=>b.y-a.y).slice(0,R.absichern),bahn=new Map(),n={"-1":0,1:0};
 for(const q of jaeger.filter(q=>!hinten.includes(q)).slice(R.angreifer)){const s=q.x<c.x?-1:1;bahn.set(q,s*R.bahn*++n[s])}
 return{blockt,hinten,bahn}}
// nur der Nächste geht direkt drauf, die anderen halten auf ihrer Seite eine Spur daneben, je näher, desto enger
function spurNeben(d,c){
 const V=B.verfolgen,l=dist(d,c),seite=d.x<c.x?-1:1,davor=team(d.side).filter(e=>e!=d&&free(e)&&dist(e,c)<l);
 return davor.length?seite*Math.min(1+davor.filter(e=>(e.x<c.x?-1:1)==seite).length,3)*V.spur*clamp((l-V.ab)/3,0,1):0}
function zurueckTick(){
 const c=G.carrier,L=B.lose,R=B.ruecklauf,ziel=eigeneLinie(),{blockt,hinten,bahn}=ruecklaufRollen(c);
 jederZug(p=>{
  if(p==c)return;
  if(p.side==c.side){const g=blockt.get(p),w=g&&dist(g,c);
   // Blocker: nah am Ballträger dazwischen, sonst direkt vor seinem Mann
   return moveTo(p,g?w<R.kontakt*2?{x:(g.x+c.x)/2,y:(g.y+c.y)/2}:{x:g.x+(c.x-g.x)/w*R.kontakt,y:g.y+(c.y-g.y)/w*R.kontakt}:{x:c.x+(p.x<c.x?-1:1)*R.geleit,y:c.y+R.geleit})}
  // absichern: zwischen Ballträger und Goal Line warten, statt ihm entgegenzulaufen
  if(hinten.includes(p))return moveTo(p,{x:c.x+(p==hinten[0]?0:(p.x<c.x?-1:1)*R.geleit),y:Math.min(ziel,Math.max(p.y,c.y+R.absichernAb))});
  if(bahn.has(p))return moveTo(p,{x:runX(c.x+bahn.get(p)),y:c.y+R.vor});
  const l=dist(p,c),k=l<2?0:Math.min(l/p.sp,8)*.5;moveTo(p,{x:c.x+(c.x-c.px)*k+spurNeben(p,c),y:c.y+(c.y-c.py)*k})},2);
 // der Returner nimmt die Richtung mit dem meisten Platz
 const jaeger=G.pl.filter(q=>q.side!=c.side&&!q.down);
 const wert=g=>{const t={x:c.x+Math.sin(g)*2,y:c.y+Math.cos(g)*2};return t.y-c.y+Math.min(...jaeger.map(q=>dist(q,t)),4)*.8-(inBounds(t.x)?0:5)};
 const g=[-1.3,-.9,-.45,0,.45,.9,1.3].sort((a,z)=>wert(z)-wert(a))[0];
 moveTo(c,{x:c.x+Math.sin(g)*2,y:c.y+Math.cos(g)*2},L.tempo);
 separate();
 messeTempo();
 const yards=()=>fmt(Math.max(0,yd(c.y-G.zurueck.start)));
 if(c.y>=ziel)return defTouchdown(c,`Fumble! ${c.label} trägt den Ball ${yards()} Yards zurück: Touchdown für die Defense!`);
 if(!inBounds(c.x)){G.ausgang.insAus=true;return verloren(c,c.y,`Fumble! ${c.label} trägt den Ball ${yards()} Yards zurück und geht ins Aus.`)}
 for(const d of jaeger){if(d.stun||d.cool>G.t)continue;
  // knapp außer Reichweite hechtet er, wie im Spielzug einmal
  const l=dist(d,c),hecht=l>B.tackle.reichweite;if(hecht){if(d.gehechtet||l>B.dive.weite+B.dive.weiteSchwung)continue;d.gehechtet=true;fx(d,"hecht")}
  if(d10()+tackleValue(d.a.tck)+B.tackle.bonus+(hecht?aktionsBonus(d,"hecht")+schwung(d)*B.dive.schwung-B.dive.malus:0)>=d10()+tackleValue((c.a.str+c.a.agi)/2)-1){c.down=true;fx(d,"tackle");inc(d,"Tackles");
   return verloren(c,c.y,`Fumble! ${c.label} trägt den Ball ${yards()} Yards zurück, ${d.label} stoppt ihn.`)}
  umwerfen(d,"tackle")}
 if(G.t>B.notTicks)return verloren(c,c.y,`Fumble! ${c.label} trägt den Ball ${yards()} Yards zurück.`)}
