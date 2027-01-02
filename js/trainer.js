// TRAINER: wie ein Computerteam seine Spielzüge wählt. Ein gemeinsamer Coach, je Team ein Profil.
// Der Schlüssel ist der des Playbooks (js/playbook.js). Ohne Profil entscheidet der alte, neutrale Coach.
// arten: Faktor für Lauf, kurzen, mittleren, tiefen Pass auf die übliche Mischung in dieser Lage
// konzepte, formen: Lieblingsspielzüge und -formationen (Gewicht, sonst 1)
// stur: 0 = stellt um, wenn etwas nicht klappt, 1 = bleibt beim Plan, auch bei 3. und lang und bei Rückstand; sturD: eigener Wert für die Defense
// mut: bis zu so vielen Yards spielt er den 4. Versuch aus; zwei: Chance auf eine Two-Point Conversion, wenn es nicht nötig wäre
// audible: wie oft der QB bei einem erkannten Blitz auf einen schnellen Pass wechselt
// calls: Gewicht für Cover 2, 3, 4, Mann und Blitz; blitze: welche; bluff: wie oft er die Deckung verschleiert
// zeigt: Anteil Show Blitz an der Täuschung (sonst getarnte Deckung); tarnt: wie oft ein Blitz getarnt ist, sonst wie bluff
// mann: welche Deckung hinter „Mann“ steckt (Cover 1, Cover 0, 2 Man Under)
// tempo: Sekunden je Huddle von bis: liegt er hinten, die kürzeste, führt er, die längste Zeit, sonst dazwischen
// fake: Faktor für Fake Punts; danach: was er nach dem Spiel sagt
const TRAINER={
 rammer:{name:"Mutter Grobe",spruch:"Seite eins. Und dann noch mal Seite eins.",stil:"Läuft, bis du müde bist.",
  arten:[4,.8,.5,.5],konzepte:{power:4,zone:2,ozone:1.5,toss:.5,reverse:.05,pa:3,boot:1.5,paover:2,slant:1.5},formen:{0:2,2:2,1:1.5,17:2,3:.4,6:.3},
  stur:1,mut:2.5,zwei:.15,audible:.15,calls:{c2:.4,c3:1,c4:.3,man:2.2,blitz:1.2,runfit:1.5},blitze:{agap:3,lb:1,safety:1},bluff:.1},
 falken:{name:"Oberst von Trott",spruch:"Wer pünktlich wirft, muss nicht hart werfen.",stil:"Kurze Pässe nach der Uhr, alles geordnet.",
  arten:[1.7,2.2,1.5,.45],konzepte:{quick:3,slant:3,qslant:2,hitch:2,curlflat:2,mesh:2,wheel:2,cross:1.5,draw:1.5,screen:2,reverse:.05},formen:{7:2,3:2,4:1.5},
  stur:.3,mut:1.5,zwei:0,audible:.8,calls:{c2:1,c3:2.5,c4:1,man:1.6,blitz:.8,runfit:.8},blitze:{lb:1,edge:1},bluff:.25},
 amt:{name:"Amtsrat Zapf",spruch:"Die Auszeit ist beantragt. Bitte spielen Sie weiter.",stil:"Vier Yards, abgeheftet. Der Nächste, bitte.",
  arten:[2.1,1.75,.75,.12],konzepte:{zone:3,ozone:1.5,option:1.5,hitch:3,curlflat:3,slant:2.5,quick:1.5,outs:1.2,reverse:.02,toss:.5},formen:{7:2.5,4:2.5,20:1.5},
  stur:.8,mut:.5,zwei:0,audible:.2,calls:{c2:1.5,c3:3,c4:.5,man:1,blitz:.4,runfit:1},blitze:{lb:1},bluff:.03,tempo:[34,36]},
 mauer:{name:"Direktor Lauterbach",spruch:"Lassen Sie sich Zeit. Sie haben ja welche.",stil:"Lässt sich Zeit. Am liebsten deine.",
  arten:[2.8,1.2,.45,.45],konzepte:{zone:3,power:3,curlflat:4,pa:2,boot:1.5,toss:.6,reverse:.05},formen:{1:2.5,4:2.5,2:1.5,7:.6},
  stur:.7,mut:1,zwei:0,audible:.5,calls:{c2:.5,c3:2.5,c4:.4,man:1.3,blitz:.5,runfit:2},blitze:{lb:1},bluff:.05,tempo:[32,40]},
 jaeger:{name:"Obervollstrecker Zink",spruch:"Der Quarterback ist zur Zahlung fällig.",stil:"Täuscht links, kassiert rechts, blitzt immer.",
  arten:[2.1,1.6,.5,.65],konzepte:{counter:4,toss:3,screen:6,tescreen:3,draw:3,bubble:4,reverse:.3},formen:{6:2.5,5:2.5,7:1.5,15:.7},
  stur:.35,sturD:.9,mut:1.5,zwei:0,audible:.8,calls:{c2:.9,c3:1.6,c4:.9,man:.3,blitz:2.4,runfit:.4},blitze:{edge:4,lb:1},bluff:.15,zeigt:.8,tarnt:0,tempo:[24,28]},
 gold:{name:"Professor Quill",spruch:"Interessant. Noch einmal, aber mit mehr.",stil:"Alles oder nichts. Meistens beides.",
  arten:[.35,.8,.95,2.9],konzepte:{sluggo:4,stopgo:4,verts:3,shot:1.5,draw:2,reverse:.5},formen:{11:2.5,10:2.5,14:1.3},
  stur:.4,mut:4,zwei:.5,audible:.25,calls:{c2:.4,c3:.5,c4:.4,man:2.2,blitz:1.5,runfit:.5},blitze:{cb:2,safety:2,edge:.5},bluff:.2,tarnt:.6,mann:{c1:2,c0:1},tempo:[22,26],fake:2},
 sturm:{name:"Kapitänin Wolkenstein",spruch:"Helme auf, ich habe eine Idee.",stil:"Wirft tief und sieht alles von oben.",
  arten:[.6,.8,.95,2.1],konzepte:{verts:4,shot:4,cross:4,flood:1.5,bubble:1.5,reverse:.1},formen:{10:2.5,8:2.5,19:1},
  stur:.2,mut:3,zwei:.2,audible:.5,calls:{c2:1.5,c3:1.2,c4:2.4,man:1.2,blitz:1.2,runfit:.9},blitze:{edge:2,lb:.5},bluff:.2,tempo:[22,26]},
 schatten:{name:"Der Trainer",spruch:"Sie haben nichts gesehen.",danach:"Das hier ist nie passiert.",stil:"Nichts ist, wonach es aussieht.",
  arten:[1.55,.9,.8,1.05],konzepte:{pa:3,boot:3,mesh:4,paover:1.5,yankee:1,counter:1.5,draw:1.5,reverse:.6},formen:{4:1.3,9:1.3},
  stur:0,mut:2,zwei:.2,audible:.8,calls:{c2:.9,c3:.7,c4:3,man:1.7,blitz:.8,runfit:.6},blitze:{safety:1,cb:1},bluff:.6,zeigt:.25,mann:{c1:1,c2man:1},tempo:[22,38],fake:2.5}};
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
 const lang=G.n-G.fd>3,stur=T.sturD??T.stur,dreh=(1-stur)*(erfolg("#lauf")-erfolg("#pass")),basis=lang?{c2:1,c3:1,c4:1.5,man:1,blitz:.8,runfit:.25}:{c2:.5,c3:1,c4:.2,man:1.3,blitz:1.3,runfit:1.2},merkt=(1-stur)*laufNeigung();
 return gewogen(Object.keys(T.calls),c=>basis[c]*T.calls[c]*clamp(1+dreh*(c=="c2"||c=="c4"?-1:1),.3,2)*(c=="runfit"?clamp(1+merkt*12,.1,12):c=="c2"||c=="c4"?clamp(1-merkt,.2,1.5):1))}
