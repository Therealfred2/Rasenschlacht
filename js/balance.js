// BALANCE: die Stellschrauben des Spiels. W10 = zehnseitiger Würfel, Zeit in Ticks.
const B={
 // Spielerwerte gehen von 1 bis 15; gerechnet wird mit W10, deshalb werden sie umgerechnet: Wert mitte = intern mitteIntern, je Punkt schritt
 skala:{mitte:8,mitteIntern:6,schritt:.6},
 // Lauftempo in Kästchen pro Tick
 // Zeit über 40 Yards bei Schnelligkeit 1, 8 und 15; Tempo = k / Zeit
 tempo:{k:1.25,zeit:[5.5,4.8,4.3],bonusLbDb:.01},
 // Wie stark Spielerwerte bei Lauf und Tackle zählen: 1 = voll, 0 = gar nicht.
 // Gedämpft wird der Abstand zum Mittelwert.
 werte:{mitte:7,laufblock:.4,tackle:.7},
 // Stärkeunterschied ganzer Teams (team.alle): wirkt nur relativ zum Gegner. team = Anteil, der zählt; flach = große Unterschiede zählen weniger.
 // jeGrad: Werte je Grad Unterschied im Durchschnitt der Stammspieler (Besoldungsgrade, js/laufbahn.js)
 staerke:{team:.5,flach:.12,tempo:.85,jeGrad:.2},
 // Laufblock
 laufblock:{erwartet:3,schubJePunkt:.008,schubJeKg:.0002,schubJeHebel:.008,kJeKg:.004,maxZurueck:0,maxVor:.09,
  abstandWurf:6,patt:3,pancake:10,schiebenKlein:.7,schiebenGross:1.4,grossAb:6,
  betaeubtNachNiederlage:23},
 // Passblock: Differenz m = Blocker minus Rusher
 passblock:{abstandWurf:5,durchbruch:-3,druck:-2,anker:3,pancake:9,betaeubtNachDurchbruch:8},
 // Handtechniken: ohne = Abzug ohne Skill, jeStufe = Bonus je Stufe, jeWert = je Punkt Wertunterschied, leichter = Gewicht von Belohnung und Preis
 skills:{ohne:1.5,jeStufe:.7,jeWert:.2,leichter:.5,
  // Blocker: passt = Bonus des richtigen Konters, lesen = W10 + Pass-Awareness ab der er die Technik erkennt, ausgleich = Zuschlag für Rusher
  passt:.7,lesen:14,cutQuote:.25,ausgleich:.6},
 // Linebacker vor dem Snap: Abstand zur Line in Kästchen (1 = 2,5 Yards). kurz bis kurzAb Yards zum First Down, lang beim 3. und 4. Versuch ab langAb; ueberladen = so weit rücken die Zonen zur Seite mit den Receivern; loch = Tiefe ihrer Zone, wenn bei Manndeckung keiner mehr übrig ist
 stellung:{lb:2,kurz:1.6,kurzAb:2,lang:2.4,langAb:8,loch:4,ueberladen:2.5},
 // Blitzer ohne Gegenspieler: so weit außen (Kästchen) geht er am Tackle vorbei
 blitzweg:{neben:1.1},
 // Screens: so viele Ticks erkennt die Defense den Bubble Screen nach dem Fang später
 screen:{bubbleSpaet:16},
 // Edge Rusher
 // Step-up des QB (Abstände in Feldern) und Chip des RB
 stepUp:{nah:3.5,hoehe:1,weit:1.6,minTiefe:2,gasse:1.5,schwelle:0,jeStufe:2,nochmal:6,vorbei:.4,halt:8,drehen:5,zip:1.35,zipAb:.5},
 chip:{tiefe:.3,bis:22,seite:3,entgegen:5,reichweite:1.1,bonus:3,halt:7},
 rush:{bogen:2.2,moveWechselNach:16,insideNach:5,
  speedFaktor:.75,speedJePunkt:.02,bullBasis:.1,bullJeKraft:.015,bullJeRush:.008,bullJeKg:.0004,bullJeHebel:.01,insideTempo:.07,
  minTempo:.025,maxTempo:.2,abgehaengtAb:1.7},
 // Tackle: Verteidiger gewinnt, wenn Wurf + Tackling + bonus >= Wurf des Läufers
 // Wucht = kg mal Kästchen pro Tick (typisch 25 bis 35); Schub in Kästchen (1 = 2,5 Yards)
 tackle:{jeWeitererMove:1,truckSchub:.2,wirbelVerlust:.2,stiffFumble:2,jeWucht:.06,wuchtMax:1.5,jeSchub:.012,schubMax:.4,bonus:5,reichweite:.95,
  // im offenen Feld (ab so vielen Feldern hinter der Line, im Umkreis kein zweiter freier Verteidiger) ist ein Tackle schwerer
  offenAb:3,umkreis:1.6,nachFang:4,offen:4.3},
 // Toss: Fumble, wenn W10 + Konzentration <= Grenze
 // Toss: pull = der wievielte Lineman von außen herauszieht; die inneren Linemen der Defense stürmen geradeaus und merken ihn bei W10 + Run Awareness unter merken erst stun Takte später
 toss:{fumbleBis:9,tickToss:9,pull:0,merken:12,stun:10,tickHandoff:9},
 // Pass
 pass:{pocketAb:2,zustaendig:3,dropKnapp:3,dropBis:17,grundwurf:2,// Distanz: bis frei Yards ohne Aufschlag, dann je stufe Yards +1; Höchstweite aus dem Armwert (1-15)
  frei:6.5,stufe:11,stufeJeArm:1,hoechstBasis:25,hoechstJeArm:2.5,kurzBis:10,mittelBis:32,mittelPlus:0,tiefPlus:1,min:2,max:10,
  fangenNeutral:7,interceptAbstand:1.4,
  druckAbstand:1.4,druckJeAwareness:.12,frageAlle:9,letzteFrage:25},
 // Blickkegel: Breite in Grad bei Pass Awareness 1 und 15; dauer = Takte je Read bei mittlerer Awareness, je Punkt jePas weniger.
 // Außerhalb des Kegels braucht der Wurf randMalus mehr, mehr als rand Grad daneben weitMalus;
 // der Wurf zum aktuellen Read ist um frei leichter; wer an der Line oder dahinter wartet, kostet höchstens kurz
 blick:{breiteMin:50,breiteMax:110,dauer:6,jePas:.5,min:3,max:10,rand:30,randMalus:1,weitMalus:2,frei:1,kurz:1},
 // Zone Blitz: endZone = Spalte des zurückfallenden Ends; die kurzen Zonen reagieren mit zonenTempo auf Receiver im Umkreis
 // zonenWeit. Wer ihn nicht liest (W10+liestAb > Pass Awareness), braucht bei Deckung näher als fensterBis um ueberrascht mehr
 deckung:{endZone:4.5,zonenTempo:1.1,zonenWeit:7,ueberrascht:2,fensterBis:6,liestAb:3},
 // Computer-QB: höchster nötiger Wurf, bei dem er wirft (normal, unter Druck, letzte Gelegenheit)
 cpuQb:{laufLust:.3,laufDruck:.05,laufPlatz:2,// beweglicher QB: wie gern er ohne Druck und unter Druck läuft, wo und wie groß die Lücke sein muss
  // gegen mehr als vier Rusher: bei W10+heissAb <= Pass Awareness erkennt er es und nimmt um heiss schwerere Würfe;
  // unter Druck wagt er tiefe Bälle bis zum Wurf druck+wagnis
  heiss:0,heissAb:5,wagnis:2,
  rollen:2,rueckScheu:.6,abschlag:3,tiefMut:.8,vorsicht:1,sockel:4,wurf:5,druck:4,zuletzt:6,
  // tiefe Spielzüge: so lange (Ticks nach der ersten Frage) wartet er auf ein Ziel ab „ab“ Yards mit Wurf bis „wurf“
  tiefSpiel:{warte:20,ab:15,wurf:6,deckel:12}},
 // Reaktion der Defense auf Läufe und Fänge
 // manWartet: so viele Felder vor der Line wartet der Manndecker eines Backs; manRuecken: so viele Takte braucht, wer einen
 // anderen deckt, bis er den Fang bemerkt (er schaut auf seinen Mann)
 // freiNach, freiTiefe: ab diesem Takt geht er in die Mitte, wenn sein Mann nur blockt, und so tief (Felder)
 reaktion:{freiNach:5,freiTiefe:8,manWartet:3,manRuecken:4,schwer:5,lb:15,db:8,jeRunAwareness:1.5,overpursuit:1},
 // Pre-Snap Read: Trefferchance = Pass Awareness des QB * jePunkt - abzug
 read:{jePunkt:.1,abzug:.1,min:.3,max:.9,boxTiefe:5,tiefAb:5,anDerLine:1.5},
 // Bluff: Häufigkeit, Abzug beim Read des QB und beim Center gegen getarnte Blitzes
 bluff:{chance:.35,anteilShowBlitz:.5,tarnung:.15,centerMalus:3},
 // Tackle-Wahl im Testmodus: Zu- oder Abschlag, Fumble wenn W10 + Kraft - Konzentration >= fumbleAb
 hit:{wrap:2,hit:-1,fumbleAb:12},
 // Hit Stick: ausgleich hebt den Abzug beim harten Treffen auf, je Stufe kommt Fumble-Chance dazu, der Läufer fällt nicht nach vorn
 hitstick:{ausgleich:1,fumble:.015},
 // Juke: so weit (in Kästchen) weicht der Läufer dafür nach hinten aus
 // Kampf um den Ball, wenn ein Verteidiger in Reichweite ist: W10+Coverage gegen W10+(Fangen+Konzentration)/2
 // dazu Sprungkraft, Größe und Techniken (fangen). sichern = Tacklebonus für "Mann sichern"
 ball:{reichweite:1.6,vorteilFaenger:5.5,aufDenBall:2,abstandInt:5,fangInt:11,abprallInt:14,fangIntFehlwurf:15,sichern:2,freiNachFehler:6},
 // Fang: Sprung- und Größenvorteil, Körperkontakt unter "koerper"; Sicher fangen, Diving, Einhand, Knock Loose, Deflection
 // Rückpass ab so vielen Feldern hinter dem Werfer; absichtlich fallen lassen ab diesem Raumverlust 
 fangen:{rueckAb:.25,lassenAbYards:1,schwung:1,diveSchwung:2,jeSprung:.2,jeCm:.05,luftMax:1.5,koerper:.9,sicherBonus:1,diveKnapp:2,diveAb:16,einhandKnapp:3,einhandAb:15,looseAb:15,looseSicher:2,
  deflWeit:4,deflBreit:.8,deflBasis:.03,deflJeSprung:.006,deflJeCm:.002,deflJeStufe:.02,deflMax:.14,abprallWeit:3,deflInt:.3,cpuTechnik:.4},
 // Blinde Seite: tot ist, was mehr als seit Felder zur blinden Seite steht und dabei höchstens vorn + kegel mal so weit
 // vor dem QB wie daneben.
 // Von dort merkt er den Druck erst nach verzug Ticks (je Punkt Pass Awareness um 6 jePas weniger, Pocket Presence je
 // Stufe jePocket, dazu 0 bis streu). Unbemerkt getroffen: fumble Zuschlag zur Fumble-Chance
 blind:{seit:.3,vorn:.5,kegel:3,verzug:16,jePas:1.2,jePocket:2,streu:4,fumble:.04},
 // Diving PD: ab Reichweite der normalen Abwehr noch weite Felder (aus dem Sprint weiteSchwung mehr). Chance, den sonst
 // gefangenen Ball wegzuschlagen: basis, mit der Entfernung bis zu fern weniger, je Wertpunkt um 6, je Würfelpunkt
 // Skill-Bonus; ab cpuAb wirft sich der Computer hin. Wer springt, liegt in jedem Fall
 hechtpd:{weite:.6,weiteSchwung:.35,basis:.45,fern:.2,jeCov:.04,jeSpr:.02,jeBonus:.08,schwung:.1,min:.05,max:.65,cpuAb:.45},
 // Ballqualität beim Abwurf: weite = Abzug kurz/mittel/tief; fang = Zu- oder Abschlag beim Fangen;
 // spirale = Chance auf eine enge Spirale ohne Skill, mit Stufe I, II, III
 ballart:{weite:[0,1,4],schlechtBis:7,ungenauBis:10,fang:{niedrig:-1,schlecht:-3},spirale:[.1,.3,.45,.6],spiralTempo:.75,spiralFang:1,cpuBall:.15},
 // YAC: Antritt (Tempo-Plus, Ticks je Stufe) und Bonus gegen den ersten Tackle; pocket: Chance je Stufe, dem Sack zu entwischen;
 // shed: je Stufe im Laufblock; wrap: je Stufe beim Tackle
 wirkung:{yacTempo:.2,yacTicks:6,yacTackle:1,pocket:.25,shed:.5,wrap:.7,
  // Laufblock je Stufe: mehr Schub, Bonus nach dem Pull, Chance zum Linebacker (und wie weit), Pancake schon früher
  // quick: Ticks weniger Ausholen; je Stufe größerer Abstand, ab dem der QB den Druck merkt (1 Druck auf den Ball fällt weg)
  quick:{ticks:1,frueh:.12},
  drive:.4,driveSchub:.02,pull:1.5,second:.25,secondWeite:4.5,secondHalt:22,flach:1},
 // Diving Tackle: Reichweite (je Stufe mehr) und Abzug gegenüber einem normalen Tackle
 // Fumble-Chance je normalem Tackle (sack und wrap als Faktor), jeKon = Einfluss der Konzentration um den Wert mitte.
 // snap = Chance auf einen schlechten Snap; Shotgun/Pistol ab so vielen Kästchen Abstand des QB zur Line
 fumble:{tackle:.015,sack:3,wrap:.5,mitte:6,jeKon:.15,snap:{center:.003,pistol:.009,shotgun:.012},pistolAb:3,shotgunAb:4.5},
 // Ballhaltung: zwei Gegner näher als eng = fest, einer näher als weit = normal. Nachfassen gelingt je Tick mit greift + (Disziplin+Konzentration)/2*jeWert.
 // risiko = Faktor auf die Fumble-Chance (hinten: locker und von hinten), hart = Zuschlag beim harten Tackle
 halten:{eng:1.5,weit:3.2,greift:.2,jeWert:.07,risiko:{locker:2,normal:1,fest:.4},hinten:1.5,hart:{locker:2,normal:0,fest:-3},tempo:.97,ohneArm:["stiff","wirbel"]},
 // Freier Ball: sprung = wie weit er springt, rollt = Anteil, der je Tick bleibt; frei = so viele Ticks kann ihn keiner fassen.
 // merken/spaet = wer zu niedrig würfelt, reagiert später; greifen = W10 + Konzentration zum Sichern; platz = so viel Raum braucht es zum Aufheben
 lose:{sprung:.7,rollt:.8,frei:3,reichweite:.9,ende:45,merken:12,spaet:6,verdutzt:10,greifen:11,daneben:6,platz:1.6,tempo:.85},
 // Rücklauf nach einem Fumble: absichern = so viele Verfolger bleiben vor der Goal Line, solange der Ballträger weiter als absichernAb weg ist;
 // angreifer = so viele gehen direkt auf den Ballträger, die übrigen halten Bahnen im Abstand bahn und laufen vor voraus;
 // kontakt = so nah steht ein Blocker vor seinem Mann, geleit = Abstand der Mitspieler ohne eigenen Gegner
 ruecklauf:{absichern:3,absichernAb:3,angreifer:3,bahn:1.6,vor:1.5,kontakt:1,geleit:2},
 // Block-Schub: höchstens so weit je Tick, mehr als max staut sich nicht auf
 schub:{jeTick:.25,max:1.4},
 // Verfolgen: vorhalt = Anteil der vorausberechneten Strecke (bis vorhaltTicks), spur = seitlicher Abstand ab Entfernung "ab"
 // Pursuit: angreifer gehen direkt zum Abfangpunkt, die anderen in Bahnen (bahn Felder Abstand, höchstens bahnen je Seite);
 // schwung: wie viel vom jetzigen Weg des Läufers zählt (Rest: nach vorn); voraus: so viele Takte wird gerechnet; arm: Reichweite;
 // winkel/jeAwareness: wie genau der Abfangpunkt getroffen wird; nah: ab hier direkt drauf; polster: Abstand des Letzten vor dem Läufer
 // spur, ab: nur beim Rücklauf nach einem Fumble; abstand: so viel Platz halten Mitspieler
 // Deckung mit Blick zum QB: Tempo nach vorn, seitwärts, rückwärts. Die Hüftdrehung dauert dauer - jeWert je Punkt Agility und Footwork (Takte)
 // polster: kommt der Receiver tief so nah, dreht der Manndecker sich mit, polsterTief: dasselbe in der tiefen Zone; weit: so weit weg rennt er hinterher
 // verzug: so viele Takte hinkt der Manndecker seinem Receiver hinterher, jeDuell: je Punkt Route Running mehr als Coverage
 deckgang:{vor:1,seit:.85,rueck:.7,dauer:5,jeWert:.9,drehTempo:.6,abstoss:.8,finte:3,jeDis:.5,polster:.8,polsterTief:2.2,jeCov:.08,weit:3,weitTief:5,zurueck:.8,blind:4,verzug:3.5,jeDuell:.5,gleichauf:.35,vorbei:-.05},
 // Routen: Cuts bis wendig + Footwork * jeFus Grad kosten nichts; haelt + jeRte je Punkt Route Running: so viel vom verlorenen Tempo bleibt
 route:{antritt:.35,wendig:30,jeFus:6,haelt:.2,jeRte:.07},
 // Pass Protection. quer: Tempo seitwärts und rückwärts, jeWert: je Punkt Agility und Footwork, am: Faktor am Gegner, vorbei: so weit näher am QB gilt der Rusher als durch
 gleiten:{quer:.62,jeWert:.06,am:1.15,vorbei:.3},
 // Gangarten: Anteil am Höchsttempo. Cuts bis wendig + Agility * jeAgi Grad kosten nichts, im Sprint sind es nur sprintWendig mal so viel;
 // darüber verliert man Tempo, bei einer Kehrtwende alles. Danach kommt je Takt antritt + Sprungkraft * jeSpr zurück
 gang:{sprint:1,lauf:.79,wendig:35,jeAgi:5,sprintWendig:.6,antritt:.14,jeSpr:.012,
  platz:1.3,voraus:3, // der Ballträger sprintet, wenn in diesem Umkreis niemand frei ist und voraus Platz ist
  blockWinkel:.65,     // so weit vor seinen Gegner zielt ein Blocker, je Feld Abstand
  zugriff:1.3},       // ab hier bremst der Verfolger in den Lauf ab, um beim Tackle nicht vorbeizuschießen
 verfolgen:{irrtum:.9,angreifer:4,bahn:2.4,bahnen:2,schwung:.55,voraus:30,arm:.5,winkel:.8,jeAwareness:.06,nah:1.5,polster:4,spur:.9,ab:1.5,abstand:1.05},
 // Blockwerte, die eine Position nicht hat (Skala 1-15)
 ohneWert:3,
 // Situations-Skills: Bonus je Stufe in Punkten (Skala 1-15), Grenzen in Yards und Punkten
 // Allgemeine Skills, je Stufe: weniger Ermüdung, kürzer am Boden, weniger Fumbles (Anteile); Kapitän: Punkte Mentalität
 // Special-Teams-Skills, Werte je Stufe
 // Fußarbeit: Seitenlinie (Abstände in Feldern, Wurf W10 + Wert), Richtungswechsel, QB in der Pocket
 fuss:{nah:1.2,aufDerLinie:.6,noetig:13,schwerer:2,toeTap:2,schnitt:.5,pocket:.05,wurfImLauf:7},
 // Slide des Computer-QB (Yards): ab so viel zum First Down gibt er es auf; so nah an der Endzone rutscht er nie
 slide:{weit:6,endzone:5},
 // Rausrollen: weit zur Seite und tiefe hinter der Line (Felder); nach frage Ticks wird neu gefragt. abzug auf Würfe
 // aus der Bewegung (je Stufe On the Run und bei guten Füßen 1 weniger); wer mehr als quer Felder gegen die
 // Laufrichtung wirft, bekommt querAbzug dazu (ab Stufe II je Stufe 1 weniger)
 lauf:{weit:5,tiefe:3.5,abbruch:2,frage:5,abzug:2,quer:2,querAbzug:2},
 // Hebel im Block (in Würfelpunkten): für jeden Kleineren; Get Low je Stufe zusätzlich
 // Masse im Blockwurf: zählt erst ab diesem Gewichtsverhältnis (ein Lineman gegen einen Linebacker liegt darunter)
 masse:{ab:1.35,faktor:5,hoechst:2},
 hebel:{jeCm:.02,hoechst:1.2,getLow:.4,getLowJeCm:.008,getLowDeckel:.4},
 spezial:{ice:{nerven:.5,ruhe:.05},coffin:{aus:1,kante:.2,breite:1.6},retace:{entgleiten:.35,auge:1,wahl:4},gunner:{duell:3,tempo:.07},blockart:{duell:1,weite:.2,frei:.01}},
 allgemein:{lunge:.15,aufsteher:.2,haende:.25,kapitaen:.5},
 lage:{jeStufe:.5,hoechst:1.5,knapp:8,redZone:20,goalLine:5},
 // weiteSchwung und schwung: was ein Sprint zum Hechtsprung beiträgt (Reichweite und Wurf)
 dive:{weite:1.1,weiteSchwung:.35,jeStufe:.2,malus:6,schwung:2.5},
 press:{reichweite:2.3,vorsprung:2,dauer:7},
 playAction:{tickBiss:12,bonusNachLaeufen:3},
 maxTicks:110,
 notTicks:400,
 // Seitenaus: wie stark ein Läufer die Linie meidet (kleiner = er geht öfter ins Aus)
 aus:{scheu:0.8,
  // "Aus suchen": Zug zur Seitenlinie, wenn ein Verteidiger von vorn kommt (bedraengt) und die Linie nah ist (weite).
  // "Im Feld bleiben": Abschreckung am Rand
  suche:1.2,weite:5,bedraengt:3,innen:8},
 // Spieluhr in Sekunden
 // Ausdauer: Zuwachs je Spielzug (basis) plus Strecke (jeWeg je Kästchen) und Blocken (jeBlock je Tick), schwere Spieler mehr (jeKilo);
 // Erholung je Sekunde Pause (Timeout und Viertelende zählen als extra Sekunden), auf der Bank je Spielzug.
 // Ab "ab" wirkt der Abzug, bei 100 voll (tempo: Anteil davon fürs Lauftempo). "zeigen": ab hier Zeichen am Helm
 // tackle: je Versuch des Verteidigers; move: je Move des Ballträgers; technik: je Duell im Pass Rush (Rusher und Blocker);
 // einsatz: Diving Catch, Einhand-Fang, Swat, Knock Loose, Pocket Presence, YAC
 muede:{tackle:1.5,move:{grund:2.5,technik:3.5,spezial:5},technik:{grund:.2,technik:.4,spezial:.7},einsatz:3,basis:6,jeWeg:.9,sprint:1.25,seit:.8,jeBlock:.11,jeKilo:.004,jeSekunde:.1,bank:5,timeout:40,viertel:100,ab:25,malus:3,tempo:.6,zeigen:55,raus:60,rein:35},
 // Timeouts des Computers: eilig = letzte Minute mit eigenem Ball, rest = so viel muss noch auf der Uhr sein, damit sich das Stoppen lohnt,
 // tief = Abstand zur Endzone, ab dem er vor der Halbzeit nichts mehr riskiert
 spiel:{schlussPhase:120,eilig:60,rest:40,tief:32},
 // Field Goal: Weite in Yards, Streuung in Kästchen je Yard (Tor: 1,23 Kästchen zu jeder Seite)
 fg:{weiteBasis:36,weiteJeKraft:2,streuung:.09,jeGenauigkeit:.005,winkel:.08,jeNerven:.05,kickTick:13,flugTicks:14,blockReichweite:1.8,
  frei:{block:.09,normal:.025,fake:.005},fakeChance:.06,blockTdAb:9},
 // wie lange ein Spieler am Boden liegt, in Ticks (10 je Sekunde Spieluhr)
 // Draw: später Handoff; Reverse: zweite Übergabe, sobald sich RB und Receiver treffen
 draw:{tick:11,lese:-6,erkennen:15,stun:14},
 // kommen mehr Rusher als Linemen: von innen nach außen blocken
 blockZuteilung:{lauf:true,pass:true},
 // QB läuft selbst: merken = so viele Takte später reagiert, wer in der Passdeckung ist; Suche nach der Lücke (breit Felder zu jeder Seite), geblockte Verteidiger zählen geblockt Felder weiter weg, umweg kostet je Feld
 scramble:{merken:9,breit:7,geblockt:1,genug:3.5,umweg:.18},
 // Triple Option. cpu: Anteil an den Läufen eines Teams, das sie im Buch hat; mesh: Takt der Entscheidung; lesen/jeAwareness: wie oft der QB den Verteidiger durchschaut; beisst/jeDisziplin: wie oft der Verteidiger auf den ersten geht;
 // draussen/drinnen/lb/gebunden: so lange ist ein getäuschter Verteidiger aus dem Spiel; stellen: ab diesem Abstand fällt die Entscheidung über den Pitch
 option:{cpu:.4,mesh:7,lesen:.45,jeAwareness:.06,beisst:.5,jeDisziplin:.06,frei:10,draussen:10,drinnen:18,lb:10,gebunden:14,weit:7,wende:4.5,biegt:1.2,offen:1.5,abstand:3,dahinter:1.4,motion:2.3,aussen:1.2,warten:.6,antritt:12,
  fragen:2,pause:6,pitchFrueh:3,stellen:2.6,pitchWeit:5.5,pitchBis:3,pitchZiel:7.5,fumbleBis:6,druckAb:1.3,druck:1},
 // Reverse. antritt: so lange ist der Receiver nach der Übergabe schneller; imBlock: so lange hält die Täuschung geblockte Verteidiger fest
 reverse:{antritt:20,imBlock:13,treffX:2,treffY:2,blocker:2,fruehestens:10,abbruch:30,reichweite:1.3,fumbleBis:8,taeuschung:18,stun:27},
 liegen:{pancake:26,tackle:20,fang:16,jeAgi:1.3,normalKg:105,jeKg:.12},
 // Kickoff: Weiten in Yards ab der 35 (65 bis zur Goal Line), Zeiten in Ticks
 ko:{returnerTempo:.97,deckungTempo:1.24,anlauf:6,tiefBasis:47,jeKraft:2,kurzBasis:45,flugTief:38,flugKurz:42,flugOnside:16,ausUnter:8,deckungImFlug:.9,
  onside:{return:.26,hands:.09}},
 // Punt: Zeiten in Ticks, Würfe mit W10
 st:{kickTick:19,blockReichweite:1.1,blockBonus:2,duellAlle:7,shankUnter:7,ausAb:10,hangWeit:32,hangHoch:44,hangAus:30,jeHang:2,
  fairFrage:11,bedraengt:4,fangAb:9,fangBedraengt:3,blockTdAb:8,fakeChance:.08,frei:{block:.12,return:.02,sicher:0},returnerTempo:.75,deckungTempo:1.35},
 // wie oft der Computer seinen Spielzug oder seine Ansage spiegelt
 cpuSpiegel:{offense:.5,defense:.5},
 uhr:{start:120,minSpielzug:3,kick:5,huddle:30,
  // ohne Huddle: Sekunden zum Aufstellen, dazu der Weg des letzten Spielers bis zu seinem Platz im Trab (Anteil seines Tempos). Spike: so viel schneller, ohne Ansage
  ohneHuddle:{basis:8,trab:.45,liegt:1,min:10,max:25,spike:6}}
};
