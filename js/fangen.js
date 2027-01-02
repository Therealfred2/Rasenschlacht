// FANGEN: alles, wenn der Ball ankommt. Die Wahl beider Seiten, das Duell in der Luft, Fang und Interception.

// ---------- Das Duell ----------
// Wer kommt höher an den Ball: Sprungkraft und Größe im Vergleich
const luftVorteil=(p,d)=>{const F=B.fangen;return clamp((p.a.spr-d.a.spr)*F.jeSprung+(p.groesse-d.groesse)*F.jeCm,-F.luftMax,F.luftMax)};
// Zu- oder Abschlag für den Receiver: mit Körperkontakt zählt Catch in Traffic, sonst High Point
// Ein hoher Ball lässt Größe, Sprungkraft und High Point doppelt zählen
const fangDuell=(p,d,q)=>{const k=dist(p,d)<B.fangen.koerper?"traffic":"highpoint",hoch=q=="hoch";
 return luftVorteil(p,d)*(hoch?2:1)+(schwung(p)-schwung(d))*B.fangen.schwung+aktionsBonus(p,k)+(hoch&&k=="highpoint"?Math.max(0,aktionsBonus(p,k)):0)};

// ---------- Deine Entscheidungen und die des Computers ----------
const BALL_TEXT={hoch:"Hoher Ball",niedrig:"Niedriger Ball",schlecht:"Schlechter Wurf"};
const ballText=()=>[BALL_TEXT[G.air.q],G.air.spiral&&"enge Spirale"].filter(Boolean).join(", ");
// Wer beim Pass auf G.air.to am nächsten dran ist, wenn überhaupt jemand
function amBall(){const p=G.air.to,d=nearest(p,team(1).filter(free));return d&&dist(d,p)<=B.ball.reichweite+1?d:null}
const uebung=(p,k)=>skillStufe(p,k)?" "+"I".repeat(skillStufe(p,k)):" (ungeübt)";
function askBall(){
 const d=amBall();if(!d)return false;
 const wahl=(text,feld)=>[text,()=>{d[feld]=true;go()}];
 ask(`Pass auf ${G.air.to.label}!${ballText()?" "+ballText()+".":""} Was macht #${d.nr} ${d.name}?`,[wahl("Auf den Ball: Interception möglich, Fänger sonst frei","playBall"),wahl(`Swat${uebung(d,"swat")}: leichter wegschlagen, kein Abfangen`,"swat"),
  wahl(`Knock Loose${uebung(d,"loose")}: beim Fang den Ball herausschlagen`,"loose"),wahl("Mann sichern: sicherer Tackle nach dem Fang","secure")]);return true}
// der Computer nutzt Swat oder Knock Loose, wenn sein Spieler es gelernt hat
function cpuBall(){
 const d=amBall();if(d&&(G.air.q=="hoch"||G.air.q=="schlecht")&&rnd()<B.ballart.cpuBall)d.playBall=true;else if(d&&rnd()<B.fangen.cpuTechnik){if(skillStufe(d,"swat"))d.swat=true;else if(skillStufe(d,"loose"))d.loose=true}return false}
// Fangen oder sichern: gefragt wird nur, wenn ein Verteidiger dran ist
function askCatch(){
 if(!amBall())return false;const p=G.air.to;
 ask(`Der Ball kommt zu ${p.label}.${ballText()?" "+ballText()+".":""} Wie fangen?`,[[G.air.q=="niedrig"?"Normal":"Normal: mit Yards nach dem Fang",()=>go()],["Sicher fangen: fängt leichter, geht aber zu Boden",()=>{p.sicher=true;go()}]]);return true}
// der Computer sichert in der Endzone und beim 3. oder 4. Versuch, wenn es für das First Down reicht
function cpuCatch(){
 const p=G.air.to;if(amBall()&&(G.air.q=="niedrig"||p.y<ENDZONE||G.dn>=3&&G.fd&&p.y-ENDZONE<=G.fd))p.sicher=true;return false}

