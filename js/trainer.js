// TRAINER: wie ein Computerteam seine Spielzüge wählt. Ein gemeinsamer Coach, je Team ein Profil.
// Der Schlüssel ist der des Playbooks (js/playbook.js). Ohne Profil entscheidet der alte, neutrale Coach.
// arten: Faktor für Lauf, kurzen, mittleren, tiefen Pass auf die übliche Mischung in dieser Lage
// konzepte, formen: Lieblingsspielzüge und -formationen (Gewicht, sonst 1)
// stur: 0 = stellt um, wenn etwas nicht klappt, 1 = bleibt beim Plan, auch bei 3. und lang und bei Rückstand
// mut: bis zu so vielen Yards spielt er den 4. Versuch aus; zwei: Chance auf eine Two-Point Conversion, wenn es nicht nötig wäre
// audible: wie oft der QB bei einem erkannten Blitz auf einen schnellen Pass wechselt
// calls: Gewicht für Cover 2, 3, 4, Mann und Blitz; blitze: welche; bluff: wie oft er die Deckung verschleiert
const TRAINER={
 rammer:{name:"Mutter Grobe",spruch:"Seite eins. Und dann noch mal Seite eins.",stil:"Läuft, bis du müde bist.",
  arten:[4,.8,.5,.5],konzepte:{power:4,zone:2,ozone:1.5,toss:.5,reverse:.05,pa:3,boot:1.5,paover:2,slant:1.5},formen:{0:2,2:2,1:1.5,17:2,3:.4,6:.3},
  stur:1,mut:2.5,zwei:.15,audible:.15,calls:{c2:.4,c3:1,c4:.3,man:2.2,blitz:1.2,runfit:1.5},blitze:{agap:3,lb:1,safety:1},bluff:.1},
 falken:{name:"Oberst von Trott",spruch:"Wer pünktlich wirft, muss nicht hart werfen.",stil:"Kurze Pässe nach der Uhr, alles geordnet.",
  arten:[1.7,2.2,1.5,.45],konzepte:{quick:3,slant:3,qslant:2,hitch:2,curlflat:2,mesh:2,wheel:2,cross:1.5,draw:1.5,reverse:.05},formen:{7:2,3:2,4:1.5},
  stur:.3,mut:1.5,zwei:0,audible:.8,calls:{c2:1.6,c3:2.5,c4:1,man:1,blitz:.7,runfit:.8},blitze:{lb:1,edge:1},bluff:.15}};
// welcher Trainer für eine Einheit gilt; seite: "off" oder "def"
const trainerWahl=seite=>gameMode()?spielSetup.trainer?.[seite=="off"?G.poss:other(G.poss)]:null;
function trainerVon(seite){
 const w=trainerWahl(seite);if(w)return TRAINER[w];
 const b=gameMode()||buchWahl[seite]=="team"?(seite=="def"?TEAMS_D[G.teamD]:TEAMS_O[G.teamO]).buch:buchWahl[seite];return TRAINER[b]}
const gewogen=(l,g)=>ziehe(l,g,rnd);
// Offense: erst die Art, dann der Spielzug
function trainerPlay(T){
 const togo=yd(G.n-G.fd),spaet=gameMode()&&lastTwo()&&lead(G.poss)<0,halten=gameMode()&&G.quarter==4&&lead(G.poss)>0;
 // dieselbe Mischung wie beim neutralen Coach
 const w=spaet?[.05,.3,.45,.25]:halten?[.7,.14,.12,.04]:togo<=3?[.7,.3,.02,.02]:togo>=8?[.15,.25,.4,.2]:[.45,.3,.25,.03];
 const klemmt=G.dn>=3&&togo>=8||spaet; // jetzt müsste man werfen: nur der Sture bleibt halb bei seinem Plan
 const dreh=(1-T.stur)*(erfolg("#lauf")-erfolg("#pass"));
 T.arten.forEach((f,i)=>{w[i]*=klemmt&&!i?f**(.25+.35*T.stur):f});w[0]*=clamp(1+dreh,.4,2);
 const kurz=togo<=3,pool=PLAYS.filter(p=>cpuForm(p.form));
 const art=gewogen([0,1,2,3].filter(i=>pool.some(p=>p.cat==CATS[i])),i=>w[i]);
 return gewogen(pool.filter(p=>p.cat==CATS[art]),p=>(T.konzepte[p.concept]??1)*(T.formen[p.form]??1)*(p.option?4:1)*(1+(1-T.stur)*erfolg(p.concept))*(kurz&&schwereForm(p.form)||!kurz&&art&&weiteForm(p.form)?2:1))}
// Wie lauflastig der Gegner heute ist: 0 = ausgeglichen (rund 35 % Läufe), 1 = er läuft fast nur. Anfangs vorsichtig
function laufNeigung(){
 const n=k=>coachErfolg[angreifer()+k]?.n||0,l=n("#lauf"),p=n("#pass");return clamp(((l+2.5)/(l+p+7)-.35)/.5,-.5,1)}
// Defense: Deckung oder Blitz; läuft oder wirft der Gegner viel oder gut, stellt ein lernender Trainer um
function trainerCall(T){
 const lang=G.n-G.fd>3,dreh=(1-T.stur)*(erfolg("#lauf")-erfolg("#pass")),basis=lang?{c2:1,c3:1,c4:1.5,man:1,blitz:.8,runfit:.25}:{c2:.5,c3:1,c4:.2,man:1.3,blitz:1.3,runfit:1.2},merkt=(1-T.stur)*laufNeigung();
 return gewogen(Object.keys(T.calls),c=>basis[c]*T.calls[c]*clamp(1+dreh*(c=="c2"||c=="c4"?-1:1),.3,2)*(c=="runfit"?clamp(1+merkt*12,.1,12):c=="c2"||c=="c4"?clamp(1-merkt,.2,1.5):1))}
// gegen ein Laufteam stellt er auch gegen mehr Receiver eine schwere Front
const trainerSchwer=T=>laufNeigung()*(1-T.stur)>rnd();
const trainerSpec=(T,call)=>call=="blitz"?{cover:"c1",pressure:gewogen(Object.keys(T.blitze),k=>T.blitze[k])}:CALL_SPEC[call];
const trainerText=k=>`${TRAINER[k].name}: „${TRAINER[k].spruch}“`;
