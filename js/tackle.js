// TACKLE: zu Boden bringen, hechten, Ball verlieren.

// gedämpfter Spielerwert für Laufblock und Tackle
const damped=(v,weight)=>B.werte.mitte+(v-B.werte.mitte)*weight;
const blockValue=v=>damped(v,B.werte.laufblock),tackleValue=v=>damped(v,B.werte.tackle);
const roll=v=>v.toLocaleString("de-DE",{maximumFractionDigits:1});
// ---------- Wucht und Schwung ----------
// Wucht: Gewicht mal aktuelles Tempo
const wucht=p=>p.gewicht*(p.v||0);
// Schwung: wie schnell er gerade ist, gemessen an seinem Höchsttempo (0 = steht, 1 = Sprint). Zählt für jeden Sprung
const schwung=p=>clamp((p.v||0)/p.sp,0,1);
// zu Boden gehen; wer beweglich ist, steht schneller wieder auf (Ballträger und QB bleiben liegen)
function umwerfen(p,art){p.down=true;p.liegt=Math.max(6,Math.round((B.liegen[art]-p.a.agi*B.liegen.jeAgi+(p.gewicht-B.liegen.normalKg)*B.liegen.jeKg)*(1-skillStufe(p,"aufsteher")*B.allgemein.aufsteher)))}
// ---------- Tackle ----------
// ohne Ansage trifft nur hart, wer den Hit Stick hat (bei ihm kostet es nichts)
const selbstStil=d=>skillStufe(d,"hitstick")?"hit":undefined;
// der QB lässt sich fallen: der Spielzug endet hier, ohne Tackle und ohne Fumble; die Uhr läuft wie nach einem Tackle
function qbSlide(c){
 c.down=true;G.ausgang.slide=true;finish(`${c.label} rutscht mit einem Slide zu Boden.`,c.y-ENDZONE)}
// true, wenn gerade eine Frage offen ist oder der Spielzug vorbei ist
function tackleAttempts(c,holder){
 for(const d of team(1)){
  if(G.lose)return true;
  if(d.down||d.stun||d.eng||d.cool>G.t)continue;
  if(dist(d,holder)>B.tackle.reichweite){if(c&&kannHechten(d,c)&&hechten(d,c))return true;continue}
  if(c){duel(d,c);return true}
  if(holder==G.pl[0]&&holder.y>=G.los&&entwischt(holder,d))continue;
  if(tackle(d,holder,null,selbstStil(d))||G.lose)return true}
 return false}
// Diving Tackle: der Läufer ist knapp außer Reichweite und zieht davon. Einmal je Verteidiger und Spielzug
function kannHechten(d,c){
 if(d.gehechtet||c==G.pl[0]&&c.y>=G.los&&!stMode()&&!G.option)return false;
 const l=dist(d,c);
 return l<=B.dive.weite+schwung(d)*B.dive.weiteSchwung+skillStufe(d,"hecht")*B.dive.jeStufe&&l>Math.hypot(c.px-d.px,c.py-d.py)+.05}
// true, wenn eine Frage offen ist oder der Spielzug vorbei ist
function hechten(d,c){
 const los=()=>{d.gehechtet=true;return tackle(d,c,null,null,true)};
 return defCtl().dive(d,c,los)}
// Pocket Presence: der QB spürt den Rusher und weicht einmal je Spielzug aus
function entwischt(qb,d){
 const s=skillStufe(qb,"pocket");if(!s||!G.pass||qb.entwischt||rnd()>=s*B.wirkung.pocket)return false;
 qb.entwischt=true;anstrengen(qb,B.muede.einsatz);qb.x=setX(qb.x+(qb.x>=d.x?1.3:-1.3));d.cool=G.t+10;fx(qb,"pocket");say(`${qb.label} weicht ${d.label} in der Pocket aus!`);return true}
// ---------- Ballhaltung ----------
const HALTUNG={locker:"locker in einer Hand",normal:"normal",fest:"fest mit beiden Armen"};
const STUFEN=["locker","normal","fest"];
// wie fest der Ball sein sollte: viel Platz = locker, ein Gegner in der Nähe = normal, Gedränge = fest
function haltungSoll(c){
 const H=B.halten,nah=G.pl.filter(q=>q.side!=c.side&&!q.down).map(q=>dist(q,c));
 return nah.filter(l=>l<H.eng).length>=2?"fest":nah.some(l=>l<H.weit)?"normal":"locker"}