// ---------- Diving PD ----------
// Wer bei der Ankunft knapp zu weit für eine normale Abwehr steht und sich noch hinwerfen kann
function hechtPDKandidat(){
 const p=G.air.to,d=nearest(p,team(1).filter(free));if(!d||stMode())return null;
 const l=dist(d,p),R=B.ball.reichweite;return l>=R&&l<=R+B.hechtpd.weite+schwung(d)*B.hechtpd.weiteSchwung?d:null}
// Chance, den Ball aus dem Hechtsprung wegzuschlagen, falls er sonst gefangen würde
function hechtPDChance(d){
 const H=B.hechtpd,weit=(dist(d,G.air.to)-B.ball.reichweite)/(H.weite+H.weiteSchwung);
 return clamp(H.basis-weit*H.fern+(d.a.cov-6)*H.jeCov+(d.a.spr-6)*H.jeSpr+aktionsBonus(d,"hechtpd")*H.jeBonus+(schwung(d)-.5)*H.schwung,H.min,H.max)}
// der Computer wirft sich hin, wenn die Chance reicht; in der Endzone kostet es nichts mehr
function cpuHechtPD(){
 const d=hechtPDKandidat();if(d&&(G.air.to.y<ENDZONE||hechtPDChance(d)>=B.hechtpd.cpuAb))d.hechtPD=hechtPDChance(d);return false}
function askHechtPD(){
 const d=hechtPDKandidat();if(!d)return false;const chance=hechtPDChance(d);
 const weiter=()=>{G.phase="live";arrive();if(G.phase=="live")go()};
 ask(`Der Ball ist gleich bei ${G.air.to.label}, #${d.nr} ${d.name} steht knapp zu weit weg.`,[
  [`Hechten nach dem Ball${uebung(d,"hechtpd")}: weg, oder du liegst`,()=>{d.hechtPD=chance;weiter()},{chance,info:"Daneben liegst du"}],
  ["Auf den Beinen bleiben",weiter]]);return true}