// gegen ein Laufteam stellt er auch gegen mehr Receiver eine schwere Front
const trainerSchwer=T=>laufNeigung()*(1-(T.sturD??T.stur))>rnd();
const trainerSpec=(T,call)=>call=="blitz"?{cover:"c1",pressure:gewogen(Object.keys(T.blitze),k=>T.blitze[k])}:call=="man"&&T.mann?{cover:gewogen(Object.keys(T.mann),k=>T.mann[k])}:CALL_SPEC[call];
// verschleiert er diese Ansage, und wie?
function trainerBluff(T,call){
 if(rnd()>=(call=="blitz"?T.tarnt??T.bluff:T.bluff))return null;
 return call=="blitz"?"hidden":rnd()<(T.zeigt??B.bluff.anteilShowBlitz)?"show":"shell"}
// Sekunden, die der Computer für seinen Huddle braucht (aufgerufen, solange er den Ball hat)
function huddleZeit(){
 const t=trainerVon("off")?.tempo;if(!t)return B.uhr.huddle;
 const l=lead(G.poss);return l>0?t[1]:l<0?t[0]:Math.round(t[0]+rnd()*(t[1]-t[0]))}
const trainerText=k=>`${TRAINER[k].name}: „${TRAINER[k].spruch}“`;
// was der gegnerische Trainer nach dem Spiel sagt
const trainerDanach=()=>{const T=TRAINER[spielSetup.trainer?.a||TEAMS_O[spielSetup.cpuO].buch];return T?.danach?` ${T.name}: „${T.danach}“`:""};