// lockern geht sofort; nachfassen muss man auch wollen: wer wenig Disziplin und Konzentration hat, ist oft zu spät
function halten(c){
 const H=B.halten;if(c.sichert){c.halt="fest";return}
 const ist=STUFEN.indexOf(c.halt||"normal"),soll=STUFEN.indexOf(haltungSoll(c));
 if(soll<ist)c.halt=STUFEN[soll];
 else if(soll>ist&&rnd()<H.greift+(c.a.dis+c.a.kon)/2*H.jeWert)c.halt=STUFEN[ist+1];
 else c.halt=STUFEN[ist]}
// der QB hält den Ball beim Ausholen offen
const haltungVon=c=>c==G.pl[0]&&G.pass&&!G.carrier?(G.t>=G.playdef.first?"locker":"normal"):c.halt||"normal";
// von hinten getroffen, während der Ball locker ist: der gefährlichste Moment
const vonHinten=(d,c)=>(d.x-c.x)*(c.x-(c.px??c.x))+(d.y-c.y)*(c.y-(c.py??c.y))<0;
const haltFaktor=(c,d)=>{const h=haltungVon(c);return B.halten.risiko[h]*(h=="locker"&&vonHinten(d,c)?B.halten.hinten:1)};
// Sichere Hände verringern jede Fumble-Chance
const handschutz=c=>1-skillStufe(c,"haende")*B.allgemein.haende;
// auch beim normalen Tackle geht selten der Ball verloren: öfter beim Sack und beim Truck, seltener bei sicherem Umklammern
function fumbleChance(c,style,sack){const F=B.fumble;
 return F.tackle*Math.max(.3,1+(F.mitte-c.a.kon)*F.jeKon)*(sack?F.sack:1)*(style=="wrap"?F.wrap:1)*handschutz(c)}
// allein gegen den Läufer im offenen Feld? Wer schon beim Fang dran ist, packt zu, bevor der Receiver ausweichen kann
const offenesFeld=(d,c)=>!(c.fangTakt!=null&&G.t<=c.fangTakt+B.tackle.nachFang)&&(c.y<G.los-B.tackle.offenAb||stMode())&&!team(1).some(e=>e!=d&&free(e)&&dist(e,c)<B.tackle.umkreis);
// Tackle mit den Würfeln wx (Verteidiger) und wy (Ballträger): beide Summen und ob das Tackle sitzt. Ändert nichts, dieselbe Formel gilt für Wurf und Anzeige
function tackleWurf(wx,wy,d,c,move,style,hecht){
 const x=wx+tackleValue(d.a.tck)+(hecht?aktionsBonus(d,"hecht")+schwung(d)*B.dive.schwung-B.dive.malus:skillStufe(d,"wrap")*B.wirkung.wrap),run=move?LAUFMOVES[move].wert(c):((c.a.str||5)+(c.a.agi||5))/2,y=wy+tackleValue(run)-1+(move?aktionsBonus(c,move):0)+(c.frisch||0)*B.wirkung.yacTackle-(move?G.moves*B.tackle.jeWeitererMove:0);
 const hit=(B.hit[style]||0)+(style=="hit"&&skillStufe(d,"hitstick")?B.hitstick.ausgleich:0),T=B.tackle,mehr=wucht(c)-wucht(d),anlauf=clamp(mehr*T.jeWucht,-T.wuchtMax,T.wuchtMax)*(move=="truck"?2:1);
 return{x,y,mehr,sitzt:x+T.bonus-(offenesFeld(d,c)?T.offen:0)+hit+(d.secure?B.ball.sichern:0)>=y+anlauf}}
// Wahrscheinlichkeit (0 bis 1), dass das Tackle sitzt: alle 100 Würfelpaare durchgezählt
function tackleChance(d,c,move,style,hecht){
 let n=0;for(let a=1;a<=10;a++)for(let b=1;b<=10;b++)if(tackleWurf(a,b,d,c,move,style,hecht).sitzt)n++;
 // Return Ace: der erste Zugriff kann vorher ins Leere gehen
 return n/100*(1-(c.entgleitet||0))}