// ---------- Ankunft ----------
function arrive(){
 const{p,k,q,spiral}=G.air,P=B.pass,W=B.ball,F=B.fangen,A=B.ballart,sicher=p.sicher,vonY=G.air.y,x=d10()+(sicher?F.sicherBonus:0)+(A.fang[q]||0)+(spiral?A.spiralFang:0);G.air=null;
 const hecht=team(1).find(d=>d.hechtPD),hechtChance=hecht?.hechtPD;
 if(hecht){delete hecht.hechtPD;umwerfen(hecht,"tackle");fx(hecht,"hechtpd");anstrengen(hecht,B.muede.einsatz)}
 // niedrige Bälle sind kaum abzufangen, hohe und schlechte leichter, enge Spiralen schwerer
 const tief=q=="niedrig",intLeichter=(q=="hoch"||q=="schlecht"?1:0)-(spiral?1:0);
 const d=nearest(p,team(1).filter(free)),near=d&&dist(d,p)<W.reichweite,swat=near&&d.swat,loose=near&&d.loose;
 // ohne deine Wahl geht nur ein aufmerksamer Verteidiger auf den Ball
 const playBall=near&&!swat&&!loose&&(d.playBall||!d.secure&&!defMode()&&d.a.pas>=8);
 // wem das Ziel angekreidet wird: wer am Ball ist, sonst sein Manndecker, sonst der nächste in Reichweite
 const decker=near?d:team(1).find(o=>o.man==p)||(d&&dist(d,p)<P.zustaendig?d:null);
 if(decker)inc(decker,"Targets");
 // nicht gefangen: nach vorn ist der Pass tot, nach hinten ist der Ball frei
 const rueck=nachHinten(p,vonY),tot=text=>rueck?rueckpassFrei(p,text):finish(text,G.n),
  // gefangen wäre er: jetzt zählt der Hechtsprung
  faengt=(text,liegt)=>{
   if(!fuesseDrin(p))return finish(`${p.label} bekommt die Füße nicht ins Feld: unvollständig.`,G.n);
   if(hecht){if(rnd()<hechtChance){G.thrower=null;inc(hecht,"Abgewehrt");return tot(`${hecht.label} hechtet dazwischen und schlägt den Ball weg.`)}
    const vorbei=`${hecht.label} hechtet vorbei und liegt. `;text=vorbei+text;if(liegt)liegt=vorbei+liegt}
   return rueck||!liegt?gefangen(p,decker,text,liegt):fangenOderLassen(p,()=>gefangen(p,decker,text,liegt))};
 if(swat||loose)anstrengen(d,B.muede.einsatz);
 let einhand=false;
 if(x>=k&&near){
  const def=d10()+d.a.cov+(playBall?W.aufDenBall:0)+(swat?W.aufDenBall+aktionsBonus(d,"swat"):0)+(q=="schlecht"?1:0),off=d10()+((p.a.cat+p.a.kon)/2)+W.vorteilFaenger+fangDuell(p,d,q);
  if(def>off){
   const hawk=skillStufe(d,"ballhawk");
   if(playBall&&!tief&&def-off>=W.abstandInt-hawk-intLeichter&&d10()+d.a.cat>=W.fangInt-2*hawk-intLeichter)return interception(d,`${d.label} fängt den Ball ab!`);
   einhand=kannAktion(p,"onehand")&&def-off<=F.einhandKnapp&&d10()+p.a.cat+aktionsBonus(p,"onehand")>=F.einhandAb;
   if(!einhand){G.thrower=null;inc(d,"Abgewehrt");fx(d,swat?"swat":"broke");return tot(`${d.label} schlägt den Ball weg.`)}
   fx(p,"onehand");anstrengen(p,B.muede.einsatz)}
  if(playBall)d.stun=W.freiNachFehler}
 if(x>=k){
  if(loose){
   if(d10()+d.a.str+aktionsBonus(d,"loose")>=F.looseAb+(sicher?F.looseSicher:0)){G.thrower=null;inc(d,"Abgewehrt");fx(d,"loose");return tot(`${d.label} schlägt ${p.label} den Ball beim Fang heraus.`)}
   d.stun=W.freiNachFehler}
  return faengt(einhand?`${p.label} fängt mit einer Hand!`:`${p.label} fängt (${x}, nötig ${k}+).`,sicher?`${p.label} sichert den Ball (${x}, nötig ${k}+).`:tief&&`${p.label} holt den Ball knapp über dem Rasen (${x}, nötig ${k}+).`)}
 // knapp daneben: wer hechten kann, holt ihn noch, liegt dann aber
 if(k-x<=F.diveKnapp&&kannAktion(p,"diving")&&d10()+p.a.cat+aktionsBonus(p,"diving")+(schwung(p)-.5)*F.diveSchwung>=F.diveAb){fx(p,"diving");anstrengen(p,B.muede.einsatz);return faengt("",`Diving Catch von ${p.label}!`)}
 G.thrower=null;
 if(playBall&&!tief&&d10()+d.a.cat>=W.fangIntFehlwurf)return interception(d,`${d.label} fängt den Fehlwurf ab!`);
 if(near&&!tief&&dist(d,p)<P.interceptAbstand&&x-(A.fang[q]||0)<=(q=="schlecht"?2:1)&&d10()+d.a.cat>=W.abprallInt)return interception(d,"Interception!");
 // knapp verfehlt und niemand dran: oft lag der Ball schon an den Händen
 if(!near&&!sicher&&x>=k-P.dropKnapp&&d10()+p.a.cat<=P.dropBis){inc(p,"Drops");return tot(`${p.label} lässt den Ball fallen (${x}, nötig ${k}+).`)}
 tot(`Pass unvollständig (${x}, nötig ${k}+).`)}
