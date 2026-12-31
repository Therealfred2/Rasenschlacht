// ABZEICHEN: welche Skills am Helm gezeigt werden, und wie.
// Abzeichen am Helm: nur die Techniken, die gerade zählen. Alle Skills eines Spielers stehen weiter in seinem Profil.
const ABZEICHEN={grund:"#cfd6dd",technik:"#ffffff",spezial:"#ffd23f"};
const WURF_SKILLS=[...Object.keys(WURF),"pocket"],FANG_SKILLS=[...Object.keys(FANG),"yac"],LAUF_SKILLS=[...Object.keys(LAUFMOVES),"haende"];
// vor dem Snap: was in diesem Spielzug auf dieser Position gebraucht werden kann. art: "pass", "run" oder beides,
// wenn man den Spielzug nicht kennen darf (du spielst Defense). Die Defense richtet sich nur nach der Position,
// sonst würde man an den Zeichen ihren Call ablesen.
function skillsNachAufgabe(p,art){
 if(p.side){const vorn=p.pos=="DL"||p.pos=="LB";return[
  ...art.includes("pass")?[...vorn?Object.keys(AKTIONEN):[],...p.pos=="DL"?[]:Object.keys(PASSD)]:[],
  ...p.pos=="DL"?[]:["hitstick"],
  ...art.includes("run")?["shed","wrap","hecht",...p.pos=="DL"?["getlow"]:[]]:[]]}
 if(p.pos=="QB")return art.includes("pass")?WURF_SKILLS:[];
 const laeufer=art.includes("run")&&(p.pos=="RB"||p.pos=="FB");
 return[
  ...art.includes("pass")?[...p.route?FANG_SKILLS:[],...p.route&&p.pos!="RB"?[]:Object.keys(KONTER)]:[],
  ...art.includes("run")?laeufer?LAUF_SKILLS:Object.keys(LAUFBLOCK):[]]}
// Special Teams: die Spezialitäten, dazu die Moves des Returners und das Tackling der Deckung
const skillsSpecial=p=>[...Object.keys(SPEZIAL),...p.id=="RET"?[...LAUF_SKILLS,...Object.keys(FANG)]:["wrap","hecht","hitstick"]];
// wenn das Spiel auf eine Entscheidung wartet: wer ist beteiligt, und womit
function skillsBeiFrage(p){
 if(G.air)return p==G.air.p?FANG_SKILLS:p.side&&dist(p,G.air.p)<3?Object.keys(PASSD):[];
 const c=G.carrier;
 if(c)return p==c?LAUF_SKILLS:p.side!=c.side&&!p.down&&dist(p,c)<2?["wrap","hecht","shed","hitstick"]:[];
 if(!G.pass)return[];
 return p==G.pl[0]?WURF_SKILLS:!p.side&&p.route&&!p.down?FANG_SKILLS:[]}
function abzeichenListe(p){
 if(G.phase!="pre"&&G.phase!="ask")return[];
 const nur=G.phase=="ask"?skillsBeiFrage(p):stMode()?skillsSpecial(p):skillsNachAufgabe(p,defMode()?["pass","run"]:[playById(G.pid).type=="pass"?"pass":"run"]);
 return Object.keys(p.skills||{}).filter(k=>!LAGE[k]&&nur.includes(k))}
function abzeichen(g,p,x,y){
 const l=abzeichenListe(p);if(!l.length)return;
 // während der Frage sitzen sie weiter außen, damit die Zeichen der Aktion frei bleiben
 const r=cell*.34,ab=G.phase=="ask"?1.6:.82;g.font=`bold ${Math.round(r*1.7)}px system-ui`;
 l.forEach((k,i)=>{const bx=x+(i-(l.length-1)/2)*r*2.1,by=y+aussen(p)*cell*ab;
  g.beginPath();g.arc(bx,by,r,0,7);g.fillStyle=ABZEICHEN[SKILL[k].gruppe];g.fill();g.strokeStyle="#10202e";g.lineWidth=1;g.stroke();
  g.fillStyle="#10202e";g.fillText(SYM[k],bx,by+.5)})}