// true, wenn der Spielzug vorbei ist
function tackle(d,c,move,style,hecht){
 // Return Ace: der erste Tackle greift manchmal ins Leere
 if(c.entgleitet){const p=c.entgleitet;c.entgleitet=0;
  if(rnd()<p){umwerfen(d,"tackle");fx(c,"retace");say(`${c.label} entwischt ${d.label} beim ersten Zugriff!`);return false}}
 anstrengen(d,hecht?B.muede.einsatz:B.muede.tackle);if(hecht)fx(d,"hecht");if(move){fx(c,move);anstrengen(c,B.muede.move[LAUFMOVES[move].gruppe])}
 const{x,y,mehr,sitzt}=tackleWurf(d10(),d10(),d,c,move,style,hecht);if(move)G.moves++;c.frisch=0;
 if(move=="juke"||move=="wirbel"){c.x=setX(c.x+(c.x>=d.x?1:-1))}
 if(sitzt)return zuBoden(d,c,{move,style,hecht,mehr,wurf:`${roll(x)}:${roll(y)}`});
 if(!move&&!hecht)fx(c,"broke");
 umwerfen(d,"tackle");say(hecht?`${d.label} hechtet ins Leere (${roll(x)}:${roll(y)}).`:`${c.label} bricht das Tackle (${roll(y)}:${roll(x)}).`);if(move){go()}return false}
// der Ballträger geht zu Boden: Touchdown, Sack, Fumble oder einfach das Ende des Spielzugs
function zuBoden(d,c,{move,style,hecht,mehr,wurf}){
 const qbHinten=()=>c==G.pl[0]&&c.y>G.los&&!stMode()&&!G.option,T=B.tackle;
 const stick=style=="hit"?skillStufe(d,"hitstick"):0,blind=blindTreffer(d,c);
 fx(d,hecht?"hecht":stick?"hitstick":"tackle");inc(d,"Tackles");c.down=true;if(move=="truck")c.y-=B.tackle.truckSchub;if(move=="wirbel")c.y+=B.tackle.wirbelVerlust;
 // mit mehr Wucht fällt der Ballträger noch nach vorn (nicht beim Sack)
 // wer mit Hit Stick getroffen wird, kippt nicht mehr nach vorn
 if(!qbHinten()&&!stick)c.y-=clamp(mehr*T.jeSchub,0,T.schubMax);
 if(c.y<ENDZONE){touchdown();return true}
 if(qbHinten()){G.ausgang.sack=true;inc(d,"Sacks");inc(c,"Sacks kassiert");if(d.beat)inc(d.beat,"Sacks zugelassen")}
 else if(c.y>G.los)inc(d,"TFL");
 // Ball heraus: beim harten Treffen kann der Würfel allein reichen, sonst die Fumble-Chance (mit Hit Stick höher)
 const wuchtig=()=>d10()+d.a.str-c.a.kon+(move=="stiff"?B.tackle.stiffFumble:0)+B.halten.hart[haltungVon(c)]-skillStufe(c,"haende")>=B.hit.fumbleAb;
 // aus dem toten Winkel zählt der größere Zuschlag, Hit Stick und Blindside addieren sich nicht
 const chance=()=>(fumbleChance(c,style,qbHinten())+Math.max(stick*B.hitstick.fumble,blind?B.blind.fumble:0)*handschutz(c))*haltFaktor(c,d);
 if(style=="hit"&&wuchtig()||rnd()<chance()){inc(d,"FF");umwerfen(c,"tackle");fumble(c,`${blind?"Blindside! ":""}${d.label} schlägt ${c.label} den Ball heraus!`);d.cool=G.t+2;return false}
 finish(`${blind?"Blindside! ":""}${d.label} ${qbHinten()?"sackt":hecht?"holt mit einem Hechtsprung":"tackelt"} ${c.label}${hecht&&!qbHinten()?" von den Beinen":""} (${wurf}).`,c.y-ENDZONE);return true}