const anDerLinie=p=>Math.min(p.x+G.off,21-G.off-p.x)<B.fuss.nah;
// An der Seitenlinie muss der Receiver die Füße im Feld behalten (B.fuss)
function fuesseDrin(p){
 const F=B.fuss,rand=Math.min(p.x+G.off,21-G.off-p.x);if(stMode()||!anDerLinie(p))return true;
 const s=skillStufe(p,"toetap"),ok=d10()+p.a.fus+s*F.toeTap>=F.noetig+(rand<F.aufDerLinie?F.schwerer:0);
 if(ok){if(s)fx(p,"toetap")}else G.thrower=null;
 return ok}
// Ein Pass nach hinten (vom Werfer aus gesehen) ist kein Vorwärtspass
const nachHinten=(p,vonY)=>!stMode()&&p.y>vonY+B.fangen.rueckAb;
function rueckpassFrei(p,text){
 const werfer=G.thrower||G.pl[0];G.thrower=null;
 fumble(werfer,`${text} Das war ein Rückpass.`);
 Object.assign(G.lose,{x:p.x,y:p.y,y0:p.y})}
// Ginge er hinter der Line zu Boden und wäre sofort berührt, darf er den Vorwärtspass auch fallen lassen
function fangenOderLassen(p,fangen){
 const verlust=yd(p.y-G.los);
 if(verlust<B.fangen.lassenAbYards||!team(1).some(d=>!d.down&&dist(d,p)<=B.tackle.reichweite))return fangen();
 const lassen=()=>{G.thrower=null;finish(`${p.label} lässt den Ball absichtlich fallen.`,G.n)};
 if(defMode())return lassen();
 ask(`${p.label} ginge ${fmt(verlust)} Yards hinter der Line zu Boden, ein Gegner ist dran.`,[
  [`Fangen: ${fmt(verlust)} Yards Raumverlust`,()=>{G.phase="live";fangen()}],
  ["Fallen lassen: unvollständig, kein Raumverlust",lassen]])}
// Der Fang zählt. liegt: Text, wenn er dabei zu Boden geht. Vorbei ist der Spielzug erst, wenn ihn ein Gegner berührt
function gefangen(p,decker,text,liegt){
 inc(G.thrower,"Pässe komplett");inc(p,"Fänge");G.carrier=G.ball=p;p.fangTakt=G.t;p.fang=Math.max(0,p.y-ENDZONE);if(decker)inc(decker,"Catches allowed");G.run=true;G.caught=G.t-10;p.wp=null;
 // YAC Attack: kurzer Antritt, und der erste Tackle wird schwerer
 const yac=skillStufe(p,"yac");if(yac&&!liegt){p.antritt=yac*B.wirkung.yacTicks;p.frisch=yac;anstrengen(p,B.muede.einsatz);fx(p,"yac")}
 if(!liegt){if(!p.fx||p.fx.until<=G.t)fx(p,"catch");return say(yac?`${text} YAC Attack!`:text)}
 if(p.y<ENDZONE)return touchdown();
 umwerfen(p,"fang");p.liegend=true;
 if(!beruehrt(p,liegt))say(`${liegt} Noch hat ihn keiner berührt.`)}
// ein liegender Ballträger ist erst down, wenn ein Gegner an ihm dran ist
function beruehrt(c,text){
 const d=team(1).find(d=>!d.down&&dist(d,c)<=B.tackle.reichweite);if(!d)return false;
 inc(d,"Tackles");fx(d,"tackle");finish(`${text} ${d.label} berührt ihn, er ist down.`,c.y-ENDZONE);return true}
function interception(d,text){G.ausgang.interception=true;G.turnSpot=d.y-ENDZONE;G.turnOff=seitlich(d.x);G.thrower=null;inc(d,"Interceptions");coachMerke(0,true);inc(G.pl[0],"INT geworfen");fx(d,"catch");if(d.y>=eigeneLinie()){inc(d,"Def TD");G.ausgang.defTd=true;text+=" Touchdown für die Defense!"}
 return endDrive(`Interception! ${text.replace("Interception!","")}`.trim())}
