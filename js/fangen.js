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
 ask(`Der Ball kommt zu ${p.label}.${ballText()?" "+ballText()+".":""} Wie fangen?`,[[G.air.q=="niedrig"?"Normal":"Normal: mit Yards nach dem Fang",()=>go()],["Sicher fangen: fängt leichter, geht aber sofort zu Boden",()=>{p.sicher=true;go()}]]);return true}
// der Computer sichert in der Endzone und beim 3. oder 4. Versuch, wenn es für das First Down reicht
function cpuCatch(){
 const p=G.air.to;if(amBall()&&(G.air.q=="niedrig"||p.y<ENDZONE||G.dn>=3&&G.fd&&p.y-ENDZONE<=G.fd))p.sicher=true;return false}

// ---------- Ankunft ----------
function arrive(){
 const{p,k,q,spiral}=G.air,P=B.pass,W=B.ball,F=B.fangen,A=B.ballart,sicher=p.sicher,x=d10()+(sicher?F.sicherBonus:0)+(A.fang[q]||0)+(spiral?A.spiralFang:0);G.air=null;
 // niedrige Bälle sind kaum abzufangen, hohe und schlechte leichter, enge Spiralen schwerer
 const tief=q=="niedrig",intLeichter=(q=="hoch"||q=="schlecht"?1:0)-(spiral?1:0);
 const d=nearest(p,team(1).filter(free)),near=d&&dist(d,p)<W.reichweite,swat=near&&d.swat,loose=near&&d.loose;
 // ohne deine Wahl geht nur ein aufmerksamer Verteidiger auf den Ball
 const playBall=near&&!swat&&!loose&&(d.playBall||!d.secure&&!defMode()&&d.a.pas>=8);
 // wem das Ziel angekreidet wird: wer am Ball ist, sonst sein Manndecker, sonst der nächste in Reichweite
 const decker=near?d:team(1).find(o=>o.man==p)||(d&&dist(d,p)<P.zustaendig?d:null);
 if(decker)inc(decker,"Targets");
 if(swat||loose)anstrengen(d,B.muede.einsatz);
 let einhand=false;
 if(x>=k&&near){
  const def=d10()+d.a.cov+(playBall?W.aufDenBall:0)+(swat?W.aufDenBall+aktionsBonus(d,"swat"):0)+(q=="schlecht"?1:0),off=d10()+((p.a.cat+p.a.kon)/2)+W.vorteilFaenger+fangDuell(p,d,q);
  if(def>off){
   const hawk=skillStufe(d,"ballhawk");
   if(playBall&&!tief&&def-off>=W.abstandInt-hawk-intLeichter&&d10()+d.a.cat>=W.fangInt-2*hawk-intLeichter)return interception(d,`${d.label} fängt den Ball ab!`);
   einhand=kannAktion(p,"onehand")&&def-off<=F.einhandKnapp&&d10()+p.a.cat+aktionsBonus(p,"onehand")>=F.einhandAb;
   if(!einhand){G.thrower=null;inc(d,"Abgewehrt");fx(d,swat?"swat":"broke");return finish(`${d.label} schlägt den Ball weg.`,G.n)}
   fx(p,"onehand");anstrengen(p,B.muede.einsatz)}
  if(playBall)d.stun=W.freiNachFehler}
 if(x>=k){
  if(loose){
   if(d10()+d.a.str+aktionsBonus(d,"loose")>=F.looseAb+(sicher?F.looseSicher:0)){G.thrower=null;inc(d,"Abgewehrt");fx(d,"loose");return finish(`${d.label} schlägt ${p.label} den Ball beim Fang heraus.`,G.n)}
   d.stun=W.freiNachFehler}
  return gefangen(p,decker,einhand?`${p.label} fängt mit einer Hand!`:`${p.label} fängt (${x}, nötig ${k}+).`,sicher?`${p.label} sichert den Ball (${x}, nötig ${k}+).`:tief&&`${p.label} holt den Ball knapp über dem Rasen (${x}, nötig ${k}+).`)}
 // knapp daneben: wer hechten kann, holt ihn noch, liegt dann aber
 if(k-x<=F.diveKnapp&&kannAktion(p,"diving")&&d10()+p.a.cat+aktionsBonus(p,"diving")+(schwung(p)-.5)*F.diveSchwung>=F.diveAb){fx(p,"diving");anstrengen(p,B.muede.einsatz);return gefangen(p,decker,"",`Diving Catch von ${p.label}!`)}
 G.thrower=null;
 if(playBall&&!tief&&d10()+d.a.cat>=W.fangIntFehlwurf)return interception(d,`${d.label} fängt den Fehlwurf ab!`);
 if(near&&!tief&&dist(d,p)<P.interceptAbstand&&x-(A.fang[q]||0)<=(q=="schlecht"?2:1)&&d10()+d.a.cat>=W.abprallInt)return interception(d,"Interception!");
 // knapp verfehlt und niemand dran: oft lag der Ball schon an den Händen
 if(!near&&!sicher&&x>=k-P.dropKnapp&&d10()+p.a.cat<=P.dropBis){inc(p,"Drops");return finish(`${p.label} lässt den Ball fallen (${x}, nötig ${k}+).`,G.n)}
 finish(`Pass unvollständig (${x}, nötig ${k}+).`,G.n)}
// Der Fang zählt. liegt: Text, wenn er dabei zu Boden geht und der Spielzug hier endet
function gefangen(p,decker,text,liegt){
 inc(G.thrower,"Pässe komplett");inc(p,"Fänge");G.carrier=G.ball=p;p.fang=Math.max(0,p.y-ENDZONE);if(decker)inc(decker,"Catches allowed");G.run=true;G.caught=G.t-10;p.wp=null;
 // YAC Attack: kurzer Antritt, und der erste Tackle wird schwerer
 const yac=skillStufe(p,"yac");if(yac&&!liegt){p.antritt=yac*B.wirkung.yacTicks;p.frisch=yac;anstrengen(p,B.muede.einsatz);fx(p,"yac")}
 if(!liegt){if(!p.fx||p.fx.until<=G.t)fx(p,"catch");return say(yac?`${text} YAC Attack!`:text)}
 if(p.y<ENDZONE)return touchdown();
 p.down=true;finish(liegt,p.y-ENDZONE)}
function interception(d,text){G.ausgang.interception=true;G.turnSpot=d.y-ENDZONE;G.turnOff=seitlich(d.x);G.thrower=null;inc(d,"Interceptions");coachMerke(0,true);inc(G.pl[0],"INT geworfen");fx(d,"catch");return endDrive(`Interception! ${text.replace("Interception!","")}`.trim())}
